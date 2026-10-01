# Capítulo 9 — Merkle ou Mentira — A Matemática da Desconfiança

> *"Em Deus nós confiamos. Todos os outros devem apresentar provas criptográficas de inclusão."*

---

## O fim da confiança cega

Em um banco de dados relacional clássico, a integridade é uma questão de confiança institucional: você confia no administrador do banco (DBA), confia na empresa de hospedagem e confia que o sistema operacional não sofreu ataques de rootkit.

Se um perito perguntar ao DBA: *"Estes 10.000 registros de logs de auditoria foram alterados?"*, o DBA responderá: *"Não, veja como a tabela está intacta e os logs do syslog estão limpos"*.

Isso não é prova; é um testemunho verbal de quem tem poder de alterar tanto a tabela quanto o syslog.

No HeraclitusDB, adota-se o princípio da **Verificação Matemática Independente**:
- O banco não pede que você confie nele;
- O banco fornece a você um **recibo matemático portátil**;
- Você pode desligar o servidor, levar o arquivo `.hrkm` e uma prova de inclusão de 400 bytes para uma máquina isolada sem conexão de rede e comprovar, com um programa em Rust de dez linhas, que o evento fazia parte daquele lote quando ele foi selado.

```text
ÁRVORE DE MERKLE EM BLAKE3 DO HERACLITUSDB
                          [ Raiz do Segmento (Root Hash) ]
                                    /        \
                    [ H_12 ]                          [ H_34 ]
                    /      \                          /      \
            [ H_1 ]          [ H_2 ]          [ H_3 ]          [ H_4 ]
               │                │                │                │
            [ LSN 0 ]        [ LSN 1 ]        [ LSN 2 ]        [ LSN 3 ]

PROVA DE INCLUSÃO (AUDIT PATH) PARA O LSN 1:
Para provar que o LSN 1 está dentro da Raiz sem ler os outros 99.999 eventos:
Você só precisa de: [ Hash(LSN 1), H_1, H_34 ].
Tamanho da prova: O(log2 N). Para 1 milhão de eventos, a prova tem ~640 bytes!
```

## Por que BLAKE3?

O HeraclitusDB padronizou todas as operações criptográficas sobre o **BLAKE3**, implementado no crate `heraclitus-crypto`:

1. **Estrutura Nativa de Merkle Tree:** O algoritmo BLAKE3 não processa bytes linearmente como SHA-256; ele calcula hashes internamente em uma árvore de Merkle balanceada com blocos de 1.024 bytes.
2. **Paralelismo com SIMD:** Utiliza instruções portáteis AVX-512, AVX2 e ARM NEON, atingindo velocidades superiores a **12 GB por segundo por núcleo**, saturando barramentos PCIe Gen4/Gen5 sem estrangular a CPU.
3. **Separação de Domínios (Domain Separation):** Evita ataques de colisão sintética através de marcadores fixos de contexto (`derive_key` e prefixos de nós internos vs. folhas).

## Verificação de provas offline

Veja como é simples a estrutura de verificação no crate `heraclitus-crypto`:

```rust
// heraclitus-crypto/src/merkle.rs
use blake3::{Hash, Hasher};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct MerkleProof {
    pub leaf_index: u64,
    pub total_leaves: u64,
    pub audit_path: Vec<[u8; 32]>,
}

impl MerkleProof {
    pub fn verify(&self, root_hash: &Hash, leaf_hash: &Hash) -> bool {
        let mut current = *leaf_hash;
        let mut idx = self.leaf_index;

        for sibling in &self.audit_path {
            let mut hasher = Hasher::new();
            if idx % 2 == 0 {
                hasher.update(current.as_bytes());
                hasher.update(sibling);
            } else {
                hasher.update(sibling);
                hasher.update(current.as_bytes());
            }
            current = hasher.finalize();
            idx /= 2;
        }

        current == *root_hash
    }
}
```

Se um invasor alterar um único caractere no payload do LSN 1, o `leaf_hash` mudará. Ao refazer o cálculo em árvore subindo pelo `audit_path`, o hash final convergirá para um valor completamente diferente do `root_hash` selado no manifesto assinado digitalmente. A tentativa de fraude é desmascarada de forma matemática, determinística e irrefutável.
