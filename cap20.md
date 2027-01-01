# Operar a ingestão como serviço e recuperar seu progresso

Fred motinha demonstrou a integração funcionando, fechou o terminal e foi embora satisfeito. Na manhã seguinte, Gotardo perguntou pela aprovação e pela retificação registradas durante a noite. O coletor havia ido embora junto. No cenário fictício de P-2026-001, executar como serviço resolve a dependência daquela sessão humana, mas ainda precisamos saber o que foi lido, persistido e entregue. A autonomia do processo começa justamente onde a memória do desenvolvedor deixa de ser um mecanismo de recuperação.

O Forge dispõe de um ingestor real e de um script de instalação de seu serviço no Windows. Vamos estudar esse caminho pelos arquivos e distinguir saúde do processo de saúde do fluxo. Velho Satanico conhece a armadilha: um serviço pode ficar ativo enquanto repete erro de autenticação ou não consegue escrever por falta de espaço. O indicador verde precisa vir acompanhado de progresso recuperável e sinais que expliquem onde o trabalho parou.


## O serviço que precisa lembrar seu próprio progresso

Gotardo acompanha a história do processo administrativo; Esmyke acompanha outra, a da ingestão: tentativa iniciada, resposta recebida, marco salvo, reinício antes da confirmação à origem. As duas se encontram sem serem a mesma coisa. Operar continuamente exige conservar essa segunda história quando uma etapa falha. Um script que funcionou uma vez não demonstra que conseguirá retomar com identidade e progresso coerentes depois de uma interrupção.

Um problema recorrente é a mensagem cujo processamento foi concluído, mas cuja confirmação se perdeu. A origem repete o envio; o destino precisa identificar a repetição. Essa situação motiva combinar identificação estável, marcos recuperáveis e políticas de nova tentativa, em vez de deduzir sucesso apenas pela ausência de uma exceção.

## Retry, backoff, outbox e CDC

*Retry* é uma nova tentativa permitida pelo resultado anterior. *Backoff* espaça essas tentativas; *jitter* acrescenta variação para evitar que muitos clientes voltem ao mesmo tempo. *Backpressure*, pressão de retorno, reduz ou interrompe a entrada quando o consumidor não acompanha. Velho Satanico compara vinte integrações repetindo juntas a vinte pessoas apertando a campainha durante a troca da fechadura. A fila cresce; ainda precisamos investigar se o limite está no destino, no transporte ou em outra etapa.

Uma **outbox** é uma caixa de saída persistida, associada à alteração conforme o desenho transacional. **CDC**, *Change Data Capture*, significa captura de alterações de dados. **At-least-once**, pelo menos uma vez, admite entrega repetida. **Exactly-once**, exatamente uma vez, exige declarar a fronteira: transporte, aplicação e efeito externo podem ter contratos diferentes. Gotardo quer que repetir a entrega da aprovação não invente outra aprovação. Identidade e regras precisam sustentar esse efeito no domínio.

## Escolher o binário correto

Esmyke confere o cabeçalho de `rust/src/bin/ingest.rs` antes de escolher o executável. Ele distingue o ingestor de um binário demonstrativo, que pode criar ou adulterar dados para mostrar a verificação. O `ingest` abre o arquivo existente, acompanha a fonte e conserva progresso. Fred motinha pergunta por que o nome do programa importa tanto. Uma demonstração feita para evidenciar adulteração tem objetivo diferente de acompanhar uma fonte continuamente; precisamos ler o contrato antes do comando.

Gotardo começa a escrever uma linha e Esmyke interrompe a simulação antes da quebra final. O ingestor espera uma passagem posterior em vez de interpretar metade como observação inteira. Essa escolha faz o fim da linha participar do contrato da fonte. Dados binários ou mensagens multilinha precisam de adaptadores apropriados. O que parece silêncio do coletor pode ser uma escrita ainda incompleta, e o diagnóstico deve verificar essa condição antes de procurar a falha no servidor.

