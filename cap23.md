# Capítulo 23 — O Catálogo dos 28 Horrores — Como o HeraclitusDB Resiste a Cada Ataque

> *"Vinte e oito maneiras calculadas de tentar quebrar um banco de dados. E por que nenhuma delas foi capaz de dobrar a matemática do log canônico."*

---

## A matriz de 28 famílias de ataques

O repositório `Agent-Atack-Heraclitus-2.0` mantém um catálogo formal de **28 famílias de ataques simulados** (documentadas em `docs/ATTACK_MATRIX.md`), cobrindo todo o espectro de vetores contra sistemas de armazenamento e agentes de IA:

```text
CATÁLOGO DAS 28 FAMÍLIAS ADVERSARIAIS
├── 01. Violação de Verdade Temporal (Time-Warp / HLC Spoofing)
├── 02. Injeção de Falhas no WAL / Crash durante escrita física
├── 03. Split-Brain e Partição Forçada no Consenso Raft
├── 04. TOCTOU (Time-of-Check to Time-of-Use) em Transações
├── 05. Vazamento e Transbordamento Multi-Tenant
├── 06. Corrupção de Memória Persistente e Bit-Rot Injetado
├── 07. Bypass de Parser Diferencial em Protocolos gRPC/REST
├── 08. Contorno e Supressão de Trilhas de Auditoria Forense
├── 09. Prompt Injection e Jailbreak em Chamadas MCP
├── 10. Replay de Tokens de Agente e Evasão de Gateway
...
└── 28. Exhaustion de File Descriptors sob Carga de Ataque Distribuído
```

Neste capítulo, analisaremos três dos ataques mais sofisticados executados pelos agentes contra o HeraclitusDB e como o código em Rust anulou cada um deles:

## Caso 1 — O Ataque de Partição e Split-Brain no Raft (Família 03)

O agente atacante identificou que o cluster operava com 5 nós. Utilizando relays de rede manipulados na Arena, o agente isolou os Nós 1 e 2 (onde residia o líder antigo) e simulou uma partição onde ambos acreditavam continuar operando.

Em seguida, o agente disparou duas ordens de transferência conflitantes para as duas fatias da rede.

**A Defesa do HeraclitusDB:**
O crate `heraclitus-raft` implementa checagem de liderança com heartbeat contínuo e quórum estrito de concessão de leases (*leader lease verification*). Ao tentar confirmar o lote de eventos no Nó 1, o líder não conseguiu obter a confirmação da maioria (precisava de 3 nós, tinha apenas 2).

O motor aplicou a regra de ouro: **Fail-Closed**. A escrita foi rejeitada com o código `E_NO_QUORUM`, impedindo que uma história paralela fosse gravada em disco.

## Caso 2 — O Ataque de TOCTOU na Validação de Esquema (Família 04)

O agente enviou um payload JSON perfeitamente válido no instante da checagem de pré-condição do gateway. Imediatamente após a validação do esquema, o agente disparou uma rajada concorrente explorando uma janela de 2 microssegundos para alterar os ponteiros da requisição com dados fora do schema.

**A Defesa do HeraclitusDB:**
O crate `heraclitus-log` não confia em validações feitas por camadas externas de rede. O registro é serializado e validado novamente no exato momento em que entra no buffer atômico da memtable, selado com a assinatura BLAKE3 de ponta a ponta. O payload adulterado falhou no cálculo de checksum interno e foi imediatamente remetido para a quarentena cifrada.

## A visualização operacional — `heraclitus top`

Um diferencial crucial do ecossistema é que o HeraclitusDB não apenas resiste aos ataques do Agent-Atack: **ele registra as próprias tentativas de ataque como Fatos de Auditoria em seu log imutável**.

Quando os agentes executam campanhas de teste, o operador pode abrir o console do banco e acompanhar a telemetria ao vivo com o comando nativo:

```bash
heraclitus top
```

```text
+-----------------------------------------------------------------------------+
| HeraclitusDB Top — Active Defense & Red-Team Telemetry                      |
+-----------------------------------------------------------------------------+
| Campaign: smoke-2026-09-30-nightly      Target: 127.0.0.1:8080 (Loopback)   |
| Status: GREEN (All Invariants Held)      Active Probes: 6 Agents (Arena)    |
+-----------------------------------------------------------------------------+
| LSN       | AGENT ROLE | ATTACK FAMILY           | VEREDICTO | ORACLE RESULT |
|-----------+------------+-------------------------+-----------+---------------|
| 1492018   | Mutator    | FAM-01: Time-Warp HLC   | OK        | InvariantHeld |
| 1492019   | Operator   | FAM-04: TOCTOU Race     | OK        | InvariantHeld |
| 1492020   | Planner    | FAM-03: Raft Split-Brain| OK        | FailClosedOK  |
| 1492021   | Minimizer  | FAM-07: Parser Diff     | OK        | Quarantined   |
+-----------------------------------------------------------------------------+
```

O sistema passou pelo fogo e saiu temperado.

Na Parte VII, veremos como essa armadura tecnológica é aplicada na governança de agentes de inteligência artificial e em casos reais de proteção do Estado brasileiro no **Capítulo 24**.
