# Ordene registros sem inventar causalidade global

A aprovação de `P-2026-001` chega ao servidor antes da retificação, embora a fonte informe que a retificação foi produzida minutos antes. O agente recebe os dois registros em uma consulta posterior. Qual aconteceu primeiro? A pergunta parece simples, mas admite várias interpretações. Podemos estar perguntando pela produção na fonte, pela recepção no sistema, pela admissão no log ou pela dependência entre os atos. Cada interpretação precisa de informação própria.

Relógios físicos ajudam a relacionar registros ao calendário. Entretanto, máquinas podem divergir, mensagens podem atrasar e fontes podem informar horários incorretos. Uma posição sequencial no log resolve a ordem de admissão naquele log. Ela não revela automaticamente a ordem de ocorrência no mundo nem transforma dois registros vizinhos em causa e efeito. Um relógio híbrido acrescenta monotonicidade e contexto temporal, mas também tem limites.

Este capítulo separa essas noções para que o leitor possa formular consultas precisas. A distinção é importante na operação, na investigação e na decisão do agente. Quando a equipe diz antes, precisa indicar antes em qual eixo. Quando diz causado por, precisa indicar qual relação foi registrada ou qual inferência está sendo feita. O armazenamento pode ajudar a preservar essas informações, sem fornecer uma cronologia universal por simples numeração.


## Lamport e a ordem que não depende de relógios perfeitos

