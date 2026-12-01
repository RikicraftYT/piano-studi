// Prova end-to-end della sincronizzazione con due "dispositivi" (due contesti
// del browser) e un finto server Neon in memoria al posto di vendor/neon.js.
const { chromium, devices } = require('playwright');
const RADICE = require('path').resolve(__dirname, '..') + '/';
const fs = require('fs');

const BASE = process.env.BASE || 'http://localhost:8765/';
let ko = 0;
const ok = (c, m) => { console.log(c ? 'PASS' : 'FAIL', m); if (!c) { ko++; process.exitCode = 1; } };

const FINTO = `
const sessione = () => JSON.parse(localStorage.getItem('finto-sessione') || 'null');
const chiama = (p, b) => fetch('/__finto' + p, { method: 'POST', body: JSON.stringify(b) }).then((r) => r.json());
export function createClient(url) {
  return {
    auth: {
      async getSession() {
        const u = sessione();
        return { data: u ? { session: { user: u }, user: u } : { session: null }, error: null };
      },
      signIn: { async email(c) {
        const r = await chiama('/signin', c);
        if (r.error) return { data: null, error: { message: r.error } };
        localStorage.setItem('finto-sessione', JSON.stringify(r.user));
        return { data: { user: r.user, session: {} }, error: null };
      } },
      signUp: { async email(c) {
        const r = await chiama('/signup', c);
        if (r.error) return { data: null, error: { message: r.error } };
        localStorage.setItem('finto-sessione', JSON.stringify(r.user));
        return { data: { user: r.user, session: {} }, error: null };
      } },
      async signOut() { localStorage.removeItem('finto-sessione'); return { error: null }; },
    },
    from() {
      const u = sessione();
      return {
        select() { return { async maybeSingle() { const r = await chiama('/get', { id: u.id }); return { data: r.riga, error: null }; } }; },
        async insert(o) { await chiama('/put', { id: u.id, riga: { user_id: u.id, ...o } }); return { error: null }; },
        update(o) { return { async eq(_c, v) { await chiama('/put', { id: u.id, riga: { user_id: v, ...o } }); return { error: null }; } }; },
      };
    },
  };
}`;

const server = { utenti: {}, righe: {} };
function rispondi(path, body) {
  if (path.endsWith('/signup')) {
    if (server.utenti[body.email]) return { error: 'User already exists' };
    server.utenti[body.email] = { password: body.password, user: { id: 'u' + Object.keys(server.utenti).length, email: body.email } };
    return { user: server.utenti[body.email].user };
  }
  if (path.endsWith('/signin')) {
    const u = server.utenti[body.email];
    if (!u || u.password !== body.password) return { error: 'Invalid email or password' };
    return { user: u.user };
  }
  if (path.endsWith('/get')) return { riga: server.righe[body.id] ?? null };
  if (path.endsWith('/put')) { server.righe[body.id] = body.riga; return {}; }
  return { error: 'boh' };
}

async function dispositivo(browser, nome) {
  const ctx = await browser.newContext({ ...devices['Pixel 7'] });
  const errori = [];
  await ctx.route('**/vendor/neon.js', (r) => r.fulfill({ contentType: 'text/javascript', body: FINTO }));
  await ctx.route('**/__finto/**', async (r) => {
    const body = JSON.parse(r.request().postData() || '{}');
    await r.fulfill({ contentType: 'application/json', body: JSON.stringify(rispondi(r.request().url(), body)) });
  });
  await ctx.route('**/sessioni/indice.json', async (r) => {
    const j = JSON.parse(fs.readFileSync(RADICE + 'sessioni/indice.json', 'utf8'));
    j.sincronizzazione = { neonUrl: 'https://ep-finto.c-2.us-east-1.aws.neon.tech/neondb' };
    await r.fulfill({ contentType: 'application/json', body: JSON.stringify(j) });
  });
  await ctx.route('**/sessioni/2026-inverno/piano.json', async (r) => {
    const j = JSON.parse(fs.readFileSync(RADICE + 'sessioni/2026-inverno/piano.json', 'utf8'));
    j.sincronizzazione = { neonUrl: 'https://ep-finto.c-2.us-east-1.aws.neon.tech/neondb' };
    await r.fulfill({ contentType: 'application/json', body: JSON.stringify(j) });
  });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errori.push(`${nome}: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') errori.push(`${nome}: ${m.text()}`); });
  await page.goto(`${BASE}?oggi=2026-12-02&prova-sync=1`);
  await page.waitForSelector('html.pronto');
  return { ctx, page, errori };
}

async function apriImpostazioni(page) {
  await page.click('#btn-impostazioni');
  await page.waitForSelector('#imp-sync');
}
async function chiudiImpostazioni(page) {
  await page.click('#dialogo-impostazioni [data-chiudi]');
  await page.waitForTimeout(250);
}
const spuntate = (page) => page.$$eval('#oggi-contenuto input[data-ore]', (l) => l.map((x) => x.checked));
async function accedi(page, modo) {
  await apriImpostazioni(page);
  await page.fill('#imp-sync input[name=email]', 'studente@example.com');
  await page.fill('#imp-sync input[name=password]', 'unaPasswordLunga1');
  await page.click(`#imp-sync button[data-modo=${modo}]`);
  await page.waitForFunction(() => document.querySelector('#imp-sync')?.textContent.includes('Collegato come'));
  await chiudiImpostazioni(page);
}
async function faiQuiz(page, materia) {
  await page.goto(`${BASE}quiz.html#${materia}`);
  await page.waitForSelector('#startBtn');
  await page.click('#startBtn');
  for (let i = 0; i < 10; i++) {
    await page.click('.q-opt >> nth=0');
    if (await page.$('#submit')) { await page.click('#submit'); await page.click('#confirmYes'); break; }
    await page.click('#next');
  }
  await page.waitForSelector('.q-result');
}
const tentativi = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('quiz-history') || '[]'));

