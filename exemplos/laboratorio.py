"""Modelo didático em memória. Não implementa HRKL nem a API HeraclitusDB."""
from __future__ import annotations

import argparse
from copy import deepcopy
import hashlib
import json
from pathlib import Path

TIPOS = {'protocolado', 'beneficiario_retificado', 'aprovado', 'parecer_agente'}


def serializar(evento: dict) -> bytes:
    return json.dumps(evento, sort_keys=True, ensure_ascii=False,
                      separators=(',', ':'), allow_nan=False).encode('utf-8')


def validar(eventos: list[dict]) -> None:
    anterior = 0
    for evento in eventos:
        if type(evento.get('lsn')) is not int or evento['lsn'] <= anterior:
            raise ValueError('LSN deve ser inteiro positivo e estritamente crescente')
        anterior = evento['lsn']
        if evento.get('tipo') not in TIPOS:
            raise ValueError('tipo de evento desconhecido')
        for campo in ('id', 'processo', 'ator'):
            if not isinstance(evento.get(campo), str) or not evento[campo]:
                raise ValueError(f'campo obrigatório inválido: {campo}')
        if not isinstance(evento.get('dados'), dict):
            raise ValueError('dados deve ser objeto')
        dados = evento['dados']
        if evento['tipo'] in {'protocolado', 'beneficiario_retificado'}:
            if not isinstance(dados.get('beneficiario'), str) or not dados['beneficiario']:
                raise ValueError('beneficiário obrigatório')
        if evento['tipo'] == 'parecer_agente':
            if not isinstance(dados.get('recomendacao'), str):
                raise ValueError('recomendação obrigatória')
        serializar(evento)


def reconstruir(eventos: list[dict], corte: int, processo: str) -> dict:
    """O corte é exclusivo: inclui apenas eventos com lsn < corte."""
    validar(eventos)
    if type(corte) is not int or corte < 1:
        raise ValueError('corte deve ser inteiro positivo')
    estado = {'processo': processo, 'status': 'inexistente',
              'beneficiario': None, 'pareceres': []}
    vistos = {}
    for evento in eventos:
        if evento['lsn'] >= corte or evento['processo'] != processo:
            continue
        # O LSN é posição de entrega. A identidade de negócio é independente.
        identidade = {k: v for k, v in evento.items() if k != 'lsn'}
        conteudo = serializar(identidade)
        if evento['id'] in vistos:
            if vistos[evento['id']] != conteudo:
                raise ValueError('mesmo id com conteúdo divergente')
            continue
        vistos[evento['id']] = conteudo
        tipo, dados = evento['tipo'], evento['dados']
        if tipo == 'protocolado':
            if estado['status'] != 'inexistente':
                raise ValueError('processo já protocolado')
            estado.update(status='em_analise', beneficiario=dados['beneficiario'])
        else:
            if estado['status'] == 'inexistente':
                raise ValueError('evento depende de protocolo ausente')
            if tipo == 'beneficiario_retificado':
                if estado['status'] == 'aprovado':
                    raise ValueError('retificação exige revisão após aprovação')
                estado['beneficiario'] = dados['beneficiario']
            elif tipo == 'aprovado':
                if estado['status'] == 'aprovado':
                    raise ValueError('segunda aprovação sem revisão')
                estado['status'] = 'aprovado'
            else:
                estado['pareceres'].append(dados['recomendacao'])
    return estado


def hash_folha(evento: dict) -> bytes:
    return hashlib.sha256(b'\x00' + serializar(evento)).digest()


def hash_par(esquerda: bytes, direita: bytes) -> bytes:
    return hashlib.sha256(b'\x01' + esquerda + direita).digest()


def niveis_merkle(eventos: list[dict]) -> list[list[bytes]]:
    validar(eventos)
    if not eventos:
        return []
    niveis = [[hash_folha(e) for e in eventos]]
    while len(niveis[-1]) > 1:
        atual = niveis[-1]
        seguinte = [hash_par(atual[i], atual[min(i + 1, len(atual) - 1)])
                     for i in range(0, len(atual), 2)]
        niveis.append(seguinte)
    return niveis


def raiz_merkle(eventos: list[dict]) -> str:
    niveis = niveis_merkle(eventos)
    topo = niveis[-1][0] if niveis else hashlib.sha256(b'\x03').digest()
    # A contagem evita que duplicar a última folha conserve a raiz final.
    return hashlib.sha256(b'\x02' + len(eventos).to_bytes(8, 'big') + topo).hexdigest()


def prova_inclusao(eventos: list[dict], indice: int) -> dict:
    niveis = niveis_merkle(eventos)
    if type(indice) is not int or not 0 <= indice < len(eventos):
        raise ValueError('índice fora do intervalo')
    caminho, posicao = [], indice
    for nivel in niveis[:-1]:
        irmao = posicao ^ 1
        if irmao >= len(nivel):
            irmao = posicao
        caminho.append(nivel[irmao].hex())
        posicao //= 2
    return {'indice': indice, 'contagem': len(eventos), 'irmaos': caminho}


def verificar_inclusao(evento: dict, prova: dict, raiz_confiavel: str) -> bool:
    try:
        indice, contagem = prova['indice'], prova['contagem']
        if type(indice) is not int or type(contagem) is not int:
            return False
        if not 0 <= indice < contagem:
            return False
        atual, posicao, largura = hash_folha(evento), indice, contagem
        irmaos = prova['irmaos']
        if not isinstance(irmaos, list):
            return False
        for texto in irmaos:
            if largura <= 1:
                return False
            irmao = bytes.fromhex(texto)
            if len(irmao) != 32:
                return False
            if posicao % 2:
                atual = hash_par(irmao, atual)
            else:
                if posicao + 1 >= largura and irmao != atual:
                    return False
                atual = hash_par(atual, irmao)
            posicao //= 2
            largura = (largura + 1) // 2
        if largura != 1:
            return False
        calculada = hashlib.sha256(b'\x02' + contagem.to_bytes(8, 'big') + atual).hexdigest()
        return calculada == raiz_confiavel
    except (KeyError, ValueError, TypeError, OverflowError):
        return False


def carregar(caminho: Path) -> list[dict]:
    eventos = [json.loads(linha) for linha in caminho.read_text(encoding='utf-8').splitlines()
               if linha.strip()]
    validar(eventos)
    return eventos


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--eventos', type=Path, default=Path(__file__).with_name('eventos.jsonl'))
    parser.add_argument('--corte', type=int, default=3)
    args = parser.parse_args()
    eventos = carregar(args.eventos)
    raiz = raiz_merkle(eventos)
    prova = prova_inclusao(eventos, 1)
    alterado = deepcopy(eventos[1])
    alterado['dados']['beneficiario'] = 'Pessoa C'
    print(json.dumps({
        'estado': reconstruir(eventos, args.corte, 'P-2026-001'),
        'contagem': len(eventos),
        'raiz_didatica_sha256': raiz,
        'inclusao_valida': verificar_inclusao(eventos[1], prova, raiz),
        'alteracao_aceita': verificar_inclusao(alterado, prova, raiz),
    }, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    main()
