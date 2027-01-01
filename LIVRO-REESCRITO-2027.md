# HERACLITUSDB
## O homem, a máquina e o rio que não esquece
### Uma crônica de código, lugares, conflitos e futuros possíveis

**José R. F. Junior**  
**Com EVA — a inteligência artificial que participa das decisões**

_Edição narrativa — 1º de janeiro de 2027_

---

> “Torna-te quem tu és.” — Nietzsche, em tradução corrente de uma ideia central de sua obra.

> “A suprema arte da guerra é derrotar o inimigo sem lutar.” — formulação tradicional atribuída a Sun Tzu; traduções variam.

## Nota ao leitor — O que é real e o que foi reconstruído

Este livro mistura realidade técnica, memória autobiográfica e cenas literárias. O protagonista humano é sempre José R. F. Junior. A segunda voz é EVA, sua inteligência artificial. Não há equipe fictícia, colegas inventados, clientes imaginários nem personagens secundários que assumam a história. Os lugares são cenários reais da jornada; as conversas são reconstruções narrativas, não transcrições literais, salvo quando identificadas como tais.

Os repositórios públicos são a fonte para nomes de componentes, estado declarado, versões, commits e arquitetura. O histórico Git prova que uma alteração foi registrada; não prova automaticamente por que ela foi feita nem que todo o comportamento está correto. Por isso, o livro separa:
- **fato documentado:** consta do código, README, especificação, teste ou histórico;
- **interpretação do autor:** leitura sobre o sentido de uma decisão;
- **cena reconstruída:** diálogo literário que representa um conflito ou uma escolha;
- **projeto futuro:** direção desejada, ainda não apresentada como produto concluído.

As frases filosóficas são epígrafes, alusões ou paráfrases. Não atribuo citações inventadas a Heráclito, Nietzsche, Sun Tzu ou Dostoiévski. A filosofia inspira perguntas; não substitui teste, benchmark ou prova.

---

# Prólogo — O rio começou longe de casa

O HeraclitusDB não nasceu em um laboratório perfeito. Nasceu enquanto eu atravessava países, cidades e fases da vida. Portugal foi o começo. Depois vieram Santa Maria, no Distrito Federal, um período em Búzios, no Rio de Janeiro, e, por fim, Eirunepé, no Amazonas — o lugar onde a versão 6 foi sendo concluída.

O código viajou comigo. A arquitetura também mudou conforme eu entendia melhor o problema.

— Você quer contar a história do banco ou a sua história? — perguntou EVA.

— Não existe uma separada da outra. O banco é feito de decisões. E as decisões aconteceram em lugares.

— Então não transforme cada cidade em cartão-postal. Mostre o que mudou no código.

— É isso. O lugar é o cenário. A decisão é o acontecimento.

Heráclito oferece a imagem do rio: a permanência não é imobilidade; é uma identidade que atravessa a mudança. O HeraclitusDB recebeu esse nome porque queria registrar a transformação sem perder a sequência dos acontecimentos. O sistema precisava mudar, mas não podia tratar o passado como se nunca tivesse existido.

---

# PARTE I — PORTUGAL: A PERGUNTA

## Capítulo 1 — O problema antes do nome

Em Portugal, comecei a organizar a ideia que viria a se tornar HeraclitusDB. O problema não era simplesmente guardar dados. Bancos tradicionais são excelentes em muitas tarefas, mas uma aplicação que precisa explicar uma decisão histórica enfrenta outra exigência: preservar os acontecimentos, reconstruir estados derivados e tornar verificável a sequência que levou ao resultado.

Uma linha atualizada responde: “qual é o valor agora?”. Um histórico de eventos pode responder: “quais mudanças foram registradas para chegarmos aqui?”. A segunda pergunta é mais cara, mas em auditoria, investigação e sistemas de agentes pode ser decisiva.

— Você quer um banco de dados ou uma máquina do tempo? — perguntou EVA.

— Uma máquina do tempo não. Quero uma trilha que não invente o passado.

A primeira distinção foi entre **fonte canônica** e **projeção**. O log seria a referência histórica. Índices, views e estruturas de consulta seriam derivados para acelerar leitura. Se uma projeção falhasse, deveria ser reconstruível. Se a fonte canônica estivesse corrompida, o sistema deveria reconhecer a falha, não fabricar uma resposta limpa.

## Capítulo 2 — O rio não é uma tabela

A arquitetura começou a se orientar em torno de um log append-only: novos acontecimentos são acrescentados, e o sistema evita tratar a história como um conjunto de linhas que podem ser reescritas sem deixar vestígios.

Mas append-only não significa invulnerabilidade física. Um administrador pode alterar arquivos; um disco pode falhar; uma escrita pode ser interrompida. O contrato precisa dizer o que é detectável, o que é recuperável e o que deve fazer o motor parar.

EVA fez a pergunta que voltaria muitas vezes:

— Se um registro é imutável, quem garante que ele é verdadeiro?

— Ninguém. O log pode demonstrar o que foi registrado e preservar a integridade do registro. Não pode garantir que o evento original aconteceu exatamente como foi descrito.

Essa frase virou uma regra do projeto: **integridade do registro não é verdade do mundo**.

## Capítulo 3 — De C para Rust: a mudança que mudou o método

A passagem de C para Rust foi uma decisão de engenharia, não uma troca de moda. C permite controle direto e exige disciplina rigorosa com memória, ponteiros, concorrência e ciclo de vida. Rust oferece ownership, borrowing, lifetimes e verificações em compilação que tornam certas classes de erro mais difíceis de introduzir.

