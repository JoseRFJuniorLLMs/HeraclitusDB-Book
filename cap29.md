# Integrar memória cognitiva sem transformar hipótese em fato

O agente que acompanha P-2026-001 precisa lembrar documentos, encontrar processos semelhantes e sugerir relações úteis. Uma memória cognitiva pode organizar essas informações por proximidade semântica, pesos ou geometria. O problema surge quando uma relação provável é apresentada como acontecimento confirmado. Precisamos integrar busca e inferência ao histórico preservado, mantendo visível a diferença entre observação, derivação determinística e hipótese produzida por um modelo.

Este capítulo apresenta uma arquitetura proposta de integração entre HeraclitusDB e uma memória cognitiva chamada NietzscheDB. Não descreve uma ponte pronta e homologada entre os projetos. As fontes analisadas não demonstram replay bit a bit de um estado cognitivo completo nem uma integração operacional de todos os componentes. A proposta oferece contratos de fronteira para que uma implementação futura possa ser examinada e testada sem depender de metáforas filosóficas.


## Interpretação cognitiva e documento preservado

A discussão sobre Nietzsche ajuda a formular uma tensão que reaparece na integração proposta: interpretar é organizar a experiência, mas uma interpretação não substitui os registros que a sustentam. Friedrich Nietzsche foi o filósofo alemão do século XIX apresentado no início do livro; o projeto que leva seu nome é uma criação contemporânea de software. A analogia entre os dois não transfere autoridade filosófica às respostas de um modelo.

Uma memória cognitiva pode oferecer candidatos úteis e mudar suas associações depois de receber novos dados. A preservação histórica precisa conservar quais entradas foram utilizadas em uma decisão específica. Essa ligação permite investigar uma recomendação sem exigir que a memória atual continue produzindo exatamente a interpretação antiga.

## Cognição, embedding, hipótese e observação

O adjetivo **cognitivo**, neste capítulo, descreve componentes que organizam representações para recuperação e produção de sugestões; não afirma consciência. Um _embedding_ é uma representação numérica produzida por um método. Uma **hipótese** é uma proposição em avaliação; uma **observação** é informação recebida de uma fonte sob condições declaradas. A palavra **fato** exige esclarecer se significa evento admitido ou verdade verificada sobre o mundo.

**Deriva**, também chamada _drift_, é mudança na distribuição de entradas ou no comportamento observado. **Versão do modelo** identifica um componente relevante para a interpretação, mas a reprodução também pode depender de configuração, ferramentas e dados. Uma **referência de evidência** liga a sugestão a entradas identificáveis. Se o agente afirma que Pessoa B foi aprovada, a referência deve permitir localizar o ato, não apenas um texto semanticamente semelhante.

## O que deve ser canônico

O histórico canônico conserva acontecimentos aceitos pelo sistema, com identidade e contexto. Pode registrar recepção de um documento, chamada de ferramenta, autorização e resultado observado. Também pode conservar que um modelo produziu determinada inferência. Nesse último caso, o acontecimento canônico é a produção da inferência, não a confirmação de seu conteúdo.

Se um modelo escreve que os processos A e B provavelmente pertencem à mesma operação, registramos autoria, versão, contexto, score e fonte. Não transformamos automaticamente essa frase em uma relação factual de propriedade. A projeção pode apresentar a hipótese com rótulo e evidência. Uma verificação posterior pode confirmá-la, refutá-la ou manter incerteza, cada qual por um novo evento.

Para P-2026-001, a memória encontra outro processo com beneficiário semelhante. Esse resultado pode ajudar a investigação. A semelhança de nomes, porém, não comprova identidade de pessoa nem fraude. O sistema precisa mostrar a origem da sugestão e permitir consultar os documentos relevantes. Essa distinção é especialmente importante quando uma ação de alto impacto poderia ser disparada pela relação inferida.

## Três classes de derivação

