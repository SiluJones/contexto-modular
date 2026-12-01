# WO 0223 — os perfis dos vizinhos e a leva, a 1a leva da E3 e os pedidos dos avisos de lido; C146 (D-215, v1.172.0)

> **Por que WO (D-209):** codigo — `src/`, `validate.js` e `tools/` mudam, e o hook roda build + harness, que leva minutos e cuja falha pede conserto; e o lote e grande (13 caminhos fora o gerado, 30 deles arquivos novos de perfil).
> **Forma:** conferencia (metodo C, D-170, D-174, D-209) · **Tipo:** codigo (corta a v1.172.0, minor: o kit gera diferente).
> **Config sugerida:** modelo padrao, esforco baixo.
> **Pre-requisito:** HEAD = `3bb16b9`, `main` = `origin/main`; harness em 19/19 · 146/146 · 0 erros, v1.171.1.
> **Ancoras lidas em:** HEAD `3bb16b9` («docs(meta): o Estudio no lugar, Hey Mother em prioridade e o merge do mapsmith»), lido com `GIT_OPTIONAL_LOCKS=0 git log -3 --oneline` em 2026-12-01; estado de partida: `?? .claude/launch.json` (so ele).
> **Verificado pelo chat:** replica do HEAD `3bb16b9` com os arquivos do inventario por cima: `node build.js` → `index.html` **1.105.142 bytes**, `sha1sum` sem CR `3349c72807ee864333960373413c8ae850d15e9a`; `node validate.js index.html` = **19/19 · 147/147 · 0 erros**. Prova negativa: o `validate.js` novo contra o `index.html` do HEAD → vermelhos o `C146`, o `C33`, o check da anatomia do bloco gerado (o detalhe que foi para o GUIA) e o `C54` (a versao). `node tools/leva.js --saida <tmp> --so pixel-artista,camada-zero` no repo real reproduziu os dois pacotes de 01/12 (6 e 52 linhas a fundir; o `_DELTA.md` difere so no nome do perfil e no paragrafo novo).
> **Proximo comando:** nenhum.

