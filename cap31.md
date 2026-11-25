# Leve a história preservada ao serviço público

> “No Brasil, até o passado é incerto.”
>
> — Frase atribuída a Pedro Malan

> “A justiça atrasada não é justiça, senão injustiça qualificada e manifesta.”
>
> — Rui Barbosa, *Oração aos moços*, 1921

> “Tática é saber o que fazer quando há algo a fazer. Estratégia é saber o que fazer quando não há nada a fazer.”
>
> — Savielly Tartakower

Segunda-feira, oito e quatro da manhã. O ofício chegou antes do café, o que Gotardo considera falta de educação institucional. Um órgão de controle, fictício como todo o resto, pedia esclarecimentos sobre uma variação de `P-2026-001`: um benefício concedido cinco anos antes, com retificação de beneficiária no meio do caminho e uma recomendação automatizada anexada ao parecer. Prazo de resposta: dez dias úteis. Fred motinha leu o ofício, abriu o sistema e propôs responder com um print da tela.

— A tela é de hoje — disse Gotardo. — O ofício pergunta por uma decisão de cinco anos atrás.

— Mas a tela está certa.

— Está. Certíssima. E nasceu ontem.

Velho Satanico pousou a caneca de Torvalds sobre o ofício, como quem coloca um peso de papel numa ameaça. Kleber Giordani fechou o tabuleiro de bolso, sinal de que a partida séria tinha começado. Esmyke escreveu no quadro a pergunta que o ofício fazia sem usar essas palavras: o que a administração sabia, e com base em quê decidiu, no dia em que decidiu? Os trinta e um capítulos anteriores estudaram mecanismos. Este desce do quadro-branco para a repartição e pergunta onde eles ajudam o serviço público, de segunda a sexta, com servidor de férias, sistema legado e prazo correndo.

Como nos capítulos anteriores, todo o cenário é sintético. Os exemplos citam leis brasileiras para localizar as perguntas, não para dar parecer jurídico: a aplicação a um órgão real depende de sua assessoria jurídica, de seus arquivistas e de suas normas internas. E, como no capítulo de auditoria simulada, nada aqui descreve implantação do HeraclitusDB em instituição pública.

## O Estado faz event sourcing há séculos sem saber o nome

Gotardo abriu um armário e voltou com um processo de papel, desses que pesam como argumento. Folhas numeradas, rubricadas, termos de juntada, carimbos de recebimento. A Lei nº 9.784, de 1999, que regula o processo administrativo federal, exige que o processo tenha suas páginas numeradas sequencialmente e rubricadas. Velho Satanico folheou com respeito: — É um log append-only com grampo.

Nada ali se apagava. Quando um documento precisava sair dos autos, alguém lavrava um termo de desentranhamento, que entrava no processo dizendo o que saiu, por quê e por ordem de quem. O papel nunca aceitou DELETE sem ata. Quando uma informação estava errada, a correção vinha num novo despacho, que citava o anterior. Esmyke reconheceu os capítulos sobre retificação e supersessão sem precisar abrir o livro.

O Diário Oficial faz o mesmo há mais de um século. Ninguém edita a publicação de ontem: publica-se uma errata, ou o ato é republicado com a nota de que saiu com incorreção no original, indicando edição, seção e página. “Republicado por ter saído com incorreção” é talvez a frase mais *event sourcing* da língua portuguesa. A versão errada continua lá, consultável, e a correção aponta para ela. Kleber Giordani gosta de mostrar isso a quem acha que preservar história é invenção de engenheiro de software.

Os registros de imóveis levam a ideia mais longe. Pela Lei nº 6.015, de 1973, cada imóvel tem uma matrícula, e os atos posteriores entram como registros e averbações: compra, venda, hipoteca, cancelamento da hipoteca, mudança do nome da rua. Para saber quem é o dono hoje, lê-se a matrícula até o fim; para saber quem era o dono em 1998, lê-se até 1998. É um log por entidade, com projeção calculada pelo leitor. Velho Satanico resumiu sem modéstia alheia: — O cartório inventou o event sourcing antes do Kafka, antes do Linux e, em alguns municípios, antes da luz elétrica.

