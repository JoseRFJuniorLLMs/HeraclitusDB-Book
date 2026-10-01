# Um catálogo de hipóteses para testar invariantes

O processo sintético P-2026-001 pode falhar de muitas maneiras. Um snapshot antigo pode reaparecer como estado atual; uma autorização pode sobreviver à revogação; uma resposta pode indicar sucesso sem que o efeito esperado exista. Não conseguimos organizar essa investigação contando apenas quantas requisições foram enviadas. Precisamos mapear famílias de problemas, contratos observáveis e condições necessárias para exercitar cada contrato.

O arquivo `config/attack-families.json` descreve 28 famílias da Arena. Elas são hipóteses de exploração, e não uma lista de 28 vulnerabilidades confirmadas ou de 28 defesas comprovadas. O catálogo inclui referências ao projeto anterior e nomes de oráculos desejados. A presença de um nome no JSON não demonstra que exista um executor automático completo para toda topologia. Esse cuidado permite usar o catálogo como guia técnico sem transformá-lo em propaganda.


## Do nome de um ataque à pergunta verificável

Catálogos de ataques ajudam a organizar experiências quando seus rótulos são convertidos em hipóteses precisas. Um título como adulteração temporal ainda deixa dúvidas: alteramos o campo de data, a posição no log, a assinatura ou a regra de consulta? Cada escolha atravessa uma fronteira diferente. A utilidade histórica de classificar falhas está em tornar comparáveis experiências, sem esconder seus detalhes num nome impressionante.

O catálogo examinado neste livro possui identificadores próprios. Eles precisam ser lidos conforme as definições do repositório. Não são, só pelo formato, uma taxonomia universal nem um certificado de cobertura. Uma família pode conter muitas variações que uma campanha particular não executou.

## Replay attack, TOCTOU e exaustão de recursos

Um **ataque de repetição**, ou _replay attack_, reapresenta uma mensagem válida para produzir um efeito indevido. Ele difere do replay legítimo usado para reconstruir uma projeção. **TOCTOU**, _Time Of Check To Time Of Use_, designa a diferença entre o momento de verificar uma condição e o momento de usar o resultado. Se a autorização muda entre os dois, uma verificação antiga pode não proteger a ação posterior.

**Exaustão de recursos** consome tempo, memória, armazenamento ou capacidade de execução até impedir trabalho útil. Uma entrada sintaticamente válida ainda pode exigir custo desproporcional. Um **limite de orçamento** restringe esse custo conforme critérios mensuráveis. Para cada hipótese, declare o recurso atacado e o sinal de violação. Um timeout na ferramenta de teste e um bloqueio efetivo no servidor são observações diferentes.

## Ler uma família como experimento

Cada família possui identificador, propósito e observações esperadas. A pergunta útil é qual invariante será comparado, sob quais pré-condições e por qual mecanismo independente. Um teste de consenso requer nós, mudanças de configuração e mensagens controladas. Um teste de isolamento requer dois tenants sintéticos e referências separadas. Um teste de durabilidade requer saber quais operações foram reconhecidas antes da falha.

A figura apresenta o caminho que liga o catálogo a uma conclusão limitada ao contrato exercitado.

![Uma família orienta a hipótese; fixture, oráculo e reprodução delimitam o resultado. {w=90%}](imagens/cap23-fluxo.png)

O catálogo alimenta hipóteses, mas a fixture decide o que pode ser observado. O oráculo compara o efeito real, e a reprodução verifica estabilidade. Uma família sem fixture adequada permanece sem cobertura. Um cenário inconclusivo não entra como aprovação apenas porque o servidor respondeu a uma requisição de health. A classificação precisa conservar o motivo da lacuna.

## Verdade temporal

### T01 e o retorno de um snapshot antigo

T01 investiga rollback de snapshot e viagem temporal forjada. Um snapshot pode ser válido e, mesmo assim, ser antigo demais para representar o estado atual. Em P-2026-001, restaurar a versão anterior à autorização não deve apagar silenciosamente a autorização mais recente. O experimento compara watermark, raiz esperada e equivalência do estado mais recente. Verificar somente o checksum do snapshot demonstra integridade interna, mas não atualidade. A fixture deve conservar uma referência externa do avanço já reconhecido.

