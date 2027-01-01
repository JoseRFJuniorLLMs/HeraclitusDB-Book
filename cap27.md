# Memorial dos ensaios — artigos que viraram código

> “Ao outro, a Borges, é que acontecem as coisas.”
> — Jorge Luis Borges, “Borges e Eu”, em *O Fazedor* (*El hacedor*, 1960) [original: “Al otro, a Borges, es a quien le ocurren las cosas.”]


*Parte IX — A guerra contra o autoengano*

Antes de ser capítulo, muita ideia deste livro foi artigo. Entre 2018 e 2026, o autor publicou no LinkedIn cerca de 250 ensaios — alguns técnicos, alguns especulativos, alguns francamente fora do escopo de qualquer banco de dados. Este capítulo é um memorial desse caminho: o que ele estava pensando, o artigo que saiu, e o que nasceu disso no HeraclitusDB e no ecossistema. A disciplina é a mesma do resto do livro: memória declarada como memória, ensaio não é evidência de implementação, e especulação nomeada como especulação. Um artigo pode originar uma pergunta arquitetural sem provar a resposta.

> — Esse artigo virou sistema? — perguntou EVA.
> — Esse virou pergunta boa em público. Nem todo ensaio é fundação; alguns são só o autor pensando alto, e está tudo bem desde que a ata diga isso.

## O arco inteiro, com datas

## Termos deste capítulo, sem sair do livro

> **SCD (dimensão de variação lenta)** — Guardar a versão anterior com vigência, em vez de sobrescrever.

> **RAG** — Recuperar documentos como contexto do modelo; fonte recuperada não vira autoridade.

> **busca híbrida** — Vários canais de busca fundidos; testemunha não é juiz e localizar não é conferir.

> **LSM (compactação LSM)** — Escrever em sequência e reorganizar depois; no livro, origem de ensaio, não o desenho do banco.


O memorial não começa em 2023. Ele começa em **2018–2021**, nos anos de engenharia de dados: lakehouse, grafos e fraude. Lei de Benford para farejar número inventado, PyTorch Geometric, Louvain para comunidades, Cypher, dimensões de variação lenta (SCD) e esquema estrela. Na época eram ferramentas de trabalho; relidos hoje, são a pré-história das perguntas do livro — Benford virou desconfiança metódica diante de número sem método, Louvain e Cypher viraram o grafo como testemunha, e o SCD, que guarda a versão anterior da dimensão em vez de sobrescrevê-la, foi talvez a primeira forma prática da ideia de que corrigir não é apagar.

Em **2023–2024** o eixo muda para recuperação de informação: RAG, embeddings, BM25, HNSW, fusão de rankings, re-ranking e priming. É a semente da busca híbrida que o HeraclitusDB herdaria — nenhum sinal sozinho manda na resposta — e também do capítulo da EVA, porque priming ensinou, pelo avesso, que contexto recuperado pode conduzir a conclusão em vez de sustentá-la.

Em **2025** chegam MCP, agentes e o antropopatismo — a tentação de atribuir sentimento e intenção à máquina. Esses ensaios viraram a disciplina dos capítulos de agentes: intenção não é autorização, execução não é confirmação, e a interlocutora não é consciência substituta.

Em **2026** o arco fecha: memória da EVA, NietzscheDB e geometria, HeraclitusDB e Carontes, soberania digital. O ensaio e o código passam a andar no mesmo ano, às vezes no mesmo mês — o artigo pergunta, o repositório responde, a auditoria corrige os dois. Quando este livro cita uma data de artigo, cita a publicação do ensaio; quando cita uma data de código, cita commit, tag ou medição. As duas datas raramente coincidem, e a distância entre elas é exatamente a história que este memorial conta.

## O rio antes do nome

Os ensaios sobre o HeraclitusDB e a "morte ao Postgres" — título de provocação, não de certidão de óbito — foram onde a pergunta central ganhou forma pública: por que o banco guarda o estado e apaga o caminho? A provocação era injusta com o PostgreSQL, que continua sendo a fonte transacional que o Carontes lê; mas foi ela que obrigou a separar fonte canônica de projeção, a distinção que abre este livro. O artigo não provou nada. Ele fez a pergunta em voz alta, e a pergunta cobrou uma arquitetura.

