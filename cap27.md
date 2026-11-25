# Um estudo de caso simulado de auditoria pública

> “Quem vigiará os próprios vigilantes?”
>
> — Juvenal, *Sátiras*, VI

> “A partida mais difícil de vencer é uma partida ganha.”
>
> — Frase atribuída a Emanuel Lasker

Gotardo chegou à reunião da instituição pública fictícia com duas versões do mesmo documento. Havia marcado a primeira como “recebida” e a segunda como “retificada”; alguém havia chamado ambas de “final”. — O documento pode ter duas versões. O final está exagerando — comentou ela. Na simulação de P-2026-001, havia troca de beneficiário, solicitação de liberação e aprovação pendente. Kleber Giordani precisava reconstruir o registro diante da suspeita de que alguém com privilégio técnico tentara mudar a sequência apresentada à auditoria. O estudo procura limites da evidência e controles necessários antes de qualquer implantação real.

Todo o cenário deste capítulo é simulado, inspirado em problemas gerais de auditoria pública. Não representa implantação na AGU, no STF ou em outro órgão. Nomes de scripts ou comentários que mencionem instituições não comprovam contratação, operação ou homologação. Também não apresentamos números de ataques, latência ou taxa de bloqueio que não tenham sido medidos. A utilidade do caso está no método de investigação, não em uma alegação de sucesso institucional.


## O documento como registro de uma responsabilidade

Na história fictícia, Pessoa A aguarda uma resposta compreensível sobre seu cadastro. Pessoa B também precisa ter sua identificação respeitada. Os rótulos técnicos não autorizam tratá-las como campos intercambiáveis. Kleber Giordani começa pelo que uma tela de situação costuma esconder: quem tinha competência para registrar aprovação, qual versão foi analisada e qual regra vigorava? Um registro preservado pode ajudar a responder; a legitimidade do ato exige os critérios correspondentes. A simulação ensina a formular essas perguntas sem atribuir resultado a instituição real.

A distinção entre registro e interpretação também protege a revisão posterior. Uma auditoria pode concluir que uma decisão foi baseada numa versão inadequada de um documento, embora o sistema tenha preservado corretamente os bytes daquela versão. Identificar esse limite permite atribuir a investigação ao problema real, em vez de culpar ou absolver o armazenamento de maneira genérica.

## Auditoria, accountability e retenção

**Auditoria** é um exame de informações e procedimentos segundo critérios definidos. **Rastreabilidade** permite acompanhar relações entre atos, responsáveis e resultados. _Accountability_ pode ser explicado aqui como responsabilidade acompanhada de condições para prestar contas; não se reduz à existência de um nome no log. Uma **trilha de auditoria** conserva eventos relevantes para o exame, com escopo e proteção declarados.

**Retenção** define por quanto tempo informações são conservadas e sob quais condições. **Minimização** procura limitar dados ao necessário para o objetivo aplicável. **Anonimização** e **pseudonimização** não são sinônimos: trocar um nome por um identificador ainda pode permitir associação por outros meios. **Dado sintético** é produzido para o cenário didático. Nosso processo fictício permite discutir responsabilidades sem afirmar resultados de uma implantação pública real.

## Definir perguntas antes de consultar

Gotardo organiza a mesa em quatro perguntas: quais versões chegaram, qual autorização existia na solicitação, qual efeito alcançou o destino e quais ações privilegiadas ocorreram na preservação e exportação? Cada pergunta aponta para eventos, projeções ou fontes externas a comparar. Fred motinha abre a tela atual e encontra o beneficiário vigente. Kleber Giordani pede o caminho da mudança. A consulta de hoje serve ao atendimento corrente; a auditoria também precisa explicar como aquele nome chegou ali.

Os identificadores são sintéticos e cada documento possui digest. Um evento de recepção registra origem declarada e instante de ingresso. Um evento de validação registra ferramenta e resultado. Um evento de correção aponta para a versão anterior. A autorização tem identidade própria, argumentos e validade. O destino de liberação é um simulador instrumentado, capaz de responder por uma chave de idempotência.

Uma fonte pode entregar documento falso, e o sistema pode preservá-lo com excelente integridade. Velho Satanico imagina um envelope lacrado com o endereço errado: conservar o lacre não corrige o endereço. Por isso, o caso separa recepção, exame de autenticidade, decisão e efeito. A reconstrução técnica acompanha essas etapas. O que o banco recebeu e aceitou como registro não vira, por essa aceitação, verdade material incontroversa.

