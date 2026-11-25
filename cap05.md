# Ordene registros sem inventar causalidade global

> “Um homem com um relógio sabe que horas são. Um homem com dois relógios nunca tem certeza.”
>
> — Lei de Segal, ditado popularizado no século XX

> “Percebi uma verdade muito simples: não era só eu que estava preocupado. Meu adversário também estava.”
>
> — Mikhail Tal

O relógio da parede marcava dez horas. O notebook de Fred motinha estava alguns minutos adiantado; o telefone de Gotardo já tinha recebido a retificação, mas o servidor ainda não. No quadro, a aprovação de `P-2026-001` aparecia antes dela. Velho Satanico perguntou qual dos quatro queria ser o dono do tempo. Ninguém se candidatou.

A aprovação chegou primeiro ao servidor, embora a fonte declarasse que a retificação fora produzida antes. “Qual aconteceu primeiro?” agora precisava de complemento: produzido na fonte, recebido pelo conector, admitido no log ou usado como entrada de outro ato? Sem esse complemento, todos poderiam responder certo e discordar a tarde inteira.

Esmyke mantém os relógios na conversa, mas tira deles a tarefa de resolver tudo. Máquinas divergem, mensagens atrasam e fontes podem fornecer horários errados. Uma posição no log ordena a admissão naquele histórico. Não revela sozinha a ocorrência no mundo nem transforma vizinhos em causa e efeito. Um relógio híbrido acrescenta monotonicidade e contexto temporal sob seu contrato. Ainda assim, nenhum contador recebe onisciência por ser um inteiro grande.

Este capítulo separa essas noções para que o leitor possa formular consultas precisas. A distinção é importante na operação, na investigação e na decisão do agente. Quando a equipe diz antes, precisa indicar antes em qual eixo. Quando diz causado por, precisa indicar qual relação foi registrada ou qual inferência está sendo feita. O armazenamento pode ajudar a preservar essas informações, sem fornecer uma cronologia universal por simples numeração.


## Lamport e a ordem que não depende de relógios perfeitos

