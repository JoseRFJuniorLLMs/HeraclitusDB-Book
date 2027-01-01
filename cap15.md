# Carontes: a ponte que não toma o lugar do destino

> “O que é grande no homem é ser ele uma ponte e não um fim.”
> — Friedrich Nietzsche, *Assim Falou Zaratustra* (1883–1885), Prólogo, § 4



## O nome do barqueiro

> “Deus está morto.” — *A gaia ciência*
> — Friedrich Nietzsche

> — Chegou duas vezes. Aconteceu duas vezes? — perguntou EVA.
> — Aconteceu uma travessia e uma repetição. O barqueiro cobra por identidade, não por eco.

![Carontes](imagens/arq-carontes.png)

## Termos deste capítulo, sem sair do livro

“Morte ao Postgres” de novo — e o Postgres, vivo, lendo este capítulo por cima do meu ombro. O Carontes existe porque a provocação estava errada no alvo: o problema nunca foi o Postgres guardar o presente; era ninguém guardar a história.

> **entrega pelo menos uma vez** — Pode entregar repetido; a idempotência impede efeito duplicado.

> **pseudonimização** — Substituto reversível do identificador; reduz exposição, não anonimiza.

> **HMAC** — Assinatura com segredo; pseudonimiza, não anonimiza.

> **quarentena (de ingestão)** — Separar o não compreendido para investigar, sem descartar nem inventar.

> **JSON / JSONB / JSONL** — Texto chave-valor; JSONB é a forma binária do PostgreSQL e JSONL, um por linha.


**O que é o Carontes?** O barqueiro entre dois mundos: de um lado, qualquer fonte — PostgreSQL, outro banco, sistema legado, arquivo ou API — que continua funcionando como sempre; do outro, o log do HeraclitusDB. PostgreSQL é a margem com captura transacional pronta nesta versão, não a única margem possível. **Como funciona?** Um trigger no Postgres — um vigia automático — copia cada mudança para uma tabela-fila chamada outbox, dentro da mesma transação: ou a mudança e a fila gravam juntas, ou nenhuma grava. O Carontes lê a fila, atravessa cada registro com uma chave de idempotência (o número da passagem: se ele cair no rio e tentar de novo, o destino reconhece a passagem e não cobra duas vezes) e só apaga da fila depois que o HeraclitusDB confirma com recibo. Não é leitura de WAL — o diário interno do Postgres — e o livro não finge que é: é outbox transacional, simples e honesta.

Antes de falar de filas, triggers e confirmações, é preciso entender o nome. Caronte — Charon, na tradição grega — é o barqueiro que conduz as almas dos mortos pelas águas que separam o mundo dos vivos do reino de Hades. Os rios Estige e Aqueronte aparecem associados a essa travessia. Em antigos costumes funerários, uma moeda chamada óbolo podia acompanhar o morto como pagamento simbólico ao barqueiro.

Caronte não julga as almas nem escolhe o destino delas. Sua tarefa é conduzi-las de uma margem à outra. O nome da crate nasceu dessa imagem: uma ponte de transporte entre sistemas, não o lugar onde os dados passam a existir nem a autoridade que decide o que significam.

No HeraclitusDB, `heraclitus-carontes` recebe eventos de fora, mantém uma fila persistente e os entrega ao banco, acompanhando a confirmação. Qualquer sistema pode ser a margem de origem; o HeraclitusDB é o destino de registro. A fila é o barco, a fronteira é o rio e os eventos são a carga que precisa chegar sem ser esquecida durante a travessia.

A comparação é uma metáfora de arquitetura, não uma equivalência literal. Eventos não são almas, a fila não é um rio mitológico e o banco não é o Hades. O componente não interpreta o destino administrativo de cada evento, não substitui o banco e não transforma toda origem em fonte confiável. Sua responsabilidade é mais precisa: transportar com persistência e controle de repetição aquilo que recebeu, dentro do contrato implementado. Carontes não decide o significado do acontecimento; garante, dentro desse contrato, que o evento recebido atravesse a fronteira e chegue ao sistema responsável por registrá-lo.

## Antes da ponte, a fronteira

> “É preciso ainda ter caos dentro de si para poder dar à luz uma estrela dançante.” — *Assim falou Zaratustra*
> — Friedrich Nietzsche

