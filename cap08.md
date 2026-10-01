# Recupere falhas sem destruir a evidência

A retificação de `P-2026-001` está sendo gravada quando o processo do servidor termina abruptamente. Ao reiniciar, a equipe encontra um cabeçalho completo e parte do conteúdo na cauda do segmento ativo. Em outro incidente, um arquivo antigo apresenta um bit alterado no meio. Os dois casos podem produzir falha de verificação, mas não devem receber automaticamente o mesmo tratamento. Recuperar uma cauda incompleta é diferente de cortar um histórico selado.

Uma recuperação correta preserva registros confirmados segundo seu contrato, identifica o que ficou incompleto e evita transformar corrupção em uma história aparentemente limpa. O objetivo não é apenas fazer o servidor abrir. É abrir com um estado cuja relação com os dados anteriores possa ser explicada. Se a recuperação elimina registros e recalcula uma raiz sem comunicar o problema, pode apagar tanto dados quanto evidência da falha.

Este capítulo usa o código real de recuperação e testes de regressão como fontes. Não apresenta uma campanha de mil interrupções como resultado executado durante a revisão. Também distingue término do processo, reinício do sistema operacional e perda de energia. Esses ensaios alcançam camadas diferentes. Nenhum deles deve ser descrito como equivalente a todos os demais.


## Jim Gray e a pergunta sobre falhas

