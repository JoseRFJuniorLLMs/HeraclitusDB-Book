# Escolha CPU e GPU com medidas reproduzíveis

A consulta de documentos semelhantes de `P-2026-001` ficou lenta. A equipe considera comprar uma GPU. Outra pessoa propõe aumentar memória. Uma terceira recomenda trocar parâmetros do índice. As três opções podem ajudar em situações diferentes, mas ainda não sabemos onde está o custo. A consulta pode esperar disco, decodificação, filtros, distância vetorial ou fila de execução. Escolher hardware antes de localizar a etapa dominante pode aumentar custo sem resolver o problema.

O HeraclitusDB inclui um índice HNSW implementado no próprio crate e separa esse índice do log canônico. Seu workspace declara edição Rust 2021 e contém um crate de GPU. Essas informações permitem discutir organização e opções, mas não demonstram que uma compilação específica funciona em qualquer máquina nem que certa taxa de consultas é alcançada. Desempenho precisa de ambiente, conjunto de dados, parâmetros e procedimento.

Este capítulo troca oposição entre CPU e GPU por critérios de escolha. Uma CPU pode ser adequada para muitas consultas. Uma GPU pode beneficiar lotes e determinados cálculos. Transferência, memória, paralelismo e manutenção influenciam o resultado. O objetivo é medir o serviço prestado à aplicação, preservando os mesmos contratos de histórico e decisão em cada caminho de execução.


## A especialização de máquinas e a medida do trabalho

O problema de aceleração não começa no nome do dispositivo; começa na organização do trabalho. Um procedimento que percorre dados dependentes uns dos outros tem oportunidades diferentes de outro que aplica a mesma operação a milhões de valores independentes. A pergunta histórica de projeto de computadores reaparece aqui como uma escolha prática: como combinar processamento geral, execução paralela e movimentação de dados?

Para o processo sintético, validar um ato isolado pode exigir pouca computação e várias verificações dependentes. Comparar grandes conjuntos de vetores pode oferecer trabalho paralelo. Essa diferença explica por que uma aceleração boa para busca não pode ser atribuída automaticamente à gravação, à confirmação ou à prova documental.

## CPU, GPU, SIMD e benchmark

**CPU** significa unidade central de processamento e executa instruções de propósito geral. **GPU** significa unidade de processamento gráfico; também pode executar trabalhos computacionais organizados para paralelismo. **SIMD** significa uma instrução aplicada a múltiplos dados, técnica que permite tratar vários valores numa operação. Usar paralelismo exige observar dependências, tamanho do trabalho e custo de transportar dados.

Um _benchmark_, ou ensaio de desempenho, mede uma carga definida. **Latência** é o tempo observado para uma operação; **vazão** é a quantidade de trabalho concluída por unidade de tempo. Um **percentil** descreve uma posição na distribuição de medidas: o percentil 95 não é a média. Se uma consulta leva pouco tempo normalmente e muito tempo em alguns casos, a média pode esconder uma experiência importante. Por isso, a comparação precisa declarar distribuição, repetição, aquecimento e condições do ambiente.

## Localize o custo da consulta antes de otimizar

Uma busca vetorial começa com uma consulta representada como ponto. O índice navega por candidatos, calcula distâncias e retorna resultados. Filtros podem reduzir o conjunto permitido. A aplicação pode buscar documentos, aplicar reranqueamento e apresentar conteúdo ao agente. A latência total inclui esse percurso, não apenas o produto escalar entre dois vetores.

No processo sintético, uma consulta pode buscar documentos semelhantes somente dentro de um conjunto autorizado. Um índice que encontra vizinhos rapidamente, mas exige examinar muitos candidatos para satisfazer o filtro, pode ter desempenho diferente de uma busca sem filtro. Medir somente a distância matemática esconde esse custo. Precisamos usar consultas que representem a operação real.

Também precisamos separar criação do índice e consulta. Um algoritmo pode oferecer leitura rápida, mas construção cara. Uma reconstrução após falha pode competir com ingestão e consultas. Se o histórico permite refazer o índice, o tempo e os recursos desse trabalho continuam importantes. A arquitetura deve planejar disponibilidade durante reconstrução, não apenas velocidade de um índice já pronto.

