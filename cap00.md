# Preserve a história antes de calcular o estado

> “A verdade é o log. O banco de dados é um cache de um subconjunto do log.”
>
> — Pat Helland, *Immutability Changes Everything*, 2015

> “A desconfiança é a qualidade mais necessária ao enxadrista.”
>
> — Frase atribuída a Siegbert Tarrasch

Gotardo pôs a pasta de treinamento sobre a mesa e perguntou quem, afinal, tinha sido aprovado. Fred motinha, analista e dono de uma apresentação com seis slides, apontou para a tela: Pessoa B. Gotardo, servidora do protocolo com experiência suficiente para desconfiar de telas muito tranquilas, abriu a primeira folha: Pessoa A. Na ponta da mesa, Kleber Giordani, a auditora, fez a pergunta que derrubou os seis slides sem tocar no projetor:

— E quem aparecia quando a aprovação foi dada?

O silêncio durou o tempo de Velho Satanico, o administrador de banco de dados — DBA, na sigla inglesa —, pousar a xícara. Esmyke, a engenheira da equipe, já puxava uma cadeira para examinar os registros. Kleber Giordani, que também responde pela segurança, fechou o compartilhamento da tela antes que alguém tentasse resolver o mistério distribuindo a pasta inteira. A nossa história começa assim: cinco profissionais competentes diante de uma pergunta que um campo atualizado não consegue responder.

O processo sintético se chama `P-2026-001`. As beneficiárias aparecem apenas como **Pessoa A** e **Pessoa B**, rótulos que permanecerão nos códigos, nas figuras e no laboratório. O protocolo informa Pessoa A, recebe um documento e segue para análise. Depois chega uma retificação para Pessoa B; há uma aprovação e uma recomendação automatizada. Na tela atual, beneficiária e situação cabem em dois campos. Para explicar a decisão anterior, porém, precisamos saber quais alterações, documentos e regras estavam disponíveis e qual versão chegou ao agente. Uma transação confirmada não fornece sozinha essa história.

Este escritório, sua equipe, as beneficiárias e os documentos são fictícios. As cenas encenam problemas de engenharia; não relatam uma implantação ou um procedimento oficial de organização real. Você vai acompanhar a equipe estudando o HeraclitusDB, com a familiaridade de quem já conhece aplicações, transações e estruturas de dados, mas talvez ainda não tenha construído um armazenamento orientado a eventos. O objetivo é aprender a preservar história, reconstruir consultas e avaliar evidências. E, se possível, voltar para casa sem uma reunião extra para explicar o que a reunião anterior decidiu.


## Heráclito e a pergunta sobre permanência

Heráclito foi um filósofo grego de Éfeso, ativo por volta de 500 a.C., antes de Sócrates. Seus escritos chegaram até nós principalmente em fragmentos citados por outros autores. Sua importância está na investigação da mudança, da relação entre opostos e da unidade que permite compreender um mundo em transformação. A imagem do rio ajuda a formular uma pergunta: como reconhecer uma coisa cuja composição muda? A tradição de interpretação dos fragmentos é complexa; não precisamos reduzir toda a filosofia do autor à frase popular sobre entrar no mesmo rio. [Referência histórica — Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/heraclitus/), acesso em 1 out. 2026.

Heráclito entra nessa sala como uma boa pergunta, não como fornecedor de software. O identificador `P-2026-001` permanece enquanto beneficiária, documentos e situação mudam. O que nos permite reconhecer o processo ao longo dessas transformações? Essa é a analogia didática. Heráclito não propôs logs, bancos de dados ou provas criptográficas. O nome inspira a investigação; as garantias precisam aparecer nos mecanismos que vamos examinar.

## Um vocabulário para acompanhar a história

Chamaremos de **estado** a representação de algo em determinado recorte: o beneficiário conhecido agora, por exemplo. Um **evento** registra um acontecimento admitido pelo sistema, como o recebimento de uma retificação. Um **log**, ou registro sequencial, conserva entradas numa ordem definida. Uma **projeção** calcula uma representação útil a partir dessas entradas. O adjetivo **canônico** identifica a fonte que o contrato escolhe como referência para reconstrução; não significa que todas as suas declarações sejam verdadeiras no mundo.

