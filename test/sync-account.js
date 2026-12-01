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
const stato = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('piano-studi:s:2026-inverno:prova')));

(async () => {
  const browser = await chromium.launch();
  const A = await dispositivo(browser, 'browser');
  const p = A.page;
  const domande = [];
  p.on('dialog', async (d) => { domande.push(d.message()); await d.dismiss(); });
  // account 1: crea, spunta
  await apriImpostazioni(p);
  await p.fill('#imp-sync input[name=email]', 'uno@example.com');
  await p.fill('#imp-sync input[name=password]', 'passwordLunga1');
  await p.click('#imp-sync button[data-modo=registrati]');
  await p.waitForFunction(() => document.querySelector('#imp-sync')?.textContent.includes('Collegato come'));
  await chiudiImpostazioni(p);
  await p.click('#oggi-contenuto .sessione__etichetta >> nth=0');
  await p.waitForTimeout(2600);
  // esce, entra con l'account 2 e risponde "no" alla domanda
  await apriImpostazioni(p);
  await p.click('[data-azione="sync-esci"]');
  await p.waitForSelector('#imp-sync form');
  await p.fill('#imp-sync input[name=email]', 'due@example.com');
  await p.fill('#imp-sync input[name=password]', 'passwordLunga2');
  await p.click('#imp-sync button[data-modo=registrati]');
  await p.waitForFunction(() => document.querySelector('#imp-sync')?.textContent.includes('Collegato come'));
  await p.waitForTimeout(2600);
  ok(domande.some((m) => m.includes('un altro account')), 'cambio account: compare la domanda');
  const righe = Object.values(server.righe);
  const r2 = righe.find((r) => r.user_id !== righe[0].user_id) ?? righe[1];
  const spunte2 = r2 ? Object.values(r2.dati.ore).filter(Boolean).length : -1;
  ok(spunte2 === 0, `account 2 non riceve le spunte dell'account 1 (${spunte2})`);
  ok(A.errori.length === 0, 'nessun errore ' + A.errori.join(' | '));
  await browser.close();
})();
