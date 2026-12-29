# CEREBRO.md — como se trabalha no KCM

> Só o que não dá para descobrir olhando o repositório. O porquê de cada regra está em `meta/DECISIONS.md`; o como, em detalhe, no `meta/CEREBRO-DETALHE.md`, que só se abre quando a tarefa pede.
> **Curto de propósito (`D-221`):** teto de 8 mil caracteres, e o harness confere. Entra aqui só o fato da casa cuja falta faria errar; o resto vai para o detalhe.

## O projeto
O KCM é um `index.html` único (vanilla JS, sem dependência fora o JSZip) que gera kits de contexto para 20 nichos: 19 nichos de conteúdo e 1 construtor (`custom`). O `index.html` é **gerado**: edite `src/` e rode `node build.js`. O KCM usa em si mesmo o método que ele gera.

## Ao abrir a conversa
1. Os últimos itens do `meta/STATUS.md`, no **fim** do arquivo.
2. O topo do `meta/CHANGELOG.md`.
3. `meta/DECISIONS.md` e `meta/IDEAS.md` são grandes: busque neles, não leia inteiros.

Em todo turno, antes de responder: `git log -3 --oneline`, `git status --short` e a listagem da pasta-pai. Nota ou relatório novo se lê inteiro, no turno em que chega. O STATUS é pista: confira no git e no arquivo antes de chamar algo de pendente.

## Canal do chat — quem escreve cada documento
- **O chat** escreve tudo o que entra no commit (`src/`, `meta/`, log do dia, WO), por troca exata, no fim de linha que o arquivo já tem. Não commita: git pelo chat é só leitura, com `GIT_OPTIONAL_LOCKS=0`.
- **O dono** publica mudança só de documento, colando o bloco de git do chat.

## Método C — quando há WO
- **O Claude Code** entra por WO (ordem de trabalho, `meta/workorders/AAMMDD-woNNNN-desc.md`) quando há pelo menos um motivo: mudança em `src/`, `validate.js` ou `build.js`; git arriscado; lote grande; ou `.claude/`, quando a ponte do chat recusa gravar lá. O motivo vai na 1ª linha da WO. Ela lista cada arquivo com o `sha1sum`; o Code confere, valida, publica e relata, sem reescrever. Entregue junto a linha `/apply-wo <arquivo>`, num bloco só dela.
- Um erro que chegue ao commit, ou duas WOs seguidas paradas por conteúdo, suspende esse método até o dono decidir.

## Validar e versionar
- Nada de `src/` ou `index.html` sai sem `node build.js` e `node validate.js index.html` em **20/20 nichos, 0 erros**. O chat roda isso numa réplica fora da pasta, nunca no repo vivo. Check novo prova que falha sem a mudança.
- **Versão:** muda o que o kit **gera** → minor, mesmo que seja uma frase. Muda só a tela, com o gerado idêntico → patch. Muda só a casa (`meta/`, skills, harness) → não corta. `KIT_VERSION`, topo do CHANGELOG e cabeçalho do STATUS andam juntos.

## Bloco de git para o dono
Um bloco só, um comando por linha. **Cada linha leva `git -C "C:/Users/alexk/Arquiteturas/Contexto/contexto-modular"`**: `add` com os caminhos copiados do `git status`, `commit -m` e `push`. Conventional Commits, sem acento, sem `\`, sem comentário dentro. Tem de rodar no CMD e no PowerShell.

## Pasta-pai `Contexto\`
- Guarda notas, relatórios do Code, cartas e o handoff, fora do git. Segredo não mora ali.
- **Arquivar é mover** para a raiz de `notas-arquivadas\`, nunca apagar, e só o que foi lido inteiro. `notas-arquivadas\- Histórico - KCM (CDC)\` é do dono: só leitura.
- **Carta de vizinho lida** ganha, no mesmo turno, um aviso na pasta de quem enviou: `AAMMDD-kcm-leu-<NN>.md`, com a data e o commit do KCM, o que foi extraído e para onde, e se vem resposta.
- Dado da empresa, de cliente ou pessoal não entra no repo, que é público: só o método.

## Quando abrir o detalhe
| A tarefa | Seção do `meta/CEREBRO-DETALHE.md` |
|---|---|
| escrever uma WO, conferir uma de volta, gravar por troca exata | «Método C» e «Ciclo de verificação» |
| conversa sem a pasta vinculada (mount, FlatDrop, download) | «Transferência e fidelidade» e «Fluxo Chat» |
| mandar medir, escrever sonda, explorar | «Medição delegada» e «Sonda e exploração» |
| aprofundar ou criar nicho; mexer no `index.html` | «Como aprofundar um nicho» e «Padrões de código» |
| encolher ou reorganizar documento | «Como manter os documentos» |
| dúvida sobre um campo do fecho | «Bloco de fecho de turno» |
| a definição de um dos 13 princípios | «Princípios de trabalho» |

## Documentos
| Arquivo | Papel |
|---|---|
| `meta/STATUS.md` | estado atual, só o mês corrente; o item novo entra no fim |
| `meta/STATUS-ARQUIVO.md` | o STATUS dos meses passados; só para consulta |
| `meta/DECISIONS.md` | uma decisão `D-NNN` por entrada; só cresce |
| `meta/IDEAS.md` | toda ideia que o dono mencionar; só cresce |
| `meta/CHANGELOG.md` | uma entrada por versão, no topo |
| `logs/AAAA-MM-DD.md` | o que foi feito no dia |
| `meta/analises/` | análise escrita antes de mudança não trivial; a decisão é do dono |

Ao encolher um documento, liste o que saiu e para onde foi. Número publicado diz a origem: medido, estimado, deduzido ou relatado pelo dono.

## Falar com o dono
pt-BR. Código de registro (`D-`, `i-N`, `wo`) vem com o que ele é em poucas palavras. Discorde quando houver motivo. Trabalho que não depende de uma resposta se adianta no mesmo turno.

**Entrega ao dono — chat primeiro, comando por último** (`i-N133`):
- **O que ele vai ver ou ler vai no chat, como arquivo enviado na resposta:** imagem, GIF, HTML, rascunho ou guia em `.md`. Sem comando ao lado, sem colar o texto inteiro. Página da web vai como link.
- **O que você consegue gravar, você grava:** carta vai para a pasta-pai do destino, conferida com `ls`; nunca se pede ao dono para levá-la.
- **Comando pronto só para o que depende da mão dele:** git, colar as Instruções no painel, abrir programa ou pasta. Caminho completo, num bloco só dele, que rode no CMD e no PowerShell. Pasta: `explorer "<caminho>"`. Instruções: `powershell -NoProfile -Command "Get-Content -Raw -Encoding UTF8 -LiteralPath '<caminho>' | Set-Clipboard"`. Programa: `powershell -NoProfile -Command "& '<programa>' <argumentos>"`.
- **Regra nova não troca prática que já é melhor.** Antes de circular uma, leia como os projetos já fazem.

## Fecho do turno
```
**Próximo**
- **Ação:** <o próximo passo concreto; comando num bloco só dele>
- **Peça no próximo turno:** «<frase pronta para copiar, sem lacuna>»
---
**Estado:** Base: <o que foi lido neste turno> · <versão> · <harness> · <commit>
**Arquivar / Manter**      (se há arquivo avulso na pasta-pai; saia de uma listagem)
**Config recomendada**     (Chat e Code)
**Handoff**                (se algum arquivo foi entregue neste turno)
```
