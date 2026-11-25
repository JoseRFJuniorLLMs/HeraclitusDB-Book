# Índice de leitura

A numeração apresentada corresponde à ordem de composição. Os arquivos `cap00` a `cap30` preservam seus identificadores originais; `cap31` e `cap32` formam a Parte IX, e `cap33` contém o laboratório.

## Abertura do livro

[Informações editoriais](intro/00-isbn.md) · [Dedicatória](intro/01-dedicatoria.md) · [Sobre o autor](intro/02-sobre-o-autor.md) · [Prefácio](intro/03-prefacio.md)

## Capítulos e seções


### Parte I — O assassinato do estado — A queda da ficção mutável

1. [Preserve a história antes de calcular o estado](cap00.md)
    - Heráclito e a pergunta sobre permanência
    - Um vocabulário para acompanhar a história
    - Entenda o que a tela atual deixa de mostrar
    - Transforme mudanças em acontecimentos identificáveis
    - Separe o registro preservado das consultas
    - Defina o que significa confirmar uma escrita
    - Evite transformar preservação em promessa absoluta
    - Analise uma falha antes de escolher uma solução
    - Exercite a diferença entre valor e história
    - Referências e limites da leitura
2. [Compare bancos pelo contrato que precisam cumprir](cap01.md)
    - Codd e a separação entre dados e armazenamento
    - Entenda as palavras usadas na comparação
    - Comece pela transação que não pode ficar pela metade
    - Diferencie MVCC de uma política de retenção histórica
    - Examine documentos flexíveis com regras explícitas
    - Posicione o log canônico entre essas responsabilidades
    - Construa uma comparação que não esconda custos
    - Investigação de uma falha de dupla escrita
    - Exercício de seleção de arquitetura
    - Referências e escopo verificável
3. [Integre memória adaptativa e preservação histórica](cap02.md)
    - Nietzsche e os limites da metáfora de memória
    - Memória adaptativa e representação vetorial
    - Identifique o que pode mudar sem perder o passado
    - Use a geometria como modelo de consulta
    - Construa uma fronteira entre proposta e registro
    - Avalie NietzscheDB sem repetir alegações não demonstradas
    - Planeje evolução de esquemas e representações
    - Caso de falha na atualização da memória do agente
    - Exercício de classificação de informações
    - Referências e fronteira de verificação
4. [Corrija informações sem apagar o que foi registrado](cap03.md)
    - A correção como parte da memória administrativa
    - Retificação, supersessão e proveniência
    - Modele a retificação como um acontecimento próprio
    - Diferencie ocorrência, observação e admissão
    - Preserve a semântica junto aos bytes
    - Evite promessas de irrefutabilidade e autoria automática
    - Trate documentos externos como parte da reconstrução
    - Caso de falha na retificação concorrente
    - Exercício de duas perguntas temporais
    - Referências e limites

### Parte II — O rio como substância — Onde o fluxo encontra o log

5. [Conheça o HRKL v6 sem confundir história e arquivo](cap04.md)
    - Do significado do ato à representação em bytes
    - Serialização, cabeçalho e checksum
    - Acompanhe a escrita do segmento ativo
    - Separe identidade lógica e digest físico
    - Entenda o empacotamento como uma transação de publicação
    - Use estruturas auxiliares sem promovê-las a autoridade
    - Planeje coleta de gerações com invariantes
    - Caso de falha na publicação do arquivo comprimido
    - Exercício sobre duas identidades
    - Referências de implementação
6. [Ordene registros sem inventar causalidade global](cap05.md)
    - Lamport e a ordem que não depende de relógios perfeitos
    - LSN, HLC e a fronteira de cada número
    - Use o LSN para indicar posição no histórico
    - Trate o relógio de parede como informação com origem
    - Leia o HLC realmente implementado
    - Relacione ordem, dependência e validade
    - Defina convenções para cortes e retomadas
    - Caso de falha por horário adiantado
    - Exercício de interpretação de uma sequência
    - Referências e unidades adotadas