## Compactação, Arrow e o custo de mover dados

O ensaio sobre compactação LSM nasceu de uma irritação prática: escrever é barato, reler o que foi escrito sem reorganizar é que custa. Dessa irritação veio a atenção aos segmentos selados, à selagem como transação de publicação e, mais tarde, ao defeito provado que a issue #53 ainda guarda — a compactação de segmentos que falta. Os artigos sobre Apache Arrow e `serde_json` fizeram o caminho inverso: começaram como comparação de formatos e terminaram como fronteira de desenho — Arrow é contrato colunar de intercâmbio, Parquet é arquivo, JSON é conveniência com custo. Quem lê o capítulo do tier e do lakehouse está lendo esses ensaios depois que eles aprenderam a se comportar.

## Fusão, ranking e a humildade da busca

Fusion Optimizer, RRF, re-ranking com cross-encoders e busca híbrida no estilo Pinecone: quatro ensaios sobre o mesmo desconforto — nenhum sinal sozinho merece mandar na resposta. A fusão de rankings virou princípio nas views e na busca do HeraclitusDB: atributo, texto BM25, vetor HNSW e grafo são testemunhas diferentes, e testemunha não é juiz. O artigo sobre ACT-R e os textos sobre a memória da EVA — publicados em português e em inglês, aqui citados uma vez só — alimentaram a pergunta que o capítulo da EVA responde com disciplina: o que uma memória de agente pode guardar sem transformar resumo em fonte?

## Geometria, soberania e os irmãos

Os ensaios sobre NietzscheDB, geometria e Minkowski foram o laboratório onde "geometria" deixou de ser metáfora e virou pergunta de representação: que distância, em que espaço, com que contrato? O NeuralIA nasceu de artigos sobre navegação e proveniência — ler com fonte, não só com resultado. E os textos sobre soberania digital e sobre o LABRA/AGU deram o pano de fundo institucional: dado público pede prova, não confiança — com a ressalva que este livro repete sempre que o tema aparece: referência a órgão público não é endosso nem implantação demonstrada.

## Os que ficaram como pergunta aberta

Nem todo ensaio virou código, e o memorial seria desonesto se fingisse que virou. AQL e NQL ficaram como linguagens imaginadas. Data Lakehouse em medalhão, Data Vault, GraphRAG no Bedrock e Semantic Kernel foram leituras de ecossistema, não fundações. Os textos sobre hipótese de Riemann, problema de Erdős, Robin Langer, Penrose e Hameroff, Krylov, heat kernel, computação neuromórfica, driver de NPU, EVA OS com ONNX, FractalBrainNet, ZetaNet, hipermnésia e superlearning são especulação declarada: perguntas que o autor fez em público e que nenhum capítulo deste livro apresenta como resultado matemático provado ou implementação existente. E há os ensaios fora de escopo — hipergamia, neurose ou psicose, matemática não é verdade, Zaratustra, token junkie, Python, testes A/B, CSMS, vendergood — que pertencem à biografia de quem escreve, não à arquitetura de quem constrói. Registrá-los aqui é reconhecer a origem sem inflar o destino.

## O que o memorial prova

Nada — e é esse o ponto. Artigo é rascunho de ideia com plateia. Alguns rascunhos viraram pergunta arquitetural, algumas perguntas viraram código, algum código virou defeito provado e correção. O caminho inverso também aconteceu: código que ensinou o artigo seguinte a ser mais modesto. Se este livro tem uma tese sobre evidência, o memorial é a sua aplicação ao próprio autor: a origem de uma ideia não a valida; quem valida é o teste, a medição e a correção que sobrevive à reprodução.

> — Memorial é elogio? — perguntou EVA.
> — Memorial é inventário. Elogio a gente deixa para quem não leu os rascunhos.
