# Compare bancos pelo contrato que precisam cumprir

Uma equipe mantém `P-2026-001` em PostgreSQL. Outra propõe migrar para MongoDB, pois os documentos administrativos variam de estrutura. Uma terceira quer adotar HeraclitusDB para preservar decisões e evidências. A discussão começa pelas ferramentas, mas a pergunta decisiva permanece sem resposta. Precisamos consultar rapidamente a situação atual, guardar todas as versões, comprovar integridade ou executar as três tarefas? Sem separar esses objetivos, qualquer comparação pode favorecer artificialmente uma tecnologia.

O processo sintético permite construir um critério concreto. O protocolo registra Pessoa A, a retificação identifica Pessoa B, a autoridade aprova uma versão e o agente recomenda continuidade. Uma solução adequada deve atender aos requisitos escolhidos para esse percurso. Se a aplicação só precisa mostrar Pessoa B, uma tabela atual pode bastar. Se precisa explicar a aprovação anterior, precisa preservar as entradas da decisão. Se precisa exportar uma prova verificável, precisa definir representação, referência de confiança e procedimento de verificação.

Este capítulo examina as diferenças sem atribuir intenções a produtos. PostgreSQL e MongoDB não prometem que qualquer aplicação, com qualquer configuração, preservará toda a história. HeraclitusDB também não torna uma declaração verdadeira apenas por armazená-la. Cada sistema oferece mecanismos. A arquitetura da aplicação determina como esses mecanismos cumprem um contrato de negócio, e a operação determina se o contrato permanece válido durante falhas.


## Codd e a separação entre dados e armazenamento