Gotardo conhece uma versão bastante concreta dessa separação: a pasta conserva os atos; a ficha sobre a capa facilita encontrar a situação. Se alguém troca a ficha, as folhas de dentro não se reescrevem por educação. Se guarda todas as folhas, a ficha tampouco se atualiza por telepatia. O **log**, palavra inglesa para registro sequencial, cumpre aqui o papel da história preservada. A **projeção** faz o trabalho da ficha: calcula uma leitura útil. Sempre que prometermos consistência, teremos de dizer quais representações concordam e em que momento.

## Entenda o que a tela atual deixa de mostrar

Considere uma implementação que guarda apenas `processo_id`, `beneficiario` e `situacao`. Quando chega a retificação, a aplicação muda o beneficiário. Quando chega a aprovação, muda a situação. Esse desenho é apropriado para numerosas tarefas operacionais. Seu limite aparece quando a mesma linha precisa servir como memória completa do processo. Sem uma trilha adicional, a linha não conta quais valores anteriores existiram nem como foram autorizados.

O problema não está no comando SQL isolado. PostgreSQL permite construir histórico em tabelas, registrar auditoria e integrar mecanismos de captura de mudanças. Uma aplicação também pode manter eventos em coleções documentais. A escolha que importa é quais informações são preservadas e sob quais garantias. Confundir o estado atual com toda a história produz uma lacuna independente da marca do banco.

Para tornar essa diferença visível, o exemplo seguinte mostra apenas uma consulta de estado. É SQL ilustrativo de uma aplicação convencional, não uma API do HeraclitusDB.

```sql
SELECT beneficiario, situacao
FROM processos
WHERE processo_id = 'P-2026-001';
```

Fred motinha leu o resultado: Pessoa B, aprovado. Já ia recuperar o slide quando Kleber Giordani perguntou se a retificação tinha vindo antes da decisão. A consulta não dizia. Também não dizia se a autoridade analisara um documento depois substituído. O SQL havia cumprido exatamente o combinado: mostrar o estado consultado. A investigação é que estava exigindo outra coisa. Começar pela pergunta de negócio poupa muito entusiasmo desperdiçado com formatos de armazenamento.

No nosso cenário, há pelo menos três perguntas diferentes. Qual é a situação mais recente? Qual era a situação conhecida no momento da aprovação? Quais registros sustentaram a recomendação do agente? A primeira pede uma projeção atual. A segunda pede um recorte histórico. A terceira pede proveniência explícita. Um único campo `updated_at` não substitui essas três estruturas.

## Transforme mudanças em acontecimentos identificáveis

Quando o beneficiário muda, podemos registrar um acontecimento novo em vez de usar a alteração como única memória. O protocolo permanece registrado. A retificação identifica o processo, referencia o registro corrigido e descreve o motivo. A aprovação identifica a versão analisada. A recomendação do agente registra as entradas relevantes e o resultado produzido. A tela passa a ser uma interpretação desse conjunto de acontecimentos.

O nome inglês desse modo de organizar a história é _event sourcing_: o estado é obtido a partir dos eventos preservados. Velho Satanico traduziu para a mesa: “Primeiro os acontecimentos; depois a conta do que eles significam agora.” Há um cuidado indispensável nessa conta. **Comando** pede uma ação e pode ser recusado; **evento** registra algo admitido como ocorrido no sistema. Gotardo receber um pedido de aprovação não significa que o pedido foi aprovado. Se confundirmos essas duas frases, o processo avança pelo poder do vocabulário, uma automação bastante eficiente para produzir problemas.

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

Esmyke propõe uma segunda versão da tela: além da situação, ela deve avisar quando a aprovação antecedeu a retificação. Se os acontecimentos e suas posições estiverem preservados, dá para calcular esse aviso retrospectivamente. Se só restou a última linha, o novo botão não terá de onde tirar a resposta. Velho Satanico tem carinho por telas, mas estabelece um limite: “Interface bonita não faz arqueologia de dado que nunca foi guardado.”

## Defina o que significa confirmar uma escrita

Uma requisição atravessa aplicação, processo do servidor, sistema operacional e dispositivo de armazenamento. Em cada etapa, receber dados não equivale a persistir dados. Um retorno de sucesso precisa dizer em qual fronteira a operação se tornou durável. Escrever em memória, transferir ao **cache**, a área de reaproveitamento do sistema operacional, e sincronizar um arquivo são etapas diferentes. Replicar acrescenta outra dimensão, que também precisa de contrato próprio.

