# Capítulo 3 — O Crime Original — Sobrescrever o Passado

> *"O passado não está morto. Ele nem sequer é passado."*  
> — William Faulkner

---

## O princípio da irrefutabilidade

Em qualquer ramo da atividade humana que envolva responsabilidade — contabilidade, direito, medicina, aviação civil —, apagar o que foi registrado anteriormente é considerado crime ou falha gravíssima.

- Quando um contador erra um lançamento no livro razão contábil, ele não usa corretor líquido sobre o papel nem rasga a página. Ele faz um **estorno**: registra um novo lançamento de crédito ou débito que anula contabilmente o efeito do anterior, preservando visíveis tanto o erro quanto a correção.
- Quando um médico altera a prescrição de um paciente em um prontuário, a anotação anterior não desaparece. O sistema mantém o registro do primeiro medicamento, o horário da mudança e a justificativa clínica da nova droga.
- Quando a caixa-preta de uma aeronave registra os parâmetros de voo, ela não sobrescreve os dados dos motores a cada três segundos; ela grava um fluxo ininterrupto de telemetria até o pouso.

Apenas na engenharia de software tradicional construiu-se a aberração de considerar normal o ato de sobrescrever registros diretamente no disco. Criou-se uma indústria inteira de aplicações que atualizam colunas de bancos relacionais com comandos `UPDATE` cegos, destruindo o histórico e gerando vulnerabilidades sistêmicas que custam bilhões de dólares todos os anos em fraudes corporativas e desvios governamentais.

```text
A LINHA DO TEMPO DA IRREFUTABILIDADE
T0: Evento A registrado (Assinatura do Edital)      ──► Gravado em pedra criptográfica
T1: Evento B registrado (Impugnação por Licitante)  ──► Gravado em pedra criptográfica
T2: Evento C registrado (Retificação do Edital)     ──► Gravado em pedra criptográfica

TENTATIVA DE FRAUDE RETROATIVA:
Atacante tenta alterar o Evento A às escondidas no tempo T3.
Resultado no HeraclitusDB:
- O hash do Evento A muda;
- A raiz Merkle do Bloco T0 diverge;
- A cadeia de custódia BLAKE3 quebra;
- O alarme do Sentinel dispara no L0 e a transação é sumariamente rejeitada.
```

## A virada copernicana — Do estado ao acontecimento

Para construir um sistema verdadeiramente seguro e soberano, o arquiteto precisa passar por uma virada copernicana de mentalidade. É preciso parar de pensar em termos de substantivos e começar a pensar em termos de verbos.

Não modele tabelas de `Usuarios`, `Contratos`, `Processos` ou `Produtos`. Modele os acontecimentos que dão origem e transformam essas entidades:
- Não existe uma tabela `Usuarios` com uma coluna `endereco`: existe o fato `UsuarioCadastrado` e os fatos subsequentes `EnderecoAlterado`.
- Não existe uma tabela `ProcessosJudiciais` com uma coluna `status = 'JULGADO'`: existe o fato `ProcessoDistribuido`, `PetiçãoJuntada`, `AudienciaRealizada` e `SentencaPublicada`.

Essa abordagem garante quatro propriedades inegociáveis:

1. **Reprodutibilidade Total:** O sistema pode reconstruir exatamente o que qualquer usuário, agente ou autoridade enxergava em qualquer microssegundo do passado.
2. **Imunidade a Fraudes Retroativas:** Nenhuma alteração pode ser injetada no meio da história sem quebrar a matemática das assinaturas em cascata.
3. **Compreensão Causal Nativa:** Se um sistema tomou uma decisão errada, a trilha forense revela não apenas o erro, mas o conjunto exato de fatos que alimentou aquela inferência.
4. **Admissibilidade Jurídica:** Provas extraídas de um log append-only com árvores Merkle e carimbos de tempo certificados possuem fé pública e sustentação em tribunais sob a Lei da Cadeia de Custódia (Lei 13.964/2019 do Código de Processo Penal brasileiro).

## A anatomia de um Fato Canônico

No HeraclitusDB, todo acontecimento admitido no sistema recebe um selo canônico estruturado antes de ser escrito no subsistema físico de armazenamento:

```rust
// heraclitus-core/src/fact.rs
use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize)]
pub struct OperationalFact {
    /// Versão do contrato canônico (ex: "operational-fact/1.0")
    pub schema_version: String,
    /// Identificador do tenant governamental (ex: "gov.br/agu")
    pub tenant_id: String,
    /// Identificador estável da fonte de dados (ex: "postgresql://db-proc/sei")
    pub datasource_id: String,
    /// Sensor ou conector que capturou o fato na borda (ex: "forge-edge-01")
    pub sensor_id: String,
    /// Carimbo temporal em microssegundos desde o Unix Epoch
    pub observed_at_micros: u64,
    /// Tipo de evento de negócio
    pub event_type: String,
    /// Dados estruturados do fato
    pub payload: serde_json::Value,
}
```

Observe que os campos `tenant_id`, `datasource_id` e `sensor_id` não são metadados opcionais deixados a critério do desenvolvedor. Eles são **campos autenticados de primeira classe**. Alterar qualquer um deles altera a folha da árvore Merkle e invalida a raiz criptográfica do segmento.

Não existe valor padrão para eles. Se um conector tentar injetar um log sem declarar explicitamente quem observou, onde e sob qual jurisdição institucional, o motor de ingestão recusa o arranque imediatamente.

Com a tese filosófica consolidada e o crime do UPDATE desmascarado, adentraremos na Parte II do livro para explorar o coração físico do HeraclitusDB: o motor de persistência append-only **HRKL v6**.
