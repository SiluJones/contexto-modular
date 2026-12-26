# ANÁLISE — O estilo dos moradores: o que copiar é a lógica, não o desenho

> **Status:** Decidida (o dono, 26/12, 14h08): nada muda agora; o estilo vira escolha futura
> **Data:** 261226 · **Base:** v1.174.0, `d8fa0f2` · **Origem:** pedido do dono, KCM 39 (`i-N137`)
> **Vira:** carta ao `personagem-topo` e ao `heroi-topo`, ou um projeto novo

## A decisão (26/12)

O dono: não impor nem alterar o que os ateliês já decidiram; seguir com o que há. **No futuro,** poder escolher o estilo do desenho, como uma família dentro do `personagem-topo`, por exemplo. Com isso:
- **Os passos 1 e 3 da recomendação caem:** os seis cabelos seguem no corpo de hoje, e o `heroi-topo` fica com 4 cabeças.
- **O passo 4 é o que fica** (um estilo é um conjunto de dados), com a prova do corpo de 2 cabeças para quando a ideia for aberta. O projeto próprio, `moradores`, continua sendo a saída se o motor não aceitar.
- Cartas: `personagem-topo` 12 e `heroi-topo` 02.

## Problema

O dono mostrou três capturas (Fields of Mistria, Chef RPG, Stardew Valley) e a lista de 25 jogos de 24/12, e perguntou se dá para criar um projeto, ou usar um dos que existem, para desenvolver arte **na linha de raciocínio** deles: tamanho do personagem e de cada parte, cor por personagem, e o que faz ver gênero, idade e raça. Sem copiar personagem.

**O que já existia:** o `top-down` mediu a lista em 24/12 (`meta/analises/261224-ANALISE-escala-e-jogos-de-referencia.md` de lá): câmera, tela e altura. A conclusão dele, «o que os separa de nós não é a resolução», vale aqui também. Ele não estudou como a figura é construída; é o que esta análise acrescenta.

## O que foi medido

Uma captura por jogo, reduzida ao pixel nativo (a do Mistria está a 6×, a do Chef RPG a 3×, a do Stardew a cerca de 21,5×). Medidas com contorno, margem de 1 px. `[medido na imagem, 26/12]` Os números dos nossos vêm dos ESTILO deles.

| | Mistria | Stardew | Chef RPG | `personagem-topo` | `heroi-topo` |
|---|---|---|---|---|---|
| Altura do adulto | 29 | 29 | 50 | 32 | 52 |
| Cabeças | **2,0** | 2,3 a 2,7 | **2,8** | 2,9 | 4 |
| Cabeça com cabelo, largura | 13 a 15 | 14 a 16 | 17 (de lado) | 12 | 14 |
| Cabeça × ombros | cabeça maior | parecidos | cabeça maior | ombro maior | ombro maior |
| Olho | 2×3 e linha de cílio | 3×3 com cílio, 2×2 | 1 a 2 × 3 (de lado) | 1×2 | 2×3 |
| Braço, de frente | abre para fora, com vão escuro | colado | não visto | colado, em coluna | colado, em coluna |
| Contorno | quase preto, por fora **e entre as partes** | cor escura do próprio material | escuro azulado, por fora e entre as partes | seletivo, só por fora | seletivo, só por fora |

**O que isso diz:** nos nossos dois, o ombro é mais largo que a cabeça e o braço desce reto. O corpo lê como bloco, e bloco lê como homem. É a mesma queixa que o `personagem-topo` mediu nos sorteados dele («quase todos leem como homem»).

**Limite:** uma captura por jogo, comprimida. O Chef RPG só foi visto de lado. Serve para comparar, não é ficha técnica.

## A prova

`261226-prova-estilo-de-morador.png` e `.py`, na pasta-pai: moradores originais, 29 px e 2 cabeças, só de frente e parados. Dez moradores, de 21 a 25 cores cada. Quanto cada alavanca muda, em pixels de uma figura de cerca de 360 `[medido]`:

| Alavanca | Muda por dentro e por fora | Só a silhueta |
|---|---|---|
| Cílio ou sobrancelha | 2 | 0 |
| Barba | 42 | 4 |
| Tronco (ombro, cintura, braço aberto) | 46 a 62 | 12 a 18 |
| Cabelo (curto para chanel) | 71 | 26 |
| Roupa (vestido) | 128 | 36 |
| Idade (criança, jovem, adulto, idoso) | 258 a 368 | 66 a 99 |

