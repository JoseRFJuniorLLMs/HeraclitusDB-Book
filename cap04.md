# Conheça o HRKL v6 sem confundir história e arquivo

O histórico de `P-2026-001` cresce. Protocolo, retificação, aprovação e decisão do agente já não cabem numa explicação baseada apenas em objetos de memória. Precisamos gravá-los, reabri-los depois de uma falha e organizar consultas sem mudar seu significado. Ao mesmo tempo, queremos reduzir espaço e melhorar leitura de segmentos antigos. Como comprimir a história sem invalidar a identidade dos acontecimentos?

Essa pergunta expõe uma distinção fundamental do HRKL v6. Preservar a sequência lógica não exige conservar eternamente a primeira representação física. Dois arquivos podem codificar os mesmos registros e ter bytes diferentes. Um pode usar a disposição RAW. Outro pode usar blocos PACKED. O sistema precisa verificar a equivalência lógica antes de substituir uma geração física por outra. A equivalência não pode ser presumida porque ambos os arquivos foram produzidos pelo mesmo programa.

O código consultado organiza essa separação em módulos próprios. O registro canônico define identidade lógica. A raiz lógica resume uma sequência de registros. A codificação física organiza bytes. O manifesto descreve gerações e estados. Estruturas auxiliares aceleram a leitura. Neste capítulo, seguiremos essas fronteiras em vez de apresentar um cabeçalho fictício como representação de disco.


## Do significado do ato à representação em bytes

Uma informação precisa adquirir uma representação concreta para ser gravada ou transmitida. A descrição protocolo recebido pode ser entendida por uma pessoa, mas um leitor de arquivos precisa conhecer tamanhos, campos, ordem e regras de validação. Esse é o problema que motiva os formatos de registro. A evolução de um formato também exige preservar uma maneira de reconhecer versões antigas e decidir quais leitores podem interpretá-las.

O HRKL deve ser lido nessa tradição de contratos entre escritores e leitores. Seu nome e sua versão identificam um formato do projeto, não uma categoria universal de armazenamento. Entender uma versão exige consultar seu contrato e sua implementação, em vez de deduzir campos apenas pelo título.

## Serialização, cabeçalho e checksum

**Serializar** é converter uma estrutura de dados em uma sequência definida de bytes. **Desserializar** é interpretar essa sequência e reconstruir uma estrutura. Um **cabeçalho** contém informações necessárias para reconhecer ou interpretar o registro. A **carga útil**, também chamada _payload_, contém o conteúdo principal. Um **segmento** agrupa registros conforme o formato físico. Um **offset**, ou deslocamento, identifica uma posição em bytes; ele não é automaticamente a posição lógica de um episódio.

Um **checksum**, ou soma de verificação, é um valor calculado para detectar diferenças conforme um algoritmo. **CRC** significa verificação de redundância cíclica, uma família de verificações voltada à detecção de erros. Um hash criptográfico responde a exigências adicionais, como resistência à construção de colisões. Nenhum desses valores, isoladamente, estabelece a intenção de quem escreveu o conteúdo. Primeiro precisamos saber quais bytes entram no cálculo e qual referência o leitor aceita.

## Acompanhe a escrita do segmento ativo

Um log divide seu histórico em segmentos para controlar tamanho, publicação e ciclo de vida. O segmento ativo recebe registros. Um segmento selado encerra uma sequência e tem informações de fechamento verificáveis. Essa organização permite trabalhar com conjuntos limitados de dados. Também permite distinguir uma cauda incompleta de um arquivo histórico já publicado. Essa distinção será decisiva na recuperação após falhas.

No modo RAW v6, o código documenta um cabeçalho de registro com vinte e quatro bytes de sobrecarga. Ele contém tamanho do conteúdo, CRC-32C, LSN e HLC. Depois vem o conteúdo persistido. A escrita usa operações explícitas de codificação em little-endian. Não depende de copiar a memória de uma estrutura Rust para o arquivo. Isso evita que preenchimento e detalhes da arquitetura sejam confundidos com contrato de disco.

O esquema seguinte resume o formato descrito em `v6/raw.rs`. É uma representação didática do formato, não um comando de escrita nem uma definição Rust para uso direto.

```text
payload_len    u32
record_crc32c  u32
lsn            u64
hlc            u64
payload        bytes
```

O CRC cobre campos definidos e conteúdo, sem incluir seu próprio campo. Essa cobertura importa. Se apenas o conteúdo fosse protegido, uma alteração do tamanho ou da posição poderia escapar daquela verificação específica. Entretanto, CRC continua sendo um mecanismo de detecção de inconsistência, não autenticação. Um adversário que modifica bytes pode também recalcular um CRC. Para integridade verificável sob ameaça adversarial, precisamos de identidade criptográfica e referência confiável.

O arquivo também possui `FileHeaderV6`, com sessenta e quatro bytes, e informações de fechamento. O cabeçalho identifica versão, disposição física, codec canônico, segmento, primeiro LSN, época do escritor e namespace de armazenamento. Esses campos ajudam a impedir interpretações incompatíveis e transplantes silenciosos entre bases. Um leitor deve validar o contrato antes de tratar bytes como registros.

