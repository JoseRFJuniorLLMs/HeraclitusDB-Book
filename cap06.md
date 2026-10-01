# Reconstrua o estado com eventos e projeções

A tela de `P-2026-001` precisa mostrar o beneficiário atual e a situação da aprovação em poucos instantes. O histórico preservado contém protocolo, retificação, aprovação e decisão do agente. Consultar toda a sequência para cada acesso seria simples de entender, mas poderia tornar a operação cara. Guardar apenas o resultado atual seria rápido, mas perderia a base da reconstrução. Como combinar consulta eficiente e história explicável?

O armazenamento orientado a eventos responde a esse problema com duas responsabilidades. A fonte preserva acontecimentos. Uma projeção aplica uma regra de interpretação e produz o estado de consulta. A projeção pode ser salva, indexada e atualizada incrementalmente. Sua eficiência não muda o papel do histórico. Ao mesmo tempo, sua reconstrução depende de regras, versões e referências que precisam permanecer disponíveis.

Neste capítulo, trataremos _event sourcing_ como uma escolha arquitetural com benefícios e custos. Não é obrigatório para todo domínio. Ele pode facilitar evolução e investigação quando acontecimentos são importantes. Também introduz desafios de concorrência, idempotência, atraso e migração. Uma aplicação que registra eventos genéricos sem contexto pode continuar incapaz de explicar suas decisões. A qualidade da modelagem permanece central.


## A reconstrução como execução de uma interpretação

Guardar acontecimentos é apenas uma parte da solução. Para responder ao usuário, precisamos de uma regra que interprete a sequência. Uma analogia útil é uma conta cujo saldo resulta de lançamentos: conhecer todos os lançamentos não elimina a necessidade de definir quais contam e como são aplicados. No processo sintético, a regra decide quando uma retificação recebida modifica o beneficiário e como uma aprovação referencia a versão analisada.

Essa abordagem desloca uma responsabilidade para o código de reconstrução. Alterar a interpretação pode mudar a resposta sem alterar os eventos. Por isso, a história de uma consulta deve incluir o recorte dos dados e a versão das regras. A mesma entrada precisa ser comparada sob condições de execução declaradas.

## Replay, reducer e determinismo

_Replay_ significa reaplicação de eventos para reconstruir uma representação. Um _reducer_, ou função de redução de estado, recebe o estado anterior e uma entrada e produz o próximo estado. **Determinismo** significa que as mesmas entradas e condições declaradas produzem o mesmo resultado. Consultar um serviço externo mutável durante a redução introduz uma dependência que precisa ser registrada ou eliminada para reproduzir a execução.

Um **snapshot**, ou instantâneo, guarda uma representação calculada em determinado ponto. Um **checkpoint**, ou marco de progresso, permite retomar trabalho a partir de uma posição conservada. O instantâneo diz qual estado foi calculado; o marco diz até onde o trabalho avançou. Se a ficha do processo corresponde ao corte 3, o leitor precisa saber tanto seus valores quanto a convenção desse corte e a versão da função que os produziu.

## Defina a regra que transforma história em estado

Uma projeção é uma função de interpretação aplicada a uma sequência. No caso simples, começa com estado vazio, lê o protocolo e registra o beneficiário informado. Depois lê a retificação e muda o valor exibido. A aprovação acrescenta sua referência e situação. A decisão do agente acrescenta resultado e entradas. O estado final depende da regra e do recorte de eventos usado.

Podemos descrever essa relação como aplicação sucessiva de uma função. O exemplo seguinte é pseudocódigo didático e não uma API do crate de visões.

```text
estado = estado_inicial
para evento em historico_do_processo:
    estado = aplicar(estado, evento)
```

A simplicidade da forma esconde decisões importantes. O histórico está ordenado por qual critério? Eventos de outros processos são filtrados antes ou depois? Uma retificação concorrente é aceita? Uma aprovação revogada continua aparecendo? A função deve responder essas questões. O banco preserva os registros e oferece mecanismos de acesso, mas não sabe automaticamente o significado da situação administrativa.