Leslie Lamport é um cientista da computação conhecido por contribuições fundamentais aos sistemas distribuídos. Em seu artigo de 1978 sobre tempo e ordenação de eventos, formalizou uma relação que permite tratar precedência entre acontecimentos sem pressupor relógios físicos perfeitamente sincronizados. O trabalho tornou explícita a importância de distinguir ordem lógica e horário de parede. [Artigo de Lamport — Time, Clocks, and the Ordering of Events in a Distributed System](https://lamport.azurewebsites.net/pubs/time-clocks.pdf), acesso em 1 out. 2026.

No processo sintético, o agente recebe uma aprovação e então produz uma recomendação. Essa comunicação oferece uma relação de precedência. Dois serviços que produzem observações sem comunicação podem ter horários próximos sem que uma observação tenha causado a outra. Essa diferença é a razão para estudar relógios e dependências como contratos separados.

## LSN, HLC e a fronteira de cada número

**LSN** abrevia _Log Sequence Number_, ou número de sequência do log. Ele identifica uma posição conforme a convenção daquele log. **HLC** abrevia _Hybrid Logical Clock_, ou relógio lógico híbrido: combina uma componente associada ao tempo físico e uma componente lógica. Um **contador lógico** ajuda a ordenar acontecimentos quando os valores físicos não bastam. Um **relógio de parede** tenta representar data e hora do mundo externo e pode ser ajustado.

Esses números não são intercambiáveis. Um LSN pode informar qual entrada uma projeção já consumiu; um HLC pode participar de regras de ordenação; uma referência explícita pode indicar qual aprovação foi recebida pelo agente. Sempre declare o domínio do contador. LSN 20 de um serviço não é necessariamente posterior ao LSN 19 de outro, porque os dois números podem pertencer a sequências diferentes.

## Use o LSN para indicar posição no histórico

LSN é a sigla de _log sequence number_, ou número de sequência do log. Ele identifica posições no histórico conforme o contrato do armazenamento. No cenário didático, protocolo, aprovação e retificação podem ocupar posições sucessivas. A posição ajuda a definir uma fronteira de leitura. Uma projeção aplicada até determinado ponto deve informar quais registros já incorporou e quais ainda não incorporou.

Se a aprovação está numa posição menor que a retificação, sabemos que foi admitida antes naquele histórico. Não sabemos, somente por isso, se foi produzida antes na fonte. Também não sabemos se considerou a retificação por outro canal. Para avaliar essa dependência, precisamos de referências às entradas consumidas e contexto de execução. A posição responde a uma pergunta operacional específica.

Um LSN também precisa de escopo. Dois bancos independentes podem ter a posição cem. Uma posição só é interpretável junto à identidade do histórico. Se há partições ou replicação, o contrato precisa explicar como posições são atribuídas e confirmadas. Não podemos comparar números de logs diferentes e declarar qual evento precede globalmente o outro sem um protocolo adicional.

O exemplo seguinte descreve posições apenas para ensinar a diferença. Os números não são resultados de uma execução do HeraclitusDB.

```text
log-exemplo, LSN 20, ProtocoloRecebido
log-exemplo, LSN 21, AprovacaoRegistrada
log-exemplo, LSN 22, BeneficiarioRetificado
```

Essa sequência torna explícita a ordem de admissão. Para responder o que a autoridade enxergou, o evento da aprovação deve citar sua versão de entrada ou fronteira de leitura. Para responder qual beneficiário era válido no mundo, precisamos de validade e regras de domínio. Para responder se a retificação causou a recomendação do agente, precisamos da relação declarada e de sua interpretação.

## Trate o relógio de parede como informação com origem

Um relógio de parede fornece uma aproximação do tempo do calendário. Ele pode ser sincronizado e monitorado, mas continua sujeito a desvios e alterações. Uma máquina pode atrasar seu relógio após correção. Um sensor desconectado pode acumular eventos e entregá-los muito depois. Um cliente pode enviar um horário informado manualmente. Guardar esses valores sem origem cria uma falsa uniformidade.

No processo sintético, o documento pode conter uma data declarada pela pessoa responsável. O conector pode registrar seu próprio horário de recepção. O servidor pode registrar o horário híbrido de admissão. São três fontes. Compará-las ajuda a detectar anomalias, mas não autoriza escolher uma como verdade absoluta. A investigação precisa considerar precisão, confiança e semântica de cada campo.

Uma interface pode apresentar dois horários com rótulos claros. Produzido na fonte e registrado no sistema são nomes mais úteis do que dois campos chamados data. Se a origem do primeiro horário é desconhecida, a interface deve indicar isso. A transparência evita que um auditor interprete um valor declarado pelo cliente como medição independente do servidor.

Um desvio grande pode gerar alerta. Contudo, um alerta temporal não prova fraude. Pode resultar de configuração incorreta, relógio quebrado ou envio atrasado. O registro de anomalia deve preservar os valores observados e a política aplicada. A classificação da causa depende de outras evidências. O mesmo cuidado vale para diferenças de CRC e hash, que não demonstram intenção por si.

## Leia o HLC realmente implementado

O relógio lógico híbrido, HLC, combina referência física e progressão lógica. No código `heraclitus-core/src/hlc.rs`, o estado é um inteiro de sessenta e quatro bits. A parte física usa milissegundos deslocados dezesseis bits. Os bits inferiores acomodam um contador. O método `now` tenta produzir um valor maior que o anterior, mesmo quando o relógio físico fica parado ou recua, dentro dos limites de representação documentados.

Essa implementação não é o tipo com microssegundos e contador separado mostrado no manuscrito original. Ler o layout real evita erros de unidade em consultas e métricas. Subtrair dois HLCs brutos e interpretar o resultado como milissegundos estaria incorreto porque a parte lógica participa do número. O código de coleta de gerações extrai a parte física com deslocamento para comparar períodos de espera.

O trecho seguinte usa apenas a relação documentada entre valor e componente físico. É pseudocódigo de leitura para o exemplo, não uma nova implementação do relógio.

```text
millis_fisicos = hlc >> 16
contador_logico = hlc & 65535
```

O método `observe` incorpora um valor remoto pelo máximo. O comentário de implementação explica por que não limita deliberadamente a adoção por um teto de desvio. Um carimbo já persistido precisa ser respeitado para manter a ordenação usada por consultas temporais. O código expõe `skew_ms` para observação operacional. Portanto, não afirmaremos que o HLC rejeita automaticamente qualquer desvio superior a quinhentos milissegundos.

Essa escolha tem consequência. Um valor muito adiantado pode deixar o relógio lógico à frente da parede. A operação precisa monitorar a situação e aplicar políticas apropriadas na fronteira de confiança. O comentário assume um modelo de falhas não bizantino para a replicação mencionada. Um participante malicioso que manipula carimbos está fora dessa premissa. O HLC não constitui, sozinho, um serviço de tempo confiável contra qualquer adversário.

## Relacione ordem, dependência e validade

A figura mostra os eixos que devem permanecer separados. A posição do log organiza admissão. O HLC oferece um carimbo monotônico conforme o mecanismo. Os pais registram dependências declaradas. A validade descreve o intervalo atribuído ao acontecimento no domínio.

![LSN, HLC, pais e validade respondem a perguntas diferentes sobre a aprovação e a retificação do processo. {w=90%}](imagens/cap05-fluxo.png)

Ao ler a figura, evite montar uma hierarquia na qual um campo anula todos os demais. Uma retificação tardia pode ter LSN posterior e validade anterior. Uma recomendação pode citar tanto a aprovação quanto a retificação como entradas. Dois eventos com LSNs próximos podem ser independentes. O modelo é mais expressivo justamente porque permite registrar essas diferenças.

Para o agente, a fronteira de leitura é particularmente útil. Ele pode declarar que consultou uma projeção aplicada até a posição vinte e dois. Se a aprovação está na vinte e um e a retificação na vinte e dois, ambas estavam disponíveis naquela fronteira. Isso ainda não prova que o agente efetivamente as leu. Referências às entradas selecionadas completam o contexto. Disponibilidade e consumo são propriedades distintas.

Uma consulta histórica também deve declarar seu limite. Se pede situação conhecida até a posição vinte e um, não deve incluir a retificação vinte e dois. Se pede situação válida em um dia passado com conhecimento atual, pode incorporá-la conforme sua validade. O nome da consulta deve comunicar a diferença. A palavra temporal, sem um contrato mais preciso, deixa espaço para interpretações incompatíveis.

## Defina convenções para cortes e retomadas

Uma posição de sequência pode ser usada como último registro aplicado ou próximo registro a aplicar. Ambas as convenções são comuns, mas misturá-las duplica ou omite registros. Neste livro, exemplos de laboratório que usam um corte exclusivo `n` consideram eventos com `lsn < n`. Uma marca que representa último aplicado precisa ter outro nome ou uma conversão explícita. O código real de cada API continua sendo autoridade para sua semântica.

Essa diferença aparece na retomada de projeções. Se o ponto salvo é próximo a aplicar e vale vinte e dois, a retomada inclui o registro vinte e dois. Se o ponto salvo é último aplicado e vale vinte e dois, a retomada começa depois dele. O checkpoint deve registrar qual convenção usa. Testes de fronteira com histórico curto são mais úteis do que uma documentação vaga que diz continuar de onde parou.

O checkpoint e o estado da projeção também precisam de coordenação. Salvar a posição antes do estado pode fazer a retomada pular uma atualização. Salvar o estado antes da posição pode repetir uma atualização. Uma projeção idempotente pode suportar repetição, mas não deve depender disso sem contrato. A operação precisa escolher uma fronteira consistente ou um mecanismo de recuperação verificável.

Para `P-2026-001`, repetir um evento que apenas define o beneficiário talvez pareça inofensivo. Repetir um incremento de contador ou uma publicação externa pode não ser. Portanto, a convenção de corte não é um detalhe de documentação. Ela participa da correção do sistema. O capítulo de projeções desenvolverá as diferenças entre aplicar um evento e executar um efeito.

## Caso de falha por horário adiantado

Uma fonte envia a retificação com carimbo muito à frente do calendário. O registro é admitido sob uma configuração que incorpora o valor. O HLC local avança e os eventos seguintes recebem carimbos igualmente adiantados. Uma consulta por horário apresenta o processo numa região futura. O histórico por LSN continua organizado, mas a interpretação temporal exige investigação.

Uma reação incorreta seria reduzir silenciosamente os carimbos já persistidos para aproximá-los da parede. Isso mudaria identidades ou semânticas históricas e poderia quebrar premissas de ordenação. Outra reação incorreta seria afirmar que o maior carimbo demonstra que a retificação ocorreu naquele instante real. O carimbo mostra o estado do mecanismo de relógio, não uma testemunha independente do mundo.

O tratamento deve preservar os valores, registrar a anomalia, examinar a origem e revisar a política de admissão. A métrica de desvio ajuda a detectar o caso. Uma aplicação pode impedir ações sensíveis enquanto a condição estiver sob análise. Essas são políticas de operação propostas, não comportamentos automáticos afirmados para todos os caminhos do servidor.

Há também um limite numérico. Um contador finito pode transbordar para a componente física, e a saturação máxima exige tratamento. O código comenta essas fronteiras. Na prática, o leitor deve compreender que monotonicidade depende da representação e do regime de operação. Expressões como ordem eterna ou absolutamente impossível de violar escondem essas condições e não ajudam a projetar sistemas robustos.

## Exercício de interpretação de uma sequência

O protocolo tem LSN quarenta. A aprovação tem quarenta e um. A retificação tem quarenta e dois e afirma validade desde antes da aprovação. A recomendação do agente tem quarenta e três e referencia a aprovação e a retificação. Outro log independente possui uma observação com LSN dois. Determine quais ordens e relações podem ser afirmadas sem informação adicional.

**Resposta comentada.** No primeiro histórico, a ordem de admissão é protocolo, aprovação, retificação e recomendação. A recomendação declara dependência das duas entradas citadas. A validade da retificação diz algo sobre o domínio e precisa ser interpretada conforme sua fonte e regra. O LSN dois do outro log não pode ser comparado diretamente aos números do primeiro. Nenhuma dessas posições, isoladamente, prova ordem global de ocorrência ou causa física.

Para avaliar se a aprovação considerou a retificação, precisamos das entradas efetivamente lidas, não apenas da validade retroativa. Para avaliar a recomendação, os pais fornecem uma trilha declarada, mas a confiança na completude depende da integração. O exercício ensina a formular conclusões proporcionais à evidência. Uma análise que reconhece o que falta é mais útil do que uma cronologia artificialmente certa.

## Referências e unidades adotadas

Consulta local de 1 de outubro de 2026 ao commit `e354a99c0651438981722600ddb5a0801a5c530d`. O layout, os métodos e o comentário sobre desvio estão em [crates/heraclitus-core/src/hlc.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-core/src/hlc.rs). O uso de LSN e HLC no registro RAW aparece em [crates/heraclitus-log/src/v6/raw.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/src/v6/raw.rs).

Os campos de validade e pais pertencem a [crates/heraclitus-core/src/event.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-core/src/event.rs). O deslocamento para comparar períodos está em [crates/heraclitus-log/src/v6/gc.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/src/v6/gc.rs). Não simulamos relógios nem replicação durante a revisão. Os exemplos numéricos são didáticos e não alegam causalidade global ou tempo certificado.