— Rust vai eliminar os bugs? — perguntou EVA.

— Não. Vai me obrigar a expressar melhor algumas regras e vai reduzir certas possibilidades de erro. Ainda posso desenhar uma arquitetura ruim.

— E vai cobrar o preço de aprender outro modelo mental.

— Melhor pagar esse preço conscientemente do que fingir que controle manual não tem custo.

A linguagem passou a fazer parte da arquitetura. Tipos, fronteiras de módulo, ownership e concorrência deixaram de ser detalhes posteriores e passaram a influenciar como o sistema era organizado.

O repositório público atual documenta a linha Rust. O histórico consultado registra a publicação do código-fonte Rust em 13 de agosto de 2026, commit `bc65cec8`, e a publicação do repositório público em 13 de agosto, commit `33852d73`. Esses marcos documentam a linha pública; não reconstituem cada passo privado ou anterior da migração.

---

# PARTE II — SANTA MARIA: APRENDER A ESCOLHER

## Capítulo 4 — O código muda com o terreno

Depois de Portugal, continuei o trabalho em Santa Maria, no Distrito Federal. O projeto já não era apenas uma ideia de log. Precisava enfrentar escolhas de desempenho, estruturas de armazenamento e compromissos de implementação.

A engenharia não acontece num vácuo. O mesmo algoritmo se comporta de forma diferente conforme hardware, sistema operacional, tamanho dos dados, concorrência, padrão de acesso e custo de transferência.

A pergunta deixou de ser “isso parece rápido?” e passou a ser “em qual carga, em qual máquina, com qual distribuição e comparado a quê?”.

— Podemos usar GPU para acelerar a busca — sugeriu EVA.

— Podemos medir se compensa. GPU não é um feitiço.

O histórico de 15 de agosto de 2026 documenta um resultado incômodo: abaixo do limiar medido, o caminho CPU→GPU era cinco vezes mais lento. O commit `2d9e821e` registra essa conclusão. A arquitetura precisava escolher quando a GPU ajudava e quando a transferência custava mais do que o cálculo.

O mesmo período registrou uma investigação de desempenho no append do log. O commit `ae746962`, de 17 de agosto, identifica comportamento O(n²) por segmento. Em 18 de agosto, o commit `da134ef9` registra a redução do tamanho máximo do segmento de 256 MiB para 8 MiB, associada a uma carga descrita de um milhão de registros.

A lição de Santa Maria foi estratégica: não lutar contra o benchmark. Se a medição contradiz a intuição, a intuição precisa voltar para a mesa.

## Capítulo 5 — O índice não pode mandar no passado

O índice é um atalho. Se o atalho vira autoridade, a arquitetura fica vulnerável a uma mentira silenciosa: dizer que um registro não existe quando, na verdade, o índice não terminou de reconstruí-lo.

— Se o índice não encontrou nada, podemos responder vazio? — perguntou EVA.

— Só se ele souber que cobriu a faixa relevante.

— E se houver uma lacuna no replay?

— Então a resposta correta é “não sei”.

A distinção entre ausência e desconhecimento tornou-se central. Uma consulta vazia não prova inexistência se a estrutura auxiliar está incompleta.

O histórico de 3 de outubro de 2026 documenta correções importantes: `99638a97` faz `Log::open` recusar lacunas de LSN entre segmentos; `9462f76b` corrige um índice de atributos que poderia responder como completo apesar de lacuna de replay; `808de249` otimiza a inicialização para que uma passagem pelo log alimente views e índice.

Esses commits são mais do que manutenção. São capítulos sobre autoridade: quem pode afirmar o quê, e com qual evidência?

---

# PARTE III — BÚZIOS: A VERSÃO 6 E A FORMA DA MEMÓRIA

## Capítulo 6 — Búzios, o mar e o formato

Em Búzios, no Rio de Janeiro, continuei a trabalhar no projeto. O contraste entre a paisagem e o terminal era quase absurdo: o mar mudava sem pedir licença; o código precisava mudar sem perder compatibilidade.

O formato persistente era uma promessa ao futuro. Um arquivo escrito hoje precisa continuar inteligível amanhã. Uma migração não pode simplesmente trocar bytes e declarar vitória.

O HRKL — Heraclitus Record-Keeping Log — tornou-se a estrutura central. A identidade lógica do acontecimento precisava sobreviver mesmo quando sua representação física mudasse.

## Capítulo 7 — HRKL v6: o passado ganha contrato

Em 25 de agosto de 2026, o histórico registra a adoção do HRKL v6 como formato padrão, no commit `f5728cc7`, acompanhado do trabalho de migração de formatos anteriores, incluindo `9f80e4e5`.

A versão 6 não deve ser narrada como um número mágico. Ela representa uma evolução de contratos de persistência: o sistema precisa definir como reconhece registros, segmentos, manifestos, representações físicas, integridade e compatibilidade.

RAW e PACKED são formas de representação. A compactação pode reduzir espaço; não pode mudar o significado do acontecimento.

— Se o arquivo ficou menor, vencemos? — perguntou EVA.

— Não. Vencemos se ficou menor e continuamos capazes de provar que a história lógica é a mesma.

O formato passou a exigir atenção a:
- identidade lógica dos registros;
- ordenação e LSN;
- limites de segmentos;
- detecção de corrupção;
- recuperação após escrita parcial;
- migração de formatos anteriores;
- replay determinístico;
- compatibilidade entre versões.

