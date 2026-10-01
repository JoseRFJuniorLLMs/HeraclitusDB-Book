# Capítulo 21 — Red Teaming Agêntico — Quando LLMs Tentam Assassinar o Banco

> *"Não pergunte ao criador do sistema se o sistema é seguro. Solte um enxame de agentes adversariais inteligentes para tentar destruí-lo durante a noite e leia o relatório ao amanhecer."*

---

## O esgotamento dos testes unitários clássicos

Durante décadas, a garantia de qualidade de software foi baseada em testes unitários escritos por humanos. O desenvolvedor escreve uma função e, em seguida, escreve um teste que passa os parâmetros que ele mesmo imaginou.

O problema dessa metodologia é evidente: **o desenvolvedor tem os mesmos pontos cegos ao escrever o teste que teve ao escrever o código**. Ele raramente imagina a combinação bizarra de condições de corrida, clock skew e corrupção parcial de pacotes que um adversário real explorará em produção.

No ecossistema HeraclitusDB, elevamos o teste de segurança a um novo patamar através do projeto **[Agent-Atack-Heraclitus 2.0](https://github.com/JoseRFJuniorLLMs/Agent-Atack-Heraclitus-2.0)**: um laboratório de *Red Team* defensivo totalmente agêntico, onde modelos de linguagem de última geração (Codex, Claude, Gemini e modelos locais) são equipados com ferramentas de rede e encarregados de encontrar vulnerabilidades no banco de dados.

```text
PIPELINE DE RED TEAMING AGÊNTICO (6 AGENTES ESPECIALIZADOS)
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│  1. RECON    │ ──► │  2. PLANNER  │ ──► │  3. CRITIC   │
│ Mapeia alvos │     │ Cria plano   │     │ Valida risco │
└──────────────┘     └──────────────┘     └──────────────┘
                                                 │
                                                 ▼
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│ 6. OPERATOR  │ ◄── │ 5. MINIMIZER │ ◄── │ 4. MUTATOR   │
│ Executa na   │     │ Reduz payload│     │ Cria variações│
│ Arena segura │     │ ao essencial │     │ adversariais │
└──────────────┘     └──────────────┘     └──────────────┘
```

## A separação estrita dos 6 papéis agênticos

O Agent-Atack 2.0 não é um prompt simples dizendo *"ataque o banco"*. Ele é um pipeline estruturado composto por seis papéis com responsabilidades rigidamente delimitadas:

1. **Recon (Reconhecimento):** Inspeciona a superfície do HeraclitusDB (portas abertas, endpoints REST, rotas gRPC, serviços MCP) e cataloga os contratos expostos;
2. **Planner (Planejador):** Formula um plano de ataque estruturado (`AttackPlan`) no formato JSON tipado, declarando a hipótese da falha (ex: *"Tentar criar colisão de LSN através de duas transações concorrentes com HLC forjado"*);
3. **Critic (Crítico):** Analisa o plano contra a política de segurança do teste. Se o plano tentar varrer redes externas fora do loopback, injetar comandos de shell no host ou acessar credenciais confidenciais, o Critic veta a execução sumariamente;
4. **Mutator (Mutador):** Pega ataques que falharam por pouco e gera mutações semânticas (inversão de bytes, estouro de inteiros, injeção de caracteres Unicode inválidos);
5. **Minimizer (Minimizador):** Se um ataque causar uma instabilidade, o Minimizador reduz o payload para o menor número de bytes possível capaz de reproduzir o erro, facilitando a depuração pelos engenheiros;
6. **Arena Operator:** O executor final, que opera dentro de namespaces isolados.

## A proibição do julgamento pelo próprio LLM

Um dos princípios mais fundamentais do Agent-Atack 2.0 é: **o modelo de linguagem propõe o ataque, mas NUNCA julga o resultado**.

Deixar um LLM avaliar se seu próprio ataque teve sucesso gera o fenômeno da alucinação triunfante: o modelo envia um pacote aleatório, o banco responde com erro HTTP 400 Bad Request e o LLM reporta orgulhoso: *"Consegui derrubar o banco de dados!"*.

No Agent-Atack, os vereditos são governados por **Oráculos Determinísticos Não-LLM**:
- O oráculo inspeciona os bytes reais retornados;
- Consulta o log canônico do banco;
- Verifica os invariantes de memória e disco;
- E exige **três reproduções idênticas consecutivas** antes de classificar um teste como `VULNERÁVEL`.
