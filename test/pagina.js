const { chromium, devices } = require('playwright');
const RADICE = require('path').resolve(__dirname, '..') + '/';
const OUT = require('os').tmpdir(); // screenshot di controllo, fuori dal progetto
const URL = process.env.BASE || 'http://localhost:8765/';
const errs = [];
const ok = (cond, msg) => { console.log(cond ? 'PASS' : 'FAIL', msg); if (!cond) process.exitCode = 1; };

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ ...devices['Pixel 7'], permissions: ['clipboard-read', 'clipboard-write'] });
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  page.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
  const stato = () => page.evaluate(() => JSON.parse(localStorage.getItem('piano-studi:s:2026-inverno:prova')));
  const vai = async (oggi) => { await page.goto(`${URL}?oggi=${oggi}`); await page.waitForSelector('html.pronto'); };

  await vai('2026-12-03');
  const riep0 = await page.textContent('#oggi-riepilogo');
  await page.click('#oggi-contenuto .sessione__etichetta >> nth=0');
  const riep1 = await page.textContent('#oggi-riepilogo');
  ok(riep0 !== riep1 && /1\/\d fatte/.test(riep1), `spunta aggiorna riepilogo: "${riep0}" -> "${riep1}"`);
  let s = await stato();
  ok(Object.keys(s.ore).length >= 1, 'spunta salvata in localStorage');
  ok(await page.isChecked('#oggi-contenuto input[data-ore] >> nth=0'), 'checkbox resta spuntata');

  // ricarica: persistenza
  await vai('2026-12-03');
  ok(await page.isChecked('#oggi-contenuto input[data-ore] >> nth=0'), 'spunta persiste dopo ricarica');

  // settimana: dettaglio venerdì
  await page.click('#settimana [data-giorno="2026-12-04"]');
  ok(await page.isVisible('#sett-dettaglio .dettaglio'), 'dettaglio giorno visibile');
  const sessVen = await page.$$eval('#sett-dettaglio .vista__riga', (l) => l.length);
  await page.click('#sett-dettaglio [data-azione="salta"]');
  s = await stato();
  ok(s.saltati.includes('2026-12-04'), 'giorno saltato salvato');
  ok(await page.isVisible('#toast.toast--visibile'), 'toast visibile');
  const dopoSalto = await page.$$eval('#settimana [data-giorno="2026-12-04"]', (l) => l[0].className);
  ok(dopoSalto.includes('g--saltato'), 'cella venerdì segnata come saltata');
  await page.screenshot({ path: `${OUT}/i-salto.png`, fullPage: false });
  await page.click('#toast .toast__azione');
  s = await stato();
  ok(!s.saltati.includes('2026-12-04'), 'annulla salto funziona');
  const sessVen2 = await page.$$eval('#sett-dettaglio .vista__riga', (l) => l.length);
  ok(sessVen === sessVen2, `sessioni venerdì ripristinate (${sessVen} = ${sessVen2})`);

  // settimana successiva
  await page.click('#sett-succ');
  ok((await page.textContent('#h-settimana')) === 'Prossima settimana', 'navigazione settimana');
  await page.click('#sett-oggi');

  // avanzamento: argomento
  await page.click('details.mat[data-materia="an2"] > summary');
  const perc0 = await page.getAttribute('details.mat[data-materia="an2"] .barra', 'aria-valuenow');
  await page.click('details.mat[data-materia="an2"] [data-argomento="lim"]');
  const perc1 = await page.getAttribute('details.mat[data-materia="an2"] .barra', 'aria-valuenow');
  ok(Number(perc1) > Number(perc0), `argomento segnato fatto: ${perc0}% -> ${perc1}%`);
  ok(await page.$eval('details.mat[data-materia="an2"]', (d) => d.open), 'materia resta aperta dopo ridisegno');
  await page.screenshot({ path: `${OUT}/i-avanzamento.png`, fullPage: false });

  // calendario: dialogo
  await page.click('#calendario [data-giorno="2026-12-20"]');
  ok(await page.isVisible('#dialogo-giorno[open]'), 'dialogo giorno aperto');
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${OUT}/i-dialogo.png` });
  await page.click('#dialogo-giorno [data-chiudi]');
  await page.waitForTimeout(300);
  ok(!(await page.isVisible('#dialogo-giorno[open]')), 'dialogo chiuso');

  // esporta / importa
  await page.click('#btn-impostazioni');
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${OUT}/i-impostazioni.png` });
  await page.click('[data-azione="copia-codice"]');
  await page.waitForTimeout(200);
  const codice = await page.evaluate(() => navigator.clipboard.readText());
  ok(/^PS1[zj]\./.test(codice), `codice generato (${codice.length} caratteri)`);
  const fattiPrima = Object.keys((await stato()).ore).length;
  page.once('dialog', (d) => d.accept());
  await page.click('[data-azione="azzera"]');
  ok(Object.keys((await stato()).ore).length === 0, 'azzera progressi');
  await page.fill('#codice-import', codice);
  await page.click('[data-azione="importa-codice"]');
  await page.waitForTimeout(300);
  ok(Object.keys((await stato()).ore).length === fattiPrima, `importazione codice (${fattiPrima} spunte)`);
  await page.click('#dialogo-impostazioni [data-chiudi]');
  await page.waitForTimeout(300);

  // tema
  await page.click('#btn-tema');
  ok((await page.getAttribute('html', 'data-theme')) === 'light', 'tema -> chiaro');
  await page.click('#btn-tema');
  ok((await page.getAttribute('html', 'data-theme')) === 'dark', 'tema -> scuro');
  await vai('2026-12-03');
  ok((await page.getAttribute('html', 'data-theme')) === 'dark', 'tema persiste');
  await page.click('#btn-tema');

  // giorno dopo: il lavoro si ridistribuisce da solo, il giorno prima mostra le ore fatte
  await vai('2026-12-04');
  const sNuovo = await stato();
  ok(sNuovo.snapshot.da === '2026-12-04', 'nuovo giorno: piano ricalcolato da oggi');
  ok(!(await page.isVisible('#oggi-contenuto .indietro')), 'nessun blocco "rimaste indietro"');
  await page.click('#settimana [data-giorno="2026-12-03"]');
  const passato = await page.textContent('#sett-dettaglio');
  ok(/studiate|Nessuna ora registrata/.test(passato), 'giorno passato: mostra le ore registrate');

  // giorno d'esame
  await vai("2027-01-07");
  ok(await page.isVisible('.giorno-esame'), 'banner giorno d\'esame');
  await page.screenshot({ path: `${OUT}/i-esame.png`, fullPage: false });

  // modifica di piano.json simulata: hash diverso -> ricalcolo
  await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('piano-studi:s:2026-inverno:prova')); s.snapshot.hash = 'vecchio'; localStorage.setItem('piano-studi:s:2026-inverno:prova', JSON.stringify(s)); });
  await vai('2026-12-12');
  ok((await page.textContent('#toast')).includes('aggiornato'), 'piano.json cambiato -> ricalcolo con avviso');

  // fine sessione
  await vai('2027-03-01');
  ok((await page.textContent('#oggi-contenuto')).includes('conclusa'), 'sessione conclusa');

  console.log(errs.length ? errs : 'nessun errore in console');
  await browser.close();
})();