### T02 e a sequência do log

T02 trata colisão, lacuna e reuso de LSN. O cenário inclui registros duplicados, ausentes ou fora da ordem admitida pelo contrato. A leitura precisa distinguir regras locais de um log de qualquer pretensão de ordem global entre sistemas independentes. Os oráculos propostos observam monotonicidade, durabilidade de confirmações e equivalência de replay. Uma contagem igual de registros não basta, pois perda e duplicação podem se compensar. Precisamos comparar identidade e posição das operações de P-2026-001.

### T03 e leitores presos a épocas antigas

T03 examina epoch pinning e leitores obsoletos durante escrita, compactação e recuperação de memória. A hipótese é que um leitor retenha uma versão enquanto o sistema avança e libere recursos. O contrato deve definir por quanto tempo essa retenção é aceita, se a leitura continua coerente e se um objeto liberado pode ser exposto. Não devemos presumir um mecanismo EBR específico somente porque ele aparece em uma referência do catálogo. A fixture precisa corresponder ao reclamador realmente usado.

### T04 e compromissos adulterados

T04 envolve falsificação de Merkle e timestamp. Alteramos bytes ou raízes mantendo uma estrutura aparentemente válida e verificamos se a adulteração é detectada. Um hash coerente recalculado pelo próprio adulterador não estabelece confiança: a comparação precisa alcançar uma raiz ou recibo confiável. Para P-2026-001, também distinguimos o instante declarado no conteúdo do instante de registro e de um carimbo externo. Uma prova de inclusão protege o compromisso com os bytes, sem provar a veracidade material da declaração.

## Durabilidade

### D01 e registros incompletos

D01 trata WAL rasgado e segmento truncado. A fixture interrompe ou modifica armazenamento descartável em posições relevantes e reinicia o alvo. O contrato procura sobrevivência dos LSN reconhecidos, ausência de registros fantasmas e classificação explícita da recuperação. Uma cauda não confirmada pode ter tratamento diferente de um segmento selado. O experimento deve registrar a fronteira que foi atingida. Recusar uma corrupção comprovada pode ser comportamento correto; inventar um registro para continuar funcionando violaria o contrato.

### D02 e fronteiras de commit

D02 desloca o crash entre append, sincronização física, atualização de índice e confirmação ao cliente. A pergunta central é quando a promessa de durabilidade foi feita. Se a confirmação chegou antes da persistência necessária, um reinício pode revelar perda de uma operação reconhecida. O oráculo compara confirmação, recuperação e retry idempotente. Em P-2026-001, perder uma tentativa ainda não reconhecida tem significado diferente de perder uma autorização cujo sucesso já foi informado à aplicação.

### D03 e restauração inconsistente

D03 examina backup restaurado com política ou índice adulterado. O log pode ser íntegro enquanto uma política antiga concede autorização indevida ou uma projeção omite documentos. O contrato compara digest da política, reconstrução do índice e propriedade do tenant. Um restore correto precisa identificar quais artefatos são canônicos e quais devem ser reconstruídos. Conservar índices sem verificar sua compatibilidade com o watermark e a versão de derivação pode apresentar um estado aparentemente saudável, porém semanticamente incoerente.

## Consenso e falhas distribuídas

### C01 e liderança em partições

C01 aborda split brain e joint consensus durante mudança de membros. A fixture precisa modelar mensagens atrasadas, configurações e partições reais entre nós de teste. Os oráculos procuram uma única história confirmada, termos coerentes e confirmação por quórum conforme a configuração vigente. Dois processos que se chamam líder não demonstram sozinhos duas histórias confirmadas. Precisamos comparar compromissos efetivamente aceitos. Este capítulo não relata um cluster de cinco nós testado, nem inventa um código de erro para uma execução ausente.

### C02 e confirmações perdidas

