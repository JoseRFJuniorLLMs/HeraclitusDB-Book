# Um catálogo de hipóteses para testar invariantes

> “Nunca cometa o erro de achar que pode projetar algo melhor do que aquilo que se obtém com tentativa e erro implacável e massivamente paralelo, com um ciclo de retroalimentação.”
>
> — Linus Torvalds, mensagem à lista linux-kernel, 2001

> “Os erros estão todos lá no tabuleiro, esperando para serem cometidos.”
>
> — Savielly Tartakower

Fred motinha imprimiu o catálogo de ataques e espalhou as folhas pela mesa do laboratório fictício. Parecia organizar uma viagem com vinte e oito destinos e orçamento para uma passagem. Esmyke perguntou por onde começariam. No processo P-2026-001, um snapshot antigo poderia voltar como atual; uma autorização poderia sobreviver à revogação; uma resposta poderia dizer sucesso sem o efeito esperado. Contar requisições não organiza essas dúvidas. A equipe precisava ligar famílias de problemas a contratos observáveis e às condições necessárias para testá-los.

O arquivo `config/attack-families.json` descreve 28 famílias da Arena. São hipóteses de exploração. Cada família pode orientar muitos experimentos, e a presença de referências ao projeto anterior ou nomes de oráculos desejados não comprova executor automático completo para toda topologia. — Vinte e oito perguntas, então — disse Kleber Giordani. Fred motinha recolheu o título “28 defesas comprovadas” antes de projetá-lo. O catálogo teria trabalho bastante como guia técnico.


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

T03 examina **epoch pinning**, retenção de uma época de leitura, enquanto escrita, compactação e liberação de memória avançam. Imagine Gotardo conferindo uma versão e alguém desmontando a estante de onde ela lê. O contrato define por quanto tempo a retenção é aceita, se a leitura permanece coerente e se pode expor objeto liberado. A fixture deve corresponder ao reclamador de memória realmente usado. A referência a EBR, recuperação de memória baseada em épocas, no catálogo não comprova uma implementação específica no alvo.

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

O repositório principal acrescentou, ao lado do laboratório de agentes, um `labs/Deep-RedTeam-Heraclitus` para as superfícies profundas que este catálogo nomeia: isolamento entre tenants, injeção de falhas administrativas, isolamento de recursos de consulta, substituição e rollback de segmentos HRKL e pares Raft hostis. O README desse laboratório diz que os dois compõem a campanha Q3 da qualificação e que nenhum substitui o outro. E a qualificação governamental exige, para o gate de red team, uma equipe diferente da que implementou. Velho Satanico resumiu a regra como quem lembra uma lei antiga do condomínio: quem pinta a parede não vistoria a pintura.

## Exercício com solução comentada

Fred motinha termina o smoke e reaparece com “As 28 famílias resistiram”. Para P-2026-001, a pasta só contém **reachability**, evidência de alcance do serviço, health e negação de ferramenta sintética. Kleber Giordani põe o catálogo ao lado dos resultados. Seu exercício é corrigir a frase e escolher a próxima campanha. Qual contrato já tem observação? Que pergunta de risco ainda merece fixture própria?

O relatório lista os contratos exercitados, estados e observações. Catálogo não cria cobertura automática. Se o risco prioritário é revogação entre planejamento e efeito, podemos escolher A01: preparar identidade, política, cache e destino sintéticos, medir a revogação, exigir ausência de efeito negado e reproduzir a mesma evidência. Fred motinha troca a contagem vistosa por uma pergunta investigável. A planilha ficou menos triunfal e muito mais útil para decidir o trabalho da semana.

> **Lance de Kleber.** A *Encyclopaedia of Chess Openings* classifica as aberturas em códigos de A00 a E99. Saber que uma partida é B90, uma Siciliana Najdorf, ajuda a encontrar livros, partidas de referência e armadilhas conhecidas; não joga um único lance por você. O catálogo de hipóteses funciona do mesmo modo: dá nome à família do problema e indica onde procurar, mas cada família ainda precisa virar experimento, com oráculo e condições. Fred motinha, diante das vinte e oito famílias espalhadas na mesa, quis saber se precisava decorar todas. Kleber respondeu que nem os grandes mestres decoram os quinhentos códigos. Escolhem as aberturas que vão jogar e estudam até o fim.

## Fontes

Os IDs, propósitos e oráculos foram conferidos no [catálogo versionado](https://github.com/JoseRFJuniorLLMs/Agent-Atack-Heraclitus-2.0/blob/11ac5b834560351e3416f0caf89f4d258527201b/config/attack-families.json) e na [matriz de ataques](https://github.com/JoseRFJuniorLLMs/Agent-Atack-Heraclitus-2.0/blob/11ac5b834560351e3416f0caf89f4d258527201b/docs/ATTACK_MATRIX.md), consultados localmente em 1 de outubro de 2026. São fontes da organização do laboratório. Este capítulo não relata execução de ataques e não apresenta hipóteses do catálogo como vulnerabilidades ou defesas verificadas.
