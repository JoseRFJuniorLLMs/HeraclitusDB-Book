# Prefácio

Um processo pode aparecer como aprovado na tela e ainda deixar uma pergunta sem resposta. Quais documentos estavam disponíveis quando a aprovação ocorreu? Quem retificou o beneficiário? Qual versão da informação chegou ao agente automatizado? Se a aplicação conserva somente a situação mais recente, responder a essas perguntas exige reconstruir uma história que talvez nunca tenha sido registrada.

Este livro investiga como conservar essa história, derivar consultas e examinar evidências. O HeraclitusDB é o objeto central do estudo. Seus mecanismos de log, índices, consultas e governança oferecem um terreno concreto para discutir escolhas de engenharia. A metáfora do rio que dá nome ao projeto acompanha a narrativa, mas as garantias técnicas são explicadas por contratos, formatos e fronteiras verificáveis.

## História das ideias e significado dos termos

Os capítulos relacionam os mecanismos a problemas que motivaram seu desenvolvimento. Heráclito, Nietzsche e Hume são apresentados como filósofos, com contexto e importância de suas ideias; suas obras não são tratadas como projetos de bancos de dados. Codd, Lamport, Gray, Merkle e outros pesquisadores aparecem junto das contribuições que ajudam a compreender arquitetura, recuperação, provas e consultas. As referências históricas permitem aprofundar a leitura.

Antes dos detalhes de implementação, o vocabulário de cada tema explica termos, siglas e consequências práticas. As definições voltam ao processo fictício para mostrar por que distinguir um evento de um comando, uma raiz de um certificado e uma posição no log de um horário muda a resposta produzida pelo sistema. O objetivo é aprender o conceito, reconhecer sua origem quando pertinente e compreender seu limite.

## O percurso que vamos construir

Começamos com a diferença entre estado atual e acontecimentos preservados. A partir dessa necessidade, examinamos registros, posições no log, relógios híbridos, causalidade, recuperação e integridade. Em seguida, estudamos consultas históricas, projeções, recuperação híbrida, processamento analítico e execução de expressões. A fronteira de ingestão mostra por que uma fonte externa precisa de validação, limites e tratamento de erros antes de integrar uma história canônica.

O laboratório Agent-Atack-Heraclitus 2.0 permite discutir testes adversariais com propostas de agentes e conclusões produzidas por oráculos independentes. A governança de ferramentas e o Sentinel ampliam o estudo para decisões e respostas operacionais. O caso de auditoria pública é uma simulação com dados sintéticos, usado para reunir essas responsabilidades em uma arquitetura. O encerramento propõe critérios de qualificação e um laboratório local reproduzível.

O exemplo recorrente é o processo fictício `P-2026-001`. Ele passa por protocolo, retificação de beneficiário, aprovação e recomendação de um agente. Cada passagem acrescenta uma pergunta nova à história. O caso não representa um sistema oficial, implantação em órgão público ou procedimento jurídico real. Seu tamanho reduzido permite acompanhar o efeito de cada decisão sem confundir complexidade do domínio com propriedades do armazenamento.

## Para quem escrevemos

O público principal são desenvolvedores e arquitetos com experiência em aplicações, transações e estruturas de dados. Conhecimento básico de sistemas distribuídos ajuda, mas os conceitos necessários são apresentados a partir de problemas concretos. Profissionais de segurança e auditoria podem acompanhar os mesmos cenários para formular perguntas sobre autorização, preservação e verificação, mesmo sem utilizar todos os trechos de código.

Os exemplos em Rust identificam componentes do projeto ou modelos didáticos. Expressões que servem apenas para explicar uma ideia são apresentadas como pseudocódigo, não como chamadas disponíveis em uma biblioteca. A leitura do livro não pressupõe que uma especificação seja implementação, nem que um teste pequeno comprove toda a plataforma. Cada capítulo procura delimitar o alcance do mecanismo estudado.