Uma primeira investigação registra duração de etapas e uso de recursos. Espera de armazenamento sugere intervenções diferentes de saturação de CPU. Alocações frequentes sugerem organização de memória. Uma fila crescente pode indicar limite de concorrência ou demanda superior à capacidade. Esses diagnósticos devem anteceder mudanças que dificultam operação, como acrescentar acelerador e dependências de driver.

## Compreenda a troca entre recall e custo

HNSW é um método de busca aproximada baseado em um grafo navegável com níveis. Em vez de comparar a consulta com todos os pontos, percorre candidatos. A aproximação economiza trabalho, mas pode deixar de encontrar alguns vizinhos que uma busca exata retornaria. Parâmetros influenciam construção, memória, quantidade de candidatos e qualidade de recuperação.

O código do índice contém parâmetros como número de conexões e esforço de construção. Também valida limites para valores restaurados. Os comentários explicam que certos valores podem apagar conectividade útil, produzir níveis inválidos ou causar alocações inadequadas. Essas verificações mostram que parâmetros são parte da correção operacional, não apenas botões de velocidade.

Recall em uma consulta compara o conjunto recuperado com uma referência exata sob a mesma métrica. Se pedimos dez vizinhos e recuperamos nove dos dez de referência, o recall daquela consulta é nove décimos. Uma média depende do conjunto de consultas. Ela não representa automaticamente probabilidade de uma decisão administrativa correta. Similaridade e qualidade de decisão continuam sendo questões distintas.

O cálculo seguinte é um exemplo didático de métrica, não uma medição do projeto.

```text
referencia = {a, b, c, d}
recuperados = {a, b, c, x}
recall_at_4 = 3 / 4
```

Empates, filtros e métrica precisam ser definidos. Se a referência usa distância euclidiana e o índice usa espaço produto, os resultados não são diretamente comparáveis. Se a busca exata inclui documentos proibidos que o índice filtra, a diferença pode refletir política, não erro de aproximação. Um benchmark deve comparar tarefas equivalentes e publicar esses detalhes.

## Examine organização de memória e reutilização

Uma parte do custo de consulta pode estar em marcar nós visitados. O código consultado descreve uma estrutura com marcas de época em um vetor, em vez de criar um conjunto hash para cada travessia. A verificação de visita passa a usar acesso indexado, e uma nova época evita limpar todo o vetor em cada consulta. O transbordamento da época recebe tratamento próprio.

Esse exemplo é útil porque mostra uma otimização localizada com motivo concreto. Evita alocações e sondagens repetidas numa etapa frequente. Entretanto, sua presença não permite declarar uma taxa universal de consultas por segundo. O impacto depende de corpus, parâmetros, arquitetura e outras etapas. Uma descrição de mecanismo deve ser separada de uma medição de benefício.

O código também mantém informações preparadas de pontos e consultas para a métrica de espaço produto. Reutilizar valores derivados pode reduzir trabalho repetido. Novamente, precisamos conferir quando o cache é válido e como é reconstruído após leitura de checkpoint. Um cache incorreto pode produzir resultados errados mais rapidamente, o que não é uma melhoria útil.

A figura apresenta um percurso de otimização orientado por medida. A escolha de CPU ou GPU aparece depois da definição da tarefa e do diagnóstico.

![A medição da consulta identifica o custo dominante antes de escolher parâmetros, organização de memória ou aceleração. {w=90%}](imagens/cap10-fluxo.png)

Na figura, uma mudança precisa voltar à avaliação da tarefa inteira. Um kernel mais rápido pode não melhorar a latência se a transferência domina. Um índice mais compacto pode melhorar cache e piorar construção. Um lote maior pode aumentar vazão e piorar espera de consultas individuais. A escolha deve usar as métricas que importam para o serviço.

## Entenda o papel de vetorização na CPU

Instruções vetoriais processam múltiplos valores em uma operação. Compiladores podem aproveitar essas instruções sob condições de código, alvo e otimização. Um laço que parece vetorizável não demonstra que o binário gerado usa uma instrução específica em toda plataforma. Precisamos examinar compilação ou medir o comportamento. O texto do livro não deve prometer AVX ou NEON apenas por mostrar um laço Rust.

