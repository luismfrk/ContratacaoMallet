from __future__ import annotations

import os
import re
from typing import Any

import requests


class AIConfigurationError(RuntimeError):
    pass


class AIProviderError(RuntimeError):
    pass


_CPF_CNPJ = re.compile(r"(?<!\d)(?:\d[.\-/ ]*){11,14}(?!\d)")
_EMAIL = re.compile(r"\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b", re.I)


def redact_sensitive_data(value: str) -> str:
    value = _CPF_CNPJ.sub("[DOCUMENTO REMOVIDO]", value)
    return _EMAIL.sub("[E-MAIL REMOVIDO]", value)


def provider_error_message(exc: Exception, provider_name: str) -> str:
    response = getattr(exc, "response", None)

    if response is not None and response.status_code == 403:
        return (
            f"A {provider_name} recusou a chamada. "
            "Verifique o saldo, limites e permissões da conta."
        )

    return (
        "O serviço de IA não respondeu corretamente. "
        "Tente novamente em instantes."
    )


DFD_FIELD_INSTRUCTIONS = {
    "objeto": (
        "Redija somente o objeto da contratação. "
        "Transforme as informações fornecidas pelo usuário em uma descrição "
        "clara, curta, objetiva e impessoal do que será contratado. "
        "Você pode reorganizar, corrigir e formalizar a redação, mas não pode "
        "acrescentar nenhuma informação nova. "
        "Não acrescente finalidade, justificativa, quantidade, especificação, "
        "marca, modelo, prazo, valor, local de utilização ou característica "
        "técnica que não tenha sido informada. "
        "Não tente tornar o objeto mais completo por meio de suposições."
    ),

    "justificativa da necessidade": (
        "Redija a justificativa da necessidade usando SOMENTE fatos que estejam "
        "expressamente presentes no texto atual ou no contexto confirmado pelo usuário. "
        "Sua função é organizar, formalizar e melhorar a redação das informações "
        "existentes, e não criar argumentos adicionais. "
        "É proibido inferir ou acrescentar informações apenas porque elas seriam "
        "prováveis, comuns, convenientes ou adequadas ao objeto informado. "
        "Não presuma público beneficiado, problema existente, situação atual, "
        "local de utilização, finalidade pedagógica, administrativa ou social, "
        "benefícios esperados, consequências da não contratação, frequência de uso, "
        "atividades desenvolvidas ou qualquer outra circunstância não informada. "
        "Não transforme conhecimento geral sobre o objeto em fato desta contratação. "
        "Por exemplo, se o usuário informar apenas que bolas serão adquiridas para "
        "o Dia das Crianças, não presuma que serão utilizadas em aulas, jogos, "
        "projetos pedagógicos, escolas, atividades recreativas, desenvolvimento "
        "social, integração dos alunos ou promoção de hábitos saudáveis, a menos "
        "que alguma dessas informações tenha sido fornecida. "
        "Quando uma informação necessária para produzir uma justificativa completa "
        "não estiver disponível, escreva [INFORMAR] no ponto correspondente. "
        "É preferível apresentar [INFORMAR] a completar uma lacuna por suposição."
    ),

    "fundamento": (
        "Redija ou aperfeiçoe o fundamento utilizando SOMENTE informações jurídicas "
        "e administrativas expressamente fornecidas pelo usuário. "
        "Não descubra, deduza ou escolha o fundamento jurídico por conta própria. "
        "Não invente ou presuma lei, artigo, inciso, decreto, regulamento, "
        "jurisprudência, modalidade de contratação, hipótese de dispensa ou "
        "inexigibilidade. "
        "Se o fundamento jurídico necessário não estiver expressamente informado, "
        "utilize [INFORMAR]."
    ),
}


def get_field_instruction(document_type: str, field: str) -> str:
    document = str(document_type or "").strip().lower()
    field_name = str(field or "").strip().lower()

    if "dfd" not in document:
        return ""

    for name, instruction in DFD_FIELD_INSTRUCTIONS.items():
        if name in field_name:
            return instruction

    return ""