Uma projeção determinística aplica uma função definida aos eventos de uma fronteira. Se entradas, versão da função e configuração forem iguais, o contrato pode exigir o mesmo resultado. Um índice aproximado organiza dados para busca e pode depender de parâmetros e ordem de construção. Uma inferência probabilística depende ainda de modelo, amostragem, serviços e contexto. As três classes precisam de critérios de reconstrução diferentes.

O crate `heraclitus-views` exige aplicação determinística em LSN e evento, sem relógio de parede ou aleatoriedade não controlada. Esse contrato não pode ser atribuído automaticamente a qualquer motor cognitivo externo. Uma integração precisa dizer quais operações obedecem ao contrato de view e quais produzem artefatos versionados com equivalência medida. Reconstruível não significa necessariamente idêntico em todos os bytes.

O contraexemplo é afirmar que registrar os prompts basta para reproduzir integralmente a resposta de um provider remoto anos depois. O modelo pode ter mudado, o serviço pode não existir e a amostragem pode diferir. Se a auditoria precisa conhecer a resposta histórica, devemos preservá-la como saída observada. Uma execução nova pode servir para comparação, mas não substitui a saída efetivamente produzida no passado.

## Um contrato de consumo do histórico

A ponte proposta recebe eventos de uma fonte canônica até um watermark conhecido. Cada transformação conserva identificadores de origem e versão do pipeline. A memória não deve escrever retroativamente sobre os eventos recebidos. Se uma interpretação muda, registra uma nova derivação ou reconstrói um artefato, mantendo a possibilidade de explicar o que mudou.

A figura apresenta dois caminhos: alimentação da memória e retorno de sugestões governadas.

![A memória consome uma fronteira do histórico e devolve sugestões com proveniência; a política decide efeitos. {w=90%}](imagens/cap29-fluxo.png)

O retorno não aponta diretamente para execução. Ele passa por evidência e política. A memória pode sugerir que um documento é relevante ou que um padrão merece investigação, mas não concede autorização para consultar outro tenant ou liberar um pagamento. A capacidade pertence ao principal e à política, não à posição de um nó no espaço vetorial.

O consumo precisa ser idempotente. Se a ponte reinicia e recebe um evento outra vez, não deve duplicar um documento nem reforçar artificialmente uma relação. A chave pode combinar origem, identificador do evento e versão da transformação. Quando a versão muda, o sistema precisa decidir entre reconstrução completa, migração explícita ou coexistência de índices, evitando misturar resultados sem rótulo.

## Proveniência de cada sugestão

Uma sugestão deve trazer referências suficientes para explicar como foi produzida. Isso inclui eventos ou documentos usados, fronteira temporal, modelo, configuração e tipo de operação. Um score sem contexto não tem significado universal. O mesmo número pode representar distância, similaridade, probabilidade calibrada ou uma medida interna que não deve ser apresentada como chance de verdade.

Em P-2026-001, o agente recebe três documentos recuperados. O sistema registra suas identidades e versões. Se o resumo contém uma afirmação não presente nas fontes, a pessoa revisora precisa conseguir perceber essa divergência. A referência aos documentos não garante que toda frase do resumo seja sustentada por eles. A UI e o pacote devem separar trechos citados, sínteses e hipóteses.

O pseudocódigo didático seguinte mostra um envelope de sugestão, sem alegar um tipo publicado em NietzscheDB.

```python
sugestao = {
	"tipo": "hipotese",
	"processo": "P-2026-001",
	"fontes": referencias_verificadas,
	"watermark": fronteira_consultada,
	"modelo": identificacao_declarada,
	"conteudo": resposta_observada,
}
registrar_producao_da_sugestao(sugestao)
```

Esse registro permite provar que uma resposta foi produzida sob certo contexto. Não prova que seu conteúdo seja verdadeiro. Se a sugestão for usada para solicitar uma ação, o gateway precisa capturar também os argumentos da ação e aplicar sua política. O envelope cognitivo não deve servir como atalho para contornar autorização.

## Busca aproximada e avaliação