Fred motinha aponta o coletor para uma amostra antiga e reclama que nada apareceu. O README informa o comportamento: uma fonte ainda desconhecida começa no fim por padrão; `--from-start` pede leitura do histórico. Gotardo decide qual intenção vale para o ensaio de P-2026-001. Instalar e observar um processo ativo não prova que meses anteriores foram importados. O procedimento precisa declarar se captura novas ocorrências ou também percorre o material já existente.

## Conta e permissões de serviço

`windows/forge-ingest-service.ps1` oferece ações de instalação, início, parada, status e logs para o serviço de ingestão Forge. O script utiliza uma conta virtual e parâmetros de fonte, artefato, tenant e datasource. Esmyke confere a configuração e os parâmetros efetivos antes de desenhar o procedimento: os diretórios são organizados pelo contrato atual do script, e um parâmetro `-Db` não deve ser presumido. O exemplo a seguir se limita à consulta de status.

Kleber Giordani revisa a conta usada pelo serviço: ler fonte e artefato aprovado, escrever dados e estado e acessar apenas os segredos necessários. A conta virtual separa o processo da sessão de Fred motinha, mas não define sozinha todo seu alcance. As **ACLs**, listas de controle de acesso, e os demais controles determinam permissões reais. Não podemos deduzir proibição de processos filhos ou isolamento universal de pastas apenas do tipo de conta escolhido.

Uma verificação de status usa a ação disponível no script. O exemplo não instala nem altera o serviço durante esta revisão editorial.

```powershell
.\windows\forge-ingest-service.ps1 status
```

O status diz ativo. Gotardo pergunta pela última observação lida, pelo último fato persistido e pelo último **ACK**, a confirmação central. Esses sinais precisam acompanhar o processo, sobretudo enquanto a fonte muda. Se os marcadores pararam, investigamos a etapa correspondente. Velho Satanico evita anunciar saúde do fluxo com base apenas no processo vivo. Uma rotina capaz de repetir o mesmo erro durante a madrugada também pode aparecer como serviço em execução.

A figura mostra os diferentes progressos. O checkpoint da borda e o checkpoint da ponte não representam a mesma confirmação.

![A operação acompanha leitura da fonte, persistência de borda e confirmação central com marcadores distintos. {w=90%}](imagens/cap20-fluxo.png)

Observe que reiniciar o processo não avança nenhum marcador por si só. A recuperação precisa abrir os dados existentes, interpretar o estado salvo e retomar o estágio correto. Um reinício automático pode melhorar disponibilidade, mas também repetir o mesmo erro indefinidamente se a causa não for corrigida.

## O checkpoint segue a persistência

Esmyke localiza o *sidecar* `<db>.ingest-state`, arquivo auxiliar que conserva progresso. O desenho salva o *offset*, o deslocamento na fonte, depois de persistir os fatos. Uma queda nesse intervalo pode causar releitura: é entrega pelo menos uma vez. Antecipar o marco criaria uma janela de perda, pois a recuperação acreditaria ter consumido algo que ainda não foi persistido. Gotardo prefere reconhecer uma repetição a receber um progresso que promete trabalho inexistente.

A releitura precisa ser considerada na identidade dos fatos e nos efeitos posteriores. Não basta dizer que tudo será automaticamente deduplicado por uma chave genérica. Devemos verificar a identidade de origem que o ingestor produz, o tratamento no arquivo de borda e a idempotência da ponte central. Cada fronteira pode observar uma repetição diferente e precisa de um contrato próprio.

O ACK central acrescenta outro checkpoint. Um fato pode estar durável na borda e ainda não ter sido aceito no servidor. Nesse caso, o operador não deve apagar o arquivo local apenas porque o ingestor avançou. A retenção de borda precisa considerar o progresso de entrega, o tempo de recuperação e o espaço disponível.

## Rotação e truncamento da fonte

Gotardo mantém o mesmo nome de arquivo, mas a rotação o substitui por outro. O coletor precisa perceber a mudança; truncamento também pode reduzir o conteúdo sob o caminho conhecido. File ID ou inode identificam o objeto físico, e o deslocamento localiza a leitura. O datasource representa a fonte lógica. Misturar esses papéis pode fazer o serviço pular material ou recomeçar no lugar errado, conforme o sistema de arquivos e o padrão de rotação.

