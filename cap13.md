# Projeções que podem ser reconstruídas com segurança

O processo P-2026-001 aparece aprovado no painel, mas a equipe de auditoria encontra uma retificação posterior. A hipótese inicial é corrupção do banco. Antes de descartar arquivos, precisamos perguntar qual estrutura alimenta o painel e até onde ela aplicou os eventos. Um painel pode estar atrasado, uma regra pode interpretar a retificação incorretamente ou a projeção pode ter sido restaurada de forma incompleta. Cada hipótese exige uma resposta diferente.

O log preserva registros. A projeção transforma esses registros em uma representação útil para determinado tipo de leitura. Uma lista de pendências, um grafo de relações e um índice textual podem derivar dos mesmos eventos, mas não são a mesma estrutura. Entender essa diferença permite reconstruir uma representação sem confundir sua perda com a perda da fonte necessária para reconstruí-la.


## A ficha de consulta como materialização da história

Uma consulta pode repetir todo o cálculo ou usar um resultado preparado. O problema não é recente nem exclusivo de sistemas de eventos: economizar trabalho de leitura costuma criar uma responsabilidade de atualização. Pense na ficha do processo sobre a pasta documental. Ela acelera a resposta porque alguém já resumiu os atos. Se chega uma retificação e a ficha ainda não mudou, a rapidez não elimina a divergência.

Chamamos essa preparação de materialização quando um resultado derivado passa a existir como estrutura consultável. A questão de engenharia é conservar a ligação entre o resultado preparado, a sequência de entrada e a regra que o produziu. Sem esse vínculo, reconstruir a ficha pode gerar um valor correto agora e ainda não explicar o que foi mostrado ontem.

## Visão materializada, watermark e cache

Uma **visão materializada** conserva um resultado derivado para consultas. Um _watermark_, ou marcador de progresso, informa a posição até a qual o processamento avançou, conforme o contrato daquele componente. Um **cache** guarda resultados para reutilização; sua validade depende de chaves, versões e regras de expiração ou invalidação. Uma **invalidação** declara que um resultado armazenado já não deve responder a determinada consulta.

Se a projeção atingiu a posição 8 e o log atingiu a posição 10, há duas entradas de diferença, mas o impacto depende do conteúdo dessas entradas. **Defasagem** descreve essa distância observada, que pode ser medida por posições ou tempo conforme o objetivo. Na ficha de `P-2026-001`, omitir uma retificação é diferente de ainda não incorporar uma observação sem efeito no beneficiário.

## O contrato de uma projeção

O crate `heraclitus-views` define a abstração `View` e o coordenador `ViewRegistry`. O contrato inclui aplicar eventos, informar o maior LSN aplicado e participar de recuperação de estado. Esses mecanismos formam um ciclo de vida. Não basta ter uma função que percorre eventos e produz uma tabela. A aplicação precisa saber como retomar, como resetar e quando uma representação está pronta para responder.

Uma projeção do P-2026-001 pode começar com o estado protocolado, registrar a aprovação e depois marcar que existe retificação pendente de revisão. Esse comportamento é uma regra de domínio. Outra projeção pode mostrar apenas a última afirmação sobre o beneficiário. Ambas podem ser úteis, desde que seus nomes e contratos deixem claro o que representam. O log não escolhe automaticamente qual interpretação deve aparecer na tela.

Para poder reconstruir, precisamos preservar entradas e regras suficientes. Se uma regra depende de um serviço externo cujo resultado muda, o replay pode gerar outro valor. Se depende da hora atual, pode produzir estados diferentes em cada execução. A solução é registrar o resultado externo quando ele for parte da decisão ou fixar a versão e o contexto necessários. Reconstrução determinística é uma propriedade construída, não uma consequência automática da palavra imutável.

## O marcador acompanha o conteúdo

O progresso de uma projeção é frequentemente chamado *watermark*, ou marcador de aplicação. No código consultado, ele informa o maior LSN aplicado. O arquivo `watermarks.json` auxilia persistência e observação, mas o estado restaurado precisa ser a autoridade para determinar o progresso efetivo. Um marcador alto ao lado de uma projeção vazia é perigoso: a recuperação pode presumir que eventos já foram processados e pular justamente o conteúdo ausente.

Em `ViewRegistry`, a recuperação trata esse problema. Quando uma projeção não restaura um snapshot válido, o replay precisa partir do início aplicável. Quando restaura, o marcador do snapshot prevalece sobre uma cópia divergente do JSON. Esse detalhe é mais útil para a pessoa leitora do que uma promessa genérica de reconstrução perfeita. Ele mostra onde a consistência do estado derivado pode falhar e como o contrato procura fechar a lacuna.

A figura apresenta o par conteúdo e posição aplicada. As setas de recuperação dependem de validação; não basta existir um arquivo com o nome esperado.

![A projeção recupera conteúdo e posição aplicada juntos, depois reaplica a cauda necessária do log. {w=90%}](imagens/cap13-fluxo.png)

