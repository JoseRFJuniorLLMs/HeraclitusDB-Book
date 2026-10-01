# Capítulo 25 — O Sentinel L0–L6 — Detecção, Investigação e Resposta Soberana

> *"Um alarme isolado é ruído. Milhares de alarmes desconexos são paralisia. O Sentinel conecta os pontos no tempo e revela a conspiração completa."*

---

## O esgotamento dos analistas de SOC

Em qualquer Centro de Operações de Segurança (SOC) tradicional, o dia a dia dos analistas de cibersegurança é uma batalha inglória contra a fadiga de alertas:
- O SIEM dispara 50.000 alertas por hora;
- 98% dos alertas são falsos positivos gerados por regras estáticas mal configuradas;
- Quando um ataque real acontece (como uma intrusão patrocinada por Estado-nação), o invasor move-se lentamente durante meses (*low and slow*), misturando-se ao ruído diário.

O **Heraclitus Sentinel** foi construído dentro do banco para superar essa limitação. Ele não é uma aplicação externa acoplada por APIs lentas: é um plano de segurança derivado que opera diretamente sobre o fluxo de eventos do log canônico.

```text
A ESCADA DE MATURIDADE DO SENTINEL (L0 A L6)
L6: Execução Governada ────► Resposta orquestrada com aprovação humana
L5: Política Dinâmica  ────► Barreiras adaptativas de controle de acesso
L4: Investigação IA    ────► Agentes de triagem forense com trilha gravada
L3: Grafo Temporal     ────► Correlação de eventos ao longo de meses
L2: Baseline Histórico ────► Desvios estatísticos de comportamento normal
L1: Regras Sigma       ────► Detecção determinística de assinaturas conhecidas
L0: Normalização       ────► Tradução para o modelo canônico SPEC-0071
```

## A arquitetura dos crates de segurança

O Sentinel é particionado em três módulos especializados em Rust:

1. **`heraclitus-sentinel`:** O motor de detecção e correlação. Contém os pipelines L0 a L3, executando regras de detecção de ameaças no padrão Sigma e correlacionando entidades no grafo temporal;
2. **`heraclitus-case`:** O sistema de gestão de casos investigativos (*Case Management*) implementado com Event Sourcing estrito. Cada evidência adicionada, comentário de perito ou mudança de status vira um evento auditável;
3. **`heraclitus-content`:** O repositório versionado de inteligência de ameaças (*Threat Intelligence Hub*), playbooks de resposta e regras Sigma atualizadas.

## O poder do grafo temporal no L3

A arma secreta do Sentinel é o nível **L3 (Correlação em Grafo Temporal)**.

Imagine que um invasor realize:
1. Uma varredura de portas furtiva no dia 1º de janeiro;
2. Uma tentativa de login com sucesso no dia 15 de fevereiro a partir de uma VPN;
3. Uma elevação de privilégio local no dia 20 de março;
4. Uma exportação de base de dados sigilosa no dia 30 de abril.

Em um SIEM tradicional, esses quatro eventos estão separados em partições mensais diferentes e nunca disparam um alerta correlacionado.

No Sentinel, o crate `heraclitus-index-graph` mantém o rastro de adjacência temporal entre a entidade IP, a entidade Usuário e a entidade Processo. Quando a exportação de dados ocorre no dia 30 de abril, o algoritmo de caminhada temporal percorre o grafo para trás e acusa:

$$\text{IP Externo} \xrightarrow{60\text{ dias}} \text{Login VPN} \xrightarrow{35\text{ dias}} \text{Privilégio Root} \xrightarrow{40\text{ dias}} \text{Exfiltração}$$

O incidente completo é materializado como um grafo visual instantâneo, com todas as evidências ancoradas em LSNs auditáveis. A investigação deixa de durar semanas e é resolvida em segundos.
