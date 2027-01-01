# Apêndice E — Glossário: cada termo explicado sem sair do livro

Cada termo técnico do livro, explicado em linguagem clara e com exemplo. Quem lê sem ser especialista em banco de dados acompanha sem sair daqui.

## A

### ACID

Sigla das quatro garantias clássicas de uma transação: atomicidade, consistência, isolamento e durabilidade. O livro insiste que a sigla não dispensa ler o contrato: cada garantia vale dentro de uma configuração e contra um tipo de falha declarado. No cotidiano: é o selo “tudo ou nada” de uma transferência bancária — mas o selo só vale se soubermos o que acontece quando falta luz no meio.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

### ACT-R (ativação)

Teoria cognitiva que inspira, no HeraclitusDB, uma forma de ordenar a memória pela “ativação”: itens usados recentemente ou com frequência ficam mais acessíveis. No livro é um canal de ordenação atrás da feature `search`, não uma prova de que o item é o certo. No cotidiano: o livro que você pegou ontem fica na mesa; o de dez anos atrás, no fundo da estante — estar à mão não significa estar certo.

*Primeira aparição: capítulo 13 — As views: lembrar sem tomar o lugar da história.*

### adjacência (grafo)

Lista de vizinhos de cada nó num grafo: quem está ligado a quem. O índice de grafo mantém adjacência causal a partir dos pais declarados, nos dois sentidos (pais→filhos e filhos→pais). No cotidiano: a agenda de contatos de cada pessoa — dá para saber quem ela conhece e, invertendo, quem a conhece.

*Primeira aparição: capítulo 13 — As views: lembrar sem tomar o lugar da história.*

### agente (de IA)

Programa que propõe e pode executar ações por meio de ferramentas, sob política e registro. No livro, intenção, autorização, execução e resultado confirmado são estados separados: o agente dizer que fez não prova que fez. No cotidiano: um despachante pode preparar o formulário, mas quem assina, quem protocola e o recibo são coisas distintas.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

### analytics (SQL analítico)

Consultas de análise sobre o histórico inteiro (contar, agrupar, comparar períodos), em vez de buscar um registro só. Na v4 fica atrás da feature `analytics`, com SQL somente leitura sobre lote colunar em memória e limites declarados. No cotidiano: em vez de abrir uma ficha, fazer o balanço do ano inteiro da repartição.

*Primeira aparição: capítulo 12 — Quarenta e um membros, uma única fonte de verdade.*

### âncora de confiança

Referência confiável obtida fora do pacote que se quer verificar — por exemplo, a raiz de uma árvore de Merkle ou as âncoras da ICP-Brasil obtidas pelo canal oficial. Sem âncora externa, quem troca o arquivo troca também a “prova”. No cotidiano: conferir a assinatura comparando com o cartão de assinaturas do banco, não com a assinatura que veio no próprio cheque.

*Primeira aparição: capítulo 9 — A árvore que prova apenas o que promete.*

### anti-entropy / catch-up

Mecanismo pelo qual uma réplica atrasada compara seu estado com o de outra e busca o que falta, até alcançar a posição confirmada. É o modo padrão de replicação descrito no livro (log shipping de líder único), sem promessa de failover. No cotidiano: voltar de férias e ler as atas das reuniões que perdeu antes de votar na próxima.

*Primeira aparição: capítulo 14 — A fronteira entre cálculo, segurança e serviço.*

### append-only

“Somente acrescentar”: novos acontecimentos entram no fim da sequência e os antigos não são reescritos; corrigir é registrar um novo acontecimento que cita o anterior. Não significa invulnerável — um administrador pode alterar arquivos e um disco pode falhar; o contrato diz o que é detectável e quando o motor deve parar. No cotidiano: um livro-caixa em que se risca com uma linha nova de estorno, nunca com borracha.

*Primeira aparição: capítulo 2 — O rio não é uma tabela.*

### Arrow (Apache Arrow)

Formato colunar em memória e contrato de intercâmbio de dados: organiza valores por coluna para análise rápida. Não é sinônimo de Parquet, que é formato de arquivo. No cotidiano: a planilha aberta e arrumada por colunas na mesa, pronta para somar — diferente do arquivo fechado na gaveta.

*Primeira aparição: capítulo 14 — A fronteira entre cálculo, segurança e serviço.*

### AS OF LSN n

Corte de consulta que observa apenas registros com LSN menor que `n` — fronteira exclusiva: o registro de número `n` fica de fora. Responde “o que estava registrado até aqui?”. No cotidiano: ler o diário só até a página 103 quando o corte é 104; a página 104 ainda não entrou.

*Primeira aparição: capítulo 2 — O rio não é uma tabela.*

### assinatura (digital)

Mecanismo que liga um compromisso (hash) a uma chave privada, sob um algoritmo e uma política de confiança. Prova uso da chave; não prova que o conteúdo assinado é verdadeiro nem, sozinha, quem detinha a chave legitimamente. No cotidiano: a assinatura no contrato mostra quem assinou aquela versão — não garante que o contrato diz a verdade.

*Primeira aparição: capítulo 7 — HRKL v6: o passado ganha contrato.*

### atomicidade

Garantia de que um conjunto de alterações acontece por inteiro ou não acontece. No livro: “atomicidade junta ou não junta”. No cotidiano: ou a transferência sai de uma conta e entra na outra, ou nada muda — não existe meio caminho gravado.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

### auditoria recursiva

Método usado na v4.1.0: muitas iterações de leitura do código geram suspeitas; cada achado vira um teste para reproduzi-lo antes de corrigir. O que não se reproduz não é “corrigido por precaução” — fica registrado como não provado. No cotidiano: antes de trocar a peça do carro, mostrar o defeito acontecendo na bancada.

*Primeira aparição: capítulo 8 — A recuperação tem que saber parar.*

### autenticação

Provar quem é o principal (pessoa, serviço, agente) que está agindo, por credencial verificável. Um nome informado num cabeçalho serve para correlação, não é autenticação. No cotidiano: mostrar o documento na portaria — diferente de dizer o nome em voz alta.

*Primeira aparição: capítulo 11 — O que a v6 não pode fingir.*

### autorização

Decisão de política sobre se aquele principal pode fazer aquela ação, com aqueles argumentos, naquele momento. No livro, aprovação genérica não serve: ela se vincula aos argumentos exatos. No cotidiano: o crachá que abre a sala de arquivo não autoriza retirar qualquer pasta para casa.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

## B

### backup / manifesto de backup assinado

Cópia de segurança acompanhada de um manifesto que lista o que ela contém. Na v4.1.0 a cópia prova integridade interna, mas o manifesto ainda não é assinado — é um dos quatro grandes defeitos pendentes da issue #53, pois falta provar a origem a um verificador futuro. No cotidiano: a caixa de mudança com inventário confere o conteúdo; sem assinatura de quem embalou, não prova quem embalou.

*Primeira aparição: capítulo 11 — O que a v6 não pode fingir.*

### benchmark

Medição de desempenho com método declarado: commit, hardware, sistema, corpus, parâmetros, aquecimento, concorrência, latência em percentis, vazão, memória. Número sem ambiente é propaganda; resultado negativo também se registra. No cotidiano: cronometrar a corrida dizendo pista, vento e calçado — sem isso, o tempo não compara nada.

*Primeira aparição: capítulo 4 — O código muda com o terreno.*

### bitemporal (raciocínio)

Separar dois tempos: quando o fato vale no mundo (validade) e quando o sistema soube dele (posição no log). Uma retificação que chega no dia 3 declarando validade desde o dia 1 não muda o que se sabia no dia 2. No cotidiano: a carta escrita segunda, recebida quinta — julgar a decisão de quarta com a carta na mão é trapaça retrospectiva.

*Primeira aparição: capítulo 2 — O rio não é uma tabela.*

### bitmap

Mapa de bits usado como filtro rápido: cada bit diz se um item passa ou não num critério. No índice vetorial, filtros por bitmap restringem candidatos antes de medir distâncias. No cotidiano: a lista de presença com um “x” por nome — conferir o x é mais rápido que reler a ficha inteira.

*Primeira aparição: capítulo 13 — As views: lembrar sem tomar o lugar da história.*

### BLAKE3

