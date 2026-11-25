# Escolha CPU e GPU com medidas reproduzíveis

> “Teoria e prática às vezes entram em choque. E, quando isso acontece, a teoria perde. Todas as vezes.”
>
> — Frase atribuída a Linus Torvalds, lista linux-kernel

> “Não acredito em psicologia. Acredito em bons lances.”
>
> — Bobby Fischer

Fred motinha apareceu com a foto de uma GPU antes de aparecer com uma medida. A busca de documentos semelhantes a `P-2026-001` estava lenta, e a placa tinha ventoinhas suficientes para sugerir uma solução. Velho Satanico perguntou onde se gastava o tempo. Fred motinha apontou para a palavra “lenta” no chamado.

Esmyke começou pelo percurso: disco, decodificação, filtros, distâncias, recuperação de documentos, fila. Se o custo estivesse em outra etapa, a GPU talvez apenas aguardasse mais depressa. Gotardo queria a consulta pronta; a foto da placa podia esperar.

O HeraclitusDB inclui um índice HNSW implementado no próprio **crate**, pacote de código Rust, e o separa do log canônico. O **workspace**, conjunto de pacotes do projeto, declara edição Rust 2021 e inclui um pacote de GPU. Isso permite discutir organização e opções; não comprova compilação em qualquer máquina ou taxa de consultas. Desempenho precisa de ambiente, dados, parâmetros e procedimento.

CPU e GPU entram como opções de execução para uma tarefa definida. Uma CPU pode servir bem a muitas consultas; uma GPU pode beneficiar lotes e certos cálculos paralelos. Transferência, memória, concorrência e manutenção entram na conta. Vamos medir o serviço inteiro que a aplicação recebe e preservar os mesmos contratos de histórico e decisão em cada caminho. O investimento começa pela pergunta de Gotardo, não pela quantidade de ventoinhas.


## A especialização de máquinas e a medida do trabalho

O problema de aceleração não começa no nome do dispositivo; começa na organização do trabalho. Um procedimento que percorre dados dependentes uns dos outros tem oportunidades diferentes de outro que aplica a mesma operação a milhões de valores independentes. A pergunta histórica de projeto de computadores reaparece aqui como uma escolha prática: como combinar processamento geral, execução paralela e movimentação de dados?

Kleber Giordani descreve a aprovação isolada: uma verificação depende da anterior, e várias leituras podem dominar o tempo. Esmyke descreve milhares de comparações entre vetores: pode haver bastante trabalho paralelo. São tarefas diferentes. A aceleração da busca não se transfere por associação à gravação, à confirmação ou à prova documental. A máquina só acelera o trabalho que efetivamente lhe entregamos.

## CPU, GPU, SIMD e benchmark

**CPU** significa unidade central de processamento e executa instruções de propósito geral. **GPU** significa unidade de processamento gráfico; também pode executar trabalhos computacionais organizados para paralelismo. **SIMD** significa uma instrução aplicada a múltiplos dados, técnica que permite tratar vários valores numa operação. Usar paralelismo exige observar dependências, tamanho do trabalho e custo de transportar dados.

Um _benchmark_, ou ensaio de desempenho, mede uma carga definida. **Latência** é o tempo observado para uma operação; **vazão** é a quantidade de trabalho concluída por unidade de tempo. Um **percentil** descreve uma posição na distribuição de medidas: o percentil 95 não é a média. Se uma consulta leva pouco tempo normalmente e muito tempo em alguns casos, a média pode esconder uma experiência importante. Por isso, a comparação precisa declarar distribuição, repetição, aquecimento e condições do ambiente.

## Localize o custo da consulta antes de otimizar

Uma busca vetorial começa com uma consulta representada como ponto. O índice navega por candidatos, calcula distâncias e retorna resultados. Filtros podem reduzir o conjunto permitido. A aplicação pode buscar documentos, aplicar reranqueamento e apresentar conteúdo ao agente. A latência total inclui esse percurso, não apenas o produto escalar entre dois vetores.

Kleber Giordani pergunta se a medida considera apenas documentos que o agente tem permissão para ler. Um índice pode encontrar vizinhos rapidamente e depois precisar examinar muitos candidatos para satisfazer o filtro. Medir só a distância matemática esconderia esse custo. A consulta real inclui o conjunto autorizado, a seleção e o acesso ao conteúdo. Permissão não pode desaparecer da carga para a demonstração terminar mais cedo.