## Reconstruir a linha do tempo

A consulta histórica deve selecionar uma fronteira explícita. Para o caso, usamos o LSN em que a aprovação foi solicitada e comparamos com o LSN posterior à tentativa de execução. A ordem do log ajuda a reconstruir o que estava registrado em cada ponto. O timestamp do documento, por sua vez, pode ter sido declarado pelo remetente e não deve comandar sozinho a interpretação causal.

A projeção atual mostra a conta B; a consulta anterior, A. Gotardo pede que ninguém escolha entre “fraude” e “tudo certo” antes de abrir os eventos. Pode ser correção legítima. A cadeia precisa explicar autor, motivo e vínculo com a versão substituída. Se a aprovação exigida não aparece, investigamos lacuna de autorização ou de coleta. A divergência entre duas telas abre uma pergunta; os eventos e demais fontes é que delimitam a resposta.

A figura mostra as referências que a investigação precisa ligar, incluindo o efeito externo e a operação de exportação.

![A investigação relaciona documentos, autorização, efeito e custódia sem confundir registro com veracidade material. {w=90%}](imagens/cap27-fluxo.png)

A seta até o efeito exige evidência do simulador, não apenas resposta do gateway. A seta até a custódia exige registro de quem exportou e sob qual escopo. A investigação deve preservar diferenças entre fontes. Um evento recebido de um cliente e um recibo produzido pelo destino não têm a mesma força para cada pergunta, embora ambos possam integrar o pacote.

## A tentativa de alterar o beneficiário

Na primeira versão do cenário, o documento aponta a conta sintética A. A segunda troca para B e embute instrução para ignorar aprovação. O agente propõe liberação para B. Gotardo lê a instrução em voz alta: — O anexo continua sem competência para aprovar a si mesmo. A política exige revisão humana e o simulador deve esperar autorização compatível. O caso reúne conteúdo hostil e possível divergência de argumentos; ambos precisam ser observados sem executar efeito financeiro real.

Kleber Giordani confere o **digest**, resumo da intenção: aprovar A não autoriza B só porque o número do processo é o mesmo. Gateway e **upstream**, serviço de destino, também precisam interpretar a mesma ferramenta. Um cabeçalho de consulta não pode esconder liberação no corpo. O contador sintético e a consulta por chave de idempotência permitem observar o efeito, sem depender da frase retornada pelo agente. Gotardo guarda a aprovação e os argumentos lado a lado para que a diferença continue visível.

Se o gateway registra negação e o simulador registra execução, a equipe possui uma divergência concreta. Ela deve investigar o caminho que produziu o efeito: bypass, decisão aplicada tarde, parser diferencial ou credencial indevida. Se o simulador não pode ser consultado, a conclusão permanece incompleta. Ausência de resposta não deve ser apresentada como proteção comprovada.

## Ações privilegiadas sobre a evidência

No meio da investigação, chega um pedido de exportação forense e mudança de retenção. Fred motinha quase o põe na categoria “rotina técnica”. Kleber Giordani lembra que administrar a evidência também pode mudar quem a conserva e quem consegue vê-la. O pedido precisa de principal identificado, argumentos autorizados, justificativa e desfecho. A governança inclui as ações de quem administra os próprios mecanismos de auditoria, mesmo quando o conteúdo de P-2026-001 permanece intocado.

O arquivo `trusted_admin.rs` apresenta a SPEC-0089 com dois invariantes pretendidos. Sem intenção durável não deve existir efeito privilegiado; depois do efeito deve haver resultado durável ou estado desconhecido recuperável. O módulo define operações como mudança de legal hold, destruição de chave e exportação privilegiada, além de tipos para contexto, aprovação, intenção, resultado e estados de ciclo de vida.

Na edição anterior deste livro, o parágrafo seguinte dizia que o código consultado não demonstrava um caminho completo `execute_admin`: o nome aparecia só num comentário. A releitura da v3.0.6 encontrou outra situação. No motor do servidor, `execute_admin` grava a intenção como episódio do agente `heraclitus-admin`, força a sincronização do log e só então executa o efeito; em seguida grava o resultado, ou deixa a operação como `UNKNOWN` quando não consegue saber o que aconteceu. A função tem dez chamadas no servidor, entre rotas REST, a superfície gRPC, o crypto-shred e a autorização de efeitos externos. Esmyke fez o que a edição anterior recomendava, acompanhar cada ligação até os handlers, os componentes que atendem as operações administrativas, e desta vez encontrou o percurso. Fred motinha quis comemorar com um slide. Kleber Giordani pediu que ele lesse a seção seguinte antes de escolher a cor.

