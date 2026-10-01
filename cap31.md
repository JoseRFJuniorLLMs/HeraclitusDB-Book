# Reconstrua uma história e verifique uma prova no laboratório

Uma explicação sobre logs imutáveis só se torna útil quando conseguimos prever o comportamento de um sistema diante de uma alteração. Considere o processo sintético `P-2026-001`. Ele foi protocolado com a Pessoa A como beneficiária. Uma analista retificou o cadastro para a Pessoa B. Uma responsável aprovou o processo. Posteriormente, um agente produziu uma recomendação de revisão documental. A pergunta da auditoria não é apenas quem aparece no cadastro atual. Precisamos descobrir quem aparecia antes da aprovação, conservar a sequência de acontecimentos e perceber uma mudança indevida no arquivo de eventos.

Vamos investigar esse problema com um programa pequeno, executado localmente e sem conexão de rede. O laboratório acompanha o livro no diretório `exemplos`. Ele usa somente a biblioteca padrão do Python. Essa escolha permite observar cada etapa sem instalar um servidor, configurar um cluster ou obter credenciais. O programa é um modelo didático em memória. Não implementa o formato HRKL, não chama a API do HeraclitusDB e não demonstra a durabilidade física do produto. Seu propósito é tornar verificáveis as relações entre evento, projeção, corte histórico, raiz de integridade e prova de inclusão.


## Um pequeno programa para tornar as ideias observáveis

O laboratório reúne princípios estudados ao longo do livro: conservar acontecimentos, explicitar o corte, interpretar entradas e verificar um compromisso. A contribuição de uma experiência pequena é permitir acompanhar cada etapa com os próprios olhos. Alterar uma entrada, repetir uma entrega e mudar o corte tornam visíveis propriedades que uma explicação abstrata pode deixar distantes.

A árvore de Merkle do exercício retoma a contribuição do pesquisador Ralph Merkle, apresentada no capítulo de provas. A implementação é um modelo pedagógico independente. Seu valor está em mostrar como a folha, os valores intermediários e a raiz participam da verificação, sem atribuir ao programa a cobertura do produto real.

## JSONL, CLI, hash e assertiva

**JSON**, _JavaScript Object Notation_, é um formato textual de representação de dados. **JSONL**, ou JSON Lines, organiza um valor JSON por linha no uso deste laboratório. **CLI**, _Command-Line Interface_, é uma interface de linha de comando. Um **argumento** seleciona uma entrada ou opção de execução, como o corte da reconstrução. O arquivo de eventos e o parâmetro de corte possuem papéis diferentes.

**SHA-256** é uma função da família de hashes criptográficos que produz uma saída de 256 bits. **Hexadecimal** representa valores usando dezesseis símbolos; ver um hash em hexadecimal não modifica seu significado. Uma **assertiva** de teste compara o comportamento observado com uma condição esperada. O teste deve falhar quando alteramos o elemento relevante. Se mudamos o beneficiário de um evento e a prova continua aprovada, precisamos investigar se o cálculo realmente inclui esse campo e se a comparação usa uma raiz independente.

## Prepare um experimento que outra pessoa consiga repetir

O diretório contém `laboratorio.py`, `eventos.jsonl` e `test_laboratorio.py`. O primeiro arquivo implementa a reconstrução e as funções de integridade. O segundo contém os quatro eventos sintéticos. O terceiro verifica situações normais e falhas deliberadas. Nenhum arquivo contém informações de pessoas reais. Os nomes Pessoa A e Pessoa B representam valores de teste, e o identificador do processo não corresponde a um cadastro institucional.

Um interpretador Python 3.10 ou posterior permite executar os exemplos. A partir do diretório do livro, o comando seguinte lê a amostra e calcula a visão anterior ao LSN 3. No Windows, algumas instalações disponibilizam `py` em lugar de `python`; a diferença está no inicializador do interpretador, não no conteúdo do exercício.

```bash
python exemplos/laboratorio.py --corte 3
```

A saída é um objeto JSON. Seus campos incluem o estado reconstruído, a quantidade de eventos e uma raiz de integridade. A visão deve mostrar Pessoa B, estado `em_analise` e uma lista vazia de pareceres. O resultado não apresenta a aprovação porque o corte é exclusivo. A regra utilizada é `lsn < corte`. Portanto, um corte igual a 3 inclui os eventos 1 e 2. Essa convenção exige atenção quando traduzimos uma pergunta humana para uma fronteira de leitura.