Edgar Frank Codd foi um matemático e pesquisador da IBM que publicou, em 1970, uma formulação fundamental do modelo relacional. Sua contribuição permitiu pensar dados em relações e formular operações sem exigir que cada aplicação conhecesse a organização física dos arquivos. Essa independência ajudou a transformar a maneira de projetar bancos de dados. [Artigo de Codd — A Relational Model of Data for Large Shared Data Banks](https://research.ibm.com/publications/a-relational-model-of-data-for-large-shared-data-banks), acesso em 1 out. 2026.

Essa história importa para a comparação deste capítulo. Uma relação pode guardar o estado atual ou registros históricos, conforme o esquema e as regras da aplicação. O modelo relacional não obriga a apagar o passado. No processo sintético, uma tabela de atos pode conservar retificações e aprovações, enquanto outra representação facilita a consulta atual. A pergunta de arquitetura continua sendo quais contratos de admissão, reconstrução e prova serão implementados.

## Entenda as palavras usadas na comparação

Uma **transação** delimita operações que o sistema trata conforme garantias declaradas. A sigla **ACID** reúne atomicidade, consistência, isolamento e durabilidade. Atomicidade trata da aplicação conjunta ou da não aplicação das operações; consistência diz respeito às regras preservadas; isolamento controla interferências entre transações concorrentes; durabilidade delimita a preservação de resultados confirmados perante falhas. A garantia concreta exige especificar configuração e modelo de falha.

Um **modelo documental** organiza dados em documentos com campos e estruturas; um **grafo** destaca entidades e relações. Uma **chave** permite identificar ou localizar dados. Um **índice** oferece um caminho auxiliar de acesso. Modelo, índice e contrato de durabilidade respondem a perguntas diferentes. Procurar a aprovação por um índice rápido não demonstra que o ato foi preservado com a política de confirmação exigida.

## Comece pela transação que não pode ficar pela metade

Imagine que a retificação precisa atualizar o beneficiário e registrar um ato de revisão. Se apenas metade da operação acontecer, a tela pode mostrar Pessoa B sem documento justificativo ou documento sem alteração efetiva. Atomicidade resolve esse tipo de problema. A transação deve tornar suas alterações visíveis como uma unidade ou não confirmar nenhuma delas. Esse requisito continua importante quando o sistema usa eventos.

Consistência, na sigla ACID, está associada às restrições e invariantes da transação. Uma restrição impede que um identificador obrigatório fique vazio. Outra evita referências inválidas. Porém, o banco não conhece automaticamente o significado de beneficiário correto. Se Pessoa B foi informado por engano e satisfaz as restrições, a transação pode confirmar um dado errado. O limite decorre da informação disponível, não de desonestidade do armazenamento.

Isolamento trata a interferência entre operações concorrentes. Duas autoridades podem analisar o mesmo processo enquanto uma retificação chega. O nível de isolamento e a estratégia da aplicação determinam quais estados cada transação observa. Durabilidade trata a sobrevivência das operações confirmadas conforme o mecanismo e a configuração utilizados. Hardware, sincronização e replicação participam dessa garantia. A palavra ACID não dispensa ler o contrato operacional.

Para mostrar a unidade desejada, o exemplo seguinte agrupa atualização e registro de auditoria numa transação SQL didática. Ele não recomenda uma política completa de auditoria e não é uma interface do HeraclitusDB.

```sql
BEGIN;
UPDATE processos
SET beneficiario = 'Pessoa B'
WHERE processo_id = 'P-2026-001';
INSERT INTO atos (processo_id, tipo)
VALUES ('P-2026-001', 'retificacao');
COMMIT;
```

Essa composição já é mais informativa do que uma alteração isolada. Ainda precisamos registrar valor anterior, autor, documento, versão e motivo conforme os requisitos. O exemplo demonstra que uma transação convencional pode integrar estado e história. Se uma arquitetura orientada a eventos substituir esse desenho, ela precisa preservar a mesma preocupação com unidade e invariantes, em vez de tratar transações como uma prática superada.

## Diferencie MVCC de uma política de retenção histórica

O controle de concorrência por múltiplas versões, conhecido como MVCC, permite que leitores observem versões compatíveis com suas transações. No PostgreSQL, versões de linhas participam desse mecanismo. Versões que deixam de ser necessárias às transações podem ter espaço reutilizado por manutenção. Essa organização resolve concorrência e eficiência. Não constitui, por si, um compromisso de guardar para sempre todas as versões com contexto de negócio.

Essa distinção não autoriza dizer que PostgreSQL elimina obrigatoriamente qualquer possibilidade de auditoria. Uma aplicação pode manter tabelas históricas, registros de eventos, trilhas de acesso e arquivos de recuperação. Pode aplicar controles de privilégio e replicar informações para um repositório de evidências. Cada mecanismo responde a um problema diferente. O que não devemos fazer é presumir que as versões internas do MVCC equivalem a esse conjunto deliberado.

No nosso processo, uma tabela de eventos pode guardar a retificação em uma transação junto ao estado atual. A aplicação evita assim a lacuna entre atualizar e auditar. Se a captura acontece fora da transação, precisa explicar o que ocorre quando a atualização confirma e a auditoria falha. Uma arquitetura de captura de mudanças pode recuperar alterações, mas interpretar a intenção ainda exige informação de domínio.

O WAL, ou log de escrita antecipada, também tem finalidade própria. Ele apoia recuperação e outras funcionalidades do banco. Preservar arquivos pode ajudar a reconstruir estados sob condições específicas, mas isso não transforma automaticamente operações físicas em acontecimentos administrativos inteligíveis. O motivo da retificação e a versão da política aplicada não aparecem apenas porque uma página mudou. Eles precisam ser registrados pela aplicação ou por integração adequada.

## Examine documentos flexíveis com regras explícitas

MongoDB representa documentos com estruturas flexíveis. Flexibilidade pode ser útil quando o protocolo contém anexos e metadados variados. Isso não significa que o produto proíba validação ou impeça transações e controle de acesso. O erro de projeto seria deixar formatos divergirem sem contrato e depois esperar consultas históricas uniformes. O mesmo erro pode acontecer em colunas JSON de um banco relacional.

No processo sintético, uma fonte pode escrever `beneficiario` como identificador textual. Outra pode escrever um objeto com identificador e nome. Ambas parecem representar a mesma informação, mas uma consulta que espera texto não interpretará corretamente o objeto. Precisamos de versão de esquema e regras de adaptação. Quando o dado participa de uma assinatura ou de uma identidade canônica, a representação também precisa ser estável e claramente definida.

O pequeno documento seguinte é um contrato didático que explicita versão e tipo do acontecimento. Não corresponde a um esquema nativo obrigatório de MongoDB ou HeraclitusDB.

```json
{
  "esquema": "retificacao/1",
  "processo": "P-2026-001",
  "beneficiario_anterior": "Pessoa A",
  "beneficiario_novo": "Pessoa B",
  "motivo": "documento complementar"
}
```

Uma política pode rejeitar documentos sem versão ou com tipos inválidos. Outra pode aceitar versões antigas e convertê-las na leitura. A decisão deve preservar a interpretação original. Converter não pode transformar uma ausência antiga em uma confirmação que nunca existiu. Por isso, contratos documentais e contratos relacionais compartilham a necessidade de evolução explícita, embora ofereçam ferramentas diferentes.

Também precisamos separar confirmação de escrita e configuração de durabilidade. Um cliente pode escolher níveis diferentes de reconhecimento. Não é correto atribuir universalmente a MongoDB um modo sem confirmação como se fosse o único comportamento possível. Comparações de desempenho só são válidas quando descrevem as configurações dos dois sistemas e a garantia efetivamente medida. Nenhum número de desempenho será inferido desta discussão.

## Posicione o log canônico entre essas responsabilidades

O diferencial de arquitetura estudado no HeraclitusDB é preservar episódios no log e construir consultas derivadas. `Episode`, definido no código real, contém informações de evento e relações explícitas. A organização do HRKL v6 separa registro lógico, codificação física, catálogo e estruturas auxiliares. Esse desenho oferece uma base para reconstrução e verificação. Não resolve sozinho a qualidade dos acontecimentos enviados pela aplicação.

A figura relaciona três contratos que frequentemente aparecem misturados em uma discussão de tecnologia. Ela mostra responsabilidades complementares, sem estabelecer um vencedor universal.

![A transação confirma uma operação, o histórico preserva acontecimentos e a prova permite verificar integridade sob uma referência de confiança. {w=90%}](imagens/cap01-fluxo.png)

Ao ler a figura, pergunte quais responsabilidades precisam ficar na mesma fronteira transacional. A alteração do processo e a publicação do evento não podem divergir silenciosamente. Se um banco operacional continua como fonte inicial, a integração precisa cuidar de lacunas, retransmissões e ordenação. Se o log passa a ser a fonte principal, as projeções precisam cuidar de atraso, reconstrução e disponibilidade de consulta.

Uma migração gradual pode preservar PostgreSQL para telas operacionais e enviar acontecimentos ao HeraclitusDB. Isso evita supor que todo sistema precisa ser substituído. Entretanto, cria um contrato entre dois armazenamentos. A equipe deve definir o identificador da operação de origem, o modo de repetição e o ponto em que uma alteração fica auditavelmente registrada. Sem essa definição, uma arquitetura com dois produtos pode ser menos compreensível do que uma solução simples bem especificada.

## Construa uma comparação que não esconda custos

Para comparar soluções, podemos usar perguntas observáveis. O leitor consegue reconstruir o beneficiário conhecido no instante da aprovação? A retificação traz valor anterior e justificativa? A decisão do agente identifica suas entradas? Uma projeção informa até qual posição do log foi aplicada? Um verificador independente recebe os dados necessários para validar uma prova? Essas perguntas produzem evidências mais úteis do que adjetivos como seguro ou moderno.

Também existem custos observáveis. Quanto tempo leva uma reconstrução? Quanto armazenamento consome cada episódio? O histórico inclui conteúdo sensível? Uma falha na captura interrompe o sistema operacional ou cria uma fila? Como a equipe identifica dados faltantes? Qual é a política para documentos externos removidos? Preservação de histórico exige responder tanto às perguntas de auditoria quanto às de operação.

Uma tabela breve organiza o raciocínio. Ela compara responsabilidades de desenho, não listas completas de funcionalidades de produtos.

| Necessidade | Mecanismo que deve ser projetado |
|---|---|
| Alteração indivisível | Transação e invariantes |
| Estado anterior explicável | Histórico com contexto de domínio |
| Repetição segura | Identidade e deduplicação |
| Consulta rápida | Projeção e índices |
| Integridade verificável | Identidade canônica e referência confiável |

Um sistema pode combinar todos esses mecanismos. A escolha depende do escopo, da carga e da maturidade operacional. O HeraclitusDB será estudado em detalhe porque torna o log canônico e a verificação elementos centrais de sua organização. Isso não autoriza atribuir garantias a módulos que não foram examinados nem apresentar propostas como funcionalidades disponíveis.

## Investigação de uma falha de dupla escrita

A aplicação confirma a retificação em seu banco operacional. Em seguida, tenta enviar o evento ao log, mas a rede cai. A tela mostra Pessoa B, enquanto o histórico preservado ainda mostra Pessoa A. Depois, o agente lê a tela e recomenda aprovação. O problema não é que um dos bancos tenha mentido. O contrato entre os dois deixou uma alteração sem representação correspondente no histórico usado para auditoria.

Uma solução de projeto é registrar uma intenção de publicação junto à transação operacional, frequentemente chamada _outbox_, ou caixa de saída. Um publicador lê essas intenções e entrega os eventos com identidade estável. A ideia requer controle de repetição e acompanhamento da fila. Descrevemos aqui o padrão conceitual; não afirmamos que um módulo específico o implementa para qualquer integração.

Mesmo com uma caixa de saída, a tela pode ficar à frente do repositório de evidências durante algum tempo. A equipe precisa decidir se o agente pode agir nesse intervalo. Talvez ele espere a publicação confirmada. Talvez aceite o atraso e registre a condição. O requisito de negócio escolhe a política. O armazenamento fornece os mecanismos necessários para tornar o resultado explícito.

Se uma operação histórica não puder ser recuperada, a investigação deve registrar a lacuna. Não devemos preencher o passado com o estado atual e chamá-lo de evento original. Uma reconstrução aproximada pode ser útil, mas precisa ser identificada como reconstrução e citar sua fonte. Essa honestidade mantém a diferença entre dados observados e dados inferidos.

## Exercício de seleção de arquitetura

Uma equipe precisa de baixa latência na tela de `P-2026-001`, retenção das retificações e exportação de evidências. Ela já opera PostgreSQL com segurança. O agente deve usar a versão exata que foi aprovada. A equipe propõe substituir todo o sistema porque MVCC não é histórico permanente. Avalie se a conclusão é necessária e descreva uma alternativa com seus riscos.

**Resposta comentada.** A ausência de retenção histórica pelo MVCC, isoladamente, não exige substituição completa. Uma alternativa é manter o sistema operacional, registrar acontecimentos de domínio de modo transacional e publicá-los para uma camada de preservação. A decisão do agente deve citar os registros efetivamente consumidos. Os riscos incluem atraso de publicação, duplicação e divergência de identificadores. Se a equipe não consegue controlar essa fronteira, tornar o log a fonte principal pode ser uma escolha melhor, mas exige refazer consultas e regras de consistência.

A resposta deve incluir critérios de verificação. Podemos pedir uma demonstração com protocolo, aprovação e retificação concorrentes. Podemos inspecionar os recibos e as entradas do agente. Podemos simular indisponibilidade do publicador e observar se a situação é comunicada. Esses são ensaios propostos para a arquitetura, não testes executados nesta revisão. Eles ajudam a transformar uma preferência por ferramenta em uma decisão justificável.

## Referências e escopo verificável

A consulta local de 1 de outubro de 2026 usou o commit `e354a99c0651438981722600ddb5a0801a5c530d`. A descrição da fonte canônica e das estruturas derivadas utiliza [crates/heraclitus-log/src/v6/mod.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/src/v6/mod.rs) e [crates/heraclitus-core/src/event.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-core/src/event.rs).

As explicações sobre transações, MVCC e contratos documentais são fundamentos conceituais. Elas não constituem uma avaliação de versões específicas de PostgreSQL ou MongoDB. Uma implantação real precisa consultar a documentação da versão adotada e suas configurações. O [README do HeraclitusDB](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/README.md) explicita seu posicionamento independente. Não há benchmark comparativo nem certificação de produtos neste capítulo.

A explicação de controle de concorrência pode ser aprofundada na [documentação oficial de MVCC do PostgreSQL](https://www.postgresql.org/docs/current/mvcc.html), que distingue versões observadas por transações do histórico de domínio mantido pela aplicação.
