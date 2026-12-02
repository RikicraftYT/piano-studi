const { chromium } = require('playwright');
const RADICE = require('path').resolve(__dirname, '..') + '/';
const fs = require('fs');
const ok = (c, m) => { console.log(c ? 'PASS' : 'FAIL', m); if (!c) process.exitCode = 1; };
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext(); const p = await ctx.newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  const st = () => p.evaluate(() => JSON.parse(localStorage.getItem('piano-studi:s:2026-inverno:prova')));
  await p.goto((process.env.BASE || 'http://localhost:8765/') + '?oggi=2026-12-02'); await p.waitForSelector('html.pronto');

  // 1 dettaglio settimana: solo da guardare, si aggiorna quando spunti in Oggi
  await p.click('#settimana [data-giorno="2026-12-02"]');
  ok((await p.$$('#sett-dettaglio input[data-ore]')).length === 0 && (await p.$$('#sett-dettaglio .vista__riga')).length > 0, 'dettaglio: vista senza caselle');
  ok((await p.$$('#sett-dettaglio .vista__pezzo')).length === (await p.$$('#sett-dettaglio .vista__riga')).length, 'dettaglio: barra con un pezzo per materia');
  await p.click('#oggi-contenuto .sessione__etichetta >> nth=0');
  ok((await p.$$('#sett-dettaglio .vista__riga--fatta')).length === 1, 'dettaglio: segue la spunta fatta in Oggi');
  await p.click('#oggi-contenuto .sessione__etichetta >> nth=0');
  ok((await p.$$('#sett-dettaglio .vista__riga--fatta')).length === 0, 'dettaglio: e quando la togli');
  ok(Object.keys((await st()).ore).length === 0, 'dettaglio: stato coerente');

  // 3 togli cap1 (fatto in piano.json) -> ripianificato
  await p.click('details.mat[data-materia="fis2"] > summary');
  const ass0 = JSON.stringify((await st()).snapshot.assegnazioni);
  await p.click('[data-argomento="coul"]');
  await p.click('[data-argomento="coul"]');
  ok(JSON.stringify((await st()).snapshot.assegnazioni) === ass0, 'avanzamento: segnare e togliere un argomento non cambia il piano');

  // ?oggi non valida
  await p.goto((process.env.BASE || 'http://localhost:8765/') + '?oggi=2026-02-31'); await p.waitForSelector('html.pronto');
  ok(!(await p.textContent('#avvisi')).includes('come se oggi'), 'data ?oggi non valida ignorata');

  // 2 + 6: materia senza esame e materia senza argomenti
  await p.route('**/sessioni/2026-inverno/piano.json', async (r) => {
    const j = JSON.parse(fs.readFileSync(RADICE + 'sessioni/2026-inverno/piano.json', 'utf8'));
    j.materie[3].esame = undefined;
    j.materie[4].argomenti = undefined;
    await r.fulfill({ contentType: 'application/json', body: JSON.stringify(j) });
  });
  await p.goto((process.env.BASE || 'http://localhost:8765/') + '?oggi=2026-12-02'); await p.waitForSelector('html.pronto');
  // (avviso "manca la data" tolto su richiesta dell'utente)
  ok((await p.$$('#calendario button.c')).length > 30, 'materia senza esame: calendario disegnato');
  ok(errs.length === 0, 'nessun errore: ' + errs.join(' | '));
  await b.close();
})();