Fred motinha quis saber, então, onde o Estado tinha se perdido. Gotardo respondeu com a frase que Grace Hopper considerava a mais perigosa da língua, “sempre fizemos assim”, mas virou a frase do avesso. No papel, sempre fizemos assim, e assim era bom: acrescentar, numerar, citar o anterior. O problema veio quando a digitalização trocou a pasta por uma tabela com um campo `situacao` e um botão “Salvar” que sobrescreve. A frase perigosa, naquele escritório, passou a ser outra: “no sistema novo, a gente só atualiza o campo”.

## Uma pergunta, um mecanismo, uma norma

Esmyke dividiu o quadro em colunas; os números entre parênteses seguem a ordem do sumário. Para cada situação comum na administração, uma pergunta concreta; para cada pergunta, o mecanismo do livro que a sustenta; para cada mecanismo, o que ainda falta para virar serviço. A tabela não substitui análise caso a caso, mas evita a pergunta genérica “o banco serve para o governo?”, que só admite respostas genéricas.

| Situação | Pergunta que precisa de resposta | Mecanismo e capítulo | O que continua sendo do órgão |
|---|---|---|---|
| Concessão e revisão de benefício | O que estava nos autos quando o ato foi praticado? | Corte por LSN e consulta temporal (capítulos 4, 6 e 13) | Regra de negócio versionada e motivação do ato |
| Folha com reajuste retroativo | Quanto era devido em março, segundo o que se sabia em março e segundo o que se sabe hoje? | Tempo válido e tempo de registro (capítulo 13) | Cálculo e norma aplicável a cada período |
| Contratos e aditivos | Qual era o objeto vigente quando a medição foi atestada? | Retificação como evento e projeções (capítulos 4 e 14) | Justificativa e competência para alterar |
| Cadeia de custódia de vestígios | Quem teve posse do item, quando e com qual registro? | Proveniência, Merkle e pacote de evidência (capítulos 10, 27 e 28) | Procedimento pericial e guarda física |
| Decisão automatizada | O que o algoritmo leu antes de recomendar? | Fronteira de leitura e governança de ferramentas (capítulos 8, 25 e 30) | Revisão humana e explicação ao cidadão |
| Pedido de acesso à informação | O que pode ser entregue sem expor dados pessoais? | Projeções com autorização e redação (capítulos 15 e 20) | Classificação e decisão sobre sigilo |
| Integração com sistema legado | Como preservar história sem reescrever tudo? | Tradução de CRUD em eventos (capítulo 29) | Planejamento da migração e operação |

Kleber Giordani pediu atenção à última coluna. Ela existe para que ninguém leia a tabela como promessa de que o banco resolve competência, motivação ou sigilo. O HeraclitusDB pode conservar o que foi registrado e permitir reconstruir o que se sabia em cada ponto. Quem decide, com qual fundamento e para quem a informação pode ser mostrada continua dependendo de pessoas, normas e procedimentos.

A figura resume o percurso que se repete em quase todas as linhas da tabela. As setas indicam derivação de informação, não aprovação automática de nenhuma etapa.

![O ato, sua correção e o corte da decisão alimentam tanto o pacote para o controle quanto a projeção pública, sem expor dados pessoais. {w=90%}](imagens/cap31-governo.png)

O ponto que costuma surpreender gestores é o último quadro. A mesma história que sustenta a auditoria sustenta a transparência, desde que a projeção pública seja desenhada para o público, com dados pessoais protegidos, e não seja uma cópia do log com a cor do portal.

## O benefício, a retificação e o fantasma de cinco anos atrás

Voltemos ao ofício. A Lei nº 9.784 manda motivar os atos administrativos, com indicação dos fatos e dos fundamentos jurídicos, em hipóteses que incluem os atos que neguem, limitem ou afetem direitos. No mesmo diploma, o direito da administração de anular atos dos quais decorram efeitos favoráveis aos destinatários decai em cinco anos, salvo comprovada má-fé. Na previdência, a Lei nº 8.213, de 1991, estabelece prazo de dez anos para a anulação de atos favoráveis aos beneficiários, também ressalvada a má-fé. Esses prazos transformam uma pergunta técnica em pergunta com consequência: quando o ato foi praticado, e com base em quais elementos?