Alinhamento, comprimento dos vetores, organização de dados e precisão numérica influenciam kernels. Um produto escalar em ponto flutuante pode produzir diferenças de arredondamento quando a ordem de soma muda. A aplicação precisa definir tolerâncias e tratar valores inválidos. Se a métrica inclui geometria hiperbólica e esférica, o custo não se reduz necessariamente a um único produto escalar.

Edição Rust 2021 também não equivale à versão do compilador. A edição define convenções e regras de linguagem para o projeto. O compilador possui versão e canal. Um workspace pode declarar edição 2021 e ainda usar funcionalidades ou dependências que estabeleçam outros requisitos. Para prometer compilação em Rust estável, precisamos conferir configuração e executar o escopo pertinente.

Nesta revisão, verificamos a declaração de edição no workspace, mas não executamos uma compilação completa. Por isso, descrevemos o que o arquivo declara sem transformar essa leitura em teste de portabilidade. O leitor pode usar a configuração e a documentação como ponto de partida para montar um ambiente e validar seu próprio escopo.

## Considere a GPU com seu custo completo

Uma GPU pode executar muitos cálculos em paralelo. Seu benefício depende de alimentar esse paralelismo. Consultas em lotes podem aproveitar melhor o dispositivo do que pequenas operações isoladas. Transferir dados entre memória principal e dispositivo tem custo. Manter o índice residente no dispositivo exige capacidade e sincronização. Atualizações frequentes podem alterar a vantagem observada.

No processo sintético, a aplicação pode emitir poucas consultas sensíveis, para as quais latência individual importa. Outra implantação pode processar grandes lotes noturnos de documentos. Os dois casos pedem avaliação diferente. Um resultado excelente no lote noturno não demonstra melhora na consulta interativa. O benchmark precisa representar o padrão de demanda.

Também existem custos de implantação. Drivers, bibliotecas, imagens de execução, compatibilidade e observabilidade participam da manutenção. Esses custos podem ser aceitáveis quando o benefício é suficiente. Não há razão técnica para tratar GPU como luxo proibido ou CPU como opção sempre superior. A arquitetura deve permitir uma escolha fundamentada em requisitos e evidências.

O workspace do HeraclitusDB contém `heraclitus-gpu`, mas sua simples presença não comprova o caminho acelerado usado por uma consulta específica. Para descrever sua atuação, seria necessário examinar funcionalidades, integração e condições de seleção. Este capítulo não atribui ao módulo uma capacidade universal nem relata testes com dispositivo. A discussão estabelece critérios para uma avaliação posterior.

## Monte um benchmark que possa ser repetido

Um relatório começa por identificar commit, hardware, sistema operacional e versão de compilador. Depois descreve corpus, dimensão, métrica e distribuição de consultas. Publica parâmetros de construção e busca, filtros, aquecimento e concorrência. Informa se os dados foram gerados artificialmente ou vieram de uma aplicação. Registra comandos e resultados suficientes para uma repetição.

As métricas precisam de interpretação. Vazão é quantidade de operações por tempo sob determinada carga. Latência descreve o tempo de uma operação. Percentis mostram distribuição, enquanto média pode esconder caudas longas. Recall mede aproximação sob a referência escolhida. Memória e tempo de construção mostram custos que uma comparação somente de leitura pode ocultar.

Um resultado com cache aquecido não deve ser comparado silenciosamente a outro com leitura fria. Uma busca sem filtro não deve competir com outra que verifica permissões e recupera documentos. Uma carga de um cliente não representa automaticamente carga concorrente. O relatório precisa manter equivalência de tarefa e explicitar diferenças que não pode eliminar.

O repositório possui arquivos de benchmark do log e do índice. Eles oferecem pontos de entrada para leitura e ensaio. Sua existência não demonstra que os valores promocionais do manuscrito foram produzidos por eles. Nesta edição, os números de recall, consultas por segundo e percentil foram retirados como resultados factuais porque não executamos nem verificamos a campanha correspondente.

## Preserve identidade e contexto em todos os caminhos

CPU e GPU são caminhos de execução, não autoridades históricas diferentes. A decisão do agente deve continuar identificando entradas e resultado. Se um caminho usa outra métrica, precisão ou versão de representação, essa diferença precisa ser registrada quando relevante. Caso contrário, a equipe pode atribuir uma mudança de decisão apenas ao modelo quando ela resulta de alteração na busca.

