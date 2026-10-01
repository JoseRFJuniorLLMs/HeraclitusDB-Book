# Capítulo 18 — Registry Assinado e Imunidade a Supply Chain Attack

> *"Se qualquer desenvolvedor puder subir um conector sem assinatura digital no seu pipeline de telemetria, você não tem segurança: tem uma porta dos fundos com documentação bonita."*

---

## O vetor mortal da cadeia de suprimentos

Nos últimos anos, alguns dos maiores ataques cibernéticos da história da humanidade — como o caso SolarWinds e o backdoor na biblioteca XZ — não ocorreram por invasão direta de servidores centrais, mas por contaminação da **cadeia de suprimentos de software** (*Supply Chain Attack*).

Em arquiteturas tradicionais de observabilidade, conectores e parsers de log costumam ser plugins em Python, JavaScript ou scripts em shell baixados de repositórios públicos.

Se um atacante comprometer a conta de um mantenedor e injetar três linhas de código malicioso no plugin do Nginx, ele poderá:
- Ofuscar logs de IPs atacantes;
- Extrair tokens de sessão que trafegam em parâmetros HTTP;
- Introduzir atrasos artificiais na telemetria de segurança.

## O formato `.hcx` e a âncora `publisher.pub`

O Heraclitus-Forge resolve essa ameaça de raiz através do seu **Registry Assinado** (diretório `registry/`):

1. **Pacotes Herméticos `.hcx`:** Cada conector (PostgreSQL, Linux SSHD, Apache, Windows Security) é compilado e empacotado em um arquivo binário assinado `.hcx` contendo as regras de parsing, schemas de validação e mapeamentos normativos.
2. **Chave Pública de Publicação (`publisher.pub`):** A chave privada de assinatura reside em cofre offline seguro de hardware (HSM). Apenas a chave pública `publisher.pub` é versionada no repositório.
3. **Verificação no Caminho Crítico de Inicialização:** O Runner em Rust do Forge recusa-se categoricamente a carregar qualquer arquivo YAML, compilar regex ou iniciar um conector se a assinatura Ed25519 não for verificada com sucesso contra `publisher.pub`:

```powershell
# Verificação formal de todos os conectores homologados
python forge_sign.py verify-all
python forge_sign.py verify registry\postgresql\v1.2.0.hcx
```

```text
VALIDAÇÃO CRIPTOGRÁFICA DO CONECTOR NA BORDA
Arquivo do Conector: `postgresql/v1.2.0.hcx`
                     │
                     ▼
    [ Runner Rust: Leitura do Cabeçalho ]
                     │
                     ├─► Checksum SHA-256 diverge? ──────► REJEITA (Pacote Corrompido)
                     ├─► Chave Ed25519 inválida?  ──────► REJEITA (Assinatura Falsa)
                     ├─► Contém link simbólico?   ──────► REJEITA (Tentativa de Escape)
                     │
                     ▼
          [ Conector Aprovado ] ──► Inicia Ingestão de Fatos
```

## O inventário executável (`forge_inventory.py`)

Para garantir auditabilidade contínua em ambientes de auditoria federal, o Forge mantém o script de verificação de inventário `tools/forge_inventory.py`.

Ele vincula deterministicamente:
- A versão exata dos binários em Rust compilados;
- O hash dos pacotes `.hcx` assinados no registry;
- O commit exato do repositório HeraclitusDB e do Heraclitus-Forge.

```powershell
python tools\forge_inventory.py --check
```

Se um invasor alterar um único byte dentro de uma regra de detecção do conector do SSHD no disco do servidor, o inventário detecta a divergência e impede que o serviço suba. A integridade começa antes do primeiro byte de log ser lido.
