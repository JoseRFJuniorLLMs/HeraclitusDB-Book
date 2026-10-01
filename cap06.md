# Capítulo 6 — Event Sourcing Não É Padrão Arquitetural — É Ontologia

> *"Você não modela software para refletir como o computador pensa. Você modela software para refletir como o universo acontece."*

---

## O erro de categorização do Event Sourcing

Na literatura de engenharia de software dos anos 2000 — popularizada por mestres como Martin Fowler e Greg Young —, o *Event Sourcing* foi catalogado como um "padrão de arquitetura corporativa" (*Enterprise Design Pattern*).

Essa taxonomia fez com que gerações de arquitetos vissem o Event Sourcing como uma opção cosmética opcional: *"Podemos usar CRUD tradicional com Spring Data ou podemos usar Event Sourcing com Axon Framework / Kafka"*.

O HeraclitusDB rejeita essa equivalência. Event Sourcing não é um padrão arquitetural que você escolhe para ganhar pontos em apresentações de tecnologia; **Event Sourcing é uma declaração ontológica sobre a natureza da realidade**.

```text
A BIFURCAÇÃO ONTOLÓGICA
1. A Ilusão da Substância Estática (Padrão CRUD)
   A realidade é feita de "coisas". As coisas mudam destruindo seu estado anterior.
   -> Resultado: perda de histórico, fragilidade forense, impossibilidade de auditoria real.

2. A Verdade do Devir Processual (HeraclitusDB)
   A realidade é feita de "acontecimentos". O que vemos é a soma dos fatos até o momento.
   -> Resultado: integridade matemática, reprodutibilidade perpétua, fé pública computacional.
```

## O fim dos modelos de dados anêmicos

Considere uma aplicação bancária tradicional construída sobre o modelo relacional CRUD. A tabela `contas` possui:

```sql
CREATE TABLE contas (
    id UUID PRIMARY KEY,
    titular VARCHAR(255),
    saldo DECIMAL(18, 2),
    status VARCHAR(50)
);
```

Quando um cliente entra no cheque especial, um script executa:

```sql
UPDATE contas SET saldo = saldo - 1000.00 WHERE id = '...';
```

Onde está o motivo dessa transação? Onde está o contexto de negócio? Onde está o consentimento? Onde está a verificação de fraude? Tudo isso foi reduzido a uma operação matemática inerte de subtração sobre uma linha de tabela. A aplicação possui um *modelo de domínio anêmico*: os dados não possuem vida, nem história, nem justificativa.

No HeraclitusDB, a mesma situação é modelada como uma sequência de Fatos Intencionais de Primeira Classe:

```rust
// heraclitus-case/src/events.rs
#[derive(Debug, Serialize, Deserialize)]
pub enum BankingFact {
    AccountOpened {
        account_id: [u8; 16],
        owner_cpf: String,
        credit_limit: u64,
    },
    PixTransferRequested {
        transaction_id: [u8; 16],
        from_account: [u8; 16],
        to_account: [u8; 16],
        amount_cents: u64,
        client_device_fingerprint: String,
        anti_fraud_score: f32,
    },
    PixTransferApprovedByPolicy {
        transaction_id: [u8; 16],
        policy_rule_id: String,
        approved_at_lsn: u64,
    },
    FundsDebited {
        account_id: [u8; 16],
        amount_cents: u64,
        resulting_balance_cents: i64,
    }
}
```

Cada fato representa um evento de negócio indiscutível. Se houver uma disputa judicial sobre uma transferência via PIX não autorizada, o juiz e o perito não olham para um saldo seco em uma tabela: eles reproduzem o filme completo da transação, inspecionando o fingerprint do dispositivo, a pontuação do motor antifraude e a regra exata de política que autorizou o débito.

## Idempotência determinística — A chave tripartite

Um dos maiores desafios de sistemas orientados a eventos é o risco de duplicação quando a rede oscila: se um sensor de borda ou conector enviar o mesmo log duas vezes após um timeout, o saldo de um cliente será debitado em dobro?

No HeraclitusDB, a integridade é assegurada por uma **chave de idempotência determinística tripartite**:

```text
IdempotencyKey = BLAKE3(datasource_id || source_offset || fact_id)
```

```rust
// heraclitus-log/src/idempotency.rs
pub fn derive_idempotency_key(
    datasource_id: &str,
    source_offset: u64,
    fact_id: &[u8; 16],
) -> [u8; 32] {
    let mut hasher = blake3::Hasher::new_derive_key("HeraclitusIdempotencyKey/1.0");
    hasher.update(datasource_id.as_bytes());
    hasher.update(&source_offset.to_le_bytes());
    hasher.update(fact_id);
    *hasher.finalize().as_bytes()
}
```

Quando o motor do HeraclitusDB recebe um evento para gravação no log:
1. Ele consulta a tabela em memória de chaves recentes (mantida no crate `heraclitus-memtable`);
2. Se a chave já existir, o motor **descarta a escrita duplicada sem erro** e devolve imediatamente o LSN e o hash do evento original gravado anteriormente;
3. O cliente recebe confirmação de sucesso sem que o log sofra poluição por repetição.

A idempotência deixa de ser um código complexo espalhado em dezenas de microsserviços e passa a ser uma propriedade mecânica inviolável do substrato de armazenamento.
