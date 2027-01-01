# A fronteira entre cálculo, segurança e serviço

> “O tempo se bifurca perpetuamente para inumeráveis futuros.”
> — Jorge Luis Borges, “O jardim de caminhos que se bifurcam”, em *Ficções* (1944) [original: “El tiempo se bifurca perpetuamente hacia innumerables futuros.”]

![O caminho deste capítulo](imagens/cap14-fluxo.png)



A geometria de produto hiperbólica, esférica e euclidiana vive em `heraclitus-manifold`. Ela fornece distâncias e projeções para os índices vetoriais: suporte estrutural a representações compostas, não prova de que qualquer conjunto de dados terá sua geometria ideal descoberta automaticamente. A GPU, em `heraclitus-gpu`, pode calcular distâncias euclidianas e de manifold em lote com kernel WGSL, quantização para invariância ordinal entre GPUs, fallback de CPU sempre presente e autovalidação contra a CPU em hardware real; a CPU continua a arbitrar. O dispatch real é feature `gpu`, que arrasta `search`, fora da edição de núcleo. Não se deve chamar aceleração universal a uma capacidade condicional que precisa ser medida no hardware e no workload certos — Santa Maria já cobrou essa frase uma vez.

> — A geometria achou os vizinhos — disse EVA.
> — Achou vizinhos no espaço dela. Quem decide se eles entram em casa é outra camada, com outra chave.

**Sentinel** é o vigia da portaria: observa padrões de acesso e comportamento suspeito e levanta a mão antes do estrago — não decide sozinho o destino de ninguém, registra e alerta. **Hume** é a calculadora da casa: a camada de cálculo e inferência sobre os dados, separada do log para que calcular nunca possa reescrever a história. A fronteira é a lição: quem guarda o passado (log), quem vigia o presente (sentinel) e quem calcula o futuro (Hume) são peças diferentes, com permissões diferentes.

“Data Lakehouse Moderno: Integrando Arquitetura Medalhão e Data Vault 2.1” e “A Soberania Digital e a Nuvem na Administração Pública Federal” são o pano de fundo: dado público, camada certa, prova junto.

## Termos deste capítulo, sem sair do livro

> **ChaCha20-Poly1305 / cifra em repouso** — Cifra do conteúdo gravado em disco; protege o guardado, não o uso.

> **PKI / ICP-Brasil / X.509 / CMS** — Certificados e autoridades que ligam chave a identidade; âncora real é instalação do operador.

> **checksum** — Conferência contra corrupção acidental; não autentica quem escreveu.

> **HSM / PKCS#11** — Hardware que protege a chave; no livro, fronteira pronta e backend ainda a qualificar.

> **token** — Comprovante verificável de identidade ou de carimbo; não se repassa adiante.
>
> **TSA / RFC 3161** — A TSA é a autoridade de carimbo de tempo, o “cartório de tempo” que assina ter visto a impressão digital de algo num instante; a RFC 3161 é a regra pública desse pedido e dessa resposta. Carimbo prova apresentação, não verdade.

> **REST / HTTP / 202 Accepted** — Serviço web por HTTP; 202 é “recebido na fila”, não “confirmado no destino”.

> **gRPC / Protobuf** — Chamadas entre serviços com contratos de mensagem definidos em Protobuf.

> **CLI** — Ferramenta de terminal para inspecionar, verificar e reconstruir.

> **Arrow (Apache Arrow)** — Formato colunar em memória para intercâmbio/análise; Parquet é o formato de arquivo correspondente.

> **object storage** — Depósito de objetos para o tier frio, com recibos; integridade não é disponibilidade.

> **log shipping** — Líder envia entradas, réplicas aplicam na ordem; modo padrão, sem failover prometido.

> **anti-entropy / catch-up** — Réplica atrasada busca o que falta e alcança a posição confirmada antes de responder como atual.

> **failover** — Outro assume a liderança na queda; o modo padrão do livro não promete isso.

