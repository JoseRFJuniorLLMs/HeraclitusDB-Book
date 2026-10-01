# Relatório da revisão ampliada

Data de referência — 1 out. 2026.

O manuscrito passou de 31 capítulos e 18,371 palavras para 33 unidades de leitura e 81,080 palavras nos arquivos `cap*.md`, incluindo 32 capítulos e um laboratório complementar. A contagem usa separação de espaços e inclui exemplos e referências. A menor contagem final é 2,271 palavras. As contagens não incluem o prefácio nem auxiliares editoriais.

## O que foi alterado

A dedicatória original e a apresentação do autor foram separadas do prefácio, conservando seus textos. A abertura tem arquivos próprios e links na prévia. O índice e o sumário incluem as seções dos capítulos, conforme o modelo fornecido. A ordem está documentada em `COMPOSICAO-EDITORIAL.json`.

A divisão nas oito partes proposta pelo autor foi recuperada. O laboratório vem depois do epílogo como complemento. Foram gerados `book.pdf` e `book.epub` integrais, com os elementos de abertura e os 32 diagramas. A composição é independente da diagramação oficial da editora.

Os 31 capítulos originais foram reescritos e ampliados. O laboratório acrescenta reconstrução histórica, deduplicação, verificação de inclusão e experimentos de adulteração em dados sintéticos. A v1.2.0 acrescenta ainda `cap32.md`, com 3.304 palavras e 15 seções sobre Lean 4, prova formal, append-only, cortes temporais, replay, enforcement e proveniência, incluindo POCs STF e LABRA-AGU como estudos técnicos explicitamente não institucionais. O prefácio foi revisto; biografia e dedicatória foram preservadas. Índice, sumário e descrição do livro foram sincronizados com o conteúdo.

O texto apresenta um problema antes dos mecanismos, introduz exemplos pequenos, explica falhas e inclui exercícios com respostas comentadas. Os títulos não têm numeração manual nem dois pontos, e a hierarquia fica em até três níveis. Há uma figura PNG por capítulo, com fonte SVG e especificação JSON editável. As referências a código são identificadas conforme o snapshot consultado.

## História, pessoas e termos técnicos

Os 32 capítulos receberam seções de contexto e vocabulário, inseridas depois do problema inicial e antes dos mecanismos. Os exemplos mostram o efeito das distinções técnicas no processo sintético. As siglas são desenvolvidas e termos estrangeiros recebem explicações em português, com limites do conceito e diferenças entre noções próximas.

As apresentações históricas incluem Heráclito, Friedrich Nietzsche, David Hume, Edgar F. Codd, Leslie Lamport, Jim Gray, Ralph Merkle, Diego Ongaro, John Ousterhout, Richard T. Snodgrass, Stephen Robertson, Hugo Zaragoza, Yury Malkov, Dmitry Yashunin, Graydon Hoare, Whitfield Diffie, Martin Hellman, Alan Turing, Roy Fielding e Leonardo de Moura. O texto informa quem são ou foram, qual contribuição é relevante e como ela se relaciona com o capítulo. As analogias filosóficas são distinguidas de autoria de software. Referências históricas ficam junto das passagens.

O guia auxiliar `guia-de-historia-e-termos.md` permite localizar essas 19 apresentações e 226 termos e expressões indexados a partir dos novos vocabulários. O índice inclui traduções e expansões de siglas, portanto essa contagem não representa 226 conceitos independentes. Foram acrescentadas 8.259 palavras de contexto e explicação aos capítulos nesta etapa.

## Correções técnicas e de evidência

- Estado atual e preservação de histórico foram distinguidos sem alegar que PostgreSQL ou MongoDB são incapazes de registrar história.
- O tipo real `Episode` e as estruturas do HRKL substituem descrições de envelopes inventados apresentados como código de produção.
- Posição no log, relógio híbrido e dependência causal são explicados como contratos distintos; não há ordem causal global automática por um número local.
- Hash lógico, representação física, checksum, raiz Merkle e confiança externa são separados. Uma divergência de hash não identifica intenção nem autor.
- Permissão de somente leitura não é descrita como WORM físico. Interrupção de processo não é equiparada a queda de energia ou falha de host.
- O corte temporal `AS OF LSN k` do backend consultado é exclusivo, observando o intervalo `[0,k)`. O laboratório usa a mesma convenção de limite.
- Projeções e índices possuem posições e custos próprios; respostas históricas não recebem promessa universal de ausência de locks ou latência constante.
- Flight, Hume e integrações de ingestão são descritos conforme seu escopo real e suas lacunas, sem converter especificações em funcionalidades concluídas.
- O catálogo real de 28 famílias de ataque foi explicado. Smoke, Arena, oráculos tipados e reprodução tripla não são confundidos com um resultado de aprovação universal.
- As camadas do Sentinel e o fornecimento de executores de resposta pelo host são diferenciados. `Durable Intent` não é apresentado como enforcement administrativo end-to-end comprovado.
- HSM, trust anchors, validação de carimbo e integração externa não são descritos como conformidade automática. O caso AGU/STF foi substituído por estudo simulado, sem resultados institucionais não demonstrados.