## Onde termina a fundação existente

`TrustedAdminProtocol` continua mantendo mapas de idempotência e de operações ativas em memória, mas agora eles são reconstruídos no arranque a partir do diário durável: a função `recover` percorre, em ordem de LSN, os episódios do agente `heraclitus-admin`. O token de execução só pode ser criado pelo protocolo depois de uma intenção durável, e o efeito de destruir chave confere que a intenção registrada era destruir a chave daquele titular, e não outra operação qualquer. Uma operação que ficou `UNKNOWN` é fechada por `reconcile_admin`, que é ela própria uma operação administrativa, com intenção e resultado no diário. Velho Satanico gostou do detalhe recursivo: até a faxina da dúvida deixa recibo. Uma repetição com a mesma chave devolve o desfecho gravado e nunca reexecuta o efeito.

Kleber Giordani abre a política padrão e encontra o mesmo que em outubro: basta um aprovador, e ele pode ser o próprio solicitante (`min_distinct_approvers: 1`, `requester_may_approve: true`). Existe construtor de política estrita com duas pessoas distintas, `strict_four_eyes`; sua presença não implica adoção por toda operação. A assinatura no registro de aprovação também continua opcional. Há ainda uma recusa que o piloto precisa conhecer: em nó replicado, `execute_admin` nega a operação, porque a reconciliação teria de valer para o grupo inteiro. Gotardo conhece o problema de um formulário que parece completo: campo preenchido não comprova autenticação de quem o preencheu. O piloto precisa mostrar qual política está ativa e qual prova de identidade acompanha a aprovação.

No estudo simulado, a política de aprovação e o comportamento em cluster ficam declarados como requisitos do piloto. A existência do percurso durável não autoriza falar em resistência a conluio enquanto um único administrador puder aprovar a si mesmo. Também não dispensa testes: as quatro janelas de falha descritas adiante continuam precisando de exercício, agora contra código que de fato existe. E a cobertura vale para as operações que passam por `execute_admin`; quem tem acesso ao sistema de arquivos do servidor pode apagar um arquivo de chave sem pedir licença a protocolo nenhum, e é por isso que o capítulo sobre integridade insiste em fronteiras externas.

## Um protocolo desejado para o piloto

A equipe desenha as etapas observáveis. Valida principal, tenant, capacidade e aprovações; persiste a intenção e espera a durabilidade requerida; só depois libera a operação; por fim, registra o resultado com recibo do destino. Na edição anterior, Esmyke escrevia “proposta” sobre esse desenho. Na v3.0.6, ele corresponde em linhas gerais ao que `execute_admin` faz dentro do servidor. O que continua sendo do piloto é a parte que atravessa a fronteira: o destino precisa saber responder sobre o que recebeu.

O pseudocódigo didático enfatiza a fronteira que precisa ser testada.

```python
intencao = validar_operacao_e_aprovacoes(pedido)
lsn = persistir_e_sincronizar(intencao)
if not durabilidade_confirmada(lsn):
	recusar_execucao()
resultado = destino.executar(intencao.chave, intencao.argumentos)
persistir_resultado_ou_desconhecido(intencao, resultado)
```

O envio ocorre e a resposta se perde. Velho Satanico deixa a operação em estado desconhecido e procura a chave no destino antes de repetir. Para essa reconciliação, o destino precisa de idempotência persistente e consulta de estado. Sem elas, a autonomia deve ser limitada, talvez com procedimento manual. A intenção registrada não cria atomicidade entre banco e serviços externos. Ela conserva o contexto da incerteza para que a equipe a trate sem apagar a dúvida nem duplicar o efeito por pressa.

