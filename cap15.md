# Capítulo 15 — Analytics no Lakehouse — Apache DataFusion e Arrow Flight

> *"Audite cem bilhões de eventos em segundos sem tocar na superfície de gravação da sua operação."*

---

## O conflito histórico — OLTP vs. OLAP

Durante décadas, arquitetos de sistemas conviveram com uma regra imutável: bancos operacionais (OLTP) não podem rodar consultas analíticas pesadas (OLAP), sob risco de travar a CPU e derrubar as transações do sistema de produção.

A solução clássica sempre foi a construção de pipelines complexos de ETL (*Extract, Transform, Load*) para copiar dados para um data warehouse como Snowflake ou BigQuery.

Mas em sistemas governamentais, judiciais e de defesa, o ETL tem um custo inaceitável:
- **Latência de dados:** O dado só fica disponível para auditoria horas ou dias depois;
- **Quebra de cadeia de custódia:** Ao transformar e exportar dados, perdem-se as assinaturas e hashes criptográficos originais;
- **Custo financeiro absurdo:** Duplicação massiva de storage e computação.

## Apache DataFusion sobre o log canônico

No HeraclitusDB, a superfície analítica reside no crate `heraclitus-analytics`, construído sobre o **Apache DataFusion** — um dos motores de consulta SQL vetorial em Rust mais velozes do mundo.

O DataFusion lê diretamente os segmentos selados do HRKL v6 sem passar pelo overhead da camada transacional. Ele executa filtros, agregações e joins com execução totalmente vetorizada e multi-threaded:

```sql
SELECT 
    tenant_id,
    event_type,
    COUNT(*) as total_ocorrencias,
    AVG(CAST(payload->>'tempo_execucao_ms' AS FLOAT)) as tempo_medio
FROM hrkl_canonical_log
WHERE lsn BETWEEN 1000000 AND 5000000
  AND observed_at_micros >= 1704067200000000
GROUP BY tenant_id, event_type
ORDER BY total_ocorrencias DESC;
```

A consulta anterior varre quatro milhões de eventos históricos em **menos de 300 milissegundos**, aproveitando o formato de bloco PACKED e instruções SIMD da CPU, enquanto o motor central continua registrando novos fatos na cabeça do log sem sofrer 1 microsegundo de latência adicional.

Além disso, a **SPEC-0090** integra suporte nativo a:
- **Parquet / Apache Iceberg / Delta Lake:** Exportação contínua de segmentos históricos selados para repositórios lakehouse corporativos;
- **Apache Arrow Flight:** Protocolo RPC de altíssimo rendimento baseado em gRPC para streaming direto de tabelas em memória sem serialização de dados para notebooks Python, dashboards e ferramentas de BI corporativo.
