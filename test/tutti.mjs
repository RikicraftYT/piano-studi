// Esegue tutti i controlli del progetto: node test/tutti.mjs
//
// - motore e unione dei dati (solo Node);
// - pagina, sincronizzazione (con un finto Neon), quiz e sessioni nel browser
//   (serve Playwright con Chromium);
// - file delle sessioni (strumenti/verifica-sessione.mjs);
// - banche di domande (quiz/check.js, serve il pacchetto katex; se manca si salta).
//
// Avvia da solo un piccolo server statico sulla cartella del progetto.
// Esce con codice 1 se qualcosa non va.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const QUI = path.dirname(fileURLToPath(import.meta.url));
const RADICE = path.resolve(QUI, '..');
const PORTA = Number(process.env.PORTA) || 8765;
const BASE = `http://localhost:${PORTA}/`;

const SOLO_NODE = ['unione-stati.mjs', 'unione-quiz.mjs', 'motore-robustezza.mjs'];
const BROWSER = ['pagina.js', 'pagina-casi-limite.js', 'pagina-audit.js', 'ore-per-materia.js',
  'sync-due-dispositivi.js', 'sync-account.js', 'sync-quiz.js', 'sessioni.js', 'quiz-argomenti.js', 'ore-reali.js', 'esiti.js', 'avanzamento.js', 'quiz-errori.js'];

const TIPI = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2' };

function server() {
  const s = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, BASE).pathname);
    if (p.endsWith('/')) p += 'index.html';
    const file = path.join(RADICE, p);
    if (!file.startsWith(RADICE) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': TIPI[path.extname(file)] ?? 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((ok, no) => {
    s.once('error', (e) => (e.code === 'EADDRINUSE' ? ok(null) : no(e))); // un server c'è già: si usa quello
    s.listen(PORTA, () => ok(s));
  });
}

function esegui(file, args = [], env = {}) {
  return new Promise((ok) => {
    const t0 = Date.now();
    const p = spawn(process.execPath, [file, ...args], { cwd: RADICE, env: { ...process.env, BASE, ...env } });
    let out = '';
    p.stdout.on('data', (d) => { out += d; });
    p.stderr.on('data', (d) => { out += d; });
    p.on('close', (code) => ok({ code, out, ms: Date.now() - t0 }));
  });
}

const s = await server();
let falliti = 0;
const riga = (nome, r) => {
  const ko = r.code !== 0 || /^FAIL|✗/m.test(r.out);
  if (ko) falliti++;
  console.log(`${ko ? '✗' : '✓'} ${nome} (${(r.ms / 1000).toFixed(1)} s)`);
  if (ko) console.log(r.out.split('\n').filter((l) => /FAIL|✗|Error|error/.test(l)).slice(0, 15).map((l) => `    ${l}`).join('\n') || r.out.slice(-800));
};

let playwright = true;
try { createRequire(import.meta.url)('playwright'); } catch { playwright = false; }

for (const t of SOLO_NODE) riga(t, await esegui(path.join(QUI, t)));
if (playwright) for (const t of BROWSER) riga(t, await esegui(path.join(QUI, t)));
else console.log('- test nel browser saltati: Playwright non installato');
riga('verifica-sessione', await esegui(path.join(RADICE, 'strumenti/verifica-sessione.mjs')));

let katex = true;
try { createRequire(path.join(RADICE, 'quiz/check.js'))('katex'); } catch { katex = fs.existsSync('/opt/npm-tools/node_modules/katex'); }
if (katex) riga('quiz/check.js', await esegui(path.join(RADICE, 'quiz/check.js')));
else console.log('- banche di domande saltate: pacchetto katex non installato');

s?.close();
console.log(falliti ? `\n${falliti} controlli falliti` : '\nTutto in regola.');
process.exit(falliti ? 1 : 0);
