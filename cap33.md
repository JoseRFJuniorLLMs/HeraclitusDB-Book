# Reconstrua uma história e verifique uma prova no laboratório

> “O que não consigo criar, não compreendo.”
>
> — Richard Feynman, anotação em seu quadro-negro, 1988

> “Todo mestre de xadrez já foi um iniciante.”
>
> — Irving Chernev

Fred motinha distribuiu quatro cartões sobre a bancada: protocolo, retificação, aprovação e parecer do agente. Gotardo reconheceu o caminho de `P-2026-001`: `Pessoa A` aparecia primeiro; `Pessoa B` entrava na retificação. Kleber Giordani cobriu os dois últimos cartões com uma folha e perguntou quem constava ali antes da aprovação. A resposta parecia fácil. A dificuldade era fazer o programa responder à mesma pergunta e perceber quando alguém alterasse um cartão. Velho Satanico gostou da bancada: pela primeira vez em muitas páginas, ninguém poderia culpar a rede.

Vamos investigar com um programa pequeno, local e sem conexão de rede. O diretório `exemplos` acompanha o livro e usa somente a biblioteca padrão do Python. Não precisamos instalar um servidor, configurar um **cluster**, conjunto de nós coordenados, nem obter credenciais. A bancada é um modelo didático em memória: não implementa HRKL, não chama a API do HeraclitusDB e não demonstra a durabilidade física do produto. Ela permite observar eventos, projeções, cortes históricos, raiz de integridade e prova de inclusão sem esconder as etapas numa máquina maior.


## Um pequeno programa para tornar as ideias observáveis

Esmyke pede uma previsão antes de abrir o terminal. Qual estado cada corte deve produzir? O que acontece se repetirmos uma entrega? E se mudarmos o beneficiário numa cópia? Conservar acontecimentos, escolher o recorte, interpretar entradas e verificar um compromisso deixam de ser expressões abstratas quando conseguimos acompanhar cada passagem. O programa pequeno nos permite voltar ao ponto exato da discordância.

A árvore de Merkle do exercício retoma a contribuição do pesquisador Ralph Merkle, apresentada no capítulo de provas. A implementação é um modelo pedagógico independente. Seu valor está em mostrar como a folha, os valores intermediários e a raiz participam da verificação, sem atribuir ao programa a cobertura do produto real.

## JSONL, CLI, hash e assertiva

**JSON**, _JavaScript Object Notation_, é um formato textual de representação de dados. **JSONL**, JSON Lines, põe um valor JSON por linha neste laboratório. Gotardo compara as linhas aos cartões: podemos inspecionar um de cada vez. **CLI**, _Command-Line Interface_, é a interface de linha de comando; o **argumento** informa uma entrada ou opção, como o corte da reconstrução. O arquivo oferece a história, e o argumento diz qual recorte queremos consultar. Trocar um pelo outro muda o experimento.

**SHA-256** é uma função de hash criptográfico com saída de 256 bits. A representação **hexadecimal** escreve valores com dezesseis símbolos; ela não acrescenta uma camada de segurança ao resumo. Uma **assertiva** compara o observado com o esperado num teste. Kleber Giordani propõe mexer no beneficiário de uma cópia: se a prova continuar aprovada, vamos conferir se o campo entrou no cálculo e se a raiz usada na comparação veio de uma referência independente. Um teste que nunca se incomoda com nossa mudança merece uma pergunta difícil.

## Prepare um experimento que outra pessoa consiga repetir

Esmyke apresenta os três instrumentos: `laboratorio.py` reconstrói estados e calcula material de integridade; `eventos.jsonl` guarda quatro eventos sintéticos; `test_laboratorio.py` verifica situações normais e falhas deliberadas. O arquivo conserva os rótulos `Pessoa A` e `Pessoa B`, os mesmos da conversa. Não há dados de pessoas reais nem cadastro institucional. Gotardo pode explorar os cartões sem que ninguém tenha seu atendimento alterado.

Um interpretador Python 3.10 ou posterior permite executar os exemplos. A partir do diretório do livro, o comando seguinte lê a amostra e calcula a visão anterior ao LSN 3. No Windows, algumas instalações disponibilizam `py` em lugar de `python`; a diferença está no inicializador do interpretador, não no conteúdo do exercício.

