const { chromium, devices } = require('playwright');
const RADICE = require('path').resolve(__dirname, '..') + '/';
const fs = require('fs');
const ok = (c, m) => { console.log(c ? 'PASS' : 'FAIL', m); if (!c) process.exitCode = 1; };
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ ...devices['Pixel 7'] });
  await ctx.route('**/vendor/neon.js', (r) => r.abort());
  let piano = fs.readFileSync(RADICE + 'sessioni/2026-inverno/piano.json', 'utf8');
  await ctx.route('**/sessioni/2026-inverno/piano.json', (r) => r.fulfill({ contentType: 'application/json', body: piano }));
  const p = await ctx.newPage(); const err = []; p.on('pageerror', (e) => err.push(e.message));
  const st = () => p.evaluate(() => JSON.parse(localStorage.getItem('piano-studi:s:2026-inverno:prova')));
  await p.goto((process.env.BASE || 'http://localhost:8765/') + '?oggi=2026-12-02'); await p.waitForSelector('html.pronto');
  const righe = await p.$$eval('#oggi-contenuto > .sessioni .sessione__titolo', (l) => l.map((x) => x.textContent.trim()));
  ok(righe.length >= 1 && righe.every((t) => !/Cap\.|Lezione|pp\./.test(t)), 'oggi: una riga per materia, senza argomenti ' + JSON.stringify(righe));
  const calc0 = (await st()).snapshot.calcolatoIl;
  await p.click('#oggi-contenuto .sessione__etichetta >> nth=0');
  const s1 = await st();
  ok(Object.values(s1.ore).length === 1 && Object.values(s1.fatti).filter(Boolean).length === 0, 'spunta: registra le ore e non segna argomenti');
  ok(s1.snapshot.calcolatoIl === calc0, 'spunta: il piano non viene ricalcolato');
  // piano.json cambia a metà giornata: la riga spuntata resta su oggi
  piano = piano.replace('"durataBlocco": 90', '"durataBlocco": 75');
  await p.reload(); await p.waitForSelector('html.pronto');
  ok(await p.isChecked('#oggi-contenuto input[data-ore] >> nth=0'), 'ricalcolo da oggi: la materia spuntata resta su oggi');
  // l'Avanzamento non tocca il piano (il caso segnalato: segna e togli "Il diodo")
  const righeOggi = () => p.$$eval('#oggi-contenuto > .sessioni .sessione__titolo', (l) => l.map((x) => x.textContent.trim()).join(','));
  const oggi0 = await righeOggi();
  const prima = JSON.stringify((await st()).snapshot.assegnazioni);
  await p.click('details.mat[data-materia="eln"] > summary');
  await p.click('[data-materia="eln"][data-argomento="c03"]');
  ok(await righeOggi() === oggi0 && JSON.stringify((await st()).snapshot.assegnazioni) === prima, 'segnare un argomento non cambia il piano');
  await p.click('[data-materia="eln"][data-argomento="c03"]');
  ok(await righeOggi() === oggi0 && JSON.stringify((await st()).snapshot.assegnazioni) === prima, 'togliere il segno non cambia il piano');
  await p.reload(); await p.waitForSelector('html.pronto');
  ok(await righeOggi() === oggi0, 'dopo il ricaricamento oggi è uguale: ' + oggi0);
  // il giorno dopo: le ore spuntate contano come fatte, le altre si ridistribuiscono
  const lavoro = async () => (await st()).snapshot;
  await p.goto((process.env.BASE || 'http://localhost:8765/') + '?oggi=2026-12-03'); await p.waitForSelector('html.pronto');
  const sNuovo = await lavoro();
  const tenutiIeri = Object.entries(sNuovo.assegnazioni).filter(([, d]) => d === '2026-12-02').map(([k]) => k.split('.')[0]);
  ok(tenutiIeri.length > 0 && tenutiIeri.every((m) => m === tenutiIeri[0]), `giorno dopo: restano su ieri solo le ore spuntate (${[...new Set(tenutiIeri)]})`);
  await p.goto((process.env.BASE || 'http://localhost:8765/') + '?oggi=2026-12-02'); await p.waitForSelector('html.pronto');
  ok((await p.textContent('details.mat[data-materia="eln"]')).includes('studiate') || (await p.textContent('details.mat[data-materia="elt"]')).includes('studiate'), 'avanzamento: mostra le ore studiate');
  // calendario: punti per materia, non per sessione
  const punti = await p.$$eval('#calendario [data-giorno="2026-12-04"] .c__punti i', (l) => l.length);
  ok(punti >= 1 && punti <= 2, `calendario: un punto per materia (${punti})`);
  ok(err.length === 0, 'nessun errore ' + err.join(' | '));
  await b.close();
})();
