# O índice não pode mandar no passado

> “Pensar é esquecer diferenças, é generalizar, abstrair.”
> — Jorge Luis Borges, “Funes, o Memorioso”, em *Ficções* (1944) [original: “Pensar es olvidar diferencias, es generalizar, abstraer.”]

O índice é um atalho. Se o atalho vira autoridade, a arquitetura fica vulnerável a uma mentira silenciosa: dizer que um registro não existe quando, na verdade, o índice não terminou de reconstruí-lo.

> — O índice disse que não há nada — disse EVA.
> — O índice disse que ele não viu nada. São frases diferentes, e uma delas já demitiu gente inocente em muito sistema.

![Índices em disco](imagens/arq-indices-disco.png)

O ensaio “Compactação LSM no HeraclitusDB” — LSM, Log-Structured Merge-tree: escrever em camadas e reorganizar depois, em vez de atualizar no lugar — nasceu dessa mesma irritação: escrever é barato, reorganizar para reler é que custa. Na época eu ainda não sabia que o índice, e não a escrita, seria o vilão dos vinte milhões.

**O que é um índice?** O índice remissivo no fim de um livro: em vez de folhear 900 páginas procurando "Carontes", você consulta a lista e vai direto à página. **O problema da v4.0.0** era guardar esse índice remissivo inteiro na memória RAM: cerca de 880 bytes por registro no total — aproximadamente 623 bytes do índice de atributos e outros 255 do grafo, que duplicava em RAM o que o índice de atributos já guardava. Com 20 milhões de registros, seriam 17,6 GB — mais que a máquina inteira, e o servidor morria sufocado pelo próprio índice. **A correção da v4.1.0**: o índice de cada segmento selado mora em disco, com CRC (soma de conferência que denuncia arquivo danificado; detecta, não autentica), lido por mmap (o sistema operacional empresta páginas do arquivo como se fossem memória, sem carregar tudo); na RAM ficam só os metadados, os bloom filters — uma lista de presença probabilística que responde "com certeza não está aqui" sem abrir o arquivo — e o segmento ativo, com teto. Resultado medido: 20 milhões de registros com 0,87 a 1,20 GB de RAM.

— Se o índice não encontrou nada, podemos responder vazio? — perguntou EVA.

— Só se ele souber que cobriu a faixa relevante.

— E se houver uma lacuna no replay (reaplicar eventos até um corte para reconstruir; sem repetir efeitos externos)?

— Então a resposta correta é “não sei”.

A distinção entre ausência e desconhecimento tornou-se central. Uma consulta vazia não prova inexistência se a estrutura auxiliar está incompleta.

O histórico de 3 de outubro de 2026 documenta correções importantes: `99638a97` faz `Log::open` recusar lacunas de LSN (Log Sequence Number, o número de ordem no log — a senha da fila do cartório: diz a ordem em que o banco aceitou os fatos, não a hora em que aconteceram no mundo nem que um causou o outro) entre segmentos; `9462f76b` corrige um índice de atributos (campo e valor apontando para posições do log, em segmentos selados em disco) que poderia responder como completo apesar de lacuna de replay; `808de249` otimiza a inicialização para que uma passagem pelo log alimente views e índice.

Esses commits são mais do que manutenção. São capítulos sobre autoridade: quem pode afirmar o quê, e com qual evidência? Um índice que responde “não existe” sem ter coberto a faixa é um funcionário que assina sem ler. A correção não foi fazê-lo mais rápido; foi fazê-lo saber o que cobriu — watermark (até onde o componente já leu e aplicou, com estado que sustente o marcador), faixa, lacuna — e recusar a resposta que não pode sustentar.

