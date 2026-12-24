# CLAUDE.md — contexto-modular (Kit de Contexto Modular / KCM)

> Guia operacional para o **Claude Code**. Curto de propósito (lido toda sessão).
> O **cérebro** do projeto é `meta/` — leia sob demanda. Comece por `meta/CEREBRO.md`
> (como trabalhamos) e `meta/STATUS.md` (onde paramos).

## O que é
Um `index.html` único (vanilla JS, sem build no lado do usuário) que gera arquivos de
contexto para Projetos do Claude.ai. 19 nichos de conteúdo + 1 construtor (`custom`) = **20**.
O `index.html` é **gerado** a partir de `src/` — **não editar o `index.html` à mão.**

## Estrutura
- `src/index.template.html` — casco (UI + lógica, sem os dados dos nichos)
- `src/niches/<id>.js` — os 20 módulos de nicho (os dados)
- `build.js` + `build-manifest.json` — remontam o `index.html` na raiz
- `validate.js` — harness (20 nichos + checagens transversais)
- `meta/` — docs: `CEREBRO.md` (cérebro, curto), `CEREBRO-DETALHE.md` (o método longo, sob demanda), `STATUS`, `DECISIONS`, `CHANGELOG`, `ROADMAP`, `IDEAS`, `CONTEXT`…
- `meta/workorders/` — WOs (instrução de aplicação Chat→Code), `AAMMDD-woNNNN-desc.md`
- `meta/analises/` — análise antes do compromisso, `AAMMDD-ANALISE-<assunto>.md` (só mudança não-trivial)

## Comandos
- **Montar:** `node build.js`  → gera o `index.html` na raiz
- **Validar:** `node validate.js index.html`  (precisa de jsdom: `npm install jsdom` uma vez)
- **Delta de update** (o pacote de um vizinho com o `_DELTA.md`): `node tools/pacote-delta.js --de <versão> --nicho <id> [--code]`
- **Leva de pacotes** (todos os vizinhos atrasados, pelos perfis de `tools/perfis/`): `node tools/leva.js` lista; `node tools/leva.js --saida <pasta>` gera
- **Conferir uma WO antes de aplicar:** `/check-wo <arquivo>` (read-only) · **aplicar:** `/apply-wo <arquivo>` · **fechar:** `/wrap`
- **Nunca** commitar sem o harness em **20/20 nichos, 0 erros** (o total de checagens sobe a cada check novo).

## Como fechar uma tarefa
**Relate o trabalho** — o que fez, os achados e desvios do texto literal da WO, os arquivos tocados, o resultado de `build`/`validate` e o commit. **Não** use o bloco de fecho de turno do `meta/CEREBRO.md` (Próximo/Estado/Arquivar/Config/Handoff): aquele é da raia de **planejamento**. Relatório > formulário — o que importa aqui é o que só você viu ao executar.

Grave o MESMO relatório também em `../AAMMDD-HHMM-code-kcm-<ato>-<alvo>.txt` (pasta-PAI do repo, fora do versionamento) — `<ato>` do vocabulário fechado `apply` · `wrap` · `probe` · `explore`, `<alvo>` = a WO ou duas ou três palavras com hífen — sempre, sem eu pedir, tanto em `/apply-wo` quanto em `/wrap`. Se a escrita for negada, DIGA e siga: o relatório no chat continua sendo a entrega. **Para desligar:** apague este parágrafo.

## Convenções
- Editar um nicho = editar `src/niches/<id>.js` e rodar `node build.js`. Nunca editar o `index.html` direto.
- Produto = **1 arquivo único, sem framework/bundler/npm** (só JSZip via CDN). Decisão D-001.
- Respostas e código em **pt-BR**.
- **Commits:** uma linha, `-m` repetido, **sem acento**. Conventional Commits (`feat`/`fix`/`docs`/`refactor`/`chore`).
- Ambiente: **PowerShell** (não Git Bash pra abrir o `claude`).
- **Vocabulário:** **WO** = instrução de aplicação Chat→Code. **spec** = spec de feature (SDD).
  **análise** = documento que precede o compromisso. Funil: análise → WO → `DECISIONS.md`.
  WOs antigas mantêm o nome `specNNNN` — história não se reescreve.

## Fluxo com o chat (planejamento)
O chat (Claude web) cuida de design/curadoria e entrega os `meta/` **inteiros**; o Code
implementa e **só acrescenta** em `STATUS`/`DECISIONS`/`logs/`/`ROADMAP` (append-only, não
reescreve). Vale só para WO na forma «edições»; o normal da casa é o Método C, abaixo. Protocolo completo em `meta/CEREBRO-DETALHE.md` › «🤝 Fluxo Chat ↔ Claude Code».

**Método C (D-170, D-174, D-209):** a WO de conferência traz o que o chat já gravou na árvore, inclusive STATUS, DECISIONS e o log, e a primeira linha dela diz por que ela se paga (código, git arriscado, lote grande ou `.claude/`); mudança só de doc o dono versiona pelo bloco do chat, sem WO. Você confere (inventário, `sha1sum`, diff), roda build e harness, commita e empurra; não reescreve, não escreve em doc (o achado vai no relatório) e não roda `/wrap`. Protocolo: `meta/CEREBRO-DETALHE.md` › «🧪 Método C — a forma da casa».

## Não faça sem pedir
- Não editar o `index.html` à mão (é gerado por `build.js`).
- Não **reescrever** os docs de curadoria (`CONTEXT`/`IDEAS`/`GLOSSARY`) — isso é raia do chat;
  aqui só **append** em `STATUS`/`DECISIONS`/`logs`.
- Não adicionar dependências ao produto.
- Não criar pasta vazia "para depois" (`meta/analises/`, `meta/specs/` nascem no primeiro uso).