Jim Gray foi um cientista da computação cuja pesquisa teve grande influência em transações e bancos de dados. Recebeu o Prêmio Turing de 1998 por contribuições ligadas a processamento transacional e sua implementação. Seu trabalho ajuda a compreender por que concorrência, confirmação e recuperação devem ser examinadas em conjunto: um resultado útil precisa continuar explicável quando a execução é interrompida. [Referência biográfica — ACM](https://amturing.acm.org/award_winners/gray_3649936.cfm), acesso em 1 out. 2026.

No processo sintético, uma aprovação não pode ser considerada preservada apenas porque passou por uma variável em memória. Precisamos definir quando o sistema a confirma e qual falha essa confirmação suporta. Recuperar o estado após reiniciar um processo e conservar dados após perder uma máquina são experimentos diferentes. A contribuição histórica dessa linha de pesquisa está em transformar tais situações em contratos examináveis.

## Buffer, flush, sincronização e recuperação

Um **buffer** é uma área temporária usada para reunir ou transportar dados. _Flush_ significa descarregar dados de uma camada de armazenamento temporário para outra; é necessário dizer qual camada. Uma operação de **sincronização** solicita garantias adicionais conforme o sistema operacional e o dispositivo. **Recuperação** é o procedimento que identifica uma parte utilizável do histórico e retoma a execução após uma falha.

Um **prefixo válido** é uma sequência inicial que satisfaz as regras do formato. A última entrada pode estar incompleta mesmo quando as anteriores são legíveis. O recuperador precisa distinguir entrada íntegra, cauda incompleta e corrupção interna. Repetir a gravação ou remover bytes sem essa distinção pode destruir justamente o material necessário para explicar a falha.

## Comece pela fronteira de durabilidade

Uma escrita percorre buffers da aplicação, chamadas de sistema, caches e dispositivo. O processo pode receber confirmação de uma chamada antes de o dispositivo tornar os dados persistentes sob o contrato esperado. A sincronização de arquivo tenta estabelecer uma fronteira mais forte. A eficácia concreta depende de sistema operacional, dispositivo, controladora e configuração. Replicação acrescenta outras fronteiras de reconhecimento.

Por isso, uma campanha de falhas precisa definir o que conta como confirmado. O cliente recebeu sucesso? O arquivo foi sincronizado? A confirmação incluiu replicação? O teste registra essa informação? Sem uma lista das operações reconhecidas antes da interrupção, podemos verificar que o arquivo abre, mas não se todos os registros prometidos sobreviveram. A expectativa precisa anteceder o resultado.

No processo sintético, a conexão pode cair antes de a retificação receber recibo. Depois do reinício, ela pode estar presente ou ausente conforme o ponto da interrupção e o contrato. Para o cliente, o resultado era desconhecido. A retomada deve consultar a identidade da operação ou repetir sob idempotência. Assumir que toda resposta perdida implica ausência cria duplicação; assumir presença cria perda silenciosa de ação.

O teste também precisa separar registro completo e registro confirmado. Um registro pode estar inteiro no arquivo e não ter sido reconhecido ao cliente. Dependendo do contrato, sua presença na recuperação é válida. O ensaio deve avaliar invariantes definidos, não exigir uma coincidência artificial entre o último pedido enviado e o último pedido persistido.

## Distinga tipos de interrupção

Terminar o processo à força interrompe a execução da aplicação, mas mantém o sistema operacional e seus caches. O sistema pode continuar escrevendo dados pendentes depois que o processo morreu. Esse teste é útil para encontrar estados incompletos e falta de coordenação. Não reproduz integralmente uma queda de energia do dispositivo.

Um reinício abrupto do sistema operacional alcança outra camada. Uma interrupção de alimentação pode atingir caches e mecanismos do hardware. Uma controladora com proteção de energia pode preservar dados que outra perderia. Um ambiente virtualizado pode introduzir novas fronteiras. A campanha deve descrever qual camada interrompeu e quais premissas permanecem verdadeiras.

Injeção determinística em pontos do código permite explorar fronteiras específicas. Podemos interromper depois de gravar um cabeçalho, antes da sincronização, depois de publicar um arquivo ou antes do manifesto. Isso ajuda a reproduzir estados. Porém, o simulador não representa automaticamente toda falha física possível. Ele modela um conjunto de interrupções e precisa dizer qual.

O exemplo seguinte é uma matriz didática de ensaios, não um relatório de execução.

```text
ensaio A  processo encerrado antes do sync
ensaio B  interrupcao depois do arquivo temporario
ensaio C  interrupcao antes do manifesto publicado
ensaio D  bit alterado em segmento selado
```

Os ensaios têm expectativas diferentes. O primeiro examina cauda e operações reconhecidas. O segundo e o terceiro examinam autoridade de gerações e recuperação de publicação. O quarto examina preservação de evidência diante de corrupção histórica. Misturá-los em uma única contagem de recuperações verdes esconderia o comportamento que realmente interessa.

## Reconheça a cauda do segmento ativo

No HRKL v6, `repair_active_tail` opera sobre a recuperação de cauda RAW. O código verifica primeiro se há informações de fechamento que indiquem segmento selado. Essa checagem antecede a varredura de registros porque uma corrupção no meio pode impedir que a varredura chegue ao fechamento. Se o arquivo já está selado, tratá-lo como cauda ativa seria perigoso.

Quando a condição é legítima para reparo, a varredura identifica o ponto incompleto e a função pode ajustar o tamanho do arquivo, seguido de sincronização. O procedimento preserva o prefixo aceito sob suas regras. Não tenta inventar os bytes faltantes. Contudo, ele não deve ser resumido como qualquer CRC inválido autoriza truncamento. Estado do arquivo, fechamento e catálogo participam da decisão.

A figura coloca a distinção de estado no início do diagnóstico. Uma cauda ativa e uma corrupção em histórico publicado seguem caminhos diferentes.

![A recuperação distingue segmento ativo incompleto de segmento selado corrompido para preservar o histórico e a evidência. {w=90%}](imagens/cap08-fluxo.png)

O caminho de corrupção selada precisa comunicar falha e preservar bytes para análise. Um arquivo que não abre pode representar um resultado mais seguro do que um arquivo truncado que abre sem avisos. Disponibilidade continua importante, mas não deve ser obtida fabricando uma nova história sem explicar a perda. A resposta operacional pode usar cópia verificada ou restaurar uma geração válida conforme procedimento.

Também há casos ambíguos. Um fechamento completo com identificação esperada, mas checksum inválido, pode resultar de corrupção. A decisão segura examinada no código evita tratá-lo simplesmente como uma cauda ativa. Essa cautela mostra que recuperação não é apenas encontrar o último registro que parece válido. É interpretar o estado de publicação e preservar o que não pode ser classificado com segurança.

## Leia testes como evidência de intenção verificável

O teste `bitrot_nao_trunca.rs` documenta uma regressão importante. Uma versão de comportamento reparava segmentos antigos como se fossem ativos, cortava o arquivo no ponto de corrupção e podia recalcular uma raiz sobre os registros sobreviventes. O teste cria vários segmentos, altera um bit em um selado e espera que a abertura seja recusada sem redução do tamanho do arquivo.

Essa fonte sustenta uma afirmação específica sobre o comportamento esperado e o caso coberto. Não sustenta a conclusão de que nenhuma corrupção possível pode causar perda em qualquer configuração. Um teste é um exemplo executável de um invariante. Sua presença no repositório também não equivale a termos executado a suíte nesta revisão. É importante separar leitura de teste e resultado de teste.

O mesmo arquivo contém um caso para manter recuperação de cauda ativa. A dupla cobertura é didática. Corrigir o tratamento de segmento selado não deveria quebrar o caso legítimo de interrupção no ativo. O contraste entre as expectativas mostra o requisito com mais precisão do que um slogan de recuperação automática para qualquer falha.

O repositório também possui testes de falha HRKL v6 e exemplos de escritores para injeção. Eles são fontes para organizar uma campanha. Para relatar resultados, seria preciso registrar comando, versão, ambiente, sementes, carga e saídas. Sem isso, números de mil mortes, zero corrupção e dezenas de milissegundos permanecem alegações não verificadas e não serão reproduzidos como fatos.

## Preserve o diagnóstico antes do reparo

Quando um segmento selado está corrompido, a equipe precisa proteger o arquivo contra alterações acidentais. Pode copiar a representação sob procedimento controlado, calcular identidades e registrar localização. Precisa guardar mensagens de erro e estado do catálogo. Essas ações permitem comparar o arquivo problemático com cópias ou referências anteriores. O procedimento concreto depende do ambiente e do risco.

Um reparo que altera o único arquivo antes de preservar diagnóstico pode destruir informações sobre a causa. Uma restauração também deve indicar qual geração foi usada e quais registros ficaram indisponíveis. O histórico operacional da recuperação merece eventos próprios. Isso evita que uma consulta futura mostre continuidade aparente enquanto houve um intervalo de indisponibilidade ou substituição de representação.

Para `P-2026-001`, a investigação deve conferir se protocolo, retificação, aprovação e decisão permanecem acessíveis sob suas identidades. Pode encontrar a retificação no segmento ativo reparado. Pode encontrar a aprovação num segmento selado que requer cópia verificada. Pode encontrar a projeção incompleta e reconstruí-la. Cada resultado aponta para um componente diferente e deve ser descrito separadamente.

Uma falha de integridade não informa automaticamente a intenção do causador. Bit alterado pode resultar de mídia, software ou ação deliberada. CRC divergente não demonstra falha física; hash divergente não demonstra fraude. O relatório deve registrar a divergência e as condições observadas, deixando a atribuição de causa para uma análise que reúna evidências suficientes.

## Reabra o serviço com critérios explícitos

Recuperar o log não garante que todos os índices estejam prontos. Uma projeção pode precisar reaplicar eventos. Outra pode abrir de um checkpoint anterior. O serviço deve definir quais consultas podem funcionar enquanto a reconstrução ocorre. Uma tela atual que mostra dados atrasados sem indicação pode induzir o agente a agir com informações incompletas.

Podemos separar estados operacionais. Log aberto e verificado para determinado recorte. Projeção aplicada até uma fronteira. Escrita disponível sob uma política. Consulta vetorial em reconstrução. Essas condições são mais precisas do que uma única luz verde. Uma decisão sensível pode exigir uma combinação específica antes de prosseguir. Outra consulta pode tolerar atraso.

A recuperação também deve verificar continuidade e referências. Se falta uma faixa do histórico, não podemos simplesmente reiniciar a projeção do ponto seguinte e afirmar reconstrução completa. Se um evento pai está numa faixa ausente, a relação fica limitada. Uma cópia de segurança pode preencher a lacuna, mas precisa ser verificada e publicada conforme o contrato. O problema de disponibilidade atravessa todas as camadas.

O tempo de reinício deve ser medido com essas condições bem definidas. Abrir um processo em cinquenta milissegundos não equivale a disponibilizar todos os índices e verificar toda a história. Um benchmark pode medir abertura de catálogo, leitura de fechamento, recuperação do ativo ou reconstrução completa. Os números só são comparáveis quando descrevem a mesma tarefa.

## Caso de falha no reparo de um segmento antigo

Um operador encontra erro de leitura no segmento que contém a aprovação. Para fazer o servidor subir, corta o arquivo no último registro anterior ao erro e recalcula metadados. O processo abre. A projeção mostra o protocolo e a retificação, mas não a aprovação original. O novo conjunto pode ser internamente consistente e ainda representar perda histórica grave.

Essa ação não deve ser apresentada como recuperação transparente. Ela alterou o conjunto preservado e pode eliminar a evidência da divergência. O procedimento adequado começa por preservar o arquivo e recusar adoção silenciosa. Se uma restauração for necessária, precisa identificar origem, integridade e efeito sobre o histórico. Se não houver cópia suficiente, a lacuna deve permanecer explícita.

O caso ilustra por que um teste que verifica apenas abertura do banco é insuficiente. Precisamos comparar registros reconhecidos, identidades e posições esperadas. Também precisamos verificar que falhas históricas não foram convertidas em novas raízes válidas sem aviso. Uma validação forte avalia o que sobreviveu e como o sistema descreveu o que não conseguiu preservar.

Outro erro seria apagar a projeção como resposta a toda corrupção. Se o log está comprometido, reconstruir o índice não corrige a fonte. Se apenas o índice está comprometido, restaurar o log inteiro pode ser desnecessário e arriscado. O diagnóstico deve localizar a camada antes de escolher a intervenção.

## Exercício de expectativas de recuperação

Um ensaio interrompe o processo enquanto grava a retificação no ativo. Outro altera um bit no segmento selado da aprovação. A equipe propõe truncar ambos no primeiro registro inválido e considera sucesso qualquer reinício que permita consultar o processo. Explique por que o critério é insuficiente e proponha expectativas mais precisas.

**Resposta comentada.** O ativo pode conter uma cauda incompleta sob condições que permitem recuperação do prefixo. O selado representa história publicada e não deve ser cortado silenciosamente. O primeiro ensaio deve conferir operações reconhecidas e o comportamento da cauda. O segundo deve exigir detecção, preservação do arquivo e comunicação da falha. A consulta disponível não demonstra que os registros prometidos sobreviveram nem que a evidência foi mantida.

Uma extensão distingue término do processo e perda de energia. A equipe deve registrar qual camada foi interrompida e não extrapolar resultados. Também deve medir disponibilidade das projeções separadamente da abertura do log. O exercício produz requisitos de ensaio; não constitui execução de laboratório nesta revisão.

## Referências de recuperação e regressão

Consulta local em 1 de outubro de 2026 ao commit `e354a99c0651438981722600ddb5a0801a5c530d`. A função examinada está em [crates/heraclitus-log/src/v6/raw.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/src/v6/raw.rs). A regressão e as expectativas estão em [crates/heraclitus-log/tests/bitrot_nao_trunca.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/tests/bitrot_nao_trunca.rs).

O repositório contém [tests/hrkl_v6_crash.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/tests/hrkl_v6_crash.rs) e [examples/crash_writer_v6.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/examples/crash_writer_v6.rs), que orientam leitura posterior. A revisão não executou esses ensaios nem mediu tempo de reinício. Não afirmamos equivalência entre SIGKILL e perda de energia, nem ausência universal de corrupção.
