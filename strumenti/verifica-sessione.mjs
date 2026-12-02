// Controllo di un file sessione prima di pubblicarlo.
//
//   node strumenti/verifica-sessione.mjs                       → tutte le sessioni dell'indice
//   node strumenti/verifica-sessione.mjs sessioni/<id>/piano.json
//
// Controlla forma, id, date, colori e banche di quiz, poi calcola il piano dal
// primo giorno e riporta il carico (ore di lavoro contro ore disponibili).
// Esce con codice 1 se trova errori.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { costruisciBlocchi, pianifica, creaDisponibilita, appelliDi, addDays } from '../scheduler.js';

const RADICE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const RE_DATA = /^\d{4}-\d{2}-\d{2}$/;
const RE_ID = /^[a-z0-9][a-z0-9-]{0,19}$/;
const RE_ID_ARG = /^[a-z0-9][a-z0-9.-]{0,39}$/i;
const RE_COLORE = /^#[0-9a-f]{6}$/i;
const PRIORITA = ['massima', 'alta', 'normale', 'bassa'];

const dataValida = (d) => typeof d === 'string' && RE_DATA.test(d) && new Date(`${d}T00:00:00Z`).toISOString().slice(0, 10) === d;
const ore = (min) => `${Math.floor(min / 60)}h${String(min % 60).padStart(2, '0')}`;
const leggiJSON = (f) => JSON.parse(fs.readFileSync(path.resolve(RADICE, f), 'utf8'));

function verifica(file, banche) {
  const errori = [];
  const avvisi = [];
  const E = (m) => errori.push(m);
  const A = (m) => avvisi.push(m);
  let p;
  try { p = leggiJSON(file); } catch (e) { return { errori: [`non leggibile: ${e.message}`], avvisi }; }

  if (!p.meta?.titolo) A('meta.titolo mancante: in testata comparirà il titolo dell\'indice');
  const imp = p.impostazioni ?? {};
  if (!dataValida(imp.inizio)) E('impostazioni.inizio: data mancante o non valida');
  const settimana = (o, dove) => {
    if (!Array.isArray(o) || o.length !== 7 || o.some((x) => typeof x !== 'number' || x < 0 || x > 16)) E(`${dove}: servono 7 numeri di ore (lun…dom) tra 0 e 16`);
  };
  settimana(imp.oreSettimanali, 'impostazioni.oreSettimanali');
  for (const [i, per] of (imp.periodi ?? []).entries()) {
    if (!dataValida(per.dal) || !dataValida(per.al) || per.dal > per.al) E(`periodi[${i}]: dal/al non validi`);
    settimana(per.oreSettimanali, `periodi[${i}].oreSettimanali`);
  }
  for (const [i, g] of (imp.giorniNonDisponibili ?? []).entries()) {
    const dal = g.data ?? g.dal; const al = g.al ?? dal;
    if (!dataValida(dal) || !dataValida(al) || dal > al) E(`giorniNonDisponibili[${i}]: date non valide`);
  }
  for (const [i, x] of (imp.eccezioni ?? []).entries()) {
    const dal = x.data ?? x.dal; const al = x.al ?? dal;
    if (!dataValida(dal) || !dataValida(al) || dal > al) E(`eccezioni[${i}]: date non valide`);
    if (typeof x.ore !== 'number' || x.ore < 0) E(`eccezioni[${i}]: ore non valide`);
  }
  if (imp.durataBlocco !== undefined && (imp.durataBlocco < 15 || imp.durataBlocco % 15)) E('durataBlocco: multiplo di 15, almeno 15');

  const materie = Array.isArray(p.materie) ? p.materie : [];
  if (!materie.length) E('nessuna materia');
  const idMaterie = new Set();
  for (const m of materie) {
    const dove = `materia ${m.id ?? '?'}`;
    if (!RE_ID.test(m.id ?? '')) E(`${dove}: id non valido (minuscole, cifre, trattini; max 20)`);
    if (idMaterie.has(m.id)) E(`${dove}: id ripetuto`);
    idMaterie.add(m.id);
    if (!m.nome) E(`${dove}: nome mancante`);
    if (!RE_COLORE.test(m.colore ?? '')) E(`${dove}: colore non valido (es. #BA7517)`);
    if (m.priorita && !PRIORITA.includes(m.priorita)) E(`${dove}: priorità "${m.priorita}" non valida`);
    const appelli = appelliDi(m);
    if (!appelli.length) A(`${dove}: nessuna data d'esame (resta senza scadenza)`);
    for (const d of appelli) {
      if (!dataValida(d)) E(`${dove}: data d'esame non valida "${d}"`);
      else if (imp.inizio && d <= imp.inizio) E(`${dove}: esame ${d} non dopo l'inizio del piano`);
    }
    if (m.esame?.data && appelli.at(-1) !== m.esame.data) E(`${dove}: esame.data deve essere l'ultimo appello`);
    if (m.esame?.orale?.data && !dataValida(m.esame.orale.data)) E(`${dove}: data dell'orale non valida`);
    const idArg = new Set();
    for (const a of m.argomenti ?? []) {
      if (!RE_ID_ARG.test(a.id ?? '')) E(`${dove}: argomento con id non valido "${a.id}"`);
      if (idArg.has(a.id)) E(`${dove}: argomento ripetuto "${a.id}"`);
      idArg.add(a.id);
      if (!a.titolo) E(`${dove}/${a.id}: titolo mancante`);
      if (a.disponibileDal && !dataValida(a.disponibileDal)) E(`${dove}/${a.id}: disponibileDal non valida`);
      if (a.ore !== undefined && !(a.ore > 0)) E(`${dove}/${a.id}: ore non valide`);
    }
    if (!(m.argomenti ?? []).length) A(`${dove}: nessun argomento`);
    if (m.esame?.prove !== undefined) {
      if (!Array.isArray(m.esame.prove)) E(`${dove}: esame.prove deve essere un elenco`);
      const parti = new Set((m.argomenti ?? []).map((a) => a.parte ?? ''));
      const idProve = new Set();
      for (const p of m.esame.prove ?? []) {
        if (!RE_ID.test(p.id ?? '') || idProve.has(p.id)) E(`${dove}: prova con id non valido o ripetuto "${p.id}"`);
        idProve.add(p.id);
        for (const x of p.parti ?? []) if (!parti.has(x)) E(`${dove}: la prova "${p.id}" cita la parte "${x}", che nessun argomento ha`);
      }
    }
    if (!Array.isArray(m.metodo) || !m.metodo.length) A(`${dove}: nessun consiglio di metodo ("Come studiare")`);
  }

  for (const [i, q] of (Array.isArray(p.quiz) ? p.quiz : []).entries()) {
    if (!banche[q.banca]) E(`quiz[${i}]: la banca "${q.banca}" non esiste in quiz/banche.json`);
    if (!idMaterie.has(q.materia)) E(`quiz[${i}]: la materia "${q.materia}" non è nella sessione`);
  }
  if (p.quiz !== undefined && !Array.isArray(p.quiz)) E('quiz: deve essere un elenco');
  if (!p.strategia?.fasi?.length) A('strategia.fasi vuota: la sezione "Come studiare" non avrà le fasi');

  if (errori.length) return { errori, avvisi, p };

  // Carico: il piano calcolato dal primo giorno, con tutto "da fare" tranne gli argomenti segnati fatto.
  const blocchi = costruisciBlocchi(p);
  const daFare = blocchi.filter((b) => !b.fattoIniziale);
  const { assegnazioni, nonPianificati } = pianifica(p, daFare, { da: imp.inizio });
  const disp = creaDisponibilita(p);
  const fine = materie.flatMap((m) => [...appelliDi(m), m.esame?.orale?.data]).filter(Boolean).sort().at(-1);
  let disponibili = 0;
  for (let d = imp.inizio; d < fine; d = addDays(d, 1)) disponibili += disp(d).minuti;
  const lavoro = daFare.filter((b) => b.fase !== 'preappello').reduce((s, b) => s + b.durata, 0);
  const fuori = {};
  for (const id of nonPianificati) {
    const b = blocchi.find((x) => x.id === id);
    if (b && b.fase !== 'preappello') fuori[b.materia] = (fuori[b.materia] ?? 0) + b.durata;
  }
  return { errori, avvisi, p, carico: { lavoro, disponibili, pianificati: Object.keys(assegnazioni).length, fuori, fine } };
}