Fred motinha achava que bastava a data da concessão. Gotardo mostrou por que não. Se a retificação da beneficiária chegou depois da concessão, mas declara validade anterior, há duas perguntas legítimas. Uma investiga se o servidor decidiu bem com o que tinha nos autos. A outra investiga qual situação deve valer a partir de agora, à luz do que se soube depois. Misturar as duas produz injustiça para os dois lados: ou se culpa quem decidiu por não adivinhar o futuro, ou se ignora uma correção legítima porque ela chegou atrasada.

O capítulo de consultas temporais deu nome a essa diferença: tempo de registro e tempo válido. O capítulo sobre fronteiras de leitura acrescentou a parte que costuma faltar nos sistemas de concessão automatizada: registrar o que a análise efetivamente leu, e não apenas o que existia no banco. A notação didática a seguir mostra a sequência mínima que permite responder ao ofício. Não é API do HeraclitusDB.

```text
registrar RequerimentoProtocolado(P-2026-001, Pessoa A)
registrar DocumentoJuntado(P-2026-001, laudo_v1, digest d1)
registrar AnaliseAutomatizada(P-2026-001, regra v12, leu [laudo_v1], recomenda conceder)
registrar ConcessaoDeferida(P-2026-001, responsavel R1, motivacao m1, leu [laudo_v1])
registrar DocumentoJuntado(P-2026-001, laudo_v2, substitui laudo_v1, digest d2)
registrar BeneficiariaRetificada(P-2026-001, Pessoa B, valida desde o protocolo)
registrar RevisaoAberta(P-2026-001, motivo divergencia_de_laudo)
```

Com essa sequência, a resposta ao ofício deixa de depender da memória de quem estava na sala. A concessão leu `laudo_v1`, sob a regra `v12`, e foi motivada por `m1`. O segundo laudo e a retificação vieram depois. A revisão foi aberta com motivo registrado. Kleber Giordani ainda vai querer conferir competência, autenticidade dos documentos e a própria regra `v12`, mas pelo menos a conversa começa pelos fatos certos. Velho Satanico lembrou que o servidor que deferiu o benefício talvez já tenha se aposentado: — O log não se aposenta. Ou melhor, se aposenta, mas só conforme a tabela de temporalidade.

## A folha de pagamento e o reajuste que chega de ré

Toda folha de pagamento pública conhece o reajuste publicado em abril com efeitos desde janeiro. Gotardo chama isso de reajuste que chega de ré. Para a folha de abril, é preciso calcular diferenças de janeiro a março. Para uma auditoria posterior, é preciso explicar por que o contracheque de fevereiro mostrava um valor e a folha suplementar de abril mostrou outro. As duas telas estão certas, cada uma no seu eixo.

Esse é o caso mais didático de tempo válido contra tempo de registro. O valor devido em fevereiro, segundo o que se sabia em fevereiro, é um fato histórico do sistema. O valor devido em fevereiro, segundo o que se sabe hoje, é outro fato, igualmente legítimo. Um sistema que guarda só o salário atual de cada servidor responde às duas perguntas com o mesmo número, e erra uma delas com toda a confiança. Fred motinha, que recebe salário, entendeu a lição mais rápido do que qualquer outra no livro.

A engenharia não resolve o cálculo jurídico do reajuste, nem a incidência de cada rubrica. Resolve uma parte que costuma consumir semanas de auditoria: reconstruir qual regra estava em vigor, quando foi registrada, quem a registrou e quais folhas foram geradas antes e depois dela. A regra de cálculo também deve ser um evento versionado. Se a fórmula muda, a mudança entra na história; a folha antiga continua explicável pela fórmula antiga.

## Contratos, aditivos e a arte de não reescrever o passado

A Lei nº 14.133, de 2021, a lei de licitações e contratos, admite alterações contratuais com as devidas justificativas e prevê o Portal Nacional de Contratações Públicas para divulgação de atos. Um aditivo é, por natureza, um evento: o contrato original não é reescrito, recebe um termo que altera prazo, valor ou objeto, com justificativa e autoridade competente. Esmyke observou que a lei já trata o contrato como história preservada. O problema, de novo, aparece quando o sistema que acompanha o contrato guarda apenas o valor atual e a data de término mais recente.

