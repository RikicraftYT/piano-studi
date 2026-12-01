// Verifica delle correzioni dell'audit, caso per caso.
const { chromium, devices } = require('playwright');
const RADICE = require('path').resolve(__dirname, '..') + '/';
const fs = require('fs');
const BASE = process.env.BASE || 'http://localhost:8765/';
let ko = 0;
const ok = (c, m) => { console.log(c ? 'PASS' : 'FAIL', m); if (!c) { ko++; process.exitCode = 1; } };

(async () => {
  const browser = await chromium.launch();

  // 1. La data simulata non tocca il piano vero
  {
    const ctx = await browser.newContext();
    await ctx.route('**/vendor/neon.js', (r) => r.abort());
    const p = await ctx.newPage();
    await p.goto(BASE); await p.waitForSelector('html.pronto');
    const vero = await p.evaluate(() => JSON.parse(localStorage.getItem('piano-studi:s:2026-inverno')).snapshot.calcolatoIl);
    await p.goto(BASE + '?oggi=2027-01-20'); await p.waitForSelector('html.pronto');
    await p.goto(BASE); await p.waitForSelector('html.pronto');
    const dopo = await p.evaluate(() => JSON.parse(localStorage.getItem('piano-studi:s:2026-inverno')).snapshot);
    ok(dopo.calcolatoIl === vero && dopo.da < '2027-01-20', 'data simulata: il piano vero resta intatto');
    await ctx.close();
  }

  // 2. SDK di Neon non caricato all'apertura se non c'è mai stato un accesso
  {
    const ctx = await browser.newContext();
    const caricati = [];
    await ctx.route('**/vendor/neon.js', (r) => { caricati.push(r.request().url()); r.abort(); });
    await ctx.route('**/*.neon.tech/**', (r) => r.abort());
    const p = await ctx.newPage();
    await p.goto(BASE); await p.waitForSelector('html.pronto'); await p.waitForTimeout(500);
    ok(caricati.length === 0, `SDK non scaricato all'apertura (${caricati.length} richieste)`);
    await p.click('#btn-impostazioni');
    await p.waitForSelector('#imp-sync');
    const testo = await p.textContent('#imp-sync');
    ok(!testo.includes('non riuscita') && !!(await p.$('#imp-sync form')), 'impostazioni: modulo di accesso senza errori preventivi');
    await ctx.close();
  }

  const ctx = await browser.newContext({ ...devices['iPhone SE'] });
  await ctx.route('**/vendor/neon.js', (r) => r.abort());
  const p = await ctx.newPage();
  const errori = [];
  p.on('pageerror', (e) => errori.push(e.message));
  let alert = false;
  p.on('dialog', async (d) => { alert = true; await d.dismiss(); });

  // 3. Dopo l'ultimo esame nessun avviso "il tempo non basta"
  await p.goto(BASE + '?oggi=2027-02-20'); await p.waitForSelector('html.pronto');
  ok(!(await p.textContent('#avvisi')).includes('non basta'), 'dopo la sessione: nessun avviso di tempo');

  // 4. Codice di importazione malevolo: nessuno script, giorno non valido scartato
  await p.goto(BASE + '?oggi=2026-12-02'); await p.waitForSelector('html.pronto');
  const malevolo = { app: 'piano-studi', fatti: { 'eln.c01.t1': '2026-12-01', '__proto__': 'x' }, saltati: ['9999-01-01-"><img src=x onerror=alert(1)>', 'x', '2026-12-09'] };
  const codice = 'PS1j.' + Buffer.from(JSON.stringify(malevolo)).toString('base64url');
  await p.click('#btn-impostazioni'); await p.waitForSelector('#codice-import');
  await p.fill('#codice-import', codice);
  await p.click('[data-azione="importa-codice"]');
  await p.waitForTimeout(600);
  await p.click('#dialogo-impostazioni [data-chiudi]'); await p.waitForTimeout(300);
  await p.click('#btn-impostazioni'); await p.waitForTimeout(400);
  const stato = await p.evaluate(() => JSON.parse(localStorage.getItem('piano-studi:s:2026-inverno:prova')));
  ok(!alert, 'importazione malevola: nessuno script eseguito');
  ok(JSON.stringify(stato.saltati) === '["2026-12-09"]', 'importazione malevola: solo il giorno valido è stato importato');
  ok((await p.$$('#di-corpo .imp')).length >= 4, 'impostazioni si aprono normalmente dopo l\'importazione');
  await p.click('#dialogo-impostazioni [data-chiudi]'); await p.waitForTimeout(300);

  // 5. Etichetta della settimana non tagliata a 320 px
  const tagliate = await p.$$eval('#settimana .g__nota', (l) => l.filter((x) => x.scrollWidth > x.clientWidth + 1).map((x) => x.textContent));
  ok(tagliate.length === 0, `settimana a 320 px: nessuna etichetta tagliata ${JSON.stringify(tagliate)}`);

  // 6. Focus conservato dopo Invio su un giorno della settimana e su un argomento
  await p.focus('#settimana [data-giorno="2026-12-03"]');
  await p.keyboard.press('Enter');
  ok(await p.evaluate(() => document.activeElement?.dataset?.giorno === '2026-12-03'), 'focus resta sul giorno della settimana');
  await p.click('details.mat[data-materia="an2"] > summary');
  await p.focus('[data-argomento="rn"]');
  await p.keyboard.press('Enter');
  ok(await p.evaluate(() => document.activeElement?.dataset?.argomento === 'rn'), 'focus resta sull\'argomento dopo il ricalcolo');

  // 7. Ricalcola prima dell'inizio non mette sessioni prima del 1° dicembre
  await p.goto(BASE + '?oggi=2026-11-25'); await p.waitForSelector('html.pronto');
  await p.click('#btn-impostazioni'); await p.waitForSelector('[data-azione="ricalcola"]');
  await p.click('#di-corpo [data-azione="ricalcola"]');
  await p.waitForTimeout(300);
  const prima = await p.evaluate(() => Object.values(JSON.parse(localStorage.getItem('piano-studi:s:2026-inverno:prova')).snapshot.assegnazioni).filter((d) => d < '2026-12-01').length);
  ok(prima === 0, `ricalcolo prima dell'inizio: ${prima} sessioni prima del 1° dicembre`);

  // 8. Ripasso pre-appello mostrato come una sola sessione per tipo
  await p.goto(BASE + '?oggi=2027-01-20'); await p.waitForSelector('html.pronto');
  const righe = await p.$$eval('#oggi-contenuto > .sessioni .sessione__titolo', (l) => l.map((x) => x.textContent.trim()));
  ok(righe.filter((t) => t.startsWith('Ripasso per il')).length <= 2, `ripasso pre-appello raggruppato: ${JSON.stringify(righe)}`);

  ok(errori.length === 0, 'nessun errore JS ' + errori.join(' | '));
  await browser.close();
  console.log(ko ? `${ko} verifiche fallite` : 'tutto ok');
})();
