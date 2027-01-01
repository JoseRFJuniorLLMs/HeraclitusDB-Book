# Ficha de benchmark — carga de 20M do HeraclitusDB + comparação honesta

> Documento editorial para o livro. **Regra desta ficha:** só entram números
> realmente medidos e registrados nas fontes abaixo. O que não foi medido está
> listado como não medido — não é lacuna para preencher com estimativa disfarçada.
> Número sem método é propaganda; número com método é evidência, ainda que local.

**Fontes:** `~/workspace/your_files/heraclitusdb-carga-20m-2026-12-31.md`
(relatório da carga, duas rodadas, 31/12/2026) e `~/workspace/livro-reconstrucao/`
(originais do livro; referência arquitetural v4.1.0, commit `1d03d62` da `main`).

**Resumo em uma frase:** na mesma VM de 7,8 GB, a carga primeiro morreu por
memória (índices em RAM, ~880 bytes/registro; OOM em 5,293M na primeira rodada e
platô em 7,341M), e depois da correção dos índices para disco completou
**20.000.000 de registros** com RAM do servidor entre **0,87 e 1,20 GB**,
sobrevivendo a `kill -9` e a 3 reinícios da VM sem perda nem duplicação.

---

## 1. Ambiente

| Item | Registrado |
|---|---|
| Máquina | VM (contêiner: `swapon` retornou *Operation not permitted*; zram indisponível) |
| RAM total da VM | 7,8 GB (cota de ~6 GB citada no relatório) |
| Disco total da VM | 150 GB; trava de segurança da carga em 120 GB (nunca chegou perto) |
| Sistema | Linux (a linha v4 é Linux-only; sem caminho Windows/macOS suportado para o servidor) |
| PostgreSQL (origem) | 16.16, em `127.0.0.1:55432`, **na mesma VM** — competindo por RAM/CPU com o HeraclitusDB |
| HeraclitusDB | gRPC `127.0.0.1:7474`, HTTP/painel `127.0.0.1:7475/painel` (`panel = true`, HTTP 200 durante toda a carga) |
| Configuração | segmentos de 64 MB, fsync `shared`, **sem cifra em disco**, token único de escrita, edição núcleo (`modules = []`) |
| Rodada 1 (antes da correção) | branch `release/v4.0.0`, commit compilado `2490bb0` |
| Rodada corrigida | branch `fix/indices-em-disco`, PR #52, issue #49 (o livro enquadra o resultado na v4.1.0) |
| Build | Rust 1.96.0 (rustup); release de `heraclitus-server` + `heraclitus-intake` + `heraclitus-cli` em **14m03s**; build `--features full,tier,analytics,distill` em **36m19s** |
| Cliente dos testes | Node, via gRPC |

**Não registrado no relatório (não inventar):** modelo e nº de núcleos da CPU,
frequência, distribuição e versão do kernel, tipo de disco (SSD/NVMe/HDD),
filesystem, IOPS/latência de fsync do disco. Quem for reproduzir precisa medir
isso — a ficha não pode afirmar o que a bancada não anotou.

## 2. Método

Isto foi uma **carga de ponta a ponta**, não um microbenchmark isolado do append:

1. Tabela `public.carga` no PostgreSQL (`id, orgao, valor, descricao, criado_em`).
2. Captura instalada com `heraclitus-intake postgres-sql public.carga:id` —
   outbox + trigger na mesma transação da origem (o desenho Carontes; **não** é
   leitura de WAL).
3. Intake: `heraclitus-intake postgres --attr orgao=orgao --interval-ms 100`.
4. Smoke test antes da carga grande: 1.000 registros, outbox drenou para 0,
   head = 1001.
5. Carga em transações de 50.000 linhas no PostgreSQL, com ritmo controlado
   para o outbox não passar de ~350 mil pendentes.
6. Regra operacional da rodada: servidor caiu, sobe de novo — nunca deixar
   parado. Houve `kill -9` provocado e 3 reinícios da VM no caminho.
