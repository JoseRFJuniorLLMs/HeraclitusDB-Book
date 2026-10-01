# Recuperação multimodal sem confundir relevância com verdade

A pessoa responsável por revisar P-2026-001 procura a retificação do beneficiário. Ela lembra a expressão correção cadastral, mas o documento usa alteração de titular. Uma busca literal pode deixar esse documento de fora. Ao mesmo tempo, uma busca por significado pode trazer processos parecidos de outros beneficiários. Precisamos combinar pistas sem transformar semelhança em comprovação e sem atravessar limites de autorização.

O motor de recuperação oferece diferentes caminhos para selecionar candidatos. Texto, vetores e relações respondem a perguntas complementares. O texto valoriza correspondência com termos; o vetor aproxima representações numéricas; o grafo usa conexões modeladas. A fusão combina listas de candidatos. Nenhuma dessas etapas, isoladamente ou em conjunto, prova que um documento é verdadeiro ou suficiente para autorizar uma aprovação.


## A busca combina tradições de recuperação diferentes

Stephen Robertson e Hugo Zaragoza são pesquisadores de recuperação de informação e autores de uma exposição importante do modelo probabilístico de relevância e da família BM25. Esse trabalho ajuda a entender pontuações textuais como escolhas de modelagem, não como certificados de verdade. [Robertson e Zaragoza — The Probabilistic Relevance Framework](https://doi.org/10.1561/1500000019), acesso em 1 out. 2026.

Yury Malkov e Dmitry Yashunin são os autores do artigo que apresentou HNSW em 2016, uma estrutura para busca aproximada de vizinhos organizada em camadas de grafos. Sua contribuição trata da navegação eficiente até candidatos próximos. [Artigo de HNSW](https://arxiv.org/abs/1603.09320), acesso em 1 out. 2026. As duas linhas respondem a necessidades complementares: procurar palavras e procurar proximidade em representações numéricas.

## BM25, ANN, HNSW e fusão de resultados

**BM25** designa uma família de pontuação textual que considera elementos como frequência de termos e comprimento dos documentos. **ANN** abrevia _Approximate Nearest Neighbor_, ou vizinho mais próximo aproximado: a busca aceita aproximação para reduzir trabalho. **HNSW** abrevia _Hierarchical Navigable Small World_, nome de um método de navegação em grafos hierárquicos. Aproximado significa que os candidatos recuperados podem diferir de uma busca exata.

**RRF**, _Reciprocal Rank Fusion_, combina listas usando posições de classificação. É uma maneira de reunir sinais cujas pontuações originais podem ter escalas diferentes. Uma **reclassificação** aplica outro critério aos candidatos selecionados. No processo sintético, essas etapas ajudam a encontrar um documento; a confirmação de sua versão, origem e uso na decisão ainda depende de identificadores e evidências preservadas.

## O que cada canal consegue enxergar

O índice textual trabalha com a distribuição de termos. O BM25 considera fatores como frequência do termo, raridade no conjunto e tamanho do documento. No caso sintético, uma busca por beneficiário retificado pode localizar um registro com essas palavras. O resultado depende da preparação do texto, da tokenização e do corpus. Uma palavra rara pode ajudar a distinguir documentos, mas também pode ser um erro de digitação.

A busca vetorial usa uma representação produzida por um modelo. Documentos semanticamente próximos podem ocupar posições próximas no espaço vetorial. HNSW é uma estrutura para busca aproximada de vizinhos. A aproximação troca custo e qualidade de recuperação; não oferece garantia de encontrar todos os documentos relevantes. O modelo e sua versão importam, pois duas versões podem produzir vetores incompatíveis ou rankings diferentes.

O grafo permite seguir relações explícitas ou derivadas. Uma retificação ligada ao protocolo de P-2026-001 pode ser encontrada pela identidade do processo mesmo sem compartilhar termos com a pergunta. Mas uma relação modelada incorretamente pode levar a outro processo. Precisamos conhecer a origem da aresta e distinguir relação declarada de hipótese inferida. A conectividade não substitui a verificação do documento associado.

O crate `heraclitus-retrieval` descreve uma etapa de recuperação com ANN, BM25 e ativação, seguida de fusão e reranqueamento. Não devemos chamar indiscriminadamente todo canal de ativação de grafo temporal. O nome e o contrato de cada entrada determinam como a lista foi obtida. A camada de consulta também contém operações híbridas próprias, cujo comportamento precisa ser verificado no backend.

## Fundir posições de ranking

Pontuações de canais diferentes não têm necessariamente a mesma escala. Um score textual não pode ser somado a uma distância vetorial apenas porque ambos são números. A *Reciprocal Rank Fusion*, ou fusão pela posição recíproca, usa a posição do candidato em cada lista. No código consultado, a constante de suavização `RRF_K` vale 60 e a primeira posição contribui com `1/(60+1)`.

A contribuição de um candidato é a soma das contribuições nos canais em que aparece. Se ele ocupa a segunda posição no texto e a terceira no vetor, recebe `1/62 + 1/63`. Um candidato que aparece apenas na primeira posição do vetor recebe `1/61`. Nesse exemplo, o primeiro supera o segundo. Essa conta ilustra acordo entre canais, mas não sustenta a promessa de que qualquer documento em duas listas sempre superará qualquer documento em uma lista sob toda configuração.

Uma lista precisa representar um ranking, com cada identidade contada uma vez. Repetir o mesmo candidato dentro de um canal não cria nova evidência. `rrf_fuse` trata duplicatas e usa um desempate determinístico. Essas duas escolhas são relevantes para reprodução. Sem desempate estável, dois resultados com a mesma pontuação poderiam trocar de ordem por detalhes de iteração.

A figura apresenta os candidatos antes e depois da fusão. O resultado continua sendo uma lista a verificar, e não uma conclusão administrativa.

![Texto, vetores e relações oferecem candidatos que a fusão ordena antes da verificação de evidência. {w=90%}](imagens/cap14-fluxo.png)

Observe que a verificação vem depois da seleção. O motor pode priorizar a retificação, mas a aplicação ainda precisa conferir identidade do processo, autoridade do documento, disponibilidade no corte e permissões de leitura. Misturar recuperação com decisão esconderia justamente essas verificações.

## Recuperar no corte correto

Uma consulta histórica precisa limitar os candidatos ao conhecimento disponível. Se o agente tomou uma decisão antes da retificação, reproduzir essa decisão com a retificação atual criaria uma explicação retrospectiva indevida. Os canais devem respeitar o mesmo corte ou fornecer um contrato que permita detectar a diferença. Filtrar apenas o resultado final pode ser insuficiente, pois candidatos futuros podem ter ocupado posições e deslocado candidatos históricos.

O código de `heraclitus-query` carrega `as_of` para operações de recuperação e define `FUSE` na gramática. Isso mostra um caminho para consulta híbrida temporal, mas não elimina a necessidade de conferir o comportamento de cada backend. A posição aplicada dos índices também importa. Um índice que ainda não recebeu determinado evento não o encontrará apenas porque o corte permitiria sua inclusão.

Para observar a combinação declarada pela gramática, podemos usar um vetor pequeno apenas como ilustração de sintaxe. Ele não é um embedding de produção e precisa ser substituído por uma representação compatível com o índice real.

```text
FUSE("retificação do beneficiário", [0.1, 0.2], "P-2026-001", 5)
AS OF LSN 105
```

A consulta exige uma identidade de âncora válida e dimensão vetorial compatível. Não foi executada neste trabalho. Um exemplo que usa números arbitrários deve tornar esse limite explícito, pois a pessoa leitora não pode inferir que dois componentes bastam para um modelo real.

## Qualidade e custo precisam ser observados

Uma avaliação de recuperação começa com perguntas e documentos esperados. Para P-2026-001, podemos incluir uma pergunta literal, uma paráfrase e uma pergunta que só a relação com o protocolo resolve. Também devemos incluir um documento semelhante de outro processo como negativo. O conjunto permite investigar precisão, cobertura e erros de identidade. Testar apenas uma pergunta feliz não mostra se a fusão protege contra vizinhos enganosos.

Há custos por canal. Vetores ocupam espaço, índices precisam de atualização e buscas aproximadas têm parâmetros que alteram o esforço. Texto exige preparação e pode se beneficiar de termos exatos. Grafo pode expandir muitos caminhos. Um limite de resultados finais não necessariamente limita todo trabalho anterior. A aplicação precisa controlar volume de candidatos, profundidade e orçamento conforme o caminho usado.

O reranqueamento pode acrescentar sinais de recência, ligação causal ou confiança, conforme a implementação. Esses sinais também são regras e devem ser versionados quando influenciam uma decisão reproduzível. Um documento antigo e pouco popular pode ser a evidência necessária. A pontuação ajuda a ordenar inspeção; não deve dispensar requisitos obrigatórios de domínio.

## Exercício com solução comentada

Um documento A aparece em segundo lugar no texto e terceiro no vetor. Um documento B aparece apenas em primeiro lugar no vetor. Calcule a contribuição RRF usando 60 e explique por que o resultado não autoriza aprovar o processo automaticamente.

A contribuição de A é aproximadamente 0,0320, pela soma de `1/62` e `1/63`. A contribuição de B é aproximadamente 0,0164, por `1/61`. A fica antes nesse exemplo. Isso revela acordo entre listas, sem medir autenticidade, autorização ou suficiência jurídica do conteúdo. Um documento falso muito bem descrito pode aparecer em várias listas e continuar falso.

A solução completa exige verificar que A pertence a P-2026-001, estava disponível no corte usado e sustenta a questão específica. Se A for uma minuta sem aprovação, sua relevância textual não transforma a minuta em decisão válida. Esse exercício é útil justamente porque separa uma conta reproduzível de uma conclusão que precisa de evidência e regra de domínio.

## Construir uma avaliação que encontre erros úteis

Uma coleção de perguntas para P-2026-001 pode incluir o número do processo, o nome fictício do beneficiário, uma paráfrase de retificação e uma pergunta sobre a relação entre aprovação e protocolo. Cada pergunta enfatiza um canal diferente. O conjunto também deve incluir um processo P-2026-002 com texto semelhante. Esse vizinho negativo verifica se a recuperação confunde assunto e identidade.

O resultado esperado precisa ser anotado com justificativa. Não basta dizer que determinado documento parece bom. Devemos registrar qual trecho responde à pergunta, por qual relação pertence ao processo e se estava disponível no corte. Essa anotação permite avaliar o mecanismo de busca sem depender da impressão de quem inspeciona a lista naquele dia.

### Cobertura antes da fusão

O candidato que não entrou em nenhuma lista não será recuperado pela fusão. A profundidade de coleta de cada canal afeta a cobertura. Pedir cinco resultados finais pode exigir mais candidatos intermediários para evitar que a combinação trabalhe com um conjunto estreito. A configuração precisa ser avaliada com as perguntas reais, porque aumentar candidatos também aumenta trabalho e pode trazer mais ruído.

Uma ausência pode decorrer de preparação do texto, vetor não gerado, identidade não ligada ao grafo ou corte temporal. Esses diagnósticos exigem observar cada canal. Ajustar a constante de RRF não resolve um documento que nunca foi indexado. A análise deve localizar a etapa em que o candidato desapareceu antes de alterar a etapa que apenas organiza posições.

### Correspondência exata e semântica

Um identificador de processo tem valor de correspondência exata. Vetores podem aproximar números semelhantes sem respeitar a identidade exigida. A aplicação deve tratar a identidade como requisito quando a pergunta pede um processo específico. O canal semântico ajuda a localizar conteúdo relevante dentro desse universo, mas não deve ampliar silenciosamente o universo para processos com nomes ou números parecidos.

Também há termos cuja presença exige interpretação. Uma mensagem que contém aprovação pode dizer aprovação recusada. Um canal textual pode classificá-la como relevante, corretamente, mas a regra de decisão deve ler o desfecho. O ranking ordena documentos pertinentes ao assunto; não escolhe automaticamente qual documento confirma a hipótese desejada. Essa distinção reduz respostas tendenciosas de agentes que procuram apenas apoio à primeira conclusão.

### Mudanças no modelo de vetores

Ao trocar o modelo, precisamos considerar reindexação e compatibilidade. Dimensão igual não garante espaço semântico igual. Misturar embeddings de versões diferentes em um índice pode produzir distâncias sem interpretação consistente. A versão do modelo deve acompanhar o ciclo de produção dos vetores, e uma migração deve identificar quais documentos ainda usam a representação anterior.

Para uma decisão histórica, a busca atual pode não reproduzir o ranking antigo mesmo se o corte de eventos for igual. A versão do modelo, os parâmetros do índice e a lógica de reranqueamento também influenciam. Quando a reprodução exata do conjunto usado importa, é prudente conservar os identificadores recuperados na execução original, além de dados suficientes para investigar o mecanismo de busca.

### Autorização e vazamento por ranking

Uma lista de candidatos pode revelar a existência de um documento mesmo sem exibir seu conteúdo. Filtros de autorização precisam atuar no caminho apropriado, não apenas ocultar o texto na tela final. A aplicação também deve evitar registrar trechos sensíveis em logs de consulta. O mesmo cuidado vale para resultados de processos distintos ou tenants diferentes.

Um teste negativo pode consultar P-2026-001 com um principal sem acesso ao documento de retificação. O contrato deve impedir que a resposta revele indevidamente aquele material. A precisão da busca não justifica ampliar permissões. Essa preocupação é concreta porque motores híbridos frequentemente combinam fontes, e cada uma pode ter regras de acesso próprias.

### Explicar o resultado ao agente

O agente deve receber identidades, trechos e referências suficientes para fundamentar sua resposta. Uma pontuação isolada não explica o conteúdo. Também deve saber se um canal falhou ou se a consulta foi limitada. Se a busca vetorial ficou indisponível e o resultado veio apenas do texto, a aplicação não deve apresentar a execução como se todos os canais tivessem participado normalmente.

A avaliação final compara tanto rankings quanto respostas produzidas com os documentos. Podemos ter uma recuperação adequada e uma geração que interpreta a retificação de modo errado. Podemos ter uma recuperação incompleta e um agente que reconhece a insuficiência. Separar essas camadas permite corrigir o componente responsável e evitar a promessa de recuperação perfeita que nenhum conjunto pequeno de exemplos sustenta.

## Fontes e limites da implementação

A [implementação da fusão e do reranqueamento](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-retrieval/src/lib.rs), junto de `crates/heraclitus-query/src/gql.pest` e `backend.rs`, foi consultada na revisão `e354a99c0651438981722600ddb5a0801a5c530d`. Não foram medidos qualidade, tempo de resposta ou consumo de memória. A existência dos índices no repositório não oferece, por si só, uma configuração ótima para todos os conjuntos de dados.