Observe a diferença entre restaurar e reaplicar. Restaurar recupera um estado já produzido. Reaplicar percorre eventos posteriores ao ponto restaurado. Se o limite estiver errado, um contador pode contar duas vezes ou esquecer eventos. Para um painel administrativo, isso pode significar pagamentos duplicados ou pendências invisíveis, mesmo quando os registros originais continuam intactos.

## Reconstruir exige procedimento

Uma reconstrução segura começa pela identificação da projeção e de sua versão. Depois, verifica a disponibilidade e a integridade das entradas que serão utilizadas. Em seguida, escolhe um corte de reconstrução e produz uma nova representação separada da que atende consultas. Quando o resultado estiver validado, a aplicação pode promover a nova versão conforme seu procedimento. Essa abordagem reduz a exposição de estados parciais.

O plano a seguir é pseudocódigo de operação. Ele descreve critérios de promoção, sem afirmar que existe um comando de linha de comando com esses nomes.

```text
corte = selecionar_corte_confirmado()
nova = reconstruir(eventos_antes_de(corte), regra_fixada)
verificar_invariantes(nova)
comparar_amostra_com_historico(nova)
publicar_projecao(nova, corte)
```

Verificar invariantes significa conferir propriedades do domínio. Um processo não pode perder seu protocolo durante uma retificação. Uma aprovação deve manter a referência à decisão que a autorizou. O marcador da projeção deve corresponder ao conjunto aplicado. Comparar apenas a contagem total de linhas não detecta todas essas falhas: duas projeções podem ter o mesmo tamanho e conteúdos diferentes.

## Ler a própria escrita

Depois de enviar a retificação, o atendente espera vê-la na tela. Uma arquitetura assíncrona precisa explicar como essa expectativa será atendida. Há diferentes soluções possíveis: aguardar a projeção, consultar uma superfície que já observe a confirmação ou retornar explicitamente que a visualização está em atualização. Combinar memtable e índices é um mecanismo possível em caminhos específicos, mas não deve ser inventado como método universal de `ViewCoordinator`.

No repositório consultado, a gramática prevê um requisito mínimo de LSN. Seu efeito depende do backend responsável. Isso ajuda a impedir uma resposta apresentada como atual quando o requisito não foi alcançado. Não implica que toda projeção será sincronizada instantaneamente. Uma interface bem desenhada mostra a retificação aceita e informa que o painel consolidado ainda será atualizado, caso o contrato permita essa separação.

Quando duas projeções precisam compor uma resposta, o corte compartilhado merece atenção. O grafo pode ter aplicado a aprovação e o índice textual ainda não. O sistema deve escolher uma posição que ambos consigam sustentar ou recusar a leitura que exige mais. Usar o maior marcador entre eles produz uma falsa impressão de atualização completa. O menor progresso relevante é uma referência conservadora para determinadas operações coordenadas.

## Evoluir a regra sem apagar a história

Uma nova versão da projeção pode corrigir um erro de consolidação. Isso não significa que os eventos antigos devam ser modificados. Podemos reconstruir com a regra corrigida e registrar qual versão produziu o resultado. Para comparar decisões, talvez seja necessário conservar a interpretação anterior junto com a nova. Essa estratégia permite explicar por que um painel antigo mostrava determinada informação e por que o painel corrigido mostra outra.

No P-2026-001, a regra antiga substituía o beneficiário imediatamente após qualquer retificação. A regra nova exige uma revisão da aprovação já existente. A mudança altera a interpretação, não a ordem de entrada dos fatos. Uma migração deve tornar essa diferença visível e testar casos de retificação antes e depois de aprovação. O objetivo é corrigir o domínio sem fazer a auditoria acreditar que o comportamento sempre foi o mesmo.

Também há limites materiais. Se eventos necessários foram eliminados por uma política autorizada, chaves foram destruídas ou anexos externos deixaram de existir, uma reconstrução pode ficar incompleta. A equipe deve informar isso em vez de preencher lacunas com valores convenientes. Retenção, disponibilidade de chaves e versões de regras participam da recuperabilidade do estado.

## Exercício com solução comentada

Após reiniciar, uma projeção de contagem está vazia, mas `watermarks.json` informa 500. O log contém eventos até uma posição posterior. Um operador propõe continuar a partir de 501. Explique o risco e descreva a decisão correta antes de servir consultas.

O risco é pular os eventos que deveriam formar o conteúdo até 500. O marcador não pode provar que a projeção vazia contém esse estado. Primeiro, precisamos verificar se um snapshot válido foi restaurado. Se não foi, a projeção deve reconstruir desde o início necessário. Se foi, o progresso do snapshot determina a cauda a reaplicar, inclusive quando divergir do arquivo auxiliar.

Depois, devemos conferir uma amostra de processos e invariantes de contagem antes de promover a representação. Para P-2026-001, o protocolo, a aprovação e a retificação precisam aparecer na interpretação apropriada. A solução não consiste apenas em zerar um número: o estado interno da projeção também precisa ser resetado. Esse cuidado impede que resíduos de uma execução anterior contaminem a reconstrução.

## Ensaiar recuperação antes de precisar dela

