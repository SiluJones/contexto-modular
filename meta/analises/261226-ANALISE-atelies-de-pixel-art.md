# ANÁLISE — Os ateliês de pixel art: variedade, projetos novos, resolução e custo

> **Status:** Decidida nos três pontos (o dono, 26/12: «sim aos três pontos»); o resto da ordem recomendada segue proposto
> **Data:** 261226 · **Base:** v1.174.0, `ad8aeb7` · **Origem:** pedido do dono, KCM 38 (`i-N135`)
> **Vira:** cartas aos ateliês aprovados; a parte do nicho, uma WO depois de 07/01/2027

## Depois da decisão (26/12): o que os protótipos corrigiram

- **Achado 1, medido no motor do `itens`:** a lista dentro do nome leva a haste de 28 para 513 formas válidas, sem arte nova. **Mas aos olhos o ganho é moderado:** em 28 sorteios, as cabeças diferentes vão de 18,1 para 20,3. Quem resolve a queixa do dono é dividir a cabeça (Achado 2). Três das 22 cabeças ficam parecidas demais com outro nome.
- **Achado 4, medido no motor do `maquinas`:** a célula de 96 roda sem mudança, com nove lugares: 384 mechas com 17 peças. As cores couberam (17 de 20), ao contrário do que o Achado 4 supunha. O que falta é o tiro com duas armas e o tempo (19 s por máquina, contra 3 s).
- **Armas em 64, medido no motor do `itens`:** sem mudança no motor, 12 peças dão 120 cabeças, todas com silhueta diferente. Não foi preciso esperar os Achados 1 e 2.
- **Herói top-down:** a condição (o `heroi-lateral` separar as camadas) foi cumprida no mesmo dia. Os três projetos foram gerados; a recomendação de **abrir um por vez** continua.
- **A condição para abrir o de mechas** (a Q3 do `maquinas`) foi cumprida no mesmo dia (DEC-058 deles).

## Problema

O dono pediu para estudar cada projeto de pixel art e responder: eles ainda seguem a premissa (arte modular, muitas possibilidades, sorteio)? Onde generalizaram demais? Vale abrir projetos novos (herói top-down, Anima, mechas)? Vale subir a resolução de algum? O que falta de animação e efeito? E como gastar menos tempo e token?

**O que foi lido:** README, STATUS, catálogo e peças em disco dos 16 ateliês e do PixelStudio; o código do sorteio do `itens`; seis pranchas; e, no Anima, README, STATUS, direção de arte, escopo e ideias. **O que não foi feito:** rodar os motores, ler os DECISIONS inteiros, olhar as pranchas de todos. As notas de variedade dos ateliês sem prancha vista vêm da contagem de peças e dos documentos deles.

## Achado 1 — No `itens`, dar nome às armas travou a variação

As levas AN2, AN4 e AN6 (25 e 26/12) deram nome às armas. Cada nome fixa **todas** as peças e o comprimento, e o sorteio normal passou a ser o dos nomes: só o metal muda. As peças antigas continuam no kit, mas o sorteio normal não as usa. `[medido no familia.json e em porNome / _receita_do_nome]`

| Família | Nomes, cada um com uma forma só | Peças paradas no sorteio normal |
|---|---|---|
| haste | 28 | 22 das 50 cabeças |
| arremesso | 4 | 19 das 23 armas |
| corrente | 7 | 15 das 21 correntes e 8 das 15 cabeças |
| dupla | 6 | 9 das 15 lâminas |
| tiro | 23 | 12 dos 27 canos |
| cajado | 7 | 4 das 11 cabeças e 3 das 4 hastes de cima |
| escudo | 8 | 3 das 11 formas |
| espada | 35 | quase nenhuma, mas as combinações somem: o catálogo deles conta 22.620 formas |

**Na imagem:** na prancha de 28 hastes sorteadas, saem 21 formas; o tridente sai 4 vezes, sempre igual.

**O que não se perdeu:** o botão «Cor livre» da bancada (e `--cor-livre`) ainda combina as peças. **A troca foi avisada e aprovada:** a análise deles diz «o nome prende o visual», e a DEC-142 registra a alternativa mais variada, recusada em 25/12 em favor da identidade. Na DEC-145, o sorteio de peças soltas com metal da forja saiu de cinco famílias. Não é erro do ateliê; é uma decisão que o pedido de hoje faz rever.

**Conserto barato, sem arte nova, que fica no meio das duas opções:** o nome passa a aceitar uma **lista** de peças por lugar e uma faixa de comprimento. «Machado» sorteia entre as cabeças de machado, os cabos e as ponteiras. As 22 cabeças paradas entram sem dividir cabeça entre dois nomes, então a DEC-144 continua valendo. Custa mudar o sorteio nos dois motores (Python e JS) e refazer os hashes do sorteio por nome.

## Achado 2 — A cabeça da haste é uma peça só

