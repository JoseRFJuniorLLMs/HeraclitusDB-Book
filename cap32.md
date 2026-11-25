# Reconheça o que o HeraclitusDB ainda não tem

> “Com olhos suficientes, todos os bugs são superficiais.”
>
> — Eric S. Raymond, *A catedral e o bazar*, 1999, ao formular a “Lei de Linus”

> “Um sistema complexo que funciona invariavelmente evoluiu de um sistema simples que funcionava.”
>
> — John Gall, *Systemantics*, 1975

> “No tabuleiro, a mentira e a hipocrisia não sobrevivem por muito tempo.”
>
> — Emanuel Lasker, *Manual de xadrez*, 1925

Fred motinha chegou com o slide pronto antes de todo mundo, o que já era um sinal. Título: “HeraclitusDB — pronto para o governo”. Embaixo, um selo verde desenhado por ele mesmo. Kleber Giordani não comentou o selo. Tirou da pasta uma folha em branco, escreveu no alto “O que ele ainda não tem” e a colocou ao lado do projetor.

— Isso é lista de compras ou lista de desejos? — perguntou Velho Satanico.

— É a lista que o edital vai pedir de qualquer jeito — respondeu Gotardo. — Melhor a gente escrever antes do pregoeiro.

O capítulo anterior mostrou onde a história preservada ajuda o serviço público. Este faz a pergunta complementar, que todo projeto deveria fazer sobre si mesmo antes que outra pessoa a faça: o que falta para que um órgão possa confiar no HeraclitusDB em produção? A resposta não diminui o projeto. Um sistema que declara suas lacunas oferece um mapa para fechá-las; um sistema que as esconde oferece uma surpresa, geralmente numa sexta-feira à noite. Lasker dizia que no tabuleiro a mentira não sobrevive por muito tempo. Em produção, ela sobrevive até a primeira auditoria.

## Uma lista de ausências também é evidência

Os capítulos anteriores foram cuidadosos em separar o que está implementado, o que uma especificação propõe e o que um exemplo simplifica. Esse cuidado deixou um rastro de frases como “não demonstra”, “não encontramos” e “permanece como requisito do piloto”. Espalhadas por trinta capítulos, elas são fáceis de esquecer. Reunidas, formam uma lista de qualificação que um órgão público pode usar para planejar um piloto, uma contratação ou uma contribuição ao projeto.

Esta lista foi refeita depois de reler o código da release v3.0.6, commit `51aa95e4b30cbc383c720666ae51934a89b598b9`, de 26 de outubro de 2026. A versão anterior deste capítulo se baseava no snapshot de 1 de outubro, e a diferença entre as duas é, por si, um argumento a favor do projeto: em vinte e cinco dias e 115 commits, várias lacunas que estavam aqui foram fechadas, e o próprio projeto publicou os relatórios das auditorias que as encontraram. Duas advertências continuam valendo. A primeira é de data: cada item deve ser reconferido contra a versão que se pretende usar. A segunda é de escopo: “não demonstrado neste livro” significa que as fontes consultadas não mostraram o mecanismo funcionando, não que ele seja impossível.

Kleber Giordani organiza a lista em três colunas: o que o código ainda não tem, o que tem pela metade e o que um órgão público vai perguntar mesmo que o código não tenha nada a ver com isso. Fred motinha sugeriu uma quarta coluna, “o que vai ficar pronto semana que vem”. Foi vetado por unanimidade e uma caneca. Velho Satanico acrescentou, por justiça, uma quinta coluna informal, “o que sumiu da lista desde outubro”, e ela ficou maior do que Fred esperava.

## Maturidade, comunidade e o fator ônibus

Uma consulta à interface pública do GitHub, em 25 de novembro de 2026, mostra o repositório do HeraclitusDB criado em junho de 2026, com último envio em 7 de novembro, licença GPL-2.0-only, uma estrela, nenhum fork e quinze itens abertos entre issues e pull requests. A branch principal tem 541 commits; 497 deles vêm de uma única pessoa, o autor, e os demais de automações e assistentes de código. O código tem cerca de 217 mil linhas de Rust em 35 crates e mais de dois mil testes anotados. Nada disso é defeito técnico. É o retrato de um projeto jovem, enorme para a idade e, por enquanto, essencialmente individual.

