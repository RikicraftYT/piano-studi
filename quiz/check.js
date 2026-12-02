// Controllo della banca domande (serve Node e il pacchetto katex).
// Controlla anche che quiz/banche.json corrisponda ai file presenti.
// Uso: node check.js                      (tutte le materie)
//      node check.js elettrotecnica       (una materia)
//      node check.js elettrotecnica/basi  (un argomento)
const fs = require("fs"), vm = require("vm"), path = require("path");
let katex;
try { katex = require("katex"); } catch (e) { katex = require("/opt/npm-tools/node_modules/katex"); }
const dir = __dirname;
const only = process.argv.slice(2).find((a) => !a.startsWith("--")) || "";
const [onlySubj, onlyTopic] = only.split("/");
const ctx = vm.createContext({ Math, console, String, Number, Set, Map, Array, Object, Error, isFinite });
vm.runInContext(fs.readFileSync(path.join(dir, "lib.js"), "utf8") + "\nthis.TOPICS=TOPICS;this.SUBJECTS=SUBJECTS;this.G=G;", ctx);
let errors = 0;
const err = (m) => { errors++; if (errors < 80) console.log("  ✗ " + m); };
function checkMath(s, where) {
  if (typeof s !== "string" || !s.trim()) return err(where + ": stringa vuota o non stringa");
  const noDisp = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => { try { katex.renderToString(m, { throwOnError: true, displayMode: true }); } catch (e) { err(where + ": KaTeX: " + e.message.slice(0, 90)); } return ""; });
  const parts = noDisp.split("$");
  if (parts.length % 2 === 0) return err(where + ": numero dispari di $ → " + s.slice(0, 70));
  parts.forEach((p, i) => { if (i % 2 === 1) { if (!p.trim()) err(where + ": $$ vuoto"); try { katex.renderToString(p, { throwOnError: true }); } catch (e) { err(where + ": KaTeX: " + e.message.slice(0, 90) + " in «" + p.slice(0, 50) + "»"); } } });
  if (/[²³¹⁰⁻₀₁₂₃·×−]/.test(noDisp.split("$").filter((_, i) => i % 2 === 0).join(""))) err(where + ": simboli Unicode fuori da LaTeX → " + s.slice(0, 70));
  if (/(NaN|Infinity|undefined)/.test(s)) err(where + ": valore non valido → " + s.slice(0, 70));
}
// quiz/banche.json deve elencare esattamente le cartelle e i file presenti (la pagina carica solo quelli).
let banche = {};
try { banche = JSON.parse(fs.readFileSync(path.join(dir, "banche.json"), "utf8")); } catch (e) { err("banche.json: " + e.message); }
for (const d of fs.readdirSync(path.join(dir, "materie"))) {
  const suDisco = fs.readdirSync(path.join(dir, "materie", d)).filter((f) => f.endsWith(".js") && f !== "_materia.js").map((f) => f.slice(0, -3)).sort();
  const elencati = Array.isArray(banche[d]) ? [...banche[d]].sort() : null;
  if (!elencati) err(`banche.json: manca la banca "${d}"`);
  else if (JSON.stringify(elencati) !== JSON.stringify(suDisco)) err(`banche.json: "${d}" elenca [${elencati}] ma su disco ci sono [${suDisco}]`);
}
for (const b of Object.keys(banche)) if (!fs.existsSync(path.join(dir, "materie", b, "_materia.js"))) err(`banche.json: la banca "${b}" non ha la cartella o il file _materia.js`);
const subjDirs = fs.readdirSync(path.join(dir, "materie")).filter((d) => !onlySubj || d === onlySubj);
const conteggi = {};
for (const sd of subjDirs) {
  const base = path.join(dir, "materie", sd);
  vm.runInContext(fs.readFileSync(path.join(base, "_materia.js"), "utf8"), ctx, { filename: sd + "/_materia.js" });
  if (!ctx.SUBJECTS[sd]) { err(sd + ": registerSubject non chiamato con la chiave della cartella"); continue; }
  console.log("\n" + ctx.SUBJECTS[sd].name);
  const files = fs.readdirSync(base).filter((f) => f.endsWith(".js") && f !== "_materia.js" && (!onlyTopic || f === onlyTopic + ".js"));
  let grand = 0;
  for (const f of files) {
    const key = f.replace(".js", "");
    vm.runInContext(fs.readFileSync(path.join(base, f), "utf8"), ctx, { filename: sd + "/" + f });
    const T = ctx.TOPICS[sd + "/" + key];
    if (!T) { err(sd + "/" + key + ": registerTopic non chiamato con la chiave del file"); continue; }
    let nStatic = 0, nGen = 0; const prompts = new Set(); const lv = { F: 0, M: 0, D: 0 };
    T.questions.forEach((q, idx) => {
      const isGen = typeof q === "function";
      isGen ? nGen++ : nStatic++;
      const runs = isGen ? 300 : 1;
      for (let k = 0; k < runs; k++) {
        let t;
        try { t = isGen ? q() : q; } catch (e) { err(`${key}#${idx} generatore: ${e.message}`); break; }
        const w = `${key}#${idx}${isGen ? "(gen)" : ""}`;
        if (!Array.isArray(t) || t.length !== 5) { err(w + ": formato non valido"); break; }
        const [L, p, c, bad, e] = t;
        if (!(L in lv)) { err(w + ": livello " + L); break; }
        if (k === 0) { lv[L]++; if (prompts.has(p) && !isGen) err(w + ": prompt duplicato"); prompts.add(p); }
        if (!Array.isArray(bad) || bad.length !== 3) { err(w + ": servono 3 errate"); break; }
        const all = [c, ...bad];
        if (new Set(all).size !== 4) { err(w + ": opzioni non distinte → " + JSON.stringify(all).slice(0, 160)); break; }
        const before = errors;
        [p, ...all, e].forEach((s, i) => checkMath(s, w + (i === 0 ? " testo" : i < 5 ? " opz" + i : " spieg")));
        if (errors > before) break;
      }
    });
    const tot = nStatic + nGen; grand += tot;
    console.log(`  ${key}: ${nStatic} statiche + ${nGen} generate = ${tot} voci | F${lv.F} M${lv.M} D${lv.D}` + (tot < 85 ? "  ⚠ totale < 85" : ""));
  }
  console.log("  totale materia: " + grand);
  conteggi[sd] = { argomenti: files.length, domande: grand };
}

// quiz/conteggi.json: argomenti e domande di ogni banca, per la pagina iniziale dei quiz
// (che così non deve scaricare tutte le domande). Si aggiorna con --aggiorna.
if (!onlySubj) {
  const file = path.join(dir, "conteggi.json");
  const atteso = JSON.stringify(Object.fromEntries(Object.keys(conteggi).sort().map((k) => [k, conteggi[k]])), null, 2) + "\n";
  if (process.argv.includes("--aggiorna")) { fs.writeFileSync(file, atteso); console.log("\nconteggi.json aggiornato"); }
  else if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== atteso) err("conteggi.json non è aggiornato: esegui node quiz/check.js --aggiorna");
}
console.log(errors ? `\n${errors} problemi` : "\nOK: nessun problema");
process.exit(errors ? 1 : 0);