A espada divide a lâmina em corpo, ponta, guarda e pomo. A haste tem **um** lugar com 50 desenhos inteiros: a variedade foi para «mais cabeças», não para dentro de cada uma. O dono tem razão nos dois pontos.

1. **Páginas na bancada:** machados · martelos e maças · lanças e forcados · alabardas e lâminas longas · foices e bicos · madeira. As marcas de tipo já existem no `familia.json`; é filtro de tela, sem mudar receita.
2. **Dividir a cabeça,** começando por machado e alabarda: lâmina + lado de trás (bico, martelo, contrapeso, nada) + topo (ponta, nada) + encaixe. Cinco lâminas × 4 × 2 × 3 dão 120, contra 6 hoje `[conta de exemplo, não medida]`. **Limite:** a cabeça tem perto de 12 px; cabem 2 ou 3 partes, não 5.

**Mesmo caso, um lugar só com quase tudo:** `arremesso` (23 armas) e `broche` (23 faces). **Não é defeito:** peixe, fruta, planta, móvel, luz, lingote, ofício e parte de bicho são coisas com nome próprio.

## Achado 3 — Como está cada ateliê

| Ateliê | Premissa | Variedade | O que mais rende agora |
|---|---|---|---|
| `itens` | sim | alta no kit, baixa no sorteio das armas | Achado 1, depois o 2 |
| `cenario-topo` | sim, com gerador de mapa | alta: 8 biomas, 13 paisagens, 10 temas | fechar a fábrica; o teto de 64 cores está cheio em 5 biomas |
| `cenario-lateral` | sim, com gerador de props e fundos | alta: 9 biomas, 72 cenas | terminar a praia; depois, um jogo que use |
| `interface` | sim, sorteia tema | alta: 6 temas, 37 componentes | carta 08 (testes) |
| `habilidades` | sim, por gramática | alta: 234 skills | seguir a F18 |
| `efeitos` | sim: receita e 12 temas | boa, por tema; a forma é desenhada uma a uma | ligar aos outros (abaixo) |
| `maquinas` | sim, com sorteio | **baixa:** eles mediram 90 máquinas distintas em 732 | cascos (em curso); o mecha sai para projeto próprio |
| `personagem-topo` | sim, sorteia no provador | **baixa em roupa:** 88 animações por corpo, 3 cabelos, 12 roupas | pausa em ação nova; leva de cabeças e roupas |
| `personagem-lateral` | sim, mas o sorteio é só de cor | **baixa em roupa:** 10 corpos, 7 roupas, 3 cabelos | sortear peças; mesma leva |
| `criaturas-topo` | em parte: motor modular, sem sorteio | **baixa:** 18 criaturas prontas, 3 lugares de módulo | variantes de cor, depois módulos |
| `criaturas-lateral` | em parte: idem | **baixa:** 2 lugares de módulo | o Plano B deles (cor), sem desenho |
| `heroi-lateral` | **saiu:** um herói, peças coladas | nenhuma além da cor | separar as camadas antes de animar mais |
| `plataforma`, `top-down`, `metroidvania` | não se aplica: servem a um jogo | — | seguir o jogo |
| `pacotes-itch` | não se aplica: loja | — | 5 pacotes no ar, 0 vendas em 21/12 |
| `PixelStudio` | sim: gera formas por semente | boa para rocha, cristal, espada e poção | decidir se o Montador ainda é preciso, com o `itens` |

**O padrão:** os ateliês somam **animação e estado** mais depressa do que **peça**. Cada peça nova passa por todas as animações, então quanto mais se anima primeiro, mais cara fica a variedade.

**Correção ao que o dono disse:** as máquinas atuais **são** modulares e sorteáveis. Parecem não ser porque o acervo é pequeno: o mecha tem 1 bacia, 2 pernas, 2 troncos e 2 pares de braços, ou seja, 8 combinações.

## Achado 4 — Projetos novos

| Ideia | Recomendação | Motivo |
|---|---|---|
| **Mechas e máquinas grandes** | **Sim, o primeiro.** Depois de a Q3 do `maquinas` fechar | Em 48 px não cabem cabeça, ombros, mochila e armas separados. Começar em **96**: cabeça · tronco · ombro e braço de cada lado · arma por mão · mochila · bacia · pernas. O motor por volume já aceitou 48 e 64 sem mudar o assado; **96 não foi testado**, e o teto de 20 cores precisa de regra nova. A primeira entrega é essa prova |
| **Herói top-down grande** | **Sim, em segundo,** depois de o `heroi-lateral` separar as camadas | O `personagem-topo` já faz o humanoide de 32 px; um projeto igual seria repetição. O que falta é o de **48 a 56 px**, com rosto. A lição do lateral: 227 quadros colados agora terão de ser separados. Este nasce em camadas |
| **Ateliê do Anima** | **Ainda não** | O jogo é protótipo cinza, e o M1 ainda não passou na nota do dono. A DEC-011 de lá escolheu 32 px para usar a arte pronta, e o mecha foi adiado para depois do lançamento. Quando o M2 pedir arte, entra como **segundo jogo do `top-down`**, que foi feito para vários. Ateliê próprio só se esse ficar cheio |

