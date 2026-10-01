# Capítulo 20 — Ingestão de Alta Resiliência — O Serviço do Sistema Operacional

> *"Um coletor que só roda quando o desenvolvedor lembra de abrir uma janela do terminal não é engenharia de produção: é amadorismo travestido de monitoramento."*

---

## Privilégio mínimo e operação contínua

Em ambientes corporativos e governamentais de missão crítica, agentes de ingestão precisam cumprir três requisitos inegociáveis:
1. **Executar como serviço nativo do sistema operacional**, iniciando no boot da máquina antes mesmo do login de qualquer usuário humano;
2. **Operar sob o princípio do privilégio mínimo**, sem permissões de administrador global ou root;
3. **Garantir entrega at-least-once com checkpointing resiliente**, retomando a leitura exatamente do byte onde parou se o servidor for reiniciado abruptamente.

O Heraclitus-Forge foi desenhado desde a primeira linha de código para se integrar nativamente aos subsistemas de controle de serviços dos dois principais sistemas operacionais do mercado: o **Service Control Manager (SCM)** do Windows e o **systemd** do Linux.

## No Windows — Integração nativa com o SCM e Conta Virtual

No Windows Server, o instalador PowerShell do Forge (`windows/forge-ingest-service.ps1`) registra o binário nativo do Rust sob a **Conta Virtual** `NT SERVICE\HeraclitusForgeIngest`:

```powershell
cd windows
.\forge-ingest-service.ps1 install `
    -Source "C:\logs\nginx\access.log" `
    -Artifact "D:\DEV\Heraclitus-Forge\registry\nginx_access" `
    -Db "C:\ProgramData\Heraclitus\edge.hdb"

.\forge-ingest-service.ps1 status
```

```text
ARQUITETURA DE PRIVILÉGIO MÍNIMO NO WINDOWS
+---------------------------------------------------------------+
| Processo: `forge-ingest.exe`                                  |
| Conta: NT SERVICE\HeraclitusForgeIngest                      |
|                                                               |
| Permissões:                                                   |
| - Leitura: C:\logs\nginx\access.log (Somente leitura)         |
| - Leitura: D:\DEV\Heraclitus-Forge\registry\ (Somente leitura)|
| - Escrita: C:\ProgramData\Heraclitus\edge.hdb                 |
| - SEM privilégios administrativos no domínio                  |
| - SEM capacidade de criar processos filhos                    |
| - SEM acesso a pastas de outros usuários                      |
+---------------------------------------------------------------+
```

Se o serviço morrer por pane de memória ou falta de disco, o SCM do Windows é configurado para reiniciar o processo automaticamente após 5 segundos.

## Checkpoint e detecção de rotação de logs

Como o Forge garante que nenhuma linha seja perdida ou duplicada quando ferramentas como o `logrotate` ou rotinas do IIS rotacionam arquivos à meia-noite?

O binário `ingest` mantém um arquivo de estado sidecar `<db>.ingest-state` que armazena:
- O Inode (no Linux) ou o File ID NTFS de 64 bits (no Windows);
- O deslocamento em bytes (*byte offset*) do último Fato processado;
- O LSN e o hash BLAKE3 do último registro gravado no `.hdb`.

Se o tamanho do arquivo monitorado diminuir repentinamente (sinal de truncamento) ou o File ID mudar (sinal de rotação de arquivo), o motor do Forge detecta a troca de arquivo de forma atômica:
1. Processa os últimos bytes pendentes do arquivo anterior;
2. Abre o novo arquivo a partir do offset `0`;
3. Se a máquina desligar abruptamente no meio de um lote, o offset só é avançado no arquivo de estado **após o `fsync` do `.hdb` ser confirmado**.

A entrega é estritamente **at-least-once**: no pior cenário de queda de força, o banco pode reprocessar as últimas linhas ao religar — mas como cada fato possui a chave de idempotência tripartite que estudamos no Capítulo 6, a duplicação é descartada no motor sem nenhum efeito colateral.
