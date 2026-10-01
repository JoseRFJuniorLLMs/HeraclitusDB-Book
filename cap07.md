# Capítulo 7 — Causalidade Não É Inferida — É Registrada

> *"parents: Vec<EventId>, ou você não tem um sistema: tem apenas um monte de opiniões desconexas."*

---

## O abismo entre correlação e causalidade

No primeiro livro (*NietzscheDB: O Abismo que Te Observa*), a conexão entre nós do grafo era governada pela lei da plasticidade sináptica hebbiana: *"Neurônios que disparam juntos conectam-se juntos"* (*cells that fire together, wire together*).

Se o conceito A e o conceito B eram acessados frequentemente na mesma janela temporal, o motor do NietzscheDB criava uma aresta entre eles e aumentava seu peso associativo.

Essa abordagem é fascinante para modelos cognitivos, geração de ideias latentes e motores de recomendação. Mas ela comete um erro primário de epistemologia científica: **confunde correlação com causalidade**.

O fato de o canto do galo e o nascer do sol acontecerem simultaneamente todas as manhãs não significa que o galo fez o sol nascer. Em auditoria de segurança cibernética, perícia de crimes financeiros e governança de agentes de IA, inferir causalidade a partir de proximidade temporal é o caminho mais curto para condenar um inocente ou inocentar um fraudador.

```text
INFERÊNCIA ESTATÍSTICA (NIETZSCHEDB)
Evento A (Login de Administrador)  ──┐
                                     ├── (Ocorreram na mesma janela de 2s) ──► Aresta Hebbiana gerada
Evento B (Vazamento de Dados)     ──┘    "Provavelmente relacionados" (Suposição frágil)

CAUSALIDADE EXPLÍCITA (HERACLITUSDB)
Evento A (Login de Administrador) [ID: 0xAA11]
    ▲
    │ (parents = [0xAA11])
Evento B (Criação de Token de API) [ID: 0xBB22]
    ▲
    │ (parents = [0xBB22])
Evento C (Extração de Dados Sigilosos) [ID: 0xCC33]
    └── Rastro de causalidade criptográfico inquebrável: C descende de B que descende de A.
```

## O campo `parents` — O Grafo Acíclico Dirigido (DAG)

No HeraclitusDB, todo evento aceito pelo sistema deve carregar explicitamente seu vetor de ancestrais diretos:

```rust
// heraclitus-core/src/envelope.rs
pub struct EventEnvelope {
    pub lsn: u64,
    pub event_id: [u8; 16],
    pub parents: Vec<[u8; 16]>,
    // ...
}
```

O campo `parents` transforma o log canônico linear em um poderoso **Grafo Acíclico Dirigido (DAG) de Causalidade**.

Quando uma aplicação, conector ou agente autônomo registra uma ação, ele é obrigado a declarar: *"Esta ação está sendo tomada em resposta direta aos eventos X e Y"*.

### Exemplo em Governança de Agentes de IA
Imagine um agente autônomo baseado em Large Language Models encarregado de aprovar compras públicas em uma prefeitura:

1. **Evento 1 (`EditalPublicado`):** LSN 1001, ID `0x01`.
2. **Evento 2 (`PropostaRecebida`):** LSN 1002, ID `0x02`, `parents = [0x01]`.
3. **Evento 3 (`AnaliseDoAgenteExecutada`):** LSN 1003, ID `0x03`, `parents = [0x02]`. O agente analisou a proposta e emitiu parecer favorável.
4. **Evento 4 (`EmpenhoEmitido`):** LSN 1004, ID `0x04`, `parents = [0x03]`.

Se o Ministério Público auditar o processo dois anos depois, ele não precisa "adivinhar" por que o empenho foi emitido. O crate `heraclitus-index-graph` percorre o grafo causal de trás para frente a partir do ID `0x04` e entrega a cadeia ininterrupta de justificativas:

$$\text{Empenho} \xrightarrow{\text{parents}} \text{Decisão do Agente} \xrightarrow{\text{parents}} \text{Proposta} \xrightarrow{\text{parents}} \text{Edital}$$

Se o agente alegar que emitiu o empenho por causa de uma certidão negativa que não consta no vetor `parents`, a alegação é sumariamente descartada como alucinação ou fraude.

## Detecção de bifurcações e anomalias de causalidade

A causalidade explícita permite ao HeraclitusDB detectar ataques sofisticados que passam despercebidos por bancos tradicionais:

### 1. Ataque de Causalidade Retroativa (Time-Warp Attack)
Um invasor tenta registrar um evento fraudulento alegando que ele foi causado por um evento que ocorreu há três semanas, mas sem que nenhuma transação intermediária o mencione.
- O subsistema `heraclitus-sentinel` compara o LSN dos `parents` com o LSN atual; se o delta causal ultrapassar o limiar de tolerância sem justificativa estruturada, o evento é enviado para a quarentena criptografada.

### 2. Violação de Monotonicidade Lógica
Um evento malicioso declara como `parent` um ID de evento cujo LSN é **maior** do que o seu próprio LSN (o filho tentando ser pai do pai).
- O motor de admissão rejeita a gravação na raiz com o erro `CausalParadoxDetected`, interrompendo o pipeline antes de comprometer o disco.

Com a Parte I e a Parte II concluídas, estabelecemos as bases filosóficas, ontológicas e estruturais do HeraclitusDB. Na Parte III, entraremos no território da engenharia de combate: como o código em Rust sobrevive a falhas físicas de hardware, ataques de injeção de crash e a ilusão das GPUs no **Capítulo 8**.