A engenharia de software chama esse risco de fator ônibus: quantas pessoas precisariam ser atropeladas por um ônibus para que o projeto parasse. No serviço público, Gotardo conhece versões menos trágicas e igualmente eficazes da métrica: aprovação em outro concurso, remoção para outra cidade, cessão, licença para capacitação. Um sistema crítico cujo conhecimento cabe numa só cabeça tem fator ônibus igual a um, por mais brilhante que seja a cabeça. E duzentas mil linhas é muito código para uma cabeça só carregar nas férias.

Eric Raymond chamou de Lei de Linus a ideia de que, com olhos suficientes, todos os bugs são superficiais. O HeraclitusDB ainda não tem esses olhos humanos. Um banco que promete preservar evidência por anos precisa de mais pessoas que leiam o código, reproduzam os testes, discordem das escolhas e mantenham o projeto se o autor tirar férias. Fred motinha perguntou se podia dar a segunda estrela ao repositório. Kleber disse que estrela não é auditoria, mas que a dele seria bem-vinda, e uma revisão de código seria ainda melhor.

Velho Satanico acrescentou uma pergunta que nenhum edital esquece: quantos servidores do órgão escrevem Rust? Se a resposta for “o Velho Satanico, nos fins de semana”, isso é um risco, não uma estratégia. Competência interna para ler, compilar, corrigir e operar o sistema precisa entrar no plano, com treinamento e tempo.

## Implantações que faltam e medições que começaram

O livro não encontrou implantação institucional demonstrada. O capítulo de auditoria simulada foi explícito: nomes de scripts ou comentários que mencionem instituições não comprovam contratação, operação ou homologação. Um órgão interessado será, até prova em contrário, um dos primeiros usuários, com tudo o que isso implica de pioneirismo e de risco.

As medições, por outro lado, começaram a aparecer. Desde outubro, o projeto roda um soak noturno e publica os números com o diagnóstico ao lado: a busca vetorial caiu de 855 para 67 milissegundos de mediana numa carga de cerca de cem mil eventos; a memória dos índices caiu para 3 476 bytes por evento; a consulta por agente deixou de crescer com o tamanho do log. Também ficou publicado que o soak da v3.0.4 continuava reprovado por deriva do percentil 99, e as notas da v3.0.5 separam o que foi medido no soak do que está apenas coberto por testes. É um bom começo e não é um laudo: são medições do projeto, numa carga e num hardware do projeto. Prazos de recuperação, capacidade e custo de armazenamento ao longo dos anos ainda precisam ser medidos no próprio piloto, com o hardware e a carga do órgão.

Kleber Giordani gosta de lembrar a frase de Dijkstra que abre o capítulo sobre testes adversariais: testar mostra a presença de defeitos, nunca a ausência. Um soak reprovado com diagnóstico publicado é mais útil para um órgão do que um soak aprovado sem método. O que não pode acontecer é o número da carga do projeto aparecer no termo de referência como se fosse do órgão.

## Administração privilegiada com quatro olhos opcionais

Esta é a lacuna que mais encolheu. Na edição anterior, o protocolo de administração confiável era um conjunto de tipos sem percurso completo. Na v3.0.6, `execute_admin` grava e sincroniza a intenção antes do efeito, grava o resultado ou deixa a operação em estado desconhecido, reconstrói o diário no arranque e oferece reconciliação, que também deixa intenção e resultado no diário. O caminho está ligado às rotas administrativas do REST e do gRPC, ao crypto-shred e à autorização de efeitos externos.

O que sobrou é pequeno de descrever e grande de consequência. A política padrão ainda aceita um único aprovador, e ele pode ser o próprio solicitante; a política de quatro olhos existe, mas precisa ser escolhida. A assinatura no registro de aprovação continua opcional. Operações destrutivas são recusadas em nó replicado, porque não existe reconciliação no grupo inteiro. E o protocolo de intenção externa da v3.0.6 exige o papel de administrador para um consumidor que só precisa autorizar os próprios efeitos, porque ainda não existe um papel dedicado. Gotardo traduziu para a linguagem da repartição: o cofre agora tem livro de registro, mas a mesma pessoa ainda pode pedir e assinar a abertura. Ninguém aceitaria isso num processo de pagamento; não deveria aceitar num banco de evidências.

