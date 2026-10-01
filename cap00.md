# Capítulo 0 — O Assassinato do UPDATE

> *"Tudo flui, nada persiste, nem permanece o mesmo. O que se move apenas parece imóvel à vista cansada."*  
> — Heráclito de Éfeso

---

> **Nota sobre o código:** Todo o código de produção deste livro é escrito em Rust 2021 estável, sem dependência de compiladores nightly ou aceleração proprietária obrigatória. Nomes de tipos, métodos e crates seguem as convenções do ecossistema Rust e do repositório HeraclitusDB; o texto analítico e as explicações conceituais são apresentados integralmente em português.

---

## A cena do crime

Abra o terminal do seu banco de dados relacional favorito. Execute a instrução abaixo:

```sql
UPDATE saldos_bancarios 
SET saldo = 0.00 
WHERE conta_id = 98412;
```

O console responde cordialmente:

```text
UPDATE 1
Query returned successfully in 4ms.
```

Para a engenharia de software tradicional construída a partir dos anos 1970, este comando representa um triunfo de simplicidade. Uma linha foi alterada, a transação foi confirmada com as garantias ACID (Atomicidade, Consistência, Isolamento e Durabilidade), o índice B-Tree foi atualizado e o cliente recebe a confirmação.

Agora, olhe para essa mesma operação sob a ótica de um perito forense da Polícia Federal, de um auditor do Tribunal de Contas da União (TCU) ou de um procurador da Advocacia-Geral da União (AGU):

- Qual era o saldo exato antes das 14h32m08s?
- Quem autorizou a transferência do valor anterior?
- O saldo anterior era fruto de um depósito legítimo ou de um lançamento fraudulento?
- Por qual canal de rede a ordem chegou?
- Foi uma ação humana via console ou um agente autônomo de IA executando uma chamada de ferramenta (*tool call*) desgovernada?

A resposta do banco relacional é o silêncio absoluto. O valor antigo foi sobrescrito no bloco de dados. Na melhor das hipóteses, fragmentos do passado jazem temporariamente em um arquivo rotativo de *Write-Ahead Log* (WAL), aguardando serem reciclados e descartados pelo próximo *checkpoint* ou triturados pelo `VACUUM`.

```text
PARADIGMA TRADICIONAL (SOBREPOSIÇÃO DE ESTADO)
Tempo T0: [ Conta 98412 | Saldo: R$ 500.000,00 ] ──┐
                                                    ▼ (UPDATE: destruição física)
Tempo T1: [ Conta 98412 | Saldo: R$          0,00 ] (O passado foi aniquilado)
```

Você não atualizou dados. Você cometeu um ato de destruição de evidência e chamou isso de engenharia de software.

## A mentira ontológica do estado estático

A ciência da computação passou meio século viciada na ilusão parmenidiana: a ideia de que o universo é composto por "coisas" que possuem "estados" fixos, e que mudar significa substituir o estado anterior pelo estado novo.

No mundo físico real, o estado não existe. O que chamamos de "saldo atual" de uma conta não é uma entidade substancial suspensa no vácuo; é apenas a soma algébrica de todos os créditos e débitos que ocorreram desde o momento em que a conta foi aberta. O saldo é uma conclusão passageira. A realidade palpável são as transações.

Quando um banco de dados armazena apenas a conclusão e joga fora a história, ele comete uma fraude epistemológica. Ele obriga a aplicação a construir muletas artificiais por fora:
- Tabelas de auditoria paralelas (`saldos_audit`), mantidas por triggers frágeis;
- Logs de aplicação em JSON dispersos no Elasticsearch, que perdem sincronia com os commits transacionais;
- Pipelines de CDC (Change Data Capture) que tentam adivinhar a intenção do usuário lendo bytes binários do WAL antes que ele seja reciclado.

Todas essas ferramentas são remendos para compensar uma falha de nascença: **o operador UPDATE é um erro conceitual**.

## O Manifesto HeraclitusDB

O HeraclitusDB nasceu de uma premissa radical:

```text
PARADIGMA HERACLITUSDB (APPEND-ONLY CANÔNICO)
LSN 101: Fact(ContaCriada, id=98412)          ──┐
LSN 102: Fact(Deposito, id=98412, val=500000)  ├─► O RIO FLUI (Fatos Imutáveis)
LSN 103: Fact(Transferencia, id=98412, val=-500000)┘
                                                │
                                                ▼ (Projeção Reconstruível)
                            View(Saldo Atual = R$ 0,00 @ LSN 103)
```

1. **Nada é sobrescrito:** O passado é imutável. Cada acontecimento, observação de sensor, decisão judicial ou ação de agente de IA é registrado como um Fato Canônico em um log contínuo e indelével (*Heraclitus Record-Keeping Log* — HRKL).
2. **O estado é descartável:** O que você chama de tabela, grafo ou índice vetorial não é o banco de dados. É apenas uma *View Materializada*, uma projeção calculada que pode ser destruída e recalculada deterministamente do LSN 0 até o instante atual.
3. **O tempo é ontológico:** A ordem dos acontecimentos não depende do relógio de parede do servidor — que sofre de *clock drift*, desvios de NTP e ataques de manipulação. A ordem é imposta pela física sequencial do Log Sequence Number (LSN) combinada ao Hybrid Logical Clock (HLC).
4. **Verificação criptográfica contínua:** Cada registro é blindado com hashes BLAKE3 estruturados em árvores de Merkle. Alterar um único bit de um evento de cinco anos atrás quebra a raiz de custódia e invalida o log imediatamente.

O assassinato do UPDATE não é uma perda de funcionalidade; é a libertação da integridade.

## Estrutura de tipos — O evento substitui a mutação

No HeraclitusDB, a menor partícula de existência não é uma linha (`Row`) ou um documento (`Doc`), mas um `EventEnvelope` canônico definido no crate `heraclitus-core`:

```rust
// heraclitus-core/src/types.rs
use crate::time::HybridTimestamp;
use blake3::Hash;

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct EventEnvelope {
    /// Número sequencial monótono absoluto no log canônico
    pub lsn: u64,
    /// Identificador global único do evento (UUIDv7 determinístico)
    pub event_id: [u8; 16],
    /// Relógio híbrido lógico que ancora causalidade e tempo físico
    pub hlc: HybridTimestamp,
    /// Causalidade explícita: lista de eventos que causaram diretamente este evento
    pub parents: Vec<[u8; 16]>,
    /// Identidade soberana autenticada (tenant, sensor, agente)
    pub provenance: ProvenanceContext,
    /// Carga útil canônica imutável
    pub payload: EventPayload,
    /// Hash criptográfico BLAKE3 do envelope e de seus predecessores
    pub record_hash: Hash,
}
```

Observe que não existe campo `updated_at`. Não existe método `set_field(&mut self)`. O evento nasce, é selado criptograficamente com BLAKE3 e passa a existir para sempre no rio da história.

No próximo capítulo, dissecaremos por que as salvaguardas tradicionais de mercado — do ACID relacional do Postgres à flexibilidade do MongoDB — são insuficientes para a nova era da computação soberana e da inteligência artificial.
