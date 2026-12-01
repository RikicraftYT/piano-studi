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
  const A = await dispositivo(browser, 'telefono');
  const B = await dispositivo(browser, 'pc');

  // A: crea l'account
  await apriImpostazioni(A.page);
  await A.page.fill('#imp-sync input[name=email]', 'studente@example.com');
  await A.page.fill('#imp-sync input[name=password]', 'unaPasswordLunga1');
  await A.page.click('#imp-sync button[data-modo=registrati]');
  await A.page.waitForFunction(() => document.querySelector('#imp-sync')?.textContent.includes('Collegato come'));
  ok(true, 'telefono: account creato e collegato');
  await chiudiImpostazioni(A.page);
  ok((await A.page.textContent('#piede')).includes('studente@example.com'), 'piede mostra l\'account');

  // A: spunta le due sessioni di oggi
  await A.page.click('#oggi-contenuto .sessione__etichetta >> nth=0');
  await A.page.click('#oggi-contenuto .sessione__etichetta >> nth=1');
  await A.page.waitForTimeout(2800);
  const riga = Object.values(server.righe)[0];
  ok(riga && Object.values(riga.dati.ore).filter(Boolean).length >= 2, 'telefono: spunte inviate al server');

  // B: accede con password sbagliata, poi giusta
  await apriImpostazioni(B.page);
  await B.page.fill('#imp-sync input[name=email]', 'studente@example.com');
  await B.page.fill('#imp-sync input[name=password]', 'sbagliata123');
  await B.page.click('#imp-sync button[data-modo=accedi]');
  await B.page.waitForTimeout(400);
  ok((await B.page.textContent('#toast')).includes('Email o password non corretti'), 'pc: password sbagliata segnalata');
  await B.page.fill('#imp-sync input[name=password]', 'unaPasswordLunga1');
  await B.page.click('#imp-sync button[data-modo=accedi]');
  await B.page.waitForFunction(() => document.querySelector('#imp-sync')?.textContent.includes('Collegato come'));
  await chiudiImpostazioni(B.page);
  ok(JSON.stringify(await spuntate(B.page)) === JSON.stringify(await spuntate(A.page)), 'pc: vede le spunte del telefono');

  // B: toglie una spunta e salta domani
  await B.page.click('#oggi-contenuto .sessione__etichetta >> nth=0');
  await B.page.click('#settimana [data-giorno="2026-12-03"]');
  await B.page.click('#sett-dettaglio [data-azione="salta"]');
  await B.page.waitForTimeout(2800);

  // A: torna in primo piano e si aggiorna
  await A.page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await A.page.waitForTimeout(800);
  console.log('   A', JSON.stringify(await spuntate(A.page)), 'B', JSON.stringify(await spuntate(B.page)));
  const sA = await stato(A.page);
  const fA = Object.values(sA.ore).filter(Boolean).length;
  const fB = Object.values((await stato(B.page)).ore).filter(Boolean).length;
  ok(JSON.stringify(await spuntate(A.page)) === JSON.stringify(await spuntate(B.page)) && fA === fB && fA === 1, `telefono: spunta tolta sul pc risulta tolta (spunte ${fA} = ${fB})`);
  ok(sA.saltati.includes('2026-12-03'), 'telefono: giorno saltato sul pc risulta saltato');
  ok(sA.snapshot.saltati.includes('2026-12-03') && !Object.values(sA.snapshot.assegnazioni).includes('2026-12-03'), 'telefono: calendario rispetta il giorno saltato');

  // A: annulla il salto (azione sul telefono), il pc si allinea
  await A.page.click('#settimana [data-giorno="2026-12-03"]');
  await A.page.click('#sett-dettaglio [data-azione="ripristina"]');
  await A.page.waitForTimeout(2800);
  await B.page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await B.page.waitForTimeout(800);
  ok(!(await stato(B.page)).saltati.includes('2026-12-03'), 'pc: giorno ripristinato sul telefono torna disponibile');

  // B: esce
  await apriImpostazioni(B.page);
  await B.page.click('[data-azione="sync-esci"]');
  await B.page.waitForTimeout(300);
  ok(!!(await B.page.$('#imp-sync form')), 'pc: dopo l\'uscita torna il modulo di accesso');

  ok(A.errori.length + B.errori.length === 0, 'nessun errore in console ' + [...A.errori, ...B.errori].join(' | '));
  await browser.close();

  // Il vero SDK si carica nel browser e crea il client senza errori.
  const b2 = await chromium.launch();
  const p = await b2.newPage();
  const err2 = [];
  p.on('pageerror', (e) => err2.push(e.message));
  await p.goto(BASE);
  const forma = await p.evaluate(async () => {
    const m = await import('/vendor/neon.js');
    const c = m.createClient('https://ep-esempio-123456.c-2.us-east-1.aws.neon.tech/neondb');
    return [typeof c.auth.signIn.email, typeof c.auth.signUp.email, typeof c.auth.getSession, typeof c.from];
  });
  ok(forma.every((t) => t === 'function') && !err2.length, 'SDK vero: si carica e crea il client ' + forma.join(',') + ' ' + err2.join(' | '));
  await b2.close();
  console.log(ko ? `${ko} verifiche fallite` : 'tutto ok');
})();
