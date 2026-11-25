# Reconstrua o estado com eventos e projeções

> “A vida só pode ser compreendida olhando-se para trás, mas só pode ser vivida olhando-se para a frente.”
>
> — Søren Kierkegaard, *Diários*, 1843

> “Até aqui, as brancas seguiram a análise conhecida. Mas agora cometem um erro fatal: começam a usar a própria cabeça.”
>
> — Frase atribuída a Siegbert Tarrasch

Na primeira tentativa, Fred motinha sugeriu reler toda a história de `P-2026-001` a cada abertura da tela. Na segunda, sugeriu guardar só a última linha. Gotardo pediu a rapidez da segunda sem perder a explicação da primeira. Velho Satanico chamou aquilo de um requisito razoável, o que surpreendeu Fred motinha mais do que uma recusa.

Esmyke mostrou o caminho: conservar protocolo, retificação, aprovação e decisão como acontecimentos, e calcular uma representação própria para consulta. Essa representação é a **projeção**. Ela pode ser salva e atualizada sem fazer a tela atravessar todo o histórico a cada visita.

A fonte preserva os acontecimentos; a projeção aplica regras e produz o estado de leitura. Dá para indexá-la e atualizá-la incrementalmente, incorporando só o que chegou depois. Sua eficiência não muda o papel da história. Para reconstruí-la, porém, precisamos conservar regras, versões e referências. Velho Satanico gosta de separar a receita do prato; só lembra que a receita também precisa estar legível quando outra pessoa assumir a cozinha.

Neste capítulo, trataremos _event sourcing_ como uma escolha arquitetural com benefícios e custos. Não é obrigatório para todo domínio. Ele pode facilitar evolução e investigação quando acontecimentos são importantes. Também introduz desafios de concorrência, idempotência, atraso e migração. Uma aplicação que registra eventos genéricos sem contexto pode continuar incapaz de explicar suas decisões. A qualidade da modelagem permanece central.


## A reconstrução como execução de uma interpretação

Gotardo apresenta um extrato e pergunta pelo saldo. Fred motinha conta os lançamentos; Esmyke pergunta quais são créditos, quais são débitos e quais foram estornados. Guardar acontecimentos não elimina a necessidade da regra que calcula seu efeito. Em `P-2026-001`, essa regra determina quando uma retificação modifica a beneficiária e como uma aprovação permanece ligada à versão analisada. A história fornece os ingredientes; a interpretação decide a conta.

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

A primeira projeção de Esmyke aceita toda retificação como substituição. Depois do conflito entre duas propostas, a versão seguinte passa a exibir pendência. A mesma história pode gerar resultados diferentes com regras diferentes. Kleber Giordani não pede para congelar a evolução, pede a versão da regra nos resultados importantes. Assim é possível explicar por que a tela mudou sem inventar uma mudança nos eventos.

## Evite chamar o resultado derivado de única verdade

Uma projeção atual resume uma sequência. Ela é adequada para a tela e para determinadas decisões, mas não substitui cada acontecimento original. Mostrar Pessoa B não elimina o fato de que o protocolo informou outra pessoa. Mostrar aprovado não elimina a existência de aprovação anterior revogada. O resumo deve ser compreendido dentro de seu contrato, sobretudo quando será usado para justificar uma ação.

No código do HeraclitusDB, o índice vetorial declara explicitamente ser estado derivado. Sua perda exige reconstrução, não equivale necessariamente à perda do log. O índice de grafo também deriva adjacências de `Episode.parents`. Essa separação estrutural é útil. Entretanto, a capacidade de reconstruir depende de ter registros íntegros e completos, conhecer contratos antigos e preservar dados externos necessários.

No meio da reconstrução, o protótipo consulta um serviço externo para completar um campo. Velho Satanico puxa o cabo imaginário da rede: como repetir isso daqui a seis meses, se o serviço mudou ou o documento sumiu? A projeção pode usar dados preservados ou registrar a resposta externa como acontecimento. Se optar pelos dados atuais, produz uma análise nova e deve dizer isso. **Determinismo** exige as mesmas entradas e condições declaradas, não a esperança de que a internet acorde com a mesma resposta.