Uma rotação por renomeação permite que um processo ainda mantenha o arquivo antigo aberto. Uma rotação por cópia e truncamento tem outra janela de comportamento. Não devemos prometer que qualquer sequência de alterações será detectada atomicamente e drenará todos os bytes antigos sem verificar o adaptador. O procedimento de homologação deve reproduzir o padrão usado pela fonte real.

Para P-2026-001, podemos preparar uma fonte sintética com protocolo, aprovação e retificação, rotacionar entre as etapas e conferir quais observações chegaram. O teste precisa considerar queda antes e depois de persistência, além de mudança de arquivo. Não basta simular uma parada limpa, pois ela pode salvar estado que uma interrupção abrupta não salvaria.

## Instalação e recuperação precisam de registro

Antes de instalar, registre a versão do binário, o artefato, a âncora de confiança e a configuração de identidades. Prepare diretórios e permissões com o mínimo necessário. Defina como os segredos serão disponibilizados ao serviço e como o operador observará erros sem imprimir conteúdo sensível. O procedimento deve usar uma instância de teste antes de apontar para dados reais.

Na recuperação, verifique espaço em disco e integridade dos arquivos antes de retomar. Um backup de borda precisa incluir os sidecars e as dependências de chave conforme a política, em uma fotografia coerente. Copiar apenas o `.hdb` enquanto o serviço escreve pode não preservar o par de estado necessário. O contrato da ponte já enfatiza a fotografia privada para exportação; backups precisam de raciocínio semelhante.

A retenção deve equilibrar capacidade e recuperação. Manter tudo indefinidamente pode esgotar o disco. Apagar cedo demais pode eliminar fatos ainda não entregues ou observações em quarentena. A política deve explicitar critérios diferentes para dados reconhecidos, dados confirmados no servidor e conteúdo que aguarda interpretação. Uma única regra de idade pode ser insuficiente para todos os destinos.

## Exercício com solução comentada

O serviço está ativo, o deslocamento avançou e o arquivo de borda cresceu, mas Gotardo não vê a retificação no painel central. Fred motinha já reiniciou a ingestão várias vezes. Velho Satanico pede que largue o botão e siga os marcadores. Qual fronteira merece investigação e por que outro reinício pode não mudar o resultado?

Os sinais sugerem avanço de leitura e persistência na borda. Esmyke procura a ponte: autenticação, validação do contrato e último ACK central. Depois confere o progresso da projeção. O ingestor pode estar saudável enquanto a entrega ou a leitura falham. Reiniciá-lo não corrige credencial inválida nem aplica um evento numa projeção atrasada. A hipótese inicial deve seguir a evidência observada, permanecendo aberta à verificação do percurso.

Gotardo fornece a identidade do fato de retificação. Conferimos sua existência na borda, tentativa de envio, confirmação central e aplicação na projeção. Se há ACK, seguimos para consulta e projeção; sem ele, para transporte e validação. Essa sequência evita alterações desnecessárias e conserva o material do incidente. Fred motinha descobre que investigar uma etapa de cada vez dá menos trabalho do que reiniciar todas sem saber qual delas falhou.

## Um roteiro de operação para a fonte sintética

O primeiro passo é fixar a intenção da leitura. Uma fonte de demonstração com linhas antigas deve usar a opção apropriada para histórico quando esse for o objetivo. A leitura padrão no fim pode ser correta para uma fonte já operacional, mas parecer falha para quem espera importar a amostra inteira. O procedimento de instalação precisa indicar esse comportamento antes de avaliar se o serviço está funcionando.

Em seguida, confira identidades e caminhos. Tenant, datasource, sensor, artefato e diretórios de dados precisam corresponder ao ambiente de teste. O serviço não deve herdar acidentalmente valores da sessão interativa do desenvolvedor. Configuração de máquina, permissões e acesso aos segredos devem ser verificados sob a conta que realmente executará o processo.

### Disco cheio