7. Verificação final por contagem independente: PostgreSQL 20.000.000,
   outbox 0, head 20.000.000; exportação Parquet somada com pyarrow:
   20.000.000 de linhas em 4.000 arquivos.

Limites do método, ditos em voz alta: **um** escritor (o intake), tudo em
localhost na mesma VM, formato de registro único (`doc_id` único, chave de
idempotência única, atributo `orgao`), sem repetições controladas da rodada
inteira. O tamanho em bytes de cada registro e a cardinalidade de `orgao`
**não foram registrados** — sem isso, ninguém reproduz a carga byte a byte.

## 3. Throughput (vazão da tubulação inteira: Postgres → outbox → intake → append)

| Rodada | Vazão medida |
|---|---|
| Rodada 1 (índices em RAM) | 5.020–5.594 registros/s enquanto o servidor viveu (média ~5,1 mil/s); ~13,4 min até 4.074.000 registros; morreu por OOM a ~4,12M, ~4,89M e ~5,29M |
| Rodada corrigida (índices em disco) | ~4.400/s no início, caindo para ~750–1.000/s no fim; média da rodada final ~835/s; janela 16:30–21:09 UTC **com interrupções** (`kill -9` provocado + 3 reinícios da VM), logo não é tempo puro de carga |

Por que a vazão cai no fim — e por que isso é honesto, não vergonhoso: o fan-out
de bloom filters em 44 segmentos de atributo selados, mais o custo de selagem.
E um detalhe de método que muda a leitura do número: transações de 50 mil linhas
caem no caminho um-a-um do intake (`MAX_LOTE=1000`); lotes de 1.000 usam
AppendBatch atômico. Ou seja: **835/s é a vazão desta tubulação nesta
configuração, não o teto de append do motor** — esse teto, isolado, não foi
medido. (A frase "a 5,1 mil/s fecharia os 20M em ~65 minutos", do relatório da
rodada 1, é extrapolação, não medição.)

A pausa de ~25 s conhecida da 4.0.0 não reapareceu como padrão: um único soluço
curto (~20–30 s) por volta de 1,55M registros na rodada 1, coincidente com
checkpoint/packing, do qual se recuperou sozinho.

## 4. Latências — médias e faixas medidas; percentis NÃO medidos

**p50/p95/p99 não foram medidos em nenhuma operação.** Não há histograma nesta
carga. O que existe são médias de um loop sob carga e faixas de consultas
pontuais na bateria final:

Loop sob carga — 134 ciclos, 0 erros (médias):

| Operação | Média | Observação |
|---|---|---|
| Atributo `doc_id` | 76,6 ms | máximo 2,23 s durante selagem de segmento |
| `HISTORY` | 5,1 ms | |
| `AS OF` | 2,9 ms | |
| `PROVENANCE` | 2,0 ms | |
| `Prove` | 47,6 ms | |
| `SignedState` | 24,4 ms | |
| Atributo com muitos postings (`table`, LIMIT 5) | 498 ms | o planejador materializa postings antes do LIMIT e segura o lock de leitura, travando a escrita durante a consulta — defeito registrado, não escondido |

Bateria final sobre os 20M (consultas pontuais, faixas observadas):

| Consulta | Faixa |
|---|---|
| `doc_id` primeiro / meio / último / inexistente | 112–122 ms / 26–28 ms / 3–4 ms / 10–12 ms (fan-out em 44 segmentos) |
| `HISTORY` | 20–31 ms |
| `AS OF` | 9–11 ms |
| `Prove` do último LSN | 37–65 ms |
| SQL analytics `count(*)` com `as_of=100000` | 12,4 s para 100.000; sem janela, o orçamento de materialização (128 MB) recusou com 413 e explicação — comportamento correto |

Nota de leitura: médias sem percentil escondem a cauda — e a cauda apareceu
(2,23 s na selagem). O livro pode citar as médias **como médias deste loop**;
não pode convertê-las em "p99 de X ms". Isso seria mudar a régua.

## 5. Recuperação pós `kill -9` e reinícios

