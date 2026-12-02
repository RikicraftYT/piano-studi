// Quiz: caricamento leggero, risultati per argomento, "Ripassa gli errori",
// argomenti deboli e collegamento dai giorni di ripasso del piano.
const { chromium, devices } = require('playwright');
const fs = require('fs');
const RADICE = require('path').resolve(__dirname, '..') + '/';
const BASE = process.env.BASE || 'http://localhost:8765/';
let ko = 0;
const ok = (c, m) => { console.log(c ? 'PASS' : 'FAIL', m); if (!c) { ko++; process.exitCode = 1; } };

(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ ...devices['Pixel 7'] })).newPage();
  const errori = [];
  p.on('pageerror', (e) => errori.push(e.message));
  const conteggi = JSON.parse(fs.readFileSync(RADICE + 'quiz/conteggi.json', 'utf8'));

  // 1. Pagina iniziale: solo le schede delle materie, non le domande
  await p.goto(BASE + 'quiz.html'); await p.waitForSelector('html.pronto');
  const script = await p.$$eval('script[src*="quiz/materie/"]', (l) => l.map((x) => x.getAttribute('src')));
  ok(script.length > 0 && script.every((s) => s.endsWith('/_materia.js')), `iniziale: caricate solo le schede (${script.length} file)`);
  const eco = await p.$eval('.q-subj[data-subject="economia"]', (x) => x.textContent);
  ok(eco.includes(String(conteggi.economia.domande)) && eco.includes(String(conteggi.economia.argomenti)), 'iniziale: argomenti e domande dai conteggi');

  // 2. Aprendo una materia si caricano le sue domande
  await p.click('.q-subj[data-subject="economia"]');
  await p.waitForSelector('#startBtn');
  const dopo = await p.$$eval('script[src*="quiz/materie/economia/"]', (l) => l.length);
  ok(dopo === conteggi.economia.argomenti + 1, 'materia aperta: caricate le sue domande');
  await p.goto('about:blank');

  // 2b. Aprendo un'altra materia, i suoi argomenti sono suoi (non finiscono nell'ultima caricata)
  await p.goto(BASE + 'quiz.html#elettronica'); await p.waitForSelector('#startBtn');
  const tElt = await p.$$eval('.q-topic', (l) => l.map((x) => x.dataset.topic));
  ok(tElt.length === conteggi.elettronica.argomenti && tElt.every((t) => t.startsWith('elettronica/')), 'altra materia aperta direttamente: argomenti suoi');
  await p.click('#back');
  await p.click('.q-subj[data-subject="economia"]');
  await p.waitForSelector('#startBtn');
  const tEco = await p.$$eval('.q-topic', (l) => l.map((x) => x.dataset.topic));
  ok(tEco.length === conteggi.economia.argomenti && tEco.every((t) => t.startsWith('economia/')), 'poi Economia: argomenti suoi');

  // 3. Quiz sbagliando apposta (sempre la prima risposta): errori da ripassare e risultati per argomento
  await p.click('#startBtn');
  for (let i = 0; i < 10; i++) {
    await p.click('.q-opt >> nth=0');
    if (await p.$('#submit')) { await p.click('#submit'); await p.click('#confirmYes'); break; }
    await p.click('#next');
  }
  await p.waitForSelector('.q-result');
  const st = await p.evaluate(() => ({ h: JSON.parse(localStorage.getItem('quiz-history')), e: JSON.parse(localStorage.getItem('quiz-errori')) }));
  const ultimo = st.h[0];
  const nErr = Object.values(st.e).filter((t) => t > 0).length;
  ok(ultimo.pt && Object.values(ultimo.pt).reduce((s, [, n]) => s + n, 0) === 10, 'tentativo: risultati per argomento salvati');
  ok(nErr === 10 - ultimo.correct, `errori da ripassare: ${nErr} (= sbagliate)`);
  await p.click('#again');
  await p.waitForSelector('#startBtn');
  if (nErr) {
    ok((await p.textContent('.q-errori')).includes(String(nErr)), 'pagina materia: "Ripassa gli errori" con il numero giusto');
    ok((await p.$$('.q-acc')).length > 0, 'pagina materia: percentuale di risposte giuste sugli argomenti provati');
    await p.click('#erroriBtn');
    await p.waitForSelector('.q-opt');
    const tot = await p.$$eval('.q-nav button, .q-grid button', (l) => l.length).catch(() => 0);
    ok(tot === 0 || tot === nErr, `ripasso errori: ${nErr} domande`);
  }

  // 4. Argomenti deboli: kpi molto sbagliato, gli altri bene
  await p.evaluate(() => {
    const h = JSON.parse(localStorage.getItem('quiz-history')) || [];
    h.unshift({ date: Date.now(), subject: 'economia', correct: 12, total: 20, secs: 300, tids: ['economia/kpi', 'economia/corso'], topics: '', pt: { 'economia/kpi': [2, 10], 'economia/corso': [10, 10] } });
    localStorage.setItem('quiz-history', JSON.stringify(h));
    localStorage.removeItem('quiz-errori');
  });
  p.on('dialog', (d) => d.accept()); // si esce dal ripasso in corso
  await p.goto('about:blank');
  await p.goto(BASE + 'quiz.html#economia/deboli'); await p.waitForSelector('#startBtn');
  const sel = await p.$$eval('.q-topic[aria-pressed="true"]', (l) => l.map((x) => x.dataset.topic));
  ok(sel.length === 1 && sel[0] === 'economia/kpi', 'punti deboli: selezionato solo l\'argomento in cui sbagli di più ' + sel.join(','));
  ok(!!(await p.$('.q-avviso')), 'punti deboli: spiegato perché');

  // 5. Dal piano: nei giorni di ripasso un collegamento ai punti deboli
  let trovato = '';
  for (const d of ['2027-01-26', '2027-01-20', '2027-01-21', '2027-01-25', '2027-02-14', '2027-02-16', '2027-01-06']) {
    await p.goto(`${BASE}?oggi=${d}`); await p.waitForSelector('html.pronto');
    const a = await p.$('.quota__deboli a');
    if (a) { trovato = await a.getAttribute('href'); break; }
  }
  ok(/#[a-z0-9]+\/deboli$/.test(trovato), 'piano: collegamento ai punti deboli in un giorno di ripasso ' + trovato);

  ok(errori.length === 0, 'nessun errore ' + errori.join(' | '));
  await b.close();
  console.log(ko ? `${ko} verifiche fallite` : 'tutto ok');
})();
