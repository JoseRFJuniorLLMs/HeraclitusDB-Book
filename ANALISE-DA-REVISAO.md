# Análise do livro e revisão de 25 nov. 2026

Arquivo auxiliar. Não integra a sequência de leitura. Registra o diagnóstico do manuscrito, o que esta revisão alterou e o que continua pendente.

## Diagnóstico do manuscrito anterior

### O que o livro faz muito bem

O rigor é a maior qualidade da obra. Cada capítulo separa o que foi encontrado no código consultado, o que uma especificação propõe e o que um exemplo simplifica, sempre com o commit fixado. Poucos livros técnicos têm a coragem de escrever “o código consultado não demonstra” sobre o próprio projeto. O exercício de “conclusão proporcional”, repetido ao longo dos capítulos, é um método valioso para qualquer leitor que avalie sistemas.

O processo sintético `P-2026-001`, seguido do prefácio ao laboratório, dá unidade ao livro: o leitor acompanha a mesma retificação sob vinte ângulos diferentes. A estrutura dos capítulos (cena, história das ideias, vocabulário, mecanismo, caso de falha, exercício, fontes) é previsível no bom sentido, e os termos em inglês são sempre explicados em português. O laboratório em Python, sem rede, é uma porta de entrada concreta.

### O que enfraquecia a leitura

O tom defensivo pesava mais do que o humor. O manuscrito anterior tinha 151 ocorrências explícitas de ressalvas como “não demonstra”, “não comprova”, “não representa”, “não garante” ou “não prova” nos 32 capítulos, quase cinco por capítulo, além das ressalvas implícitas. Cada uma é correta; juntas, cansam e sufocam a graça das cenas.

O humor existia, mas era seco e concentrado no primeiro parágrafo de cada capítulo. Depois da cena de abertura, o texto voltava a ser denso. Fred motinha aparece 233 vezes e quase sempre no mesmo papel, o de quem erra para os outros explicarem; o personagem rendia mais se às vezes acertasse ou fizesse a pergunta certa por acaso.

A revisão por busca e substituição de nomes deixou marcas de continuidade. Havia tautologias como “Pessoa A, Pessoa A”, “Pessoa A, identificada como Pessoa A” e “Pessoa B corresponde a Pessoa B”, em pelo menos dez passagens. O capítulo inicial falava em “seis profissionais” quando o elenco tem cinco, e Kleber Giordani aparecia em dois papéis na mesma cena, aparentemente porque dois personagens foram fundidos num só. O prefácio tratava Kleber Giordani como “dele”, enquanto os capítulos a chamam de “a auditora” e “ela”.

Faltava o capítulo que um gestor público leria primeiro. O livro estudava mecanismos com profundidade, mas a utilidade prática para o governo aparecia só na auditoria simulada, cercada de ressalvas. Também faltava reunir num só lugar as lacunas espalhadas pelos capítulos: quem quisesse saber o que impede o uso em produção precisava garimpar trinta capítulos.

Não havia epígrafes nem âncoras culturais além dos filósofos e pesquisadores apresentados nos capítulos. Para um livro que fala de história preservada, a ausência de vozes externas, inclusive brasileiras, deixava o texto mais fechado do que precisava.

### O que o livro ainda não tem

Algumas ausências vão além desta revisão e ficam como sugestões ao autor. A comparação com alternativas que atendem a necessidades parecidas é a mais importante: o livro compara o HeraclitusDB com PostgreSQL e MongoDB, mas não com bancos bitemporais, bancos imutáveis com provas Merkle, armazenamentos de eventos dedicados ou tabelas versionadas pelo sistema no padrão SQL:2011. Um órgão público fará essa comparação no estudo técnico preliminar, e o livro ganharia em fazê-la antes.

Faltam estimativas de custo de armazenamento do histórico ao longo dos anos, um guia de carga inicial que transforme tabelas legadas em eventos com proveniência declarada, um glossário dentro do livro (o `guia-de-historia-e-termos.md` existe, mas como auxiliar) e um índice remissivo. A Pessoa A e a Pessoa B também mereciam uma cena em que aparecessem como gente esperando atendimento, e não só como rótulos.