| Evento | Tempo medido |
|---|---|
| Rodada 1: reinício após 1ª morte (~4,12M) | boot ~1m42s; replay das views a ~7,2–7,5 mil eventos/s; intake retomou sozinho |
| `kill -9` provocado em 9,07M | watchdog religou em 5 s; boot completo 2m20s (replay das views 1m25s a ~113 mil eventos/s; checkpoint de views estava em 161 mil porque `checkpoint_interval_secs=0`) |
| Boot com 20M após `kill -9` | **2m46s**, head 20.000.000 intacto, consultas conferidas, RAM ociosa 870 MB |
| Outros boots registrados | 2m11s, 2m01s, 2m21s, 2m40s (13,7M), 4m14s (13,7M, replay mais lento) |
| 3 reinícios da VM durante a carga | head preservado em todos; intake retomou sozinho; nada perdido nem duplicado (outbox + chave de idempotência) |

O gargalo do boot é o **replay das views**, não os índices — e o número foi
medido com checkpoint de views praticamente desligado. Com checkpoint bem
configurado, o tempo tende a cair; quanto, **não foi medido**. RTO "de
produção" não é este número; é este número nestas condições.

## 6. Memória por subsistema

Antes da correção (medido em 5.293.001 registros):

| Subsistema | Memória |
|---|---|
| Índice de atributos (attr) | 3.300 MB |
| Índice de grafo | 1.350 MB |
| **Total dos índices** | **4.650 MB ≈ 880 bytes/registro** |
| RSS do servidor (parado) | 5,28 GB; na 1ª morte, RSS acima de 5 GB e RAM disponível abaixo de 200 MB |

Extrapolação registrada no relatório (não medição): 20M pediriam ~17,6 GB só de
índices. Teto prático daquela versão nesta VM: ~5 milhões de registros.

Depois da correção (attr sela em disco com teto de 256 MB em RAM,
`HERACLITUS_ATTR_RAM_MB`; grafo enxuto sem duplicação de atributos):

| Ponto | RAM do servidor |
|---|---|
| 1,7M registros | 442 MB |
| 7,34M (o platô antigo) | 851 MB |
| 20M | 1.193 MB (faixa da rodada: 0,87–1,20 GB; ocioso pós-boot: 870 MB) |

`/stats` em 20M: attr **238 MB**, grafo **876 MB** (43,8 bytes/registro só de
grafo; `graph_nodes` 20.000.000). Atenção editorial: o texto do livro cita
"grafo ~35 bytes/registro sem pais" — é outra contabilidade (sem pais); a ficha
segue os números do `/stats` do relatório. Não misturar os dois sem explicar.

