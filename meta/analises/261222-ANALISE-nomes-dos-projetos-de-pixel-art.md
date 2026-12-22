# ANÁLISE — nomes que digam o que cada projeto de pixel art faz

> **Status:** Implementada (22/12, opção C)
> **Data:** 261222 · **Base:** v1.174.0 (`080c1ba`)
> **Vira:** — · **Decisão:** `D-220`

## Problema
Os nomes de profissão (mestre, duble, projetista, engenheiro) não dizem o que o projeto faz nem a vista em que trabalha. O dono quer nomes que identifiquem o trabalho `[relatado pelo dono, 22/12]`.

## Restrições / o que foi medido
Lidos em 22/12: Instruções, README e STATUS dos 16; no desenhista, também os perfis do ESTILO.
- **Três pares são o mesmo trabalho em vistas diferentes,** e o nome não mostra: arquiteto × engenheiro, character × personal, monsters × enemies.
- **O nome antigo aparece ~1.240 vezes** nos 15 projetos (documentos de `meta/`, README, código e JSON), muitas como citação de origem (`[herdado: pixel-projetista]`).
- **O estado agora é o melhor para mudar:** tudo commitado, conversas em pausa, e as cartas da pasta sem prefixo ainda não aplicadas por nenhum projeto (HEAD igual nos 15).
- **O GitHub** aceita renomear o repositório e redireciona o endereço antigo; o `origin` local se acerta com uma linha por projeto.

## Proposta de nomes
| Hoje | Proposto | O que faz |
|---|---|---|
| arquiteto | `cenario-topo` | cenário modular visto de cima |
| engenheiro | `cenario-lateral` | cenário modular de plataforma |
| character | `personagem-topo` | humanoides modulares vistos de cima |
| personal | `personagem-lateral` | humanoides modulares de plataforma |
| monsters | `criaturas-topo` | criaturas não humanoides vistas de cima |
| enemies | `criaturas-lateral` | criaturas não humanoides de plataforma |
| desenhista | `heroi-lateral` | um herói de plataforma desenhado à mão, com todas as ações |
| projetista | `itens` | itens modulares: armas, armaduras, joias, poções |
| duble | `efeitos` | golpes, magias, explosões |
| mestre | `habilidades` | ícones de skill, buffs, raridade |
| mecanico | `maquinas` | veículos, naves, robôs, mechas |
| artista | `pacotes-itch` | pacotes de ícones e props à venda no itch |
| interface | fica | painéis, HUD, inventário |
| plataforma | fica | ateliê dos jogos de rolagem lateral (Hey Mother) |
| top-down | fica | ateliê dos jogos vistos de cima (Farmeryan) |
| metroidvania | fica | ateliê do Cinzeiro |

`topo` e `lateral` são as palavras das vistas; os pares ficam juntos na ordem alfabética. Os três ateliês de jogo mantêm o nome do gênero.

## Opções consideradas
- **A — Cada projeto se renomeia.** Doze conversas renomeando pastas que outras leem, cada uma sem ver as irmãs. Descartada.
- **B — O KCM renomeia tudo, inclusive dentro dos documentos.** Reescreve cerca de 1.240 menções em documentos que têm dono, e quebra as citações de origem. Descartada.
- **C — O KCM decide os nomes com o dono e renomeia as pastas; cada projeto conserta os seus caminhos** pela carta, com uma tabela de nomes antigos e novos. O nome antigo nas citações vale como apelido.

## Recomendação
**C**, já, antes de o dono vincular as pastas. As cartas de hoje são trocadas por uma só, com os dois passos juntos.

## Riscos
- **O argumento contra:** os nomes atuais já têm meses de uso nas cartas, e por um tempo a conversa vai ler «projetista» e procurar `itens`. A tabela em cada carta resolve, mas custa atenção.
- **O desenhista já mudou de foco uma vez** (cenário, chefe e interface da «Descida dos cristais», em pausa). Se a Descida voltar, `heroi-lateral` fica estreito.
- **O GitHub e o Projeto no Claude** só o dono renomeia. Enquanto não o fizer, a pasta e o repositório terão nomes diferentes.

## Ponto de decisão
Aprovar a tabela, ou trocar nomes nela; e dizer se o repositório do GitHub acompanha (`pixel-cenario-topo` etc.), o que a análise recomenda.
