# WO 0225 — a ponte ora grava, ora recusa .claude/ (corrige a v1.173.0), a ponte que recusa sobrescrever o nao lido e a ordem dos ## no _DELTA.md; os 13 perfis de pixel; C148 (D-217, v1.173.1)

> **Por que WO (D-209):** codigo — `src/`, `validate.js` e `tools/pacote-delta.js` mudam, e o hook roda build + harness, cuja falha pede conserto; e o lote e grande (21 caminhos, 13 deles perfis).
> **Forma:** conferencia (metodo C, D-170, D-174, D-209) · **Tipo:** codigo (corta a v1.173.1, patch: corrige texto gerado da v1.173.0, como a D-214).
> **Config sugerida:** modelo padrao, esforco baixo.
> **Pre-requisito:** HEAD = `c76514f`, `main` = `origin/main`; harness em 19/19 · 148/148 · 0 erros, v1.173.0.
> **Ancoras lidas em:** HEAD `c76514f` («feat(kit): a recusa em .claude/ como o padrao, o painel pela ferramenta do Projeto e a ancora da insercao pura no _DELTA; C147 (wo0224, D-216, v1.173.0)»), lido com `GIT_OPTIONAL_LOCKS=0 git log -3 --oneline` em 2026-12-17; estado de partida: `?? .claude/launch.json` (so ele).
> **Verificado pelo chat:** replica do HEAD `c76514f` com os arquivos do inventario por cima: `node build.js`, `tr -d '\r' < index.html | sha1sum` = `b5302d2facf8fd0d873128d449c9322205458528` (1.099.639 bytes sem CR); `node validate.js index.html` = **19/19 · 149/149 · 0 erros**. Prova negativa: com o `tools/pacote-delta.js` do HEAD, o `C148` fica vermelho («o _DELTA.md nao manda comparar a ordem das secoes»).
> **Proximo comando:** nenhum.

> Metodo C (D-170, D-174): o chat JA GRAVOU tudo na arvore. Voce CONFERE e PUBLICA: nao reescreva e nao escreva em doc nenhum. Falhou ou recusou, PARE, grave o relatorio (ele abre com `NADA FOI APLICADO` ou `APLICADO ATE`) e relate. **A pasta `notas-arquivadas\- Histórico - KCM (CDC)\` nao e tocada por nenhum comando desta WO.** Grave arquivo na pasta-pai so o relatorio.

## Por que

A v1.173.0 (wo0224, D-216) disse que a ponte do chat recusa gravar em `.claude/` de proposito. Os avisos de lido de treze projetos de pixel, achados em 17/12 nas pastas-pai deles, mostram a ponte gravando em oito. O dono escolheu corrigir antes da leva: «Opcao A: escreva a WO v1.173.1 com a correcao do `.claude/` e os itens 1 e 2 da i-N125; depois a leva». Decisao em `D-217`.

## Inventario

| Arquivo | O que muda | + / − | EOL | sha1sum |
|---|---|---|---|---|
| `src/index.template.html` | a linha do `.claude/` (a ponte ora grava, ora recusa; o executor nunca); o prompt do update; o GUIA «como gravar» com a ponte que recusa sobrescrever o nao lido; `KIT_VERSION` 1.173.1 | 4 / 4 | crlf | `606b1e0803a9f93de0e97b0791a4eb9d1f8ca1fa` |
| `validate.js` | `C148` novo; o `C140`, o `C146` e o `C147` com a frase corrigida | 21 / 5 | crlf | `e25ea79aefc8973e7af15c23e01378b785cd540a` |
| `tools/pacote-delta.js` | a ordem dos `##` no aviso do `_DELTA.md` | 1 / 1 | lf | `b059d42189aec5f08eeb1240aec1af4979e75f95` |
| `tools/perfis/pixel-*.json` (13: arquiteto, artista, desenhista, duble, enemies, engenheiro, interface, mestre, monsters, personal, plataforma, projetista, top-down) | `fundido` 1.172.0 e a nota, pelos avisos de lido | 26 / 26 | lf | `cat` dos 13 nessa ordem `\| sha1sum` = `10fafdb187454d088811921eef48fbc52a91849d` |
| `meta/CHANGELOG.md` | v1.173.1 | 6 / 0 | lf | `f382d3f24d518ccb9d236334b22d3cad5c379d73` |
| `meta/STATUS.md` | a versao e o C148; o bullet desta WO | 3 / 1 | lf | `97674ac5a955fc39a966a284e096dab600883547` |
| `meta/DECISIONS.md` | `D-217` | 10 / 0 | crlf | `b9bf7863dd5c7df4b7d5901c5040dcf63cea9534` |
| `meta/IDEAS.md` | `i-N125` nova; a `i-N124` corrigida | 5 / 1 | lf | `cd570e73301ab6c9bc4567a4baf6e9708d243b9b` |
| `logs/2026-12-17.md` | a secao desta WO | 12 / 0 | lf | `e00fbb1de29d692d224bce43c69f81fe8b4a8241` |

O `+ / −` foi medido na VM do chat com `git -c core.autocrlf=true diff --numstat` (e sem ele: os mesmos numeros). Gerado por voce: `index.html` (`sha1sum` sem CR `b5302d2facf8fd0d873128d449c9322205458528`). Nao rastreados que ficam fora: `.claude/launch.json`.

## Passos

1. `date +%s`. `git pull --ff-only`; HEAD = `c76514f`. Diferente: PARE.
2. `git status --short -uall` = os 21 ` M` do inventario (8 arquivos + 13 perfis), `?? .claude/launch.json` e `?? meta/workorders/261217-wo0225-a-ponte-ora-grava.md`. Faltou ou sobrou: PARE.
3. `sha1sum` dos oito arquivos e o dos 13 perfis concatenados na ordem da tabela = os do inventario; `git diff --numstat` = a coluna + / − (88 acrescentadas, 38 removidas). Diferente: PARE.
4. Leia o diff inteiro (`git diff --word-diff -U0`).
5. `node build.js`; `tr -d '\r' < index.html | sha1sum` = `b5302d2facf8fd0d873128d449c9322205458528`. `node validate.js index.html` = 19/19 · 149/149 · 0 erros. `node tools/leva.js` (so lista, nao grava) termina em «a gerar 30 · em dia 0 · pulados 1 · v1.173.1». Diferente: PARE.
6. `git add` dos 21 caminhos do inventario, do `index.html` e desta WO, copiados do `git status --short -uall`; `git diff --cached --stat` com os 23 caminhos conferidos ANTES do commit; commit (o hook tem de passar); push; `git status -sb` com `main` = `origin/main` e so o `launch.json` sobrando; `date +%s`.

## Commit

```
git add src/index.template.html validate.js index.html tools/pacote-delta.js tools/perfis meta/CHANGELOG.md meta/STATUS.md meta/DECISIONS.md meta/IDEAS.md logs/2026-12-17.md meta/workorders/261217-wo0225-a-ponte-ora-grava.md
git commit -m "fix(kit): a ponte ora grava, ora recusa .claude/ (corrige a v1.173.0); a ponte que recusa sobrescrever e a ordem dos ## no _DELTA; os perfis de pixel; C148 (wo0225, D-217, v1.173.1)"
git push
```

## Relatorio

O corpo minimo da forma «edicoes» e os tres acrescimos da forma «conferencia». Traga a ultima linha do `node tools/leva.js` crua. **O titulo do commit vai exatamente como esta acima**; se sair diferente, diga. Nao edite doc nenhum. Grave em `../AAMMDD-HHMM-code-kcm-apply-wo0225.txt` (`date +%y%m%d-%H%M`, rodado na hora).