Leslie Lamport é um cientista da computação conhecido por contribuições fundamentais aos sistemas distribuídos. Em seu artigo de 1978 sobre tempo e ordenação de eventos, formalizou uma relação que permite tratar precedência entre acontecimentos sem pressupor relógios físicos perfeitamente sincronizados. O trabalho tornou explícita a importância de distinguir ordem lógica e horário de parede. [Artigo de Lamport — Time, Clocks, and the Ordering of Events in a Distributed System](https://lamport.azurewebsites.net/pubs/time-clocks.pdf), acesso em 1 out. 2026.

O agente recebe a aprovação e depois produz uma recomendação. Essa comunicação fornece uma relação de precedência. Já o notebook de Fred motinha e o telefone de Gotardo podem mostrar horários próximos sem que um tenha causado o outro. A contribuição de Lamport ajuda a separar essas situações. Gotardo resume a pergunta útil: quem recebeu o quê antes de fazer o quê? É mais trabalho do que ordenar uma coluna, e costuma produzir uma explicação melhor.

## LSN, HLC e a fronteira de cada número

**LSN** abrevia _Log Sequence Number_, ou número de sequência do log. Ele identifica uma posição conforme a convenção daquele log. **HLC** abrevia _Hybrid Logical Clock_, ou relógio lógico híbrido: combina uma componente associada ao tempo físico e uma componente lógica. Um **contador lógico** ajuda a ordenar acontecimentos quando os valores físicos não bastam. Um **relógio de parede** tenta representar data e hora do mundo externo e pode ser ajustado.

Esses números não são intercambiáveis. Um LSN pode informar qual entrada uma projeção já consumiu; um HLC pode participar de regras de ordenação; uma referência explícita pode indicar qual aprovação foi recebida pelo agente. Sempre declare o domínio do contador. LSN 20 de um serviço não é necessariamente posterior ao LSN 19 de outro, porque os dois números podem pertencer a sequências diferentes.

## Use o LSN para indicar posição no histórico

LSN é a sigla de _log sequence number_, ou número de sequência do log. Ele identifica posições no histórico conforme o contrato do armazenamento. No cenário didático, protocolo, aprovação e retificação podem ocupar posições sucessivas. A posição ajuda a definir uma fronteira de leitura. Uma projeção aplicada até determinado ponto deve informar quais registros já incorporou e quais ainda não incorporou.

Se a aprovação está numa posição menor que a retificação, sabemos que foi admitida antes naquele histórico. Não sabemos, somente por isso, se foi produzida antes na fonte. Também não sabemos se considerou a retificação por outro canal. Para avaliar essa dependência, precisamos de referências às entradas consumidas e contexto de execução. A posição responde a uma pergunta operacional específica.

Velho Satanico anota “100” numa folha, Fred motinha faz o mesmo e os dois reivindicam o centésimo lugar. O empate desaparece quando identificamos as filas: são logs diferentes. Um LSN precisa vir acompanhado da identidade do histórico. Com partições ou replicação, o contrato também deve explicar atribuição e confirmação de posições. Comparar números de sequências independentes não cria uma ordem global; cria apenas uma planilha muito segura de sua própria interpretação.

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

Gotardo sugere dois rótulos na tela: **produzido na fonte** e **registrado no sistema**. São mais esclarecedores do que duas colunas chamadas “data”. Se a origem do primeiro horário é desconhecida, isso também deve aparecer. Kleber Giordani precisa distinguir a declaração do cliente de uma medição feita pelo servidor. O rótulo não muda o passado, mas pode evitar uma conclusão errada sobre ele.

Um desvio grande pode gerar alerta. Contudo, um alerta temporal não prova fraude. Pode resultar de configuração incorreta, relógio quebrado ou envio atrasado. O registro de anomalia deve preservar os valores observados e a política aplicada. A classificação da causa depende de outras evidências. O mesmo cuidado vale para diferenças de CRC e hash, que não demonstram intenção por si.

## Leia o HLC realmente implementado

O relógio lógico híbrido, HLC, combina referência física e progressão lógica. No código `heraclitus-core/src/hlc.rs`, o estado é um inteiro de sessenta e quatro bits. A parte física usa milissegundos deslocados dezesseis bits. Os bits inferiores acomodam um contador. O método `now` tenta produzir um valor maior que o anterior, mesmo quando o relógio físico fica parado ou recua, dentro dos limites de representação documentados.

Fred motinha encontra um desenho antigo com microssegundos e contador separado; Esmyke o põe ao lado do código e mostra a incompatibilidade. O layout real evita um erro de unidade. Subtrair HLCs brutos e chamar o resultado de milissegundos ignora os bits lógicos no número. Para comparar períodos de espera, a coleta de gerações extrai a parte física por deslocamento. Aqui, olhar os bits antes de abrir a calculadora é uma forma bastante econômica de precisão.

O trecho seguinte usa apenas a relação documentada entre valor e componente físico. É pseudocódigo de leitura para o exemplo, não uma nova implementação do relógio.

```text
millis_fisicos = hlc >> 16
contador_logico = hlc & 65535
```

O método `observe` incorpora um valor remoto pelo máximo. O comentário de implementação explica por que não limita deliberadamente a adoção por um teto de desvio. Um carimbo já persistido precisa ser respeitado para manter a ordenação usada por consultas temporais. O código expõe `skew_ms` para observação operacional. Portanto, não afirmaremos que o HLC rejeita automaticamente qualquer desvio superior a quinhentos milissegundos.

A escolha tem uma consequência que Kleber Giordani quer deixar visível: um carimbo remoto muito adiantado pode empurrar o relógio lógico para a frente da parede. A operação precisa monitorar o desvio e decidir políticas na fronteira de confiança. O comentário assume um modelo não bizantino para a replicação mencionada — isto é, não cobre um participante malicioso manipulando carimbos como se fosse apenas uma falha comum. O HLC organiza tempo sob premissas; não é um serviço universal de hora confiável.

Duas correções recentes mostram que essas premissas são levadas a sério. O `now` deixou de somar um ao valor máximo de sessenta e quatro bits: agora satura, porque voltar a zero quebraria a ordenação da qual depende a busca por `AS OF TIMESTAMP`. E, desde outubro, o consenso carimba o `ts_hlc` no momento de aplicar cada entrada, igual em todos os nós, com a regra `max(carimbo anterior + 1, relógio da entrada)`. Antes, cada réplica podia carimbar a mesma entrada com seu próprio relógio. Fred motinha perguntou se isso não era só um detalhe. Kleber Giordani respondeu que três réplicas com três horários para o mesmo fato não são um detalhe; são três depoimentos.

## Relacione ordem, dependência e validade

A figura mostra os eixos que devem permanecer separados. A posição do log organiza admissão. O HLC oferece um carimbo monotônico conforme o mecanismo. Os pais registram dependências declaradas. A validade descreve o intervalo atribuído ao acontecimento no domínio.

![LSN, HLC, pais e validade respondem a perguntas diferentes sobre a aprovação e a retificação do processo. {w=90%}](imagens/cap05-fluxo.png)

Gotardo usa a figura para desfazer uma falsa disputa. LSN, HLC, pais e validade não precisam eleger um vencedor. Uma retificação pode chegar depois e declarar validade anterior. Uma recomendação pode usar aprovação e retificação. Dois LSNs vizinhos podem ser independentes. Os campos são úteis porque preservam essas diferenças, não porque permitem que um número apague o significado dos demais.

O agente informa que consultou uma projeção aplicada até a posição vinte e dois. A aprovação está na vinte e um, e a retificação na vinte e dois. “Então leu as duas”, conclui Fred motinha. Kleber Giordani aponta a estante cheia de pastas: estarem disponíveis não significa terem sido lidas. A fronteira informa disponibilidade; referências às entradas selecionadas informam consumo. Precisamos de ambas para explicar a recomendação.

Fred motinha propõe dois nomes de consulta para evitar outra tarde discutindo “antes”. **Conhecido até a posição vinte e um** exclui a retificação vinte e dois. **Válido naquele dia com conhecimento atual** pode incorporá-la conforme a validade declarada e a regra. O nome comunica o recorte que será calculado. A palavra “temporal”, sozinha, permite que duas pessoas façam perguntas distintas esperando a mesma resposta.

## Defina convenções para cortes e retomadas

Uma posição de sequência pode ser usada como último registro aplicado ou próximo registro a aplicar. Ambas as convenções são comuns, mas misturá-las duplica ou omite registros. Neste livro, exemplos de laboratório que usam um corte exclusivo `n` consideram eventos com `lsn < n`. Uma marca que representa último aplicado precisa ter outro nome ou uma conversão explícita. O código real de cada API continua sendo autoridade para sua semântica.

Esmyke deixa um bilhete para a retomada: `22`. Velho Satanico devolve o bilhete perguntando se vinte e dois é o próximo a aplicar ou o último aplicado. No primeiro caso, a retomada inclui o registro vinte e dois; no segundo, começa depois dele. Um **checkpoint**, marco de progresso, precisa conservar a convenção. Um histórico curto com essa fronteira explícita ensina mais do que “continuar de onde parou”, frase especialmente popular quando ninguém sabe exatamente onde parou.

O checkpoint e o estado da projeção também precisam de coordenação. Salvar a posição antes do estado pode fazer a retomada pular uma atualização. Salvar o estado antes da posição pode repetir uma atualização. Uma projeção idempotente pode suportar repetição, mas não deve depender disso sem contrato. A operação precisa escolher uma fronteira consistente ou um mecanismo de recuperação verificável.

Para `P-2026-001`, repetir um evento que apenas define o beneficiário talvez pareça inofensivo. Repetir um incremento de contador ou uma publicação externa pode não ser. Portanto, a convenção de corte não é um detalhe de documentação. Ela participa da correção do sistema. O capítulo de projeções desenvolverá as diferenças entre aplicar um evento e executar um efeito.

## Caso de falha por horário adiantado

No incidente fictício, a retificação chega com um carimbo muito à frente do calendário. A configuração admite o valor, o HLC local avança e os eventos seguintes também aparecem no futuro. Fred motinha sugere conferir se a equipe ganhou prazo. Gotardo explica que o protocolo continua vencendo no calendário normal. O histórico por LSN segue ordenado; o eixo temporal exige investigação. O carimbo registra o estado do mecanismo, não uma viagem da retificação pelo tempo.

A tentação é ajustar silenciosamente os carimbos persistidos para o horário da parede. Esmyke descarta o atalho: a mudança pode afetar identidades ou semânticas históricas e romper premissas de ordenação. Também não vale tratar o maior carimbo como testemunho independente de ocorrência real. Preservamos os valores e examinamos origem, anomalia e política de admissão. Consertar a exibição não deve reescrever a evidência do desvio.

O tratamento deve preservar os valores, registrar a anomalia, examinar a origem e revisar a política de admissão. A métrica de desvio ajuda a detectar o caso. Uma aplicação pode impedir ações sensíveis enquanto a condição estiver sob análise. Essas são políticas de operação propostas, não comportamentos automáticos afirmados para todos os caminhos do servidor.

Há também um limite numérico. Um contador finito pode transbordar para a componente física, e a saturação máxima exige tratamento. O código comenta essas fronteiras. Na prática, o leitor deve compreender que monotonicidade depende da representação e do regime de operação. Expressões como ordem eterna ou absolutamente impossível de violar escondem essas condições e não ajudam a projetar sistemas robustos.

## Exercício de interpretação de uma sequência

Kleber Giordani escreve uma fila para o exercício: protocolo no LSN quarenta, aprovação no quarenta e um, retificação no quarenta e dois com validade declarada anterior à aprovação, recomendação no quarenta e três referenciando aprovação e retificação. Em outra folha há uma observação com LSN dois de um log independente. Fred motinha tenta juntar as folhas pela ordem dos números. Antes que ele cole, diga quais ordens e relações podemos afirmar sem informação adicional.

**Resposta comentada.** No primeiro histórico, a ordem de admissão é protocolo, aprovação, retificação e recomendação. A recomendação declara dependência das duas entradas citadas. A validade da retificação diz algo sobre o domínio e precisa ser interpretada conforme sua fonte e regra. O LSN dois do outro log não pode ser comparado diretamente aos números do primeiro. Nenhuma dessas posições, isoladamente, prova ordem global de ocorrência ou causa física.

Para avaliar se a aprovação considerou a retificação, precisamos das entradas efetivamente lidas, não apenas da validade retroativa. Para avaliar a recomendação, os pais fornecem uma trilha declarada, mas a confiança na completude depende da integração. O exercício ensina a formular conclusões proporcionais à evidência. Uma análise que reconhece o que falta é mais útil do que uma cronologia artificialmente certa.

> **Lance de Kleber.** O relógio de xadrez tem dois mostradores, e nenhum deles marca a hora do mundo: cada um mede apenas o tempo de um jogador. A ordem da partida não vem dos relógios; vem do número do lance na planilha. O lance 23 das brancas vem depois do lance 22 das pretas, esteja o relógio adiantado, atrasado ou parado por falta de pilha. Nem Bobby Fischer, que patenteou um relógio com acréscimo de tempo a cada lance, tentou sincronizar os jogadores com o horário oficial. — Então o número do lance é o LSN? — perguntou Fred motinha. — Do tabuleiro, sim — respondeu Kleber. — Do mundo, não. O mundo tem outros tabuleiros.

## Referências e unidades adotadas

Releitura de 25 de novembro de 2026 da release v3.0.6, commit `51aa95e4b30cbc383c720666ae51934a89b598b9`. O carimbo determinístico no apply está em `crates/heraclitus-raft/src/consensus.rs`. O layout, os métodos e o comentário sobre desvio estão em [crates/heraclitus-core/src/hlc.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-core/src/hlc.rs). O uso de LSN e HLC no registro RAW aparece em [crates/heraclitus-log/src/v6/raw.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-log/src/v6/raw.rs).

Os campos de validade e pais pertencem a [crates/heraclitus-core/src/event.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-core/src/event.rs). O deslocamento para comparar períodos está em [crates/heraclitus-log/src/v6/gc.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-log/src/v6/gc.rs). Não simulamos relógios nem replicação durante a revisão. Os exemplos numéricos são didáticos e não alegam causalidade global ou tempo certificado.
