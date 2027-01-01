# HRKL v6: o passado ganha contrato

> “Alguém certamente havia caluniado Josef K., pois certa manhã ele foi detido sem ter feito mal algum.”
> — Franz Kafka, *O Processo* (1925), frase de abertura



Em 25 de agosto de 2026, o histórico registra a adoção do HRKL v6 como formato padrão, no commit `f5728cc7`, acompanhado do trabalho de migração de formatos anteriores, incluindo `9f80e4e5`.

> — Cada registro agora tem contrato — disse EVA.
> — Tem. E, ao contrário de muito contrato, esse o sistema é obrigado a ler antes de assinar.

![O log HRKL](imagens/arq-log-hrkl.png)

## Termos deste capítulo, sem sair do livro

> **manifesto** — Declaração do que é oficial; arquivo fora do manifesto não faz parte do conjunto.

> **PACKED / RAW** — Representações direta e empacotada do mesmo log; forma muda, história não.

> **cabeçalho (header) e magic** — Bloco inicial que declara versão e como ler o resto; o magic identifica o formato de saída.

> **little-endian** — Ordem de bytes declarada no formato, igual para quem escreve e quem lê.

> **codec canônico** — Regra única de codificar registros em bytes, para hashes serem comparáveis.

> **namespace** — Separação de conjuntos que impede misturar segmentos de bases diferentes.

> **digest físico × raiz lógica** — Digest muda com a forma; raiz lógica resume a história, igual nas representações equivalentes.

> **WORM** — Escrever uma vez fisicamente; permissão de leitura não é WORM.

> **fsync** — Forçar a gravação até o disco; é a fronteira do “confirmado” no livro.

> **relógio de parede** — Hora comum com origem declarada; fontes diferentes não se misturam.

> **carimbo de tempo (RFC 3161)** — Imagine levar a impressão digital de um documento a um cartório de tempo: a autoridade de carimbo, a **TSA** (*Time Stamping Authority*, autoridade de carimbo de tempo), assina “vi este hash neste instante” sem precisar ver o documento. A **RFC 3161** é a regra pública desse protocolo — o formato do pedido e da resposta. Prova que o compromisso foi apresentado àquela autoridade naquele instante; não prova que o conteúdo era verdadeiro.

> **serialização** — Estrutura virando bytes pelo codec, e de volta com conferência.

> **BLAKE3** — Função de hash: uma máquina de impressão digital. Entra qualquer conteúdo, sai um código curto e fixo; mudou uma vírgula, muda o código inteiro. O BLAKE3 é a máquina escolhida aqui por ser rápida e forte. Impressão digital identifica o conteúdo; não diz quem escreveu nem se é verdade.

> **Merkle, árvore de / prova de inclusão** — Pense num campeonato de mata-mata das impressões digitais: cada registro é uma folha; folhas vizinhas combinam seus hashes num pai; pais combinam até sobrar um único hash, a raiz. Para provar que um registro está no conjunto, basta mostrar os “irmãos” do caminho até a raiz — meia dúzia de hashes, não os vinte milhões. Prova inclusão naquela raiz; não prova que nada ficou de fora, nem que o conteúdo é verdade.
>
> **LSN** — *Log Sequence Number*, número de ordem no log: a senha da fila do cartório. O primeiro registro admitido recebe um número, o próximo recebe o seguinte. LSN diz a ordem em que o banco aceitou os fatos — não a hora em que eles aconteceram no mundo, nem que um causou o outro. `AS OF LSN 100` significa: “mostre o mundo como o banco o conhecia antes do registro 100”.

> **cauda ativa** — Fim ainda aberto do log; só ali o reparo por truncamento é legítimo.

> **segmento selado** — Segmento fechado e verificado; corrupção nele para o motor e preserva os bytes.

> **assinatura (digital)** — Liga um conteúdo a uma chave; prova uso da chave, não a verdade do conteúdo.


**O que é o log?** É o caderno de atas do sistema. Cada fato que entra vira uma linha nova no fim do caderno — nunca uma rasura no meio. **Para que serve?** Para que, daqui a dez anos, qualquer pessoa possa reler a história na ordem em que ela aconteceu e conferir se ninguém mexeu. **Como funciona?** Os registros são agrupados em segmentos; quando um segmento enche, ele é selado (fechado com CRC, uma soma de conferência) e um novo começa. Cada registro carrega o hash — a impressão digital — do anterior, formando uma corrente: trocar uma palavra antiga quebra todos os elos seguintes, e a árvore de Merkle resume milhões de registros num único hash-raiz que denuncia qualquer adulteração.

A versão 6 não deve ser narrada como um número mágico. Ela representa uma evolução de contratos de persistência: o sistema precisa definir como reconhece registros, segmentos, manifestos, representações físicas, integridade e compatibilidade.

RAW e PACKED são formas de representação. A compactação pode reduzir espaço; não pode mudar o significado do acontecimento.

— Se o arquivo ficou menor, vencemos? — perguntou EVA.

— Não. Vencemos se ficou menor e continuamos capazes de provar que a história lógica é a mesma.