Também precisamos separar criação do índice e consulta. Um algoritmo pode oferecer leitura rápida, mas construção cara. Uma reconstrução após falha pode competir com ingestão e consultas. Se o histórico permite refazer o índice, o tempo e os recursos desse trabalho continuam importantes. A arquitetura deve planejar disponibilidade durante reconstrução, não apenas velocidade de um índice já pronto.

Esmyke desenha uma linha de tempo por etapa e acompanha os recursos. Espera de armazenamento pede uma intervenção; CPU saturada pede outra; alocações frequentes sugerem rever memória; fila crescente exige examinar concorrência e demanda. Velho Satanico concorda em discutir drivers e acelerador depois dessa primeira leitura. A equipe ainda pode comprar a placa. Antes precisa descobrir qual problema deseja que ela resolva.

## Compreenda a troca entre recall e custo

O **HNSW**, _Hierarchical Navigable Small World_ — uma rede de mundo pequeno navegável e hierárquica —, é um método de busca aproximada que organiza um grafo em níveis. Pense em entrar por atalhos amplos e refinar o percurso perto dos candidatos. Em vez de comparar a consulta com todos os pontos, visitamos uma parte. Isso economiza trabalho e pode perder vizinhos que uma busca exata encontraria. Parâmetros mudam construção, memória, candidatos e qualidade. Não existe um botão de velocidade sem consequência só porque cabe num arquivo de configuração.

O código do índice contém parâmetros como número de conexões e esforço de construção. Também valida limites para valores restaurados. Os comentários explicam que certos valores podem apagar conectividade útil, produzir níveis inválidos ou causar alocações inadequadas. Essas verificações mostram que parâmetros são parte da correção operacional, não apenas botões de velocidade.

Esmyke traduz **_recall_** como cobertura dos vizinhos da referência recuperados pela consulta. Se pedimos dez e encontramos nove dos dez de uma busca exata sob a mesma métrica, o recall daquela consulta é nove décimos. Fred motinha ensaia “noventa por cento de decisões certas”; Kleber Giordani interrompe a conversão. A métrica mede recuperação, e sua média depende do conjunto de consultas. Não mede automaticamente a probabilidade de uma aprovação administrativa correta.

O cálculo seguinte é um exemplo didático de métrica, não uma medição do projeto.

```text
referencia = {a, b, c, d}
recuperados = {a, b, c, x}
recall_at_4 = 3 / 4
```

Empates, filtros e métrica precisam ser definidos. Se a referência usa distância euclidiana e o índice usa espaço produto, os resultados não são diretamente comparáveis. Se a busca exata inclui documentos proibidos que o índice filtra, a diferença pode refletir política, não erro de aproximação. Um benchmark deve comparar tarefas equivalentes e publicar esses detalhes.

## Examine organização de memória e reutilização

Uma parte do custo de consulta pode estar em marcar nós visitados. O código consultado descreve uma estrutura com marcas de época em um vetor, em vez de criar um conjunto hash para cada travessia. A verificação de visita passa a usar acesso indexado, e uma nova época evita limpar todo o vetor em cada consulta. O transbordamento da época recebe tratamento próprio.

Velho Satanico gosta dessa otimização porque consegue apontar o trabalho poupado: menos alocações e sondagens repetidas para marcar visitados. Ainda não oferece uma taxa universal de consultas por segundo. O efeito depende de corpus — o conjunto de dados —, parâmetros, arquitetura e demais etapas. Descrever um mecanismo ajuda a formular uma hipótese de ganho; medir essa hipótese é outro trabalho.

O código também mantém informações preparadas de pontos e consultas para a métrica de espaço produto. Reaproveitar valores derivados pode poupar cálculo. Esse reaproveitamento forma um **cache**, memória auxiliar que precisa continuar válida e ser reconstruída corretamente após ler o checkpoint, o marco salvo de progresso. Velho Satanico pede essa conferência antes de comemorar: um cache incorreto entrega resultado errado com maior eficiência.

A figura apresenta um percurso de otimização orientado por medida. A escolha de CPU ou GPU aparece depois da definição da tarefa e do diagnóstico.

![A medição da consulta identifica o custo dominante antes de escolher parâmetros, organização de memória ou aceleração. {w=90%}](imagens/cap10-fluxo.png)

