# Integrar memória cognitiva sem transformar hipótese em fato

> “Qualquer tecnologia suficientemente avançada é indistinguível da magia.”
>
> — Arthur C. Clarke, *Perfis do futuro*, edição revista de 1973

> “As máquinas têm cálculos. Nós temos entendimento. As máquinas têm instruções. Nós temos propósito.”
>
> — Garry Kasparov, palestra TED, 2017

A memória encontrou um processo parecido com P-2026-001 e devolveu uma pontuação de 0,92. Fred motinha leu a sugestão inteira antes de comemorar: havia semelhança de nome, mas nenhum documento demonstrava que se tratava da mesma pessoa. Gotardo conhecia o problema do balcão: — Se nome parecido resolvesse identidade, minha agenda já teria fundido metade do bairro. Uma memória cognitiva pode encontrar relações úteis por proximidade semântica, pesos ou geometria. Precisamos aproveitar essa capacidade sem transformar uma aproximação em acontecimento confirmado.

Esmyke desenha uma ponte no quadro: de um lado, HeraclitusDB conserva acontecimentos; do outro, uma memória cognitiva chamada NietzscheDB ajuda a procurar e interpretar. O desenho deste capítulo é uma arquitetura proposta. As fontes examinadas não demonstram uma ponte pronta e homologada, nem a reprodução bit a bit de todo um estado cognitivo, nem a integração operacional de todos os componentes. Vamos definir os contratos de fronteira que uma implementação futura precisaria satisfazer. A ponte ganha primeiro perguntas de engenharia; o tráfego real ainda precisaria ser construído e testado.


## Interpretação cognitiva e documento preservado

A discussão sobre Nietzsche ajuda a formular uma tensão que reaparece na integração proposta: interpretar é organizar a experiência, mas uma interpretação não substitui os registros que a sustentam. Friedrich Nietzsche foi o filósofo alemão do século XIX apresentado no início do livro; o projeto que leva seu nome é uma criação contemporânea de software. A analogia entre os dois não transfere autoridade filosófica às respostas de um modelo.

Kleber Giordani pergunta o que acontecerá se a memória mudar de opinião na próxima semana. Ela pode receber dados novos e reorganizar associações; isso faz parte de sua utilidade. A história da recomendação anterior, porém, precisa conservar as entradas que foram realmente usadas naquele momento. Não podemos pedir à memória atual que volte a acreditar no que acreditava para conseguir explicar uma decisão antiga. Preservamos o caminho observado, mesmo quando uma interpretação posterior é melhor.

## Cognição, embedding, hipótese e observação

Aqui, **cognitivo** descreve componentes que organizam representações para recuperar informação e produzir sugestões; não afirma consciência. Um *embedding* é uma representação numérica produzida por um método: uma forma de colocar informação num espaço em que podemos calcular relações. **Hipótese** é uma proposição em avaliação; **observação** é informação recebida de uma fonte sob condições declaradas. Quando Fred motinha escreve “fato”, Kleber Giordani pede um complemento: evento que o sistema admitiu ou afirmação verificada sobre o mundo? As duas coisas exigem evidências diferentes.

**Deriva**, também chamada *drift*, é mudança na distribuição das entradas ou no comportamento observado. A **versão do modelo** ajuda a identificar a interpretação, mas configuração, ferramentas e dados também podem ser necessários para reproduzi-la. Uma **referência de evidência** liga a sugestão a entradas identificáveis. Se o agente afirma que Pessoa B foi aprovada — `Pessoa B`, nos exemplos —, Gotardo precisa conseguir abrir o ato correspondente. Uma referência que leva apenas a um texto parecido ainda não resolveu a pergunta.

## O que deve ser canônico

O histórico canônico conserva acontecimentos aceitos pelo sistema, com identidade e contexto. Pode registrar recepção de um documento, chamada de ferramenta, autorização e resultado observado. Também pode conservar que um modelo produziu determinada inferência. Nesse último caso, o acontecimento canônico é a produção da inferência, não a confirmação de seu conteúdo.

