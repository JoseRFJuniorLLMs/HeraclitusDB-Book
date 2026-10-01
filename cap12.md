# Capítulo 12 — AS OF LSN — O Tempo Como Operador de Consulta, Não Coluna

> *"A pergunta 'o que é verdade agora?' é trivial. A pergunta que define a justiça é: 'o que era a verdade naquele exato instante?'"*

---

## O inferno do Point-In-Time em bancos comuns

Tente fazer a seguinte consulta no seu banco de dados corporativo atual:

> *"Qual era o endereço fiscal da empresa Alfa e a lista exata de seus procuradores cadastrados às 14h02m18s do dia 15 de março do ano passado?"*

Se você usa bancos tradicionais, a resposta será um pesadelo:
- No Postgres: a menos que você tenha mantido backups arquivados de WAL daquela data e gaste horas subindo uma instância paralela em outra máquina para fazer Point-In-Time Recovery (PITR), a informação está irremediavelmente perdida.
- No MongoDB: se o documento foi atualizado, o estado anterior evaporou.
- No Neo4j: se as arestas entre a empresa e os procuradores foram deletadas, o grafo não guarda memória da topologia passada.

No HeraclitusDB, essa consulta é uma operação nativa de primeira classe expressa em linguagem Cypher/GQL temporal via crate `heraclitus-query`:

```cypher
MATCH (e:Empresa {cnpj: "12.345.678/0001-90"})<-[:PROCURADOR_DE]-(p:Pessoa)
AS OF LSN 8491204
RETURN e.razao_social, p.nome, p.cpf
```

```text
EXECUÇÃO DA QUERY TEMPORAL "AS OF LSN"
Log Canônico: LSN 0 ──────────────► LSN 8491204 ──────────────► LSN 12000000 (Hoje)
                                          │
                                          ▼
                [ O Query Planner congela a visão dos índices ]
                [ neste corte horizontal exato do tempo       ]
                                          │
                                          ▼
                      Resposta Exata, Imediata e Determinística
```

## Como o Query Engine executa time-travel sem duplicar dados

Uma dúvida compreensível é: *"Para permitir consultas no passado, o HeraclitusDB duplica o banco de dados inteiro a cada LSN?"*

Absolutamente não. A duplicação tornaria o armazenamento inviável. O milagre técnico reside no design dos índices históricos laterais:

1. **Índices de Atributos com Intervalos de Validade:** Cada entrada de atributo no crate `heraclitus-index-attr` guarda pares `(LSN_criado, LSN_anulado)`. Uma query com `AS OF LSN K` executa uma busca binária simples recuperando apenas os registros onde $\text{LSN\_criado} \le K < \text{LSN\_anulado}$.
2. **Grafos Temporais Reversíveis:** No crate `heraclitus-index-graph`, as arestas possuem identificadores temporais monótonos. Navegar no passado significa filtrar a travessia de adjacência ignorando nós e arestas cujo LSN de nascimento seja superior a $K$.
3. **Imutabilidade Estrutural:** Como os blocos do HRKL nunca sofrem mutações, ler o estado do LSN $K$ não exige travas de leitura (*locks*). Uma consulta histórica pode rodar por quatro horas sem impactar em um único microssegundo as escritas que continuam entrando na cabeça do log.

O tempo deixa de ser uma coluna solta e vira a coordenada fundamental da consulta.
