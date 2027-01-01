# A recuperação tem que saber parar

> “Não persigas um inimigo que simula fuga.”
> — Sun Tzu, *A Arte da Guerra*, capítulo 7 (“Manobras”)

![Diagnóstico antes de qualquer reparo](imagens/cap08-fluxo.png)

Uma escrita interrompida na cauda do segmento ativo não é igual a corrupção no interior de um segmento selado. O sistema precisa distinguir os casos.

> — E se a gente tentar seguir mesmo assim? — perguntou EVA.
> — Aí a recuperação vira o incidente. Com log bonito e tudo.

![Recuperação](imagens/arq-recuperacao.png)

Em outubro, uma auditoria interna (ler, suspeitar, reproduzir com teste e só então corrigir; sem reprodução, registra-se como não provado — e não confundir com a auditoria recursiva de cerca de 348 iterações da virada para 2027) levou a correções de escrita e recuperação. O commit `88ac0054` registra reversão de escrita parcial no escritor RAW; `afcc4ade` registra que uma falha de fsync no append deveria envenenar o motor v6; `a45ade8d` reforça que a verificação do log deve falhar diante de segmento selado corrompido.

— Por que não tentar seguir mesmo assim? — perguntou EVA.

— Porque continuar depois de perder a confiança pode transformar uma falha detectável em uma história falsa.

A recuperação não deve apagar a cicatriz para que o sistema pareça saudável. Deve preservar o que sabe, declarar o que não consegue provar e impedir que corrupção selada seja silenciosamente aceita.

Uma cauda incompleta e um histórico selado corrompido podem falhar na mesma verificação e não podem receber a mesma tesoura. Essa frase organiza toda a recuperação do HeraclitusDB. Abrir o servidor não basta se a recuperação apagar registros e produzir uma história aparentemente limpa: recalcular uma raiz depois de eliminar o problema faz desaparecer também a evidência do problema.

Antes da falha, a pergunta é o que foi prometido. Escrita atravessa buffers, chamadas de sistema, caches e dispositivo; confirmação de uma chamada não é persistência sob o contrato esperado, e sincronização de arquivo estabelece fronteira mais forte conforme sistema operacional, dispositivo e configuração. Sem registrar quais operações receberam sucesso e sob qual política, abrir o arquivo depois só comprova que ele abre. Um registro completo encontrado na recuperação pode não ter sido reconhecido ao cliente — conforme o contrato, isso pode ser válido. O teste compara invariantes e confirmações, não exige coincidência artificial entre último pedido enviado e último persistido.

Interrupções alcançam camadas diferentes e não são intercambiáveis: matar o processo mantém sistema operacional e caches, que podem continuar a escrever depois da morte da aplicação; reinício abrupto alcança outra camada; perda de energia atinge caches e hardware, e uma controladora com proteção pode preservar o que outra perderia. Injeção determinística — parar depois do cabeçalho, antes da sincronização, depois do temporário, antes do manifesto — modela aquelas interrupções, não “qualquer desastre”. Uma contagem única de reinícios bem-sucedidos esconde exatamente a diferença que se quer verificar: cada falha precisa de expectativa escrita antes do resultado.

No HRKL v6, o reparo da cauda ativa verifica primeiro se há fechamento que indique segmento selado — antes de varrer registros, porque corrupção no meio pode impedir a varredura de chegar ao fechamento. Só na condição legítima de cauda ativa é que identifica o ponto incompleto, ajusta o tamanho e sincroniza, preservando o prefixo aceito sem inventar os bytes que faltam. CRC inválido, sozinho, não autoriza truncamento: estado do arquivo, fechamento e catálogo participam da decisão. Um serviço que para diante de história selada corrompida e preserva os bytes não fracassou; um arquivo que abre depois de cortar tudo até “ficar bom” pode ser bem pior para a investigação.

Um teste de regressão (teste que impede defeito corrigido de voltar em silêncio) guarda essa lição em código: uma versão anterior reparava segmentos antigos como se fossem ativos, cortava no ponto de corrupção e podia recalcular raiz sobre os sobreviventes. O teste altera um bit num segmento selado e espera recusa de abertura sem redução do arquivo — e, em par, mantém a recuperação legítima da cauda ativa. Ler um teste, executá-lo e generalizar o resultado são três passos com evidências diferentes; números de campanha sem comando, versão, ambiente e saídas não entram no livro como fato.