```bash
python exemplos/laboratorio.py --corte 3
```

Na saída JSON, procure o estado reconstruído, a quantidade de eventos e a raiz de integridade. O corte 3 deve mostrar `Pessoa B`, estado `em_analise` e nenhum parecer. Fred motinha aponta os cartões que Kleber Giordani deixou visíveis: eventos 1 e 2. A aprovação, no LSN 3, fica de fora porque o corte é exclusivo: `lsn < corte`. Traduzir “antes da aprovação” para essa fronteira é parte do trabalho. O programa pode fazer exatamente o que pedimos e ainda responder a outra pergunta se escolhermos o corte errado.

Velho Satanico estabelece uma regra da bancada: trabalhar sobre cópias quando quisermos alterar algo. O exercício pode ser executado várias vezes sem modificar `eventos.jsonl`; não precisa gravar resultados sobre a amostra. Assim comparamos previsões sem descobrir, no meio da conversa, que cada pessoa está usando uma história diferente. Nas modificações, usamos uma cópia em memória ou um arquivo separado. Preservar a amostra é um cuidado de método, mesmo quando o laboratório cabe numa pasta pequena.

A figura apresenta dois caminhos que partem dos mesmos eventos. Um calcula uma visão de negócio. O outro calcula material de verificação. Observe que a projeção e a prova respondem perguntas diferentes.

![O mesmo conjunto de eventos alimenta a reconstrução de estado e a verificação de integridade. {w=90%}](imagens/cap31-fluxo.png)

Na reconstrução, o corte seleciona uma parte da história e o redutor aplica suas transições. Na verificação, todos os eventos da amostra participam da raiz, e uma prova permite conferir um evento escolhido. A figura não representa um protocolo de consenso nem uma assinatura institucional. Acrescentar essas propriedades exigiria componentes adicionais, cada um com seu contrato e seus testes.

## Leia eventos antes de interpretar o estado

Gotardo abre `eventos.jsonl` e lê uma linha por vez. Cada linha é um objeto independente; não precisamos envolver a sequência num grande vetor JSON para inspecioná-la. Ela também poderia editar o arquivo. A extensão JSONL não torna bytes imutáveis, assim como escrever “não apagar” na capa de uma pasta não instala uma fechadura. Usaremos essa possibilidade de edição para observar como uma mudança aparece na verificação.

O primeiro evento registra o protocolo. Vamos olhar apenas os campos essenciais para compreender a identidade e a transição.

```json
{"lsn":1,"id":"evt-001","processo":"P-2026-001",
 "ator":"protocolo","tipo":"protocolado",
 "dados":{"beneficiario":"Pessoa A"}}
```

Esmyke separa os campos no primeiro cartão. `lsn` é a posição de entrega na sequência; `id`, a identidade do acontecimento de negócio; `processo`, o vínculo que separa os agregados. O `tipo` escolhe a regra aplicada, e `dados` fornece o conteúdo da transição. Kleber Giordani interrompe no campo `ator`: ele declara uma identidade na amostra, não autentica criptograficamente quem escreveu. Uma etiqueta com o nome de Gotardo não demonstra que Gotardo produziu o registro.

Gotardo coloca a retificação ao lado do protocolo. Ela tem outro identificador e outra posição; troca a beneficiária na projeção, mas deixa o protocolo disponível. Assim podemos explicar o valor atual e o caminho até ele. O laboratório usa um arquivo comum. A regra de reconstrução ilustra acrescentar acontecimentos, sem reescrever silenciosamente o primeiro cartão para fingir que Pessoa B sempre estivera ali.

Antes de reconstruir, `validar` verifica se os LSNs são inteiros positivos e estritamente crescentes, se os campos obrigatórios existem e se o tipo é conhecido. Também verifica os dados necessários a cada transição. Um evento de retificação sem beneficiário seria incompleto. Aceitá-lo como sucesso transformaria uma falha de entrada em uma visão enganosa. A validação ocorre antes da aplicação para que o erro tenha uma fronteira clara.

