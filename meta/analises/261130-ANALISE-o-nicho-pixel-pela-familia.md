# ANÁLISE — O nicho Pixel Art pela família: dezesseis projetos, os mesmos defeitos do pacote, e o que falta ao kit

> **Status:** Decidida (o dono aprovou B em 30/11; C fica como ideia)
> **Data:** 261130 · **Base:** v1.170.0 (HEAD `7177498`)
> **Vira:** wo0221 (v1.171.0) · **Decisão:** D-213

## Problema

Em 29 e 30/11 o dono gerou **dez projetos novos** do nicho Pixel Art em `C:\Users\alexk\Artista\- Pixel Artista\` (arquiteto, character, duble, enemies, engenheiro, interface, mestre, monsters, personal, top-down), que se somam aos cinco de antes (artista, desenhista, plataforma, projetista e o `pixel-plataforma` como estúdio) — e, nesta conversa, ao `pixel-mecanico`. Os dez nasceram na v1.170.0 e trabalharam um dia inteiro (6 a 14 commits cada). **Nove dos dez registraram no IDEAS os mesmos defeitos do pacote**, e oito os corrigiram à mão, cada um com a sua DEC. O kit está gerando o mesmo retrabalho dezesseis vezes. E o dono reclamou de novo (nota `261129-1431`) do marcador do prompt C que vai na cópia.

## Restrições / o que foi medido

`[medido no disco dos dez, 30/11]`, com o comando de leitura das Instruções, do CEREBRO, do `CLAUDE.md`, do README e da seção «Feedback para o Kit» de cada um:

| Defeito do pacote | Quantos registraram | Quantos ainda têm |
|---|---|---|
| **Estágio** de sessão anterior («Polimento», «Animação») num projeto que nasce no dia — o campo de fase guarda o último valor e não tem opção de arranque | 8 | 1 (monsters) |
| **«Resolução-base: Cenário/livre»** escrito como valor na linha «Contexto do projeto» | 5 | 2 (enemies, monsters) |
| **Princípio 20 «o artista executa»** quando o assistente desenha (MCP do Aseprite) | 9 | 1 (monsters, nas Instruções e 2× no CEREBRO) |
| **`CLAUDE.md` com «ex.: `meta/CONTEXT.md`»**, que o nicho não tem (a âncora é o `ESTILO.md`) | 7 | 3 (arquiteto, enemies, monsters) |
| **Sistema operacional perdido** entre um projeto e outro: sem «Ambiente» no CEREBRO e sem a linha nas Instruções | 4 | 6 sem a seção no CEREBRO (arquiteto, character, enemies, monsters, personal, top-down) |
| **Contorno «seletivo» e «sem» juntos** (chips, quando o kit proíbe misturar) | 4 | os dez trazem os dois |
| **`TILESET.md`** em projeto que não faz cenário; **SPRITES** que supõe personagem | 2 | — |
| **`meta/TECNICAS.md`** (caderno de técnica herdada) criado por desvio | 5 | — |
| **`meta/specs/`** (o contrato do formato, entre a análise e a WO) criado por desvio | 7 | — |
| **README do zip** (data e «zip») num repo do canal pasta | 3 | 2 (character, personal) |
| O **prompt de fecho** manda «delta em documento grande» por WO e diz que o Code escreve STATUS — a forma «edições», contra o método C | 1 | — |
| A pasta-pai pedida no ritual sem acesso concedido na abertura | 1 | — |

**A raiz comum dos três primeiros:** o formulário guarda os campos de projeto (fase, resolução) entre um projeto e outro, como guarda os do dono (sistema operacional) — e o sistema operacional é justamente o que se perde. **O marcador da cópia** (nota `261129-1431`): o `promptCopyText` da wo0190 tira só o marcador do fim («---» e «[SUA SOLICITAÇÃO]»); o «SOBRE O PROJETO: [Escreva tudo…]» do prompt C fica no meio do corpo e vai na cópia — o aviso da tela promete o contrário.

**A família, como ela se organizou sozinha** `[medido nas cartas entre eles, 29 e 30/11]`: pares por vista (character × personal, monsters × enemies, arquiteto × engenheiro), estúdios que consomem (top-down para o Farmeryan, plataforma para o Hey Mother, e o Cinzeiro a caminho), e vizinhos neutros (duble, interface, mestre, projetista, artista). A circular 01 do `pixel-character` propôs um **padrão comum** (repositório, `estudos/` com rodadas, nomes, entrega com GIF + folha + comparativo, cartas por par, ferramenta copiada com a origem) e os irmãos o adotaram (DEC-015 do top-down, DEC-017 do monsters). **Todos os dez copiam o mesmo motor** (peça sem cor → rampa OKLCH → contorno na união) do `pixel-projetista`, cada um com o seu ajuste.

## Opções consideradas

- **A — Deixar como está:** cada projeto corrige à mão e registra. Custo medido: oito DECs iguais em dois dias, e um projeto (o monsters) ainda com quatro defeitos.
- **B — Corrigir o nicho no kit (WO v1.171.0):** (1) a fase ganha «Arranque / pesquisa» como primeira opção e o formulário separa **campos do dono** (sistema operacional, ferramenta), que persistem, de **campos do projeto** (nome, fase, resolução, contexto), que nascem vazios ou no padrão a cada projeto novo; (2) «Cenário/livre» vira «Variável (por família/porte)» e não entra na linha de contexto; (3) um campo **«quem desenha: o assistente / o artista / os dois»** gera a versão do princípio 20 e da convenção; (4) o `CLAUDE.md` lê o arquivo-âncora do nicho (o primeiro dos essenciais), não `CONTEXT.md` por exemplo; (5) **contorno vira escolha única** (seletivo, preto, colorido, sem); (6) `TILESET.md` só quando o projeto faz cenário (pergunta no formulário), e o SPRITES fala em «asset/família», não só personagem; (7) `meta/TECNICAS.md` como **opcional do nicho** e `meta/specs/` como pasta preguiçosa do nicho (nasce no primeiro uso, como `analises/`); (8) o README do canal pasta sem «zip» nem data; (9) o prompt de fecho lê o método do CEREBRO; (10) o ritual diz «se a pasta-pai não estiver concedida, peça»; (11) **o marcador do meio do corpo sai da cópia** junto com o rótulo dele quando o campo está vazio. Corta minor. Os dez recebem pelo pacote com o `_DELTA.md`, que reconhece o que já ajustaram.
- **C — B mais um nicho novo «estúdio de assets procedurais»:** a família inteira é «peça sem cor + motor + receita», que o nicho Pixel Art não descreve. Ainda é cedo: a forma está estabilizando nos irmãos, e eles mesmos documentam o método. Fica como ideia (`i-N121`).

## Recomendação

**B, numa WO de código só** (v1.171.0), com um check que gera um projeto novo do nicho com o formulário carregado de outro projeto e confere os onze itens. **C** fica no IDEAS até três projetos da família publicarem pacote de jogo. **Para a família, agora:** a carta 01 do KCM a cada um dos dez com o que ainda está fora do lugar (as Instruções, o CEREBRO, o `CLAUDE.md`, o README), para cada um corrigir por troca exata — não pelo pacote, que só sai depois da WO.

## Riscos

- **Separar campos do dono e do projeto muda o comportamento da tela** para todo nicho, não só o Pixel Art: o `C28` e os checks de tela pegam o tamanho, mas não a expectativa do dono — vale um roteiro de tela curto.
- **O motor copiado dezesseis vezes deriva** (o monsters já reescreveu a quantização do projetista; o enemies anota «o que mudamos na cópia»). A família escolheu copiar com a origem citada em vez de importar (a circular 01), e o contra-argumento é real: acoplar dezesseis repositórios a uma biblioteca é pior que divergir. O kit não decide isso; o que pode fazer é ensinar a anotar a divergência.
- **Muitas frentes ao mesmo tempo:** dezesseis projetos de pixel art com trabalho no mesmo dia. O gargalo é o julgamento do dono, não o assistente — o STATUS de cada um deveria dizer o que espera dele.
- **Dois humanoides top-down** (o manequim do `pixel-top-down` e o corpo modular do `pixel-character`), apontado pela própria circular: decisão do dono, fora do kit.

## Ponto de decisão

1. O dono aprova B (a WO v1.171.0 com os onze itens)?
2. C fica como ideia?
3. Os dois pontos da família que são dele: a divisão do humanoide top-down e a ordem das frentes (quais ficam ativas).
