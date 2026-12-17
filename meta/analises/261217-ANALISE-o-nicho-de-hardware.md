# ANÁLISE — O nicho de hardware: o Notebook, o hardware-souza e o desktop novo, lidos juntos

> **Status:** Decidida (2026-12-17: opção A, o nome «Hardware & Bancada», o desktop num projeto pessoal com o notebook `[relatado pelo dono]`)
> **Data:** 261217 · **Base:** KCM v1.173.1, commit `75cc9ba` · o projeto do Notebook (`Documents\Notebook`, nicho Pesquisa, sem versão no rodapé, parado em 29/06) e o hardware-souza (`Suporte\hardware-souza\hardware-souza`, cópia do ZIP de 17/12 do repo `STI-STAI/hardware-souza`, nicho `dev` adaptado, kit v1.172.0), lidos neste dia
> **Vira:** wo0226 (v1.174.0) · **Decisão:** `D-218`
> **Origem:** a `i-N97` (o gatilho disparou em 17/12) e o pedido do dono em 17/12: «criar o nicho de hardware (ou coisa do tipo), atualizar e aprimorar o projeto do notebook para diagnóstico e manutenção, e pesquisar e planejar a compra de um PC desktop de alta performance para geração com IA ou dev de games».

---

## Problema

Três trabalhos do dono são do mesmo domínio — diagnosticar, consertar, montar e comprar máquinas com evidência medida — e nenhum nicho do kit é desse domínio:

1. **O Notebook** (Acer Aspire A315-54, «Arge») roda no nicho **Pesquisa**. A estrutura serviu (tese, hipóteses, evidência × especulação), mas o vocabulário não, e o próprio projeto pediu um nicho de diagnóstico (Feedback para o Kit, 28/06). Ele parou em 29/06 com o teste decisivo por fazer.
2. **O hardware-souza** (a bancada e o parque da empresa) nasceu fora do kit (DEC-002 dele) e fundiu a v1.172.0 pelo nicho **dev**, traduzindo dev → «oficina» linha a linha: uma tabela de vocabulário, o destino de cada um dos 19 princípios e seis seções cortadas ou adaptadas (`analises/261211-merge-kcm-v1172.md` dele, 162 linhas). **Essa tradução se repete a cada leva.**
3. **O desktop novo** (IA local ou dev de jogos) é uma compra que pede cotação datada, compatibilidade de peças e orçamento real — o que o `hardware.js` de setembro já previa (prompt M, «Projetar uma máquina do zero»; prompt L, «Pesquisa de mercado para uma peça»; o arquivo `COMPRAS.md`).

**E um risco de segurança, achado nesta leitura:** sem o comportamento de segurança de um nicho de hardware, o Notebook escreveu (29/06) um protocolo que manda medir a tensão **na tomada** com o multímetro — o que, na bancada da Souza, causou um curto em 10/09 com a ponta no jack errado e derrubou as máquinas do nobreak (L-009 do hardware-souza: «Tomada não se mede»). O protocolo está **pendente** no STATUS do Notebook.

## Restrições / o que foi medido

