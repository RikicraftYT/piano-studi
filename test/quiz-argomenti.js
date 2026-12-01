// Pagina dei quiz: scelta degli argomenti con "Seleziona tutti" / "Deseleziona tutti".
const { chromium, devices } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8765/';
let ko = 0;
const ok = (c, m) => { console.log(c ? 'PASS' : 'FAIL', m); if (!c) { ko++; process.exitCode = 1; } };

(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ ...devices['Pixel 7'] })).newPage();
  const errori = [];
  p.on('pageerror', (e) => errori.push(e.message));
  await p.goto(BASE + 'quiz.html#economia'); await p.waitForSelector('#startBtn');
  const tot = (await p.$$('.q-topic')).length;
  const selezionati = () => p.$$eval('.q-topic[aria-pressed="true"]', (l) => l.length);
  ok(await selezionati() === tot && !(await p.$('#toggleAll')) && !!(await p.$('#noneAll')), 'all\'inizio: tutti selezionati, c\'è solo "Deseleziona tutti"');

  await p.click('#noneAll');
  ok(await selezionati() === 0, '"Deseleziona tutti": nessun argomento selezionato');
  ok(await p.$eval('#startBtn', (x) => x.disabled), 'senza argomenti il quiz non parte');
  ok((await p.textContent('.q-start')).includes('Scegli almeno un argomento'), 'senza argomenti: indicazione per l\'utente');
  ok(!!(await p.$('#toggleAll')) && !(await p.$('#noneAll')), 'senza argomenti: c\'è solo "Seleziona tutti"');

  await p.click('.q-topic >> nth=1');
  ok(await selezionati() === 1 && !(await p.$eval('#startBtn', (x) => x.disabled)), 'scelto un argomento: il quiz si può avviare');
  ok(!!(await p.$('#toggleAll')) && !!(await p.$('#noneAll')), 'selezione parziale: entrambi i pulsanti');

  await p.click('.q-topic >> nth=1');
  ok(await selezionati() === 0, 'si può togliere anche l\'ultimo argomento');
  await p.click('.q-topic >> nth=2');
  await p.click('#startBtn');
  await p.waitForSelector('.q-opt');
  const argomenti = await p.evaluate(() => [...new Set(JSON.parse(localStorage.getItem('quiz-settings')).economia.topics)]);
  ok(argomenti.length === 1, 'il quiz parte con il solo argomento scelto');

  // Tornando sulla materia con la selezione vuota salvata, si riparte da tutti
  await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('quiz-settings')); s.economia.topics = []; localStorage.setItem('quiz-settings', JSON.stringify(s)); });
  await p.goto(BASE + 'quiz.html?r=1#economia'); await p.waitForSelector('#startBtn');
  ok(await selezionati() === tot, 'selezione vuota salvata: alla riapertura tornano tutti');

  await p.click('#noneAll');
  await p.click('#toggleAll');
  ok(await selezionati() === tot, '"Seleziona tutti" dopo "Deseleziona tutti"');
  ok(errori.length === 0, 'nessun errore ' + errori.join(' | '));
  await b.close();
  console.log(ko ? `${ko} verifiche fallite` : 'tutto ok');
})();
