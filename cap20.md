# Operar a ingestão como serviço e recuperar seu progresso

A integração de P-2026-001 funciona no terminal do desenvolvedor, mas para quando ele encerra a sessão. Durante a noite, o sistema registra uma aprovação e uma retificação. No dia seguinte, a equipe não sabe se o coletor leu essas linhas, se persistiu os fatos ou se a ponte os entregou. Executar como serviço resolve a dependência da sessão humana, mas a operação também precisa de estado recuperável e observação de progresso.

O Forge dispõe de um ingestor real e de um script de instalação de serviço no Windows. Neste capítulo, vamos acompanhar os limites desse caminho e os cuidados gerais de operação. Não vamos confundir um processo ativo com entrega bem-sucedida. Um serviço pode estar em execução, preso em erro de autenticação ou incapaz de escrever por falta de espaço.


## O serviço que precisa lembrar seu próprio progresso

A ingestão possui uma história além da história do negócio. O serviço iniciou uma tentativa, recebeu uma resposta, conservou um marco e talvez tenha reiniciado antes de confirmar à origem. Uma sequência assim explica por que operar continuamente é diferente de executar um script uma vez. Precisamos acompanhar o trabalho mesmo quando uma das etapas falha.

Um problema recorrente é a mensagem cujo processamento foi concluído, mas cuja confirmação se perdeu. A origem repete o envio; o destino precisa identificar a repetição. Essa situação motiva combinar identificação estável, marcos recuperáveis e políticas de nova tentativa, em vez de deduzir sucesso apenas pela ausência de uma exceção.

## Retry, backoff, outbox e CDC

_Retry_ é uma nova tentativa após um resultado que permite repetição. _Backoff_ é o espaçamento entre tentativas; **jitter** introduz variação para reduzir a sincronização involuntária de clientes. **Backpressure**, ou pressão de retorno, reduz ou interrompe o fluxo de entrada quando o consumidor não acompanha o ritmo. Uma fila crescente é um sinal operacional, mas seu tamanho não identifica sozinho a causa.

Uma **outbox**, ou caixa de saída persistida, conserva trabalho de publicação associado a uma alteração, conforme o desenho transacional. **CDC**, _Change Data Capture_, é captura de alterações de dados. **At-least-once**, ou pelo menos uma vez, admite repetição de entrega. A expressão **exactly-once**, ou exatamente uma vez, exige delimitar a fronteira: transporte, aplicação e efeito externo podem ter garantias diferentes. Enviar duas vezes uma aprovação não deve produzir duas aprovações sem que a identidade e o contrato autorizem esse efeito.

## Escolher o binário correto

O cabeçalho de `rust/src/bin/ingest.rs` distingue o ingestor de um binário demonstrativo. A demonstração de conector pode criar ou adulterar dados para mostrar verificação, enquanto `ingest` abre o arquivo existente, acompanha a fonte e conserva progresso. Essa distinção precisa aparecer no livro porque um comando apropriado para demonstração pode ser inadequado para operação contínua.

O ingestor processa linhas completas. Se a aplicação está no meio de escrever uma linha, o coletor espera uma passagem posterior. Isso evita interpretar uma metade como observação inteira, mas também significa que o fim de uma linha faz parte do contrato da fonte. Arquivos binários ou formatos multilinha exigem adaptadores apropriados; não podem ser tratados automaticamente como texto separado por quebra de linha.

O README informa que uma fonte ainda desconhecida começa no fim por padrão, enquanto `--from-start` expressa leitura do histórico. Essa escolha é relevante para implantação. Instalar um serviço e vê-lo ativo não prova que meses anteriores foram importados. Para P-2026-001, o operador precisa decidir se deseja capturar apenas novas ocorrências ou incluir uma amostra histórica já existente.

## Conta e permissões de serviço

