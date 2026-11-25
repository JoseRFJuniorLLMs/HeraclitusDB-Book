# Projeções que podem ser reconstruídas com segurança

> “Só há duas coisas difíceis em Ciência da Computação: invalidar cache e dar nome às coisas.”
>
> — Frase atribuída a Phil Karlton

> “Um bom jogador tem sempre sorte.”
>
> — Frase atribuída a José Raúl Capablanca

Kleber Giordani encontrou a retificação na pasta, Gotardo viu aprovado no painel e Fred motinha pronunciou a palavra corrupção com solenidade de filme policial. Velho Satanico pediu que ninguém prendesse o banco antes de ouvir o índice. No escritório fictício, P-2026-001 continua sendo nosso processo de ensaio. A tela pode estar atrasada, a regra pode interpretar mal a retificação ou a projeção pode ter voltado incompleta de uma restauração. Cada hipótese pede uma investigação diferente; apagar arquivos agora só diminuiria nossas chances de saber qual delas ocorreu.

Esmyke abriu duas janelas: numa, os registros do log; noutra, a representação preparada para o painel. A projeção transforma eventos em algo útil à leitura: lista de pendências, grafo de relações ou índice textual. Esses resultados podem nascer das mesmas entradas sem serem a mesma estrutura. — A ficha pode estragar sem a pasta desaparecer — reconheceu Gotardo. Essa distinção permite reconstruir a representação quando ainda conservamos fonte e regras suficientes.


## A ficha de consulta como materialização da história

Gotardo põe uma ficha sobre a pasta do processo. Para responder rápido, alguém já resumiu os atos. Uma consulta faz coisa parecida quando usa um resultado preparado em vez de recalcular tudo. Chega a retificação, a pasta muda e a ficha ainda diz o anterior. Fred motinha consegue responder depressa; consegue também responder errado. Economizar leitura cria uma responsabilidade de atualização, e essa troca acompanha sistemas de eventos e muitos outros modelos de banco.

Chamamos essa preparação de materialização quando um resultado derivado passa a existir como estrutura consultável. A questão de engenharia é conservar a ligação entre o resultado preparado, a sequência de entrada e a regra que o produziu. Sem esse vínculo, reconstruir a ficha pode gerar um valor correto agora e ainda não explicar o que foi mostrado ontem.

## Visão materializada, watermark e cache

A ficha preparada é uma **visão materializada**: um resultado derivado conservado para consulta. O *watermark*, literalmente marca d'água, funciona aqui como marcador de progresso segundo o contrato do componente. Um **cache** guarda resultados para reutilizar; sua validade depende de chaves, versões e regras de expiração ou **invalidação**, que declara quando um resultado deixou de servir. Velho Satanico compara a invalidação a retirar da mesa a ficha vencida antes que alguém a use com confiança.

Se a projeção atingiu a posição 8 e o log atingiu a posição 10, há duas entradas de diferença, mas o impacto depende do conteúdo dessas entradas. **Defasagem** descreve essa distância observada, que pode ser medida por posições ou tempo conforme o objetivo. Na ficha de `P-2026-001`, omitir uma retificação é diferente de ainda não incorporar uma observação sem efeito no beneficiário.

## O contrato de uma projeção

No pacote Rust `heraclitus-views`, Esmyke encontra `View`, a abstração da projeção, e `ViewRegistry`, seu coordenador. Aplicar eventos, informar o maior LSN aplicado e recuperar estado fazem parte desse ciclo de vida. Uma função que transforma uma lista em tabela resolve só um pedaço. — E se a luz cair entre uma ficha e outra? — pergunta Gotardo. Precisamos saber como retomar, como resetar e quando a representação voltou a ter condições de responder.

Uma projeção do P-2026-001 pode começar com o estado protocolado, registrar a aprovação e depois marcar que existe retificação pendente de revisão. Esse comportamento é uma regra de domínio. Outra projeção pode mostrar apenas a última afirmação sobre o beneficiário. Ambas podem ser úteis, desde que seus nomes e contratos deixem claro o que representam. O log não escolhe automaticamente qual interpretação deve aparecer na tela.

Fred motinha quer chamar a reconstrução de rebobinar o filme. Kleber Giordani lembra que o elenco auxiliar pode ter mudado: um serviço externo devolve outro resultado, a regra consulta a hora atual, uma tabela de apoio foi atualizada. Reaplicar eventos nessas condições pode produzir outro estado. Para construir determinismo, precisamos preservar entradas e regras, registrar resultados externos relevantes ou fixar versões e contexto. A palavra imutável descreve o registro; não congela todas as dependências da interpretação.

## O marcador acompanha o conteúdo

