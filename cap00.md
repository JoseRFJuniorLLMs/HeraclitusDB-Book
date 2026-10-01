# Preserve a história antes de calcular o estado

O processo sintético `P-2026-001` começa com um protocolo administrativo. A pessoa responsável informa o beneficiário Pessoa A, anexa um documento e encaminha a solicitação para análise. Mais tarde, descobre que o beneficiário correto é Pessoa B. Uma retificação chega, uma autoridade aprova o pedido e um agente automatizado produz uma recomendação. Na tela de consulta, tudo parece simples. Há um identificador, um beneficiário e uma situação atual. Entretanto, uma pergunta muda o problema de engenharia. Quando a aprovação aconteceu, a autoridade enxergava Pessoa A ou Pessoa B?

Uma tabela com o estado mais recente pode responder quem é o beneficiário agora. Para explicar a aprovação anterior, precisamos de mais informações. Precisamos saber quais alterações foram registradas, quais documentos estavam disponíveis, qual regra foi aplicada e qual versão do processo chegou ao agente. Esse conjunto não aparece automaticamente porque uma transação foi confirmada. Ele precisa fazer parte do modelo, da persistência e dos contratos entre os componentes.

O livro acompanha esse processo fictício para estudar o HeraclitusDB. Os nomes de pessoas, documentos e decisões são didáticos. Não representam um procedimento oficial nem dados de uma organização real. Nosso público conhece aplicações, transações e estruturas de dados, mas pode ainda não ter construído um armazenamento orientado a eventos. O objetivo é desenvolver critérios para preservar história, reconstruir consultas e avaliar evidências. Esses critérios também são úteis fora deste projeto.


## Heráclito e a pergunta sobre permanência

Heráclito foi um filósofo grego de Éfeso, ativo por volta de 500 a.C., antes de Sócrates. Seus escritos chegaram até nós principalmente em fragmentos citados por outros autores. Sua importância está na investigação da mudança, da relação entre opostos e da unidade que permite compreender um mundo em transformação. A imagem do rio ajuda a formular uma pergunta: como reconhecer uma coisa cuja composição muda? A tradição de interpretação dos fragmentos é complexa; não precisamos reduzir toda a filosofia do autor à frase popular sobre entrar no mesmo rio. [Referência histórica — Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/heraclitus/), acesso em 1 out. 2026.

No processo `P-2026-001`, o identificador permanece enquanto beneficiário, documentos e situação mudam. Essa ligação entre identidade e transformação é uma analogia didática com o tema filosófico. Heráclito não propôs logs, bancos de dados ou provas criptográficas. O nome do projeto oferece uma imagem para iniciar a discussão; as garantias do software dependem dos mecanismos que estudaremos.

## Um vocabulário para acompanhar a história

Chamaremos de **estado** a representação de algo em determinado recorte: o beneficiário conhecido agora, por exemplo. Um **evento** registra um acontecimento admitido pelo sistema, como o recebimento de uma retificação. Um **log**, ou registro sequencial, conserva entradas numa ordem definida. Uma **projeção** calcula uma representação útil a partir dessas entradas. O adjetivo **canônico** identifica a fonte que o contrato escolhe como referência para reconstrução; não significa que todas as suas declarações sejam verdadeiras no mundo.

Imagine a pasta de um processo e uma ficha colocada sobre ela. A pasta conserva os atos; a ficha facilita ver a situação. Alterar a ficha não altera automaticamente a pasta, e guardar a pasta não garante que a ficha esteja atualizada. Essa separação acompanhará os diagramas do livro. Sempre que aparecer uma promessa de consistência, perguntaremos quais duas representações ela relaciona e em que momento.

## Entenda o que a tela atual deixa de mostrar

Considere uma implementação que guarda apenas `processo_id`, `beneficiario` e `situacao`. Quando chega a retificação, a aplicação muda o beneficiário. Quando chega a aprovação, muda a situação. Esse desenho é apropriado para numerosas tarefas operacionais. Seu limite aparece quando a mesma linha precisa servir como memória completa do processo. Sem uma trilha adicional, a linha não conta quais valores anteriores existiram nem como foram autorizados.

