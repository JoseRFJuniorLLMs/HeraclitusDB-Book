# Hume e a execução de expressões sobre colunas

Fred motinha chegou com um slide: compilar para acelerar. Esmyke perguntou o que ele havia cronometrado. Ele contou desde abrir o arquivo até terminar o café. No laboratório fictício, a auditoria de P-2026-001 cresceu e passou a comparar muitos processos; uma expressão repetida por linha pode custar tempo de interpretação. Mas precisamos separar leitura, materialização, planejamento e execução. Se carregar o disco domina o trabalho, compilar o filtro não faz as pastas chegarem mais depressa.

Hume reúne componentes de representação intermediária e execução. Vamos acompanhar uma expressão até sua avaliação, com Esmyke examinando entradas e Kleber Giordani conferindo se os resultados permanecem iguais. Algumas partes estão implementadas, outras dependem de opção de compilação e outras pertencem ao desenho de arquitetura. Velho Satanico deixa uma cadeira para cada estágio: ter um compilador disponível não significa que toda consulta SQL ou de grafo passe automaticamente por ele.


## Hume como referência intelectual e nome de componente

David Hume, apresentado no capítulo sobre dependências, foi o filósofo escocês do século XVIII que investigou experiência, inferência e causalidade. Aqui o nome também identifica um componente de software. A ligação entre os dois pode servir como interpretação didática sobre transformar observações em resultados, mas não atribui ao filósofo uma teoria de compiladores nem comprova a origem oficial do nome do motor. [Referência histórica de Hume](https://plato.stanford.edu/entries/hume/), acesso em 1 out. 2026.

Graydon Hoare é um programador responsável pelo projeto e pela implementação inicial de Rust, linguagem desenvolvida depois com participação de uma comunidade. Sua importância para o leitor é ter contribuído para uma linguagem que combina controle de recursos com verificações de segurança de memória. Isso não significa que qualquer programa Rust esteja livre de falhas lógicas. [Registro de contribuição no projeto Rust](https://rust-lang.org/governance/people/graydon/), acesso em 1 out. 2026.

## AST, IR, JIT e ABI

Esmyke traduz a família de siglas antes de desenhar o filtro. **AST**, *Abstract Syntax Tree*, é a árvore de sintaxe abstrata: representa a estrutura da expressão. **IR**, *Intermediate Representation*, é uma forma intermediária entre análise e execução. **JIT**, *Just-In-Time*, compila durante a execução do sistema. **ABI**, *Application Binary Interface*, define a conversa em nível binário, incluindo passagem de argumentos e representação dos valores. Fred motinha já tem quatro siglas; agora precisa saber quem faz cada trabalho.

Beneficiário igual a Pessoa B, rótulo técnico de Pessoa B no nosso elenco fictício, é uma comparação cujo significado uma AST pode representar. Esse exemplo conceitual não afirma suporte a texto na IR numérica descrita adiante. Uma IR organiza operações; um caminho JIT pode gerar código executável para o conjunto suportado. Kleber Giordani pede o campo da versão histórica adequada. Nenhum compilador escolhe isso sozinho: o planejamento precisa fornecer entradas, tipos e recortes corretos.

## Por que representar uma expressão

Esmyke escolhe um filtro numérico: selecionar valores maiores que um limite. Podemos interpretar linha a linha, executar *kernels* — rotinas de processamento — sobre vetores ou compilar uma função especializada. Velho Satanico faz a pergunta que sobreviverá a todas as otimizações: as mesmas linhas foram selecionadas? Se o resultado mudou, economizar instruções produziu um erro. A semântica do filtro é o compromisso que cada caminho precisa manter.

O pacote Rust `hume-ir` usa uma IR linear em forma *Static Single Assignment*, ou atribuição única estática. Cada valor recebe uma definição. No quadro, Esmyke numera os resultados em vez de reaproveitar o mesmo nome para contas diferentes; assim, dependências e uso antes da definição ficam mais fáceis de verificar. Fred motinha tenta concluir que o banco inteiro virou imutável. A propriedade descreve essa representação de expressões, não todas as estruturas nem o plano completo.

Os tipos escalares conferidos são `I64`, `F64` e `Bool`. As operações incluem constantes, leitura de coluna, aritmética, comparação e lógica. `Function` contém número de colunas, instruções e valor retornado; `Builder` ajuda a construir a sequência. Esse conjunto permite estudar filtros e expressões escalares sem inventar instruções de ramificação ou agregação que não aparecem nessa enumeração.

Uma representação conceitual do teste pode deixar o carregamento, a constante e a comparação separados. O trecho é pseudocódigo SSA para explicar dependências; não é uma API Rust do projeto.

```text
v0 = coluna_inteira(0)
v1 = constante_inteira(100)
v2 = maior_que(v0, v1)
retornar v2
```

No pseudocódigo, `v0` carrega a coluna, `v1` define 100 e `v2` compara os dois. Cada valor aparece uma vez como resultado. Esmyke cobre a definição de `v1` com a mão e pergunta de onde viria o limite. O verificador precisa enxergar definições anteriores e tipos compatíveis antes de executar a comparação. A sequência representa dependências; ainda não é uma chamada da API Rust do projeto.

## Verificação antes da velocidade

Kleber Giordani chama `verify` de revisor da estrutura: ele confere numeração, uso após definição e compatibilidade de tipos. Essa revisão permite certas hipóteses no caminho compilado, mas não transforma qualquer entrada em coluna válida. Esmyke ainda precisa conferir tamanho e contrato dos dados. Se a função espera inteiros, um ponteiro existente não lhe dá licença para interpretar bytes de outra coluna como inteiros. Verificação da expressão e validade da entrada caminham juntas.

O interpretador de referência oferece uma forma de avaliar a IR. Ele é importante para comparar a semântica de caminhos otimizados. Se um passe remove uma expressão que parece inútil, precisamos verificar que o resultado continua o mesmo. A existência de passes em `passes.rs` não autoriza listar toda técnica conhecida de compiladores como se estivesse implementada no projeto.

A figura mostra dois caminhos de avaliação a partir de uma expressão verificada. O caminho compilado exige a opção e os tipos suportados; a figura não representa integração universal ao servidor.

![A expressão verificada pode seguir para interpretação ou para um filtro JIT opcional, com comparação de resultados. {w=90%}](imagens/cap16-fluxo.png)

Observe que a verificação antecede ambos os caminhos. Essa ordem protege a interpretação da estrutura da expressão. A comparação posterior serve para investigar equivalência dos resultados, sobretudo nos casos que costumam revelar diferenças, como limites numéricos e operações de ponto flutuante.

## O JIT que aparece no código

Esmyke encontra em `jit.rs` um filtro nativo baseado em Cranelift, disponível mediante a *feature* `jit`, uma opção de compilação. `JitFilter::compile` exige uma função válida com retorno booleano. O código gera um laço sobre as linhas e escreve uma máscara que indica quais sobrevivem ao filtro. Velho Satanico pede que a evidência seja descrita com esse alcance: um filtro JIT opcional para expressões suportadas, cuja integração ao percurso de cada consulta ainda precisa ser verificada.

Ao mesmo tempo, essa implementação não prova que qualquer consulta do servidor use o filtro. Precisamos verificar a ligação entre front-end, IR, plano físico e execução. Ter um módulo opcional e testes de um componente não é o mesmo que implantar um compilador geral para SQL, Cypher, travessias, agregações e GPU. A descrição deve preservar essas fronteiras.

Compilar tem custo inicial. Para poucas linhas, interpretar pode ser mais barato. Para uma expressão reutilizada sobre muitas linhas, o custo pode ser amortizado. Um limiar de promoção só deve ser recomendado depois de medição adequada. Também devemos considerar o tempo de compilação, a memória de código e a vida útil dos objetos que sustentam a função gerada.

## Colunas, máscaras e memória

O crate `hume-kernel` contém primitivas como buffers alinhados, vetores e vetores de seleção. Alinhamento favorece determinados acessos e instruções, mas não elimina todos os problemas de memória. Um kernel precisa saber tamanho, tipo e validade dos dados que percorre. A segurança do acesso depende dos contratos estabelecidos e das verificações do percurso.

A máscara funciona como uma lista de ficam e saem. Uma etapa posterior pode copiar só as linhas selecionadas ou levar a seleção adiante. Gotardo compara com marcar as pastas antes de tirá-las do armário. Isso pode evitar copiar imediatamente o conteúdo descartado, mas a vantagem depende da operação seguinte e da proporção escolhida. Se quase tudo fica, o custo da marcação e dos acessos também precisa entrar na avaliação.

No caso sintético, o filtro numérico pode ajudar a selecionar candidatos a análise, mas a aprovação e a retificação continuam exigindo regras que relacionem registros. Não devemos usar uma comparação escalar como substituta de uma regra administrativa. Hume pode executar partes de uma expressão; o domínio precisa definir quais expressões respondem à pergunta correta.

## Medir sem atribuir ganhos ao componente errado

Fred motinha exibe um tempo excelente para o JIT. Esmyke descobre que um caminho recebeu colunas prontas, enquanto o outro teve de ler e materializar tudo. Antes de atribuir ganho ao filtro, precisamos preservar dados, corte, expressão e resultados esperados. *Parse*, a análise da sintaxe, carregamento e execução devem ser medidos separadamente quando queremos entender o kernel. A comparação precisa começar na mesma porta para não premiar quem chegou de carona.

O arquivo de analytics distingue planejamento e execução em seu acesso à sessão. Essa observação ajuda a organizar experimentos, mas não fornecemos resultados de benchmark neste livro. Frequência da CPU, tamanho de cache, concorrência e distribuição dos dados influenciam o comportamento. Uma medição única com entrada favorável não sustenta promessa de desempenho geral.

Além da velocidade, precisamos testar equivalência. Valores iguais ao limite, negativos, limites de inteiros e casos relevantes de ponto flutuante devem ser considerados conforme a operação. Um erro que afeta apenas a linha de fronteira pode mudar a classificação de um processo. A integridade do armazenamento não compensa uma expressão executada com semântica incorreta.

## Exercício com solução comentada

O exercício é o relatório de Fred motinha: filtro compilado dez vezes mais rápido. A execução interpretada incluiu leitura do log e criação de colunas; a compilada recebeu tudo pronto e deixou a compilação fora do cronômetro. Kleber Giordani pede as comparações que faltam. O que precisamos medir e conferir antes de transformar essa frase em conclusão técnica?

Esmyke separa leitura e materialização, executa os dois filtros sobre as mesmas colunas e inclui o custo da compilação. Depois confere equivalência das máscaras. Podemos então comparar primeira execução e reutilização. O relatório poderá mostrar em que estágio houve mudança e quando seu custo inicial se paga, caso os dados demonstrem isso. O número dez, sozinho, ainda não sabe qual trabalho foi efetivamente comparado.

Para P-2026-001, seria inadequado concluir que a auditoria inteira ficou dez vezes mais rápida apenas porque um filtro isolado melhorou. A análise completa pode depender de joins, interpretação de conteúdo e relações temporais. A solução comentada ensina a atribuir ganhos com cuidado e a reconhecer quando um componente experimental merece uso sem prometer que substitui todo o motor.

## Ler um componente experimental com critérios concretos

O primeiro critério é a entrada aceita. A IR linear encontrada descreve expressões escalares com tipos delimitados. Se uma consulta exige strings, nulos ou estruturas aninhadas, precisamos verificar se há representação e execução para elas. Não podemos deduzir suporte a partir de um desenho de arquitetura. Um compilador parcial pode ser útil exatamente por atender um conjunto pequeno de expressões com contratos claros.

O segundo critério é a integração. Esmyke procura quem constrói a IR, quem a verifica e quem chama interpretador ou JIT. Um módulo público permite uso por outras partes; sua exposição não demonstra adoção pelo caminho principal. Kleber Giordani quer o percurso concreto, desde a expressão de entrada até a execução. Só assim podemos identificar a configuração ou ligação necessária, em vez de esperar uma otimização automática de toda consulta.

### O custo da primeira execução

Na primeira chamada, o JIT precisa produzir código e preparar a execução. Para poucas linhas, interpretar pode custar menos. Fred motinha sugere guardar a função compilada; um cache pode ser útil para expressões repetidas, mas exigiria chave correta, invalidação e controle de memória. Não vamos descrevê-lo como existente só porque faz sentido. O caminho encontrado permite estudar custos concretos; a política de promoção precisa de medição adequada.

Uma chave de cache teria de considerar expressão, tipos e detalhes relevantes do alvo. Reutilizar uma função compilada para colunas com esquema incompatível pode produzir resultado incorreto ou acesso inválido. O código de `JitFilter` conserva informações de colunas e o módulo que sustenta a função. Esses detalhes mostram que código gerado tem ciclo de vida e contratos tão concretos quanto os dados de entrada.

### Operações com semântica delicada

Inteiros podem ultrapassar limites, e ponto flutuante possui comportamentos que diferem da aritmética matemática ideal. Otimizações de expressão devem respeitar as escolhas da implementação. Rearranjar somas pode mudar arredondamentos; simplificar comparações sem considerar casos especiais pode mudar resultados. O conjunto de testes precisa refletir os tipos e operações efetivamente suportados, não apenas valores positivos pequenos.

Kleber Giordani escreve 100 e pergunta se ele passa no filtro do exemplo. A comparação é estrita: igual ao limite não significa maior. Um caractere na expressão pode mudar a seleção de P-2026-001 e sua interpretação administrativa. Antes de compilar, o domínio precisa validar a regra. O teste de fronteira parece pequeno no quadro, mas pode ser exatamente a linha que separa duas classificações.

### Seleção e materialização

Uma máscara de sobrevivência separa decisão de seleção e cópia de conteúdo. Podemos calcular quais linhas interessam e depois materializar o necessário. Isso ajuda quando descartar conteúdo custa menos que copiá-lo. Entretanto, carregar a máscara e realizar acessos indiretos também tem custo. A distribuição da seleção e o tamanho das colunas influenciam o resultado.

Vetores de seleção podem usar representações diferentes conforme o volume e a posição das linhas. O crate de kernel contém mecanismos relacionados, mas qualquer afirmação sobre benefício precisa de um percurso específico. Um kernel bem implementado pode ser prejudicado por conversões repetidas ao seu redor. A avaliação deve medir o conjunto de operações realmente utilizado pelo plano.

### Permissões de execução

Kleber Giordani pergunta pelas permissões de execução do ambiente e pelo suporte do alvo. Código gerado em memória tem requisitos que um ambiente restrito pode limitar. A aplicação precisa tratar ausência ou falha do caminho opcional de modo visível. O interpretador oferece uma referência semântica, mas um *fallback*, ou caminho alternativo automático, precisa ser verificado em cada interface. A existência das duas peças não demonstra que a troca entre elas já foi integrada.

Também precisamos considerar fronteiras de confiança da expressão. Uma IR construída a partir de entrada externa deve passar pelas verificações apropriadas e ter limites de tamanho. Aceitar expressões enormes pode consumir tempo de verificação, compilação e memória. O nome Rust não elimina a necessidade de controle de admissão sobre trabalho solicitado por clientes.

### Evidência para uma decisão de uso

Uma decisão técnica de habilitar JIT deve combinar equivalência, custo de compilação, custo de reutilização e comportamento sob carga. O conjunto de expressões deve ser representativo do uso. Um filtro numérico favorável não representa joins ou travessias. O relatório deve dizer quais operações participaram, como os dados foram preparados e onde começa a medição.

Fred motinha corrige o slide: agora mostra a expressão, os tipos suportados, o custo de compilação e o percurso realmente usado. Hume continua interessante como conjunto de mecanismos estudáveis e integráveis, e suas fronteiras ficaram compreensíveis. SSA organiza dependências; kernels colunares executam partes do trabalho; integração e medição mostram seu alcance no serviço. Kleber Giordani consegue avaliar a proposta sem precisar aceitar que um filtro resolveu, sozinho, todo o desempenho da auditoria.

## O workspace v4.1.0 e a posição real do HUME

A leitura do workspace mudou a escala da pergunta. Na linha `v4/linux-only`, o manifesto da raiz declara **41 membros**: 38 crates em `crates/`, mais o simulador `sim/heraclitus-sim` e as ferramentas `tools/heraclitus-ingestor` e `tools/heraclitus-qualifier`. Não são 41 bibliotecas equivalentes. Há bibliotecas, executáveis, ferramentas de qualificação e um simulador, cada qual com um papel e um modo de compilação.

O trio HUME também precisa ser lido sem atalhos. `hume-kernel` é infraestrutura de execução e aparece como dependência de componentes do workspace. `hume-ir` representa expressões em forma intermédia SSA e contém mecanismos de verificação e execução especializada. `hume-sketches` reúne estruturas probabilísticas de resumo. Mas o comentário do próprio manifesto é explícito: `hume-ir` e `hume-sketches` não tinham consumidor declarado naquele snapshot. Estarem implementados e compilarem não significa que o servidor invoque automaticamente cada mecanismo.

— Então temos três perguntas diferentes — diz EVA na reconstrução: o que existe, quem depende disso e quem realmente chama o código. — Se juntarmos as três, transformamos uma possibilidade arquitetural numa capacidade que o produto talvez ainda não use.

A regra vale também para as features. O workspace usa features opcionais; por exemplo, o servidor declara `default = []`, e capacidades como pesquisa, grafo, agente, replicação, GPU, analytics e tier dependem de combinações específicas. Uma descrição honesta deve nomear o comando de build e as features usadas. “Está no repositório” não é sinónimo de “está ativo no binário”.

O catálogo técnico no apêndice segue essa distinção: membro do workspace, dependência declarada, integração chamada e teste executado são evidências diferentes. O livro não atribui ao HUME uma aceleração geral nem apresenta a presença de um módulo como prova de uso em produção.

## Fontes e limites da implementação

A [IR e seu verificador](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/hume-ir/src/lib.rs), `crates/hume-ir/src/jit.rs`, `passes.rs` e `crates/hume-kernel/src/lib.rs` foram consultados na revisão `e354a99c0651438981722600ddb5a0801a5c530d`. O módulo JIT sustenta a descrição do filtro opcional; sua presença não demonstra adoção universal pelo servidor. Não foram compiladas features nem executados experimentos; integração e desempenho permanecem questões a verificar no ambiente.