O formato passou a exigir atenção a: identidade lógica dos registros; ordenação e LSN; limites de segmentos; detecção de corrupção; recuperação após escrita parcial; migração de formatos anteriores; replay determinístico; compatibilidade entre versões.

No RAW v6, cada registro tem cabeçalho de 24 bytes — tamanho do conteúdo, CRC-32C do registro, LSN e relógio lógico híbrido, em little-endian explícito, sem copiar a memória de uma struct Rust para o disco — seguido do conteúdo. O CRC cobre tamanho, LSN, relógio e conteúdo, saltando o próprio campo: se protegesse só o conteúdo, mudanças de tamanho ou posição escapariam daquela verificação. E o limite precisa ser dito na mesma frase: quem altera bytes pode recalcular CRC. CRC detecta inconsistência; não autentica autor. O ficheiro abre com um cabeçalho de 64 bytes — versão, disposição física, codec canônico, segmento, primeiro LSN, época do escritor, namespace — para que transplantes silenciosos entre bases e interpretações incompatíveis sejam recusados antes de os bytes virarem registros.

O **digest físico** muda quando a compressão muda os bytes; a **raiz lógica** resume a sequência canônica de registros, sem depender da divisão em blocos. RAW e PACKED equivalentes conservam a raiz lógica e diferem no digest — é exatamente essa diferença que a verificação demonstra, recalculando identidades canônicas e comparando conteúdo, ordem e contagem. Aproveitar o empacotamento para “tirar os eventos repetidos” já não é mudar representação: é mudar a história, e um resumo que seleciona registros tem identidade própria e não pode apresentar-se como a mesma história por ocupar menos espaço.

Empacotar é uma transação de publicação, não um botão “pronto”: proteger a origem contra coleta, escrever geração temporária, verificar registros, sincronizar, reconferir a raiz lógica, e só então publicar e atualizar o manifesto. Arquivo novo na estante não é pasta oficial até o manifesto dizer que é. A coleta de gerações fecha o ciclo com um invariante: nunca remover a última geração verificada capaz de reconstruir o segmento. Leitores ativos fixam a geração que estão a ler, e um verificador separado confere o plano contra o manifesto antes de apagar. E permissões de somente leitura não são WORM físico: administrador privilegiado altera permissões. Integridade detectável e disponibilidade são compromissos diferentes — um arquivo perfeitamente identificado, mas indisponível, também impede reconstruir a história. A publicação e a coleta assentam em fsync e rename do Linux; com a linha v4 Linux-only, o livro pode dizer isso sem rodeio em vez de falar de “sistema operacional” em abstrato.

Ordenar, dentro desse formato, também ganhou contrato. “Qual aconteceu primeiro?” é uma pergunta incompleta. Produzido na fonte, recebido pelo conector, admitido no log ou usado como entrada de outro ato são quatro respostas diferentes, e sem o complemento todos podem responder certo e discordar a tarde inteira. Lamport formalizou em 1978 a precedência sem relógios perfeitos; o HeraclitusDB precisa da mesma disciplina em três números que não são intercambiáveis.

O **LSN** identifica posição naquele log — e só naquele: LSN 20 de um serviço não é posterior ao LSN 19 de outro, porque são filas diferentes. Ele diz o que uma projeção já consumiu e em que ordem as entradas foram admitidas; não revela ocorrência no mundo nem transforma vizinhos em causa e efeito. O **relógio de parede** é informação com origem: data declarada pela fonte, horário de recepção do conector e carimbo do servidor são três fontes, e guardá-las sem origem cria falsa uniformidade. A **validade** descreve o intervalo que o domínio atribui ao acontecimento. E os **pais** registram dependências declaradas. Uma retificação pode chegar depois e declarar validade anterior; dois LSNs vizinhos podem ser independentes. Os campos são úteis porque preservam as diferenças, não porque um número apague o significado dos demais.

O **HLC**, o relógio lógico híbrido realmente implementado, é um inteiro de 64 bits: milissegundos físicos deslocados de 16 bits, contador lógico nos bits inferiores. Subtrair HLCs brutos e chamar o resultado de milissegundos ignora os bits lógicos — olhar os bits antes de abrir a calculadora é uma forma econômica de precisão. O método que produz o próximo valor tenta ficar acima do anterior mesmo se o relógio físico parar ou recuar; o que incorpora valor remoto usa o máximo, deliberadamente sem teto de desvio, porque um carimbo já persistido precisa ser respeitado pela ordenação das consultas temporais. A consequência fica visível: um carimbo remoto muito adiantado empurra o relógio lógico para a frente da parede. Por isso existe uma métrica operacional de desvio, e por isso o livro não deve afirmar que o HLC rejeita desvios acima de algum limiar. O modelo assume participantes não bizantinos; HLC organiza tempo sob premissas, não é serviço universal de hora confiável.

— Então “antes” está proibido? — perguntou EVA.

— “Antes” sem eixo está. Conhecido até a posição 21 é uma pergunta; válido naquele dia com conhecimento atual é outra. O nome da consulta tem de comunicar o recorte.