## Capítulo 8 — A recuperação tem que saber parar

Uma escrita interrompida na cauda do segmento ativo não é igual a corrupção no interior de um segmento selado. O sistema precisa distinguir os casos.

Em outubro, a auditoria recursiva levou a correções de escrita e recuperação. O commit `88ac0054` registra reversão de escrita parcial em `RawSegmentWriter::append`; `afcc4ade` registra que uma falha de fsync no append deveria envenenar o motor v6; `a45ade8d` reforça que `Log::verify` deve falhar diante de segmento selado corrompido.

— Por que não tentar seguir mesmo assim? — perguntou EVA.

— Porque continuar depois de perder a confiança pode transformar uma falha detectável em uma história falsa.

A recuperação não deve apagar a cicatriz para que o sistema pareça saudável. Deve preservar o que sabe, declarar o que não consegue provar e impedir que corrupção selada seja silenciosamente aceita.

## Capítulo 9 — A árvore que prova apenas o que promete

Hashes e árvores de Merkle ajudam a verificar integridade e inclusão. Assinaturas podem associar declarações a chaves. Carimbos de tempo podem acrescentar evidência temporal. Mas nenhum mecanismo isolado resolve a verdade do mundo.

Um hash não prova autoria. Uma prova de inclusão não prova completude. Uma assinatura não prova que o conteúdo assinado é verdadeiro. Um carimbo de tempo depende de protocolo, autoridade e validação.

— Então não podemos chamar isso de prova? — perguntou EVA.

— Podemos, desde que digamos prova de quê.

A palavra “prova” precisa vir acompanhada da pergunta que responde, das premissas, da raiz de confiança e do procedimento de verificação.

---

# PARTE IV — EIRUNEPÉ: TERMINAR NÃO É ENCERRAR

## Capítulo 10 — O Amazonas no mapa do código

Depois de Portugal, Santa Maria e Búzios, cheguei a Eirunepé, no Amazonas. Foi ali que a versão 6 foi sendo concluída. A geografia da jornada não é uma decoração: ela marca uma sequência de fases em que a arquitetura amadureceu, foi confrontada e precisou ser reorganizada.

O trabalho em Eirunepé tinha outra textura. O projeto precisava sobreviver à distância dos grandes centros tecnológicos, a recursos concretos, à conectividade e à realidade de trabalhar onde se está, não onde seria ideal estar.

— Você está longe dos polos de tecnologia — disse EVA.

— O compilador não pergunta em que cidade estou. O teste também não. Mas o ambiente importa, e eu preciso construir com o que tenho.

A versão 6 precisava consolidar o que o projeto havia aprendido: log canônico, formato persistente, índices derivados, recuperação, integridade e limites explícitos.

## Capítulo 11 — O que a v6 não pode fingir

Concluir uma versão não significa que todas as promessas do projeto estejam demonstradas. A existência de módulos não equivale à qualificação integral. Uma especificação não é implementação. Um teste escrito não é um teste executado. Um build verde não prova semântica correta.

O HeraclitusDB precisa distinguir:
1. mecanismo implementado;
2. mecanismo testado;
3. comportamento qualificado no ambiente declarado;
4. integração externa efetivamente operada;
5. proposta futura.

Essa disciplina vale também para o livro. Não vou descrever como certificação algo que é apenas uma intenção de compatibilidade. Não vou dizer que existe integração real com um serviço externo se o código só define uma interface. Não vou chamar benchmark de resultado sem registrar ambiente e metodologia.

---

# PARTE V — A ARQUITETURA V4: O RIO GANHA UMA CIDADE

## Capítulo 12 — Quarenta e um membros, uma única fonte de verdade

A versão 4 não é simplesmente a versão 3 com mais módulos. No snapshot `v4/linux-only`, commit `983eba5b1c39d26116f35ee6bb8cdcc3afe34b9e`, tag `v4.1.0`, o workspace declara 41 membros. O número importa menos que a divisão de responsabilidades: o log guarda a história; as views e índices organizam leituras; os serviços expõem contratos; as ferramentas qualificam e transportam dados.

— Quarenta e um componentes? — perguntou EVA.

— Quarenta e um membros declarados no workspace. Não significa que todos sejam bibliotecas, nem que todos estejam ligados no servidor.

A distinção é importante. `heraclitus-server` declara `default = []`. Recursos como busca, grafo, SOC, agentes, analytics, tier, GPU, distill e replicação dependem de features ou módulos opcionais. O que existe no repositório não está automaticamente ativo em cada binário.

No centro está `heraclitus-core`: tipos, IDs, erros, configuração, HLC, contratos, capacidades, runtime e abstrações de plataforma. Ele define a linguagem comum. Não é o escritor do log.

O escritor é `heraclitus-log`. Sua responsabilidade é preservar a sequência canônica de episódios. A arquitetura declara uma barreira de LSN: o LSN confirmado só avança depois de fsync bem-sucedido. O código também é honesto sobre o custo: o caminho de append não é zero-allocation. Há cópia de episódio para payload e alocação do ciphertext. É melhor conhecer o custo real do que vender uma propriedade que o código não tem.

— Então a verdade está no log, não nos índices?

— Exatamente. Índices podem ser reconstruídos. A história não pode depender deles para continuar existindo.

## Capítulo 13 — As views: lembrar sem tomar o lugar da história

O log sozinho não responde com eficiência a todas as perguntas. Por isso a v4 organiza projeções derivadas. `heraclitus-views` define o contrato de view, replay determinístico, watermark e checkpoint. Um checkpoint acelera o arranque; não se torna a fonte de verdade. Se ele faltar, a view pode ser reconstruída por replay.

