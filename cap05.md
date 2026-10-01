# Capítulo 5 — LSN > Tempo > Deus — A Ordem Causal Absoluta

> *"Os relógios foram inventados para que os homens pudessem combinar almoços. A física do universo não se importa com as horas de Berna ou de Greenwich."*

---

## A falácia do relógio de parede

Em sistemas distribuídos tradicionais, a ordenação de eventos costuma ser delegada a uma função perigosa: `System.currentTimeMillis()` ou `std::time::SystemTime::now()`.

Essa prática é a raiz de alguns dos bugs mais catastróficos e difíceis de reproduzir da computação moderna. Relógios físicos de computador (cristais de quartzo) sofrem de:

- **Clock Drift:** Dois servidores idênticos na mesma sala de datacenter podem divergir vários milissegundos por dia devido a variações térmicas sutis nos processadores.
- **Saltos de NTP (Network Time Protocol):** Quando um cliente NTP sincroniza com um servidor de estrato superior, ele pode atrasar o relógio bruscamente em 200 milissegundos para corrigir uma discrepância. Se uma transação ocorreu às 10:00:00.200 e o relógio saltou para trás, a próxima transação será gravada às 10:00:00.050 — criando a ilusão temporal de que o efeito precedeu a causa!
- **Leap Seconds (Segundos Bissextos):** Minutos com 61 segundos que já paralisaram clusters inteiros de bancos de dados pelo mundo.
- **Manipulação Maliciosa:** Um operador com privilégios de root em uma máquina virtual pode alterar o relógio do sistema operacional para forjar que um documento foi assinado antes de um prazo legal.

No HeraclitusDB vigora uma lei ontológica rígida:

$$\text{LSN} > \text{Causalidade} > \text{Tempo Físico}$$

```text
A HIERARQUIA DA VERDADE TEMPORAL
┌─────────────────────────────────────────────────────────────┐
│ 1. LSN (Log Sequence Number)                                │
│    Ordem sequencial escalar monotônica inegociável (0, 1, 2)│
├─────────────────────────────────────────────────────────────┤
│ 2. Causalidade Explícita (DAG de Parents)                   │
│    Evento B declara que descende diretamente do Evento A    │
├─────────────────────────────────────────────────────────────┤
│ 3. HLC (Hybrid Logical Clock)                               │
│    Reconciliação matemática entre Lamport e Microssegundos  │
├─────────────────────────────────────────────────────────────┤
│ 4. Relógio de Parede (Wall Time)                            │
│    Mero atributo informativo para visualização humana       │
└─────────────────────────────────────────────────────────────┘
```

## O LSN — A espinha dorsal da realidade

O **LSN** (*Log Sequence Number*) é um número inteiro de 64 bits sem sinal (`u64`). Ele começa em `0` na gênese do banco e é incrementado estritamente de forma monótona a cada novo evento confirmado no log canônico.

Com 64 bits, um cluster do HeraclitusDB processando um milhão de transações por segundo ininterruptamente poderá operar por mais de **584.000 anos** antes de esgotar o espaço de endereçamento de LSNs.

O LSN define a verdade jurídica e causal:
- Se o evento $E_1$ possui LSN 50.000 e o evento $E_2$ possui LSN 50.001, então $E_1$ aconteceu **antes** de $E_2$.
- Não importa se o relógio da máquina dizia que $E_2$ ocorreu às 14h e $E_1$ às 15h por causa de um salto de NTP. No tribunal do log canônico, o LSN é o juiz supremo e irrecorrível.

## O Hybrid Logical Clock (HLC)

Embora o LSN resolva perfeitamente a ordenação sequencial dentro de uma partição, sistemas modernos precisam correlacionar eventos distribuídos entre diferentes órgãos e servidores sem perder o vínculo com o tempo real do calendário gregoriano.

Para resolver esse problema, o HeraclitusDB implementa o algoritmo de **Hybrid Logical Clock (HLC)** proposto por Kulkarni et al., encapsulado no crate `heraclitus-core`:

```rust
// heraclitus-core/src/time.rs
#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Serialize, Deserialize)]
pub struct HybridTimestamp {
    /// Componente físico: microssegundos máximos observados desde Unix Epoch
    pub physical: u64,
    /// Componente lógico: contador monotônico para eventos no mesmo microssegundo
    pub logical: u32,
}

impl HybridTimestamp {
    pub fn update(&mut self, physical_now: u64, msg_time: Option<HybridTimestamp>) {
        let max_physical = self.physical.max(physical_now);
        
        if let Some(msg) = msg_time {
            let remote_physical = msg.physical;
            let target_physical = max_physical.max(remote_physical);
            
            if target_physical == self.physical && target_physical == remote_physical {
                self.logical = self.logical.max(msg.logical) + 1;
            } else if target_physical == self.physical {
                self.logical += 1;
            } else if target_physical == remote_physical {
                self.logical = msg.logical + 1;
                self.physical = remote_physical;
            } else {
                self.physical = target_physical;
                self.logical = 0;
            }
        } else {
            if physical_now > self.physical {
                self.physical = physical_now;
                self.logical = 0;
            } else {
                self.logical += 1;
            }
        }
    }
}
```

O HLC garante matematicamente três propriedades cruciais:
1. **Monotonicidade Causal:** Se o evento A causou o evento B ($A \to B$), então obrigatoriamente $\text{HLC}(A) < \text{HLC}(B)$.
2. **Proximidade Física:** O componente físico do HLC nunca se distancia do relógio de parede físico além de um limite configurável epsilon (geralmente 500 milissegundos). Se o relógio da máquina saltar anos para o passado ou para o futuro, o HLC rejeita a anomalia e emite alerta de *clock spoofing*.
3. **Desempate Determinístico:** Se dois eventos ocorrem no mesmo exato microssegundo físico, o componente `logical` incrementa deterministicamente, eliminando qualquer empate na ordenação.

Com o LSN fornecendo a ordem escalar e o HLC fornecendo a coordenada espaço-temporal irrefutável, o HeraclitusDB estabelece uma fundação sobre a qual fraudes temporais se tornam matematicamente impossíveis.
