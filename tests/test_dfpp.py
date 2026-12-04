import unittest
from io import BytesIO

from docx import Document

from dfpp import gerar_dfpp
from dfpp_docx_exporter import gerar_dfpp_docx


def dados_validos():
    return {
        "objeto": "aquisição de materiais de expediente",
        "parametros": "Painel de Preços e contratações similares",
        "justificativa_parametros": "fontes oficiais e objetos compatíveis",
        "parametros_priorizados": "sim",
        "tres_cotacoes": "sim",
        "serie_precos": "R$ 90,00; R$ 100,00; R$ 110,00",
        "metodo": "média",
        "justificativa_metodo": "representa adequadamente a série coletada",
        "memoria_calculo": "(90 + 100 + 110) / 3 = 100",
        "valor_estimado": "100,00",
        "valor_extenso": "cem reais",
        "responsavel_nome": "Servidor de Teste",
        "responsavel_matricula": "1234",
        "responsavel_cargo": "Agente administrativo",
    }


class TestDFPP(unittest.TestCase):
    def test_gera_previa(self):
        resultado = gerar_dfpp(dados_validos())
        self.assertIn("FORMALIZAÇÃO DA PESQUISA", resultado["conteudo"])
        self.assertIn("cem reais", resultado["conteudo"])

    def test_gera_word_a_partir_do_anexo_xiv(self):
        conteudo, nome = gerar_dfpp_docx(dados_validos())
        self.assertTrue(nome.startswith("DFPP_"))
        documento = Document(BytesIO(conteudo))
        texto = "\n".join(p.text for p in documento.paragraphs)
        self.assertIn("aquisição de materiais de expediente", texto)
        self.assertIn("Servidor de Teste", texto)

    def test_rejeita_dados_incompletos(self):
        with self.assertRaises(ValueError):
            gerar_dfpp({})


if __name__ == "__main__":
    unittest.main()