Uma memória pode usar vetores ou grafos para recuperar informação. A qualidade deve ser medida com um conjunto de consultas e referências adequadas ao domínio. Recall, precisão, latência e consumo respondem a perguntas diferentes. Uma melhora em uma métrica pode piorar outra. O relatório deve informar dataset, versão dos embeddings, parâmetros e distribuição de casos.

Não atribuímos números de desempenho de um índice a uma integração completa. A latência de busca em memória não inclui necessariamente autenticação, consulta histórica, construção de contexto e chamada de modelo. Do mesmo modo, encontrar um documento no top 10 não demonstra que a resposta final o interpretou corretamente. Precisamos avaliar recuperação e uso da evidência separadamente.

Para o caso sintético, construímos consultas sobre versões de documento, beneficiário e autorização. As referências indicam quais itens deveriam ser recuperados e quais são parecidos, porém irrelevantes. Essa inclusão de contraexemplos testa se a memória confunde proximidade textual com relação de negócio. Uma avaliação que só contém casos óbvios oferece pouca informação sobre o risco real de interpretação.

## Determinismo, seeds e artefatos

Seeds ajudam a controlar aleatoriedade, mas não garantem identidade entre dispositivos, bibliotecas e versões. Operações paralelas e aritmética de ponto flutuante podem introduzir diferenças. Uma ponte deve definir o nível de equivalência exigido: bytes idênticos, mesmo conjunto de resultados, tolerância numérica ou qualidade mínima. Cada escolha tem implicações para backup e auditoria.

Se a memória usa um artefato complexo que não pode ser reproduzido exatamente, preservamos checkpoint, digest, versão e material necessário à interpretação. O histórico continua permitindo reconstruir entradas, mas talvez não a trajetória interna completa. Essa limitação deve ser declarada. Prometer recriação instantânea do estado em RAM ou GPU a partir do LSN zero ignora volume, custo e dependências externas.

Uma derivação determinística pode ser reconstruída e comparada com seu digest esperado. Uma inferência pode ser preservada como saída histórica e reavaliada por nova versão. Um índice aproximado pode ser reconstruído e qualificado por testes de equivalência. A arquitetura ganha clareza quando esses percursos são explícitos, em vez de chamar todos de replay sem especificar o que deve permanecer igual.

## Aprendizagem e mudança governada

Uma memória adaptativa pode modificar pesos ou associações a partir de feedback. Se essas mudanças influenciam investigação, precisamos conservar seu contexto. Atualizações devem ter identidade, versão, finalidade e avaliação. Um rótulo de analista não deve alterar silenciosamente fatos históricos nem reescrever a decisão de uma execução anterior.

Para P-2026-001, a equipe marca uma sugestão como falso positivo. O evento de feedback informa quem avaliou e sob qual evidência. Uma nova versão pode usar esse material na calibração. A sugestão antiga permanece com seu resultado original e o feedback correspondente. Essa sequência permite medir evolução sem apagar os erros que motivaram a mudança.

Aprendizagem contínua em produção exige controle adicional. Um atacante pode fornecer repetidamente conteúdo para influenciar o baseline ou o índice. A política precisa separar dados observados, exemplos confiáveis e sinais suspeitos. A arquitetura do Sentinel oferece uma referência de governança de feedback, mas não demonstra que um motor cognitivo externo já adote os mesmos controles. A integração deve implementá-los e testá-los concretamente.

## Isolamento entre tenants e agentes

Uma memória compartilhada pode revelar informações por busca, cache ou inferência. Filtrar resultados depois da recuperação pode ser insuficiente se métricas, vizinhança ou contexto já expuserem outro tenant. A ponte precisa carregar identidade de propriedade e aplicar autorização no caminho de leitura. O conjunto de teste inclui documentos semelhantes em tenants distintos para exercitar essa fronteira.

No caso contínuo, uma conta de outro processo não deve aparecer em um resumo apenas porque é semanticamente próxima. O agente também não pode reutilizar uma memória de execução anterior como se fosse uma autorização atual. Dados persistidos podem carregar instruções hostis, inclusive mensagens que fingem aprovação de outro agente. O sistema trata esse material como conteúdo e conserva sua proveniência.