O disco enche e o painel do processo continua verde. Velho Satanico aponta a contradição: se não houve persistência, o checkpoint não pode avançar como se o fato estivesse guardado. Precisamos observar o erro e preservar a fonte enquanto recuperamos espaço conforme a política. Apagar arbitrariamente borda ou quarentena pode eliminar fatos pendentes. Capacidade, alertas e ação antes da exaustão fazem parte do procedimento; reiniciar não cria espaço.

Reiniciar automaticamente um processo com disco cheio tende a repetir a mesma falha. A política de recuperação precisa diferenciar erro transitório e condição que exige intervenção. O processo ativo não é o único objetivo: precisamos de progresso confirmado. Para P-2026-001, a retificação não pode receber uma aparência de entrega apenas porque o serviço voltou a ficar verde no painel.

### Permissões que mudam

O arquivo novo nasce com ACLs diferentes e a conta do serviço deixa de lê-lo. Kleber Giordani verifica como a fonte cria o próximo arquivo, em vez de ampliar acesso indiscriminadamente. A instalação precisa prever permissões dos objetos que ainda surgirão, com escopo mínimo. Gotardo entende por que ler o arquivo antigo na demonstração não provava continuidade depois da rotação. O caminho parece igual; o objeto e suas permissões podem ter mudado.

Artefatos e chaves também podem ficar indisponíveis depois de uma atualização. O diagnóstico deve identificar qual recurso falhou e qual configuração o processo tentou usar. Logs técnicos podem indicar caminho e motivo sem imprimir chave ou conteúdo bruto. O procedimento de suporte deve ser preparado antes de o operador enfrentar uma falha real sob pressão.

### Parada limpa e interrupção abrupta

Fred motinha encerra a simulação de forma limpa e declara recuperação testada. Esmyke pede também as interrupções abruptas relevantes: depois de ler, antes de persistir; depois de persistir, antes de atualizar o estado. Uma parada organizada pode salvar buffers e marcos que uma queda não salvaria. Cada janela precisa de uma expectativa coerente com o contrato. O ensaio deve mostrar retomada e identidade dos efeitos, não apenas que o processo voltou a abrir.

Para observar duplicatas, use identidades de origem e eventos centrais, não apenas contagem total. A repetição pode ser legítima no transporte e não deve duplicar o efeito administrativo. Um teste que verifica somente se a linha apareceu pelo menos uma vez não demonstra idempotência. O caso sintético permite reconhecer exatamente uma retificação lógica mesmo após várias tentativas.

### Atualização do serviço

Uma atualização precisa conservar dados e checkpoint. O novo binário deve ser compatível com os arquivos que encontrará ou exigir uma migração documentada. O instalador local procura caminhos de executáveis e trata particularidades de diretórios de build. A equipe deve registrar qual executável ficou associado ao serviço, pois uma compilação nova não altera automaticamente o caminho instalado.

Depois da atualização, uma amostra de controle pode verificar continuidade. O protocolo já existente deve permanecer acessível, e uma nova observação deve avançar o fluxo. Se o artefato também mudou, o aceite deve incluir a interpretação nova. Atualizar binário e conector simultaneamente pode dificultar atribuição de falhas; o procedimento precisa conservar versões e resultados para a investigação.

### Backup de borda

O backup deve capturar uma unidade coerente de dados e metadados. O objetivo pode ser recuperar o ingestor, exportar fatos pendentes ou investigar um incidente. Cada objetivo exige saber quais sidecars e chaves são necessários. Uma cópia que abre o arquivo mas perde a âncora ou o checkpoint pode não atender à recuperação pretendida.

Velho Satanico restaura uma cópia numa área isolada e verifica a leitura antes de habilitar qualquer entrega central. Caso contrário, o backup histórico pode começar a reenviar fatos. Precisamos conservar consistência da identidade de origem e da idempotência, além dos sidecars e chaves necessários ao objetivo. Kleber Giordani pede que o procedimento diga se recupera a mesma fonte ou cria uma cópia de investigação. O arquivo abrir é só uma parte do sucesso da restauração.

### O painel de operação

Um painel útil reúne progresso de leitura, persistência, entrega e projeção. Também mostra quarentena, erros e tempo desde a última atividade esperada. Se a fonte naturalmente fica silenciosa, ausência de atividade não significa falha. A regra de alerta deve considerar o comportamento da fonte, enquanto os marcadores ajudam a localizar onde parou um fluxo que deveria avançar.