O modelo sugere que os processos A e B provavelmente pertencem à mesma operação. Velho Satanico registra quem produziu a sugestão, versão, contexto, **score**, a pontuação declarada, e fontes. O acontecimento preservado é “o modelo produziu esta inferência”. A propriedade ou a identidade alegada continuam em avaliação. A projeção pode mostrá-las como hipóteses com evidência. Se uma investigação confirmar, refutar ou mantiver a incerteza, registrará um novo evento. O histórico não precisa fingir que a conclusão posterior já era conhecida desde o começo.

Para P-2026-001, a memória encontra outro processo com beneficiário semelhante. Esse resultado pode ajudar a investigação. A semelhança de nomes, porém, não comprova identidade de pessoa nem fraude. O sistema precisa mostrar a origem da sugestão e permitir consultar os documentos relevantes. Essa distinção é especialmente importante quando uma ação de alto impacto poderia ser disparada pela relação inferida.

## Três classes de derivação

Esmyke separa três trabalhos que a equipe vinha chamando de reconstrução. A **projeção determinística** aplica uma função definida aos eventos de uma fronteira e pode exigir o mesmo resultado quando entradas, versão da função e configuração são iguais. O **índice aproximado** organiza a busca e pode depender de parâmetros e ordem de construção. A **inferência probabilística** depende ainda de modelo, amostragem, serviços e contexto. Refazer uma conta, reconstruir um catálogo e gerar outra sugestão pedem critérios diferentes. Usar a mesma palavra para os três poupa uma linha no desenho e cria uma semana de discussão na recuperação.

O crate `heraclitus-views` exige aplicação determinística em LSN e evento, sem relógio de parede ou aleatoriedade não controlada. Esse contrato não pode ser atribuído automaticamente a qualquer motor cognitivo externo. Uma integração precisa dizer quais operações obedecem ao contrato de view e quais produzem artefatos versionados com equivalência medida. Reconstruível não significa necessariamente idêntico em todos os bytes.

— Guardei os *prompts*, então consigo pedir a mesma resposta depois — propõe Velho Satanico. Fred motinha aponta a dependência que faltou: o **provider**, provedor remoto do serviço, pode trocar o modelo ou deixar de existir. Os *prompts* são as entradas e instruções enviadas, mas a amostragem e o ambiente também podem mudar. Para conhecer a resposta histórica, precisamos conservar a saída observada. Outra execução serve para comparar interpretações; não substitui aquilo que o sistema efetivamente produziu no passado.

O HeraclitusDB já traz duas peças que seguem essa disciplina, sem depender do NietzscheDB. A consolidação do `heraclitus-distill`, ativada por uma funcionalidade opcional do servidor, agrupa embeddings de episódios e, para cada grupo estável, grava um fato derivado como **novo evento** do tipo `FactDerived`, com a lista dos episódios de origem; o tipo `Fact` exige que essa lista nunca seja vazia. A consolidação nunca roda em paralelo consigo mesma e tem limite de fatos por execução. Já o `heraclitus-activation` calcula a ativação de nível base do modelo ACT-R, uma medida de quão recente e frequente é o acesso a uma memória, com atualização de custo constante e sem tarefa de fundo. A ativação é estado derivado: muda a ordem das sugestões, não o que aconteceu. Kleber Giordani resumiu as duas para Fred motinha: uma escreve hipóteses com nota de rodapé; a outra decide quem fala primeiro, mas não quem tem razão.

## Um contrato de consumo do histórico

Na ponte proposta, Esmyke define primeiro até onde a memória leu. Ela consome eventos da fonte canônica até um **watermark**, a fronteira conhecida de atualização. Cada transformação conserva identificadores de origem e a versão do **pipeline**, a sequência de etapas de processamento. A memória não escreve retroativamente sobre os acontecimentos recebidos. Se uma interpretação muda, produz nova derivação ou reconstrói um artefato identificado. Assim, Kleber Giordani poderá seguir tanto a mudança quanto as entradas que a sustentaram.

A figura apresenta dois caminhos: alimentação da memória e retorno de sugestões governadas.

![A memória consome uma fronteira do histórico e devolve sugestões com proveniência; a política decide efeitos. {w=90%}](imagens/cap29-fluxo.png)

