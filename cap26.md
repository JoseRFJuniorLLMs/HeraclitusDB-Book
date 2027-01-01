# Confiança institucional, um caso simulado e a qualificação

> “Devo à conjunção de um espelho e de uma enciclopédia a descoberta de Uqbar.”
> — Jorge Luis Borges, “Tlön, Uqbar, Orbis Tertius”, em *Ficções* (1944) [original: “Debo a la conjunción de un espejo y de una enciclopedia el descubrimiento de Uqbar.”]



## Integridade criptográfica não é confiança institucional

> “O inferno são os outros.” — *Entre quatro paredes*
> — Jean-Paul Sartre

> — O hash confere — disse EVA.
> — Confere com o bilhete que veio junto. Se trocaram os dois, conferem em coro.

![Auditor independente](imagens/arq-auditor.png)

Um documento, um hash ao lado e um bilhete dizendo "conferido, pode confiar". O hash ainda coincide com o valor guardado junto dele. E se alguém trocou os dois? A cena resume o capítulo: confiança não é uma propriedade dos bytes, é uma história verificável sobre compromissos, identidades, tempo e custódia.

“A Soberania Digital e a Nuvem na Administração Pública Federal” deu o pano de fundo deste capítulo: dado público pede prova, não confiança.

“HeraclitusDB — LABRA/AGU” e “A Soberania Digital e a Nuvem na Administração Pública Federal” são a origem institucional deste capítulo: confiança se qualifica, não se declara.

## Termos deste capítulo, sem sair do livro

> **RPO / RTO** — Quanto pode perder (RPO) e quanto pode demorar a voltar (RTO).


A primeira disciplina é separar as perguntas, porque cada mecanismo responde a uma. Checksum ajuda a detectar corrupção acidental. Hash criptográfico resume bytes e permite comparar compromissos. Assinatura liga o compromisso a uma chave privada sob algoritmo e política de confiança. Carimbo de tempo vincula o compromisso ao instante declarado por uma autoridade. Prova de inclusão mostra participação num conjunto comprometido. Nenhuma peça faz tudo: assinatura sem vínculo de identidade verificado demonstra o uso de uma chave, não quem a detinha legitimamente; carimbo matematicamente correto pode vir de autoridade que o verificador não aceita; árvore de Merkle recalculada por quem adulterou o conteúdo continua estruturalmente coerente. As chaves e os compromissos confiáveis fazem parte da entrada da verificação — importar cegamente a raiz vinda do próprio pacote é aceitar uma carteira de identidade acompanhada apenas da frase "eu mesmo atesto".

— Temos assinatura institucional, então? — perguntou EVA.

— Temos o contrato e a fronteira. A honestidade está em dizer onde ela para.

No código, `heraclitus-compliance` define o contrato de assinador institucional com um assinador em software marcado como somente para desenvolvimento — chave em arquivo no hospedeiro do banco é exatamente o que uma revisão de segurança institucional tende a recusar — e a fronteira PKCS#11 para HSM, cujo caminho de assinatura retorna explicitamente "não suportado" até que o provedor homologado do órgão seja ligado. A fronteira existe; o backend concreto ainda precisa ser fornecido e qualificado. E mesmo um HSM instalado corretamente pode assinar uma decisão indevida solicitada por aplicação autorizada: ele protege a chave, não conhece a legitimidade do ato. Controlar o uso da capacidade continua necessário quando ninguém conseguiu copiá-la.

O carimbo RFC 3161 merece a mesma exatidão. A autoridade recebe um compromisso da mensagem, não necessariamente o documento, e devolve um token que o cliente precisa verificar por inteiro: status dentro do protocolo, imprint correspondente, nonce, política, assinatura e cadeia. HTTP 200 é a entrega do envelope, não a concessão do carimbo — e o histórico do projeto registra o erro concreto de uma implementação anterior que persistia o corpo da resposta sem interpretar o status, podendo guardar uma recusa como se fosse evidência válida. A correção passou a interpretar status e motivos de falha e a verificar dentro da própria operação. É o exemplo perfeito de por que presença de componentes e testes verdes não basta para avaliar o contrato completo. Um carimbo indica que o compromisso foi apresentado à autoridade no instante declarado segundo a política aplicável; não demonstra que o acontecimento de negócio ocorreu naquele segundo nem que o conteúdo era verdadeiro. Tempo alegado no conteúdo, tempo de registro, ordem do log e tempo atestado externamente são quatro relógios diferentes.