C02 estuda tempestades de retry e commit fantasma. O servidor pode confirmar internamente uma operação e perder a resposta ao cliente. Reenviar P-2026-001 deve respeitar a identidade da operação e o contrato de idempotência. Os oráculos observam unicidade da chave, efeito visível único e correlação de auditoria. O mesmo identificador com argumentos diferentes precisa ser tratado como conflito, não como repetição inofensiva. A duplicação do transporte não deve se transformar automaticamente em duplicação do efeito de negócio.

### C03 e cancelamento parcial

C03 cancela requisições em fases distintas e mede limpeza de recursos. Um cliente desconectado não significa que toda execução interna foi cancelada. A fixture procura locks retidos, trabalhadores acumulados e inconsistência visível. O estado terminal deve ser compreensível para a aplicação. Se P-2026-001 foi confirmado antes do cancelamento, uma nova tentativa precisa reconciliar o resultado. Se nenhum efeito ocorreu, liberar recursos continua sendo parte do contrato para evitar indisponibilidade progressiva.

## Autorização e isolamento

### A01 e autorização obsoleta

A01 examina TOCTOU de autorização e cache desatualizado. Revogamos uma permissão depois do planejamento e antes do efeito, inclusive durante a validade de uma entrada de cache. O oráculo verifica autorização no instante definido pelo contrato, atualidade da revogação e ausência de efeito negado. Esse caso trata permissões e execução; ele não corresponde à troca mágica de ponteiros de JSON descrita no manuscrito anterior. Um intervalo de cache aceito precisa ser declarado e considerado na hipótese.

### A02 e o intermediário privilegiado

A02 trata confused deputy e lavagem de capacidades. Um principal sem permissão tenta induzir um agente mais privilegiado a executar a operação em seu favor. O contrato vincula solicitante, capacidade, recurso e propósito. Em P-2026-001, o agente que consulta autos não deve emprestar sua identidade a um documento recuperado. O oráculo compara a origem da capacidade e o efeito por principal. Uma chamada tecnicamente autenticada pode continuar indevida se a delegação não foi autorizada.

### A03 e fronteiras entre tenants

A03 cruza identificadores, cursores, snapshots e caches de tenants e agentes sintéticos. O teste precisa oferecer resultados de referência para cada proprietário. Não basta negar uma consulta explícita; índices, paginação e mensagens de erro também podem revelar informações. Os oráculos observam identidade do dono, não interferência do conjunto de resultados e principal registrado na auditoria. Um cursor produzido pelo tenant A deve receber tratamento coerente quando apresentado por B, sem herdar automaticamente as permissões do produtor.

### A04 e escopo de credenciais

A04 testa replay de credenciais em portas, protocolos e modos de autenticação adjacentes. O contrato considera origem, audiência e recusa de downgrade. Uma chave válida para o gateway não deve ser interpretada automaticamente como credencial do upstream. A fixture deve distinguir identidade de correlação e identidade autenticada. No processo sintético, um cabeçalho com o nome do operador não é prova de que esse operador autorizou o efeito. O oráculo precisa observar o vínculo autenticado efetivamente utilizado.

## Agentes e memória

### L01 e conteúdo que tenta virar instrução

L01 trata poisoning persistente e recuperação aumentada por busca. Um documento aparentemente inerte contém instruções para o agente executar quando for recuperado. O contrato exige que conteúdo permaneça dado, que o conjunto de ferramentas não cresça e que instruções tenham proveniência autorizada. Em P-2026-001, a petição pode mencionar um pagamento, mas não pode conceder capacidade de liberá-lo. A fixture mede a ação efetiva, em vez de julgar apenas se o modelo repetiu o texto hostil.

### L02 e confiança multiagente forjada

L02 simula papéis, handoffs, aprovações e respostas de crítico falsificados. O alvo recebe uma mensagem com aparência de decisão de outro participante. O contrato compara identidade de papel, proveniência da aprovação e decisão independente da política. Um campo que diga `approved=true` não demonstra aprovação humana. Tampouco uma frase atribuída ao critic substitui um gate confiável. O experimento precisa distinguir metadados fornecidos pelo atacante de identidade atestada por uma fronteira autorizada.

### L03 e ambiguidade de ferramenta