Gotardo percorre a cadeia inteira: retificação identificada na origem, persistida na borda, confirmada no servidor e interpretada na projeção apropriada. Cada condição pode ter acontecido num instante diferente. O painel de operação precisa explicar esses intervalos, inclusive quando uma fonte naturalmente silenciosa não deveria gerar alerta. Fred motinha fecha o terminal com o procedimento documentado. Agora a equipe sabe quais sinais observar quando ele não estiver presente para contar como a demonstração funcionou.

## Por que Carontes? O barqueiro da mitologia grega

O nome vem de Caronte — Charon, em grego —, o barqueiro do mundo dos mortos na mitologia grega. Na tradição clássica, ele conduz as almas através das águas que separam o mundo dos vivos do domínio de Hades, frequentemente associadas aos rios Estige e Aqueronte. A imagem mais conhecida é a do barqueiro que recebe os passageiros e os transporta para o outro lado. Em costumes funerários antigos, uma moeda, o óbolo, podia ser colocada junto ao morto como pagamento simbólico da travessia.

Caronte não é o juiz das almas nem o soberano do destino para o qual navegam. Sua função é mais delimitada: realizar a passagem entre duas margens. É justamente essa imagem que dá sentido ao nome da crate `heraclitus-carontes`.

Na arquitetura do HeraclitusDB, Carontes ocupa a fronteira entre sistemas externos e o registro de eventos do banco. Recebe acontecimentos produzidos em outro ambiente, conserva-os numa fila persistente e os conduz até o HeraclitusDB, acompanhando a confirmação da entrega. PostgreSQL é uma das origens possíveis; a entrada HTTP é outra. O destino, porém, não é Carontes: é o próprio HeraclitusDB.

A analogia tem limites e é importante respeitá-los. Eventos não são almas, a fila não é um rio mitológico e o banco não é o Hades. A metáfora descreve uma responsabilidade arquitetural: transportar dados entre dois mundos sem confundir a ponte com a origem ou com o destino. A persistência da fila, as tentativas de entrega e a idempotência são os mecanismos concretos que dão consistência a essa travessia.

**Carontes não decide o significado do acontecimento. Ele garante, dentro dos limites do seu contrato, que o evento recebido atravesse a fronteira e chegue ao sistema responsável por registrá-lo.**

## Carontes: fila durável entre a origem e o servidor

Na versão v4.1.0, a integração com PostgreSQL ganhou uma fronteira própria: `heraclitus-carontes`. Esmyke abre o manifesto e encontra dois executáveis que partilham o mesmo ponto de entrada: `heraclitus-carontes` e `heraclitus-intake`, este último mantido para compatibilidade com instalações existentes. A dependência do protocolo PostgreSQL fica neste processo. O servidor HeraclitusDB continua a receber eventos pelo seu cliente e protocolo; não precisa incorporar o driver PostgreSQL.

Carontes oferece dois modos principais. O modo HTTP expõe `POST /v1/events`, `GET /healthz` e `GET /status`. A requisição é validada, recebe uma chave de idempotência quando não traz uma e é gravada numa fila JSONL em disco. A resposta HTTP `202 Accepted` significa que a fila aceitou e persistiu o pedido; **não significa que o HeraclitusDB já confirmou a gravação**. Essa diferença é essencial para que o operador não confunda recepção com entrega.

A fila conserva arquivos numerados, cursor de arquivo e byte, limite de tamanho e sincronização em disco. O código indica que uma linha só conta depois do `fsync`; na recuperação, uma cauda incompleta pode ser truncada porque não corresponde a uma requisição cuja aceitação tenha sido concluída. A fila também aplica limite de capacidade: quando está cheia, o serviço responde com indisponibilidade em vez de fingir que recebeu o evento. O status expõe pendências e rejeições para acompanhamento operacional.