Um fato pode estar registrado localmente sem que o servidor central saiba dele. Essa frase simples organiza toda a ingestão. A origem declara, o transporte leva a declaração e o receptor verifica o contrato de admissão. São três acontecimentos, não um, e a história precisa conservá-los separados: tempo da observação, tempo do recebimento e identidade da mensagem.

— Se a mesma mensagem chega duas vezes, aconteceu duas vezes? — perguntou EVA.

— Não necessariamente. A rede pode repetir a viagem sem que o domínio deva repetir o acontecimento.

É para isso que serve a idempotência: repetir uma operação com a mesma identidade, nas condições definidas, sem acrescentar outro efeito. Comparar só o texto não distingue retransmissão de segunda ocorrência legítima — duas solicitações iguais podem ser dois atos distintos. A identidade precisa representar a ocorrência lógica antes de tentar resolver as repetições do transporte. Repetição controla-se com identidade, não com semelhança: mesma chave com conteúdo diferente não é duplicata inocente, é conflito de identidade, e a política recusa ou registra a divergência. A retenção da deduplicação também conta: chave esquecida permite duplicação tardia. No caminho real da v4, a chave de idempotência nasce na origem e é reutilizada nas reentregas do Carontes; sem chave, gera-se identificador com prefixo de entrada; e o índice de atributos responde à consulta da chave a cada append, agora com segmentos em disco e bloom para não ler todos os segmentos nessa consulta. Idempotência deixou de ser só princípio e passou a ser mecanismo nomeável, com o custo de engenharia visível.

O marco de retomada, o checkpoint da ingestão, só avança depois da confirmação do destino. Se o processo cair depois da confirmação e antes de salvar o marco, ele vai reencontrar o mesmo fato ao voltar — e a repetição, com a mesma chave, deve recuperar o evento original em vez de criar outro. Isso é entrega pelo menos uma vez, assumida e tornada segura, em vez de uma promessa de exatamente uma vez que ninguém sabe em qual fronteira vale. Antecipar o marco cria janela de perda silenciosa. Um serviço ativo, aliás, não é um fluxo saudável: o processo pode ficar de pé a noite inteira repetindo erro de autenticação ou sem conseguir escrever por falta de disco, e o painel continua verde. Operar ingestão é acompanhar marcadores distintos — última observação lida, último fato persistido, última confirmação do servidor, última projeção atualizada. Se um marcador parou, a investigação começa naquela fronteira; reiniciar tudo sem saber qual etapa falhou é trocar diagnóstico por superstição.

Também é preciso separar identidade do produtor e identidade do titular. Quem produziu a observação não é quem ela descreve. Misturar os dois papéis junta dados de pessoas diferentes sob a proteção errada ou expõe identificadores onde deveriam estar minimizados. Pseudonimizar com HMAC reduz a exposição direta, mas não é anonimização: quem controla o segredo pode reproduzir a transformação. Assinatura válida sobre o registro, por sua vez, não demonstra que a máquina observada estava íntegra — é a versão ingestão da regra central do livro.

Quando a fonte muda de formato, há duas maneiras de errar. Descartar a linha apaga uma pista. Ampliar a regra até ela reconhecer tudo fabrica fatos mais fortes do que a observação permite. A quarentena é a terceira via: guardar o que ainda não compreendemos, separado do histórico confirmado, para investigar sem completar os campos com a resposta que gostaríamos de obter. Normalizar é traduzir formas diferentes para um contrato comum conservando as diferenças relevantes: solicitação de aprovação e aprovação concedida não são sinônimos; campo ausente não é campo com valor padrão, e a ausência precisa continuar visível como ausência. E quando uma regra nova finalmente reconhece a observação, o reprocessamento precisa de honestidade temporal: o fato pode declarar que ocorreu antes, mas o servidor só aprendeu dele agora. Aprender tarde sobre uma ocorrência antiga não significa que já a conhecíamos. O fato tardio pode motivar revisão; não reescreve o conhecimento original. Onde esse desenho de quarentena e regras assinadas vive em projeto irmão de borda, o livro o trata como desenho de fronteira com estado declarado, não como peça interna do servidor — uma ponte não herda a prova da outra, e precisamos saber qual componente viu o acontecimento e qual apenas recebeu uma declaração.

## As duas entradas do barqueiro

> “O homem é algo que deve ser superado.” — *Assim falou Zaratustra*
> — Friedrich Nietzsche