## O que esta revisão alterou

### Humor e citações

Cada um dos 32 capítulos anteriores e o prefácio ganharam epígrafes: doze de Linus Torvalds, distribuídas pelos capítulos em que o tema combina, e as demais de cientistas da computação, escritores, humoristas brasileiros e enxadristas como Capablanca, Tal, Tartakower, Tarrasch, Lasker, Nimzowitsch, Fischer, Kasparov e Carlsen. As origens e o grau de segurança de cada atribuição estão em `FONTES-DAS-EPIGRAFES.md`.

Cada capítulo termina com um quadro **Lance de Kleber**, que traduz o assunto para o xadrez. A escolha não é decorativa: uma partida anotada é um log, o tabuleiro é uma projeção, a notação FEN precisou de campos extras porque a posição sozinha não revela o direito de roque, e a regra da tripla repetição exige a partida inteira. Os quadros usam fatos verificáveis do xadrez (regras da FIDE, partidas adiadas com lance secreto, o critério Buchholz, a partida Kasparov contra o Mundo) e fazem as piadas, quase sempre às custas de Fred motinha.

O prefácio foi reescrito na abertura para estabelecer dois recursos recorrentes: Kleber Giordani joga xadrez por correspondência, e Velho Satanico tem uma caneca com a frase de Torvalds. Uma nova seção explica epígrafes e quadros.

### Parte IX — O tabuleiro do governo

Dois capítulos novos foram inseridos antes do laboratório. `cap31.md`, *Leve a história preservada ao serviço público*, mostra que o Estado já preserva história no papel (processo com folhas numeradas, termo de desentranhamento, errata do Diário Oficial, matrícula de imóvel) e relaciona situações concretas a mecanismos do livro e a normas: concessão e revisão de benefícios, folha com reajuste retroativo, contratos e aditivos, cadeia de custódia do Código de Processo Penal, decisão automatizada e LGPD, acesso à informação e integração com sistemas legados. Termina com um roteiro de piloto em noventa dias e uma discussão de custos.

`cap32.md`, *Reconheça o que o HeraclitusDB ainda não tem*, reúne as lacunas: fator ônibus, implantações e medições ausentes, administração privilegiada incompleta, ICP-Brasil e HSM em estado de requisito, recuperação distribuída, componentes experimentais, o conflito entre histórico permanente, LGPD e gestão arquivística, as perguntas que um órgão fará e o livro não verificou, e a independência dos testes adversariais. Uma tabela converte cada lacuna em trabalho com evidência de fechamento.

O laboratório passou de `cap31.md` para `cap33.md`. Sumário, partes, composição editorial, estrutura, índice, guia e README foram atualizados. A figura do laboratório manteve o nome `imagens/cap31-fluxo.png` para não alterar as fontes editáveis.

### Releitura do código na release v3.0.6

Na segunda etapa desta revisão, o repositório do HeraclitusDB foi clonado e relido na release v3.0.6 (commit `51aa95e4b30cbc383c720666ae51934a89b598b9`, 26 out. 2026), 115 commits depois do snapshot usado pela edição anterior. Todos os 35 crates foram inventariados e os módulos que sustentam as afirmações do livro foram lidos; o registro completo, com caminhos, está em `AUDITORIA-CODIGO-2026-11-25.md`. Os 31 arquivos citados pelo livro continuam existindo, e os 36 links de código passaram a apontar para o novo commit.

