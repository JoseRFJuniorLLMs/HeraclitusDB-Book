# Recuperação multimodal sem confundir relevância com verdade

> “Uma riqueza de informação cria uma pobreza de atenção.”
>
> — Herbert A. Simon, 1971

> “Nem todos os artistas são enxadristas, mas todos os enxadristas são artistas.”
>
> — Marcel Duchamp, discurso à associação de xadrez do estado de Nova York, 1952

Gotardo lembrava de correção cadastral. O documento dizia alteração de titular. Fred motinha ofereceu procurar por qualquer coisa parecida e recebeu de Kleber Giordani uma pergunta curta: parecida com qual processo? No laboratório fictício, a retificação de P-2026-001 não pode desaparecer porque usamos outras palavras, nem ser substituída por um texto semelhante de outro beneficiário. Precisamos combinar pistas, respeitar autorização e conferir identidade. A busca ajuda a encontrar; o encontro ainda precisa ser examinado.

Esmyke divide o trabalho entre texto, vetores e relações. O texto encontra correspondências de termos; vetores aproximam representações numéricas; o grafo segue conexões modeladas. A fusão combina as listas de candidatos. — Uma comissão de palpites? — provoca Velho Satanico. Uma combinação de sinais úteis, com contratos verificáveis. Nenhum canal, nem a soma deles, certifica que o documento é verdadeiro ou que basta para autorizar a aprovação.


## A busca combina tradições de recuperação diferentes