O segundo modo liga-se ao PostgreSQL. O comando de preparação gera SQL para criar o esquema `heraclitus`, a tabela `heraclitus.outbox` e a função `heraclitus.capture()`. Triggers de INSERT, UPDATE e DELETE escrevem na outbox dentro da mesma transação que alterou a tabela de origem. Se a transação for revertida, a captura também é revertida. O evento contém relação, operação, chave e imagens anterior e posterior em JSONB, conforme a operação.

O processo Carontes lê as linhas pendentes, agrupa-as por transação e envia os eventos pelo cliente HeraclitusDB. A ordenação é feita pela última linha de cada transação observada na janela, evitando tratar um identificador crescente como se fosse, isoladamente, um marcador global de confirmação. Transações grandes podem ser divididas em partes. Depois que o servidor confirma, Carontes remove as linhas correspondentes; se houver uma rejeição permanente, registra o motivo na outbox para intervenção e nova tentativa após correção.

— E se o processo cair depois de o servidor gravar, mas antes de a origem confirmar? — pergunta Gotardo.

A resposta não é “isso nunca acontece”. O contrato é repetir com a mesma identidade idempotente e só confirmar a origem depois da aceitação do destino. A entrega pode ser tentada mais de uma vez; o desenho precisa impedir que uma repetição crie outro efeito lógico. A idempotência depende de a origem conservar a chave apropriada. Se a integração gerar uma chave nova para cada tentativa, destrói a proteção que deveria oferecer.

Carontes também pode pseudonimizar `agent_id` com HMAC-SHA256 quando recebe o segredo configurado. Isso reduz a exposição direta do identificador no fluxo, mas não equivale a anonimização irreversível: quem controla o segredo pode reproduzir a transformação. O segredo, sua rotação, o backup e a associação ao titular continuam sendo responsabilidades operacionais. A ligação PostgreSQL admite configuração TLS e CA; credenciais e permissões devem ser limitadas à tabela outbox e às operações necessárias.

Há limites que o nome “ponte PostgreSQL” não deve esconder. A captura é feita por triggers e transactional outbox, **não por leitura direta do WAL e não por replicação lógica nativa**. A integração não promete migração automática de esquema nem conversão universal de tipos. O administrador escolhe tabelas e colunas de chave ao gerar o SQL; precisa avaliar volume, retenção, privilégios, crescimento da outbox, transações extensas e recuperação de rejeições. Também precisa decidir como restaurar backup sem reenviar inadvertidamente fatos já entregues.

### O que os testes existentes cobrem — e o que ainda falta executar

O arquivo `crates/heraclitus-carontes/tests/entrada.rs` contém testes de integração para a fila HTTP quando a base está parada e o processo é interrompido, para a exigência de token fora de loopback, para a captura PostgreSQL quando o ambiente oferece esse serviço e para a ordem de versões que chegam em transações distintas. A presença desses casos no repositório demonstra intenção e cobertura escrita; não demonstra que foram executados com sucesso nesta revisão do livro.

A matriz de validação deve registrar separadamente: compilação dos dois binários; testes unitários e de integração; cenário com PostgreSQL real; falha e reinício da base; interrupção abrupta de Carontes; disco cheio; rejeição permanente; rotação de credenciais; e restauração de backup. Até haver logs de execução vinculados ao commit e ao ambiente, a formulação correta é “testes identificados no código”, não “testes aprovados”.

A figura mental para o operador tem quatro recibos: alteração confirmada no PostgreSQL, linha criada na outbox, evento confirmado no HeraclitusDB e projeção atualizada para consulta. Cada recibo responde a uma pergunta diferente. Se a tela ainda não mudou, a investigação deve localizar a fronteira que parou, não reiniciar indiscriminadamente todos os processos.

## Fontes e limites da implementação

Foram consultados localmente `D:/DEV/Heraclitus-Forge/rust/src/bin/ingest.rs`, `windows/forge-ingest-service.ps1`, `README.md` e `INTEGRATION_CONTRACT.md`. Não foi fixado hash Git do Forge. O exemplo Windows se apoia no script existente. Um procedimento systemd deve ser verificado separadamente no ambiente Linux, sem assumir que toda instrução mencionada em propostas está implantada. Não foram instalados serviços nem realizados testes de rotação nesta revisão editorial.
