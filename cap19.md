# Capítulo 19 — O Modelo Canônico de Segurança e a Quarentena Cifrada

> *"Uma tentativa de invasão deve ter exatamente a mesma semântica ontológica no Linux, no Windows, no Apache e no Postgres. Se cada conector inventar seus próprios nomes, você não tem inteligência: tem a Torre de Babel."*

---

## O pesadelo da Torre de Babel nos SOCs

Em um Centro de Operações de Segurança (SOC) corporativo ou governamental, analistas precisam monitorar centenas de fontes simultâneas:
- O log do Windows Security diz: `EventID: 4625, TargetUserName: admin, SubStatus: 0xC000006A`;
- O log do Linux SSHD diz: `Failed password for invalid user admin from 192.168.1.50 port 49123 ssh2`;
- O log do PostgreSQL diz: `FATAL: password authentication failed for user "admin"`;
- O log do Apache diz: `POST /wp-login.php HTTP/1.1 401 384`.

Todas essas quatro linhas registram exatamente o mesmo fato no mundo real: **uma falha de autenticação de credencial**.

No entanto, como cada fabricante escreve logs no formato que bem entende, os sistemas tradicionais (como Splunk ou QRadar) obrigam analistas a escrever centenas de regras de regex frágeis. Se o Windows mudar uma maiúscula na próxima atualização do sistema operacional, a regra de alerta quebra e o ataque passa despercebido.

## A SPEC-0071 §4 e o contrato `security_event.proto`

O Heraclitus-Forge resolve essa disparidade através do crate `heraclitus-security-schema` e da **SPEC-0071 §4** (`heraclitus-security-event/1.0`).

O crate define tipos estritos e contratos canônicos utilizando Protocol Buffers (`security_event.proto`):

```protobuf
syntax = "proto3";
package heraclitus.v1;

message SecurityEvent {
  string schema_version = 1;     // "heraclitus-security-event/1.0"
  string tenant_id = 2;          // "gov.br/orgao-a"
  string datasource_id = 3;      // Identificador estável da fonte
  string sensor_id = 4;          // Identificador do coletor
  uint64 observed_at_micros = 5; // Timestamp canônico
  
  enum EventCategory {
    CATEGORY_UNSPECIFIED = 0;
    CATEGORY_IDENTITY = 1;       // Autenticação, privilégios, tokens
    CATEGORY_NETWORK = 2;        // Conexões, portas, fluxos
    CATEGORY_FILE = 3;           // Acesso a arquivos, integridade
    CATEGORY_PROCESS = 4;        // Criação de processos, comandos
  }
  
  EventCategory category = 6;
  string action = 7;             // "authentication.failure"
  string actor_user = 8;         // Usuário normalizado
  string source_ip = 9;          // IP de origem normalizado
  map<string, string> extensions = 10;
}
```

O conector assinado `.hcx` é obrigado a traduzir o dialeto do fabricante diretamente para este esquema canônico. Se o conector não souber mapear um campo, o campo é emitido como `null`. **É terminantemente proibido inventar valores padrão**.

## A Quarentena Cifrada com XChaCha20-Poly1305

E o que acontece quando a aplicação muda de versão e começa a emitir logs com formato novo que nenhuma regra do conector consegue interpretar? Isso é o que a indústria chama de **Schema Drift**.

Em bancos de dados comuns, essas linhas são simplesmente descartadas ou cuspem erros não tratados no terminal.

No Heraclitus-Forge, linhas desconhecidas **não são descartadas** e **nunca são exibidas na tela do terminal**, pois podem conter senhas vazadas em texto claro ou dados pessoais de cidadãos protegidos pela LGPD.

O Forge direciona essas linhas automaticamente para a **Quarentena Cifrada** (`.hq`):
- O bloco é criptografado localmente utilizando o algoritmo autenticado **XChaCha20-Poly1305**;
- A chave de quarentena (`FORGE_QUARANTINE_KEY`, 64 caracteres hexadecimais) deve ser mantida em cofre de senhas da organização;
- Sem a chave, os dados permanecem ilegíveis mesmo se o invasor obtiver acesso físico ao arquivo;
- Uma vez atualizado o conector no registry com o novo schema, a ferramenta de quarentena pode decifrar o arquivo e reprocessar os fatos de forma retroativa, garantindo zero perda de dados.