O esquema permanece propositalmente pequeno. Ele não valida certificados, políticas de autorização, versões de contrato ou retenção de dados. Em uma aplicação completa, essas verificações teriam de ser especificadas separadamente. O ganho pedagógico está em enxergar uma responsabilidade por vez. Um esquema pequeno que anuncia seus limites é mais útil do que um exemplo aparentemente completo que esconde as partes difíceis.

## Aplique um corte e acompanhe cada transição

Percorra a bancada com Esmyke. Sem cartões aplicados, o estado é `inexistente`. O protocolo leva a `em_analise`, com `Pessoa A`; a retificação mantém a análise e troca para `Pessoa B`; a aprovação leva a `aprovado`. O parecer do agente acrescenta uma recomendação, sem alterar automaticamente a aprovação. Essa última regra pertence ao domínio escolhido para o laboratório. Uma sugestão do agente não recebe poder de decisão só porque chegou por último.

Podemos explorar o histórico com diferentes cortes. O comando seguinte inclui a aprovação porque permite aplicar os eventos com LSN 1, 2 e 3.

```bash
python exemplos/laboratorio.py --corte 4
```

Fred motinha compara os cortes 3 e 4 e aponta uma mudança de negócio: no segundo, a aprovação já foi aplicada. Não aumentamos a precisão de um relógio. O laboratório sequer usa horário de parede. A posição delimita um prefixo conhecido da história; a data declarada por um produtor pode responder a outra pergunta. Num sistema distribuído, ainda precisaríamos explicar como aquela posição foi atribuída e confirmada. Os quatro cartões não resolvem essa etapa.

Para compreender a lógica do redutor, observe a seleção que precede a aplicação. O trecho seguinte mostra a fronteira usada pelo programa; as regras de cada tipo aparecem no arquivo completo.

```python
for evento in eventos:
	if evento['lsn'] >= corte:
		continue
	if evento['processo'] != processo:
		continue
```

O filtro por processo impede misturar histórias de agregados diferentes. Isso ainda não constitui isolamento entre clientes de um serviço. O arquivo é local, e quem o lê já tem acesso a todos os eventos. Em um servidor, o filtro de consulta precisa operar junto com autorização, identidade do cliente e limites do armazenamento. Uma seleção correta em memória não demonstra que outra pessoa está impedida de ler o conjunto completo.

O redutor recusa uma retificação posterior à aprovação. Essa regra não é uma exigência universal do HeraclitusDB. Ela foi escolhida para mostrar que preservar história e validar transições são tarefas distintas. Uma aplicação real poderia permitir uma revisão formal mediante novos eventos de reabertura e aprovação. O ponto essencial seria conservar essa revisão e identificar sua autorização, em vez de alterar a aprovação anterior.

## Trate repetição sem aceitar contradição

Velho Satanico devolve à bancada um cartão que já estava lá. A resposta ao produtor pode se perder, e ele pode reenviar a mesma solicitação. Se cada entrega criar um efeito novo, o parecer aparecerá duas vezes ou uma aprovação poderá ser reaplicada. Queremos **idempotência**: sob o contrato definido, uma repetição equivalente conserva o mesmo efeito. Gotardo não precisa tratar uma segunda via de entrega como uma segunda decisão.

Fred motinha propõe comparar o identificador antes de contar pareceres. No laboratório, a identidade de negócio está em `id`, independentemente do LSN da entrega. Para comparar, o programa serializa o conteúdo sem `lsn`: outro LSN com o mesmo identificador e conteúdo é repetição. Se o conteúdo divergir, a operação é recusada. Corrigir o texto de uma recomendação enquanto fingimos retransmitir a anterior criaria uma contradição. A revisão precisa de sua própria identidade.

Kleber Giordani faz duas contagens: entregas no registro e acontecimentos aplicados à projeção. A raiz de integridade inclui as entregas registradas, mesmo que uma delas seja repetida; a projeção aplica uma vez o acontecimento equivalente. Dois arquivos podem, portanto, produzir a mesma tela e ter raízes diferentes. O log atende à investigação de transporte e tentativas. A tela pode mostrar a visão deduplicada, sem repetições equivalentes. Nenhuma das duas contagens substitui automaticamente a outra.