`windows/forge-ingest-service.ps1` oferece ações de instalação, início, parada, status e logs. O script utiliza uma conta virtual de serviço e parâmetros de fonte, artefato, tenant e datasource. A configuração concreta merece leitura antes da instalação. Exemplos antigos que usam um parâmetro `-Db` não devem ser copiados quando o script atual organiza diretórios por outros parâmetros.

O serviço precisa ler a fonte e o artefato aprovado, escrever dados e estado, e acessar os segredos estritamente necessários. A conta virtual ajuda a separar o processo da sessão do usuário, mas não implica proibição automática de criar processos filhos nem ausência universal de acesso a outras pastas. O alcance real depende das ACLs e dos demais controles do ambiente.

Uma verificação de status usa a ação disponível no script. O exemplo não instala nem altera o serviço durante esta revisão editorial.

```powershell
.\windows\forge-ingest-service.ps1 status
```

O status precisa ser combinado com outros sinais. Podemos acompanhar a última observação lida, o último fato persistido e o último ACK central. Se o processo está ativo mas esses indicadores não avançam enquanto a fonte muda, precisamos investigar. Essa abordagem distingue saúde do processo e saúde do fluxo.

A figura mostra os diferentes progressos. O checkpoint da borda e o checkpoint da ponte não representam a mesma confirmação.

![A operação acompanha leitura da fonte, persistência de borda e confirmação central com marcadores distintos. {w=90%}](imagens/cap20-fluxo.png)

Observe que reiniciar o processo não avança nenhum marcador por si só. A recuperação precisa abrir os dados existentes, interpretar o estado salvo e retomar o estágio correto. Um reinício automático pode melhorar disponibilidade, mas também repetir o mesmo erro indefinidamente se a causa não for corrigida.

## O checkpoint segue a persistência

O ingestor mantém um sidecar `<db>.ingest-state` para progresso. O desenho descrito grava o deslocamento depois de persistir os fatos. Isso estabelece entrega pelo menos uma vez: uma queda entre persistência e atualização de estado pode causar releitura. A alternativa de avançar o offset antes de persistir criaria uma janela de perda, pois a recuperação acreditaria que a observação já foi consumida.

A releitura precisa ser considerada na identidade dos fatos e nos efeitos posteriores. Não basta dizer que tudo será automaticamente deduplicado por uma chave genérica. Devemos verificar a identidade de origem que o ingestor produz, o tratamento no arquivo de borda e a idempotência da ponte central. Cada fronteira pode observar uma repetição diferente e precisa de um contrato próprio.

O ACK central acrescenta outro checkpoint. Um fato pode estar durável na borda e ainda não ter sido aceito no servidor. Nesse caso, o operador não deve apagar o arquivo local apenas porque o ingestor avançou. A retenção de borda precisa considerar o progresso de entrega, o tempo de recuperação e o espaço disponível.

## Rotação e truncamento da fonte

Rotação pode substituir o arquivo por outro com o mesmo caminho. Truncamento pode reduzir seu tamanho. O coletor precisa reconhecer esses eventos e decidir como acompanhar a nova origem física sem perder a identidade lógica do datasource. File ID ou inode e deslocamento são ferramentas para esse acompanhamento, mas cada sistema de arquivos e padrão de rotação pode trazer condições específicas.

Uma rotação por renomeação permite que um processo ainda mantenha o arquivo antigo aberto. Uma rotação por cópia e truncamento tem outra janela de comportamento. Não devemos prometer que qualquer sequência de alterações será detectada atomicamente e drenará todos os bytes antigos sem verificar o adaptador. O procedimento de homologação deve reproduzir o padrão usado pela fonte real.

Para P-2026-001, podemos preparar uma fonte sintética com protocolo, aprovação e retificação, rotacionar entre as etapas e conferir quais observações chegaram. O teste precisa considerar queda antes e depois de persistência, além de mudança de arquivo. Não basta simular uma parada limpa, pois ela pode salvar estado que uma interrupção abrupta não salvaria.

## Instalação e recuperação precisam de registro

