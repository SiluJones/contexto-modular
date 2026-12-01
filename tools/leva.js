// tools/leva.js — a leva de pacotes de update dos vizinhos, a partir dos perfis versionados (wo0223, D-215, i-N122 item 7)
// Ferramenta do lado do dev (como o build.js e o pacote-delta.js): nao entra no produto.
//
// Uso (na raiz do repo do KCM):
//   node tools/leva.js                         lista o que geraria (nada e gravado)
//   node tools/leva.js --saida <pasta>         gera, para cada vizinho atrasado, <pasta>/<projeto>/<pasta do pacote>/
//   node tools/leva.js --saida <pasta> --so a,b   so os projetos nomeados
//   --repo <pasta>: o repositorio de onde saem os index.html antigos (padrao: a raiz; numa replica sem .git, o repo real)
//
// Cada tools/perfis/<projeto>.json traz: "projeto", "pasta" (a pasta-pai do vizinho, onde o pacote e a carta vao),
// "nicho", "code", "fundido" (a versao que o vizinho JA fundiu; null = a confirmar pelo aviso de lido, e o vizinho e
// pulado), "enviado" (a ultima versao mandada), "nota" (opcional) e "perfil" (o mesmo JSON do --perfil do
// pacote-delta.js). O chat atualiza «fundido» e «enviado» na conferencia de volta de cada aviso de lido.
// O contador da carta NAO mora aqui: a carta nova e a maior existente + 1, contando os dois lados, lida na pasta.
"use strict";
const fs = require("fs"), path = require("path");
const PD = require("./pacote-delta.js");
const DIR = path.join(__dirname, "perfis");
const CAMPOS = ["projeto", "pasta", "nicho", "code", "fundido", "enviado", "perfil"];
const VER = /^\d+\.\d+\.\d+$/;

function lerPerfis(dir){
  return fs.readdirSync(dir || DIR).filter(f => /\.json$/.test(f)).sort().map(f => {
    const p = JSON.parse(fs.readFileSync(path.join(dir || DIR, f), "utf8"));
    Object.defineProperty(p, "_arquivo", {value: f, enumerable: false});
    return p;
  });
}
function validar(p, nichos){
  const falta = CAMPOS.filter(k => !(k in p));
  if(falta.length) throw new Error(p._arquivo + ": faltam " + falta.join(", "));
  if(p._arquivo !== p.projeto + ".json") throw new Error(p._arquivo + ": o nome do arquivo nao e o do projeto (" + p.projeto + ")");
  if(p.fundido !== null && !VER.test(p.fundido)) throw new Error(p._arquivo + ": «fundido» nao e versao nem null: " + p.fundido);
  if(!VER.test(p.enviado)) throw new Error(p._arquivo + ": «enviado» nao e versao: " + p.enviado);
  if(p.fundido !== null && cmpV(p.fundido, p.enviado) > 0) throw new Error(p._arquivo + ": fundido depois do enviado");
  if(nichos){
    if(!nichos[p.nicho]) throw new Error(p._arquivo + ": o nicho «" + p.nicho + "» nao existe");
    (p.perfil.compor || []).forEach(id => { if(!nichos[id]) throw new Error(p._arquivo + ": compor cita o nicho «" + id + "», que nao existe"); });
    if((p.perfil.compor || []).length && p.nicho !== "custom") throw new Error(p._arquivo + ": «compor» so vale no custom");
  }
  return p;
}
function cmpV(a, b){ const x = a.split(".").map(Number), y = b.split(".").map(Number); for(let i = 0; i < 3; i++) if(x[i] !== y[i]) return x[i] - y[i]; return 0; }

function main(){
  const o = {}, av = process.argv.slice(2);
  for(let i = 0; i < av.length; i++){
    if(av[i] === "--saida") o.saida = av[++i]; else if(av[i] === "--so") o.so = av[++i].split(",");
    else if(av[i] === "--repo") o.repo = av[++i];
    else throw new Error("argumento desconhecido: " + av[i] + " (uso: node tools/leva.js [--saida <pasta>] [--so a,b] [--repo <pasta com o .git>])");
  }
  const raiz = path.join(__dirname, "..");
  const atual = (fs.readFileSync(path.join(raiz, "index.html"), "utf8").match(/KIT_VERSION = "([\d.]+)"/) || [])[1];
  if(!atual) throw new Error("o index.html da raiz nao diz a KIT_VERSION: rode o node build.js");
  const perfis = lerPerfis().map(p => validar(p)).filter(p => !o.so || o.so.includes(p.projeto));
  if(o.so) o.so.forEach(s => { if(!perfis.some(p => p.projeto === s)) throw new Error("--so cita «" + s + "», que nao tem perfil"); });
  const cache = {}, cont = {gerados: 0, emDia: 0, pulados: 0};
  perfis.forEach(p => {
    if(p.fundido === null){ cont.pulados++; console.log("pula   " + p.projeto + ": a versao fundida e a confirmar (" + (p.nota || "sem nota") + ")"); return; }
    if(cmpV(p.fundido, atual) >= 0){ cont.emDia++; console.log("em dia " + p.projeto + " (v" + p.fundido + ")"); return; }
    if(!o.saida){ cont.gerados++; console.log("geraria " + p.projeto + ": v" + p.fundido + " -> v" + atual + " · " + p.nicho + " · " + p.pasta); return; }
    const msg = PD.gerar({de: p.fundido, nicho: p.nicho, code: !!p.code, mount: !!p.mount, perfil: p.perfil, perfilNome: "`tools/perfis/" + p._arquivo + "`", saidaBase: path.join(o.saida, p.projeto), repo: o.repo, cache});
    cont.gerados++; console.log("gerado " + p.projeto + ": " + msg);
  });
  console.log((o.saida ? "gerados " : "a gerar ") + cont.gerados + " · em dia " + cont.emDia + " · pulados " + cont.pulados + " · v" + atual);
}

module.exports = {lerPerfis, validar, cmpV, CAMPOS};
if(require.main === module){ try { main(); } catch(e){ console.error("leva: " + e.message); process.exit(1); } }
