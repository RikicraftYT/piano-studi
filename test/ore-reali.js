// Ore studiate davvero: si scrive quanto si è studiato (più o meno del previsto,
// o una materia fuori programma) e il resto del piano si adatta.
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
  const vai = async (d) => { await p.goto(`${BASE}?oggi=${d}`); await p.waitForSelector('html.pronto'); };
  const stato = () => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), K);
  // Minuti assegnati a una materia, divisi tra fino a oggi e dopo oggi.
  const minuti = (materia, oggi) => p.evaluate(async ({ k, materia, oggi }) => {
    const S = await import('/scheduler.js');
    const piano = await (await fetch('/sessioni/2026-inverno/piano.json')).json();
    const dur = new Map(S.costruisciBlocchi(piano).map((x) => [x.id, x.durata]));
    const ass = JSON.parse(localStorage.getItem(k)).snapshot.assegnazioni;
    let prima = 0, dopo = 0, oggiMin = 0;
    for (const [id, d] of Object.entries(ass)) {
      if (!id.startsWith(materia + '.')) continue;
      if (d > oggi) dopo += dur.get(id); else prima += dur.get(id);
      if (d === oggi) oggiMin += dur.get(id);
    }
    return { prima, dopo, oggi: oggiMin };
  }, { k: K, materia, oggi });

  await vai('2026-12-02');
  const righe = await p.$$eval('#oggi-contenuto .quota__modifica', (l) => l.map((x) => ({ chiave: x.dataset.chiave, previsti: Number(x.dataset.previsti) })));
  ok(righe.length >= 2, 'oggi: durate modificabili per ogni materia ' + JSON.stringify(righe));
  const [r1, r2] = righe;
  const m1 = r1.chiave.split('|')[1];
  const m2 = r2.chiave.split('|')[1];
  const prima1 = await minuti(m1, '2026-12-02');

  // 1. Più ore del previsto sulla prima materia
  await p.click(`#oggi-contenuto .quota__modifica[data-chiave="${r1.chiave}"]`);
  await p.waitForSelector('#dialogo-ore[open]');
  ok((await p.textContent('#do-valore')).trim() !== '', 'finestra: mostra la durata');
  for (let i = 0; i < 6; i++) await p.click('#dialogo-ore [data-passo="15"]');
  await p.click('#dialogo-ore [data-azione="ore-salva"]');
  await p.waitForTimeout(300);
  let st = await stato();
  ok(st.ore[r1.chiave] === r1.previsti + 90, `registro: ${r1.previsti + 90} minuti di ${m1}`);
  const dopo1 = await minuti(m1, '2026-12-02');
  ok(prima1.dopo - dopo1.dopo >= 60 && prima1.dopo - dopo1.dopo <= 90, `ore in più: lavoro futuro di ${m1} sceso di ${prima1.dopo - dopo1.dopo} min (≈90)`);
  ok(prima1.prima + prima1.dopo === dopo1.prima + dopo1.dopo, 'nessun blocco perso');
  const riga1 = await p.$eval(`#oggi-contenuto .quota__modifica[data-chiave="${r1.chiave}"]`, (x) => ({ testo: x.textContent, fatta: x.closest('.sessione').classList.contains('sessione--fatta') }));
  ok(riga1.fatta && riga1.testo.includes(`${Math.floor((r1.previsti + 90) / 60)}h`), 'la riga risulta fatta con le ore vere ' + riga1.testo);
  ok((await p.textContent('#toast')).includes('Il piano si è adattato'), 'avviso con possibilità di annullare');

  // 2. Annulla
  await p.click('#toast .toast__azione');
  await p.waitForTimeout(200);
  st = await stato();
  ok(!st.ore[r1.chiave], 'annulla: ore tolte');
  const ann = await minuti(m1, '2026-12-02');
  ok(ann.dopo === prima1.dopo, 'annulla: piano com\'era');

  // 3. Meno ore del previsto sulla seconda materia: il resto va avanti da domani
  const prima2 = await minuti(m2, '2026-12-02');
  await p.click(`#oggi-contenuto .quota__modifica[data-chiave="${r2.chiave}"]`);
  await p.waitForSelector('#dialogo-ore[open]');
  await p.click('#dialogo-ore [data-minuti="60"]');
  await p.click('#dialogo-ore [data-azione="ore-salva"]');
  await p.waitForTimeout(300);
  const dopo2 = await minuti(m2, '2026-12-02');
  ok(dopo2.oggi <= 60 && dopo2.dopo >= prima2.dopo + (prima2.oggi - 60) - 30, `meno ore: oggi ${dopo2.oggi} min, il resto (${prima2.oggi - 60}) spostato avanti`);

  // 4. Materia fuori programma
  const altre = await p.$$eval('#oggi-contenuto [data-ore]', (l) => l.map((x) => x.dataset.ore.split('|')[1]));
  await p.click('#oggi-contenuto [data-azione="aggiungi-ore"]');
  await p.waitForSelector('#dialogo-ore[open] [data-azione="ore-materia"]');
  const proposta = await p.$eval('#dialogo-ore [data-azione="ore-materia"][aria-checked="true"]', (x) => x.dataset.materia);
  ok(!altre.includes(proposta), 'scelta materia: proposta una materia non già in programma oggi');
  const fuori = await p.$$eval('#dialogo-ore [data-azione="ore-materia"]', (l, altre) => l.map((x) => x.dataset.materia).filter((v) => !altre.includes(v)).at(-1), altre);
  const primaF = await minuti(fuori, '2026-12-02');
  await p.click(`#dialogo-ore [data-azione="ore-materia"][data-materia="${fuori}"]`);
  ok(await p.$eval(`#dialogo-ore [data-materia="${fuori}"]`, (x) => x.getAttribute('aria-checked')) === 'true', 'scelta materia: selezionata');
  await p.click('#dialogo-ore [data-minuti="120"]');
  await p.click('#dialogo-ore [data-azione="ore-salva"]');
  await p.waitForTimeout(300);
  ok(await p.$eval(`#oggi-contenuto [data-ore="2026-12-02|${fuori}"]`, (x) => x.checked).catch(() => false), 'fuori programma: compare tra le materie di oggi, spuntata');
  const dopoF = await minuti(fuori, '2026-12-02');
  // I blocchi durano fino a 90 minuti: le 2h coprono i blocchi interi che ci stanno, il resto si somma alle ore successive.
  const coperti = dopoF.prima - primaF.prima;
  ok(coperti > 30 && coperti <= 120, `fuori programma: ${coperti} minuti di ${fuori} contati come fatti (su 120)`);

  // 5. Il giorno dopo: i giorni passati mostrano le ore vere e nulla si perde
  await vai('2026-12-03');
  st = await stato();
  ok(st.ore[r2.chiave] === 60 && st.ore[`2026-12-02|${fuori}`] === 120, 'il giorno dopo: registro conservato');
  await p.click('#settimana [data-giorno="2026-12-02"]');
  const dettaglio = await p.textContent('#sett-dettaglio');
  ok(dettaglio.includes('1h') && dettaglio.includes('2h'), 'giorno passato: mostra le ore vere');
  const dopoM2 = await minuti(m2, '2026-12-02');
  ok(dopoM2.prima <= 60, 'il giorno dopo: della seconda materia resta fatto solo ciò che hai registrato');

  ok(errori.length === 0, 'nessun errore ' + errori.join(' | '));
  await b.close();
  console.log(ko ? `${ko} verifiche fallite` : 'tutto ok');
})();