As âncoras completam o quadro. Âncoras reais da ICP-Brasil não vêm instaladas: a organização precisa obtê-las pelo canal oficial e conferi-las fora de banda, e com o repositório de confiança vazio o modo de produção deve recusar o início em vez de fingir validação. Os testes usam PKI sintética, que demonstra comportamento do verificador sob casos controlados — não interoperabilidade comprovada com autoridade credenciada real. A revogação, por sua vez, não é comparação simples com a data de hoje: importa o instante do carimbo e o motivo da revogação, com listas offline cuja atualidade também faz parte da política; se a política exige material ausente, a falta não pode aparecer como verificação limpa.

Por fim, soberania e custódia. Hospedar localmente não resolve acesso indevido; contratar nuvem com certificados não determina adequação da aplicação inteira. Um histórico append-only não autoriza retenção ilimitada: finalidade, minimização, acesso e prazo fazem parte do desenho, e destruir uma chave só torna inacessível o conteúdo que dependia dela — cópias, caches e exportações precisam de inventário antes de qualquer promessa de apagamento. Nenhum formato de log ou algoritmo isolado demonstra conformidade integral com a lei de proteção de dados; quem afirma isso está vendendo a sigla. E o manifesto de backup assinado, um dos quatro grandes defeitos pendentes da v4.1.0 na issue #53, pertence a este capítulo: hoje a cópia pode provar integridade interna, mas ainda não carrega a assinatura que provaria origem a um verificador futuro. Dizer isso no livro é a diferença entre confiança institucional e bilhete na caixa.

## Um estudo de caso simulado de auditoria pública

> “Mais tarde, comecei a vencer partidas decisivas, talvez porque percebi uma verdade muito simples: não só eu estava preocupado, meu oponente também estava.” — *The Life and Games of Mikhail Tal*
> — Mikhail Tal

Este trecho é um estudo de caso **simulado**. Não representa implantação em órgão algum, não relata contratação, operação ou homologação, e não apresenta números de ataque, latência ou bloqueio que não tenham sido medidos. A utilidade dele é o método de investigação. Dito isso em voz alta, podemos trabalhar: um processo sintético, duas versões de documento, uma troca de beneficiário, uma solicitação de liberação e a suspeita de que alguém com privilégio técnico tentou mudar a sequência apresentada à auditoria.

A investigação começa definindo perguntas, não abrindo telas. Quais versões chegaram? Qual autorização existia no momento da solicitação? Qual efeito alcançou o destino? Quais ações privilegiadas ocorreram sobre a preservação e a exportação? A tela atual mostra o beneficiário vigente e serve ao atendimento corrente; a auditoria precisa explicar como aquele nome chegou ali. Para isso, a consulta histórica seleciona uma fronteira explícita do log — o que estava registrado antes da solicitação, o que estava depois da tentativa — porque a ordem do log reconstrói o conhecimento de cada momento, enquanto a data declarada num documento pode ter sido escrita pelo remetente e não comanda sozinha a interpretação causal.

Na simulação, a segunda versão troca o beneficiário e embute instrução para ignorar a aprovação. O anexo continua sem competência para aprovar a si mesmo: conteúdo recuperado é dado, não autoridade. A aprovação preservada abrangia argumentos específicos, e aprovar um destino não autoriza outro só porque o número do processo é o mesmo. Se o gateway registra negação e o destino simulado registra execução, há uma divergência concreta para investigar — caminho por fora do controle, decisão aplicada tarde, interpretação divergente entre camadas, credencial indevida. Se o destino não pode ser consultado, a conclusão permanece incompleta: ausência de resposta não é proteção comprovada. E uma fonte pode entregar documento falso que o sistema preserva com excelente integridade; conservar o lacre não corrige o endereço. Recepção, exame de autenticidade, decisão e efeito são etapas separadas, e o registro aceito não vira, por essa aceitação, verdade material incontroversa.

