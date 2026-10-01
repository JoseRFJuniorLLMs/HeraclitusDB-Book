# Capítulo 1 — Postgres Mentiu Para Você (E o MongoDB Te Fez de Refém)

> *"A verdade é que as pessoas preferem a ilusão de certeza ao desconforto de uma realidade irrefutável."*

---

## O mito dourado do ACID

Durante quarenta anos, a sigla ACID foi ensinada nos cursos de computação como o padrão ouro da integridade de dados. Se um sistema é ACID, fomos condicionados a acreditar que ele é confiável.

Mas o que o ACID realmente garante?

- **Atomicidade:** Ou a transação acontece inteira, ou nada acontece.
- **Consistência:** As regras de integridade declaradas (como chaves estrangeiras e checagens de tipo) não são violadas.
- **Isolamento:** Transações concorrentes não enxergam estados intermediários umas das outras.
- **Durabilidade:** Uma vez confirmada a transação, os dados sobrevivem a quedas de energia.

Preste atenção estrita ao que **não** está no ACID:
- O ACID não garante que o valor gravado corresponde ao que realmente aconteceu no mundo real.
- O ACID não garante que quem enviou a transação tinha poderes legítimos para fazê-lo.
- O ACID não garante a preservação do que existia antes da confirmação.
- O ACID não fornece uma prova matemática que possa ser verificada por um terceiro fora do servidor.

Em termos simples: o ACID garante apenas a **consistência interna de uma ficção sobrescrita**. Se um operador mal-intencionado com acesso administrativo executar um script que zera o saldo de credores do Estado ou apaga os registros de um processo licitatório, o PostgreSQL executará a transação com impecável perfeição ACID. Ele gravará a fraude de forma atômica, isolada e durável.

## MVCC — O necrotério temporário do PostgreSQL

O PostgreSQL utiliza internamente uma técnica sofisticada chamada *Multi-Version Concurrency Control* (MVCC). Para permitir que leituras não bloqueiem escritas e escritas não bloqueiem leituras, o Postgres não sobrescreve a linha imediatamente no disco quando você emite um `UPDATE`.

Em vez disso, ele marca a linha antiga como morta (anotando um identificador de transação `xmax`) e insere uma nova versão da linha com outro identificador (`xmin`).

```text
POSTGRESQL MVCC (ARQUITETURA DE LINHAS MORTAS)
+----------------------------------------------------------------+
| Bloco de Página (8 KB)                                         |
|                                                                |
| [Linha v1: Saldo R$ 500k | xmin=100 | xmax=105 (Morta)]        |
| [Linha v2: Saldo R$   0k | xmin=105 | xmax=0   (Viva)]         |
+----------------------------------------------------------------+
         │
         ▼ (Execução periódica do VACUUM)
+----------------------------------------------------------------+
| Bloco de Página Pós-VACUUM                                     |
|                                                                |
| [Espaço Vazio / Sobrescrito com novos dados aleatórios]         |
| [Linha v2: Saldo R$   0k | xmin=105 | xmax=0   (Viva)]         |
+----------------------------------------------------------------+
```

À primeira vista, o leitor desavisado poderia exclamar: *"Mas então o Postgres é append-only! Ele guarda as versões antigas!"*

Não. O MVCC do Postgres não foi concebido como uma máquina do tempo; foi concebido como uma fila de espera para o incinerador de lixo. A função do processo `VACUUM` é especificamente varrer os blocos de disco, localizar as linhas mortas e marcar aquele espaço físico como reutilizável para novas escritas.

O passado no Postgres é um estorvo operacional que gera inchaço de tabela (*table bloat*), degrada o desempenho de índices e precisa ser sumariamente destruído para manter o banco vivo. O Postgres não apenas apaga a história: ele possui um daemon em background cujo único trabalho é garantir que os vestígios do passado desapareçam o mais rápido possível.

## MongoDB e a miragem do JSON amorfo

Se o Postgres pecou pelo excesso de rigidez e pela reciclagem forçada do passado, o ecossistema NoSQL — capitaneado pelo MongoDB — cometeu um pecado ainda mais grave: o abandono completo da ordem causal e da proveniência.

O MongoDB prometeu a "liberdade do esquema". Qualquer aplicação poderia despejar documentos JSON anárquicos em coleções sem validação prévia. O resultado em ambientes regulados e corporativos foi desastroso:

1. **Schema Drift descontrolado:** Em uma coleção de logs com três anos de existência, o campo `ip_origem` aparece como string em 40% dos documentos, como array em 20%, como inteiro em 10% e simplesmente desaparece nos outros 30%.
2. **Ausência de integridade relacional temporal:** Como os documentos JSON são ilhas desconectadas, correlacionar eventos no tempo exige agregações custosas em memória que consomem dezenas de gigabytes de RAM e não garantem reprodutibilidade.
3. **Falsa sensação de velocidade:** O MongoDB obteve números impressionantes de benchmark nos anos 2010 desabilitando gravações síncronas em disco por padrão (`w=0` / unacknowledged writes), trocando segurança e durabilidade física por gráficos de marketing.

## A comparação das arquiteturas

A tabela a seguir contrasta as decisões de design dos bancos tradicionais frente à filosofia do HeraclitusDB:

| Dimensão | PostgreSQL | MongoDB | HeraclitusDB |
|---|---|---|---|
| **Operação de Escrita** | In-place / MVCC temporário | In-place / BSON update | Append-Only estrito (HRKL v6) |
| **Destino do Passado** | Destruído pelo `VACUUM` | Sobrescrito em memória e disco | Preservado perpetuamente no log canônico |
| **Ordem Temporal** | `timestamp` de relógio de parede | `ObjectId` (relógio de máquina) | LSN monótono + HLC físico/lógico |
| **Cadeia de Custódia** | Nenhuma (requer extensões externas) | Nenhuma | BLAKE3 Merkle Tree por segmento selado |
| **Auditabilidade Forense** | Dependente de logs externos | Nula | Nativa, matematicamente verificável offline |
| **Dependência de Hardware** | CPU padrão | CPU / memória massiva | CPU pura em Rust 2021 estável |

O Postgres mentiu para você ao fingir que consistência transacional local equivale à verdade histórica. O MongoDB fez sua infraestrutura de refém ao trocar rigor ontológico por conveniência superficial.

No próximo capítulo, direcionaremos nossa mira para um adversário muito mais íntimo, brilhante e perigoso: o nosso próprio irmão primogênito, o **NietzscheDB**.