> **consenso** — Réplicas concordando numa única história confirmada, mesmo sob falhas.

> **partição de rede** — Grupos isolados entre si; maioria confirma, minoria espera.

> **quórum / maioria** — Mínimo de réplicas para confirmar; sem maioria, não há confirmação.


A camada de segurança também é separada. `heraclitus-crypto` cifra conteúdo em repouso com ChaCha20-Poly1305 e chaves por agente. O crypto-shredding destrói a chave para tornar o ciphertext ilegível, mas não apaga fisicamente os bytes do log — é a exceção desenhada à regra de não apagar, e ela deve ser explicada, não escondida: apaga-se o conteúdo de um titular destruindo a chave, sem quebrar as provas sobre o registro. Cópias, caches e exportações, porém, precisam de inventário antes de qualquer promessa de apagamento. `heraclitus-proof` permite verificar pacotes de prova sem abrir o banco nem depender da rede. `heraclitus-compliance` organiza recibos, RFC 3161, CMS/X.509 e trust stores; `heraclitus-forensic` empacota e verifica evidências; `heraclitus-auditor` acompanha se o histórico continua compatível com o último estado confiado.

Separar as perguntas da verificação é a disciplina deste bairro. Checksum detecta corrupção acidental. Hash resume bytes e permite comparar compromissos. Assinatura liga o compromisso a uma chave privada sob algoritmo e política de confiança. Carimbo de tempo vincula o compromisso ao instante declarado por uma autoridade. Prova de inclusão mostra participação num conjunto comprometido. Nenhuma peça faz tudo: assinatura sem vínculo de identidade verificado demonstra o uso de uma chave, não quem a detinha legitimamente; carimbo matematicamente correto pode vir de autoridade que o verificador não aceita; árvore recalculada por quem adulterou o conteúdo continua estruturalmente coerente.

— Temos assinatura institucional, então? — perguntou EVA.

— Temos o contrato e a fronteira. A honestidade está em dizer onde ela para.

No código, o contrato de assinador institucional traz um assinador em software marcado como somente para desenvolvimento — chave em arquivo no hospedeiro do banco é exatamente o que uma revisão de segurança institucional tende a recusar — e a fronteira PKCS#11 para HSM, cujo caminho de assinatura retorna explicitamente “não suportado” até que o provedor homologado do órgão seja ligado. A fronteira existe; o backend concreto ainda precisa ser fornecido e qualificado. E mesmo um HSM instalado corretamente pode assinar uma decisão indevida solicitada por aplicação autorizada: ele protege a chave, não conhece a legitimidade do ato.

O carimbo RFC 3161 merece a mesma exatidão. A autoridade recebe um compromisso da mensagem, não necessariamente o documento, e devolve um token que o cliente precisa verificar por inteiro: status dentro do protocolo, imprint correspondente, nonce, política, assinatura e cadeia. HTTP 200 é a entrega do envelope, não a concessão do carimbo — e o histórico do projeto registra o erro concreto de uma implementação anterior que persistia o corpo da resposta sem interpretar o status, podendo guardar uma recusa como se fosse evidência válida. A correção passou a interpretar status e motivos de falha e a verificar dentro da própria operação. Âncoras reais de infraestrutura pública de chaves não vêm instaladas: a organização precisa obtê-las pelo canal oficial e conferi-las fora de banda, e com o repositório de confiança vazio o modo de produção deve recusar o início em vez de fingir validação. Os testes usam PKI sintética, que demonstra comportamento do verificador sob casos controlados — não interoperabilidade comprovada com autoridade credenciada real. Quem afirma conformidade integral a partir de formato de log está vendendo a sigla.

— Então a integridade do banco não é a mesma coisa que a verdade do que alguém escreveu?

— Não. Integridade responde se o registro foi alterado segundo o mecanismo. Não responde se a declaração original era verdadeira.

