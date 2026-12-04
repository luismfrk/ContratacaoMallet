from __future__ import annotations

from datetime import date
from io import BytesIO
from pathlib import Path
from typing import Any

from docx import Document
from docx.text.paragraph import Paragraph

from dfpp import validar_dfpp

BASE_DIR = Path(__file__).resolve().parent
TEMPLATE = BASE_DIR / "templates" / "dfpp" / "anexo_xiv.docx"
MESES = ("janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro")


def _texto(valor: Any) -> str:
    return "" if valor is None else str(valor).strip()


def _substituir(paragrafo: Paragraph, texto: str) -> None:
    if paragrafo.runs:
        paragrafo.runs[0].text = texto
        for trecho in paragrafo.runs[1:]:
            trecho.text = ""
    else:
        paragrafo.add_run(texto)


def gerar_dfpp_docx(dados: dict[str, Any]) -> tuple[bytes, str]:
    validar_dfpp(dados)
    if not TEMPLATE.is_file():
        raise ValueError("O modelo Word do DFPP não foi encontrado.")
    documento = Document(TEMPLATE)
    documento.core_properties.title = "Documento de Formalização da Pesquisa de Preços"
    documento.core_properties.author = "Prefeitura Municipal de Mallet"
    documento.core_properties.last_modified_by = "Sistema de Contratações Públicas"

    _substituir(documento.paragraphs[7], f"O objeto da presente contratação é {_texto(dados['objeto'])}.")
    priorizados = _texto(dados.get("parametros_priorizados", "sim")).lower() == "sim"
    _substituir(documento.paragraphs[18], (
        "2.2. Foram priorizadas a consulta aos sistemas oficiais de governo e às contratações similares feitas pela Administração Pública, em conformidade com a legislação indicada neste modelo."
        if priorizados else "2.2. Não foram priorizados os sistemas oficiais e as contratações similares porque " + _texto(dados.get("justificativa_nao_priorizacao")) + "."
    ))
    for indice in (20, 22):
        _substituir(documento.paragraphs[indice], "")
    tres = _texto(dados.get("tres_cotacoes", "sim")).lower() == "sim"
    _substituir(documento.paragraphs[29], (
        "2.4. O preço estimado para a contratação considerou o mínimo de três cotações, nos termos da legislação indicada neste modelo."
        if tres else "2.4. Não foi possível obter o mínimo de três preços porque " + _texto(dados.get("justificativa_menos_tres")) + "."
    ))
    for indice in (31, 33):
        _substituir(documento.paragraphs[indice], "")
    _substituir(documento.paragraphs[37], _texto(dados["serie_precos"]))
    _substituir(documento.paragraphs[43], "4.1. Preços desconsiderados: " + (_texto(dados.get("precos_desconsiderados")) or "nenhum."))
    _substituir(documento.paragraphs[46], f"4.2. A obtenção do preço estimado deu-se com base no método {_texto(dados['metodo'])}, em razão de {_texto(dados['justificativa_metodo'])}.")
    _substituir(documento.paragraphs[54], f"5.1. O preço estimado da contratação é de R$ {_texto(dados['valor_estimado'])} ({_texto(dados['valor_extenso'])}), conforme memória de cálculo abaixo:")
    _substituir(documento.paragraphs[56], _texto(dados["memoria_calculo"]))
    _substituir(documento.paragraphs[62], f"6.1. A presente pesquisa de preços foi conduzida por {_texto(dados['responsavel_nome'])}, matrícula nº {_texto(dados['responsavel_matricula'])}.")
    hoje = date.today()
    _substituir(documento.paragraphs[64], f"Mallet, {hoje.day} de {MESES[hoje.month - 1]} de {hoje.year}.")

    tabela = documento.tables[0]
    tabela.cell(1, 0).text = _texto(dados.get("itens", "Todos"))
    tabela.cell(1, 1).text = _texto(dados["parametros"])
    tabela.cell(1, 2).text = _texto(dados["justificativa_parametros"])
    fornecedores = documento.tables[1]
    fornecedores.cell(1, 0).text = _texto(dados.get("fornecedores_consultados")) or "Não se aplica"
    fornecedores.cell(1, 1).text = _texto(dados.get("fornecedores_respostas")) or "Não se aplica"
    fornecedores.cell(1, 2).text = _texto(dados.get("justificativa_fornecedores")) or "Não se aplica"
    metodologia = documento.tables[3]
    metodologia.cell(1, 0).text = _texto(dados.get("itens", "Todos"))
    metodologia.cell(1, 1).text = _texto(dados["metodo"])
    metodologia.cell(1, 2).text = _texto(dados["justificativa_metodo"])
    assinatura = documento.tables[-1]
    assinatura.cell(0, 0).text = _texto(dados["responsavel_nome"])
    assinatura.cell(1, 0).text = f"Matrícula {_texto(dados['responsavel_matricula'])}"
    assinatura.cell(2, 0).text = _texto(dados["responsavel_cargo"])
    for coluna in (1, 2):
        for linha in range(3):
            assinatura.cell(linha, coluna).text = ""

    arquivo = BytesIO()
    documento.save(arquivo)
    return arquivo.getvalue(), f"DFPP_{hoje.strftime('%Y%m%d')}.docx"