Função de hash usada no HRKL v6 para identificar o conteúdo de cada registro e alimentar a árvore de Merkle. Identifica bytes; não autentica autor nem prova verdade. No cotidiano: a impressão digital do documento — igual para cópias iguais, mas não diz quem escreveu.

*Primeira aparição: capítulo 7 — HRKL v6: o passado ganha contrato.*

### bloom filter (filtro de Bloom)

Estrutura probabilística compacta que responde “talvez esteja aqui” ou “certamente não está” para um conjunto, permitindo pular segmentos sem lê-los. No livro aparece como “bloom” nos segmentos selados do índice de atributos, residente em RAM com cabeçalho e índice esparso; positivo exige conferência no segmento. No cotidiano: o índice remissivo que diz “não há esse nome neste volume” com certeza, mas “há” só como pista para abrir a página.

*Primeira aparição: capítulo 5 — O índice não pode mandar no passado.*

### BM25

Fórmula clássica de relevância textual: pontua termos por frequência no documento, raridade no corpus e tamanho do documento. Palavra rara pode ser só erro de digitação — raridade distingue textos, não garante o texto certo. No cotidiano: numa busca na biblioteca, o livro que repete o termo raro da pergunta sobe na pilha, mas pode ser o livro errado com a palavra certa.

*Primeira aparição: capítulo 12 — Quarenta e um membros, uma única fonte de verdade.*

### borrowing (empréstimo, Rust)

Em Rust, emprestar um valor para leitura ou escrita sem transferir a posse, com regras verificadas em compilação sobre quem pode alterar enquanto outro lê. No cotidiano: emprestar o livro com prazo e sem rasurar — o dono continua sendo o dono.

*Primeira aparição: capítulo 3 — De C para Rust: a mudança que mudou o método.*

### buffer / cache do sistema operacional

Áreas temporárias de memória onde dados esperam antes de chegar ao disco. Escrever no buffer, entregar ao cache do sistema e sincronizar em disco são etapas diferentes — confirmar uma não confirma as outras. No cotidiano: deixar a carta na caixa de saída do escritório não é o correio ter entregue.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

### busca híbrida

Combinar canais diferentes de busca — atributo, texto BM25, vetor HNSW, grafo, ativação — fundindo as listas sem que um sinal sozinho mande na resposta. Localizar não é conferir: nenhum canal certifica verdade. No cotidiano: perguntar ao bibliotecário, ao índice e a quem já leu — três testemunhas, nenhum juiz.

*Primeira aparição: capítulo 27 — Memorial dos ensaios — artigos que viraram código.*

## C

### cabeçalho (header) e magic

Bloco inicial de um arquivo ou registro que declara como ler o resto: no HRKL v6, cabeçalho de arquivo de 64 bytes (versão, disposição, codec, segmento, primeiro LSN, época, namespace) e de registro de 24 bytes. O “magic” é a assinatura inicial que identifica o formato antes de interpretar bytes. No cotidiano: a capa do processo com número, vara e classe — sem ela, as folhas são só papel.

*Primeira aparição: capítulo 7 — HRKL v6: o passado ganha contrato.*

### cache

Cópia guardada para reutilizar depressa, sob chaves, versões e regra de invalidação. Cache incorreto entrega resultado errado com maior eficiência. No cotidiano: a fotocópia na gaveta — rápida, mas pode ser da versão antiga do documento.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

### caixa-preta (do agente)

Registro do que o sistema consegue observar da atuação do agente — solicitação, chamada, política avaliada, aprovação, resultado — sem prometer janela para o “pensamento” do modelo. No cotidiano: a caixa-preta do avião registra instrumentos e comandos, não intenções.

*Primeira aparição: capítulo 25 — O agente precisa provar o que fez.*

### canônico / fonte canônica

A fonte que o contrato escolhe como referência de reconstrução: no HeraclitusDB, o log. Canônico não significa verdadeiro no mundo; significa que, se duas leituras discordarem, sabe-se a qual sequência recorrer. No cotidiano: a ata oficial da reunião — pode registrar uma decisão errada, mas é dela que se parte para reconstruir o que foi decidido.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

### carimbo de tempo (RFC 3161)

Evidência temporal de uma autoridade: recebe um compromisso (hash) e devolve um token assinado que precisa ser verificado por inteiro — status, imprint, nonce, política, assinatura e cadeia. HTTP 200 é a entrega do envelope, não a concessão. No livro, âncoras reais não vêm instaladas. No cotidiano: o carimbo do correio na carta registrada — prova apresentação naquela data, não que a carta diz a verdade.

*Primeira aparição: capítulo 7 — HRKL v6: o passado ganha contrato.*

### Carontes

Componente de ingestão que conduz eventos de fora para o HeraclitusDB: fila persistente com fsync na entrada HTTP e captura do PostgreSQL por outbox transacional com trigger — não lê o WAL. Transporta; quem registra a história é o log do destino. No cotidiano: o barqueiro que atravessa a carga e só volta quando o outro lado assina o recibo.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

### cauda ativa

Trecho final, ainda aberto para escrita, do segmento corrente do log. Escrita interrompida ali pode ser reparada truncando o ponto incompleto e preservando o prefixo aceito — o que não vale para corrupção dentro de segmento selado. No cotidiano: a última página do caderno, ainda sendo escrita; rasgar o rascunho incompleto é diferente de arrancar página antiga.

*Primeira aparição: capítulo 7 — HRKL v6: o passado ganha contrato.*

### causalidade / pais

Os “pais” de um episódio são referências explícitas aos antecedentes declarados; a cadeia causal mínima explica o que sustentou uma decisão, sem prometer provar causa física. Vizinhança no tempo e similaridade não são dependência declarada. No cotidiano: citar no despacho os documentos que fundamentaram a decisão, em vez de dizer “foi logo depois, então foi por causa”.

*Primeira aparição: capítulo 13 — As views: lembrar sem tomar o lugar da história.*

### ChaCha20-Poly1305 / cifra em repouso

Algoritmo de cifra autenticada usado para cifrar conteúdo gravado em disco (“em repouso”), com chaves por agente. Na v4, cifra em repouso e replicação juntas são recusadas na configuração, por não estarem sustentadas ao mesmo tempo. No cotidiano: o cofre da sala de arquivo — protege o papel guardado, não o papel na mesa durante o uso.

*Primeira aparição: capítulo 14 — A fronteira entre cálculo, segurança e serviço.*

### checkpoint

Estado derivado salvo com a posição até onde ele foi construído, para acelerar a partida sem reler tudo. Não vira fonte de verdade: sem checkpoint válido, a view reconstrói por replay; a convenção de corte (último aplicado ou próximo) viaja junto. No cotidiano: o marcador de página com anotação do capítulo — ajuda a retomar, mas o livro continua sendo o livro.

*Primeira aparição: capítulo 4 — O código muda com o terreno.*

### checksum

Valor de conferência calculado sobre bytes para detectar corrupção acidental. Detecta inconsistência; quem altera os bytes pode recalcular o checksum, por isso ele não autentica autor. No cotidiano: o dígito verificador do CPF pega erro de digitação, não prova quem digitou.

*Primeira aparição: capítulo 14 — A fronteira entre cálculo, segurança e serviço.*

### CLI

Interface de linha de comando: ferramenta de terminal para inspecionar logs e segmentos, verificar dados e reconstruir views. No cotidiano: o balcão de atendimento técnico, em vez da vitrine — comandos diretos, sem enfeite.

*Primeira aparição: capítulo 14 — A fronteira entre cálculo, segurança e serviço.*

### codec canônico

Regra única e declarada de transformar o registro lógico em bytes (e de volta), para que identidades e hashes sejam comparáveis entre representações. Sem codec comum, o mesmo conteúdo gera bytes diferentes e a conferência quebra. No cotidiano: preencher o formulário sempre no mesmo formato de data — 01/02 não pode ser janeiro num lugar e fevereiro noutro.

*Primeira aparição: capítulo 7 — HRKL v6: o passado ganha contrato.*

### comando × evento

Comando pede uma ação e pode ser recusado; evento registra algo admitido como ocorrido no sistema. Receber pedido de aprovação não é aprovar. No cotidiano: protocolar o requerimento não é ter o benefício concedido.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

### compactação de segmentos