A mesma disciplina vale para estruturas auxiliares em geral. Mapas de zona, filtros e categorias aceleram leitura e não são autoridade: ausência numa estrutura derivada não prova ausência no log. Quando a v4 selou segmentos do índice de atributos em disco, com bloom (filtro compacto que permite pular segmentos: “certamente não está” ou “talvez esteja — confira”), índice esparso (referências espaçadas para pular à vizinhança certa sem guardar tudo em RAM) e CRC próprio, a regra se generalizou: derivado inválido é recusado e reconstruído por replay; canônico corrompido faz o motor parar e preservar os bytes. “Derivado recusa e reconstrói; canônico para e preserva” é uma frase que Santa Maria ainda não conhecia, mas que nasce diretamente da pergunta de EVA: se o atalho não sabe, ele não pode responder pela estrada.

Há também um custo escondido nessa autoridade. Índice em memória parece gratuito até a carga crescer: cada registro paga seus bytes residentes, e o total vira teto de escala. Santa Maria ensinou a medir; a v4 aprenderia, da maneira cara, que índice residente é uma decisão de capacidade disfarçada de detalhe de implementação. O índice não pode mandar no passado — e também não pode decidir, sozinho, quanta história cabe na máquina.

> — Atalho que manda na estrada vira pedágio — disse EVA.
> — E pedágio que apaga a estrada vira outra coisa. Pior.

## O código, sem maquiagem

> “Aos que entram nos mesmos rios afluem outras e outras águas.”
> — Heráclito de Éfeso

Trechos reais do HeraclitusDB v4.1.0 — confira no repositório pelo nome da função, da estrutura ou do crate citado em cada trecho.

### Sem conjunto completo, não há watermark seguro

 O trecho mostra a regra em código, não em slogan: se um segmento selado do índice de atributos é ilegível, ou se há segmentos sem o checkpoint que guardava a cauda ativa, o conjunto é descartado inteiro e o chamador reconstrói por replay desde o LSN 0. Repare que não há tentativa de responder «o que der»: um índice parcial não ganha watermark seguro, porque responder vazio a partir dele confundiria ausência com desconhecimento — exatamente a pergunta de EVA no início do capítulo.

```rust
        // ... (trecho cortado: início da função omitido)
        if segmento_ilegivel {
            // Sem o conjunto completo não há watermark seguro: descarta
            // os
            // segmentos (o próximo save apaga os ficheiros órfãos) e o
            // chamador reconstrói por replay desde o LSN 0.
            segmentos.clear();
        }
        // Segmentos sem checkpoint não são um índice completo: a cauda
        // ativa vivia no checkpoint. Sem ele, o conjunto tem um buraco
        // silencioso — ilegível, replay desde 0 (auditoria 2027-01-01
        // #1).
        let segmentos_sem_checkpoint = !segmentos.is_empty()
            && matches!(&lido, Err(e) if e.kind() == std::io::ErrorKind::NotFound);
        if segmentos_sem_checkpoint {
            segmentos.clear();
        }
```

### O segmento em disco declara-se derivado

 Aqui estão as constantes do formato do segmento selado: magic próprio, versão 2 com CRC-32 do arquivo inteiro no cabeçalho, cabeçalho fixo de 128 bytes, uma entrada esparsa a cada 256 e bloom de ~10 bits por chave. O comentário do próprio código diz o essencial para o livro: segmentos v1, sem CRC, são recusados na abertura e o índice reconstrói por replay — «derivado, nunca canónico, por isso recusar é sempre seguro».

```rust
const MAGIC: &[u8; 8] = b"HATTRSG1";
/// v2 (auditoria 2027-01-01, achado #1): CRC-32 do ficheiro inteiro no
/// cabeçalho (bytes 10..14, calculado com esse campo a zero) e hash do
/// bloom estável entre versões de Rust. Segmentos v1 não têm CRC: são
/// recusados na abertura e o índice reconstrói por replay — derivado,
/// nunca canónico, por isso recusar é sempre seguro.
const VERSAO: u16 = 2;
/// Offset do CRC-32 no cabeçalho.
const CRC_OFF: usize = 10;
const CABECALHO: usize = 128;
/// Uma entrada esparsa a cada N entradas da secção.
const PASSO_ESPARSO: usize = 256;
/// Bits de bloom por chave (~1% de falso positivo com k=7).
const BITS_POR_CHAVE: usize = 10;
const BLOOM_K: usize = 7;
```