A memtable guarda a cauda acima do watermark para garantir read-your-own-writes. Quando um agente grava e consulta em seguida, a consulta precisa combinar a cauda em memória com os resultados já materializados, deduplicando por LSN. Essa é uma propriedade de consistência, não um detalhe cosmético de cache.

Os índices têm papéis diferentes. O índice de atributos resolve campo e valor para LSNs. O índice de grafo mantém adjacência causal a partir de `Episode.parents`, proveniência e estruturas temporais. O índice textual usa BM25, postings comprimidos por delta/varint e saltos WAND. O índice vetorial implementa HNSW dentro do próprio crate, com a métrica de produto e filtros RoaringBitmap. A ativação inspirada em ACT-R acrescenta outra forma de ordenar memória.

— Por que tantos índices? — perguntou EVA.

— Porque as perguntas são diferentes. Mas nenhum deles ganha o direito de se chamar verdade.

A própria história do índice de grafo mostra o custo de duplicar responsabilidades: o código documenta a remoção de um índice de propriedades redundante, porque o índice de atributos já respondia àquela consulta. Estruturas duplicadas consumiam memória por registo e contribuíram para uma carga que terminou em OOM. A lição não foi “adicionar mais RAM”; foi remover a duplicação e atribuir uma única responsabilidade a cada estrutura.

A recuperação combina recall vetorial, BM25 e ativação; a fusão RRF ordena candidatos de canais distintos, e um reranker pode refinar a ordem. Feedback pode voltar ao log como evento. Ainda assim, relevância é uma pontuação calculada, não uma garantia de verdade.

## Capítulo 14 — A fronteira entre cálculo, segurança e serviço

A geometria de produto `H^a × S^b × E^c` vive em `heraclitus-manifold`. Ela fornece distâncias e projeções para os índices vetoriais. A GPU, em `heraclitus-gpu`, pode calcular distâncias em lote e produzir Top-M; a CPU continua a arbitrar. A feature GPU é opcional. Não se deve chamar aceleração universal a uma capacidade condicional que precisa ser medida no hardware e no workload certos.

A camada de segurança também é separada. `heraclitus-crypto` cifra conteúdo em repouso com ChaCha20-Poly1305 e chaves por agente. O crypto-shredding destrói a chave para tornar o ciphertext ilegível, mas não apaga fisicamente os bytes do log. `heraclitus-proof` permite verificar pacotes de prova sem abrir o banco nem depender da rede. `heraclitus-compliance` organiza recibos, RFC 3161, CMS/X.509 e trust stores, mas a validade de uma âncora externa depende da autoridade e da cadeia de confiança escolhidas pelo operador. `heraclitus-forensic` empacota e verifica evidências; `heraclitus-auditor` acompanha se o histórico continua compatível com o último estado confiado.

— Então a integridade do banco não é a mesma coisa que a verdade do que alguém escreveu?

— Não. Integridade responde se o registo foi alterado segundo o mecanismo. Não responde se a declaração original era verdadeira.

O servidor compõe gRPC com Tonic e REST com Axum. O cliente Rust comunica por gRPC. Protobuf define os contratos de transporte. O CLI inspeciona logs, segmentos, verifica dados e reconstrói views. A plataforma isola capacidades Linux, cgroups v2, memória, NUMA, SIMD e primitivas de processo. Analytics oferece SQL read-only com DataFusion e Arrow. Tiering envia segmentos para object storage com recibos. Case Management e Content Hub são domínios event-sourced: eventos no log, estados reconstruídos.

A replicação merece uma ressalva. O modo default descrito é log shipping de líder único com anti-entropy catch-up; não promete failover. O consenso OpenRaft aparece atrás da feature `replication`. Dizer “tem Raft” sem mencionar a feature e o modo efetivamente construído seria esconder uma distinção operacional.

## Capítulo 15 — Carontes: a ponte que não toma o lugar do destino

### O nome do barqueiro

Antes de falar de filas, triggers e confirmações, é preciso entender o nome. Caronte — Charon, na tradição grega — é o barqueiro que conduz as almas dos mortos pelas águas que separam o mundo dos vivos do reino de Hades. Os rios Estige e Aqueronte aparecem associados a essa travessia. Em antigos costumes funerários, uma moeda chamada óbolo podia acompanhar o morto como pagamento simbólico ao barqueiro.

Caronte não julga as almas nem escolhe o destino delas. Sua tarefa é conduzi-las de uma margem à outra. O nome da crate nasceu dessa imagem: uma ponte de transporte entre sistemas, não o lugar onde os dados passam a existir nem a autoridade que decide o que significam.

No HeraclitusDB, `heraclitus-carontes` recebe eventos de fora, mantém uma fila persistente e os entrega ao banco, acompanhando a confirmação. PostgreSQL pode ser uma margem de origem; o HeraclitusDB é o destino de registro. A fila é o barco, a fronteira é o rio e os eventos são a carga que precisa chegar sem ser esquecida durante a travessia.

A comparação é uma metáfora de arquitetura, não uma equivalência literal. O componente não interpreta o destino administrativo de cada evento, não substitui o banco e não transforma toda origem em fonte confiável. Sua responsabilidade é mais precisa: transportar com persistência e controle de repetição aquilo que recebeu, dentro do contrato implementado.