Antes de instalar, registre a versão do binário, o artefato, a âncora de confiança e a configuração de identidades. Prepare diretórios e permissões com o mínimo necessário. Defina como os segredos serão disponibilizados ao serviço e como o operador observará erros sem imprimir conteúdo sensível. O procedimento deve usar uma instância de teste antes de apontar para dados reais.

Na recuperação, verifique espaço em disco e integridade dos arquivos antes de retomar. Um backup de borda precisa incluir os sidecars e as dependências de chave conforme a política, em uma fotografia coerente. Copiar apenas o `.hdb` enquanto o serviço escreve pode não preservar o par de estado necessário. O contrato da ponte já enfatiza a fotografia privada para exportação; backups precisam de raciocínio semelhante.

A retenção deve equilibrar capacidade e recuperação. Manter tudo indefinidamente pode esgotar o disco. Apagar cedo demais pode eliminar fatos ainda não entregues ou observações em quarentena. A política deve explicitar critérios diferentes para dados reconhecidos, dados confirmados no servidor e conteúdo que aguarda interpretação. Uma única regra de idade pode ser insuficiente para todos os destinos.

## Exercício com solução comentada

O serviço está ativo, o deslocamento da fonte avançou e o arquivo de borda cresceu. O painel central não mostra a retificação. Um operador reinicia o serviço de ingestão várias vezes. Explique qual fronteira deve ser investigada e por que o reinício pode não resolver.

Os sinais sugerem que leitura e persistência de borda avançaram. Precisamos investigar a ponte, sua autenticação, validação de contrato e último ACK central, além do progresso da projeção do painel. O ingestor pode estar saudável enquanto a entrega central falha. Reiniciá-lo não corrige uma credencial inválida nem faz uma projeção atrasada alcançar o evento.

A solução começa pela identidade do fato de retificação. Verificamos sua existência na borda, a tentativa de envio, a confirmação central e a aplicação na projeção. Se o ACK existe, a investigação segue para consulta e projeção. Se não existe, segue para transporte e validação. Essa sequência reduz mudanças desnecessárias e preserva o material necessário para explicar a falha.

## Um roteiro de operação para a fonte sintética

O primeiro passo é fixar a intenção da leitura. Uma fonte de demonstração com linhas antigas deve usar a opção apropriada para histórico quando esse for o objetivo. A leitura padrão no fim pode ser correta para uma fonte já operacional, mas parecer falha para quem espera importar a amostra inteira. O procedimento de instalação precisa indicar esse comportamento antes de avaliar se o serviço está funcionando.

Em seguida, confira identidades e caminhos. Tenant, datasource, sensor, artefato e diretórios de dados precisam corresponder ao ambiente de teste. O serviço não deve herdar acidentalmente valores da sessão interativa do desenvolvedor. Configuração de máquina, permissões e acesso aos segredos devem ser verificados sob a conta que realmente executará o processo.

### Disco cheio

Se o disco não aceita novos dados, a ingestão não pode avançar o checkpoint como se tivesse persistido fatos. O operador precisa observar o erro e preservar a fonte enquanto recupera espaço conforme a política. Apagar arbitrariamente arquivos de borda ou quarentena pode eliminar material ainda necessário. O plano de capacidade deve prever crescimento, alertas e ação antes da exaustão.

Reiniciar automaticamente um processo com disco cheio tende a repetir a mesma falha. A política de recuperação precisa diferenciar erro transitório e condição que exige intervenção. O processo ativo não é o único objetivo: precisamos de progresso confirmado. Para P-2026-001, a retificação não pode receber uma aparência de entrega apenas porque o serviço voltou a ficar verde no painel.

### Permissões que mudam

Uma rotação pode criar um arquivo com ACLs diferentes. O serviço consegue ler o arquivo anterior e falha no novo. Esse caso exige testar o mecanismo de criação da fonte, não apenas conceder acesso ao arquivo existente durante a instalação. A conta precisa de permissões apropriadas nos objetos que surgirão, com escopo mínimo e sem ampliar acesso indiscriminadamente.