(async () => {
  const browser = await chromium.launch();
  const A = await dispositivo(browser, 'telefono');
  const B = await dispositivo(browser, 'pc');
  await accedi(A.page, 'registrati');

  // Telefono: fa un quiz di Economia
  await faiQuiz(A.page, 'economia');
  await A.page.waitForTimeout(2000);
  const riga = Object.values(server.righe)[0];
  ok(riga?.dati?.quiz?.storico?.length === 1 && riga.dati.quiz.storico[0].subject === 'economia', 'telefono: tentativo inviato al server');
  console.log('   viste server', JSON.stringify(riga?.dati?.quiz?.viste).slice(0,200), 'locali', (await A.page.evaluate(() => localStorage.getItem('quiz-seen'))).slice(0,200));
  ok(Object.keys(riga?.dati?.quiz?.viste ?? {}).length >= 10, 'telefono: domande viste inviate');
  await A.page.goto(`${BASE}quiz.html`);
  await A.page.waitForFunction(() => document.getElementById('q-sync')?.textContent.includes('sincronizzati'));
  ok(true, 'quiz: mostra che i risultati sono sincronizzati');

  // PC: fa un quiz di Elettronica prima di accedere, poi accede dal piano
  await faiQuiz(B.page, 'elettronica');
  await B.page.goto(`${BASE}?oggi=2026-12-02&prova-sync=1`);
  await B.page.waitForSelector('html.pronto');
  await accedi(B.page, 'accedi');
  await B.page.waitForTimeout(500);
  const tB = await tentativi(B.page);
  ok(tB.length === 2 && tB.some((t) => t.subject === 'economia') && tB.some((t) => t.subject === 'elettronica'), 'pc: dopo l\'accesso dal piano ha entrambi i tentativi');
  await B.page.goto(`${BASE}quiz.html`);
  await B.page.waitForSelector('.q-history');
  ok((await B.page.$$('.q-hist li')).length === 2, 'pc: la pagina quiz mostra 2 tentativi');
  await B.page.waitForTimeout(2500);
  ok(Object.values(server.righe)[0].dati.quiz.storico.length === 2, 'server: 2 tentativi');

  // Telefono, pagina quiz aperta: torna in primo piano e riceve il tentativo del pc
  await A.page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await A.page.waitForTimeout(800);
  ok((await A.page.$$('.q-hist li')).length === 2, 'telefono: quiz aggiornati tornando in primo piano');

  // Il piano non perde nulla
  const finale = Object.values(server.righe)[0].dati;
  ok(typeof finale.fatti === 'object' && Array.isArray(finale.saltati) && typeof finale.ore === 'object', 'riga: progressi del piano intatti');
  ok(!('quiz' in (JSON.parse(await B.page.evaluate(() => localStorage.getItem('piano-studi:s:2026-inverno:prova'))) || {})), 'piano: i quiz non finiscono nello stato del piano');

  ok(A.errori.length + B.errori.length === 0, 'nessun errore in console ' + [...A.errori, ...B.errori].join(' | '));
  await browser.close();
  console.log(ko ? `${ko} verifiche fallite` : 'tutto ok');
})();
