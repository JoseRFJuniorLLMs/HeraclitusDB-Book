# Estrutura da obra

A divisão nas oito partes recupera a organização proposta pelo autor. A sequência temática dos capítulos 0 a 30 foi conservada. Os títulos da revisão priorizam a explicação e evitam apresentar como comprovadas garantias ou implantações sem evidência. O laboratório é um complemento após o epílogo.

## Parte I — O assassinato do estado — A queda da ficção mutável

- [Preserve a história antes de calcular o estado](cap00.md)
- [Compare bancos pelo contrato que precisam cumprir](cap01.md)
- [Integre memória adaptativa e preservação histórica](cap02.md)
- [Corrija informações sem apagar o que foi registrado](cap03.md)

## Parte II — O rio como substância — Onde o fluxo encontra o log

- [Conheça o HRKL v6 sem confundir história e arquivo](cap04.md)
- [Ordene registros sem inventar causalidade global](cap05.md)
- [Reconstrua o estado com eventos e projeções](cap06.md)
- [Registre dependências sem confundir declaração e causa](cap07.md)

## Parte III — Engenharia sem ilusão — A armadura de Rust

- [Recupere falhas sem destruir a evidência](cap08.md)
- [Verifique inclusão com uma raiz de confiança](cap09.md)
- [Escolha CPU e GPU com medidas reproduzíveis](cap10.md)
- [Consistência que pode ser explicada e verificada](cap11.md)

## Parte IV — Recuperação multimodal e a reconstrução do tempo

- [Consultar o passado com cortes temporais explícitos](cap12.md)
- [Projeções que podem ser reconstruídas com segurança](cap13.md)
- [Recuperação multimodal sem confundir relevância com verdade](cap14.md)
- [Análises sobre o histórico com orçamento de recursos](cap15.md)
- [Hume e a execução de expressões sobre colunas](cap16.md)

## Parte V — A borda e a ingestão soberana — Heraclitus-Forge

- [Da observação na borda ao fato recebido pelo servidor](cap17.md)
- [Conectores assinados e a administração da confiança](cap18.md)
- [Normalização de eventos e quarentena de observações desconhecidas](cap19.md)
- [Operar a ingestão como serviço e recuperar seu progresso](cap20.md)

## Parte VI — O julgamento pelo fogo — Agent-Atack-Heraclitus 2.0

- [Testes adversariais com agentes e resultados verificáveis](cap21.md)
- [A Arena e os limites de um laboratório confiável](cap22.md)
- [Um catálogo de hipóteses para testar invariantes](cap23.md)

## Parte VII — Governança de IA e cadeia de custódia institucional

- [Governar chamadas de ferramentas com evidência](cap24.md)
- [Do evento ao incidente com o Sentinel](cap25.md)
- [Integridade criptográfica e confiança institucional](cap26.md)
- [Um estudo de caso simulado de auditoria pública](cap27.md)

## Parte VIII — A síntese dialética — O rio e o abismo

- [Usar uma API CRUD sem perder o histórico](cap28.md)
- [Integrar memória cognitiva sem transformar hipótese em fato](cap29.md)
- [Qualificar uma plataforma que conserva a história](cap30.md)

## Laboratório complementar

[Reconstrua uma história e verifique uma prova no laboratório](cap31.md)

## Alterações de títulos e alcance

O capítulo sobre ordenação distingue posição no log, horário e causalidade, em vez de prometer uma ordem causal absoluta. O capítulo sobre testes descreve critérios e limites, sem prometer perda zero sob qualquer falha. O estudo AGU/STF é explicitamente simulado, pois as fontes consultadas não demonstraram implantação real. A integração com HSM e ICP-Brasil é examinada como mecanismo e requisito; não é apresentada como conformidade institucional automaticamente obtida.


## Apêndice técnico

[Arquitetura e catálogo dos crates do HeraclitusDB](apendice-tecnico-crates.md)

O apêndice integra a composição após o laboratório. Não cria um novo capítulo numerado: documenta a organização do workspace, as responsabilidades iniciais dos crates e os limites de evidência da inspeção. A expansão crate por crate — com módulos, tipos, algoritmos, fluxos, testes e histórico — permanece como aprofundamento técnico editorial.
