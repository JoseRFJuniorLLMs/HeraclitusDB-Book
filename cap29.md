# As geometrias e as linguagens — exemplos que dá para seguir com o dedo

> “Tudo flui, nada permanece.”
> — Heráclito (paráfrase consagrada)

“HNSW e Busca Vetorial no Azure AI Search”, “O Pecado Original dos Embeddings”, “Priming Semântico em EVA-Mind” e “GraphRAG com Amazon Bedrock” são os ensaios por trás das geometrias deste capítulo.


## A ideia em uma frase

> “Todos os homens, por natureza, desejam saber.”
> — Aristóteles, *Metafísica*, livro I, frase de abertura

O HeraclitusDB não tem "um modelo de dados com índices". Tem **um log** (a
história, append-only) e **várias geometrias derivadas** sobre ele — cada uma
responde a um tipo de pergunta e nenhuma é a verdade:

| Geometria | Pergunta que responde | Estrutura (crate) | Superfície | Edição |
|---|---|---|---|---|
| Tabular / atributos | "quais registros têm `fornecedor = X` e valor > Y?" | índice `(campo, valor) → [LSN]`, segmentos selados em disco (`heraclitus-index-attr`) | `MATCH … WHERE …` | núcleo |
| Tempo (bi-temporal) | "o que valia no dia 10? o que se sabia no dia 10?" | `valid_from/valid_to` + LSN/HLC no próprio log | `HISTORY`, `VALID AT`,<br>`AS OF` | núcleo |
| Texto (BM25) | "quais documentos falam de *dispensa de licitação*?" | índice invertido BM25, postings comprimidos (`heraclitus-index-text`) | canal do `RECALL` (não há operador BM25 isolado) | módulo `search` |
| Vetor / similaridade | "o que é parecido com isto, mesmo com outras palavras?" | HNSW próprio sobre variedade produto H⊗S⊗E (`heraclitus-index-vector` + `heraclitus-manifold`) | `NEAREST`, `DIST_HYP/SPH/EUC/PRODUCT` | módulo `search` |
| Grafo causal | "o que levou a esta decisão?" | adjacência de `parents` (`heraclitus-index-graph`) | `WHY`, `PROVENANCE` | núcleo |
| Grafo de relações | "quem é sócio de quem, e desde quando?" | grafo temporal probabilístico (arestas assert/retract, crença log-odds) | `NEIGHBORS`, `TRAVERSE`, `MATCH (a)-[r]->(b)`, `HYPOTHESES`, `COMMUNITY`, `METRICS`, `SIMULATE` | feature `graph` + módulo ligado |
| Identidade | "estes três cadastros são a mesma empresa?" | resolução de entidades temporal (`entity.rs`) | `RESOLVE`, `CLUSTER` | feature `graph` + módulo ligado |
| Ativação (memória) | "o que foi muito usado e há pouco tempo?" | ACT-R, `B = ln Σ t^(−d)` (`heraclitus-activation`) | canal do `RECALL` (sem operador próprio) | módulo `search` |
| Híbrida | "junte texto + vetor + grafo + recência num ranking só" | RRF (k=60) + reranker linear no `RECALL`; soma ponderada normalizada no `FUSE` | `RECALL`, `FUSE` | módulo `search` (+ `graph` p/ o canal de grafo do `FUSE`) |
| Colunar / analítica | "some os valores por fornecedor, por mês" | Arrow/DataFusion sobre a tabela `events`; Parquet/Iceberg/Delta no tier frio | SQL (`POST /sql`), Arrow Flight | features `analytics`/`tier`, compiladas à parte |
| Consolidação | "que fatos estáveis emergem de muitas observações?" | clustering no manifold → eventos `FactDerived` (`heraclitus-distill`) | nenhuma consulta: roda por política/configuração | feature `distill`, à parte |

Três distinções operacionais ficam visíveis o tempo todo — o capítulo 14, o das views, já as fez: **existe no workspace ≠ compilado neste build ≠ ligado na configuração**.
A edição de núcleo (`default = []`) grava, consulta por atributo/tempo/causa e
prova. A edição completa (`--features full`) traz o código dos módulos
`search`, `graph`, `soc`, `agent` e a replicação, mas eles só ligam com
`modules = ["search", "graph"]` na configuração. `analytics`, `tier`,
`distill` e `gpu` compilam à parte. Um módulo ligado depois constrói seus
índices a partir do histórico — a geometria é derivada, o log é a fonte.
O grafo é o caso que ensina a distinção: o crate é dependência obrigatória
do servidor, mas a feature `graph` é vazia de dependências — ela é só o
interruptor que compila os operadores do grafo temporal; sem ela, e sem o
módulo ligado na configuração, `NEIGHBORS` e companhia recusam dizendo por
quê. Crate presente não é operador ligado.


“BM25”, “Pinecone Vector Store — Hybrid Search” e “ACT-R (Adaptive Control of Thought-Rational)” — três ensaios, três geometrias. Este capítulo mostra o que elas viraram quando entraram no mesmo banco.

## O cenário único: contratos de um tribunal

> “Eu sozinho tenho mais lembranças do que terão tido todos os homens desde que o mundo é mundo.”
> — Jorge Luis Borges

