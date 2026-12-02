// Esiti degli esami: "Passato" / "Da ripetere" nelle schede e piano che si ricalcola.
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
  const scheda = (nome) => p.$$eval('#esami .esame', (l, nome) => l.find((x) => x.querySelector('.esame__nome').textContent.includes(nome))?.innerText ?? '', nome);
  const futuri = async (materia, dopo) => Object.entries((await stato()).snapshot.assegnazioni).filter(([id, d]) => id.startsWith(materia + '.') && d > dopo).length;
  const clic = (nome, valore, prova) => p.click(`#esami .esame:has(.esame__nome:text("${nome}")) [data-azione="esito"][data-valore="${valore}"]${prova ? `[data-prova="${prova}"]` : ''}`);

  // Prima dell'appello: nessuna domanda
  await vai('2027-01-06');
  ok(!(await scheda('Elettronica')).includes('com\'è andato'), 'prima dell\'esame: nessuna domanda');

  // Il giorno dopo l'esame di Elettronica (unico appello)
  await vai('2027-01-08');
  ok((await scheda('Elettronica')).includes('com\'è andato'), 'dopo l\'esame: domanda nella scheda');
  await clic('Elettronica', 'passato');
  await p.waitForTimeout(200);
  ok((await stato()).esiti.eln === 'passato|2027-01-07', 'esito salvato');
  ok((await scheda('Elettronica')).includes('Superato'), 'scheda: superato');
  ok(await futuri('eln', '2027-01-08') === 0, 'Elettronica fuori dal piano');
  ok((await p.textContent('#toast')).includes('superato'), 'avviso con annulla');
  await p.click('#toast .toast__azione');
  await p.waitForTimeout(200);
  ok(!(await stato()).esiti.eln && (await scheda('Elettronica')).includes('com\'è andato'), 'annulla: torna la domanda');

  // Da ripetere con un solo appello: esce dalla sessione
  await clic('Elettronica', 'ripetere');
  await p.waitForTimeout(200);
  ok((await scheda('Elettronica')).includes('Prossima sessione'), 'unico appello da ripetere: prossima sessione');

  // Sicurezza e Legislazione: due prove dello stesso giorno, con due appelli
  await vai('2027-01-22');
  const leg = await scheda('Sicurezza');
  ok((leg.match(/com'è andato/g) ?? []).length === 2, 'due prove: due domande');
  const prima = await futuri('leg', '2027-01-22');
  await clic('Sicurezza', 'passato', 'sicurezza');
  await p.waitForTimeout(200);
  const dopoSic = await futuri('leg', '2027-01-22');
  ok(dopoSic > 0 && dopoSic <= prima, `una prova superata: la materia resta nel piano per l'altra prova (${prima} → ${dopoSic} pezzi)`);
  const piano = await p.evaluate(async () => (await (await fetch('/sessioni/2026-inverno/piano.json')).json()));
  const sic = new Set(piano.materie.find((m) => m.id === 'leg').argomenti.filter((a) => a.parte === 'Sicurezza').map((a) => a.id));
  const ass = (await stato()).snapshot.assegnazioni;
  ok(!Object.entries(ass).some(([id, d]) => d > '2027-01-22' && sic.has(id.split('.')[1])), 'nessun argomento di Sicurezza nei giorni dopo');
  await clic('Sicurezza', 'passato', 'legislazione');
  await p.waitForTimeout(200);
  ok(await futuri('leg', '2027-01-22') === 0, 'tutte e due superate: la materia esce dal piano');
  ok((await scheda('Sicurezza')).includes('Superato'), 'scheda: superato');

  // Fisica da ripetere al 1° appello: si riparte verso il 2°
  const fisPrima = await futuri('fis2', '2027-01-22');
  await clic('Fisica', 'ripetere');
  await p.waitForTimeout(200);
  const fis = await scheda('Fisica');
  ok(fis.includes('1° appello da ripetere') && /\d+\s*giorni/.test(fis), 'da ripetere: conto alla rovescia verso il 2° appello ' + JSON.stringify(fis));
  ok(await futuri('fis2', '2027-01-22') >= fisPrima, 'da ripetere: Fisica resta nel piano');

  // Il giorno del 2° appello di Sicurezza ora è libero per le altre materie
  const giorni17 = Object.values((await stato()).snapshot.assegnazioni).filter((d) => d === '2027-02-17').length;
  ok(giorni17 === 0, '17 febbraio: nessun lavoro dopo la fine della sessione (era il giorno dell\'esame)');

  // Dopo un ricaricamento tutto resta
  await vai('2027-01-23');
  ok((await scheda('Sicurezza')).includes('Superato') && (await scheda('Fisica')).includes('da ripetere'), 'esiti conservati');
  ok(errori.length === 0, 'nessun errore ' + errori.join(' | '));
  await b.close();
  console.log(ko ? `${ko} verifiche fallite` : 'tutto ok');
})();
