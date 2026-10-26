# Operar a ingestão como serviço e recuperar seu progresso

Fred motinha fez uma demonstração perfeita. As mensagens cruzaram a rede, o painel respondeu e ele fechou o terminal para comemorar. Na manhã seguinte, Gotardo procurou a retificação da madrugada. O coletor havia encerrado o expediente junto com Fred.

Velho Satanico escreveu no quadro uma frase sem poesia: serviço precisa sobreviver à sessão de quem o iniciou. Esmyke acrescentou posições persistidas, novas tentativas, controle de pressão e observabilidade. Kleber Giordani quis identificar o ponto em que a origem entregara o evento e aquele em que o destino realmente confirmara sua admissão. Para `P-2026-001`, uma luz “ativo” não bastava se o progresso estivesse parado.

O capítulo acompanha a ingestão depois que desaparece o conforto da demonstração. Reinícios, duplicatas, atrasos e filas fazem parte da operação normal. O desenho deve revelar a última observação lida, a última escrita reconhecida e o efeito de repetir uma entrega. O rio não para quando o operador fecha o notebook; a infraestrutura tampouco deveria parar sem deixar explicação.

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

Na demonstração seguinte, Fred motinha fechou o terminal de propósito. O serviço continuou, e o painel mostrou quando fora a última confirmação. Velho Satanico não chamou isso de prova de ausência de falhas; chamou de um começo decente de operação. Gotardo finalmente soube onde procurar quando a madrugada falasse com o sistema.

## Fontes e limites da implementação

Foram consultados localmente `D:/DEV/Heraclitus-Forge/rust/src/bin/ingest.rs`, `windows/forge-ingest-service.ps1`, `README.md` e `INTEGRATION_CONTRACT.md`. Não foi fixado hash Git do Forge. O exemplo Windows se apoia no script existente. Um procedimento systemd deve ser verificado separadamente no ambiente Linux, sem assumir que toda instrução mencionada em propostas está implantada. Não foram instalados serviços nem realizados testes de rotação nesta revisão editorial.