O mesmo cuidado vale para agentes. Reexecutar um modelo sobre as entradas antigas não garante repetir exatamente sua saída. Modelo, parâmetros e infraestrutura podem mudar. Preservar a saída efetivamente registrada permite explicar o que aconteceu. A reconstrução de uma tela administrativa pode ser determinística sem que toda inferência probabilística tenha a mesma propriedade. Não devemos transferir a garantia de uma camada para outra.

## Controle repetição com identidade estável

Gotardo envia a retificação. A conexão cai antes de devolver a confirmação. Ela clica de novo; Fred motinha sugere mais um clique “para garantir”. Esmyke interrompe a sequência. O cliente desconhece se a primeira tentativa foi aceita. Se cada tentativa criar um acontecimento novo, a história parecerá ter várias retificações; se houver contador ou notificação, o efeito poderá repetir também. Precisamos de uma identidade estável para a operação lógica antes de transformar impaciência em dado.

**Idempotência** é a propriedade que permite repetir uma operação sob o contrato definido sem produzir efeito adicional além da primeira aplicação. Velho Satanico oferece a versão de mesa: pedir a mesma ficha duas vezes não deveria criar dois processos. Isso não significa apagar mensagens parecidas. Duas retificações legítimas podem ter conteúdo igual. A fonte conserva uma identidade entre tentativas da mesma operação e usa outra identidade para uma nova. O texto semelhante não decide sozinho se houve repetição.

Um contrato didático de publicação pode combinar identidade de fonte, posição de origem e identificador da operação. O exemplo seguinte ilustra a chave estruturada sem afirmar a existência de uma fórmula nativa obrigatória no log.

```json
{
  "fonte": "sistema-processos-exemplo",
  "posicao_origem": "452",
  "operacao": "retificacao-P-2026-001-01"
}
```

Se a mesma chave reaparece com conteúdo diferente, não devemos tratá-la como duplicata inocente. Existe conflito de identidade. Uma política pode recusar a segunda mensagem e registrar a divergência. Se a chave não existe, a mensagem pode ser admitida como nova operação. A retenção da tabela de deduplicação também importa. Uma chave esquecida pode permitir duplicação tardia se a origem repetir eventos antigos.

A chave estruturada do exemplo é uma proposta de integração, não uma fórmula nativa que este capítulo tenha demonstrado no motor. Para atribuir a garantia ao produto, precisaríamos localizar e examinar seu caminho real. O princípio continua útil quando conector ou aplicação assume a deduplicação: a responsabilidade precisa estar identificada, com seus limites e sua política de retenção.

## Coordenar estado e posição de leitura

A projeção aplica eventos e acompanha sua fronteira de leitura. Essa fronteira permite saber se ela incorporou a retificação antes de o agente consultar. Também permite retomar após reinício. A posição salva precisa usar uma convenção clara. Neste livro, um corte exclusivo `n` em exemplos considera eventos com `lsn < n`; APIs reais podem usar outra convenção e precisam ser lidas conforme seu contrato.

A figura mostra a fonte, a aplicação da regra e a projeção com sua fronteira. O checkpoint representa estado e progresso, não uma cópia que substitui definitivamente o histórico.

![A projeção aplica os eventos até uma fronteira conhecida e salva estado e progresso para retomar a leitura. {w=90%}](imagens/cap06-fluxo.png)

Esmyke simula a interrupção com dois cartões: estado e progresso. Salva progresso primeiro, para no meio e reinicia: a projeção pode pular um evento ainda não aplicado. Salva estado primeiro, para e reinicia: pode reaplicar o evento. Gotardo aceita que definir novamente a beneficiária pareça inofensivo, mas pergunta pelo contador. O checkpoint precisa coordenar as duas informações ou permitir recuperação segura. Avaliamos o efeito real, não só o exemplo mais fácil.