7. [Reconstrua o estado com eventos e projeções](cap06.md)
    - A reconstrução como execução de uma interpretação
    - Replay, reducer e determinismo
    - Defina a regra que transforma história em estado
    - Evite chamar o resultado derivado de única verdade
    - Controle repetição com identidade estável
    - Coordenar estado e posição de leitura
    - Separe reconstrução de efeitos externos
    - Evolua eventos antigos sem alterar sua origem
    - Caso de falha em uma projeção com contador
    - Exercício de idempotência e reconstrução
    - Referências e limites de implementação
8. [Registre dependências sem confundir declaração e causa](cap07.md)
    - Hume e o cuidado ao falar em causa
    - Arestas, DAG e dependência declarada
    - Diferencie proximidade, similaridade e dependência
    - Defina a direção das relações
    - Percorra o grafo com limites conhecidos
    - Valide referências sem inventar mecanismos
    - Registre a fronteira real de leitura do agente
    - Analise completude como um requisito próprio
    - Caso de falha com um pai ausente
    - Exercício de conclusões proporcionais
    - Referências e limites da leitura

### Parte III — Engenharia sem ilusão — A armadura de Rust

9. [Recupere falhas sem destruir a evidência](cap08.md)
    - Jim Gray e a pergunta sobre falhas
    - Buffer, flush, sincronização e recuperação
    - Comece pela fronteira de durabilidade
    - Distinga tipos de interrupção
    - Reconheça a cauda do segmento ativo
    - Leia testes como evidência de intenção verificável
    - Preserve o diagnóstico antes do reparo
    - Reabra o serviço com critérios explícitos
    - Caso de falha no reparo de um segmento antigo
    - Exercício de expectativas de recuperação
    - Referências de recuperação e regressão
10. [Verifique inclusão com uma raiz de confiança](cap09.md)
    - Ralph Merkle e compromissos com muitos registros
    - Folha, raiz, colisão e prova de inclusão
    - Comece pela identidade de um registro
    - Construa a árvore com regras explícitas
    - Entenda o caminho de inclusão
    - Preserve a raiz fora da fronteira que deseja questionar
    - Verifique localmente com entradas bem definidas
    - Use resultados negativos com precisão
    - Caso de falha com raiz substituída
    - Exercício de alcance de uma prova
    - Referências e limites
11. [Escolha CPU e GPU com medidas reproduzíveis](cap10.md)
    - A especialização de máquinas e a medida do trabalho
    - CPU, GPU, SIMD e benchmark
    - Localize o custo da consulta antes de otimizar
    - Compreenda a troca entre recall e custo
    - Examine organização de memória e reutilização
    - Entenda o papel de vetorização na CPU
    - Considere a GPU com seu custo completo
    - Monte um benchmark que possa ser repetido
    - Preserve identidade e contexto em todos os caminhos
    - Caso de falha em uma comparação desigual
    - Exercício de seleção de investimento
    - Referências e fronteira das conclusões
12. [Consistência que pode ser explicada e verificada](cap11.md)
    - Raft e a busca por um consenso compreensível
    - Consistência, réplica e quorum
    - Quando a rede separa as unidades
    - O que o Raft coordena
    - Confirmar não é disponibilizar em toda projeção
    - Recuperação e composição do grupo
    - Exercício com solução comentada
    - Transformar o contrato em observação operacional
    - Fontes e limites da implementação

### Parte IV — Recuperação multimodal e a reconstrução do tempo

13. [Consultar o passado com cortes temporais explícitos](cap12.md)
    - Bancos temporais e as duas perguntas sobre o passado
    - Tempo válido, tempo de registro e intervalo
    - O limite que deixa um evento de fora
    - Conhecimento e validade seguem eixos diferentes
    - Como uma consulta histórica encontra dados
    - O que precisa acompanhar uma resposta
    - Uma comparação que não depende de slogans
    - Exercício com solução comentada
    - Uma linha do tempo para revisar decisões
    - Fontes e limites da implementação