A seta de retorno da figura é a preferida de Kleber Giordani: depois de mexer, medimos de novo a tarefa inteira. Um **kernel**, a rotina computacional executada no dispositivo, pode ficar mais rápido enquanto a transferência continua dominando. Um índice menor pode favorecer a memória rápida e custar mais na construção. Um lote maior pode aumentar vazão e piorar a espera individual. Cada melhora precisa responder ao requisito do serviço.

## Entenda o papel de vetorização na CPU

Instruções vetoriais processam múltiplos valores em uma operação. Compiladores podem aproveitar essas instruções sob condições de código, alvo e otimização. Um laço que parece vetorizável não demonstra que o binário gerado usa uma instrução específica em toda plataforma. Precisamos examinar compilação ou medir o comportamento. O texto do livro não deve prometer AVX ou NEON apenas por mostrar um laço Rust.

Fred motinha compara os últimos dígitos de dois resultados e pergunta se uma das máquinas errou. Esmyke explica que ordem de soma e arredondamento em ponto flutuante podem mudar entre execuções vetorizadas. Alinhamento, comprimento, organização dos dados e precisão influenciam as rotinas. Precisamos definir tolerâncias e tratar valores inválidos. Com geometria hiperbólica e esférica na métrica, o custo também pode ir além de um produto escalar.

Edição Rust 2021 também não equivale à versão do compilador. A edição define convenções e regras de linguagem para o projeto. O compilador possui versão e canal. Um workspace pode declarar edição 2021 e ainda usar funcionalidades ou dependências que estabeleçam outros requisitos. Para prometer compilação em Rust estável, precisamos conferir configuração e executar o escopo pertinente.

Nesta revisão, verificamos a declaração de edição no workspace, mas não executamos uma compilação completa. Por isso, descrevemos o que o arquivo declara sem transformar essa leitura em teste de portabilidade. O leitor pode usar a configuração e a documentação como ponto de partida para montar um ambiente e validar seu próprio escopo.

## Considere a GPU com seu custo completo

Uma GPU pode executar muitos cálculos em paralelo. Seu benefício depende de alimentar esse paralelismo. Consultas em lotes podem aproveitar melhor o dispositivo do que pequenas operações isoladas. Transferir dados entre memória principal e dispositivo tem custo. Manter o índice residente no dispositivo exige capacidade e sincronização. Atualizações frequentes podem alterar a vantagem observada.

Gotardo espera uma consulta interativa; Fred motinha quer processar um lote noturno inteiro. O lote pode alimentar bem o paralelismo da GPU, enquanto pequenas consultas isoladas podem sofrer com transferência e espera. Medimos os dois padrões quando ambos são relevantes. Um excelente resultado à noite não promete que a consulta de Gotardo ficará pronta mais cedo na manhã seguinte.

Kleber Giordani acrescenta à compra os itens que não saem na foto: drivers, bibliotecas, imagens de execução, compatibilidade e observabilidade. São custos de manutenção que podem valer a pena se o benefício medido justificar. CPU e GPU não precisam de torcida organizada. Precisam de carga, requisito e evidência suficientes para uma decisão que a equipe consiga operar depois.

O workspace do HeraclitusDB contém `heraclitus-gpu`, e a releitura da v3.0.6 mostra como ele foi desenhado para não decidir nada sozinho. A GPU calcula distâncias em lote e devolve uma lista curta de candidatos; a CPU refaz a conta em precisão dupla e dá a palavra final. Antes de ordenar, cada distância aproximada passa por uma quantização, para que diferenças de ponto flutuante abaixo de um certo quantum não troquem a ordem dos candidatos de uma placa para outra. O despacho real fica atrás da funcionalidade de compilação `gpu`, desligada por padrão, e se autovalida contra a referência da CPU no hardware. Há também uma confissão útil no comentário do módulo: uma cópia da métrica que se dizia idêntica à original tinha divergido em silêncio, e a equivalência passou a ser provada por teste. Fred motinha perguntou se então a GPU era só uma ajudante. Velho Satanico respondeu que era uma ajudante muito rápida, que nunca assina o laudo.

Este capítulo continua sem relatar testes com dispositivo. A discussão estabelece critérios para uma avaliação no seu ambiente.

## Monte um benchmark que possa ser repetido