Limite registrado na mesma fila de testes: ligar **search + graph + soc + agent
juntos sobre os 20M estourou a RAM no replay das views** (5,3 GB em 5,4M de 20M
replayados). Módulos sobre base grande precisam de checkpoint de views ou
máquina maior. É o defeito "orçamento global de memória" (issue #53) aparecendo
em medição — e é a frase que dá credibilidade a todas as outras.

**Não medido:** memória isolada de views, busca, SOC e agente (só o estouro
combinado); RAM/CPU do PostgreSQL (só se sabe que `shared_buffers` foi reduzido
a 128 MB numa tentativa da rodada 1) e do intake.

## 7. Disco

| Item | Rodada 1 (5,293M) | Final (20M) |
|---|---|---|
| HeraclitusDB | 6,0 GB | 22 GB (log 17 GB, views 4,6 GB, 44 segmentos de atributo) |
| PostgreSQL | 5,1 GB | 3,7 GB |
| Compressão dos segmentos packed | razão ~0,14–0,16 | — |
| Exportação lakehouse | — | 4.000 segmentos → 4.000 arquivos Parquet, 16 GB, `_delta_log` com 4.001 versões e metadados Iceberg; ritmo ~90–165 segmentos/min; retomou sozinha após reinício da VM (1.154 → 4.000 sem duplicar) |

Verificações que acompanharam a carga: 0 falhas de verificação canônica/CRC;
`heraclitus verify` num segmento selado passou (5.000 registros, raiz lógica
conferida) e uma cópia com 1 byte adulterado foi detectada (CRC, rc=1, offset
exato); auditor independente guardou o primeiro estado assinado com 20.000.000
de registros (rc=0); compliance ancorou e carimbou o estado em modo local
ACT-dev — **não é ICP-Brasil**; Raft com 3 nós na mesma VM replicou e leu nos 3
nós (teste funcional, não de desempenho).

## 8. O que NÃO foi medido (lista explícita)

- CPU: modelo, núcleos, utilização durante a carga. SO: distribuição e kernel.
  Disco: tipo, IOPS, latência de fsync. Filesystem.
- p50/p95/p99 de qualquer operação (escrita ou leitura). Latência de append
  isolada, fora da tubulação Postgres→outbox→intake.
- Throughput de leitura (consultas/s), clientes concorrentes, escritores
  concorrentes, carga mista leitura+escrita.
- Tamanho em bytes do registro e cardinalidade do atributo `orgao`.
- Cache frio vs. quente nas consultas; qualquer coisa fora de localhost
  (rede real não entrou na medição).
- RAM/CPU do PostgreSQL e do intake; memória isolada de views/busca/SOC/agente.
- Repetibilidade: a rodada completa não foi repetida N vezes com variância.
- Escala além de 20M; desempenho multi-nó (Raft foi só funcional, 3 nós na
  mesma VM); tempo de failover; tempo de backup/restore.
- Desempenho com cifra em disco ligada, com outros modos de fsync, ou com
  checkpoint de views bem configurado (o boot medido tinha checkpoint ~desligado).
- Comparação direta, na mesma bancada, contra qualquer outro banco. **Não houve
  benchmark comparativo.** A seção seguinte é arquitetura, não corrida.

**Frase que pode ir para o livro:** "20.000.000 de registros, RAM do servidor
entre 0,87 e 1,20 GB numa VM de 7,8 GB, sobrevivendo a `kill -9` e reinícios
sem perda nem duplicação — depois de a mesma carga morrer por memória com os
índices em RAM."
**Frase que não pode:** "mais rápido que X", "p99 de Y ms", "escala para Z" —
nada disso foi medido.

---

## 9. Comparação honesta — melhor, pior, diferente (sem benchmark inventado)

Nenhum dos sistemas abaixo foi rodado nesta bancada. O que segue é posição
arquitetural: onde o HeraclitusDB aposta diferente, onde ele perde feio em
maturidade, e onde a comparação nem faz sentido porque os bichos são de outra
espécie. Quem quiser número comparativo que monte a bancada — com a mesma
régua para todos, inclusive para nós.

### PostgreSQL — o vizinho respeitável que foi a origem da carga

O PostgreSQL é o adulto da sala: SQL completo, transações relacionais,
ecossistema de décadas, ferramentas para tudo. Nisso o HeraclitusDB perde sem
discussão — não é um substituto relacional e não finge ser. A diferença é de
pergunta: o Postgres guarda o estado atual (o WAL é mecanismo interno, não
produto); o HeraclitusDB guarda a história como produto — `HISTORY`, `AS OF`,
`PROVENANCE`, prova de inclusão, estado assinado. Tanto que, na carga de 20M,
eles não competiram: o Postgres foi a margem de origem e o Carontes fez a
travessia por outbox transacional. Quem precisa responder "qual é o valor
agora?" com joins e constraints fica no Postgres. Quem precisa responder "como
chegamos aqui, e prove" é que atravessa o rio.

### RocksDB — a biblioteca, não o banco

RocksDB é um motor de armazenamento chave-valor embutido, LSM, maduro e
testado em escala que o HeraclitusDB não viu nem de binóculo. Como motor puro,
perdemos em maturidade — inclusive compactação de segmentos é um dos quatro
grandes defeitos pendentes do HeraclitusDB (issue #53), justamente o tipo de
coisa que o RocksDB faz há anos. Mas a comparação é de camada: RocksDB é a
peça que você embute; HeraclitusDB é o sistema inteiro — log append-only,
índices, consultas temporais, provas, exportação lakehouse. Dizer "somos
melhores que o RocksDB" seria como um restaurante se gabar de vencer o fogão.
O fogão é ótimo. A pergunta é quem cozinha — e quem assina o recibo.

### FoundationDB — o distribuído de verdade

FoundationDB é transação distribuída ACID em escala, com anos de operação
séria nas costas. Nesse terreno o HeraclitusDB perde de forma declarada: o
Raft dele vive atrás de feature, foi exercitado com 3 nós na mesma VM, ainda
não tem autenticação entre nós (issue #53), e o modo padrão continua sendo log
shipping de líder único, sem promessa de failover. A aposta é outra: não é
"transações genéricas em qualquer escala", é "história auditável de um
domínio, com prova". Se o problema é escalar escrita transacional por dezenas
de máquinas, a resposta honesta hoje é FoundationDB (ou afins). Se o problema
é um tribunal perguntando "prove que este registro existia assim, neste
instante", aí a conversa muda — e é para essa conversa que o HeraclitusDB
existe.

### EventStoreDB — o primo mais próximo

É o concorrente de verdade: event sourcing, streams, projeções, assinaturas,
anos de produção. Em maturidade de ecossistema e clustering comprovado, o
HeraclitusDB está atrás, e fingir o contrário seria marketing. A diferença
está no que cada um considera o centro: no EventStoreDB, o centro é o fluxo de
eventos da aplicação; no HeraclitusDB, é a evidência — segmentos selados com
CRC e raiz lógica, `Prove`, estado assinado, auditor independente, exportação
Parquet/Iceberg/Delta verificada linha a linha, e módulos de grafo e busca
como projeções reconstruíveis sobre o mesmo log. Um é a espinha dorsal de um
sistema event-sourced; o outro quer ser a espinha dorsal **e** o cartório.
Cartório sem maturidade operacional, porém, é só uma promessa bem-intencionada
— e o livro sabe disso.

### Neo4j — o grafo com nome próprio

Neo4j é banco de grafo nativo, com Cypher, ecossistema e uma década de gente
resolvendo problema de grafo com ele. O grafo do HeraclitusDB é um módulo —
nem vem na edição núcleo (na carga de 20M, `NEIGHBORS` respondeu
`FAILED_PRECONDITION` porque `modules=[]`; com o módulo ligado, em instância
separada, `NEIGHBORS`/`TRAVERSE`/`WHY` funcionam sobre arestas de
proveniência). Como banco de grafo, perdemos. A diferença é de hierarquia:
no Neo4j, o grafo é a verdade; aqui, a verdade é o log, e o grafo é uma
projeção que pode ser descartada e reconstruída. Isso é pior para explorar
grafos o dia inteiro e melhor para responder "de onde veio esta aresta, e ela
existia na data X?". Cada um otimiza para a pergunta que considera sagrada.

### Qdrant — o especialista em semelhança

Qdrant faz busca vetorial aproximada (ANN) com a competência de quem só faz
isso. O HeraclitusDB não é um banco vetorial: tem busca textual (`RECALL`,
módulo) e carrega embeddings no esquema exportado, mas nenhuma medição de ANN
foi feita — nem qualidade de recall, nem latência de vizinhos. Nisso, perde
por não competir. A diferença é filosófica e prática: Qdrant responde "o que
se parece com isto?"; HeraclitusDB responde "o que aconteceu, em que ordem, e
como você prova?". São perguntas de sistemas de agente bem diferentes — um
dá memória associativa, o outro dá memória auditável. Um agente sério talvez
precise das duas; confundir uma com a outra é que não pode.

---

### Fecho editorial

O padrão que emerge das seis comparações é o mesmo: **maturidade, escala
distribuída e ecossistema são dos outros; história como produto, prova e
reconstruibilidade são a aposta daqui.** E os quatro grandes defeitos
pendentes — orçamento global de memória, compactação de segmentos,
autenticação de nós Raft e manifesto de backup assinado — ficam nomeados ao
lado de qualquer número, porque um relatório de carga sem nenhum limite
registrado não é um relatório: é um anúncio.