O conjunto de identificadores fica em memória e vale dentro do processo reconstruído. Não construímos tabela persistente de deduplicação, controle de concorrência ou recuperação após reinício. Velho Satanico pergunta o que sobreviveria se encerrássemos o programa: essa pergunta já pertence ao próximo requisito. No produto real, precisamos saber quem conserva a decisão de deduplicar e como ela se coordena com o **commit**, a confirmação da operação segundo seu contrato. A idempotência não pode desaparecer justamente quando ocorre a falha.

## Separe uma mudança nos bytes de uma mudança na confiança

Para calcular um resumo, o programa serializa os objetos com chaves ordenadas, separadores fixos, UTF-8 e recusa de valores numéricos especiais. Essa regra produz uma representação determinística para os objetos utilizados na amostra. Ela não pretende ser um padrão universal de canonicalização JSON. Dois sistemas independentes precisam concordar sobre números, Unicode e tipos antes de compartilhar hashes de estruturas arbitrárias.

O laboratório usa SHA-256, disponível na biblioteca padrão. O HRKL utiliza seus próprios contratos e BLAKE3 nas estruturas pertinentes. Uma raiz calculada pelo laboratório não pode ser utilizada como prova de um segmento HRKL. A troca do algoritmo no exemplo evita uma dependência adicional e preserva o objetivo didático, mas não cria compatibilidade de formato.

Cada folha recebe um prefixo diferente do prefixo dos nós internos. O programa combina os hashes em pares até chegar ao topo da árvore. Quando um nível tem quantidade ímpar de elementos, duplica o último hash para completar o par. A raiz final também inclui a contagem de eventos. Sem esse compromisso com a contagem, algumas convenções de duplicação poderiam tornar ambígua a diferença entre certos tamanhos de árvore.

Uma prova de inclusão contém a posição da folha, a quantidade total de folhas e os hashes irmãos necessários para reconstruir o caminho. O verificador combina o evento apresentado com esses irmãos e compara o resultado com uma raiz recebida como confiável. Isso permite conferir a inclusão sem receber todos os eventos. O custo cresce com a altura da árvore, e não com a leitura de todas as folhas, embora construir a árvore inicialmente ainda exija processar a amostra.

Kleber Giordani muda `Pessoa B` para `Pessoa C` apenas numa cópia do segundo evento. A prova original deixa de corresponder à raiz original. Kleber Giordani registra a conclusão com cuidado: o conteúdo apresentado é incompatível com o compromisso conhecido. A divergência não revela quem fez a mudança nem distingue, sozinha, acidente, edição autorizada e adulteração maliciosa. O laboratório percebe a diferença dos bytes; a investigação sobre o motivo exige mais elementos.

Fred motinha sugere um teste mais incômodo: alterar o arquivo inteiro e calcular outra raiz. As provas dessa nova árvore passam quando comparadas com a própria raiz nova. Não há defeito nessa matemática; falta decidir qual raiz devemos aceitar. Trocar o gabarito junto com as respostas não conserva a referência da avaliação. Precisamos de confiança externa: assinatura verificada, âncora previamente conservada ou outro mecanismo adequado. Integridade em relação a uma raiz e autenticidade dessa raiz são propriedades distintas.

## Execute testes que possam derrubar uma hipótese

Antes de discutir criptografia, Esmyke percorre os testes de domínio. Eles não precisam de banco em execução: examinam cortes exclusivos, reprodução determinística, preservação da amostra, repetição equivalente e recusa de repetição divergente. Também rejeitam ordem inválida, dependência ausente, retificação após aprovação e tipo desconhecido. Gotardo reconhece ali as regras dos cartões. A árvore pode estar calculada corretamente e, ainda assim, a aplicação interpretar a história de maneira errada.

Para executar a suíte, usamos descoberta de testes no diretório de exemplos.

```bash
python -m unittest discover -s exemplos -p 'test_*.py' -v
```

A suíte de integridade usa árvores de uma, duas, três e quatro folhas; altera conteúdo, erra a contagem e oferece um caminho com elementos excedentes. Também inclui a proposta de Fred motinha: a árvore adulterada tem provas válidas para sua raiz e inválidas para a original. Esse teste protege a explicação, além do código. Ele impede que um resultado matemático correto seja promovido, por distração, a uma autenticação externa que não ocorreu.