Neste livro, evitaremos atribuir durabilidade apenas ao adjetivo imutável. Um arquivo pode ser tratado como somente leitura pela aplicação e ainda estar sujeito a privilégios administrativos, falhas de hardware ou remoção. Uma soma de verificação pode detectar alteração e não impedir que ela aconteça. Uma política de retenção pode proteger uma geração física e precisar de configuração operacional. São mecanismos complementares com limites diferentes.

No HRKL v6, a documentação junto ao código distingue identidade lógica de representação física. Um segmento RAW pode ser convertido em PACKED, com representação comprimida diferente, desde que a equivalência lógica seja verificada. Isso significa que preservar o histórico não exige conservar para sempre os mesmos bytes físicos. Exige preservar os registros canônicos e as condições de sua verificação. O capítulo de armazenamento desenvolverá essa diferença.

No ensaio da equipe, a conexão cai justamente antes do recibo da retificação. Fred motinha conclui que nada foi gravado; Esmyke segura sua mão antes da segunda tentativa. Ausência de resposta significa **resultado desconhecido para o cliente**, não ausência do acontecimento. O recibo deveria identificar o que foi aceito e qual política de confirmação foi cumprida: persistência local, confirmação de grupo ou outra fronteira declarada. Para retomar, consultamos a identidade da operação ou repetimos sob uma regra de **idempotência**, isto é, repetição que não cria um segundo efeito além do primeiro conforme o contrato.

No HeraclitusDB, essa fronteira tem nome e valor padrão. A política de sincronização `FsyncPolicy` admite `Always`, que sincroniza o arquivo a cada append, e `GroupCommit`, que agenda a sincronização em intervalos enquanto houver escrita pendente. O padrão é `GroupCommit` com cinco milissegundos. O comentário junto ao código avisa, sem rodeios, que nesse modo o recibo garante visibilidade, não a durabilidade de cada append: quem precisa de um recibo durável escolhe `Always` ou pede um `flush` explícito. Fred motinha achou a nota pequena demais para um assunto tão grande. Velho Satanico respondeu que notas pequenas costumam decidir auditorias grandes, e que cinco milissegundos são uma eternidade para quem tropeça no cabo de energia.

## Evite transformar preservação em promessa absoluta

Há três compromissos distintos em uma arquitetura de evidências. Preservação busca manter os dados necessários. Integridade permite verificar se uma representação corresponde à identidade esperada. Proveniência registra de onde veio a informação e quais relações foram declaradas. Nenhum deles demonstra sozinho intenção humana, autorização institucional ou acerto de uma conclusão automatizada.

O processo `P-2026-001` pode conter uma aprovação criptograficamente íntegra e semanticamente errada. A autoridade pode ter analisado uma versão incompleta. O agente pode ter recebido documentos incorretos. Uma credencial legítima pode ter sido usada indevidamente. O log preserva essas ocorrências conforme o que foi registrado. Investigar sua legitimidade requer comparar o registro com políticas, credenciais, documentos e contexto.

Também existe um custo de preservar. Eventos ocupam espaço, carregam dados sensíveis e precisam de interpretação futura. Replicar tudo indefinidamente pode ser inadequado. O planejamento deve determinar quais conteúdos ficam no episódio, quais documentos ficam em repositório externo e quais referências permitem verificar esses documentos. A retenção precisa ser pensada no nível da informação e no nível das gerações físicas, sem confundir eliminação de duplicatas de armazenamento com eliminação de história.

Uma boa decisão técnica explicita essas escolhas. O livro não pretende estabelecer requisitos jurídicos universais. Quando usarmos termos como custódia e evidência, estaremos examinando mecanismos de engenharia. A adequação de um procedimento real depende de avaliação especializada e das regras da organização. Esse limite evita substituir análise institucional por uma afirmação promocional sobre o banco.

## Analise uma falha antes de escolher uma solução

Vamos fazer a falha acontecer na nossa história, sem fingir que executamos um teste. O log já recebeu a retificação para Pessoa B, mas o agente consulta uma projeção atrasada, ainda com Pessoa A. Ele recomenda a aprovação. Depois a projeção alcança o log. Fred motinha abre a tela para explicar o resultado e encontra Pessoa B; parece óbvio que o agente a considerou. Gotardo reconhece o truque involuntário: a ficha chegou atrasada e agora está contando a conversa como se sempre tivesse estado em dia. Nenhum byte precisa ter sido adulterado para essa conclusão histórica estar errada.

