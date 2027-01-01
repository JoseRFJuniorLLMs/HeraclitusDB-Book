# A árvore que prova apenas o que promete

> “O universo (que outros chamam a Biblioteca) compõe-se de um número indefinido, e talvez infinito, de galerias hexagonais.”
> — Jorge Luis Borges, “A Biblioteca de Babel”, em *Ficções* (1944)

![Inclusão da aprovação em uma raiz confiável](imagens/cap09-fluxo.png)

Hashes e árvores de Merkle ajudam a verificar integridade e inclusão. Assinaturas podem associar declarações a chaves. Carimbos de tempo (imagine levar a impressão digital de um documento a um cartório de tempo: a autoridade de carimbo, a TSA, assina “vi este hash neste instante” sem precisar ver o documento, e a RFC 3161 é a regra pública desse protocolo; prova que o compromisso foi apresentado àquela autoridade naquele instante, não que o conteúdo era verdadeiro) podem acrescentar evidência temporal. Mas nenhum mecanismo isolado resolve a verdade do mundo.

> — Então está provado — disse EVA.
> — Está provado que estes bytes são estes bytes. O resto continua sendo trabalho de gente.


Um hash não prova autoria. Uma prova de inclusão não prova completude (nada relevante faltando; integridade dos entregues não garante completude). Uma assinatura não prova que o conteúdo assinado é verdadeiro. Um carimbo de tempo depende de protocolo, autoridade e validação.

“O Problema do Aterramento Simbólico” perguntava como um símbolo encosta no mundo; a árvore de Merkle é a resposta de engenharia: encosta por hash, com limite declarado.

— Então não podemos chamar isso de prova? — perguntou EVA.

— Podemos, desde que digamos prova de quê.

A palavra “prova” precisa vir acompanhada da pergunta que responde, das premissas, da raiz de confiança e do procedimento de verificação.

Recalcular um hash e encontrar o mesmo valor prova pouco se a referência veio do mesmo pacote que se quer questionar. Quem troca o arquivo pode trocar o pacote. A árvore de Merkle organiza identidades de muitos registros e produz provas de inclusão pequenas; a raiz, porém, precisa vir de uma referência confiável — outro sistema, uma assinatura, um procedimento de publicação com premissas conhecidas. Se o mesmo adversário substituir conjunto e raiz, entrega outro conjunto perfeitamente consistente. A conta confere; a pergunta histórica continua aberta.

Antes das regras, os dois hashes, porque confundi-los é o erro fácil: o **BLAKE3** é o hash canônico de cada registro e fecha a raiz Merkle de cada segmento selado, dentro do log. O **SHA-256** é o hash da árvore de histórico e de prova, no padrão RFC 6962/9162: a folha dela é o hash canônico do registro tal como foi persistido, e folha e nó levam prefixos de domínio diferentes. BLAKE3 identifica o registro; SHA-256 organiza a prova sobre o conjunto. Um não substitui o outro, e trocar um pelo outro na verificação produz uma raiz que não confere — como deve ser.

No HRKL v6 as regras são explícitas e não são as de um exemplo genérico: domínios distintos para folha, nó e raiz; folha derivada do hash canônico do registro; nó combinando esquerdo e direito com o seu prefixo; raiz final incorporando a contagem de folhas. O último nó de um nível ímpar é **promovido**, não duplicado. Um verificador que duplica a última folha não confere a mesma árvore, mesmo usando o mesmo algoritmo de hash: algoritmo igual não compensa regras diferentes, e a diferença pequena no desenho vira diferença completa no resultado. O acumulador processa em fluxo, sem manter todas as folhas em memória — o que não gera automaticamente qualquer pacote de evidências ou política de exportação.

A prova de inclusão carrega os irmãos do caminho, a posição e as regras; o caminho cresce com o logaritmo do número de folhas, mas “prova pequena” descreve crescimento, não um tamanho universal de bytes. E o alcance é delimitado: inclusão na raiz fornecida não diz se houve revogação (invalidar antes do prazo; o risco mora entre verificar e usar) posterior, se a aprovação era a última, se a retificação foi considerada ou se a exportação reuniu tudo. Uma prova válida da aprovação com a revogação fora da apresentação é o engano da ficha atual em versão criptográfica.

