# Recupere falhas sem destruir a evidência

> “Tudo falha, o tempo todo.”
>
> — Frase atribuída a Werner Vogels

> “Ninguém jamais venceu uma partida abandonando.”
>
> — Savielly Tartakower

A equipe faz um exercício de mesa. Esmyke anuncia: a retificação de `P-2026-001` estava sendo gravada quando o processo do servidor terminou abruptamente. Fred motinha, que finalmente distinguia a pasta do índice, oferece-se para “limpar a pontinha”. Velho Satanico pede primeiro que ele diga qual pontinha.

No segmento ativo há um cabeçalho completo e só parte do conteúdo final. Num segundo cartão do exercício, um bit mudou no meio de um arquivo antigo. Os dois casos podem falhar na verificação. Não podem receber automaticamente a mesma tesoura: uma cauda incompleta é diferente de um histórico selado corrompido.

Gotardo quer o serviço de volta, mas quer sua aprovação de volta também. Abrir o servidor não basta se a recuperação apagar registros e produzir uma história aparentemente limpa. Precisamos preservar o que foi confirmado sob o contrato, identificar o incompleto e explicar a relação entre o estado recuperado e os dados anteriores. Kleber Giordani acrescenta que recalcular uma raiz depois de eliminar o problema pode fazer desaparecer também a evidência do problema.

Este capítulo usa o código real de recuperação e testes de regressão como fontes. Não apresenta uma campanha de mil interrupções como resultado executado durante a revisão. Também distingue término do processo, reinício do sistema operacional e perda de energia. Esses ensaios alcançam camadas diferentes. Nenhum deles deve ser descrito como equivalente a todos os demais.


## Jim Gray e a pergunta sobre falhas