O retorno não aponta diretamente para execução. Ele passa por evidência e política. A memória pode sugerir que um documento é relevante ou que um padrão merece investigação, mas não concede autorização para consultar outro tenant ou liberar um pagamento. A capacidade pertence ao principal e à política, não à posição de um nó no espaço vetorial.

A ponte reinicia e recebe novamente a retificação de P-2026-001. Ela não pode criar outro documento nem reforçar artificialmente a relação só porque ouviu a mesma mensagem duas vezes. Esse é o contrato de consumo idempotente. A chave pode combinar origem, identificador do evento e versão da transformação. Ao mudar essa versão, a equipe escolhe reconstrução completa, migração explícita ou coexistência de índices identificados. — Repetição não é testemunha independente — resume Kleber Giordani. Aqui a frase também vale para o algoritmo.

## Proveniência de cada sugestão

Uma sugestão deve trazer referências suficientes para explicar como foi produzida. Isso inclui eventos ou documentos usados, fronteira temporal, modelo, configuração e tipo de operação. Um score sem contexto não tem significado universal. O mesmo número pode representar distância, similaridade, probabilidade calibrada ou uma medida interna que não deve ser apresentada como chance de verdade.

O agente devolve um resumo apoiado em três documentos. Gotardo consegue abrir cada um, e Fred motinha percebe que uma das frases não aparece em nenhuma fonte. O sistema precisa conservar as identidades e versões dos documentos para permitir essa comparação. Referências anexadas ao fim do resumo não garantem apoio a cada afirmação. A **UI**, *User Interface*, ou interface de usuário, e o pacote de evidências devem distinguir trecho citado, síntese e hipótese. A formatação bonita não faz um documento dizer o que nunca disse.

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

Para medir a busca, a equipe prepara um **dataset**, conjunto de dados, com consultas e referências adequadas ao domínio. **Recall**, ou revocação, mede quanto do material relevante foi recuperado; **precisão** considera quanto do material recuperado é relevante, conforme a unidade e o recorte de avaliação definidos. Latência mede tempo de resposta; consumo trata dos recursos usados. Melhorar uma dessas medidas pode piorar outra. O relatório conserva versão dos embeddings, parâmetros e distribuição dos casos. Um número sozinho é pequeno demais para carregar toda essa conversa.

Não atribuímos números de desempenho de um índice a uma integração completa. A latência de busca em memória não inclui necessariamente autenticação, consulta histórica, construção de contexto e chamada de modelo. Do mesmo modo, encontrar um documento no top 10 não demonstra que a resposta final o interpretou corretamente. Precisamos avaliar recuperação e uso da evidência separadamente.

Fred motinha acrescenta à avaliação os casos que parecem fáceis de confundir: versões do mesmo documento, beneficiários com nomes próximos e textos que mencionam aprovação sem concedê-la. As referências dizem quais itens deveriam ser recuperados e quais são parecidos, porém irrelevantes. Gotardo ajuda a escolher as exceções que o balcão conhece. Se a bancada só contiver perguntas óbvias, a busca poderá tirar nota excelente justamente por nunca enfrentar a dificuldade que motivou sua adoção.

## Determinismo, seeds e artefatos

Velho Satanico conserva a **seed**, semente que inicializa a geração pseudoaleatória, e espera repetir a execução. Ela ajuda a controlar aleatoriedade, mas não assegura identidade entre dispositivos, bibliotecas e versões. Paralelismo e aritmética de ponto flutuante também podem produzir diferenças. A ponte precisa declarar o que considera equivalente: bytes idênticos, o mesmo conjunto de resultados, uma tolerância numérica ou qualidade mínima. Cada escolha muda o que deve ser preservado para recuperação e auditoria.

Alguns artefatos da memória talvez não possam ser reproduzidos exatamente. Nesse caso, conservamos **checkpoint**, marco de progresso e estado conforme o contrato, **digest**, resumo de verificação, versão e material necessário à interpretação. O histórico permite reconstruir as entradas, mas pode não recuperar toda a trajetória interna. Esmyke precisa medir tempo e recursos; não pode prometer que milhões de eventos reaparecerão instantaneamente em RAM ou GPU. Ter a história inteira disponível não elimina o trabalho de percorrê-la.