Kleber Giordani propôs um exercício de fiscal de contrato. Uma medição foi atestada em junho. Em agosto, um aditivo alterou o objeto com efeitos desde maio. A medição de junho estava correta? A pergunta tem a mesma forma do benefício: o que se sabia em junho e o que se sabe agora. Uma projeção do contrato vigente responde à operação de hoje. Um corte histórico responde à auditoria. As duas consultas saem dos mesmos eventos, desde que o aditivo tenha sido registrado como aditivo, e não como edição silenciosa do contrato original.

Fred motinha perguntou se não seria mais simples manter uma planilha de aditivos ao lado. Velho Satanico citou o capítulo sobre dupla escrita, com a delicadeza de quem já perdeu um fim de semana para isso: duas fontes de verdade costumam virar duas fontes de dúvida. Uma planilha paralela pode ser uma ótima projeção, desde que alguém saiba de qual história ela foi calculada e até que ponto.

## Cadeia de custódia com artigo de lei

Poucas normas brasileiras descrevem tão bem o objeto deste livro quanto o artigo 158-A do Código de Processo Penal, incluído pela Lei nº 13.964, de 2019. Kleber Giordani leu em voz alta, com a satisfação de quem encontra um aliado inesperado: “Considera-se cadeia de custódia o conjunto de todos os procedimentos utilizados para manter e documentar a história cronológica do vestígio coletado em locais ou em vítimas de crimes, para rastrear sua posse e manuseio a partir de seu reconhecimento até o descarte.”

— História cronológica — repetiu Velho Satanico. — O legislador escreveu “log” em juridiquês.

O artigo seguinte lista as etapas de rastreamento: reconhecimento, isolamento, fixação, coleta, acondicionamento, transporte, recebimento, processamento, armazenamento e descarte. Cada uma pode ser modelada como evento, com responsável, instante, local e referência ao estado anterior. O capítulo sobre integridade criptográfica ensinou a ligar bytes a compromissos; o capítulo de auditoria simulada ensinou a montar um pacote para revisão independente. Aqui, essas peças encontram uma exigência legal explícita de documentar a história, e não só o estado final do vestígio.

O limite também precisa ser dito em voz alta. Um log impecável sobre um vestígio mal coletado conserva com perfeição uma coleta ruim. O banco registra a declaração de que o lacre foi conferido; não confere o lacre. Gotardo, que nunca trabalhou com perícia mas trabalhou muito com envelopes, resumiu: — O sistema guarda a ata da abertura. Quem abre o envelope ainda precisa ser alguém.

## Decisão automatizada e o direito de saber o que o robô leu

A LGPD, Lei nº 13.709, de 2018, dá ao titular o direito de solicitar a revisão de decisões tomadas unicamente com base em tratamento automatizado de dados pessoais que afetem seus interesses, e obriga o controlador a fornecer informações claras sobre os critérios e procedimentos utilizados, respeitados os segredos comercial e industrial. Para um órgão que automatiza triagens, análises ou concessões, essa obrigação levanta uma pergunta técnica imediata: dá para dizer o que o sistema considerou na decisão sobre esta pessoa, naquele dia?

Fred motinha respondeu que sim, “é só rodar o modelo de novo”. Esmyke lembrou o capítulo sobre memória adaptativa: o modelo de hoje não é o modelo daquele dia, os documentos de hoje não são os daquele dia, e o índice vetorial pode ter sido reconstruído três vezes desde então. Rodar de novo produz uma segunda decisão, não uma explicação da primeira. Para explicar a primeira, é preciso ter registrado a fronteira de leitura, a versão da regra ou do modelo, os documentos recuperados e a recomendação produzida, como os capítulos sobre dependências e governança de ferramentas propõem.