Uma comparação de resultados pode usar os mesmos documentos e consultas. Se o caminho acelerado retorna vizinhos diferentes, devemos avaliar se a diferença está dentro da política de qualidade. Também devemos verificar filtros e controle de acesso. Um ganho de velocidade não justifica apresentar documentos que o caminho anterior excluía corretamente.

A reconstrução do índice deve preservar referências ao log. IDs internos de um índice podem mudar entre reconstruções. A aplicação deve usar identificadores estáveis de eventos ou documentos quando registra a decisão. Guardar somente a posição interna do vizinho torna a referência dependente de uma geração específica e pode inviabilizar a investigação posterior.

Esse cuidado conecta o capítulo aos fundamentos do livro. O índice é uma ferramenta para encontrar informações. A história preservada permite explicar quais informações participaram de uma ação. Melhorar a ferramenta não deve apagar a identidade das entradas antigas. A escolha de hardware precisa respeitar essa fronteira tanto quanto a escolha de algoritmo.

## Caso de falha em uma comparação desigual

Uma equipe mede CPU com filtros de autorização e recuperação de documentos. Mede GPU apenas com cálculo de distância sobre vetores residentes. O segundo caminho parece muito mais rápido. A equipe publica a razão como ganho da consulta administrativa. Quando integra o acelerador, a transferência e a recuperação dominam o tempo. O benefício observado no kernel não aparece no serviço completo.

O erro está no escopo da medida. O resultado do kernel pode ser válido, mas não responde à pergunta sobre a aplicação. O tratamento é medir ambos os caminhos com tarefas equivalentes e manter resultados por etapa. Assim, podemos decidir se a aceleração de distância compensa seus custos no cenário real. Se não compensar, outras otimizações podem ser mais relevantes.

Outro caso usa vetores gerados aleatoriamente para concluir qualidade em documentos administrativos. A distribuição artificial pode facilitar navegação de modo diferente da distribuição real. O benchmark continua útil para determinadas verificações, mas a conclusão deve mencionar seu corpus. Qualidade para `P-2026-001` exige consultas e documentos representativos, além de avaliação de relevância e permissões.

Uma mudança de parâmetro também pode reduzir latência e recall. Se o relatório publica somente tempo, a equipe pode acreditar que ganhou eficiência sem custo. A comparação deve apresentar qualidade junto ao desempenho. O objetivo é servir melhor à tarefa, não otimizar uma métrica isolada.

## Exercício de seleção de investimento

A consulta do agente leva cem unidades de tempo no exemplo. Sessenta estão na recuperação de documentos, vinte nos filtros, quinze na navegação do índice e cinco na distância. Uma GPU elimina quatro unidades da etapa de distância, mas acrescenta seis de transferência. Qual conclusão pode ser tomada e qual investigação faria sentido depois?

**Resposta comentada.** Nesse exemplo, a alteração aumenta o tempo total em duas unidades. A aceleração local não melhora a consulta. A investigação deve examinar recuperação e filtros, que dominam o custo, e verificar se lotes ou residência de dados mudariam o cenário. Os valores são didáticos. Não descrevem uma medida do HeraclitusDB e não estabelecem que GPU será inadequada em outra carga.

Também seria necessário avaliar memória, concorrência e qualidade. Uma mudança que economiza tempo de documentos pode alterar disponibilidade de conteúdo ou introduzir cache desatualizado. Uma mudança de filtros pode comprometer autorização. O exercício reforça que desempenho deve ser tratado junto aos contratos de correção e história.

## Referências e fronteira das conclusões

Consulta local em 1 de outubro de 2026 ao commit `e354a99c0651438981722600ddb5a0801a5c530d`. O índice, marcas de visita, parâmetros e caches estão em [crates/heraclitus-index-vector/src/lib.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-index-vector/src/lib.rs). A configuração do workspace e seus membros aparecem em [Cargo.toml](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/Cargo.toml).

O arquivo [crates/heraclitus-index-vector/benches/hnsw_search.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-index-vector/benches/hnsw_search.rs) existe como ponto de ensaio posterior. Não executamos compilação, benchmark, inspeção de assembly ou avaliação em GPU. Não reproduzimos números de desempenho como fatos. A presença de mecanismos no código sustenta a descrição estrutural; a adequação de hardware permanece uma questão a medir no ambiente escolhido.