O exercício não precisa escrever resultados sobre a amostra. É possível repetir a execução várias vezes sem modificar `eventos.jsonl`. Isso facilita a comparação entre pessoas leitoras e evita que o próprio experimento altere os dados que pretende verificar. Quando um exemplo requer modificações, utilizamos uma cópia em memória ou um arquivo separado. Preservar a amostra original é uma decisão de método, mesmo em um laboratório simples.

A figura apresenta dois caminhos que partem dos mesmos eventos. Um calcula uma visão de negócio. O outro calcula material de verificação. Observe que a projeção e a prova respondem perguntas diferentes.

![O mesmo conjunto de eventos alimenta a reconstrução de estado e a verificação de integridade. {w=90%}](imagens/cap31-fluxo.png)

Na reconstrução, o corte seleciona uma parte da história e o redutor aplica suas transições. Na verificação, todos os eventos da amostra participam da raiz, e uma prova permite conferir um evento escolhido. A figura não representa um protocolo de consenso nem uma assinatura institucional. Acrescentar essas propriedades exigiria componentes adicionais, cada um com seu contrato e seus testes.

## Leia eventos antes de interpretar o estado

Cada linha do arquivo `eventos.jsonl` é um objeto independente. O formato é conveniente para inspeção porque conseguimos ler uma sequência sem embrulhá-la em um grande vetor JSON. Entretanto, linhas separadas não tornam um arquivo imutável. Um editor pode alterá-lo. O laboratório usa esse fato para demonstrar detecção de mudanças, sem apresentar a extensão do arquivo como garantia de proteção.

O primeiro evento registra o protocolo. Vamos olhar apenas os campos essenciais para compreender a identidade e a transição.

```json
{"lsn":1,"id":"evt-001","processo":"P-2026-001",
 "ator":"protocolo","tipo":"protocolado",
 "dados":{"beneficiario":"Pessoa A"}}
```

O `lsn` indica a posição de entrega nesta sequência. O `id` identifica o acontecimento de negócio. O campo `processo` permite separar agregados. O `ator` registra uma identidade declarada pela amostra; ele não constitui autenticação criptográfica. O `tipo` determina a regra de aplicação, enquanto `dados` contém o conteúdo necessário à transição. Essa distinção evita uma conclusão perigosa: colocar o nome de uma responsável em um evento não prova que ela o produziu.

A retificação usa outro identificador e outra posição. Seu efeito é substituir o beneficiário na projeção. O evento de protocolo continua na amostra. Com isso, conseguimos explicar tanto o valor atual quanto o caminho que levou até ele. O armazenamento do laboratório é apenas um arquivo comum, mas a regra de reconstrução ilustra o modelo de acrescentar acontecimentos em lugar de reinterpretar silenciosamente o evento inicial.

Antes de reconstruir, `validar` verifica se os LSNs são inteiros positivos e estritamente crescentes, se os campos obrigatórios existem e se o tipo é conhecido. Também verifica os dados necessários a cada transição. Um evento de retificação sem beneficiário seria incompleto. Aceitá-lo como sucesso transformaria uma falha de entrada em uma visão enganosa. A validação ocorre antes da aplicação para que o erro tenha uma fronteira clara.

O esquema permanece propositalmente pequeno. Ele não valida certificados, políticas de autorização, versões de contrato ou retenção de dados. Em uma aplicação completa, essas verificações teriam de ser especificadas separadamente. O ganho pedagógico está em enxergar uma responsabilidade por vez. Um esquema pequeno que anuncia seus limites é mais útil do que um exemplo aparentemente completo que esconde as partes difíceis.

## Aplique um corte e acompanhe cada transição

O estado inicial é `inexistente`. Ao aplicar o protocolo, ele se torna `em_analise`, com Pessoa A como beneficiária. Ao aplicar a retificação, mantém o estado de análise e troca o beneficiário por Pessoa B. A aprovação muda o estado para `aprovado`. O parecer do agente acrescenta uma recomendação, mas não muda automaticamente a aprovação. Essa última regra representa uma escolha explícita do domínio do laboratório.

Podemos explorar o histórico com diferentes cortes. O comando seguinte inclui a aprovação porque permite aplicar os eventos com LSN 1, 2 e 3.

```bash
python exemplos/laboratorio.py --corte 4
```

A diferença entre os cortes 3 e 4 é uma transição de negócio, não uma diferença na precisão do relógio. O laboratório não utiliza horário de parede. Essa simplificação ajuda a perceber por que uma posição no log é adequada para delimitar um prefixo conhecido, enquanto uma data declarada por um produtor pode ter outras propriedades. Uma implementação distribuída precisa explicar como a posição foi atribuída e confirmada; o modelo em memória não resolve essa etapa.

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

