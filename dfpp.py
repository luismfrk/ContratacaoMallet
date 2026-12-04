from __future__ import annotations

from datetime import date
from decimal import Decimal, InvalidOperation
from typing import Any


def _texto(valor: Any) -> str:
    return "" if valor is None else str(valor).strip()


def validar_dfpp(dados: dict[str, Any]) -> None:
    obrigatorios = {
        "objeto": "Objeto da contratação",
        "parametros": "Parâmetros consultados",
        "justificativa_parametros": "Justificativa dos parâmetros",
        "serie_precos": "Série de preços coletados",
        "metodo": "Método utilizado",
        "justificativa_metodo": "Justificativa da metodologia",
        "memoria_calculo": "Memória de cálculo",
        "valor_estimado": "Valor estimado",
        "valor_extenso": "Valor por extenso",
        "responsavel_nome": "Responsável pela pesquisa",
        "responsavel_matricula": "Matrícula do responsável",
        "responsavel_cargo": "Cargo do responsável",
    }
    ausentes = [rotulo for campo, rotulo in obrigatorios.items() if not _texto(dados.get(campo))]
    if ausentes:
        raise ValueError("Preencha os campos obrigatórios: " + ", ".join(ausentes) + ".")
    if _texto(dados.get("parametros_priorizados", "sim")).lower() == "nao" and not _texto(
        dados.get("justificativa_nao_priorizacao")
    ):
        raise ValueError("Justifique por que as fontes oficiais não foram priorizadas.")
    if _texto(dados.get("tres_cotacoes", "sim")).lower() == "nao" and not _texto(
        dados.get("justificativa_menos_tres")
    ):
        raise ValueError("Justifique por que não foi possível obter três preços.")
    try:
        if Decimal(_texto(dados["valor_estimado"]).replace(".", "").replace(",", ".")) <= 0:
            raise ValueError
    except (InvalidOperation, ValueError) as exc:
        raise ValueError("O valor estimado deve ser maior que zero.") from exc


def gerar_dfpp(dados: dict[str, Any]) -> dict[str, Any]:
    validar_dfpp(dados)
    priorizados = _texto(dados.get("parametros_priorizados", "sim")).lower() == "sim"
    tres_cotacoes = _texto(dados.get("tres_cotacoes", "sim")).lower() == "sim"
    conteudo = [
        "DOCUMENTO DE FORMALIZAÇÃO DA PESQUISA DE PREÇOS",
        "",
        "I - OBJETO DA CONTRATAÇÃO",
        _texto(dados["objeto"]),
        "",
        "II - PARÂMETROS CONSULTADOS",
        f"Parâmetros: {_texto(dados['parametros'])}",
        f"Justificativa: {_texto(dados['justificativa_parametros'])}",
        ("Foram priorizados os sistemas oficiais e contratações similares."
         if priorizados else f"Não foram priorizados porque: {_texto(dados.get('justificativa_nao_priorizacao'))}"),
        ("Foram consideradas ao menos três cotações."
         if tres_cotacoes else f"Não foi possível obter três preços porque: {_texto(dados.get('justificativa_menos_tres'))}"),
        "",
        "III - SÉRIE DE PREÇOS COLETADOS",
        _texto(dados["serie_precos"]),
        "",
        "IV - METODOLOGIA PARA OBTENÇÃO DO PREÇO ESTIMADO",
        f"Método: {_texto(dados['metodo'])}",
        f"Justificativa: {_texto(dados['justificativa_metodo'])}",
        f"Preços desconsiderados: {_texto(dados.get('precos_desconsiderados')) or 'Nenhum.'}",
        "",
        "V - MEMÓRIA DE CÁLCULO E CONCLUSÃO",
        _texto(dados["memoria_calculo"]),
        f"Valor estimado: R$ {_texto(dados['valor_estimado'])} ({_texto(dados['valor_extenso'])}).",
        "",
        "VI - IDENTIFICAÇÃO DOS AGENTES RESPONSÁVEIS",
        f"{_texto(dados['responsavel_nome'])} — matrícula {_texto(dados['responsavel_matricula'])} — {_texto(dados['responsavel_cargo'])}",
    ]
    return {
        "titulo": "DFPP – Documento de Formalização da Pesquisa de Preços",
        "conteudo": "\n".join(conteudo),
        "modo": "Anexo XIV da Portaria nº 033/2026",
        "data": date.today().isoformat(),
    }
