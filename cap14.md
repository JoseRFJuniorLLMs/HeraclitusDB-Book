# Capítulo 14 — O Motor Multimodal — HNSW, Grafo Temporal, BM25 e RRF

> *"A mente humana não pensa apenas em palavras, nem apenas em distâncias, nem apenas em conexões. Ela converge tudo em uma única síntese de significado."*

---

## O fim dos bancos de dados fragmentados

A arquitetura típica de inteligência artificial corporativa nos últimos anos virou uma colcha de retalhos insustentável:
- Um cluster de **Elasticsearch** para busca de palavras-chave (BM25);
- Um cluster de **Pinecone/Milvus** para busca de similaridade vetorial (HNSW);
- Um cluster de **Neo4j** para mapear relações entre entidades;
- Um cluster de **Postgres** para dados relacionais e auditoria.

O resultado dessa fragmentação é o colapso da consistência temporal:
Quando um documento é atualizado, o vetor é atualizado 500 milissegundos depois no Milvus, o texto demora dois segundos para indexar no Elasticsearch e a aresta no Neo4j falha por timeout de rede. O sistema passa a viver em um estado perpétuo de esquizofrenia de dados.

O HeraclitusDB unifica todas essas modalidades sobre o mesmo log canônico através de quatro motores especializados que alimentam o crate `heraclitus-retrieval`:

```text
MOTOR MULTIMODAL UNIFICADO DO HERACLITUSDB
                              [ Consulta do Agente / Humano ]
                                             │
             ┌───────────────────────────────┼───────────────────────────────┐
             ▼                               ▼                               ▼
    [ BM25 Text Index ]             [ HNSW Vector Index ]          [ Temporal Graph Index ]
   (heraclitus-index-text)         (heraclitus-index-vector)       (heraclitus-index-graph)
             │                               │                               │
       Ranking Texto                   Ranking Vetor                  Ranking Relações
             │                               │                               │
             └───────────────────────────────┼───────────────────────────────┘
                                             │
                                             ▼
                      [ RRF — Reciprocal Rank Fusion em 2 Estágios ]
                                (heraclitus-retrieval)
                                             │
                                             ▼
                               [ Resultado Unificado Perfeito ]
```

## A fusão por RRF (Reciprocal Rank Fusion)

Em vez de tentar normalizar pontuações heterogêneas (como o score BM25 não delimitado e a distância cosseno de 0 a 1), o crate `heraclitus-retrieval` utiliza o algoritmo de **Reciprocal Rank Fusion (RRF)**:

$$RRF\_Score(d) = \sum_{m \in M} \frac{1}{k + r_m(d)}$$

Onde $M$ representa os motores de busca (texto, vetor, grafo), $r_m(d)$ é a posição do documento no ranking do motor $m$, e $k$ é uma constante de suavização (padronizada em $60$).

O RRF garante que um documento que apareceu em 3º lugar no vetor e em 2º lugar no texto supere um documento que apareceu em 1º no vetor mas não tinha nenhuma correspondência contextual nas relações do grafo temporal.

A recuperação da verdade torna-se robusta, sem pontos cegos e perfeitamente ancorada no mesmo LSN histórico.