> Metodo C (D-170, D-174): o chat JA GRAVOU tudo na arvore. Voce CONFERE e PUBLICA: nao reescreva e nao escreva em doc nenhum. Falhou ou recusou, PARE, grave o relatorio (ele abre com `NADA FOI APLICADO` ou `APLICADO ATE`) e relate. **A pasta `notas-arquivadas\- Histórico - KCM (CDC)\` nao e tocada por nenhum comando desta WO.** Grave arquivo na pasta-pai so o relatorio.

## Por que

O dono pediu em 01/12: «escreva a WO v1.172.0: os perfis versionados, o E3 e os itens da i-N118, i-N119 e i-N122». Entraram tambem os achados dos avisos de lido do SNeL (06) e da My Little Lady (05), lidos hoje. Decisao em `D-215`.

## Inventario

| Arquivo | O que muda | + / − | EOL | sha1sum |
|---|---|---|---|---|
| `src/index.template.html` | E3 (duas regras de higiene: o detalhe para a secao nova do GUIA); a linha do `.claude/`; o painel no prompt e no GUIA; o merge antes; o transplante, o `autocrlf` e o teste de gravacao no GUIA; o `pushd`; «gera o build (se houver)»; o `/wrap` no metodo C; o grep sem as WOs; o estado de partida; a ancora e o aviso do custom composto; `KIT_VERSION` 1.172.0 | 35 / 15 | crlf | `1badc73c211b9346efb1e5e70c9d80c6aeabebe6` |
| `validate.js` | o shim com o `composerSectionHTML`; o `C33` e o check da anatomia leem o GUIA; `C146` novo | 68 / 4 | crlf | `7a458017e38f97835902b3131403adaa5bdec903` |
| `tools/pacote-delta.js` | o fuso de Brasilia; o paragrafo do trecho que ja existe; o `gerar()` exportado | 17 / 10 | lf | `1f733c31f818ff9720042b771956da56c1939811` |
| `tools/leva.js` | novo (69 linhas, `wc -l`) | 69 / 0 | lf | `681b82572977a49e629b8d60ce25c3b3f4b6cd89` |
| `tools/perfis/*.json` | novos: 30 arquivos (`ls tools/perfis | wc -l`), um por vizinho | — | lf | `cat tools/perfis/*.json | sha1sum` = `f446779f82f3dff7788fd83b659de81ade67ad05` |
| `meta/workorders/_TEMPLATE.md` | o estado de partida | 1 / 1 | crlf | `4f4de3c10893eb6c2a9f338dd827745e556a8a4c` |
| `CLAUDE.md` | o comando da leva | 1 / 0 | crlf | `4af5e194af6e2343c939fae9e2b1e15e21c003ae` |
| `meta/CHANGELOG.md` | v1.172.0 | 9 / 1 | lf | `45de71ede6d397392e5a47ccd23ba95a30e7dc87` |
| `meta/STATUS.md` | a versao e o C146; o alarme; o bullet desta WO | 4 / 2 | lf | `d14b9cfe30dd6865bc1a084712c7826931968e20` |
| `meta/DECISIONS.md` | `D-215` | 10 / 0 | crlf | `c81ea35662ab554e303cabc131ec27a25ae8d360` |
| `meta/IDEAS.md` | `i-N118`, `i-N119` e `i-N122` resolvidas; os avisos novos; os retratos fora da `i-N121` | 5 / 4 | lf | `35a8403fd986d85a7a2b19095db41a8ccbf51a2c` |
| `logs/2026-12-01.md` | a secao desta WO | 9 / 0 | lf | `4f04f611044ed2cfb6d6889b359149315614da83` |

O `+ / −` foi medido na VM do chat com `git -c core.autocrlf=true diff --numstat` (e sem ele: os mesmos numeros). Gerado por voce: `index.html` (1.105.142 bytes, `sha1sum` sem CR `3349c72807ee864333960373413c8ae850d15e9a`). Nao rastreados que ficam fora: `.claude/launch.json`.

## Passos

1. `date +%s`. `git pull --ff-only`; HEAD = `3bb16b9`. Diferente: PARE.
2. `git status --short -uall` = os dez ` M` do inventario, `?? tools/leva.js`, os 30 `?? tools/perfis/<projeto>.json`, `?? .claude/launch.json` e `?? meta/workorders/261201-wo0223-perfis-e3-e-avisos.md`. Faltou ou sobrou: PARE.
3. `sha1sum` dos doze arquivos e o dos perfis concatenados = os do inventario; `git diff --numstat` dos dez rastreados = a coluna + / − (159 acrescentadas, 37 removidas); `wc -l tools/leva.js` = 69; `ls tools/perfis | wc -l` = 30. Diferente: PARE.
4. Leia o diff inteiro (`git diff --word-diff -U0`), o `tools/leva.js` e dois perfis a sua escolha.
5. `node build.js`: `index.html` com 1.105.142 bytes e `tr -d '\r' < index.html | sha1sum` = `3349c72807ee864333960373413c8ae850d15e9a`. `node validate.js index.html` = 19/19 · 147/147 · 0 erros. `node tools/leva.js` (so lista, nao grava) termina em «a gerar 25 · em dia 0 · pulados 5 · v1.172.0». Diferente: PARE.
6. `git add` dos caminhos do inventario (os perfis pela pasta `tools/perfis/`), do `index.html` e desta WO, copiados do `git status --short -uall`; `git diff --cached --stat` com os 43 caminhos conferidos ANTES do commit; commit (o hook tem de passar); push; `git status -sb` com `main` = `origin/main` e so o `launch.json` sobrando; `date +%s`.

## Commit

```
git add src/index.template.html validate.js index.html tools/pacote-delta.js tools/leva.js tools/perfis meta/workorders/_TEMPLATE.md CLAUDE.md meta/CHANGELOG.md meta/STATUS.md meta/DECISIONS.md meta/IDEAS.md logs/2026-12-01.md meta/workorders/261201-wo0223-perfis-e3-e-avisos.md
git commit -m "feat(kit): os perfis dos vizinhos e a leva, a 1a leva da E3 e os pedidos dos avisos de lido; C146 (wo0223, D-215, v1.172.0)"
git push
```

## Relatorio

O corpo minimo da forma «edicoes» e os tres acrescimos da forma «conferencia». Traga a ultima linha do `node tools/leva.js` crua. **O titulo do commit vai exatamente como esta acima**; se sair diferente, diga. Nao edite doc nenhum. Grave em `../AAMMDD-HHMM-code-kcm-apply-wo0223.txt` (`date +%y%m%d-%H%M`, rodado na hora).