Uma aplicação que recebe mensagens pode observar a mesma solicitação mais de uma vez. O produtor pode perder a resposta e reenviar o evento. Se cada entrega produzir um novo efeito de negócio, um parecer aparecerá duplicado ou uma aprovação poderá ser aplicada duas vezes. A propriedade desejada é a idempotência: uma repetição equivalente deve conservar o mesmo efeito.

No laboratório, a identidade de negócio usa `id`, independentemente do LSN de entrega. Para comparar duas entregas, o programa serializa o conteúdo sem o campo `lsn`. Um novo LSN com o mesmo identificador e o mesmo conteúdo é tratado como repetição. Se o conteúdo for diferente, o programa recusa a operação. Um identificador reutilizado para outra recomendação é uma contradição que exige investigação, não uma atualização silenciosa.

Essa escolha expõe uma decisão frequente em sistemas de eventos. A raiz de integridade é calculada sobre as entregas registradas, inclusive uma repetição eventualmente presente. A projeção aplica apenas uma vez o acontecimento equivalente. Portanto, igualdade da projeção não significa igualdade do log. Dois arquivos podem produzir o mesmo estado de negócio e ter raízes diferentes. Um auditor interessado em transporte e tentativas de envio precisa do log, enquanto a tela de acompanhamento pode preferir a visão deduplicada.

Há limites deliberados. O laboratório considera o identificador dentro do processo reconstruído e mantém o conjunto de identificadores em memória. Não oferece uma tabela persistente de deduplicação, controle de concorrência ou recuperação após reinício. Essas ausências ajudam a formular o próximo requisito de engenharia: qual componente conserva a decisão de deduplicar, e qual é sua relação com o commit? Sem responder a essas perguntas, a aplicação pode perder a idempotência justamente durante uma falha.

## Separe uma mudança nos bytes de uma mudança na confiança

Para calcular um resumo, o programa serializa os objetos com chaves ordenadas, separadores fixos, UTF-8 e recusa de valores numéricos especiais. Essa regra produz uma representação determinística para os objetos utilizados na amostra. Ela não pretende ser um padrão universal de canonicalização JSON. Dois sistemas independentes precisam concordar sobre números, Unicode e tipos antes de compartilhar hashes de estruturas arbitrárias.

O laboratório usa SHA-256, disponível na biblioteca padrão. O HRKL utiliza seus próprios contratos e BLAKE3 nas estruturas pertinentes. Uma raiz calculada pelo laboratório não pode ser utilizada como prova de um segmento HRKL. A troca do algoritmo no exemplo evita uma dependência adicional e preserva o objetivo didático, mas não cria compatibilidade de formato.

Cada folha recebe um prefixo diferente do prefixo dos nós internos. O programa combina os hashes em pares até chegar ao topo da árvore. Quando um nível tem quantidade ímpar de elementos, duplica o último hash para completar o par. A raiz final também inclui a contagem de eventos. Sem esse compromisso com a contagem, algumas convenções de duplicação poderiam tornar ambígua a diferença entre certos tamanhos de árvore.

Uma prova de inclusão contém a posição da folha, a quantidade total de folhas e os hashes irmãos necessários para reconstruir o caminho. O verificador combina o evento apresentado com esses irmãos e compara o resultado com uma raiz recebida como confiável. Isso permite conferir a inclusão sem receber todos os eventos. O custo cresce com a altura da árvore, e não com a leitura de todas as folhas, embora construir a árvore inicialmente ainda exija processar a amostra.

O programa demonstra a alteração de Pessoa B para Pessoa C apenas em uma cópia do segundo evento. A prova original deixa de corresponder à raiz original. Essa divergência indica incompatibilidade entre o conteúdo apresentado e o compromisso conhecido. Ela não identifica quem mudou o conteúdo nem distingue, sozinha, acidente, edição autorizada e adulteração maliciosa.

Existe um contraexemplo ainda mais importante. Se alguém altera o arquivo inteiro e calcula uma nova raiz, as provas da nova árvore passam quando comparadas com essa nova raiz. A matemática não descobre qual raiz deve ser aceita. Essa decisão depende de uma fonte externa de confiança, como uma assinatura verificada, uma âncora previamente conservada ou outro mecanismo adequado ao cenário. Integridade relativa a uma raiz e autenticidade dessa raiz são propriedades diferentes.

