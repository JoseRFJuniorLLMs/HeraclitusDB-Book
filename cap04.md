# Conheça o HRKL v6 sem confundir história e arquivo

> “GIT — o rastreador de conteúdo estúpido.”
>
> — Linus Torvalds, README da primeira versão do Git, 2005

> “Os peões são a alma do xadrez.”
>
> — François-André Danican Philidor, *L'analyze des échecs*, 1749

Velho Satanico apareceu com dois arquivos e a expressão serena de quem já sabia qual discussão viria. Ambos guardavam os acontecimentos de `P-2026-001`; um ocupava menos espaço. Fred motinha comparou os hashes dos arquivos, encontrou diferença e anunciou adulteração. Gotardo observou que também tinha a mesma história em pasta larga e pasta estreita, embora nenhuma das duas tivesse ganhado um algoritmo.

— Antes de condenar a pasta — disse Esmyke —, vamos separar o que foi contado de como foi guardado.

Protocolo, retificação, aprovação e decisão precisam sobreviver à gravação e à reabertura. Também queremos comprimir segmentos antigos sem trocar a identidade dos acontecimentos.

Essa é uma fronteira central do HRKL v6. A sequência lógica pode continuar a mesma quando sua representação física muda. O arquivo **RAW**, na disposição original sem o empacotamento, e o **PACKED**, empacotado em blocos comprimidos, podem codificar os mesmos registros com bytes diferentes. A equivalência precisa ser conferida antes da troca de geração. Ter sido produzido pelo mesmo programa não é certificado de equivalência: o programa também pode estar errado.

O código consultado organiza essa separação em módulos próprios. O registro canônico define identidade lógica. A raiz lógica resume uma sequência de registros. A codificação física organiza bytes. O manifesto descreve gerações e estados. Estruturas auxiliares aceleram a leitura. Neste capítulo, seguiremos essas fronteiras em vez de apresentar um cabeçalho fictício como representação de disco.


## Do significado do ato à representação em bytes

Gotardo consegue ler “protocolo recebido”. O leitor de arquivos precisa de mais: onde começa, quantos bytes ocupa, em que ordem vêm os campos e como validar o conjunto. **Serialização** resolve a passagem da estrutura para uma sequência definida de bytes; **desserialização** faz a leitura correspondente. Se o formato evoluir, também precisamos reconhecer versões antigas e saber quais leitores as entendem. O disco não recebe explicação oral de quem escreveu o arquivo.

O HRKL deve ser lido nessa tradição de contratos entre escritores e leitores. Seu nome e sua versão identificam um formato do projeto, não uma categoria universal de armazenamento. Entender uma versão exige consultar seu contrato e sua implementação, em vez de deduzir campos apenas pelo título.

## Serialização, cabeçalho e checksum

**Serializar** é converter uma estrutura de dados em uma sequência definida de bytes. **Desserializar** é interpretar essa sequência e reconstruir uma estrutura. Um **cabeçalho** contém informações necessárias para reconhecer ou interpretar o registro. A **carga útil**, também chamada _payload_, contém o conteúdo principal. Um **segmento** agrupa registros conforme o formato físico. Um **offset**, ou deslocamento, identifica uma posição em bytes; ele não é automaticamente a posição lógica de um episódio.

Um **checksum**, ou soma de verificação, é um valor calculado para detectar diferenças conforme um algoritmo. **CRC** significa verificação de redundância cíclica, uma família de verificações voltada à detecção de erros. Um hash criptográfico responde a exigências adicionais, como resistência à construção de colisões. Nenhum desses valores, isoladamente, estabelece a intenção de quem escreveu o conteúdo. Primeiro precisamos saber quais bytes entram no cálculo e qual referência o leitor aceita.

## Acompanhe a escrita do segmento ativo

Um log divide seu histórico em segmentos para controlar tamanho, publicação e ciclo de vida. O segmento ativo recebe registros. Um segmento selado encerra uma sequência e tem informações de fechamento verificáveis. Essa organização permite trabalhar com conjuntos limitados de dados. Também permite distinguir uma cauda incompleta de um arquivo histórico já publicado. Essa distinção será decisiva na recuperação após falhas.

No modo RAW v6, o código documenta um cabeçalho de registro com vinte e quatro bytes de sobrecarga. Ele contém tamanho do conteúdo, CRC-32C, LSN e HLC. Depois vem o conteúdo persistido. A codificação explícita usa **little-endian**: nos inteiros de vários bytes, os bytes menos significativos vêm primeiro. Não se copia simplesmente a memória de uma estrutura Rust para o arquivo. Assim, preenchimento e detalhes da arquitetura não viram, por acidente, contrato de disco.