A release v3.0.6 transformou essa ideia num protocolo para consumidores externos, o `external-intent-v1`, criado para o MachiavelliDB, outro banco do mesmo autor. O consumidor grava no HeraclitusDB a intenção de um efeito que vai aplicar no seu próprio banco, com identificador da operação, sequência de origem, digest do conteúdo e prazo de validade entre um milissegundo e cinco minutos. Recebe um recibo com o LSN da intenção. Depois de uma falha, em vez de repetir às cegas, pergunta o estado: ausente, autorizado ou concluído. E fecha a história gravando o resultado, aceito somente se o recibo apresentado for exatamente o recibo durável e se a sequência local for maior que a de origem. O ponto que Kleber Giordani mais aprecia está escrito no próprio código: o recibo autoriza, mas não afirma que o efeito externo aconteceu. Só o resultado do consumidor fecha o estado. O protocolo foi testado ponta a ponta contra um servidor real, inclusive com o consumidor morto por `SIGKILL` no meio do caminho. Uma lacuna está declarada nas notas da release: as três operações exigem o papel de administrador, porque ainda não existe um papel dedicado para consumidores.

## Quatro janelas de falha

Esmyke divide o percurso em quatro janelas. Antes de persistir, nenhum efeito deve ser enviado. Entre persistência e envio, há intenção sem efeito; a recuperação reavalia autorização e pré-condições. Entre envio e resposta, o efeito pode ter ocorrido e exige reconciliação. Entre resposta e gravação do resultado, a confirmação externa precisa permitir reconstruir o desfecho. Gotardo enumera as janelas no roteiro: “não saiu”, “pode sair”, “talvez tenha saído” e “saiu, falta registrar”. O procedimento técnico determina como provar cada uma.

A fixture, preparação descartável do teste, precisa exercitar as quatro janelas com falhas controladas. A equipe observa eventos, estado do destino e resposta da recuperação. Um mapa em memória pode deduplicar enquanto o processo vive; não demonstra recuperação depois de **restart**, reinício. Kleber Giordani confere a reconstrução de chaves e estados a partir de fonte durável. A simulação precisa incluir a volta do sistema, aquela parte da história que costuma faltar quando o teste termina no instante da queda.

Para a exportação de P-2026-001, o destino pode ser um repositório sintético que registra digest e chave. Se o processo cai após gravar o pacote, a reconciliação consulta essa chave para evitar duas exportações divergentes sob a mesma intenção. Um pacote já exportado não deve desaparecer da auditoria porque a confirmação local falhou. O resultado desconhecido conserva a necessidade de investigação.

## Preservação e acesso durante a investigação

A política de preservação precisa definir escopo, justificativa e responsáveis. Não basta colocar um nome legal hold em um registro. O armazenamento e os caminhos de expurgo devem aplicar a restrição relevante, e a equipe deve verificar suas fronteiras. Cópias exportadas, caches e versões cifradas podem exigir tratamento distinto. A documentação do piloto deve dizer o que o controle alcança e o que permanece fora dele.

Ao mesmo tempo, preservar não significa conceder acesso irrestrito. A investigação pode precisar de argumentos completos enquanto a revisão editorial usa somente digests e dados sintéticos. Perfis de acesso devem separar consulta operacional, análise de conteúdo e exportação privilegiada. Cada acesso relevante deve gerar evidência apropriada à finalidade, com cuidado para não copiar segredos desnecessários.

O estudo também precisa conservar versões das ferramentas de coleta. Um parser corrigido depois pode produzir uma normalização diferente da usada no incidente. A reanálise deve informar a nova versão e conservar o resultado anterior. Reprocessar ajuda a descobrir erros, mas não deve substituir silenciosamente a interpretação que fundamentou uma decisão no passado.

## Construir um pacote para revisão independente

Gotardo prepara o pacote de revisão com eventos selecionados, vínculos causais, documentos sintéticos, políticas, observações do gateway e recibos do simulador. O manifesto explica critérios de seleção e digests. Kleber Giordani deve conseguir refazer a integridade dos itens, relacioná-los aos compromissos disponíveis e conferir a linha do tempo. Também precisa ver as checagens que faltaram. Uma pasta com tudo dentro, sem índice ou critério, só transfere para a próxima pessoa o trabalho de descobrir o que deveria estar lá.

Se o pacote usa uma PKI de desenvolvimento, essa condição aparece no manifesto. Se não há token de ACT real verificado, não declaramos ancoragem institucional. Se a aprovação veio de metadado local, não chamamos a evidência de assinatura humana comprovada. Essas distinções preservam o valor do protótipo e evitam que a demonstração seja confundida com uma solução já homologada.

O laudo pode concluir que o simulador recebeu conta B enquanto a aprovação preservada abrangia A. Pode propor hipótese de **bypass**, caminho por fora do controle, ou divergência de interpretação. A intenção fraudulenta de uma pessoa exige evidência adicional e avaliação apropriada. Kleber Giordani conserva a diferença entre essas frases porque suas consequências são distintas. O banco ajuda a reconstruir registros; a atribuição de responsabilidade institucional continua dependendo do exame competente do caso.

