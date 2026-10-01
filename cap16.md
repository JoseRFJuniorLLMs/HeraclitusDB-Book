# Hume e a execução de expressões sobre colunas

A auditoria de P-2026-001 começa com poucos registros, mas passa a comparar muitos processos. Uma expressão simples, repetida para cada linha, pode tornar o custo de interpretação relevante. Antes de atribuir o tempo total ao interpretador, precisamos separar leitura, materialização, planejamento e execução. Se o trabalho dominante for carregar conteúdo do disco, compilar um filtro não elimina esse custo.

Hume reúne componentes de representação intermediária e execução. O objetivo didático deste capítulo é acompanhar uma expressão até sua avaliação, distinguindo o que está implementado, o que depende de opção de compilação e o que pertence ao planejamento de arquitetura. Não vamos assumir que toda consulta SQL ou de grafo usa automaticamente o mesmo compilador.


## Hume como referência intelectual e nome de componente

David Hume, apresentado no capítulo sobre dependências, foi o filósofo escocês do século XVIII que investigou experiência, inferência e causalidade. Aqui o nome também identifica um componente de software. A ligação entre os dois pode servir como interpretação didática sobre transformar observações em resultados, mas não atribui ao filósofo uma teoria de compiladores nem comprova a origem oficial do nome do motor. [Referência histórica de Hume](https://plato.stanford.edu/entries/hume/), acesso em 1 out. 2026.

Graydon Hoare é um programador responsável pelo projeto e pela implementação inicial de Rust, linguagem desenvolvida depois com participação de uma comunidade. Sua importância para o leitor é ter contribuído para uma linguagem que combina controle de recursos com verificações de segurança de memória. Isso não significa que qualquer programa Rust esteja livre de falhas lógicas. [Registro de contribuição no projeto Rust](https://rust-lang.org/governance/people/graydon/), acesso em 1 out. 2026.

## AST, IR, JIT e ABI

**AST**, _Abstract Syntax Tree_, é a árvore de sintaxe abstrata que representa a estrutura de uma expressão. **IR**, _Intermediate Representation_, é uma representação intermediária usada entre etapas de análise e execução. **JIT**, _Just-In-Time_, é compilação realizada durante a execução do sistema. **ABI**, _Application Binary Interface_, define convenções de interação entre componentes em nível binário, como passagem de argumentos e representação de valores.

Na expressão beneficiário igual a Pessoa B, a AST registra a comparação; uma representação intermediária pode organizar suas operações; um caminho JIT pode produzir código executável. Nenhuma dessas etapas decide se o campo consultado é a versão histórica adequada. O compilador executa o significado recebido, enquanto o planejamento da consulta precisa escolher entradas e recortes corretos.

## Por que representar uma expressão

Considere a seleção de registros cujo valor numérico excede um limite. A aplicação pode interpretar a expressão linha a linha, executar kernels sobre vetores ou compilar uma função especializada. Todos os caminhos precisam manter a semântica do filtro. Uma otimização que seleciona registros diferentes é um erro, mesmo quando usa menos instruções.

O crate `hume-ir` define uma representação intermediária linear em forma *Static Single Assignment*, ou atribuição única estática. Cada valor recebe uma definição. Isso deixa explícitas as dependências entre operações e ajuda a verificar se um valor foi definido antes do uso. Não significa que toda estrutura do banco se tornou imutável nem que o plano inteiro está representado nesse formato.

Os tipos escalares conferidos são `I64`, `F64` e `Bool`. As operações incluem constantes, leitura de coluna, aritmética, comparação e lógica. `Function` contém número de colunas, instruções e valor retornado; `Builder` ajuda a construir a sequência. Esse conjunto permite estudar filtros e expressões escalares sem inventar instruções de ramificação ou agregação que não aparecem nessa enumeração.

Uma representação conceitual do teste pode deixar o carregamento, a constante e a comparação separados. O trecho é pseudocódigo SSA para explicar dependências; não é uma API Rust do projeto.

```text
v0 = coluna_inteira(0)
v1 = constante_inteira(100)
v2 = maior_que(v0, v1)
retornar v2
```

Cada valor aparece uma vez como resultado. `v2` depende de `v0` e `v1`; por isso ambos precisam existir e ter tipos compatíveis. O exemplo ajuda a entender por que um verificador consegue rejeitar referências inválidas antes da execução.

## Verificação antes da velocidade

O verificador `verify` confere invariantes como numeração, uso após definição e compatibilidade de tipos. A execução compilada pode assumir certos aspectos depois dessa verificação, mas ainda precisa respeitar o contrato dos dados recebidos. Uma função que espera inteiros não deve interpretar bytes de outra coluna como se fossem inteiros apenas porque o ponteiro existe.

O interpretador de referência oferece uma forma de avaliar a IR. Ele é importante para comparar a semântica de caminhos otimizados. Se um passe remove uma expressão que parece inútil, precisamos verificar que o resultado continua o mesmo. A existência de passes em `passes.rs` não autoriza listar toda técnica conhecida de compiladores como se estivesse implementada no projeto.

A figura mostra dois caminhos de avaliação a partir de uma expressão verificada. O caminho compilado exige a opção e os tipos suportados; a figura não representa integração universal ao servidor.

![A expressão verificada pode seguir para interpretação ou para um filtro JIT opcional, com comparação de resultados. {w=90%}](imagens/cap16-fluxo.png)

Observe que a verificação antecede ambos os caminhos. Essa ordem protege a interpretação da estrutura da expressão. A comparação posterior serve para investigar equivalência dos resultados, sobretudo nos casos que costumam revelar diferenças, como limites numéricos e operações de ponto flutuante.

## O JIT que aparece no código

Na revisão consultada, `jit.rs` contém um filtro nativo baseado em Cranelift, exposto mediante a feature `jit`. `JitFilter::compile` exige uma função válida cujo retorno seja booleano. O código constrói um laço sobre as linhas de colunas e escreve uma máscara de sobrevivência. Essa evidência é mais recente e específica do que comentários antigos que afirmam ausência de todo caminho JIT.

Ao mesmo tempo, essa implementação não prova que qualquer consulta do servidor use o filtro. Precisamos verificar a ligação entre front-end, IR, plano físico e execução. Ter um módulo opcional e testes de um componente não é o mesmo que implantar um compilador geral para SQL, Cypher, travessias, agregações e GPU. A descrição deve preservar essas fronteiras.

Compilar tem custo inicial. Para poucas linhas, interpretar pode ser mais barato. Para uma expressão reutilizada sobre muitas linhas, o custo pode ser amortizado. Um limiar de promoção só deve ser recomendado depois de medição adequada. Também devemos considerar o tempo de compilação, a memória de código e a vida útil dos objetos que sustentam a função gerada.

## Colunas, máscaras e memória

O crate `hume-kernel` contém primitivas como buffers alinhados, vetores e vetores de seleção. Alinhamento favorece determinados acessos e instruções, mas não elimina todos os problemas de memória. Um kernel precisa saber tamanho, tipo e validade dos dados que percorre. A segurança do acesso depende dos contratos estabelecidos e das verificações do percurso.

A máscara indica quais linhas sobrevivem ao filtro. Uma etapa posterior pode materializar apenas essas linhas ou carregar a seleção para outra operação. Essa escolha evita, em certos percursos, copiar imediatamente todo o conteúdo das linhas descartadas. Porém, a vantagem depende da proporção selecionada e da operação seguinte. Um filtro que aceita quase tudo pode ter um comportamento diferente de um filtro muito seletivo.

No caso sintético, o filtro numérico pode ajudar a selecionar candidatos a análise, mas a aprovação e a retificação continuam exigindo regras que relacionem registros. Não devemos usar uma comparação escalar como substituta de uma regra administrativa. Hume pode executar partes de uma expressão; o domínio precisa definir quais expressões respondem à pergunta correta.

## Medir sem atribuir ganhos ao componente errado

Uma comparação precisa preservar dados, corte, expressão e resultados esperados. O tempo de parse deve ser separado do tempo de execução quando o objetivo for medir o kernel. O carregamento também merece medida própria. Se o caminho interpretado inclui materialização e o caminho compilado recebe colunas já prontas, a comparação atribuirá ao JIT um ganho que pertence a outro estágio.

O arquivo de analytics distingue planejamento e execução em seu acesso à sessão. Essa observação ajuda a organizar experimentos, mas não fornecemos resultados de benchmark neste livro. Frequência da CPU, tamanho de cache, concorrência e distribuição dos dados influenciam o comportamento. Uma medição única com entrada favorável não sustenta promessa de desempenho geral.

Além da velocidade, precisamos testar equivalência. Valores iguais ao limite, negativos, limites de inteiros e casos relevantes de ponto flutuante devem ser considerados conforme a operação. Um erro que afeta apenas a linha de fronteira pode mudar a classificação de um processo. A integridade do armazenamento não compensa uma expressão executada com semântica incorreta.

## Exercício com solução comentada

Um relatório afirma que o filtro compilado é dez vezes mais rápido. A execução interpretada incluiu leitura do log e criação de colunas. A compilada recebeu colunas prontas e não incluiu o tempo de compilação. Explique quais comparações faltam antes de interpretar o resultado.

Precisamos medir leitura e materialização separadamente, executar ambos os filtros sobre as mesmas colunas e registrar o custo de compilação. Também precisamos verificar que as máscaras produzidas são equivalentes. Depois, podemos distinguir custo de primeira execução e custo de reutilização. Essa divisão mostra qual etapa mudou e em quais condições a mudança é útil.

Para P-2026-001, seria inadequado concluir que a auditoria inteira ficou dez vezes mais rápida apenas porque um filtro isolado melhorou. A análise completa pode depender de joins, interpretação de conteúdo e relações temporais. A solução comentada ensina a atribuir ganhos com cuidado e a reconhecer quando um componente experimental merece uso sem prometer que substitui todo o motor.

## Ler um componente experimental com critérios concretos

O primeiro critério é a entrada aceita. A IR linear encontrada descreve expressões escalares com tipos delimitados. Se uma consulta exige strings, nulos ou estruturas aninhadas, precisamos verificar se há representação e execução para elas. Não podemos deduzir suporte a partir de um desenho de arquitetura. Um compilador parcial pode ser útil exatamente por atender um conjunto pequeno de expressões com contratos claros.

O segundo critério é a integração. Devemos localizar quem constrói a IR, quem a verifica e quem chama o interpretador ou o JIT. Um módulo público permite uso por outras partes, mas sua exposição não demonstra que o caminho principal o utiliza. A análise editorial separa presença do componente e adoção no percurso de consulta. Esse cuidado evita que a pessoa leitora espere uma otimização automática que depende de configuração ou ligação ainda específica.

### O custo da primeira execução

Na primeira chamada, o caminho JIT precisa produzir código e preparar a execução. O ganho posterior pode não compensar esse custo em um conjunto pequeno. Para uma expressão utilizada repetidamente, um cache de funções pode ser útil, mas precisa de chave correta, invalidação e controle de memória. Não vamos afirmar que esse cache existe apenas porque seria uma solução razoável.

Uma chave de cache teria de considerar expressão, tipos e detalhes relevantes do alvo. Reutilizar uma função compilada para colunas com esquema incompatível pode produzir resultado incorreto ou acesso inválido. O código de `JitFilter` conserva informações de colunas e o módulo que sustenta a função. Esses detalhes mostram que código gerado tem ciclo de vida e contratos tão concretos quanto os dados de entrada.

### Operações com semântica delicada

Inteiros podem ultrapassar limites, e ponto flutuante possui comportamentos que diferem da aritmética matemática ideal. Otimizações de expressão devem respeitar as escolhas da implementação. Rearranjar somas pode mudar arredondamentos; simplificar comparações sem considerar casos especiais pode mudar resultados. O conjunto de testes precisa refletir os tipos e operações efetivamente suportados, não apenas valores positivos pequenos.

Para P-2026-001, um valor exatamente igual ao limite não deve ser confundido com um valor maior. O exemplo de filtro usa comparação estrita. Uma diferença de um caractere na regra pode alterar a seleção e sua consequência administrativa. O domínio precisa validar a expressão antes de discutir a vantagem de compilá-la.

### Seleção e materialização

Uma máscara de sobrevivência separa decisão de seleção e cópia de conteúdo. Podemos calcular quais linhas interessam e depois materializar o necessário. Isso ajuda quando descartar conteúdo custa menos que copiá-lo. Entretanto, carregar a máscara e realizar acessos indiretos também tem custo. A distribuição da seleção e o tamanho das colunas influenciam o resultado.

Vetores de seleção podem usar representações diferentes conforme o volume e a posição das linhas. O crate de kernel contém mecanismos relacionados, mas qualquer afirmação sobre benefício precisa de um percurso específico. Um kernel bem implementado pode ser prejudicado por conversões repetidas ao seu redor. A avaliação deve medir o conjunto de operações realmente utilizado pelo plano.

### Permissões de execução

Código gerado em memória exige condições do ambiente, como permissões e suporte do alvo. Ambientes restritos podem impor limitações ao JIT. A aplicação precisa tratar ausência ou falha do caminho opcional sem ocultar o problema. O interpretador pode oferecer um caminho de referência, mas a disponibilidade de fallback em cada interface deve ser verificada, não presumida.

Também precisamos considerar fronteiras de confiança da expressão. Uma IR construída a partir de entrada externa deve passar pelas verificações apropriadas e ter limites de tamanho. Aceitar expressões enormes pode consumir tempo de verificação, compilação e memória. O nome Rust não elimina a necessidade de controle de admissão sobre trabalho solicitado por clientes.

### Evidência para uma decisão de uso

Uma decisão técnica de habilitar JIT deve combinar equivalência, custo de compilação, custo de reutilização e comportamento sob carga. O conjunto de expressões deve ser representativo do uso. Um filtro numérico favorável não representa joins ou travessias. O relatório deve dizer quais operações participaram, como os dados foram preparados e onde começa a medição.

O livro apresenta Hume como um conjunto de mecanismos que podem ser estudados e integrados com cuidado. A fronteira entre componente, experimento e serviço implantado é parte da explicação. Assim, a pessoa leitora entende por que SSA e kernels colunares são úteis, quais problemas eles resolvem e quais perguntas continuam em aberto antes de atribuir a eles todo o desempenho da plataforma.

## Fontes e limites da implementação

A [IR e seu verificador](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/hume-ir/src/lib.rs), `crates/hume-ir/src/jit.rs`, `passes.rs` e `crates/hume-kernel/src/lib.rs` foram consultados na revisão `e354a99c0651438981722600ddb5a0801a5c530d`. Comentários sobre ausência de JIT foram confrontados com o módulo existente. Não foram compiladas features nem executados experimentos; integração e desempenho permanecem questões a verificar no ambiente.