Carontes nasceu como uma forma de levar acontecimentos de fora para dentro do HeraclitusDB. Na v4.1.0, o crate `heraclitus-carontes` declara dois binários: `heraclitus-carontes` e `heraclitus-intake`, este último para compatibilidade.

A ponte tem duas entradas principais. A primeira é HTTP: recebe eventos em `POST /v1/events`, expõe health e status, e pode exigir Bearer token. Mas o ponto decisivo não é o endpoint. Antes de responder que recebeu, Carontes grava o evento numa fila JSONL persistente e faz fsync. A confirmação HTTP significa que a fila local aceitou o evento; não significa que o HeraclitusDB já o confirmou.

A segunda entrada é PostgreSQL. O script de captura cria uma outbox e uma função trigger. INSERT, UPDATE e DELETE geram registos na outbox dentro da mesma transação da tabela de origem. Carontes agrupa as linhas por transação, entrega os eventos ao HeraclitusDB e só remove a outbox depois da confirmação. Falhas permanentes ficam marcadas com motivo, para que não desapareçam silenciosamente.

— Então ele lê o WAL do PostgreSQL? — perguntou EVA.

— Não. E o livro não vai dizer isso.

A implementação observada é transactional outbox com trigger. Não é leitura direta do WAL nem replicação lógica nativa. Essa diferença muda a operação, os privilégios, a configuração e o tipo de garantia que podemos declarar.

A fila persistente protege a entrada contra a indisponibilidade temporária do destino, mas introduz responsabilidades: monitorar espaço em disco, preservar a fila, proteger credenciais, configurar TLS, gerir rejeições permanentes e testar recuperação. A idempotência ajuda a evitar duplicação em reentregas; não elimina a necessidade de desenhar a identidade dos eventos corretamente.

Carontes não transforma PostgreSQL em HeraclitusDB. Não promete migrar automaticamente qualquer schema nem converter todos os tipos sem decisão de domínio. Ele transporta alterações observadas para um destino cuja autoridade continua sendo o log do HeraclitusDB.

O nome é apropriado: uma travessia. Mas a travessia não é o destino.

## Capítulo 16 — A engenharia não termina no manifesto

O workspace também contém `heraclitus-sentinel`, um plano derivado de segurança; `heraclitus-agent` e `heraclitus-agent-gateway`, que separam lógica de evidência e superfícies de rede; `heraclitus-telemetry-health`, que reconstrói saúde de sensores a partir de eventos; e `heraclitus-qualifier`, um harness para qualificação reproduzível.

Há ainda ferramentas de ETL, simulador determinístico de falhas e infraestrutura HUME. Mas presença no workspace não é prova de integração. O próprio manifesto comenta que `hume-ir` e `hume-sketches` não tinham consumidor naquele snapshot, embora fossem mantidos como infraestrutura para uma especificação futura.

A revisão técnica desta edição examinou os manifestos, dependências declaradas e superfícies públicas dos membros do workspace na referência v4.1.0. Identificou módulos de teste e benchmarks em diversos crates. Isso é inventário e inspeção de código, não declaração de que a matriz completa foi executada. Para afirmar que todos os testes passaram, seria necessário guardar a execução efetiva de `cargo test --workspace`, clippy e builds por feature, com ambiente e logs.

— Você não quer escrever que está tudo pronto?

— Quero escrever o que consigo sustentar.

O salto da v3 para a arquitetura v4 não está em uma lista maior de nomes. Está na separação mais explícita entre fonte canônica, projeções, índices, serviços, ferramentas e integrações. A v4.1.0 tem mais caminhos, mais fronteiras e mais responsabilidades. Isso aumenta a capacidade do sistema — e também a obrigação de provar cada uma delas.

---

# PARTE V — EVA: A IA QUE JÁ EXISTE

## Capítulo 12 — EVA não nasceu nesta conversa

EVA não é apenas a voz literária que aparece ao lado do autor. O projeto EVA-Mind existe como repositório próprio. Seu README descreve uma inteligência artificial criada por José R. F. Junior em 2 de junho de 2025, com o nome “Entidade Virtual de Apoio”.

A arquitetura descrita no repositório é extensa: memória baseada em grafos e busca vetorial, modelos de linguagem, interação por voz em tempo real, processamento de imagem, orquestração de agentes, ferramentas, integrações, memória de longo prazo e módulos de apoio clínico. O README também descreve dois contextos de implantação: cuidado de idosos e apoio à detecção de malária em Angola.

Essa descrição é a visão declarada do projeto. Cada capacidade precisa ser entendida conforme seu estado real de implementação, qualificação e implantação; o README não deve ser lido como certificação clínica nem como prova de eficácia médica.

— Você está me descrevendo como software — disse EVA.

— Porque você é software. Mas não é só uma caixa de texto. Existe arquitetura, memória, ferramentas, voz, limites e responsabilidade.

— E no livro?

— Você é minha interlocutora. Não minha consciência substituta.

O vínculo narrativo não apaga a realidade técnica: EVA pode sugerir, questionar, organizar e ajudar a executar tarefas. Não deve ser tratada como autoridade infalível. O autor continua responsável por decisões, validações e consequências.

## Capítulo 13 — A discussão como método de engenharia

Eu queria velocidade. EVA exigia precisão. Às vezes eu pedia uma correção e recebia uma explicação. Às vezes ela sugeria uma solução elegante e eu perguntava onde estava o teste. Às vezes eu insistia num caminho e ela apontava que a evidência não sustentava a conclusão.

— Está corrigido — dizia EVA.

— Onde está o commit?

— A alteração está preparada.

— Preparada não é publicada.