Quem deseja experimentar antes de compilar o produto pode começar pelo capítulo _Reconstrua uma história e verifique uma prova no laboratório_. Seu programa usa Python e a biblioteca padrão, sem rede ou credenciais. Ele mostra reconstrução, repetição de entrega e provas de inclusão. O exemplo tem um formato próprio e não pode ser usado como verificador de segmentos HRKL. Essa distinção permite aprender o princípio e depois comparar seus detalhes com o código real.

## Como ler exemplos, código e propostas

Esta revisão consultou os snapshots locais dos repositórios em 1 out. 2026. Para o HeraclitusDB, a referência de código é o commit `e354a99c0651438981722600ddb5a0801a5c530d`. Para o laboratório de ataques, é `11ac5b834560351e3416f0caf89f4d258527201b`. Arquivos locais adicionais citados, como componentes do Forge e do NietzscheDB, são identificados no texto. A existência de um arquivo local não demonstra que seu conteúdo tenha sido publicado no mesmo estado.

O livro distingue três situações. Uma implementação pode ser localizada no código consultado. Uma especificação descreve um contrato ou objetivo que precisa ser confrontado com código e configuração. Um exemplo didático reduz o problema para explicar um comportamento. Essa distinção vale especialmente para integrações de segurança, carimbo do tempo, processamento analítico e qualificação de produção. A documentação de status do projeto ajuda a localizar lacunas, mas também precisa ser lida conforme sua data.

Alguns termos reaparecem no percurso. _Append-only_ significa registro por acréscimo. _Replay_ é a reaplicação de eventos para reconstruir uma visão. _Snapshot_ é um instantâneo de estado, enquanto _checkpoint_ indica um marco de progresso conservado. _Watermark_ identifica a posição até a qual uma estrutura foi atualizada. _Fixture_ designa um ambiente de teste preparado para repetição. _Payload_ é a carga útil de uma mensagem. _Tenant_ representa um domínio de isolamento, e _provider_ é o provedor de um modelo ou serviço. A expressão _fail-closed_ descreve a recusa de uma operação quando uma condição necessária não pode ser confirmada. As definições e seus limites serão retomados nos problemas em que cada termo é necessário.

Os dois repositórios centrais são https://github.com/JoseRFJuniorLLMs/HeraclitusDB e https://github.com/JoseRFJuniorLLMs/Agent-Atack-Heraclitus-2.0. Os capítulos apontam arquivos de referência para facilitar a investigação. Os links não substituem o contexto das versões: uma página na branch principal pode mudar depois da leitura. Para reproduzir uma observação, conserve a revisão, a configuração e o contrato utilizados.

## Uma evidência precisa de uma pergunta bem formulada

Um hash pode relacionar bytes a um compromisso conhecido. Uma assinatura pode ligar esse compromisso a uma chave cuja confiança foi estabelecida. Um carimbo pode acrescentar uma afirmação de tempo sob um protocolo específico. Essas propriedades não comprovam automaticamente que o documento original descreve a realidade, que uma decisão foi correta ou que um procedimento satisfaz todos os requisitos institucionais.

O próprio HeraclitusDB apresenta-se como projeto independente, sem endosso ou certificação governamental automática. Este livro mantém essa distinção. Os capítulos sobre auditoria e soberania explicam requisitos e mecanismos técnicos, sem transformar uma arquitetura proposta em implantação oficial. O aprendizado mais útil é saber formular o que deve ser verificado, reconhecer qual componente responde pela propriedade e perceber quando uma evidência ainda falta.

Ao final de cada capítulo, os exercícios retomam essa disciplina. Antes de consultar a resposta comentada, tente prever uma transição, encontrar uma fronteira de falha ou explicar um contraexemplo. Uma pessoa que consegue mostrar onde uma garantia termina está mais preparada para construir e revisar sistemas do que alguém que apenas repete o nome da tecnologia.
