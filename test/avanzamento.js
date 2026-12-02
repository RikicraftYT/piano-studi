// Avanzamento per argomento: migrazione dai vecchi segni sui pezzi da 90 minuti,
// "Lo so già" (fuori dal piano) e barra delle ore studiate.
const { chromium, devices } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8765/';
const K = 'piano-studi:s:2026-inverno:prova';
let ko = 0;
const ok = (c, m) => { console.log(c ? 'PASS' : 'FAIL', m); if (!c) { ko++; process.exitCode = 1; } };

(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ ...devices['Pixel 7'] })).newPage();
  const errori = [];
  p.on('pageerror', (e) => errori.push(e.message));
  const vai = async () => { await p.goto(`${BASE}?oggi=2026-12-02`); await p.waitForSelector('html.pronto'); };
  const stato = () => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), K);

  // 1. Segni vecchi (pezzi da 90 minuti) → argomento
  await p.goto(BASE + 'icons/icon.svg');
  const vecchi = await p.evaluate(async (k) => {
    const S = await import('/scheduler.js');
    const piano = await (await fetch('/sessioni/2026-inverno/piano.json')).json();
    piano.impostazioni.durataBlocco = 90;
    const pezzi = S.costruisciBlocchi(piano).filter((x) => x.materia === 'eln');
    const arg1 = pezzi.filter((x) => x.argomento === pezzi[0].argomento);
    const arg2 = pezzi.filter((x) => x.argomento && x.argomento !== arg1[0].argomento && x.argomento === pezzi.find((y) => y.argomento !== arg1[0].argomento).argomento);
    const fatti = {};
    for (const x of arg1) fatti[x.id] = '2026-12-01';
    fatti[arg2[0].id] = '2026-12-01'; // solo una parte del secondo argomento
    localStorage.setItem(k, JSON.stringify({ fatti, ore: {}, saltati: [], modifiche: {} }));
    return { a1: `eln.${arg1[0].argomento}`, a2: `eln.${arg2[0].argomento}`, n: Object.keys(fatti).length };
  }, K);
  await vai();
  let st = await stato();
  ok(st.fatti[vecchi.a1] === '2026-12-01', 'migrazione: argomento con tutti i pezzi segnati → fatto');
  ok(!(vecchi.a2 in st.fatti), 'migrazione: argomento segnato solo in parte → da fare');
  ok(!Object.keys(st.fatti).some((x) => x.split('.').length === 3 && !x.includes('ripasso')), 'migrazione: chiavi vecchie tolte');
  ok(Object.keys(st.modifiche).some((x) => x.startsWith('f:eln.') && x.split('.').length === 3), 'migrazione: chiavi vecchie tolte con un orario (per la sincronizzazione)');
  await p.click('#avanzamento details[data-materia="eln"] summary');
  ok(await p.$eval(`#avanzamento [data-azione="argomento"][data-argomento="${vecchi.a1.split('.')[1]}"]`, (x) => x.getAttribute('aria-pressed')) === 'true', 'Avanzamento: argomento migrato mostrato come fatto');

  // 2. Un tocco segna l'argomento, senza cambiare il piano
  const primaSnap = JSON.stringify(st.snapshot.assegnazioni);
  const id2 = vecchi.a2.split('.')[1];
  await p.click(`#avanzamento [data-azione="argomento"][data-argomento="${id2}"]`);
  st = await stato();
  ok(st.fatti[vecchi.a2] === '2026-12-02' && JSON.stringify(st.snapshot.assegnazioni) === primaSnap, 'fatto: segnato sull\'argomento, piano invariato');
  await p.click(`#avanzamento [data-azione="argomento"][data-argomento="${id2}"]`);

  // 3. "Lo so già": esce dal piano, le ore vanno ad altro; "Rimetti nel piano" lo riporta
  const pezziArg = async (arg) => Object.keys((await stato()).snapshot.assegnazioni).filter((x) => x.startsWith(arg + '.')).length;
  const prima = await pezziArg(vecchi.a2);
  ok(prima > 0, 'prima: l\'argomento è nel piano');
  await p.click(`#avanzamento [data-azione="noto"][data-argomento="${id2}"]`);
  await p.waitForTimeout(200);
  st = await stato();
  ok(st.fatti[vecchi.a2] === 'noto' && await pezziArg(vecchi.a2) === 0, '"Lo so già": fuori dal piano');
  ok((await p.textContent('#avanzamento')).includes('fuori dal piano'), '"Lo so già": indicato nella riga');
  await p.click(`#avanzamento [data-azione="noto"][data-argomento="${id2}"]`);
  await p.waitForTimeout(200);
  ok(await pezziArg(vecchi.a2) === prima, '"Rimetti nel piano": di nuovo pianificato');

  // 4. Barra delle ore studiate
  ok((await p.textContent('#avanzamento details[data-materia="eln"]')).includes('studiate su circa'), 'ore studiate rispetto alle stimate');
  ok(errori.length === 0, 'nessun errore ' + errori.join(' | '));
  await b.close();
  console.log(ko ? `${ko} verifiche fallite` : 'tutto ok');
})();