Para explicar o incidente, precisamos registrar a fronteira de leitura da projeção e os identificadores das entradas consumidas. A recomendação deve distinguir o último evento existente do último evento efetivamente observado. O número de sequência do log ajuda a expressar essa fronteira. O campo de pais pode registrar dependências explícitas. A aplicação deve decidir se uma projeção atrasada é aceitável para aquela ação.

Kleber Giordani não pede que a recomendação desapareça para o relatório ficar bonito. Pede uma nova análise que revogue, substitua ou complemente a anterior por outro evento. O erro e a correção precisam continuar identificáveis. Isso muda o alcance da disciplina: além de registrar o que escrevemos, temos de registrar o que lemos antes de decidir. Uma história bem ordenada pode continuar insuficiente se esconder as entradas da decisão.

Outro risco é assumir que todo índice perdido é trivialmente recuperável. Reconstruir pode exigir muito tempo e memória. Um log completo permite a recuperação conceitual, mas a operação ainda precisa de procedimentos, capacidade e critérios de disponibilidade. Por isso, trataremos visões como reconstruíveis sem chamá-las de irrelevantes. Elas fazem parte do serviço prestado aos leitores e às aplicações.

## Exercite a diferença entre valor e história

Gotardo distribui quatro cartões para encerrar o encontro. No primeiro, o protocolo informa Pessoa A. No segundo, uma aprovação referencia esse protocolo. No terceiro, a retificação informa Pessoa B. No quarto, o agente recomenda continuidade após ler a retificação. A tela atual mostra Pessoa B e aprovado. Fred motinha fica com a tarefa de responder, sem usar o slide: quais cartões explicam se a primeira aprovação analisou Pessoa B? E quais explicam se a recomendação posterior a analisou?

**Resposta comentada.** A primeira pergunta exige o protocolo e a aprovação, incluindo a referência à versão analisada. A retificação posterior não muda retroativamente a entrada daquela aprovação. A segunda pergunta exige a recomendação, a retificação e o contexto de leitura registrado. A projeção atual serve como acesso rápido, mas não substitui essas referências. Se o contexto de leitura estiver ausente, a resposta correta é reconhecer a limitação, não inferir a entrada a partir do estado atual.

Você pode aplicar a mesma pergunta aos requisitos do seu sistema: que dado será necessário para explicar cada decisão, e em qual instante ele deve ser capturado? Depois entram produtor, validação e consulta. É melhor descobrir isso agora do que procurar, meses depois, uma informação cuja única existência foi numa variável temporária. Variável temporária não comparece à auditoria, por mais convites que a equipe envie.

> **Lance de Kleber.** Depois da reunião, Kleber Giordani montou uma posição no tabuleiro de bolso e perguntou a Fred motinha se as brancas ainda podiam rocar. Fred contou as peças, examinou o rei, conferiu as torres e respondeu que sim. Errou: o rei já tinha passeado até a casa vizinha e voltado, coisa que nenhuma fotografia do tabuleiro mostra. A notação FEN, usada para descrever posições, precisou ganhar campos extras para o direito de roque, a captura *en passant* e a contagem de lances justamente porque o desenho das peças mente por omissão. E a regra da tripla repetição nem com esses campos se resolve: exige a partida inteira. — Então o tabuleiro é a tela — disse Fred. — E a planilha de anotação é o log — respondeu Kleber. Foi a primeira vez que Fred viu alguém respeitar uma planilha.

## Referências e limites da leitura

Esta edição relê o código da release v3.0.6, commit `51aa95e4b30cbc383c720666ae51934a89b598b9`, em 25 de novembro de 2026. A política de sincronização padrão está em [crates/heraclitus-core/src/config.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-core/src/config.rs). A descrição de `Episode` vem de [crates/heraclitus-core/src/event.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-core/src/event.rs). A separação entre identidade lógica e representação física está documentada e implementada em [crates/heraclitus-log/src/v6/mod.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-log/src/v6/mod.rs).

O [README do projeto](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/README.md) fornece seu posicionamento. A advertência em [docs/md/SPEC-new/STATUS.md](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/docs/md/SPEC-new/STATUS.md) orienta a não tratar propostas como implementação. Exemplos deste capítulo são modelos didáticos. Não executamos uma aplicação administrativa nem medimos durabilidade durante esta revisão. O próximo passo é comparar responsabilidades transacionais e históricas com critérios explícitos.
