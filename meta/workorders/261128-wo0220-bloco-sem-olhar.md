# WO 0220 — o bloco que se cola sem olhar: o git -C em cada linha, so o que roda, sem o shell na 1a linha; a data local; C144 (D-212, v1.170.0)

> **Por que WO (D-209):** codigo — `src/`, `validate.js` e `tools/pacote-delta.js` mudam, e o hook roda build + harness, que leva minutos e cuja falha pede conserto.
> **Forma:** conferencia (metodo C, D-170, D-174, D-209) · **Tipo:** codigo (corta a v1.170.0).
> **Config sugerida:** modelo padrao, esforco medio.
> **Pre-requisito:** HEAD = `9f40b17`, `main` = `origin/main`; harness em 19/19 · 144/144 · 0 erros, v1.169.0.
> **Ancoras lidas em:** HEAD `9f40b17` («docs(meta): fecho da KCM 33 - os dois projetos novos, o aviso do CDC e o cd que falha (i-N116, i-N117)»), lido com `GIT_OPTIONAL_LOCKS=0 git log -3 --oneline` em 2026-11-28; `git status --short` de partida: `?? .claude/launch.json` (so ele).
> **Verificado pelo chat:** replica do HEAD `9f40b17` com os dez arquivos por cima: `node build.js` → `index.html` **1.092.161 bytes**, `sha1sum` sem CR `705dffe83f8033e3bb9ce5a6409d66c90f987ab2`; `node validate.js index.html` = **19/19 · 145/145 · 0 erros** (C28 +Code 545/550; base do CEREBRO 72.438/72.500). Prova negativa: o `validate.js` novo contra o `index.html` do HEAD → vermelhos so o `C144`, o `C140`, o `C141` e o `C54` (a versao). O script rodado de verdade contra o git do repo: v1.169.0 → v1.170.0 no `narrative` com o Code e CMD e PowerShell: 29 arquivos, 4 com mudanca, 12 linhas.
> **Proximo comando:** nenhum.

> Metodo C (D-170, D-174): o chat JA GRAVOU tudo na arvore. Voce CONFERE e PUBLICA: nao reescreva e nao escreva em doc nenhum. Falhou ou recusou, PARE, grave o relatorio (ele abre com `NADA FOI APLICADO` ou `APLICADO ATE`) e relate. **A pasta `notas-arquivadas\- Histórico - KCM (CDC)\` nao e tocada por nenhum comando desta WO.** Grave arquivo na pasta-pai so o relatorio.

## Por que

O dono quer o bloco completo e perfeito, copiado com um botao e colado no console sem ler (KCM 34). Tres defeitos do kit: o `cd` que abre o bloco de git nao para o bloco quando falha (em 27/11 um bloco da Camada Zero commitou no repositorio do CDC, `i-N116`); a regra da `D-206` mandava a 1a linha dizer o shell (`REM CMD`, `# PowerShell`), e ela quebra no shell errado (`i-N117`); o `today` sai em UTC (`i-N115`). Junto: o `push` na conferencia de volta, o `timeout` 124, o `_DELTA.md` que compara os titulos e o `CLAUDE.md` do kit sem a contradicao do metodo C (`i-N117`, `i-N118`). Decisao em `D-212`.

## Inventario

