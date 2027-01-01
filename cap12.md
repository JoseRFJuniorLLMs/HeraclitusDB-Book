# Quarenta e um membros, uma única fonte de verdade

*Parte V — A Arquitetura V4: O Rio Ganha Uma Cidade*


A versão 4 não é simplesmente a versão 3 com mais módulos. Na referência desta edição — versão **4.1.0**, `main` no commit `1d03d62` (merge da linha `v4/linux-only`, head `983eba5` com a tag `v4.1.0`; PR #52 foi o veículo dos índices em disco e da auditoria) — o workspace declara 41 membros. O número importa menos que a divisão de responsabilidades: o log guarda a história; as views e índices organizam leituras; os serviços expõem contratos; as ferramentas qualificam e transportam dados.

— Quarenta e um componentes? — perguntou EVA.

— Quarenta e um membros declarados no workspace. Não significa que todos sejam bibliotecas, nem que todos estejam ligados no servidor.

A distinção é importante e tem três perguntas, não uma: o membro existe no workspace? Foi compilado neste build? Está ligado na configuração? O servidor declara `default = []`: a edição de núcleo grava, consulta, prova e responde cortes temporais sem módulos opcionais. Busca, grafo, SOC, agentes, analytics, tier, GPU, distill e replicação dependem de features ou módulos opcionais — e, mesmo com a feature compilada, a lista de módulos da configuração vem vazia por omissão e é ela que liga os módulos em runtime. Features são fronteira de verdade: cada capacidade citada neste livro vem com a feature que a liga e o modo efetivamente construído. O que existe no repositório não está automaticamente ativo em cada binário.

Na contagem conferida contra os manifestos da 4.1.0: catorze membros ativos no servidor default, incluindo o próprio servidor; um ativo transitivo; dezesseis atrás de feature opcional; oito ferramentas ou bibliotecas externas ao servidor; e dois sem consumidor. São cerca de 219 mil linhas em `src/` e 2.505 testes contados no código — contagem de teste existente, não prova de suíte verde, porque inventário não é execução. O catálogo completo, membro a membro, com linhas, testes e limites, vive no apêndice técnico; aqui interessa a cidade, não o cadastro de cada rua.

No centro está `heraclitus-core`: tipos, IDs, erros, configuração, HLC, contratos, capacidades, runtime e abstrações de plataforma. Ele define a linguagem comum — o `Episode` que entra no log, os intervalos de validade, os pais declarados — e é consumido por vinte e oito membros, o mais acoplado do workspace. Não é o escritor do log. Sua configuração também pratica a recusa explícita: combinações não suportadas, como replicação e cifra em repouso juntas, são recusadas na validação em vez de fingidas.

O escritor é `heraclitus-log`, o maior membro do núcleo, com o log segmentado append-only em dois formatos atrás de uma fachada: o legado e o HRKL v6, com manifesto, cabeçalhos, blocos RAW e PACKED, Merkle, coleta de gerações, migração e auditoria. Sua responsabilidade é preservar a sequência canônica de episódios. A arquitetura declara uma barreira de LSN: o LSN confirmado só avança depois de fsync bem-sucedido. O código também é honesto sobre o custo: o caminho de append não é zero-allocation. Há cópia de episódio para payload e alocação do ciphertext. É melhor conhecer o custo real do que vender uma propriedade que o código não tem.

— Então a verdade está no log, não nos índices?

— Exatamente. Índices podem ser reconstruídos. A história não pode depender deles para continuar existindo.

Ao redor do núcleo, a cidade se organiza por bairros de responsabilidade. Persistência e consultas: a Bε-tree de páginas que serve às views, a memtable da cauda recente, as views de replay e checkpoint, a geometria de produto e a linguagem de consulta com seu planejador. Índices e recuperação: atributos, grafo causal, texto BM25, vetor HNSW, ativação e fusão — vários atrás da feature `search`. Segurança, prova e conformidade: cifra em repouso, camada de evidência, conferidor independente, pacote forense e auditor de vigilância. Serviços e rede: contratos de fio, SDK Rust, servidor, Raft atrás de `replication`, agentes e gateway atrás de `agent`, plano de segurança atrás de `soc`. Domínios, operação e plataforma: casos e conteúdo event-sourced, saúde de sensores, tier frio e lakehouse, analytics SQL, primitivas Linux, GPU e a ponte Carontes. Ferramentas e simulação: ETL de dados abertos, harness de qualificação, simulador determinístico de falhas. E o trio HUME, de consumo desigual, que o Capítulo 16 examina sem maquiagem.

A plataforma merece uma frase própria, porque é contrato, não detalhe: a linha v4 é **Linux-only**. Instalador, pacotes, systemd, Docker e Helm são o terreno; não há caminho Windows ou macOS suportado para o servidor. Fsync, leitura posicional, cgroups v2, NUMA, SIMD e primitivas de processo são contratos do Linux, e é neles que as garantias de durabilidade e recuperação se apoiam. Um caminho experimental de io_uring vive atrás de feature. Dizer “roda em qualquer sistema” seria esconder onde as medições foram feitas e onde as promessas valem.

— Quarenta e um membros é muita cidade para um rio só — disse EVA.

— É. Por isso cada bairro precisa dizer se está aceso, apagado atrás de feature, ou apenas desenhado no mapa. Presença no workspace não é participação no caminho de escrita.