A discussão regulatória sobre inteligência artificial também avança. O Projeto de Lei nº 2.338, de 2023, aprovado pelo Senado em dezembro de 2024, trata de governança e direitos diante de sistemas de IA; acompanhe sua tramitação e o texto vigente antes de projetar requisitos. Independentemente da redação final, a engenharia pode se antecipar a uma exigência que dificilmente desaparecerá: decisões automatizadas sobre pessoas precisam deixar rastro suficiente para serem revistas por outras pessoas. Kleber Giordani chama isso de direito de saber o que o robô leu.

## Transparência sem despejar o log no portal

A Lei de Acesso à Informação, Lei nº 12.527, de 2011, adota a publicidade como preceito geral e o sigilo como exceção, e protege as informações pessoais. Fred motinha teve uma ideia que considerou revolucionária: publicar o log inteiro no portal da transparência. — Transparência total!

— E vazamento total — respondeu Kleber Giordani.

O log de um processo contém nomes, documentos, endereços, laudos, às vezes dados de saúde. Transparência ativa não é despejar o histórico bruto na internet. É publicar projeções desenhadas para o público, com dados pessoais protegidos, e conseguir demonstrar de quais eventos cada número publicado foi calculado. Digests, provas de inclusão e manifestos ajudam a mostrar que um relatório público corresponde a uma base preservada, sem exibir o conteúdo protegido. O capítulo sobre busca multimodal lembrou que até um título visível pode revelar a existência de algo restrito; a mesma cautela vale para portais.

O caminho inverso, do portal para o banco, já tem código no repositório. O HeraclitusDB traz um ETL de dados abertos do governo federal, em `tools/heraclitus-ingestor`, que reconhece pelos nomes das pastas os conjuntos de despesas, servidores do SIAPE, compras, transferências, licitações, aposentados e pensionistas, e um exemplo, `ingest_governo`, que carrega os CSV do Portal da Transparência: arquivos em ISO-8859-1, separados por ponto e vírgula, cada linha virando um episódio cujo conteúdo é a própria linha em JSON. A carga é aditiva, como todo o resto. Fred motinha carregou um mês de licitações e passou a tarde fazendo consultas temporais sobre dados públicos. Kleber Giordani aprovou o uso: é o laboratório mais barato que existe, porque os dados já são públicos e ninguém precisa assinar termo de confidencialidade para errar com eles. Ela só pediu que ele não confundisse o ensaio com uma auditoria das contas públicas.

George Orwell escreveu, em *1984*, que quem controla o passado controla o futuro. Um banco que não permite reescrever silenciosamente o passado tem, nesse sentido, uma vocação republicana. Mas Velho Satanico acrescentou a nota de rodapé que a frase merece: a vocação só se realiza se ficar claro quem controla as chaves, quem administra a retenção e quem pode exportar o quê. Um passado inapagável nas mãos erradas também é um problema.

## Integração com o legado sem big bang

Todo órgão tem aquele sistema que ninguém ousa desligar. Às vezes é antigo, às vezes é recente e já ninguém entende. Gotardo conhece três, e um deles tem um manual impresso em papel que amarelou antes do servidor que o escreveu. Propor substituí-los de uma vez por um banco orientado a eventos é o tipo de ideia que termina em ata de reunião, aditivo de prazo e, com sorte, em aposentadoria antes da entrega.

O caminho mais realista é o do capítulo sobre CRUD: deixar as aplicações existentes falarem seus quatro verbos e traduzir cada operação em evento com significado histórico. Quando não é possível tocar na aplicação, uma captura de mudanças no banco legado, o CDC dos capítulos de ingestão, pode alimentar o log em paralelo. Martin Fowler descreveu em 2004 o padrão da figueira estranguladora, a árvore que cresce em volta da antiga até poder substituí-la: o sistema novo assume funções aos poucos, enquanto o velho continua atendendo. Velho Satanico prefere chamar de “transplante com o paciente acordado”.

A Lei de Conway, formulada em 1968, avisa que os sistemas tendem a copiar a estrutura de comunicação das organizações que os produzem. Se três secretarias não conversam, os três sistemas também não. O log não resolve organograma. Mas registra, com data e hora, quem enviou o evento e quem nunca respondeu, o que já ajuda bastante na reunião seguinte. O Barão de Itararé dizia que de onde menos se espera, daí é que não sai nada; Velho Satanico aplica a frase ao sistema legado que deveria exportar a história que nunca guardou.