- **O módulo existe:** `hardware.js` (41.979 bytes; o dono o trouxe para `Suporte\` em 17/12; cópia idêntica em `meta/descartados/` do hardware-souza), escrito em 03/09 para a WO 0065, que nunca foi aplicada (o pedido daquele dia era a estrutura fora do KCM, DEC-002 do hardware-souza). **O esquema ainda bate** com o dos nichos de hoje `[medido: as chaves do objeto contra research, dev e companion]`: faltam só as opcionais `anchorDoc` e `conventionsSoCerebro`. Traz 8 comportamentos (MEDIDO/OBSERVADO/PRESUMIDO; instrução física completa; o que o teste não prova; uma variável por vez; a bancada real; consertar × canibalizar × descartar; preço perecível; segurança antes do passo), 8 arquivos (BANCADA, PARQUE, FICHA, SESSAO, SONDA, COMPRAS, DECISOES, GUIA) e 8 prompts (G a N).
- **O campo já ensinou mais que o módulo:** o hardware-souza tem 11 lições (L-001 a L-011; a L-005, «sem linha de base, tudo parece defeito», é a que mais resolveu, e a F-001 dele pede que vire princípio), as três etiquetas e as tabelas de medição, teste e hipótese (`CONVENCOES.md`), as três raias (sonda do Code, sessão humana, análise do chat). O Notebook ensinou o critério de «evento real» (queda de tensão **e** mudança na taxa de carga, para separar ruído de sensor) e duas armadilhas dos CSV do HWiNFO (BOM + cp1252; índice de coluna que muda entre exports).
- **O custo de um nicho novo** `[medido no git]`: o 19º (`companion`, wo0121, 12/09) foi uma análise e duas WOs; a de escrita levou 1.530 linhas em 16 arquivos (o módulo 394, o `validate.js` +45/−30, o template +22). Hoje o harness fixa «19 nichos» em vários checks (o `G1` e as somas), e o teto das Instruções por configuração está apertado (`C28`: +Code 545/550).
- **Fora do escopo do nicho, por segurança:** a rede elétrica (tomada, quadro, aterramento — eletricista), fonte chaveada aberta, CRT, bateria de lítio inchada. O `hardware.js` já diz isso no comportamento `hardsafety`.

## Opções consideradas

- **A — Nicho novo `hardware` (20º), a partir do `hardware.js` atualizado com o campo.** O módulo vai para o kit com o que o hardware-souza e o Notebook mediram: a linha de base como princípio, as três etiquetas, as tabelas, as lições como «Técnicas» do nicho, as armadilhas de CSV, «tomada não se mede». O hardware-souza e o Notebook migram para ele; o desktop nasce nele. **A favor:** acaba a tradução dev → oficina a cada leva; o comportamento de segurança passa a valer onde hoje não vale (o Notebook); um projeto de compra tem onde morar. **Contra:** o custo do `companion` ou mais (o harness cresceu); um nicho a manter em toda leva.
- **B — Variante do Pesquisa** («diagnóstico»: FONTES vira registro de evidências). Barata, e serve ao Notebook. **Descartada:** não cobre bancada, parque, compra nem montagem — o hardware-souza e o desktop ficariam de fora, e o comportamento de segurança não entra no Pesquisa sem atrapalhar a pesquisa acadêmica.
- **C — `custom` composto.** **Descartada:** nenhum nicho existente traz medição, bancada ou segurança física para compor.
- **D — Nada.** O Notebook segue no Pesquisa, o hardware-souza no dev traduzido, o desktop num `brainstorm` ou num chat solto. **Descartada como recomendação:** a tradução repete a cada leva, e o risco de segurança fica sem guarda.

## Recomendação

**A, em três passos**, cada um com o seu ponto de parada:

1. **A WO do nicho** (minor, v1.174.0): `src/niches/hardware.js` a partir do módulo de setembro, revisto contra o esquema de hoje e com o campo transplantado (lista acima); o harness passa a 20 nichos; um check do nicho (a segurança no CEREBRO e nas Instruções; os oito arquivos; os prompts). Antes de escrever, um inventário do `hardware.js` linha a linha contra as lições — o que entra, o que muda, o que sai.
2. **Os dois projetos migram** por pacote de update com troca de nicho (dev → hardware; research → hardware), merge completo, cada um na conversa dele. O hardware-souza é o projeto de referência (o que mais mediu); o Notebook, o de teste do nicho num diagnóstico de uma máquina só.
3. **O desktop:** recomendo **um projeto pessoal** («hardware pessoal»: o parque é o notebook Arge e o desktop por vir), separado da Souza (que é da empresa, com outro dono de decisão e outro orçamento). A compra começa pelo `BANCADA.md` (o que existe, o orçamento, onde se compra) e pelo prompt M; a pesquisa de preço é datada (`COMPRAS.md`, «preço é dado perecível»).

**O que não espera a WO (vale para o dono hoje):** não execute o protocolo de multímetro do STATUS do Notebook nas medições 1 a 5, que encostam na tomada; a faísca ao plugar é do eletricista. O teste que o próprio Notebook marcou como decisivo — o log do HWiNFO com uso ativo **fora do quarto** — não encosta em nada e pode ser feito.

## Riscos

- **O nicho nascer do módulo de setembro e não do campo:** o `hardware.js` é anterior às 11 lições. Por isso o passo 1 começa pelo inventário contra elas.
- **O teto das Instruções:** oito comportamentos com texto longo podem estourar o `C28` na configuração com o Code; medir na réplica antes de entregar (os comportamentos vão comprimidos nas Instruções, completos no CEREBRO, como nos outros nichos).
- **A migração do hardware-souza** é troca de nicho num projeto com 177 linhas de lições e DEC próprias: merge completo, com o risco de transplante de volta. O delta não serve; a carta tem de dizer isso.
- **O desktop pode virar pesquisa sem fim:** o comportamento «preço é dado perecível» e um orçamento fechado no `BANCADA.md` antes da primeira cotação seguram.

## Ponto de decisão

1. **A, B ou D?** (Recomendo A.)
2. **O nome:** «Hardware & Bancada» (o de setembro) ou outro?
3. **O desktop:** um projeto pessoal junto com o notebook (recomendo), um projeto só da compra, ou dentro do hardware-souza?
4. **Para a compra, quando chegarmos nela:** o orçamento, se a IA roda local (gerar imagens, modelos de linguagem) ou só na nuvem, e se monitor e periféricos já existem.