Os resultados dessa suíte descrevem somente o laboratório. Eles não demonstram ausência de vulnerabilidades no HeraclitusDB, segurança do Python, qualidade de um HSM ou recuperação após queda de energia. Para esses objetivos, seriam necessários outros experimentos com falhas físicas, configurações registradas e evidências do produto. Delimitar a conclusão faz parte de construir um teste útil. Um teste sem conclusão delimitada convida a generalizações que seus dados não sustentam.

## Resolva três investigações sobre a mesma história

Kleber Giordani retoma a pergunta do começo: quem era a beneficiária imediatamente antes da aprovação? Escolha o corte antes de executar. A aprovação ocupa o LSN 3, então o corte 3 aplica os eventos 1 e 2: `Pessoa B`, ainda em análise. Corte 2 mostraria `Pessoa A`; corte 4 já incluiria a aprovação. Mostre essa regra no relatório. A outra pessoa precisa conferir sua escolha, não adivinhar o que você quis dizer com “antes”.

Agora Velho Satanico devolve o cartão do parecer. Numa cópia da lista, acrescente o evento com LSN 5, mesmo identificador e mesmo conteúdo. Espere uma única recomendação na projeção. Depois mude o texto dessa cópia e conserve o identificador: o programa deve recusar a reconstrução. A resposta comentada separa entrega repetida de revisão de conteúdo. Uma revisão legítima precisaria de outro evento identificado; não seria uma retransmissão disfarçada.

Gotardo formula a terceira investigação: a prova aprovada demonstra que Pessoa B é a beneficiária correta no mundo real? Não. Ela relaciona bytes a uma raiz, e o evento pode ter registrado informação incorreta. A correção cadastral exigiria documentos de origem, regras do domínio e responsáveis pela verificação. A autenticidade da raiz exigiria confiança externa. Conservar uma afirmação e demonstrar seu conteúdo continuam sendo trabalhos diferentes, mesmo quando todos os testes da bancada passam.

Antes de recolher os cartões, anote a versão do interpretador, a amostra, o corte, o estado obtido e a raiz observada. Registre também as propriedades que ficaram fora do experimento. Kleber Giordani quer que outra pessoa consiga repetir o caminho; Fred motinha quer comparar as previsões que trocaram no início. Para levar as perguntas ao produto, localize o registro real, a fronteira de confirmação, o **backend**, componente que executa a consulta, e o verificador apropriado, com versões e configurações. A bancada termina aqui. O hábito de conferir a história pode acompanhar você no próximo sistema.

> **Lance de Kleber.** Kleber Giordani carrega um tabuleiro de bolso que cabe num envelope. As peças são pequenas, a madeira é barata e as regras são exatamente as do tabuleiro oficial. É nele que ela testa ideias no ônibus, antes de levá-las a uma partida que vale ponto. O laboratório deste capítulo é o tabuleiro de bolso do livro: pequeno, sem rede, com formato próprio e suficiente para observar o princípio antes da máquina maior. Fred motinha perguntou se, terminado o laboratório, já poderia se considerar um mestre. Kleber mostrou a epígrafe de Chernev e lembrou que ela funciona em uma direção só.

## Fontes e continuidade do estudo

O código completo deste exercício está em `exemplos/laboratorio.py`, com amostra em `exemplos/eventos.jsonl` e verificações em `exemplos/test_laboratorio.py`. Ele foi produzido como material didático desta revisão. A biblioteca utilizada para os resumos é documentada pelo projeto Python em https://docs.python.org/3/library/hashlib.html. A documentação do módulo explica as funções disponíveis; o protocolo de árvore deste exercício é próprio do laboratório.

Para comparar o modelo didático com as decisões reais do HeraclitusDB, consulte `crates/heraclitus-log/src/v6/canonical.rs`, `crates/heraclitus-log/src/v6/merkle.rs` e `crates/heraclitus-query/src/backend.rs`, na release v3.0.6, commit `51aa95e4b30cbc383c720666ae51934a89b598b9`, relida em 25 nov. 2026. O `AS OF LSN n` do motor usa a mesma fronteira exclusiva deste laboratório: o corte `n` inclui os LSNs menores que `n`. Esses arquivos tratam contratos diferentes dos adotados aqui. A comparação deve começar pelos bytes e pelas convenções, antes de tentar reaproveitar um resultado criptográfico.