As mudanças de conteúdo mais importantes foram estas. No capítulo 1, a política de fsync padrão (`GroupCommit` de 5 ms, cujo recibo garante visibilidade e não durabilidade de cada append). No 6, o carimbo determinístico do Raft no apply e a saturação do HLC. No 8, a idempotência que amarra os pais. No 9, as regras da auditoria de 16 out. sobre rasgos e o veto do footer, e o envenenamento do motor depois de fsync falhado. No 10, o modelo Lean da árvore Merkle e seu alcance. No 11, a arbitragem da GPU pela CPU e as medições publicadas pelo próprio projeto. No 12, o WAL Raft v2, o snapshot em streaming e a recusa administrativa em nó replicado. No 14, o `state_hash`, a fusão da memtable e o teto de memória dos índices. Nos 16 e 17, o executor vetorizado não ligado, os achados SQL-01 e FLT-01 e o JIT sem chamadores. Nos 18 a 21, o registro de que o Forge não está no repositório e o que o lado do banco traz. Nos 22 a 24, os laboratórios dentro do repositório e as campanhas da v3.0.0. No 25, o modo `shadow` como padrão do gateway. No 26, o firewall de documentos da SPEC-0092. No 27, os portões do `production_mode`, os comandos `trust-store` e `verify-token`, o envelope `HRKLENC2` e o shred que respeita retenção. No 28, a reescrita das seções sobre o protocolo administrativo, que deixou de ser só tipos, e o novo protocolo `external-intent-v1`. No 29, a API real (sete RPCs, casos e ledger H-VM). No 30, a consolidação com proveniência e a ativação ACT-R. No 31, o contrato de qualificação do projeto, os modelos formais e os runbooks. Nos capítulos 32 e 33, o ETL do Portal da Transparência, o perfil de produção governamental e uma lista de lacunas refeita, com a seção nova sobre achados de auditoria ainda abertos.

A releitura também encontrou divergências entre documentação e código, registradas nos capítulos como exemplos: a nota da v3.0.6 fala em produção assinando no HSM via PKCS#11, mas o `Pkcs11Signer` do código aberto devolve `Unsupported`; o comentário do `hume-ir` diz que o tier Cranelift não existe, mas `jit.rs` o implementa; o README do projeto ainda descreve a SPEC-0089 como futura, mas `execute_admin` está ligado às rotas administrativas.

### Correções de continuidade

Foram corrigidas as tautologias de nomes em `cap00`, `cap01`, `cap02`, `cap03`, `cap12`, `cap27`, `cap28` e no laboratório; a contagem de “seis profissionais” para cinco; os papéis duplicados de Kleber Giordani em `cap00`, `cap14` e `cap30`; o pronome do prefácio; e a referência do capítulo de qualificação ao “capítulo seguinte”, que agora aponta para o laboratório complementar.

## O que continua pendente

O `book.pdf` foi regenerado em 25 nov. 2026 com as ferramentas de `ferramentas/pdf/`: um conversor de Markdown próprio e a impressão pelo Microsoft Edge em duas passadas, que lê os destinos do próprio PDF para numerar o sumário. A capa do PDF foi recomposta no estilo da `capa.png`, que continua no repositório sem alteração, porque a imagem original dizia “outubro de 2026” e “oito partes”. O `book.epub` **não** foi regenerado e continua correspondendo à revisão de 26 out. 2026. O `SHA256SUMS.txt` foi atualizado para o novo PDF.

As citações marcadas como “atribuída” ou “conferir” em `FONTES-DAS-EPIGRAFES.md` precisam de conferência antes da composição final. Os textos legais citados nos capítulos novos foram escritos a partir do conhecimento das normas; a tentativa de conferência automática no portal do Planalto não obteve resposta e deve ser refeita.

Os diagramas dos capítulos novos foram gerados no mesmo estilo dos demais (`imagens/cap31-governo` e `imagens/cap32-lacunas`, com fonte SVG e entrada em `diagramas-editaveis.json`). Os testes do HeraclitusDB também não foram executados: não havia toolchain Rust no ambiente, e todos os números de desempenho citados vêm dos relatórios do projeto. O código do Heraclitus-Forge e do Agent-Atack-Heraclitus 2.0 não está no repositório principal e não foi relido; os capítulos que dependem deles continuam citando a consulta de 1 out. 2026. Os 12 testes do laboratório não foram reexecutados nesta revisão porque não havia interpretador Python disponível; os arquivos do laboratório não foram alterados.

O humor foi ampliado por epígrafes, quadros, prefácio e capítulos novos, sem reescrever o miolo técnico dos capítulos existentes. Uma segunda passada, capítulo a capítulo, poderia enxugar parte das 151 ressalvas repetidas (mantendo uma por ideia) e acrescentar humor no meio dos capítulos, onde o texto continua denso.