O servidor compõe gRPC com Tonic e REST com Axum. O cliente Rust comunica por gRPC. Protobuf define os contratos de transporte. O CLI inspeciona logs e segmentos, verifica dados e reconstrói views. Analytics oferece SQL read-only com DataFusion e Arrow, atrás da feature `analytics`. Tiering envia segmentos selados para object storage com recibos, atrás da feature `tier`. Case Management e Content Hub são domínios event-sourced atrás de `soc`: eventos no log, estados reconstruídos.

Contar processos com retificação depois da aprovação não é abrir um processo de cada vez com mais disposição. É pergunta analítica sobre o histórico inteiro, e percorrê-lo no horário de pico disputa CPU e memória com as gravações. Antes do total, declara-se a unidade: uma linha de evento não é um processo, envios podem repetir-se e observações distintas podem registrar o mesmo ato. O layout colunar serve a esse percurso; Arrow é formato colunar em memória e contrato de intercâmbio, Parquet é formato colunar de arquivo — não são sinônimos, e “zero-copy” só significa algo nomeando a fronteira evitada.

O caminho implementado deve ser descrito como é: o analytics materializa episódios num lote colunar e registra a tabela `events`, com colunas reais de LSN, identidade, agente, sessão, relógio, tipo, conteúdo, atributos e validade. Nome plausível não cria coluna. A materialização acumula em memória e tem limites declarados — padrões de cinco milhões de linhas e cerca de 512 MiB, valores de implementação, não recomendação universal de capacidade. O corte temporal limita a materialização; filtro no SQL e limite de resultados atuam depois e não desfazem o carregamento. Recusa por orçamento é condição operacional previsível. E limite individual não cria limite global: várias sessões obedientes dividem a mesma memória. O orçamento global de memória entre análises, escrita e demais componentes continua sendo um dos quatro grandes defeitos provados e pendentes da issue #53 — limite por sessão não é isolamento absoluto, e a frase aparece aqui, no corpo do texto.

Separadas ficam três coisas que é fácil confundir: analytics SQL em memória com orçamento; tier e exportação colunar de segmentos selados para object storage, com Parquet e recibo Merkle, exercitada em escala na carga de vinte milhões, com exportação Parquet/Iceberg/Delta verificada em 20.000.000 de linhas — a contagem exportada bateu com a contagem carregada; e serviço completo de transporte colunar padronizado, que não é o que existe: há fluxos Arrow IPC com tickets, não o serviço gRPC completo do padrão, e cliente que espera o padrão não pode presumir compatibilidade porque os bytes são Arrow. Bytes no formato esperado são parte da interoperabilidade, não ela inteira. Exportar não rompe a cadeia de custódia; perder a referência ao original, alterar sem registrar transformação e abandonar evidências de integridade é que rompe. Exportação reproduzível conserva corte, esquema, regra, consulta e campos omitidos.

A replicação merece ressalva própria. O modo default descrito é log shipping de líder único com anti-entropy catch-up; não promete failover. O consenso OpenRaft aparece atrás da feature `replication`, incluída na edição completa e fora do núcleo, e foi exercitado com três nós na fila de testes da 4.1.0. Dizer “tem Raft” sem mencionar a feature e o modo efetivamente construído seria esconder uma distinção operacional. No código, a pergunta que muda o alcance de qualquer demonstração é qual armazenamento estava configurado: log de Raft em memória mostra o protocolo e não comprova recuperação durável; log de Raft em arquivo persiste com recuperação. A máquina de estados guarda metadados — posição aplicada, composição do grupo — que precisam acompanhar o conteúdo recuperado: restaurar episódios esquecendo até onde foram aplicados repete efeitos; restaurar a posição sem o conteúdo pula efeitos. Índice Raft não é LSN de episódio: camadas diferentes, correlação só com contrato explícito.

