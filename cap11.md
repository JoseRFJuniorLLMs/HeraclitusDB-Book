# Capítulo 11 — Consistência Real vs. Consistência de Marketing

> *"'Eventual consistency' é apenas o jargão corporativo elegante para dizer: 'a gente ainda não sabe o que aconteceu'."*

---

## O teorema CAP deturpado

Nos anos 2000, o Teorema CAP de Eric Brewer (Consistência, Disponibilidade e Tolerância a Partições) foi transformado pelo marketing da computação em nuvem em uma desculpa universal para construir sistemas desleixados.

Vendeu-se a narrativa de que, como não é possível ter as três propriedades simultaneamente em uma partição de rede, a única escolha moderna seria abrir mão da consistência estrita em favor da "alta disponibilidade":
- Bancos NoSQL passaram a aceitar escritas em nós isolados da rede;
- Saldos bancários entravam em conflito;
- Registros conflitantes eram resolvidos pela heurística do *Last-Write-Wins* (LWW) baseada em relógios descalibrados, apagando dados silenciosamente.

O HeraclitusDB estabelece uma linha clara: **em um sistema de custódia, perícia e soberania estatal, a consistência eventual é uma negligência inaceitável**.

Se o cluster sofrer uma partição de rede física e a maioria dos nós não puder ser consultada para garantir a linearidade da história, o sistema **não deve aceitar escritas no escuro**. Ele deve falhar de forma segura: **Fail-Closed**.

```text
COMPORTAMENTO SOB PARTIÇÃO DE REDE
Cluster com 5 nós (Quórum = 3 nós)

Nó 1 (Líder) │ Nó 2 │ Nó 3  <--- Partição Maioritária (Quórum Ativo)
================================ (Cabo de rede rompido)
Nó 4 (Isolado) │ Nó 5 (Isolado)  <--- Partição Minoritária

Ação do HeraclitusDB nos Nós 4 e 5:
- Tentativa de escrita: RECUSA IMEDIATA com erro `ClusterPartitionedNoQuorum`.
- Não inventa LSNs paralelos;
- Não aceita eventos sem garantia de consenso Raft;
- Preserva a verdade única e evita o split-brain.
```

## O consenso Raft no crate `heraclitus-raft`

A replicação e o consenso distribuído do log canônico do HeraclitusDB são governados pelo crate `heraclitus-raft`, construído sobre o framework assíncrono de alto desempenho `openraft`.

O protocolo garante que um evento só é considerado confirmado quando:
1. O nó Líder recebe o Fato Operacional;
2. O Líder grava o registro no seu HRKL local e replica a entrada para a maioria dos nós seguidores (*Followers*);
3. A maioria confirma a escrita física em disco via ACK;
4. O Líder avança o índice de commit e responde com sucesso ao cliente.

### Snapshotting Canônico e Catch-up
Quando um nó que ficou desligado por duas semanas é reconectado ao cluster, ele não precisa baixar trilhões de comandos de replay de tabelas relacionais. Ele executa uma sincronização cirúrgica:
- Recebe os segmentos selados `.hrkl` e seus manifestos `.hrkm` validados por Merkle;
- Verifica os hashes em paralelo;
- Conecta-se à cauda do segmento ativo do Líder e retoma a replicação sequencial a partir do último LSN local confirmado.

O sistema é imune a *split-brain*: mesmo diante de panes catastróficas de infraestrutura, a linha da história permanece única, linear e imutável.