## Execute testes que possam derrubar uma hipótese

O arquivo de testes não depende de um banco em execução. Ele verifica cortes exclusivos, reprodução determinística, ausência de modificação da amostra, repetição equivalente e rejeição de repetição divergente. Também verifica ordens inválidas, dependência ausente, retificação após aprovação e tipos desconhecidos. Esses casos revelam o contrato do pequeno domínio antes de examinarmos a criptografia.

Para executar a suíte, usamos descoberta de testes no diretório de exemplos.

```bash
python -m unittest discover -s exemplos -p 'test_*.py' -v
```

Os testes de integridade cobrem árvores com uma, duas, três e quatro folhas, alteração do conteúdo, contagem incorreta e caminho com elementos excedentes. Um teste adicional mostra que uma árvore adulterada produz provas válidas para sua própria raiz e inválidas para a raiz original. Esse teste protege uma explicação, além de proteger código: ele impede apresentar uma verificação interna como se fosse autenticação externa.

Os resultados dessa suíte descrevem somente o laboratório. Eles não demonstram ausência de vulnerabilidades no HeraclitusDB, segurança do Python, qualidade de um HSM ou recuperação após queda de energia. Para esses objetivos, seriam necessários outros experimentos com falhas físicas, configurações registradas e evidências do produto. Delimitar a conclusão faz parte de construir um teste útil. Um teste sem conclusão delimitada convida a generalizações que seus dados não sustentam.

## Resolva três investigações sobre a mesma história

A primeira investigação pergunta qual era o beneficiário imediatamente antes da aprovação. Antes de executar, escolha o corte e explique a regra. Como a aprovação ocupa o LSN 3, usamos corte 3. Aplicamos os eventos 1 e 2, e a resposta é Pessoa B em análise. Usar corte 2 retornaria Pessoa A; usar corte 4 incluiria a aprovação. O raciocínio deve aparecer no relatório para que outra pessoa consiga conferir a fronteira escolhida.

A segunda investigação pergunta se uma recomendação repetida deve aparecer duas vezes. Acrescente em uma cópia da lista o evento de parecer com LSN 5, mesmo identificador e mesmo conteúdo. O resultado esperado contém apenas uma recomendação. Em seguida, mude o texto da cópia e mantenha o identificador. O programa deve recusar a reconstrução por conteúdo divergente. A resposta comentada é que repetição de entrega e revisão de conteúdo exigem contratos distintos; uma revisão válida precisaria de outro evento identificado.

A terceira investigação pergunta se uma prova que passa demonstra que o beneficiário está correto no mundo real. A resposta é negativa. A prova relaciona bytes a uma raiz; o próprio evento pode ter registrado uma informação incorreta. Para avaliar a correção do cadastro, precisaríamos de documentos de origem, regras de domínio e responsáveis pela verificação. Para avaliar a autenticidade da raiz, precisaríamos de confiança externa. O laboratório torna visível a diferença entre conservar uma afirmação e demonstrar seu conteúdo.

Ao terminar, registre em um pequeno relatório a versão do interpretador, o arquivo de amostra utilizado, o corte escolhido, o estado obtido e a raiz observada. Registre também quais propriedades ficaram fora do experimento. Essa disciplina transforma uma demonstração em algo revisável. O passo seguinte é transportar as mesmas perguntas para o produto: localizar o contrato real do registro, a fronteira de confirmação, o backend da consulta e o verificador apropriado, com versões e configurações identificadas.

## Fontes e continuidade do estudo

O código completo deste exercício está em `exemplos/laboratorio.py`, com amostra em `exemplos/eventos.jsonl` e verificações em `exemplos/test_laboratorio.py`. Ele foi produzido como material didático desta revisão. A biblioteca utilizada para os resumos é documentada pelo projeto Python em https://docs.python.org/3/library/hashlib.html. A documentação do módulo explica as funções disponíveis; o protocolo de árvore deste exercício é próprio do laboratório.

Para comparar o modelo didático com as decisões reais do HeraclitusDB, consulte `crates/heraclitus-log/src/v6/canonical.rs`, `crates/heraclitus-log/src/v6/merkle.rs` e `crates/heraclitus-query/src/backend.rs`, no snapshot local de 1 out. 2026, commit `e354a99c0651438981722600ddb5a0801a5c530d`. Esses arquivos tratam contratos diferentes dos adotados aqui. A comparação deve começar pelos bytes e pelas convenções, antes de tentar reaproveitar um resultado criptográfico.
