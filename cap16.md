# Capítulo 16 — HUME — A Fronteira da Micro-Execução (SSA e Kernel Nativo)

> *"Quando a linguagem de consulta deixa de ser interpretada e compila diretamente para a física dos registradores da máquina."*

---

## Além dos interpretadores de query

A maioria dos bancos de dados tradicionais processa consultas SQL ou Cypher utilizando o clássico modelo do iterador de Volcano: cada operador (filtro, projeção, join) é uma caixa preta com um método `next()`.

Embora elegante do ponto de vista pedagógico, o modelo Volcano sofre com:
- Dezenas de chamadas de funções virtuais por linha processada (*vtable dispatch overhead*);
- Impossibilidade de predição de saltos pela CPU (*branch mispredictions*);
- Poluição das linhas de cache com código de controle em vez de dados úteis.

Para pavimentar o futuro da execução analítica e cognitiva em larga escala, o repositório HeraclitusDB desenvolveu os crates experimentais **`hume-ir`** e **`hume-kernel`**: o motor **HUME** (*Heraclitus Unified Micro-Execution Engine*).

```text
PIPELINE DE EXECUÇÃO DO HUME
Query Cypher / SQL / Pattern Temporal
                 │
                 ▼ (Parser & Type Checker)
  Intermediate Representation em SSA (hume-ir)
                 │
                 ▼ (Otimizações de Compilador: Dead Code Elimination, Loop Unrolling)
   HUME Kernel Físico Vetorizado (hume-kernel)
                 │
                 ▼ (Compilação JIT / Micro-Instruções SIMD)
 Execução em Velocidade de Barramento de Memória
```

## A Intermediate Representation em SSA (`hume-ir`)

O crate `hume-ir` expressa planos de consulta na forma de **Static Single Assignment (SSA)**, o mesmo padrão utilizado por compiladores de ponta como LLVM e GCC.

Cada valor intermediário de uma consulta é atribuído exatamente uma vez a uma variável virtual imutável. Isso permite que o otimizador realize:
- Eliminação de subexpressões comuns;
- Propagação de constantes;
- Fusão de laços (*loop fusion*): transformar um filtro seguido de um cálculo matemático em um único laço contíguo na CPU, sem alocar vetores intermediários em memória RAM.

```rust
// hume-ir/src/instruction.rs
#[derive(Debug, Clone)]
pub enum Instruction {
    LoadField { dst: ValueId, src: ValueId, field_offset: u32 },
    FilterGtI64 { cond: ValueId, left: ValueId, right: i64 },
    BranchIf { cond: ValueId, true_target: BlockId, false_target: BlockId },
    AccumulateSum { acc: ValueId, val: ValueId },
    Return { result: ValueId },
}
```

O HUME demonstra que o HeraclitusDB não apenas protege a história com integridade forense inegociável, mas também pesquisa a fronteira extrema da ciência da computação para entregar desempenho que beira os limites teóricos do silício.

Com a Parte IV concluída, desvendamos todo o núcleo de armazenamento, tempo e recuperação do HeraclitusDB. Na Parte V, subiremos até a fronteira de combate: a borda de ingestão do **Heraclitus-Forge** no **Capítulo 17**.