Um relatório começa por identificar commit, hardware, sistema operacional e versão de compilador. Depois descreve corpus, dimensão, métrica e distribuição de consultas. Publica parâmetros de construção e busca, filtros, aquecimento e concorrência. Informa se os dados foram gerados artificialmente ou vieram de uma aplicação. Registra comandos e resultados suficientes para uma repetição.

As métricas precisam de interpretação. Vazão é quantidade de operações por tempo sob determinada carga. Latência descreve o tempo de uma operação. Percentis mostram distribuição, enquanto média pode esconder caudas longas. Recall mede aproximação sob a referência escolhida. Memória e tempo de construção mostram custos que uma comparação somente de leitura pode ocultar.

Fred motinha prepara a comparação: CPU com leitura fria, GPU com tudo já em memória. Velho Satanico pede condições equivalentes. **Cache** é uma memória de reaproveitamento; aquecido significa que os dados úteis já estão lá. Também precisam coincidir filtros, recuperação de documentos e concorrência, ou as diferenças devem ficar explícitas. Uma carga de um cliente não representa automaticamente muitos clientes. O gráfico não pode resolver essas divergências escolhendo uma cor para cada máquina.

O repositório possui ensaios de desempenho do log e do índice, úteis como pontos de entrada para avaliação. Sua existência não demonstra, sozinha, valores de recall, consultas por segundo ou percentis de latência. Não executamos nem verificamos uma campanha correspondente nesta revisão. Para relatar números como resultados do projeto, precisamos dos comandos, ambiente, carga e saídas que os sustentem.

Desde outubro, o próprio projeto publica alguns desses números, e eles ensinam mais pelo método do que pelo valor. O soak noturno da carga `mixed`, com cerca de cem mil eventos, mostrou que a consulta por agente passava de 23 para 557 milissegundos de mediana entre 9,6 mil e 81,8 mil eventos, porque percorria o log inteiro quando o agente aparecia em todos os segmentos. A busca vetorial ordenada por distância caiu de 855 para 67 milissegundos de mediana depois que passou a calcular o top-k exato sobre os vetores já residentes no índice. A memória dos índices foi de 4 198 para 3 476 bytes por evento, medida com um alocador contador. As notas da v3.0.5 separam com cuidado o que foi medido no soak, o que foi medido por índice e o que está só coberto por testes. E o soak da v3.0.4 continuava reprovado por deriva do percentil 99, com o diagnóstico publicado ao lado. Kleber Giordani gostou mais do relatório reprovado do que de muitos aprovados que já leu: ele dizia onde doía. Esses valores pertencem àquela carga e àquele hardware; o seu ambiente precisa medir os seus.

## Preserve identidade e contexto em todos os caminhos

CPU e GPU são caminhos de execução, não autoridades históricas diferentes. A decisão do agente deve continuar identificando entradas e resultado. Se um caminho usa outra métrica, precisão ou versão de representação, essa diferença precisa ser registrada quando relevante. Caso contrário, a equipe pode atribuir uma mudança de decisão apenas ao modelo quando ela resulta de alteração na busca.

Uma comparação de resultados pode usar os mesmos documentos e consultas. Se o caminho acelerado retorna vizinhos diferentes, devemos avaliar se a diferença está dentro da política de qualidade. Também devemos verificar filtros e controle de acesso. Um ganho de velocidade não justifica apresentar documentos que o caminho anterior excluía corretamente.

Esmyke reconstrói um índice e seus IDs internos mudam. Se a recomendação antiga guardou só a posição do vizinho, a equipe pode acabar abrindo outro objeto. Registramos identificadores estáveis de eventos ou documentos, preservando a ligação com o log. A posição interna pode ser útil dentro de uma geração; não deve receber, sem contrato, a responsabilidade de uma identidade histórica.

Esse cuidado conecta o capítulo aos fundamentos do livro. O índice é uma ferramenta para encontrar informações. A história preservada permite explicar quais informações participaram de uma ação. Melhorar a ferramenta não deve apagar a identidade das entradas antigas. A escolha de hardware precisa respeitar essa fronteira tanto quanto a escolha de algoritmo.

## Caso de falha em uma comparação desigual

No cenário de falha, Fred motinha mede CPU com autorização e recuperação dos documentos. Para GPU, mede só distâncias entre vetores já residentes no dispositivo. Publica a razão como ganho da consulta administrativa. Quando a equipe integra o caminho completo, transferência e recuperação dominam. O kernel realmente pode ser mais rápido; a conclusão sobre o serviço foi maior do que a medida. Kleber Giordani devolve o gráfico com uma anotação: compare o mesmo trabalho.