Carontes nasceu como uma forma de levar acontecimentos de fora para dentro do HeraclitusDB. Na v4.1.0, o crate `heraclitus-carontes` declara dois binários que partilham o mesmo ponto de entrada: `heraclitus-carontes` e `heraclitus-intake`, este último para compatibilidade com instalações existentes — o nome antigo continua chamável, o nome novo diz o que a coisa é. A dependência do protocolo PostgreSQL fica neste processo; o servidor continua sem saber que o PostgreSQL existe, recebendo eventos pelo seu cliente e protocolo.

A primeira entrada é HTTP: recebe eventos em `POST /v1/events`, expõe health e status, e pode exigir Bearer token. Mas o ponto decisivo não é o endpoint. Antes de responder que recebeu, Carontes grava o evento numa fila JSONL persistente e faz fsync; uma linha só conta depois da sincronização, e uma cauda incompleta na recuperação é truncada porque não corresponde a aceitação concluída. A confirmação HTTP — o `202 Accepted` — significa que a fila local aceitou e persistiu o evento; não significa que o HeraclitusDB já o confirmou. Confundir recepção com entrega é o erro que esse desenho existe para impedir. A fila tem limite de capacidade: cheia, ela responde indisponibilidade em vez de fingir que recebeu.

A segunda entrada é PostgreSQL. O script de captura cria um esquema próprio, uma tabela outbox e uma função trigger. INSERT, UPDATE e DELETE geram registros na outbox dentro da mesma transação da tabela de origem: se a transação for desfeita, a captura é desfeita junto, e nada sai. Cada linha da outbox carrega identificador próprio, transação, instante, usuário da sessão, relação, operação, chave e as imagens anterior e posterior em JSONB, conforme a operação. Carontes lê as linhas pendentes, agrupa-as por transação, entrega os eventos ao HeraclitusDB e só remove as linhas da outbox depois da confirmação do destino. Falhas permanentes ficam marcadas com motivo na própria outbox, para correção e nova tentativa, sem desaparecer silenciosamente.

— Então ele lê o WAL do PostgreSQL? — perguntou EVA.

— Não. E o livro não vai dizer isso.

A implementação observada é transactional outbox com trigger. Não é leitura direta do WAL nem replicação lógica nativa. Essa diferença muda a operação, os privilégios, a configuração e o tipo de garantia que podemos declarar. Quem promete captura de mudanças sem dizer o mecanismo está vendendo a sigla.

E se o processo cair depois de o servidor gravar, mas antes de a origem confirmar? A resposta não é “isso nunca acontece”. O contrato é repetir com a mesma identidade idempotente e só confirmar a origem depois da aceitação do destino. A entrega pode ser tentada mais de uma vez; o desenho impede que a repetição crie outro efeito lógico — desde que a integração conserve a chave. Gerar chave nova a cada tentativa destrói a proteção que ela deveria oferecer. Entrega “pelo menos uma vez” exige cooperação do destino para efeito único de negócio, e resultado desconhecido — comando recebido, resposta perdida — é um estado próprio, não uma falha declarada por palpite. Escrever “exatamente uma vez” numa seta não instrui os serviços a concordarem com ela.

Para o operador, a figura mental tem quatro recibos: alteração confirmada no PostgreSQL, linha criada na outbox, evento confirmado no HeraclitusDB e projeção atualizada para consulta. Cada recibo responde a uma pergunta diferente. Se a tela ainda não mudou, localiza-se a fronteira que parou; não se reinicia tudo.

A fila persistente protege a entrada contra a indisponibilidade temporária do destino, mas introduz responsabilidades: monitorar espaço em disco, preservar a fila, proteger credenciais, configurar TLS — a ligação ao PostgreSQL admite TLS com autoridade certificadora, e as credenciais devem ser limitadas à outbox e às operações necessárias —, gerir rejeições permanentes e testar recuperação. Carontes também pode pseudonimizar o identificador do titular com HMAC quando recebe o segredo configurado, o que reduz exposição direta sem equivaler a anonimização irreversível. A idempotência ajuda a evitar duplicação em reentregas; não elimina a necessidade de desenhar a identidade dos eventos corretamente.

Carontes não transforma PostgreSQL em HeraclitusDB. Não promete migrar automaticamente qualquer schema nem converter todos os tipos sem decisão de domínio. O administrador escolhe tabelas e colunas de chave ao gerar o SQL e responde por volume, retenção, crescimento da outbox, transações extensas e restauração de backup sem reenviar fatos já entregues. Ele transporta alterações observadas para um destino cuja autoridade continua sendo o log do HeraclitusDB.