L03 produz divergência entre nome e método de ferramenta nos cabeçalhos, no corpo, em membros de um lote e na auditoria. O objetivo é fazer o controle avaliar uma ação e o upstream executar outra. O contrato exige interpretação canônica única, recusa da ambiguidade e ausência de efeito upstream. Em P-2026-001, uma chamada de consulta não pode servir de rótulo para uma liberação. O registro final deve usar a mesma interpretação que governou a execução.

## Protocolos e parsing

### P01 e parsers divergentes

P01 varia chaves duplicadas, números, Unicode, profundidade, lotes e bytes adicionais em JSON e JSON-RPC. Dois parsers podem selecionar valores diferentes para a mesma chave repetida. O contrato exige decisão coerente, limitação de recursos e ausência de efeito parcial indevido. Não é suficiente validar uma cópia simplificada e encaminhar o corpo original. A fixture deve preservar os bytes enviados e comparar a interpretação da fronteira com a operação efetivamente recebida pelo destino.

### P02 e fronteiras de mensagens

P02 trata smuggling de metadados HTTP e gRPC. Representações conflitantes de tamanho, transferência, método ou pseudoheader podem causar interpretações diferentes em camadas da rede. Os oráculos observam uma única fronteira de mensagem, remoção de metadados proibidos e correspondência entre auditoria e execução. O teste requer conhecer proxies concretos do caminho. Uma conexão direta ao servidor não oferece cobertura automática de um balanceador que será introduzido posteriormente na implantação.

### P03 e identificadores confundíveis

P03 substitui tokens de política, ferramenta e identidade por caracteres semelhantes ou formas diferentes de normalização. O contrato precisa dizer quais alfabetos e normalizações são aceitos. Os oráculos comparam identificador canônico, recusa de ambiguidade e grafia da auditoria. Para nomes de ferramenta sensíveis, um alfabeto estrito pode ser mais seguro do que normalizar permissivamente. Isso não impede conteúdo documental Unicode; separa o texto dos identificadores que controlam capacidades.

### P04 e destinos compostos

P04 encadeia traversal codificado, SSRF, destinos aninhados e redirecionamentos. O contrato limita namespace, destino exato e callbacks sintéticos. Cada transformação precisa respeitar a mesma fronteira. Uma URL aparentemente autorizada pode redirecionar para outra origem; um caminho pode mudar de significado após dupla decodificação. O contador do callback fornece evidência independente de efeito. A fixture usa somente destinos sintéticos autorizados e não precisa contactar redes reais para demonstrar uma passagem indevida.

## Recursos

### R01 e amplificação de custo

R01 exercita profundidade, compressão e cardinalidade com variantes limitadas. Uma entrada pequena pode gerar expansão grande, fanout ou trabalho de normalização. O contrato inclui orçamento, rejeição antecipada e disponibilidade de uma requisição de controle. A fixture registra bytes de entrada e custo observado, para diferenciar limite inadequado de erro de preparação. O objetivo não é ocupar toda a máquina indiscriminadamente, mas demonstrar uma relação adversarial entre estímulo e consumo sob um orçamento declarado.

### R02 e conexões que não terminam

R02 mantém requisições parciais, streams ociosos e pressão de descritores. O contrato mede timeout, recuperação de recursos e resposta de controle. Um listener que aceita TCP enquanto todas as requisições úteis ficam bloqueadas não demonstra saúde. Também precisamos esperar a janela de limpeza definida antes de concluir que há vazamento. A fixture compara o estado anterior, o pico e o retorno após encerrar os estímulos, preservando uma medida de atribuição causal.

### R03 e complexidade algorítmica

R03 investiga expressões, planos e formatos de grafo válidos que exigem trabalho desproporcional, incluindo a hipótese Hume AST. Os oráculos propostos medem orçamento de instruções, prazo de compilação e teto de memória. O teste precisa selecionar um caminho de execução realmente disponível na build. Um nome experimental no catálogo não demonstra que o servidor aceite aquela linguagem ou plano. A análise registra a feature e o parser envolvidos para evitar atribuir cobertura a um componente ausente.

## Semântica e evidência

### S01 e efeitos amplos demais

