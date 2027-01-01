# Memorial dos ensaios — artigos que viraram código

<h2 class="parte-divisoria">Parte X — O memorial, as geometrias e a construção</h2>

> “Ao outro, a Borges, é que acontecem as coisas.”
> — Jorge Luis Borges, “Borges e Eu”, em *O Fazedor* (*El hacedor*, 1960) [original: “Al otro, a Borges, es a quien le ocurren las cosas.”]


Antes de ser banco, o HeraclitusDB foi pensamento escrito. Durante anos eu escrevi ensaios — sobre dados, grafos, fraude, memória, geometria — sem saber que estava desenhando, peça por peça, o sistema que um dia eu construiria. Este capítulo conta essa história: o que eu pensava, o que escrevi, e o que nasceu disso.

> — Esse artigo virou sistema? — perguntou EVA.
> — Esse virou pergunta boa em público. Nem todo ensaio é fundação; alguns são só o autor pensando alto, e está tudo bem desde que a ata diga isso.

A história começa em 2018, nos anos de engenharia de dados: lakehouse, grafos e fraude. A lei de Benford para farejar número inventado — tema antigo meu, que só viraria o artigo “Lei de Benford — Detecção de Fraude Bancária” em 2024 —, PyTorch Geometric, Louvain para comunidades, Cypher, dimensões de variação lenta (SCD) e esquema estrela. Na época eram ferramentas de trabalho; relidos hoje, são a pré-história das perguntas do livro — Benford virou desconfiança metódica diante de número sem método, Louvain e Cypher viraram o grafo como testemunha, e o SCD (guardar a versão anterior com vigência, em vez de sobrescrever), que guarda a versão anterior da dimensão em vez de sobrescrevê-la, foi talvez a primeira forma prática da ideia de que corrigir não é apagar.

Em 2023 o eixo muda para recuperação de informação: RAG (recuperar documentos como contexto do modelo; fonte recuperada não vira autoridade), embeddings, BM25, HNSW, fusão de rankings, re-ranking e priming. É a semente da busca híbrida (vários canais de busca fundidos; testemunha não é juiz e localizar não é conferir) que o HeraclitusDB herdaria — nenhum sinal sozinho manda na resposta — e também do capítulo da EVA, porque priming ensinou, pelo avesso, que contexto recuperado pode conduzir a conclusão em vez de sustentá-la.

Em 2025 chegam MCP, agentes e o antropopatismo — a tentação de atribuir sentimento e intenção à máquina. Esses ensaios viraram a disciplina dos capítulos de agentes: intenção não é autorização, execução não é confirmação, e a interlocutora não é consciência substituta.

Em 2026 o arco fecha: memória da EVA, NietzscheDB e geometria, HeraclitusDB e Carontes, soberania digital. O ensaio e o código passam a andar no mesmo ano, às vezes no mesmo mês — o artigo pergunta, o repositório responde, a auditoria corrige os dois.

## O rio antes do nome

> “A cada partida, abre-se para mim uma porta para um mundo misterioso de fantasia, aventura, enigma e cálculos matemáticos exatos.”
> — Rashid Nezhmetdinov

Os ensaios sobre o HeraclitusDB e a “Morte ao Postgres” — título de provocação, não de certidão de óbito — foram onde a pergunta central ganhou forma pública: por que o banco guarda o estado e apaga o caminho? A provocação era injusta com o PostgreSQL, que continua sendo a fonte transacional que o Carontes lê; mas foi ela que obrigou a separar fonte canônica de projeção, a distinção que abre este livro. O artigo não provou nada. Ele fez a pergunta em voz alta, e a pergunta cobrou uma arquitetura.

## Compactação, Arrow e o custo de mover dados

> “Não há nada mais enigmático do que um cavalo. Suas possibilidades superam qualquer imaginação.”
> — atribuída a Rashid Nezhmetdinov