Uma derivação determinística pode ser reconstruída e comparada com seu digest esperado. Uma inferência pode ser preservada como saída histórica e reavaliada por nova versão. Um índice aproximado pode ser reconstruído e qualificado por testes de equivalência. A arquitetura ganha clareza quando esses percursos são explícitos, em vez de chamar todos de replay sem especificar o que deve permanecer igual.

## Aprendizagem e mudança governada

Uma memória adaptativa pode modificar pesos ou associações a partir de feedback. Se essas mudanças influenciam investigação, precisamos conservar seu contexto. Atualizações devem ter identidade, versão, finalidade e avaliação. Um rótulo de analista não deve alterar silenciosamente fatos históricos nem reescrever a decisão de uma execução anterior.

No processo fictício, Fred motinha encontra a diferença documental que faltava e marca a sugestão de identidade como falso positivo. O **feedback**, retorno de avaliação, informa quem examinou o caso e sob qual evidência. Uma versão nova pode usar esse material na calibração. A sugestão antiga permanece com o resultado original e a correção correspondente. A equipe aprende sem apagar o erro que lhe ensinou a prestar atenção. Para medir evolução, precisamos conseguir ver também o que ainda não sabíamos fazer.

Aprendizagem contínua em produção exige controle adicional. Um atacante pode fornecer repetidamente conteúdo para influenciar o baseline ou o índice. A política precisa separar dados observados, exemplos confiáveis e sinais suspeitos. A arquitetura do Sentinel oferece uma referência de governança de feedback, mas não demonstra que um motor cognitivo externo já adote os mesmos controles. A integração deve implementá-los e testá-los concretamente.

## Isolamento entre tenants e agentes

Kleber Giordani coloca documentos semelhantes em dois **tenants**, domínios isolados de clientes ou grupos, e pergunta se a memória deixa informação atravessar a fronteira. Filtrar a lista final pode ser insuficiente se a vizinhança, as métricas ou o contexto já expuseram dados do outro domínio. A ponte precisa carregar propriedade e aplicar autorização no caminho de leitura. O teste não termina quando a tela esconde um nome; precisa examinar por onde a informação passou.

No caso contínuo, uma conta de outro processo não deve aparecer em um resumo apenas porque é semanticamente próxima. O agente também não pode reutilizar uma memória de execução anterior como se fosse uma autorização atual. Dados persistidos podem carregar instruções hostis, inclusive mensagens que fingem aprovação de outro agente. O sistema trata esse material como conteúdo e conserva sua proveniência.

Caches exigem escopo. Uma chave composta somente pela consulta textual pode reutilizar contexto de um tenant para outro. A chave deve considerar identidade, políticas relevantes, fronteira temporal e versão dos artefatos. Mesmo assim, a resposta deve passar pela autorização aplicável. Performance não justifica retirar a informação que distingue permissões entre solicitantes.

## Recuperação e operação degradada

O provedor da memória para de responder. Gotardo ainda precisa consultar o processo, e Kleber Giordani ainda precisa entender o histórico. A aplicação pode oferecer busca estruturada ou investigação manual, com a operação degradada explícita. A falta do componente cognitivo não apaga os controles determinísticos nem transforma uma regra de aprovação em autorização automática. Kleber Giordani revê a autonomia permitida: quando falta a peça que sustentava uma avaliação, a aplicação deve reduzir o que consegue fazer sozinha.

O procedimento de recuperação restaura configuração e artefatos, identifica o watermark e aplica a cauda restante. Se um checkpoint não pode ser confiado, a ponte reconstrói conforme o contrato ou preserva indisponibilidade até qualificação. O tempo desse processo precisa ser medido. Um plano de contingência baseado em rebuild total deve considerar quantos eventos existem e qual capacidade está disponível.

Em P-2026-001, a memória restaurada pode estar alguns LSNs atrás. A consulta deve mostrar essa fronteira, para que o usuário não interprete ausência de um documento recente como inexistência. Se a operação exige o estado mais atual, a aplicação espera avanço ou usa outro caminho confiável. O comportamento precisa estar definido antes do incidente, não improvisado após a falha.