## ICP-Brasil, HSM e carimbo do tempo em estado de requisito

O capítulo sobre integridade criptográfica registrou que as âncoras reais da ICP-Brasil não estão instaladas, que a interoperabilidade com uma autoridade de carimbo do tempo credenciada não foi comprovada e que os testes usam uma PKI sintética. Continua assim, e de propósito: só o órgão pode instalar raízes obtidas pelo canal oficial, e o software não deve trazer confiança embutida. O que mudou foi a preparação. Há comandos para inspecionar o trust store e para verificar um carimbo real sem ligar a ancoragem de produção, e um gate de qualificação que permanece inconclusivo até receber atestação externa assinada. O documento de bloqueios de produção resume em três palavras: falta o token.

O assinador por HSM via PKCS#11 continua devolvendo “não suportado” no código aberto; a implementação concreta fica para o módulo homologado do órgão. A verificação de revogação usa listas mantidas offline, sem consulta OCSP, escolha defensável para ambientes sem internet que exige preservar e atualizar essas listas com disciplina. Políticas de certificado com mapeamentos e restrições ainda não são processadas. E, no modo de produção, a guarda de soberania deixou de ser opcional: o servidor exige o modo controlado, listas de revogação e o identificador da política da autoridade de carimbo.

Para o governo, onde a Lei nº 14.063, de 2020, distingue assinaturas eletrônicas simples, avançadas e qualificadas, e onde a ICP-Brasil é a referência para a assinatura qualificada, essas lacunas não são detalhe. São a diferença entre um sistema que demonstra os mecanismos e um sistema cujas assinaturas e carimbos podem ser apresentados com validade jurídica.

## Consenso, réplicas e componentes experimentais

O consenso ganhou peso desde outubro. O WAL do Raft passou a ter checksum no cabeçalho e no payload, o snapshot deixou de ser montado inteiro na memória e o carimbo de tempo passou a ser igual em todas as réplicas. Duas coisas continuam faltando: o snapshot transporta episódios crus, e não segmentos HRKL com manifesto, e a perda física de um host, a partição real de rede e a parada de um disco só podem ser provadas em laboratório externo. Para um órgão que precisa de continuidade entre dois datacenters, isso define o que testar antes de qualquer promessa de alta disponibilidade. O modo padrão de replicação, aliás, é o mais simples, de líder único sem failover; o consenso completo é uma funcionalidade que precisa ser ligada.

Outros componentes aparecem no repositório como peças experimentais ou de referência. O despacho em GPU fica atrás de uma funcionalidade desligada por padrão. O JIT de expressões existe, mas nenhum outro crate o chama. O executor vetorizado de análises avisa no topo que não está ligado ao caminho vivo. O SQL materializa as colunas antes de executar. O firewall de documentos contra instruções escondidas está implementado, mas ainda não ligado ao servidor. Nada disso impede o uso do núcleo; impede apenas que esses componentes entrem no plano de capacidade como se estivessem prontos.

## LGPD, eliminação e o paradoxo do banco que não esquece

Um banco cujo subtítulo é “o banco que não esquece” encontra, mais cedo ou mais tarde, uma lei que às vezes exige esquecer. A LGPD prevê o término do tratamento quando a finalidade é alcançada e dá ao titular, nas hipóteses previstas, o direito de pedir eliminação de dados. No setor público, a base legal raramente é o consentimento, e muitas informações precisam ser conservadas por obrigação legal; mesmo assim, finalidade, necessidade e prazo de guarda continuam valendo. Um log append-only não autoriza retenção ilimitada.

A técnica mais citada para conciliar as duas coisas é a destruição de chave, o *crypto-shredding*: cifrar cada conteúdo sensível com uma chave própria e, quando ele precisar deixar de existir para fins práticos, destruir a chave. O HeraclitusDB avançou nos dois sentidos que importam. A destruição agora passa pelo protocolo administrativo e respeita a retenção regulatória, recusando apagar o que uma regra manda guardar. E o envelope de cifra passou a amarrar cada ciphertext ao seu evento, impedindo recortes entre registros. O limite também continua: destruir uma chave num lugar não prova que cópias, caches, backups e exportações ficaram inacessíveis. Falta um procedimento demonstrado de ponta a ponta, com inventário de cópias e evidência verificável do alcance do expurgo. O backend WORM presente no repositório é local; um armazenamento com bloqueio de objeto provisionado e auditado é trabalho do órgão.