**Um por vez.** Todas as conversas dividem a mesma VM; cada ateliê novo atrasa os outros.

## Achado 5 — Resolução

**Não subir nenhum projeto atual.** Os de 32 encaixam entre si (item na mão do personagem, cenário, interface); subir um quebra os outros.

Resolução maior se paga onde o detalhe vira **peça**, em projeto separado. Em ordem:
1. **Mechas em 96:** já resolve boa parte do pedido.
2. **Herói top-down em 48 a 56.**
3. **Armas em 64,** só armas: cabem gravura no fio, nervura, encaixe, enrolamento do cabo e pedra. Usa o motor do `itens`. Esperar os Achados 1 e 2: o que se aprender lá decide os lugares das peças aqui.

Efeitos, criaturas e máquinas já trabalham em mais de um tamanho.

## Achado 6 — Animação e efeitos

- **`itens`:** hoje mudam cor, brilho e estado; o motor **não move uma peça só** (i-051 deles). Com isso, o pendente balança e a engrenagem gira.
- **Arma encantada:** o que daria mais resultado visível. O `efeitos` já tem fogo, gelo, raio, veneno, luz e sombra; falta uma camada que corra pela lâmina, com a máscara que o `itens` já tem. Serve a todas as armas. Pede análise dos dois, e a margem de 1 px do `itens` (i-019 deles) é o obstáculo.
- **Personagens:** têm animação de sobra. Falta variedade.
- **Cenário:** vento, água, fogo e luz já existem.

## Achado 7 — Tempo e token

1. **O CEREBRO é o maior desperdício.** Cada ateliê lê de 87 a 113 mil caracteres ao abrir a conversa. **De 74% a 97% é texto igual em pelo menos metade deles**, vindo do kit. No `maquinas`, só 2 mil caracteres são exclusivos de lá; no `metroidvania`, 1,7 mil. `[medido por linha igual, 26/12]` Na casa, o curto empatou com o inteiro em 24 de 24 perguntas (`D-221`). **Proposta: um piloto no `maquinas`, já.** Não muda o kit e dá um dado de fora da casa para a decisão de 07/01.
2. **A circular da demora:** 15 dos 17 leram; faltam `pacotes-itch` e `PixelStudio`, parados desde 22 e 24/12. Dez puseram a regra no CEREBRO; `metroidvania` pôs no TECNICAS; `top-down` só no log; `efeitos` e `interface` a deixaram como ideia. O `personagem-topo` já fazia quase tudo e mediu que o `git status` curto não compensa lá (2 a 3 s). **Ganho de tempo: ainda não medido;** a adoção tem horas.
3. **STATUS que virou histórico:** no `itens`, 30 mil caracteres, com um parágrafo que conta todas as frentes desde a conversa 13.

## Achado 8 — O nicho Pixel Art do KCM

O nicho foi escrito para quem desenha sprite por sprite. A maioria dos ateliês faz **sistema de peças**, e o nicho não diz nada sobre isso. Falta:
- **Regra de variedade:** contar formas distintas e peças paradas a cada leva; quando um nome prende a forma, dizer quantas peças param.
- **Regra de ordem:** separar em camadas e provar duas peças por lugar **antes** de multiplicar animação.
- **Regra de divisão:** lugar com mais de uns 12 desenhos inteiros pede divisão ou páginas `[número proposto]`.
- **Catálogo por família** no SPRITES (lugares, peças, combinações), no lugar da ficha de personagem.
- **Teste em dois níveis,** com o acréscimo da carta 10 do `personagem-topo`: pares pegam erro de encaixe; limite que **soma** (cor, memória) pede também os piores casos.

Vai para o kit só depois de 07/01/2027 (`D-221`: até lá, nenhuma regra nova).

## Riscos

- **Mudar o sorteio do `itens` mexe em hash que protege arte aprovada.** Resposta: a peça e a imagem de cada nome atual ficam como primeira opção da lista; só entra o que é novo.
- **Piloto do CEREBRO curto perder uma regra própria.** Resposta: o texto antigo vira detalhe, inteiro, como na casa.
- **Projeto novo sem jogo esperando** repete o quadro do `maquinas` («sem jogo em vista»).

## Ordem recomendada

1. `itens`: variação dentro do nome e páginas na bancada.
2. `maquinas`: piloto do CEREBRO curto.
3. `heroi-lateral`: separar as camadas (a análise deles já pede isso).
4. `criaturas-topo` e `criaturas-lateral`: variantes de cor e sorteio.
5. `personagem-topo` e `personagem-lateral`: leva de cabelos e roupas.
6. Abrir **mechas**; depois, **herói top-down**; depois, **armas em 64**.

## Ponto de decisão

1. Carta ao `itens` com os Achados 1 e 2?
2. Piloto do CEREBRO curto no `maquinas`?
3. Mechas em 96 como próximo projeto?
