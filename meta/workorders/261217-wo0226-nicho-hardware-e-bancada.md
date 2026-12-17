# WO 0226 — o nicho Hardware & Bancada, o 20o; a casa em 20 nichos; C149 (D-218, v1.174.0)

> **Por que WO (D-209):** codigo — `src/` (um modulo novo e o template), `build-manifest.json` e `validate.js` mudam, e o hook roda build + harness, cuja falha pede conserto; e o lote e grande (19 caminhos).
> **Forma:** conferencia (metodo C, D-170, D-174, D-209) · **Tipo:** codigo (corta a v1.174.0, minor: o kit gera diferente).
> **Config sugerida:** modelo padrao, esforco baixo.
> **Pre-requisito:** HEAD = `fa8c71a`, `main` = `origin/main`; harness em 19/19 · 149/149 · 0 erros, v1.173.1.
> **Ancoras lidas em:** HEAD `fa8c71a` («docs(meta): a leva v1.173.1 com a pergunta da ponte; seis avisos nas pastas-pai dos vizinhos (i-N126); a analise do nicho de hardware»), lido com `GIT_OPTIONAL_LOCKS=0 git log -3 --oneline` em 2026-12-17; estado de partida: `?? .claude/launch.json` (so ele).
> **Verificado pelo chat:** replica do HEAD `fa8c71a` com os arquivos do inventario por cima: `node build.js` → «a partir de 20 modulo(s)», `tr -d '\r' < index.html` com 1.149.749 bytes e `sha1sum` `a78c4f1b6a4402474d71912154658578bfcbc6d5`; `node validate.js index.html` = **20/20 · 151/151 · 0 erros** (as Instrucoes do `hardware` no padrao com 5.647 caracteres; `C28` ok em 320 configuracoes). Prova negativa: o `validate.js` novo contra o `index.html` do HEAD → vermelhos o `G1` («esperado 20 nichos, achou 19») e o `C149`.
> **Proximo comando:** nenhum.