Todos os exemplos usam o mesmo punhado de registros fictícios de um tribunal de
contas que guarda contratos no HeraclitusDB ao lado do sistema de origem. Um
registro é um **evento**: quem gravou (`agent_id`), o tipo (`kind`), o conteúdo
(texto), atributos pesquisáveis (`attrs`, sempre strings), os antecedentes
declarados (`parents`, ULIDs), a validade no mundo (`valid_from`/`valid_to`) e,
opcionalmente, um embedding. Não há `CREATE TABLE`, não há esquema prévio: o
índice de atributos indexa automaticamente qualquer campo que apareça em
`attrs`.

```python
import heraclitusdb
db = heraclitusdb.connect("127.0.0.1:7474", token=open("writer.token").read())

# Contrato CT-2026-001, versão 1 e depois um aditivo (mesmo doc_id).
v1 = db.append("Contrato",
    "Contrato 001/2026: limpeza predial da sede, vigência de doze meses.",
    agent_id="protocolo", session_id="contratos-2026",
    attrs={"doc_id": "ct-2026-001", "fornecedor": "LimpaBem Serviços",
           "cnpj": "00.000.001/0001-01", "valor": "1200000", "orgao": "sede"},
    valid_from="2026-02-01", return_metadata=True)

aditivo = db.append("Aditivo",
    "Aditivo ao contrato 001/2026: prorrogação e reajuste do valor mensal.",
    agent_id="protocolo", session_id="contratos-2026",
    attrs={"doc_id": "ct-2026-001", "fornecedor": "LimpaBem Serviços",
           "cnpj": "00.000.001/0001-01", "valor": "1380000", "orgao": "sede"},
    parents=[v1["event_id"]],          # o aditivo declara de onde veio
    valid_from="2026-08-01", return_metadata=True)

# Outros contratos, com embedding de brinquedo (2 dimensões
# hiperbólicas).
# Em produção o embedding vem de um modelo; aqui os números são
# escolhidos
# à mão para o leitor poder conferir as distâncias. O primeiro embedding
# gravado fixa o layout do corpus (H2⊗S0⊗E0); um layout diferente é
# recusado.
db.append("Contrato", "Contrato 002/2026: vigilância patrimonial armada.",
    agent_id="protocolo",
    attrs={"doc_id": "ct-2026-002", "fornecedor": "GuardaFirme Vigilância",
           "cnpj": "00.000.002/0001-02", "valor": "2400000", "orgao": "sede"},
    hyp=[0.10, 0.05], valid_from="2026-02-15")
db.append("Contrato", "Contrato 003/2026: asseio e conservação das unidades regionais.",
    agent_id="protocolo",
    attrs={"doc_id": "ct-2026-003", "fornecedor": "LimpaBem Serviços",
           "cnpj": "00.000.001/0001-01", "valor": "860000", "orgao": "regional"},
    hyp=[0.12, 0.04], valid_from="2026-03-01")
db.append("Contrato", "Contrato 004/2026: licenciamento de software de gestão processual.",
    agent_id="protocolo",
    attrs={"doc_id": "ct-2026-004", "fornecedor": "SisJust Tecnologia",
           "cnpj": "00.000.003/0001-03", "valor": "3100000", "orgao": "ti"},
    hyp=[0.70, 0.60], valid_from="2026-03-10")
```

Notas de reprodução: `append` devolve o LSN; com `return_metadata=True`,
devolve também o `event_id` (ULID) — é ele que entra em `parents`, `WHY` e
`PROVENANCE`. Os valores em `attrs` são strings (`"1200000"`); a comparação
numérica na consulta coage string numérica quando o outro lado é número (ver
§1). CNPJs e nomes são fictícios.

---

## 1. Tabular / atributos — a pergunta de igualdade e de faixa

> “Conhecimento é poder.”
> — Francis Bacon (paráfrase consagrada)

**Cenário.** A auditoria pergunta: "quais contratos da sede passam de um
milhão?" Num banco relacional seria um `WHERE`; aqui é o mesmo gesto, mas sobre
eventos, sem tabela declarada.

```cypher
MATCH (n:Contrato) WHERE n.orgao = "sede" AND n.valor > 1000000
RETURN n.doc_id, n.fornecedor, n.valor ORDER BY n.lsn DESC LIMIT 20
```

**Resultado esperado.** Duas linhas: `ct-2026-002` (GuardaFirme, 2400000) e
`ct-2026-001` na versão do aditivo não entra — repare: o aditivo é
`kind = "Aditivo"`, não `Contrato`, então quem casa é a v1 (1200000). Se a
pergunta é "tudo que fala deste contrato", o rótulo sai e o atributo manda:
`MATCH (n) WHERE n.doc_id = "ct-2026-001" RETURN n`. Essa é a lição didática:
**o `kind` é um atributo como outro qualquer** (o índice guarda o
pseudo-atributo `_kind`, e `_agent` para o `agent_id`), não uma tabela.

**Como resolve.** O planejador transforma `n.orgao = "sede"` em lookup no
índice de atributos — `(campo, valor) → lista de LSNs` — e hidrata só esses
registros do log; a faixa `n.valor > 1000000` usa o mapa ordenado de valores
numéricos do mesmo índice. Nada varre o log inteiro. `EXPLAIN` antes da
consulta mostra o plano (`ScanFilter`, condições, corte temporal), e
`REQUIRE LSN >= n` antes dela exige um ponto mínimo de consistência — a
consulta falha explicitamente em vez de responder de um estado atrasado:

```cypher
EXPLAIN MATCH (n:Contrato) WHERE n.orgao = "sede" RETURN n
REQUIRE LSN >= 42 MATCH (n:Contrato) RETURN n
```