O problema não está no comando SQL isolado. PostgreSQL permite construir histórico em tabelas, registrar auditoria e integrar mecanismos de captura de mudanças. Uma aplicação também pode manter eventos em coleções documentais. A escolha que importa é quais informações são preservadas e sob quais garantias. Confundir o estado atual com toda a história produz uma lacuna independente da marca do banco.

Para tornar essa diferença visível, o exemplo seguinte mostra apenas uma consulta de estado. É SQL ilustrativo de uma aplicação convencional, não uma API do HeraclitusDB.

```sql
SELECT beneficiario, situacao
FROM processos
WHERE processo_id = 'P-2026-001';
```

Uma resposta com Pessoa B e aprovado não revela se a retificação precedeu a decisão. Também não demonstra se a autoridade aprovou um documento depois substituído. A consulta funciona conforme seu contrato. A falha seria atribuir à resposta um significado histórico que o contrato não contém. Por isso, começaremos pela pergunta de negócio antes de escolher um formato de armazenamento.

No nosso cenário, há pelo menos três perguntas diferentes. Qual é a situação mais recente? Qual era a situação conhecida no momento da aprovação? Quais registros sustentaram a recomendação do agente? A primeira pede uma projeção atual. A segunda pede um recorte histórico. A terceira pede proveniência explícita. Um único campo `updated_at` não substitui essas três estruturas.

## Transforme mudanças em acontecimentos identificáveis

Quando o beneficiário muda, podemos registrar um acontecimento novo em vez de usar a alteração como única memória. O protocolo permanece registrado. A retificação identifica o processo, referencia o registro corrigido e descreve o motivo. A aprovação identifica a versão analisada. A recomendação do agente registra as entradas relevantes e o resultado produzido. A tela passa a ser uma interpretação desse conjunto de acontecimentos.

Essa abordagem é conhecida como _event sourcing_, ou armazenamento do estado a partir de eventos. Ela exige uma distinção entre comando e evento. Um comando solicita uma ação e pode ser recusado. Um evento registra algo que foi admitido como ocorrido no sistema. A frase solicitação de aprovação recebida não equivale a aprovação concedida. Preservar essa diferença evita que um pedido incompleto apareça como decisão definitiva.

Para organizar o raciocínio, a sequência seguinte é uma notação didática. `registrar` representa uma operação abstrata e não deve ser copiada como chamada de biblioteca.

```text
registrar ProtocoloRecebido(P-2026-001, Pessoa A)
registrar BeneficiarioRetificado(P-2026-001, Pessoa B)
registrar AprovacaoRegistrada(P-2026-001, versao_analisada)
registrar DecisaoDoAgente(P-2026-001, entradas, resultado)
```

Os nomes comunicam acontecimentos, mas ainda não bastam para um contrato confiável. A implementação precisa de identificadores estáveis, esquema de dados, validação e uma definição do momento de confirmação. Se duas requisições repetirem a retificação após uma falha de rede, precisamos distinguir retransmissão de uma segunda retificação legítima. Se um evento citar um documento ausente, precisamos representar a ausência ou recusar a admissão conforme a política.

Também precisamos delimitar a palavra fato. Um registro pode demonstrar que uma fonte informou Pessoa B, sem demonstrar que Pessoa B era o beneficiário correto no mundo. Esse cuidado será importante durante todo o livro. Preservar fielmente uma afirmação é diferente de verificar sua correspondência com a realidade. O sistema de armazenamento participa da preservação, enquanto a verificação pode exigir documentos, pessoas e regras externas.

## Separe o registro preservado das consultas

O HeraclitusDB adota um log como fonte canônica de episódios e organiza índices e visões como estruturas derivadas. No código consultado, `Episode` é a unidade de eventos em `heraclitus-core/src/event.rs`. O tipo contém identificador, horário híbrido, origem identificada por agente, sessão, categoria, conteúdo, atributos, pais e campos de validade. Esse é o ponto de partida verificável. Um envelope com campos adicionais pode ser uma proposta de domínio, mas não deve ser apresentado como se fosse esse tipo real.