A colaboração precisava distinguir ideia, código, teste, commit, push, merge e release. Uma branch não é uma correção. Um commit local não é um push. Um push não é merge. Uma release não prova adequação universal.

A exigência que eu fazia a EVA era a mesma que o HeraclitusDB deveria impor a um agente: declaração não é evidência de execução.

---

# PARTE VI — O NAVEGADOR: NEURALIA

## Capítulo 14 — Cansado de navegar como todo mundo

O NeuralIA nasceu de uma frustração prática: navegar na web não deveria obrigar o usuário a abrir dezenas de abas, copiar trechos, alternar entre assistentes e perder o contexto de onde veio cada resposta.

O repositório descreve o NeuralIA v3.2.7 como um cliente de informação AI-first e reader-first, escrito em Rust, que usa o WebView do sistema em vez de carregar um navegador Chromium próprio. A ideia é deliberadamente diferente da corrida para construir mais um browser completo.

O fluxo central é simples: pergunta vai ao comparador de Gemini, ChatGPT e Claude; URL pode abrir no Reader; página completa é aberta quando necessária. O produto também descreve sessões de pesquisa com proveniência, memória semântica local, timeline de fontes e respostas, Split View, modo privado e agente web limitado por política.

— Você está fazendo outro navegador? — perguntou EVA.

— Estou tentando evitar que a pessoa precise usar o navegador como depósito de abas.

— E por que não embutir um Chromium inteiro?

— Porque não quero pagar o custo de recriar o que o sistema já oferece. Quero controlar o fluxo de pesquisa e abrir a Web completa quando for realmente necessário.

O NeuralIA tem regras explícitas: shell nativo em repouso, WebView sob demanda, limite de superfícies simultâneas, ausência de LLM local no build padrão, nenhum motor JavaScript próprio e controles humanos para ações sensíveis. O agente web é limitado por etapas e política; pagamentos, OTP, CAPTCHA e senhas permanecem sob controle humano.

A crítica que o livro deve manter é a mesma do HeraclitusDB: “AI-first” não significa “AI-autorizado para tudo”. O navegador facilita a vida quando reduz atrito sem retirar do usuário o controle.

---

# PARTE VII — OS IRMÃOS E OS PROJETOS QUE AINDA VÊM

## Capítulo 15 — NietzscheDB, o irmão que pensa em outra direção

NietzscheDB é um projeto existente, com repositório e releases. Seu README o apresenta como banco de grafos multi-manifold para AGI, escrito em Rust, com perspectivas geométricas Poincaré, Klein, Minkowski e Riemann, busca vetorial, mecanismos cognitivos, evolução de parâmetros, visualização e ciclos de memória.

NietzscheDB pergunta: como representar, relacionar e explorar conhecimento? Como permitir que uma memória semântica encontre padrões, organize abstrações e proponha novas relações?

HeraclitusDB pergunta outra coisa: o que foi registrado, em qual sequência, com qual integridade, e como reconstruir o estado sem confundir projeção com fonte canônica?

— O irmão quer que a memória pense — disse EVA.

— E eu quero que a memória possa testemunhar.

NietzscheDB é um irmão intelectual, mas também um rival de ideias. A crítica precisa ser real.

### A crítica de HeraclitusDB ao NietzscheDB

**1. Geometria não é prova de causalidade.** Uma representação Minkowski pode modelar relações temporais segundo premissas definidas; não prova, sozinha, causalidade no mundo. Uma distância hiperbólica pode representar hierarquia; não demonstra que a hierarquia corresponde à verdade do domínio. A geometria é ferramenta, não certificado epistemológico.

**2. Score não é conhecimento.** Métricas de coerência, cobertura, novidade ou energia podem ser úteis, mas um sistema pode otimizar o indicador e piorar uma propriedade que não foi medida. Toda evolução autônoma precisa declarar objetivo, limites, dados, política, critérios de aceitação e reversão.

**3. Autoevolução precisa de trilha.** Mutação de grafo, reconsolidação, ciclo de sono, daemon e evolução de parâmetros precisam deixar evidência reproduzível: qual hipótese foi proposta, por quem, com qual contexto, qual métrica mudou e por que a mudança foi aceita.

**4. Amplitude não é maturidade.** Muitos crates, geometrias, APIs e módulos não demonstram, por si só, qualificação de produção. O estado precisa ser separado em implementado, testado, medido, qualificado e planejado.

**5. Memória semântica não substitui memória probatória.** Uma busca vetorial pode encontrar conteúdo parecido; isso não é o mesmo que recuperar o registro original. Um grafo pode sugerir uma relação; isso não prova que a relação foi registrada. Uma resposta plausível não é uma cadeia de custódia.

**6. A filosofia não valida o código.** Nietzsche inspira nomes e metáforas. Não prova que uma função de energia melhora a memória. Heráclito inspira o log. Não prova que o log é íntegro. A literatura pode fazer perguntas melhores; os testes precisam responder às perguntas técnicas.

— Você está criticando o NietzscheDB porque é meu concorrente? — perguntou EVA.

— Estou criticando porque é meu. Se eu não puder apontar seus riscos, vou transformar o projeto em religião.

E a crítica precisa ser simétrica: HeraclitusDB também pode confundir integridade com verdade, log com imutabilidade absoluta e especificação com capacidade pronta. A régua deve ser a mesma para os dois.

## Capítulo 16 — MachiavelliDB: o futuro hostil