Uma projeção reconstruível precisa de um ensaio que comece com estado derivado ausente ou inválido. Se o ensaio apenas reinicia uma aplicação com todos os arquivos íntegros, ele verifica um caminho mais fácil. O roteiro deve identificar quais artefatos são fonte e quais são derivados. Essa classificação evita que alguém apague o material necessário para reconstrução junto com o índice defeituoso.

Para P-2026-001, podemos produzir a projeção, conservar o log e criar uma cópia de teste sem o snapshot derivado. A recuperação deve refazer o protocolo, a aprovação e a retificação conforme a regra fixada. Esse procedimento deve ocorrer em uma instância isolada. Reconstruir sobre o único ambiente em uso sem plano de retorno amplia o risco operacional e dificulta comparar o resultado.

### Eventos que não alteram a representação

Nem todo evento modifica cada view. Um índice textual pode ignorar um evento que só altera uma relação, enquanto uma projeção de pendências o considera relevante. Mesmo quando o conteúdo não muda, o progresso precisa ter um significado coerente com o contrato. A view deve saber que examinou a entrada e decidiu não aplicar mudança, em vez de ficar permanentemente atrás por não ter linhas novas.

Esse detalhe ajuda a explicar por que contagem e watermark não são a mesma medida. Uma projeção com dez linhas pode ter examinado milhares de eventos. Outra pode gerar várias linhas por evento. Comparar a quantidade de linhas ao LSN não demonstra integridade. O marcador precisa derivar do processamento do fluxo, enquanto o conteúdo deriva da regra de materialização.

### Interrupção entre snapshot e marcador

Persistir dois arquivos em passos separados cria uma janela de divergência. O snapshot pode estar mais recente que o JSON auxiliar ou o contrário. O código consultado orienta a autoridade pelo estado restaurado da view. A pessoa operadora não deve editar manualmente o marcador para fazê-lo alcançar o número que gostaria de ver. Essa alteração pode fazer a recuperação pular eventos que o conteúdo nunca recebeu.

Uma investigação deve conservar os arquivos originais e registrar quais foram lidos. Quando a recuperação recusa um snapshot, é útil conhecer a causa sem divulgar conteúdo sensível. A retomada desde o início pode ser correta, mas custosa. O planejamento de capacidade deve considerar esse cenário e definir se a aplicação atende leituras parciais, fica indisponível ou utiliza outra projeção pronta durante o processo.

### Atualização da aplicação durante replay

Se a regra muda no meio da reconstrução, parte do estado pode ser produzida por uma versão e parte por outra. Esse resultado dificulta reprodução e comparação. O procedimento deve fixar a versão durante um replay e identificar o corte reconstruído. Uma implantação contínua precisa coordenar o trabalho, seja aguardando, cancelando e reiniciando, seja mantendo uma versão dedicada para concluir o processo.

Dependências externas merecem o mesmo cuidado. Uma tabela auxiliar de classificação pode mudar enquanto eventos antigos são reaplicados. Se a interpretação depende dela, precisamos de uma versão fixa ou de resultados auxiliares preservados. A reconstrução responsável identifica essas dependências em vez de atribuir todo o determinismo ao armazenamento append-only.

### Publicação da representação nova

Uma projeção reconstruída até um corte não é automaticamente atual. Enquanto o replay trabalhava, novos eventos podem ter entrado. Antes de promovê-la, o sistema precisa decidir como aplicar a cauda e como coordenar a troca com as consultas. A escolha depende da infraestrutura disponível. O requisito didático é que a posição publicada seja verdadeira e que uma consulta não veja uma mistura incoerente de versões.

Na projeção de P-2026-001, uma comparação de amostra deve conferir vínculos, estado de revisão e referência à aprovação. Uma contagem agregada pode acompanhar essa comparação, mas não substituí-la. Processos sem retificação, com retificação anterior e com retificação posterior à aprovação exercitam regras distintas. Esses casos revelam erros que uma amostra composta apenas por protocolos simples não mostraria.

### Retenção e custo de reconstrução

O tempo de replay cresce com o material necessário e com o custo da regra. Checkpoints podem reduzir o trecho a percorrer, mas trazem o custo de armazenar e validar snapshots. A retenção precisa definir quais checkpoints e eventos permanecerão disponíveis. Um checkpoint sem o trecho posterior pode representar apenas um passado; um trecho sem a regra compatível pode não reconstruir o mesmo resultado.

O backup deve declarar seu objetivo. Recuperar um serviço rapidamente pode exigir snapshots e estado de coordenação. Reproduzir uma interpretação histórica pode exigir versões antigas de regras e dependências. Essas necessidades se sobrepõem, mas não são idênticas. Para o caso contínuo, documentar o protocolo de recuperação ajuda a transformar a expressão reconstruível em uma capacidade demonstrável, com condições e limites claros.

## Fontes e limites da implementação

O [ciclo de vida das views](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-views/src/lib.rs) sustenta a discussão sobre `View`, `ViewRegistry`, recuperação e marcadores. A revisão consultada é `e354a99c0651438981722600ddb5a0801a5c530d`. Os procedimentos de promoção e as regras administrativas são desenho didático. Não foi executada reconstrução, nem foi assumida a existência do comando de reconstrução apresentado em versões anteriores deste capítulo.