## Um piloto de noventa dias com começo, meio e relatório

Douglas Adams adorava prazos, especialmente o barulho que eles fazem quando passam voando. Para que o piloto não vire mais um zumbido, Esmyke propôs noventa dias divididos em quatro etapas, cada uma com entrega verificável.

Nas duas primeiras semanas, a equipe escolhe um único tipo de processo, pequeno e com histórico de retificações, e escreve as perguntas que o piloto precisa responder. Não “modernizar o atendimento”, mas perguntas como as do ofício: o que estava nos autos no dia do deferimento, o que a análise automatizada leu, quem retificou o quê. Sem perguntas escritas, o piloto termina com uma demonstração bonita e nenhuma resposta.

Da terceira à sexta semana, o log roda em paralelo ao sistema atual, em modo sombra: recebe os eventos por tradução de CRUD ou por CDC, sem decidir nada. O sistema legado continua sendo a referência operacional. A equipe compara projeções do log com as telas atuais e investiga cada divergência, que costuma revelar tanto defeitos de integração quanto alterações silenciosas que o sistema antigo nunca registrou.

Da sétima à décima semana, entram as consultas temporais e o pacote de evidências do capítulo de auditoria simulada. A equipe responde às perguntas da primeira etapa com cortes explícitos e entrega o pacote a alguém de fora do projeto, que tenta refazer as verificações sem ajuda. Se essa pessoa não consegue, o problema é do pacote, não dela.

Nas três últimas semanas, a equipe ensaia falhas e mede com o cronômetro exigente do capítulo de qualificação: interrompe o servidor durante uma escrita, restaura uma cópia em ambiente separado e só para o relógio quando Gotardo consulta o processo e o resultado está certo. O relatório final usa denominadores claros, separa falhas do laboratório de falhas do alvo e lista o que ficou sem teste. Kleber Giordani pede uma seção chamada “o que não demonstramos”, e ela costuma ser a mais lida.

O próprio projeto oferece a régua para essa seção. A ferramenta de qualificação do HeraclitusDB tem um perfil de produção governamental que roda as provas automatizadas e, enquanto não receber as atestações de laboratório, como perda física de host, ausência de egresso medida por terceiros e red team de outra equipe, termina com `Unqualified` e código de saída 2. O piloto pode e deve usar o mesmo perfil. Um relatório que mostra `Unqualified` com a lista exata do que falta vale mais, para o órgão de controle, do que um “aprovado” que ninguém consegue reproduzir.

Alguns cuidados valem para todas as etapas. Dados reais só entram com base legal, finalidade e controles definidos com os responsáveis pela proteção de dados; o piloto pode e deve começar com dados sintéticos ou mascarados. A tabela de temporalidade do órgão precisa ser conhecida antes de se prometer retenção. E a equipe de arquivo deve participar desde o início, porque gestão documental é uma disciplina com normas próprias, e o banco não a substitui. O código tem um motor de políticas regulatórias versionadas, com uma política de exemplo chamada `gov-br-retention`, e a destruição de chaves recusa apagar o que uma regra manda guardar. A política de verdade, porém, é a do órgão, e precisa ser escrita por quem conhece a tabela de temporalidade.

## Quanto custa e quem paga a conta

Tom Jobim teria dito que o Brasil não é para principiantes. O orçamento público também não. O HeraclitusDB é software livre, sob a licença GPL-2.0, a mesma família de licença do kernel Linux, o que dispensa pagamento de licença de uso. Isso não torna o projeto gratuito. Há custo de infraestrutura, de armazenamento de histórico, de pessoas capazes de operar e corrigir um sistema escrito em Rust, de suporte, de treinamento e de auditoria independente. O capítulo seguinte examina essas ausências com mais calma.

A contratação também tem regras. Adotar software livre no setor público é possível e tem amparo em políticas de governo digital, mas a forma de contratar suporte, desenvolvimento ou operação segue a lei de licitações e as orientações dos órgãos de controle. Gotardo lembrou que o pregoeiro vai perguntar quem presta suporte às três da manhã de um domingo. “O autor, quando acordar” não é uma resposta que caiba em termo de referência.