A gestão documental acrescenta suas próprias exigências. A Lei nº 8.159, de 1991, organiza a política nacional de arquivos; o Conselho Nacional de Arquivos publica o e-ARQ Brasil, modelo de requisitos para sistemas informatizados de gestão arquivística de documentos, e orientações para repositórios arquivísticos digitais confiáveis. O código tem um motor de políticas regulatórias versionadas, com uma política de exemplo chamada `gov-br-retention`, mas o livro não encontrou avaliação contra o e-ARQ Brasil nem integração com tabelas de temporalidade de um órgão. Gotardo, que já viu um arquivo intermediário pegar fogo e outro pegar mofo, lembra que preservar para sempre também é uma decisão arquivística, e não apenas uma propriedade do formato.

## Achados de auditoria ainda abertos

O projeto publica suas auditorias, e a mais recente é uma especificação de correções escrita em 22 de outubro de 2026 sobre a v3.0.3, ainda sem implementação na v3.0.6. Três achados interessam diretamente a um órgão público. O registro de auditoria de consultas grava o texto da consulta, até quinhentos caracteres, com parâmetros decodificados; isso ajuda a montar o relatório de acessos do titular, mas pode guardar dados sensíveis e até credenciais passadas por engano numa URL. A gravação desse registro é feita na base do melhor esforço: se o append falha, o erro é descartado. E a assinatura de eventos em fluxo exige apenas o papel de leitura e entrega episódios de todo o log, o que importa assim que houver mais de um sistema ou mais de um grupo de titulares no mesmo banco.

Nenhum dos três é segredo; estão no repositório, com evidência, prioridade e critério de aceite. É exatamente por isso que entram nesta lista. Kleber Giordani considera a especificação um dos melhores documentos do projeto: diz o que está errado, onde, e como saber quando estiver certo.

## O que o governo vai perguntar e o que o código já responde

Há perguntas que um órgão público fará antes de qualquer contratação. Kleber Giordani chama esta lista de lista do pregoeiro, e a releitura do código permitiu responder a uma parte dela.

Algumas respostas são boas. Há documentação operacional em português: onze runbooks de operação, de instalação a resposta a vulnerabilidade, e sete de qualificação. Há pacotes `.deb` e `.rpm`, unidade systemd, scripts de serviço para Windows, chart Helm e composição para contêineres, com builds reprodutíveis e SBOM na publicação. Há um modo de identidade OIDC para aprovadores no gateway de agentes, exportação colunar por Arrow Flight, um script de exportação para ferramentas de BI e até um ETL de dados abertos do governo federal. Há um contrato de qualificação que se recusa a declarar produção governamental sem atestações externas.

Outras respostas não existem ou não foram verificadas. Não há integração específica com o login único federal nem com sistemas de processo eletrônico. Não há acesso pelo protocolo do PostgreSQL, que continua no roteiro. Não encontramos política de versões com suporte de longo prazo, empresa ou comunidade que preste suporte contratado com acordo de nível de serviço, nem teste de intrusão por terceiros. Não encontramos um guia para migrar a história de um sistema legado para o log preservando a proveniência. E falta um plano de continuidade caso o projeto pare.

A última pergunta não é exclusiva de projetos pequenos. O Amazon QLDB, banco de registro imutável de um dos maiores fornecedores de nuvem do mundo, teve o fim do suporte anunciado para julho de 2025, e seus clientes precisaram migrar a história para outro lugar. Continuidade não se compra pelo tamanho do fornecedor; planeja-se com formatos documentados, exportação verificável e código disponível. Nesse ponto, ser software livre sob GPL é uma vantagem real do HeraclitusDB: se o projeto parar, o código e o formato continuam ao alcance de quem precisar mantê-los.