## Separe identidade lógica e digest físico

Um digest físico identifica os bytes de um objeto. Se a compressão mudar, o digest deve mudar. A raiz lógica identifica a sequência canônica de registros, independentemente da divisão em blocos físicos. Se RAW e PACKED contêm os mesmos registros sob o mesmo contrato, a raiz lógica deve permanecer igual. São propriedades simultâneas e complementares.

Para `P-2026-001`, o protocolo preservado e a retificação continuam sendo os mesmos acontecimentos depois do empacotamento. O arquivo que os contém pode ocupar menos espaço e organizar leitura de outra forma. A prova de equivalência não se baseia em tamanho parecido ou quantidade igual de registros. Ela recalcula identidades canônicas e compara a raiz lógica. Conteúdo, ordem e contagem participam do contrato.

A figura apresenta o percurso da geração RAW até uma geração PACKED verificada. A publicação acontece depois da conferência da equivalência, e a remoção da geração anterior é uma etapa separada.

![A geração RAW é empacotada, verificada pela raiz lógica e publicada antes de qualquer coleta da cópia anterior. {w=90%}](imagens/cap04-fluxo.png)

Na figura, comprimir não significa descartar acontecimentos repetidos ou irrelevantes. Uma transformação que elimina registros muda o conjunto canônico e não pode ser chamada de nova representação equivalente. Ela pode ser uma projeção analítica ou um resumo, com identidade própria. Essa diferença evita que uma otimização física seja usada para justificar perda semântica de história.

Também devemos distinguir a árvore interna do algoritmo BLAKE3 da árvore de registros construída pelo sistema. O algoritmo calcula um hash de bytes. A árvore lógica organiza hashes de registros com regras de domínio, ordem e contagem. Usar BLAKE3 não gera automaticamente a política correta de equivalência entre arquivos. Essa política é responsabilidade dos codecs e das estruturas do HRKL.

## Entenda o empacotamento como uma transação de publicação

O módulo `v6/packer.rs` descreve uma sequência de passos. Primeiro protege a geração de origem contra coleta. Depois escreve uma geração temporária, verifica registros, grava blocos e informações de fechamento e sincroniza o objeto. Em seguida, reconfere a raiz lógica. Só então publica a geração final, registra recibo e atualiza o manifesto. A geração RAW permanece autoridade até a fronteira de publicação apropriada.

Essa ordem responde a uma falha concreta. Se a máquina parar enquanto o arquivo PACKED está pela metade, o sistema ainda tem a origem. Se parar depois de escrever o destino, mas antes de publicar o manifesto, o destino pode ser órfão ou candidato à recuperação conforme o estado registrado. O catálogo determina qual geração está publicada; a existência de um arquivo com nome plausível não deve ser suficiente para adotá-lo como autoridade.

O código separa `pack_segment` de `pack_and_commit`. A primeira operação produz resultado e recibo sem concluir todas as alterações de catálogo. A segunda fecha a transação de publicação no manifesto. Essa divisão importa para leitores do código. Chamar uma função que produz um arquivo não equivale a tornar essa geração a representação oficial do histórico. A aplicação precisa respeitar a fronteira completa.

O empacotador trabalha sobre conteúdo persistido e recebe uma capacidade de calcular identidade canônica. Não deve reinterpretar semanticamente cada documento administrativo. Isso mantém a transformação física separada de regras de negócio. A retificação de Pessoa B continua sendo retificação porque seu conteúdo e contrato foram preservados, não porque o empacotador decidiu o beneficiário correto.

## Use estruturas auxiliares sem promovê-las a autoridade

Um arquivo auxiliar pode conter informações para pular blocos que não interessam à consulta. O módulo HRKI trata estruturas de poda, como mapas de zona, filtros e informações por categoria. Elas melhoram o acesso. Entretanto, a ausência de um registro numa estrutura derivada não prova sua ausência no log. Um auxiliar incompleto ou incompatível deve ser reconstruído ou tratado conforme sua política de validação.

Suponha que a busca por `P-2026-001` usa um índice de atributos. Um erro na projeção deixa de indexar a retificação. A consulta rápida retorna somente Pessoa A. O histórico canônico ainda contém Pessoa B. O diagnóstico deve distinguir falha de índice e perda de registro. Essa distinção orienta o reparo e evita restaurar o banco inteiro quando o problema está numa estrutura reconstruível.

Reconstruível também não significa que possa ser removida sem impacto. Uma varredura pode custar tempo e saturar armazenamento. Planejar reconstrução inclui capacidade, progresso, limite de concorrência e critérios de troca. O sistema pode continuar aceitando escrita enquanto uma projeção se recupera, mas a consulta precisa comunicar seu atraso. A arquitetura do log cria a possibilidade de reconstrução; a operação determina como usá-la.

As informações físicas também precisam de validação. Um diretório de blocos incorreto pode levar o leitor ao deslocamento errado. Não basta confiar no auxiliar porque o arquivo principal possui uma raiz. O nível de verificação escolhido deve conferir as estruturas pertinentes. Verificação localizada e verificação completa respondem a necessidades diferentes e precisam ser nomeadas claramente.