Uma projeção também pode ser publicada em duas etapas. Primeiro constrói uma nova versão em paralelo. Depois troca a referência usada pelos leitores quando ela alcança uma fronteira válida. Essa estratégia evita expor uma reconstrução pela metade. A aplicação precisa informar versão e corte quando o resultado participa de uma decisão sensível. Trocar a tela sem identificar a mudança de regra dificulta explicar diferenças históricas.

## Separe reconstrução de efeitos externos

Fred motinha acrescenta uma notificação à função de projeção: toda aprovação lida envia uma mensagem. A primeira reconstrução do cenário mandaria todos os avisos de novo. Gotardo olha para a caixa de entrada e pede que a demonstração permaneça imaginária. **Replay**, a reaplicação de eventos, serve para recalcular estado. Notificações, pagamentos e comandos são efeitos operacionais, com identidade e controle próprios. Precisam ficar separados dessa leitura do passado.

Para `P-2026-001`, a projeção pode exibir que uma aprovação foi registrada. Um componente de execução pode enviar a notificação correspondente sob uma chave estável. Reaplicar a história para construir uma nova tela não deve reenviar a notificação. Se o sistema precisa recuperar um efeito não concluído, deve fazê-lo por um procedimento explícito que consulta o estado de execução, não pelo simples ato de ler eventos antigos.

Uma entrega “pelo menos uma vez” pode trazer a mesma mensagem mais de uma vez. Um efeito único de negócio exige cooperação do destino, identidade e registro de resultado. Kleber Giordani acompanha o caminho inteiro: deduplicar na origem não impede que um componente posterior ignore a chave. A garantia precisa ser examinada de ponta a ponta. Escrever “exatamente uma vez” numa seta não instrui os serviços a concordarem com ela.

Também precisamos representar resultados desconhecidos. Se o destino recebeu o comando e a resposta se perdeu, o sistema não deve afirmar que a execução falhou definitivamente. Pode consultar o destino ou repetir sob idempotência. Registrar solicitado, confirmado e desconhecido como estados diferentes evita que a trilha pareça mais certa do que a operação real.

## Evolua eventos antigos sem alterar sua origem

Kleber Giordani pergunta pelo motivo da retificação antiga. O campo passou a ser obrigatório só na versão nova. Fred motinha sugere preencher “documento complementar” em tudo para a tela não ficar vazia. Gotardo recusa a autoria involuntária: ausência antiga deve continuar como **não informado**. Uma adaptação pode exibir aviso, continuar ou exigir revisão conforme a política. Não pode criar uma declaração que ninguém fez.

Uma transformação de esquema na leitura é frequentemente chamada _upcasting_, ou adaptação para uma versão mais nova. Seu papel é permitir que consumidores entendam contratos antigos. A transformação precisa preservar o significado possível e explicitar o que está ausente. Se uma mudança não é semanticamente compatível, talvez exija uma projeção distinta ou um evento de migração com referência à origem.

Os identificadores também devem permanecer estáveis. Se uma reconstrução gerar novos IDs para acontecimentos antigos, as relações de pais podem se perder. Se uma importação preserva IDs de outra base, precisa de contexto para evitar colisões e transplantes. Identidade de evento, identidade de operação e identidade do histórico são conceitos relacionados, mas não necessariamente idênticos.

Fred motinha prepara uma história curta com protocolo, aprovação e retificação, incluindo os contratos antigos e alguns casos de fronteira. Ela vira uma boa ferramenta de revisão: antes de medir milhões de registros, a equipe precisa dizer que estado cada versão deveria produzir para aqueles poucos. Volume não substitui clareza semântica. Os exemplos preservados também ajudam quem chegar depois a entender por que a regra mudou.

## Caso de falha em uma projeção com contador

Na falha do contador, a projeção aplica uma recomendação e soma um. Cai antes de salvar a posição. Na retomada, recebe o mesmo evento e soma outra vez. Fred motinha comemora que a equipe dobrou a produtividade; Kleber Giordani encontra uma recomendação no log e duas na tela. A história canônica não duplicou. A coordenação da projeção é que permitiu contar a mesma identidade duas vezes.