> Metodo C (D-170, D-174): o chat JA GRAVOU tudo na arvore. Voce CONFERE e PUBLICA: nao reescreva e nao escreva em doc nenhum. Falhou ou recusou, PARE, grave o relatorio (ele abre com `NADA FOI APLICADO` ou `APLICADO ATE`) e relate. **A pasta `notas-arquivadas\- Histórico - KCM (CDC)\` nao e tocada por nenhum comando desta WO.** Grave arquivo na pasta-pai so o relatorio.

## Por que

A analise `meta/analises/261217-ANALISE-o-nicho-de-hardware.md` e a decisao do dono em 17/12: «Opcao A, nome Hardware & Bancada, o desktop num projeto pessoal com o notebook; escreva a WO do nicho». Decisao em `D-218`.

## Inventario

| Arquivo | O que muda | + / − | EOL | sha1sum |
|---|---|---|---|---|
| `src/niches/hardware.js` | novo (575 linhas, `wc -l`): o modulo de 03/09 revisto contra o campo | 575 / 0 | lf | `9b8deee4fa5ba9394d407ccebe59441e33078d5c` |
| `src/index.template.html` | a cor do nicho, o marcador, o hero, o codigo `HW` do HUB, `KIT_VERSION` 1.174.0 | 20 / 2 | crlf | `c164692ee35d55ee7653fb1cc110f462071cfaac` |
| `build-manifest.json` | o marcador do `hardware` antes do `custom` | 4 / 0 | lf | `ac64319426f0cdb684b93e4feaa8b49221598103` |
| `validate.js` | `C149` novo; o `G1` e o check do shim contam 20; o `C148` sem a versao | 25 / 4 | crlf | `dd9cac034e6d17c720c14099560317dc543d72be` |
| `CLAUDE.md` | 20 nichos | 3 / 3 | crlf | `b8853e4cf2b4f55f38100b852aa031d84ce384a0` |
| `INSTRUCOES-DO-PROJETO.md` | 20 nichos (recolar no painel) | 2 / 2 | lf | `43cc2948a63caa4aa5ac4376c42c37ef1e61fdd1` |
| `README.md` | 20 nichos; Carreira e Hardware na tabela | 4 / 2 | lf | `0efbc4678b6d7082be20077a5df9dc18c649fe8f` |
| `BUILD.md` | 20 nichos | 3 / 3 | lf | `bc16aa7409180efa986d33d788c09fd751e07148` |
| `NICHOS-CANDIDATOS.md` | o hardware entre os que entraram | 1 / 1 | lf | `72e2be03610e72c7aecc235373d32f9e5c4b6ff5` |
| `meta/CEREBRO.md` | 19 de conteudo + custom; 20/20 | 4 / 4 | crlf | `596f88ee5200688034d90870f2d6f3efc332c1dc` |
| `meta/CONTEXT.md` | 20/20 nichos | 5 / 5 | lf | `cd8e8864cc7501b03ea1035c35cb52568725128f` |
| `meta/MAPA.md` | 20 nichos; career e hardware no eixo profissional | 2 / 2 | lf | `1f5f9ec509995a0aa581de07bf8a0e879554d08d` |
| `meta/CHANGELOG.md` | v1.174.0 | 6 / 0 | lf | `c36e31e33d8e54567fdb9a78f8999d5ef9343194` |
| `meta/DECISIONS.md` | `D-218` | 10 / 0 | crlf | `b9f2b1cd0bfbf5c13051143e8795a34411ca62a3` |
| `meta/STATUS.md` | a versao e o C149; o bullet desta WO | 3 / 1 | lf | `c9b4f0d61ed4c137a5704ccea887ac931570f2a1` |
| `meta/IDEAS.md` | `i-N97` decidida | 1 / 1 | lf | `5bdb8a1d53f7df6cea9f278346a17191c80174c4` |
| `meta/analises/261217-ANALISE-o-nicho-de-hardware.md` | Decidida; vira a wo0226 | 2 / 2 | lf | `2a42143c2f8738145a48e6551eb2a69870e5fee8` |
| `logs/2026-12-17.md` | a secao desta WO | 10 / 0 | lf | `8a604cc6de7c9e4e5dbaceaec6884c49a212984c` |

O `+ / −` foi medido na VM do chat com `git -c core.autocrlf=true diff --numstat` (e sem ele: os mesmos numeros); os rastreados somam 105 acrescentadas e 32 removidas. Gerado por voce: `index.html` (`sha1sum` sem CR `a78c4f1b6a4402474d71912154658578bfcbc6d5`). Nao rastreados que ficam fora: `.claude/launch.json`.

## Passos

1. `date +%s`. `git pull --ff-only`; HEAD = `fa8c71a`. Diferente: PARE.
2. `git status --short -uall` = os 17 ` M` do inventario, `?? src/niches/hardware.js`, `?? .claude/launch.json` e `?? meta/workorders/261217-wo0226-nicho-hardware-e-bancada.md`. Faltou ou sobrou: PARE.
3. `sha1sum` dos 18 arquivos = os do inventario; `git diff --numstat` = a coluna + / − (105 acrescentadas, 32 removidas); `wc -l src/niches/hardware.js` = 575. Diferente: PARE.
4. Leia o diff inteiro (`git diff --word-diff -U0`) e o `src/niches/hardware.js`.
5. `node build.js` (tem de dizer «a partir de 20 modulo(s)»); `tr -d '\r' < index.html | sha1sum` = `a78c4f1b6a4402474d71912154658578bfcbc6d5`. `node validate.js index.html` = 20/20 · 151/151 · 0 erros. `node tools/leva.js` (so lista) termina em «a gerar 30 · em dia 0 · pulados 1 · v1.174.0». Diferente: PARE.
6. `git add` dos 18 caminhos do inventario, do `index.html` e desta WO, copiados do `git status --short -uall`; `git diff --cached --stat` com os 20 caminhos conferidos ANTES do commit; commit (o hook tem de passar); push; `git status -sb` com `main` = `origin/main` e so o `launch.json` sobrando; `date +%s`.

## Commit

```
git add src/niches/hardware.js src/index.template.html build-manifest.json validate.js index.html CLAUDE.md INSTRUCOES-DO-PROJETO.md README.md BUILD.md NICHOS-CANDIDATOS.md meta/CEREBRO.md meta/CONTEXT.md meta/MAPA.md meta/CHANGELOG.md meta/DECISIONS.md meta/STATUS.md meta/IDEAS.md meta/analises/261217-ANALISE-o-nicho-de-hardware.md logs/2026-12-17.md meta/workorders/261217-wo0226-nicho-hardware-e-bancada.md
git commit -m "feat(niches): o 20o nicho Hardware & Bancada, do modulo de setembro revisto contra o campo; a casa em 20 nichos; C149 (wo0226, D-218, v1.174.0)"
git push
```

## Relatorio

O corpo minimo da forma «edicoes» e os tres acrescimos da forma «conferencia». Traga a ultima linha do `node tools/leva.js` crua. **O titulo do commit vai exatamente como esta acima**; se sair diferente, diga. Nao edite doc nenhum. Grave em `../AAMMDD-HHMM-code-kcm-apply-wo0226.txt` (`date +%y%m%d-%H%M`, rodado na hora).