**Limites honestos.** Atributos são strings; `"valor": "1.200.000"` com pontos
não coage para número. Valores muito genéricos (`"sim"`, `"true"`, `"0"`) não
são indexados de propósito — a consulta recua para varredura e continua
correta, só mais lenta. E não há `JOIN`, `GROUP BY` nem agregação nesta
linguagem: somar por fornecedor é trabalho da geometria colunar (§10).


## 2. Tempo — as duas datas (HISTORY / VALID AT / AS OF)

> “O tempo é uma criança brincando, movendo as peças de um jogo; o reinado é da criança.”
> — Heráclito, fragmento DK 52

**Cenário.** Em agosto o aditivo reajusta o contrato com efeito a partir de
agosto; em setembro, uma retificação corrige o valor com efeito retroativo a
fevereiro. O tribunal precisa responder duas perguntas diferentes que o
português mistura: *o que valia em março?* e *o que se sabia em março?*

```cypher
HISTORY("ct-2026-001")
HISTORY("ct-2026-001") VALID AT "2026-03-15"
HISTORY("ct-2026-001") AS OF TIMESTAMP "2026-03-31"
HISTORY("ct-2026-001") VALID AT "2026-03-15" AS OF TIMESTAMP "2026-09-30" WITH PROOF
```

**Resultado esperado.** `HISTORY` devolve todas as versões em ordem de LSN,
cada uma com `version`, `replaces`, `replaced_by` e `in_force`, mais
`total_versions` e o LSN `in_force`. Com `VALID AT "2026-03-15"`, só as
versões cuja validade no mundo cobre 15 de março aparecem, e `in_force` é a
mais recente delas — depois da retificação retroativa, é a retificação. Com
`AS OF TIMESTAMP "2026-03-31"`, o corte é no tempo de transação: só entra o
que já estava gravado até o fim daquele dia (um dia sem hora vale até o fim
dele), ou seja, a v1 — a retificação de setembro não existia para quem
perguntou em março. A quarta forma cruza os dois eixos e ainda anexa, em
`evidence`, o pacote de prova de todas as versões para conferir fora do banco
(`heraclitus-verify`). O documento é o atributo `doc_id`; outro atributo vai
como segundo argumento: `HISTORY("00.000.001/0001-01", "cnpj")`.

O mesmo corte vale para o `MATCH`:

```cypher
MATCH (n:Contrato) VALID AT "2026-03-15" RETURN n
MATCH (n:Contrato) AS OF LSN 3 RETURN n
MATCH (n:Contrato) VALID AT "2026-03-15" AS OF TIMESTAMP "2026-09-30" RETURN n
```

`AS OF LSN n` observa apenas LSN **menor que** `n`. Dito uma vez, com todas as letras, porque é onde o leitor erra a conta: o corte é exclusivo.
Datas aceitam `2026-03`, `2026-03-15`, `2026-03-15T14:30`,
`2026-03-15T14:30:00-03:00`; sem fuso, vale o `default_utc_offset` da
configuração.

