# Prefácio

> “O xadrez é um conto de fadas de 1001 erros.”
>
> — Frase atribuída a Savielly Tartakower

> “Falar é fácil. Mostre-me o código.”
>
> — Linus Torvalds, mensagem à lista linux-kernel, 2000

> “O Brasil tem um enorme passado pela frente.”
>
> — Frase atribuída a Millôr Fernandes

Fred motinha tinha uma notícia excelente, e notícias excelentes, naquele escritório, costumavam chegar em formato de slide. O processo estava aprovado, a tela estava verde e a apresentação cabia em seis slides; sete, se contasse o de agradecimentos, e Fred contava. Na véspera, Gotardo corrigira o nome da beneficiária: onde aparecia Pessoa A, agora aparecia Pessoa B. Segundo Fred motinha, o assunto estava resolvido. Segundo a experiência de Gotardo, assunto resolvido é aquele que ainda não recebeu ofício.

Kleber Giordani, responsável pela auditoria, não tirou os olhos do tabuleiro de bolso. Ela joga xadrez por correspondência, e o último lance do adversário tinha chegado fazia três dias, num cartão com carimbo, data e a repetição do lance anterior, para ninguém se perder. Ainda o estava estudando quando pediu para ver os documentos usados na aprovação.

— Estão aqui — disse Fred motinha, apontando para a tela.

— Esses são os documentos de agora. Quais estavam aqui quando aprovaram?

Fred motinha voltou um slide. Depois voltou outro. Depois abriu o de agradecimentos, por precaução. A pergunta não estava na apresentação.

Velho Satanico, responsável pelo banco, puxou uma cadeira e pousou na mesa a caneca de sempre, com uma frase de Linus Torvalds impressa em letras já meio apagadas: *Talk is cheap. Show me the code.* Para os estagiários, ele traduzia como “falar é fácil, mostra o código”. Para os gestores, como “falar é fácil, mostra o log”.

— A gente tem o resultado. Falta descobrir o caminho.

Essa pequena cena é inventada. A dificuldade que ela encena é familiar a quem já precisou explicar um sistema depois que o expediente terminou. Uma tela pode estar correta hoje e contar muito pouco sobre ontem. O valor atual responde a uma pergunta. A história responde a outras. Quando só guardamos o valor, o passado passa a depender da memória de quem estava na sala. E a memória humana tem seus próprios problemas de disponibilidade, sobretudo depois de três reuniões seguidas.

Este livro começa nessa cadeira puxada por Velho Satanico. Vamos abrir o registro, acompanhar as mudanças e perguntar o que cada mecanismo permite demonstrar. O HeraclitusDB é nosso objeto de estudo. Seu nome convida a pensar num rio: a informação chega, muda de contexto, encontra outras informações. A engenharia aparece quando precisamos explicar por onde essa água passou e quais marcas realmente ficaram.

## As pessoas que atravessam o rio

Esmyke cuida da engenharia e prefere desenhar o problema antes de escolher a ferramenta. Velho Satanico administra o banco e costuma perguntar como a solução se comporta depois que alguém tropeça no cabo. O apelido rende comentários; no plantão, o que importa é saber onde ficou a cópia de segurança. Cita Linus Torvalds com a frequência com que outras pessoas consultam o horóscopo, e com resultados um pouco melhores.

Gotardo trabalha no protocolo, conhece as exceções que nunca aparecem no fluxograma e lembra à equipe que existe gente esperando do outro lado da tela. Kleber Giordani reúne o trabalho de segurança e a análise de evidências. Ajuda a transformar desconfiança em testes com limites e resultados verificáveis; uma pergunta curta dela pode poupar meses de explicações constrangidas. Anos de xadrez por correspondência a deixaram paciente com respostas que demoram e implacável com respostas que mudam.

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

Na fronteira de ingestão, Gotardo e Esmyke descobrem que receber uma mensagem não é o mesmo que compreendê-la. Uma fonte pode repetir entregas, perder conexão ou inventar um valor que o esquema ainda não conhece. Kleber Giordani ajuda a preparar os testes adversariais do Agent-Atack-Heraclitus 2.0 e exige que a conclusão do teste venha de uma observação verificável. Fred motinha aprende, entre outras coisas, que um agente anunciar vitória e um oráculo confirmar o resultado são acontecimentos diferentes.

A governança de ferramentas e o Sentinel levam essas perguntas até decisões e respostas operacionais. O estudo de auditoria pública reúne as peças numa simulação com dados sintéticos. No encerramento, vamos discutir critérios de qualificação e executar um laboratório local. Antes do laboratório, uma parte nova desce do quadro-branco para a repartição: o que um órgão público pode fazer com essas ideias numa segunda-feira de manhã, e o que o HeraclitusDB ainda não tem para chegar lá. A viagem tem 33 capítulos e um laboratório complementar, distribuídos por nove partes. O processo fictício permanece pequeno para que você consiga enxergar o efeito de cada escolha.

## Para quem escrevemos

Escrevemos para desenvolvedores e arquitetos que já construíram aplicações e querem compreender melhor o preço de perder uma história. Conhecimentos básicos de transações e estruturas de dados ajudam. Os conceitos de sistemas distribuídos necessários ao percurso serão apresentados a partir dos problemas. Profissionais de segurança e auditoria podem acompanhar os mesmos cenários para formular perguntas sobre autorização, preservação e verificação, mesmo sem utilizar todo o código.