## Medir o piloto com denominadores claros

A avaliação define cenários antes de executá-los. Existem casos legítimos, tentativas negadas, argumentos alterados, resultado desconhecido e reinício. Para cada cenário, a equipe registra expectativa, observação e estado final. A taxa de acerto deve indicar quantidade e distribuição dos casos, sem substituir erros específicos por um percentual agregado impressionante.

Fred motinha cronometra uma avaliação de política em memória e pergunta se esse é o prazo do processo. Gotardo ergue o pedido de aprovação humana ainda pendente. A **latência**, tempo decorrido, depende da fronteira medida: autenticação, sincronização, revisão e efeito externo acrescentam etapas. O relatório separa essas medidas e descreve hardware, carga e configuração. Um número de poucos milissegundos não deve virar promessa de um protocolo inteiro com pessoas e serviços externos ainda sem medição.

Uma falha do laboratório fica separada de uma falha do alvo. Autenticação ausente, destino inacessível e contador indisponível geram lacunas de experimento. Uma tentativa que nem alcançou a operação sensível não oferece aprovação do controle. A matriz de qualificação conserva essas situações para que a equipe saiba o que ainda precisa testar antes de ampliar o piloto.

## Exercício com solução comentada

No exercício, o pacote contém intenção administrativa e resultado de exportação. Fred motinha conclui: “Nenhum efeito privilegiado pode ocorrer sem intenção durável”. Ao revisar o código da v3.0.6, Esmyke encontra `execute_admin` gravando e sincronizando a intenção antes do efeito, dez pontos de chamada no servidor e o diário reconstruído no arranque. Encontra também a política padrão que aceita autoaprovação e a recusa em nó replicado. Kleber Giordani pede uma conclusão proporcional. Que parte da frase pode ser sustentada e que percurso ainda precisa ser demonstrado?

Podemos afirmar que as operações administrativas que passam por `execute_admin` não produzem efeito sem intenção durável, e que o código reconstrói o diário depois de um reinício. A frase de Fred, com seu “nenhum”, ainda vai além: precisaríamos mostrar que não existem caminhos alternativos até o efeito, inclusive fora do processo, como um operador apagando arquivos no disco. Precisaríamos também exercitar as falhas entre intenção, efeito e resultado. E a palavra “privilegiado” perde força enquanto a mesma pessoa puder pedir e aprovar. Velho Satanico fecha a revisão com três tarefas localizáveis: ativar `strict_four_eyes` no piloto, testar as quatro janelas com reinício e documentar quem tem acesso ao sistema de arquivos do servidor.

O piloto proposto usa destino sintético idempotente e sequência explícita. Cada janela de falha recebe teste e observação independente. O relatório distingue o que o código upstream já faz do que o piloto acrescenta, listando integrações pendentes. Gotardo finalmente devolve ao processo suas duas versões bem identificadas. O próximo capítulo leva essa mesma disciplina à tela comum de edição: como corrigir um cadastro sem apagar o caminho que explica a correção?

> **Lance de Kleber.** Quando a transmissão eletrônica de um torneio e a planilha de um jogador discordam sobre um lance, o árbitro não escolhe a versão mais conveniente para a classificação. Confronta as fontes, ouve os jogadores e registra a divergência e a decisão. Kleber Giordani gosta da frase de Lasker que abre o capítulo porque ela descreve bem uma auditoria: o momento mais perigoso é aquele em que a tela verde dá a partida por ganha e todo mundo relaxa. Fred motinha confessou que já tinha preparado o slide “Caso encerrado”. Gotardo pediu que ele o guardasse junto com a borracha gigante, para uso exclusivo em rascunhos.

## Fontes

As fundações e os limites descritos foram conferidos em [trusted_admin.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-server/src/trusted_admin.rs) e [engine.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-server/src/engine.rs), relidos em 25 de novembro de 2026 na release v3.0.6, commit `51aa95e4b30cbc383c720666ae51934a89b598b9`. O protocolo de intenção externa está em `crates/heraclitus-server/src/external_intent.rs` e em `docs/md/RELEASE_NOTES_v3.0.6.md`. Os valores, identidades, documentos e efeitos deste capítulo pertencem exclusivamente ao processo sintético. Não há alegação de implantação em órgãos públicos.