Fred motinha calculou que o piloto sairia barato. Kleber Giordani pediu que ele refizesse a conta incluindo as horas de quem vai investigar as divergências do modo sombra. Fred refez. Continuou barato, mas agora com denominador.

## Exercício com solução comentada

Um órgão fictício quer usar o HeraclitusDB para responder pedidos de revisão de decisões automatizadas sobre benefícios. A diretora pede uma frase para o relatório de gestão. Fred motinha propõe: “Com o novo banco, todas as decisões automatizadas passam a ser explicáveis e conformes à LGPD.” Qual parte da frase pode ser sustentada, e o que precisaria ser demonstrado para sustentar o restante?

**Resposta comentada.** O banco pode sustentar a preservação dos eventos registrados e a reconstrução do que estava registrado em cada corte. Para dizer que uma decisão é explicável, é preciso demonstrar que a fronteira de leitura, a versão do modelo ou da regra e os documentos recuperados foram efetivamente registrados no caminho da decisão, e que alguém consegue usar esse registro para explicar o resultado a uma pessoa. “Todas” exige cobertura demonstrada de todos os caminhos de decisão, inclusive os que contornam o gateway. “Conformes à LGPD” é uma avaliação jurídica e organizacional sobre bases legais, finalidade, retenção, segurança e direitos dos titulares; nenhum banco a obtém sozinho. Uma frase defensável seria: “No piloto, as decisões automatizadas do processo X passaram a registrar as entradas lidas e a versão da regra, o que permitiu reconstruir as decisões revisadas no período; a avaliação de conformidade segue com as áreas competentes.” Fred achou a frase longa. Kleber achou a frase verdadeira.

> **Lance de Kleber.** Um torneio oficial de xadrez tem regulamento publicado antes da primeira rodada, árbitro com competência definida e planilhas assinadas pelos jogadores. O serviço público tem norma publicada, autoridade competente e processo com folhas numeradas. Kleber Giordani gosta de lembrar que a FIDE foi fundada em 1924 e o Diário Oficial circula desde 1862: o Estado brasileiro preserva história, à sua maneira, há mais tempo do que o xadrez organiza campeonatos mundiais. Fred motinha concluiu que o governo já jogava xadrez antes do xadrez. Gotardo corrigiu: o governo já anotava as partidas. Jogar bem é outra conversa, e é para isso que serve o resto do livro.

## Fontes

As normas citadas estão disponíveis no portal da legislação federal: [Lei nº 9.784/1999](https://www.planalto.gov.br/ccivil_03/leis/l9784.htm), arts. 22, 50 e 54; [Lei nº 8.213/1991](https://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm), art. 103-A; [Lei nº 6.015/1973](https://www.planalto.gov.br/ccivil_03/leis/l6015compilada.htm); [Lei nº 14.133/2021](https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm); [Código de Processo Penal](https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689.htm), arts. 158-A e 158-B; [Lei nº 13.709/2018](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm), art. 20; [Lei nº 12.527/2011](https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm). O [PL nº 2.338/2023](https://www25.senado.leg.br/web/atividade/materias/-/materia/157233) deve ser consultado em sua tramitação atual. A tentativa de conferência automática desses textos no portal do Planalto, em 25 de novembro de 2026, não obteve resposta; as passagens transcritas devem ser confrontadas com o texto compilado antes da composição final. O ETL de dados abertos está em [tools/heraclitus-ingestor](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/tree/51aa95e4b30cbc383c720666ae51934a89b598b9/tools/heraclitus-ingestor) e em `crates/heraclitus-server/examples/ingest_governo.rs`; o perfil de qualificação governamental, em `qa/qualification/plans/government-production.toml`; a política de retenção de exemplo, em `crates/heraclitus-compliance/src/regulatory.rs`, todos na release v3.0.6, commit `51aa95e4b30cbc383c720666ae51934a89b598b9`. O padrão da figueira estranguladora está em [Martin Fowler, *StranglerFigApplication*, 2004](https://martinfowler.com/bliki/StranglerFigApplication.html). Os cenários, órgãos e processos deste capítulo são sintéticos; não há alegação de implantação em instituição pública.