class AIService:
    providers = {
        "aimlapi": {
            "endpoint": "https://api.aimlapi.com/v1/chat/completions",
            "default_model": "openai/gpt-5-5",
            "name": "AIMLAPI",
        },
        "groq": {
            "endpoint": "https://api.groq.com/openai/v1/chat/completions",
            "default_model": "openai/gpt-oss-120b",
            "name": "Groq",
        },
    }

    def __init__(
        self,
        session: Any = requests,
        env: dict[str, str] | None = None,
    ) -> None:
        config = os.environ if env is None else env

        self.provider = config.get(
            "AI_PROVIDER",
            "disabled",
        ).strip().lower()

        provider_config = self.providers.get(
            self.provider,
            {},
        )

        self.endpoint = provider_config.get(
            "endpoint",
            "",
        )

        self.provider_name = provider_config.get(
            "name",
            self.provider or "provedor",
        )

        self.api_key = config.get(
            "AI_API_KEY",
            "",
        ).strip()

        default_model = provider_config.get(
            "default_model",
            "",
        )

        self.model = (
            config.get(
                "AI_MODEL",
                default_model,
            ).strip()
            or default_model
        )

        self.timeout = float(
            config.get(
                "AI_TIMEOUT_SECONDS",
                "45",
            )
        )

        self.session = session

    @property
    def enabled(self) -> bool:
        return (
            self.provider in self.providers
            and bool(self.api_key)
            and bool(self.model)
        )

    def suggest(
        self,
        document_type: str,
        field: str,
        current_text: str,
        context: dict[str, Any],
    ) -> str:

        if not self.enabled:
            raise AIConfigurationError(
                "A assistência por IA ainda não foi configurada no servidor."
            )

        safe_context = {
            str(key)[:80]: redact_sensitive_data(
                str(value)
            )[:2000]
            for key, value in context.items()
            if value not in (
                None,
                "",
                [],
                {},
            )
        }

        field_instruction = get_field_instruction(
            document_type,
            field,
        )

        prompt = (
            f"Documento: {document_type}.\n"
            f"Campo solicitado: {field}.\n\n"
            "TEXTO ATUAL INFORMADO PELO USUÁRIO:\n"
            f"{redact_sensitive_data(current_text)[:6000] or '[vazio]'}\n\n"
            "DADOS CONFIRMADOS PELO USUÁRIO NOS DEMAIS CAMPOS:\n"
            f"{safe_context}\n\n"
        )

        if field_instruction:
            prompt += (
                "REGRA ESPECÍFICA DESTE CAMPO:\n"
                f"{field_instruction}\n\n"
            )

        prompt += (
            "REGRAS OBRIGATÓRIAS:\n"
            "1. Considere como fatos somente as informações expressamente "
            "presentes no texto atual ou nos dados confirmados acima.\n"
            "2. Você pode corrigir português, reorganizar frases, tornar o texto "
            "mais formal, claro e adequado à Administração Pública.\n"
            "3. Melhorar a redação NÃO autoriza acrescentar fatos, motivos, "
            "benefícios, problemas, finalidades ou circunstâncias novas.\n"
            "4. Não use conhecimento geral para preencher lacunas do caso concreto.\n"
            "5. Não presuma informações por serem comuns ou prováveis para esse "
            "tipo de contratação.\n"
            "6. Não invente fatos, quantidades, valores, datas, pessoas, locais, "
            "características técnicas, fundamentos legais, requisitos ou resultados.\n"
            "7. Se uma informação necessária não tiver sido fornecida, utilize "
            "[INFORMAR]. Não tente completar a lacuna sozinho.\n"
            "8. Preserve o significado das informações fornecidas pelo usuário.\n"
            "9. Redija em português do Brasil, com linguagem clara, objetiva, "
            "impessoal e adequada a uma contratação pública municipal.\n"
            "10. Entregue somente o texto sugerido para o campo. Não inclua título, "
            "explicação, comentário, observação ou formatação Markdown."
        )

        try:
            response = self.session.post(
                self.endpoint,
                headers={
                    "Authorization": f"Bearer {self.api_key}",
                    "Content-Type": "application/json",
                },
                json={
                    "model": self.model,
                    "messages": [
                        {
                            "role": "system",
                            "content": (
                                "Você é um assistente de redação para documentos "
                                "de contratações públicas municipais. "
                                "Você NÃO é responsável por completar o documento "
                                "com conhecimento próprio. "
                                "Sua tarefa é exclusivamente redigir melhor as "
                                "informações fornecidas pelo usuário. "
                                "Nunca transforme uma hipótese plausível em fato. "
                                "Nunca invente informações para deixar um documento "
                                "mais convincente ou completo. "
                                "Quando faltarem dados necessários, use [INFORMAR]."
                            ),
                        },
                        {
                            "role": "user",
                            "content": prompt,
                        },
                    ],
                    "temperature": 0.1,
                    "max_completion_tokens": 1800,
                },
                timeout=self.timeout,
            )

            response.raise_for_status()

            payload = response.json()

            suggestion = (
                payload["choices"][0]["message"]["content"].strip()
            )

            if not suggestion:
                raise ValueError("resposta vazia")

            return suggestion

        except (
            requests.RequestException,
            KeyError,
            IndexError,
            TypeError,
            ValueError,
        ) as exc:
            raise AIProviderError(
                provider_error_message(
                    exc,
                    self.provider_name,
                )
            ) from exc

    def transform_example(
        self,
        example_text: str,
        instruction: str,
    ) -> str:

        if not self.enabled:
            raise AIConfigurationError(
                "A assistência por IA ainda não foi configurada no servidor."
            )

        prompt = (
            "Use o documento de exemplo abaixo somente como referência "
            "de estrutura, tom e conteúdo. "
            "Aplique a alteração solicitada sem inventar fatos, valores, "
            "datas, pessoas ou fundamentos legais. "
            "Preserve o que não precisar ser alterado. "
            "Quando uma informação necessária não estiver disponível, "
            "utilize [INFORMAR]. "
            "Entregue apenas o texto final revisado, sem comentários "
            "nem Markdown.\n\n"
            f"ALTERAÇÃO SOLICITADA:\n"
            f"{redact_sensitive_data(instruction)[:3000]}\n\n"
            f"DOCUMENTO DE EXEMPLO:\n"
            f"{redact_sensitive_data(example_text)[:24000]}"
        )

        try:
            response = self.session.post(
                self.endpoint,
                headers={
                    "Authorization": f"Bearer {self.api_key}",
                    "Content-Type": "application/json",
                },
                json={
                    "model": self.model,
                    "messages": [
                        {
                            "role": "system",
                            "content": (
                                "Você revisa documentos de contratações "
                                "públicas municipais com fidelidade ao "
                                "material fornecido. Nunca invente informações "
                                "ausentes para completar o documento."
                            ),
                        },
                        {
                            "role": "user",
                            "content": prompt,
                        },
                    ],
                    "temperature": 0.1,
                    "max_completion_tokens": 6000,
                },
                timeout=self.timeout,
            )

            response.raise_for_status()

            result = (
                response.json()["choices"][0]["message"]["content"].strip()
            )

            if not result:
                raise ValueError("resposta vazia")

            return result

        except (
            requests.RequestException,
            KeyError,
            IndexError,
            TypeError,
            ValueError,
        ) as exc:
            raise AIProviderError(
                provider_error_message(
                    exc,
                    self.provider_name,
                )
            ) from exc