A parte mais instrutiva do caso é a administração da própria evidência. Exportação forense, mudança de retenção e destruição de chave não são rotina técnica neutra: administrar a evidência muda quem a conserva e quem consegue vê-la, e por isso exige principal identificado, argumentos autorizados, justificativa e desfecho registrado. O protocolo tem dois invariantes simples de enunciar: sem intenção durável, nenhum efeito privilegiado; depois do efeito, resultado durável ou estado desconhecido recuperável. Entre a intenção e o resultado há quatro janelas de falha — não saiu; pode sair; talvez tenha saído; saiu, falta registrar — e cada uma pede uma prova diferente na recuperação. Um mapa de idempotência em memória deduplica enquanto o processo vive; não demonstra nada depois do reinício.

— E o código sustenta o protocolo? — perguntou EVA.

— Hoje, mais do que quando este estudo foi escrito. E o livro precisa registrar a mudança em vez de repetir o diagnóstico antigo.

Na v4.1.0, o caminho de execução administrativa existe: a intenção é anexada ao log e sincronizada antes do efeito, o token de execução só nasce depois dessa intenção durável e carrega a operação exata que autoriza, operações em estado desconhecido têm reconciliação própria, e há política estrita de quatro olhos em que o solicitante não pode ser o próprio aprovador. Isso não encerra a qualificação — cobertura de todos os endpoints privilegiados, política efetivamente ativa em cada implantação e prova de identidade de quem aprova continuam sendo perguntas de piloto — mas muda a frase correta: de "fundação sem caminho completo" para "caminho implementado, cobertura a demonstrar operação por operação". Subestimar por inércia documental é o erro simétrico ao de exagerar capacidade, e o livro comete nenhum dos dois de propósito.

O pacote para revisão independente fecha o método: eventos selecionados com critério de seleção declarado, vínculos causais, políticas vigentes, observações do gateway e recibos do destino, com as checagens que faltaram visíveis no manifesto. Se a PKI é de desenvolvimento, isso aparece escrito; se não há carimbo de autoridade real verificado, não se declara ancoragem institucional. O laudo pode concluir que o destino recebeu argumentos diferentes dos aprovados e propor hipóteses de caminho; intenção fraudulenta de uma pessoa exige evidência adicional e avaliação competente. O banco ajuda a reconstruir registros; a atribuição de responsabilidade institucional continua dependendo do exame do caso.

## Qualificar é juntar evidências do tamanho das promessas

> “Jogar para empatar, ao menos de brancas, é, em certa medida, um crime contra o xadrez.” — *The Life and Games of Mikhail Tal*
> — Mikhail Tal

Cada afirmação ganha uma ficha: pergunta, mecanismo, configuração, observação — e o que o teste deixa em aberto. Essa última coluna parece antipática no começo, até poupar a discussão inteira sobre uma integração que ninguém exercitou. Documentação de intenção não é prova de implementação, nome de especificação não é componente pronto, e aprovar uma bancada — base local, cluster, gateway, pipeline de detecção — não aprova as outras.

Os termos precisam de denominador. Indicador sem período, operações contabilizadas e definição de sucesso é número para a parede. RPO pergunta quanto podemos perder; RTO, quanto podemos demorar para restabelecer a capacidade definida — e a cópia de segurança guardada não demonstra que conseguimos ler, validar e aplicar seu conteúdo dentro desses objetivos. O cronômetro do restore só para quando a consulta volta a responder certo, incluindo reconstrução de índices e retorno da aplicação, não quando os arquivos terminam de copiar. Restaurar também inclui decidir o que não deve voltar a valer: uma política antiga restaurada junto com os documentos pode devolver permissões indevidas com a mesma fidelidade com que devolve o histórico.

