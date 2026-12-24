# WO 0227 — a casa adota o CEREBRO curto; o metodo longo vai para o CEREBRO-DETALHE; C150 (D-221)

> **Por que WO (D-209):** codigo — o `validate.js` muda (um check novo e a leitura do `C43`), e o hook roda build + harness, cuja falha pede conserto.
> **Forma:** conferencia (metodo C, D-170, D-174, D-209) · **Tipo:** codigo do harness e doc da casa (sem corte de versao: o que o kit gera nao muda).
> **Config sugerida:** modelo padrao, esforco baixo.
> **Pre-requisito:** HEAD = `5de868a`, `main` = `origin/main`; harness em 20/20 · 151/151 · 0 erros, v1.174.0.
> **Ancoras lidas em:** HEAD `5de868a` («docs(meta): resultado do teste da i-N131 e carta 02 da incubadora (i-N132)»), lido com `GIT_OPTIONAL_LOCKS=0 git log -3 --oneline` em 2026-12-24; estado de partida: `?? .claude/launch.json` (so ele).
> **Verificado pelo chat:** replica do HEAD `5de868a` com os arquivos do inventario por cima: `node build.js` → `index.html` igual ao do HEAD (`tr -d '\r' < index.html | sha1sum` = `a78c4f1b6a4402474d71912154658578bfcbc6d5`); `node validate.js index.html` = **20/20 · 152/152 · 0 erros**. Provas negativas, uma por vez, cada uma com 151/152: o CEREBRO antigo de volta → `C150` («63832 caracteres (teto 8000)»); a regra de versao trocada no curto → `C150`; a secao «Medição delegada» renomeada no detalhe → `C150`; uma clausula tirada do detalhe → `C43`.
> **Proximo comando:** nenhum.