Stephen Robertson e Hugo Zaragoza são pesquisadores de recuperação de informação e autores de uma exposição importante do modelo probabilístico de relevância e da família BM25. Esse trabalho ajuda a entender pontuações textuais como escolhas de modelagem, não como certificados de verdade. [Robertson e Zaragoza — The Probabilistic Relevance Framework](https://doi.org/10.1561/1500000019), acesso em 1 out. 2026.

Yury Malkov e Dmitry Yashunin são os autores do artigo que apresentou HNSW em 2016, uma estrutura para busca aproximada de vizinhos organizada em camadas de grafos. Sua contribuição trata da navegação eficiente até candidatos próximos. [Artigo de HNSW](https://arxiv.org/abs/1603.09320), acesso em 1 out. 2026. As duas linhas respondem a necessidades complementares: procurar palavras e procurar proximidade em representações numéricas.

## BM25, ANN, HNSW e fusão de resultados

**BM25** é uma família de pontuação textual que considera, entre outros fatores, frequência dos termos e comprimento dos documentos. **ANN**, de *Approximate Nearest Neighbor*, procura vizinhos próximos com aproximação para reduzir trabalho. **HNSW**, de *Hierarchical Navigable Small World*, organiza essa procura num grafo em camadas. Gotardo guarda a consequência: aproximado pode devolver candidatos diferentes da busca exata. A sigla longa não elimina essa escolha de qualidade e custo.

**RRF**, *Reciprocal Rank Fusion*, significa fusão pela posição recíproca. Ela combina listas a partir da classificação dos candidatos, mesmo quando as pontuações originais usam escalas diferentes. A **reclassificação**, também chamada *reranking*, aplica outro critério ao conjunto recuperado. Kleber Giordani separa dois trabalhos em seu caderno: localizar o documento e conferir versão, origem e uso na decisão. A fusão resolve parte do primeiro; a evidência e a regra continuam necessárias ao segundo.

## O que cada canal consegue enxergar

Gotardo busca beneficiário retificado. O índice textual pode encontrar um documento com essas palavras usando frequência, raridade dos termos no conjunto e tamanho do texto. O resultado depende também de tokenização — a divisão do texto em unidades de busca — e do *corpus*, o conjunto indexado. Fred motinha comemora uma palavra muito rara. Velho Satanico confere: era um erro de digitação. Raridade ajuda a distinguir textos; não garante que distinguimos o texto certo.

A busca vetorial usa uma representação produzida por um modelo. Documentos semanticamente próximos podem ocupar posições próximas no espaço vetorial. HNSW é uma estrutura para busca aproximada de vizinhos. A aproximação troca custo e qualidade de recuperação; não oferece garantia de encontrar todos os documentos relevantes. O modelo e sua versão importam, pois duas versões podem produzir vetores incompatíveis ou rankings diferentes.

Kleber Giordani procura uma relação explícita com o protocolo de P-2026-001. A aresta pode levar à retificação mesmo que ela não repita as palavras da pergunta. Também pode levar ao processo errado se foi modelada incorretamente. Precisamos conhecer a origem do vínculo e distinguir relação declarada de hipótese inferida. Uma linha no desenho oferece um caminho de investigação; a verificação do documento associado continua sendo responsabilidade de quem o utiliza.

O crate `heraclitus-retrieval` descreve uma etapa de recuperação com ANN, BM25 e ativação, seguida de fusão e reranqueamento. Não devemos chamar indiscriminadamente todo canal de ativação de grafo temporal. O nome e o contrato de cada entrada determinam como a lista foi obtida. A camada de consulta também contém operações híbridas próprias, cujo comportamento precisa ser verificado no backend.

## Fundir posições de ranking

Fred motinha tenta somar uma pontuação textual a uma distância vetorial. Esmyke pergunta se ele também soma quilômetros a notas de restaurante. Os dois números existem, mas suas escalas não têm o mesmo significado. A RRF trabalha com posições de classificação. No código consultado, `RRF_K` vale 60, e a primeira posição contribui com `1/(60+1)`. Essa convenção permite combinar listas sem fingir que as pontuações originais já eram comparáveis.

A contribuição de um candidato é a soma das contribuições nos canais em que aparece. Se ele ocupa a segunda posição no texto e a terceira no vetor, recebe `1/62 + 1/63`. Um candidato que aparece apenas na primeira posição do vetor recebe `1/61`. Nesse exemplo, o primeiro supera o segundo. Essa conta ilustra acordo entre canais, mas não sustenta a promessa de que qualquer documento em duas listas sempre superará qualquer documento em uma lista sob toda configuração.

Fred motinha sugere repetir o candidato favorito na lista para reforçar sua posição. Kleber Giordani oferece imprimir a mesma ata dez vezes e pergunta se isso criaria dez decisões. Dentro de um canal, a identidade deve contar uma vez. `rrf_fuse` trata duplicatas e utiliza desempate determinístico. Além de evitar esse reforço artificial, o desempate estável ajuda a reproduzir a ordem quando as pontuações são iguais, sem depender de detalhes da iteração.

A figura apresenta os candidatos antes e depois da fusão. O resultado continua sendo uma lista a verificar, e não uma conclusão administrativa.

![Texto, vetores e relações oferecem candidatos que a fusão ordena antes da verificação de evidência. {w=90%}](imagens/cap14-fluxo.png)

No desenho, Kleber Giordani não pula a etapa de verificação: identidade de P-2026-001, autoridade do documento, presença no corte e permissão de leitura. O motor pode colocar a retificação no alto da lista; o alto da lista não muda a natureza do documento. Uma minuta muito pertinente continua sendo minuta. Manter recuperação e decisão distinguíveis permite localizar se o erro veio da seleção das pistas ou da interpretação administrativa.

## Recuperar no corte correto

Esmyke tenta reproduzir uma decisão anterior à retificação. Se usar os candidatos de hoje e retirar apenas a retificação da resposta final, o ranking antigo pode continuar perdido: o documento futuro já pode ter deslocado outros candidatos. Os canais precisam respeitar o mesmo corte ou oferecer um contrato que exponha a diferença. A história preservada ajuda a delimitar o universo; não autoriza misturar o conhecimento antigo com a seleção atual.

O código de `heraclitus-query` carrega `as_of` para operações de recuperação e define `FUSE` na gramática. Isso mostra um caminho para consulta híbrida temporal, mas não elimina a necessidade de conferir o comportamento de cada backend. A posição aplicada dos índices também importa. Um índice que ainda não recebeu determinado evento não o encontrará apenas porque o corte permitiria sua inclusão.

Para observar a combinação declarada pela gramática, podemos usar um vetor pequeno apenas como ilustração de sintaxe. Ele não é um embedding de produção e precisa ser substituído por uma representação compatível com o índice real.

```text
FUSE("retificação do beneficiário", [0.1, 0.2], "P-2026-001", 5)
AS OF LSN 105
```

A consulta exige uma identidade de âncora válida e dimensão vetorial compatível. Não foi executada neste trabalho. Um exemplo que usa números arbitrários deve tornar esse limite explícito, pois a pessoa leitora não pode inferir que dois componentes bastam para um modelo real.

## Qualidade e custo precisam ser observados

Gotardo monta três perguntas: uma literal, outra com palavras diferentes e uma que exige seguir a ligação com o protocolo. Kleber Giordani acrescenta um documento semelhante de outro processo como caso negativo. Agora temos como investigar precisão, cobertura e confusão de identidade. Fred motinha preferia demonstrar só a pergunta que funcionava. A avaliação ganha utilidade quando inclui o vizinho convincente que a busca precisa encontrar como candidato e a aplicação precisa reconhecer como inadequado.

Há custos por canal. Vetores ocupam espaço, índices precisam de atualização e buscas aproximadas têm parâmetros que alteram o esforço. Texto exige preparação e pode se beneficiar de termos exatos. Grafo pode expandir muitos caminhos. Um limite de resultados finais não necessariamente limita todo trabalho anterior. A aplicação precisa controlar volume de candidatos, profundidade e orçamento conforme o caminho usado.

O reranqueamento pode acrescentar sinais de recência, ligação causal ou confiança, conforme a implementação. Esses sinais também são regras e devem ser versionados quando influenciam uma decisão reproduzível. Um documento antigo e pouco popular pode ser a evidência necessária. A pontuação ajuda a ordenar inspeção; não deve dispensar requisitos obrigatórios de domínio.

## Exercício com solução comentada

Fred motinha chega com duas listas: o documento A está em segundo no texto e terceiro no vetor; B aparece só em primeiro no vetor. Usando 60, calcule as contribuições RRF. Depois responda à pergunta de Kleber Giordani: qual parte dessa conta informa que alguém tinha autoridade para aprovar P-2026-001?

A recebe aproximadamente 0,0320, pela soma de `1/62` e `1/63`; B recebe aproximadamente 0,0164, por `1/61`. A fica antes nesse exemplo. A resposta à pergunta de Kleber Giordani é nenhuma: a conta mede acordo entre listas, sem certificar autenticidade, autorização ou suficiência jurídica. Um documento falso bem descrito pode agradar a vários canais. Velho Satanico recomenda conferir o documento antes de convidar o ranking para assinar a decisão.

A solução completa exige verificar que A pertence a P-2026-001, estava disponível no corte usado e sustenta a questão específica. Se A for uma minuta sem aprovação, sua relevância textual não transforma a minuta em decisão válida. Esse exercício é útil justamente porque separa uma conta reproduzível de uma conclusão que precisa de evidência e regra de domínio.

## Construir uma avaliação que encontre erros úteis

Uma coleção de perguntas para P-2026-001 pode incluir o número do processo, o nome fictício do beneficiário, uma paráfrase de retificação e uma pergunta sobre a relação entre aprovação e protocolo. Cada pergunta enfatiza um canal diferente. O conjunto também deve incluir um processo P-2026-002 com texto semelhante. Esse vizinho negativo verifica se a recuperação confunde assunto e identidade.

O resultado esperado precisa ser anotado com justificativa. Não basta dizer que determinado documento parece bom. Devemos registrar qual trecho responde à pergunta, por qual relação pertence ao processo e se estava disponível no corte. Essa anotação permite avaliar o mecanismo de busca sem depender da impressão de quem inspeciona a lista naquele dia.

### Cobertura antes da fusão

Gotardo pergunta por uma retificação que não apareceu em canal algum. A fusão não consegue ressuscitar um candidato ausente de todas as listas. A profundidade de coleta afeta cobertura: cinco resultados finais podem exigir mais candidatos intermediários. Aumentar essa quantidade traz trabalho e possível ruído. Antes de alterar a RRF, Esmyke verifica texto preparado, vetor gerado, ligação de identidade e corte temporal para localizar onde o documento ficou pelo caminho.

Uma ausência pode decorrer de preparação do texto, vetor não gerado, identidade não ligada ao grafo ou corte temporal. Esses diagnósticos exigem observar cada canal. Ajustar a constante de RRF não resolve um documento que nunca foi indexado. A análise deve localizar a etapa em que o candidato desapareceu antes de alterar a etapa que apenas organiza posições.

### Correspondência exata e semântica

No caderno de Gotardo, P-2026-001 e P-2026-002 são processos diferentes, mesmo que os números se pareçam. Vetores aproximam representações; a identidade exigida pela pergunta precisa de correspondência exata. A aplicação deve manter esse requisito e usar semântica para procurar conteúdo pertinente dentro do universo autorizado. Fred motinha pode procurar palavras mais flexíveis; o sistema não deve ampliar silenciosamente a busca para outro processo por achar os dois vizinhos simpáticos.

Também há termos cuja presença exige interpretação. Uma mensagem que contém aprovação pode dizer aprovação recusada. Um canal textual pode classificá-la como relevante, corretamente, mas a regra de decisão deve ler o desfecho. O ranking ordena documentos pertinentes ao assunto; não escolhe automaticamente qual documento confirma a hipótese desejada. Essa distinção reduz respostas tendenciosas de agentes que procuram apenas apoio à primeira conclusão.

### Mudanças no modelo de vetores

Ao trocar o modelo, precisamos considerar reindexação e compatibilidade. Dimensão igual não garante espaço semântico igual. Misturar embeddings de versões diferentes em um índice pode produzir distâncias sem interpretação consistente. A versão do modelo deve acompanhar o ciclo de produção dos vetores, e uma migração deve identificar quais documentos ainda usam a representação anterior.

Para uma decisão histórica, a busca atual pode não reproduzir o ranking antigo mesmo se o corte de eventos for igual. A versão do modelo, os parâmetros do índice e a lógica de reranqueamento também influenciam. Quando a reprodução exata do conjunto usado importa, é prudente conservar os identificadores recuperados na execução original, além de dados suficientes para investigar o mecanismo de busca.

### Autorização e vazamento por ranking

Kleber Giordani, que também responde pela segurança, cobre o texto de um resultado e deixa seu título visível. Fred motinha, que não deveria ver nada, ainda consegue deduzir que existe uma retificação restrita. Ocultar o corpo só na tela final pode ser insuficiente. A autorização precisa atuar no caminho apropriado, inclusive ao combinar fontes e tenants, os contextos isolados de clientes ou organizações. Logs de consulta também precisam evitar trechos sensíveis. A precisão da busca não concede permissão para revelar o candidato.

Um teste negativo pode consultar P-2026-001 com um principal sem acesso ao documento de retificação. O contrato deve impedir que a resposta revele indevidamente aquele material. A precisão da busca não justifica ampliar permissões. Essa preocupação é concreta porque motores híbridos frequentemente combinam fontes, e cada uma pode ter regras de acesso próprias.

### Explicar o resultado ao agente

O agente recebe a lista e Fred motinha pergunta se o score basta. *Score* é uma pontuação; não é uma explicação do conteúdo. Esmyke fornece identidades, trechos e referências, além das limitações da execução. Se o canal vetorial falhou e só o texto respondeu, isso precisa ficar claro. O agente deve conseguir avaliar o material que realmente recebeu, e a equipe deve conseguir separar erro de recuperação de erro na resposta produzida.

A avaliação final compara tanto rankings quanto respostas produzidas com os documentos. Podemos ter uma recuperação adequada e uma geração que interpreta a retificação de modo errado. Podemos ter uma recuperação incompleta e um agente que reconhece a insuficiência. Separar essas camadas permite corrigir o componente responsável e evitar a promessa de recuperação perfeita que nenhum conjunto pequeno de exemplos sustenta.

> **Lance de Kleber.** Nos bancos de partidas, procurar por posição é um recurso poderoso, e enganoso para quem tem pressa. A mesma posição pode surgir por ordens de lances diferentes, fenômeno que os enxadristas chamam de transposição; e posições quase iguais, com um único peão deslocado, podem pedir planos opostos. Fred motinha procurou “partidas parecidas” com a de Kleber e trouxe a derrota de um grande mestre como prova de que ela estava perdida. Kleber apontou o peão em h3 que só existia na partida do grande mestre. — Parecida não é a mesma — disse ela. — E a mesma pode ter chegado por outro caminho.

## Fontes e limites da implementação

A [implementação da fusão e do reranqueamento](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-retrieval/src/lib.rs), junto de `crates/heraclitus-query/src/gql.pest` e `backend.rs`, foi relida em 25 de novembro de 2026 na release v3.0.6, commit `51aa95e4b30cbc383c720666ae51934a89b598b9`. A cláusula `FUSE`, em `crates/heraclitus-query/src/fusion.rs`, soma sinais de grafo, vetor e texto normalizados, com pesos versionados; o comentário do módulo afirma que nenhum banco comercial faz essa fusão, alegação de marketing que esta revisão não verificou. Não foram medidos qualidade, tempo de resposta ou consumo de memória. A existência dos índices no repositório não oferece, por si só, uma configuração ótima para todos os conjuntos de dados.