Uma projeção lê episódios e produz uma representação útil. Para `P-2026-001`, ela pode calcular beneficiário atual, último ato de aprovação e situação da análise automatizada. Um índice textual facilita localizar documentos. Um índice vetorial aproxima conteúdos semanticamente semelhantes. Um grafo permite percorrer referências entre eventos. Nenhuma dessas estruturas substitui, por si, a história que lhes deu origem.

A figura apresenta essa separação antes de entrarmos nos formatos físicos. As setas mostram transformação de informação, sem sugerir que uma prova criptográfica valida o conteúdo de uma decisão.

![O protocolo e os atos seguintes formam a história preservada, da qual se calcula a consulta do processo. {w=90%}](imagens/cap00-fluxo.png)

O ponto essencial da figura é a fronteira entre preservar e calcular. A projeção pode mudar porque a aplicação ganhou uma nova regra de apresentação. Os episódios anteriores continuam disponíveis para reconstrução. Essa possibilidade depende de o histórico estar completo, de os esquemas permanecerem interpretáveis e de as dependências necessárias à reconstrução serem preservadas. Ela não dispensa planejamento de evolução e operação.

Um exemplo concreto ajuda. A primeira versão da tela mostra apenas beneficiário e situação. A segunda acrescenta uma indicação de aprovação anterior à retificação. Se os acontecimentos e suas posições foram preservados, a nova informação pode ser calculada retrospectivamente. Se guardamos somente a última linha, a alteração de tela não recria dados que nunca foram armazenados.

## Defina o que significa confirmar uma escrita

Uma requisição atravessa aplicação, processo do servidor, sistema operacional e dispositivo de armazenamento. Em cada etapa, receber dados não equivale a persistir dados. Um retorno de sucesso precisa dizer em qual fronteira a operação se tornou durável. Escrever em memória, transferir ao cache do sistema operacional e sincronizar um arquivo são etapas diferentes. Replicar acrescenta outra dimensão, que também precisa de contrato próprio.

Neste livro, evitaremos atribuir durabilidade apenas ao adjetivo imutável. Um arquivo pode ser tratado como somente leitura pela aplicação e ainda estar sujeito a privilégios administrativos, falhas de hardware ou remoção. Uma soma de verificação pode detectar alteração e não impedir que ela aconteça. Uma política de retenção pode proteger uma geração física e precisar de configuração operacional. São mecanismos complementares com limites diferentes.

No HRKL v6, a documentação junto ao código distingue identidade lógica de representação física. Um segmento RAW pode ser convertido em PACKED, com representação comprimida diferente, desde que a equivalência lógica seja verificada. Isso significa que preservar o histórico não exige conservar para sempre os mesmos bytes físicos. Exige preservar os registros canônicos e as condições de sua verificação. O capítulo de armazenamento desenvolverá essa diferença.

Para o processo sintético, o recibo de uma retificação deve permitir identificar o acontecimento aceito. A aplicação também precisa saber se o resultado inclui persistência local, confirmação de grupo ou outra política. Se a conexão cair antes do recibo, o resultado fica desconhecido para o cliente. A solução não é concluir que nada ocorreu. É consultar ou repetir sob uma regra de idempotência adequada.

## Evite transformar preservação em promessa absoluta

Há três compromissos distintos em uma arquitetura de evidências. Preservação busca manter os dados necessários. Integridade permite verificar se uma representação corresponde à identidade esperada. Proveniência registra de onde veio a informação e quais relações foram declaradas. Nenhum deles demonstra sozinho intenção humana, autorização institucional ou acerto de uma conclusão automatizada.

O processo `P-2026-001` pode conter uma aprovação criptograficamente íntegra e semanticamente errada. A autoridade pode ter analisado uma versão incompleta. O agente pode ter recebido documentos incorretos. Uma credencial legítima pode ter sido usada indevidamente. O log preserva essas ocorrências conforme o que foi registrado. Investigar sua legitimidade requer comparar o registro com políticas, credenciais, documentos e contexto.

Também existe um custo de preservar. Eventos ocupam espaço, carregam dados sensíveis e precisam de interpretação futura. Replicar tudo indefinidamente pode ser inadequado. O planejamento deve determinar quais conteúdos ficam no episódio, quais documentos ficam em repositório externo e quais referências permitem verificar esses documentos. A retenção precisa ser pensada no nível da informação e no nível das gerações físicas, sem confundir eliminação de duplicatas de armazenamento com eliminação de história.

