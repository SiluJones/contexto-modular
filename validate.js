// validate.js — harness do Kit de Contexto Universal (reconstruido da receita CONTEXT §3)
// Uso: node validate.js [caminho/para/index.html]   (default: index.html)
// REGRA DE OURO: 18/18 nichos, 0 erros. Anti-testes em anti-test.js.
const fs = require("fs");
const { JSDOM } = require("jsdom");

const SHIM = 'window.__T = {OSENV, OS_CMDNOTE, INSTR_TETO_MODOS, MODO_ORCAMENTO, structuredFlatdropignore, NICHES, STATE, BEHAVIORS_BASE, normBehaviors, normNiche, normBuilderSection, buildInstr, buildClaudeMd, effectiveFiles, groupModeOn, buildHub, NICHE_CODE, computeCodes, buildSkillMd, buildCodeKitFiles, workBadges, buildUpdatePack, buildUpdatePrompt, buildWoTemplate, fileBehaviorLabel, REVOCATIONS, generatedContextFiles, PROMPTS_BASE, INSTR_TETO, KIT_VERSION, updatePackFolder, structuredZipName, respostaEsperada, setView, rolagemDoNicho, perfilDoPacote, renderBuilderSection, renderConventionsBlock, verMaior, revogadaMaisNova, renderUpdateDialog, CANAL_PASTA, canalPasta, nicheEfetivo, migrateKcmStorage, forgetKcmStorage, kcmStorageKeys, LS_LEGADO, LS_NICHE, LS_STATE, LS_PRESETS, LS_PRESET_CURR, LS_HUB, localStorage, composeFromNiches, toPreset, mergeCustom, buildGuiaKit, promptCopyText, renderPrompts, renderTopbar, renderNicheCards, savedPresetCardsHTML, document, PFILL_MAX_LINHAS, autoGrowFill, enhanceCollapsibleGroups, vigiarTopo};'
  // wo0213 (D-206): nomes novos entram guardados, para o harness novo ainda carregar o index.html antigo (a prova negativa)
  + ' window.__T.OUT_TABS = typeof OUT_TABS !== "undefined" ? OUT_TABS : null; window.__T.outTabText = typeof outTabText !== "undefined" ? outTabText : null; window.__T.structuredReadme = structuredReadme; window.__T.OS_LABELS = OS_LABELS; window.__T.updatePreview = updatePreview;'
  // wo0221 (D-213): guardados como os de cima
  + ' window.__T.faseDoProjetoNovo = typeof faseDoProjetoNovo !== "undefined" ? faseDoProjetoNovo : null; window.__T.docAncora = typeof docAncora !== "undefined" ? docAncora : null;'
  + ' window.__T.composerSectionHTML = typeof composerSectionHTML !== "undefined" ? composerSectionHTML : null;';

function loadT(htmlPath){
  const html = fs.readFileSync(htmlPath, "utf8");
  const m = html.match(/<script>([\s\S]*?)<\/script>/);
  if(!m) throw new Error("bloco <script> nao encontrado em " + htmlPath);
  let code = m[1];
  code = code.replace(/\nboot\(\);?\s*$/m, "\n" + SHIM + "\n");
  if(!code.includes("window.__T")) code += "\n" + SHIM + "\n";
  // node --check do script extraido (sintaxe)
  new Function(code); // lanca SyntaxError se invalido
  const dom = new JSDOM("<!DOCTYPE html><html><head></head><body></body></html>", {
    runScripts: "dangerously", url: "https://localhost/", pretendToBeVisual: true
  });
  const s = dom.window.document.createElement("script");
  s.textContent = code;
  dom.window.document.body.appendChild(s);
  if(!dom.window.__T) throw new Error("__T nao foi populado (erro de execucao do script)");
  return dom.window.__T;
}

// ---- runner ----
const path = process.argv[2] || "index.html";
const results = [];
let T;
function check(name, fn){
  try { const d = fn(); results.push({name, ok:true, detail: d||""}); }
  catch(e){ results.push({name, ok:false, detail: e.message}); }
}
function assert(cond, msg){ if(!cond) throw new Error(msg||"assercao falhou"); return true; }

try { T = loadT(path); }
catch(e){ console.error("FALHA AO CARREGAR:", e.message); process.exit(2); }

const ids = Object.keys(T.NICHES);
// wo0185 (D-188): o que o kit gera para o assistente ler sao dois arquivos — o CEREBRO e o GUIA-DO-KIT.
// Check que procura frase de secao que se mudou para o GUIA le os dois juntos: muda a FONTE, nunca a assercao.
function CG(n){ return T.buildClaudeMd(n) + "\n" + T.buildGuiaKit(n); }

// ============ GLOBAIS ============
check("G1 shim/__T populado, 14 chaves, 20 nichos", () => {
  assert(T && Object.keys(T).length >= 12, "poucas chaves no shim");
  assert(ids.length === 20, "esperado 20 nichos, achou " + ids.length);
  return ids.length + " nichos";
});

check("G2 BEHAVIORS_BASE = 13 (P12/P13 no fim)", () => {
  assert(T.BEHAVIORS_BASE.length === 13, "esperado 13, achou " + T.BEHAVIORS_BASE.length);
  const last = T.BEHAVIORS_BASE.slice(-2).map(b=>b[0]);
  assert(last[0] === "shrink_hygiene" && last[1] === "research_refute", "P12/P13 fora de ordem: " + last.join(","));
  return "13 ok";
});

check("G3 buildHub smoke (Canone Central + D1..D6 + codigos curados)", () => {
  const hub = T.buildHub();
  assert(/C.none Central/.test(hub), "sem Canone Central");
  assert(/Identificad/.test(hub), "sem tabela de identificadores");
  ["D1","D2","D3","D4","D5","D6"].forEach(d => assert(new RegExp("\\b"+d+"\\b").test(hub), "sem "+d));
  return "len " + hub.length;
});

check("G3b variador de duplicata (DEV0/DEV1; unico sem sufixo)", () => {
  const dup = T.computeCodes([{niche:"dev"},{niche:"dev"},{niche:"design"}]);
  assert(dup[0] === "DEV0" && dup[1] === "DEV1", "variador falhou: " + JSON.stringify(dup));
  assert(dup[2] === "DSGN", "codigo curado design errado: " + dup[2]);
  const one = T.computeCodes([{niche:"dev"}]);
  assert(one[0] === "DEV", "unico nao deveria ter sufixo: " + one[0]);
  return JSON.stringify(dup);
});

check("G4 switch HUB round-trip (dev: no->sem / yes->com; grupo fora do topbar)", () => {
  const dev = T.normNiche(T.NICHES.dev);
  assert(!(dev.topbar||[]).some(t=>t.id==="groupMode"), "groupMode NAO deveria mais estar no topbar (moveu pro painel Modo de trabalho)");
  T.STATE.workmode = T.STATE.workmode || {};
  T.STATE.workmode.groupMode = "no";
  const noHub = T.buildClaudeMd(dev);
  T.STATE.workmode.groupMode = "yes";
  const yesHub = T.buildClaudeMd(dev);
  T.STATE.workmode.groupMode = "no";
  assert(!/HUB/.test(noHub), "groupMode=no nao deveria ter HUB");
  assert(/HUB/.test(yesHub), "groupMode=yes deveria ter HUB");
  assert(noHub !== yesHub, "round-trip nao alterou o CEREBRO.md");
  return "ok";
});

check("G5 switch ASU round-trip (dev: no->sem / yes->com diretriz+comando)", () => {
  const dev = T.normNiche(T.NICHES.dev);
  assert(!(dev.topbar||[]).some(t=>t.id==="asuMode"), "asuMode NAO deveria mais estar no topbar (moveu pro painel Modo de trabalho)");
  T.STATE.workmode = T.STATE.workmode || {};
  T.STATE.workmode.asuMode = "no";
  const noAsu = T.buildClaudeMd(dev);
  T.STATE.workmode.asuMode = "yes";
  const yesAsu = T.buildClaudeMd(dev);
  T.STATE.workmode.asuMode = "no";
  assert(!/Sa.da de c.digo via ASU/.test(noAsu), "asuMode=no nao deveria ter a diretriz ASU");
  assert(/Sa.da de c.digo via ASU/.test(yesAsu), "asuMode=yes deveria ter a diretriz ASU");
  assert(/python -m src apply/.test(yesAsu), "diretriz ASU sem o comando de aplicacao");
  assert(/INSTRUCTION_GUIDE\.md/.test(yesAsu), "diretriz ASU sem apontar o guia");
  assert(noAsu !== yesAsu, "round-trip do ASU nao alterou o CEREBRO.md");
  return "ok";
});

check("G6 skills-pack (narrative: controle no builder, default LIGADO, fora do topbar; ponteiro no CEREBRO)", () => {
  const narr = T.normNiche(T.NICHES.narrative);
  T.STATE.builder = T.STATE.builder || {};
  // default LIGADO: builder sem skillsMode => skills ativas
  delete T.STATE.builder.skillsMode;
  const defSk = T.buildClaudeMd(narr);
  assert(/Skills de escrita/i.test(defSk), "default deveria ser LIGADO (secao de skills presente sem setar nada)");
  T.STATE.builder.skillsMode = "no";
  const noSk = T.buildClaudeMd(narr);
  T.STATE.builder.skillsMode = "yes";
  const yesSk = T.buildClaudeMd(narr);
  delete T.STATE.builder.skillsMode;
  assert(!/Skills de escrita/i.test(noSk), "skillsMode=no nao deveria ter a secao de skills");
  assert(/Skills de escrita/i.test(yesSk), "skillsMode=yes nao deveria ter a secao de skills");
  // ponteiro: os NOMES das 4 skills aparecem na tabela de gatilhos
  assert(/escrita-serial/.test(yesSk) && /checagem-continuidade/.test(yesSk) && /voz-calibragem/.test(yesSk) && /textura-mundo/.test(yesSk), "ponteiro sem alguma das 4 skills");
  // corpo NAO vaza pro CEREBRO
  assert(!/name: escrita-serial/.test(yesSk), "corpo da skill (frontmatter) vazou pro CEREBRO — deveria ficar so no zip");
  assert(!/<!-- Preencha com o específico/.test(yesSk), "stub vazou pro CEREBRO — deveria ficar so no zip");
  assert(!/pode apagar este ap.ndice/i.test(yesSk), "instrucao autodestrutiva nao pode existir no CEREBRO");
  assert(/skills\.zip/i.test(yesSk), "ponteiro sem apontar o pacote skills.zip");
  assert(noSk !== yesSk, "round-trip do skills-pack nao alterou o CEREBRO.md");
  // buildSkillMd rende um SKILL.md valido
  const md = T.buildSkillMd(narr.skillsPack.skills[0]);
  assert(/^---\nname: escrita-serial\ndescription: /.test(md), "buildSkillMd sem frontmatter valido");
  assert(/Aplicação neste projeto/.test(md), "buildSkillMd sem a secao 'Aplicacao neste projeto'");
  // o controle SAIU do topbar (nao esta mais entre os toggles universais)
  assert(!(narr.topbar||[]).some(t=>t.id==="skillsMode"), "skillsMode NAO deveria mais estar no topbar (moveu pro builder)");
  const dev = T.normNiche(T.NICHES.dev);
  assert(!(dev.topbar||[]).some(t=>t.id==="skillsMode"), "dev nunca teve skillsMode no topbar");
  return "ok";
});

check("G7 modo Code (dev: kit vira download separado, ponteiro no CEREBRO, sem inline nem 'apagar')", () => {
  const dev = T.normNiche(T.NICHES.dev);
  assert(!(dev.topbar||[]).some(t=>t.id==="codeMode"), "codeMode NAO deveria mais estar no topbar (moveu pro painel Modo de trabalho)");
  T.STATE.workmode = T.STATE.workmode || {};
  T.STATE.workmode.codeMode = "no";
  const noC = T.buildClaudeMd(dev);
  T.STATE.workmode.codeMode = "yes";
  const yesC = T.buildClaudeMd(dev);
  T.STATE.workmode.codeMode = "no";
  assert(!/Kit de arranque do Claude Code/i.test(noC), "codeMode=no nao deveria ter a secao do kit");
  assert(/Kit de arranque do Claude Code/i.test(yesC), "codeMode=yes deveria ter a secao (ponteiro) do kit");
  assert(/claude-code-kit\.zip/i.test(yesC), "ponteiro sem apontar o pacote claude-code-kit.zip");
  assert(!/pode apagar este ap.ndice/i.test(yesC), "instrucao autodestrutiva 'apagar apendice' nao pode existir no CEREBRO");
  assert(!/Arquivo-raiz lido pelo Claude Code em todo turno/.test(yesC), "conteudo do CLAUDE.md vazou inline pro CEREBRO — deveria ficar so no zip");
  assert(!/"deny": \["Bash\(rm -rf/.test(yesC), "conteudo do settings.json vazou inline pro CEREBRO — deveria ficar so no zip");
  assert(noC !== yesC, "round-trip do modo Code nao alterou o CEREBRO.md");
  const f = T.buildCodeKitFiles();
  assert(/^# (.+ — g|G)uia para o Claude Code\n/.test(f.claudeMd) && /< 200 linhas/.test(f.claudeMd), "CLAUDE.md starter invalido");
  assert(/"permissions"/.test(f.settings) && /"deny"/.test(f.settings), "settings.json starter invalido");
  assert(/^---\nname: apply-wo\ndescription: /.test(f.applyWo) && /disable-model-invocation: true/.test(f.applyWo), "apply-wo nao esta no formato Skill atual");
  assert(/^---\nname: wrap\ndescription: /.test(f.wrap) && /disable-model-invocation: true/.test(f.wrap), "wrap nao esta no formato Skill atual");
  return "ok";
});

check("G8 selos de estado: presente quando liga / ausente quando desliga / ordem estavel (grupo, Code, ASU)", () => {
  T.STATE.workmode = T.STATE.workmode || {};
  T.STATE.workmode.groupMode = "no"; T.STATE.workmode.codeMode = "no"; T.STATE.workmode.asuMode = "no";
  assert(T.workBadges().length === 0, "nenhum modo ligado deveria dar 0 selos");
  T.STATE.workmode.groupMode = "yes"; T.STATE.workmode.codeMode = "yes"; T.STATE.workmode.asuMode = "yes";
  const all = T.workBadges().map(s=>s.id);
  assert(all.length === 3, "3 modos ligados deveriam dar 3 selos, deu " + all.length);
  assert(all.join(",") === "group,code,asu", "ordem instavel: " + all.join(","));
  T.STATE.workmode.groupMode = "no"; T.STATE.workmode.codeMode = "no";
  const one = T.workBadges();
  assert(one.length === 1 && one[0].id === "asu", "so ASU ligado deveria dar so o selo ASU");
  assert(/»/.test(one[0].glyph), "selo ASU deveria usar o chevron duplo »");
  T.STATE.workmode.asuMode = "no";
  return "ok";
});

// ============ POR NICHO (18) ============
const COMP = "Princípios universais (definição completa no CEREBRO.md)";
ids.forEach(id => {
  check("N["+id+"] Instr+CEREBRO, teto INSTR_TETO, universais comprimidos, sem undefined, IDEAS/HUB, chips", () => {
    const n = T.normNiche(T.NICHES[id]);
    const instr = T.buildInstr(n);
    const cmd = T.buildClaudeMd(n);
    assert(instr && instr.length > 200, "Instrucoes vazias/curtas");
    assert(cmd && cmd.length > 1000, "CEREBRO.md vazio/curto");
    assert(instr.length <= T.INSTR_TETO, "Instrucao excede " + T.INSTR_TETO + ": " + instr.length);
    assert(instr.includes(COMP), "linha comprimida dos universais ausente");
    // P12/P13 dentro da linha comprimida
    const compline = instr.split("\n").find(l => l.includes(COMP)) || "";
    assert(/encolher/i.test(compline), "P12 (higiene ao encolher) ausente na linha comprimida");
    assert(/refut/i.test(compline), "P13 (refutar) ausente na linha comprimida");
    assert(!/undefined/.test(instr), "'undefined' nas Instrucoes");
    assert(!/undefined/.test(cmd), "'undefined' no CEREBRO.md");
    // arquivos: exatamente 1 IDEAS, 0 HUB.md
    const files = T.effectiveFiles(n).map(f => f.name);
    const ideas = files.filter(nm => /^IDE(A|IA)S\.md$/i.test(nm));
    assert(ideas.length === 1, "IDEAS.md deveria aparecer 1x, achou " + ideas.length);
    assert(!files.some(nm => /HUB\.md/i.test(nm)), "HUB.md nao deve entrar no download por-nicho");
    // chips FIX-004: opts sempre [v,l]
    const sec = n.builderSection;
    if(sec){
      const norm = T.normBuilderSection(sec);
      const grupos = norm.items || norm.groups || [];   // formato normalizado e .items (FIX spec0042)
      assert(grupos.length > 0, "builderSection sem itens apos normalizar em " + id);
      grupos.forEach(g => (g.opts||[]).forEach(o => {
        assert(Array.isArray(o) && o.length === 2, "chip nao normalizado para [v,l] em "+id+": "+JSON.stringify(o));
      }));
    }
    return "instr " + instr.length;
  });
});

// ============ DIRETRIZES VERSIONADAS (ancoradas em texto real) ============
const dev = T.normNiche(T.NICHES.dev);
const devCmd = T.buildClaudeMd(dev);

check("C1 D-018 mount (upload direto + conector do GitHub) no CEREBRO.md", () => {
  assert(/upload direto/i.test(CG(dev)), "sem 'upload direto'");
  assert(/conector do GitHub/i.test(CG(dev)), "sem 'conector do GitHub'");
  return "ok";
});
check("C2 i-N19 'pista, nao fato' (P8 refinado)", () => {
  assert(/pista, n.o fato/i.test(devCmd), "sem 'STATUS e pista, nao fato'"); return "ok";
});
check("C3 i-N22 valvula de desvio registrado", () => {
  assert(/Desviar SEM registrar/i.test(devCmd), "sem valvula de desvio"); return "ok";
});
check("C4 i-N21 «Feedback para o Kit»", () => {
  assert(/Feedback para o Kit/i.test(devCmd), "sem gatilho Feedback para o Kit"); return "ok";
});
check("C5 IDEAS universal 'CRIA na primeira necessidade'", () => {
  assert(/CRIA na primeira necessidade/i.test(devCmd), "sem regra de criacao do IDEAS"); return "ok";
});
check("C6 personalizacao das Instrucoes (v1.32.0)", () => {
  assert(/adaptar as Instru..es do Projeto a ESTE projeto/i.test(devCmd), "sem diretriz de personalizacao"); return "ok";
});
check("C7 game: ROTEIRO + AGUARDANDO DESIGN + '## Código / build' (conteudo de template)", () => {
  const game = T.normNiche(T.NICHES.game);
  const files = T.effectiveFiles(game);
  assert(files.some(f => /ROTEIRO\.md/i.test(f.name)), "sem ROTEIRO.md");
  const blob = files.map(f => f.content || "").join("\n");
  assert(/AGUARDANDO DESIGN/.test(blob), "sem AGUARDANDO DESIGN no conteudo");
  assert(/##\s*Código \/ build/.test(blob), "sem secao Codigo / build no LOG do game");
  return "ok";
});
check("C8 narrative: writes_prose + modos de colaboração + disciplina-sanduíche + kishotenketsu", () => {
  const narr = T.normNiche(T.NICHES.narrative);
  const nc = T.buildClaudeMd(narr);
  assert(/Escreve com o autor/i.test(nc), "sem behavior writes_prose");
  assert(/RASCUNHO DIRIGÍVEL/i.test(nc) && /DIREÇÃO CRIATIVA/i.test(nc), "sem os dois modos de colaboração");
  assert(!/A IA não escreve a história/i.test(nc), "never_writes ainda presente (contradição)");
  assert(/capability bleeding/i.test(nc), "sem erro nomeado: capability bleeding");
  assert(/Lista de invariantes/i.test(nc), "sem auditoria pós-escrita (Lista de invariantes)");
  assert(/A PARTIR do estado atual/i.test(nc), "sem princípio estado-atual-vs-plano");
  assert(/kish.tenketsu/i.test(nc), "sem kishotenketsu");
  const contFile = (narr.contextFiles||[]).find(f=>/CONTINUIDADE/i.test(f.name));
  assert(contFile && /Estado atual/i.test(contFile.content) && /Lista de invariantes/i.test(contFile.content), "CONTINUIDADE sem Estado atual / Lista de invariantes");
  const persFile = (narr.contextFiles||[]).find(f=>/PERSONAGENS/i.test(f.name));
  assert(persFile && /Tell físico/i.test(persFile.content), "PERSONAGENS sem tell físico");
  return "ok";
});
check("C9 game: builds_game ('Cria o jogo, não só o documento')", () => {
  const game = T.normNiche(T.NICHES.game);
  const gc = T.buildClaudeMd(game);
  assert(/Cria o jogo, n.o s. o documento/i.test(gc), "sem behavior builds_game"); return "ok";
});

check("G9 update-pack: nomes planos unicos, manifesto presente, modos gatilham, CEREBRO/INSTRUCOES = fusao (dev)", () => {
  const dev = T.normNiche(T.NICHES.dev);
  T.STATE.workmode = T.STATE.workmode || {};
  T.STATE.builder  = T.STATE.builder  || {};
  // modos alvo desligados
  T.STATE.workmode.codeMode = "no";
  T.STATE.builder.skillsMode = "no";
  const p0 = T.buildUpdatePack(dev);
  assert(p0 && p0.files && p0.files.length, "pack vazio");
  assert(/kcm-update-manifest/.test(p0.manifest), "manifesto ausente/sem assinatura");
  const flats0 = p0.files.map(f => f.flat);
  assert(new Set(flats0).size === flats0.length, "nomes planos colidiram: " + flats0.join(","));
  assert(flats0.every(n => n.indexOf("__template-update") > 0), "algum nome sem o afixo __template-update");
  assert(!p0.files.some(f => /^\.claude|^CLAUDE\.md$/.test(f.real)), "kit-Code entrou com Code desligado");
  assert(p0.files.some(f => f.real === "meta/CEREBRO.md" && f.nature === "fusao"), "CEREBRO deveria ser fusao");
  assert(p0.files.some(f => f.real === "INSTRUCOES-DO-PROJETO.md" && f.nature === "fusao"), "INSTRUCOES deveria ser fusao");
  // com Code ligado, o kit entra e os nomes seguem unicos
  T.STATE.workmode.codeMode = "yes";
  const p1 = T.buildUpdatePack(dev);
  const flats1 = p1.files.map(f => f.flat);
  assert(new Set(flats1).size === flats1.length, "nomes planos colidiram com Code: " + flats1.join(","));
  assert(p1.files.some(f => f.real === ".claude/settings.json"), "kit-Code nao entrou com Code ligado");
  T.STATE.workmode.codeMode = "no";
  return "ok";
});

check("G10 update-prompt: disparo para IA (compara/nao-sobrescreve) e SEM blocos de diff (regra dura de entrega)", () => {
  const dev = T.normNiche(T.NICHES.dev);
  const s = T.buildUpdatePrompt(dev);
  assert(s && s.length > 0, "prompt vazio");
  assert(/compare/i.test(s), "prompt sem a rotina de comparacao");
  assert(/nunca sobrescreva|substituicao cega/i.test(s), "prompt sem a regra de nao-sobrescrever");
  assert(s.indexOf("```") === -1, "prompt NAO pode conter blocos de diff (fere a regra dura de entrega)");
  return "ok";
});

check("G11 downloads completos: gerados (CEREBRO em meta/, INSTRUCOES) na fonte compartilhada", () => {
  const dev = T.normNiche(T.NICHES.dev);
  const gen = T.generatedContextFiles(dev);
  assert(gen.some(f => f.name === "CEREBRO.md" && f.meta === true && f.content && f.content.length), "CEREBRO ausente/errado nos gerados");
  assert(gen.some(f => f.name === "INSTRUCOES-DO-PROJETO.md" && f.meta === false && f.content && f.content.length), "INSTRUCOES ausente/errado nos gerados");
  return "ok";
});

check("G12 CEREBRO ensina a lidar com template-update (Fase C, i-N40)", () => {
  const dev = T.normNiche(T.NICHES.dev);
  const c = T.buildClaudeMd(dev);
  assert(/template-update/.test(c), "CEREBRO sem o protocolo de template-update");
  assert(/nunca sobrescreve|substituição cega|substituicao cega/i.test(c), "protocolo sem a regra de nao-sobrescrever");
  assert(/fusao|fusão/i.test(c), "protocolo sem a distincao template/fusao");
  return "ok";
});

check("G13 update-pack inclui os ignores (.gitignore e .flatdropignore)", () => {
  const dev = T.normNiche(T.NICHES.dev);
  const p = T.buildUpdatePack(dev);
  assert(p.files.some(f => f.real === ".gitignore" && f.content && f.content.length), "update pack sem .gitignore");
  assert(p.files.some(f => f.real === ".flatdropignore" && f.content && f.content.length), "update pack sem .flatdropignore");
  const flats = p.files.map(f => f.flat);
  assert(new Set(flats).size === flats.length, "nomes planos colidiram ao somar os ignores");
  return "ok";
});

check("G14 transferencia mode-aware: Code NAO regenera meta; vanilla so o que mudou; brief nao vence os arquivos", () => {
  const dev = T.normNiche(T.NICHES.dev);
  const E = T.PROMPTS_BASE.find(x => x.id === "E");
  const F = T.PROMPTS_BASE.find(x => x.id === "F");
  assert(E && F, "prompts E/F ausentes");
  T.STATE.workmode = T.STATE.workmode || {};
  T.STATE.workmode.codeMode = "no"; T.STATE.workmode.asuMode = "no"; T.STATE.workmode.groupMode = "no";
  const vanilla = E.body({}, dev);
  assert(/HANDOFF-BRIEF/.test(vanilla), "transferencia sem HANDOFF-BRIEF");
  assert(/apenas os arquivos que mudaram/i.test(vanilla), "vanilla deveria pedir so os arquivos que mudaram");
  assert(!/gere todos os arquivos de contexto/i.test(vanilla), "voltou o anti-padrao de regenerar tudo");
  T.STATE.workmode.codeMode = "yes";
  const code = E.body({}, dev);
  assert(/n[aã]o regenere/i.test(code), "modo Code deveria proibir regenerar os meta no chat");
  assert(/commitado|commit/i.test(code), "modo Code deveria exigir commit/push antes de transferir");
  T.STATE.workmode.codeMode = "no"; T.STATE.workmode.asuMode = "yes";
  const asu = E.body({}, dev);
  assert(/\.yaml|ASU/i.test(asu), "modo ASU deveria mandar as edicoes por instrucao .yaml");
  T.STATE.workmode.asuMode = "no";
  const f = F.body({}, dev);
  assert(/ARQUIVOS vencem/i.test(f), "retomada sem a regra de precedencia (arquivos vencem o brief)");
  return "ok";
});

check("G15 nicho career: campos chegam a saida, behaviors-chave e arquivos do dossie", () => {
  const c = T.NICHES.career;
  assert(c, "nicho career ausente");
  const n = T.normNiche(c);
  const keys = (n.behaviors||[]).map(b => b.id || b[0]);
  ["evidence_first","scope_ledger","benchmark_sourced","counterargue_before_irreversible","mine_projects","vent_is_not_fact"]
    .forEach(k => assert(keys.includes(k), "behavior ausente no career: " + k));
  const files = T.effectiveFiles(n).map(f => f.name);
  ["EVIDENCIAS.md","DOSSIE.md","SITUACAO.md","MERCADO.md","PLANO.md","DECISIONS.md"]
    .forEach(f => assert(files.includes(f), "arquivo ausente no career: " + f));
  // spec0033: campo de topbar precisa CHEGAR ao buildInstr (nao pode ser metadado morto)
  T.STATE.topbar = T.STATE.topbar || {};
  T.STATE.topbar.momentSel = "Negociando na atual";
  T.STATE.topbar.frentes = ["Aumento/revisão de cargo","Estudo"];
  const instr = T.buildInstr(n);
  assert(/Momento: Negociando na atual/.test(instr), "campo Momento nao chegou as Instrucoes");
  assert(/Aumento\/revis.o de cargo/.test(instr), "campo Frentes (multi) nao chegou as Instrucoes");
  assert(instr.length <= T.INSTR_TETO, "instrucao do career excede " + T.INSTR_TETO + ": " + instr.length);
  T.STATE.topbar.momentSel = ""; T.STATE.topbar.frentes = [];
  return "ok";
});

check("G16 teto no PIOR CASO (todos os chips/multi marcados) <= 7600 em todos os nichos", () => {
  const over = [];
  Object.keys(T.NICHES).forEach(id => {
    const n = T.normNiche(T.NICHES[id]);
    T.STATE.builder = {}; T.STATE.topbar = {};
    const sec = n.builderSection ? T.normBuilderSection(n.builderSection) : null;
    if(sec) (sec.items || sec.groups || []).forEach(g => { T.STATE.builder[g.name] = (g.opts||[]).map(o => o[0]); });
    (n.topbar||[]).forEach(f => { if(f.type === "multi") T.STATE.topbar[f.id] = (f.options || f.opts || []).slice(); });
    const len = T.buildInstr(n).length;
    if(len > 7600) over.push(id + ":" + len);
  });
  T.STATE.builder = {}; T.STATE.topbar = {};
  assert(over.length === 0, "estouraram o teto de pior caso -> " + over.join(", "));
  return "ok";
});

check("G17 SO vive no modal e o DOM vem antes do script (D-059)", () => {
  const html = fs.readFileSync(path, "utf8");
  const dlg = html.indexOf('id="cfg-dialog"');
  const os  = html.indexOf('id="g-os"');
  const scr = html.lastIndexOf("<script>");
  assert(dlg > 0 && os > 0, "cfg-dialog ou g-os ausentes");
  assert(os > dlg, "o select do SO nao esta dentro do modal de configuracoes");
  assert(os < scr, "DOM do SO depois do <script> final (D-059: listener anexaria em null)");
  const gameTb = T.NICHES.game.topbar || [];
  // wo0190 (D-191): o Engine voltou para a barra de cima, ao lado do nome do jogo — pedido do dono, que o tinha
  // mandado para o modal; desde a wo0188 e ele que liga o Godot no que o kit gera. A Fase segue no modal.
  ["phase"].forEach(fid => {
    const f = gameTb.find(x => x.id === fid);
    assert(f && f.panel === "modal", "campo " + fid + " do game deveria ter panel:modal");
  });
  const eng = gameTb.find(x => x.id === "engineSel");
  assert(eng && eng.panel !== "modal", "o Engine do game deveria estar na barra de cima (D-191)");
  return "ok";
});

check("G18 career: area-alvo e fronteiras sao chips multiplos e amplos", () => {
  const n = T.normNiche(T.NICHES.career);
  const sec = T.normBuilderSection(n.builderSection);
  const it = (k) => (sec.items || []).find(g => g.name === k);
  ["target","limits"].forEach(k => {
    const g = it(k);
    assert(g, "grupo ausente no career: " + k);
    assert(g.kind === "chips", "grupo " + k + " deveria ser chips (multipla escolha)");
    assert((g.opts||[]).length >= 10, "grupo " + k + " com poucas opcoes: " + (g.opts||[]).length);
  });
  return "ok";
});

check("G19 CEREBRO ensina a refinar as proprias Instrucoes (orcamento, sem perder processo)", () => {
  const n = T.normNiche(T.NICHES.dev);
  const md = T.buildClaudeMd(n);
  assert(/## Refino das Instruções do Projeto/.test(md), "secao de refino ausente no CEREBRO");
  assert(/6\.?900/.test(md), "o teto de caracteres nao aparece na secao de refino");
  assert(/DECISIONS/.test(md) && /Feedback para o Kit/.test(md), "refino sem registro em DECISIONS/IDEAS");
  return "ok";
});

check("G20 paleta unificada: cardColor == cor da pagina (--amber) em TODOS os nichos", () => {
  const html = fs.readFileSync(path, "utf8");
  const faltando = [], divergente = [];
  Object.keys(T.NICHES).forEach(id => {
    const re = new RegExp('html\\[data-niche="' + id + '"\\]\\{[^}]*--amber:\\s*(#[0-9a-fA-F]{6})');
    const m = html.match(re);
    if(!m){ faltando.push(id); return; }
    const pagina = m[1].toLowerCase();
    const card = String(T.NICHES[id].cardColor || "").toLowerCase();
    if(pagina !== card) divergente.push(id + " card:" + card + " pagina:" + pagina);
  });
  assert(faltando.length === 0, "nicho sem bloco [data-niche] no CSS -> " + faltando.join(", "));
  assert(divergente.length === 0, "card e pagina com cores diferentes -> " + divergente.join(" | "));
  return "ok";
});

check("G21 paleta sem colisao: nenhuma cor principal repetida entre nichos", () => {
  const vistos = {};
  const dup = [];
  Object.keys(T.NICHES).forEach(id => {
    const c = String(T.NICHES[id].cardColor || "").toLowerCase();
    if(vistos[c]) dup.push(c + " -> " + vistos[c] + " e " + id);
    vistos[c] = id;
  });
  assert(dup.length === 0, "cor principal repetida -> " + dup.join(" | "));
  return "ok";
});

check("G22 contador de instrucao: INSTR_TETO exposto e a UI le dele (i-N46)", () => {
  assert(typeof T.INSTR_TETO === "number" && T.INSTR_TETO >= 6000, "INSTR_TETO ausente ou improvavel");
  const html = fs.readFileSync(path, "utf8");
  assert(/id="instr-count"/.test(html), "elemento do contador ausente no HTML");
  assert(/function updateInstrCount/.test(html), "funcao updateInstrCount ausente");
  assert(/len \/ INSTR_TETO/.test(html), "contador nao usa INSTR_TETO como base");
  return "ok";
});

check("G23 prompts de setup mode+entrega-aware (i-N42): C/D com ramos por modo, D e F citam _MANIFEST", () => {
  const byId = id => T.PROMPTS_BASE.find(x => x.id === id);
  const C = byId("C"), D = byId("D"), F = byId("F");
  assert(C && D && F, "prompt C, D ou F ausente");
  const cSrc = C.body.toString(), dSrc = D.body.toString(), fSrc = F.body.toString();
  ["codeModeOn","asuModeOn"].forEach(m => {
    assert(cSrc.includes(m), "prompt C nao ramifica por " + m);
    assert(dSrc.includes(m), "prompt D nao ramifica por " + m);
  });
  assert(/_MANIFEST/.test(dSrc), "prompt D nao menciona _MANIFEST.md");
  assert(/_MANIFEST/.test(fSrc), "prompt F nao menciona _MANIFEST.md na retomada");
  assert(/zero/i.test(C.title), "titulo de C nao deixa claro 'do zero'");
  assert(/andamento|existe|existente/i.test(D.title), "titulo de D nao deixa claro 'projeto existente'");
  const dev = T.normNiche(T.NICHES.dev);
  T.STATE.workmode = { codeMode:"yes" };
  const dCode = D.body({}, dev);
  assert(/Modo Code/.test(dCode), "ramo code de D nao disparou (estado workmode)");
  T.STATE.workmode = { asuMode:"yes" };
  const dAsu = D.body({}, dev);
  assert(/Modo ASU/.test(dAsu), "ramo asu de D nao disparou");
  T.STATE.workmode = {};
  return "ok";
});

check("G24 KIT_VERSION exposto, no rodape e carimbado nos downloads (i-N10)", () => {
  assert(typeof T.KIT_VERSION === "string" && /^\d+\.\d+\.\d+$/.test(T.KIT_VERSION), "KIT_VERSION ausente ou fora do padrao semver");
  const html = fs.readFileSync(path, "utf8");
  assert(/KIT_VERSION/.test(html), "KIT_VERSION nao aparece no bundle");
  assert(/\$\{KIT_VERSION\}`;/.test(html), "rodape nao usa KIT_VERSION");
  assert(/function kitStamp/.test(html), "helper kitStamp ausente");
  assert(/Kit de Contexto Universal v\$\{KIT_VERSION\}/.test(html), "downloads nao carimbam a versao");
  return "ok";
});

check("C56 os dois carimbos respondem sozinhos (wo0106): marcador por modo no manifesto e no prompt, versao em quatro artefatos, leitura no turno em que o arquivo chega", () => {
  const kit = T.buildCodeKitFiles();
  const prev = T.STATE.workmode.codeMode;
  T.STATE.workmode.codeMode = "yes";
  const pack = T.buildUpdatePack(T.normNiche(T.NICHES.dev));
  const prompt = T.buildUpdatePrompt(T.normNiche(T.NICHES.dev));
  T.STATE.workmode.codeMode = prev;
  const man = pack.manifest;
  // (1) carimbo de MODOS: o marcador de cada modo, e a fronteira do que ele nao decide
  ["Ao final da conversa, o assistente REGISTRA o que falta", "Saida de codigo via ASU", "Projeto em grupo"].forEach(m =>
    assert(man.indexOf(m) > -1, "manifesto nao publica o marcador do modo: "+m.slice(0, 32)+" — sem marcador o projeto nao tem como distinguir sobra de novidade"));
  assert(/nao ha marcador no CEREBRO/.test(man), "o modo skills-do-nicho nao tem marcador no CEREBRO e o manifesto finge que tem — declarar marcador inexistente e pior que declarar a ausencia");
  assert(/esqueceu de LIGAR/.test(man) && /esqueceu de LIGAR/.test(prompt), "a fronteira sumiu: o marcador decide sobra, nao decide se o dono esqueceu de ligar um modo");
  assert(!/o kit nao tem como saber qual dos dois casos e/.test(man), "a frase falsa continua no manifesto — o kit SABE, pelo gate que gera a secao");
  // (2) carimbo de VERSAO: quatro carriers, e a linha declarada como do kit
  const selo = "Kit de Contexto Universal v" + T.KIT_VERSION;
  [["woTemplate", kit.woTemplate], ["applyWo", kit.applyWo], ["wrap", kit.wrap]].forEach(([n, txt]) =>
    assert(txt.indexOf(selo) > -1, "o artefato "+n+" do kit-Code nao carrega o carimbo de versao — se so o CEREBRO carrega, o carimbo mora na ultima linha do arquivo mais mesclado e e o que mais se perde"));
  assert(T.buildClaudeMd(T.normNiche(T.NICHES.dev)).indexOf(selo) > -1, "o CEREBRO perdeu o carimbo de versao");
  assert(/nao funda, substitua/.test(kit.wrap), "o carimbo nao se declara como linha do KIT — linha sem dono e linha que o merge funde");
  assert(/Carimbo de versao — linha do KIT/.test(man), "o manifesto nao explica que o carimbo nao se funde");
  assert(man.indexOf("devem dizer `v" + T.KIT_VERSION + "`") > -1, "o manifesto nao da a conferencia pos-merge dos carimbos — sem ela «de que versao eu vim?» volta a ser arqueologia");
  // (3) o arquivo avulso se le quando chega
  Object.keys(T.NICHES).forEach(id => {
    const cmd = T.buildClaudeMd(T.normNiche(T.NICHES[id]));
    assert(/se le no TURNO em que chega/.test(cmd), id+": nada manda ler o arquivo avulso no turno em que ele chega — adiar nao guarda o arquivo, so adia descobrir que ele sumiu");
    assert(/prazo vencido nao rola para o turno seguinte/.test(cmd), id+": «Manter: nao li» sem prazo terminal volta a ser fila indefinida");
  });
  return "ok";
});

check("C55 a lista nao perde item e o relatorio nao mente (wo0105): terceiro estado no Arquivar, especie temporal no P8, carimbos comparados, .claude entregue inteiro, push com resultado real", () => {
  const kit = T.buildCodeKitFiles();
  Object.keys(T.NICHES).forEach(id => {
    const cmd = T.buildClaudeMd(T.normNiche(T.NICHES[id]));
    // (1) Arquivar/Manter: terceiro estado + derivada de listagem. Sem os dois a lista "exaustiva"
    // perde item em silencio — medido: sumiu um arquivo do mount cinco turnos depois da wo0102.
    assert(/Monte a lista a partir de uma LISTAGEM (do mount|da pasta-pai)/.test(cmd), id+": a lista de Arquivar ainda sai da memoria do que chegou — memoria so devolve o que e novo");
    assert(/Já arquivado:/.test(cmd), id+": falta o terceiro estado — sem saida, ou a lista cresce para sempre ou os itens caem em silencio");
    // (2) P8: a quarta especie, a evidencia com a data errada
    assert(/evidência com a DATA errada/.test(cmd), id+": o P8 nao cobre a medicao real sobre o instante errado — e a especie que se disfarca de leitura");
    assert(/o (mount|disco) não é prova/.test(cmd), id+": falta dizer que o mount responde o AGORA, nao o ENTAO");
    // (3) desempate entre os dois canais, por medicao e nao por suposicao
    assert(/mais recente vence|o `git log` diz se esse commit existe/.test(cmd), id+": sem criterio de desempate, «o relatorio lidera sempre» erra quando o dono commita entre relatorios");
    // (4) e (5) as duas regras de higiene novas
    assert(/Arquivo sob `\.claude\/`: a skill/.test(cmd) && /`\.claude\/settings\.json` o chat entrega INTEIRO/.test(cmd), id+": nada diz que configuracao do executor nao e aplicavel pelo executor — o classificador barra e o ciclo se perde");
    assert(/o bloco de commit e de quem APLICA/.test(cmd), id+": dois blocos de commit no mesmo turno = passo manual para o dono ou registro que fica para tras");
  });
  // (6) o relatorio: resultado real, reabertura, e nao ficar dentro do repo
  assert(/RESULTADO REAL/.test(kit.wrap), "a skill wrap nao exige o campo do push com resultado real — «pendente» por antecipacao vira mentira no disco");
  assert(/REABRA o relatorio/.test(kit.wrap), "sem reabertura, o relatorio que afirma o falso fica no disco e e o que a proxima sessao le");
  assert(/nenhum relatorio `\.txt` ficou DENTRO do repo/.test(kit.wrap), "nada manda conferir onde o relatorio foi gravado — relatorio na raiz vira nao rastreado que ninguem identifica");
  assert(/COMMIT MAIS NOVO/.test(kit.wrap), "o 1b ainda ordena por data — relatorio REABERTO tem data nova e passa a mascarar o que interessa");
  assert(/declarado PEND[ÊE]NCIA/.test(kit.wrap), "o 1b so olha um relatorio: o que declarou pendencia fica mentindo no disco (medido em campo)");
  // (7) o numero do checklist e derivado do texto da propria WO
  assert(/DERIVADO, nunca estimado/.test(kit.woTemplate), "o modelo de WO nao exige derivar as contagens do texto final — numero de memoria vira desvio de quem aplica, que estava certo");
  return "ok";
});

check("C54 o carimbo de versao nao mente (wo0103): KIT_VERSION casa com o topo do CHANGELOG e com o cabecalho do STATUS do proprio repo", () => {
  // Segundo check (depois do C43) que abre arquivo do REPOSITORIO, e pelo mesmo motivo: o numero
  // que o kit estampa em TODO artefato gerado vive no gerador, e o numero que o projeto declara
  // vive nos meta/. Ate a wo0102 nada os amarrava — a leva subiu a versao nos docs e deixou a
  // constante em 1.119.0, entao todo pacote de update sairia carimbado com a versao anterior.
  const pathmod = require("path"), raiz = pathmod.dirname(pathmod.resolve(path));
  const ler = (rel) => {
    const abs = pathmod.join(raiz, rel);
    assert(fs.existsSync(abs), "arquivo do proprio repo ausente: " + rel);
    return fs.readFileSync(abs, "utf8");
  };
  const v = T.KIT_VERSION;
  const chg = ler("meta/CHANGELOG.md");
  const mChg = chg.match(/^## v(\d+\.\d+\.\d+)/m);
  assert(mChg, "CHANGELOG.md sem entrada de versao no formato `## vX.Y.Z` — sem ela nao ha com o que comparar o carimbo");
  assert(mChg[1] === v, "KIT_VERSION e "+v+" mas o topo do CHANGELOG e v"+mChg[1]+": todo artefato gerado (pacote de update, kit do Code, templates) sairia carimbado com a versao errada, e quem recebe nao tem como saber");
  // wo0106: o CHANGELOG perdeu 18 versoes seguidas (v1.102.0 a v1.119.0) sem ninguem notar, e a
  // i-N47 ja tinha fechado o MESMO defeito uma vez. O buraco antigo e divida registrada; esta
  // assercao impede que outro se abra: no momento do release, o topo e o anterior tem de ser
  // minors consecutivos. Nao reconstroi o passado — impede o proximo salto.
  const tops = (chg.match(/^## v(\d+)\.(\d+)\.(\d+)/gm) || []).slice(0, 2)
    .map(h => h.replace(/^## v/, "").split(".").map(Number));
  if (tops.length === 2 && tops[0][0] === tops[1][0]) {
    const salto = tops[0][1] - tops[1][1];
    assert(salto <= 1, "as duas entradas do topo do CHANGELOG sao v"+tops[0].join(".")+" e v"+tops[1].join(".")+
      ": "+(salto-1)+" versao(oes) nunca foi(ram) registrada(s). O release que pula e este — o buraco nao aparece depois, aparece agora");
  }
  const st = ler("meta/STATUS.md");
  const mSt = st.match(/Vers[aã]o atual:\s*\*\*v(\d+\.\d+\.\d+)\*\*/);
  assert(mSt, "STATUS.md sem a linha `Versao atual: **vX.Y.Z**`");
  assert(mSt[1] === v, "KIT_VERSION e "+v+" mas o STATUS declara v"+mSt[1]+" — doc e gerador em desacordo sobre o mesmo fato");
  return "ok (v"+v+" nos tres lugares)";
});

check("C53 a conferencia sai de quem tem o vies (wo0102): ancoras lidas na WO, comando inteiro e quem executa, Arquivar exaustivo, 1b no fecho, cartao escolhe e nao dispara", () => {
  const kit = T.buildCodeKitFiles();
  // (1) B1 — o campo de ancoras lidas existe E e recusavel por quem aplica
  assert(/Ancoras lidas em:/.test(kit.woTemplate), "modelo de WO sem o campo «Ancoras lidas em» — sem ele a leitura da ancora continua sendo promessa de quem escreve");
  assert(/RECUSA a WO se vier vazio/.test(kit.woTemplate), "o campo de ancoras existe mas ninguem o cobra: campo sem recusa e campo opcional");
  assert(/RECUSE/.test(kit.applyWo), "a skill apply-wo nao recusa WO sem ancoras lidas — a conferencia continua com quem tem o vies");
  assert(/pede o TRECHO, nao uma marca de conferido/.test(kit.woTemplate), "o campo aceita marca de conferido: e assim que campo obrigatorio vira ritual (D-102)");
  // (2) E — afirmacao sobre artefato legivel, por especie
  Object.keys(T.NICHES).forEach(id => {
    const cmd = T.buildClaudeMd(T.normNiche(T.NICHES[id]));
    assert(/afirmação sobre artefato legível não é opinião, é leitura/.test(cmd), id+": o P8 nao tipa a afirmacao — «confira antes de afirmar» e autoenderecado e falhou dez vezes em duas series");
    assert(/declarar não lida não autoriza entregar em cima/.test(cmd), id+": falta a metade que doeu — declarar «nao li» e entregar assim mesmo e pior que nao declarar");
    // (3) comando inteiro e quem executa
    assert(/vai INTEIRO e diz QUEM executa/.test(cmd), id+": nada obriga o comando a chegar inteiro — reticencias no lugar de valor que se tem devolve trabalho ao dono");
    assert(/o que este comando faz que o executor nao consegue\?/.test(cmd), id+": «e do dono» segue sendo rotulo sem impedimento nomeado");
    assert(/nao se herda para o passo vizinho/.test(cmd), id+": falta a parte que custou cinco tarefas — impedimento de um passo herdado para o vizinho");
    // (4) B2 — Arquivar exaustivo, leitura forte, prazo
    assert(/A lista é EXAUSTIVA/.test(cmd), id+": Arquivar/Manter sem exaustividade — omissao continua ambigua entre «li tudo» e «nunca abri»");
    assert(/«Arquivar» é afirmação forte/.test(cmd), id+": Arquivar sem leitura forte vira despacho");
    assert(/«Manter: não li» tem prazo/.test(cmd), id+": «Manter: nao li» sem prazo e fila indefinida — foi assim que um relatorio ficou quatro turnos fechado");
    // (5) a ordem da excecao no item Estado, e o mount sem idade por arquivo
    const iEst = cmd.indexOf("2. **Estado**"), fEst = cmd.indexOf("3. **Arquivar", iEst);
    const est = iEst > -1 ? cmd.slice(iEst, fEst > -1 ? fEst : iEst) : "";
    assert(est.length > 0, id+": o item Estado do bloco de fecho sumiu");
    assert(est.indexOf("manifesto da cópia achatada já trouxer o estado do repo") < est.indexOf("peça uma vez"), id+": a excecao do manifesto vem DEPOIS do «peca uma vez» — quem le de cima para baixo ja pediu (mesma familia da FK-O)");
    assert(/mount não carrega idade por arquivo/.test(est), id+": o item Estado nao diz que o mount zera a data por arquivo — sem isso a regra manda medir o que nao existe");
  });
  // (6) o cartao escolhe, nao dispara; e o verde enuncia o proximo comando
  [["apply-wo",kit.applyWo],["wrap",kit.wrap]].forEach(([nome,txt]) => {
    assert(/serve para ESCOLHER, nao para DISPARAR/.test(txt), "skill "+nome+": o cartao entrou sem o limite medido — usa-lo para disparar acrescenta um passo sem tirar nenhum");
    assert(/CRU e SOZINHO na ultima linha/.test(txt), "skill "+nome+": o caminho verde nao enuncia o proximo comando — o buraco nunca foi de execucao, e de enunciacao");
  });
  assert(/Proximo comando:/.test(kit.woTemplate), "modelo de WO sem o campo «Proximo comando» — sem ele a skill nao tem o que enunciar no verde");
  // (7) 1b no fecho: o relatorio anterior e conferido contra o repo
  // wo0105 / i-N56 (2a ocorrencia): a assercao mira o EFEITO — «o fecho abre um relatorio anterior e o
  // confronta com o git ANTES de escrever» — em vez da frase «relatorio mais recente», que a wo0105
  // precisou trocar por «o que carrega o commit mais novo». Frase literal engessa o refino; efeito nao.
  assert(/ANTES de escrever qualquer coisa/.test(kit.wrap) && /relat[oó]rio/i.test(kit.wrap)
      && /git status/.test(kit.wrap) && /git log/.test(kit.wrap),
    "a skill wrap nao confere um relatorio anterior contra o repo ANTES de escrever — relatorio escrito antes da ultima acao afirma o contrario do que houve");
  assert(/conferência que passa não vira linha/.test(kit.wrap), "sem essa clausula a conferencia vira ruido no log todo dia");
  return "ok";
});

check("C52 duas coberturas, o esqueleto do relatorio e o gatilho do verde (wo0100): o merge declara o que varreu, e verde declara qual pergunta responde", () => {
  const n = T.normNiche(T.NICHES.dev);
  const S = T.STATE; S.workmode = S.workmode || {}; const prev = S.workmode.codeMode;
  S.workmode.codeMode = "yes";
  const man = T.buildUpdatePack(n).manifest;
  S.workmode.codeMode = prev;
  // (1) FK-Q: duas coberturas separadas, com a segunda podendo ficar pendente
  assert(/Declare DUAS coberturas, separadas/.test(man), "o manifesto aceita um numero de cobertura so — «comparados» e «varridos» medem coisas diferentes e um preenche o lugar do outro");
  assert(/ocorrencias varridas no repo/.test(man), "falta a segunda cobertura, que e a que some");
  assert(/ficar declarada como PENDENTE sem invalidar o merge/.test(man), "sem a valvula, a segunda cobertura vira pressao para declarar fechado o que nao esta");
  assert(/Encerramento e a afirmacao que ninguem/.test(man), "falta a razao de a unidade importar justamente no encerramento");
  // (2) o proprio arquivo de exclusao entra na varredura
  assert(/varra o proprio arquivo de exclusao/i.test(man), "o manifesto nao manda varrer o .gitignore/.flatdropignore — eles nunca sao lidos como conteudo");
  assert(/nao alcanca o arquivo que esconde/.test(man), "falta a razao: a regra trata do que eles escondem, nao deles mesmos");
  // (3) o esqueleto do relatorio de sonda, com os tres detalhes que so aparecem depois de usar
  Object.keys(T.NICHES).forEach(id => {
    const cmd = CG(T.normNiche(T.NICHES[id]));
    assert(/# SONDA — <assunto>/.test(cmd), id+": a secao da sonda descreve as propriedades e nao mostra a FORMA — molde por descricao e o que a D-120 proibe");
    // O assert olha o BLOCO de codigo, nao a secao: a frase tambem aparece no paragrafo de prosa
    // logo abaixo, e sem o recorte o check ficava verde com o esqueleto sem a marca (prova
    // negativa 5 da wo0100 mostrou isso — terceira vez que uma prova negativa conserta o check).
    const iCod = cmd.indexOf("# SONDA — <assunto>"), fCod = cmd.indexOf("```", iCod);
    const esqueleto = iCod > -1 ? cmd.slice(iCod, fCod > -1 ? fCod : iCod) : "";
    assert(/única linha não-determinística/.test(esqueleto), id+": o esqueleto nao marca a data como unica linha nao-deterministica, e sem isso dois relatorios nao sao diffaveis");
    assert(/NÃO CONFERIDA\*\*, nunca omitida/.test(cmd), id+": o esqueleto nao mostra o que fazer com secao sem insumo");
    assert(/o que esta sonda NUNCA olha \(fixo/.test(cmd), id+": falta a lista FIXA do que a sonda nunca olha — e a mais valiosa e a que ninguem lembraria de escrever");
    assert(/ISSO NÃO QUER DIZER QUE ESTÁ CERTO/.test(cmd), id+": zero alarmes sem a negacao ao lado vira «esta certo» na conversa seguinte");
    // (4) o gatilho que faltava a FK-M: campo sem hora nao dispara
    assert(/Uma conferencia deu VERDE — antes de relatar/.test(cmd), id+": a regra de declarar qual pergunta o instrumento responde continua sendo campo sem gatilho");
    assert(/na MESMA linha do verde, nao no rodape/.test(cmd), id+": o gatilho nao diz ONDE a declaracao aparece, e no rodape ela chega depois da leitura");
  });
  return "ok";
});

check("C51 o numero declarado e piso, e as regras do merge vem na frente (wo0099): varredura com comando, prioridade curta, checklist simulado", () => {
  const n = T.normNiche(T.NICHES.dev);
  const S = T.STATE; S.workmode = S.workmode || {}; const prev = S.workmode.codeMode;
  S.workmode.codeMode = "yes";
  const pack = T.buildUpdatePack(n); const man = pack.manifest;
  S.workmode.codeMode = prev;
  // (1) FK-N: o manifesto entrega o COMANDO e diz que o numero e piso
  assert(/o numero abaixo e PISO, nao medida/i.test(man), "o manifesto ainda apresenta a contagem de revogacoes como medida — quem a escreve olha SECOES e a revogacao mora no ITEM");
  assert(/a linha revogada mora no ITEM/i.test(man), "falta a causa da divergencia (secao x item), sem a qual o piso vira numero arbitrario");
  assert(/o desvio cresce com a distancia entre versoes/i.test(man), "falta o pior efeito: o projeto mais atrasado recebe o numero mais otimista");
  assert(/grep -rn/.test(man), "o manifesto nao entrega o comando de varredura — «procure cada texto listado» so acha o que a lista ja sabia");
  assert(/alvo depois e ZERO/i.test(man), "a varredura nao tem alvo declarado, entao qualquer numero passa por bom");
  assert(/`grep -c` conta LINHAS, nao ocorrencias/.test(man), "o manifesto nao avisa que grep -c conta linhas — foi assim que uma contagem de 8 apareceu como 7");
  // (2) FK-O: prioridade curta e justificada, ANTES do resto do manifesto
  assert(/## Aplique PRIMEIRO/.test(man), "manifesto sem a marca de aplicar primeiro — as regras que governam o merge chegam depois do defeito que elas impedem");
  assert(/Nao e ordenacao de tudo: sao quatro itens/.test(man), "a marca de prioridade nao se limita — ordenacao errada e pior que nenhuma");
  const iPrio = man.indexOf("## Aplique PRIMEIRO"), iTab = man.indexOf("| Nome no upload");
  assert(iPrio > -1 && iTab > -1 && iPrio < iTab, "a secao «Aplique PRIMEIRO» vem depois da tabela de arquivos — quem le ja escolheu a ordem antes de chegar nela");
  ["item «Proximo»", "Medicao delegada", "Varredura pelo fato", "tres campos por passo"].forEach(t => {
    assert(man.indexOf(t) > -1, "a lista de «aplique primeiro» nao cita «"+t+"»");
  });
  // (3) FK-P: o checklist da WO simula o texto final de TODAS as edicoes
  const wo = T.buildWoTemplate();
  assert(/simulado contra o texto FINAL/.test(wo), "o modelo de WO nao manda simular o numero esperado contra o texto final de todas as edicoes — checklist que olha edicao isolada produz VERMELHO falso");
  assert(/citada por duas edicoes; esperado = 2/.test(wo), "falta a forma de declarar o termo citado por mais de uma edicao");
  assert(/`grep -c` conta LINHAS/.test(wo), "o modelo de WO nao avisa que grep -c conta linhas");
  return "ok";
});

check("C50 varredura muda nao e varredura limpa (wo0098): o pacote confere se as superficies chegaram, e a higiene cobra o que o ignore esconde", () => {
  const n = T.normNiche(T.NICHES.dev);
  const S = T.STATE; S.workmode = S.workmode || {}; const prev = S.workmode.codeMode;
  S.workmode.codeMode = "yes";
  const prompt = T.buildUpdatePrompt(n);
  S.workmode.codeMode = prev;
  // (1) o prompt confere as superficies ANTES de mandar varrer — senao a instrucao vira no-op silencioso
  assert(/confira se as superficies que eu vou mandar varrer estao AQUI/i.test(prompt), "o prompt manda varrer as skills primeiro sem conferir se elas chegaram — instrucao que executa e nao faz nada e pior que instrucao nenhuma");
  assert(/`\.claude\/skills\/\*`/.test(prompt), "a lista de superficies a conferir nao nomeia as skills, que sao a mais perigosa");
  assert(/Ausencia nao e «nada a fazer» — e cegueira/.test(prompt), "o prompt nao diz o que a ausencia significa, entao ela vira 'nada a fazer'");
  assert(/gitignore|flatdropignore|fora da pasta concedida/i.test(prompt), "o prompt nao aponta a causa provavel da ausencia");
  // o pre-flight precisa vir ANTES da instrucao de varrer as skills
  const iPre = prompt.indexOf("confira se as superficies"), iVarra = prompt.indexOf("Varra as **skills** primeiro");
  assert(iPre > -1 && iVarra > -1 && iPre < iVarra, "o pre-flight das superficies vem DEPOIS da ordem de varrer — quem le ja varreu no vazio antes de chegar nele");
  // (2) higiene: o que o ignore esconde
  Object.keys(T.NICHES).forEach(id => {
    const cmd = T.buildClaudeMd(T.normNiche(T.NICHES[id]));
    assert(/o assistente não audita — e não sabe que não auditou/.test(cmd), id+": higiene sem a regra do que o ignore esconde");
    assert(/Ausência de resultado não é resultado/.test(cmd), id+": falta a formula que impede ler silencio como limpeza");
    assert(/versionado em algum lugar/.test(cmd), id+": a regra nao cobra que o ignorado tenha backup em algum lugar");
    assert(/Uma varredura ou conferencia nao achou NADA/.test(cmd), id+": tabela de gatilhos sem o evento da varredura muda");
  });
  return "ok";
});

check("C49 o retorno do primeiro merge (wo0094): o gerado nao usa o vocabulario que ele revoga, a sonda tem terceiro estado, e amostra nao e cobertura", () => {
  // (1) D-125 aplicada a D-118: o proprio gerado nao pode carregar a cadencia revogada
  const kit = T.buildCodeKitFiles();
  // A wo0095 acrescentou os TITULOS que definem a UNIDADE do documento. Rotulo que so nomeia
  // fica (D-127, MANDA x RELATA); titulo que ESTRUTURA muda junto, porque o log passou a ser
  // por DIA — «## Objetivo da sessao» num arquivo por dia nao e rotulo, e a unidade errada.
  const REVOGADO = /ao final de (cada|uma) sess|ritual de in[ií]cio de sess|fim de sess|em toda sess|lido toda sess|log da sess|ideias da sess|handoff de sess|Formato do Log de Sess|## Objetivo da sess|## Foco da sess|Última Sess|próxima sess\.|log de sess/i;
  // Nicho em que «sessao» e VOCABULARIO DE DOMINIO, nao cadencia de trabalho: no RPG a sessao e a
  // mesa de jogo, e o log dela e mesmo por sessao. E a regra MANDA x RELATA (D-127) levada ao
  // instrumento: varredura cega aqui quebraria o nicho. Excecao nomeada, nao silenciosa.
  const DOMINIO_SESSAO = new Set(["rpg"]);
  Object.keys(T.NICHES).forEach(id => {
    if(DOMINIO_SESSAO.has(id)) return;
    const n = T.normNiche(T.NICHES[id]);
    const S = T.STATE; S.workmode = S.workmode || {}; const prev = S.workmode.codeMode;
    S.workmode.codeMode = "yes";
    const cmd = CG(n), ins = T.buildInstr(n);
    S.workmode.codeMode = prev;
    [["CEREBRO", cmd], ["INSTRUCOES", ins]].forEach(([nome, txt]) => {
      const linha = txt.split("\n").find(l => REVOGADO.test(l));
      assert(!linha, id+": o "+nome+" GERADO ainda usa a cadencia revogada pela propria lista do kit — «"+String(linha).trim().slice(0,90)+"»");
    });
  });
  assert(!REVOGADO.test(kit.claudeMd), "o CLAUDE.md gerado ainda diz «lido em toda sessao» — vocabulario que o proprio kit revogou na v1.106.0");
  // (1b) e o texto dos MODELOS que cada nicho entrega tambem nao — o LOG-TEMPLATE de 15 nichos
  //       mandava «ao final de uma sessao», que e a cadencia que a D-122 substituiu por evento.
  //       O CEREBRO nao carrega esse texto, entao (1) sozinho nao o alcanca: a prova negativa 10
  //       da wo0094 passou verde ate este bloco existir.
  Object.keys(T.NICHES).forEach(id => {
    if(DOMINIO_SESSAO.has(id)) return;
    const n = T.normNiche(T.NICHES[id]);
    (n.contextFiles||[]).forEach(f => {
      const c = String(f.content||"");
      const linha = c.split("\n").find(l => REVOGADO.test(l));
      assert(!linha, id+"/"+(f.name||"?")+": modelo entregue pelo nicho ainda usa a cadencia revogada — «"+String(linha).trim().slice(0,90)+"»");
    });
  });
  // (1c) e o PACOTE DE UPDATE inteiro — a camada que o kit entrega para virar o `meta/` de outro
  //       projeto. As varreduras anteriores alcancaram o CEREBRO, as Instrucoes, o CLAUDE.md e os
  //       modelos dos nichos, e NAO alcancaram os templates de conteudo do pacote: cada projeto
  //       novo nascia com a cadencia errada e depois recebia um pacote mandando corrigi-la.
  //       Achado do mapsmith ao fechar o update (mapsmith_10 - v4). Ver D-130.
  const CADENCIA_NO_PACOTE = /lê no início de cada sess|no início da sess|reescrito a cada sess|próximas sess|reexplicaria a cada sess|Logs de sess|primeira sess(ão|ao) de trabalho|pede sess(ão|ao) própria|geradas numa sess|em N sess/i;
  Object.keys(T.NICHES).forEach(id => {
    if(DOMINIO_SESSAO.has(id)) return;
    const S = T.STATE; S.workmode = S.workmode || {}; const prev = S.workmode.codeMode;
    S.workmode.codeMode = "yes";
    const pack = T.buildUpdatePack(T.normNiche(T.NICHES[id]));
    S.workmode.codeMode = prev;
    (pack.files||[]).forEach(f => {
      const linha = String(f.content||"").split("\n").find(l => REVOGADO.test(l) || CADENCIA_NO_PACOTE.test(l));
      assert(!linha, id+"/"+(f.flat||"?")+": o PACOTE DE UPDATE ainda entrega a cadencia revogada — «"+String(linha).trim().slice(0,90)+"»");
    });
  });
  // (2) o log na tabela de docs vem por gatilho de evento, nao por cadencia
  Object.keys(T.NICHES).forEach(id => {
    const cmd = T.buildClaudeMd(T.normNiche(T.NICHES[id]));
    assert(/gatilho de evento — cortar versão/.test(cmd), id+": a tabela de docs ainda amarra o log a uma cadencia");
  });
  // (3) terceiro estado do funil: instrumento, com o gatilho da promocao
  Object.keys(T.NICHES).forEach(id => {
    const cmd = CG(T.normNiche(T.NICHES[id]));
    assert(/\*\*`instrumento`\*\* \(mede sempre\)/.test(cmd), id+": o funil da sonda para em dois artefatos — falta o instrumento, onde o valor se acumula");
    assert(/rodada uma SEGUNDA vez para comparar antes\/depois/.test(cmd), id+": falta o gatilho da promocao de sonda para instrumento");
    assert(/a proibição de veredito \*\*deixa de valer\*\*/.test(cmd), id+": a proibicao de veredito continua generalizada — instrumento que nao reprova ninguem roda");
    assert(/amostra nunca se apresenta como cobertura/.test(cmd), id+": o relatorio ainda so proibe truncar; amostrar esconde que a lista nem foi lida");
    assert(/diga \*\*quantos de quantos\*\*/.test(cmd), id+": falta o que fazer quando se olha uma parte");
    assert(/Versionar em vez de descartar é uma escolha legítima/.test(cmd), id+": 'fica fora do repositorio' esta como regra e impede a promocao a instrumento");
    assert(/Quem versiona, registra a escolha/.test(cmd), id+": a escolha de versionar nao vem com a obrigacao de registrar o desvio");
  });
  // (3b) FK-M do sand-land: existencia nao e aptidao, e o relatorio DECLARA qual das duas
  //       perguntas o instrumento nao responde — do mesmo jeito que ja declara o que nao olhou.
  Object.keys(T.NICHES).forEach(id => {
    const cmd = CG(T.normNiche(T.NICHES[id]));
    assert(/qual das duas perguntas o instrumento não responde/.test(cmd), id+": a propriedade 2 do relatorio so declara o que nao foi olhado — falta declarar qual pergunta o instrumento nao responde, e o verde de «esta la?» passa a ser lido como verde de «presta?»");
    assert(/30 bytes de cabeçalho/.test(cmd), id+": a regra veio sem o argumento de custo — sem ele, «declare a lacuna» perde para a pressa");
  });
  // (4) quinta especie de passo de verificacao errado
  const wo = T.buildWoTemplate();
  assert(/`grep` casa por LINHA/.test(wo), "modelo de WO sem a especie do grep por linha — o passo acusa ausencia onde ha presenca, porque o texto inserido quebrou a frase");
  assert(/ausencia relatada por instrumento e uma afirmacao/.test(wo), "falta a regra geral: ausencia precisa de prova igual a qualquer outra");
  assert(/«esta la\?» ou «presta\?»/.test(wo), "modelo de WO nao cobra do passo de verificacao qual das duas perguntas ele responde");
  assert(/do INVOLUCRO; a aptidao esta no conteudo/.test(wo), "falta a distincao involucro x conteudo no modelo de WO — sem ela «qual pergunta?» vira etiqueta e nao criterio");
  return "ok";
});

check("C48 o pacote nao confunde quem le (wo0093): carimbo de skills desambiguado, revogacao distingue mandar de relatar, e o efeito de Write e atrito e nao negacao", () => {
  const n = T.normNiche(T.NICHES.dev);
  const S = T.STATE; S.workmode = S.workmode || {}; const prev = S.workmode.codeMode;
  S.workmode.codeMode = "yes";
  const pack = T.buildUpdatePack(n); const man = pack.manifest;
  S.workmode.codeMode = prev;
  // (1) o carimbo dizia "skills nao" e o pacote mandava duas skills — o leitor nao tinha como distinguir
  // O assert olha a LINHA do carimbo, nao o manifesto inteiro: a nota explicativa logo abaixo tambem
  // contem "skills-do-nicho", e sem o recorte o check ficava verde com o carimbo antigo (prova
  // negativa 1 da wo0093 mostrou isso).
  const linhaCarimbo = (man.split("\n").find(l => l.indexOf("- Modos ligados:") === 0) || "");
  assert(/skills-do-nicho/.test(linhaCarimbo), "o carimbo ainda diz so 'skills', e o pacote envia `.claude/skills/` mesmo assim — o projeto que recebeu leu como choque e ficou parado, corretamente");
  assert(/NAO e a pasta `\.claude\/skills\/`/.test(man), "o manifesto nao explica que skills-do-nicho e outra coisa da pasta de skills do modo Code");
  assert(/nao as declara sobra/.test(man), "o manifesto nao protege as skills PROPRIAS do projeto (uma sonda, um lint) de serem lidas como sobra de configuracao");
  // (2) revogacao: instrucao sai, relato historico fica
  assert(/atinge o texto que MANDA, nao o que RELATA/.test(man), "a varredura de revogacoes nao distingue instrucao de relato — trocar a palavra num custo medido falsifica o registro para consertar a regra");
  assert(/fato historico medido e FICA/.test(man), "falta o lado que preserva o relato");
  // (3) o efeito de Write ausente e atrito, nao negacao silenciosa (refutado em campo pelo mapsmith)
  const setEntry = pack.files.find(f => f.real === ".claude/settings.json");
  const obrig = (setEntry.obrigatorio||[]).join(" ");
  assert(/pedido de aprovacao a cada arquivo novo/.test(obrig), "a correcao obrigatoria ainda afirma que a falta de Write NEGA — em campo o efeito e pedir aprovacao, e o projeto refutou com os relatorios e logs que existem");
  assert(!/a permissao nega o que a skill pede/.test(obrig), "sobrou a afirmacao refutada de que a permissao nega");
  assert(/o primeiro a ser pulado/.test(obrig), "a correcao nao diz por que o atrito importa, entao vira detalhe cosmetico");
  return "ok";
});

check("C47 o fecho escreve o log e a medicao tambem e arquivo (wo0092): a skill wrap cria logs/, e nenhum pedido ao executor vai colado na mensagem", () => {
  const kit = T.buildCodeKitFiles();
  // (1) a skill que fecha o trabalho e a unica que roda no fim — e ate agora nao criava o log
  assert(/logs\/AAAA-MM-DD\.md/.test(kit.wrap), "a skill wrap GERADA nao escreve o log do dia — o CEREBRO manda o log existir e a skill que fecha o trabalho nunca o cria (IDEA-056 do mapsmith, sete sessoes reconstituidas de memoria)");
  assert(/Se o arquivo do dia NÃO existe, CRIE/.test(kit.wrap), "a skill wrap nao distingue criar de regenerar — foi assim que 'nao regenere' virou 'nao escreva' em campo");
  assert(/LOG-TEMPLATE/.test(kit.wrap), "a skill wrap manda escrever o log sem dizer onde esta o formato");
  // (2) medicao nao e WO, mas continua sendo arquivo
  Object.keys(T.NICHES).forEach(id => {
    const S = T.STATE; S.workmode = S.workmode || {}; const prev = S.workmode.codeMode;
    S.workmode.codeMode = "yes";
    const cmd = T.buildClaudeMd(T.normNiche(T.NICHES[id]));
    S.workmode.codeMode = prev;
    assert(/Isso inclui pedido de medição/.test(cmd), id+": o CEREBRO ainda abre excecao para pedido de medicao ir colado na mensagem — foi a reclamacao literal do dono, e a excecao contradizia a propria razao da regra");
    assert(/nunca «vai colado na mensagem»/.test(cmd), id+": falta a formula que fecha a brecha — 'nao e WO' quer dizer 'outro artefato'");
    assert(/criar o arquivo à mão para caber/.test(cmd), id+": falta o sinal de que o pedido estava errado (o dono teve de criar o arquivo por conta)");
  });
  // (3) ler antes de sobrescrever, e a restricao do dono como MEDO e nao especificacao
  Object.keys(T.NICHES).forEach(id => {
    const cmd = T.buildClaudeMd(T.normNiche(T.NICHES[id]));
    assert(/Antes de destruir ou sobrescrever, leia o que está lá/.test(cmd), id+": higiene sem a regra de ler antes de escrever por cima");
    assert(/é um MEDO, não uma especificação/.test(cmd), id+": falta a metade que importa — restricao do dono se cumpre pelo objetivo, nao pela letra");
    assert(/obedecer contra o interesse de quem pediu/.test(cmd), id+": a regra nao nomeia o que ela evita");
    assert(/LE antes/.test(cmd), id+": tabela de gatilhos sem o evento de sobrescrever/apagar");
  });
  return "ok";
});

check("C46 as revogacoes alcancam o instalado (wo0090): as tres decisoes que MUDARAM comportamento estao na lista, e a varredura e por fato e comeca pelas skills", () => {
  const rev = T.REVOCATIONS;
  assert(Array.isArray(rev) && rev.length >= 4, "lista de revogacoes com menos entradas do que as decisoes que apagaram comportamento — o merge so sabe somar, e o que nao esta aqui sobrevive invisivel no projeto instalado");
  const todas = rev.map(r => (r.texto||"") + " || " + (r.porque||"")).join("\n");
  // (1) as tres decisoes que apagaram comportamento e nao tinham entrada
  assert(/MENU NUMERADO/.test(todas), "revogacao da entrega de bloco de git ausente (D-115): projeto instalado continua devolvendo add/commit/push para o dono colar");
  assert(/ANTES de escrever o relatorio/.test(todas), "a revogacao do bloco de git nao diz o que entra no lugar — revogacao sem substituto vira remocao sem conserto");
  assert(/turno para o que acontece a cada troca/.test(todas), "revogacao do vocabulario sessao->turno ausente (D-118)");
  assert(/modo Code/.test(todas), "revogacao do 'nunca blocos soltos' em modo Code ausente (D-119)");
  // (2) cada entrada declara desde quando e por que — sem isso nao da para varrer pelo fato
  rev.forEach((r, i) => {
    assert(/^\d+\.\d+\.\d+$/.test(r.desde||""), "revogacao "+i+" sem versao de origem");
    assert((r.texto||"").length > 10, "revogacao "+i+" sem o texto antigo para procurar");
    assert((r.porque||"").length > 60, "revogacao "+i+" com 'porque' curto demais para varrer pelo fato — e a coluna que descreve o COMPORTAMENTO, nao a string");
  });
  // (3) o manifesto e o prompt mandam varrer pelo FATO e comecar pelas skills
  const n = T.normNiche(T.NICHES.dev);
  T.STATE.workmode = T.STATE.workmode || {};
  const prev = T.STATE.workmode.codeMode;
  T.STATE.workmode.codeMode = "yes";
  const man = T.buildUpdatePack(n).manifest;
  const prompt = T.buildUpdatePrompt(n);
  T.STATE.workmode.codeMode = prev;
  assert(/Varra pelo FATO, nao pela frase/.test(man), "manifesto manda procurar a string revogada, nao o comportamento — projeto refinado escreveu com as proprias palavras e a busca literal nao acha");
  assert(/Varra pelo FATO, nao pela frase/.test(prompt), "o prompt de update — unica superficie garantida a chegar num projeto desatualizado — nao manda varrer pelo fato");
  assert(/varra as SKILLS/i.test(man), "manifesto nao prioriza as skills, que sao lidas ANTES de trabalhar");
  assert(/Varra as \*\*skills\*\* primeiro/.test(prompt), "o prompt nao manda comecar pelas skills");
  assert(/NUNCA para uma\n?linha revogada|NUNCA para uma linha revogada/.test(man.replace(/\n/g," ")), "manifesto nao abre a excecao: 'nao substituir o vivo' esta protegendo demais e mantendo a linha revogada dentro da skill viva");
  assert(/linha revogada sai mesmo de arquivo vivo refinado/.test(prompt), "o prompt nao abre a excecao da linha revogada dentro de arquivo vivo");
  return "ok (" + rev.length + " revogacoes)";
});

check("C45 correspondencia entre projetos como tipo nomeado (wo0089): contador compartilhado, transitoriedade, espera com gatilho; e instantaneo de dado derivavel", () => {
  Object.keys(T.NICHES).forEach(id => {
    const cmd = CG(T.normNiche(T.NICHES[id]));
    // (1) o tipo existe e esta separado dos que ja existiam
    assert(/## Correspondência entre projetos/.test(cmd), id+": CEREBRO sem a secao de correspondencia");
    // A partir daqui os asserts do tipo «carta» olham SO a secao dela. Sem recortar, uma frase
    // que exista em qualquer outro ponto do CEREBRO satisfaz o assert e o check fica verde com a
    // secao vazia — foi o que a prova negativa 2 mostrou («maior existente + 1» vive tambem na
    // regra de higiene do instantaneo derivavel).
    const iSec = cmd.indexOf("## Correspondência entre projetos");
    const fSec = cmd.indexOf("\n## ", iSec + 10);
    const sec = cmd.slice(iSec, fSec > -1 ? fSec : cmd.length);
    assert(/não é spec, não é análise, não é ordem de trabalho e não é bilhete/.test(sec), id+": a carta nao e distinguida dos tipos que ja existem — sem isso ela vira 'mais uma nota' e perde as regras proprias");
    assert(/AAMMDD-<quem>-para-<quem>-NN-<assunto>\.md/.test(sec), id+": falta a forma do nome da carta");
    // (2) o contador compartilhado — a clausula que evita as duas series divergindo
    assert(/ÚNICO e COMPARTILHADO pelos dois lados/.test(sec), id+": o contador da carta nao e declarado compartilhado; com um por remetente, 'respondendo a sua 7' vira ambiguo");
    assert(/maior existente \+ 1/.test(sec), id+": o contador nao vem como REGRA (maior existente + 1) — numero anotado envelhece sozinho");
    // (3) transitoriedade, com o custo nomeado
    assert(/TRANSITÓRIA/.test(sec), id+": a carta nao e declarada transitoria");
    assert(/segunda fonte de verdade que envelhece sozinha/.test(sec), id+": falta o custo de versionar correspondencia, que e o que sustenta a regra");
    assert(/extraído/.test(sec) && /arquivo morto/.test(sec), id+": falta o destino da carta depois de extraida");
    // (4) espera sem gatilho e a marca de lado
    assert(/Esperar resposta sem gatilho/.test(sec), id+": carta enviada e nao respondida ainda pode virar memoria em vez de item com prazo");
    assert(/lê pedido como fato/.test(sec), id+": falta a marca de qual lado afirma o que — sem ela o destinatario implementa contra premissa falsa");
    // (5) gatilho de evento
    assert(/Chega ou sai carta de outro projeto/.test(cmd), id+": tabela de gatilhos sem o evento da carta");
    // (6) instantaneo de dado derivavel (FK-G generalizado)
    assert(/Não congele em documento estável o que um artefato vivo já responde/.test(cmd), id+": higiene sem a regra do instantaneo derivavel");
    assert(/Escreva a REGRA, não o valor/.test(cmd), id+": a regra do instantaneo nao diz o que fazer no lugar");
    assert(/datado e com a origem/.test(cmd), id+": falta a excecao — valor pode aparecer, desde que datado e com origem");
  });
  return "ok";
});

check("C44 sonda e exploracao como par (wo0088): tres propriedades, sem veredito, existencia nao e aptidao; quem abre fecha; gatilho oportunista", () => {
  const wo = T.buildWoTemplate();
  const S = T.STATE; S.workmode = S.workmode || {}; const prev = S.workmode.codeMode;
  Object.keys(T.NICHES).forEach(id => {
    const n = T.normNiche(T.NICHES[id]);
    const cmd = CG(n);
    // (1) o par existe e esta separado: uma produz hipotese, a outra evidencia
    assert(/## Sonda e exploração/.test(cmd), id+": CEREBRO sem a secao da sonda");
    assert(/Produz evidência/.test(cmd) && /Produz hipótese/.test(cmd), id+": sonda e exploracao nao estao separadas pelo que cada uma produz — sem isso viram sinonimos e a exploracao vira sonda mal feita");
    assert(/determinístico/.test(cmd), id+": a sonda nao e declarada deterministica — o que a torna reexecutavel e comparavel antes/depois");
    // (2) as tres propriedades do relatorio, as tres
    assert(/Tabela e contagens, nunca prosa/.test(cmd), id+": falta a propriedade 1 do relatorio");
    assert(/ausência vira zero|não foi olhado é declarado/i.test(cmd), id+": falta a propriedade 2 — sem ela, o que nao foi medido vira zero na leitura seguinte");
    assert(/Nada truncado em silêncio/.test(cmd), id+": falta a propriedade 3 (truncamento)");
    // (3) a proibicao de veredito COM a razao, que e o que a torna aplicavel
    assert(/teste de conformidade não detecta que a especificação está errada/i.test(cmd), id+": a proibicao de veredito veio sem a razao — regra sem razao nao sobrevive a primeira pressa");
    assert(/não nomeia a causa/.test(cmd), id+": a sonda ainda pode nomear a causa do que mediu");
    // (4) existencia nao e aptidao — a licao do relatorio verde sobre arquivos destruidos
    assert(/Existência não é aptidão/.test(cmd), id+": falta a distincao entre existir e prestar");
    assert(/nenhum instrumento abriu uma imagem/.test(cmd), id+": a licao veio sem o caso que a produziu");
    // (5) a exploracao nao herda o recorte da sonda (a regra do inventario uma camada acima)
    assert(/não parte da lista de checagens da sonda/.test(cmd), id+": a exploracao pode herdar o recorte da sonda e so achar o que ela ja acharia");
    assert(/comando que o reproduz/.test(cmd), id+": achado sem forma de reproduzir ainda entra no relatorio");
    // (6) o funil ganhou o degrau que MEDE, antes do que raciocina
    S.workmode.codeMode = "yes";
    const cmdC = CG(n);
    S.workmode.codeMode = prev;
    assert(/exploração\/sonda \(medem, não decidem\)/.test(cmdC), id+" (Code): o funil nao traz o degrau que mede antes de raciocinar");
    // (7) gatilhos de evento novos
    assert(/Manda MEDIR \(sonda\)/.test(cmd), id+": tabela de gatilhos sem o gatilho da medicao/sonda");
    assert(/Quem abriu, fecha/.test(cmd), id+": tabela de gatilhos sem o gatilho de limpar o que ficou fora do repo");
    // (8) higiene: quem abre fecha + entrega bloco quem nao pode rodar
    assert(/\*\*Quem abre, fecha — e o que não fechar, declara\.\*\*/.test(cmd), id+": higiene sem a regra de fechar o que a tarefa abriu");
    assert(/entrega bloco para outro rodar quem NÃO pode rodá-lo/i.test(cmd), id+": falta o par — quem tem terminal executa, nao devolve bloco (FK-L do sand-land)");
    // (9) politica do gatilho oportunista, com a recusa explicita da auditoria
    assert(/Princípio sem gatilho não dispara/.test(cmd), id+": falta a politica de gatilho");
    assert(/oportunista, não uma auditoria/.test(cmd), id+": a politica nao recusa a auditoria de todos os principios — sem isso ela vira tabela longa que ninguem le");
    assert(/evento na frente/.test(cmd), id+": a politica nao diz COMO se escreve um gatilho (evento na frente), so que ele falta");
  });
  // (10) o modelo de WO cobra o que ficou aberto fora do repositorio
  assert(/criou FORA do repositorio/.test(wo), "modelo de WO nao cobra o que a tarefa deixou aberto fora do repo");
  assert(/com o caminho/.test(wo), "o modelo aceita nota vaga em vez do caminho do que nao foi fechado");
  S.workmode.codeMode = prev;
  return "ok";
});

/* C43 (wo0087) — O KCM e usuario do proprio kit. Este e o UNICO check que abre arquivo
   de `.claude/` DO REPOSITORIO: todos os outros testam o que o kit EMITE, e foi por isso
   que as skills instaladas ficaram tres versoes atras do gerado sem ninguem notar. */
check("C43 o instalado nao fica atras do gerado (wo0087, generalizado na wo0116 e na wo0123): as CINCO superficies instaladas do proprio KCM carregam as clausulas que o kit publica", () => {
  const pathmod = require("path");
  const raiz = pathmod.dirname(pathmod.resolve(path));
  const lerRepo = (rel) => {
    const abs = pathmod.join(raiz, rel);
    assert(fs.existsSync(abs), "arquivo do proprio repo ausente: " + rel + " — o KCM usa o kit que publica, e sem este arquivo nao ha o que conferir");
    return fs.readFileSync(abs, "utf8");
  };
  const kit = T.buildCodeKitFiles();
  const instWrap = lerRepo(".claude/skills/wrap/SKILL.md");
  const instApply = lerRepo(".claude/skills/apply-wo/SKILL.md");
  const instSet = lerRepo(".claude/settings.json");
  // wo0112: a casa tambem instala a skill de exploracao. Era o minimo para a sondar nao nascer
  // descoberta; a generalizacao (i-N60) veio na wo0116, logo abaixo, e cobre quatro superficies.
  const instSondar = lerRepo(".claude/skills/sondar/SKILL.md");
  assert(/name: sondar/.test(instSondar) && /NAO parta da lista de checagens que ja existe/.test(instSondar),
    "a skill sondar instalada no KCM nao carrega a clausula que a separa da verificacao (a casa ficou atras do gerado)");

  // (1) clausulas portadoras: cada uma e conferida NOS DOIS LADOS.
  //     Some do gerado -> falha aqui tambem (o kit deixou de publicar a regra).
  //     Some do instalado -> falha aqui (a casa ficou para tras). Foi este o caso da wo0087.
  const CLAUSULAS = [
    ["ordem do push",      /push ANTES de escrever o relat/i, ["wrap","applyWo"]],
    ["caso verde",         /Verde[\s\S]{0,400}?sem perguntar/i, ["wrap","applyWo"]],
    ["caso vermelho",      /MENU NUMERADO/i,                  ["wrap","applyWo"]],
    // A wo0099 trocou o menu numerado em texto pela ferramenta de botoes: menu escrito no corpo
    // da mensagem ainda obriga o dono a DIGITAR a escolha, e por isso continua sendo prosa.
    ["recomendada marcada",/recomendada em primeiro lugar e marcada/i, ["wrap","applyWo"]],
    ["menu por ferramenta",/AskUserQuestion/,                 ["wrap","applyWo"]],
    ["relatorio em arquivo", /-code-/,                        ["wrap","applyWo"]],
    ["ancora exata",       /PARE e reporte/i,                 ["applyWo"]],
    // wo0187 (D-189): a casa nao tinha a regra da parada; a recusa que so avisa na tela custou uma rodada ao Negocios.
    ["parada e recusa gravam", /NADA FOI APLICADO/,           ["applyWo"]],
    // wo0102: as quatro clausulas da leva do Mapsmith 11. Entram AQUI, e nao so no C53, porque
    // e esta tabela que confere o GERADO e o INSTALADO lado a lado — a casa e o primeiro instalado.
    ["cartao escolhe",     /para ESCOLHER, n[ãa]o para DISPARAR/, ["wrap","applyWo"]],
    ["proximo comando no verde", /CRU e SOZINHO na [uú]ltima\s+linha/, ["wrap","applyWo"]],
    ["recusa sem ancoras lidas", /RECUSE/,                           ["applyWo"]],
    ["1b confere o relatorio anterior", /ANTES de escrever qualquer coisa/, ["wrap"]],
    // wo0105: as tres clausulas do relatorio que a casa tambem tem de carregar.
    ["push com resultado real",  /RESULTADO REAL/,                        ["wrap"]],
    ["relatorio se reabre",      /REABRA o relat[oó]rio/,            ["wrap"]],
    ["relatorio fora do repo",   /DENTRO do repo/,                        ["wrap"]],
    // wo0119: o log do dia. A skill GERADA manda cria-lo desde sempre (C47); a INSTALADA nao
    // mandava, e por isso logs/ parou em 2026-09-02 enquanto oito sessoes fechavam com /wrap.
    // Era um vao na lista de clausulas: 24 delas, nenhuma sobre o log.
    ["wrap: log do dia",         /logs\/AAAA-MM-DD\.md/,                  ["wrap"]],
    // wo0116 (i-N60): as clausulas das DUAS superficies novas. Escolhidas por MEDICAO — cada uma foi
    // conferida presente no gerado E no instalado antes de entrar. No CLAUDE.md, "config modelo x
    // esforco" e "additionalDirectories" ficaram DE FORA de proposito: existem no gerado e nao na
    // casa, que adaptou o arquivo legitimamente. Conferir o que a casa tem direito de mudar seria
    // transformar adaptacao em falha.
    ["modelo de WO: ancoras lidas",   /Ancoras lidas em/,            ["woTemplate"]],
    ["modelo de WO: numero derivado", /DERIVADO/,                    ["woTemplate"]],
    ["modelo de WO: grep -o",         /grep -o \.\.\. \| wc -l/,      ["woTemplate"]],
    ["modelo de WO: fim de linha",    /git ls-files --eol/,          ["woTemplate"]],
    ["modelo de WO: medicao previa",  /Medicao previa/i,             ["woTemplate"]],
    ["modelo de WO: proximo comando", /Proximo comando/i,            ["woTemplate"]],
    // wo0123: as quatro regras da leva do projeto do mapa (FK-AB, FK-V+FIX-037, FK-AF, DEC-045).
    // Entram AQUI por construcao: esta tabela confere a MESMA clausula no molde que o kit GERA e no
    // molde INSTALADO na casa, que e o par de dogfooding. Regra que entrasse so num dos dois lados
    // voltaria a ser conselho que o outro lado nao segue.
    ["modelo de WO: negativa em ^",   /ancorada em `\^`/,            ["woTemplate"]],
    ["modelo de WO: recortado",       /RECORTADO, nunca redigitado/,  ["woTemplate"]],
    ["modelo de WO: valor tem fonte", /declara ONDE NASCE/,           ["woTemplate"]],
    ["modelo de WO: olho humano",     /olho humano num renderizador/, ["woTemplate"]],
    // wo0150 (i-N79): o roteiro saiu no turno seguinte em quatro projetos; o molde dizia «vai para o fecho do chat».
    ["modelo de WO: roteiro no mesmo turno", /no MESMO turno que entrega a WO/, ["woTemplate"]],
    // wo0125: FK-R e FK-S, as duas que a triagem de 13/09 deixou passar porque o projeto do mapa as
    // marcava como «ainda nao enviadas» — e o canal deles e o arquivo, nao a carta.
    ["modelo de WO: comando no lugar do numero", /peca o COMANDO — nao o numero/, ["woTemplate"]],
    ["modelo de WO: aviso e divida do autor",    /Aviso e divida do autor/,       ["woTemplate"]],
    // wo0126: a leva do projeto do mapa que nao estava na secao de feedback deles — saiu das decisoes
    // DEC-048 e DEC-052, do ROTEIRO de 29/08 e da tecnica do `grep` em prosa no CEREBRO deles.
    ["modelo de WO: unidade da cobertura", /E declare de QUE/,              ["woTemplate"]],
    ["modelo de WO: mover tem duas metades", /DUAS METADES/,               ["woTemplate"]],
    ["modelo de WO: checagem de leitura",  /a checagem e DE LEITURA/,       ["woTemplate"]],
    ["modelo de WO: roteiro tem forma",    /e ROTEIRO, e roteiro tem forma/,["woTemplate"]],
    ["CEREBRO: a frase vai sozinha",       /a frase vai sozinha/,           ["cerebro"]],
    // wo0127: fecha a extracao do projeto do mapa. As duas primeiras saem do ROTEIRO de 01/09, que a
    // wo0126 nao tinha lido; a terceira saiu do relatorio de aplicacao da wo0126, que achou o
    // `core.autocrlf` separando arvore de trabalho e blob.
    ["modelo de WO: roteiro tem retorno", /o que me mandar de volta/i,  ["woTemplate"]],
    ["modelo de WO: byte tem ponta",      /qual das duas pontas/,       ["woTemplate"]],
    ["CEREBRO: risco conferivel",         /n[aã]o [eé] risco: [eé] custo de confer/i, ["cerebro"]],
    // As duas que valem para os 19 nichos, nao so para quem escreve WO — por isso vao ao CEREBRO,
    // que todo nicho recebe, e nao ao molde, que so o modo Code entrega.
    ["CEREBRO: valor declara a fonte", /declara onde nasce/,          ["cerebro"]],
    ["CEREBRO: olho humano e do dono", /quem tem a TELA v/,           ["cerebro"]],
    // wo0124: as duas do ritual (FK-AD, FK-AE). Mesmo alvo `cerebro`, pelo mesmo motivo da wo0123:
    // a regra vale nos dois lados ou nao vale. A da arvore nasce de um erro MEDIDO na casa — o
    // `meta/CEREBRO.md` afirmava que o mount chega «sem arvore de pastas» enquanto o `_TREE_*.md`
    // estava no mount desde sempre, e uma conversa recusou trabalho por causa dessa frase.
    ["CEREBRO: arvore por pergunta",   /inclusive o que NÃO subiu/,   ["cerebro"]],
    ["CEREBRO: ressalva tem custo",    /é proibido para o que está ao seu alcance/, ["cerebro"]],
    // wo0129 (D-157): o canal pasta vinculada. As tres valem nos dois lados — a casa roda nesse canal
    // desde 2026-10-12, e o gerado o tem por padrao.
    ["CEREBRO: git do chat so le",       /GIT_OPTIONAL_LOCKS=0/,         ["cerebro"]],
    ["CEREBRO: dono por documento",      /Um dono por documento, escrito/, ["cerebro"]],
    ["modelo de WO: hash do que o chat gravou", /o `sha1sum` que o chat mediu/, ["woTemplate"]],
    // wo0130 (D-158): a primeira leva do feedback dos tres projetos (analise 261015). Uma clausula por
    // regra, conferida no gerado E na casa — a mesma razao das levas do mapa (wo0123–0127).
    ["modelo de WO: string exclusiva",   /EXCLUSIVA do texto que a WO insere/,     ["woTemplate"]],
    ["modelo de WO: nao testado",        /vai marcado «nao testado»/,              ["woTemplate"]],
    ["modelo de WO: deduzido nao para",  /Esperado deduzido nao e condicao de parada/, ["woTemplate"]],
    ["modelo de WO: piso",               /escreva-o como PISO/,                    ["woTemplate"]],
    ["modelo de WO: delta com baseline", /rede ja vermelha nao e rede/,            ["woTemplate"]],
    ["modelo de WO: trecho literal",     /cita o TRECHO literal/,                  ["woTemplate"]],
    ["modelo de WO: simular pelo texto", /a partir do PROPRIO TEXTO dela/,         ["woTemplate"]],
    ["modelo de WO: sem rodape",         /nao traz rodape de coautoria/,           ["woTemplate"]],
    ["modelo de WO: banner aplica",      /O banner decide quem APLICA/,            ["woTemplate"]],
    ["modelo de WO: linha inteira",      /Inserir so com ancora de LINHA INTEIRA/, ["woTemplate"]],
    ["modelo de WO: item de roteiro",    /Tres regras de item/,                    ["woTemplate"]],
    ["apply-wo: banner contraditorio",   /a WO [eé] contradit[oó]ria/,             ["applyWo"]],
    ["apply-wo: corpo minimo",           /SA[IÍ]DA CRUA/,                          ["applyWo"]],
    // wo0136 (D-163): idempotencia pelo texto NOVO INTEIRO. A frase-chave contradiz a forma «trocar», que
    // repete a ancora no texto novo: o GameDataHub mediu uma edicao pulada em silencio na wo0129 deles.
    ["idempotencia pelo texto inteiro",  /texto NOVO INTEIRO/,                     ["woTemplate","applyWo"]],
    // wo0142 (i-N73 5, o que o GameDataHub devolveu na fusao do v1.129.0).
    ["modelo de WO: sem borda em branco",   /sem linha em branco nas BORDAS/,        ["woTemplate"]],
    ["modelo de WO: teste falha antes",     /rode-o contra o codigo de ANTES/,       ["woTemplate"]],
    ["modelo de WO: escrita pela ferramenta", /nunca por `echo -e`/,                 ["woTemplate"]],
    ["idempotencia: a ancora ausente",     /salvo quando a [aâ]ncora est[aá] (DENTRO|dentro) do texto novo/, ["woTemplate","applyWo"]],
    // wo0137 (D-164): o molde e neutro de canal e rotula o FlatDrop como reserva; a casa acompanha.
    ["modelo de WO: FlatDrop e reserva",  /canal de reserva \(FlatDrop\)/,         ["woTemplate"]],
    ["skills: origem da hora",           /date \+%y%m%d-%H%M/,                    ["applyWo","wrap"]],
    ["wrap: conta a estrutura",          /conte a ESTRUTURA que voc[eê] editou/,   ["wrap"]],
    ["wrap: teto medido",                /wc -m/,                                  ["wrap"]],
    // wo0131 (D-159): a segunda leva do feedback dos tres projetos — as regras de CEREBRO que a casa
    // tambem carrega, conferidas nos dois lados.
    ["CEREBRO: edicao manual mostra o alvo", /MOSTRA o alvo antes do que o altera/,   ["cerebro"]],
    ["CEREBRO: sintaxe por raia",            /A sintaxe do comando [eé] da RAIA/,       ["cerebro"]],
    ["CEREBRO: abrir o ausente",             /abra-o antes de concluir por que ele falta/, ["cerebro"]],
    ["CEREBRO: IDEAS antes da spec",         /releia as entradas do IDEAS dela/,       ["cerebro"]],
    ["CEREBRO: arquivar e mover",            /Arquivar [eé] MOVER/,                     ["cerebro"]],
    ["CEREBRO: handoff nao versionado",      /O handoff nunca [eé] versionado/,         ["cerebro"]],
    ["CEREBRO: versionar nao e promover",    /Versionar n[aã]o [eé] promover/,          ["cerebro"]],
    ["CEREBRO: livro de leitura",            /[Ll]ivro de leitura/,                     ["cerebro"]],
    ["CLAUDE.md: vocabulario de ato", /`apply` · `wrap` · `probe` · `explore`/, ["claudeMd"]],
    ["CLAUDE.md: relatorio em arquivo", /-code-/,                    ["claudeMd"]],
    ["CLAUDE.md: relatorio sem pedir", /sem pedir/i,                 ["claudeMd"]],
    ["CLAUDE.md: como desligar",      /Para desligar/i,              ["claudeMd"]],
  ];
  // wo0116 (i-N60): a generalizacao. O C43 cobria duas superficies instaladas; passa a cobrir quatro.
  // As duas novas sao as que ficaram para tras sem ninguem ver: o modelo de WO da casa (6.618 bytes
  // atras do gerado por seis WOs) e o CLAUDE.md. O metodo NAO muda — continua sendo clausula por
  // regex, e nao diff: a exploracao de 04/09 mediu que comparar arquivo a arquivo da falso positivo
  // em toda superficie que a casa adapta (29 linhas "ausentes" no CLAUDE.md eram redacao propria e
  // placeholders substituidos, com a regra presente nos dois lados).
  const instTpl = lerRepo("meta/workorders/_TEMPLATE.md");
  const instClaude = lerRepo("CLAUDE.md");
  // wo0123: a QUINTA superficie. O par do CEREBRO gerado nunca foi o `CLAUDE.md` da casa (que e
  // ponteiro curto e adaptado de proposito) e sim o `meta/CEREBRO.md` — e ele nunca foi comparado
  // com nada. Entra com as duas clausulas desta leva, nao com as antigas: comparar retroativamente
  // transformaria adaptacao legitima em falha, que e o erro que o comentario acima ja evitou uma vez.
  // wo0227 (D-221): o CEREBRO da casa ficou curto e o metodo longo foi para o CEREBRO-DETALHE; a clausula vale nos dois somados.
  const instCerebro = lerRepo("meta/CEREBRO.md") + "\n" + lerRepo("meta/CEREBRO-DETALHE.md");
  const gerado = { wrap: kit.wrap, applyWo: kit.applyWo, woTemplate: kit.woTemplate, claudeMd: kit.claudeMd, cerebro: CG(T.normNiche(T.NICHES.dev)) };
  const instalado = { wrap: instWrap, applyWo: instApply, woTemplate: instTpl, claudeMd: instClaude, cerebro: instCerebro };
  const CAMINHO = {
    wrap: ".claude/skills/wrap/SKILL.md", applyWo: ".claude/skills/apply-wo/SKILL.md",
    woTemplate: "meta/workorders/_TEMPLATE.md", claudeMd: "CLAUDE.md", cerebro: "meta/CEREBRO.md (ou CEREBRO-DETALHE.md)"
  };
  CLAUSULAS.forEach(([nome, re, alvos]) => {
    alvos.forEach(alvo => {
      assert(re.test(gerado[alvo]), "o kit GERADO perdeu a clausula '"+nome+"' na skill "+alvo+" — se ela sair daqui, o check para de proteger a casa tambem");
      assert(re.test(instalado[alvo]), "a superficie INSTALADA `"+CAMINHO[alvo]+"` nao tem a clausula '"+nome+"' que o kit publica: a casa ficou atras do gerado");
    });
  });

  // (2a) wo0136: a frase antiga da idempotencia nao volta em nenhum dos quatro lados — com ela, na forma
  //      «trocar», a edicao e pulada em silencio porque o texto novo repete a ancora.
  ["woTemplate", "applyWo"].forEach(alvo => {
    assert(!/frase-chave do texto NOVO/.test(gerado[alvo]), "o kit GERADO voltou a conferir idempotencia pela frase-chave do texto NOVO ("+alvo+"): na forma «trocar» o texto novo repete a ancora e a edicao e pulada em silencio (wo0136)");
    assert(!/frase-chave do texto NOVO/.test(instalado[alvo]), "a superficie INSTALADA `"+CAMINHO[alvo]+"` ainda confere idempotencia pela frase-chave do texto NOVO (wo0136)");
  });

  // (2b) o GERADO nao pode conter a propria linha que a lista de revogacoes manda remover.
  //      Ficou contraditorio por seis versoes: a correcao da D-115 foi ACRESCENTADA e a frase
  //      antiga continuou logo acima. Um pacote de update nessas condicoes entrega a linha
  //      revogada e, no mesmo envio, manda o projeto remove-la.
  [["wrap", kit.wrap], ["applyWo", kit.applyWo]].forEach(([nome, txt]) => {
    T.REVOCATIONS.forEach(r => {
      if(!/skill/i.test(r.porque||"")) return;
      const chave = /comando de commit|bloco de commit/;
      assert(!chave.test(txt), "a skill GERADA "+nome+" ainda pede o comando/bloco de commit ao dono — e a mesma linha que a revogacao v"+r.desde+" manda os projetos removerem; o pacote entregaria o defeito e o pedido de remove-lo no mesmo envio");
    });
  });

  // (2) a regressao especifica que originou este check, nomeada para nao voltar disfarcada
  assert(!/para eu copiar isolado/i.test(instWrap), "o `/wrap` instalado voltou a entregar bloco de git para o dono colar — quem tem terminal roda; entregar bloco e trocar de raia (FK-L do sand-land)");
  assert(!/comando de commit pronto/i.test(instWrap), "o `/wrap` instalado voltou a prometer 'o comando de commit pronto' em vez de executar");

  // (3) settings do proprio repo: JSON valido pelo PARSER (D-115/C37), Write no allow, pasta-pai liberada
  let cfg;
  try { cfg = JSON.parse(instSet); }
  catch(e){ assert(false, ".claude/settings.json do proprio repo nao e JSON valido ("+e.message+") — o Claude Code descarta o arquivo INTEIRO em silencio e caem todas as permissoes juntas"); }
  const allow = (cfg.permissions && cfg.permissions.allow) || [];
  assert(allow.includes("Write"), ".claude/settings.json do repo sem `Write` no allow — a skill wrap grava o relatorio em arquivo, e a permissao nega o que a skill pede (D-115)");
  assert(Array.isArray(cfg.permissions && cfg.permissions.additionalDirectories) && cfg.permissions.additionalDirectories.length > 0, ".claude/settings.json do repo sem `additionalDirectories` — sem ele o relatorio em arquivo na pasta-pai nao tem como ser gravado (D-108)");

  return "ok (instalado confere com o gerado em " + CLAUSULAS.length + " clausulas)";
});

check("C42 a conferencia sai do artefato (wo0086): tres campos por passo, inventario declarado e nao truncado, e a frase pedida so cobra o que o dono sabe produzir", () => {
  const wo = T.buildWoTemplate();
  // (1) tres campos por passo de verificacao
  assert(/\*\*Quem roda:\*\*/.test(wo), "modelo de WO sem o campo 'Quem roda' — o passo nao diz de quem e");
  assert(/\*\*Chega no ramo\?\*\*/.test(wo), "modelo de WO sem o campo 'Chega no ramo?' — sem ele o passo verifica que o programa roda, nao que a WO funcionou");
  assert(/\*\*Prova de vida:\*\*/.test(wo), "modelo de WO sem o campo 'Prova de vida' — 'passou' indistinguivel de 'nada aconteceu'");
  assert(/rede de terceiro/.test(wo) && /destroi algo fora do repositorio/.test(wo), "o criterio de 'Quem roda' nao esta positivo e curto — sem ele, tudo vira pedido ao dono");
  assert(/nunca peca um resultado que voce nao ensinou a produzir/.test(wo), "o modelo nao proibe cobrar do dono um resultado que ele nao sabe produzir");
  assert(/nao cada item deste checklist/.test(wo), "o modelo nao limita os tres campos aos PASSOS DE VERIFICACAO — aplicados a cada item do checklist viram cerimonia");
  // (2) inventario: sai do artefato, nao trunca, declara a contagem
  assert(/## Inventario/.test(wo), "modelo de WO sem a secao de inventario");
  assert(/que lugares declaram esta grandeza/.test(wo), "o inventario nao manda perguntar ao artefato");
  assert(/Grepe o \*\*fato\*\*, nao a frase/.test(wo), "o inventario nao distingue varrer pelo fato de varrer pela frase");
  assert(/Nao truncar/.test(wo) && /head/.test(wo), "o inventario nao proibe truncamento — foi um head que escondeu o ponto que faltava");
  assert(/Declare quantos/.test(wo), "o inventario nao exige a contagem declarada, que e a unica rede que ja pegou o erro");
  assert(/contestar a contagem antes de agir/.test(wo), "a contagem declarada nao serve para quem aplica contestar");
  const ondeInv = wo.indexOf("## Inventario"), ondeEd1 = wo.indexOf("## Edicao 1");
  assert(ondeInv > -1 && ondeEd1 > -1 && ondeInv < ondeEd1, "a secao de inventario vem DEPOIS das edicoes — quem escreve ja montou a lista antes de ler a regra");
  assert(/refaca a contagem no repo/.test(wo), "o checklist de conferencia nao manda refazer a contagem declarada");
  // (3) a frase pedida de volta so cobra o que o dono sabe produzir
  Object.keys(T.NICHES).forEach(id => {
    const cmd = T.buildClaudeMd(T.normNiche(T.NICHES[id]));
    assert(/Peça no próximo turno/.test(cmd), id+": o bloco de fecho perdeu a parte (b) do item Proximo");
    assert(/só pode conter resultado que o usuário saiba produzir/.test(cmd), id+": a parte (b) nao tem o gatilho — a virtude de instruir com cuidado ja existia e nao disparava, porque nao tinha hora");
    assert(/peça o \*\*relatório\*\*/.test(cmd), id+": nao diz que resultado do executor se cobra como relatorio");
    assert(/no MESMO turno/.test(cmd), id+": nao exige que o comando e o esperado cheguem junto do pedido");
    assert(/o teste manual deu X/.test(cmd), id+": falta o exemplo concreto que o autor nomeou como confuso");
  });
  return "ok (" + wo.length + " chars no modelo)";
});

check("C41 o fecho em modo Code registra em vez de listar (wo0085): canal por doc, log do dia com gatilho de evento, regenerar x criar, origem do fato", () => {
  const S = T.STATE; S.workmode = S.workmode || {};
  const prevCode = S.workmode.codeMode;
  // (1) a regra de fecho ramifica por modo — em modo Code, WO cirurgica; sem executor, arquivo inteiro
  Object.keys(T.NICHES).forEach(id => {
    const n = T.normNiche(T.NICHES[id]);
    S.workmode.codeMode = "";
    const instrN = T.buildInstr(n), cmdN = T.buildClaudeMd(n);
    S.workmode.codeMode = "yes";
    const instrC = T.buildInstr(n), cmdC = T.buildClaudeMd(n);
    if(!/Ao final da conversa/.test(instrN)) return;   // nicho sem saidas ativas nao emite a secao
    assert(/entregue arquivos completos/.test(instrN), id+" (sem Code): o fecho universal perdeu a entrega de arquivos inteiros — sem executor, regenerar e a unica saida");
    assert(/REGISTRE o que falta/.test(instrC), id+" (Code): o fecho ainda manda entregar tudo inteiro — com executor no repo, o registro e WO cirurgica");
    assert(!/nunca blocos soltos para colar à mão/.test(instrC), id+" (Code): sobrou 'nunca blocos soltos' — em modo Code o bloco com ancora E o artefato certo, e chama-se WO");
    assert(/log do dia SEMPRE/.test(instrC), id+" (Code): o fecho nao nomeia o log do dia — e o unico modo em que ele nao era citado, e o unico em que sumiu em campo");
    assert(/`\/apply-wo`/.test(instrC), id+" (Code): o fecho nao diz que a WO vai com a linha /apply-wo junto");
    assert(/lista termina vazia/i.test(instrC), id+" (Code): o criterio de aceite continua sendo o inventario da divida, nao o pagamento dela");
    assert(/Regenerar ≠ criar/.test(cmdC), id+" (Code): o CEREBRO nao distingue regenerar de criar — foi assim que o log de dia inexistente virou 'nao regenere'");
    assert(/lista do que ficou por registrar|termina com essa lista \*\*vazia\*\*/.test(cmdC), id+" (Code): o CEREBRO nao exige que a lista do fecho termine vazia");
    assert(/caixa de mensagem/.test(cmdC), id+" (Code): o CEREBRO nao proibe empurrar bloco para o usuario colar no executor");
    assert(/vem INTEIRO e atualizado|é gravado INTEIRO e atualizado/.test(cmdN), id+" (sem Code): o CEREBRO universal perdeu a entrega inteira");
    assert(!/Regenerar ≠ criar/.test(cmdN), id+" (sem Code): a regra de canal do modo Code vazou para projeto sem executor");
  });
  // (2) o log do dia ganhou gatilho de EVENTO — nao pende so do fim da conversa
  Object.keys(T.NICHES).forEach(id => {
    const cmd = T.buildClaudeMd(T.normNiche(T.NICHES[id]));
    assert(/Evento que MERECE log/.test(cmd), id+": a tabela de gatilhos amarra o log so ao fim da conversa — numa conversa longa o fim nunca chega");
    assert(/cortar versao/.test(cmd) && /virar o dia/.test(cmd), id+": o gatilho do log nao nomeia eventos que ACONTECEM");
  });
  // (3) o prompt de transferencia manda REGISTRAR, e distingue regenerar de criar
  S.workmode.codeMode = "yes";
  const pe = T.PROMPTS_BASE.find(p => p.id === "E");
  const corpoC = pe.body({}, T.normNiche(T.NICHES.dev));
  S.workmode.codeMode = "";
  const corpoN = pe.body({}, T.normNiche(T.NICHES.dev));
  S.workmode.codeMode = prevCode;
  assert(!/liste o que ainda falta registrar/.test(corpoC), "o prompt de transferencia ainda pede a LISTA do que falta — listar produz bloco colavel, e um fecho bom termina com a lista vazia");
  assert(/REGISTRE/.test(corpoC), "o prompt de transferencia nao manda registrar");
  assert(/regenerar é diferente de criar|regenerar e diferente de criar/.test(corpoC), "o prompt nao distingue regenerar de criar — a causa (a) do fecho falho de campo");
  assert(/log do dia/.test(corpoC), "o prompt de transferencia em modo Code nao nomeia o log do dia (o ramo sem executor sempre nomeou)");
  assert(/`\/apply-wo`/.test(corpoC), "o prompt nao pede a linha /apply-wo junto da WO");
  assert(/deve estar vazia/.test(corpoC), "o prompt nao inverte o criterio de aceite");
  assert(/relatado pelo dono/.test(corpoC), "o prompt nao manda registrar com a origem o fato que so existe no chat");
  assert(/logs\//.test(corpoN), "o ramo sem executor perdeu a mencao ao log do dia");
  // (4) origem do fato: relatado x medido, na Medicao delegada
  Object.keys(T.NICHES).forEach(id => {
    S.workmode.codeMode = "yes";
    const cmd = T.buildClaudeMd(T.normNiche(T.NICHES[id]));
    S.workmode.codeMode = prevCode;
    assert(/não existe até estar num arquivo/.test(cmd), id+": o CEREBRO nao diz que fato relatado no chat nao existe ate estar em arquivo");
    assert(/relatado pelo dono/.test(cmd) && /medido por instrumento/.test(cmd), id+": faltam as duas marcas de origem, que e o que a transferencia apaga");
  });
  S.workmode.codeMode = prevCode;
  return "ok";
});

check("C40 vocabulario turno x conversa + o prompt de update alcanca projeto desatualizado + a WO entra no proprio git add (wo0084)", () => {
  // (1) o que acontece a cada troca chama-se TURNO; o que acontece uma vez por fio chama-se CONVERSA
  Object.keys(T.NICHES).forEach(id => {
    const n = T.normNiche(T.NICHES[id]);
    const instr = T.buildInstr(n), cmd = T.buildClaudeMd(n);
    [["Instrucoes",instr],["CEREBRO",cmd]].forEach(([onde,txt]) => {
      assert(/## Ritual de início de turno/.test(txt), id+" ("+onde+"): ritual ainda se chama 'de sessao' — ele roda a CADA turno (D-111), e o nome contradiz a regra");
      assert(!/Ritual de início de sessão/.test(txt), id+" ("+onde+"): sobrou 'Ritual de início de sessão'");
      assert(!/lido toda sessão/.test(txt), id+" ("+onde+"): 'lido toda sessão' — contexto e lido em todo turno");
    });
    assert(/Ao final da conversa/.test(instr) && /Ao final da conversa/.test(cmd), id+": a entrega de arquivos completos e da CONVERSA, e o titulo nao diz isso");
    // wo0146 (i-N74, FK-BF): no canal pasta (o padrao) a linha se divide em duas — abertura e todo turno.
    assert(/\| Início de turno \|/.test(cmd) || /\| Início de TODO turno \|/.test(cmd), id+": tabela de gatilhos sem a linha 'Inicio de turno'");
    assert(/\*\*Todo turno\*\*, não só ao abrir a conversa/.test(cmd) || (/\| Abertura de conversa \|/.test(cmd) && /\| Início de TODO turno \|/.test(cmd)), id+": o gatilho de inicio nao diz que vale todo turno");
    assert(/Fim da conversa/.test(cmd), id+": tabela de gatilhos ainda diz 'Fim de sessao' ao lado de 'Fim de QUALQUER turno' — os dois eventos ficam indistinguiveis");
    assert(/Fim de QUALQUER turno/.test(cmd), id+": perdeu o gatilho do bloco de fecho por turno (wo0082)");
    assert(/fim de turno\)/.test(cmd), id+": a recomendacao de configuracao ainda se declara 'fim de sessao' — ela sai no bloco de fecho, que e por turno");
  });
  // (2) o prompt de update — unica superficie garantida a chegar num projeto desatualizado
  T.STATE.workmode = T.STATE.workmode || {};
  const prev = T.STATE.workmode.codeMode;
  T.STATE.workmode.codeMode = "yes";
  const prompt = T.buildUpdatePrompt(T.normNiche(T.NICHES.narrative));
  T.STATE.workmode.codeMode = prev;
  assert(/Linhas revogadas/.test(prompt), "o prompt de update nao manda ler as linhas revogadas — a regra mora no CEREBRO, que e justamente o arquivo velho que o update vem consertar");
  assert(/[Cc]arimbo de modos/.test(prompt), "o prompt de update nao manda conferir o carimbo de modos");
  // wo0106: a regra mudou de conteudo, nao so de redacao — o marcador torna «sobra» decidivel, e a
  // proibicao passa a valer so para a hipotese que o arquivo nao responde (o dono esqueceu de ligar).
  assert(/marcador/i.test(prompt) && /sobra/.test(prompt), "o prompt nao da o criterio decidivel de sobra de modo");
  assert(/esqueceu de LIGAR/.test(prompt) && /nao remova sozinho/.test(prompt), "o prompt removeu a cautela inteira — a hipotese «o dono esqueceu de ligar o modo» continua sendo pergunta para ele");
  assert(/nao fale de revogacao nem de carimbo/.test(prompt), "o prompt nao cobre o caso do projeto cujo CEREBRO e antigo demais para conhecer o mecanismo");
  const ondeRevog = prompt.indexOf("Linhas revogadas"), ondeArquivos = prompt.indexOf("Arquivos no pacote:");
  assert(ondeRevog > -1 && ondeArquivos > -1 && ondeRevog < ondeArquivos, "as duas secoes aparecem DEPOIS da lista de arquivos — quem le de cima para baixo ja comecou a comparar antes de saber delas");
  // (3) a WO entra no proprio git add
  const wo = T.buildWoTemplate();
  assert(/git add \[caminhos\] \[o caminho DESTA WO\]/.test(wo), "o modelo de WO nao inclui a propria WO no git add");
  assert(/A propria WO entra no `git add`/.test(wo), "o modelo de WO nao explica por que ela entra no proprio add");
  assert(/NAO e erro/.test(wo), "sem a clausula de idempotencia: quem aplica vai reportar o add vazio como problema");
  return "ok";
});

check("C39 skill ficha-de-choque no narrative (wo0083): teste de entrada, quatro campos, marca de confianca, 🔧 com criterio duplo, ciclo de ticket e fronteira do metodo", () => {
  const narr = T.normNiche(T.NICHES.narrative);
  const sk = (narr.skillsPack.skills||[]).find(x => x.name === "ficha-de-choque");
  assert(sk, "skill ficha-de-choque nao existe no pacote do narrative");
  const body = (sk.body||[]).join("\n");
  const marcas = [
    [/Teste de entrada/, "sem teste de entrada — a skill dispara em obra que nasce agora, e vira marreta em noz"],
    [/O QUE ESTÁ ESCRITO HOJE[\s\S]*O QUE ISSO SIGNIFICA[\s\S]*DE ONDE VEM O CHOQUE[\s\S]*O QUE EU PROPONHO/, "os quatro campos nao estao na ordem fixa"],
    [/O QUE ESTÁ EM ABERTO/, "sem a variante lacuna (item que nao tem 'escrito hoje' para chocar)"],
    [/citada, inteira, antes da pergunta/, "sem a regra de citar a frase-fonte antes de perguntar"],
    [/rótulo que você inventou/, "nao proibe perguntar por rotulo inventado pelo assistente"],
    [/\bliteral\b[\s\S]*\bsíntese\b[\s\S]*\bconflito\b[\s\S]*\baberto\b/, "sem as quatro marcas de confianca"],
    [/não pode\*{0,2} ser literal/, "sem a regra da frase-fonte (sem frase citavel, o item nao e literal)"],
    [/🔧/, "sem o status 'resolvido sozinho'"],
    [/nenhuma prosa já escrita depende[\s\S]{0,400}sem descartar nenhuma como errada/, "o criterio do 🔧 perdeu uma das duas condicoes — 🔧 com uma condicao so decide o que era do autor"],
    [/Extração não é transcrição/, "sem a regra de devolver opiniao, variacao e alternativa"],
    [/nunca\*{0,2} é descartada nem substituída/, "a alternativa do assistente pode acabar substituindo a ideia do autor"],
    [/2–4\*{0,2} variações/, "sem a extensao da DEC-12 (refinar o rascunho do autor por padrao)"],
    [/Capítulo escrito não é fonte protegida/, "capitulo escrito continua filtrando choque em silencio"],
    [/não assuma que o capítulo escrito vence/, "sem a regra de nao assumir precedencia da prosa ja escrita"],
    [/Resumo de capítulo é derivado/, "sem a regra do resumo derivado contra a prosa"],
    [/possivelmente superada/, "sem o tratamento de nota antiga como suspeita"],
    [/já foi definido numa nota que ainda não li/, "sem a leitura padrao que evita abrir pendencia por termo sem lastro"],
    [/AAMMDD-HHMM-leva-/, "sem o nome do ticket de leva"],
    [/Só o que está em aberto entra/, "o ticket nao encolhe — foi acumular decidido que inutilizou a primeira tentativa"],
    [/nunca do ticket velho/, "o ticket pode se derivar de si mesmo e virar segunda fonte desatualizada"],
    [/saída de assistente, não cânone/, "o ticket nao se declara derivado no cabecalho"],
    [/O que esta skill NÃO decide/, "sem a fronteira do metodo"],
    [/otimizar o processo em vez de executá-lo/, "a fronteira do metodo perdeu o modo de falha que a motivou"],
  ];
  marcas.forEach(([re,msg]) => assert(re.test(body), msg));
  // frontmatter valido e description que ensina quando NAO usar
  const md = T.buildSkillMd(sk);
  assert(/^---\nname: ficha-de-choque\ndescription: /.test(md), "buildSkillMd nao rende frontmatter valido para a skill nova");
  assert(/NÃO use/.test(sk.description), "a description nao ensina quando NAO usar — skill sem limite dispara onde nao serve");
  assert((sk.applyStub||[]).length >= 3, "applyStub raso: sem acervo, ordem e destino do ticket, a skill roda generica");
  // o ponteiro no CEREBRO cita a skill nova, e o corpo nao vaza
  T.STATE.builder = T.STATE.builder || {};
  T.STATE.builder.skillsMode = "yes";
  const cmd = T.buildClaudeMd(narr);
  delete T.STATE.builder.skillsMode;
  assert(/ficha-de-choque/.test(cmd), "ponteiro do CEREBRO nao cita a skill ficha-de-choque");
  assert(!/name: ficha-de-choque/.test(cmd), "corpo da skill vazou pro CEREBRO — deveria ficar so no zip");
  assert(/Cinco skills/.test(cmd), "a intro do pacote ainda diz 'Quatro skills' — a contagem repetida mente");
  // gatilho do nicho aponta a skill
  const trig = (narr.triggersExtra||[]).find(t => /ficha-de-choque/.test(t[1]||""));
  assert(trig, "tabela de gatilhos do narrative nao manda apresentar em ficha");
  assert(/extração|contradi/i.test(trig[0]), "o gatilho da ficha nao nomeia o evento (extracao/contradicao)");
  return "ok (" + (narr.skillsPack.skills||[]).length + " skills no pacote)";
});

check("C38 higiene universal + o update que sabe subtrair (wo0082): quatro regras nos 18 CEREBROs, gatilho do fecho na tabela, revogacoes e carimbo de modos no pacote", () => {
  const marcas = [
    [/Varra pelo fato, não pela frase/, "sem a regra de varredura por fato (as skills sao a superficie esquecida)"],
    [/são lidas ANTES de trabalhar/, "a regra de varredura nao nomeia as skills como superficie perigosa"],
    [/Documento derivado nunca é fonte/, "sem a regra do documento derivado"],
    [/a derivação aparece no nome do arquivo/, "a regra do derivado nao exige marca no nome"],
    [/Cite a frase-gatilho antes de perguntar/, "sem a regra de citar o gatilho antes da pergunta"],
    [/Mudança de método não se adota no meio do trabalho/, "sem a regra de troca de trilho"],
    [/otimizar o processo em vez de executá-lo/, "a regra de metodo perdeu o modo de falha que a motivou"],
    [/Fim de QUALQUER turno de trabalho/, "tabela de gatilhos sem a linha do bloco de fecho"],
    [/O merge sabe somar, não sabe subtrair/, "protocolo de update nao explica que o merge nao subtrai"],
    [/essa você pergunta, e não remove sozinho/, "sobra de modo desligado sem a regra: marcador decide a sobra, e so o modo esquecido de LIGAR fica para o dono (D-137, wo0139)"],
  ];
  Object.keys(T.NICHES).forEach(id => {
    const cmd = CG(T.normNiche(T.NICHES[id]));
    marcas.forEach(([re, msg]) => assert(re.test(cmd), id+": "+msg));
  });
  // o registro de revogacoes existe, tem forma, e so carrega comportamento apagado
  assert(Array.isArray(T.REVOCATIONS) && T.REVOCATIONS.length >= 1, "registro REVOCATIONS vazio — o pacote nao tem o que avisar");
  T.REVOCATIONS.forEach(r => {
    assert(/^\d+\.\d+\.\d+$/.test(r.desde||""), "revogacao sem versao semver de origem");
    assert((r.texto||"").length >= 12, "revogacao sem texto citavel — o merge nao acha o que nao consegue procurar");
    assert((r.porque||"").length >= 40, "revogacao sem motivo — sem o porque, quem le nao consegue registrar desvio consciente");
    assert(!/meta\/specs|commands\//.test(r.texto), "migracao de formato nao entra no registro de revogacoes (ja e coberta pela clausula de formato descontinuado, e reintroduz termo proibido no produto)");
  });
  // manifesto do pacote: revogacoes + carimbo completo dos quatro modos
  T.STATE.workmode = T.STATE.workmode || {};
  const prev = { c: T.STATE.workmode.codeMode, a: T.STATE.workmode.asuMode, g: T.STATE.workmode.groupMode };
  T.STATE.workmode.codeMode = "yes"; T.STATE.workmode.asuMode = "no"; T.STATE.workmode.groupMode = "no";
  const pack = T.buildUpdatePack(T.normNiche(T.NICHES.narrative));
  T.STATE.workmode.codeMode = prev.c; T.STATE.workmode.asuMode = prev.a; T.STATE.workmode.groupMode = prev.g;
  const man = (pack && pack.manifest) || "";
  assert(/Linhas revogadas/.test(man), "manifesto do pacote sem a secao de linhas revogadas");
  assert(/ASU nao/.test(man), "carimbo de modos do manifesto nao declara o ASU — modo nao declarado e sobra que ninguem detecta");
  assert(/compartilhado /.test(man), "carimbo de modos do manifesto nao declara o modo compartilhado");
  assert(/Marcador \(so aparece com o modo LIGADO\)/.test(man), "manifesto nao publica o marcador de cada modo — sem ele «sobra ou modo esquecido?» fica sem arbitro, que foi a devolucao do satelite-web");
  assert(/esqueceu de LIGAR/.test(man), "manifesto removeu a cautela inteira: o marcador decide sobra, nao decide se o dono esqueceu de ligar um modo");
  T.REVOCATIONS.forEach(r => assert(man.indexOf(r.texto) > -1, "revogacao '"+r.texto.slice(0,24)+"...' nao chegou ao manifesto do pacote"));
  return "ok ("+T.REVOCATIONS.length+" revogacao(oes) publicada(s))";
});

check("C37 artefato do kit abre no parser do proprio formato (wo0081): settings.json valido, Write no allow, push antes do relatorio, CONTINUIDADE nao e snapshot", () => {
  const kit = T.buildCodeKitFiles();
  // (1) todo artefato emitido com extensao .json abre no JSON.parse — nunca por substring
  const jsonArtifacts = [[".claude/settings.json (kit-Code)", kit.settings]];
  T.STATE.workmode = T.STATE.workmode || {};
  const prevMode = T.STATE.workmode.codeMode;
  T.STATE.workmode.codeMode = "yes";
  const pack = T.buildUpdatePack(T.normNiche(T.NICHES.dev));
  T.STATE.workmode.codeMode = prevMode;
  (pack && pack.files ? pack.files : []).forEach(f => {
    if(/\.json$/.test(f.real||"")) jsonArtifacts.push([f.real+" (pacote de update)", f.content]);
  });
  assert(jsonArtifacts.length >= 2, "o check perdeu o alvo: esperava o settings.json do kit-Code E o do pacote de update");
  jsonArtifacts.forEach(([nome, txt]) => {
    assert(typeof txt === "string" && txt.trim(), nome+": artefato .json vazio");
    try { JSON.parse(txt); }
    catch(e){ assert(false, nome+" nao e JSON valido ("+e.message+") — um comentario // ou virgula sobrando quebra o arquivo inteiro e derruba TODAS as permissoes em silencio"); }
  });
  // (2) o conteudo de que as frentes recentes dependem
  const st = JSON.parse(kit.settings);
  const allow = (st.permissions||{}).allow||[];
  assert(allow.includes("Write"), "settings.json sem Write no allow — o Code nao consegue criar logs/ nem arquivo novo, e a skill wrap manda criar");
  assert(allow.includes("Read") && allow.includes("Edit"), "settings.json perdeu Read/Edit do allow");
  assert(Array.isArray((st.permissions||{}).additionalDirectories), "settings.json sem additionalDirectories — relatorio em arquivo (D-108) e medicao fora da raiz (D-113) morrem em silencio");
  const setEntry = (pack && pack.files ? pack.files : []).find(f => f.real === ".claude/settings.json");
  // O aviso saiu do campo `role` (truncado em 120 chars na tabela do manifesto, o que cortava a
  // frase no meio) e virou `obrigatorio`, com secao propria e sem corte. Ver D-126/wo0092.
  assert(setEntry && Array.isArray(setEntry.obrigatorio) && setEntry.obrigatorio.length >= 3, "pacote de update nao avisa os projetos JA instalados — consertar o gerador nao conserta quem ja baixou");
  const obrig = (setEntry.obrigatorio||[]).join(" ");
  assert(/APAGUE-A/.test(obrig), "a correcao obrigatoria do settings perdeu o caso do comentario // que invalida o JSON inteiro");
  assert(/`Write` no `allow`/.test(obrig), "a correcao obrigatoria nao cobra Write no allow do projeto instalado");
  assert(/additionalDirectories/.test(obrig), "a correcao obrigatoria nao cobra additionalDirectories no projeto instalado");
  assert(/Correcoes obrigatorias/.test(pack.manifest||""), "o manifesto nao emite a secao de correcoes obrigatorias — sem ela o aviso volta a viver so no campo truncado");
  assert(/APAGUE-A/.test(pack.manifest||""), "a secao de correcoes obrigatorias chega truncada ao manifesto — foi exatamente assim que o aviso morreu por dez versoes, cortado em 120 caracteres");
  // (3) push resolvido antes do relatorio, e menu numerado em vez de pergunta em prosa
  assert(/## Push e relat/.test(kit.claudeMd), "CLAUDE.md do kit-Code sem a secao de push");
  assert(/menu\*\* numerado|menu numerado|MENU NUMERADO/i.test(kit.claudeMd), "CLAUDE.md nao manda usar menu numerado no caso vermelho");
  assert(/relat[oó]rio [eé] o ÚLTIMO passo/i.test(kit.claudeMd), "CLAUDE.md nao poe o relatorio depois do push");
  [["apply-wo",kit.applyWo],["wrap",kit.wrap]].forEach(([nome,txt]) => {
    assert(/AskUserQuestion/.test(txt), "skill "+nome+" nao manda fechar o caso vermelho pelo menu de BOTOES — menu numerado escrito na mensagem obriga o dono a digitar a escolha, e por isso ainda e prosa (wo0099)");
    assert(/caia no menu numerado/i.test(txt), "skill "+nome+" nao tem o fallback para quando a ferramenta de menu nao existir");
    assert(/push ANTES de escrever o relatorio/.test(txt), "skill "+nome+" nao ordena push antes do relatorio");
  });
  assert(/DEPOIS de resolver o push/.test(kit.woTemplate), "modelo de WO nao ordena relatorio depois do push");
  // (4) CONTINUIDADE cresce; BRIEF continua snapshot
  const lab = T.fileBehaviorLabel({name:"CONTINUIDADE.md", cat:"hist"});
  assert(/Cresce/.test(lab), "CONTINUIDADE.md rotulada como '"+lab+"' — o proprio nicho declara que CRESCE (append-only)");
  assert(/Snapshot/.test(T.fileBehaviorLabel({name:"BRIEF.md", cat:"hist"})), "BRIEF perdeu o rotulo de snapshot ao separar de CONTINUIDADE");
  return "ok ("+jsonArtifacts.length+" artefato(s) .json parseado(s))";
});

check("C36 modelo de analise no pacote + contagem repetida no STATUS (wo0080): natureza modelo-em-espera, pasta preguicosa preservada, wrap confere valor antigo, valvula cita IDEAS por ID", () => {
  const n=T.normNiche(T.NICHES.dev);
  T.STATE.workmode = T.STATE.workmode || {};
  const prev=T.STATE.workmode.codeMode;
  [true,false].forEach(on => {
    T.STATE.workmode.codeMode = on ? "yes" : "no";
    const pack=T.buildUpdatePack(n);
    assert(pack, "pacote de update nao foi gerado (codeOn="+on+")");
    const mod=pack.files.filter(f => f.real==="meta/analises/_TEMPLATE.md");
    assert(mod.length===1, "pacote deveria levar exatamente 1 modelo de analise (codeOn="+on+"), levou "+mod.length);
    assert(mod[0].nature==="modelo-em-espera", "modelo de analise com natureza '"+mod[0].nature+"' — deveria ser modelo-em-espera, senao o protocolo cria a pasta");
    assert(/NASCER/.test(mod[0].role||""), "o papel do modelo nao avisa que a pasta tem de nascer antes");
    assert(/## Recomendacao/.test(mod[0].content||""), "modelo de analise sem a secao de recomendacao");
    assert(/Analise e para quando a pergunta ainda e do dono/.test(mod[0].content||""), "modelo de analise nao carrega o degrau de saida do funil (D-112)");
    assert(/modelo-em-espera/.test(pack.manifest||""), "manifesto do pacote nao explica a natureza modelo-em-espera");
    assert(/Pasta nasce no primeiro uso/.test(pack.manifest||""), "manifesto nao protege a pasta preguicosa");
  });
  T.STATE.workmode.codeMode=prev;
  const kit=T.buildCodeKitFiles();
  assert(/procure o valor ANTIGO no arquivo INTEIRO/.test(kit.wrap), "skill wrap nao manda conferir a contagem repetida fora do cabecalho");
  Object.keys(T.NICHES).forEach(id => {
    const cmd=T.buildClaudeMd(T.normNiche(T.NICHES[id]));
    assert(/organiza o IDEAS por status \+ ID/.test(cmd), id+": valvula de desvio sem o exemplo legitimo do IDEAS por ID");
    assert(/natureza «modelo-em-espera»/.test(T.buildGuiaKit(T.normNiche(T.NICHES[id]))), id+": o GUIA (o «como» da analise, desde a wo0210) ainda manda escrever o modelo de analise do zero, ignorando o pacote");
  });
  return "ok";
});

check("C35 medicao delegada (wo0079): secao no CEREBRO dos 18, gatilho SO no modo Code, secao sem ancora no modelo de WO, formato de retorno no kit do Code", () => {
  Object.keys(T.NICHES).forEach(id => {
    const cmd=T.buildClaudeMd(T.normNiche(T.NICHES[id]));
    assert(/## Medição delegada/.test(cmd), id+": CEREBRO sem a secao de medicao delegada");
    assert(/quem tem acesso ao disco mede, quem tem contexto decide/.test(cmd), id+": CEREBRO sem a regra de quem mede e quem decide");
    assert(/O pedido de medição não é ordem de trabalho/.test(cmd), id+": CEREBRO nao separa medicao de ordem de trabalho");
    assert(/Peça número cru, não interpretação/.test(cmd), id+": CEREBRO nao exige numero cru no retorno");
    assert(/permissions\.additionalDirectories/.test(cmd), id+": CEREBRO nao cita a permissao para medir fora da raiz");
    assert(/Número medido e não registrado volta a ser deduzido/.test(cmd), id+": CEREBRO nao diz onde o numero pousa");
  });
  const n=T.normNiche(T.NICHES.dev);
  T.STATE.workmode = T.STATE.workmode || {};
  const prev=T.STATE.workmode.codeMode;
  T.STATE.workmode.codeMode="yes"; const insC=T.buildInstr(n);
  T.STATE.workmode.codeMode="no";  const insN=T.buildInstr(n);
  T.STATE.workmode.codeMode=prev;
  assert(/Arquivo não lido não se deduz/.test(insC), "Instr do modo Code sem o gatilho da medicao delegada");
  assert(!/Arquivo não lido não se deduz/.test(insN), "gatilho da medicao vazou para fora do modo Code (sem executor nao ha a quem delegar)");
  const raw=fs.readFileSync(path,"utf8");
  assert(/## Medicao previa/.test(raw), "modelo de WO sem a secao de medicao previa");
  assert(/NAO tem ancora/.test(raw), "modelo de WO nao diz que medicao nao tem ancora nem commit");
  const kit=T.buildCodeKitFiles();
  assert(/## Quando eu pedir medição/.test(kit.claudeMd), "CLAUDE.md do kit nao ensina a responder um pedido de medicao");
  assert(/número cru e o comando que o produziu/.test(kit.claudeMd), "kit do Code nao exige numero cru + comando");
  return "ok";
});

check("C34 degrau de saida do funil de analise (wo0078): teste de quem decide, achado vira armadilha da WO, saida do CRLF, mensagem entre frentes nao vira pasta", () => {
  Object.keys(T.NICHES).forEach(id => {
    const n=T.normNiche(T.NICHES[id]);
    const cmd=T.buildClaudeMd(n);
    assert(/Quem ainda decide\?/.test(cmd), id+": CEREBRO nao faz do teste (1) uma pergunta sobre QUEM decide");
    assert(/decisão registrada \+ ordem de trabalho/.test(cmd), id+": CEREBRO nao nomeia o par de artefatos que substitui a analise");
    assert(/Análise é para quando a pergunta ainda é dele/.test(cmd), id+": CEREBRO sem a definicao de uma linha do que e analise");
    assert(/vai para as armadilhas da ordem de trabalho/.test(T.buildGuiaKit(n)), id+": o achado da analise abandonada continua sem endereco (no GUIA, desde a wo0210)");
    assert(/Achado sem endereço vira pergunta/.test(T.buildGuiaKit(n)), id+": o GUIA (desde a wo0210) nao explica POR QUE o achado precisa de destino");
    assert(/não crie pasta versionada para ela/.test(cmd), id+": CEREBRO nao impede a pasta versionada para mensagem entre frentes");
  });
  const raw=fs.readFileSync(path,"utf8");
  assert(/ancora de UMA linha nao tem quebra dentro/.test(raw), "modelo de WO avisa do CRLF e nao da a saida");
  return "ok";
});

check("C33 leitura antes do trabalho (wo0077): abertura de turno antes de qualquer ferramenta, carimbo Base no Estado, falsa confirmacao do sandbox, canal rapido do relatorio", () => {
  Object.keys(T.NICHES).forEach(id => {
    const n=T.normNiche(T.NICHES[id]);
    const ins=T.buildInstr(n), cmd=T.buildClaudeMd(n);
    assert(/abre com `Base:`/.test(ins), id+": Instrucoes nao exigem o carimbo Base no Estado (exortacao sem valor produzido nao pega)");
    assert(/NESTE turno/.test(ins), id+": o carimbo nao amarra a leitura ao turno corrente");
    assert(/ANTES de responder e de qualquer ferramenta/.test(ins), id+": Instrucoes nao poem a releitura ANTES das ferramentas");
    assert(/Abertura de turno, antes de QUALQUER outra ferramenta/.test(cmd), id+": CEREBRO sem o passo de abertura de turno");
    assert(/Sem cópia achatada nem manifesto|\*\*Sem a pasta\*\*, vale a reserva/.test(cmd), id+": o passo de abertura nao degrada para projeto sem copia achatada");
    assert(/é de TURNO/.test(cmd), id+": CEREBRO nao distingue cerimonia de sessao de gatilho de turno");
    assert(/falsa confirmação/.test(cmd), id+": CEREBRO sem a regra da falsa confirmacao do sandbox");
    // wo0223 (D-215, E3 1a leva): o porque da ancora que casa mora no GUIA; no CEREBRO, a regra da falsa confirmacao e o ponteiro
    assert(/Âncora que ainda casa prova que a sua cópia é velha/.test(T.buildGuiaKit(n)), id+": o GUIA nao explica por que a ancora que casa engana");
    // wo0105 / i-N56 (3a ocorrencia na mesma leva): a regra deixou de SUPOR direcao e passou a MEDIR
    // (carta 04 do FlatDrop: o dono commita entre relatorios, e ai o manifesto e que lidera). A assercao
    // mira o efeito — «ha um criterio explicito de desempate entre os dois canais» — nao a frase antiga.
    assert((/mais recente vence/.test(cmd) && /manifesto/.test(cmd) && /relat[oó]rio lidera \*\*por padrão\*\*/.test(cmd)) || /o `git log` diz se esse commit existe/.test(cmd),
      id+": CEREBRO nao da criterio de desempate entre manifesto e relatorio — supor direcao erra quando o dono commita entre relatorios");
    assert(/A linha abre com o carimbo/.test(cmd), id+": CEREBRO nao descreve o carimbo Base");
    assert(/confere num olhar/.test(cmd), id+": CEREBRO nao diz POR QUE o carimbo e auditavel (razao de existir)");
  });
  return "ok";
});

check("C32 anatomia do bloco gerado (wo0076): cinco regras + duas obrigacoes no CEREBRO, marcadores nao citados em comentario, Arquivos Criticos no CONTEXT, P11 com a metade estrutural", () => {
  [true,false].forEach(codeOn => {
    const ig=T.structuredFlatdropignore(codeOn);
    const abre=(ig.match(/>>> flatdrop-editor/g)||[]).length;
    const fecha=(ig.match(/# <<</g)||[]).length;
    assert(abre===1, "flatdropignore gerado (codeOn="+codeOn+") tem "+abre+" ocorrencias do marcador de abertura — deve ter exatamente 1 (citar em comentario cria bloco fantasma)");
    assert(fecha===1, "flatdropignore gerado (codeOn="+codeOn+") tem "+fecha+" ocorrencias do marcador de fechamento — deve ter exatamente 1");
  });
  Object.keys(T.NICHES).forEach(id => {
    const n=T.normNiche(T.NICHES[id]);
    const cmd=T.buildClaudeMd(n);
    // wo0223 (D-215, E3 1a leva): a anatomia mora no GUIA; no CEREBRO, a regra, as duas obrigacoes e o ponteiro
    const guia=T.buildGuiaKit(n);
    assert(/Anatomia do bloco gerado/.test(guia), id+": o GUIA sem a anatomia do bloco gerado");
    assert(/os marcadores não se citam em comentário/.test(guia), id+": o GUIA sem a quinta regra (a que se viola ao documentar a convencao)");
    assert(/recusar, não adivinhar/.test(cmd), id+": CEREBRO sem a obrigacao de recusar diante de ambiguidade");
    assert(/normalizar só o que é seu/.test(cmd), id+": CEREBRO sem a obrigacao de normalizar so o proprio bloco");
    assert(/precisa ficar como está/.test(cmd), id+": P11 sem a metade estrutural do rename (caminho, comando, identificador)");
  });
  const dev=T.normNiche(T.NICHES.dev);
  const arq=T.effectiveFiles(dev)||[];
  const ctx=arq.find(f => f.name==="CONTEXT.md"), st=arq.find(f => f.name==="STATUS.md");
  assert(ctx && /Arquivos Críticos/.test(ctx.content||""), "dev: Arquivos Criticos nao esta no CONTEXT.md, onde os prompts o procuram");
  assert(st && !/Arquivos Críticos/.test(st.content||""), "dev: Arquivos Criticos ainda no STATUS.md (dado estavel em documento volatil)");
  return "ok";
});

check("C31 paridade dos templates de nicho (wo0075): IDEAS de todo nicho tem os dois enderecos de feedback, formato legado nao e alternativa, log por DIA acumula sessoes", () => {
  let overrides=0;
  Object.keys(T.NICHES).forEach(id => {
    const n=T.normNiche(T.NICHES[id]);
    const ideas=(T.effectiveFiles(n)||[]).find(f => f.name==="IDEAS.md");
    assert(ideas, id+": nicho sem IDEAS.md nos arquivos efetivos");
    const c=ideas.content||"";
    assert(/Feedback para o Kit/.test(c), id+": IDEAS.md sem a secao «Feedback para o Kit» que o CEREBRO manda usar");
    { const S=T.STATE; S.workmode=S.workmode||{}; const pA=S.workmode.asuMode; S.workmode.asuMode="yes";
      const cA=((T.effectiveFiles(n)||[]).find(f => f.name==="IDEAS.md")||{}).content||""; S.workmode.asuMode=pA;
      assert(/Feedback para o ASU/.test(cA), id+": com o ASU ligado, IDEAS.md sem a secao «Feedback para o ASU»"); }
    if(!/Segundo cérebro do projeto: captura toda ideia/.test(ideas.role||"")) overrides++;
    const cmd=T.buildClaudeMd(n);
    assert(/Duas conversas no mesmo dia = o MESMO arquivo/.test(cmd), id+": tabela de docs nao resolve duas conversas no mesmo dia");
    assert(/gatilho de evento — cortar versão/.test(cmd), id+": a tabela de docs ainda amarra o log ao «final de cada sessao» — cadencia revogada (D-118) e substituida por gatilho de evento (D-122)");
    assert(/manifesto da cópia achatada já trouxer o estado do repo/.test(cmd), id+": Estado nao usa o estado do repo quando o manifesto o traz");
  });
  assert(overrides>=2, "esperado ao menos 2 nichos com IDEAS.md proprio (dev, brainstorm) — se caiu, o check perdeu o alvo");
  const raw=fs.readFileSync(path,"utf8");
  assert(!/também funcionaria/.test(raw), "o kit ainda apresenta .claude/commands como alternativa valida em algum lugar");
  assert((raw.match(/formato descontinuado/g)||[]).length>=3, "o .claude/commands nao esta marcado como descontinuado nos tres pontos (instalacao, README do zip, protocolo de update)");
  return "ok ("+overrides+" nichos com IDEAS proprio)";
});

check("C30 contrapeso do gatilho de analise + relatorio em arquivo (wo0074): teste barato antes do gatilho, clausula de abandono, kit do Code grava o relatorio", () => {
  Object.keys(T.NICHES).forEach(id => {
    const n=T.normNiche(T.NICHES[id]);
    const cmd=T.buildClaudeMd(n);
    const instr=T.buildInstr(n);
    const iTeste=cmd.indexOf("Antes de escrever, dois testes baratos");
    const iGatilho=cmd.indexOf("Gatilho concreto, além do");
    assert(iTeste>=0, id+": CEREBRO sem os testes baratos que estreitam o gatilho");
    assert(iGatilho>=0, id+": CEREBRO perdeu o gatilho concreto");
    assert(iTeste<iGatilho, id+": o lado que estreita ficou DEPOIS do que alarga (a ordem e o remedio)");
    assert(/Então isto é execução, não análise/.test(cmd), id+": CEREBRO sem o teste do QUE ja decidido");
    assert(/Abandonar no meio é desfecho legítimo/.test(T.buildGuiaKit(n)), id+": o GUIA (o «como» da analise, desde a wo0210) sem a clausula de abandono");
    assert(/já é extensível\*\* não é mudar o formato/.test(cmd), id+": CEREBRO sem o limite do formato ja extensivel");
    assert(/pergunta a refazer DEPOIS de ler a fonte/.test(cmd), id+": gatilho nao virou pergunta a refazer apos ler a fonte");
    assert(/QUÊ já decidido = execução/.test(instr), id+": Instrucoes levam so o lado que alarga, sem o contrapeso");
  });
  const kit=T.buildCodeKitFiles();
  assert(/## Relatório em arquivo/.test(kit.claudeMd), "CLAUDE.md do kit nao manda gravar o relatorio em arquivo");
  assert(/Para desligar:\*\* apague esta seção/.test(kit.claudeMd), "o relatorio em arquivo nao tem interruptor local");
  assert(/additionalDirectories/.test(kit.settings), "settings.json do kit nao libera a pasta-pai (a escrita seria negada)");
  assert(/AAMMDD-HHMM-code-<slug>-apply-<alvo>\.txt/.test(kit.applyWo), "skill applyWo nao grava o relatorio no arquivo com o ato apply (regra so no CLAUDE.md evapora)");
  assert(/AAMMDD-HHMM-code-<slug>-wrap-<alvo>\.txt/.test(kit.wrap), "skill wrap nao grava o relatorio no arquivo com o ato wrap (regra so no CLAUDE.md evapora)");
  // wo0115: o 1b compara o que o git responde. Sobre MEDICAO o wrap cita e aponta, nunca conclui —
  // dois casos medidos no mapsmith em tres ciclos, e o log do dia guardou o relatorio errado nos dois.
  assert(/cita e aponta/.test(kit.wrap), "a skill wrap nao proibe concluir sobre medicao que ela nao rodou: o 1b so desmente o que o git responde");
  assert(/grep -o \.\.\. \| wc -l/.test(kit.woTemplate), "o modelo de WO nao avisa que grep -c conta LINHAS: previsao de ocorrencia em paragrafo longo erra");
  assert(/git ls-files --eol/.test(kit.woTemplate), "o modelo de WO nao avisa que byte previsto carrega o fim de linha (sandbox CRLF x repo LF)");
  assert(/`apply` · `wrap` · `probe` · `explore`/.test(kit.claudeMd), "o vocabulario fechado de <ato> sumiu do CLAUDE.md: sem lista fechada o campo vira texto livre");
  return "ok";
});

check("C29 fecho da leva sand-land (wo0072): gaveta Adiadas com gatilho, tipos de secao no HISTORY, pacote de update transitorio", () => {
  // 1) IDEAS: gaveta de adiadas, com o gatilho de volta
  let vistos=0;
  Object.keys(T.NICHES).forEach(id => {
    const n=T.normNiche(T.NICHES[id]);
    const ideas=(T.effectiveFiles(n)||[]).find(f=>/^IDEAS\.md$/i.test(f.name||""));
    if(!ideas) return;
    vistos++;
    const c=ideas.content||"";
    // a gaveta existe em cada nicho com o VOCABULARIO dele (Adiadas, banho-maria...);
    // o que o kit cobra em todos e a exigencia do gatilho de volta
    assert(/gatilho que a traz de volta/.test(c), id+": IDEAS nao exige o gatilho que traz a ideia adiada de volta");
    if(id === "narrative"){
      assert(/## Adiadas/.test(c), "o template universal de IDEAS perdeu a gaveta Adiadas");
      assert(c.indexOf("## Adiadas") < c.indexOf("## Concluídas"), "Adiadas fora de ordem no template universal (deve vir antes de Concluidas)");
    }
  });
  assert(vistos>=15, "IDEAS nao foi encontrado na maioria dos nichos (achei "+vistos+")");
  // 2) HISTORY: os dois tipos de secao novos, onde o arquivo existe
  let comHistory=0;
  Object.keys(T.NICHES).forEach(id => {
    const n=T.normNiche(T.NICHES[id]);
    const h=(T.effectiveFiles(n)||[]).find(f=>/^HISTORY\.md$/i.test(f.name||""));
    if(!h) return;
    comHistory++;
    assert(/Pesquisa de convenções/.test(h.content||""), id+": HISTORY sem o tipo pesquisa de convencoes");
    assert(/Autópsia de um problema resolvido/.test(h.content||""), id+": HISTORY sem o tipo autopsia");
  });
  assert(comHistory>=2, "HISTORY deveria existir em pelo menos 2 nichos (achei "+comHistory+")");
  // 3) CEREBRO: pacote de update e transitorio, mas fica ate o merge fechar + cobertura de leitura
  Object.keys(T.NICHES).forEach(id => {
    const cmd=CG(T.normNiche(T.NICHES[id]));
    assert(/continuar (no mount|na pasta-pai) até o merge fechar/.test(cmd), id+": CEREBRO nao manda manter o pacote no mount ate o merge fechar");
    assert(/declara a cobertura de leitura/.test(cmd), id+": CEREBRO nao exige declarar o que foi lido verbatim");
  });
  return "ok (" + vistos + " IDEAS · " + comHistory + " HISTORY)";
});

check("C28 teto por configuracao (wo0071; quatro eixos na wo0133, D-160): 6900 no padrao dos dois canais, orcamento por modo e por grupo, total nos combos com a linha do SO <= INSTR_TETO_MODOS", () => {
  const S=T.STATE; S.workmode = S.workmode || {};
  const antes={mountMode:S.workmode.mountMode, groupMode:S.workmode.groupMode, codeMode:S.workmode.codeMode, asuMode:S.workmode.asuMode}, osAntes=T.OSENV.value;
  function len(niche, m, g, code, asu){
    S.workmode.mountMode = m ? "yes" : "";
    S.workmode.groupMode = g ? "yes" : "no";
    S.workmode.codeMode  = code ? "yes" : "";
    S.workmode.asuMode   = asu  ? "yes" : "";
    return T.buildInstr(niche).length;
  }
  // a linha do sistema operacional: o maior custo entre os sistemas, medido no gerado (nao depende de nicho nem de modo)
  const nRef=T.normNiche(T.NICHES.dev); T.OSENV.value="none"; const semSO=len(nRef,0,0,0,0); let maxSO=0;
  Object.keys(T.OS_CMDNOTE).forEach(k => { T.OSENV.value=k; maxSO=Math.max(maxSO, len(nRef,0,0,0,0)-semSO); });
  T.OSENV.value="none";
  const fora=[]; let maxCode=0, maxAsu=0, maxTotal=0, maxPadrao=0, maxCompart=0, maxGrupo=0, configs=0;
  Object.keys(T.NICHES).forEach(id => {
    const n=T.normNiche(T.NICHES[id]);
    [0,1].forEach(m => [0,1].forEach(g => {
      const ch=(m?"mount":"pasta")+(g?"+grupo":"");
      const padrao=len(n,m,g,0,0), comCode=len(n,m,g,1,0), comAsu=len(n,m,g,0,1), combo=len(n,m,g,1,1); configs+=4;
      const incCode=comCode-padrao, incAsu=combo-comCode, compart=comCode+comAsu-combo-padrao;
      const total=Math.max(comCode,comAsu,combo,g?padrao:0)+maxSO;
      maxCode=Math.max(maxCode,incCode); maxAsu=Math.max(maxAsu,incAsu); maxCompart=Math.max(maxCompart,compart); maxTotal=Math.max(maxTotal,total);
      if(!g){ maxPadrao=Math.max(maxPadrao,padrao); if(padrao > T.INSTR_TETO) fora.push(id+" "+ch+" padrao "+padrao+">"+T.INSTR_TETO); }
      if(g){ [[0,0],[1,0],[0,1],[1,1]].forEach(([c,a]) => { const inc=len(n,m,1,c,a)-len(n,m,0,c,a); maxGrupo=Math.max(maxGrupo,inc); if(inc > T.MODO_ORCAMENTO.grupo) fora.push(id+" "+ch+" grupo +"+inc+">"+T.MODO_ORCAMENTO.grupo); }); }
      if(incCode > T.MODO_ORCAMENTO.code) fora.push(id+" "+ch+" +Code +"+incCode+">"+T.MODO_ORCAMENTO.code);
      if(incAsu  > T.MODO_ORCAMENTO.asu)  fora.push(id+" "+ch+" +ASU(marginal) +"+incAsu+">"+T.MODO_ORCAMENTO.asu);
      if(compart > T.MODO_ORCAMENTO.compartilhado) fora.push(id+" "+ch+" compartilhado +"+compart+">"+T.MODO_ORCAMENTO.compartilhado);
      if(total   > T.INSTR_TETO_MODOS)    fora.push(id+" "+ch+" combo+SO "+total+">"+T.INSTR_TETO_MODOS);
    }));
  });
  Object.assign(S.workmode, antes); T.OSENV.value=osAntes;
  assert(configs === 16*Object.keys(T.NICHES).length, "esperado 16 configuracoes por nicho, medi "+configs);
  assert(fora.length===0, "fora do orcamento -> " + fora.join(", "));
  // o produto ENSINA os numeros que o harness cobra (senao o projeto nao consegue reproduzir a conta)
  const cmd=T.buildClaudeMd(T.normNiche(T.NICHES.dev));
  assert(/Teto por configuração/.test(cmd), "CEREBRO nao ensina o teto por configuracao");
  assert(cmd.indexOf("+"+T.MODO_ORCAMENTO.code)>=0 && cmd.indexOf("+"+T.MODO_ORCAMENTO.asu)>=0 && cmd.indexOf(String(T.MODO_ORCAMENTO.compartilhado))>=0, "CEREBRO nao publica os tres orcamentos (Code, ASU, compartilhado)");
  assert(cmd.indexOf("+"+T.MODO_ORCAMENTO.grupo+"** para o projeto em grupo")>=0, "CEREBRO nao publica o orcamento do grupo");
  assert(/contando a linha do sistema operacional/.test(cmd), "CEREBRO nao diz que a linha do SO conta no total");
  assert(cmd.indexOf(String(T.INSTR_TETO_MODOS))>=0, "CEREBRO nao publica o total maximo com modos ligados");
  assert(/O que se trava é o \*\*incremento\*\*/.test(cmd), "CEREBRO nao explica que a trava e do incremento, nao do total");
  return "ok (padrao " + maxPadrao + "/" + T.INSTR_TETO + " · +Code " + maxCode + "/" + T.MODO_ORCAMENTO.code + " · +ASU " + maxAsu + "/" + T.MODO_ORCAMENTO.asu + " · compart " + maxCompart + "/" + T.MODO_ORCAMENTO.compartilhado + " · grupo " + maxGrupo + "/" + T.MODO_ORCAMENTO.grupo + " · SO " + maxSO + " · combo+SO " + maxTotal + "/" + T.INSTR_TETO_MODOS + " · " + configs + " configuracoes)";
});

check("C107 papel curto nas Instrucoes, papel inteiro no CEREBRO (wo0133, D-160)", () => {
  const LIM=45, nunca=/nunca (é )?substitu/; let curtos=0, arquivos=0;
  Object.keys(T.NICHES).forEach(id => {
    const n=T.normNiche(T.NICHES[id]);
    const instr=T.buildInstr(n), cmd=T.buildClaudeMd(n);
    assert(instr.indexOf("- **CEREBRO.md** — o comportamento completo do assistente.")>=0, id+": a linha do CEREBRO.md nas Instrucoes nao e a curta");
    T.effectiveFiles(n).forEach(f => {
      arquivos++;
      const visto = f.short || f.role;
      assert(visto.length <= LIM, id+"/"+f.name+": papel nas Instrucoes com "+visto.length+" > "+LIM+" (falta o short curado)");
      assert(instr.indexOf("- **"+f.name+"** — "+visto) >= 0, id+"/"+f.name+": as Instrucoes nao listam o arquivo com o papel curto");
      assert(cmd.indexOf(f.role) >= 0, id+"/"+f.name+": o CEREBRO perdeu o papel inteiro");
      if(f.short){
        curtos++;
        assert(f.short !== f.role, id+"/"+f.name+": short igual ao papel");
        assert(/^OPCIONAL/.test(f.role) === /^OPCIONAL/.test(f.short), id+"/"+f.name+": o short perdeu (ou inventou) o marcador OPCIONAL");
        assert(!nunca.test(f.role) || nunca.test(f.short), id+"/"+f.name+": o short perdeu o «nunca substituido»");
      }
    });
  });
  return "ok (" + curtos + " papeis curtos em " + arquivos + " arquivos)";
});

check("C108 convencao so no CEREBRO: a marca tem par, sai das Instrucoes e fica no CEREBRO (wo0134, D-161)", () => {
  let marcadas=0, nichos=0;
  Object.keys(T.NICHES).forEach(id => {
    const n=T.normNiche(T.NICHES[id]);
    const so=n.conventionsSoCerebro||[], conv=n.conventions||[];
    const instr=T.buildInstr(n), cmd=T.buildClaudeMd(n);
    if(so.length) nichos++;
    so.forEach(c => {
      marcadas++;
      assert(conv.indexOf(c)>=0, id+": convencao marcada so-CEREBRO sem par em conventions (a marca ficou orfa): "+c.slice(0,60));
      assert(instr.indexOf("- "+c)<0, id+": convencao marcada so-CEREBRO ainda nas Instrucoes: "+c.slice(0,60));
    });
    conv.forEach(c => assert(cmd.indexOf("- "+c)>=0, id+": o CEREBRO perdeu a convencao: "+c.slice(0,60)));
    if(conv.length) assert(conv.length > so.length, id+": todas as convencoes sairam das Instrucoes");
  });
  assert(marcadas >= 46, "esperado ao menos 46 convencoes so no CEREBRO (wo0134), achei "+marcadas);
  return "ok (" + marcadas + " convencoes so no CEREBRO em " + nichos + " nichos)";
});

check("C109 no canal pasta, as Instrucoes e os prompts A, D, E, F nao mandam baixar, colar arquivo nem anexar (wo0135, D-162)", () => {
  const S=T.STATE; const prev=Object.assign({}, S.workmode||{});
  // «para baixar (`AAMMDD-asu…`)» e o .yaml do ASU, aplicado pela interface do ASU: fora desta WO. «no Projeto» so com maiuscula: «no projeto», minusculo, e prosa comum.
  const RUIM=/para (eu )?baixar(?! \(`AAMMDD-asu)|baixar e substituir|para eu colar como|_MANIFEST|arquivos do Projeto|Anexe os arquivos/i, RUIM_P=/no Projeto/;
  const byId=id=>T.PROMPTS_BASE.find(x=>x.id===id);
  const fora=[]; let textos=0;
  Object.keys(T.NICHES).forEach(id => {
    const n=T.normNiche(T.NICHES[id]);
    [["",""],["yes",""],["","yes"],["yes","yes"]].forEach(([c,a]) => {
      S.workmode={codeMode:c, asuMode:a, groupMode:"no", mountMode:""};
      const tag=id+(c?"+Code":"")+(a?"+ASU":"");
      const I=T.buildInstr(n); textos++;
      const mi=I.match(RUIM)||I.match(RUIM_P); if(mi) fora.push(tag+" Instr: «"+mi[0]+"»");
      ["A","D","E","F"].forEach(pid => { const b=byId(pid).body({},n); textos++; const m=b.match(RUIM)||b.match(RUIM_P); if(m) fora.push(tag+" prompt "+pid+": «"+m[0]+"»"); });
    });
  });
  // o par: o canal mount continua com a reserva (o ramo, nao a delecao)
  const dev=T.normNiche(T.NICHES.dev);
  S.workmode={codeMode:"yes", mountMode:"yes"};
  const eM=byId("E").body({},dev), fM=byId("F").body({},dev), aM=byId("A").body({},dev), iM=T.buildInstr(dev);
  S.workmode=prev;
  assert(fora.length===0, "vocabulario do mount no canal pasta -> "+fora.slice(0,8).join(" | ")+(fora.length>8?" (+"+(fora.length-8)+")":""));
  assert(/para eu colar como primeira mensagem/.test(eM), "o canal mount perdeu o brief para colar (prompt E)");
  assert(/_MANIFEST/.test(fM), "o canal mount perdeu o _MANIFEST na retomada (prompt F)");
  assert(/arquivos do Projeto/.test(aM), "o canal mount perdeu a leitura do Projeto (prompt A)");
  assert(/Arquivos de contexto \(no Projeto\)/.test(iM), "o canal mount perdeu o titulo dos arquivos no Projeto");
  return "ok (" + textos + " textos do canal pasta sem vocabulario do mount)";
});

check("C110 no canal pasta, o prompt de atualizacao, o CLAUDE.md, o molde de WO e o prompt C nao falam a lingua do mount (wo0137, D-164)", () => {
  const S=T.STATE; const prev=Object.assign({}, S.workmode||{});
  // O molde e neutro de canal: «o mount, no canal de reserva» e o FlatDrop rotulado como reserva ficam. O papel do .flatdropignore no pacote tambem e rotulado reserva.
  const RUIM=/\bmount\b(?!, no canal de reserva)|\bSubi\b|\bupload\b|subir a um Projeto|Ele sobe sempre ao Projeto/;
  const byId=id=>T.PROMPTS_BASE.find(x=>x.id===id);
  const fora=[]; let textos=0;
  const olha=(tag, txt)=>{ textos++; const m=String(txt).match(RUIM); if(m) fora.push(tag+": «"+m[0]+"»"); };
  Object.keys(T.NICHES).forEach(id => {
    const n=T.normNiche(T.NICHES[id]);
    [["",""],["yes",""],["","yes"],["yes","yes"]].forEach(([c,a]) => {
      S.workmode={codeMode:c, asuMode:a, groupMode:"no", mountMode:""};
      const tag=id+(c?"+Code":"")+(a?"+ASU":"");
      olha(tag+" atualizacao", T.buildUpdatePrompt(n));
      olha(tag+" prompt C", byId("C").body({},n));
      if(c){ const k=T.buildCodeKitFiles(); olha(tag+" CLAUDE.md", k.claudeMd); olha(tag+" molde", k.woTemplate); }
    });
  });
  // o par: o canal mount continua com a reserva (o ramo, nao a delecao)
  const dev=T.normNiche(T.NICHES.dev);
  S.workmode={codeMode:"", asuMode:"", groupMode:"no", mountMode:""};
  const upP=T.buildUpdatePrompt(dev);
  S.workmode={codeMode:"yes", asuMode:"", groupMode:"no", mountMode:"yes"};
  const upM=T.buildUpdatePrompt(dev), kM=T.buildCodeKitFiles();
  S.workmode={codeMode:"", asuMode:"", groupMode:"no", mountMode:"yes"};
  const cM=byId("C").body({},dev);
  S.workmode=prev;
  assert(fora.length===0, "vocabulario do mount no canal pasta -> "+fora.slice(0,8).join(" | ")+(fora.length>8?" (+"+(fora.length-8)+")":""));
  assert(/pasta-pai/.test(upP) && /notas-arquivadas\//.test(upP), "no canal pasta, o prompt de atualizacao nao diz onde o pacote mora nem para onde ele vai depois do merge");
  assert(/liste o mount/.test(upM), "o canal mount perdeu o prompt de atualizacao da reserva");
  assert(/Eu leio só o que chega pelo mount/.test(kM.claudeMd), "o canal mount perdeu a linha do CLAUDE.md");
  assert(/subir a um Projeto/.test(cM), "o canal mount perdeu o prompt C da reserva");
  return "ok (" + textos + " textos do canal pasta sem vocabulario do mount)";
});

check("C111 o que o kit gera nao se contradiz: pares de regras que nao podem coexistir, e o pacote diz a propria versao e a propria pasta (wo0139, D-166)", () => {
  const S=T.STATE; const prev=Object.assign({}, S.workmode||{});
  // Cada par: duas regras que, no mesmo texto lido pelo assistente (Instrucoes + CEREBRO + manifesto + prompt de atualizacao),
  // mandam coisas opostas. Semeado com as quatro do GameDataHub (2026-10-19). Par novo entra aqui quando alguem achar.
  // O quarto campo diz se o par so se contradiz com o Code ligado (sem Code nao ha WO, e as duas regras nao se tocam).
  const PARES=[
    ["entrega por arquivo completo x modo Code registra", /a entrega é por ARQUIVO COMPLETO, nunca por blocos soltos/, /o assistente REGISTRA o que falta/, true],
    ["gatilho do fim da conversa x modo Code registra",   /\| Fim da conversa \| Entrega os arquivos completos/,      /o assistente REGISTRA o que falta/, true],
    ["carimbo indistinguivel x carimbo decidivel",        /não tem como distinguir os dois casos/,                   /DECIDIVEL/,                                       false],
    ["medicao em bloco colavel x nunca empurre bloco",    /É bloco colável, entregue como qualquer instrução/,       /Isso inclui pedido de medição/, true],
    ["commit sem excecao x commit e da WO",               /\*\*Commit:\*\* ao concluir mudança versionada, ENTREGUE/, /Havendo WO no turno, o bloco de commit/, true],
    // wo0142 (i-N73, FK-BC do Mapoteca): o lado velho de cada par sai na mesma WO.
    ["config se a proxima etapa x config sempre",         /se a PRÓXIMA etapa pedir config diferente/,               /\*\*Config recomendada\*\* saem SEMPRE/,       false],
    ["divisor depois do proximo x esqueleto que abre com ele", /vem antes de um divisor; o resto vem depois dele/,      /```\n---\n\*\*Próximo\*\*/,                   false],
    // wo0146 (i-N74, FK-BE e FK-BF do Mapoteca): a tabela de gatilhos contra o canal do documento e contra o ritual em dois tempos.
    ["gatilho entrega completo x modo Code registra",     /^\| [^|\n]+ \| Entrega [^\n]*complet/m,                     /o assistente REGISTRA o que falta/,             true],
    ["gatilho le tudo todo turno x ritual em dois tempos", /\*\*Todo turno\*\*, não só ao abrir a conversa/,         /- \*\*Ritual em dois tempos\.\*\*/,          false],
    // wo0183 (i-N75 item 1, D-185): a FIX fica enquanto a licao valer; o lado velho sai na mesma WO.
    ["arquivar entrada resolvida x FIX fica enquanto a licao valer", /entrada resolvida ou decisão substituída vai para o arquivo morto/, /FIX fica enquanto a lição valer/, false]
  ];
  const fora=[]; let textos=0;
  Object.keys(T.NICHES).forEach(id => {
    const n=T.normNiche(T.NICHES[id]);
    ["", "yes"].forEach(mnt => [["",""],["yes",""],["","yes"],["yes","yes"]].forEach(([c,a]) => {
      S.workmode={codeMode:c, asuMode:a, groupMode:"no", mountMode:mnt};
      const pk=T.buildUpdatePack(n);
      const txt=[T.buildInstr(n), T.buildClaudeMd(n), pk?pk.manifest:"", T.buildUpdatePrompt(n)].join("\n");
      textos++;
      PARES.forEach(([nome,a1,b1,soCode]) => { if(soCode && !c) return; if(a1.test(txt) && b1.test(txt)) fora.push(id+(c?"+Code":"")+(a?"+ASU":"")+(mnt?"+mount":"")+": "+nome); });
    }));
  });
  // i-N72: no canal pasta, o prompt cita a pasta que o zip cria, e abre pela versao
  const dev=T.normNiche(T.NICHES.dev);
  S.workmode={codeMode:"yes", asuMode:"", groupMode:"no", mountMode:""};
  const upP=T.buildUpdatePrompt(dev), pasta=T.updatePackFolder(dev);
  S.workmode={codeMode:"yes", asuMode:"", groupMode:"no", mountMode:"yes"};
  const upM=T.buildUpdatePrompt(dev);
  S.workmode=prev;
  const fonte=fs.readFileSync(path,"utf8");
  assert(fora.length===0, "o kit gera duas regras que se contradizem -> "+fora.slice(0,6).join(" | ")+(fora.length>6?" (+"+(fora.length-6)+")":""));
  assert(/^\d{6}-kcm-update-[a-z0-9-]+-v\d+\.\d+\.\d+$/.test(pasta) && pasta.endsWith(T.KIT_VERSION), "o nome da pasta do pacote nao tem a forma AAMMDD-kcm-update-<nicho>-vX.Y.Z com a versao do kit: "+pasta);
  assert(upP.indexOf("`"+pasta+"/`")>-1, "no canal pasta, o prompt de atualizacao nao cita a pasta que o zip cria ("+pasta+"/)");
  assert(/updatePackFolder\(niche\) \+ "\.zip"/.test(fonte) && /zip\.file\(dir \+ f\.flat/.test(fonte), "o download do pacote nao usa a pasta que o prompt cita — o nome do zip e o do prompt voltam a divergir");
  [upP, upM].forEach(u => assert(/\*\*Primeiro, a versao:\*\*/.test(u) && u.indexOf("v"+T.KIT_VERSION)>-1, "o prompt de atualizacao nao manda conferir a versao do pacote antes de comparar"));
  assert(upP.indexOf("**Primeiro, a versao:**") < upP.indexOf("**Antes de comparar qualquer coisa:**"), "a conferencia da versao vem DEPOIS da ordem de comparar");
  // wo0142 (FK-BC 4): os cinco bullets do refino das Instrucoes moram na secao «Refino», nao no fim do fecho.
  // wo0210 (D-204): a Sincronia foi para a secao «Refino das Instrucoes — como refinar» do GUIA; o Registre fica no CEREBRO
  { const C=T.buildClaudeMd(dev), G=T.buildGuiaKit(dev);
    [[C, "## Refino das Instruções do Projeto", "- **Registre:** toda mudança de instrução"], [G, "## Refino das Instruções — como refinar", "- **Sincronia com o CEREBRO.**"]].forEach(([X, sec, b]) => {
      const iR=X.indexOf(sec), iN=X.indexOf("\n## ", iR+5), i=X.indexOf(b);
      assert(iR>-1 && i>iR && (iN<0 || i<iN), "o bullet «"+b.slice(4,30)+"» saiu da secao «"+sec.slice(3)+"» — e a regra que so se le no lugar certo"); }); }
  return "ok (" + PARES.length + " pares em " + textos + " combinacoes; pasta do pacote " + pasta + ")";
});

check("C112 no canal pasta, o CEREBRO nao manda fazer pelo mount o que a pasta faz: cada troca acha o seu texto, nenhum texto velho sobra, e o mount sai igual (wo0140, D-167)", () => {
  const S=T.STATE; const prev=Object.assign({}, S.workmode||{});
  const P=T.CANAL_PASTA, usada=P.map(()=>0), fora=[]; let textos=0;
  Object.keys(T.NICHES).forEach(id => {
    const n=T.normNiche(T.NICHES[id]);
    [["",""],["yes",""],["","yes"],["yes","yes"]].forEach(([c,a]) => {
      const tag=id+(c?"+Code":"")+(a?"+ASU":"");
      S.workmode={codeMode:c, asuMode:a, groupMode:"no", mountMode:"yes"};
      const M=CG(n);
      S.workmode={codeMode:c, asuMode:a, groupMode:"no", mountMode:""};
      const C=CG(n); textos++;
      P.forEach(([velho,novo],i) => {
        if(M.indexOf(velho)>-1) usada[i]++;
        if(C.indexOf(velho)>-1) fora.push(tag+": «"+velho.slice(0,48)+"»");
      });
      // o mount nao passa pela tabela: aplicar a tabela ao CEREBRO do mount nao pode dar o do mount de volta
      if(T.canalPasta(M)===M) fora.push(tag+": a tabela nao achou nada no CEREBRO do mount");
    });
  });
  S.workmode=prev;
  const parada=P.map((p,i)=>usada[i]?null:(i+1)+": «"+p[0].slice(0,48)+"»").filter(Boolean);
  assert(parada.length===0, "troca que nao acha mais o seu texto no CEREBRO do mount (o texto velho mudou e a tabela ficou para tras) -> "+parada.slice(0,6).join(" | "));
  assert(fora.length===0, "texto do mount que sobrou no CEREBRO do canal pasta -> "+fora.slice(0,6).join(" | ")+(fora.length>6?" (+"+(fora.length-6)+")":""));
  return "ok (" + P.length + " trocas em " + textos + " CEREBROs do canal pasta; o mount sai sem elas)";
});

check("C113 o manifesto do pacote conta e nomeia o que o pacote traz (wo0149, D-172): os carimbos saem dos arquivos que os trazem, e as skills do Code sao as que viajam", () => {
  // A prosa dizia «Quatro arquivos... as duas skills» desde que a sondar entrou (v1.127.0): o
  // Cancioneiro mediu cinco portadores em tres pacotes seguidos (i-N76). E o marcador do
  // skills-do-nicho («alem de apply-wo e wrap») lia a sondar como skill do nicho. O check nao
  // copia a lista do gerador: as skills do Code saem por diferenca (com o Code menos sem ele).
  const S = T.STATE; S.workmode = S.workmode || {}; const prevC = S.workmode.codeMode;
  const STAMP = "Gerado pelo Kit de Contexto Universal v" + T.KIT_VERSION;
  const NUM = ["nenhum","um","dois","tres","quatro","cinco","seis","sete","oito","nove","dez"];
  const sk = (pack) => pack.files.map(f => (f.real.match(/^\.claude\/skills\/([^/]+)\/SKILL\.md$/) || [])[1]).filter(Boolean);
  const linhaDe = (man, ini) => (man.split("\n").find(l => l.indexOf(ini) === 0) || "");
  let resumo = "";
  try {
    Object.keys(T.NICHES).forEach(id => {
      const packs = {};
      ["yes", "no"].forEach(code => {
        S.workmode.codeMode = code;
        const pack = T.buildUpdatePack(T.normNiche(T.NICHES[id])); packs[code] = pack;
        const port = pack.files.filter(f => (f.content || "").indexOf(STAMP) !== -1);
        const linha = linhaDe(pack.manifest, "- **Carimbo de versao");
        assert(port.length >= 1, id + "/Code " + code + ": nenhum arquivo do pacote traz o carimbo");
        const w = NUM[port.length] || String(port.length);
        const abre = port.length === 1 ? "Um arquivo deste pacote termina em" : (w.charAt(0).toUpperCase() + w.slice(1)) + " arquivos deste pacote terminam em";
        assert(linha.indexOf(abre) !== -1, id + "/Code " + code + ": o pacote traz " + port.length + " carimbo(s) e o manifesto diz outra coisa — «" + linha.slice(40, 140) + "»");
        port.forEach(f => {
          const m = f.real.match(/^\.claude\/skills\/([^/]+)\/SKILL\.md$/);
          const nome = f.real === "meta/CEREBRO.md" ? "o CEREBRO" : f.real === "meta/workorders/_TEMPLATE.md" ? "o modelo de WO" : m ? "`" + m[1] + "`" : "`" + f.real + "`";
          assert(linha.indexOf(nome) !== -1, id + "/Code " + code + ": " + f.real + " traz o carimbo e o manifesto nao o nomeia");
        });
        if (id === "dev") resumo += (resumo ? "; " : "") + "dev Code " + (code === "yes" ? "sim" : "nao") + ": " + port.length + " carimbo(s)";
      });
      const codeSk = sk(packs.yes).filter(s => sk(packs.no).indexOf(s) === -1);
      assert(codeSk.length >= 1, id + ": o Code ligado nao acrescenta skill nenhuma ao pacote");
      const nota = linhaDe(packs.yes.manifest, "- **`skills-do-nicho` NAO e a pasta");
      const marc = linhaDe(packs.yes.manifest, "| skills-do-nicho |");
      codeSk.forEach(s => {
        assert(nota.indexOf("`" + s + "`") !== -1, id + ": a skill " + s + " viaja com o Code e a nota do skills-do-nicho nao a lista entre as do modo Code");
        assert(marc.indexOf("`" + s + "`") !== -1, id + ": a skill " + s + " viaja com o Code e o marcador do skills-do-nicho a conta como sinal de skill do nicho");
      });
      if (id === "dev") resumo += "; skills do Code: " + codeSk.join(", ");
    });
  } finally { S.workmode.codeMode = prevC; }
  return "ok (" + resumo + ")";
});

/* C114 (wo0160, D-175; i-N84 item 2, i-N88 item 1) — Todo arquivo que a tabela de gatilhos ou um prompt do
   nicho manda ler ou entregar existe nos arquivos do nicho. A linha de abertura citava CONTEXT.md em 16 dos 19
   nichos (o ritual logo acima ja usava o documento-ancora), e o business prometia um PLANO.md que nao criava:
   o assistente promete o arquivo, o projeto nao o tem. Ficam de fora os nomes da camada universal e do fecho
   (lista UNI); caminho com pasta casa pelo nome inteiro ou pelo nome base (mecanicas/INDICE.md = INDICE.md).
   Varre o CEREBRO nos tres modos (padrao, Code, mount) e os prompts base e do nicho. */
check("C114 todo arquivo que a tabela de gatilhos ou um prompt do nicho cita existe no nicho (wo0160): o ritual e a tabela leem o mesmo documento-ancora", () => {
  const UNI = new Set(["CEREBRO.md","INSTRUCOES-DO-PROJETO.md","CLAUDE.md","STATUS.md","IDEAS.md","DECISIONS.md","LOG-TEMPLATE.md","logs/AAAA-MM-DD.md","AAMMDD-HANDOFF-BRIEF.md","SKILL.md","HUB.md","README.md","GUIA-DO-KIT.md"]);
  const re = /(?<![\w\/.\[\]-])((?:[a-z0-9_\[\]-]+\/)*[A-Z][A-Z0-9_-]*\.md)\b/g;
  const S = T.STATE; S.workmode = S.workmode || {};
  const prevC = S.workmode.codeMode, prevM = S.workmode.mountMode;
  const fora = []; let citados = 0;
  try {
    [["no","no"],["yes","no"],["no","yes"]].forEach(([c, m]) => {
      S.workmode.codeMode = c; S.workmode.mountMode = m;
      Object.keys(T.NICHES).forEach(id => {
        const n = T.normNiche(T.NICHES[id]);
        const nomes = new Set();
        T.effectiveFiles(n).forEach(f => { nomes.add(f.name); nomes.add(f.name.split("/").pop()); });
        const cmd = T.buildClaudeMd(n);
        const ini = cmd.indexOf("## Tabela de gatilhos");
        assert(ini !== -1, id + ": CEREBRO sem a tabela de gatilhos");
        const fim = cmd.indexOf("\n\n>", ini);
        const fontes = [["gatilhos", cmd.slice(ini, fim === -1 ? undefined : fim)]];
        (T.PROMPTS_BASE || []).concat(n.promptsExtra || []).forEach(p => {
          let txt; try { txt = p.body({}, n); } catch (e) { txt = String(p.body); }
          fontes.push(["prompt " + p.id, txt]);
        });
        fontes.forEach(([onde, txt]) => {
          let mm; re.lastIndex = 0;
          while ((mm = re.exec(txt))) {
            const f = mm[1]; citados++;
            if (UNI.has(f) || nomes.has(f) || nomes.has(f.split("/").pop())) continue;
            fora.push(id + " (" + (c === "yes" ? "Code" : m === "yes" ? "mount" : "padrao") + ", " + onde + "): cita " + f + ", que o nicho nao tem");
          }
        });
      });
    });
  } finally { S.workmode.codeMode = prevC; S.workmode.mountMode = prevM; }
  assert(!fora.length, fora.slice(0, 6).join(" | ") + (fora.length > 6 ? " | (+" + (fora.length - 6) + ")" : ""));
  return "ok (" + citados + " citacoes em 19 nichos x 3 modos, todas no nicho ou na camada universal)";
});

/* C115 (wo0162, D-176; i-N88 item 2, i-N84 item 1) — Nada que o gerador nao sabe sai como placeholder de
   preencher: com o nome do projeto vazio, as Instrucoes diziam «# Projeto: [NOME]» e o CLAUDE.md
   «# <NOME DO PROJETO>»; com idioma «Outro», «Respostas em o idioma escolhido»; e todo nicho, ate o de
   documentos, recebia «Build: <seu comando de build, ex.: npm run build>». Dois projetos reais mediram
   (Album-Referencias, Negocios e Licitacoes). Confere os dois lados: sem nome, nada vaza; com nome, ele aparece. */
check("C115 nada que o gerador nao sabe vaza como placeholder (wo0162): nome vazio, idioma Outro, build em nicho sem codigo", () => {
  const S = T.STATE; S.topbar = S.topbar || {}; S.workmode = S.workmode || {};
  const prevTb = JSON.stringify(S.topbar), prevN = S.niche, prevC = S.workmode.codeMode;
  const VAZA = /\[NOME\]|<NOME DO PROJETO>|em o idioma escolhido/;
  let docs = 0;
  try {
    S.workmode.codeMode = "yes";
    Object.keys(T.NICHES).forEach(id => {
      S.niche = id;
      const n = T.normNiche(T.NICHES[id]);
      ["project","projeto","peca","tema"].forEach(k => { delete S.topbar[k]; });
      S.topbar.langSel = "other";
      const instr = T.buildInstr(n), cmd = T.buildClaudeMd(n), cl = T.buildCodeKitFiles().claudeMd;
      [["Instrucoes", instr], ["CEREBRO", cmd], ["CLAUDE.md", cl]].forEach(([onde, txt]) => {
        const m = txt.match(VAZA);
        assert(!m, id + " (" + onde + ", sem nome e idioma Outro): vaza «" + (m && m[0]) + "»");
      });
      assert(/^# Projeto — /.test(instr), id + ": sem nome, o titulo das Instrucoes deveria dizer o dominio");
      const codigo = ["dev","game","custom"].includes(id);
      assert(codigo === /npm run build/.test(cl), id + ": " + (codigo ? "nicho de codigo perdeu o build de exemplo" : "nicho sem codigo recebeu o build de exemplo no CLAUDE.md"));
      if (!codigo) { assert(/A validação é o `git diff`/.test(cl), id + ": nicho sem codigo sem a validacao pelo git diff"); docs++; }
      S.topbar.project = "Projeto X"; S.topbar.langSel = "pt";
      assert(/^# Projeto: Projeto X/.test(T.buildInstr(n)), id + ": com nome, as Instrucoes nao o trazem no titulo");
      assert(/^# Projeto X — guia para o Claude Code/.test(T.buildCodeKitFiles().claudeMd), id + ": com nome, o CLAUDE.md nao o traz no titulo");
    });
  } finally { S.topbar = JSON.parse(prevTb); S.niche = prevN; S.workmode.codeMode = prevC; }
  return "ok (19 nichos sem nome e com nome; " + docs + " sem codigo validam pelo git diff)";
});

/* C116 (wo0163, D-177; analise 261112, N2 N4 N5 N6 N9) — O que os projetos parados de narrative e game
   ensinaram, e as duas familias que a medicao achou maiores que o relato. (1) Um lugar so numera DEC: nenhum
   molde que nao seja o DECISIONS abre entrada «### DEC-[N]» (eram quatro: MECANICAS, ENREDO, ARRANJO, CAMPANHA).
   (2) O IDEAS de todo nicho termina na marca de fim — o acrescimo no fim do arquivo caia na secao de feedback.
   (3) O narrative tem o gatilho da sessao de concepcao e o VOZ guarda amostra NAO aprovada; o game tem as
   invariantes de feel no MECANICAS e o gatilho que as faz crescer. */
check("C116 narrative e game pelo que os projetos parados ensinaram (wo0163): DEC num lugar so, fim do IDEAS, concepcao, VOZ provisorio, invariantes de feel", () => {
  let n19 = 0;
  Object.keys(T.NICHES).forEach(id => {
    const n = T.normNiche(T.NICHES[id]); const fs_ = T.effectiveFiles(n);
    fs_.forEach(f => {
      if (f.name === "DECISIONS.md") return;
      assert(!/^#{2,3} DEC-\[N\]/m.test(f.content || ""), id + "/" + f.name + ": abre entrada DEC-[N] fora do DECISIONS — dois lugares numerando decisao");
    });
    const ideas = fs_.find(f => f.name === "IDEAS.md");
    assert(ideas, id + ": sem IDEAS.md");
    assert(/> \*\*Fim do IDEAS\.\*\* Acréscimo entra sob o título da seção certa/.test(ideas.content.trim().split("\n").pop()), id + ": o IDEAS nao termina na marca de fim — o acrescimo no fim cai na secao de feedback");
    assert(/Acréscimo entra sob o título da seção certa, nunca no fim do arquivo/.test(T.buildClaudeMd(n)), id + ": a regra de higiene do acrescimo nao chegou ao CEREBRO");
    n19++;
  });
  const nar = T.normNiche(T.NICHES.narrative), gam = T.normNiche(T.NICHES.game);
  const cn = T.buildClaudeMd(nar), cg = T.buildClaudeMd(gam);
  assert(/\| Sessão de concepção concluída/.test(cn), "narrative: sem o gatilho da sessao de concepcao na tabela");
  const voz = T.effectiveFiles(nar).find(f => f.name === "VOZ.md").content;
  assert(/## Amostras propostas \(NÃO aprovadas\)/.test(voz) && voz.indexOf("## Amostras propostas") > voz.indexOf("## Exemplos de prosa APROVADA"), "narrative: o VOZ nao guarda a amostra provisoria depois da aprovada");
  const mec = T.effectiveFiles(gam).find(f => f.name === "MECANICAS.md").content;
  assert(/## Invariantes de feel \(testáveis\)/.test(mec) && /SÓ CRESCE/.test(mec), "game: o MECANICAS sem as invariantes de feel");
  assert(/\| \*Feel\* de mecânica aprovado/.test(cg) && /Invariantes de feel/.test(cg), "game: sem o gatilho das invariantes de feel na tabela");
  return "ok (" + n19 + " nichos: DEC so no DECISIONS, IDEAS com marca de fim; concepcao e VOZ no narrative; invariantes no game)";
});

/* C117 (wo0164, D-177; analise 261112, N1 e N3) — A WO B da analise: (1) a incubadora — o projeto que ainda
   escolhe a obra (narrative) ou o jogo (game) tem um arquivo opcional para isso (PREMISSAS.md, PROTOTIPOS.md),
   desligado no fecho, e um gatilho que manda deixar os arquivos da obra no molde ate a escolha (tres vozes:
   Otome Mob, Botsu Route, aevum); (2) o escopo vence a entrega — o principio do pedido composto diz, no
   CEREBRO dos 19 nichos, que a restricao de escopo vence a entrega que a contradiz e que o conflito e dito. */
check("C117 a incubadora e o escopo que vence a entrega (wo0164): PREMISSAS no narrative, PROTOTIPOS no game, a restricao vence no CEREBRO dos 19", () => {
  [["narrative","PREMISSAS.md",["BIBLIA.md","PERSONAGENS.md","ENREDO.md","VOZ.md"]],["game","PROTOTIPOS.md",["JOGO.md","MECANICAS.md"]]].forEach(([id, arq, obra]) => {
    const n = T.normNiche(T.NICHES[id]);
    const f = T.effectiveFiles(n).find(x => x.name === arq);
    assert(f && f.cat === "opcional", id + ": sem o " + arq + " opcional da incubadora");
    assert(/de propósito/.test(f.content) && /não os preencha por inferência/.test(f.content), id + "/" + arq + ": o molde nao diz que os arquivos da obra ficam no molde ate a escolha");
    const o = (n.outputs || []).find(x => (x.label || "").indexOf(arq + " — ") === 0);
    assert(o && o.defaultOn === false, id + ": o " + arq + " deveria estar no fecho e desligado por padrao");
    const cmd = T.buildClaudeMd(n);
    const linha = cmd.split("\n").find(l => /^\| Projeto em incubação/.test(l));
    assert(linha, id + ": sem o gatilho da incubacao na tabela");
    assert(linha.indexOf(arq) !== -1 && obra.every(a => linha.indexOf(a) !== -1) && /não os preencha por inferência/.test(linha), id + ": o gatilho da incubacao nao nomeia o arquivo dela e os da obra que ficam no molde");
  });
  let n19 = 0;
  Object.keys(T.NICHES).forEach(id => {
    const cmd = T.buildClaudeMd(T.normNiche(T.NICHES[id]));
    assert(/\*\*Quando uma parte restringe o escopo\*\*/.test(cmd) && /\*\*a restrição vence\*\*/.test(cmd) && /diz o conflito numa linha/.test(cmd), id + ": o CEREBRO nao diz que a restricao de escopo vence a entrega que a contradiz");
    n19++;
  });
  return "ok (incubadora no narrative e no game; a restricao vence em " + n19 + " CEREBROs)";
});

/* C118 (wo0166, D-178; i-N91 itens 1 a 3) — Tres defeitos pequenos que o CDC e o ClearDrop mediram:
   (1) sem o ASU, o IDEAS nao traz «Feedback para o ASU» (cinco projetos a apagavam a mao) e a marca de fim fica;
   com o ASU, a secao volta. (2) O README do pacote diz log por DIA, como o resto do kit (dizia «por sessao»).
   (3) A skill apply-wo gerada manda a parada tambem gravar o relatorio em arquivo, antes do menu. */
check("C118 os tres defeitos do toolchain (wo0166): IDEAS sem a secao do ASU com o ASU desligado, README com log por dia, a parada grava o relatorio", () => {
  const S = T.STATE; S.workmode = S.workmode || {}; const pA = S.workmode.asuMode, pC = S.workmode.codeMode;
  let n19 = 0;
  try {
    Object.keys(T.NICHES).forEach(id => {
      const n = T.normNiche(T.NICHES[id]);
      S.workmode.asuMode = "no";
      const sem = (T.effectiveFiles(n).find(f => f.name === "IDEAS.md") || {}).content || "";
      assert(!/Feedback para o ASU/.test(sem), id + ": com o ASU desligado, o IDEAS ainda traz «Feedback para o ASU»");
      assert(/Feedback para o Kit/.test(sem) && /> \*\*Fim do IDEAS\.\*\*/.test(sem.trim().split("\n").pop()), id + ": tirar a secao do ASU levou junto a de feedback ao kit ou a marca de fim");
      assert(!/\n\n\n/.test(sem), id + ": tirar a secao do ASU deixou linha em branco dobrada no IDEAS");
      S.workmode.asuMode = "yes";
      const com = (T.effectiveFiles(n).find(f => f.name === "IDEAS.md") || {}).content || "";
      assert(/Feedback para o ASU/.test(com), id + ": com o ASU ligado, o IDEAS perdeu «Feedback para o ASU»");
      n19++;
    });
    const src = fs.readFileSync(path, "utf8");
    assert(!/um arquivo por sessao/.test(src) && /`logs\/` — um arquivo por DIA/.test(src), "o README do pacote ainda diz log por sessao");
    S.workmode.codeMode = "yes";
    const aw = T.buildCodeKitFiles().applyWo;
    assert(/\*\*A parada tambem grava o relatorio em arquivo\.\*\*/.test(aw) && /ANTES de perguntar ou de mostrar o menu/.test(aw), "a skill apply-wo gerada nao manda a parada gravar o relatorio em arquivo");
    // wo0187 (D-189, carta 04 do Negocios e Licitacoes): a RECUSA (a WO sem «Ancoras lidas em») tambem grava, e o
    // relatorio abre dizendo o que entrou — a recusa so na tela fez o dono presumir a aplicacao.
    assert(/PARA ou RECUSA — a WO sem «Ancoras lidas em»/.test(aw) && /RECUSE — não aplique, grave o relatório de recusa/.test(aw), "a recusa da apply-wo gerada nao grava o relatorio em arquivo");
    assert(/`NADA FOI APLICADO — motivo: <\.\.\.>`/.test(aw) && /`APLICADO ATE /.test(aw), "o relatorio de parada nao abre dizendo o que entrou");
  } finally { S.workmode.asuMode = pA; S.workmode.codeMode = pC; }
  return "ok (" + n19 + " IDEAS sem a secao do ASU quando ele esta desligado; README por dia; a parada grava o relatorio)";
});

/* C119 (wo0167, D-179; i-N25, analise 261114) — Musica gerada por IA: com «Producao: Gerada por IA (Suno)» o nicho
   music recebe, copiado byte a byte do Cancioneiro e com carimbo (commit, data, sha1), a Parte 1 do bloco nas
   Instrucoes, a Parte 2 no CEREBRO, as skills macetes-suno e revisar-faixa e o prompt-modelo do JSON; e, do lado
   do KCM, o FAIXAS e o LOG-TEMPLATE com o Suno, o gatilho do relato do dono e o prompt da faixa. Com «Tocada»,
   nada muda. O sha1 de cada carimbo tem de ser o do texto copiado: e a conferencia de que a copia e a declarada. */
check("C119 musica gerada por IA (wo0167): a variante Suno do music, copiada do Cancioneiro com carimbo, e Tocada sem nada dela", () => {
  const crypto = require("crypto"); const sha = t => crypto.createHash("sha1").update(t, "utf8").digest("hex");
  const S = T.STATE; S.topbar = S.topbar || {}; S.workmode = S.workmode || {};
  const prevTb = JSON.stringify(S.topbar), pN = S.niche, pC = S.workmode.codeMode, pA = S.workmode.asuMode;
  const base = T.normNiche(T.NICHES.music); const v = (base.variantes || [])[0];
  assert(v && v.campo === "producao" && v.valor === "Gerada por IA (Suno)", "music sem a variante de Producao do Suno");
  assert((base.topbar || []).some(f => f.id === "producao"), "music sem o campo Producao no construtor");
  const medidas = [];
  try {
    S.niche = "music";
    S.topbar.producao = "Tocada";
    let n = T.nicheEfetivo(base);
    assert(n === base, "com Producao Tocada a variante nao deveria mudar o nicho");
    assert(!/## Suno \(faixa gerada por IA\)/.test(T.buildInstr(n)) && !/Produção com IA de música/.test(T.buildClaudeMd(n)) && !n.skillsPack, "Tocada: o gerado traz algo do Suno");
    S.topbar.producao = v.valor;
    n = T.nicheEfetivo(base);
    [["no","no"],["yes","no"],["yes","yes"]].forEach(([c, a]) => {
      S.workmode.codeMode = c; S.workmode.asuMode = a;
      const ins = T.buildInstr(n), len = [...ins].length;
      assert(ins.indexOf(v.instr) !== -1, "Suno (Code " + c + ", ASU " + a + "): as Instrucoes sem a Parte 1 do bloco, inteira");
      const teto = (c === "no" && a === "no") ? T.INSTR_TETO : 7600;
      assert(len <= teto, "Suno (Code " + c + ", ASU " + a + "): Instrucoes com " + len + " caracteres, acima de " + teto);
      medidas.push(len);
    });
    S.workmode.codeMode = "no"; S.workmode.asuMode = "no";
    const cmd = T.buildClaudeMd(n);
    assert(cmd.indexOf(v.cerebro) !== -1, "Suno: o CEREBRO sem a Parte 2 do bloco com o carimbo");
    const p2 = v.cerebro.split("\n\n> Copiado byte a byte")[0];
    assert(v.cerebro.indexOf("sha1 `" + sha(p2) + "`") !== -1 && v.cerebro.indexOf("commit `" + v.origem.commit + "`") !== -1, "o carimbo da Parte 2 nao bate com o texto copiado");
    assert((n.skillsPack.skills || []).map(x => x.name).join(",") === "macetes-suno,revisar-faixa,escrever-letra-suno,conceber-album", "Suno: as skills do pacote nao sao as quatro do Cancioneiro (wo0174: o commit 94235bd deles)");
    n.skillsPack.skills.forEach(sk => {
      const md = T.buildSkillMd(sk);
      assert(md.indexOf(sk.raw.replace(/\s*$/, "")) === 0, sk.name + ": a skill nao sai byte a byte");
      assert(sk.carimbo.indexOf("sha1 `" + sha(sk.raw) + "`") !== -1 && md.indexOf(sk.carimbo) !== -1, sk.name + ": o carimbo nao bate com o texto copiado, ou nao sai na skill");
    });
    assert(/\| `macetes-suno` \|/.test(cmd) && /## Skills do Suno \(Agent Skills\) — pacote separado/.test(cmd), "Suno: o CEREBRO nao apresenta as skills do Suno");
    const fs_ = T.effectiveFiles(n);
    const pm = fs_.find(f => f.name === "PROMPT-PARA-CHATS.md");
    assert(pm && /^# Prompt-modelo — gerar canções no esquema do Cancioneiro/.test(pm.content) && /Copiado byte a byte do Cancioneiro/.test(pm.content), "Suno: sem o prompt-modelo do Cancioneiro, ou sem o carimbo");
    const faixas = fs_.find(f => f.name === "FAIXAS.md").content, log = fs_.find(f => f.name === "LOG-TEMPLATE.md").content;
    assert(/## No Suno \(Produção: Gerada por IA\)/.test(faixas) && /## Gerações no Suno/.test(log) && /## Medições pendentes/.test(log), "Suno: o FAIXAS ou o LOG-TEMPLATE sem a parte do Suno");
    assert(/\| O dono gerou no Suno e relatou o que ouviu \|/.test(cmd), "Suno: sem o gatilho do relato do dono");
    const ps = (n.promptsExtra || []).find(p => p.id === "S"); assert(ps, "Suno: sem o prompt da faixa");
    const nomes = new Set(fs_.map(f => f.name)), UNI = new Set(["CEREBRO.md","STATUS.md","IDEAS.md","DECISIONS.md","LOG-TEMPLATE.md"]);
    const txt = ps.body({}, n) + " " + v.gatilhos.map(g => g.join(" ")).join(" ");
    (txt.match(/[A-Z][A-Z0-9_-]*\.md/g) || []).forEach(f => assert(nomes.has(f) || UNI.has(f), "o prompt ou o gatilho do Suno cita " + f + ", que o nicho nao tem"));
    assert(!/fórmula/i.test(ps.body({}, n).replace(/Não invente fórmula[^\n]*/, "")), "o prompt da faixa pede formula — e acervo do dono (DEC-038 do Cancioneiro)");
  } finally { S.topbar = JSON.parse(prevTb); S.niche = pN; S.workmode.codeMode = pC; S.workmode.asuMode = pA; }
  return "ok (Suno: Instrucoes " + medidas.join(" / ") + " no padrao / Code / Code+ASU; carimbos com sha1 do texto copiado; Tocada sem nada)";
});

check("C27 leva sand-land (wo0070): modelo de WO, Tecnicas especificas, Estado ilegivel pelo canal, data nao envelhece", () => {
  const k=T.buildCodeKitFiles();
  const wo=k.woTemplate||"";
  assert(/Este arquivo e o MODELO/.test(wo), "modelo de WO ausente do kit do Code");
  assert(/Idempotencia:/.test(wo), "modelo de WO sem a clausula de idempotencia");
  assert(/Canal dos meta neste ciclo/.test(wo), "modelo de WO sem o banner de canal dos meta");
  assert(/Fora de escopo/.test(wo), "modelo de WO sem a secao fora de escopo");
  assert(/Armadilhas desta WO/.test(wo), "modelo de WO sem a secao de armadilhas");
  assert(/Relatorio de aplicacao/.test(wo), "modelo de WO sem o relatorio de aplicacao");
  assert(!/npm run|svelte/i.test(wo), "modelo de WO amarrado a um stack especifico");
  const fd=T.structuredFlatdropignore(true);
  assert(/!meta\/workorders\/_TEMPLATE\.md/.test(fd), "flatdropignore nao reinclui o modelo de WO");
  const idx=fd.split("\n");
  assert(idx.indexOf("meta/workorders/*") < idx.indexOf("!meta/workorders/_TEMPLATE.md"), "a reinclusao vem antes da exclusao (ordem invertida)");
  Object.keys(T.NICHES).forEach(id => {
    const cmd=T.buildClaudeMd(T.normNiche(T.NICHES[id]));
    assert(/## Técnicas específicas deste projeto/.test(cmd), id+": CEREBRO sem a secao Tecnicas especificas");
    assert(/template-update nunca sobrescreve esta seção/.test(cmd), id+": a secao Tecnicas especificas nao esta protegida do template-update");
    assert(/não é legível por este canal/.test(cmd), id+": Estado nao distingue nao-verificado de nao-legivel pelo canal");
    assert(/carimbo de emissão/.test(cmd), id+": falta a contrapartida (data de artefato nao envelhece)");
    assert(/Não suba o `PROMPT_IA.md`/.test(cmd) || !/Saída de código via ASU/.test(cmd), id+": a secao ASU nao avisa para nao subir o PROMPT_IA");
  });
  return "ok (" + wo.length + " chars no modelo)";
});

check("C26 curadoria das linhas de modo (wo0069): versao curta nas Instrucoes, definicao completa no CEREBRO", () => {
  const n=T.normNiche(T.NICHES.narrative);
  T.STATE.workmode = T.STATE.workmode || {};
  const pc=T.STATE.workmode.codeMode, pa=T.STATE.workmode.asuMode;
  T.STATE.workmode.codeMode="yes"; T.STATE.workmode.asuMode="yes";
  const instr=T.buildInstr(n), cmd=T.buildClaudeMd(n);
  const base=T.buildInstr(T.normNiche(T.NICHES.narrative));
  T.STATE.workmode.codeMode=pc; T.STATE.workmode.asuMode=pa;
  const padrao=T.buildInstr(T.normNiche(T.NICHES.narrative)).length;
  // as duas pontas: curto na Instrucao, completo no CEREBRO
  assert(/ASU: \*\*editar\*\* o que já existe/.test(instr), "linha ASU nao esta na versao curada");
  assert(!/docs rolantes\*\* \(STATUS\/CHANGELOG/.test(instr), "a enumeracao dos docs rolantes voltou para as Instrucoes");
  assert(/Escopo do ASU \(por tipo de arquivo\)/.test(cmd), "CEREBRO perdeu o escopo do ASU por tipo de arquivo");
  assert(/Docs rolantes/.test(cmd), "CEREBRO perdeu a regra dos docs rolantes");
  assert(/Verificação obrigatória/.test(cmd), "CEREBRO perdeu a verificacao pos-aplicacao do ASU");
  assert(/O seu trabalho termina no `\.yaml` \*\*válido\*\*/.test(cmd), "CEREBRO nao delimita onde o trabalho do assistente termina (o usuario aplica pela interface)");
  assert(/não é assunto seu/.test(cmd), "CEREBRO nao proibe inventar instrucao de execucao/pasta de destino do yaml");
  assert(/\*\*Entregáveis de repo \(sem eu pedir\):\*\*/.test(instr), "gitignore+README nao foram fundidos numa linha so");
  assert(!/\*\*README:\*\* entregue\/atualize/.test(instr), "a linha antiga do README continua nas Instrucoes");
  assert(/Artefatos de repo \(\.gitignore, README\)/.test(cmd), "CEREBRO perdeu o detalhe dos artefatos de repo");
  // o incremento dos modos, medido (a trava por configuracao e a proxima frente)
  const inc = instr.length - padrao;
  const orc=T.MODO_ORCAMENTO.code + T.MODO_ORCAMENTO.asu;
  assert(inc <= orc, "os modos voltaram a inchar: incremento de " + inc + " chars (orcamento: " + orc + ")");
  return "ok (incremento dos modos: " + inc + ")";
});

check("C25 protocolo de update e gatilho da releitura (wo0068): estado do repo, template nao substitui vivo, commands legado, SPEC e SDD", () => {
  const dev=T.normNiche(T.NICHES.dev);
  const prompt=T.buildUpdatePrompt(dev);
  assert(/e me diga em que versao\/commit este projeto esta/.test(prompt),"_UPDATE-PROMPT nao pede o estado do repo antes de comparar");
  assert(/Template generico NUNCA substitui arquivo vivo refinado/.test(prompt),"_UPDATE-PROMPT nao afirma que template nao substitui vivo");
  assert(/commands\/`? foi substituido por/.test(prompt),"_UPDATE-PROMPT nao marca .claude/commands/ como legado");
  const specFile=(dev.contextFiles||[]).find(f=>/^SPEC\.md$/i.test(f.name||""));
  assert(specFile,"dev perdeu o SPEC.md");
  assert(/Spec-Driven Development/.test(specFile.role||""),"o manifesto do SPEC.md nao diz a origem (SDD)");
  assert(/Não é o modelo das WOs/.test(specFile.role||""),"o manifesto do SPEC.md nao avisa que nao e o modelo das WOs");
  assert(/Sob demanda/i.test(specFile.role||""),"o manifesto do SPEC.md nao diz que e sob demanda");
  Object.keys(T.NICHES).forEach(id => {
    const n=T.normNiche(T.NICHES[id]);
    const instr=T.buildInstr(n), cmd=CG(n);
    assert(/Mensagem cheia de pedidos é onde essa releitura mais falha/.test(instr), id+": Instrucoes sem o gatilho da causa 1 (trabalho pedido expulsa ritual)");
    assert(/nunca de memória/.test(instr), id+": Instrucoes perderam a regra de nao responder de memoria");
    assert(/previsão vestida de observação/.test(cmd), id+": CEREBRO sem os modos de falha da releitura");
    assert(/template genérico não é candidato a substituir arquivo vivo refinado/i.test(cmd), id+": CEREBRO nao afirma a regra do template x vivo no protocolo de update");
  });
  return "ok";
});

check("C24 convivencia gerado x manual (wo0067): bloco marcado no .flatdropignore, Estado verificado no turno, gatilho de analise por formato", () => {
  // 1) .flatdropignore gerado: comentario so FORA, regra so DENTRO, bloco por ULTIMO
  [true,false].forEach(codeOn => {
    const txt=T.structuredFlatdropignore(codeOn);
    const lines=txt.split("\n");
    const i=lines.indexOf("# >>> flatdrop-editor");
    const j=lines.indexOf("# <<<");
    assert(i>=0 && j>i, "codeOn="+codeOn+": bloco gerenciado ausente ou invertido");
    assert(j===lines.length-1, "codeOn="+codeOn+": ha conteudo depois do fim do bloco (vence o bloco em silencio)");
    const fora=lines.slice(0,i);
    fora.forEach(l => { if(l.trim()) assert(l.trim().startsWith("#"), "codeOn="+codeOn+": regra fora do bloco -> "+l); });
    const dentro=lines.slice(i+1,j).filter(l=>l.trim());
    assert(dentro.length>0, "codeOn="+codeOn+": bloco vazio");
    dentro.forEach(l => assert(!l.trim().startsWith("#"), "codeOn="+codeOn+": comentario dentro do bloco (o editor apaga) -> "+l));
    assert(dentro.includes("logs/*"), "codeOn="+codeOn+": logs continua na forma antiga (pasta/ em vez de pasta/*)");
    assert(!/^logs\/$/m.test(txt), "codeOn="+codeOn+": ainda emite logs/ puro");
    if(codeOn) assert(dentro.includes("meta/workorders/*"), "codeOn: falta meta/workorders/* dentro do bloco");
  });
  assert(/PODAR o diretorio/.test(T.structuredFlatdropignore(true)), "o arquivo nao explica o motivo real (poda), so o sintoma");
  // 2) CEREBRO: verificacao no ponto de uso + gatilho de analise + regra do artefato gerado
  Object.keys(T.NICHES).forEach(id => {
    const cmd=T.buildClaudeMd(T.normNiche(T.NICHES[id]));
    assert(/vem de leitura feita NESTE turno/.test(cmd), id+": campo Estado sem a exigencia de leitura no turno");
    assert(/não verificado nesta rodada/.test(cmd), id+": Estado nao admite 'nao verificado' como resposta");
    assert(/vai ler ou editar\*\* pede análise/.test(cmd), id+": falta o gatilho concreto de analise por mudanca de formato");
    assert(/precedência definida por posição/.test(cmd), id+": falta a regra do artefato gerado que convive com edicao humana");
  });
  return "ok";
});

check("C23 a copia nao e a fonte da verdade (wo0066): regra de higiene nos 18 CEREBROs, sem custo nas Instrucoes", () => {
  let base=null;
  Object.keys(T.NICHES).forEach(id => {
    const n=T.normNiche(T.NICHES[id]);
    const cmd=T.buildClaudeMd(n);
    assert(/A sua cópia não é a fonte da verdade/.test(cmd), id+": CEREBRO sem a regra de releitura antes de afirmar pendencia");
    assert(/releia o arquivo vivo/.test(cmd), id+": CEREBRO nao manda reler o arquivo vivo");
    assert(!/A sua cópia não é a fonte da verdade/.test(T.buildInstr(n)), id+": a regra vazou para as Instrucoes (deve viver so no CEREBRO)");
  });
  return "ok";
});

check("C22 disciplina de entrega no modo Code (wo0065): WO com comando junto, bloco git inteiro, relatorio na raia de execucao", () => {
  const n=T.normNiche(T.NICHES.dev);
  T.STATE.workmode = T.STATE.workmode || {};
  const prevC=T.STATE.workmode.codeMode;
  T.STATE.workmode.codeMode="yes";
  const instrCode=T.buildInstr(n);
  const kit=T.buildCodeKitFiles();
  const cmd=T.buildClaudeMd(n);
  T.STATE.workmode.codeMode=prevC;
  assert(/\/apply-wo <arquivo>/.test(instrCode),"Instr do modo Code nao manda entregar a linha /apply-wo junto da WO");
  assert(/Bloco git parcial/.test(instrCode),"Instr nao proibe o bloco git parcial (so add)");
  assert(/relatório de trabalho/.test(cmd),"CEREBRO nao separa a raia: bloco de fecho e do planejamento, relatorio e da execucao");
  assert(/RELATE o trabalho/.test(kit.claudeMd),"CLAUDE.md do kit nao manda a raia de execucao relatar");
  assert(/RELATE/.test(kit.applyWo),"skill apply-wo nao pede o relato ao terminar");
  // residuos do rename spec->WO (wo0053) que sobraram no kit do Code
  const kitTxt=[kit.claudeMd,kit.applyWo,kit.wrap,kit.settings].join("\n");
  assert(!/uma spec/i.test(kitTxt),"kit do Code ainda fala em 'uma spec' (vocabulario pre-wo0053)");
  assert(!/arquivo de spec/i.test(kitTxt),"kit do Code ainda fala em 'arquivo de spec'");
  assert(!/Spec: \$ARGUMENTS/.test(kitTxt),"skill apply-wo ainda rotula o argumento como Spec");
  return "ok";
});

check("C21 analise antes do compromisso (wo0063): secao no CEREBRO dos 18, gatilho nas Instrucoes, funil, pasta preguicosa", () => {
  const raw=fs.readFileSync(path,"utf8");
  Object.keys(T.NICHES).forEach(id => {
    const n=T.normNiche(T.NICHES[id]);
    const cmd=T.buildClaudeMd(n);
    const instr=T.buildInstr(n);
    assert(/## Análise antes do compromisso/.test(cmd), id+": CEREBRO sem a secao de analise");
    assert(/nasce no primeiro uso/.test(cmd), id+": CEREBRO nao ensina a pasta preguicosa");
    assert(/Ponto de decisão/.test(T.buildGuiaKit(n)), id+": o GUIA (o «como» da analise, desde a wo0210) sem o ponto de decisao (analise nao decide sozinha)");
    assert(/renomeie nada por conta própria/.test(T.buildGuiaKit(n)), id+": o GUIA (desde a wo0210) sem a clausula de adocao (outro nome ja em uso)");
    assert(/analises\/AAMMDD-ANALISE-/.test(instr), id+": Instrucoes sem o gatilho da analise");
    const temSpec=(n.contextFiles||[]).some(f=>/^SPEC\.md$/i.test(f.name||""));
    assert(temSpec === /specs\/AAMMDD-/.test(cmd), id+": funil de spec incoerente com a existencia do modelo SPEC.md");
  });
  // modo Code: o funil aponta para a WO
  T.STATE.workmode = T.STATE.workmode || {}; const prev=T.STATE.workmode.codeMode;
  T.STATE.workmode.codeMode = "yes";
  const cmdCode=T.buildClaudeMd(T.normNiche(T.NICHES.dev));
  assert(/\*\*Funil:\*\*[^\n]*análise → \*\*WO\*\*/.test(cmdCode), "modo Code: funil nao aponta para a WO");
  assert(/exploração\/sonda[^\n]*análise → \*\*WO\*\*/.test(cmdCode), "modo Code: o funil perdeu o degrau que MEDE antes de raciocinar (wo0088)");
  T.STATE.workmode.codeMode = prev;
  // .flatdropignore gerado: conteudo da pasta (/*), nunca a pasta inteira — senao o "!" nao reinclui
  assert(/meta\/workorders\/\*/.test(raw), "flatdropignore gerado nao usa meta/workorders/* (o ! nao reincluiria)");
  assert(!/L\.push\("meta\/workorders\/", ""\)/.test(raw), "flatdropignore gerado ainda exclui a pasta inteira");
  assert(/!meta\/analises\/_TEMPLATE\.md/.test(raw), "flatdropignore gerado nao ensina a reinclusao do modelo");
  assert(/uma analise por decisao nao-trivial/.test(raw), "README estruturado nao menciona meta/analises/");
  assert(!/analises\/\.gitkeep/.test(raw), "o zip esta criando a pasta analises vazia (deveria nascer no primeiro uso)");
  return "ok";
});

check("C20 nome padrao do handoff nos prompts de transferencia e retomada (wo0061)", () => {
  const raw=fs.readFileSync(path,"utf8");
  const n=(raw.match(/AAMMDD-HANDOFF-BRIEF\.md/g)||[]).length;
  assert(n>=3,"nome AAMMDD-HANDOFF-BRIEF.md deveria estar no CEREBRO + prompts E e F (achei "+n+")");
  assert(!/um HANDOFF-BRIEF\*\*/.test(raw),"prompt de transferencia ainda usa o nome sem convencao de data");
  return "ok ("+n+" ocorrencias)";
});

check("C19 bloco de fecho de turno padronizado (wo0058): gatilho nas Instr + formato condicional no CEREBRO", () => {
  const n=T.normNiche(T.NICHES.dev);
  assert(/Fecho do turno/.test(T.buildInstr(n)),"Instr sem o gatilho do bloco de fecho");
  const c=T.buildClaudeMd(n);
  assert(/## Bloco de fecho de turno/.test(c),"CEREBRO sem a secao do bloco de fecho");
  ["Próximo","Estado","Arquivar / Manter","Config recomendada","Handoff"].forEach(k=>
    assert(new RegExp("\\*\\*"+k+"\\*\\*").test(c),"CEREBRO sem a linha: "+k));
  assert(/CONDIÇÃO OBSERVÁVEL/.test(c),"CEREBRO nao condiciona as linhas por condicao observavel: voltou a deixar a omissao no julgamento de quem emite");
  assert(/se há avulso (no mount|na pasta-pai)/.test(c) && /se algum arquivo foi entregue NESTE turno/.test(c),"o esqueleto do fecho perdeu as condicoes coladas nos rotulos (wo0111)");
  assert(/COPIÁVEL COMO ESTÁ/.test(c),"o item Proximo nao exige a frase copiavel sem lacuna para o usuario preencher");
  assert(/Esqueleto — copie e preencha/.test(c),"CEREBRO sem o esqueleto literal: o bloco volta a ser reconstituido de memoria");
  // wo0120: entrega que encolhe. Um projeto ficou com quatro guias onde deviam existir dois, e os
  // obsoletos eram os MAIORES: o substituto encolheu porque o conteudo migrou, e isso nao foi dito.
  assert(/SUBSTITUI outro e ficou MENOR/.test(c), "o CEREBRO nao exige declarar o que saiu quando o arquivo entregue encolhe: sem isso, quem recebe guarda os dois");
  // wo0113: o RESUMO nas Instrucoes e lido a cada mensagem, e era ele que ensinava a forma errada.
  // Nenhuma variante de "se aplica/se aplicam" pode voltar ali, e o resumo nao lista os campos
  // separados por "·" — resumo que parece completo e o que impede alguem de ir ao CEREBRO.
  const instr = T.buildInstr(T.normNiche(T.NICHES.dev));
  const linhaFecho = (instr.split("\n").find(l => /\*\*Fecho do turno\*\*/.test(l)) || "");
  assert(linhaFecho.length > 0, "as Instrucoes perderam a linha do Fecho do turno");
  assert(!/se aplica|se aplicam/.test(linhaFecho), "o resumo do fecho voltou a condicionar por julgamento («so o que se aplica»): a clausula que a wo0111 tirou do CEREBRO nao pode viver no resumo");
  assert(/copie o esqueleto do CEREBRO/.test(linhaFecho), "o resumo do fecho nao manda copiar o esqueleto: resumo que parece completo impede a ida ao CEREBRO");
  assert(!/Arquivar\/Manter · Config/.test(linhaFecho), "o resumo voltou a listar os campos separados por ·, que e o que ensina o fecho em linha corrida");
  assert(/AAMMDD-HANDOFF-BRIEF\.md/.test(c),"CEREBRO nao nomeia o artefato de handoff");
  assert(/\*\*Próximo\*\* vem antes de um divisor/.test(c),"CEREBRO nao fixa a ordem (Proximo antes do divisor)");
  assert(/não uma jaula/.test(c),"CEREBRO nao autoriza o projeto a personalizar o bloco");
  // wo0064: Proximo em duas partes (acao + pedido de volta) e Arquivar/Manter em lista
  assert(/Peça no próximo turno/.test(c),"CEREBRO nao pede a sugestao de pedido no item Proximo");
  assert(/\*\*\(a\) Ação\*\*/.test(c),"CEREBRO nao separa a acao no item Proximo");
  assert(/\*\*Em lista\*\*, como a Config e o Handoff/.test(c),"Arquivar \/ Manter nao esta em formato de lista");
  assert(/uma linha \*\*Arquivar:\*\* .*e uma linha \*\*Manter:\*\*/.test(c),"Arquivar \/ Manter sem as duas linhas nomeadas");
  assert(/Personalização genérica migra para os meta/.test(T.buildGuiaKit(n)),"o GUIA (o «como» do refino, desde a wo0210) sem a regra de migracao para os meta/");
  assert(!/Estas instruções trazem só o essencial, lido em toda mensagem/.test(T.buildInstr(n)),"cabecalho auto-referencial nao foi podado");
  return "ok";
});

check("C18 motor do enxugamento (wo0056-A): campo 'short' curado nas Instr, definicao completa no CEREBRO", () => {
  const raw=fs.readFileSync(path,"utf8");
  // (1) motor instalado
  assert(/short:b\[3\]/.test(raw),"normBehaviors nao aceita o 4o elemento (short)");
  assert(/b\.short \|\| shortDef\(b\.def\)/.test(raw),"buildInstr nao prefere o short curado");
  // (2) contrato, para todo nicho que ja tenha short curado
  let curados=0, perdidos=[];
  Object.keys(T.NICHES).forEach(id => {
    const n=T.normNiche(T.NICHES[id]);
    const instr=T.buildInstr(n), cer=T.buildClaudeMd(n);
    (n.behaviors||[]).filter(b=>b.def).forEach(b => {
      // nenhum comportamento pode sumir das Instrucoes
      if(!instr.includes(b.label)) perdidos.push(id+"/"+b.id);
      if(b.short){
        curados++;
        // a definicao completa PRECISA continuar no CEREBRO
        if(!cer.includes(b.def)) perdidos.push(id+"/"+b.id+" def completa fora do CEREBRO");
        // o short precisa realmente comprimir
        if(b.short.length >= b.def.length) perdidos.push(id+"/"+b.id+" short nao comprime");
      }
    });
  });
  assert(perdidos.length===0,"contrato violado -> "+perdidos.slice(0,4).join(" | "));
  return "ok ("+curados+" curados)";
});

check("C17 auto-refino obrigatorio (wo0055): dever proativo, liberdade de promover regra, feedback ao kit", () => {
  const md=T.buildClaudeMd(T.normNiche(T.NICHES.dev));
  assert(/É dever seu, não meu pedido/.test(md),"CEREBRO sem o dever proativo de refino");
  const gk=T.buildGuiaKit(T.normNiche(T.NICHES.dev));  // wo0210 (D-204): o «como» do refino mora no GUIA
  assert(/Você decide o que merece texto integral/.test(gk),"o GUIA sem a liberdade de promover regra a integral");
  assert(/vira feedback ao kit/.test(gk),"o GUIA sem o caminho de feedback ao KCM");
  assert(/Refino das Instruções do Projeto/.test(md),"bloco de refino (G19) sumiu");
  return "ok";
});

check("C16 SDD leve (wo0054): SPEC.md no dev, criterios de aceite nos prompts, clausula de ambiguidade no analyze", () => {
  const dev=T.normNiche(T.NICHES.dev);
  const spec=(dev.contextFiles||[]).find(f=>f.name==="SPEC.md");
  assert(spec,"dev sem o modelo SPEC.md");
  assert(/Critérios de aceite \(verificáveis\)/.test(spec.content),"SPEC.md sem secao de criterios de aceite");
  assert(/Fora de escopo/.test(spec.content),"SPEC.md sem fora-de-escopo");
  const pj=(dev.promptsExtra||[]).find(p=>p.id==="J");
  assert(pj && /critérios de aceite verificáveis/.test(pj.body({},dev)),"prompt J sem criterios de aceite");
  const gm=T.normNiche(T.NICHES.game);
  const ph=(gm.promptsExtra||[]).find(p=>p.id==="H");
  assert(ph && /Critérios de aceite verificáveis/.test(ph.body({},gm)),"prompt H (game) sem criterios de aceite");
  assert(/ambíguo ou de escala de feature/.test(T.buildClaudeMd(dev)),"analyze sem clausula de ambiguidade");
  return "ok";
});

check("C15 rename spec->WO (spec0053): caminhos, comando e prosa; sem quebrar palavras pt-BR nem CSS", () => {
  const raw=fs.readFileSync(path,"utf8");
  // wo0167 (D-179): texto copiado byte a byte de outro projeto (variantes de nicho) pode citar o meta/specs/ DELE;
  // conta so o que esta fora dessas copias.
  const copiado = Object.keys(T.NICHES).map(id => JSON.stringify(T.NICHES[id].variantes || [])).join("");
  const nRaw = (raw.match(/meta\/specs\//g) || []).length, nCop = (copiado.match(/meta\/specs\//g) || []).length;
  assert(nRaw === nCop, "ainda ha meta/specs/ fora do texto copiado de outro projeto (deveria ser meta/workorders/): " + nRaw + " no index.html, " + nCop + " nas copias");
  assert(/meta\/workorders\//.test(raw),"meta/workorders/ ausente");
  assert(!/apply-spec/.test(raw),"ainda ha apply-spec (deveria ser apply-wo)");
  assert(/AAMMDD-woNNNN-desc\.md/.test(raw),"padrao AAMMDD-woNNNN-desc.md ausente");
  assert(/aspect-ratio/.test(raw),"CSS aspect-ratio sumiu (replace cego quebrou o layout)");
  assert(/específico|especial/.test(raw),"palavras pt-BR com 'spec' foram corrompidas");
  return "ok";
});

check("C14 adesao ao ritual (spec0052): mount-check por turno + memoria x mount + fix vazamento ASU no modo Code", () => {
  const n=T.normNiche(T.NICHES.dev);
  T.STATE.workmode={mountMode:"yes"};
  assert(/reveja o mount a cada turno/i.test(T.buildInstr(n)),"Instr (canal mount) sem gatilho de reler o mount por turno");
  T.STATE.workmode={};
  assert(/Em TODO turno, ANTES de responder/.test(T.buildInstr(n)),"Instr (canal pasta, o padrao) sem o ritual de turno");
  assert(/não trate o mount como verdade absoluta|Compare o disco com o que você lembrava/.test(T.buildClaudeMd(n)),"CEREBRO sem logica memoria x mount");
  T.STATE.workmode={codeMode:"yes"};
  assert(!/asuNNNN/.test(T.buildClaudeMd(T.normNiche(T.NICHES.dev))),"modo Code sem ASU cita asuNNNN (vazamento)");
  T.STATE.workmode={asuMode:"yes"};
  assert(/asuNNNN/.test(T.buildClaudeMd(T.normNiche(T.NICHES.dev))),"modo ASU deveria citar asuNNNN");
  T.STATE.workmode={};
  return "ok";
});

check("C13 E-ASU (.docx) + B6 retcon no template CONTINUIDADE (spec0051)", () => {
  T.STATE.workmode={asuMode:"yes"};
  const md=T.buildClaudeMd(T.normNiche(T.NICHES.dev));
  assert(/não cobre `.docx`/.test(md),"CEREBRO ASU nao avisa que nao cobre .docx");
  T.STATE.workmode={};
  const cont=(T.NICHES.narrative.contextFiles||[]).find(f=>f.name==="CONTINUIDADE.md");
  assert(cont && /## Retcon — quando o cânone muda/.test(cont.content),"CONTINUIDADE sem secao Retcon");
  return "ok";
});

check("C12 nomes com opcoes nos nichos de ficcao (spec0050): narrativa ambos os modos + game/rpg/comics", () => {
  const nn=T.buildClaudeMd(T.normNiche(T.NICHES.narrative));
  assert(/Em AMBOS os modos: nomear/.test(nn),"narrativa: naming nao esta em ambos os modos");
  assert(!/nomes nunca são pedidos sem/.test(nn),"narrativa: fragmento antigo de naming ainda no modo DC (duplicado)");
  ["game","rpg","comics"].forEach(id=>{
    const md=T.buildClaudeMd(T.normNiche(T.NICHES[id]));
    assert(/Nomes vêm com opções fundamentadas/.test(md),id+": sem behavior de naming");
  });
  return "ok";
});

check("C11 universais leva C (spec0049): pedido composto + genero em rename + sincronia Instr<->CEREBRO", () => {
  const md=T.buildClaudeMd(T.normNiche(T.NICHES.dev));
  assert(/Pedido composto/.test(md),"cadence sem 'pedido composto'");
  assert(/concordância \(gênero\/número\)/.test(md),"consistency sem regra de genero no rename");
  assert(/Sincronia com o CEREBRO/.test(T.buildGuiaKit(T.normNiche(T.NICHES.dev))),"refino (no GUIA, desde a wo0210) sem regra de sincronia Instr<->CEREBRO");
  assert(T.NICHES && Object.keys(T.NICHES).length===20,"nichos != 20");
  return "ok";
});

check("C10 narrative refino spec0048: 5 erros nomeados + cena-existe + notas-revisao + eco fisico + gatilho revisada", () => {
  const narr=T.normNiche(T.NICHES.narrative);
  const sk=name=>narr.skillsPack.skills.find(s=>s.name===name);
  const cont=T.buildSkillMd(sk("checagem-continuidade"));
  ["hedgeia o próprio POV","familiaridade cedo demais","Transição ausente","Eco não verificado","Craft afirmado sem"].forEach(k=>assert(cont.includes(k),"checagem-continuidade sem: "+k));
  const serial=T.buildSkillMd(sk("escrita-serial"));
  assert(/A cena já existe\?/.test(serial),"escrita-serial sem passo 'a cena ja existe'");
  assert(/Processando notas de revisão do autor/.test(serial),"escrita-serial sem bloco de notas de revisao");
  const textura=T.buildSkillMd(sk("textura-mundo"));
  assert(/Eco físico vs\. eco comportamental/.test(textura),"textura-mundo sem eco fisico/comportamental");
  const cmd=T.buildClaudeMd(narr);
  assert(/concluída OU revisada/.test(cmd),"gatilho nao virou 'concluida OU revisada' no CEREBRO (triggersExtra vive no CEREBRO, nao nas Instrucoes)");
  return "ok";
});

/* C101 (wo0112) — A exploracao tem gatilho: o kit gera a skill /sondar, e ela carrega as
   clausulas que a tornam exploracao e nao verificacao. Sem estes asserts a skill pode nascer
   e virar uma segunda conferencia com outro nome. */
check("C101 a exploracao tem gatilho (wo0112): o kit gera a skill sondar com as clausulas que a separam da verificacao", () => {
  const kit = T.buildCodeKitFiles();
  const s = kit.sondar || "";
  assert(s.length > 0, "o kit nao gera a skill sondar");
  assert(/^---\nname: sondar/m.test(s), "skill sondar sem cabecalho name: sondar");
  assert(/disable-model-invocation: true/.test(s), "skill sondar sem disable-model-invocation: quem chama e o dono, nao o modelo");
  assert(/NAO conclua/.test(s) && /nao veredito/.test(s), "skill sondar nao proibe veredito: viraria uma segunda verificacao");
  assert(/NAO parta da lista de checagens que ja existe/.test(s), "skill sondar nao proibe partir da lista existente: so acharia o que o instrumento ja acha");
  assert(/O que eu olhei e NAO achei nada/.test(s), "skill sondar sem a secao do que foi olhado e estava limpo: passada que sempre acha algo e passada que inventa");
  assert(/observacoes descartadas/i.test(s), "skill sondar sem observacoes descartadas");
  assert(/-explore-/.test(s), "skill sondar nao grava o relatorio com o ato explore do vocabulario fechado");
  assert(/NAO abra ordem de trabalho/.test(s), "skill sondar nao respeita a raia: candidato vai para IDEAS pela raia de planejamento");
  const cmd = CG(T.normNiche(T.NICHES.dev));
  assert(/`\/sondar`/.test(cmd), "o CEREBRO nao cita o comando /sondar: a skill nasceria sem gatilho");
  assert(/carimbo vem PRIMEIRO e o tipo depois/.test(cmd), "o CEREBRO nao traz a errata do nome (unica x serie)");
  // wo0113: o funil cobre os QUATRO estados quanto a commit, nao so os dois que nao tem.
  assert(/Análise e ordem de trabalho mudam o repositório e vão com commit/.test(cmd), "o funil voltou a negar commit a dois estados sem dizer nada dos outros dois: a analise vai para meta/analises/, que e versionado");
  return "ok (skill sondar " + s.length + " bytes)";
});

/* C102 (wo0117) — A prosa VIVA da casa nao pode declarar contagem de nicho nem caminho de
   documento que o disco desmente. Nenhum check abria meta/CEREBRO.md nem BUILD.md: a passada
   de higiene da wo0064 corrigiu CLAUDE/BUILD/CONTEXT e deixou o CORPO do CEREBRO em 17, e o
   BUILD.md ficou contraditorio consigo mesmo (18/18 numa linha, 17/17 na outra) por 52 versoes.
   O numero e DERIVADO do build-manifest, nunca escrito aqui — se um nicho entrar, o check
   acompanha sozinho. */
check("C102 a prosa viva da casa nao mente sobre contagem de nicho nem caminho de documento (wo0117)", () => {
  const pathmod = require("path");
  const raiz = pathmod.dirname(pathmod.resolve(path));
  const ler = (rel) => {
    const abs = pathmod.join(raiz, rel);
    assert(fs.existsSync(abs), "arquivo do proprio repo ausente: " + rel);
    return fs.readFileSync(abs, "utf8");
  };
  const manifesto = JSON.parse(ler("build-manifest.json"));
  const N = (manifesto.modules || manifesto.modulos || []).length;
  assert(N >= 2, "build-manifest.json nao declara a lista de modulos: sem ela o numero volta a ser escrito a mao");
  const cerebro = ler("meta/CEREBRO.md"), build = ler("BUILD.md");
  // wo0121: o 19o nicho revelou que a varredura cobria DOIS arquivos e a casa mentia em quatro
  // outros (README «18 nichos», CLAUDE.md «= 18», CONTEXT «18/18» 4x, MAPA «os 18 nichos»). Sao
  // arquivos que um humano le antes de qualquer coisa; ficarem atras do disco e o mesmo defeito.
  const OUTROS = ["CLAUDE.md", "README.md", "meta/CONTEXT.md", "meta/MAPA.md"];

  // (1) a contagem do harness e sempre N/N. N-1 e o numero de nichos de CONTEUDO (o construtor
  //     nao conta), e essa e a UNICA forma em que N-1 aparece corretamente.
  [["meta/CEREBRO.md", cerebro], ["BUILD.md", build]].concat(OUTROS.map(rel => [rel, ler(rel)])).forEach(([nome, txt]) => {
    // A forma errada aparece de tres jeitos, e o "N-1/N-1" NEM SEMPRE traz a palavra "nichos"
    // ao lado — no BUILD.md era so "harness 17/17". Exigir a palavra faria o check passar no
    // exato caso que o motivou.
    const errado = new RegExp("\\b" + (N-1) + "\\s*/\\s*" + (N-1) + "\\b|harness d[oe]s? " + (N-1) + " nichos?|jsdom\\) d[oe]s? " + (N-1) + " nichos?", "i");
    assert(!errado.test(txt), nome + " declara " + (N-1) + " nichos onde o build-manifest tem " + N + ": a prosa viva ficou atras do disco");
  });
  assert(new RegExp("\\b" + N + "\\s*/\\s*" + N + "\\s*nichos?").test(cerebro), "meta/CEREBRO.md nao declara a regra de ouro " + N + "/" + N);
  assert(new RegExp((N-1) + " nichos de conte").test(cerebro), "meta/CEREBRO.md perdeu a contagem de nichos de conteudo (" + (N-1) + " + 1 construtor)");

  // (2) todo `meta/X.md` citado na tabela de documentos do CEREBRO existe nesse caminho.
  //     Pega o caso da wo0117: NICHOS-CANDIDATOS.md mora na raiz e a tabela dizia meta/.
  const citados = [...new Set((cerebro.match(/`meta\/[A-Za-z0-9_-]+\.md`/g) || []).map(s => s.replace(/`/g, "")))];
  citados.forEach(rel => {
    assert(fs.existsSync(pathmod.join(raiz, rel)), "meta/CEREBRO.md cita `" + rel + "`, que nao existe nesse caminho — documento citado no lugar errado e pior que nao citado");
  });
  return "ok (N=" + N + ", " + citados.length + " caminhos meta/ conferidos)";
});

/* C103 (wo0118) — O invariante de fim de linha do template tem lastro no .gitattributes, e a
   skill que o assume diz a MESMA coisa que o git. Antes, `git ls-files --eol` devolvia
   attr/text=auto: o CRLF vinha da maquina do dono, e um clone com outra configuracao quebraria
   as ancoras multi-linha das WOs sem aviso nenhum.
   NAO cobre caminhos citados que nao existem — ver a "Medicao pedida" da wo0118: a lista so pode
   ser levantada por quem tem o repo inteiro, e a raia de planejamento nao tem. */
check("C103 o fim de linha do template tem lastro no repositorio (wo0118)", () => {
  const pathmod = require("path");
  const raiz = pathmod.dirname(pathmod.resolve(path));
  const ler = (rel) => {
    const abs = pathmod.join(raiz, rel);
    assert(fs.existsSync(abs), "arquivo do proprio repo ausente: " + rel);
    return fs.readFileSync(abs, "utf8");
  };
  const attrs = ler(".gitattributes");
  assert(/^src\/index\.template\.html\s+text\s+eol=crlf\s*$/m.test(attrs),
    ".gitattributes nao fixa `src/index.template.html text eol=crlf`: o CRLF que as skills assumem volta a depender do core.autocrlf da maquina");
  const skApply = ler(".claude/skills/apply-wo/SKILL.md");
  assert(/árvore de trabalho/.test(skApply) && /garantido pelo `\.gitattributes`/.test(skApply),
    "a skill apply-wo afirma o CRLF sem dizer que e da arvore de trabalho e de onde vem a garantia: o git responde i/lf e a skill diz CRLF, e as duas frases precisam concordar");
  // (2) wo0119: caminho de analise ou de WO citado em documento existe no disco. A lista de
  //     perdoados NAO foi inventada: veio da varredura que a raia de EXECUCAO rodou no repo
  //     inteiro (relatorio 260909-1231), porque o mount do chat chega achatado e sem
  //     meta/analises/ — la, 21 caminhos apareciam como ausentes e os 21 eram falso positivo.
  const PERDOADOS = new Set([
    // Ausente e JA DOCUMENTADO: a D-087 registra em prosa que esta analise nao esta no repo
    // e nao foi recriada (a regra dura proibe reconstruir analise por memoria).
    "meta/analises/260718-ANALISE-i-N7-SDD-NICHOS-CODIGO.md",
    // Citada no cabecalho da wo0067, escrita ANTES de a pasta meta/analises/ existir (wo0062).
    "meta/analises/260728-ANALISE-bloco-gerenciado-vs-manual.md",
    // Duas analises do KCM citadas por analises irmas (260811-*) e que nunca foram commitadas.
    // Ficam perdoadas porque as citacoes vivem em registro imutavel; se um dia forem recriadas,
    // basta remover daqui e o check volta a exigi-las.
    "meta/analises/260810-ANALISE-fatiamento-no-formato-do-pacote.md",
    "meta/analises/260810-ANALISE-o-instrumento-mede-o-que-e-facil.md",
    // Arquivo renomeado; a citacao sobrevive so em WO historica, que nao se reescreve.
    "meta/workorders/_GUIA.md"
  ]);
  // Placeholders de modelo (`AAMMDD-woNNNN-desc.md`, `_GUIA-doc-por-spec.md`) nao sao caminho:
  // sao exemplo de nome dentro do proprio texto que ensina a nomear.
  const ehPlaceholder = (s) => /AAMMDD|NNNN|<|assunto|doc-por-spec/.test(s);
  const alvos = ["meta/CEREBRO.md","meta/DECISIONS.md","meta/IDEAS.md","meta/ROADMAP.md","meta/STATUS.md","CLAUDE.md"];
  const faltando = [];
  alvos.forEach(rel => {
    const abs = pathmod.join(raiz, rel);
    if(!fs.existsSync(abs)) return;
    const txt = fs.readFileSync(abs, "utf8");
    const cits = txt.match(/meta\/(?:analises|workorders)\/[0-9A-Za-z_.-]+\.md/g) || [];
    [...new Set(cits)].forEach(c => {
      if(ehPlaceholder(c) || PERDOADOS.has(c)) return;
      if(!fs.existsSync(pathmod.join(raiz, c))) faltando.push(rel + " -> " + c);
    });
  });
  assert(faltando.length === 0,
    "caminho citado que nao existe no disco (caso historico fechado entra na allowlist COMENTADA do C103; se nao for, o arquivo deveria ter sido commitado): " + faltando.join(" | "));

  return "ok (eol com lastro, " + PERDOADOS.size + " caminhos perdoados)";
});

check("C104 o companion nao perde o que o separa dos outros 18 (wo0121)", () => {
  // O nicho nasce de uma inversao: nos 18, o dono e a fonte da verdade; aqui a verdade e externa e
  // se move sozinha. As quatro regras abaixo sao o que traduz essa inversao em metodo — sem elas o
  // nicho vira um `game` com outro nome. Regex sobre o GERADO (Instrucoes + CEREBRO), nao sobre o
  // modulo: o que importa e o que chega ao usuario.
  const n = T.normNiche(T.NICHES.companion);
  assert(n, "nicho companion ausente");
  const instr = T.buildInstr(n), cer = T.buildClaudeMd(n);
  const doisLados = (re, msg) => assert(re.test(instr) && re.test(cer), msg);
  // (1) o carimbo e de VERSAO e so na afirmacao volatil — carimbar tudo vira teatro (risco nomeado
  //     na analise 260911); e a data sozinha nao diz se um patch matou a afirmacao.
  //     APERTADO na wo0122: a wo0121 exigia apenas que o CONCEITO aparecesse em algum lugar do gerado,
  //     e o modulo o repete em tres pontos (rotulo do comportamento, convencao, prosa do ALVO). Editar
  //     so a CONVENCAO — a linha normativa que chega as Instrucoes — para «data da pesquisa» deixava o
  //     kit entregando duas regras OPOSTAS no mesmo documento, com o harness verde. Texto contraditorio
  //     e pior que ausente: ninguem procura o que nao sabe que mudou. Medido na aplicacao da wo0121.
  doisLados(/Afirma[cç][aã]o vol[aá]til leva carimbo de VERS[AÃ]O/,
    "o companion perdeu a CONVENCAO do carimbo de versao (a linha normativa, nao a mencao solta): sem ela a afirmacao volatil nao tem como ser revalidada por busca");
  const PORDATA = /leva a data|carimbo d[ae] data|data d[ae] pesquisa/i;
  assert(!PORDATA.test(instr) && !PORDATA.test(cer),
    "o enquadramento revogado voltou: o carimbo do companion e de VERSAO do artefato, nao de data de pesquisa — data diz a idade, so a versao diz se um patch matou a afirmacao");
  assert(/vol[aá]til/i.test(instr) && /geografia e roteiro/i.test(instr),
    "o carimbo deixou de ser restrito a afirmacao volatil: carimbar tudo e teatro e o carimbo perde sentido");
  // (2) os quatro estados de confianca — o que separa fato de opiniao de forum
  doisLados(/fato · consenso · relato · n[aã]o confirmado/i,
    "o companion perdeu os quatro estados (fato/consenso/relato/nao confirmado): a afirmacao volta a entrar sem classificacao");
  // (3) o documento que responde «o que mudou desde a ultima vez» — o motivo de origem do nicho
  doisLados(/PATCHES\.md/,
    "o companion perdeu o PATCHES.md: volta a nao existir lugar para o que a atualizacao invalidou");
  // (4) so o STATUS reinicia numa jogada nova — e o que faz o new game+ deixar de ser problema
  doisLados(/[uú]nico que reinicia/i,
    "o companion perdeu a regra de que so o STATUS reinicia: a segunda jogada volta a contaminar rota e mecanica");
  // (5) a armadilha e entregavel, e sao DUAS especies (artefato x fonte) — no piloto elas vinham
  //     misturadas e repetidas em tres arquivos
  assert(/artefato e a da fonte|do artefato e a da fonte/i.test(instr),
    "o companion perdeu a separacao das duas especies de armadilha (do artefato x da fonte)");
  // (6) o doc-ancora e o ALVO, nao um CONTEXT herdado
  assert(n.anchorDoc === "ALVO.md", "o companion perdeu o anchorDoc ALVO.md e volta a cair na heuristica de CONTEXT");
  return "ok (companion: carimbo, 4 estados, PATCHES, STATUS reinicia, 2 armadilhas)";
});

check("C105 o canal do chat e um eixo (wo0129, D-157): pasta vinculada por padrao, mount como reserva, e o texto de cada canal so aparece no seu", () => {
  const S=T.STATE; const prev=Object.assign({}, S.workmode||{});
  const fora=[];
  Object.keys(T.NICHES).forEach(id => {
    const n=T.normNiche(T.NICHES[id]);
    [false,true].forEach(code => {
      S.workmode = { codeMode: code ? "yes" : "" };
      const iD=T.buildInstr(n), cD=T.buildClaudeMd(n);
      S.workmode = { codeMode: code ? "yes" : "", mountMode:"yes" };
      const iM=T.buildInstr(n), cM=T.buildClaudeMd(n);
      const tag=id+(code?"+Code":"");
      if(!/GIT_OPTIONAL_LOCKS=0/.test(iD)) fora.push(tag+": Instr do canal pasta sem o git so leitura");
      if(/mount/i.test(iD)) fora.push(tag+": Instr do canal pasta ainda fala em mount");
      if(/Nome de download/.test(iD)) fora.push(tag+": Instr do canal pasta manda nome de download");
      if(!/## Canal do chat — pasta vinculada/.test(cD)) fora.push(tag+": CEREBRO do canal pasta sem a secao");
      if(!/canal de reserva/.test(cD)) fora.push(tag+": CEREBRO do canal pasta nao rotula o mount como reserva");
      if(/sha1sum/.test(cD) !== code) fora.push(tag+": hash da WO "+(code ? "ausente com o Code" : "vazou sem o Code"));
      if(!/reveja o mount a cada turno/i.test(iM)) fora.push(tag+": Instr do canal mount perdeu o ritual de reserva");
      if(!/Nome de download/.test(iM)) fora.push(tag+": Instr do canal mount perdeu o nome de download");
      if(/Canal do chat — pasta vinculada|GIT_OPTIONAL_LOCKS/.test(iM+cM)) fora.push(tag+": texto do canal pasta vazou no mount");
      if(!code && iM.length > T.INSTR_TETO) fora.push(tag+": Instr do canal mount "+iM.length+">"+T.INSTR_TETO);
    });
  });
  S.workmode = prev;
  assert(fora.length===0, fora.join(" | "));
  return "ok (19 nichos x Code x canal)";
});

check("C106 a segunda leva do feedback dos vizinhos chega ao gerado (wo0131, D-159): o fecho diz quantos itens tem, o modo Code nao manda entregar tudo inteiro, e o update compara por bloco", () => {
  const S=T.STATE; const prev=Object.assign({}, S.workmode||{}); const fora=[];
  Object.keys(T.NICHES).forEach(id => {
    const n=T.normNiche(T.NICHES[id]);
    S.workmode={}; const ins=T.buildInstr(n), semCode=T.buildClaudeMd(n);
    S.workmode={codeMode:"yes"}; const comCode=T.buildClaudeMd(n);
    if(!/o esqueleto tem cinco itens/.test(ins)) fora.push(id+": a linha do fecho nas Instrucoes nao diz quantos itens o esqueleto tem");
    if(!/nunca vai inteiro/.test(comCode)) fora.push(id+": com Code, o CEREBRO ainda manda entregar todo documento inteiro");
    if(/nunca vai inteiro/.test(semCode)) fora.push(id+": sem Code, o teste do outro autor vazou");
    if(/aplicada, aqui o relat/.test(comCode)) fora.push(id+": o exemplo do fecho ainda pede o relatorio colado");
  });
  S.workmode={codeMode:"yes"};
  const up=T.buildUpdatePrompt(T.normNiche(T.NICHES.dev));
  if(!/Compare por BLOCO de texto/.test(up)) fora.push("update: sem o metodo de comparacao por bloco");
  if(!/POR ARQUIVO/.test(up)) fora.push("update: cobertura declarada em lote");
  S.workmode=prev;
  assert(fora.length===0, fora.join(" | "));
  return "ok (19 nichos)";
});

check("G25 ritual cita o doc-ancora de cada nicho; Instr nao cita .md inexistente (choque CONTEXT)", () => {
  const RE=/CONTEXT|PROJETO|JOGO|OBRA|PRODUTO|CONCEITO|TEMA|SÉRIE|SERIE/i;
  const semAncora=[], choque=[];
  Object.keys(T.NICHES).forEach(id => {
    const n=T.normNiche(T.NICHES[id]);
    const cf=(n.contextFiles||[]).map(f=>f.name);
    const anchor = ("anchorDoc" in n) ? n.anchorDoc : cf.find(nm=>RE.test(nm));
    // (a) se ha ancora (declarada nao-null ou resolvida), o ritual das Instrucoes E do CEREBRO citam-na
    if(anchor){
      const instr=T.buildInstr(n), cmd=T.buildClaudeMd(n);
      if(!instr.includes(anchor)) semAncora.push(id+" Instr sem "+anchor);
      if(!cmd.includes(anchor)) semAncora.push(id+" CEREBRO sem "+anchor);
    }
    // (b) Instrucoes nunca citam um .md que o nicho nao possui (asu on/off); pega o choque CONTEXT.md
    [{},{asuMode:"yes"}].forEach(wm=>{
      T.STATE.workmode=wm;
      const instr=T.buildInstr(n);
      (instr.match(/\b[A-Z][A-Z-]*\.md\b/g)||[]).forEach(lit=>{
        if(lit==="CONTEXT.md" && !cf.includes("CONTEXT.md")) choque.push(id+" cita "+lit+" (asu:"+(!!wm.asuMode)+")");
      });
    });
    T.STATE.workmode={};
  });
  assert(semAncora.length===0, "ritual sem doc-ancora -> "+semAncora.join(" | "));
  assert(choque.length===0, "Instr cita .md inexistente -> "+choque.join(" | "));
  return "ok";
});

check("C120 a fusao parte do pacote (wo0169, D-180): o prompt, o manifesto e o CEREBRO de todo nicho mandam transplantar o que e do projeto para a base do pacote e inventariar o corte", () => {
  T.STATE.workmode = T.STATE.workmode || {};
  T.STATE.builder  = T.STATE.builder  || {};
  const dev = T.normNiche(T.NICHES.dev);
  T.STATE.workmode.codeMode = "yes";
  const s = T.buildUpdatePrompt(dev);
  const m = T.buildUpdatePack(dev).manifest;
  T.STATE.workmode.codeMode = "no";
  ["A fusao parte do PACOTE", "transplanta", "me mostre o inventario", "toda linha do pacote que falta no resultado", "fora o CEREBRO, que e `fusao`"].forEach(k =>
    assert(s.indexOf(k) !== -1, "prompt sem: " + k));
  assert(!/compare e proponha o merge/.test(s), "prompt ainda manda partir do vivo (compare e proponha o merge)");
  assert(/a BASE e o arquivo/.test(m) && /transplante para ele/.test(m) && /toda linha do pacote cortada/.test(m), "manifesto sem a base do pacote / o transplante / o corte");
  assert(!/e propor merge, o usuario decide/.test(m), "manifesto ainda manda propor merge a partir do vivo");
  const sem = [];
  Object.keys(T.NICHES).forEach(id => {
    const c = CG(T.normNiche(T.NICHES[id]));
    ["a fusão parte do pacote", "transplanta para ele", "toda linha do pacote que falta no resultado", "fora o CEREBRO, que é `fusao`"].forEach(k => { if(c.indexOf(k) === -1) sem.push(id + " sem «" + k + "»"); });
    if(c.indexOf("propõe o merge, o usuário decide") !== -1) sem.push(id + " com a forma antiga");
  });
  assert(sem.length === 0, "CEREBRO: " + sem.join(" | "));
  return "ok (prompt, manifesto e " + Object.keys(T.NICHES).length + " CEREBROs)";
});

check("C121 o protocolo do kit (wo0172, D-181): o settings libera o que as skills mandam rodar, o prompt do update roda o git sem lock, a sobra de modo so sem artefato, e o CEREBRO abre com o indice das proprias secoes", () => {
  T.STATE.workmode = T.STATE.workmode || {};
  T.STATE.builder  = T.STATE.builder  || {};
  const dev = T.normNiche(T.NICHES.dev);
  T.STATE.workmode.codeMode = "yes";
  // (1) todo comando de leitura que as skills e o molde de WO mandam rodar esta no allow (git stash pede aprovacao de proposito)
  const k = T.buildCodeKitFiles(dev);
  const allow = JSON.parse(k.settings).permissions.allow;
  const pede = new Set();
  ["claudeMd","applyWo","wrap","sondar","woTemplate"].forEach(n => ((k[n] || "").match(/`([^`\n]+)`/g) || []).forEach(m => {
    const w = m.slice(1, -1).trim().replace(/^GIT_OPTIONAL_LOCKS=0 /, "").split(/\s+/);
    if(/^(git|date|sha1sum|wc|grep|head)$/.test(w[0])) pede.add(w[0] === "git" ? "git " + w[1] : w[0]);
  }));
  const isento = ["git stash"];
  const falta = [...pede].filter(c => !isento.includes(c) && !allow.includes("Bash(" + c + ":*)"));
  assert(pede.size >= 8, "a extracao dos comandos das skills achou pouco (" + pede.size + "): o check ficou cego");
  assert(falta.length === 0, "as skills mandam rodar e o settings nao libera: " + falta.join(", "));
  // (2) o prompt do update roda o git com a variavel (canal pasta)
  const s = T.buildUpdatePrompt(dev);
  assert(s.indexOf("`GIT_OPTIONAL_LOCKS=0 git log -3 --oneline`") !== -1 && s.indexOf("`GIT_OPTIONAL_LOCKS=0 git status --short`") !== -1, "o prompt do update roda o git sem GIT_OPTIONAL_LOCKS=0");
  assert(!/rode `git (log|status)/.test(s), "o prompt do update ainda manda rodar git sem a variavel");
  // (3) a sobra de modo so sem artefato; as tres coisas do update atrasado
  const m = T.buildUpdatePack(dev).manifest;
  const c = CG(dev);
  assert(/salvo se o projeto ainda usa o modo/.test(s) && /salvo se o projeto ainda usa o modo/.test(m) && /salvo se o projeto ainda usa o modo/.test(c), "a sobra de modo sem a ressalva do modo ainda em uso (prompt, manifesto ou CEREBRO)");
  ["o STATUS diz a verdade?", "nao fecha o update", "sobras fora do repositorio"].forEach(f => assert(s.indexOf(f) !== -1, "prompt sem: " + f));
  T.STATE.workmode.codeMode = "no";
  // (4) o indice: toda secao de nivel 2 fora de bloco de codigo tem a sua linha, na ordem, e nada mais — em todo nicho, com e sem o Code
  const ruim = [];
  ["no", "yes"].forEach(cm => { T.STATE.workmode.codeMode = cm; Object.keys(T.NICHES).forEach(id => {
    const md = T.buildClaudeMd(T.normNiche(T.NICHES[id]));
    let fence = false; const heads = [];
    const lines = md.split("\n");
    lines.forEach(l => { if(/^```/.test(l)) fence = !fence; else if(!fence && /^## /.test(l)) heads.push(l.slice(3).trim()); });
    const i0 = lines.findIndex(l => l.indexOf("**Seções deste arquivo**") !== -1);
    if(i0 < 0) { ruim.push(id + "/" + cm + " sem indice"); return; }
    const idx = []; for(let i = i0 + 1; i < lines.length && lines[i].indexOf("> - ") === 0; i++) idx.push(lines[i].slice(4));
    if(idx.join("|") !== heads.join("|")) ruim.push(id + "/" + cm + " indice != secoes (" + idx.length + " x " + heads.length + ")");
    if(lines.indexOf("---") < i0) ruim.push(id + "/" + cm + " indice depois do primeiro divisor");
  }); });
  T.STATE.workmode.codeMode = "no";
  assert(ruim.length === 0, "indice do CEREBRO: " + ruim.join(" | "));
  return "ok (" + pede.size + " comandos das skills no allow; prompt, manifesto e CEREBRO; indice em 19 nichos x 2 modos)";
});

check("C122 o nicho dev (wo0173, D-182): a rede de cada projeto e o alvo que nao roda, README e LICENSE, o SETUP opcional, tres gatilhos, o LOG com Entregas, o HISTORY da pesquisa, e o settings.local.json fora do git com o Code", () => {
  T.STATE.workmode = T.STATE.workmode || {};
  T.STATE.builder  = T.STATE.builder  || {};
  const raw = T.NICHES.dev, dev = T.normNiche(raw);
  ["no", "yes"].forEach(cm => {
    T.STATE.workmode.codeMode = cm;
    const c = T.buildClaudeMd(dev);
    ["## A rede deste projeto (como ele se verifica)", "## README e LICENSE"].forEach(h => {
      assert(c.indexOf("\n" + h + "\n") !== -1, "CEREBRO do dev (Code " + cm + ") sem a secao: " + h);
      assert(c.indexOf("> - " + h.slice(3)) !== -1, "o indice do CEREBRO do dev nao lista: " + h);
    });
    assert(/Quando o alvo não roda no ambiente do chat/.test(c) && /diga o que ficou sem verificar/.test(c) && /Quando a máquina do dono não compila/.test(c), "a rede do dev sem o alvo que nao roda ou sem a maquina que nao compila");
  });
  T.STATE.workmode.codeMode = "no";
  const outros = Object.keys(T.NICHES).filter(id => id !== "dev" && T.buildClaudeMd(T.normNiche(T.NICHES[id])).indexOf("## A rede deste projeto") !== -1);
  assert(outros.length === 0, "a secao do dev vazou para: " + outros.join(", "));
  const cf = name => (raw.contextFiles || []).find(f => f.name === name) || {};
  assert(/## Build e validação \(a rede deste projeto\)/.test(cf("CONTEXT.md").content || ""), "o CONTEXT do dev sem «Build e validacao»");
  const st = cf("SETUP.md");
  assert(st.cat === "opcional" && /Não entra no ritual de leitura/.test(st.content || ""), "o SETUP.md do dev ausente, nao opcional, ou sem a regra de fora do ritual");
  const os = (raw.outputs || []).find(o => o.key === "setup");
  assert(os && os.active === false, "o SETUP.md deveria entrar no fecho desligado por padrao");
  const ev = (raw.triggersExtra || []).map(t => t[0]);
  ["Log ou traceback colado sem descrição do problema", "Projeto existente com os documentos ainda no molde", "A mesma fórmula ou regra em dois módulos"].forEach(e => assert(ev.includes(e), "gatilho ausente no dev: " + e));
  assert(/\n## Entregas\n/.test(cf("LOG-TEMPLATE.md").content || ""), "o LOG-TEMPLATE do dev sem «Entregas»");
  assert(/pesquisa densa da partida/.test(cf("HISTORY.md").role || ""), "o HISTORY do dev sem a pesquisa da partida");
  T.STATE.workmode.codeMode = "yes";
  const gYes = T.buildUpdatePack(dev).files.find(f => f.real === ".gitignore").content;
  T.STATE.workmode.codeMode = "no";
  const gNo = T.buildUpdatePack(dev).files.find(f => f.real === ".gitignore").content;
  assert(/^\.claude\/settings\.local\.json$/m.test(gYes), "com o Code, o .gitignore gerado sem o settings.local.json");
  assert(!/settings\.local\.json/.test(gNo), "sem o Code, o .gitignore nao deveria citar o settings.local.json");
  return "ok (CEREBRO e indice com e sem o Code; so no dev; CONTEXT, SETUP, fecho, 3 gatilhos, LOG, HISTORY, .gitignore)";
});

/* C123 (wo0179, D-184; i-N81, carta 02 do Cancioneiro) — as chaves do KCM no localStorage. Aberto por file://, o
   navegador da UM localStorage a todas as paginas locais: o KCM usa prefixo proprio («kcm:»), migra as antigas
   («kit-») uma vez pelo nome exato sem sobrescrever a nova, esquece so o que e dele, e nunca usa clear() nem laco
   por prefixo (localStorage.key). O teste roda no localStorage do JSDOM, com chaves de outras paginas em volta. */
check("C123 as chaves do KCM no navegador (wo0179): prefixo kcm:, migracao das kit- pelo nome exato, esquecer so o que e do KCM", () => {
  const ls = T.localStorage, src = fs.readFileSync(path, "utf8");
  [T.LS_NICHE, T.LS_STATE, T.LS_PRESETS, T.LS_PRESET_CURR, T.LS_HUB].forEach(k => assert(/^kcm:/.test(k), "chave do KCM sem o prefixo kcm: — " + k));
  assert(!/localStorage\.clear\s*\(/.test(src), "o KCM chama localStorage.clear(): apagaria as chaves das outras paginas locais");
  assert(!/localStorage\.key\s*\(/.test(src), "o KCM percorre o localStorage por indice (laco por prefixo): limpeza tem de ser pela lista exata");
  assert(/id="kcm-forget"/.test(src), "a configuracao sem o botao de esquecer o que o KCM guardou");
  const alheias = { "base_v4": "de outra pagina", "kit-outra-coisa": "nao e do KCM" };
  const todas = () => { const o = {}; for(let i = 0; i < ls.length; i++){ const k = ls.key(i); o[k] = ls.getItem(k); } return o; };
  const antes = todas();
  try{
    Object.keys(antes).forEach(k => ls.removeItem(k));
    Object.entries(alheias).forEach(([k, v]) => ls.setItem(k, v));
    ls.setItem("kit-niche", "dev"); ls.setItem("kit-state-dev", "{\"a\":1}"); ls.setItem("kit-custom-presets", "[]");
    ls.setItem("kit-hub-v1", "{}"); ls.setItem("kit-state-music", "{\"velho\":1}"); ls.setItem(T.LS_STATE + "music", "{\"novo\":1}");
    const n = T.migrateKcmStorage();
    assert(n === 5, "a migracao deveria tratar 5 chaves antigas, tratou " + n);
    assert(ls.getItem(T.LS_NICHE) === "dev" && ls.getItem(T.LS_STATE + "dev") === "{\"a\":1}" && ls.getItem(T.LS_PRESETS) === "[]" && ls.getItem(T.LS_HUB) === "{}", "a migracao nao copiou o valor para a chave nova");
    assert(ls.getItem(T.LS_STATE + "music") === "{\"novo\":1}", "a migracao sobrescreveu uma chave nova que ja existia");
    ["kit-niche", "kit-state-dev", "kit-custom-presets", "kit-hub-v1", "kit-state-music"].forEach(k => assert(ls.getItem(k) === null, "a chave antiga ficou depois da migracao: " + k));
    Object.entries(alheias).forEach(([k, v]) => assert(ls.getItem(k) === v, "a migracao tocou uma chave que nao e do KCM: " + k));
    assert(T.migrateKcmStorage() === 0, "a migracao nao e idempotente: a segunda rodada achou chave antiga");
    const f = T.forgetKcmStorage();
    assert(f === 5 && T.kcmStorageKeys().every(k => ls.getItem(k) === null), "esquecer deixou chave do KCM (" + f + " apagadas)");
    Object.entries(alheias).forEach(([k, v]) => assert(ls.getItem(k) === v, "esquecer apagou uma chave que nao e do KCM: " + k));
    assert(ls.length === Object.keys(alheias).length, "sobrou algo alem das chaves alheias: " + ls.length);
  } finally {
    Object.keys(todas()).forEach(k => ls.removeItem(k));
    Object.entries(antes).forEach(([k, v]) => ls.setItem(k, v));
  }
  return "ok (5 chaves com kcm:; migracao de 5, sem sobrescrever a nova, idempotente; esquecer 5; as alheias intactas; sem clear() nem key())";
});

check("C124 o trabalho por encomenda (wo0182, D-185): o PROCESSO.md opcional do design com o valor aceito como porta propria, o valor a parte no ACORDOS do client, e as cinco linhas da base", () => {
  const S=T.STATE; S.workmode = S.workmode || {};
  const antes={mountMode:S.workmode.mountMode, codeMode:S.workmode.codeMode};
  try {
    const proc=T.NICHES.design.contextFiles.find(f => f.name === "PROCESSO.md");
    assert(proc && proc.cat === "opcional", "o design nao tem o PROCESSO.md opcional");
    assert(/\*\*Valor aceito\*\*/.test(proc.content) && proc.content.indexOf("aceitar o escopo e silenciar sobre o preço não fecha esta porta") > -1, "o PROCESSO.md nao separa o valor aceito do escopo aceito");
    assert(proc.content.indexOf("folga para o ajuste pequeno") > -1 && proc.content.indexOf("Escala com o trabalho") > -1, "o PROCESSO.md perdeu a folga do conteudo congelado ou a escala com o trabalho");
    assert(T.NICHES.design.behaviors.some(b => b[0] === "price_gate"), "o design nao tem o comportamento price_gate");
    assert(T.NICHES.design.outputs.some(o => o.name === "PROCESSO.md"), "o PROCESSO.md nao esta nas saidas do design");
    const ac=T.NICHES.client.contextFiles.find(f => f.name === "ACORDOS.md");
    assert(ac && ac.content.indexOf("Escopo aceito e valor aceito são acordos separados") > -1, "o ACORDOS.md do client nao separa o valor do escopo");
    const base=["`[proposto pelo assistente]`", "Nome de pasta ou de arquivo não leva dado pessoal", "Código de registro (`DEC-`, `FIX-`, `wo`) vem"];
    const canal=["**Insumo permanente não é nota:**", "**Permissão pedida pode expirar sem resposta.**"];
    let n=0;
    Object.keys(T.NICHES).forEach(id => {
      const ni=T.normNiche(T.NICHES[id]);
      [0,1].forEach(m => [0,1].forEach(cd => {
        S.workmode.mountMode = m ? "yes" : ""; S.workmode.codeMode = cd ? "yes" : "";
        const md=T.buildClaudeMd(ni); n++;
        const cfg=id + (m ? " mount" : " pasta") + (cd ? "+Code" : "");
        base.forEach(t => assert(md.split(t).length === 2, cfg + ": a base deveria ter uma vez «" + t + "»"));
        canal.forEach(t => assert(md.split(t).length === (m ? 1 : 2), cfg + ": «" + t + "» " + (m ? "fora do canal pasta" : "ausente ou repetido no canal pasta")));
      }));
    });
    return "ok (PROCESSO.md opcional com as portas, a folga e a escala; price_gate; a saida; ACORDOS com o valor a parte; 3 linhas da base em " + n + " CEREBROs, 2 so no canal pasta)";
  } finally { Object.assign(S.workmode, antes); }
});

check("C125 o update atrasado e o DECISIONS (wo0183, D-186): um conjunto de Status nos moldes e na higiene, a resposta esperada por arquivo, as skills antes da WO, a cerca de quatro crases e o prompt C sem molde a preencher", () => {
  const S=T.STATE; const prev=Object.assign({}, S.workmode||{});
  try {
    const CONJ="aceita | aceita — emendada por DEC-X | substituída por DEC-X | resolvida | aberta";
    let moldes=0;
    Object.keys(T.NICHES).forEach(id => {
      const d=(T.NICHES[id].contextFiles||[]).find(f => f.name === "DECISIONS.md");
      if(!d) return; moldes++;
      assert(d.content.indexOf("**Status:** " + CONJ) > -1, id + ": o molde do DECISIONS nao traz o conjunto de Status");
      assert(!/superada por DEC-X|revista por DEC-X/.test(d.content), id + ": o molde do DECISIONS ainda traz um conjunto velho");
    });
    S.workmode={codeMode:"yes", asuMode:"", groupMode:"no", mountMode:""};
    const dev=T.normNiche(T.NICHES.dev);
    const md=T.buildClaudeMd(dev);
    assert(md.indexOf(CONJ.split(" | ").join(" · ")) > -1 && md.indexOf("**FIX fica enquanto a lição valer**") > -1, "a higiene do CEREBRO nao traz o mesmo conjunto, ou o FIX que fica");
    const pk=T.buildUpdatePack(dev);
    assert(pk.manifest.indexOf("| Natureza | Resposta esperada | Papel |") > -1, "o manifesto nao tem a coluna Resposta esperada");
    const linhas=pk.manifest.split("\n").filter(l => /^\| `/.test(l));
    assert(linhas.length === pk.files.length && linhas.every(l => l.split("|").length === 7), "linha do manifesto sem a resposta esperada");
    const cer=linhas.find(l => l.indexOf("`meta/CEREBRO.md`") > -1);
    assert(cer && cer.indexOf("fundir: o pacote e a base") > -1, "o CEREBRO nao aparece como fundir no manifesto");
    assert(T.buildUpdatePrompt(dev).indexOf("instale as skills do pacote (`.claude/skills/*`) ANTES de aplicar qualquer WO") > -1, "o prompt do update com o Code nao manda instalar as skills antes da WO");
    const k=T.buildCodeKitFiles();
    assert(k.woTemplate.indexOf("````\n[trecho literal") > -1 && k.woTemplate.indexOf("````\n[texto exato que entra]\n````") > -1, "o molde de WO nao usa a cerca de quatro crases");
    assert(k.applyWo.indexOf("cerca de QUATRO crases") > -1, "a skill apply-wo nao delimita pela cerca de quatro crases");
    S.workmode={codeMode:"", asuMode:"", groupMode:"no", mountMode:""};
    assert(T.buildUpdatePrompt(dev).indexOf("ANTES de aplicar qualquer WO") === -1, "sem o Code, o prompt do update fala de WO");
    const C=T.PROMPTS_BASE.find(p => p.id === "C"), body=C.body({}, dev);
    const pre=(body.match(/gere preenchidos[^:]*: ([^\n]*?)\. Copie/) || [])[1] || "";
    assert(pre && pre.indexOf("SPEC.md") === -1 && pre.indexOf("LOG-TEMPLATE.md") === -1, "o prompt C manda preencher molde: " + pre.slice(0, 120));
    assert(/são moldes\): [^\n]*LOG-TEMPLATE\.md/.test(body) && /Opcionais[^\n]*SPEC\.md/.test(body), "o prompt C nao diz o que copiar como esta e o que e opcional");
    return "ok (" + moldes + " moldes do DECISIONS com o conjunto; a higiene igual; " + linhas.length + " linhas do manifesto com a resposta; as skills antes da WO so com o Code; quatro crases no molde e na skill; o prompt C sem molde a preencher)";
  } finally { S.workmode=prev; }
});

check("C126 o custom composto cabe no teto, e os nichos com dado de campo (wo0184, D-187): o curto atravessa a composicao, a compactacao por niveis so no custom, o modelo financeiro por tipo de negocio, o que se perde no companion e o curriculo na primeira conversa da carreira", () => {
  const S=T.STATE; const prev=Object.assign({}, S.workmode||{}), osAntes=T.OSENV.value;
  try {
    T.OSENV.value="none";
    const comp = ids => T.mergeCustom(T.NICHES.custom, T.toPreset(T.composeFromNiches(ids.map(i => T.NICHES[i]), {}).cf, "c126"));
    // o curto e a marca «so no CEREBRO» atravessam a composicao
    const cz=comp(["narrative","game","pixel","music"]);
    assert(cz.contextFiles.every(f => f.short) && cz.behaviors.filter(b => b.short).length >= cz.behaviors.length - 4 && (cz.conventionsSoCerebro||[]).length > 0, "a composicao perdeu o papel curto ou a marca so-no-CEREBRO");
    assert(cz.outputs.filter(o => /^STATUS\.md/i.test(o.label || "")).length === 1, "a composicao repete a saida do STATUS (junta pelo rotulo, nao pelo nome)");
    // o teto: as combinacoes de 2 a 6 dos seis nichos de Instrucoes mais pesadas, sem e com o Code
    const pes=Object.keys(T.NICHES).filter(id => id !== "custom").map(id => { S.workmode={mountMode:"", groupMode:"no", codeMode:"", asuMode:""}; return [id, T.buildInstr(T.normNiche(T.NICHES[id])).length]; }).sort((a,b) => b[1]-a[1]).slice(0,6).map(x => x[0]);
    let n=0, maxP=0, maxC=0; const fora=[];
    for(let m=1; m<64; m++){ const ids=pes.filter((_,i) => m>>i & 1); if(ids.length < 2) continue; const c=comp(ids); n++;
      S.workmode={mountMode:"", groupMode:"no", codeMode:"", asuMode:""}; const p=T.buildInstr(c).length;
      S.workmode.codeMode="yes"; const k=T.buildInstr(c).length;
      maxP=Math.max(maxP,p); maxC=Math.max(maxC,k);
      if(p > T.INSTR_TETO) fora.push(ids.join("+")+" "+p); if(k > T.INSTR_TETO_MODOS) fora.push(ids.join("+")+"+Code "+k); }
    assert(fora.length === 0, "custom composto acima do teto -> " + fora.slice(0,4).join(" | "));
    // a compactacao nunca toca nicho pronto: as convencoes dele seguem nas Instrucoes
    S.workmode={mountMode:"", groupMode:"no", codeMode:"yes", asuMode:"yes"}; T.OSENV.value="win-cmd";
    const nar=T.buildInstr(T.normNiche(T.NICHES.narrative));
    assert(nar.indexOf("convenções deste projeto estão no CEREBRO.md") === -1 && nar.indexOf("Do nicho (definição no CEREBRO.md)") === -1, "a compactacao alcancou um nicho pronto");
    T.OSENV.value="none";
    // o business: o modelo por tipo, os tipos novos, a vigencia
    const biz=T.NICHES.business, mf=biz.contextFiles.find(f => f.name === "MODELO-FINANCEIRO.md");
    assert(/### Varejo/.test(mf.content) && /### Fornecedor do governo/.test(mf.content) && /quando houver CMV/.test(mf.content) && /Preço vencedor ÷ custo de reposição/.test(mf.content), "o MODELO-FINANCEIRO nao tem os blocos de varejo e B2G");
    const tipos=biz.builderSection.items.find(i => i.name === "sector").opts.map(o => o[0]);
    assert(tipos.indexOf("retail") > -1 && tipos.indexOf("b2g") > -1, "o tipo de negocio nao tem varejo fisico nem B2G");
    assert(biz.conventions.some(c => /data de vigência e a fonte/.test(c)), "o business nao pede a vigencia do valor legal");
    // o companion: o que se perde; a carreira: o curriculo na primeira conversa
    const arm=T.NICHES.companion.contextFiles.find(f => f.name === "ARMADILHAS.md");
    assert(arm && /## ⏳ O que se perde se não for feito agora/.test(arm.content), "o ARMADILHAS do companion nao pergunta o que se perde");
    assert(T.NICHES.career.triggersExtra.some(t => /^Primeira conversa/.test(t[0]) && /currículo atual/.test(t[1])), "a carreira nao pede o curriculo na primeira conversa");
    return "ok (" + n + " composicoes dos 6 nichos mais pesados: padrao ate " + maxP + "/" + T.INSTR_TETO + ", com o Code ate " + maxC + "/" + T.INSTR_TETO_MODOS + "; nicho pronto sem compactacao; business, companion e career)";
  } finally { S.workmode=prev; T.OSENV.value=osAntes; }
});

// wo0185 (D-188, analise 261118): o GUIA-DO-KIT. O CEREBRO e lido inteiro na abertura de toda conversa e
// tinha triplicado (33 KB em julho, 102 KB no design). O que tem gatilho observavel — chegou pacote, chegou
// carta, precisa de um numero, a conversa roda sem a pasta — mudou para um arquivo do kit, lido quando o
// gatilho pede. O texto mudou de lugar, nao de forma. O risco medido fora (a Vercel: 56% das skills nao
// chamadas) e o GUIA nao ser aberto: por isso o CEREBRO aponta cada secao pelo nome, na tabela de gatilhos,
// nas secoes-ponteiro e no indice, e este check cobra os tres.
check("C127 o GUIA-DO-KIT (wo0185, D-188): o que tem gatilho observavel sai do CEREBRO para um arquivo do kit, o CEREBRO aponta cada secao, o pacote o troca inteiro e nada volta pelo transplante", () => {
  const S = T.STATE; const prev = Object.assign({}, S.workmode || {});
  const MUDOU = ["## Sonda e exploração", "## Correspondência entre projetos"];
  const RESERVA = "## Transferência entre conversas — canal de reserva";
  const ruim = []; let medidos = 0; let dPasta = 0;
  try {
    Object.keys(T.NICHES).forEach(id => {
      const n = T.normNiche(T.NICHES[id]);
      [["", ""], ["yes", ""], ["", "yes"], ["yes", "yes"]].forEach(([c, m]) => {
        S.workmode = { codeMode: c, mountMode: m, groupMode: "no", asuMode: "" };
        const tag = id + (c ? "+Code" : "") + (m ? "+mount" : "");
        const C = T.buildClaudeMd(n), G = T.buildGuiaKit(n); medidos++;
        if(id === "design" && !c && !m) dPasta = C.length;
        MUDOU.forEach(h => {
          if(C.indexOf("\n" + h) > -1) ruim.push(tag + ": «" + h.slice(3) + "» ainda no CEREBRO");
          if(G.indexOf("\n" + h) < 0) ruim.push(tag + ": «" + h.slice(3) + "» fora do GUIA");
        });
        const iU = C.indexOf("## Ao receber um template-update do KCM"), fU = C.indexOf("\n## ", iU + 5);
        const secU = iU < 0 ? "" : C.slice(iU, fU < 0 ? undefined : fU);
        if(!secU || secU.length > 1400) ruim.push(tag + ": a secao do update no CEREBRO nao e ponteiro (" + secU.length + " caracteres)");
        if(secU.indexOf("`GUIA-DO-KIT.md`") < 0) ruim.push(tag + ": o ponteiro do update nao nomeia o GUIA");
        if(G.indexOf("O merge sabe somar, não sabe subtrair") < 0) ruim.push(tag + ": o corpo do update nao esta no GUIA");
        if(m){
          if(C.indexOf("Manifesto de achatamento") < 0) ruim.push(tag + ": no mount a transferencia saiu do CEREBRO (la ela e o canal, nao a reserva)");
          if(G.indexOf("Manifesto de achatamento") > -1) ruim.push(tag + ": no mount a transferencia esta duplicada no GUIA");
        } else {
          const iR = C.indexOf(RESERVA), fR = C.indexOf("\n## ", iR + 5);
          const secR = iR < 0 ? "" : C.slice(iR, fR < 0 ? undefined : fR);
          if(!secR) ruim.push(tag + ": o CEREBRO do canal pasta perdeu o ponteiro da reserva");
          if(secR.indexOf("`GUIA-DO-KIT.md`") < 0 || secR.indexOf("Manifesto de achatamento") > -1) ruim.push(tag + ": a reserva no CEREBRO nao e ponteiro para o GUIA");
          if(G.indexOf(RESERVA) < 0 || G.indexOf("Manifesto de achatamento") < 0) ruim.push(tag + ": o corpo da reserva nao esta no GUIA");
        }
        if(!/leia «Correspondência entre projetos» no `GUIA-DO-KIT\.md`/.test(C)) ruim.push(tag + ": o gatilho da carta nao aponta o GUIA");
        if(!/esta em «Sonda e exploração», no `GUIA-DO-KIT\.md`/.test(C)) ruim.push(tag + ": o gatilho da medicao nao aponta o GUIA");
        const lg = C.split("\n").find(l => l.indexOf("> **No `GUIA-DO-KIT.md`**") === 0) || "";
        let fence = false; const hg = [];
        G.split("\n").forEach(l => { if(/^```/.test(l)) fence = !fence; else if(!fence && /^## /.test(l)) hg.push(l.slice(3).trim()); });
        if(!lg) ruim.push(tag + ": o indice do CEREBRO nao lista o GUIA");
        hg.forEach(h => { if(lg.indexOf("«" + h + "»") < 0) ruim.push(tag + ": o indice do CEREBRO nao lista «" + h.slice(0, 30) + "» do GUIA"); });
        if(G.indexOf("> **Seções deste guia**") < 0) ruim.push(tag + ": o GUIA sem o proprio indice");
        G.split("\n").filter(l => l.length > 200).forEach(l => { if(C.indexOf(l) > -1) ruim.push(tag + ": linha do GUIA repetida no CEREBRO — «" + l.slice(0, 50) + "»"); });
        if(G.indexOf("Gerado pelo Kit de Contexto Universal v" + T.KIT_VERSION) < 0) ruim.push(tag + ": o GUIA sem o carimbo de versao");
      });
    });
    S.workmode = { codeMode: "yes" };
    const des = T.normNiche(T.NICHES.design);
    const pack = T.buildUpdatePack(des), s = T.buildUpdatePrompt(des);
    const g = pack.files.find(f => f.real === "meta/GUIA-DO-KIT.md");
    if(!g || g.nature !== "do-kit") ruim.push("o pacote nao traz o GUIA como do-kit");
    if(pack.manifest.indexOf("substituir inteiro: e do kit, nao se funde") < 0) ruim.push("o manifesto sem a resposta esperada do GUIA");
    if(pack.manifest.indexOf("NAO as transplante de volta para o CEREBRO") < 0) ruim.push("o manifesto nao proibe o transplante de volta");
    if(s.indexOf("nao as transplante de volta") < 0 || s.indexOf("vai para «Tecnicas especificas deste projeto»") < 0) ruim.push("o prompt do update nao proibe o transplante de volta nem leva a linha propria a Tecnicas especificas");
    if(!T.generatedContextFiles(des).some(f => f.name === "GUIA-DO-KIT.md" && f.meta === true && (f.content || "").length)) ruim.push("os downloads nao trazem o GUIA em meta/");
  } finally { S.workmode = prev; }
  assert(ruim.length === 0, ruim.slice(0, 6).join(" | ") + (ruim.length > 6 ? " (+" + (ruim.length - 6) + ")" : ""));
  assert(dPasta > 0 && dPasta < 85000, "o CEREBRO do design no canal pasta nao encolheu como a analise mediu (" + dPasta + " caracteres)");
  return "ok (" + medidos + " pares CEREBRO + GUIA em 19 nichos x 4 modos; o CEREBRO do design no canal pasta com " + dPasta + " caracteres; pacote do-kit, manifesto e prompt sem transplante de volta)";
});

// wo0188 (D-190, analise 261119): a engine no nicho de jogo — so o Godot, a engine com amostra. O Hey Mother
// tinha resolvido a checagem por comando sozinho em julho (i-N86 item 1); o Cinzeiro e a VM do chat provaram o
// teste de fumaca com screenshot (i-N98 item 7). Sem o Godot escolhido, nada disto aparece.
check("C128 a engine no nicho de jogo (wo0188, D-190): com o Godot, o .gitignore, a checagem sem janela no CLAUDE.md, o teste de fumaca no GUIA com gatilho, e o cache versionado no update; sem ele, nada", () => {
  const S = T.STATE; const prevW = Object.assign({}, S.workmode || {}), prevT = Object.assign({}, S.topbar || {}), prevN = S.niche;
  const ruim = []; let vistos = 0;
  try {
    [["game", "Godot"], ["game", "Unity"], ["game", ""], ["dev", "Godot"]].forEach(([id, eng]) => {
      [["", ""], ["yes", ""], ["yes", "yes"]].forEach(([c, m]) => {
        S.niche = id; S.topbar = Object.assign({}, prevT, { engineSel: eng }); S.workmode = { codeMode: c, mountMode: m };
        const n = T.normNiche(T.NICHES[id]); const tag = id + "/" + (eng || "sem engine") + (c ? "+Code" : "") + (m ? "+mount" : ""); vistos++;
        const godot = id === "game" && eng === "Godot";
        const pack = T.buildUpdatePack(n);
        const gi = (pack.files.find(f => f.real === ".gitignore") || {}).content || "";
        const C = T.buildClaudeMd(n), G = T.buildGuiaKit(n), P = T.buildUpdatePrompt(n);
        const k = c ? T.buildCodeKitFiles() : null;
        const temGi = /^\.godot\/$/m.test(gi) && /^\/android\/$/m.test(gi);
        if(godot !== temGi) ruim.push(tag + ": o bloco do Godot no .gitignore " + (godot ? "falta" : "sobra"));
        if(k){
          const cl = k.claudeMd;
          const temCl = /--headless --path <pasta do projeto> --quit-after 2/.test(cl) && /git rm -r --cached <projeto>\/\.godot/.test(cl);
          if(godot !== temCl) ruim.push(tag + ": a checagem do Godot no CLAUDE.md " + (godot ? "falta" : "sobra"));
          if(godot && /<seu comando de build/.test(cl)) ruim.push(tag + ": o CLAUDE.md do Godot ainda traz o build de exemplo");
          if(id === "game" && !godot && !/<seu comando de build/.test(cl)) ruim.push(tag + ": jogo sem o Godot perdeu a linha do build");
        }
        const querSecao = godot && !m;
        const temSecao = /\n## Teste de fumaça do Godot na VM do chat/.test(G) && /--write-movie/.test(G) && /xvfb-run/.test(G) && /get_tree\(\)\.quit\(1\)/.test(G) && /«abre, desenha e não dá erro\?»/.test(G);
        if(querSecao !== temSecao) ruim.push(tag + ": o teste de fumaca no GUIA " + (querSecao ? "falta" : "sobra"));
        const temGat = /\| Mudou código, cena ou mecânica do jogo \(Godot\) \| .*leia «Teste de fumaça do Godot na VM do chat» no `GUIA-DO-KIT\.md`/.test(C);
        if(querSecao !== temGat) ruim.push(tag + ": o gatilho do teste de fumaca " + (querSecao ? "falta" : "sobra"));
        if(querSecao && C.indexOf("«Teste de fumaça do Godot na VM do chat»") < 0) ruim.push(tag + ": o indice do CEREBRO nao lista a secao do Godot no GUIA");
        if(godot !== /Godot: cache ja versionado/.test(P)) ruim.push(tag + ": a linha do cache no prompt do update " + (godot ? "falta" : "sobra"));
      });
    });
  } finally { S.workmode = prevW; S.topbar = prevT; S.niche = prevN; }
  assert(ruim.length === 0, ruim.slice(0, 6).join(" | ") + (ruim.length > 6 ? " (+" + (ruim.length - 6) + ")" : ""));
  return "ok (" + vistos + " combinacoes: game com Godot, com Unity e sem engine, e dev com o campo; com e sem o Code, pasta e mount)";
});

// wo0190 (D-191, analise 261119 da interface, i-N102): a WO A — os defeitos de rolagem, a copia sem o marcador,
// o «Engine» na barra de cima do jogo, e «Nichos salvos» fora da barra de cima de todo nicho.
check("C129 a interface, WO A (wo0190, D-191): a rolagem contida no modal e travada na escolha de nicho, a copia do prompt sem o marcador vazio, o Engine na barra do jogo, e os nichos salvos: o seletor na barra do Custom, os cards ao lado dele (corrigido na wo0191)", () => {
  const html = fs.readFileSync(path, "utf8");
  ["html:has(.overlay.on){overflow:hidden}", ".cfg:modal{overscroll-behavior:contain}", "overflow:hidden;overscroll-behavior:contain}", ".cfg-body{padding:18px 20px;overflow:auto;overscroll-behavior:contain}"].forEach(k =>
    assert(html.indexOf(k) > -1, "CSS sem: " + k));
  assert(typeof T.promptCopyText === "function", "promptCopyText ausente");
  let com = 0, sobrou = [];
  const S = T.STATE; const prevN = S.niche;
  try {
    Object.keys(T.NICHES).forEach(id => {
      S.niche = id; const n = T.normNiche(T.NICHES[id]);
      [...T.PROMPTS_BASE, ...(n.promptsExtra || [])].forEach(pr => {
        let b = ""; try { b = typeof pr.body === "function" ? pr.body({}, n) : String(pr.body || ""); } catch(e){ return; }
        const c = T.promptCopyText(b, "");
        if(c !== b) com++;
        if(/\n-{3}\n\[[A-ZÁÂÃÉÊÍÓÔÕÚÇ][A-ZÁÂÃÉÊÍÓÔÕÚÇ0-9 \/,.\-]{3,}\]\s*$/.test(c)) sobrou.push(id + "/" + pr.id);
        assert(T.promptCopyText(b, "algo") === b, id + "/" + pr.id + ": com o campo preenchido a copia mudou o corpo");
      });
    });
  } finally { S.niche = prevN; }
  assert(sobrou.length === 0, "copia ainda leva o marcador vazio: " + sobrou.slice(0, 6).join(", "));
  assert(com >= 50, "a copia sem marcador alcancou poucos prompts (" + com + "): o padrao do marcador mudou?");
  assert(/promptCopyText\(/.test(T.renderPrompts.toString()), "o botao de copiar nao usa promptCopyText");
  const eng = (T.NICHES.game.topbar || []).find(f => f.id === "engineSel");
  assert(eng && eng.panel !== "modal", "o Engine do jogo ainda mora no modal");
  // wo0191 (D-192): a wo0190 tinha lido o pedido ao contrario. O seletor fica na barra de cima do Custom (e so dele);
  // na escolha de nicho, cada nicho salvo vira um card ao lado do Custom, tracejado e com o selo «salvo».
  assert(/STATE\.niche === "custom" \? savedNichesShortcutHTML\(\)/.test(T.renderTopbar.toString()), "o seletor de nichos salvos nao esta na barra de cima do Custom (ou aparece fora dele)");
  assert(/savedPresetCardsHTML\(\)/.test(T.renderNicheCards.toString()) && html.indexOf('id="ng-custom-saved"') < 0, "a escolha de nicho nao desenha os cards dos nichos salvos (ou ainda tem o seletor)");
  const LS = T.localStorage, antes = LS.getItem(T.LS_PRESETS);
  try {
    LS.setItem(T.LS_PRESETS, JSON.stringify([{ name: "teste-a", label: "Teste A", contextFiles: [{}, {}], behaviors: [] }, { name: "teste-b", label: "Teste B" }]));
    const cards = T.savedPresetCardsHTML();
    assert((cards.match(/class="ncard saved/g) || []).length === 2 && /data-preset="teste-a"/.test(cards) && /data-preset="teste-b"/.test(cards) && />salvo</.test(cards), "os cards dos nichos salvos nao saem um por preset, tracejados e com o selo");
    LS.setItem(T.LS_PRESETS, "[]");
    assert(T.savedPresetCardsHTML() === "", "sem nicho salvo, a escolha de nicho ainda desenha card");
  } finally { if(antes === null) LS.removeItem(T.LS_PRESETS); else LS.setItem(T.LS_PRESETS, antes); }
  return "ok (a copia sem o marcador em " + com + " prompts; o CSS da rolagem; o Engine na barra; o seletor na barra do Custom e os cards dos nichos salvos ao lado dele)";
});

// wo0192 (D-193, analise 261119 da interface, WO B): o que recolhe. Roda no DOM do jsdom: o prompt recolhido com a
// linha «quando usar» e o campo a vista, o indice lateral que leva e copia, e os blocos das Instrucoes com a contagem.
check("C130 a interface, WO B (wo0192, D-193): os prompts recolhidos com o «quando usar» e o campo a vista, o campo que cresce ate 5 linhas, o indice que leva e copia, e os blocos das Instrucoes recolhidos com a contagem", () => {
  const D = T.document; const S = T.STATE; const prevN = S.niche;
  const host = D.createElement("div"); host.id = "prompt-cards"; D.body.appendChild(host);
  let vistos = 0;
  try {
    ["dev", "narrative", "custom"].forEach(id => {
      S.niche = id; const n = T.normNiche(T.NICHES[id]);
      const all = [...T.PROMPTS_BASE, ...(n.promptsExtra || [])];
      T.renderPrompts(n);
      const cards = host.querySelectorAll(".pcard");
      assert(cards.length === all.length, id + ": " + cards.length + " cards para " + all.length + " prompts");
      cards.forEach(c => {
        assert(c.classList.contains("closed"), id + "/" + c.dataset.pid + ": o prompt nao vem recolhido");
        assert(c.querySelector(".pwhen") && c.querySelector("[data-cp]") && c.querySelector("[data-toggle]"), id + "/" + c.dataset.pid + ": faltou o «quando usar», o copiar ou o abrir");
        const ta = c.querySelector("textarea[data-fill]");
        if(ta) assert(ta.getAttribute("rows") === "1", id + "/" + c.dataset.pid + ": o campo nao comeca com uma linha");
      });
      const ix = host.querySelectorAll(".pindex [data-goto]");
      assert(ix.length === all.length, id + ": o indice tem " + ix.length + " de " + all.length + " prompts");
      const c0 = cards[0]; c0.querySelector("[data-toggle]").click();
      assert(!c0.classList.contains("closed"), id + ": o abrir nao abriu o prompt");
      ix[0].click();
      assert(/copiado/.test(ix[0].textContent), id + ": o indice nao avisou «copiado»");
      // wo0193 (D-194): o botao do cabecalho antes do copiar, longe dele; a faixa de baixo; o comeco do corpo abre
      cards.forEach(c => {
        const kids = Array.from(c.querySelector(".ph").children);
        const it = kids.indexOf(c.querySelector("[data-toggle]")), ic = kids.indexOf(c.querySelector("[data-cp]"));
        assert(it > -1 && it < ic && /margin-left:\s*auto/.test(c.querySelector("[data-cp]").getAttribute("style") || ""), id + "/" + c.dataset.pid + ": o abrir nao fica a esquerda, longe do copiar");
        assert(c.querySelector("[data-foot]"), id + "/" + c.dataset.pid + ": faltou a faixa de baixo");
      });
      const c1 = cards[1], foot = c1.querySelector("[data-foot]");
      foot.click(); assert(!c1.classList.contains("closed") && foot.getAttribute("aria-expanded") === "true", id + ": a faixa de baixo nao abriu");
      foot.click(); assert(c1.classList.contains("closed") && c1.querySelector("[data-toggle]").getAttribute("aria-expanded") === "false", id + ": a faixa de baixo nao recolheu, ou o botao de cima ficou fora de sincronia");
      c1.querySelector("[data-body]").click(); assert(!c1.classList.contains("closed"), id + ": o clique no comeco do corpo nao abriu");
      c1.querySelector("[data-body]").click(); assert(!c1.classList.contains("closed"), id + ": o clique no corpo aberto recolheu (atrapalha selecionar o texto)");
      vistos++;
    });
    const tb = D.createElement("div"); tb.className = "topbar"; D.body.appendChild(tb);
    T.vigiarTopo(tb);
    assert(D.documentElement.style.getPropertyValue("--topo") === "84px", "a barra de cima nao virou a variavel --topo");
    tb.remove();
    assert(T.PFILL_MAX_LINHAS === 5 && /PFILL_MAX_LINHAS/.test(T.autoGrowFill.toString()), "o campo nao tem o limite de 5 linhas");
    // os blocos das Instrucoes, num DOM sintetico com a forma do construtor
    const box = D.createElement("div"); box.className = "controls";
    box.innerHTML = '<div class="group"><div class="glabel">Comportamento</div><div id="g-behaviors"><label><input type="checkbox" checked></label><label><input type="checkbox" checked></label><label><input type="checkbox"></label></div></div>'
      + '<div class="group"><div class="glabel">Regras adicionais</div><textarea></textarea></div>';
    D.body.appendChild(box);
    T.enhanceCollapsibleGroups(box);
    const gs = box.querySelectorAll(".group.collap");
    assert(gs.length === 2 && gs[0].classList.contains("closed") && gs[1].classList.contains("closed"), "os blocos nao vem recolhidos");
    assert(/2 de 3 marcados/.test(gs[0].querySelector(".gcount").textContent) && /vazio/.test(gs[1].querySelector(".gcount").textContent), "a contagem do cabecalho nao diz o que esta marcado");
    box.querySelector("[data-collap-all]").click();
    assert(!gs[0].classList.contains("closed") && !gs[1].classList.contains("closed"), "o abrir tudo nao abriu");
    T.enhanceCollapsibleGroups(box);
    assert(!gs[0].classList.contains("closed") && !gs[1].classList.contains("closed"), "o abrir tudo nao sobreviveu ao re-render (a chave dos blocos sem id)");
    gs[0].querySelector(".glabel").click();
    assert(gs[0].classList.contains("closed"), "o clique no cabecalho nao recolheu o bloco");
    box.remove();
  } finally { S.niche = prevN; host.remove(); }
  return "ok (" + vistos + " nichos com os prompts recolhidos, o abrir longe do copiar, a faixa de baixo e o indice; a --topo; o campo ate 5 linhas; os blocos com a contagem e o abrir tudo)";
});

// wo0194 (D-195): o titulo das Instrucoes mora na coluna dos blocos, o preview sobe ao lado dele e fica inteiro na tela,
// abaixo da barra de cima. Roda no DOM da pagina carregada (o titulo e o CSS) e no construtor de verdade (o «abrir tudo»).
check("C131 as Instrucoes, o layout (wo0194, D-195; o respiro do sticky, wo0195, D-196; o topo, wo0198, D-198): o titulo na coluna dos blocos, o preview sticky com a altura da tela abaixo da barra (--topo), e o «abrir tudo» depois do titulo", () => {
  const P = new JSDOM(fs.readFileSync(path, "utf8")).window.document;  // a pagina como sai, sem rodar o script
  const v = P.getElementById("v-instrucoes");
  assert(v, "faltou a vista das Instrucoes");
  const ctl = v.querySelector(".builder > .controls");
  const cab = ctl && ctl.firstElementChild;
  assert(cab && cab.classList.contains("bhead") && cab.querySelector("h1.page") && cab.querySelector(".lede"), "o titulo e o texto das Instrucoes nao abrem a coluna dos blocos");
  assert(!Array.from(v.children).some(x => x.matches && x.matches("h1.page, p.lede")), "o titulo ainda ocupa a largura toda acima do construtor");
  const css = Array.from(P.querySelectorAll("style")).map(s => s.textContent).join("\n");
  const out = (css.match(/\.out\{position:sticky;[^}]*\}/) || [""])[0];
  assert(/top:calc\(var\(--topo/.test(out) && /height:calc\(100vh - var\(--topo/.test(out), "o preview nao para abaixo da barra de cima ou nao tem a altura da tela: " + out.slice(0, 120));
  // wo0195 (D-196): o sticky nao sai da caixa. No fim da rolagem, o topo do preview fica em --topo + 28 - (respiro abaixo
  // do construtor); para nao subir alem do --topo + 14, o respiro da vista nao pode passar de 14px.
  const resp = css.match(/#v-instrucoes\{padding-top:(\d+)px;padding-bottom:(\d+)px\}/);
  assert(resp && Number(resp[2]) <= 14, "o respiro abaixo do construtor passa da folga do sticky: no fim da rolagem a barra cobre o topo do preview");
  // wo0198 (D-198): em cima vale o mesmo. O preview tem a altura da tela menos a barra e 28px; se o topo e o fundo da vista
  // somam mais de 28px (e o construtor tem margem propria), a pagina rola a toa (a margenzinha: 38 + 20 + 14 - 28 = 44px).
  assert(Number(resp[1]) + Number(resp[2]) <= 28 && /#v-instrucoes \.builder\{margin-top:0\}/.test(css), "o topo da vista das Instrucoes passa da folga do sticky: a pagina rola a toa (a margenzinha)");
  const D = T.document; const box = D.createElement("div"); box.className = "controls"; box.innerHTML = ctl.innerHTML; D.body.appendChild(box);
  try {
    T.enhanceCollapsibleGroups(box);
    const bar = box.querySelector(".collap-bar");
    assert(bar && bar.previousElementSibling === box.querySelector(".bhead"), "o «abrir tudo» nao vem logo depois do titulo");
  } finally { box.remove(); }
  return "ok (o titulo na coluna, o preview com top e altura pela --topo, o abrir tudo depois do titulo)";
});

check("C132 os nomes dos zips com o nicho, a linha revogada cacada pelo comportamento, a resposta do PROTOTIPOS e o indice dos prompts legivel (wo0197, D-197, i-N103)", () => {
  const S = T.STATE; const prev = S.workmode;
  try {
    const game = T.normNiche(T.NICHES.game), dev = T.normNiche(T.NICHES.dev);
    // (a) i-N103 item 3: sem o nome do projeto, o zip diz o nicho e a versao; o pacote de update traz o nicho e nao o projeto
    assert(T.structuredZipName(game, "projeto") === "projeto-game-v" + T.KIT_VERSION + ".zip", "sem o nome do projeto, o zip nao diz o nicho e a versao: " + T.structuredZipName(game, "projeto"));
    assert(T.structuredZipName(game, "hey-mother") === "hey-mother.zip", "com o nome do projeto, o zip deixou de ser so o nome");
    const pasta = T.updatePackFolder(game);
    assert(/^\d{6}-kcm-update-game-v\d+\.\d+\.\d+$/.test(pasta), "a pasta do pacote de update nao traz o nicho: " + pasta);
    // (b) i-N103 item 1: a linha revogada se caca pelo comportamento, no manifesto, no prompt e no GUIA
    S.workmode = {codeMode:"yes", asuMode:"", groupMode:"no", mountMode:""};
    const man = T.buildUpdatePack(dev).manifest, up = T.buildUpdatePrompt(dev), guia = T.buildGuiaKit(dev);
    assert(man.indexOf("**Cace o") > -1 && man.indexOf("comportamento, nao a frase:**") > -1, "o manifesto abre a secao das linhas revogadas mandando procurar a frase");
    assert(man.indexOf("| Como o kit dizia (ponto de partida) | Por que saiu (o comportamento a cacar) |") > -1 && man.indexOf("| Texto a procurar |") < 0, "a tabela das linhas revogadas ainda diz «Texto a procurar»");
    assert(man.indexOf("o PISO da varredura, nao a varredura") > -1, "a receita do grep nao diz que ele so acha quem copiou a frase");
    assert(up.indexOf("Cace cada uma pelo COMPORTAMENTO") > -1 && up.indexOf("Procure cada uma — no CEREBRO") < 0, "o prompt do update manda procurar cada linha revogada pela frase");
    assert(guia.indexOf("Cace cada uma pelo comportamento que a coluna «Por que saiu» descreve") > -1 && guia.indexOf("Procure cada texto listado") < 0, "o GUIA manda procurar cada texto listado");
    // (c) i-N103 item 2: o PROTOTIPOS so para quem ainda escolhe o jogo
    const lin = T.buildUpdatePack(game).manifest.split("\n").find(l => l.indexOf("`meta/PROTOTIPOS.md`") > -1);
    assert(lin && lin.indexOf("so se o jogo AINDA nao foi escolhido") > -1 && lin.indexOf("PRODUCAO.md") > -1 && lin.split("|").length === 7, "a resposta esperada do PROTOTIPOS nao traz a condicao: " + (lin || "linha ausente").slice(0, 160));
    // (d) nota do dono 261120-1425: o indice dos prompts maior, e a letra do prompt num selo grande e grosso
    const P = new JSDOM(fs.readFileSync(path, "utf8")).window.document;
    const css = Array.from(P.querySelectorAll("style")).map(s => s.textContent).join("\n");
    const regra = sel => (css.match(new RegExp("\\" + sel + "\\{[^}]*\\}")) || [""])[0];
    const px = (r, prop) => { const m = r.match(new RegExp("(?:^|[;{])" + prop + ":([\\d.]+)px")); return m ? Number(m[1]) : 0; };
    const fw = r => { const m = r.match(/font-weight:(\d+)/); return m ? Number(m[1]) : 400; };
    assert(/minmax\(0,1fr\) 280px/.test(regra(".pwrap")), "a coluna do indice nao tem 280px: " + regra(".pwrap"));
    const pix = regra(".pix"), b = (css.match(/\.pix b\{[^}]*\}/) || [""])[0];
    assert(px(pix, "font-size") >= 13.5 && fw(pix) >= 500 && /color:var\(--ink\)/.test(pix), "o nome no indice nao ficou maior, mais grosso e com mais contraste: " + pix);
    assert(px(b, "font-size") >= 14 && fw(b) >= 700 && /border:/.test(b), "a letra do prompt nao esta num selo grande e grosso: " + b);
    return "ok (projeto-game-v" + T.KIT_VERSION + ".zip, " + pasta + ", o comportamento nas tres superficies, o PROTOTIPOS condicional, o indice 280px com a letra em selo)";
  } finally { S.workmode = prev; }
});

check("C133 cada aba lembra a propria rolagem, so no nicho atual e so na memoria da pagina (wo0198, D-198)", () => {
  // o jsdom nao rola: a prova troca o elemento de rolagem por um objeto que guarda o scrollTop
  const D = T.document, fake = { scrollTop: 0 };
  const vis0 = D.querySelector(".view.on"), nicho0 = T.STATE.niche;
  // o harness roda o script num documento vazio: as duas abas da prova nascem aqui e saem no fim
  const criadas = ["instrucoes", "prompts"].filter(v => !D.getElementById("v-" + v)).map(v => {
    const s = D.createElement("section"); s.className = "view"; s.id = "v-" + v; D.body.appendChild(s); return s; });
  Object.defineProperty(D, "scrollingElement", { configurable: true, get: () => fake });
  try {
    T.rolagemDoNicho("__teste_a");
    T.setView("instrucoes"); fake.scrollTop = 500;
    T.setView("prompts");
    assert(fake.scrollTop === 0, "a aba nova herdou a rolagem da anterior: " + fake.scrollTop);
    fake.scrollTop = 1200;
    T.setView("instrucoes");
    assert(fake.scrollTop === 500, "as Instrucoes nao voltaram onde estavam: " + fake.scrollTop);
    T.setView("prompts");
    assert(fake.scrollTop === 1200, "os Prompts nao voltaram onde estavam: " + fake.scrollTop);
    T.rolagemDoNicho("__teste_b");
    assert(fake.scrollTop === 0, "trocar de nicho nao voltou ao topo");
    T.setView("instrucoes");
    assert(fake.scrollTop === 0, "a rolagem de um nicho passou para outro: " + fake.scrollTop);
    const fonte = fs.readFileSync(path, "utf8");
    assert(/rolagemDoNicho\(id\);/.test(fonte), "o setNiche nao zera a rolagem ao trocar de nicho");
    assert(!/localStorage[^\n]{0,120}ROLAGEM|ROLAGEM[^\n]{0,120}localStorage/.test(fonte), "a rolagem foi para o localStorage: ela volta ao topo ao recarregar, de proposito");
  } finally {
    delete D.scrollingElement;
    criadas.forEach(s => s.remove());
    T.rolagemDoNicho(nicho0);
    if(vis0) T.setView(vis0.id.replace(/^v-/, ""));
  }
  return "ok (cada aba volta onde estava; a aba nova abre no topo; trocar de nicho zera; nada no localStorage)";
});

check("C134 o update olha o painel e o perfil, e o kit do Code indica o /doctor prompt-audit (wo0202, D-200, i-N106, i-N100)", () => {
  const S = T.STATE, prevW = S.workmode, prevTb = S.topbar, prevBd = S.builder, prevN = S.niche, prevOs = T.OSENV.value;
  try {
    S.workmode = {codeMode:"yes", asuMode:"", groupMode:"no", mountMode:""};
    // (1) o perfil no manifesto: barra (o Engine do jogo), bloco do nicho (a modalidade da carreira) e o SO
    S.niche = "game"; S.topbar = { project: "farmeryan", engineSel: "Godot" }; S.builder = {}; T.OSENV.value = "win-ps";
    const game = T.normNiche(T.NICHES.game), man = T.buildUpdatePack(game).manifest;
    assert(man.indexOf("## Perfil com que o pacote foi gerado") > -1, "o manifesto nao carimba o perfil com que o pacote foi gerado");
    assert(man.indexOf("| Jogo | farmeryan |") > -1 && man.indexOf("| Engine | Godot |") > -1, "o perfil nao traz os campos da barra de cima");
    assert(man.indexOf("| Sistema operacional | Windows (PowerShell) |") > -1, "o perfil nao traz o sistema operacional");
    assert(man.indexOf("**E pergunta ao dono, no") > -1, "o manifesto nao diz o que fazer com campo diferente");  // wo0209 (D-203): no inventario, nao antes
    const linhas = man.split("\n").filter(l => /^\| `/.test(l));
    assert(linhas.length === T.buildUpdatePack(game).files.length, "o perfil baguncou a tabela de arquivos do manifesto");
    S.niche = "career"; S.topbar = {}; S.builder = { modality: "hybrid" };
    const car = T.buildUpdatePack(T.normNiche(T.NICHES.career)).manifest;
    assert(car.indexOf("| Modalidade aceita | Híbrido |") > -1, "o perfil nao traz o bloco do nicho (a modalidade da Carreira)");
    // (2) o painel no prompt do update e no GUIA
    const up = T.buildUpdatePrompt(game), guia = T.buildGuiaKit(game);
    assert(up.indexOf("**O painel tambem e superficie.**") > -1 && up.indexOf("so fecha quando eu recolar o `INSTRUCOES-DO-PROJETO.md` fundido no painel") > -1, "o prompt do update nao olha o painel");
    assert(up.indexOf("**Primeiro, a versao:**") < up.indexOf("**O painel tambem e superficie.**") && up.indexOf("**O painel tambem e superficie.**") < up.indexOf("**Antes de comparar qualquer coisa:**"), "o painel nao vem entre a versao e a comparacao");
    assert(up.indexOf("3. **Perfil com que o pacote foi gerado.**") > -1 && up.indexOf("Comece pelas tres secoes do manifesto") > -1 && up.indexOf("Comece pelas duas secoes") < 0, "o prompt nao manda comparar o perfil");
    assert(guia.indexOf("**O painel e o perfil, que nenhum arquivo mostra.**") > -1, "o GUIA nao fala do painel e do perfil");
    // (3) o /doctor prompt-audit no CLAUDE.md do kit do Code
    const k = T.buildCodeKitFiles();
    assert(k.claudeMd.indexOf("`/doctor prompt-audit .`") > -1 && k.claudeMd.indexOf("Ele não lê o `meta/CEREBRO.md` nem o `meta/GUIA-DO-KIT.md`") > -1, "o kit do Code nao indica o /doctor prompt-audit, ou nao diz o que ele nao cobre");
    return "ok (o perfil: barra, bloco do nicho e SO; o painel no prompt e no GUIA; o /doctor prompt-audit no CLAUDE.md)";
  } finally { S.workmode = prevW; S.topbar = prevTb; S.builder = prevBd; S.niche = prevN; T.OSENV.value = prevOs; }
});

check("C135 o radio nao tocado nasce sem marca e o perfil diz (nao escolhido) (wo0204, D-201, i-N107)", () => {
  const S = T.STATE, D = T.document, prevW = S.workmode, prevTb = S.topbar, prevBd = S.builder, prevN = S.niche;
  // o documento do harness e vazio: o bloco do nicho nasce aqui e sai no fim
  let host = D.getElementById("g-builder-section"), criado = null;
  if(!host){ criado = host = D.createElement("div"); host.id = "g-builder-section"; D.body.appendChild(host); }
  try {
    S.workmode = {codeMode:"yes", asuMode:"", groupMode:"no", mountMode:""};
    const game = T.normNiche(T.NICHES.game);
    S.niche = "game"; S.topbar = { project: "farmeryan" };
    // (1) a tela: sem escolha, nenhum radio marcado; com escolha, so o escolhido
    S.builder = {};
    T.renderBuilderSection(game);
    assert(host.querySelectorAll("[data-radio]").length > 0, "o bloco do jogo nao tem radio");
    const marcados = Array.from(host.querySelectorAll("[data-radio].on")).map(b => b.dataset.radio + "=" + b.dataset.val);
    assert(marcados.length === 0, "radio nao tocado nasceu marcado: " + marcados.join(", "));
    S.builder = { scope: "medium" };
    T.renderBuilderSection(game);
    const on = Array.from(host.querySelectorAll("[data-radio].on")).map(b => b.dataset.radio + "=" + b.dataset.val);
    assert(on.length === 1 && on[0] === "scope=medium", "a escolha nao aparece marcada, ou marcou outra: " + on.join(", "));
    // (2) o perfil do pacote: o nao escolhido diz que nao foi escolhido, e o texto gerado tambem nao o traz
    S.builder = {};
    const p0 = T.perfilDoPacote(game).map(r => r.join(" = "));
    assert(p0.indexOf("Escopo realista = (nao escolhido)") > -1 && p0.indexOf("Equipe = (nao escolhido)") > -1, "o perfil carimba a primeira opcao como escolhida: " + p0.join(" | "));
    const man0 = T.buildUpdatePack(game).manifest;
    assert(man0.indexOf("| Escopo realista | (nao escolhido) |") > -1 && man0.indexOf("`(nao escolhido)`: o dono nao marcou o campo ao gerar") > -1, "o manifesto nao explica o (nao escolhido)");
    assert(T.buildInstr(game).indexOf("Game jam") < 0, "o radio nao tocado entrou nas Instrucoes");
    S.builder = { scope: "medium", team: "solo" };
    const man1 = T.buildUpdatePack(game).manifest;
    assert(man1.indexOf("| Escopo realista | Médio (meses/1 ano) |") > -1 && man1.indexOf("`(nao escolhido)`:") < 0, "com tudo escolhido, o perfil nao traz o valor ou ainda explica o nao escolhido");
    // (3) o nome no upload com subpasta: o companion avisa, o jogo nao
    assert(man1.indexOf("Alguns nomes no upload tem subpasta") < 0, "o aviso da subpasta saiu num pacote sem subpasta");
    S.niche = "companion"; S.builder = {};
    const comp = T.buildUpdatePack(T.normNiche(T.NICHES.companion)).manifest;
    assert(/Alguns nomes no upload tem subpasta \(`[^`]*\/[^`]*`\)/.test(comp), "o companion nao avisa que o nome no upload tem subpasta");
    return "ok (a tela sem marca e com a escolha; o perfil (nao escolhido) e explicado; as Instrucoes sem o padrao; a subpasta so no companion)";
  } finally {
    if(criado) criado.remove(); else host.innerHTML = "";
    S.workmode = prevW; S.topbar = prevTb; S.builder = prevBd; S.niche = prevN;
  }
});

check("C136 o recolher sobrevive ao bloco que se reescreve: as Convencoes e o bloco do nicho (wo0207, D-202)", () => {
  const S = T.STATE, D = T.document, prevN = S.niche, prevBd = S.builder;
  assert(!D.getElementById("g-conventions") && !D.getElementById("g-builder-section"), "o documento do harness ja tem os blocos: a prova acharia outros");
  // o construtor de verdade tem esta forma: .builder > .controls > .group (o Comportamento, o bloco do nicho, as Convencoes)
  const wrap = D.createElement("div"); wrap.className = "builder";
  wrap.innerHTML = '<div class="controls"><div class="group"><div class="glabel">Comportamento</div><div id="g-behaviors"></div></div>'
    + '<div class="group" id="g-builder-section"></div><div class="group" id="g-conventions"></div></div>';
  D.body.appendChild(wrap);
  const tit = g => g.querySelector(":scope > .glabel");
  try {
    const game = T.normNiche(T.NICHES.game), pixel = T.normNiche(T.NICHES.pixel);
    S.niche = "game"; S.builder = {};
    T.renderBuilderSection(game);
    T.renderConventionsBlock(game);  // o setNiche pinta as Convencoes depois do renderBuilder
    const conv = D.getElementById("g-conventions"), bs = D.getElementById("g-builder-section");
    assert(conv.classList.contains("collap") && conv.classList.contains("closed"), "as Convencoes nao entraram no recolher");
    tit(conv).click();
    assert(!conv.classList.contains("closed"), "o clique nao abriu as Convencoes");
    T.renderConventionsBlock(pixel);  // a troca de nicho reescreve o bloco
    tit(conv).click();
    assert(conv.classList.contains("closed"), "depois de trocar de nicho, o clique nas Convencoes nao responde");
    tit(bs).click();
    assert(!bs.classList.contains("closed"), "o clique nao abriu o bloco do nicho");
    S.builder = { scope: "medium" }; T.renderBuilderSection(game);  // o que o clique num chip faz
    const c = bs.querySelector(":scope > .glabel .gcount");
    assert(c && /1 escolhido/.test(c.textContent), "a contagem do bloco do nicho sumiu depois do re-render");
    tit(bs).click();
    assert(bs.classList.contains("closed"), "depois do re-render, o clique no bloco do nicho nao responde");
    tit(bs).click();
    assert(!bs.classList.contains("closed"), "um clique alternou duas vezes: o ouvinte duplicou");
    return "ok (as Convencoes recolhem e voltam a responder depois da troca de nicho; o bloco do nicho responde e conta depois do clique num chip; um clique, uma troca)";
  } finally { wrap.remove(); S.niche = prevN; S.builder = prevBd; }
});

check("C137 o update enxuto: as revogadas filtradas pela versao, o perfil sem parada por campo vazio, o vazio avisado na tela, e as tres contradicoes do kit (wo0209, D-203)", () => {
  const S = T.STATE, D = T.document, prevW = S.workmode, prevTb = S.topbar, prevBd = S.builder, prevN = S.niche, prevOs = T.OSENV.value;
  let p = D.getElementById("upd-modes"), criado = null;
  if(!p){ criado = p = D.createElement("p"); p.id = "upd-modes"; D.body.appendChild(p); }
  try {
    S.workmode = {codeMode:"yes", asuMode:"", groupMode:"no", mountMode:""};
    // (1) o filtro das revogadas: a comparacao de versao e a mais nova da tabela
    assert(T.verMaior("1.135.0", "1.106.0") && !T.verMaior("1.106.0", "1.106.0") && T.verMaior("1.10.0", "1.9.9") && !T.verMaior("1.90.0", "1.104.0"), "a comparacao de versao erra (numerica, nao de texto)");
    const mais = T.revogadaMaisNova();
    assert(T.REVOCATIONS.every(r => !T.verMaior(r.desde, mais)) && T.REVOCATIONS.some(r => r.desde === mais), "a mais nova da tabela nao e a mais nova: " + mais);
    S.niche = "game"; S.topbar = {}; S.builder = {}; T.OSENV.value = "";
    const game = T.normNiche(T.NICHES.game), man = T.buildUpdatePack(game).manifest, up = T.buildUpdatePrompt(game);
    const iFiltro = man.indexOf("**Primeiro, filtre pela versao"), iTabela = man.indexOf("| Apagada desde |");
    assert(iFiltro > -1 && iFiltro < iTabela && man.indexOf("A mais nova desta tabela e a v" + mais + ": projeto na v" + mais + " ou") > -1, "o manifesto nao manda filtrar as revogadas pela versao antes da tabela");
    assert(up.indexOf("1. **Secao «Linhas revogadas» — primeiro, filtre pela versao.**") > -1 && up.indexOf("projeto na v" + mais + " ou depois pula a secao inteira") > -1, "o prompt do update nao filtra as revogadas pela versao");
    // (2) o perfil: vazio e transplante sem pergunta; preenchido e diferente e pergunta no inventario
    assert(man.indexOf("**Vale o do projeto, por transplante,") > -1 && man.indexOf("**E pergunta ao dono, no") > -1, "o manifesto nao separa o campo vazio do preenchido e diferente");
    assert(man.indexOf("Campo diferente e pergunta ao dono ANTES") < 0 && man.indexOf("O remedio de um campo") < 0 && up.indexOf("pergunta para mim antes de fundir") < 0, "a parada antiga do perfil continua no manifesto ou no prompt");
    assert(up.indexOf("campo **vazio** (`(vazio)`, `(nao escolhido)`, `(nao informado)`) vale o do projeto") > -1, "o prompt nao diz que o campo vazio vale o do projeto");
    assert(T.buildGuiaKit(game).indexOf("campo vazio vale o do projeto, por transplante, sem pergunta") > -1, "o GUIA ainda manda parar no perfil");
    // (3) a tela avisa o vazio antes de baixar, e so o vazio
    T.renderUpdateDialog();
    assert(/Vazios no formulário: <b>[^<]*Escopo realista[^<]*Sistema operacional/.test(p.innerHTML), "a tela nao avisa os campos vazios: " + p.innerHTML.slice(0, 200));
    S.builder = { scope: "medium" }; T.OSENV.value = "win-ps"; T.renderUpdateDialog();
    assert(!/Escopo realista/.test(p.innerHTML) && !/Sistema operacional/.test(p.innerHTML), "a tela avisa campo que esta preenchido");
    // (4) as tres contradicoes do kit
    const k = T.buildCodeKitFiles();
    [["apply-wo", k.applyWo], ["wrap", k.wrap]].forEach(([nome, txt]) => {
      assert(txt.indexOf("proxima sessao") < 0 && txt.indexOf("ve a sessao terminar") < 0 && txt.indexOf("bloco da sessão anterior") < 0, "a skill " + nome + " ainda manda com «sessao» (a revogada da v1.106.0)");
    });
    assert(k.wrap.indexOf("append, não reescreva") < 0 && k.wrap.indexOf("rolante: o que se resolveu sai") > -1, "a wrap ainda manda append no STATUS, que o CEREBRO diz rolante");
    assert(k.claudeMd.indexOf("append-only** pelo Code (STATUS") < 0, "o CLAUDE.md ainda diz que o STATUS e append-only");
    assert(k.claudeMd.indexOf("Feche com um **menu numerado**") < 0 && /Feche com o \*\*menu de opções pela ferramenta `AskUserQuestion`\*\*/.test(k.claudeMd), "o CLAUDE.md manda menu numerado e as skills mandam AskUserQuestion");
    return "ok (revogadas filtradas a partir da v" + mais + "; o vazio transplanta e o diferente pergunta no inventario; a tela avisa so o vazio; o kit sem as tres contradicoes)";
  } finally { if(criado) criado.remove(); S.workmode = prevW; S.topbar = prevTb; S.builder = prevBd; S.niche = prevN; T.OSENV.value = prevOs; }
});

// wo0210 (D-204, i-N99 WO B): o teto da base do CEREBRO, calibrado no resultado desta WO. Subir o teto e decisao escrita
// (uma D-NNN que diga quanto e por que); toda WO de kit declara quanto a base mudou.
const CEREBRO_TETO_BASE = 72500;   // o custom padrao no canal pasta, sem modo: 71.402 bytes na v1.164.0
const CEREBRO_TETO_MAX  = 94000;   // a pior configuracao (19 nichos x pasta/mount x Code sim/nao): 92.656 bytes na v1.164.0
check("C138 o enxugamento, WO B: o «como» da Analise e do Refino no GUIA, a regra e o gatilho no CEREBRO, e o teto da base (wo0210, D-204)", () => {
  const S = T.STATE, prevW = S.workmode, prevN = S.niche, prevTb = S.topbar, prevBd = S.builder;
  const COMO_ANALISE = ["- **O que tem dentro:**", "- **Meça antes de propor.**", "- **Risco que se confere por comando", "- **A análise não decide nem abre trabalho", "- **Abandonar no meio é desfecho legítimo.**", "- **Se este projeto já escreve documentos desse tipo", "- **Modelo:** o pacote de atualização"];
  const COMO_REFINO = ["- **Você decide o que merece texto integral.**", "- **Atrito sem solução local vira feedback ao kit.**", "- **Personalização genérica migra para os meta/.**", "- **Corte o que não se aplica.**", "- **Especialize o que se aplica.**", "- **Não confunda encurtar com esquecer.**", "- **Não inche.**", "- **Princípio sem gatilho não dispara", "- **Sincronia com o CEREBRO.**", "- **Uma regra por linha, verbo no imperativo"];
  const FICA = ["- **Antes de escrever, dois testes baratos.**", "- **Onde:**", "**Funil:**", "- **Gatilho concreto, além do «não-trivial»:**", "- **É dever seu, não meu pedido.**", "- **Teto:**", "- **Teto por configuração.**", "- **Registre:**"];
  const secao = (X, t) => { const i = X.indexOf("\n## " + t), j = X.indexOf("\n## ", i + 4); return i < 0 ? "" : X.slice(i, j < 0 ? X.length : j); };
  let maior = [0, ""], base = 0;
  try {
    [["pasta", {mountMode:"", codeMode:""}], ["pasta+Code", {mountMode:"", codeMode:"yes"}], ["mount", {mountMode:"yes", codeMode:""}], ["mount+Code", {mountMode:"yes", codeMode:"yes"}]].forEach(([cfg, w]) => {
      Object.keys(T.NICHES).forEach(id => {
        S.workmode = Object.assign({groupMode:"no", asuMode:""}, w); S.niche = id; S.topbar = {}; S.builder = {};
        const n = T.normNiche(T.NICHES[id]), C = T.buildClaudeMd(n), G = T.buildGuiaKit(n);
        const ca = secao(C, "Análise antes do compromisso"), cr = secao(C, "Refino das Instruções do Projeto");
        const ga = secao(G, "Análise antes do compromisso — como escrever"), gr = secao(G, "Refino das Instruções — como refinar");
        assert(ca && cr && ga && gr, id + "/" + cfg + ": falta uma das quatro secoes (as duas do CEREBRO e as duas do GUIA)");
        COMO_ANALISE.forEach(b => assert(ga.indexOf(b) > -1 && C.indexOf(b) < 0, id + "/" + cfg + ": «" + b.slice(4, 40) + "» nao esta so no GUIA (sumiu, ou ficou nos dois)"));
        COMO_REFINO.forEach(b => assert(gr.indexOf(b) > -1 && C.indexOf(b) < 0, id + "/" + cfg + ": «" + b.slice(4, 40) + "» nao esta so no GUIA (sumiu, ou ficou nos dois)"));
        FICA.forEach(b => assert((ca + cr).indexOf(b) > -1, id + "/" + cfg + ": a regra ou o gatilho «" + b.slice(0, 40) + "» saiu do CEREBRO"));
        assert(ca.indexOf("seção «Análise antes do compromisso — como escrever»") > -1 && cr.indexOf("seção «Refino das Instruções — como refinar»") > -1, id + "/" + cfg + ": o CEREBRO nao aponta a secao do GUIA");
        assert(ca.indexOf("dois testes baratos") < ca.indexOf("Gatilho concreto"), id + "/" + cfg + ": o que estreita ficou depois do que alarga");
        const b = Buffer.byteLength(C, "utf8");
        if(id === "custom" && cfg === "pasta") base = b;
        if(b > maior[0]) maior = [b, id + "/" + cfg];
      });
    });
    S.workmode = {mountMode:"", codeMode:"yes", groupMode:"no", asuMode:""}; S.niche = "dev";
    const dev = T.normNiche(T.NICHES.dev), C = T.buildClaudeMd(dev), pack = T.buildUpdatePack(dev), up = T.buildUpdatePrompt(dev);
    assert(/No `GUIA-DO-KIT\.md`[^\n]*«Análise antes do compromisso — como escrever» · «Refino das Instruções — como refinar»/.test(C), "o indice do CEREBRO nao lista as duas secoes novas do GUIA");
    assert(pack.manifest.indexOf("desde a v1.164.0, tambem o «como» da «Analise antes do compromisso»") > -1 && up.indexOf("desde a v1.164.0 o «como» da Analise antes do compromisso e do Refino das Instrucoes") > -1, "o manifesto ou o prompt nao proibe o transplante de volta do «como» que saiu");
    assert(base > 0 && base <= CEREBRO_TETO_BASE, "a base do CEREBRO (custom padrao, pasta) passou o teto: " + base + " > " + CEREBRO_TETO_BASE + " — subir o teto e decisao escrita");
    assert(maior[0] <= CEREBRO_TETO_MAX, "a pior configuracao do CEREBRO passou o teto: " + maior[1] + " " + maior[0] + " > " + CEREBRO_TETO_MAX);
    return "ok (o «como» so no GUIA nos 19 nichos x 4 configuracoes; a regra e o gatilho no CEREBRO; base " + base + "/" + CEREBRO_TETO_BASE + "; pior " + maior[1] + " " + maior[0] + "/" + CEREBRO_TETO_MAX + ")";
  } finally { S.workmode = prevW; S.niche = prevN; S.topbar = prevTb; S.builder = prevBd; }
});

check("C139 o bloco de git para o usuario: um bloco so, um comando por linha (wo0211, D-205)", () => {
  const S = T.STATE, prevW = S.workmode, prevN = S.niche;
  try {
    ["dev", "narrative", "custom"].forEach(id => [{codeMode:""}, {codeMode:"yes"}].forEach(w => {
      S.workmode = Object.assign({mountMode:"", groupMode:"no", asuMode:""}, w); S.niche = id;
      const n = T.normNiche(T.NICHES[id]), C = T.buildClaudeMd(n), I = T.buildInstr(n), tag = id + "/Code " + (w.codeMode || "nao");
      assert(C.indexOf("**um bloco de código só, um comando por linha**") > -1 && C.indexOf("**Nunca três blocos separados**") > -1, tag + ": o CEREBRO nao manda o bloco unico");
      assert(C.indexOf("em TRÊS linhas separadas") < 0 && C.indexOf("prontas para colar uma a uma") < 0, tag + ": o CEREBRO ainda manda tres linhas para colar uma a uma");
      if(I.indexOf("**Commit:**") > -1) assert(I.indexOf("num bloco SÓ, um por linha") > -1 && I.indexOf("em bloco SEPARADO") < 0, tag + ": as Instrucoes ainda mandam o bloco separado");
    }));
    const casa = fs.readFileSync(require("path").join(require("path").dirname(path), "INSTRUCOES-DO-PROJETO.md"), "utf8");
    assert(casa.indexOf("num **bloco só, um comando por linha**") > -1 && casa.indexOf("em **bloco separado**") < 0, "as Instrucoes da casa ainda dizem bloco separado");
    return "ok (o CEREBRO e as Instrucoes de 3 nichos x Code sim/nao, e as da casa: um bloco so, um comando por linha)";
  } finally { S.workmode = prevW; S.niche = prevN; }
});

// wo0213 (D-206): as sobras do update, numa WO so — i-N109 itens 1 e 2, i-N108 item 2, i-N110 itens 1 e 6, i-N99 item 2.
check("C140 as sobras do update: painel no STATUS, citacoes conferidas, terminal duplo, ponte sem .claude/, projeto novo avisado, GUIA no painel de saida (wo0213, D-206)", () => {
  const S = T.STATE, prevW = S.workmode, prevN = S.niche, prevOs = T.OSENV.value, prevTab = S.outTab;
  const html = fs.readFileSync(path, "utf8");
  try {
    // (1) i-N108 item 2: o terminal duplo — a opcao, o rotulo e a regra de declarar o terminal em todo bloco
    assert(html.indexOf('<option value="win-both">') > -1 && T.OS_LABELS["win-both"] === "Windows (CMD e PowerShell)", "o campo de SO nao tem a opcao CMD e PowerShell");
    S.workmode = {mountMode:"", codeMode:"yes", groupMode:"no", asuMode:""}; S.niche = "narrative"; T.OSENV.value = "win-both";
    const nar = T.normNiche(T.NICHES.narrative), I = T.buildInstr(nar), C = T.buildClaudeMd(nar);
    // wo0220 (D-212) revoga o shell na 1a linha: o bloco so tem comandos que rodam iguais nos dois
    [I, C].forEach((X, k) => assert(X.indexOf("o shell não vai no bloco") > -1 && X.indexOf("REM CMD") < 0, (k ? "o CEREBRO" : "as Instrucoes") + " com CMD e PowerShell ainda mandam o shell na 1a linha do bloco (D-212)"));
    // (2) o prompt do update: o painel no STATUS, as citacoes, a ponte sem .claude/ (so com o Code)
    const up = T.buildUpdatePrompt(nar);
    assert(up.indexOf("a pendencia «colar as Instrucoes no painel» vai para o STATUS**") > -1, "o prompt nao manda a pendencia do painel para o STATUS (i-N109 item 2)");
    assert(up.indexOf("**Antes de fechar, confira as citacoes:**") > -1 && up.indexOf("**nasce agora, pela WO do merge, ou a citacao sai**") > -1, "o prompt nao confere as secoes citadas (i-N109 item 1)");
    // wo0224 (D-216): a saida continua; a frase mudou porque a recusa virou o padrao (i-N124)
    assert(up.indexOf("**O Code nao grava em `.claude/`**") > up.indexOf("ANTES de aplicar qualquer WO"), "o prompt com o Code nao da a saida para a ponte que nao grava em .claude/ (i-N110 item 1)");
    S.workmode = {mountMode:"", codeMode:"", groupMode:"no", asuMode:""};
    assert(T.buildUpdatePrompt(nar).indexOf("recusar gravar em `.claude/`") < 0, "sem o Code, o prompt fala da ponte e do .claude/");
    // (3) o GUIA: as mesmas duas regras, mais o zip sem manifesto
    const G = T.buildGuiaKit(nar);
    assert(G.indexOf("**a pendência «colar as Instruções no painel» fica no STATUS**") > -1, "o GUIA nao manda a pendencia do painel para o STATUS");
    assert(G.indexOf("**Antes de fechar, confira as citações:**") > -1, "o GUIA nao confere as secoes citadas");
    assert(G.indexOf("**Zip sem `_UPDATE-MANIFEST.md` não é update: é projeto novo**") > -1, "o GUIA nao separa o projeto novo do pacote de update (i-N110 item 6)");
    // (4) i-N110 item 6: o projeto novo avisa no README e no botao
    const rd = T.structuredReadme(nar, "obra", true, true);
    assert(rd.indexOf("**Se a pasta de destino ja tem `meta/`, pare:**") > -1 && rd.indexOf("**Se a pasta de destino") < rd.indexOf("## Estrutura"), "o README do projeto novo nao avisa, antes da estrutura, que projeto existente usa o pacote de update");
    assert(html.indexOf('title="Baixar projeto NOVO (pasta pronta para começar) — projeto que já existe usa o ↻"') > -1, "o botao do projeto novo nao diz que e para projeto novo");
    // (5) i-N99 item 2: o painel de saida mostra, copia e baixa o GUIA
    assert(html.indexOf('id="tab-guia" data-target="guia"') > -1 && T.OUT_TABS && T.OUT_TABS.guia, "o painel de saida nao tem a aba do GUIA");
    S.outTab = "guia";
    assert(T.outTabText(nar) === G && T.OUT_TABS.guia.arquivo(nar) === "GUIA-DO-KIT.md", "a aba do GUIA nao copia nem baixa o GUIA");
    S.outTab = "claude"; assert(T.outTabText(nar) === T.buildClaudeMd(nar), "a aba do CEREBRO mudou de texto");
    S.outTab = "instr";  assert(T.outTabText(nar) === T.buildInstr(nar) && T.OUT_TABS.instr.arquivo(nar) === "instrucoes-narrative.txt", "a aba das Instrucoes mudou de texto ou de nome");
    return "ok (o terminal duplo nas Instrucoes e no CEREBRO; o painel no STATUS e as citacoes no prompt e no GUIA; a ponte so com o Code; o projeto novo avisa no README e no botao; o GUIA na terceira aba)";
  } finally { S.workmode = prevW; S.niche = prevN; T.OSENV.value = prevOs; S.outTab = prevTab; }
});

// wo0215 (D-208, i-N113 e i-N112): o cd da pasta abre o bloco de comandos; a linha «Acao» do fecho manda o comando num bloco so dele.
check("C141 o cd da pasta abre o bloco de comandos, e o comando do Proximo vai num bloco so dele (wo0215, D-208)", () => {
  const S = T.STATE, prevW = S.workmode, prevN = S.niche;
  try {
    ["dev", "narrative", "pixel", "custom"].forEach(id => [{codeMode:""}, {codeMode:"yes"}].forEach(w => {
      S.workmode = Object.assign({mountMode:"", groupMode:"no", asuMode:""}, w); S.niche = id;
      const n = T.normNiche(T.NICHES[id]), C = T.buildClaudeMd(n), I = T.buildInstr(n), tag = id + "/Code " + (w.codeMode || "nao");
      assert(C.indexOf('cada linha com `git -C "<caminho completo do repositório>"` (entre aspas), nesta ordem') > -1, tag + ": o bloco de commit do CEREBRO nao poe o git -C em cada linha (D-212)");
      assert(C.indexOf("**O mesmo vale para todo bloco de terminal que o usuário roda**") > -1, tag + ": o cd nao vale para todo bloco de terminal");
      assert(C.indexOf("- **Ação:** <a próxima coisa concreta a fazer; o comando para colar vai num bloco de código só dele, logo abaixo>") > -1, tag + ": a linha Acao do esqueleto nao manda o comando num bloco so dele");
      if(I.indexOf("**Commit:**") > -1) assert(I.indexOf('num bloco SÓ, um por linha, com `git -C "<pasta do repo>"`') > -1, tag + ": as Instrucoes nao poem o git -C em cada linha do bloco de commit (D-212)");
    }));
    const pth = require("path"), casa = fs.readFileSync(pth.join(pth.dirname(path), "INSTRUCOES-DO-PROJETO.md"), "utf8");
    assert(casa.indexOf('cada linha com `git -C "<pasta do repo>"`') > -1, "as Instrucoes da casa nao poem o git -C em cada linha (D-212)");
    return "ok (o CEREBRO e as Instrucoes de 4 nichos x Code sim/nao, e as da casa: o git -C no bloco de git (D-212), o cd nos outros; a linha Acao do esqueleto)";
  } finally { S.workmode = prevW; S.niche = prevN; }
});

// wo0218 (D-210; D-209 K1): o metodo C como padrao do canal pasta com o Code, o teste de quando a WO se paga,
// a troca exata tambem sem o Code, o «como» no GUIA, o molde e a apply-wo com a forma «conferencia» (i-N111).
check("C142 o metodo C no kit: o teste de quando a WO se paga no canal pasta com o Code, a troca exata tambem sem o Code, o como no GUIA, o molde e a apply-wo com a conferencia (wo0218, D-210)", () => {
  const S = T.STATE, prevW = S.workmode, prevN = S.niche, prevTb = S.topbar, prevBd = S.builder;
  const PASTA_CODE = ["**Quando a WO se paga:**", "(4) um caminho onde a ponte do chat não grava", "Ligar o Code não é motivo", "**Alarme permanente:**", "Padrão (método C)", "o que já existe nunca vai inteiro", "seção «Método C — a WO de conferência e o bloco»"];
  try {
    ["dev", "narrative", "custom"].forEach(id => {
      const run = (w) => { S.workmode = Object.assign({groupMode:"no", asuMode:""}, w); S.niche = id; S.topbar = {}; S.builder = {}; const n = T.normNiche(T.NICHES[id]); return {C: T.buildClaudeMd(n), G: T.buildGuiaKit(n), I: T.buildInstr(n), U: T.buildUpdatePrompt(n)}; };
      const pc = run({mountMode:"", codeMode:"yes"}), p = run({mountMode:"", codeMode:""}), mc = run({mountMode:"yes", codeMode:"yes"});
      PASTA_CODE.forEach(b => assert(pc.C.indexOf(b) > -1, id + "/pasta+Code: falta «" + b + "» no CEREBRO"));
      assert(pc.C.indexOf("IDEAS e todo doc grande e vivo mudam por WO") < 0 && pc.C.indexOf('Método "doc por WO"') < 0, id + "/pasta+Code: o CEREBRO ainda ensina a forma «edições» como padrão");
      assert(pc.C.indexOf("o que já existe muda por **troca exata**") > -1 && p.C.indexOf("o que já existe muda por **troca exata**") > -1, id + ": a troca exata não está no canal pasta (com e sem o Code)");
      assert(p.C.indexOf("**Quando a WO se paga:**") < 0 && mc.C.indexOf("**Quando a WO se paga:**") < 0, id + ": o teste vazou para fora do canal pasta com o Code");
      assert(mc.C.indexOf('Método "doc por WO"') > -1, id + "/mount+Code: a reserva perdeu a forma «edições»");
      assert(pc.G.indexOf("## Método C — a WO de conferência e o bloco") > -1 && pc.G.indexOf("`git diff --cached --stat` conferido caminho a caminho") > -1 && pc.G.indexOf("o «sim» dado só no chat não chega ao Code") > -1 && pc.G.indexOf("`Capitulos/` não é `capitulos/`") > -1, id + "/pasta+Code: o GUIA não traz o como do método C");
      assert(p.G.indexOf("## Método C") < 0 && mc.G.indexOf("## Método C") < 0, id + ": a seção do método C vazou do canal pasta com o Code");
      assert(/«Método C — a WO de conferência e o bloco»/.test(pc.C.split("\n").find(l => l.indexOf("No `GUIA-DO-KIT.md`") > -1) || ""), id + "/pasta+Code: o índice do CEREBRO não lista a seção do GUIA");
      assert(pc.I.indexOf("quando ela se paga") > -1 && mc.I.indexOf("doc grande por WO") > -1, id + ": as Instruções com o Code não ramificam pelo canal");
      assert(pc.U.indexOf("O metodo C (desde a v1.168.0)") > -1 && pc.U.indexOf("PROPONHA ao dono") > -1 && mc.U.indexOf("O metodo C (desde") < 0, id + ": o prompt do update não propõe a troca de método (ou propõe no mount)");
    });
    S.workmode = {mountMode:"", codeMode:"yes", groupMode:"no", asuMode:""}; S.niche = "dev";
    const k = T.buildCodeKitFiles(T.normNiche(T.NICHES.dev));
    assert(k.applyWo.indexOf("**WO de conferência (método C):**") > -1 && k.applyWo.indexOf("`git diff --cached --stat` conferido contra o inventário ANTES do commit") > -1, "a apply-wo não tem o ramo da conferência");
    assert(k.woTemplate.indexOf("## Forma «conferencia»") > -1 && k.woTemplate.indexOf("> **Por que WO:**") > -1 && k.woTemplate.indexOf("> **Aprovacao do dono:**") > -1, "o molde de WO não tem a forma «conferencia»");
    assert(k.claudeMd.indexOf("WO de **conferência**") > -1, "o CLAUDE.md do kit não reconhece a WO de conferência");
    assert(JSON.parse(k.settings).permissions.allow.includes("Bash(git pull:*)"), "o settings não libera o git pull da conferência");
    return "ok (3 nichos x pasta+Code, pasta e mount+Code: o teste, a troca exata, o GUIA, as Instruções e o prompt do update ramificam pelo canal; a apply-wo, o molde, o CLAUDE.md e o settings do kit)";
  } finally { S.workmode = prevW; S.niche = prevN; S.topbar = prevTb; S.builder = prevBd; }
});

// wo0219 (D-211; analise 261126-ANALISE-o-update-focado.md, U3): o delta de pacote para pacote. Sem git: o check
// compara o pacote do index.html com o de uma copia em que uma frase do CEREBRO mudou.
check("C143 o update focado: o tools/pacote-delta.js acha so o que mudou entre dois pacotes, o _DELTA.md declara o teto de 400 linhas, e o prompt e o GUIA mandam comecar por ele (wo0219, D-211)", () => {
  const P = require(require("path").join(__dirname, "tools", "pacote-delta.js"));
  const S = T.STATE, prev = {w: S.workmode, n: S.niche, t: S.topbar, b: S.builder};
  try {
    const d0 = P.diffLinhas(["a", "b", "c", "d"], ["a", "x", "c", "d", "e"]);
    assert(d0.mudadas === 3 && d0.hunks.length === 1 && /\n-b\n\+x\n/.test(d0.hunks[0]), "o diff de linhas errou num caso de tres linhas");
    const o = {nicho: "dev", code: true, mount: false};
    const frase = "Ligar o Code não é motivo", html = fs.readFileSync(path, "utf8");
    assert(html.split(frase).length === 2, "a frase de teste nao e unica no index.html");
    const A = P.pacote(T, o), B = P.pacote(P.carregar(html.split(frase).join("Ligar o Code NAO e motivo")), o);
    const igual = P.delta(A, A), mud = P.delta(A, B);
    assert(igual.fusao === 0 && igual.itens.every(x => x.situacao === "igual"), "o pacote comparado com ele mesmo nao deu tudo igual");
    const cer = mud.itens.find(x => x.real === "meta/CEREBRO.md");
    assert(cer && cer.situacao === "mudou" && cer.mudadas === 2 && mud.fusao === 2, "a frase trocada nao virou 2 linhas no CEREBRO (deu " + (cer ? cer.mudadas : "nada") + ", fusao " + mud.fusao + ")");
    assert(mud.itens.filter(x => x.situacao !== "igual").length === 1, "a troca de uma frase do CEREBRO mudou outros arquivos");
    const md = P.renderDelta(mud, o);
    assert(md.indexOf("**teto: 400**") > -1 && md.indexOf("funda só os trechos abaixo") > -1 && md.indexOf("NAO e motivo") > -1, "o _DELTA.md nao declara o teto ou nao traz o trecho");
    assert(P.renderDelta(Object.assign({}, mud, {fusao: 401, acimaDoTeto: true}), o).indexOf("faça o merge completo") > -1, "acima do teto o _DELTA.md nao manda o merge completo");
    S.workmode = {mountMode: "", codeMode: "yes", groupMode: "no", asuMode: ""}; S.niche = "dev"; S.topbar = {}; S.builder = {};
    const n = T.normNiche(T.NICHES.dev);
    assert(T.buildUpdatePrompt(n).indexOf("**Se a pasta trouxer um `_DELTA.md`, comece por ele.**") > -1, "o prompt do update nao manda comecar pelo _DELTA.md");
    assert(T.buildGuiaKit(n).indexOf("**Com `_DELTA.md`, o merge é focado.**") > -1, "o GUIA nao explica o _DELTA.md");
    return "ok (o diff de linhas; o pacote contra ele mesmo: tudo igual; uma frase trocada: 2 linhas, so no CEREBRO; o teto no _DELTA.md; o prompt e o GUIA)";
  } finally { S.workmode = prev.w; S.niche = prev.n; S.topbar = prev.t; S.builder = prev.b; }
});

// wo0220 (D-212; i-N115, i-N116, i-N117, i-N118): o bloco que o dono cola sem olhar — o git -C em cada linha, so o que roda,
// sem o shell na 1a linha; a data local; o push na conferencia de volta; o timeout 124; o _DELTA.md e o titulo repetido.
check("C144 o bloco que se cola sem olhar: o git -C em cada linha, so o que roda, sem o shell na 1a linha; a data local; o push conferido; o timeout 124; o _DELTA.md ve a secao nova (wo0220, D-212)", () => {
  const S = T.STATE, prev = {w: S.workmode, n: S.niche, os: T.OSENV.value, tz: process.env.TZ};
  const html = fs.readFileSync(path, "utf8");
  try {
    // (1) i-N115: a data local. As 23h30 de Sao Paulo (02h30 UTC do dia seguinte) a data e a de Sao Paulo.
    const m = html.match(/const today = (\(d => [^\n]*?\))\(new Date\(\)\);/);
    assert(m && html.indexOf("const today = new Date().toISOString()") < 0, "o today ainda sai do toISOString (UTC)");
    process.env.TZ = "America/Sao_Paulo";
    const fn = new Function("return " + m[1])(), noite = new Date("2026-11-27T02:30:00Z");
    assert(fn(noite) === "2026-11-26" && noite.toISOString().slice(0, 10) === "2026-11-27", "as 23h30 de Sao Paulo o today deu " + fn(noite) + ", nao 2026-11-26");
    process.env.TZ = prev.tz === undefined ? "" : prev.tz; if(prev.tz === undefined) delete process.env.TZ;
    // (2) i-N116 e i-N117 itens 2 e 3: o bloco, em 4 nichos x Code sim/nao, com e sem o terminal duplo
    ["dev", "narrative", "pixel", "custom"].forEach(id => [{codeMode:""}, {codeMode:"yes"}].forEach(w => ["none", "win-both"].forEach(os => {
      S.workmode = Object.assign({mountMode:"", groupMode:"no", asuMode:""}, w); S.niche = id; T.OSENV.value = os;
      const n = T.normNiche(T.NICHES[id]), C = T.buildClaudeMd(n), I = T.buildInstr(n), tag = id + "/Code " + (w.codeMode || "nao") + "/" + os;
      assert(C.indexOf("**O `-C` no lugar do `cd`:**") > -1 && C.indexOf("Pasta ainda sem `.git`: o primeiro bloco é o do `git init`.") > -1, tag + ": o CEREBRO nao explica o -C nem o git init antes do commit");
      assert(C.indexOf("**No bloco, só o que roda:** sem comentário (`REM`, `#`, o nome do shell), sem comando que o usuário não pediu e sem nada para ele editar") > -1, tag + ": o CEREBRO nao manda o bloco so com o que roda");
      assert(C.indexOf("REM CMD") < 0 && I.indexOf("REM CMD") < 0 && C.indexOf("diz na 1ª linha para qual foi escrito") < 0, tag + ": o shell na 1a linha do bloco sobreviveu");
      assert(C.indexOf("`cd \"<caminho completo do repositório>\"`") < 0 && I.indexOf("ENTREGUE `cd") < 0, tag + ": o bloco de git ainda abre com o cd");
      if(os === "win-both") [I, C].forEach((X, k) => assert(X.indexOf("só comandos que rodam iguais nos dois (`git`, `node`, `python`; `npm.cmd`, não `npm`), um por linha, sem encadeamento; o shell não vai no bloco.") > -1, tag + ": " + (k ? "o CEREBRO" : "as Instrucoes") + " sem a regra do terminal duplo"));
    })));
    T.OSENV.value = "win-ps"; S.workmode = {mountMode:"", codeMode:"", groupMode:"no", asuMode:""}; S.niche = "dev";
    assert(T.buildClaudeMd(T.normNiche(T.NICHES.dev)).indexOf("`npm.cmd`, não `npm` (o `npm.ps1` cai na política de execução)") > -1, "o PowerShell nao manda o npm.cmd");
    T.OSENV.value = "none";
    // (3) i-N117 itens 4 e 5: o timeout no canal pasta; o push na conferencia de volta e o -C no GUIA
    S.workmode = {mountMode:"", codeMode:"yes", groupMode:"no", asuMode:""};
    const nd = T.normNiche(T.NICHES.dev), Cp = T.buildClaudeMd(nd), G = T.buildGuiaKit(nd);
    assert(Cp.indexOf("o `timeout` que corta sai com 124 e resultado parcial") > -1, "o canal pasta nao avisa do timeout 124");
    assert(G.indexOf("- **O bloco de git:** `git -C \"<pasta do repositório>\"` em cada linha:") > -1 && G.indexOf("o `git status -sb` sem «ahead»: o `push` é a última linha") > -1, "o GUIA nao poe o -C no bloco ou nao confere o push");
    // (4) i-N118: o CLAUDE.md do kit nao manda o Code escrever em doc na conferencia
    assert(T.buildCodeKitFiles().claudeMd.indexOf("- Nos meta/, na WO de **edições**, o Code atualiza o STATUS") > -1, "o CLAUDE.md do kit manda o Code escrever STATUS em toda WO");
    // (5) i-N117 item 1 e i-N118: o _DELTA.md manda comparar os titulos e lista a secao nova
    const P = require(require("path").join(__dirname, "tools", "pacote-delta.js"));
    const d = {de: "1.0.0", para: "1.1.0", fusao: 3, acimaDoTeto: false, itens: [{real: "meta/CEREBRO.md", nature: "template-update", situacao: "mudou", mudadas: 3, hunks: ["@@ -1 +1 @@\n x\n+## Ambiente (sistema operacional)\n+- linha"]}]};
    const md = P.renderDelta(d, {nicho: "dev", code: true, mount: false});
    assert(md.indexOf("**O delta compara pacote com pacote:**") > -1 && md.indexOf("é seção a **trocar**, não a duplicar") > -1, "o _DELTA.md nao manda comparar os titulos com o vivo");
    assert(md.indexOf("**Seções novas neste delta:** `## Ambiente (sistema operacional)` em `meta/CEREBRO.md`.") > -1, "o _DELTA.md nao lista a secao nova");
    // (6) a casa: as Instrucoes e o CEREBRO com o -C
    const pth = require("path"), casaI = fs.readFileSync(pth.join(pth.dirname(path), "INSTRUCOES-DO-PROJETO.md"), "utf8"), casaC = fs.readFileSync(pth.join(pth.dirname(path), "meta", "CEREBRO.md"), "utf8");
    assert(casaI.indexOf('cada linha com `git -C "<pasta do repo>"`') > -1 && casaC.indexOf('**Cada linha leva `git -C "C:/Users/alexk/Arquiteturas/Contexto/contexto-modular"`**') > -1, "a casa nao poe o -C no bloco");
    return "ok (o today as 23h30 de Sao Paulo; o bloco em 4 nichos x Code x terminal: o -C, o git init, so o que roda, sem REM; o npm.cmd; o timeout 124; o push no GUIA; o CLAUDE.md; o _DELTA.md; a casa)";
  } finally { S.workmode = prev.w; S.niche = prev.n; T.OSENV.value = prev.os; if(prev.tz === undefined) delete process.env.TZ; else process.env.TZ = prev.tz; }
});

// wo0221 (D-213; i-N121, analise 261130-ANALISE-o-nicho-pixel-pela-familia.md): os onze itens do nicho Pixel Art pela familia.
check("C145 o nicho Pixel Art pela familia: a fase de arranque e o nome novo, quem desenha, o contorno unico, o cenario opcional, TECNICAS e specs, o CLAUDE.md pela ancora, o README sem data, a pasta-pai pedida, o fecho no metodo C, o marcador do meio fora da copia (wo0221, D-213)", () => {
  const S = T.STATE, prev = {w: S.workmode, n: S.niche, t: S.topbar, b: S.builder};
  try {
    S.niche = "pixel"; S.workmode = {mountMode:"", codeMode:"yes", groupMode:"no", asuMode:""}; S.topbar = {project:"p", phase:"Arranque / pesquisa"};
    const raw = T.normNiche(T.NICHES.pixel), tb = raw.topbar, bs = raw.builderSection.items;
    // (1) a fase comeca no arranque e o nome novo a repoe; (2) a resolucao variavel nao e «Cenario/livre»
    const fase = tb.find(f => f.id === "phase"), res = tb.find(f => f.id === "resSel");
    assert(fase.options[0] === "Arranque / pesquisa" && res.options.indexOf("Cenário/livre") < 0 && res.options.indexOf("Variável (por família/porte)") > -1, "a fase nao comeca no arranque, ou a resolucao ainda diz Cenario/livre");
    assert(T.faseDoProjetoNovo && JSON.stringify(T.faseDoProjetoNovo(raw, "project", "pixel-a", "pixel-b")) === JSON.stringify({id:"phase", valor:"Arranque / pesquisa"}) && T.faseDoProjetoNovo(raw, "project", "", "pixel-b") === null && T.faseDoProjetoNovo(raw, "project", "pixel-a", "pixel-a") === null, "o nome novo nao repoe a fase (ou repoe sem troca de nome)");
    // (3) quem desenha escolhe o principio 20; (4) contorno e escolha unica; (5) cenario «nao» tira o TILESET
    const nome = x => (bs.find(i => i.name === x) || {});
    assert(nome("outline").kind === "radios" && !(nome("techniques").opts || []).some(o => /outline|selout|noout/i.test(o[0] + o[1])), "o contorno ainda e chip junto das tecnicas");
    assert(nome("drawer").kind === "radios" && nome("scene").kind === "radios", "faltam os campos quem desenha e faz cenario");
    S.builder = {drawer:"assistant", scene:"no"};
    let n = T.nicheEfetivo(raw), C = T.buildClaudeMd(n), I = T.buildInstr(n);
    assert(C.indexOf("artista executa") < 0 && I.indexOf("artista executa") < 0 && I.indexOf("**O assistente desenha; o dono julga.**") > -1 && C.indexOf("### 20. O assistente desenha; o dono julga") > -1, "com o assistente desenhando, o principio 20 ainda diz o artista executa");
    assert(!T.effectiveFiles(n).some(f => f.name === "TILESET.md") && I.indexOf("TILESET.md") < 0, "sem cenario, o TILESET.md ainda vem");
    S.builder = {};
    n = T.nicheEfetivo(raw);
    assert(T.buildClaudeMd(n).indexOf("artista executa") > -1 && T.effectiveFiles(n).some(f => f.name === "TILESET.md"), "sem escolha, o nicho deixou de ser o molde (o pacote de quem nao escolheu mudaria)");
    // (6) TECNICAS opcional e specs que nascem no primeiro uso; SPRITES por asset
    const tec = raw.contextFiles.find(f => f.name === "TECNICAS.md"), spr = raw.contextFiles.find(f => f.name === "SPRITES.md");
    assert(tec && tec.cat === "opcional" && /\[herdado: <projeto>\]/.test(tec.content) && /personagens, peças ou famílias/.test(spr.role), "o TECNICAS.md opcional ou o SPRITES por asset faltam");
    assert(T.buildClaudeMd(n).indexOf("## Pastas que nascem no primeiro uso (Pixel Art)") > -1, "o CEREBRO do pixel nao ensina as pastas que nascem no primeiro uso");
    // (7) o CLAUDE.md le a ancora do nicho; em nicho nenhum ele cita o CONTEXT.md de exemplo
    assert(T.buildCodeKitFiles().claudeMd.indexOf("Leia `meta/CEREBRO.md` → `meta/ESTILO.md` → `meta/STATUS.md`") > -1, "o CLAUDE.md do pixel nao le o ESTILO.md");
    ["dev", "narrative", "custom"].forEach(id => { S.niche = id; assert(T.buildCodeKitFiles().claudeMd.indexOf("(ex.: `meta/CONTEXT.md`)") < 0, id + ": o CLAUDE.md ainda cita o CONTEXT.md de exemplo"); });
    S.niche = "pixel";
    // (8) o README do projeto novo sem data e sem «zip»; a ancora no lugar do CONTEXT
    const rd = T.structuredReadme(n, "p", true, false);
    assert(rd.indexOf("Data: ") < 0 && rd.indexOf("Este zip") < 0 && rd.indexOf("ESTILO, O QUE o projeto e") > -1, "o README do projeto novo ainda traz a data, o zip ou o CONTEXT");
    // (9) o ritual pede a pasta-pai sem acesso; (10) o fecho no canal pasta com o Code segue o metodo do CEREBRO
    assert(T.buildInstr(n).indexOf("a pasta-pai (sem acesso a ela, peça), nunca de memória") > -1, "o ritual nao manda pedir a pasta-pai");
    const E = T.PROMPTS_BASE.find(x => x.id === "E"), eb = E.body({}, n);
    assert(eb.indexOf("**no método C, quem escreve STATUS, DECISIONS e logs é você**") > -1 && eb.indexOf("o Claude Code já escreve nele") < 0, "o prompt de fecho no canal pasta ainda supoe a forma edicoes");
    // (11) o marcador do meio do corpo sai da copia com o rotulo; com o campo cheio, nada sai
    const corpo = "Vou iniciar.\n\nSOBRE O PROJETO:\n[Escreva tudo: o que é, para quem, suas ideias]\n\nAO FINAL, gere.";
    assert(T.promptCopyText(corpo, "") === "Vou iniciar.\n\nAO FINAL, gere." && T.promptCopyText(corpo, "x") === corpo, "o marcador do meio do corpo ainda vai na copia (ou o corpo cheio perdeu texto)");
    const C1 = T.PROMPTS_BASE.find(x => x.id === "C"), cb = T.promptCopyText(C1.body({}, n), "");
    assert(cb.indexOf("[Escreva tudo") < 0 && cb.indexOf("SOBRE O PROJETO:") < 0 && cb.indexOf("AO FINAL") > -1, "a copia do prompt C com o campo vazio ainda leva o marcador");
    // wo0222 (D-214): a copia de TODO prompt com campo, nos 19 nichos, nao termina em «---» nem deixa marcador — a regressao da wo0221 (A, B e F)
    let copias = 0;
    Object.keys(T.NICHES).forEach(id => {
      const nn = T.normNiche(T.NICHES[id]);
      [...T.PROMPTS_BASE, ...(nn.promptsExtra || [])].filter(pr => pr.fill).forEach(pr => {
        const cp = T.promptCopyText(pr.body({}, nn), ""); copias++;
        assert(!/(^|\n)-{3}\s*$/.test(cp) && !/\n\[[^\[\]\n]{6,}\]\s*$/.test(cp), id + "/" + pr.id + ": a copia com o campo vazio termina em «---» ou no marcador");
      });
    });
    // o «Os dois» tambem troca o principio 20 e a convencao (a troca e por texto exato: se a frase mudar, isto acusa)
    S.builder = {drawer:"both"};
    const nb = T.nicheEfetivo(raw), Cb = T.buildClaudeMd(nb);
    assert(Cb.indexOf("artista executa") < 0 && Cb.indexOf("### 20. Os dois desenham; o dono decide") > -1 && Cb.indexOf("os dois desenham, o assistente critica — o dono decide") > -1, "com os dois desenhando, o principio 20 ou a convencao nao trocaram");
    S.builder = {};
    return "ok (a fase e o nome novo; a resolucao; quem desenha e o principio 20, nos dois valores; o contorno; o TILESET; TECNICAS, specs e SPRITES; o CLAUDE.md em 4 nichos; o README; a pasta-pai; o fecho no metodo C; o marcador do meio; " + copias + " copias sem «---» solto)";
  } finally { S.workmode = prev.w; S.niche = prev.n; S.topbar = prev.t; S.builder = prev.b; }
});

// wo0223 (D-215; i-N118 itens 3 a 6, i-N119, i-N122; a E3 do enxugamento, 1a leva; os avisos do SNeL e da My Little Lady)
check("C146 a v1.172.0: os perfis e a leva, a E3 (1a leva), o painel no contexto, o merge antes, o autocrlf, o teste de gravacao, o transplante, o .claude e o /wrap no metodo C, o grep sem as WOs, o estado de partida, o pushd, o custom composto, o delta (wo0223, D-215)", () => {
  const S = T.STATE, prev = {w: S.workmode, n: S.niche, t: S.topbar, b: S.builder, sc: S._sc};
  const pth = require("path"), raiz = pth.resolve(pth.dirname(path));
  try {
    S.topbar = {}; S.builder = {};
    // (1) E3: o detalhe no GUIA; a regra e o ponteiro no CEREBRO — 19 nichos x pasta/mount
    [{mountMode:""}, {mountMode:"yes"}].forEach(w => Object.keys(T.NICHES).forEach(id => {
      S.workmode = Object.assign({codeMode:"yes", groupMode:"no", asuMode:""}, w); S.niche = id;
      const n = T.normNiche(T.NICHES[id]), C = T.buildClaudeMd(n), G = T.buildGuiaKit(n), tag = id + (w.mountMode ? "/mount" : "/pasta");
      ["Anatomia do bloco gerado", "os marcadores não se citam em comentário", "Âncora que ainda casa prova que a sua cópia é velha", "A contrapartida, que evita o excesso oposto"].forEach(f =>
        assert(G.indexOf(f) > -1 && C.indexOf(f) < 0, tag + ": «" + f + "» nao esta so no GUIA"));
      assert(C.indexOf("recusar, não adivinhar") > -1 && C.indexOf("**carimbo de emissão**") > -1 && C.indexOf("**falsa confirmação**") > -1, tag + ": o CEREBRO perdeu a regra que fica");
      assert((C.match(/«Higiene — o detalhe das regras longas»/g) || []).length >= 3 && G.indexOf("## Higiene — o detalhe das regras longas") > -1, tag + ": falta o ponteiro (duas regras e o indice) ou a secao do GUIA");
    }));
    // (2) o resto, no dev com o Code no canal pasta
    S.workmode = {mountMode:"", codeMode:"yes", groupMode:"no", asuMode:""}; S.niche = "dev";
    const dev = T.normNiche(T.NICHES.dev), C = T.buildClaudeMd(dev), G = T.buildGuiaKit(dev), up = T.buildUpdatePrompt(dev), pack = T.buildUpdatePack(dev), kit = T.buildCodeKitFiles(), wo = T.buildWoTemplate();
    assert(up.indexOf("**so peca que eu cole aqui o texto do painel se ele nao vier**") > -1 && up.indexOf("**peca que eu cole aqui o texto do painel** e varra") < 0, "o prompt do update ainda pede o painel que ja chega no contexto (i-N118 item 4)");
    assert(G.indexOf("só peça ao dono que o cole se ele não vier") > -1 && G.indexOf("peça ao dono o texto do painel e varra-o") < 0, "o GUIA ainda pede o painel que ja chega no contexto");
    assert(up.indexOf("**Primeiro, a versao:**") < up.indexOf("o merge vem ANTES:**") && up.indexOf("o merge vem ANTES:**") < up.indexOf("**O painel tambem e superficie.**"), "o prompt nao poe o merge antes de outro pedido, entre a versao e o painel (i-N118 item 5)");
    assert(G.indexOf("git -c core.autocrlf=true diff --numstat") > -1, "o GUIA nao manda medir o numstat com o autocrlf na VM (i-N118 item 3)");
    assert(G.indexOf("crie e apague um arquivo ali mesmo, depois de pedir a permissão de exclusão") > -1, "o GUIA nao diz como testar se a ponte grava (aviso 06 do SNeL)");
    assert(G.indexOf("**Confira o transplante contra uma fonte independente.**") > -1, "o GUIA nao pede a conferencia independente do transplante (aviso 02 do PixelStudio)");
    // wo0224 (D-216): a regra do .claude/ mudou — a recusa e o padrao; a frase daqui saiu, o C147 confere a nova
    assert(C.indexOf("muda por WO, como qualquer arquivo") < 0 && C.indexOf("o executor nunca os grava") > -1, "a linha do .claude/ ainda manda a skill por WO no metodo C (i-N119 item 3)");
    assert(C.indexOf("`pushd \"<pasta>\"` no Windows") > -1 && C.indexOf("a primeira linha é o `cd` da pasta certa") < 0, "o bloco de terminal ainda abre com o cd, que no CMD nao troca de drive (aviso 05 da My Little Lady)");
    assert(/\*\*No método C\*\*[^\n]*\*\*você não os escreve\.\*\*/.test(kit.wrap) && kit.wrap.indexOf("**No método C**") < kit.wrap.indexOf("Encerre a tarefa:"), "o /wrap gerado ainda escreve doc no metodo C (i-N122 item 1)");
    assert(kit.claudeMd.indexOf("gera o build (se houver)") > -1, "o CLAUDE.md gerado ainda supoe build no metodo C");
    assert(pack.manifest.indexOf('grep -rh --exclude="*-wo[0-9]*" "Gerado pelo Kit" meta/ .claude/') > -1, "o grep do carimbo ainda conta as WOs (i-N122 item 2)");
    assert(wo.indexOf("o estado de partida esperado") > -1 && wo.indexOf("(testes verdes, arvore limpa)") < 0, "o molde de WO ainda diz «arvore limpa» como estado de partida (i-N122 item 3)");
    assert(fs.readFileSync(pth.join(raiz, "meta/workorders/_TEMPLATE.md"), "utf8").indexOf("o estado de partida esperado") > -1, "o molde da casa ficou atras do gerado");
    assert(pack.manifest.indexOf("desde a v1.172.0, o detalhe de duas regras") > -1 && up.indexOf("desde a v1.172.0 o detalhe de duas regras de higiene") > -1, "o manifesto ou o prompt nao proibe o transplante de volta do detalhe que saiu (E3)");
    // (3) o custom composto: a ancora e o aviso de peso
    S.niche = "custom";
    const comp = ids => T.mergeCustom(T.NICHES.custom, T.toPreset(T.composeFromNiches(ids.map(i => T.NICHES[i]), {}).cf, "c146"));
    const est = comp(["marketing", "business"]);
    assert(est.anchorDoc === "CONTEXT.md" && T.docAncora(est) === "CONTEXT.md", "o custom composto nao acha o CONTEXT.md como ancora (i-N122 item 6)");
    assert(T.buildInstr(est).indexOf("`CONTEXT.md`") > -1, "as Instrucoes do custom composto nao leem o CONTEXT.md no ritual");
    assert(T.docAncora(T.normNiche(T.NICHES.custom)) === null, "o custom sem composicao ganhou ancora");
    if(T.composerSectionHTML){
      S._sc = {selected:{marketing:true, business:true}, expanded:{}, pieces:{}};
      assert(T.composerSectionHTML().indexOf('id="sc-peso"') < 0, "o aviso de peso aparece com dois nichos");
      S._sc = {selected:{marketing:true, business:true, research:true}, expanded:{}, pieces:{}};
      assert(T.composerSectionHTML().indexOf('id="sc-peso"') > -1, "o compositor nao avisa do peso com tres nichos (i-N122 item 5)");
    } else assert(false, "composerSectionHTML fora do shim");
    // (4) o delta e a leva
    const PD = require(pth.join(raiz, "tools/pacote-delta.js")), LV = require(pth.join(raiz, "tools/leva.js"));
    const src = fs.readFileSync(pth.join(raiz, "tools/pacote-delta.js"), "utf8");
    assert(/if\(!process\.env\.TZ\) process\.env\.TZ = "America\/Sao_Paulo"/.test(src) && typeof PD.gerar === "function", "o pacote-delta.js sem o fuso do dono ou sem o gerar() exportado (i-N119 item 5)");
    const dd = PD.renderDelta({de:"1.0.0", para:"1.0.1", itens:[], fusao:0, acimaDoTeto:false}, {nicho:"dev", code:true});
    assert(dd.indexOf("pode já existir com outras palavras") > -1 && dd.indexOf("**Linha de contexto vazia**") > -1, "o _DELTA.md nao avisa do trecho que ja existe com outras palavras (i-N119 item 1)");
    const ps = LV.lerPerfis(pth.join(raiz, "tools/perfis")), vistos = {};
    assert(ps.length >= 30, "tools/perfis tem so " + ps.length + " perfis");
    ps.forEach(p => { LV.validar(p, T.NICHES); assert(!vistos[p.projeto], "perfil repetido: " + p.projeto); vistos[p.projeto] = 1; });
    let erro = ""; try { LV.validar(Object.defineProperty({projeto:"x", pasta:"p", nicho:"naoexiste", code:true, fundido:"1.0.0", enviado:"1.0.0", perfil:{}}, "_arquivo", {value:"x.json"}), T.NICHES); } catch(e){ erro = e.message; }
    assert(/nao existe/.test(erro), "o validar da leva aceita nicho que nao existe");
    return "ok (E3 nos 19 nichos x pasta/mount; o painel, o merge antes, o autocrlf, o teste de gravacao, o transplante, o .claude, o pushd, o /wrap, o build, o grep, o estado de partida; o custom composto; o delta; " + ps.length + " perfis validos)";
  } finally { S.workmode = prev.w; S.niche = prev.n; S.topbar = prev.t; S.builder = prev.b; S._sc = prev.sc; }
});

check("C147 a v1.173.0: o .claude/ que a ponte e o Code recusam de proposito, o painel pela ferramenta do Projeto, a ancora da insercao pura no _DELTA.md e a secao inteira que o perfil liga (wo0224, D-216)", () => {
  const S = T.STATE, prev = {w: S.workmode, n: S.niche, t: S.topbar, b: S.builder};
  const pth = require("path"), raiz = pth.resolve(pth.dirname(path));
  try {
    S.topbar = {}; S.builder = {};
    // (1) i-N124: a recusa e o padrao, nos 19 nichos x pasta/mount, com o Code
    let n19 = 0;
    [{mountMode:""}, {mountMode:"yes"}].forEach(w => Object.keys(T.NICHES).forEach(id => {
      S.workmode = Object.assign({codeMode:"yes", groupMode:"no", asuMode:""}, w); S.niche = id;
      const C = T.buildClaudeMd(T.normNiche(T.NICHES[id])), tag = id + (w.mountMode ? "/mount" : "/pasta");
      // wo0225 (D-217, i-N125): a recusa da ponte nao e o padrao — ela ora grava, ora recusa; o executor e que nunca grava
      assert(C.indexOf("o executor nunca os grava") > -1 && C.indexOf("um agente não reescreve a configuração que governa as próprias permissões") > -1, tag + ": o CEREBRO nao diz que o executor nao grava em .claude/ (i-N124)");
      assert(C.indexOf("A ponte ora grava, ora recusa") > -1 && C.indexOf("recusam gravar ali, de propósito") < 0 && C.indexOf("tres projetos mediram que ela grava") < 0, tag + ": o CEREBRO trata a recusa da ponte como regra (i-N125) ou ainda diz «tres projetos gravam»");
      n19++;
    }));
    S.workmode = {mountMode:"", codeMode:"yes", groupMode:"no", asuMode:""}; S.niche = "dev";
    const dev = T.normNiche(T.NICHES.dev), G = T.buildGuiaKit(dev), up = T.buildUpdatePrompt(dev);
    assert(up.indexOf("primeira edicao da WO do merge") < 0 && up.indexOf("me de um `copy /Y` por arquivo") > -1 && up.indexOf("instale as skills do pacote (`.claude/skills/*`) ANTES de aplicar qualquer WO") > -1, "o prompt do update ainda manda a WO instalar as skills, que o Code nao grava (i-N124 item 2)");
    // (2) i-N123 item 4: o painel pela ferramenta do Projeto
    assert(up.indexOf("leia o painel por ela") > -1 && up.indexOf("a mensagem seguinte ja traz o texto novo") < 0, "o prompt do update ainda confia na mensagem seguinte para confirmar o painel (i-N123 item 4)");
    assert(G.indexOf("`project_info`, leia o painel por ela") > -1, "o GUIA nao manda ler o painel pela ferramenta do Projeto");
    // (3) i-N123 itens 1 e 2: o _DELTA.md
    const PD = require(pth.join(raiz, "tools/pacote-delta.js"));
    const ins = PD.diffLinhas(["# T", "a", "b", "", "c", "d"], ["# T", "a", "b", "", "novo", "c", "d"]).hunks.join("\n");
    assert(ins.indexOf("insercao: entra logo depois da linha «b» e de 1 linha(s) vazia(s)") > -1, "o trecho so de insercao nao diz a ancora: " + ins.split("\n")[0]);
    const topo = PD.diffLinhas(["a", "b"], ["novo", "a", "b"]).hunks.join("\n");
    assert(topo.indexOf("insercao: entra no comeco do arquivo") > -1, "a insercao no comeco do arquivo nao se diz");
    const tro = PD.diffLinhas(["a", "b", "c"], ["a", "B", "c"]).hunks.join("\n");
    assert(tro.indexOf("insercao") < 0, "trecho de troca ganhou ancora de insercao");
    const dd = PD.renderDelta({de:"1.0.0", para:"1.0.1", itens:[], fusao:0, acimaDoTeto:false}, {nicho:"dev", code:true});
    assert(dd.indexOf("**Trecho só de inserção**") > -1 && dd.indexOf("compare a seção inteira do pacote com a do vivo") > -1, "o _DELTA.md nao explica a ancora da insercao ou a secao inteira que o perfil liga (i-N123 itens 1 e 2)");
    return "ok (o .claude/ em " + n19 + " CEREBROs; o prompt e o GUIA com o painel pela ferramenta; o delta com a ancora da insercao)";
  } finally { S.workmode = prev.w; S.niche = prev.n; S.topbar = prev.t; S.builder = prev.b; }
});

check("C148 a v1.173.1: a ponte ora grava, ora recusa .claude/ (o executor nunca), a ponte que recusa sobrescrever o nao lido, e a ordem dos ## no _DELTA.md (wo0225, D-217)", () => {
  const S = T.STATE, prev = {w: S.workmode, n: S.niche, t: S.topbar, b: S.builder};
  const pth = require("path"), raiz = pth.resolve(pth.dirname(path));
  try {
    S.topbar = {}; S.builder = {}; S.workmode = {mountMode:"", codeMode:"yes", groupMode:"no", asuMode:""}; S.niche = "dev";
    const dev = T.normNiche(T.NICHES.dev), G = T.buildGuiaKit(dev), up = T.buildUpdatePrompt(dev);
    assert(up.indexOf("**O Code nao grava em `.claude/`**") > -1 && up.indexOf("grave as skills e o `settings.json` do pacote no lugar e releia") > -1 && up.indexOf("recusam gravar em `.claude/`, de proposito") < 0, "o prompt do update ainda trata a recusa da ponte como regra (i-N125)");
    assert(G.indexOf("A ponte pode recusar sobrescrever um arquivo que a conversa não leu por ela") > -1 && G.indexOf("`expectedMtimeMs`") > -1, "o GUIA nao diz da ponte que recusa sobrescrever o que a conversa nao leu (i-N125 item 1)");
    const PD = require(pth.join(raiz, "tools/pacote-delta.js"));
    const dd = PD.renderDelta({de:"1.0.0", para:"1.0.1", itens:[], fusao:0, acimaDoTeto:false}, {nicho:"dev", code:true});
    assert(dd.indexOf("Compare também a **ordem** dos `##`") > -1, "o _DELTA.md nao manda comparar a ordem das secoes (i-N125 item 2)");
    return "ok (o prompt, o GUIA e o delta)";
  } finally { S.workmode = prev.w; S.niche = prev.n; S.topbar = prev.t; S.builder = prev.b; }
});

check("C149 o nicho Hardware & Bancada (wo0226, D-218): a tomada nao se mede, a linha de base, os arquivos da bancada, as convencoes do campo so no CEREBRO", () => {
  const S = T.STATE, prev = {w: S.workmode, n: S.niche, t: S.topbar, b: S.builder};
  try {
    const h = T.NICHES.hardware;
    assert(h && h.label === "Hardware & Bancada" && h.anchorDoc === "BANCADA.md", "o nicho hardware falta, ou sem o nome ou a ancora BANCADA.md");
    const nomes = h.contextFiles.map(f => f.name);
    ["BANCADA.md", "PARQUE.md", "FICHA.md", "SESSAO.md", "COMPRAS.md", "DECISIONS.md", "STATUS.md"].forEach(f => assert(nomes.includes(f), "o hardware perdeu o " + f));
    assert(!nomes.includes("DECISOES.md"), "o hardware voltou a ter DECISOES.md: a camada universal fala em DECISIONS.md");
    let n = 0;
    [{mountMode:""}, {mountMode:"yes"}].forEach(w => [{codeMode:""}, {codeMode:"yes"}].forEach(c => {
      S.workmode = Object.assign({groupMode:"no", asuMode:""}, w, c); S.niche = "hardware"; S.topbar = {}; S.builder = {};
      const nn = T.normNiche(h), C = T.buildClaudeMd(nn), I = T.buildInstr(nn), tag = (w.mountMode ? "mount" : "pasta") + (c.codeMode ? "+Code" : "");
      assert(C.indexOf("a tomada não se mede com multímetro") > -1 && I.indexOf("a tomada não se mede") > -1, tag + ": a seguranca da tomada saiu do CEREBRO ou das Instrucoes (L-009 do hardware-souza)");
      assert(C.indexOf("sem linha de base, tudo parece defeito") > -1, tag + ": a linha de base saiu do CEREBRO (F-001 e L-005 do hardware-souza)");
      assert(C.indexOf("cp1252") > -1 && I.indexOf("cp1252") < 0, tag + ": a convencao do log de sensor nao esta so no CEREBRO");
      n++;
    }));
    assert(T.KIT_VERSION === "1.174.0", "KIT_VERSION nao e 1.174.0");
    return "ok (hardware em " + n + " configuracoes: a tomada, a linha de base, os arquivos, o cp1252 so no CEREBRO)";
  } finally { S.workmode = prev.w; S.niche = prev.n; S.topbar = prev.t; S.builder = prev.b; }
});

/* C150 (wo0227, D-221) — O CEREBRO da casa e curto e continua curto. O teste de 24/12 (96 rodadas) mediu que o
   curto acerta o mesmo que o de 63 mil caracteres, e que o que faz falta e o FATO da casa. Este check guarda as
   duas pontas: o teto, e os fatos que o teste mostrou que ninguem adivinha. */
check("C150 o CEREBRO da casa e curto, guarda os fatos da casa e aponta para secoes que existem no detalhe (wo0227, D-221)", () => {
  const pth = require("path"), raiz = pth.dirname(pth.resolve(path)), le = r => fs.readFileSync(pth.join(raiz, r), "utf8").replace(/\r\n/g, "\n");
  const cur = le("meta/CEREBRO.md"), det = le("meta/CEREBRO-DETALHE.md"), TETO = 8000;
  assert(cur.length <= TETO, "o meta/CEREBRO.md da casa tem " + cur.length + " caracteres (teto " + TETO + "): o que nao for fato da casa vai para o CEREBRO-DETALHE.md");
  [["a versao que o kit gera corta minor", "muda o que o kit **gera** → minor"],
   ["o aviso de lido ao vizinho", "AAMMDD-kcm-leu-<NN>.md"],
   ["o STATUS se le no fim", "no **fim** do arquivo"],
   ["arquivar e mover", "**Arquivar é mover**"],
   ["o index.html e gerado", "O `index.html` é **gerado**"],
   ["a WO so com motivo", "quando há pelo menos um motivo"]].forEach(([nome, frase]) => assert(cur.indexOf(frase) > -1, "o CEREBRO curto perdeu um fato da casa: " + nome));
  assert(cur.indexOf("Mudanças nesta revisão") < 0, "nota de revisao voltou ao CEREBRO: a historia mora no DECISIONS e no git");
  const tab = cur.slice(cur.indexOf("## Quando abrir o detalhe"), cur.indexOf("## Documentos"));
  const secoes = det.split("\n").filter(l => /^## /.test(l)), cit = (tab.match(/«[^»]+»/g) || []).map(s => s.slice(1, -1));
  assert(cit.length >= 9, "a tabela «Quando abrir o detalhe» encolheu: " + cit.length + " secoes citadas");
  cit.forEach(c => assert(secoes.some(l => l.indexOf(c) > -1), "o CEREBRO aponta para a secao «" + c + "», que nao existe no CEREBRO-DETALHE.md"));
  return "ok (curto com " + cur.length + " caracteres; " + cit.length + " secoes citadas existem)";
});

// ============ SUMARIO ============
const fail = results.filter(r => !r.ok);
console.log("\n=== HARNESS — " + path + " ===");
results.forEach(r => console.log((r.ok ? "  ok  " : " FAIL ") + r.name + (r.detail ? "  ["+r.detail+"]" : "")));
const nicheChecks = results.filter(r => /^N\[/.test(r.name));
const nicheOk = nicheChecks.filter(r => r.ok).length;
console.log("\nNichos: " + nicheOk + "/" + nicheChecks.length + " verdes | Checagens totais: " + (results.length - fail.length) + "/" + results.length);
if(fail.length){ console.log("RESULTADO: VERMELHO (" + fail.length + " falha(s))"); process.exit(1); }
console.log("RESULTADO: VERDE — " + nicheOk + "/" + nicheChecks.length + ", 0 erros");
