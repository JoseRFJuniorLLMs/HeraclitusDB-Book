# Compare bancos pelo contrato que precisam cumprir

> “Programadores ruins se preocupam com o código. Bons programadores se preocupam com as estruturas de dados e suas relações.”
>
> — Linus Torvalds, mensagem à lista de discussão do Git, 2006

> “Quando encontrar um bom lance, procure um melhor.”
>
> — Frase atribuída a Emanuel Lasker

Fred motinha chegou com três alternativas no mesmo slide: PostgreSQL, MongoDB e HeraclitusDB. Havia setas, cores e uma palavra “modernização” que ocupava quase um quarto da tela. Velho Satanico perguntou qual era o defeito. Fred motinha respondeu que o futuro era orientado a documentos. Gotardo ergueu a pasta de `P-2026-001`:

— O meu problema de ontem continua orientado à pergunta da Kleber Giordani.

Era preciso consultar a situação depressa, guardar as versões, comprovar integridade ou fazer as três coisas? Enquanto ninguém separasse essas necessidades, a comparação só escolheria qual logotipo ficava maior no slide.

Esmyke escreveu o percurso no quadro: protocolo com Pessoa A; retificação para Pessoa B; aprovação de uma versão; recomendação do agente. A ferramenta deve responder ao contrato desse percurso. Mostrar a beneficiária atual é uma tarefa. Explicar as entradas da aprovação anterior é outra. Exportar uma prova verificável acrescenta representação, referência de confiança e procedimento de conferência. As três podem conviver, mas precisam ser pedidas pelo nome.

Este capítulo examina as diferenças sem atribuir intenções a produtos. PostgreSQL e MongoDB não prometem que qualquer aplicação, com qualquer configuração, preservará toda a história. HeraclitusDB também não torna uma declaração verdadeira apenas por armazená-la. Cada sistema oferece mecanismos. A arquitetura da aplicação determina como esses mecanismos cumprem um contrato de negócio, e a operação determina se o contrato permanece válido durante falhas.


## Codd e a separação entre dados e armazenamento