Fred motinha leu a lista e perguntou se o projeto estava reprovado. Velho Satanico explicou que lista do pregoeiro não reprova projeto: reprova termo de referência mal escrito. Um órgão que faz essas perguntas antes do piloto escolhe o tamanho certo do risco. Um órgão que as descobre depois escolhe a manchete.

## Quem audita os auditores

O Agent-Atack-Heraclitus 2.0 e os laboratórios dentro do repositório são do mesmo autor do banco que atacam. As auditorias publicadas foram, em boa parte, conduzidas com ferramentas de IA a pedido do próprio autor; o projeto registra isso abertamente, inclusive nos nomes dos arquivos. Tudo isso tem valor evidente: conhecimento profundo do alvo, hipóteses bem dirigidas, achados com evidência no código. E tem o limite que o capítulo de auditoria simulada resumiu com a pergunta de Juvenal: quem vigia os vigilantes?

Kleber Giordani compara a situação a jogar xadrez contra si mesma, ainda que com um bom motor ao lado. Dá para aprender muito, mas é difícil ser surpreendida, e os pontos cegos do autor tendem a reaparecer nas ferramentas que ele escolhe. A própria qualificação do projeto concorda: o gate de red team para produção governamental exige uma equipe diferente da que implementou, e os runbooks precisam ser executados por quem não os escreveu. Falta essa rodada de terceiros, com acesso ao código, liberdade para propor hipóteses fora do catálogo e compromisso de publicar o que encontrar, inclusive os resultados inconclusivos.

## Transforme ausências em roteiro

Uma lista de lacunas só é útil se cada item virar trabalho com dono, prazo e evidência de fechamento. Esmyke converteu a folha de Kleber num roteiro, ordenado pelo que um piloto público precisaria primeiro. A tabela não esgota as lacunas, e seus prazos dependem de quem se dispuser a trabalhar nelas.

| Lacuna | Risco para o órgão | Como fechar | Evidência de que fechou |
|---|---|---|---|
| Fator ônibus igual a um | Projeto para se o mantenedor parar | Mais mantenedores, revisão de código, documentação | Commits e revisões de pessoas diferentes ao longo de meses |
| Medições só na carga do projeto | Dimensionamento e prazos inventados | Soak e restauração no hardware e na carga do órgão | Relatórios reproduzíveis refeitos por terceiros |
| Quatro olhos opcionais | Autoaprovação de operações sensíveis | Ativar `strict_four_eyes`, exigir assinatura, criar papel de consumidor | Teste que recusa autoaprovação e revisão da configuração |
| ICP-Brasil, HSM e carimbo do tempo | Assinaturas sem validade jurídica | Âncoras oficiais, módulo PKCS#11 homologado, ACT credenciada | Token real verificado e atestação no gate de interoperabilidade |
| Recuperação distribuída e física | Perda de continuidade entre réplicas | Reconciliação administrativa no grupo, ensaio de perda de host | Atestação de laboratório do gate de perda de nó |
| Achados abertos de 22 out. | Dados sensíveis na trilha e leitura ampla demais | Minimizar texto auditado, falhar ao não gravar, isolar `Subscribe` | Critérios de aceite da especificação cumpridos e testados |
| Expurgo e retenção | Conflito com proteção de dados e arquivística | Inventário de cópias, destruição verificável, avaliação e-ARQ | Relatório de alcance do expurgo e parecer arquivístico |
| Auditoria independente | Pontos cegos do autor e de suas ferramentas | Teste de intrusão e revisão por terceiros | Relatório publicado com achados e correções |

A figura mostra o caminho que cada linha da tabela deveria percorrer antes de chegar a um piloto. Nenhuma etapa pode ser pulada por entusiasmo, nem mesmo o de Fred motinha.

![Cada ausência declarada vira risco avaliado, trabalho com responsável e evidência verificável antes de qualquer piloto. {w=90%}](imagens/cap32-lacunas.png)

Velho Satanico olhou a tabela e reconheceu nela um conselho de John Gall, o da epígrafe: sistemas complexos que funcionam nascem de sistemas simples que funcionavam. O roteiro não pede que o HeraclitusDB vire, de uma vez, uma plataforma de evidências para todo o Estado. Pede um núcleo pequeno, medido e verificado, que cresça uma lacuna fechada de cada vez. O mês de outubro de 2026 mostrou que o projeto sabe fazer isso.