Uma boa projeção deixa sua versão explícita. A primeira versão pode tratar toda retificação como substituição. A segunda pode reconhecer conflitos e exibir pendência. As duas podem operar sobre a mesma história e produzir estados diferentes, porque expressam regras distintas. Isso não significa que o log mudou. Significa que a interpretação foi atualizada e precisa ser identificada em resultados importantes.

## Evite chamar o resultado derivado de única verdade

Uma projeção atual resume uma sequência. Ela é adequada para a tela e para determinadas decisões, mas não substitui cada acontecimento original. Mostrar Pessoa B não elimina o fato de que o protocolo informou outra pessoa. Mostrar aprovado não elimina a existência de aprovação anterior revogada. O resumo deve ser compreendido dentro de seu contrato, sobretudo quando será usado para justificar uma ação.

No código do HeraclitusDB, o índice vetorial declara explicitamente ser estado derivado. Sua perda exige reconstrução, não equivale necessariamente à perda do log. O índice de grafo também deriva adjacências de `Episode.parents`. Essa separação estrutural é útil. Entretanto, a capacidade de reconstruir depende de ter registros íntegros e completos, conhecer contratos antigos e preservar dados externos necessários.

Uma projeção que chama um serviço externo durante a reconstrução pode produzir resultados diferentes depois de alguns meses. O serviço mudou ou o documento desapareceu. Para tornar o resultado reprodutível, a projeção pode usar apenas dados preservados ou registrar a resposta externa como acontecimento. Caso escolha recalcular com dados atuais, precisa declarar que produz uma análise nova, não a mesma visão histórica.

O mesmo cuidado vale para agentes. Reexecutar um modelo sobre as entradas antigas não garante repetir exatamente sua saída. Modelo, parâmetros e infraestrutura podem mudar. Preservar a saída efetivamente registrada permite explicar o que aconteceu. A reconstrução de uma tela administrativa pode ser determinística sem que toda inferência probabilística tenha a mesma propriedade. Não devemos transferir a garantia de uma camada para outra.

## Controle repetição com identidade estável

Uma conexão cai depois que a retificação foi aceita, mas antes de o cliente receber confirmação. O cliente não sabe se deve repetir. Se a repetição cria um novo acontecimento indistinguível, a história pode parecer conter duas retificações. Se a retificação também incrementa uma contagem ou dispara um efeito, o resultado pode ser duplicado. A arquitetura precisa de identidade estável para a operação lógica.

Idempotência significa que repetir uma operação sob o contrato definido não altera o resultado além da primeira aplicação. Não é sinônimo de ignorar qualquer mensagem parecida. Duas retificações legítimas podem ter o mesmo conteúdo e acontecer em momentos diferentes. Uma identidade deve distinguir a mesma operação retransmitida de outra operação nova. A fonte precisa conservar essa identidade entre tentativas.

Um contrato didático de publicação pode combinar identidade de fonte, posição de origem e identificador da operação. O exemplo seguinte ilustra a chave estruturada sem afirmar a existência de uma fórmula nativa obrigatória no log.

```json
{
  "fonte": "sistema-processos-exemplo",
  "posicao_origem": "452",
  "operacao": "retificacao-P-2026-001-01"
}
```

Se a mesma chave reaparece com conteúdo diferente, não devemos tratá-la como duplicata inocente. Existe conflito de identidade. Uma política pode recusar a segunda mensagem e registrar a divergência. Se a chave não existe, a mensagem pode ser admitida como nova operação. A retenção da tabela de deduplicação também importa. Uma chave esquecida pode permitir duplicação tardia se a origem repetir eventos antigos.

O manuscrito original atribuía ao HeraclitusDB uma fórmula tripartite e um módulo específico sem demonstrar o caminho real. Nesta edição, a regra é apresentada como desenho de integração. Uma implementação concreta precisa ser encontrada e examinada antes de ser descrita como garantia do produto. O princípio permanece útil mesmo quando a deduplicação é responsabilidade do conector ou da aplicação.

