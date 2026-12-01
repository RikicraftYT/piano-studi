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

// Sessioni: migrazione dal formato vecchio, seconda sessione, archivio, sincronizzazione di più sessioni.
const NEON_FINTO = 'https://ep-finto.c-2.us-east-1.aws.neon.tech/neondb';

const INVERNO = JSON.parse(fs.readFileSync(RADICE + 'sessioni/2026-inverno/piano.json', 'utf8'));
const fis2 = JSON.parse(JSON.stringify(INVERNO.materie.find((m) => m.id === 'fis2')));
fis2.esame = { data: '2027-06-25', appelli: ['2027-06-25'], tipo: 'Scritto' };
const ESTATE = {
  meta: { titolo: 'Sessione estiva 2027 (prova)' },
  impostazioni: { inizio: '2027-05-20', oreSettimanali: [5, 5, 5, 5, 5, 5, 5], durataBlocco: 90, maxMateriePerGiorno: 2, studioNelGiornoEsame: false, giorniNonDisponibili: [] },
  materie: [
    { id: 'mec', nome: 'Meccanica del volo', nomeBreve: 'Meccanica', colore: '#2E86AB', unita: 'capitoli', priorita: 'alta',
      esame: { data: '2027-06-20', appelli: ['2027-06-20'], tipo: 'Scritto' }, oreArgomento: 3, quotaEsercizi: 0.4, ripasso: { giorni: 2, ore: 6 },
      metodo: ['Metodo di prova per Meccanica.'],
      argomenti: [{ id: 'c1', titolo: 'Equilibrio' }, { id: 'c2', titolo: 'Stabilità' }, { id: 'c3', titolo: 'Manovre' }] },
    fis2,
  ],
  strategia: { fasi: [{ periodo: 'giugno', titolo: 'Fase estiva di prova', testo: 'Testo estivo.' }], consigli: ['Consiglio estivo.'] },
  quiz: [{ banca: 'fisica2', materia: 'fis2' }],
};
const INDICE_DUE = {
  attiva: '2027-estate',
  sincronizzazione: { neonUrl: NEON_FINTO },
  sessioni: [
    { id: '2026-inverno', titolo: 'Sessione invernale 2026/27', file: 'sessioni/2026-inverno/piano.json', chiaveVecchia: 'piano-studi:v1' },
    { id: '2027-estate', titolo: 'Sessione estiva 2027', file: 'sessioni/2027-estate/piano.json' },
  ],
};
const indiceUno = () => { const j = JSON.parse(fs.readFileSync(RADICE + 'sessioni/indice.json', 'utf8')); j.sincronizzazione = { neonUrl: NEON_FINTO }; return j; };

