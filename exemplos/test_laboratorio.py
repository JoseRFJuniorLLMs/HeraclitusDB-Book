from copy import deepcopy
from pathlib import Path
import unittest
from laboratorio import carregar, reconstruir, raiz_merkle, prova_inclusao, verificar_inclusao


class LaboratorioTests(unittest.TestCase):
    def setUp(self):
        self.eventos = carregar(Path(__file__).with_name('eventos.jsonl'))

    def test_corte_exclusivo_e_reconstrucao(self):
        self.assertEqual(reconstruir(self.eventos, 1, 'P-2026-001')['status'], 'inexistente')
        self.assertEqual(reconstruir(self.eventos, 2, 'P-2026-001')['beneficiario'], 'Pessoa A')
        estado = reconstruir(self.eventos, 3, 'P-2026-001')
        self.assertEqual(estado['beneficiario'], 'Pessoa B')
        self.assertEqual(estado['status'], 'em_analise')
        self.assertEqual(reconstruir(self.eventos, 4, 'P-2026-001')['status'], 'aprovado')

    def test_replay_nao_modifica_origem(self):
        original = deepcopy(self.eventos)
        primeiro = reconstruir(self.eventos, 5, 'P-2026-001')
        self.assertEqual(primeiro, reconstruir(self.eventos, 5, 'P-2026-001'))
        self.assertEqual(self.eventos, original)

    def test_retry_identico_e_idempotente(self):
        retry = deepcopy(self.eventos[3]); retry['lsn'] = 5
        estado = reconstruir(self.eventos + [retry], 6, 'P-2026-001')
        self.assertEqual(len(estado['pareceres']), 1)

    def test_retry_divergente_rejeitado(self):
        retry = deepcopy(self.eventos[3]); retry['lsn'] = 5
        retry['dados']['recomendacao'] = 'Aprovar sem revisão'
        with self.assertRaises(ValueError):
            reconstruir(self.eventos + [retry], 6, 'P-2026-001')

    def test_ordem_invalida_rejeitada(self):
        with self.assertRaises(ValueError):
            reconstruir(list(reversed(self.eventos)), 5, 'P-2026-001')

    def test_dependencia_ausente_rejeitada(self):
        with self.assertRaises(ValueError):
            reconstruir(self.eventos[1:], 5, 'P-2026-001')

    def test_aprovacao_nao_reescreve_historia(self):
        evento = deepcopy(self.eventos[1]); evento['lsn'] = 5; evento['id'] = 'evt-005'
        with self.assertRaises(ValueError):
            reconstruir(self.eventos + [evento], 6, 'P-2026-001')

    def test_esquema_desconhecido_rejeitado(self):
        self.eventos[0]['tipo'] = 'inventado'
        with self.assertRaises(ValueError):
            reconstruir(self.eventos, 5, 'P-2026-001')

    def test_prova_valida_em_arvores_pares_e_impares(self):
        for tamanho in (1, 2, 3, 4):
            eventos = self.eventos[:tamanho]
            raiz = raiz_merkle(eventos)
            for indice, evento in enumerate(eventos):
                self.assertTrue(verificar_inclusao(evento, prova_inclusao(eventos, indice), raiz))

    def test_payload_alterado_rejeitado(self):
        raiz = raiz_merkle(self.eventos)
        prova = prova_inclusao(self.eventos, 1)
        alterado = deepcopy(self.eventos[1])
        alterado['dados']['beneficiario'] = 'Pessoa C'
        self.assertFalse(verificar_inclusao(alterado, prova, raiz))

    def test_contagem_e_caminho_alterados_rejeitados(self):
        raiz = raiz_merkle(self.eventos)
        prova = prova_inclusao(self.eventos, 1)
        prova['contagem'] = 3
        self.assertFalse(verificar_inclusao(self.eventos[1], prova, raiz))
        prova = prova_inclusao(self.eventos, 1)
        prova['irmaos'].append('00' * 32)
        self.assertFalse(verificar_inclusao(self.eventos[1], prova, raiz))

    def test_nova_raiz_nao_autentica_sozinha_o_original(self):
        raiz_original = raiz_merkle(self.eventos)
        alterados = deepcopy(self.eventos)
        alterados[1]['dados']['beneficiario'] = 'Pessoa C'
        nova_raiz = raiz_merkle(alterados)
        prova = prova_inclusao(alterados, 1)
        self.assertNotEqual(raiz_original, nova_raiz)
        self.assertTrue(verificar_inclusao(alterados[1], prova, nova_raiz))
        self.assertFalse(verificar_inclusao(alterados[1], prova, raiz_original))


if __name__ == '__main__':
    unittest.main()