O esquema seguinte resume o formato descrito em `v6/raw.rs`. É uma representação didática do formato, não um comando de escrita nem uma definição Rust para uso direto.

```text
payload_len    u32
record_crc32c  u32
lsn            u64
hlc            u64
payload        bytes
```

Esmyke percorre o cabeçalho com o dedo: o CRC cobre campos definidos e conteúdo, sem incluir o próprio campo do CRC. Se protegêssemos só o conteúdo, mudanças no tamanho ou na posição poderiam escapar daquela verificação. Kleber Giordani acrescenta o limite: um adversário capaz de alterar bytes também pode recalcular CRC. Essa ferramenta detecta inconsistência; não autentica o autor nem substitui identidade criptográfica comparada com uma referência confiável. A mesma palavra “verificado” não deve esconder contratos diferentes.

O arquivo também possui `FileHeaderV6`, com sessenta e quatro bytes, e informações de fechamento. O cabeçalho identifica versão, disposição física, codec canônico, segmento, primeiro LSN, época do escritor e **namespace**, o espaço de identificação do armazenamento. O codec especifica a codificação canônica. Esses campos ajudam a evitar interpretações incompatíveis e transplantes silenciosos entre bases. O leitor precisa validar o contrato antes de tratar bytes como registros.

## Separe identidade lógica e digest físico

O susto de Fred motinha agora ganha nomes. Um **digest físico**, resumo calculado sobre os bytes do objeto, muda quando a compressão muda esses bytes. A **raiz lógica** resume a sequência canônica de registros, sem depender de sua divisão em blocos físicos. RAW e PACKED equivalentes devem conservar a raiz lógica sob o mesmo contrato, mesmo com digests físicos diferentes. Velho Satanico pode ter dois arquivos diferentes guardando a mesma história; é exatamente essa diferença que precisa demonstrar.

Para `P-2026-001`, o protocolo preservado e a retificação continuam sendo os mesmos acontecimentos depois do empacotamento. O arquivo que os contém pode ocupar menos espaço e organizar leitura de outra forma. A prova de equivalência não se baseia em tamanho parecido ou quantidade igual de registros. Ela recalcula identidades canônicas e compara a raiz lógica. Conteúdo, ordem e contagem participam do contrato.

A figura apresenta o percurso da geração RAW até uma geração PACKED verificada. A publicação acontece depois da conferência da equivalência, e a remoção da geração anterior é uma etapa separada.

![A geração RAW é empacotada, verificada pela raiz lógica e publicada antes de qualquer coleta da cópia anterior. {w=90%}](imagens/cap04-fluxo.png)

“E se a gente aproveitar para tirar os eventos que parecem repetidos?”, pergunta Fred motinha, já animado com a economia. Kleber Giordani detém a limpeza: a figura trata de mudar representação, não de escolher quais acontecimentos merecem sobreviver. Eliminar registros altera o conjunto canônico. Um resumo ou uma projeção analítica pode fazer essa seleção com identidade própria; não pode se apresentar como a mesma história apenas porque ocupa menos espaço.

Também devemos distinguir a árvore interna do algoritmo BLAKE3 da árvore de registros construída pelo sistema. O algoritmo calcula um hash de bytes. A árvore lógica organiza hashes de registros com regras de domínio, ordem e contagem. Usar BLAKE3 não gera automaticamente a política correta de equivalência entre arquivos. Essa política é responsabilidade dos codecs e das estruturas do HRKL.

## Entenda o empacotamento como uma transação de publicação

O módulo `v6/packer.rs` descreve uma sequência de passos. Primeiro protege a geração de origem contra coleta. Depois escreve uma geração temporária, verifica registros, grava blocos e informações de fechamento e sincroniza o objeto. Em seguida, reconfere a raiz lógica. Só então publica a geração final, registra recibo e atualiza o manifesto. A geração RAW permanece autoridade até a fronteira de publicação apropriada.

Imagine a máquina parando com o PACKED pela metade. A origem ainda precisa estar lá. Agora imagine a parada depois de escrever o destino e antes de publicar o manifesto: o novo arquivo pode ser órfão ou candidato à recuperação conforme o estado registrado. O **manifesto**, o catálogo que descreve gerações e seus estados, é que indica a representação publicada. Gotardo entende a regra: colocar uma pasta nova na estante não a transforma automaticamente na pasta oficial.