**Por que é uma geometria.** O tempo aqui não é uma coluna: são dois eixos
ortogonais (validade no mundo × conhecimento no log) que atravessam todas as
outras geometrias — `RECALL`, `NEAREST`, `NEIGHBORS`, `TRAVERSE`, `FUSE`,
`RESOLVE`, `HYPOTHESES`, `COMMUNITY`, `METRICS`, `WHY`, `DECIDE`, `ADAPT`
aceitam `AS OF`. Nos índices de busca o corte é hoje pós-filtro por LSN com
over-fetch crescente; índice versionado para viagem no tempo é o upgrade
**planejado** (comentário no motor, audit #10). E filtrar no fim não reproduz o ranking antigo, como o capítulo 14 mostrou: o ranking de ontem foi calculado sobre o corpus de ontem.


## 3. Texto / BM25 — a pergunta pelas palavras

> “Dar um novo passo, pronunciar uma nova palavra, é o que as pessoas mais temem.” — *Crime e castigo*
> — Fiódor Dostoiévski

**Cenário.** "Ache os contratos que falam de dispensa de licitação e
emergência." Quem responde é o índice invertido: cada termo aponta para os
documentos que o contêm, e o BM25 (k1=1,2, b=0,75 no código) pontua por
frequência do termo, raridade no corpus e tamanho do documento — termo raro
pesa mais, documento longo não ganha só por ser longo. A tokenização é
simples e deve ser dita: minúsculas, quebra em não-alfanumérico, tokens de um
caractere descartados. Não há stemming nem sinônimos: "dispensa" não casa
"dispensado".

**A superfície real — e a honestidade que ela exige.** Não existe um operador
`BM25(...)` isolado na gramática. O texto entra pelo `RECALL`, que é a busca
híbrida (§9): para texto cru, os canais são BM25 + cauda quente da memtable
(contagem de ocorrências, para ler a própria escrita) + ativação ACT-R (§8),
fundidos por RRF e reranqueados. O canal vetorial fica vazio no `RECALL`
porque o motor não tem modelo de linguagem embutido para embutir a pergunta —
"no LLM in the engine", diz o comentário. Quem quer só o gesto textual usa:

```cypher
RECALL("dispensa de licitação emergência", 10)
RECALL("dispensa de licitação emergência", 10) AS OF TIMESTAMP "2026-06-30"
```

**Resultado esperado.** Até 10 linhas ranqueadas, cada uma com o episódio e um
`score` final do reranker (não é o BM25 cru). Um contrato curto que repete
"dispensa" e "emergência" sobe; um contrato longo que menciona "licitação"
uma vez, desce. O `AS OF` corta candidatos gravados depois de junho — com a
ressalva do §2 sobre ranking antigo. Pela API, o mesmo gesto existe como
`db.recall("dispensa de licitação", k=10)` no SDK Python e como RPC `Recall`
no gRPC.


## 4. Vetor / similaridade — a pergunta pelo parecido

> “O sofrimento e a dor são sempre inevitáveis para uma consciência ampla e um coração profundo.” — *Crime e castigo*
> — Fiódor Dostoiévski

**Cenário.** "Mostre contratos parecidos com o de limpeza, mesmo que não usem
a palavra limpeza." É o caso do ct-2026-003 ("asseio e conservação"): texto
diferente, embedding vizinho (`hyp=[0.12, 0.04]` contra `[0.10, 0.05]` do
ct-2026-002 — no brinquedo, vizinhança é o que o autor do embedding declarou;
em produção, quem declara é o modelo, numa versão — e essa procedência precisa ser cobrada de quem grava).

A geometria não é euclidiana plana: o embedding é um ponto da **variedade
produto** `H^a × S^b × E^c` — componente hiperbólica (bola de Poincaré,
norma < 1; boa para hierarquias), esférica (norma = 1; boa para direção/
tópico) e euclidiana — com distância
`sqrt(w1·dH² + w2·dS² + w3·dE²)`. A assinatura padrão é H³²⊗S⁸⊗E⁸,
curvaturas −1 e +1, pesos 1. O índice é HNSW implementado no próprio crate
(m=16, ef_construction=200), com filtro por bitmap; é busca aproximada —
troca custo por cobertura, sem garantia de achar todos os vizinhos.

```cypher
NEAREST([0.11, 0.05], 3)
NEAREST([0.11, 0.05], 3) AS OF LSN 100
MATCH (n:Contrato) WHERE DIST_HYP([0.11, 0.05]) < 0.5 RETURN n
MATCH (n:Contrato) RETURN n ORDER BY DIST_PRODUCT([0.11, 0.05]) ASC LIMIT 3
```

**Resultado esperado.** `NEAREST` interpreta o vetor literal como a componente
hiperbólica (projetando-o para dentro da bola) e devolve os k mais próximos
com a distância — ct-2026-003 e ct-2026-002 primeiro, o de software
(`[0.70, 0.60]`) longe. `DIST_HYP/SPH/EUC` medem uma componente só, dentro do
`WHERE` ou do `ORDER BY`; `DIST_PRODUCT` fatia o vetor plano pelas dimensões
do próprio episódio (H, depois S, depois E) e mede o produto inteiro. A
dimensão é conferida com igualdade estrita: vetor de dimensão errada
simplesmente não casa (não trunca em silêncio), e episódio sem embedding
nunca é "o mais próximo" por acidente.

**Limites honestos.** O banco não gera embedding: quem grava fornece
`hyp`/`sph`/`euc` (SDK/gRPC) — o servidor MCP de exemplo embute com
bge-small via fastembed, fora do motor. O primeiro embedding fixa o layout do
corpus; misturar modelos/dimensões é recusado na gravação. Similaridade é
candidatura a leitura, não parentesco administrativo — a frase do capítulo 14, aqui com o exemplo na frente.

> — Então o vizinho mais próximo é o primo? — perguntou EVA.
> — É o primo que a geometria apontou. Parentesco quem prova é documento; distância só apresenta a família.


## 5. Grafo — duas perguntas diferentes com a mesma palavra

> “O homem é um mistério. É preciso decifrá-lo.”
> — Fiódor Dostoiévski

O código tem **dois grafos**, e misturá-los é o erro didático mais provável:

### 5a. Grafo causal (proveniência) — núcleo

As arestas são os `parents` declarados na gravação. "O que levou a este
aditivo?"

```cypher
PROVENANCE("<event_id do aditivo>")
WHY("<event_id do aditivo>")
WHY("<event_id do aditivo>", 5) UNTIL "<event_id da v1>"
WHY("<event_id do aditivo>") AS OF LSN 1500
```

`PROVENANCE` devolve só as causas diretas (a v1). `WHY` percorre a cadeia de
ancestrais e devolve `steps` e `roots` (onde a cadeia encosta em observações
sem pais); com `UNTIL`, devolve a cadeia causal **mínima** até a causa
nomeada (menor caminho no DAG de pais). É dependência *declarada*: prova o
que foi registrado como antecedente, não causa física — e `parents` vazio
pode ser início, fonte externa ou integração que não capturou a relação.

### 5b. Grafo de relações (temporal e probabilístico) — feature `graph`, módulo ligado

Aqui os nós são entidades nomeadas ("LimpaBem Serviços", "Maria Sócia") e as
arestas são eventos com atributos convencionados: `edge_from`, `edge_to`,
`edge_type`, e opcionalmente `edge_op` (`assert`/`retract`), `confidence`,
`hypothesis`, `stance`. Nada disso é esquema imposto pelo log — é a convenção
que a view do grafo lê; o log continua sendo a verdade e a aresta retratada
fecha um intervalo, não some.

```python
def aresta(de, para, tipo, op="assert", **extra):
    attrs = {"edge_from": de, "edge_to": para, "edge_type": tipo, "edge_op": op}
    attrs.update(extra)
    return db.append("Relacao", "", agent_id="analise", attrs=attrs)

aresta("LimpaBem Serviços", "Maria Sócia", "socio_de")
aresta("LimpaBem Serviços", "GuardaFirme Vigilância", "pagou")
aresta("Maria Sócia", "SisJust Tecnologia", "socio_de")
aresta("LimpaBem Serviços", "Maria Sócia", "socio_de", op="retract")  # saiu da sociedade
```

```cypher
NEIGHBORS("LimpaBem Serviços")
NEIGHBORS("LimpaBem Serviços", "pagou")
TRAVERSE("LimpaBem Serviços", 2)
MATCH (a)-[r:socio_de]->(b) RETURN *
MATCH (a)-[r]->(b) WHERE b = "Maria Sócia" AS OF LSN 2 RETURN *
```

**Resultado esperado.** Depois da retratação, `NEIGHBORS` mostra só a aresta
`pagou`; o `MATCH` com `AS OF` de antes da retratação ainda vê `socio_de` —
a relação viajou no tempo sem reescrever o passado. `TRAVERSE` faz BFS até a
profundidade declarada (resposta curta pode ser efeito do limite, não de
ausência). Tipos conhecidos têm polaridade: `socio_de`, `pagou`,
`similar_a`, `fraud_partner` suportam; `not_related` refuta; qualquer outro
vira `Custom` — nada é rejeitado, o log manda.


## 6. Identidade — RESOLVE / CLUSTER

> “A beleza salvará o mundo.”
> — atribuída a Fiódor Dostoiévski

**Cenário.** A LimpaBem aparece com dois cadastros: o CNPJ da matriz e um
código interno antigo. Eventos mencionam a chave em `entity_key`; uma decisão
de saneamento funde as chaves com `er_op = "merge"` (e desfaz com `"split"`).

```python
db.append("Cadastro", "", agent_id="saneamento",
          attrs={"entity_key": "CNPJ:00.000.001/0001-01"})
db.append("Cadastro", "", agent_id="saneamento",
          attrs={"entity_key": "COD-INTERNO:4471"})
db.append("Saneamento", "", agent_id="saneamento",
          attrs={"er_op": "merge", "er_a": "COD-INTERNO:4471",
                 "er_b": "CNPJ:00.000.001/0001-01"})
```

```cypher
RESOLVE("COD-INTERNO:4471")
RESOLVE("COD-INTERNO:4471") AS OF LSN 1
CLUSTER("CNPJ:00.000.001/0001-01")
```

**Resultado esperado.** Depois da fusão, `RESOLVE` da chave interna devolve a
entidade canônica (sobrevive o id lexicograficamente menor — determinístico,
independente da ordem de descoberta); `AS OF` de antes da fusão vê as
entidades separadas, porque cada atribuição é um intervalo
`[valid_from_lsn, valid_to_lsn)`. `CLUSTER` lista as chaves do grupo. A
identidade, como tudo, é derivada do log: desfazer é gravar um `split`, não
editar cadastro.


## 7. Crença, comunidade e decisão — o grafo que opina e o que age

> “Mudam-se os tempos, mudam-se as vontades.”
> — Luís de Camões

**Hipóteses concorrentes.** Duas regras de análise discordam sobre a mesma
aresta. Em vez de uma sobrescrever a outra, cada uma é uma versão com origem,
confiança e posição (`support`/`refute`); a crença agregada é log-odds
(polaridade × ln(p/(1−p)) somado e reconvertido):

```python
aresta("LimpaBem Serviços", "GuardaFirme Vigilância", "fraud_partner",
       hypothesis="R1", confidence="0.8", stance="support")
aresta("LimpaBem Serviços", "GuardaFirme Vigilância", "fraud_partner",
       hypothesis="R2", confidence="0.6", stance="refute")
```

```cypher
HYPOTHESES("LimpaBem Serviços", "GuardaFirme Vigilância", "fraud_partner")
HYPOTHESES("LimpaBem Serviços", "GuardaFirme Vigilância", "fraud_partner") AS OF LSN 1
```

Devolve as duas hipóteses e a crença resultante — evidência, não veredito.
Hipótese também viaja no tempo: só conta a partir do LSN em que foi afirmada.

**Comunidade e métricas.**

```cypher
COMMUNITY("LimpaBem Serviços")
COMMUNITY("LimpaBem Serviços", LEIDEN)
METRICS("LimpaBem Serviços")
```

Sem `LEIDEN`, comunidade é componente conexa (quem está ligado a quem); com
`LEIDEN`, é partição por modularidade (grupos densos dentro, esparsos entre).
`METRICS` devolve grau (exato em qualquer `AS OF`), centralidade
(`grau/(n−1)`) e `anomaly_score` (z-score do grau) — o "laranja" é o nó cujo
grau destoa da média.

**Contrafactual.**

```cypher
SIMULATE REMOVE EDGE ("LimpaBem Serviços", "GuardaFirme Vigilância", "pagou")
THEN COMMUNITY("LimpaBem Serviços")
```

Roda a consulta sobre um grafo hipotético (`ADD` ou `REMOVE`) sem tocar o log
nem o grafo real — o teste do motor confere que a cabeça do log não se move.

**Decisão e aprendizado.**

```cypher
DECIDE()
ADAPT()
```

`DECIDE` avalia a política versionada (padrão: `anomaly_score ≥ 1,5` sinaliza
hub; aresta `fraud_partner` com crença ≥ 0,7 sinaliza fraude) e grava cada
decisão como evento `Action` no log, com `action_id` estável
(`flag_anomaly:<nó>`, `flag_fraud:<de>-><para>`) — reavaliar não duplica.
`ADAPT` aprende o limiar da regra a partir de feedback do analista gravado
como evento (`feedback_rule`, `score`, `verdict` = confirm/reject),
maximizando F1 de forma determinística e reproduzível por replay. São
escritas disfarçadas de consulta: exigem papel de escrita, como o `CREATE`.


## 8. Ativação (ACT-R) — a geometria do uso

> “Amor é fogo que arde sem se ver.”
> — Luís de Camões

**Cenário.** Dois contratos casam igualmente com "limpeza"; um foi consultado
ontem e dez vezes no mês, o outro ninguém abre há um ano. A ativação de
base do ACT-R, `B_i = ln Σ_j t_j^(−d)` (d=0,5 por padrão,
`activation_decay` na configuração), ordena por frequência e recência juntas,
com decaimento que sai da fórmula — sem processo em segundo plano "esquecendo"
nada. Atualização e leitura são O(1) (soma exata dos últimos 8 acessos +
cauda em forma fechada).

Não há operador próprio: a ativação é um canal do `RECALL` (§9) e um sinal do
reranker. Didaticamente é a geometria mais fácil de vender errado: ela ordena
*memória de uso*, não relevância nem verdade — o contrato mais consultado pode
ser só o mais polêmico. E "esquecer" aqui é sair do topo do ranking; o
registro canônico não sai do log.


## 9. Híbrida — RRF no RECALL, soma ponderada no FUSE

> “Erros meus, má fortuna, amor ardente / em minha perdição se conjuraram.”
> — Luís de Camões

Há **duas** fusões no código, com matemáticas diferentes. Confundi-las é o
erro que este material existe para evitar.

### 9a. RECALL: fusão por posição recíproca (RRF) + reranqueamento

Cada canal (BM25, memtable, ativação — e vetor, quando há embedding da
pergunta, o que no `RECALL` de texto cru não há) devolve seu ranking. O RRF
soma, por documento, `1/(60 + posição)` em cada lista em que ele aparece —
posição, não pontuação, porque somar BM25 com distância vetorial é somar
quilômetros com nota de restaurante, como o capítulo 14 avisou. Exemplo trabalhado, com as
contas à mostra:

- Contrato A: 1º no BM25, ausente nos outros → 1/61 ≈ 0,01639.
- Contrato B: 2º no BM25 e 3º na ativação → 1/62 + 1/63 ≈ 0,03200.

B vence A sem ter vencido canal nenhum: **acordo entre canais** é o sinal.
Duplicata dentro do mesmo canal conta uma vez (melhor posição), e o desempate
é determinístico. Depois da fusão, um reranker linear recalca os finalistas
com sinais calibrados — similaridade vetorial `1/(1+d)` (peso 1,0), BM25
esmagado `b/(1+b)` (0,5), ativação (0,3), recência por LSN (0,1) — pesos
explícitos e versionáveis, não uma caixa-preta. Feedback de recuperação volta
ao log como evento `RetrievalFeedback` para retreino offline.

```cypher
RECALL("limpeza predial reajuste", 5)
```

### 9b. FUSE: grafo + vetor + texto numa soma auditável

```cypher
FUSE("limpeza", [0.11, 0.05], "<event_id da v1 do ct-2026-001>", 10)
```

Os quatro argumentos são texto, vetor, nó-âncora e k. Cada candidato recebe
três sinais normalizados pelo máximo do canal (grafo: crença das arestas que
saem da âncora; vetor: `1/(1+distância)`; texto: o score do `RECALL`), a
média ponderada (pesos padrão 1/1/1, versão 1) e um viés temporal que decai
com a idade em LSN (`exp(−0,0005·ΔLSN)`). A resposta traz o detalhamento por
canal (`graph_score`, `vector_score`, `text_score`, `score`) — é a fusão que
se explica linha a linha, e o candidato de consenso (forte nos três, topo em
nenhum) é quem ela foi feita para revelar. Mesmos insumos + mesmos pesos +
mesma versão = mesmo ranking, sempre.

> — O consenso venceu sem ganhar de ninguém? — perguntou EVA.
> — Democracia de testemunhas: ninguém gritou, todo mundo apontou. É o candidato que a fusão existe para não deixar passar.


## 10. Colunar / analítica — a pergunta de somar

> “Cessem do sábio grego e do troiano / as navegações grandes que fizeram.” — *Os Lusíadas*
> — Luís de Camões

**Cenário.** "Quanto cada fornecedor recebeu, por órgão?" Isso não é busca, é
agregação sobre o log inteiro — geometria colunar: os episódios viram uma
tabela Arrow chamada `events` e o SQL roda no DataFusion, somente leitura
(DDL/DML recusados por construção), com orçamento de materialização (padrão:
5 milhões de linhas / 128 MiB; estourou, o pedido falha barato em vez de
derrubar o servidor) e teto de 10 mil linhas de saída.

Colunas reais de `events`: `lsn`, `id`, `agent_id`, `session_id`, `ts_hlc`,
`kind`, `content`, `attrs_json`, `parents_json`, `valid_from`, `valid_to`
(NULL = aberto), `embedding_json`. Atributo não é coluna: vive dentro de
`attrs_json` — o SQL precisa extraí-lo, e o exemplo honesto mostra isso em vez
de fingir uma tabela `contratos`:

```bash
curl -s -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' \
  http://127.0.0.1:7475/sql -d '{
  "sql": "SELECT kind, COUNT(*) AS n FROM events GROUP BY kind ORDER BY n DESC",
  "as_of": 1000
}'
```

O `as_of` (LSN) limita a materialização a `lsn < as_of` — o snapshot temporal
da geometria colunar. A mesma codificação de colunas é a do Parquet do tier
frio, para o mesmo SQL dar o mesmo resultado no log quente e no arquivo frio;
com a feature `tier`, segmentos selados vão para armazenamento de objetos e a
base exporta Parquet/Iceberg/Delta (verificado em 20 milhões de linhas na
carga de 31/12/2026), e com `analytics` há ainda Arrow Flight para mover a
tabela. Nada disso substitui o log: é espelho analítico, reconstruível.


## 11. Consolidação (distill) — fatos derivados, sem consulta

> “O universo é transformação; a vida, opinião.”
> — Marco Aurélio

Com a feature `distill`, um trabalhador agrupa embeddings próximos no manifold
e, para cada cluster estável (padrão: mínimo 3 episódios, distância máxima 0,8
do centroide, teto de 64 fatos por rodada), grava um evento `FactDerived` com
`parents` = episódios do cluster. O fato derivado é um registro como outro
qualquer: tem LSN, prova e `WHY` — a consolidação não apaga as observações nem
se promove a verdade. Não há sintaxe de consulta para dispará-lo; roda por
política (`distill_interval_secs`). Exemplo de leitura do resultado:

```cypher
MATCH (n:FactDerived) RETURN n ORDER BY n.lsn DESC LIMIT 5
```


---

## As linguagens e os termos próprios

> “Não ajas como se fosses viver dez mil anos.”
> — Marco Aurélio

Geometria é a pergunta; linguagem é a boca que faz a pergunta. O HeraclitusDB tem uma linguagem própria, a GQL — não existe HQL, por mais que o nome do banco convide ao batismo; quem procurar HQL na gramática vai encontrar só o convite recusado. Ao lado dela, várias superfícies emprestadas — SQL para análise, HTTP e gRPC para integração, SDK para quem programa, MCP para agentes, Sigma para detecção. Cada superfície enxerga o mesmo log por uma janela diferente, e nenhuma janela é a casa inteira: quem consulta por SQL não prova inclusão; quem prova inclusão não agrega; quem agrega não decide. Os termos próprios seguem a mesma regra do livro inteiro: aparecem explicados onde são usados, porque termo sem explicação é senha de clube, e este banco foi feito para ser auditado por quem não estava na sala quando ele nasceu.

— Então é um banco poliglota — disse EVA.

— Poliglota com uma língua materna. As outras são tradução, e tradução se confere contra o original.

## Mapa das superfícies reais

> “A alma tinge-se da cor dos seus pensamentos.”
> — Marco Aurélio

| Superfície | O que é | Para quê | Estado |
|---|---|---|---|
| **GQL** (subconjunto Cypher/GQL + extensões) | A linguagem de consulta do motor, gramática pest em `gql.pest` | Atributo, tempo, texto, vetor, grafo, causa, decisão | núcleo + módulos |
| **SQL** (DataFusion) | SQL analítico somente leitura sobre a tabela `events` | Agregação, BI | feature `analytics` |
| **HTTP/JSON** | `POST /v1/events`, `POST /v1/query` (`{"gql": …}`), `POST /v1/prove`, `GET /v1/state`, `POST /sql`, `/stats`, `/metrics`, painel | Integração simples, curl | núcleo |
| **gRPC/Protobuf** | `Append`, `AppendBatch`, `Query`, `Prove`, `SignedState`, `Recall`, `Subscribe`, `Snapshot`, `Admin` | Integração tipada, streaming | núcleo |
| **SDK Python** | `append`, `append_many`, `query`, `history`, `why`, `provenance`, `recall`, `subscribe`, `prove`, `shred`… | Aplicações e os exemplos deste capítulo | núcleo |
| **MCP** | Servidor stdio com `remember`, `recall`, `query`, `why`, `provenance`, `stats` | Memória de agentes de IA | à parte (`mcp/`) |
| **Sigma** | Regras de detecção YAML do Sentinel | SOC: detecção sobre eventos de segurança | módulo `soc` |

## GQL — a linguagem, inteira, numa página

> “O que não é bom para a colmeia não é bom para a abelha.”
> — Marco Aurélio

Não é Cypher completo nem pretende ser: é um subconjunto deliberado
(`MATCH/WHERE/RETURN/ORDER BY/LIMIT/CREATE`) mais operadores próprios. A
gramática completa cabe numa tela (`gql.pest`); o que ela aceita é exatamente:

```cypher
-- leitura tabular e de relações
MATCH (n:Contrato) WHERE n.orgao = "sede" AND n.valor > 1000000
  VALID AT "2026-03-15" AS OF TIMESTAMP "2026-09-30"
  RETURN n.doc_id, n.valor ORDER BY n.lsn DESC LIMIT 20
MATCH (a)-[r:socio_de]->(b) RETURN *

-- escrita (vira append no log; exige papel de escrita)
CREATE (n:Nota {doc_id: "nota-1", orgao: "sede"})

-- tempo e prova
HISTORY("ct-2026-001") VALID AT "2026-03-15" AS OF LSN 100 WITH PROOF

-- busca (módulo search)
RECALL("dispensa de licitação", 10)
NEAREST([0.11, 0.05], 3)
FUSE("limpeza", [0.11, 0.05], "<event_id>", 10)

-- causa (núcleo) e grafo (módulo graph)
PROVENANCE("<event_id>")
WHY("<event_id>", 5) UNTIL "<event_id>" AS OF LSN 1500
NEIGHBORS("LimpaBem Serviços", "pagou")
TRAVERSE("LimpaBem Serviços", 2)
RESOLVE("COD-INTERNO:4471")
CLUSTER("CNPJ:00.000.001/0001-01")
HYPOTHESES("LimpaBem Serviços", "GuardaFirme Vigilância", "fraud_partner")
COMMUNITY("LimpaBem Serviços", LEIDEN)
METRICS("LimpaBem Serviços")
SIMULATE ADD EDGE ("A", "B", "socio_de") THEN COMMUNITY("A")
DECIDE()
ADAPT()

-- prefixos
EXPLAIN MATCH (n:Contrato) RETURN n
REQUIRE LSN >= 42 MATCH (n:Contrato) RETURN n
```

Regras que o leitor precisa saber uma vez: palavras-chave são
case-insensitive; strings usam aspas duplas e **não têm escape** (aspas dentro
de literal são recusadas — o SDK levanta erro antes); identificadores aceitam
letras Unicode (`MATCH (n:Licitação)`, `n.órgão` funcionam); condições ligam
com `AND`/`OR` sem parênteses nem precedência elaborada; comparações são
`= != > < >= <=`; no `RETURN` vão `*`, a variável ou `n.campo`, onde campo é
atributo ou um dos do envelope (`n.lsn`, `n.kind`, `n.agent_id`,
`n.session_id`, `n.content`). `CREATE` grava um episódio com o rótulo como
`kind` e as propriedades como `attrs` — é append, não DDL. Não há `DELETE`,
`SET`, `MERGE`, `JOIN` nem agregação: corrigir é gravar versão nova; somar é
SQL.

**Quando usar cada operador** (a tabela que o leitor cola na parede):

| Pergunta | Operador |
|---|---|
| Igualdade/faixa em atributo | `MATCH … WHERE` |
| Versões de um documento | `HISTORY` |
| O que valia / o que se sabia | `VALID AT` / `AS OF` |
| Palavras do texto | `RECALL` |
| Parecido em significado | `NEAREST` / `DIST_*` |
| Texto + vetor + grafo explicável | `FUSE` |
| Antecedentes diretos / cadeia de causas | `PROVENANCE` / `WHY` |
| Vizinhos / alcance em relações | `NEIGHBORS` / `TRAVERSE` / `MATCH (a)-[r]->(b)` |
| Mesma entidade, cadastros vários | `RESOLVE` / `CLUSTER` |
| Regras discordando de uma relação | `HYPOTHESES` |
| Grupo conectado / nó que destoa | `COMMUNITY` / `METRICS` |
| "E se esta relação não existisse?" | `SIMULATE … THEN …` |
| Sinalizar por regra, com registro | `DECIDE` |
| Recalibrar limiar com feedback | `ADAPT` |
| Somar/agrupar | SQL sobre `events` |
| Plano da consulta / consistência mínima | `EXPLAIN` / `REQUIRE LSN >=` |

## SQL, HTTP, gRPC, SDK, MCP, Sigma — em um parágrafo cada

> “Que é, então, o tempo? Se ninguém mo pergunta, sei-o; se quero explicá-lo a quem pergunta, não o sei.”
> — Santo Agostinho

**SQL** é o do DataFusion sobre `events` (§10): dialeto conhecido, somente
leitura, sem DDL/DML — quem vem de BI não aprende linguagem nova, aprende o
schema e o `attrs_json`.

**HTTP/JSON** é a porta do curl e do Carontes: gravar é
`POST /v1/events` com `agent_id`, `kind`, `content`, `attrs`, `valid_from`,
`receipt`; consultar é `POST /v1/query` com `{"gql": "…"}`; provar é
`POST /v1/prove` com `{"lsns": […]}`. O HTTP não tem TLS próprio: fica em
127.0.0.1, com proxy na frente para sair.

**gRPC** é o contrato tipado (`heraclitus.proto`): os mesmos gestos, mais
`Subscribe` (acompanhar o rio ao vivo a partir de um LSN) e o embedding como
campos `hyp`/`sph`/`euc` do `AppendRequest`. Fora de loopback exige TLS e
credenciais — sem eles o servidor nem inicia.

**SDK Python** embrulha o gRPC com os verbos do domínio (`history`, `why`,
`recall`, `shred` para o apagamento LGPD por destruição de chave) e traduz
datas Python para o formato do fio. É a superfície dos exemplos deste
capítulo porque é a que um leitor reproduz em cinco minutos.

**MCP** expõe o banco como memória de agente (`remember` grava e embute,
`recall` busca por significado fundindo vetor com o canal lexical/ativação,
`query` roda qualquer GQL). O embedding mora no servidor MCP (fastembed),
não no motor. Quem confunde os dois atribui ao banco uma inteligência que mora no cliente.

**Sigma** é a linguagem de regras de detecção do módulo `soc` (Sentinel L1):
YAML aberto de mercado, compilado pelo `heraclitus-sentinel`, não uma
invenção da casa. Exemplo de forma (regra sobre eventos de segurança):

```yaml
title: Muitas falhas de autenticação
logsource:
  product: heraclitus
detection:
  selection:
    kind: Acesso
    resultado: negado
  condition: selection
level: high
```

*(Forma ilustrativa do formato Sigma; as regras reais vivem nos arquivos que
`rules_path` aponta na configuração do Sentinel.)*

E o futuro, numa linha honesta: índices versionados para busca temporal, checkpoints mais rápidos e HUME ligado ao motor são trabalho de próximas versões — quando existirem, ganham capítulo; enquanto não existem, não ganham promessa.
