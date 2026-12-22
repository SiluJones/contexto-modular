# ANÁLISE — tirar o `pixel-` das pastas da família Pixel Art

> **Status:** Implementada (22/12, opção B)
> **Data:** 261222 · **Base:** v1.174.0 (`0668e48`)
> **Vira:** — · **Decisão:** `D-219`

## Problema
O dono quer o `pixel-` só no repositório do GitHub, não no nome da pasta `[relatado pelo dono, 22/12]`. O `metroidvania` já nasce assim (DEC-125 do Cinzeiro). Faltam 15 projetos em `C:\Users\alexk\Artista\- Pixel Artista\`.

## Restrições / o que foi medido
Leitura do HEAD dos 15 em 22/12, só leitura:
- **São dois níveis por projeto:** a pasta-pai e o repositório dentro dela têm o mesmo nome (`pixel-duble\pixel-duble`). São 30 pastas.
- **O GitHub não muda:** o `origin` dos 15 é uma URL `qiminohte/pixel-<nome>` e não depende da pasta local.
- **Código que quebra: 29 arquivos em 5 projetos.** desenhista 12 (o caminho absoluto `WIN_RAIZ`); personal 14 (o padrão de `--projetista`); character 1 (lê do top-down); duble 1 (`motor/formato.py`, lê do mestre); enemies 1 (lê do monsters). O «pixel-mestre» em 3 arquivos do mestre é o nome do app no JSON, não um caminho: pode ficar.
- **Documentos vivos com o caminho antigo:** o CEREBRO de 11 dos 15 (pasta-pai e projetos irmãos), o STATUS do arquiteto, o `CLAUDE.md` do personal, o IDEAS do Estúdio e, no KCM, 15 perfis e o MAPA. A busca cobriu CEREBRO, STATUS, `CLAUDE.md`, Instruções e código; os outros documentos não foram contados.
- **Trabalho em aberto: 8 dos 15 têm mudança sem commit** (arquiteto, artista, character, desenhista, duble, interface, mestre, top-down). Nenhum tem commit por empurrar.
- **Não medido:** o que o dono precisa refazer fora do disco. As pastas vinculadas nas conversas e nos Projetos, o histórico do Claude Code (guardado pelo caminho da pasta) e o CDC, se ele apontar para essas pastas.

## Opções consideradas
- **A — Só os novos sem prefixo.** Custo zero; convivem dois padrões para sempre. Contraria o pedido.
- **B — Os 15 de uma vez, os dois níveis,** numa janela com tudo commitado e as conversas paradas. Uma religação só por projeto, e as referências entre irmãos se consertam uma vez.
- **C — Aos poucos, um projeto por vez.** Cada passo é pequeno, mas o personal, o duble, o enemies e o character leem dos irmãos e quebram a cada irmão renomeado; os documentos ficam meses com os dois nomes.
- **D — Só a pasta de fora** (`duble\pixel-duble`). Quebra o mesmo tanto e deixa o prefixo dentro.

## Recomendação
**B**, em quatro passos:
1. Cada conversa fecha o que está aberto e entrega o commit.
2. O dono roda um script que confere tudo antes (origem existe, destino livre, árvore limpa) e só depois renomeia os dois níveis. O KCM o escreve depois da decisão.
3. O dono vincula de novo a pasta em cada Projeto. O KCM atualiza os perfis e o MAPA.
4. Cada projeto conserta o que é dele no primeiro turno, com uma carta curta do KCM que lista os arquivos. Primeiro o desenhista e o personal. Cartas, logs e decisões antigas não se reescrevem: o nome velho é história.

## Riscos
- **Pasta em uso:** o Windows recusa renomear com o Aseprite, o editor ou o Claude aberto nela. O script tem de parar no primeiro erro e dizer onde parou.
- **O argumento contra:** a mudança não melhora a arte e custa uma religação por projeto. Com a página do Hey Mother marcada para 15/03, o plataforma é o pior lugar para um tropeço: a janela tem de ser num dia sem entrega dele.
- **Nomes genéricos:** `interface` e `artista` dizem pouco fora da pasta `- Pixel Artista`. O nome do Projeto no Claude pode continuar com o prefixo.

## Ponto de decisão
Fazer a opção B, e em que dia. O padrão proposto: os dois níveis, com o GitHub e o nome dos Projetos no Claude como estão.