14. [Projeções que podem ser reconstruídas com segurança](cap13.md)
    - A ficha de consulta como materialização da história
    - Visão materializada, watermark e cache
    - O contrato de uma projeção
    - O marcador acompanha o conteúdo
    - Reconstruir exige procedimento
    - Ler a própria escrita
    - Evoluir a regra sem apagar a história
    - Exercício com solução comentada
    - Ensaiar recuperação antes de precisar dela
    - Fontes e limites da implementação
15. [Recuperação multimodal sem confundir relevância com verdade](cap14.md)
    - A busca combina tradições de recuperação diferentes
    - BM25, ANN, HNSW e fusão de resultados
    - O que cada canal consegue enxergar
    - Fundir posições de ranking
    - Recuperar no corte correto
    - Qualidade e custo precisam ser observados
    - Exercício com solução comentada
    - Construir uma avaliação que encontre erros úteis
    - Fontes e limites da implementação
16. [Análises sobre o histórico com orçamento de recursos](cap15.md)
    - Da linha operacional à análise por colunas
    - OLTP, OLAP, batch e IPC
    - O caminho implementado para o SQL
    - O orçamento não pode ficar implícito
    - Separar lógica analítica e cadeia de custódia
    - O alcance do Arrow Flight
    - Exercício com solução comentada
    - Do número agregado à pergunta administrativa
    - Fontes e limites da implementação
17. [Hume e a execução de expressões sobre colunas](cap16.md)
    - Hume como referência intelectual e nome de componente
    - AST, IR, JIT e ABI
    - Por que representar uma expressão
    - Verificação antes da velocidade
    - O JIT que aparece no código
    - Colunas, máscaras e memória
    - Medir sem atribuir ganhos ao componente errado
    - Exercício com solução comentada
    - Ler um componente experimental com critérios concretos
    - Fontes e limites da implementação

### Parte V — A borda e a ingestão soberana — Heraclitus-Forge

18. [Da observação na borda ao fato recebido pelo servidor](cap17.md)
    - A fronteira entre observar e registrar
    - Edge, envelope, UUID e idempotência
    - Uma linha não chega pronta ao domínio
    - A história de borda
    - O contrato da ponte
    - Identidade do produtor e identidade do titular
    - Uma entrada controlada
    - Exercício com solução comentada
    - Acompanhar as identidades de ponta a ponta
    - Fontes e limites da implementação
19. [Conectores assinados e a administração da confiança](cap18.md)
    - Diffie e Hellman e a separação entre chaves
    - Assinatura, HMAC, AEAD e nonce
    - O pacote precisa ser identificado
    - Verificar antes de executar
    - A chave pública merece um procedimento
    - Versão do conector faz parte da evidência
    - Dependências e distribuição continuam relevantes
    - Exercício com solução comentada
    - Organizar uma publicação que possa ser auditada
    - Fontes e limites da implementação
20. [Normalização de eventos e quarentena de observações desconhecidas](cap19.md)
    - Da forma recebida ao contrato interno
    - Schema, parser, enum e quarentena
    - Normalizar sem apagar diferenças
    - O desvio de formato
    - Cifrar e autenticar o conteúdo
    - A chave tem um ciclo de vida
    - Reprocessar com identidade estável
    - Exercício com solução comentada
    - Investigar sem transformar desconhecimento em sucesso
    - Fontes e limites da implementação
21. [Operar a ingestão como serviço e recuperar seu progresso](cap20.md)
    - O serviço que precisa lembrar seu próprio progresso
    - Retry, backoff, outbox e CDC
    - Escolher o binário correto
    - Conta e permissões de serviço
    - O checkpoint segue a persistência
    - Rotação e truncamento da fonte
    - Instalação e recuperação precisam de registro
    - Exercício com solução comentada
    - Um roteiro de operação para a fonte sintética
    - Fontes e limites da implementação

### Parte VI — O julgamento pelo fogo — Agent-Atack-Heraclitus 2.0

