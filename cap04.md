# O código muda com o terreno

> “Assim como a água não tem forma constante, na guerra não há condições constantes.”
> — Sun Tzu, *A Arte da Guerra*, capítulo 6 (“Pontos fracos e fortes”)

![O caminho deste capítulo](imagens/cap04-fluxo.png)


*Parte Ii — Santa Maria: Aprender A Escolher*


Depois de Portugal, continuei o trabalho em Santa Maria, no Distrito Federal. O projeto já não era apenas uma ideia de log. Precisava enfrentar escolhas de desempenho, estruturas de armazenamento e compromissos de implementação.

> — O plano era simples — disse EVA.
> — Era. Aí o terreno leu o plano.

A engenharia não acontece num vácuo. O mesmo algoritmo se comporta de forma diferente conforme hardware, sistema operacional, tamanho dos dados, concorrência, padrão de acesso e custo de transferência.

“O Sinal e o Ruído” e “A Maldição da Dimensionalidade” já faziam a pergunta deste capítulo: medir o quê, em que espaço, comparado a quê?

## Termos deste capítulo, sem sair do livro

> **HNSW** — Busca vetorial aproximada em grafo de camadas; rapidez em troca de cobertura.

> **recall (cobertura)** — Cobertura dos vizinhos verdadeiros recuperados; não é taxa de decisões certas.

> **hash (criptográfico)** — Impressão digital dos bytes; identifica conteúdo, não prova autoria nem verdade.

> **checkpoint** — Estado salvo com sua posição para retomar rápido; não substitui a fonte.

> **SIMD** — Uma instrução, vários valores; ganho se mede, não se promete pelo laço.

> **benchmark** — Medição de desempenho com ambiente e método declarados; sem isso, o número não compara nada.

> **corpus** — O conjunto de documentos da busca; sem declará-lo, medida de busca não compara nada.

> **latência, percentil e vazão** — Demora por operação (em percentis) e operações por tempo; média esconde a cauda.

> **geração (de arquivo/segmento)** — Versão física publicada após verificação; nunca se apaga a última geração boa.

> **segmento** — Pedaço delimitado do log em arquivo próprio.


A pergunta deixou de ser “isso parece rápido?” e passou a ser “em qual carga, em qual máquina, com qual distribuição e comparado a quê?”.

— Podemos usar GPU para acelerar a busca — sugeriu EVA.

— Podemos medir se compensa. GPU não é um feitiço.

O histórico de 15 de agosto de 2026 documenta um resultado incômodo: abaixo do limiar medido, o caminho CPU→GPU era cinco vezes mais lento. O commit `2d9e821e` registra essa conclusão. A arquitetura precisava escolher quando a GPU ajudava e quando a transferência custava mais do que o cálculo.

A foto da placa não é uma medida. Antes de acelerar, localiza-se o custo: disco, decodificação, filtros, distâncias, recuperação de documentos, fila. Se o custo está noutra etapa, a GPU apenas aguarda mais depressa. Uma consulta interativa e um lote noturno são padrões diferentes: o lote alimenta o paralelismo; a consulta isolada pode pagar transferência e espera. Medem-se os dois quando os dois importam. Um excelente resultado à noite não promete que a consulta da manhã fique pronta mais cedo.

No índice vetorial que o projeto viria a ter, HNSW troca trabalho por aproximação: visita parte do grafo em camadas e pode perder vizinhos que a busca exata encontraria. Parâmetros de conexões e esforço de construção mudam memória, candidatos e qualidade — e são parte da correção operacional, porque valores restaurados fora de limites podem apagar conectividade ou pedir alocações absurdas. **Recall** mede cobertura dos vizinhos da referência recuperados, sob a mesma métrica e os mesmos filtros; nove de dez não é “noventa por cento de decisões certas”. Referência euclidiana contra índice de espaço produto não é comparação; filtro de autorização fora da carga é demonstração com o custo escondido.

Organização de memória também é hipótese de ganho a medir, não taxa universal: marcas de época evitam criar conjunto hash por travessia; valores preparados da métrica de produto reaproveitam cálculo — e cache incorreto entrega resultado errado com maior eficiência, por isso a validade após ler checkpoint confere-se antes de comemorar. SIMD segue a mesma regra: laço que parece vetorizável não demonstra instrução específica em toda plataforma, e ordem de soma em ponto flutuante pode mudar últimos dígitos entre execuções. Tolerância define-se; instrução vetorial não se promete a partir de um laço Rust.

A GPU entra com custo completo: transferência entre memórias, residência do índice no dispositivo, sincronização de atualizações, drivers, bibliotecas, imagens, observabilidade. No desenho que a v4 consolidaria, a GPU faz distância em lote e emite candidatos; a CPU arbitra exatamente. A GPU nunca decide o ledger. E a história do projeto já tinha cobrado essa lição em medição, em Santa Maria: abaixo do limiar, cinco vezes mais lenta. Não lutar contra o benchmark é a regra; ajustar a régua para salvar a ideia, não.

Benchmark reproduzível identifica commit, hardware, sistema, compilador, corpus, dimensão, métrica, distribuição de consultas, parâmetros, filtros, aquecimento e concorrência; reporta latência em percentis, vazão, recall, memória e tempo de construção. CPU fria contra GPU residente não é comparação, é encenação. E qualquer caminho — CPU ou GPU — preserva identidade e contexto: se a métrica, a precisão ou a versão da representação mudam, a decisão do agente registra a diferença, e vizinhos referenciam identificadores estáveis, nunca posição interna de uma geração do índice.

O mesmo período registrou uma investigação de desempenho no append do log. O commit `ae746962`, de 17 de agosto, identifica comportamento quadrático por segmento. Em 18 de agosto, o commit `da134ef9` registra a redução do tamanho máximo do segmento de 256 MiB para 8 MiB, associada a uma carga descrita de um milhão de registros. Um append que fica mais lento à medida que o segmento cresce é uma promessa quebrada em câmera lenta: o log é a porta de entrada de tudo, e porta que estreita com o uso transforma história longa em castigo. Reduzir o segmento não era elegância; era devolver ao append um custo que não dependesse do tamanho do passado.

A lição de Santa Maria foi estratégica: não lutar contra o benchmark. Se a medição contradiz a intuição, a intuição precisa voltar para a mesa. Anos depois, essa lição cobraria seu preço mais alto — uma carga de vinte milhões de registros que parou por volta de 7,34 milhões porque os índices viviam em RAM — e também pagaria seu dividendo: corrigidos os índices para disco, a mesma carga terminou com memória do servidor entre 0,87 e 1,20 GB. O número pertence à Parte V; o método que o tornou possível nasceu aqui, quando uma GPU cinco vezes mais lenta me ensinou a acreditar na régua.

> — Otimizamos tudo? — perguntou EVA.
> — Otimizamos o que foi medido. O resto é decoração com gráfico.
