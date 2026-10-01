# Capítulo 17 — A Fronteira Hostil — Transformando Ruído em Fatos Operacionais

> *"A borda da infraestrutura é uma selva de logs corrompidos, clocks desajustados e injeções maliciosas. Quem não batiza o dado na entrada já engoliu o veneno."*

---

## O caos da borda

Em qualquer grande organização — seja um banco comercial com milhares de agências, um órgão governamental com dezenas de secretarias ou uma empresa de telecomunicações —, a geração de dados operacionais ocorre em condições profundamente hostis:

- Servidores Linux em datacenters remotos emitindo logs SSHD truncados;
- Aplicações legadas em Windows gerando eventos XML desestruturados no Event Log;
- Gateways Nginx e Apache sob ataques de negação de serviço gerando gigabytes de logs de acesso por minuto;
- Conexões de rede intermitentes que caem no meio do envio de pacotes.

A resposta tradicional da indústria a esse caos sempre foi a instalação de agentes coletores genéricos como Logstash, Fluentd ou Filebeat.

Esses coletores possuem uma falha de design congênita:
- Eles são **cegos para a integridade criptográfica**;
- Eles copiam texto puro pela rede;
- Eles não assinam a cadeia de custódia no momento exato em que o log foi lido do arquivo;
- Se um atacante invadir o servidor e adulterar um arquivo de log antes que o coletor o envie, o coletor transmitirá a mentira com o mesmo entusiasmo com que transmitia a verdade.

## A doutrina Heraclitus-Forge

O repositório **[Heraclitus-Forge](https://github.com/JoseRFJuniorLLMs/Heraclitus-Forge)** 2.0 foi criado para atuar como o posto avançado blindado do HeraclitusDB na borda.

O Forge não copia logs brutos para a rede. Sua missão é **transformar observações brutas em Fatos Operacionais canônicos determinísticos** (`operational-fact/1.0`), assinando a cadeia de custódia na memória da máquina de origem antes que o dado toque qualquer cabo de rede.

```text
ARQUITETURA DE INGESTÃO DO HERACLITUS-FORGE 2.0
Fonte Bruta (syslog / auth.log / EventLog)
                     │
                     ▼
       Runner Nativo em Rust (Forge Ingest)
        ├─ Validação de Schema do Conector (.hcx assinado)
        ├─ Extração de Fato Canônico
        ├─ Cálculo de CRC-32C físico
        └─ Cálculo de Folha BLAKE3 + Âncora Ed25519
                     │
        ┌────────────┴────────────┐
        ▼                         ▼
Arquivo de Borda HDB2      Quarentena Cifrada (.hq)
(Blocos FCT2 / HFB2)       (Schema Drift / XChaCha20-Poly1305)
        │
        ▼ (Ponte bridge.py / gRPC seguro)
HeraclitusDB Central (Log Canônico HRKL)
```

## O formato de borda HDB2 e os registros canônicos HFB2

Na geração 2.0 do Forge, os arquivos de borda utilizam o formato **HDB2**:

1. **Blocos FCT2 (`FCT2` Magic):** Agrupamentos de fatos validados e sequenciados;
2. **Registros Canônicos HFB2 (`HFB2` Magic):** Cada registro carrega metadados autenticados inegociáveis:
   - `tenant_id` (ex: `gov.br/orgao-a`);
   - `datasource_id` (ex: `postgresql://db-01/postgresql.log`);
   - `sensor_id` (ex: `forge-edge-01`).
3. **Dupla Camada de Validação:**
   - **Camada Física:** Soma de verificação CRC-32C protegendo contra corrupção mecânica;
   - **Camada Criptográfica:** Folhas de árvore Merkle em BLAKE3 com separação de domínio e âncora de assinatura digital em Ed25519.

Se o arquivo de log local for adulterado retroativamente, a verificação do HDB2 falha no milissegundo em que o Runner abre o arquivo:

```powershell
# O Runner detecta corrupção ou adulteração local instantaneamente
cargo run --release --bin connector_postgresql -- --verify
```

No próximo capítulo, veremos como o Forge impede que código malicioso seja injetado nos próprios analisadores através do **Registry Assinado**.