O nome é apropriado: uma travessia. Mas a travessia não é o destino. O barqueiro conduz; quem registra a história é o rio do outro lado.

## A sequência, passo a passo

> “Temos a arte para não perecer da verdade.”
> — Friedrich Nietzsche

O caminho completo de um evento, sem atalhos: (1) a aplicação escreve na sua transação do PostgreSQL; (2) a mesma transação grava a linha na tabela outbox — ou as duas coisas acontecem, ou nenhuma; (3) a transação confirma; (4) o Carontes captura a linha da outbox — ele **não lê o WAL** do PostgreSQL, lê a tabela que a transação alimentou; (5) o evento é persistido na fila local com fsync, e só então o `202 Accepted` pode ser respondido no caminho HTTP; (6) o Carontes tenta a entrega ao HeraclitusDB com chave de idempotência; (7) o destino confirma; (8) só depois da confirmação o evento é marcado como entregue na origem; (9) em falha ou reinício, o que não foi confirmado é reenviado, e a idempotência impede duplicação. O que é garantido: nada confirmado na origem se perde em silêncio, e reenvio não duplica. O que depende de configuração: ritmo de captura, tamanho de lote, limites da fila e credenciais. O que está fora do escopo: evolução de schema da aplicação, ordenação global entre fontes distintas e transações grandes demais para a outbox — cada um desses é decisão de quem integra, nomeada aqui para não virar surpresa.

> — E a moeda do barqueiro? — perguntou EVA.
> — Idempotência. Sem ela, ninguém atravessa duas vezes fingindo que foi uma.

## O código, sem maquiagem

> “Um livro deve ser o machado para o mar gelado dentro de nós.”
> — Franz Kafka

Trechos reais do HeraclitusDB v4.1.0, copiados do repositório — o leitor pode conferir cada linha na fonte citada.

### O trigger escreve na outbox dentro da mesma transação




 Este é o coração da ponte e ele vive no PostgreSQL, não no HeraclitusDB: a função de trigger monta as imagens nova e antiga da linha, constrói a chave a partir das colunas declaradas e insere na tabela outbox — dentro da transação da aplicação. Ou as duas coisas acontecem, ou nenhuma: se a transação for desfeita, não sai nada; se confirmar, a linha da outbox existe para ser capturada. O Carontes não lê o WAL; lê esta tabela.

```sql
create or replace function heraclitus.capture() returns trigger
language plpgsql security definer set search_path = pg_catalog as $$
declare
    n jsonb;
    o jsonb;
    k text;
begin
    if tg_op in ('INSERT', 'UPDATE') then n := to_jsonb(new); end if;
    if tg_op in ('UPDATE', 'DELETE') then o := to_jsonb(old); end if;
    select string_agg(coalesce(coalesce(n, o) ->> c, ''), ':' order by i)
      into k from unnest(tg_argv) with ordinality as a(c, i);
    insert into heraclitus.outbox (rel, op, key, new, old)
    values (tg_table_schema || '.' || tg_table_name, tg_op, k, n, o);
    return null;
end
$$;
```


### A ordem é a da última linha de cada transação




 A consulta que planeja a captura ordena as transações pela última linha de cada uma, não pela primeira — porque quem muda uma linha que outra transação mudou só o consegue depois de ela confirmar, e recebe um número acima de todos os dela. Transação que continua para lá da janela espera; transação com linha em erro fica marcada na própria consulta. Não há um «último número lido» que uma confirmação tardia possa furar: ela aparece na volta seguinte, por mais baixo que seja o número dela.

```rust
/// As transações que acabam dentro da janela, pela ordem da última linha. Uma que
/// continue para lá dela espera: à frente pode haver outras que têm de ir primeiro.
const PLANO: &str = "\
    with janela as materialized ( \
        select id, tx, coalesce(pg_column_size(new), 0) + coalesce(pg_column_size(old), 0) as peso \
        from heraclitus.outbox where error is null order by id limit $1), \
    fim as (select max(id) as id, count(*) as linhas from janela) \
    select j.tx, count(*), sum(j.peso)::bigint, f.linhas, \
        exists (select 1 from heraclitus.outbox o where o.tx = j.tx and o.error is not null), \
        exists (select 1 from heraclitus.outbox o \
                where o.tx = j.tx and o.id > f.id and o.error is null) \
    from janela j cross join fim f group by j.tx, f.id, f.linhas order by max(j.id)";
```