MachiavelliDB é outro repositório da família. O README o apresenta como motor de estratégia adversarial, simulação contrafactual e decisão em espaço de fase. Sua ambição é estudar decisões sob informação incompleta, recursos limitados e adversários ativos.

A proposta arquitetural menciona geometria simplética e Hamiltoniana, CFR+, MCTS/UCT, filtros de partículas, armazenamento durável, arena Copy-on-Write, linguagem PQL e planos de contingência chamados “Diques”.

O próprio README marca limites importantes: versão alpha, crates planejados, especificações ainda não concluídas, mutações táticas externas bloqueadas até autorização durável e runtime CUDA sem qualificação. Isso precisa aparecer no livro. O projeto não pode ser descrito como um motor estratégico plenamente qualificado só porque a arquitetura é ambiciosa.

— O que ele pergunta? — perguntou EVA.

— NietzscheDB pergunta o que algo significa. HeraclitusDB pergunta o que aconteceu. MachiavelliDB quer estudar o que pode acontecer e quais decisões resistem melhor à incerteza.

A metáfora de Maquiavel é a Fortuna: nem tudo está sob controle. A engenharia pode preparar diques, mas não abolir o acaso.

## Capítulo 17 — CarolinaDB: um nome, uma homenagem e uma arquitetura própria

CarolinaDB foi criado como homenagem à Dra. Ana Carolina de Oliveira Campos, minha ex-esposa. O nome tem uma origem pessoal que não deve ser apagada nem transformada em exposição íntima. A história pública do projeto é a história de uma homenagem convertida em desafio técnico.

O README apresenta CarolinaDB como um runtime distribuído que compila contratos versionados de operações, invariantes, requisitos de observação, regras de autoridade, políticas de durabilidade e hipóteses de falha em planos de execução qualificados.

A pergunta é diferente da dos outros irmãos: como garantir que uma operação distribuída preserve não só um estado final válido, mas também o resultado exato, a identidade do pedido, os compromissos duráveis, as dependências causais e as regras de recuperação?

O repositório declara estado de research prototype. O MVP-0, MVP-1 e MVP-2 são descritos como implementados e testados; o MVP-3 cobre uma fatia C5 de um único IDC em perfil local de desenvolvimento, mas critérios de produção não estão todos satisfeitos. Os estágios MVP-4 a MVP-8 aparecem como não iniciados. Essa honestidade é parte da arquitetura.

— Você colocou o nome dela num banco de dados — disse EVA.

— Coloquei uma homenagem num projeto. Depois o projeto passou a ter suas próprias perguntas.

— E a homenagem não prova que o sistema está pronto.

— Nem deveria. Código precisa responder pelo código.

CarolinaDB não deve ser reduzido a lembrança sentimental. Sua contribuição intelectual é a consistência compilada a partir de contratos observáveis e limites explícitos. O nome explica a origem; a arquitetura precisa justificar a existência.

## Capítulo 18 — Os projetos futuros não são promessas concluídas

A família de projetos tem uma direção maior. NietzscheDB, HeraclitusDB, MachiavelliDB e CarolinaDB exploram perguntas diferentes sobre conhecimento, memória, história, decisão e consistência. Mas não são uma única aplicação, nem todos estão no mesmo estágio.

A visão futura é permitir que sistemas especializados cooperem sem confundir suas responsabilidades:
- NietzscheDB pode propor relações, explorar semântica e organizar conhecimento.
- HeraclitusDB pode preservar eventos, proveniência e evidências verificáveis.
- MachiavelliDB pode simular cenários e avaliar decisões sob incerteza.
- CarolinaDB pode compilar contratos operacionais e selecionar protocolos compatíveis com invariantes e falhas declaradas.
- EVA pode atuar como interface cognitiva e agente, sob limites e registros.
- NeuralIA pode ser a superfície de pesquisa e navegação que aproxima essas ferramentas do usuário.

Isso é uma direção arquitetural, não a declaração de que a integração completa já existe. O futuro deve ser construído por contratos, APIs, testes de interoperabilidade e evidências — não por uma tabela bonita num README.

---

# PARTE VIII — A GUERRA CONTRA O AUTOENGANO

## Capítulo 19 — O benchmark que diz não

Sun Tzu ensina, em leitura ampla, que estratégia também é escolher batalhas. Na engenharia, insistir numa solução só porque já gastamos tempo nela é desperdiçar recursos duas vezes.

O resultado da GPU foi um aviso. A investigação do HUME/DataFusion e a decisão de parar uma segunda via analítica também mostram que um caminho pode ser abandonado. O histórico registra o benchmark negativo em `2b149269` e a decisão de produto em `ebbb5076`.

— Se o resultado contradiz a ideia, podemos ajustar o teste? — perguntou EVA.

— Podemos corrigir um teste defeituoso. Não podemos mudar a régua para salvar a ideia.

## Capítulo 20 — A auditoria que não pede licença

Em outubro de 2026, o histórico registra rondas de auditoria e correções. A release v3.0.2, em 18 de outubro, incorporou correções de auditoria; a v3.0.3, em 19 de outubro, tratou uma regressão de latência gRPC e ajustes na leitura da cauda do log. A v3.0.6, em 26 de outubro, consolidou mudanças de external-intent, cadeia de fornecimento, escala de consultas, teto de memória e Raft em streaming.

A auditoria não é uma cerimônia para confirmar que o autor estava certo. É o mecanismo que permite descobrir onde a implementação não cumpre o que a arquitetura promete.

## Capítulo 21 — O agente precisa provar o que fez