O erro está no escopo da medida. O resultado do kernel pode ser válido, mas não responde à pergunta sobre a aplicação. O tratamento é medir ambos os caminhos com tarefas equivalentes e manter resultados por etapa. Assim, podemos decidir se a aceleração de distância compensa seus custos no cenário real. Se não compensar, outras otimizações podem ser mais relevantes.

Outro caso usa vetores gerados aleatoriamente para concluir qualidade em documentos administrativos. A distribuição artificial pode facilitar navegação de modo diferente da distribuição real. O benchmark continua útil para determinadas verificações, mas a conclusão deve mencionar seu corpus. Qualidade para `P-2026-001` exige consultas e documentos representativos, além de avaliação de relevância e permissões.

Há ainda a vitória aparente de reduzir latência perdendo recall. Gotardo recebe a resposta depressa, mas faltam vizinhos relevantes da referência. Se o relatório mostra só tempo, a troca fica invisível. Apresentamos qualidade junto com desempenho e verificamos permissões. O objetivo é melhorar a tarefa, não dar a uma métrica uma festa que o restante do sistema terá de pagar.

## Exercício de seleção de investimento

Esmyke substitui a foto da GPU por uma conta de exercício: a consulta leva cem unidades de tempo, sessenta em documentos, vinte em filtros, quinze na navegação e cinco na distância. A GPU elimina quatro da distância e acrescenta seis de transferência. Fred motinha mantém o orçamento aberto. Antes de decidir, calcule o efeito total e diga qual etapa merece investigação depois. Essas unidades são didáticas, não um benchmark executado do HeraclitusDB.

**Resposta comentada.** Nesse exemplo, a alteração aumenta o tempo total em duas unidades. A aceleração local não melhora a consulta. A investigação deve examinar recuperação e filtros, que dominam o custo, e verificar se lotes ou residência de dados mudariam o cenário. Os valores são didáticos. Não descrevem uma medida do HeraclitusDB e não estabelecem que GPU será inadequada em outra carga.

Também seria necessário avaliar memória, concorrência e qualidade. Uma mudança que economiza tempo de documentos pode alterar disponibilidade de conteúdo ou introduzir cache desatualizado. Uma mudança de filtros pode comprometer autorização. O exercício reforça que desempenho deve ser tratado junto aos contratos de correção e história.

> **Lance de Kleber.** Os dois motores de xadrez mais conhecidos discordam sobre hardware. O Stockfish roda principalmente em CPU, com uma rede neural pequena e eficiente; o Leela Chess Zero depende de GPU para avaliar uma rede muito maior. Ambos jogam muito melhor que Fred motinha, e as competições entre motores precisam discutir com cuidado qual máquina cada um recebe, porque comparar programas em hardwares diferentes é fácil de fazer e difícil de interpretar. Fred perguntou qual dos dois era mais rápido. Kleber perguntou: rápido medindo o quê, em qual máquina e em qual posição? Fred guardou a foto da GPU na carteira, como lembrança de uma época mais simples.

## Referências e fronteira das conclusões

Releitura em 25 de novembro de 2026 da release v3.0.6, commit `51aa95e4b30cbc383c720666ae51934a89b598b9`. A arbitragem pela CPU e a quantização estão em `crates/heraclitus-gpu/src/lib.rs`; os números citados vêm de `docs/md/RELEASE_NOTES_v3.0.5.md` e `docs/qualification/SOAK-NIGHTLY-2026-10-20-DIAGNOSTICO.md`, relatórios do projeto que esta revisão não reexecutou. O índice, marcas de visita, parâmetros e caches estão em [crates/heraclitus-index-vector/src/lib.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-index-vector/src/lib.rs). A configuração do workspace e seus membros aparecem em [Cargo.toml](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/Cargo.toml).

O arquivo [crates/heraclitus-index-vector/benches/hnsw_search.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-index-vector/benches/hnsw_search.rs) existe como ponto de ensaio posterior. Não executamos compilação, benchmark, inspeção de assembly ou avaliação em GPU. Não reproduzimos números de desempenho como fatos. A presença de mecanismos no código sustenta a descrição estrutural; a adequação de hardware permanece uma questão a medir no ambiente escolhido.