Jim Gray foi um cientista da computação cuja pesquisa teve grande influência em transações e bancos de dados. Recebeu o Prêmio Turing de 1998 por contribuições ligadas a processamento transacional e sua implementação. Seu trabalho ajuda a compreender por que concorrência, confirmação e recuperação devem ser examinadas em conjunto: um resultado útil precisa continuar explicável quando a execução é interrompida. [Referência biográfica — ACM](https://amturing.acm.org/award_winners/gray_3649936.cfm), acesso em 1 out. 2026.

A aprovação atravessar uma variável em memória é uma etapa da viagem, não seu destino durável. Velho Satanico pergunta quando veio a confirmação e contra qual falha ela oferece proteção. Reiniciar um processo e perder uma máquina são experimentos diferentes. O valor dessa tradição de pesquisa é transformar “confia, foi salvo” em contratos que uma equipe consegue examinar.

## Buffer, flush, sincronização e recuperação

Um **buffer** é uma área temporária usada para reunir ou transportar dados. _Flush_ significa descarregar dados de uma camada de armazenamento temporário para outra; é necessário dizer qual camada. Uma operação de **sincronização** solicita garantias adicionais conforme o sistema operacional e o dispositivo. **Recuperação** é o procedimento que identifica uma parte utilizável do histórico e retoma a execução após uma falha.

Um **prefixo válido** é uma sequência inicial que satisfaz as regras do formato. A última entrada pode estar incompleta mesmo quando as anteriores são legíveis. O recuperador precisa distinguir entrada íntegra, cauda incompleta e corrupção interna. Repetir a gravação ou remover bytes sem essa distinção pode destruir justamente o material necessário para explicar a falha.

## Comece pela fronteira de durabilidade

Uma escrita percorre buffers da aplicação, chamadas de sistema, caches e dispositivo. O processo pode receber confirmação de uma chamada antes de o dispositivo tornar os dados persistentes sob o contrato esperado. A sincronização de arquivo tenta estabelecer uma fronteira mais forte. A eficácia concreta depende de sistema operacional, dispositivo, controladora e configuração. Replicação acrescenta outras fronteiras de reconhecimento.

Antes de falar em campanha de falhas, Esmyke quer uma lista: quais operações receberam sucesso, quais arquivos foram sincronizados, qual confirmação incluía réplica? Se ninguém registrou o que foi prometido antes da interrupção, abrir o arquivo depois só comprova que ele abre. Não comprova que todos os registros reconhecidos sobreviveram. A expectativa vem antes do resultado; caso contrário, o teste pode acabar aprovando qualquer coisa que tenha sobrado.

Gotardo não recebeu o recibo da retificação antes da conexão cair. Depois do reinício, o registro pode estar presente ou ausente conforme a fronteira atingida e o contrato. Do lado dela, o resultado era desconhecido. A retomada consulta a identidade da operação ou repete sob idempotência. Clicar novamente sem essa disciplina pode duplicar a ação; presumir que aconteceu pode deixar uma ação por fazer. A incerteza precisa de um estado próprio, não de um palpite corajoso.

Fred motinha faz uma distinção que ajuda o plano: um registro completo no arquivo pode não ter sido reconhecido ao cliente antes da interrupção. Conforme o contrato, encontrá-lo na recuperação pode ser válido. Portanto, o teste compara os invariantes definidos e o que foi confirmado; não exige coincidência artificial entre o último pedido enviado e o último persistido. Também não chama de perda uma operação cujo resultado era desconhecido sem investigar essa fronteira.

## Distinga tipos de interrupção

Terminar o processo à força interrompe a execução da aplicação, mas mantém o sistema operacional e seus caches. O sistema pode continuar escrevendo dados pendentes depois que o processo morreu. Esse teste é útil para encontrar estados incompletos e falta de coordenação. Não reproduz integralmente uma queda de energia do dispositivo.

Um reinício abrupto do sistema operacional alcança outra camada. Uma interrupção de alimentação pode atingir caches e mecanismos do hardware. Uma controladora com proteção de energia pode preservar dados que outra perderia. Um ambiente virtualizado pode introduzir novas fronteiras. A campanha deve descrever qual camada interrompeu e quais premissas permanecem verdadeiras.

Esmyke propõe pontos de interrupção para um ensaio futuro: depois do cabeçalho, antes da sincronização, depois do temporário, antes do manifesto. Essa **injeção determinística** permite reproduzir estados específicos do código. Fred motinha já quer chamar o plano de “teste contra qualquer desastre”. Velho Satanico devolve o nome ao tamanho do experimento: ele modela aquelas interrupções. Não representa, automaticamente, toda falha física possível.

O exemplo seguinte é uma matriz didática de ensaios, não um relatório de execução.

```text
ensaio A  processo encerrado antes do sync
ensaio B  interrupcao depois do arquivo temporario
ensaio C  interrupcao antes do manifesto publicado
ensaio D  bit alterado em segmento selado
```

Kleber Giordani lê a matriz sem somar as linhas num placar de luzes verdes. O primeiro caso examina cauda e operações reconhecidas. O segundo e o terceiro examinam gerações e publicação. O quarto examina como preservar evidência diante de corrupção histórica. Uma contagem única de reinícios bem-sucedidos esconderia exatamente a diferença que queremos verificar. O objetivo do exercício é que cada falha tenha uma expectativa antes de a equipe ver o resultado.

## Reconheça a cauda do segmento ativo

No HRKL v6, `repair_active_tail` opera sobre a recuperação de cauda RAW. O código verifica primeiro se há informações de fechamento que indiquem segmento selado. Essa checagem antecede a varredura de registros porque uma corrupção no meio pode impedir que a varredura chegue ao fechamento. Se o arquivo já está selado, tratá-lo como cauda ativa seria perigoso.

Quando a condição é legítima para reparo, a varredura identifica o ponto incompleto e a função pode ajustar o tamanho do arquivo, seguido de sincronização. O procedimento preserva o prefixo aceito sob suas regras. Não tenta inventar os bytes faltantes. Contudo, ele não deve ser resumido como qualquer CRC inválido autoriza truncamento. Estado do arquivo, fechamento e catálogo participam da decisão.

A figura coloca a distinção de estado no início do diagnóstico. Uma cauda ativa e uma corrupção em histórico publicado seguem caminhos diferentes.

![A recuperação distingue segmento ativo incompleto de segmento selado corrompido para preservar o histórico e a evidência. {w=90%}](imagens/cap08-fluxo.png)

Velho Satanico se recusa a chamar de fracasso um serviço que para diante de história selada corrompida e preserva os bytes. Um arquivo que abre depois de cortar tudo até “ficar bom” pode ser bem pior para a investigação. A resposta operacional pode usar uma cópia verificada ou restaurar uma geração válida conforme procedimento. Disponibilidade precisa de recuperação; continuidade inventada não substitui a aprovação perdida de Gotardo.

Também há casos ambíguos. Um fechamento completo com identificação esperada, mas checksum inválido, pode resultar de corrupção. A decisão segura examinada no código evita tratá-lo simplesmente como uma cauda ativa. Essa cautela mostra que recuperação não é apenas encontrar o último registro que parece válido. É interpretar o estado de publicação e preservar o que não pode ser classificado com segurança.

A auditoria de 16 de outubro de 2026 transformou essa cautela em regras escritas. Um registro completo com CRC inválido é corrupção e não autoriza alterar um byte. Um comprimento que ultrapassa o fim do arquivo só permite cortar quando a ressincronização não encontra, depois do rasgo, registros íntegros com os LSNs esperados. E há o veto do footer: se, depois do registro rasgado, um footer íntegro fecha o arquivo e declara o LSN que aquele registro deveria ter, existe história confirmada além do rasgo, provavelmente um segmento que caiu entre o selamento e a renomeação. Nesse caso o arranque recusa e informa o offset. O documento de correções registra a decisão do responsável pelo projeto com uma franqueza rara: perder em silêncio um registro confirmado é prioridade zero; recusar o arranque sem perder nada é prioridade dois. Velho Satanico mandou imprimir a frase e colar ao lado da caneca de Torvalds. Fred motinha perguntou se a recusa não incomodaria o usuário. Incomoda, respondeu Kleber Giordani, e é por isso que funciona.

Outra regra nova vale para o caminho de escrita. Se a sincronização de um append falha, o motor fica envenenado e recusa novas escritas até reiniciar, porque, depois de um fsync falhado, ninguém sabe o que a cache de páginas realmente levou ao disco. Continuar aceitando escritas arriscaria o mesmo LSN em dois segmentos e um arranque que se recusa a abrir. É um serviço que prefere parar a fingir.

## Leia testes como evidência de intenção verificável

O teste `bitrot_nao_trunca.rs` documenta uma regressão importante. Uma versão de comportamento reparava segmentos antigos como se fossem ativos, cortava o arquivo no ponto de corrupção e podia recalcular uma raiz sobre os registros sobreviventes. O teste cria vários segmentos, altera um bit em um selado e espera que a abertura seja recusada sem redução do tamanho do arquivo.

O teste é uma fonte concreta, e Esmyke insiste no tamanho correto da conclusão. Ele descreve o comportamento esperado e o caso coberto; não demonstra que toda corrupção, em qualquer configuração, será inofensiva. Sua presença no repositório também não significa que executamos a suíte nesta revisão. Ler um teste, executá-lo e generalizar seu resultado são passos diferentes, cada um com a evidência correspondente.

As sondas da auditoria de outubro viraram regressões num arquivo próprio do v6, `hrkl_v6_bitrot_nao_trunca.rs`, que separa o cenário de reabertura do cenário de leitura da cauda para que uma asserção não impeça a outra de rodar. O arquivo legado contém um caso para manter recuperação de cauda ativa. A dupla cobertura é didática. Corrigir o tratamento de segmento selado não deveria quebrar o caso legítimo de interrupção no ativo. O contraste entre as expectativas mostra o requisito com mais precisão do que um slogan de recuperação automática para qualquer falha.

O repositório também possui testes de falha HRKL v6 e exemplos de escritores para injeção. Eles são fontes para organizar uma campanha. Para relatar resultados, seria preciso registrar comando, versão, ambiente, sementes, carga e saídas. Sem isso, números de mil mortes, zero corrupção e dezenas de milissegundos permanecem alegações não verificadas e não serão reproduzidos como fatos.

## Preserve o diagnóstico antes do reparo

Diante de um segmento selado corrompido, Kleber Giordani pergunta onde ficou a cópia de diagnóstico. A equipe deve proteger o arquivo de alterações acidentais, conservar sua representação sob procedimento controlado, calcular identidades e registrar localização, mensagens de erro e estado do catálogo. Esse material permitirá comparar o arquivo problemático com cópias ou referências anteriores. O procedimento concreto depende do ambiente e do risco.

Uma restauração deve registrar qual geração foi usada e quais registros ficaram indisponíveis. A recuperação merece seu próprio histórico operacional. Sem ele, a consulta futura pode parecer contínua onde houve interrupção, perda ou troca de representação. Proteger o passado inclui contar o que aconteceu durante a tentativa de recuperá-lo.

Para `P-2026-001`, a investigação deve conferir se protocolo, retificação, aprovação e decisão permanecem acessíveis sob suas identidades. Pode encontrar a retificação no segmento ativo reparado. Pode encontrar a aprovação num segmento selado que requer cópia verificada. Pode encontrar a projeção incompleta e reconstruí-la. Cada resultado aponta para um componente diferente e deve ser descrito separadamente.

Uma falha de integridade não informa automaticamente a intenção do causador. Bit alterado pode resultar de mídia, software ou ação deliberada. CRC divergente não demonstra falha física; hash divergente não demonstra fraude. O relatório deve registrar a divergência e as condições observadas, deixando a atribuição de causa para uma análise que reúna evidências suficientes.

## Reabra o serviço com critérios explícitos

Recuperar o log não garante que todos os índices estejam prontos. Uma projeção pode precisar reaplicar eventos. Outra pode abrir de um checkpoint anterior. O serviço deve definir quais consultas podem funcionar enquanto a reconstrução ocorre. Uma tela atual que mostra dados atrasados sem indicação pode induzir o agente a agir com informações incompletas.

Gotardo pede que a luz verde seja menos tímida com os detalhes. O log abriu e foi verificado para qual recorte? Até onde a projeção foi aplicada? A escrita está disponível sob qual política? A busca vetorial ainda reconstrói? Esses estados permitem decidir o que já pode funcionar. Uma consulta que tolera atraso não tem o mesmo requisito de uma decisão sensível do agente.

A recuperação também deve verificar continuidade e referências. Se falta uma faixa do histórico, não podemos simplesmente reiniciar a projeção do ponto seguinte e afirmar reconstrução completa. Se um evento pai está numa faixa ausente, a relação fica limitada. Uma cópia de segurança pode preencher a lacuna, mas precisa ser verificada e publicada conforme o contrato. O problema de disponibilidade atravessa todas as camadas.

Fred motinha cronometra a abertura do processo e anuncia recuperação completa. Kleber Giordani ainda espera o índice. Podemos medir abertura de catálogo, leitura de fechamento, recuperação do ativo ou reconstrução integral; são tarefas distintas. Cinquenta milissegundos para uma delas não medem as outras. Um benchmark — ensaio de desempenho — só se torna comparável depois de dizer precisamente o trabalho cuja duração foi medida.

## Caso de falha no reparo de um segmento antigo

No cenário de falha, o operador imaginado por Esmyke encontra erro no segmento da aprovação. Corta o arquivo antes do registro problemático e recalcula metadados. O processo volta a abrir. Fred motinha vê o serviço em pé; Gotardo procura a aprovação e não a encontra. O conjunto restante pode ser internamente consistente e ainda representar uma perda histórica grave. O exercício deixa claro por que “subiu” não encerra o diagnóstico.

Essa ação não deve ser apresentada como recuperação transparente. Ela alterou o conjunto preservado e pode eliminar a evidência da divergência. O procedimento adequado começa por preservar o arquivo e recusar adoção silenciosa. Se uma restauração for necessária, precisa identificar origem, integridade e efeito sobre o histórico. Se não houver cópia suficiente, a lacuna deve permanecer explícita.

Kleber Giordani avalia o ensaio pelo que sobreviveu, não só pelo que abriu. Compara operações reconhecidas, identidades e posições esperadas; verifica se a falha antiga não foi convertida sem aviso numa nova raiz válida. Se uma restauração é necessária, origem, integridade e lacunas precisam ser explícitas. O serviço recuperado deve permitir contar o que ocorreu, inclusive o que não foi possível preservar.

Outro erro seria apagar a projeção como resposta a toda corrupção. Se o log está comprometido, reconstruir o índice não corrige a fonte. Se apenas o índice está comprometido, restaurar o log inteiro pode ser desnecessário e arriscado. O diagnóstico deve localizar a camada antes de escolher a intervenção.

## Exercício de expectativas de recuperação

Esmyke entrega dois cartões à equipe: no primeiro, a gravação da retificação para no ativo; no segundo, um bit da aprovação muda num segmento selado. Fred motinha sugere truncar ambos no primeiro registro inválido e aprovar qualquer reinício consultável. Você assume a revisão da proposta: por que esse critério é insuficiente, e qual expectativa deve acompanhar cada ensaio?

**Resposta comentada.** O ativo pode conter uma cauda incompleta sob condições que permitem recuperação do prefixo. O selado representa história publicada e não deve ser cortado silenciosamente. O primeiro ensaio deve conferir operações reconhecidas e o comportamento da cauda. O segundo deve exigir detecção, preservação do arquivo e comunicação da falha. A consulta disponível não demonstra que os registros prometidos sobreviveram nem que a evidência foi mantida.

Uma extensão distingue término do processo e perda de energia. A equipe deve registrar qual camada foi interrompida e não extrapolar resultados. Também deve medir disponibilidade das projeções separadamente da abertura do log. O exercício produz requisitos de ensaio; não constitui execução de laboratório nesta revisão.

> **Lance de Kleber.** Durante boa parte do século XX, partidas longas podiam ser adiadas. Na hora marcada, o jogador da vez não mexia a peça: escrevia o lance secreto num papel, que ia para um envelope lacrado, assinado e entregue ao árbitro. Na retomada, o envelope era aberto diante dos dois, e a partida continuava daquele ponto. Ninguém chegava propondo “limpar a pontinha” do envelope. Fred motinha leu a descrição duas vezes e chegou à conclusão do capítulo por conta própria: — Era um registro de intenção, durável e com testemunhas, feito antes do efeito. Kleber confirmou. Velho Satanico declarou que o xadrez inventou o *write-ahead log* em papel timbrado.

## Referências de recuperação e regressão

Releitura em 25 de novembro de 2026 da release v3.0.6, commit `51aa95e4b30cbc383c720666ae51934a89b598b9`. As regras de rasgo e o veto do footer estão descritos em [docs/CORRECOES-AUDITORIA-2026-10-16-B1-B2-B5-B6.md](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/docs/CORRECOES-AUDITORIA-2026-10-16-B1-B2-B5-B6.md) e testados em [tests/hrkl_v6_bitrot_nao_trunca.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-log/tests/hrkl_v6_bitrot_nao_trunca.rs); o envenenamento depois de fsync falhado está em `crates/heraclitus-log/src/v6/engine.rs`. A função examinada está em [crates/heraclitus-log/src/v6/raw.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-log/src/v6/raw.rs). A regressão e as expectativas estão em [crates/heraclitus-log/tests/bitrot_nao_trunca.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-log/tests/bitrot_nao_trunca.rs).

O repositório contém [tests/hrkl_v6_crash.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-log/tests/hrkl_v6_crash.rs) e [examples/crash_writer_v6.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-log/examples/crash_writer_v6.rs), que orientam leitura posterior. A revisão não executou esses ensaios nem mediu tempo de reinício. Não afirmamos equivalência entre SIGKILL e perda de energia, nem ausência universal de corrupção.