O mesmo cuidado vale para cortes: posição pode significar último aplicado ou próximo a aplicar, e misturar as convenções duplica ou omite registros. Um checkpoint conserva a convenção junto ao estado — salvar progresso antes do estado pode pular uma atualização; salvar estado antes do progresso pode repeti-la. Repetir definir a beneficiária parece inofensivo; repetir um incremento ou uma publicação externa não é. Convenção de corte não é detalhe de documentação: participa da correção do sistema. Na superfície de consulta da v4, isso aparece sem disfarce: `AS OF LSN n` observa registros com LSN menor que `n`, fronteira exclusiva; `VALID AT` filtra validade. O 104 é a cerca, não o terreno inteiro — com a retificação em 104, o corte 104 ainda a deixa de fora.

## Um registro, do início ao fim

> “Nos mesmos rios entramos e não entramos; somos e não somos.”
> — Heráclito de Éfeso

Acompanhe um registro qualquer pelo contrato: ele nasce como episódio lógico — identificador, relógio lógico híbrido, agente, sessão, tipo, conteúdo, atributos. Ao ser admitido, recebe um LSN, a posição que o ordena no log. Serializado, ganha cabeçalho de registro de 24 bytes e entra num segmento com cabeçalho de arquivo de 64 bytes; o CRC-32C cobre os bytes para detectar corrupção acidental, e o digest BLAKE3 identifica o conteúdo para a árvore de Merkle. Na leitura, o caminho inverte: confere-se o CRC antes de confiar nos campos, recalcula-se o digest e compara-se com a referência, e só então o episódio volta a ser episódio. Se o CRC falha na cauda ativa, a recuperação pode truncar o ponto incompleto preservando o prefixo aceito; se falha dentro de segmento selado, o sistema recusa abrir em vez de cortar história até parecer boa. CRC, hash, assinatura e timestamp são mecanismos diferentes com garantias diferentes — este livro não os mistura, e o registro acima mostra por quê: cada um responde a uma pergunta, e nenhum responde a todas.

> — Versão nova do formato, então — disse EVA.
> — Versão nova, migração escrita e o passado antigo ainda legível. Burocracia boa é a que impede a outra.

## O código, sem maquiagem

> “A guerra é pai de todas as coisas e rei de todas.”
> — Heráclito de Éfeso

Trechos reais do HeraclitusDB v4.1.0, copiados do repositório — o leitor pode conferir cada linha na fonte citada.

### O cabeçalho de ficheiro de 64 bytes, campo a campo




 A codificação é manual, byte a byte, em little-endian explícito: magic, versão, comprimento do cabeçalho, disposição física, codec canônico, flags, segmento, relógio de criação, primeiro LSN, época do escritor e namespace de armazenamento, fechando com o CRC-32C dos primeiros 60 bytes nos últimos 4. Nada de copiar a memória de uma struct Rust para o disco — o layout é o contrato, não um acidente da máquina que escreveu.

```rust
impl FileHeaderV6 {
    pub fn encode(&self) -> [u8; FILE_HEADER_LEN] {
        let mut b = [0u8; FILE_HEADER_LEN];
        b[0..4].copy_from_slice(&HRKL_MAGIC);
        b[4..6].copy_from_slice(&FORMAT_VERSION_V6.to_le_bytes());
        b[6..8].copy_from_slice(&(FILE_HEADER_LEN as u16).to_le_bytes());
        b[8] = self.physical_layout as u8;
        b[9] = self.canonical_codec;
        b[10..12].copy_from_slice(&self.flags.to_le_bytes());
        b[12..20].copy_from_slice(&self.segment_id.to_le_bytes());
        b[20..28].copy_from_slice(&self.created_hlc.to_le_bytes());
        b[28..36].copy_from_slice(&self.first_lsn.to_le_bytes());
        b[36..44].copy_from_slice(&self.writer_epoch.to_le_bytes());
        b[44..60].copy_from_slice(&self.storage_namespace_id);
        let crc = super::crc32c_of(&b[..60]);
        b[60..64].copy_from_slice(&crc.to_le_bytes());
        b
    }
```


### O registro RAW: 24 bytes de cabeçalho e o CRC por último




 O registro nasce com o campo de CRC a zeros, recebe tamanho, LSN, relógio lógico híbrido e conteúdo, e só então o CRC é calculado e gravado no seu lugar. A ordem importa: o CRC cobre tamanho, LSN, relógio e conteúdo, saltando o próprio campo — se protegesse só o conteúdo, uma mudança de tamanho ou de posição escaparia à verificação.

```rust
pub fn encode_raw_record_into(out: &mut Vec<u8>, lsn: Lsn, hlc: u64, payload: &[u8]) -> usize {
    let start = out.len();
    out.extend_from_slice(&(payload.len() as u32).to_le_bytes());
    out.extend_from_slice(&[0u8; 4]); // crc, preenchido abaixo
    out.extend_from_slice(&lsn.to_le_bytes());
    out.extend_from_slice(&hlc.to_le_bytes());
    out.extend_from_slice(payload);
    let crc = raw_record_crc(&out[start..]);
    out[start + 4..start + 8].copy_from_slice(&crc.to_le_bytes());
    out.len() - start
}
```