Verificar localmente começa por versões: codec canônico, regras da árvore, comprimentos e limites validados antes de processar, contagem e posição conferidas, identidades recalculadas, comparação com a raiz confiável. Um campo “verificado” dentro do pacote é declaração do produtor; tela offline que só repete a palavra recebida não fez verificação independente. O adjetivo precisa corresponder a uma operação.

Resultados negativos também pedem precisão: verificação que falha pode ser conteúdo alterado, prova errada, raiz errada, codec incompatível ou erro do verificador. Indica que a combinação não satisfaz o contrato; não demonstra ataque nem distribui etiquetas de “hardware” e “fraude”. E o positivo proporcional diz exatamente isto: o conteúdo apresentado produz esta identidade, incluída nesta raiz, sob este contrato. Não diz que o documento é verdadeiro, que a aprovação é legítima ou que nada foi omitido.

Na v4, essa tese ganhou inventário: comprovante por registro conferível fora do banco, estado assinado, árvore no padrão RFC 9162, auditor externo que guarda o último estado assinado e compara históricos, carimbos RFC 3161 com âncoras (referência confiável vinda de fora do pacote verificado; sem ela, a prova se atesta a si mesma) instaladas pelo operador — nenhuma vem pronta. Isso não muda a tese; muda o que já existe para sustentá-la, e cada mecanismo entra com o seu limite: assinatura é da base, não de quem gravou; carimbo depende da autoridade escolhida; âncora institucional real é qualificação (evidência do tamanho da promessa; implementado não é qualificado) do operador, não capacidade que o livro possa declarar pronta. A árvore prova apenas o que promete. O resto é trabalho de quem verifica.

> — A árvore é honesta — disse EVA.
> — Ela promete pouco e cumpre tudo. Queria eu dizer isso de cada reunião.

## O código, sem maquiagem

> “Procurei a mim mesmo.”
> — Heráclito de Éfeso

Trechos reais do HeraclitusDB v4.1.0, copiados do repositório — o leitor pode conferir cada linha na fonte citada.

### Folha e nó com domínios separados (RFC 9162)

 A separação de domínio é de um byte e é tudo: folha é SHA-256 de 0x00 seguido do dado; nó interno é SHA-256 de 0x01 seguido dos dois filhos. Sem esse byte, um nó interno poderia ser apresentado como folha e a prova de inclusão provaria a coisa errada com a matemática certa. É a versão em código da tese do capítulo: a árvore prova inclusão e consistência segundo o padrão — nada além disso.

```rust
/// `SHA-256(0x00 || dado)`.
pub fn folha(dado: &[u8]) -> Hash {
    Sha256::new()
        .chain_update([0u8])
        .chain_update(dado)
        .finalize()
        .into()
}

/// `SHA-256(0x01 || esquerda || direita)`.
pub fn no(esquerda: &Hash, direita: &Hash) -> Hash {
    Sha256::new()
        .chain_update([1u8])
        .chain_update(esquerda)
        .chain_update(direita)
        .finalize()
        .into()
}
```

### O estado assinado é pequeno de propósito

 O estado que o auditor guarda fora do banco cabe em cinco campos: origem, tamanho (quantos registros), raiz, LSN da primeira folha e a hora em que o servidor assinou. É essa pequenez que torna a comparação possível: quem guarda o último estado assinado pode conferir se o histórico apresentado hoje é um crescimento do de ontem, ou uma reescrita com a mesma cara.

```rust
/// Um estado do log: quantos registos tem e a raiz deles.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Estado {
    pub origem: String,
    pub tamanho: u64,
    pub raiz: [u8; 32],
    /// LSN da primeira folha.
    pub base_lsn: u64,
    /// O relógio do servidor quando assinou.
    pub hora: String,
}
```