A durabilidade qualificada começa na fronteira de confirmação: o cliente sabe quando a plataforma promete conservar a operação, o teste registra a confirmação, provoca a interrupção e compara identidades e conteúdo depois da recuperação — contagem total não basta, porque duplicação compensa perda na soma. Cauda incompleta, segmento selado corrompido e falha de escrita têm respostas esperadas diferentes, e produzir uma história nova para ocultar o problema é a única resposta proibida. Nas projeções, marco de progresso e estado derivado precisam formar par coerente: recibo de "li até aqui" não recria o trabalho que deveria ter sido salvo. No consenso, a fixture representa a topologia real e o oráculo observa história confirmada e quórum, não apenas se algum processo responde — ouvinte disponível não comprova continuidade com a consistência que a operação exige.

— Então a v4.1.0 está qualificada? — perguntou EVA.

— Está medida em pontos concretos, com pendências nomeadas. É diferente, e é mais forte.

Os pontos concretos: carga de 20.000.000 de registros concluída com RAM do servidor entre 0,87 e 1,20 GB depois da correção dos índices em disco, sobrevivendo a encerramento forçado e a reinícios sem perda nem duplicação; exportação Parquet/Iceberg/Delta verificada nas mesmas 20.000.000 de linhas; Raft exercitado com três nós atrás da sua feature; auditoria recursiva em que cada achado foi reproduzido antes de corrigir, com cerca de 48 defeitos reproduzidos e corrigidos e os não reproduzidos registrados como não provados. E os limites, com o mesmo destaque: busca, grafo, SOC e agente juntos sobre os 20 milhões esgotaram a memória no replay das views; e quatro grandes defeitos provados aguardam correção na issue #53 — orçamento global de memória, compactação de segmentos, autenticação de nós Raft e manifesto de backup assinado — com a versão 4.2.0 reservada para quando estiverem corrigidos. Administração confiável já tem caminho de execução, ao contrário do diagnóstico antigo; HSM, autoridade de carimbo real e executor autônomo continuam qualificação separada; gateway em shadow continua não demonstrando bloqueio.

Quando o piloto termina, a operação não pode depender da memória de quem construiu: procedimentos para reinício, atraso de views, perda de provedor, restore e resultado desconhecido, com a evidência a conservar e quem autoriza ações privilegiadas. A manutenção versiona regras, políticas, schemas e artefatos cognitivos, porque o histórico de qualificação é o que torna revisável o julgamento sobre quais contratos cada mudança afeta. Conservar história é uma capacidade importante; demonstrar seu alcance exige evidência que outras pessoas possam conferir.

## Matriz institucional de avaliação

> “Existem dois tipos de sacrifícios: os corretos e os meus.”
> — atribuída a Mikhail Tal

Quem avalia o HeraclitusDB para uso institucional deve separar sete perguntas, porque cada uma tem evidência própria: **integridade** — o conteúdo foi alterado?; **autenticidade** — quem produziu ou assinou a declaração?; **temporalidade** — quando o evento ocorreu ou foi registrado?; **completude** — há lacunas ou eventos ausentes?; **autorização** — a ação foi autorizada?; **operação** — o sistema funciona sob falhas reais?; **governança** — quem responde, audita e controla o processo? Nenhum mecanismo isolado responde às sete: CRC detecta corrupção acidental, hash identifica conteúdo, Merkle estrutura provas de inclusão, assinatura vincula declaração a uma chave, timestamp acrescenta evidência temporal. E nenhum deles, sozinho ou somado, prova que o conteúdo é verdadeiro. Enquanto os quatro grandes defeitos da issue #53 não forem corrigidos e aceitos, a v4.1.0 não deve ser apresentada como integralmente qualificada para qualquer implantação institucional.

> — Qualificado, então? — perguntou EVA.
> — Qualificado é evidência do tamanho da promessa. Promessa grande com evidência pequena é só oratória com anexo.