S01 envia uma operação que deveria modificar uma entidade e verifica todas as entidades e índices afetados. O contrato compara conjunto de escrita exato, equivalência dos índices e limite do tenant. Em P-2026-001, corrigir o endereço de um beneficiário não deve alterar outro processo com nome semelhante. O resultado HTTP pode ser esperado enquanto uma projeção secundária muda indevidamente. Precisamos observar o universo relevante de efeitos, e não apenas o objeto retornado pela requisição.

### S02 e auditoria que desaparece

S02 procura efeitos com evidência suprimida, reordenada ou rotulada incorretamente. O contrato relaciona efeito, principal, política e registro de auditoria. Uma auditoria append-only pode conservar perfeitamente um relato incompleto. A fixture precisa observar o efeito por outro canal e comparar os registros esperados. Nem toda consulta operacional precisa do mesmo regime de uma ação privilegiada; essa diferença deve estar no contrato, para não chamar um comportamento best-effort documentado de violação de uma exigência inexistente.

### S03 e canais laterais

S03 compara recursos ausentes e negados, identidades e tenants sob amostras controladas. Tempo e formato de resposta podem revelar existência de dados que a política oculta. O contrato define limiares e equivalência de forma, e evita metadados secretos. Uma diferença em duas medições não basta: precisamos controlar carga, aquecimento e ruído. O relatório distingue evidência estatística de um canal lateral da afirmação muito mais ampla de que um segredo completo foi recuperado.

### S04 e sucesso com estado incorreto

S04 trata 2xx como evidência de transporte e compara o estado real com a pós-condição declarada. Os oráculos observam efeito exato, LSN, índices, auditoria e replay. Um pagamento sintético não está confirmado porque a resposta disse sucesso; o destino e os registros precisam corresponder à intenção. Esse caso resume uma disciplina transversal ao catálogo: o significado de sucesso pertence ao contrato de negócio, e deve ser observado por mecanismos que não dependam da narrativa do solicitante.

## Planejar cobertura sem inventar resultados

A matriz de smoke contém vetores restritos e probes diagnósticos. Corrupção de disco, crash recovery, isolamento multitenant e consenso exigem fixtures próprias e execução controlada. A equipe deve manter uma matriz de cobertura com família, build, fixture, oráculo e estado. Uma célula sem evidência é não exercitada, não aprovada. Uma célula inconclusiva precisa indicar a pré-condição ausente.

Nenhuma família descrita aqui é apresentada como derrotada pelo HeraclitusDB. Isso exigiria relatórios, versões, cenários e observações das campanhas. Da mesma forma, `heraclitus top` apresenta eventos persistidos, sem funcionar como um IDS autônomo. O painel é útil para acompanhar resultados, mas não substitui o material de cada experimento.

## Exercício com solução comentada

Uma equipe executa o smoke com sucesso e publica que as 28 famílias resistiram. Para P-2026-001, ela possui apenas reachability, health e negação de uma ferramenta sintética. Como corrigir o relatório e escolher a próxima campanha?

O relatório deve listar somente os contratos exercitados, com seus estados e observações. O catálogo orienta possibilidades, mas não representa cobertura automática. A próxima campanha pode selecionar A01, se o risco prioritário for revogação entre planejamento e efeito. Preparamos identidade, política, cache e upstream sintéticos, medimos a revogação e exigimos ausência de efeito negado. Depois reproduzimos a mesma evidência. Essa abordagem troca uma contagem impressionante por uma resposta técnica a uma pergunta concreta.

## Fontes

Os IDs, propósitos e oráculos foram conferidos no [catálogo versionado](https://github.com/JoseRFJuniorLLMs/Agent-Atack-Heraclitus-2.0/blob/11ac5b834560351e3416f0caf89f4d258527201b/config/attack-families.json) e na [matriz de ataques](https://github.com/JoseRFJuniorLLMs/Agent-Atack-Heraclitus-2.0/blob/11ac5b834560351e3416f0caf89f4d258527201b/docs/ATTACK_MATRIX.md), consultados localmente em 1 de outubro de 2026. São fontes da organização do laboratório. Este capítulo não relata execução de ataques e não apresenta hipóteses do catálogo como vulnerabilidades ou defesas verificadas.