Edgar Frank Codd foi um matemático e pesquisador da IBM que publicou, em 1970, uma formulação fundamental do modelo relacional. Sua contribuição permitiu pensar dados em relações e formular operações sem exigir que cada aplicação conhecesse a organização física dos arquivos. Essa independência ajudou a transformar a maneira de projetar bancos de dados. [Artigo de Codd — A Relational Model of Data for Large Shared Data Banks](https://research.ibm.com/publications/a-relational-model-of-data-for-large-shared-data-banks), acesso em 1 out. 2026.

Se Codd pudesse ser convocado por uma tabela, o problema já estaria resolvido; infelizmente, tabelas não convocam seus autores. A contribuição útil está na separação entre modelo e armazenamento. Uma relação pode guardar estado atual ou registros históricos conforme esquema e regras. No nosso processo, uma tabela de atos pode conservar retificações e aprovações enquanto outra representação serve à consulta rápida. O modelo relacional não exige que o passado desapareça. A equipe continua responsável pelos contratos de admissão, reconstrução e prova.

## Entenda as palavras usadas na comparação

Uma **transação** delimita operações que o sistema trata conforme garantias declaradas. A sigla **ACID** reúne atomicidade, consistência, isolamento e durabilidade. Atomicidade trata da aplicação conjunta ou da não aplicação das operações; consistência diz respeito às regras preservadas; isolamento controla interferências entre transações concorrentes; durabilidade delimita a preservação de resultados confirmados perante falhas. A garantia concreta exige especificar configuração e modelo de falha.

Um **modelo documental** organiza dados em documentos com campos e estruturas; um **grafo** destaca entidades e relações. Uma **chave** permite identificar ou localizar dados. Um **índice** oferece um caminho auxiliar de acesso. Modelo, índice e contrato de durabilidade respondem a perguntas diferentes. Procurar a aprovação por um índice rápido não demonstra que o ato foi preservado com a política de confirmação exigida.

## Comece pela transação que não pode ficar pela metade

Gotardo pede que a retificação mude a beneficiária e registre o ato de revisão. Esmyke desenha uma tesoura entre os dois passos: e se o processo cair exatamente ali? Teríamos Pessoa B na tela sem documento justificativo, ou um documento que não mudou nada. **Atomicidade** exige tratar as alterações como uma unidade: confirmar o conjunto ou não confirmar nenhuma delas. Registrar eventos não aposenta essa necessidade. Só muda onde precisamos fazer a unidade funcionar.

A **consistência** do ACID preserva restrições e invariantes, as regras que precisam continuar verdadeiras após a transação. Um identificador obrigatório não pode ficar vazio; uma referência precisa satisfazer a regra prevista. Mas o banco não sabe, por conta própria, quem é a beneficiária correta. Se o nome errado satisfizer todas as restrições, a transação poderá confirmá-lo. “Então passou no banco e estava errado?”, pergunta Fred motinha. Exatamente: foi validada a regra que escrevemos, não uma regra que esperávamos que o software adivinhasse.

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

Velho Satanico aprova o pequeno SQL e pede que ninguém o venda como solução pronta. Ele demonstra uma unidade útil: atualizar e registrar dentro da transação. Ainda faltam, conforme o requisito, valor anterior, autor, documento, versão e motivo. Se a equipe adotar eventos, terá de conservar esse cuidado com unidade e invariantes. Trocar a arquitetura e esquecer a metade do contrato seria modernizar a tesoura.

## Diferencie MVCC de uma política de retenção histórica

Fred motinha encontrou uma sigla que parecia resolver tudo: **MVCC**, _Multiversion Concurrency Control_, ou controle de concorrência por múltiplas versões. Se havia versões, pensou, havia história. Velho Satanico explicou a diferença com a agenda da sala: reservar horários permite que pessoas trabalhem sem se atropelar; não transforma a agenda em ata de cada conversa. No PostgreSQL, versões de linhas permitem leituras compatíveis com as transações. Quando deixam de ser necessárias a esse mecanismo, o espaço pode ser reutilizado por manutenção. MVCC cuida de concorrência e eficiência; a retenção permanente com contexto de negócio precisa de projeto próprio.

Essa distinção não autoriza dizer que PostgreSQL elimina obrigatoriamente qualquer possibilidade de auditoria. Uma aplicação pode manter tabelas históricas, registros de eventos, trilhas de acesso e arquivos de recuperação. Pode aplicar controles de privilégio e replicar informações para um repositório de evidências. Cada mecanismo responde a um problema diferente. O que não devemos fazer é presumir que as versões internas do MVCC equivalem a esse conjunto deliberado.

No nosso processo, uma tabela de eventos pode guardar a retificação em uma transação junto ao estado atual. A aplicação evita assim a lacuna entre atualizar e auditar. Se a captura acontece fora da transação, precisa explicar o que ocorre quando a atualização confirma e a auditoria falha. Uma arquitetura de captura de mudanças pode recuperar alterações, mas interpretar a intenção ainda exige informação de domínio.

O **WAL**, _Write-Ahead Log_, ou log de escrita antecipada, também tem finalidade própria. Ele apoia recuperação e outras funcionalidades do banco. Preservar seus arquivos pode ajudar a reconstruir estados sob condições específicas, mas não converte automaticamente operações físicas em acontecimentos administrativos inteligíveis. Motivo da retificação e versão da política não aparecem só porque uma página mudou. A aplicação ou sua integração precisam registrar esse contexto.

## Examine documentos flexíveis com regras explícitas

MongoDB representa documentos com estruturas flexíveis. Flexibilidade pode ser útil quando o protocolo contém anexos e metadados variados. Isso não significa que o produto proíba validação ou impeça transações e controle de acesso. O erro de projeto seria deixar formatos divergirem sem contrato e depois esperar consultas históricas uniformes. O mesmo erro pode acontecer em colunas JSON de um banco relacional.

Esmyke monta um pequeno desencontro de integração. Um conector escreve `beneficiario` como texto. Outro o escreve como objeto com identificador e nome. Gotardo reconhece o conteúdo; a consulta que espera texto, porém, não tem essa generosidade interpretativa. Precisamos de versão de esquema e regras de adaptação. **Esquema**, tradução de _schema_, é o contrato da forma e dos tipos do dado. Quando a representação participa de assinatura ou identidade canônica, suas regras também precisam ser estáveis e explícitas.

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

Kleber Giordani acompanha as setas e marca o ponto incômodo: a alteração do processo e a publicação do evento podem divergir? Se o banco operacional continuar como fonte inicial, teremos de lidar com lacunas, retransmissões e ordenação na integração. Se o log virar a fonte principal, teremos de enfrentar atraso, reconstrução e disponibilidade das projeções. O trabalho não some porque a seta atravessou outro retângulo. Ele só ganhou outro endereço.

Uma migração gradual pode preservar PostgreSQL para telas operacionais e enviar acontecimentos ao HeraclitusDB. Isso evita supor que todo sistema precisa ser substituído. Entretanto, cria um contrato entre dois armazenamentos. A equipe deve definir o identificador da operação de origem, o modo de repetição e o ponto em que uma alteração fica auditavelmente registrada. Sem essa definição, uma arquitetura com dois produtos pode ser menos compreensível do que uma solução simples bem especificada.

## Construa uma comparação que não esconda custos

A reunião melhora quando Kleber Giordani troca “qual é mais moderno?” por perguntas que alguém consegue demonstrar. Dá para reconstruir a beneficiária conhecida na aprovação? A retificação conserva valor anterior e justificativa? A decisão identifica entradas? A projeção informa até qual posição do log foi aplicada? O verificador recebe o necessário para conferir a prova? Fred motinha começa a anotar. Seu slide finalmente ganha frases que podem ser respondidas sem usar o adjetivo “robusto”.

Fred motinha acrescenta uma folha de custos à comparação: tempo de reconstrução, espaço por episódio, conteúdo sensível, comportamento da fila quando a captura falha. Pergunta também como detectar faltantes e o que acontece se um documento externo for removido. A conversa ganha um analista outra vez, com perguntas que ajudam a escolher. Preservar história exige tanto critérios de auditoria quanto capacidade de operação.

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

No incidente fictício da dupla escrita, a aplicação confirma Pessoa B no banco operacional e tenta publicar a retificação no log. A rede cai entre os dois. Gotardo vê Pessoa B na tela; Kleber Giordani encontra Pessoa A no histórico. O agente lê a tela e recomenda aprovação. Velho Satanico resume o susto: “Os dois bancos fizeram o que receberam. O espaço entre eles é que não recebeu um contrato.” A alteração ficou sem representação correspondente na história usada para auditoria.

Esmyke propõe uma **_outbox_**, literalmente caixa de saída: registrar a intenção de publicação dentro da mesma transação operacional. Um publicador lê a caixa e entrega os eventos com identidade estável. A comparação com o correio ajuda, desde que não esconda o serviço: precisamos acompanhar a fila e suportar repetição de entrega. Descrevemos um padrão de integração, não um módulo cuja implementação esteja aqui comprovada para qualquer sistema.

Mesmo com uma caixa de saída, a tela pode ficar à frente do repositório de evidências durante algum tempo. A equipe precisa decidir se o agente pode agir nesse intervalo. Talvez ele espere a publicação confirmada. Talvez aceite o atraso e registre a condição. O requisito de negócio escolhe a política. O armazenamento fornece os mecanismos necessários para tornar o resultado explícito.

Se uma operação histórica não puder ser recuperada, a investigação deve registrar a lacuna. Não devemos preencher o passado com o estado atual e chamá-lo de evento original. Uma reconstrução aproximada pode ser útil, mas precisa ser identificada como reconstrução e citar sua fonte. Essa honestidade mantém a diferença entre dados observados e dados inferidos.

## Exercício de seleção de arquitetura

Fred motinha reescreve sua proposta: a tela de `P-2026-001` precisa responder depressa, as retificações precisam permanecer e a equipe precisa exportar evidências. PostgreSQL já é operado com segurança, e o agente deve usar a versão exata aprovada. Mesmo assim, o slide recomenda substituir tudo porque MVCC não é histórico permanente. Você está na mesa com a equipe: essa conclusão é necessária? Descreva uma alternativa e os riscos que ela terá de enfrentar.

**Resposta comentada.** A ausência de retenção histórica pelo MVCC, isoladamente, não exige substituição completa. Uma alternativa é manter o sistema operacional, registrar acontecimentos de domínio de modo transacional e publicá-los para uma camada de preservação. A decisão do agente deve citar os registros efetivamente consumidos. Os riscos incluem atraso de publicação, duplicação e divergência de identificadores. Se a equipe não consegue controlar essa fronteira, tornar o log a fonte principal pode ser uma escolha melhor, mas exige refazer consultas e regras de consistência.

A resposta deve incluir critérios de verificação. Podemos pedir uma demonstração com protocolo, aprovação e retificação concorrentes. Podemos inspecionar os recibos e as entradas do agente. Podemos simular indisponibilidade do publicador e observar se a situação é comunicada. Esses são ensaios propostos para a arquitetura, não testes executados nesta revisão. Eles ajudam a transformar uma preferência por ferramenta em uma decisão justificável.

> **Lance de Kleber.** Fred motinha queria saber qual é a melhor abertura do xadrez. Kleber Giordani respondeu com outra pergunta: para qual meio-jogo? A Siciliana costuma levar a posições agudas, cheias de tática; o Gambito da Dama, a lutas mais posicionais. Nenhuma das duas é “moderna” no sentido do slide de Fred: ambas têm séculos de história e continuam nos campeonatos porque cumprem contratos diferentes. Escolher banco pelo entusiasmo do momento é como escolher abertura porque alguém ganhou com ela numa transmissão ao vivo ontem: funciona até o adversário ter estudado a variante. Velho Satanico ergueu a caneca e ofereceu sua tradução livre de Torvalds para o caso: — Mostra a estrutura de dados. O resto é slide.

## Referências e escopo verificável

A releitura de 25 de novembro de 2026 usou a release v3.0.6, commit `51aa95e4b30cbc383c720666ae51934a89b598b9`. A descrição da fonte canônica e das estruturas derivadas utiliza [crates/heraclitus-log/src/v6/mod.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-log/src/v6/mod.rs) e [crates/heraclitus-core/src/event.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-core/src/event.rs).

As explicações sobre transações, MVCC e contratos documentais são fundamentos conceituais. Elas não constituem uma avaliação de versões específicas de PostgreSQL ou MongoDB. Uma implantação real precisa consultar a documentação da versão adotada e suas configurações. O [README do HeraclitusDB](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/README.md) explicita seu posicionamento independente. Não há benchmark comparativo nem certificação de produtos neste capítulo.

A explicação de controle de concorrência pode ser aprofundada na [documentação oficial de MVCC do PostgreSQL](https://www.postgresql.org/docs/current/mvcc.html), que distingue versões observadas por transações do histórico de domínio mantido pela aplicação.
