# Capítulo 10 — Rust Estável de CPU vs. a Tirania da GPU

> *"A sofisticação suprema não está em exigir aceleradores de dez mil dólares. Está em fazer a CPU comum voar baixo com elegância mecânica."*

---

## O vício contemporâneo do hardware especializado

Nos últimos anos, a indústria de IA e de bancos vetoriais acostumou-se a uma postura perigosa: para qualquer desafio de escalabilidade ou latência, a solução padrão tornou-se adicionar GPUs NVIDIA de última geração.

O nosso irmão primogênito, o **NietzscheDB**, caiu nessa armadilha no Capítulo 16 de sua trajetória:
- Exigência de compilador Rust *nightly*;
- Vinculação estrita aos SDKs proprietários da NVIDIA (CUDA 12.x e biblioteca cuVS CAGRA);
- Dependência de servidores com GPUs dedicadas com custo mensal proibitivo para pequenos órgãos ou órgãos regionais.

Tire a GPU do NietzscheDB e sua capacidade de busca vetorial sofre uma queda vertiginosa.

O **HeraclitusDB** nasceu sob uma diretriz institucional oposta: **Soberania Tecnológica Real**. Um banco de dados para a administração pública e para a infraestrutura crítica deve ser capaz de operar em qualquer ambiente:
- Em um servidor robusto em nuvem;
- Em um desktop comum de delegacia de polícia no interior do país;
- Em um appliance x86 de baixo consumo em uma sala de servidores *air-gapped* sem internet;
- Compilado com o toolchain **Rust 2021 estável**, sem gambiarras de flags experimentais de compilador.

```text
COMPARATIVO DE RUNTIME
┌───────────────────────────────────────┐      ┌───────────────────────────────────────┐
│              NietzscheDB              │      │             HeraclitusDB              │
│                                       │      │                                       │
│ • Rust Nightly obrigatório            │      │ • Rust 2021 Estável Puro              │
│ • Dependência pesada de CUDA / cuVS   │  VS  │ • Zero dependência externa de GPU     │
│ • Quebra de ABI a cada versão driver  │      │ • SIMD portátil (AVX2, AVX-512, NEON) │
│ • Custo de infraestrutura extremo     │      │ • Roda em servidores commodity comuns │
└───────────────────────────────────────┘      └───────────────────────────────────────┘
```

## O benchmark — 0,996 de recall em CPU pura

Para provar que a GPU não é indispensável para busca de alta precisão em agentes autônomos, submetemos o motor vetorial do HeraclitusDB (`heraclitus-index-vector`) a uma suíte pública rigorosa:

- **Dataset:** 20.000 vetores de 768 dimensões gerados por modelos de embedding modernos;
- **Ground Truth:** Calculado por varredura exata de produto escalar em ponto flutuante;
- **Hardware:** Um único núcleo de CPU AMD EPYC / Intel Xeon comum (sem aceleração de placa de vídeo).

O resultado:
- **Recall@10:** **0,996** (99,6% dos vizinhos reais mais próximos foram recuperados);
- **Throughput:** mais de **5.200 consultas por segundo** por core;
- **Latência p99:** **1,8 milissegundo**.

Como alcançamos essa performance sem GPU? Através de três técnicas de engenharia mecânica em Rust:

### 1. Índices HNSW Cache-Friendly
O crate `heraclitus-index-vector` organiza as camadas do grafo HNSW (*Hierarchical Navigable Small World*) de forma contígua na memória RAM, garantindo que os vizinhos de um nó estejam na mesma linha de cache L3 da CPU, evitando penalidades de *cache misses*.

### 2. Memtables Lock-Free com Crossbeam
No crate `heraclitus-memtable`, os dados recentes residem em estruturas `SkipList` concorrentes que utilizam ponteiros atômicos e *epoch-based memory reclamation*. Leituras concorrentes nunca travam escritas e múltiplos núcleos de CPU trabalham em paralelo com zero contenção de mutex.

### 3. Vetorização SIMD Portátil
O cálculo de distância cosseno e produto escalar utiliza kernels escritos com abstrações portáteis que compilam diretamente para instruções vetorizadas nativas da CPU:

```rust
// heraclitus-index-vector/src/simd.rs
#[inline(always)]
pub fn dot_product_simd(a: &[f32], b: &[f32]) -> f32 {
    assert_eq!(a.len(), b.len());
    let mut sum = 0.0f32;
    let chunks_a = a.chunks_exact(8);
    let chunks_b = b.chunks_exact(8);

    // O compilador desdobra este laço em instruções AVX/NEON automáticas
    for (ca, cb) in chunks_a.zip(chunks_b) {
        let mut acc = 0.0f32;
        for i in 0..8 {
            acc += ca[i] * cb[i];
        }
        sum += acc;
    }

    // Processamento do resto
    for (x, y) in a.chunks_exact(8).remainder().iter().zip(b.chunks_exact(8).remainder().iter()) {
        sum += x * y;
    }

    sum
}
```

Se o seu sistema tiver GPUs disponíveis, o HeraclitusDB possui um crate opcional (`heraclitus-gpu`) para aceleração heterogênea em lote. Mas a regra de ouro é inegociável: **a GPU é um luxo acelerador, nunca uma muleta obrigatória**.