| Arquivo | O que muda | + / − | EOL | sha1sum |
|---|---|---|---|---|
| `src/index.template.html` | o `today` local; o bloco de git com `git -C` e «so o que roda» no CEREBRO; a linha do Commit nas Instrucoes; o terminal duplo e o PowerShell; o timeout 124; o bloco e o push no GUIA; o CLAUDE.md do kit; `KIT_VERSION` 1.170.0 | 11 / 11 | crlf | `52874d9a1849da7fc64b0f0612cab70c4641ad21` |
| `validate.js` | `C144`; `C140` e `C141` acompanham | 52 / 5 | crlf | `a22406842610460ecdff77192cb626fd594ada58` |
| `tools/pacote-delta.js` | o `_DELTA.md` manda comparar os titulos e lista as secoes novas | 5 / 0 | lf | `5e355e4d2d65dc461a7000d30ae6ecf733a2f9bd` |
| `meta/CEREBRO.md` | o commit da casa com `git -C`; o bloco do metodo C; o push na conferencia | 3 / 3 | crlf | `339139ed61b63d0cf6286aa42d458a7a0ee9d67c` |
| `INSTRUCOES-DO-PROJETO.md` | a linha do Commit com `git -C` | 1 / 1 | lf | `d1fd42e749ebb65203317c102ef4daf0145f77e4` |
| `meta/CHANGELOG.md` | v1.170.0 | 10 / 1 | lf | `22c777f3a74c58cc085aaa828e33268acac03a3f` |
| `meta/STATUS.md` | a versao e o `C144`; o alarme (5 blocos); o hash `9f40b17` em dois bullets; o bullet desta WO | 6 / 4 | lf | `d3275ea9965340e13c3b295b264e1e0faf3a5b95` |
| `meta/DECISIONS.md` | `D-212` | 12 / 0 | crlf | `85e7d6f1b2a7727e1e14735cf7b11c139a7aa9a2` |
| `meta/IDEAS.md` | `i-N115`, `i-N116` (com a correcao) e `i-N117` resolvidas; `i-N118` nova | 8 / 3 | lf | `611c5247aed5f6c3236ac210e1ec0c706897fdae` |
| `logs/2026-11-28.md` | a secao da KCM 34 | 13 / 0 | lf | `4a2542a2c289a853e9428ce26986e70faa5fdb41` |

O `+ / −` foi medido na VM do chat, sem `core.autocrlf`; no seu git, conte pelo `git diff --numstat` e compare (diferenca so de fim de linha nao e mudanca: confira pelo `sha1sum`). Gerado por voce: `index.html` (1.092.161 bytes, `sha1sum` sem CR `705dffe83f8033e3bb9ce5a6409d66c90f987ab2`). Nao rastreados que ficam fora: `.claude/launch.json`.

## Passos

1. `date +%s`. `git pull --ff-only`; HEAD = `9f40b17`. Diferente: PARE.
2. `git status --short -uall` = exatamente os dez ` M` do inventario, `?? .claude/launch.json` e `?? meta/workorders/261128-wo0220-bloco-sem-olhar.md`. Faltou ou sobrou: PARE.
3. `sha1sum` dos dez = os do inventario; `git diff --numstat` dos dez = a coluna + / − (121 acrescentadas, 28 removidas). Diferente: PARE (fim de linha por `git ls-files --eol`).
4. Leia o diff inteiro, sem cortar linha (`git diff --word-diff -U0`).
5. `node build.js`: `index.html` com 1.092.161 bytes e `tr -d '\r' < index.html | sha1sum` = `705dffe83f8033e3bb9ce5a6409d66c90f987ab2`. `node validate.js index.html` = 19/19 · 145/145 · 0 erros. Diferente: PARE.
6. `git add` dos caminhos do inventario, do `index.html` e desta WO, copiados do `git status --short -uall`; `git diff --cached --stat` com os doze caminhos, conferidos um a um contra o inventario ANTES do commit; commit (o hook roda build + harness: tem de passar); push; `git status -sb` com `main` = `origin/main` e so o `launch.json` sobrando; `date +%s`.

## Commit

```
git add src/index.template.html validate.js tools/pacote-delta.js meta/CEREBRO.md INSTRUCOES-DO-PROJETO.md index.html meta/CHANGELOG.md meta/STATUS.md meta/DECISIONS.md meta/IDEAS.md logs/2026-11-28.md meta/workorders/261128-wo0220-bloco-sem-olhar.md
git commit -m "feat(kit): o bloco que se cola sem olhar - git -C em cada linha, so o que roda, sem o shell na 1a linha; a data local; C144 (wo0220, D-212, v1.170.0)"
git push
```

## Relatorio

O corpo minimo da forma «edicoes» e os tres acrescimos da forma «conferencia» (o que voce viu no diff que esta WO nao diz; o fim de linha de cada arquivo; o custo: chamadas de shell e os dois `date +%s`). Diga se o `numstat` do seu git bateu com a coluna. Diga se o hook imprimiu saida. **O titulo do commit vai exatamente como esta acima**; se sair diferente, diga. Se o commit sair com linha acrescentada por voce, diga. Nao edite doc nenhum. Grave em `../AAMMDD-HHMM-code-kcm-apply-wo0220.txt` (`date +%y%m%d-%H%M`, rodado na hora).