Velho Satanico encontra `watermarks.json` marcando progresso alto ao lado de uma projeção vazia. — O velocímetro chegou; o carro ficou no backup. O *watermark* informa o maior LSN aplicado, mas precisa corresponder ao conteúdo restaurado. O JSON auxilia persistência e observação; não pode convencer a recuperação de que uma projeção vazia já contém o passado. Se ela confiar nessa promessa sem estado, pulará justamente os eventos necessários para reconstruí-lo.

Em `ViewRegistry`, a recuperação trata esse problema. Quando uma projeção não restaura um snapshot válido, o replay precisa partir do início aplicável. Quando restaura, o marcador do snapshot prevalece sobre uma cópia divergente do JSON. Esse detalhe é mais útil para a pessoa leitora do que uma promessa genérica de reconstrução perfeita. Ele mostra onde a consistência do estado derivado pode falhar e como o contrato procura fechar a lacuna.

A figura apresenta o par conteúdo e posição aplicada. As setas de recuperação dependem de validação; não basta existir um arquivo com o nome esperado.

![A projeção recupera conteúdo e posição aplicada juntos, depois reaplica a cauda necessária do log. {w=90%}](imagens/cap13-fluxo.png)

Restaurar traz de volta um estado já produzido. Fazer *replay* é reaplicar os eventos posteriores ao ponto restaurado. Esmyke marca a fronteira no desenho porque errar ali pode contar duas vezes ou esquecer uma entrada. Para a tela de Gotardo, isso pode virar pendência invisível ou efeito duplicado, mesmo com os registros originais intactos. A fidelidade da pasta não dispensa a conferência de quem reconstrói a ficha.

## Reconstruir exige procedimento

Esmyke prepara outra representação, separada da que atende consultas. Primeiro identifica projeção e versão, confere as entradas disponíveis e sua integridade, escolhe um corte e reconstrói. Kleber Giordani quer amostras e invariantes antes da promoção. Fred motinha pergunta se já pode atualizar a tela durante a obra. Mostrar uma projeção pela metade pode criar um estado enganoso; o procedimento precisa definir quando ela está validada e como substituirá a versão em uso.

O contrato `View` oferece uma ferramenta para essa validação. Uma view pode expor `state_hash`, um resumo BLAKE3 canônico do seu estado derivado, que precisa sair idêntico bit a bit depois de apagar tudo e reconstruir do LSN 0, independentemente do número de threads ou da arquitetura da máquina. Se a reconstrução produz outro resumo, a regra não é determinística, e nenhuma promoção deveria acontecer até se descobrir por quê. Fred motinha propôs comparar só a quantidade de linhas. Esmyke lembrou que duas fichas podem ter o mesmo número de linhas e beneficiárias diferentes.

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

Gotardo envia a retificação e espera vê-la. Sua expectativa é concreta, mesmo quando a arquitetura é assíncrona. O sistema pode aguardar a projeção, consultar uma superfície que já observe a confirmação ou informar que o painel ainda está em atualização. Cada saída depende do contrato. *Memtable* é uma estrutura de dados em memória. No HeraclitusDB, ela guarda tudo o que está acima do marcador das views, e as consultas fundem o resultado da memtable com o das views, eliminando duplicatas pelo LSN; o crate declara a leitura da própria escrita como requisito de correção, não como cortesia. Essa fusão vale para os caminhos que a usam, e o requisito mínimo de LSN continua sendo a forma explícita de exigir uma posição.

No repositório consultado, a gramática prevê um requisito mínimo de LSN. Seu efeito depende do backend responsável. Isso ajuda a impedir uma resposta apresentada como atual quando o requisito não foi alcançado. Não implica que toda projeção será sincronizada instantaneamente. Uma interface bem desenhada mostra a retificação aceita e informa que o painel consolidado ainda será atualizado, caso o contrato permita essa separação.

Quando duas projeções precisam compor uma resposta, o corte compartilhado merece atenção. O grafo pode ter aplicado a aprovação e o índice textual ainda não. O sistema deve escolher uma posição que ambos consigam sustentar ou recusar a leitura que exige mais. Usar o maior marcador entre eles produz uma falsa impressão de atualização completa. O menor progresso relevante é uma referência conservadora para determinadas operações coordenadas.

Projeções também ocupam memória, e a v3.0.5 passou a tratar isso como contrato. Cada índice estima seus bytes residentes, o servidor publica a métrica `heraclitus_index_resident_bytes` e pode aplicar um teto configurável. Com a política `reject_writes`, os appends de clientes recebem `RESOURCE_EXHAUSTED`, um erro que admite nova tentativa, enquanto a memória estiver acima do teto; escritas internas e replicação nunca são recusadas. Gotardo achou estranho um banco que recusa uma escrita. Velho Satanico achou estranho o contrário: um banco que aceita tudo até cair e depois não aceita mais nada.

