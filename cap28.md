# Capítulo 28 — O Fim do CRUD (Uma API de 1970 Tentando Sobreviver em 2030)

> *"Create, Read, Update, Delete: quatro letras que anestesiaram a engenharia de software mundial por cinquenta anos."*

---

## O fóssil conceitual

Em 1970, Edgar F. Codd publicou seu artigo seminal sobre o modelo relacional. Naquela época, os computadores possuíam memórias medidas em kilobytes e discos rígidos magnéticos do tamanho de máquinas de lavar que custavam pequenas fortunas.

Nesse contexto de escassez absoluta de hardware, a operação `UPDATE` fez todo o sentido: se um cliente mudasse de telefone, o computador não tinha capacidade de guardar o telefone velho. Era imperativo sobrescrever os bytes da fita magnética para economizar espaço físico.

O crime da nossa indústria foi transformar uma limitação de hardware de 1970 em um padrão arquitetural universal para o século XXI.

Construímos cinquenta anos de aplicações sobre a sigla **CRUD** (*Create, Read, Update, Delete*):
- APIs REST mapeadas em `POST`, `GET`, `PUT`, `DELETE`;
- Frameworks ORM (Hibernate, Prisma, Entity Framework) dedicados a ocultar a destruição de dados sob abstrações complexas;
- Arquiteturas inteiras paralisadas pelo medo de tocar em bancos de dados cuja história foi perdida.

```text
A MORTE DO CRUD E O NASCIMENTO DA INTENÇÃO
PARADIGMA CRUD (ANÊMICO / 1970):
PUT /usuarios/104 HTTP/1.1
{ "status": "INATIVO" }  ──► Sobrescreve o status no banco. Por quê? Ninguém sabe.

PARADIGMA DA INTENÇÃO DECLARADA (HERACLITUSDB / 2030):
POST /usuarios/104/declarar-intencao HTTP/1.1
{
  "intencao": "SuspenderPorInadimplencia",
  "motivo_processual": "Acórdão TCU 1482/2026",
  "operador_autorizado": "auditor.silva",
  "evidencias": ["0x99AA..."]
} ──► Fato Canônico imutável registrado no LSN 90412.
```

## A substituição definitiva — Append, Intenção e Materialização

O HeraclitusDB decreta o fim do CRUD e estabelece o paradigma da **Computação Orientada à Intenção**:

1. **Intenção no Lugar de Mutação:** Você nunca envia o "novo estado" de uma entidade para o banco. Você envia a **intenção de negócio** que provocou a mudança;
2. **Append no Lugar de Update:** O motor apenas acrescenta. A escrita é rápida, sequencial e sem contenção de locks;
3. **Materialização no Lugar de Select Complexo:** O estado atual de qualquer objeto é apenas uma projeção reativa em memória RAM, calculada sob demanda e reconstruível a qualquer instante.

Esse modelo não é apenas mais seguro: ele é ordens de grandeza **mais veloz**. Sem a necessidade de travas distribuídas de linhas e blocos, o HeraclitusDB atinge throughputs de escrita que humilham bancos relacionais tradicionais.

O CRUD foi uma solução engenhosa para a escassez dos anos 1970. Em 2030, ele é apenas uma peça de museu perigosa.
