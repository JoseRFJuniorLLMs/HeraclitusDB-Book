# Verificação técnica do workspace e da integração Carontes

**Data da verificação: 1º de janeiro de 2027**  
**Referência correta do código: branch `v4/linux-only`, commit `983eba5b1c39d26116f35ee6bb8cdcc3afe34b9e`, tag `v4.1.0`.**

## Correção de escopo

A análise anterior consultou a branch padrão antiga (`main`, linha v3.0.6) e concluiu incorretamente que `heraclitus-carontes` não fazia parte do projeto. Essa conclusão fica revogada.

A verificação direta da referência `v4/linux-only` confirmou:
- a branch aponta para o commit `983eba5b1c39d26116f35ee6bb8cdcc3afe34b9e`;
- a tag `v4.1.0` aponta para o mesmo commit;
- o workspace declara `crates/heraclitus-carontes` como membro;
- o workspace declara a versão `4.1.0`;
- o manifesto da crate define dois binários: `heraclitus-carontes` e `heraclitus-intake` (compatibilidade com instalações que usam o nome antigo).

Logo, **a documentação técnica do livro deve tomar `v4/linux-only` / `v4.1.0` como referência de implementação**, e não a `main` antiga. A diferença entre a branch padrão e a branch de release também precisa ser explicada no livro para evitar que leitores reproduzam a auditoria contra a versão errada.

## Estrutura confirmada de Carontes

A árvore da crate contém:
- `src/main.rs`: interface CLI e seleção dos modos de execução;
- `src/http.rs`: endpoint HTTP, autenticação por token e estado da fila;
- `src/fila.rs`: fila persistente em disco;
- `src/envio.rs`: laço genérico de entrega, confirmação e rejeição;
- `src/pg.rs`: leitura da outbox PostgreSQL e ordenação/agrupamento de transações;
- `src/captura.sql`: objetos SQL para capturar alterações por trigger;
- `tests/entrada.rs`: testes de integração do processo de entrada.

O manifesto declara dependências de `heraclitus-client` e `heraclitus-proto`, além de Axum/Tokio para HTTP e execução assíncrona, e `tokio-postgres` com Rustls para a origem PostgreSQL. O servidor HeraclitusDB não recebe dependência do protocolo PostgreSQL: essa integração fica isolada no processo Carontes.

## Comportamentos observados no código

### Entrada HTTP

O módulo HTTP expõe:
- `POST /v1/events` para receber eventos;
- `GET /healthz` para health check;
- `GET /status` para contadores de pendentes e rejeitados.

O corpo máximo configurado é 64 MiB. A porta pode exigir Bearer token; o código guarda o hash BLAKE3 do token esperado e compara o hash do valor apresentado. Quando o evento chega sem chave de idempotência, o módulo cria uma chave ULID com prefixo `intake:`. A resposta de aceitação é condicionada à gravação na fila, não à confirmação imediata do servidor de banco.

### Fila em disco

A fila usa arquivos numerados `.jsonl`, cursor de arquivo/byte, sincronização de escrita e limite de tamanho. A documentação interna afirma que uma linha só é considerada aceita após `fsync`; a última linha incompleta pode ser descartada na recuperação por corresponder a uma requisição que não recebeu resposta. O código define limite por arquivo de 64 MiB e processa até 1.000 grupos por volta. Esses mecanismos devem ser descritos em conjunto com os testes de recuperação e falha, sem transformar comentários em garantia mais ampla do que os testes demonstram.

### Entrega e idempotência

O módulo `envio` define o contrato `Origem`, com operações para obter grupos, confirmar marcas após a aceitação pelo destino e rejeitar grupos permanentemente recusados. Distingue falhas transitórias e fatais. A chave de idempotência nasce na origem e é reutilizada em tentativas, permitindo repetir a entrega sem criar outro registo, desde que o servidor respeite a chave conforme o protocolo implementado.

### Captura PostgreSQL

O SQL cria `heraclitus.outbox` e a função de trigger `heraclitus.capture()`. As alterações são registradas na mesma transação da tabela de origem, com operação, relação, chave e imagens `new`/`old` em JSONB. O módulo `pg` lê a outbox, agrupa linhas por transação e só remove os registros após a entrega. O código documenta ordenação pela última linha de cada transação, janela de leitura de 10.000 linhas e tratamento em partes de transações grandes. Isso é uma estratégia de captura por trigger/outbox; **não deve ser chamada de leitura direta do WAL nem de replicação lógica nativa**.

## Limites da conclusão

A inspeção de manifestos e módulos confirma a arquitetura descrita acima, mas não equivale a uma execução completa da suíte. Antes de publicar afirmações de confiabilidade, a documentação deve relacionar cada garantia aos testes correspondentes, às condições de execução PostgreSQL e aos cenários efetivamente cobertos em `tests/entrada.rs`.

Também não foi alterada a branch padrão do repositório. A mudança da default branch é uma decisão administrativa separada e não é necessária para que o livro documente corretamente a versão 4.1.0.