Diante de corrupção selada, o diagnóstico vem antes do reparo: proteger o arquivo, conservar representação sob procedimento controlado, calcular identidades, registrar localização, erros e estado do catálogo. Restauração registra qual geração foi usada e quais registros ficaram indisponíveis — a recuperação merece o seu próprio histórico operacional. E reabrir tem critérios por camada: log verificado para qual recorte, projeção aplicada até onde, escrita disponível sob qual política, busca ainda a reconstruir? Medir abertura do processo não mede reconstrução de índice. Cinquenta milissegundos de uma tarefa não são cinquenta milissegundos da outra.

A regra generalizou-se com os artefatos derivados em disco da v4: segmentos do índice de atributos com CRC próprio são recusados se inválidos e o índice reconstrói por replay; checkpoint de view corrompido é detectado antes de decodificar. Derivado recusa e reconstrói; canônico para e preserva. Com Linux-only, fsync e semântica de rename são contratos nomeáveis, não abstrações portáveis — e é sobre eles que a recuperação apoia o pé.

> — Parar também é uma função — disse EVA.
> — É a função que separa o sistema que avisa do sistema que inventa.

## O código, sem maquiagem

> “Este cosmos, o mesmo para todos, não o fez nenhum dos deuses nem dos homens, mas sempre foi, é e será fogo sempre vivo.”
> — Heráclito de Éfeso

Trechos reais do HeraclitusDB v4.1.0 — confira no repositório pelo nome da função, da estrutura ou do crate citado em cada trecho.

### Cauda rasgada ou corrupção: o primeiro veto

 A classificação do rasgo começa por uma pergunta física: o frame que falhou declara um fim além do fim do arquivo? Se o registro cabe inteiro no arquivo mas falha o CRC, ele foi escrito por inteiro e danificado depois — bit rot, história no meio do arquivo — e a recuperação devolve corrupção em vez de truncar. Só o que pode ter sido cortado por um crash é candidato a cauda truncável, e ainda assim passa pelos vetos seguintes (registro íntegro posterior e footer válido).

```rust
pub(crate) fn classificar(resto: &[u8], esperado: Lsn, fmt: &Formato<'_>) -> Rasgo {
    let alem_do_eof = if resto.starts_with(&fmt.footer_magic) {
        resto.len() < fmt.footer_len
    } else if resto.len() < CABECALHO_REGISTO {
        true
    } else {
        let len = u32::from_le_bytes(resto[..4].try_into().unwrap()) as u64;
        CABECALHO_REGISTO as u64 + len > resto.len() as u64
    };
    if !alem_do_eof {
        return Rasgo::Corrupcao(if resto.starts_with(&fmt.footer_magic) {
            "a complete footer at the reached record boundary is malformed".into()
        } else {
            "the record there fits inside the file but fails its CRC: it was written \
             whole and damaged afterwards (bit rot), not cut short by a crash"
                .into()
        });
    }
    // ... (trecho cortado: resto da função omitido)
```

### Checkpoint ilegível degrada para rebuild, não mata a inicialização

 O contrato de leitura do checkpoint é assimétrico de propósito: sem checkpoint, ou com checkpoint ilegível, corrompido ou com CRC errado, a view nasce vazia e o registry (o registro que coordena as views) força replay desde o LSN 0. Um snapshot (estado fotografado num corte) ilegível nunca pode impedir o boot (a partida do servidor), porque o estado é derivado e o log é a verdade; mas a degradação deixa aviso — trocar uma partida pela cauda por um rebuild (reconstrução integral por replay) não pode ser silencioso.

```rust
    /// `Ok(None)` = sem checkpoint OU checkpoint ilegível (formato
    /// desconhecido / corrompido / CRC errado) — a view nasce vazia e o
    /// registry força replay desde 0. Um snapshot ilegível NUNCA pode
    /// impedir o
    /// boot: o estado é derivado e o log é a verdade; degradar para
    /// rebuild é
    /// correto por construção. Um ficheiro que EXISTE e é recusado
    /// deixa um
    /// aviso — trocar um arranque de cauda por um rebuild integral não
    /// pode
    /// ser silencioso.
    pub fn load<T: serde::de::DeserializeOwned>(
        dir: &Path,
        name: &str,
    ) -> Result<Option<T>, HeraclitusError> {
        let path = dir.join(format!("{name}.ckpt"));
        let mut f = match std::fs::File::open(&path) {
            Ok(f) => f,
            Err(e) if e.kind() == std::io::ErrorKind::NotFound => return Ok(None),
            Err(e) => {
                tracing::warn!(path = %path.display(), erro = %e,
                    "checkpoint existe mas não se abriu; a view será reconstruída desde o LSN 0");
                return Ok(None);
        // ... (trecho cortado: resto da função omitido)
```