## Fontes e limites da verificação

HeraclitusDB — snapshot local com HEAD `e354a99c0651438981722600ddb5a0801a5c530d`. Os arquivos rastreados estavam sem alterações locais detectadas; havia quatro arquivos não rastreados fora das fontes técnicas utilizadas. Agent-Atack — HEAD `11ac5b834560351e3416f0caf89f4d258527201b`, sem alterações locais detectadas. Os repositórios de código foram usados como fontes de leitura e não foram modificados.

As diretrizes lidas foram `01-como-escrever.md`, `02-exemplo.md`, `03-mais_coisas.md`, `04-referencias.md` e `05-nossos_padroes.md` da pasta fornecida. Foram consultados código e documentos locais do Forge e NietzscheDB quando pertinentes. O relatório de fontes registra esses caminhos; eles não são apresentados como snapshots publicados automaticamente.

A skill graphify orientou a consulta de um grafo existente de código e a extração semântica do manuscrito original. O grafo entregue é explicitamente do texto anterior à revisão. Relações extraídas indicam o que esse texto dizia e não certificam as alegações. A autoridade para as correções foi a leitura das fontes reais. Os tokens dos agentes não foram medidos separadamente; campos zero no grafo são ausência de medição, não custo nulo.

Páginas públicas consultadas como apoio incluem [README do HeraclitusDB](https://github.com/JoseRFJuniorLLMs/HeraclitusDB), [documentação PostgreSQL de controle de concorrência](https://www.postgresql.org/docs/current/mvcc.html), [RFC 3161](https://www.rfc-editor.org/info/rfc3161/) e [texto compilado da LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm). As conclusões específicas do produto vêm dos arquivos locais citados nos capítulos. O acesso web ao segundo repositório não retornou conteúdo utilizável; sua análise utilizou a cópia local identificada.

## Verificações realizadas

- 12 testes do laboratório Python passaram, cobrindo fronteiras temporais, reprodução, deduplicação, validação e provas com entradas alteradas.
- A execução demonstrativa com corte 3 produziu Pessoa B em análise, prova válida para o evento original e rejeição do conteúdo alterado.
- Verificação automática de presença dos 32 capítulos, mínimo de 2.000 palavras por capítulo, títulos, hierarquia de seções, fechamento de blocos de código e caminhos das figuras.
- PNGs e SVGs foram gerados a partir das fontes editáveis. Uma prancha de contato e amostras em resolução original foram usadas para inspeção visual.
- Índice e sumário foram gerados a partir dos títulos finais. A prévia HTML usa os capítulos e figuras da entrega.

- As duas novas seções de cada capítulo foram verificadas no Markdown e na prévia HTML, sem duplicação. Os 32 capítulos copiados para a pasta original foram comparados byte a byte com a entrega, e a integridade do ZIP foi verificada.

Não foram executados testes do HeraclitusDB, campanhas de ataque, medições de desempenho, perda física de energia ou validação jurídica. A composição oficial da Casa do Código não foi executada; a prévia serve para leitura e não comprova o layout final da editora. Os arquivos Word legados do livro original não foram reeditados.

## Extensão final por capítulo

| Arquivo | Palavras | Seções |
|---|---:|---:|
| cap00.md | 2,513 | 10 |
| cap01.md | 2,478 | 10 |
| cap02.md | 2,372 | 10 |
| cap03.md | 2,419 | 10 |
| cap04.md | 2,322 | 10 |
| cap05.md | 2,340 | 10 |
| cap06.md | 2,418 | 11 |
| cap07.md | 2,484 | 11 |
| cap08.md | 2,416 | 11 |
| cap09.md | 2,446 | 11 |
| cap10.md | 2,620 | 12 |
| cap11.md | 2,375 | 13 |
| cap12.md | 2,493 | 15 |
| cap13.md | 2,405 | 15 |
| cap14.md | 2,273 | 14 |
| cap15.md | 2,271 | 14 |
| cap16.md | 2,332 | 15 |
| cap17.md | 2,278 | 15 |
| cap18.md | 2,293 | 15 |
| cap19.md | 2,337 | 16 |
| cap20.md | 2,480 | 16 |
| cap21.md | 2,348 | 13 |
| cap22.md | 2,308 | 13 |
| cap23.md | 3,078 | 42 |
| cap24.md | 2,322 | 13 |
| cap25.md | 2,281 | 13 |
| cap26.md | 2,316 | 13 |
| cap27.md | 2,483 | 14 |
| cap28.md | 2,438 | 14 |
| cap29.md | 2,430 | 14 |
| cap30.md | 2,520 | 15 |
| cap31.md | 2,887 | 10 |
| cap32.md | 3,304 | 15 |