Uma solução é derivar a contagem de identidades únicas já aplicadas. Outra é salvar estado e progresso de forma consistente. Outra ainda é tornar a aplicação do evento idempotente sob a identidade do registro. Cada opção tem custos de espaço, transação e implementação. O importante é escolher uma e testá-la com interrupção entre os passos pertinentes.

Velho Satanico compara fonte e projeção antes de tocar em qualquer registro. Apagar um evento para “fazer bater” o número destruiria a história correta. Recalcular pode consertar o estado, mas também precisamos corrigir a causa para a próxima retomada. A operação de reparo deve identificar versão e fronteira, sobretudo quando o resultado alimenta decisões do agente. Um contador de novo correto não explica sozinho como voltou a ficar correto.

Esse caso também mostra por que não basta afirmar que tudo é reconstruível. Uma reconstrução que repete o mesmo erro produz a mesma inconsistência. Precisamos de regras corretas, contratos antigos e procedimento de publicação. O log preserva a matéria-prima. A projeção precisa transformá-la de forma controlada.

## Exercício de idempotência e reconstrução

Gotardo envia a mesma retificação, com a mesma identidade, depois de um **timeout**, o tempo limite de espera pela resposta. A projeção recebe duas entregas do registro e depois é reconstruída desde o início. Fred motinha pergunta onde escrever “idempotência” no desenho. Sua tarefa é mais precisa: identifique cada fronteira que precisa de controle de repetição e diga quais efeitos devem ocorrer durante a reconstrução.

**Resposta comentada.** A ingestão deve reconhecer a mesma operação conforme seu contrato, ou preservar claramente a duplicação quando a responsabilidade estiver na origem. A projeção deve evitar aplicar duas vezes o mesmo registro se suas entregas podem repetir. A reconstrução deve calcular o estado, sem reenviar efeitos externos. Uma notificação pendente exige procedimento próprio e chave estável no destino. O problema precisa ser resolvido em cada fronteira relevante, não com uma única palavra no desenho.

Se duas mensagens têm a mesma identidade e conteúdos distintos, há conflito, não repetição equivalente. Se duas operações novas têm conteúdos iguais, podem ser ambas legítimas. A resposta correta preserva essas diferenças. O exercício é conceitual e não relata uma suíte executada neste capítulo.

> **Lance de Kleber.** As colunas de xadrez dos jornais publicavam a partida lance a lance e, no meio, um diagrama com a posição depois de algum momento importante. O diagrama era uma projeção: prático, bonito e, de vez em quando, impresso com um bispo na casa errada. Quem tinha só o diagrama ficava com o erro. Quem tinha os lances reproduzia a partida no tabuleiro e encontrava o bispo no lugar certo. Velho Satanico chamou isso de *replay* com café da manhã. Fred motinha propôs guardar só os diagramas, “para economizar espaço”, e Kleber respondeu com a frase de Tarrasch que abre este capítulo, sem tirar os olhos do jornal.

## Referências e limites de implementação

Releitura em 25 de novembro de 2026 da release v3.0.6, commit `51aa95e4b30cbc383c720666ae51934a89b598b9`. O contrato das views, inclusive o `state_hash` que precisa sair idêntico depois de apagar e reconstruir do LSN 0, está em [crates/heraclitus-views/src/lib.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-views/src/lib.rs). A unidade de eventos é descrita em [crates/heraclitus-core/src/event.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-core/src/event.rs). A condição derivada do índice aparece em [crates/heraclitus-index-vector/src/lib.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-index-vector/src/lib.rs).

A derivação de adjacências está em [crates/heraclitus-index-graph/src/lib.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-index-graph/src/lib.rs). A separação das camadas é apresentada em [crates/heraclitus-log/src/v6/mod.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-log/src/v6/mod.rs). Os contratos de domínio, de deduplicação e de efeitos aqui propostos são didáticos. Não alegam implementação universal nem testes de integração executados.
