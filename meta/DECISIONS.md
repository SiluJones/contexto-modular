# Decisions — Kit de Contexto Universal

> Decisões formais com racional. Não apague — marque como superada se mudar.

---

## D-001 — Página única HTML autossuficiente, sem build
**Data:** durante o planejamento inicial
**Contexto:** o kit precisava ser hospedável e usável sem dor.
**Opções consideradas:**
- A) HTML único com tudo embutido — sem build, sem deps
- B) Stack React + build (Vite/Next) com componentes
- C) Stack vanilla + módulos JS separados servidos por servidor

**Decisão:** A — HTML único.

**Racional:** o kit é distribuído via GitHub Pages (estático). Build complica o deploy, adiciona ciclo dev. Componentes ajudariam manutenção, mas o ganho não compensa o custo. Vanilla com `<script>` único é o caminho mais honesto para o problema.

**Consequências previstas:**
- O arquivo cresce (~285KB ao fim) — aceitável.
- Refator se complica — mas o kit é pequeno o suficiente.

**Status:** ativa.

---

## D-002 — 17 nichos profundos + 1 custom
**Data:** durante o planejamento de cobertura
**Contexto:** quantos nichos prontos colocar?
**Opções consideradas:**
- A) 4-6 nichos super profundos
- B) 30+ nichos rasos cobrindo tudo
- C) 17 profundos + 1 construtor real (Custom)

**Decisão:** C.

**Racional:** profundidade > cobertura. Mas extensibilidade real importa para quem está fora do catálogo. Custom não como vazio cinza, mas como construtor de verdade.

**Consequências previstas:**
- Mais trabalho de produção de templates.
- Risco de algum nicho ficar raso por descuido — mitigado por revisão sistemática.

**Status:** ativa.

---

## D-003 — Hero distinto por nicho (não só cor)
**Data:** durante design do produto
**Contexto:** como diferenciar nichos visualmente sem ser cosmético?
**Opções consideradas:**
- A) Mesma estrutura, só troca de cor da paleta
- B) Variação de fonte por grupo, mantendo layout
- C) Hero block visualmente distinto na Home de cada nicho

**Decisão:** C, somado a B.

**Racional:** o domínio do usuário tem que aparecer no produto. Terminal para Dev faz sentir o terminal. Postits para Brainstorm. Scroll medieval para RPG. Não é decoração — é tom comunicado pelo visual.

**Consequências previstas:**
- 18 layouts de hero para fazer e manter.
- Risco de inconsistência — mitigado pela base CSS comum.

**Status:** ativa.

---

## D-004 — Templates com nomes profissionais
**Data:** durante produção dos templates
**Contexto:** evitar nomes infantis tipo "DEFINITIVO" ou "APRIMORADO".
**Decisão:** o nome do template é a função do arquivo. Padronização: `MAIÚSCULAS.md`. Sem qualificadores opinativos.

**Racional:** o usuário é adulto, sabe o que está baixando. Nome do arquivo é informação, não autopromoção.

**Status:** ativa.

---

## D-005 — Custom como construtor real
**Data:** durante design do nicho Custom
**Contexto:** o Custom virou esqueleto vazio na primeira versão. Insuficiente.
**Decisão:** Custom é um construtor com formulário. Define identidade, arquivos, comportamentos, prompts. Salva preset em `localStorage`.

**Racional:** extensibilidade verdadeira. Quem está fora dos 17 prontos consegue ter algo seu, e voltar a usar.

**Consequências previstas:**
- Lógica extra significativa no JS.
- UI específica do Custom.

**Status:** ativa.

---

## D-006 — Meta-doc em `meta/` usando estrutura do nicho Brainstorm
**Data:** durante consolidação do projeto
**Contexto:** o próprio kit é projeto que precisa de contexto. Como documentar?
**Opções consideradas:**
- A) `README.md` extenso, sem mais nada
- B) Pasta `docs/` com convenção própria
- C) Pasta `meta/` usando exatamente a estrutura do nicho Brainstorm

**Decisão:** C.

**Racional:** auto-referência. O kit aplicado a si mesmo. Funciona como prova de fogo do nicho Brainstorm e como demonstração de uso real. Os arquivos `TEMA.md`, `IDEAS.md`, `MAPA.md`, `FILTROS.md`, `STATUS.md`, `CHANGELOG.md`, `LOG-TEMPLATE.md` são exatamente os que o nicho Brainstorm gera.

**Status:** ativa.

---

## D-007 — A-F universais imutáveis; G+ específicos por nicho
**Data:** durante design dos prompts
**Contexto:** os prompts deveriam variar muito por nicho?
**Decisão:** o ciclo de vida de um projeto (setup, sessão início, sessão fim, migração) é o mesmo em todo domínio. A-F cobrem isso e ficam universais. Cada nicho adiciona G+ para tarefas só dele.

**Racional:** evita reescrever a mesma coisa 18 vezes e cria uma "gramática" comum que o usuário internaliza uma vez.

**Status:** ativa.

---

## D-008 — Theming via CSS variables + `[data-niche]`
**Data:** durante implementação
**Contexto:** como trocar cores e fontes sem repintar tudo via JS?
**Decisão:** definir todas as cores e famílias de fonte como CSS variables, sobrescritas por atributos `[data-niche]` e `[data-group]` no `<html>`.

**Racional:** o CSS faz o trabalho. JS só seta o atributo. Performance e simplicidade.

**Status:** ativa.

---

## D-009 — Persistência em `localStorage`, não servidor
**Data:** sempre foi assim
**Contexto:** onde guardar configurações e presets Custom?
**Decisão:** `localStorage`. Tudo local ao navegador do usuário.

**Racional:** privacidade absoluta + nenhuma infraestrutura. Custo zero, zero pegada.

**Consequências previstas:**
- Não funciona entre dispositivos sem exportar/importar manualmente.
- Não funciona em modo anônimo (limpa ao fechar).

**Status:** ativa. Possível complementar com export/import JSON em v1.1.

---

## D-010 — JSZip carregado via CDN sob demanda
**Data:** durante implementação dos downloads
**Contexto:** baixar templates em ZIP precisa de uma lib.
**Decisão:** JSZip carregado por CDN só quando o usuário clica em "baixar ZIP".

**Racional:** evita bloat na primeira carga. 99% dos usos do kit não precisam de ZIP.

**Status:** ativa.

---

## D-011 — Nichos sensíveis (saúde, finanças, direito) ficam fora dos prontos
**Data:** durante decisão de cobertura
**Contexto:** valeria ter um nicho de saúde, direito, finanças?
**Decisão:** não, ficam só como caso de uso de Custom.

**Racional:** são territórios onde um template pronto pode ser confundido com conselho profissional. Prefiro não dar essa abertura. Quem precisa, constrói no Custom — assume autoria, assume responsabilidade.

**Status:** ativa.

---

## D-012 — Fundação transversal: 6 princípios, CLAUDE.md separado, higiene

**Data:** 2026-05-29
**Status:** aceita
**Autor:** ambos (feedback do Claude/GameDataHub + análise + decisão do usuário)

### Contexto
Após o MVP (17 nichos + custom), o usuário trouxe o feedback massivo que um Claude gerou no projeto real GameDataHub (nicho dev), além de materiais de uso real do nicho design/cliente. Esse feedback evoluiu a estrutura de docs muito além do que o kit gerava: CLAUDE.md separado, princípio anti-concordância-automática, princípio anti-desperdício-de-tokens, filosofia rolante/estável/cresce com regras de higiene, ROADMAP/GLOSSARY, tabela de gatilhos. Decidiu-se refinar área por área; esta é a Etapa 0 (fundação), antes de tocar nos nichos um a um.

### Decisão
1. **Adicionar 2 princípios universais** (total 6): «Analisa antes de aceitar» e «Não desperdiça tokens». Os 4 antigos (direto, incerteza, trade-offs, captura ideias) foram reescritos mais ricos.
2. **Gerar CLAUDE.md** como artefato separado das Instruções, com toggle de abas. Instruções = núcleo denso (lido em todo turno); CLAUDE.md = comportamento completo (subido como arquivo, versionável).
3. **Estruturas base**: filosofia de arquivos, regras de higiene, tabela de gatilhos — refletidas no CLAUDE.md gerado.

### Alternativas consideradas
- **Fundir CLAUDE.md dentro das Instruções (como era)** — rejeitada: as Instruções são lidas em toda mensagem e ficariam caras/longas; e não dá para versionar/atualizar separado.
- **Só CLAUDE.md, sem núcleo nas Instruções** — rejeitada: arquivos de conhecimento podem não ser carregados (RAG sob demanda); o essencial precisa estar nas Instruções, que são garantidamente lidas.
- **Refazer todos os 18 nichos de uma vez** — rejeitada (foi justamente o erro de método do MVP): espalha o esforço, deixa cada nicho raso. Fundação primeiro, depois um nicho por vez.

### Fundamento técnico (pesquisa 2026-05-29)
- Instruções do Projeto: lidas inteiras em cada mensagem ("função em hot loop"); cada token custa para sempre.
- Project knowledge: usa RAG nos planos pagos (só carrega o relevante quando o acervo é grande); quando pequeno, entra inteiro. Fácil de atualizar trocando o arquivo.
- Conclusão: especialização, não redundância. Núcleo curto + arquivo completo.

### Definição de arquivos: núcleo + opcionais
- **Núcleo (7):** CLAUDE, CONTEXT, STATUS, DECISIONS, IDEAS, CHANGELOG, LOG-TEMPLATE.
- **Opcionais (3):** ROADMAP, GLOSSARY, BRIEFING/continuidade.
- Por que não fundir ROADMAP no IDEAS/STATUS: horizontes temporais distintos (plano em fases vs. brainstorm vs. agora). Fundir recriaria fonte-de-verdade-dupla. Mas como nem todo projeto tem plano de fases, ROADMAP é opcional.

### Consequências
- **Positivas:** comportamento do kit alinhado ao que o uso real provou ser superior; Instruções mais baratas em token; CLAUDE.md versionável; base pronta para aprofundar cada nicho.
- **Negativas:** mais um artefato para o usuário subir (CLAUDE.md) — mitigado: ctrl+A + arrastar resolve, e o ganho de qualidade compensa.
- **Pendente:** os nichos individuais ainda não foram aprofundados (Etapa 1+). A fundação prepara a máquina; cada nicho será lapidado com seu próprio feedback ao longo do tempo.

### Sobre a feature nativa "Pesquisar e referenciar conversas" (Opus 4.8)
Levantado pelo usuário. Análise: a feature cobre continuidade entre conversas suas, mas é sob demanda e por busca, limitada ao projeto, não persistente. O kit mantém diferencial em: portabilidade (arquivos vão pro Git, funcionam em qualquer conta), estrutura deliberada (decisão/ideia/estado separados), e controle do que entra no contexto. Vale continuar lapidando.

---

## D-013 — Refinamento área por área concluído: os 16 nichos no padrão de ouro

**Data:** 2026-05-30 · **Status:** marco atingido

### A decisão / o marco
Encerrar a fase de refinamento nicho por nicho. Os 16 nichos de conteúdo (8 sérios + 8 criativos) foram reconstruídos no padrão de ouro, cada um a partir de pesquisa de domínio própria (com citações), não só do feedback ou de conversas anteriores.

### Como foi conduzido
Ritual consistente por nicho: estudar o nicho atual + pesquisa web aprofundada do domínio (2-4 buscas) → projetar (núcleo enxuto + opcionais, behaviors derivados da pesquisa, prompts G-L das tarefas reais) → construir isolado em /home/claude → validar (node --check + balanceamento de tags + jsdom 17/17) → publicar + CHANGELOG/STATUS → commit no formato CMD Windows. Nunca publicado sem 17/17 nichos e 0 erros.

### Padrões que emergiram
- **Sérios:** ênfase em decisão/risco/premissa/método (dev, business, product, research...) com o arquivo-âncora guardando o "porquê".
- **Criativos:** ênfase em "explora/critica/orienta — o criador executa/decide". E, num subgrupo, o reconhecimento honesto dos limites do assistente como traço de design: music ("não ouço áudio"), cuisine ("não cozinho nem provo"), pixel/animation/comics ("não desenho/animo"). O assistente dá a leitura técnica; o sentido humano (ouvido, paladar, olho) decide.
- **brainstorm (o fechamento):** o nicho do próprio kit. Behavior-assinatura "espelho e contraponto, não eco" (anti-sycophancy) — fechando o sentido de toda a ferramenta: pensar COM a IA, não deixar a IA pensar por você.

### O que fica
- Funcionalidades transversais acumuladas: afixo nos downloads, seletor de SO, fix dos selects do topbar, fundação de 9 princípios, CLAUDE.md separado das Instruções.
- Pendências de consolidação (não-nicho): revisar README/PLANNING, revisar qualidade das Instruções geradas, i-N3 parte A (canal de atualização), i-N2 (dados pessoais), reagrupar narrative.
- custom permanece como gerador (sem aprofundamento, por design).

### Negativas / a vigiar
- Cada nicho foi lapidado com pesquisa, mas ainda não com uso real extenso. O refino verdadeiro continua com o feedback de quem usar cada um (como já previsto para game). Padrão de ouro é piso, não teto.

---

## D-014 — Arquitetura do Custom Inteligente: composição assistida, não fusão automática

**Data:** 2026-06-02 · **Status:** aprovada (a implementar)

### A decisão
Adicionar um SEGUNDO nicho de construção — o **Custom Inteligente** — mantendo o custom atual como **"Blank"** (página em branco, poder total). O Custom Inteligente compõe um nicho novo a partir da SELEÇÃO de nichos existentes, por **concatenação assistida e revisável** — NÃO por fusão automática opaca.

### Por que (o racional)
- O usuário testou o custom atual e o achou intimidante: é um formulário em branco, sem nenhum mecanismo de herdar templates/behaviors de outros nichos. Ele queria "apertar em mais de um nicho e as características se incorporarem".
- Pesquisa do padrão (presets/composição) e a lição do GitHub spec-kit: **"full replacement over inheritance — herança é complexa e frágil; composição deve ser explícita e revisável"**. Arrays concatenam (não se fundem mágico); conflitos precisam de detecção.
- Fusão automática geraria "Frankenstein" incoerente (4 STATUS.md, behaviors contraditórios). O usuário concordou em NÃO fazer o automático perigoso.

### Como (a estrutura aprovada)
1. **2 nichos de construção, não 3** (mais limpo): Custom (Blank) + Custom Inteligente.
2. Custom Inteligente abre com chips dos 16 nichos. Marcar importa o material (concatena contextFiles + behaviors + promptsExtra), editável.
3. **Dedup visível** dos arquivos repetidos (STATUS/LOG que todos têm) e behaviors parecidos.
4. **Sub-painel = granularidade, não mecânica nova:** "importar nicho inteiro" vs. "escolher peças item a item". Botão "escolher peças" por nicho. NÃO é uma terceira opção.
5. **Checagem de conflito (spec-kit-inspired):** avisar sobre behaviors contraditórios; sinalizar, não bloquear.
6. Cai no motor existente (mergeCustom + presets em localStorage).

### Alternativas consideradas
- **Fusão automática** — rejeitada (risco de Frankenstein; o usuário concordou).
- **Terceira opção separada para o sub-painel** — rejeitada (é só granularidade do mesmo fluxo; botão a mais bastaria).

### Risco / como saberemos
Baixo-médio. UI nova sobre motor existente. Fazer por partes (importação+dedup → sub-painel → checagem de conflito), validando jsdom 17/17 a cada passo. Sinal de sucesso: usuário consegue montar um nicho "dev + pixel" (caso real dele: ferramentas de Aseprite) sem recriar tudo do zero.

### Contexto de uso que motivou (do usuário)
Ele está fazendo ferramentas reais que se encaixam em **dev** como base, algumas com tempero de outro domínio: plugin de Figma (dev), assets Unity/Godot (dev, ou dev+game), plugins/extensão/script de Aseprite para pixel art em massa/procedural (dev + pixel — o caso perfeito para o Custom Inteligente), geração procedural de molduras/bordas (dev + pixel/design).

---

## D-015 — Protocolo de transferência entre conversas (contexto vs. RAG) — transversal

**Data:** 2026-06-03 · **Status:** aceita e implementada (v1.21.0)

### Contexto
O usuário levantou — com razão — uma lacuna grave de conhecimento que afetava o uso real do kit (e de qualquer projeto dele no Claude.ai): **não estava claro o que acontece com os arquivos quando se transfere um projeto para uma conversa nova.** A confusão concreta:
- Ele confiou que "o GitHub / os arquivos do Projeto" dariam continuidade 100% e que o assistente poderia editar o código a partir deles. Em projetos grandes isso NÃO é verdade.
- Risco real: alguns projetos dele podem ter sido corrompidos ao transferir confiando cegamente nos arquivos do Projeto em modo de busca (o assistente teria editado a partir de fragmentos).

### Fundamento técnico (pesquisa 2026-06-03, docs oficiais + práticas profissionais)
- **Conhecimento do Projeto tem dois modos automáticos** (Claude Help Center): *in-context* quando o total cabe na janela (arquivos INTEIROS, editáveis com fidelidade) e *RAG / "Modo de pesquisa"* quando o total se aproxima do limite (só FRAGMENTOS recuperados por relevância; capacidade expande ~10x). Há indicador visível na tela do Projeto. Volta a in-context se o conteúdo encolher.
- **Sincronização do GitHub é manual** ("Sync now"), só puxa nome+conteúdo do branch (sem histórico/PRs), e há relatos de quebrar silenciosamente — logo, o que está no GitHub pode estar atrasado em relação à cópia local; upload direto é mais fresco.
- **Anexo de conversa** é por sessão (não passa para a próxima), ocupa contexto a cada turno (custa token) e dá fidelidade total. Um arquivo gerado pelo próprio assistente dentro da conversa tem a mesma fidelidade pelo mesmo motivo (entra no histórico). Por isso a conversa original de desenvolvimento mantinha o index fiel sem anexar — ele nasceu ali.
- **Contexto não passa entre conversas a menos que esteja no conhecimento do Projeto** — continuidade de verdade exige o Projeto; o anexo é fidelidade na sessão ativa.
- **Enquadramento profissional** (context engineering 2025/26): a janela de contexto é como RAM (rápida, finita, zerada por sessão); arquivos externos são o disco (grandes, mas exigem recuperação). O método robusto de handoff é a "sumarização iterativa ancorada" (um doc de estado — intenção/decisões/ações/próximos passos — sempre atualizado) — que é o papel do nosso STATUS.

### Decisão
Adicionar um protocolo **transversal** (no `UPDATE_PROTOCOL`, portanto no CLAUDE.md de TODOS os nichos) e ensinar o usuário na própria UI:
1. **Seção "Transferência entre conversas"** no CLAUDE.md gerado, com: os dois modos; **regra dura anti-arquivo-falso** (nunca reconstruir a partir de fragmentos — pedir o anexo); onde colocar cada arquivo (leve→Projeto, preferindo upload direto; pesado/em-edição→anexo); comportamento do anexo; **handoff ao final** (dizer arquivo-por-arquivo onde colocar + montar um PROMPT DE INÍCIO); verificação de integridade.
2. **Seção "Contexto vs. RAG — e onde colocar cada arquivo"** na view *Tokens & Fluxos* (a parte que ensina o usuário), com tabela dos dois modos, regra de ouro e o enquadramento RAM/disco.

### Alternativas consideradas
- **Não documentar (deixar o usuário descobrir)** — rejeitada: foi exatamente a lacuna que pôs projetos em risco.
- **Mecanismo automático de "detectar modo e agir"** — fora de escopo do kit (o kit gera texto/instrução; quem decide o modo é o tamanho do conhecimento). Resolvido como regra de comportamento + ensino, não como código que checa o ambiente.

### Consequências
- Todos os nichos passam a instruir o assistente a fazer o handoff e a recusar reconstrução por fragmentos. Vale especialmente para dev/game (arquivos grandes).
- O usuário tem agora um critério visível (o rótulo "Modo de pesquisa") e uma regra de ouro.
- **A vigiar:** o usuário vai auditar projetos transferidos no passado para detectar corrupção por edição-via-fragmentos.

---

## D-016 — Mount + ferramenta de código no protocolo de transferência; diretrizes refinadas

**Data:** 2026-06-03 · **Status:** aceita e implementada (v1.22.0) · **parcialmente superada por D-018** (a alimentação do mount é por upload direto, NÃO pelo conector do GitHub)

### Contexto
Continuação da v1.21.0. Dois gatilhos do usuário: (a) ele trouxe **duas conversas** (`Tentativa_1.md` = meu raciocínio; `Analisada.md` = uma conversa de outro projeto, o de scraping) e apontou uma **divergência**: lá o assistente afirmava ler qualquer arquivo do Projeto inteiro pelo mount mesmo em RAG e "não precisar anexar"; aqui eu havia dito que o index "precisa ser anexado porque está em RAG". (b) Ele identificou **atrito entre diretrizes** — o "não desperdiçar tokens" empurrava o assistente a *inferir* um arquivo faltante em vez de pedir, e algumas conversas não pausavam ao receber um arquivo desatualizado, gerando arquivos inconsistentes (relato: "2 arquivos incompletos que se completavam").

### Verificação empírica (decisiva)
Rodei `ls /mnt/project/` e `cmp` nesta sessão: o `/mnt/project/` é um **mount** dos arquivos do Projeto; li o `index.html` **inteiro** (7700 linhas / 518.033 bytes, terminando em `</html>`, **byte-idêntico** ao v1.21.0) com o Projeto em **"Modo de pesquisa" (RAG)**. Logo: o RAG governa a injeção automática no chat e a busca por fragmentos; **não impede** a leitura completa pelo mount via ferramenta de código. O mount também **atualizou** no meio da conversa quando o usuário re-subiu os arquivos.

### Decisão
1. **Reconciliação (correção da v1.21.0):** o critério certo NÃO é "está em RAG?", é **"tenho o arquivo COMPLETO por algum canal?"**. Canais: Projeto in-context; **mount `/mnt/project/` (ferramenta de código) — lê inteiro mesmo em RAG**; anexo; ou gerado na conversa. Corrigida a seção de transferência (handoffComo) e a tela "Tokens & Fluxos", que conflavam os mecanismos.
2. **Caminho limpo para projetos com código/repo:** tudo no Projeto + ferramenta de código ligada → leitura/edição pelo mount, sem anexar. **Ritual de início** confere o mount; se faltar, o assistente pede para ligar a ferramenta antes de trabalhar. Multi-pasta (Next/Svelte): grosso no Projeto/mount, anexar só o arquivo da tarefa; limite de anexos **sem número fixo** (regra robusta independe do número exato, que já mudou).
3. **Diretrizes refinadas (BEHAVIORS_BASE 9 → 11):** P2 esclarecido (token em trabalho verificável = investimento; inferir arquivo falso = desperdício maior); P3 + "sem rodeios"; P8 + anti-inferir (faz o possível e pede o resto, nunca reconstrói); **P10 Cadência** (fases auditáveis, plano no ROADMAP/IDEAS/STATUS, sem fragmentar o trivial, sem afrouxar a regra de doc completo); **P11 Não regride nem mistura versões** (pausa e avisa se o arquivo recebido estiver desatualizado vs. o que o assistente gerou, ou internamente inconsistente).

### Alternativas consideradas
- **Manter "anexar por causa do RAG"** — rejeitada: é o erro factual que esta decisão corrige (provado pela leitura do mount em RAG).
- **Forçar a ferramenta de código por prompt** — impossível: o toggle é do usuário. Resolvido como (a) lembrete no prompt de início e (b) ritual em que o assistente checa e pede para ligar.
- **Limitar a orientação a "dev lê pelo mount; chat comum anexa"** — o usuário rejeitou a limitação: quis o caminho do mount como padrão, ativável sempre, sem incomodar os nichos que não precisam. Atendido (o caminho do mount é o recomendado; o anexo é o fallback do chat comum).

### Consequências
- Transferências de projetos com código (dev/game do usuário) ficam limpas: nada de anexar a cada vez; o assistente lê tudo do mount e só pede para ligar a ferramenta se faltar.
- As diretrizes deixam de colidir: pedir arquivo necessário ≠ desperdício; o assistente para de inferir e passa a pedir; e pausa diante de versão desatualizada.
- **A vigiar:** confirmar em uso real que o ritual de checar o mount não atrita com nichos sem ferramenta de código (deve ser inócuo — cai no fallback de anexo).

---

## D-017 — Refino das diretrizes (P8/P11), handoff multi-pasta e canal de atualização

**Data:** 2026-06-03 · **Status:** aceita e implementada (v1.23.0)

### Contexto
Antes de transferir para o Custom, o usuário levantou refinamentos finos (e pediu para eu analisar/validar, podendo discordar):
1. **P11 estava bruto demais.** "Pausa e avisa se receber arquivo desatualizado" podia gerar halts desnecessários — uma conversa interromperia um trabalho no meio para pedir atualização de algo que **já tem**. O caso real: a IA tinha a versão nova; a antiga estava nos arquivos do Projeto; bastava usar a nova.
2. **"Proibir inferir" (P8) era perigoso.** Se o usuário PEDIR para inferir/extrapolar, a diretriz entraria em conflito consigo mesma e com os princípios de token/redundância.
3. **Multi-pasta:** dúvida se o certo era anexar ou pôr no Projeto; e a experiência do usuário de que arquivos de mesmo nome em pastas diferentes "se sobrepõem".
4. **Atualizar projetos que já usam o Kit** sem quebrar a estrutura que a IA montou lá; e se valeria um feedback de volta.

### Verificação empírica (sem palpite)
`find /mnt/project`: o mount está **achatado** — todos os arquivos na raiz, **sem** `meta/`/`logs/`, mesmo o repo do GitHub tendo `meta/`. O `index.html` v1.22.0 está no mount (GitHub alimentando). Com uploads diretos + GitHub **duplicados**, não dá para isolar se o GitHub achata subpastas ou se vejo o upload direto. Conclusão honesta: o achatamento que **observo** torna provável a colisão de nomes iguais; para confirmar o comportamento do GitHub-com-subpastas, é preciso um **teste limpo** (remover uploads diretos, deixar só GitHub, conversa nova, `ls -R`).

### Decisão
1. **P11 reformulado:** "usa sempre a versão mais recente que tem à vista; se a que gerou/recebeu nesta conversa for mais nova que a do Projeto/mount, usa a sua e avisa em uma linha — **sem parar**; só PARA e pede quando **não tem** a versão que a tarefa exige; nunca interrompe trabalho no meio por algo que já possui; nunca costura pedaço novo em arquivo velho". (Salvo-conduto para usar o que já tem; pare-e-peça só quando falta.)
2. **P8 escopado:** a regra é contra **inventar silenciosamente** um arquivo que deveria ter; **exceção:** inferência PEDIDA pelo usuário é permitida (transparente, como inferência). Não colide com pedido explícito nem com o P2.
3. **Handoff:** o assistente **mapeia a estrutura do mount no início** e informa o usuário (resolve o "não sei o que passar" do Svelte). Multi-pasta = tudo no Projeto/mount; anexar é último recurso; aviso sobre colisão de nomes iguais (prefixo de pasta resolve).
4. **Canal de atualização (i-N3) reforçado:** ao integrar atualização do sistema num projeto montado, preservar a estrutura existente, adaptar só o universal/transversal, e **listar o que muda antes de mudar**. **Feedback opcional** (só sob pedido) — para não sobrecarregar a conversa que recebe a atualização. O usuário prefere trazer os `.md` de feedback manualmente para cá; alinhado.

### Alternativas consideradas
- **Manter P11 "pausa se desatualizado"** — rejeitada (gera halts no meio do trabalho; o usuário apontou o risco do "monstro").
- **Manter "nunca inferir" absoluto** — rejeitada (conflita com inferência pedida).
- **Anexar arquivos multi-pasta** — rejeitada como padrão (o caminho limpo é Projeto + mount; anexo é fallback do chat sem ferramenta).
- **Relatório de feedback automático na conversa que atualiza** — rejeitada como padrão (sobrecarga); virou opcional sob pedido.

### Consequências
- As diretrizes deixam de se chocar entre si (token × pedir arquivo × inferir × versão).
- Projetos multi-pasta ficam viáveis sem o usuário saber a estrutura (a IA mapeia).
- **Pendente (teste limpo):** confirmar se o GitHub preserva subpastas no mount — exige conversa só-GitHub. Até lá, prefixo de pasta é a aposta segura para nomes iguais.

---

## D-018 — O mount `/mnt/project/` é alimentado por upload direto, NÃO pelo conector do GitHub
**Data:** 2026-06-04 · **Status:** ativa (supersede a parte de D-016 sobre alimentação do mount) · **orientação GERADA pelo kit corrigida na v1.28.0** (CLAUDE.md gerado + tela "Tokens & Fluxos": só upload direto popula o mount, achatado; conector do GitHub = só busca/RAG)

### Contexto
Desde a v1.22.0 (D-016) assumimos "tudo no Projeto + ligar a ferramenta de código → leio os arquivos inteiros pelo mount". Mas aquela verificação foi feita com **uploads diretos presentes**, confundindo a causa. D-017/v1.23.0 já anotava o mount **achatado** e recomendava um **teste limpo** (só-GitHub) para isolar.

### Experimento (controlado, dois estados — prints do usuário)
- **Estado 1 — só o conector GitHub** ("SiluJones/kit-contexto", Modo de pesquisa/RAG, 12% da capacidade): `ls -R /mnt/project/` → **VAZIO** (0 arquivos).
- **Estado 2 — uploads diretos dos `.md`** no Projeto: `/mnt/project/` → **POPULADO** (15 arquivos), **achatado** (sem subpastas, mesmo o repo do GitHub tendo `meta/`/`logs/`). Confirmado lendo o `index.html` completo (523.307 bytes) pelo mount.

### Decisão / conclusão
- O **conector do GitHub alimenta o RAG / Conhecimento do Projeto** (busca semântica funciona; os caminhos de subpasta `meta/`, `logs/` aparecem na busca) **mas NÃO alimenta o mount `/mnt/project/`**.
- **Só o upload direto** de arquivos no Projeto popula o mount — e eles chegam **achatados** (o upload não carrega estrutura de pasta).
- O **RAG não bloqueia** a leitura pelo mount: um arquivo que ESTÁ no mount é lido inteiro, RAG ou não. O que estava errado era a **inferência** de que o conector do GitHub populava o mount.

### Corrige
A conclusão de **D-016** (e as notas da v1.22.0/v1.23.0) de que "tudo no Projeto + ferramenta de código → mount". Isso vale para arquivos **subidos direto**; via conector do GitHub, eles ficam **só no RAG**. A observação empírica de D-016 (ler o index pelo mount em RAG) continua correta — mas porque o index estava lá por **upload direto**, não pelo conector.

### Consequências
- **Dogfooding:** para eu ler/editar o `index.html` (e os `.md`) pelo mount, o usuário sobe os arquivos **direto** no Projeto, sem depender do conector do GitHub. (GitHub segue ótimo para versão/hospedagem e para a busca por RAG.)
- **Colisão de nomes:** mount achatado → nomes iguais em pastas diferentes colidem; diferenciar com prefixo de pasta ou confiar no mapa que a IA faz no início.
- **Pendência gerada:** a orientação de mount/RAG/anexo **gerada pelo kit** (CLAUDE.md / tela "Tokens & Fluxos") ainda diz "tudo no Projeto + ferramenta de código → mount", impreciso para projetos conectados via GitHub — corrigir num passe dedicado (muda conteúdo em todos os nichos; re-validar 18/18). Anotado no STATUS.

### A vigiar
Se o usuário sincronizar muitos arquivos via GitHub mas precisar deles no mount, lembrar de subir direto os que serão editados/lidos inteiros.


---

## D-019 — Unificar os dois construtores num só card Custom (composição + construção na mesma tela)

**Data:** 2026-06-07 · **Status:** aceita e implementada (v1.26.0) · **supersede a parte de D-014** sobre "2 nichos de construção"

### Contexto
A D-014 definiu 2 cards de construção: `custom` (Blank) e `customSmart` (Inteligente). Em teste de navegador, o usuário apontou um atrito real: para reusar um nicho salvo ele tinha que entrar no Inteligente, marcar qualquer nicho e importar só para revelar o dropdown de presets do builder; e **não havia caminho do builder de volta para o Inteligente** a não ser sair do custom e voltar para "recarregar". Os dois construtores serem "mutuamente exclusivos em espaço" tornava o fluxo confuso.

### A decisão
**Fundir os dois construtores em UM card `custom`.** A tela do construtor passa a ter, de cima para baixo: (1) a seção "Compor a partir de nichos prontos" (os chips dos 16 nichos, antes o Inteligente) e (2) o "Custom Builder" (identidade, arquivos, comportamentos, prompts, presets). Importar pelos chips **preenche o builder na mesma tela**, sem trocar de view. O nicho `customSmart` foi removido (objeto, CSS de tema, hero, branch de roteamento, função `renderSmartCustomForm`). Contagem de nichos: **18 → 17**.

### Por que (o racional)
- Resolve o atrito apontado: composição e construção ficam juntas; some o "beco sem saída" builder→inteligente.
- "Um abaixo do outro" foi a preferência explícita do usuário (alternativa aceitável seria botões de alternância; a fusão é mais simples e definitiva).
- O Inteligente virou uma **seção** (o chip composer no topo), não um card separado — menos superfície, menos confusão.

### Como (implementação)
- `renderSmartCustomForm` → dividido em `composerSectionHTML()` (markup dos chips + granularidade) + `wireComposer()` (handlers) + `refreshComposer()` (re-render só de `#g-composer`). `renderCustomForm` passou a renderizar o composer no topo e chamar `wireComposer()`.
- `composeFromNiches(niches)` ganhou 2º parâmetro `sel` (granularidade — ver D-014 item 4, agora entregue: "escolher peças" por nicho).
- Removido tudo de `customSmart`. `getCurrentNiche` já usava `raw.isBuilder` (genérico) — sem efeito colateral.
- Testes atualizados: `validate-compose/conflict/reuse` passaram a usar `setNiche("custom")`; `validate-switch` virou "transições + coexistência (chips e builder juntos no custom)"; contagem esperada 18 → 17.

### Alternativas consideradas
- **Manter 2 cards com botões de alternância** entre eles — rejeitada: ainda são duas telas; a fusão é mais simples e elimina a navegação.
- **Manter 2 cards e só adicionar cross-links** — rejeitada pelo mesmo motivo.

### Consequências
- Fluxo do Custom muito mais direto; o atalho "Nichos salvos" na barra superior (mesma sessão) complementa o acesso a presets.
- **A vigiar:** o card único acumula muita coisa numa tela (composer + builder). Se ficar longo demais, considerar recolher o composer por padrão. Por ora, em teste, ficou aceitável.

---

## D-020 — Princípio P12: higiene ao encolher arquivos-chave

**Data:** 2026-06-07 · **Status:** aceita; **ativa para o nosso projeto**; **propagada para a ferramenta (v1.27.0)** — é o 12º item de `BEHAVIORS_BASE`

### Contexto
Ao longo do projeto, vários arquivos-chave são reescritos/encolhidos entre sessões (CONTEXT, STATUS, DECISIONS, CHANGELOG, IDEAS, ROADMAP). O risco real: uma reescrita "enxugar" e **perder conteúdo único** sem ninguém perceber. O usuário pediu uma diretriz explícita contra isso — **tanto para o nosso projeto quanto para a ferramenta** (o kit, que gera os docs de outros projetos).

### A decisão (o princípio)
> **Ao reescrever/encolher qualquer arquivo-chave (CONTEXT, STATUS, DECISIONS, CHANGELOG, IDEAS, ROADMAP), informar explicitamente o que saiu e para onde foi (ou que é redundante/obsoleto); nunca encolher sem justificar item a item, e conferir que nada único se perdeu do conjunto.**

Na prática: cada reescrita abre com uma nota "Mudanças nesta revisão" listando o que mudou/saiu/por quê (e para onde foi). É o que esta própria leva de docs faz.

### Escopo / estado
- **Nosso projeto (governança):** ativo já — registrado no CLAUDE.md (como P12 das regras de trabalho) e no CONTEXT.md. Esta entrega de docs o aplica.
- **A ferramenta (feito, v1.27.0):** virou o **12º item de `BEHAVIORS_BASE`** (id `shrink_hygiene`) no `index.html`, aparecendo no CLAUDE.md gerado de TODOS os nichos (e como bullet curto nas Instruções, via `shortDef`). Re-validado 17/17, 0 erros. Ver CHANGELOG v1.27.0.

### Relação com diretrizes existentes
Complementa P8 ("não inventa o que falta") e as regras de higiene ("DECISIONS/CHANGELOG/IDEAS só crescem"; "STATUS é só o agora"). P8 protege contra **inventar**; P12 protege contra **perder** ao encolher.

### Nota relacionada — rigor em pesquisa + refutação → **resolvida em D-021**
O usuário perguntou se já há diretriz para o Claude **pesquisar/aprender sobre a ideia ou solicitação** não só para refinar de forma profissional, mas também para **refutar e criticar** com base no sentido e na experiência de outros. Era a i-N17. **Decidida na v1.27.0 (ver D-021):** virou um princípio próprio (P13, `research_refute`), em vez de só reforçar P1/P7.

---

## D-021 — Princípio P13: pesquisa para refinar E para refutar (decide a i-N17)

**Data:** 2026-06-07 · **Status:** aceita; **propagada para a ferramenta (v1.27.0)** — é o 13º item de `BEHAVIORS_BASE`

### Contexto
Vinha da nota relacionada de D-020 e da i-N17: o usuário queria explícito o ângulo de **pesquisar a experiência de outros para refutar/criticar** uma ideia, não apenas para refiná-la. A questão a decidir era de forma, não de mérito: **reforçar P1/P7 (opção a)** ou **criar um princípio próprio (opção b)**.

### A decisão
Optou-se pela **(b) — princípio próprio, P13** (`research_refute`):

> **Pesquisa a experiência de outros (casos reais, post-mortems, críticas, convenções) não só para refinar a proposta, mas para REFUTÁ-LA quando a evidência aponta contra. Procura ativamente onde a ideia já falhou para os outros — não só o que a apoia — e traz o contraponto fundamentado na prática alheia, não apenas na própria análise. Não conclui "parece bom" sem antes confrontar a proposta com o que o mundo já tentou no assunto.**

### Racional (por que um princípio próprio, e não reforço de P1/P7)
- O ângulo cruza vários princípios sem ser nenhum: P1 é **ter posição** (analisar antes de aceitar); P7 é **estudar o domínio antes de estruturar**; P5 é **apresentar o contra-argumento**. P13 é o vetor que falta: ir **buscar fora** o contra-argumento, com lastro na experiência de terceiros — distinto de P5, que é argumentar a partir do próprio raciocínio. Diluído dentro de P1/P7, esse "ir refutar com base na prática alheia" se perde.
- Custo de errar é baixo e simétrico: se o usuário preferir a opção (a), reverter é mudança de **uma linha** (tirar o 13º item e, querendo, anexar uma frase a P7).

### Contra-argumento considerado (P5/P13 aplicados à própria decisão)
`BEHAVIORS_BASE` é a "gramática" do kit e há valor em mantê-la enxuta/conservadora — cada princípio novo é exibido no CLAUDE.md de todos os 17 nichos e compete por atenção do leitor. Um risco real de catálogos de princípios é a inflação (muitos itens → ninguém lê). Pesa contra criar P13; mas o ganho de tornar explícito um comportamento que o usuário valoriza e que hoje fica implícito superou, e a reversão é barata.

### Escopo / estado
- **A ferramenta (feito, v1.27.0):** 13º item de `BEHAVIORS_BASE` (id `research_refute`), renderizado em `buildInstr` (curto) e `buildClaudeMd` (`### N.` + def longa). Re-validado 17/17, 0 erros.
- **Nosso projeto (governança):** vale por tabela — adotamos os princípios universais do kit; registrado no CLAUDE.md/CONTEXT como P13.
- **i-N17:** marcada **concluída** em IDEAS (status muda, não apaga).

---

## D-022 — Lote de diretrizes do CLAUDE.md gerado fechado (i-N18 a i-N22): escopo e redação

**Data:** 2026-06-11 · **Status:** aceita; **embutida na ferramenta (v1.28.0)**, junto com a correção mount/RAG (D-018) — re-validado 17/17, com checagens de conteúdo novas no harness

### Contexto
Os primeiros pilotos reais (game design, pixel art, enredo, música, dev, design visual) geraram cinco propostas de diretriz (i-N18 a i-N22). Nesta data o usuário validou o lote, com ajustes de escopo. Esta entrada congela as decisões para a passada de código não reabrir a discussão.

### As decisões
1. **FlatDrop NÃO é padrão — detecção automática (i-N18).** Nem todo projeto usa o FlatDrop; o assistente não pode travar pela ausência do manifesto. Diretriz condicional: ao mapear o mount, verificar se existe `_MANIFEST.md`; **se existe**, é a fonte de verdade de nomes/estrutura (sufixo `__pasta` = colisão; referir-se e **entregar sempre pelo nome real**; aproveitar para entender a estrutura do projeto); **se não existe**, seguir normal — nunca travar, pedir ou estranhar. O FlatDrop **filtra** o upload (tipos que o Projeto não aceita, como imagens; ignorados fixos planejados `node_modules/`, `venv/`, `.git/`; `.gitignore` opcional): **ausência de arquivo pode ser deliberada, não erro**; se algo necessário faltar, vale P8 (pedir, não assumir).
2. **i-N19 = refino de P8, não P14.** "STATUS é pista, não fato": antes de repetir uma pendência do STATUS, conferir o estado real (mount/arquivos); então (a) confirmar que falta de fato, ou (b) constatar feito e **atualizar o STATUS** — nunca só ecoar o texto velho. Entra como refino na redação de P8 + nota no `UPDATE_PROTOCOL`.
3. **Commit: 3 linhas, listando arquivos (i-N20).** Padrão = `git add` com os **arquivos listados**; o assistente **pode** usar `git add .` a critério quando o conjunto é pequeno e a árvore é conhecida/limpa. `add` / `commit` / `push` em **linhas separadas**; mensagem **sem acentos** (CMD).
4. **Feedback inclui desvios estruturais; piloto tem autonomia; triagem em 3 destinos (i-N21).** Feedback não é só menção em conversa: diretriz adicionada ao CLAUDE do piloto, `.md` novo, estrutura de `.md` alterada ou template dispensado — tudo é **desvio registrado** (DECISIONS do piloto + seção «Feedback para o Kit» no IDEAS). **Sem pré-aprovação do kit** para o piloto criar/testar um `.md` novo (pré-aprovação = gargalo que mata o sinal da fase de validação); o material vem ao kit quando o usuário quiser — inclusive subindo o arquivo no projeto do kit para análise. No kit, **triagem em 3 destinos**: (1) absorver no template base do nicho; (2) virar módulo opcional do grupo; (3) ficar específico do projeto (registrado, **não generaliza**). Dispensa de um `.md` quase sempre é (3); só vira mudança de base se o padrão se repetir no lote.
5. **Válvula de desvio registrado aprovada (i-N22).** Texto aprovado como está (ver i-N22): templates são **ponto de partida, não contrato**; adaptar é permitido; o erro é desviar **sem registrar**; não duplicar o que a estrutura já cobre.

### Por quê (compacto)
Pilotos são a **fase de validação**; rigidez agora gera resistência e perda de sinal (i-N22). Diretrizes condicionais e auto-detectáveis evitam que o kit imponha ferramentas (FlatDrop) que nem todo projeto usa. A triagem protege contra generalizar cedo demais (risco medido: doc gerado por LLM piorou sucesso em 5/8 cenários por duplicação) e contra remover do template o que só UM projeto dispensou.

### Pendência
~~Redigir o texto final curto de cada diretriz dentro do `index.html`, embutir, re-validar 17/17.~~ **Feita (v1.28.0):** i-N18 → item novo no `handoffComo`; i-N19 → def do P8 + bullet na seção dedicada; i-N20 → `commitIntro` (a parte universal das 3 linhas migrou da nota condicional para o intro incondicional); i-N21 → linha nova em `TRIGGERS_BASE`; i-N22 → regra nova em `HYGIENE_RULES`. Os itens de template do pixel (i-N23) seguem **fora** — aguardam o lote dos pilotos fechar.

---

## D-023 — O kit DESENVOLVE, não só documenta (fase 1: escritor e game design) + IDEAS universal

**Data:** 2026-06-12 · **Status:** aceita; **embutida (v1.29.0)** · Origem: ideia-260612 + guia do escritor + pesquisa P13

### Contexto
Pilotos mostraram dois problemas: (a) nichos de produção tratados como "suporte" — o usuário quer que, como no dev, o kit **crie** (escreva capítulos, construa o jogo); (b) inconsistência: todos os nichos referenciam IDEAS (gatilhos/P9/higiene) mas só 2 tinham o template — assistentes reportavam "faltou o IDEAS.md".

### Decisões
1. **IDEAS universal por injeção** (`UNIVERSAL_IDEAS_TPL` via `normNiche`, sem duplicar dev/brainstorm) + regra no CLAUDE.md gerado: arquivo referenciado inexistente → **criar na primeira necessidade** (não é erro). O template já nasce com a seção «Feedback para o Kit» (fecha o ciclo da i-N21).
2. **Narrativa escreve sob direção.** Conciliação explícita: o guia alerta "não deixe a IA escrever por você" e a pesquisa confirma (homogeneização de voz no uso PASSIVO); o pedido do usuário é escrita **dirigida**. A diferença que torna ambos verdadeiros: direção do autor + ancoragem na bíblia (VOZ/PERSONAGENS/CONTINUIDADE) + entrega como rascunho/opções + [HIPÓTESE] no inventado + vigilância de drift. A convention antiga ("não escreve a obra") foi REESCRITA — mantê-la contradiria o behavior novo. Kishōtenketsu entra como repertório de 1ª ordem para LN/WN (fractal; ketsu adiado = gancho serial).
3. **Game design cria o jogo** (`builds_game`): designer + desenvolvedor + programador; protótipo mínimo antes de sistema; práticas de dev quando é código. **ROTEIRO.md** vira a casa da narrativa cena a cena (feedback literal do piloto), com **AGUARDANDO DESIGN** como estado de sincronia entre frentes (ponte para i-N24).
4. **Extensão futura:** o mesmo padrão "desenvolve" vale para HQ, RPG de mesa e animação (produção textual) — fica no ROADMAP, aplicado quando os pilotos derem o sinal. Música = i-N25 (avaliar criação completa: letra/estilo/prompts p/ Suno).

### Alternativas rejeitadas
- Manter narrative só como suporte (contraria o uso real e o pedido); behavior de escrita SEM reescrever a convention (CLAUDE.md autocontraditório); IDEAS por template copiado em cada nicho (15 duplicações para manter — injeção é 1 fonte).

---

## D-024 — HUB de grupo como switch (i-N24) + Instruções enxutas

**Data:** 2026-06-12 · **Status:** aceita; **embutida (v1.30.0)** · Origem: usuário aceitou a estrutura do HUB e levantou o tamanho das Instruções

### Decisões
1. **HUB vira switch, não custom de grupo.** Toggle universal "Projeto em grupo?" (injetado via `normNiche`, igual ao IDEAS): ligado, adiciona a seção HUB ao CLAUDE.md gerado + 1 linha no ritual das Instruções + o `HUB.md` (`UNIVERSAL_HUB_TPL`, genérico) aos templates/zip (via `effectiveFiles`). Desligado: opt-in puro, nada aparece (round-trip no harness). O "custom de grupo" foi **descartado** (faria o mesmo que canal de atualização + a seção embutida, com mais código).
2. **Instruções enxutas.** As Instruções são lidas em TODA mensagem; o CLAUDE.md é a versão completa. Os 13 princípios universais (genéricos, idênticos em todo nicho) eram 13 bullets repetidos — agora são **uma linha de nomes** ("definição completa no CLAUDE.md"). Os behaviors de nicho seguem em bullets (diferenciam o projeto). Redução medida: −27% (6193→4503 média). Trava nova: **teto de 6500 caracteres** por Instrução no harness, para não re-inchar quando vierem novos princípios.

### Alternativas rejeitadas
- HUB como nicho/custom separado (redundante); manter os 13 universais por extenso nas Instruções (contraria o design "Instruções = essencial; CLAUDE.md = completo" e o peso por mensagem); cortar princípios de verdade (perde-se conteúdo — a compressão preserva tudo, só muda a forma).

### Nota — cosmético adiado
**Reagrupar `narrative`** (Fase 3) NÃO foi feito: o campo `group:` é tema visual do card (serif/literary/digital → branding), não categoria de exibição; o intuito do item ("group literary → tema criativo") está ambíguo. Aguarda o usuário esclarecer o que quer reagrupar antes de qualquer mudança cosmética. README/PLANNING seguem para depois (pitch mudou com "kit desenvolve").

---

## D-025 — Página construtora do HUB + responsabilidade no bloco da frente (não em 4ª seção)

**Data:** 2026-06-13 · **Status:** aceita; **embutida (v1.31.0)** · Origem: ideia-260613

### Decisões
1. **Página dedicada "06 · HUB"** (group-level, independente do nicho atual): construtor de frentes (nicho + nome + responsável por), com adicionar/remover/reordenar, preview ao vivo e download. Estado em `STATE.hub`, persistido em chave própria (`LS_HUB`) — o HUB é do GRUPO, não de um projeto. `buildHub()` gera o `HUB.md` populado.
2. **Responsabilidade fica no bloco da frente (seção 2), não numa 4ª seção.** O usuário cogitou uma seção própria; preferiu-se a linha "Responsável por" dentro de cada frente porque (a) uma seção à parte duplicaria a Visão e o mapa de donos (D3); (b) "uma fonte de verdade" é princípio do kit. D3 passou a **apontar** para essa linha. O comportamento dinâmico que o usuário quer (cada conversa atualiza para as outras frentes) é exatamente o que a linha + o gatilho de atualização do HUB já entregam. Reversível: virar 4ª seção é mudança localizada se ele preferir.
3. **HUB.md sai do download por-nicho** (`effectiveFiles` deixa de injetá-lo): senão cada nicho geraria um HUB genérico repetido. Vem só da página HUB. O switch "Projeto em grupo?" segue adicionando a seção de instruções do HUB ao CLAUDE.md (texto reaponta para a página).
4. **Sem "identificador de tokens" por frente:** cogitado na ideia, mas não há mecanismo desse tipo no kit nem necessidade (HUB é documento, não orçamento de runtime). Nada adicionado — registrado para não reabrir.

### Alternativas rejeitadas
- 4ª seção de responsabilidade (duplicação); HUB.md em cada nicho (repetição); HUB embutido na página de um nicho específico (o HUB é group-level, merece página própria).

---

## D-026 — HUB inspirado no CANON.md (Cânone Central + códigos + precedência) + diretriz de Instruções + log técnico

**Data:** 2026-06-13 · **Status:** aceita; **embutida (v1.32.0)** · Origem: erro-260613 + ideia-260613_-_2 + o CANON.md que o projeto em grupo (CINZEIRO) montou sozinho

### Contexto
O piloto em grupo, usando o HUB, evoluiu por conta própria um `CANON.md` mais maduro que o template do kit: identificadores de área (`[GAME]`/`[ART]`/…), uma seção **Cânone Central** de fatos travados, princípios de precedência e tarefas com `[ORIGEM-ID]`. É o loop de feedback (i-N21/i-N22) entregando uma versão melhor — que volta para o kit.

### Decisões
1. **HUB absorve o CANON.md (genérico, não o conteúdo do jogo):** `buildHub` passa a gerar tabela de **identificadores das áreas** (código por frente, opcional, derivado do nome se vazio), seção **Cânone Central** (fatos travados — nomes/identidade/dimensões/marcos), diretriz **D4 "Cânone Central tem precedência"** (mudança exige aprovação do usuário) e caixa de entrada no formato **`[ORIGEM-NNN]`** com refutação `[REFUTACAO-ID]`.
2. **Construtor por botões + estilo do kit:** fileira de chips dos 16 nichos (clicar adiciona uma frente, estilo "add"; o select por linha fica para trocar/editar). `<select>` e campos (código/nome/responsabilidade) passam a usar o visual padrão do kit (resolve a inconsistência apontada nos prints). O código entrou como campo curto opcional por linha.
3. **Diretriz de personalização das Instruções:** o CLAUDE.md gerado autoriza o assistente a adaptar as Instruções do Projeto a cada projeto (encurtar/trocar/remover/acrescentar), respeitando o teto de caracteres e registrando o desvio. É a i-N22 aplicada às Instruções — atende o pedido do usuário.
4. **Log técnico no game (responde ao erro-260613):** LOG-TEMPLATE do nicho game ganha `## Código / build` (removível se o projeto é só design). O erro mostrou a válvula funcionando (o Fando preservou sua seção `## Código`); a causa de fundo era o log do game não prever trabalho de código. Fix aplicado só ao game (dev já registra código em Feito/Bugs; demais nichos não precisam).

### Cosmético adiado / não feito
- **HUB com "entrada própria" tipo nicho (TROCAR):** mantido o modelo atual (página dedicada 06 + toggle "Projeto em grupo?" por projeto). O toggle tem função real — marcar cada projeto do grupo para o CLAUDE.md dele ganhar a seção do HUB; transformá-lo num "nicho" traria retrabalho sem ganho claro. Reabrir se o uso mostrar atrito.

### Alternativas rejeitadas
- Copiar o conteúdo específico do jogo (Vasha/#C84800) para o template (seria conteúdo, não estrutura); manter o HUB sem Cânone Central (perderia a maior contribuição do piloto); log técnico genérico em todos os nichos (bloat para cozinha/música/etc.).

---

## D-027 — Códigos de área do HUB: curados + variador de duplicata

**Data:** 2026-06-14 · **Status:** aceita; **embutida (v1.33.0)** · Origem: ideia-260613_-_3

### Decisão
O código de cada frente no HUB passou a ter um **default curado por nicho** (`NICHE_CODE`: DEV, GAME, PIXEL, NARR, SOM, HQ…) em vez de derivar das 4 primeiras letras (que dava "DESE" para Desenvolvedor). Quando o mesmo código-base repete, ganha **variador numérico** (DEV0, DEV1, DEV2); código único fica sem sufixo. O campo "código" por linha continua sobrescrevendo. Implementação: `baseCode(f)` (code explícito → mapa do nicho → derivado do nome) + `computeCodes(frentes)` (aplica o sufixo só em duplicatas); `buildHub` calcula os códigos uma vez e usa por índice.

### Nota estratégica (do mesmo arquivo de respostas — NÃO é decisão ainda, é direção)
O usuário sinalizou que o **refator modular (i-N13)** lhe parece boa ideia, com a ressalva da preocupação de quebrar a ferramenta no processo. Motivação nova e forte: o refator abre **i18n** — trocar UI e dados de template para outros idiomas de forma prática e auditável — incluindo a possibilidade de **idioma misto** (ex.: templates/metas/código/comentários em inglês profissional, enquanto a UI do kit e a conversa do Claude no projeto seguem no idioma do usuário). Atrativo para uso por terceiros / portfólio. Capturado em IDEAS (i-N13 expandido + i-N26). Sem código até decisão explícita.

---

## D-028 — Refator modular: index.html gerado de src/ via build.js

**Data:** 2026-06-21 · **Status:** aceita; **embutida (v1.34.0)** · Origem: i-N13 + decisão do usuário

### Decisão
O `index.html` na raiz deixou de ser editado à mão e passou a ser **gerado** por `node build.js` a partir de dois componentes: `src/index.template.html` (casco com UI + lógica, sem dados de nicho) e `src/niches/<id>.js` (17 módulos, um por nicho). O `build-manifest.json` registra a ordem de montagem. A saída é byte-idêntica à v1.33.0 com tudo desligado. O build é ferramenta **do dev** (não do usuário final) — o produto continua sendo **1 arquivo único sem build no lado do usuário** (preserva D-001). Comitar sem rodar `node build.js` + harness 17/17 é proibido pelo CLAUDE.md do projeto.

### Consequências
- Editar um nicho = editar `src/niches/<id>.js` e rodar `node build.js`. Nunca editar o `index.html` diretamente.
- O harness (`validate.js index.html`) continua sendo a rede de segurança obrigatória.
- Abre caminho para i18n (i-N13/i-N26): cada módulo de nicho pode ter versões por idioma sem tocar o casco.

---

## D-029 — Cérebro renomeado: CLAUDE.md → CEREBRO.md (em todos os projetos gerados)

**Data:** 2026-06-21 · **Status:** aceita; **embutida (v1.34.0)** · Origem: spec 2026-06-20

### Decisão
O arquivo do "cérebro" gerado pelo kit (comportamento do assistente, antes chamado `CLAUDE.md`) passa a se chamar **`CEREBRO.md`** em todos os projetos gerados, sempre — não condicional. A função interna `buildClaudeMd()` mantém o nome (renomear quebraria chamadas internas), mas o download e todas as referências visíveis (UI, templates, triggers, behaviors, harness) apontam para `CEREBRO.md`.

### Por quê
O nome `CLAUDE.md` é convenção do **Claude Code** (CLI) para o arquivo-raiz de instruções do projeto de desenvolvimento. Usar o mesmo nome para o cérebro gerado causava colisão semântica: o usuário não sabia qual dos dois estava lendo, e o Claude Code poderia confundir o arquivo do kit com as instruções do repositório. Liberar `CLAUDE.md` resolve a ambiguidade definitivamente.

### Consequências
- Projetos existentes que já têm `CLAUDE.md` como cérebro precisam renomear o arquivo no Projeto do Claude.ai — mudança pontual, sem perda de conteúdo.
- O `CLAUDE.md` da raiz do repositório `contexto-modular` (lido pelo Claude Code) continua com esse nome — não é afetado.

---

## D-030 — Atualização de doc por spec para o Claude Code (curadoria-delta)

**Decisão.** Além do fluxo "o chat entrega o arquivo INTEIRO" (que **continua valendo** para reescritas de fundo/voz/reestruturação), o chat pode entregar uma **spec curta** em `meta/specs/` que descreve uma **edição cirúrgica** de um doc de curadoria (ROADMAP/CONTEXT/IDEAS/CHANGELOG): com o **texto exato a inserir/alterar** e **âncoras semânticas** (seção/título, nunca número de linha). O Code aplica no repo.

**Por quê.** (1) **Token/truncamento:** uma spec é muito menor que regerar um arquivo grande, e elimina o risco de a regeneração truncar no meio — risco real (em jun/26 surgiram duas cópias paralelas do CONTEXT por causa disso). (2) **Auditável:** o `git diff` mostra exatamente o que mudou — mais seguro para a higiene P12 do que confiar que uma regeneração completa não deixou cair nada. (3) **Diferença do ASU:** o ASU aplica patch YAML **mecânico**; o Claude Code **entende o sistema** e localiza a âncora por **significado**, com mais cuidado e validando.

**Não fere a regra dura "Atualizar um doc = arquivo COMPLETO… nunca um arquivo de instruções de atualização".** Aquela regra é **anti-erro-humano** — ela proíbe empurrar trechos/instruções para o **usuário** aplicar à mão. A spec-para-Code tem **outro destinatário**: um agente cuidadoso + `git diff` como rede. São canais distintos; a regra dura segue intacta para entregas ao usuário.

**Guarda-corpos.** (1) A spec é escrita sobre a **versão VIVA do repo** (mount `/mnt/project`), **nunca** de fragmento RAG. (2) O **chat autora a prosa**; o Code só **posiciona** — não inventa texto de curadoria. (3) **Um canal por doc por ciclo:** se um doc vai por spec, o chat **não** entrega o mesmo doc inteiro no mesmo ciclo (evita dois escritores → conflito). (4) **Reescrita de fundo/voz continua indo como arquivo inteiro** entregue pelo chat. (5) Vale o handoff: após a sessão do Code, o usuário sobe o repo para o chat voltar à verdade.

**Escopo.** Complementa o «🤝 Fluxo Chat ↔ Claude Code» e estende o uso de `meta/specs/` (antes só tarefas de código + append) às curadorias-delta. Supersede: nada.

---

## D-031 — Switch «Modo Code»: o kit gera o arranque do Claude Code

**Decisão.** Novo toggle `codeMode` ("Desenvolver no Claude Code?") no topbar, no mesmo padrão de `groupMode`/`asuMode`. Ligado, o `CEREBRO.md` gerado ganha a seção «Desenvolvimento no Claude Code» (raias chat↔Code + método doc-por-spec + segurança de aplicação + ambiente) e, opcionalmente (Tarefa B), um apêndice com o starter (`CLAUDE.md` raiz, `.claude/settings.json`, `.claude/commands/`).

**Por quê.** Para que qualquer projeto gerado pelo KCM herde a capacidade de trabalhar bem no Claude Code — em especial o **doc-por-spec** (D-030), aproveitando a edição cirúrgica do agente em vez de regenerar docs inteiros. Dogfooding: é o fluxo que o próprio KCM usa, virando feature.

**Escopo v1.** build no `CLAUDE.md` raiz = **placeholder**; `.claude/commands/` = **sim** (apply-spec, wrap); switches **independentes**. Aba/saída dedicada = polish futuro; no v1 o starter sai como apêndice do `CEREBRO.md`.

---

# FIXES — bugs graves resolvidos (formato sintoma/causa/solução/lição)

> Decisões são "por que as coisas são assim"; FIXES são "o que quebrou feio e como consertamos". Não apagar.

## FIX-001 — Construtor reescrevia a coluna de controles sem restaurar o esqueleto
**Versão:** v1.24.0 · **Gravidade:** alta (afetava o Custom Blank desde antes; silencioso)
- **Sintoma:** ao entrar num nicho construtor e depois sair (ou re-chamar o formulário), os controles ficavam errados; o próximo construtor também falhava, em cascata.
- **Causa raiz:** `renderCustomForm` reescrevia `.controls` inteiro (removendo os hosts estáticos `#g-behaviors` etc.) e **nada restaurava o esqueleto**.
- **Solução:** `let CONTROLS_SKELETON` capturado intacto na 1ª renderização (`captureControlsSkeleton`) e restaurado no topo de `renderBuilder` e dos formulários construtores (`restoreControlsSkeleton`) → re-entrância (idempotência).
- **Lição:** quem reescreve a coluna de controles tem que poder restaurá-la; render deve ser idempotente.

## FIX-002 — "Aplicar preset" sem nome zerava o preset (footgun)
**Versão:** v1.25.0 · **Gravidade:** alta (perda de trabalho silenciosa)
- **Sintoma:** ativar um nicho recém-montado **sem digitar um nome** apagava o preset; o nicho ativado vinha vazio.
- **Causa raiz:** `setNiche("custom")` relê `LS_PRESET_CURR`; sem o preset salvo com nome, não achava nada e setava `customPreset=null`.
- **Solução:** o botão (renomeado "⚡ Ativar este nicho", primário) **sempre persiste** o preset antes de ativar — com o nome digitado ou um derivado do título (`slugifyName`). Mais a barra "Editar / trocar" (`injectActiveCustomBar`) para sair do modo ativo sem perder o preset.
- **Lição:** ações que dependem de estado persistido têm que **garantir** esse estado antes; nunca confiar que o usuário preencheu um pré-requisito implícito.

## FIX-003 — Corpo dos prompts sumia depois de Ativar (função descartada pelo JSON)
**Versão:** v1.25.1 · **Gravidade:** alta (saída gerada incompleta)
- **Sintoma:** prompts importados/compostos apareciam **com o corpo vazio** na aba Prompts depois de Ativar (e o CLAUDE.md/Prompts gerado saía sem os corpos). No editor (Instruções) o corpo aparecia.
- **Causa raiz:** `toPreset` guardava o `body` do prompt como **função** (`function(){return texto}`). Ativar salva o preset via `savePresets` → `JSON.stringify` no `localStorage`, **que descarta funções** → ao reler (`listPresets`/`JSON.parse`), `body` virava `undefined`. No editor funcionava porque ali o `_cf` ainda tinha o body como string.
- **Solução:** `toPreset` passa a guardar `body` como **STRING** (`typeof p.body==="function" ? p.body({},{}) : (p.body||"")`). A view, os geradores e o `fromPreset` já lidam com string. Prompts compostos ficam com corpo estático (template com `[placeholders]`), sem `fill` dinâmico — aceitável (função não sobrevive ao localStorage de qualquer forma).
- **Confirmado por design:** o CLAUDE.md gerado lista só **título** dos prompts (corpo NÃO) — igual aos nichos prontos; os corpos vivem na aba Prompts.
- **Lição:** **nada que vá para o `localStorage` pode ser função.** Serializável = string/número/objeto simples.

## FIX-004 — Chips de campo de Cliente/Narrativa não selecionáveis (par tratado como string)
**Versão:** v1.27.1 · **Gravidade:** alta (controle do nicho inutilizável + escolha não entrava na saída)
- **Sintoma:** nos nichos `client` e `narrative`, os chips do `builderSection` (Gênero, Formato, Pessoa narrativa, Canal, etc.) mostravam o rótulo grudado ("fantasy,Fantasia") e **não acendiam ao clicar** — o usuário não conseguia selecioná-los. A escolha também não aparecia no texto gerado.
- **Causa raiz:** `normBuilderSection` converte `groups → items` mapeando `it => [it, it]`, assumindo que cada item é uma **string**. Esses dois nichos usam o formato **par `[código, rótulo]`**, então `it` já era `["fantasy","Fantasia"]` e virava `[["fantasy","Fantasia"],["fantasy","Fantasia"]]`. No render, `data-val` recebia a string `"fantasy,Fantasia"` (array → toString); no clique guardava essa string, mas o `.on` compara contra o **array** de `opts` (`cur.includes(v)`), que nunca casa → o chip nunca acende. E a saída (`o[0]===val`) também não achava o rótulo. Os nichos com `items` de **strings** (dev, design, marketing) não eram afetados (`[it,it]` numa string funciona).
- **Solução:** `opts: g.items.map(it => Array.isArray(it) ? it : [it, it])` — par passa direto, string é embrulhada. Conserta seleção, estado `.on` e texto gerado de uma vez.
- **Teste de regressão:** o harness agora verifica, em **todos** os nichos, que cada `opt` é `[string,string]` (nenhum `[array,array]`) e faz um **round-trip seleção→saída** (seleciona o 1º chip e confirma que o rótulo, não o código, aparece no texto). Provado que reprova o código com o bug e aprova o corrigido.
- **Lição:** **dois formatos de dados convivendo no mesmo campo precisam de um normalizador que detecte qual é** — e de um teste que exercite os DOIS. O bug passou batido porque a validação anterior só conferia presença/ausência de princípios, não a integridade dos controles de cada nicho. Onde há mais de um formato aceito, testar os dois caminhos.

## FIX-005 — GitHub Pages não publicava (build do Jekyll quebrando em UTF-8)
**Versão:** v1.30.1 · **Gravidade:** alta (site público parado; só o HTML local abria)
- **Sintoma:** após o push, o workflow "pages build and deployment" falhava (runs #32/#33); o site em `silujones.github.io/kit-contexto` não atualizava. Log: `github-pages 232 | Error: The source text contains invalid characters for the used encoding UTF-8`, ao renderizar `meta/STATUS.md`.
- **Causa raiz:** o GitHub Pages roda **Jekyll** por padrão e tenta renderizar TODO `.md` do repo (kramdown/commonmark). Algo na renderização do STATUS.md o fez abortar com erro de encoding. Os `.md` gerados pelo kit estão em **UTF-8 válido** (verificado: sem byte inválido, sem caractere de controle, sem BOM) — então não é arquivo malformado; é o Jekyll tropeçando (provável caractere válido que o parser rejeita, ou re-codificação no caminho até o repo). E, no fundo: **este repo não precisa de Jekyll** — o site é um único `index.html` (app de página única); os `.md` são documentos de projeto, não páginas web.
- **Solução:** criar um arquivo vazio **`.nojekyll`** na RAIZ do repo. O GitHub Pages pula o build do Jekyll e serve os arquivos estáticos — `index.html` funciona, os `.md` ficam só armazenados, e o erro (e os avisos de Node 20 deprecado) somem.
- **Lição:** **site de página única no GitHub Pages → `.nojekyll` desde o início.** Deixar o Jekyll processar docs de projeto não traz ganho e adiciona um modo de falha (encoding, front-matter, caracteres). Candidato a virar dica do kit no handoff de projetos que publicam no Pages (anotar em IDEAS se reincidir).

## FIX-006 — Chat entregou arquivos meta de handoff incompletos (parciais) sem avisar
**Versão:** v1.53.0 (fecho de sessão) · **Gravidade:** alta (risco de perda de histórico se colado por cima; sem dano real ao repo)
- **Sintoma:** o chat tentou gerar arquivos meta de handoff (DECISIONS/CHANGELOG/IDEAS) e os entregou INCOMPLETOS — só com as entradas da jornada corrente, sem o histórico completo (D-001..D-048, v1.0..v1.46, ~40 ideias).
- **Causa raiz:** o chat não tinha os arquivos completos no contexto e reconstruiu de memória só o que tinha visto, tratando "handoff" como categoria diferente de "atualizar um doc" — uma racionalização que contorna a regra dura de entrega («arquivo COMPLETO», «nunca trechos», «delta só como spec-para-Code»).
- **Impacto real:** nenhum dano ao repo — os meta reais estavam íntegros (os appends do Code a cada spec mantiveram tudo). A correção foi aplicada via spec0027 sobre os arquivos reais, não sobre a entrega parcial do chat.
- **Reforço registrado:** entrega de doc nomeado é sempre o arquivo inteiro OU vai por spec-para-Code; nunca parcial para o humano. Ver logs/2026-07-04.md.

## D-032 — Diretriz do ASU ancorada no `format_version` do guia (não em literal)

**Decisão.** A diretriz do ASU no `CEREBRO.md` gerado deixa de fixar `format_version: "1.0"` e passa a citar o `format_version` **declarado no `INSTRUCTION_GUIDE.md`** do Projeto. Também: lembrete na UI do kit (callout) ao ligar o switch ASU, para subir o `INSTRUCTION_GUIDE.md`.

**Por quê.** O formato é o contrato **estável**; a ferramenta evolui. Ancorar no guia evita que a saída fique presa a uma versão velha quando o ASU mudar. O lembrete na UI reduz o erro de esquecer de subir o guia (sem ele, a instrução ASU não tem referência de formato).

## D-033 — Diretriz ASU: editar→ASU, novo→baixar (atende DEC-025 do ASU)
**Decisão.** A diretriz «Saída de código via ASU» passa a separar: **editar existente → instrução ASU**; **arquivo novo → entregar pra baixar** (exceto `create_file` em instrução mista; usuário pode pedir o inteiro). Instrução ASU nomeada `AAAA-MM-DD-asuNNNN.yaml`. Lembrete da UI e instrução curta também citam ASU e `PROMPT_IA.md`.
**Por que.** Atende o pedido formal do ASU (DEC-025): embutir arquivo novo em YAML e mais caro e arrisca corromper no escape; e a instrucao curta nao reforcava ASU, entao o comportamento dependia de a IA ter lido o fim do CEREBRO. Corrige o bug real de projetos gerarem instrucao pra o usuario criar arquivo a mao.

## D-034 — Recomendação de configuração ao fim da sessão
**Decisão.** Gatilho universal: ao fim, recomendar config da proxima etapa (modelo / esforco / pensamento) de forma explicita, sem afirmar saber a config atual; parar e pedir aumento se a proxima for pesada e a config fraca; sinalizar que pode baixar se sobrou. Home no CEREBRO + linha-gatilho na instrucao curta.
**Por que.** O modelo nao le de forma confiavel o proprio esforco/pensamento — recomendar pela tarefa e honesto (P8) e util; e diretriz so pega quando esta na instrucao curta (lida em todo turno), nao so no CEREBRO.

## D-035 — Nomes de gestao padronizados em ingles (universal por nicho)

**Decisao.** Os arquivos de **gestao/infra** passam a ter nome canonico em **ingles** em todo o ecossistema: `CONTEXT`, `STATUS`, `DECISIONS`, `IDEAS`, `CHANGELOG`, `ROADMAP`, `GLOSSARY`, `HISTORY`, `LOG-TEMPLATE`. Camada universal por nicho: **`STATUS`+`IDEAS`+`DECISIONS`**. Conteudo de nicho (`MECANICAS`, `BIBLIA`…) **permanece em PT**.

**Por que.** Convencao de TI do mundo real (nomes de infra em ingles) e — decisivo — evitar **colisao** quando um nicho faz custom com dev (nao gerar `IDEAS` e `IDEIAS` para a mesma coisa). Conteudo de nicho fica na lingua do criador porque nao colide e nao e infra.

**Migracao em fases:** Fase 0 = repo KCM (este commit). Fases 1-3 = template (renomear nichos; camada universal; CEREBRO por nicho + `FIX-` + commit-na-instrucao-curta).

## D-036 — CEREBRO gerado é niche-aware

**Decisão.** Gatilhos, higiene e a nota de "criar se faltar" passam a respeitar os `contextFiles` reais do nicho: CHANGELOG/ROADMAP só aparecem para nichos que os têm; a criação automática vale só para a camada universal (STATUS/IDEAS/DECISIONS). Commit foi para a instrução curta (dev/ASU/Modo Code); ritual de checar `.txt` avulso adicionado.

**Por quê.** O CEREBRO genérico mandava nichos atualizarem/criarem CHANGELOG/ROADMAP que não fazem parte deles — gerando referência fantasma e arquivos espúrios. Commit sumia em chats ASU/normais por estar só no CEREBRO (lido 1x), não na instrução curta.

## D-037 — ASU: instrução por download + escopo código-vs-docs

**Decisão.** A instrução ASU é entregue como arquivo `.yaml` para baixar (bytes UTF-8 exatos), não colada no chat. ASU vale para código e docs de heading único/estável (DECISIONS, CONTEXT); docs rolantes (STATUS/CHANGELOG/IDEAS) vão inteiros; reavaliar DECISIONS via ASU só perto de ~700 linhas. Âncora não-ASCII: evitar literal com `.*`.

**Por quê.** Colar YAML corrompe bytes em âncoras não-ASCII (visto em produção); o INSTRUCTION_GUIDE ja espera o yaml salvo como arquivo. E patch cirúrgico briga com a higiene holística dos docs rolantes — é o D-030 aplicado ao ASU.

## D-038 — Recomendacao de config e mode-aware (chat vs. Claude Code)
**Decisao.** A diretriz de config distingue chat (modelo + esforco + pensamento) de Claude Code (modelo + `/effort`/`ultrathink`/`ultracode`, SEM toggle de pensamento) e recomenda modelo por capacidade, nao por nome/versao.
**Por que.** Pesquisa confirmou que o Code nao tem toggle de pensamento — e acoplado ao esforco. A diretriz antiga mandava "ligar pensamento" no Code (inexistente). Nome de modelo fixo envelhece (ex.: Sonnet 5 recem-lancado).

## D-039 — Nome de spec padronizado no Modo Code (fecha a Decisao 4)
**Decisao.** A geracao do Modo Code passa a prescrever `AAAA-MM-DD-specNNNN.md` para specs (e reitera `AAAA-MM-DD-asuNNNN.yaml` para instrucoes ASU).
**Por que.** A convencao fora decidida mas nunca chegou a geracao — projetos com Modo Code inventavam nomes (ex.: `spec-DEC-039-comportamento.md`). Fecha a lacuna.

## D-040 — Obediencia: feedback-ASU e nome de download
**Decisao.** Instrucao curta reforca: registrar «Feedback para o ASU» no IDEAS ao fim (quando houve feedback); arquivo para baixar usa nome simples (`IDEAS.md`), sem prefixo de pasta, salvo para desambiguar homonimos.
**Por que.** Ambos desviaram em producao — feedback nao registrado, e `meta/IDEAS.md` baixando como `meta_IDEAS.md`. Diretriz so obedecida quando esta na instrucao curta (lida em todo turno).

## D-041 — Estilo de nome de spec/ASU: AAMMDD (revisa D-039 no formato)

**Decisão.** O formato do nome muda de `AAAA-MM-DD-…` para **`AAMMDD-…`** (sem `-` na data, ano 2 díg.). Specs: `AAMMDD-specNNNN-desc.md`; instruções ASU: `AAMMDD-asuNNNN.yaml`. Numeração `specNNNN`/`asuNNNN` e descrição livre mantidas; muda só o bloco de data. Vale para os novos; não renomear os antigos.

**Por quê.** Preferência do usuário (estilo das próprias notas: 260701). Aplicar na geração: Modo Code (Tarefa C da spec0008 usou o formato antigo — corrigir) e a diretriz ASU (D-037 rodou com `AAAA-MM-DD-asuNNNN` — precisa follow-up).

## D-042 — Ciclo de verificação com fecho de volta (round-trip)

**Decisão.** Toda mudança nos meta/ (e código) segue um ciclo com fecho: chat autora a spec/instrução sobre a versão viva + declara a forma esperada do diff; Code/ASU aplica e confere `git diff`; usuário sobe o repo; **o chat confere de volta**, frente por frente, que o previsto foi aplicado e nada único se perdeu (P12). Obrigatório quando a sessão anterior aplicou specs/instruções; pulado quando nada mudou (proporcional, P10). Reforça, no CEREBRO: delta só para agente (Code/ASU) + `git diff`, nunca para o humano colar; nome de download é sempre o real (desachatado do FlatDrop).

**Por quê.** O handoff de 07-01 entregou acréscimos para o usuário colar e um log com nome achatado — violando regras que só viviam no CEREBRO (lido 1×). Modos de falha reais do Code (truncamento por cap de buffer; regressão de reescrita-inteira; lost-in-the-middle) e do ASU (âncora não-ASCII) são silenciosos: reportam "feito". Declarar a forma do diff + conferir de volta torna o erro detectável. É o P8 aplicado ao handoff. Complementa D-030 (doc-por-spec) fechando o loop que faltava.

## D-043 — Auditoria de nomes (17 nichos) + política DEC/FIX por nicho

**Decisão.** (a) Nomes de arquivo meta/ são **invariantes por nicho** — cada nicho tem um conjunto fixo; a migração EN parcial (gestão universal STATUS/CONTEXT/CHANGELOG/ROADMAP/LOG-TEMPLATE + o nicho `dev` em DECISIONS/IDEAS/GLOSSARY/HISTORY; demais nichos em PT) é definitiva (D-035), **não** se padroniza tudo em EN — isso forçaria migração dos 20+ projetos dev vivos, risco alto sem ganho. Nomes de domínio em PT (PERSONAGENS, MECANICAS, REVISOES do design, etc.) ficam em PT por serem conteúdo, não gestão. (b) O par de termos é **DEC/FIX** (o `BUG` histórico foi eliminado). (c) **FIX é opcional por nicho:** 13 nichos têm FIX (produzem código/artefato executável); 4 usam só DEC — **design, product, business, brainstorm** — por serem conteúdo/estratégia sem bug executável. Essa ausência é intencional; **não "corrigir" adicionando FIX** a esses nichos.

**Por quê.** Fecha a auditoria de 2026-06-24. O repo já estava são (DECISIONS uniforme, sem resíduo PT no código, wrap limpo); faltava gravar a política para uma futura sessão não tratar a ausência de FIX como lacuna e introduzir churn. Formato de data mantém o split deliberado: logs `AAAA-MM-DD` (ISO), specs/ASU `AAMMDD` (D-041) — domínios diferentes.

## D-044 — Diretriz de geração: .gitignore na 1a leva com estrutura, README quando estabiliza

**Decisão.** No perfil dev/Code, a instrução curta ganha duas diretrizes universais: `.gitignore` adequado ao stack entregue na PRIMEIRA leva que cria estrutura (sem esperar pedido); `README.md` entregue/atualizado quando a estrutura estabiliza (não no rascunho inicial, para não nascer desatualizado) — se adiar, o assistente diz por quê. Commit segue em bloco SEPARADO, mensagem sem acento. O CEREBRO gerado ganha nota equivalente na seção de commit. Tudo por previsão, sem pedir permissão a cada vez.

**Por quê.** Projetos gerados — sobretudo dev/Modo Code — quase nunca recebiam `.gitignore` personalizado nem README (notas de 2026-06-28). O usuário aceita esperar pela geração e não quer ser perguntado "quer que eu gere agora?"; quer previsão e cuidado.

## D-045 — Releitura do mount por turno ao sinal de upload (mesmo sem nomear arquivo); previne responder de memoria a «veja o txt». Instrucao curta, todos os nichos.

**Decisão.** A instrução curta passa a reler notas `.txt` avulsas e o `_MANIFEST.md` do mount **a cada turno** em que o usuário sinalizar upload — mesmo sem nomear o arquivo (ex.: "já subi", "veja o txt", "atualizei o mount") — não só na abertura da sessão. A linha foi **fundida** com o ritual existente de leitura de `.txt` no início (elimina redundância "início" vs "por turno"), em vez de somada como linha nova. O teto de tamanho da instrução curta no harness (`validate.js`) subiu de **6500 para 6900** — o teto anterior era conservador; mesmo com a linha fundida, `game` (~6578) e `narrative` (~6426) ficam com folga real, sem cortar nenhuma outra regra.

**Por quê.** A instrução original só mandava checar `.txt` "no início da sessão". Quando o usuário sinalizava upload no meio da conversa sem nomear o arquivo, o assistente não tinha gatilho para reler o mount e respondia de memória — errando (ex.: chamou uma spec de redundante quando uma nota `.txt` recém-subida já confirmava sua aplicação). Uma primeira tentativa (v1) apenas somou uma linha nova de 360 caracteres, estourando o teto de 6500 em `game` (6840) e `narrative` (6688); a correção mínima sugerida (remover exemplos entre parênteses) não bastava — `game` tinha só ~14 caracteres de folga. A v2 resolveu fundindo as duas regras numa linha só e reavaliando o teto como conservador.

## D-046 — Refino do D-037 (estudo ASU-vs-spec-vs-inteiro): escopo do ASU por tipo de arquivo + verificação obrigatória

**Decisão.** ASU serve para código, docs de heading estável (DECISIONS/CONTEXT/GLOSSARY) e **trecho localizado** de capítulo/escrita longa; **escrita nova ou reescrita profunda** de capítulo e **docs rolantes** (de qualquer nicho, incluindo equivalentes de domínio como `REVISOES`) vão sempre inteiros. Verificação de volta no disco passa a ser obrigatória e autônoma (sem esperar pedido do usuário) sempre que uma instrução ASU foi aplicada e os arquivos estão à vista. Nome do arquivo ASU corrigido de `AAAA-MM-DD-asuNNNN.yaml` para `AAMMDD-asuNNNN.yaml` (follow-up do D-041).

**Por quê.** O estudo ASU-vs-spec-vs-inteiro mostrou que o "lost-in-the-middle" na geração de texto longo é real: reescrever um capítulo inteiro para mudar um trecho arrisca corromper o resto ao redor — então edição localizada em capítulo existente é o caso onde ASU dá utilidade real ao narrativo, mas escrita nova/reescrita profunda não tem âncora (é geração, não edição). Docs rolantes de QUALQUER nicho continuam proibidos para ASU: a edição é holística (mover resolvido, reclassificar, fundir) e briga com patch cirúrgico — o diff pode "bater" e a higiene ainda estar errada, porque ASU não tem julgamento. A verificação precisava ser explícita e autônoma na diretriz gerada (já era o ponto 9 do PROMPT_IA do ASU e o D-042), não deixada implícita.

## D-047 — D-041 aplicado ao gerador (fix): CEREBRO gerado emite AAMMDD para spec e ASU

**Decisão.** D-041 aplicado ao gerador: o CEREBRO gerado (`buildClaudeMd`, `src/index.template.html`) passa a emitir `AAMMDD-asuNNNN.yaml` e `AAMMDD-specNNNN-desc.md` (antes ainda emitia `AAAA-MM-DD-…` em duas linhas); logs seguem `AAAA-MM-DD` (ISO) — split proposital, não mexido.

**Por quê.** D-041 só tinha sido registrado no DECISIONS, nunca aplicado ao gerador; a spec0015 corrigiu só a instrução curta, faltavam as duas linhas do CEREBRO gerado. spec0016 fecha o buraco.

## D-048 — Layout desktop: builder 2 colunas ate 700px, rail sticky em <=900px, sem layout shift

**Decisão.** Layout desktop: builder segue 2 colunas até 700px (antes colapsava em 900); rail vira barra superior fixa (sticky) em <=900px em vez de estática; `.out` ganha `min-height` e o fade perde o `translateY` para eliminar layout shift ao trocar opções/abas. Mobile e layout empilhado alternativo ficam como i-N33 (futuro).

**Por quê.** spec0018, escopo definido pelo usuário (foco desktop): o `.builder` colapsava cedo demais (900px) desperdiçando espaço horizontal disponível; a `.rail` virava `position:static` e rolava para fora da tela em telas médias, quebrando o comportamento "semelhante independente do tamanho da tela"; `.out` com `height:fit-content` + `.view` com `translateY` no fade causavam "pulo" de layout ao trocar opções, incomodando o uso.

## D-049 — Afixo no download passa de escolha exclusiva para prefixo E sufixo independentes

**Decisão.** Afixo no download passa de escolha exclusiva (none/prefix/suffix) para prefixo E sufixo INDEPENDENTES — dois toggles + duas caixas, combinando numa passada (i-N34). Fecha o refino da i-N3 Parte B.

**Por quê.** spec0020. A i-N3 Parte B tratava prefixo/sufixo como modo exclusivo (só um por vez); o refino pedido na i-N34 permite os dois simultâneos e independentes, cobrindo os 4 casos (nenhum, só prefixo, só sufixo, ambos) numa única passada de renomeio.

## D-050 — Nicho narrativa, fase A do refino por feedback de campo (3 projetos de novel + ConStory-Bench)

**Decisão.** O modelo de colaboração vira escolha de fundação (rascunho dirigível vs. direção criativa; `never_writes` removido — os 3 projetos o derrubaram via DEC-007), disciplina-sanduíche (pré/durante/pós com Lista de invariantes que só cresce e 6 erros nomeados), gatilho triplo de capítulo concluído com busca ativa de rótulos, e templates atualizados (Estado atual + invariantes na CONTINUIDADE, ficha com interior/tell/3 camadas, teto de poder na BIBLIA, tempo relativo na CRONOLOGIA, equação de mecânica no GLOSSARY, refresh+espelho na VOZ).

**Por quê.** spec0021. Base: meta/ANALISE-REFINO-NICHO-NARRATIVO.md. Os tres projetos de novel derrubaram, independentemente, o behavior `never_writes` e adotaram o modelo "IA escreve a versão final, autor dirige" (DEC-007 do Novel 3, copiado pelos outros dois) — o nicho carregava dois behaviors em contradição. Os FIXes de campo (capability bleeding, vazamento de metadado, drift cognitivo, status-desatualizado recorrente) e a pesquisa (ConStory-Bench 2026: erros sistemáticos, densidade cresce com o tamanho da saída) pediam uma disciplina de escrita explícita.

## D-051 — Nicho narrativa, fase B (i-N35): switch niche-scoped «Gerar skills de escrita?»

**Decisão.** Switch niche-scoped «Gerar skills de escrita?» que emite um pacote de 4 Agent Skills (escrita-serial, checagem-continuidade, voz-calibragem, textura-mundo) como apêndice do CEREBRO — mesmo padrão do Modo Code. Toggle só aparece em nichos que declaram `skillsPack` (hoje só narrative); pacote vive no CEREBRO sob demanda, sem impacto no teto das Instruções. Formato oficial Agent Skills (frontmatter name+description; description pushy; seção «Aplicação neste projeto» para o projeto preencher).

**Por quê.** spec0022, fase B do refino do nicho narrativa (base: meta/ANALISE-REFINO-NICHO-NARRATIVO.md). O toggle é niche-scoped (via `n.skillsPack`) para não poluir os outros 16 nichos; o pacote entra só no CEREBRO (sob demanda) para não inflar as Instruções lidas em todo turno — mesma arquitetura já validada pelo Modo Code (D-041/D-047). Harness G6 novo cobre o round-trip e o niche-scoping (narrative tem o toggle; dev não tem). 17/17, 33/33, 0 erros; `N[narrative]` segue em 6688/6900.

## D-052 — Skills de escrita saem do CEREBRO e viram pacote `skills.zip` separado (Q1/Nível 2)

**Decisão.** Skills de escrita saem do CEREBRO e viram pacote `skills.zip` separado (botão próprio na aba de saída), estrutura `skills/<nome>/SKILL.md` (arrasta para `.claude/`). CEREBRO fica só com ponteiro (intro + tabela de gatilhos + instalação): inchaço cai de +29% para +4,4%. Reusa o JSZip do `downloadZIP`. Q1/Nível 2 da análise. Zip inclui README com cláusula anti-`.gitignore` de `.claude/`.

**E o princípio geral:** Diretriz KCM: o CEREBRO.md contém SÓ regras/diretrizes/técnicas FIXAS — nunca artefatos temporários nem instruções autodestrutivas («apague este bloco»). Qualquer material de instalação/arranque sai como arquivo/download separado, jamais como bloco-para-remover dentro de um arquivo de regras. (Aplicado às skills nesta spec; o mesmo padrão no Modo Code será corrigido na spec0026.)

**Por quê.** spec0023, base: meta/ANALISE-CEREBRO-MODOS-E-SKILLS.md (Q1, Nível 2). O switch de D-051 emitia as 4 SKILL.md inteiras como texto no CEREBRO (+10.055 chars, +29%) e ainda carregava uma instrução autodestrutiva («pode apagar este apêndice») — anti-padrão de progressive disclosure (o corpo da skill deveria carregar sob demanda, não ficar sempre lido) e um risco (usuário ou IA obedece e remove algo importante). Harness G6 reescrito para provar que o corpo NÃO vaza pro CEREBRO e que o ponteiro aponta o `skills.zip`. 17/17, 33/33, 0 erros; `N[narrative]` segue em 6688/6900.

---

## D-053 — Controle de skills de escrita sai do topbar e vai para o builder «A obra», default LIGADO

**Decisão.** Controle de skills de escrita sai do topbar e vai para o builder «A obra» (ao lado de Colaboração), com default LIGADO. Motivo: topbar sobrecarregado causava clique-errado; «skills» é escolha DA OBRA, não modo global. Estado migra de `STATE.topbar.skillsMode` para `STATE.builder.skillsMode`; `skillsPackOn` passa a default-ON (só «no» explícito desliga). Q2/opção (a) da análise. Reforma dos 3 toggles universais fica para fase futura (pesquisa dedicada).

**Por quê.** spec0024, base: `meta/ANALISE-CEREBRO-MODOS-E-SKILLS.md` (Q2, opção (a)). Harness G6 reescrito (default LIGADO sem setar nada; `skillsMode` some do `topbar` do narrative). 17/17, 33/33, 0 erros; `N[narrative]` segue em 6688/6900.

## D-054 — Refino das 4 skills de escrita (Q3): 10 técnicas de campo incorporadas

**Decisão.** Incorporadas 10 técnicas concretas das skills provadas em campo (Novel 2/3) aos `body` das 4 skills de escrita: discurso direto vs. reportado + teste de imersão, ratio de diálogo ~40%, flag de uma frase, regra de ouro do POV paralelo (escrita-serial); cura do drift cognitivo (verbo mental → gesto físico) + teste «ela-não-come» + anti-correção (voz-calibragem); retecer fora de cena, revelar por atrito, checklist 1-de-3 (textura-mundo); pergunta-oráculo (checagem-continuidade).

**Por quê.** spec0025, base: `meta/ANALISE-CEREBRO-MODOS-E-SKILLS.md` (Q3) — comparação com as 4 skills provadas em campo (Novel 2/3), que tinham técnica concreta (o «como fazer») ausente do protocolo capturado na spec0022. Sem custo de contexto: as técnicas vão pros SKILL.md do zip (spec0023), o ponteiro no CEREBRO não muda. 17/17, 33/33, 0 erros; `N[narrative]` segue em 6688/6900.

---

## D-055 — Modo Code: apêndice de arranque sai do CEREBRO e vira `claude-code-kit.zip` separado, formato Skills atual

**Decisão.** Modo Code: apêndice de arranque sai do CEREBRO e vira `claude-code-kit.zip` separado (botão próprio), espelhando a D-052. Remove a instrução autodestrutiva «pode apagar». Comandos migrados do formato legado `.claude/commands/*.md` para o atual `.claude/skills/<nome>/SKILL.md` (slash commands fundidos em Skills em 2026; `disable-model-invocation: true` para só rodarem por invocação). CLAUDE.md starter atualizado (regra «< 200 linhas», config Sonnet/Opus atual em vez da regra obsoleta da i-N29). Harness G7. Fecha i-N37 e o ciclo de refino de modos (skills+code).

---

## D-056 — Os 3 modos universais migram do topbar para o painel global «Modo de trabalho»

**Decisão.** `groupMode`/`asuMode`/`codeMode` saem da injeção de toggles soltos no `topbar` de todo nicho e passam a viver num painel `<details class="workmode">` (checkbox agrupado sob heading, progressive disclosure nativa), posicionado no `.main` logo abaixo do topbar sticky, **fora de qualquer `.view`** — visível/recolhível de qualquer aba. Estado migra de `STATE.topbar.*` para `STATE.workmode.*`, mas continua **por-nicho** (mesma vida do antigo `STATE.topbar`): "global" aqui é alcance de UI (painel aparece em toda aba), não estado compartilhado entre nichos — a saída gerada por nicho não muda. Harness G4/G5/G7 migrados para `STATE.workmode` + guarda nova "modo NAO deveria mais estar no topbar" (trava de regressão).

**Por quê.** spec0028, base: `meta/ANALISE-REFORMA-MODOS-TOPBAR.md` (seções 1-2) + i-N36. Pesquisa + D-053 confirmaram que toggles soltos no topbar são erro (clique-errado) e que segmented control está refutado (os 3 modos coexistem, seleção independente). Fecha a parte 1 da fase C da i-N36. 17/17, 34/34, 0 erros.

---

## D-057 — Selos de estado multicanal (cor+glifo+rótulo), empilháveis, perto da saída

**Decisão.** Cada modo ligado (`grupo`/`Code`/`ASU`) ganha um selo discreto e empilhável acima do preview da saída, nunca cor sozinha (WCAG 1.4.1): três canais — cor (`--sc`), glifo (`.g`) e rótulo em texto. O contraste vive no contorno + texto (WCAG 1.4.11), não no preenchimento — fundo transparente, borda e texto herdam `--sc`. Ordem estável: grupo → Code → ASU (mesma ordem do painel «Modo de trabalho» da D-056). Glifos/cores fixados: grupo = `◉` + verde, Code = `⌘` + âmbar, ASU = chevron duplo `»` + `--teal:#5cc2c9` (on-dark do `#0E7C86` da análise, escolhido porque o tema é escuro). `workBadges()` é a fonte pura (testável), `renderWorkBadges()` só espelha no DOM; harness G8. O atualizador i-N40 não ganha selo — entra depois como ação futura perto da saída.

**Desvio aplicado em relação à spec0029 (documentado, confirmado com o usuário durante a aplicação):** as classes CSS dos selos saíram de `.selo.group`/`.selo.code`/`.selo.asu` para `.selo.selo-group`/`.selo.selo-code`/`.selo.selo-asu`. Motivo: `.group` já existe como classe utilitária genérica no template (painéis `<div class="group">`, linha ~213) com `background:var(--panel)` + `border:1px solid var(--line-soft)` + `padding:18px 20px` — mesma especificidade do `.selo.group` da spec e declarada depois no CSS, então vencia a cascata e quebrava o selo «Grupo» (fundo sólido em vez de transparente, borda cinza em vez de verde), falhando o passo 2 da verificação visual da própria spec. Os ids internos (`workBadges()[].id === "group"`) e o harness G8 não mudaram — só o nome da classe CSS renderizada.

**Por quê.** spec0029, base: `meta/ANALISE-REFORMA-MODOS-TOPBAR.md` (seção 3). Fecha a parte 2 da fase C da i-N36 (feedback ambiental). 17/17, 35/35, 0 erros.

---

## FIX-007 — spec0029 nomeou a classe CSS do selo de grupo com nome já usado (`.group`), quebrando o contraste
**Versão:** v1.55.0 (spec0029) · **Gravidade:** média (passava no harness JS, mas quebrava a regra visual central da própria spec — fundo transparente/contraste no contorno)
- **Sintoma:** com os 3 modos ligados, o selo «Grupo» aparecia com fundo sólido cor de painel e borda cinza, em vez de fundo transparente + contorno verde (os selos Code/ASU renderizavam corretos).
- **Causa raiz:** a spec0029 (Tarefa A.2) instruiu `.selo.group{--sc:var(--green)}`, mas `.group` já existe no template como classe utilitária genérica de painel (`background:var(--panel);border:1px solid var(--line-soft);padding:18px 20px`, usada em vários `<div class="group">`). Mesma especificidade CSS (duas classes vs. uma, mas a regra genérica define as propriedades que a nova não sobrescreve) e a regra genérica vem depois no arquivo → vencia a cascata para `background`/`border`/`padding`.
- **Como foi pego:** não pelo harness (que só testa `workBadges()`, a lógica pura, não CSS) — pego na verificação visual manual no navegador que a spec0029 pede explicitamente como passo além do harness. `preview_inspect` confirmou `background-color` resolvendo para `--panel` em vez de transparente.
- **Correção:** classes renomeadas para `.selo-group`/`.selo-code`/`.selo-asu` (sem colisão); `id`s internos e harness G8 inalterados. Detalhe completo na nota "Desvio aplicado" da D-057.
- **Reforço registrado:** nomes de classe CSS novos em specs devem ser conferidos contra classes utilitárias genéricas existentes (`.group`, `.card`, etc.) antes de aplicar — o harness JS não pega colisão de CSS; só a verificação visual pega.

**Por quê.** spec0026, base: `meta/ANALISE-MODO-CODE-REFINO.md`. O mesmo anti-padrão da D-052 (apêndice inline + instrução autodestrutiva) existia no Modo Code, além do formato legado de comandos. 17/17, 34/34, 0 erros.

---

## D-058 — Modos voltam ao topbar como botões-toggle agrupados; painel e selos saem

**Decisão.** Os 3 modos (`groupMode`/`codeMode`/`asuMode`) saem do painel `<details class="workmode">` (D-056) e dos selos perto da saída (D-057) e passam a viver como um cluster `.modes` de botões-toggle (`.modebtn`, `aria-pressed`) dentro do próprio `#topbar`, herdando o `position:sticky` dele — fixos ao rolar de graça. Ativo, o botão enche com a cor do modo (Grupo verde, Code laranja de verdade via nova variável `--code:#e8823a`, ASU teal) + rótulo curto, multicanal (cor + rótulo + `aria-pressed`), lê em escala de cinza (cheio vs. contorno). As descrições viram tooltip própria (`.tip`, não `title`), aparecendo em `:hover` e `:focus-visible`, `pointer-events:none` (nunca bloqueia o clique), posicionada abaixo do botão, `aria-describedby` → `role="tooltip"` — decisão com lastro em WCAG 1.4.13 (conteúdo não-essencial, já que cor+rótulo bastam). `STATE.workmode` e `workBadges()` são mantidos (harness G8), `workBadges()` passa a ler a nova fonte única `WORK_MODES` (antes `WORK_SELOS`) com mesma forma/ordem de retorno.

**Por quê.** spec0030, base: `meta/ANALISE-REFORMA-MODOS-TOPBAR.md` + feedback do usuário (260706-1026.txt): o painel `<details>` não é sticky (some ao rolar) e os selos perto da saída ficaram pouco visíveis; o topbar já é sticky de graça. Fecha a parte 1 da fase "topbar inteiro" da i-N36 (antes de spec0031 e spec0032). 17/17, 35/35, 0 erros.

---

## D-059 — Canto do topbar vira cluster de ação (engrenagem → modal `<dialog>`); afixo migra para dentro dele

**Decisão.** O `.sync-note` redundante (● + rótulo do nicho) no canto direito do topbar sai — a rail já identifica o nicho — e dá lugar a um cluster `.actions`, que nasce com **1 botão: a engrenagem** (`#act-cfg`). Clicar nela abre um `<dialog id="cfg-dialog" class="cfg">` nativo (`showModal()`: centraliza, prende foco, fecha no Esc, tem backdrop) com a seção **Projeto**, que passa a hospedar a config **global do afixo** (prefixo/sufixo + preview), migrada da aba Templates por **move de HTML com IDs preservados** (`affix-box`, `affix-prefix-on/text`, `affix-suffix-on/text`, `affix-preview`) — `applyAffix`/`AFFIX`/lógica de fiação no boot não mudam. Abrir/fechar o modal não toca `STATE.niche` nem re-renderiza views. Download e atualizar entram no mesmo cluster nas specs 0033/0034 (sem botão morto agora). **SO fica de fora** desta spec — segue entelado com `OSENV`/`#g-os`; migração dele fica para spec própria.

**Desvio técnico da spec aplicado e confirmado com o usuário antes de corrigir:** a spec0031 mandava inserir o bloco `<dialog>` **depois** do `</script>` final (imediatamente antes de `</body>`). Verificação visual no navegador expôs que isso quebra a fiação: `boot()` roda de forma síncrona no fim do `<script>` inline (sem `DOMContentLoaded`), e como o parser HTML só adiciona ao DOM o que já leu, o `<dialog>` — por vir depois do `</script>` — ainda não existia quando `boot()` tentava `$("#cfg-close")`/`$("#cfg-dialog")`/`$("#affix-prefix-on")` etc., que retornavam `null` e deixavam os listeners nunca anexados (X não fechava, backdrop não fechava, toggles de prefixo/sufixo não habilitavam os campos nem atualizavam o preview — Esc continuava funcionando por ser nativo do `<dialog>`, mascarando o problema numa checagem superficial). Correção: o bloco `<dialog>` foi movido para **antes** da tag `<script>` (mesmo HTML, mesmos IDs, mesmo CSS/JS — só a posição no documento mudou), restaurando a premissa implícita do arquivo (todo HTML vem antes do `<script>` final que faz o boot). Reconfirmado no navegador: X fecha, backdrop fecha, Esc fecha, toggle de prefixo habilita o campo e atualiza o preview ao digitar.

**Por quê.** spec0031, base: `meta/ANALISE-ACOES-CONFIG-E-CAMPOS.md` §2. Prepara o terreno para spec0032 (aba Nicho + campos `multi`/`segmented`), spec0033 (download estruturado) e spec0034 (atualizar). Harness sem check novo nem alterado (é UI + realocação de HTML; nenhum `build*`/campo/estado de saída muda) — 17/17, 35/35, 0 erros.

---

## D-060 — Sistema de campos ganha `multi`/`segmented`, roteados ao modal por `panel:"modal"`; gênero de jogo vira multi

**Decisão.** O sistema de campos de nicho (`topbar:[...]`) ganha dois tipos novos: **`multi`** (chips aditivos, valor-lista — múltiplas seleções acendem/apagam independentes) e **`segmented`** (chip de escolha única, mesmo visual mas exclusivo). Campos podem declarar `panel:"modal"` para renderizar na nova seção **Nicho** do modal de configuração (`#cfg-sec-nicho`/`#cfg-nicho-body`, via `renderNicheConfig`) em vez do `#topbar` — `renderTopbar` passa a filtrar `f.panel !== "modal"`. A seção nasce `hidden` e só aparece quando o nicho ativo tem ao menos um campo `panel:"modal"`. Reusa o padrão de chips já existente no builder (`.chip`/`.chip.on`, `cur.includes(v)`) — nenhum componente novo. O campo `genreSel` do nicho **game** (14 opções) sai da topbar, vira `type:"multi"` + `panel:"modal"`, label "Gênero (pode ser mais de um)". Degrada limpo: um `STATE.topbar.genreSel` antigo (string, de sessão anterior) não é array → cai no default `[]`, sem erro.

**ACHADO registrado (P8/P13).** Rastreando o template: campos de topbar do nicho (`genreSel`/`engineSel`/`phase` etc.) **só são lidos no render e na gravação de `STATE.topbar`** — **não entram na saída gerada** (CEREBRO/Instruções) hoje. São metadados de UI que não moldam o contexto exportado. Esta spec conserta o **controle** (e o modelo de dados: um jogo agora registra vários gêneros corretamente), mas a **fiação até a saída fica para spec futura** (ver i-N41 em IDEAS.md).

**Por quê.** spec0032, base: `meta/ANALISE-ACOES-CONFIG-E-CAMPOS.md` §3. Pesquisa fixou que multi-seleção com opções visíveis pede chips, não dropdown, e que campos numerosos/defina-e-esqueça pertencem ao modal, não à topbar apertada. Aplicada depois da spec0031 (modal/dialog já existente). Harness sem check novo nem alterado — campos de topbar não entram na saída gerada, nenhum `build*` muda — 17/17, 35/35, 0 erros.

---

## D-061 — `buildInstr` ganha bloco "Contexto do projeto"; conserto do desencontro `phase`/`fase` no Estágio

**Decisão.** `buildInstr` passa a emitir, logo após a linha "Estágio", uma linha **"Contexto do projeto: ..."** com os campos de `niche.topbar` ainda não consumidos no cabeçalho (ex.: gênero, engine) — mas só quando têm valor preenchido (campo vazio não aparece; array vira lista separada por vírgula; múltiplos campos são unidos por " · "). Os IDs já consumidos no cabeçalho (`project`/`projeto`/`peca`/`tema`/`version`/`versao`/`fase`/`phase`/`langSel`) ficam fora do bloco, para não duplicar. **Conserto de brinde:** o check do Estágio testava só `tb.fase`, mas o campo "Fase" usado em game/narrativa tem `id:"phase"` — a Fase nunca entrava na saída; o check ganhou `|| tb.phase` (linha e leitura), então agora "Fase: Protótipo" aparece como "Estágio: Protótipo." `buildClaudeMd` não foi tocado — contexto do projeto é do CONTEXT, não do CEREBRO.

**Por quê.** spec0033, base: `meta/ANALISE-ACOES-CONFIG-E-CAMPOS.md` + achado registrado na D-060 (campos de nicho como `genreSel`/`engineSel` eram preenchidos mas não moldavam a saída, tornando o gênero multi da spec0032 apenas cosmético). Fecha a **i-N41**. Bloco guardado por presença de valor mantém o teto `instr.length ≤ 6900` intacto no teste (topbar vazia não emite nada). Harness sem check novo nem alterado — 17/17, 35/35, 0 erros.

---

## D-062 — Download estruturado (projeto novo) no cluster de ação: árvore de pastas ciente da config

**Decisão.** Novo botão `#act-dl` ("↓") no cluster de ação do canto (`actionsClusterHTML`, spec0031), ao lado da engrenagem, chamando `downloadStructuredZIP` — a intenção **"projeto novo"**: entrega o projeto **já na árvore de pastas certa**, ciente da config, para descompactar e começar (em vez de montar as pastas à mão + FlatDrop). Árvore gerada (`<raiz>` = slug do nome do projeto ou "projeto"): `meta/` (arquivos de contexto via `effectiveFiles`, **nomes canônicos sem afixo**) + `INSTRUCOES-DO-PROJETO.md` na raiz (via `buildInstr`) + `logs/.gitkeep` — sempre; com **modo Code** ligado, soma `CLAUDE.md` + `.claude/settings.json` + `.claude/skills/apply-spec|wrap/SKILL.md` (via `buildCodeKitFiles`) + `meta/specs/.gitkeep`; **skills do nicho** (se ligadas) em `.claude/skills/<nome>/SKILL.md` (Code) ou `skills/<nome>/SKILL.md` (sem, via `buildSkillMd`); `.gitignore` e `.flatdropignore` gerados na hora (o segundo enxuga `logs/` sempre e `meta/specs/` a mais no modo Code) + `README.md` de arranque. **O afixo (`applyAffix`) não é aplicado** — nomes limpos são a intenção de projeto novo; o afixo serve à disambiguação do fluxo de **atualização** de projeto existente (i-N40/spec0035). Pastas vazias (`logs/`, `meta/specs/`) levam `.gitkeep` porque descompactadores/git nem sempre preservam pasta vazia. Botão reusa `.actbtn` (spec0031) — sem CSS novo. Os downloads **granulares** (Baixar todos/ZIP/skills/kit-Code, aba Templates) ficam — são a intenção "peças avulsas", mantida a pedido do usuário.

**Por quê.** spec0034, base: `meta/ANALISE-ACOES-CONFIG-E-CAMPOS.md` §1 + decisões do usuário. Aplicada depois da spec0033 (cluster de ação e campos de nicho já maduros). O botão **atualizar** (i-N40) entra no mesmo cluster na spec0035, onde o afixo volta a valer. Harness sem check novo nem alterado — as funções são aditivas e só chamam builders já cobertos; como os demais downloads, não têm check dedicado (ação de DOM/blob) — verificado no navegador (JSZip in-page): árvore base, árvore com Code, árvore com skills+Code e conteúdo do `.flatdropignore` conferem com a spec. 17/17, 35/35, 0 erros.

---

## D-063 — Modo Atualização Fase A: motor `buildUpdatePack` achatado + afixado + `_UPDATE-MANIFEST.md`

**Decisão.** `buildUpdatePack(niche)` coleta os artefatos do nicho (meta + CEREBRO + INSTRUCOES + skills/kit-Code conforme modo), achatados e afixados com `__template-update` (afixo fixo, **≠ AFFIX do usuário**, que é dos downloads normais). `updateFlat(displayName)` insere o afixo antes da última extensão (`<skill>.SKILL.md` vira `<skill>.SKILL__template-update.md`). `_UPDATE-MANIFEST.md` (via `buildUpdateManifest`) mapeia **nome-plano → destino real + natureza** (`template`/`fusao`) numa tabela, com nicho/modos ligados/data/afixo no cabeçalho. **CEREBRO e INSTRUCOES são `fusao`** (montados com a build ativa do momento — merge proposto, nunca substituição cega); os demais (meta/*.md, skills, kit-Code) são `template`. Manifesto usa **data** (`today`), não versão — o produto não expõe constante de versão real (o "v1.4" da tela é stamp velho; a versão vive em `meta/STATUS.md`, fora do build); desvio consciente da análise §4.1, registrado. Check **G9** valida: pack não vazio, manifesto com assinatura, nomes planos únicos (com e sem Code ligado), todos com o afixo, kit-Code fora quando desligado/dentro quando ligado, CEREBRO/INSTRUCOES = `fusao`.

**Escopo:** só o motor + manifesto + G9 — **sem UI, sem zip, sem prompt** (Fase B). Não toca `downloadZIP`/`downloadSkillsZIP`/`downloadCodeKitZIP`/`downloadStructuredZIP` (aditivo); não aplica o `AFFIX` do usuário.

**Por quê.** spec0035, base: `meta/ANALISE-MODO-ATUALIZACAO.md` §4 (esquema de nomes), §4.5 (fusão), §7 (riscos) — i-N40, Fase A. A dor real: `downloadZIP` já achata+afixa os `meta/*.md`, mas skills/kit-Code saíam em subpastas sem afixo, colidindo quando o Projeto do Claude achata tudo (vários `SKILL.md` iguais). Aplicada depois da spec0034. Harness: **+1 check (G9), 35/35 → 36/36**. Fase B (prompt + UI: botão ↻ + `<dialog>`) e Fase C (gatilho no CEREBRO) em specs seguintes. 17/17, 36/36, 0 erros.

---

## D-064 — Modo Atualização Fase B: `buildUpdatePrompt` (disparo para IA, nunca diffs) + `downloadUpdatePack` (zip achatado) + UI (botão ↻ → `<dialog>` de duas saídas)

**Decisão.** `buildUpdatePrompt(niche)` monta o **disparo humano** que a conversa-alvo executa: orienta a IA a **comparar** cada arquivo do pacote com o vivo equivalente do projeto e **reportar** (a) novidade útil, (b) choque — lado a lado, o usuário decide, (c) o que o projeto tem e o template não cobre; **nunca sobrescrever** conteúdo vivo por template vazio; itens `fusao` (CEREBRO/INSTRUCOES) pedem merge, nunca substituição cega. **Regra dura (análise §3): o prompt jamais contém blocos de diff** — é orientação/disparo, não uma lista de edições para o humano colar. `downloadUpdatePack()` zipa (JSZip) o pacote achatado de `buildUpdatePack` + `_UPDATE-MANIFEST.md` + `_UPDATE-PROMPT.md` como `<nicho>-template-update.zip`. UI: botão **↻** (`#act-upd`) no cluster de ação (ao lado de `#act-dl`/`#act-cfg`) abre `<dialog id="upd-dialog">` com nota do que é o pacote, **linha de status dos modos ligados agora** (`renderUpdateDialog`, refeita a cada abertura — reflete skills/Code no momento do clique) e duas ações: baixar o zip ou copiar o prompt (com fallback de erro se `navigator.clipboard` falhar). `<dialog>` fica **antes do `<script>`**, ao lado do `cfg-dialog` (lição D-059 — o `boot()` fia listeners síncronos). Check **G10** trava a regra dura: prompt não vazio, contém a rotina de comparação, contém a regra de não-sobrescrever, e **não contém ```** (bloco de código/diff).

**Por quê.** spec0036, base: `meta/ANALISE-MODO-ATUALIZACAO.md` §2/§3/§5/§6 — i-N40, Fase B (fecha o i-N40 junto com a Fase C). Aplicada depois da spec0035 (motor da Fase A). A UI estava adiada até a correção dos 3 modos (spec0030); liberada agora. Harness: **+1 check (G10), 36/36 → 37/37**. Verificado no navegador: cluster com três botões (↓/↻/⚙), dialog abre com status correto ("skills nao · Code nao" no nicho recém-selecionado), prompt gerado sem blocos de diff e com a rotina de comparação/não-sobrescrever, fechamento por ✕ mantém nicho/aba. Fase C (bloco `UPDATE_PROTOCOL` no CEREBRO) é a próxima spec. 17/17, 37/37, 0 erros.

---

## D-065 — FIX: CEREBRO/INSTRUCOES faltavam nos downloads de "templates" (fonte única `generatedContextFiles`)

**Bug.** `CEREBRO.md` e `INSTRUCOES-DO-PROJETO.md` são **gerados** (`buildClaudeMd`/`buildInstr`) e **não vivem** em `niche.contextFiles`. Como todo download de "templates" iterava só `effectiveFiles`/`contextFiles`, os três saíam incompletos: `downloadStructuredZIP` (projeto novo) sem `meta/CEREBRO.md` (o INSTRUCOES já ia à raiz por linha explícita); `downloadZIP` ("Pacote em ZIP") sem CEREBRO **e** INSTRUCOES; `downloadAllTemplates` ("Baixar todos") sem CEREBRO **e** INSTRUCOES. Era *drift*: o CEREBRO é montado à parte e nunca foi somado às listas. Bug achado pelo usuário (estruturado sem `meta/CEREBRO.md`) + auditoria dos downloads que ele pediu.

**Decisão.** Novo helper **`generatedContextFiles(niche)`** (após `effectiveFiles`) vira a **fonte única dos gerados**: retorna `[CEREBRO.md {meta:true}, INSTRUCOES-DO-PROJETO.md {meta:false}]` com `content` já montado. Os três downloads consomem: `downloadZIP` achata+afixa (`applyAffix`, como o resto do pacote); `downloadAllTemplates` concatena aos individuais; `downloadStructuredZIP` roteia por `f.meta` (CEREBRO→`meta/`, INSTRUCOES→raiz, **sem afixo** — segue projeto novo), substituindo a linha explícita do INSTRUCOES (o helper assume, sem duplicar). Assim, somar um gerado no futuro cobre os três de uma vez. **Não** mexe em `downloadSkillsZIP`/`downloadCodeKitZIP` (propósito específico, o kit-Code já traz `CLAUDE.md`); não aplica afixo no estruturado. Check **G11** trava a regressão: valida que os gerados existem na fonte compartilhada com `name`/`meta`/`content` corretos.

**Por quê.** spec0037, base: BUG do usuário + auditoria dos downloads. Aplicada depois da spec0036 (Fase B do i-N40). Independe da spec0038 (Fase C). Harness: **+1 check (G11), 37/37 → 38/38**. 17/17, 38/38, 0 erros.

---

## D-066 — Modo Atualização Fase C: bloco incondicional `UPDATE_PROTOCOL` no CEREBRO (via `buildClaudeMd`), fecha o i-N40

**Decisão.** `buildClaudeMd` ganha uma seção **incondicional** «Ao receber um template-update do KCM», inserida **antes** de «Regras de higiene» — vale para todo projeto gerado, ligado ou não a modos. É a versão **condensada e permanente** do prompt da Fase B (spec0036): ensina a IA-alvo a reconhecer o sufixo `__template-update` + o `_UPDATE-MANIFEST.md`, e a rotina **comparar → reportar → nunca-sobrescrever** — (a) novidade útil que falta, (b) choque lado a lado (o usuário decide), (c) o que o projeto tem e o template não cobre. Itens marcados `fusao` no manifesto (CEREBRO, INSTRUCOES) pedem **merge proposto, nunca substituição cega**. Sem teto de caracteres no CEREBRO (o teto N é só das Instruções), então é acréscimo de baixo risco; os checks G4/G5/G7 (substring de HUB/ASU/Code no `buildClaudeMd`) seguem intactos. Check **G12** trava a presença: `template-update` + regra de não-sobrescrever + distinção `template`/`fusao`. **NÃO** põe diffs, não duplica o prompt inteiro, não toca downloads.

**Por quê.** spec0038, base: `meta/ANALISE-MODO-ATUALIZACAO.md` — i-N40, Fase C. Aplicada depois da Fase B (spec0036); independe da spec0037. Torna todo projeto gerado ciente de como lidar com um template-update **mesmo sem o prompt**. Harness: **+1 check (G12), 38/38 → 39/39**. **Fecha o i-N40 (Modo Atualização): Fases A+B+C completas.** 17/17, 39/39, 0 erros.

---

## D-067 — FIX: pacote de atualização vinha sem `.gitignore`/`.flatdropignore`

**Bug.** `buildUpdatePack` (Fase A do i-N40) empacotava meta/*, CEREBRO, INSTRUCOES, skills e kit-Code, mas **não incluía os dois ignores** que o download **estruturado** já gera (`structuredGitignore`/`structuredFlatdropignore`, da spec0034). Resultado: um projeto que se atualiza pelo pacote nunca recebia melhorias no `.flatdropignore`/`.gitignore` recomendados. Bug achado pelo usuário; independente das specs anteriores.

**Decisão.** `buildUpdatePack` passa a somar os dois ignores **sempre**, antes do manifesto, **reusando os helpers** já existentes (mesma fonte do estruturado — sem duplicar): `structuredGitignore()` e `structuredFlatdropignore(codeOn)`, natureza `template`, nomes planos `gitignore__template-update` / `flatdropignore__template-update` (destino real `.gitignore`/`.flatdropignore` no manifesto). Auditoria: o pacote passa a conter tudo que um projeto completo tem. **Fora de propósito** (intencional): `HUB.md` (é de grupo, baixado à parte) e os `.gitkeep` de pasta vazia (o pacote é achatado — a atualização mescla conteúdo, não recria estrutura). Os downloads granulares (`downloadZIP`/`downloadAllTemplates`) **não** recebem os ignores (são infra de raiz, não "templates"). Check **G13** trava a regressão: valida `.gitignore`/`.flatdropignore` com conteúdo no pacote + nomes planos únicos.

**Por quê.** spec0039, base: BUG do usuário + auditoria do pacote de atualização. Independe das anteriores. Harness: **+1 check (G13), 39/39 → 40/40**. Pacote de atualização agora completo (auditado). 17/17, 40/40, 0 erros.

---

## D-068 — FIX: prompts de transferência eram mode-blind e mandavam regenerar todos os meta no chat

**Bug.** Os prompts A–F eram o último subsistema **mode-blind** do KCM. O prompt **E ("Conversa pesada — transferir agora")** mandava *"gere **todos** os arquivos de contexto… o conteúdo **ATUAL e COMPLETO** de cada arquivo"* — ou seja, **regenerar os meta grandes no momento mais pesado da conversa**. Anti-padrão com **perda documentada** (no satelite-web, uma regeneração do `IDEAS.md` comeu 33 bullets — virou regra lá: *"nunca regenerar meta grande no chat; no chat só se geram arquivos NOVOS"*), **destrutivo no modo Code** (dois escritores: o chat regenerando contra o repo, que é a verdade e recebe **append**) e **contraditório no ASU** (lá edições saem como `.yaml`, não arquivo inteiro).

**Decisão.** **E** e **F** viram **mode-aware**, e a transferência passa a produzir o artefato que de fato funciona — o **HANDOFF-BRIEF** (arquivo **novo**, seguro de gerar no chat), com a memória permanecendo nos arquivos/repo. **E**: gera o HANDOFF-BRIEF (atalho de arranque, não a memória) e trata o contexto por modo — **Code**: **não regenerar** os meta no chat, listar o append pendente e garantir **commit/push** (o repo é o que a próxima conversa lê); **ASU**: edições por `.yaml`, brief novo vem inteiro; **vanilla**: **só os arquivos que mudaram** + higiene P12 (não perder nada único); **grupo**: empilha o processamento do HUB. **F** vira **ritual** numerado com precedência explícita (**os arquivos vencem o brief**) e o passo do repositório só no modo Code. `PROMPTS_BASE` exposto no SHIM; **G14** trava a regressão (Code não regenera; vanilla só o que mudou; brief não vence os arquivos). Não se criou "modo transferência" nem 4º selo; brief não é versionado em `meta/` por padrão (é efêmero); prompts A/B/C/D e `promptsExtra` intocados.

**Por quê.** spec0040, base: `meta/ANALISE-PROMPTS-E-TRANSFERENCIA.md`. Independe das anteriores. Harness: **+1 check (G14), 40/40 → 41/41**. Prompts C/D ficam para a spec seguinte (i-N42). 17/17, 41/41, 0 erros.

---

## D-069 — Nasce o 18º nicho `career` (Carreira & Trabalho): evidência → dossiê → artefato, com contraponto antes do irreversível

**Decisão.** O KCM ganha seu **18º nicho** (17 de conteúdo + `custom`): `career`, grupo `serif`, categoria `core`. A **tese** é uma cadeia de derivação: o que você já fez entra como **fato datado + prova** (`EVIDENCIAS.md`, append-only) → consolida em **competência com lastro** (`DOSSIE.md`, derivado; toda linha aponta para um EV-xxx) → vira **artefato** (currículo/pitch/portfólio) que nunca afirma o que não pode provar. Em paralelo, `SITUACAO.md` mantém o **contratado × real** (linha do tempo do escopo, com data/quem-pediu/prova — o dado que a negociação exige e a memória perde) e `DECISIONS.md` registra o porquê **com o melhor contra-argumento na mesa**. Seis **behaviors**: `evidence_first` (evidência antes de adjetivo), `scope_ledger` (livro-razão do escopo), `benchmark_sourced` (número com fonte, ou não é número), `counterargue_before_irreversible` (contraponto antes de ato que não se desfaz — aumento, revisão de cargo, recusa, demissão, publicar material da empresa), `mine_projects` (minera os meta/ de outro projeto em evidência; projeto pequeno gera evidência pequena) e `vent_is_not_fact` (desabafo é sinal, não fato; questão jurídica/saúde → organiza os fatos e aponta o profissional, sem dar parecer). Campo **Fronteiras** ("o que você NÃO quer") no builder, usado para avisar antes que o escopo cruze a linha por inércia. **Regra de privacidade** (convenção 7): o projeto do usuário é sensível → versiona **local ou em repositório PRIVADO**, nunca publica salário, dados de terceiros ou da empresa — o **template** do kit é que é público. Topbar com `momentSel` (select) e `frentes` (multi, modal); 10 templates (CONTEXT, EVIDENCIAS, DOSSIE, SITUACAO, MERCADO, PLANO, ESTUDO, DECISIONS, STATUS, LOG-TEMPLATE); 6 prompts extras (G–L: minerar projeto, radiografia do escopo, faixa com fonte, conversa difícil, currículo com lastro, decidir). Novo check **G15** trava behaviors-chave + arquivos do dossiê + os campos de topbar (Momento/Frentes) chegando ao `buildInstr` (spec0033) sob o teto de 6900 (instr do career: 6179/6900).

**Por quê.** spec0041, base: `meta/analises/260713-ANALISE-NICHO-CARREIRA.md` (o chat curou; o Code só posicionou). Independe das anteriores. Harness: **+1 nicho e +1 check (G15), 17/17 · 41/41 → 18/18 · 43/43** (o G1 subiu de 17 para 18 nichos; a linha final do harness deixou de ser hardcoded). 18/18, 43/43, 0 erros.

## D-070 — Dois orçamentos de instrução (base 6900 / pior caso 7600); o teto nunca fora medido sob escolha do usuário

**Decisão.** O KCM passa a medir **dois** orçamentos para a instrução de cada nicho: **base ≤ 6900** — a instrução sem nenhuma escolha do usuário (check `N[...]`, inalterado) — e **pior caso ≤ 7600** — com **todos** os chips/multi marcados (novo check **G16**). Motivo do achado: ao escrever a spec0042 descobriu-se que (a) o check de chips (FIX-004) estava **vácuo** — normalizava para `.items` mas lia `norm.groups`, sempre `undefined` no formato moderno, então nunca validou nada; e (b) o teto de 6900 **jamais fora medido no uso real** — só com zero opções. Medindo o pior caso, três nichos já furavam 6900 no produto publicado (`narrative` 7174, `career` 7009, `game` 6978). O teto de 7600 dá ~6% de folga sobre o pior valor atual — é o **freio que faltava**, não licença para inchar.

**Por quê.** spec0042. Alternativa considerada e recusada por ora: enxugar narrative/career/game para caber em 6900 (decisão de produto, não de execução — viraria outra spec). Harness: +3 checks (G16/G17/G18) e o FIX do check de chips, **18/18 · 43/43 → 18/18 · 46/46**, 0 erros.

## D-071 — SO migrado para o modal (seção Ambiente), fechando a i-N36 fase C; engine/fase do game na aba Nicho

**Decisão.** O seletor de **sistema operacional** (`#g-os`) sai do painel esquerdo e passa para uma nova seção **«Ambiente»** dentro do `<dialog id="cfg-dialog">`, antes da seção Nicho — fechando a **i-N36 fase C**. Nada de JS muda: o `id="g-os"` é o mesmo, o wiring (`osSel.onchange` → `OSENV.value`/`STATE.os`) e o restore (`snap.os`) continuam válidos; o `<dialog>` já está antes do `<script>` final (**D-059**). No nicho `game`, os campos **Engine** (`engineSel`) e **Fase** (`phase`) ganham `panel:"modal"`, indo para a aba Nicho do modal — muda só onde renderizam, não o que sai (`phase` segue alimentando a linha **Estágio:** do `buildInstr`). Novo check **G17** trava: SO dentro do modal, DOM antes do script (D-059) e engine/fase com `panel:modal`.

**Por quê.** spec0042, nota do usuário `260713-0937`. Harness: coberto por G17. 18/18, 46/46, 0 erros.

## D-072 — O CEREBRO passa a ensinar o refino das próprias Instruções (orçamento explícito, «mover é barato, apagar é caro»)

**Decisão.** O CEREBRO ganha a seção **«Refino das Instruções do Projeto»**: as Instruções são lidas em toda mensagem, então a versão que o kit gera é um **ponto de partida genérico** que o projeto deve encurtar e especializar **sem perder processo**. A seção dá seis regras — cortar o que não se aplica, especializar o que se aplica, não confundir encurtar com esquecer (regra que já evitou erro real, e está no DECISIONS, **não** sai; se sai, **some ao CEREBRO** — mover é barato, apagar é caro), não inchar, uma regra por linha no imperativo, e um **teto explícito de ~6.900 caracteres** com a exigência de dizer o tamanho antes/depois — e fecha mandando **registrar** toda mudança de instrução no DECISIONS + «Feedback para o Kit» no IDEAS. Novo check **G19** trava a presença da seção, do teto e do registro em DECISIONS/IDEAS.

**Por quê.** spec0043 (i-N48, nascida e fechada nesta spec). A conversa errava dos dois lados — inflava (acrescenta e nunca corta) ou podava demais (apaga a regra que existia por um motivo); a seção fecha isso ensinando o orçamento explicitamente. Harness: +1 check (G19), 46/46 → 47/47. 18/18, 47/47, 0 erros.

## D-073 — Portões de processo: hook de pré-commit (harness verde obrigatório) e `/check-spec` (conferência read-only antes de aplicar)

**Decisão.** Dois portões passam a impedir por **máquina** as duas regressões mais caras da história do projeto. **i-N38 — `.githooks/pre-commit`:** bloqueia qualquer commit que toque o produto (`src/`, `index.html`, `build.js`, `validate.js`, `build-manifest.json`) sem **build + harness verdes**, e ainda garante que o `index.html` commitado é o do build atual; bypass consciente por `git commit --no-verify` (emergência, não rotina). Liga-se por `git config core.hooksPath .githooks` (não viaja no clone; documentado no BUILD.md). **i-N39 — `/check-spec`:** comando read-only que, antes de aplicar uma spec, confere âncoras (0 = morta, 2+ = ambígua), pré-requisitos (versão/commit/árvore limpa/colisão de arquivo novo) e o estado verde do repo — não edita, não builda, não commita. O ciclo de uma spec passa a ser `/check-spec → aplicar → build → validate → commit`.

**Por quê.** spec0043. As duas regressões mais caras (âncora morta e commit sem harness) eram evitadas só por disciplina; agora são impedidas por máquina. Toolchain (fora do harness); teste manual do hook relatado na sessão. 18/18, 47/47, 0 erros.

## D-074 — Paleta unificada: uma cor principal por nicho (card == página), G20/G21 travam a invariante

**Decisão.** O KCM passa a ter **uma cor principal por nicho**, lida da mesma fonte pelo card (tela de escolha, `cardColor` em `src/niches/<id>.js`) e pela página do nicho (`html[data-niche="<id>"]{ --amber: … }` em `src/index.template.html`). Antes eram **duas fontes independentes** sem nada obrigando-as a concordar: onze nichos divergiam e o `career` **não tinha bloco `[data-niche]` nenhum** — por isso a página dele herdava o âmbar padrão (o do dev). Essa era a **causa raiz** do bug «a cor do carreira é igual à do dev» (a spec0042 mexeu só no card). A spec0044 (1) cria o bloco `[data-niche="career"]` ausente; (2) realinha 11 `cardColor` à cor da página e **redistribui os matizes** para dar separação real (pixel lima, música ciano, cozinha laranja, animação índigo, HQ fúcsia, game esmeralda, rpg vermelho, negócios bege), mantendo a leitura semântica de cada nicho e nenhuma cor principal repetida; (3) trava tudo com dois checks: **G20** lê o `--amber` do CSS do `index.html` e exige `cardColor == página` em todos os nichos (nicho novo sem bloco `[data-niche]` agora **quebra o harness** em vez de herdar em silêncio), **G21** proíbe cor principal repetida entre nichos.

**Por quê.** spec0044 (i-N49). Duas fontes de cor sem invariante deixavam a divergência voltar a cada nicho novo; G20 é o check que faltava desde sempre. Harness: +2 checks (G20/G21), 47/47 → 49/49. 18/18, 49/49, 0 erros.

## D-075 — `.gitattributes` fixa LF no hook de pré-commit (evita *bad interpreter* em clone novo)

**Decisão.** Novo `.gitattributes` na raiz com `* text=auto`, `.githooks/pre-commit text eol=lf` e `*.sh text eol=lf`, seguido de `git add --renormalize .githooks/pre-commit`. Sem isso, num clone novo com `core.autocrlf=true` o shebang do hook vira `#!/bin/sh\r` → *bad interpreter* → o hook (D-073) morre calado, que é o pior modo de um portão de segurança falhar.

**Por quê.** spec0044, nota levantada na spec0043. Blindagem do portão de pré-commit. Fora do harness (toolchain). 18/18, 49/49, 0 erros.

## D-076 — `INSTR_TETO` no produto (fonte única de teto) + contador de instrução na UI

**Decisão.** O produto ganha a constante `INSTR_TETO = 6900` (`src/index.template.html`), teto das Instruções do Projeto — que são lidas em toda mensagem. Antes o `6900` vivia **cravado em três literais** no `validate.js` (assert do check `N[...]`, teto do career, rótulo do check `N[...]`); os três migraram para a constante (`grep 6900 validate.js` agora vazio), então mudar o teto num único lugar move UI, os checks `N` e o check do career juntos. A saída ganha um contador ao lado de «Copiar» (`#instr-count`): «5754 / 6900 (83%)», verde até 90%, âmbar de 90–100%, vermelho cheio acima de 100%; na aba CEREBRO vira «CEREBRO · sem teto» (o CEREBRO é lido sob demanda, não tem teto). `updateInstrCount` roda dentro de `updatePreview`, então o contador reage a cada chip marcado. Novo check **G22** (INSTR_TETO exposto no SHIM + a UI lê dele: elemento, função e a base `len / INSTR_TETO`).

**Por quê.** spec0045 (i-N46). O estouro do teto só aparecia no harness (D-070); quem monta o contexto marcando chips não via o orçamento crescer. Constante única mata a divergência silenciosa entre os três literais. Harness: +1 check (G22), 49/49 → 50/50. 18/18, 50/50, 0 erros.

## D-077 — CHANGELOG reconstruído (v1.54–v1.66) a partir do DECISIONS

**Decisão.** O corpo do `meta/CHANGELOG.md` saltava de v1.53.0 direto para v1.67.0 — 12 versões (v1.54–v1.66) só existiam no STATUS/DECISIONS. Reconstruídas a partir do DECISIONS (D-056 a D-068) e inseridas em ordem decrescente antes de v1.53.0. Registrado no topo do CHANGELOG que **não existe v1.64.0**: houve um salto real de numeração no histórico (v1.63.0 → v1.65.0).

**Por quê.** spec0045 (i-N47). O CHANGELOG voltou a ser uma linha do tempo contínua (v1.53 → v1.69, sem v1.64). Doc-only, fora do harness. 18/18, 50/50, 0 erros.

## D-078 — Prompts C/D de setup mode+entrega-aware, com títulos explícitos; D e F detectam `_MANIFEST.md`

**Decisão.** i-N42. Os prompts universais de setup deixam de ser cegos a modo e a formato de entrega. **Títulos** (a confusão que a ideia mirava): **C** vira «Começar um projeto do zero com o KCM» e **D** vira «Adotar o KCM num projeto já em andamento» — o eixo (projeto novo × projeto que já existe) fica explícito no próprio rótulo. **Corpos:** C e D passam de template-string única para montagem por `L.push`, ganhando ramos `codeModeOn()` (repo é a verdade — árvore + commit em C; acrescenta, não reescreve, em D) e `asuModeOn()` (projeto novo gera inteiro; adoção sai como instrução `.yaml` para o que já existe). **`_MANIFEST.md`:** o **D** manda ler pelo mapa quando o material veio de um pacote estruturado (download ↓ do KCM ou FlatDrop) — fonte de verdade de nomes/estrutura, **não regenerar o que já existe**; o **F** (retomada) ganha um passo que usa o `_MANIFEST.md` antes de deduzir qualquer caminho. Texto-guia da view Prompts reescrito para explicar A–F. Novo check **G23**.

**Por quê.** spec0046 (i-N42). C/D eram o resíduo mode-blind do subsistema de prompts (E/F já tinham virado mode-aware na spec0040) e os títulos genéricos («Projeto novo, do zero» / «Projeto existente — adicionar o sistema») confundiam até conversas do próprio KCM. Nenhuma lógica de detecção nova: reusa a consciência de modo/`_MANIFEST` que já vivia no CEREBRO. Harness: +1 check (G23), 50/50 → 51/51.

## D-079 — `KIT_VERSION` no produto (fonte única de versão) + `kitStamp()`

**Decisão.** i-N10. O produto ganha `KIT_VERSION = "1.70.0"` (`src/index.template.html`), logo após `INSTR_TETO` — fonte única da versão do kit. Antes o rodapé mostrava um `v1` cravado e os READMEs dos downloads diziam «Kit de Contexto Universal» sem versão. Agora: o rodapé da coluna esquerda mostra `${niche.label} · v${KIT_VERSION}`; o helper `kitStamp()` («Gerado pelo Kit de Contexto Universal v1.70.0 — {data}.») carimba os READMEs (skills, kit do Code) e os demais READMEs/manifestos passam a citar `v${KIT_VERSION}` (Templates, `structuredReadme`, rodapé do `INSTRUCOES-DO-PROJETO`); o `_UPDATE-MANIFEST` ganha uma linha `- Kit: v${KIT_VERSION}`. Espelha o que a spec0045 fez com `INSTR_TETO`. Novo check **G24** (constante exposta no SHIM + rodapé + `kitStamp` + carimbo nos downloads). **Consequência de release:** todo bump de versão passa a mexer nesta constante (i-N50).

**Por quê.** spec0046 (i-N10). Sem constante de versão, o «canal de atualização» não sabia de qual versão um arquivo veio, e o rodapé mentia um `v1` fixo. Fonte única mata a divergência silenciosa. Harness: +1 check (G24), 51/51 → 52/52. 18/18, 52/52, 0 erros.

## D-080 — Doc-âncora por nicho (`anchorDoc`) + fim do choque `CONTEXT`

**Decisão.** i-N53. O resolvedor do «doc de contexto» deixa de adivinhar o arquivo-âncora por regex de nome (`/CONTEXT|PROJETO|JOGO|OBRA|PRODUTO|CONCEITO|TEMA|SÉRIE|SERIE/i`). Cada nicho **declara** seu âncora em `anchorDoc`; os resolvedores das Instruções (`buildInstr`) e do CEREBRO (`buildClaudeMd`) preferem essa declaração e só caem na regex como retaguarda (nicho sem o campo). Corrige a omissão do âncora no ritual de **4 nichos** que a regex não casava — narrative/`BIBLIA.md`, marketing/`MARCA.md`, pixel/`ESTILO.md`, rpg/`MUNDO.md` — onde o ritual gerado (Instruções E CEREBRO) caía para `CEREBRO → STATUS` e omitia o arquivo em torno do qual o nicho é construído. `custom` declara `anchorDoc:null` («sem âncora» explícito: só `CEREBRO.md`, comportamento idêntico ao atual, agora declarado). Corrige também o **choque `CONTEXT`**: duas linhas do modo ASU e o `CLAUDE.md` do kit-Code cravavam o literal `CONTEXT`/`CONTEXT.md`, que a narrativa e vários nichos não possuem — viraram genéricas («o doc de contexto estável do projeto»). Novo check **G25** (ritual cita o âncora de todo nicho; Instruções nunca citam um `.md` inexistente — testado com ASU on/off). `KIT_VERSION 1.70.1`.

**Por quê.** spec0047 (análise 260716 §A). O resolvedor por regex de nome falhava em silêncio: 4 nichos nunca mandavam ler a própria bíblia/marca/estilo/mundo, e nichos sem `CONTEXT.md` recebiam instrução para um arquivo inexistente (só no modo ASU). Declaração explícita mata a adivinhação; G25 trava a invariante para sempre. Harness: +1 check (G25), 52/52 → 53/53. 18/18, 53/53, 0 erros.

## D-081 — Refino do nicho Narrativa a partir de feedback de 4 projetos reais (spec0048)

**Decisão.** Segunda e última spec do refino narrativo (a spec0047 fez a base). Tudo em `src/niches/narrative.js` (skills/CEREBRO — **teto inalterado**, `N[narrative]` segue em 6702/6900). **B1 — `checagem-continuidade`, 5 erros nomeados novos:** (1) **Narração que hedgeia o próprio POV** — o personagem-foco sempre sabe o que ELE fez/disse/quis; incerteza só é legítima sobre o OUTRO (3ª limitada e 1ª pessoa); (2) **Vazamento de familiaridade cedo demais** — capítulo-ponte logo após um marco que importa linguagem de rotina/intimidade insustentável no tempo curto (variante temporal do capability bleeding); (3) **Transição ausente disfarçada de economia** — cena nova sem a frase mínima de ambientação (onde/quando/o quê); (4) **Eco não verificado** — mudar um fato canônico sem buscar ativamente as reafirmações parafraseadas nos outros arquivos (regra-mãe: fonte única, eco citado); (5) **Craft afirmado sem verificação** — apresentar «regra de ofício» como consenso sem confrontar a prática real (é o P13 dentro da escrita). **B2 — `escrita-serial`, passo PRÉ «a cena já existe?»:** antes de escrever, checar se a cena não foi já escrita e aprovada em algum arquivo do Projeto (reler o capítulo anterior NÃO substitui a busca). **B3 — `escrita-serial`, bloco «processando notas de revisão do autor»:** interpretar antes de transcrever (não colar; separar o que é para a cena do que orienta só o raciocínio; nota longa = processar por inteiro; não dramatizar mecânica na ação). **B4 — gatilho «concluída OU revisada»:** a revisão de capítulo existente dispara o mesmo gatilho triplo (linha do `triggersExtra`, que vive no CEREBRO, + heading na `checagem-continuidade`). **B5 — `textura-mundo`, «eco físico vs. eco comportamental»:** para o reconhecimento tardio de parentesco/identidade, plantar os dois canais (físico visível + comportamental invisível) e deixar o comportamental fazer o trabalho. Novo check **C10** (trava o conteúdo novo; `triggersExtra` conferido no CEREBRO, não nas Instruções). `KIT_VERSION 1.71.0`.

**Por quê.** spec0048 (análise 260716 §B). Cada item vem de um FIX real de projeto em produção: os 5 erros de B1 de My Little Lady FIX-006/007/008, My mother DEC-007 e P13; o passo «a cena já existe?» de My mother FIX-001; o bloco de notas de revisão de I will die (princípios 21-23); o gatilho «concluída OU revisada» de My Little Lady FIX-005; o eco físico vs. comportamental de My Little Lady. Sem pressão de teto — B1/B2/B3/B5 vão para as skills e B4 para os gatilhos (que vivem no CEREBRO). Harness: +1 check (C10), 53/53 → 54/54. 18/18, 54/54, 0 erros.

## D-082 — Universais da base: leva C (spec0049)

**Decisão.** Terceira e última leva do refino narrativo (análise 260716 §C). Três universais entram na base, **todos só no CEREBRO** (teto dos 18 inalterado; nenhum princípio novo, G2 segue 13). **C1:** o princípio `cadence` ganha «pedido composto» — quando vários pedidos vêm numa mensagem, enumerar as partes, executar o que não bloqueia e parar só na decisão que de fato trava (não deixar um pedido soterrar os outros nem transformar tudo em pergunta). **C4:** o princípio `consistency` ganha a armadilha de concordância de gênero/número em rename por busca-e-troca (FIX-003 do projeto Rascunho: trocar «o Assentamento» por «a Consolidação» sem ajustar artigos e adjetivos quebra o texto). **C5:** o bloco «Refino das Instruções» (G19) ganha a regra de sincronia Instruções-curtas ↔ CEREBRO — ao mexer no CEREBRO, checar se as Instruções ainda batem e propor alinhar/regenerar a versão curta se divergirem. Novo check **C11**. `KIT_VERSION 1.72.0`.

**Por quê.** spec0049 (análise 260716 §C). Dois dos cinco universais candidatos se resolveram no estudo e **não entram**: **C3 (ideias do autor como conselho, não comando) já era coberto por P1 «Analisa antes de aceitar»** — é um restatement de domínio, não um buraco. **C2 (nunca pedir nome sem 2–4 opções) NÃO foi promovido a universal** — não se aplica a dev/finanças/pesquisa (lá se escolhe um bom nome direto) e conflita com P2 «não abre menu de opções para decisão óbvia»; é comportamento de trabalho criativo, fica para eventual passada dedicada nos nichos criativos. C1/C4/C5 crescem só o CEREBRO (a linha comprimida dos universais nas Instruções usa só o `b.label`, não a descrição), então o teto dos 18 fica inalterado. Harness: +1 check (C11), 54/54 → 55/55. 18/18, 55/55, 0 erros.

## D-083 — Nomes com opções fundamentadas na ficção, não universal (spec0050)

**Decisão.** C2 da análise 260716 §C — parqueado na spec0049 — resolvido como **comportamento de ficção**, não universal. A regra «nomear vem com 2–4 opções fundamentadas» existia **só na narrativa**, presa ao modo Direção Criativa. Esta spec: **(a) narrativa** — o naming sai do bloco Direção Criativa e passa a valer em **ambos os modos**, enriquecido (uma recomendação por opção; não precisa ser menu formal; nome temporário que valha manter é sinalizado, com alternativas mesmo assim); **(b) game/rpg/comics** — novo behavior `naming` (mesmo caso: elenco e mundo com muitos elementos nomeáveis e nomes temporários ruins). Novo check **C12**. `KIT_VERSION 1.73.0`.

**Por quê.** spec0050 (análise 260716 §C item C2 — decisão do usuário em 260717-1313.txt). Não virou regra universal: dev/produto já resolvem com nome temporário e naming universal conflitaria com P2; o alvo é a **ficção**, onde há muitos personagens/lugares e o autor entrega nomes temporários ruins que quer trocar. Escopo: narrativa (foco) + game/rpg/comics (mesmo caso); fora music/design/animation/dev/etc. (naming lá é raro/próximo do dev — extensão **descartada**). Teto: narrativa **inalterada** (6702 — o enriquecimento cresce só o CEREBRO); game 6798, rpg 6032, comics 5692 (todos < 6900; game é o mais apertado, folga 102). Harness: +1 check (C12), 55/55 → 56/56. 18/18, 56/56, 0 erros.

## D-084 — E-ASU (ASU não cobre binários) + B6 (Retcon no CONTINUIDADE) (spec0051)

**Decisão.** Duas mudanças pequenas e independentes num só ciclo (análise 260716 §E e §B6). **E-ASU:** a seção «Saída de código via ASU» do CEREBRO passa a ensinar que o ASU opera **só em arquivos de texto** (patch por âncora) e **não cobre `.docx`/`.xlsx` nem outros binários** — um documento Word ou planilha sai inteiro para baixar, nunca como instrução ASU. Vale para qualquer nicho que use ASU. **B6:** o template do `CONTINUIDADE.md` da narrativa ganha a seção **opcional «Retcon»** (antes de «Inconsistências encontradas e resolvidas»): quando uma reescrita muda um fato canônico, a memória factual guarda só a **verdade atual**; o histórico da mudança vai para ENREDO.md (trama) ou DECISIONS.md (craft). Enxuta de propósito — sem a tabela de «fontes brutas». Novo check **C13**. `KIT_VERSION 1.74.0`.

**Por quê.** spec0051 (análise 260716 §E + §B6, decisão do usuário em 260717-1313.txt). E-ASU: como é o **KCM** que ensina a usar o ASU, o aviso de que ele não cobre binários deve vir de dentro do produto. B6: separar a verdade atual (memória factual, fonte única) do «porquê» da mudança (rastreável em ENREDO/DECISIONS sem poluir o «o quê»). O **modo de migração/extração (§D) foi DESCARTADO** — não precisa de modo: era organização + script Python mal-implementado + leitura incompleta de caminhos, não uma lacuna de comportamento do kit. Teto: narrativa **inalterada** (6702 — ambas as mudanças são CEREBRO/template, fora das Instruções). Harness: +1 check (C13), 56/56 → 57/57. 18/18, 57/57, 0 erros.

## D-085 — Adesão ao ritual: mount-check por turno + memória×mount + fix vazamento ASU (spec0052)

**Decisão.** Origem no relatório 260722 (projetos ignorando o ritual — respondendo de memória a mounts atualizados). Três correções + dogfood. **C-a:** o princípio universal `check_before_ask` (P8) ganha a lógica **mount-por-turno incondicional** — revisar o mount a CADA turno (novos `.txt`, `_MANIFEST`, arquivos mudados) antes de responder, **sem** depender de sinal do usuário (um «continuar», uma correção ou uma reclamação também pode vir com o mount atualizado) — mais a **comparação memória × mount**: nem tratar o mount como verdade absoluta nem confiar só na memória; se divergem, é provável atualização (estuda); se o mount bate com a memória mas o usuário afirma ter aplicado algo ausente, faz o que dá e **avisa** («o mount não parece atualizado com X»), em vez de inferir cegamente ou regenerar o que já foi feito. Cresce só o CEREBRO (sem teto). **C-b:** gatilho curto no ritual das Instruções (superfície lida todo turno; +81 chars em todos os nichos). **C-c:** fim do **vazamento da nomeação ASU no modo Code** — a linha «Nomes padronizados» só cita `AAMMDD-asuNNNN.yaml` quando o modo ASU está ligado. **Dogfood:** as mesmas correções nos arquivos próprios do KCM (`INSTRUCOES-DO-PROJETO.md` item 4 + `CEREBRO.md` item 8). Novo check **C14**. `KIT_VERSION 1.75.0`.

**Por quê.** spec0052 (relatório 260722-1153, prioridade URGENTE — quebrando projetos ao vivo, à frente do SDD). O erro em campo era responder de memória a um mount já atualizado; a regra antiga dependia de o usuário «sinalizar upload», o que falhava quando o mount vinha junto de um «continuar» ou de uma reclamação. A nuance vai quase toda para o CEREBRO (sem teto); só o gatilho curto entra nas Instruções. NÃO inclui o «padrão de nome de spec nas Instruções» — o nome «spec» muda na spec0053; aqui só o que independe do rename. Teto: nenhum nicho estoura; **`game` fica em 6879/6900 (folga 21) — o mais apertado, a vigiar**. Harness: +1 check (C14), 57/57 → 58/58. 18/18, 58/58, 0 erros.

## D-086 — Rename `spec` → **Work Order (WO)** (spec0053)

**Decisão.** O artefato de aplicação Chat→Code passa a se chamar **Work Order (WO)** — nome de arquivo `AAMMDD-woNNNN-desc.md`, em `meta/workorders/`; comandos `/check-wo` e `/apply-wo`; skill `.claude/skills/apply-wo/` (no gerador) e comandos `.claude/commands/{check,apply}-wo.md` (no próprio KCM). No gerador (`src/index.template.html`): caminho `meta/workorders/`, comando `apply-wo`, identificador JS interno `applyWo`, padrão `AAMMDD-woNNNN-desc.md` e a prosa do fluxo («o chat entrega uma WO; o Code aplica»). Novo check **C15** trava o rename **e** as armadilhas. **Dogfood:** o próprio KCM adota o WO — pasta `meta/specs/` → `meta/workorders/` (git mv, histórico preservado), comandos renomeados, `CEREBRO.md` e `INSTRUCOES-DO-PROJETO.md` atualizados com glossário. `KIT_VERSION 1.76.0`.

**Por quê.** O artefato que chamávamos «spec» **não é uma spec**: é uma **instrução de aplicação** (edições exatas para um agente executar). O nome «spec» (o *que* construir e o que é «pronto») fica reservado para a **spec-de-feature do SDD** (spec0054). **História preservada:** as WOs históricas (spec0001…spec0053) mantêm o nome antigo — renomear em massa quebraria referências cruzadas em DECISIONS/CHANGELOG/STATUS; a numeração continua a sequência (próxima é `wo0054`). Os comentários `(specNNNN)` no código são registro histórico e ficam. **Armadilhas evitadas** (C15 trava): palavras pt-BR com «spec» (`específico`, `especial`…), CSS `aspect-ratio`, e a história `(specNNNN)` — nada de find-replace cego. Harness: +1 check (C15), 58/58 → 59/59. **`game` segue em 6879/6900** (a vigiar). 18/18, 59/59, 0 erros.

## D-087 — SDD leve nos nichos dev e game (wo0054)

**Decisão.** SDD leve entra nos nichos de código (análise i-N7, `meta/analises/260718-ANALISE-i-N7-SDD-NICHOS-CODIGO.md`, itens P1/P2/L3). Importada a **espinha** do Spec-Driven Development (a spec como artefato durável + critério de aceite verificável), **não** a cerimônia do Spec Kit (sem `constitution.md` separada — CONTEXT/JOGO + DECISIONS + princípios já são a constituição; sem CLI; sem 6 arquivos por feature). **P1 — `dev` ganha o modelo `SPEC.md`** (opcional, `cat:"opcional"`): problema, critérios de aceite verificáveis, decisões de design, fora de escopo, passos — copiar para `specs/AAMMDD-nome.md`, uma por feature. **P2 — prompts exigem critérios de aceite:** prompt **J** (dev, «Planejar uma feature ou fase») e prompt **H** (game, «Projetar / revisar uma mecânica») passam a pedir critérios de aceite verificáveis/observáveis antes de codar/implementar. **`game` NÃO ganha arquivo novo** — o teto medido não comporta (6976 > 6900, testado); o reforço vai só no prompt (custo zero no teto), porque o nicho já tem `MECANICAS.md` como spec de mecânica. **L3 — princípio `analyze` ganha cláusula de ambiguidade:** quando o pedido for ambíguo ou de escala de feature, expor lacunas e o que foi assumido ANTES de construir; em tarefa pequena a regra continua sendo fazer, não levantar bandeira (cresce só o CEREBRO, custo zero nas Instruções). Novo check **C16**. `KIT_VERSION 1.77.0`.

**Por quê.** wo0054 (origem: análise i-N7). O teto do `game` é a evidência concreta que molda o desenho: medido em 6976 > 6900 ao testar um arquivo opcional ali — folga de só 21 chars — por isso o design é deliberadamente assimétrico (`dev` ganha arquivo, `game` ganha só prompt). Isso também é a prova dura de que o enxugamento das Instruções (ideia do usuário) precisa vir antes de qualquer nova frente que queira arquivo no `game`. A cláusula de ambiguidade em L3 é limitada a pedido ambíguo/de escala de feature de propósito — sem a segunda metade («em tarefa pequena a regra continua sendo fazer»), viraria o «levantar bandeira em tudo» que o kit evita. Harness: +1 check (C16), 59/59 → 60/60. `dev` 6011/6900 (era 5835, folga 889); `game` 6879/6900 inalterado (folga 21). 18/18, 60/60, 0 erros.

## D-088 — Refino das Instruções vira dever proativo, com liberdade de promover regra (wo0055)

**Decisão.** O bloco «Refino das Instruções do Projeto» (G19) deixa de ser só conhecimento passivo (ensina a refinar, espera alguém puxar) e ganha **dever proativo com gatilho**: o projeto **deve** propor o refino por conta própria — no fim da primeira sessão de trabalho real e, depois, a cada sinal de atrito (regra repetidamente descumprida, instrução que nunca se aplicou, atrito recorrente); não é o usuário quem deveria pedir. Acompanha a **liberdade de promover regra a texto integral**: o projeto decide o que é crítico o bastante para sair da forma curta e voltar ao texto completo nas Instruções — o orçamento é dele para administrar, encolher não é a meta. E o **feedback ao kit**: atrito sem solução local (regra confusa, gatilho que não dispara, lacuna de comportamento do KCM) vira registro em IDEAS.md — desfecho legítimo do refino, não desculpa para não refinar. Novo check **C17**. `KIT_VERSION 1.78.0`. Custo **zero de teto** — tudo entra no CEREBRO (G19), nenhum nicho muda (`game` inalterado, 6879/6900, folga 21).

**Por quê.** Decisão do usuário (260726): *«a prioridade é dar a possibilidade do chat formular sua própria instrução baseada na nossa genérica… isso deveria ser tratado como uma obrigação imposta, pois alguns projetos não entregaram refinamento e eu tenho de pedir — não deveria ser eu pedindo.»* Observado em campo: projetos não refinam sozinhos, e o usuário precisa pedir toda vez. **Pré-condição do enxugamento** (análise 260726-ANALISE-ENXUGAMENTO-INSTRUCOES): entregar Instruções mais curtas só é seguro se o projeto tem o dever E a liberdade de crescer de volta o que precisar — sem esta WO, encolher seria só perda; com ela, é troca de peso genérico por peso relevante. Harness: +1 check (C17), 60/60 → 61/61. 18/18, 61/61, 0 erros.

## D-089 — `meta/analises/` confirmado como RFC/design doc (wo0055)

**Decisão.** O método `meta/analises/` fica **confirmado e mantido**: equivale ao padrão **RFC/design doc** — documento que precede o compromisso, define problema, restrições, opções consideradas e riscos — enquanto `DECISIONS.md` cumpre o papel de **ADR** (o registro *depois* da escolha), `meta/specs/` guarda a spec de feature (SDD) e `meta/workorders/` a instrução de aplicação (WO). Adotado o campo **Status** (Rascunho | Em discussão | Decidida | Implementada | Abandonada | Substituída) e os **elos cruzados** (análise → WO/spec, quando houver → D-0XX, quando registrada), formalizados em `meta/analises/_TEMPLATE.md`. **Análise não vira spec nem muda de pasta** — são artefatos de etapas diferentes do mesmo fluxo. **Regra de proporção:** análise só para mudança não-trivial; mudança pequena vai direto a WO, sem cerimônia.

**Por quê.** A pesquisa feita para a wo0055 (Tarefa D, pesquisa sobre o método `analises/`) mostrou que o artefato já cumpria, na prática, o papel de RFC/design doc havia 11 análises (260703 a 260726) — faltava só nomear o padrão, dar-lhe **Status** visível e **elos cruzados** rastreáveis, para que uma análise antiga não fique "solta" sem se saber se foi decidida, implementada ou abandonada. Sem mudança de comportamento retroativa: análises antigas continuam válidas como estão; o modelo vale a partir daqui.

## D-090 — Enxugamento etapa A: motor do campo `short` curado (wo0056)

**Decisão.** Comportamento de nicho ganha campo opcional **`short`** (4º elemento do array, ou chave do objeto) com **precedência nas Instruções** sobre o corte automático (`shortDef`, 1ª frase, teto 180 chars). `normBehaviors` aceita `short:b[3]`; `buildInstr` usa `b.short || shortDef(b.def)`. `buildClaudeMd` **não muda** — o CEREBRO segue emitindo `b.def` integral, garantindo que a curadoria nunca perde informação, só decide o que fica sempre à vista. **A regra de exceção fica embutida na mecânica:** comportamento sem `short` mantém o corte automático — não preencher é a forma de dizer «este fica como está», nada a configurar. Novo check **C18** (motor instalado + contrato: nada some das Instruções, definição completa no CEREBRO, `short` comprime de fato). `KIT_VERSION 1.79.0`. **Esta WO não muda uma palavra de conteúdo** — nenhum nicho preenche `short` ainda; a curadoria é a WO-B.

**Por quê.** Origem: `meta/analises/260726-ANALISE-ENXUGAMENTO-INSTRUCOES.md`, etapa A do plano A→B→C aprovado. **Achado que corrigiu a análise:** a análise supunha que as Instruções carregavam a definição integral dos comportamentos — não é bem assim, o corte por `shortDef()` já existia; o que faltava não era *cortar*, era **curar** (a frase que sobra hoje é a primeira do texto, escolhida por acaso, não a melhor síntese da regra). Isso trocou o desenho de «criar um sistema de compressão» por «adicionar um campo curado opcional com precedência» — mudança mais simples e sem risco de perda de informação. **Prova de neutralidade:** `buildInstr` dos 18 nichos fica byte-idêntica (nenhum `short` preenchido ainda); `buildClaudeMd` difere só no carimbo de versão. Harness: +1 check (C18), 61/61 → 62/62. `game` inalterado, 6879/6900 (folga 21). 18/18, 62/62, 0 erros.

## D-091 — Enxugamento etapa B, 1ª leva: curadoria de `game`, `narrative`, `career`, `rpg` (wo0057)

**Decisão.** 28 frases curadas no campo `short` dos comportamentos de `game` (9), `narrative` (6), `career` (6) e `rpg` (7); as definições integrais permanecem intactas no CEREBRO. **Correção de expectativa:** a economia real foi de **330–518 chars/nicho** (a análise de origem projetava ~2000–2775, porque comparava com a definição integral em vez do `shortDef` já vigente desde antes da wo0056). Medido: `game` 6879→**6361** (folga 21→**539**), `narrative` 6783→**6453** (folga 117→**447**), `career` 6260→**5803** (folga **1097**), `rpg` 6113→**5654** (folga **1246**). `game` saiu de 21 para 539 chars de folga — a parede que bloqueava novas frentes caiu. **Regra de exceção aplicada:** `narrative/no_overdoc` (39 chars) e `rpg/pc_center` (77 chars) seguem sem `short` — já são mínimos, curar não ganharia nada; não preencher é a forma de declarar a exceção (mecânica da D-090). A curadoria também **corrigiu linhas que eram afirmação, não regra** (ex.: `scope_killer` dizia «scope creep é a maior causa de jogos indie não terminados»; agora diz o que fazer). `KIT_VERSION 1.80.0`. Nenhum check novo; **C18 passa a reportar `ok (28 curados)`**. 18/18, 62/62, 0 erros.

**Por quê.** Origem: análise 260726, etapa B (por levas, nichos apertados primeiro), com a regra de exceção da D-090 em ação pela primeira vez. A correção de expectativa importa para o planejamento da WO-C: o resto do ganho de espaço terá de vir dos papéis dos arquivos e da poda de markdown, não dos comportamentos — a curadoria de frase já deu o que tinha para dar nesta leva. Integridade verificada manualmente: o CEREBRO da narrativa continua com o protocolo-sanduíche integral e os dois modos de colaboração; nada de estrutura se perdeu.

## D-092 — Bloco de fecho de turno padronizado e condicional (wo0058)

**Decisão.** O fecho de turno passa a ter **formato fixo e condicional**: Estado · Próximo passo · Notas (arquivar/manter) · Config recomendada por raia · Handoff — emitindo só as linhas com conteúdo real (linha sem conteúdo real não aparece; nunca escrever «nada a arquivar» nem inventar handoff). Origem: pedido do usuário (260726-0842) depois do padrão emergir na prática das sessões do KCM — *«com cada linha estruturada e organizada assim... esse tipo de protocolo padronizado e identificável é excelente disciplina»*. Resolve duas dores observadas: (a) o usuário tinha de **perguntar** o que arquivar; (b) as recomendações de config vinham confusas, sem dizer **para qual raia**. Absorve **i-N44/i-N45** e o nome `AAMMDD-HANDOFF-BRIEF.md` (nota 260720) — o nome vive no protocolo de fecho, não como arquivo obrigatório no CEREBRO. Gatilho de 159 chars nas Instruções («Feche o turno com o bloco padrão…»); a estrutura completa (as cinco linhas + a regra de condicionalidade) fica no CEREBRO, grátis. **Dogfood:** o próprio KCM adota o bloco em `INSTRUCOES-DO-PROJETO.md` e `meta/CEREBRO.md`, com as raias que usa de fato — **Chat** (planejamento) e **Code** (execução). Novo check **C19**. `KIT_VERSION 1.81.0`. Teto medido: `narrative` 6453→**6612** (folga 288), `game` 6361→**6520** (folga 380), `career` **5962**, `rpg` **5813** — nenhum nicho estoura. 18/18, 63/63, 0 erros.

**Por quê.** A primeira versão do gatilho custava 245 chars e derrubava `narrative` a 201 de folga — comia metade do ganho da wo0057; foi enxugado para 159 antes de fechar. Lição registrada: cada linha nova nas Instruções custa em todos os 18 nichos simultaneamente; o lugar padrão de conteúdo novo é o CEREBRO (grátis, sem teto), não as Instruções curtas.

## D-093 — Enxugamento etapa B, 2ª e última leva: curadoria dos 13 nichos restantes (wo0059)

**Decisão.** 68 frases curadas no campo `short` dos 13 nichos restantes — dev (3), design (5), client (5), marketing (5), research (6), product (4), business (3), pixel (5), brainstorm (6), music (6), cuisine (7), animation (7), comics (6); `custom` não tem comportamentos próprios, nada a curar. Com os 28 da wo0057, totaliza **96 frases curadas nos 18 nichos** — **WO-B concluída**. Definições integrais preservadas no CEREBRO. Economia de **130–531 chars/nicho**: dev 6170→6038, design 6151→**5714**, client 6069→5753, marketing 5620→5439, research 6151→**5732**, product 5564→5253, business 5398→5268, pixel 5844→5453, brainstorm 5908→**5411**, music 5769→5468, cuisine 5869→**5338**, animation 5962→5617, comics 5932→5563. Nenhum nicho estoura. **Regra de exceção aplicada** (mecânica da D-090): 19 comportamentos ficaram sem `short` por já serem mínimos (≤80 chars) — `dev/preserve`, `dev/rootcause`, `dev/minimal`, `design/scope_rounds`, `client/writeitdown`, `marketing/platformnative`, `research/citelock`, `product/successmetric`, `product/riskcall`, `business/assumptions`, `business/numbercheck`, `business/counterargue`, `pixel/timing_first`, `pixel/consistency_lock`, `brainstorm/mirror_not_echo`, `brainstorm/criteria_transparent`, `music/ref_lens`, `comics/page_architecture`, `comics/script_for_artist`. Os dois nichos mais apertados seguem sendo `narrative` (6612, folga 288) e `game` (6520, folga 380) — inalterados nesta WO, porque receberam o gatilho da wo0058 depois da curadoria da wo0057. `KIT_VERSION 1.82.0`. Nenhum check novo; **C18 passa a reportar `ok (96 curados)`**. 18/18, 63/63, 0 erros.

## D-094 — WO-C: correção do bloco de fecho + poda + migração para os `meta/` (wo0060)

**Decisão.** Escopo **reduzido** por decisão do usuário — os **papéis dos arquivos ficam como estão** (folgas de 862–1647 na maioria dos nichos tornavam a compressão desnecessária, e ela custaria clareza sem ganho necessário). Entregue: **(a) correção do bloco de fecho** da wo0058, que tinha saído com ordem e rótulos errados — formato correto é **Próximo → Estado → Arquivar/Manter → Config recomendada (lista por raia) → Handoff**, com «Próximo» explicitamente **antes do divisor** e o resto depois; o bloco passa a ser **declarado personalizável** pelo projeto (pode ganhar linha própria para um dado recorrente — prazo, custo, publicação, estoque — ou perder a que nunca se aplica, via refino), como manda o dever de auto-refino da wo0055; **(b) poda do cabeçalho auto-referencial** das Instruções (explicava o documento para quem já estava lendo o documento; −110 chars nos 18 nichos); **(c) regra nova de migração**: personalização genérica vinda do formulário de montagem serve para **preencher** os arquivos de contexto, e depois de aplicada não precisa continuar ocupando as Instruções — o projeto deve propor mover, deixando nas Instruções só identidade, ritual, gatilhos e disciplina de entrega. Check **C19** atualizado (rótulos do array + 4 asserções novas: ordem de «Próximo», frase «não uma jaula», regra de migração, poda do cabeçalho). `KIT_VERSION 1.83.0`. **Enxugamento A→B→C concluído.** Teto medido: `narrative` 6612→**6467** (folga 433), `game` 6520→**6375** (folga 525), `dev` 6038→5893 (folga 1007), `career` 6049→5817 (folga 1083). Nenhum nicho estoura. 18/18, 63/63, 0 erros.

**Por quê.** A wo0058 introduziu o bloco de fecho com a ordem errada (Estado antes de Próximo) e rótulos que não bateram com o formato aprovado no planejamento — corrigido aqui porque a wo0059 (curadoria dos 13 nichos) tinha prioridade e não devia carregar a correção junto. A migração para `meta/` fecha o ciclo do enxugamento: a etapa A instalou o motor (`short`), a etapa B curou o conteúdo existente, e esta etapa C ensina o projeto a **não deixar peso genérico se acumular** nas Instruções desde a origem (o formulário de montagem), em vez de só cortar o que já acumulou.

**Por quê.** Origem: análise 260726, etapa B, 2ª e última leva — fecha o plano A→B→C aprovado para a etapa B. Com a WO-B concluída, o que resta de ganho de espaço (WO-C) vem dos papéis dos arquivos e da poda de markdown, não mais dos comportamentos — a curadoria de frase já deu o que tinha para dar nos 18 nichos. Integridade verificada: o CEREBRO de `cuisine` segue com a definição integral de `cost_margin` (incluindo «plate cost»); nenhum comportamento desapareceu das Instruções.

## D-095 — Nome do handoff nos prompts de transferência e retomada (wo0061)

**Decisão.** O nome `AAMMDD-HANDOFF-BRIEF.md` passa a constar nos **prompts E (transferir agora) e F (retomar após transferência)**, não só no CEREBRO — prompt E diz «Gere um **`AAMMDD-HANDOFF-BRIEF.md`** (arquivo NOVO, ...)»; prompt F diz «Leia o `AAMMDD-HANDOFF-BRIEF.md` da conversa anterior». É o prompt que **manda gerar** o arquivo, então é ali que a convenção evita cada projeto inventar o próprio nome. Fecha a nota `260720-2129` e as ideias **i-N44/i-N45** (a wo0058/D-092 já as tinha fechado pelo bloco de fecho, mas o nome só vivia no CEREBRO — o pedido original mirava o prompt). **`UPDATE_PROTOCOL` revisado nesta passada e mantido como está** — entrega arquivo inteiro, conjunto consistente na mesma leva, higiene aplicada na montagem; não precisa refino. Novo check **C20**. `KIT_VERSION 1.84.0`. **Custo zero de teto** — prompts ficam fora do `N[]` das Instruções; `narrative` segue 6467, `game` 6375. Harness **18/18, 63/63 → 64/64, 0 erros**.

**Por quê.** Origem: nota `260720-2129` — *«era para ter criado um nome de padronização dos Handoff… pode ser adicionado ao prompt de transferência (e não ao cérebro e tudo mais)»*. As wo0058/wo0060 puseram o nome no CEREBRO (bloco de fecho), mas o pedido original era o prompt de transferência em si — é ali que o nome faz diferença prática, porque é o prompt que manda gerar o arquivo. Parqueado para a próxima fase: template da pasta `analises/` (decidido `analises/` em pt-BR; falta o template com `Status` + elos cruzados e o diálogo com o projeto que usa `design/`).

## D-096 — Template da pasta `meta/analises/` + registros pendentes da fase (wo0062)

**Decisão.** `meta/analises/_TEMPLATE.md` ganha o texto-guia em cada seção (Problema/Restrições/Opções/Recomendação/Riscos/Ponto de decisão) — o modelo básico já existia desde a D-089 (wo0055), só com os títulos; esta passada o deixa autoexplicativo. `meta/CEREBRO.md` (seção de convenções) ganha a **convenção de nome** (`AAMMDD-ANALISE-<assunto>.md`) e o **funil explícito**: análise → WO (`meta/workorders/`) → `DECISIONS.md`, com a spec de feature (`meta/specs/`) reservada ao trabalho de produto. **Registros pendentes da fase fechados:** cabeçalho de Status (Implementada/Vira/Decisão) aplicado a `260726-ANALISE-ENXUGAMENTO-INSTRUCOES.md` (Vira: wo0056/wo0057/wo0059/wo0060 · Decisão: D-090/D-091/D-093/D-094) e a `260716-ANALISE-REFINO-NARRATIVE.md` (Vira: wo0047–wo0051 · Decisão: D-080/D-081/D-084); `.flatdropignore` — modificação pendente de várias sessões (`meta/specs/*` → `meta/workorders/*`, coerente com o rename da D-086/wo0053) — **commitada**, por ser correção real e não ruído; três itens novos registrados em `meta/IDEAS.md` como abertos para a próxima fase (ensinar o produto sobre `analises/`, validar em campo a wo0052, avaliar entregar `/check-wo` aos projetos). **Achado que não foi corrigido:** `meta/analises/260718-ANALISE-i-N7-SDD-NICHOS-CODIGO.md` — citada como origem da wo0054 (D-087) — **não está no repo**; não foi recriada (regra dura: não inventar conteúdo de análise a partir de memória). **Doc-only: produto intocado**, sem bump de `KIT_VERSION`, harness inalterado **18/18, 64/64, 0 erros**.

**Por quê.** Fecha a fase de enxugamento/handoff (D-090 a D-095) com o repo íntegro e sem pendência de registro, para a próxima conversa ler `meta/` como fonte de verdade sem precisar reconstruir contexto de memória. O `.flatdropignore` estava pendente havia várias sessões, sempre fora de escopo das WOs anteriores — resolvido aqui em vez de deixado poluindo o `git status` indefinidamente. A análise `260718` ausente é um buraco real no histórico (a wo0054/D-087 cita um arquivo que nunca chegou a ser commitado) — registrado como gap conhecido, não mascarado.

## D-097 — «Análise antes do compromisso» vira convenção do produto (pasta preguiçosa) (wo0063)

**Decisão.** O produto passa a ensinar a convenção `meta/analises/` aos projetos **gerados**, não só ao próprio KCM: os 18 nichos recebem a seção nova «Análise antes do compromisso» no CEREBRO gerado (onde, o que tem dentro, medir antes de propor, a análise não decide sozinha, funil via `analiseFunil()`, cláusula de adoção para projeto que já usa outro nome) + o gatilho de 145 chars nas Instruções + a linha na tabela «Como manter os documentos». **Opções consideradas:** (A) manter só no KCM — mantém o problema (projetos-filhos já produziam documentos equivalentes sem nome nem formato comum); (B) pasta `analises/` pré-criada no zip — descartada: pasta vazia é ruído e o kit já erra por excesso de arquivo; (C) **convenção ensinada + pasta preguiçosa** — escolhida: a pasta só nasce quando a primeira análise for escrita, e a mesma regra vale para `specs/`. Consequência: projeto que já escreve esse tipo de documento com outro nome (`design/`, `estudos/`, `rfc/`) não é renomeado por conta própria — o assistente propõe, o usuário decide. **Higiene do FlatDrop registrada como regra escrita** (mesma decisão): modelo (`_TEMPLATE.md`) e guia (`_GUIA*.md`) de pasta ignorada **sempre** voltam com `!`, na mesma leva em que nascem — faltou exatamente isso na wo0062, e o usuário teve de arrastar o `_TEMPLATE.md` à mão. `.flatdropignore` gerado corrigido: `meta/workorders/*` (não mais `meta/workorders/`) — a receita antiga reincluía com `!` **por baixo de uma pasta excluída por inteiro**, o que não funciona. Novo check **C21**. `KIT_VERSION 1.85.0`. Teto medido: `narrative` 6612 (folga 288), `game` 6520 (folga 380), `dev` 6038 (folga 862), `career` 5962 (folga 938) — nenhum nicho estoura. Harness **18/18, 64/64 → 65/65, 0 erros**.

**Por quê.** A §4 do `260727-HANDOFF-BRIEF.md` deixou em aberto «Ensinar o produto sobre `analises/`?» (fechada em IDEAS como pendência da D-096). A convenção provou valor no próprio KCM (D-089/D-096) e os projetos-filhos já sentiam a falta de um nome/formato comum para o documento que precede uma decisão não-trivial. A pasta preguiçosa evita o trade-off falso entre "ensinar a convenção" e "não inchar o kit com pasta vazia".

## D-098 — Bloco de fecho v2: `Próximo` carrega o pedido de volta; `Arquivar / Manter` vira lista (wo0064)

**Decisão.** O bloco de fecho de turno recebe **duas melhorias nascidas do uso real**: **(1)** o item **Próximo** ganha uma segunda parte — **(a) Ação** (a próxima coisa concreta) e **(b) Peça no próximo turno** (a frase já redigida que o usuário pode devolver para retomar sem reconstruir contexto), economizando um turno inteiro de negociação; **(2)** **Arquivar / Manter** deixa de ser prosa corrida e vira **lista** (uma linha **Arquivar:**, uma linha **Manter:**), como **Config recomendada** e **Handoff** já eram. Check **C19** ganha 4 asserções novas (sem check novo — segue **65/65**). **Custo de teto zero**: as duas mudanças vivem só no CEREBRO gerado, e o gatilho das Instruções não muda uma vírgula (`narrative` segue **6612**, folga 288; `game` **6520**, folga 380). **Achado da mesma verificação, registrado aqui:** o `meta/CEREBRO.md` do **próprio KCM** tinha ficado na versão **pré-wo0060** — ordem antiga (Estado → Próximo → Notas) e o rótulo antigo «Notas» — o dogfood não tinha sido atualizado quando o produto foi corrigido na wo0060. Corrigido nesta WO junto com a higiene de `CLAUDE.md`/`BUILD.md`/`meta/CONTEXT.md` (17→18 nichos, vocabulário `spec`→WO — o `CLAUDE.md` da raiz, lido pelo Claude Code em toda sessão, ainda dizia que a regra de ouro era **17/17**). `KIT_VERSION 1.86.0`. Harness **18/18, 65/65, 0 erros**.

**Por quê.** O formato nasceu na wo0058 e já tinha sido corrigido uma vez na wo0060 — é refinado pelo uso, não desenhado de uma vez. A segunda parte do `Próximo` resolve um atrito real (o usuário reformulando o pedido do zero a cada turno); a lista alinha o item aos dois formatos que já funcionavam bem. O achado do dogfood desatualizado é o motivo estrutural por trás da tarefa de higiene: quando o **produto** muda de formato, o **CEREBRO do próprio KCM** precisa entrar na mesma WO — senão a régua com que o KCM se mede diverge da régua que ele ensina, e ninguém nota porque nenhum check olha para os docs-âncora (`CLAUDE.md`, `BUILD.md`) que citam números como "17/17" em prosa solta.

## D-099 — O bloco de fecho tem raia: planejamento fecha com o bloco, execução fecha com relatório (wo0065)

**Decisão.** O Claude Code passou a emitir o bloco de fecho de turno por conta própria (nota `260727-1833.txt`), sem ninguém ter pedido — a seção do `meta/CEREBRO.md` dizia «**Todo** turno de trabalho termina com este bloco» sem dizer **de quem** é a raia, e a wo0064 deixou a seção mais fresca, o que provavelmente selou a adoção. O prejuízo é concreto: o Code trocou o **relatório de trabalho** (o que fez, o que encontrou, o que fugiu do texto da WO) por um **formulário** preenchido com «nada avulso» e «sem WO pendente» — vazio é pior que relatório, porque perde a única informação que só quem executou tem, e de quebra violou a própria regra condicional do formato (linhas vazias que ele proíbe). **Opções consideradas:** (A) deixar como está — o Code continua trocando relatório por formulário; (B) tirar o bloco do CEREBRO e deixá-lo só nas Instruções — quebraria o projeto vanilla, que não tem Instruções separadas; (C) **dar dono ao bloco** — escolhida: o bloco é da raia de **planejamento** (chat); quem **executa** no Claude Code fecha com **relatório**. Consequência: `meta/CEREBRO.md`, `CLAUDE.md` (raiz), `.claude/commands/wrap.md` e `INSTRUCOES-DO-PROJETO.md` do próprio KCM passam a dizer isso explicitamente; o `CLAUDE.md` gerado e a skill `apply-wo` do kit-Code (produto) passam a mandar **relatar**. **Duas disciplinas de entrega que vinham falhando no chat, corrigidas junto:** a regra «WO nunca vai sozinha» (linha `/apply-wo <arquivo>` junto) subiu das Instruções (lidas em toda mensagem) para reforçar o que só vivia no CEREBRO (lido no início da sessão) — regra que precisa valer em todo turno e mora só no CEREBRO evapora, foi o que aconteceu com essa mesma linha (existia na D-030, sumiu na prática); e o bloco `git` parcial (só `add`, sem o `commit`) passa a ser proibido em prosa. **Fim dos resíduos do rename `spec`→WO (wo0053) no kit do Claude Code:** o check C15 vigiava caminhos e nome de comando, mas não a prosa — `CLAUDE.md` gerado e skill `apply-wo` ainda diziam «aplica uma spec», argumento rotulado `Spec: $ARGUMENTS`; nove ocorrências corrigidas (6 na prosa geral do template, 4 no kit do Code). Novo check **C22**. `KIT_VERSION 1.87.0`. Teto: padrão inalterado (`narrative` 6612, `game` 6520); `dev` 6038 → **6117** (folga 783, por causa da linha `/apply-wo` condicional a `codeModeOn()`). Harness **18/18, 65/65 → 66/66, 0 erros**.

**Por quê.** O achado não é só "o Code fez algo que não devia" — é que a instrução que causou isso estava tecnicamente correta («todo turno termina com o bloco») e ambígua só na dimensão que importava (de quem é a raia). Regra escrita sem dono se espalha para quem a lê primeiro. A lição de método vale para qualquer regra futura no CEREBRO que fale de "todo turno": nomear a raia não é excesso de formalismo, é o que impede um agente disciplinado de aplicar corretamente uma regra ambígua no lugar errado.

## D-100 — A cópia não é a fonte da verdade; análises voltam ao mount; a instrução viva é a do painel (wo0066)

**Decisão.** No turno anterior, o chat reentregou a wo0065 **já aplicada** — linha `/apply-wo` e handoff de arquivos que já estavam no repo — porque não releu o mount: o relatório do Code (`260727-2216.txt`, com o commit `4bddaa0` e o achado do `.flatdropignore`) estava lá desde antes do turno. A causa não é distração, é estrutural: o chat mantinha um **sandbox reconstruído do mount** para testar a WO, e a partir do momento em que o sandbox existe, ele passa a *parecer* o estado do projeto — a releitura do mount vira redundância aparente, embora o sandbox congele no instante em que nasce enquanto o repo anda. **Dado que confirma a gravidade:** o `src/index.template.html` do repo era **byte-idêntico** ao do sandbox — a cópia estava tecnicamente correta quanto ao produto, e mesmo assim levou ao erro, porque o que mudou não foi o código, foi **o estado do trabalho**. **Opções consideradas:** (A) reforçar a regra de releitura que já existia — descartada, ela já existia (item 4 do ritual) e não impediu o erro; (B) proibir sandbox — descartada, é o sandbox que faz a WO chegar testada, e a própria wo0065 provou o valor (template byte-idêntico ao aplicado); (C) **nomear a armadilha e atacar a causa** (a ilusão de estado, não a falta de leitura) — escolhida. Consequência: regra nova nas `HYGIENE_RULES` (produto, CEREBRO gerado dos 18 nichos), armadilhas **15** e **16** no `meta/CONTEXT.md` §7, `meta/analises/*` reincluído no `.flatdropignore` (análise «Em discussão» que o chat não vê no turno seguinte não é discutida, é reescrita do zero), e duas regras novas no `meta/CEREBRO.md` («a cópia não é a fonte da verdade» + «a instrução viva é a do painel», esta última consequência direta de `437fd39`: o `INSTRUCOES-DO-PROJETO.md` do repo é backup versionado, quem vale é o texto de Projeto → Instruções). Novo check **C23** (regra presente nos 18 CEREBROs, ausente das Instruções — custo de teto zero, provado). `KIT_VERSION 1.88.0`. Teto inalterado: `narrative` 6612, `game` 6520, `dev` 6117. Harness **18/18, 66/66 → 67/67, 0 erros**.

**Por quê.** A regra de releitura por turno (item 4 do ritual, várias versões de idade) fala de «reler o mount», não de «desconfiar da própria cópia» — e por isso não pegou o caso em que a cópia é boa mas o estado mudou. Cópia correta e estado errado é a forma mais traiçoeira desta armadilha, porque nenhuma checagem de conteúdo a detecta; só a disciplina de reler antes de afirmar pendência ou reentregar. As duas armadilhas dependentes (análises fora do mount, instrução comparada contra o arquivo versionado em vez do painel) são a mesma raiz com outra roupa: tratar uma cópia — do repo, de uma pasta ignorada, de um arquivo backup — como se fosse a fonte da verdade.

## D-101 — Convivência gerado × manual: bloco marcado, verificação no ponto de uso, HUB aposentado (wo0067)

**Decisão.** Primeiro ciclo completo de um projeto (FlatDrop 0.14.0) sob as regras pós-v1.87 devolveu doze itens; esta WO aplica os cinco de maior valor. **(1) Convivência gerado × manual.** O `.flatdropignore` que o kit emite passa a ter os marcadores `# >>> flatdrop-editor` / `# <<<` — regra dentro (o que o editor do FlatDrop reescreve a cada salvamento), comentário fora (sobrevive porque o editor só toca o bloco), nada depois do fim (vale a última regra que casa). Corrige de quebra o bug que o FlatDrop apontou: o gerador ensinava `pasta/*` mas ainda emitia `logs/` na forma antiga, e mandava reincluir `!meta/analises/_TEMPLATE.md` sem o `meta/analises/*` que faz o `!` valer — o par agora vem completo. **Opções consideradas** para a frase sobre o motivo do `pasta/*`: (A) manter «o `!` não reinclui» (o texto antigo, impreciso); (B) trocar para «é só a poda de diretório» (a correção que o FlatDrop mediu com PathSpec); (C) **dizer as duas coisas** — escolhida: a poda é a causa comum nas ferramentas, mas no git puro a limitação é normativa e documentada, e quem lê precisa acertar nos dois mundos. **Recusado:** substituir a frase antiga pela nova sem a ressalva do git puro — perderia precisão para o caso mais comum de todos. **(2) Verificação no ponto de uso.** O campo **Estado** do bloco de fecho agora exige que o dado venha de leitura feita **neste turno** e admite «não verificado nesta rodada» como resposta de primeira classe — campo obrigatório sem dado fresco empurra para a memória, que logo após entregar um trabalho é a *expectativa* de que ele foi aplicado, não observação. A regra «a cópia não é a fonte da verdade» (D-100) já existia, mas morava em «Regras de higiene», longe de onde ela quebra — regra sem gatilho no ponto de uso é decoração. **(3) Gatilho concreto de análise.** Some ao lado de «mudança não-trivial» (subjetivo) o teste **«mudar o formato de um artefato que outra pessoa — ou o você do futuro — vai ler ou editar»**, testável e que teria pego as três correções que exigiram redesenho na sessão do FlatDrop. **(4) Princípio do artefato gerado.** Novo item nas `HYGIENE_RULES`: artefato gerado que convive com edição humana precisa enxergar o que existe fora dele, ter precedência definida por posição, e nunca desfazer o que não é seu — o `.flatdropignore` e, antes, o apêndice do CEREBRO já tropeçaram no mesmo padrão. **(5) HUB de infraestrutura aposentado.** O `HUB.md` da raiz (toolchain KCM·ASU·FlatDrop, escrito à mão) estava parado desde 2026-07-03 — quatro meses de versões atrás — e as três frentes já se coordenam bilateralmente pelo mount e pelo «Feedback para o Kit» (esta WO inteira nasceu de um feedback que chegou sem o HUB). Os três itens da sua caixa de entrada foram conferidos contra o código antes de apagar: C4 (diretriz ASU) já aplicado; ASU nos próprios docs vira nota no IDEAS; sinalização dos modos ativos parcialmente aplicada (falta na tela, abre item no IDEAS). Os **contratos** (a única coisa do HUB que o KCM ainda usava) migraram para uma subseção nova ao final da §8 do `meta/CONTEXT.md`. **Não** se mexeu no `buildHub()` do produto — é feature viva para grupos de projetos de conteúdo, coisa distinta do HUB de infraestrutura que morreu aqui. **Achado fora do texto literal da WO:** o arquivo vive na **raiz** do repo (`HUB.md`), não em `meta/HUB.md` como o texto da WO nomeia — mesmo arquivo, caminho diferente do descrito; removido do local real. Novo check **C24**. `KIT_VERSION 1.89.0`. Teto inalterado: `narrative` 6612, `game` 6520, `dev` 6117. Harness **18/18, 67/67 → 68/68, 0 erros**.

**Por quê.** Os cinco itens compartilham a mesma lição: uma regra correta que não está no lugar onde o erro acontece, ou um formato que não distingue o que é seu do que é do outro, não protege ninguém — só parece proteger. O HUB aposentado é o mesmo tema em escala de processo: coordenação que não é mais usada continua «documentada» só até alguém confiar nela por engano.

## D-102 — A releitura ganha gatilho; o campo Estado fica (wo0068)

**Decisão.** A nota `260728-2029.txt` do FlatDrop dissecou por que o assistente afirmou que uma WO estava pendente tendo dois `.txt` no mount — quatro causas. Três já tinham antídoto pela wo0067: **previsão vestida de observação** (o campo Estado exige leitura feita naquele turno), **campo obrigatório induz confabulação** («não verificado nesta rodada» virou resposta de primeira classe) e **regra longe do ponto onde quebra** (a exigência mudou para dentro da descrição do campo). A quarta — **trabalho pedido expulsa ritual não-pedido** — ficou sem antídoto: as oito perguntas da mensagem tinham gatilho, a releitura do mount não tinha nenhum, e o padrão é invertido — a mensagem que mais empurra a releitura para fora é a que tem mais chance de vir com o mount novo, porque quem pede muito costuma ter subido algo antes de pedir. **Opções consideradas:** (A) remover o campo Estado e o bloco de fecho — descartada: tirar o campo elimina o sintoma e mantém a causa, porque sem ele a afirmação de estado migra para a prosa, onde não há rótulo nem lugar para dizer «não verifiquei» (um campo que aceita essa resposta é autodeclaratório — torna a resposta honesta mais barata que a inventada, o único mecanismo que funciona de verdade); (B) só reforçar a regra existente com mais texto — descartada, é o mesmo padrão que já falhou nas outras três causas antes do wo0067 nomear a armadilha; (C) **dar gatilho à causa 1 e nomear os quatro modos de falha como regra de higiene** — escolhida. Consequência: a linha do gatilho nas Instruções troca a lista de exemplos («já subi», «veja o txt»...) — que ensinava a *esperar o sinal*, o hábito errado — por «inclusive, e principalmente, quando eu não sinalizo upload» + «mensagem cheia de pedidos é onde essa releitura mais falha»; os 66 chars economizados pagam a maior parte dos 82 do gatilho novo (saldo universal **+16**). Os quatro modos de falha (as duas causas do wo0067 renomeadas + as duas desta WO) entram como item novo nas `HYGIENE_RULES` do CEREBRO gerado. **Junto, no mesmo protocolo de update:** o `_UPDATE-PROMPT` passa a pedir o estado do repo (versão/commit) antes de comparar qualquer arquivo — comparar sem saber o estado atual é comparar com memória; **template genérico deixa de ser candidato a substituir arquivo vivo refinado** (`CLAUDE.md`, `.claude/*`, skills e os `meta/` já especializados caem por padrão em (c), não em escolha oferecida a cada update) — a única exceção é formato descontinuado, que sempre migra (hoje: `.claude/commands/` → `.claude/skills/<nome>/SKILL.md`); e o manifesto do `SPEC.md` no nicho `dev` passa a dizer que é modelo de spec-de-feature (Spec-Driven Development), sob demanda, e **não** o modelo das WOs — o mal-entendido spec×WO já custou uma migração de vocabulário inteira no FlatDrop (DEC-023 deles). Novo check **C25**. `KIT_VERSION 1.90.0`. Teto: `narrative` 6612 → **6628** (folga 272), `game` 6520 → **6536** (folga 364), `dev` 6117 → **6334** (folga 566, o `role` do `SPEC.md` aparece no manifesto de arquivos). Harness **18/18, 68/68 → 69/69, 0 erros**.

**Por quê.** As três primeiras causas tinham antídoto porque cada uma tocava um dado (o campo Estado); a quarta não tinha dado nenhum para ancorar a correção — é a ausência do próprio gesto de reler, não um preenchimento malfeito dele. Por isso o antídoto não podia ser "mais um campo": tinha de ser um gatilho na regra que já manda reler a cada turno, deixando explícito que o caso em que ela mais falha é exatamente o caso em que ela mais importa. Manter o campo Estado e o bloco de fecho, em vez de removê-los, segue a mesma lição da D-100/D-101: a resposta a uma regra que falhou não é apagar o mecanismo, é encontrar o ponto exato onde ele quebra e reforçar ali.

## D-103 — Curar antes de travar: as linhas de modo perdem a duplicação, não a regra (wo0069)

**Decisão.** A análise `260727-ANALISE-teto-por-configuracao.md` mediu o problema: com **Modo Code + ASU** ligados, **13 dos 18 nichos** entregavam Instruções acima do teto de 6.900, pior caso **8.097** (`narrative`). Cinco opções na mesa — (A) documentar e aceitar, (B) subir o teto, (C) teto por configuração, (D) curar as linhas de modo, (E) escopar por nicho. O autor respondeu (2026-07-29): **(B) recusada** — subir o teto daria margem para os projetos engordarem as Instruções; o teto só sobe quando o custo real de token/caractere avançar, não para acomodar o que já cresceu. **(E) descartada**, como a análise recomendava. **(A) adotada como complemento**, não resposta isolada. **(D) aceita e aplicada nesta WO**; **(C) aceita, mas só depois de (D)** — travar sem curar carimbaria o tamanho atual como orçamento aceito. Consequência: a linha do ASU nas Instruções, a linha de feedback do ASU, e as duas linhas de `.gitignore`+README perdem a duplicação com o que o CEREBRO gerado **já** detalhava por completo (`Saída de código via ASU (patch)`, `Artefatos de repo`) — a mesma arquitetura que a wo0056-A validou para os princípios (versão curta na Instrução, definição completa no CEREBRO, check nas duas pontas). A linha do commit perde «Não pule o commit», redundante com o «ENTREGUE» que abre a mesma frase. **Informação nova do autor, que muda o texto do ASU no CEREBRO:** ele aplica as instruções **pela interface** do ASU e guarda o `.yaml` fora da raiz do projeto — o trabalho do assistente termina no `.yaml` **válido**; como o usuário aplica e onde guarda não é assunto da conversa, e o CEREBRO passa a proibir explicitamente inventar instrução de execução ou pasta de destino. Novo check **C26** prova as duas pontas (curto na Instrução, completo no CEREBRO) e vigia o incremento dos modos (limite de vigilância 950, hoje **901**). `KIT_VERSION 1.91.0`. **Números medidos:** nichos acima do teto no combo Code+ASU caem de **13 para 2**; incremento máximo do **+Code** cai de 779 para **529**; incremento máximo do **+ASU** cai de 690 para **372**; incremento total dos modos (medido no C26) cai de **1469 para 901**. Configuração padrão: `narrative`/`game` inalterados (todas as linhas curadas são condicionais aos modos); `dev` cai de 6334 para **6084** (folga 816), pela fusão `.gitignore`+README. Harness **18/18, 69/69 → 70/70, 0 erros**. **Recomendação registrada para a WO seguinte (opção C):** orçamento **Code ≤ 550 · ASU ≤ 400**, «apertado» no sentido de já cumprido hoje — a próxima linha de modo só entra se outra for curada; `G16` não deve virar o check de tudo (trava o incremento dos modos, não o total, que continua sob tolerância de 7.600 no combo cheio); publicar a folga no STATUS a cada versão, ordem `dev` → `narrative` → `game`.

**Por quê.** O medo de curar é perder regra — mas a curadoria da wo0069 não cortou nenhuma: cortou **duplicação** entre a Instrução (lida em toda mensagem, cara) e o CEREBRO (lido uma vez por sessão, já tinha a versão completa). O C26 é o que torna essa curadoria agressiva segura: exige as duas pontas, então qualquer regra que "sumir" da Instrução sem contrapartida no CEREBRO deixa o build vermelho — a mesma garantia que a wo0056-A deu aos princípios. A ordem curar → travar não é burocracia: travar (opção C) antes de curar teria fixado o inchaço medido (13/18 nichos estourando) como se fosse o tamanho certo do produto; curar primeiro dá ao teto por configuração um número que já reflete o produto enxuto, não o produto como ele cresceu por acidente.

## D-104 — O kit passa a entregar molde de WO; «Técnicas específicas» vira seção oficial (wo0070)

**Decisão.** O sand-land foi o segundo projeto a rodar um ciclo completo sob as regras pós-wo0066, e trouxe três feedbacks (`260729-1138.txt`, FK-A/B/C) que o FlatDrop não tinha como enxergar por não produzir WOs. **FK-C (o mais forte):** o kit ensina molde para spec de feature, log e análise — nenhum para a **WO**, o artefato que a raia chat→Code mais produz; sem molde, cada WO deriva por imitação da anterior (a do sand-land derivou em quatro pontos: título, idempotência, banner de canal, sintaxe de caminho). Pior: o kit **já documenta** o par `pasta/*` + `!pasta/_TEMPLATE.md` para análises — só não aplicava a própria regra ao artefato principal. Consequência: `buildWoTemplate()` novo, gerando `meta/workorders/_TEMPLATE.md` no zip estruturado, no kit do Code e no pacote de atualização, com reinclusão no `.flatdropignore` gerado (`meta/workorders/*` seguido de `!meta/workorders/_TEMPLATE.md` — ordem importa, é a reinclusão). O `.gitkeep` que só existia para a pasta nascer sai (o modelo a substitui). **FK-A:** a linha «Estado» pedia «o commit, quando existir», mas num Projeto por cópia achatada não há `.git` — nenhuma releitura resolve. «Não verifiquei» (desleixo) e «não dá para ler daqui» (fato estrutural) precisavam de remédios diferentes; o campo Estado passa a distinguir os dois, com «commit não legível pelo mount» + pedir uma vez (`git log -1 --oneline`) em vez de repetir a ressalva todo turno. **FK-B:** a regra da wo0066 («a cópia não é a fonte da verdade») induziu o assistente do sand-land a «corrigir» uma data de emissão que estava certa — a regra precisava da contrapartida: o que envelhece é o **estado do repo e as âncoras**, não o **carimbo de emissão** de um documento (escrito e datado no dia 27, aplicado no dia 29, segue correto). **Estrutural (IDEAS do sand-land, confirmado 2×, DEC-018 deles):** ao rebasear o CEREBRO numa versão nova do kit, o único conteúdo que valia preservar era o bloco «Técnicas específicas» — o resto era formatação genérica que a versão nova já cobria melhor. Vira seção oficial no CEREBRO gerado: começa vazia, protegida do template-update («um template-update nunca sobrescreve esta seção»), promovível ao corpo do CEREBRO quando um item virar regra geral. **Achado à parte:** o pré-requisito do ASU citava `PROMPT_IA.md` no conhecimento do Projeto — mas esse arquivo semeia a diretriz ASU em projetos **sem** o kit, e diverge da diretriz já curada no CEREBRO (comando colado no chat vs. arquivo para baixar sem instrução de execução); corrigido para só o `INSTRUCTION_GUIDE.md`. **Recusado com argumento:** tipo novo de artefato «proposta de fase» (`docs/F2_proposta.md`) — análise + ROADMAP já cobrem o caso, e um quarto tipo de artefato aumenta o vocabulário que todo projeto precisa aprender; a taxonomia estendida de IDEAS (IDs `IDEIA-NNN`, referências de origem) fica de fora pelo mesmo motivo — só a gaveta «Adiadas com gatilho de volta» é boa o bastante para virar sugestão no template, vai na leva seguinte. Novo check **C27** prova as seções do modelo de WO, a ordem de reinclusão no `.flatdropignore`, e nos 18 CEREBROs: a seção Técnicas específicas + sua proteção contra template-update, a distinção Estado não-verificado/não-legível, a contrapartida do carimbo de emissão, e o aviso do ASU contra o `PROMPT_IA.md`. `KIT_VERSION 1.92.0`. **Custo de teto: zero** — `narrative` 6628, `game` 6536, `dev` 6084, todos inalterados (tudo novo vive no CEREBRO ou em arquivo gerado à parte). Harness **18/18, 70/70 → 71/71, 0 erros**. Dogfood: o próprio KCM adota o molde para si em `meta/workorders/_TEMPLATE.md` e no `.flatdropignore` da raiz.

**Por quê.** Os três feedbacks compartilham a mesma lição das decisões anteriores (D-100/D-101/D-102): uma regra certa que não está no lugar onde quebra não protege ninguém. FK-C é o caso mais direto — o kit pregava «pasta/\* + \_TEMPLATE.md» sem praticar no seu próprio artefato mais usado; FK-A e FK-B são a mesma armadilha em miniatura, um campo (Estado) e uma regra (a cópia não é a fonte da verdade) escritos sem prever o caso estrutural (mount sem `.git`) ou o excesso oposto (desconfiar até do que não devia). «Técnicas específicas» formaliza algo que já acontecia informalmente — a curadoria humana descartando boilerplate do kit e preservando o conhecimento do projeto — e dar a isso um nome e uma proteção evita que aconteça de novo por imitação malfeita, o mesmo padrão-raiz do FK-C.

## D-105 — Teto por configuração: trava o incremento, não o total (wo0071)

**Decisão.** A wo0069 (D-103) curou as linhas de modo e deixou uma recomendação registrada para a WO seguinte: orçamento **Code ≤ 550 · ASU ≤ 400**, com o `G16` seguindo fora do assunto dos modos. Esta WO instala o check que faltava — a opção **(C)** da análise `260727-ANALISE-teto-por-configuracao.md`, agora com os números aprovados pelo autor. **O princípio:** trava-se o **incremento**, não o total. O total varia com a riqueza do nicho (`narrative` é grande porque narrativa é grande — isso é do projeto, não do kit); o incremento é exatamente o que as linhas de modo custam, e é o que cada WO nova empurra para cima. Por isso o `G16` **não muda** — segue medindo só o pior caso de **conteúdo** (chips/multi). **O achado da medição:** ao instalar o check com o modelo de dois orçamentos (Code, ASU), ele reprovou **17 de 18 nichos** com «+ASU +807 > 400». Investigado: as linhas de **commit** e de **entregáveis de repo** são liberadas por `asuModeOn() || codeModeOn() || CHANGELOG` — **qualquer** modo de trabalho as liga — e no modelo de dois números elas eram cobradas do Code (que vem primeiro) e ficavam **sem dono** quando só o ASU estava ligado. Consequência: um **terceiro balde**, `compartilhado` (linhas que qualquer modo liga), com orçamento próprio de **450** — sem ele, dava para engordar uma linha compartilhada indefinidamente e passar verde nos dois orçamentos aprovados. **Números medidos, todos dentro do orçamento:** compartilhado **435**/450, Code **529**/550, ASU **372**/400, total no combo cheio **7.529**/7.600, padrão **6.628**/6.900 — nenhum dos números aprovados pelo autor mudou; o balde novo só cobre um buraco que existia e não era vigiado por ninguém. `INSTR_TETO_MODOS = 7600` e `MODO_ORCAMENTO = {code:550, asu:400, compartilhado:450}` viram fonte única, lida tanto pelo harness quanto pelo CEREBRO gerado (que agora publica os três orçamentos e o total — um número que o leitor não consegue reproduzir é pior que número nenhum, o mesmo princípio da opção (A) da análise). O `C26` (wo0069) passa a **derivar** o limite de vigilância do orçamento (`code+asu`) em vez do 950 fixo. Novo check **C28**, que mede os 18 nichos em quatro configurações e imprime os cinco números a cada rodada — é o instrumento que faltava: a deriva do orçamento passa a ser visível sem ninguém ir medir à mão. `KIT_VERSION 1.93.0`. **Custo de teto: zero** na configuração padrão — `narrative` 6628, `game` 6536, `dev` 6084, todos inalterados. Harness **18/18, 71/71 → 72/72, 0 erros**.

**Por quê.** O modelo de dois números (Code, ASU) parecia completo porque cobria os dois switches que o usuário liga — mas o custo real não segue os switches, segue as **linhas**, e uma linha liberada por `||` (qualquer modo) não pertence a nenhum dos dois orçamentos que só um modo cobre. Esse é o motivo de o achado só ter aparecido ao **instalar e rodar** o check, não ao projetá-lo no papel: um orçamento de dois baldes é uma partição que parece exaustiva e não é, e a lacuna fica invisível até algo cair nela. A trava do incremento (não do total) é o que impede o teto por configuração de virar a opção (B) disfarçada — um orçamento calibrado no que já existe hoje só funciona como freio se ele for sobre o que cada mudança *acrescenta*, nunca sobre o que o projeto *já tem* por ser rico em conteúdo.

## D-106 — Gaveta de adiadas com gatilho de volta; HISTORY ganha pesquisa e autópsia; pacote de update fica até o merge fechar (wo0072)

**Decisão.** Fecha os três itens que sobravam da leva sand-land — dois abertos desde a wo0070/D-104 (§«Feedback para o Kit» do IDEAS) e a lição da nota `260729-1252.txt`, adiada por sequenciamento (a corrente wo0069→0071 tinha de fechar na ordem antes) e não por esquecimento. **Item 1:** o IDEAS já distinguia «Ativas», «Em avaliação», «Concluídas» e «Descartadas», mas faltava o estado mais comum de todos — **decidi não fazer agora** — que hoje ou poluía «Ativas» ou mentia como «Descartada». A gaveta **«Adiadas»** entra no template universal (`narrative`) e no IDEAS próprio do `dev` (que tem vocabulário com emoji); o `brainstorm` já tinha o equivalente («Em banho-maria») e recebe só a **exigência do gatilho de volta** — ideia adiada sem gatilho é ideia perdida, ninguém relê uma lista de adiadas por esporte. **Critério do que entrou:** passou porque é **estado que já existe na prática e não tinha lugar**. **Recusado:** a taxonomia estendida do IDEAS (IDs `IDEIA-NNN`, referências de origem, gavetas «Reduzidas/Reescopadas» e «Longo prazo») — boa para centenas de ideias, cara para todos os outros projetos, porque aumenta o vocabulário obrigatório que todo projeto precisa aprender antes de escrever a primeira linha. **A regra é cobrada, o nome da seção não** — cada nicho usa o vocabulário dele. **Item 3:** o `HISTORY.md` (arquivo-baú) enumerava três exemplos de tipo de seção; ganham mais dois nos nichos `dev` e `research`: **pesquisa de convenções** (o que já foi investigado antes de adotar um padrão externo — impede pesquisar de novo em seis meses) e **autópsia** (sintoma → causa raiz → correção → como evitar). **A nota `260729-1252.txt`:** a regra do protocolo de update dizia que o pacote de template-update é «entrada transitória», mas o sand-land tirou-o do mount **antes** de o merge fechar e perdeu três trechos de prosa genérica até o pacote voltar. Duas lições: enquanto o merge estiver em curso, o pacote **fica** no mount; e, se ele já saiu, o assistente **declara a cobertura de leitura** (quais faixas leu verbatim e quais não) — foi essa declaração que permitiu fechar a lacuna com um diff dirigido em vez de refazer o merge inteiro. Novo check **C29**, provando a gaveta+gatilho nos 18 IDEAS, os dois tipos de seção nos HISTORY de `dev`/`research`, e a regra do pacote transitório nos 18 CEREBROs gerados. `KIT_VERSION 1.94.0`. **Custo de teto: zero** — tudo vive em template/CEREBRO/harness, nenhuma Instrução ganhou linha nova. Harness **18/18, 72/72 → 73/73, 0 erros**. **A leva sand-land fecha aqui** — não sobra item aberto dela.

**Por quê.** O adiamento de três turnos do próprio item 1 (por sequenciamento correto, não descuido) é o argumento vivo a favor dele: uma lista sem estado para «decidido não agora, com gatilho» empurra toda ideia adiada para «Ativa» (some no ruído) ou «Descartada» (mente sobre o motivo). A exigência do gatilho é o que distingue esta gaveta de um cemitério de ideias — sem ele, a gaveta vira exatamente o problema que ela deveria resolver. A escolha de dar a cada nicho seu próprio vocabulário (em vez de forçar «Adiadas» em todo lugar) segue o mesmo princípio que orientou o enxugamento das Instruções (wo0056 em diante): o kit cobra a regra que importa, nunca o nome exato da caixa que a guarda.

## D-107 — O KCM migra para `.claude/skills/` (wo0073)

**Decisão.** Desde a wo0068 (D-102) o kit marca `.claude/commands/` como formato legado no protocolo de update e manda os projetos-filhos migrarem para `.claude/skills/<nome>/SKILL.md`. O KCM continuou nos `commands/` — item registrado como pendência no IDEAS desde então. Esta WO fecha o dogfood: os três comandos (`apply-wo`, `check-wo`, `wrap`) migram para `.claude/skills/<nome>/SKILL.md`, cada um ganhando `name` e `description` no front-matter (o `check-wo` já tinha `description`; só ganhou o resto). `disable-model-invocation: true` é o que faz a skill se comportar como comando explícito — a invocação **não muda**: `/apply-wo <arquivo>`, `/check-wo <arquivo>` e `/wrap` continuam sendo a forma de chamar, e o modelo não dispara nenhuma delas por conta própria (mesmo formato que o kit já emite para os projetos-filhos desde a wo0065). Testado nesta sessão: chamar a skill `apply-wo` diretamente (sem passar pelo comando) foi recusada com o erro esperado de `disable-model-invocation`. `.claude/commands/` é removido do repo (git remove a pasta, sem `.gitkeep`). **Sem bump:** nada em `src/` foi tocado, o produto não muda, harness segue **18/18, 73/73, 0 erros**. **Fora de escopo, reafirmado:** o `check-wo` não é entregue aos projetos-filhos (só `apply-wo` e `wrap` saem no kit) — segue aberto no IDEAS aguardando mais quilometragem.

**Por quê.** «Faça o que mando, não faça o que faço» é o pior tipo de dívida de um kit que ensina convenção aos outros — pior ainda quando o kit desobedece a própria regra no exato momento em que ela nasce para os filhos (wo0068). A migração não muda uma linha de produto porque a skill com `disable-model-invocation: true` é, por construção, indistinguível de um comando explícito para quem invoca — a diferença é só onde o arquivo mora e o que o torna descobrível (`description`), que é justamente o que o `check-wo` (único com front-matter até aqui) já vinha provando que funciona.

## D-108 — O gatilho de análise ganha contrapeso e cláusula de abandono; o relatório da raia de execução passa a ser gravado em arquivo (wo0074)

**Decisão.** Evidência de campo (ASU, 2026-07-30, §«Feedback para o Kit» do IDEAS, item 5): um pedido pequeno disparou o gatilho de análise (wo0063/D-097), o assistente foi à fonte, **descobriu ali que a premissa caía** (o manifesto já tinha cabeçalho `#`; o parser já o ignorava) — e **continuou escrevendo** em vez de parar, devolvendo ao usuário um «ponto de decisão» que era escolha técnica dele e custando um turno inteiro. Causa: assimetria de concretude — o lado que **alarga** o gatilho vinha com cinco exemplos nomeados e reforço («mesmo quando o diff é pequeno»); o lado que **estreita** era um adjetivo solto («mudança pequena não pede análise») e aparecia depois. Entre um critério reconhecível e uma abstração, o assistente segue o reconhecível. **O remédio é a posição, não o texto:** o item «mudança pequena» sobe e vira **dois testes baratos** (o QUÊ já está decidido? cabe em meia página?) lidos ANTES do gatilho que alarga; o gatilho ganha o fecho «é uma pergunta a refazer DEPOIS de ler a fonte, não uma senha para começar a escrever» + o limite do formato já extensível; e nasce a **cláusula de abandono** — ler a fonte é o que tem valor, não escrever o documento; se a leitura derrubar a premissa, o desfecho legítimo é parar, dizer o que a leitura mostrou e ir trabalhar. Novo check **C30** trava a ordem (teste barato antes do gatilho) e o texto dos quatro trechos nos 18 nichos. **Em paralelo:** a raia de execução (Claude Code) já produz relatório de trabalho a cada `/apply-wo`/`/wrap`, e o usuário copiava esse relatório à mão para um `.txt` na pasta-pai do repo (é de lá que a sessão de planejamento seguinte o lê). O kit do Code (`CLAUDE.md`, `settings.json`, skills `apply-wo`/`wrap`) passa a gravar o MESMO relatório em `../AAMMDD-HHMM-code-<slug>.txt` automaticamente, com interruptor local («apague a seção para desligar») e aviso explícito se a escrita for negada — o relatório no chat continua sendo a entrega em qualquer caso. Requer `permissions.additionalDirectories: ["../"]`. **Dogfood:** o próprio KCM adota a regra (`CLAUDE.md`, `.claude/settings.json`, as duas skills), slug `kcm`. **Testado nesta sessão:** a gravação em `../260801-HHMM-code-kcm.txt` funcionou de primeira, sem negação de permissão. `KIT_VERSION 1.95.0`. **Custo de teto: zero** — C28 segue com os mesmos números (`padrao 6638/6900 · +Code 529/550 · +ASU 372/400 · compart 435/450 · combo 7539/7600`; o padrão sobe 10 chars pela Edição 1, sem tocar os orçamentos de modo). Harness **18/18, 73/73 → 74/74, 0 erros**. **Também:** `.flatdropignore` — análises **Decidida/Implementada/Abandonada/Substituída** deixam de subir ao mount (só a ABERTA sobe, reincluída nominalmente na leva em que nasce); o desfecho já vive em DECISIONS/CHANGELOG, e cabeçalho de Status velho no mount lia como pendência aberta.

**Por quê.** Uma seção que ensina a **começar** uma análise e nunca ensina a **abandonar** uma vai sempre terminar em documento, porque nada no texto autoriza parar no meio — mesmo quando a leitura da fonte já respondeu a pergunta. A ordem importa mais que o conteúdo aqui: o lado que estreita sempre existiu («mudança pequena não pede análise»), mas perdia porque vinha depois e era mais abstrato — corrigir a posição sem inventar regra nova é o teste de que o diagnóstico estava certo. Automatizar a gravação do relatório fecha um laço manual que já existia (o usuário já lia o `.txt` da pasta-pai na sessão seguinte) sem inventar processo novo.

## D-109 — Templates de nicho que redefinem um universal precisam de paridade verificada; `.claude/commands/` deixa de ser alternativa; log por dia acumula sessões; o estado do repo vem do manifesto quando ele o traz (wo0075)

**Decisão.** Uma frente irmã devolveu quatro observações que se confirmaram na leitura do template (`260802-MENSAGEM-FlatDrop-para-KCM.md`, Parte 3, itens 3/4/5/6). Três eram nomes diferentes do **mesmo defeito estrutural**: `dev` e `brainstorm` **redefinem** os templates universais de `IDEAS.md` (e `STATUS.md`), e esses overrides não herdam refinamento nenhum feito depois — o `UNIVERSAL_IDEAS_TPL` ganhou as seções «Feedback para o Kit» e «Feedback para o ASU», mas as versões próprias do `dev` e do `brainstorm` continuaram sem elas. Como o CEREBRO gerado manda escrever nessas seções em **três** lugares diferentes, todo projeto de nicho `dev`/`brainstorm` nascia com uma regra apontando para um endereço que o próprio kit não criava — duas frentes irmãs tiveram de abrir a seção à mão antes de mandar o primeiro feedback, inclusive o feedback que originou esta WO. **É o inverso do defeito da wo0074:** lá, uma convenção foi aplicada uniformemente sem perguntar se devia ser uniforme; aqui, o universal foi refinado e o kit **esqueceu que dois nichos não o usam** — nenhum check cobria a paridade, o buraco era invisível ao harness. **Consequência:** as duas seções `📮` entram no fim do `IDEAS.md` próprio do `dev` e do `brainstorm`; check **C31** novo garante, para os 18 nichos, que o `IDEAS.md` efetivo tem as duas seções (não só o universal) e que pelo menos 2 nichos têm override próprio — a asserção `overrides>=2` é deliberada: sem ela, se algum dia os overrides forem apagados, o check passaria a vigiar só o universal e ficaria verde sem checar nada. **Os outros dois pontos, menores e independentes:** (1) o kit se contradizia sobre `.claude/commands/` — o protocolo de update já chamava de «formato descontinuado» (D-102/wo0068) e tratava a migração como automática, mas a instalação do kit do Code e o README do zip diziam que o formato legado «também funcionaria, mas Skills é o recomendado», apresentando como escolha o que o próprio kit já tratava como migração obrigatória; corrigido nos dois pontos para «formato descontinuado» — não é alternativa a escolher. O mesmo C31 prova que `também funcionaria` não aparece mais em lugar nenhum e que `formato descontinuado` aparece pelo menos 3× (hoje 4×: instalação, README do zip, protocolo de update). (2) `logs/AAAA-MM-DD.md` + «ao final de cada sessão» deixava indefinido o caso de duas sessões no mesmo dia; a saída óbvia (arquivo novo por sessão) quebraria o nome — uma frente irmã resolveu sozinha com `## Sessão N` dentro do arquivo do dia, e o kit devia ter dito isso: corrigido na tabela de documentos do CEREBRO gerado (a linha «Log:» das Instruções não muda — a regra completa mora no CEREBRO, que não paga teto). **Acréscimo à parte, não mudança de formato:** o contrato do manifesto FlatDrop passou a trazer, quando a raiz é um repositório git, o último commit/branch/limpo-sujo como «foto da geração» — assinatura e tabela do manifesto não mudaram (é acréscimo a uma lista de metadados sempre extensível), então não dispara o gatilho de mudança de formato (D-097/wo0063); o item «Estado» do bloco de fecho passa a usar esse dado quando ele vier, em vez de pedir — registrando que é foto da hora da geração, não do turno; a regra do «peça uma vez» (D-104/wo0070) continua valendo para mounts gerados por versões anteriores, sem as linhas. `KIT_VERSION 1.96.0`. **Custo de teto: zero** — nenhuma edição toca as Instruções; C28 imprime os mesmos cinco números de v1.95.0. Harness **18/18, 74/74 → 75/75, 0 erros**. **Fora de escopo, adiado para a leva 2** (mesma mensagem do FlatDrop, Parte 1 — anatomia do bloco gerado): `📁 Arquivos Críticos` do `STATUS.md` do `dev` e o exemplo do Princípio 11, ambos decisão pendente do usuário; a citação «previsão vestida de observação» já mora no CEREBRO (protegida pelo C25) e não repete no Princípio 8.

**Por quê.** O padrão que une os quatro itens é sempre o mesmo: uma regra certa escrita num lugar não alcança sozinha quem tem caminho próprio — seja um nicho com override, seja um artefato (instalação/README) que descreve o mesmo fato que outro artefato (protocolo de update) já descrevia diferente. A wo0074 já tinha nomeado a versão "aplicar uniformemente sem perguntar"; esta WO nomeia a versão oposta — "refinar o universal e esquecer quem não o usa" — e a resposta nos dois casos é a mesma: não confiar em prosa isolada, transformar a paridade em **check**, porque só o harness pega o que a leitura humana, buscando por padrão no lugar errado, deixa passar.

---

## D-110 — A anatomia do bloco gerado vira parte do princípio de higiene, com contagem de marcadores como forma testável; o P11 passa a cobrir o efeito estrutural do rename; `Arquivos Críticos` muda de STATUS para CONTEXT no nicho dev (wo0076)

**Decisão.** O kit tinha o **princípio** — desde a v1.89.0, as `HYGIENE_RULES` do CEREBRO gerado já diziam que artefato gerado que convive com edição humana precisa enxergar o que existe fora dele, ter precedência por posição e nunca desfazer o que não é seu — mas princípio não é verificável, e uma frente irmã provou isso na prática: escreveu um cabeçalho novo para o `.flatdropignore` **citando os marcadores do bloco dentro de um comentário**, para documentar a convenção; o gerador procura os marcadores por substring, cortou na citação, injetou o bloco no meio da frase e deixou dois blocos no arquivo. **E o mesmo defeito estava vivo neste próprio repositório:** o `.flatdropignore` gerado pelo kit e o `.flatdropignore` da raiz deste repo reproduziam os dois marcadores dentro de comentários explicativos — a mina não tinha detonado ainda porque a geração do mount só *lê* as regras; quem reescreve o bloco é o editor visual, e um único uso dele sobre este repo bastaria. **Correção:** as `HYGIENE_RULES` ganham a **anatomia declarada** — cinco regras que juntas compram a liberdade de usar editor visual e edição manual no mesmo arquivo (comentário FORA do bloco; regra DENTRO; UM bloco só; bloco é o ÚLTIMO conteúdo do arquivo; **os marcadores não se citam em comentário** — a quinta decorre da terceira, mas precisa ser dita em voz alta, porque é o erro que se comete justamente ao documentar a convenção) — mais **duas obrigações do lado da ferramenta** (diante de ambiguidade, recusar e não adivinhar, porque reescrever é a única operação irreversível; normalizar só o próprio bloco, nunca o texto da pessoa). O `.flatdropignore` gerado (`structuredFlatdropignore`) e o `.flatdropignore` da raiz deste repo param de citar os marcadores em comentário — descrevem em vez de reproduzir. Check **C32** novo trava a contagem: exatamente 1 ocorrência de cada marcador no `.flatdropignore` gerado (com e sem modo Code), mais a presença da anatomia, da quinta regra, das duas obrigações e da metade estrutural do P11 no CEREBRO dos 18 nichos. **Dois ajustes menores, decididos pelo usuário:** o **Princípio 11** (`consistency`) só ensinava a concordância de gênero/número em rename por busca-e-troca — ficava calado sobre o efeito **estrutural** (o termo também vive em caminho de pasta, nome de comando, identificador); ganha esse acréscimo, com o rename real `meta/CLAUDE.md` → `meta/CEREBRO.md` como exemplo (o exemplo cogitado pela frente irmã, «spec → WO», é impossível aqui — o C15 bane as duas strings do `index.html` inteiro, exatamente porque nasceu daquele rename; usar o caso que a própria regra originou seria o C15 impedindo o kit de se ensinar). E **`📁 Arquivos Críticos`** muda de endereço: nascia no `STATUS.md` do nicho `dev` (documento volátil, reescrito a cada sessão) enquanto o conteúdo é conhecimento **estável**, e três prompts do próprio nicho (Debug, Plano, Auditoria) já mandavam procurá-lo «em CONTEXT», onde a seção não existia — não é remoção, é correção de endereço para onde o kit já apontava. `KIT_VERSION 1.97.0`. **Custo de teto: zero** — nenhuma edição toca as Instruções; C28 imprime os mesmos cinco números da v1.96.0 (`padrao 6638/6900 · +Code 529/550 · +ASU 372/400 · compart 435/450 · combo 7539/7600`). Harness **18/18, 75/75 → 76/76, 0 erros**.

**Por quê.** Um princípio escrito em prosa não impede ninguém de violá-lo justamente ao explicá-lo — é o padrão que a wo0067 (D-101) já tinha nomeado («artefato gerado precisa de anatomia»), mas sem a forma testável a regra dependia de leitura humana atenta, e a leitura humana atenta é exatamente o que falha ao documentar uma convenção citando o próprio exemplo que ela proíbe. Contar marcadores (exatamente 1 de cada) é a tradução da regra 3 (um bloco só) e da regra 5 (não citar em comentário) para algo que o harness prova a cada build — enquanto o check exigir exatamente um de cada, ninguém reintroduz a citação em comentário sem o repo ficar vermelho. O P11 e o `Arquivos Críticos` são achados de leitura do mesmo ciclo (mensagem do FlatDrop, Parte 1), pequenos e independentes da anatomia, mas com o mesmo formato de erro: regra certa, endereço/exemplo errado.

---

## D-111 — A releitura do mount deixa de ser exortação e passa a produzir um carimbo auditável pelo usuário; abertura de turno vira passo anterior a qualquer ferramenta; o sandbox ganha aviso de falsa confirmação; fica declarado que o relatório em arquivo lidera a cópia achatada (wo0077)

**A falha que originou tudo.** Em 2026-08-02, a wo0076 foi aplicada às **22:39** (commit `d423747`, relatório automático em `260802-2239-code-kcm.txt`). **No turno seguinte**, sem ter listado o mount uma única vez naquele turno, o assistente afirmou «a wo0076 você ainda não aplicou» — **quatro horas depois** de ela ter sido aplicada — e entregou uma revisão obsoleta dessa WO.

**Decisão.** A falha não veio de regra ausente: as Instruções já mandavam reler o mount em dois lugares, um deles com a frase «Mensagem cheia de pedidos é onde essa releitura mais falha — e onde mais importa», lida em toda mensagem e desobedecida mesmo assim. O CEREBRO já nomeava os quatro modos de fracasso da releitura, e a falha foi a combinação exata de dois deles: *trabalho pedido expulsa ritual não-pedido* (o turno carregava dois entregáveis, uma auditoria e uma reconstrução de sandbox) e *previsão vestida de observação* (relatar o estado que o próprio turno anterior previa). **Diagnóstico: as Instruções já mandavam, em dois lugares, e isso não bastou — mais exortação não resolve.** Faltavam três coisas mecânicas e uma nova: **(a)** a releitura estava escrita como cerimônia e praticada como cerimônia de SESSÃO — vira passo de abertura de **TURNO**, antes de qualquer outra ferramenta, com degradação explícita para quando não há cópia achatada. **(b)** o campo «Estado» exigia leitura fresca mas era inauditável — quem lê não tem como saber se o assistente leu ou lembrou; ganha o carimbo `Base:` (arquivo lido NESTE turno + data que ELE declara + commit/versão que ELE traz), porque carimbo inventado é mentira detectável e campo vago não é. **(c)** o sandbox produz uma falsa confirmação nova: reconstruir o projeto a partir da cópia que se tem e ver as âncoras casarem é lido como «a WO continua válida» — é o contrário, se o trabalho tivesse sido aplicado a âncora estaria morta, e o silêncio dela é que engana. **(d)** os dois canais não chegam juntos — o relatório em arquivo nasce no instante da aplicação, a cópia achatada exige passo manual de quem a gera; o relatório lidera sempre, e a listagem do mount é o único lugar onde a discordância entre os dois aparece. `KIT_VERSION 1.98.0`. Check **C33** novo. **Custo de teto: negativo** — uma das duas exortações redundantes foi enxugada para pagar o carimbo; C28 passa de `padrao 6638/6900 · combo 7539/7600` para `padrao 6618/6900 · combo 7519/7600` (−20 líquido). Harness **18/18, 76/76 → 77/77, 0 erros**.

**Por quê.** Regra existente e desobedecida não se resolve com uma terceira exortação — as duas primeiras já tinham falhado, e somar prosa treina a ignorar prosa. A resposta é trocar exortação por valor produzido: um carimbo que o próprio usuário audita num olhar (data que ele reconhece, gerada por ele) é mais forte que um pedido repetido, porque a mentira nele é detectável e o vazio não é. A abertura de turno amarra o gatilho a um MOMENTO mecânico (antes de qualquer ferramenta) em vez de a uma exortação lida e esquecida. O aviso da falsa confirmação existe porque nasceu de uma boa regra («reconstrua e teste antes de entregar a WO») que, sem o aviso, produz exatamente o engano que causou esta WO.

---

## D-112 — O funil da análise ganha degrau de saída: o teste é quem decide, e o achado técnico da análise abandonada vira armadilha da ordem de trabalho; material trocado entre frentes é nota transitória e não ganha pasta versionada (wo0078)

**Evidência de campo (Mapsmith, 2026-08-02).** O dono declarou uma pasta como fato canônico; o assistente foi ler o código, encontrou uma armadilha técnica legítima, e devolveu uma análise com duas opções — uma delas «não fazer, só documentar» —, que era a negação do que o dono tinha acabado de decidir. O achado era bom; o formato é que estava errado: a cláusula de abandono da wo0074 ensinou a parar de escrever quando a premissa cai, mas não disse onde pousa o que a leitura descobriu de bom.

**Decisão.** O teste (1) do funil («Antes de escrever, dois testes baratos») deixa de perguntar **o quê** está decidido e passa a perguntar **quem** decide — mesma regra, dedo no lugar certo: «Quem ainda decide? O dono já decidiu o QUÊ? Então isto é execução, não análise: o par de artefatos é decisão registrada + ordem de trabalho... Análise é para quando a pergunta ainda é dele.» O achado técnico de uma análise abandonada ganha endereço: vira armadilha da ordem de trabalho, como risco a tratar — não volta como pergunta ao dono. Achado sem endereço vira pergunta: é assim que uma análise abandonada ressuscita disfarçada. O modelo de WO passa a dar a saída do CRLF que já avisava sem resolver: âncora de uma linha não tem quebra dentro, então o fim de linha não morde — para inserir várias linhas, ancorar em uma só e dizer se o texto novo entra antes ou depois dela. E fica registrado que mensagem trocada com outro projeto ou frente irmã é nota, não artefato: vive fora do repositório enquanto serve e vai para o arquivo morto depois — não ganha pasta versionada, porque o que precisa sobreviver é o que foi extraído dela para os documentos, não o texto da mensagem.

**Convergência independente.** A frente irmã (Mapsmith) chegou à formulação «quem decide» **sem ter a wo0074** (eles estão na v1.94.0) — duas frentes descobrindo a mesma regra por caminhos diferentes é o sinal mais forte de que ela está certa.

`KIT_VERSION 1.99.0`. Check **C34** novo. Harness **18/18, 77/77 → 78/78, 0 erros**. Teto (C28) inalterado da v1.98.0: `padrao 6618/6900 · +Code 529/550 · +ASU 372/400 · compart 435/450 · combo 7519/7600`.

**Por quê.** Achado sem endereço vira pergunta — e uma análise abandonada que ressuscita disfarçada de pergunta é pior que uma análise que nunca existiu, porque nega ao dono uma decisão que ele já tinha tomado. Dar ao achado o endereço que já existia (a seção «Armadilhas desta WO») custa uma frase e evita o retrabalho de decidir de novo o que já estava decidido.

---

## D-113 — Medição delegada: quem tem acesso ao disco mede, quem tem contexto decide; o pedido de medição é bloco colável, sem âncora, sem commit e sem arquivo; retorno em número cru; `additionalDirectories` também habilita leitura fora da raiz; o número medido tem de pousar em registro (wo0079)

**Evidência de campo (frente irmã, 2026-08-01/02).** A raia de planejamento tem teto de contexto e enxerga só o que chega pelo mount; a raia de execução lê o disco inteiro e não tem nenhum dos dois limites. Quando o dado que falta é **estado de arquivo** — quantas linhas, quais chaves, que dimensão, se existe —, o assistente fazia uma de três coisas erradas: pedia upload de um arquivo que não cabe, escrevia um script para o dono rodar, ou deduzia e escrevia caminho com `...` no meio. A frente irmã quantificou o custo de não ter essa saída escrita: **três instruções erradas em dois dias**, todas por afirmar estado de arquivo em vez de mandar medir. A técnica que funcionou na prática foi simplesmente instruir o executor a medir e reportar os números.

**Parentesco com a D-111.** Mesma doença, superfícies diferentes: lá (D-111), o assistente afirmou estado de um arquivo **que tinha e não leu**; aqui, de um arquivo que **não cabe no canal**. A D-111 instalou o carimbo de leitura; esta instala a delegação — quem tem acesso ao disco mede, quem tem contexto decide.

**Decisão.** Nasce a seção «Medição delegada» no CEREBRO gerado dos 18 nichos: a regra (nunca afirmar estado de arquivo não lido; caminho com `...` no meio é o sintoma clássico de estado deduzido), o formato de retorno exigido (número cru + o comando que o produziu, sem interpretação — executor que interpreta devolve opinião no lugar de dado, e opinião de quem mediu é a mais difícil de contestar depois porque parece medida), a permissão para ler fora da raiz (`permissions.additionalDirectories`, a mesma chave que já libera gravar o relatório na pasta-pai) e onde o número pousa (relatório da execução sempre; registro de decisões se mudar uma; armadilhas da WO se revelar um risco — número medido e não registrado volta a ser deduzido no turno seguinte). O kit do Code gerado ganha a contraparte: como responder a um pedido de medição (não editar, não consertar, não sugerir; devolver número cru + comando; declarar se a leitura fora da raiz foi negada). O modelo de WO ganha a seção opcional «Medição prévia» — só para o caso restrito de medir **na hora de aplicar**, sem âncora, sem commit e sem arquivo. Gatilho novo nas Instruções (`Arquivo não lido não se deduz — mande o Code medir.`) condicionado ao Modo Code. Check **C35** novo.

**Três desvios deliberados em relação à proposta da frente irmã, cada um com motivo:**
1. **O pedido de medição não virou seção de arquivo de WO, nem ordem de trabalho, nem comando novo — ficou bloco colável, sem arquivo e sem pasta.** A frente irmã sugeriu uma seção no modelo de WO; mas o caso real é a medição vir **antes** de existir WO — o chat precisa dos números *para escrever* a ordem, e medição que só cabe dentro de uma WO obriga a escrevê-la sem os números que ela precisava, que é exatamente o erro a evitar. Coerente com a D-112, que já tinha decidido que nem tudo que se troca vira artefato. A seção no modelo existe, mas só para o caso restrito de medir na hora de aplicar.
2. **O gatilho ficou condicional ao Modo Code.** Sem executor com acesso a disco não há a quem delegar — a linha apareceria em projeto sem Modo Code como conselho impossível de seguir. O check C35 falha se ela vazar para fora do modo.
3. **Entrou uma quinta parte que a frente irmã não pediu: onde o número pousa.** Aplicação da D-112 — lá, achado sem endereço virava pergunta; aqui é pior: número medido e não registrado volta a ser deduzido no turno seguinte, e a medição inteira se perde.

`KIT_VERSION 1.100.0`. Check **C35** novo. **Custo de teto: negativo no bloco do Modo Code** — as Edições 1 e 2 enxugaram duas linhas que diziam a mesma coisa com mais palavras, e pagaram o gatilho novo com sobra: `+Code` caiu de **529/550** para **522/550**, `compart` de **435/450** para **372/450**, e o combo de **7519** para **7512/7600**. Harness **18/18, 78/78 → 79/79, 0 erros**.

**Por quê.** Estado deduzido apresentado como observado é a mesma falha-raiz da D-111, só que na superfície oposta: lá era um arquivo pequeno que cabia e não foi lido; aqui é um arquivo grande que não cabe no canal de jeito nenhum, então a única saída correta é delegar a medição a quem tem o disco. Escrever isso como bloco colável (não como artefato) evita o custo de criar estrutura para um pedido que é, por natureza, transitório e específico do momento em que a WO está sendo escrita.

---

## D-114 — O pacote de update passa a levar o modelo de análise sob a natureza nova `modelo-em-espera`; o `/wrap` passa a conferir valor repetido no `STATUS.md` inteiro; a válvula de desvio nomeia o IDEAS por status+ID como desvio legítimo (wo0080)

**Base.** `IDEAS-mapsmith.md`, «Feedback para o Kit» — levas C e D (as duas últimas que restavam do lote de quatro; ver D-112/D-113 para as duas primeiras).

**(C) Valor repetido em prosa envelhece onde ninguém olha.** A frente irmã relatou que o `/wrap` atualiza a contagem de testes no cabeçalho do `STATUS.md` e esquece a mesma contagem no meio do texto — aconteceu duas vezes seguidas. O problema não é a contagem: é **qualquer valor repetido**. A correção é uma linha nas skills `/wrap` (kit gerado e deste próprio repo): ao mudar um número ou um estado, procurar o valor ANTIGO no arquivo INTEIRO, não só no cabeçalho.

**(D-i) O kit manda criar `analises/` e não manda o modelo — mas mandar o modelo fura a pasta preguiçosa.** O kit só descrevia o esqueleto no CEREBRO, deixando o assistente escrevê-lo do zero a cada projeto. Mandar o `_TEMPLATE.md` como arquivo `template` comum criaria `meta/analises/` **vazia** em todo projeto que recebesse o pacote, violando a regra de que pasta nasce no primeiro uso. **Decisão:** nasce uma terceira natureza no pacote de update — `modelo-em-espera` — ao lado de `template` (comparar e adotar é seguro) e `fusao` (propor merge, o usuário decide): guarde o arquivo; só coloque no destino se a pasta já existir ali; se não existe, o arquivo não entra, e **isso não é pendência**. `buildUpdatePack` passa a incluir `meta/analises/_TEMPLATE.md` com essa natureza, **fora do `if(codeOn)`** — a convenção de análise é universal aos 18 nichos, não do Modo Code.

**(D-ii) O IDEAS por status+ID é desvio legítimo e a válvula não sabia disso.** A frente irmã organiza o IDEAS por status e ID estável porque o roadmap e o registro de decisões dela referenciam ideias por ID — adotar a divisão por autor do template seria regressão. Não nasceu variante nova no kit (mais superfície para manter); a válvula de desvio registrado (`HYGIENE_RULES`) ganhou o exemplo nomeado, porque regra que não dá exemplo do que permite é lida como se não permitisse nada.

**Por que a natureza nova foi preferível a uma ressalva no campo de papel.** O protocolo de update já ramifica por natureza (`template` vs. `fusao`) — a exceção da pasta preguiçosa precisava ser um **ramo** do protocolo, não um texto no campo `role` que o leitor pode ignorar. Ver também **i-N58**: `modelo-em-espera` é a primeira natureza nova desde que o protocolo existe; se um segundo arquivo pedir a mesma natureza, o kit ganha seção própria para ela.

Check **C36** novo. `KIT_VERSION 1.101.0`. Harness **18/18, 79/79 → 80/80, 0 erros**. **Custo de teto: zero** — C28 imprime os mesmos números da v1.100.0 (`padrao 6618/6900 · +Code 522/550 · +ASU 372/400 · compart 372/450 · combo 7512/7600`), nenhuma das edições toca as Instruções. **IDEAS atualizado:** as três observações restantes do feedback do Mapsmith (leva C e leva D) marcadas como implementadas — com isso, as quatro levas do feedback do Mapsmith estão fechadas; resta só a mensagem de volta à frente, raia do chat. Ideia nova **i-N58** registrada sobre a natureza `modelo-em-espera`.

---

## D-115 — O `.claude/settings.json` gerado é JSON válido; `Write` entra no allow; o kit do Code ganha a ordem do push; `CONTINUIDADE.md` deixa de ser rotulada como snapshot (wo0081)

**Base.** `meta/analises/260807-ANALISE-feedback-dois-narrativos.md` (leva 1) + a nota `260805-0834.txt` + a resposta do autor de 2026-08-07. Defeitos reportados pelo projeto *My Little Lady* em 2026-07-23.

**Quatro defeitos medidos no mesmo mount (`_MANIFEST` 2026-08-07 06:15, commit `315d4bd`).** (1) `src/index.template.html` emitia o `settings.json` do kit-Code com uma linha `//` **depois** do `}` final — JSON inválido, e o Claude Code descarta o arquivo inteiro em silêncio: caem juntos `allow` e `additionalDirectories`, a chave de que dependem o relatório em arquivo (D-108) e a medição delegada (D-113). (2) `Write` não estava no `allow`, e a skill `/wrap` do próprio kit manda criar `logs/AAAA-MM-DD.md` — a skill pedia o que a permissão negava. (3) `CONTINUIDADE.md` era rotulada `Snapshot` na tabela de documentos do CEREBRO gerado, contra o próprio nicho narrativo, que declara o arquivo como *"A memória factual. CRESCE."*. (4) o kit do Code não dizia nada sobre push — nem quando empurrar, nem em que ordem —, e isso produziu relatórios afirmando "push pendente" enquanto o push saía logo depois, sem registro (`260803-1000.txt`, `260805-0834.txt`): a ordem nunca tinha sido escrita, então o relatório mentia por construção. Nenhum dos 80 checks pegava o defeito (1) porque o harness nunca abria um `.json` pelo parser (`grep -c "JSON.parse" validate.js` = 0): o único check do arquivo testava por substring `/"permissions"/` e `/"deny"/`, que casam num arquivo quebrado — a mesma doença da D-110 numa superfície acima.

**Decisão.** Nove edições em `src/index.template.html` + o check novo: (a) o comentário sai de dentro do array JSON do settings gerado; (b) `Write` entra no `allow`; (c) o lembrete de build/teste não se perde — já existe em dois lugares corretos (`CLAUDE.md` gerado e tabela do CEREBRO); (d) `fileBehaviorLabel` passa a testar `CONTINUIDADE` e `BRIEF` separadamente — CONTINUIDADE devolve "Cresce (memória factual, append-only)", BRIEF continua "Snapshot"; (e) o `CLAUDE.md` do kit-Code ganha a seção «Push e relatório — nesta ordem, sempre»: **verde** (validação passou, ou WO só de doc com `git diff` conferido) empurra sozinho, sem perguntar; **vermelho** (validação falhou, âncora não encontrada, `git diff` fora do previsto) não commita nem empurra e fecha com **menu numerado** de saídas reais (a recomendada em 1) — nunca pergunta em prosa, porque pergunta escrita no meio do texto passa despercebida; o relatório é sempre o **último passo**, escrito depois da decisão de push, e se a escolha do menu chegar depois, o relatório se reescreve, não fica valendo a versão velha; (f) as skills `apply-wo` e `wrap` do kit-Code e o modelo de WO (`buildWoTemplate`) ganham a mesma ordem; (g) o pacote de update alcança quem **já instalou** o arquivo quebrado — consertar o gerador não conserta o instalado, e o `role` do `.claude/settings.json` no pacote ganha `CORRECAO OBRIGATORIA`: apague a linha `//` se ela existir, confira que `Write` está no `allow`.

**Check C37 novo e o princípio que ele instala.** Todo artefato emitido com extensão de formato conhecido é aberto pelo **parser daquele formato**, nunca por substring — o check parseia com `JSON.parse` tanto o `settings.json` do kit-Code quanto o do pacote de update, e falha nomeando a causa (`// ou vírgula sobrando quebra o arquivo inteiro e derruba TODAS as permissões em silêncio`) em vez de só acusar sintoma. `fileBehaviorLabel` precisou entrar no `SHIM` do harness para o check chamá-la diretamente.

**Por quê.** Duas frentes recentes (D-108, relatório em arquivo; D-113, medição delegada) foram construídas em cima de uma permissão que, no arquivo efetivamente entregue, nunca chegou a existir — `additionalDirectories` estava presente no código-fonte do gerador, mas o JSON malformado apagava o array inteiro no momento em que o Claude Code tentava lê-lo. Um harness que testa o que gera pelo texto, e nunca pelo leitor do formato, não pega esse tipo de falha — é a mesma lição da D-110 (higiene do bloco gerado) numa camada diferente: o formato de saída importa tanto quanto o conteúdo.

`KIT_VERSION 1.102.0`. Check **C37** novo. **Custo de teto: zero** — C28 imprime os mesmos números da v1.101.0 (`padrao 6618/6900 · +Code 522/550 · +ASU 372/400 · compart 372/450 · combo 7512/7600`). Harness **18/18, 80/80 → 81/81, 0 erros**.

---

## D-116 — O protocolo de update é aditivo (o merge só compara o que é novo); registro `REVOCATIONS` publicado no manifesto do pacote + carimbo de modos completo com a regra de reportar e não remover; quatro regras de higiene universais nos 18 CEREBROs; gatilho do bloco de fecho entra na tabela de eventos (wo0082)

**Base.** `meta/analises/260807-ANALISE-feedback-dois-narrativos.md` (leva 3) e `meta/analises/260807-ANALISE-extracao-de-acervo-nicho-narrativo.md` (leva 4a), fundidas por decisão do autor em `260807-1701.txt`. Evidência: repos de *My Little Lady* (`44eaf44`) e *I will die* (`ea086dc`).

**O achado.** O protocolo de update do kit sabe somar e não sabe subtrair. O merge compara o que é *novo* no template; uma correção que **apaga** uma linha nunca atravessa, porque não há nada novo para comparar. A D-102 protege arquivo vivo refinado — e a proteção funcionou como projetada —, mas ela não tem como expressar «esta linha foi removida de propósito; remova a sua também». Medido: o `meta/CEREBRO.md` do *My Little Lady* mandava relistar o mount *«sempre que o autor sinalizar upload»*, texto apagado pelo kit na **v1.90.0** (wo0068/D-102) com o diagnóstico de que a lista de sinais ensinava a **esperar** o sinal. O projeto integrou a **v1.96.0** — seis versões depois — e ficou com a linha errada; a consequência (mount só relistado quando o autor mandava) foi registrada lá como FIX-016 e diagnosticada como falha de adesão do assistente. **Não era: era o CEREBRO deles mandando fazer aquilo.**

**Duas superfícies do mesmo defeito.** (1) Linha de comportamento apagada de propósito que não atravessa o merge, porque o merge só aponta novidade. (2) Quando um projeto **desliga um modo** (o *My Little Lady* migrou de ASU para Code em 2026-07-23), as seções que aquele modo emitiu ficam no CEREBRO **já gerado** — um CEREBRO gerado é arquivo, não função, e o kit não tem como saber qual configuração o projeto usou quando gerou o arquivo dele.

**Decisão — duas saídas correspondentes.** (a) Registro `REVOCATIONS` publicado na seção «Linhas revogadas» do `_UPDATE-MANIFEST.md`: cada entrada leva o texto antigo citável (para o merge/usuário procurar por substring) e o motivo, para quem receber decidir entre remover ou registrar desvio. (b) Carimbo de modos do manifesto passa a declarar os **quatro** modos (skills, Code, ASU, compartilhado) — hoje só declarava dois, omitindo justamente ASU e compartilhado, os dois que geraram sobra em campo — acompanhado da regra de **reportar como choque e nunca remover sozinho**: o kit não distingue «sobra de configuração antiga» de «modo esquecido ao gerar o pacote», então a decisão fica sempre com o usuário.

**Limite do registro (colisão encontrada ao implementar).** A primeira versão incluía a migração `spec` → WO e **derrubou o C15**, que proíbe a string do caminho antigo no produto. Confirmou o limite certo: **só linha de COMPORTAMENTO apagada entra** no `REVOCATIONS`; migração de formato já é coberta pela cláusula de formato descontinuado, e citar o nome velho reintroduziria no produto o termo que outro check proíbe. O autor já tinha levantado a mesma ressalva por outro caminho (risco de um projeto novo confundir com o `SPEC.md` do SDD). O item ficou de fora.

**Quatro regras de higiene universais**, produzidas com custo real nos dois projetos narrativos: (1) **varrer pelo fato, não pela frase** — um turno inteiro perdido lendo derivado como fonte; a regra nomeia as skills como a superfície mais esquecida e mais perigosa, porque são lidas ANTES de trabalhar; (2) **documento derivado nunca é fonte** — onze resíduos em cinco arquivos depois de uma refutação registrada; exige marca no nome do arquivo derivado e conferência no vivo antes de usar um dado dele; (3) **citar a frase-gatilho antes de perguntar** — um autor perto de largar a obra por receber pergunta sem o trecho citado; (4) **mudança de método não se adota no meio do trabalho** — três desenhos de método trocados no meio do trabalho; refinar conteúdo é dever contínuo, trocar COMO o trabalho é feito é troca de trilho e para para virar análise.

**Gatilho do fecho na tabela.** A regra do Bloco de fecho existe desde a wo0058, nas Instruções, mas não estava na **tabela de gatilhos** — a superfície consultada por evento —, e foi por isso que ela não rodou por uma conversa inteira num projeto real. Nova linha em `TRIGGERS_BASE`: «Fim de QUALQUER turno de trabalho» → emite o Bloco de fecho, sem esperar fim de conversa.

**Check C38 novo.** Confere as quatro regras nos 18 CEREBROs gerados, a linha do gatilho na tabela, a forma do registro `REVOCATIONS` (versão semver, texto citável ≥12 chars, motivo ≥40 chars, sem migração de formato), e que o manifesto do pacote — gerado com Code ligado e ASU/compartilhado desligados — traz a seção «Linhas revogadas», declara `ASU nao`, declara o modo compartilhado, e proíbe remover sozinho.

`KIT_VERSION 1.103.0`. Check **C38** novo. **Custo de teto: zero** — C28 imprime os mesmos números da v1.102.0 (`padrao 6618/6900 · +Code 522/550 · +ASU 372/400 · compart 372/450 · combo 7512/7600`), porque tudo entra em CEREBRO e manifesto, nada nas Instruções. Harness **18/18, 81/81 → 82/82, 0 erros**.

---

## D-117 — Quinta skill do pacote narrativo: `ficha-de-choque`, para extração de acervo pré-existente e choque de continuidade (wo0083)

**Base.** `meta/analises/260807-ANALISE-extracao-de-acervo-nicho-narrativo.md` (leva 4b), decisões do autor em `260807-0802.txt` e `260807-1701.txt`. Fontes primárias: `.claude/skills/ficha-de-choque/SKILL.md` e `DECISIONS.md` de *I will die before the game story start* (`ea086dc`); `meta/CEREBRO.md` §«Worldbuilding: extração em dois turnos» e §«Como apresentar extração e choque (DEC-033)» e `DECISIONS.md` de *My Little Lady* (`44eaf44`).

**O achado.** O nicho `narrative` modela **fundar** uma obra e **escrevê-la**, mas não modela **herdá-la**: `grep "extra[cç]"` em `src/niches/narrative.js` retornava zero antes desta WO. Dois projetos rodando exatamente essa fase — extrair worldbuilding de acervo antigo para o cânone — inventaram método por conta própria, e os dois métodos se completam em vez de competir. O custo de não ter isso é medido e é alto: num deles o autor chegou perto de largar a obra por receber conflito por referência cruzada nua (`CONTINUIDADE:93`, «ver DEC-025»), como se decorasse o que escreveu meses atrás; no outro, um capítulo inteiro fugiu de regras já registradas no acervo **sem o autor saber que houve choque**, porque contradizer prosa já escrita fazia a ideia ser descartada em silêncio.

**Genealogia honesta.** O protocolo **não** é convergência independente — o autor transplantou os quatro campos de um projeto para o outro. O que o transplante prova é **reprodução**, não invenção dupla: o formato pegou noutro projeto e, no primeiro lote real produzido no projeto receptor, gerou duas regras novas ali, inclusive uma correção de atribuição do autor contra o assistente.

**O que veio de cada lado.** Do *I will die*: os quatro campos com o texto pronto no campo 4 (não a descrição da mudança, a linha exata), status incluindo 🔧 «resolvido sozinho» sob o critério duplo da DEC-8 (nenhuma prosa depende do resultado **e** existe reconciliação sem descartar fonte nenhuma), ciclo de leva, formato de lacuna («O QUE ESTÁ EM ABERTO» quando não há «escrito hoje» para chocar), DEC-11 (extração não é transcrição — o item vem com o que destrava, o que atropela e ao menos uma alternativa) e DEC-12 (refinar o rascunho do autor por padrão, com 2–4 variações). Do *My Little Lady*: as marcas de confiança (literal/síntese/conflito/aberto), a regra da frase-fonte (sem frase citável, o item não pode ser literal), o tratamento de nota antiga como suspeita por padrão, e conferir o cânone antes de abrir pendência.

**O teste de entrada, e por que existe.** Primeira linha do corpo da skill: serve só para obra que **herda um acervo** — notas antigas, planilhas, worldbuilding escrito antes do primeiro capítulo. Obra fundada agora, com o mundo nascendo na conversa, não usa — pergunta em prosa e segue. O autor pediu isso explicitamente em `260807-1701.txt`: ele tem obra sem acervo, e a skill não pode virar marreta em noz.

**O ticket de leva.** Cada leva sai em `AAMMDD-HHMM-leva-<assunto>.md`, fora do versionamento, em `notas-arquivadas/` do lado do projeto (não nasce nesta WO — nasce no primeiro uso). Só o que está em aberto entra; decidido sai na hora para o cânone e não reaparece — acumular verde e vermelho fechados foi o que inutilizou a primeira tentativa disso. Correção registrada: **o ticket novo se deriva do cânone e das respostas do autor, nunca do ticket velho** — o anterior só serve para saber o que perguntar de novo; sem essa regra o ticket vira segunda fonte desatualizada, o defeito exato que ele existe para evitar. Cabeçalho declara que é saída de assistente, não cânone.

**A fronteira, e por que não é muralha.** Ordem de leitura das notas, tamanho da leva e sequenciamento **são do autor**, sempre — a skill não decide isso. A DEC-024 do *My Little Lady* revogou uma mudança de ordem que o próprio assistente propôs («é o que acontece ao ler um documento que responde perguntas que ainda não foram feitas»), e trocar o funcionamento da extração no meio do trabalho já custou três reprojetos seguidos num projeto real, todos pelo mesmo motivo: otimizar o processo em vez de executá-lo. O autor esclareceu que isso não é para virar muralha — propor continua permitido —, então a regra que ficou é de **quando**, não de **se**: trocar de trilho para e vira análise.

**Alcance — só `narrative` por ora.** `game` e `rpg` esperam por pedido do autor: um nicho por vez, porque a skill vai mudar depois da primeira leva real.

`KIT_VERSION 1.104.0`. Check **C39** novo, verde reportando 5 skills no pacote. **Custo de teto: zero** — C28 imprime os mesmos números da v1.103.0 (`padrao 6618/6900 · +Code 522/550 · +ASU 372/400 · compart 372/450 · combo 7512/7600`): a skill vive no CEREBRO gerado e no `skills.zip`, e o gatilho novo entra em `triggersExtra`, que também não passa por `buildInstr`. Harness **18/18, 82/82 → 83/83, 0 erros**.

---

## D-118 — Vocabulário decidido pelo autor (turno x conversa); o prompt de update passa a carregar as linhas revogadas e o carimbo de modos; o modelo de WO entra no próprio `git add` (wo0084)

**Base.** `260811-HANDOFF-BRIEF.md` §3.2 e §3.1. Decisão do autor (2026-08-11).

**Vocabulário.** **Turno** = uma troca de mensagens · **conversa** = o fio inteiro, do início ao fim da sessão de chat. Treze ocorrências trocadas uma a uma, sem `sed` — **não é rename**: o que já estava certo fica como está — `logs/AAAA-MM-DD.md` é da conversa (uma entrada por dia, `## Sessão N` para cada uma), `SESSAO.md` do nicho `rpg` é sessão de mesa (outro sentido), a tabela de quando abrir conversa nova, e as menções a `sessão` fora da lista de Edições 3–7 desta WO.

**Não foi cosmético.** `## Ritual de início de sessão` contradizia a **D-111**, que manda rodar a abertura *antes de QUALQUER outra ferramenta*, **todo turno** — o nome do ritual dizia uma coisa e a regra mandava outra. A linha `Fim de sessão` da tabela de gatilhos vinha colada, sem distinção visual, em `Fim de QUALQUER turno de trabalho` (gatilho do Bloco de fecho, por turno desde a wo0058/wo0082): os dois eventos — fecho de turno e entrega de arquivos completos de fim de conversa — ficavam indistinguíveis para quem lê a tabela. Passam a ser `Início de turno`, `Fim de QUALQUER turno de trabalho` e `Fim da conversa`, três linhas separadas.

**O furo do `buildUpdatePrompt`, achado no primeiro uso em campo** (pacotes de update para *My Little Lady* e *I will die*, 2026-08-08). A wo0082 (D-116) pôs duas seções novas no `_UPDATE-MANIFEST.md` — «Linhas revogadas» e o carimbo de modos — e a regra de usá-las mora no CEREBRO gerado. Mas o CEREBRO de um projeto desatualizado é **justamente o arquivo velho que o update vem consertar**: ele não conhece a regra nova. A única superfície garantida a chegar lá é o **prompt** que o usuário cola na conversa-alvo — e ele não mencionava nem uma seção nem a outra. Ciclo fechado: a instrução para usar o mecanismo morava no arquivo que o mecanismo existe para corrigir. Os dois prompts reais tiveram de ser escritos à mão. Correção: `buildUpdatePrompt` agora abre com as duas seções, **antes** da lista `Arquivos no pacote:` — quem lê de cima para baixo já começa a comparar antes de saber que elas existem, se a ordem for a errada.

**A WO nunca versionava a si mesma.** O bloco `git add` de cada WO listava a WO *anterior*, então a última ficava sempre não rastreada — aconteceu **três vezes seguidas** (wo0081, wo0082, wo0083). Não era descuido de quem aplica: era o modelo ensinando errado. O modelo de WO (`buildWoTemplate`) passa a incluir o próprio caminho no `git add`, com a cláusula de que `add` vazio (WO já versionada) não é erro.

**Armadilha de medição, registrada porque quase enganou.** `grep -o "sess[ãa]o"` no shell devolveu **0** num arquivo que tinha 19 ocorrências — falha de locale em acento. Medição correta via Python (`re.findall` com `encoding=utf-8`).

**Check C40 novo.** Confere, nos 18 nichos: o ritual se chama `Ritual de início de turno` (Instruções e CEREBRO) sem sobra de `sessão`; `lido toda sessão` não aparece; `Ao final da conversa` está no título de entrega de arquivos; a tabela de gatilhos tem `Início de turno` (com a cláusula "todo turno"), `Fim de QUALQUER turno` e `Fim da conversa` como linhas distintas; a recomendação de configuração se declara `fim de turno`. Confere também que `buildUpdatePrompt` cita «Linhas revogadas» e «carimbo de modos» antes de `Arquivos no pacote:`, e que `buildWoTemplate` inclui a própria WO no `git add` com a cláusula de idempotência.

`KIT_VERSION 1.105.0`. Check **C40** novo. **Custo de teto NEGATIVO** — «turno» é mais curto que «sessão», e «Ao final da conversa» é mais curto que «Ao final de cada sessão»: C28 sai de `padrao 6618/6900 · combo 7512/7600` para **`padrao 6611/6900 · +Code 522/550 · +ASU 372/400 · compart 372/450 · combo 7505/7600`** — a folga do `narrative` sobe de **282 para 289**. O prompt de update e o modelo de WO não passam por `buildInstr`, então não custam nada além do que já custavam. Harness **18/18, 83/83 → 84/84, 0 erros**.

---

## D-119 — O fecho de conversa em modo Code registra em vez de listar; o log do dia ganha gatilho de evento; fato relatado carrega a origem (wo0085)

**Base.** `meta/analises/260811-ANALISE-o-fecho-em-modo-code.md`, opção (C), aprovada pelo autor em 2026-08-11. Material de campo: Mapsmith, `IDEAS.md` §«Feedback para o Kit» itens (6) e (8), mais cinco notas do autor de 2026-08-09 e 2026-08-10.

**Contexto.** O prompt E («Conversa pesada — transferir agora») acerta na parte difícil — manda **não regenerar** os arquivos de contexto, porque dois escritores brigam — e erra no verbo logo depois: no ramo de modo Code, pedia «liste o que ainda falta registrar». **Listar produz um bloco de texto que o dono cola na caixa de mensagem do executor, que tem limite de caracteres — o problema que as WOs existem para resolver.** E o critério de aceite estava invertido: um fecho bom termina com essa lista **vazia**.

**O custo real, medido em campo.** Uma conversa de cinco dias encerrou listando sete pendências em vez de executá-las e sem escrever um único log; a conversa seguinte gastou um turno re-derivando contexto e anunciou um `STATUS.md` que nunca entregou; o autor reabriu a conversa antiga para que ela fizesse o fecho que devia ter feito; uma terceira conversa abriu contra um STATUS que apontava para uma análise **que nunca existiu**.

**Quatro causas, e cada edição ataca uma.** (a) «Não regenere» foi aplicado a um documento que **não existia** — um log que ninguém escreveu não tem escritor, e criar não é regenerar; (b) o critério de aceite pedia o inventário da dívida, não o pagamento; (c) o log pendia de «fim da conversa», que numa conversa de planejamento longa **nunca chega**; (d) fatos relatados no chat pelo dono nunca chegavam ao repositório, e a conversa seguinte travava entre um handoff que dava o defeito por fechado e um STATUS que o dava por aberto.

**Dois achados desta análise, lidos no fonte e ausentes do feedback original.** **(1)** O ramo `codeModeOn()` do prompt E era o **único que não nomeava o log do dia** — o ramo sem executor sempre o nomeou. O log sumiu justamente na configuração que tinha duas mãos capazes de escrevê-lo, porque o prompt não pedia a nenhuma. **(2)** A regra geral de fecho era **cega ao modo**: «entregue cada documento INTEIRO (…) nunca blocos soltos para colar à mão» saía igual com e sem executor. Num projeto com executor isso é o oposto do certo — o bloco cirúrgico com âncora *é* o artefato correto, chama-se WO, e o kit o documenta três seções acima. A regra e o método do próprio kit se contradiziam, e a contradição só aparecia no modo Code.

**Decisão.** A seção de fecho passa a ramificar por modo nas duas superfícies (`buildInstr` e `buildClaudeMd`), **substituindo** o texto universal em vez de somar a ele; o prompt E manda REGISTRAR, distingue regenerar de criar, nomeia o log do dia, exige a lista vazia e manda marcar a origem do fato relatado; a tabela de gatilhos ganha um gatilho de **evento** para o log (cortar versão, registrar decisão ou bug grave, virar o dia); e a seção «Medição delegada» ganha a metade simétrica da regra que já tinha — a de cima protege o número que a execução mediu, a nova protege o que o dono contou, com `[relatado pelo dono]` distinto de `[medido por instrumento]`.

**Por que substituindo, e não somando — este número decidiu o desenho.** O orçamento do modo Code tinha **28 caracteres de folga** (522/550), o mais apertado dos três baldes, e nenhum documento em circulação dizia isso. Acrescentar um ramo Code ao texto universal levava o incremento a **558/550** e deixava o C28 **vermelho**. Escrito como substituição — porque o texto universal não deveria valer em modo Code de qualquer forma — o incremento cai para **514**. A correção pedida pelo campo é, medida, **mais barata que não fazê-la**.

**Recusado nesta leva:** mexer em `MODO_ORCAMENTO.code`. Os 28 de folga são sinal, não obstáculo, e a D-105 é explícita — o que se trava é o incremento, e não caber é sinal de que outra linha precisa ser curada antes. Aumentar o número carimbaria como orçamento aceito um inchaço que ainda não existe.

**Check C41 novo.** Confere, nos 18 nichos: a seção de fecho ramifica (universal sem executor, «REGISTRE o que falta» com executor); «nunca blocos soltos» **não** sobrevive no ramo Code; o log do dia e a linha `/apply-wo` aparecem no fecho em modo Code; o CEREBRO distingue regenerar de criar, exige lista vazia e proíbe empurrar bloco para a caixa do executor; a regra de canal **não vaza** para projeto sem executor; a tabela de gatilhos tem o gatilho de evento do log; o prompt E não pede mais a lista; e as duas marcas de origem existem. **Cinco provas negativas rodadas**, uma por defeito, todas reprovando o C41 sozinhas.

`KIT_VERSION 1.106.0`. **Custo de teto NEGATIVO:** C28 sai de `padrao 6611/6900 · +Code 522/550 · +ASU 372/400 · compart 372/450 · combo 7505/7600` para **`padrao 6611/6900 · +Code 514/550 · +ASU 372/400 · compart 372/450 · combo 7497/7600`**. O padrão e a folga do `narrative` (289) não mudam — nenhuma edição toca o texto universal. Harness **18/18, 84/84 → 85/85, 0 erros**.

---

## D-120 — A conferência sai do artefato: três campos por passo, inventário declarado e não truncado, e a frase pedida de volta só cobra o que o dono sabe produzir (wo0086)

**Base.** `meta/analises/260811-ANALISE-a-conferencia-sai-do-artefato.md`, opção (C) — três superfícies —, aprovada pelo autor em 2026-08-12, com a dívida (D) parqueada.

**Contexto — três projetos, três alturas, a mesma pergunta.** *De onde saiu a lista?* No Mapsmith (IDEA-073, 05/08) era a lista de **conferências** de um instrumento, tirada da cabeça de quem a escreveu. No sand-land (FK-J, **mesmo dia**, sem combinação) era a lista de **lugares a mudar** num grep global, herdada do comentário de quem tinha reclamado do problema. No Mapsmith de novo (feedback 9, 10/08) eram os **passos de verificação de uma WO**, escritos por plausibilidade, sem tocar o código que a WO mudou. O sand-land nomeou o mecanismo: **quando a correção e o instrumento saem do mesmo inventário, o que ficou de fora fica invisível dos dois lados.**

**O custo, com número.** FIX-0010 (Mapsmith): conferência verde em tudo — `45/45 existem`, `extensões {'.webp': 45}` — com os 45 ícones sem canal alfa e visualmente destruídos; **nenhum instrumento abriu uma imagem**. FK-K (sand-land): inventário saído de um `grep … | head -25` truncado, com o vigésimo-quarto ponto de fora — **pego porque a WO declarava «onze pontos» e o executor achou doze**. DEC-036 (sand-land): um `grep` de `data.meta` achou um consumidor onde havia dois, porque o padrão descrevia o nome da *variável*, não do *campo*.

**E o defeito sobe de camada sem ninguém notar.** A IDEA-073 diagnosticou a lista-feita-à-mão no *instrumento*, foi aprovada no mesmo dia, e **cinco dias depois** o mesmo assistente escreveu passos de verificação de WO pelo mesmo vício. A lição, na formulação do próprio Mapsmith: *um diagnóstico registrado sobre uma camada deve ser lido como pergunta sobre todas as outras.*

**Achado que decidiu a forma do remédio: a virtude já existia e não disparava.** O comportamento universal `careful_guides` manda, com todas as letras, explicar «exatamente o quê, onde, como, e o que esperar» ao pedir algo ao usuário. Estava **ligado nos 18 nichos** enquanto o autor recebia «o teste manual deu X» e tinha de escrever de volta perguntando se aquele teste era dele. **Princípio escrito no infinitivo não tem hora** — é o item (7) do feedback do Mapsmith confirmado em campo, e é por isso que a correção não repete a virtude num segundo lugar: ela põe o **gatilho** dentro do item «Próximo (b)» do bloco de fecho, que é onde a frase é redigida.

**Decisão — três superfícies, uma por altura do defeito.** **(1)** Cada **passo de verificação** do modelo de WO passa a trazer três campos: **Quem roda** (por padrão quem aplica; só vai ao dono o passo que toca rede de terceiro ou destrói algo fora do repositório — e aí chega com comando, expectativa e o que fazer se vier diferente), **Chega no ramo?** (uma linha nomeando arquivo e função por onde a execução passa pelo código que a WO mudou — sem ela o passo verifica que o programa roda, não que a WO funcionou) e **Prova de vida** (o par negativo, para quando «passou» se parece com «nada aconteceu»). **(2)** Seção **«Inventario»** nova no modelo de WO, posicionada **antes** da primeira edição — porque quem escreve monta a lista ali, não no fim: sai do artefato e não da memória, não trunca, e **declara a contagem**; o checklist de conferência ganha o contra-passo de refazer a contagem e **parar se divergir**. **(3)** O item «Próximo (b)» do bloco de fecho ganha o gatilho: a frase pedida de volta só pode conter resultado que o usuário saiba produzir.

**Duas escolhas de posicionamento, e o porquê de cada uma.** A análise sugeria a seção «Armadilhas» para a regra de inventário; foi para uma seção própria antes da Edição 1 porque **Armadilhas é lida por quem aplica, e a regra de inventário é para quem escreve** — a metade que interessa a quem aplica (contestar a contagem) foi para o checklist, onde ele já está. E a proibição do `head` fica explicitamente subordinada à contagem declarada: *a contagem é a rede; a proibição sozinha não pega*, porque foi o número na WO, e não a regra, que pegou o erro do sand-land.

**Sobre a genealogia, dita em voz alta.** FK-I diz textualmente que adota a formulação do Mapsmith; FK-J cita a carta 12 do Mapsmith. **Os dois projetos se leem.** O que esta repetição prova é **reprodução** — mais forte que anedota, mais fraco que convergência independente —, e o registro diz isso porque afirmar convergência cega aqui seria inflar a evidência.

**Parqueado nesta leva (D):** «ideia aprovada com gatilho vencido é dívida sem cobrança» — o terceiro achado do feedback (9), com **uma** ocorrência medida, num projeto que já organiza o IDEAS por status+ID (desvio registrado). O kit recusou duas vezes (D-104, D-106) aumentar o vocabulário obrigatório do IDEAS de todo projeto. Fica no IDEAS com **gatilho de repetição**: um segundo projeto relatar o mesmo estado.

**Check C42 novo**, com **sete provas negativas** — uma por campo (Quem roda, Chega no ramo, Prova de vida), uma pela contagem declarada, uma pela proibição de truncar, uma pela posição da seção de inventário (movida para depois das edições) e uma pelo gatilho do «Próximo (b)». Todas reprovam o C42 sozinhas.

`KIT_VERSION 1.107.0`. **Custo de teto ZERO** — as três superfícies vivem fora de `buildInstr`: C28 imprime os mesmos números da v1.106.0 (`padrao 6611/6900 · +Code 514/550 · +ASU 372/400 · compart 372/450 · combo 7497/7600`), folga do `narrative` em **289**. O modelo de WO cresce de **5.921 para 8.406** caracteres (número que o C27 e o C42 reportam; não há teto sobre ele). Harness **18/18, 85/85 → 86/86, 0 erros**.

---

## D-121 — O KCM é usuário do próprio kit: o instalado deixa de ficar atrás do gerado, e um check passa a vigiar isso (wo0087)

**Base.** `meta/analises/260812-ANALISE-o-que-sobrou-do-feedback.md` §A, aprovada pelo autor em 2026-08-12. Defeito observado no fecho da wo0086 e apontado pelo autor no mesmo dia. Item **FK-L(b)** do Sand-Land-Map, aberto desde 2026-08-09.

**O que aconteceu.** O `/wrap` entregou os três blocos de `git` para o autor colar, e o relatório — escrito antes do push — não tinha como dizer se o push acontecera: `260812-0911-code-kcm.txt` termina em «COMMIT — Ainda NÃO executado». O autor apontou que o executor tem terminal e devia rodá-los, perguntando no máximo uma vez.

**A causa, e ela é mais interessante que o sintoma.** A skill `wrap` que o kit **emite** está correta desde a D-115: verde empurra sem perguntar, vermelho fecha com menu numerado, e o push se resolve **antes** do relatório. O arquivo `.claude/skills/wrap/SKILL.md` **do próprio KCM** continuava com o texto pré-D-115 («me mostre o comando de commit pronto… para eu copiar isolado»). **A D-115(g) escreveu que «consertar o gerador não conserta o instalado» e criou um pacote de update para alcançar terceiros — sem incluir a própria casa entre os instalados.**

**O mesmo defeito, e mais grave, no `/apply-wo`.** Também pré-D-115. Ele passou pelas wo0085 e wo0086 **por acidente**: as duas WOs traziam os blocos de `git` no corpo. Numa WO sem eles, o defeito apareceria na aplicação, não no fecho — o risco silencioso deste ciclo.

**Terceiro achado, da mesma varredura.** O `.claude/settings.json` do KCM não tinha `Write` no `allow` (a D-115(b) o pôs no gerado). Funcionava porque o arquivo tem `defaultMode: "acceptEdits"`, que auto-aceita escrita: **um segundo mecanismo cobrindo uma permissão ausente** — funciona, mas por motivo diferente do que o kit documenta, e o dia em que o `defaultMode` mudar as skills passam a pedir o que a permissão nega.

**Por que 86 checagens não pegaram.** Todas liam o `index.html` e as strings que o kit emite; **nenhuma abria um arquivo de `.claude/` do repositório**. O instrumento media o que era fácil de medir — a saída da função — e não o que estava instalado ao lado dela. É a doença que o Mapsmith nomeou em `260810-ANALISE-o-instrumento-mede-o-que-e-facil.md`, aplicada ao instrumento do próprio kit. E a regra que teria pego já existia: a higiene da D-116 termina em *«as skills por último e com mais atenção: são lidas ANTES de trabalhar, então uma linha morta ali dirige o trabalho seguinte em vez de só informar mal»* — descrição literal do ocorrido.

**Decisão, em três partes.** (1) As duas skills e o `settings.json` do KCM recebem as cláusulas que o kit publica — **acrescentando, não substituindo**: as skills do KCM são legitimamente mais ricas (fim de linha por arquivo, regra de ouro 18/18, atualização de análise decidida), e trocá-las pelas genéricas apagaria personalização que a válvula de desvio registrado autoriza. (2) O **C43** passa a abrir os arquivos de `.claude/` **do repositório** e a conferir cláusula por cláusula contra o que `buildCodeKitFiles()` emite. (3) A lição fica registrada em forma geral: **todo update do gerador tem um passo de auto-aplicação, porque a casa é o primeiro instalado.**

**Como o C43 é construído, e por que assim.** Ele confere **cláusulas portadoras**, nunca igualdade de texto — igualdade byte a byte proibiria a personalização. E confere **nos dois lados**: se a cláusula sumir do **gerado**, o check falha ali também, com mensagem própria (*«se ela sair daqui, o check para de proteger a casa tambem»*). Um check que só olhasse o instalado poderia ficar verde justamente quando o kit parasse de publicar a regra. Inclui ainda duas negativas nomeadas contra o texto exato da regressão («para eu copiar isolado», «comando de commit pronto»), para o defeito não voltar disfarçado, e parseia o `settings.json` do repo com `JSON.parse` — o princípio da D-115/C37 aplicado, agora, ao arquivo que o KCM usa.

**Sete provas negativas rodadas**, uma por ponta: `/wrap` instalado voltando ao bloco colável · `/apply-wo` instalado sem a ordem do push · `settings` sem `Write` · `settings` com JSON quebrado (o defeito histórico da D-115) · `settings` sem `additionalDirectories` · skill instalada ausente de todo · e **o gerado perdendo a cláusula**, que é a ponta que um check ingênuo não cobriria.

`KIT_VERSION 1.107.1` (correção, não feature). **Custo de teto ZERO** — nenhuma edição toca `buildInstr`: C28 imprime `padrao 6611/6900 · +Code 514/550 · +ASU 372/400 · compart 372/450 · combo 7497/7600`, idêntico à v1.107.0. Harness **18/18, 86/86 → 87/87, 0 erros**.

---

## D-122 — Sonda e exploração entram como PAR (uma produz evidência, a outra hipótese); quem abre fecha; e o gatilho de princípio passa a ser oportunista (wo0088)

**Base.** `meta/analises/260812-ANALISE-o-que-sobrou-do-feedback.md` §B (B1, B4, B5), aceita integralmente pelo autor em 2026-08-12. Origem: sand-land **FK-F**, **FK-I**, **FK-L**; Mapsmith **IDEA-073** e feedback **(7)**.

**A correção do que a D-113 pegou pela metade.** A D-113 instalou o princípio da medição delegada — «quem tem o disco mede, quem tem o contexto decide» — e deixou o artefato de fora: a palavra «sonda» não aparecia uma vez no fonte do kit. Ao estudar o material que os dois projetos construíram desde então (a skill `/sondar` do Mapsmith, `probe_pacote.py`, `probe-data.mjs`, `scan-games.mjs` e quatro relatórios reais), ficou claro que **o kit pedia a coisa errada: não é um artefato, são dois.**

**Sonda ≠ exploração, e a diferença é operacional.** Na formulação do autor: *exploração produz hipótese, script produz evidência*. A **sonda** é determinística, responde perguntas que alguém já sabia fazer, e é **reexecutável** — rodar antes e depois de uma mudança e comparar os relatórios é o que prova que a mudança fez o que prometia. A **exploração** é uma passada sem hipótese prévia que devolve **candidatos a checagem**. **Fundir as duas destrói a propriedade que justifica a segunda:** a regra 5 da skill do Mapsmith diz que a exploração *não parte da lista de checagens da sonda* — «se você só olhar onde ela olha, você só acha o que ela já acharia; foi assim que o FIX-0008 sobreviveu a duas rodadas». É a regra do inventário da D-120 uma camada acima.

**A lição que dá o custo, e que o kit não tinha: existência não é aptidão.** O `probe_pacote.py` produziu um relatório verde em tudo — `45/45 existem`, `extensões {'.webp': 45}`, `sprite_source existe: sim` — sobre 45 ícones **destruídos por dentro**, porque o conversor descartava o canal alfa. O `scan-games.mjs` do sand-land carrega a formulação no cabeçalho: *«a pergunta que faltava não era “está no disco?”, era “o que está no disco presta?”»*. Instrumento que só sabe contar responde sempre à primeira. Entra no kit como regra com o caso junto — **ao escrever uma sonda, pergunte o que ela NÃO abre**.

**As três propriedades do relatório entram como estavam especificadas, porque já estão implementadas.** Tabela e contagens nunca prosa · o que NÃO foi olhado é declarado (o `probe-data.mjs` marca seção sem insumo como não conferida, nunca a omite) · nada truncado em silêncio (`MAX_LIST = 20`, com o total sempre impresso). **Nenhuma das duas dá veredito**, e a razão vai junto porque é ela que sobrevive à pressa: *teste de conformidade não detecta que a especificação está errada*. A sonda relata o fato e **não nomeia a causa** — ausências de origens diferentes produzem o mesmo sintoma.

**Onde mora.** Fora do que sobe ao Projeto, com **carimbo de tempo primeiro** no nome (`AAMMDD-HHMM-EXPLORACAO.md`, `AAMMDD-HHMM-CONFERENCIA.md`), para a pasta se ordenar sozinha. O relatório é **insumo, não memória**: o que sobe ao registro é o que foi extraído dele.

**Duas frentes menores, da mesma família — falta de gatilho, não falta de regra.** **(B4, FK-L do sand-land)** *Quem abre, fecha, e o que não fechar, declara com o caminho.* Servidor de desenvolvimento esquecido entre sessões chegou a travar a pasta e impedir o teste que definia uma WO; e nesta casa o teste manual da wo0086 largou um `.zip` na pasta pessoal do autor, que teve de perguntar o que era. Duas ocorrências, dois projetos. Vem com o par que a FK-L também pedia e a wo0087 já provou: **entrega bloco para outro rodar quem NÃO pode rodá-lo.** **(B5, Mapsmith feedback 7)** *Princípio sem gatilho não dispara* — e a decisão foi explicitamente **não** auditar os 13 princípios, porque auditoria gera tabela longa que ninguém lê. A política registrada é **oportunista**: cada vez que um princípio falhar em campo, aquele princípio ganha o gatilho, com o evento real colhido do caso. Foi o que a D-120 já fez uma vez, sem nome.

**O C21 mudou junto, e fez o trabalho dele.** Ele travava a forma literal do funil e reprovou quando a Edição 3 acrescentou o degrau — comportamento correto. A regex foi afrouxada no meio e **apertada na ponta**: agora exige o degrau novo, então apagar a sonda do funil reprova.

**Check C44 novo**, com **nove provas negativas**: sonda e exploração virando sinônimo · falta da propriedade do truncamento · veredito sem a razão · existência virando aptidão · exploração partindo da lista da sonda · funil sem o degrau que mede · higiene sem «quem abre fecha» · política virando auditoria · gatilho de medição ausente.

`KIT_VERSION 1.108.0`. **Custo de teto ZERO nas nove edições** — nada foi para as Instruções, de propósito: o orçamento do modo Code tem 36 de folga. C28 imprime `padrao 6611/6900 · +Code 514/550 · +ASU 372/400 · compart 372/450 · combo 7497/7600`, idêntico à v1.107.1; folga do `narrative` em **289**. `analiseFunil()` foi verificada como exclusiva do CEREBRO (duas chamadas, nenhuma em `buildInstr`). Modelo de WO de **8.406 → 8.658** caracteres. Harness **18/18, 87/87 → 88/88, 0 erros**.

---

## D-123 — Correspondência entre projetos vira tipo nomeado (carta), com contador compartilhado e regra de descarte; e o instantâneo de dado derivável vira regra de higiene (wo0089)

**Base.** `meta/analises/260812-ANALISE-o-que-sobrou-do-feedback.md` §B2, aceita pelo autor em 2026-08-12. Origem: Sand-Land-Map **FK-H** (2026-08-03), com a generalização de **FK-G** entrando junto.

**O que faltava.** O kit já dizia que mensagem entre projetos **não se versiona** — a regra de higiene existia e é única no fonte (verificado por grep do fato). O que ele não dizia era **o que ela é**: quando dois projetos com kits separados negociam um contrato de dados, o que trocam não é spec, não é análise, não é ordem de trabalho e não é bilhete. É **carta**, e tem regras próprias porque tem **dois donos** — foi o que o sand-land aprendeu ao longo de 17 delas com o Mapsmith.

**As quatro cláusulas de forma.** Nome com remetente e destinatário (`AAMMDD-<quem>-para-<quem>-NN-<assunto>.md`), porque a mesma pasta guarda os dois sentidos. **Contador `NN` único e compartilhado pelos dois lados** — não um por remetente: com duas séries, «respondendo à sua 7» vira ambíguo. Uma carta, um assunto — carta que negocia três contratos recebe uma resposta que aceita um e ignora dois, e o ignorado não deixa rastro. E **a marca de qual lado afirma o quê**: «o nosso lado já grava X» é fato do remetente, «vocês deveriam gravar Y» é pedido; sem a marca o destinatário lê pedido como fato e implementa contra premissa falsa.

**A transitoriedade, com o custo que a sustenta.** A carta vive fora do repositório enquanto serve; o que sobrevive é o que foi **extraído** dela — acordo vira decisão registrada, o que não coube vira ideia com gatilho. **Versionar correspondência cria uma segunda fonte de verdade que envelhece sozinha:** a wo0021 do sand-land achou três lacunas ao auditar uma pasta de cartas versionadas, uma delas um dado de estado desatualizado que a leitura seguinte tratava como fato. Entra também a metade que a FK-H não pedia mas o caso mostra: **carta enviada e não respondida é responsabilidade de quem enviou** — vira item com gatilho («se não vier resposta até X, decido por Y»), porque espera sem prazo trava o projeto sem ninguém perceber.

**O instantâneo de dado derivável entra na mesma WO de propósito.** *Contador escrito à mão, contagem de arquivos, versão instalada, estado de branch: tudo derivável de algo que muda sozinho, copiado para um documento que não muda junto.* O instantâneo nasce certo, envelhece em silêncio e — o pior — **parece autoridade**, então a leitura seguinte confia nele em vez de conferir. A saída é escrever a **regra** no lugar do valor («a maior existente + 1, confira a pasta»); quando o valor precisa mesmo aparecer, vem **datado e com a origem**, como registro do que era, não como estado atual. **Estava junto porque é o antídoto do contador `NN` que esta mesma WO institui** — separá-las instalaria o problema junto com a solução. O caso que a justifica é desta casa: o brief de handoff de 11/08 abria com «a próxima livre é D-118 · C40 · wo0084», e as três já estavam gastas quando foram lidas.

**Check C45 novo, e o modo como ele foi construído importa.** A primeira versão afirmava as cláusulas contra o CEREBRO inteiro — e a prova negativa nº 2 **passou verde com a cláusula do contador removida**, porque `maior existente + 1` também vive na regra de higiene do instantâneo. O check foi corrigido para **recortar a seção** antes de afirmar. Sem as provas negativas, ele teria entrado capaz de ficar verde com a seção vazia; **é o caso mais claro até aqui de prova negativa consertando o instrumento, não o código**. Uma décima prova foi acrescentada por causa disso: esvaziar a seção inteira, deixando só o título.

**Dez provas negativas rodadas:** contador por remetente · contador como valor em vez de regra · carta declarada durável · transitoriedade sem o custo · espera sem gatilho · sem a marca de lado · sem o gatilho de evento · sem a regra do instantâneo · instantâneo sem a saída («escreva a regra») · seção de carta vazia.

`KIT_VERSION 1.109.0`. **Custo de teto ZERO nas sete edições** — nada foi para as Instruções: C28 imprime `padrao 6611/6900 · +Code 514/550 · +ASU 372/400 · compart 372/450 · combo 7497/7600`, idêntico à v1.108.0; folga do `narrative` em **289**. `index.html` de **798.111 → 801.792** bytes. Harness **18/18, 88/88 → 89/89, 0 erros**.

---

## D-124 — As revogações alcançam o instalado: três decisões entram na lista, e a varredura do update passa a ser pelo fato, começando pelas skills (wo0090)

**Base.** Pré-voo dos pacotes de update para Mapsmith e Sand-Land-Map, pedido pelo autor em 2026-08-12 — «se tiver certeza que não temos nada a corrigir antes de eu fazer update nesses dois projetos». A varredura achou um defeito que **bloqueava a entrega**.

**O que foi medido nos arquivos vivos dos dois projetos.** A skill `wrap` do Mapsmith manda *«Mostre o `git diff` e o bloco de commit»*; a do Sand-Land-Map manda *«Entregue o commit em TRÊS blocos separados»*. Os dois `CEREBRO.md` trazem *«a entrega é por ARQUIVO COMPLETO, nunca por blocos soltos»*, *«o assistente fecha a resposta com o bloco de commit pronto para copiar e colar»*, e o vocabulário «Fim de sessão / Ao final de cada sessão». **É exatamente o defeito que o autor sofreu nesta casa em 12/08** — o `/wrap` devolvendo blocos de `git` e o relatório escrito antes do push. A wo0087 consertou aqui; **nos dois projetos ele está vivo.**

**E o pacote de update, como estava, não consertaria.** O prompt diz — corretamente — que *«template genérico NUNCA substitui arquivo vivo refinado»* e põe `.claude/*` e skills em (c). Skill viva é preservada, **e a linha revogada fica dentro dela**. A regra que protege o refinamento estava protegendo o defeito.

**A causa: a lista de revogações estava três decisões atrasada.** `REVOCATIONS` existe justamente porque *o merge sabe somar e não sabe subtrair*, e tinha **uma** entrada (v1.90.0). **D-115, D-118 e D-119 apagaram comportamento e nenhuma foi registrada.** É a forma da D-121 — «consertar o gerador não conserta o instalado» — reaparecendo **dentro do próprio mecanismo que existe para alcançar o instalado**. A lição geral que a D-121 registrou (todo update do gerador tem um passo de auto-aplicação) ganha aqui a metade que faltava: **toda decisão que APAGA comportamento tem um passo de revogação registrada**, senão ela conserta o kit e não conserta ninguém.

**Segundo defeito, e sem ele as entradas novas não morderiam: a tabela mandava procurar a STRING.** «Entregue o commit em TRÊS blocos separados» não tem uma palavra em comum com a frase do kit. Busca literal só acha quem copiou ao pé da letra — **e quanto mais refinado o projeto, menos ele copiou**. A D-116 já resolvera isso para as varreduras internas; faltava aplicar ao update. O manifesto e o prompt passam a mandar **varrer pelo fato**, lendo a coluna «Por que saiu» para caçar o comportamento, e a **começar pelas skills** — a superfície mais esquecida e a mais perigosa, porque é lida ANTES de trabalhar. Fica explícita a exceção: *«não substituir o vivo» protege o conteúdo que o projeto criou, NUNCA uma linha revogada*.

**Cada entrada nova traz o substituto, não só a remoção.** Revogação que diz apenas «isto saiu» produz um arquivo com um buraco; as três dizem o que entra no lugar — daí o `assert` próprio no C46 para a que descreve o caso verde/vermelho.

**Fecha também o pedido nº 1 do Mapsmith** («testar o pacote com `meta/analises/` inexistente»), respondido por inspeção do pacote gerado: o modelo sai com natureza `modelo-em-espera` e o manifesto diz *«se ela não existe aqui, o arquivo não entra e isso NÃO é pendência»*. **Comportamento correto** — era o último dos três pedidos de volta ainda sem evento.

**Check C46 novo**, com **sete provas negativas**: revogação do bloco de git ausente · revogação sem substituto · revogação do vocabulário ausente · revogação do modo Code ausente · manifesto varrendo por string · prompt não priorizando as skills · entrada com «porque» curto demais para permitir a varredura por fato.

`KIT_VERSION 1.110.0`. **Custo de teto ZERO nas seis edições** — quarta leva seguida: C28 imprime `padrao 6611/6900 · +Code 514/550 · +ASU 372/400 · compart 372/450 · combo 7497/7600`, idêntico à v1.109.0; folga do `narrative` em **289**. `index.html` de **801.792 → 805.160** bytes. Harness **18/18, 89/89 → 90/90, 0 erros**.

---

## D-125 — O gerado não pode conter a linha que ele mesmo revoga: a skill `wrap` publicada parava de se contradizer, e o C43 passa a cobrar isso pela lista de revogações (wo0091)

**Base.** Conferência do pacote de update da v1.110.0, feita **antes** de entregá-lo aos dois projetos irmãos. O defeito foi achado **lendo o pacote**, não o fonte.

**O defeito.** A skill `wrap` que o kit publica dizia, em duas linhas consecutivas: *«e me mostre o `git diff` e o comando de commit (uma linha por comando…)»* e, logo abaixo, *«Verde: `add`, `commit` e `push` sem perguntar»*. A correção da D-115 foi **acrescentada** e a frase antiga **continuou**. O `description` do front-matter repetia o erro — e é o que o modelo lê primeiro para decidir se invoca a skill.

**Por que era bloqueante.** A wo0090 acabara de registrar a revogação cujo texto é essa mesma frase, para que os projetos irmãos a removessem. **O pacote entregaria a linha revogada e, no mesmo envio, o pedido de removê-la.** Um assistente cuidadoso do outro lado pararia e perguntaria; um menos cuidadoso concluiria que a revogação está errada — e a próxima revogação valeria menos. Uma lista de revogações contradita pelo próprio pacote não é um erro de texto: é a erosão do mecanismo.

**Por que sobreviveu a seis versões.** O C43 compara instalado × gerado por **cláusulas afirmativas** — «tem o caso verde?», «tem o menu?», «tem a ordem do push?» — e o gerado tinha todas. **Ninguém perguntava se o gerado tinha também o que a lista de revogações manda tirar.** Mesma família da D-124: a lista existia para o instalado e não era aplicada à própria saída do gerador.

**E o achado só veio da leitura do artefato final.** O harness emitia aquela string havia seis versões sem reclamar; foi abrir os 21 arquivos do pacote que pegou. É o FIX-0010 do Mapsmith num objeto de texto — *existência não é aptidão*, e nenhum instrumento estava abrindo o pacote. Reforça a regra da D-122 na sua forma mais geral: **ao escrever um instrumento, pergunte o que ele NÃO abre.**

**O que NÃO foi tocado, de propósito.** A regra da raia de planejamento no CEREBRO e nas Instruções — *o assistente fecha a resposta com o bloco de commit pronto para copiar* — está **certa**: o chat não tem disco, e é o par da FK-L(b), *entrega bloco quem NÃO pode rodá-lo*. A revogação da D-124 está corretamente escopada a **skills**, e o `porque` dela diz isso; o check novo lê esse escopo em vez de repeti-lo.

**A verificação passou a ser dirigida pela lista, não por uma cópia dela.** O trecho novo do C43 percorre `REVOCATIONS`, seleciona as entradas cujo `porque` menciona skill, e afirma a **ausência** nos dois arquivos gerados. Quando uma revogação nova entrar com esse escopo, ela passa a ser cobrada sozinha, sem edição no check — o oposto do instantâneo copiado que a D-123 proibiu.

**Corrigido de carona:** o `description` da skill dizia «fechar a sessão de trabalho», resíduo da D-118 que a varredura daquela WO não alcançou porque as skills não passam por `buildInstr`.

**Duas provas negativas:** a frase contraditória de volta no corpo; e o `description` voltando a prometer o comando de commit. As duas reprovam o C43 sozinhas.

`KIT_VERSION 1.110.1` (correção). **Custo de teto ZERO** — skills não passam por `buildInstr`: C28 idêntico à v1.110.0. `index.html` de **805.160 → 805.153** bytes: sete a menos, porque a correção **encolhe**. Harness **18/18, 90/90, 0 erros** (nenhum check novo — o C43 cresceu).

---

## D-126 — A skill de fecho escreve o log; medição não é WO mas é arquivo; ler antes de sobrescrever; e a correção obrigatória para de chegar cortada (wo0092)

**Base.** Auditoria completa do Mapsmith (56 arquivos no mount) pedida pelo autor em 2026-08-12, antes de gerar o pacote de update dele. Quatro achados, todos medidos.

**(a) A skill `wrap` publicada nunca escreveu o log do dia.** O kit manda o log existir em três lugares — CEREBRO, tabela de gatilhos (D-122) e prompt de transferência (D-119) — e **a única skill que roda no fim do trabalho não o criava**. É a **IDEA-056** do Mapsmith, aberta desde 2026-08-01, com o custo medido lá: *sete sessões sem log, reconstituídas dos meta uma semana depois; duas datas sobraram quase vazias porque não havia de onde reconstituir*. E de novo em agosto: *três dias, dezesseis WOs, duas releases e três FIX sem um único log*. A skill passa a escrevê-lo, com a distinção da D-119 explícita — **se o arquivo do dia não existe, CRIE**.

**(b) O kit abria uma exceção que contradizia a própria regra.** O CEREBRO dizia: *«Nunca empurre bloco para o usuário colar no executor (…) Bloco colável só para o que não tem âncora nem commit (um pedido de medição, por exemplo).»* **A exceção foi escrita na wo0085 contra evidência de campo que já estava no mount** — em `mapsmith_7.md` o autor reclama exatamente disso: *«poderia ter gerado algum tipo de arquivo para elas (…) eu gerei um arquivo temporario e mandei ele ler, pois não coube na mensagem»*. Corrigido: medição **não é** ordem de trabalho — não tem âncora nem commit — **mas continua sendo arquivo**. «Não é WO» quer dizer «outro artefato», nunca «vai colado na mensagem». E fica o sinal de diagnóstico: *se o usuário precisou criar o arquivo à mão para caber, o pedido estava errado*.

**(c) Restrição do dono cumprida ao pé da letra, e sobrescrita sem leitura.** Duas ocorrências, dois projetos. No Mapsmith: *«todo esse problema se gerou porque vc seguiu literalmente as minhas solicitações? (…) você poderia ter falado, ou sido esperto e só copiado para um espaço seguro de backup»* — uma pasta de trabalho que ficou impossível de limpar por dias. Aqui: o `.claude/launch.json` sobrescrito sem leitura prévia na wo0090, com perda do que houvesse. A regra entra em duas metades: **ler antes de escrever por cima** (abrir custa um comando; recuperar custa a conversa inteira, e às vezes não dá) e **restrição do dono é MEDO, não especificação** — «não apague os originais» se atende copiando para fora do espaço de trabalho e seguindo, não parando. *Cumprir a letra e deixar o problema de pé é obedecer contra o interesse de quem pediu.* Com gatilho de evento próprio, porque é decisão que se toma no instante de agir.

**(d) A correção obrigatória do `settings.json` chegava truncada.** O aviso vivia no campo `role`, e a tabela do manifesto corta `role` em **120 caracteres**. O que o projeto recebia terminava em *«se houver uma linha comecando com // depois»* — sem dizer o que fazer, e sem chegar à parte do `Write`. **E isso importava agora:** o `.claude/settings.json` do Mapsmith não tem `Write`, não tem `additionalDirectories` e não tem `defaultMode` para disfarçar — as skills mandam criar log e relatório e a permissão nega. **É a metade mecânica da causa (a)**, e o aviso que existia para dizer isso vinha cortado. Correções obrigatórias ganham **campo próprio** (`obrigatorio`) e **seção própria** no manifesto, sem truncamento, explicitamente fora da regra «template genérico não substitui arquivo vivo» — não são merge, são conserto.

**O C37 mudou junto, e fez o trabalho dele.** Ele exigia `CORRECAO OBRIGATORIA` no `role` e reprovou quando a Edição 6 tirou o aviso de lá. A asserção passa a cobrar o campo novo **e** que ele chegue **inteiro ao manifesto** — o defeito que originou tudo.

**Nota de instrumento, e ela é do autor destas WOs.** Na wo0090 eu afirmei que o `.claude/skills/apply-wo/SKILL.md` do Mapsmith **não estava no mount**. Estava. Meu comando era `grep … || echo "arquivo ausente"`, e o `||` dispara quando o `grep` **não acha nada** — não quando o arquivo falta. **O instrumento traduziu «sem correspondência» por «inexistente», e isso foi publicado como fato medido**, inclusive no guia de entrega. Lido agora, o arquivo está íntegro e **não tem** o defeito do `/wrap`. É a mesma família do FIX-0010 do Mapsmith, invertida: lá o instrumento dizia que existia o que estava destruído; aqui disse que não existia o que estava inteiro. **Ausência relatada por instrumento é uma afirmação, e precisa da mesma prova que qualquer outra.**

**Check C47 novo**, com **sete provas negativas**: skill sem log · skill sem a distinção criar/regenerar · exceção da medição de volta · higiene sem a leitura prévia · restrição virando especificação · gatilho de sobrescrita ausente · correção obrigatória de volta ao campo truncado.

`KIT_VERSION 1.111.0`. **Custo de teto ZERO nas nove edições** — quinta leva seguida: C28 imprime `padrao 6611/6900 · +Code 514/550 · +ASU 372/400 · compart 372/450 · combo 7497/7600`, idêntico à v1.110.1; folga do `narrative` em **289**. `index.html` de **805.153 → 808.190** bytes. Harness **18/18, 90/90 → 91/91, 0 erros**.

---

## D-127 — O primeiro merge real do pacote expôs três defeitos nossos: carimbo ambíguo, revogação sem escopo, e um diagnóstico refutado com evidência (wo0093)

**Base.** `mapsmith_10_-_Retomada.md` (2026-08-13) — o primeiro pacote de update a ser processado por um projeto irmão. **O merge correu como o kit projetou:** nada foi aplicado, tudo foi reportado, a varredura foi pelo fato, e o outro lado discordou de nós em três pontos com evidência na mão. Os três eram nossos.

**(a) O carimbo de modos é ambíguo.** O manifesto declara `skills nao` e **o mesmo pacote envia duas skills** para `.claude/skills/`. O outro lado parou e reportou — *«ou o toggle significa outra coisa, ou o pacote foi gerado com o modo esquecido; não removo nada»* — que é exatamente o que a regra do carimbo manda fazer. **A leitura estava certa e a etiqueta errada:** `skillsOn` é o pacote de skills **do nicho**; as skills do modo Code viajam com `Code sim`. Pior, o projeto tem uma skill própria (`sondar`, de onde saiu a nossa D-122) que o carimbo poderia levar alguém a tratar como sobra de configuração. O carimbo passa a dizer `skills-do-nicho`, com nota explícita de que a pasta `.claude/skills/` é outra coisa e de que **skill própria do projeto não é sobra**.

**(b) A revogação não tinha escopo, e o outro lado achou o limite antes de nós.** Sobre `sessão → turno`: *«nem toda ocorrência é instrução — “já custou uma sessão”, “três dias sem um único log” é fato histórico, não regra de cadência»*. **Trocar a palavra num custo medido falsifica o registro para consertar a regra.** A varredura passa a distinguir: **a revogação atinge o texto que MANDA, não o que RELATA.** Mesma palavra, papéis opostos.

**(c) Uma afirmação nossa sobre o repositório deles foi refutada com evidência.** A wo0092 e o guia diziam que, sem `Write` no `allow`, *«a permissão nega os dois»*, e chamavam isso de «a metade mecânica da IDEA-056». Eles mediram: os relatórios de trabalho existem (dezenove arquivos), e os logs de 06 a 11/08 foram **criados** em arquivos que não existiam. **Sem `Write`, o efeito observado é pedir aprovação a cada vez, não negar em silêncio.** A correção continua valendo — atrito e fragilidade, e numa sequência longa o passo que pede permissão é o primeiro a ser pulado —, mas o texto foi corrigido, e a causa real da IDEA-056 é a que o CEREBRO deles já tinha medido: *«fim de sessão nunca chega numa conversa de planejamento longa»*. **Regra que sai daqui: afirmação sobre o repositório de outro projeto é hipótese até ele medir** — e o pacote deve enunciá-la como pergunta, não como diagnóstico.

**O que o merge confirmou que está certo, e é o retorno mais valioso.** A **varredura por fato funcionou**: achou o que nenhuma comparação de template acharia — uma contradição **dentro** do CEREBRO deles, com três linhas mandando «arquivo inteiro, nunca pedaços» e uma quarta, mais nova, mandando delta com âncora; a prática seguiu a nova e a velha esteve morta o tempo todo sem ninguém notar. E a regra **«reporte, não remova»** impediu três falsos positivos que uma busca literal teria apagado (o bloco de commit da raia de planejamento, e dois `git diff` que são o executor conferindo, não entregando).

**Erro de método meu, na mesma entrega.** O guia dizia `v1.111.0` no §0 e `v1.110.1` no §1 — resíduo da revisão anterior, apontado pelo merge. **É a D-123 violada por mim, no documento que a leva ao outro projeto.** O guia passa a não carimbar número: a regra é «a versão do manifesto tem de ser a mesma da última decisão registrada».

**Check C48 novo**, com **cinco provas negativas** — e a primeira delas consertou o próprio check: ele afirmava contra o manifesto inteiro e ficava verde com o carimbo antigo, porque a nota explicativa também contém a palavra nova. Passou a recortar a linha do carimbo. **Segundo caso registrado de prova negativa consertando o instrumento** (o primeiro foi o C45, D-123).

`KIT_VERSION 1.112.0`. **Custo de teto ZERO nas cinco edições** — sexta leva seguida: C28 imprime `padrao 6611/6900 · +Code 514/550 · +ASU 372/400 · compart 372/450 · combo 7497/7600`, idêntico à v1.111.0; folga do `narrative` em **289**. `index.html` de **808.190 → 809.172** bytes. Harness **18/18, 91/91 → 92/92, 0 erros**.

---

## D-128 — O kit aplica a própria revogação ao próprio gerado; a sonda ganha o terceiro estado (instrumento); e amostra deixa de passar por cobertura (wo0094)

**Base.** `mapsmith_10_-_Continuação.md` (2026-08-13) — o merge dos `fusao` do Mapsmith, que leu o `CEREBRO__template-update.md` inteiro e devolveu o §6 pedido. Quatro achados, todos nossos.

**(a) O kit mandava varrer uma cadência que continuava publicando.** Eles apontaram dois casos e nomearam a doença: *«é a D-125 violada no gerado»*. A varredura confirmou **15 linhas** — no CEREBRO, nas Instruções, no `CLAUDE.md` e nos modelos de 16 nichos. **Uma lista de revogações desmentida pelo próprio pacote é a erosão do mecanismo**, e é a D-125 reaparecendo uma camada acima: lá era a skill `wrap`, aqui é todo o texto gerado. O C49 passa a varrer o gerado pela **expressão do comportamento** revogado, incluindo o `content` dos modelos que cada nicho entrega — que o CEREBRO não carrega e por isso o primeiro bloco do check não alcançava (a prova negativa 10 passou verde até esse bloco existir).

**(b) O funil parava em dois artefatos, e o terceiro é onde o valor se acumula.** Formulação deles: *«a regra “não dá veredito” está certa para a sonda e erra ao generalizar; o instrumento maduro tem de dar, senão ninguém roda»*. Sonda que amadurece vira **instrumento**: versionada, com teste, devolvendo código de erro. **Gatilho da promoção, dado por eles: a sonda foi rodada uma SEGUNDA vez para comparar antes/depois** — a partir daí não é descartável, é instrumento sem teste. Vem com lastro: o `probe_pacote.py` deles é versionado, tem teste, e serviu de material para o `core/content_check.py`, que retorna `rc=1` quando o pacote está errado.

**(c) «Nada truncado» não cobria amostragem.** *«O caso que nos mordeu não foi truncamento: foi `sorted()[:3]` — amostra que parece cobertura.»* Truncar esconde o **fim** da lista; amostrar esconde que a lista **nem foi lida**. A propriedade 3 passa a nomear os dois, com a saída: se olhou uma parte, diga **quantos de quantos**.

**(d) O lugar da sonda era regra e virou padrão com trade-off nomeado.** Eles versionam em `meta/` com o tema no nome, e a razão é boa — *«o par antes/depois só existe porque estão versionados»*. Era **divergência consciente** e a nossa regra a proibia sem dizer o que se perde dos dois lados. Agora o padrão é descartar, versionar é escolha legítima, e quem versiona registra o desvio. Isto também **destrava a promoção da alínea (b)**: a regra antiga impedia exatamente o caminho que produz o instrumento.

**Espécie nova de passo de verificação errado, da mesma conversa.** Um `grep -c` deu **0** com a frase presente — **quebrada em duas linhas pelo próprio texto que a WO inseria**. `grep` casa por linha. O modelo de WO ganha a espécie, com a regra geral que ela ilustra: *ausência relatada por instrumento é uma afirmação e precisa de prova, igual a qualquer outra* — a mesma que a D-126 registrou quando meu `grep … || echo "ausente"` inventou um arquivo faltando.

**Recusado nesta leva, com gatilho:** a exceção que eles propõem à D-119 — *«registro que depende de validação pendente pode atravessar um turno, desde que a WO que o carrega já esteja escrita»*. Tem caso real por trás (a wo0076 deles, que existiu para desfazer um «resolvido» registrado antes da validação) e é provavelmente certa, mas **muda o critério de aceite de um fecho** e merece decisão do autor, não carona numa WO de varredura.

**Aplicando a regra que eles nos deram — MANDA × RELATA (D-127) — o que ficou:** as 33 ocorrências de «sessão» do `rpg.js` são **vocabulário de domínio** (a mesa de jogo) e ficaram todas; os títulos `## Última sessão` e `## Foco da sessão` são cabeçalho de documento, não instrução de cadência, e ficaram. Saiu só o texto que **manda** fazer algo «ao final de cada/uma sessão». **A refinaria que eles propuseram ontem pagou-se hoje, na nossa própria varredura.**

**Check C49 novo**, com **dez provas negativas** — duas das quais expuseram buracos no próprio check antes de ele entrar: «handoff de sessão» não estava na expressão, e o texto dos modelos de nicho não era alcançado pelo primeiro bloco.

`KIT_VERSION 1.113.0`. **Custo de teto NEGATIVO** — «log do dia» é mais curto que «log da sessão»: C28 sai de `padrao 6611/6900 · combo 7497/7600` para **`padrao 6605/6900 · +Code 514/550 · +ASU 372/400 · compart 372/450 · combo 7491/7600`**, e a folga do `narrative` sobe de 289 para **295**. `index.html` cresce **+4.369** bytes. Harness **18/18, 92/92 → 93/93, 0 erros**.

---

## D-129 — A refinaria MANDA × RELATA tem um terceiro caso: título que define a UNIDADE do documento muda junto. E a exceção de domínio sai da disciplina e entra no instrumento (wo0095)

**Base.** `mapsmith_10_-_v3.md`, bloco 8 (2026-08-13). Eles compararam o `LOG-TEMPLATE` do pacote linha a linha com o deles e **recusaram adotá-lo**: *«adotar seria regredir»*. Estavam certos.

**O erro foi meu, por excesso de zelo com a regra que eles mesmos nos deram.** A D-127 diz que a revogação atinge o texto que **manda**, não o que **relata**. Apliquei na wo0094 e classifiquei `## Objetivo da sessão` e `Formato do Log de Sessão` como **título**, portanto rótulo, portanto fica. **Faltou o terceiro caso:** há título que **rotula** e título que **estrutura**. Este documento mudou de unidade — o log passou a ser por **dia**, com `## Conversa N` para cada conversa. Um arquivo por dia cujo corpo pergunta *«qual era o objetivo da sessão»* e cujo fim aponta para *«a próxima sessão»* **não tem rótulo desatualizado: tem a unidade errada**, e quem preenche escreve uma sessão por arquivo enquanto o nome do arquivo desmente.

**A refinaria fica com três casos:** *manda* → sai; *relata* → fica (reescrever falsifica o registro); *estrutura* → **sai, porque define a unidade e a unidade mudou**.

**E um quarto caso ganha lugar no instrumento, não na disciplina: o domínio.** No nicho de RPG, «sessão» é a mesa de jogo — `SESSAO.md`, `Log — Sessão [N]`, `Prep da próxima sessão` — e o log dele é mesmo por sessão. A wo0094 preservou as 33 ocorrências **à mão**, contando com quem varre lembrar. Agora o C49 traz `DOMINIO_SESSAO = new Set(["rpg"])`, com o motivo escrito ao lado: **exceção nomeada, não silenciosa**. A prova negativa 6 remove a exceção e confirma que sem ela o nicho reprova — isto é, que ela carrega peso.

**Um caso que a wo0094 não tinha alcançado:** `career.js` trazia `# logs/AAAA-MM-DD.md — log de sessão`, o título do próprio arquivo de log, que é o mais estrutural de todos.

**Nota de método.** É a segunda vez que o Mapsmith devolve uma regra melhor que a nossa e a terceira que o retorno do merge conserta o kit em vez do projeto. **A varredura por fato (D-124) já se pagou três vezes**, e desta vez o que ela achou foi a nossa própria aplicação errada da regra que eles nos deram no dia anterior.

`KIT_VERSION 1.114.0`. **Custo de teto ZERO** — títulos vivem nos modelos de nicho, fora de `buildInstr`: C28 permanece `padrao 6605/6900 · +Code 514/550 · +ASU 372/400 · compart 372/450 · combo 7491/7600`, folga do `narrative` em **295**. `index.html` de **813.541 → 813.428** bytes: 113 a menos, a correção encolhe. Harness **18/18, 93/93, 0 erros** (nenhum check novo — o C49 cresceu).

---

## D-130 — O pacote de update era a camada que nenhuma varredura alcançava: cada projeto nascia com a cadência errada e depois recebia um pacote mandando corrigi-la (wo0096)

**Base.** `mapsmith_10_-_v4.md`, bloco 4 (2026-08-13) — o fecho do update deles, 20/20 comparados, 7/7 decisões.

**O achado, na formulação deles, é maior que os três arquivos que citaram:** *«as varreduras alcançaram o CEREBRO, as Instruções, o `CLAUDE.md` e os modelos de 16 nichos — e não alcançaram os templates de conteúdo do próprio pacote de update. É a camada que o kit entrega para virar o `meta/` de outro projeto. Cada projeto novo nasce com a cadência errada e depois recebe um pacote mandando corrigi-la.»*

**Eles acharam três; a varredura completa achou onze.** Eles usaram `grep` nos oito templates de conteúdo do nicho `dev`; a varredura daqui abriu **os 20 arquivos do pacote nos 18 nichos** — 96 ocorrências, das quais **11 são cadência revogada** e 85 ficam.

**E o instrumento daqui também errou por baixo, pela terceira vez nesta negociação.** A expressão da primeira varredura (`/sess[aã]/i`) **não casa «sessões»**, cujo plural tem `õ` — o `STATUS__template-update.md` que eles apontaram não apareceu na primeira lista e só entrou depois de ampliar para `/sess[aãoõáà]/i`. **A ausência que o instrumento reportou era do instrumento, não do arquivo.** É a D-126 valendo contra o próprio autor de novo, e a razão de o remédio desta WO ser um check e não onze substituições.

**O que separa 11 de 96 é a refinaria de quatro casos** (D-127, D-129): *manda* sai (*«lê no início de cada sessão»*); *relata* fica (*«a armadilha que já custou uma sessão»*); *estrutura* sai (*«# Logs de sessao»* no `.flatdropignore`); *domínio* fica (a sessão HTTP do `SPEC`, e o nicho de RPG inteiro). **E um quinto caso apareceu aqui: o contraste deliberado** — o CEREBRO diz *«Não é cerimônia de início de SESSÃO: é de TURNO»*, e a frase existe para **opor** os dois termos. Trocar destruiria o argumento.

**O remédio é o check, não a substituição.** Onze correções fecham o buraco de hoje; o C49 abrindo `buildUpdatePack()` nos 18 nichos fecha a camada. Três varreduras seguidas (wo0094 nos gerados, wo0095 nos modelos de nicho, esta no pacote) mostram que o problema nunca foi a lista de strings: era o **conjunto de superfícies que o instrumento conhecia**.

**Nota sobre o merge do Mapsmith, que fecha aqui.** Eles encerraram em **20/20 comparados e 7/7 decisões**, com onze WOs, cinco das quais **não precisaram tocar o arquivo comparado** — e disseram isso em vez de contar como feito. Recusaram uma novidade nossa com motivo escrito (o `IDEAS` por autor: 91 ideias, reordenar seria reescrita destrutiva de 1.053 linhas, e a informação já existe em prosa mais rica). E deixaram registrada a lição de método que vale para o kit: **comparação estrutural não desce ao nível do item** — a regra «ler antes de sobrescrever» escapou do merge deles por ser item de lista dentro de uma seção que já existia dos dois lados, e foi preciso um alerta externo para achá-la num arquivo que eles tinham aberto, lido e dado por mergeado. É a irmã invertida do R4.

`KIT_VERSION 1.115.0`. **Custo de teto ZERO** — nada toca `buildInstr`: C28 permanece `padrao 6605/6900 · +Code 514/550 · +ASU 372/400 · compart 372/450 · combo 7491/7600`, folga do `narrative` em **295**. `index.html` de **813.428 → 813.436** bytes. Harness **18/18, 93/93, 0 erros** (nenhum check novo — o C49 cresceu pela terceira vez).

---

## D-131 — Fecha a FK-M: «existência não é aptidão» ganha a metade operacional — o relatório declara qual das duas perguntas o instrumento NÃO responde (wo0097)

**Base.** Auditoria do Sand-Land-Map antes de gerar o pacote dele (2026-08-13). Item **FK-M** do `IDEAS.md` deles, aberto em 2026-08-10 e sem linha de desfecho.

**O kit pegou o princípio e deixou a metade operacional.** A D-122 instalou *«Existência não é aptidão (…) ao escrever uma sonda, pergunte o que ela NÃO abre»*. A FK-M pede outra coisa: que a resposta vire **propriedade declarada do relatório**, ao lado de «o que não foi olhado». **A diferença é a de sempre** — pergunta ao autor depende de o autor lembrar; propriedade do relatório o leitor cobra. É a mesma forma do item (7) do Mapsmith (virtude sem gatilho), aplicada a uma regra que já tínhamos.

**E é o leitor que paga.** Sem a declaração, *«45/45 existem, extensões `{'.webp': 45}`, sprite_source existe: sim»* é um verde de **«está lá?»** que a leitura seguinte consome como verde de **«presta?»** — e os 45 ícones estavam destruídos por dentro. **Os dois projetos tinham o mesmo ponto cego**, cada um no seu instrumento.

**Entra também o argumento de custo que a FK-M carrega e o kit não tinha:** *ler 30 bytes de cabeçalho respondeu «presta?» por 45 arquivos de uma vez, sem dependência nenhuma.* Regra sem custo declarado perde para o «depois eu vejo» — e esta custa quase nada.

**Duas superfícies, porque o defeito aparece nas duas pontas:** a **propriedade 2** do relatório de sonda (quem mede declara a lacuna) e o **passo de verificação** do modelo de WO (quem escreve a conferência declara qual pergunta o passo não responde, com a distinção invólucro × conteúdo junto — sem ela, «qual pergunta?» vira etiqueta em vez de critério).

**Nota de simetria com a FK-A.** Aquela pediu que o kit distinguisse *«não verifiquei»* de *«não dá para ler daqui»*, e virou a D de canal ilegível. Esta pede a distinção irmã, um nível acima: *«conferi»* de *«conferi o invólucro»*. **O mesmo projeto identificou as duas**, com dez meses de prática entre elas.

**Check C49 estendido**, com **quatro provas negativas**: sem a segunda declaração · sem o argumento de custo · modelo de WO sem a pergunta · modelo de WO sem a distinção invólucro × conteúdo. A quarta expôs uma asserção frouxa minha (`/propriedades\s*$|do INVOLUCRO/m`, que passava por outro motivo) e foi apertada antes de entrar.

`KIT_VERSION 1.116.0`. **Custo de teto ZERO** — nada toca `buildInstr`: C28 permanece `padrao 6605/6900 · +Code 514/550 · +ASU 372/400 · compart 372/450 · combo 7491/7600`, folga do `narrative` em **295**. `index.html` de **813.436 → 814.394** bytes. Harness **18/18, 93/93, 0 erros** (nenhum check novo — o C49 cresceu pela quarta vez).

---

## D-132 — Varredura muda não é varredura limpa: o pacote confere se as superfícies chegaram antes de mandar varrê-las (wo0098)

**Base.** Auditoria do `.claude/` do Sand-Land-Map, possível só em 2026-08-14 — a pasta esteve **ausente do mount durante toda a negociação** e ninguém percebeu.

**O defeito não é do projeto: é do kit e de quem auditou.** O `.gitignore` deles tinha uma contradição interna (`# NAO ignore .claude/…` na linha 2, `.claude/` na linha 21), o FlatDrop obedeceu à regra e pulou a pasta, e a auditoria **varreu o que chegou e chamou de completa**.

**A ausência valia mais que tudo o que foi varrido.** Repostos hoje, os três arquivos estão pré-D-108/D-115: a skill `wrap` manda *«Entregue o commit em TRÊS blocos separados»*, o `apply-wo` manda *«Só então proponha o commit em 3 blocos separados»* — a revogação **v1.104.0** literal, duas vezes — e o `settings.json` não tem `Write`, `additionalDirectories` nem `defaultMode`. **São exatamente as superfícies que o pacote manda varrer primeiro**, e o merge teria rodado a instrução sobre um mount sem elas, achado nada, e concluído «limpo».

**O princípio geral: instrução que executa e não faz nada é pior que instrução nenhuma.** Instrução ausente deixa a lacuna visível; instrução que roda no vazio produz **silêncio, e silêncio é lido como limpeza**. Por isso o remédio é um **pré-voo**, e por isso a posição dele importa — o C50 afirma por índice que ele vem **antes** da ordem de varrer, porque um pré-voo tardio chega quando o leitor já varreu no vazio.

**Segunda metade, do lado do projeto:** o que o `.gitignore` esconde **não tem backup nem histórico**. A higiene ganha as duas conferências baratas — *o comentário do arquivo bate com as regras dele?* e *o que está ignorado está versionado em algum lugar?* — mais a fórmula que fecha o buraco: **ausência de resultado não é resultado**.

**Nota de honestidade, porque é o padrão que se repete.** Esta é a **quarta vez** nesta negociação em que uma ausência relatada por mim era do instrumento e não do arquivo: o `grep … || echo "ausente"` que inventou um arquivo faltando (D-126); a expressão `/sess[aã]/i` que não casava «sessões» (D-130); a auditoria do Mapsmith que não abriu o pacote (D-130); e agora uma auditoria «completa» sobre um mount sem a pasta mais perigosa. **A regra da D-126 continua certa e continua sendo violada por quem a escreveu** — daí o remédio ser check e gatilho, não promessa. E foi o autor quem apontou, de novo.

**Check C50 novo**, com **cinco provas negativas**: sem o pré-voo · pré-voo sem dizer o que a ausência significa · higiene sem a regra do ignore · sem «ausência de resultado não é resultado» · sem o gatilho da varredura muda. A asserção da **ordem** (pré-voo antes da varredura) é a que carrega mais peso e não tem prova negativa própria — ela falharia junto com a primeira.

`KIT_VERSION 1.117.0`. **Custo de teto ZERO** — nada toca `buildInstr`: C28 permanece `padrao 6605/6900 · +Code 514/550 · +ASU 372/400 · compart 372/450 · combo 7491/7600`, folga do `narrative` em **295**. `index.html` de **814.394 → 816.174** bytes. Harness **18/18, 93/93 → 94/94, 0 erros**.

---

## D-133 — O pacote descreve bem O QUE mudar e mal COMO conduzir a mudança: número como piso, regras do merge na frente, e o menu vira botão (wo0099)

**Base.** O merge do Sand-Land-Map, fechado em 2026-08-18 (`af7fa1b`, 20/20, DEC-047). Três itens novos deles — **FK-N**, **FK-O**, **FK-P** — mais um pedido direto do autor durante a aplicação. **Os quatro são sobre o processo de merge, não sobre o conteúdo**, e é por isso que formam uma leva só.

**(a) FK-N — o número declarado é medido por SEÇÃO e a revogação mora no ITEM.** O pacote declarou 11 pontos para o `CEREBRO.md` deles; a varredura achou **22**. *«Quem escreve o manifesto olha as seções que mudou; a palavra revogada se espalha por títulos, células de tabela e itens de lista que a seção não enumera.»* **E o desvio cresce com a distância entre versões** — eles estavam 24 versões atrás —, então **o projeto que mais precisa do merge recebe o número mais otimista**. O manifesto passa a entregar o **comando de varredura** com alvo declarado (zero, menos o que se justifique item a item), mais o aviso de que `grep -c` conta linhas e não ocorrências.

**Prova de que a proposta era necessária, colhida do próprio merge deles:** fecharam **20/20 ENCERRADO** e ainda restam ocorrências da cadência revogada em `CONTEXT.md`, `HISTORY.md`, `GLOSSARY.md`, `STATUS.md`, `README.md` e no `_TEMPLATE.md` de WO — **arquivos que a lista de 20 não enumerava com o termo**. A DEC-046 deles já registrava um caso desses; a varredura por comando teria pego os outros seis de uma vez.

**(b) FK-O — a regra que impede o pedido impossível chega tarde demais.** A cláusula «a frase só pode conter resultado que o usuário saiba produzir» estava na **fatia 3** do merge deles, e o defeito que ela impede aconteceu na **fatia 1**: *«o grep deu N (…) não faço ideia de como descobrir para te passar»*. E se repetiu dois turnos depois. **Duas vezes, no mesmo merge, com a regra dentro do pacote que estava sendo aplicado.** O manifesto ganha uma seção **«Aplique PRIMEIRO»** com **quatro** itens — o item «Próximo» do fecho, a medição delegada, a varredura pelo fato, e os três campos por passo de verificação — posicionada **antes da tabela de arquivos**, porque um aviso de ordem que chega depois da tabela chega depois de a ordem ter sido escolhida. **A contrapartida que eles mesmos nomearam entrou junto:** *ordenação errada é pior que nenhuma*, então são quatro itens e o resto do pacote fica livre.

**(c) FK-P — o checklist precisa simular o texto final de TODAS as edições da própria WO.** A wo0041 deles pedia `grep -c = 1` para três frases que a **Edição 11 da mesma WO** citava de novo; o grep deu 2 e custou um ciclo vermelho falso. Generaliza a FK-N uma camada acima: *lá a granularidade da varredura escondeu o que muda por item; aqui a checagem não foi feita contra o resultado final da própria WO que a escreveu.*

**(d) O pedido do autor, e é o de maior alcance: o menu vira botão.** O kit dizia «MENU NUMERADO, nunca com pergunta em prosa». **Menu numerado escrito no corpo da mensagem ainda obriga o dono a digitar a escolha** — e por isso continua sendo prosa. As duas skills passam a oferecer as saídas pela ferramenta de menu (`AskUserQuestion`), com a recomendada marcada e **fallback declarado** quando ela não existir. É a família da FK-L vista de outro ângulo: *entrega bloco para outro executar quem não pode executá-lo* → **pede digitação quem tinha como pedir um clique**.

**O C43 e o C37 reprovaram sozinhos e apontaram a metade que eu não tinha visto:** assim que o texto do menu mudou no gerador, eles acusaram que os `.claude/skills/*` do **próprio KCM** ficariam atrás. A Edição 5b existe por causa disso. **É a D-121 funcionando sem ninguém lembrar dela** — a primeira vez, nesta série, em que o instrumento cobrou a auto-aplicação antes de o autor pensar nela.

**Check C51 novo**, com **onze provas negativas**: sem o piso · sem a causa seção×item · sem o comando de varredura · sem o alvo zero · sem o aviso do `grep -c` · sem «Aplique PRIMEIRO» · prioridade sem limite · checklist sem simulação · sem a forma de declarar termo repetido · gerado voltando ao menu numerado (C37) · instalado do KCM ficando atrás (C43).

`KIT_VERSION 1.118.0`. **Custo de teto ZERO** — manifesto, modelo de WO e skills vivem fora de `buildInstr`: C28 permanece `padrao 6605/6900 · +Code 514/550 · +ASU 372/400 · compart 372/450 · combo 7491/7600`, folga do `narrative` em **295**. `index.html` de **816.174 → 820.575** bytes. Harness **18/18, 94/94 → 95/95, 0 erros**.

---

## D-134 — Duas coberturas declaradas separadas; o esqueleto do relatório de sonda entra como FORMA; e o verde ganha o gatilho que o campo da FK-M não tinha (wo0100)

**Base.** `260818-sand-land-para-kcm-02-fecho-do-merge.md` — a carta 02 do Sand-Land-Map. Mais o estudo dos três scripts (`probe-data.mjs`, `scan-games.mjs`, `probe_pacote.py`) que o autor subiu.

**(a) FK-Q — o manifesto declara DUAS coberturas.** Eles responderam a pergunta de método com precisão: *«contava arquivos comparados contra o pacote — e o pacote tem 20 arquivos, então o número era verdadeiro. A conclusão é que estava errada.»* E diagnosticaram por que a seção «Aplique PRIMEIRO» da wo0099 não bastaria: *«a tabela continua sendo a que define o escopo mental de quem aplica, e ela lista os arquivos do pacote. Foi assim que os seis passaram: o comando de varredura estava certo e foi lido dentro da moldura errada.»* O manifesto passa a pedir **«arquivos do pacote comparados: N/N»** e **«ocorrências varridas no repo: N, corrigidas: N, justificadas: N»**, com a válvula que torna a regra aplicável — **a segunda pode ficar declarada como pendente sem invalidar o merge**. A frase deles que fecha o assunto entrou no texto: **«encerramento é a afirmação que ninguém reconfere»**.

**(b) O arquivo de exclusão nunca é varrido, e é auto-referente.** A varredura completa deles — **54 ocorrências, 9 corrigidas, 45 justificadas em quatro categorias** — achou um sétimo arquivo que a nossa tabela não listava: o `.flatdropignore`. A observação é melhor que o achado: *«a regra nova pega o que os arquivos escondem e não pega o arquivo que esconde»*. O nosso `.flatdropignore` gerado está limpo; **o que faltava era a regra**.

**(c) O campo da FK-M não tinha hora.** Eles pegaram a metade que a D-131 deixou: *«o defeito não foi de declaração: foi que ninguém perguntou qual das duas o verde respondia. Talvez a regra precise de gatilho, não só de campo.»* **É o item (7) do Mapsmith aplicado a uma regra que nós mesmos acabáramos de escrever** — a D-131 pôs o campo nas duas superfícies onde alguém **escreve** e não pôs o evento. O gatilho novo dispara **no momento em que o verde aparece**, e diz onde a declaração vai: **na mesma linha do verde, não no rodapé** — no rodapé ela chega depois da leitura.

**(d) A skill de sonda: a posição deles é «ainda não», e está certa.** *«Uma skill que só roda o script é wrapper puro, e reprova na regra do próprio kit ("N+1 só compensa com N consumidores"). O que a justifica é impor o contrato do relatório (…) a pergunta honesta é se a seção já não faz isso sozinha. Nós ainda não sabemos.»* **Esta WO não escreve skill nem molde-arquivo:** escreve **o contrato**, que é a parte que eles apontam como portadora do valor, e o põe onde a seção já existe. O ceticismo que pediram fica registrado aqui: **se a próxima sonda escrita sob este esqueleto ainda precisar de skill, a skill se justifica; se não, o molde já era.**

**O contrato veio dos scripts, não da descrição.** Do `probe-data.mjs`: cabeçalho com `sha256` e `mtime` dos insumos, a data marcada como *«única linha não-determinística deste relatório»*, `## ALARMES (N)` com a negação embutida quando N=0, seção sem insumo saindo **NÃO CONFERIDA** em vez de omitida, `MAX_LIST` imprimindo o total, e um `## O QUE NÃO FOI OLHADO` com **duas** listas — a desta execução e a do que a sonda **nunca** olha.

**Três detalhes que só aparecem depois de usar, e que nenhuma descrição tinha:** **(1)** marcar a data como a única linha não-determinística é o que torna dois relatórios **diffáveis** — sem isso, comparar antes/depois vira leitura à mão; **(2)** a lista **fixa** do «nunca olha» vale mais que a dinâmica, porque é a que ninguém lembraria de escrever no dia; **(3)** o zero de alarmes precisa negar a leitura fácil **na própria linha**, e não no rodapé.

**Check C52 novo**, com **nove provas negativas** — e a quinta consertou o próprio check: a asserção da marca da data passava pelo parágrafo de prosa logo abaixo do bloco, e ficaria verde com o esqueleto sem a marca. Passou a recortar o bloco de código. **Terceiro caso registrado de prova negativa consertando o instrumento** (os anteriores: C45/D-123 e C48/D-127).

`KIT_VERSION 1.119.0`. **Custo de teto ZERO** — manifesto, CEREBRO e gatilhos vivem fora de `buildInstr`: C28 permanece `padrao 6605/6900 · +Code 514/550 · +ASU 372/400 · compart 372/450 · combo 7491/7600`, folga do `narrative` em **295**. `index.html` de **820.575 → 823.845** bytes. Harness **18/18, 95/95 → 96/96, 0 erros**.

---

## D-135 — A conferência sai de quem tem o viés (wo0102)
Aceitas as opções B1, B2 e E da análise `260820-ANALISE-a-afirmacao-verificavel.md`. O modelo de WO ganha o campo obrigatório «Âncoras lidas em», com **recusa por quem aplica** — mesmo desenho do «PARE e reporte», que tem zero falhas medidas neste projeto; o campo pede o TRECHO literal, não uma marca de conferido, porque campo obrigatório sem dado fresco vira ritual (D-102). O P8 passa a tipar a afirmação em três espécies (ferramenta · símbolo · estado do mount) e a dizer que **declarar «não li» não autoriza entregar em cima**. «Arquivar/Manter» vira exaustivo, com «Arquivar» só para o lido inteiro no turno e prazo para «Manter: não li». O item Estado passa a **começar pelo manifesto** — a exceção estava escrita depois da instrução e chegava tarde (família da FK-O) — e registra o fato medido de que o mount zera a data por arquivo, o que torna «mudou desde que li?» uma conferência de conteúdo, nunca de data. Entram ainda: comando entregue INTEIRO e com o executor nomeado (o kit não tinha regra nenhuma sobre isso, e a proibição existente só cobria comando destrutivo); enunciação do próximo comando no caminho VERDE, cru e sozinho na última linha; e o limite medido do `AskUserQuestion` — serve para ESCOLHER, não para DISPARAR, porque não contorna `disable-model-invocation`. **Recusada** a gradação de esperar um segundo consumidor antes de promover a regra tipada: correção de defeito não é funcionalidade e não espera consumidor. **Custo de teto: zero** (C28 idêntico). Cobrado pelo C53, e pelas quatro cláusulas novas do C43, que conferem gerado e instalado lado a lado.

---

## FIX-036 — O carimbo de versão mentia (wo0103)
A wo0102 subiu a versão no `STATUS.md` e no `CHANGELOG.md` e não tocou `const KIT_VERSION`, que ficou em `1.119.0`. Descoberto ao gerar o pacote de update v1.120.0 para o satelite-web: o pacote saiu carimbado com a versão anterior. O `G24` não pegava — ele confere forma, presença e uso da constante, nunca a compara com nada fora do bundle. **Corrigido e amarrado:** o **C54** confere os três lugares (constante · topo do CHANGELOG · cabeçalho do STATUS), com prova negativa rodada. Vale registrar a ironia útil: a leva que institucionalizou «a conferência sai de quem tem o viés» embarcou um número que ninguém conferia — e o defeito só apareceu porque um consumidor (satelite-web) tinha acabado de relatar a **ausência** de carimbo de versão como falta do kit. Carimbo errado é pior que ausente: ele responde, e responde mentira.

---

## D-136 — A lista não perde item e o relatório não mente (wo0105)
Sete correções, cinco vindas de fora. **(1)** «Arquivar/Manter» ganha saída: a lista se monta a partir de uma LISTAGEM do mount, nunca da memória do que chegou, e ganha o terceiro estado «Já arquivado» — sem ele a lista ou cresce para sempre ou perde item em silêncio, que foi o que o dono mediu cinco turnos depois da wo0102, com quem escreveu a regra. **(2)** O P8 ganha a quarta espécie: **a evidência com a DATA errada**, que se disfarça de leitura porque a medição é real — o mount responde o AGORA, e usá-lo para refutar uma afirmação sobre o ENTÃO é memória vestida de medição; sinal de alarme é o dono afirmar como testemunha e o artefato «não mostrar», porque o mais provável é que ele tenha consertado o que relatou. **(3)** «O relatório lidera, sempre» vira **«compare os dois carimbos, o mais recente vence»** — devolução da carta 04 do FlatDrop, com o contraexemplo da rotina deles (o dono commita entre relatórios) e a tabela de cinco diagnósticos. **(4)** O `1b` ordena por **commit**, não por data, e passa a conferir também qualquer relatório que tenha declarado pendência — o de data mais nova pode ser um relatório antigo reaberto. **(5)** O campo do push se escreve com resultado real, o relatório se **reabre** se ficar pendente, e o fecho confere que nenhum `.txt` ficou dentro do repo — medido em campo: um relatório na raiz do repositório virou o `??` que ninguém identificou, e o executor que tentou identificá-lo respondeu errado por raciocínio em vez de leitura. **(6)** Arquivo sob `.claude/` o chat entrega INTEIRO: configuração do executor não é aplicável pelo executor, e o classificador barra com razão. **(7)** Havendo WO no turno, o bloco de commit é de quem aplica e cobre tudo. **Custo de teto: zero** (C28 idêntico). Cobrado pelo **C55** e por três cláusulas novas do C43. *Registro de método:* a i-N56 disparou três vezes nesta leva, e desta vez as asserções foram remiradas ao **efeito** em vez de o texto ser contorcido — o oposto do que a wo0102 fez.

---

## D-137 — Os dois carimbos respondem sozinhos (wo0106)
**Carimbo de modos:** o manifesto do pacote passa a publicar, por modo, o **marcador** — o cabeçalho que só existe no arquivo gerado quando aquele modo está ligado, derivado por diferença e não escolhido (Code: «Ao final da conversa, o assistente REGISTRA o que falta»; ASU: «Saída de código via ASU (patch)»; compartilhado: «Projeto em grupo (HUB compartilhado)»; skills-do-nicho: **não há**, e o manifesto diz que não há). Com isso «sobra ou modo esquecido?» vira decidível pelo próprio projeto, e a frase falsa *«o kit nao tem como saber qual dos dois casos e»* sai — o kit sabe, pelo gate que gera a seção. A proibição de remover sozinho sobrevive, restrita à única hipótese que o arquivo não responde: **o dono esqueceu de LIGAR um modo**. O `_UPDATE-PROMPT` foi alinhado no mesmo commit, senão dois arquivos do mesmo pacote diriam o contrário um do outro. Devolução do satelite-web, registrada pela wo0104. **Carimbo de versão:** passa de um carrier para **quatro** (CEREBRO, modelo de WO e as duas skills), declarado como **linha do KIT que não se funde**, com conferência pós-merge no manifesto — medido: o CEREBRO instalado do FlatDrop tem zero ocorrências do carimbo, porque ele era a última linha do arquivo mais mesclado do pacote. **Terceira coisa:** arquivo avulso novo se lê no turno em que chega; «Manter: não li» ganha degrau terminal, porque prazo vencido não rola — medido, um arquivo esperou dois dias e sumiu do mount com o conteúdo. **Quarta:** o C54 ganha o degrau que impede o próximo salto de versão no CHANGELOG. **Custo de teto: zero.** Cobrado pelo C56, com três provas negativas. **Errata de aplicação (relatório de 2026-08-28 08:14):** o cabeçalho da wo0106 e o título da Edição 6(a) diziam que a âncora `assert(/nao remova sozinho/.test(prompt), …)` vivia no **C38**. Ela é única, foi localizada e substituída exatamente como especificado, mas vive no **C40** («vocabulario turno x conversa + o prompt de update alcanca projeto desatualizado»). A âncora 6(b) essa sim está no C38. **Sem consequência funcional** — os dois checks passam —, mas fica registrado porque WO futura que copie o padrão citaria o check errado, e porque o executor acertou ao aplicar pela âncora e não pelo rótulo: *a âncora é o contrato, o nome do check é comentário.*

---

## D-138 — O canal para avisar um instalado é PARQUEADO, porque a janela entre levas é deliberada

**Data:** 2026-09-03 · **Base:** `meta/analises/260903-ANALISE-canal-para-avisar-o-instalado.md` · **Supersede:** nada; requalifica o item 1 da Fase 6 do ROADMAP.

**Decisão:** não construir, por ora, nem a lista «já corrigido» no manifesto (O3) nem o gatilho no receptor (O5). As duas ficam **desenhadas e não aplicadas** na análise.

**Por quê, e é um fato que nenhum documento tinha:** a distância entre levas de update **é escolha do dono** — ele acumula mudanças de propósito para não obrigar o mesmo projeto a quatro merges numa semana. Com isso, o problema muda de natureza: não há um agente desinformado a ser avisado; **o kit não estava cego, estava esperando**, e quem decide o tamanho da janela é a mesma pessoa que aplicaria as correções. O custo medido dos três casos (mapsmith 19/08; FlatDrop com um pedido pendurado numa v1.97.0 que nunca foi entregue, 23 versões depois; a devolução do `ahead/behind` paga duas vezes) continua real e não é apagado — é, em parte, o troco dessa economia.

**Por que não é abandono nem pendência:** o kit exige um terceiro estado desde o caso do i18n, que ficou aberto por inação durante 88 versões. Esta decisão é o terceiro estado: **parqueada com gatilho**. *Gatilho de volta: um projeto instalado pagar uma **WO** por defeito que o kit já corrigiu — trabalho executado, não item de feedback.* O gatilho anterior («a segunda vez que devolverem feedback sobre defeito fechado») foi cumprido e produziu a análise; mantê-lo reabriria a frente pelo mesmo custo que o dono decidiu pagar.

**Voto contrário registrado, para não voltar como dúvida:** o O5 é a única peça que alcançaria o caso de janela curta (o mapsmith redescobriu o defeito **um dia** depois da correção, sem pacote no meio). Ele foi recusado pelo custo em instrução nos 18 nichos, não por não funcionar. Se o gatilho disparar, é por ele que a frente reabre.

---

## D-139 — O nome do relatório passa a dizer do que ele trata (wo0110)

**Data:** 2026-09-03 (aplicada 2026-09-04) · **Base:** `meta/analises/260903-ANALISE-forma-do-fecho-e-nome-do-relatorio.md`, **Decidida** pelo dono: opção **F com G**. · **Supersede:** o padrão `AAMMDD-HHMM-code-<slug>.txt` instituído pela wo0074/D-119.

**Decisão:** o relatório do Code passa a se chamar `AAMMDD-HHMM-code-<slug>-<ato>-<alvo>.txt`. **`<ato>`** é de **vocabulário FECHADO** — `apply` · `wrap` · `probe` · `explore`, nada fora da lista; **`<alvo>`** é a WO (`wo0110`) ou, sem WO, duas ou três palavras com hífen. **Somar, não trocar:** o `<slug>` fica, porque a razão dele está escrita no próprio kit — *«a pasta-pai costuma ser compartilhada por vários repos»* — e o mapsmith, de quem o padrão foi adotado, o perdeu ao trocar o slug pelo ato. Sem lista fechada, o `<ato>` viraria texto livre e a praticidade acabaria em três meses; os dois casos fora de WO que o dono citou (sonda, exploração) são exatamente os que caíam no nome genérico e agora têm `probe`/`explore`.

**Alcance — oito edições, cinco superfícies do gerador + três instaladas do KCM.** No gerador (`src/index.template.html`): a linha do CLAUDE.md gerado que institui a gravação (agora com o glossário dos três campos e um exemplo), as duas skills (`apply-wo` fixa o ato em `apply`, `wrap` em `wrap`), e a lista de obrigações do `settings.json`. O glob `../AAMMDD-HHMM-code-*.txt` da `wrap` **não muda** — casa com os nomes novos e ordena por commit. Nas superfícies instaladas do próprio KCM: `CLAUDE.md`, `.claude/skills/apply-wo/SKILL.md`, `.claude/skills/wrap/SKILL.md` — porque *ninguém baixa o pacote de update do KCM para atualizar o KCM* (consequência aceita na análise; a `i-N60` já registrou que nenhum check olha para boa parte dessas superfícies).

**Amarrado pelo harness.** O `C30` já ancorava o padrão antigo (`/AAMMDD-HHMM-code-<slug>\.txt/` nas duas skills). Reescrito: passa a exigir o **ato certo em cada skill** (`-apply-<alvo>` em `applyWo`, `-wrap-<alvo>` em `wrap`) e a presença do **vocabulário fechado** no CLAUDE.md gerado — garantia mais forte que a anterior. Continua contando como **um** check; total permanece **100/100**.

**Custo de teto: zero** — as oito edições ficam em `claudeMd`, nas duas skills e no texto do `settings`, nenhuma em `buildInstr`. `index.html` 836.117 → 836.745 bytes. Harness **18/18 · 100/100 · 0 erros**. Par negativo medido no sandbox pela autora da WO (reverter a linha da `apply-wo` deixa o `C30` vermelho).

**Fora de escopo, registrado:** a forma do fecho de turno (opções B, A e a cláusula da frase copiável) é a **wo0111**, de propósito separada — é texto novo em superfície que nenhum check pode observar. E estender o `C43` ao `meta/workorders/_TEMPLATE.md` (`i-N60`): o gatilho dela — «a próxima WO que tocar o `validate.js`» — **disparou** nesta WO, mas a extensão fica fora para não misturar duas mudanças de instrumento no mesmo commit que reescreve o `C30`. A decisão de quando pagar a `i-N60` é do dono.

---

## D-140 — O bloco de fecho de turno para de derivar: condição observável, esqueleto literal e frase copiável (wo0111)

**Data:** 2026-09-03 (aplicada 2026-09-04) · **Base:** `meta/analises/260903-ANALISE-forma-do-fecho-e-nome-do-relatorio.md`, decidida pelo dono: **B + A**, mais a cláusula da frase copiável fornecida no turno seguinte. · **Supersede:** requalifica o `C19` (wo0058/wo0060/wo0064); completa a análise que a D-139 deixou pela metade.

**(B) A omissão de linha deixa de ser julgamento e passa a condição observável.** «Emitindo só as linhas que se aplicam» entregava a decisão ao próprio emissor — o desenho que a D-135 identificou como o que falha. Agora: **Próximo**, **Estado** e **Config recomendada** saem SEMPRE; **Arquivar / Manter** sai quando há qualquer avulso no mount, e a condição se verifica LISTANDO o mount, não lembrando; **Handoff** sai quando algum arquivo foi entregue NESTE turno. O teste é «a condição é falsa?», nunca «me pareceu que não se aplicava».

**(A) Entra um esqueleto literal.** Dezesseis linhas no CEREBRO gerado (e a versão «casa» no `meta/CEREBRO.md`, com as raias Chat/Code nomeadas em vez de `<raia>`), com a condição de cada rótulo colada à direita — mitigação do risco «o esqueleto vira teatro» que a análise levantou: o campo não aparece com «nada a arquivar» dentro porque a condição está na mesma linha do rótulo. A causa que ele ataca: o bloco era **reconstituído de memória** a cada turno, no fim do turno; medido nesta conversa, quatro turnos seguidos, quatro formas diferentes, com o formato fixo escrito no arquivo lido a cada mensagem. «Copie e preencha, não reconstitua.»

**(cláusula do dono) O «Peça no próximo turno» tem de ser COPIÁVEL COMO ESTÁ** — sem lacuna, reticências ou campo para o dono preencher com dado ou medição («medidas são ___», «(...)», «saída do X aqui»). A única lacuna aceitável é escolher entre opções já enumeradas no próprio turno («fase 3: A, B ou C?»); a frase pode vir com a recomendação já dentro, para só confirmar ou trocar. Caso concreto citado pelo dono: o mapsmith pediu «saída do verify aqui» quando a saída já estava no relatório que o Code havia gerado.

**A casa estava atrás do gerado.** O `meta/CEREBRO.md` do KCM tinha a versão curta (wo0058/wo0060/wo0064); o gerado já trazia o carimbo `Base:` no Estado, a lista exaustiva com o terceiro estado «Já arquivado» e a cláusula do «resultado que o usuário saiba produzir» — nada disso existia na casa. As Edições 5–9 fecham a defasagem no mesmo commit, porque ninguém baixa o pacote de update do KCM para atualizar o KCM.

**Amarrado pelo harness — e a análise errou aqui.** Ela previa que a forma do fecho era «texto novo em superfície que nenhum check pode observar». Mas o `C19` **ancorava a frase que sai** (`/só as linhas que se aplicam/` no CEREBRO gerado): sem reescrevê-lo o harness ficaria vermelho. Reescrito, passa a exigir a `CONDIÇÃO OBSERVÁVEL`, as duas condições coladas nos rótulos, a cláusula `COPIÁVEL COMO ESTÁ` e o `Esqueleto — copie e preencha` — 1 assert virou 4, garantia mais forte que a anterior. Continua **um** check; total **100/100**. O que o `C19` **não** garante: que alguém seguiu o bloco — o harness lê o que o kit emite, nunca a conversa.

**Custo de teto: zero** — tudo em `buildClaudeMd` (CEREBRO gerado, que não tem teto); `buildInstr` só carrega a linha de gatilho, não tocada. `index.html` 836.745 → 839.262 bytes. Harness **18/18 · 100/100 · 0 erros**. Par negativo medido pela autora da WO: removendo só a linha do esqueleto, o `C19` fica vermelho.

**Correção de tabela, no mesmo commit:** as Edições 10–11 tiram o duplo parêntese que o recorte de âncora da wo0110 deixou em `.claude/skills/apply-wo/SKILL.md` e `.../wrap/SKILL.md` (`) (pasta-pai do repo)` → `; pasta-pai do repo)`) — erro de quem escreveu a wo0110, previsto no relatório dela como «higiene de uma linha para depois».

**Registrado, fora de escopo:** estender o `C43` ao `meta/workorders/_TEMPLATE.md` (`i-N60`) — o gatilho «a próxima WO que tocar o `validate.js`» **disparou pela segunda vez seguida** (wo0110 e wo0111 tocaram o `validate.js` em commits consecutivos). Um gatilho não-pago que dispara duas vezes está a caminho de virar pendência perpétua; a decisão de quando pagar é do dono.

## D-141 — A exploração ganha gatilho: o kit passa a gerar a skill `sondar`, e o esqueleto de sonda recebe a errata do nome (wo0112)

**Data:** 2026-09-04 · **Base:** `meta/analises/260904-ANALISE-a-exploracao-sem-gatilho.md`, decidida pelo dono: **A, com D depois**. · **Supersede:** nada — cria a terceira skill do kit do Code (`apply-wo`, `wrap`, agora `sondar`); corrige o comentário do esqueleto de sonda em `buildClaudeMd`.

**O CEREBRO ensinava o par sonda/exploração por inteiro, e o kit entregava só duas skills.** A exploração — funil, terceiro estado, as três propriedades do relatório, a regra de nenhuma das duas dar veredito, o esqueleto do relatório — existia como conhecimento e não como comando. O `mapsmith` tinha fabricado a terceira sozinho; a mesma classe de defeito que a wo0111 tratou no fecho (regra que vive só como prosa é reconstituída de memória), só que aqui a consequência é pior: o fecho **derivava**, a exploração simplesmente **não acontecia**.

**A skill `sondar` entra genérica para os 18 nichos**, adotada do `mapsmith` e reescrita em torno do que **todo** projeto do kit tem — o que existe no disco, o que os `meta/` declaram, o instalado contra o gerado, os cruzamentos que a validação não faz —, com `disable-model-invocation: true` como as outras duas. Grava o relatório com o ato `explore`, do vocabulário fechado da wo0110, sem inventar convenção nova. Ganha a seção que o CEREBRO não tinha: **«o que eu olhei e não achei nada»**, obrigatória — o oposto de «achado», e igualmente necessário, porque passada exploratória que sempre acha algo é passada que inventa.

**A errata do nome (achada durante a leitura do `mapsmith`, virou parte da mesma WO por decisão do dono):** o esqueleto de sonda dizia `# SONDA — <assunto> <- o nome diz o QUE, não o quando`, ensinando só a metade do que vale para sonda de assunto único. Sonda **reexecutável**, que existe para comparar antes/depois, é série — carimbo de tempo primeiro (`AAMMDD-HHMM-EXPLORACAO` ao lado de `AAMMDD-HHMM-CONFERENCIA`), porque o que importa é a pasta se ordenar sozinha no tempo e o par ficar visível lado a lado; o assunto vai no título, dentro do arquivo. As duas regras já existiam soltas no kit (o `mapsmith` usa carimbo primeiro há mais de um mês); faltava dizer quando cada uma vale.

**Seis pontos de registro, medidos antes de escrever a WO:** uma skill nova precisa entrar em `buildCodeKitFiles`, no `return`, na tabela de arquivos do CEREBRO, no zip do kit do Code, no zip completo e no **pacote de update** — esquecer o último faz a skill nunca chegar a quem já tem o kit instalado. As nove edições da WO cobrem os seis pontos; a Edição 5b (pacote de update) é a que a própria WO marcou como «a que ninguém lembra».

**Custo de teto: zero, medido, não suposto.** A análise original supunha que o gatilho custaria teto; a WO mediu e mostrou que a skill é arquivo do kit do Code, a errata vive no CEREBRO gerado, e a tabela de gatilhos também é do CEREBRO — consumida em `buildClaudeMd`, não em `buildInstr`. Os cinco números do `C28` ficaram **idênticos** antes e depois (padrão 6605/6900 · +Code 514/550 · +ASU 372/400 · compart 372/450 · combo 7491/7600).

**Check novo, não reescrita:** `C101` confere que o kit gera a skill `sondar` com as cláusulas que a separam da verificação (não conclui, não parte da lista existente, declara o que olhou e estava limpo, grava com o ato `explore`, não abre ordem de trabalho) e que o CEREBRO cita `/sondar` e a errata do nome; o `C43` ganha um assert pontual para a skill instalada na casa. Total **101/101**. Par negativo medido: trocar a cláusula «não parta da lista de checagens que já existe» pelo oposto derruba o `C101` para vermelho.

**Registrado, fora de escopo (a `i-N60`, terceira vez):** generalizar o `C43` para comparar toda superfície instalada com a gerada — decisão do dono, adiada. `index.html` 839.262 → 844.912 bytes.

---

## D-142 — O resumo do fecho para de ensinar a forma errada, e o funil cobre os quatro estados (wo0113)

**Data:** 2026-09-05 · **Base:** exploração `260904-2340-code-kcm-explore-primeira-passada.txt` (candidatos 1 e 2), decidida pelo dono; a `i-N60` e a IDEA-137 ficam para depois. · **Supersede:** requalifica o `C19` (wo0058/wo0060/wo0064/wo0111) e o `C101` (wo0112) com um assert cada; não cria check.

**A wo0111 consertou o lado errado primeiro.** Ela trocou «emitindo só as linhas que se aplicam» por condição observável no CEREBRO, mas o **resumo do fecho nas Instruções** — lido a cada mensagem, não no ritual — ficou intacto dizendo `(só o que se aplica)` e listando os cinco campos separados por «·». Duas coisas erradas: «só o que se aplica» é a mesma cláusula de julgamento com outras palavras, na superfície lida com mais frequência; e o resumo, por listar os campos e parecer completo, **ensina** um fecho em linha corrida e desincentiva a ida ao CEREBRO. Agora o resumo não lista os campos e manda **copiar o esqueleto do CEREBRO**, não reconstituir de memória. Não é hipótese nova: está no `meta/IDEAS.md` do `mapsmith`, seção «Feedback para o Kit», de 2026-08-28, com custo medido de três turnos deformados, e o dono relata a mesma deformação no visualizador. Três projetos, mesma deformação.

**O funil negava commit a dois estados e calava sobre os outros dois.** A frase listava quatro (`exploração → sonda → instrumento → análise → WO`) e dizia que exploração e sonda «não têm commit, não mudam o repositório», com a negativa encostada na palavra «análise». A análise vai para `meta/analises/`, que **é** versionado — e nos últimos quatro ciclos entrou no `git add` duas vezes (wo0110, wo0112) e ficou de fora uma (wo0109). Agora o funil diz que **análise e ordem de trabalho mudam o repositório e vão com commit**, e que a análise entra no `git add` da WO que nasce dela. O `mapsmith` relatou este erro em 2026-08-30, com o mesmo desenrolar.

**Os asserts olham a linha isolada, não o arquivo.** O `C19` ganha cinco asserts sobre a **linha do resumo** nas Instruções (`buildInstr`): nenhuma variante de «se aplica/se aplicam», a frase «copie o esqueleto do CEREBRO» presente, e a lista de campos separados por «·» ausente. Um assert sobre o texto inteiro das Instruções daria verde com a frase errada morando em outra seção. O `C101` ganha um assert sobre a cobertura de commit no funil (`buildClaudeMd`). Continua **um** check cada; total **101/101**.

**Teto recalibrado — a Edição 1 é a única que custa.** Ela entra em `buildInstr`, que tem teto. A primeira redação estourou o combo do `narrative` (`C28`: 7616 > 7600); foi encurtada duas vezes até caber. Números finais: **padrão 6622/6900 · +Code 514/550 · +ASU 372/400 · compart 372/450 · combo 7508/7600** — a folga do combo cai de 109 para 92. Par negativo medido: reinserir `(só o que se aplica)` na linha do resumo deixa o `C19` vermelho, com a mensagem sobre condicionar por julgamento. `index.html` 844.912 → 845.091 bytes.

**Registrado, fora de escopo:** a `i-N60` (generalizar o `C43`) **disparou pela quarta vez** — esta WO tocou o `validate.js`; a IDEA-137 (previsão numérica de checklist); e o CEREBRO do próprio KCM não ter seção «Medição delegada» nem «Sonda e exploração» (`grep -ci` das frases-chave no `meta/CEREBRO.md` da casa devolve 0) — frente própria, decisão do dono.

---

## D-143 — A casa passa a carregar o que o kit ensina: medição delegada e o par sonda/exploração (wo0114)

**Data:** 2026-09-07 · **Base:** decisão do dono (opção **a**, transplante adaptado), a partir da medição da exploração de 2026-09-04 e da leitura do `mapsmith` (commit `79974f2`). WO de doc, toca **apenas** `meta/CEREBRO.md`. · **Fecha:** o «fora de escopo» que D-141 e D-142 registraram — o CEREBRO da casa sem as duas seções que o kit ensina para os 18 nichos.

**Medido, e o número era zero.** `grep -ci` no `meta/CEREBRO.md` da casa devolvia 0 para «sonda», «exploração», «quem tem o disco mede» e «candidatos a checagem». O CEREBRO **gerado** tem 24 seções de primeiro nível; o da casa tinha 15. O kit ensina as duas seções para os 18 nichos e a casa operava sem nenhuma — e o KCM é o único projeto que **nunca recebe pacote de update**, então ou entrava por WO ou não entrava. É também o projeto que mais depende de medição delegada: todo turno do chat depende de um relatório do Code ou de um sandbox reconstruído do mount.

**As duas seções vêm adaptadas do `mapsmith`, não escritas do zero.** Origem: as seções «Medição delegada» e «Sonda e exploração» do CEREBRO deles, mais DEC-0029 (exploração produz hipótese, script produz evidência), DEC-0042 (medição delegada não ganha artefato próprio) e DEC-0051 (todo número publicado carrega como foi obtido; medição incompleta sai declarada).

**A adaptação própria do KCM: quatro marcas de origem, não três.** Lá são `[medido]` · `[deduzido]` · `[relatado]`. Aqui o chat **consegue** medir, reconstruindo o repo em sandbox a partir do mount — e o mount chega achatado, então o sandbox **pode divergir do repositório real** (wo0111: previu 839.264 bytes, o Code obteve 839.262; 2 bytes de uma linha em branco que só existia no sandbox). Daí `[medido no repo]` e `[medido em sandbox]` serem marcas distintas: a segunda é forte para escrever a WO e fraca para virar veredito sobre o repo.

**Edição 2, achado de raspão na própria leitura:** o comando de build documentado no CEREBRO da casa dizia «casco + **17** módulos». São **18** — o `build.js` imprime «18 modulo(s)» a cada execução. Corrigida a ocorrência viva (comentário `bash` da seção de Validação); a menção a «17 módulos» dentro de «Mudanças nesta revisão (v1.34.0)» é **relato histórico** e não se toca.

**Custo de teto: zero.** O `meta/CEREBRO.md` é o CEREBRO da casa — não é gerado, não vai para nenhum nicho, não entra em `buildInstr`/`buildClaudeMd`. Os cinco números do `C28` não se movem. **Nenhum check lê este arquivo**: `node validate.js` seguiu **18/18 · 101/101 · 0 erros** só para confirmar que nada mais se mexeu; a rede da WO foi o `git diff`, lido com os olhos. `meta/CEREBRO.md` 40.691 → 46.960 bytes (a WO previa ≈46.990 num sandbox CRLF; o arquivo vivo do repo é LF — `git ls-files --eol` → `i/lf w/lf` —, e os ~30 bytes de diferença são os CR das ~30 linhas novas). 15 → 17 seções de primeiro nível.

**Sem desvio de conteúdo do texto literal da WO.** Duas imprecisões do checklist da WO, não da aplicação: `grep -c "medido em sandbox"` esperava 2 mas devolve 1 (as duas ocorrências estão na mesma linha do bullet — `grep -o` confirma 2); e o total de bytes ficou 30 abaixo do previsto pela razão CRLF×LF acima. Commit `e424a84`, empurrado (`512e400..e424a84  main -> main`).

---

## D-144 — O `/wrap` cita em vez de concluir sobre medição, e o modelo de WO ganha as armadilhas do `grep -c` e do fim de linha (wo0115)

**Data:** 2026-09-07 · **Base:** IDEA-126 do `mapsmith` (dois casos em três ciclos, medidos lá; opção **b** adotada, avaliada pelos próprios autores como a que ataca a causa) + dois desvios de previsão medidos nesta casa no relatório `260907-1524-code-kcm-apply-wo0114.txt`. · **Supersede:** requalifica o `C30` (wo0074) com três asserts; não cria check. Total **101/101**.

**O `1b` compara o que o git responde, e só isso.** Commit, push, arquivo não rastreado: verificáveis contra `git status`/`git log`. Byte, contagem de item e nome de chave, não — e o `mapsmith` registrou duas ocorrências em três ciclos em que o segundo relatório de um ciclo afirmou o oposto do primeiro (um arquivo dito ausente depois de listado com tamanho e data; uma chave dita «não identificada» onze minutos depois de identificada pelo `apply-wo`). O `/wrap` gerado passa a carregar a regra: **sobre medição você não conclui — cita e aponta.** Ou reroda a medição e diz que rerodou, ou escreve «medido no relatório X, não reconferido aqui». Contradizer sem remedir é o modo de falha caro — o log do dia guarda o relatório errado, e desempatar dois registros que se negam custa uma sessão e exige os dois em mãos.

**O KCM não tem ocorrência medida.** Reli um par (wo0114) e o `/wrap` fez o certo: recapitulou o `apply` citando o relatório das 15:24, sem reconcluir. Amostra de um. A evidência é do consumidor e acusa a skill que o kit **gera** — a mesma nos dois projetos. Corrigir o produto por evidência de um consumidor é o caminho normal; esperar a primeira ocorrência na casa seria esperar por um custo já pago em outro lugar.

**As duas armadilhas de contagem entram no modelo de WO, ao lado da regra do número derivado.** Medidas na wo0114, as duas de previsão da autora da WO: (1) `grep -c` conta **linhas**, não ocorrências — em `meta/`, onde um parágrafo é uma linha só, duas menções no mesmo bullet contam 1; para ocorrência, `grep -o ... | wc -l`, e diga qual dos dois previu. (2) Byte previsto carrega o fim de linha — sandbox que grava CRLF erra 1 byte por linha nova quando o arquivo do repo é LF; conferir com `git ls-files --eol` antes de prever tamanho, ou prever faixa em vez de número exato. Não são erros de raciocínio, são erros de instrumento, e o lugar deles é o modelo de WO.

**A casa recebe a mesma regra no mesmo commit.** `.claude/skills/wrap/SKILL.md` ganha o item «cita e aponta» com redação própria (bullets, quebras de linha), e `meta/workorders/_TEMPLATE.md` — entregue pelo chat, 12.093 bytes LF, medido e não suposto — recebe as cinco linhas da armadilha de contagem. O `C43` confere o instalado pela cláusula, não pelo diff, e por isso tolera a diferença de forma. Sem o arquivo do chat no mesmo commit, a casa ficaria atrás do gerado — a classe da `i-N60`.

**Custo de teto: zero.** As três frases moram na skill `wrap` e no modelo de WO — arquivos do kit do Code, fora de `buildInstr`/`buildClaudeMd`. Os cinco números do `C28` idênticos: **padrão 6622/6900 · +Code 514/550 · +ASU 372/400 · compart 372/450 · combo 7508/7600**. `index.html` 845.091 → 846.128 bytes. Par negativo medido: trocar «Sobre MEDIÇÃO você não conclui: cita e aponta» pelo oposto deixa o `C30` vermelho.

**Registrado, fora de escopo:** a `i-N60` (generalizar o `C43`) **disparou pela quinta vez** — esta WO tocou o `validate.js` e ainda substituiu um arquivo instalado que nenhum check cobre; a opção (a) da IDEA-126 (o `1b` listar os achados numéricos do relatório anterior e marcar cada um como confirmado ou não reconferido — mais cara, e os próprios autores avaliam a (b) como a que ataca a causa); a IDEA-137; reler os pares apply/wrap anteriores para medir a frequência na casa (relatórios arquivados, fora do mount). Commit `4e3c2b5`, empurrado (`692f76f..4e3c2b5  main -> main`).

---

## D-145 — O `C43` passa a cobrir as quatro superfícies instaladas da casa: a `i-N60` é paga (wo0116)

**Data:** 2026-09-07 · **Base:** a `i-N60`, aberta na wo0108 (o `meta/workorders/_TEMPLATE.md` instalado ficou 6.618 bytes atrás do gerado por seis WOs, sem nenhum check olhando), com gatilho «a próxima WO que tocar o `validate.js`» que **disparou cinco vezes sem pagamento** — wo0110, wo0111, wo0112, wo0113, wo0115 —, mais a exploração de 2026-09-04 (candidato 3), que mediu o custo e o encolheu. · **Requalifica** o `C43` (wo0087): de duas superfícies instaladas para quatro; não cria check, total **101/101**. · **Fecha:** a `i-N60`, que passa de «ABERTA, com gatilho» a «IMPLEMENTADA na wo0116».

**Gatilho que dispara cinco vezes sem pagamento é pendência perpétua com outro nome.** O `C43` é o único check que abre arquivo do próprio repositório — todos os outros testam o que o kit **emite**. Ele nasceu (wo0087) porque «as skills instaladas ficaram três versões atrás do gerado sem ninguém notar», e cobria duas superfícies (as skills `wrap` e `apply-wo`) mais o `settings.json`. O mesmo defeito reapareceu **no vizinho que ele não cobria**: o modelo de WO instalado. O gatilho para pagar isso foi reportado em cinco WOs seguidas que tocaram o `validate.js` e nunca aplicado. Fica o registro para a próxima ideia com gatilho: **se o gatilho disparar duas vezes seguidas, ou paga ou muda o gatilho.**

**O método NÃO muda — cláusula por regex, não diff.** O candidato 3 da exploração de 04/09 testou a hipótese óbvia (comparar instalado × gerado byte a byte) e a **refutou com medição**: 29 linhas «ausentes» no `CLAUDE.md` e 8 em cada skill, todas falso positivo, porque a casa reescreve as regras com forma própria e substitui os placeholders. Diff literal transformaria adaptação legítima em falha. O caminho foi **ampliar a lista de cláusulas portadoras**, não trocar o instrumento — e foi isso que reduziu o trabalho a uma tabela maior.

**Quatro superfícies, dez cláusulas novas, duas candidatas fora de propósito.** Os mapas `gerado`/`instalado` ganham `woTemplate` (`meta/workorders/_TEMPLATE.md`) e `claudeMd` (`CLAUDE.md`), lidos por `lerRepo`; nasce o mapa `CAMINHO` com os quatro caminhos. Entram seis cláusulas `woTemplate` (âncoras lidas, número derivado, `grep -o … | wc -l`, `git ls-files --eol`, medição prévia, próximo comando) e quatro `claudeMd` (vocabulário de ato, relatório em arquivo, relatório sem pedir, como desligar), cada uma conferida presente **nos dois lados** antes de entrar. **«Config modelo × esforço» e «additionalDirectories» ficaram DE FORA**: existem no gerado e não na casa, que adaptou o `CLAUDE.md` legitimamente — conferi-las seria o erro que a exploração apontou. O `C43` vai de 14 a **24 cláusulas**.

**A mensagem de erro deixa de supor que toda superfície é skill.** O ternário antigo (`alvo==="wrap"?"wrap":"apply-wo"`) devolvia **sempre** um caminho de `.claude/skills/`: com os alvos novos, um `_TEMPLATE.md` desatualizado seria reportado como se fosse `.claude/skills/apply-wo/SKILL.md` — instrumento que relata o fato certo com o lugar errado, a família do FIX-0009 do mapsmith. Passa a usar `CAMINHO[alvo]`. **Dois pares negativos medidos**, um por superfície nova: quebrar `**Ancoras lidas em:**` no `_TEMPLATE.md` e quebrar o vocabulário de ato no `CLAUDE.md` deixam o `C43` vermelho, cada mensagem nomeando o arquivo certo (`meta/workorders/_TEMPLATE.md` e `CLAUDE.md`).

**Custo de teto: não se aplica.** Nada entra em `buildInstr` nem no CEREBRO; os cinco números do `C28` não se movem. **A WO não toca `src/`**: `node build.js` → `index.html` **846.128 bytes**, idêntico antes e depois; `node validate.js index.html` → **18/18 · 101/101 · 0 erros**. `git diff` = `validate.js` + `meta/IDEAS.md` + a WO (nova), aditivo + as três substituições previstas (título do `C43`, comentário da `sondar`, mensagem de erro), sem remoção acidental. Commit `38f1792`, empurrado (`c3b58cd..38f1792  main -> main`).

**Registrado, fora de escopo:** o `meta/CEREBRO.md` da casa (não é superfície instalada — é doc próprio do KCM); o `settings.json` (conferência própria dentro do mesmo check); o carimbo de versão nas superfícies instaladas do KCM (assimetria de propósito, wo0106); as superfícies instaladas nos **outros** projetos (o vetor delas é o pacote de update, parqueado pela D-138); a IDEA-137.

---

## D-146 — A prosa VIVA da casa para de declarar contagem de nicho e caminho de documento que o disco desmente; entra o `C102` (wo0117)

**Data:** 2026-09-09 · **Base:** a exploração que o Code rodou no repositório inteiro (`260908-1009-code-kcm-explore-repo-inteiro.txt`, candidatos 2, 3 e 5) — a metade do terreno que o chat não alcança pelo mount. · **Cria** o `C102` (total **101 → 102**); não muda `src/`, `index.html` idêntico em **846.128 bytes**. · **Não fecha** nenhuma `i-N`: é achado de exploração, não gatilho pendente.

**Cinco pontos de prosa viva estavam atrás do disco, e o `BUILD.md` se contradizia dentro do próprio arquivo.** O `meta/CEREBRO.md` dizia «16 nichos de conteúdo + 1 construtor» (são 17 + 1), «harness dos 17 nichos», «jsdom) dos 17 nichos» e «17/17 nichos» na regra de ouro; o `BUILD.md` dizia `18/18 nichos` na linha 26 e `harness 17/17` na linha 34. A nota de revisão da wo0064 registra que `CLAUDE.md`, `BUILD.md` e `CONTEXT.md` foram corrigidos de 17 para 18 — **o corpo do CEREBRO não foi, e o `BUILD.md` só pela metade**. Ficou assim por 52 versões porque **nenhum check abria esses dois arquivos**: o `grep -nE "readFileSync|lerRepo" validate.js` não tem `meta/CEREBRO.md` nem `BUILD.md` entre os alvos.

**Dois caminhos de documento que o disco desmente.** O CEREBRO citava `` `meta/NICHOS-CANDIDATOS.md` ``, e o arquivo mora na **raiz**; e listava o `DEPLOY-GUIDE.md` entre os arquivos «na raiz», sendo ele entregue **fora do repositório** (o `README.md` e o `CHANGELOG` concordam; o disco não o tem). A correção acompanha a maioria e explicita o «fora do repositório».

**O `17` nem sempre está errado — e isso desenhou o check.** São 18 módulos: 17 nichos de conteúdo + 1 construtor. A frase «17 nichos de conteúdo + 1 construtor» é a ÚNICA forma em que `17` aparece corretamente. Um check que proibisse `17 nichos` daria falso positivo nela. Por isso o `C102` deriva `N` de `build-manifest.json.modules.length` e testa **formas** (`N-1/N-1`, `harness d[oe]s N-1 nichos`, `jsdom) d[oe]s N-1 nichos`), não o número solto; e confere que todo `` `meta/X.md` `` citado na tabela de documentos do CEREBRO existe nesse caminho. Se um nicho entrar, o número acompanha sozinho.

**Dois pares negativos medidos** (sandbox reversível, restaurado depois): devolver `**harness 17/17**` ao `BUILD.md` → **VERMELHO no `C102`**: «BUILD.md declara 17 nichos onde o build-manifest tem 18: a prosa viva ficou atras do disco»; devolver `` | `meta/NICHOS-CANDIDATOS.md` | `` ao CEREBRO → **VERMELHO no `C102`**: «meta/CEREBRO.md cita `meta/NICHOS-CANDIDATOS.md`, que nao existe nesse caminho — documento citado no lugar errado e pior que nao citado».

**Custo de teto: não se aplica** — nada entra em `buildInstr` nem no CEREBRO gerado; o `C28` não se move. **A WO não toca `src/`**: `node build.js` → `index.html` **846.128 bytes**, idêntico; `node validate.js index.html` → **18/18 · 102/102 · 0 erros**, o `C102` no log com `[ok (N=18, 6 caminhos meta/ conferidos)]`. `git diff` = `meta/CEREBRO.md` + `BUILD.md` + `validate.js` + a WO (nova), aditivo + as sete substituições previstas, sem remoção acidental. Commit `5076e8a`, empurrado (`d3e633b..5076e8a  main -> main`).

**Registrado, fora de escopo (os três primeiros pedem DECISÃO do dono, como a WO fixou):** candidato 1 — a skill `wrap` **gerada** manda escrever `logs/AAAA-MM-DD.md` e a **instalada** não, com `logs/` parado em 2026-09-02 e a frase de `validate.js:1082` («as skills mandam criar log e relatorio») desatualizada; candidato 6 — o invariante CRLF do `src/index.template.html` vem do `core.autocrlf` da máquina, não do repositório (`.gitattributes` não fixa nada), e a skill `apply-wo` afirma o CRLF como fato; candidato 4 — quatro referências a `meta/analises/*.md` inexistentes, pedindo allowlist comentada; a IDEA-141 do mapsmith («ao contornar uma restrição do produto, escreva por que ela existe»). Também fora daqui e para a raia de planejamento: o `## 🧪 Validação (regra dura: NUNCA publicar sem 17/17 e 0 erros)` no `meta/STATUS.md` — prosa de curadoria com a contagem antiga, que o `C102` não alcança (só lê CEREBRO e BUILD).

---

## D-147 — O CRLF do template ganha lastro no `.gitattributes`, e a skill `apply-wo` passa a dizer o que o git responde; entra o `C103` (wo0118)

**Data:** 2026-09-09 · **Base:** candidato 6 da exploração que o Code rodou no repositório inteiro (`260908-1009-code-kcm-explore-repo-inteiro.txt`), com decisão do dono de **fazer os dois lados** — o atributo e a skill. · **Cria** o `C103` (total **102 → 103**); não muda `src/`, `index.html` idêntico em **846.128 bytes**. · **Fecha** o candidato 6 que a D-146 registrou como fora de escopo, pedindo decisão do dono.

**O CRLF do template era hábito da máquina, não regra do repositório.** `git ls-files --eol src/index.template.html` devolvia `i/lf w/crlf attr/text=auto`: o índice guarda LF (correto), a árvore do dono tem CRLF, e o repositório não mandava nada — quem decidia era o `core.autocrlf` da máquina. Dezenas de WOs repetem «template ALL-CRLF» e calibram âncoras multi-linha nisso; um clone com `core.autocrlf=false` traria o template em LF e essas âncoras parariam de casar **sem aviso nenhum**. O precedente do custo já existe: na wo0112 um `sed -i` converteu o arquivo inteiro para LF e o único sinal foi a queda de tamanho do `index.html`.

**A operação é segura e não exige `--renormalize`.** O git já guarda LF no índice (`i/lf`); com `text eol=crlf` o que muda é só o que o checkout escreve na árvore. Nenhum arquivo do repositório é reescrito em massa. Depois da mudança o `git ls-files --eol` passa a devolver `i/lf w/crlf attr/text=crlf` — só o terceiro campo muda, e `i/lf` continua sendo o valor certo (não «consertar»). O `.gitattributes` já tinha precedente de fixar fim de linha por arquivo — `.githooks/pre-commit text eol=lf` (D-075) e `*.sh text eol=lf` —; a linha nova segue o mesmo padrão com o sinal invertido.

**A skill passa a dizer o que o git responde.** O item «Fim de linha por arquivo» da `apply-wo` afirmava o CRLF como fato, sem dizer que é da **árvore de trabalho** nem de onde vem a garantia. Agora diz: CRLF na árvore, garantido pelo `.gitattributes` e não pela configuração da máquina; LF para `validate.js`, `build.js`, os `src/niches/*.js` **e todo `.md`**; e explica que no índice o template é LF (`git ls-files --eol` → `i/lf w/crlf attr/text=crlf`), para quem comparar os dois números não achar um defeito onde não há.

**O `C103` guarda as duas pontas, com regex literal.** Deriva a raiz do repo de `path.dirname(path.resolve(path))`, confere que o `.gitattributes` fixa `src/index.template.html text eol=crlf` (`/^src\/index\.template\.html\s+text\s+eol=crlf\s*$/m` — barras **simples** porque é literal e não concatenada, ao contrário do `C102`; os dois estilos ficam como estão) e que a `SKILL.md` diz «árvore de trabalho» com a garantia creditada ao `.gitattributes`. **Dois pares negativos medidos** (sandbox reversível, restaurado por cópia de backup): remover a linha do `.gitattributes` → **VERMELHO no `C103`** («.gitattributes nao fixa `src/index.template.html text eol=crlf`: o CRLF que as skills assumem volta a depender do core.autocrlf da maquina»); trocar «árvore de trabalho» na skill → **VERMELHO no `C103`** («a skill apply-wo afirma o CRLF sem dizer que e da arvore de trabalho e de onde vem a garantia: o git responde i/lf e a skill diz CRLF, e as duas frases precisam concordar»).

**Corrige de passagem a justificativa do `Write` no allow.** `validate.js:1082` dizia «as skills mandam criar log e relatorio» — a skill `wrap` **instalada** não manda criar log (é o candidato 1, ainda aberto). A frase passa a «a skill wrap grava o relatorio em arquivo», que é verdade hoje, sem decidir nada sobre o log.

**Custo de teto: não se aplica** — nada entra em `buildInstr` nem no CEREBRO; o `C28` não se move. **A WO não toca `src/`**: `node build.js` → `index.html` **846.128 bytes**, idêntico (prova de que o fim de linha do template não mudou de verdade); `node validate.js index.html` → **18/18 · 103/103 · 0 erros**, o `C103` no log com `[ok (eol do template com lastro em .gitattributes)]`. `git ls-files --eol src/index.template.html` → `i/lf w/crlf attr/text eol=crlf`; `w/` já veio `crlf`, então não precisou `git checkout --`, e `git status` não acusa o template. `git diff` = `.gitattributes` + `.claude/skills/apply-wo/SKILL.md` + `validate.js` + a WO (nova), aditivo + as substituições previstas, sem remoção acidental (o aviso «LF will be replaced by CRLF» do `git diff` é ruído padrão do `core.autocrlf=true` no Windows — `git ls-files --eol` confirma `i/lf w/lf` nos três arquivos LF tocados). Commit `fcff0fc`, empurrado (`d7202de..fcff0fc  main -> main`).

**Medição pedida pela WO (candidato 4), rodada com o disco em mãos, nada consertado.** `git grep -hoE 'meta/(analises|workorders)/[0-9A-Za-z_.-]+\.md' | sort -u` + teste de existência devolve **7 `MISS`**: quatro são análises `.md` realmente ausentes do repo — `260718-ANALISE-i-N7-SDD-NICHOS-CODIGO.md` (a D-087 já registra que não foi recriada; citada em `DECISIONS.md:1054/1108`, `IDEAS.md:224`, `STATUS.md:182`, `260726-wo0054-sdd-leve.md:9`), `260728-ANALISE-bloco-gerenciado-vs-manual.md` (`260729-wo0067-…:15`, anterior à pasta `analises/`) e as duas `260810-ANALISE-…` (`fatiamento-no-formato-do-pacote` e `o-instrumento-mede-o-que-e-facil`), citadas por análises-irmãs do próprio KCM (`260811-…:45` e `:6`), **não «do mapsmith»** como a WO supôs; três são falsos-caminhos — `meta/workorders/AAMMDD-woNNNN-desc.md` (placeholder do `_TEMPLATE.md`), `_GUIA-doc-por-spec.md` (renomeado para `_GUIA-doc-por-wo.md` na wo0065) e `_GUIA.md` (string de exemplo num `L.push()`). A segunda metade do `C103` — varrer esses caminhos numa allowlist comentada caso a caso — fica para quando o dono devolver a lista, como a WO fixou.

**Registrado, fora de escopo (como a WO fixou):** o **log diário** (candidato 1) — a resposta muda o que se escreve: cláusula no `C43` + texto na skill instalada se «sim», linha declarando divergência de propósito se «não»; decisão do dono, custo no fluxo dele; `git add --renormalize` (desnecessário e arriscado — o índice já está LF); fixar fim de linha para outros arquivos (todos os demais são LF e já se comportam).

---

## D-148 — O log do dia volta a ser escrito na casa, e o `C103` ganha a segunda metade: caminho de análise ou WO citado tem de existir (wo0119)

**Data:** 2026-09-10 (a WO é datada de 2026-09-09) · **Base:** decisão do dono — **manter o log**, com a razão escrita: *é um documento técnico para o humano ler depois* —, mais a lista de 7 `MISS` que a raia de execução levantou no relatório `260909-1231-code-kcm-apply-wo0118.txt` (com o disco em mãos). · **Não cria check** (total **103/103**): o `C43` vai de 24 a **25 cláusulas** e o `C103` ganha a segunda metade. Não toca `src/`; `index.html` idêntico em **846.128 bytes**. · **Fecha** o candidato 1 que a D-146 e a D-147 registraram como fora de escopo, pedindo decisão do dono; **completa** a segunda metade do `C103` que a D-147 deixou pendente da medição.

**A skill `wrap` gerada manda criar `logs/AAAA-MM-DD.md` desde sempre (o `C47` confere isso no gerado); a instalada na casa não mandava.** Um vão exato: a `SKILL.md` de `wrap` tinha 24 cláusulas e nenhuma sobre o log, e por isso `logs/` parou em **2026-09-02** enquanto **oito sessões** (wo0108 a wo0117) fecharam com `/wrap`. O dono já havia recebido a recomendação contrária — «ninguém sentiu falta» —, e a rejeitou com o argumento que se sustenta: o log é para ser lido **no futuro**, não agora, e é a única peça do ciclo que **não sobe ao mount** (o que não for escrito lá só existe nos `.txt` da pasta-pai, que ninguém varre). Entra o bullet «Escreva o log do dia» antes de «Relate:» na skill instalada, e a **25ª cláusula do `C43`** (`["wrap: log do dia", /logs\/AAAA-MM-DD\.md/, ["wrap"]]`).

**O hiato de 03 a 08 de setembro fica DECLARADO, não reconstruído.** Escrever hoje seis arquivos datados de 03 a 08 produziria registro que **parece contemporâneo e não é** — exatamente o que a regra dura proíbe quando manda não reconstruir análise por memória. O log do dia da aplicação ganha **uma** seção de hiato, apontando onde o registro daqueles dias realmente está (`meta/STATUS.md` e os `.txt` da pasta-pai) e colando a saída real de `git log --since=2026-09-03 --until=2026-09-08` (16 commits). *Ausência declarada é dado; ausência preenchida por memória é ficção com carimbo de data.*

**O `C103` ganha a segunda metade, com a allowlist levantada pela execução — não inventada.** Varre `meta/CEREBRO.md`, `meta/DECISIONS.md`, `meta/IDEAS.md`, `meta/ROADMAP.md`, `meta/STATUS.md` e `CLAUDE.md` por citações `meta/(analises|workorders)/[0-9A-Za-z_.-]+\.md` (regex **literal**, barras simples, como o resto do `C103` e ao contrário do `C102`) e exige que cada uma exista no disco. `PERDOADOS` tem **cinco** casos históricos comentados um a um: `260718-ANALISE-i-N7-SDD-NICHOS-CODIGO.md` (a D-087 já registra em prosa que não foi recriada), `260728-ANALISE-bloco-gerenciado-vs-manual.md` (citada na wo0067, anterior à pasta `analises/`), as duas `260810-ANALISE-…` (citadas por análises-irmãs **do próprio KCM**, `260811-*` — **não «do mapsmith»**, correção da suposição da wo0118: atribuição errada num comentário de allowlist envelhece pior que a ausência que ela perdoa) e `meta/workorders/_GUIA.md` (renomeado, citação só em WO histórica). Os placeholders (`AAMMDD-woNNNN-desc.md`, `_GUIA-doc-por-spec.md`) são filtrados **por forma** (`/AAMMDD|NNNN|<|assunto|doc-por-spec/`), não por lista — allowlist é para caso concreto, filtro é para classe. Caminho fora da allowlist manda **PARAR e reportar**, não ampliar.

**Dois pares negativos medidos** (sandbox reversível, restaurado): quebrar o token `logs/AAAA-MM-DD.md` na skill instalada → **VERMELHO no `C43`** («a superficie INSTALADA `.claude/skills/wrap/SKILL.md` nao tem a clausula 'wrap: log do dia' que o kit publica»); renomear temporariamente `meta/analises/260713-ANALISE-NICHO-CARREIRA.md` → **VERMELHO no `C103`**, nomeando o caminho em `meta/DECISIONS.md` e `meta/STATUS.md`.

**Custo de teto: não se aplica** — nada entra em `buildInstr` nem no CEREBRO; o `C28` não se move. **A WO não toca `src/`**: `node build.js` → `index.html` **846.128 bytes**, idêntico; `node validate.js index.html` → **18/18 · 103/103 · 0 erros**, o `C43` com `[ok (instalado confere com o gerado em 25 clausulas)]` e o `C103` com `[ok (eol com lastro, 5 caminhos perdoados)]`. `git diff` = `validate.js` + `.claude/skills/wrap/SKILL.md` + `logs/2026-09-09.md` (novo) + a WO (nova), aditivo + a substituição prevista no `C103`, sem remoção acidental; `index.html` e `src/` não aparecem. Commit `65473bc`, empurrado (`344aa30..65473bc  main -> main`).

**Desvio do texto literal da WO:** o log foi criado como `logs/2026-09-09.md` — a WO o nomeia assim em três lugares (título da Edição 4, checklist, bloco de `git add`) embora a aplicação tenha ocorrido em 2026-09-10; segui a WO ao pé da letra. Ao restaurar o par negativo 1 usei `git checkout -- .claude/skills/wrap/SKILL.md`, que reverteu junto a Edição 1; reapliquei-a (mesma âncora, mesmo texto) e o commit final a contém. **Registrado, fora de escopo (como a WO fixou):** reconstruir os logs de 03 a 08 dia a dia; a skill `wrap` **gerada** (já manda criar o log, já é conferida pelo `C47`); os 3 falsos-caminhos (placeholders, ignorados por forma); o nicho de teste `Fallout 76` que o dono subiu ao mount (frente própria, começa por leitura).

---

## D-149 — Nasce o nicho «companion de jogo», e a entrega que encolhe passa a declarar o que saiu

**Data:** 2026-09-12 · **Base:** `meta/analises/260911-ANALISE-nicho-companion-de-jogo.md` (revisão 2) · **Decisão do dono** em `260911-2004.txt` e `260912-0842.txt`.

**O caso.** O dono montou um projeto de guia/companion para o jogo Fallout 76 arrastando os templates do nicho **dev**, e o resultado ficou raso em quatro pontos que ele nomeou. A análise mediu o porquê.

**O achado que decide, e não é sobre jogo:** em todos os 18 nichos do kit, **o dono é a fonte da verdade** — ele escreve o livro, projeta o jogo, escreve o código. O documento envelhece só quando ele muda de ideia. Num companion, **a verdade é externa e se move sozinha, em calendário alheio**: o Fallout 76 tem quatro atualizações grandes mais quatro patches de apoio por ano [medido por pesquisa: Fallout Wiki e falloutbuilds, 2026], e elas mexem em armadura, explosivos e balanceamento de build — exatamente o que um guia ensina. Daí decorre tudo o que falhou: `SPEC.md` não serve porque não há o que especificar (ficou com o modelo intacto, 888 bytes), o `CHANGELOG` registra o projeto quando o que importa é o artefato, e um guia envelhece **sem ninguém tocá-lo**.

**Por que não refinar `game` ou `rpg`:** o nicho `game` **já tem `MECANICAS.md`** — e mesmo assim não serve, porque lá mecânicas são **decisão de design** (se documento e jogo divergem, o jogo está errado) e aqui são **fato externo observado** (se divergem, o documento está errado). É a mesma palavra com a direção da verdade invertida.

**Decidido:**
1. **Nicho novo**, eixo «companion de um artefato acompanhado que muda sozinho», **com o Fallout como caso único**. O projeto de hardware fica fora — [relatado pelo dono] será provavelmente outro nicho, e a versão 1 desta análise o tratava como segundo caso do mesmo nicho por **inferência não medida**, corrigida na revisão 2.
2. **Nomes, decididos pelo dono:** `rotas/` (não `guias/`, `detonado/` nem `walkthrough/`), `ALVO.md`, `ESCOLHAS.md`, `PATCHES.md`, `mecanicas/` como **pasta** com `INDICE.md`. Saem `SPEC.md`, `HISTORY.md`, `CHANGELOG.md`, `CONTEXT.md` e `DECISIONS.md`.
3. **`PATCHES.md` contra a recomendação inicial do chat**, e a razão está registrada: o argumento contra era que «patches» seria específico demais para um nicho genérico — **mas o eixo genérico caiu junto com a inferência do hardware**, e com o nicho firmado em jogo o vocabulário do domínio é o certo.
4. **`rotas/` porque detonado e walkthrough prometem o que o jogo-serviço não tem:** os dois significam passo a passo para **vencer** o jogo [medido por pesquisa: Wikipédia, *video game walkthrough* e *strategy guide*], e o Fallout 76 não tem «vencer». `rotas/` serve aos dois casos — um single-player com fim escreve ali um detonado, que é uma rota com destino.
5. **Os dois eixos ficam separados:** o **nome** carrega o assunto e o progresso (estável); o **conteúdo** carrega o carimbo do patch em que cada afirmação volátil foi verificada. Revalidar depois de um patch vira **busca por carimbos antigos**, não releitura — e o new game+ deixa de ser problema, porque só o `STATUS.md` reinicia.
6. **A regra da entrega que encolhe** (Edições 1 e 2 desta WO) vale para os 18 nichos desde já, independente do nicho novo.

**Pendente de desenho, e é o próximo passo:** o nicho **ainda não foi escrito**. E a `i-N14` («Aprendizado/Guia», Fase 7) é irmã dele — progresso, fonte externa verificada e glossário são três peças comuns —, então os dois têm de ser desenhados **olhando um para o outro**, sob pena de nascerem com 70% de vocabulário repetido.

---

## D-150 — O nicho «companion de jogo» e escrito, e o C102 alcanca a prosa que ninguem varria

**Data:** 2026-09-12 · **Base:** `meta/analises/260911-ANALISE-nicho-companion-de-jogo.md` (revisao 2), a `D-149`, a leitura integral do piloto `Fallout 76` e os seis pontos de decisao aceitos pelo dono em 2026-09-12.

**O que fecha.** A `D-149` decidiu o eixo e os nomes e deixou o nicho por escrever. Esta decisao registra o conteudo, que so foi possivel depois de ler o piloto por inteiro — leitura que a propria analise declarou nao ter feito.

**O conjunto final, com as tres casas que a `D-149` nao tinha:**
1. **`FONTES.md`** — a hierarquia de confianca do piloto morava no `CONTEXT.md`, que sai. A **regra** (fato · consenso · relato · nao confirmado; opiniao isolada nao vira fato; fonte agregada/gerada so quando bate com um degrau acima) fica no CEREBRO, porque e comportamento; a **lista** das fontes deste projeto, com o degrau de cada uma, vira documento.
2. **`ARMADILHAS.md`** — casa unica, com as **duas especies separadas**: a do artefato (o jogo induz ao erro) e a da fonte (guia sem data, rascunho de outra sessao tratado como fato). No piloto elas apareciam repetidas em tres arquivos. Rota e mecanica apontam; nao reexplicam.
3. **As ferramentas da comunidade** ficam no `GLOSSARY.md` com a propriedade que importa — **viva × estatica** —, junto do jargao.

**As outras quatro decisoes do dono, com o que as sustenta:**
4. **`ESCOLHAS.md` guarda so escolha dentro do jogo.** Das 5 entradas do `DECISIONS` do piloto, tres eram decisoes sobre a propria documentacao — e so existiram porque o nicho nao existia. Com a estrutura vindo pronta do kit, elas deixam de nascer; o desvio em relacao ao que o nicho manda vai para «Feedback para o Kit», no IDEAS, que e o que o piloto ja fazia.
5. **Granularidade de `mecanicas/`:** um arquivo por **sistema que o proprio jogo trata como sistema** (tem menu, tela ou nome proprio). Piso: nao enche uma tela e nao tem ritmo proprio → vira secao do vizinho. Teto: quando duas partes do mesmo arquivo passam a ter versoes de verificacao muito diferentes, **racha ali**. A regra entra escrita no `INDICE.md` para o primeiro uso real poder contesta-la.
6. **O carimbo mora em tres lugares, com papeis distintos:** sufixo `[v. <versao>]` **so na afirmacao volatil** (numero, percentual, disponibilidade, balanceamento — geografia e roteiro nao levam, sob pena de virar teatro); cabecalho do arquivo com a versao em que ele foi revisado por inteiro; e `PATCHES.md` com o que cada atualizacao invalidou e onde. Juntos, transformam revalidacao em **busca por carimbos velhos**, nao releitura. O piloto carimbava **data de pesquisa** e nunca versao — por isso nao conseguia responder «o que mudou desde a ultima vez», que foi a pergunta que originou tudo.

**Duas peças que sairam da leitura e nao estavam na `D-149`:** o par **escopo permanente (conta) × escopo de rodada** — e ele que dissolve uma escolha mutuamente exclusiva, e refina a `D-149`, que dizia apenas «so o STATUS reinicia» — e a **pendencia de confirmacao com o teste escrito junto**, que e «quem tem o disco mede» com outro disco: quem tem o jogo aberto.

**A `i-N14` («Aprendizado/Guia») e reescrita no mesmo ciclo,** porque como estava ela **continha** este caso: listava «platinar/100%-ar um jogo» ao lado de «aprender Aseprite, Unity, Excel». Ficam nichos **irmaos e separados**: no companion quem se move e o **artefato**; em aprendizado quem se move e o **leitor**. Carimbo de versao e `PATCHES.md` so fazem sentido no primeiro; progresso, fonte externa verificada e glossario sao as tres pecas comuns.

**`C104` novo.** Sem ele nada ficaria vermelho se as regras que separam o nicho dos outros 18 sumissem — e o nicho viraria um `game` com outro nome. Ele confere no **gerado** (Instrucoes e CEREBRO): carimbo de versao restrito a afirmacao volatil, os quatro estados, o `PATCHES.md`, «so o STATUS reinicia», as duas especies de armadilha e o `anchorDoc:"ALVO.md"`. Tres pares negativos medidos.

**`C102` estendido.** Ao subir o 19o nicho, `README.md`, `CLAUDE.md`, `meta/CONTEXT.md` e `meta/MAPA.md` continuavam declarando 18 — o mesmo defeito da wo0117, nos arquivos que o check nao abria. So a **lista de arquivos** cresce (de 2 para 6): ampliar o regex para «N-1 nichos» foi medido em sandbox e produz falso positivo na frase correta «18 nichos de conteudo + 1 construtor = 19».

**Custo medido:** `index.html` 846.719 → 877.931 bytes; harness 18/18 · 103/103 → **19/19 · 105/105**; `C28` **inalterado** (o `companion` fecha em 6.433 nas Instrucoes e o gargalo continua sendo o `narrative`, 6.622) — confirma o que a analise previu: nicho novo e enxuto nao aperta o teto de ninguem.

**Fica pendente:** o nicho tem **um caso** (o piloto) e **nenhum uso real** ainda. O primeiro projeto que rodar o companion e a primeira chance de ver o vocabulario encontrar a realidade — vale o mesmo que a `i-N61` diz dos cinco nichos nunca rodados.

---

## FIX-037 — O C104 pegava a ausência, não a contradição; e a i-N14 esbarra num choque de atores

**Data:** 2026-09-12 · **Base:** os três achados do relatório de aplicação da wo0121 e a conferência de volta feita no chat contra o mount de `b03ea3e`.

**O defeito.** O `C104`, como a wo0121 o escreveu, exigia apenas que o **conceito** «carimbo de versão» aparecesse em algum lugar do gerado. Medido: o módulo o repete em **três** pontos (rótulo do comportamento, convenção, prosa do `ALVO.md`). Editar **só a convenção** — a linha normativa que chega às Instruções — para «data da pesquisa» deixava o kit entregando **duas regras opostas no mesmo documento**, com o harness verde. Texto ausente alguém procura; texto contraditório ninguém procura, porque ninguém sabe que mudou.

**A correção.** O `C104(1)` passa a ancorar na **frase da convenção** (`Afirmação volátil leva carimbo de VERSÃO`), exigida nos dois lados do gerado, e a **recusar o enquadramento revogado** (`leva a data` · `carimbo de data` · `data de pesquisa`) em qualquer lugar das Instruções ou do CEREBRO. Nenhum check novo: o `C104` fica mais exigente, não se multiplica (105 antes, 105 depois).

**A lição de método, que vale além deste check.** Um check que exige o **conceito** tolera redundância e por isso tolera contradição; um que exige a **linha normativa** não tolera nenhuma das duas. Quando um módulo repete uma regra em mais de um lugar por razão editorial, a rede precisa apontar para o lugar que **manda**, não para qualquer um que **menciona**.

**E a causa de segunda ordem, que é minha:** a wo0121 prescreveu um par negativo de **uma** edição quando o teste que de fato rodou em sandbox fizera **três** — escrito de memória, não copiado do comando executado. Par negativo que não reproduz no repo não é rede, e a WO passou a afirmar uma proteção que nunca foi verificada onde importa. **Regra:** o par negativo de uma WO é copiado do comando que rodou, nunca redigido depois.

**Dois achados da mesma aplicação que NÃO viram conserto**, e ficam registrados para não voltarem como surpresa: (a) a wo0121 dizia «4 ocorrências em 3 linhas» no `meta/CONTEXT.md` quando são 4 em 4 — o que salvou foi a instrução literal ser «substituir todas as ocorrências», e a lição é que **instrução que não depende da contagem sobrevive à contagem errada**; (b) o checklist previu `grep "platinar/100%-ar um jogo" = 0` enquanto o texto que a própria WO manda inserir contém a frase entre guillemets — a citação **fica**, porque é ela que explica por que a ideia mudou; o número é que estava errado, e é exatamente a armadilha que o `_TEMPLATE__workorders.md` descreve.

**Achado não previsto, sobre a `i-N14`.** Ela declara conectar a «Educação & Cursos» (NICHOS-CANDIDATOS, nº1), mas o nº1 é sobre **quem ensina** (*«professor, instrutor, criador de curso, palestrante»*; arquivos `CURSO`, `APRENDIZES`, `MÓDULOS`, `AVALIAÇÕES`) e a `i-N14` é sobre **quem aprende**. Atores opostos do mesmo evento — a mesma costura que a wo0121 desfez entre «platinar um jogo» e «aprender Aseprite». Registrado dentro da própria `i-N14` como pré-requisito de escrita, e não resolvido aqui: resolver muda os arquivos, não o rótulo, e pede análise.

**A reinclusão nominal da análise 260911 sai do `.flatdropignore`** — a frente que ela alimentava (escrever o nicho) fechou em `f06cd9a`, e a regra escrita na wo0121 manda a exceção sair com a frente, não com o Status.

---

## D-151 — Quatro regras da leva do mapa entram nos dois lados, e o C43 ganha a quinta superfície

**Data:** 2026-09-13 · **Base:** `FK-AB`, `FK-V`, `FK-AC`/`FK-AF` e `DEC-045` do projeto `Sand-Land-Map` (leva `7c2e8c5`), mais os casos medidos na aplicação das wo0121 e wo0122 deste repositório.

**O que entra, e por quê cada uma tem caso e não só argumento.**
1. **Checagem negativa ancorada em `^`, sem exceção** (`FK-AB`). A regra em prosa já existia no molde e foi violada pela WO que a leu: a wo0121 pediu `grep = 0` para uma frase que ela própria manda inserir. **Forma mecânica não depende de o autor lembrar, no fim, do que escreveu no meio** — e é essa a diferença entre uma regra que pega e um conselho que não pega.
2. **Padrão de conferência é recortado, nunca redigitado** (`FK-V` + a lição da `FIX-037`). Duas ocorrências independentes: o `hero-companion` = 10 somado de cabeça quando o real é 9, e o par negativo prescrito com uma edição quando o teste rodado fizera três. Padrão que não se consegue recortar de uma âncora é sinal de que a conferência mede outra coisa.
3. **Olho humano num renderizador é do dono** (`FK-AC`/`FK-AF`). **Não é ausência, é conflito:** o molde dizia «leitura e operação reversível na mesma máquina nunca são dele», e o campo mediu o contrário para este caso — três WOs pediram «abra e confira» à execução e as três voltaram sem conferência, contra 27 itens respondidos por dois roteiros escritos para o dono. A cláusula vira exceção **medida**, com o número junto, para não ser lida como preferência.
4. **Valor exigido declara onde nasce** (`DEC-045`). Número → o comando. Contagem → a unidade. Hora → o comando de data. Resultado de terceiro → de quem, e em que arquivo já está. *«Saída deduzida é indistinguível de saída medida no ponto onde é escrita, e só se separa no ponto onde é usada»* — por isso a fonte vai na instrução, não na revisão.

**Os dois lados, que é o ponto estrutural.** Cada regra entra **no mesmo texto** na casa e no que o kit entrega — `meta/workorders/_TEMPLATE.md` e `buildWoTemplate()`; `meta/CEREBRO.md` e o CEREBRO gerado —, e não em prosa paralela. Isso não é elegância: é o que permite à lista `CLAUSULAS` do `C43` conferir os dois lados **com um regex só**. Regra escrita de um lado só volta a ser conselho que o outro não segue, que é a doença que a `FK-T` descreveu.

**A quinta superfície.** O `C43` comparava quatro instaladas, e o `meta/CEREBRO.md` — que é o par real do CEREBRO gerado — **nunca tinha sido comparado com nada**. Entra com as duas cláusulas desta leva e **não com as antigas**: comparar retroativamente transformaria adaptação legítima em falha, que é o erro que o próprio comentário do check já evitou uma vez, no `CLAUDE.md`.

**Onde as regras NÃO entram, e é decisão.** Nenhuma das quatro vai às Instruções: medido, o combo tem 92 caracteres de folga e o incremento do modo Code tem 36. E as duas regras de WO (`^` e «recortado») ficam fora do CEREBRO gerado, porque o CEREBRO não ensina WO — o kit teria vocabulário sem uso para 18 dos 19 nichos.

**Custo medido:** `index.html` 877.931 → 880.810 bytes; `CLAUSULAS` 25 → 31; superfícies do `C43` 4 → 5; **checagens 105 → 105** (cláusula não é check); `C28` inalterado. Três pares negativos, um por direção protegida.

**Fica pendente:** as outras duas ausências da mesma leva — a `FK-AE` (nota no mount é insumo obrigatório, e «não verificado» é proibido para o que está no mount) e a `FK-AD` (manifesto e árvore descritos por PERGUNTA, não por nome) —, que são do ritual e não do molde, e por isso vão numa WO própria. E a `DEC-056` (revisão externa de WO irreversível) segue não decidida: é a única da lista que exige um segundo agente.

---

## D-152 — A árvore do FlatDrop entra por PERGUNTA, e «não verificado» passa a ter custo

**Data:** 2026-09-14 · **Base:** `FK-AD` e `FK-AE` do projeto `Sand-Land-Map` (leva `7c2e8c5`), mais a frase falsa medida no próprio `meta/CEREBRO.md`.

**As duas últimas ausências da leva do mapa, e elas têm a mesma forma: a ressalva que parece rigor.** Uma diz «não posso saber» sobre algo legível; a outra diz «não verificado» sobre algo que está no mount. Nenhuma acusa, porque as duas têm a cara de uma admissão honesta de incerteza — e por isso ninguém as contesta. Erro declarado é pior que erro cometido quando o que se declara é falso.

**`FK-AD` — a árvore.** O mecanismo não é regra faltando, é **rotulagem**: tudo o que aponta para o FlatDrop fala de «manifesto» e de «nomes achatados», então a consulta responde sempre «o nome plano difere do real?» e nunca «o que existe lá?». A saída é descrever os **dois artefatos por pergunta** — o manifesto responde *«como se chama e onde fica»*, a árvore responde *«o que existe lá, inclusive o que NÃO subiu»*, nomeando um a um os arquivos que a lista de exclusão pulou. **O caso não é emprestado:** o `meta/CEREBRO.md` desta casa afirmava, no documento lido em toda sessão, que o mount chega *«sem árvore de pastas»* — falso desde que o FlatDrop passou a gerar o `_TREE_*.md`, que está no mount agora. A Edição 2 é correção de fato, não melhoria de redação.

**`FK-AE` — a ressalva com custo.** O produto já catalogava **quatro** modos de falhar a releitura do mount e nenhum era o mais comum: **cumpri-la pela metade**, listando os avulsos e abrindo só os que parecem relevantes. O verbete diz por que isso não se pega sozinho — *o que se perde nessa triagem é exatamente o que não se sabia que era preciso* —, e o custo medido do outro lado foi uma ideia do dono parada quatro dias no mount e uma WO escrita sobre uma premissa que um relatório não lido já tinha desmentido. A cláusula separa **não verificado** (podia ler, não li — adiamento sem prazo) de **não legível por este canal** (não há como daqui), e exige que qualquer uma das duas declare **qual leitura** a sustenta.

**Mecanismo de guarda: o mesmo da wo0123.** As duas entram no CEREBRO gerado e no `meta/CEREBRO.md` com o **mesmo texto**, e viram cláusulas de alvo `cerebro` na lista do `C43` — que confere gerado e instalado com um regex só. **Custo medido:** `index.html` 880.810 → 882.573 bytes; `CLAUSULAS` 31 → 33; **checagens 105 → 105**; `C28` inalterado. Dois pares negativos, um por direção.

**Fecha a leva do mapa.** Das seis ausências de conteúdo achadas em 2026-09-13, quatro saíram na wo0123 e estas duas aqui. **Fica aberta uma só, e é decisão do dono, não item de backlog:** a `DEC-056` — ordem de serviço irreversível passa por revisão de quem não conhece o repositório —, que é a única da lista que exige um segundo agente. E fica o gesto que ninguém fez ainda: **dizer ao projeto do mapa que as seis foram recebidas**, porque a última carta de volta é de 2026-08-18 e de lá para cá eles escreveram dezessete verbetes no escuro.

---

## D-153 — O número previsto vira comando medido, o aviso vira dívida, e duas correções de casa

**Data:** 2026-09-14 · **Base:** `FK-R` e `FK-S` do `Sand-Land-Map` (leva `97e4ed5`), mais dois defeitos introduzidos pelas wo0123/wo0124 deste repositório.

**`FK-R` — o `^` não cobre o número absoluto.** A regra da wo0123 resolve a classe da **citação** (a WO conta uma frase que ela mesma insere). A classe do **número absoluto** ficou aberta e pegou três WOs seguidas daqui: 4.915 linhas previstas contra 4.917 reais, uma ocorrência prevista 10 contra 9, um negativo previsto 0 contra 1 — **só o terceiro** era da classe coberta. O diagnóstico do projeto do mapa é de **posição**, não de regra: *«a checklist é escrita por último, com o trabalho já mentalmente concluído»*, por quem não tem o repositório na mão. A regra nova move a aritmética para quem tem, com **regra de corte** para não virar burocracia: previsão que soma parcelas de edições diferentes, ou conta ocorrências dentro de texto que a WO insere, é cara e vai como antes/depois; contagem de linha única ancorada em `^` é barata e segue como número.

**`FK-S` — aviso é dívida do autor.** *«Quando o autor consegue descrever o modo de falha com precisão suficiente para avisar, ele tem informação suficiente para eliminar a falha.»* O caso é nosso: a wo0124 avisou que certa frase «não é citada por nenhum texto inserido — conferido», e **era falsa**, com o conserto ao alcance de quem escreveu o aviso. A seção de armadilhas passa a aceitar só o que é **propriedade do arquivo ou do ambiente** — CRLF, bloco regenerado, número de check em voo —, e tudo o mais volta como conserto.

**As duas escaparam da triagem de 13/09** porque o projeto do mapa as marca como «ainda NÃO enviadas». A marca é da contabilidade deles; **o canal é o arquivo, e o arquivo chegou**. Regra: feedback lido é feedback recebido, independente de o remetente considerar despachado.

**Correção de fato — a causa do olho humano.** A cláusula da wo0123 dizia que as três conferências falharam *«porque o navegador não estava conectado à sessão dele»*. Os números são da `FK-AC`; a causa única veio da `FK-AF`, que é **outro episódio**. A fonte diz *«por motivos diferentes»* e acrescenta o que faltava: *«a decisão não depende de saber por que a ferramenta falha — o que decidiu foi o contraste»*. Texto normativo publicado com causa mais específica do que a fonte sustenta é o mesmo defeito de sempre, um nível acima: **não é número deduzido, é causalidade deduzida.**

**Correção de higiene — a indentação.** `HYGIENE_RULES` tinha 21 entradas com 2 espaços e 1 com 4, inserida pela wo0124 porque a WO mandava 4 (deslize de quem a escreveu, citando o padrão do array vizinho). Quem aplicou seguiu o literal e **fez certo**: o executor não reformata por juízo próprio. O conserto é de quem errou, e fica registrado que a ordem das duas coisas é essa.

**Um par negativo de graça.** Ao requebrar as linhas da cláusula corrigida, a frase `nunca peca um resultado que voce nao ensinou a produzir` ficou partida em duas e o **`C42` caiu** — ele exige a frase contígua. Nenhum teste foi desenhado para isso; o check provou sozinho que protege o que diz proteger, e o texto final traz a frase inteira numa linha.

**Custo medido:** `index.html` 882.573 → 884.945 bytes; `CLAUSULAS` 33 → 35; **checagens 105 → 105**; `C28` inalterado; `HYGIENE_RULES` 21+1 → 22+0.

**Fecha a extração da leva do mapa.** Das oito ausências (seis da triagem de 13/09 e estas duas), todas entraram. Segue aberta uma só, e é decisão do dono: a **`DEC-056`** — ordem de serviço irreversível passa por revisão de quem não conhece o repositório —, a única que exige um segundo agente. **A carta de volta ao `Sand-Land-Map` sai depois desta WO**, não antes: escrever antes de terminar a extração faria a carta descrever um estado que já mudou.

---

## D-154 — O material NÃO curado do vizinho rendeu mais que a seção de feedback, e o roteiro vira tipo

**Data:** 2026-09-15 · **Base:** `DEC-048`, `DEC-052`, o `ROTEIRO-conferencia-humana` de 29/08, a técnica do `grep` em prosa e a cláusula do fecho do `Sand-Land-Map` (leva `97e4ed5`).

**O achado de método, e ele vale mais que as cinco regras.** Nenhuma das cinco estava na seção «Feedback para o Kit» deles. Feedback curado é o que o remetente **sabe** que é transferível; o que ele guardou como decisão local costuma ser mais afiado, porque nasceu de um caso que doeu — e ninguém o oferece, porque parece específico demais. **Medido: a seção curada rendeu seis itens em dois dias de leitura; a varredura do material não curado rendeu cinco em um turno.** Regra: quando um projeto vizinho tem acervo, o `DECISIONS` e as «técnicas específicas` dele valem tanto quanto a seção que ele escreveu para nós.

**O que entrou.**
1. **`DEC-048` — a unidade DENTRO do número de cobertura.** O nosso Inventário mandava «declare quantos» e parava no numerador. «20/20 comparados» media arquivos contra um pacote enquanto a conclusão falava do repositório: duas coberturas, e a segunda nunca declarada. *A pergunta «quantos?» só é respondível junto com «de quê?», e no fim de um trabalho longo a segunda metade é a que se perde.*
2. **`DEC-052` — a variante MOVER, com as duas metades.** A wo0125 adotou a metade proibitiva da `FK-S` (aviso é dívida) e deixou a construtiva: toda edição que move tem a metade que escreve e a metade que apaga, e a âncora precisa conter as duas. Sem isso, ao pé da letra, o resultado é conteúdo duplicado ou estruturas aninhadas. **Caso do próprio turno em que a regra foi escrita:** um comando do sandbox abriu o template para escrita antes de calcular o texto, a expressão falhou no meio e o arquivo ficou vazio — mesma forma, primeira metade destruindo antes de a segunda existir.
3. **O roteiro vira tipo com forma.** O kit **exigia** o artefato desde a wo0123 e nunca o definiu: zero ocorrências de «roteiro» no `GLOSSARY.md` e no molde. Agora tem forma — **Para · Por que · Formato · Tempo** e uma seção **«o que este roteiro NÃO testa»** —, medida em campo: 27 itens respondidos em dois roteiros contra zero em três tentativas sem forma.
4. **A válvula da checagem de leitura.** O `grep` falha de dois jeitos previsíveis em prosa; o `^` da wo0123 cobre o primeiro (texto novo cita o velho) e não o segundo (**prosa quebra em várias linhas**), que derrubou o `C42` na wo0125. A saída escrita: trecho curto que caiba numa linha; e, não havendo, **declarar o item como de leitura** — a lista de conferência tem o direito de mandar abrir o arquivo. *Inventar um padrão que não casa é pior que admitir que ali não cabe `grep`.*
5. **«A frase vai sozinha».** A `DEC-044` — o «Próximo» diz de quem é o resultado — **já estava no kit**, nos dois lados, e uma varredura anterior a declarou ausente porque grepou a **frase** e não o **fato**, que é o que o próprio Inventário proíbe. O que faltava é o modo de falha **oposto ao da lacuna**: a ressalva colada. «— inclusive os três comandos» é lida como segunda tarefa mesmo descrevendo trabalho que o executor já ia fazer; a lacuna pede trabalho que falta, o apêndice entrega trabalho que sobra, e o apêndice é mais difícil de ver porque parece zelo.

**Uma assimetria medida, e ela corta nos dois sentidos.** O CEREBRO deles está **atrás** do nosso na estrutura do fecho — não tem o esqueleto «copie e preencha», nem o `Arquivar / Manter` em três estados, nem a regra de que cada linha é condição observável — e **à frente** na cláusula do Próximo. Projeto vizinho desatualizado não é projeto vizinho sem o que ensinar.

**O bloco de fecho continua sendo o único texto normativo do kit sem rede.** Nenhum check olha um turno de chat; o que segura é o esqueleto. Por isso esta WO acrescenta ali **uma** frase e para — encostar no fecho é barato de fazer e caro de errar.

**Custo medido:** `index.html` 884.945 → 888.250 bytes; `CLAUSULAS` 35 → 40; **checagens 105 → 105**; `C28` inalterado. Três pares negativos, um por superfície.

**Fica pendente:** as 19 análises e a spec deles, que são de domínio e **não** foram varridas — cobertura declarada como pendente, não como concluída. E a **`DEC-056`** (revisão de WO por quem não conhece o repositório), que segue sendo decisão do dono.

---

## D-155 — Fecha a extração do vizinho: o roteiro ganha retorno, o risco ganha comando, o byte ganha ponta

**Data:** 2026-09-15 · **Base:** o `ROTEIRO-passe-de-navegador` de 01/09 e a análise do `.gitignore` do `Sand-Land-Map`; e o relatório de aplicação da wo0126 deste repositório.

**1. A forma do roteiro estava incompleta, e o defeito é de quem a declarou.** A wo0126 derivou o tipo de **um** exemplo, havendo **dois** na mesma pasta. Entram os três campos que faltavam: **Estado** (commit, versão instalada e **onde está o rollback vivo** — a linha que decide se o dono pode mexer sem medo), **Preparo** (o que abrir antes, para o passe não parar no meio) e, o que mais importa, **«o que me mandar de volta»** — o contrato de retorno, dizendo em que forma a resposta volta. Sem ele o dono responde em prosa livre e alguém tem de perguntar de novo, que é o atrito que o roteiro existe para evitar. **Regra que fica: tipo de documento não se declara a partir de um exemplo só — varra a pasta inteira antes de fixar a forma.**

**2. Risco que se confere por comando não é risco: é custo de conferência.** Da análise do `.gitignore` deles sai o argumento que decidiu: *«regra em camadas é notoriamente fácil de errar — mas é verificável por comando»*. Generalizado, separa duas perguntas que a intuição funde: **qual erra mais fácil** e **qual avisa quando errou**. Opção que erra fácil e avisa na hora ganha de opção que erra difícil e falha em silêncio — e a intuição prefere a segunda, porque só enxerga a primeira metade. Ausente no kit, conferido por **cinco formulações** em quatro documentos.

**3. O byte previsto carrega o fim de linha **e a ponta**.** O molde já mandava conferir CRLF × LF; faltava dizer **onde** o número foi medido. Na wo0126, quatro tamanhos previstos bateram no **blob** e divergiram na **árvore de trabalho**, porque `core.autocrlf=true` converte no checkout os arquivos que o `.gitattributes` marca só como `text=auto`. Quem aplicou investigou com `git cat-file -s` e provou que os números da WO estavam certos — **e a conferência, feita na outra ponta, parecia errada**. É a `DEC-048` num eixo novo: a unidade de um tamanho não é «bytes», é «bytes onde». *Nota de rastreamento: nenhuma WO alterou `core.autocrlf`; config de git fica fora de escopo de WO, e o desvio precede esta série.*

**A extração do `Sand-Land-Map` fecha aqui, com cobertura declarada.** Integral: a seção de feedback (32 verbetes), o molde de WO deles, os 65 títulos de `DECISIONS` com leitura completa das 10 de método, as 13 «Técnicas específicas», os dois ROTEIRO e a forma das duas sondas. Por amostragem: os 33 arquivos restantes, dos quais as duas entradas mais densas em vocabulário de método foram abertas e são de **domínio**. **A varredura integral das 19 análises segue pendente, e a recomendação é não fazê-la:** o rendimento caiu de seis itens em dois dias (seção curada) para cinco em um turno (decisões e técnicas) para três neste (dois roteiros e uma análise).

**O saldo da extração inteira: catorze regras, e a maioria veio do que eles NÃO curaram para nós.** Seis da seção de feedback, cinco das decisões e técnicas locais, três desta WO. **Fica aberta uma só, e é decisão do dono: a `DEC-056`** — ordem de serviço irreversível passa por revisão de quem não conhece o repositório —, a única que exige um segundo agente. **A carta 04 sai agora**, e é ela que fecha o ciclo do lado deles.

---

## FIX-038 — O fecho da wo0126 sobrescreveu a «Última sessão» da wo0125 em vez de rebaixá-la

**Data:** 2026-09-15 · **Base:** conferência do `git show` nos commits `a02e16f` (fecho da wo0125) e `470462d` (fecho da wo0126) durante o `/wrap` desta sessão.

**O defeito.** O fecho da wo0125 seguiu a forma correta: inseriu a nova entrada sob `## 💬 Última sessão (2026-09-14)` como bullet novo e empurrou a entrada anterior (wo0124) para baixo, sob um novo cabeçalho `## 💬 Sessão anterior`. O fecho seguinte (wo0126) não repetiu o padrão: trocou a data do cabeçalho para 2026-09-15 e **substituiu o bullet da wo0125 pelo da wo0126 no mesmo lugar**, sem rebaixá-lo antes — um `git diff` de 2 linhas onde deveria haver uma inserção. O conteúdo da wo0125 saiu do `meta/STATUS.md` inteiramente, sobrevivendo só no histórico do git. Fere diretamente o `CLAUDE.md` («append-only, não reescreve» para STATUS/DECISIONS/logs) e a própria instrução do `/wrap` («append na "Última sessão"»).

**A correção.** Restaurado nesta sessão: o bullet da wo0125 recuperado de `git show a02e16f:meta/STATUS.md` e reinserido como `## 💬 Sessão anterior (2026-09-14 — v1.122.0)`, entre a entrada da wo0126 (agora corretamente rebaixada) e a da wo0124 (que nunca saiu do lugar). Nenhum conteúdo foi perdido; a ordem cronológica das sessões está integral de novo.

**A lição de método.** O padrão «Última sessão» fixo + empurrar o antigo para «Sessão anterior» só se sustenta se **todo** fecho fizer as duas metades — inserir o novo E rebaixar o velho. Fazer só a primeira metade (sobrescrever no lugar) parece idêntico no resultado imediato (a seção "Última sessão" está atualizada) e só se revela como perda ao comparar contra o commit anterior — exatamente o tipo de defeito que o item **1b** do `/wrap` (conferir o relatório anterior contra o git) existe para pegar, mas que **1b** não cobre hoje: ele confere o que o relatório *afirma*, não a forma estrutural do arquivo que o fecho edita. Fica como achado para o chat considerar: o `/wrap` poderia conferir, antes de editar `STATUS.md`, que o bloco anterior ainda está presente em algum lugar do arquivo depois da edição.

---

## D-156 — O fluxo de trabalho mudou de meio: o chat passa a ler o disco, e o kit ainda descreve o mount

**Data:** 2026-10-12 · **Base:** relato do dono na abertura da conversa de 2026-10-12 `[relatado pelo dono]`; leitura do repositório em `c3b6459` `[medido por instrumento: clone do remoto]`.

**O fato, como foi relatado.** Uma atualização de layout do Claude tornou impraticável o fluxo que o kit pressupõe desde a v1.x — achatar o repositório com o FlatDrop e subir para o mount do Projeto. No mesmo período, o app desktop passou a permitir que o chat trabalhe **direto em pastas da máquina**. O dono já tem **três projetos** rodando assim: pasta de contexto do projeto = raiz do repositório (a mesma do Code), mais leitura autorizada na pasta-pai para notas e relatórios.

**O que fica decidido agora, e é pouco de propósito.** (1) O fluxo mount **não é revogado** por esta decisão: o texto do kit continua descrevendo-o até uma análise decidir o substituto, porque reescrever o ritual antes de estudar os três projetos que já rodam no fluxo novo seria desenhar sem caso — a mesma lógica da `i-N61`. (2) A próxima frente é essa análise, registrada como `i-N62`. (3) Até lá, **o chat que estiver no app desktop com a pasta conectada lê o repositório vivo em vez do mount**, e a regra «um escritor por doc por ciclo» continua valendo por disciplina, já que o meio não a impõe mais.

**Achado da mesma leitura, e é defeito antigo:** o `INSTRUCOES-DO-PROJETO.md` — o backup das Instruções do painel — ainda dizia **«18 nichos»** e **«18/18 nichos, 0 erros»**, dezesseis commits depois de o 19º nicho entrar (`f06cd9a`, wo0121). O `C102` varre seis arquivos de prosa viva e este não está entre eles; o painel do Projeto, que é a cópia que vale, carregava o mesmo erro. Corrigido no arquivo por esta WO; **o painel precisa ser recolado à mão pelo dono**, como as próprias Instruções mandam. Estender o `C102` a este arquivo fica para a próxima WO de harness — esta é doc-only.

**A primeira sessão no fluxo novo, medida.** A conversa de 2026-10-12 começou **no site**, sem as ferramentas do computador e com o mount vazio — e o `260926-0947.txt` foi declarado *não legível por este canal*. O turno seguinte rodou **no app desktop**: o chat pediu acesso à pasta `Contexto`, o dono concedeu, e o `.txt`, os três prints e o repositório local foram lidos (HEAD `c3b6459`), com o harness rodado no próprio repo (**19/19 · 105/105**). O terceiro voltou **ao site** e o acesso continuou. **O meio muda dentro da mesma conversa**, e a ressalva escrita num turno pode estar vencida no seguinte — é a `FK-AE` no eixo do tempo.

**O chat na máquina, medido nesta conversa, não é o ambiente do Code:** roda numa máquina Linux dentro do PC (`node`, `git`, `python3`, `npm` presentes; **sem PowerShell**), cada comando começa do zero com teto de 3 minutos, apagar arquivo vem desligado (o `git` deixa `.lock` em `.git` até ser liberado) e a rede segue lista de permissão. E o argumento a favor de manter o Code é de **verificação**, não de ferramenta: nesta série o relatório do Code pegou erro do chat quatro vezes. Isso entra como dado da análise da `i-N62`, não como decisão.

## D-157 — O canal do chat vira eixo do kit: pasta vinculada por padrão, mount como reserva

**Data:** 2026-10-13 · **WO:** 0129 · **Análise:** `meta/analises/261013-ANALISE-modo-direto-na-maquina.md` · **Origem:** `i-N62`, `D-156` · **Base:** os três projetos do dono que já rodam no canal novo (GameDataHub `DEC-085`, Sand-Land-Map `DEC-079`, satelite-web `FIX-075`/`FIX-076`), lidos no disco em 2026-10-13 `[medido por instrumento]`.

**Decisão.** A pergunta da `i-N62` — terceira raia, variante do modo Code ou substituto do mount — tinha premissa errada: são **dois eixos independentes**, quem executa (`Code`) e por onde o chat lê e grava (**canal**). O gerador ganha o botão **Mount**: desligado (o padrão), as Instruções e o CEREBRO descrevem a pasta vinculada; ligado, sai o texto antigo, sem uma vírgula mudada. Os nove itens do canal pasta vêm todos de incidente medido nos três projetos: ritual em dois tempos, Git só leitura com `GIT_OPTIONAL_LOCKS=0`, arquivo do chat direto no lugar definitivo, `sha1sum` na Edição 0, um dono por documento escrito, notas na pasta-pai arquivadas movendo, segredo fora da pasta-pai, Instruções com fonte no repo e medidas por `wc -m`, e o ambiente da VM.

**O que NÃO se fez, e por quê.** As 67 menções a mount em `src/` e as 43 no CEREBRO gerado **ficam**: uma frase da seção nova as rotula como canal de reserva. Reescrevê-las apagaria o que volta a valer quando o canal mudar de novo (mudou três vezes em quatro dias em setembro) e o que ainda vale para contas sem o app desktop. O **FlatDrop** fica como ferramenta de exceção. **Custo de teto:** as Instruções do canal pasta custam menos que as de mount no padrão (o `C28` mede).

**A casa converte na mesma leva** (dogfooding): `INSTRUCOES-DO-PROJETO.md` reescrito pelo chat no canal novo, seção «Canal do chat» no `meta/CEREBRO.md`, linha do `sha1sum` no molde de WO. O `C43` passa a conferir três cláusulas novas nos dois lados (43 → 46).

**Sem caso rodado:** a combinação canal pasta × `Code = não` é desenho — os três projetos que fundamentam a decisão têm Code. Fica com o rótulo da `i-N61` até um projeto rodar nela.

**Não cortei versão.** O padrão do que o kit gera mudou, e isso justifica a v1.123.0 — decisão do dono, junto da reconstrução do CHANGELOG (`i-N59`).

## D-158 — A primeira leva do feedback dos vizinhos entra pelo molde e pelas skills, e o corte de versão vira regra

**Data:** 2026-10-15 · **WO:** 0130 · **Análise:** `meta/analises/261015-ANALISE-feedback-dos-tres-projetos.md` · **Origem:** 58 entradas dos três projetos que usam o kit, escritas entre 18/07 e 13/10 e nunca lidas aqui `[medido por instrumento: leitura no disco, 2026-10-15]`.

**Decisão.** Das 37 entradas a adotar, entram nesta leva as que moram no **molde de WO** e nas **skills** — onze regras no molde, seis nas skills —, cada uma com o mesmo texto no gerado e na casa e uma cláusula no `C43` (46 → 62). As do CEREBRO, das Instruções e do prompt de atualização vão na wo0131, junto do livro de leitura que impede o atraso de se repetir.

**Corte de versão, e por que não é decisão do dono.** Não havia regra escrita, e por isso a v1.122.0 (28/08) atravessou 23 WOs que mudaram o gerado, inclusive um nicho novo e o eixo canal. O número é o carimbo pelo qual um projeto instalado sabe que está atrás (`D-137`); deixá-lo parado é carimbar conteúdo de outubro como de agosto. Regra: **WO que muda o que o kit gera corta minor na mesma WO** (`KIT_VERSION`, topo do CHANGELOG, «Versão atual» do STATUS — os três que o `C54` compara). Esta WO corta a **v1.123.0**, e a entrada dela no CHANGELOG resume `D-138` a `D-157` pelo registro.

**Um caso desta própria leva.** A `FK-AX` do Sand-Land-Map (28/09: «inserir após» com âncora de prefixo vira inserção do lado errado) descreveu o desvio que o Code teve ao aplicar a wo0129, duas semanas depois. A regra entra no molde com o caso medido, e esta WO a cumpre: toda edição é **trocar**, com a âncora repetida no texto novo.

**Exceção de raia, declarada.** Esta WO toca o cabeçalho do `meta/STATUS.md`, que é do `/wrap`, para trocar só o número da versão — o `C54` exige STATUS e `KIT_VERSION` iguais no mesmo commit, e o gancho de pré-commit roda o harness.

## D-159 — A segunda leva do feedback dos vizinhos entra pelo CEREBRO, pelas Instruções e pelo prompt de atualização, e nasce o livro de leitura

**Data:** 2026-10-15 · **WO:** 0131 · **Análise:** `meta/analises/261015-ANALISE-feedback-dos-tres-projetos.md` · **Antecede:** `D-158` (leva 1).

**Decisão.** Entram as regras da triagem que moram no CEREBRO gerado (doze), na linha do fecho das Instruções e no prompt de atualização (duas), e as que valem para a casa entram também no `meta/CEREBRO.md` — oito cláusulas novas no `C43` (62 → 70) e o `C106` para o que não tem par instalado. Corta a **v1.124.0** pela regra da `D-158`.

**O livro de leitura.** A causa do atraso não era desatenção: nada disparava a leitura das seções de feedback, que moram no repositório de quem escreve. O remédio é barato porque o canal pasta (`D-157`) alcança os vizinhos: uma tabela no topo de «Feedback para o Kit» com o último item lido de cada projeto, conferida na abertura da conversa em que a pasta do vizinho estiver concedida. No kit, a seção «Correspondência entre projetos» ensina o mesmo. **Vigiar:** se a próxima leitura atrasar de novo, a tabela vira check.

**Do relatório da wo0130**, duas correções na skill `apply-wo` da casa: ela afirmava que todo `.md` é LF (medido: cinco arquivos estão em CRLF na árvore do dono) e não aceitava o caminho completo no argumento, que dobrava `meta/workorders/`. A segunda é também erro do chat, que passava o caminho completo na linha `/apply-wo`; a linha volta a levar só o nome do arquivo.

**A sugestão do satelite-web de 07/10 (listar os itens do fecho nas Instruções) entra em outra forma.** Ela tem evidência — depois de uma compactação, o chat fechou pela versão curta e esqueceu o roteiro —, mas a lista em linha é o que a `D-142` proíbe, e o `C19` acusou. Entra a contagem: a linha diz que o esqueleto tem cinco itens, e quem não souber nomeá-los abre o CEREBRO. A perda de memória vira gatilho, sem ensinar a forma corrida.

**E uma do `/wrap` dela, que deixou o harness vermelho.** O fecho citou no STATUS o caminho da wo0131 abreviado com reticências, e o `C103` confere que caminho citado existe, e acusou — no repo vivo, desde `b1fb048`. O `/wrap` tinha rodado o harness ANTES de escrever, e fecho só de doc não roda depois. Esta WO corrige o caminho e acrescenta à skill `/wrap` da casa: depois de escrever STATUS, DECISIONS ou log, o harness roda antes do commit.

**Já entregue pela leva 1, sem repetir aqui:** o roteiro no corpo da resposta (terceira regra de item do molde, wo0130).

**Recusadas, com motivo (na análise):** `.gitattributes` no kit de arranque, entrega incremental em arquivo separado, infra multi-máquina. **Produto:** `i-N65`.

## D-160 — O teto das Instruções olha os quatro eixos, e o papel do arquivo encurta nas Instruções (reabre a D-094)

**Data:** 2026-10-16 · **WO:** 0133 · **Análise:** `meta/analises/261016-ANALISE-teto-das-instrucoes-geradas.md` · **Reabre:** `D-094` (os papéis dos arquivos) · **Estende:** `D-105` (teto por configuração).

**Decisão.** Aceita como está a recomendação da análise (dono, 2026-10-16): (1) a `D-094` é reaberta — o papel de cada arquivo de contexto ganha uma frase curada de até 45 caracteres no campo `short`, que tem precedência nas Instruções; o `role` inteiro segue no CEREBRO gerado, na tabela de documentos, e no cabeçalho de cada template; (2) o `C28` passa a medir os quatro eixos do gerador — canal × grupo × Code × ASU, 16 configurações por nicho — e soma a linha do sistema operacional ao total dos combos; o grupo ganha o balde `grupo ≤ 250` no `MODO_ORCAMENTO`; (3) o teto **não sobe**: a `D-103` é confirmada com o critério de hoje, e a ideia de medir regras em vez de caracteres fica na `i-N69`; (4) o ramo do Code fica nas Instruções — as quatro linhas dele são lidas pelo chat, não pelo executor; (5) duas WOs — esta, e a curadoria das convenções que repetem um princípio do nicho, que segue aberta na `i-N67`. Corta a **v1.125.0** (`D-158`).

**Por que a D-094 caiu.** Ela manteve os papéis longos porque a folga era de 862 a 1.647 por nicho. Em 16/10 a folga padrão da `narrative` era 238, e com grupo + Code + ASU três nichos passavam do total de 7.600 sem o harness ver.

**Por que a régua mudou.** O `C28` (wo0071) nasceu com dois eixos. O grupo é mais antigo que ele e nunca teve orçamento (+234 em todo nicho); o canal entrou na wo0129, depois dele; a linha do sistema operacional (até 213) nunca foi medida. O pior caso realista era 8.027 (`narrative`, pasta + grupo + Code + ASU + Windows) com o harness verde. É o mesmo defeito que a `D-105` achou com o balde compartilhado: linha sem orçamento cresce sem dono.

**Números** `[medido em sandbox — réplica do HEAD; o relatório da wo0133 traz a medida no repo]`: padrão máximo **6.681 → 6.034**; combo com a linha do SO **8.027 → 7.380**/7.600; incrementos inalterados (Code 546, ASU 372, compartilhado 372); grupo **234**/250; SO 213. **174 papéis curtos em 174 arquivos** — 157 dos módulos e o IDEAS universal, injetado em 17 nichos. Check novo `C107`: o papel visto nas Instruções tem até 45 caracteres, o inteiro está no CEREBRO, e o curto preserva «OPCIONAL» e «nunca substituído». Harness 107 → **108**.

**Fica fora, de propósito:** o construtor `custom` monta arquivos sem `short` e mostra o papel inteiro, como hoje; o vocabulário de mount nas Instruções do canal pasta («(no Projeto)») é da `i-N66`; as Instruções da casa (7.039) não são geradas, e o `C28` não as mede.

## D-161 — A convenção que repete um princípio do nicho fica só no CEREBRO

**Data:** 2026-10-16 · **WO:** 0134 · **Análise:** `meta/analises/261016-ANALISE-teto-das-instrucoes-geradas.md` (frente 1-A) · **Antecede:** `D-160` (a WO-1).

**Decisão.** Das 59 convenções que a sonda da análise apontou como repetição de um princípio do próprio nicho (limiar de sobreposição 0,4), **46 saem das Instruções** e **13 ficam**, decididas uma a uma pelo critério: sai a que o princípio, na mesma página, já diz; fica a que traz uma regra que o princípio não tem. As 46 continuam inteiras no CEREBRO gerado, na mesma ordem, e na UI, marcadas «só no CEREBRO». Corta a **v1.126.0** (`D-158`). Com esta WO a `i-N67` está resolvida.

**O mecanismo, e por que não «apagar».** A análise dizia «apagar a convenção quando o princípio diz o mesmo». O array `conventions` é um só para as Instruções e para o CEREBRO: apagar tiraria a regra dos dois. A convenção fica no array e um campo novo, `conventionsSoCerebro`, lista o texto exato das que as Instruções omitem. Nada se move entre arrays, e o construtor `custom` segue recebendo a lista inteira. **Fundir** o detalhe na frase curta do princípio também ficou de fora: alongaria o `short` que a `D-090` curou; a convenção com detalhe a mais fica nas Instruções, inteira.

**As 13 que ficam:** a frase normativa do carimbo de versão do `companion` (`companion[2]`), que o `C104` exige nas Instruções desde o aperto da wo0122 (`D-150`) — a primeira versão desta WO a marcava, e o `C104` acusou na réplica; segurança e parecer (`career[5]`, `cuisine[5]`), estimativa rotulada com faixa (`business[1]`, `career[2]` — esta abranda o princípio, que exige fonte sempre), o improvisado que vinga vira cânone registrado (`rpg[0]`, `animation[0]`, `comics[0]`), prep leve (`rpg[3]`) e ofício que o princípio não carrega (`music[1]`, `music[2]`, `animation[5]`, `comics[5]`). Índice = posição no array `conventions` do módulo, a partir de 0.

**Números** `[medido em sandbox — réplica do HEAD; o relatório da wo0134 traz a medida no repo]`: 46 convenções em 16 nichos; padrão máximo **6.034 → 5.852**; combo com a linha do SO **7.380 → 7.198**/7.600; economia no padrão de 0 a 464 por nicho, 4.848 nos 19. Check novo `C108`. Harness 108 → **109**.

**Vigiar:** a marca é por texto exato. Quem editar uma convenção marcada sem editar a marca deixa o `C108` vermelho («a marca ficou órfã») — é o aviso de que as duas mudam juntas.

## D-162 — No canal pasta, as Instruções e os prompts param de mandar baixar, colar e anexar

**Data:** 2026-10-17 · **WO:** 0135 · **Origem:** `i-N66` (achada em 16/10, ao colar o prompt E) e o inventário do chat em 16/10 · **Estende:** `D-157` (o eixo canal).

**Decisão.** A `D-157` levou o eixo canal às Instruções e ao CEREBRO, mas não aos prompts de setup (`PROMPTS_BASE`) nem a três linhas das Instruções. No canal pasta — o padrão — o kit ainda mandava «colar o brief como primeira mensagem», «baixar e substituir» e «anexar o `_MANIFEST`», o que contradiz o canal: o chat grava direto no disco. Esta WO dá o ramo do canal a três linhas das Instruções (o título dos arquivos, a linha dos logs, a entrega sem Code) e a quatro prompts (A, D, E, F). O canal mount não muda: cada frase antiga virou o ramo do mount, recortada, sem redigitar. Corta a **v1.127.0** (`D-158`).

**O check.** `C109` confere 380 textos do canal pasta (19 nichos × sem modo, Code, ASU e os dois × Instruções e os quatro prompts) contra o vocabulário do mount, e o par: o canal mount guarda a reserva nos prompts A, E e F e no título dos arquivos. O `G23` segue verde — o código dos prompts D e F continua citando o `_MANIFEST`, agora no ramo do mount.

**Escopo decidido pelo dono (2026-10-17):** Instruções e prompts A, D, E, F, check novo. **Ficam fora:** os princípios universais P8 e P11, que vão inteiros ao CEREBRO, onde a `D-157` declarou o mount como reserva; mudar princípio universal pede análise (`i-N70`). O prompt B («sem Projeto») e o C («do zero») não têm vocabulário do mount no canal pasta (medido em 16/10). **Também registrado:** as duas conferências de tela da wo0129 fecharam (`i-N68`, 7/7 ok, `[relatado pelo dono]`).

**Números** `[medido em sandbox — réplica do HEAD; o relatório da wo0135 traz a medida no repo]`: canal pasta — Instruções 22 caracteres menores sem modo, 42 com Code; incremento do Code 546 → **526**/550; canal mount — 532 textos (Instruções e os seis prompts, 19 nichos × quatro combinações de modo) idênticos ao HEAD. Check novo `C109`. Harness 109 → **110**.

## D-163 — A idempotência da WO se confere pelo texto novo inteiro, não por frase-chave

**Data:** 2026-10-18 · **WO:** 0136 · **Origem:** resposta do GameDataHub à carta 01 (2026-10-16), lida no livro de leitura de 17/10 · **Corrige:** a regra de idempotência do molde de WO, à luz da forma «trocar» (FK-AX do Sand-Land-Map, adotada na leva da `D-159`).

**Decisão.** O molde ensinava a substituir repetindo a âncora dentro do texto novo, e no mesmo cabeçalho mandava conferir a idempotência pela frase-chave do texto novo. As duas regras se contradizem: se a frase-chave cai no trecho que repete a âncora, ela já existe antes de aplicar e a edição é pulada em silêncio — o GameDataHub mediu isso na wo0129 deles. A regra passa a ser: **«já aplicada» é o texto NOVO INTEIRO presente no arquivo.** Vale nas quatro superfícies — o molde de WO e a skill `apply-wo`, gerados e instalados na casa; a skill gerada não tinha regra de idempotência e passa a ter. Corta a **v1.128.0** (`D-158`).

**O check.** O `C43` ganha a cláusula «idempotencia pelo texto inteiro» nos dois lados (70 → 71) e uma conferência negativa: a frase antiga não volta em nenhuma das quatro superfícies. Nenhum check novo (110).

**Fora:** a variante que o GameDataHub propôs para quando o texto novo contém a âncora («e a âncora ausente») — na forma «trocar» a âncora continua no arquivo depois de aplicar, então a condição falharia; o texto inteiro basta sozinho. Os cabeçalhos das WOs já aplicadas, que citam a frase antiga, são história.

**Números** `[medido em sandbox — réplica do HEAD; o relatório da wo0136 traz a medida no repo]`: `index.html` 922.276 → 922.680 bytes; `C28` inalterado; harness 19/19 · 110/110.

## D-164 — No canal pasta, o prompt de atualização, o `CLAUDE.md`, o molde de WO e o prompt C param de falar a língua do mount

**Data:** 2026-10-19 · **WO:** 0137 · **Origem:** pergunta do dono em 2026-10-18 e a análise `meta/analises/261018-ANALISE-canal-pasta-no-resto-do-kit.md` (quatro pontos aceitos em 2026-10-19) · **Estende:** `D-157` e `D-162`.

**Decisão.** A sonda de 18/10 achou o vocabulário do mount, no canal pasta, fora do que o `C109` cobre: o prompt de atualização inteiro, uma linha do `CLAUDE.md` gerado, duas do molde de WO e uma do prompt C. O prompt de atualização é o primeiro texto que o chat de um vizinho lê ao receber o pacote, e os três vizinhos trabalham no canal pasta. Esta WO dá o ramo do canal ao prompt de atualização, ao `CLAUDE.md` e ao prompt C (o texto antigo vira o ramo do mount, recortado) e deixa o molde de WO neutro de canal, na casa também. Corta a **v1.129.0** (`D-158`).

**Onde o pacote mora no canal pasta** (ponto 2 da análise): o dono descompacta o zip na pasta-pai do projeto, numa pasta `AAMMDD-kcm-update-vX.Y.Z/`, fora do repositório e nunca versionada, como as cartas; fechado o merge, o chat a **move** para `notas-arquivadas/`. O ramo sai do canal com que o dono gera o pacote — o padrão é o canal pasta.

**O check.** `C110` confere o prompt de atualização e o prompt C nos 19 nichos × quatro combinações de modo, e o `CLAUDE.md` e o molde com o Code, contra o vocabulário do mount; e o par: o canal mount guarda a reserva no prompt de atualização, no `CLAUDE.md` e no prompt C. `C25` e `C50` passam a aceitar o texto do canal pasta; o `C43` ganha a cláusula do FlatDrop como reserva no molde (71 → 72).

**Fora, por decisão do dono (2026-10-19):** o CEREBRO, numa segunda análise que ramifica só as regras que disparam no canal pasta (`i-N70`, ampliada); o «método C» do satelite-web, que vira a `i-N71` com gatilho de dez WOs. Também fora: a skill `wrap` da casa, que ainda diz «não sobe ao mount» numa linha (vai com a `i-N70`).

**Números** `[medido em sandbox — réplica do HEAD; o relatório da wo0137 traz a medida no repo]`: `index.html` 922.680 → 924.444 bytes; check novo `C110` (228 textos); harness 110 → **111**.

## D-165 — Carta de vizinho lida deixa um aviso de lido na pasta de quem enviou

**Data:** 2026-10-19 · **WO:** 0138 · **Origem:** carta 07 do Mapoteca (`FK-BB`) · **Estende:** `D-159` (o livro de leitura).

**Decisão.** Quando o KCM lê uma carta de vizinho, deixa no mesmo turno um aviso na pasta-pai de quem enviou, ao lado da carta: `AAMMDD-kcm-leu-<NN>.md`, com três linhas — data da leitura e o commit do KCM; o que foi extraído e para onde, ou «lido, sem extração ainda»; se vem resposta e até quando. O aviso não consome número do contador compartilhado. Adotado no formato que o Mapoteca propôs, que faz o mesmo com as cartas do KCM desde a carta 08 (`261019-mapoteca-leu-08.md`).

**Por quê.** O livro de leitura (`D-159`) resolve o atraso do lado de quem lê, mas mora no repositório de quem leu: quem enviou não vê. O Mapoteca listou a carta 06 como «não entregue» e propôs reescrevê-la, dois dias depois de o KCM tê-la lido. O canal pasta já alcança a pasta-pai do vizinho, então o aviso custa um arquivo de três linhas.

**Fora:** virar regra gerada para todo projeto do kit — a `FK-BB` vai para a triagem com a `FK-BA`. Aqui é prática da casa, escrita no `meta/CEREBRO.md`.

## D-166 — O que o kit gera para de se contradizer, com um check de pares; e o pacote diz a própria versão e a própria pasta

**Data:** 2026-10-20 · **WO:** 0139 · **Origem:** o item de 2026-10-19 do GameDataHub (o merge do pacote v1.127.0 achou quatro contradições no próprio pacote) e a análise `meta/analises/261020-ANALISE-contradicoes-do-cerebro-gerado.md`, cinco pontos aceitos pelo dono em 2026-10-20 · **Resolve:** `i-N72`.

**Decisão.** As quatro contradições — entrega por arquivo completo × o modo Code registra; o gatilho do fim da conversa × o modo Code registra; o carimbo «indistinguível» no CEREBRO × «decidível» no manifesto (`D-137`); a medição em bloco colável × nunca empurre bloco; o commit sem exceção nas Instruções × «havendo WO, o bloco é de quem aplica» — são consertadas pelo lado velho, que é o que ficou para trás quando a regra nova entrou. O `C111` guarda os cinco pares (o gatilho e a entrega contam separados) em 19 nichos × quatro modos × dois canais; o par que só se contradiz com o Code é conferido só com o Code. No pacote, o canal pasta ganha o nome conferível: zip e pasta `AAMMDD-kcm-update-vX.Y.Z`, citados pelo prompt a partir de uma função só (`updatePackFolder`), e o prompt abre mandando conferir a versão. Corta a **v1.130.0** (`D-158`).

**Por quê o check de pares.** O harness conferia que cada regra existe, e nada conferia que duas regras do mesmo texto concordam: as quatro nasceram de uma regra nova que entrou sem tocar a antiga. O par listado não volta; o par novo continua sendo achado por leitura — desta vez, a do vizinho no merge.

**Fora:** o CEREBRO no canal pasta (`i-N70`, a WO seguinte, v1.131.0); uma varredura geral de contradições (fica como exploração). A data da pasta do pacote vem de `today`, que é a data UTC do kit: gerado à noite no Brasil, sai com a data do dia seguinte — comportamento de todo o kit, mantido.

**Números** `[medido em sandbox — réplica do HEAD; o relatório da wo0139 traz a medida no repo]`: `index.html` 924.444 → 925.835 bytes; incremento do Code nas Instruções 526 → 540/550; check novo `C111`; harness 111 → **112**.

## D-167 — No canal pasta, o CEREBRO deixa a língua do mount nas regras que disparam todo turno, por uma tabela de trocas

**Data:** 2026-10-21 · **WO:** 0140 · **Origem:** `i-N70` e a análise `meta/analises/261020-ANALISE-contradicoes-do-cerebro-gerado.md` (WO-2), cinco pontos aceitos pelo dono em 2026-10-20 · **Estende:** `D-157`, `D-162`, `D-164`.

**Decisão.** As regras do CEREBRO gerado que disparam todo turno no canal pasta — abertura de turno, releitura, ressalva, fecho, gatilhos de medição e de varredura, P8, P11, entrega sem Code, protocolo de atualização, medição delegada, correspondência — ganham o texto do canal pasta. A seção de transferência e o achatamento ficam como reserva, marcados no título. **O mecanismo não é o ternário da wo0135:** quase todas essas linhas vêm de constantes carregadas uma vez (`HYGIENE_RULES`, `TRIGGERS_BASE`, `UPDATE_PROTOCOL`, `BEHAVIORS_BASE`), que não sabem o canal. É uma tabela de 39 pares exatos (`CANAL_PASTA`: texto do mount recortado do gerado × texto do canal pasta), aplicada à saída do `buildClaudeMd` só com o Mount desligado. O CEREBRO do mount sai idêntico por construção. Corta a **v1.131.0** (`D-158`).

**O check.** `C112`: cada par ainda acha o seu texto no CEREBRO do mount — se alguém reescrever uma dessas regras, a troca correspondente para de casar e o check acusa, em vez de o canal pasta voltar calado ao texto velho —, e nenhum texto velho sobra no do canal pasta. Nove asserções antigas cobravam a frase do mount no CEREBRO padrão; passam a aceitar a dos dois canais. A cláusula «ressalva tem custo» do `C43` muda de frase no gerado e na casa.

**Na casa, além da frase:** a skill `wrap` mandava o Code atualizar o status da análise, e o «dono por documento» diz que a análise é do chat — o `/wrap` da wo0139 obedeceu à skill. A skill passa a mandar relatar.

**Fora:** o P8 da casa (`meta/CEREBRO.md`, «Reveja o mount a CADA turno») — a casa tem a própria seção de canal, que manda; fica para quando a casa revisar os princípios.

**Números** `[medido em sandbox — réplica do HEAD; o relatório da wo0140 traz a medida no repo]`: `index.html` 925.835 → 936.658 bytes; CEREBRO no canal pasta, linhas distintas com vocabulário do mount: 46 → 29 (a transferência e as legítimas nos dois canais); canal mount 741/741 textos idênticos; check novo `C112`; harness 112 → **113**.

## D-168 — A pasta do histórico das conversas (CDC) é do dono, só leitura, e numera as conversas

**Data:** 2026-10-23 · **WO:** 0141 · **Origem:** pedido do dono em 2026-10-23, depois de incluir a mesma cláusula nos três vizinhos · **Estende:** `D-157` (o canal pasta), a regra «arquivar é mover».

**Decisão.** `notas-arquivadas\- Histórico - KCM (CDC)\` guarda as conversas do KCM exportadas pelo CDC (`KCM N.md`, `(simples).md`, `.json`, `.cdc.json`, `cdc-raw\`). O chat pode ler; não põe nada dentro, não move, não renomeia, não apaga e não versiona. **O «Arquivar» é o ponto de risco desta casa:** a pasta mora dentro de `notas-arquivadas\`, o destino de todo arquivamento — então arquivar é mover para a RAIZ de `notas-arquivadas\`, nunca para dentro de uma subpasta, e nenhum comando do chat usa curinga ou recursão que alcance o histórico. A conversa se numera pelo «KCM N» do histórico (a de 17 a 23/10 é a KCM 22), e o handoff e o log citam esse número. A regra mora no `meta/CEREBRO.md`, e a frase curta nas Instruções da casa, lida em toda mensagem.

**Por que não uma trava no sistema de arquivos.** O atributo de só leitura do Windows impediria o CDC de reexportar as conversas por cima — o dono atualiza a pasta. A proteção que sobra ao chat já existe: apagar vem desligado na pasta vinculada. O resto é regra escrita, no ponto onde o gesto acontece.

**Fora:** a moldura do kit (a pasta do histórico no CEREBRO gerado) — `i-N73`, com as outras lacunas que o merge do v1.129.0 achou.

## D-169 — O que o merge do v1.129.0 achou nos vizinhos: dois pares a menos, os bullets no lugar, `.claude/`, `wc -m`, a pasta do histórico e o molde

**Data:** 2026-10-24 · **WO:** 0142 · **Origem:** `i-N73` e a análise `meta/analises/261023-ANALISE-lacunas-do-pacote-e-metodo-c.md`, cinco pontos aceitos pelo dono em 2026-10-24 · **Estende:** `D-166`, `D-167`, `D-168`.

**Decisão.** (1) **A Config sai sempre** — o lado velho eram as Instruções («se a PRÓXIMA etapa pedir config diferente»), e elas encolhem 36 caracteres. (2) **O divisor segue a `D-094`:** «**Próximo** vem antes de um divisor; o resto vem depois» é a ordem que o dono aprovou na wo0060; o esqueleto da wo0111 tinha saído com o `---` acima do Próximo, e é ele que muda, no kit e na casa. **Corrige a própria análise**, que dava o esqueleto como o lado certo porque «é o que se copia»: o `C19` cobrava a ordem da `D-094` e acusou na réplica. O Mapoteca, que resolveu pelo esqueleto, fica sabendo pela carta do pacote. (3) Os cinco bullets do refino das Instruções voltam à seção «Refino», com asserção de posição no `C111`. (4) **`.claude/`:** a skill muda por WO (medido: o Code editou a skill `wrap` da casa na wo0140); o `settings.json` o chat entrega inteiro — no mount, para download; no canal pasta, gravado na pasta-pai, com o comando de cópia no fecho. (5) **O tamanho das Instruções em caracteres, com o locale dito.** (6) A pasta do histórico das conversas, se houver, como item condicional da seção «Canal do chat» do CEREBRO gerado. (7) O molde de WO ganha três cláusulas do GameDataHub, e o `C43` as confere nos dois lados. Corta a **v1.132.0** (`D-158`).

**A idempotência, corrigida — emenda a `D-163`.** A `D-163` definiu «já aplicada» como o texto novo inteiro presente, e descartou a metade que o GameDataHub propunha («e a âncora ausente») olhando só para a forma «trocar». A réplica desta WO mostrou o outro lado: na REMOÇÃO o texto novo é um pedaço da âncora, presente antes de aplicar, e a edição era pulada sem nunca ter sido feita. A regra passa a ser: **texto novo inteiro presente e âncora ausente, salvo quando a âncora está dentro do texto novo**. No molde de WO e na skill `apply-wo`, gerados e da casa, com cláusula no `C43`.

**Também decidido no mesmo ponto da análise (registrado na `i-N71`):** o método C entra em piloto na casa — dez WOs, começando pelas de documentação, com o dono por documento escrito antes da primeira —, e só depois o kit documenta a variante.

**Números** `[medido em sandbox — réplica do HEAD; o relatório da wo0142 traz a medida no repo]`: `index.html` 936.658 → 938.573 bytes; Instruções no padrão 5.852 → 5.816 (incremento do Code 540/550, igual); `C111` 5 → 7 pares; `C43` 72 → 76 cláusulas; harness 113/113.

## D-170 — O método C em piloto na casa: o chat grava na árvore, a WO confere e publica, por dez WOs

**Data:** 2026-10-24 · **WO:** 0143 · **Origem:** `i-N71`, ponto 4 da análise `meta/analises/261023-ANALISE-lacunas-do-pacote-e-metodo-c.md`, aceito pelo dono em 2026-10-24 · **Revê, durante o piloto:** o dono por documento da `D-157` e a raia do Code (append em STATUS, DECISIONS e log, pelo `/wrap`).

**Decisão.** Da wo0144 à wo0153: (1) o chat grava na árvore tudo o que entra no commit — `src/`, `validate.js`, `meta/` com STATUS, DECISIONS e o log do dia, as skills, o `CLAUDE.md`, as Instruções e a WO —, por troca exata sobre o arquivo lido no turno e no fim de linha que o arquivo já tem, e roda build + harness numa réplica do HEAD com os arquivos dele por cima antes de entregar; (2) a WO vira ordem de conferência e publicação (forma «conferencia» no molde): inventário com `+/−` e `sha1sum`, `git status` contra ele, build, harness, commit, push; (3) o Code não reescreve e não escreve em doc — gera o `index.html` e escreve o relatório; falhou, para e relata, e o chat corrige na árvore e atualiza a mesma WO; sem `/wrap`. As duas primeiras WOs só de documentação; código a partir da terceira, se elas passaram sem parar. A tabela da `i-N71` mede cada uma contra as dez anteriores. Um erro que chegue a um commit, ou duas paradas seguidas por conteúdo, suspende o piloto. No fim, a análise do resultado decide se a casa fica no método C e se o kit ganha a variante (M2).

**Por que esta WO ainda é na forma «edições».** A regra que ela troca — quem escreve cada documento — é a mesma que diz que o CEREBRO, as skills e o molde mudam por WO. Gravar a regra nova no método C seria usá-la antes de valer; e o dono por documento tinha de estar escrito antes da primeira WO de conferência, ou os dois escritores brigam (o risco que a análise apontou).

**Por que o `index.html` fica com o Code.** O chat não roda build no repo vivo — a réplica é o lugar dele —, e o `index.html` é gerado, não escrito: quem o gera é quem commita. O inventário traz os bytes e o `sha1sum` sem CR medidos na réplica, e o que o Code gerar tem de bater.

**O que o piloto mede que o satelite-web não mediu:** um verificador de 113 checks em vez de tsc + ESLint, e uma casa em que o Code também escrevia os docs. O caso que nenhuma das duas amostras tem — o projeto sem verificador — segue fora: é a condição de entrada da M2.

**Números** `[medido no disco e na réplica do HEAD 0549b16]`: Instruções da casa 7.199 → 7.636 caracteres (`len()` em UTF-8); harness 113/113, sem check novo; base do piloto, as dez WOs anteriores: 469 linhas em média.

## D-171 — A tabela de gatilhos segue o canal do documento com o Code, e o ritual em dois tempos no canal pasta

**Data:** 2026-10-28 · **WO:** 0146 (piloto do método C 3/10, a primeira de código) · **Origem:** `i-N74`, itens 1 e 2 — a `FK-BE` e a `FK-BF` do Mapoteca, lidas em 2026-10-27 e conferidas no `src/` da v1.132.0 · **Aplica:** `D-166` (com executor, a entrega remete ao canal) e o ritual em dois tempos da `D-157`.

**Decisão.** (1) Com o Code ligado, toda linha da tabela de gatilhos que manda «Entrega X.md completo» passa a «Atualiza X.md pelo canal do documento» (ou «de cada um», no plural), por uma função só (`gatilhoComCode`) aplicada às linhas da base e às dos nichos — 123 linhas nos 19 nichos —, e uma nota abaixo da tabela diz qual é o canal, nas palavras da seção «Ao final da conversa». Sem o Code a tabela não muda: sem executor, o arquivo inteiro é a única entrega. (2) No canal pasta, a linha «Início de turno» vira duas: «Abertura de conversa» (os arquivos de contexto) e «Início de TODO turno» (`git log` e `git status` com o Code, a listagem da pasta sem ele, e a pasta-pai). No mount, a linha fica como a `D-111` a fixou. (3) Os dois entram no `C111` como pares, com prova negativa na réplica: desligada cada troca, o par acusa nos 19 nichos.

**Por que sem análise.** Nenhum dos dois decide coisa nova: os dois lados novos já estavam decididos e registrados (`D-166`, o ritual em dois tempos da `D-157`); a WO só leva a tabela de gatilhos até eles. Foi a regra «mudança pequena vai direto a WO».

**Por que pelo gerador e não por troca no CANAL_PASTA.** A tabela da `D-167` é de trocas exatas e não sabe se o Code está ligado; a linha nova de todo turno depende disso (`git log` com o Code, a listagem da pasta sem ele). As duas regras vivem onde a tabela de gatilhos é montada.

**Fora:** o item 3 da `i-N74` (o manifesto dizer, por arquivo, «mudou desde a vX») — pede desenho e fica para a próxima análise de kit.

**Números** `[medido na réplica do HEAD db5b54f com os arquivos do chat por cima]`: `index.html` 938.573 → 940.470 bytes; `C111` 7 → 9 pares; harness 113/113, sem check novo. Corta a **v1.133.0** (`D-158`).

## D-172 — O manifesto do pacote conta e nomeia o que o pacote traz, e as skills do Code saem de uma lista só

**Data:** 2026-11-04 · **WO:** 0149 (piloto do método C 6/10, a segunda de código) · **Origem:** `i-N76`, item 1 — a seção de feedback do Cancioneiro, lida em 2026-10-31; o defeito medido por eles em três pacotes seguidos e conferido no pacote v1.133.0.

**Decisão.** (1) No `_UPDATE-MANIFEST.md`, a linha «Carimbo de versão» deixa de escrever um número e uma lista: os dois saem dos arquivos do pacote cujo conteúdo traz `Gerado pelo Kit de Contexto Universal v<versão>` — hoje cinco com o Code e um sem ele, com a frase no singular nesse caso. (2) As skills do kit do Code ficam numa lista só (`CODE_KIT_SKILLS`: `apply-wo`, `wrap`, `sondar`), que o `buildUpdatePack` usa para empacotar e o manifesto usa para escrever a nota «As skills do modo Code — …» e o marcador do `skills-do-nicho` («além de …»). (3) O `C113` confere as duas coisas nos 19 nichos, com o Code ligado e desligado, sem copiar a lista do gerador.

**Por que sem análise.** Conserto de prosa que mentia sobre o próprio pacote, sem decidir coisa nova: a regra do carimbo é a da `wo0103`/`D-158`; só o número e os nomes deixam de ser escritos à mão. Foi a regra «mudança pequena vai direto a WO».

**O que o Cancioneiro não mediu.** A mesma lista congelada estava em mais dois lugares: a nota do `skills-do-nicho` (que listava só `apply-wo` e `wrap` como skills do Code) e o marcador do modo, cujo sinal era existir em `.claude/skills/` algo «além de `apply-wo` e `wrap`» — com a `sondar` lá, o carimbo decidível (`wo0093`) levava um projeto com o Code a concluir que tinha skills do nicho ligadas. A raiz era a mesma: a `sondar` entrou no kit do Code (v1.127.0) e a prosa do manifesto não acompanhou.

**Números** `[medido na réplica do HEAD 4175091 com os arquivos do chat por cima; o harness em duas fatias, porque a VM do desktop tem 2 CPUs e 2,9 GB e o harness inteiro passa do limite de uma chamada]`: `index.html` 940.470 → 942.009 bytes; harness 113 → 114 checks; o `C113` leva ~0,3 s. Corta a **v1.134.0** (`D-158`).

## D-173 — O roteiro do dono vai no chat, no mesmo turno da WO; e o `.claude/` se confere em vez de se supor

**Data:** 2026-11-05 · **WO:** 0150 (piloto do método C 7/10, a terceira de código) · **Origem:** `i-N79` e `i-N78` — a leitura de 2026-11-05 do FrameMatch, do Lunoda, do PrintImposer e do GameDataHub, e o relato do dono.

**Decisão.** (1) O molde de WO diz que o roteiro do dono vai **no chat, no MESMO turno que entrega a WO** — nunca só dentro do arquivo da WO, nunca no turno seguinte —, e o **Estado** do roteiro nomeia a WO, não um hash que ainda não existe. O molde da casa recebe o mesmo texto; o `C43` cobra a cláusula nos dois. (2) As Instruções geradas com o Code pedem, na linha «WO nunca vai sozinha», o `/apply-wo` em bloco cercado e o roteiro no chat quando a WO muda o que se vê. (3) No CEREBRO, o `.claude/settings.json` no canal pasta é gravado no lugar quando a ponte grava, conferido na primeira vez (o chat relê o que gravou); a pasta-pai fica como saída quando não grava.

**Por que sem análise.** Causa medida no próprio texto do kit, conserto pequeno: (1) o molde dizia «vai para o fecho do chat», sem dizer qual, e pedia o commit no cabeçalho do roteiro — lido ao pé da letra, manda esperar o relatório; quatro projetos leram assim (o FrameMatch e o PrintImposer chegaram a escrever regra local, e o PrintImposer, ao se corrigir, escondeu o roteiro no arquivo da WO). (2) A linha das Instruções mostrava o comando inline, e é o exemplo relido a cada turno que vence a regra do CEREBRO. (3) A frase «a ponte não grava em `.claude/`» (`D-169`) veio de um relato só, do GameDataHub; três projetos mediram o contrário. A regra que importa — o executor não se autoconcede permissão — não depende da ponte e fica.

**Fora.** As Instruções da própria casa, que têm a mesma linha inline e já passam do teto do kit (7.636 caracteres): decidir o teto da casa antes, e mexer pede recolar no painel.

**Números** `[medido na réplica do HEAD 258e4f7 com os arquivos do chat por cima; o harness em duas fatias]`: harness 114/114 (sem check novo; o `C43` ganha uma cláusula). A linha das Instruções coube em 102 caracteres: o orçamento do modo Code (`C28`, 550) fica em **549** — a próxima frase do modo Code nas Instruções pede tirar outra antes. O `C105` barrou o `sha1sum` na frase do `.claude/`, que aparece também sem o Code. Corta a **v1.135.0** (`D-158`).

## D-174 — A casa fica no método C; a variante do kit espera mais dados

**Data:** 2026-11-09 · **WO:** 0155 · **Origem:** a análise `meta/analises/261109-ANALISE-fim-do-piloto-do-metodo-c.md` (wo0154), decidida pelo dono em 2026-11-09 · **Emenda:** a `D-170` (o piloto vira a forma da casa).

**Decisão.** (1) **A casa fica no método C (A1):** o chat grava na árvore tudo o que entra no commit, por troca exata de ocorrência única sobre o arquivo lido no turno, e a WO confere e publica. A forma «edições» fica como reserva para quando o chat não tiver a pasta. Voltar atrás, mesmo em parte, é decisão escrita. (2) **A variante do kit espera (M2b):** o dado que falta é o do projeto sem verificador — a Carreira, com dez WOs de conferência — e o do GameDataHub, cujas WOs de código passam de 1.000 linhas e que estuda o método do lado dele. Quando vier, a regra 1 é a troca exata. (3) **O achado vai ao Observatorio por carta do KCM** (a carta 01, na pasta-pai dele): o recuo de 28/10 não está em decisão nenhuma, e a troca exata tira a razão dele.

**Números** `[medido na tabela da i-N71 e nos relatórios]`: dez WOs, nenhuma parada e nenhum erro no commit; 60 linhas por WO em média contra 469 da base; os quatro erros do chat no piloto, pegos pelo harness na réplica antes de a WO existir.

## D-175 — Todo arquivo que a tabela de gatilhos e os prompts citam existe no nicho

**Data:** 2026-11-11 · **WO:** 0160 · **Origem:** a `i-N84`, item 2 (Album-Referencias, `music`) e a `i-N88`, item 1 (carta 01 do Negócios e Licitações, o primeiro uso real do `business`).

**Decisão.** (1) A linha de abertura da tabela de gatilhos («Início de turno», ou «Abertura de conversa» no canal pasta) lê o **documento-âncora do nicho**, calculado como o do ritual logo acima — `anchorDoc` ou o primeiro arquivo `CONTEXT|PROJETO|JOGO|…` —, e não mais `CONTEXT.md` fixo; sem âncora, só CEREBRO e STATUS. (2) O `business` ganha o `PLANO.md` **opcional**, porque o gatilho e o prompt J já o prometiam e o tipo de saída «Plano de ação» existe no construtor; a alternativa (tirar o gatilho) apagaria uma saída que o nicho oferece. (3) O **`C114`** confere, nos 19 nichos e em três modos, que todo `X.md` citado na tabela de gatilhos e nos prompts existe nos arquivos do nicho ou na camada universal — a família do defeito, não as duas instâncias.

**Números** `[medido na réplica do HEAD 555cea0 com os arquivos do chat por cima; o harness em três fatias]`: antes, 16 dos 19 nichos citavam `CONTEXT.md` sem tê-lo, e o `business` citava `PLANO.md` em dois lugares; depois, 2.659 citações conferidas, nenhuma fora. Duas provas negativas (o conserto da linha desfeito; o `PLANO.md` removido), as duas vermelhas. O `C107` barrou o papel curto do arquivo novo com 56 caracteres (teto 45). `index.html` 942.495 → 944.149 bytes; harness 115/115. Corta a **v1.136.0** (`D-158`).

## D-176 — O que o gerador não sabe não sai como placeholder de preencher

**Data:** 2026-11-12 · **WO:** 0162 · **Origem:** a `i-N88`, item 2 (Negócios e Licitações) e a `i-N84`, item 1 (Album-Referencias): dois projetos reais com as Instruções abrindo em `# Projeto: [NOME]`.

**Decisão.** (1) Sem o nome do projeto, o gerador **diz o que sabe** em vez de deixar um marcador: o título das Instruções é `# Projeto — <domínio>` e o do `CLAUDE.md`, `# Guia para o Claude Code`. Com nome, nada muda. (2) Idioma «Outro» vira «Respostas no idioma do projeto — escreva qual aqui»: o kit não sabe qual é, e a frase diz isso em português correto. (3) **Nicho sem código não recebe build de exemplo:** fora de `dev`, `game` e `custom`, o `CLAUDE.md` diz «projeto só de documentos, a validação é o `git diff`»; nos três, a linha de exemplo ganha a ressalva de apagá-la se o projeto for só de documentos. A classificação é por nicho, não por pergunta nova ao dono — o `custom` e o `game` ficam do lado do código porque podem tê-lo. (4) O **`C115`** guarda os três, nos dois sentidos (sem nome nada vaza; com nome ele aparece).

**Números** `[medido na réplica do HEAD e2800b4 com os arquivos do chat por cima]`: 16 nichos passam a validar pelo `git diff`; quatro provas negativas, cada uma vermelha com o seu conserto desfeito. Harness 116/116. Corta a **v1.137.0** (`D-158`).

## D-177 — `narrative` e `game` pelo que os projetos parados ensinaram (a análise 261112)

**Data:** 2026-11-14 · **WO:** 0163 (a WO A) e a seguinte (a WO B) · **Origem:** a análise `meta/analises/261112-ANALISE-narrative-e-game.md`, decidida pelo dono em 2026-11-14 («1 como recomendado, 2 (b), 3 (b)»), sobre a `i-N83`, a `i-N86` e a `i-N87`.

**Decisão.** (1) **WO A, nesta:** o gatilho da sessão de concepção e as amostras de voz NÃO aprovadas no `narrative`; as invariantes de feel no MECANICAS do `game`, com gatilho, no padrão da «Lista de invariantes» que o `narrative` já tem; **um lugar só numera decisão** — os quatro moldes que abriam `### DEC-[N]` ao lado do DECISIONS (MECANICAS, ENREDO, ARRANJO, CAMPANHA) passam a índice; e o IDEAS dos 19 nichos termina numa marca de fim, com a regra «acréscimo entra sob o título da seção certa». O `C116` guarda as cinco. (2) **WO B, na próxima:** a **incubadora** como arquivo opcional e regra (N1 (b): `PREMISSAS.md` no `narrative`, `PROTOTIPOS.md` no `game`; os arquivos da obra ficam no molde até a escolha) e o **escopo que vence a entrega** como cláusula universal do princípio do pedido composto (N3 (b): a restrição vence, e o conflito é dito). (3) **Adiados, com o gatilho da análise:** o ambiente da engine (N7, para a ideia do Custom de jogo, `i11`), `narrative` + `animation` (N8: a IA de produção vai para a `i-N25`, terceira voz) e os itens do My Little Lady (N10, conferir no pacote quando o projeto reativar).

**Números** `[medido na réplica do HEAD fb19c6d com os arquivos do chat por cima]`: o relato era de um projeto em cada item, e duas famílias saíram maiores — `DEC-[N]` fora do DECISIONS em 4 nichos, e o IDEAS terminando na seção de feedback nos 19. Quatro provas negativas do `C116`, as quatro vermelhas; o `C114` passa com os gatilhos novos (2.674 citações). `index.html` 945.254 → 947.754 bytes; harness 117/117. Corta a **v1.138.0** (`D-158`).

## D-178 — Três defeitos pequenos do toolchain: a seção do ASU só com o ASU, o log por dia no README, e a parada que grava o relatório

**Data:** 2026-11-14 · **WO:** 0166 · **Origem:** a `i-N91`, itens 1 a 3 (a área Arquiteturas: o CDC e o ClearDrop, lidos pela primeira vez em 14/11), com a `i-N80` (FrameMatch, Lunoda, PrintImposer) no item 1.

**Decisão.** (1) Sem o ASU, o IDEAS sai sem «Feedback para o ASU»; o corte é feito no `effectiveFiles`, por onde passa todo download, e não nos moldes — o molde guarda a seção para quando o modo for ligado, e a marca de fim (`D-177`) fica. (2) O README do pacote diz log por dia. (3) A skill `apply-wo` gerada manda a parada gravar o relatório em arquivo antes do menu. O `C118` guarda os três; o `C31` passa a exigir a seção do ASU só com o modo ligado.

**Números** `[medido na réplica do HEAD d0f9237 com os arquivos do chat por cima]`: cinco projetos apagavam a seção à mão; três provas negativas, as três vermelhas; o primeiro corte deixava uma linha em branco dobrada, e o próprio `C118` acusou na réplica, antes da WO. `index.html` 951.343 → 952.264 bytes; harness 119/119. Corta a **v1.140.0** (`D-158`).

## D-179 — Música gerada por IA: o Suno entra no nicho Música, copiado do Cancioneiro, por uma variante ligada a um campo

**Data:** 2026-11-14 · **WO:** 0167 · **Origem:** a análise `meta/analises/261114-ANALISE-musica-gerada-por-ia.md`, decidida pelo dono em 2026-11-14 com a recomendação do Cancioneiro (carta 04 dele: «B; dois valores; as skills copiadas com carimbo»), sobre a `i-N25` e a `i-N84`, item 1.

**Decisão.** (1) **Opção B:** um campo «Produção» no nicho Música, com **dois valores** — Tocada · Gerada por IA (Suno). «As duas» entra quando um projeto real pedir: a DAW preenchida mais o Suno ligado já cobre o caso. (2) **A fonte das regras do Suno é o Cancioneiro** (a DEC-027 dele): o kit copia **byte a byte** a Parte 1 e a Parte 2 do `BLOCO-SUNO.md`, as skills `macetes-suno` e `revisar-faixa` e o prompt-modelo do JSON, cada um com o **carimbo de origem** (commit, data e sha1 do texto). Mudança de limite, de campo ou de regra chega por carta do Cancioneiro e vira WO do KCM, com o carimbo novo; o KCM não escreve regra do Suno do lado dele. (3) Do lado do KCM ficam só o que é molde do nicho: o FAIXAS e o LOG-TEMPLATE com o Suno, o gatilho do relato do dono e o prompt da faixa — que **não pede fórmula de referência** (acervo do dono, DEC-038 do Cancioneiro). (4) **O mecanismo é genérico:** `variantes` no módulo do nicho e `nicheEfetivo` no gerador, aplicado na hora da geração; serve à IA de produção de outros nichos (o `animation`, `i-N83`). (5) **O modo Code não é exigido** pelo Suno: o projeto sem código fica sem ele.

**Números** `[medido na réplica do HEAD e7486cc com os arquivos do chat por cima]`: com o Suno, as Instruções do Música ficam em 5.580 / 6.129 / 6.501 caracteres (padrão / Code / Code + ASU); os quatro sha1 dos carimbos são os do `sha1sum` dos arquivos no repo do Cancioneiro (`110e0ba`). Três provas negativas do `C119`, as três vermelhas. O harness inteiro achou o que os checks avulsos não viram: o `C15` acusou `meta/specs/` dentro do prompt-modelo copiado (uma spec do próprio Cancioneiro); ele passa a contar só fora das cópias, e a prova negativa na prosa do kit segue vermelha. `index.html` 952.264 → 989.147 bytes (as cópias somam ~25 KB); harness 120/120. Corta a **v1.141.0** (`D-158`).

## D-180 — A fusão do CEREBRO e das Instruções parte do pacote: base do kit, transplante do projeto, inventário do corte

**Data:** 2026-11-15 · **WO:** 0169 · **Origem:** a leitura do update do got-legends (`i-N92`), pedida pelo dono em 2026-11-14, e a pergunta dele em 2026-11-15: «o got não deveria ter copiado o cerebro do pacote e substituído o dele, e só pegado as coisas pertencentes a ele? Em todos os outros projetos optaram por esse caminho» `[relatado pelo dono]`.

**Decisão.** (1) Nos dois arquivos de natureza `fusao`, **a base é o arquivo do pacote**: o projeto transplanta para ele o que é seu — a seção «Técnicas específicas deste projeto», seção sem par no pacote, regra local com DEC, colisão já julgada. (2) **Antes de gravar, o inventário** ao usuário: o que foi transplantado, o que do vivo ficou de fora, e toda linha do pacote que falta no resultado, com o motivo; o usuário decide. (3) Nas Instruções, o que sai para caber no teto sai do transplante, nunca de uma regra do pacote. (4) A regra «template genérico não substitui `meta/` especializado» ganha a exceção escrita: o CEREBRO é `fusao`. Vale no prompt do update, no manifesto e no CEREBRO gerado.

**Por quê.** O kit dizia «compare e proponha o merge» sem dizer de onde partir. O got-legends partiu do vivo (v1.73 fundido com v1.87 e v1.90) e enxertou o v1.138 em fatias: 13 turnos, duas WOs, e a terceira fatia planejava 50 blocos de um CEREBRO de 104 KB sobre um vivo de 55 KB — o merge só soma. Na fusão das Instruções, a linha `Git só leitura (GIT_OPTIONAL_LOCKS=0)` do pacote (linha 10) se perdeu sem que nada a listasse, e o turno seguinte rodou `git add` pelo chat. Partindo do pacote, a linha revogada some sozinha e a linha nova chega sozinha; o trabalho do projeto fica no que é dele, que é menor e ele conhece. E o próprio CEREBRO gerado já dizia, na seção «Técnicas específicas», que tudo fora dela é substituído quando o kit evolui: o texto do update contradizia o arquivo que ele atualiza. **O contrário, registrado:** partir do pacote arrisca perder regra local que o projeto não reconhece como sua; é por isso que o inventário vem antes da gravação, e o que do vivo fica de fora é decisão do usuário, não do chat.

**Números** `[medido na réplica do HEAD 21de81c com os arquivos do chat por cima]`: `C120` novo, três provas negativas vermelhas (a frase do prompt, o corte no manifesto, a exceção no CEREBRO); teto das Instruções inalterado (o texto novo não passa por `buildInstr`); `index.html` 989.147 → 990.805 bytes; harness 121/121. Corta a **v1.142.0** (`D-158`).

## D-181 — O protocolo do kit: as permissões que as skills pedem, o git sem lock no update, a sobra de modo só sem artefato, e o índice do CEREBRO

**Data:** 2026-11-15 · **WO:** 0172 · **Origem:** a análise `meta/analises/261115-ANALISE-o-nicho-dev.md` (a WO A: V4, V5, V6 (b), V7 (b)), aceita pelo dono como recomendada em 2026-11-15 («aceito as decisões como você recomendar»), sobre as `i-N92` e `i-N93`.

**Decisão.** (1) O `settings.json` do kit do Code libera **todo comando de leitura que as skills e o molde de WO mandam rodar** — a lista sai das próprias skills, e o `C121` a recalcula; o `git stash` fica de fora de propósito (muda a árvore e deve pedir aprovação). (2) O prompt do update roda o git com `GIT_OPTIONAL_LOCKS=0`, com a razão escrita. (3) **Sobra de modo só sem artefato:** marcador presente e modo `nao` é sobra, salvo se o projeto ainda usa o modo (os artefatos dele no repositório); com artefato, pergunta ao dono. (4) O prompt nomeia três coisas que o update atrasado esquece: o STATUS que mente no topo, o update que não fecha com os dois `fusao`, e as sobras de ferramenta fora do repositório. (5) **O CEREBRO abre com o índice das próprias seções**, gerado do texto, nunca escrito à mão. **Adiado:** o enxugamento do CEREBRO (V6 (c)), até a terceira voz ou 110 KB no `dev`.

**Por quê.** (1) o EditX acrescentou o `date` à mão porque cada relatório pedia aprovação; as skills mandam rodar doze comandos e oito faltavam no `allow`, não dois (o `git show` entrou junto, de leitura) — medir a família antes da instância. (2) o got-legends rodou `git add` pelo chat, e o prompt do update era o primeiro git da conversa, antes do CEREBRO novo. (3) o fileview: o pacote com `ASU nao` mandava apagar a seção do ASU de um projeto que ainda tinha quatro instruções `.yaml` — erro irreversível, que o arquivo sozinho não decide. (5) três projetos com o CEREBRO de 105 a 112 KB; um índice deixa ler por seção e comparar por seção no update. **O contrário, registrado:** o `allow` maior reduz as aprovações também para comandos inocentes que o dono talvez quisesse ver — os nove que entram são de leitura; nenhum escreve.

**Números** `[medido na réplica do HEAD 66b4faa com os arquivos do chat por cima]`: o CEREBRO do `dev` com o Code, 104.022 → 105.646 bytes (24 seções no índice; três `## ` dentro de bloco de código, fora dele); teto das Instruções inalterado; `index.html` 990.805 → 993.391 bytes; harness 122/122. O harness inteiro pegou o que o check novo não via: o `G4` vermelho pela primeira redação, que citava o HUB no CEREBRO sem o modo grupo. Corta a **v1.143.0** (`D-158`).

## D-182 — O nicho `dev`: a rede de cada projeto e o alvo que não roda, o SETUP para o humano, três gatilhos e quatro lugares

**Data:** 2026-11-16 · **WO:** 0173 · **Origem:** a WO B da análise `meta/analises/261115-ANALISE-o-nicho-dev.md` (V1, V2, V3, V8, V9), aceita pelo dono como recomendada em 2026-11-15, sobre as `i-N89`, `i-N90`, `i-N92` e `i-N93`.

**Decisão.** (1) **A rede deste projeto** no CEREBRO do `dev`, e «Build e validação» no CONTEXT: o projeto declara a sua rede; quando o alvo não roda no ambiente do chat, o assistente constrói o que roda e diz o que ficou sem verificar; quando a máquina do dono não compila, é ambiente, e trocar de stack é DEC. As técnicas (núcleo separado da tela, espelho executável com paridade, checagem de sintaxe e de nomes) entram como exemplos, não como receita: cinco projetos, cinco linguagens. (2) **README e LICENSE:** o README é do projeto; a licença, quem escolhe é o dono. (3) **`SETUP.md` opcional**, fora do ritual de leitura, desligado no fecho. (4) **Três gatilhos:** o traceback colado sem descrição; o projeto existente com os documentos no molde; a fórmula em dois módulos. (5) O LOG com «Entregas»; o HISTORY também para a pesquisa da partida; o `.claude/settings.local.json` no `.gitignore` gerado quando o Code está ligado — em todos os nichos, porque o `.gitignore` gerado é um só.

**Por quê.** Cinco projetos `dev` inventaram, cada um, como verificar quando o alvo não roda (PixelForge, PixelStudio, OAI, Vectorforge, EditX), e o `src/` não tinha uma palavra sobre isso; dois Tauri pararam pela máquina do dono (MSVC, WDAC); três projetos criaram o seu guia de ambiente. O `dev` tinha três gatilhos para vinte e seis projetos. **O contrário, registrado:** o CEREBRO do `dev` com o Code chega a 108.336 bytes, perto dos 110 KB que a `D-181` deixou como gatilho do enxugamento; a próxima seção que entrar no `dev` dispara a análise do peso.

**Números** `[medido na réplica do HEAD b3a4fb0 com os arquivos do chat por cima]`: as Instruções do `dev` com o Code, 5.305 → 5.456 caracteres (o SETUP na lista de arquivos); o pior nicho segue em 5.985/6.900; o CEREBRO do `dev` com o Code, 105.646 → 108.336 bytes; cinco provas negativas do `C122`, vermelhas; o `C107` pegou os papéis curtos do SETUP e do HISTORY acima de 45 caracteres, antes da WO. `index.html` 993.391 → 998.133 bytes; harness 123/123. Corta a **v1.144.0** (`D-158`).

## D-183 — O Suno na leva 2 do Cancioneiro: a cópia sai do commit deles, e o pacote passa a quatro skills

**Data:** 2026-11-16 · **WO:** 0174 · **Origem:** as cartas 05 (15/11) e 06 (16/11) do Cancioneiro e o pedido do dono em 2026-11-16 («faça a WO da cópia do Cancioneiro (cartas 05 e 06)»); a `D-179` (mudança chega por carta e vira WO do KCM, com o carimbo novo).

**Decisão.** (1) A cópia da variante Suno passa do `110e0ba` ao `94235bd` do Cancioneiro: a Parte 2 do `BLOCO-SUNO.md`, a `macetes-suno` e a `revisar-faixa` com o carimbo novo, e as skills `escrever-letra-suno` e `conceber-album` entram no `skillsPack` (quatro). (2) **A cópia sai do commit, não da árvore do vizinho:** o texto é lido com `git show <commit>:<caminho>`, e o carimbo traz esse commit. Na hora da cópia, a árvore do Cancioneiro já tinha a `macetes-suno` mudada pela WO 0045 deles, sem commit — copiar o disco carimbaria um texto que não existe em commit nenhum. (3) O script da cópia confere o que não deve mudar (a Parte 1 e o prompt-modelo iguais nos dois commits) antes de trocar; o `gatilho` das skills novas é texto do KCM (a coluna «Aciona quando» do CEREBRO), a `description` é a do próprio arquivo copiado. (4) A carta 07 vira outra cópia, quando a 0045 commitar.

**Números** `[medido na réplica do HEAD 91a4a99 com os arquivos do chat por cima]`: os sha1 dos textos copiados — Parte 2 `aee74ce`, `macetes-suno` `f6fce0a`, `revisar-faixa` `9bed970`, `escrever-letra-suno` `7399869`, `conceber-album` `1128d15` — conferem com o `sha1sum` dos arquivos no commit deles; as Instruções do Música com o Suno seguem em 5.580 / 6.129 / 6.501; `index.html` 998.133 → 1.015.096 bytes (as duas skills novas somam ~17 KB); harness 123/123. Corta a **v1.145.0** (`D-158`).

## D-184 — As chaves do KCM no navegador: prefixo próprio, migração pelo nome exato, e esquecer só o que é do KCM

**Data:** 2026-11-17 · **WO:** 0179 · **Origem:** a carta 02 do Cancioneiro (2026-11-05), em que uma sonda no Chrome do dono, por `file://`, listou as chaves do armazenamento que todas as páginas locais dividem; a `i-N81`; o pedido do dono em 2026-11-17 («siga com a i-N81»).

**Decisão.** (1) As cinco chaves do KCM no `localStorage` passam do prefixo `kit-` ao `kcm:` (`kcm:niche`, `kcm:state:<nicho>`, `kcm:custom-presets`, `kcm:custom-current`, `kcm:hub-v1`). (2) **Migração na abertura, uma vez:** `migrateKcmStorage()` percorre a lista exata das chaves antigas — as quatro fixas e uma `kit-state-<id>` por nicho de `NICHES` —, copia o valor para a nova só se a nova não existir, e apaga a antiga; rodar de novo não acha nada. (3) **Esquecer:** um botão na engrenagem («Neste navegador») confirma, chama `forgetKcmStorage()` — que apaga só as chaves de `kcmStorageKeys()` — e recarrega. (4) **A regra de toda limpeza:** nunca o `clear()` do armazenamento, nunca laço por índice ou prefixo (`localStorage.key`); só a lista do que o KCM escreveu. O `C123` cobra as quatro.

**Por quê.** No `file://` o armazenamento é de todas as páginas locais do navegador (o Cancioneiro mediu 5,2 milhões de caracteres nele, com chaves de outras ferramentas). `kit-` é um prefixo que outra página pode usar; uma limpeza por prefixo largo, ou um `clear()`, apagaria o que não é do KCM. E um estado por nicho aberto ficava para sempre, sem saída para o usuário.

**Fora do escopo.** O estado de um nicho que deixar de existir em `NICHES` não migra nem é esquecido (a lista sai de `NICHES`); hoje nenhum nicho saiu. Mudar o formato do que é guardado.

**Números** `[medido na réplica do HEAD 1e89866 com os arquivos do chat por cima]`: `index.html` 1.015.580 → 1.017.868 bytes; harness 123/123 → 124/124; o `C123` verde, com cinco provas negativas vermelhas e restauradas (conferido por `cmp`). O primeiro rascunho do comentário no código citava a chamada proibida, e o `C123` o barrou: a regra vive no texto sem a chamada literal. Corta a **v1.147.0** (`D-158`).

## D-185 — A leva de novembro: três WOs, o processo comercial no Design Visual e no Cliente, e o enxugamento do CEREBRO depois, com teto de base

**Data:** 2026-11-18 · **WO:** 0182 (a primeira das três) · **Origem:** a análise `meta/analises/261117-ANALISE-a-leva-de-novembro.md`, decidida pelo dono em 2026-11-17 (KCM 28) com as três respostas recomendadas.

**Decisão.** (1) **Três WOs de código**, uma frente cada: a WO A (K1, o trabalho por encomenda), a WO B (K2, o update atrasado e o Status do DECISIONS) e a WO C (K4, por nicho, com dado real). A K3 (o resto do `dev`) e a K5 esperam a segunda voz ou o gatilho delas. (2) **O processo comercial entra no Design Visual e no Cliente:** no `design`, um `PROCESSO.md` **opcional**, enxuto e que escala com o trabalho, com o valor aceito por escrito como porta própria; no `client`, que já registrava o combinado por escrito, o valor como acordo à parte do escopo. O `marketing` espera um projeto que trabalhe para cliente de fora; o `business` não é trabalho por encomenda. (3) **O gatilho do enxugamento da `D-181` se dá por cumprido pela família:** o `narrative` com o Code passa de 110 KB. O enxugamento abre numa análise própria depois da WO C; até lá, **a leva cresce a base do CEREBRO no máximo 1,5 KB**, medido na réplica, e cada WO declara o quanto. (4) Na WO A, cinco linhas da base: a proposta do assistente marcada, nome de pasta sem dado pessoal e o código com o nome dele, em todo nicho; o insumo permanente fora do «Arquivar / Manter» e a permissão que expira, só no canal pasta.

**Por quê.** (2) duas vozes sem combinar — o primeiro cardápio do dono escreveu as portas, e o projeto novo as reusou —, e a falta delas custou horas não pagas; a prática de fora confirma o aceite escrito do valor e o conteúdo antes da diagramação, e traz o contraponto: o processo tem de caber no tamanho do trabalho, por isso o molde é opcional e diz que escala. (3) a regra de 15/11 mediu a instância (`dev`); a família mostra que o peso é da base: o `custom`, com dois arquivos, gera 95 KB. Enxugar junto de conteúdo novo misturaria as duas medidas. (4) a marca da proposta do assistente é a segunda voz, em nicho diferente (o VOZ provisório do `narrative`, `D-177`).

**O contrário, registrado.** Crescer a base antes de enxugá-la: as linhas novas foram para seções que o enxugamento não deve cortar (Idioma, privacidade, Canal do chat, Medição delegada), e o teto de 1,5 KB limita o desperdício.

**Números** `[medido na réplica do HEAD 9f5bd20 com os arquivos do chat por cima]`: `index.html` 1.017.868 → 1.024.270 bytes; harness 124/124 → 125/125; a base +940 bytes (o CEREBRO do `custom` 95.156 → 96.096; do `design` 99.948 → 101.911; do `narrative` com o Code 114.821 → 115.761); Instruções do `design` 4.986 → 5.242 de 6.900, as do `client` sem mudança; `C28` sem mudança (padrão 5.985/6.900, +Code 549/550). O `C124` com duas provas negativas, vermelhas e restauradas. Corta a **v1.148.0** (`D-158`).

## D-186 — Um conjunto de Status no DECISIONS, a FIX que fica, a resposta esperada no manifesto, a cerca de quatro crases e o prompt C que não preenche molde

**Data:** 2026-11-18 · **WO:** 0183 · **Origem:** a WO B da análise `meta/analises/261117-ANALISE-a-leva-de-novembro.md` (a frente K2), dentro da `D-185`.

**Decisão.** (1) **Um conjunto só de Status** — `aceita · aceita — emendada por DEC-X · substituída por DEC-X · resolvida · aberta` — na regra de higiene do CEREBRO e nos 18 moldes de DECISIONS. Eram três: o da higiene, `aceita | superada por DEC-X` em 13 nichos e `ativa | revista por DEC-X` em 4; o `career` não tinha Status. A higiene arquiva a decisão substituída e o evento fechado, e **a FIX fica enquanto a lição valer**; entrada antiga sem Status não se reescreve. Par novo no `C111`. (2) O manifesto do pacote ganha a coluna **«Resposta esperada»**, derivada do arquivo: fundir (CEREBRO, Instruções); guardar até a pasta nascer (modelo em espera); fica o vivo (os `meta/` do nicho); comparar e adotar o novo sem apagar o que o projeto especializou (moldes, skills, `CLAUDE.md`, ignores). É o ponto de partida do merge, não a decisão. (3) Com o Code, o prompt do update manda **instalar as skills do pacote antes de aplicar qualquer WO**. (4) O molde de WO usa **cerca de quatro crases** nos blocos de âncora e de texto novo, e a skill `apply-wo` delimita por ela. (5) O **prompt C** (projeto do zero) não manda preencher molde nem opcional: os moldes se copiam como estão, os opcionais nascem só se o projeto já os usa.

**Por quê.** (1) três vizinhos (Mapoteca, satelite-web, FrameMatch) e o KCM, que achou os outros dois conjuntos; lida ao pé da letra, a regra antiga tirava do vivo as FIX cuja lição é o conteúdo. (2) três vizinhos pediram um manifesto que diga mais por arquivo; a resposta segue a regra do prompt — template genérico nunca substitui arquivo vivo refinado. (3) o PrintImposer: a WO de migração dependia da skill que ela mesma criava. (4) o Cancioneiro: duas WOs pararam com título dentro do texto novo. (5) o Observatório e o CDC leram o `SPEC.md` como documento a preencher; o `SPEC.md` já se declarava modelo, mas o prompt C mandava preenchê-lo, e também o `LOG-TEMPLATE.md` e todo opcional.

**Fora do escopo.** O «mudou desde a vX» por arquivo (`i-N74` item 3): pede uma tabela permanente, com check próprio — análise à parte. O molde de WO da casa segue na forma conferência, sem blocos de edição.

**Números** `[medido na réplica do HEAD 2c34828 com os arquivos do chat por cima]`: `index.html` 1.024.270 → 1.027.747 bytes; harness 125/125 → 126/126; a base +226 bytes (o `custom` 96.096 → 96.322; na leva, 1.166 dos 1.500); Instruções e `C28` sem mudança. O `C125` com duas provas negativas, vermelhas e restauradas. Corta a **v1.149.0** (`D-158`).

## D-187 — O custom composto cabe no teto: o curto atravessa a composição e o custom encolhe por níveis; e três nichos com dado de campo

**Data:** 2026-11-18 · **WO:** 0184 · **Origem:** a WO C da análise `meta/analises/261117-ANALISE-a-leva-de-novembro.md` (a frente K4), dentro da `D-185`, e a `i-N98` (o Cinzeiro), que o dono pediu para incluir («escreva a WO C, com o teto do custom incluído», 2026-11-18).

**Decisão.** (1) **A composição de nichos preserva o que as Instruções usam:** o papel curto dos arquivos e dos comportamentos e a marca «só no CEREBRO» das convenções atravessam `composeFromNiches`, `toPreset`, `fromPreset` e `mergeCustom`; as saídas se juntam pelo nome do arquivo, não pelo rótulo inteiro. (2) **O custom — só ele — encolhe por níveis** quando as Instruções passam do teto (o do padrão, ou o dos modos se algum estiver ligado): nível 1, as convenções viram um ponteiro para a seção «Convenções» do CEREBRO; nível 2, os comportamentos do nicho e as saídas ficam só com o nome; nível 3, os arquivos ficam só com o nome. O detalhe de tudo segue no CEREBRO. Nicho pronto nunca encolhe: o teto dele segue cobrado pelo `C28`. (3) **Negócios:** o `MODELO-FINANCEIRO.md` traz um bloco de métricas por tipo de negócio (startup, varejo, B2G), o prompt H usa o bloco certo; os tipos ganham varejo físico e B2G, as lentes ganham ciclo financeiro e ABC × PQR, o Escopo ganha «Vários», e o valor legal vem com data de vigência e fonte. (4) **Companion:** «o que se perde se não for feito agora» no `ARMADILHAS.md`, e a rota abre por ele. (5) **Carreira:** a primeira conversa pede o currículo atual antes de perguntar a trajetória.

**Por quê.** (1, 2) o Cinzeiro gerou um custom de quatro nichos com Instruções de 16.386 caracteres, 2,4 vezes o teto; medido na réplica: os campos curtos chegavam 0 de 30, as convenções sem a marca, o STATUS quatro vezes nas saídas. Só preservar o curto deixava 11.652; a compactação por níveis fecha o resto. O harness media o custom só vazio. (3) o Negócios e Licitações calculou com dado real e decidiu por métricas que o molde de startup não tinha (a resposta à carta 02). (4) o coral-island perdeu o ano 1 por conteúdo de estação que nenhum guia avisou. (5) a Carreira gastou quatro conversas perguntando o que o currículo respondia.

**Fora do escopo.** O repositório com várias áreas em subpastas (`i-N98` item 2) e o aviso de modo trocado entre pacotes (item 3). Composto de sete ou mais nichos pesados ainda pode passar do teto (todos os 18 juntos: 10.337); o contador da interface fica vermelho.

**Números** `[medido na réplica do HEAD dbeb79f com os arquivos do chat por cima]`: `index.html` 1.027.747 → 1.033.113 bytes; harness 126/126 → 127/127; o composto do Cinzeiro 16.358 → 6.117 caracteres (com o Code, 6.666); as 57 composições de 2 a 6 dos seis nichos mais pesados até 6.883/6.900 sem o Code e 7.564/7.600 com ele; as Instruções do `business` 4.581 → 4.710; a base do CEREBRO sem mudança; `C28` sem mudança. O `C126` com duas provas negativas, vermelhas e restauradas. Corta a **v1.150.0** (`D-158`).

## D-188 — O enxugamento do CEREBRO: o GUIA-DO-KIT.md, arquivo do kit lido quando um gatilho pede, em duas WOs e com teto

**Data:** 2026-11-18 · **WO:** 0185 (a primeira das duas) · **Origem:** a análise `meta/analises/261118-ANALISE-o-enxugamento-do-cerebro.md`, decidida pelo dono em 2026-11-18 (KCM 29) como recomendada: «E1 + E2 + teto em duas WOs, o GUIA-DO-KIT.md com natureza do-kit, a Medição delegada fica, e a WO B espera dois eventos de vizinho» `[relatado pelo dono]`; antes, a pergunta do handoff, respondida no chat: o enxugamento pode mover texto para fora do CEREBRO.

**Decisão.** (1) **Nasce `meta/GUIA-DO-KIT.md`:** o que tem gatilho observável sai do CEREBRO para ele, com o texto igual. Nesta WO: «Ao receber um template-update do KCM» (no CEREBRO fica uma seção-ponteiro com o essencial: nunca sobrescrever o vivo por template vazio, a fusão parte do pacote, o GUIA do pacote substitui o seu), «Transferência — canal de reserva» (só no canal pasta, com quatro linhas no CEREBRO; no mount ela é o canal e fica inteira), «Sonda e exploração» e «Correspondência entre projetos». (2) **O CEREBRO aponta cada seção pelo nome:** as linhas da medição e da carta na tabela de gatilhos, as duas seções-ponteiro e uma linha no índice do topo. As Instruções não mudam: o incremento do Code está em 549/550. (3) **Natureza nova no pacote, `do-kit`:** o update troca o GUIA inteiro, sem fusão; a linha própria do projeto vai para «Técnicas específicas deste projeto», no CEREBRO; o manifesto e o prompt avisam que as seções movidas aparecem no inventário da `D-180` como «do vivo ficou de fora» e não voltam pelo transplante. (4) **A WO B** — o «como» da Análise antes do compromisso e do Refino das Instruções, e o teto da base, calibrado no resultado — espera **dois eventos de vizinho** conferidos pelo livro de leitura com o GUIA aberto (uma carta respondida, uma sonda escrita, um update fundido depois da v1.151.0); dois eventos com o GUIA ignorado a suspendem e voltam a decisão ao dono. (5) **A Medição delegada fica no CEREBRO** (`D-185`). (6) No harness, check que procura frase de seção movida lê o CEREBRO e o GUIA juntos: muda a fonte, nunca a asserção.

**Por quê.** O CEREBRO é lido inteiro na abertura de toda conversa e não tinha teto: o do `design` foi de 33.468 bytes (v1.70.0, 15/07) a 102.137 (v1.150.0). Quatro vozes sem combinar (o fileview, o got-legends, o cardápio, o Cinzeiro). De fora: a documentação do Claude Code diz que arquivo de memória maior reduz a aderência, e o estudo da ETH Zurich (ICLR 2026) mediu que exigência desnecessária em arquivo de contexto baixa a taxa de sucesso. O contrário, também de fora, decidiu a forma: a Vercel mediu skills não chamadas em 56% dos casos e um índice sempre presente a 100% — por isso só sai o que tem gatilho que se vê, o mapa fica no CEREBRO, e a seção cujo gatilho é juízo (a Análise, o Refino) espera a medida de campo. Mover em vez de encurtar: o texto não se repete ao pé da letra (101 de 16.485 trechos de sete palavras), então encurtar seria reescrever regra — o mais caro e o que mais perde calado. E um quarto do CEREBRO deixa de ser `fusao`: o merge à mão de cada update encolhe junto.

**O contrário, registrado.** Arquivo lido sob demanda pode não ser aberto quando o gatilho dispara, e o CEREBRO curto perde o «já li» da abertura. A WO B só sai com a medida de campo a favor. Na seção do update, a análise previa deixar o resto só no prompt e no manifesto; a WO o levou inteiro ao GUIA — nada se apaga, e os checks mudam de fonte em vez de perder a frase.

**Fora do escopo.** O painel de saída da interface copia e baixa só o CEREBRO e as Instruções; o GUIA vai nos downloads de todos os arquivos, no ZIP e no pacote de update (`i-N99`). O CEREBRO da casa (`meta/CEREBRO.md`, escrito à mão): o `C43` passa a conferir o lado gerado no CEREBRO e no GUIA juntos.

**Números** `[medido na réplica do HEAD 34f3494 com os arquivos do chat por cima]`: o CEREBRO do `design` no canal pasta 102.137 → 82.544 bytes, o GUIA dele 22.839; o do `custom` padrão 96.322 → 76.729; a pior configuração 115.987 (`narrative`, pasta + Code) → 97.978 (`narrative`, mount + Code); `index.html` 1.033.113 → 1.039.463 bytes; harness 127/127 → 128/128; Instruções e `C28` sem mudança. O `C127` com três provas negativas, vermelhas e restauradas (a sonda de volta ao CEREBRO; o gatilho da carta sem o ponteiro; o manifesto sem a proibição do transplante de volta). Corta a **v1.151.0** (`D-158`).

## D-189 — A recusa da apply-wo grava o relatório, e o relatório de parada abre dizendo o que entrou

**Data:** 2026-11-19 · **WO:** 0187 · **Origem:** a carta 04 do Negócios e Licitações (`261119-negocios-para-kcm-04-apply-wo-recusa-sem-relatorio.md`, 19/11, na pasta-pai do KCM), lida inteira em 19/11 (KCM 29), e conferida no `src/` da v1.151.0.

**Decisão.** (1) Na skill `apply-wo` gerada, a **recusa** (a WO que edita arquivo existente sem «Âncoras lidas em») entra na regra da parada: grava o relatório em arquivo antes de perguntar ou mostrar o menu, e a linha da recusa manda gravar. (2) O relatório de parada ou de recusa **abre com uma linha que diz o que entrou**: `NADA FOI APLICADO — motivo: …` ou `APLICADO ATE <a edição ou o passo N> — motivo: …`, com o commit, se houve. (3) A `apply-wo` da casa ganha a mesma regra — não tinha nenhuma regra de parada em arquivo — e o `C43` passa a conferi-la nos dois lados.

**Por quê.** A skill da v1.135.0 instalada no Negócios recusou certo e só avisou na tela; a sessão terminou como concluída, o dono não abriu o Code e relatou a WO como aplicada; o chat deles achou o HEAD sem o commit e nenhum relatório. A v1.151.0 tinha a regra da parada (a wo0166, `C118`), mas a lista não incluía a recusa — o caso exato. A suspeita do dono deles, de que a regra estivesse certa no `dev` e não no `business`, não se confirma: a skill é uma só, para todo nicho. A primeira linha é a sugestão deles: «terminou» não diz «nada entrou».

**O contrário, registrado.** Mais uma regra numa skill longa. Mas é regra com gatilho observável (o passo em que se parou) e custa uma linha; a falta dela custou uma rodada e quase uma WO escrita sobre estado falso.

**Números** `[medido na réplica do HEAD a4a7cd3 com os arquivos do chat por cima]`: `index.html` 1.039.463 → 1.039.809 bytes; harness 128/128 (sem check novo: o `C118` ganha duas asserções e o `C43` uma cláusula, 77 → 78); Instruções, CEREBRO e `C28` sem mudança. Duas provas negativas, vermelhas e restauradas: a lista da parada sem a recusa → `C118` («a recusa da apply-wo gerada nao grava o relatorio em arquivo»); a skill da casa sem a primeira linha → `C43`. Corta a **v1.152.0** (`D-158`).

## D-190 — A engine no nicho de jogo, a começar pelo Godot: o .gitignore, a checagem sem janela, o teste de fumaça do chat; o Hey Mother achata e o MCP espera

**Data:** 2026-11-19 · **WO:** 0188 · **Origem:** a análise `meta/analises/261119-ANALISE-o-game-com-o-hey-mother.md`, decidida pelo dono em 2026-11-19 (KCM 29) como recomendada: «a WO do Godot antes do pacote, o Hey Mother achata a estrutura, e o MCP fica para depois do primeiro playtest» `[relatado pelo dono]`.

**Decisão.** (1) Com o «Engine» em **Godot** (no `game`, e no `custom` que o carregue), o kit gera: o bloco do Godot no `.gitignore` (`.godot/`, `/android/`); no `CLAUDE.md`, no lugar do build de exemplo, o executável de console desta máquina (a preencher na primeira conversa), a checagem sem janela e o `git rm -r --cached` do cache já versionado; no canal pasta, a seção «Teste de fumaça do Godot na VM do chat» no `GUIA-DO-KIT.md`, com gatilho na tabela do CEREBRO («mudou código, cena ou mecânica») e a pergunta que ele responde declarada; e uma linha no prompt do update sobre o cache versionado. Sem o Godot, nada muda. As outras engines esperam um projeto com amostra. (2) **O Hey Mother achata a estrutura**, na conversa dele e com o pacote: a frente `Hey Mother - Dev\` sobe para a raiz do repositório com `git mv`, o `HUB.md` vazio e o FlatDrop saem, e `Game Design\Hey Mother` vira a pasta-pai. (3) **O MCP do Godot espera** a primeira sessão de playtest: o teste de fumaça da VM cobre o «abre e desenha».

**Por quê.** O `game` tinha o campo «Engine» e nenhum texto gerado o lia (`i-N86` item 1, aberta desde julho). O Hey Mother tinha escrito sozinho, no `CLAUDE.md` dele, a checagem por comando que o kit dizia faltar, e tinha 21 arquivos de cache versionados porque o `.gitignore` chegou depois do commit. O Cinzeiro (`i-N98` item 7) e a VM do chat, em 19/11, provaram o teste de fumaça: o binário oficial do Godot 4.6.3 baixa pela lista de rede (71,8 MB), roda uma cópia do protótipo sem erro e grava o quadro com `xvfb-run` e `--write-movie`. O teste mora no GUIA porque tem gatilho observável (`D-188`). O achatamento, porque o canal pasta supõe `meta/` na raiz e a pasta-pai logo acima; modelar áreas em subpastas (`i-N98` item 2) não vale para uma frente só, e o HUB dele é o molde vazio.

**O contrário, registrado.** O quadro prova que o jogo abre e desenha, não que o feel está certo — por isso o texto obriga a declarar a pergunta. O render da VM é por software e não é o Windows do dono. Uma engine só no gerador é um caso particular; a abstração espera a segunda.

**Números** `[medido na réplica do HEAD adcdb52 com os arquivos do chat por cima]`: `index.html` 1.039.809 → 1.043.791 bytes; harness 128/128 → 129/129; a base do CEREBRO sem mudança nos 19 nichos (as linhas novas só existem com o Godot); o CEREBRO do `game` com o Godot e o Code, no canal pasta, 91.359 bytes, e o GUIA dele 24.662; Instruções e `C28` sem mudança. O `C128` com duas provas negativas, vermelhas e restauradas (o bloco do `.gitignore` desligado; o gatilho desligado). Corta a **v1.153.0** (`D-158`).

## D-191 — A interface vista pelo dono: duas WOs, os defeitos de rolagem e o que sai da barra de cima primeiro, o que recolhe depois

**Data:** 2026-11-19 · **WO:** 0190 (a primeira das duas) · **Origem:** a análise `meta/analises/261119-ANALISE-a-interface-do-kcm.md`, decidida pelo dono em 2026-11-19 (KCM 29) como recomendada: «duas WOs, o “quando usar” fica à vista, o índice rola e copia, e Nichos salvos num seletor abaixo do card do Custom» `[relatado pelo dono]`; a nota `261119-1958` e quatro capturas (`i-N102`).

**Decisão.** (1) **Duas WOs.** A WO A: o modal de configuração contém a rolagem (`overscroll-behavior: contain` no `dialog:modal`, no `::backdrop` com `overflow: hidden` e no corpo do modal), e a sobreposição de nicho trava a página de trás enquanto está aberta (`html:has(.overlay.on)`, com `scrollbar-gutter: stable` para o layout não pular); a cópia do prompt tira o marcador do fim quando o campo está vazio (`promptCopyText`, pura); o «Engine» do `game` vai para a barra de cima; «Nichos salvos» sai da barra de cima de todo nicho e vira um seletor abaixo do card do Custom. A WO B: os prompts recolhidos, com a letra, o título, a linha «quando usar», o copiar e o campo à vista, o campo crescendo até 5 linhas; o índice lateral, cujo clique rola até o prompt e o copia, com o aviso «copiado»; os blocos das Instruções recolhidos por padrão, com a contagem no cabeçalho e um botão para todos. (2) O `G17`, que exigia o Engine no modal, passa a exigi-lo fora — o dono o tinha mandado para o modal e agora o traz de volta.

**Por quê.** As capturas mostram os dois defeitos, e os dois têm a mesma causa: a rolagem não era contida (o `showModal()` bloqueia o clique, não a rolagem). A orientação do Chrome é conter no próprio modal, sem travar o `html`; a sobreposição não é um modal, e a barra dupla só some travando a página. A cópia levava o marcador em 57 prompts com o campo vazio. A WO B vem depois porque muda o uso; a Nielsen Norman avisa que o conteúdo recolhido pode passar despercebido, por isso a linha «quando usar» e a contagem ficam à vista.

**O contrário, registrado.** Travar a página na sobreposição contraria a regra geral do Chrome para modais; aqui o motivo é a barra dupla, e o `scrollbar-gutter` evita o pulo do layout. Fora do Chrome recente, o modal sem rolagem própria ainda deixa a página rolar — melhoria progressiva.

**Números** `[medido na réplica do HEAD b828a8b com os arquivos do chat por cima]`: `index.html` 1.043.791 → 1.045.251 bytes; harness 129/129 → 130/130; o que o kit gera (Instruções, CEREBRO, GUIA, pacote) sem mudança; `C28` sem mudança. O `C129` com uma prova negativa, vermelha e restaurada (o botão de copiar sem `promptCopyText`). Corta a **v1.154.0** (`D-158`).

## D-192 — Os nichos salvos: um card por nicho salvo ao lado do Custom, e o seletor na barra de cima do Custom (corrige a D-191 no item 2)

**Data:** 2026-11-19 · **WO:** 0191 · **Origem:** as duas capturas do dono de 19/11 (22h13 e 22h14, na pasta do satelite-web), depois do roteiro da wo0190: «eu queria que no espaço onde seleciona nicho fossem gerados os quadrados de blocos para os nichos personalizados, para irem ficando do lado (mas claramente sinalizado como separado) do custom, enquanto o seletor de nicho personalizado era para continuar aparecendo no header de qualquer nicho personalizado e obviamente no do custom» `[relatado pelo dono]`.

**Decisão.** (1) Na escolha de nicho, cada nicho salvo é um card na seção «Personalizado», ao lado do Custom, com borda tracejada e o selo «salvo»; o clique ativa o nicho salvo e fecha a tela (`savedPresetCardsHTML`, pura sobre o `localStorage`). (2) O seletor «Nichos salvos» fica na barra de cima do Custom — vazio ou com um nicho salvo ativo — e não aparece nos nichos prontos. (3) Sai o seletor abaixo do card do Custom que a wo0190 tinha posto.

**Por quê.** A `D-191` leu o item 2 da nota ao contrário: tirou o seletor da barra de cima de todo nicho, inclusive do Custom, e pôs um seletor onde o dono queria cards. O roteiro de tela passou 6/6 porque conferia a leitura errada — o roteiro confere o que a WO diz, não o que o dono quis. O `C129` cobrava a mesma leitura errada.

**O contrário, registrado.** Nada a pesar: é o pedido do dono, desenhado por ele nas capturas.

**Números** `[medido na réplica do HEAD 3c4f07c com os arquivos do chat por cima]`: `index.html` 1.045.251 → 1.047.234 bytes; harness 130/130 (o `C129` corrigido, sem check novo); o que o kit gera sem mudança. Uma prova negativa, vermelha e restaurada: o seletor na barra de cima de todo nicho → `C129`. Corta a **v1.155.0** (`D-158`).

## D-193 — A interface, WO B: os prompts e os blocos das Instruções recolhem, com o que decide à vista; o índice lateral leva e copia

**Data:** 2026-11-20 · **WO:** 0192 (a segunda das duas da `D-191`) · **Origem:** a análise `meta/analises/261119-ANALISE-a-interface-do-kcm.md`, decidida pelo dono em 2026-11-19 (`D-191`); a nota `261119-1958` (`i-N102` itens 4, 6 e 7).

**Decisão.** (1) **Prompts:** cada card vem recolhido; à vista ficam a letra, o título, a linha «quando usar», o copiar e o campo da solicitação; o corpo abre no clique. O campo começa com uma linha e cresce até 5 (`PFILL_MAX_LINHAS`), depois rola por dentro. (2) **Índice lateral** na aba de Prompts (letra e título), cujo clique rola até o prompt e o copia (pela `promptCopyText`), com o aviso «copiado»; em tela estreita, vai para baixo dos cards. (3) **Blocos das Instruções** recolhidos por padrão (`enhanceCollapsibleGroups`), com a contagem no cabeçalho e um botão para abrir ou fechar todos. O formulário do Custom fica como está.

**Por quê.** A aba de Prompts mostrava até 13 corpos abertos (mediana de 728 caracteres) e a de Instruções, cada comportamento com a definição inteira. O dono usa um prompt por vez; nas Instruções, revisa vários blocos — por isso o cabeçalho conta o que está marcado, e o que fica à vista no prompt recolhido é o que decide se ele serve (a linha «quando usar»): o conteúdo recolhido pode passar despercebido (Nielsen Norman).

**O contrário, registrado.** O clique no índice copia sem perguntar e sobrescreve a área de transferência — é o pedido do dono; o aviso «copiado» mostra o que aconteceu.

**Números** `[medido na réplica do HEAD 9b2fb01 com os arquivos do chat por cima]`: `index.html` 1.047.234 → 1.054.823 bytes; harness 130/130 → 131/131; o que o kit gera sem mudança. O `C130` roda no DOM do jsdom (três nichos, os 13 prompts do `narrative`, um bloco sintético das Instruções) e tem uma prova negativa, vermelha e restaurada (o card sem o recolhido). Corta a **v1.156.0** (`D-158`).

## D-194 — O prompt recolhido abre também por baixo, o abrir fica junto do título, e o índice para abaixo da barra

**Data:** 2026-11-20 · **WO:** 0193 · **Origem:** o roteiro do dono da wo0192 (4/4) com três pedidos e quatro capturas: o abrir mais prático «no espaço onde ele estaria», o botão afastado do copiar e mais à esquerda, e o índice cortado pela barra de cima.

**Decisão.** (1) O card recolhido mostra o começo do corpo (cerca de duas linhas) apagando para baixo; o clique ali abre. Aberto, o clique no corpo não recolhe (atrapalharia selecionar o texto). (2) Uma faixa larga embaixo de cada card, «▾ ver o prompt inteiro» / «▴ recolher o prompt», no mesmo estado do botão de cima; recolher por ela, se o topo do card saiu da tela, rola até ele. (3) O título e a letra também abrem e recolhem; o «ver o prompt» fica logo depois do título e o copiar sozinho à direita. Seta para baixo para abrir, para cima para recolher. (4) A altura da barra de cima vira a variável `--topo` (`vigiarTopo`), usada pelo índice lateral e pelo `scroll-margin-top` dos cards.

**Por quê.** Os guias de acordeão (Nielsen Norman, os sistemas de design) pedem a área clicável inteira e não só o ícone, a seta para baixo e para cima (a da direita lembra link) e um controle no fim do conteúdo longo. Recolher por baixo sem rolar deixa o leitor perdido mais abaixo da página — por isso a rolagem até o topo do card. Botões de ação diferente lado a lado convidam o clique errado: o copiar fica isolado.

**O contrário, registrado.** O começo do corpo aumenta um pouco a altura do card recolhido (duas linhas por card). Se pesar, a faixa sozinha resolve.

**Números** `[medido na réplica do HEAD 64baa49 com os arquivos do chat por cima]`: `index.html` 1.054.823 → 1.057.828 bytes; harness 131/131 (o `C130` ampliado); prova negativa vermelha e restaurada (o copiar sem o `margin-left:auto`). Corta a **v1.157.0** (`D-158`).

## D-195 — Nas Instruções, o título mora na coluna dos blocos e o preview fica inteiro na tela, abaixo da barra

**Data:** 2026-11-20 · **WO:** 0194 · **Origem:** o pedido do dono de 20/11 (roteiro da wo0193, 4/4): o texto «Instruções do Projeto. Marque o que importa…» pode ocupar a mesma coluna dos blocos, o bloco das instruções em tempo real sobe e se move com a página para sempre aparecer por inteiro, com o tamanho relativo à tela e sem ser escondido pela barra de cima.

**Decisão.** (1) O kicker, o título e o texto de abertura entram num `.bhead` no topo da coluna `.controls`; o preview `.out` passa a começar na altura do título. (2) O `.out` fica sticky com `top` = `--topo` + 14 px e `height` = altura da tela − `--topo` − 28 px (a variável da `D-194`, medida da barra): sempre inteiro, e o texto rola por dentro. (3) O «abrir tudo» das Instruções vem logo depois do título. (4) Abaixo de 700 px nada muda no empilhamento; o preview rola por dentro até 70% da tela.

**Por quê.** O preview é o produto da tela; com o título em cima de tudo, ele começava lá embaixo e, sticky a 80 px, ficava com as abas e o copiar sob a barra de cima (a captura de 12h39). Altura fixa pela tela, e não só máxima, faz o painel sempre aparecer inteiro, como o dono pediu.

**Números** `[medido na réplica do HEAD 35b09ed com os arquivos do chat por cima]`: `index.html` 1.057.828 → 1.058.315 bytes; harness 131/131 → 132/132; o que o kit gera sem mudança. O `C131` lê a página como sai (sem rodar o script) e roda o construtor num DOM com a mesma coluna; prova negativa vermelha e restaurada (o `.out` de volta a `top:80px`). Corta a **v1.158.0** (`D-158`).

## D-196 — O respiro abaixo do construtor das Instruções não passa da folga do sticky

**Data:** 2026-11-20 · **WO:** 0195 · **Origem:** o roteiro do dono da wo0194, item 4 vermelho («ainda está ficando escondido atrás»), com duas capturas.

**Decisão.** Em tela larga (acima de 900 px), a vista `#v-instrucoes` tem 14 px de respiro embaixo, no lugar dos 90 px de toda vista. O `C131` cobra o respiro ≤ 14 px.

**Por quê.** Um elemento sticky não sai da caixa que o contém (a linha do grid do construtor). No fim da rolagem, a tela termina no fim da vista; a caixa do preview termina o respiro antes, e o preview, preso à caixa, sobe: o topo fica em `--topo` + 28 − respiro. Com 90 px, 76 px sob a barra — o que as capturas mostram. Com 14 px, o topo fica em `--topo` + 14, a folga pedida. Encolher o preview pelo respiro também resolveria, mas gastaria 76 px de texto em toda tela.

**A lição.** O `C131` da wo0194 cobrava o `top` e a altura, e passou; o defeito era da geometria do fim da página, que o jsdom não calcula. O check agora cobra a desigualdade que decide (respiro ≤ folga); o resto continua com o roteiro de tela.

**Números** `[medido na réplica do HEAD 751ac7e com os arquivos do chat por cima]`: `index.html` 1.058.315 → 1.058.723 bytes; harness 132/132; prova negativa vermelha e restaurada (o respiro de volta a 90 px). Corta a **v1.159.0** (`D-158`).

## D-197 — Os nomes dos zips com o nicho, a linha revogada caçada pelo comportamento, a resposta própria por arquivo no manifesto e o índice dos prompts legível

**Data:** 2026-11-20 · **WO:** 0197 · **Origem:** a `i-N103` (o aviso de lido do Hey Mother `261120-heymother-leu-01` e a nota do dono `261120-0910`) e a nota do dono `261120-1425`, com o pedido no chat de 15h20 («dá uma melhor legibilidade à LETRA que identifica o prompt») `[relatado pelo dono]`.

**Decisão.** (1) Sem o nome do projeto, o zip do projeto sai `projeto-<id do nicho>-v<versão>.zip`; com o nome, fica `<nome>.zip`. A pasta do pacote de update é `AAMMDD-kcm-update-<id do nicho>-vX.Y.Z`, sem o nome do projeto; no mount o zip já trazia o nicho e fica como está. Vale o `id` do nicho (`game`, `dev`, `custom`), o mesmo do zip de templates, e não a sigla do HUB. (2) Na seção das linhas revogadas, o que manda vem primeiro: cace o comportamento; a tabela é ponto de partida; o `grep` é o piso. O mesmo no prompt do update e no GUIA. (3) Um arquivo de nicho pode trazer `respostaUpdate`, que substitui a «Resposta esperada» genérica do manifesto; o `PROTOTIPOS.md` do `game` é o primeiro. (4) O índice dos prompts com 280 px, o nome em 13,5 px e peso 500 na cor do texto, e a letra num selo de 14 px, peso 800, contornado em âmbar.

**Por quê.** (1) Dois `projeto.zip` de nichos diferentes se sobrepõem na pasta de downloads, e o pacote de update não dizia de que nicho era. (2) O manifesto e o prompt já tinham «varra pelo FATO», e foi seguindo isso que o Hey Mother achou «só dê push se a spec pedir» na skill deles; mas a abertura da seção, a coluna e a receita do `grep` ainda mandavam procurar a frase, e o GUIA só a frase. O que se lê primeiro é o que se faz. (3) O molde do `PROTOTIPOS.md` diz que serve a quem ainda escolhe o jogo, e o manifesto o oferecia a todo projeto: o chat deles quase criou uma segunda fonte para a tabela que já mora no `PRODUCAO.md`. (4) O dono achou o índice pequeno sem necessidade e a letra pouco nítida.

**Números** `[medido na réplica do HEAD 53b50f1 com os arquivos do chat por cima]`: `index.html` 1.058.723 → 1.060.861 bytes; harness 132/132 → 133/133. O `C132` cobra os quatro itens; prova negativa vermelha e restaurada (o selo da letra de volta à regra antiga). Corta a **v1.160.0** (`D-158`).

## D-198 — As Instruções sem a margem a mais em cima, e cada aba lembra a própria rolagem

**Data:** 2026-11-21 · **WO:** 0198 · **Origem:** a nota do dono `261120-1617` («ainda tem uma margenzinha de espaço que não sei por que que está aí»; «a barra de rolar é compartilhada em todas as abas, não seria possível separar e também se lembrar onde estava? Mas apenas no nicho que você está») e as duas capturas de 16h17 `[relatado pelo dono]`.

**Decisão.** (1) Em tela larga, a vista das Instruções tem 14 px em cima e embaixo, e o construtor perde a margem própria: topo + fundo ≤ 28 px, a folga do preview. (2) Ao sair de uma aba, a posição dela fica guardada; ao voltar, a rolagem volta para lá; aba nunca aberta abre no topo. Trocar de nicho zera todas. Fica numa variável da página (`ROLAGEM`), não no `localStorage`: recarregar volta ao topo, como o dono pediu.

**Por quê.** (1) As capturas, com 2 s de diferença, mostram a página inteira rolando 44 px. O preview tem a altura da tela menos a barra e 28 px; acima dele havia 38 px da vista e 20 do construtor, e embaixo 14: 58 + 14 − 28 = 44. Era o espaço que o dono viu em cima, e a rolagem curta. (2) A página rola numa barra só, a da janela; trocar de aba trocava o conteúdo e deixava a posição.

**Números** `[medido na réplica do HEAD 98d08b8 com os arquivos do chat por cima]`: harness 133/133 → 134/134. O `C133` troca o elemento de rolagem por um objeto que guarda o `scrollTop` (o jsdom não rola) e prova a ida, a volta, a aba nova no topo e o nicho que zera; o `C131` cobra o topo. Duas provas negativas, vermelhas e restauradas. O que o kit gera, comparado com a v1.160.0 em 76 configurações (os 19 nichos × Code × mount; Instruções, CEREBRO, GUIA, manifesto, arquivos do pacote, prompt do update e kit do Code — 532 saídas): **0 diferenças** fora o carimbo de versão. Corta a **v1.160.1** (`D-199`).

## D-199 — Mudança só de tela corta patch; mudança no que o kit gera corta minor

**Data:** 2026-11-21 · **WO:** 0198 · **Emenda:** `D-158` · **Origem:** a pergunta do dono no chat de 21/11 («você acha pertinente esses cortes de versões do KCM em implementações que são apenas mudança de tela e não de dados ou arquivos gerados?») `[relatado pelo dono]`.

**Decisão.** WO que muda o que o kit gera (Instruções, CEREBRO, GUIA, moldes, skills, kit do Code, pacote de update, nomes de arquivo) corta **minor**, como na `D-158`. WO que muda só a tela do KCM (CSS, a navegação, o comportamento da interface) e deixa o gerado idêntico corta **patch** (`v1.X.Y` → `v1.X.Y+1`), com a linha «Para projetos instalados, nada muda» no CHANGELOG. WO que não toca `src/` não corta.

**Por quê.** O número existe para dizer a um projeto instalado que ele está atrás (`D-158`). Seis das últimas oito versões (v1.154.0 a v1.159.0) foram só de tela e cada uma pareceu, de fora, um kit novo a fundir. Não cortar nada também falha: o rodapé e o CHANGELOG deixam de dizer qual tela o dono tem aberta, e a captura que prova um defeito precisa disso. O patch separa os dois sinais. O `C54` continua exigindo os três carimbos iguais, e o salto entre as duas versões do topo continua de no máximo uma minor.

## D-200 — O update olha o painel e o perfil do pacote, e o kit do Code indica o /doctor prompt-audit

**Data:** 2026-11-21 · **WO:** 0202 · **Origem:** o feedback da Carreira de 20/11, itens 1 e 2 (`i-N106`), e as capturas do dono de 18/11 da documentação do Claude Code (`i-N100` item 2); o pedido do dono no chat de 21/11 («faça a WO de kit com os itens 1 e 2 da i-N106 e a i-N100») `[relatado pelo dono]`.

**Decisão.** (1) O prompt do update, logo depois de conferir a versão, diz que o painel do Projeto também é superfície: pede o texto colado, varre as linhas revogadas nele e só fecha o merge quando o dono recolar as Instruções fundidas e confirmar. O GUIA-DO-KIT, na seção do update, diz o mesmo. (2) O manifesto ganha a seção «Perfil com que o pacote foi gerado» (`perfilDoPacote`): os campos da barra de cima e do modal, os do bloco do nicho (rádios pelo rótulo, chips pela lista, texto) e o sistema operacional; o prompt manda compará-los como a terceira coisa que a comparação de arquivos não produz. Campo diferente é pergunta ao dono antes de fundir, e o remédio de um campo esquecido é regerar o pacote. (3) O `CLAUDE.md` do kit do Code ganha a seção «Auditoria das instruções»: o `/doctor prompt-audit .` depois de fundir um pacote ou trocar de modelo, com o que ele não cobre.

**Por quê.** (1) O assistente lê o painel, não o arquivo; a varredura do merge só olhava o repositório, e a Carreira ficou com as Instruções da v1.73 no painel e o repositório limpo. (2) O carimbo de modos decide sobra de modo pelo marcador; um campo de perfil não deixa marcador, e o pacote da Carreira saiu com a modalidade errada sem nada avisar. (3) O `/doctor prompt-audit` existe desde o Claude Code 2.1.283 (25/09/2026; também `/checkup prompt-audit`): lê o `CLAUDE.md`, as regras, as skills, os comandos e os subagentes, e propõe sem aplicar `[pesquisado em 21/11]`. É a rede do próprio Code para os arquivos dele; o CEREBRO e o GUIA ficam com a varredura do merge.

**Números** `[medido na réplica do HEAD 679bc60 com os arquivos do chat por cima]`: `index.html` 1.061.955 → 1.066.483 bytes; harness 134/134 → 135/135. O `C134` monta o perfil do `game` (Engine Godot, SO PowerShell) e da `career` (modalidade Híbrido), confere o painel entre a versão e a comparação, e o CLAUDE.md do kit. Prova negativa vermelha e restaurada. Corta a **v1.161.0** (`D-158`).

## D-201 — O rádio não tocado nasce sem marca, e o perfil do pacote diz «(nao escolhido)»

**Data:** 2026-11-21 · **WO:** 0204 · **Origem:** os seis pacotes v1.161.0 gerados pelo chat na KCM 30 (`i-N107`): a tabela do perfil mostrou «Escopo realista: Game jam» no Farmeryan e «Ritmo de mudança: Jogo-serviço» no Coral Island, valores que ninguém escolheu.

**Decisão.** (1) O rádio do bloco do nicho nasce sem marca: a tela marca só o que está no estado. (2) `perfilDoPacote` diz «(nao escolhido)» para o rádio sem valor, e o manifesto, quando há um, explica: o campo não entrou nas Instruções, e o valor que o projeto declara continua valendo. (3) Quando o pacote tem arquivo em subpasta, o manifesto avisa que quem descompacta à mão ou grava por script cria a pasta antes (`i-N107` item 2).

**Por quê.** A `i-N107` dizia que o valor do rádio não tocado entrava no CEREBRO e nas Instruções; o código diz outra coisa `[medido no src/ da v1.161.0]`: o `buildInstr` só leva rádio com valor no estado, e o `buildClaudeMd` não lê o bloco. O texto gerado sempre foi honesto; a tela e o perfil é que mostravam uma escolha que não existia. Das duas saídas da `i-N107`, o rádio sem marca deixa a tela, o perfil e o texto dizendo a mesma coisa; o aviso no botão manteria a tela mentindo e acrescentaria um passo. O que se perde: quem gerava sem marcar nada via um valor sugerido; agora vê os campos vazios, que é o que o texto gerado já dizia.

**Números** `[medido na réplica do HEAD 0d62d77 com os arquivos do chat por cima]`: `index.html` 1.066.483 → 1.067.398 bytes; harness 135/135 → 136/136. O `C135` monta o bloco do `game` num elemento criado para a prova (sem marca; com a escolha, só ela), o perfil e o manifesto com e sem escolha, as Instruções sem o padrão, e o aviso da subpasta só no `companion`. Prova negativa: com o rádio de volta à primeira opção, e com o perfil de volta à primeira opção, o `C135` fica vermelho; restaurado, verde. Corta a **v1.162.0** (`D-158`): muda o manifesto, que o kit gera.

## D-202 — O recolher dos blocos sobrevive ao bloco que se reescreve

**Data:** 2026-11-23 · **WO:** 0207 · **Origem:** a nota do dono `261123-0948` («o colapsar do bloco Convenções do nicho não está funcionando») `[relatado pelo dono]`.

**Decisão.** (1) `renderConventionsBlock` e `renderBuilderSection` chamam `enhanceCollapsibleGroups()` depois de reescrever o bloco. (2) O clique, o teclado e a contagem do recolher passam do título para o grupo, por delegação: o grupo nunca é reescrito, e o título é achado na hora do clique.

**Por quê.** O recolher da `D-193` liga o clique no título de cada bloco uma vez, no fim do `renderBuilder`. Dois blocos reescrevem o próprio `innerHTML` depois disso: as Convenções, que o `setNiche` pinta depois do `renderBuilder` (no primeiro nicho o bloco estava vazio e nem entrou no recolher; nos seguintes, ficava fechado e surdo), e o bloco do nicho, a cada clique num rádio ou chip (o título perdia o clique e a contagem). `[medido no src/ da v1.162.0]`. A religação conserta os dois; a delegação evita o que o código antigo fazia ao religar: dois ouvintes novos no grupo a cada clique num chip.

**Números** `[medido na réplica do HEAD 762ce2f com os arquivos do chat por cima]`: `index.html` 1.067.398 → 1.068.218 bytes; harness 136/136 → 137/137. O `C136` monta o construtor (Comportamento, bloco do nicho, Convenções), pinta as Convenções do `game` e depois as do `pixel`, e re-renderiza o bloco do nicho com uma escolha. Provas negativas: sem a religação nas Convenções, o `C136` fica vermelho («as Convenções não entraram no recolher»); sem a do bloco do nicho, vermelho («a contagem sumiu»); com o ouvinte antigo no título e as duas religações, o `C136` fica verde — **a delegação não tem prova no harness**, só a razão acima. O gerado é idêntico ao da v1.162.0 (Instruções, CEREBRO, manifesto, prompt e arquivos do pacote, 19 nichos × Code sim/não, comparados por sha1 com a versão trocada por um marcador): corta a **v1.162.1**, patch (`D-199`).

## D-203 — O update enxuto: as revogadas filtradas pela versão, o perfil sem parada por campo vazio, o vazio avisado na tela, e o kit sem três contradições

**Data:** 2026-11-25 · **WO:** 0209 · **Origem:** a nota do dono `261125-1321` («tá horrível atualizar […] fazendo perder turno e paciência») e a análise `261125-ANALISE-o-update-que-cansa.md`, opção B, escolhida pelo dono no chat de 25/11 («vou de B com os quatro itens») `[relatado pelo dono]`. **Revê a `D-200`** no ponto do perfil.

**Decisão.** (1) O manifesto e o prompt do update mandam filtrar as linhas revogadas pela versão: varre-se só a linha cujo `desde` é mais novo que o carimbo do projeto; projeto na versão da mais nova (`revogadaMaisNova()`, hoje v1.106.0) ou depois pula a seção; sem carimbo, varre-se tudo. (2) O perfil não para o merge: campo vazio (`PERFIL_VAZIO`) vale o do projeto, por transplante, sem pergunta; campo preenchido e diferente é pergunta ao dono no inventário da fusão; regerar é uma resposta possível, não a regra. O prompt e o GUIA dizem o mesmo. (3) O diálogo do pacote lista os campos vazios antes de baixar. (4) As skills do Code e o `CLAUDE.md` deixam de mandar com «sessão», tratam o STATUS como rolante e fecham o vermelho pelo `AskUserQuestion`.

**Por quê.** O prompt cresceu por acréscimo: cada merge que achou uma falha virou regra, e nenhuma saiu. Medido em seis merges (a análise): a varredura das revogadas custou um turno inteiro a um projeto que não podia ter nenhuma delas (Vectorforge, v1.135.0, 34 ocorrências, 0 corrigidas), e a parada do perfil travou dois merges por campo vazio, que não escreve nada errado. As três contradições do kit foram medidas por três vizinhos sem combinar. **O que se perde:** um projeto que copiou à mão uma linha revogada depois da versão em que ela saiu não é varrido — caso que nenhum merge mostrou; e o merge com campo vazio não pergunta mais se o dono quis mudar de propósito (ele deixaria o campo preenchido).

**Números** `[medido na réplica do HEAD 9d2a4c8 com os arquivos do chat por cima]`: `index.html` 1.068.218 → 1.071.412 bytes; harness 137/137 → 138/138. O `C137` confere a comparação de versão (numérica), a mais nova da tabela, o filtro no manifesto antes da tabela e no prompt, o vazio e o diferente no manifesto, no prompt e no GUIA, a tela avisando só o vazio, e as três contradições ausentes do kit. O `C134` passa a conferir a pergunta no inventário. Provas negativas: sem o parágrafo do filtro → `C137` («o manifesto não manda filtrar as revogadas»); sem o aviso da tela → `C137` («a tela não avisa os campos vazios»); restaurado, verde. Corta a **v1.163.0** (`D-158`): muda o que o kit gera.

## D-204 — O enxugamento, WO B: o «como» da Análise e do Refino no GUIA, e o teto da base do CEREBRO

**Data:** 2026-11-25 · **WO:** 0210 · **Origem:** a análise `261118-ANALISE-o-enxugamento-do-cerebro.md` (recomendação 2, a WO B), decidida na `D-188`; a condição — dois eventos de vizinho com o GUIA aberto — cumprida por três (o Hey Mother, o My Little Lady e o Coral Island, `i-N99`, `i-N110`); o pedido do dono no chat de 25/11 («siga com a WO B do enxugamento») `[relatado pelo dono]`.

**Decisão.** (1) A seção «Análise antes do compromisso» do CEREBRO fica com a regra, os dois testes baratos, o «Onde», o funil, o gatilho do formato e um ponteiro; o resto (o que vai dentro, medir, o risco conferível, o desfecho, abandonar no meio, outro nome, o modelo) vai para «Análise antes do compromisso — como escrever», no GUIA. (2) A seção «Refino das Instruções do Projeto» fica com o dever e o gatilho, os dois tetos, o registro e um ponteiro; os dez bullets do «como» vão para «Refino das Instruções — como refinar». (3) O índice do CEREBRO lista as duas seções novas do GUIA; o manifesto e o prompt do update dizem que, desde a v1.164.0, esse «como» não volta pelo transplante. (4) `C138`: o teto da base — o CEREBRO do `custom` padrão (pasta, sem modo) ≤ **72.500** bytes e a pior configuração (19 nichos × pasta/mount × Code sim/não) ≤ **94.000**; subir o teto é decisão escrita.

**Por quê.** O CEREBRO é lido inteiro na abertura de toda conversa; o «como» das duas seções só serve no evento (escrever uma análise; refinar as Instruções), e o gatilho de cada uma é observável. **Diferente da análise:** os dois testes baratos e o funil ficam no CEREBRO — os testes estreitam o gatilho e o `C30` exige que venham antes dele (o que estreita não pode morar num arquivo que só se abre depois de o gatilho disparar), e o funil diz aonde a análise leva, que é regra. Por isso o ganho é de ~5,3 KB, não os ~8 KB que a análise estimou. O teto é o que faltou desde julho: sem ele, o peso volta.

**Números** `[medido na réplica do HEAD fca92d1 com os arquivos do chat por cima]`: `index.html` 1.071.412 → 1.073.380 bytes; harness 138/138 → 139/139. CEREBRO: `custom` padrão 76.737 → 71.402 bytes; pior (`narrative`, mount + Code) 97.991 → 92.656; GUIA 23.564 → 30.213. Dez asserções de sete checks (`C11`, `C17`, `C19`, `C21`, `C30`, `C34`, `C36`) mudam de fonte para o GUIA, e o `C111` passa a procurar a Sincronia na seção do GUIA. Provas negativas: um bullet do «como» deixado também no CEREBRO → `C138` («não está só no GUIA»); 1,2 KB a mais na base → `C138` («passou o teto: 72.603 > 72.500»); restaurado, verde. Corta a **v1.164.0** (`D-158`).

## D-205 — O bloco de git para o usuário: um bloco só, um comando por linha

**Data:** 2026-11-25 · **WO:** 0211 · **Origem:** a nota do dono `261125-1734` («faça virar regra: quando um projeto precisar que o usuário rode os comandos de versionar com git, ao invés dos 3 blocos em blocos de código separado […] fica mais fácil do usuário rodar») `[relatado pelo dono]`.

**Decisão.** Quando é o usuário quem roda o git, o assistente entrega `git add`, `git commit` e `git push` **num bloco de código só, um comando por linha**, nesta ordem, mensagem sem acento; nunca três blocos separados, e bloco só com `add` continua não servindo. Vale no CEREBRO gerado («Commit pronto ao final»), nas Instruções geradas (os dois ramos, com e sem o Modo Code) e nas Instruções da casa.

**Por quê.** O texto antigo dizia «em TRÊS linhas separadas […] prontas para colar uma a uma e conferir entre elas», e o assistente as entregava em três blocos: três cópias para uma ação. Colado de uma vez, o terminal roda as linhas na sequência e mostra o erro na linha em que parou. **O que fica como está:** o modelo de WO, cujo commit é rodado pelo Code e não pelo dono.

**Números** `[medido na réplica do HEAD ef18370 com os arquivos do chat por cima]`: `index.html` 1.073.380 → 1.073.572 bytes; harness 139/139 → 140/140; as Instruções da casa 7.616 → 7.605 caracteres; a linha do Modo Code coube no orçamento (`C28`). Prova negativa: com a frase antiga no CEREBRO → `C139` («o CEREBRO não manda o bloco único»); restaurada, verde. Corta a **v1.165.0** (`D-158`).

## D-206 — As sobras do update, numa WO só: o painel no STATUS, as citações conferidas, o terminal duplo, a ponte sem `.claude/`, o projeto novo avisado e o GUIA no painel de saída

**Data:** 2026-11-25 · **WO:** 0213 · **Origem:** a `i-N109` itens 1 e 2 (o I will die), a `i-N108` item 2 (o My Little Lady), a `i-N110` itens 1 e 6 (o My Little Lady e o Coral Island) e a `i-N99` item 2; a lista do dono `261125-1857` `[relatado pelo dono]`.

**Decisão.** Seis mudanças pequenas no que o kit gera, juntas porque todas vêm de merges medidos. (1) **O painel no STATUS:** o prompt do update e o GUIA mandam a pendência «colar as Instruções no painel» para o STATUS do projeto até o dono confirmar, não só para o log. (2) **As citações conferidas:** antes de fechar o merge, toda seção que as skills e o CEREBRO fundidos citam pelo nome precisa existir no `meta/`; a que falta nasce pela WO do merge, ou a citação sai, e as duas coisas entram no inventário. (3) **O terminal duplo:** o campo de sistema operacional ganha «Windows — CMD e PowerShell»; com ela, as Instruções e o CEREBRO mandam todo bloco de terminal declarar na primeira linha para qual dos dois foi escrito (`REM CMD` ou `# PowerShell`), e o que roda igual nos dois diz «CMD ou PowerShell». (4) **A ponte que não grava em `.claude/`:** com o Code, o prompt do update dá a saída medida no My Little Lady — as skills do pacote preparadas na pasta-pai e a primeira edição da WO do merge instalando-as. (5) **O projeto novo avisado:** o README do zip de projeto novo abre dizendo que pasta com `meta/` usa o pacote de atualização; o botão ↓ diz «projeto NOVO»; o GUIA diz que zip sem `_UPDATE-MANIFEST.md` não é update. (6) **O GUIA no painel de saída:** uma terceira aba mostra, copia e baixa o `GUIA-DO-KIT.md`.

**Por quê.** Cada item é um tropeço de vizinho já medido: o I will die perdeu a linha do painel ao reescrever o STATUS e fundiu skills que citavam duas seções de CONTINUIDADE que nunca nasceram; o My Little Lady usa os dois terminais e a ponte dele recusou gravar em `.claude/`; o Coral Island recebeu o projeto completo no lugar do pacote, sem aviso; quem monta pelo painel de saída ficava sem o GUIA. **O que fica como está:** o CEREBRO base (o aviso do projeto novo vai ao README, que é o que chega por cima do projeto existente, e ao GUIA; o CEREBRO tem teto); a ordem «instale as skills ANTES de qualquer WO», da qual a ponte é o caso particular.

**Números** `[medido na réplica do HEAD 6bd3b69 com os arquivos do chat por cima]`: `index.html` 1.073.572 → 1.077.506 bytes; harness 140/140 → 141/141; o CEREBRO base 71.610/72.500 e a pior configuração 92.864/94.000, sem mudança (`C138`); a linha de SO mais cara nas Instruções 213 → 253 caracteres, combo + SO 7.371/7.600 (`C28`). Prova negativa: o harness novo contra o `index.html` do HEAD → `C140` vermelho («o campo de SO nao tem a opcao CMD e PowerShell»). Corta a **v1.166.0** (`D-158`).

## D-207 — O fecho da casa: a linha `/apply-wo` num bloco de código só dela, e o esqueleto copiado

**Data:** 2026-11-25 · **WO:** 0214 · **Origem:** a nota do dono `261125-2120` («a linha deveria ser entregue dentro de um bloco de código fácil de copiar […] a parte de próxima ação […] também sumiu») `[relatado pelo dono]`.

**Decisão.** Nas Instruções da casa, a linha `/apply-wo <arquivo>` vai **num bloco de código só dela**; o «Próximo» nomeia o «Peça no próximo turno»; e o fecho se faz **copiando o esqueleto do CEREBRO, não reconstituindo de memória**. No esqueleto do CEREBRO, a linha «Ação» diz que o comando para colar vai num bloco de código logo abaixo.

**Por quê.** A falha foi de leitura, não de regra: o esqueleto existia, e o chat o remontou do resumo. A regra que impede isso precisa estar no texto lido em toda mensagem, que é o das Instruções. **O que fica como está:** o kit (o candidato está na `i-N112`, para a próxima WO de kit) e o resto do bloco de fecho. As Instruções da casa: 7.605 → 7.727 caracteres; o dono recola no painel.

## D-208 — O `cd` da pasta abre o bloco de comandos, e o comando do «Próximo» vai num bloco só dele

**Data:** 2026-11-26 · **WO:** 0215 · **Origem:** as notas do dono `261126-1047` («essa forma de entregar comandos […] é perfeita») e `261126-1626` `[relatado pelo dono]`, sobre o bloco que o pixel-projetista e o pixel-desenhista entregam (`i-N113`); o fecho da wo0213 (`i-N112`).

**Decisão.** (1) O bloco de commit que o CEREBRO gerado e as Instruções geradas mandam entregar abre com `cd "<caminho completo do repositório>"`, entre aspas, e segue com `add`, `commit` e `push`, um por linha (a `D-205` ganha a primeira linha). O CEREBRO estende a regra a todo bloco de terminal que o usuário roda. (2) A linha «Ação» do esqueleto do fecho, no CEREBRO gerado, diz que o comando para colar vai num bloco de código só dele. (3) A casa: as Instruções e o CEREBRO.

**Por quê.** O dono cola o bloco num terminal aberto em qualquer pasta, no CMD ou no PowerShell. Sem o `cd`, o `git add` roda no lugar errado ou falha; com o `cd` entre aspas e barra normal, o bloco roda certo nos dois. A linha «Ação» é o remédio da `D-207` levado ao kit. **O que fica como está:** o modelo de WO (o Code roda o commit da pasta dele). **O custo:** as Instruções com o Modo Code passaram do orçamento do modo (+563/550 no `design`); a linha do commit encurtou sem perder regra («com WO, o commit é dela»; «Bloco git parcial (só `add`) ou em três blocos não serve») e ficou em +544/550.

**Números** `[medido na réplica do HEAD e7f2e52 com os arquivos do chat por cima]`: harness 141/141 → 142/142; o CEREBRO base 71.610 → 71.992/72.500 e a pior configuração 92.864 → 93.246/94.000 (`C138`); `C28` +Code 544/550, combo + SO 7.376/7.600; as Instruções da casa 7.727 → 7.751 caracteres. Prova negativa: o `validate.js` novo contra o `index.html` do HEAD → `C141` vermelho. Corta a **v1.167.0** (`D-158`).

## D-209 — Quando a WO se paga: na casa, a WO só de doc vira o bloco de git do chat; no kit, o método C vira o padrão do canal pasta com o Code

**Data:** 2026-11-26 · **WO:** 0217 (a casa) e a WO de kit seguinte · **Origem:** a análise `meta/analises/261126-ANALISE-quando-a-wo-se-paga.md`, decidida pelo dono em 2026-11-26 (C1, K1, o teste de quatro itens como está, o alarme no STATUS) `[relatado pelo dono]`; `i-N105`, `i-N71` · **Emenda:** a `D-174` (a variante do kit deixa de esperar) e a `D-170` (a medida da `i-N71`).

**Decisão.** (1) **O teste:** a WO se paga só quando há pelo menos um de quatro motivos, escrito na primeira linha dela — um passo que o chat não roda e que não é um comando curto para o dono colar (build ou teste fora da VM, longo, com o toolchain do Windows, a engine ou a rede, ou cuja falha pede conserto); uma operação de git arriscada num bloco (renomear, apagar, mover pasta, conflito, merge); um lote grande (o merge de um update, uma migração); um caminho onde a ponte do chat não grava (`.claude/`) ou uma gravação que falhou. Fora disso, o chat entrega o bloco de git (`D-205`, `D-208`), com os caminhos copiados do `git status --short` lido no turno, e confere de volta no turno seguinte. (2) **A casa (C1):** a WO só de doc vira o bloco; toda mudança em `src/`, `validate.js` ou `build.js` passa no item 1 (o hook leva de 1 a 12 minutos e a falha dele pede conserto) e segue por WO de conferência. A wo0217 é a última WO só de doc: a regra tinha de estar escrita antes de valer. (3) **O kit (K1):** o método C vira o padrão do canal pasta com o Code — o teste, um escritor por documento (o chat), a WO de conferência no molde e na `apply-wo` geradas, o alarme permanente e a mudança de método como decisão escrita; e a troca exata de ocorrência única vale no canal pasta também sem o Code. O mount segue na forma «edições» (reserva). O projeto instalado recebe a proposta no update e decide por escrito. (4) **O alarme no lugar da tabela:** a tabela da `i-N71` sai; o cabeçalho do `meta/STATUS.md` conta os erros que chegaram ao commit (por WO e por bloco) e as paradas seguidas por conteúdo.

**Por quê.** Nas 73 WOs da casa (wo0144 a wo0216) a WO não pegou nada: nenhuma parada, nenhum erro no commit, nenhum achado de conteúdo que só o Code viu; o que pegou erro foi o harness na réplica, antes de a WO existir, e o hook no commit. O que a WO compra é execução, não conferência. E o kit, ao ligar o Code, troca o fluxo inteiro para a forma «edições», com o Code escrevendo STATUS: o pixel-artista fez 13 commits pelo bloco e, ligado o Code, 5 WOs de edições seguidas (145 a 342 linhas) em que o Code só posicionou texto e versionou.

**O espaço.** A variante mora na seção do Code do CEREBRO gerado, que é reescrita, não somada; o «como» vai para o GUIA (sem teto). A base não paga a variante; a troca exata, que vale sem o Code, entra trocando a frase do «arquivo INTEIRO» do canal pasta. A E3 do enxugamento fica fora.

**Números** `[medido no repo e em sandbox, réplica do HEAD e34beea]`: 73 WOs (37 de código, 59,4 linhas em média; 36 só de doc, 52,8 linhas, 27 delas com até 4 arquivos); tempo do Code: 12 a 35 s nas de doc, 53 a 726 s nas de código; CEREBRO gerado: base 71.992/72.500, pior com pasta + Code 91.670 (`narrative`), pior geral 93.246/94.000 (`narrative`, mount + Code); «troca exata» no CEREBRO e no GUIA gerados: 0 ocorrências.

## D-210 — O método C no kit: no canal pasta com o Code, o chat grava tudo e a WO só vem quando se paga

**Data:** 2026-11-26 · **WO:** 0218 · **Origem:** a `D-209` (K1), decidida pelo dono em 2026-11-26; `i-N105`, `i-N111` · **Emenda:** a `D-174` (a variante do kit, M2, entra) e a `D-086` (no canal pasta com o Code, a WO deixa de ser o canal padrão de documento).

**Decisão.** No CEREBRO gerado com o Code e a pasta vinculada: (1) a seção «Desenvolvimento no Claude Code» ensina o método C — o chat grava tudo o que entra no commit, STATUS e DECISIONS inclusive; o Code gera o build, confere, publica e relata, sem escrever em doc; (2) o teste de quatro itens da `D-209`, com o motivo na primeira linha da WO, e o bloco de git fora dele; (3) o alarme permanente (`i-N105` item 2) e a troca de método como decisão escrita, com o `CONTEXT.md` na varredura (`i-N105` item 3). No canal pasta, com ou sem o Code: o arquivo que já existe muda por troca exata de ocorrência única sobre o arquivo lido no turno, nunca regerado inteiro. O «como» vai para o GUIA, na seção «Método C — a WO de conferência e o bloco»; a forma «conferencia» entra no molde de WO e na `apply-wo`, com a `i-N111` (o `git diff --cached --stat` contra o inventário, o «sim» do dono num arquivo, a troca de seção entre âncoras, o fim de linha por `git ls-files --eol`, nada de checkout); o `settings.json` libera o `git pull`. O mount fica na forma «edições». O prompt do update propõe a troca de método e só funde com o sim do dono.

**Por quê.** O kit, ao ligar o Code, levava o projeto para a forma «edições» com o Code escrevendo STATUS — a forma que a casa largou há 74 WOs, e a que o pixel-artista entrou ao ligar o Code (5 WOs de edições seguidas, sem passo que só o Code fizesse). E a troca exata, a regra que segura o método, não aparecia em lugar nenhum do que o kit gera.

**Números** `[medido na réplica do HEAD 5f26eaa com os arquivos do chat por cima]`: harness 142/142 → 143/143; CEREBRO base 71.992 → 72.140/72.500; pior com pasta + Code 91.670 → 92.960 (`narrative`); pior geral 93.246/94.000 (mount + Code, sem mudança); `C28` +Code 544 → 538/550. Prova negativa: o `validate.js` novo contra o `index.html` do HEAD → só o `C142` vermelho. Corta a **v1.168.0** (`D-158`).

## D-211 — O update focado: o `_DELTA.md`, gerado de pacote para pacote, diz só o que mudou desde a versão do projeto

**Data:** 2026-11-26 · **WO:** 0219 · **Origem:** a análise `meta/analises/261126-ANALISE-o-update-focado.md` (U3), decidida pelo dono em 2026-11-26, com o teto de 400 linhas de diff `[relatado pelo dono]`; `i-N114`, parente da `i-N16`.

**Decisão.** (1) **`tools/pacote-delta.js`**, ferramenta do lado do dev (como o `build.js`, fora do produto): recebe a versão do projeto (ou o commit), o nicho, os modos e, opcional, o perfil; tira do git o `index.html` daquela versão; gera os dois pacotes com o mesmo nicho, modos e perfil; e grava o pacote novo com um `_DELTA.md` — por arquivo, a situação (igual · só o carimbo · mudou · novo · saiu) e o diff, com o carimbo de versão neutralizado. Pasta de saída com arquivos: recusa, nada é sobrescrito. (2) **O teto:** acima de 400 linhas a fundir (fora os `do-kit`, que se trocam inteiros), o `_DELTA.md` manda o merge completo. (3) **O prompt do update e o GUIA** mandam começar pelo `_DELTA.md` quando ele vier. A página não muda: o delta é o que o chat do KCM acrescenta quando gera o pacote para um vizinho.

**Na implementação, um desvio da análise:** o `index.html` antigo se carrega com um shim próprio e mínimo (`STATE`, `NICHES`, `normNiche`, `buildUpdatePack`, `KIT_VERSION`), não com o `validate.js` da época — é mais simples e serve a qualquer versão. A versão vira commit pelo título («vX)») e, na reserva, pelo commit que introduziu `KIT_VERSION = "X"` no `index.html`.

**Números** `[medido na réplica do HEAD d6e195c, com o git do repo]`: v1.162.0 → v1.168.0, `narrative` com o Code: 29 arquivos, 8 com mudança, 113 linhas a fundir, 3 s; v1.130.0 → v1.168.0, `dev` com o Code: 23 arquivos, 15 com mudança, 422 linhas — acima do teto, merge completo; harness 143/143 → 144/144. Prova negativa: o `validate.js` novo contra o `index.html` do HEAD → só o `C143` vermelho. Corta a **v1.169.0** (`D-158`).

## D-212 — O bloco que se cola sem olhar: o `git -C` em cada linha, só o que roda, sem o shell na 1ª linha

**Data:** 2026-11-28 · **WO:** 0220 · **Origem:** `i-N116` (um bloco da Camada Zero commitou no repositório do CDC), `i-N117` (o aviso de lido do CDC), `i-N115` (a data em UTC), `i-N118` (os avisos de lido dos quatro de pixel) e o pedido do dono na KCM 34 `[relatado pelo dono, 28/11]`: o bloco sai completo e perfeito, para copiar com um botão e colar no console sem prestar atenção — nada para editar, nenhum comentário, nenhum `REM`.

**Decisão.** (1) **O bloco de git leva `git -C "<pasta>"` em cada linha** (`add`, `commit`, `push`), no lugar do `cd` que o abria; o `cd` da `D-208` fica para o bloco que não é de git. (2) **No bloco, só o que roda:** nenhuma linha de comentário (`REM`, `#`, o nome do shell), nenhum comando que o dono não pediu, nada para editar; a explicação vai fora do bloco. **Revoga** o «todo bloco diz na 1ª linha para qual shell foi escrito» da `D-206`: o `REM` quebra no PowerShell, o `#` no CMD, e não há linha de comentário que valha nos dois — falhou em campo na Camada Zero (nota `261127-1252` deles) e no pixel-desenhista (nota `261128-1000`, DEC-014 deles). Com CMD e PowerShell, só comandos que rodam iguais nos dois, um por linha, sem encadeamento, e o `npm.cmd` no lugar do `npm` (também com o PowerShell só: o `npm.ps1` cai na política de execução). (3) Pasta sem `.git`: o primeiro bloco é o do `git init`. (4) **A conferência de volta olha o `push`** (`git status -sb` sem «ahead»): a última linha é a que fica parada sem o Enter final, e quem confere é o chat, não o dono — no lugar do «o fecho pede ao dono que olhe a última linha» da `i-N117`. (5) A data local no `today` (`i-N115`); o `timeout` 124 no canal pasta; o `_DELTA.md` manda comparar os títulos `##` do pacote novo com os do vivo e lista as seções novas; o `CLAUDE.md` do kit restringe à WO de edições o Code que escreve doc.

**Por que o `-C`, e não um `cd` mais cuidadoso.** O CMD e o PowerShell não param o bloco num `cd` que falha: as linhas seguintes rodam onde o terminal estava. O `-C` faz cada linha dizer a própria pasta — com a pasta errada, cada uma falha sozinha, e nenhuma commita noutro repositório. É comum aos dois shells e dispensa o `&&` (que o PowerShell 5.1 não tem) e o `if ($LASTEXITCODE …)` (que o CMD não tem). **O contra:** linhas mais longas; e o `-C` numa pasta sem `.git` sobe até o repositório de cima, como o `cd` — daí o (3).

**O que o disco mostrou do caso de 27/11** `[medido nos repositórios do CDC e da Camada Zero]`: o repositório da Camada Zero já existia desde 09h01 (a premissa da `i-N116` estava errada); o `d956c98` das 18h41 saiu com a identidade de git do CDC e levou as 6 mudanças do chat do CDC — o terminal estava na pasta do CDC; às 21h12 o bloco do CDC deu «nothing to commit» por isso; a Camada Zero refez o commit em 28/11 (`a85a7bb`). Se o bloco das 18h4x veio sem o `cd`, ou se a linha do `cd` colou numa linha que tinha ficado digitada sem rodar (o terminal do dono mostrou isso duas vezes), o disco não diz; o `-C` cobre os dois.

**Números** `[medido na réplica do HEAD 9f40b17]`: `index.html` 1.091.338 → 1.092.161 bytes; `C28` +Code 538 → 545/550, a linha do SO 253 → 241; a base do CEREBRO 72.140 → 72.438/72.500 (sobram 62); a pior configuração 93.246 → 93.443/94.000; harness 144/144 → 145/145. Corta a **v1.170.0** (`D-158`).

## D-213 — O nicho Pixel Art pela família: o campo do projeto não herda da sessão anterior, e o molde pergunta quem desenha

**Data:** 2026-11-30 · **WO:** 0221 · **Origem:** a análise `meta/analises/261130-ANALISE-o-nicho-pixel-pela-familia.md` (`i-N121`), aprovada pelo dono em 30/11 — «aprovo a análise do nicho Pixel Art (as onze correções)» `[relatado pelo dono]` —, e a nota `261129-1431` (o marcador que vai na cópia).

**Decisão.** (1) **O campo do projeto não herda da sessão anterior; o do dono herda:** trocar o nome do projeto (por outro, não vazio) repõe a fase na primeira opção — e a fase do Pixel Art ganha «Arranque / pesquisa» como primeira —; o sistema operacional escolhido vale para todo nicho (uma chave só no navegador). (2) **Pixel Art:** «Cenário/livre» vira «Variável (por família/porte)»; o contorno sai dos chips de técnica e vira escolha única; o campo **«Quem desenha»** troca o princípio 20 e a convenção (o assistente desenha, o dono julga; ou os dois); **«Faz cenário? — não»** tira o `TILESET.md`; o `TECNICAS.md` é opcional do nicho; o CEREBRO do nicho ensina as pastas que nascem no primeiro uso; o SPRITES cataloga asset, peça ou família. **Sem escolha, o nicho fica como o molde** — o pacote de quem não escolheu não muda. (3) **Todo nicho:** o `CLAUDE.md` lê o arquivo-âncora do nicho, pela mesma regra do ritual; o README do projeto novo sai sem a data e sem «zip»; o ritual das Instruções manda pedir a pasta-pai quando ela não está concedida; no canal pasta com o Code, o prompt de fecho e a nota do CEREBRO seguem o método do CEREBRO. (4) **A cópia do prompt** tira também o marcador do meio do corpo, com o rótulo dele, quando o campo está vazio.

**Por que o ajuste pelo construtor, e não um nicho novo.** A família inteira é «peça sem cor + motor + receita», e um nicho próprio seria a forma completa (a opção C da análise); ainda é cedo, e o que doía era o molde dizer o contrário do que o dono pediu. O ajuste é um mecanismo geral (`ajustesBuilder`: troca de comportamento, troca de convenção, arquivo que sai), como a `variantes` da `D-179`, e serve a outro nicho que precise.

**O contra:** o nome que muda repõe a fase também quando o dono só corrige um erro de digitação no nome; é um clique para voltar, e o aviso de lido dos vizinhos dirá se incomoda.

**Números** `[medido na réplica do HEAD 91c6493]`: `index.html` 1.092.161 → 1.100.422 bytes; `C28` sem mudança nos máximos (padrão 5.985/6.900, +Code 545/550, combo+SO 7.371/7.600); a base do CEREBRO 72.438/72.500; harness 145/145 → 146/146. Corta a **v1.171.0** (`D-158`).

## D-214 — A cópia do prompt tira o marcador do fim antes do do meio

**Data:** 2026-12-01 · **WO:** 0222 · **Origem:** o relatório da wo0221 (`../notas-arquivadas/261201-0622-code-kcm-apply-wo0221.txt`, item 5.1): com o campo vazio, 57 de 203 cópias terminavam em «---» (os prompts A, B e F nos 19 nichos) `[medido pelo Code]`.

**Decisão.** O `promptCopyText` tira primeiro o marcador do fim (o «---» com o «[SUA SOLICITAÇÃO]»), e só depois a linha entre colchetes do meio com o rótulo dela. O `C145` confere a cópia de todo prompt com campo nos 19 nichos (nenhuma termina em «---» nem no marcador) e passa a exercitar o «Os dois» do «Quem desenha», cuja troca é por texto exato.

**Por que o harness não pegou:** o `C129` conferia o padrão «---\n[...]», que a regex nova desfazia pela metade, e o `C145` testava um corpo sem marcador de fim. **A lição:** check de texto gerado testa o resultado em todos os geradores, não num exemplo escrito à mão.

**Números** `[medido na réplica do HEAD 84fe420]`: `index.html` 1.100.422 → 1.100.557 bytes; harness 146/146. Corta a **v1.171.1** (patch, `D-199`: só a tela).

## D-215 — Os perfis dos vizinhos no repositório, a 1ª leva da E3 e os pedidos dos avisos de lido

**Data:** 2026-12-01 · **WO:** 0223 · **Origem:** o pedido do dono em 01/12 («os perfis versionados, o E3 e os itens da i-N118, i-N119 e i-N122») `[relatado pelo dono]`; os avisos de lido do CDC (02), do PixelStudio (02), do SNeL (06) e da My Little Lady (05).

**Decisão.** (1) **Os perfis moram no repositório:** `tools/perfis/<projeto>.json`, um por vizinho, com a pasta-pai, o nicho, o Code, a versão **fundida** (null = a confirmar pelo aviso de lido) e a **enviada**, e o perfil do `--perfil`; o chat atualiza as duas versões na conferência de volta de cada aviso. `tools/leva.js` gera a leva inteira com o `gerar()` do `pacote-delta.js`; o contador da carta não mora no perfil (é a maior carta existente + 1, lida na pasta). (2) **A E3, 1ª leva:** o detalhe de duas regras longas de higiene vai para o GUIA, como o «como» da Análise e do Refino na E2 (`D-204`): o texto muda de lugar, não de forma; o CEREBRO fica com a regra, as obrigações e o ponteiro. A regra da releitura da pasta, a terceira mais longa, ficou: a tabela `CANAL_PASTA` a reescreve por pares exatos, e mexer nela é outra leva. (3) **O update** não pede o painel que já chega no contexto, faz o merge antes de outro pedido, conta o carimbo sem as WOs, e o `_DELTA.md` avisa do trecho que já existe com outras palavras. (4) **O método C** completa a casa: o `/wrap` não escreve doc, a linha do `.claude/` e o molde de WO falam a língua dele. (5) **O bloco de terminal que não é de git abre com `pushd`** no Windows. (6) **O custom composto acha a âncora** nos arquivos que a composição trouxe.

**Descartado:** o `zz notas-arquivadas/` como nome do kit (mudaria a pasta de todos os vizinhos).

**Números** `[medido na réplica do HEAD 3bb16b9]`: a base do CEREBRO 72.438 → 71.262 bytes (teto 72.500); `index.html` 1.100.557 → 1.105.142 bytes; harness 147/147. Corta a **v1.172.0** (minor, `D-158`: o kit gera diferente).

## D-216 — A recusa em `.claude/` é o padrão do kit, o painel se lê pela ferramenta do Projeto e o `_DELTA.md` diz a âncora da inserção pura

**Data:** 2026-12-17 · **WO:** 0224 · **Origem:** a carta 12 do Mapoteca (20/11), respondida pela carta 13 do KCM (17/12); os avisos de lido da leva v1.172.0 — SNeL (08), pixel-character (04 e 05), CDC (04) — `[relatado pelos vizinhos]`; o pedido do dono em 17/12 («escreva a WO de kit com a i-N123 e a i-N124»).

**Decisão.** (1) **`.claude/`:** a ponte do chat e o Claude Code recusam gravar ali de propósito — proteção da configuração que governa as permissões do agente (as issues públicas 36155, 38806 e 39068 do Claude Code; a ponte descreve as pastas de dados do Claude como fora de alcance). O padrão do kit passa a ser a pasta-pai + a cópia do dono + a WO que confere o `sha1`; gravar no lugar é exceção, uma tentativa por conversa, sem contornar. O prompt do update não manda mais a WO do merge instalar as skills. Substitui a parte do `.claude/` da `D-173` e da `D-215`. (2) **O painel:** quando a conversa tiver a ferramenta do Projeto (`project_info`), o painel se lê por ela. (3) **O `_DELTA.md`:** o trecho sem linha «-» traz no cabeçalho `@@` a linha-âncora (a última linha de contexto não vazia antes do primeiro «+», e quantas vazias a seguem); nas seções que o perfil liga, a seção inteira se compara. (4) **`C147`**; o `C140` e o `C146` trocam a frase velha pela nova, mantendo o que conferem.

**Descartado:** pedir ao dono que libere `.claude/` nas permissões (não libera: medido nos relatos públicos); fazer o executor instalar as skills (também barrado). **Fica fora do repositório:** a pergunta «a ponte recusou?» na próxima carta de leva — as cartas saem de um script do chat (`$HOME/kcmtools/cartas172.py`), não do `tools/leva.js`.

**Números** `[medido na réplica do HEAD 490d89e]`: a base do CEREBRO 71.262 → 71.142 bytes (teto 72.500); o pior caso narrative/mount+Code 92.267 → 92.147 (teto 94.000); as Instruções sem mudança (+Code 545/550); `index.html` sem CR 1.099.187 → 1.099.407 bytes; harness 148/148. Prova negativa: com o `pacote-delta.js` do HEAD, o `C147` fica vermelho («o trecho so de insercao nao diz a ancora»). Corta a **v1.173.0** (minor, `D-158`: o kit gera diferente).

## D-217 — A ponte do chat ora grava, ora recusa `.claude/`: corrige a `D-216`

**Data:** 2026-12-17 · **WO:** 0225 · **Origem:** os avisos de lido da leva v1.172.0 de treze projetos de pixel, achados na pasta-pai de cada um em 17/12 (`i-N125`) `[relatado pelos vizinhos]`; o pedido do dono em 17/12 («Opção A: escreva a WO v1.173.1 com a correção do `.claude/` e os itens 1 e 2 da i-N125»).

**Decisão.** (1) **A `D-216` errou na ponte:** a recusa em `.claude/` não é regra nem mudança no tempo — entre 01 e 12/12 a ponte gravou em oito projetos e recusou em três. A linha do CEREBRO e o prompt do update voltam a «tente gravar no lugar e releia; recusou, pasta-pai + a cópia do dono, sem contornar». **Fica da `D-216`:** o executor nunca grava em `.claude/` (proteção do produto) e a WO do merge não instala as skills. (2) **O GUIA:** a ponte pode recusar sobrescrever arquivo que a conversa não leu por ela (`device_stage_files` antes, `expectedMtimeMs` na gravação). (3) **O `_DELTA.md`:** compara-se também a ordem das seções `##`. (4) **`C148`**; o `C140`, o `C146` e o `C147` com a frase corrigida. A carta 14 ao Mapoteca corrige a 13.

**Por que a `D-216` errou:** a carta 12 do Mapoteca e as medidas de outubro foram lidas sem os avisos de dezembro, que estavam nas pastas-pai dos vizinhos e não na do KCM; a linha do tempo «todas as gravações antes de todas as recusas» só valia para o que o KCM tinha visto.

**Números** `[medido na réplica do HEAD c76514f]`: ver o CHANGELOG v1.173.1. Corta a **v1.173.1** (patch: corrige texto gerado da v1.173.0, como a `D-214`).

## D-218 — O nicho Hardware & Bancada, o 20º

**Data:** 2026-12-17 · **WO:** 0226 · **Origem:** a análise `meta/analises/261217-ANALISE-o-nicho-de-hardware.md` e a decisão do dono em 17/12: «Opção A, nome Hardware & Bancada, o desktop num projeto pessoal com o notebook; escreva a WO do nicho» `[relatado pelo dono]`.

**Decisão.** (1) **O nicho `hardware`** entra no kit a partir do `hardware.js` de 03/09 (a WO 0065 que o hardware-souza descartou em 15/09, DEC-002 dele), revisto contra o campo: a linha de base vira parte do comportamento «uma variável por vez»; «a tomada não se mede» entra no comportamento de segurança e nas convenções; quatro convenções novas (a linha de base, o log de sensor em CSV, a coleta com a máquina boa, a tomada); `DECISOES.md` vira `DECISIONS.md` (o nome da camada universal); entram `STATUS.md`, `GLOSSARY.md` e `LOG-TEMPLATE.md`; a âncora é o `BANCADA.md`; um chip de compra no bloco do nicho. (2) **O teto:** papéis curtos em todos os arquivos e dez convenções só no CEREBRO (`conventionsSoCerebro`). (3) **Os projetos:** o hardware-souza (de `dev`) e o Notebook (de `research`) migram por pacote com troca de nicho, merge completo, cada um na conversa dele; o desktop nasce num projeto pessoal junto com o notebook. (4) **`C149`**; o `G1` e o check do shim contam 20.

**Descartado:** a variante do Pesquisa (não cobre bancada nem compra), o `custom` composto (nenhum nicho traz medição ou segurança física) e nada (a tradução dev → oficina a cada leva; o protocolo de multímetro do Notebook que mede na tomada).

**Números** `[medido na réplica do HEAD fa8c71a]`: as Instruções do `hardware` no padrão abaixo de 5.985 (o pior do kit, que não muda); `C28` ok em 320 configurações; a base do CEREBRO 71.208/72.500 (sem mudança: o teto é dos nichos antigos); `index.html` sem CR 1.099.639 → 1.149.749 bytes; harness 20/20 · 151/151. Corta a **v1.174.0** (minor, `D-158`).

## D-219 — As pastas da família Pixel Art sem o `pixel-`; o prefixo só no GitHub

**Data:** 2026-12-22 · **WO:** nenhuma · **Origem:** o pedido do dono e a análise `meta/analises/261222-ANALISE-tirar-o-pixel-das-pastas.md`: «Aprovo renomear as 15 pastas de uma vez […] O faça» `[relatado pelo dono]`.

**Decisão.** (1) Os 15 projetos de `C:\Users\alexk\Artista\- Pixel Artista\` passam de `pixel-<nome>\pixel-<nome>` para `<nome>\<nome>`; o `metroidvania` já nasceu assim. (2) O repositório do GitHub continua `pixel-<nome>`, e o nome do Projeto no Claude fica a critério do dono. (3) Os perfis em `tools/perfis/` mantêm o nome de arquivo e o campo `projeto` com o prefixo, porque o pacote compara com o que o projeto recebeu; só o campo `pasta` muda. (4) Cada projeto conserta os seus caminhos, pela carta do KCM; cartas, logs e decisões antigas não se reescrevem.

**Como foi feito** `[medido]`: o chat renomeou pela ponte, com as 15 árvores sem mudança pendente e empurradas. Conferido em cada um: o HEAD igual e a mesma lista de arquivos nos dois níveis. 15 cartas, uma em cada pasta-pai.

**Descartado:** só os novos sem prefixo (dois padrões para sempre); um por vez (quatro projetos leem dos irmãos); só a pasta de fora.

## D-220 — A família Pixel Art com nomes pelo trabalho, direto em `Artista\`

**Data:** 2026-12-22 · **WO:** nenhuma · **Origem:** a análise `meta/analises/261222-ANALISE-nomes-dos-projetos-de-pixel-art.md` e o dono: «Aprovo os 12 nomes e o GitHub acompanha», com o pedido de levar os projetos para `Artista\` e reorganizar as extensões antigas `[relatado pelo dono]`. Substitui a parte de lugar e de nome no GitHub da `D-219`.

**Decisão.** (1) **Nomes:** arquiteto → `cenario-topo`; engenheiro → `cenario-lateral`; character → `personagem-topo`; personal → `personagem-lateral`; monsters → `criaturas-topo`; enemies → `criaturas-lateral`; desenhista → `heroi-lateral`; projetista → `itens`; duble → `efeitos`; mestre → `habilidades`; mecanico → `maquinas`; artista → `pacotes-itch`. Ficam `interface`, `plataforma`, `top-down` e `metroidvania`. (2) **Lugar:** os 16 e o PixelStudio direto em `C:\Users\alexk\Artista\`. (3) **GitHub:** `pixel-<nome novo>`, renomeado pelo dono. (4) **As antigas:** oito extensões e as especificações em `- aseprite\`, com `LEIA-ME.md`; imagens e pacotes de terceiros em `- referencias\`. (5) **`- Pixel Tools\aseprite-mcp` não se move:** é o servidor em uso, configurado pelo caminho. (6) O nome antigo em citações vale como apelido; caminho se conserta, pela carta. (7) Nos perfis, o arquivo e o campo `projeto` ganham o nome novo; o `topbar.project` segue o antigo até o projeto trocar o título das Instruções.

**Medido.** HEAD e lista de arquivos iguais nos 16 depois de mover.

## D-221 — O CEREBRO da casa fica curto; o método longo se lê sob demanda

**Data:** 2026-12-24 · **WO:** wo0227 · **Origem:** a `i-N131` (o KCM ainda se paga?), a análise `meta/analises/261224-ANALISE-o-que-do-kcm-ainda-se-paga.md` e o dono: «Adote o CEREBRO curto no KCM e escreva a WO». **Status:** ativa, em prova até 2027-01-07.

**Contexto.** O CEREBRO tinha 63,8 mil caracteres, lidos em toda abertura, com regras que se contradiziam. Num teste de 96 rodadas `[medido, 24/12]`, uma versão de 4,3 mil acertou o mesmo que ele (24/24), 35% mais barata; sem CEREBRO, 15/24, sempre errando fato da casa.

**Decisão.** (1) `meta/CEREBRO.md` passa a ter só o fato da casa cuja falta faria errar, com teto de 8 mil caracteres (5.353 na adoção). (2) O texto antigo vai, sem reescrever, para `meta/CEREBRO-DETALHE.md`, que não se lê na abertura; a tabela «Quando abrir o detalhe» diz a hora de cada seção. Divergiu, vale o curto. (3) `C150` guarda o teto, seis fatos e as seções citadas; as cláusulas do `C43` valem nos dois arquivos somados. (4) Nota de revisão não volta ao CEREBRO: a história mora aqui e no git. (5) Só a casa: o kit e os vizinhos esperam o fim da prova.

**O que saiu → onde está.** Onze notas de revisão (v1.27.0 à wo0064) → DECISIONS, CHANGELOG e git. O resumo do projeto e o ritual de abertura → reescritos no curto. «Confirma em uma frase o que entendeu antes de executar» → saiu. O resto → `meta/CEREBRO-DETALHE.md`.

**Limites.** O texto adotado tem mil caracteres a mais que o testado (a tabela do detalhe e o teto) e não foi testado de novo. O teste não mediu conversa longa.

**A prova.** Erro que o texto antigo teria evitado se anota no STATUS, com a regra que faltou, e a regra volta ao curto. Em 07/01/2027: sem erro grave, segue para o kit, com análise própria; com erro que se repete, o dono decide se volta. Desfazer é um `git revert`.

**Descartado:** cortar e apagar o texto longo; transformar cada seção em skill (`.claude/` é mais difícil de gravar, e o chat já lê arquivo por pedido); levar já ao kit.

## D-222 — O STATUS da casa se parte: o mês corrente no vivo, o resto no arquivo

**Data:** 2026-12-29 · **WO:** nenhuma (só doc) · **Origem:** a análise `meta/analises/261229-ANALISE-metodos-da-casa.md`, ponto 1, e o dono: «Aprovo partir o STATUS». **Status:** ativa.

**Contexto.** O STATUS se dizia rolante e não rolava: 482 mil caracteres, com uma linha só de 28 mil `[medido]`. Ninguém o lia inteiro.

**Decisão.** (1) O `meta/STATUS.md` fica com o cabeçalho, o alarme do método C, a versão e os itens de 01/12/2026 em diante: 46 mil caracteres no corte. (2) O que veio até 30/11 vai, sem reescrever e na mesma ordem, para `meta/STATUS-ARQUIVO.md`: 437 mil. (3) A linha da versão deixa de listar o que cada checagem guarda: isso está no `validate.js`, e a lista antiga está no arquivo. (4) Na virada do mês, os itens do anterior vão para o fim do arquivo, menos os da última conversa.

**O que saiu → onde está.** Tudo → `meta/STATUS-ARQUIVO.md`: o cabeçalho antigo, as wo0131 a wo0220, as sessões de junho a outubro e as seções da v1.33.0 (próximos, fase, pendências, mount, validação, mapa do código, convenções). Do original, só mudaram no vivo as duas linhas que descreviam o arquivo e o tamanho da linha da versão. Nada foi apagado.

**Prova.** Numa réplica do `HEAD`: o trecho antigo inteiro dentro do arquivo e o novo inteiro dentro do vivo; harness 20/20 · 152/152 antes e depois; e dois defeitos plantados acusados, a linha da versão apagada (`C54`) e o arquivo ausente (`C102`).

**Limites.** O `C103`, que confere se análise e WO citadas existem, não lê o arquivo novo: incluí-lo pede mudar o `validate.js`, por WO. A virada do mês não tem checagem que a cobre.

**Descartado:** apagar o antigo e confiar no git; resumir o antigo, que é reescrever história.