22. [Testes adversariais com agentes e resultados verificáveis](cap21.md)
    - Turing e o cuidado ao avaliar máquinas
    - Agente, oráculo e invariante
    - Por que ampliar a estratégia de testes
    - Separar hipótese, autorização e execução
    - O percurso de uma hipótese
    - Formular um contrato observável
    - Interpretar os cinco resultados
    - Reprodução e independência
    - Limitar o que o agente conhece
    - Minimizar sem apagar a causa
    - Organizar o relatório de engenharia
    - Exercício com solução comentada
    - Fontes e limite da análise
23. [A Arena e os limites de um laboratório confiável](cap22.md)
    - O laboratório como parte da evidência
    - Fixture, seed, sandbox e artefato
    - Começar pelo escopo do experimento
    - Entender o papel do Bubblewrap
    - Onde ficam dados e observações
    - Rede isolada e relays limitados
    - Shell criativo e executor confiável
    - As etapas de uma rodada
    - Do candidato ao veredito
    - A prova de ausência de efeito
    - Preservar uma campanha revisável
    - Exercício com solução comentada
    - Fontes e estado observado
24. [Um catálogo de hipóteses para testar invariantes](cap23.md)
    - Do nome de um ataque à pergunta verificável
    - Replay attack, TOCTOU e exaustão de recursos
    - Ler uma família como experimento
    - Verdade temporal
    - Durabilidade
    - Consenso e falhas distribuídas
    - Autorização e isolamento
    - Agentes e memória
    - Protocolos e parsing
    - Recursos
    - Semântica e evidência
    - Planejar cobertura sem inventar resultados
    - Exercício com solução comentada
    - Fontes

### Parte VII — Governança de IA e cadeia de custódia institucional

25. [Governar chamadas de ferramentas com evidência](cap24.md)
    - Da decisão sugerida à ação autorizada
    - Gateway, capability e policy
    - Uma caixa-preta baseada em ações observáveis
    - Os três modos do gateway
    - A fronteira do proxy
    - Identidade que não depende de um nome informado
    - Aprovar argumentos exatos
    - Impedir o caminho por fora
    - Redação de segredos e minimização
    - Quando o resultado é desconhecido
    - Pacotes de evidência e verificação
    - Exercício com solução comentada
    - Fontes
26. [Do evento ao incidente com o Sentinel](cap25.md)
    - A detecção que precisa conduzir a uma decisão
    - Telemetria, correlação, incidente e playbook
    - Um plano derivado que não bloqueia a escrita
    - L0 e a normalização com proveniência
    - L1 e regras com significado limitado
    - L2 e comportamento fora do baseline
    - L3 e correlação temporal
    - L4 e investigação assistida
    - L5 e decisões determinísticas
    - L6 e executores que precisam ser qualificados
    - Autonomia como resultado de evidência
    - Exercício com solução comentada
    - Fontes
27. [Integridade criptográfica e confiança institucional](cap26.md)
    - A confiança possui uma história além dos bytes
    - PKI, HSM, TSA e âncora de confiança
    - Separar as perguntas da verificação
    - Chaves em software e chaves em hardware
    - Um fluxo de compromisso verificável
    - O que um carimbo RFC 3161 oferece
    - O cliente seguro e sua configuração
    - Âncoras de confiança e ICP-Brasil
    - Revogação e interpretação temporal
    - Soberania e controle de egresso
    - Retenção, privacidade e custódia
    - Exercício com solução comentada
    - Fontes
28. [Um estudo de caso simulado de auditoria pública](cap27.md)
    - O documento como registro de uma responsabilidade
    - Auditoria, accountability e retenção
    - Definir perguntas antes de consultar
    - Reconstruir a linha do tempo
    - A tentativa de alterar o beneficiário
    - Ações privilegiadas sobre a evidência
    - Onde termina a fundação existente
    - Um protocolo desejado para o piloto
    - Quatro janelas de falha
    - Preservação e acesso durante a investigação
    - Construir um pacote para revisão independente
    - Medir o piloto com denominadores claros
    - Exercício com solução comentada
    - Fontes