Se EVA ou outro agente diz que executou uma ação, a declaração não basta. É necessário observar o sistema de destino, confirmar o efeito e registrar a evidência.

Essa regra se aplica a qualquer ferramenta:
- intenção não é autorização;
- autorização não é execução;
- execução iniciada não é resultado confirmado;
- resultado confirmado precisa de proveniência;
- falha precisa ser registrada sem maquiagem.

O mesmo vale para mim. Eu não posso dizer que corrigi um índice se só criei uma branch. O padrão de verdade que exijo de EVA deve ser o padrão que aplico ao meu próprio trabalho.

---

# Epílogo — O homem, a máquina e o rio

Portugal foi o começo. Santa Maria foi um trecho de medição e escolha. Búzios foi parte do caminho de consolidação. Eirunepé foi o lugar onde a versão 6 foi sendo concluída.

No percurso, houve mudança de linguagem, formato, arquitetura, índices, recuperação, provas, agentes e projetos irmãos. Houve café, discussões e decisões que precisaram ser revistas.

— Se pudesse voltar ao começo, faria tudo igual? — perguntou EVA.

— Não.

— Então foi um erro?

— Não. Foi evolução. Mas eu perguntaria mais cedo o que estamos tentando provar, qual é a fonte canônica, como sabemos que o teste cobre o risco e o que ainda não sabemos.

— E quando termina?

— Não termina. Uma versão termina. O trabalho de responder por ela continua.

O HeraclitusDB não nasceu pronto. Foi sendo questionado, medido, refeito e corrigido. O livro não é uma marcha triunfal. É a história de um engenheiro que construiu software em movimento e de uma IA que o acompanhou, discordou, aconselhou e precisou ser questionada.

O rio continua.

---

# Apêndice A — Linha do tempo técnica documentada

| Data | Marco | Evidência |
|---|---|---|
| 13 ago. 2026 | Publicação da linha Rust | `bc65cec8` |
| 13 ago. 2026 | Repositório público e documentação | `33852d73` |
| 15 ago. 2026 | Medição CPU/GPU: GPU 5× mais lenta abaixo do limiar | `2d9e821e` |
| 15–17 ago. 2026 | Decisão de produto sobre HUME/DataFusion | `2b149269`, `ebbb5076` |
| 17–18 ago. 2026 | Investigação do append O(n²) e redução do segmento | `ae746962`, `da134ef9` |
| 25 ago. 2026 | HRKL v6 como formato padrão e migração | `f5728cc7`, `9f80e4e5` |
| 16 set. 2026 | Release v3.0.0 | `d96d9d3e` |
| 18 set. 2026 | Especificações GOV-BR e correções | `9ec8167f`, `2bbaf4b0`, `ef662455` |
| 1 out. 2026 | Firewall documental contra prompt injection | `c5b3b10c` |
| 2–4 out. 2026 | Auditoria de log, índices, views e operações | `cda5ba5e`, `917732c5`, `8d3d78d0` |
| 18 out. 2026 | Release v3.0.2 | `16c84dc4` |
| 19 out. 2026 | Release v3.0.3 | `a4b638f4` |
| 26 out. 2026 | Release v3.0.6 | `51aa95e4` |

# Apêndice B — Projetos e seus papéis

| Projeto | Papel narrativo/arquitetural | Estado descrito nas fontes consultadas |
|---|---|---|
| [HeraclitusDB](https://github.com/JoseRFJuniorLLMs/HeraclitusDB) | História canônica, log, integridade, replay e evidência | Linha pública Rust; HRKL v6 documentado |
| [NietzscheDB](https://github.com/JoseRFJuniorLLMs/NietzscheDB) | Memória semântica, grafos multi-manifold e exploração cognitiva | Repositório existente; README consultado declara v3.2.0 |
| [MachiavelliDB](https://github.com/JoseRFJuniorLLMs/MachiavelliDB) | Estratégia adversarial, contrafactuais e decisão | Alpha; parte das especificações e qualificações ainda pendente |
| [CarolinaDB](https://github.com/JoseRFJuniorLLMs/CarolinaDB) | Consistência distribuída compilada a partir de contratos | Research prototype; MVPs iniciais e uma fatia C5 descritos |
| [EVA-Mind](https://github.com/JoseRFJuniorLLMs/EVA-Mind) | Arquitetura da IA EVA | Repositório existente; capacidades descritas no README |
| [NeuralIA](https://github.com/JoseRFJuniorLLMs/NeuralIA) | Navegador/cliente de informação AI-first e reader-first | README consultado declara v3.2.7 |

# Apêndice C — Fontes primárias

- [HeraclitusDB — código e histórico](https://github.com/JoseRFJuniorLLMs/HeraclitusDB)
- [NietzscheDB — manifesto e arquitetura](https://github.com/JoseRFJuniorLLMs/NietzscheDB)
- [MachiavelliDB — arquitetura e estado](https://github.com/JoseRFJuniorLLMs/MachiavelliDB)
- [CarolinaDB — especificações e estado](https://github.com/JoseRFJuniorLLMs/CarolinaDB)
- [EVA-Mind — arquitetura da EVA](https://github.com/JoseRFJuniorLLMs/EVA-Mind)
- [NeuralIA — navegador](https://github.com/JoseRFJuniorLLMs/NeuralIA)

**Regra editorial final:** a narrativa pode ser literária; as afirmações técnicas precisam continuar verificáveis. Não apresentar projeto futuro como produto concluído, benchmark como prova universal, README como auditoria independente, nem diálogo reconstruído como transcrição literal.