## Exercício com solução comentada

Uma secretaria fictícia quer incluir o HeraclitusDB num estudo técnico preliminar. O rascunho diz: “Solução madura, com assinatura ICP-Brasil, alta disponibilidade, administração com dupla aprovação e conformidade com a LGPD.” Reescreva a frase de modo que cada afirmação corresponda a uma evidência disponível ou a um requisito explicitamente pendente.

**Resposta comentada.** “Madura” não se sustenta diante de um projeto criado em 2026, essencialmente mantido por uma pessoa e sem implantação institucional demonstrada, por mais extenso e testado que seja o código. “Com assinatura ICP-Brasil” confunde mecanismo com conformidade: o verificador existe e foi endurecido, mas as âncoras oficiais, o módulo PKCS#11 homologado e a interoperabilidade com uma ACT credenciada são pendências. “Alta disponibilidade” exige ligar o consenso, que não é o padrão, e provar a perda física de host em laboratório. “Administração com dupla aprovação” é possível, mas não é a configuração padrão. “Conformidade com a LGPD” é avaliação jurídica e organizacional, e há achados de auditoria abertos sobre a trilha de consultas. Uma versão defensável seria: “Projeto livre em estágio inicial, com preservação de histórico, consultas temporais, verificação de integridade e administração com intenção durável; dupla aprovação, assinatura qualificada, alta disponibilidade, expurgo verificável e avaliação de proteção de dados são requisitos a configurar e demonstrar em piloto com dados sintéticos.” Fred motinha disse que a frase tirava todo o brilho do slide. Gotardo respondeu que tirava também todo o brilho do futuro processo no órgão de controle.

> **Lance de Kleber.** Estar com uma peça a menos no xadrez não é derrota; é informação. Bons jogadores sabem exatamente o que falta no próprio tabuleiro e jogam de acordo, buscando compensação, trocas ou um final em que a peça faça menos falta. O que costuma dar desclassificação é esconder a peça debaixo da mesa. Kleber Giordani entregou a Fred motinha a folha preenchida, agora com o título “Plano de jogo”, e uma segunda folha, menor, com o que tinha sido recuperado desde outubro. Fred apagou o selo verde do slide e escreveu no lugar: “Pronto para um piloto honesto.” Velho Satanico achou o novo selo menos bonito e muito mais difícil de falsificar.

## Fontes

As lacunas técnicas foram reconferidas em 25 de novembro de 2026 na release v3.0.6, [commit `51aa95e4b30cbc383c720666ae51934a89b598b9`](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/tree/51aa95e4b30cbc383c720666ae51934a89b598b9): protocolo administrativo em `crates/heraclitus-server/src/trusted_admin.rs` e `engine.rs`; assinador em `crates/heraclitus-compliance/src/signer.rs`; bloqueios de produção em `docs/BLOQUEIOS-PRODUCAO.md`; medições em `docs/md/RELEASE_NOTES_v3.0.5.md` e `docs/qualification/`; achados abertos em `docs/GPT-AUDITORIA-2026-10-22.md`; qualificação em `qa/qualification/`. O registro completo da releitura está no arquivo auxiliar `AUDITORIA-CODIGO-2026-11-25.md`. Os dados do repositório vêm da [API pública do GitHub](https://api.github.com/repos/JoseRFJuniorLLMs/HeraclitusDB) e da [lista de contribuidores](https://api.github.com/repos/JoseRFJuniorLLMs/HeraclitusDB/contributors), consultadas em 25 de novembro de 2026; esses números mudam com o tempo. As normas citadas são a [Lei nº 13.709/2018](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm), a [Lei nº 14.063/2020](https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l14063.htm) e a [Lei nº 8.159/1991](https://www.planalto.gov.br/ccivil_03/leis/l8159.htm). O [e-ARQ Brasil](https://www.gov.br/conarq/pt-br) e as orientações sobre repositórios digitais confiáveis estão no portal do Conselho Nacional de Arquivos. Nenhuma afirmação deste capítulo deve ser lida como avaliação de conformidade ou como julgamento sobre a qualidade do trabalho do autor; é uma lista de verificação para quem pretende usá-lo.
