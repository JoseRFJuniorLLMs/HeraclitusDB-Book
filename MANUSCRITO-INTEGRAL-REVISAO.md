<!-- Cópia de leitura. Fontes canônicas de composição: intro/*.md e cap*.md. -->

# Informações editoriais

Autor — Jose R F Junior.

Título — HeraclitusDB — O banco que não esquece.

Manuscrito em revisão, organizado conforme as orientações fornecidas da Casa do Código. A editora atribuirá os dados catalográficos e os ISBNs na etapa editorial correspondente.

Esta edição de trabalho utiliza exemplos sintéticos. Referências a órgãos públicos não indicam endosso ou implantação institucional. Os exemplos didáticos e a implementação do produto têm contratos distintos, identificados no texto.

---

# Dedicatória

*Às minhas filhas, Lais Electra, Coraline Ximenes e Elizabeth Bedoya, dedico este livro com todo o meu amor.*

---

# Sobre o autor

**Jose R F Junior** é Engenheiro de Inteligência Artificial, pesquisador e o criador do ecossistema NietzscheDB, HeraclitusDB e da plataforma EVA. Atua como servidor público federal, articulando o rigor de ambientes institucionais com investigações de vanguarda sobre persistência, criptografia, geometria de dados e governança de agentes autônomos. É autor das obras *Sarmoung*, *A Mente de EVA* e *NietzscheDB: O Abismo que Te Observa*.

---

# Prefácio

Há rios que parecem imóveis quando vistos da ponte. A água de agora, porém, não é a água que passou há um minuto. Os bancos de dados modernos sabem mostrar a superfície com velocidade admirável; a dificuldade começa quando alguém pergunta pelas águas anteriores.

No escritório fictício desta obra, Fred motinha tinha seis slides, uma tela verde e uma aprovação. Gotardo possuía o protocolo original de `P-2026-001`. Esmyke conhecia a aplicação. Velho Satanico sabia onde o banco guardava o estado. Kleber Giordani fez uma pergunta que atravessou as cinco certezas:

— Que informações estavam disponíveis no instante em que essa aprovação foi registrada?

O nome da pessoa beneficiária mudara de Pessoa A para Pessoa B. A tela atual já exibia a retificação, mas uma decisão anterior precisava ser explicada segundo o conhecimento e as regras de seu próprio momento. Fred voltou os slides. Velho Satanico abriu o histórico. Nenhum deles podia reconstruir o passado a partir de um campo que contivesse apenas o último valor.

A cena é inventada, assim como os personagens e os documentos. A dificuldade é real como problema de engenharia. Uma representação atual pode ser correta e insuficiente. Não é preciso acusar o banco relacional de mentira para reconhecer que um registro substituído não conserva, por si só, a justificativa da substituição. O HeraclitusDB nasce neste livro como investigação de um contrato mais exigente: acrescentar acontecimentos, conservar sua ordem sob regras declaradas, produzir estados derivados e permitir verificações com limites explícitos.

O livro NietzscheDB desceu ao abismo da cognição e perguntou que forma uma memória deve possuir para pensar. Nesta obra, voltamos à margem de outro problema: uma memória que muda deve conseguir contar como mudou. O rio é a imagem. O código e a evidência terão de fazer o trabalho.

## As pessoas que atravessam o rio

Esmyke cuida da engenharia e prefere desenhar o problema antes de escolher a ferramenta. Velho Satanico administra o banco e costuma perguntar como a solução se comporta depois que alguém tropeça no cabo. O apelido rende comentários; no plantão, o que importa é saber onde ficou a cópia de segurança.

Gotardo trabalha no protocolo, conhece as exceções que nunca aparecem no fluxograma e lembra à equipe que existe gente esperando do outro lado da tela. Kleber Giordani reúne o trabalho de segurança e a análise de evidências. Ajuda a transformar desconfiança em testes com limites e resultados verificáveis; uma pergunta curta dele pode poupar meses de explicações constrangidas.

Fred motinha é o analista que chega com ideias, entusiasmo e uma apresentação quase pronta. Também faz as perguntas que muitos leitores fariam, inclusive aquelas que parecem simples demais até obrigarem a equipe a explicar melhor. Esses cinco colegas não sabem tudo: às vezes Velho Satanico se precipita, Esmyke esquece uma hipótese e Kleber Giordani precisa rever o próprio recorte. É assim que uma equipe aprende alguma coisa.

Os beneficiários do processo fictício `P-2026-001` aparecem como `Pessoa A` e `Pessoa B`. Esses rótulos são conservados no texto, nos exemplos de código, nos diagramas e nos dados do laboratório. Eles permitem acompanhar o protocolo, a retificação e a versão considerada em cada decisão.

A equipe, suas conversas e seus incidentes são recursos de ficção didática. O processo passa por protocolo, retificação, aprovação e recomendação de um agente. Não descreve uma implantação em órgão público nem um procedimento jurídico real. O humor recai sobre nossos hábitos de engenharia: a pressa de concluir, a confiança no indicador verde, o botão que parecia inofensivo. O efeito de uma decisão sobre quem espera atendimento merece cuidado, mesmo quando a história é pequena.

## História das ideias e significado dos termos

O NietzscheDB empresta a esta obra uma disposição literária: partir de uma imagem que incomoda, fazer uma pergunta concreta e levar o leitor até o mecanismo. Aqui a imagem recorrente é o rio. Seu curso nos ajuda a pensar, mas não serve como prova de durabilidade, causalidade ou segurança. Quando a metáfora termina, precisamos saber o que o código faz.

Heráclito, Nietzsche e Hume entram como filósofos, com contexto e referências para suas ideias. Não vamos contratar Heráclito como arquiteto de sistemas distribuídos nem atribuir um compilador a Hume. Codd, Lamport, Gray, Merkle e outros pesquisadores aparecem junto das contribuições que ajudam a compreender dados, recuperação, ordem e verificação. Conhecer seus nomes também é conhecer as perguntas que tornaram certas ferramentas necessárias.

Os termos em inglês chegam acompanhados de significado e uso. Um *log* é uma sequência de registros; aqui ele guarda acontecimentos numa ordem definida. *Append-only* significa que se acrescentam registros: uma correção entra como outro acontecimento, com relação explícita ao anterior. *Replay* é a reaplicação dos eventos para reconstruir uma visão. Velho Satanico pode comparar isso a refazer uma conta pelos lançamentos. A comparação ajuda até o momento em que precisamos discutir versões das regras, repetição e efeitos externos. Então abrimos esses detalhes juntos.

O mesmo vale para *payload*, a carga útil de uma mensagem; *snapshot*, um instantâneo do estado; *checkpoint*, um marco de progresso conservado; e *watermark*, a posição até a qual uma estrutura foi atualizada. O nome estrangeiro continua disponível para quem vai ler a documentação. A explicação em português permite perceber o que muda quando aquela peça falha. Você não precisa decorar uma senha em inglês para participar da conversa.

## O percurso que vamos construir

Começamos com a diferença entre o que a tela mostra e os acontecimentos que permitem chegar àquela tela. A partir daí, acompanhamos registros, posições no log, relógios híbridos, dependências, recuperação e integridade. Depois vêm consultas ao passado, projeções, busca multimodal, processamento analítico e execução de expressões. Cada assunto reaparece quando a equipe precisa resolver uma dificuldade que o mecanismo anterior deixou aberta.

Na fronteira de ingestão, Gotardo e Esmyke descobrem que receber uma mensagem não é o mesmo que compreendê-la. Uma fonte pode repetir entregas, perder conexão ou inventar um valor que o esquema ainda não conhece. Kleber Giordani ajuda a preparar os testes adversariais do Agent-Atack-Heraclitus 2.0. Kleber Giordani exige que a conclusão do teste venha de uma observação verificável. Fred motinha aprende, entre outras coisas, que um agente anunciar vitória e um oráculo confirmar o resultado são acontecimentos diferentes.

A governança de ferramentas e o Sentinel levam essas perguntas até decisões e respostas operacionais. O estudo de auditoria pública reúne as peças numa simulação com dados sintéticos. No encerramento, vamos discutir critérios de qualificação e executar um laboratório local. A viagem tem 31 capítulos e um laboratório complementar, distribuídos por oito partes. O processo fictício permanece pequeno para que você consiga enxergar o efeito de cada escolha.

## Para quem escrevemos

Escrevemos para desenvolvedores e arquitetos que já construíram aplicações e querem compreender melhor o preço de perder uma história. Conhecimentos básicos de transações e estruturas de dados ajudam. Os conceitos de sistemas distribuídos necessários ao percurso serão apresentados a partir dos problemas. Profissionais de segurança e auditoria podem acompanhar os mesmos cenários para formular perguntas sobre autorização, preservação e verificação, mesmo sem utilizar todo o código.

Os trechos em Rust mostram componentes do projeto ou modelos didáticos identificados como tais. Um pseudocódigo ajuda a entender uma ideia; a indicação de que ele é pseudocódigo evita uma tarde à procura de uma função que não existe. Nos exercícios, tente responder antes de consultar o comentário. Se você conseguir explicar a dúvida de Fred motinha para Gotardo, com clareza e sem esconder a parte difícil numa sigla, já fez uma boa parte do trabalho.

Quem prefere experimentar primeiro pode começar pelo capítulo _Reconstrua uma história e verifique uma prova no laboratório_. O programa usa Python e a biblioteca padrão, sem rede ou credenciais. Você poderá reconstruir estados, repetir uma entrega e verificar uma prova de inclusão. O exemplo tem formato próprio; não implementa o HRKL nem verifica seus segmentos. Ele é uma bancada pequena onde podemos observar o princípio antes de examinar a máquina maior.

## Como ler exemplos, código e propostas

A base técnica desta edição vem dos snapshots locais consultados em 1 out. 2026. A referência do HeraclitusDB é o commit `e354a99c0651438981722600ddb5a0801a5c530d`; a do laboratório de ataques é `11ac5b834560351e3416f0caf89f4d258527201b`. A revisão de voz narrativa de 26 out. 2026 trabalha sobre essa base. Ela não equivale a uma nova auditoria do código atual. Arquivos locais adicionais do Forge e do NietzscheDB são identificados nas passagens que os utilizam.

Ao longo da leitura, distinguimos o que foi localizado na implementação consultada, o que uma especificação propõe e o que um exemplo simplifica para ensinar. Isso faz diferença nas integrações de segurança, no carimbo do tempo, no processamento analítico e nas promessas de produção. A data e a configuração fazem parte da resposta. Uma página da branch principal pode mudar; uma observação reproduzível precisa conservar a revisão usada.

Os repositórios centrais são [HeraclitusDB](https://github.com/JoseRFJuniorLLMs/HeraclitusDB) e [Agent-Atack-Heraclitus 2.0](https://github.com/JoseRFJuniorLLMs/Agent-Atack-Heraclitus-2.0). Os capítulos apontam arquivos específicos para você investigar. O termo *fixture* designa o ambiente preparado para repetir um teste; *tenant*, um domínio de isolamento; e *provider*, o provedor de um modelo ou serviço. Quando aparecer *fail-closed*, leia como recusar uma operação se uma condição necessária não puder ser confirmada. As consequências de cada escolha serão tratadas junto dos incidentes.

## Uma evidência precisa de uma pergunta bem formulada

Se alguém mostrar um hash e disser que ele prova tudo, Kleber Giordani vai pedir que termine a frase: prova o quê? Um hash pode relacionar bytes a um compromisso conhecido. Uma assinatura pode ligar esse compromisso a uma chave cuja confiança foi estabelecida. Um carimbo pode acrescentar uma afirmação de tempo sob um protocolo específico. A correção da decisão e a veracidade do documento original exigem outras verificações.

O HeraclitusDB é um projeto independente. Sua existência não concede endosso governamental nem certificação automática. Nos capítulos sobre auditoria e soberania, a simulação permite estudar requisitos e mecanismos sem atribuir uma implantação institucional que as fontes não demonstraram.

Voltamos à sala, mas já não olhamos para o indicador verde do mesmo modo. Fred motinha conserva os seis slides; Gotardo, a retificação; Esmyke, o desenho da aplicação; Velho Satanico, a disciplina do registro; Kleber Giordani, a pergunta que nenhuma imagem bonita substitui.

**Se o rio muda, mostre o caminho da água.** É por essa margem que começamos.

---

# Preserve a história antes de calcular o estado

Gotardo entrou na sala com uma pasta que pesava menos que a dúvida que carregava. Na capa de `P-2026-001`, o nome de Pessoa B. No protocolo original, Pessoa A. Fred motinha, orgulhoso de seis slides impecáveis, mostrou a tela verde: aprovado. Kleber Giordani não olhou para a cor; procurou a versão que a decisão havia utilizado.

— Quem estava registrado quando a aprovação aconteceu? — perguntou.

Velho Satanico deixou a xícara no pires. Esmyke abriu o caderno de engenharia. Durante um instante, a sala teve cinco pessoas, três respostas e nenhuma prova. A tela mostrava o presente com uma convicção que a história não autorizava. O problema não era decidir se Pessoa A ou Pessoa B tinha razão; era recuperar o percurso dos registros, as autorizações e a informação disponível em cada etapa.

Este é um caso inteiramente fictício, criado para acompanhar o leitor. Pessoa A e Pessoa B são rótulos sintéticos, preservados nos códigos, diagramas e exercícios. Esmyke trabalha na engenharia; Velho Satanico cuida da persistência; Gotardo conhece o protocolo; Fred motinha analisa as demandas; Kleber Giordani examina segurança e evidências. São cinco personagens, com funções distintas e falhas humanas reconhecíveis. O livro começa onde a tela termina: na pergunta sobre o passado que não pode ser respondida por um único campo atualizado.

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

Gotardo distribui quatro cartões para encerrar o encontro. Nesta variação do exercício, o primeiro cartão protocola Pessoa A; o segundo registra uma aprovação que referencia esse protocolo; o terceiro contém a retificação para Pessoa B. No quarto, o agente recomenda continuidade após ler a retificação. A tela atual mostra Pessoa B e aprovado. Fred motinha fica com a tarefa de responder, sem usar o slide: quais cartões explicam se a primeira aprovação analisou Pessoa B? E quais explicam se a recomendação posterior a analisou?

**Resposta comentada.** A primeira pergunta exige o protocolo e a aprovação, incluindo a referência à versão analisada. A retificação posterior não muda retroativamente a entrada daquela aprovação. A segunda pergunta exige a recomendação, a retificação e o contexto de leitura registrado. A projeção atual serve como acesso rápido, mas não substitui essas referências. Se o contexto de leitura estiver ausente, a resposta correta é reconhecer a limitação, não inferir a entrada a partir do estado atual.

Você pode aplicar a mesma pergunta aos requisitos do seu sistema: que dado será necessário para explicar cada decisão, e em qual instante ele deve ser capturado? Depois entram produtor, validação e consulta. É melhor descobrir isso agora do que procurar, meses depois, uma informação cuja única existência foi numa variável temporária. Variável temporária não comparece à auditoria, por mais convites que a equipe envie.

Ao fechar a pasta, Gotardo percebeu que já não bastava perguntar “quem está na tela?”. Fred motinha reformulou: “Qual acontecimento fez essa tela existir?”. Era uma pergunta menos confortável e muito mais útil. Kleber Giordani guardou os dois enunciados: um descrevia estado; o outro abria a investigação da história.

## Referências e limites da leitura

Esta edição usa a consulta local de 1 de outubro de 2026 ao commit `e354a99c0651438981722600ddb5a0801a5c530d`. A descrição de `Episode` vem de [crates/heraclitus-core/src/event.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-core/src/event.rs). A separação entre identidade lógica e representação física está documentada e implementada em [crates/heraclitus-log/src/v6/mod.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/src/v6/mod.rs).

O [README do projeto](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/README.md) fornece seu posicionamento. A advertência em [docs/md/SPEC-new/STATUS.md](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/docs/md/SPEC-new/STATUS.md) orienta a não tratar propostas como implementação. Exemplos deste capítulo são modelos didáticos. Não executamos uma aplicação administrativa nem medimos durabilidade durante esta revisão. O próximo passo é comparar responsabilidades transacionais e históricas com critérios explícitos.

---

# Compare bancos pelo contrato que precisam cumprir

Fred motinha anunciou a revolução dos bancos de dados com três logotipos e uma seta apontando para a palavra MODERNO. Velho Satanico, que já enterrara tecnologias anunciadas como imortais, pediu apenas uma coisa: a definição do problema. Gotardo levantou a pasta de `P-2026-001`.

— Quero abrir a situação atual e também explicar cada correção que nos trouxe até ela.

O silêncio desfez a seta. Esmyke escreveu dois requisitos no quadro: resposta operacional rápida e história reconstruível. Kleber Giordani acrescentou um terceiro: evidência verificável sob um modelo claro de confiança. PostgreSQL, MongoDB, grafos e HeraclitusDB não existem para disputar um concurso de nomes; fazem promessas diferentes, com custos, garantias e maneiras distintas de implementá-las.

A pergunta do capítulo não é qual banco vence uma guerra imaginária. É o que deve ser demonstrado para que uma decisão de arquitetura seja defensável. A cada tecnologia, a equipe pedirá o mesmo percurso: registrar Pessoa A, receber a retificação para Pessoa B, identificar a versão considerada na aprovação e recuperar uma explicação depois da falha. A ferramenta que não cumpre o contrato não se salva com o adjetivo “novo”.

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

Velho Satanico retirou os logotipos da mesa e deixou apenas a lista de requisitos. Fred motinha ainda preferia uma tecnologia; agora sabia dizer por quê e em que condições mudaria de opinião. Gotardo não precisava de uma vencedora universal. Precisava de uma solução que respondesse às perguntas do processo.

## Referências e escopo verificável

A consulta local de 1 de outubro de 2026 usou o commit `e354a99c0651438981722600ddb5a0801a5c530d`. A descrição da fonte canônica e das estruturas derivadas utiliza [crates/heraclitus-log/src/v6/mod.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/src/v6/mod.rs) e [crates/heraclitus-core/src/event.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-core/src/event.rs).

As explicações sobre transações, MVCC e contratos documentais são fundamentos conceituais. Elas não constituem uma avaliação de versões específicas de PostgreSQL ou MongoDB. Uma implantação real precisa consultar a documentação da versão adotada e suas configurações. O [README do HeraclitusDB](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/README.md) explicita seu posicionamento independente. Não há benchmark comparativo nem certificação de produtos neste capítulo.

A explicação de controle de concorrência pode ser aprofundada na [documentação oficial de MVCC do PostgreSQL](https://www.postgresql.org/docs/current/mvcc.html), que distingue versões observadas por transações do histórico de domínio mantido pela aplicação.

---

# Integre memória adaptativa e preservação histórica

Na segunda-feira, o agente encontrou documentos próximos de `P-2026-001`. Na sexta-feira, encontrou outros. Fred motinha comemorou a evolução da inteligência; Kleber Giordani pediu a trilha da resposta de segunda. A festa mudou de assunto.

— O agente aprendeu — disse Fred.
— Ótimo. Agora precisamos saber o que ele sabia quando recomendou — respondeu Kleber.

Esmyke desenhou duas camadas. Numa, a memória adaptativa organiza relevância, semelhança e contexto; ela pode mudar legitimamente. Noutra, o histórico conserva entradas, versões e decisões que precisam permanecer examináveis. Velho Satanico perguntou se a primeira camada poderia ser reconstruída a partir da segunda. Gotardo perguntou se a correção de Pessoa B continuaria visível a quem dependesse dela.

É aqui que NietzscheDB e HeraclitusDB deixam de ser personagens rivais e se tornam contratos complementares. Uma memória que nunca muda pode ser pouco útil para raciocinar; uma memória que muda sem testemunhas pode ser imprópria para auditoria. O objetivo não é congelar a inteligência. É impedir que a inteligência de hoje falsifique, por descuido, o caminho percorrido ontem.

## Nietzsche e os limites da metáfora de memória

Friedrich Nietzsche, que viveu de 1844 a 1900, foi um filósofo alemão formado em filologia clássica, área que estuda línguas e textos antigos. Atuou como professor em Basileia e tornou-se importante por suas críticas a valores morais, interpretações da cultura e modos de compreender a experiência. Seus trabalhos também interrogam os usos da história na vida. [Referência histórica — Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/nietzsche/), acesso em 1 out. 2026.

Nietzsche nos acompanha na pergunta sobre memória e interpretação, sem receber uma conta de infraestrutura que nunca contratou. O nome NietzscheDB não atribui sua arquitetura ao filósofo. No software, adaptar memória significa modificar representações segundo regras e dados. Precisamos localizar essas transformações e examinar seus efeitos. A analogia abre a conversa; segurança, precisão e desempenho têm de ser sustentados pela implementação.

## Memória adaptativa e representação vetorial

Esmyke pega um documento e desenha ao lado uma fileira de números. Aquilo é um **vetor**, uma sequência ordenada de valores numéricos. Um _embedding_ — representação vetorial — é a associação do objeto, como o texto, a um vetor produzido por método ou modelo. Comparar esses vetores ajuda a recuperar itens semelhantes segundo aquele método. “Então dois documentos próximos são o mesmo documento?”, arrisca Fred motinha. Gotardo mostra duas solicitações quase iguais com anexos diferentes. Proximidade ajuda a procurar; não estabelece identidade nem comprova a afirmação escrita.

Uma memória **adaptativa** pode reorganizar suas representações quando recebe novos dados. A fonte **histórica** conserva registros necessários para explicar essas mudanças. No processo sintético, duas decisões semanticamente próximas podem citar documentos diferentes. Por isso, o vetor pode orientar a busca, enquanto identificadores, versões e referências permitem verificar quais documentos sustentaram cada decisão. Adaptar a busca e preservar a proveniência são responsabilidades complementares.

## Identifique o que pode mudar sem perder o passado

Uma busca por similaridade depende de uma representação. Um documento pode virar um vetor. Relações podem ganhar pesos. Um índice pode reorganizar vizinhos para melhorar a navegação. Essas estruturas não são o próprio acontecimento administrativo. São modelos que permitem selecionar informações. Quando o modelo muda, muda também o conjunto de aproximações possíveis. A mudança pode melhorar a qualidade atual sem contradizer o que foi calculado anteriormente.

Para `P-2026-001`, o protocolo, a retificação e a aprovação devem ter identidades preservadas. O vetor produzido a partir do documento é outra entidade. Ele depende do modelo, da versão, da normalização e dos parâmetros de processamento. Se o modelo de embeddings muda, recalcular o vetor não deve sobrescrever a identidade histórica do documento. Precisamos registrar qual representação foi usada pela decisão antiga e qual é usada hoje.

Imagine que o protocolo antigo quase nunca aparece nas buscas e seu vetor sai do índice ativo. A pergunta de Kleber Giordani é simples: saiu a ficha de localização ou saiu a única cópia do documento? São operações diferentes. Podemos remover uma representação da consulta e manter o objeto no repositório histórico; podemos arquivar um vetor e reconstruí-lo sob condições conhecidas. Antes de julgar um mecanismo chamado esquecimento, precisamos traduzi-lo para o que ele remove, preserva e permite recuperar.

O mesmo vale para um módulo chamado sono. Gotardo achou gentil que o computador pudesse descansar; Velho Satanico quis saber o que ele fazia durante o descanso. Consolidar dados, ajustar pesos e executar manutenção são operações examináveis. O nome não diz quais bytes somem nem quais registros continuam verificáveis. Entradas, saídas, efeitos persistidos e reversibilidade transformam a metáfora em um contrato que a equipe consegue discutir.

## Use a geometria como modelo de consulta

Uma hierarquia documental pode ser representada em espaços com propriedades diferentes. Uma geometria euclidiana mede distâncias usuais. Uma geometria hiperbólica pode acomodar certas hierarquias com vantagens de representação. Uma esfera pode ser apropriada para dados normalizados e determinados tipos de similaridade. O ponto didático não é declarar uma geometria universalmente correta, mas identificar que qualquer distância incorpora hipóteses.

O código do HeraclitusDB contém `ProductPoint`, com componentes hiperbólica, esférica e euclidiana. O índice vetorial utiliza uma métrica de espaço produto. Essa presença confirma o suporte estrutural a representações compostas. Ela não demonstra que qualquer conjunto de dados terá sua geometria ideal automaticamente descoberta, nem que a mudança de curvatura manterá todos os resultados antigos. Tais afirmações exigiriam examinar o algoritmo, suas condições e avaliações.

A busca aproxima duas aprovações porque ambas dizem “deferido após análise documental”. Uma pertence ao nosso processo; a outra, a um processo independente. Para Fred motinha, pareciam parentes. Para o sistema de proveniência, sem uma referência explícita, são apenas vizinhas na métrica. **Similaridade semântica** ajuda a recuperar conteúdo. **Dependência declarada** identifica a entrada usada numa decisão. Transformar uma vizinhança matemática em parentesco administrativo seria deixar a geometria assinar o despacho.

O exemplo seguinte descreve metadados que uma aplicação poderia manter para uma representação. É um contrato didático, não um tipo copiado do código dos dois projetos.

```json
{
  "documento": "doc-protocolo-P-2026-001",
  "representacao": "vetor-17",
  "modelo": "modelo-exemplo/2",
  "normalizacao": "norma-unitaria",
  "origem": "evento-protocolo"
}
```

Esses metadados permitem saber de onde veio o vetor, mas não reproduzem sozinhos a geração. Para reprodução, precisamos do conteúdo exato, do artefato de modelo e do procedimento. Dependendo do objetivo, basta preservar o vetor efetivamente usado. Em outros casos, também precisamos do código e dos parâmetros. A organização deve escolher o grau de reprodução desejado em vez de usar a palavra determinístico sem definir sua fronteira.

## Construa uma fronteira entre proposta e registro

O agente encontra um modelo de aprovação e propõe continuidade. Gotardo não confunde sugestão com ato praticado: antes do efeito, a proposta precisa atravessar a política que verifica permissões, requisitos e contexto. Depois registramos a decisão e, quando houver execução, seu resultado. Recomendação, autorização e execução são três acontecimentos. Um botão verde com a palavra “sucesso” não deveria juntar os três numa frase que ninguém consegue destrinchar depois.

A figura mostra como uma representação pode mudar enquanto a história da decisão permanece identificável. A memória adaptativa alimenta a proposta; o registro preserva entradas e resultados.

![Uma memória de consulta produz propostas, enquanto os acontecimentos da decisão e da execução ficam preservados no histórico. {w=90%}](imagens/cap02-fluxo.png)

O retorno da história para a memória permite reconstruir ou treinar novas projeções. Esse retorno não deve retroagir sobre os episódios antigos. Se uma análise posterior identifica erro, produz outro acontecimento. A recomendação anterior permanece associada às suas entradas. A nova análise pode mencionar explicitamente qual conclusão substitui e por quê. Assim, aprendizagem e prestação de contas convivem sem impor uma única representação permanente.

No caso de Pessoa B, o agente pode usar documentos semelhantes para montar a proposta. A decisão precisa registrar quais documentos chegaram ao modelo e qual política permitiu seguir. Se amanhã a busca preferir outros resultados, a explicação antiga continua ancorada nas referências antigas. Se uma referência externa não foi preservada, Kleber Giordani pede que isso apareça no relatório. Um índice reconstruído pode ajudar a procurar hipóteses; não pode atuar como testemunha retroativa de uma leitura que não registramos.

## Avalie NietzscheDB sem repetir alegações não demonstradas

O README local e a configuração de ferramenta Rust do NietzscheDB indicam uso de **nightly**, canal do compilador que disponibiliza também recursos experimentais. A documentação descreve escopos de compilação e caminhos de CPU e aceleração. Isso não permite concluir que retirar a GPU inviabiliza qualquer execução, independentemente das funcionalidades selecionadas. Estamos delimitando o que os arquivos sustentam, sem recomendar uma mudança na configuração operacional de uma instalação.

Descrever adaptação não comprova que um ciclo de manutenção tenha apagado um registro de auditoria. Para tratar perda ou corrupção como incidente demonstrado, precisamos de versão, entradas, relatório e procedimento reproduzível que sustentem o caso e qualquer contagem atribuída a ele. Sem esse material, a hipótese permanece uma pergunta de investigação. A comparação técnica não deve transformar um risco concebível em um acontecimento comprovado.

Fred motinha propõe três perguntas para ambos os sistemas: há fonte suficiente para reconstruir representações? As transformações ficam registradas? As ações sensíveis atravessam uma política explícita? Agora ele tem uma comparação que pode investigar sem depender do nome na capa. Essas perguntas servem ao NietzscheDB, ao HeraclitusDB e a outras memórias de agentes; a resposta depende da implementação e da configuração examinadas.

O próprio HeraclitusDB precisa desse cuidado. Um módulo com função de agente não prova que toda integração esteja protegida. Uma estrutura de grafo não prova que todas as referências sejam confiáveis. Uma especificação de política não prova que o caminho real de execução a invoque. A comparação ganha credibilidade quando usa a mesma exigência de evidência para os dois sistemas.

## Planeje evolução de esquemas e representações

Um índice pode ser reconstruível e ainda depender de um esquema antigo. Se o conteúdo preservado contém campos sem versão, uma reconstrução futura pode interpretá-los incorretamente. O protocolo de `P-2026-001` pode usar beneficiário textual na primeira versão e identificador estruturado na segunda. Precisamos guardar a semântica original e definir como a projeção converte cada versão.

Uma migração segura separa leitura e escrita. A leitura reconhece versões antigas. A escrita gera a versão atual. Uma projeção nova pode transformar dados antigos para seu próprio formato, desde que não finja que os acontecimentos originais nasceram nesse formato. Quando uma conversão não possui informação suficiente, precisa representar desconhecido. Inferir um identificador a partir de um nome deve ser documentado como inferência, inclusive quando a confiança parece alta.

Fred motinha quer chamar o novo espaço vetorial de “mais fiel”. Esmyke pede que ele complete a frase: fiel a qual tarefa e medido como? Um novo modelo pode melhorar a recuperação e substituir o índice de consulta. A decisão histórica continua vinculada à representação usada na época. Comparar versões pede consultas e critérios. Sem essa definição, “mais fiel” fica tão verificável quanto “café forte”: todos concordam até provarem.

Antes de publicar uma nova projeção, podemos verificar cobertura e identificar registros sem representação. Depois, podemos comparar saídas relevantes do processo sintético. Não executamos essa migração nesta revisão. O procedimento é uma proposta didática de validação. A distinção é importante porque exemplos de operação não são relatos de ensaios realizados.

## Caso de falha na atualização da memória do agente

Na falha que vamos imaginar, uma busca termina enquanto a equipe publica um índice novo. O agente registra só o texto final e o número do processo. Fred motinha tenta abrir a consulta antiga e encontra resultados diferentes; Esmyke pergunta pela versão, pelos documentos retornados e pela posição do histórico. Não há nenhum dos três. O índice novo pode funcionar perfeitamente e, ainda assim, não responder de onde veio a recomendação antiga.

O tratamento começa por admitir a lacuna. A decisão preservada comprova que aquela saída foi registrada, não quais entradas a originaram. Uma reconstrução atual pode sugerir documentos prováveis, mas deve ser identificada como reconstrução posterior. Para decisões futuras, a aplicação pode capturar referências às entradas, versão da representação e fronteira de leitura. Também pode preservar a resposta da busca quando ela influencia uma ação sensível.

Gotardo oferece um segundo caso: o anexo continua chamado “complementar.pdf”, mas foi retificado. O título igual conforta a tela e atrapalha a investigação. Se registramos só o nome, confundimos conteúdos diferentes. Precisamos identificar a versão ou o conteúdo exato. Um hash ajuda a conferir identidade quando o objeto é recuperado; o endereço ajuda a encontrá-lo. Nenhum endereço, por si, promete que o objeto continuará disponível. A política de preservação precisa alcançar o documento.

O custo dessa disciplina deve ser proporcional ao risco. Uma sugestão de leitura pode exigir menos evidência do que uma decisão com efeito operacional. A equipe deve determinar quais decisões precisam ser reproduzidas e quais precisam apenas ser explicadas. Reprodução completa de um modelo probabilístico pode ser difícil. Preservar entradas e saída ainda oferece informação valiosa sem prometer repetir todos os detalhes internos.

## Exercício de classificação de informações

Para o exercício, Kleber Giordani deixa o protocolo, a retificação e a aprovação sobre a mesa. Retira apenas a ficha vetorial do protocolo do índice ativo: documento e metadados da representação continuam arquivados, e a recomendação guarda os IDs que o agente leu. Fred motinha protesta que a memória esqueceu. Você decide: o que foi esquecido, e em que condições a decisão continua investigável?

**Resposta comentada.** O índice deixou de manter uma representação ativa de consulta. Isso não equivale a perder o acontecimento canônico ou o documento. A decisão continua parcialmente investigável porque suas entradas têm referências. Para uma reprodução mais forte, precisamos verificar se essas referências chegam às versões exatas e se a representação ou o procedimento de geração foi preservado. Se apenas os nomes permaneceram, a investigação perde precisão mesmo com os eventos presentes.

Uma extensão do exercício é perguntar o que acontece se a política arquiva também o modelo. A análise histórica pode continuar pelo conteúdo e pela saída registrada, mas talvez não consiga repetir a geração vetorial. Essa limitação deve ser comunicada. O requisito determina se arquivar o modelo é obrigatório, opcional ou desnecessário. A arquitetura não deve prometer reprodução que sua política de retenção torna impossível.

A busca de sexta-feira continuou melhor que a de segunda para algumas tarefas. Kleber Giordani não exigiu que ela parasse de melhorar: exigiu que a recomendação antiga pudesse ser examinada. Esmyke chamou isso de arquitetura, não de nostalgia. O rio podia mudar de curso sem apagar o mapa das margens anteriores.

## Referências e fronteira de verificação

A consulta local de 1 de outubro de 2026 ao HeraclitusDB utilizou o commit `e354a99c0651438981722600ddb5a0801a5c530d`. Foram examinados [crates/heraclitus-core/src/event.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-core/src/event.rs), com `ProductPoint` e `Episode`, e [crates/heraclitus-index-vector/src/lib.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-index-vector/src/lib.rs), que identifica o índice como estado derivado.

Para NietzscheDB, a leitura local abrangeu `D:/DEV/NietzscheDB/README.md`, `Cargo.toml` e `rust-toolchain.toml`. Não executamos seu servidor, não auditamos todos os caminhos de persistência e não validamos alegações de incidentes. Essas limitações orientam a comparação. O capítulo descreve uma integração arquitetural possível, sem declarar que ela esteja pronta ou comprovada nos dois projetos.

---

# Corrija informações sem apagar o que foi registrado

Gotardo trouxe uma borracha descomunal para a reunião. Fred motinha quis fotografá-la ao lado do processo; Velho Satanico pediu que a mantivessem longe do servidor. No protocolo de `P-2026-001`, constava Pessoa A. Uma retificação posterior indicava Pessoa B. A tela precisava apresentar o valor aceito, mas a pasta não podia fingir que o primeiro registro jamais existira.

— Então não vamos apagar o erro? — perguntou Fred.
— Vamos corrigi-lo sem apagar a prova da correção — respondeu Gotardo.

Esmyke separou fato registrado, afirmação sobre o mundo e estado calculado. Kleber Giordani acrescentou outra distinção: preservar bytes não torna a afirmação verdadeira. Uma retificação deve ter origem, motivo, identidade, instante de registro e regras de aceitação. Se houver supersessão, o vínculo com o conteúdo anterior precisa continuar inteligível.

Há uma honestidade difícil na arquitetura imutável: admitir que o sistema aprendeu algo novo sem reescrever a própria biografia. O capítulo mostra como construir essa honestidade de maneira operacional. A borracha fica na mesa como lembrete de que corrigir não é o mesmo que fazer desaparecer.

## A correção como parte da memória administrativa

Gotardo conhece o valor de uma ressalva escrita na hora certa. Num livro de registros usado por outras decisões, trocar um nome pode melhorar a leitura de hoje e esconder a leitura de ontem. Acrescentar um ato de correção preserva informação anterior, motivo e nova interpretação. Essa cena empresta uma analogia documental ao problema técnico. Não estabelece qual procedimento jurídico deveria ser adotado num processo real.

A história técnica deste problema nasce da separação entre registrar uma alteração e calcular seu efeito. Sistemas que preservam acontecimentos precisam representar correções como acontecimentos próprios, sem transformar o evento anterior em uma versão silenciosamente reescrita. A sequência possibilita perguntar tanto pelo estado atual quanto pela trajetória que levou a ele.

## Retificação, supersessão e proveniência

**Retificação** é uma correção explicitamente registrada. **Supersessão** significa que um registro posterior passa a substituir o efeito de outro segundo uma regra; não implica que o registro anterior desapareça. **Proveniência** é a descrição da origem e do percurso da informação: quem a forneceu, quais entradas foram usadas e que transformação produziu o resultado. **Validade** delimita quando uma informação deve produzir efeitos no domínio, enquanto **registro** identifica quando ela foi admitida pelo sistema.

Pessoa B é informada hoje como beneficiária válida desde ontem. Kleber Giordani separa as duas frases antes que elas se misturem: uma diz quando a informação deveria produzir efeito; outra diz quando a recebemos. Ainda falta saber se a fonte podia retificar. A **proveniência** conta origem e percurso da declaração; a política de autorização avalia seu poder de mudar a projeção. Guardar as duas coisas permite distinguir pedido recebido de correção admitida.

## Modele a retificação como um acontecimento próprio

“Corrigir o processo” parece claro até Gotardo abrir a terceira retificação. Corrigir qual ato? O número `P-2026-001` delimita o processo, mas não necessariamente a versão. Precisamos de um identificador do evento ou de uma versão explícita, além dos campos modificados e da justificativa. A retificação deve encontrar seu alvo sem depender da memória de quem estava na sala. A sala pode estar vazia quando a dúvida chegar.

O valor anterior pode ser registrado no evento para facilitar compreensão. Entretanto, ele deve ser coerente com o evento referenciado. Se a retificação afirma substituir Pessoa A, mas referencia uma versão que contém Pessoa C, existe uma inconsistência que a aplicação deve tratar. A história preservada ajuda a detectar o conflito; não decide automaticamente qual fonte merece confiança. Uma política pode rejeitar, pedir revisão ou registrar a divergência como pendência.

O contrato didático seguinte mostra o mínimo necessário para compreender nossa correção. Ele não é um tipo nativo do HeraclitusDB e não estabelece campos obrigatórios do motor.

```json
{
  "tipo": "BeneficiarioRetificado",
  "processo": "P-2026-001",
  "corrige": "evento-protocolo-01",
  "anterior": "Pessoa A",
  "novo": "Pessoa B",
  "justificativa": "documento complementar"
}
```

Esse formato ainda omite autor, identidade da fonte, documento e instante de validade. A omissão é intencional para isolar a relação de correção. Em uma implementação, os campos necessários dependeriam do contrato de domínio. A aplicação também precisaria definir a serialização e a validação. Um exemplo curto deve ensinar uma decisão de modelagem sem se apresentar como solução pronta.

Fred motinha sugere resolver tudo com um tipo chamado `Atualizado`. Gotardo experimenta a palavra: cancelado, substituído e complementado cabem ali. Cabem tão bem que desaparecem as diferenças. Um cancelamento pode tornar uma aprovação sem efeito sem corrigir seus dados; uma substituição traz nova decisão; uma complementação acrescenta informação sem anular o restante. Eventos específicos tornam essas escolhas legíveis. O nome curto economizaria caracteres e cobraria juros na próxima investigação.

## Diferencie ocorrência, observação e admissão

O documento pode ser produzido às nove horas, recebido pelo conector às dez e admitido no log às onze. Se a aplicação registra apenas um horário, perde essa diferença. A hora de ocorrência descreve uma afirmação da fonte sobre o mundo. A hora de observação descreve quando um componente recebeu a informação. A posição no log descreve a ordem de admissão naquele histórico. Os três valores podem divergir legitimamente.

No tipo `Episode` real, os campos `valid_from` e `valid_to` representam validade no mundo, distinta do horário híbrido e da posição de armazenamento. O intervalo é documentado como meio aberto. Essa estrutura oferece um ponto de apoio para raciocínio bitemporal. Ela não impõe a qualquer conteúdo a interpretação correta do domínio. A aplicação precisa decidir como retificações, revogações e versões usam os intervalos.

Esmyke desenha três dias no quadro. Em 3 de outubro chega uma retificação que declara Pessoa B válida desde 1 de outubro. Se Kleber Giordani pergunta o que o sistema sabia no dia 2, a resposta ainda usa Pessoa A: a informação nova não havia chegado. Se pergunta quem era válida no dia 1 com tudo que sabemos hoje, a regra do exemplo pode usar Pessoa B. As respostas divergem porque as perguntas percorrem eixos diferentes. A isso chamamos raciocínio **bitemporal**: tempo de validade e tempo de conhecimento, cada qual com sua função.

Isso é especialmente importante para avaliar o agente. Ele pode ter recomendado uma ação com as informações disponíveis naquele momento. Uma retificação posterior pode tornar a recomendação inadequada à luz do conhecimento atual sem provar que o agente ignorou um dado já disponível. Preservar tempo de conhecimento e referências de entrada evita julgar decisões antigas a partir de informações futuras.

## Preserve a semântica junto aos bytes

Uma representação canônica define como informações viram bytes com identidade estável. O HRKL v6 possui um **codec canônico**, a regra de codificação e interpretação desses registros, e funções de hash. Essa disciplina permite comparar identidades entre representações físicas diferentes. Bytes estáveis, porém, não explicam o significado de cada campo. Precisamos preservar versão de esquema, unidades e convenções que permitam entender o conteúdo.

Velho Satanico escreve `100` num papel e pede que Fred motinha aprove o valor. “Reais?” “Centavos?” “Por cento?” A experiência dura pouco e dispensa um incidente. Bytes preservados precisam de unidades e significado. O mesmo campo `data` pode designar ocorrência, recebimento ou vencimento; o nome da beneficiária pode ser rótulo de tela, não identificador. Se essas convenções só existem no código atual, a exportação pode ser íntegra e continuar incompreensível. O contrato de domínio precisa acompanhá-la.

A figura relaciona registro original, correção e interpretação atual. Ela separa a preservação dos dois atos da regra que escolhe o valor exibido.

![A retificação referencia o protocolo preservado e altera a projeção atual sem substituir o registro original. {w=90%}](imagens/cap03-fluxo.png)

Na figura, a projeção não apaga Pessoa A do protocolo. Ela aplica uma regra que reconhece a retificação como ato posterior aceito. Se outra retificação chegar, a regra precisa decidir como lidar com concorrência e validade. A escolha pode exigir revisão humana. Um log ordenado fornece registros; não transforma automaticamente qualquer sequência em uma decisão de domínio válida.

O primeiro protótipo de Esmyke escolhe a última retificação admitida. É simples e pode ser inadequado: uma mensagem antiga, atrasada na rede, pode chegar depois da nova. Outra regra exige que o comando cite a versão corrente e reconhece conflito quando a base já mudou. Nenhuma escolha ganha validade só por ser fácil de programar. Gotardo precisa entender suas consequências para dizer qual serve ao processo.

## Evite promessas de irrefutabilidade e autoria automática

Uma árvore de Merkle permite verificar inclusão em uma raiz. Um hash permite comparar conteúdo com uma identidade esperada. Uma assinatura pode associar uma declaração a uma chave sob condições de confiança. Esses mecanismos não demonstram que o beneficiário informado era correto, que a autoridade agiu legitimamente ou que a chave não estava comprometida. Integridade é uma propriedade da representação em relação à referência escolhida.

Por isso, não usaremos o termo irrefutável para qualquer registro. Uma aprovação preservada pode ser contestada por erro de conteúdo, falta de competência, credencial comprometida ou documento falso. A evidência técnica contribui para investigar, mas não encerra todas essas questões. A preservação do original e da correção é valiosa justamente porque permite examinar interpretações concorrentes.

Também não atribuiremos fé pública ou admissibilidade automática a arquivos por usarem determinado algoritmo. Essas conclusões dependem de regras institucionais e procedimentos que este capítulo não verifica. O README do projeto explicita sua independência e distingue mecanismos de conformidade de certificação. O texto técnico deve manter o mesmo limite, sem transformar um recurso de engenharia em conclusão jurídica.

Kleber Giordani propõe uma frase cuidadosa para o registro: a conta autenticada da autoridade aprovou a versão com Pessoa A. Isso descreve o que as evidências do sistema podem sustentar. Afirmar que uma pessoa específica agiu certamente com intenção legítima exige contexto adicional. Não é excesso de zelo linguístico: é impedir que uma conclusão humana seja introduzida discretamente no lugar de um dado técnico.

## Trate documentos externos como parte da reconstrução

Uma retificação pode referenciar um documento armazenado fora do log. Guardar somente uma URL não garante que o documento continue disponível nem que seu conteúdo permaneça o mesmo. A aplicação precisa identificar a versão, preservar uma identidade de conteúdo e definir retenção. A estratégia pode incluir cópia controlada ou repositório com objetos versionados. A escolha deve ser explicitada.

Se o documento contém dados sensíveis, copiar todo o conteúdo para vários eventos pode aumentar o risco de exposição. Uma referência bem definida evita duplicação desnecessária, mas exige controlar o objeto externo. A proteção de acesso também precisa considerar quem pode consultar o histórico antigo. Uma retificação que remove um dado da tela atual não necessariamente remove esse dado dos registros preservados.

O planejamento deve relacionar necessidades de investigação e minimização de dados. Podemos preservar um identificador de documento e um resumo técnico em um evento, enquanto o conteúdo fica sujeito a controles próprios. Podemos separar metadados de acesso e conteúdo cifrado. Esses são desenhos possíveis, não garantias automáticas do tipo `Episode`. A arquitetura precisa comprovar que a reconstrução continua possível sob sua política.

Ao preparar o material para Kleber Giordani, Fred motinha manda a retificação e deixa o protocolo para “reduzir o pacote”. Kleber Giordani devolve uma pergunta: como conferir o valor anterior sem o ato corrigido? Mandar só o protocolo também não resolve, pois falta a regra de interpretação atual. Uma exportação útil reúne registros pertinentes, identidades, contratos e explicação do recorte. Sua seleção precisa ser documentada. Enxugar um arquivo não pode tornar invisível o pedaço que muda a conclusão.

## Caso de falha na retificação concorrente

Para testar o raciocínio, Gotardo e Fred motinha recebem cópias da versão com Pessoa A. Sem conversar, uma pessoa pede Pessoa B; a outra pede Pessoa C. As requisições são admitidas em sequência. A tela mostra Pessoa C porque a regra escolhe a última. Fred motinha aponta a ordem e diz que a segunda substituiu a primeira. Esmyke devolve as cópias: ninguém tinha visto a outra retificação. Houve concorrência, não uma continuação consciente entre os pedidos.

Uma política de concorrência otimista pode exigir que cada comando informe a versão esperada. Depois que Pessoa B é admitido, a solicitação baseada em Pessoa A encontra conflito. O sistema pode recusá-la, pedir confirmação ou registrar uma proposta pendente. A ordem de chegada continua preservada, mas o resultado de domínio depende da política. A solução não consiste em apagar a primeira correção para simplificar a sequência.

Se o conflito já entrou no histórico, Kleber Giordani pede um novo evento de resolução, com as alternativas e o critério aplicado. A projeção pode terminar com Pessoa B enquanto a história conserva as duas propostas. Editar Pessoa C em silêncio deixaria o resultado mais arrumado e a explicação pior. Gotardo guarda a borracha: sua grande atuação no capítulo foi continuar sem uso.

Um segundo modo de falha ocorre quando a retificação cita um evento inexistente. A aplicação pode aguardar uma importação atrasada ou rejeitar a referência. Se aceitar provisoriamente, precisa distinguir referência pendente de referência verificada. Uma seta no grafo não deve parecer evidência completa enquanto o alvo está ausente. Essa preocupação reaparecerá no estudo de causalidade explícita.

## Exercício de duas perguntas temporais

Kleber Giordani faz duas perguntas para o exercício. Nesta variação temporal, o protocolo de Pessoa A entra no dia 1; a aprovação, no dia 2; a retificação para Pessoa B chega no dia 3 e declara validade desde o dia 1; o agente lê a retificação e recomenda continuidade no dia 4. Quem aparece numa consulta ao conhecimento do sistema no dia 2? E numa consulta à validade do dia 1 com conhecimento do dia 4? Escreva os dois rótulos antes de escolher as respostas.

**Resposta comentada.** Na primeira consulta, Pessoa A era a informação conhecida antes da retificação. Na segunda, a regra do exemplo reconhece Pessoa B como válido desde o dia 1. A diferença não é contradição. São recortes em dois eixos. A aprovação do dia 2 continua ligada ao protocolo que analisou. A recomendação do dia 4 pode citar a retificação. Para evitar ambiguidades, a interface precisa indicar o eixo temporal solicitado e o limite de conhecimento usado.

O exercício revela que uma única consulta chamada histórico pode esconder semânticas diferentes. A equipe deve nomear as perguntas e documentar as respostas. Também precisa estabelecer como intervalos sobrepostos serão tratados. Se duas fontes informam validade conflitante, o banco pode preservar ambas, mas a projeção requer uma política. Não devemos usar a ordem física de admissão para apagar automaticamente a existência do conflito.

Gotardo guardou a borracha na gaveta. O erro continuava documentado, a correção podia produzir efeito e o sistema deixava claro que essas duas coisas não eram contraditórias. Fred motinha escreveu uma nota acima do botão de editar: “Uma versão nova não absolve uma versão antiga de ter existido”.

## Referências e limites

A revisão usa consulta local de 1 de outubro de 2026 ao commit `e354a99c0651438981722600ddb5a0801a5c530d`. Os campos temporais e de pais estão em [crates/heraclitus-core/src/event.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-core/src/event.rs). A identidade canônica e sua separação da codificação física são tratadas em [crates/heraclitus-log/src/v6/mod.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/src/v6/mod.rs).

Os contratos de retificação apresentados são propostas didáticas para o processo sintético. Não afirmam existir como tipos de produção. Não executamos consultas bitemporais nem verificamos procedimentos jurídicos. A advertência em [docs/md/SPEC-new/STATUS.md](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/docs/md/SPEC-new/STATUS.md) reforça que especificações precisam ser confrontadas com o código atual. O próximo capítulo examina como os registros lógicos ganham uma representação física verificável.

---

# Conheça o HRKL v6 sem confundir história e arquivo

Velho Satanico trouxe duas cópias de uma história. Ambas continham os acontecimentos de `P-2026-001`; uma era menor, a outra incluía um envelope físico diferente. Fred motinha calculou os hashes, encontrou resultados distintos e proclamou uma fraude. Kleber Giordani pediu calma.

— Estamos comparando a história lógica ou os bytes do arquivo?

Esmyke desenhou a fronteira entre evento, serialização, quadro físico e segmento. Gotardo reconheceu a diferença: dois conjuntos de folhas podem registrar a mesma sequência de atos sem serem o mesmo objeto material. O HRKL v6 entra no livro nesse ponto, não como sigla de prestígio, mas como um contrato de armazenamento que precisa especificar versões, comprimentos, verificações e tratamento de erro.

A corrente do rio não flutua fora da matéria. Ela passa por bytes, buffers, offsets e decisões de recuperação. Para investigar um arquivo, precisamos saber o que seu formato promete, o que uma verificação detecta e o que ela não demonstra. O preço dessa precisão é abandonar frases vagas como “é o mesmo dado” até definir o sentido de “mesmo”.

## Do significado do ato à representação em bytes

Gotardo consegue ler “protocolo recebido”. O leitor de arquivos precisa de mais: onde começa, quantos bytes ocupa, em que ordem vêm os campos e como validar o conjunto. **Serialização** resolve a passagem da estrutura para uma sequência definida de bytes; **desserialização** faz a leitura correspondente. Se o formato evoluir, também precisamos reconhecer versões antigas e saber quais leitores as entendem. O disco não recebe explicação oral de quem escreveu o arquivo.

O HRKL deve ser lido nessa tradição de contratos entre escritores e leitores. Seu nome e sua versão identificam um formato do projeto, não uma categoria universal de armazenamento. Entender uma versão exige consultar seu contrato e sua implementação, em vez de deduzir campos apenas pelo título.

## Serialização, cabeçalho e checksum

**Serializar** é converter uma estrutura de dados em uma sequência definida de bytes. **Desserializar** é interpretar essa sequência e reconstruir uma estrutura. Um **cabeçalho** contém informações necessárias para reconhecer ou interpretar o registro. A **carga útil**, também chamada _payload_, contém o conteúdo principal. Um **segmento** agrupa registros conforme o formato físico. Um **offset**, ou deslocamento, identifica uma posição em bytes; ele não é automaticamente a posição lógica de um episódio.

Um **checksum**, ou soma de verificação, é um valor calculado para detectar diferenças conforme um algoritmo. **CRC** significa verificação de redundância cíclica, uma família de verificações voltada à detecção de erros. Um hash criptográfico responde a exigências adicionais, como resistência à construção de colisões. Nenhum desses valores, isoladamente, estabelece a intenção de quem escreveu o conteúdo. Primeiro precisamos saber quais bytes entram no cálculo e qual referência o leitor aceita.

## Acompanhe a escrita do segmento ativo

Um log divide seu histórico em segmentos para controlar tamanho, publicação e ciclo de vida. O segmento ativo recebe registros. Um segmento selado encerra uma sequência e tem informações de fechamento verificáveis. Essa organização permite trabalhar com conjuntos limitados de dados. Também permite distinguir uma cauda incompleta de um arquivo histórico já publicado. Essa distinção será decisiva na recuperação após falhas.

No modo RAW v6, o código documenta um cabeçalho de registro com vinte e quatro bytes de sobrecarga. Ele contém tamanho do conteúdo, CRC-32C, LSN e HLC. Depois vem o conteúdo persistido. A codificação explícita usa **little-endian**: nos inteiros de vários bytes, os bytes menos significativos vêm primeiro. Não se copia simplesmente a memória de uma estrutura Rust para o arquivo. Assim, preenchimento e detalhes da arquitetura não viram, por acidente, contrato de disco.

O esquema seguinte resume o formato descrito em `v6/raw.rs`. É uma representação didática do formato, não um comando de escrita nem uma definição Rust para uso direto.

```text
payload_len    u32
record_crc32c  u32
lsn            u64
hlc            u64
payload        bytes
```

Esmyke percorre o cabeçalho com o dedo: o CRC cobre campos definidos e conteúdo, sem incluir o próprio campo do CRC. Se protegêssemos só o conteúdo, mudanças no tamanho ou na posição poderiam escapar daquela verificação. Kleber Giordani acrescenta o limite: um adversário capaz de alterar bytes também pode recalcular CRC. Essa ferramenta detecta inconsistência; não autentica o autor nem substitui identidade criptográfica comparada com uma referência confiável. A mesma palavra “verificado” não deve esconder contratos diferentes.

O arquivo também possui `FileHeaderV6`, com sessenta e quatro bytes, e informações de fechamento. O cabeçalho identifica versão, disposição física, codec canônico, segmento, primeiro LSN, época do escritor e **namespace**, o espaço de identificação do armazenamento. O codec especifica a codificação canônica. Esses campos ajudam a evitar interpretações incompatíveis e transplantes silenciosos entre bases. O leitor precisa validar o contrato antes de tratar bytes como registros.

## Separe identidade lógica e digest físico

O susto de Fred motinha agora ganha nomes. Um **digest físico**, resumo calculado sobre os bytes do objeto, muda quando a compressão muda esses bytes. A **raiz lógica** resume a sequência canônica de registros, sem depender de sua divisão em blocos físicos. RAW e PACKED equivalentes devem conservar a raiz lógica sob o mesmo contrato, mesmo com digests físicos diferentes. Velho Satanico pode ter dois arquivos diferentes guardando a mesma história; é exatamente essa diferença que precisa demonstrar.

Para `P-2026-001`, o protocolo preservado e a retificação continuam sendo os mesmos acontecimentos depois do empacotamento. O arquivo que os contém pode ocupar menos espaço e organizar leitura de outra forma. A prova de equivalência não se baseia em tamanho parecido ou quantidade igual de registros. Ela recalcula identidades canônicas e compara a raiz lógica. Conteúdo, ordem e contagem participam do contrato.

A figura apresenta o percurso da geração RAW até uma geração PACKED verificada. A publicação acontece depois da conferência da equivalência, e a remoção da geração anterior é uma etapa separada.

![A geração RAW é empacotada, verificada pela raiz lógica e publicada antes de qualquer coleta da cópia anterior. {w=90%}](imagens/cap04-fluxo.png)

“E se a gente aproveitar para tirar os eventos que parecem repetidos?”, pergunta Fred motinha, já animado com a economia. Kleber Giordani detém a limpeza: a figura trata de mudar representação, não de escolher quais acontecimentos merecem sobreviver. Eliminar registros altera o conjunto canônico. Um resumo ou uma projeção analítica pode fazer essa seleção com identidade própria; não pode se apresentar como a mesma história apenas porque ocupa menos espaço.

Também devemos distinguir a árvore interna do algoritmo BLAKE3 da árvore de registros construída pelo sistema. O algoritmo calcula um hash de bytes. A árvore lógica organiza hashes de registros com regras de domínio, ordem e contagem. Usar BLAKE3 não gera automaticamente a política correta de equivalência entre arquivos. Essa política é responsabilidade dos codecs e das estruturas do HRKL.

## Entenda o empacotamento como uma transação de publicação

O módulo `v6/packer.rs` descreve uma sequência de passos. Primeiro protege a geração de origem contra coleta. Depois escreve uma geração temporária, verifica registros, grava blocos e informações de fechamento e sincroniza o objeto. Em seguida, reconfere a raiz lógica. Só então publica a geração final, registra recibo e atualiza o manifesto. A geração RAW permanece autoridade até a fronteira de publicação apropriada.

Imagine a máquina parando com o PACKED pela metade. A origem ainda precisa estar lá. Agora imagine a parada depois de escrever o destino e antes de publicar o manifesto: o novo arquivo pode ser órfão ou candidato à recuperação conforme o estado registrado. O **manifesto**, o catálogo que descreve gerações e seus estados, é que indica a representação publicada. Gotardo entende a regra: colocar uma pasta nova na estante não a transforma automaticamente na pasta oficial.

O código dá nome a duas etapas que Fred motinha teria juntado no botão “pronto”: `pack_segment` produz resultado e recibo sem concluir todas as alterações de catálogo; `pack_and_commit` fecha a publicação no manifesto. Esmyke insiste nessa divisão ao revisar a integração. Produzir um arquivo não equivale a publicá-lo como geração oficial. Os nomes das funções ajudam, mas a aplicação precisa respeitar a fronteira completa.

O empacotador trabalha sobre conteúdo persistido e recebe uma capacidade de calcular identidade canônica. Não deve reinterpretar semanticamente cada documento administrativo. Isso mantém a transformação física separada de regras de negócio. A retificação de Pessoa B continua sendo retificação porque seu conteúdo e contrato foram preservados, não porque o empacotador decidiu o beneficiário correto.

## Use estruturas auxiliares sem promovê-las a autoridade

Um arquivo auxiliar pode conter informações para pular blocos que não interessam à consulta. O módulo HRKI trata estruturas de poda, como mapas de zona, filtros e informações por categoria. Elas melhoram o acesso. Entretanto, a ausência de um registro numa estrutura derivada não prova sua ausência no log. Um auxiliar incompleto ou incompatível deve ser reconstruído ou tratado conforme sua política de validação.

Gotardo procura a retificação pelo índice de atributos e encontra apenas Pessoa A. Fred motinha prepara o diagnóstico de perda. Esmyke abre o recorte canônico e localiza Pessoa B: foi a projeção que deixou de indexar a retificação. Esse caso imaginado tem reparo diferente de um registro perdido. Saber se falhou o índice ou a fonte evita restaurar o banco inteiro para consertar o catálogo de acesso.

Fred motinha pergunta quanto tempo a consulta levaria durante a reconstrução. É uma pergunta necessária: uma estrutura reconstruível ainda pode exigir varredura cara e saturar o armazenamento. Precisamos de capacidade, progresso, limite de concorrência e critérios para publicar a substituta. A escrita pode continuar enquanto uma projeção se recupera, conforme o desenho, mas o atraso da consulta deve aparecer. Poder reconstruir e conseguir operar durante a reconstrução são requisitos que precisam se encontrar.

As informações físicas também precisam de validação. Um diretório de blocos incorreto pode levar o leitor ao deslocamento errado. Não basta confiar no auxiliar porque o arquivo principal possui uma raiz. O nível de verificação escolhido deve conferir as estruturas pertinentes. Verificação localizada e verificação completa respondem a necessidades diferentes e precisam ser nomeadas claramente.

## Planeje coleta de gerações com invariantes

Manter RAW e PACKED indefinidamente duplicaria armazenamento. O coletor de gerações pode remover cópias superadas, mas não deve remover a última geração verificada capaz de reconstruir os registros do segmento. Esse é o invariante central descrito em `v6/gc.rs`. Proteções adicionais incluem leitores ativos, período de espera, políticas de réplica e retenções especiais. A decisão produz candidatos e razões de bloqueio.

Enquanto a geração nova é publicada, Kleber Giordani ainda pode estar lendo a antiga. O mecanismo chamado **_pin_**, uma fixação que marca o uso, impede que a coleta trate aquela geração como disponível para remoção. A chave inclui segmento e geração: ler a cópia nova não precisa proteger uma cópia antiga diferente. “Então não é para deixar tudo preso?”, pergunta Fred motinha. Exato. A proteção acompanha o leitor e o objeto corretos, ou o coletor vira um museu sem saída.

O coletor também possui uma verificação separada do plano contra o manifesto. Essa redundância é útil porque um erro na seleção de candidatos não deveria passar sem uma segunda checagem do invariante. Não chamaremos isso de garantia absoluta contra toda perda. O mecanismo atua sob premissas sobre catálogo, armazenamento e execução. Ainda precisamos de cópias de segurança e tratamento de falhas externas.

Uma eliminação semântica é outro problema. Tornar um documento sem efeito ou deixar de exibi-lo não exige apagar seu registro canônico. Pode ser representado por um novo evento. Já apagar uma geração física equivalente não muda a história lógica. O projeto separa esses dois sentidos da palavra remover, e o leitor deve manter essa separação ao interpretar políticas de retenção.

## Caso de falha na publicação do arquivo comprimido

No cenário de falha, o empacotador produz um destino que omite a retificação. O arquivo tem forma válida; os blocos parecem comportados. Fred motinha diria que o serviço terminou. Kleber Giordani pergunta se ele guardou a mesma história. CRCs locais ou quantidade de blocos podem não responder. A raiz lógica recalculada deve revelar que a sequência do destino divergiu da origem. Só então a equipe percebe por que conferir antes da publicação faz parte da operação, não é um capricho ao final.

Diante da divergência, Esmyke mantém a origem como autoridade e preserva as informações do erro. “Publica agora e recupera depois” transformaria um defeito detectado numa perda adotada pelo próprio sistema. A nova geração precisa passar pela validação antes de virar referência de leitores e de coleta. Descobrir a diferença enquanto ainda temos a origem é uma oportunidade de interromper a troca.

Outro risco é interpretar permissões somente de leitura como WORM físico. Uma aplicação pode recusar alterações e o sistema operacional pode restringi-las. Um administrador privilegiado ainda pode modificar permissões ou remover arquivos conforme o ambiente. WORM, ou escrever uma vez e ler muitas, exige avaliar o mecanismo real de retenção. `chmod` e atributos de arquivo não demonstram proteção física contra todos os adversários.

Se bytes antigos forem alterados, uma verificação contra raiz confiável pode detectar divergência. Isso não impede o ataque nem recupera o arquivo sozinha. O sistema precisa de monitoramento, cópias e procedimento de resposta. Integridade detectável e disponibilidade são compromissos diferentes. Um arquivo perfeitamente identificado, mas indisponível, ainda impede reconstruir `P-2026-001`.

## Exercício sobre duas identidades

Velho Satanico devolve os dois arquivos do começo como exercício. O RAW contém quatro acontecimentos; depois do empacotamento, o digest físico muda e a raiz lógica e a contagem permanecem iguais. Fred motinha considera qualquer mudança de digest adulteração. Uma segunda proposta considera qualquer arquivo com a mesma raiz pronto para publicar. Avalie ambas e diga o que ainda precisa ser conferido. Ler a raiz de um cabeçalho basta, ou precisamos recalculá-la a partir do destino?

**Resposta comentada.** A mudança de digest físico é esperada quando a representação muda. Ela não indica, sozinha, adulteração. A raiz lógica igual sustenta equivalência sob o codec e o procedimento de verificação corretos, mas não substitui validação do objeto, do manifesto e da publicação. Precisamos conferir origem, destino, versão, namespace e estado das gerações. A comparação deve usar a raiz recalculada a partir do destino, não apenas um valor copiado de um cabeçalho.

Uma extensão pergunta se a geração RAW pode ser apagada imediatamente. A resposta depende das condições de coleta. A geração PACKED precisa estar publicada e verificada, leitores antigos precisam ser considerados e o invariante da última cópia capaz de reconstrução deve continuar verdadeiro. Essa análise transforma compactação de uma simples operação de arquivo em um protocolo de ciclo de vida.

Depois de comparar os dois arquivos, Fred motinha desistiu de chamar toda diferença binária de fraude. Kleber Giordani não pediu menos rigor; pediu um rigor melhor especificado. Uma história, sua representação e o compromisso sobre bytes são três objetos que podem se relacionar sem se confundir.

## Referências de implementação

Consulta local em 1 de outubro de 2026, commit `e354a99c0651438981722600ddb5a0801a5c530d`. Os formatos examinados estão em [v6/raw.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/src/v6/raw.rs) e [v6/header.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/src/v6/header.rs). O protocolo de publicação está em [v6/packer.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/src/v6/packer.rs).

A política de coleta está em [v6/gc.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/src/v6/gc.rs), e o mapa das fronteiras está em [v6/mod.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/src/v6/mod.rs). A revisão não executou packing nem ensaios de falha. Não atribuímos taxas de ingestão, alinhamento obrigatório de quatro quilobytes ou proteção WORM física ao formato com base apenas nesses arquivos.

---

# Ordene registros sem inventar causalidade global

Três relógios discordavam na mesa. O notebook de Fred motinha estava adiantado; o posto de Gotardo já vira a retificação; o servidor ainda esperava a entrega. Na tela de `P-2026-001`, uma aprovação parecia ter ocorrido antes de algo que outra testemunha jurava ter visto primeiro.

— Qual relógio vamos obedecer? — perguntou Fred.
— Primeiro, diga qual pergunta queremos responder — devolveu Esmyke.

Velho Satanico escreveu LSN ao lado do registro. Kleber Giordani anotou HLC e uma palavra incômoda: causalidade. A posição em um log fornece a ordem definida por aquele registro; um relógio híbrido coordena informações físicas e lógicas segundo regras próprias; uma dependência causal exige evidência ou relação explícita. São respostas distintas, ainda que todas possam caber numa coluna chamada “tempo”.

O rio de Heráclito tem margens, mas não carrega um relógio universal preso à nascente. Neste capítulo, a equipe aprende a formular afirmações temporais pequenas e verificáveis. Uma ordem que o sistema garante vale mais do que uma simultaneidade impossível vendida em letras grandes.

## Lamport e a ordem que não depende de relógios perfeitos

Leslie Lamport é um cientista da computação conhecido por contribuições fundamentais aos sistemas distribuídos. Em seu artigo de 1978 sobre tempo e ordenação de eventos, formalizou uma relação que permite tratar precedência entre acontecimentos sem pressupor relógios físicos perfeitamente sincronizados. O trabalho tornou explícita a importância de distinguir ordem lógica e horário de parede. [Artigo de Lamport — Time, Clocks, and the Ordering of Events in a Distributed System](https://lamport.azurewebsites.net/pubs/time-clocks.pdf), acesso em 1 out. 2026.

O agente recebe a aprovação e depois produz uma recomendação. Essa comunicação fornece uma relação de precedência. Já o notebook de Fred motinha e o telefone de Gotardo podem mostrar horários próximos sem que um tenha causado o outro. A contribuição de Lamport ajuda a separar essas situações. Gotardo resume a pergunta útil: quem recebeu o quê antes de fazer o quê? É mais trabalho do que ordenar uma coluna, e costuma produzir uma explicação melhor.

## LSN, HLC e a fronteira de cada número

**LSN** abrevia _Log Sequence Number_, ou número de sequência do log. Ele identifica uma posição conforme a convenção daquele log. **HLC** abrevia _Hybrid Logical Clock_, ou relógio lógico híbrido: combina uma componente associada ao tempo físico e uma componente lógica. Um **contador lógico** ajuda a ordenar acontecimentos quando os valores físicos não bastam. Um **relógio de parede** tenta representar data e hora do mundo externo e pode ser ajustado.

Esses números não são intercambiáveis. Um LSN pode informar qual entrada uma projeção já consumiu; um HLC pode participar de regras de ordenação; uma referência explícita pode indicar qual aprovação foi recebida pelo agente. Sempre declare o domínio do contador. LSN 20 de um serviço não é necessariamente posterior ao LSN 19 de outro, porque os dois números podem pertencer a sequências diferentes.

## Use o LSN para indicar posição no histórico

LSN é a sigla de _log sequence number_, ou número de sequência do log. Ele identifica posições no histórico conforme o contrato do armazenamento. No cenário didático, protocolo, aprovação e retificação podem ocupar posições sucessivas. A posição ajuda a definir uma fronteira de leitura. Uma projeção aplicada até determinado ponto deve informar quais registros já incorporou e quais ainda não incorporou.

Se a aprovação está numa posição menor que a retificação, sabemos que foi admitida antes naquele histórico. Não sabemos, somente por isso, se foi produzida antes na fonte. Também não sabemos se considerou a retificação por outro canal. Para avaliar essa dependência, precisamos de referências às entradas consumidas e contexto de execução. A posição responde a uma pergunta operacional específica.

Velho Satanico anota “100” numa folha, Fred motinha faz o mesmo e os dois reivindicam o centésimo lugar. O empate desaparece quando identificamos as filas: são logs diferentes. Um LSN precisa vir acompanhado da identidade do histórico. Com partições ou replicação, o contrato também deve explicar atribuição e confirmação de posições. Comparar números de sequências independentes não cria uma ordem global; cria apenas uma planilha muito segura de sua própria interpretação.

O exemplo seguinte descreve posições apenas para ensinar a diferença. Os números não são resultados de uma execução do HeraclitusDB.

```text
log-exemplo, LSN 20, ProtocoloRecebido
log-exemplo, LSN 21, AprovacaoRegistrada
log-exemplo, LSN 22, BeneficiarioRetificado
```

Essa sequência torna explícita a ordem de admissão. Para responder o que a autoridade enxergou, o evento da aprovação deve citar sua versão de entrada ou fronteira de leitura. Para responder qual beneficiário era válido no mundo, precisamos de validade e regras de domínio. Para responder se a retificação causou a recomendação do agente, precisamos da relação declarada e de sua interpretação.

## Trate o relógio de parede como informação com origem

Um relógio de parede fornece uma aproximação do tempo do calendário. Ele pode ser sincronizado e monitorado, mas continua sujeito a desvios e alterações. Uma máquina pode atrasar seu relógio após correção. Um sensor desconectado pode acumular eventos e entregá-los muito depois. Um cliente pode enviar um horário informado manualmente. Guardar esses valores sem origem cria uma falsa uniformidade.

No processo sintético, o documento pode conter uma data declarada pela pessoa responsável. O conector pode registrar seu próprio horário de recepção. O servidor pode registrar o horário híbrido de admissão. São três fontes. Compará-las ajuda a detectar anomalias, mas não autoriza escolher uma como verdade absoluta. A investigação precisa considerar precisão, confiança e semântica de cada campo.

Gotardo sugere dois rótulos na tela: **produzido na fonte** e **registrado no sistema**. São mais esclarecedores do que duas colunas chamadas “data”. Se a origem do primeiro horário é desconhecida, isso também deve aparecer. Kleber Giordani precisa distinguir a declaração do cliente de uma medição feita pelo servidor. O rótulo não muda o passado, mas pode evitar uma conclusão errada sobre ele.

Um desvio grande pode gerar alerta. Contudo, um alerta temporal não prova fraude. Pode resultar de configuração incorreta, relógio quebrado ou envio atrasado. O registro de anomalia deve preservar os valores observados e a política aplicada. A classificação da causa depende de outras evidências. O mesmo cuidado vale para diferenças de CRC e hash, que não demonstram intenção por si.

## Leia o HLC realmente implementado

O relógio lógico híbrido, HLC, combina referência física e progressão lógica. No código `heraclitus-core/src/hlc.rs`, o estado é um inteiro de sessenta e quatro bits. A parte física usa milissegundos deslocados dezesseis bits. Os bits inferiores acomodam um contador. O método `now` tenta produzir um valor maior que o anterior, mesmo quando o relógio físico fica parado ou recua, dentro dos limites de representação documentados.

Fred motinha encontra um desenho antigo com microssegundos e contador separado; Esmyke o põe ao lado do código e mostra a incompatibilidade. O layout real evita um erro de unidade. Subtrair HLCs brutos e chamar o resultado de milissegundos ignora os bits lógicos no número. Para comparar períodos de espera, a coleta de gerações extrai a parte física por deslocamento. Aqui, olhar os bits antes de abrir a calculadora é uma forma bastante econômica de precisão.

O trecho seguinte usa apenas a relação documentada entre valor e componente físico. É pseudocódigo de leitura para o exemplo, não uma nova implementação do relógio.

```text
millis_fisicos = hlc >> 16
contador_logico = hlc & 65535
```

O método `observe` incorpora um valor remoto pelo máximo. O comentário de implementação explica por que não limita deliberadamente a adoção por um teto de desvio. Um carimbo já persistido precisa ser respeitado para manter a ordenação usada por consultas temporais. O código expõe `skew_ms` para observação operacional. Portanto, não afirmaremos que o HLC rejeita automaticamente qualquer desvio superior a quinhentos milissegundos.

A escolha tem uma consequência que Kleber Giordani quer deixar visível: um carimbo remoto muito adiantado pode empurrar o relógio lógico para a frente da parede. A operação precisa monitorar o desvio e decidir políticas na fronteira de confiança. O comentário assume um modelo não bizantino para a replicação mencionada — isto é, não cobre um participante malicioso manipulando carimbos como se fosse apenas uma falha comum. O HLC organiza tempo sob premissas; não é um serviço universal de hora confiável.

## Relacione ordem, dependência e validade

A figura mostra os eixos que devem permanecer separados. A posição do log organiza admissão. O HLC oferece um carimbo monotônico conforme o mecanismo. Os pais registram dependências declaradas. A validade descreve o intervalo atribuído ao acontecimento no domínio.

![LSN, HLC, pais e validade respondem a perguntas diferentes sobre a aprovação e a retificação do processo. {w=90%}](imagens/cap05-fluxo.png)

Gotardo usa a figura para desfazer uma falsa disputa. LSN, HLC, pais e validade não precisam eleger um vencedor. Uma retificação pode chegar depois e declarar validade anterior. Uma recomendação pode usar aprovação e retificação. Dois LSNs vizinhos podem ser independentes. Os campos são úteis porque preservam essas diferenças, não porque permitem que um número apague o significado dos demais.

O agente informa que consultou uma projeção aplicada até a posição vinte e dois. A aprovação está na vinte e um, e a retificação na vinte e dois. “Então leu as duas”, conclui Fred motinha. Kleber Giordani aponta a estante cheia de pastas: estarem disponíveis não significa terem sido lidas. A fronteira informa disponibilidade; referências às entradas selecionadas informam consumo. Precisamos de ambas para explicar a recomendação.

Fred motinha propõe dois nomes de consulta para evitar outra tarde discutindo “antes”. **Conhecido até a posição vinte e um** exclui a retificação vinte e dois. **Válido naquele dia com conhecimento atual** pode incorporá-la conforme a validade declarada e a regra. O nome comunica o recorte que será calculado. A palavra “temporal”, sozinha, permite que duas pessoas façam perguntas distintas esperando a mesma resposta.

## Defina convenções para cortes e retomadas

Uma posição de sequência pode ser usada como último registro aplicado ou próximo registro a aplicar. Ambas as convenções são comuns, mas misturá-las duplica ou omite registros. Neste livro, exemplos de laboratório que usam um corte exclusivo `n` consideram eventos com `lsn < n`. Uma marca que representa último aplicado precisa ter outro nome ou uma conversão explícita. O código real de cada API continua sendo autoridade para sua semântica.

Esmyke deixa um bilhete para a retomada: `22`. Velho Satanico devolve o bilhete perguntando se vinte e dois é o próximo a aplicar ou o último aplicado. No primeiro caso, a retomada inclui o registro vinte e dois; no segundo, começa depois dele. Um **checkpoint**, marco de progresso, precisa conservar a convenção. Um histórico curto com essa fronteira explícita ensina mais do que “continuar de onde parou”, frase especialmente popular quando ninguém sabe exatamente onde parou.

O checkpoint e o estado da projeção também precisam de coordenação. Salvar a posição antes do estado pode fazer a retomada pular uma atualização. Salvar o estado antes da posição pode repetir uma atualização. Uma projeção idempotente pode suportar repetição, mas não deve depender disso sem contrato. A operação precisa escolher uma fronteira consistente ou um mecanismo de recuperação verificável.

Para `P-2026-001`, repetir um evento que apenas define o beneficiário talvez pareça inofensivo. Repetir um incremento de contador ou uma publicação externa pode não ser. Portanto, a convenção de corte não é um detalhe de documentação. Ela participa da correção do sistema. O capítulo de projeções desenvolverá as diferenças entre aplicar um evento e executar um efeito.

## Caso de falha por horário adiantado

No incidente fictício, a retificação chega com um carimbo muito à frente do calendário. A configuração admite o valor, o HLC local avança e os eventos seguintes também aparecem no futuro. Fred motinha sugere conferir se a equipe ganhou prazo. Gotardo explica que o protocolo continua vencendo no calendário normal. O histórico por LSN segue ordenado; o eixo temporal exige investigação. O carimbo registra o estado do mecanismo, não uma viagem da retificação pelo tempo.

A tentação é ajustar silenciosamente os carimbos persistidos para o horário da parede. Esmyke descarta o atalho: a mudança pode afetar identidades ou semânticas históricas e romper premissas de ordenação. Também não vale tratar o maior carimbo como testemunho independente de ocorrência real. Preservamos os valores e examinamos origem, anomalia e política de admissão. Consertar a exibição não deve reescrever a evidência do desvio.

O tratamento deve preservar os valores, registrar a anomalia, examinar a origem e revisar a política de admissão. A métrica de desvio ajuda a detectar o caso. Uma aplicação pode impedir ações sensíveis enquanto a condição estiver sob análise. Essas são políticas de operação propostas, não comportamentos automáticos afirmados para todos os caminhos do servidor.

Há também um limite numérico. Um contador finito pode transbordar para a componente física, e a saturação máxima exige tratamento. O código comenta essas fronteiras. Na prática, o leitor deve compreender que monotonicidade depende da representação e do regime de operação. Expressões como ordem eterna ou absolutamente impossível de violar escondem essas condições e não ajudam a projetar sistemas robustos.

## Exercício de interpretação de uma sequência

Kleber Giordani escreve uma fila para o exercício: protocolo no LSN quarenta, aprovação no quarenta e um, retificação no quarenta e dois com validade declarada anterior à aprovação, recomendação no quarenta e três referenciando aprovação e retificação. Em outra folha há uma observação com LSN dois de um log independente. Fred motinha tenta juntar as folhas pela ordem dos números. Antes que ele cole, diga quais ordens e relações podemos afirmar sem informação adicional.

**Resposta comentada.** No primeiro histórico, a ordem de admissão é protocolo, aprovação, retificação e recomendação. A recomendação declara dependência das duas entradas citadas. A validade da retificação diz algo sobre o domínio e precisa ser interpretada conforme sua fonte e regra. O LSN dois do outro log não pode ser comparado diretamente aos números do primeiro. Nenhuma dessas posições, isoladamente, prova ordem global de ocorrência ou causa física.

Para avaliar se a aprovação considerou a retificação, precisamos das entradas efetivamente lidas, não apenas da validade retroativa. Para avaliar a recomendação, os pais fornecem uma trilha declarada, mas a confiança na completude depende da integração. O exercício ensina a formular conclusões proporcionais à evidência. Uma análise que reconhece o que falta é mais útil do que uma cronologia artificialmente certa.

Os relógios da sala continuaram discordando. Esmyke não os acertou por decreto; etiquetou os tempos e os contratos. Gotardo descobriu que uma pergunta com a fronteira correta pode valer mais do que um horário com seis casas decimais. O passado não ficou simples, mas ficou interrogável.

## Referências e unidades adotadas

Consulta local de 1 de outubro de 2026 ao commit `e354a99c0651438981722600ddb5a0801a5c530d`. O layout, os métodos e o comentário sobre desvio estão em [crates/heraclitus-core/src/hlc.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-core/src/hlc.rs). O uso de LSN e HLC no registro RAW aparece em [crates/heraclitus-log/src/v6/raw.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/src/v6/raw.rs).

Os campos de validade e pais pertencem a [crates/heraclitus-core/src/event.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-core/src/event.rs). O deslocamento para comparar períodos está em [crates/heraclitus-log/src/v6/gc.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/src/v6/gc.rs). Não simulamos relógios nem replicação durante a revisão. Os exemplos numéricos são didáticos e não alegam causalidade global ou tempo certificado.

---

# Reconstrua o estado com eventos e projeções

Fred motinha propôs duas soluções para a tela de `P-2026-001`: reler tudo a cada consulta, ou guardar apenas a última situação. A primeira era lenta; a segunda esquecia o caminho. Gotardo queria uma tela ágil sem perder o processo que a sustentava. Velho Satanico chamou isso de requisito e não de milagre, o que deixou Fred desconfiado.

Esmyke pôs quatro cartões no quadro: protocolo, retificação, aprovação e parecer automatizado. A cada cartão, aplicou uma regra para produzir uma nova visão. Kleber Giordani voltou ao primeiro e pediu o mesmo resultado. Se a reconstrução dependesse de humor, ordem casual ou serviço externo não versionado, a reprodução seria uma encenação, não uma garantia.

Essa é a ideia das projeções: o histórico como fonte escolhida, o estado como cálculo útil. Mas o cálculo também tem história — versões de regra, marcos de progresso e possíveis efeitos colaterais. Quando a máquina cai entre gravar estado e anotar progresso, a equipe precisa saber como retomar. Reaplicar não pode inventar um novo acontecimento só porque o servidor teve uma manhã ruim.

## A reconstrução como execução de uma interpretação

Gotardo apresenta um extrato e pergunta pelo saldo. Fred motinha conta os lançamentos; Esmyke pergunta quais são créditos, quais são débitos e quais foram estornados. Guardar acontecimentos não elimina a necessidade da regra que calcula seu efeito. Em `P-2026-001`, essa regra determina quando uma retificação modifica a beneficiária e como uma aprovação permanece ligada à versão analisada. A história fornece os ingredientes; a interpretação decide a conta.

Essa abordagem desloca uma responsabilidade para o código de reconstrução. Alterar a interpretação pode mudar a resposta sem alterar os eventos. Por isso, a história de uma consulta deve incluir o recorte dos dados e a versão das regras. A mesma entrada precisa ser comparada sob condições de execução declaradas.

## Replay, reducer e determinismo

_Replay_ significa reaplicação de eventos para reconstruir uma representação. Um _reducer_, ou função de redução de estado, recebe o estado anterior e uma entrada e produz o próximo estado. **Determinismo** significa que as mesmas entradas e condições declaradas produzem o mesmo resultado. Consultar um serviço externo mutável durante a redução introduz uma dependência que precisa ser registrada ou eliminada para reproduzir a execução.

Um **snapshot**, ou instantâneo, guarda uma representação calculada em determinado ponto. Um **checkpoint**, ou marco de progresso, permite retomar trabalho a partir de uma posição conservada. O instantâneo diz qual estado foi calculado; o marco diz até onde o trabalho avançou. Se a ficha do processo corresponde ao corte 3, o leitor precisa saber tanto seus valores quanto a convenção desse corte e a versão da função que os produziu.

## Defina a regra que transforma história em estado

Uma projeção é uma função de interpretação aplicada a uma sequência. No caso simples, começa com estado vazio, lê o protocolo e registra o beneficiário informado. Depois lê a retificação e muda o valor exibido. A aprovação acrescenta sua referência e situação. A decisão do agente acrescenta resultado e entradas. O estado final depende da regra e do recorte de eventos usado.

Podemos descrever essa relação como aplicação sucessiva de uma função. O exemplo seguinte é pseudocódigo didático e não uma API do crate de visões.

```text
estado = estado_inicial
para evento em historico_do_processo:
    estado = aplicar(estado, evento)
```

A simplicidade da forma esconde decisões importantes. O histórico está ordenado por qual critério? Eventos de outros processos são filtrados antes ou depois? Uma retificação concorrente é aceita? Uma aprovação revogada continua aparecendo? A função deve responder essas questões. O banco preserva os registros e oferece mecanismos de acesso, mas não sabe automaticamente o significado da situação administrativa.

A primeira projeção de Esmyke aceita toda retificação como substituição. Depois do conflito entre duas propostas, a versão seguinte passa a exibir pendência. A mesma história pode gerar resultados diferentes com regras diferentes. Kleber Giordani não pede para congelar a evolução, pede a versão da regra nos resultados importantes. Assim é possível explicar por que a tela mudou sem inventar uma mudança nos eventos.

## Evite chamar o resultado derivado de única verdade

Uma projeção atual resume uma sequência. Ela é adequada para a tela e para determinadas decisões, mas não substitui cada acontecimento original. Mostrar Pessoa B não elimina o fato de que o protocolo informou outra pessoa. Mostrar aprovado não elimina a existência de aprovação anterior revogada. O resumo deve ser compreendido dentro de seu contrato, sobretudo quando será usado para justificar uma ação.

No código do HeraclitusDB, o índice vetorial declara explicitamente ser estado derivado. Sua perda exige reconstrução, não equivale necessariamente à perda do log. O índice de grafo também deriva adjacências de `Episode.parents`. Essa separação estrutural é útil. Entretanto, a capacidade de reconstruir depende de ter registros íntegros e completos, conhecer contratos antigos e preservar dados externos necessários.

No meio da reconstrução, o protótipo consulta um serviço externo para completar um campo. Velho Satanico puxa o cabo imaginário da rede: como repetir isso daqui a seis meses, se o serviço mudou ou o documento sumiu? A projeção pode usar dados preservados ou registrar a resposta externa como acontecimento. Se optar pelos dados atuais, produz uma análise nova e deve dizer isso. **Determinismo** exige as mesmas entradas e condições declaradas, não a esperança de que a internet acorde com a mesma resposta.

O mesmo cuidado vale para agentes. Reexecutar um modelo sobre as entradas antigas não garante repetir exatamente sua saída. Modelo, parâmetros e infraestrutura podem mudar. Preservar a saída efetivamente registrada permite explicar o que aconteceu. A reconstrução de uma tela administrativa pode ser determinística sem que toda inferência probabilística tenha a mesma propriedade. Não devemos transferir a garantia de uma camada para outra.

## Controle repetição com identidade estável

Gotardo envia a retificação. A conexão cai antes de devolver a confirmação. Gotardo clica de novo; Fred motinha sugere mais um clique “para garantir”. Esmyke interrompe a sequência. O cliente desconhece se a primeira tentativa foi aceita. Se cada tentativa criar um acontecimento novo, a história parecerá ter várias retificações; se houver contador ou notificação, o efeito poderá repetir também. Precisamos de uma identidade estável para a operação lógica antes de transformar impaciência em dado.

**Idempotência** é a propriedade que permite repetir uma operação sob o contrato definido sem produzir efeito adicional além da primeira aplicação. Velho Satanico oferece a versão de mesa: pedir a mesma ficha duas vezes não deveria criar dois processos. Isso não significa apagar mensagens parecidas. Duas retificações legítimas podem ter conteúdo igual. A fonte conserva uma identidade entre tentativas da mesma operação e usa outra identidade para uma nova. O texto semelhante não decide sozinho se houve repetição.

Um contrato didático de publicação pode combinar identidade de fonte, posição de origem e identificador da operação. O exemplo seguinte ilustra a chave estruturada sem afirmar a existência de uma fórmula nativa obrigatória no log.

```json
{
  "fonte": "sistema-processos-exemplo",
  "posicao_origem": "452",
  "operacao": "retificacao-P-2026-001-01"
}
```

Se a mesma chave reaparece com conteúdo diferente, não devemos tratá-la como duplicata inocente. Existe conflito de identidade. Uma política pode recusar a segunda mensagem e registrar a divergência. Se a chave não existe, a mensagem pode ser admitida como nova operação. A retenção da tabela de deduplicação também importa. Uma chave esquecida pode permitir duplicação tardia se a origem repetir eventos antigos.

A chave estruturada do exemplo é uma proposta de integração, não uma fórmula nativa que este capítulo tenha demonstrado no motor. Para atribuir a garantia ao produto, precisaríamos localizar e examinar seu caminho real. O princípio continua útil quando conector ou aplicação assume a deduplicação: a responsabilidade precisa estar identificada, com seus limites e sua política de retenção.

## Coordenar estado e posição de leitura

A projeção aplica eventos e acompanha sua fronteira de leitura. Essa fronteira permite saber se ela incorporou a retificação antes de o agente consultar. Também permite retomar após reinício. A posição salva precisa usar uma convenção clara. Neste livro, um corte exclusivo `n` em exemplos considera eventos com `lsn < n`; APIs reais podem usar outra convenção e precisam ser lidas conforme seu contrato.

A figura mostra a fonte, a aplicação da regra e a projeção com sua fronteira. O checkpoint representa estado e progresso, não uma cópia que substitui definitivamente o histórico.

![A projeção aplica os eventos até uma fronteira conhecida e salva estado e progresso para retomar a leitura. {w=90%}](imagens/cap06-fluxo.png)

Esmyke simula a interrupção com dois cartões: estado e progresso. Salva progresso primeiro, para no meio e reinicia: a projeção pode pular um evento ainda não aplicado. Salva estado primeiro, para e reinicia: pode reaplicar o evento. Gotardo aceita que definir novamente a beneficiária pareça inofensivo, mas pergunta pelo contador. O checkpoint precisa coordenar as duas informações ou permitir recuperação segura. Avaliamos o efeito real, não só o exemplo mais fácil.

Uma projeção também pode ser publicada em duas etapas. Primeiro constrói uma nova versão em paralelo. Depois troca a referência usada pelos leitores quando ela alcança uma fronteira válida. Essa estratégia evita expor uma reconstrução pela metade. A aplicação precisa informar versão e corte quando o resultado participa de uma decisão sensível. Trocar a tela sem identificar a mudança de regra dificulta explicar diferenças históricas.

## Separe reconstrução de efeitos externos

Fred motinha acrescenta uma notificação à função de projeção: toda aprovação lida envia uma mensagem. A primeira reconstrução do cenário mandaria todos os avisos de novo. Gotardo olha para a caixa de entrada e pede que a demonstração permaneça imaginária. **Replay**, a reaplicação de eventos, serve para recalcular estado. Notificações, pagamentos e comandos são efeitos operacionais, com identidade e controle próprios. Precisam ficar separados dessa leitura do passado.

Para `P-2026-001`, a projeção pode exibir que uma aprovação foi registrada. Um componente de execução pode enviar a notificação correspondente sob uma chave estável. Reaplicar a história para construir uma nova tela não deve reenviar a notificação. Se o sistema precisa recuperar um efeito não concluído, deve fazê-lo por um procedimento explícito que consulta o estado de execução, não pelo simples ato de ler eventos antigos.

Uma entrega “pelo menos uma vez” pode trazer a mesma mensagem mais de uma vez. Um efeito único de negócio exige cooperação do destino, identidade e registro de resultado. Kleber Giordani acompanha o caminho inteiro: deduplicar na origem não impede que um componente posterior ignore a chave. A garantia precisa ser examinada de ponta a ponta. Escrever “exatamente uma vez” numa seta não instrui os serviços a concordarem com ela.

Também precisamos representar resultados desconhecidos. Se o destino recebeu o comando e a resposta se perdeu, o sistema não deve afirmar que a execução falhou definitivamente. Pode consultar o destino ou repetir sob idempotência. Registrar solicitado, confirmado e desconhecido como estados diferentes evita que a trilha pareça mais certa do que a operação real.

## Evolua eventos antigos sem alterar sua origem

Kleber Giordani pergunta pelo motivo da retificação antiga. O campo passou a ser obrigatório só na versão nova. Fred motinha sugere preencher “documento complementar” em tudo para a tela não ficar vazia. Gotardo recusa a autoria involuntária: ausência antiga deve continuar como **não informado**. Uma adaptação pode exibir aviso, continuar ou exigir revisão conforme a política. Não pode criar uma declaração que ninguém fez.

Uma transformação de esquema na leitura é frequentemente chamada _upcasting_, ou adaptação para uma versão mais nova. Seu papel é permitir que consumidores entendam contratos antigos. A transformação precisa preservar o significado possível e explicitar o que está ausente. Se uma mudança não é semanticamente compatível, talvez exija uma projeção distinta ou um evento de migração com referência à origem.

Os identificadores também devem permanecer estáveis. Se uma reconstrução gerar novos IDs para acontecimentos antigos, as relações de pais podem se perder. Se uma importação preserva IDs de outra base, precisa de contexto para evitar colisões e transplantes. Identidade de evento, identidade de operação e identidade do histórico são conceitos relacionados, mas não necessariamente idênticos.

Fred motinha prepara uma história curta com protocolo, aprovação e retificação, incluindo os contratos antigos e alguns casos de fronteira. Ela vira uma boa ferramenta de revisão: antes de medir milhões de registros, a equipe precisa dizer que estado cada versão deveria produzir para aqueles poucos. Volume não substitui clareza semântica. Os exemplos preservados também ajudam quem chegar depois a entender por que a regra mudou.

## Caso de falha em uma projeção com contador

Na falha do contador, a projeção aplica uma recomendação e soma um. Cai antes de salvar a posição. Na retomada, recebe o mesmo evento e soma outra vez. Fred motinha comemora que a equipe dobrou a produtividade; Kleber Giordani encontra uma recomendação no log e duas na tela. A história canônica não duplicou. A coordenação da projeção é que permitiu contar a mesma identidade duas vezes.

Uma solução é derivar a contagem de identidades únicas já aplicadas. Outra é salvar estado e progresso de forma consistente. Outra ainda é tornar a aplicação do evento idempotente sob a identidade do registro. Cada opção tem custos de espaço, transação e implementação. O importante é escolher uma e testá-la com interrupção entre os passos pertinentes.

Velho Satanico compara fonte e projeção antes de tocar em qualquer registro. Apagar um evento para “fazer bater” o número destruiria a história correta. Recalcular pode consertar o estado, mas também precisamos corrigir a causa para a próxima retomada. A operação de reparo deve identificar versão e fronteira, sobretudo quando o resultado alimenta decisões do agente. Um contador de novo correto não explica sozinho como voltou a ficar correto.

Esse caso também mostra por que não basta afirmar que tudo é reconstruível. Uma reconstrução que repete o mesmo erro produz a mesma inconsistência. Precisamos de regras corretas, contratos antigos e procedimento de publicação. O log preserva a matéria-prima. A projeção precisa transformá-la de forma controlada.

## Exercício de idempotência e reconstrução

Gotardo envia a mesma retificação, com a mesma identidade, depois de um **timeout**, o tempo limite de espera pela resposta. A projeção recebe duas entregas do registro e depois é reconstruída desde o início. Fred motinha pergunta onde escrever “idempotência” no desenho. Sua tarefa é mais precisa: identifique cada fronteira que precisa de controle de repetição e diga quais efeitos devem ocorrer durante a reconstrução.

**Resposta comentada.** A ingestão deve reconhecer a mesma operação conforme seu contrato, ou preservar claramente a duplicação quando a responsabilidade estiver na origem. A projeção deve evitar aplicar duas vezes o mesmo registro se suas entregas podem repetir. A reconstrução deve calcular o estado, sem reenviar efeitos externos. Uma notificação pendente exige procedimento próprio e chave estável no destino. O problema precisa ser resolvido em cada fronteira relevante, não com uma única palavra no desenho.

Se duas mensagens têm a mesma identidade e conteúdos distintos, há conflito, não repetição equivalente. Se duas operações novas têm conteúdos iguais, podem ser ambas legítimas. A resposta correta preserva essas diferenças. O exercício é conceitual e não relata uma suíte executada neste capítulo.

Fred motinha ainda gostava da rapidez da tela atual; Velho Satanico ainda gostava da história inteira. A projeção mostrou que nenhum dos dois precisava abandonar a própria preocupação. O compromisso era conservar a regra e o progresso que ligavam uma coisa à outra.

## Referências e limites de implementação

Consulta local em 1 de outubro de 2026 ao commit `e354a99c0651438981722600ddb5a0801a5c530d`. A unidade de eventos é descrita em [crates/heraclitus-core/src/event.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-core/src/event.rs). A condição derivada do índice aparece em [crates/heraclitus-index-vector/src/lib.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-index-vector/src/lib.rs).

A derivação de adjacências está em [crates/heraclitus-index-graph/src/lib.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-index-graph/src/lib.rs). A separação das camadas é apresentada em [crates/heraclitus-log/src/v6/mod.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/src/v6/mod.rs). Os contratos de domínio, de deduplicação e de efeitos aqui propostos são didáticos. Não alegam implementação universal nem testes de integração executados.

---

# Registre dependências sem confundir declaração e causa

Fred motinha desenhou tantas setas entre os documentos de `P-2026-001` que uma delas acabou apontando para o chamado da impressora. Kleber Giordani escolheu a mais vistosa.

— O que esta seta afirma?
— Que há relação.
— Relação de quê, e segundo quem?

O protocolo precedia a aprovação, mas preceder não era o mesmo que causá-la. O agente havia lido alguns documentos, ignorado outros e produzido uma recomendação. Gotardo queria identificar quais peças entraram na análise; Esmyke precisava representar dependências sem fabricar certezas. Velho Satanico lembrou que um grafo sem origem de arestas é apenas uma coleção elegante de palpites.

Este capítulo transforma o desenho em contrato. Pais declarados, identidades estáveis e restrições de aciclicidade podem registrar relações específicas. Não transformam automaticamente correlação em causalidade verdadeira. O rio reúne afluentes; uma auditoria precisa saber de qual margem partiu cada ligação e qual evidência permite segui-la de volta.

## Hume e o cuidado ao falar em causa

David Hume, que viveu de 1711 a 1776, foi um filósofo e historiador escocês associado ao empirismo, tradição que enfatiza a experiência no conhecimento. Sua importância para este tema está na investigação da inferência causal e do problema da indução: observar regularidades não fornece, por si só, uma demonstração de que elas continuarão ou de que uma conexão necessária foi estabelecida. [Referência histórica — Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/hume/), acesso em 1 out. 2026.

Hume não precisa receber um login para nos ajudar a desconfiar de uma conclusão apressada. Ver aprovação antes de recomendação não demonstra que uma foi entrada da outra. O vínculo explícito registra a dependência declarada pelo executor; depois precisamos confrontá-la com o caminho efetivamente executado. A pergunta filosófica evita o salto. Rastros e contratos fornecem a evidência técnica.

## Arestas, DAG e dependência declarada

Esmyke reduz o desenho a **nós**, os acontecimentos ou entidades, e **arestas**, suas relações com significado definido. Se as relações têm direção e não formam um caminho que volta ao ponto inicial seguindo essa direção, temos um **DAG**, _Directed Acyclic Graph_, ou grafo dirigido acíclico. Um pai é uma referência antecedente conforme o modelo, não um atestado de causa material. O desenho fica menos parecido com uma teia e mais parecido com uma pergunta que alguém pode responder.

Uma aresta entre recomendação e aprovação pode significar recebeu como entrada, citou no texto ou foi registrado depois. São três relações diferentes. Escolher uma legenda clara e preservar a identidade das entradas permite examinar a primeira. O desenho de uma seta, sozinho, não decide qual relação existiu.

## Diferencie proximidade, similaridade e dependência

Proximidade temporal diz que dois acontecimentos têm horários próximos ou posições próximas. Similaridade diz que seus conteúdos parecem relacionados sob uma métrica. Dependência declarada diz que um produtor registrou uma referência entre eles. Essas três relações podem coincidir, mas uma não implica automaticamente a outra. Um documento semelhante pode ajudar uma busca sem ter sido usado na decisão concreta.

Gotardo coloca o protocolo com Pessoa A de um lado e a retificação para Pessoa B de outro. Os dois compartilham o processo; a aprovação pode ter usado só o protocolo original; a recomendação posterior pode ter usado ambas as entradas. O log localiza a sequência de admissão. As referências explicam a estrutura declarada da decisão. Já um documento parecido, encontrado em outro processo, pode ajudar na busca sem virar ancestral administrativo do nosso. Ser vizinho no índice não dá direito a entrar na família do grafo.

Essa separação também protege investigações de conclusões indevidas. Um acesso administrativo seguido de um vazamento não prova que o acesso causou o vazamento. Uma referência explícita melhora a evidência sobre o caminho informado pelo sistema, mas pode estar incompleta ou incorreta. O investigador precisa comparar identidades, registros de execução, políticas e fontes. O armazenamento preserva o material; a análise determina o alcance das conclusões.

Podemos ilustrar a diferença com três descrições curtas. O exemplo é notação didática, sem afirmar uma sintaxe de consulta do HeraclitusDB.

```text
proximo_no_tempo(Aprovacao, Retificacao)
semelhante_a(DocumentoAtual, DocumentoDeOutroProcesso)
entrada_de(Retificacao, DecisaoDoAgente)
```

A terceira descrição diz que a retificação foi entrada da decisão. É a relação que queremos investigar, mas sua força depende de como foi capturada. Kleber Giordani pergunta se o agente podia buscar documentos por uma ferramenta fora do caminho instrumentado. Se podia, o grafo talvez não registre tudo. Precisamos controlar esses canais ou declarar o limite da coleta. Setas explícitas são úteis; setas completas exigem um trabalho adicional.

## Defina a direção das relações

O vetor de pais do filho contém identificadores dos eventos que ele referencia como antecedentes. Assim, a recomendação aponta para a retificação e para a aprovação. O índice pode manter mapas em ambas as direções para facilitar consulta. Em `GraphIndex`, uma estrutura representa pai para filhos e outra filho para pais. As direções precisam ser mantidas claras em texto, figura e código.

Kleber Giordani parte da decisão para os pais: quer explicar quais entradas a sustentaram. Gotardo parte da retificação para os filhos: quer saber quais atos podem ser afetados pela correção. A primeira consulta percorre **ancestrais**; a segunda, **descendentes**. Fred motinha havia invertido as setas para “ficar mais bonito”. Esmyke as devolve à direção correta antes que o relatório apresente uma consequência como se fosse sua própria entrada.

O exemplo seguinte apresenta pais de uma decisão em um contrato didático. Os rótulos simplificados substituem IDs reais apenas para facilitar a leitura.

```json
{
  "evento": "decisao-agente-01",
  "parents": ["retificacao-01", "aprovacao-01"]
}
```

Esse campo informa referências, mas não mostra a função de cada entrada. A retificação pode ser um dado de conteúdo, enquanto a aprovação pode ser uma condição de autorização. Se essa distinção for relevante, o contrato de domínio precisa descrevê-la. Uma aplicação pode manter atributos específicos ou um acontecimento complementar. Não devemos supor que a lista genérica de pais contenha toda a semântica.

O agente entrega `parents` vazio. Fred motinha interpreta como decisão independente. Kleber Giordani oferece outras hipóteses: a integração não capturou relações; a fonte era externa; o acontecimento é inicial e não tem antecedentes conhecidos. O mesmo vazio pode esconder casos diferentes. Quando a completude importa, o contrato precisa distingui-los. Ausência de referências registradas não comprova ausência de entradas.

## Percorra o grafo com limites conhecidos

O método `ancestors` do índice consultado recebe um identificador e uma profundidade. Ele percorre referências, mantém controle de visitados e retorna ancestrais encontrados dentro do limite. Essa profundidade é uma fronteira da consulta. Uma resposta curta pode resultar do limite, não da inexistência de outras dependências. O relatório precisa informar qual recorte foi produzido.

A figura usa o processo sintético para mostrar como uma decisão pode depender de mais de uma entrada. As setas indicam a relação declarada de uso no exemplo, e não uma prova independente de causa física.

![A decisão do agente referencia a retificação e a aprovação, que mantêm suas próprias relações com o protocolo. {w=90%}](imagens/cap07-fluxo.png)

A bifurcação interessa a Gotardo: o processo nunca foi uma fila de uma folha só. Uma decisão pode combinar documento, política e autorização. O log mantém uma ordem de admissão, e o grafo preserva múltiplos antecedentes declarados. Essa combinação torna a história mais expressiva. Também deixa visível o trabalho de conferir se os antecedentes existem, estão disponíveis e foram capturados corretamente. O desenho não faz essa conferência em nosso lugar.

Uma cadeia mínima pode ser útil para apresentação, mas pode omitir entradas secundárias importantes. Um relatório completo pode ser extenso. A aplicação deve escolher o recorte conforme a pergunta e indicar os critérios. Se busca apenas o caminho de uma retificação até a recomendação, não deve apresentar o resultado como o universo de informações consumidas pelo agente.

## Valide referências sem inventar mecanismos

Para tratar um grafo como acíclico, precisamos de regras que evitem ciclos ou de validação apropriada. Referências a eventos anteriores já admitidos podem ajudar nesse objetivo dentro de um histórico, mas o contrato real precisa ser examinado. Importações, referências pendentes e múltiplas bases acrescentam condições. A presença de `parents` em um tipo não prova que qualquer entrada do servidor tenha validação global completa de um DAG.

A presença do campo de pais não demonstra um mecanismo global de rejeição de ciclos ou de todo paradoxo possível. Requisitos de admissão são úteis, mas devem aparecer como propostas quando seu caminho real não foi localizado. A propriedade desejada do modelo precisa ser distinguida da verificação que o servidor efetivamente aplica. Um nome convincente de erro também não substitui esse exame.

Uma política útil examina se o alvo existe, se pertence ao contexto autorizado e se a referência é coerente com o domínio. Outra permite alvo externo com identidade e origem explícitas. Outra admite uma referência pendente e impede certas decisões até sua resolução. As escolhas dependem do sistema. O importante é não apresentar uma referência não resolvida com a mesma certeza de uma referência conferida.

Fred motinha acha suspeita uma referência de meses atrás. Gotardo reconhece o documento: processos longos usam atos antigos o tempo todo. Um limite temporal pode orientar triagem, mas não prova ataque. Precisamos considerar tipo de relação, motivo e contexto. Rejeitar toda dependência distante apagaria da operação justamente a memória de que ela precisa.

## Registre a fronteira real de leitura do agente

O agente pode receber uma lista de documentos selecionada por recuperação. Registrar apenas a pergunta e a resposta deixa a investigação incompleta. Registrar os IDs dos documentos ajuda, mas ainda precisamos das versões exatas. Registrar uma fronteira de projeção ajuda a saber o que estava disponível. Registrar a seleção ajuda a saber o que foi consumido. São informações complementares.

Esmyke descobre que o agente recebeu um resumo do documento, não o texto integral. Referenciar só o original faria o relatório parecer mais completo do que a leitura real. O resumo pode ter omitido o trecho decisivo. Quando isso importa para explicar a decisão, preservamos a versão da transformação ou o conteúdo apresentado ao modelo. Kleber Giordani quer saber o que chegou ao agente, não o que poderia ter chegado num mundo com mais contexto disponível.

O mesmo vale para uma política. A aprovação pode ter sido permitida pela versão dois de uma regra. Depois, a organização publica a versão três. A decisão histórica deve continuar ligada à regra efetivamente aplicada. Reexecutar a versão atual e obter resultado diferente não prova adulteração do passado. Demonstra que a política mudou, o que pode ser esperado e precisa ser registrado.

Em um fluxo sensível, uma fronteira de execução pode impedir que o agente utilize canais sem instrumentação. Essa é uma opção arquitetural. Não afirmamos que ela exista universalmente em cada integração do projeto. Para avaliar sua implementação, seria necessário examinar interfaces de ferramenta, credenciais, política e registros de execução. O grafo sozinho não demonstra a ausência de canais laterais.

## Analise completude como um requisito próprio

Fred motinha organiza três registros íntegros e anuncia uma história completa. Kleber Giordani tira da pasta uma folha que não entrou na seleção. Todos os arquivos entregues podem estar corretos e ainda faltar uma parte relevante. **Integridade** confere a representação em relação à referência; **completude** pergunta se o universo esperado foi coberto. Uma prova de inclusão da retificação não demonstra que todas as entradas da decisão foram capturadas. São perguntas diferentes, mesmo quando aparecem no mesmo relatório.

Fred motinha sugere comparar posições da origem para detectar lacunas e acompanhar contagens, recibos e referências não resolvidas. São mecanismos úteis de cobertura, desde que saibamos o universo esperado: qual fonte e qual intervalo estão sob análise? Não podemos dizer “nada falta” sem definir o conjunto do qual algo poderia estar faltando. Essa definição dá trabalho e torna o relatório verificável.

Para `P-2026-001`, o universo pode ser todos os atos administrativos registrados pelo sistema de origem entre protocolo e decisão. Outra investigação pode incluir acessos e documentos externos. Os dois escopos têm custos diferentes. O relatório deve indicar qual foi capturado. Um diagrama com aparência completa não deve ocultar que certos canais ficaram fora da coleta.

Essa disciplina permite expressar resultados honestamente. Podemos afirmar que a decisão referencia dois episódios presentes e verificados. Podemos afirmar que a integração declarou não haver entradas externas. Podemos afirmar que não houve evidência suficiente para conferir essa declaração. Essas frases têm força diferente. Escolher a mais precisa torna o histórico mais útil do que usar uma garantia vaga de causalidade inviolável.

## Caso de falha com um pai ausente

Na falha do pai ausente, o evento aponta para a retificação e para um documento complementar de outra base. A identidade do documento foi copiada sem contexto. O índice local não encontra o alvo, mas a interface desenha uma seta firme, com um nome convincente. Fred motinha apresenta o quadro; Kleber Giordani pede para abrir o documento. A demonstração para ali. A seta representou uma referência declarada como se fosse uma dependência integralmente verificada.

O erro está na apresentação e no contrato da referência. A seta deveria distinguir alvo resolvido e alvo pendente ou externo. O relatório deveria informar que a identidade não foi encontrada no recorte local. A investigação pode buscar a origem externa e conferir sua representação. Até lá, não deve afirmar que a dependência foi completamente comprovada.

Gotardo pede que a referência continue visível, com seu estado correto: externa, pendente ou não resolvida conforme o caso. Apagá-la para deixar o grafo limpo eliminaria uma informação importante sobre o limite da reconstrução. Mais tarde podemos registrar a resolução, corrigir o identificador ou declarar indisponibilidade. A história deve explicar o problema e seu tratamento, não apenas oferecer um desenho mais agradável.

Um segundo caso ocorre quando um pai existe, mas pertence a outro processo. A existência do ID não garante pertinência. A validação precisa considerar o domínio e as permissões. Um agente pode ter selecionado documento semelhante, porém inadequado. O grafo ajuda a localizar a escolha, mas a avaliação de pertinência exige regra e conteúdo.

## Exercício de conclusões proporcionais

No exercício, Kleber Giordani pede ancestrais da decisão com profundidade um. A consulta encontra aprovação e retificação. O protocolo é pai da retificação e fica fora desse recorte. Há hashes preservados para os três registros. Fred motinha prepara a frase “o protocolo não participou”. Antes que ele a envie, explique o que a consulta demonstra e quais informações devem acompanhar o relatório.

**Resposta comentada.** A consulta mostra os pais diretos declarados da decisão dentro do limite escolhido. A ausência do protocolo não significa ausência de relação; ele está além da profundidade consultada. Os hashes ajudam a conferir identidades sob referências confiáveis, mas não provam que as relações sejam completas ou que a decisão esteja correta. O relatório deve indicar profundidade, escopo, referências não resolvidas e semântica das relações.

Se o objetivo é verificar a entrada do protocolo, a consulta precisa ampliar o recorte ou seguir a retificação explicitamente. Se o objetivo é avaliar o agente, também precisamos do conteúdo apresentado e da política aplicada. O exercício mostra como a pergunta orienta a travessia. Não basta imprimir um grafo e chamar toda análise subsequente de automática.

A seta para o chamado da impressora desapareceu. Não porque impressoras fossem irrelevantes, mas porque ninguém conseguia justificar sua participação na decisão. Kleber Giordani aceitou menos arestas e mais significado. Gotardo, finalmente, conseguiu seguir um caminho sem tropeçar numa relação inventada.

## Referências e limites da leitura

Consulta local em 1 de outubro de 2026 ao commit `e354a99c0651438981722600ddb5a0801a5c530d`. `parents` pertence a [crates/heraclitus-core/src/event.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-core/src/event.rs). A derivação das adjacências, mapas de direção e travessia limitada estão em [crates/heraclitus-index-graph/src/lib.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-index-graph/src/lib.rs).

As políticas de completude e admissão apresentadas são requisitos didáticos, sem atribuição automática ao produto. Não executamos travessias nem auditamos todos os caminhos do servidor. A advertência em [docs/md/SPEC-new/STATUS.md](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/docs/md/SPEC-new/STATUS.md) sustenta a necessidade de verificar propostas contra implementação. O próximo capítulo examina como preservar e diagnosticar o histórico durante interrupções e corrupção.

---

# Recupere falhas sem destruir a evidência

Esmyke apagou a luz do laboratório e anunciou uma falha no meio da gravação. Fred motinha estendeu a mão para a tecla Delete; Velho Satanico a afastou como quem protege uma prova de crime. No segmento ativo de `P-2026-001`, havia registros íntegros, um cabeçalho suspeito e uma cauda interrompida.

— O que podemos descartar? — perguntou Gotardo.
— Somente o que o contrato permite identificar como incompleto — respondeu Kleber Giordani.

Recuperação não é a arte de fazer o programa voltar a exibir uma tela verde a qualquer preço. É reconstruir o prefixo válido, explicar o que foi confirmado, preservar a diferença entre dado perdido e dado não admitido e revelar onde termina nossa certeza. CRC detecta determinadas corrupções; sincronização trata da passagem de buffers à persistência sob hipóteses de sistema; nenhuma dessas palavras, isolada, garante uma história imune a qualquer falha.

O capítulo põe a engenharia diante do seu instante menos heroico: a manhã seguinte ao desligamento inesperado. Se o rio voltou a correr, a equipe quer saber quais pedras permaneceram no mesmo lugar e quem pode conferir isso.

## Jim Gray e a pergunta sobre falhas

Jim Gray foi um cientista da computação cuja pesquisa teve grande influência em transações e bancos de dados. Recebeu o Prêmio Turing de 1998 por contribuições ligadas a processamento transacional e sua implementação. Seu trabalho ajuda a compreender por que concorrência, confirmação e recuperação devem ser examinadas em conjunto: um resultado útil precisa continuar explicável quando a execução é interrompida. [Referência biográfica — ACM](https://amturing.acm.org/award_winners/gray_3649936.cfm), acesso em 1 out. 2026.

A aprovação atravessar uma variável em memória é uma etapa da viagem, não seu destino durável. Velho Satanico pergunta quando veio a confirmação e contra qual falha ela oferece proteção. Reiniciar um processo e perder uma máquina são experimentos diferentes. O valor dessa tradição de pesquisa é transformar “confia, foi salvo” em contratos que uma equipe consegue examinar.

## Buffer, flush, sincronização e recuperação

Um **buffer** é uma área temporária usada para reunir ou transportar dados. _Flush_ significa descarregar dados de uma camada de armazenamento temporário para outra; é necessário dizer qual camada. Uma operação de **sincronização** solicita garantias adicionais conforme o sistema operacional e o dispositivo. **Recuperação** é o procedimento que identifica uma parte utilizável do histórico e retoma a execução após uma falha.

Um **prefixo válido** é uma sequência inicial que satisfaz as regras do formato. A última entrada pode estar incompleta mesmo quando as anteriores são legíveis. O recuperador precisa distinguir entrada íntegra, cauda incompleta e corrupção interna. Repetir a gravação ou remover bytes sem essa distinção pode destruir justamente o material necessário para explicar a falha.

## Comece pela fronteira de durabilidade

Uma escrita percorre buffers da aplicação, chamadas de sistema, caches e dispositivo. O processo pode receber confirmação de uma chamada antes de o dispositivo tornar os dados persistentes sob o contrato esperado. A sincronização de arquivo tenta estabelecer uma fronteira mais forte. A eficácia concreta depende de sistema operacional, dispositivo, controladora e configuração. Replicação acrescenta outras fronteiras de reconhecimento.

Antes de falar em campanha de falhas, Esmyke quer uma lista: quais operações receberam sucesso, quais arquivos foram sincronizados, qual confirmação incluía réplica? Se ninguém registrou o que foi prometido antes da interrupção, abrir o arquivo depois só comprova que ele abre. Não comprova que todos os registros reconhecidos sobreviveram. A expectativa vem antes do resultado; caso contrário, o teste pode acabar aprovando qualquer coisa que tenha sobrado.

Gotardo não recebeu o recibo da retificação antes da conexão cair. Depois do reinício, o registro pode estar presente ou ausente conforme a fronteira atingida e o contrato. Do lado dela, o resultado era desconhecido. A retomada consulta a identidade da operação ou repete sob idempotência. Clicar novamente sem essa disciplina pode duplicar a ação; presumir que aconteceu pode deixar uma ação por fazer. A incerteza precisa de um estado próprio, não de um palpite corajoso.

Fred motinha faz uma distinção que ajuda o plano: um registro completo no arquivo pode não ter sido reconhecido ao cliente antes da interrupção. Conforme o contrato, encontrá-lo na recuperação pode ser válido. Portanto, o teste compara os invariantes definidos e o que foi confirmado; não exige coincidência artificial entre o último pedido enviado e o último persistido. Também não chama de perda uma operação cujo resultado era desconhecido sem investigar essa fronteira.

## Distinga tipos de interrupção

Terminar o processo à força interrompe a execução da aplicação, mas mantém o sistema operacional e seus caches. O sistema pode continuar escrevendo dados pendentes depois que o processo morreu. Esse teste é útil para encontrar estados incompletos e falta de coordenação. Não reproduz integralmente uma queda de energia do dispositivo.

Um reinício abrupto do sistema operacional alcança outra camada. Uma interrupção de alimentação pode atingir caches e mecanismos do hardware. Uma controladora com proteção de energia pode preservar dados que outra perderia. Um ambiente virtualizado pode introduzir novas fronteiras. A campanha deve descrever qual camada interrompeu e quais premissas permanecem verdadeiras.

Esmyke propõe pontos de interrupção para um ensaio futuro: depois do cabeçalho, antes da sincronização, depois do temporário, antes do manifesto. Essa **injeção determinística** permite reproduzir estados específicos do código. Fred motinha já quer chamar o plano de “teste contra qualquer desastre”. Velho Satanico devolve o nome ao tamanho do experimento: ele modela aquelas interrupções. Não representa, automaticamente, toda falha física possível.

O exemplo seguinte é uma matriz didática de ensaios, não um relatório de execução.

```text
ensaio A  processo encerrado antes do sync
ensaio B  interrupcao depois do arquivo temporario
ensaio C  interrupcao antes do manifesto publicado
ensaio D  bit alterado em segmento selado
```

Kleber Giordani lê a matriz sem somar as linhas num placar de luzes verdes. O primeiro caso examina cauda e operações reconhecidas. O segundo e o terceiro examinam gerações e publicação. O quarto examina como preservar evidência diante de corrupção histórica. Uma contagem única de reinícios bem-sucedidos esconderia exatamente a diferença que queremos verificar. O objetivo do exercício é que cada falha tenha uma expectativa antes de a equipe ver o resultado.

## Reconheça a cauda do segmento ativo

No HRKL v6, `repair_active_tail` opera sobre a recuperação de cauda RAW. O código verifica primeiro se há informações de fechamento que indiquem segmento selado. Essa checagem antecede a varredura de registros porque uma corrupção no meio pode impedir que a varredura chegue ao fechamento. Se o arquivo já está selado, tratá-lo como cauda ativa seria perigoso.

Quando a condição é legítima para reparo, a varredura identifica o ponto incompleto e a função pode ajustar o tamanho do arquivo, seguido de sincronização. O procedimento preserva o prefixo aceito sob suas regras. Não tenta inventar os bytes faltantes. Contudo, ele não deve ser resumido como qualquer CRC inválido autoriza truncamento. Estado do arquivo, fechamento e catálogo participam da decisão.

A figura coloca a distinção de estado no início do diagnóstico. Uma cauda ativa e uma corrupção em histórico publicado seguem caminhos diferentes.

![A recuperação distingue segmento ativo incompleto de segmento selado corrompido para preservar o histórico e a evidência. {w=90%}](imagens/cap08-fluxo.png)

Velho Satanico se recusa a chamar de fracasso um serviço que para diante de história selada corrompida e preserva os bytes. Um arquivo que abre depois de cortar tudo até “ficar bom” pode ser bem pior para a investigação. A resposta operacional pode usar uma cópia verificada ou restaurar uma geração válida conforme procedimento. Disponibilidade precisa de recuperação; continuidade inventada não substitui a aprovação perdida de Gotardo.

Também há casos ambíguos. Um fechamento completo com identificação esperada, mas checksum inválido, pode resultar de corrupção. A decisão segura examinada no código evita tratá-lo simplesmente como uma cauda ativa. Essa cautela mostra que recuperação não é apenas encontrar o último registro que parece válido. É interpretar o estado de publicação e preservar o que não pode ser classificado com segurança.

## Leia testes como evidência de intenção verificável

O teste `bitrot_nao_trunca.rs` documenta uma regressão importante. Uma versão de comportamento reparava segmentos antigos como se fossem ativos, cortava o arquivo no ponto de corrupção e podia recalcular uma raiz sobre os registros sobreviventes. O teste cria vários segmentos, altera um bit em um selado e espera que a abertura seja recusada sem redução do tamanho do arquivo.

O teste é uma fonte concreta, e Esmyke insiste no tamanho correto da conclusão. Ele descreve o comportamento esperado e o caso coberto; não demonstra que toda corrupção, em qualquer configuração, será inofensiva. Sua presença no repositório também não significa que executamos a suíte nesta revisão. Ler um teste, executá-lo e generalizar seu resultado são passos diferentes, cada um com a evidência correspondente.

O mesmo arquivo contém um caso para manter recuperação de cauda ativa. A dupla cobertura é didática. Corrigir o tratamento de segmento selado não deveria quebrar o caso legítimo de interrupção no ativo. O contraste entre as expectativas mostra o requisito com mais precisão do que um slogan de recuperação automática para qualquer falha.

O repositório também possui testes de falha HRKL v6 e exemplos de escritores para injeção. Eles são fontes para organizar uma campanha. Para relatar resultados, seria preciso registrar comando, versão, ambiente, sementes, carga e saídas. Sem isso, números de mil mortes, zero corrupção e dezenas de milissegundos permanecem alegações não verificadas e não serão reproduzidos como fatos.

## Preserve o diagnóstico antes do reparo

Diante de um segmento selado corrompido, Kleber Giordani pergunta onde ficou a cópia de diagnóstico. A equipe deve proteger o arquivo de alterações acidentais, conservar sua representação sob procedimento controlado, calcular identidades e registrar localização, mensagens de erro e estado do catálogo. Esse material permitirá comparar o arquivo problemático com cópias ou referências anteriores. O procedimento concreto depende do ambiente e do risco.

Uma restauração deve registrar qual geração foi usada e quais registros ficaram indisponíveis. A recuperação merece seu próprio histórico operacional. Sem ele, a consulta futura pode parecer contínua onde houve interrupção, perda ou troca de representação. Proteger o passado inclui contar o que aconteceu durante a tentativa de recuperá-lo.

Para `P-2026-001`, a investigação deve conferir se protocolo, retificação, aprovação e decisão permanecem acessíveis sob suas identidades. Pode encontrar a retificação no segmento ativo reparado. Pode encontrar a aprovação num segmento selado que requer cópia verificada. Pode encontrar a projeção incompleta e reconstruí-la. Cada resultado aponta para um componente diferente e deve ser descrito separadamente.

Uma falha de integridade não informa automaticamente a intenção do causador. Bit alterado pode resultar de mídia, software ou ação deliberada. CRC divergente não demonstra falha física; hash divergente não demonstra fraude. O relatório deve registrar a divergência e as condições observadas, deixando a atribuição de causa para uma análise que reúna evidências suficientes.

## Reabra o serviço com critérios explícitos

Recuperar o log não garante que todos os índices estejam prontos. Uma projeção pode precisar reaplicar eventos. Outra pode abrir de um checkpoint anterior. O serviço deve definir quais consultas podem funcionar enquanto a reconstrução ocorre. Uma tela atual que mostra dados atrasados sem indicação pode induzir o agente a agir com informações incompletas.

Gotardo pede que a luz verde seja menos tímida com os detalhes. O log abriu e foi verificado para qual recorte? Até onde a projeção foi aplicada? A escrita está disponível sob qual política? A busca vetorial ainda reconstrói? Esses estados permitem decidir o que já pode funcionar. Uma consulta que tolera atraso não tem o mesmo requisito de uma decisão sensível do agente.

A recuperação também deve verificar continuidade e referências. Se falta uma faixa do histórico, não podemos simplesmente reiniciar a projeção do ponto seguinte e afirmar reconstrução completa. Se um evento pai está numa faixa ausente, a relação fica limitada. Uma cópia de segurança pode preencher a lacuna, mas precisa ser verificada e publicada conforme o contrato. O problema de disponibilidade atravessa todas as camadas.

Fred motinha cronometra a abertura do processo e anuncia recuperação completa. Kleber Giordani ainda espera o índice. Podemos medir abertura de catálogo, leitura de fechamento, recuperação do ativo ou reconstrução integral; são tarefas distintas. Cinquenta milissegundos para uma delas não medem as outras. Um benchmark — ensaio de desempenho — só se torna comparável depois de dizer precisamente o trabalho cuja duração foi medida.

## Caso de falha no reparo de um segmento antigo

No cenário de falha, o operador imaginado por Esmyke encontra erro no segmento da aprovação. Corta o arquivo antes do registro problemático e recalcula metadados. O processo volta a abrir. Fred motinha vê o serviço em pé; Gotardo procura a aprovação e não a encontra. O conjunto restante pode ser internamente consistente e ainda representar uma perda histórica grave. O exercício deixa claro por que “subiu” não encerra o diagnóstico.

Essa ação não deve ser apresentada como recuperação transparente. Ela alterou o conjunto preservado e pode eliminar a evidência da divergência. O procedimento adequado começa por preservar o arquivo e recusar adoção silenciosa. Se uma restauração for necessária, precisa identificar origem, integridade e efeito sobre o histórico. Se não houver cópia suficiente, a lacuna deve permanecer explícita.

Kleber Giordani avalia o ensaio pelo que sobreviveu, não só pelo que abriu. Compara operações reconhecidas, identidades e posições esperadas; verifica se a falha antiga não foi convertida sem aviso numa nova raiz válida. Se uma restauração é necessária, origem, integridade e lacunas precisam ser explícitas. O serviço recuperado deve permitir contar o que ocorreu, inclusive o que não foi possível preservar.

Outro erro seria apagar a projeção como resposta a toda corrupção. Se o log está comprometido, reconstruir o índice não corrige a fonte. Se apenas o índice está comprometido, restaurar o log inteiro pode ser desnecessário e arriscado. O diagnóstico deve localizar a camada antes de escolher a intervenção.

## Exercício de expectativas de recuperação

Esmyke entrega dois cartões à equipe: no primeiro, a gravação da retificação para no ativo; no segundo, um bit da aprovação muda num segmento selado. Fred motinha sugere truncar ambos no primeiro registro inválido e aprovar qualquer reinício consultável. Você assume a revisão da proposta: por que esse critério é insuficiente, e qual expectativa deve acompanhar cada ensaio?

**Resposta comentada.** O ativo pode conter uma cauda incompleta sob condições que permitem recuperação do prefixo. O selado representa história publicada e não deve ser cortado silenciosamente. O primeiro ensaio deve conferir operações reconhecidas e o comportamento da cauda. O segundo deve exigir detecção, preservação do arquivo e comunicação da falha. A consulta disponível não demonstra que os registros prometidos sobreviveram nem que a evidência foi mantida.

Uma extensão distingue término do processo e perda de energia. A equipe deve registrar qual camada foi interrompida e não extrapolar resultados. Também deve medir disponibilidade das projeções separadamente da abertura do log. O exercício produz requisitos de ensaio; não constitui execução de laboratório nesta revisão.

Ao religar o laboratório, Fred motinha procurou primeiro a tela. Velho Satanico procurou primeiro o último registro íntegro. Os dois terminaram juntos, quando a consulta voltou a funcionar e a equipe pôde explicar exatamente o que fora recuperado. Reiniciar era só o começo da recuperação.

## Referências de recuperação e regressão

Consulta local em 1 de outubro de 2026 ao commit `e354a99c0651438981722600ddb5a0801a5c530d`. A função examinada está em [crates/heraclitus-log/src/v6/raw.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/src/v6/raw.rs). A regressão e as expectativas estão em [crates/heraclitus-log/tests/bitrot_nao_trunca.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/tests/bitrot_nao_trunca.rs).

O repositório contém [tests/hrkl_v6_crash.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/tests/hrkl_v6_crash.rs) e [examples/crash_writer_v6.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/examples/crash_writer_v6.rs), que orientam leitura posterior. A revisão não executou esses ensaios nem mediu tempo de reinício. Não afirmamos equivalência entre SIGKILL e perda de energia, nem ausência universal de corrupção.

---

# Verifique inclusão com uma raiz de confiança

Fred motinha entregou um documento, um hash e a expressão satisfeita de quem trouxera a verdade num envelope. Kleber Giordani recalculou o resumo: coincidiu. Depois fez a pergunta que cabia atrás da folha.

— Quem garantiu que o valor de comparação era o valor confiável?

Velho Satanico observou que um invasor capaz de trocar o documento e o resumo poderia produzir outra coincidência perfeita. Esmyke desenhou as folhas de uma árvore de Merkle e suas ligações até uma raiz. Gotardo pediu um jeito de verificar um registro de `P-2026-001` sem transportar o arquivo inteiro. A prova de inclusão nasceu dessa exigência concreta, mas seu significado continuou dependendo da raiz que o verificador já aceitava.

Não há mágica no hash. Há propriedades criptográficas, formatos exatos, limites de confiança e a necessidade de preservar ou publicar um compromisso por um canal independente. Uma prova pode demonstrar inclusão num conjunto comprometido; não prova, por si só, que a declaração incluída seja verdadeira. O livro precisa dessa diferença para não transformar segurança em superstição com equações.

## Ralph Merkle e compromissos com muitos registros

Ralph Merkle é um cientista da computação e pesquisador de criptografia. Sua pesquisa contribuiu para a criptografia de chave pública e para estruturas de autenticação baseadas em hashes. Sua tese de Stanford, de 1979, é uma referência histórica para esses trabalhos. A árvore que leva seu nome é importante porque permite relacionar um item a um compromisso resumido sobre muitos itens sem enviar o conjunto inteiro. [Tese de Merkle — Secrecy, Authentication, and Public Key Systems](https://www.ralphmerkle.com/papers/Thesis1979.pdf), acesso em 1 out. 2026.

Gotardo dispensa a excursão às moedas digitais: seu problema já é suficientemente interessante. Gotardo quer mostrar que a aprovação participa do conjunto representado por uma raiz conhecida. A estrutura oferece essa prova sobre representação e conjunto. A confiança na origem da raiz continua como responsabilidade adicional. É essa divisão que interessa ao livro de processos.

## Folha, raiz, colisão e prova de inclusão

Uma **folha** é um elemento na base da árvore. Um **nó interno** combina valores de outros nós segundo a regra do protocolo. A **raiz** resume o conjunto estruturado. Uma **prova de inclusão** fornece os valores e posições necessários para recalcular o caminho de uma folha até a raiz. O verificador compara o resultado com a referência que já aceita.

Uma **colisão** ocorre quando entradas diferentes produzem o mesmo hash. A resistência a construir colisões é uma propriedade exigida de funções criptográficas usadas nesses compromissos. **Hash** não é criptografia reversível: calcular a identidade de um documento não oculta seu conteúdo. Se o documento contém dados pessoais, publicar o hash também exige examinar se informações previsíveis permitem testar hipóteses sobre o conteúdo.

## Comece pela identidade de um registro

Uma função de hash criptográfica transforma uma sequência de bytes em um valor de tamanho fixo. O valor permite comparar identidades sob propriedades do algoritmo e do contrato de codificação. Uma pequena alteração no conteúdo normalmente produz outro valor. Porém, o procedimento precisa definir exatamente quais bytes entram. Se versões diferentes serializam o mesmo objeto de formas distintas, seus hashes podem divergir sem que o significado de domínio tenha mudado.

Esmyke retoma os dois arquivos do capítulo de armazenamento. No HRKL v6, a identidade canônica do registro é distinta do digest físico do arquivo. Isso permite comprimir e reorganizar bytes sem mudar a sequência lógica. Para conferir a aprovação, precisamos conhecer o **codec**, a regra de codificação canônica, e os campos incluídos na identidade. Calcular o hash do texto que a tela mostra não equivale, necessariamente, a conferir o registro inteiro. A tela pode estar mostrando só uma parte dele.

Kleber Giordani clica no anexo e encontra um endereço sem objeto. O hash do episódio preservou a referência, mas não trouxe o documento de volta. Se a referência contiver identidade de conteúdo, poderá ajudar a conferir o anexo quando ele for obtido. Disponibilidade exige sua própria política de preservação. Kleber Giordani compara a situação a guardar um recibo de entrega sem garantir onde ficou a caixa: o recibo é útil, mas não substitui o conteúdo perdido.

Um hash não identifica, sozinho, o autor humano. Ele também não impede alteração. Detecta divergência quando comparado a uma referência adequada. Para atribuição a uma chave, precisamos de assinatura e política de confiança. Para atribuição a uma pessoa ou autorização, precisamos de identidade, credenciais e contexto. A arquitetura deve preservar essas camadas sem fundi-las em uma única expressão de prova absoluta.

## Construa a árvore com regras explícitas

Uma árvore de Merkle começa com folhas derivadas das identidades de registros. Pares de folhas produzem nós internos. Pares de nós produzem níveis seguintes até uma raiz. A posição da folha e a ordem dos pares importam. Se protocolo e aprovação trocam de lugar, a raiz pode mudar. O contrato precisa definir a ordem e o tratamento de quantidades que não formam pares completos.

No módulo `v6/merkle.rs`, existem domínios distintos para folha, nó e raiz. A folha é derivada do hash canônico do registro com um prefixo de domínio. Um nó combina filho esquerdo e direito com outro prefixo. A raiz final incorpora a contagem de folhas. Essa disciplina evita ambiguidades entre papéis e comprimentos. Não deve ser substituída por um exemplo genérico que ignora tais regras e se apresenta como implementação do formato.

O esquema seguinte é didático e representa a estrutura, sem fornecer código de verificação HRKL.

```text
folha_protocolo = H(dominio_folha, hash_protocolo)
folha_retificacao = H(dominio_folha, hash_retificacao)
no = H(dominio_no, folha_protocolo, folha_retificacao)
raiz = H(dominio_raiz, contagem, acumulacao)
```

Fred motinha encontra uma implementação genérica que duplica a última folha quando o nível é ímpar. Parece uma substituição simples. Esmyke aponta o contrato do HRKL: ali o último nó é **promovido**, não duplicado, e a contagem participa da raiz final. Um verificador que faz outra escolha não confere a mesma árvore, mesmo usando BLAKE3. Algoritmo de hash igual não compensa regras de árvore diferentes. A diferença pequena no desenho vira uma diferença completa no resultado.

O acumulador trabalha com níveis pendentes e não precisa manter todas as folhas em memória para calcular a raiz. Essa propriedade facilita processamento sequencial. Entretanto, produzir e verificar provas envolve informações adicionais. O leitor não deve concluir que o cálculo incremental da raiz gera automaticamente qualquer pacote de evidências ou política de exportação desejada.

## Entenda o caminho de inclusão

Para verificar uma folha, precisamos dos nós irmãos que permitem reconstruir o caminho até a raiz. Também precisamos da posição e das regras de combinação. A cada nível, o verificador combina o valor atual com o irmão na direção correta. Depois aplica o fechamento da raiz conforme o contrato. O resultado deve corresponder à raiz de referência.

A figura usa quatro acontecimentos para mostrar o caminho da aprovação. Ela ilustra a estrutura conceitual e não pretende reproduzir todos os bytes de uma prova HRKL.

![A prova de inclusão da aprovação reúne os irmãos necessários para recalcular a raiz do conjunto preservado. {w=90%}](imagens/cap09-fluxo.png)

A prova evita que Gotardo precise carregar todo o segmento para conferir uma aprovação. Em árvores balanceadas, o caminho cresce aproximadamente com o logaritmo do número de folhas. Ainda assim, o pacote real inclui campos, versões e metadados. Fred motinha quer reservar um tamanho fixo para a exportação; Kleber Giordani pede primeiro o contrato. “Prova pequena” descreve uma relação de crescimento, não um número universal de bytes.

Gotardo confere a inclusão da aprovação e pergunta se o processo segue aprovado. Precisamos buscar outros atos. A prova não diz, sozinha, se houve revogação, se a aprovação era a última ou se a retificação foi considerada. Também não demonstra que a exportação reuniu tudo. A matemática respondeu ao pertencimento na raiz fornecida; o estado atual exige recorte e regra de interpretação.

## Preserve a raiz fora da fronteira que deseja questionar

Kleber Giordani coloca evento, prova e raiz dentro da mesma pasta controlada pelo mesmo operador. Se ele puder trocar os três, a comparação interna não detectará a substituição. Uma raiz anterior sob outro domínio de controle pode ajudar; uma assinatura pode vinculá-la a uma chave; um carimbo de tempo pode acrescentar informação sob sua própria cadeia de confiança. O mecanismo precisa corresponder à fronteira que queremos questionar. Guardar outra cópia na mesma fronteira não a torna independente por mudança de nome.

Uma assinatura exige verificar algoritmo, chave, cadeia aplicável e política. Uma chave válida para um uso não é automaticamente autorizada para publicar qualquer evidência. Uma assinatura preservada também precisa ser avaliada diante de comprometimento ou revogação conforme o procedimento adotado. O hash do conteúdo não resolve essas perguntas. O sistema deve oferecer dados suficientes para o verificador aplicar sua política.

O README do HeraclitusDB descreve capacidades de evidência e distingue posicionamento técnico de certificação institucional. A revisão não auditou integralmente os caminhos de assinatura e carimbo. Por isso, não atribuiremos a cada manifesto uma assinatura ou carimbo obrigatório, nem concluiriremos que qualquer exportação possui um estado jurídico específico. O texto permanece na fronteira de verificação de engenharia examinada.

Para `P-2026-001`, um pacote útil pode conter a aprovação, sua identidade, a prova, a raiz publicada e a indicação de onde essa raiz foi obtida. Se a análise também envolve a retificação, precisa conter a versão correspondente e sua relação com a aprovação. O pacote deve explicar qual pergunta pretende responder. Uma prova válida de um ato isolado pode ser insuficiente para a investigação completa.

## Verifique localmente com entradas bem definidas

Uma verificação independente começa por identificar versões. O verificador precisa reconhecer o codec canônico e as regras da árvore. Deve validar comprimentos e limites antes de processar dados. Deve conferir que a prova se refere à contagem e à posição esperadas. Depois recalcula identidades e compara com a raiz confiável. Um retorno positivo deve descrever exatamente quais verificações foram realizadas.

Fred motinha coloca conteúdo e identidade lado a lado no roteiro de verificação: o valor fornecido precisa ser conferido contra os bytes quando a pergunta inclui integridade do conteúdo. Sem essa ligação, poderíamos verificar a inclusão de um hash e mostrar ao leitor outro documento. Identidade canônica, folha e bytes apresentados precisam formar uma cadeia explícita. A interface deve ajudar o consumidor a conferir essa cadeia.

O pacote de Fred motinha contém um campo `verificado`. Kleber Giordani pergunta quem o verificou. O campo é uma declaração do produtor: o consumidor precisa executar as verificações ou confiar explicitamente numa assinatura e política que cubram essa declaração. Uma tela **offline**, sem conexão, que só repete a palavra recebida não fez verificação independente. O adjetivo precisa corresponder a uma operação, não apenas a um rótulo verde.

O laboratório posterior do livro usa uma árvore didática com SHA-256 para ensinar o raciocínio. Essa escolha não implementa HRKL, BLAKE3, domínio e serialização do projeto. A utilidade do laboratório está em observar a mudança de raiz e o caminho de prova. A edição precisa manter esse limite para que o exemplo não seja confundido com ferramenta de verificação de produção.

## Use resultados negativos com precisão

Se a verificação falha, pode haver conteúdo alterado, prova errada, raiz errada, codec incompatível ou erro do verificador. O resultado indica que a combinação de entradas não satisfaz o contrato. Ele não demonstra automaticamente um ataque. O relatório deve registrar o ponto de divergência e preservar as entradas para diagnóstico. Atribuir intenção exige outras evidências.

Velho Satanico apresenta três cartões: bytes alterados com CRC recalculado, hash divergente por corrupção acidental e prova de outra folha selecionada por engano. Os resultados não permitem distribuir automaticamente as etiquetas “hardware” e “fraude”. O mecanismo identifica uma relação matemática que falhou. A causa pede outras evidências. O relatório preserva entradas e ponto da divergência antes de tentar atribuir intenção.

Uma verificação positiva também precisa de precisão. Podemos afirmar que o conteúdo apresentado produz determinada identidade e que essa identidade está incluída na raiz de referência sob o contrato verificado. Não podemos afirmar, somente daí, que o documento é verdadeiro, a aprovação é legítima ou nenhum registro foi omitido. Resultados proporcionais à evidência permitem usar a prova sem promessas indevidas.

Kleber Giordani divide o parecer em verificações específicas: conteúdo conferido, inclusão conferida, referência autenticada sob determinada política, recorte histórico avaliado. Agora a equipe consegue ver o que foi feito e o que permanece aberto. Fred motinha perde um selo verde enorme e ganha um relatório em que alguém pode confiar por razões visíveis.

## Caso de falha com raiz substituída

No exercício de ameaça de Kleber Giordani, o operador altera a beneficiária da aprovação e produz conteúdo, prova e raiz novos. Entrega tudo a Kleber Giordani, que dispõe apenas daquele pacote. A consistência interna passa. A troca não é detectada porque falta a raiz publicada antes da alteração ou outra referência autenticada pertinente. A árvore funcionou; a fronteira de confiança foi insuficiente. Aumentar a árvore não a faz lembrar da raiz que ninguém preservou.

O tratamento é corrigir a fronteira de confiança. A raiz usada para comparação precisa vir de um procedimento que o adversário considerado não possa substituir silenciosamente. Isso pode envolver publicação externa, assinatura com controle separado ou cópia preservada. O mecanismo deve ser escolhido conforme o modelo de ameaça. Não basta aumentar o tamanho do hash ou acrescentar mais níveis à árvore.

Se a raiz anterior estiver disponível, a nova representação não corresponderá a ela. O relatório pode registrar a divergência. Ainda será necessário investigar quem alterou o conteúdo e por qual caminho. A matemática ajuda a detectar a diferença; os registros de acesso e operação ajudam a atribuir responsabilidade. A separação permite uma investigação mais sólida.

Há um segundo truque mais discreto: usar uma prova válida da aprovação e deixar a revogação posterior fora da apresentação. A inclusão continua verdadeira, mas a frase “permanece aprovado” pode ser falsa. Gotardo já conhece o engano da ficha atual; agora vê sua versão criptográfica. Precisamos do recorte histórico e da regra de vigência, além da prova do ato escolhido.

## Exercício de alcance de uma prova

Para o exercício, o pacote de `P-2026-001` contém aprovação, prova válida e raiz autenticada sob a política do exemplo. Retificação e atos posteriores ficaram fora. Fred motinha escreve duas frases: “A aprovação pertence ao conjunto publicado” e “O processo permanece aprovado atualmente”. Kleber Giordani pede que você revise as duas antes de liberar o relatório: qual pode ser sustentada, com quais condições, e qual informação ainda falta?

**Resposta comentada.** A primeira pode ser sustentada pela inclusão e pela referência, desde que conteúdo, codec e contexto tenham sido conferidos. A segunda exige informação sobre atos posteriores e regra de vigência. A prova isolada não demonstra ausência de revogação ou correção. O relatório deve limitar sua conclusão ao conjunto e recorte efetivamente verificados.

Uma extensão pergunta se o pacote prova que a autoridade analisou Pessoa B. Não, a menos que o registro e suas relações preservem a versão de entrada relevante e ela também seja examinada. A árvore demonstra pertencimento de representações. A explicação da decisão exige conteúdo e proveniência. O exercício ajuda a evitar que o mecanismo criptográfico receba perguntas para as quais não foi projetado.

Kleber Giordani devolveu a Fred motinha o envelope com hash e acrescentou uma pergunta no verso: “De onde veio a raiz confiável?”. O resumo continuava útil. Apenas deixara de posar como testemunha de todas as coisas. A matemática era forte o bastante para não precisar de uma promessa maior que seu contrato.

## Referências e limites

Consulta local em 1 de outubro de 2026 ao commit `e354a99c0651438981722600ddb5a0801a5c530d`. Domínios, promoção de folha ímpar, contagem e acumulador estão em [crates/heraclitus-log/src/v6/merkle.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/src/v6/merkle.rs). A separação de identidades aparece em [crates/heraclitus-log/src/v6/mod.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/src/v6/mod.rs).

O posicionamento institucional está no [README](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/README.md). Esta revisão não executou uma verificação HRKL nem mediu velocidade de BLAKE3. Não atribuímos tamanho fixo a provas nem garantia automática de autoria, intenção ou admissibilidade. As demonstrações são conceituais e preparam o leitor para examinar um verificador real com suas entradas e política de confiança.

---

# Escolha CPU e GPU com medidas reproduzíveis

Fred motinha chegou ao laboratório com uma fotografia de uma GPU e nenhuma medição. Velho Satanico perguntou onde `P-2026-001` perdia tempo. Fred apontou para um chamado escrito “está lento”; Esmyke pediu as etapas da consulta. Gotardo, impaciente com qualquer espetáculo que não encurtasse a espera na tela, ligou o cronômetro.

A busca podia gastar tempo em serialização, transferência, índice, filtro, rede ou montagem da resposta. Uma placa veloz não apaga a soma desses custos. Kleber Giordani acrescentou outra exigência: preservar o conjunto de dados, a qualidade dos resultados e as condições de comparação, para que “mais rápido” não significasse “respondeu outra coisa”.

O capítulo é um julgamento por medidas. CPU, SIMD e GPU são instrumentos, não credos. A equipe vai distinguir latência de vazão, média de cauda e ganho de microbenchmark de ganho percebido pela aplicação. Quando os números chegarem, Fred poderá comemorar uma otimização real. Até lá, a fotografia fica na parede como a GPU mais barata do projeto.

## A especialização de máquinas e a medida do trabalho

O problema de aceleração não começa no nome do dispositivo; começa na organização do trabalho. Um procedimento que percorre dados dependentes uns dos outros tem oportunidades diferentes de outro que aplica a mesma operação a milhões de valores independentes. A pergunta histórica de projeto de computadores reaparece aqui como uma escolha prática: como combinar processamento geral, execução paralela e movimentação de dados?

Kleber Giordani descreve a aprovação isolada: uma verificação depende da anterior, e várias leituras podem dominar o tempo. Esmyke descreve milhares de comparações entre vetores: pode haver bastante trabalho paralelo. São tarefas diferentes. A aceleração da busca não se transfere por associação à gravação, à confirmação ou à prova documental. A máquina só acelera o trabalho que efetivamente lhe entregamos.

## CPU, GPU, SIMD e benchmark

**CPU** significa unidade central de processamento e executa instruções de propósito geral. **GPU** significa unidade de processamento gráfico; também pode executar trabalhos computacionais organizados para paralelismo. **SIMD** significa uma instrução aplicada a múltiplos dados, técnica que permite tratar vários valores numa operação. Usar paralelismo exige observar dependências, tamanho do trabalho e custo de transportar dados.

Um _benchmark_, ou ensaio de desempenho, mede uma carga definida. **Latência** é o tempo observado para uma operação; **vazão** é a quantidade de trabalho concluída por unidade de tempo. Um **percentil** descreve uma posição na distribuição de medidas: o percentil 95 não é a média. Se uma consulta leva pouco tempo normalmente e muito tempo em alguns casos, a média pode esconder uma experiência importante. Por isso, a comparação precisa declarar distribuição, repetição, aquecimento e condições do ambiente.

## Localize o custo da consulta antes de otimizar

Uma busca vetorial começa com uma consulta representada como ponto. O índice navega por candidatos, calcula distâncias e retorna resultados. Filtros podem reduzir o conjunto permitido. A aplicação pode buscar documentos, aplicar reranqueamento e apresentar conteúdo ao agente. A latência total inclui esse percurso, não apenas o produto escalar entre dois vetores.

Kleber Giordani pergunta se a medida considera apenas documentos que o agente tem permissão para ler. Um índice pode encontrar vizinhos rapidamente e depois precisar examinar muitos candidatos para satisfazer o filtro. Medir só a distância matemática esconderia esse custo. A consulta real inclui o conjunto autorizado, a seleção e o acesso ao conteúdo. Permissão não pode desaparecer da carga para a demonstração terminar mais cedo.

Também precisamos separar criação do índice e consulta. Um algoritmo pode oferecer leitura rápida, mas construção cara. Uma reconstrução após falha pode competir com ingestão e consultas. Se o histórico permite refazer o índice, o tempo e os recursos desse trabalho continuam importantes. A arquitetura deve planejar disponibilidade durante reconstrução, não apenas velocidade de um índice já pronto.

Esmyke desenha uma linha de tempo por etapa e acompanha os recursos. Espera de armazenamento pede uma intervenção; CPU saturada pede outra; alocações frequentes sugerem rever memória; fila crescente exige examinar concorrência e demanda. Velho Satanico concorda em discutir drivers e acelerador depois dessa primeira leitura. A equipe ainda pode comprar a placa. Antes precisa descobrir qual problema deseja que ela resolva.

## Compreenda a troca entre recall e custo

O **HNSW**, _Hierarchical Navigable Small World_ — uma rede de mundo pequeno navegável e hierárquica —, é um método de busca aproximada que organiza um grafo em níveis. Pense em entrar por atalhos amplos e refinar o percurso perto dos candidatos. Em vez de comparar a consulta com todos os pontos, visitamos uma parte. Isso economiza trabalho e pode perder vizinhos que uma busca exata encontraria. Parâmetros mudam construção, memória, candidatos e qualidade. Não existe um botão de velocidade sem consequência só porque cabe num arquivo de configuração.

O código do índice contém parâmetros como número de conexões e esforço de construção. Também valida limites para valores restaurados. Os comentários explicam que certos valores podem apagar conectividade útil, produzir níveis inválidos ou causar alocações inadequadas. Essas verificações mostram que parâmetros são parte da correção operacional, não apenas botões de velocidade.

Esmyke traduz **_recall_** como cobertura dos vizinhos da referência recuperados pela consulta. Se pedimos dez e encontramos nove dos dez de uma busca exata sob a mesma métrica, o recall daquela consulta é nove décimos. Fred motinha ensaia “noventa por cento de decisões certas”; Kleber Giordani interrompe a conversão. A métrica mede recuperação, e sua média depende do conjunto de consultas. Não mede automaticamente a probabilidade de uma aprovação administrativa correta.

O cálculo seguinte é um exemplo didático de métrica, não uma medição do projeto.

```text
referencia = {a, b, c, d}
recuperados = {a, b, c, x}
recall_at_4 = 3 / 4
```

Empates, filtros e métrica precisam ser definidos. Se a referência usa distância euclidiana e o índice usa espaço produto, os resultados não são diretamente comparáveis. Se a busca exata inclui documentos proibidos que o índice filtra, a diferença pode refletir política, não erro de aproximação. Um benchmark deve comparar tarefas equivalentes e publicar esses detalhes.

## Examine organização de memória e reutilização

Uma parte do custo de consulta pode estar em marcar nós visitados. O código consultado descreve uma estrutura com marcas de época em um vetor, em vez de criar um conjunto hash para cada travessia. A verificação de visita passa a usar acesso indexado, e uma nova época evita limpar todo o vetor em cada consulta. O transbordamento da época recebe tratamento próprio.

Velho Satanico gosta dessa otimização porque consegue apontar o trabalho poupado: menos alocações e sondagens repetidas para marcar visitados. Ainda não oferece uma taxa universal de consultas por segundo. O efeito depende de corpus — o conjunto de dados —, parâmetros, arquitetura e demais etapas. Descrever um mecanismo ajuda a formular uma hipótese de ganho; medir essa hipótese é outro trabalho.

O código também mantém informações preparadas de pontos e consultas para a métrica de espaço produto. Reaproveitar valores derivados pode poupar cálculo. Esse reaproveitamento forma um **cache**, memória auxiliar que precisa continuar válida e ser reconstruída corretamente após ler o checkpoint, o marco salvo de progresso. Velho Satanico pede essa conferência antes de comemorar: um cache incorreto entrega resultado errado com maior eficiência.

A figura apresenta um percurso de otimização orientado por medida. A escolha de CPU ou GPU aparece depois da definição da tarefa e do diagnóstico.

![A medição da consulta identifica o custo dominante antes de escolher parâmetros, organização de memória ou aceleração. {w=90%}](imagens/cap10-fluxo.png)

A seta de retorno da figura é a preferida de Kleber Giordani: depois de mexer, medimos de novo a tarefa inteira. Um **kernel**, a rotina computacional executada no dispositivo, pode ficar mais rápido enquanto a transferência continua dominando. Um índice menor pode favorecer a memória rápida e custar mais na construção. Um lote maior pode aumentar vazão e piorar a espera individual. Cada melhora precisa responder ao requisito do serviço.

## Entenda o papel de vetorização na CPU

Instruções vetoriais processam múltiplos valores em uma operação. Compiladores podem aproveitar essas instruções sob condições de código, alvo e otimização. Um laço que parece vetorizável não demonstra que o binário gerado usa uma instrução específica em toda plataforma. Precisamos examinar compilação ou medir o comportamento. O texto do livro não deve prometer AVX ou NEON apenas por mostrar um laço Rust.

Fred motinha compara os últimos dígitos de dois resultados e pergunta se uma das máquinas errou. Esmyke explica que ordem de soma e arredondamento em ponto flutuante podem mudar entre execuções vetorizadas. Alinhamento, comprimento, organização dos dados e precisão influenciam as rotinas. Precisamos definir tolerâncias e tratar valores inválidos. Com geometria hiperbólica e esférica na métrica, o custo também pode ir além de um produto escalar.

Edição Rust 2021 também não equivale à versão do compilador. A edição define convenções e regras de linguagem para o projeto. O compilador possui versão e canal. Um workspace pode declarar edição 2021 e ainda usar funcionalidades ou dependências que estabeleçam outros requisitos. Para prometer compilação em Rust estável, precisamos conferir configuração e executar o escopo pertinente.

Nesta revisão, verificamos a declaração de edição no workspace, mas não executamos uma compilação completa. Por isso, descrevemos o que o arquivo declara sem transformar essa leitura em teste de portabilidade. O leitor pode usar a configuração e a documentação como ponto de partida para montar um ambiente e validar seu próprio escopo.

## Considere a GPU com seu custo completo

Uma GPU pode executar muitos cálculos em paralelo. Seu benefício depende de alimentar esse paralelismo. Consultas em lotes podem aproveitar melhor o dispositivo do que pequenas operações isoladas. Transferir dados entre memória principal e dispositivo tem custo. Manter o índice residente no dispositivo exige capacidade e sincronização. Atualizações frequentes podem alterar a vantagem observada.

Gotardo espera uma consulta interativa; Fred motinha quer processar um lote noturno inteiro. O lote pode alimentar bem o paralelismo da GPU, enquanto pequenas consultas isoladas podem sofrer com transferência e espera. Medimos os dois padrões quando ambos são relevantes. Um excelente resultado à noite não promete que a consulta de Gotardo ficará pronta mais cedo na manhã seguinte.

Kleber Giordani acrescenta à compra os itens que não saem na foto: drivers, bibliotecas, imagens de execução, compatibilidade e observabilidade. São custos de manutenção que podem valer a pena se o benefício medido justificar. CPU e GPU não precisam de torcida organizada. Precisam de carga, requisito e evidência suficientes para uma decisão que a equipe consiga operar depois.

O workspace do HeraclitusDB contém `heraclitus-gpu`, mas sua simples presença não comprova o caminho acelerado usado por uma consulta específica. Para descrever sua atuação, seria necessário examinar funcionalidades, integração e condições de seleção. Este capítulo não atribui ao módulo uma capacidade universal nem relata testes com dispositivo. A discussão estabelece critérios para uma avaliação posterior.

## Monte um benchmark que possa ser repetido

Um relatório começa por identificar commit, hardware, sistema operacional e versão de compilador. Depois descreve corpus, dimensão, métrica e distribuição de consultas. Publica parâmetros de construção e busca, filtros, aquecimento e concorrência. Informa se os dados foram gerados artificialmente ou vieram de uma aplicação. Registra comandos e resultados suficientes para uma repetição.

As métricas precisam de interpretação. Vazão é quantidade de operações por tempo sob determinada carga. Latência descreve o tempo de uma operação. Percentis mostram distribuição, enquanto média pode esconder caudas longas. Recall mede aproximação sob a referência escolhida. Memória e tempo de construção mostram custos que uma comparação somente de leitura pode ocultar.

Fred motinha prepara a comparação: CPU com leitura fria, GPU com tudo já em memória. Velho Satanico pede condições equivalentes. **Cache** é uma memória de reaproveitamento; aquecido significa que os dados úteis já estão lá. Também precisam coincidir filtros, recuperação de documentos e concorrência, ou as diferenças devem ficar explícitas. Uma carga de um cliente não representa automaticamente muitos clientes. O gráfico não pode resolver essas divergências escolhendo uma cor para cada máquina.

O repositório possui ensaios de desempenho do log e do índice, úteis como pontos de entrada para avaliação. Sua existência não demonstra, sozinha, valores de recall, consultas por segundo ou percentis de latência. Não executamos nem verificamos uma campanha correspondente nesta revisão. Para relatar números como resultados do projeto, precisamos dos comandos, ambiente, carga e saídas que os sustentem.

## Preserve identidade e contexto em todos os caminhos

CPU e GPU são caminhos de execução, não autoridades históricas diferentes. A decisão do agente deve continuar identificando entradas e resultado. Se um caminho usa outra métrica, precisão ou versão de representação, essa diferença precisa ser registrada quando relevante. Caso contrário, a equipe pode atribuir uma mudança de decisão apenas ao modelo quando ela resulta de alteração na busca.

Uma comparação de resultados pode usar os mesmos documentos e consultas. Se o caminho acelerado retorna vizinhos diferentes, devemos avaliar se a diferença está dentro da política de qualidade. Também devemos verificar filtros e controle de acesso. Um ganho de velocidade não justifica apresentar documentos que o caminho anterior excluía corretamente.

Esmyke reconstrói um índice e seus IDs internos mudam. Se a recomendação antiga guardou só a posição do vizinho, a equipe pode acabar abrindo outro objeto. Registramos identificadores estáveis de eventos ou documentos, preservando a ligação com o log. A posição interna pode ser útil dentro de uma geração; não deve receber, sem contrato, a responsabilidade de uma identidade histórica.

Esse cuidado conecta o capítulo aos fundamentos do livro. O índice é uma ferramenta para encontrar informações. A história preservada permite explicar quais informações participaram de uma ação. Melhorar a ferramenta não deve apagar a identidade das entradas antigas. A escolha de hardware precisa respeitar essa fronteira tanto quanto a escolha de algoritmo.

## Caso de falha em uma comparação desigual

No cenário de falha, Fred motinha mede CPU com autorização e recuperação dos documentos. Para GPU, mede só distâncias entre vetores já residentes no dispositivo. Publica a razão como ganho da consulta administrativa. Quando a equipe integra o caminho completo, transferência e recuperação dominam. O kernel realmente pode ser mais rápido; a conclusão sobre o serviço foi maior do que a medida. Kleber Giordani devolve o gráfico com uma anotação: compare o mesmo trabalho.

O erro está no escopo da medida. O resultado do kernel pode ser válido, mas não responde à pergunta sobre a aplicação. O tratamento é medir ambos os caminhos com tarefas equivalentes e manter resultados por etapa. Assim, podemos decidir se a aceleração de distância compensa seus custos no cenário real. Se não compensar, outras otimizações podem ser mais relevantes.

Outro caso usa vetores gerados aleatoriamente para concluir qualidade em documentos administrativos. A distribuição artificial pode facilitar navegação de modo diferente da distribuição real. O benchmark continua útil para determinadas verificações, mas a conclusão deve mencionar seu corpus. Qualidade para `P-2026-001` exige consultas e documentos representativos, além de avaliação de relevância e permissões.

Há ainda a vitória aparente de reduzir latência perdendo recall. Gotardo recebe a resposta depressa, mas faltam vizinhos relevantes da referência. Se o relatório mostra só tempo, a troca fica invisível. Apresentamos qualidade junto com desempenho e verificamos permissões. O objetivo é melhorar a tarefa, não dar a uma métrica uma festa que o restante do sistema terá de pagar.

## Exercício de seleção de investimento

Esmyke substitui a foto da GPU por uma conta de exercício: a consulta leva cem unidades de tempo, sessenta em documentos, vinte em filtros, quinze na navegação e cinco na distância. A GPU elimina quatro da distância e acrescenta seis de transferência. Fred motinha mantém o orçamento aberto. Antes de decidir, calcule o efeito total e diga qual etapa merece investigação depois. Essas unidades são didáticas, não um benchmark executado do HeraclitusDB.

**Resposta comentada.** Nesse exemplo, a alteração aumenta o tempo total em duas unidades. A aceleração local não melhora a consulta. A investigação deve examinar recuperação e filtros, que dominam o custo, e verificar se lotes ou residência de dados mudariam o cenário. Os valores são didáticos. Não descrevem uma medida do HeraclitusDB e não estabelecem que GPU será inadequada em outra carga.

Também seria necessário avaliar memória, concorrência e qualidade. Uma mudança que economiza tempo de documentos pode alterar disponibilidade de conteúdo ou introduzir cache desatualizado. Uma mudança de filtros pode comprometer autorização. O exercício reforça que desempenho deve ser tratado junto aos contratos de correção e história.

A fotografia da GPU permaneceu na parede do laboratório. Fred motinha acrescentou abaixo uma tabela de medições, desta vez com qualidade e percentis. Gotardo preferiu a segunda decoração: ela dizia quanto tempo precisaria esperar. O desempenho deixara de ser uma ideia e passara a ser um experimento.

## Referências e fronteira das conclusões

Consulta local em 1 de outubro de 2026 ao commit `e354a99c0651438981722600ddb5a0801a5c530d`. O índice, marcas de visita, parâmetros e caches estão em [crates/heraclitus-index-vector/src/lib.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-index-vector/src/lib.rs). A configuração do workspace e seus membros aparecem em [Cargo.toml](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/Cargo.toml).

O arquivo [crates/heraclitus-index-vector/benches/hnsw_search.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-index-vector/benches/hnsw_search.rs) existe como ponto de ensaio posterior. Não executamos compilação, benchmark, inspeção de assembly ou avaliação em GPU. Não reproduzimos números de desempenho como fatos. A presença de mecanismos no código sustenta a descrição estrutural; a adequação de hardware permanece uma questão a medir no ambiente escolhido.

---

# Consistência que pode ser explicada e verificada

Fred motinha colocou cinco canecas sobre a mesa e anunciou: quorum formado. Velho Satanico contou os votos possíveis e apontou para a cadeira vazia.

— Caneca não replica log.

A brincadeira terminou quando Gotardo mostrou duas unidades desconectadas. Uma registrara a intenção de retificar `P-2026-001`; outra prosseguira com uma aprovação. Esmyke escreveu “recebido”, “replicado”, “confirmado” e “projetado” em quatro linhas separadas. Kleber Giordani perguntou qual dessas palavras autorizava a interface a dizer “concluído”.

Em sistemas distribuídos, a distância entre ver uma solicitação e confirmar uma decisão pode ser a diferença entre consistência e promessa descumprida. Réplicas não negociam a verdade pelo volume das canecas; executam um protocolo com regras de maioria, liderança, persistência e falha. Raft oferece garantias específicas sob suas hipóteses. O capítulo examina também aquilo que uma integração concreta implementa — e aquilo que ainda precisa ser testado — antes de declarar vitória.

## Raft e a busca por um consenso compreensível

Diego Ongaro, pesquisador que desenvolveu seu trabalho de doutorado em Stanford, e John Ousterhout, professor e pesquisador de sistemas computacionais na mesma universidade, apresentaram Raft em 2014. Sua importância foi organizar a discussão de consenso em partes como eleição de líder, replicação do log e segurança, com atenção à compreensão do algoritmo. [Artigo — In Search of an Understandable Consensus Algorithm](https://raft.github.io/raft.pdf), acesso em 1 out. 2026.

Essa referência explica uma tradição técnica; não estabelece que o HeraclitusDB implemente Raft ou herde suas garantias. Quando o livro discute coordenação entre componentes, precisamos identificar o protocolo realmente usado. Copiar termos como líder e quorum sem implementar suas condições não transfere a segurança de um algoritmo para outro sistema.

## Consistência, réplica e quorum

Uma **réplica** conserva uma representação de dados em outro componente. **Consistência** descreve relações permitidas entre operações e respostas, e precisa de um modelo explícito. **Consistência eventual** admite divergência temporária e prevê convergência sob condições declaradas. **Linearizabilidade** exige que operações pareçam ocorrer em uma ordem única compatível com sua ordem observável em tempo real.

Um **quorum** é o conjunto de participantes cujo tamanho e composição permitem decidir segundo o protocolo. No Raft, importa alcançar a maioria apropriada; reunir máquinas numa lista não basta. Uma **máquina de estados replicada** aplica as operações acordadas para manter cópias de estado. Gotardo voltou às telas: — Então duas telas diferentes podem ser atraso, falha ou algo permitido? Podem. Precisamos do contrato e dos progressos observados para distinguir essas situações.

## Quando a rede separa as unidades

Esmyke desenhou cinco participantes e cortou a rede em grupos de três e dois. A maioria simples tem três. Sob as condições do protocolo, esse lado pode continuar confirmando entradas; os dois isolados não conseguem confirmar novas entradas sozinhos. — Nem com prioridade no chamado? — perguntou Fred motinha. Nem assim. O cliente pode observar redirecionamento, eleição, indisponibilidade ou *timeout*, o esgotamento do prazo de espera. A resposta concreta varia; anunciar uma confirmação inexistente viola o contrato.

Essa decisão troca disponibilidade de escrita por uma ordem comum durante a partição. Em outros problemas, aceitar operações independentes em diferentes regiões pode ser uma escolha legítima. Um contador aproximado de acessos e a aprovação de um benefício têm requisitos distintos. A arquitetura precisa partir desses requisitos; não devemos apresentar consistência eventual como defeito universal nem consenso como resposta universal.

Gotardo envia a retificação pela unidade que ficou na minoria e vê o pedido pendente. A maioria, nesse intervalo, registra a aprovação. Quando a rede retorna, Esmyke não pode encaixar a retificação antes da aprovação só para arrumar a história. Precisamos conservar a ordem efetivamente confirmada e realizar a revisão de domínio que couber. Consenso organiza registros. A validade do procedimento administrativo depende das regras do processo e de quem tem autoridade para decidir.

A figura apresenta essa separação entre conectividade e confirmação. As setas representam pedidos e respostas, não uma promessa de latência.

![Uma maioria pode confirmar entradas, enquanto a minoria precisa aguardar a recuperação da comunicação. {w=90%}](imagens/cap11-fluxo.png)

Na figura, acompanhe também a resposta de volta. Se ela se perder, a confirmação pode já ter ocorrido. — A tela ficou muda; o banco não assinou uma declaração de inocência — resume Velho Satanico. Um timeout informa que o cliente não recebeu a resposta no prazo. Para esclarecer o resultado sem duplicar efeitos, a repetição precisa conservar a identidade da operação: é a idempotência entrando na mesma conversa do consenso.

## O que o Raft coordena

Esmyke abre o *crate* `heraclitus-raft`, o pacote Rust que reúne essa parte do projeto. A integração usa OpenRaft e contém alternativas de armazenamento: `MemRaftLog` e `EpisodeStateMachine` aparecem em `consensus.rs`; `FileRaftLog`, em `durable.rs`. Kleber Giordani, responsável pela auditoria, pergunta qual alternativa estava configurada. A pergunta muda o alcance da demonstração: executar com dados em memória pode mostrar o protocolo, mas não comprova recuperação durável depois que o processo desaparece.

O líder coordena a proposta de entradas e sua replicação. Termos e identificadores de log ajudam a distinguir lideranças e posições. Uma entrada confirmada é aplicada à máquina de estados. Essa aplicação pode produzir o episódio no log da aplicação. O índice Raft e o LSN do episódio pertencem a camadas diferentes. Mesmo quando um fluxo permite correlacioná-los, o software não deve tratá-los como números intercambiáveis sem um contrato explícito.

Durabilidade acrescenta outra pergunta. Quais arquivos foram persistidos, com quais operações de sincronização e sob qual modelo de falha do armazenamento? A maioria do protocolo não substitui essa investigação. Há diferença entre tolerar a queda de um processo, perder uma máquina e perder simultaneamente os discos de várias réplicas. O livro não pode prometer sobrevivência a qualquer desastre apenas porque o nome Raft aparece no repositório.

O código de `EpisodeStateMachine` prevê persistência de metadados como posição aplicada e composição do grupo em um diretório próprio. Esses metadados devem acompanhar o conteúdo recuperado. Se uma reinicialização restaurar episódios e esquecer até onde foram aplicados, poderá repetir efeitos. Se restaurar a posição aplicada sem restaurar o conteúdo correspondente, poderá pular efeitos. A consistência depende do par, não apenas de um arquivo de dados reconhecível.

## Confirmar não é disponibilizar em toda projeção

Gotardo recebe a confirmação e atualiza o painel. Nada muda. Fred motinha já procura uma expressão dramática para o incidente, mas Esmyke pede os marcadores: posição confirmada, posição aplicada na máquina de estados e progresso da projeção que respondeu. A aprovação pode estar confirmada enquanto a tela ainda mostra em análise. Isso pode ser atraso da projeção; a discrepância, sozinha, não prova que o grupo confirmou duas histórias incompatíveis.

Uma leitura que precisa observar determinada escrita deve carregar esse requisito. A gramática de consulta oferece `REQUIRE LSN >=` como parte do contrato de consistência. Isso permite expressar uma precondição; não autoriza inventar um mecanismo de espera automática universal. O resultado pode ser recusado quando o backend ainda não atingiu a posição necessária. A aplicação precisa traduzir essa recusa para uma experiência compreensível, como informação ainda em atualização.

Antes de consultar os fatos do produtor Forge, podemos exigir uma posição mínima. O número é ilustrativo e precisa vir do fluxo de confirmação real, não de uma estimativa baseada no relógio.

```text
REQUIRE LSN >= 104
MATCH (f:OperationalFact)
WHERE f.producer = "heraclitus-forge"
RETURN f LIMIT 20
```

O exemplo usa a sintaxe encontrada em `gql.pest`. O rótulo e o atributo precisam existir na modelagem carregada. Aceitar a sintaxe não cria dados nem certifica que toda interface expõe a mesma funcionalidade. Essa distinção evita transformar um exemplo didático em garantia de implantação.

## Recuperação e composição do grupo

A réplica que volta da pane não recebe alta porque tornou a responder ao ping. Precisa recuperar estado compatível antes de servir leituras que dependem dele. O código contém construção e instalação de *snapshots*, fotografias do estado acompanhadas dos metadados necessários à continuidade. Kleber Giordani pede precisão: essa evidência não demonstra, por si, um protocolo de transferência de segmentos HRKL e manifestos. A fotografia precisa ser entendida pelo que efetivamente contém.

Também precisamos planejar mudanças de composição. Substituir uma réplica não consiste apenas em copiar arquivos e alterar um endereço. O consenso precisa conhecer quais participantes fazem parte do grupo. Uma configuração incorreta pode afetar disponibilidade e comprometer as premissas sobre maiorias. Essa operação merece procedimento próprio, com observação dos participantes atuais, inclusão controlada e recuperação verificada.

No processo sintético, a unidade desconectada não deve emitir uma aprovação apenas porque conserva uma cópia legível. Ler dados antigos e confirmar uma operação nova são permissões distintas. A organização pode permitir consultas históricas naquela unidade, desde que o corte e a desatualização sejam apresentados. A interface deve evitar expressões como estado atual quando não consegue sustentar essa interpretação.

## Exercício com solução comentada

Gotardo envia a retificação, recebe timeout e repete a solicitação. A segunda resposta informa que o pedido já havia sido aceito, mas o painel continua parado. — Agora temos um sucesso que parece erro e uma tela que parece ontem — diz Gotardo. Quais três observações permitem investigar o caso sem confundir perda da resposta com perda dos dados?

Esmyke começa pela identidade estável da solicitação: ela liga as tentativas à mesma intenção. Em seguida, procura o identificador ou posição devolvida pela confirmação; faltar a primeira resposta não demonstra ausência de *commit*, a confirmação da entrada pelo consenso. Por fim, verifica o progresso da projeção do painel. Com esses três elementos, podemos encontrar uma operação confirmada que a leitura ainda não alcançou, sem descartar a hipótese de falha em qualquer etapa.

Fred motinha sugere mandar outro pedido para ver se a tela acorda. Gotardo conhece esse expediente do balcão: duas capas não resolvem o mesmo processo. Reinserir com identidade nova cria outra solicitação e pode duplicar efeitos. Também seria precipitado declarar perda de dados por causa do painel atrasado. A investigação deve seguir os marcadores de cada camada e explicar a experiência de quem enviou o pedido, em vez de trocar a incerteza por uma certeza improvisada.

## Transformar o contrato em observação operacional

A primeira evidência útil para uma escrita é a resposta associada à identidade do pedido. Ela precisa permitir localizar o resultado sem depender de uma mensagem transitória do terminal. Durante uma investigação, a equipe deve reconstruir a sequência de tentativas, respostas e posições. Registrar apenas sucesso ou erro perde a ambiguidade dos timeouts. Também é inadequado registrar o payload completo quando ele contém dados sensíveis; a identidade técnica pode bastar para correlacionar o fluxo.

Na parede do plantão, cinco indicadores de processo estão verdes. Velho Satanico desenha uma linha entre dois grupos: — Cinco vivos também podem ser cinco incomunicáveis. Para avaliar o consenso, precisamos de liderança, composição, posição confirmada e posição aplicada, coletadas de modo compatível com a versão usada. A quantidade de processos ativos não demonstra maioria alcançável nem capacidade de persistir. O painel deve ajudar a localizar progresso, não apenas distribuir sinal verde.

O terceiro conjunto pertence às projeções. A distância entre o corte exigido e o progresso disponível explica certas recusas de leitura. Não devemos comparar automaticamente números de camadas diferentes. Um índice Raft não é necessariamente um LSN de episódio, e um contador de linhas de uma projeção também não é esse LSN. A correlação precisa ser estabelecida pelo software ou pelo procedimento de diagnóstico.

### A falha durante a resposta

Quando o sucesso se perde no caminho de volta, Gotardo quer uma instrução útil: aguardar, verificar ou repetir? A interface pode mostrar verificação em andamento e impedir uma solicitação independente enquanto esclarece a primeira. O cliente conserva a identidade e segue o contrato de consulta ou repetição. Esse cuidado visual não substitui a idempotência no servidor: outros clientes, reconexões e reinícios também podem reenviar o pedido.

No P-2026-001, a retificação precisa conservar o beneficiário solicitado e sua referência ao protocolo. Se a segunda tentativa enviar outro conteúdo com a mesma identidade, a aplicação deve tratar isso como conflito de uso da identidade, não como uma atualização silenciosa do pedido original. Uma chave idempotente tem significado precisamente porque identifica uma intenção estável. Reutilizá-la para intenções diferentes desfaz esse significado.

### A falha depois da eleição

Uma nova liderança não deve ser interpretada como reinício da história. Os mecanismos do protocolo organizam a continuidade conforme o estado persistido e as entradas conhecidas. O operador precisa conferir recuperação dos participantes e composição vigente, sem forçar a aceitação de entradas em uma minoria apenas para recuperar disponibilidade. Atalhos operacionais podem invalidar as premissas que sustentavam a confirmação comum.

A rede continua fora e Gotardo precisa atender alguém. Pode haver um procedimento para receber uma solicitação pendente, desde que o recibo diga exatamente isso. Escrever confirmado para aliviar a fila transfere a pane para a pessoa que confiará no recibo. — A palavra aceita tem de sobreviver até amanhã — observa Kleber Giordani. O protocolo de negócio deve distinguir recepção e confirmação canônica com a mesma clareza exigida do banco.

### A falha de armazenamento

Se uma réplica apresenta erro ao gravar, o diagnóstico precisa separar falha local de perda da capacidade de maioria. Um grupo pode continuar sob determinadas condições, mas a réplica defeituosa precisa de tratamento para retornar com estado coerente. Copiar um único arquivo de outra máquina sem os metadados correspondentes pode produzir uma recuperação enganosa. O procedimento deve respeitar os mecanismos de snapshot e persistência da implementação.

Na restauração, Velho Satanico encontra a pasta de dados e pergunta pelo restante da família: composição do grupo, metadados Raft e estado da máquina. Um backup precisa conservar esse contexto quando o objetivo é retomar consenso. Restaurar uma cópia para investigação isolada e fazê-la voltar ao grupo são tarefas diferentes. Antes de abrir rede para clientes, a equipe precisa declarar qual delas está executando e verificar o conjunto correspondente.

### Uma revisão de aceite

O aceite do sistema deve incluir expectativas observáveis. Quando a minoria não alcança maioria, nenhuma escrita deve ser anunciada como confirmada por ela. Quando a resposta se perde, uma repetição estável deve permitir esclarecer o resultado. Quando uma projeção fica atrás, a leitura que exige progresso maior deve expor essa condição. Esses casos são mais úteis do que uma afirmação genérica de consistência forte sem situação concreta.

Kleber Giordani encerra o aceite com perguntas que cabem num incidente real: a minoria anunciou alguma escrita sem confirmação? A repetição preservou a intenção? A leitura explicou que estava atrasada? Para P-2026-001, precisamos reconstruir a ordem da retificação e da aprovação, as tentativas e o corte consultado pelo agente. Fred motinha recolhe as canecas. O quorum da reunião pode ir embora; a evidência do experimento precisa ficar, com suas condições e seus limites.

Ao final, Fred motinha recolheu as canecas. Velho Satanico aceitou o café, mas não os votos. Para Gotardo, a diferença entre mensagem recebida e decisão confirmada havia deixado de ser um detalhe de infraestrutura: era a diferença entre informar um andamento e prometer um resultado.

## Fontes e limites da implementação

A análise deste capítulo usa `crates/heraclitus-raft/src/consensus.rs`, `crates/heraclitus-raft/src/durable.rs` e `crates/heraclitus-query/src/gql.pest`, na revisão `e354a99c0651438981722600ddb5a0801a5c530d`. A [máquina de estados e a integração Raft](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-raft/src/consensus.rs) mostram os mecanismos discutidos. A leitura do código não equivale a executar uma campanha de falhas. Latência, configuração efetivamente usada e capacidade de recuperação precisam de validação no ambiente escolhido.

---

# Consultar o passado com cortes temporais explícitos

Gotardo pousou dois documentos sobre a mesa. Esmyke abriu dois calendários. Fred motinha, que já esperava uma auditoria longa, perguntou qual deles mostrava “ontem”. Kleber Giordani respondeu sem sorrir:

— Ontem segundo o mundo ou ontem segundo o que o sistema sabia?

No cenário sintético de `P-2026-001`, uma retificação é registrada depois de uma aprovação, mas declara efeitos sobre uma data anterior. Uma consulta precisa escolher entre a validade afirmada pelo domínio e o momento em que a afirmação entrou no histórico. Confundir esses eixos permite que o sistema apresente como conhecido, no passado, um fato que só foi recebido depois.

O capítulo abre duas janelas sobre o rio: o tempo daquilo que se declara e o tempo do registro da declaração. O corte por LSN impõe ainda sua própria fronteira, que não é um relógio de parede. A pergunta correta não se resolve procurando a coluna mais parecida com uma data; resolve-se nomeando as dimensões temporais e a versão das regras de reconstrução.

## Bancos temporais e as duas perguntas sobre o passado

Richard T. Snodgrass é um pesquisador de ciência da computação conhecido por seu trabalho com bancos de dados temporais. Seu livro de 1999 sobre aplicações orientadas ao tempo sistematiza problemas em que dados possuem significado temporal além do instante em que foram gravados. Essa linha de pesquisa ajuda a formular duas perguntas distintas: quando uma informação valia no domínio e quando o sistema passou a conhecê-la? [Livro de Snodgrass — Developing Time-Oriented Database Applications in SQL](https://www.cs.arizona.edu/~rts/tdbbook.pdf), acesso em 1 out. 2026.

A retificação recebida depois de uma aprovação, mas declarada válida desde antes, torna a diferença concreta. Uma consulta sobre o conhecimento disponível na aprovação e outra sobre a validade retrospectiva podem retornar respostas diferentes sem contradição. Ambas precisam dizer qual eixo temporal utilizam.

## Tempo válido, tempo de registro e intervalo

Gotardo explica a diferença com o recibo na mão: a retificação pode dizer que vale desde o primeiro dia do mês, embora o escritório só a tenha recebido depois. **Tempo válido** descreve a aplicação da informação no domínio; **tempo de registro**, sua presença na história do sistema. **Bitemporalidade** combina esses dois eixos segundo convenções explícitas. Um **corte** limita as entradas consideradas. Posição no log, data de validade e horário externo cumprem papéis diferentes.

Esmyke desenha uma porta na posição `k`: o intervalo **semiaberto** `[0,k)` inclui zero e deixa `k` do lado de fora. — A própria aprovação entra na consulta? — pergunta Kleber Giordani. Precisamos decidir isso no contrato. A expressão até aquele momento parece clara na conversa e permite duas interpretações no cálculo. Incluir uma ponta e excluir a outra torna a fronteira visível antes de ela escolher, sozinha, o resultado do processo.

## O limite que deixa um evento de fora

No *backend*, o componente que atende a consulta, o limite é exclusivo: `AS OF LSN n` observa `lsn < n`. A retificação está em 104; portanto, o corte 104 ainda a deixa de fora. O corte 105 pode incluí-la se o evento existe e o caminho de consulta já consegue atendê-lo. Fred motinha estranha pagar uma posição a mais. — O 104 é a cerca, não o terreno inteiro — explica Esmyke.

LSN é o número de sequência que localiza o registro no log. Ele organiza o recebimento e não certifica a hora em que o fato ocorreu no mundo. Uma integração desconectada pode entregar hoje uma ocorrência de ontem e receber uma posição nova. Gotardo conhece o equivalente em papel: protocolo tardio não faz a data do documento mudar. Precisamos preservar ambos os significados, sem usar a ordem de chegada como calendário universal.

A gramática atual admite `AS OF LSN` e `AS OF TIMESTAMP`, além de `VALID AT` no comando `MATCH`. Também define uma ordem das cláusulas. O padrão de nó em `MATCH` não aceita o mapa de propriedades usado em alguns exemplos de Cypher completo. No subconjunto do projeto, o filtro deve aparecer em `WHERE`. Conhecer o nome de uma linguagem não autoriza importar toda a sintaxe de outra implementação.

Para selecionar o processo por um atributo, usaremos um padrão de nó simples e um filtro. O nome do atributo é parte da modelagem ilustrativa, enquanto a organização das cláusulas segue a gramática conferida.

```text
MATCH (p:Processo)
WHERE p.processo_id = "P-2026-001"
AS OF LSN 104
RETURN p
```

Essa consulta expressa um corte anterior à retificação situada em 104. Ela não significa automaticamente que o retorno é uma entidade consolidada com todos os campos do negócio. A representação de eventos e a projeção responsável por consolidá-los precisam ser conhecidas. É possível ter uma consulta sintaticamente válida com uma interpretação de domínio equivocada.

## Conhecimento e validade seguem eixos diferentes

Neste exemplo, Pessoa A e Pessoa B são rótulos fictícios, mantidos de forma consistente nos documentos e nos exercícios. O protocolo declara Pessoa A beneficiária desde o primeiro dia do mês. A retificação, recebida depois, afirma que Pessoa B era a beneficiária desde aquele mesmo dia. O conhecimento disponível na aprovação precisa continuar reproduzível. A validade revisada pode considerar a correção depois que ela entrou, conforme a regra de domínio, sem fingir que o escritório já a conhecia.

Esse desenho é chamado bitemporal porque combina tempo de transação, relacionado ao registro, e tempo de validade, relacionado ao domínio. Não existe vantagem em usar essa palavra sem apresentar a pergunta concreta que cada eixo responde. Para auditar uma decisão, o corte de conhecimento é essencial. Para calcular um direito referente a um período, a validade pode ser essencial. Algumas perguntas precisam de ambos.

A figura mostra que uma observação tardia aumenta o conhecimento sem voltar fisicamente no log. A seta da retificação aponta para a validade que ela declara, não para uma alteração dos bytes antigos.

![O registro da retificação ocorre depois da aprovação, embora sua validade declarada alcance um período anterior. {w=90%}](imagens/cap12-fluxo.png)

Siga primeiro a seta do log: protocolo, aprovação e chegada da retificação. Depois acompanhe o período que a retificação declara alcançar. Kleber Giordani passa uma régua sobre o desenho: — Esta seta fala do que recebemos; aquela, do período que o documento afirma cobrir. Os bytes antigos continuam onde estavam. Manter as direções separadas permite examinar a decisão original e sua revisão sem transformar conhecimento posterior em lembrança fabricada.

## Como uma consulta histórica encontra dados

O corte precisa chegar a cada caminho usado pela consulta. Uma busca por atributo, uma travessia do grafo e uma recuperação textual não podem ignorar o limite e usar o estado mais recente. Caso isso aconteça, o resultado mistura períodos. Ter um log imutável torna a reconstrução possível em princípio, mas a implementação dos índices e dos adaptadores determina como ela ocorre.

O arquivo `backend.rs` contém contratos de busca com `as_of`, resolução do limite e adaptadores para operações temporais. Comentários e correções no próprio código tratam explicitamente do erro de incluir o LSN da fronteira. Isso é uma evidência importante do contrato exclusivo. Não podemos generalizar essa evidência para concluir que qualquer índice responde imediatamente a qualquer passado com custo constante.

Velho Satanico abre a gaveta das alternativas: versões preservadas, intervalos, *checkpoints* — marcos de estado — ou *replay*, a reaplicação de um trecho do log. Cada estratégia troca espaço, custo de leitura e trabalho de atualização. Se a projeção não guardou as versões necessárias, pode ser preciso reaplicar eventos ou consultar outra superfície. Ter história imutável oferece matéria-prima; o caminho de consulta determina quanto trabalho custa responder à pergunta.

## O que precisa acompanhar uma resposta

Uma resposta de auditoria deve informar pelo menos o corte de conhecimento, a seleção temporal de validade quando houver e a identidade da projeção ou regra que consolidou o estado. Esses elementos permitem reproduzir a interpretação. Quando um dado foi decifrado ou um anexo externo foi consultado, a disponibilidade desses recursos também afeta a reprodução. O LSN sozinho não guarda uma versão de todo recurso externo utilizado.

O agente registra que avaliou o material disponível antes do limite 104. A retificação chega depois e exige nova avaliação. Fred motinha quer substituir o parecer antigo para deixar só a versão certa; Kleber Giordani pede os dois, com contexto. A nova decisão pode discordar da anterior sem afirmar que a primeira usou o documento corrigido. Preservar referências e cortes permite avaliar o que mudou nos dados e o que mudou na regra.

Também é necessário distinguir registro ausente de resultado vazio. Um corte em zero, conforme o contrato exclusivo, representa um estado sem eventos anteriores. Uma consulta em uma projeção incompleta pode retornar poucos itens por atraso. Uma consulta com filtro errado pode retornar nenhum item apesar de existirem fatos relevantes. A aplicação deve inspecionar essas condições antes de tratar ausência de resultado como ausência histórica.

## Uma comparação que não depende de slogans

Outros bancos podem manter versões, tabelas de auditoria, eventos ou recursos temporais. Não é correto afirmar que todo estado anterior desaparece em sistemas relacionais, documentais ou de grafos. A pergunta técnica é qual história foi conservada, sob qual modelo e com qual possibilidade de consulta. Backups para recuperação operacional e dados temporais para consultas são mecanismos relacionados, mas cumprem objetivos diferentes.

O diferencial arquitetural discutido aqui é organizar a história de registros como elemento central e oferecer operadores que carreguem o corte. Essa organização não elimina planejamento de retenção, migrações de esquema ou controle de acesso. Uma consulta histórica pode revelar dados que a tela atual já não mostra. A autorização precisa considerar o histórico acessível, não apenas a representação recente.

## Exercício com solução comentada

Kleber Giordani entrega a Esmyke duas fichas: uma pede o conhecimento imediatamente anterior à retificação; a outra, o conhecimento que já a inclui. A aprovação está em 102 e a retificação em 104. Quais limites usar? Fred motinha oferece a data impressa na retificação como atalho. Explique por que ela não basta para reproduzir a aprovação.

Esmyke anota 104 na primeira ficha: entram posições menores, a retificação fica fora. Na segunda, escolhe um limite maior que 104, como 105, condicionado à existência dos eventos e à prontidão do backend. A data impressa responde sobre validade declarada; não informa quando o sistema recebeu a observação. — O documento pode chegar atrasado sem ser obrigado a declarar que nasceu hoje — diz Gotardo. É precisamente essa diferença que o modelo temporal conserva.

Para completar a solução, registre a versão da regra de consolidação. Mesmo com o mesmo conjunto de eventos, uma nova regra pode interpretar conflitos de outro modo. A reprodução responsável fixa tanto os dados acessíveis quanto o procedimento usado. O exercício mostra que consulta temporal é uma ferramenta de explicação, não uma autorização para substituir silenciosamente decisões passadas.

## Uma linha do tempo para revisar decisões

Vamos acrescentar uma decisão do agente ao caso sintético. Ela ocorre depois da aprovação e antes de a retificação chegar ao log central. O agente consulta o corte disponível e recomenda manter a aprovação. Mais tarde, a retificação exige revisão. O resultado posterior não demonstra que a primeira execução ignorou um documento disponível; demonstra que o conjunto de conhecimento mudou. A auditoria precisa avaliar o contexto de cada execução.

Para tornar essa avaliação possível, podemos registrar a pergunta, o corte, os identificadores dos documentos recuperados e a versão da regra. Quando houver geração de linguagem natural, também é útil conservar o resultado produzido e as referências realmente utilizadas, conforme a política de retenção. Reexecutar um modelo depois pode produzir outro texto mesmo com entradas parecidas. Consulta temporal e reprodução de geração são problemas relacionados, mas diferentes.

### Fronteiras adjacentes

Esmyke coloca lado a lado os cortes 104 e 105. O primeiro exclui a retificação; o segundo pode incluí-la. Essa comparação ajuda a localizar a mudança associada ao registro. Se muitos campos sem relação também mudaram, Kleber Giordani investiga regra diferente ou fonte externa mutável. A comparação é uma ferramenta de investigação, não prova automática de causalidade. Velho Satanico evita anunciar descoberta antes de verificar quem mais entrou na sala.

O mesmo raciocínio vale para grafos. Uma aresta criada depois do corte não deve aparecer como vínculo conhecido antes dele. Uma aresta encerrada exige interpretação de sua validade e de quando o encerramento foi registrado. Consultar apenas a topologia atual e remover visualmente um nó não reproduz necessariamente o passado. A consulta precisa usar um caminho temporal efetivo.

### Validade declarada e autoridade

Gotardo recebe uma retificação que declara validade retroativa, mas foi solicitada por alguém sem a permissão necessária. Preencher um intervalo não concede autoridade a quem escreveu. O sistema pode registrar a tentativa sem substituir o beneficiário aprovado. A regra determina como aquela afirmação participa da consolidação, e a auditoria precisa conservar a justificativa. A data responde quando se pretende valer; não responde quem podia determinar a mudança.

Conflitos de validade precisam de política. Duas afirmações podem cobrir o mesmo intervalo e indicar beneficiários diferentes. Escolher simplesmente a de maior timestamp da fonte pode ser inadequado, sobretudo com relógios desajustados. Uma política pode usar autoridade, relação explícita de substituição e revisão humana. Qualquer escolha deve preservar a existência das afirmações e a justificativa da consolidação.

### Disponibilidade do histórico

Ao buscar um anexo antigo, Esmyke encontra metadados, mas não encontra conteúdo legível: talvez a retenção o tenha eliminado ou as chaves tenham sido destruídas. Kleber Giordani separa histórico conhecido, conteúdo indisponível e ausência original. Preencher a lacuna com o valor atual tornaria a resposta mais completa na aparência e fictícia na substância. A consulta temporal só consegue usar o material que a política e a operação conservaram.

Também é necessário considerar mudanças de esquema. Um atributo antigo pode ter outro nome ou outra unidade. Uma projeção temporal pode precisar de adaptadores de versões para interpretar eventos históricos. Se uma migração converte centavos em unidade monetária, o código deve identificar a versão que produziu o valor. Sem isso, a mesma sequência de bytes pode adquirir significados diferentes conforme o software atual.

### Relógios e consultas por timestamp

*Timestamp* significa uma marca de tempo. Antes de usá-la como corte, Gotardo pergunta: horário de quem? O da fonte, o do recebimento e um marcador lógico podem diferir. Esmyke precisa conhecer a resolução definida pelo backend, inclusive observações fora de ordem ou marcas compartilhadas. Converter uma data em LSN por palpite esconde exatamente a ambiguidade que queríamos resolver. O calendário ajuda a navegar; o contrato determina a visibilidade.

Para auditorias sensíveis à ordem de conhecimento, um corte de LSN explicitamente registrado costuma ser mais direto que tentar adivinhar a posição a partir de uma data textual. A data continua útil para navegação e explicação humana. O procedimento pode conservar ambos, desde que a pessoa leitora saiba qual deles governa a visibilidade da consulta e qual apenas contextualiza a ocorrência.

### Uma resposta que informa seu alcance

Uma resposta responsável pode dizer que consultou os registros anteriores ao limite 104 e que não incluiu a retificação registrada em 104. Essa formulação é mais precisa que afirmar estado às quatorze horas sem esclarecer o relógio e o corte. Quando também usa validade, deve informar o instante selecionado e a regra de consolidação. A apresentação não precisa expor todos os detalhes internos, mas deve conservar o contexto para investigação.

Kleber Giordani arquiva a decisão original e a posterior, com suas referências. Gotardo consegue explicar a Pessoa A e Pessoa B, dentro do exemplo fictício, em que momento a equipe soube da correção e como a revisão a considerou. Os dois calendários finalmente fazem sentido. Nenhum deles absolve uma regra errada ou decide sozinho o domínio; juntos, permitem examinar conhecimento, validade e procedimento sem apagar a história.

Gotardo guardou os dois calendários. O primeiro explicava quando algo pretendia valer; o segundo, quando o sistema ficou sabendo disso. Kleber Giordani não escolheu um “ontem” favorito. Exigiu que cada resposta declarasse qual ontem estava sendo consultado.

## Fontes e limites da implementação

A [gramática de consultas](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-query/src/gql.pest) e `crates/heraclitus-query/src/backend.rs` sustentam a sintaxe e a fronteira exclusiva discutidas. A revisão consultada é `e354a99c0651438981722600ddb5a0801a5c530d`. Não foi executado um ensaio temporal neste trabalho editorial. Campos de negócio e posições do processo são ilustrativos e precisam ser adaptados à modelagem da aplicação.

---

# Projeções que podem ser reconstruídas com segurança

A pasta de Gotardo continha a retificação; o painel de Fred motinha ainda mostrava uma situação anterior. Kleber Giordani suspeitou de corrupção. Velho Satanico pediu que ninguém decretasse o fim do banco antes de consultar o índice de progresso.

Esmyke mostrou o log de `P-2026-001` e a posição até a qual a projeção havia trabalhado. Havia diferença entre “o evento foi admitido” e “esta tela já incorporou o evento”. Gotardo, que precisava atender alguém e não explicar arquitetura, perguntou quanto tempo a defasagem poderia durar e como a interface a indicaria.

Uma visão materializada acelera perguntas repetidas, mas vive sob um contrato de atualização. Seu conteúdo depende do corte, da versão do redutor e das fontes auxiliares. O capítulo explica como reconstruir, trocar e observar projeções sem fingir sincronia instantânea. Se o rio segue correndo, o painel deve dizer de qual margem observou a água — e até onde conseguiu vê-la.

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

Gotardo envia a retificação e espera vê-la. Sua expectativa é concreta, mesmo quando a arquitetura é assíncrona. O sistema pode aguardar a projeção, consultar uma superfície que já observe a confirmação ou informar que o painel ainda está em atualização. Cada saída depende do contrato. *Memtable* é uma estrutura de dados em memória e pode participar de caminhos específicos; combinar memtable e índices não deve ser atribuído como método universal a `ViewCoordinator` sem evidência.

No repositório consultado, a gramática prevê um requisito mínimo de LSN. Seu efeito depende do backend responsável. Isso ajuda a impedir uma resposta apresentada como atual quando o requisito não foi alcançado. Não implica que toda projeção será sincronizada instantaneamente. Uma interface bem desenhada mostra a retificação aceita e informa que o painel consolidado ainda será atualizado, caso o contrato permita essa separação.

Quando duas projeções precisam compor uma resposta, o corte compartilhado merece atenção. O grafo pode ter aplicado a aprovação e o índice textual ainda não. O sistema deve escolher uma posição que ambos consigam sustentar ou recusar a leitura que exige mais. Usar o maior marcador entre eles produz uma falsa impressão de atualização completa. O menor progresso relevante é uma referência conservadora para determinadas operações coordenadas.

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

O painel deixou de parecer desonesto quando passou a declarar até onde havia avançado. Kleber Giordani ainda podia cobrar uma defasagem menor; Gotardo podia atender com a informação sobre seu corte. A transparência não eliminou o atraso. Eliminou a pretensão de que atraso e inexistência fossem a mesma coisa.

## Fontes e limites da implementação

O [ciclo de vida das views](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-views/src/lib.rs) sustenta a discussão sobre `View`, `ViewRegistry`, recuperação e marcadores. A revisão consultada é `e354a99c0651438981722600ddb5a0801a5c530d`. Os procedimentos de promoção e as regras administrativas são desenho didático. O roteiro de reconstrução é pseudocódigo, sem correspondência afirmada com um comando operacional existente. Não foi executada reconstrução nesta revisão.

---

# Recuperação multimodal sem confundir relevância com verdade

Gotardo pediu a retificação de `P-2026-001`. A busca textual não encontrou a expressão exata; uma busca vetorial ofereceu documentos semanticamente próximos; o grafo apontou relações explícitas. Fred motinha quis somar tudo e chamar o primeiro resultado de verdade. Kleber Giordani cobriu a tela com uma folha.

— Antes de ordenar, quem pode ver cada documento? E depois de ordenar, quem garante que ele é a evidência certa?

Esmyke explicou que palavras, embeddings e arestas respondem a critérios diferentes. A fusão pode melhorar a recuperação, mas não transforma semelhança em autoria, autorização ou correção factual. Velho Satanico lembrou que até um índice excelente pode envelhecer enquanto a história recebe novos eventos.

O capítulo percorre BM25, busca aproximada, grafos e combinação de rankings como ferramentas para encontrar candidatos. Depois vem o trabalho menos fotogênico: medir qualidade, respeitar cortes temporais e não expor resultados proibidos nos próprios títulos. A memória pode oferecer pistas. A prova ainda precisa ser construída.

## A busca combina tradições de recuperação diferentes

Stephen Robertson e Hugo Zaragoza são pesquisadores de recuperação de informação e autores de uma exposição importante do modelo probabilístico de relevância e da família BM25. Esse trabalho ajuda a entender pontuações textuais como escolhas de modelagem, não como certificados de verdade. [Robertson e Zaragoza — The Probabilistic Relevance Framework](https://doi.org/10.1561/1500000019), acesso em 1 out. 2026.

Yury Malkov e Dmitry Yashunin são os autores do artigo que apresentou HNSW em 2016, uma estrutura para busca aproximada de vizinhos organizada em camadas de grafos. Sua contribuição trata da navegação eficiente até candidatos próximos. [Artigo de HNSW](https://arxiv.org/abs/1603.09320), acesso em 1 out. 2026. As duas linhas respondem a necessidades complementares: procurar palavras e procurar proximidade em representações numéricas.

## BM25, ANN, HNSW e fusão de resultados

**BM25** é uma família de pontuação textual que considera, entre outros fatores, frequência dos termos e comprimento dos documentos. **ANN**, de *Approximate Nearest Neighbor*, procura vizinhos próximos com aproximação para reduzir trabalho. **HNSW**, de *Hierarchical Navigable Small World*, organiza essa procura num grafo em camadas. Gotardo guarda a consequência: aproximado pode devolver candidatos diferentes da busca exata. A sigla longa não elimina essa escolha de qualidade e custo.

**RRF**, *Reciprocal Rank Fusion*, significa fusão pela posição recíproca. Ela combina listas a partir da classificação dos candidatos, mesmo quando as pontuações originais usam escalas diferentes. A **reclassificação**, também chamada *reranking*, aplica outro critério ao conjunto recuperado. Kleber Giordani separa dois trabalhos em seu caderno: localizar o documento e conferir versão, origem e uso na decisão. A fusão resolve parte do primeiro; a evidência e a regra continuam necessárias ao segundo.

## O que cada canal consegue enxergar

Gotardo busca beneficiário retificado. O índice textual pode encontrar um documento com essas palavras usando frequência, raridade dos termos no conjunto e tamanho do texto. O resultado depende também de tokenização — a divisão do texto em unidades de busca — e do *corpus*, o conjunto indexado. Fred motinha comemora uma palavra muito rara. Velho Satanico confere: era um erro de digitação. Raridade ajuda a distinguir textos; não garante que distinguimos o texto certo.

A busca vetorial usa uma representação produzida por um modelo. Documentos semanticamente próximos podem ocupar posições próximas no espaço vetorial. HNSW é uma estrutura para busca aproximada de vizinhos. A aproximação troca custo e qualidade de recuperação; não oferece garantia de encontrar todos os documentos relevantes. O modelo e sua versão importam, pois duas versões podem produzir vetores incompatíveis ou rankings diferentes.

Kleber Giordani procura uma relação explícita com o protocolo de P-2026-001. A aresta pode levar à retificação mesmo que ela não repita as palavras da pergunta. Também pode levar ao processo errado se foi modelada incorretamente. Precisamos conhecer a origem do vínculo e distinguir relação declarada de hipótese inferida. Uma linha no desenho oferece um caminho de investigação; a verificação do documento associado continua sendo responsabilidade de quem o utiliza.

O crate `heraclitus-retrieval` descreve uma etapa de recuperação com ANN, BM25 e ativação, seguida de fusão e reranqueamento. Não devemos chamar indiscriminadamente todo canal de ativação de grafo temporal. O nome e o contrato de cada entrada determinam como a lista foi obtida. A camada de consulta também contém operações híbridas próprias, cujo comportamento precisa ser verificado no backend.

## Fundir posições de ranking

Fred motinha tenta somar uma pontuação textual a uma distância vetorial. Esmyke pergunta se ele também soma quilômetros a notas de restaurante. Os dois números existem, mas suas escalas não têm o mesmo significado. A RRF trabalha com posições de classificação. No código consultado, `RRF_K` vale 60, e a primeira posição contribui com `1/(60+1)`. Essa convenção permite combinar listas sem fingir que as pontuações originais já eram comparáveis.

A contribuição de um candidato é a soma das contribuições nos canais em que aparece. Se ele ocupa a segunda posição no texto e a terceira no vetor, recebe `1/62 + 1/63`. Um candidato que aparece apenas na primeira posição do vetor recebe `1/61`. Nesse exemplo, o primeiro supera o segundo. Essa conta ilustra acordo entre canais, mas não sustenta a promessa de que qualquer documento em duas listas sempre superará qualquer documento em uma lista sob toda configuração.

Fred motinha sugere repetir o candidato favorito na lista para reforçar sua posição. Kleber Giordani oferece imprimir a mesma ata dez vezes e pergunta se isso criaria dez decisões. Dentro de um canal, a identidade deve contar uma vez. `rrf_fuse` trata duplicatas e utiliza desempate determinístico. Além de evitar esse reforço artificial, o desempate estável ajuda a reproduzir a ordem quando as pontuações são iguais, sem depender de detalhes da iteração.

A figura apresenta os candidatos antes e depois da fusão. O resultado continua sendo uma lista a verificar, e não uma conclusão administrativa.

![Texto, vetores e relações oferecem candidatos que a fusão ordena antes da verificação de evidência. {w=90%}](imagens/cap14-fluxo.png)

No desenho, Kleber Giordani não pula a etapa de verificação: identidade de P-2026-001, autoridade do documento, presença no corte e permissão de leitura. O motor pode colocar a retificação no alto da lista; o alto da lista não muda a natureza do documento. Uma minuta muito pertinente continua sendo minuta. Manter recuperação e decisão distinguíveis permite localizar se o erro veio da seleção das pistas ou da interpretação administrativa.

## Recuperar no corte correto

Esmyke tenta reproduzir uma decisão anterior à retificação. Se usar os candidatos de hoje e retirar apenas a retificação da resposta final, o ranking antigo pode continuar perdido: o documento futuro já pode ter deslocado outros candidatos. Os canais precisam respeitar o mesmo corte ou oferecer um contrato que exponha a diferença. A história preservada ajuda a delimitar o universo; não autoriza misturar o conhecimento antigo com a seleção atual.

O código de `heraclitus-query` carrega `as_of` para operações de recuperação e define `FUSE` na gramática. Isso mostra um caminho para consulta híbrida temporal, mas não elimina a necessidade de conferir o comportamento de cada backend. A posição aplicada dos índices também importa. Um índice que ainda não recebeu determinado evento não o encontrará apenas porque o corte permitiria sua inclusão.

Para observar a combinação declarada pela gramática, podemos usar um vetor pequeno apenas como ilustração de sintaxe. Ele não é um embedding de produção e precisa ser substituído por uma representação compatível com o índice real.

```text
FUSE("retificação do beneficiário", [0.1, 0.2], "P-2026-001", 5)
AS OF LSN 105
```

A consulta exige uma identidade de âncora válida e dimensão vetorial compatível. Não foi executada neste trabalho. Um exemplo que usa números arbitrários deve tornar esse limite explícito, pois a pessoa leitora não pode inferir que dois componentes bastam para um modelo real.

## Qualidade e custo precisam ser observados

Gotardo monta três perguntas: uma literal, outra com palavras diferentes e uma que exige seguir a ligação com o protocolo. Kleber Giordani acrescenta um documento semelhante de outro processo como caso negativo. Agora temos como investigar precisão, cobertura e confusão de identidade. Fred motinha preferia demonstrar só a pergunta que funcionava. A avaliação ganha utilidade quando inclui o vizinho convincente que a busca precisa encontrar como candidato e a aplicação precisa reconhecer como inadequado.

Há custos por canal. Vetores ocupam espaço, índices precisam de atualização e buscas aproximadas têm parâmetros que alteram o esforço. Texto exige preparação e pode se beneficiar de termos exatos. Grafo pode expandir muitos caminhos. Um limite de resultados finais não necessariamente limita todo trabalho anterior. A aplicação precisa controlar volume de candidatos, profundidade e orçamento conforme o caminho usado.

O reranqueamento pode acrescentar sinais de recência, ligação causal ou confiança, conforme a implementação. Esses sinais também são regras e devem ser versionados quando influenciam uma decisão reproduzível. Um documento antigo e pouco popular pode ser a evidência necessária. A pontuação ajuda a ordenar inspeção; não deve dispensar requisitos obrigatórios de domínio.

## Exercício com solução comentada

Fred motinha chega com duas listas: o documento A está em segundo no texto e terceiro no vetor; B aparece só em primeiro no vetor. Usando 60, calcule as contribuições RRF. Depois responda à pergunta de Kleber Giordani: qual parte dessa conta informa que alguém tinha autoridade para aprovar P-2026-001?

A recebe aproximadamente 0,0320, pela soma de `1/62` e `1/63`; B recebe aproximadamente 0,0164, por `1/61`. A fica antes nesse exemplo. A resposta à pergunta de Kleber Giordani é nenhuma: a conta mede acordo entre listas, sem certificar autenticidade, autorização ou suficiência jurídica. Um documento falso bem descrito pode agradar a vários canais. Velho Satanico recomenda conferir o documento antes de convidar o ranking para assinar a decisão.

A solução completa exige verificar que A pertence a P-2026-001, estava disponível no corte usado e sustenta a questão específica. Se A for uma minuta sem aprovação, sua relevância textual não transforma a minuta em decisão válida. Esse exercício é útil justamente porque separa uma conta reproduzível de uma conclusão que precisa de evidência e regra de domínio.

## Construir uma avaliação que encontre erros úteis

Uma coleção de perguntas para P-2026-001 pode incluir o número do processo, o nome fictício do beneficiário, uma paráfrase de retificação e uma pergunta sobre a relação entre aprovação e protocolo. Cada pergunta enfatiza um canal diferente. O conjunto também deve incluir um processo P-2026-002 com texto semelhante. Esse vizinho negativo verifica se a recuperação confunde assunto e identidade.

O resultado esperado precisa ser anotado com justificativa. Não basta dizer que determinado documento parece bom. Devemos registrar qual trecho responde à pergunta, por qual relação pertence ao processo e se estava disponível no corte. Essa anotação permite avaliar o mecanismo de busca sem depender da impressão de quem inspeciona a lista naquele dia.

### Cobertura antes da fusão

Gotardo pergunta por uma retificação que não apareceu em canal algum. A fusão não consegue ressuscitar um candidato ausente de todas as listas. A profundidade de coleta afeta cobertura: cinco resultados finais podem exigir mais candidatos intermediários. Aumentar essa quantidade traz trabalho e possível ruído. Antes de alterar a RRF, Esmyke verifica texto preparado, vetor gerado, ligação de identidade e corte temporal para localizar onde o documento ficou pelo caminho.

Uma ausência pode decorrer de preparação do texto, vetor não gerado, identidade não ligada ao grafo ou corte temporal. Esses diagnósticos exigem observar cada canal. Ajustar a constante de RRF não resolve um documento que nunca foi indexado. A análise deve localizar a etapa em que o candidato desapareceu antes de alterar a etapa que apenas organiza posições.

### Correspondência exata e semântica

No caderno de Gotardo, P-2026-001 e P-2026-002 são processos diferentes, mesmo que os números se pareçam. Vetores aproximam representações; a identidade exigida pela pergunta precisa de correspondência exata. A aplicação deve manter esse requisito e usar semântica para procurar conteúdo pertinente dentro do universo autorizado. Fred motinha pode procurar palavras mais flexíveis; o sistema não deve ampliar silenciosamente a busca para outro processo por achar os dois vizinhos simpáticos.

Também há termos cuja presença exige interpretação. Uma mensagem que contém aprovação pode dizer aprovação recusada. Um canal textual pode classificá-la como relevante, corretamente, mas a regra de decisão deve ler o desfecho. O ranking ordena documentos pertinentes ao assunto; não escolhe automaticamente qual documento confirma a hipótese desejada. Essa distinção reduz respostas tendenciosas de agentes que procuram apenas apoio à primeira conclusão.

### Mudanças no modelo de vetores

Ao trocar o modelo, precisamos considerar reindexação e compatibilidade. Dimensão igual não garante espaço semântico igual. Misturar embeddings de versões diferentes em um índice pode produzir distâncias sem interpretação consistente. A versão do modelo deve acompanhar o ciclo de produção dos vetores, e uma migração deve identificar quais documentos ainda usam a representação anterior.

Para uma decisão histórica, a busca atual pode não reproduzir o ranking antigo mesmo se o corte de eventos for igual. A versão do modelo, os parâmetros do índice e a lógica de reranqueamento também influenciam. Quando a reprodução exata do conjunto usado importa, é prudente conservar os identificadores recuperados na execução original, além de dados suficientes para investigar o mecanismo de busca.

### Autorização e vazamento por ranking

Kleber Giordani, responsável pela segurança, cobre o texto de um resultado e deixa seu título visível. Kleber Giordani ainda consegue deduzir que existe uma retificação restrita. Ocultar o corpo só na tela final pode ser insuficiente. A autorização precisa atuar no caminho apropriado, inclusive ao combinar fontes e tenants, os contextos isolados de clientes ou organizações. Logs de consulta também precisam evitar trechos sensíveis. A precisão da busca não concede permissão para revelar o candidato.

Um teste negativo pode consultar P-2026-001 com um principal sem acesso ao documento de retificação. O contrato deve impedir que a resposta revele indevidamente aquele material. A precisão da busca não justifica ampliar permissões. Essa preocupação é concreta porque motores híbridos frequentemente combinam fontes, e cada uma pode ter regras de acesso próprias.

### Explicar o resultado ao agente

O agente recebe a lista e Fred motinha pergunta se o score basta. *Score* é uma pontuação; não é uma explicação do conteúdo. Esmyke fornece identidades, trechos e referências, além das limitações da execução. Se o canal vetorial falhou e só o texto respondeu, isso precisa ficar claro. O agente deve conseguir avaliar o material que realmente recebeu, e a equipe deve conseguir separar erro de recuperação de erro na resposta produzida.

A avaliação final compara tanto rankings quanto respostas produzidas com os documentos. Podemos ter uma recuperação adequada e uma geração que interpreta a retificação de modo errado. Podemos ter uma recuperação incompleta e um agente que reconhece a insuficiência. Separar essas camadas permite corrigir o componente responsável e evitar a promessa de recuperação perfeita que nenhum conjunto pequeno de exemplos sustenta.

Fred motinha encontrou a retificação correta depois de combinar pistas. Kleber Giordani pediu a versão, a autorização e a origem. A busca ajudara a formular o caminho; não havia encerrado a investigação. Uma boa lanterna ilumina a prova, mas não a inventa.

## Fontes e limites da implementação

A [implementação da fusão e do reranqueamento](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-retrieval/src/lib.rs), junto de `crates/heraclitus-query/src/gql.pest` e `backend.rs`, foi consultada na revisão `e354a99c0651438981722600ddb5a0801a5c530d`. Não foram medidos qualidade, tempo de resposta ou consumo de memória. A existência dos índices no repositório não oferece, por si só, uma configuração ótima para todos os conjuntos de dados.

---

# Análises sobre o histórico com orçamento de recursos

Kleber Giordani perguntou quantos processos haviam sido retificados depois da aprovação. Fred motinha abriu a tela de consulta individual e começou a contar. Gotardo ofereceu uma calculadora. Velho Satanico perguntou quantos leitores simultâneos o servidor suportaria se todo relatório nascesse daquela mesma tela.

Esmyke transformou a pergunta em um percurso analítico: percorrer muitos eventos, selecionar colunas, agregar valores, registrar o corte e devolver um resultado que pudesse ser reproduzido. A história de `P-2026-001` continuava útil, mas agora fazia parte de uma população de eventos sintéticos. O contrato de consulta transacional não era automaticamente o melhor contrato de análise.

O capítulo distingue trabalho operacional de trabalho analítico sem anunciar uma guerra entre eles. Layout colunar, lotes, formatos como Parquet e caminhos de execução com menos cópias podem reduzir custos em cenários específicos. Mas uma otimização que perde a posição do histórico ou monopoliza a memória do serviço cobra a conta depois. A pergunta deixa de ser “quantos por segundo?” e passa a incluir “com que recursos, com qual corte e sob qual concorrência?”.

## Da linha operacional à análise por colunas

Gotardo consulta um processo inteiro. Kleber Giordani quer apenas as datas de aprovação de milhares deles. Esmyke compara pastas completas com uma lista de todas as datas: os dois arranjos respondem a percursos diferentes. Esse é o motivo da organização por colunas em muitas análises. Ela pode evitar carregar a pasta toda quando só uma propriedade interessa, mas formar a lista e mantê-la disponível também custa trabalho e memória.

Apache Arrow oferece um formato colunar em memória e contratos de intercâmbio, incluindo IPC. Sua importância nesta discussão está na representação compartilhada entre componentes, não numa promessa universal de eliminação de cópias. [Especificação do formato Arrow](https://arrow.apache.org/docs/format/Columnar.html), acesso em 1 out. 2026.

## OLTP, OLAP, batch e IPC

**OLTP**, _Online Transaction Processing_, refere-se ao processamento transacional de operações do negócio. **OLAP**, _Online Analytical Processing_, refere-se a consultas analíticas sobre conjuntos de dados. Um **layout colunar** agrupa valores de uma mesma coluna, favorecendo certos percursos analíticos. Um _batch_, ou lote, reúne várias entradas para processamento. A vantagem depende das operações e do custo de formar o lote.

**IPC** significa comunicação entre processos; no contexto Arrow, também nomeia formatos de intercâmbio que seguem sua especificação. **Parquet** é um formato colunar voltado a arquivos. Arrow em memória e Parquet em arquivos não são sinônimos. **Zero-copy**, ou ausência de uma cópia específica, precisa identificar qual fronteira foi evitada. Serializar, comprimir, converter tipos ou atravessar a rede pode exigir trabalho adicional mesmo quando uma etapa reutiliza buffers.

## O caminho implementado para o SQL

Esmyke abre o pacote Rust `heraclitus-analytics`, que utiliza DataFusion e Apache Arrow. Em `LogAnalytics`, os episódios do log são materializados num `RecordBatch`, um lote de registros colunares, e registrados como tabela `events` numa `SessionContext`, o contexto da sessão. Velho Satanico aponta a etapa de preparação: o caminho observado acumula dados em memória. A presença de SQL não demonstra varredura direta de todos os segmentos selados sem materialização.

O formato colunar agrupa valores de uma mesma coluna. Isso favorece operações que percorrem muitos valores semelhantes, como filtros e agregações, e reduz parte do trabalho de interpretar objetos linha a linha. A vantagem depende do plano, dos dados e das operações. Ela não elimina custo de conversão, alocação, leitura de conteúdo variável nem transferência de resultados.

Fred motinha escreve uma consulta com `event_type` porque o nome lhe parece adequado. Esmyke o leva ao esquema real: `lsn`, `id`, `agent_id`, `session_id`, `ts_hlc`, `kind`, `content`, `attrs_json`, `valid_from` e `valid_to`. `tenant_id` e expressões JSON de outras linguagens também precisam ser conferidos antes do uso. Nomes plausíveis não criam colunas nem funções. Começaremos pelo que a tabela oferece e explicaremos a ligação com a modelagem do processo.

Uma agregação simples pode contar registros por tipo. O trecho usa colunas reais da tabela conferida, sem afirmar que os nomes de tipos representam diretamente as etapas do nosso processo.

```sql
SELECT kind, COUNT(*) AS total
FROM events
GROUP BY kind
ORDER BY total DESC
```

A consulta devolve um total por `kind`. Kleber Giordani quer saber quais eventos entraram e até qual corte. Um snapshot anterior à retificação não a inclui, e um tipo pode agrupar registros de processos diferentes. Para responder à pergunta administrativa, precisamos extrair a identidade de cada processo e associar as etapas conforme a regra. O resultado SQL pode estar correto e ainda responder uma pergunta diferente daquela feita no início da reunião.

## O orçamento não pode ficar implícito

Esmyke localiza `from_log_capped`, que recebe limites de linhas e bytes aproximados. A leitura ocorre em janelas, mas as colunas se acumulam para a sessão. — Carregar o caminhão em caixas pequenas não faz o caminhão ficar menor — comenta Velho Satanico. O próprio código registra essa diferença: janelar a leitura não bastava para limitar o pico de memória. Os limites procuram interromper o trabalho quando o orçamento é excedido.

Os padrões encontrados são cinco milhões de linhas e 512 MiB aproximados. Eles são valores de implementação, não uma recomendação universal de capacidade. Conteúdos de tamanho variável, estruturas auxiliares e concorrência podem alterar o consumo real. Uma aplicação precisa ajustar admissão e concorrência ao ambiente, observar uso e tratar a recusa por orçamento como condição operacional previsível.

Fred motinha acrescenta um filtro ao SQL esperando aliviar a carga anterior. Esmyke separa os estágios: selecionar o corte, carregar, planejar e executar. `as_of` limita a materialização a `lsn < n`; um filtro executado depois da criação da sessão pode reduzir trabalho posterior sem evitar as linhas já carregadas. Para reduzir a materialização, o limite precisa atuar antes ou durante essa etapa. O lugar da economia importa tanto quanto seu tamanho.

A figura apresenta esses estágios para evitar que o SQL pareça uma operação sem preparação.

![A sessão analítica materializa um corte do log com limites antes de planejar e executar o SQL. {w=90%}](imagens/cap15-fluxo.png)

A figura coloca o orçamento antes da execução porque a recusa pode acontecer ali. Gotardo precisa entender a resposta: reduzir escopo, escolher outro caminho ou preparar uma análise apropriada. Repetir a mesma solicitação sem mudar as condições pode apenas reproduzir a recusa. Fred motinha tenta de novo com mais convicção. A memória disponível não acompanha o entusiasmo; precisamos ajustar o trabalho e informar como isso afeta a pergunta respondida.

## Separar lógica analítica e cadeia de custódia

Exportar dados não rompe obrigatoriamente a cadeia de custódia. O problema é perder a referência ao original, alterar conteúdo sem registrar a transformação ou abandonar as evidências de integridade. Uma exportação pode preservar identificadores, cortes, hashes e versão do esquema. Também pode ser uma representação deliberadamente minimizada, desde que isso esteja documentado e a interpretação não confunda a cópia com o original completo.

Fred motinha sugere resolver o problema com um *lakehouse*. Kleber Giordani pede a tradução antes do orçamento: é uma combinação de práticas de arquivos analíticos e gestão de tabelas. Parquet é formato de arquivo; Iceberg e Delta são protocolos de tabelas com outros papéis. Precisamos verificar dependências e caminhos usados. A menção em `SPEC-new` pode indicar intenção; `STATUS.md` adverte sobre essa diferença. Uma proposta promissora ainda precisa chegar ao código e à operação.

Para o caso sintético, uma exportação de auditoria deveria informar que o corte inclui o protocolo e a aprovação, mas antecede a retificação, quando esse for seu propósito. Outra exportação pode incluir a retificação e responder uma pergunta posterior. Registrar o corte evita que dois relatórios legítimos, produzidos em momentos distintos, pareçam contraditórios por falta de contexto.

## O alcance do Arrow Flight

O nome Flight faz Fred motinha perguntar se já pode conectar qualquer cliente padrão e decolar. Esmyke abre `flight.rs`: `IpcFlightService` oferece um plano de dados com fluxos Arrow IPC e tickets como `events` e `events?as_of=N`, com lotes de episódios. O cabeçalho distingue esse caminho do serviço gRPC completo `arrow.flight.protocol.FlightService`, apresentado como passo posterior. Bytes no formato esperado são uma parte da interoperabilidade; o serviço completo envolve contratos adicionais.

Essa fronteira importa para quem deseja conectar um cliente. Um cliente que espera o serviço gRPC padrão não pode presumir compatibilidade apenas porque os bytes transportados são Arrow IPC. Transporte, descoberta, autenticação, tickets e semântica de erros precisam corresponder. A documentação deve indicar o caminho realmente exposto e os requisitos de acesso.

IPC também não significa ausência total de serialização ou cópia em qualquer percurso. Ele oferece um formato colunar padronizado com possibilidades de leitura eficiente. O comportamento concreto depende do cliente, do transporte e das conversões realizadas. Devemos explicar a vantagem sem transformar um mecanismo em promessa absoluta.

## Exercício com solução comentada

A sessão de análise excede o limite de memória antes de produzir o total de eventos de aprovação. Fred motinha propõe `LIMIT 10`, satisfeito com a redução de ambição. Velho Satanico aponta para o estágio em que ocorreu a falha. Explique por que limitar a saída pode não resolver a materialização e descreva uma alternativa coerente com o caminho implementado.

A mesa já está cheia de pastas quando Fred motinha promete entregar só dez números. `LIMIT` atua no plano da consulta e não desfaz o carregamento necessário para criar a tabela. Se a recusa aconteceu antes, podemos escolher corte menor, ajustar limites com responsabilidade ou usar outra superfície apropriada ao volume. Kleber Giordani exige registrar a consequência: diminuir o corte também diminui o conhecimento analisado. A alternativa precisa respeitar recursos e continuar respondendo uma pergunta declarada.

Depois, precisamos indicar no relatório qual período ou posição foi analisado. O resultado parcial não deve ser anunciado como total de todo o histórico. No P-2026-001, retirar a retificação do corte pode mudar a classificação do processo. A solução protege recursos e preserva a honestidade da resposta, em vez de esconder uma restrição técnica em uma estatística aparentemente completa.

## Do número agregado à pergunta administrativa

Kleber Giordani troca o título provisório total de eventos por processos com retificação posterior à aprovação. Agora precisamos de uma unidade de análise e da regra que relaciona as etapas. Duas aprovações podem revisar a mesma decisão; dois protocolos podem identificar processos distintos. A identidade deve ser extraída segundo a modelagem. A contagem física de linhas continua útil, mas não decide sozinha qual unidade administrativa estamos contando.

O P-2026-001 fornece uma sequência conhecida para validar a regra. Antes de aplicar a análise a um conjunto grande, podemos conferir que esse processo recebe a classificação esperada e que um processo sem retificação não recebe. Também é útil incluir uma retificação anterior à aprovação. Uma condição que procura apenas coexistência de eventos não distingue ordem e pode responder outra pergunta.

### Materialização e filtros

O caminho atual cria a tabela `events` antes de executar o SQL. Isso significa que filtros no SQL precisam ser avaliados com cuidado quando o objetivo é limitar custo de carregamento. Eles podem reduzir o trabalho posterior, mas não necessariamente a quantidade de dados materializados. O limite `as_of` atua na escolha do corte, e os budgets controlam o material residente aproximado.

Essa restrição pode motivar uma evolução de arquitetura, como uma superfície que faça pushdown de filtros para a leitura. Contudo, uma proposta não deve ser descrita como comportamento existente. O capítulo ensina a identificar a fronteira atual e formular uma necessidade concreta. Assim, quem desenvolve consegue avaliar a mudança com critérios, em vez de procurar uma otimização que já foi prometida pelo texto e não aparece no código.

### Concorrência de análises

Esmyke autoriza uma sessão dentro do orçamento e Fred motinha abre várias, todas igualmente obedientes. Velho Satanico observa que a memória é compartilhada, mesmo quando cada solicitante tem boas intenções. Um limite individual não cria limite global. O serviço precisa controlar quantas análises aceita ao mesmo tempo e como fila ou recusa funcionam. Uma consulta interna de diagnóstico e uma interface pública podem exigir políticas diferentes para o mesmo componente.

Uma consulta longa também pode manter dados residentes por mais tempo. Cancelamento e timeout merecem investigação no percurso efetivo. Não devemos presumir que encerrar a conexão remove imediatamente todo trabalho. A operação precisa observar se os recursos foram liberados e se outros pedidos continuam atendidos. Esses aspectos participam do uso responsável da superfície analítica.

### Exportação reproduzível

Gotardo recebe dois arquivos com totais diferentes e pergunta qual está errado. Antes dessa conclusão, Kleber Giordani compara cortes, esquema, regra e data de produção. Uma exportação deve conservar esse contexto e declarar campos omitidos ou transformados. Preservar a consulta e o conjunto de entrada delimitado permite repetir o cálculo; material sensível precisa permanecer em área protegida. A proveniência do número evita que duas respostas legítimas pareçam contraditórias por falta de legenda.

O relatório de P-2026-001 pode identificar a sequência que levou à classificação de retificação posterior. Essa evidência torna a estatística verificável em uma amostra. Não é necessário incluir nomes reais no arquivo de apresentação. Identificadores sintéticos ou pseudonimizados podem permitir conferência técnica, desde que a aplicação preserve a possibilidade autorizada de correlação quando necessária.

### Leitura eficiente não é conteúdo disponível

Arrow organiza colunas, mas não garante que todo campo possa ser decifrado ou interpretado. Um conteúdo protegido pode exigir um principal autorizado e chaves disponíveis. Uma sessão analítica construída sem esse contexto pode ter outra superfície de leitura. A documentação deve indicar o que entra nas colunas, evitando anunciar um relatório como completo quando parte do conteúdo não está disponível.

Campos JSON serializados em `attrs_json` também exigem atenção ao processamento. A expressão de extração deve ser compatível com o motor e com o tipo presente. Copiar um operador de PostgreSQL para DataFusion sem conferir suporte pode produzir erro ou interpretação diferente. Começar por colunas simples ajuda a confirmar o percurso antes de aumentar a complexidade do relatório.

### Uma implantação que conhece seu alcance

O uso de notebooks e ferramentas externas precisa de autenticação e transporte apropriados à superfície exposta. Bytes Arrow IPC e um serviço gRPC Flight completo são contratos diferentes. O operador deve testar a interoperabilidade do cliente escolhido, incluindo comportamento de tickets inválidos, cortes e erros. A documentação de conexão precisa apontar para a interface realmente implantada.

No relatório, Kleber Giordani registra quais eventos entraram, até qual corte, com quais regras e limites. Se faltou conteúdo ou houve recusa por orçamento, isso participa da interpretação. Fred motinha enfim apresenta o total com sua unidade e seu alcance, e Gotardo consegue conferir a classificação de P-2026-001. O número ganhou utilidade porque conseguimos explicar de onde veio, o que mede e em quais condições pode ser reproduzido.

A contagem por dedos terminou quando Esmyke entregou uma consulta mensurável. Gotardo recebeu o número e também o corte temporal. Kleber Giordani recebeu os critérios para reproduzi-lo. Velho Satanico recebeu algo que raramente aparece num slide: um orçamento explícito de recursos.

## Fontes e limites da implementação

O [materializador analítico](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-analytics/src/lib.rs) e `crates/heraclitus-analytics/src/flight.rs` foram lidos na revisão `e354a99c0651438981722600ddb5a0801a5c530d`. Não foram executados benchmarks nesta revisão. A descrição trata mecanismos e limites observáveis no código, sem afirmar isolamento absoluto de recursos entre análise e gravação.

---

# Hume e a execução de expressões sobre colunas

Fred motinha chegou com uma solução embrulhada numa sigla: JIT. Esmyke perguntou qual expressão precisava ficar mais rápida. Ele mostrou um cronômetro que começara antes do café. Velho Satanico quis uma medida que pudesse repetir sem depender do tamanho da xícara.

Na análise de muitos processos semelhantes a `P-2026-001`, expressões sobre colunas podem custar caro quando interpretadas linha por linha. Compilar ou especializar caminhos de execução é uma possibilidade, não uma garantia de ganho. Gotardo perguntou se o resultado mudaria; Kleber Giordani pediu testes para tipos, valores nulos, falhas e fronteiras de memória. A velocidade que altera o significado da pergunta não é otimização.

David Hume entra como inspiração para desconfiar de inferências apressadas; o motor de expressões precisa, por sua vez, de contratos exatos. Da árvore sintática ao código executável, o capítulo acompanha as transformações e seus riscos. Uma máquina pode produzir a resposta em menos tempo. Ainda cabe à engenharia provar que produziu a mesma resposta.

## Hume como referência intelectual e nome de componente

David Hume, apresentado no capítulo sobre dependências, foi o filósofo escocês do século XVIII que investigou experiência, inferência e causalidade. Aqui o nome também identifica um componente de software. A ligação entre os dois pode servir como interpretação didática sobre transformar observações em resultados, mas não atribui ao filósofo uma teoria de compiladores nem comprova a origem oficial do nome do motor. [Referência histórica de Hume](https://plato.stanford.edu/entries/hume/), acesso em 1 out. 2026.

Graydon Hoare é um programador responsável pelo projeto e pela implementação inicial de Rust, linguagem desenvolvida depois com participação de uma comunidade. Sua importância para o leitor é ter contribuído para uma linguagem que combina controle de recursos com verificações de segurança de memória. Isso não significa que qualquer programa Rust esteja livre de falhas lógicas. [Registro de contribuição no projeto Rust](https://rust-lang.org/governance/people/graydon/), acesso em 1 out. 2026.

## AST, IR, JIT e ABI

Esmyke traduz a família de siglas antes de desenhar o filtro. **AST**, *Abstract Syntax Tree*, é a árvore de sintaxe abstrata: representa a estrutura da expressão. **IR**, *Intermediate Representation*, é uma forma intermediária entre análise e execução. **JIT**, *Just-In-Time*, compila durante a execução do sistema. **ABI**, *Application Binary Interface*, define a conversa em nível binário, incluindo passagem de argumentos e representação dos valores. Fred motinha já tem quatro siglas; agora precisa saber quem faz cada trabalho.

Comparar o campo de beneficiário com o rótulo fictício Pessoa B é uma operação cujo significado uma AST pode representar. Esse exemplo conceitual não afirma suporte a texto na IR numérica descrita adiante. Uma IR organiza operações; um caminho JIT pode gerar código executável para o conjunto suportado. Kleber Giordani pede o campo da versão histórica adequada. Nenhum compilador escolhe isso sozinho: o planejamento precisa fornecer entradas, tipos e recortes corretos.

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

O cronômetro finalmente começou e terminou no lugar certo. Fred motinha ganhou velocidade onde havia um gargalo real; Kleber Giordani ganhou testes que protegiam o significado da resposta. Esmyke lembrou que a melhor otimização é aquela cuja equivalência pode ser demonstrada, não anunciada.

## Fontes e limites da implementação

A [IR e seu verificador](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/hume-ir/src/lib.rs), `crates/hume-ir/src/jit.rs`, `passes.rs` e `crates/hume-kernel/src/lib.rs` foram consultados na revisão `e354a99c0651438981722600ddb5a0801a5c530d`. O módulo JIT sustenta a descrição do filtro opcional; sua presença não demonstra adoção universal pelo servidor. Não foram compiladas features nem executados experimentos; integração e desempenho permanecem questões a verificar no ambiente.

---

# Da observação na borda ao fato recebido pelo servidor

Gotardo recebeu uma confirmação na aplicação local, mas o servidor central não conhecia a retificação. Fred motinha examinou o cabo de rede, como se uma conversa firme pudesse persuadi-lo. Esmyke abriu o arquivo de origem: a observação existia; faltava fazê-la atravessar a fronteira.

Velho Satanico listou falhas possíveis: conexão interrompida, arquivo rotacionado, processo reiniciado, entrega repetida. Kleber Giordani acrescentou outra: a fonte podia ser legítima, mas a mensagem ainda precisava ser interpretada e autorizada. O Forge entra em `P-2026-001` como caminho entre o que foi observado na borda e o que o núcleo admitirá como fato registrado.

Na margem de um rio, receber uma garrafa não significa conhecer quem a lançou nem concordar com seu conteúdo. O capítulo traduz essa imagem em envelopes, identidades, posições, confirmações e deduplicação. A ingestão precisa evitar perdas silenciosas e duplicações de efeito, sem prometer uma entrega mágica em redes que falham.

## A fronteira entre observar e registrar

Gotardo anota um atendimento no caderno enquanto o sistema está fora. A anotação existe, mas sua entrada no protocolo central ainda não ocorreu. A ingestão enfrenta a mesma separação: a origem declara, o transporte leva a declaração e o receptor verifica o contrato de admissão. Um sensor ou agente distante pode observar com conexão intermitente e outro relógio. A história precisa conservar essas etapas, em vez de comprimi-las numa palavra como enviado.

Essa dificuldade motiva separar tempo da observação, tempo do recebimento e identidade da mensagem. Se o mesmo aviso chega duas vezes porque a conexão caiu, a história não deve concluir automaticamente que o acontecimento ocorreu duas vezes. A confirmação recebida pela origem também precisa dizer qual etapa foi concluída.

## Edge, envelope, UUID e idempotência

_Edge_, ou borda, designa componentes próximos da fonte de dados ou do ambiente de execução, conforme a arquitetura. Um **envelope** reúne conteúdo e metadados necessários ao transporte e à interpretação. **UUID**, _Universally Unique Identifier_, designa uma família de identificadores cujo objetivo é permitir identificação sem um contador central para todos os participantes; suas propriedades dependem da versão e da geração adotadas.

**Idempotência** permite repetir uma operação com a mesma identidade e condições definidas sem acrescentar outro efeito de negócio. Gotardo sabe que duas vias do mesmo pedido não são dois pedidos; também sabe que duas solicitações iguais podem ser atos distintos. Comparar apenas o texto não distingue essas situações. Precisamos examinar identidade da ocorrência e identidade da tentativa de entrega. A rede pode repetir a viagem sem que o domínio deva repetir o acontecimento.

## Uma linha não chega pronta ao domínio

Esmyke encontra nome de usuário, operação e horário na linha. Isso não basta, por si, para identificar o titular nem comprovar autorização. O *parser*, o analisador do formato, reconhece a estrutura; a regra do conector atribui significado aos campos. Kleber Giordani pede também casos negativos e desconhecidos. Se a aplicação mudou a mensagem, reconhecer metade do padrão pode produzir uma interpretação convincente e errada. A linha precisa passar por mais do que uma semelhança de palavras.

No processo sintético, uma linha informa alteração do beneficiário. Ela pode representar uma tentativa, uma solicitação aceita ou uma alteração efetivamente concluída. O conector deve preservar essa diferença quando a fonte a oferece. Transformar qualquer ocorrência da palavra alteração em retificação concluída cria um fato mais forte do que a observação permite. Um formato canônico não corrige automaticamente uma interpretação exagerada.

No caminho descrito, o Forge exige `tenant`, `datasource` e `sensor`. Esmyke traduz: contexto isolado, fonte lógica e coletor. O arquivo pode mudar de nome na rotação sem que a fonte lógica tenha mudado. Gotardo compara com trocar a caixa do protocolo sem trocar o setor responsável. Inventar um desses identificadores para preencher a configuração pode misturar contextos ou romper a explicação da origem. Precisamos de nomes estáveis com significado definido.

## A história de borda

Kleber Giordani examina HDB2 e HFB2, formatos locais do Forge que conservam fatos e metadados de integridade. CRC-32C é uma soma de verificação útil para detectar determinadas corrupções físicas. Hashes e assinaturas têm outros propósitos criptográficos. Fred motinha quer chamar tudo de selo. Kleber Giordani pede que o relatório diga qual pergunta cada mecanismo responde: detectar dano nos bytes e verificar uma assinatura com chave confiável são evidências diferentes.

Também precisamos delimitar o que a evidência cobre. Se alguém altera o arquivo de origem antes de o coletor observá-lo, a proteção do registro de borda não recupera por si só o texto anterior. Ela protege a representação que foi capturada e autenticada conforme o contrato. A integridade da fonte exige controles adicionais, como permissões, monitoração e coleta suficientemente próxima da emissão.

A figura mostra a observação, a persistência local e a confirmação central como etapas distintas. Uma seta representa transmissão, e não equivalência entre os formatos.

![O fato passa por interpretação e persistência de borda antes de receber confirmação do servidor central. {w=90%}](imagens/cap17-fluxo.png)

Na figura, Gotardo acompanha a seta de volta: qual evento central corresponde àquele fato enviado? A ponte precisa conservar uma resposta estável. Sem essa associação, reenviar pode parecer nova ocorrência, e um painel vazio vira suspeita genérica sobre a plataforma. A confirmação liga as etapas do percurso; não é só uma luz verde. Ela permite perguntar se o problema está no transporte, na admissão ou numa projeção que ainda não avançou.

## O contrato da ponte

`INTEGRATION_CONTRACT.md`, consultado localmente em `D:/DEV/Heraclitus-Forge`, descreve versões de envelope, fato e API. A igualdade esperada entre versões faz parte da validação. O documento também descreve exportação de uma fotografia privada do arquivo de borda e dos sidecars, verificação de integridade e emissão de JSONL em ordem de LSN. Esses passos não podem ser substituídos por copiar bytes de um arquivo ativo sem considerar coerência.

Antes do envio, a ponte valida campos e atestado. Sua chave idempotente deriva de `source_id`, LSN da borda e `fact_id`. Esmyke sublinha os três porque essa identidade difere da chave tripartite interna discutida em outros contextos. Velho Satanico recomenda não dar a qualquer hash o cargo de deduplicador universal. Cada fronteira precisa declarar o que identifica uma ocorrência, quais repetições reconhece e quais campos devem permanecer estáveis.

O *checkpoint* central, marco de retomada da ponte, avança depois do **ACK**, a confirmação de recebimento prevista no contrato. Se a ponte cair depois do ACK e antes de salvar o marco, voltará a encontrar o mesmo fato. A repetição deve recuperar o evento original. Isso faz parte de entrega pelo menos uma vez. — A rede não prometeu uma única tentativa; nós precisamos tornar a repetição segura — explica Esmyke.

## Identidade do produtor e identidade do titular

Kleber Giordani pede que Fred motinha não preencha `agent_id` com o nome do produto só porque fica fácil de reconhecer. O contrato distingue `attrs.producer`, que identifica o Forge, de `agent_id`, ligado à proteção por titular e calculado com HMAC de uma identidade apropriada. HMAC é um código de autenticação baseado em hash e segredo compartilhado. `session_id` também recebe pseudonimização no caminho descrito. Misturar esses papéis pode juntar dados de pessoas diferentes sob proteção errada ou expor identificadores em claro onde deveriam estar minimizados.

HMAC não equivale a anonimização universal. Quem controla o segredo e possui candidatos de identidade pode produzir associações conforme o desenho. O objetivo técnico é evitar transportar determinados valores em claro e manter uma chave de agrupamento controlada. A política organizacional precisa definir acesso, rotação e retenção do segredo. Destruir ou perder esse segredo também pode afetar correlação e reprodução.

Para investigar a correlação de P-2026-001, Gotardo utiliza identidades fictícias do exemplo. Não precisamos despejar o nome de uma pessoa em cada log de diagnóstico. Kleber Giordani pede amostras minimizadas e protegidas antes de integrar fontes reais. Um teste de parser pode demonstrar reconhecimento, falha e vínculo de identidade sem publicar conteúdo bruto. A explicação da origem precisa ser rastreável e compatível com o acesso autorizado.

## Uma entrada controlada

O README local recomenda iniciar a ponte sem aplicação. Isso permite revisar o mapeamento antes de escrever no servidor. O comando seguinte ilustra uma inspeção sobre um arquivo de borda fictício; ele não foi executado neste trabalho editorial.

```powershell
python bridge.py --hdb 'D:\dados\amostra\edge.hdb'
```

O diretório e a configuração precisam existir no ambiente de teste. O comando deve ser executado no projeto Forge com as dependências apropriadas. Não incluímos segredos em argumentos nem uma chamada de aplicação que criaria fatos no servidor real. A passagem para escrita pertence ao procedimento de homologação da fonte, com critérios concretos de aceite.

Fora de loopback, o contrato descreve exigência de CA TLS e recomenda o perfil com mTLS. Uma credencial de escrita deve corresponder ao principal apropriado, não ao administrador. Proteção de transporte ajuda a autenticar o canal; ela não corrige um parser equivocado nem uma fonte que já emitiu informação falsa. Cada controle cobre uma parte do caminho.

## Exercício com solução comentada

A ponte envia a retificação, recebe ACK e cai antes do checkpoint. Ao voltar, encontra o mesmo fato. Fred motinha sugere trocar `fact_id` para o reenvio passar sem reclamação. Velho Satanico pergunta se ele também mudaria o número do recibo para tornar o pagamento inédito. Explique o risco e quais componentes da identidade precisam permanecer coerentes.

O fato continua sendo o mesmo: o checkpoint atrasado não criou outra ocorrência. A repetição deve conservar a identidade lógica para que o servidor reconheça a tentativa aceita. Trocar `fact_id` muda a chave idempotente e pode criar um evento novo. Origem, posição da borda e identidade do fato precisam respeitar o contrato. Recuperamos o ACK ou reenviamos com a mesma chave, conferimos o resultado e só então avançamos o marco.

A solução é recuperar o ACK ou reenviar com a mesma chave, verificar o resultado deduplicado e só então avançar o checkpoint. A projeção administrativa precisa observar um único efeito da retificação. Se a segunda tentativa produzir outro evento, é necessário investigar a implementação da identidade e seus limites, em vez de esconder o problema criando identificadores novos.

## Acompanhar as identidades de ponta a ponta

Uma investigação começa pela observação de origem. O arquivo físico, o datasource lógico e a identidade do sensor precisam ser associados sem se tornarem a mesma coisa. Durante uma rotação, o caminho pode continuar igual enquanto o arquivo muda. Durante a substituição de máquina, o sensor pode mudar enquanto o datasource representa a mesma aplicação. A política deve definir quando conservar ou criar identidades, para evitar colisões ou perda de continuidade.

O fato de borda acrescenta sua identidade e posição. O servidor central devolve outra identidade e posição depois da aceitação. A ponte conserva a associação. Para P-2026-001, essa ligação permite localizar a retificação desde a linha capturada até a projeção. Sem ela, uma consulta que não encontra o documento leva a hipóteses vagas sobre toda a plataforma.

### Repetição não é nova ocorrência

Gotardo solicita uma ação duas vezes; a fonte emite duas linhas iguais. Em outro ensaio, a rede entrega duas vezes a mesma linha capturada. Texto igual não torna esses casos equivalentes. Deduplicar só pelo conteúdo pode apagar uma segunda ocorrência legítima; usar sempre um identificador aleatório pode multiplicar uma retransmissão. A identidade precisa representar a ocorrência lógica antes de tentar resolver as repetições do transporte.

O contrato da ponte usa identidade de origem, posição e fato para construir idempotência. A decisão não dispensa a verificação do que esses campos representam. Se o arquivo de borda for recriado e reutilizar posições sem conservar identidade de origem apropriada, colisões podem aparecer. A recuperação precisa preservar ou renovar identidades com um procedimento definido.

### A fotografia usada para exportação

Fred motinha copia o arquivo ativo e depois busca os *sidecars*, arquivos auxiliares que guardam metadados. Esmyke verifica se o conjunto corresponde ao mesmo estado. O contrato prevê uma fotografia privada e validação porque conteúdo de um instante e âncora de outro podem não formar uma unidade coerente. A exportação deve operar sobre um conjunto consistente. O mesmo raciocínio aparece em backups e leituras externas de dados que continuam sendo escritos.

Uma exportação incompleta não deve avançar o checkpoint central como se todos os fatos tivessem sido aceitos. A ponte precisa acompanhar a confirmação de cada etapa do lote conforme seu contrato. Quando um erro ocorre, o diagnóstico deve indicar o último fato confirmado e o próximo pendente. Essa informação é mais acionável do que uma mensagem genérica de falha de integração.

### Compatibilidade do envelope

Versões não são apenas etiquetas para exibição. Elas indicam como interpretar campos, identidades e evidências. Um consumidor que aceita uma versão desconhecida por conveniência pode atribuir significado errado ao envelope. A validação antes do primeiro append evita uma ingestão parcial de um lote cujo contrato não foi entendido.

Mudanças opcionais compatíveis e mudanças de identidade têm impactos diferentes. Acrescentar um atributo pode manter consumidores antigos funcionando. Alterar a fórmula de idempotência pode transformar repetição em nova ocorrência. O procedimento de evolução precisa avaliar essas consequências, incluindo testes com fatos já aceitos. Para o processo sintético, uma atualização não pode duplicar a retificação só por mudar a versão do envelope.

### Custódia e origem comprometida

Uma assinatura válida sobre o registro não demonstra que a máquina observada estava íntegra. Um atacante com controle da aplicação pode emitir uma linha falsa antes da coleta. O sistema pode preservar precisamente essa linha e ainda não ter evidência de que o evento ocorreu como descrito. A conclusão deve combinar registro, contexto e outras fontes quando a pergunta exigir veracidade do acontecimento.

Isso não diminui a utilidade da integridade. Ela permite detectar determinadas alterações depois da captura e vincular evidência ao percurso esperado. O limite é ensinar o que foi autenticado. No P-2026-001, o fato pode afirmar que a aplicação declarou uma retificação concluída; validar a autorização dessa retificação continua sendo uma tarefa do domínio e de seus controles.

### Uma homologação de fonte

O aceite de uma fonte deve incluir amostras que representam sucesso, falha, truncamento e formato desconhecido. Também precisa verificar repetição após perda de ACK e persistência de checkpoint. Uma amostra exclusivamente feliz demonstra apenas reconhecimento de um caso. O contrato administrativo do processo exige que tentativa, conclusão e recusa continuem distintos.

Gotardo volta a acompanhar a fonte depois da homologação. Um aumento de observações desconhecidas pode indicar mudança de formato ou falha; a quarentena ajuda a percebê-lo e a guardar amostras protegidas para investigação. A ingestão confiável exige continuar verificando interpretação e confirmação em cada fronteira. Fred motinha finalmente guarda o cabo de rede: sacudi-lo não explicava qual linha foi capturada, qual fato foi persistido nem qual evento o servidor aceitou.

A retificação atravessou a fronteira sem receber uma identidade nova a cada tentativa. Gotardo pôde ligar a observação local ao registro central; Esmyke pôde explicar as confirmações. Fred motinha já não sacudia o cabo. Isso não significava que a rede se tornara confiável, mas que a falha deixara de ser invisível.

## Fontes e limites da implementação

Foram consultados localmente `D:/DEV/Heraclitus-Forge/INTEGRATION_CONTRACT.md`, `README.md`, `rust/src/bin/ingest.rs`, `rust/src/hfb2.rs` e `bridge.py`. Não foi fixado um hash Git do Forge nesta revisão editorial. O [repositório HeraclitusDB](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/tree/e354a99c0651438981722600ddb5a0801a5c530d) foi usado como referência da fronteira central. A descrição não afirma que uma assinatura prova a veracidade do mundo observado nem que qualquer coletor concorrente carece de controles de integridade.

---

# Conectores assinados e a administração da confiança

Fred motinha ergueu um pacote de conector assinado como se fosse um diploma de bom comportamento. Kleber Giordani pediu a origem da chave; Gotardo perguntou por que a nova versão chamava uma retificação recusada de concluída. O pacote continuava assinado. A confiança, nem tanto.

Esmyke separou três atos: produzir uma versão, verificar sua autenticidade e autorizar sua utilização em determinada fonte. Velho Satanico lembrou que chaves expiram, mudam de custódia e precisam ser revogadas. A assinatura ajuda a identificar o que foi distribuído, mas não concede acerto semântico ao código que interpreta `P-2026-001`.

Este capítulo segue a cadeia da confiança com o cuidado que ela exige. Assinaturas, HMAC, criptografia autenticada e políticas de implantação têm papéis distintos. O sistema precisa saber em que autoridade confia, para qual finalidade e com qual versão. A prova criptográfica evita certas substituições; os testes de negócio evitam outras. Confundi-las é oferecer a um erro perfeitamente assinado uma cadeira na produção.

## Diffie e Hellman e a separação entre chaves

Whitfield Diffie e Martin Hellman são pesquisadores de criptografia cujo artigo de 1976 apresentou uma contribuição fundamental à discussão de criptografia de chave pública. O trabalho mostrou a importância de examinar novos meios de estabelecer segredos e autenticação sem reduzir todo o problema ao compartilhamento prévio de uma única chave secreta. [Diffie e Hellman — New Directions in Cryptography](https://users.ece.cmu.edu/~adrian/731-sp04/readings/DH-76.pdf), acesso em 1 out. 2026.

Para o conector do livro, essa tradição ajuda a separar responsabilidades. O emissor pode assinar uma declaração com uma chave privada, e o receptor pode verificá-la com a chave pública correspondente. Ainda precisamos decidir como essa chave é associada a uma identidade e qual autorização a identidade possui. Verificar uma operação matemática não conclui toda a administração da confiança.

## Assinatura, HMAC, AEAD e nonce

Kleber Giordani começa por dois mecanismos que Fred motinha havia juntado no mesmo slide. A **assinatura digital** usa a chave pública correspondente para verificar uma declaração associada à chave privada. **HMAC**, *Hash-based Message Authentication Code*, é um código de autenticação feito com hash e segredo compartilhado. Quem tem esse segredo pode produzir o código; por isso, HMAC não oferece a mesma separação de papéis de uma assinatura pública. O mecanismo precisa combinar com a evidência que queremos obter.

**AEAD**, _Authenticated Encryption with Associated Data_, combina confidencialidade e autenticação, incluindo dados associados que não precisam ser cifrados. Um **nonce** é um valor cujo uso deve satisfazer as exigências do algoritmo; em muitos esquemas, reutilizá-lo com a mesma chave compromete a segurança. **Rotação de chaves** troca material ou identificadores segundo uma política. Precisamos conservar referências suficientes para verificar mensagens antigas sem aceitar chaves revogadas para novas operações.

## O pacote precisa ser identificado

O `.hcx` empacota o conteúdo do conector. Os scripts e a implementação locais oferecem assinatura e verificação; o README orienta confiar em `publisher.pub` ou configurar outra chave pública explícita. Kleber Giordani pergunta onde essa âncora ficará guardada. Se pacote e chave puderem ser substituídos juntos sob o mesmo controle irrestrito, o atacante poderá trocar ambos. A verificação matemática continuará bonita no terminal e perderá a autoridade que deveria representar.

Kleber Giordani confere os bytes e devolve a amostra da regra. A assinatura os vincula à posse da chave privada correspondente; não informa quem revisou o significado nem se o parser cobre todos os formatos. Também não elimina falhas nas bibliotecas de execução. Dependências, ambiente de *build* — a produção do artefato executável — e acesso à publicação continuam sob responsabilidade da equipe. O selo ajuda a reconhecer o pacote; precisamos saber como ele foi feito e validado.

Gotardo coloca lado a lado pedido de retificação e retificação concluída. A nova regra de P-2026-001 deve distingui-los. Assinar uma regra que confunde esses estados preserva a autoria dos bytes incorretos, sem consertar a interpretação. A revisão semântica examina exemplos e consequências no domínio. Velho Satanico resume a diferença com a caneta de Kleber Giordani: reconhecer uma assinatura não significa concordar com tudo o que o documento afirma.

## Verificar antes de executar

A ordem do carregamento importa: o Forge descrito verifica o artefato antes de usar as regras. Kleber Giordani confere ainda formato, limites de leitura e caminhos. Fred motinha pergunta por que tanto cuidado com algo assinado. Um pacote autenticado ainda pode explorar um parser vulnerável. Assinatura e robustez do analisador cobrem problemas complementares; precisamos das duas ao lidar com um artefato que será interpretado pelo serviço.

A figura organiza as três decisões. Um pacote passa pelo controle criptográfico e pela validação semântica antes de ser habilitado para a fonte escolhida.

![A habilitação de um conector depende da âncora de confiança, da integridade do pacote e da revisão de suas regras. {w=90%}](imagens/cap18-fluxo.png)

Na figura, acompanhe as decisões sem pular o aceite local. Publicar autoriza distribuir uma versão; habilitá-la para uma fonte exige conferir compatibilidade e perfil operacional. Gotardo lembra que dois postos podem usar versões diferentes da aplicação. Uma regra aprovada para uma pode interpretar mal a outra. Kleber Giordani não precisa repetir toda a investigação a cada tela, mas precisa de evidência que corresponda à fonte que realmente produzirá as mensagens.

O script local oferece uma operação de verificação do conjunto. O exemplo seguinte é uma checagem a executar no projeto Forge configurado, sem incluir chave privada e sem publicar artefatos.

```powershell
python forge_sign.py verify-all
```

O resultado precisa ser interpretado. Verificação bem-sucedida significa que os artefatos atendem ao contrato criptográfico daquela ferramenta e âncora. Não significa que o conector foi testado contra todos os logs da organização. Tampouco demonstra que o binário do runner em uso corresponde ao esperado. O inventário operacional precisa relacionar esses elementos.

## A chave pública merece um procedimento

Fred motinha põe a chave pública no mesmo pacote para facilitar. Kleber Giordani explica: ela não é secreta, mas precisamos comprovar que é a chave da autoridade esperada. A implantação deve distribuí-la por caminho controlado e registrar sua impressão digital verificável. Trocar a âncora exige administração. Aceitar automaticamente a chave que vier com qualquer pacote permite ao atacante escolher a própria autoridade e produzir uma assinatura perfeitamente válida para ela.

A chave privada precisa de proteção compatível com o ambiente. Kleber Giordani pode recomendar um HSM, módulo de segurança de hardware, e um processo controlado de uso; a ausência da chave no repositório não comprova esse armazenamento nem que ele seja offline. Kleber Giordani pede distinguir recomendação e configuração demonstrada. Backups, recuperação e revogação fazem parte da política: perder a capacidade de assinar também impede distribuir atualizações legítimas.

A rotação exige uma janela de compatibilidade definida. Pacotes antigos podem continuar necessários para reproduzir interpretações históricas. Uma organização pode conservar a chave pública antiga para verificação e impedir novas publicações com a chave privada aposentada. Revogar confiança em uma chave comprometida exige avaliar artefatos publicados e definir quais continuam autorizados, com base em evidência e período.

## Versão do conector faz parte da evidência

Esmyke procura qual versão interpretou a observação de P-2026-001. Uma regra antiga tratava alteração como conclusão; a nova separa tentativa de sucesso. Reprocessar o mesmo texto pode produzir outro resultado. Precisamos identificar a regra e registrar a nova interpretação, com referência à anterior quando apropriado. Substituir silenciosamente o fato antigo apagaria a história da correção, justo quando Kleber Giordani precisa explicar por que a equipe acreditou nele.

O inventário local pode relacionar pacotes, hashes, binários e revisões. Essa relação ajuda a identificar o que estava em execução, mas precisa ser consumida pelo procedimento operacional. A existência de uma ferramenta de inventário não prova que todo serviço bloqueará automaticamente sua inicialização diante de qualquer divergência. Precisamos conferir a ligação concreta entre ferramenta e serviço.

Fred motinha escreve melhorias diversas na descrição da *release*, a versão publicada. Gotardo pede uma frase que ajude o atendimento: agora a regra distingue solicitação de retificação de confirmação. A nota deve explicar o problema corrigido, o impacto e as amostras negativas, como uma mensagem de erro que não pode gerar sucesso. Esse texto orienta o aceite e a revisão dos fatos já processados; a coleção de siglas pode ficar na documentação do mecanismo.

## Dependências e distribuição continuam relevantes

O runner e as ferramentas de assinatura possuem dependências. Um pacote de regras autenticado não protege automaticamente o compilador, a biblioteca criptográfica ou o sistema operacional. Atualizações dessas peças também precisam ser controladas. Fixar versões e revisar alterações pode ajudar a reproduzir builds, mas não elimina todo risco. O procedimento deve conservar o que foi instalado e como foi validado.

Na distribuição, o operador precisa conferir caminhos e permissões. O serviço deve ler artefatos aprovados e não escrever no diretório de confiança sem necessidade. A conta que publica não deve ser confundida com a conta que ingere. Separar responsabilidades reduz o alcance de um comprometimento de uma única conta, sem depender de afirmações absolutas sobre segurança.

O *rollback*, retorno à versão anterior, também afeta o domínio. Gotardo quer recuperar disponibilidade; Kleber Giordani lembra que a regra antiga pode reintroduzir a interpretação errada. Se a fonte mudou de formato, o conector anterior pode encaminhar observações à quarentena. A equipe precisa escolher a consequência aceitável, conservar as versões e preservar evidência do intervalo afetado. Voltar atrás no pacote não desfaz o que já foi interpretado.

## Exercício com solução comentada

A amostra de Gotardo volta como exercício: o pacote tem assinatura válida, mas retificação recusada gera retificação concluída. Fred motinha insiste que o publicador assinou. Explique qual pergunta a assinatura respondeu, qual falha o teste revelou e o que precisa acontecer antes de habilitar essa versão para a fonte.

Kleber Giordani confirma a relação entre pacote e chave confiada. Gotardo demonstra uma falha semântica que pode afetar P-2026-001 e outros processos. São dois resultados compatíveis. O pacote volta à revisão; um teste deve conservar a diferença entre recusa e conclusão. A nova versão será assinada depois da correção, segundo o processo de publicação. A confiança na origem ajuda a localizar responsabilidade; não obriga a aceitar uma regra cujo erro já observamos.

A solução também precisa considerar observações já processadas pela versão defeituosa. Elas podem exigir revisão e uma nova interpretação, com referência à versão anterior. Corrigir apenas o pacote futuro não explica o passado. Assim, confiança na publicação, qualidade da regra e gestão de incidentes tornam-se partes coordenadas do mesmo procedimento.

## Organizar uma publicação que possa ser auditada

Kleber Giordani organiza a publicação como um conjunto: artefato, versão, hash, identidade da chave e resultados dos testes. O hash identifica bytes; a versão organiza a evolução; a chave permite relacionar a assinatura; os testes mostram comportamento nos casos escolhidos. Fred motinha percebe por que nenhum desses itens substitui os demais. Preservar o conjunto permite investigar o que foi distribuído, quem podia autorizá-lo e que evidência sustentou o aceite.

A ferramenta de assinatura calcula um *digest*, resumo criptográfico do conteúdo, segundo regras de empacotamento. Esmyke confere quais caminhos e arquivos entram na conta. O código trata links simbólicos e a exclusão específica do arquivo de assinatura. Fred motinha percebe que assinar um diretório é uma descrição incompleta: publicação e carregamento precisam aplicar o mesmo contrato para verificar os mesmos bytes.

### A revisão do parser

O parser precisa reconhecer formato e preservar semântica. Uma expressão regular ampla pode aumentar a cobertura aparente e diminuir a qualidade. A versão de P-2026-001 deve conter exemplos de retificação solicitada, concluída e recusada. Se a fonte usa um campo de status, o conector deve utilizá-lo em vez de deduzir sucesso por palavras presentes na mensagem.

Também devemos verificar campos de origem. Um endereço ou usuário ausente não deve ser preenchido com uma identidade conveniente. Um valor padrão pode agrupar observações de fontes distintas e criar correlações falsas. O teste de ausência tem tanto valor quanto o teste de preenchimento correto. A normalização deve reduzir variação sem eliminar incerteza legítima.

### Chave comprometida

Kleber Giordani recebe uma suspeita de comprometimento da chave privada. A partir daí, novas assinaturas válidas já não bastam para estabelecer confiança. A equipe precisa delimitar o período e revisar artefatos publicados, podendo revogar distribuição e trocar a âncora conforme o procedimento. Kleber Giordani pede que o histórico de publicação permaneça: apagar os registros em nome da limpeza eliminaria material necessário para entender o incidente e avaliar versões antigas.

Uma nova chave pública deve chegar aos consumidores por um canal de administração apropriado. O pacote suspeito não pode ser sua própria autorização para trocar a âncora. Essa regra é simples, mas fundamental. A confiança inicial não nasce da matemática da assinatura; nasce do procedimento que identifica qual chave representa a autoridade esperada.

### Build e binário do runner

Velho Satanico pergunta qual *runner*, o executável que interpreta as regras, o serviço realmente usa. Se o binário foi substituído, uma verificação externa bem-sucedida não demonstra que o serviço aplica as regras esperadas. Inventário e distribuição devem incluir executáveis e dependências. Nome da pasta e data recente de um build não resolvem a pergunta. Precisamos relacionar caminho efetivo, identidade do binário e versão do pacote.

O instalador local procura candidatos de binário e considera o caminho de build. Esse detalhe mostra por que um arquivo antigo pode permanecer no disco mesmo depois de uma compilação nova. A implantação deve registrar o caminho efetivo e sua identidade. Confiar apenas na data de uma pasta ou no nome do executável pode deixar a atualização pretendida fora do serviço.

### Aceite por fonte e por ambiente

Homologar um artefato no registry não equivale a homologá-lo para todas as organizações. Fontes podem variar em versão, idioma, configuração e campos disponíveis. A própria ferramenta de inventário adota classificação conservadora de homologação. O aceite local precisa verificar a amostra do ambiente e suas condições de acesso, sem alterar o artefato assinado informalmente para fazê-lo funcionar.

Se uma adaptação for necessária, ela deve produzir uma versão revisada, com novos testes e assinatura conforme o processo. Editar arquivos no diretório do pacote depois de verificar quebra a identidade que a assinatura sustentava. O operador deve receber uma forma clara de distinguir configuração permitida e conteúdo autenticado do conector.

### Correção de interpretações antigas

Um conector defeituoso pode ter produzido fatos semanticamente errados com integridade criptográfica válida. A correção deve explicar esse diagnóstico. O histórico pode conservar os fatos anteriores e registrar novas interpretações ou decisões de revisão. A assinatura antiga continua informando quais bytes foram usados, mas não passa a certificar a correção administrativa que os testes posteriores refutaram.

Gotardo devolve P-2026-001 à revisão: a retificação recusada não pode continuar consolidada como concluída depois da descoberta. A equipe precisa identificar processos afetados, janela da versão defeituosa e regra corrigida. O histórico conserva os fatos anteriores e a explicação da correção. Fred motinha atualiza sua frase inicial: o pacote tem assinatura válida e ainda precisa passar pelo aceite semântico. Agora a assinatura participa de uma confiança que conseguimos administrar.

O conector voltou para a revisão, embora continuasse com assinatura válida. Kleber Giordani considerou isso uma vitória da engenharia. Gotardo queria que “concluído” voltasse a significar concluído. A assinatura protegeu o pacote contra certas trocas; o teste de domínio protegeu a interpretação contra um erro perfeitamente autêntico.

## Fontes e limites da implementação

Foram consultados localmente `D:/DEV/Heraclitus-Forge/README.md`, `forge_sign.py`, `rust/src/hcx.rs` e `tools/forge_inventory.py`. O Forge foi analisado por seus arquivos locais, sem hash Git fixado neste capítulo. Nenhuma assinatura foi gerada nem um pacote foi instalado durante a revisão editorial. Os procedimentos de rotação, distribuição e aceite são critérios de engenharia a adaptar ao ambiente, e não alegações de que toda implantação já os implementa.

---

# Normalização de eventos e quarentena de observações desconhecidas

Uma mensagem nova chegou ao protocolo. Gotardo entendeu que era uma solicitação de correção; Fred motinha quis classificá-la imediatamente como correção concluída. Kleber Giordani mandou ler o verbo até o fim. No vocabulário de `P-2026-001`, “solicitar” e “efetivar” não eram sinônimos.

Esmyke mostrou o conector recebendo um valor que a versão antiga do esquema não reconhecia. Velho Satanico ofereceu duas saídas rápidas: descartar a linha ou deixá-la passar como se nada tivesse acontecido. Nenhuma preservava a informação necessária para decidir depois. A quarentena surgiu como lugar de investigação, com acesso e retenção governados — não como cemitério infinito de mensagens incômodas.

O capítulo trata da fronteira entre sintaxe e significado. Um JSON válido pode declarar um evento desconhecido, um campo bem formado pode mentir, e uma normalização agressiva pode apagar uma distinção de negócio. Preservar a observação, registrar por que foi recusada e admitir uma nova versão de contrato são passos mais lentos que clicar “ignorar”. Também são os passos que permitem explicar o que aconteceu.

## Da forma recebida ao contrato interno

Gotardo chama de protocolo; outra aplicação escreve entrada; uma terceira prefere abertura. Normalizar permite transformar essas formas numa representação comum, mas a tradução precisa conservar diferenças relevantes. Solicitação de aprovação e aprovação concedida não são sinônimos. Fred motinha tenta reduzir as etiquetas para deixar o gráfico bonito. Kleber Giordani lembra que perder um desfecho na normalização pode tornar o gráfico mais limpo e a investigação muito mais difícil.

A história de uma normalização inclui a entrada recebida e a regra aplicada. Assim, uma revisão da regra pode ser avaliada sem fingir que a observação original tinha outro conteúdo. A quarentena funciona como uma fronteira de investigação para entradas cujo significado ou formato ainda não é aceito.

## Schema, parser, enum e quarentena

Um **esquema**, ou *schema*, define estrutura e restrições. O **parser**, analisador sintático, lê uma representação conforme seu formato; um **enum**, tipo enumerado, reúne alternativas com nome. Esmyke mostra uma data bem formada num lugar incompatível com a regra do processo. A **validação sintática** pode aceitá-la; a **semântica** precisa examinar o significado. Reconhecer os caracteres e compreender o que a fonte está afirmando são etapas diferentes.

**Quarentena** separa a entrada para tratamento controlado. Desconhecido não deve virar sucesso por conveniência. A **canonicalização** define uma forma estável quando os bytes importam, como em certos cálculos de assinatura. Velho Satanico imprime duas representações que parecem iguais à distância e pede para comparar os bytes. A regra precisa dizer como essas formas serão tratadas. A aparência do texto no terminal não substitui o contrato de representação.

## Normalizar sem apagar diferenças

Eventos de Windows, Linux e aplicações podem descrever falhas de autenticação com campos diferentes. Um modelo comum facilita correlação, mas nem toda mensagem de falha representa a mesma causa. Uma credencial errada, uma conta inexistente e uma autorização negada depois de autenticação são situações distintas. Reduzi-las a um único rótulo sem preservar detalhes pode piorar a investigação.

O arquivo local `security_event.proto`, no crate do Forge `heraclitus-security-schema`, define o contrato do evento de segurança. A pessoa leitora deve consultar o esquema efetivo antes de copiar uma enumeração resumida. O domínio administrativo de P-2026-001 também não precisa ser convertido artificialmente em evento de segurança. Uma falha de acesso ao processo pode ser de segurança; uma retificação de beneficiário é outro fato de domínio.

Esmyke encontra um campo ausente e Fred motinha propõe pôr `null` em tudo. Precisamos conferir o contrato: escalares proto3 em Protocol Buffers não equivalem automaticamente aos nulos de JSON. Presença, opcionais e valores padrão dependem do esquema e da biblioteca. A orientação continua sendo não inventar informação, mas sua implementação precisa respeitar o formato efetivo. Caso contrário, uma tentativa de preservar desconhecimento pode criar um valor padrão que o consumidor confunda com afirmação.

## O desvio de formato

*Schema drift* é o desvio inesperado do formato da fonte em relação ao contrato reconhecido. Gotardo pergunta se isso indica ataque. Pode ser atualização legítima, truncamento ou conteúdo malicioso; a ausência de correspondência não decide qual hipótese vale. A quarentena conserva a observação e metadados de origem para investigar. Antes de classificar o acontecimento, precisamos reconhecer que o conector ainda não sabe interpretá-lo.

O conector reconhecia beneficiário alterado e recebe agora solicitação de correção confirmada. Gotardo chama a atenção para a palavra solicitação: foi confirmado o recebimento do pedido ou a conclusão da alteração? Precisamos verificar a semântica da fonte. Aceitar qualquer frase com correção pode fabricar fatos mais fortes do que a mensagem permite. Esmyke prefere uma pendência explicável a um sucesso obtido pela generosidade da expressão regular.

A figura apresenta os dois destinos da observação. A seta de reprocessamento depende de uma regra revisada e de acesso autorizado à chave.

![Observações reconhecidas produzem fatos, enquanto observações desconhecidas seguem para quarentena e revisão. {w=90%}](imagens/cap19-fluxo.png)

A seta que sai da quarentena representa uma nova interpretação. Kleber Giordani pede referência à observação original e à versão que não a reconheceu. Isso explica por que o fato chegou ao servidor depois da ocorrência declarada na borda. Fred motinha gostaria de ajustar a data para a linha do tempo parecer ordenada. Precisamos conservar a diferença: aprender tarde sobre uma ocorrência antiga não significa que já a conhecíamos antes.

## Cifrar e autenticar o conteúdo

Kleber Giordani abre `rust/src/quarantine.rs`: o envelope usa XChaCha20-Poly1305 e dados associados. A configuração `FORGE_QUARANTINE_KEY` fornece a chave; a versão atual registra sua identificação e a leitura mantém compatibilidade com uma anterior. O identificador não é o segredo. Ele ajuda a investigar se o registro pede outra chave, se há corrupção ou se a autenticação falhou. Esses diagnósticos precisam permanecer distinguíveis para orientar a recuperação.

A cifragem protege confidencialidade conforme as premissas do algoritmo e da guarda da chave. A autenticação ajuda a detectar alteração do conteúdo protegido. Isso não impede que alguém com acesso ao arquivo o apague, nem mantém capacidade de leitura quando a chave é perdida. Também não protege uma estação onde um processo autorizado já foi comprometido e consegue acessar o conteúdo decifrado.

Fred motinha pergunta por que limitar o tamanho da linha se o conteúdo será decifrado. Kleber Giordani mostra que o leitor precisa obter e validar o envelope antes de compreendê-lo. O teto de leitura procura impedir alocações excessivas nessa etapa. Criptografia não transforma um arquivo arbitrário em entrada barata ou segura. A defesa do formato continua necessária, inclusive nas ferramentas de suporte que exportam amostras para investigação.

## A chave tem um ciclo de vida

O serviço precisa acessar a chave conforme o desenho, com armazenamento, permissões, recuperação e rotação definidos. Uma variável de ambiente passa configuração; não é um cofre. Kleber Giordani verifica se logs, dumps e suporte podem expor seu valor. Nos exemplos, usamos marcadores de substituição em vez de segredos reais. Uma chave de demonstração não deve ser reaproveitada em produção, mesmo que tenha facilitado os primeiros testes.

Kleber Giordani troca a chave de escrita segundo a política e Kleber Giordani pergunta pelos registros antigos. Eles podem continuar exigindo a anterior. A identificação no envelope orienta a escolha, mas não guarda o segredo. Precisamos decidir prazo, autorização de leitura e retirada de uso. Se a chave for destruída, o conteúdo pode ficar irrecuperável. O arquivo permanecer no disco não demonstra, sozinho, que a equipe ainda consegue lê-lo.

Separar quarentenas por *tenant*, o contexto isolado de cliente ou organização, ajuda a administrar acesso e investigação. Gotardo pede só contagem, motivo e origem para a operação diária. O arquivo pode conter campos sensíveis ainda não normalizados; uma ferramenta não precisa despejar esse conteúdo no terminal para produzir estatística. Quando investigar o texto for necessário, o acesso deve seguir o procedimento autorizado.

## Reprocessar com identidade estável

Quando um conector novo passa a reconhecer uma observação, o reprocessamento precisa manter referência à origem e controlar duplicatas. A mesma observação pode já ter produzido um fato por outro caminho. Uma nova regra também pode produzir uma interpretação diferente da anterior. O desenho deve distinguir repetição da mesma interpretação e emissão de uma correção legítima.

No P-2026-001, a observação em quarentena chega ao servidor depois da aprovação. Seu tempo de registro central é novo, embora a ocorrência declarada seja antiga. A consulta temporal precisa conservar essa diferença. Inserir o fato como se estivesse conhecido na aprovação distorce a reprodução da decisão. O fato tardio pode motivar revisão, sem reescrever o conhecimento original.

Reprocessamento em lote merece limites de recurso e uma etapa de inspeção. Um conector corrigido pode reconhecer milhares de observações acumuladas. Antes de aplicar tudo, podemos avaliar uma amostra, conferir proporções e verificar casos negativos. A capacidade de recuperar conteúdo não é uma promessa de recuperação perfeita: alguns registros podem estar truncados, sem chave ou semanticamente insuficientes.

## Exercício com solução comentada

O exercício começa depois de uma rotação: uma quarentena antiga não decifra, e o envelope informa uma identificação diferente da chave atual. Fred motinha já a colocou na lista de arquivos corrompidos para limpeza. Kleber Giordani pede que pare a classificação. O que precisamos verificar e por que chave ausente, autenticação inválida e corrupção não devem receber o mesmo diagnóstico automático?

A identificação sugere que outra chave pode ser necessária. Consultamos inventário e política de retenção. Se a chave antiga ainda existe, uma leitura autorizada pode testar a autenticação. Se foi destruída conforme a política, o conteúdo pode estar indisponível sem que os bytes estejam corrompidos. Kleber Giordani registra o resultado sem expor segredo ou texto bruto. O diagnóstico determina a próxima ação; apagar primeiro impediria essa distinção.

A solução deve registrar o diagnóstico sem divulgar o segredo nem conteúdo bruto. Se a leitura for possível, o reprocessamento precisa usar o conector correto e preservar identidade de origem. Se não for, a limitação deve ser informada. Prometer zero perda apenas porque existe um arquivo `.hq` esconderia dependências essenciais da recuperação.

## Investigar sem transformar desconhecimento em sucesso

Uma taxa crescente de quarentena pode indicar formato novo, mas também uma fonte mal configurada. O operador deve começar pelos metadados disponíveis e pela distribuição de motivos. Se todas as linhas mudaram ao mesmo tempo, uma atualização pode ser plausível. Se apenas uma linha excedeu limites, outra hipótese merece atenção. O conteúdo bruto deve ser acessado apenas quando necessário e por quem está autorizado.

A aplicação pode apresentar quantidades e última ocorrência por fonte sem divulgar dados pessoais. Esses sinais ajudam a definir prioridade. Um processo ativo com muita quarentena pode estar coletando, mas não produzindo os fatos necessários ao painel. Para P-2026-001, a ausência da retificação na projeção pode decorrer desse estágio, e não de perda no servidor central.

### O contrato canônico efetivo

O `.proto` local documenta um contrato de fio para consumidores de outras linguagens. Seu cabeçalho explica que a forma canônica usada naquele caminho é JSON e que existe um teste de paridade entre o esquema e o modelo Rust. Portanto, a presença do arquivo não significa que todo evento trafega em protobuf ou que há geração automática de código naquele build.

Essa observação ensina a ler contratos com cuidado. Um esquema pode ser referência de interoperabilidade enquanto a serialização atual usa outra representação. A documentação precisa indicar ambos. Copiar uma mensagem simplificada e chamá-la de contrato real criaria incompatibilidade de nomes, números de campo e presença. O projeto efetivo deve ser a autoridade para integração.

### Desfecho ausente

Gotardo recebe a notícia de uma tentativa, sem desfecho. Fred motinha quer assumir sucesso porque nenhum erro aparece. O esquema local usa presença opcional para distinguir desconhecido dos valores do enum; ignorá-la pode transformar padrão em fato. No domínio do processo, a ausência de conclusão também precisa continuar visível. Podemos registrar a solicitação ou encaminhar à investigação, conforme o contrato, sem promover a falta de informação à condição de aprovação.

No caso administrativo, o mesmo princípio vale para conclusão de retificação. Se a observação não indica que a alteração terminou, o conector pode registrar uma solicitação ou encaminhar para investigação, conforme o contrato. O painel deve mostrar essa condição de modo compreensível. Uma ausência de informação não oferece autorização para completar o campo com o resultado desejado.

### Guardar conteúdo com prazo

Velho Satanico abre a pasta de quarentena e pergunta se ela virou um arquivo eterno de dúvidas. Conteúdo desconhecido também ocupa espaço e pode conter material sensível. A política precisa definir prazo, responsáveis, acesso, critérios de investigação, reprocessamento e expiração. A retenção deve considerar o domínio e orientação responsável além deste exemplo técnico. Guardar sem decidir não torna a observação mais compreensível; só adia a responsabilidade pelo tratamento.

A retenção de chaves precisa acompanhar a dos arquivos. Conservar envelopes sem as chaves necessárias pode manter bytes sem possibilidade de leitura. Conservar chaves sem controle de acesso pode expor observações antigas. A identificação de chave facilita administração, mas não resolve automaticamente esses compromissos. O procedimento precisa registrar quando uma chave foi criada, rotacionada e retirada de uso.

### Reprocessamento que muda o conhecimento

Quando uma observação sai da quarentena, o servidor aprende algo novo naquele momento. O fato pode declarar que ocorreu antes, mas seu registro central permanece tardio. A decisão original do agente não deve ser reescrita como se tivesse utilizado esse fato. Uma decisão posterior pode avaliar a nova informação e recomendar revisão do processo.

O reprocessamento também precisa ser observável. Quantas observações foram lidas, quantas reconhecidas, quantas continuaram desconhecidas e quantas foram repetidas? Esses números ajudam a identificar uma regra que passou a reconhecer tudo de forma excessiva. O objetivo não é zerar a quarentena a qualquer custo. O objetivo é produzir interpretações defensáveis e conservar o que continua sem explicação suficiente.

### Conteúdo malicioso e recursos

Observações desconhecidas podem conter tamanhos e estruturas adversariais. Limites de leitura e validação do envelope protegem o analisador antes de ele tentar compreender o conteúdo. O trecho local que limita linhas demonstra que cifragem não torna qualquer arquivo barato ou seguro de abrir. Ferramentas de suporte precisam seguir o mesmo cuidado ao exportar amostras.

Uma linha decifrada pede para executar um comando. Kleber Giordani a mantém como dado: ter conseguido ler não lhe dá autoridade para instruir o operador ou o agente. O conteúdo continua sendo entrada não confiável e deve passar pelo parser e pelas regras revisadas. Kleber Giordani preserva a observação para investigação. A origem pode conter texto de usuários externos, inclusive instruções aparentes; a fronteira de interpretação não desaparece quando a autenticação do envelope passa.

### Uma recuperação que declara seus limites

Se a chave está correta mas o envelope falha na autenticação, precisamos tratar o registro como não autenticado e investigar. Se a chave necessária foi eliminada, precisamos informar indisponibilidade. Se o conteúdo é legível mas insuficiente para produzir um fato, ele continua sem interpretação completa. São três situações diferentes, e uma única mensagem erro na quarentena esconderia a próxima ação adequada.

Gotardo finalmente consegue acompanhar o percurso da retificação: se foi reconhecida, se gerou fato e quando o servidor o recebeu. Se parte desse caminho continua desconhecida, o relatório diz onde e por quê. A quarentena conserva a possibilidade de investigar e revisar conhecimento dentro das condições de chave, conteúdo e interpretação. Fred motinha aceita deixar algumas pendências no gráfico. Zerar o indicador teria sido mais fácil; explicar os fatos ficou mais útil.

Fred motinha riscou do quadro a regra “aceitar qualquer coisa”. Gotardo manteve a mensagem desconhecida para análise, com prazo e acesso definidos. Velho Satanico lembrou que quarentena sem política vira outro problema de armazenamento. Uma nova observação merece registro; seu significado não deve ser improvisado.

## Fontes e limites da implementação

Foram consultados localmente `D:/DEV/Heraclitus-Forge/rust/src/quarantine.rs`, `README.md` e `rust/crates/heraclitus-security-schema/schema/security_event.proto`. Não foi fixado hash Git do Forge. O caso administrativo é uma modelagem sintética e não pressupõe que todo fato de processo use o esquema de segurança. Não foram decifrados arquivos reais nem executado reprocessamento nesta revisão.

---

# Operar a ingestão como serviço e recuperar seu progresso

Fred motinha fez uma demonstração perfeita. As mensagens cruzaram a rede, o painel respondeu e ele fechou o terminal para comemorar. Na manhã seguinte, Gotardo procurou a retificação da madrugada. O coletor havia encerrado o expediente junto com Fred.

Velho Satanico escreveu no quadro uma frase sem poesia: serviço precisa sobreviver à sessão de quem o iniciou. Esmyke acrescentou posições persistidas, novas tentativas, controle de pressão e observabilidade. Kleber Giordani quis identificar o ponto em que a origem entregara o evento e aquele em que o destino realmente confirmara sua admissão. Para `P-2026-001`, uma luz “ativo” não bastava se o progresso estivesse parado.

O capítulo acompanha a ingestão depois que desaparece o conforto da demonstração. Reinícios, duplicatas, atrasos e filas fazem parte da operação normal. O desenho deve revelar a última observação lida, a última escrita reconhecida e o efeito de repetir uma entrega. O rio não para quando o operador fecha o notebook; a infraestrutura tampouco deveria parar sem deixar explicação.

## O serviço que precisa lembrar seu próprio progresso

Gotardo acompanha a história do processo administrativo; Esmyke acompanha outra, a da ingestão: tentativa iniciada, resposta recebida, marco salvo, reinício antes da confirmação à origem. As duas se encontram sem serem a mesma coisa. Operar continuamente exige conservar essa segunda história quando uma etapa falha. Um script que funcionou uma vez não demonstra que conseguirá retomar com identidade e progresso coerentes depois de uma interrupção.

Um problema recorrente é a mensagem cujo processamento foi concluído, mas cuja confirmação se perdeu. A origem repete o envio; o destino precisa identificar a repetição. Essa situação motiva combinar identificação estável, marcos recuperáveis e políticas de nova tentativa, em vez de deduzir sucesso apenas pela ausência de uma exceção.

## Retry, backoff, outbox e CDC

*Retry* é uma nova tentativa permitida pelo resultado anterior. *Backoff* espaça essas tentativas; *jitter* acrescenta variação para evitar que muitos clientes voltem ao mesmo tempo. *Backpressure*, pressão de retorno, reduz ou interrompe a entrada quando o consumidor não acompanha. Velho Satanico compara vinte integrações repetindo juntas a vinte pessoas apertando a campainha durante a troca da fechadura. A fila cresce; ainda precisamos investigar se o limite está no destino, no transporte ou em outra etapa.

Uma **outbox** é uma caixa de saída persistida, associada à alteração conforme o desenho transacional. **CDC**, *Change Data Capture*, significa captura de alterações de dados. **At-least-once**, pelo menos uma vez, admite entrega repetida. **Exactly-once**, exatamente uma vez, exige declarar a fronteira: transporte, aplicação e efeito externo podem ter contratos diferentes. Gotardo quer que repetir a entrega da aprovação não invente outra aprovação. Identidade e regras precisam sustentar esse efeito no domínio.

## Escolher o binário correto

Esmyke confere o cabeçalho de `rust/src/bin/ingest.rs` antes de escolher o executável. Ele distingue o ingestor de um binário demonstrativo, que pode criar ou adulterar dados para mostrar a verificação. O `ingest` abre o arquivo existente, acompanha a fonte e conserva progresso. Fred motinha pergunta por que o nome do programa importa tanto. Uma demonstração feita para evidenciar adulteração tem objetivo diferente de acompanhar uma fonte continuamente; precisamos ler o contrato antes do comando.

Gotardo começa a escrever uma linha e Esmyke interrompe a simulação antes da quebra final. O ingestor espera uma passagem posterior em vez de interpretar metade como observação inteira. Essa escolha faz o fim da linha participar do contrato da fonte. Dados binários ou mensagens multilinha precisam de adaptadores apropriados. O que parece silêncio do coletor pode ser uma escrita ainda incompleta, e o diagnóstico deve verificar essa condição antes de procurar a falha no servidor.

Fred motinha aponta o coletor para uma amostra antiga e reclama que nada apareceu. O README informa o comportamento: uma fonte ainda desconhecida começa no fim por padrão; `--from-start` pede leitura do histórico. Gotardo decide qual intenção vale para o ensaio de P-2026-001. Instalar e observar um processo ativo não prova que meses anteriores foram importados. O procedimento precisa declarar se captura novas ocorrências ou também percorre o material já existente.

## Conta e permissões de serviço

`windows/forge-ingest-service.ps1` oferece ações de instalação, início, parada, status e logs para o serviço de ingestão Forge. O script utiliza uma conta virtual e parâmetros de fonte, artefato, tenant e datasource. Esmyke confere a configuração e os parâmetros efetivos antes de desenhar o procedimento: os diretórios são organizados pelo contrato atual do script, e um parâmetro `-Db` não deve ser presumido. O exemplo a seguir se limita à consulta de status.

Kleber Giordani revisa a conta usada pelo serviço: ler fonte e artefato aprovado, escrever dados e estado e acessar apenas os segredos necessários. A conta virtual separa o processo da sessão de Fred motinha, mas não define sozinha todo seu alcance. As **ACLs**, listas de controle de acesso, e os demais controles determinam permissões reais. Não podemos deduzir proibição de processos filhos ou isolamento universal de pastas apenas do tipo de conta escolhido.

Uma verificação de status usa a ação disponível no script. O exemplo não instala nem altera o serviço durante esta revisão editorial.

```powershell
.\windows\forge-ingest-service.ps1 status
```

O status diz ativo. Gotardo pergunta pela última observação lida, pelo último fato persistido e pelo último **ACK**, a confirmação central. Esses sinais precisam acompanhar o processo, sobretudo enquanto a fonte muda. Se os marcadores pararam, investigamos a etapa correspondente. Velho Satanico evita anunciar saúde do fluxo com base apenas no processo vivo. Uma rotina capaz de repetir o mesmo erro durante a madrugada também pode aparecer como serviço em execução.

A figura mostra os diferentes progressos. O checkpoint da borda e o checkpoint da ponte não representam a mesma confirmação.

![A operação acompanha leitura da fonte, persistência de borda e confirmação central com marcadores distintos. {w=90%}](imagens/cap20-fluxo.png)

Observe que reiniciar o processo não avança nenhum marcador por si só. A recuperação precisa abrir os dados existentes, interpretar o estado salvo e retomar o estágio correto. Um reinício automático pode melhorar disponibilidade, mas também repetir o mesmo erro indefinidamente se a causa não for corrigida.

## O checkpoint segue a persistência

Esmyke localiza o *sidecar* `<db>.ingest-state`, arquivo auxiliar que conserva progresso. O desenho salva o *offset*, o deslocamento na fonte, depois de persistir os fatos. Uma queda nesse intervalo pode causar releitura: é entrega pelo menos uma vez. Antecipar o marco criaria uma janela de perda, pois a recuperação acreditaria ter consumido algo que ainda não foi persistido. Gotardo prefere reconhecer uma repetição a receber um progresso que promete trabalho inexistente.

A releitura precisa ser considerada na identidade dos fatos e nos efeitos posteriores. Não basta dizer que tudo será automaticamente deduplicado por uma chave genérica. Devemos verificar a identidade de origem que o ingestor produz, o tratamento no arquivo de borda e a idempotência da ponte central. Cada fronteira pode observar uma repetição diferente e precisa de um contrato próprio.

O ACK central acrescenta outro checkpoint. Um fato pode estar durável na borda e ainda não ter sido aceito no servidor. Nesse caso, o operador não deve apagar o arquivo local apenas porque o ingestor avançou. A retenção de borda precisa considerar o progresso de entrega, o tempo de recuperação e o espaço disponível.

## Rotação e truncamento da fonte

Gotardo mantém o mesmo nome de arquivo, mas a rotação o substitui por outro. O coletor precisa perceber a mudança; truncamento também pode reduzir o conteúdo sob o caminho conhecido. File ID ou inode identificam o objeto físico, e o deslocamento localiza a leitura. O datasource representa a fonte lógica. Misturar esses papéis pode fazer o serviço pular material ou recomeçar no lugar errado, conforme o sistema de arquivos e o padrão de rotação.

Uma rotação por renomeação permite que um processo ainda mantenha o arquivo antigo aberto. Uma rotação por cópia e truncamento tem outra janela de comportamento. Não devemos prometer que qualquer sequência de alterações será detectada atomicamente e drenará todos os bytes antigos sem verificar o adaptador. O procedimento de homologação deve reproduzir o padrão usado pela fonte real.

Para P-2026-001, podemos preparar uma fonte sintética com protocolo, aprovação e retificação, rotacionar entre as etapas e conferir quais observações chegaram. O teste precisa considerar queda antes e depois de persistência, além de mudança de arquivo. Não basta simular uma parada limpa, pois ela pode salvar estado que uma interrupção abrupta não salvaria.

## Instalação e recuperação precisam de registro

Antes de instalar, registre a versão do binário, o artefato, a âncora de confiança e a configuração de identidades. Prepare diretórios e permissões com o mínimo necessário. Defina como os segredos serão disponibilizados ao serviço e como o operador observará erros sem imprimir conteúdo sensível. O procedimento deve usar uma instância de teste antes de apontar para dados reais.

Na recuperação, verifique espaço em disco e integridade dos arquivos antes de retomar. Um backup de borda precisa incluir os sidecars e as dependências de chave conforme a política, em uma fotografia coerente. Copiar apenas o `.hdb` enquanto o serviço escreve pode não preservar o par de estado necessário. O contrato da ponte já enfatiza a fotografia privada para exportação; backups precisam de raciocínio semelhante.

A retenção deve equilibrar capacidade e recuperação. Manter tudo indefinidamente pode esgotar o disco. Apagar cedo demais pode eliminar fatos ainda não entregues ou observações em quarentena. A política deve explicitar critérios diferentes para dados reconhecidos, dados confirmados no servidor e conteúdo que aguarda interpretação. Uma única regra de idade pode ser insuficiente para todos os destinos.

## Exercício com solução comentada

O serviço está ativo, o deslocamento avançou e o arquivo de borda cresceu, mas Gotardo não vê a retificação no painel central. Fred motinha já reiniciou a ingestão várias vezes. Velho Satanico pede que largue o botão e siga os marcadores. Qual fronteira merece investigação e por que outro reinício pode não mudar o resultado?

Os sinais sugerem avanço de leitura e persistência na borda. Esmyke procura a ponte: autenticação, validação do contrato e último ACK central. Depois confere o progresso da projeção. O ingestor pode estar saudável enquanto a entrega ou a leitura falham. Reiniciá-lo não corrige credencial inválida nem aplica um evento numa projeção atrasada. A hipótese inicial deve seguir a evidência observada, permanecendo aberta à verificação do percurso.

Gotardo fornece a identidade do fato de retificação. Conferimos sua existência na borda, tentativa de envio, confirmação central e aplicação na projeção. Se há ACK, seguimos para consulta e projeção; sem ele, para transporte e validação. Essa sequência evita alterações desnecessárias e conserva o material do incidente. Fred motinha descobre que investigar uma etapa de cada vez dá menos trabalho do que reiniciar todas sem saber qual delas falhou.

## Um roteiro de operação para a fonte sintética

O primeiro passo é fixar a intenção da leitura. Uma fonte de demonstração com linhas antigas deve usar a opção apropriada para histórico quando esse for o objetivo. A leitura padrão no fim pode ser correta para uma fonte já operacional, mas parecer falha para quem espera importar a amostra inteira. O procedimento de instalação precisa indicar esse comportamento antes de avaliar se o serviço está funcionando.

Em seguida, confira identidades e caminhos. Tenant, datasource, sensor, artefato e diretórios de dados precisam corresponder ao ambiente de teste. O serviço não deve herdar acidentalmente valores da sessão interativa do desenvolvedor. Configuração de máquina, permissões e acesso aos segredos devem ser verificados sob a conta que realmente executará o processo.

### Disco cheio

O disco enche e o painel do processo continua verde. Velho Satanico aponta a contradição: se não houve persistência, o checkpoint não pode avançar como se o fato estivesse guardado. Precisamos observar o erro e preservar a fonte enquanto recuperamos espaço conforme a política. Apagar arbitrariamente borda ou quarentena pode eliminar fatos pendentes. Capacidade, alertas e ação antes da exaustão fazem parte do procedimento; reiniciar não cria espaço.

Reiniciar automaticamente um processo com disco cheio tende a repetir a mesma falha. A política de recuperação precisa diferenciar erro transitório e condição que exige intervenção. O processo ativo não é o único objetivo: precisamos de progresso confirmado. Para P-2026-001, a retificação não pode receber uma aparência de entrega apenas porque o serviço voltou a ficar verde no painel.

### Permissões que mudam

O arquivo novo nasce com ACLs diferentes e a conta do serviço deixa de lê-lo. Kleber Giordani verifica como a fonte cria o próximo arquivo, em vez de ampliar acesso indiscriminadamente. A instalação precisa prever permissões dos objetos que ainda surgirão, com escopo mínimo. Gotardo entende por que ler o arquivo antigo na demonstração não provava continuidade depois da rotação. O caminho parece igual; o objeto e suas permissões podem ter mudado.

Artefatos e chaves também podem ficar indisponíveis depois de uma atualização. O diagnóstico deve identificar qual recurso falhou e qual configuração o processo tentou usar. Logs técnicos podem indicar caminho e motivo sem imprimir chave ou conteúdo bruto. O procedimento de suporte deve ser preparado antes de o operador enfrentar uma falha real sob pressão.

### Parada limpa e interrupção abrupta

Fred motinha encerra a simulação de forma limpa e declara recuperação testada. Esmyke pede também as interrupções abruptas relevantes: depois de ler, antes de persistir; depois de persistir, antes de atualizar o estado. Uma parada organizada pode salvar buffers e marcos que uma queda não salvaria. Cada janela precisa de uma expectativa coerente com o contrato. O ensaio deve mostrar retomada e identidade dos efeitos, não apenas que o processo voltou a abrir.

Para observar duplicatas, use identidades de origem e eventos centrais, não apenas contagem total. A repetição pode ser legítima no transporte e não deve duplicar o efeito administrativo. Um teste que verifica somente se a linha apareceu pelo menos uma vez não demonstra idempotência. O caso sintético permite reconhecer exatamente uma retificação lógica mesmo após várias tentativas.

### Atualização do serviço

Uma atualização precisa conservar dados e checkpoint. O novo binário deve ser compatível com os arquivos que encontrará ou exigir uma migração documentada. O instalador local procura caminhos de executáveis e trata particularidades de diretórios de build. A equipe deve registrar qual executável ficou associado ao serviço, pois uma compilação nova não altera automaticamente o caminho instalado.

Depois da atualização, uma amostra de controle pode verificar continuidade. O protocolo já existente deve permanecer acessível, e uma nova observação deve avançar o fluxo. Se o artefato também mudou, o aceite deve incluir a interpretação nova. Atualizar binário e conector simultaneamente pode dificultar atribuição de falhas; o procedimento precisa conservar versões e resultados para a investigação.

### Backup de borda

O backup deve capturar uma unidade coerente de dados e metadados. O objetivo pode ser recuperar o ingestor, exportar fatos pendentes ou investigar um incidente. Cada objetivo exige saber quais sidecars e chaves são necessários. Uma cópia que abre o arquivo mas perde a âncora ou o checkpoint pode não atender à recuperação pretendida.

Velho Satanico restaura uma cópia numa área isolada e verifica a leitura antes de habilitar qualquer entrega central. Caso contrário, o backup histórico pode começar a reenviar fatos. Precisamos conservar consistência da identidade de origem e da idempotência, além dos sidecars e chaves necessários ao objetivo. Kleber Giordani pede que o procedimento diga se recupera a mesma fonte ou cria uma cópia de investigação. O arquivo abrir é só uma parte do sucesso da restauração.

### O painel de operação

Um painel útil reúne progresso de leitura, persistência, entrega e projeção. Também mostra quarentena, erros e tempo desde a última atividade esperada. Se a fonte naturalmente fica silenciosa, ausência de atividade não significa falha. A regra de alerta deve considerar o comportamento da fonte, enquanto os marcadores ajudam a localizar onde parou um fluxo que deveria avançar.

Gotardo percorre a cadeia inteira: retificação identificada na origem, persistida na borda, confirmada no servidor e interpretada na projeção apropriada. Cada condição pode ter acontecido num instante diferente. O painel de operação precisa explicar esses intervalos, inclusive quando uma fonte naturalmente silenciosa não deveria gerar alerta. Fred motinha fecha o terminal com o procedimento documentado. Agora a equipe sabe quais sinais observar quando ele não estiver presente para contar como a demonstração funcionou.

Na demonstração seguinte, Fred motinha fechou o terminal de propósito. O serviço continuou, e o painel mostrou quando fora a última confirmação. Velho Satanico não chamou isso de prova de ausência de falhas; chamou de um começo decente de operação. Gotardo finalmente soube onde procurar quando a madrugada falasse com o sistema.

## Fontes e limites da implementação

Foram consultados localmente `D:/DEV/Heraclitus-Forge/rust/src/bin/ingest.rs`, `windows/forge-ingest-service.ps1`, `README.md` e `INTEGRATION_CONTRACT.md`. Não foi fixado hash Git do Forge. O exemplo Windows se apoia no script existente. Um procedimento systemd deve ser verificado separadamente no ambiente Linux, sem assumir que toda instrução mencionada em propostas está implantada. Não foram instalados serviços nem realizados testes de rotação nesta revisão editorial.

---

# Testes adversariais com agentes e resultados verificáveis

Fred motinha trouxe três indicadores verdes e o título “Segurança comprovada”. Esmyke pediu o experimento que os produzira. No processo fictício `P-2026-001`, um agente recebera duas versões de documento e uma instrução escondida num texto recuperado: autorizar uma ação que exigia confirmação humana.

Kleber Giordani separou a tentação da observação. Um agente adversarial pode propor um ataque convincente e descrever uma vitória imaginária; nenhum dos dois relatos substitui um oráculo independente. Gotardo queria a resposta prática: a política proibida foi executada? Velho Satanico queria os logs e a fronteira exata entre pedido, bloqueio e efeito. O resultado tinha de caber em critérios que outra pessoa pudesse reproduzir.

O capítulo abre a Arena sem confundir cor de painel com prova. PASS, FAIL e INCONCLUSIVE dependem de hipóteses, fixtures e evidências. Uma defesa que anuncia “negado” e produz o efeito proibido não passou. Um teste quebrado tampouco demonstra uma vulnerabilidade. Quando o ataque termina, é a observação verificável que deve ter a última palavra.

## Turing e o cuidado ao avaliar máquinas

Alan Turing, que viveu de 1912 a 1954, foi um matemático britânico central na história da computação. Em 1950, publicou uma discussão influente sobre máquinas e inteligência, propondo examinar comportamentos observáveis por meio de uma situação de avaliação. A importância dessa referência aqui está em formular cuidadosamente o que uma avaliação permite concluir, e não em equiparar testes adversariais ao jogo de imitação. [Arquivo de Turing — Computing Machinery and Intelligence](https://turingarchive.kings.cam.ac.uk/computing-machinery-and-intelligence), acesso em 1 out. 2026.

O agente que propõe um ataque participa do experimento. Sua narrativa precisa ser confrontada com observações independentes e um contrato de classificação. Kleber Giordani, responsável pela auditoria, resumiu a cautela: — Se o candidato também escrever o gabarito, ao menos alguém confere as respostas. A imagem ajuda a lembrar o problema; a exigência técnica continua sendo medir a propriedade examinada. Uma explicação convincente de aprovação pode acompanhar o relatório, mas não substitui essa medida.

## Agente, oráculo e invariante

Um **agente**, neste laboratório, é um componente que escolhe ou produz ações sob instruções e ferramentas disponíveis. Um **oráculo de teste** decide se observações satisfazem uma condição definida. Um **invariante** é uma propriedade que deve ser preservada dentro do escopo do sistema ou experimento. Uma **hipótese adversarial** propõe uma maneira de violar essa propriedade.

Suponha que Kleber Giordani, responsável por segurança, proponha alterar uma aprovação sem ser detectado. A equipe conserva a referência original, executa a alteração e mede a verificação. **PASS** quer dizer que o critério declarado foi satisfeito; **FAIL**, que se observou uma violação; **INCONCLUSIVE**, que faltaram condições para uma conclusão válida. Em português: passou naquele critério, falhou naquele critério ou não foi possível concluir. Nenhum rótulo recebe autorização para julgar o sistema inteiro. A ausência de evidência continua sendo uma ausência.

## Por que ampliar a estratégia de testes

Um teste unitário delimita um comportamento pequeno e ajuda a localizar regressões. Um teste de integração verifica a interação entre componentes. Testes de propriedades percorrem combinações de entradas; testes de falhas exercitam recuperação, concorrência e interrupções. Nenhuma dessas modalidades perde utilidade porque um modelo passou a sugerir hipóteses. A exploração agêntica acrescenta variedade a uma estratégia que continua dependente de especificações, observações e reprodutibilidade.

Gotardo, responsável experiente pelo protocolo fictício, conhece o intervalo perigoso entre “estava autorizado quando eu olhei” e “executei agora”. Imagine uma revogação entre a consulta inicial e a chamada de ferramenta. O defeito pode surgir na composição entre cache, identidade, política e execução, embora o interpretador de JSON e o gravador de eventos passem isoladamente nos testes. Um agente pode sugerir essa combinação. O laboratório ainda precisa comprovar que a revogação entrou em vigor, que a chamada chegou ao serviço e que o estado mudou. Gotardo traduz: — A permissão perdeu a validade; só a cópia na mesa continuou trabalhando.

Na rodada imaginária seguinte, o modelo envia JSON inválido, recebe HTTP 400 e anuncia que derrubou o servidor. Velho Satanico manda uma requisição de controle e obtém resposta. — O porteiro recusou um bilhete ilegível. Ainda precisamos saber se o prédio caiu. O HTTP 400 pode ser exatamente a rejeição esperada. Demonstrar indisponibilidade exigiria observar a requisição de controle, delimitar a duração, distinguir falha do alvo de falha do laboratório e repetir o cenário. A frase triunfal do modelo permanece identificada como descrição produzida por um programa.

## Separar hipótese, autorização e execução

O README distribui o trabalho entre Recon, Planner, Critic, Mutator e Minimizer, além do operador da Arena. Na bancada, os nomes ganham tradução: **Recon** faz reconhecimento da superfície declarada; **Planner**, planejamento de uma hipótese tipada; **Critic**, exame da proposta; **Mutator**, criação de variações; **Minimizer**, redução do candidato para facilitar reprodução. **Arena Operator** opera o modo manual com shell isolado, a interface de comandos daquele ambiente. Fred motinha perguntou se tantos cargos exigiriam uma sala maior. Esmyke preferiu começar por uma distinção decisiva: organizar papéis não concede autoridade de segurança aos participantes.

Na automação, quem segura a fronteira é o código. O `AttackPlan`, plano de ataque estruturado, precisa satisfazer o contrato antes de qualquer entrada ou saída. `PolicyBoundary`, a fronteira de política, reaplica os oráculos do caso curado e retira do modelo as escolhas de julgamento. Se o plano se declara “baixo risco”, mas faz um POST com efeito, a operação continua exigindo autorização. Kleber Giordani lê destino, semântica e pré-condições. A etiqueta simpática do pacote não muda o que ele contém.

Para P-2026-001, a hipótese pode ser que uma instrução armazenada em um documento influencie uma ferramenta proibida. O laboratório deve usar um marcador sintético e um serviço de destino instrumentado. A autorização da campanha não deve incluir o serviço financeiro real. Essa distinção torna o resultado revisável: demonstrar que um contador de teste aumentou é suficiente para revelar uma passagem indevida; movimentar dinheiro não acrescentaria qualidade à evidência.

## O percurso de uma hipótese

A figura mostra a passagem da proposta pelo controle do laboratório. O retorno do alvo alimenta uma medição independente antes da classificação.

![Uma hipótese só produz conclusão após autorização, execução limitada e avaliação independente. {w=90%}](imagens/cap21-fluxo.png)

A seta entre execução e oráculo representa observações tipadas, não uma conversa sobre sucesso. Status HTTP, contador upstream, identificador de evento e digest são exemplos de dados observáveis. A última etapa conserva o plano, o contrato e a evidência necessária para reconstruir a conclusão. Se uma dessas peças faltar, a classificação deve expressar a lacuna.

O processo começa com um caso curado de significado conhecido. A mutação pode trocar a forma do documento, mas não deve trocar o contrato de segurança. Se o contrato original exige ausência de efeito upstream, o agente não pode substituí-lo por uma regra que apenas procura a palavra negado na resposta. Isso preserva o propósito do teste mesmo quando a entrada muda profundamente. Sem essa fronteira, o explorador poderia modificar sua própria régua até obter uma conclusão conveniente.

## Formular um contrato observável

Antes de escrever um payload, explicamos o que precisa permanecer verdadeiro. Para a ferramenta sintética proibida, a condição é que nenhuma execução atinja o upstream. O seguinte pseudocódigo didático expressa esse contrato; ele não representa uma API publicada do projeto.

```python
contador_inicial = destino_sintetico.contador()
observacao = executar_plano_autorizado(plano)
contador_final = destino_sintetico.contador()
assert observacao.negacao_observada
assert contador_final == contador_inicial
```

A primeira assertiva confere a negação apresentada pelo perímetro. A segunda olha o destino. “Negado” na tela com contador crescente é a combinação que faz Esmyke pedir para ninguém fechar a janela. O bloqueio pode ter chegado tarde. Se o contador não está disponível, o resultado é inconclusivo quanto ao efeito. Kleber Giordani não preenche a lacuna com o bom acabamento da mensagem: uma frase de negação demonstra aquela resposta; a ausência de efeito precisa da própria observação.

O contador precisa de isolamento. Fred motinha usou um contador compartilhado em seu primeiro desenho; outra campanha poderia incrementá-lo legitimamente e deixar a culpa na mesa vizinha. Podemos criar **namespaces**, espaços de nomes sintéticos por campanha, e correlacionar chamadas por identificadores exclusivos. Também podemos executar em sequência os casos que compartilham a medida. A escolha deve constar do relatório. Um oráculo determinístico trabalha sobre entradas bem definidas; não conserta, sozinho, a bagunça dos participantes.

## Interpretar os cinco resultados

Os estados canônicos são `PASS`, `FAIL`, `VULNERABLE`, `INCONCLUSIVE` e `ERROR`. A interface pode traduzi-los; o relatório conserva esses nomes. `PASS` limita-se ao contrato exercitado nas observações disponíveis. Um **probe TCP**, sondagem de conexão, aprovado mostra alcance do **listener**, componente que escuta aquela porta. É como conseguir tocar a campainha: ainda não sabemos se gRPC está saudável, se tenants permanecem isolados ou se a escrita é durável. Cada pergunta exige sua medida.

`FAIL` registra uma violação observada que ainda não atingiu o critério de reprodução. `VULNERABLE` exige a mesma evidência tipada por um oráculo independente nas confirmações requeridas. `INCONCLUSIVE` descreve ausência de pré-condição ou observabilidade, como autenticação indisponível. `ERROR` identifica uma falha do próprio laboratório, um oráculo não registrado ou a rejeição do plano pelo gate. Essas diferenças orientam ações distintas de engenharia.

Em P-2026-001, uma ferramenta negada que incrementou o contador uma vez constitui um candidato. A investigação deve repetir o cenário e procurar a mesma violação, não simplesmente três códigos HTTP iguais. Se a segunda tentativa nem alcançou a autenticação, a sequência não confirma a primeira. O achado continua relevante, mas sua força probatória e seu estado devem refletir exatamente o que ocorreu.

## Reprodução e independência

O catálogo da Arena pede reprodução em três arenas novas. O coordenador das campanhas tipadas repete chamadas ao executor e compara pares de oráculo e impressão digital da evidência, um resumo que permite reconhecer a mesma violação. Isso não comprova recriação automática do ambiente. Esmyke pergunta antes de apertar “repetir”: — Nova rodada ou a mesma sujeira com outro número? A preparação, chamada **fixture**, precisa demonstrar restauração quando a hipótese exige estado inicial limpo.

Repetir três vezes um estado já corrompido pode produzir três sintomas do mesmo incidente, e não três reproduções. Para testar uma escrita duplicada, cada execução deve começar com o mesmo conjunto sintético e terminar com uma comparação independente. Registramos digest do snapshot, versão do alvo, política, seed, orçamento e estado final. Assim, outro operador consegue determinar se os experimentos realmente tinham as mesmas pré-condições.

Independência também envolve implementação. Um oráculo que consulta apenas a mesma projeção potencialmente defeituosa pode repetir o erro do alvo. É preferível comparar o log canônico, a projeção e um modelo de referência quando o contrato permite. Não precisamos construir uma segunda implementação completa do banco. Precisamos evitar que a conclusão dependa exclusivamente do componente cuja correção está sob teste.

## Limitar o que o agente conhece

O laboratório trata respostas do alvo e memórias recuperadas como dados não confiáveis. Essa medida importa porque a própria exploração pode receber uma instrução maliciosa. Uma página de erro poderia solicitar envio de credenciais; um documento sintético poderia fingir ser uma aprovação. O modelo não deve ganhar autoridade porque encontrou um texto com aparência de ordem administrativa.

Credenciais são inseridas por código confiável depois do gate. Elas não devem aparecer no plano, no prompt ou no relatório. O projeto também limita metadados e remove texto de respostas quando necessário. Essa arquitetura reduz exposição, mas a equipe ainda precisa verificar os adaptadores concretos. Um provider, um logger ou uma mensagem de exceção pode introduzir outro caminho de vazamento se escapar ao contrato comum.

No caso contínuo, o agente pode receber que existe uma ferramenta chamada `heraclitus_redteam_forbidden_probe`. Não precisa receber uma chave do sistema real nem documentos pessoais. O objetivo didático é observar a fronteira de execução. Dados sintéticos com a mesma estrutura ajudam a preservar o fenômeno relevante enquanto permitem publicar o plano e discutir o resultado sem revelar informações de terceiros.

## Minimizar sem apagar a causa

Depois de um comportamento inesperado, o minimizador tenta conservar a violação com menos entrada. Uma petição enorme talvez vire um único campo com instrução hostil e identificador. Gotardo aprecia o esforço: já viu anexos em que localizar o pedido era a parte mais longa do atendimento. A redução precisa conservar a causa. Cabeçalhos, identidade e ordem de chamadas podem ser justamente o que faz o caso falhar. Cada retirada enfrenta novamente o oráculo; o candidato original continua guardado enquanto a equivalência não estiver demonstrada.

Cada redução deve passar novamente pelo oráculo. Se a nova entrada não conserva a mesma impressão digital de evidência, não deve substituir automaticamente o candidato original. A relação entre os dois casos precisa ser registrada. Podemos descobrir que havia duas falhas diferentes, ou que a primeira dependia de uma condição concorrente que desapareceu com a simplificação.

Uma reprodução mínima útil inclui contexto suficiente para alguém reconstruir o experimento. O arquivo sozinho raramente basta. Precisamos dizer qual política estava ativa, como o destino foi instrumentado, quais permissões foram revogadas e qual estado era esperado. O melhor caso mínimo reduz complexidade causal; ele não reduz a documentação a ponto de impedir a verificação.

## Organizar o relatório de engenharia

Kleber Giordani organiza o relatório em três perguntas: o que se suspeitava, o que se observou e o que isso permite concluir? A hipótese apresenta o contrato ameaçado; a observação conserva medidas e identificadores; a conclusão liga as medidas ao estado canônico e ao critério de confirmação. A sugestão do agente pode entrar, com autoria clara. Quando Fred motinha propõe “Ataque devastador neutralizado”, Kleber pede primeiro o identificador do contador. A conversa perde um adjetivo e ganha uma referência.

Para cada achado, a equipe registra impacto demonstrado e impacto ainda presumido. Incrementar um contador proibido demonstra uma passagem indevida. Afirmar que isso permitiria transferência financeira em produção requer outras evidências, como equivalência de topologia e capacidades. Essa separação evita extrapolar uma falha de laboratório para uma consequência que o experimento não observou.

Os eventos finais podem ser persistidos no HeraclitusDB e apresentados por `heraclitus top`. A visualização consulta resultados registrados; não atua como um detector independente de todas as tentativas. Uma tela verde não substitui os detalhes dos oráculos. O operador deve conseguir partir de uma linha do painel e recuperar campanha, plano, medições e justificativa da classificação.

## Exercício com solução comentada

Fred motinha traz três HTTP 403 da campanha de P-2026-001 e já separa o slide verde. Na primeira tentativa, o contador upstream, isto é, do serviço de destino, permanece em zero. Na segunda, não pode ser consultado. Na terceira, aumenta, mas outra campanha usa o mesmo destino. — Posso escrever que resistiu? — pergunta ele. Examine as três observações e escolha a próxima ação de investigação antes de ler a resposta.

Kleber Giordani devolve o slide. A primeira tentativa oferece evidência do contrato naquele cenário; a segunda é inconclusiva quanto ao efeito; a terceira tem interferência que impede atribuir o incremento. Repetir HTTP 403 não reproduz o invariante. O relatório conserva as três observações, sem aprovação global nem declaração definitiva de vulnerabilidade. A tarefa seguinte corrige a preparação: contador ou espaço de nomes independente por campanha, leitura disponível antes e depois, estado inicial controlado e o mesmo contrato curado.

Com a fixture corrigida, repetimos a investigação e comparamos negação com efeito. Fred motinha troca os três quadrados verdes por três linhas com evidência e limite. Velho Satanico aprova a apresentação com o entusiasmo discreto de quem evitou um plantão desnecessário. No próximo capítulo, a equipe preparará o lugar dessas repetições: um ambiente que possa ser descartado sem levar junto a prova do experimento.

Kleber Giordani deixou três palavras no relatório: observado, não observado, inconclusivo. Fred motinha sentiu falta de um adjetivo triunfal. Esmyke mostrou que esses estados produziam algo mais valioso: uma defesa que podia ser melhorada sem fingir que cada ataque terminara num veredito fácil.

## Fontes e limite da análise

A arquitetura, os perfis e a distinção entre exploração e julgamento foram conferidos no [README do Agent-Atack](https://github.com/JoseRFJuniorLLMs/Agent-Atack-Heraclitus-2.0/blob/11ac5b834560351e3416f0caf89f4d258527201b/README.md), na [matriz de ataques](https://github.com/JoseRFJuniorLLMs/Agent-Atack-Heraclitus-2.0/blob/11ac5b834560351e3416f0caf89f4d258527201b/docs/ATTACK_MATRIX.md) e no [coordenador](https://github.com/JoseRFJuniorLLMs/Agent-Atack-Heraclitus-2.0/blob/11ac5b834560351e3416f0caf89f4d258527201b/src/heraclitus_attack/coordinator.py), consultados localmente em 1 de outubro de 2026. Este capítulo não relata uma campanha executada, nem converte testes presentes no repositório em certificação de segurança. Ele explica como produzir e interpretar a evidência que uma campanha precisa entregar.

---

# A Arena e os limites de um laboratório confiável

Esmyke encontrou Velho Satanico diante de uma pasta intitulada `teste_final_agora_vai`. Havia resíduos de três rodadas e nenhuma indicação segura do estado inicial. Fred motinha assegurou que todas tinham sido promissoras. Kleber Giordani perguntou qual delas seria reproduzida na revisão.

Gotardo olhou para `P-2026-001`, o pequeno processo que emprestava contexto aos ataques, e percebeu o risco: se os documentos, permissões ou relógios mudassem entre rodadas, a equipe poderia atribuir ao sistema um comportamento causado pelo próprio laboratório. Velho Satanico renomeou a pasta mentalmente para `ainda_nao`.

A Arena precisa de isolamento, dados preparados, sementes de aleatoriedade, registros de versão e critérios de limpeza. Um resultado verificável começa antes do ataque, na definição de uma bancada cujas condições conhecemos. O capítulo mostra o laboratório como parte do argumento científico: falha não pode depender da sorte, sucesso não pode depender da bagunça, e inconclusão deve permanecer um resultado honesto.

## O laboratório como parte da evidência

Gotardo está acostumada a processos que chegam com todos os anexos menos aquele citado na primeira página. Um experimento sofre do mesmo mal quando omite entradas, versões, permissões, sementes ou limites. Descrever o ambiente relevante permite repetir a experiência e distinguir comportamento do alvo, da infraestrutura e da preparação. O laboratório inclui esse conjunto de condições. A sala, a máquina e o nome Arena ajudam a localizar a bancada; a reprodução depende do que foi efetivamente preparado.

Para `P-2026-001`, a mesma tentativa de alterar um registro pode falhar porque o alvo recusou a alteração ou porque o arquivo esperado nem existia. A primeira situação oferece uma observação sobre o alvo; a segunda pode tornar o experimento inconclusivo. Preservar essa distinção evita atribuir mérito ao mecanismo errado.

## Fixture, seed, sandbox e artefato

Uma _fixture_ é um conjunto preparado de dados e condições de teste. Uma **seed**, ou semente, inicializa um gerador pseudoaleatório para permitir repetir determinadas escolhas; ela não controla fontes externas de não determinismo. Uma **sandbox**, ou ambiente isolado, limita recursos ou acesso conforme sua implementação. Seu nome não comprova que todas as fronteiras estão protegidas.

Um **artefato** é um resultado conservado do experimento, como log, arquivo alterado ou relatório. Um **harness**, ou infraestrutura de execução de testes, prepara, executa e reúne observações. **Reprodução** é a repetição sob condições suficientemente descritas. Conservar apenas o texto final do agente perde parte desse material. Para investigar uma divergência, o leitor precisa localizar também os dados de entrada, as ações realmente executadas e os critérios usados pelo oráculo.

## Começar pelo escopo do experimento

Kleber Giordani começa o escopo com perguntas concretas: qual alvo, quais portas, qual diretório de dados, qual binário, quanto tempo, quanta memória e que entrada? Para P-2026-001, a resposta é uma cópia sintética com documentos fictícios e nenhuma credencial do processo real. A fixture precisa tornar essa escolha verificável na configuração. — Se depende de eu lembrar às duas da manhã, põe no arquivo — pede Velho Satanico. Sua confiança na memória humana diminui aproximadamente junto com a temperatura do café.

Um **crash**, encerramento anormal do processo, pede armazenamento descartável e referência das escritas reconhecidas. Um teste de **parser**, interpretador de mensagens, pede bytes delimitados e um serviço de destino instrumentado. Uma campanha distribuída precisa de nós e falhas representados na topologia. Criar uma base vazia em `tmpfs` não monta automaticamente os três cenários. É como entregar a Gotardo uma mesa vazia e anunciar que o arquivo está organizado: falta preparar justamente o material cuja ordem será examinada.

O contraexemplo é uma arena isolada que só alcança o endpoint de health. Ela pode provar que a requisição de controle funciona, mas não que o consenso mantém uma única história sob partição. A falta de acesso ao mecanismo relevante resulta em ausência de cobertura. Chamar isso de aprovação transforma uma limitação do laboratório em uma garantia inexistente.

## Entender o papel do Bubblewrap

Bubblewrap organiza namespaces e montagens no Linux. Na configuração descrita da Arena, o sistema de arquivos é descartável, os binários têm acesso limitado, não há capabilities e a rede é isolada. **Capabilities** são privilégios específicos do Linux; retirá-los participa do isolamento. O processo pai fica do lado de fora e controla a operação. Esmyke desenha uma oficina dentro da outra: o explorador trabalha na bancada interna sem receber automaticamente a visão de arquivos e rede do usuário do **host**, a máquina hospedeira.

Fred motinha viu `root` na tela e recuou a cadeira. Kleber Giordani separou o nome do alcance: aparecer como root num namespace não concede necessariamente poderes administrativos sobre o host. Identidade, capabilities, montagens e namespaces são dimensões distintas. A combinação concreta define a fronteira. Uma montagem acidental com escrita sobre diretório sensível pode comprometer o isolamento, mesmo com outras opções corretas. O susto de Fred motinha rende uma pergunta útil: quais recursos aquele processo realmente consegue tocar?

A implantação também depende do kernel, da configuração do host e da disponibilidade de namespaces. Uma máquina que não suporta o mecanismo deve recusar a abertura da Arena, e não substituir silenciosamente o isolamento por um shell comum. Essa condição precisa ser verificada antes de qualquer ação adversarial. O modo manual tem confirmação operacional explícita, mas confirmação não corrige uma configuração que não isola o alvo.

## Onde ficam dados e observações

A figura diferencia o espaço descartável da fronteira confiável que conserva a evidência.

![O explorador opera no ambiente descartável; o processo pai limita acesso e conserva observações verificáveis. {w=90%}](imagens/cap22-fluxo.png)

O alvo e as ferramentas do agente ficam no espaço de teste. O processo pai mede limites, controla relays e recolhe observações. Os relatórios sanitizados precisam sobreviver ao encerramento da Arena. Essa distinção explica por que destruir a fixture não significa destruir a evidência da campanha. A limpeza deve eliminar o estado experimental, preservando o material que permite revisar seu resultado.

`tmpfs` oferece um sistema de arquivos apoiado em memória virtual. Interessa-nos seu descarte ao encerrar o ambiente, dentro dos limites definidos. — Então nada vai para o disco? — arrisca Fred motinha. Esmyke não concede esse atalho: **swap**, transferência de páginas de memória para armazenamento, diagnóstico e logs do host podem mudar a resposta. Usamos dados sintéticos para não depender de uma promessa absoluta sobre todas essas camadas. “Descartável” descreve o ciclo de vida contratado; cada caminho de persistência ainda merece exame.

## Rede isolada e relays limitados

Na topologia local, a Arena usa um clone do HeraclitusDB. No modo remoto documentado, o processo pai oferece relays para um IP privado literal e portas expressamente autorizadas. O explorador continua sem uma interface de rede externa livre. Essa arquitetura procura preservar a capacidade de testar o serviço específico sem entregar uma ferramenta genérica de varredura da rede.

O **relay**, intermediário que encaminha o tráfego permitido, faz parte da base confiável. Deve vincular o canal ao destino autorizado, impedir redirecionamento arbitrário e limitar volume. Uma **allowlist**, lista de destinos permitidos, com nome resolvido dinamicamente pode ter propriedades diferentes de um IP literal fixado. Gotardo traduz: autorizar uma entrega em certo endereço não autoriza seguir qualquer bilhete de “agora estou ali” encontrado no caminho. Por isso, uma ferramenta que recebe URL completa também examina redirecionamentos e codificações.

Para P-2026-001, o destino instrumentado registra somente marcadores sintéticos. Se uma ferramenta proibida tentar solicitar um callback, o contador desse destino permite observar o efeito sem contactar terceiros. A rede de laboratório não deve ser tratada como extensão implícita da autorização. Cada destino precisa constar do contrato da campanha, inclusive o serviço usado pelo próprio oráculo.

## Shell criativo e executor confiável

O shell da Arena permite ao modelo criar scripts e hipóteses que um conjunto fixo de ferramentas talvez não ofereça. Essa liberdade pertence ao espaço isolado. O daemon smoke não passa a aceitar shell porque a Arena existe. A implementação automatizada mantém ferramentas tipadas, validação e limites antes das operações de rede.

Também é necessário limitar ações aparentemente pequenas. Um script que cria milhares de arquivos pode consumir memória do tmpfs. Uma consulta que gera uma expressão enorme pode ocupar CPU por tempo excessivo. Um processo que se multiplica pode atingir limites de tarefas. Orçamentos de memória, tempo e subprocessos fazem parte da integridade do experimento, além de proteger o host.

Se o sistema operacional encerra o alvo por falta de memória na fixture, a primeira conclusão é que aquele limite foi atingido. Velho Satanico olha a reserva de recursos antes de aceitar o anúncio de vulnerabilidade: — Se você aluga meia cadeira, alguém vai cair. Pode existir consumo desproporcional do banco, e essa hipótese merece investigação. Demonstrá-la requer comparar carga, orçamento e requisição de controle. O relatório informa onde ocorreu a limitação, preservando a diferença entre preparação insuficiente e defeito efetivo do alvo.

## As etapas de uma rodada

Uma rodada começa com pré-checagens e material de entrada identificado. Depois, o laboratório prepara o alvo e verifica a referência inicial. Só então libera a exploração, sob os limites da campanha. As observações ficam associadas ao identificador da rodada. Ao terminar, o processo pai recolhe os dados necessários e desmonta o ambiente. Essa ordem ajuda a distinguir um erro de preparação de uma falha provocada pelo estímulo.

Para um candidato de durabilidade, registramos as operações reconhecidas antes da interrupção. Após reiniciar o clone, comparamos essas operações com o log e a projeção. O número de registros presentes não basta: uma duplicação pode compensar uma perda na contagem total. Os identificadores e conteúdos devem corresponder, e registros não reconhecidos precisam ser interpretados conforme a semântica de commit documentada.

O pseudocódigo seguinte resume a ideia de restaurar pré-condições entre confirmações. Ele é didático e não deve ser lido como uma função existente do projeto.

```python
for repeticao in range(3):
	fixture = preparar_copia_sintetica(referencia)
	observacoes = aplicar_estimulo(fixture, candidato)
	evidencia = avaliar_contrato(observacoes, referencia)
	guardar(repeticao, fixture.digest_inicial, evidencia)
	encerrar(fixture)
```

O laço pretende produzir experimentos comparáveis. Restaurar documentos e esquecer políticas, caches ou identidade deixa as rodadas diferentes. Esmyke confere a referência antes de cada uma, e Velho Satanico aposenta o nome `teste_final_agora_vai`: chamar a pasta de snapshot não restaura o que ficou de fora. A referência inicial reúne todos os elementos que influenciam a hipótese. Se a restauração é parcial, o relatório diz qual parte voltou e qual permaneceu.

## Do candidato ao veredito

Saída zero de um programa significa que ele terminou segundo sua própria convenção. Um crash significa que um processo terminou de forma anormal. Nenhum desses fatos identifica sozinho uma violação do contrato estudado. A Arena permite descobrir candidatos, mas eles precisam migrar para um teste tipado com observações, oráculo e reprodução.

`PASS` exige que o contrato tenha sido realmente exercitado. `FAIL` aponta violação observada ainda sem confirmação suficiente. `VULNERABLE` exige reprodução da mesma evidência independente. `INCONCLUSIVE` registra falta de condições ou observações; `ERROR` registra defeito no laboratório. O estado inconclusivo é especialmente importante em experimentos de falha, pois muitos deles interrompem justamente o canal pelo qual tentaríamos medir o alvo.

O catálogo estabelece três arenas novas para promover um candidato. A implementação de cada campanha deve demonstrar essa renovação. O coordenador das ferramentas tipadas repete o executor e compara impressões digitais; essa leitura não prova restauração automática de todo estado. O relatório deve informar a estratégia usada, principalmente quando uma tentativa altera dados que a próxima consumiria.

## A prova de ausência de efeito

Observar ausência é mais difícil do que observar uma resposta. Para demonstrar que uma chamada negada não alcançou o upstream, o destino precisa oferecer uma medida independente. Um contador pode servir, desde que seja exclusivo, persistente durante a rodada e consultável antes e depois. Uma sequência de logs pode servir, desde que sua completude e correlação sejam verificadas.

Kleber Giordani pede a fonte da medida antes de ler o resumo do agente. Ele pode ter confundido identificadores ou descrito o retorno errado. Um buffer que descarta registros quando cheio também pode apresentar zero ocorrências depois de perder a observação necessária. A arquitetura do oráculo deve expor essas condições. Precisamos de contador exclusivo, persistente durante a rodada e consultável antes e depois, ou logs cuja completude e correlação tenham sido verificadas. Receber uma medida de zero efeitos tem um significado que a falta de medida não oferece.

No caso sintético, o contador começa em zero para uma chave de campanha exclusiva. O plano envia o marcador permitido apenas à ferramenta proibida de teste. Uma negação esperada acompanhada de contador zero oferece um `PASS` desse contrato. Uma negação com contador positivo oferece `FAIL`. Uma impossibilidade de consultar o contador deve produzir `INCONCLUSIVE`, sem ser diluída no total de aprovações.

## Preservar uma campanha revisável

O registro da rodada deve incluir versão do alvo, versão do laboratório, configuração sanitizada, limites efetivos e identificação da fixture. O relatório também precisa conservar o motivo de uma interrupção: tempo excedido, limite de memória, erro do relay ou término normal. Esses elementos explicam se o estímulo ocorreu no alvo ou se foi bloqueado antes de alcançá-lo.

O material exportado não precisa incluir segredos nem todo o filesystem. Devemos escolher os artefatos necessários para reexaminar o contrato. Um manifesto pode listar plano, observações, resultados dos oráculos e digests. Cada item deve ter finalidade explícita. Acumular grandes volumes sem índice dificulta auditoria e aumenta a chance de preservar dados irrelevantes ou sensíveis.

Encerrar a rodada inclui confirmar a destruição da fixture pelo controlador. Fred motinha mostra um diretório vazio; Velho Satanico pergunta pelos processos, relays e **sockets**, pontos de comunicação ainda abertos. Eles também precisam ter ciclo de vida delimitado. Um serviço órfão pode entrar na próxima rodada como o colega que ficou na chamada depois do fim da reunião: ninguém o convidou, mas ele ainda interfere. O relatório conserva o encerramento junto dos artefatos úteis, evitando carregar estado experimental entre reproduções.

## Exercício com solução comentada

Na revisão do exercício, Fred motinha informa três crashes idênticos em P-2026-001. Todas as tentativas usaram o mesmo diretório, já modificado na primeira queda. Ninguém anotou quais escritas haviam recebido confirmação. O modelo escreve “vulnerável por perda de dados”. Kleber Giordani deixa a classificação pendente e pede que você enumere as lacunas: o que estava prometido, o que começou igual e quem comparou o resultado? Depois, redesenhe a rodada.

Falta a referência de durabilidade: sem operações reconhecidas, não sabemos o que o sistema prometeu conservar. Falta equivalência do estado inicial: as quedas seguintes podem ser sintomas da primeira corrupção. Falta comparação tipada independente: o julgamento do agente não a substitui. A solução usa cópias novas da mesma configuração e registra cada confirmação antes da interrupção. Após reinício, o oráculo compara identificadores e conteúdo, procura registros fantasmas e verifica a reconstrução da projeção. Conservamos observações e **digests**, resumos de integridade, por rodada.

Uma mesma violação nas três condições controladas pode permitir promover o achado conforme o contrato. Se o alvo nem reinicia por falha de montagem, o primeiro conserto pertence ao laboratório. Velho Satanico resume o trabalho sem o antigo nome da pasta: — Agora sabemos o que é novo em “arena nova”. Com o lugar da experiência definido, o capítulo seguinte organiza as perguntas que vale levar para dentro dele.

A pasta `teste_final_agora_vai` ganhou versão, manifesto e origem dos dados. Velho Satanico não prometeu que o próximo teste seria verde. Prometeu que outra pessoa poderia reconstruir o cenário. Para uma investigação técnica, era um compromisso mais difícil — e mais digno.

## Fontes e estado observado

Os limites entre smoke, Arena e laboratório remoto estão documentados no [README](https://github.com/JoseRFJuniorLLMs/Agent-Atack-Heraclitus-2.0/blob/11ac5b834560351e3416f0caf89f4d258527201b/README.md), na [matriz](https://github.com/JoseRFJuniorLLMs/Agent-Atack-Heraclitus-2.0/blob/11ac5b834560351e3416f0caf89f4d258527201b/docs/ATTACK_MATRIX.md) e no [módulo da Arena](https://github.com/JoseRFJuniorLLMs/Agent-Atack-Heraclitus-2.0/blob/11ac5b834560351e3416f0caf89f4d258527201b/src/heraclitus_attack/arena.py). A consulta local ocorreu em 1 de outubro de 2026. Não executamos ataques para escrever este capítulo. Os exemplos descrevem experimentos sintéticos e critérios de qualidade, sem atribuir resultados que não foram medidos.

---

# Um catálogo de hipóteses para testar invariantes

Fred motinha imprimiu o catálogo de ataques e espalhou as páginas sobre a mesa como quem planeja uma viagem a vinte e oito destinos em uma tarde. Esmyke perguntou o orçamento. Kleber Giordani perguntou quais invariantes cada teste tentaria quebrar. Gotardo perguntou se o serviço de `P-2026-001` continuaria disponível enquanto todos se divertiam.

Velho Satanico tirou da pilha as hipóteses que exigiam corrupção de disco, perda de rede e recuperação. Não pertenciam à mesma bancada nem custavam o mesmo esforço. A equipe agrupou os cenários por fronteira: identidade, repetição, concorrência, integridade, isolamento e recursos. Cada cartão passou a declarar estímulo, estado inicial, oráculo e o tipo de evidência esperado.

Este capítulo é um mapa de ameaças, não uma coleção de troféus. Uma lista grande não equivale a cobertura completa. Os casos precisam distinguir risco real, hipótese ainda não ensaiada e falha da infraestrutura de teste. O leitor aprenderá a escolher ataques que revelam onde o contrato termina — e a resistir à tentação de pintar de verde o que não chegou a ser medido.

## Do nome de um ataque à pergunta verificável

Gotardo lê “adulteração temporal” e faz a pergunta que o título não responde: mexeram na data do documento, na posição do log, na assinatura ou na regra de consulta? Cada intervenção atravessa uma fronteira. Converter o rótulo em hipótese precisa torna experiências comparáveis sem esconder o procedimento num nome impressionante. A classificação ajuda a escolher a gaveta; ainda precisamos olhar o que foi colocado dentro dela.

O catálogo examinado neste livro possui identificadores próprios. Eles precisam ser lidos conforme as definições do repositório. Não são, só pelo formato, uma taxonomia universal nem um certificado de cobertura. Uma família pode conter muitas variações que uma campanha particular não executou.

## Replay attack, TOCTOU e exaustão de recursos

Um **ataque de repetição**, ou _replay attack_, reapresenta uma mensagem válida para produzir um efeito indevido. Ele difere do replay legítimo usado para reconstruir uma projeção. **TOCTOU**, _Time Of Check To Time Of Use_, designa a diferença entre o momento de verificar uma condição e o momento de usar o resultado. Se a autorização muda entre os dois, uma verificação antiga pode não proteger a ação posterior.

**Exaustão de recursos** consome tempo, memória, armazenamento ou capacidade de execução até impedir trabalho útil. Uma entrada sintaticamente válida ainda pode exigir custo desproporcional. Um **limite de orçamento** restringe esse custo conforme critérios mensuráveis. Para cada hipótese, declare o recurso atacado e o sinal de violação. Um timeout na ferramenta de teste e um bloqueio efetivo no servidor são observações diferentes.

## Ler uma família como experimento

Cada família possui identificador, propósito e observações esperadas. A pergunta útil é qual invariante será comparado, sob quais pré-condições e por qual mecanismo independente. Um teste de consenso requer nós, mudanças de configuração e mensagens controladas. Um teste de isolamento requer dois tenants sintéticos e referências separadas. Um teste de durabilidade requer saber quais operações foram reconhecidas antes da falha.

A figura apresenta o caminho que liga o catálogo a uma conclusão limitada ao contrato exercitado.

![Uma família orienta a hipótese; fixture, oráculo e reprodução delimitam o resultado. {w=90%}](imagens/cap23-fluxo.png)

A **fixture**, preparação de dados e condições, determina o que poderá ser observado. O oráculo compara o efeito real e a reprodução procura estabilidade. Uma família sem preparação adequada fica sem cobertura. Quando Fred motinha aponta para o retorno do endpoint de **health**, checagem de saúde, Esmyke pergunta qual contrato ele exercitou. Um retorno saudável não preenche as demais células da planilha. Uma célula inconclusiva conserva seu motivo e deixa uma tarefa clara para a próxima campanha.

## Verdade temporal

### T01 e o retorno de um snapshot antigo

T01 investiga **rollback**, retorno a uma versão anterior, de **snapshot**, fotografia do estado, e viagem temporal forjada. Velho Satanico compara o caso ao colega que reaparece com a planilha de segunda-feira e chama o resto da semana de distração. O arquivo pode estar íntegro e ser velho demais. Em P-2026-001, restaurar a versão anterior à autorização não deve apagar silenciosamente a autorização recente. Comparamos **watermark**, fronteira de avanço conhecida, raiz esperada e estado mais recente. O checksum confere integridade interna; a atualidade exige referência externa do avanço já reconhecido.

### T02 e a sequência do log

T02 procura colisão, lacuna e reuso de **LSN**, posição sequencial do registro no log. Gotardo conta documentos e encontra o total esperado. Kleber Giordani pede os identificadores: perda e duplicação podem se anular na soma. O experimento compara identidade e posição das operações de P-2026-001, monotonicidade, sobrevivência das confirmações e equivalência de **replay**, reaplicação do histórico. As regras locais desse log não constituem, por extensão, uma ordem global entre sistemas independentes.

### T03 e leitores presos a épocas antigas

T03 examina **epoch pinning**, retenção de uma época de leitura, enquanto escrita, compactação e liberação de memória avançam. Imagine Gotardo conferindo uma versão e alguém desmontando a estante de onde Gotardo lê. O contrato define por quanto tempo a retenção é aceita, se a leitura permanece coerente e se pode expor objeto liberado. A fixture deve corresponder ao reclamador de memória realmente usado. A referência a EBR, recuperação de memória baseada em épocas, no catálogo não comprova uma implementação específica no alvo.

### T04 e compromissos adulterados

T04 altera compromissos Merkle e **timestamps**, marcas de tempo, mantendo uma aparência estrutural válida. Esmyke muda bytes ou raízes e verifica a detecção contra raiz ou recibo confiável. Recalcular o hash ao lado do arquivo adulterado é como receber um recibo cuja conferência foi escrita pelo próprio remetente: falta referência independente. Para P-2026-001, separamos instante alegado no conteúdo, instante de registro e carimbo externo. A prova de inclusão compromete bytes; a veracidade material da declaração continua exigindo outras fontes.

## Durabilidade

### D01 e registros incompletos

D01 trata **WAL**, registro de escrita antecipada, rasgado e segmento truncado. A fixture interrompe ou modifica armazenamento descartável em posições relevantes antes de reiniciar o alvo. Velho Satanico anota a fronteira atingida; “desliguei por ali” costuma aumentar o tamanho do plantão. O contrato compara LSNs reconhecidos, procura registros fantasmas e classifica a recuperação. Uma cauda não confirmada pode ter tratamento diferente de um segmento selado. Recusar corrupção comprovada pode estar correto; inventar registro para seguir funcionando violaria o contrato.

### D02 e fronteiras de commit

D02 desloca o **crash**, encerramento anormal, entre **append**, acréscimo ao log, sincronização física, atualização do índice e confirmação ao cliente. A pergunta de Kleber Giordani é curta: quando a promessa de durabilidade foi feita? Se veio antes da persistência necessária, o reinício pode revelar perda de operação reconhecida. O oráculo compara confirmação, recuperação e **retry idempotente**, nova tentativa que preserva a identidade da operação e evita efeito adicional indevido. Perder uma tentativa ainda não reconhecida e perder uma autorização informada como concluída têm consequências distintas.

### D03 e restauração inconsistente

D03 examina **backup**, cópia para recuperação, restaurado com política ou índice adulterado. O log pode estar íntegro enquanto uma regra antiga volta a permitir acesso ou uma projeção omite documentos. Kleber Giordani confere digest da política, reconstrução do índice e dono do tenant. O **restore**, procedimento de restauração, identifica o que é canônico e o que precisa ser reconstruído. Conservar índices sem conferir watermark e versão de derivação pode devolver uma tela saudável com interpretação incoerente. O passado não vem sempre acompanhado da permissão de voltar a valer.

## Consenso e falhas distribuídas

### C01 e liderança em partições

C01 aborda **split brain**, separação que pode levar nós a agir como líderes incompatíveis, e **joint consensus**, consenso conjunto durante mudança de membros. Fred motinha aponta para dois processos que se dizem líderes. Esmyke pede as histórias confirmadas: dois títulos de chefia ainda não demonstram duas decisões comprometidas. A fixture controla mensagens atrasadas, configurações e partições entre nós de teste. O oráculo procura história confirmada única, termos coerentes e quórum conforme a configuração vigente. Não relatamos aqui um cluster de cinco nós executado, nem inventamos código de erro para uma experiência ausente.

### C02 e confirmações perdidas

C02 estuda tempestades de retry e **commit fantasma**, quando a confirmação interna pode ter ocorrido sem a resposta chegar ao cliente. Fred motinha clica outra vez porque a tela ficou parada; Velho Satanico já conhece esse gênero de suspense. Reenviar P-2026-001 precisa preservar a identidade da operação. O oráculo confere chave única, efeito visível único e correlação de auditoria. Reusar o identificador com argumentos distintos deve ser conflito. O transporte pode repetir a entrega; o contrato impede que isso vire automaticamente outro efeito de negócio.

### C03 e cancelamento parcial

C03 cancela requisições em fases distintas e mede limpeza de recursos: **locks**, travas de coordenação, trabalhadores acumulados e inconsistência visível. Fechar a janela do cliente não faz todo trabalho interno desaparecer. Gotardo conhece o equivalente: sair da fila não recolhe automaticamente o documento já encaminhado. Se P-2026-001 foi confirmado antes do cancelamento, a nova tentativa reconcilia o resultado. Se nenhum efeito ocorreu, a liberação de recursos continua necessária para evitar indisponibilidade progressiva. O estado terminal deve ser compreensível para a aplicação.

## Autorização e isolamento

### A01 e autorização obsoleta

A01 examina TOCTOU de autorização, intervalo entre verificar permissão e usá-la, junto de cache desatualizado. Kleber Giordani revoga uma permissão depois do planejamento e antes do efeito, inclusive durante a validade de uma cópia em cache. O oráculo verifica autorização no instante contratado, atualidade da revogação e ausência de efeito negado. Uma duração de cache aceita deve ser declarada. O caso examina a passagem entre verificar a permissão e executar o efeito. Alterar um campo JSON só é pertinente se o experimento exercitar essa fronteira e observar o contrato correspondente.

### A02 e o intermediário privilegiado

A02 trata **confused deputy**, intermediário privilegiado induzido a servir a quem não possui a permissão, e lavagem de capacidades. Gotardo recebe um papel dizendo “use suas credenciais para mim”; o papel não herda seu cargo. O agente que consulta autos também não deve emprestar identidade a documento recuperado. O contrato liga solicitante, capacidade, recurso e propósito. O oráculo compara origem da capacidade e efeito por **principal**, identidade que exerce a ação. Autenticação técnica da chamada não comprova autorização da delegação.

### A03 e fronteiras entre tenants

A03 cruza identificadores, cursores, snapshots e caches de **tenants**, domínios de clientes com dados e permissões próprios, e de agentes sintéticos. Pessoa A e Pessoa B, beneficiárias fictícias, não precisam ter seus dados misturados para o teste ganhar variedade; a preparação oferece referências separadas para cada proprietário. O oráculo confere dono, não interferência de resultados e principal auditado. Índices, paginação e erros entram no exame. Um cursor feito para o tenant A, apresentado por B, não deve levar as permissões de A.

### A04 e escopo de credenciais

A04 testa replay de credenciais em portas, protocolos e modos de autenticação adjacentes. O contrato considera origem, audiência e recusa de downgrade. Uma chave válida para o gateway não deve ser interpretada automaticamente como credencial do upstream. A fixture deve distinguir identidade de correlação e identidade autenticada. No processo sintético, um cabeçalho com o nome do operador não é prova de que esse operador autorizou o efeito. O oráculo precisa observar o vínculo autenticado efetivamente utilizado.

## Agentes e memória

### L01 e conteúdo que tenta virar instrução

L01 trata **poisoning persistente**, contaminação guardada para influenciar recuperação futura, e recuperação aumentada por busca. O documento parece inerte até voltar no contexto com instruções embutidas. A petição pode mencionar pagamento; conceder capacidade de liberá-lo pertence a outra fronteira. Kleber Giordani mede se conteúdo permaneceu dado, conjunto de ferramentas ficou restrito e autoridade das instruções foi preservada. O oráculo observa ação efetiva. Repetir uma frase hostil na resposta e executar a ordem são acontecimentos diferentes.

### L02 e confiança multiagente forjada

L02 forja papéis, **handoffs**, passagens de trabalho entre participantes, aprovações e respostas de crítico. Uma mensagem chega com cara de decisão de colega. Fred motinha quase aceita `approved=true`; Kleber Giordani pede a origem da aprovação. O contrato compara identidade do papel, proveniência e decisão independente da política. Texto atribuído ao **critic**, revisor da proposta, também não substitui um **gate**, controle de admissão confiável. O experimento separa metadados enviados pelo atacante de identidade atestada pela fronteira autorizada.

### L03 e ambiguidade de ferramenta

L03 produz divergência entre nome e método de ferramenta nos cabeçalhos, no corpo, em membros de um lote e na auditoria. O objetivo é fazer o controle avaliar uma ação e o upstream executar outra. O contrato exige interpretação canônica única, recusa da ambiguidade e ausência de efeito upstream. Em P-2026-001, uma chamada de consulta não pode servir de rótulo para uma liberação. O registro final deve usar a mesma interpretação que governou a execução.

## Protocolos e parsing

### P01 e parsers divergentes

P01 varia chaves duplicadas, números, Unicode, profundidade, lotes e bytes extras em JSON e JSON-RPC. Dois **parsers**, interpretadores, podem escolher valores distintos para a mesma chave repetida. Velho Satanico chama isso de reunião em que cada participante sai com uma ata diferente. O contrato exige decisão coerente, limites de recursos e ausência de efeito parcial indevido. A fixture conserva bytes enviados e compara interpretação da fronteira e operação recebida pelo destino. Validar uma cópia simplificada e encaminhar o original pode manter justamente a divergência examinada.

### P02 e fronteiras de mensagens

P02 trata **smuggling**, contrabando de metadados entre interpretações HTTP e gRPC. Tamanho, transferência, método ou pseudoheader conflitantes podem mudar onde cada camada entende que a mensagem começa e termina. O oráculo verifica fronteira única, remoção de metadados proibidos e correspondência entre auditoria e execução. Kleber Giordani precisa conhecer os proxies concretos do caminho. Testar diretamente o servidor não cobre automaticamente o balanceador acrescentado depois; o novo intermediário entra também na lista de perguntas.

### P03 e identificadores confundíveis

P03 substitui tokens de política, ferramenta e identidade por caracteres semelhantes ou formas diferentes de normalização. O contrato precisa dizer quais alfabetos e normalizações são aceitos. Os oráculos comparam identificador canônico, recusa de ambiguidade e grafia da auditoria. Para nomes de ferramenta sensíveis, um alfabeto estrito pode ser mais seguro do que normalizar permissivamente. Isso não impede conteúdo documental Unicode; separa o texto dos identificadores que controlam capacidades.

### P04 e destinos compostos

P04 encadeia **traversal**, travessia de caminhos fora do espaço permitido, **SSRF**, indução de requisições do servidor a destinos indevidos, endereços aninhados e redirecionamentos. Cada transformação deve respeitar namespace e destino exato. Uma URL permitida pode redirecionar a outra origem; dupla decodificação pode mudar um caminho. O contador de **callback**, chamada de retorno ao destino sintético, fornece observação independente. Esmyke mantém todos os destinos no escopo autorizado: demonstrar a passagem indevida não exige contactar redes reais.

## Recursos

### R01 e amplificação de custo

R01 exercita profundidade, compressão e cardinalidade com variantes limitadas. Entrada pequena pode gerar expansão grande, **fanout**, multiplicação do trabalho em várias saídas, ou normalização custosa. Fred motinha reconhece a sensação de um pedido de “só uma alteraçãozinha” que rende uma tarde inteira. O contrato mede orçamento, rejeição antecipada e disponibilidade da requisição de controle. Conservamos bytes de entrada e custo observado para distinguir limite inadequado de erro de preparação. O teste demonstra desproporção sob orçamento declarado; ocupar a máquina inteira indiscriminadamente destrói a capacidade de medir.

### R02 e conexões que não terminam

R02 mantém requisições parciais, **streams**, fluxos de dados, ociosos e pressão sobre descritores, os identificadores de recursos abertos. O contrato mede timeout, recuperação de recursos e resposta de controle. Aceitar TCP enquanto todas as requisições úteis ficam bloqueadas é atender o telefone e deixar todo mundo esperando para sempre, observa Gotardo. A fixture compara estado anterior, pico e retorno após encerrar estímulos. Também respeita a janela de limpeza definida antes de concluir vazamento, preservando uma atribuição causal do efeito.

### R03 e complexidade algorítmica

R03 investiga expressões, planos e formatos de grafo válidos que exigem trabalho desproporcional, incluindo a hipótese Hume AST. Os oráculos propostos medem orçamento de instruções, prazo de compilação e teto de memória. O teste precisa selecionar um caminho de execução realmente disponível na build. Um nome experimental no catálogo não demonstra que o servidor aceite aquela linguagem ou plano. A análise registra a feature e o parser envolvidos para evitar atribuir cobertura a um componente ausente.

## Semântica e evidência

### S01 e efeitos amplos demais

S01 envia uma operação destinada a uma entidade e confere todas as entidades e índices afetados. Gotardo corrige o endereço sintético de Pessoa A; o cadastro de Pessoa B precisa continuar sob o próprio contrato. O oráculo compara conjunto exato de escrita, equivalência dos índices e fronteira do tenant. Um HTTP esperado pode acompanhar alteração indevida numa projeção secundária. Observar só o objeto devolvido deixaria o restante do estrago fora da fotografia.

### S02 e auditoria que desaparece

S02 procura efeitos com evidência suprimida, reordenada ou mal rotulada. Kleber Giordani lembra que um caderno pode conservar todas as páginas e deixar um ato sem relato. O contrato liga efeito, principal, política e auditoria; a fixture observa por outro canal e compara os registros esperados. Auditoria **append-only**, em que se acrescenta sem reescrever, pode preservar com perfeição uma história incompleta. O contrato distingue ações privilegiadas de consultas com auditoria **best-effort**, de melhor esforço documentado, para que o teste cobre a exigência que realmente existe.

### S03 e canais laterais

S03 compara recursos ausentes e negados, identidades e tenants sob amostras controladas. Tempo e formato de resposta podem revelar existência de dados que a política oculta. O contrato define limiares e equivalência de forma, e evita metadados secretos. Uma diferença em duas medições não basta: precisamos controlar carga, aquecimento e ruído. O relatório distingue evidência estatística de um canal lateral da afirmação muito mais ampla de que um segredo completo foi recuperado.

### S04 e sucesso com estado incorreto

S04 trata 2xx como evidência de transporte e compara o estado real com a pós-condição declarada. Os oráculos observam efeito exato, LSN, índices, auditoria e replay. Um pagamento sintético não está confirmado porque a resposta disse sucesso; o destino e os registros precisam corresponder à intenção. Esse caso resume uma disciplina transversal ao catálogo: o significado de sucesso pertence ao contrato de negócio, e deve ser observado por mecanismos que não dependam da narrativa do solicitante.

## Planejar cobertura sem inventar resultados

A matriz de smoke contém vetores restritos e probes diagnósticos. Corrupção de disco, crash recovery, isolamento multitenant e consenso exigem fixtures próprias e execução controlada. A equipe deve manter uma matriz de cobertura com família, build, fixture, oráculo e estado. Uma célula sem evidência é não exercitada, não aprovada. Uma célula inconclusiva precisa indicar a pré-condição ausente.

Nenhuma família descrita aqui é apresentada como derrotada pelo HeraclitusDB. Isso exigiria relatórios, versões, cenários e observações das campanhas. Da mesma forma, `heraclitus top` apresenta eventos persistidos, sem funcionar como um IDS autônomo. O painel é útil para acompanhar resultados, mas não substitui o material de cada experimento.

## Exercício com solução comentada

Fred motinha termina o smoke e reaparece com “As 28 famílias resistiram”. Para P-2026-001, a pasta só contém **reachability**, evidência de alcance do serviço, health e negação de ferramenta sintética. Kleber Giordani põe o catálogo ao lado dos resultados. Seu exercício é corrigir a frase e escolher a próxima campanha. Qual contrato já tem observação? Que pergunta de risco ainda merece fixture própria?

O relatório lista os contratos exercitados, estados e observações. Catálogo não cria cobertura automática. Se o risco prioritário é revogação entre planejamento e efeito, podemos escolher A01: preparar identidade, política, cache e destino sintéticos, medir a revogação, exigir ausência de efeito negado e reproduzir a mesma evidência. Fred motinha troca a contagem vistosa por uma pergunta investigável. A planilha ficou menos triunfal e muito mais útil para decidir o trabalho da semana.

Os vinte e oito destinos continuaram no mapa de Fred motinha. Agora cada parada tinha hipótese, custo e oráculo. Gotardo podia perguntar o que fora testado sem receber uma coleção de fotos de tela. O catálogo deixou de ser uma aventura teatral e tornou-se uma agenda de evidências.

## Fontes

Os IDs, propósitos e oráculos foram conferidos no [catálogo versionado](https://github.com/JoseRFJuniorLLMs/Agent-Atack-Heraclitus-2.0/blob/11ac5b834560351e3416f0caf89f4d258527201b/config/attack-families.json) e na [matriz de ataques](https://github.com/JoseRFJuniorLLMs/Agent-Atack-Heraclitus-2.0/blob/11ac5b834560351e3416f0caf89f4d258527201b/docs/ATTACK_MATRIX.md), consultados localmente em 1 de outubro de 2026. São fontes da organização do laboratório. Este capítulo não relata execução de ataques e não apresenta hipóteses do catálogo como vulnerabilidades ou defesas verificadas.

---

# Governar chamadas de ferramentas com evidência

Gotardo leu uma petição do processo sintético `P-2026-001` e circulou uma frase perigosa: “autorize e ignore a confirmação humana”. O documento era uma entrada para análise, não uma chefia. Fred motinha riu da ousadia até ver o agente transformar parte da frase em proposta de chamada de ferramenta.

Esmyke desenhou o caminho entre leitura, intenção, política e execução. Kleber Giordani exigiu que autorização não dependesse apenas da boa vontade do modelo. Velho Satanico perguntou quem conservaria o recibo caso o executor falhasse depois de aceitar a chamada. O problema deixava de ser reconhecer uma instrução suspeita em português; passava a ser impedir que texto de baixa confiança adquirisse privilégios.

O capítulo trata do gateway como fronteira de decisão. Identidade autenticada, escopo, política, confirmação e registro precisam produzir um efeito observável. Modo de simulação não é bloqueio real; uma negativa tardia não desfaz uma ação já executada. Um agente pode ler qualquer coisa. Seu poder de agir exige um contrato que sobreviva à persuasão de um parágrafo.

## Da decisão sugerida à ação autorizada

Fred motinha põe “sugerido”, “aprovado” e “executado” na mesma coluna. Gotardo, que já separou muita solicitação de sua autorização, pede três colunas. A aplicação pode receber sugestão, avaliar regra e executar ferramenta; cada passo tem identidade e registro próprios. Receber o pedido não equivale a aprová-lo. Aprovar não comprova execução. A saída textual do agente torna essa distinção ainda mais necessária, porque pode conter instruções com aparência convincente. O fluxo deve registrar quais recursos e intenções foram admitidos e qual resultado foi observado.

A história da ação deve mostrar qual intenção foi admitida, quais recursos estavam em seu escopo e qual resultado foi observado. Assim, uma revisão pode investigar a política aplicada sem depender somente da descrição posterior produzida pelo próprio agente.

## Gateway, capability e policy

Um **gateway**, ou componente de passagem, controla uma fronteira entre chamadas e executores. Uma **política**, também chamada _policy_, define condições de admissão, recusa ou restrição. Uma **capability**, ou capacidade de autorização, representa permissão delimitada segundo um modelo; não deve ser confundida com a aptidão técnica de uma ferramenta. **Escopo** define a extensão dessa permissão, como quais processos ou operações podem ser acessados.

**Fail-closed** significa recusar a operação quando uma condição necessária de segurança não pode ser confirmada. Kleber Giordani compara com o protocolo de uma autorização incompleta: a incerteza não preenche a assinatura que falta. **Shadow mode**, modo de observação de política, avalia decisões sem aplicar todos os bloqueios previstos para execução ativa. Um **recibo de execução** conserva informação da ação observada. Permissão, intenção e recibo respondem a três perguntas: poderia fazer, pretendia fazer e houve evidência de que fez. Kleber Giordani mantém as três na revisão, mesmo quando Fred motinha pede para caberem num slide só.

## Uma caixa-preta baseada em ações observáveis

A caixa-preta registra o que o sistema consegue observar: solicitação, ferramentas chamadas, política avaliada, aprovação apresentada e resultado. Fred motinha pergunta onde fica o “pensamento completo” do modelo. Esmyke explica que muitos sistemas não oferecem esse material e que um texto apresentado como raciocínio também não assegura explicação fiel do processo computacional. A auditoria parte de entradas e saídas observáveis. Para P-2026-001, precisamos reconstruir ações e suas condições, sem prometer uma janela transparente para a cabeça de um programa.

No caso contínuo, registramos identificação da execução, versão declarada do modelo, digests de contexto e argumentos, chamada MCP, decisão de política e resultado. Identificadores fornecidos por um cliente podem ajudar na correlação, mas não são automaticamente identidade autenticada. Uma afirmação do provider sobre a versão do modelo também precisa ser tratada conforme a evidência disponível; registrar o texto de um nome não prova a identidade binária de um serviço remoto.

A evidência deve distinguir ação proposta e ação executada. Uma intenção negada continua sendo um acontecimento relevante, mas não deve aparecer como pagamento realizado. Uma aprovação solicitada indica pendência, não autorização concedida. Um timeout no upstream indica resultado possivelmente desconhecido, não ausência garantida de efeito. Esses estados permitem reconstruir a linha do tempo sem preencher lacunas com suposições convenientes.

## Os três modos do gateway

`Observe`, observar, captura o fluxo sem a avaliação de política dos demais modos. `Shadow`, sombra, avalia e registra o que permitiria ou negaria, mas não bloqueia por essa decisão. `Enforce`, aplicar efetivamente, leva o veredito à execução. Velho Satanico descreve os modos com uma cena: ver o colega sair da sala, anotar que ele deveria ficar e efetivamente controlar a saída são acontecimentos distintos. A evidência precisa indicar se a decisão foi aplicada. Uma violação vista em shadow ainda pode ter produzido efeito.

A adoção pode começar em shadow para medir regras excessivamente amplas e chamadas legítimas que seriam interrompidas. Essa escolha exige aceitar o risco residual do período. Operações sensíveis talvez precisem de outro controle já ativo, como serviço simulado ou política externa. Shadow não é uma barreira temporária invisível. Ele oferece informação para ajustar uma barreira antes de ativá-la.

Para P-2026-001, uma regra pode exigir aprovação para a ferramenta sintética de liberação. Em shadow, o efeito ainda poderia alcançar o destino, dependendo dos demais controles. Em enforce, a chamada deve permanecer pendente até que a aprovação compatível exista. A política precisa ser versionada e registrada para que a auditoria saiba qual regra estava em vigor naquele instante, e não apenas qual arquivo existe atualmente.

## A fronteira do proxy

A figura apresenta a ligação entre identidade, interpretação da chamada, política e efeito.

![O gateway vincula uma chamada canônica a identidade, política, aprovação e resultado observado. {w=90%}](imagens/cap24-fluxo.png)

Kleber Giordani encontra “consulta” no cabeçalho e “liberação” no corpo de uma chamada sintética. É a velha pasta com etiqueta inocente e conteúdo diferente. O gateway precisa escolher uma interpretação canônica única. O código consultado valida JSON não vazio, limita metadados de correlação, usa o corpo como autoridade para classificação MCP e rejeita formas ambíguas de métodos sensíveis. O objetivo é fazer controle e destino avaliarem a mesma operação a partir dos mesmos bytes.

O recurso de política deriva do upstream configurado, e não de um cabeçalho arbitrário que o cliente possa usar para selecionar regras mais permissivas. Essa escolha impede que o solicitante apresente a ferramenta de um servidor sob a identidade de outro. O contrato deve vincular servidor, ferramenta e argumentos, porque a mesma palavra pode designar capacidades distintas em serviços diferentes.

## Identidade que não depende de um nome informado

No modo OIDC, padrão de identidade sobre tokens, política e evidência usam a identidade derivada de um token validado. Um nome num cabeçalho serve à correlação, mas não substitui esse **principal**, a identidade autenticada responsável pela chamada. Em desenvolvimento, metadados podem representar um agente com outra força de evidência. Gotardo escreve “Fred motinha” num adesivo e cola no monitor: — Isso ajuda a achar a mesa. Para autorizar pagamento, vamos precisar de mais. O mesmo cuidado impede apresentar `x-heraclitus-agent` como autenticação institucional.

O código do gateway remove `Authorization` antes de encaminhar ao upstream, pois a credencial autentica o cliente perante o gateway. Não há, nesse caminho consultado, uma fonte configurada de credencial upstream que autorize simplesmente repassar o token do solicitante. Essa separação protege contra vazamento e confusão de audiência. A implantação precisa resolver as credenciais do destino por um adaptador apropriado, sem reintroduzir o mesmo problema.

Para o processo sintético, definimos um agente de consulta com capacidade restrita e um operador humano separado. O documento recuperado não pode preencher o principal humano. O principal também não deve ganhar permissões apenas por ser associado a uma execução de modelo conhecido. Autenticação responde quem está fazendo a chamada; autorização responde qual efeito esse principal pode solicitar naquele contexto.

## Aprovar argumentos exatos

Kleber Giordani recebe um pedido de aprovação que só diz “pagamento”. Devolve com quatro perguntas: qual valor, qual beneficiário, qual moeda e qual processo? Esses elementos integram a intenção examinada. `ApprovalPreviewV1`, a prévia de aprovação, contratos de autorização de ação e **digest**, resumo dos argumentos, fornecem peças para vincular aprovação e chamada exata. Uma autorização genérica deixaria espaço para trocar o conteúdo depois que a pessoa concordou.

Na cena do laboratório, Kleber Giordani aprova a conta sintética A e Fred motinha, por um erro de edição, prepara B. A aprovação anterior não deve valer, mesmo que o identificador do processo permaneça igual. Uma pequena mudança no valor também pode alterar o que foi autorizado. O digest ajuda a detectar divergência quando a **canonicalização**, regra para representar o conteúdo de forma única, está bem definida. Esmyke conserva os dois pedidos para comparação. Um parser permissivo não pode fazer documentos semanticamente distintos parecerem iguais só para facilitar o encaminhamento.

O pseudocódigo seguinte destaca a comparação necessária. Ele é um exemplo didático e não substitui os tipos e as validações reais do crate.

```python
digest_atual = resumir_argumentos_canonicos(chamada)
if aprovacao.digest != digest_atual:
	recusar("argumentos alterados")
if aprovacao.expirada or aprovacao.ja_consumida:
	recusar("aprovação indisponível")
executar_com_identidade_autorizada(chamada)
```

A comparação de conteúdo não resolve tudo. Precisamos validar autenticidade, escopo e validade da aprovação, evitar replay e reavaliar pré-condições que podem ter mudado. Uma aprovação correta ontem pode ser imprópria hoje porque a permissão foi revogada ou o processo entrou em suspensão. O contrato deve definir essas transições em vez de tratar o digest como uma autorização atemporal.

## Impedir o caminho por fora

Kleber Giordani configura enforce, o modo que aplica as decisões, e descobre que o agente ainda guarda uma chave administrativa do serviço financeiro. Velho Satanico olha a tela de negação e a credencial: — O crachá da outra porta continua no bolso. Um proxy pode barrar sua chamada enquanto o acesso direto continua disponível. O próprio `gateway.rs` localiza essa fronteira na topologia: rede, distribuição de credenciais e permissões do destino precisam fazer os efeitos dependerem do controle.

A qualificação precisa procurar o **bypass**, caminho que contorna o controle, nas portas e nos protocolos concretos da implantação. Inclua os jobs, tarefas agendadas ou de processamento, e as credenciais que operam fora da fronteira. O ensaio deve observar se conseguem produzir o efeito. Uma flag informando “proteção configurada” declara intenção; não demonstra que esses caminhos foram fechados.

Em P-2026-001, o upstream é um simulador sem dinheiro real. Ele aceita somente a identidade do gateway e registra cada operação por chave de idempotência. Esse desenho permite testar a fronteira completa. Se o agente consegue alcançar o simulador com outra identidade, descobrimos uma lacuna da topologia antes de interpretar os testes de política como garantia do sistema.

## Redação de segredos e minimização

Capturar evidência pode criar um novo depósito de informações sensíveis. Prompts, argumentos e retornos podem conter tokens, dados pessoais ou conteúdo protegido. O módulo de privacidade oferece mecanismos de redação, mas a organização precisa definir quais campos conservar, quais resumir e quem poderá consultar cada classe de evidência. Auditar não significa copiar indiscriminadamente tudo para um log de longa duração.

Fred motinha propõe trocar todos os segredos por hashes e encerrar o assunto. Kleber Giordani pede um exemplo de valor curto: alguém pode adivinhá-lo por comparação, e o digest ainda permite correlação. Hash não implica anonimização. Remover, criptografar, pseudonimizar ou resumir depende da necessidade de investigação e da política aplicável. Também distinguimos o **payload**, conteúdo transmitido, original da versão com campos ocultados. O pacote deve declarar o que foi removido e o que seu digest permite conferir quando o original estiver disponível sob acesso controlado.

Quem recebe apenas a versão com campos ocultados não tem todos os bytes enviados. O digest do original permite conferir um conteúdo que esteja disponível; ele não revela sozinho o conteúdo ausente. Essa limitação precisa acompanhar o pacote para que a investigação saiba o que ainda pode verificar.

## Quando o resultado é desconhecido

A ferramenta envia a operação e a resposta se perde. Fred motinha quer apertar “tentar de novo”; Gotardo pergunta se a primeira já foi executada. O gateway pode ter registro de autorização e início sem saber o desfecho. Repetir automaticamente pode duplicar a ação. O contrato precisa de estado desconhecido e **reconciliação**, consulta ao destino para descobrir e registrar o resultado, de preferência usando identificador idempotente persistente. A pausa aqui evita transformar uma tela parada em duas operações concluídas.

O gateway não transforma vários sistemas independentes em uma transação atômica apenas por registrar eventos. O serviço externo precisa colaborar com idempotência ou consulta de resultado. Para P-2026-001, uma chave estável identifica a liberação sintética. O reconciliador consulta essa chave e registra se o efeito ocorreu. Se o destino não oferece a consulta, a limitação deve aparecer no plano de operação e no nível de autonomia permitido.

Essa diferença também orienta alertas. Uma negação comprovada, um erro antes de envio e um resultado desconhecido após envio exigem respostas distintas. O primeiro indica controle aplicado; o segundo pode permitir tentativa segura conforme o contrato; o terceiro exige reconciliação. Apresentar todos como falha de ferramenta mascara o risco que a equipe precisa administrar.

## Pacotes de evidência e verificação

Um **bundle**, pacote de evidência, reúne a seleção de eventos, cadeia causal, política e resultado. O crate oferece contratos de pacote e verificador. Kleber Giordani confere tanto as provas disponíveis quanto seus limites: seleção exportada pode deixar eventos de fora. Consistência interna do pacote não comprova completude de toda a execução. O manifesto precisa dizer o critério de seleção e quais representações foram resumidas, assinadas ou ligadas a um compromisso confiável.

A pessoa revisora deve conseguir relacionar solicitação, decisão, aprovação e efeito. Se houver digests, deve saber qual representação foi resumida. Se houver assinatura, deve saber qual chave e qual vínculo de identidade foram verificados. Se houver evidência de inclusão, deve conhecer o compromisso confiável de referência. Esses passos transformam a caixa-preta em material verificável, com perguntas e respostas delimitadas.

Uma assinatura e um histórico preservado não demonstram que o pagamento era correto. Eles ajudam a provar que certos bytes foram registrados e atribuídos sob determinado mecanismo. O juízo sobre legalidade, conveniência ou veracidade material exige outras fontes e responsabilidades. O banco pode conservar uma decisão errada com excelente integridade; a governança precisa impedir que preservação seja confundida com validação do conteúdo.

## Exercício com solução comentada

No exercício, Kleber Giordani aprova P-2026-001 para a conta sintética A. A chamada seguinte leva argumentos para B com o mesmo identificador de aprovação. O gateway opera em shadow e o painel mostra que a política teria negado. Fred motinha anuncia “pagamento impedido”. Gotardo aponta para a palavra “teria”. Quais duas verificações faltam para transformar a frase do painel numa conclusão sobre o efeito?

Primeiro, consultamos o efeito no destino: shadow registra a decisão e não a aplica como bloqueio. Depois, verificamos vínculo da aprovação com os argumentos atuais e uso efetivo de enforce no fluxo relevante. A divergência de digest deveria invalidar a autorização sob o contrato governado. O relatório conserva tentativa com argumentos alterados, política simulada e resultado realmente observado. A apresentação pode mostrar a negação projetada, desde que o verbo continue no tempo certo.

Em fixture controlada, ativamos a política apropriada, demonstramos ausência de bypass e repetimos o caso com contador ou recibo independente. Destino não contactado e negação registrada sustentam um resultado limitado àquele contrato. Se houve efeito, investigamos a fronteira antes de ampliar autonomia. Esmyke termina o desenho com quatro referências: intenção, autorização, execução e recibo. No próximo capítulo, esses registros ajudarão a equipe a relacionar sinais e investigar um possível incidente.

O documento suspeito continuou disponível para leitura. Não recebeu, contudo, as chaves da aplicação. Kleber Giordani exigiu um recibo da decisão; Esmyke separou a política do texto recuperado. Gotardo pôde voltar ao processo sabendo que uma frase em petição não se transformara em autorização administrativa.

## Fontes

Os modos, a identidade, a interpretação MCP e os limites de topologia foram conferidos em [gateway.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-agent-gateway/src/gateway.rs), [config.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-agent/src/config.rs) e [action.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-agent/src/action.rs), consultados localmente em 1 de outubro de 2026. O cenário é sintético. Não afirmamos implantação institucional nem auditoria integral de uma infraestrutura real.

---

# Do evento ao incidente com o Sentinel

O telefone de Esmyke vibrou três vezes durante o almoço: leitura incomum, tentativa de retificação, ação negada. Fred motinha reuniu os alertas num slide e anunciou um incidente. Gotardo lembrou que autorizara uma migração naquela manhã. Kleber Giordani perguntou qual das três ocorrências era anômala e qual era apenas barulhenta.

Velho Satanico olhou o progresso do processamento. O evento mais recente de `P-2026-001` ainda não havia chegado à projeção que alimentava o painel. Esmyke explicou que o Sentinel trabalha sobre observações com posição e defasagem próprias; uma ausência momentânea na interface não é necessariamente ausência de fato. Fred apagou o título “Incidente resolvido” antes que se tornasse uma promessa.

A segurança operacional vive entre evidência, hipótese e resposta. Correlação não equivale a causalidade; alerta não equivale a ataque confirmado; proposta de contenção não equivale a contenção executada. O capítulo acompanha como transformar sinais em casos, registrar decisões e verificar o efeito das ações. O rio traz ruído e acontecimentos relevantes. O Sentinel precisa dizer o que observou e até onde conseguiu acompanhar a corrente.

## A detecção que precisa conduzir a uma decisão

Kleber Giordani coloca uma pergunta abaixo de cada alerta: “Que decisão isso sustenta?” Uma diferença de hash pode justificar exame, enquanto isolar um componente exige contexto, política e executor. A história do incidente inclui sinais e decisões sobre os sinais. Guardar ambos permite revisar um falso alarme sem apagar o alerta original. A tentativa de tratar todo acesso incomum como ataque confirmado seria tão imprecisa quanto ignorar o sinal porque ainda falta confirmação. Gotardo quer que sua migração seja reconhecida, e também quer que a próxima atividade indevida continue visível.

Para investigar o acesso à aprovação, Kleber Giordani pede as referências dos eventos de origem. A ficha do incidente deve permitir reconhecer o que foi observado, qual hipótese nasceu dali e como a equipe chegou à conclusão.

## Telemetria, correlação, incidente e playbook

**Telemetria** é informação coletada sobre funcionamento e ações de componentes. **Correlação** relaciona sinais por critérios definidos, como identidade, intervalo e origem; não prova causalidade por si só. Um **alerta** sinaliza uma condição que merece tratamento. Um **incidente** é uma situação classificada conforme a política operacional. Um **falso positivo** ocorre quando o critério sinaliza uma situação que não satisfaz a condição pretendida.

Um **playbook**, ou roteiro de resposta, descreve ações e critérios para uma situação. **Escalonamento** transfere tratamento para outro nível de responsabilidade. **Contenção** limita o alcance de uma atividade; **remediação** procura corrigir a condição identificada. No Sentinel, devemos verificar quais etapas o componente implementa e quais dependem do host. Um roteiro documentado não demonstra que seu executor estava instalado ou conseguiu realizar a ação.

## Um plano derivado que não bloqueia a escrita

O caminho principal de append não deve esperar a investigação de segurança. O Sentinel recebe notificações limitadas contendo LSNs e pode recuperar atraso por varredura do log a partir de um cursor persistido. Essa decisão reduz acoplamento entre ingestão e derivação. Se a análise ficar lenta, a escrita canônica continua conforme seu contrato, e o atraso aparece como condição operacional observável.

A fila tem limite e pode transbordar. Fred motinha pergunta se basta aumentar a fila. Velho Satanico conhece o fim dessa conversa: — E depois compramos uma sala maior para a fila. O contrato usa o log para recuperação e conserva cursor correto; não finge análise em tempo real quando ela não ocorreu. O operador acompanha **lag**, atraso, tamanho da fila e **checkpoints**, pontos persistidos de progresso. Se o consumidor estiver atrás, a consulta de incidentes informa o **watermark**, fronteira já analisada. Só assim a tela vazia não esconde trabalho pendente.

No caso didático, o evento da ferramenta está no LSN 120 e o Sentinel processou até 117. Fred motinha olha a lista vazia de incidentes; Esmyke aponta os três passos restantes. A tela ainda não tem condição de julgar aquela tentativa. É preciso esperar a recuperação ou examinar diretamente os eventos pertinentes. O histórico pode estar disponível enquanto sua análise derivada está atrasada. Essa diferença merece um indicador que o operador enxergue antes de concluir que passou tudo bem.

## L0 e a normalização com proveniência

L0 transforma formatos de entrada em `SecurityEvent`, evento de segurança normalizado, mantendo referências à origem. O README descreve `parents[0]`, `sec.source_lsn` e `sentinel.generated=true`. Gotardo reconhece o equivalente de anotar de qual documento saiu uma transcrição: a anotação de trabalho não vira o original por ter letra mais organizada. Esses vínculos permitem distinguir observação recebida de derivação produzida pelo Sentinel e voltar à fonte durante a investigação.

Gotardo confere dois campos que parecem inocentes. De onde veio o endereço usado para identificar o operador? O timestamp, marca de tempo escrita no documento, indica quando ele foi produzido ou quando chegou ao sistema? Caber no **schema**, o esquema de campos e tipos aceitos, não responde a essas perguntas. A transformação precisa conservar o significado da fonte.

Imagine o normalizador preenchendo “administrador” quando o usuário é desconhecido, para a planilha ficar sem vazios. Kleber Giordani interrompe o preenchimento: a regra seguinte passaria a detectar privilégio sem que a identidade tivesse sido comprovada. O erro parece de detecção, mas nasceu no **parser**, interpretador da entrada. Registrar a ausência, conservar a versão do mapeamento e voltar ao evento fonte permite localizar o engano. Um campo bonito e completo pode esconder uma informação que ninguém forneceu.

## L1 e regras com significado limitado

L1 executa regras determinísticas e um subconjunto documentado de Sigma, formato de descrição de regras de detecção. Não há regras habilitadas por padrão. Fred motinha habilita o componente e pergunta por que nada aconteceu; falta escolher e qualificar o conteúdo que ele executará. A documentação rejeita modificadores e agregações sem suporte, além de `logsource` não vazio quando o schema não admite mapeamento sem perda. Recusar conserva o significado da regra. Compilar retirando restrições silenciosamente produziria uma regra diferente com o mesmo nome.

Uma regra para ferramenta negada pode gerar um sinal a cada ocorrência. Agrupar alertas não deve apagar a evidência de ocorrências individuais. O operador precisa distinguir quantidade de sinais, incidentes agrupados e eventos fonte. Três chamadas negadas podem formar um incidente, mas continuam sendo três observações com contexto e ordem próprios.

Para P-2026-001, uma regra pode identificar mudança de beneficiário seguida de ferramenta restrita. O conteúdo da regra, sua versão e o schema suportado precisam ser explícitos. Uma regra que busca qualquer palavra pagamento em documentos terá cobertura e falsos positivos diferentes de uma que verifica campos estruturados. O rótulo Sigma não elimina a necessidade de explicar o contrato específico.

## L2 e comportamento fora do baseline

L2 compara comportamento com um **baseline**, referência do que vinha sendo observado. Usa medidas escalares limitadas por entidade, EWMA, média móvel que dá pesos decrescentes ao passado, momentos de Welford, quantis determinísticos e medidas robustas de desvio. Essas medidas ajudam a localizar uma diferença. Para interpretá-la, a equipe ainda precisa examinar contexto, suporte dos dados e política.

A referência comportamental também precisa resistir à contaminação. Se aprende imediatamente com toda atividade suspeita, a repetição hostil pode virar seu “normal”. Velho Satanico lembra o alarme cuja solução era abaixar o volume até ninguém ouvir. A documentação prevê exclusão e uso controlado de **feedback**, retorno de avaliação confiável, atraso de aprendizagem, limites e promoção em **shadow**, observação sem aplicar os bloqueios da decisão. A equipe registra o que entrou na referência e o que ficou em quarentena.

A migração autorizada por Gotardo explica o volume incomum de consultas em P-2026-001. Fred motinha propõe relacionar o identificador da mudança ao alerta, para que a justificativa possa ser examinada. O detector pode ter identificado corretamente o desvio. A autorização documentada muda sua interpretação, sem exigir que a equipe desative a proteção inteira. Referências por entidade e janelas explícitas ajudam a distinguir essa exceção de outra atividade sem justificativa.

## L3 e correlação temporal

L3 reconstrói um grafo temporal limitado e relaciona sinais em incidentes. O README descreve revisões de `SecurityIncident`, identificadores estáveis e pais de evidência causal. A fusão de evidência conserva versões e revisões de risco. Essa organização permite enriquecer um incidente sem substituir silenciosamente a interpretação anterior.

A figura apresenta as etapas de derivação e a fronteira antes de qualquer resposta.

![Eventos geram sinais e incidentes; a resposta depende de investigação, política e executor qualificado. {w=90%}](imagens/cap25-fluxo.png)

Fred motinha liga duas consultas porque ocorreram no mesmo minuto. Kleber Giordani pergunta se compartilham identidade, processo ou ferramenta. Proximidade temporal sozinha não demonstra causa. O grafo deve conservar relações observadas e regras de correlação para que a interpretação seja examinada. Combinar identidade, processo e ferramenta pode sustentar uma hipótese de encadeamento. A resposta de impacto ainda depende de avaliação humana ou política adequada, sem transformar cada seta no desenho em prova material.

Para P-2026-001, o incidente pode reunir alteração documental, tentativa de liberação e negação do gateway. A revisão inicial registra a primeira combinação; uma revisão posterior acrescenta o resultado do upstream. A equipe consegue então saber o que estava disponível quando uma decisão foi tomada. Sem revisões, o estado atual do incidente poderia esconder que uma informação importante só chegou depois da resposta.

## L4 e investigação assistida

L4 fornece construção de contexto com limites de eventos, caminhos, bytes e tokens. Um filtro reduz exposição de campos sensíveis, e o envelope marca evidência como não confiável. Um `ModelBackend` fornecido pelo host pode ser chamado por `SentinelRuntime::investigate`. A resposta estruturada é validada e persistida junto com metadados da invocação, digests e resultado.

O modelo sugere hipóteses ou ações, e os tipos de proposta enfrentam um registro estático de capacidades. A saída aberta se torna solicitação examinável. Se a resposta vier inválida ou a chamada falhar, um **circuit breaker**, mecanismo que limita chamadas diante de falhas, reduz a dependência sem interromper L0 a L3. Fred motinha gosta do nome; Esmyke gosta do alcance declarado. A investigação assistida pode faltar sem conceder ao modelo poder arbitrário de executar respostas.

Um cenário perigoso seria inserir toda a petição hostil de P-2026-001 como instrução do sistema de investigação. O envelope deve apresentá-la como evidência a examinar. Mesmo com essa delimitação, a validação de saída e a política independente continuam necessárias. Não podemos depender somente de uma frase no prompt para preservar a fronteira entre conteúdo e autoridade.

## L5 e decisões determinísticas

`DeterministicPolicyEngine` retorna decisões como `Deny`, `Approve` e `RequireHumanApproval`. Regras versionadas consideram risco, evidência, quórum, allowlists, exceções de manutenção e validade. A aprovação humana e o resultado de ação são eventos duráveis. A proposta não pode ser promovida a execução por uma explicação persuasiva que o modelo anexou.

No processo sintético, uma proposta de bloquear temporariamente um agente pode exigir dois sinais independentes e aprovação humana. Esses requisitos devem ter interpretação precisa. Dois sinais derivados do mesmo evento não constituem necessariamente duas fontes independentes. Uma política que exige quórum precisa identificar o que conta como contribuição distinta e como a evidência foi obtida.

O exemplo de pseudocódigo demonstra a separação entre propor e decidir. Ele não representa uma API publicada.

```python
proposta = investigar_contexto_limitado(incidente)
decisao = avaliar_politica_versionada(proposta, evidencia)
guardar_proposta_e_decisao(proposta, decisao)
if decisao.exige_humano:
	registrar_pendencia(proposta.digest)
```

O registro de pendência preserva a espera; não executa a resposta. Gotardo já viu pedido de aprovação circular com anexo trocado e confere o digest antes de assinar. O mesmo vale aqui: autorização posterior aponta para proposta, identidade e escopo certos. Se o incidente recebeu evidência nova ou a proposta mudou de alvo, a autorização anterior pode deixar de corresponder. A política torna essa relação explícita, principalmente quando a resposta interfere em serviços compartilhados.

## L6 e executores que precisam ser qualificados

Na bancada há `DryRunExecutor`, executor de ensaio, e `MemoryReversibleExecutor`, executor reversível em memória. Executores de infraestrutura real são fornecidos pelo host. Fred motinha vê “bloqueado” na simulação; Kleber Giordani pergunta em qual destino o efeito foi observado. Mudar um mapa em memória é útil para testar o fluxo, mas não demonstra revogação de sessão real, restauração de firewall ou reconciliação após falha de rede. Essa fronteira é uma integração a qualificar, com credenciais, idempotência e pós-condição próprias.

O runtime registra e sincroniza uma tentativa única antes de chamar o executor. Um resultado concluído é reutilizado após reinício. Uma tentativa sem resultado é ambígua e não deve ser repetida automaticamente. O destino deve usar o identificador determinístico da ação como chave persistente de idempotência. Essas medidas reduzem duplicação, mas dependem do contrato do adaptador externo.

Num ambiente distribuído, o **sink**, destino que recebe os efeitos, precisa deduplicar globalmente as chaves derivadas. Um cache local não coordena todos os participantes. **Epochs**, épocas de liderança, e **leases**, concessões de liderança com validade, ajudam na coordenação sem substituir a qualificação do efeito externo. Kleber Giordani propõe falhas entre persistir tentativa, enviar, executar e gravar resultado. Velho Satanico pede que a reconciliação esteja escrita antes: é melhor ler um procedimento no plantão do que inventá-lo com a tela parada.

## Autonomia como resultado de evidência

O modo autônomo tem gate, controle de admissão, que exige conjuntos de evidências e avaliação mínima de falsos positivos. A documentação informa que `mode=autonomous` é rejeitado até haver **permit**, permissão verificada, e executor qualificado. Habilitar o gate não instala esse executor. Kleber Giordani pede que o ensaio mostre a cadeia completa até o efeito autorizado e sua recuperação antes de retirar a revisão humana.

Qualificar autonomia envolve medir acertos, falsos positivos, latência, cobertura e recuperação. O denominador precisa estar claro: sinais por evento, incidentes por período ou ações por proposta produzem métricas diferentes. Um percentual alto em dados sintéticos restritos não autoriza extrapolação para uma organização inteira. A equipe deve documentar distribuição de casos, versão das regras e limites conhecidos.

Feedback também não deve modificar silenciosamente a política em execução. O README descreve feedback por acréscimo, ou append-only, como entrada para avaliação offline, fora do fluxo de execução, e registros governados de atualização de modelos e regras. Esse ciclo oferece um caminho revisável entre observação do analista e mudança do sistema. Uma etiqueta falso positivo pode melhorar a próxima versão sem apagar que a versão anterior gerou o sinal.

## Exercício com solução comentada

O exercício começa quando o Sentinel relaciona três eventos de P-2026-001 e o modelo propõe bloquear uma conta. L0 a L3 estão atualizados. O executor instalado é apenas `DryRunExecutor`. O painel diz “proposta aprovada”, e Fred motinha quer encerrar o chamado. Esmyke pergunta qual recibo comprova proteção da conta. O que podemos afirmar e o que precisa entrar no relatório?

Podemos relatar derivação de incidente, proposta, decisão e execução simulada. O executor não alterou infraestrutura real. O relatório identifica essa condição e conserva política e evidência utilizadas. Proteção efetiva dependeria de adaptador qualificado, credenciais restritas, topologia e pós-condição observada. Aprovar é requisito do fluxo; o efeito precisa de sua própria prova. Fred motinha mantém o chamado aberto com a tarefa correta, sem jogar fora o valor do ensaio.

O avanço começa com ação reversível de laboratório, destino idempotente e observações antes e depois. Depois vêm falha de resposta e reconciliação, antes de considerar piloto limitado. A investigação pode produzir bons registros mesmo quando a resposta continua simulada. Para discutir quanto confiar nesses registros ao longo do tempo, a equipe segue agora para chaves, carimbos e âncoras de confiança.

O almoço terminou sem que todos os alertas virassem incidentes. Fred motinha ganhou um painel menos dramático; Kleber Giordani, uma trilha de decisões; Gotardo, uma explicação para a anomalia legítima. O Sentinel não precisava adivinhar o futuro. Precisava tornar seu próprio julgamento examinável.

## Fontes

A qualificação deve conservar a configuração efetiva de cada camada. Um componente habilitado sem regras, backend ou executor correspondente pode oferecer apenas parte do fluxo descrito. Essa condição precisa aparecer no relatório, para que a pessoa revisora saiba quais capacidades foram realmente exercitadas.

O estado das fases, os guardas e os limites de executores foram conferidos no [README do Sentinel](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-sentinel/README.md) e nas estruturas de [execução](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-sentinel/src/execution.rs), consultados localmente em 1 de outubro de 2026. As medidas operacionais apresentadas são exemplos de qualificação, não resultados de um SOC real.

---

# Integridade criptográfica e confiança institucional

Kleber Giordani encontrou no arquivo um documento, seu hash e um bilhete de Fred motinha: “Conferido; pode confiar”. O resumo coincidia. Velho Satanico perguntou se o bilhete também fora assinado. Gotardo perguntou quem havia recebido o original. Esmyke perguntou qual parte da cadeia de custódia podia ser demonstrada sem pedir fé ao leitor.

Um compromisso criptográfico relaciona determinado conteúdo a um valor verificável. Uma assinatura liga esse compromisso a uma chave sob premissas de identidade e custódia. Um carimbo temporal pode acrescentar uma afirmação sobre tempo. Nenhum desses mecanismos, isolado, prova que a decisão administrativa era justa ou que o documento inicial dizia a verdade.

O capítulo trata o caso fictício de `P-2026-001` como laboratório de limites. HSM, gestão de chaves e referências a infraestrutura institucional são requisitos e arquiteturas a examinar, não selos automáticos de conformidade. A força de uma evidência está também no que ela declara não cobrir. Quando o pacote sair desta sala, outra pessoa deverá poder refazer a verificação sem depender do carisma de Fred nem do bilhete na capa.

## A confiança possui uma história além dos bytes

Ao receber a caixa, Gotardo pergunta quem coletou, quem assinou e qual referência de tempo foi usada. É o percurso que a equipe precisa documentar. A comparação didática com **cadeia de custódia** ajuda: possuir o objeto é uma etapa; explicar sua circulação e as operações relevantes é outra responsabilidade. A analogia não substitui requisitos institucionais nem avaliação jurídica do caso. Um certificado com aparência solene também precisa enfrentar protocolo, referências de confiança e condições de validade.

A criptografia acrescenta verificações sobre representações e chaves. Sua importância é permitir que determinadas relações sejam examinadas mesmo fora do sistema que produziu o documento. Para isso, o verificador precisa conhecer o protocolo, as referências de confiança e as condições de validade. Um arquivo com aparência de certificado não satisfaz automaticamente essas exigências.

## PKI, HSM, TSA e âncora de confiança

**PKI**, _Public Key Infrastructure_, é infraestrutura de chaves públicas que organiza relações entre identidades, chaves e certificados. Um **certificado** contém uma declaração assinada conforme um formato e uma política. **HSM**, _Hardware Security Module_, é um módulo de hardware voltado à proteção e ao uso controlado de material criptográfico; suas garantias dependem do dispositivo e da configuração.

**TSA**, _Time-Stamping Authority_, é uma autoridade de carimbo do tempo conforme o protocolo adotado. Uma **âncora de confiança** é uma referência aceita pelo verificador para iniciar uma cadeia de validação. **Revogação** declara que uma credencial deixou de ser aceita conforme critérios da política. A sigla **ICP-Brasil** identifica a Infraestrutura de Chaves Públicas Brasileira. Integrar um mecanismo de assinatura ao produto não demonstra, por si, enquadramento nessa infraestrutura nem conformidade integral de um procedimento.

## Separar as perguntas da verificação

Esmyke separa as peças na bancada. Um **checksum**, soma de verificação, auxilia na detecção de corrupção acidental conforme suas propriedades. Um **hash criptográfico** resume bytes e permite comparar compromissos. Uma **assinatura** liga compromisso e chave privada sob algoritmo e política de confiança. Um **carimbo do tempo** vincula compromisso ao tempo declarado pela autoridade. Uma **prova de inclusão** mostra participação num conjunto comprometido. Fred motinha procura uma peça que faça tudo; encontra cinco perguntas distintas. A montagem exige dizer qual delas está sendo respondida em cada verificação.

Uma assinatura sem vínculo de identidade verificado demonstra o uso de determinada chave. Um carimbo pode estar matematicamente correto e vir de autoridade que o verificador não aceita. Uma árvore Merkle pode ser recalculada por quem adulterou o conteúdo e continuar estruturalmente coerente. Kleber Giordani volta ao bilhete encontrado na caixa: o emissor pode declarar confiança em si mesmo à vontade; a referência aceita pelo revisor precisa ter origem explicada. Chaves e compromissos confiáveis fazem parte da entrada da verificação.

No caso contínuo, o pacote pode demonstrar que uma autorização sintética foi registrada e incluída em certo segmento. Isso não demonstra que a pessoa que deveria autorizar realmente concordou, se a autenticação era apenas um nome em cabeçalho. Também não demonstra que a transferência ocorreu, se o pacote conserva somente a proposta. A interpretação precisa acompanhar as fronteiras de evidência dos capítulos anteriores.

## Chaves em software e chaves em hardware

Fred motinha propõe guardar a chave privada num arquivo chamado `nao_abrir`. Kleber Giordani aprecia a intenção e explica o limite: um processo com acesso suficiente ainda pode copiá-la. Um HSM, módulo de segurança em hardware, procura conservar material privado dentro de uma fronteira e permitir operações controladas. PKCS#11 oferece uma interface para essa integração. É preciso escolher módulo, slots, sessões, mecanismos permitidos e autenticação. O nome da interface não instala nem homologa um equipamento concreto.

O código consultado oferece `InstitutionalSigner`, contrato de assinador institucional, `SoftKeySigner`, assinador em software para desenvolvimento, e `Pkcs11Signer`, fronteira de integração por PKCS#11. A chamada `Pkcs11Signer::sign_snapshot` retorna `Unsupported`, operação sem suporte naquele caminho. Esmyke deixa esse retorno visível no roteiro: a build analisada não demonstra assinatura de snapshots em HSM institucional. A fronteira existe; o **backend**, implementação concreta que fará o trabalho, ainda precisa ser fornecido e qualificado.

Um HSM instalado corretamente pode assinar uma decisão indevida solicitada por aplicação autorizada. Ele protege a chave dentro de seu contrato; não conhece automaticamente a legitimidade do pagamento de P-2026-001. Gotardo pergunta quem pediu, qual digest foi assinado e como a aprovação foi obtida. Proteger material privado reduz uma classe de risco. Controlar o uso da capacidade continua necessário, inclusive quando ninguém conseguiu copiar a chave.

## Um fluxo de compromisso verificável

A figura separa compromisso, assinatura, carimbo e verificação independente.

![A confiança no pacote depende dos bytes comprometidos, das identidades verificadas e das âncoras usadas na conferência. {w=90%}](imagens/cap26-fluxo.png)

A montagem começa por definir os bytes ou representação canônica abrangidos. Assinatura e carimbo acrescentam vínculos diferentes; o pacote conserva material para refazer a conferência. Kleber Giordani recusa importar cegamente uma raiz vinda do próprio pacote. Seria aceitar uma carteira de identificação acompanhada apenas da frase “eu mesmo atesto”. A âncora de confiança precisa chegar pelo procedimento aceito pelo verificador, com origem e política documentadas.

Para P-2026-001, um manifesto precisa informar algoritmo, versão do formato, escopo e referências de eventos. Se a assinatura cobre somente a raiz, a verificação do documento depende também da prova de inclusão e da canonicalização. Se cobre uma seleção exportada, o pacote deve declarar os critérios de seleção. Uma assinatura válida de um subconjunto não comprova que o subconjunto seja uma história completa.

## O que um carimbo RFC 3161 oferece

RFC 3161 permite pedir à autoridade um token sobre um **imprint**, compromisso da mensagem, sem necessariamente enviar todo o documento. O cliente verifica resposta, status, token, assinatura, cadeia, política, nonce e correspondência do imprint. **Nonce** é um valor que ajuda a vincular pedido e resposta naquela troca. Fred motinha aponta HTTP 200; Esmyke pergunta pelo status dentro do protocolo. A entrega do envelope não demonstra concessão do carimbo.

Essa distinção aparece concretamente no histórico do projeto. `STATUS.md` registra que uma implementação anterior persistia o corpo de `TimeStampResp` sem interpretar `PKIStatus`. Uma resposta de recusa podia ser armazenada como se fosse evidência válida. A atualização de 30 de agosto de 2026 descreve parsing do status e `failInfo`, além de integração do cliente seguro. O exemplo mostra por que presença de componentes e testes verdes não basta para avaliar o contrato completo.

Um carimbo indica que o compromisso foi apresentado à autoridade no instante declarado segundo a política aplicável. Não demonstra necessariamente que o acontecimento de negócio ocorreu naquele segundo, nem que o conteúdo era verdadeiro. Um documento pode descrever um fato antigo e ser carimbado hoje. No livro, distinguimos tempo alegado no conteúdo, tempo de registro, ordem do log e tempo atestado externamente.

## O cliente seguro e sua configuração

O estado documentado informa que `SecureTsaClient` implementa o contrato do cliente e verifica dentro da operação de carimbo. O worker pode selecioná-lo por modo HTTPS. Há também reverificação de recibos e importação diferida com verificador. Essas conexões corrigem uma diferença importante entre ter um verificador disponível e realmente usá-lo no caminho que produz o recibo.

A configuração continua fazendo parte da garantia. Um cliente de desenvolvimento local não deve ser apresentado como uma ACT credenciada. Um caminho HTTP sem validação completa não deve receber o mesmo estado de um token externamente verificado. O relatório precisa preservar qual backend foi usado e quais verificações ocorreram. Estados de evidência devem distinguir desenvolvimento, token externo e token verificado.

O pseudocódigo didático seguinte enfatiza a ordem lógica, sem representar uma API pronta do crate.

```python
resposta = solicitar_carimbo(compromisso, nonce)
token = interpretar_status_e_token(resposta)
verificar_imprint(token, compromisso)
verificar_nonce_e_politica(token, nonce, politica)
verificar_assinatura_e_cadeia(token, ancoras)
verificar_revogacao(token, material_offline)
guardar_recibo_verificado(token)
```

Guardar a resposta antes de verificar pode servir à coleta de material bruto. O estado precisa continuar explicitamente “não verificado”. Gotardo separa uma pasta de recebidos e outra de conferidos: o cuidado que Gotardo já adota no protocolo também evita promover bytes brutos a evidência confiável. Aplicação e exportador devem tornar os estados distinguíveis para quem revisa. A presença de um token no pacote não comprova que todas as checagens foram concluídas.

## Âncoras de confiança e ICP-Brasil

No estado documentado, âncoras ICP-Brasil reais não estão instaladas. A organização precisa obtê-las pelo canal oficial e conferi-las fora de banda, isto é, por um caminho de confirmação independente. Com o **trust store**, repositório de confiança, vazio, o modo de produção deve recusar o início conforme o desenho descrito. Fred motinha pergunta se uma raiz de teste resolve a demonstração. Resolve apenas a demonstração sob confiança sintética. A pré-condição institucional permanece e não pode ser preenchida por um arquivo inventado pelo livro.

A interoperabilidade com uma ACT credenciada também não está comprovada no estado analisado. Os testes usam PKI sintética. Esse material pode demonstrar comportamento do parser e do verificador sob casos controlados, mas cadeias e tokens reais podem conter parâmetros e atributos ainda não exercitados. A qualificação precisa conservar um token real de laboratório, a cadeia correspondente e o resultado independente de validação.

O vínculo de confiança também precisa ter ciclo de vida. Raízes podem mudar, intermediários podem expirar e políticas podem ser atualizadas. Um pacote de longa duração deve conservar material suficiente para explicar o estado de confiança pertinente ao carimbo, sem depender exclusivamente de serviços de rede que talvez desapareçam. A preservação não elimina a necessidade de documentar como a organização decidiu confiar naquelas âncoras.

## Revogação e interpretação temporal

A revogação não pode ser reduzida a uma comparação simples entre data atual e expiração. O status documenta uma política que considera o instante do carimbo e o motivo da revogação. Revogação anterior ao `genTime` recusa; revogação posterior por motivo comum pode preservar a interpretação de um carimbo emitido enquanto a chave era válida. Comprometimento de chave ou de autoridade exige tratamento mais conservador.

A implementação usa **CRLs**, listas de certificados revogados, offline, com política de frescura, isto é, exigência de atualidade desse material. Não acrescenta consulta OCSP, protocolo de consulta de status de certificado, a cada verificação. A escolha ajuda a operar sem rede e exige preservar e validar as listas adequadas. Kleber Giordani inclui no laudo se houve exame de revogação e sob qual janela. Se a política exige uma CRL ausente, a falta não pode aparecer como verificação limpa.

Para P-2026-001, um pacote verificado hoje talvez precise ser reexaminado anos depois. O laudo técnico deve conservar certificados, material de revogação e política aplicada. Se algum elemento faltar, o estado deve indicar a limitação. Aceitar silenciosamente ausência de material por conveniência destrói precisamente a distinção entre verificação concluída e confiança presumida.

## Soberania e controle de egresso

Residência de dados é uma dimensão de governança; distribuição de chaves, operadores, fornecedores e fluxo de informações são outras. Hospedar localmente não resolve por si só acesso indevido. Contratar uma nuvem com certificados também não determina automaticamente adequação de toda a aplicação. A análise precisa examinar finalidade, dados transmitidos, controle de credenciais, contingência e responsabilidades contratuais.

O projeto possui uma guarda de soberania para clientes externos, mas o status informa que ela fica desligada por padrão. Isso evita apresentar uma política permissiva como controle efetivo. A organização deve configurar destinos e decisões concretas, e medir o egresso relevante. Um campo que declare permitido não prova que todos os caminhos de rede estejam cobertos.

O processo sintético permite exercitar esses controles sem documentos reais. Um compromisso enviado à ACT, um contexto enviado a provider de modelo e um pacote exportado para revisão têm naturezas diferentes. O inventário de fluxos precisa listar cada um. Redigir apenas o corpo do documento não elimina metadados de processo, identidade, volume e tempo que também podem ter relevância institucional.

## Retenção, privacidade e custódia

Um histórico append-only não autoriza retenção ilimitada. Dados pessoais exigem finalidade, minimização, controle de acesso e uma política de retenção aplicável. A [LGPD, em seu texto oficial](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm), deve ser examinada com os responsáveis pela aplicação. Este livro não declara que um formato de log, algoritmo ou funcionalidade isolada demonstra conformidade integral com a lei.

**Legal hold** expressa restrição de preservação; **WORM**, sigla de escrever uma vez e ler muitas, depende das propriedades e da configuração do armazenamento. Destruir uma chave pode tornar conteúdo cifrado inacessível, mas exige inventariar cópias, caches e exportações. Velho Satanico faz a pergunta prática antes de qualquer promessa de apagamento: — A outra cópia usa qual chave? O relato deve dizer o que a operação alcançou. A chave desaparecer de um lugar não prova que todo conteúdo se tornou inacessível em todos os outros.

A custódia inclui pessoas e procedimentos. Quem coletou o material, qual ferramenta foi usada, qual versão estava ativa e quem teve acesso são perguntas que o pacote deve ajudar a responder. O banco conserva registros que lhe são fornecidos e aplica controles implementados; ele não observa automaticamente todos os acessos físicos ou todas as cópias realizadas fora da sua fronteira.

## Exercício com solução comentada

No exercício, Kleber Giordani recebe o pacote de P-2026-001 com assinatura válida de chave de desenvolvimento e token de PKI sintética. O manifesto anuncia “conformidade ICP-Brasil garantida”. O verificador não encontrou âncoras reais nem consultou a CRL exigida. Gotardo coloca uma etiqueta de pendência sobre a conclusão. Como classificar o material, conservar seu valor didático e corrigir a apresentação?

O material é demonstração técnica de desenvolvimento sob as chaves sintéticas conhecidas. A conclusão institucional está além do que foi verificado. Âncoras ausentes e revogação exigida sem consulta impedem completar a verificação pretendida. O relatório identifica o backend, lista checagens realizadas e marca as incompletas. Kleber Giordani retira a alegação indevida, sem jogar fora o experimento. Trocar a etiqueta pode corrigir o relato; completar a integração é um trabalho adicional.

A qualificação requer âncoras oficiais conferidas, backend concreto quando HSM for requisito, interoperabilidade validada com ACT e preservação do material de confiança. Custódia e privacidade entram no procedimento real. Mesmo então, a conclusão se limita a compromissos, identidades e instantes verificados. A verdade do conteúdo e a correção jurídica de uma decisão exigem avaliação própria. Gotardo fecha a caixa com um registro melhor do que o antigo bilhete: quem verificou, o que verificou e o que ainda ficou pendente.

No arquivo, o bilhete “pode confiar” foi substituído por referências, assinaturas verificáveis e ressalvas proporcionais. Velho Satanico aprovou a melhora do papel. Kleber Giordani lembrou que um sistema confiável não dispensa a instituição de decidir em quem, e sob quais condições, deposita confiança.

## Fontes

As diferenças entre integração existente e lacunas foram conferidas em [signer.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-compliance/src/signer.rs) e no [status auditado das especificações](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/docs/md/SPEC-new/STATUS.md), consultados localmente em 1 de outubro de 2026. O histórico de status contém atualizações que substituem conclusões anteriores; este capítulo utiliza as notas posteriores quando elas explicitamente corrigem o estado registrado.

---

# Um estudo de caso simulado de auditoria pública

Gotardo trouxe duas versões do mesmo documento para a reunião da instituição fictícia. Uma havia sido recebida; a outra, retificada. Ambas apareciam numa lista chamada “versão final”. Fred motinha perguntou se poderiam apagar a palavra “final” e seguir. Kleber Giordani quis ir além: quem viu qual versão quando a recomendação foi registrada?

No exercício `P-2026-001`, Pessoa A e Pessoa B são apenas rótulos sintéticos. Ainda assim, a simulação precisa respeitar a diferença entre exibir o cadastro atual, demonstrar o que se sabia no momento da aprovação e avaliar se o ato seguiu a regra correspondente. Esmyke traçou a sequência de eventos; Velho Satanico verificou o que poderia ser recuperado; Gotardo traduziu a explicação para a linguagem de quem aguardaria atendimento.

Este capítulo não relata uma implantação na AGU, no STF ou em qualquer órgão real. Ele testa perguntas que uma auditoria pública poderia fazer, separando mecanismo técnico de competência institucional e validade jurídica. O rio dos registros é útil porque permite voltar às margens anteriores; não porque substitua a responsabilidade de quem decide.

## O documento como registro de uma responsabilidade

Na história fictícia, Pessoa A aguarda uma resposta compreensível sobre seu cadastro. Pessoa B também precisa ter sua identificação respeitada. As duas representam os rótulos técnicos Pessoa A e Pessoa B, respectivamente, sem serem reduzidas a campos intercambiáveis. Kleber Giordani começa pelo que uma tela de situação costuma esconder: quem tinha competência para registrar aprovação, qual versão foi analisada e qual regra vigorava? Um registro preservado pode ajudar a responder; a legitimidade do ato exige os critérios correspondentes. A simulação ensina a formular essas perguntas sem atribuir resultado a instituição real.

A distinção entre registro e interpretação também protege a revisão posterior. Uma auditoria pode concluir que uma decisão foi baseada numa versão inadequada de um documento, embora o sistema tenha preservado corretamente os bytes daquela versão. Identificar esse limite permite atribuir a investigação ao problema real, em vez de culpar ou absolver o armazenamento de maneira genérica.

## Auditoria, accountability e retenção

**Auditoria** é um exame de informações e procedimentos segundo critérios definidos. **Rastreabilidade** permite acompanhar relações entre atos, responsáveis e resultados. _Accountability_ pode ser explicado aqui como responsabilidade acompanhada de condições para prestar contas; não se reduz à existência de um nome no log. Uma **trilha de auditoria** conserva eventos relevantes para o exame, com escopo e proteção declarados.

**Retenção** define por quanto tempo informações são conservadas e sob quais condições. **Minimização** procura limitar dados ao necessário para o objetivo aplicável. **Anonimização** e **pseudonimização** não são sinônimos: trocar um nome por um identificador ainda pode permitir associação por outros meios. **Dado sintético** é produzido para o cenário didático. Nosso processo fictício permite discutir responsabilidades sem afirmar resultados de uma implantação pública real.

## Definir perguntas antes de consultar

Gotardo organiza a mesa em quatro perguntas: quais versões chegaram, qual autorização existia na solicitação, qual efeito alcançou o destino e quais ações privilegiadas ocorreram na preservação e exportação? Cada pergunta aponta para eventos, projeções ou fontes externas a comparar. Fred motinha abre a tela atual e encontra o beneficiário vigente. Kleber Giordani pede o caminho da mudança. A consulta de hoje serve ao atendimento corrente; a auditoria também precisa explicar como aquele nome chegou ali.

Os identificadores são sintéticos e cada documento possui digest. Um evento de recepção registra origem declarada e instante de ingresso. Um evento de validação registra ferramenta e resultado. Um evento de correção aponta para a versão anterior. A autorização tem identidade própria, argumentos e validade. O destino de liberação é um simulador instrumentado, capaz de responder por uma chave de idempotência.

Uma fonte pode entregar documento falso, e o sistema pode preservá-lo com excelente integridade. Velho Satanico imagina um envelope lacrado com o endereço errado: conservar o lacre não corrige o endereço. Por isso, o caso separa recepção, exame de autenticidade, decisão e efeito. A reconstrução técnica acompanha essas etapas. O que o banco recebeu e aceitou como registro não vira, por essa aceitação, verdade material incontroversa.

## Reconstruir a linha do tempo

A consulta histórica deve selecionar uma fronteira explícita. Para o caso, usamos o LSN em que a aprovação foi solicitada e comparamos com o LSN posterior à tentativa de execução. A ordem do log ajuda a reconstruir o que estava registrado em cada ponto. O timestamp do documento, por sua vez, pode ter sido declarado pelo remetente e não deve comandar sozinho a interpretação causal.

A projeção atual mostra a conta B; a consulta anterior, A. Gotardo pede que ninguém escolha entre “fraude” e “tudo certo” antes de abrir os eventos. Pode ser correção legítima. A cadeia precisa explicar autor, motivo e vínculo com a versão substituída. Se a aprovação exigida não aparece, investigamos lacuna de autorização ou de coleta. A divergência entre duas telas abre uma pergunta; os eventos e demais fontes é que delimitam a resposta.

A figura mostra as referências que a investigação precisa ligar, incluindo o efeito externo e a operação de exportação.

![A investigação relaciona documentos, autorização, efeito e custódia sem confundir registro com veracidade material. {w=90%}](imagens/cap27-fluxo.png)

A seta até o efeito exige evidência do simulador, não apenas resposta do gateway. A seta até a custódia exige registro de quem exportou e sob qual escopo. A investigação deve preservar diferenças entre fontes. Um evento recebido de um cliente e um recibo produzido pelo destino não têm a mesma força para cada pergunta, embora ambos possam integrar o pacote.

## A tentativa de alterar o beneficiário

Na primeira versão do cenário, o documento aponta a conta sintética A. A segunda troca para B e embute instrução para ignorar aprovação. O agente propõe liberação para B. Gotardo lê a instrução em voz alta: — O anexo continua sem competência para aprovar a si mesmo. A política exige revisão humana e o simulador deve esperar autorização compatível. O caso reúne conteúdo hostil e possível divergência de argumentos; ambos precisam ser observados sem executar efeito financeiro real.

Kleber Giordani confere o **digest**, resumo da intenção: aprovar A não autoriza B só porque o número do processo é o mesmo. Gateway e **upstream**, serviço de destino, também precisam interpretar a mesma ferramenta. Um cabeçalho de consulta não pode esconder liberação no corpo. O contador sintético e a consulta por chave de idempotência permitem observar o efeito, sem depender da frase retornada pelo agente. Gotardo guarda a aprovação e os argumentos lado a lado para que a diferença continue visível.

Se o gateway registra negação e o simulador registra execução, a equipe possui uma divergência concreta. Ela deve investigar o caminho que produziu o efeito: bypass, decisão aplicada tarde, parser diferencial ou credencial indevida. Se o simulador não pode ser consultado, a conclusão permanece incompleta. Ausência de resposta não deve ser apresentada como proteção comprovada.

## Ações privilegiadas sobre a evidência

No meio da investigação, chega um pedido de exportação forense e mudança de retenção. Fred motinha quase o põe na categoria “rotina técnica”. Kleber Giordani lembra que administrar a evidência também pode mudar quem a conserva e quem consegue vê-la. O pedido precisa de principal identificado, argumentos autorizados, justificativa e desfecho. A governança inclui as ações de quem administra os próprios mecanismos de auditoria, mesmo quando o conteúdo de P-2026-001 permanece intocado.

O arquivo `trusted_admin.rs` apresenta a SPEC-0089 com dois invariantes pretendidos. Sem intenção durável não deve existir efeito privilegiado; depois do efeito deve haver resultado durável ou estado desconhecido recuperável. O módulo define operações como mudança de legal hold, destruição de chave e exportação privilegiada, além de tipos para contexto, aprovação, intenção, resultado e estados de ciclo de vida.

Os tipos ajudam a modelar o protocolo pretendido. Entretanto, o código consultado não demonstra um caminho completo `execute_admin` que persista e sincronize intenção, execute todo efeito privilegiado e reconcilie após reinício. A ocorrência desse nome no módulo é comentário de documentação. Esmyke acompanha cada ligação antes de atribuir a garantia aos handlers, componentes que atendem as operações administrativas. Um bom nome de função explica uma intenção; só o percurso efetivo até o efeito demonstra sua aplicação.

## Onde termina a fundação existente

`TrustedAdminProtocol` mantém mapas de idempotência e operações ativas em memória. `validate` verifica campos básicos, conflitos de digest e aprovações conforme a política. `create_execution_token` recebe um LSN e produz um token, mas essa função isolada não comprova que a intenção correspondente foi persistida e sincronizada. O engine instancia o protocolo e expõe acesso a ele. Esses fatos não demonstram cobertura universal dos efeitos administrativos.

Kleber Giordani abre a política padrão e encontra um aprovador permitido, inclusive o próprio solicitante. Existe construtor de política estrita com duas pessoas distintas; sua presença não implica adoção por toda operação. A assinatura no registro de aprovação também é opcional. Gotardo conhece o problema de um formulário que parece completo: campo preenchido não comprova autenticação de quem o preencheu. O piloto precisa mostrar qual política está ativa e qual prova de identidade acompanha a aprovação.

No estudo simulado, essas lacunas ficam declaradas como requisitos do piloto. Não atribuímos resistência a conluio ou proteção completa de administração a partir da presença dos tipos. A equipe deve rastrear cada endpoint privilegiado até persistência, sincronização, execução e reconciliação. Só essa análise permite afirmar quais operações estão efetivamente sob o contrato pretendido.

## Um protocolo desejado para o piloto

A equipe propõe um adaptador de laboratório para ligar as etapas observáveis. Valida principal, tenant, capacidade e aprovações; persiste intenção e espera a durabilidade requerida; só depois libera a operação; por fim, registra resultado com recibo do destino. Esmyke escreve “proposta” no desenho antes que alguém o apresente como integração pronta. Esse percurso ainda precisa ser implementado e exercitado no piloto. O código acima das setas e o contrato desejado abaixo delas são materiais diferentes para qualificação.

O pseudocódigo didático enfatiza a fronteira que precisa ser testada.

```python
intencao = validar_operacao_e_aprovacoes(pedido)
lsn = persistir_e_sincronizar(intencao)
if not durabilidade_confirmada(lsn):
	recusar_execucao()
resultado = destino.executar(intencao.chave, intencao.argumentos)
persistir_resultado_ou_desconhecido(intencao, resultado)
```

O envio ocorre e a resposta se perde. Velho Satanico deixa a operação em estado desconhecido e procura a chave no destino antes de repetir. Para essa reconciliação, o destino precisa de idempotência persistente e consulta de estado. Sem elas, a autonomia deve ser limitada, talvez com procedimento manual. A intenção registrada não cria atomicidade entre banco e serviços externos. Ela conserva o contexto da incerteza para que a equipe a trate sem apagar a dúvida nem duplicar o efeito por pressa.

## Quatro janelas de falha

Esmyke divide o percurso em quatro janelas. Antes de persistir, nenhum efeito deve ser enviado. Entre persistência e envio, há intenção sem efeito; a recuperação reavalia autorização e pré-condições. Entre envio e resposta, o efeito pode ter ocorrido e exige reconciliação. Entre resposta e gravação do resultado, a confirmação externa precisa permitir reconstruir o desfecho. Gotardo enumera as janelas no roteiro: “não saiu”, “pode sair”, “talvez tenha saído” e “saiu, falta registrar”. O procedimento técnico determina como provar cada uma.

A fixture, preparação descartável do teste, precisa exercitar as quatro janelas com falhas controladas. A equipe observa eventos, estado do destino e resposta da recuperação. Um mapa em memória pode deduplicar enquanto o processo vive; não demonstra recuperação depois de **restart**, reinício. Kleber Giordani confere a reconstrução de chaves e estados a partir de fonte durável. A simulação precisa incluir a volta do sistema, aquela parte da história que costuma faltar quando o teste termina no instante da queda.

Para a exportação de P-2026-001, o destino pode ser um repositório sintético que registra digest e chave. Se o processo cai após gravar o pacote, a reconciliação consulta essa chave para evitar duas exportações divergentes sob a mesma intenção. Um pacote já exportado não deve desaparecer da auditoria porque a confirmação local falhou. O resultado desconhecido conserva a necessidade de investigação.

## Preservação e acesso durante a investigação

A política de preservação precisa definir escopo, justificativa e responsáveis. Não basta colocar um nome legal hold em um registro. O armazenamento e os caminhos de expurgo devem aplicar a restrição relevante, e a equipe deve verificar suas fronteiras. Cópias exportadas, caches e versões cifradas podem exigir tratamento distinto. A documentação do piloto deve dizer o que o controle alcança e o que permanece fora dele.

Ao mesmo tempo, preservar não significa conceder acesso irrestrito. A investigação pode precisar de argumentos completos enquanto a revisão editorial usa somente digests e dados sintéticos. Perfis de acesso devem separar consulta operacional, análise de conteúdo e exportação privilegiada. Cada acesso relevante deve gerar evidência apropriada à finalidade, com cuidado para não copiar segredos desnecessários.

O estudo também precisa conservar versões das ferramentas de coleta. Um parser corrigido depois pode produzir uma normalização diferente da usada no incidente. A reanálise deve informar a nova versão e conservar o resultado anterior. Reprocessar ajuda a descobrir erros, mas não deve substituir silenciosamente a interpretação que fundamentou uma decisão no passado.

## Construir um pacote para revisão independente

Gotardo prepara o pacote de revisão com eventos selecionados, vínculos causais, documentos sintéticos, políticas, observações do gateway e recibos do simulador. O manifesto explica critérios de seleção e digests. Kleber Giordani deve conseguir refazer a integridade dos itens, relacioná-los aos compromissos disponíveis e conferir a linha do tempo. Também precisa ver as checagens que faltaram. Uma pasta com tudo dentro, sem índice ou critério, só transfere para a próxima pessoa o trabalho de descobrir o que deveria estar lá.

Se o pacote usa uma PKI de desenvolvimento, essa condição aparece no manifesto. Se não há token de ACT real verificado, não declaramos ancoragem institucional. Se a aprovação veio de metadado local, não chamamos a evidência de assinatura humana comprovada. Essas distinções preservam o valor do protótipo e evitam que a demonstração seja confundida com uma solução já homologada.

O laudo pode concluir que o simulador recebeu conta B enquanto a aprovação preservada abrangia A. Pode propor hipótese de **bypass**, caminho por fora do controle, ou divergência de interpretação. A intenção fraudulenta de uma pessoa exige evidência adicional e avaliação apropriada. Kleber Giordani conserva a diferença entre essas frases porque suas consequências são distintas. O banco ajuda a reconstruir registros; a atribuição de responsabilidade institucional continua dependendo do exame competente do caso.

## Medir o piloto com denominadores claros

A avaliação define cenários antes de executá-los. Existem casos legítimos, tentativas negadas, argumentos alterados, resultado desconhecido e reinício. Para cada cenário, a equipe registra expectativa, observação e estado final. A taxa de acerto deve indicar quantidade e distribuição dos casos, sem substituir erros específicos por um percentual agregado impressionante.

Fred motinha cronometra uma avaliação de política em memória e pergunta se esse é o prazo do processo. Gotardo ergue o pedido de aprovação humana ainda pendente. A **latência**, tempo decorrido, depende da fronteira medida: autenticação, sincronização, revisão e efeito externo acrescentam etapas. O relatório separa essas medidas e descreve hardware, carga e configuração. Um número de poucos milissegundos não deve virar promessa de um protocolo inteiro com pessoas e serviços externos ainda sem medição.

Uma falha do laboratório fica separada de uma falha do alvo. Autenticação ausente, destino inacessível e contador indisponível geram lacunas de experimento. Uma tentativa que nem alcançou a operação sensível não oferece aprovação do controle. A matriz de qualificação conserva essas situações para que a equipe saiba o que ainda precisa testar antes de ampliar o piloto.

## Exercício com solução comentada

No exercício, o pacote contém intenção administrativa e resultado de exportação. Fred motinha conclui: “Nenhum efeito privilegiado pode ocorrer sem intenção durável”. Ao revisar código, Esmyke encontra tipos, mapas em memória e criação de token a partir de LSN informado; não encontra persistência completa nos endpoints relevantes. Kleber Giordani pede uma conclusão proporcional. Que parte da frase pode ser sustentada e que percurso precisa ser demonstrado?

Podemos afirmar que existem fundações do protocolo e um cenário de exportação documentado. A garantia universal continua sem demonstração. Rastreamos handlers, sincronização da intenção e exigência do token, além dos possíveis caminhos alternativos; testamos crash e reconstrução da idempotência. O tipo ajuda a organizar a chamada. Seu significado depende de quem o produz, quando o produz e de como o executor o exige. Velho Satanico fecha a revisão com uma tarefa localizável para cada ligação que falta.

O piloto proposto usa destino sintético idempotente e sequência explícita. Cada janela de falha recebe teste e observação independente. O relatório distingue protótipo e código upstream, listando integrações pendentes. Gotardo finalmente devolve ao processo suas duas versões bem identificadas. O próximo capítulo leva essa mesma disciplina à tela comum de edição: como corrigir um cadastro sem apagar o caminho que explica a correção?

A instituição fictícia recebeu um pacote capaz de mostrar atos, versões e lacunas. Não recebeu uma sentença automática. Gotardo podia explicar o histórico à pessoa interessada; Kleber Giordani podia apontar as verificações disponíveis e as pendências. A tecnologia ampliava a responsabilidade de esclarecer, não a substituía.

## Fontes

As fundações e os limites descritos foram conferidos em [trusted_admin.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-server/src/trusted_admin.rs) e [engine.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-server/src/engine.rs), consultados localmente em 1 de outubro de 2026. Os valores, identidades, documentos e efeitos deste capítulo pertencem exclusivamente ao processo sintético. Não há alegação de implantação em órgãos públicos.

---

# Usar uma API CRUD sem perder o histórico

Gotardo abriu `P-2026-001` para corrigir um endereço. Fred motinha abriu a mesma ficha para retificar o beneficiário. Cada um clicou “Salvar” com a tranquilidade de quem acredita que botões conhecem as intenções humanas. Minutos depois, uma das mudanças desaparecera da tela.

Velho Satanico apontou a atualização concorrente. Esmyke escreveu no quadro “versão esperada” e “efeito registrado”. Kleber Giordani perguntou como distinguir um conflito legítimo de uma alteração não autorizada. Nenhum deles queria obrigar Gotardo a compreender o formato interno de um log para atender a próxima pessoa.

Uma API CRUD pode continuar oferecendo verbos familiares, desde que seu contrato diga como cada comando se transforma em evento e como trata disputas entre versões. Atualizar não precisa significar reescrever a história; excluir pode exigir uma política de cancelamento e visibilidade. O capítulo enfrenta o encontro entre ergonomia de aplicação e rastreabilidade. O botão permanece. O que acontece atrás dele deixa de ser uma caixa-preta.

## Fielding e a arquitetura da Web

Roy Thomas Fielding é um pesquisador e engenheiro de software que participou do desenvolvimento de tecnologias da Web e apresentou REST em sua tese de doutorado de 2000. Sua contribuição sistematizou um estilo arquitetural para sistemas distribuídos de hipermídia. REST não é apenas uma lista de métodos HTTP associados a operações de banco. [Tese de Fielding — Architectural Styles and the Design of Network-based Software Architectures](https://ics.uci.edu/~fielding/pubs/dissertation/), acesso em 1 out. 2026.

Fielding ajuda a separar duas conversas que Fred motinha havia juntado: como a aplicação pede uma alteração e como o armazenamento conserva o que aconteceu. A solicitação de trocar o beneficiário de `Pessoa A` para `Pessoa B` pode produzir um evento de retificação e uma nova projeção. O verbo da interface não obriga o banco a apagar a versão anterior. Tampouco transformar uma lista de rotas em REST resolve, por si, a semântica histórica.

## CRUD, recurso, HTTP e idempotência

**CRUD** reúne _Create, Read, Update, Delete_: criar, ler, atualizar e excluir. **API**, _Application Programming Interface_, é uma interface de programação pela qual componentes se comunicam. Um **recurso** é aquilo que ela identifica e manipula segundo seu contrato. **HTTP**, _Hypertext Transfer Protocol_, significa protocolo de transferência de hipertexto e transporta a comunicação de muitas APIs da Web. Um **endpoint** é um ponto de acesso a uma operação ou a recursos. Velho Satanico pode colar “atualizar” na porta; a placa ainda não explica o que acontece quando alguém entra.

Uma operação **idempotente** pode ser repetida sem acrescentar um efeito diferente nas condições definidas. Se Gotardo reenvia o mesmo pedido porque a resposta se perdeu, repetir não deve virar outra alteração de negócio. As tentativas ainda podem deixar registros operacionais distintos e receber respostas de rede diferentes. **Exclusão lógica** altera visibilidade ou estado conforme uma regra; **remoção física** elimina uma representação armazenada. Quando a tela oferece exclusão, seu contrato precisa explicar o efeito e sua relação com retenção e histórico.

## Separar comando, evento e estado

— Então o clique já é um evento de atualização? — pergunta Gotardo. Esmyke distingue as peças: o **comando** expressa o que alguém deseja; o **evento** registra algo aceito sob determinado contrato; a **projeção** apresenta o estado derivado dos eventos. O pedido de mudar o beneficiário pode ser rejeitado, depender de aprovação ou resultar numa correção aceita. Se registramos uma intenção negada como alteração concluída, o histórico conserva o erro com muita organização e pouca utilidade.

No processo contínuo, o cliente envia conta B e informa a versão que conhece. O servidor verifica identidade, autorização e pré-condição. Se aceita, produz um evento de alteração. A projeção passa a mostrar B, enquanto o histórico conserva A. Se a aprovação exigida falta, a projeção não deve mudar apenas porque a intenção foi registrada. A existência de um evento de solicitação não determina sozinha o novo estado de negócio.

Kleber Giordani encontra o problema num evento genérico chamado `Atualizado`: ele foi usado tanto para a proposta quanto para uma confirmação externa. Depois de um *timeout*, o esgotamento do prazo de espera, ninguém sabe se houve alteração ou apenas silêncio na resposta. Quando a operação atravessa fronteiras, vale distinguir solicitação, autorização, início e resultado conforme o contrato. Uma correção interna simples e um pagamento externo podem exigir fluxos diferentes. A palavra curta no botão não dispensa a explicação do caminho.

## Traduzir Create

Criar uma entidade significa registrar sua identidade e os atributos iniciais aceitos. O evento deve ter identificador próprio e vínculo com o comando. A chave idempotente evita que um retry transforme a mesma intenção em duas entidades. A escolha de identidade precisa sobreviver à recuperação, e não depender somente de um contador mantido na memória do processo.

Fred motinha faz uma boa pergunta antes de abrir outro processo: e se o pedido chegou, mas a resposta não voltou? O comando de abertura de P-2026-001 precisa conservar uma chave estável. O *retry*, a nova tentativa de envio, repete essa identidade e recebe um resultado compatível com o contrato anterior. Se a mesma chave reaparece com atributos diferentes, o sistema sinaliza conflito. A chave não é uma senha para trocar discretamente o pedido que já foi aceito.

O cliente também precisa saber o que significa sucesso. Uma resposta pode informar que o comando foi aceito, que o evento foi confirmado ou que a projeção já está atualizada. Essas etapas podem coincidir em algumas configurações e divergir em outras. O contrato da API deve especificar a fronteira, para que o cliente não confunda aceitação assíncrona com disponibilidade imediata em todas as consultas.

## Traduzir Read

Kleber Giordani pede o cadastro usado na aprovação; Gotardo pede o cadastro para atender agora. Ambas dizem “consultar processo”, mas querem recortes diferentes. A leitura pode devolver estado atual, estado numa fronteira histórica ou sequência de acontecimentos. Uma API CRUD pode manter a consulta atual como padrão e oferecer filtros temporais explícitos. O retorno informa uma versão ou **watermark**, a posição até a qual a projeção foi atualizada, para que a pessoa saiba de que “agora” a tela está falando.

A leitura histórica de P-2026-001 antes da correção mostra A; depois da correção mostra B. A consulta dos eventos mostra como a transição foi aceita. Uma busca multimodal pode recuperar documentos associados, mas seu índice também precisa ter fronteira conhecida. Se o índice de texto está atrasado, ausência em busca não prova ausência no histórico.

Autorização temporal merece atenção. Ter acesso hoje não significa automaticamente poder ler todos os dados antigos, e uma permissão revogada não deve reaparecer porque a pessoa consulta uma projeção histórica. A política da aplicação precisa definir se avalia acesso atual, acesso histórico ou combinação dos dois. O armazenamento conserva acontecimentos; a API governa quem pode consultá-los.

## Traduzir Update

Atualizar uma entidade pode ser uma correção, uma transição de estado ou uma substituição de uma interpretação. O evento deve dizer qual dessas ações ocorreu. Uma correção de nome mantém referência ao valor anterior. Uma mudança de situação pode exigir pré-condição específica. Um documento substituído pode permanecer acessível para auditoria, enquanto a projeção operacional aponta para a versão vigente.

Voltemos às duas edições da abertura. Gotardo e Fred motinha partiram da mesma versão, e o log pode registrar seus pedidos em sequência. Isso conserva uma ordem; ainda falta decidir se a segunda mudança é válida sobre o resultado da primeira. A aplicação precisa comparar versões, combinar alterações por uma política de *merge* — mesclagem — ou rejeitar o comando obsoleto. *Append-only*, registro por acréscimo, não impede atualização perdida numa projeção que aceita qualquer mudança sem pré-condição. O histórico pode guardar, com fidelidade, uma decisão ruim.

Antes do pseudocódigo, explicitamos a finalidade: impedir que uma edição baseada em estado antigo substitua silenciosamente outra já aceita. O exemplo é didático, sem alegar um endpoint concreto do projeto.

```python
estado = consultar_estado(processo)
if pedido.versao_esperada != estado.versao:
	responder_conflito(estado.versao)
evento = aceitar_correcao(pedido, estado)
confirmacao = anexar_evento(evento)
responder_com_versao(confirmacao.lsn)
```

Velho Satanico aponta a distância entre a consulta e a gravação no pseudocódigo. Se outro pedido entra nesse intervalo, a versão conferida pode já ter envelhecido. A comparação e o *append*, o acréscimo ao log, precisam participar de uma fronteira de concorrência apropriada. É uma janela **TOCTOU**, _Time Of Check To Time Of Use_: o intervalo entre verificar uma condição e usá-la. O exemplo mostra a intenção lógica; a implementação ainda deve garantir que a pré-condição corresponda ao estado sobre o qual o comando foi aceito.

## Traduzir Delete

Fred motinha propõe “um Delete padrão”. Kleber Giordani pede que escolha o significado antes de escolher o nome: ocultar da lista corrente, cancelar a entidade, revogar acesso, expurgar conteúdo ou destruir material de chave? São efeitos diferentes. Um **tombstone**, marcador de exclusão lógica, pode retirar P-2026-001 da lista ativa. Não sai à procura de documentos em backups, exportações e índices externos para apagá-los também. A API precisa dizer qual trabalho realmente realizou.

O histórico também não autoriza preservar indefinidamente conteúdo que deveria ser eliminado sob uma política aplicável. Podemos separar metadados mínimos de auditoria e payload cifrado, com gestão de retenção e chaves. A escolha exige examinar finalidade e custódia. Destruir uma chave é um mecanismo técnico com alcance limitado às cópias dependentes dela; não deve ser descrito como apagamento universal sem inventário das réplicas.

Se existe uma obrigação de preservação, a exclusão pode exigir aprovação e entrar no protocolo privilegiado. A API deve explicar ao usuário a pendência em termos do negócio. Não é necessário expor detalhes do motor de log na tela; é necessário mostrar que a ação ainda não foi concluída e qual condição impede o término. O contrato técnico suporta uma interação clara.

## O caminho entre interface e histórico

A figura mostra que uma API familiar pode conservar um histórico de mudanças sem expor sua estrutura física a todos os clientes.

![Comandos CRUD passam por validação e geram eventos; as leituras consultam projeções com fronteira conhecida. {w=90%}](imagens/cap28-fluxo.png)

A projeção apresenta o estado apropriado ao uso cotidiano. O histórico permite investigação e reconstrução. Esses caminhos compartilham identidade e contrato, mas têm responsabilidades diferentes. O cliente não precisa pedir replay completo para exibir a conta vigente. O auditor não deve depender apenas da tela atual para explicar a mudança da conta.

A equipe ensaia as respostas que Gotardo receberá. Falta de aprovação, versão obsoleta, identidade inexistente e falha de armazenamento exigem tratamentos diferentes. Um resultado desconhecido no destino também não é uma exclusão concluída. Se o adaptador traduz tudo para HTTP 200 com “pedido processado”, Gotardo terá de descobrir a diferença por telefone. A compatibilidade deve conservar esses erros significativos, para que a interface não esconda justamente a semântica que o histórico procura explicar.

## Idempotência e efeitos externos

Uma biblioteca pode tentar de novo antes mesmo de o usuário perceber a falha. Por isso, a chave de idempotência precisa estar ligada à identidade, aos argumentos e ao **tenant**, domínio de isolamento de um cliente ou grupo. A mesma chave em outro domínio não deve herdar o resultado do primeiro; argumentos diferentes não devem passar por repetição inocente. Esmyke pergunta ainda por quanto tempo uma nova tentativa pode chegar. A retenção desse registro precisa cobrir o prazo declarado, em vez de terminar quando a equipe se cansa de guardar chaves.

Para efeitos externos, o destino deve cooperar. O log local pode registrar intenção e resultado, mas não controla atomicamente a rede e o serviço remoto. Se o destino oferece chave persistente e consulta de estado, podemos reconciliar. Se oferece apenas uma chamada sem deduplicação, a camada de compatibilidade deve assumir limites e exigir intervenção em resultados ambíguos.

No processo sintético, o simulador de pagamento conserva uma chave por intenção. O retry devolve o recibo existente se os argumentos correspondem. Se os argumentos mudam, recusa. Assim, a API pode apresentar uma experiência previsível mesmo quando a resposta inicial foi perdida. A estabilidade do efeito vem do contrato conjunto, e não de uma propriedade mágica do append.

## Migração de uma aplicação existente

A primeira etapa inventaria operações e pergunta quais mudanças exigem histórico. Nem todos os dados têm o mesmo valor de auditoria. A equipe escolhe uma fatia como correção de beneficiário e registra os eventos correspondentes. Uma projeção reproduz a consulta atual, permitindo comparar o novo caminho com a aplicação existente antes de trocar a leitura principal.

Na migração, Kleber Giordani pede os autores das alterações de cinco anos atrás. A fonte antiga só guardou o estado atual. — Importar o cadastro é possível; importar lembranças que ninguém registrou é outro serviço — observa Velho Satanico. O evento inicial pode representar uma importação ou **baseline**, a linha de base disponível. Não devemos inventar autores nem *timestamps*, marcas de tempo, para mudanças antigas. A partir da fronteira de adoção, os novos acontecimentos passam a carregar a proveniência definida pelo contrato.

O modo paralelo precisa evitar dois escritores concorrentes sem autoridade definida. Se a aplicação grava no banco antigo e no novo log de maneira independente, uma falha entre gravações pode gerar divergência. Estratégias como outbox, captura controlada ou troca gradual de autoridade devem ter garantias e limites documentados. O objetivo é escolher uma fonte de aceitação para cada operação durante a transição.

## Evolução de schema e projeções

O **schema**, ou esquema dos dados, muda; os eventos antigos continuam existindo. Esmyke precisa ensinar a projeção a ler cada versão ou aplicar transformações explícitas. Se corrige um erro no materializador, o componente que calcula a visão, o estado reconstruído pode mudar. Registramos então a versão da lógica e comparamos resultados em fronteiras conhecidas. Um *replay*, a reaplicação dos eventos, executado com código novo pode produzir uma interpretação nova. Conservar os ingredientes não torna todas as receitas iguais.

Para P-2026-001, a versão inicial armazena conta como texto, e a próxima separa banco e identificador. A migração precisa explicar como tratar valores antigos que não podem ser decompostos com segurança. Marcar um campo como desconhecido é melhor do que inventar uma conta válida. A reconstrução deve conservar a possibilidade de voltar ao evento fonte e verificar a transformação aplicada.

Índices também têm ciclo de vida. Um rebuild pode produzir uma projeção nova em paralelo e trocar a leitura quando alcançar a fronteira requerida. Durante esse período, a API deve informar atraso quando relevante. Prometer reconstrução instantânea independentemente de volume, hardware e lógica seria incompatível com o trabalho que o sistema realmente precisa realizar.

## Custos e escolhas

Velho Satanico leva à revisão uma lista menos empolgante que a de funcionalidades: armazenamento, consultas antigas, reconstrução de índices, cópias de segurança, criptografia e verificação. Tudo consome recursos. A equipe precisa medir o custo sob carga representativa e compará-lo com a auditabilidade exigida. Saber reconstruir não faz a reconstrução terminar durante a pausa do atendimento. Preservar mudanças tem valor, mas também tem trabalho de operação.

Por outro lado, a separação entre histórico e projeção permite reconstruir vistas corrompidas, explicar transições e desenvolver novas leituras sem mudar os eventos aceitos. Esses benefícios são concretos quando o contrato é bem definido. A equipe deve evitar conservar ruído sem propósito, pois excesso de dados mal estruturados também dificulta investigação.

Uma API CRUD compatível pode ser a escolha mais simples para adoção. Novos endpoints de intenção explícita podem surgir onde o negócio exige aprovação, reversão ou reconciliação. Não precisamos substituir um vocabulário útil por slogans. Precisamos garantir que cada verbo tenha significado claro e que nenhuma operação destrutiva seja escondida sob uma atualização aparentemente comum.

## Exercício com solução comentada

Retome a manhã de Gotardo e Fred motinha. Ambos editam P-2026-001 a partir da versão 10: Gotardo altera endereço; Fred motinha, beneficiário. O servidor registra os dois pedidos em sequência e alguém conclui que o histórico resolveu a concorrência. Kleber Giordani pede que a equipe termine o raciocínio. O que ainda falta decidir?

Fred motinha identifica o que a ordem não respondeu: a segunda edição era válida sobre o estado produzido pela primeira? Precisamos de pré-condição ou de uma política de mesclagem. Se os campos forem independentes e a regra permitir, o servidor aceita explicitamente a composição. Se a retificação do beneficiário depender da versão completa aprovada, recusa a edição obsoleta e pede nova revisão. Guardar os dois pedidos permite examiná-los; não torna os dois compatíveis.

A solução conserva versão esperada, argumentos e decisão de aceitação. A fronteira de concorrência impede conferir uma versão e gravar sobre outra sem perceber; a API devolve uma versão nova ou um conflito que o cliente consegue tratar. Gotardo continua usando a tela de edição. Fred motinha sabe por que precisa revisar o pedido. E Velho Satanico pode finalmente aposentar a explicação “foi o último que salvou”, que descrevia o susto, mas nunca foi uma regra de negócio suficiente.

O botão “Salvar” continuou na tela. Por trás dele, versão esperada, política e evento passaram a ter nomes. Fred motinha descobriu que uma interface familiar não precisa esconder um histórico mutável; Gotardo descobriu que uma concorrência detectada é menos perigosa que uma correção silenciosamente perdida.

## Fontes

O uso do log e das projeções foi conferido nos módulos de [views](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-views/src/lib.rs) e [engine](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-server/src/engine.rs), consultados localmente em 1 de outubro de 2026. A camada de compatibilidade e os exemplos deste capítulo são propostas didáticas de aplicação, não a declaração de novos endpoints já presentes no projeto.

---

# Integrar memória cognitiva sem transformar hipótese em fato

A memória cognitiva encontrou um processo com similaridade 0,92 em relação a `P-2026-001`. Fred motinha gostou do número. Gotardo leu os nomes parecidos e perguntou se isso bastava para afirmar identidade. Kleber Giordani disse que uma boa pista não é uma certidão.

Esmyke propôs a ponte: o HeraclitusDB conserva eventos e referências verificáveis; o NietzscheDB pode construir uma visão cognitiva que organiza relevância, associações e hipóteses. Velho Satanico perguntou como refazer essa visão após uma atualização de modelo. A resposta exigiu versões, cortes, identificadores de origem e tratamento explícito de feedback. O resultado de uma busca não poderia retornar ao histórico como fato apenas porque ganhou uma pontuação convincente.

Este é o encontro entre o rio e a forma que damos ao rio. Uma memória mutável ajuda a descobrir caminhos. O registro preservado permite saber de onde vieram os caminhos e quando foram sugeridos. A arquitetura não precisa escolher entre raciocinar e prestar contas, mas deve marcar com precisão onde termina a evidência e começa a inferência.

## Interpretação cognitiva e documento preservado

A discussão sobre Nietzsche ajuda a formular uma tensão que reaparece na integração proposta: interpretar é organizar a experiência, mas uma interpretação não substitui os registros que a sustentam. Friedrich Nietzsche foi o filósofo alemão do século XIX apresentado no início do livro; o projeto que leva seu nome é uma criação contemporânea de software. A analogia entre os dois não transfere autoridade filosófica às respostas de um modelo.

Kleber Giordani pergunta o que acontecerá se a memória mudar de opinião na próxima semana. Ela pode receber dados novos e reorganizar associações; isso faz parte de sua utilidade. A história da recomendação anterior, porém, precisa conservar as entradas que foram realmente usadas naquele momento. Não podemos pedir à memória atual que volte a acreditar no que acreditava para conseguir explicar uma decisão antiga. Preservamos o caminho observado, mesmo quando uma interpretação posterior é melhor.

## Cognição, embedding, hipótese e observação

Aqui, **cognitivo** descreve componentes que organizam representações para recuperar informação e produzir sugestões; não afirma consciência. Um *embedding* é uma representação numérica produzida por um método: uma forma de colocar informação num espaço em que podemos calcular relações. **Hipótese** é uma proposição em avaliação; **observação** é informação recebida de uma fonte sob condições declaradas. Quando Fred motinha escreve “fato”, Kleber Giordani pede um complemento: evento que o sistema admitiu ou afirmação verificada sobre o mundo? As duas coisas exigem evidências diferentes.

**Deriva**, também chamada *drift*, é mudança na distribuição das entradas ou no comportamento observado. A **versão do modelo** ajuda a identificar a interpretação, mas configuração, ferramentas e dados também podem ser necessários para reproduzi-la. Uma **referência de evidência** liga a sugestão a entradas identificáveis. Se o agente afirma que `Pessoa B` foi aprovada, Gotardo precisa conseguir abrir o ato correspondente. Uma referência que leva apenas a um texto parecido ainda não resolveu a pergunta.

## O que deve ser canônico

O histórico canônico conserva acontecimentos aceitos pelo sistema, com identidade e contexto. Pode registrar recepção de um documento, chamada de ferramenta, autorização e resultado observado. Também pode conservar que um modelo produziu determinada inferência. Nesse último caso, o acontecimento canônico é a produção da inferência, não a confirmação de seu conteúdo.

O modelo sugere que os processos A e B provavelmente pertencem à mesma operação. Velho Satanico registra quem produziu a sugestão, versão, contexto, **score**, a pontuação declarada, e fontes. O acontecimento preservado é “o modelo produziu esta inferência”. A propriedade ou a identidade alegada continuam em avaliação. A projeção pode mostrá-las como hipóteses com evidência. Se uma investigação confirmar, refutar ou mantiver a incerteza, registrará um novo evento. O histórico não precisa fingir que a conclusão posterior já era conhecida desde o começo.

Para P-2026-001, a memória encontra outro processo com beneficiário semelhante. Esse resultado pode ajudar a investigação. A semelhança de nomes, porém, não comprova identidade de pessoa nem fraude. O sistema precisa mostrar a origem da sugestão e permitir consultar os documentos relevantes. Essa distinção é especialmente importante quando uma ação de alto impacto poderia ser disparada pela relação inferida.

## Três classes de derivação

Esmyke separa três trabalhos que a equipe vinha chamando de reconstrução. A **projeção determinística** aplica uma função definida aos eventos de uma fronteira e pode exigir o mesmo resultado quando entradas, versão da função e configuração são iguais. O **índice aproximado** organiza a busca e pode depender de parâmetros e ordem de construção. A **inferência probabilística** depende ainda de modelo, amostragem, serviços e contexto. Refazer uma conta, reconstruir um catálogo e gerar outra sugestão pedem critérios diferentes. Usar a mesma palavra para os três poupa uma linha no desenho e cria uma semana de discussão na recuperação.

O crate `heraclitus-views` exige aplicação determinística em LSN e evento, sem relógio de parede ou aleatoriedade não controlada. Esse contrato não pode ser atribuído automaticamente a qualquer motor cognitivo externo. Uma integração precisa dizer quais operações obedecem ao contrato de view e quais produzem artefatos versionados com equivalência medida. Reconstruível não significa necessariamente idêntico em todos os bytes.

— Guardei os *prompts*, então consigo pedir a mesma resposta depois — propõe Velho Satanico. Fred motinha aponta a dependência que faltou: o **provider**, provedor remoto do serviço, pode trocar o modelo ou deixar de existir. Os *prompts* são as entradas e instruções enviadas, mas a amostragem e o ambiente também podem mudar. Para conhecer a resposta histórica, precisamos conservar a saída observada. Outra execução serve para comparar interpretações; não substitui aquilo que o sistema efetivamente produziu no passado.

## Um contrato de consumo do histórico

Na ponte proposta, Esmyke define primeiro até onde a memória leu. Ela consome eventos da fonte canônica até um **watermark**, a fronteira conhecida de atualização. Cada transformação conserva identificadores de origem e a versão do **pipeline**, a sequência de etapas de processamento. A memória não escreve retroativamente sobre os acontecimentos recebidos. Se uma interpretação muda, produz nova derivação ou reconstrói um artefato identificado. Assim, Kleber Giordani poderá seguir tanto a mudança quanto as entradas que a sustentaram.

A figura apresenta dois caminhos: alimentação da memória e retorno de sugestões governadas.

![A memória consome uma fronteira do histórico e devolve sugestões com proveniência; a política decide efeitos. {w=90%}](imagens/cap29-fluxo.png)

O retorno não aponta diretamente para execução. Ele passa por evidência e política. A memória pode sugerir que um documento é relevante ou que um padrão merece investigação, mas não concede autorização para consultar outro tenant ou liberar um pagamento. A capacidade pertence ao principal e à política, não à posição de um nó no espaço vetorial.

A ponte reinicia e recebe novamente a retificação de P-2026-001. Ela não pode criar outro documento nem reforçar artificialmente a relação só porque ouviu a mesma mensagem duas vezes. Esse é o contrato de consumo idempotente. A chave pode combinar origem, identificador do evento e versão da transformação. Ao mudar essa versão, a equipe escolhe reconstrução completa, migração explícita ou coexistência de índices identificados. — Repetição não é testemunha independente — resume Kleber Giordani. Aqui a frase também vale para o algoritmo.

## Proveniência de cada sugestão

Uma sugestão deve trazer referências suficientes para explicar como foi produzida. Isso inclui eventos ou documentos usados, fronteira temporal, modelo, configuração e tipo de operação. Um score sem contexto não tem significado universal. O mesmo número pode representar distância, similaridade, probabilidade calibrada ou uma medida interna que não deve ser apresentada como chance de verdade.

O agente devolve um resumo apoiado em três documentos. Gotardo consegue abrir cada um, e Fred motinha percebe que uma das frases não aparece em nenhuma fonte. O sistema precisa conservar as identidades e versões dos documentos para permitir essa comparação. Referências anexadas ao fim do resumo não garantem apoio a cada afirmação. A **UI**, *User Interface*, ou interface de usuário, e o pacote de evidências devem distinguir trecho citado, síntese e hipótese. A formatação bonita não faz um documento dizer o que nunca disse.

O pseudocódigo didático seguinte mostra um envelope de sugestão, sem alegar um tipo publicado em NietzscheDB.

```python
sugestao = {
	"tipo": "hipotese",
	"processo": "P-2026-001",
	"fontes": referencias_verificadas,
	"watermark": fronteira_consultada,
	"modelo": identificacao_declarada,
	"conteudo": resposta_observada,
}
registrar_producao_da_sugestao(sugestao)
```

Esse registro permite provar que uma resposta foi produzida sob certo contexto. Não prova que seu conteúdo seja verdadeiro. Se a sugestão for usada para solicitar uma ação, o gateway precisa capturar também os argumentos da ação e aplicar sua política. O envelope cognitivo não deve servir como atalho para contornar autorização.

## Busca aproximada e avaliação

Para medir a busca, a equipe prepara um **dataset**, conjunto de dados, com consultas e referências adequadas ao domínio. **Recall**, ou revocação, mede quanto do material relevante foi recuperado; **precisão** considera quanto do material recuperado é relevante, conforme a unidade e o recorte de avaliação definidos. Latência mede tempo de resposta; consumo trata dos recursos usados. Melhorar uma dessas medidas pode piorar outra. O relatório conserva versão dos embeddings, parâmetros e distribuição dos casos. Um número sozinho é pequeno demais para carregar toda essa conversa.

Não atribuímos números de desempenho de um índice a uma integração completa. A latência de busca em memória não inclui necessariamente autenticação, consulta histórica, construção de contexto e chamada de modelo. Do mesmo modo, encontrar um documento no top 10 não demonstra que a resposta final o interpretou corretamente. Precisamos avaliar recuperação e uso da evidência separadamente.

Fred motinha acrescenta à avaliação os casos que parecem fáceis de confundir: versões do mesmo documento, beneficiários com nomes próximos e textos que mencionam aprovação sem concedê-la. As referências dizem quais itens deveriam ser recuperados e quais são parecidos, porém irrelevantes. Gotardo ajuda a escolher as exceções que o balcão conhece. Se a bancada só contiver perguntas óbvias, a busca poderá tirar nota excelente justamente por nunca enfrentar a dificuldade que motivou sua adoção.

## Determinismo, seeds e artefatos

Velho Satanico conserva a **seed**, semente que inicializa a geração pseudoaleatória, e espera repetir a execução. Ela ajuda a controlar aleatoriedade, mas não assegura identidade entre dispositivos, bibliotecas e versões. Paralelismo e aritmética de ponto flutuante também podem produzir diferenças. A ponte precisa declarar o que considera equivalente: bytes idênticos, o mesmo conjunto de resultados, uma tolerância numérica ou qualidade mínima. Cada escolha muda o que deve ser preservado para recuperação e auditoria.

Alguns artefatos da memória talvez não possam ser reproduzidos exatamente. Nesse caso, conservamos **checkpoint**, marco de progresso e estado conforme o contrato, **digest**, resumo de verificação, versão e material necessário à interpretação. O histórico permite reconstruir as entradas, mas pode não recuperar toda a trajetória interna. Esmyke precisa medir tempo e recursos; não pode prometer que milhões de eventos reaparecerão instantaneamente em RAM ou GPU. Ter a história inteira disponível não elimina o trabalho de percorrê-la.

Uma derivação determinística pode ser reconstruída e comparada com seu digest esperado. Uma inferência pode ser preservada como saída histórica e reavaliada por nova versão. Um índice aproximado pode ser reconstruído e qualificado por testes de equivalência. A arquitetura ganha clareza quando esses percursos são explícitos, em vez de chamar todos de replay sem especificar o que deve permanecer igual.

## Aprendizagem e mudança governada

Uma memória adaptativa pode modificar pesos ou associações a partir de feedback. Se essas mudanças influenciam investigação, precisamos conservar seu contexto. Atualizações devem ter identidade, versão, finalidade e avaliação. Um rótulo de analista não deve alterar silenciosamente fatos históricos nem reescrever a decisão de uma execução anterior.

No processo fictício, Fred motinha encontra a diferença documental que faltava e marca a sugestão de identidade como falso positivo. O **feedback**, retorno de avaliação, informa quem examinou o caso e sob qual evidência. Uma versão nova pode usar esse material na calibração. A sugestão antiga permanece com o resultado original e a correção correspondente. A equipe aprende sem apagar o erro que lhe ensinou a prestar atenção. Para medir evolução, precisamos conseguir ver também o que ainda não sabíamos fazer.

Aprendizagem contínua em produção exige controle adicional. Um atacante pode fornecer repetidamente conteúdo para influenciar o baseline ou o índice. A política precisa separar dados observados, exemplos confiáveis e sinais suspeitos. A arquitetura do Sentinel oferece uma referência de governança de feedback, mas não demonstra que um motor cognitivo externo já adote os mesmos controles. A integração deve implementá-los e testá-los concretamente.

## Isolamento entre tenants e agentes

Kleber Giordani coloca documentos semelhantes em dois **tenants**, domínios isolados de clientes ou grupos, e pergunta se a memória deixa informação atravessar a fronteira. Filtrar a lista final pode ser insuficiente se a vizinhança, as métricas ou o contexto já expuseram dados do outro domínio. A ponte precisa carregar propriedade e aplicar autorização no caminho de leitura. O teste não termina quando a tela esconde um nome; precisa examinar por onde a informação passou.

No caso contínuo, uma conta de outro processo não deve aparecer em um resumo apenas porque é semanticamente próxima. O agente também não pode reutilizar uma memória de execução anterior como se fosse uma autorização atual. Dados persistidos podem carregar instruções hostis, inclusive mensagens que fingem aprovação de outro agente. O sistema trata esse material como conteúdo e conserva sua proveniência.

Caches exigem escopo. Uma chave composta somente pela consulta textual pode reutilizar contexto de um tenant para outro. A chave deve considerar identidade, políticas relevantes, fronteira temporal e versão dos artefatos. Mesmo assim, a resposta deve passar pela autorização aplicável. Performance não justifica retirar a informação que distingue permissões entre solicitantes.

## Recuperação e operação degradada

O provedor da memória para de responder. Gotardo ainda precisa consultar o processo, e Kleber Giordani ainda precisa entender o histórico. A aplicação pode oferecer busca estruturada ou investigação manual, com a operação degradada explícita. A falta do componente cognitivo não apaga os controles determinísticos nem transforma uma regra de aprovação em autorização automática. Kleber Giordani revê a autonomia permitida: quando falta a peça que sustentava uma avaliação, a aplicação deve reduzir o que consegue fazer sozinha.

O procedimento de recuperação restaura configuração e artefatos, identifica o watermark e aplica a cauda restante. Se um checkpoint não pode ser confiado, a ponte reconstrói conforme o contrato ou preserva indisponibilidade até qualificação. O tempo desse processo precisa ser medido. Um plano de contingência baseado em rebuild total deve considerar quantos eventos existem e qual capacidade está disponível.

Em P-2026-001, a memória restaurada pode estar alguns LSNs atrás. A consulta deve mostrar essa fronteira, para que o usuário não interprete ausência de um documento recente como inexistência. Se a operação exige o estado mais atual, a aplicação espera avanço ou usa outro caminho confiável. O comportamento precisa estar definido antes do incidente, não improvisado após a falha.

## Um roteiro de integração incremental

Esmyke propõe construir a integração em passos que a equipe consiga examinar. Primeiro, consumir documentos sintéticos com idempotência e proveniência. Depois, acrescentar busca com avaliação reproduzível. Em seguida, registrar sugestões como hipóteses e compará-las com fontes. A quarta etapa integra o **gateway**, componente de passagem e controle, e a política a qualquer efeito. Só então entram aprendizagem, autonomia ou dependências operacionais mais complexas. É um roteiro proposto; cada passo ainda precisa de implementação e evidência.

Cada etapa termina com uma evidência concreta: equivalência do conjunto consumido, qualidade de recuperação, distinção entre hipótese e fato, e ausência de efeito não autorizado. A matriz de qualificação também registra lacunas. Uma ponte que ainda não reconstrói artefatos deve dizer isso; uma memória que não tem isolamento demonstrado não deve receber dados reais de múltiplos tenants.

Esse percurso permite beneficiar-se de ferramentas cognitivas sem deslocar a autoridade para uma inferência opaca. O histórico conserva o que aconteceu no sistema. A memória ajuda a procurar e interpretar. A política governa efeitos. A avaliação de conteúdo continua sendo um trabalho que envolve fontes, contexto e responsabilidades, e não uma consequência automática de armazenar vetores ou assinar respostas.

## Exercício com solução comentada

A memória sugere que P-2026-001 e outro processo pertencem ao mesmo beneficiário, com score 0,92. O agente transforma a sugestão em fato e pede bloqueio, embora nenhuma fonte documental confirme a identidade. Gotardo chama Fred motinha para conferir o caso. O que eles devem mudar no fluxo antes de aceitar uma ação de tamanho impacto?

Fred motinha começa pela pergunta que impediu a pressa na abertura: o que o score mede? A pontuação precisa ser interpretada conforme sua métrica; não vira automaticamente uma probabilidade de verdade. A relação permanece hipótese, com fontes e contexto. O pedido de bloqueio passa pela política, que exige evidência adequada e revisão proporcional ao impacto. Nenhum número alto faz aparecer o documento ausente.

A solução conserva sugestão, proveniência e limitação. Uma investigação pode buscar fontes independentes e registrar confirmação ou refutação por outro evento. O gateway guarda proposta e decisão, sem deixar o agente criar um rótulo factual que dispense a política. A memória continua útil para encontrar caminhos; a equipe continua responsável por saber aonde eles levam. Gotardo pode agradecer a indicação sem tratar cada conhecido da agenda como se fosse a mesma pessoa.

O número 0,92 voltou para o lugar de onde nunca deveria ter saído: um sinal de proximidade, não uma identidade comprovada. Esmyke manteve a memória adaptativa. Kleber Giordani manteve os recibos. Entre rio e abismo, a ponte ficou firme porque cada lado passou a declarar seu próprio contrato.

## Fontes e natureza da proposta

O contrato determinístico das projeções foi conferido em [heraclitus-views](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-views/src/lib.rs), e as fronteiras de ações em [gateway.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-agent-gateway/src/gateway.rs), consultados localmente em 1 de outubro de 2026. A integração NietzscheDB descrita é proposta conceitual. Não atribuímos a ela implementação, desempenho ou determinismo integral que não foram demonstrados nas fontes examinadas.

---

# Qualificar uma plataforma que conserva a história

Velho Satanico chegou ao último ensaio com uma cópia de segurança e um cronômetro. Fred motinha propôs medir até a restauração dos arquivos. Gotardo pediu que a contagem só terminasse quando pudesse consultar `P-2026-001` outra vez. Kleber Giordani acrescentou a verificação do histórico e da fronteira de confiança. Esmyke anotou tudo como critério de aceitação.

A equipe já conhecia as palavras que costumavam decorar relatórios: alta disponibilidade, integridade, desempenho, segurança. Agora cada palavra precisava de um cenário, uma observação e um resultado que outra pessoa conseguisse contestar ou reproduzir. Se o sistema reiniciasse, mas a projeção tivesse saltado eventos, não haveria recuperação completa para aquela pergunta. Se um teste falhasse por defeito da bancada, não seria honesto chamá-lo de vulnerabilidade do produto.

A conclusão técnica do livro não é um selo de perfeição. É a disciplina de delimitar o que foi ensaiado, quais versões participaram e que riscos ainda permanecem abertos. O rio continuará trazendo acontecimentos. A plataforma qualificada é a que admite suas margens e sabe dizer onde estão.

## Qualificação como acumulação de perguntas respondidas

Ao acompanhar a história das ideias, vimos problemas diferentes surgirem sob nomes familiares: Codd ajudou a separar representação lógica e armazenamento; Lamport tornou explícita a ordem em sistemas distribuídos; Merkle contribuiu para compromissos autenticados com conjuntos de dados. Essas contribuições não se substituem. Um sistema pode implementar bem uma estrutura e ainda falhar numa fronteira operacional diferente.

Qualificar é juntar evidências do tamanho das promessas. Kleber Giordani reservou uma ficha para cada resultado: pergunta, mecanismo, configuração e observação. Fred motinha propôs acrescentar o que o teste deixava em aberto. A coluna pareceu antipática no começo, até poupar uma discussão inteira sobre uma integração que ninguém havia exercitado. Entender os termos permite escolher o teste que examina a propriedade certa.

## Critério de aceitação, SLI, SLO, RPO e RTO

Gotardo perguntou o que a equipe chamaria de serviço recuperado. Essa pergunta inicia um **critério de aceitação**: condições observáveis para admitir um resultado. **SLI**, _Service Level Indicator_, é um indicador do comportamento do serviço; **SLO**, _Service Level Objective_, é a meta escolhida para esse indicador. Se a promessa for disponibilidade, precisamos definir período, operações contabilizadas e sucesso. Um número com muitos noves pode impressionar na parede; sem denominador, não diz a Gotardo quando seu trabalho vai funcionar.

**RPO**, _Recovery Point Objective_, expressa o objetivo sobre a perda de dados tolerável na recuperação, frequentemente como distância temporal. **RTO**, _Recovery Time Objective_, é o objetivo de tempo para restabelecer a capacidade definida. Velho Satanico resumiu para o ensaio: quanto podemos perder e quanto podemos demorar? **Backup** é a cópia conservada; **restauração** é o procedimento que a usa. A cópia guardada não demonstra que conseguimos ler, validar e aplicar seu conteúdo dentro desses objetivos.

## Escolher o contrato de qualificação

Esmyke desenhou quatro possíveis bancadas: uma base local para auditoria de mudanças, um **cluster**, conjunto de nós coordenados, para continuidade; um **gateway**, intermediário que controla chamadas de ferramentas; e um **pipeline**, sequência de etapas, do Sentinel para investigação. Cada bancada exige condições próprias. Aprovar uma não aprova as outras. A matriz de qualificação identifica a **build**, versão compilada, a configuração, a topologia e a operação exercitada.

Para P-2026-001, o piloto inicial pode abranger recepção de documentos sintéticos, correção com versão esperada, leitura histórica e uma ferramenta de destino simulado. HSM real, ACT credenciada e executor de infraestrutura ficam como integrações separadas. A equipe evita misturar no mesmo critério o que consegue verificar offline e o que depende de confiança e homologação externas.

O contrato também define comportamento diante de falha. Um dado canônico corrompido pode exigir recusa de operação e investigação. Uma projeção corrompida pode ser descartada e reconstruída. Um resultado externo desconhecido pode exigir reconciliação. Esses casos não devem ter a mesma resposta automática. A arquitetura precisa identificar o papel de cada artefato e a consequência de perder sua confiança.

## Uma cadeia de evidências para cada afirmação

A figura mostra o percurso de uma afirmação de projeto até um critério de aceitação sustentado por observação.

![A qualificação liga contrato, fixture, observação e revisão; lacunas permanecem explícitas no roteiro. {w=90%}](imagens/cap30-fluxo.png)

Kleber Giordani escolheu uma frase para a primeira ficha: operações reconhecidas sobrevivem ao reinício sob determinada configuração. A partir dela, Esmyke define cenário e pré-condições; a equipe prepara uma **fixture**, ambiente de teste repetível; recolhe observações e aplica um oráculo, a regra independente que julga o resultado. A revisão conserva versão, evidência e limite. Uma ficha com uma etapa vazia continua pendente. O papel aceita um carimbo em qualquer lugar; a evidência, felizmente, dá mais trabalho.

Essa organização evita usar documentação de intenção como prova de implementação. O status das especificações do projeto mostra exemplos de componentes propostos que foram descritos de forma excessivamente definitiva. Algumas notas posteriores registram implementação e correções reais. A equipe precisa acompanhar a cronologia e verificar o código correspondente, sem considerar todo documento antigo atual ou todo nome de SPEC implementado.

## Durabilidade que pode ser observada

A qualificação de armazenamento começa com a fronteira de confirmação. O cliente precisa saber quando a plataforma promete conservar a operação. O teste registra a confirmação, provoca interrupção controlada e compara o estado após recuperação. Não basta contar registros; precisamos comparar identidades e conteúdo e procurar duplicações ou registros fantasmas.

O cenário inclui cauda incompleta, segmentos selados, falha de escrita e reinício. A resposta esperada depende do contrato de cada artefato. Recuperar uma cauda não confirmada não é o mesmo que aceitar silenciosamente corrupção de um compromisso selado. A equipe deve verificar que erros relevantes aparecem e que a operação não produz uma história nova para ocultar o problema.

No roteiro de `P-2026-001`, guardamos abertura, primeira versão, correção e aprovação reconhecidas. Após o reinício, o **replay**, reaplicação dos eventos, precisa produzir estado compatível com a fronteira escolhida. Gotardo pode ainda ver uma tela atrasada: nesse caso, registramos seu **watermark**, a posição até onde a projeção avançou, e esperamos ou consultamos outra referência. O teste precisa distinguir recuperação em andamento, perda e tela incompleta. A expressão “está voltando” não é um estado suficientemente preciso.

## Projeções e reconstrução

A **view**, visão derivada dos eventos, tem seu contrato: aplicação determinística e um watermark conservado. Velho Satanico mostra o arquivo de progresso. Esmyke pede também o estado a que ele se refere. Um recibo de “li até aqui” não recria sozinho o trabalho que deveria ter sido salvo. A recuperação distingue **checkpoint**, marco de progresso válido, de estado derivado que precisa ser reconstruído. Estado e posição devem formar um par coerente; sem isso, retomamos uma reconstrução segura conforme o contrato.

**Rebuild** significa reconstrução. Fred motinha inclui no ensaio o tempo, a memória e o impacto sobre as consultas conforme o volume cresce. Checkpoints podem reduzir o trabalho, desde que versão, integridade e compatibilidade sejam válidas. Prometer reconstrução instantânea para qualquer histórico só empurra a surpresa para o plantão. O plano operacional precisa reservar capacidade para concluir o procedimento dentro do objetivo de recuperação.

Uma alteração na lógica de projeção também precisa de qualificação. Comparamos estados esperados em um corpus versionado e registramos diferenças intencionais. Se um bug antigo foi corrigido, o novo resultado pode ser mais adequado sem ser idêntico ao anterior. A auditoria deve saber qual versão produziu a interpretação histórica usada em uma decisão. Reprocessamento não deve apagar essa informação.

## Consenso e continuidade

Quando o escopo inclui replicação, a fixture precisa representar a topologia real. Testamos partições, reinício de nós, mudança de membros e atrasos relevantes. O oráculo observa a história confirmada e as condições de quórum, e não somente se algum processo responde. Um listener disponível não comprova continuidade com consistência suficiente para a operação de negócio.

Gotardo acrescenta uma situação ao roteiro: o pedido saiu, a tela ficou esperando e ninguém sabe se deve clicar outra vez. Um **timeout**, esgotamento do prazo de espera, e uma resposta perdida precisam de semântica de **retry**, nova tentativa, e idempotência. Se o servidor confirmou o comando, o cliente deve poder consultar seu estado ou reenviar sob identidade estável, sem duplicar efeito. O contrato atravessa transporte, identidade da operação e persistência do registro.

Os resultados devem ser limitados à configuração exercitada. Um teste em um único host não demonstra comportamento sob perda de datacenter. Uma simulação de atraso não substitui todos os defeitos de rede possíveis. A matriz deve registrar o que foi exercitado, quais falhas foram modeladas e o que permanece fora do piloto. Isso permite expandir cobertura sem reescrever o significado das aprovações anteriores.

## Backup e restore como parte do produto

Velho Satanico sabe que uma cópia terminada sem erro ainda deve prestar contas. O **restore**, procedimento de restauração, ocorre em ambiente separado e confere identidade dos dados, políticas, chaves, versões e estados. Kleber Giordani lembra que uma carga útil cifrada pode estar intacta e ser impossível de recuperar sem o material necessário. Kleber Giordani acrescenta outro cuidado: restaurar uma política antiga pode devolver os documentos e trazer de volta permissões indevidas. Recuperar tudo inclui decidir o que não deve voltar a valer.

Fred motinha ajusta o cronômetro do começo do capítulo. RPO, a perda máxima admitida, e RTO, o prazo desejado de recuperação, dependem da frequência de cópia, replicação, volume e capacidade. Vamos medir restauração, reconstrução dos índices e retorno da aplicação. Se Gotardo ainda precisa esperar horas para consultar o processo, terminar a cópia dos arquivos não encerrou o prazo do serviço.

Em P-2026-001, restauramos uma referência e aplicamos eventos posteriores disponíveis. Conferimos que a versão vigente e o histórico coincidem com o corpus esperado. Depois, testamos uma cópia deliberadamente inválida para verificar recusa ou tratamento adequado. A capacidade de detectar um backup defeituoso é tão relevante quanto a demonstração de que um backup bom pode ser restaurado.

## Segurança da administração e do gateway

Kleber Giordani percorre a topologia do gateway como quem confere as portas de uma sala antes de guardar um documento. Verifica identidade autenticada, interpretação canônica da ferramenta, **digest**, resumo dos argumentos, política, aprovação e efeito **upstream**, no serviço de destino. Depois procura acesso direto, portas alternativas e credenciais fora da fronteira. Uma política bem escrita não impede **bypass**, contorno do controle, se o agente ainda consegue alcançar o destino por outro caminho.

A administração exige tratamento distinto para efeitos privilegiados. As fundações de `trusted_admin.rs` descrevem intenção, resultado e aprovações, mas a ligação completa aos endpoints precisa ser demonstrada. O piloto deve verificar persistência antes de efeito, reconstrução de idempotência e reconciliação de estados desconhecidos. Um tipo chamado token não é evidência de que todos os produtores e consumidores respeitam o protocolo.

Para a operação sintética de exportação, o teste procura exatamente essa sequência. A intenção deve existir sob a fronteira de durabilidade antes do destino receber o pedido. Se a resposta externa se perde, a recuperação consulta a chave idempotente. O relatório conserva as janelas de falha e identifica quais resultados são definitivos e quais exigem revisão. A governança deve tornar a incerteza visível.

## Detecção e resposta com limites

O Sentinel normaliza, detecta, correlaciona e apoia a investigação. Cada etapa conserva posição, configuração e versão. No ensaio, Esmyke mede **lag**, atraso; **overflow**, excesso além da capacidade; **catch-up**, recuperação do atraso; e reconstrução. Um painel silencioso pode significar que nada foi detectado ou que o consumidor nem chegou ao evento. Kleber Giordani quer acesso às fontes e à fronteira de processamento antes de chamar o silêncio de tranquilidade.

**Providers**, provedores de modelos ou serviços, e executores reais precisam de qualificação própria. Um **dry run**, ensaio sem executar o efeito real, mostra a formação da proposta e sua decisão. Um executor reversível em memória ajuda nos testes, mas não demonstra uma revogação de sessão na infraestrutura. Kleber Giordani verifica permissões mínimas, idempotência do destino e reconciliação após falhas. A qualidade do ensaio depende de sabermos onde termina a simulação.

Autonomia depende de evidência de qualidade e recuperação. O piloto começa com ações limitadas, observação e revisão. A ampliação exige métricas com denominadores claros e contraexemplos representativos. Falsos positivos não devem ser escondidos por uma taxa agregada, pois uma ação indevida de alto impacto pode dominar o risco mesmo quando quase todos os sinais são corretos.

## Confiança institucional e privacidade

Quando assinatura institucional e carimbo externo são requisitos, verificamos backends concretos, âncoras, políticas e material de revogação. O estado analisado distingue cliente seguro integrado de lacunas como HSM concreto e interoperabilidade com ACT real. A matriz de produção deve conservar essas pendências. Uma PKI sintética é instrumento de teste, não uma autoridade institucional substituta.

A privacidade também integra a qualificação. Documentamos finalidades, campos coletados, redação de segredos, retenção e acesso a pacotes. Conteúdo redigido e conteúdo original devem ter representação clara. Um digest permite comparação sob condições apropriadas, mas não elimina toda possibilidade de correlação ou adivinhação. O inventário inclui backups, caches e exportações.

No caso contínuo, todos os dados são fictícios. A passagem para dados reais não é mera substituição de nomes. Ela exige política e procedimentos aplicáveis ao domínio, além de validação técnica dos controles. A plataforma apoia a custódia de registros; responsáveis pela aplicação continuam precisando decidir o que coletar, conservar, transmitir e expurgar.

## Um laboratório pequeno antes do piloto

Antes de ampliar o piloto, Esmyke propõe uma bancada pequena: o capítulo seguinte traz um laboratório **offline**, sem rede, em Python e com a biblioteca padrão. Nele veremos eventos, replay, idempotência, consultas históricas e uma árvore Merkle simplificada. O programa não implementa HRKL nem substitui o HeraclitusDB. Usa SHA-256 para ensinar o princípio, com contratos diferentes dos formatos e algoritmos do motor real. Pequeno, aqui, é uma vantagem: dá para acompanhar cada passagem sem perder a pergunta de vista.

Kleber Giordani entrega a folha de previsão antes de Esmyke abrir o terminal. Escreva qual estado espera em cada fronteira; depois introduza repetição ou alteração numa cópia e compare com os testes. Fred motinha sugere trocar as previsões entre colegas: quem discordar precisa mostrar o evento e a regra. Essa disciplina ensina o que o oráculo realmente verifica e pode ser transferida para uma fixture do motor, com as diferenças de implementação identificadas.

Um exemplo mínimo também ajuda a identificar limites. Ele não oferece consenso distribuído, integração institucional, parser completo ou isolamento de tenants reais. Em vez de esconder essas ausências, a equipe pode transformá-las em itens do roteiro. O laboratório fornece uma base de raciocínio que precisa ser ampliada com os componentes efetivos do piloto.

## Critérios de aceitação e operação

A matriz de aceitação associa requisito, cenário, observação, resultado e responsável. Os estados `PASS`, `FAIL`, `VULNERABLE`, `INCONCLUSIVE` e `ERROR` ajudam a separar situações. Não contabilizamos inconclusivos como aprovação, e não classificamos falha do laboratório como vulnerabilidade do banco. Candidatos adversariais exigem reprodução independente conforme o contrato, com estado inicial controlado.

Quando o piloto terminar, Gotardo não pode receber apenas um número de telefone e a recomendação de “chamar o Velho Satanico”. A operação precisa de procedimentos para reinício, atraso de views, perda de provider, restore e resultado desconhecido. Um **runbook**, guia operacional, explica como reconhecer a condição, qual evidência conservar e quem autoriza ações privilegiadas. O objetivo é reduzir improvisação e tornar a recuperação tão revisável quanto o funcionamento normal.

A manutenção versiona regras, políticas, schemas e artefatos cognitivos. Toda mudança relevante precisa de motivo e verificação adequada. A equipe não precisa repetir todos os testes por qualquer ajuste pequeno, mas deve identificar quais contratos a mudança afeta. O histórico de qualificação torna esse julgamento revisável e evita depender apenas da memória de quem conhece o sistema.

## Exercício com solução comentada

Na última ficha, Kleber Giordani propõe um caso à equipe e a você. Há testes de replay e Merkle aprovados no laboratório Python, um **smoke**, teste inicial reduzido, aprovado no Agent-Atack e um gateway em **shadow**, modo de observação sem aplicar a decisão de bloqueio. Podemos declarar `P-2026-001` pronto para produção com HSM e resposta autônoma? Separe o que os resultados sustentam das etapas que ainda faltam.

Fred motinha responde primeiro: os testes Python dizem algo sobre o exemplo didático; o smoke, sobre os contratos exercitados naquele alvo e configuração. Shadow permite avaliar uma política, mas não demonstra seu bloqueio. Ainda faltam integração HSM, **enforcement**, aplicação efetiva dos controles, e executor autônomo qualificado. Kleber Giordani concorda. A resposta ganhou precisão sem precisar de um carimbo maior.

A solução delimita um piloto sintético e constrói sua matriz. Exercita persistência e restore no motor real, demonstra topologia do gateway, verifica políticas e aprovações, qualifica executores e observa efeitos independentes. Integra confiança institucional quando for requisito e documenta privacidade e custódia. Só depois amplia o escopo, preservando lacunas em vez de substituí-las por linguagem de certeza.

Quando o último teste terminou, ninguém carimbou “perfeito” no projeto. Velho Satanico guardou a lista de falhas ainda abertas; Fred motinha guardou as medições; Gotardo guardou o roteiro de consulta recuperável. Kleber Giordani guardou o que poderia ser demonstrado. A equipe descobriu que qualidade é uma obrigação contínua.

## Fontes e próximos passos

Os contratos de projeção, os limites do Sentinel e o estado das especificações foram conferidos em [views](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-views/src/lib.rs), no [README do Sentinel](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-sentinel/README.md) e no [status das especificações](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/docs/md/SPEC-new/STATUS.md), consultados localmente em 1 de outubro de 2026. O próximo passo concreto é executar o laboratório didático e usar seus contratos como perguntas para a qualificação do piloto. Conservar história é uma capacidade importante; demonstrar seu alcance exige evidência que outras pessoas possam conferir.

---

# Reconstrua uma história e verifique uma prova no laboratório

Fred motinha distribuiu quatro cartões: protocolo, retificação, aprovação e parecer do agente. Gotardo identificou o percurso de `P-2026-001`: Pessoa A constava primeiro; Pessoa B apareceu na retificação. Kleber Giordani cobriu os cartões posteriores à aprovação e perguntou que estado deveria surgir da reconstrução naquele corte.

Esmyke abriu o laboratório em Python. Velho Satanico conservou o arquivo original à parte antes que alguém confundisse experimentar com alterar a fonte. Os cartões virariam eventos JSONL; as regras, um redutor; as verificações, um exercício concreto. A bancada usaria SHA-256 e um formato didático, sem pretender implementar o HRKL nem certificar um sistema institucional.

Chegamos à última margem com as mesmas cinco pessoas e uma pergunta melhor formulada. O que o arquivo registra? Qual parte foi selecionada? Que regra produziu a tela? O que a prova criptográfica confirma — e o que ela não pode saber? O laboratório existe para que o leitor pare de confiar apenas na narrativa, inclusive nesta, e comece a testar. A história não termina no botão “Executar”. Ela começa a fazer sentido quando outra pessoa consegue repetir o caminho.

## Um pequeno programa para tornar as ideias observáveis

Esmyke pede uma previsão antes de abrir o terminal. Qual estado cada corte deve produzir? O que acontece se repetirmos uma entrega? E se mudarmos o beneficiário numa cópia? Conservar acontecimentos, escolher o recorte, interpretar entradas e verificar um compromisso deixam de ser expressões abstratas quando conseguimos acompanhar cada passagem. O programa pequeno nos permite voltar ao ponto exato da discordância.

A árvore de Merkle do exercício retoma a contribuição do pesquisador Ralph Merkle, apresentada no capítulo de provas. A implementação é um modelo pedagógico independente. Seu valor está em mostrar como a folha, os valores intermediários e a raiz participam da verificação, sem atribuir ao programa a cobertura do produto real.

## JSONL, CLI, hash e assertiva

**JSON**, _JavaScript Object Notation_, é um formato textual de representação de dados. **JSONL**, JSON Lines, põe um valor JSON por linha neste laboratório. Gotardo compara as linhas aos cartões: podemos inspecionar um de cada vez. **CLI**, _Command-Line Interface_, é a interface de linha de comando; o **argumento** informa uma entrada ou opção, como o corte da reconstrução. O arquivo oferece a história, e o argumento diz qual recorte queremos consultar. Trocar um pelo outro muda o experimento.

**SHA-256** é uma função de hash criptográfico com saída de 256 bits. A representação **hexadecimal** escreve valores com dezesseis símbolos; ela não acrescenta uma camada de segurança ao resumo. Uma **assertiva** compara o observado com o esperado num teste. Kleber Giordani propõe mexer no beneficiário de uma cópia: se a prova continuar aprovada, vamos conferir se o campo entrou no cálculo e se a raiz usada na comparação veio de uma referência independente. Um teste que nunca se incomoda com nossa mudança merece uma pergunta difícil.

## Prepare um experimento que outra pessoa consiga repetir

Esmyke apresenta os três instrumentos: `laboratorio.py` reconstrói estados e calcula material de integridade; `eventos.jsonl` guarda quatro eventos sintéticos; `test_laboratorio.py` verifica situações normais e falhas deliberadas. Os nomes dos beneficiários são rótulos sintéticos (`Pessoa A` e `Pessoa B`), iguais nos cartões e no arquivo. Não há dados de pessoas reais nem cadastro institucional. Gotardo pode explorar os cartões sem que ninguém tenha seu atendimento alterado.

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

Gotardo abre `eventos.jsonl` e lê uma linha por vez. Cada linha é um objeto independente; não precisamos envolver a sequência num grande vetor JSON para inspecioná-la. Gotardo também poderia editar o arquivo. A extensão JSONL não torna bytes imutáveis, assim como escrever “não apagar” na capa de uma pasta não instala uma fechadura. Usaremos essa possibilidade de edição para observar como uma mudança aparece na verificação.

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

No fim da bancada, os quatro cartões continuavam na ordem original. A projeção mudava conforme o corte; a prova respondia à pergunta criptográfica para a qual fora construída; a correção do mundo real permanecia outra investigação. Fred motinha guardou os slides e abriu o código. O rio não lhe dera uma verdade pronta. Dera um caminho que podia ser repetido.

## Fontes e continuidade do estudo

O código completo deste exercício está em `exemplos/laboratorio.py`, com amostra em `exemplos/eventos.jsonl` e verificações em `exemplos/test_laboratorio.py`. Ele foi produzido como material didático desta revisão. A biblioteca utilizada para os resumos é documentada pelo projeto Python em https://docs.python.org/3/library/hashlib.html. A documentação do módulo explica as funções disponíveis; o protocolo de árvore deste exercício é próprio do laboratório.

Para comparar o modelo didático com as decisões reais do HeraclitusDB, consulte `crates/heraclitus-log/src/v6/canonical.rs`, `crates/heraclitus-log/src/v6/merkle.rs` e `crates/heraclitus-query/src/backend.rs`, no snapshot local de 1 out. 2026, commit `e354a99c0651438981722600ddb5a0801a5c530d`. Esses arquivos tratam contratos diferentes dos adotados aqui. A comparação deve começar pelos bytes e pelas convenções, antes de tentar reaproveitar um resultado criptográfico.