## Planeje coleta de gerações com invariantes

Manter RAW e PACKED indefinidamente duplicaria armazenamento. O coletor de gerações pode remover cópias superadas, mas não deve remover a última geração verificada capaz de reconstruir os registros do segmento. Esse é o invariante central descrito em `v6/gc.rs`. Proteções adicionais incluem leitores ativos, período de espera, políticas de réplica e retenções especiais. A decisão produz candidatos e razões de bloqueio.

Um leitor pode estar usando a geração antiga enquanto uma nova foi publicada. Remover o arquivo nesse momento criaria falha de consulta. Um mecanismo de proteção, chamado _pin_, registra que a geração está em uso. A coleta considera essa proteção. A chave inclui segmento e geração, pois um leitor da geração nova não precisa impedir a remoção de uma cópia antiga diferente.

O coletor também possui uma verificação separada do plano contra o manifesto. Essa redundância é útil porque um erro na seleção de candidatos não deveria passar sem uma segunda checagem do invariante. Não chamaremos isso de garantia absoluta contra toda perda. O mecanismo atua sob premissas sobre catálogo, armazenamento e execução. Ainda precisamos de cópias de segurança e tratamento de falhas externas.

Uma eliminação semântica é outro problema. Tornar um documento sem efeito ou deixar de exibi-lo não exige apagar seu registro canônico. Pode ser representado por um novo evento. Já apagar uma geração física equivalente não muda a história lógica. O projeto separa esses dois sentidos da palavra remover, e o leitor deve manter essa separação ao interpretar políticas de retenção.

## Caso de falha na publicação do arquivo comprimido

O segmento que contém o protocolo e a retificação é empacotado. Um defeito faz o destino omitir um registro. O arquivo pode ter estrutura sintaticamente válida e ainda representar outra sequência. Se o sistema comparasse apenas CRCs locais ou quantidade de blocos, talvez publicasse o destino incorreto. A verificação da raiz lógica deve detectar que a sequência deixou de corresponder à origem.

Quando há divergência, o destino não deve substituir a autoridade. A investigação precisa preservar informações do erro e a origem válida. Publicar o arquivo e depois tentar reconstruir o evento ausente inverteria a ordem de segurança. O caso mostra por que validação deve acontecer antes do ponto em que a nova geração se torna referência para leitores e coleta.

Outro risco é interpretar permissões somente de leitura como WORM físico. Uma aplicação pode recusar alterações e o sistema operacional pode restringi-las. Um administrador privilegiado ainda pode modificar permissões ou remover arquivos conforme o ambiente. WORM, ou escrever uma vez e ler muitas, exige avaliar o mecanismo real de retenção. `chmod` e atributos de arquivo não demonstram proteção física contra todos os adversários.

Se bytes antigos forem alterados, uma verificação contra raiz confiável pode detectar divergência. Isso não impede o ataque nem recupera o arquivo sozinha. O sistema precisa de monitoramento, cópias e procedimento de resposta. Integridade detectável e disponibilidade são compromissos diferentes. Um arquivo perfeitamente identificado, mas indisponível, ainda impede reconstruir `P-2026-001`.

## Exercício sobre duas identidades

Um segmento RAW possui quatro acontecimentos do processo. Depois do empacotamento, o digest físico muda, mas a raiz lógica e a contagem permanecem iguais. Uma equipe considera a mudança de digest evidência de adulteração. Outra considera qualquer arquivo com raiz igual seguro para publicação. Avalie as duas conclusões e identifique as verificações necessárias.

**Resposta comentada.** A mudança de digest físico é esperada quando a representação muda. Ela não indica, sozinha, adulteração. A raiz lógica igual sustenta equivalência sob o codec e o procedimento de verificação corretos, mas não substitui validação do objeto, do manifesto e da publicação. Precisamos conferir origem, destino, versão, namespace e estado das gerações. A comparação deve usar a raiz recalculada a partir do destino, não apenas um valor copiado de um cabeçalho.

Uma extensão pergunta se a geração RAW pode ser apagada imediatamente. A resposta depende das condições de coleta. A geração PACKED precisa estar publicada e verificada, leitores antigos precisam ser considerados e o invariante da última cópia capaz de reconstrução deve continuar verdadeiro. Essa análise transforma compactação de uma simples operação de arquivo em um protocolo de ciclo de vida.

## Referências de implementação

Consulta local em 1 de outubro de 2026, commit `e354a99c0651438981722600ddb5a0801a5c530d`. Os formatos examinados estão em [v6/raw.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/src/v6/raw.rs) e [v6/header.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/src/v6/header.rs). O protocolo de publicação está em [v6/packer.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/src/v6/packer.rs).

A política de coleta está em [v6/gc.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/src/v6/gc.rs), e o mapa das fronteiras está em [v6/mod.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/e354a99c0651438981722600ddb5a0801a5c530d/crates/heraclitus-log/src/v6/mod.rs). A revisão não executou packing nem ensaios de falha. Não atribuímos taxas de ingestão, alinhamento obrigatório de quatro quilobytes ou proteção WORM física ao formato com base apenas nesses arquivos.