## Um roteiro de integração incremental

Esmyke propõe construir a integração em passos que a equipe consiga examinar. Primeiro, consumir documentos sintéticos com idempotência e proveniência. Depois, acrescentar busca com avaliação reproduzível. Em seguida, registrar sugestões como hipóteses e compará-las com fontes. A quarta etapa integra o **gateway**, componente de passagem e controle, e a política a qualquer efeito. Só então entram aprendizagem, autonomia ou dependências operacionais mais complexas. É um roteiro proposto; cada passo ainda precisa de implementação e evidência.

Cada etapa termina com uma evidência concreta: equivalência do conjunto consumido, qualidade de recuperação, distinção entre hipótese e fato, e ausência de efeito não autorizado. A matriz de qualificação também registra lacunas. Uma ponte que ainda não reconstrói artefatos deve dizer isso; uma memória que não tem isolamento demonstrado não deve receber dados reais de múltiplos tenants.

Esse percurso permite beneficiar-se de ferramentas cognitivas sem deslocar a autoridade para uma inferência opaca. O histórico conserva o que aconteceu no sistema. A memória ajuda a procurar e interpretar. A política governa efeitos. A avaliação de conteúdo continua sendo um trabalho que envolve fontes, contexto e responsabilidades, e não uma consequência automática de armazenar vetores ou assinar respostas.

## Exercício com solução comentada

A memória sugere que P-2026-001 e outro processo pertencem ao mesmo beneficiário, com score 0,92. O agente transforma a sugestão em fato e pede bloqueio, embora nenhuma fonte documental confirme a identidade. Gotardo chama Fred motinha para conferir o caso. O que eles devem mudar no fluxo antes de aceitar uma ação de tamanho impacto?

Fred motinha começa pela pergunta que impediu a pressa na abertura: o que o score mede? A pontuação precisa ser interpretada conforme sua métrica; não vira automaticamente uma probabilidade de verdade. A relação permanece hipótese, com fontes e contexto. O pedido de bloqueio passa pela política, que exige evidência adequada e revisão proporcional ao impacto. Nenhum número alto faz aparecer o documento ausente.

A solução conserva sugestão, proveniência e limitação. Uma investigação pode buscar fontes independentes e registrar confirmação ou refutação por outro evento. O gateway guarda proposta e decisão, sem deixar o agente criar um rótulo factual que dispense a política. A memória continua útil para encontrar caminhos; a equipe continua responsável por saber aonde eles levam. Gotardo pode agradecer a indicação sem tratar cada conhecido da agenda como se fosse a mesma pessoa.

> **Lance de Kleber.** Bancos de partidas vivem um drama parecido com o deste capítulo: fundem homônimos. Dois jogadores com o mesmo nome viram uma pessoa só, com um rating estranho e um repertório que vai da Siciliana à Abertura do Bispo sem explicação. Há quem dedique horas a separar esses registros, conferindo federação, data de nascimento e torneios. A pontuação de 0,92 da memória cognitiva é o equivalente a “nomes parecidos”: uma boa pista para a investigação, nunca uma certidão de identidade. Gotardo comentou que sua agenda já teria fundido metade do bairro. Kleber contou que seu banco de partidas já fundiu dois Silva e um Souza, e nenhum dos três foi consultado.

## Fontes e natureza da proposta

O contrato determinístico das projeções foi conferido em [heraclitus-views](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-views/src/lib.rs), e as fronteiras de ações em [gateway.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-agent-gateway/src/gateway.rs), relidos em 25 de novembro de 2026 na release v3.0.6, commit `51aa95e4b30cbc383c720666ae51934a89b598b9`, junto com `crates/heraclitus-distill/src/lib.rs` e `crates/heraclitus-activation/src/lib.rs`. Não há código de integração com o NietzscheDB nesse repositório; a integração descrita é proposta conceitual. Não atribuímos a ela implementação, desempenho ou determinismo integral que não foram demonstrados nas fontes examinadas.