Caches exigem escopo. Uma chave composta somente pela consulta textual pode reutilizar contexto de um tenant para outro. A chave deve considerar identidade, políticas relevantes, fronteira temporal e versão dos artefatos. Mesmo assim, a resposta deve passar pela autorização aplicável. Performance não justifica retirar a informação que distingue permissões entre solicitantes.

## Recuperação e operação degradada

Se a memória fica indisponível, o histórico e os controles determinísticos não devem perder significado. A aplicação pode oferecer consulta estruturada ou investigação manual, com estado degradado explícito. Uma falha do provider não deve converter uma regra de aprovação em autorização automática. A autonomia permitida precisa diminuir quando falta o componente que sustentava uma avaliação.

O procedimento de recuperação restaura configuração e artefatos, identifica o watermark e aplica a cauda restante. Se um checkpoint não pode ser confiado, a ponte reconstrói conforme o contrato ou preserva indisponibilidade até qualificação. O tempo desse processo precisa ser medido. Um plano de contingência baseado em rebuild total deve considerar quantos eventos existem e qual capacidade está disponível.

Em P-2026-001, a memória restaurada pode estar alguns LSNs atrás. A consulta deve mostrar essa fronteira, para que o usuário não interprete ausência de um documento recente como inexistência. Se a operação exige o estado mais atual, a aplicação espera avanço ou usa outro caminho confiável. O comportamento precisa estar definido antes do incidente, não improvisado após a falha.

## Um roteiro de integração incremental

A primeira etapa implementa consumo idempotente de documentos sintéticos e conserva proveniência. A segunda acrescenta busca com avaliação reproduzível. A terceira registra sugestões como hipóteses e compara fontes. A quarta integra gateway e política para qualquer efeito. Somente depois examinamos aprendizagem, execução autônoma ou componentes com dependências operacionais mais complexas.

Cada etapa termina com uma evidência concreta: equivalência do conjunto consumido, qualidade de recuperação, distinção entre hipótese e fato, e ausência de efeito não autorizado. A matriz de qualificação também registra lacunas. Uma ponte que ainda não reconstrói artefatos deve dizer isso; uma memória que não tem isolamento demonstrado não deve receber dados reais de múltiplos tenants.

Esse percurso permite beneficiar-se de ferramentas cognitivas sem deslocar a autoridade para uma inferência opaca. O histórico conserva o que aconteceu no sistema. A memória ajuda a procurar e interpretar. A política governa efeitos. A avaliação de conteúdo continua sendo um trabalho que envolve fontes, contexto e responsabilidades, e não uma consequência automática de armazenar vetores ou assinar respostas.

## Exercício com solução comentada

A memória sugere que P-2026-001 e outro processo pertencem ao mesmo beneficiário, com score 0,92. O agente converte a sugestão em fato e solicita bloqueio. Não há fonte documental que confirme identidade. Como revisar o fluxo?

O score precisa ser interpretado conforme sua métrica, sem ser apresentado automaticamente como probabilidade de verdade. A relação permanece hipótese com fontes e contexto. O pedido de bloqueio passa pela política, que exige evidência adequada e revisão para o impacto previsto. A ausência de confirmação documental não desaparece porque o modelo produziu um número alto.

A solução registra a sugestão, sua proveniência e a limitação. Uma investigação pode buscar fontes independentes e produzir confirmação ou refutação por novo evento. O gateway conserva proposta e decisão sem permitir que o rótulo factual criado pelo agente substitua os requisitos da política. Assim, preservamos a utilidade da memória e evitamos que uma aproximação semântica se torne uma autorização indevida.

## Fontes e natureza da proposta

O contrato determinístico das projeções foi conferido em [heraclitus-views](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-views/src/lib.rs), e as fronteiras de ações em [gateway.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-agent-gateway/src/gateway.rs), consultados localmente em 1 de outubro de 2026. A integração NietzscheDB descrita é proposta conceitual. Não atribuímos a ela implementação, desempenho ou determinismo integral que não foram demonstrados nas fontes examinadas.
