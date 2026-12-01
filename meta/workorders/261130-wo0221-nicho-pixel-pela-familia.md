# WO 0221 — o nicho Pixel Art pela familia: a fase de arranque, quem desenha, o contorno unico, o cenario opcional, o marcador fora da copia; C145 (D-213, v1.171.0)

> **Por que WO (D-209):** codigo — `src/` e `validate.js` mudam, e o hook roda build + harness, que leva minutos e cuja falha pede conserto.
> **Forma:** conferencia (metodo C, D-170, D-174, D-209) · **Tipo:** codigo (corta a v1.171.0).
> **Config sugerida:** modelo padrao, esforco medio.
> **Pre-requisito:** HEAD = `91c6493`, `main` = `origin/main`; harness em 19/19 · 145/145 · 0 erros, v1.170.0.
> **Ancoras lidas em:** HEAD `91c6493` («docs(meta): a familia Pixel Art conferida, a analise do nicho e o pixel-mecanico gerado (i-N121)»), lido com `GIT_OPTIONAL_LOCKS=0 git log -3 --oneline` em 2026-11-30; `git status --short` de partida: `?? .claude/launch.json` (so ele).
> **Verificado pelo chat:** replica do HEAD `91c6493` com os nove arquivos por cima: `node build.js` → `index.html` **1.100.422 bytes**, `sha1sum` sem CR `e84312babe77d249b6f333f96f9bfcacb12fe880`; `node validate.js index.html` = **19/19 · 146/146 · 0 erros**. Prova negativa: o `validate.js` novo contra o `index.html` do HEAD → vermelhos so o `C145` e o `C54` (a versao).
> **Proximo comando:** nenhum.