Os trechos em Rust mostram componentes do projeto ou modelos didáticos identificados como tais. Um pseudocódigo ajuda a entender uma ideia; a indicação de que ele é pseudocódigo evita uma tarde à procura de uma função que não existe. Nos exercícios, tente responder antes de consultar o comentário. Se você conseguir explicar a dúvida de Fred motinha para Gotardo, com clareza e sem esconder a parte difícil numa sigla, já fez uma boa parte do trabalho.

Quem prefere experimentar primeiro pode começar pelo capítulo _Reconstrua uma história e verifique uma prova no laboratório_. O programa usa Python e a biblioteca padrão, sem rede ou credenciais. Você poderá reconstruir estados, repetir uma entrega e verificar uma prova de inclusão. O exemplo tem formato próprio; não implementa o HRKL nem verifica seus segmentos. Ele é uma bancada pequena onde podemos observar o princípio antes de examinar a máquina maior.

## Como ler exemplos, código e propostas

A base técnica desta edição foi refeita em 25 nov. 2026 sobre a release v3.0.6 do HeraclitusDB, commit `51aa95e4b30cbc383c720666ae51934a89b598b9`, de 26 out. 2026. A edição anterior usava o commit `e354a99c0651438981722600ddb5a0801a5c530d`, de 1 out. 2026. Entre os dois houve 115 commits, quase todos de auditoria, correção e desempenho, e vários capítulos mudaram por causa deles: o protocolo de administração confiável deixou de ser só um conjunto de tipos, o Raft ganhou um WAL com checksum, apareceram medições de desempenho e um firewall contra instruções escondidas em documentos. Velho Satanico, quando viu o número, resumiu com a precisão de quem administra bancos há tempo demais: o rio não esperou o livro secar.

O código foi relido para esta edição; os testes não foram executados, e os números de desempenho vêm dos relatórios do próprio projeto. O laboratório de ataques Agent-Atack-Heraclitus 2.0 continua citado pelo commit `11ac5b834560351e3416f0caf89f4d258527201b`. Os arquivos do Forge e do NietzscheDB, que não estão no repositório principal, continuam citados pela consulta local de 1 out. 2026 e são identificados nas passagens que os utilizam. O arquivo `AUDITORIA-CODIGO-2026-11-25.md`, fora da sequência de leitura, registra o que foi lido e onde.

Ao longo da leitura, distinguimos o que foi localizado na implementação consultada, o que uma especificação propõe e o que um exemplo simplifica para ensinar. Isso faz diferença nas integrações de segurança, no carimbo do tempo, no processamento analítico e nas promessas de produção. A data e a configuração fazem parte da resposta. Uma página da branch principal pode mudar; uma observação reproduzível precisa conservar a revisão usada.

Os repositórios centrais são [HeraclitusDB](https://github.com/JoseRFJuniorLLMs/HeraclitusDB) e [Agent-Atack-Heraclitus 2.0](https://github.com/JoseRFJuniorLLMs/Agent-Atack-Heraclitus-2.0). Os capítulos apontam arquivos específicos para você investigar. O termo *fixture* designa o ambiente preparado para repetir um teste; *tenant*, um domínio de isolamento; e *provider*, o provedor de um modelo ou serviço. Quando aparecer *fail-closed*, leia como recusar uma operação se uma condição necessária não puder ser confirmada. As consequências de cada escolha serão tratadas junto dos incidentes.

## Epígrafes, lances e outras provocações

Cada capítulo abre com epígrafes. Linus Torvalds aparece com frequência, porque poucas pessoas resumiram tão bem, e com tão pouca paciência, a diferença entre falar de um sistema e mostrar como ele funciona. Ao lado dele estão cientistas, escritores, humoristas brasileiros e enxadristas. O xadrez entra por um motivo técnico, não só por gosto de Kleber Giordani: uma partida registrada lance a lance é talvez o exemplo mais antigo e mais popular de história preservada da qual se calcula um estado. O tabuleiro é a tela; a planilha de anotação é o log.

No fim de cada capítulo, um quadro chamado **Lance de Kleber** traduz o assunto para o tabuleiro, geralmente às custas de Fred motinha. Os quadros são ficção didática. As epígrafes são citações reais ou atribuições conhecidas; quando a autoria é disputada ou a fonte primária não foi localizada, o texto diz “frase atribuída”. O arquivo `FONTES-DAS-EPIGRAFES.md`, fora da sequência de leitura, registra o original e a origem de cada uma. Conferir citação também é cadeia de custódia.

## Uma evidência precisa de uma pergunta bem formulada

Se alguém mostrar um hash e disser que ele prova tudo, Kleber Giordani vai pedir que termine a frase: prova o quê? Um hash pode relacionar bytes a um compromisso conhecido. Uma assinatura pode ligar esse compromisso a uma chave cuja confiança foi estabelecida. Um carimbo pode acrescentar uma afirmação de tempo sob um protocolo específico. A correção da decisão e a veracidade do documento original exigem outras verificações.

O HeraclitusDB é um projeto independente. Sua existência não concede endosso governamental nem certificação automática. Nos capítulos sobre auditoria e soberania, a simulação permite estudar requisitos e mecanismos sem atribuir uma implantação institucional que as fontes não demonstraram.

Voltemos à sala. Fred motinha ainda tem seis slides. Gotardo tem o registro da retificação. Esmyke quer saber qual versão a aplicação leu. Velho Satanico abre o histórico. Kleber Giordani pode finalmente fazer sua pergunta com alguma chance de receber uma resposta.

É por aí que vamos começar.