Uma boa decisão técnica explicita essas escolhas. O livro não pretende estabelecer requisitos jurídicos universais. Quando usarmos termos como custódia e evidência, estaremos examinando mecanismos de engenharia. A adequação de um procedimento real depende de avaliação especializada e das regras da organização. Esse limite evita substituir análise institucional por uma afirmação promocional sobre o banco.

## Analise uma falha antes de escolher uma solução

Imagine que o agente consultou uma projeção atrasada. O log já contém a retificação para Pessoa B, mas a tela usada pelo agente ainda mostra Pessoa A. O agente recomenda a aprovação. Em seguida, a projeção alcança o log e mostra Pessoa B. Um auditor consulta a tela atual e conclui que a recomendação considerou Pessoa B. A conclusão é incorreta mesmo que nenhum byte tenha sido alterado.

Para explicar o incidente, precisamos registrar a fronteira de leitura da projeção e os identificadores das entradas consumidas. A recomendação deve distinguir o último evento existente do último evento efetivamente observado. O número de sequência do log ajuda a expressar essa fronteira. O campo de pais pode registrar dependências explícitas. A aplicação deve decidir se uma projeção atrasada é aceitável para aquela ação.

O tratamento não deve apagar a recomendação original. Uma nova análise pode revogar, substituir ou complementar a anterior por meio de outro evento. Assim, preservamos o erro e sua correção. O caso mostra por que a disciplina do registro precisa abranger leitura e decisão. Escrever eventos, sem contextualizar as entradas que deram origem a uma ação, deixa uma história organizada, porém insuficiente.

Outro risco é assumir que todo índice perdido é trivialmente recuperável. Reconstruir pode exigir muito tempo e memória. Um log completo permite a recuperação conceitual, mas a operação ainda precisa de procedimentos, capacidade e critérios de disponibilidade. Por isso, trataremos visões como reconstruíveis sem chamá-las de irrelevantes. Elas fazem parte do serviço prestado aos leitores e às aplicações.

## Exercite a diferença entre valor e história

Considere quatro registros. Primeiro, o protocolo informa Pessoa A. Segundo, uma aprovação referencia esse protocolo. Terceiro, uma retificação informa Pessoa B. Quarto, o agente recomenda continuidade após ler a retificação. A projeção atual exibe Pessoa B e aprovado. Explique quais registros são necessários para responder se a primeira aprovação analisou Pessoa B e se a recomendação posterior analisou Pessoa B.

**Resposta comentada.** A primeira pergunta exige o protocolo e a aprovação, incluindo a referência à versão analisada. A retificação posterior não muda retroativamente a entrada daquela aprovação. A segunda pergunta exige a recomendação, a retificação e o contexto de leitura registrado. A projeção atual serve como acesso rápido, mas não substitui essas referências. Se o contexto de leitura estiver ausente, a resposta correta é reconhecer a limitação, não inferir a entrada a partir do estado atual.

O exercício também sugere um critério para revisar requisitos. Para cada pergunta de auditoria, identifique os dados necessários e o momento em que serão capturados. Depois determine quem pode produzi-los, como serão validados e como serão consultados. Esse percurso reduz a chance de descobrir, após o incidente, que o evento mais importante existia somente em uma variável temporária da aplicação.

## Referências e limites da leitura

Esta edição usa a consulta local de 1 de outubro de 2026 ao commit `e354a99c0651438981722600ddb5a0801a5c530d`. A descrição de `Episode` vem de [crates/heraclitus-core/src/event.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-core/src/event.rs). A separação entre identidade lógica e representação física está documentada e implementada em [crates/heraclitus-log/src/v6/mod.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/src/v6/mod.rs).

O [README do projeto](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/README.md) fornece seu posicionamento. A advertência em [docs/md/SPEC-new/STATUS.md](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/docs/md/SPEC-new/STATUS.md) orienta a não tratar propostas como implementação. Exemplos deste capítulo são modelos didáticos. Não executamos uma aplicação administrativa nem medimos durabilidade durante esta revisão. O próximo passo é comparar responsabilidades transacionais e históricas com critérios explícitos.