## Coordenar estado e posição de leitura

A projeção aplica eventos e acompanha sua fronteira de leitura. Essa fronteira permite saber se ela incorporou a retificação antes de o agente consultar. Também permite retomar após reinício. A posição salva precisa usar uma convenção clara. Neste livro, um corte exclusivo `n` em exemplos considera eventos com `lsn < n`; APIs reais podem usar outra convenção e precisam ser lidas conforme seu contrato.

A figura mostra a fonte, a aplicação da regra e a projeção com sua fronteira. O checkpoint representa estado e progresso, não uma cópia que substitui definitivamente o histórico.

![A projeção aplica os eventos até uma fronteira conhecida e salva estado e progresso para retomar a leitura. {w=90%}](imagens/cap06-fluxo.png)

Se a projeção salva progresso antes do estado, pode reiniciar depois de um evento que ainda não aplicou. Se salva estado antes do progresso, pode reaplicar o mesmo evento. Por isso, o checkpoint precisa coordenar os dois ou permitir recuperação segura. Uma função que apenas define o beneficiário tolera repetição melhor do que uma que soma um valor. O desenho deve ser avaliado com os efeitos reais.

Uma projeção também pode ser publicada em duas etapas. Primeiro constrói uma nova versão em paralelo. Depois troca a referência usada pelos leitores quando ela alcança uma fronteira válida. Essa estratégia evita expor uma reconstrução pela metade. A aplicação precisa informar versão e corte quando o resultado participa de uma decisão sensível. Trocar a tela sem identificar a mudança de regra dificulta explicar diferenças históricas.

## Separe reconstrução de efeitos externos

Reproduzir acontecimentos para recalcular estado não deve enviar novamente notificações, pagamentos ou comandos ao agente. Esses efeitos pertencem ao fluxo operacional e precisam de identidade e controle próprios. Uma função de projeção que publica mensagens durante toda aplicação torna a reconstrução perigosa. A solução é manter a interpretação de estado separada da execução de efeitos.

Para `P-2026-001`, a projeção pode exibir que uma aprovação foi registrada. Um componente de execução pode enviar a notificação correspondente sob uma chave estável. Reaplicar a história para construir uma nova tela não deve reenviar a notificação. Se o sistema precisa recuperar um efeito não concluído, deve fazê-lo por um procedimento explícito que consulta o estado de execução, não pelo simples ato de ler eventos antigos.

Há uma diferença entre pelo menos uma entrega e exatamente um efeito de negócio. Redes e processos podem repetir entregas. Um efeito único geralmente exige cooperação do destino, identidade e registro de resultado. Uma tabela de deduplicação em um componente não impede duplicação se outro componente ignora a chave. Por isso, a garantia precisa ser avaliada de ponta a ponta.

Também precisamos representar resultados desconhecidos. Se o destino recebeu o comando e a resposta se perdeu, o sistema não deve afirmar que a execução falhou definitivamente. Pode consultar o destino ou repetir sob idempotência. Registrar solicitado, confirmado e desconhecido como estados diferentes evita que a trilha pareça mais certa do que a operação real.

## Evolua eventos antigos sem alterar sua origem

Uma versão nova do contrato pode adicionar o motivo obrigatório da retificação. Os eventos antigos não possuem esse campo. Uma adaptação de leitura pode representá-lo como não informado. Não deve inventar um motivo padrão que pareça declaração da pessoa responsável. A projeção pode oferecer um aviso e continuar, ou pode exigir revisão para determinadas decisões. A política depende do domínio.

Uma transformação de esquema na leitura é frequentemente chamada _upcasting_, ou adaptação para uma versão mais nova. Seu papel é permitir que consumidores entendam contratos antigos. A transformação precisa preservar o significado possível e explicitar o que está ausente. Se uma mudança não é semanticamente compatível, talvez exija uma projeção distinta ou um evento de migração com referência à origem.