O código dá nome a duas etapas que Fred motinha teria juntado no botão “pronto”: `pack_segment` produz resultado e recibo sem concluir todas as alterações de catálogo; `pack_and_commit` fecha a publicação no manifesto. Esmyke insiste nessa divisão ao revisar a integração. Produzir um arquivo não equivale a publicá-lo como geração oficial. Os nomes das funções ajudam, mas a aplicação precisa respeitar a fronteira completa.

O empacotador trabalha sobre conteúdo persistido e recebe uma capacidade de calcular identidade canônica. Não deve reinterpretar semanticamente cada documento administrativo. Isso mantém a transformação física separada de regras de negócio. A retificação de Pessoa B continua sendo retificação porque seu conteúdo e contrato foram preservados, não porque o empacotador decidiu o beneficiário correto.

## Use estruturas auxiliares sem promovê-las a autoridade

Um arquivo auxiliar pode conter informações para pular blocos que não interessam à consulta. O módulo HRKI trata estruturas de poda, como mapas de zona, filtros e informações por categoria. Elas melhoram o acesso. Entretanto, a ausência de um registro numa estrutura derivada não prova sua ausência no log. Um auxiliar incompleto ou incompatível deve ser reconstruído ou tratado conforme sua política de validação.

Gotardo procura a retificação pelo índice de atributos e encontra apenas Pessoa A. Fred motinha prepara o diagnóstico de perda. Esmyke abre o recorte canônico e localiza Pessoa B: foi a projeção que deixou de indexar a retificação. Esse caso imaginado tem reparo diferente de um registro perdido. Saber se falhou o índice ou a fonte evita restaurar o banco inteiro para consertar o catálogo de acesso.

Fred motinha pergunta quanto tempo a consulta levaria durante a reconstrução. É uma pergunta necessária: uma estrutura reconstruível ainda pode exigir varredura cara e saturar o armazenamento. Precisamos de capacidade, progresso, limite de concorrência e critérios para publicar a substituta. A escrita pode continuar enquanto uma projeção se recupera, conforme o desenho, mas o atraso da consulta deve aparecer. Poder reconstruir e conseguir operar durante a reconstrução são requisitos que precisam se encontrar.

As informações físicas também precisam de validação. Um diretório de blocos incorreto pode levar o leitor ao deslocamento errado. Não basta confiar no auxiliar porque o arquivo principal possui uma raiz. O nível de verificação escolhido deve conferir as estruturas pertinentes. Verificação localizada e verificação completa respondem a necessidades diferentes e precisam ser nomeadas claramente.

## Planeje coleta de gerações com invariantes

Manter RAW e PACKED indefinidamente duplicaria armazenamento. O coletor de gerações pode remover cópias superadas, mas não deve remover a última geração verificada capaz de reconstruir os registros do segmento. Esse é o invariante central descrito em `v6/gc.rs`. Proteções adicionais incluem leitores ativos, período de espera, políticas de réplica e retenções especiais. A decisão produz candidatos e razões de bloqueio.

Enquanto a geração nova é publicada, Kleber Giordani ainda pode estar lendo a antiga. O mecanismo chamado **_pin_**, uma fixação que marca o uso, impede que a coleta trate aquela geração como disponível para remoção. A chave inclui segmento e geração: ler a cópia nova não precisa proteger uma cópia antiga diferente. “Então não é para deixar tudo preso?”, pergunta Fred motinha. Exato. A proteção acompanha o leitor e o objeto corretos, ou o coletor vira um museu sem saída.

O coletor também possui uma verificação separada do plano contra o manifesto. Essa redundância é útil porque um erro na seleção de candidatos não deveria passar sem uma segunda checagem do invariante. Não chamaremos isso de garantia absoluta contra toda perda. O mecanismo atua sob premissas sobre catálogo, armazenamento e execução. Ainda precisamos de cópias de segurança e tratamento de falhas externas.

Uma eliminação semântica é outro problema. Tornar um documento sem efeito ou deixar de exibi-lo não exige apagar seu registro canônico. Pode ser representado por um novo evento. Já apagar uma geração física equivalente não muda a história lógica. O projeto separa esses dois sentidos da palavra remover, e o leitor deve manter essa separação ao interpretar políticas de retenção.

## Caso de falha na publicação do arquivo comprimido

No cenário de falha, o empacotador produz um destino que omite a retificação. O arquivo tem forma válida; os blocos parecem comportados. Fred motinha diria que o serviço terminou. Kleber Giordani pergunta se ele guardou a mesma história. CRCs locais ou quantidade de blocos podem não responder. A raiz lógica recalculada deve revelar que a sequência do destino divergiu da origem. Só então a equipe percebe por que conferir antes da publicação faz parte da operação, não é um capricho ao final.