## Evoluir a regra sem apagar a história

Uma nova versão da projeção pode corrigir um erro de consolidação. Isso não significa que os eventos antigos devam ser modificados. Podemos reconstruir com a regra corrigida e registrar qual versão produziu o resultado. Para comparar decisões, talvez seja necessário conservar a interpretação anterior junto com a nova. Essa estratégia permite explicar por que um painel antigo mostrava determinada informação e por que o painel corrigido mostra outra.

Na regra antiga de P-2026-001, qualquer retificação substituía logo o beneficiário. Na nova, uma aprovação existente exige revisão. Gotardo concorda com a mudança e Kleber Giordani faz a pergunta seguinte: — Como explicaremos a tela de ontem? Precisamos identificar a versão que produziu cada interpretação e testar retificações anteriores e posteriores à aprovação. Os eventos mantêm sua ordem; a regra mudou a leitura deles. A correção não deve fazer parecer que o comportamento sempre foi esse.

Também há limites materiais. Se eventos necessários foram eliminados por uma política autorizada, chaves foram destruídas ou anexos externos deixaram de existir, uma reconstrução pode ficar incompleta. A equipe deve informar isso em vez de preencher lacunas com valores convenientes. Retenção, disponibilidade de chaves e versões de regras participam da recuperabilidade do estado.

## Exercício com solução comentada

O exercício começa com a situação que Velho Satanico encontrou: depois de reiniciar, a projeção de contagem está vazia e `watermarks.json` anuncia 500. O log vai além disso. Fred motinha sugere começar em 501 para não repetir serviço. Explique por que essa economia pode eliminar o próprio conteúdo que queremos recuperar e o que precisa ser decidido antes de responder a consultas.

Kleber Giordani pede que Fred motinha mostre onde estão os resultados dos eventos até 500. Não estão na projeção vazia. O marcador, sozinho, não comprova que esse estado existe. Precisamos verificar se um snapshot válido foi restaurado. Sem ele, reconstruímos desde o início necessário. Com ele, o progresso da fotografia determina a cauda a reaplicar, inclusive se divergir do JSON auxiliar. Depois conferimos estado interno, amostras e invariantes antes de servir a representação.

Para P-2026-001, essa conferência deve encontrar protocolo, aprovação e retificação na interpretação apropriada. Velho Satanico acrescenta um cuidado anterior à reconstrução: zerar o marcador não reinicializa o estado interno da projeção. Também precisamos limpá-lo conforme o procedimento, para que resíduos de uma execução anterior não contaminem o novo cálculo.

## Ensaiar recuperação antes de precisar dela

Uma projeção reconstruível precisa de um ensaio que comece com estado derivado ausente ou inválido. Se o ensaio apenas reinicia uma aplicação com todos os arquivos íntegros, ele verifica um caminho mais fácil. O roteiro deve identificar quais artefatos são fonte e quais são derivados. Essa classificação evita que alguém apague o material necessário para reconstrução junto com o índice defeituoso.

Para P-2026-001, podemos produzir a projeção, conservar o log e criar uma cópia de teste sem o snapshot derivado. A recuperação deve refazer o protocolo, a aprovação e a retificação conforme a regra fixada. Esse procedimento deve ocorrer em uma instância isolada. Reconstruir sobre o único ambiente em uso sem plano de retorno amplia o risco operacional e dificulta comparar o resultado.

### Eventos que não alteram a representação

Gotardo registra uma observação que não altera o índice textual, mas muda a lista de pendências. Nem toda *view*, ou visão derivada, modifica conteúdo ao examinar cada evento. Ainda assim, seu progresso precisa significar que a entrada foi examinada e a regra decidiu não mudar nada. Caso contrário, uma visão que legitimamente ignora certos eventos poderia parecer atrasada para sempre. Examinar uma entrada e produzir uma linha são trabalhos diferentes.

Esse detalhe ajuda a explicar por que contagem e watermark não são a mesma medida. Uma projeção com dez linhas pode ter examinado milhares de eventos. Outra pode gerar várias linhas por evento. Comparar a quantidade de linhas ao LSN não demonstra integridade. O marcador precisa derivar do processamento do fluxo, enquanto o conteúdo deriva da regra de materialização.

### Interrupção entre snapshot e marcador