1. **Gênero** é soma: roupa e cabelo primeiro, tronco depois. O rosto quase não conta neste tamanho.
2. **Idade** é proporção: a cabeça fica igual e o corpo encolhe. O idoso perde altura, ganha volume no ombro e um apoio (xale, bengala); o grisalho confirma.
3. **Origem** não é trocar a cor da pele: isso é recolorir. É a **textura do cabelo**, com forma e brilho próprios (crespo curto, crespo cheio, dreads, liso), mais a rampa da pele. Povo de fantasia muda a silhueta: orelha, chifre, estatura.
4. **Cor por personagem:** uma cor dona, que ocupa a maior área de roupa; uma segunda mais apagada; e um acento pequeno. O cabelo conta como cor de identidade.

**Regra que proponho junto:** nenhum traço de origem amarrado a ofício ou caráter, e o sorteio trata origem e ofício como coisas separadas.

**O que a prova não prova:** de lado, de costas e andando. Com cabeça grande e braço aberto, é ali que a ordem das camadas erra.

## Opções

| | A favor | Contra |
|---|---|---|
| **A. Usar os dois que existem, cada um na família dele** (recomendada) | o `personagem-topo` está na escala do Mistria e do Stardew, e o `heroi-topo` na do Chef RPG; os dois têm guarda-roupa ou motor, e os dois esperam o dono exatamente neste ponto | o `personagem-topo` tem medidas da cabeça escritas no código (medido pelo `heroi-topo`); o corpo novo pode não caber |
| **B. Projeto novo, `moradores`** | nasce certo, sem o peso de 412 quadros por corpo | quarto projeto aberto no mesmo dia e quarto humanoide de cima na família; refaz motor, provador e testes; a VM é uma só |
| **C. Tudo no `heroi-topo`** | motor novo, corpo por tabela de medidas | a DEC-005 de lá fixou uma escala só; 29 e 52 px no mesmo projeto desfazem isso |

## Recomendação

**A, com uma porta para a B.**

1. **`personagem-topo`: antes dos seis cabelos,** uma prova curta: um corpo de 2 cabeças, com três cabelos e o vestido, andando nas três vistas. Cabelo se desenha sobre a cabeça; com só 3 cabelos, 6 chapéus e 1 barba prontos, trocar a cabeça agora custa 10 peças, e depois da leva custaria mais. O que está aprovado continua como está.
2. **Se o motor não aceitar a cabeça sem exceção espalhada, para, e abre-se o `moradores`.** É o ateliê que diz, com o código na mão.
3. **`heroi-topo`: antes de julgar o est-003,** o dono compara 4 cabeças com 2,8. Ele aprovou 4 cabeças às 13h07 de hoje, depois de ver o estudo de 3, 4 e 5. Não é erro: é outra direção, mais adulta. Se o alvo for o Chef RPG, a cabeça cresce e o braço se afasta agora, enquanto há uma roupa só.
4. **Um estilo é um conjunto de dados:** tabela de medidas, rosto, regra de contorno e regra de cor. A biblioteca de gente (cabelo, idade, origem, roupa) tem os mesmos nomes em todos os estilos.

**Melhor argumento contra:** o dono quer uma casa para isso, e dividir em dois espalha o assunto. A resposta é a ordem: a prova do passo 1 vem primeiro e decide se a casa própria é precisa.

## Riscos

- **Parecer cópia.** Resposta: proporção e regra se estudam; personagem, roupa de personagem e paleta de jogo não se reproduzem, e captura não entra em repositório.
- **Dois estilos no mesmo ateliê se misturarem.** Resposta: o corpo novo declara as peças que aceita; a peça antiga não serve nele.
- **Contorno escuro entre as partes contraria o ESTILO do `personagem-topo`.** É a segunda coisa que a prova decide: dá leitura e gasta de 1 a 2 px de cada parte.

## Ponto de decisão

1. A opção A, com a porta para a B?
2. No `heroi-topo`: manter as 4 cabeças ou comparar com 2,8 antes de seguir?