Reorganizar segmentos selados para reduzir espaço e custo de leitura, sem mudar a história lógica. No livro é defeito provado ainda pendente na v4.1.0 (issue #53) — e não se confunde com empacotar RAW em PACKED nem com a compactação LSM dos ensaios do memorial. No cotidiano: reorganizar as caixas do arquivo morto sem jogar fora nenhum documento.

*Primeira aparição: capítulo 11 — O que a v6 não pode fingir.*

### completude

Propriedade de nada relevante estar faltando — distinta de integridade: todos os arquivos entregues podem estar corretos e ainda faltar a folha decisiva. Prova de inclusão não prova completude. No cotidiano: receber o processo com todas as páginas íntegras, menos justamente a da aprovação.

*Primeira aparição: capítulo 9 — A árvore que prova apenas o que promete.*

### consenso

Acordo entre réplicas sobre uma única história confirmada, mesmo com falhas e partições de rede. Dois processos se dizendo líderes não demonstram duas decisões comprometidas — o que importa é a história confirmada. No cotidiano: a ata só vale quando a maioria assina a mesma versão.

*Primeira aparição: capítulo 14 — A fronteira entre cálculo, segurança e serviço.*

### consistência (transacional)

A transação preserva as regras que foram escritas — não as que se esperava que o software adivinhasse. No cotidiano: o caixa fecha o dia respeitando as regras do livro-caixa; regra que ninguém escreveu não é conferida.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

### corpus

Conjunto de documentos sobre o qual a busca é medida e executada. Benchmark e recall só significam algo com corpus, métrica e filtros declarados. No cotidiano: dizer “achei rápido” sem dizer se procurou numa gaveta ou no arquivo inteiro.

*Primeira aparição: capítulo 4 — O código muda com o terreno.*

### crate

Unidade de compilação e de responsabilidade em Rust: biblioteca ou binário com fronteiras declaradas. No workspace do HeraclitusDB, fronteira de crate é fronteira de responsabilidade. No cotidiano: cada setor da repartição com sua atribuição escrita — o protocolo não faz o trabalho do arquivo.

*Primeira aparição: capítulo 3 — De C para Rust: a mudança que mudou o método.*

### CRC-32C

Código de conferência de 32 bits gravado no cabeçalho de cada registro do HRKL v6, cobrindo tamanho, LSN, relógio e conteúdo. Detecta corrupção acidental; quem altera bytes pode recalcular o CRC, logo não autentica autor. No cotidiano: o lacre numerado da encomenda — mostra violação grosseira, mas quem tem lacres novos troca o lacre.

*Primeira aparição: capítulo 5 — O índice não pode mandar no passado.*

### cross-encoder / re-ranking

Segunda etapa de ordenação: um modelo lê pergunta e documento juntos e reordena os candidatos que a primeira busca trouxe. É outro critério, versionável quando influencia decisão reproduzível. No cotidiano: primeiro separar vinte currículos por palavra-chave; depois ler os vinte com calma e reordenar.

*Primeira aparição: capítulo 13 — As views: lembrar sem tomar o lugar da história.*

### crypto-shredding

Apagar conteúdo destruindo a chave que o cifra: os bytes permanecem no log, mas o ciphertext fica ilegível, sem quebrar as provas sobre o registro. Cópias, caches e exportações precisam de inventário antes de qualquer promessa de apagamento. No cotidiano: triturar a única chave do cofre em vez de demolir o prédio — mas só funciona se não houver cópia da chave.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

### cursor

Marcador de posição de leitura de um consumidor (por exemplo, até onde o Sentinel já analisou). Cursor feito para um tenant, apresentado por outro, não carrega as permissões do primeiro. No cotidiano: o marcador de página é seu; pegar o marcador alheio não lhe dá o livro alheio.

*Primeira aparição: capítulo 24 — O benchmark que diz não, a auditoria que não pede licença.*

## D

### deduplicação

Reconhecer repetição pela identidade da operação e não aplicar o efeito duas vezes. A retenção das chaves importa: chave esquecida permite duplicação tardia. No cotidiano: o protocolo que reconhece “este requerimento já entrou, número tal” em vez de abrir um segundo processo igual.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

### Delta Lake / Iceberg (formatos de tabela)

Formatos de tabela sobre arquivos colunares que organizam versões e metadados de um lakehouse. No livro, a exportação Parquet/Iceberg/Delta foi verificada em 20.000.000 de linhas — contagem conferida, o que prova contagem, não equivalência semântica completa. No cotidiano: o fichário que sabe qual versão da planilha vale para cada data.

*Primeira aparição: capítulo 11 — O que a v6 não pode fingir.*

### determinismo

Mesmas entradas e condições declaradas produzem o mesmo resultado. Consultar serviço externo mutável ou reexecutar modelo de linguagem quebra a garantia se a dependência não for registrada. No cotidiano: a mesma receita, com os mesmos ingredientes e forno, dá o mesmo bolo — trocar o forno sem anotar muda a conversa.

*Primeira aparição: capítulo 13 — As views: lembrar sem tomar o lugar da história.*

### digest físico × raiz lógica

O digest físico resume os bytes de uma representação e muda com a compressão; a raiz lógica resume a sequência canônica de registros, sem depender da divisão em blocos. RAW e PACKED equivalentes conservam a raiz e diferem no digest. No cotidiano: o mesmo livro em capa dura e brochura pesa diferente, mas o texto é o mesmo.

*Primeira aparição: capítulo 7 — HRKL v6: o passado ganha contrato.*

### durabilidade

O que sobrevive a qual falha, em qual configuração: processo morto, reinício abrupto e perda de energia são camadas diferentes. A fronteira de confirmação precisa ser declarada antes da falha. No cotidiano: “guardado” pode ser na gaveta, no cofre ou no cofre de outro prédio — cada um sobrevive a um desastre diferente.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

## E

### embedding

Representação numérica (vetor) de um conteúdo, produzida por um método ou modelo numa versão, com normalização declarada; no `Episode` é opcional. Documentos próximos no espaço vetorial são candidatos a leitura, não parentes administrativos. No cotidiano: transformar cada livro num ponto num mapa de assuntos — pontos vizinhos tratam de temas parecidos, sem serem o mesmo livro.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

### entrega pelo menos uma vez

Contrato de transporte em que a mensagem pode ser entregue mais de uma vez, e a idempotência do destino impede efeito duplicado. É o desenho do Carontes, em vez de prometer “exatamente uma vez” sem dizer em qual fronteira. No cotidiano: o carteiro pode tocar duas vezes; quem assina reconhece que é a mesma encomenda.

*Primeira aparição: capítulo 15 — Carontes: a ponte que não toma o lugar do destino.*

### Episode (episódio)

Unidade lógica do log no `heraclitus-core`: identificador, relógio lógico híbrido, agente, sessão, tipo, conteúdo, embedding opcional, atributos, pais e validade. Índices e views derivam dele. No cotidiano: cada lançamento completo do diário de bordo, com data, autor e referência ao lançamento anterior.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

### esquema (schema) e sua versão

Contrato de campos, tipos, unidades e convenções de um registro, com versão. Bytes sem semântica são número sem unidade: 100 em reais, centavos ou por cento? Campo que virou obrigatório não nasce preenchido no passado. No cotidiano: a ficha antiga sem o campo novo não ganha o dado por mágica ao ser relida.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

### estado

Representação de algo num recorte: a beneficiária conhecida agora, por exemplo. Estado responde “qual é o valor agora?”; histórico responde “como chegamos aqui?”. No cotidiano: a foto de hoje não conta o álbum inteiro.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

### ETL

Extrair, transformar e carregar dados de uma fonte para outra. No workspace há ferramentas de ETL de dados abertos — presença no workspace não é integração operada. No cotidiano: mudar os arquivos de uma repartição para outra, traduzindo o formato das fichas no caminho.

*Primeira aparição: capítulo 12 — Quarenta e um membros, uma única fonte de verdade.*

### EVA / EVA-Mind

Interlocutora do livro e projeto próprio de IA (“Entidade Virtual de Apoio”), anterior a esta obra. Propõe, questiona e ajuda a executar sob registro; não é consciência substituta nem testemunha dos fatos — fonte técnica é código, histórico e medição. No cotidiano: a colega que pergunta “onde está a prova?” não assina o relatório por você.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

### event-sourced (orientado a eventos)

Domínio em que o estado é reconstruído a partir dos eventos registrados, em vez de guardado como linha atual que se sobrescreve. No livro, Case Management e Content Hub são domínios assim, atrás da feature `soc`. No cotidiano: reconstruir o saldo relendo todos os lançamentos do extrato, em vez de confiar no saldo anotado a lápis.

*Primeira aparição: capítulo 12 — Quarenta e um membros, uma única fonte de verdade.*

## F

### failover

Passagem automática do papel de líder para outra réplica quando a atual cai. O modo padrão de replicação do livro não promete failover — dizer isso faz parte do contrato. No cotidiano: o vice que assume a reunião quando o presidente falta; sem vice designado, a reunião espera.

*Primeira aparição: capítulo 14 — A fronteira entre cálculo, segurança e serviço.*

### falta de memória (OOM)

Out of memory: o processo ou a máquina ficam sem RAM e algo é encerrado ou para de avançar. Foi o teto da primeira carga de 20 milhões, com índices residentes. No cotidiano: a mesa cheia de pastas até não caber a próxima — o trabalho para não por falta de arquivo, mas de mesa.

*Primeira aparição: capítulo 11 — O que a v6 não pode fingir.*

### fan-out

Espalhar uma consulta por várias partes (segmentos, nós) e juntar as respostas. A consulta ao índice de atributos faz fan-out pelos segmentos selados, usando bloom para pular os que não servem. No cotidiano: perguntar em todas as salas do arquivo em vez de uma só — e saber em quais nem vale entrar.

*Primeira aparição: capítulo 13 — As views: lembrar sem tomar o lugar da história.*

### feature (flag de compilação)

Interruptor de compilação que liga ou desliga uma capacidade no binário. Existir no repositório não é estar ligado: busca, grafo, SOC, agentes, tier, GPU e replicação dependem de feature e de configuração em runtime. No cotidiano: o carro pode ter o opcional no catálogo; o seu só tem se foi instalado e ligado.

*Primeira aparição: capítulo 3 — De C para Rust: a mudança que mudou o método.*

### fixture

Ambiente e estado inicial preparados de um experimento ou teste: alvo, binário, dados, permissões, limites, semente. Sem descrever a fixture, não se distingue mérito do mecanismo de acidente da bancada. No cotidiano: o laboratório montado do mesmo jeito para cada repetição do experimento.

*Primeira aparição: capítulo 24 — O benchmark que diz não, a auditoria que não pede licença.*

### fsync

Chamada do Linux que força os dados do cache para o disco e só retorna quando a sincronização termina, conforme sistema e dispositivo. É a fronteira de durabilidade do livro: o LSN confirmado só avança depois de fsync bem-sucedido, e falha de fsync envenena o motor em vez de fingir sucesso. No cotidiano: não basta deixar a carta na caixa; fsync é esperar o carimbo de postagem.

*Primeira aparição: capítulo 7 — HRKL v6: o passado ganha contrato.*

### fusão por posição recíproca (RRF)

Combinar listas de busca pela posição de cada item, não pela pontuação bruta: no código, a constante vale 60 e a primeira posição contribui 1/61. Somar pontuação textual com distância vetorial seria somar quilômetros com nota de restaurante. A sigla RRF aparece no memorial de ensaios. No cotidiano: juntar três listas de “melhores restaurantes” contando colocações, não notas de critérios diferentes.

*Primeira aparição: capítulo 13 — As views: lembrar sem tomar o lugar da história.*

## G

### gateway de agentes

Porteiro entre o modelo e os serviços que executam ações: avalia política, exige aprovação vinculada aos argumentos exatos e registra evidência. Modos: `Observe` só captura, `Shadow` avalia sem bloquear, `Enforce` leva o veredito à execução. No cotidiano: a portaria que confere crachá e destino — em modo sombra, ela só anota quem passaria.

*Primeira aparição: capítulo 12 — Quarenta e um membros, uma única fonte de verdade.*

### geração (de arquivo/segmento)

Versão física publicada de um segmento ou índice. Publicar é transação: escrever temporário, verificar, sincronizar, reconferir a raiz lógica e só então atualizar o manifesto; a coleta nunca remove a última geração verificada. No cotidiano: a nova edição do catálogo só substitui a antiga depois de conferida — e guarda-se um exemplar bom.

*Primeira aparição: capítulo 4 — O código muda com o terreno.*

### grafo causal

Estrutura de nós e ligações derivada dos pais declarados, para responder “o que levou a esta decisão?” e “o que esta correção pode afetar?”. Travessia tem profundidade declarada; referência não resolvida continua visível. No cotidiano: a árvore genealógica do processo — quem gerou quem, com os galhos faltantes marcados.

*Primeira aparição: capítulo 12 — Quarenta e um membros, uma única fonte de verdade.*

### gRPC / Protobuf

gRPC é o protocolo de chamadas entre serviços; Protobuf define os contratos de transporte (formatos das mensagens). No servidor, gRPC com Tonic convive com REST com Axum. No cotidiano: o formulário padronizado que dois setores usam para pedir serviço um ao outro, sem carta livre.

*Primeira aparição: capítulo 14 — A fronteira entre cálculo, segurança e serviço.*

## H

### hash (criptográfico)

Resumo de tamanho fixo calculado sobre bytes: mesmo conteúdo, mesmo hash; conteúdo diferente, hash diferente com probabilidade esmagadora. Não prova autoria nem verdade, e recalcular só prova algo se a referência vier de fonte confiável. No cotidiano: a impressão digital identifica a pessoa, não diz se ela falou a verdade.

*Primeira aparição: capítulo 4 — O código muda com o terreno.*

### HLC (relógio lógico híbrido)

Inteiro de 64 bits que combina tempo físico e contador lógico: milissegundos deslocados de 16 bits, contador nos bits inferiores. Mantém ordem mesmo se o relógio de parede parar ou recuar; carimbo remoto muito adiantado empurra o relógio lógico para a frente — não há teto de desvio que o rejeite. No cotidiano: numerar as fotos pela data e, nas do mesmo minuto, por uma sequência — sem fingir que a câmera estava certa.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

### HMAC

Código de autenticação calculado com segredo compartilhado. No Carontes, pseudonimiza o identificador do titular: reduz exposição direta, mas quem controla o segredo reproduz a transformação — não é anonimização. No cotidiano: trocar o nome por um apelido com chave; quem tem a chave reconhece a pessoa.

*Primeira aparição: capítulo 15 — Carontes: a ponte que não toma o lugar do destino.*

### HNSW

Índice vetorial aproximado em grafo de camadas (“mundos pequenos navegáveis”): visita parte do grafo para achar vizinhos próximos depressa, podendo perder vizinhos que a busca exata encontraria. Parâmetros mudam memória, candidatos e qualidade (recall). No cotidiano: procurar um endereço pulando de bairro em bairro por atalhos conhecidos, em vez de varrer rua por rua — rápido, sem garantia de achar o mais perto.

*Primeira aparição: capítulo 4 — O código muda com o terreno.*

### HRKL

Heraclitus Record-Keeping Log: formato persistente do log, cuja versão 6 define registros, segmentos, manifestos, representações RAW/PACKED, integridade e compatibilidade. A identidade lógica sobrevive à mudança de representação física. No cotidiano: o padrão de encadernação e numeração do livro-caixa, igual em qualquer gráfica.

*Primeira aparição: capítulo 6 — Búzios, o mar e o formato.*

### HSM / PKCS#11

HSM é hardware que guarda chaves privadas e assina sem expô-las; PKCS#11 é a interface padrão para falar com ele. No livro existe a fronteira, mas o caminho de assinatura retorna “não suportado” até o provedor homologado ser ligado e qualificado. HSM protege a chave, não conhece a legitimidade do ato. No cotidiano: o cofre com a chave do cartório — não decide se o documento devia ser assinado.

*Primeira aparição: capítulo 14 — A fronteira entre cálculo, segurança e serviço.*

### HUME

Trio de infraestrutura de execução colunar do workspace: `hume-kernel` (buffers e vetores, dependência real), `hume-ir` (expressões em SSA) e `hume-sketches` (resumos probabilísticos), estes dois sem consumidor no snapshot descrito. Consultas SQL não passam pelo seu JIT. No cotidiano: a oficina de ferramentas da casa — algumas em uso diário, outras guardadas para um serviço futuro.

*Primeira aparição: capítulo 12 — Quarenta e um membros, uma única fonte de verdade.*

## I

### idempotência

Repetir uma operação com a mesma identidade, nas condições definidas, sem acrescentar outro efeito. Mesma chave com conteúdo diferente é conflito de identidade, não duplicata inocente; gerar chave nova a cada tentativa destrói a proteção. No cotidiano: apertar de novo o botão do elevador não chama dois elevadores — desde que seja o mesmo botão, do mesmo andar.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

### índice

Estrutura derivada que acelera a leitura — atalho, não autoridade. Se não cobriu a faixa relevante, a resposta honesta é “não sei”, não “não existe”. Derivado inválido é recusado e reconstruído por replay. No cotidiano: o índice remissivo do livro acelera a procura; faltar no índice não prova que o assunto não está no texto.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

### índice de atributos

Índice que resolve campo e valor para os LSNs correspondentes, selando segmentos imutáveis em disco com bloom, índice esparso e CRC próprio. É ele que responde à consulta da chave de idempotência a cada append. No cotidiano: a ficha por assunto que aponta as páginas — agora guardada em caixas seladas, não só na memória do arquivista.

*Primeira aparição: capítulo 5 — O índice não pode mandar no passado.*

### índice esparso

Índice que guarda só algumas chaves de referência, para pular direto à vizinhança certa e varrer pouco. Fica em RAM junto com cabeçalho e bloom. No cotidiano: as abas laterais da agenda telefônica — não listam todo mundo, só marcam onde cada letra começa.

*Primeira aparição: capítulo 5 — O índice não pode mandar no passado.*

### índice textual / postings

Índice invertido de texto: para cada termo, a lista de documentos onde ele aparece (postings, comprimidos e com saltos), pontuada por BM25. No cotidiano: o índice remissivo ao contrário — da palavra para as páginas, não da página para as palavras.

*Primeira aparição: capítulo 13 — As views: lembrar sem tomar o lugar da história.*

### índices em disco

Correção decisiva da v4.1.0: em vez de manter índices inteiros em RAM (cerca de 880 bytes por registro, teto que estourou a carga de 20 milhões), selar segmentos em disco e manter em RAM só cabeçalho, esparsos e bloom. A carga fechou com RAM do servidor entre 0,87 e 1,20 GB. No cotidiano: tirar o arquivo inteiro da mesa e deixar só o fichário de consulta.

*Primeira aparição: capítulo 11 — O que a v6 não pode fingir.*

### integridade do registro

Propriedade de o registro não ter sido alterado segundo o mecanismo de verificação. Não é verdade do mundo: o log demonstra o que foi registrado, não que o evento aconteceu como descrito. No cotidiano: o lacre íntegro prova que a caixa não foi aberta; não prova que o conteúdo declarado estava dentro.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

### invariante

Regra que precisa permanecer verdadeira em qualquer execução válida — por exemplo, nunca remover a última geração verificada capaz de reconstruir o segmento. Teste adversarial formula o invariante antes do payload. No cotidiano: a regra “o caixa nunca fecha negativo” vale em dia bom e em dia de crise.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

### isolamento (transacional)

Governa a interferência entre transações concorrentes: o que uma enxerga do trabalho inacabado da outra. No cotidiano: duas pessoas editando o mesmo cadastro sem ver o rascunho uma da outra até salvar.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

## J

### JSON / JSONB / JSONL

JSON é o formato textual de dados por chave e valor; JSONB é a forma binária do PostgreSQL, usada nas imagens anterior/posterior da outbox; JSONL guarda um JSON por linha, formato da fila persistente do Carontes. Flexibilidade sem versão de esquema produz formatos divergentes. No cotidiano: a ficha preenchida à mão (JSON), a mesma ficha arquivada em formato de máquina (JSONB) e o caderno com uma ficha por linha (JSONL).

*Primeira aparição: capítulo 15 — Carontes: a ponte que não toma o lugar do destino.*

## K

### kill -9 (encerramento forçado)

Matar o processo imediatamente, sem chance de limpeza. Mantém sistema operacional e caches vivos — é uma camada de interrupção, diferente de reinício abrupto e de perda de energia. A carga de 20 milhões sobreviveu a ele sem perda nem duplicação. No cotidiano: desligar o computador da tomada do programa, mas não da parede.

*Primeira aparição: capítulo 24 — O benchmark que diz não, a auditoria que não pede licença.*

## L

### lakehouse

Arquitetura que junta armazenamento barato de arquivos colunares com organização de tabela (versões, metadados), via formatos como Parquet com Iceberg/Delta. No livro é destino de exportação e tier, não a fonte canônica. No cotidiano: o galpão bem organizado com fichário de versões — arquivo, não cartório.

*Primeira aparição: capítulo 12 — Quarenta e um membros, uma única fonte de verdade.*

### latência, percentil e vazão

Latência é quanto uma operação demora; percentil diz, por exemplo, o tempo abaixo do qual ficam 99% das operações; vazão é quantas operações por unidade de tempo. Média sozinha esconde a cauda lenta. No cotidiano: não basta o ônibus “demorar 20 minutos em média” se um em cada cem demora duas horas.

*Primeira aparição: capítulo 4 — O código muda com o terreno.*

### little-endian

Ordem de bytes em que o menos significativo vem primeiro, declarada explicitamente no formato HRKL v6 em vez de copiar a memória de uma struct para o disco. No cotidiano: escrever a data sempre dia-mês-ano, combinado antes, para ninguém ler ao contrário.

*Primeira aparição: capítulo 7 — HRKL v6: o passado ganha contrato.*

### log

Sequência que conserva entradas numa ordem definida — no HeraclitusDB, a fonte canônica da história. Não confundir com log de mensagens de erro: aqui, log é o próprio registro histórico. No cotidiano: o diário de bordo numerado, não os bilhetes soltos da tripulação.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

### log shipping

Replicação em que o líder envia as entradas do log e as réplicas aplicam na ordem, com catch-up anti-entropy para quem atrasou. É o modo padrão descrito, de líder único e sem promessa de failover. No cotidiano: a matriz manda as páginas novas do livro-caixa e as filiais copiam na ordem.

*Primeira aparição: capítulo 14 — A fronteira entre cálculo, segurança e serviço.*

### LSM (compactação LSM)

Log-Structured Merge-tree: desenho de armazenamento que escreve em sequência e reorganiza (compacta) os dados depois, tema de ensaio do memorial que originou a atenção aos segmentos selados. O livro não apresenta o HeraclitusDB como um LSM; a compactação de segmentos dele é pendência própria. No cotidiano: anotar tudo num caderno corrido e, de tempos em tempos, passar a limpo organizando por assunto.

*Primeira aparição: capítulo 27 — Memorial dos ensaios — artigos que viraram código.*

### LSN

Log Sequence Number: posição de um registro naquele log — e só naquele; LSN 20 de um serviço não é posterior ao 19 de outro. Diz o que uma projeção já consumiu e a ordem de admissão; não revela ocorrência no mundo nem causa e efeito. O LSN confirmado só avança após fsync. No cotidiano: o número da senha na fila daquele balcão — não vale na fila do banco ao lado.

*Primeira aparição: capítulo 5 — O índice não pode mandar no passado.*

## M

### manifesto

Arquivo que declara o que é oficial: quais segmentos e gerações compõem o log ou o backup. Arquivo novo na estante não é pasta oficial até o manifesto dizer que é. No cotidiano: o inventário assinado da mudança — caixa sem constar no inventário é caixa perdida, não caixa extra.

*Primeira aparição: capítulo 7 — HRKL v6: o passado ganha contrato.*

### manifold / geometria de produto

Espaço geométrico com forma própria (hiperbólica, esférica, euclidiana) onde representações podem viver; a geometria de produto combina espaços para representações compostas. Fornece distâncias aos índices vetoriais — não prova que os dados tenham aquela forma ideal. No cotidiano: medir distância no mapa plano ou no globo dá números diferentes; escolher o mapa é uma premissa, não um fato.

*Primeira aparição: capítulo 12 — Quarenta e um membros, uma única fonte de verdade.*

### materialização

Conservar um resultado derivado como estrutura consultável, mantendo o vínculo com a sequência de entrada e a regra que o produziu. Sem o vínculo, reconstruir gera valor correto agora e não explica o mostrado ontem. No cotidiano: a ficha-resumo sobre a pasta, com a data e a regra do resumo escritas nela.

*Primeira aparição: capítulo 13 — As views: lembrar sem tomar o lugar da história.*

### MCP

Model Context Protocol: protocolo pelo qual modelos de linguagem chamam ferramentas e serviços. No gateway de agentes há um proxy MCP entre o modelo e quem executa, para a política ficar no caminho. No cotidiano: o balcão único onde o assistente pede serviços, em vez de entrar direto em cada sala.

*Primeira aparição: capítulo 25 — O agente precisa provar o que fez.*

### memtable

Estrutura em memória com a cauda recente acima do watermark, para quem gravou conseguir ler a própria escrita combinando cauda e materializado, deduplicando por LSN. No cotidiano: as anotações do dia ainda na mesa, consultadas junto com o arquivo já organizado.

*Primeira aparição: capítulo 12 — Quarenta e um membros, uma única fonte de verdade.*

### Merkle, árvore de / prova de inclusão

Árvore de hashes que resume muitos registros numa raiz; a prova de inclusão carrega os “irmãos” do caminho e mostra que um registro pertence ao conjunto daquela raiz. Não prova completude nem verdade, e a raiz precisa vir de referência confiável. No HRKL v6, o último nó de nível ímpar é promovido, não duplicado. No cotidiano: a lista de presença resumida num código único — dá para provar que um nome estava na lista sem mostrar a lista inteira.

*Primeira aparição: capítulo 7 — HRKL v6: o passado ganha contrato.*

### migração de formato

Passar a história de uma representação física para outra provando equivalência — conteúdo, ordem e contagem — antes de publicar a nova geração. Ter sido produzido pelo mesmo programa não é certificado. No cotidiano: recopiar o livro-caixa antigo conferindo página por página antes de aposentar o original.

*Primeira aparição: capítulo 6 — Búzios, o mar e o formato.*

### MVCC

Controle de concorrência multiversão: o banco mantém versões internas para transações concorrentes e reutiliza o espaço quando deixam de ser necessárias. Isso não é retenção histórica com contexto de domínio — nem impede auditoria por desenho da aplicação. No cotidiano: rascunhos simultâneos do mesmo documento durante a reunião, jogados fora depois que a ata fecha.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

## N

### namespace

Espaço de nomes que separa conjuntos: no cabeçalho do arquivo HRKL, impede transplante silencioso de segmento entre bases. No cotidiano: o nome da repartição no carimbo — folha de outro órgão não entra no processo sem ser notada.

*Primeira aparição: capítulo 7 — HRKL v6: o passado ganha contrato.*

### NUMA

Arquitetura em que o acesso à memória tem custo diferente conforme o processador e o banco de memória. É contrato de plataforma Linux citado entre as primitivas de desempenho — medir no hardware certo faz parte da promessa. No cotidiano: a estante ao lado da mesa e a do outro andar guardam o mesmo papel com tempos diferentes.

*Primeira aparição: capítulo 12 — Quarenta e um membros, uma única fonte de verdade.*

## O

### object storage

Armazenamento de objetos (arquivos endereçados por chave) em serviço ou nuvem, destino do tier frio com recibos. Disponibilidade e integridade são compromissos diferentes: arquivo identificado mas indisponível também impede reconstruir. No cotidiano: o galpão terceirizado com recibo de cada caixa — recibo não abre a porta se o galpão fechar.

*Primeira aparição: capítulo 14 — A fronteira entre cálculo, segurança e serviço.*

### oráculo (de teste)

Observação independente que decide se o contrato foi violado — por exemplo, um contador no destino consultado antes e depois, em vez da palavra “negado” na tela. Se o oráculo só consulta a projeção defeituosa, repete o erro com carimbo de independência. No cotidiano: conferir o saldo no extrato do banco, não na palavra de quem gastou.

*Primeira aparição: capítulo 18 — A discussão como método de engenharia.*

### orçamento global de memória

Teto coordenado de RAM entre todos os componentes — escrita, análises, kernels, índices, views. Na v4.1.0 ele não existe como coordenação global: é um dos quatro grandes defeitos pendentes da issue #53; limite por sessão não é isolamento absoluto. No cotidiano: cada setor com sua cota de papel, mas ninguém contando o estoque da repartição inteira.

*Primeira aparição: capítulo 11 — O que a v6 não pode fingir.*

### outbox transacional

Caixa de saída gravada na mesma transação da alteração de origem: ou as duas coisas acontecem, ou nenhuma. O Carontes lê as linhas pendentes, entrega ao destino e só remove depois da confirmação; falha permanente fica marcada com motivo. Não é leitura de WAL. No cotidiano: deixar a cópia na bandeja de saída no mesmo ato de assinar — nunca assinar e “depois eu lembro de enviar”.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

### ownership (posse, Rust)

Em Rust, cada valor tem um dono; transferir a posse e emprestar seguem regras verificadas em compilação, com lifetimes declarando por quanto tempo uma referência vale. Reduz classes de erro de memória e concorrência, sem eliminar desenho ruim. No cotidiano: cada pasta tem um responsável nomeado; passar a pasta é ato registrado, não empréstimo esquecido.

*Primeira aparição: capítulo 3 — De C para Rust: a mudança que mudou o método.*

## P

### PACKED / RAW

Duas representações físicas do HRKL v6: RAW guarda os registros em disposição direta; PACKED empacota/comprime blocos. Compactar pode reduzir espaço, não pode mudar o significado — equivalentes conservam a raiz lógica. No cotidiano: o mesmo arquivo em caixa aberta ou a vácuo; o conteúdo é o mesmo, o volume não.

*Primeira aparição: capítulo 7 — HRKL v6: o passado ganha contrato.*

### pais (dependências declaradas)

Ver causalidade: referências explícitas de um episódio aos antecedentes que o sustentam. Pais vazios podem ser acontecimento inicial, fonte externa ou integração que não capturou relações — não é resposta única. No cotidiano: a ficha sem “processo de origem” pode ser a primeira, ou pode ser falha de preenchimento.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

### partição de rede

Situação em que grupos de nós param de se enxergar. No consenso, a maioria confirma e a minoria aguarda — anunciar confirmação inexistente viola o contrato. No cotidiano: dois ramais sem comunicação não podem aprovar o mesmo gasto cada um por si.

*Primeira aparição: capítulo 14 — A fronteira entre cálculo, segurança e serviço.*

### payload

Conteúdo útil de uma mensagem ou registro, fora cabeçalhos e metadados. Payload hostil é conteúdo feito para atacar quem o processa — inclusive instrução embutida em documento recuperado. No cotidiano: a carga do caminhão, separada da nota fiscal que a acompanha.

*Primeira aparição: capítulo 12 — Quarenta e um membros, uma única fonte de verdade.*

### PKI / ICP-Brasil / X.509 / CMS

Infraestrutura de chaves públicas: certificados X.509 ligam chaves a identidades sob autoridades; CMS é formato de mensagens assinadas; ICP-Brasil é a infraestrutura oficial brasileira, cujas âncoras não vêm instaladas no sistema. Testes com PKI sintética não provam interoperabilidade com autoridade real. No cotidiano: a rede de cartórios que reconhece assinaturas — reconhecer a rede não é ter a assinatura conferida.

*Primeira aparição: capítulo 14 — A fronteira entre cálculo, segurança e serviço.*

### política (de autorização)

Regras versionadas que decidem permitir, negar ou exigir humano, avaliadas sobre principal, ação e argumentos exatos. Explicação persuasiva do modelo não promove proposta a execução. No cotidiano: o regimento interno que diz quem pode autorizar o quê — discurso bonito não muda o regimento.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

### principal (identidade)

Identidade derivada de credencial validada, à qual política e evidência se referem — pessoa, serviço ou agente. Nome informado serve para correlação, não é o principal. No cotidiano: o número do crachá conferido na portaria, não o apelido que a pessoa usa.

*Primeira aparição: capítulo 20 — NietzscheDB, o irmão que pensa em outra direção.*

### projeção

Cálculo derivado que, a partir das entradas do log, produz uma leitura útil — estado atual, índice, tela. Pode mudar quando a regra muda e deve ser reconstruível; não toma o lugar da história. No cotidiano: o resumo do processo na capa — útil para atender, mas quem prova é o processo inteiro.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

### proveniência

Origem e percurso da informação: quem produziu, por onde passou, com qual contexto foi usada numa decisão. Referências ao fim de um resumo não garantem apoio a cada frase. No cotidiano: a cadeia de custódia da prova — cada mão que tocou, registrada.

*Primeira aparição: capítulo 2 — O rio não é uma tabela.*

### pseudonimização

Trocar identificador direto por um substituto reversível por quem tem a chave ou o segredo (por exemplo, HMAC). Reduz exposição, não é anonimização irreversível. No cotidiano: chamar o paciente pelo número da senha — a recepção sabe quem é.

*Primeira aparição: capítulo 15 — Carontes: a ponte que não toma o lugar do destino.*

## Q

### qualificação

Juntar evidências do tamanho das promessas: mecanismo implementado, testado, medido no ambiente declarado e operado são degraus diferentes. Inconclusivo não conta como aprovação. No cotidiano: ter a receita, ter cozinhado uma vez e servir no restaurante são três afirmações distintas.

*Primeira aparição: capítulo 9 — A árvore que prova apenas o que promete.*

### quarentena (de ingestão)

Guardar separado, fora do histórico confirmado, o que ainda não se compreende — formato novo, campo estranho — para investigar sem fabricar fato nem descartar pista. No cotidiano: a caixa de “correspondência a identificar” em vez de jogar fora ou arquivar no processo errado.

*Primeira aparição: capítulo 15 — Carontes: a ponte que não toma o lugar do destino.*

### quórum / maioria

Número mínimo de réplicas que precisam concordar para confirmar uma decisão no consenso — em geral, mais da metade. Sem quórum, aguarda-se; não se anuncia confirmação. No cotidiano: a deliberação só vale com maioria presente e assinando a mesma ata.

*Primeira aparição: capítulo 14 — A fronteira entre cálculo, segurança e serviço.*

## R

### Raft (OpenRaft)

Algoritmo de consenso em que um líder propõe entradas e a maioria confirma uma única história. No HeraclitusDB aparece atrás da feature `replication` (OpenRaft), exercitado com três nós; o modo padrão continua log shipping de líder único, a autenticação entre nós é pendência da issue #53 e índice Raft não é LSN de episódio. No cotidiano: o presidente da mesa só registra a decisão quando a maioria assina a mesma ata.

*Primeira aparição: capítulo 11 — O que a v6 não pode fingir.*

### RAG

Retrieval-Augmented Generation: recuperar documentos e entregá-los como contexto a um modelo de linguagem para gerar a resposta. Contexto recuperado pode conduzir a conclusão em vez de sustentá-la — priming — e conteúdo recuperado é dado, não autoridade. No cotidiano: deixar o aluno consultar a biblioteca na prova — a resposta continua precisando conferir a fonte.

*Primeira aparição: capítulo 27 — Memorial dos ensaios — artigos que viraram código.*

### recall (cobertura)

Fração dos vizinhos da referência exata que a busca aproximada recuperou, sob mesma métrica e filtros. Nove de dez não é “noventa por cento de decisões certas”. No cotidiano: de dez livros certos na estante, quantos a busca trouxe — não quantas respostas estavam certas.

*Primeira aparição: capítulo 4 — O código muda com o terreno.*

### reducer

Função que recebe estado e entrada e produz o próximo estado, aplicada evento a evento no replay de uma view. Se consulta serviço mutável, a dependência precisa ser registrada ou eliminada. No cotidiano: atualizar o saldo lançamento a lançamento, sempre pela mesma regra.

*Primeira aparição: capítulo 13 — As views: lembrar sem tomar o lugar da história.*

### regressão (teste de)

Teste que guarda uma lição: reproduz um defeito já corrigido para ele não voltar em silêncio — como o que altera um bit em segmento selado e espera recusa de abertura. No cotidiano: a lista de conferência criada depois do erro, para o erro não se repetir na próxima mudança de turno.

*Primeira aparição: capítulo 8 — A recuperação tem que saber parar.*

### relógio de parede

Hora do relógio comum, sempre com origem declarada: data da fonte, recepção do conector e carimbo do servidor são três fontes diferentes. Guardar sem origem cria falsa uniformidade. No cotidiano: três relógios na parede marcando horas diferentes — importa saber qual foi lido.

*Primeira aparição: capítulo 7 — HRKL v6: o passado ganha contrato.*

### replay

Reaplicar os eventos do log, na ordem e até um corte declarado, para reconstruir uma projeção ou índice. Replay não executa efeitos: reaplicar a história não reenvia avisos antigos. No cotidiano: reler o diário inteiro para remontar a ficha — sem telefonar de novo para todo mundo citado.

*Primeira aparição: capítulo 5 — O índice não pode mandar no passado.*

### replicação

Manter cópias do log em outros nós para disponibilidade e leitura, sob contrato declarado: modo padrão log shipping sem failover, ou consenso Raft atrás de feature. Confirmar não é estar disponível em toda projeção. No cotidiano: cópias do livro-caixa nas filiais — cada uma precisa dizer até que página copiou.

*Primeira aparição: capítulo 10 — O Amazonas no mapa do código.*

### REST / HTTP / 202 Accepted

REST é o estilo de serviço web por recursos e verbos HTTP. O `202 Accepted` do Carontes significa que a fila local aceitou e persistiu o evento — não que o HeraclitusDB já o confirmou. No cotidiano: o protocolo de recebimento da portaria não é a decisão do setor de destino.

*Primeira aparição: capítulo 14 — A fronteira entre cálculo, segurança e serviço.*

### retenção

Por quanto tempo e sob qual finalidade dados, chaves de deduplicação e evidências são guardados. Histórico append-only não autoriza retenção ilimitada; chave de idempotência esquecida permite duplicação tardia. No cotidiano: o prazo de guarda do arquivo — nem jogar fora cedo demais, nem guardar tudo para sempre.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

### retificação

Correção explicitamente registrada como novo acontecimento que identifica o registro corrigido, os campos e a justificativa. O original continua examinável e a projeção atual mostra o novo por regra declarada. No cotidiano: a errata publicada, em vez de reimprimir o jornal fingindo que saiu certo.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

### revogação

Invalidar credencial, certificado ou permissão antes do prazo. Importam o instante e o motivo, e o intervalo entre verificar e usar é onde a revogação se perde. No cotidiano: o crachá cancelado precisa parar de abrir a porta na hora, não no fim do mês.

*Primeira aparição: capítulo 9 — A árvore que prova apenas o que promete.*

### RPO / RTO

RPO: quanto dado se pode perder, medido em tempo ou posição. RTO: quanto se pode demorar para restabelecer a capacidade definida — o cronômetro só para quando a consulta volta a responder certo, incluindo reconstruir índices. No cotidiano: quantas páginas do caderno podem faltar e em quanto tempo a repartição volta a atender.

*Primeira aparição: capítulo 26 — Confiança institucional, um caso simulado e a qualificação.*

## S

### SCD (dimensão de variação lenta)

Slowly Changing Dimension: técnica de modelagem analítica que guarda a versão anterior de uma dimensão em vez de sobrescrevê-la. No memorial, é a pré-história prática da ideia de que corrigir não é apagar. No cotidiano: manter o endereço antigo do cliente com a data da mudança, em vez de trocar e esquecer.

*Primeira aparição: capítulo 27 — Memorial dos ensaios — artigos que viraram código.*

### SDK

Kit de desenvolvimento: biblioteca cliente para um programa falar com o serviço pelo contrato certo — no livro, o cliente Rust comunica por gRPC. No cotidiano: o formulário e as instruções oficiais para pedir o serviço, em vez de carta improvisada.

*Primeira aparição: capítulo 12 — Quarenta e um membros, uma única fonte de verdade.*

### segmento

Pedaço delimitado do log em arquivo próprio, com cabeçalho, limites e LSN inicial. Segmentos menores devolveram ao append um custo que não depende do tamanho do passado. No cotidiano: o volume encadernado do diário — enche um, abre-se o próximo, sem reabrir os antigos.

*Primeira aparição: capítulo 4 — O código muda com o terreno.*

### segmento selado

Segmento fechado para escrita, com fechamento e verificação próprios. Corrupção dentro dele faz o motor recusar abrir e preservar os bytes — nunca cortar a história até parecer boa. Derivado selado inválido, ao contrário, é recusado e reconstruído. No cotidiano: o volume lacrado do arquivo; lacre rompido se investiga, não se relacra por cima.

*Primeira aparição: capítulo 7 — HRKL v6: o passado ganha contrato.*

### Sentinel / SOC

Plano derivado de segurança atrás da feature `soc`: normaliza eventos, aplica regras determinísticas (subconjunto de Sigma), correlaciona sinais em incidentes e propõe respostas sob política. Não é um SOC operado: executores reais e credenciais dependem do hospedeiro, e os executores do código são de bancada. No cotidiano: a sala de monitoramento que lê as câmeras — sem equipe e sem chave das portas, observa, não intervém.

*Primeira aparição: capítulo 11 — O que a v6 não pode fingir.*

### serialização

Transformar a estrutura lógica em sequência de bytes segundo o codec declarado, e o caminho inverso na leitura, conferindo CRC antes de confiar nos campos. No cotidiano: empacotar a mudança seguindo o inventário, para desempacotar na mesma ordem.

*Primeira aparição: capítulo 7 — HRKL v6: o passado ganha contrato.*

### Sigma (regras)

Formato aberto de regras de detecção de segurança. O Sentinel executa um subconjunto documentado e recusa o que não suporta — compilar retirando restrições em silêncio criaria outra regra com o mesmo nome. No cotidiano: a receita seguida só nos passos que a cozinha sabe fazer, declarando os que faltam.

*Primeira aparição: capítulo 25 — O agente precisa provar o que fez.*

### SIMD

Instruções do processador que aplicam a mesma operação a vários valores de uma vez. Laço que parece vetorizável não demonstra instrução específica em toda plataforma, e a ordem da soma em ponto flutuante pode mudar os últimos dígitos. No cotidiano: carimbar oito folhas de uma vez com o carimbo largo — se a mesa comportar o carimbo.

*Primeira aparição: capítulo 4 — O código muda com o terreno.*

### sketch probabilístico

Estrutura compacta que resume um fluxo enorme com erro controlado — contar e estimar sem guardar tudo. É o papel de `hume-sketches`, sem consumidor no snapshot descrito. No cotidiano: estimar a multidão contando por amostragem de quarteirões, declarando a margem.

*Primeira aparição: capítulo 16 — A engenharia não termina no manifesto.*

### snapshot

Foto de um estado num corte declarado, usada para retomar sem reler tudo. Snapshot antigo restaurado pode estar íntegro e velho demais: integridade interna não prova atualidade. No cotidiano: a foto da estante no mês passado prova como ela estava, não como está.

*Primeira aparição: capítulo 13 — As views: lembrar sem tomar o lugar da história.*

### SQL

Linguagem de consulta a dados relacionais e analíticos. No HeraclitusDB, analytics oferece SQL somente leitura sobre a tabela materializada `events`; nome plausível não cria coluna. No cotidiano: perguntar ao arquivo em frases padronizadas, só para ler, sem mexer nas pastas.

*Primeira aparição: capítulo 12 — Quarenta e um membros, uma única fonte de verdade.*

### SSA (atribuição única estática)

Forma intermediária em que cada valor é definido uma única vez, tornando dependências e uso antes da definição fáceis de verificar. É a representação de expressões do `hume-ir`, com tipos deliberadamente poucos. No cotidiano: cada número da conta ganha nome próprio e nunca muda no meio do cálculo.

*Primeira aparição: capítulo 16 — A engenharia não termina no manifesto.*

### supersessão

Um registro posterior substituir o efeito de outro segundo regra declarada, sem que o anterior desapareça. No cotidiano: a portaria nova revoga a anterior citando-a — a antiga continua no arquivo para explicar o período em que valeu.

*Primeira aparição: capítulo 2 — O rio não é uma tabela.*

## T

### tenant

Cliente ou repartição isolada dentro de um sistema compartilhado. Filtrar a lista final pode ser tarde se vizinhança e contexto já expuseram dados de outro tenant; isolamento se testa no caminho. No cotidiano: salas separadas no mesmo prédio — a fechadura é da sala, não do corredor.

*Primeira aparição: capítulo 20 — NietzscheDB, o irmão que pensa em outra direção.*

### tier / tiering (tier frio)

Mover segmentos selados antigos para armazenamento mais barato (object storage), com recibos e referência ao original, atrás da feature `tier`. Exportar não rompe a cadeia de custódia; perder a referência é que rompe. No cotidiano: mandar os volumes antigos ao arquivo externo com recibo e endereço de volta.

*Primeira aparição: capítulo 12 — Quarenta e um membros, uma única fonte de verdade.*

### token

Credencial ou comprovante verificável apresentado a um serviço; no gateway, o principal deriva de token validado e a credencial do cliente não é repassada ao destino. Também é o nome do comprovante de carimbo de tempo. No cotidiano: a senha de atendimento que prova seu lugar sem entregar sua identidade inteira a cada balcão.

*Primeira aparição: capítulo 14 — A fronteira entre cálculo, segurança e serviço.*

### transação

Unidade de alterações com garantias declaradas (ver ACID). Na outbox, alteração e captura vivem na mesma transação da origem. No cotidiano: o pacote que só é entregue inteiro e assinado de uma vez.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

### trigger (gatilho)

Função do banco de dados executada automaticamente numa alteração: no Carontes, INSERT, UPDATE e DELETE geram a linha da outbox dentro da mesma transação. No cotidiano: a campainha ligada à porta — abriu, tocou, sem depender de alguém lembrar.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

## V

### VALID AT

Corte de consulta que filtra pela validade declarada, com o conhecimento atual — inclui retificação tardia que declara validade anterior. É pergunta diferente de `AS OF LSN`, que limita o conhecimento à posição do log. No cotidiano: “quem era a beneficiária válida naquele dia, sabendo o que sabemos hoje?”

*Primeira aparição: capítulo 2 — O rio não é uma tabela.*

### validade (valid_from / valid_to)

Intervalo meio-aberto em que o acontecimento vale no mundo, distinto da posição no log e do relógio lógico. `VALID AT` filtra por essa validade. No cotidiano: o período de vigência do contrato, diferente da data em que ele foi protocolado.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

### view

Projeção nomeada e mantida pelo sistema, com ciclo de vida, watermark e checkpoint próprios, reconstruível por replay. Lembrar sem tomar o lugar da história: view atrasada pode responder o valor antigo, e o marcador precisa estar visível. No cotidiano: o painel da sala de espera — mostra o estado, com a hora da última atualização, sem ser o processo.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

## W

### WAL

Write-Ahead Log: registro físico de operações que apoia a recuperação de bancos como o PostgreSQL. Preservá-lo não converte operações físicas em acontecimentos administrativos inteligíveis — e o Carontes não lê o WAL, usa outbox com trigger. No cotidiano: o rascunho de todas as mexidas na prateleira; ajuda a remontar a prateleira, não explica por que cada livro mudou.

*Primeira aparição: capítulo 1 — O problema antes do nome.*

### watermark

Marcador de progresso de um componente: até que posição do log ele já aplicou, segundo seu contrato. Marcador sem estado correspondente não convence — sem snapshot válido, o replay parte do início aplicável. No cotidiano: o “li até a página 80” só vale se as anotações até a página 80 existirem.

*Primeira aparição: capítulo 5 — O índice não pode mandar no passado.*

### workspace

Conjunto de crates que compõem o projeto, declarados num manifesto comum — 41 membros na v4.1.0, nem todos ligados no servidor. No cotidiano: o organograma da repartição inteira, incluindo setores que não atendem o público.

*Primeira aparição: capítulo 3 — De C para Rust: a mudança que mudou o método.*

### WORM

Write Once, Read Many: meio físico que só permite escrever uma vez e ler muitas. Permissão de somente leitura não é WORM físico: administrador privilegiado altera permissões. No cotidiano: gravar em pedra, não só colocar placa de “não apague” no quadro.

*Primeira aparição: capítulo 7 — HRKL v6: o passado ganha contrato.*

## Z

### zero-copy / zero-allocation

Zero-copy: evitar copiar dados entre fronteiras nomeadas — a expressão só significa algo dizendo qual cópia foi evitada. Zero-allocation: não alocar memória no caminho; o append do HeraclitusDB declara honestamente não ser zero-allocation. No cotidiano: passar o documento de mão em mão sem fotocopiar — e dizer entre quais mãos.

*Primeira aparição: capítulo 12 — Quarenta e um membros, uma única fonte de verdade.*