> Metodo C (D-170, D-174): o chat JA GRAVOU tudo na arvore. Voce CONFERE e PUBLICA: nao reescreva e nao escreva em doc nenhum. Falhou ou recusou, PARE, grave o relatorio (ele abre com `NADA FOI APLICADO` ou `APLICADO ATE`) e relate. **A pasta `notas-arquivadas\- Histórico - KCM (CDC)\` nao e tocada por nenhum comando desta WO.** Grave arquivo na pasta-pai so o relatorio.

## Por que

O teste de 24/12 (96 rodadas, na analise `meta/analises/261224-ANALISE-o-que-do-kcm-ainda-se-paga.md`) mediu que um CEREBRO curto acerta o mesmo que o de 63,8 mil caracteres. O dono, no mesmo dia: «Adote o CEREBRO curto no KCM e escreva a WO». Decisao em `D-221`, em prova ate 07/01/2027.

## Inventario

| Arquivo | O que muda | + / − | EOL | sha1sum |
|---|---|---|---|---|
| `validate.js` | `C150` novo; o `C43` le o CEREBRO e o detalhe somados | 24 / 2 | crlf | `9d69582f0eaf9dc379164177416695683222fa81` |
| `meta/CEREBRO.md` | o curto no lugar do antigo | 70 / 362 | crlf | `39c57d173a05a2e93157a8d5d0744f972d9674e2` |
| `meta/CEREBRO-DETALHE.md` | novo (321 linhas, `wc -l`): o texto antigo movido sem reescrever | 321 / 0 | lf | `4cfd9c2269ee5d93ce9097f341dfdbe9eca558ba` |
| `CLAUDE.md` | o mapa do `meta/` e dois ponteiros para o detalhe | 3 / 3 | crlf | `691d582bfc3f0fb2e1301d0931a40e21e5dbd27d` |
| `meta/workorders/_TEMPLATE.md` | o ponteiro do protocolo | 1 / 1 | crlf | `e2649962576043dd0795f3f84dc55916409fda07` |
| `meta/workorders/_GUIA-doc-por-wo.md` | o ponteiro do protocolo | 1 / 1 | lf | `820678c4c0d8c4998c0df54cd3c9963292265995` |
| `meta/DECISIONS.md` | `D-221` | 16 / 0 | crlf | `a479caeac49188cbc3f5c7ad9485e71e36bb910c` |
| `meta/STATUS.md` | 152 checagens e o `C150` no cabecalho; o item desta WO, no fim | 2 / 1 | lf | `91b0f60014dec543a291a5d6cb48c366cf7f1052` |
| `meta/IDEAS.md` | `i-N131`: gatilho e estado | 2 / 2 | lf | `32e31ad0838c96db08522273fbc2e300f70aefa0` |
| `meta/analises/261224-ANALISE-o-que-do-kcm-ainda-se-paga.md` | Decidida para a casa; vira a wo0227 | 3 / 3 | lf | `b76037ad3de5a05fc269a160e642fc2380036be2` |
| `logs/2026-12-24.md` | a secao desta WO | 10 / 0 | lf | `30a195749d9edd9be42341603b3eea2d30b8f63a` |

O `+ / −` foi medido na VM do chat com `git -c core.autocrlf=true diff --numstat`; os dez rastreados somam 132 acrescentadas e 375 removidas. O `src/` nao muda: o `index.html` fica igual e fora do commit. Nao rastreado que fica fora: `.claude/launch.json`.

## Passos

1. `date +%s`. `git pull --ff-only`; HEAD = `5de868a`. Diferente: PARE.
2. `git status --short -uall` = os 10 ` M` do inventario, `?? meta/CEREBRO-DETALHE.md`, `?? .claude/launch.json` e `?? meta/workorders/261224-wo0227-cerebro-curto.md`. Faltou ou sobrou: PARE.
3. `sha1sum` dos 11 arquivos = os do inventario; `git diff --numstat` = a coluna + / − (132 acrescentadas, 375 removidas); `wc -l meta/CEREBRO-DETALHE.md` = 321. Diferente: PARE.
4. Leia o diff do `validate.js` e o `meta/CEREBRO.md` inteiros. O texto antigo foi movido, nao apagado: `git show HEAD:meta/CEREBRO.md | tr -d '\r' | grep -vxFf meta/CEREBRO-DETALHE.md | grep -c .` = 32, e as 32 linhas sao so o cabecalho com as notas de revisao (5 delas so com `>`), o resumo do projeto, o ritual de abertura e o rodape. Diferente: PARE.
5. `node validate.js index.html` = 20/20 · 152/152 · 0 erros. Diferente: PARE.
6. O bloco abaixo, uma linha por vez: `git add`; `git diff --cached --stat` com os 12 caminhos conferidos ANTES do commit; commit (o hook tem de passar); push. Depois, `git status -sb` com `main` = `origin/main` e so o `launch.json` sobrando; `date +%s`.

## Commit

```
git add validate.js meta/CEREBRO.md meta/CEREBRO-DETALHE.md CLAUDE.md meta/workorders/_TEMPLATE.md meta/workorders/_GUIA-doc-por-wo.md meta/DECISIONS.md meta/STATUS.md meta/IDEAS.md meta/analises/261224-ANALISE-o-que-do-kcm-ainda-se-paga.md logs/2026-12-24.md meta/workorders/261224-wo0227-cerebro-curto.md
git commit -m "refactor(meta): CEREBRO curto na casa e metodo longo sob demanda no CEREBRO-DETALHE; C150 (wo0227, D-221)"
git push
```

## Relatorio

O corpo minimo da forma «edicoes» e os tres acrescimos da forma «conferencia». **O titulo do commit vai exatamente como esta acima**; se sair diferente, diga. Diga tambem se, lendo so o `meta/CEREBRO.md` novo, faltou algo para voce entender esta WO. Nao edite doc nenhum. Grave em `../AAMMDD-HHMM-code-kcm-apply-wo0227.txt` (`date +%y%m%d-%H%M`, rodado na hora).
