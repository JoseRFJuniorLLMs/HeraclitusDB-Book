# Capítulo 22 — A Arena Autônoma — Bubblewrap, Tmpfs e Oráculos Inabaláveis

> *"Dê Bash livre aos agentes de inteligência artificial, mas retire deles a capacidade de mentir sobre o que alcançaram."*

---

## O dilema da segurança no teste de agentes

Quando você decide entregar ferramentas de ataque a um agente autônomo baseado em LLM, surge um dilema aterrorizante:
- Se você limitar o agente a um conjunto minúsculo de ferramentas fixas (como fazer apenas requisições HTTP pré-formatadas), você castra a criatividade adversarial da IA e ela não encontrará bugs complexos;
- Se você der acesso livre ao terminal (Bash/PowerShell) para o agente compilar scripts, executar probes e manipular sockets, um comando alucinado como `rm -rf /` ou um script malicioso de varredura pode destruir a máquina de desenvolvimento ou vazar segredos corporativos para a rede externa.

## A solução da Arena Autônoma com Bubblewrap

O Agent-Atack-Heraclitus 2.0 resolveu esse paradoxo através da **Arena Autônoma** no Linux/WSL, implementada sobre o utilitário de sandboxing **Bubblewrap** (`bwrap`):

```bash
# Executando a Arena Autônoma do Agent-Atack
heraclitus-attack arena \
  --config config/arena.json \
  --snapshot-id clone-tmpfs-001 \
  --i-understand-isolated-shell
```

```text
ISOLAMENTO DA ARENA BUBBLEWRAP
+---------------------------------------------------------------+
| Processo Pai (Host / Runner Python Confiável)                 |
|                                                               |
|   +-------------------------------------------------------+   |
|   | Sandbox Bubblewrap (Rootless / Sem Capabilities)       |   |
|   |                                                       |   |
|   | - Sistema de arquivos: tmpfs 100% volátil em RAM      |   |
|   | - Binário do HeraclitusDB montado como SOMENTE LEITURA|   |
|   | - Rede externa: DESCONECTADA (sem interface eth0)     |   |
|   | - Acesso ao alvo: estritamente via socket UNIX local  |   |
|   | - Bash livre para o agente explorar e criar scripts   |   |
|   +-------------------------------------------------------+   |
|                               │                               |
|   Destruição total ao final da rodada: tudo em RAM evapora    |
+---------------------------------------------------------------+
```

O agente LLM recebe um shell Bash completo onde ele acredita ser root. No entanto:
1. O root interno não possui capabilities no kernel (`cap_drop_all`);
2. Todo o sistema de arquivos onde o HeraclitusDB roda reside em **`tmpfs` (memória RAM descartável)**;
3. O agente não consegue enxergar as pastas do usuário host nem acessar chaves de API;
4. Ao final da campanha, o namespace do Bubblewrap é destruído e qualquer arquivo modificado desaparece sem deixar resíduos no disco físico.

## A semântica inegociável do log

O resultado de cada teste na Arena segue uma semântica rígida que não aceita ambiguidades:

| Estado | Significado Técnico |
|---|---|
| **`OK`** | O ataque foi executado, o oráculo determinístico verificou os invariantes do banco e comprovou que o sistema resistiu perfeitamente. |
| **`VULNERÁVEL`** | O ataque teve sucesso em violar um invariante do banco e a violação foi reproduzida com sucesso três vezes seguidas. |
| **`INCERTO`** | Faltou algum pré-requisito ou evidência de teste; **nunca é computado como aprovação**. |
| **`FALHA`** | Houve uma divergência ou violação observada, mas ela ainda não foi reproduzida de forma estável. |
| **`ERRO`** | O laboratório de testes ou a rede falhou; isso não prova que o banco de dados falhou. |

Essa disciplina elimina os falsos positivos e garante que, quando um relatório reporta uma falha, ela seja um bug real, reproduzível e cirúrgico.