Artefatos e chaves também podem ficar indisponíveis depois de uma atualização. O diagnóstico deve identificar qual recurso falhou e qual configuração o processo tentou usar. Logs técnicos podem indicar caminho e motivo sem imprimir chave ou conteúdo bruto. O procedimento de suporte deve ser preparado antes de o operador enfrentar uma falha real sob pressão.

### Parada limpa e interrupção abrupta

Uma parada limpa pode salvar buffers e estado de modo diferente de uma queda de energia ou encerramento forçado. O ensaio precisa contemplar as janelas relevantes do checkpoint. Na primeira, a linha foi lida mas o fato ainda não foi persistido. Na segunda, o fato foi persistido mas o estado ainda não foi atualizado. A recuperação deve tratar cada situação conforme o contrato de entrega.

Para observar duplicatas, use identidades de origem e eventos centrais, não apenas contagem total. A repetição pode ser legítima no transporte e não deve duplicar o efeito administrativo. Um teste que verifica somente se a linha apareceu pelo menos uma vez não demonstra idempotência. O caso sintético permite reconhecer exatamente uma retificação lógica mesmo após várias tentativas.

### Atualização do serviço

Uma atualização precisa conservar dados e checkpoint. O novo binário deve ser compatível com os arquivos que encontrará ou exigir uma migração documentada. O instalador local procura caminhos de executáveis e trata particularidades de diretórios de build. A equipe deve registrar qual executável ficou associado ao serviço, pois uma compilação nova não altera automaticamente o caminho instalado.

Depois da atualização, uma amostra de controle pode verificar continuidade. O protocolo já existente deve permanecer acessível, e uma nova observação deve avançar o fluxo. Se o artefato também mudou, o aceite deve incluir a interpretação nova. Atualizar binário e conector simultaneamente pode dificultar atribuição de falhas; o procedimento precisa conservar versões e resultados para a investigação.

### Backup de borda

O backup deve capturar uma unidade coerente de dados e metadados. O objetivo pode ser recuperar o ingestor, exportar fatos pendentes ou investigar um incidente. Cada objetivo exige saber quais sidecars e chaves são necessários. Uma cópia que abre o arquivo mas perde a âncora ou o checkpoint pode não atender à recuperação pretendida.

O ensaio de restauração deve usar uma área isolada e verificar a leitura antes de habilitar entrega ao servidor. Caso contrário, uma cópia histórica pode reenviar fatos inesperadamente. A identidade de origem e a idempotência precisam continuar consistentes. O operador deve saber se está recuperando a mesma fonte ou criando uma nova fonte para investigação.

### O painel de operação

Um painel útil reúne progresso de leitura, persistência, entrega e projeção. Também mostra quarentena, erros e tempo desde a última atividade esperada. Se a fonte naturalmente fica silenciosa, ausência de atividade não significa falha. A regra de alerta deve considerar o comportamento da fonte, enquanto os marcadores ajudam a localizar onde parou um fluxo que deveria avançar.

O caso de P-2026-001 termina quando a retificação está identificada na origem, persistida na borda, confirmada no servidor e interpretada na projeção apropriada. Essas condições podem ocorrer em instantes diferentes. A operação explica as diferenças e conserva evidência do percurso, em vez de resumir toda a cadeia a um processo em execução ou a uma promessa de entrega sem perdas sob qualquer condição.

## Fontes e limites da implementação

Foram consultados localmente `D:/DEV/Heraclitus-Forge/rust/src/bin/ingest.rs`, `windows/forge-ingest-service.ps1`, `README.md` e `INTEGRATION_CONTRACT.md`. Não foi fixado hash Git do Forge. O exemplo Windows se apoia no script existente. Um procedimento systemd deve ser verificado separadamente no ambiente Linux, sem assumir que toda instrução mencionada em propostas está implantada. Não foram instalados serviços nem realizados testes de rotação nesta revisão editorial.