Persistir dois arquivos em passos separados cria uma janela de divergência. O snapshot pode estar mais recente que o JSON auxiliar ou o contrário. O código consultado orienta a autoridade pelo estado restaurado da view. A pessoa operadora não deve editar manualmente o marcador para fazê-lo alcançar o número que gostaria de ver. Essa alteração pode fazer a recuperação pular eventos que o conteúdo nunca recebeu.

Uma investigação deve conservar os arquivos originais e registrar quais foram lidos. Quando a recuperação recusa um snapshot, é útil conhecer a causa sem divulgar conteúdo sensível. A retomada desde o início pode ser correta, mas custosa. O planejamento de capacidade deve considerar esse cenário e definir se a aplicação atende leituras parciais, fica indisponível ou utiliza outra projeção pronta durante o processo.

### Atualização da aplicação durante replay

No meio do replay, Fred motinha anuncia uma versão nova da aplicação. Esmyke segura a atualização: misturar uma parte reconstruída pela regra antiga e outra pela nova dificulta comparação e reprodução. O procedimento deve fixar a versão e o corte. A implantação pode aguardar, cancelar e reiniciar ou manter uma versão dedicada até concluir. A escolha é operacional; o requisito é conseguir explicar qual regra produziu o conjunto inteiro.

Dependências externas merecem o mesmo cuidado. Uma tabela auxiliar de classificação pode mudar enquanto eventos antigos são reaplicados. Se a interpretação depende dela, precisamos de uma versão fixa ou de resultados auxiliares preservados. A reconstrução responsável identifica essas dependências em vez de atribuir todo o determinismo ao armazenamento append-only.

### Publicação da representação nova

O replay termina e o escritório continua recebendo eventos. Gotardo pergunta se a nova projeção já é atual. Só reconstruir até um corte não garante isso: precisamos decidir como aplicar a cauda e coordenar a troca com as consultas. A infraestrutura disponível orienta a escolha. A posição publicada deve ser verdadeira, e quem consulta não pode receber uma mistura incoerente das duas versões apenas porque a equipe correu para terminar a manutenção.

Na projeção de P-2026-001, uma comparação de amostra deve conferir vínculos, estado de revisão e referência à aprovação. Uma contagem agregada pode acompanhar essa comparação, mas não substituí-la. Processos sem retificação, com retificação anterior e com retificação posterior à aprovação exercitam regras distintas. Esses casos revelam erros que uma amostra composta apenas por protocolos simples não mostraria.

### Retenção e custo de reconstrução

O tempo de replay cresce com o material necessário e com o custo da regra. Checkpoints podem reduzir o trecho a percorrer, mas trazem o custo de armazenar e validar snapshots. A retenção precisa definir quais checkpoints e eventos permanecerão disponíveis. Um checkpoint sem o trecho posterior pode representar apenas um passado; um trecho sem a regra compatível pode não reconstruir o mesmo resultado.

Velho Satanico escreve dois objetivos no procedimento: voltar a atender rapidamente e reproduzir uma interpretação histórica. Eles se sobrepõem, mas pedem materiais diferentes. O primeiro pode exigir snapshots e coordenação; o segundo, regras antigas e suas dependências. Kleber Giordani devolve a ficha ao processo com a versão identificada. A expressão reconstruível ganhou conteúdo: sabemos o que conservar, o que verificar e em quais condições a representação pode voltar.

> **Lance de Kleber.** A tabela de classificação de um torneio é uma projeção, e das mais traiçoeiras. O critério de desempate Buchholz soma os pontos dos adversários que você enfrentou; por isso, seu desempate muda enquanto você toma café, porque os antigos adversários continuam jogando. Nenhum lance seu foi alterado; a interpretação derivada avançou. Quando a tabela pendurada na parede fica desatualizada, o árbitro não apaga resultados para fazê-la bater: recalcula a partir das partidas registradas. Fred motinha passou uma rodada inteira torcendo pelos adversários que o haviam derrotado. Foi o gesto mais altruísta do campeonato, e o motivo era o Buchholz.

## Fontes e limites da implementação

O [ciclo de vida das views](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-views/src/lib.rs) sustenta a discussão sobre `View`, `ViewRegistry`, recuperação e marcadores. A releitura de 25 de novembro de 2026 usou a release v3.0.6, commit `51aa95e4b30cbc383c720666ae51934a89b598b9`; a fusão da memtable está documentada em `crates/heraclitus-memtable/src/lib.rs`, e o teto de memória dos índices em `docs/md/RELEASE_NOTES_v3.0.5.md` e `docs/qualification/MEMORIA-INDICES-2026-10-21.md`. Os procedimentos de promoção e as regras administrativas são desenho didático. O roteiro de reconstrução é pseudocódigo, sem correspondência afirmada com um comando operacional existente. Não foi executada reconstrução nesta revisão.