async function contesto(browser, nome, indice) {
  const ctx = await browser.newContext({ ...devices['Pixel 7'] });
  const errori = [];
  await ctx.route('**/vendor/neon.js', (r) => r.fulfill({ contentType: 'text/javascript', body: FINTO }));
  await ctx.route('**/__finto/**', async (r) => {
    const body = JSON.parse(r.request().postData() || '{}');
    await r.fulfill({ contentType: 'application/json', body: JSON.stringify(rispondi(r.request().url(), body)) });
  });
  await ctx.route('**/sessioni/indice.json', (r) => r.fulfill({ contentType: 'application/json', body: JSON.stringify(indice) }));
  await ctx.route('**/sessioni/2027-estate/piano.json', (r) => r.fulfill({ contentType: 'application/json', body: JSON.stringify(ESTATE) }));
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errori.push(`${nome}: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') errori.push(`${nome}: ${m.text()}`); });
  return { ctx, page, errori };
}
async function vai(page, url) { await page.goto(BASE + url); await page.waitForSelector('html.pronto'); }
async function accedi(page, modo = 'accedi') {
  await page.click('#btn-impostazioni');
  await page.waitForSelector('#imp-sync');
  await page.fill('#imp-sync input[name=email]', 'studente@example.com');
  await page.fill('#imp-sync input[name=password]', 'unaPasswordLunga1');
  await page.click(`#imp-sync button[data-modo=${modo}]`);
  await page.waitForFunction(() => document.querySelector('#imp-sync')?.textContent.includes('Collegato come'));
  await page.click('#dialogo-impostazioni [data-chiudi]');
  await page.waitForTimeout(250);
}
const leggi = (page, k) => page.evaluate((k) => JSON.parse(localStorage.getItem(k)), k);

(async () => {
  const browser = await chromium.launch();

  /* 1. Migrazione nel browser: i progressi della chiave vecchia passano alla sessione invernale */
  {
    const { ctx, page, errori } = await contesto(browser, 'migrazione', indiceUno());
    const adesso = Date.now();
    await page.goto(BASE + 'icons/icon.svg');
    await page.evaluate((t) => localStorage.setItem('piano-studi:v1', JSON.stringify({
      fatti: { 'eln.cap1.t1': '2026-12-01' }, ore: { '2026-12-01|eln': 180 }, saltati: ['2026-12-20'],
      modifiche: { 'o:2026-12-01|eln': t, 's:2026-12-20': t, 'f:eln.cap1.t1': t }, snapshot: null, tema: 'dark',
    })), adesso - 1000);
    await vai(page, '');
    const nuovo = await leggi(page, 'piano-studi:s:2026-inverno');
    ok(nuovo?.ore?.['2026-12-01|eln'] === 180 && nuovo.saltati.includes('2026-12-20'), 'migrazione: ore e giorni saltati nella nuova chiave');
    ok(!!(await leggi(page, 'piano-studi:v1')), 'migrazione: la chiave vecchia resta come copia');
    ok(await page.evaluate(() => document.documentElement.dataset.theme) === 'dark' && await page.evaluate(() => localStorage.getItem('piano-studi:tema')) === 'dark', 'migrazione: tema conservato');
    ok(!(await page.textContent('#titolo-piano')).includes('archivio'), 'una sola sessione: niente archivio');
    ok(errori.length === 0, 'migrazione: nessun errore ' + errori.join(' | '));
    await ctx.close();
  }

  /* 2. Due sessioni: l'estate attiva, l'inverno in archivio */
  {
    const { ctx, page, errori } = await contesto(browser, 'sessioni', INDICE_DUE);
    await vai(page, '?oggi=2027-05-25');
    ok((await page.textContent('#titolo-piano')).includes('estiva'), 'estate: titolo della sessione');
    const avanz = await page.textContent('#avanzamento');
    ok(avanz.includes('Meccanica') && !avanz.includes('Elettronica'), 'estate: materie della sessione');
    ok((await page.textContent('#metodo')).includes('Fase estiva di prova'), 'estate: "Come studiare" della sessione');
    ok((await page.$$('#oggi-contenuto input[data-ore]:not([disabled])')).length > 0, 'estate: ore di oggi spuntabili');
    ok(await page.$eval('#avanzamento [style*="2E86AB"], #esami [style*="2E86AB"]', () => true).catch(() => false), 'estate: colore della nuova materia');
    await page.click('#btn-impostazioni');
    await page.waitForSelector('#imp-sessioni');
    ok((await page.$$('#imp-sessioni li')).length === 2, 'impostazioni: elenco di 2 sessioni');
    await page.click('#dialogo-impostazioni [data-chiudi]');

    await page.goto(BASE + 'quiz.html'); await page.waitForSelector('html.pronto');
    const qm = await page.$$eval('.q-subj-name', (l) => l.map((x) => x.textContent));
    ok(qm.length === 1 && qm[0] === 'Fisica 2', 'quiz estate: solo le banche della sessione ' + qm.join(','));

    await vai(page, '?sessione=2026-inverno&oggi=2026-12-02');
    ok((await page.textContent('#titolo-piano')).includes('archivio'), 'inverno: segnato come archivio');
    ok(!!(await page.$('.avviso--archivio')), 'inverno: avviso di sola lettura');
    const tutti = await page.$$('#oggi-contenuto input[data-ore]');
    const disattivi = await page.$$('#oggi-contenuto input[data-ore][disabled]');
    ok(tutti.length > 0 && tutti.length === disattivi.length, 'inverno: spunte disattivate');
    ok(!(await page.$('[data-azione="salta"]')), 'inverno: niente "salta giorno"');
    const primaSnap = JSON.stringify((await leggi(page, 'piano-studi:s:2026-inverno:prova'))?.snapshot);
    await page.evaluate(() => document.querySelector('.arg')?.removeAttribute('disabled'));
    await page.evaluate(() => document.querySelector('.arg')?.click());
    await page.waitForTimeout(200);
    ok((await page.textContent('#toast')).includes('archivio'), 'inverno: modifica rifiutata con avviso');
    ok(JSON.stringify((await leggi(page, 'piano-studi:s:2026-inverno:prova'))?.snapshot) === primaSnap, 'inverno: calendario invariato');
    const link = await page.$eval('.mat__quiz', (a) => a.getAttribute('href'));
    ok(link.includes('sessione=2026-inverno'), 'inverno: link ai quiz della sessione ' + link);
    await page.goto(BASE + 'quiz.html?sessione=2026-inverno'); await page.waitForSelector('html.pronto');
    ok((await page.$$('.q-subj')).length === 6, 'quiz inverno: 6 banche');
    ok((await page.$eval('.schede a', (a) => a.getAttribute('href'))).includes('sessione=2026-inverno'), 'quiz inverno: la scheda Piano torna all\'inverno');

    await vai(page, '?sessione=non-esiste&oggi=2027-05-25');
    ok((await page.textContent('#titolo-piano')).includes('estiva'), 'sessione inesistente: si apre l\'attiva');

    // Inverno concluso, visto dall'archivio: riepilogo al posto di "Oggi", ultima settimana della sessione
    await page.evaluate(() => {
      const k = 'piano-studi:s:2026-inverno:prova';
      const s = JSON.parse(localStorage.getItem(k) || '{"fatti":{},"saltati":[],"modifiche":{}}');
      s.ore = { '2026-12-02|eln': 180, '2026-12-03|eln': 120, '2026-12-03|elt': 60 };
      localStorage.setItem(k, JSON.stringify(s));
    });
    await vai(page, '?sessione=2026-inverno&oggi=2027-06-01');
    ok(await page.textContent('#h-oggi') === 'Riepilogo', 'archivio concluso: "Riepilogo" al posto di "Oggi"');
    const riep = await page.textContent('#oggi-contenuto');
    ok(riep.includes('6h') && riep.includes('2 giorni') && riep.includes('Elettronica') && riep.includes('5h studiate'), 'archivio concluso: ore totali e per materia');
    ok((await page.textContent('#sett-intervallo')).includes('febbraio 2027'), 'archivio concluso: settimana finale della sessione');

    // Quiz con data simulata: prossimo appello rispetto a quella data
    await page.goto(BASE + 'quiz.html?sessione=2026-inverno&oggi=2027-01-25'); await page.waitForSelector('html.pronto');
    const eco = await page.$eval('[data-subject="economia"] .q-esame', (e) => e.textContent);
    ok(eco.includes('27 gen'), 'quiz con data simulata: prossimo appello di quella data ' + eco);
    ok(errori.length === 0, 'sessioni: nessun errore ' + errori.join(' | '));
    await ctx.close();
  }

  /* 3. Neon: riga nel formato vecchio, dispositivo vecchio che scrive dopo, due sessioni nella stessa riga */
  {
    const T0 = Date.now() - 60000;
    server.utenti['studente@example.com'] = { password: 'unaPasswordLunga1', user: { id: 'u1', email: 'studente@example.com' } };
    server.righe.u1 = { user_id: 'u1', dati: {
      versione: 1, fatti: {}, ore: { '2026-12-02|eln': 90 }, saltati: ['2026-12-21'],
      modifiche: { 'o:2026-12-02|eln': T0, 's:2026-12-21': T0 }, snapshot: null,
      quiz: { storico: [{ date: T0, subject: 'economia', correct: 5, total: 10, secs: 100 }], viste: {} },
    } };
    const A = await contesto(browser, 'A', indiceUno());
    await vai(A.page, '?oggi=2026-12-02&prova-sync=1');
    await accedi(A.page);
    await A.page.waitForTimeout(500);
    const locA = await leggi(A.page, 'piano-studi:s:2026-inverno:prova');
    ok(locA.ore['2026-12-02|eln'] === 90 && locA.saltati.includes('2026-12-21'), 'neon v1 → locale: ore e giorni saltati arrivati');
    ok((await leggi(A.page, 'quiz-history')).length === 1, 'neon v1 → locale: storico quiz arrivato');
    let riga = server.righe.u1.dati;
    ok(riga.versione === 2 && riga.sessioni?.['2026-inverno']?.ore?.['2026-12-02|eln'] === 90, 'neon: riga portata al formato 2');
    ok(riga.ore?.['2026-12-02|eln'] === 90 && riga.saltati?.includes('2026-12-21'), 'neon: copia nei campi vecchi per i dispositivi non aggiornati');

    // Un dispositivo con la versione vecchia scrive dopo (formato 1, senza "sessioni")
    const vecchio = { versione: 1, fatti: riga.fatti, ore: { ...riga.ore, '2026-12-01|elt': 60 }, saltati: riga.saltati,
      modifiche: { ...riga.modifiche, 'o:2026-12-01|elt': Date.now() }, snapshot: riga.snapshot, quiz: riga.quiz };
    server.righe.u1 = { user_id: 'u1', dati: vecchio };
    await A.page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
    await A.page.waitForTimeout(800);
    const locA2 = await leggi(A.page, 'piano-studi:s:2026-inverno:prova');
    ok(locA2.ore['2026-12-01|elt'] === 60 && locA2.ore['2026-12-02|eln'] === 90, 'dispositivo vecchio: la sua modifica arriva, nulla si perde');
    ok(server.righe.u1.dati.versione === 2 && server.righe.u1.dati.sessioni['2026-inverno'].ore['2026-12-01|elt'] === 60, 'neon: riga di nuovo nel formato 2');

    // Secondo dispositivo con due sessioni: lavora sull'estate
    const B = await contesto(browser, 'B', INDICE_DUE);
    await vai(B.page, '?oggi=2027-05-25&prova-sync=1');
    await accedi(B.page);
    await B.page.click('#oggi-contenuto .sessione__etichetta >> nth=0');
    await B.page.waitForTimeout(2800);
    riga = server.righe.u1.dati;
    const est = riga.sessioni['2027-estate'];
    ok(est && Object.keys(est.ore).some((k) => k.startsWith('2027-05-25|')), 'due sessioni: ore dell\'estate sul server');
    ok(Object.keys(riga.sessioni['2026-inverno'].ore).length === 2, 'due sessioni: l\'inverno resta intatto');
    ok(riga.ore === undefined && riga.fatti === undefined, 'due sessioni: con l\'inverno in archivio non si scrive più la copia nel formato 1');
    const invB = await leggi(B.page, 'piano-studi:s:2026-inverno:prova');
    ok(invB && Object.keys(invB.ore).length === 2, 'due sessioni: l\'inverno arriva anche nel browser del secondo dispositivo');
    await vai(B.page, '?sessione=2026-inverno&oggi=2026-12-02&prova-sync=1');
    ok((await B.page.$$('#oggi-contenuto input[data-ore]:checked')).length >= 1, 'archivio: le ore spuntate dell\'inverno si vedono');

    // Dispositivo nuovo che apre subito l'archivio: il calendario di ripiego non deve sostituire quello vero
    const prima = server.righe.u1.dati.sessioni['2026-inverno'].snapshot;
    const C = await contesto(browser, 'C', INDICE_DUE);
    await vai(C.page, '?sessione=2026-inverno&oggi=2027-06-01&prova-sync=1');
    ok((await leggi(C.page, 'piano-studi:s:2026-inverno:prova')) === null, 'archivio su dispositivo nuovo: nulla salvato prima della sincronizzazione');
    await accedi(C.page);
    await C.page.waitForTimeout(600);
    const dopo = server.righe.u1.dati.sessioni['2026-inverno'].snapshot;
    ok(prima && dopo && dopo.calcolatoIl === prima.calcolatoIl && JSON.stringify(dopo.assegnazioni) === JSON.stringify(prima.assegnazioni), 'archivio su dispositivo nuovo: il calendario vero sul server resta quello');
    const locC = await leggi(C.page, 'piano-studi:s:2026-inverno:prova');
    ok(locC?.snapshot?.calcolatoIl === prima.calcolatoIl, 'archivio su dispositivo nuovo: riceve il calendario vero');
    ok(Object.keys(locC.ore).length === 2, 'archivio su dispositivo nuovo: riceve le ore spuntate');

    ok(A.errori.length + B.errori.length + C.errori.length === 0, 'neon: nessun errore ' + [...A.errori, ...B.errori, ...C.errori].join(' | '));
  }

  /* 4. Versione precedente ancora in memoria che scrive nella chiave vecchia dopo la migrazione */
  {
    const { ctx, page, errori } = await contesto(browser, 'tardiva', indiceUno());
    const t = Date.now() - 5000;
    await page.goto(BASE + 'icons/icon.svg');
    await page.evaluate((t) => localStorage.setItem('piano-studi:v1', JSON.stringify({ fatti: {}, ore: { '2026-12-01|eln': 180 }, saltati: [], modifiche: { 'o:2026-12-01|eln': t }, snapshot: null })), t);
    await vai(page, '');
    await page.evaluate((t) => {
      const v = JSON.parse(localStorage.getItem('piano-studi:v1'));
      v.ore['2026-11-30|elt'] = 60; v.modifiche['o:2026-11-30|elt'] = t + 2000;
      v.saltati = ['2026-12-28']; v.modifiche['s:2026-12-28'] = t + 2000;
      localStorage.setItem('piano-studi:v1', JSON.stringify(v));
    }, t);
    await vai(page, '');
    const n = await leggi(page, 'piano-studi:s:2026-inverno');
    ok(n.ore['2026-11-30|elt'] === 60 && n.ore['2026-12-01|eln'] === 180 && n.saltati.includes('2026-12-28'), 'scrittura tardiva nella chiave vecchia: unita alla sessione');
    // Una spunta tolta nella versione nuova non torna dalla chiave vecchia
    await page.evaluate(() => {
      const k = 'piano-studi:s:2026-inverno';
      const s = JSON.parse(localStorage.getItem(k));
      delete s.ore['2026-12-01|eln']; s.modifiche['o:2026-12-01|eln'] = Date.now();
      localStorage.setItem(k, JSON.stringify(s));
    });
    await vai(page, '');
    ok(!(await leggi(page, 'piano-studi:s:2026-inverno')).ore['2026-12-01|eln'], 'scrittura tardiva: una spunta tolta dopo non ricompare');

    // Pagina dei quiz aperta per prima dopo l'aggiornamento: tema e migrazione
    const q = await contesto(browser, 'quiz-primo', indiceUno());
    await q.page.goto(BASE + 'icons/icon.svg');
    await q.page.evaluate(() => localStorage.setItem('piano-studi:v1', JSON.stringify({ fatti: {}, ore: { '2026-12-01|eln': 30 }, saltati: [], modifiche: {}, tema: 'dark' })));
    await q.page.goto(BASE + 'quiz.html'); await q.page.waitForSelector('html.pronto'); await q.page.waitForTimeout(300);
    ok(await q.page.evaluate(() => document.documentElement.dataset.theme) === 'dark', 'quiz aperto per primo: tema della versione precedente');
    ok(!!(await leggi(q.page, 'piano-studi:s:2026-inverno')), 'quiz aperto per primo: progressi migrati');
    ok(errori.length + q.errori.length === 0, 'tardiva: nessun errore ' + [...errori, ...q.errori].join(' | '));
    await ctx.close(); await q.ctx.close();
  }

  await browser.close();
  console.log(ko ? `${ko} verifiche fallite` : 'tutto ok');
})();