const banche = (() => { try { return leggiJSON('quiz/banche.json'); } catch { return {}; } })();
let file = process.argv.slice(2);
if (!file.length) {
  const indice = leggiJSON('sessioni/indice.json');
  if (!indice.sessioni?.some((s) => s.id === indice.attiva)) { console.log('✗ indice: "attiva" non corrisponde a nessuna sessione'); process.exitCode = 1; }
  const ids = new Set();
  for (const s of indice.sessioni ?? []) {
    if (ids.has(s.id)) { console.log(`✗ indice: sessione ripetuta ${s.id}`); process.exitCode = 1; }
    ids.add(s.id);
  }
  file = (indice.sessioni ?? []).map((s) => s.file);
}

for (const f of file) {
  const { errori, avvisi, p, carico } = verifica(f, banche);
  console.log(`\n${f}${p?.meta?.titolo ? ` — ${p.meta.titolo}` : ''}`);
  for (const e of errori) console.log(`  ✗ ${e}`);
  for (const a of avvisi) console.log(`  ⚠ ${a}`);
  if (carico) {
    const perc = Math.round((carico.lavoro / Math.max(1, carico.disponibili)) * 100);
    console.log(`  Carico: ${ore(carico.lavoro)} di lavoro su ${ore(carico.disponibili)} disponibili fino al ${carico.fine} (${perc}%)`);
    if (perc > 100) console.log('  ⚠ Le ore non bastano: aggiungere ore, togliere argomenti già noti ("fatto": true) o ridurre le stime.');
    else if (perc > 90) console.log('  ⚠ Carico sopra il 90%: poco margine per imprevisti.');
    const fuori = Object.entries(carico.fuori);
    if (fuori.length) console.log(`  Non entra prima dell'esame: ${fuori.map(([m, min]) => `${m} ${ore(min)}`).join(', ')}`);
    else console.log('  Tutto il lavoro trova posto prima degli esami.');
  }
  if (errori.length) process.exitCode = 1;
  else console.log('  OK');
}
