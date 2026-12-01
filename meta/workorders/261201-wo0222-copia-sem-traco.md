# WO 0222 — a copia dos prompts A, B e F sem o «---» solto; o C145 confere toda copia (D-214, v1.171.1)

> **Por que WO (D-209):** codigo — `src/` e `validate.js` mudam, e o hook roda build + harness, que leva minutos e cuja falha pede conserto.
> **Forma:** conferencia (metodo C, D-170, D-174, D-209) · **Tipo:** codigo (corta a v1.171.1, patch: so a tela).
> **Config sugerida:** modelo padrao, esforco baixo.
> **Pre-requisito:** HEAD = `84fe420`, `main` = `origin/main`; harness em 19/19 · 146/146 · 0 erros, v1.171.0.
> **Ancoras lidas em:** HEAD `84fe420` («feat(kit): o nicho Pixel Art pela familia - …; C145 (wo0221, D-213, v1.171.0)»), lido com `GIT_OPTIONAL_LOCKS=0 git log -3 --oneline` em 2026-12-01; `git status --short` de partida: `?? .claude/launch.json` (so ele). Relatorio `261201-0622` (apply wo0221) lido inteiro e movido.
> **Verificado pelo chat:** replica do HEAD `84fe420` com os seis arquivos por cima: `node build.js` → `index.html` **1.100.557 bytes**, `sha1sum` sem CR `8b84d02d5393aa86185f3d6a8b9717b6392a42e1`; `node validate.js index.html` = **19/19 · 146/146 · 0 erros**. Prova negativa: o `validate.js` novo contra o `index.html` do HEAD → vermelhos so o `C145` (as copias com «---») e o `C54` (a versao).
> **Proximo comando:** nenhum.

> Metodo C (D-170, D-174): o chat JA GRAVOU tudo na arvore. Voce CONFERE e PUBLICA: nao reescreva e nao escreva em doc nenhum. Falhou ou recusou, PARE, grave o relatorio (ele abre com `NADA FOI APLICADO` ou `APLICADO ATE`) e relate. **A pasta `notas-arquivadas\- Histórico - KCM (CDC)\` nao e tocada por nenhum comando desta WO.** Grave arquivo na pasta-pai so o relatorio.

## Por que

O item 5.1 do seu relatorio da wo0221: com o campo vazio, a regex do marcador do meio rodava antes da do fim e deixava o «---» no fim de 57 das 203 copias. A correcao e a que voce sugeriu (o do fim primeiro), e o `C145` passa a medir todas as copias. Decisao em `D-214`.

## Inventario

| Arquivo | O que muda | + / − | EOL | sha1sum |
|---|---|---|---|---|
| `src/index.template.html` | `promptCopyText`: o marcador do fim antes do do meio; `KIT_VERSION` 1.171.1 | 4 / 3 | crlf | `a66ac362ecae5268ea92db2e401132a7557332c5` |
| `validate.js` | o `C145` confere a copia de todo prompt com campo nos 19 nichos e o «Os dois» | 15 / 1 | crlf | `fb11d82f474717b0308b5452a3e257fa2492ab83` |
| `meta/CHANGELOG.md` | v1.171.1 | 6 / 1 | lf | `9d12dbf9e2169cc1ff7ea240cd672afd1b3df4fe` |
| `meta/STATUS.md` | a versao; o alarme (78 WOs); o hash `84fe420` e o bullet desta WO | 5 / 3 | lf | `c0efadfe53262a7794a001f79685785b7ba2f92a` |
| `meta/DECISIONS.md` | `D-214` | 10 / 0 | crlf | `f53b398435fa3fb208b03d4909f13e5212a38857` |
| `logs/2026-12-01.md` | novo (10 linhas, `wc -l`) | 10 / 0 | lf | `6db5d188f18481ae792bff7dc50b027b03034eb0` |

O `+ / −` foi medido na VM do chat, sem `core.autocrlf`; no seu git, compare pelo `git diff --numstat`. Gerado por voce: `index.html` (1.100.557 bytes, `sha1sum` sem CR `8b84d02d5393aa86185f3d6a8b9717b6392a42e1`). Nao rastreados que ficam fora: `.claude/launch.json`.

## Passos

1. `date +%s`. `git pull --ff-only`; HEAD = `84fe420`. Diferente: PARE.
2. `git status --short -uall` = os cinco ` M` do inventario, `?? .claude/launch.json`, `?? logs/2026-12-01.md` e `?? meta/workorders/261201-wo0222-copia-sem-traco.md`. Faltou ou sobrou: PARE.
3. `sha1sum` dos seis = os do inventario; `git diff --numstat` dos cinco rastreados = a coluna + / − (40 acrescentadas, 8 removidas); `wc -l` do log = 10. Diferente: PARE.
4. Leia o diff inteiro (`git diff --word-diff -U0`) e o log novo.
5. `node build.js`: `index.html` com 1.100.557 bytes e `tr -d '\r' < index.html | sha1sum` = `8b84d02d5393aa86185f3d6a8b9717b6392a42e1`. `node validate.js index.html` = 19/19 · 146/146 · 0 erros. Repita a sua sondagem do item 5.1: 0 de 203 copias terminam em «---». Diferente: PARE.
6. `git add` dos caminhos do inventario, do `index.html` e desta WO, copiados do `git status --short -uall`; `git diff --cached --stat` com os oito caminhos conferidos um a um ANTES do commit; commit (o hook tem de passar); push; `git status -sb` com `main` = `origin/main` e so o `launch.json` sobrando; `date +%s`.

## Commit

```
git add src/index.template.html validate.js index.html meta/CHANGELOG.md meta/STATUS.md meta/DECISIONS.md logs/2026-12-01.md meta/workorders/261201-wo0222-copia-sem-traco.md
git commit -m "fix(kit): a copia dos prompts A, B e F sem o --- solto; o C145 confere toda copia (wo0222, D-214, v1.171.1)"
git push
```

## Relatorio

O corpo minimo da forma «edicoes» e os tres acrescimos da forma «conferencia». Traga a contagem da sondagem do passo 5 crua. **O titulo do commit vai exatamente como esta acima**; se sair diferente, diga. Nao edite doc nenhum. Grave em `../AAMMDD-HHMM-code-kcm-apply-wo0222.txt` (`date +%y%m%d-%H%M`, rodado na hora).