### Parte VIII — A síntese dialética — O rio e o abismo

29. [Usar uma API CRUD sem perder o histórico](cap28.md)
    - Fielding e a arquitetura da Web
    - CRUD, recurso, HTTP e idempotência
    - Separar comando, evento e estado
    - Traduzir Create
    - Traduzir Read
    - Traduzir Update
    - Traduzir Delete
    - O caminho entre interface e histórico
    - Idempotência e efeitos externos
    - Migração de uma aplicação existente
    - Evolução de schema e projeções
    - Custos e escolhas
    - Exercício com solução comentada
    - Fontes
30. [Integrar memória cognitiva sem transformar hipótese em fato](cap29.md)
    - Interpretação cognitiva e documento preservado
    - Cognição, embedding, hipótese e observação
    - O que deve ser canônico
    - Três classes de derivação
    - Um contrato de consumo do histórico
    - Proveniência de cada sugestão
    - Busca aproximada e avaliação
    - Determinismo, seeds e artefatos
    - Aprendizagem e mudança governada
    - Isolamento entre tenants e agentes
    - Recuperação e operação degradada
    - Um roteiro de integração incremental
    - Exercício com solução comentada
    - Fontes e natureza da proposta
31. [Qualificar uma plataforma que conserva a história](cap30.md)
    - Qualificação como acumulação de perguntas respondidas
    - Critério de aceitação, SLI, SLO, RPO e RTO
    - Escolher o contrato de qualificação
    - Uma cadeia de evidências para cada afirmação
    - Durabilidade que pode ser observada
    - Projeções e reconstrução
    - Consenso e continuidade
    - Backup e restore como parte do produto
    - Segurança da administração e do gateway
    - Detecção e resposta com limites
    - Confiança institucional e privacidade
    - Um laboratório pequeno antes do piloto
    - Critérios de aceitação e operação
    - Exercício com solução comentada
    - Fontes e próximos passos

### Parte IX — O tabuleiro do governo — Utilidade prática e lacunas declaradas

32. [Leve a história preservada ao serviço público](cap31.md)
    - O Estado faz event sourcing há séculos sem saber o nome
    - Uma pergunta, um mecanismo, uma norma
    - O benefício, a retificação e o fantasma de cinco anos atrás
    - A folha de pagamento e o reajuste que chega de ré
    - Contratos, aditivos e a arte de não reescrever o passado
    - Cadeia de custódia com artigo de lei
    - Decisão automatizada e o direito de saber o que o robô leu
    - Transparência sem despejar o log no portal
    - Integração com o legado sem big bang
    - Um piloto de noventa dias com começo, meio e relatório
    - Quanto custa e quem paga a conta
    - Exercício com solução comentada
    - Fontes

33. [Reconheça o que o HeraclitusDB ainda não tem](cap32.md)
    - Uma lista de ausências também é evidência
    - Maturidade, comunidade e o fator ônibus
    - Implantações que faltam e medições que começaram
    - Administração privilegiada com quatro olhos opcionais
    - ICP-Brasil, HSM e carimbo do tempo em estado de requisito
    - Consenso, réplicas e componentes experimentais
    - LGPD, eliminação e o paradoxo do banco que não esquece
    - Achados de auditoria ainda abertos
    - O que o governo vai perguntar e o que o código já responde
    - Quem audita os auditores
    - Transforme ausências em roteiro
    - Exercício com solução comentada
    - Fontes

### Laboratório complementar

34. [Reconstrua uma história e verifique uma prova no laboratório](cap33.md)
    - Um pequeno programa para tornar as ideias observáveis
    - JSONL, CLI, hash e assertiva
    - Prepare um experimento que outra pessoa consiga repetir
    - Leia eventos antes de interpretar o estado
    - Aplique um corte e acompanhe cada transição
    - Trate repetição sem aceitar contradição
    - Separe uma mudança nos bytes de uma mudança na confiança
    - Execute testes que possam derrubar uma hipótese
    - Resolva três investigações sobre a mesma história
    - Fontes e continuidade do estudo