Os identificadores também devem permanecer estáveis. Se uma reconstrução gerar novos IDs para acontecimentos antigos, as relações de pais podem se perder. Se uma importação preserva IDs de outra base, precisa de contexto para evitar colisões e transplantes. Identidade de evento, identidade de operação e identidade do histórico são conceitos relacionados, mas não necessariamente idênticos.

Planejar evolução inclui guardar exemplos de contratos anteriores e casos de fronteira. Uma história curta com protocolo, aprovação e retificação é suficiente para revelar muitas ambiguidades. Antes de testar milhões de registros, devemos saber exatamente qual estado cada versão deve produzir. Volume não substitui clareza semântica.

## Caso de falha em uma projeção com contador

A projeção mantém um contador de recomendações do agente. Ela aplica o evento e incrementa o contador, mas falha antes de salvar a posição. Na retomada, reaplica o mesmo evento e incrementa outra vez. O log contém uma recomendação; a tela mostra duas. A falha está na coordenação da projeção, não na duplicação do registro canônico.

Uma solução é derivar a contagem de identidades únicas já aplicadas. Outra é salvar estado e progresso de forma consistente. Outra ainda é tornar a aplicação do evento idempotente sob a identidade do registro. Cada opção tem custos de espaço, transação e implementação. O importante é escolher uma e testá-la com interrupção entre os passos pertinentes.

O diagnóstico deve comparar a projeção com a fonte. Apagar um evento do log para fazer a contagem bater destruiria a história correta. Recalcular a projeção pode resolver o estado, mas a causa precisa ser corrigida para que o erro não volte. Uma operação de reparo deve identificar sua versão e fronteira, sobretudo se a projeção alimenta novas decisões de agentes.

Esse caso também mostra por que não basta afirmar que tudo é reconstruível. Uma reconstrução que repete o mesmo erro produz a mesma inconsistência. Precisamos de regras corretas, contratos antigos e procedimento de publicação. O log preserva a matéria-prima. A projeção precisa transformá-la de forma controlada.

## Exercício de idempotência e reconstrução

Uma retificação é retransmitida com a mesma identidade após um timeout. A projeção recebe duas entregas do mesmo registro. Em seguida, é reconstruída desde o começo. Determine quais níveis precisam de controle de repetição e quais efeitos devem acontecer na reconstrução.

**Resposta comentada.** A ingestão deve reconhecer a mesma operação conforme seu contrato, ou preservar claramente a duplicação quando a responsabilidade estiver na origem. A projeção deve evitar aplicar duas vezes o mesmo registro se suas entregas podem repetir. A reconstrução deve calcular o estado, sem reenviar efeitos externos. Uma notificação pendente exige procedimento próprio e chave estável no destino. O problema precisa ser resolvido em cada fronteira relevante, não com uma única palavra no desenho.

Se duas mensagens têm a mesma identidade e conteúdos distintos, há conflito, não repetição equivalente. Se duas operações novas têm conteúdos iguais, podem ser ambas legítimas. A resposta correta preserva essas diferenças. O exercício é conceitual e não relata uma suíte executada neste capítulo.

## Referências e limites de implementação

Consulta local em 1 de outubro de 2026 ao commit `e354a99c0651438981722600ddb5a0801a5c530d`. A unidade de eventos é descrita em [crates/heraclitus-core/src/event.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-core/src/event.rs). A condição derivada do índice aparece em [crates/heraclitus-index-vector/src/lib.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-index-vector/src/lib.rs).

A derivação de adjacências está em [crates/heraclitus-index-graph/src/lib.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-index-graph/src/lib.rs). A separação das camadas é apresentada em [crates/heraclitus-log/src/v6/mod.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/src/v6/mod.rs). Os contratos de domínio, de deduplicação e de efeitos aqui propostos são didáticos. Não alegam implementação universal nem testes de integração executados.