Na partição, a maioria confirma e a minoria aguarda. Nem com prioridade no chamado: anunciar confirmação inexistente viola o contrato. Confirmar também não é disponibilizar em toda projeção: a leitura que precisa observar determinada escrita carrega o requisito, e o backend que ainda não atingiu a posição recusa em vez de responder como se estivesse atual. Timeout informa que a resposta não chegou no prazo; a confirmação pode já ter ocorrido, e esclarecer sem duplicar exige identidade estável da operação. Réplica que volta não recebe alta por responder ao ping: recupera estado compatível antes de servir leituras que dependem dele. Cinco processos verdes podem ser cinco incomunicáveis: liderança, composição, posição confirmada e posição aplicada observam-se juntas. E dois limites ficam nomeados: autenticação entre nós Raft é defeito grande pendente na issue #53, e cifra em disco e replicação ainda não funcionam juntas — o servidor recusa a combinação. O livro que promete consistência verificável deve listar o que ainda não verifica.

> — Fronteira é burocracia? — perguntou EVA.
> — Fronteira é o lugar onde um erro de cálculo não vira, automaticamente, um erro de segurança.

## O código, sem maquiagem

> “Quem luta com monstros deve acautelar-se para não se tornar também um monstro. E se olhares longamente para um abismo, o abismo também olha para dentro de ti.” — *Além do bem e do mal*
> — Friedrich Nietzsche

Trechos reais do HeraclitusDB v4.1.0, copiados do repositório — o leitor pode conferir cada linha na fonte citada.

### A distância de produto, com recusa do não-finito




 A distância é a raiz da soma ponderada dos quadrados das três componentes — hiperbólica, esférica e euclidiana. O detalhe que merece o livro é a ordem: o não-finito propaga antes dos pesos, porque com peso 0,0 o produto 0,0 × infinito daria NaN e o candidato recusado voltaria a ordenar como plausível. Cálculo também tem fronteira: um número que não é número não pode entrar disfarçado de distância pequena.

```rust
impl ProductMetric {
    /// Product-manifold distance: sqrt of weighted squared component distances.
    pub fn dist(&self, a: &ProductPoint, b: &ProductPoint) -> f64 {
        let c1 = -self.sig.k1; // store curvature as k1 < 0
        let dh = dist_hyp(&a.hyp, &b.hyp, c1);
        let ds = dist_sph(&a.sph, &b.sph, self.sig.k2);
        let de = dist_euc(&a.euc, &b.euc);
        // Auditoria 2026-09-05 (A03): propagar o nao-finito ANTES de aplicar os
        // pesos. Com um peso a 0.0, `0.0 * inf` daria NaN e o candidato recusado
        // voltava a ordenar como plausivel — exactamente o defeito que a recusa
        // por dimensao existe para fechar.
        if !dh.is_finite() || !ds.is_finite() || !de.is_finite() {
            return f64::INFINITY;
        }
        let [w1, w2, w3] = self.sig.weights;
        (w1 * dh * dh + w2 * ds * ds + w3 * de * de).sqrt()
    }
```


### Abrir um envelope é autenticar o contexto, não só decifrar




 Abrir o envelope v2 autentica o contexto do registro — agente, evento, finalidade — e devolve `None` se o blob não for um envelope, se a chave estiver errada ou se a tag falhar, incluindo um blob válido transplantado de outro evento. E o legado v1 não entra por esta porta: exige a política persistida da loja de chaves; o magic sozinho não concede permissão de compatibilidade. Separar as perguntas da verificação é isto, em código.

```rust
/// Abre um envelope v2 autenticando `ctx`. Dados v1 exigem a política
/// persistida de [`KeyStore::open_record`]; o magic sozinho não concede
/// permissão de compatibilidade. Devolve `None` se o blob não for um
/// envelope, a chave estiver errada, ou a tag falhar (adulteração, corrupção,
/// ou blob v2 de outro evento/finalidade).
pub fn open_record(
    key: &[u8; 32],
    blob: &[u8],
    ctx: &RecordContext<'_>,
    _legacy_aad: &[u8],
) -> Option<Vec<u8>> {
    match sealed_version(blob)? {
        SealVersion::V1 => None,
        SealVersion::V2 => open_body(key, blob, &ctx.aad()),
    }
}
```
