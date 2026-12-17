# WO 0224 — a recusa em `.claude/` como o padrao do kit, o painel pela ferramenta do Projeto e a ancora da insercao pura no _DELTA.md; C147 (D-216, v1.173.0)

> **Por que WO (D-209):** codigo — `src/`, `validate.js` e `tools/pacote-delta.js` mudam, e o hook roda build + harness, cuja falha pede conserto.
> **Forma:** conferencia (metodo C, D-170, D-174, D-209) · **Tipo:** codigo (corta a v1.173.0, minor: o kit gera diferente).
> **Config sugerida:** modelo padrao, esforco baixo.
> **Pre-requisito:** HEAD = `490d89e`, `main` = `origin/main`; harness em 19/19 · 147/147 · 0 erros, v1.172.0.
> **Ancoras lidas em:** HEAD `490d89e` («docs(meta): os avisos de lido da leva v1.172.0, a carta 12 do Mapoteca e o perfil do hardware-souza (i-N123, i-N124)»), lido com `GIT_OPTIONAL_LOCKS=0 git log -3 --oneline` em 2026-12-17; estado de partida: `?? .claude/launch.json` (so ele).
> **Verificado pelo chat:** replica do HEAD `490d89e` com os arquivos do inventario por cima: `node build.js` → `index.html` com **1.099.407 bytes sem CR** (no Windows, com CRLF, o numero e maior: confira pelo `sha1sum` sem CR), `tr -d '\r' < index.html | sha1sum` = `d9c631e6155167411d33f98a68ab3bd424286d39`; `node validate.js index.html` = **19/19 · 148/148 · 0 erros**. Prova negativa: com o `tools/pacote-delta.js` do HEAD, o `C147` fica vermelho («o trecho so de insercao nao diz a ancora: @@ -3 +3 @@»). Um `_DELTA.md` real (dev, v1.170.0 → v1.173.0, `--code`) traz a ancora nos dois trechos de insercao pura.
> **Proximo comando:** nenhum.

> Metodo C (D-170, D-174): o chat JA GRAVOU tudo na arvore. Voce CONFERE e PUBLICA: nao reescreva e nao escreva em doc nenhum. Falhou ou recusou, PARE, grave o relatorio (ele abre com `NADA FOI APLICADO` ou `APLICADO ATE`) e relate. **A pasta `notas-arquivadas\- Histórico - KCM (CDC)\` nao e tocada por nenhum comando desta WO.** Grave arquivo na pasta-pai so o relatorio.

## Por que

O dono pediu em 17/12: «escreva a WO de kit com a i-N123 e a i-N124». A `i-N124` vem da carta 12 do Mapoteca: a ponte do chat e o Claude Code recusam gravar em `.claude/` de proposito, e o kit passa a tratar a recusa como o padrao. A `i-N123` vem dos avisos de lido da leva v1.172.0 (SNeL, pixel-character, CDC). Decisao em `D-216`.

## Inventario

| Arquivo | O que muda | + / − | EOL | sha1sum |
|---|---|---|---|---|
| `src/index.template.html` | a linha do `.claude/` na higiene; a saida do prompt do update para a recusa; o painel pela ferramenta do Projeto no GUIA e no prompt; `KIT_VERSION` 1.173.0 | 5 / 5 | crlf | `46b72337d630de3d93dbe13499307813a70bec35` |
| `validate.js` | `C147` novo; o `C140` e o `C146` com a frase nova | 39 / 2 | crlf | `1d57849567ce4cf98e29fac1bc21acc0ececd8e7` |
| `tools/pacote-delta.js` | a ancora no cabecalho do trecho so de insercao; dois avisos no `_DELTA.md` | 12 / 3 | lf | `c20d19726ee02277d6805420786452ae5e0216c1` |
| `tools/perfis/hardware-souza.json` | a nota com o remote | 1 / 1 | lf | `d1508869081ff0f49d86cbbe6cf9ba658cb83e93` |
| `meta/CHANGELOG.md` | v1.173.0 | 7 / 0 | lf | `8997100ac31669d2400aeb976ca92a36c6a1636c` |
| `meta/STATUS.md` | a versao e o C147; o bullet desta WO | 3 / 1 | lf | `c3482b9dc9ff60fb592640bc1b83c6a22ecaf4aa` |
| `meta/DECISIONS.md` | `D-216` | 10 / 0 | crlf | `8ffd6eace02ff5e2155183d9a63f79a3a2cf505a` |
| `meta/IDEAS.md` | `i-N123` e `i-N124` resolvidas | 2 / 2 | lf | `e1f797e38ee37b7e3c12e7c38e24f2150d905d18` |
| `logs/2026-12-17.md` | a secao desta WO | 11 / 0 | lf | `21fecfdfab83926e3f6425b9c797e2aef0f8a146` |

O `+ / −` foi medido na VM do chat com `git -c core.autocrlf=true diff --numstat` (e sem ele: os mesmos numeros). Gerado por voce: `index.html` (`sha1sum` sem CR `d9c631e6155167411d33f98a68ab3bd424286d39`). Nao rastreados que ficam fora: `.claude/launch.json`.

## Passos

1. `date +%s`. `git pull --ff-only`; HEAD = `490d89e`. Diferente: PARE.
2. `git status --short -uall` = os nove ` M` do inventario, `?? .claude/launch.json` e `?? meta/workorders/261217-wo0224-claude-painel-e-delta.md`. Faltou ou sobrou: PARE.
3. `sha1sum` dos nove arquivos = os do inventario; `git diff --numstat` = a coluna + / − (90 acrescentadas, 14 removidas). Diferente: PARE.
4. Leia o diff inteiro (`git diff --word-diff -U0`).
5. `node build.js`; `tr -d '\r' < index.html | sha1sum` = `d9c631e6155167411d33f98a68ab3bd424286d39`. `node validate.js index.html` = 19/19 · 148/148 · 0 erros. `node tools/leva.js` (so lista, nao grava) termina em «a gerar 30 · em dia 0 · pulados 1 · v1.173.0». Diferente: PARE.
6. `git add` dos nove caminhos do inventario, do `index.html` e desta WO, copiados do `git status --short -uall`; `git diff --cached --stat` com os 11 caminhos conferidos ANTES do commit; commit (o hook tem de passar); push; `git status -sb` com `main` = `origin/main` e so o `launch.json` sobrando; `date +%s`.

## Commit

```
git add src/index.template.html validate.js index.html tools/pacote-delta.js tools/perfis/hardware-souza.json meta/CHANGELOG.md meta/STATUS.md meta/DECISIONS.md meta/IDEAS.md logs/2026-12-17.md meta/workorders/261217-wo0224-claude-painel-e-delta.md
git commit -m "feat(kit): a recusa em .claude/ como o padrao, o painel pela ferramenta do Projeto e a ancora da insercao pura no _DELTA; C147 (wo0224, D-216, v1.173.0)"
git push
```

## Relatorio

O corpo minimo da forma «edicoes» e os tres acrescimos da forma «conferencia». Traga a ultima linha do `node tools/leva.js` crua. **O titulo do commit vai exatamente como esta acima**; se sair diferente, diga. Nao edite doc nenhum. Grave em `../AAMMDD-HHMM-code-kcm-apply-wo0224.txt` (`date +%y%m%d-%H%M`, rodado na hora).
