# Verificação técnica do workspace e da integração Carontes

**Data da verificação: 1º de janeiro de 2027**

## Resultado do manifesto

A leitura do `Cargo.toml` da raiz de `JoseRFJuniorLLMs/HeraclitusDB` confirma 38 entradas em `[workspace].members`. A lista inclui crates em `crates/`, a simulação em `sim/` e ferramentas em `tools/`. O binding `sdk/python-embedded` e `fuzz` aparecem em `exclude`, portanto não são membros do workspace principal.

`heraclitus-carontes` não aparece entre os 38 membros do workspace verificado. Também não foi localizado com esse nome na busca de código da branch principal consultada. A busca de repositórios acessíveis não retornou um repositório chamado `heraclitus-carontes`. Isso não prova que o código não exista: ele pode estar em outro repositório/branch, ainda não publicado, ou não estar acessível pela conexão usada nesta verificação.

Por consequência, não atribuímos ao Carontes mecanismos específicos de extração PostgreSQL, CDC/WAL, checkpoint, retomada, conversão de tipos, tratamento de exclusões ou garantias de consistência. Esses pontos só poderão ser descritos após inspeção do código real.

## Inventário dos 38 membros declarados

1. `heraclitus-core`
2. `heraclitus-compliance`
3. `heraclitus-crypto`
4. `heraclitus-log`
5. `heraclitus-manifold`
6. `heraclitus-memtable`
7. `heraclitus-views`
8. `heraclitus-index-vector`
9. `heraclitus-index-graph`
10. `heraclitus-index-text`
11. `heraclitus-index-attr`
12. `heraclitus-activation`
13. `heraclitus-btree`
14. `heraclitus-gpu`
15. `heraclitus-retrieval`
16. `heraclitus-distill`
17. `heraclitus-tier`
18. `heraclitus-query`
19. `heraclitus-raft`
20. `heraclitus-proto`
21. `heraclitus-server`
22. `heraclitus-cli`
23. `heraclitus-client`
24. `heraclitus-sim`
25. `heraclitus-ingestor`
26. `heraclitus-qualifier`
27. `heraclitus-agent`
28. `heraclitus-agent-gateway`
29. `heraclitus-sentinel`
30. `heraclitus-case`
31. `heraclitus-content`
32. `heraclitus-telemetry-health`
33. `heraclitus-analytics`
34. `heraclitus-platform`
35. `heraclitus-forensic`
36. `hume-kernel`
37. `hume-ir`
38. `hume-sketches`

## Critério para a documentação profunda

A contagem do workspace não equivale à conclusão da documentação profunda. Para cada membro, a versão final deve conferir o manifesto próprio, a árvore de módulos, os tipos e funções relevantes, os consumidores internos, os testes e benchmarks disponíveis e as condições de compilação/features. O texto deve distinguir explicitamente:

- comportamento observado no código;
- comportamento coberto por testes;
- afirmações apenas documentadas;
- funcionalidades condicionais ou experimentais;
- propostas ainda não implementadas.

O catálogo arquitetural preliminar existente no apêndice não deve ser tratado como auditoria completa de todos os crates.