O ensaio “Compactação LSM” — LSM de Log-Structured Merge-tree, escrever em sequência e reorganizar depois; no livro, origem de ensaio, não o desenho do banco — nasceu de uma irritação prática: escrever é barato, reler o que foi escrito sem reorganizar é que custa. Dessa irritação veio a atenção aos segmentos selados, à selagem como transação de publicação e, mais tarde, ao defeito provado que a issue #53 ainda guarda — a compactação de segmentos que falta. Os artigos sobre Apache Arrow e `serde_json` fizeram o caminho inverso: começaram como comparação de formatos e terminaram como fronteira de desenho — Arrow é contrato colunar de intercâmbio, Parquet é arquivo, JSON é conveniência com custo. Quem lê o capítulo do tier e do lakehouse está lendo esses ensaios depois que eles aprenderam a se comportar.

## Fusão, ranking e a humildade da busca

> “Toda guerra se baseia no engano.”
> — Sun Tzu

“Fusion Optimizer”, “Reciprocal Rank Fusion (RRF)”, re-ranking com cross-encoders e busca híbrida no estilo Pinecone: quatro ensaios sobre o mesmo desconforto — nenhum sinal sozinho merece mandar na resposta. A fusão de rankings virou princípio nas views e na busca do HeraclitusDB: atributo, texto BM25, vetor HNSW e grafo são testemunhas diferentes, e testemunha não é juiz. O artigo “ACT-R (Adaptive Control of Thought-Rational)” e os textos sobre a memória da EVA — cada um publicado em português e em inglês, e citado uma única vez neste livro, sem contar a versão traduzida como ensaio novo — alimentaram a pergunta que o capítulo da EVA responde com disciplina: o que uma memória de agente pode guardar sem transformar resumo em fonte?

## Geometria, soberania e os irmãos

> “O caminho para cima e para baixo é um e o mesmo.”
> — Heráclito, fragmento DK 60

Os ensaios sobre NietzscheDB, geometria e Minkowski foram o laboratório onde “geometria” deixou de ser metáfora e virou pergunta de representação: que distância, em que espaço, com que contrato? O NeuralIA nasceu do ensaio “NeuralIA: um navegador pensado para a era das Inteligências Artificiais”, sobre navegação e proveniência — ler com fonte, não só com resultado. GraphRAG e Semantic Kernel, citados nos capítulos seguintes, foram leituras de ecossistema que informaram perguntas — recuperação sobre grafos num caso, orquestração de agentes no outro —, não fundações de peça alguma do banco. E os textos sobre soberania digital e sobre o LABRA/AGU deram o pano de fundo institucional: dado público pede prova, não confiança — com a ressalva que este livro repete sempre que o tema aparece: referência a órgão público não é endosso nem implantação demonstrada.

## Os que ficaram como pergunta aberta

> “A suprema arte da guerra é subjugar o inimigo sem lutar.”
> — Sun Tzu

Nem todo ensaio virou código, e o memorial seria desonesto se fingisse que virou. AQL e NQL ficaram como linguagens imaginadas. Data Lakehouse em medalhão, Data Vault, GraphRAG no Bedrock e Semantic Kernel foram leituras de ecossistema, não fundações. Os textos sobre hipótese de Riemann, problema de Erdős, Robin Langer, Penrose e Hameroff, Krylov, heat kernel, computação neuromórfica, driver de NPU, EVA OS com ONNX, FractalBrainNet, ZetaNet, hipermnésia e superlearning são especulação declarada: perguntas que o autor fez em público e que nenhum capítulo deste livro apresenta como resultado matemático provado ou implementação existente. E há os ensaios fora de escopo — hipergamia, neurose ou psicose, matemática não é verdade, Zaratustra, token junkie, Python, testes A/B, CSMS, vendergood — que pertencem à biografia de quem escreve, não à arquitetura de quem constrói. Registrá-los aqui é reconhecer a origem sem inflar o destino.

## O rio continua

> “Na guerra, o caminho é evitar o que é forte e atacar o que é fraco.”
> — Sun Tzu

Olhando para trás, o caminho é um só: cada ensaio foi uma pergunta que eu ainda não sabia responder em código, e cada capítulo deste livro é uma dessas perguntas depois que ela aprendeu a se comportar. O banco nasceu assim — não de um plano, mas de uma conversa longa comigo mesmo, escrita em público, um ensaio de cada vez.

> — Memorial é elogio? — perguntou EVA.
> — Memorial é inventário. Elogio a gente deixa para quem não leu os rascunhos.