Diante da divergência, Esmyke mantém a origem como autoridade e preserva as informações do erro. “Publica agora e recupera depois” transformaria um defeito detectado numa perda adotada pelo próprio sistema. A nova geração precisa passar pela validação antes de virar referência de leitores e de coleta. Descobrir a diferença enquanto ainda temos a origem é uma oportunidade de interromper a troca.

Outro risco é interpretar permissões somente de leitura como WORM físico. Uma aplicação pode recusar alterações e o sistema operacional pode restringi-las. Um administrador privilegiado ainda pode modificar permissões ou remover arquivos conforme o ambiente. WORM, ou escrever uma vez e ler muitas, exige avaliar o mecanismo real de retenção. `chmod` e atributos de arquivo não demonstram proteção física contra todos os adversários.

Se bytes antigos forem alterados, uma verificação contra raiz confiável pode detectar divergência. Isso não impede o ataque nem recupera o arquivo sozinha. O sistema precisa de monitoramento, cópias e procedimento de resposta. Integridade detectável e disponibilidade são compromissos diferentes. Um arquivo perfeitamente identificado, mas indisponível, ainda impede reconstruir `P-2026-001`.

## Exercício sobre duas identidades

Velho Satanico devolve os dois arquivos do começo como exercício. O RAW contém quatro acontecimentos; depois do empacotamento, o digest físico muda e a raiz lógica e a contagem permanecem iguais. Fred motinha considera qualquer mudança de digest adulteração. Uma segunda proposta considera qualquer arquivo com a mesma raiz pronto para publicar. Avalie ambas e diga o que ainda precisa ser conferido. Ler a raiz de um cabeçalho basta, ou precisamos recalculá-la a partir do destino?

**Resposta comentada.** A mudança de digest físico é esperada quando a representação muda. Ela não indica, sozinha, adulteração. A raiz lógica igual sustenta equivalência sob o codec e o procedimento de verificação corretos, mas não substitui validação do objeto, do manifesto e da publicação. Precisamos conferir origem, destino, versão, namespace e estado das gerações. A comparação deve usar a raiz recalculada a partir do destino, não apenas um valor copiado de um cabeçalho.

Uma extensão pergunta se a geração RAW pode ser apagada imediatamente. A resposta depende das condições de coleta. A geração PACKED precisa estar publicada e verificada, leitores antigos precisam ser considerados e o invariante da última cópia capaz de reconstrução deve continuar verdadeiro. Essa análise transforma compactação de uma simples operação de arquivo em um protocolo de ciclo de vida.

> **Lance de Kleber.** A mesma partida pode ser escrita de muitas maneiras. Na notação descritiva dos livros antigos, o primeiro lance de muita gente aparecia como “P4R”; na algébrica, como “e4”. Há a forma curta, a longa, o arquivo PGN com cabeçalhos e o mesmo PGN sem eles. Os bytes mudam, os hashes dos arquivos mudam, e o xeque-mate continua no mesmo lance. Fred motinha, que no começo do capítulo havia anunciado adulteração, comparou duas planilhas da mesma partida de Kleber escritas em notações diferentes e chegou sozinho à conclusão: — Hash diferente, partida igual. Kleber anotou o progresso. Na notação dela, com um ponto de exclamação.

## Referências de implementação

Releitura em 25 de novembro de 2026 da release v3.0.6, commit `51aa95e4b30cbc383c720666ae51934a89b598b9`. Os formatos examinados estão em [v6/raw.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-log/src/v6/raw.rs) e [v6/header.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-log/src/v6/header.rs). O protocolo de publicação está em [v6/packer.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-log/src/v6/packer.rs).

A política de coleta está em [v6/gc.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-log/src/v6/gc.rs), e o mapa das fronteiras está em [v6/mod.rs](https://github.com/JoseRFJuniorLLMs/HeraclitusDB/blob/51aa95e4b30cbc383c720666ae51934a89b598b9/crates/heraclitus-log/src/v6/mod.rs). No servidor, o empacotamento roda em segundo plano, o HRKI é construído a cada 45 segundos e o GC a cada 300 segundos, por padrão (`v6_hrki_interval_secs` e `v6_gc_interval_secs` em `heraclitus-core/src/config.rs`); uma auditoria de agosto tinha descoberto que o GC do v6 nunca corria, e o defeito foi fechado. A revisão não executou packing nem ensaios de falha. Não atribuímos taxas de ingestão, alinhamento obrigatório de quatro quilobytes ou proteção WORM física ao formato com base apenas nesses arquivos.