> Metodo C (D-170, D-174): o chat JA GRAVOU tudo na arvore. Voce CONFERE e PUBLICA: nao reescreva e nao escreva em doc nenhum. Falhou ou recusou, PARE, grave o relatorio (ele abre com `NADA FOI APLICADO` ou `APLICADO ATE`) e relate. **A pasta `notas-arquivadas\- Histórico - KCM (CDC)\` nao e tocada por nenhum comando desta WO.** Grave arquivo na pasta-pai so o relatorio.

## Por que

A analise `meta/analises/261130-ANALISE-o-nicho-pixel-pela-familia.md`, aprovada pelo dono em 30/11 (as onze correções): o pacote do nicho Pixel Art gerou os mesmos defeitos em dez projetos novos (a fase herdada da sessao anterior, «Cenario/livre», o principio 20 contra o assistente que desenha, o `CLAUDE.md` com `CONTEXT.md`, o sistema operacional perdido, o contorno duplo, o `TILESET.md` sem cenario, o `TECNICAS.md` e as specs por desvio, o README do zip, o fecho na forma «edicoes», a pasta-pai sem pedido de acesso), e a nota `261129-1431` do dono (o marcador do meio do prompt que vai na copia). Decisao em `D-213`.

## Inventario

| Arquivo | O que muda | + / − | EOL | sha1sum |
|---|---|---|---|---|
| `src/index.template.html` | `ajustarPeloConstrutor`, `docAncora`, `faseDoProjetoNovo`; o SO do dono; o nome novo repoe a fase; o `CLAUDE.md` pela ancora; o README; o ritual; o fecho e a nota do CEREBRO no metodo C; o marcador do meio; `KIT_VERSION` 1.171.0 | 61 / 12 | crlf | `ea34d7dc8ed3ceabf1389482391e795ca54629f2` |
| `src/niches/pixel.js` | a fase, a resolucao, o contorno, quem desenha, faz cenario, os `ajustesBuilder`, o `TECNICAS.md`, o SPRITES, as pastas | 42 / 4 | lf | `d0c615b275f1b5bb0af98e4d12933d07b55a428b` |
| `validate.js` | `C145`; dois nomes guardados no shim | 48 / 1 | crlf | `49ca799a79ba79092a7fafff351711313a5e36b7` |
| `meta/CHANGELOG.md` | v1.171.0 | 9 / 1 | lf | `6974078d48d7acbe2f13f9350aa23869a4eb75ce` |
| `meta/STATUS.md` | a versao e o `C145`; o alarme (11 blocos, a contagem corrigida); o hash `91c6493`; o bullet desta WO | 5 / 3 | lf | `4c9acedc84f3658203df7744da2af47507514164` |
| `meta/DECISIONS.md` | `D-213` | 12 / 0 | crlf | `29ee96bd3aeb832519777ce95e17fa5a4663ce67` |
| `meta/IDEAS.md` | `i-N121` resolvida | 1 / 1 | lf | `63287a668445fe2d24699f28b9e44cab8ba526e6` |
| `meta/analises/261130-ANALISE-o-nicho-pixel-pela-familia.md` | Status «Decidida» e a `D-213` | 2 / 2 | lf | `df3d4a8e5f04b9791a710067402e6e7d862aa8b3` |
| `logs/2026-11-30.md` | uma linha na secao da KCM 34 | 1 / 0 | lf | `9d85f649126feea21a01a16c4927e812010bc2cf` |

O `+ / −` foi medido na VM do chat, sem `core.autocrlf`; no seu git, compare pelo `git diff --numstat` (diferenca so de fim de linha nao e mudanca: confira pelo `sha1sum`). Gerado por voce: `index.html` (1.100.422 bytes, `sha1sum` sem CR `e84312babe77d249b6f333f96f9bfcacb12fe880`). Nao rastreados que ficam fora: `.claude/launch.json`.

## Passos

1. `date +%s`. `git pull --ff-only`; HEAD = `91c6493`. Diferente: PARE.
2. `git status --short -uall` = exatamente os nove ` M` do inventario, `?? .claude/launch.json` e `?? meta/workorders/261130-wo0221-nicho-pixel-pela-familia.md`. Faltou ou sobrou: PARE.
3. `sha1sum` dos nove = os do inventario; `git diff --numstat` dos nove = a coluna + / − (181 acrescentadas, 24 removidas). Diferente: PARE (fim de linha por `git ls-files --eol`).
4. Leia o diff inteiro, sem cortar linha (`git diff --word-diff -U0`).
5. `node build.js`: `index.html` com 1.100.422 bytes e `tr -d '\r' < index.html | sha1sum` = `e84312babe77d249b6f333f96f9bfcacb12fe880`. `node validate.js index.html` = 19/19 · 146/146 · 0 erros. Diferente: PARE.
6. `git add` dos caminhos do inventario, do `index.html` e desta WO, copiados do `git status --short -uall`; `git diff --cached --stat` com os onze caminhos, conferidos um a um contra o inventario ANTES do commit; commit (o hook roda build + harness: tem de passar); push; `git status -sb` com `main` = `origin/main` e so o `launch.json` sobrando; `date +%s`.

## Commit

```
git add src/index.template.html src/niches/pixel.js validate.js index.html meta/CHANGELOG.md meta/STATUS.md meta/DECISIONS.md meta/IDEAS.md meta/analises/261130-ANALISE-o-nicho-pixel-pela-familia.md logs/2026-11-30.md meta/workorders/261130-wo0221-nicho-pixel-pela-familia.md
git commit -m "feat(kit): o nicho Pixel Art pela familia - fase de arranque, quem desenha, contorno unico, cenario opcional, marcador fora da copia; C145 (wo0221, D-213, v1.171.0)"
git push
```

## Relatorio

O corpo minimo da forma «edicoes» e os tres acrescimos da forma «conferencia» (o que voce viu no diff que esta WO nao diz; o fim de linha de cada arquivo; o custo: chamadas de shell e os dois `date +%s`). Diga se o `numstat` do seu git bateu com a coluna. Diga se o hook imprimiu saida. **O titulo do commit vai exatamente como esta acima**; se sair diferente, diga. Se o commit sair com linha acrescentada por voce, diga. Nao edite doc nenhum. Grave em `../AAMMDD-HHMM-code-kcm-apply-wo0221.txt` (`date +%y%m%d-%H%M`, rodado na hora).
