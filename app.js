import {
  costruisciBlocchi, pianifica, creaDisponibilita, appelliDi,
  addDays, diffDays, weekday, lunediDi, oggiISO, parseISO, hashStringa,
} from './scheduler.js';
import { creaSync, unisciStati, normalizza, leggiQuiz, scriviQuiz } from './sync.js';
import {
  caricaIndice, sessioneScelta, urlSessione, chiaveSessione, migraChiavi,
  leggiSessioniLocali, scriviSessioneLocale, leggiTema, salvaTema,
} from './sessioni.js';

/* =========================================================================
   Costanti e utilità
   ========================================================================= */

// Con ?oggi= (data simulata) si usa una copia a parte, così il piano vero non viene toccato.
const PROVA = /[?&]oggi=/.test(location.search);
// Chiave del browser con i progressi della sessione aperta (vedi sessioni.js): nota dopo aver letto l'indice.
let CHIAVE = '';
const VERSIONE_EXPORT = 1;
const MAX_IMPORTAZIONE = 2 * 1024 * 1024; // byte
// Si incrementa quando cambia il modo di calcolare il piano: forza un ricalcolo su tutti i dispositivi.
const VERSIONE_MOTORE = 6;

const TIPI = { teoria: 'Teoria', esercizi: 'Esercizi', quiz: 'Quiz', ripasso: 'Ripasso' };
const GIORNI_INIZIALI = ['L', 'M', 'M', 'G', 'V', 'S', 'D'];
const GIORNI_BREVI = ['lun', 'mar', 'mer', 'gio', 'ven', 'sab', 'dom'];
const TEMI = ['auto', 'light', 'dark'];

const NOMI_TEMA = { auto: 'automatico', light: 'chiaro', dark: 'scuro' };

const svg = (corpo) =>
  `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${corpo}</svg>`;

const ICONE = {
  sole: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>'),
  luna: svg('<path d="M20.5 13.4A8.5 8.5 0 1 1 10.6 3.5a6.6 6.6 0 0 0 9.9 9.9z"/>'),
  auto: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" stroke="none"/>'),
  matita: svg('<path d="M4 20h4L19 9a2.1 2.1 0 0 0-3-3L5 17z"/><path d="M14.5 7.5l3 3"/>'),
  piu: svg('<path d="M12 5v14M5 12h14"/>'),
  regola: svg('<path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="17" r="2"/>'),
  sx: svg('<path d="M14.5 18 8.5 12l6-6"/>'),
  dx: svg('<path d="M9.5 18l6-6-6-6"/>'),
  chiudi: svg('<path d="M17 7 7 17M7 7l10 10"/>'),
  spunta: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  scarica: svg('<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 20h14"/>'),
  carica: svg('<path d="M12 15V4M7.5 8.5 12 4l4.5 4.5M5 20h14"/>'),
  copia: svg('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>'),
  condividi: svg('<path d="M12 3v12M8 7l4-4 4 4M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>'),
  ricalcola: svg('<path d="M20 12a8 8 0 1 1-2.34-5.66M20 4v5h-5"/>'),
  salta: svg('<path d="M5 6l6 6-6 6M13 6l6 6-6 6"/>'),
  ripristina: svg('<path d="M4 12a8 8 0 1 0 2.34-5.66M4 4v5h5"/>'),
  avviso: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 8v4.5M12 16h.01"/>'),
  info: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>'),
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));

const maiuscola = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);

function fmtDurata(min) {
  const h = Math.floor(min / 60);
  const m = Math.round(min % 60);
  if (!h) return `${m}m`;
  return m ? `${h}h ${m}m` : `${h}h`;
}

/** Forma compatta per le celle strette della settimana: "5h30", "45m". */
function fmtDurataBreve(min) {
  const h = Math.floor(min / 60);
  const m = Math.round(min % 60);
  if (!h) return `${m}m`;
  return m ? `${h}h${String(m).padStart(2, '0')}` : `${h}h`;
}

const formatter = new Map();
function fmtData(iso, opzioni) {
  const chiave = JSON.stringify(opzioni);
  if (!formatter.has(chiave)) {
    formatter.set(chiave, new Intl.DateTimeFormat('it-IT', { timeZone: 'UTC', ...opzioni }));
  }
  return formatter.get(chiave).format(parseISO(iso));
}
const dataLunga = (iso) => maiuscola(fmtData(iso, { weekday: 'long', day: 'numeric', month: 'long' }));
const dataMedia = (iso) => `${GIORNI_BREVI[weekday(iso)]} ${fmtData(iso, { day: 'numeric', month: 'short' })}`;
const dataCorta = (iso) => fmtData(iso, { day: 'numeric', month: 'short' });
const meseAnno = (iso) => maiuscola(fmtData(iso, { month: 'long', year: 'numeric' }));

const maxISO = (a, b) => (a > b ? a : b);
const minISO = (a, b) => (a < b ? a : b);

/* =========================================================================
   Stato
   ========================================================================= */

const app = {
  piano: null,
  hash: '',
  blocchi: [],
  perId: new Map(),
  materie: new Map(),
  oggi: oggiISO(),
  oggiForzato: false,
  locale: null,
  disponibilita: null,
  perGiorno: new Map(),
  settimana: '',
  selezionato: null,
  aperti: new Set(),
  inizio: '',
  fine: '',
  storageOk: true,
  indice: null,     // sessioni/indice.json
  sessione: null,   // { id, titolo, file, archivio }
  archivio: false,  // sessione passata: sola lettura
};

function statoVuoto() {
  return { fatti: {}, ore: {}, esiti: {}, saltati: [], modifiche: {}, snapshot: null, tema: leggiTema(), account: null };
}

function caricaLocale() {
  if (!CHIAVE) return statoVuoto();
  try {
    const raw = localStorage.getItem(CHIAVE);
    if (raw) {
      const dati = JSON.parse(raw);
      // Stessa validazione dei dati importati o scaricati: un valore corrotto
      // (per esempio da un'importazione di una versione precedente) viene scartato.
      const n = normalizza(dati);
      return {
        ...statoVuoto(),
        tema: leggiTema(),
        account: typeof dati.account === 'string' ? dati.account : null,
        fatti: n.fatti,
        ore: n.ore,
        esiti: n.esiti,
        saltati: n.saltati,
        modifiche: n.modifiche,
        snapshot: n.snapshot,
      };
    }
  } catch {
    app.storageOk = false;
  }
  return statoVuoto();
}

function salvaLocale({ daSync = false } = {}) {
  if (!CHIAVE) return;
  // In archivio si salva solo ciò che arriva dalla sincronizzazione (o il collegamento dell'account).
  if (app.archivio && !daSync) return;
  if (!daSync) app.sync?.programma();
  try {
    localStorage.setItem(CHIAVE, JSON.stringify(app.locale));
    app.storageOk = true;
  } catch {
    if (app.storageOk) {
      app.storageOk = false;
      renderAvvisi();
    }
  }
}

const copiaStato = () => JSON.parse(JSON.stringify(app.locale));

/*
 * L'Avanzamento si segna per argomento: chiave "materia.argomento" in `fatti`.
 * Valori: una data o true = fatto (solo per te, il piano non cambia);
 * "noto" = lo sai già: esce dal piano; false = tolto un "fatto" di piano.json.
 */
const chiaveArg = (materia, argomento) => `${materia}.${argomento}`;

/** Un blocco è fatto se il suo argomento è segnato qui, oppure se è `fatto` in piano.json (e non tolto qui). */
function fatto(id) {
  const b = app.perId.get(id);
  if (!b) return false;
  const v = app.locale.fatti[b.argomento ? chiaveArg(b.materia, b.argomento) : id];
  if (v !== undefined) return !!v;
  return !!b.fattoIniziale;
}

/* ---------- Esiti degli esami ----------
 * Ogni materia ha una o più prove (`esame.prove`, per esempio Sicurezza e
 * Legislazione nello stesso insegnamento); senza, una sola prova. L'esito si
 * segna dopo l'appello: "passato" o "ripetere". Una prova è chiusa se passata,
 * o da ripetere senza altri appelli in questa sessione: i suoi argomenti escono
 * dal piano e, se tutte le prove sono chiuse, la materia libera le sue ore.
 */
const proveDi = (m) => (Array.isArray(m?.esame?.prove) && m.esame.prove.length ? m.esame.prove : [{ id: '', nome: '', parti: null }]);
const chiaveEsito = (m, p) => (p.id ? `${m.id}:${p.id}` : m.id);

function esitoDi(m, p) {
  const v = app.locale.esiti?.[chiaveEsito(m, p)];
  if (!v) return null;
  const [stato, appello] = v.split('|');
  return { stato, appello };
}

function provaChiusa(m, p) {
  const e = esitoDi(m, p);
  if (!e) return false;
  return e.stato === 'passato' || !appelliDi(m).some((d) => d > e.appello);
}

const materiaChiusa = (m) => !!m && proveDi(m).every((p) => provaChiusa(m, p));

/** Parti (campo `parte` degli argomenti) delle prove chiuse di una materia. */
function partiChiuse(m) {
  const out = new Set();
  for (const p of proveDi(m)) if (p.parti && provaChiusa(m, p)) for (const x of p.parti) out.add(x);
  return out;
}

/** Il piano come lo vede il motore: le materie chiuse non hanno più appelli dopo l'esito (quei giorni tornano liberi). */
function pianoEffettivo() {
  return {
    ...app.piano,
    materie: app.piano.materie.map((m) => {
      if (!materiaChiusa(m)) return m;
      const ultimo = proveDi(m).map((p) => esitoDi(m, p)?.appello).filter(Boolean).sort().at(-1);
      const appelli = appelliDi(m).filter((d) => d <= ultimo);
      return { ...m, esame: { ...m.esame, appelli, data: appelli.at(-1) ?? ultimo, orale: m.esame.orale?.data <= ultimo ? m.esame.orale : undefined } };
    }),
  };
}

/** Fuori dal piano: già fatto in piano.json, segnato "lo so già", o di una prova/materia chiusa. */
function fuoriPiano(b) {
  if (b.fattoIniziale) return true;
  if (b.argomento && app.locale.fatti[chiaveArg(b.materia, b.argomento)] === 'noto') return true;
  const m = app.materie.get(b.materia);
  if (!m || !app.locale.esiti || !Object.keys(app.locale.esiti).length) return false;
  if (materiaChiusa(m)) return true;
  if (!b.argomento) return false;
  const parte = app.partiArg?.get(chiaveArg(b.materia, b.argomento));
  return !!parte && partiChiuse(m).has(parte);
}

/**
 * Le versioni precedenti segnavano l'Avanzamento sui singoli pezzi di un
 * argomento ("materia.argomento.t1"…, pezzi da 90 minuti). Si portano
 * sull'argomento: fatto se lo erano tutti i suoi pezzi. Le chiavi vecchie si
 * tolgono con un orario nuovo, così un altro dispositivo non le rimette.
 */
function migraFattiVecchi() {
  const vecchie = Object.keys(app.locale.fatti).filter((k) => /^[^.]+\.[^.]+\.[a-z]\d+$/.test(k) && !k.includes('.ripasso.'));
  if (!vecchie.length) return false;
  const pezzi90 = costruisciBlocchi({ ...app.piano, impostazioni: { ...app.piano.impostazioni, durataBlocco: 90 } });
  const perArg = new Map();
  for (const b of pezzi90) {
    if (!b.argomento) continue;
    const k = chiaveArg(b.materia, b.argomento);
    if (!perArg.has(k)) perArg.set(k, []);
    perArg.get(k).push(b.id);
  }
  const adesso = Date.now();
  const toccati = new Set(vecchie.map((k) => k.split('.').slice(0, 2).join('.')));
  for (const k of toccati) {
    const ids = perArg.get(k) ?? [];
    const valori = ids.map((id) => app.locale.fatti[id]);
    if (!(k in app.locale.fatti)) {
      if (valori.length && valori.every((v) => v)) app.locale.fatti[k] = valori.find((v) => typeof v === 'string') ?? true;
      else if (valori.length && valori.every((v) => v === false)) app.locale.fatti[k] = false;
      if (k in app.locale.fatti) app.locale.modifiche[`f:${k}`] = adesso;
    }
  }
  for (const k of vecchie) {
    delete app.locale.fatti[k];
    app.locale.modifiche[`f:${k}`] = adesso;
  }
  return true;
}

/** Segna l'ora di una modifica, per unire correttamente i dati di più dispositivi. */
function segna(chiave) {
  app.locale.modifiche ??= {};
  // Sempre più recente dell'ora già registrata: una modifica fatta qui vince
  // anche se un altro dispositivo ha l'orologio un po' avanti.
  app.locale.modifiche[chiave] = Math.max(Date.now(), (app.locale.modifiche[chiave] ?? 0) + 1);
}

/* =========================================================================
   Pianificazione
   ========================================================================= */

function preparaPiano(piano) {
  app.piano = piano;
  app.blocchi = costruisciBlocchi(piano);
  app.perId = new Map(app.blocchi.map((b) => [b.id, b]));
  if (migraFattiVecchi()) salvaLocale();
  calcolaHash();
  app.materie = new Map(piano.materie.map((m, i) => [m.id, { ...m, indice: i }]));
  app.partiArg = new Map(piano.materie.flatMap((m) => (m.argomenti ?? []).map((a) => [chiaveArg(m.id, a.id), a.parte ?? ''])));
  aggiornaDisponibilita();

  const date = piano.materie.flatMap((m) => [...appelliDi(m), m.esame?.orale?.data]).filter(Boolean).sort();
  app.inizio = piano.impostazioni?.inizio ?? app.oggi;
  app.fine = date.at(-1) ?? addDays(app.oggi, 30);
}

/** Impronta di ciò da cui dipende il calendario: se cambia, il piano si ricalcola. */
function calcolaHash() {
  const noti = Object.keys(app.locale.fatti).filter((k) => app.locale.fatti[k] === 'noto').sort();
  const esiti = Object.entries(app.locale.esiti ?? {}).sort(([a], [b]) => (a < b ? -1 : 1));
  app.hash = hashStringa(JSON.stringify({ v: VERSIONE_MOTORE, i: app.piano.impostazioni, m: app.piano.materie, n: noti, e: esiti }));
}

function aggiornaDisponibilita() {
  app.disponibilita = creaDisponibilita(pianoEffettivo(), app.locale.saltati);
}

/**
 * Ricalcola il piano a partire da `da`.
 * - I blocchi fatti restano dove sono.
 * - I blocchi non fatti tra oggi e `da` restano dove sono.
 * - Tutto il resto (compresi quelli rimasti indietro) viene ridistribuito.
 */
/**
 * Lavoro già fatto, materia per materia: i minuti registrati (spunte o ore
 * inserite a mano, fino a oggi) coprono i blocchi della materia nell'ordine in
 * cui erano in calendario. Così le ore in più tolgono lavoro dai giorni dopo e
 * quelle in meno lo lasciano da fare. Restituisce id del blocco → giorno.
 */
function blocchiFatti(prima) {
  const registro = new Map(); // materia → { minuti, ultimo giorno }
  for (const [k, min] of Object.entries(app.locale.ore ?? {})) {
    const [d, m] = k.split('|');
    if (!min || d > app.oggi) continue;
    const r = registro.get(m) ?? { minuti: 0, ultimo: d };
    r.minuti += min;
    if (d > r.ultimo) r.ultimo = d;
    registro.set(m, r);
  }
  const fatti = {};
  for (const [m, r] of registro) {
    const propri = app.blocchi
      .filter((b) => b.materia === m && !fuoriPiano(b))
      .sort((x, y) => (prima[x.id] ?? '9999').localeCompare(prima[y.id] ?? '9999') || x.ordine - y.ordine);
    let resto = r.minuti;
    for (const b of propri) {
      if (b.durata > resto) break;
      resto -= b.durata;
      const d = prima[b.id];
      // Un blocco previsto più avanti (o non in calendario) e già coperto va sull'ultimo giorno di studio.
      fatti[b.id] = d && d <= app.oggi ? d : r.ultimo;
    }
  }
  return fatti;
}

function ricalcola(da) {
  const prima = app.locale.snapshot?.assegnazioni ?? {};
  const tenuti = {};
  const daPianificare = [];
  const fatti = blocchiFatti(prima);

  for (const b of app.blocchi) {
    // Il piano dipende solo dalle ore registrate, non dall'Avanzamento.
    // Fuori dal piano soltanto ciò che sai già (in piano.json o segnato "lo so già").
    if (fuoriPiano(b)) continue;
    if (fatti[b.id]) {
      tenuti[b.id] = fatti[b.id];
      continue;
    }
    const dPrima = prima[b.id];
    // Giorni passati: ciò che non è stato fatto si ridistribuisce.
    if (dPrima && dPrima < app.oggi) {
      daPianificare.push(b);
      continue;
    }
    // Oggi, per una materia di cui hai già registrato le ore: quello che resta va avanti.
    if (dPrima === app.oggi && app.locale.ore?.[`${dPrima}|${b.materia}`]) {
      daPianificare.push(b);
      continue;
    }
    // Da oggi fino al giorno da cui si ricalcola: resta tutto com'è.
    if (dPrima && dPrima < da) {
      tenuti[b.id] = dPrima;
      continue;
    }
    daPianificare.push(b);
  }

  aggiornaDisponibilita();
  // Le ore che restano dove sono (spuntate, o di oggi) occupano già parte di quel giorno.
  const occupati = {};
  for (const [id, d] of Object.entries(tenuti)) {
    if (d >= da) occupati[d] = (occupati[d] ?? 0) + (app.perId.get(id)?.durata ?? 0);
  }
  const { assegnazioni, nonPianificati } = pianifica(pianoEffettivo(), daPianificare, {
    da,
    saltati: app.locale.saltati,
    occupati,
  });

  app.locale.snapshot = {
    hash: app.hash,
    saltati: [...app.locale.saltati].sort(),
    da,
    calcolatoIl: new Date().toISOString(),
    assegnazioni: { ...tenuti, ...assegnazioni },
    nonPianificati,
  };
  salvaLocale();
  indicizza();
}

/**
 * Sessione in archivio: si mostra il calendario salvato così com'è. Se su questo
 * dispositivo non c'è (non è ancora arrivato dalla sincronizzazione), se ne
 * calcola uno di ripiego dal primo giorno, solo per la vista: non si salva e ha
 * data di calcolo 0, così il calendario vero, quando arriva, vince sempre.
 */
function vistaArchivio() {
  if (!app.locale.snapshot) {
    ricalcola(app.inizio);
    app.locale.snapshot.calcolatoIl = new Date(0).toISOString();
  }
  indicizza();
}

function indicizza() {
  const perGiorno = new Map();
  const ass = app.locale.snapshot?.assegnazioni ?? {};
  for (const [id, data] of Object.entries(ass)) {
    const b = app.perId.get(id);
    if (!b) continue;
    if (!perGiorno.has(data)) perGiorno.set(data, []);
    perGiorno.get(data).push(b);
  }
  // Nello stesso giorno le sessioni di una materia stanno vicine, nell'ordine
  // di studio. L'ordine non dipende da come è stato calcolato il piano, così
  // dopo un ricalcolo le sessioni non cambiano posto nella lista.
  const posto = (b) => app.materie.get(b.materia)?.indice ?? 0;
  for (const lista of perGiorno.values()) {
    lista.sort((a, b) => (posto(a) - posto(b)) || (a.ordine - b.ordine));
  }
  app.perGiorno = perGiorno;
}

const sessioniDel = (data) => app.perGiorno.get(data) ?? [];

/**
 * Le ore di un giorno raggruppate per materia: è questo che si vede e si spunta.
 * - Oggi e i giorni futuri: dal piano (somma dei blocchi della materia).
 * - Giorni passati: dal registro delle ore fatte (quello che hai davvero studiato),
 *   perché il lavoro non fatto viene ridistribuito ogni mattina.
 */
function quoteDel(data) {
  const per = new Map();
  if (data < app.oggi) {
    for (const [chiave, min] of Object.entries(app.locale.ore ?? {})) {
      const [d, materia] = chiave.split('|');
      if (d !== data || !app.materie.has(materia) || !min) continue;
      per.set(materia, { chiave, data, materia, durata: min, blocchi: [], fase: 'studio', descrizione: 'Fatto' });
    }
    const posto = (q) => app.materie.get(q.materia)?.indice ?? 0;
    return [...per.values()].sort((a, b) => posto(a) - posto(b));
  }
  for (const b of sessioniDel(data)) {
    if (!per.has(b.materia)) per.set(b.materia, { chiave: `${data}|${b.materia}`, data, materia: b.materia, durata: 0, blocchi: [] });
    const q = per.get(b.materia);
    q.durata += b.durata;
    q.blocchi.push(b);
  }
  // Oggi: anche le materie studiate fuori programma (ore inserite a mano).
  if (data === app.oggi) {
    for (const [chiave, min] of Object.entries(app.locale.ore ?? {})) {
      const [d, materia] = chiave.split('|');
      if (d !== data || !min || per.has(materia) || !app.materie.has(materia)) continue;
      per.set(materia, { chiave, data, materia, durata: 0, blocchi: [], fuoriProgramma: true });
    }
  }
  for (const q of per.values()) {
    q.previsti = q.durata;
    // Se hai registrato le ore, vale quello che hai fatto davvero.
    const reg = app.locale.ore?.[q.chiave];
    if (reg) q.durata = reg;
    if (q.fuoriProgramma) { q.fase = 'studio'; q.descrizione = 'Fuori programma'; continue; }
    const fasi = new Set(q.blocchi.map((b) => b.fase));
    const soloRipasso = [...fasi].every((f) => f !== 'studio');
    q.fase = soloRipasso ? 'ripasso' : 'studio';
    if (fasi.size === 1 && fasi.has('preappello')) {
      const m = app.materie.get(q.materia);
      const n = appelliDi(m).indexOf(q.blocchi[0].appello) + 1;
      q.descrizione = `Ripasso per il ${n}° appello`;
    } else if (fasi.size === 1 && fasi.has('orale')) q.descrizione = "Preparazione all'orale";
    else if (soloRipasso) q.descrizione = 'Ripasso';
    else if (fasi.has('ripasso')) q.descrizione = 'Studio e ripasso';
    else q.descrizione = 'Studio';
  }
  return [...per.values()];
}

/** Le ore di quella materia in quel giorno sono state spuntate come fatte. */
const fattaQ = (q) => !!app.locale.ore?.[q.chiave];

/** Minuti studiati in tutto per una materia (dal registro delle ore). */
function oreStudiate(materia) {
  let tot = 0;
  for (const [chiave, min] of Object.entries(app.locale.ore ?? {})) {
    if (chiave.endsWith(`|${materia}`)) tot += min;
  }
  return tot;
}

/* =========================================================================
   Statistiche
   ========================================================================= */

function statMateria(m) {
  // Il ripasso prima di un appello intermedio non è contenuto nuovo: non conta nell'avanzamento.
  const propri = app.blocchi.filter((b) => b.materia === m.id && b.fase !== 'preappello');
  const tot = propri.reduce((s, b) => s + b.durata, 0);
  const fattiMin = propri.filter((b) => fatto(b.id)).reduce((s, b) => s + b.durata, 0);
  const argomenti = (m.argomenti ?? []).map((a) => {
    const bl = propri.filter((b) => b.argomento === a.id);
    const nFatti = bl.filter((b) => fatto(b.id)).length;
    return {
      a,
      blocchi: bl,
      fatto: bl.length > 0 && nFatti === bl.length,
      inCorso: nFatti > 0 && nFatti < bl.length,
      minuti: bl.reduce((s, b) => s + b.durata, 0),
    };
  });
  const parti = new Map();
  for (const x of argomenti) {
    const p = x.a.parte ?? '';
    if (!parti.has(p)) parti.set(p, { nome: p, totale: 0, fatti: 0 });
    const v = parti.get(p);
    v.totale++;
    if (x.fatto) v.fatti++;
  }
  const stimate = propri.filter((b) => !fuoriPiano(b)).reduce((s, b) => s + b.durata, 0);
  return {
    tot,
    stimate,
    fattiMin,
    perc: tot ? Math.round((fattiMin / tot) * 100) : 0,
    argomenti,
    argomentiFatti: argomenti.filter((x) => x.fatto).length,
    parti: [...parti.values()].filter((p) => p.nome),
  };
}

/* =========================================================================
   Componenti HTML
   ========================================================================= */

function htmlQuota(q) {
  const m = app.materie.get(q.materia);
  const ok = fattaQ(q);
  const passato = q.data < app.oggi;
  const futuro = q.data > app.oggi;
  const idInput = `q-${q.chiave.replace(/[^a-z0-9]/gi, '-')}-${Math.random().toString(36).slice(2, 7)}`;
  const diversa = ok && q.previsti && q.durata !== q.previsti;
  let nota = futuro ? 'Si spunta il giorno stesso' : passato ? 'Fatto' : q.descrizione;
  if (diversa && !passato) nota = `${q.descrizione} · previste ${fmtDurata(q.previsti)}`;
  // Oggi e i giorni passati: la durata si tocca per scrivere quanto hai studiato davvero.
  const modificabile = !futuro && !app.archivio && q.data >= app.inizio;
  const ore = modificabile
    ? `<button class="quota__ore quota__modifica" type="button" data-azione="modifica-ore" data-chiave="${esc(q.chiave)}" data-previsti="${q.previsti ?? 0}" aria-label="Ore di ${esc(m.nomeBreve ?? m.nome)}: ${esc(fmtDurata(q.durata))}. Tocca per scrivere quanto hai studiato">${fmtDurata(q.durata)}${ICONE.matita}</button>`
    : '';
  return `
    <li class="sessione quota${ok ? ' sessione--fatta' : ''}${futuro ? ' quota--futura' : ''}${modificabile ? ' quota--modificabile' : ''}" style="--c:${esc(m.colore)}">
      <input class="sessione__input" type="checkbox" id="${idInput}" data-ore="${esc(q.chiave)}" data-minuti="${q.previsti || q.durata}"${ok ? ' checked' : ''}${futuro || app.archivio ? ' disabled' : ''}>
      <label class="sessione__etichetta" for="${idInput}">
        <span class="spunta" aria-hidden="true">${ICONE.spunta}</span>
        <span class="sessione__testo">
          <span class="sessione__titolo"><span class="pallino" aria-hidden="true"></span> ${esc(m.nomeBreve ?? m.nome)}</span>
          <span class="sessione__meta">${esc(futuro ? q.descrizione : nota)}</span>
        </span>
        ${modificabile ? '' : `<span class="quota__ore">${fmtDurata(q.durata)}</span>`}
      </label>
      ${ore}
    </li>`;
}

function infoGiorno(data) {
  const disp = app.disponibilita(data);
  const sessioni = quoteDel(data);
  const minuti = sessioni.reduce((s, b) => s + b.durata, 0);
  const fatte = sessioni.filter(fattaQ);
  const esami = disp.esami.map((id) => app.materie.get(id)).filter(Boolean);
  const orali = (disp.orali ?? []).map((id) => app.materie.get(id)).filter(Boolean);
  const nelPiano = data >= minISO(app.inizio, app.oggi) && data <= app.fine;
  const soloRipasso = sessioni.length > 0 && sessioni.every((b) => b.fase === 'ripasso');
  let tipo = 'studio';
  if (esami.length || orali.length) tipo = 'esame';
  else if (disp.motivo === 'saltato') tipo = 'saltato';
  else if (disp.motivo === 'non-disponibile') tipo = 'non-disponibile';
  else if (!sessioni.length && data < app.oggi) tipo = 'fuori'; // giorno passato senza ore registrate
  else if (!sessioni.length) {
    // Un giorno passato prima che il piano venisse calcolato non è "libero": semplicemente non era pianificato.
    const daCalcolo = app.locale.snapshot?.da ?? app.inizio;
    const pianificato = data >= app.inizio && (data >= daCalcolo || data >= app.oggi);
    tipo = nelPiano && pianificato ? 'libero' : 'fuori';
  }
  else if (soloRipasso) tipo = 'ripasso';
  return { data, disp, sessioni, minuti, fatte, esami, orali, tipo, nelPiano };
}

function htmlChipGiorno(info) {
  const chip = [];
  for (const m of info.esami) {
    const appelli = appelliDi(m);
    const n = appelli.length > 1 ? `${appelli.indexOf(info.data) + 1}° appello` : 'Esame';
    chip.push(`<span class="chip chip--esame" style="--c:${esc(m.colore)}">${n} · ${esc(m.nomeBreve ?? m.nome)}</span>`);
  }
  for (const m of info.orali) {
    const prov = m.esame.orale.provvisoria ? ' (data da confermare)' : '';
    chip.push(`<span class="chip chip--esame" style="--c:${esc(m.colore)}">Orale · ${esc(m.nomeBreve ?? m.nome)}${prov}</span>`);
  }
  if (info.tipo === 'saltato') chip.push('<span class="chip chip--off">Giorno saltato</span>');
  if (info.tipo === 'non-disponibile') {
    chip.push(`<span class="chip chip--off">Non disponibile${info.disp.nota ? ` · ${esc(info.disp.nota)}` : ''}</span>`);
  }
  if (info.disp.motivo === 'eccezione') {
    chip.push(`<span class="chip">${fmtDurata(info.disp.minuti)} disponibili${info.disp.nota ? ` · ${esc(info.disp.nota)}` : ''}</span>`);
  }
  if (info.tipo === 'ripasso') chip.push('<span class="chip">Ripasso</span>');
  if (info.tipo === 'libero') chip.push('<span class="chip">Giorno libero</span>');
  return chip.length ? `<div class="chips">${chip.join('')}</div>` : '';
}

function htmlAzioniGiorno(info) {
  const azioni = [];
  if (app.archivio) return '';
  if (info.tipo === 'saltato' && info.data >= app.oggi) {
    azioni.push(`<button class="btn btn--secondario" type="button" data-azione="ripristina" data-giorno="${esc(info.data)}">${ICONE.ripristina}<span>Rendi di nuovo disponibile</span></button>`);
  } else if (info.data >= app.oggi && info.sessioni.some((x) => !fattaQ(x))) {
    const quale = info.data === app.oggi ? 'oggi' : 'questo giorno';
    azioni.push(`<button class="btn btn--secondario" type="button" data-azione="salta" data-giorno="${esc(info.data)}">${ICONE.salta}<span>Salta ${quale} e sposta il resto</span></button>`);
  }
  return azioni.length ? `<div class="azioni">${azioni.join('')}</div>` : '';
}

function htmlRiepilogoGiorno(info) {
  if (!info.sessioni.length) return '';
  const n = info.sessioni.length;
  if (info.data < app.oggi) return `${fmtDurata(info.minuti)} studiate`;
  const fatte = info.data === app.oggi ? ` · ${info.fatte.length}/${n} fatte` : '';
  return `${n} ${n === 1 ? 'materia' : 'materie'} · ${fmtDurata(info.minuti)}${fatte}`;
}

/**
 * Vista di un giorno nel dettaglio della settimana e nel calendario: solo da
 * guardare (le spunte stanno in "Oggi"). Una barra mostra come si dividono le
 * ore tra le materie; sotto, materia per materia, ore e stato.
 * Nei giorni passati una riga si tocca per correggere le ore.
 */
function htmlVistaGiorno(info) {
  const tot = info.sessioni.reduce((s, q) => s + q.durata, 0) || 1;
  const passato = info.data < app.oggi;
  const correggibile = passato && !app.archivio && info.data >= app.inizio;
  const segmenti = info.sessioni.map((q) => {
    const m = app.materie.get(q.materia);
    return `<span class="vista__pezzo${fattaQ(q) || passato ? ' vista__pezzo--fatto' : ''}" style="--c:${esc(m.colore)};flex-grow:${q.durata}" title="${esc(m.nomeBreve ?? m.nome)} · ${esc(fmtDurata(q.durata))}"></span>`;
  }).join('');
  const righe = info.sessioni.map((q) => {
    const m = app.materie.get(q.materia);
    const fatta = fattaQ(q) || passato;
    let stato;
    if (passato) stato = 'studiate';
    else if (fatta) stato = q.previsti && q.previsti !== q.durata ? `fatte · previste ${fmtDurata(q.previsti)}` : 'fatte';
    else if (info.data === app.oggi) stato = 'da fare oggi';
    else stato = q.descrizione.toLowerCase();
    const perc = Math.round((q.durata / tot) * 100);
    const contenuto = `
        <span class="vista__colore" aria-hidden="true"></span>
        <span class="vista__nome">${esc(m.nomeBreve ?? m.nome)}<span class="vista__stato">${fatta ? `${ICONE.spunta} ` : ''}${esc(stato)}</span></span>
        <span class="vista__ore">${esc(fmtDurata(q.durata))}<span class="vista__perc">${perc}%</span></span>`;
    return correggibile
      ? `<li><button class="vista__riga vista__riga--tocca" type="button" style="--c:${esc(m.colore)}" data-azione="modifica-ore" data-chiave="${esc(q.chiave)}" data-previsti="0" aria-label="${esc(m.nomeBreve ?? m.nome)}: ${esc(fmtDurata(q.durata))}. Tocca per correggere">${contenuto}</button></li>`
      : `<li class="vista__riga${fatta ? ' vista__riga--fatta' : ''}" style="--c:${esc(m.colore)}">${contenuto}</li>`;
  }).join('');
  return `
    <div class="vista">
      <div class="vista__barra" role="img" aria-label="Ripartizione delle ore del giorno">${segmenti}</div>
      <ul class="vista__lista">${righe}</ul>
      ${info.data === app.oggi && !app.archivio ? '<p class="vista__nota">Le spunte e le ore di oggi si segnano in alto, nella sezione Oggi.</p>' : ''}
      ${correggibile ? '<p class="vista__nota">Tocca una materia per correggere le ore di quel giorno.</p>' : ''}
    </div>`;
}

function htmlDettaglioGiorno(data) {
  const info = infoGiorno(data);
  let corpo = '';
  if (info.sessioni.length) {
    corpo = htmlVistaGiorno(info);
  } else if (info.tipo === 'fuori') {
    corpo = `<p class="vuoto">${data < app.oggi && data >= app.inizio ? 'Nessuna ora registrata.' : 'Fuori dal periodo del piano.'}</p>`;
  } else if (!info.esami.length && info.tipo !== 'non-disponibile' && info.tipo !== 'saltato') {
    corpo = '<p class="vuoto">Niente in programma.</p>';
  }
  const riepilogo = htmlRiepilogoGiorno(info);
  return `
    ${htmlChipGiorno(info)}
    ${riepilogo ? `<p class="dettaglio__riepilogo" data-riepilogo="${data}">${riepilogo}</p>` : ''}
    ${corpo}
    ${htmlAzioniGiorno(info)}`;
}

/* =========================================================================
   Sezioni
   ========================================================================= */

function renderTestata() {
  $('#titolo-piano').textContent = `${app.piano?.meta?.titolo ?? app.sessione?.titolo ?? 'Piano di studi'}${app.archivio ? ' · archivio' : ''}`;
  $('#data-oggi').textContent = dataLunga(app.oggi);
  const tema = app.locale.tema;
  const btn = $('#btn-tema');
  btn.innerHTML = tema === 'light' ? ICONE.sole : tema === 'dark' ? ICONE.luna : ICONE.auto;
  btn.setAttribute('aria-label', `Tema: ${NOMI_TEMA[tema]}. Tocca per cambiare`);
  btn.title = `Tema ${NOMI_TEMA[tema]}`;
}

function renderAvvisi() {
  const box = $('#avvisi');
  const avvisi = [];
  const meta = app.piano?.meta ?? {};

  if (app.oggiForzato) {
    avvisi.push(`<div class="avviso">${ICONE.info}<p>Stai vedendo la pagina come se oggi fosse <strong>${esc(dataLunga(app.oggi))}</strong>. Le spunte di questa modalità vengono comunque salvate.</p></div>`);
  }
  if (app.archivio) {
    const attiva = app.indice.sessioni.find((x) => x.id === app.indice.attiva);
    avvisi.push(`<div class="avviso avviso--archivio">${ICONE.info}<p><strong>Archivio: sola lettura.</strong> Stai consultando una sessione passata, così com'era. <a href="${esc(urlSessione(app.indice, app.indice.attiva))}">Torna a ${esc(attiva?.titolo ?? 'la sessione attiva')}</a></p></div>`);
  }
  if (meta.esempio) {
    avvisi.push(`<div class="avviso avviso--esempio">${ICONE.info}<p><strong>Dati di esempio.</strong> ${esc(meta.notaEsempio ?? 'Il piano verrà sostituito con quello reale.')}</p></div>`);
  }
  if (!app.storageOk) {
    avvisi.push(`<div class="avviso avviso--attenzione">${ICONE.avviso}<p>Questo browser non permette di salvare i progressi (forse sei in navigazione privata). Le spunte andranno perse alla chiusura.</p></div>`);
  }

  const html = avvisi.join('');
  if (box.dataset.html !== html) {
    box.innerHTML = html;
    box.dataset.html = html;
  }
}

/** Il prossimo appello (oggi compreso) di una materia, o l'ultimo se sono tutti passati. */
function prossimoAppello(m) {
  const appelli = appelliDi(m);
  // Se l'esito dell'appello è già segnato (anche il giorno stesso), conta quello dopo.
  const esiti = proveDi(m).map((p) => esitoDi(m, p)?.appello);
  const giaFatto = esiti.every(Boolean) ? esiti.sort()[0] : '';
  const k = appelli.findIndex((d) => d >= app.oggi && d > giaFatto);
  return k >= 0 ? { data: appelli[k], n: k + 1, tot: appelli.length, dopo: appelli.slice(k + 1) }
    : { data: appelli.at(-1), n: appelli.length, tot: appelli.length, dopo: [] };
}

function renderEsami() {
  const materie = [...app.materie.values()].filter((m) => appelliDi(m).length);
  const prossimo = new Map(materie.map((m) => [m.id, prossimoAppello(m)]));
  materie.sort((a, b) => {
    const da = prossimo.get(a.id).data;
    const db = prossimo.get(b.id).data;
    const pa = da < app.oggi;
    const pb = db < app.oggi;
    if (pa !== pb) return pa ? 1 : -1;
    return da < db ? -1 : 1;
  });

  // Le materie chiuse (superate o rimandate alla prossima sessione) vanno in fondo.
  materie.sort((a, b) => Number(materiaChiusa(a)) - Number(materiaChiusa(b)));

  $('#esami').innerHTML = materie.map((m) => {
    const p = prossimo.get(m.id);
    const giorni = diffDays(app.oggi, p.data);
    const chiusa = materiaChiusa(m);
    const passato = giorni < 0 || chiusa;
    const st = statMateria(m);
    const superata = chiusa && proveDi(m).every((x) => esitoDi(m, x)?.stato === 'passato');
    let conto;
    if (chiusa) conto = `<span class="esame__parola">${superata ? 'Superato' : 'Prossima sessione'}</span>`;
    else if (giorni < 0) conto = '<span class="esame__parola">Concluso</span>';
    else if (giorni === 0) conto = '<span class="esame__parola">Oggi</span>';
    else if (giorni === 1) conto = '<span class="esame__parola">Domani</span>';
    else conto = `<span class="esame__num">${giorni}</span><span class="esame__unita">giorni</span>`;
    const quale = p.tot > 1 ? `${p.n}° appello · ` : '';
    const badge = m.priorita === 'bassa' ? '<span class="esame__badge">rimandabile</span>' : '';
    return `
      <article class="esame${passato ? ' esame--passato' : ''}${superata ? ' esame--superato' : ''}${!chiusa && giorni >= 0 && giorni <= 7 ? ' esame--vicino' : ''}" style="--c:${esc(m.colore)}" title="${esc(m.nome)}">
        <h3 class="esame__nome">${esc(m.nomeBreve ?? m.nome)}${badge}</h3>
        <p class="esame__conto">${conto}</p>
        <p class="esame__tipo">${esc(m.esame.tipo ?? '')}</p>
        <p class="esame__data">${esc(quale + dataMedia(p.data))}</p>
        ${p.dopo.length ? `<p class="esame__data esame__alt">poi ${p.dopo.map(dataMedia).map(esc).join(', ')}</p>` : ''}
        ${m.esame.orale?.data && m.esame.orale.data >= app.oggi ? `<p class="esame__data">orale ${m.esame.orale.provvisoria ? '~' : ''}${esc(dataMedia(m.esame.orale.data))}</p>` : ''}
        ${htmlEsiti(m)}
        <div class="esame__progresso" role="progressbar" aria-label="Preparazione ${esc(m.nomeBreve ?? m.nome)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${st.perc}"><i style="width:${st.perc}%"></i></div>
      </article>`;
  }).join('');
}

/**
 * Nella scheda di un esame: per ogni prova, l'esito già segnato oppure, dal
 * giorno dell'appello, la domanda "Com'è andata?" con Passato / Da ripetere.
 */
function htmlEsiti(m) {
  const appelli = appelliDi(m);
  const fatti = appelli.filter((d) => d <= app.oggi);
  if (!fatti.length) return '';
  const ultimo = fatti.at(-1);
  const prove = proveDi(m);
  const righe = prove.map((p) => {
    const e = esitoDi(m, p);
    const nome = p.nome ? `${esc(p.nome)}: ` : '';
    const dati = `data-materia="${esc(m.id)}" data-prova="${esc(p.id)}"`;
    const cambia = app.archivio ? '' : ` <button class="esame__cambia" type="button" data-azione="esito" ${dati} data-appello="" data-valore="">cambia</button>`;
    if (e?.stato === 'passato') return `<p class="esame__esito esame__esito--ok">${ICONE.spunta}<span>${nome}superato</span>${cambia}</p>`;
    if (e?.stato === 'ripetere' && provaChiusa(m, p)) return `<p class="esame__esito">${nome}da ripetere · prossima sessione${cambia}</p>`;
    // Da ripetere con un altro appello davanti: si chiede di nuovo solo dopo l'appello successivo.
    if (e?.stato === 'ripetere' && e.appello >= ultimo) {
      const n = appelli.indexOf(e.appello) + 1;
      return `<p class="esame__esito">${nome}${appelli.length > 1 ? `${n}° appello ` : ''}da ripetere${cambia}</p>`;
    }
    if (app.archivio) return '';
    const quale = appelli.length > 1 ? `${appelli.indexOf(ultimo) + 1}° appello` : 'Esame';
    const b = (valore, testo) => `<button class="esame__bottone" type="button" data-azione="esito" ${dati} data-appello="${esc(ultimo)}" data-valore="${valore}">${testo}</button>`;
    return `<div class="esame__domanda"><p>${p.nome ? `${esc(p.nome)}, ` : ''}${quale}: com'è andato?</p><div class="esame__scelte">${b('passato', 'Passato')}${b('ripetere', 'Da ripetere')}</div></div>`;
  }).join('');
  return righe ? `<div class="esame__esiti">${righe}</div>` : '';
}

/* ---------- Andamento ----------
 * Solo numeri utili, senza allarmi: le ore della settimana in corso giorno per
 * giorno (fatte rispetto a quelle disponibili), come si sono divise tra le
 * materie, e da quanti giorni di fila segui il piano.
 */
function minutiRegistrati(data) {
  const per = new Map();
  for (const [k, min] of Object.entries(app.locale.ore ?? {})) {
    const [d, m] = k.split('|');
    if (d === data && min && app.materie.has(m)) per.set(m, (per.get(m) ?? 0) + min);
  }
  return per;
}

/** Giorni di studio di fila (fino a ieri, più oggi se già fatto) in cui hai fatto almeno l'85% delle ore disponibili. */
function giorniDiFila() {
  let n = 0;
  const oggiFatto = (() => {
    const disp = app.disponibilita(app.oggi).minuti;
    const fatto = [...minutiRegistrati(app.oggi).values()].reduce((s, x) => s + x, 0);
    return disp > 0 && fatto >= disp * 0.85;
  })();
  if (oggiFatto) n++;
  for (let d = addDays(app.oggi, -1), passi = 0; d >= app.inizio && passi < 400; d = addDays(d, -1), passi++) {
    const disp = app.disponibilita(d).minuti;
    if (!disp) continue; // giorni senza studio (non disponibile, saltato, esame) non interrompono la serie
    const fatto = [...minutiRegistrati(d).values()].reduce((s, x) => s + x, 0);
    if (fatto >= disp * 0.85) n++;
    else break;
  }
  return n;
}

function renderAndamento() {
  const box = $('#andamento');
  if (!box) return;
  const sezione = box.closest('.sezione');
  if (app.archivio || app.oggi < app.inizio || app.oggi > app.fine) { sezione.hidden = true; return; }
  sezione.hidden = false;
  const lun = lunediDi(app.oggi);
  const giorni = Array.from({ length: 7 }, (_, i) => addDays(lun, i));
  const perMateria = new Map();
  let fatte = 0, dispFinora = 0, dispSett = 0, maxGiorno = 60;
  const righe = giorni.map((d) => {
    const disp = d >= app.inizio && d <= app.fine ? app.disponibilita(d).minuti : 0;
    const reg = minutiRegistrati(d);
    const tot = [...reg.values()].reduce((s, x) => s + x, 0);
    for (const [m, x] of reg) perMateria.set(m, (perMateria.get(m) ?? 0) + x);
    fatte += tot;
    dispSett += disp;
    if (d <= app.oggi) dispFinora += disp;
    maxGiorno = Math.max(maxGiorno, disp, tot);
    return { d, disp, tot, reg };
  });
  const colonne = righe.map(({ d, disp, tot, reg }) => {
    const h = (x) => `${Math.round((x / maxGiorno) * 100)}%`;
    const pezzi = [...reg].map(([m, x]) => `<i style="--c:${esc(app.materie.get(m).colore)};height:${h(x)}"></i>`).join('');
    const futuro = d > app.oggi;
    return `<div class="and-giorno${d === app.oggi ? ' and-giorno--oggi' : ''}${futuro ? ' and-giorno--futuro' : ''}" title="${esc(dataLunga(d))}: ${esc(fmtDurata(tot))} su ${esc(fmtDurata(disp))}">
      <div class="and-giorno__colonna"><span class="and-giorno__disp" style="height:${h(disp)}"></span><span class="and-giorno__fatto">${pezzi}</span></div>
      <span class="and-giorno__nome">${GIORNI_INIZIALI[weekday(d)]}</span>
      <span class="and-giorno__ore">${tot ? esc(fmtDurataBreve(tot)) : futuro ? '' : '–'}</span>
    </div>`;
  }).join('');
  const totMat = [...perMateria.values()].reduce((s, x) => s + x, 0) || 1;
  const barra = [...perMateria].sort((a, b) => b[1] - a[1]).map(([m, x]) => {
    const mm = app.materie.get(m);
    return `<span class="vista__pezzo vista__pezzo--fatto" style="--c:${esc(mm.colore)};flex-grow:${x}" title="${esc(mm.nomeBreve ?? mm.nome)} · ${esc(fmtDurata(x))}"></span>`;
  }).join('');
  const legenda = [...perMateria].sort((a, b) => b[1] - a[1]).map(([m, x]) => {
    const mm = app.materie.get(m);
    return `<li style="--c:${esc(mm.colore)}"><span class="pallino" aria-hidden="true"></span>${esc(mm.nomeBreve ?? mm.nome)} <span class="and-legenda__ore">${esc(fmtDurata(x))}</span></li>`;
  }).join('');
  const fila = giorniDiFila();
  $('#andamento-nota').textContent = `${fmtDurata(fatte)} su ${fmtDurata(dispFinora)} finora`;
  box.innerHTML = `
    <div class="and-settimana" role="img" aria-label="Ore studiate ogni giorno di questa settimana rispetto a quelle disponibili">${colonne}</div>
    <div class="and-dati">
      <p class="and-dato"><span class="and-dato__num">${esc(fmtDurata(fatte))}</span><span>studiate questa settimana, su ${esc(fmtDurata(dispSett))} disponibili</span></p>
      <p class="and-dato"><span class="and-dato__num">${fila}</span><span>${fila === 1 ? 'giorno' : 'giorni'} di fila con le ore del piano fatte</span></p>
    </div>
    ${perMateria.size ? `<div class="vista__barra">${barra}</div><ul class="and-legenda">${legenda}</ul>` : '<p class="vista__nota">Spunta le materie o scrivi le ore che fai: qui vedrai come vanno le settimane.</p>'}`;
}

/** Sessione conclusa vista dall'archivio: al posto di "Oggi", un riepilogo di com'è andata. */
function renderRiepilogoSessione() {
  $('#h-oggi').textContent = 'Riepilogo';
  const perMateria = new Map([...app.materie.keys()].map((id) => [id, { minuti: 0, giorni: new Set() }]));
  const giorni = new Set();
  let minuti = 0;
  for (const [k, min] of Object.entries(app.locale.ore ?? {})) {
    const [d, id] = k.split('|');
    const r = perMateria.get(id);
    if (!r || !min) continue;
    r.minuti += min;
    r.giorni.add(d);
    giorni.add(d);
    minuti += min;
  }
  $('#oggi-riepilogo').textContent = 'Sessione conclusa';
  const righe = [...app.materie.values()].map((m) => {
    const r = perMateria.get(m.id);
    const st = statMateria(m);
    const appelli = appelliDi(m);
    const unita = m.unita ?? 'argomenti';
    return `
      <li class="riepilogo__materia" style="--c:${esc(m.colore)}">
        <span class="riepilogo__nome">${esc(m.nomeBreve ?? m.nome)}</span>
        <span class="riepilogo__dati">${r.minuti ? `${esc(fmtDurata(r.minuti))} studiate` : 'nessuna ora registrata'} · ${st.argomentiFatti}/${st.argomenti.length} ${esc(unita)}${appelli.length ? ` · ${appelli.length > 1 ? 'appelli' : 'esame'} ${appelli.map((d) => esc(dataCorta(d))).join(', ')}` : ''}</span>
      </li>`;
  }).join('');
  $('#oggi-contenuto').innerHTML = `
    <div class="riepilogo">
      <p class="riepilogo__totale"><span class="riepilogo__numero">${esc(fmtDurata(minuti))}</span> di studio registrate in ${giorni.size} ${giorni.size === 1 ? 'giorno' : 'giorni'}</p>
      <ul class="riepilogo__lista">${righe}</ul>
      <p class="suggerimento">Le ore sono quelle spuntate giorno per giorno; gli argomenti completati sono quelli segnati nell'Avanzamento.</p>
    </div>`;
}

function renderOggi() {
  if (app.archivio && app.oggi > app.fine) {
    renderRiepilogoSessione();
    return;
  }
  const info = infoGiorno(app.oggi);
  const box = $('#oggi-contenuto');
  const parti = [];

  for (const m of info.orali) {
    parti.push(`<div class="giorno-esame" style="--c:${esc(m.colore)}"><strong>Oggi c'è l'orale di ${esc(m.nome)}.</strong><span>In bocca al lupo!</span></div>`);
  }
  for (const m of info.esami) {
    const appelli = appelliDi(m);
    const cosa = appelli.length > 1 ? `il ${appelli.indexOf(app.oggi) + 1}° appello` : "l'esame";
    parti.push(`<div class="giorno-esame" style="--c:${esc(m.colore)}"><strong>Oggi c'è ${cosa} di ${esc(m.nome)}.</strong><span>${esc(m.esame.tipo ?? '')} · In bocca al lupo!</span></div>`);
  }

  if (info.sessioni.length) {
    parti.push(`<ul class="sessioni">${info.sessioni.map(htmlQuota).join('')}</ul>`);
    // Giorni di ripasso: un quiz sugli argomenti in cui sbagli di più, per le materie che hanno i quiz.
    const ripassi = info.sessioni.filter((q) => q.blocchi?.some((b) => b.fase !== 'studio') && !fattaQ(q))
      .flatMap((q) => quizDellaMateria(q.materia).map((z) => ({ z, m: app.materie.get(q.materia) })));
    if (ripassi.length && !app.archivio) {
      parti.push(`<p class="quota__deboli">${ICONE.info}<span>Ripasso: ${ripassi.map(({ z, m }) => `<a href="${esc(urlSessione(app.indice, app.sessione.id, 'quiz.html'))}#${esc(z.banca)}/deboli" style="--c:${esc(m.colore)}">quiz sui punti deboli di ${esc(z.etichetta || m.nomeBreve || m.nome)} →</a>`).join(' · ')}</span></p>`);
    }
    parti.push(htmlAggiungiOre(app.oggi));
    parti.push('<p class="suggerimento quota__aiuto">Dentro le ore scegli tu cosa studiare. Spunta la materia quando hai fatto le ore, o tocca la durata per scrivere quanto hai studiato davvero: il resto del piano si adatta.</p>');
    if (info.fatte.length === info.sessioni.length) {
      parti.push('<p class="complimenti">Tutto fatto per oggi.</p>');
    }
  } else {
    let msg;
    if (info.tipo === 'non-disponibile') msg = `Oggi non sei disponibile${info.disp.nota ? ` (${esc(info.disp.nota)})` : ''}.`;
    else if (info.tipo === 'saltato') msg = 'Hai saltato questo giorno: le ore sono state spostate.';
    else if (info.esami.length) msg = '';
    else if (app.oggi < app.inizio) msg = `Il piano inizia ${esc(dataLunga(app.inizio).toLowerCase())}.`;
    else if (app.oggi > app.fine) msg = 'La sessione d\'esami è conclusa.';
    else msg = 'Niente in programma oggi: giorno libero.';
    if (msg) parti.push(`<p class="vuoto">${msg}</p>`);
    if (app.oggi >= app.inizio && app.oggi <= app.fine) parti.push(htmlAggiungiOre(app.oggi));

    const prossimo = prossimoGiornoDiStudio(app.oggi);
    if (prossimo && !(info.esami.length && diffDays(app.oggi, prossimo) > 1)) {
      const pi = infoGiorno(prossimo);
      parti.push(`
        <div class="prossimo">
          <p class="prossimo__titolo">Prossimo giorno di studio · ${esc(dataLunga(prossimo).toLowerCase())}</p>
          ${htmlVistaGiorno(pi)}
        </div>`);
    }
  }

  const azioni = htmlAzioniGiorno(info);
  if (azioni) parti.push(azioni);

  box.innerHTML = parti.join('');
  aggiornaRiepiloghi();
}

function prossimoGiornoDiStudio(da) {
  for (let d = addDays(da, 1); d <= app.fine; d = addDays(d, 1)) {
    if (sessioniDel(d).length) return d;
  }
  return null;
}

function aggiornaRiepiloghi() {
  const info = infoGiorno(app.oggi);
  $('#oggi-riepilogo').textContent = htmlRiepilogoGiorno(info);
  for (const el of $$('[data-riepilogo]')) {
    el.textContent = htmlRiepilogoGiorno(infoGiorno(el.dataset.riepilogo));
  }
}

function renderSettimana(opzioni) {
  conFocus(() => renderSettimanaSubito(opzioni));
}

function renderSettimanaSubito({ conDettaglio = true } = {}) {
  const lun = app.settimana;
  const dom = addDays(lun, 6);
  const stessoMese = parseISO(lun).getUTCMonth() === parseISO(dom).getUTCMonth();
  const testo = stessoMese
    ? `${fmtData(lun, { day: 'numeric' })} – ${fmtData(dom, { day: 'numeric', month: 'long', year: 'numeric' })}`
    : `${fmtData(lun, { day: 'numeric', month: 'short' })} – ${fmtData(dom, { day: 'numeric', month: 'short', year: 'numeric' })}`;
  const settCorrente = lunediDi(app.oggi) === lun;
  $('#sett-intervallo').textContent = settCorrente ? testo : `${testo}`;
  $('#h-settimana').textContent = settCorrente ? 'Questa settimana'
    : lun > app.oggi && diffDays(lunediDi(app.oggi), lun) === 7 ? 'Prossima settimana'
      : lun < app.oggi && diffDays(lun, lunediDi(app.oggi)) === 7 ? 'Settimana scorsa' : 'Settimana';
  $('#sett-oggi').hidden = settCorrente;

  const celle = [];
  for (let i = 0; i < 7; i++) {
    const d = addDays(lun, i);
    const info = infoGiorno(d);
    const classi = ['g', `g--${info.tipo}`];
    if (d === app.oggi) classi.push('g--oggi');
    if (d === app.selezionato) classi.push('g--sel');
    if (d < app.oggi) classi.push('g--passato');
    if (info.sessioni.length && info.fatte.length === info.sessioni.length) classi.push('g--completo');

    const perMateria = new Map();
    for (const b of info.sessioni) perMateria.set(b.materia, (perMateria.get(b.materia) ?? 0) + b.durata);
    const segmenti = [...perMateria].map(([mid, min]) =>
      `<i style="--c:${esc(app.materie.get(mid).colore)};flex-grow:${min}"></i>`).join('');

    let nota = '';
    let stileEsame = '';
    if (info.esami.length || info.orali.length) {
      nota = info.esami.length ? 'Esame' : 'Orale';
      stileEsame = ` style="--c:${esc((info.esami[0] ?? info.orali[0]).colore)}"`;
    } else if (info.tipo === 'non-disponibile' || info.tipo === 'saltato') nota = '—';
    else if (info.minuti && info.fatte.length === info.sessioni.length) nota = '✓ fatto';
    else if (info.minuti) nota = fmtDurataBreve(info.minuti);
    else if (info.tipo === 'libero') nota = 'libero';

    const etichetta = [
      dataLunga(d),
      info.esami.length ? `esame di ${info.esami.map((m) => m.nomeBreve ?? m.nome).join(', ')}` : '',
      info.sessioni.length ? `${info.sessioni.length} sessioni, ${fmtDurata(info.minuti)}` : '',
      info.tipo === 'non-disponibile' ? 'non disponibile' : '',
      info.tipo === 'saltato' ? 'saltato' : '',
      info.tipo === 'libero' ? 'giorno libero' : '',
    ].filter(Boolean).join(', ');

    celle.push(`
      <button class="${classi.join(' ')}" type="button" data-giorno="${esc(d)}" aria-pressed="${d === app.selezionato}" aria-label="${esc(etichetta)}"${stileEsame}>
        <span class="g__sett">${GIORNI_INIZIALI[i]}</span>
        <span class="g__num">${parseISO(d).getUTCDate()}</span>
        <span class="g__barra">${segmenti}</span>
        <span class="g__nota">${nota}</span>
      </button>`);
  }
  $('#settimana').innerHTML = celle.join('');
  if (conDettaglio) renderDettaglioSettimana();
}

function renderDettaglioSettimana() {
  const box = $('#sett-dettaglio');
  const d = app.selezionato;
  if (!d || d < app.settimana || d > addDays(app.settimana, 6)) {
    box.innerHTML = '<p class="suggerimento">Tocca un giorno per vederne il dettaglio.</p>';
    return;
  }
  box.innerHTML = `
    <div class="dettaglio">
      <div class="dettaglio__testa">
        <h3>${esc(d === app.oggi ? `Oggi, ${dataLunga(d).toLowerCase()}` : dataLunga(d))}</h3>
        <button class="icona-btn icona-btn--piccolo" type="button" data-azione="chiudi-dettaglio" aria-label="Chiudi dettaglio">${ICONE.chiudi}</button>
      </div>
      ${htmlDettaglioGiorno(d)}
    </div>`;
}

function renderAvanzamento() {
  const materie = [...app.materie.values()];
  let tot = 0;
  let fattiMin = 0;
  const html = materie.map((m) => {
    const st = statMateria(m);
    tot += st.tot;
    fattiMin += st.fattiMin;
    const aperto = app.aperti.has(m.id);
    const unita = m.unita ?? 'argomenti';
    const parti = st.parti.length > 1
      ? `<span class="mat__parti">${st.parti.map((p) => `${esc(p.nome)} ${p.fatti}/${p.totale}`).join(' · ')}</span>` : '';

    const gruppi = new Map();
    for (const x of st.argomenti) {
      const p = x.a.parte ?? '';
      if (!gruppi.has(p)) gruppi.set(p, []);
      gruppi.get(p).push(x);
    }
    const lista = [...gruppi].map(([parte, voci]) => `
      ${parte && gruppi.size > 1 ? `<li class="argomenti__parte">${esc(parte)}</li>` : ''}
      ${voci.map((x) => {
        const noto = app.locale.fatti[chiaveArg(m.id, x.a.id)] === 'noto';
        const stato = noto ? 'noto' : x.fatto ? 'fatto' : x.inCorso ? 'in-corso' : 'da-fare';
        // Solo la stima delle ore: l'Avanzamento non è legato al calendario.
        let meta = `circa ${fmtDurata(x.minuti)}`;
        if (x.fatto) meta = 'fatto';
        if (noto) meta = 'lo sai già · fuori dal piano';
        const inArrivo = x.a.disponibileDal && x.a.disponibileDal > app.oggi;
        const bottoneNoto = app.archivio || (x.fatto && !noto) || x.a.fatto ? ''
          : `<button class="arg__noto" type="button" data-azione="noto" data-materia="${esc(m.id)}" data-argomento="${esc(x.a.id)}">${noto ? 'Rimetti nel piano' : 'Lo so già'}</button>`;
        return `
          <li class="argomenti__voce">
            <button class="arg arg--${stato}" type="button" data-azione="argomento" data-materia="${esc(m.id)}" data-argomento="${esc(x.a.id)}" aria-pressed="${x.fatto}"${app.archivio || noto ? ' disabled' : ''}>
              <span class="arg__stato" aria-hidden="true">${x.fatto ? ICONE.spunta : ''}</span>
              <span class="arg__titolo">${esc(x.a.titolo)}${inArrivo ? ` <span class="arg__arrivo">disponibile dal ${esc(dataCorta(x.a.disponibileDal))}</span>` : ''}</span>
              <span class="arg__meta">${esc(meta)}</span>
            </button>
            ${bottoneNoto}
          </li>`;
      }).join('')}`).join('');

    return `
      <details class="mat" style="--c:${esc(m.colore)}" data-materia="${esc(m.id)}"${aperto ? ' open' : ''}>
        <summary class="mat__testa">
          <span class="mat__riga">
            <span class="mat__nome"><span class="pallino" aria-hidden="true"></span>${esc(m.nomeBreve ?? m.nome)}</span>
            <span class="mat__conto"><strong>${st.argomentiFatti}</strong>/${st.argomenti.length} ${esc(unita)}</span>
          </span>
          <span class="barra" role="progressbar" aria-label="Avanzamento ${esc(m.nomeBreve ?? m.nome)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${st.perc}"><i style="width:${st.perc}%"></i></span>
          <span class="mat__ore">
            <span class="mat__ore-barra" aria-hidden="true"><i style="width:${Math.min(100, Math.round((oreStudiate(m.id) / Math.max(1, st.stimate)) * 100))}%"></i></span>
            <span class="mat__ore-testo">${esc(fmtDurata(oreStudiate(m.id)))} studiate su circa ${esc(fmtDurata(st.stimate))}</span>
          </span>
          <span class="mat__riga mat__riga--sotto">
            <span>${st.perc}% degli argomenti</span>
            <span class="mat__apri">${aperto ? 'Chiudi' : 'Argomenti'}</span>
          </span>
          ${parti}
        </summary>
        ${quizDellaMateria(m.id).map((q) => `<a class="mat__quiz" href="${esc(urlSessione(app.indice, app.sessione.id, 'quiz.html'))}#${esc(q.banca)}">Fai un quiz${q.etichetta ? ` di ${esc(q.etichetta)}` : ''} →</a>`).join('')}
        <p class="mat__aiuto">Tocca un argomento quando l'hai finito: serve solo a te per tenere traccia, il piano non cambia. Con «Lo so già» invece l'argomento esce dal piano e le sue ore vanno ad altro.</p>
        <ul class="argomenti">${lista}</ul>
      </details>`;
  }).join('');

  $('#avanzamento').innerHTML = html;
  const perc = tot ? Math.round((fattiMin / tot) * 100) : 0;
  $('#avanzamento-totale').textContent = `${perc}% complessivo`;
}

function renderMetodo() {
  const box = $('#metodo');
  const strategia = app.piano.strategia ?? {};
  const materie = [...app.materie.values()].filter((m) => m.metodo?.length);
  if (!strategia.fasi?.length && !materie.length) {
    box.closest('.sezione').hidden = true;
    return;
  }

  // La fase in corso è l'ultima il cui periodo è già iniziato (la data d'inizio si ricava dal testo "1 – 22 dicembre").
  const fasi = strategia.fasi ?? [];
  const inizi = fasi.map((f) => inizioPeriodo(f.periodo));
  let attuale = -1;
  inizi.forEach((d, k) => { if (d && d <= app.oggi) attuale = k; });

  const htmlFasi = fasi.length ? `
    <ol class="fasi">
      ${fasi.map((f, k) => `
        <li class="fase${k === attuale ? ' fase--attuale' : ''}${k < attuale ? ' fase--passata' : ''}">
          <p class="fase__periodo">${esc(f.periodo)}</p>
          <p class="fase__titolo">${esc(f.titolo)}</p>
          <p class="fase__testo">${esc(f.testo)}</p>
        </li>`).join('')}
    </ol>` : '';

  const htmlConsigli = strategia.consigli?.length ? `
    <ul class="consigli">
      <li class="consigli__titolo">Ogni giorno</li>
      ${strategia.consigli.map((c) => `<li>${esc(c)}</li>`).join('')}
    </ul>` : '';

  const htmlMaterie = materie.map((m) => `
    <details class="met" style="--c:${esc(m.colore)}" data-metodo="${esc(m.id)}"${app.metodiAperti?.has(m.id) ? ' open' : ''}>
      <summary>
        <span class="met__nome"><span class="pallino" aria-hidden="true"></span>${esc(m.nomeBreve ?? m.nome)}</span>
        ${m.fonte ? `<span class="met__fonte">${esc(m.fonte)}</span>` : ''}
      </summary>
      <ul>${m.metodo.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    </details>`).join('');

  // In vista solo la fase in corso (e la prossima, in una riga); il resto si apre quando serve.
  const ora = fasi[attuale] ?? fasi[0];
  const dopo = fasi[(attuale < 0 ? 0 : attuale) + 1];
  const htmlOra = ora ? `
    <div class="fase-ora">
      <p class="fase-ora__periodo">${attuale >= 0 ? 'Ora' : 'Si comincia'} · ${esc(ora.periodo)}</p>
      <p class="fase-ora__titolo">${esc(ora.titolo)}</p>
      <p class="fase-ora__testo">${esc(ora.testo)}</p>
      ${dopo ? `<p class="fase-ora__dopo">Poi, ${esc(dopo.periodo)}: <strong>${esc(dopo.titolo)}</strong></p>` : ''}
    </div>` : '';

  box.innerHTML = `
    ${htmlOra}
    <details class="metodo-altro"${app.metodoAperto ? ' open' : ''}>
      <summary><span>Tutte le fasi, i consigli e il metodo per materia</span></summary>
      <div class="metodo-altro__corpo">
        <div>${htmlFasi}</div>
        <div class="metodi">${htmlMaterie}${htmlConsigli}</div>
      </div>
    </details>`;
}

const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];

/** Ricava la data d'inizio da testi come "1 – 22 dicembre", "26 dicembre – 4 gennaio", "8 gennaio". */
function inizioPeriodo(testo) {
  const parole = String(testo).toLowerCase().match(/\d+|[a-zà-ù]+/g) ?? [];
  const giorno = Number(parole.find((x) => /^\d+$/.test(x)));
  const mese = MESI.indexOf(parole.find((x) => MESI.includes(x)));
  if (!giorno || mese < 0) return null;
  // Anno: quello della data d'inizio del piano, +1 se il mese è prima del mese d'inizio.
  const inizio = parseISO(app.inizio);
  const anno = inizio.getUTCFullYear() + (mese < inizio.getUTCMonth() ? 1 : 0);
  return `${anno}-${String(mese + 1).padStart(2, '0')}-${String(giorno).padStart(2, '0')}`;
}

function renderLegenda() {
  const materie = [...app.materie.values()].map((m) =>
    `<span class="legenda__voce"><span class="pallino" style="--c:${esc(m.colore)}"></span>${esc(m.nomeBreve ?? m.nome)}</span>`).join('');
  $('#legenda').innerHTML = `
    <div class="legenda__riga">${materie}</div>
    <div class="legenda__riga legenda__riga--simboli">
      <span class="legenda__voce"><span class="simbolo simbolo--studio"></span>Studio</span>
      <span class="legenda__voce"><span class="simbolo simbolo--ripasso"></span>Ripasso</span>
      <span class="legenda__voce"><span class="simbolo simbolo--esame"></span>Esame</span>
      <span class="legenda__voce"><span class="simbolo simbolo--libero"></span>Libero</span>
      <span class="legenda__voce"><span class="simbolo simbolo--off"></span>Non disponibile</span>
    </div>`;
}

function renderCalendario() {
  const primo = minISO(app.inizio, app.oggi);
  const da = (() => { const d = parseISO(primo); d.setUTCDate(1); return d.toISOString().slice(0, 10); })();
  const mesi = [];
  for (let m = da; m <= app.fine; ) {
    mesi.push(m);
    const d = parseISO(m);
    d.setUTCMonth(d.getUTCMonth() + 1);
    m = d.toISOString().slice(0, 10);
  }

  const html = mesi.map((inizioMese) => {
    const d0 = parseISO(inizioMese);
    const anno = d0.getUTCFullYear();
    const mese = d0.getUTCMonth();
    const giorniMese = new Date(Date.UTC(anno, mese + 1, 0)).getUTCDate();
    const vuoti = weekday(inizioMese);
    const celle = [];
    for (let i = 0; i < vuoti; i++) celle.push('<span class="c c--vuota" aria-hidden="true"></span>');
    for (let g = 1; g <= giorniMese; g++) {
      const d = addDays(inizioMese, g - 1);
      const info = infoGiorno(d);
      const classi = ['c', `c--${info.tipo}`];
      if (d === app.oggi) classi.push('c--oggi');
      if (d < app.oggi) classi.push('c--passato');
      if (info.sessioni.length && info.fatte.length === info.sessioni.length) classi.push('c--completo');
      const fuori = d < app.inizio && !info.sessioni.length || d > app.fine;
      if (fuori) classi.push('c--fuori');
      let stile = '';
      let segno = '';
      if (info.esami.length || info.orali.length) {
        stile = ` style="--c:${esc((info.esami[0] ?? info.orali[0]).colore)}"`;
        segno = `<span class="c__esame">${info.esami.length ? 'esame' : 'orale'}</span>`;
      } else {
        const punti = info.sessioni.map((b) => {
          const m = app.materie.get(b.materia);
          return `<i class="${b.fase === 'ripasso' ? 'r' : ''}${fattaQ(b) ? ' f' : ''}" style="--c:${esc(m.colore)}"></i>`;
        }).join('');
        segno = punti ? `<span class="c__punti">${punti}</span>` : '';
      }
      const etichetta = [
        dataLunga(d),
        info.esami.length ? `esame di ${info.esami.map((m) => m.nomeBreve ?? m.nome).join(', ')}` : '',
        info.sessioni.length ? `${info.sessioni.length} sessioni` : '',
        info.tipo === 'ripasso' ? 'ripasso' : '',
        info.tipo === 'libero' ? 'giorno libero' : '',
        info.tipo === 'non-disponibile' ? 'non disponibile' : '',
        info.tipo === 'saltato' ? 'saltato' : '',
      ].filter(Boolean).join(', ');
      if (fuori) {
        celle.push(`<span class="${classi.join(' ')}" aria-hidden="true"><span class="c__num">${g}</span></span>`);
      } else {
        celle.push(`<button class="${classi.join(' ')}" type="button" data-giorno="${esc(d)}" aria-label="${esc(etichetta)}"${stile}><span class="c__num">${g}</span>${segno}</button>`);
      }
    }
    return `
      <div class="mese">
        <h3 class="mese__titolo">${esc(meseAnno(inizioMese))}</h3>
        <div class="mese__griglia">
          ${GIORNI_INIZIALI.map((x) => `<span class="mese__sett" aria-hidden="true">${x}</span>`).join('')}
          ${celle.join('')}
        </div>
      </div>`;
  }).join('');

  $('#calendario').innerHTML = html;
}

function renderPiede() {
  const snap = app.locale.snapshot;
  const calcolato = snap?.calcolatoIl ? new Date(snap.calcolatoIl) : null;
  const quando = calcolato
    ? new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }).format(calcolato)
    : '—';
  $('#piede').innerHTML = `
    <p>Piano calcolato il ${esc(quando)}. ${app.sync?.info().email
    ? `I progressi si sincronizzano con il tuo account (${esc(app.sync.info().email)}).`
    : `I progressi sono salvati in questo browser: per vederli anche su un altro dispositivo <button class="link-btn" type="button" data-azione="apri-impostazioni">accedi o esporta</button>.`}${app.sync?.info().stato === 'errore'
    ? ` <span class="piede__errore">Sincronizzazione non riuscita (${esc(app.sync.info().errore)}): riprovo tra poco.</span>` : ''}</p>`;
}

/**
 * Esegue un ridisegno conservando il focus della tastiera: se l'elemento
 * attivo viene sostituito, si rimette il focus sul suo equivalente nuovo.
 */
function conFocus(fn) {
  const a = document.activeElement;
  let sel = null;
  if (a && a !== document.body) {
    const contenitore = a.closest('[id]');
    const dove = contenitore ? `#${CSS.escape(contenitore.id)} ` : '';
    for (const attr of ['blocchi', 'giorno', 'argomento', 'azione', 'metodo']) {
      const v = a.dataset?.[attr];
      if (v !== undefined) {
        const nome = attr.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
        sel = `${dove}[data-${nome}="${CSS.escape(v)}"]`;
        if (a.dataset.materia) sel += `[data-materia="${CSS.escape(a.dataset.materia)}"]`;
        break;
      }
    }
  }
  fn();
  if (sel && !document.activeElement?.isConnected) {
    document.querySelector(sel)?.focus({ preventScroll: true });
  } else if (sel && document.activeElement === document.body) {
    document.querySelector(sel)?.focus({ preventScroll: true });
  }
}

function renderTutto() {
  conFocus(renderTuttoSubito);
}

function renderTuttoSubito() {
  renderTestata();
  renderAvvisi();
  renderEsami();
  renderOggi();
  renderSettimana();
  renderAndamento();
  renderAvanzamento();
  renderMetodo();
  renderLegenda();
  renderCalendario();
  renderPiede();
  const dlg = $('#dialogo-giorno');
  if (dlg.open && dlg.dataset.giorno) riempiDialogoGiorno(dlg.dataset.giorno);
}

/** Dopo una spunta: aggiorna tutto tranne le liste in cui si è appena cliccato (per non perdere il focus). */
function aggiornaDopoSpunta() {
  for (const input of $$('input[data-ore]')) {
    const ok = !!app.locale.ore?.[input.dataset.ore];
    input.checked = ok;
    input.closest('.sessione')?.classList.toggle('sessione--fatta', ok);
  }
  renderAvvisi();
  renderEsami();
  renderAvanzamento();
  renderCalendario();
  // Settimana: ridisegno solo le celle, il dettaglio resta com'è (checkbox già sincronizzate sopra).
  renderSettimana();
  renderAndamento();
  aggiornaRiepiloghi();
  const tuttoFatto = $('#oggi-contenuto .complimenti');
  const info = infoGiorno(app.oggi);
  const completo = info.sessioni.length && info.fatte.length === info.sessioni.length;
  if (completo && !tuttoFatto) {
    $('#oggi-contenuto .quota__aiuto')?.insertAdjacentHTML('beforebegin', '<p class="complimenti">Tutto fatto per oggi.</p>');
  } else if (!completo && tuttoFatto) {
    tuttoFatto.remove();
  }
}

/* =========================================================================
   Dialoghi
   ========================================================================= */

function apriDialogo(dlg) {
  if (dlg.open) return;
  if (typeof dlg.showModal === 'function') dlg.showModal();
  else dlg.setAttribute('open', '');
  document.documentElement.classList.add('bloccato');
}

function chiudiDialogo(dlg) {
  if (!dlg.open) return;
  dlg.classList.add('in-chiusura');
  const fine = () => {
    dlg.classList.remove('in-chiusura');
    if (typeof dlg.close === 'function') dlg.close();
    else dlg.removeAttribute('open');
  };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) fine();
  else setTimeout(fine, 160);
}

function riempiDialogoGiorno(data) {
  const dlg = $('#dialogo-giorno');
  dlg.dataset.giorno = data;
  $('#dg-titolo').textContent = data === app.oggi ? `Oggi, ${dataLunga(data).toLowerCase()}` : dataLunga(data);
  $('#dg-corpo').innerHTML = htmlDettaglioGiorno(data);
}

function apriGiorno(data) {
  riempiDialogoGiorno(data);
  apriDialogo($('#dialogo-giorno'));
}

function htmlSync() {
  const sync = app.sync;
  if (!sync) {
    return `
    <section class="imp">
      <h3>Sincronizzazione</h3>
      <p class="imp__testo">Non ancora configurata: manca l'indirizzo del database Neon in <code>sessioni/indice.json</code>.</p>
    </section>`;
  }
  const i = sync.info();
  const ultima = i.ultima
    ? new Intl.DateTimeFormat('it-IT', { hour: '2-digit', minute: '2-digit' }).format(i.ultima) : null;
  let corpo;
  if (i.stato === 'caricamento') {
    corpo = '<p class="imp__testo">Collegamento a Neon…</p>';
  } else if (i.stato === 'collegato' || i.stato === 'in-corso' || (i.stato === 'errore' && i.email)) {
    corpo = `
      <p class="imp__testo">Collegato come <strong>${esc(i.email ?? '')}</strong>. ${i.stato === 'in-corso' ? 'Sincronizzazione in corso…' : ultima ? `Ultima sincronizzazione alle ${esc(ultima)}.` : ''}</p>
      ${i.stato === 'errore' ? `<p class="imp__testo imp__errore">${esc(i.errore)}</p>` : ''}
      <div class="azioni">
        <button class="btn btn--secondario" type="button" data-azione="sync-ora">${ICONE.ricalcola}<span>Sincronizza ora</span></button>
        <button class="btn btn--secondario" type="button" data-azione="sync-esci">Esci</button>
      </div>`;
  } else {
    corpo = `
      <p class="imp__testo">Accedi con lo stesso account su telefono e computer: spunte e giorni saltati restano allineati da soli.</p>
      ${i.stato === 'errore' ? `<p class="imp__testo imp__errore">${esc(i.errore)}</p>` : ''}
      <form class="accesso" data-form="sync" autocomplete="on">
        <label class="campo"><span class="campo__etichetta">Email</span>
          <input type="email" name="email" autocomplete="username" required inputmode="email"></label>
        <label class="campo"><span class="campo__etichetta">Password</span>
          <input type="password" name="password" autocomplete="current-password" required minlength="8"></label>
        <div class="azioni">
          <button class="btn btn--primario" type="submit" data-modo="accedi">Accedi</button>
          <button class="btn btn--secondario" type="submit" data-modo="registrati">Crea account</button>
        </div>
      </form>`;
  }
  return `
    <section class="imp" id="imp-sync">
      <h3>Sincronizzazione</h3>
      ${corpo}
    </section>`;
}

function renderImpostazioni() {
  const tema = app.locale.tema;
  const saltati = [...app.locale.saltati].sort();
  const puoCondividere = typeof navigator.canShare === 'function'
    && navigator.canShare({ files: [new File(['{}'], 'x.json', { type: 'application/json' })] });

  $('#di-corpo').innerHTML = `
    <section class="imp">
      <h3>Aspetto</h3>
      <div class="segmenti" role="radiogroup" aria-label="Tema">
        ${TEMI.map((t) => `<button type="button" role="radio" aria-checked="${t === tema}" data-azione="tema" data-tema="${t}">${t === 'light' ? ICONE.sole : t === 'dark' ? ICONE.luna : ICONE.auto}<span>${maiuscola(NOMI_TEMA[t])}</span></button>`).join('')}
      </div>
    </section>

    ${htmlSessioni()}

    ${htmlSync()}

    <section class="imp">
      <h3>Progressi su più dispositivi</h3>
      <p class="imp__testo">${app.sync?.info().stato === 'collegato' || app.sync?.info().stato === 'in-corso'
    ? 'Con la sincronizzazione attiva non serve, ma puoi comunque salvare una copia dei progressi.'
    : 'Senza sincronizzazione le spunte e i giorni saltati restano solo in questo browser. Per portarli su un altro dispositivo, esportali qui e importali là: l\'importazione <strong>unisce</strong> i progressi.'}</p>
      <div class="azioni azioni--griglia">
        <button class="btn btn--secondario" type="button" data-azione="esporta-file">${ICONE.scarica}<span>Scarica file</span></button>
        <button class="btn btn--secondario" type="button" data-azione="copia-codice">${ICONE.copia}<span>Copia codice</span></button>
        ${puoCondividere ? `<button class="btn btn--secondario" type="button" data-azione="condividi">${ICONE.condividi}<span>Condividi</span></button>` : ''}
        ${app.archivio ? '' : `<label class="btn btn--secondario">${ICONE.carica}<span>Importa file</span><input type="file" accept="application/json,.json,.txt" data-azione="importa-file" hidden></label>`}
      </div>
      ${app.archivio ? '' : `<label class="campo">
        <span class="campo__etichetta">Oppure incolla qui un codice</span>
        <textarea id="codice-import" rows="3" spellcheck="false" autocomplete="off" placeholder="PS1…"></textarea>
      </label>
      <div class="azioni"><button class="btn btn--primario" type="button" data-azione="importa-codice">Importa codice</button></div>`}
    </section>

    ${app.archivio ? '' : `<section class="imp">
      <h3>Piano</h3>
      <p class="imp__testo">Se sei rimasto indietro, ridistribuisci il lavoro che manca a partire da oggi. Le sessioni già fatte non si spostano.</p>
      <div class="azioni"><button class="btn btn--secondario" type="button" data-azione="ricalcola">${ICONE.ricalcola}<span>Ricalcola da oggi</span></button></div>
      ${saltati.length ? `
        <p class="imp__testo">Giorni saltati:</p>
        <ul class="saltati">
          ${saltati.map((d) => `<li><span>${esc(dataLunga(d))}</span>${d >= app.oggi ? `<button class="testo-btn" type="button" data-azione="ripristina" data-giorno="${esc(d)}">Ripristina</button>` : ''}</li>`).join('')}
        </ul>` : ''}
    </section>

    <section class="imp imp--pericolo">
      <h3>Dati</h3>
      <p class="imp__testo">Cancella tutte le spunte e i giorni saltati di questa sessione salvati in questo browser.</p>
      <div class="azioni"><button class="btn btn--pericolo" type="button" data-azione="azzera">Azzera progressi</button></div>
    </section>`}`;
}

/** Elenco delle sessioni (dall'indice): l'attiva e quelle in archivio. */
function htmlSessioni() {
  const lista = app.indice?.sessioni ?? [];
  if (lista.length < 2) return '';
  return `
    <section class="imp" id="imp-sessioni">
      <h3>Sessione</h3>
      <ul class="sessioni-lista">
        ${[...lista].reverse().map((x) => {
    const corrente = x.id === app.sessione.id;
    const stato = x.id === app.indice.attiva ? 'in corso' : 'archivio';
    return `<li><a class="sessioni-lista__voce" href="${esc(urlSessione(app.indice, x.id))}"${corrente ? ' aria-current="page"' : ''}><span>${esc(x.titolo ?? x.id)}</span><span class="sessioni-lista__stato">${corrente ? 'aperta · ' : ''}${stato}</span></a></li>`;
  }).join('')}
      </ul>
    </section>`;
}

/** Banche di quiz collegate a una materia della sessione (campo `quiz` del file sessione). */
function quizDellaMateria(id) {
  return (Array.isArray(app.piano?.quiz) ? app.piano.quiz : [])
    .filter((q) => q && q.materia === id && typeof q.banca === 'string');
}

/* =========================================================================
   Esporta / importa
   ========================================================================= */

function datiExport() {
  return {
    app: 'piano-studi',
    versione: VERSIONE_EXPORT,
    sessione: app.sessione?.id ?? null,
    esportatoIl: new Date().toISOString(),
    fatti: app.locale.fatti,
    ore: app.locale.ore ?? {},
    esiti: app.locale.esiti ?? {},
    saltati: app.locale.saltati,
    modifiche: app.locale.modifiche ?? {},
    snapshot: app.locale.snapshot,
  };
}

async function comprimi(testo) {
  const dati = new TextEncoder().encode(testo);
  if (typeof CompressionStream === 'function') {
    try {
      const stream = new Blob([dati]).stream().pipeThrough(new CompressionStream('deflate-raw'));
      const buf = new Uint8Array(await new Response(stream).arrayBuffer());
      return `PS1z.${base64url(buf)}`;
    } catch { /* si ripiega sul formato non compresso */ }
  }
  return `PS1j.${base64url(dati)}`;
}

async function decomprimi(codice) {
  const pulito = codice.replace(/\s+/g, '');
  const [testa, corpo] = [pulito.slice(0, 5), pulito.slice(5)];
  if (testa === 'PS1j.') return new TextDecoder().decode(daBase64url(corpo));
  if (testa === 'PS1z.') {
    if (typeof DecompressionStream !== 'function') throw new Error('Questo browser non sa leggere codici compressi: usa il file.');
    const stream = new Blob([daBase64url(corpo)]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    // Un codice troppo grande (o costruito apposta) non deve bloccare la pagina.
    const lettore = stream.getReader();
    const parti = [];
    let totale = 0;
    for (;;) {
      const { done, value } = await lettore.read();
      if (done) break;
      totale += value.length;
      if (totale > MAX_IMPORTAZIONE) {
        await lettore.cancel();
        throw new Error('Il codice è troppo grande per essere un file di progressi.');
      }
      parti.push(value);
    }
    return new TextDecoder().decode(await new Blob(parti).arrayBuffer());
  }
  if (pulito.startsWith('{')) return pulito;
  throw new Error('Codice non riconosciuto.');
}

function base64url(bytes) {
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function daBase64url(s) {
  const b = atob(s.replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(b, (c) => c.charCodeAt(0));
}

function nomeFileExport() {
  return `piano-studi-progressi-${app.sessione?.id ? `${app.sessione.id}-` : ''}${app.oggi}.json`;
}

function importa(testo) {
  let dati;
  try { dati = JSON.parse(testo.replace(/^\uFEFF/, '').trim()); } catch { throw new Error('Il contenuto non è valido.'); }
  if (dati?.app !== 'piano-studi' || typeof dati.fatti !== 'object') throw new Error('Questo non sembra un file di progressi del piano.');
  if (dati.sessione && dati.sessione !== app.sessione.id) throw new Error('Questi progressi sono di un\'altra sessione: aprila dalle Impostazioni e importali lì.');

  const prima = copiaStato();
  const primaFatti = Object.values(app.locale.fatti).filter(Boolean).length;
  const primaSaltati = app.locale.saltati.length;
  // Un'importazione manuale aggiunge e non toglie mai: le spunte e i giorni
  // saltati del file valgono anche se qui erano stati tolti più di recente.
  const unito = unisciStati(app.locale, dati);
  const adesso = Date.now();
  for (const [id, v] of Object.entries(dati.fatti ?? {})) {
    if (v && !unito.fatti[id]) { unito.fatti[id] = v; unito.modifiche[`f:${id}`] = adesso; }
  }
  for (const [k, min] of Object.entries(normalizza(dati).ore)) {
    if (!unito.ore[k]) { unito.ore[k] = min; unito.modifiche[`o:${k}`] = adesso; }
  }
  for (const d of Array.isArray(dati.saltati) ? dati.saltati : []) {
    if (typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d) && !unito.saltati.includes(d)) {
      unito.saltati.push(d);
      unito.modifiche[`s:${d}`] = adesso;
    }
  }
  unito.saltati.sort();
  applicaUnito(unito);
  const nuovi = Math.max(0, Object.values(app.locale.fatti).filter(Boolean).length - primaFatti);
  const nuoviSaltati = Math.max(0, app.locale.saltati.length - primaSaltati);
  toast(`Importato: ${nuovi} ${nuovi === 1 ? 'nuova spunta' : 'nuove spunte'}${nuoviSaltati ? `, ${nuoviSaltati} giorni saltati` : ''}.`, {
    azione: 'Annulla',
    onAzione: () => ripristinaStato(prima, 'Importazione annullata.'),
  });
}

/**
 * Carica uno stato unito (da un file importato o dalla sincronizzazione).
 * Se il calendario scelto non rispetta tutti i giorni saltati, o è di una
 * versione diversa del piano, si ricalcola da oggi.
 */
function applicaUnito(unito, { daSync = false } = {}) {
  const { quiz: _quiz, ...piano } = unito; // i risultati dei quiz hanno le loro chiavi (vedi sync.js)
  app.locale = { ...app.locale, ...piano };
  if (migraFattiVecchi() && daSync) app.sync?.programma();
  calcolaHash();
  const snap = app.locale.snapshot;
  const saltatiSnap = snap?.saltati ?? null;
  const stessiSaltati = saltatiSnap
    && saltatiSnap.length === app.locale.saltati.length
    && saltatiSnap.every((d) => app.locale.saltati.includes(d));
  aggiornaDisponibilita();
  if (app.archivio) {
    vistaArchivio(); // archivio: si mostra il calendario così com'è
  } else if (!snap || snap.hash !== app.hash || !stessiSaltati) {
    ricalcola(maxISO(app.inizio, app.oggi));
  } else {
    indicizza();
  }
  salvaLocale({ daSync });
  renderTutto();
  if ($('#dialogo-impostazioni').open) renderImpostazioni();
}

/* =========================================================================
   Azioni
   ========================================================================= */

/**
 * Annulla un'azione tornando allo stato `prima`.
 * Con `tieniSpunte` le spunte fatte dopo l'azione non vengono perse
 * (serve per annullare salti e ricalcoli, che non toccano le spunte).
 */
function ripristinaStato(prima, messaggio, { tieniSpunte = false } = {}) {
  const tema = app.locale.tema;
  const ora = app.locale;
  app.locale = { ...prima, tema, modifiche: { ...(ora.modifiche ?? {}) } };
  if (tieniSpunte) app.locale.fatti = ora.fatti;
  app.locale.ore = ora.ore ?? {}; // le ore spuntate non fanno parte di ciò che si annulla
  const adesso = Date.now();
  for (const id of new Set([...Object.keys(ora.fatti), ...Object.keys(app.locale.fatti)])) {
    if (ora.fatti[id] !== app.locale.fatti[id]) app.locale.modifiche[`f:${id}`] = adesso;
  }
  for (const d of new Set([...ora.saltati, ...app.locale.saltati])) {
    if (ora.saltati.includes(d) !== app.locale.saltati.includes(d)) app.locale.modifiche[`s:${d}`] = adesso;
  }
  salvaLocale();
  aggiornaDisponibilita();
  indicizza();
  renderTutto();
  if ($('#dialogo-impostazioni').open) renderImpostazioni();
  if (messaggio) toast(messaggio);
}

/* ---------- Ore studiate davvero ---------- */

const MAX_ORE_GIORNO = 12 * 60;
const modOre = { chiave: '', giorno: '', materia: '', minuti: 0, previsti: 0, nuova: false };

/** Pulsante "Aggiungi ore" sotto le materie del giorno. */
function htmlAggiungiOre(giorno) {
  if (app.archivio) return '';
  return `<button class="testo-btn quota__aggiungi" type="button" data-azione="aggiungi-ore" data-giorno="${esc(giorno)}">${ICONE.piu}<span>Aggiungi ore di un'altra materia</span></button>`;
}

/** Apre la finestra per scrivere quante ore hai studiato (una materia del giorno, o una nuova). */
function apriOre({ chiave = '', giorno = '', previsti = 0 }) {
  const nuova = !chiave;
  const [d, materia] = nuova ? [giorno, ''] : chiave.split('|');
  // Per una materia nuova si propone la prima che oggi non è già in elenco (e non è chiusa).
  const giaOggi = new Set(quoteDel(d).map((q) => q.materia));
  const scelte = [...app.materie.values()].filter((x) => !materiaChiusa(x));
  const proposta = nuova ? (scelte.find((x) => !giaOggi.has(x.id)) ?? scelte[0])?.id ?? '' : materia;
  Object.assign(modOre, { chiave, giorno: d, materia: proposta, previsti, nuova, minuti: nuova ? 60 : (app.locale.ore?.[chiave] ?? previsti) });
  const m = app.materie.get(materia);
  const oggi = d === app.oggi;
  $('#do-titolo').textContent = nuova ? 'Aggiungi ore' : `${m?.nomeBreve ?? m?.nome ?? ''}${oggi ? ', oggi' : `, ${dataLunga(d).toLowerCase()}`}`;
  $('#do-corpo').innerHTML = `
    ${nuova ? `
      <p class="campo__etichetta">Materia</p>
      <div class="scelta-materia" role="radiogroup" aria-label="Materia">
        ${scelte.map((x) => {
    const gia = app.locale.ore?.[`${d}|${x.id}`];
    return `<button class="scelta-materia__voce" type="button" role="radio" aria-checked="${x.id === proposta}" data-azione="ore-materia" data-materia="${esc(x.id)}" style="--c:${esc(x.colore)}">
            <span class="scelta-materia__nome">${esc(x.nomeBreve ?? x.nome)}</span>
            <span class="scelta-materia__nota">${gia ? `${esc(fmtDurata(gia))} già segnate` : giaOggi.has(x.id) ? 'in programma oggi' : ''}</span>
          </button>`;
  }).join('')}
      </div>` : ''}
    <p class="imp__testo">${nuova ? 'Quanto hai studiato' : 'Quanto hai studiato davvero'}${oggi ? ' oggi' : ' quel giorno'}?${previsti ? ` Erano previste ${esc(fmtDurata(previsti))}.` : ''}</p>
    <div class="ore-scelta" role="group" aria-label="Ore studiate">
      <button class="icona-btn" type="button" data-azione="ore-passo" data-passo="-15" aria-label="15 minuti in meno">−</button>
      <output id="do-valore" class="ore-scelta__valore" aria-live="polite"></output>
      <button class="icona-btn" type="button" data-azione="ore-passo" data-passo="15" aria-label="15 minuti in più">+</button>
    </div>
    <div class="ore-rapide">
      ${previsti ? `<button class="chip-btn" type="button" data-azione="ore-imposta" data-minuti="${previsti}">Come previsto</button>` : ''}
      ${[60, 120, 180, 240].map((x) => `<button class="chip-btn" type="button" data-azione="ore-imposta" data-minuti="${x}">${x / 60}h</button>`).join('')}
      ${nuova ? '' : '<button class="chip-btn" type="button" data-azione="ore-imposta" data-minuti="0">Niente</button>'}
    </div>
    <p class="suggerimento">Le ore in più tolgono lavoro dai prossimi giorni di questa materia; quelle che mancano vengono ridistribuite.</p>
    <div class="azioni"><button class="btn btn--primario" type="button" data-azione="ore-salva">Salva</button></div>`;
  mostraOre();
  apriDialogo($('#dialogo-ore'));
}

function mostraOre() {
  const v = $('#do-valore');
  if (v) v.textContent = modOre.minuti ? fmtDurata(modOre.minuti) : 'niente';
}

function cambiaOre(passo, valore) {
  const min = modOre.nuova ? 15 : 0;
  modOre.minuti = Math.max(min, Math.min(MAX_ORE_GIORNO, valore ?? modOre.minuti + passo));
  mostraOre();
}

function salvaOre() {
  if (!app.materie.has(modOre.materia)) return;
  const chiave = `${modOre.giorno}|${modOre.materia}`;
  const primaMin = app.locale.ore?.[chiave] ?? 0;
  const primaSnap = JSON.parse(JSON.stringify(app.locale.snapshot));
  const m = app.materie.get(modOre.materia);
  app.locale.ore ??= {};
  if (modOre.minuti > 0) app.locale.ore[chiave] = modOre.minuti;
  else delete app.locale.ore[chiave];
  segna(`o:${chiave}`);
  // Il lavoro fatto cambia: si ridistribuisce da domani (oggi resta com'è).
  ricalcola(maxISO(app.inizio, addDays(app.oggi, 1)));
  chiudiDialogo($('#dialogo-ore'));
  renderTutto();
  const testo = modOre.minuti ? `${m.nomeBreve ?? m.nome}: ${fmtDurata(modOre.minuti)} registrate.` : `${m.nomeBreve ?? m.nome}: ore tolte.`;
  toast(`${testo} Il piano si è adattato.`, {
    azione: 'Annulla',
    onAzione: () => {
      if (primaMin) app.locale.ore[chiave] = primaMin;
      else delete app.locale.ore[chiave];
      segna(`o:${chiave}`);
      app.locale.snapshot = primaSnap;
      salvaLocale();
      indicizza();
      renderTutto();
    },
  });
}

function saltaGiorno(data) {
  const prima = copiaStato();
  if (!app.locale.saltati.includes(data)) app.locale.saltati.push(data);
  segna(`s:${data}`);
  ricalcola(maxISO(app.inizio, maxISO(data, app.oggi)));
  renderTutto();
  const quale = data === app.oggi ? 'Oggi saltato' : `${dataLunga(data)} saltato`;
  toast(`${quale}: le sessioni sono state spostate in avanti.`, {
    azione: 'Annulla',
    onAzione: () => ripristinaStato(prima, 'Ripristinato.', { tieniSpunte: true }),
  });
}

function ripristinaGiorno(data) {
  const prima = copiaStato();
  app.locale.saltati = app.locale.saltati.filter((d) => d !== data);
  segna(`s:${data}`);
  ricalcola(maxISO(app.inizio, maxISO(data, app.oggi)));
  renderTutto();
  if ($('#dialogo-impostazioni').open) renderImpostazioni();
  toast(`${dataLunga(data)} è di nuovo disponibile.`, {
    azione: 'Annulla',
    onAzione: () => ripristinaStato(prima, '', { tieniSpunte: true }),
  });
}

function ricalcolaDaOggi() {
  const prima = copiaStato();
  ricalcola(maxISO(app.inizio, app.oggi));
  renderTutto();
  toast('Piano ricalcolato da oggi.', {
    azione: 'Annulla',
    onAzione: () => ripristinaStato(prima, '', { tieniSpunte: true }),
  });
}

function toggleArgomento(materiaId, argomentoId) {
  const m = app.materie.get(materiaId);
  const blocchi = app.blocchi.filter((b) => b.materia === materiaId && b.argomento === argomentoId);
  if (!blocchi.length) return;
  const prima = copiaStato();
  const tutti = blocchi.every((b) => fatto(b.id));
  const k = chiaveArg(materiaId, argomentoId);
  segna(`f:${k}`);
  const daPiano = blocchi.some((b) => b.fattoIniziale);
  if (!tutti) app.locale.fatti[k] = app.oggi;
  else if (daPiano) app.locale.fatti[k] = false;
  else delete app.locale.fatti[k];
  salvaLocale();
  // Solo tracciamento: il piano e le ore non cambiano.
  conFocus(() => {
    renderAvanzamento();
    renderEsami();
  });
  const a = (m.argomenti ?? []).find((x) => x.id === argomentoId);
  toast(`${tutti ? 'Da fare' : 'Fatto'}: ${a?.titolo ?? ''}`, {
    azione: 'Annulla',
    onAzione: () => ripristinaStato(prima),
  });
}

/** "Lo so già": l'argomento esce dal piano (o ci rientra) e il lavoro si ridistribuisce da domani. */
function toggleNoto(materiaId, argomentoId) {
  const m = app.materie.get(materiaId);
  const a = (m?.argomenti ?? []).find((x) => x.id === argomentoId);
  if (!a) return;
  const prima = copiaStato();
  const k = chiaveArg(materiaId, argomentoId);
  const era = app.locale.fatti[k] === 'noto';
  if (era) delete app.locale.fatti[k];
  else app.locale.fatti[k] = 'noto';
  segna(`f:${k}`);
  calcolaHash();
  ricalcola(maxISO(app.inizio, addDays(app.oggi, 1)));
  conFocus(renderTutto);
  toast(era ? `Di nuovo nel piano: ${a.titolo}` : `Fuori dal piano: ${a.titolo}. Le sue ore vanno ad altro.`, {
    azione: 'Annulla',
    onAzione: () => { ripristinaStato(prima); calcolaHash(); },
  });
}

/** Segna (o toglie, con valore vuoto) l'esito di una prova e ricalcola il piano da domani. */
function segnaEsito(materiaId, provaId, appello, valore) {
  const m = app.materie.get(materiaId);
  const p = proveDi(m).find((x) => x.id === provaId);
  if (!m || !p) return;
  const prima = copiaStato();
  const k = chiaveEsito(m, p);
  app.locale.esiti ??= {};
  if (valore) app.locale.esiti[k] = `${valore}|${appello}`;
  else delete app.locale.esiti[k];
  segna(`x:${k}`);
  calcolaHash();
  aggiornaDisponibilita();
  ricalcola(maxISO(app.inizio, addDays(app.oggi, 1)));
  conFocus(renderTutto);
  const nome = p.nome || m.nomeBreve || m.nome;
  let testo = `${nome}: esito tolto.`;
  if (valore === 'passato') testo = `${nome} superato! Le sue ore vanno alle altre materie.`;
  else if (valore === 'ripetere') testo = provaChiusa(m, p) ? `${nome}: da ripetere nella prossima sessione. Esce dal piano.` : `${nome}: si riparte verso l'appello successivo.`;
  toast(testo, {
    azione: 'Annulla',
    onAzione: () => {
      app.locale.esiti = prima.esiti ?? {};
      segna(`x:${k}`);
      app.locale.snapshot = prima.snapshot;
      calcolaHash();
      aggiornaDisponibilita();
      salvaLocale();
      indicizza();
      renderTutto();
    },
  });
}

function cambiaTema(tema) {
  app.locale.tema = TEMI.includes(tema) ? tema : 'auto';
  salvaTema(app.locale.tema);
  applicaTema();
  renderTestata();
  if ($('#dialogo-impostazioni').open) {
    for (const b of $$('[data-azione="tema"]')) b.setAttribute('aria-checked', String(b.dataset.tema === app.locale.tema));
  }
}

function applicaTema() {
  const t = app.locale.tema;
  document.documentElement.dataset.theme = t;
  const scuro = t === 'dark' || (t === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  for (const meta of $$('meta[name="theme-color"]')) meta.setAttribute('content', scuro ? '#0e1420' : '#f4f0e8');
}

const AZIONI_DI_MODIFICA = new Set(['salta', 'ripristina', 'ricalcola', 'argomento', 'importa-file', 'importa-codice', 'azzera', 'modifica-ore', 'aggiungi-ore', 'ore-salva', 'noto', 'esito']);

async function gestisciAzione(el, evento) {
  const azione = el.dataset.azione;
  if (app.archivio && AZIONI_DI_MODIFICA.has(azione)) {
    toast('Questa sessione è in archivio: si può solo consultare.');
    return;
  }
  switch (azione) {
    case 'modifica-ore':
      evento?.preventDefault();
      apriOre({ chiave: el.dataset.chiave, previsti: Number(el.dataset.previsti) || 0 });
      break;
    case 'aggiungi-ore': apriOre({ giorno: el.dataset.giorno }); break;
    case 'ore-passo': cambiaOre(Number(el.dataset.passo)); break;
    case 'ore-imposta': cambiaOre(null, Number(el.dataset.minuti)); break;
    case 'ore-salva': salvaOre(); break;
    case 'ore-materia':
      modOre.materia = el.dataset.materia;
      for (const x of $$('#do-corpo [data-azione="ore-materia"]')) x.setAttribute('aria-checked', String(x === el));
      break;
    case 'salta': saltaGiorno(el.dataset.giorno); break;
    case 'ripristina': ripristinaGiorno(el.dataset.giorno); break;
    case 'ricalcola': ricalcolaDaOggi(); break;
    case 'argomento': toggleArgomento(el.dataset.materia, el.dataset.argomento); break;
    case 'noto': toggleNoto(el.dataset.materia, el.dataset.argomento); break;
    case 'esito': segnaEsito(el.dataset.materia, el.dataset.prova ?? '', el.dataset.appello, el.dataset.valore); break;
    case 'chiudi-dettaglio':
      app.selezionato = null;
      renderSettimana();
      break;
    case 'tema': cambiaTema(el.dataset.tema); break;
    case 'apri-impostazioni':
      renderImpostazioni();
      apriDialogo($('#dialogo-impostazioni'));
      break;
    case 'esporta-file': {
      const blob = new Blob([JSON.stringify(datiExport(), null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = Object.assign(document.createElement('a'), { href: url, download: nomeFileExport() });
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast('File dei progressi scaricato.');
      break;
    }
    case 'condividi': {
      const file = new File([JSON.stringify(datiExport())], nomeFileExport(), { type: 'application/json' });
      try {
        await navigator.share({ files: [file], title: 'Progressi piano di studi' });
      } catch (e) {
        if (e?.name !== 'AbortError') toast('Condivisione non riuscita.');
      }
      break;
    }
    case 'copia-codice': {
      const codice = await comprimi(JSON.stringify(datiExport()));
      try {
        await navigator.clipboard.writeText(codice);
        toast('Codice copiato: incollalo nelle impostazioni dell\'altro dispositivo.');
      } catch {
        const area = $('#codice-import');
        area.value = codice;
        area.select();
        toast('Copia il codice selezionato qui sotto.');
      }
      break;
    }
    case 'importa-codice': {
      const testo = $('#codice-import').value.trim();
      if (!testo) { toast('Incolla prima un codice.'); break; }
      try {
        importa(await decomprimi(testo));
        $('#codice-import').value = '';
      } catch (e) {
        toast(e.message || 'Codice non valido.');
      }
      break;
    }
    case 'importa-file': {
      if (evento.type !== 'change') break;
      const file = el.files?.[0];
      if (!file) break;
      try {
        const testo = (await file.text()).replace(/^\uFEFF/, '').trim();
        importa(testo.startsWith('PS1') ? await decomprimi(testo) : testo);
      } catch (e) {
        toast(e.message || 'File non valido.');
      }
      el.value = '';
      break;
    }
    case 'sync-ora':
      await app.sync?.sincronizza();
      if (app.sync?.info().stato === 'collegato') toast('Sincronizzato.');
      break;
    case 'sync-esci':
      await app.sync?.esci();
      toast('Uscito: i progressi restano anche in questo browser.');
      break;
    case 'azzera': {
      if (!confirm('Vuoi davvero cancellare tutte le spunte e i giorni saltati salvati in questo browser?')) break;
      const prima = copiaStato();
      const adesso = Date.now();
      const modifiche = { ...(app.locale.modifiche ?? {}) };
      for (const id of Object.keys(app.locale.fatti)) modifiche[`f:${id}`] = adesso;
      for (const d of app.locale.saltati) modifiche[`s:${d}`] = adesso;
      for (const k of Object.keys(app.locale.ore ?? {})) modifiche[`o:${k}`] = adesso;
      app.locale = { ...statoVuoto(), tema: app.locale.tema, modifiche };
      ricalcola(maxISO(app.inizio, app.oggi));
      renderTutto();
      renderImpostazioni();
      toast('Progressi azzerati.', { azione: 'Annulla', onAzione: () => ripristinaStato(prima) });
      break;
    }
    default: break;
  }
}

/* =========================================================================
   Toast
   ========================================================================= */

let timerToast = null;
function toast(testo, { azione, onAzione, durata = 5000 } = {}) {
  const el = $('#toast');
  $('.toast__testo', el).textContent = testo;
  const btn = $('.toast__azione', el);
  btn.hidden = !azione;
  btn.textContent = azione ?? '';
  btn.onclick = azione ? () => { nascondiToast(); onAzione?.(); } : null;
  el.hidden = false;
  requestAnimationFrame(() => el.classList.add('toast--visibile'));
  clearTimeout(timerToast);
  timerToast = setTimeout(nascondiToast, durata);
}

function nascondiToast() {
  const el = $('#toast');
  el.classList.remove('toast--visibile');
  clearTimeout(timerToast);
  timerToast = setTimeout(() => { el.hidden = true; }, 200);
}

/* =========================================================================
   Eventi
   ========================================================================= */

function collegaEventi() {
  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.matches('input[data-ore]') && app.archivio) {
      t.checked = !t.checked;
    } else if (t.matches('input[data-ore]')) {
      // Spuntare una materia registra le ore fatte; non segna argomenti
      // (quelli si segnano in Avanzamento) e non sposta il piano.
      const chiave = t.dataset.ore;
      app.locale.ore ??= {};
      if (t.checked) app.locale.ore[chiave] = Number(t.dataset.minuti) || 0;
      else delete app.locale.ore[chiave];
      segna(`o:${chiave}`);
      salvaLocale();
      aggiornaDopoSpunta();
    } else if (t.matches('[data-azione="importa-file"]')) {
      gestisciAzione(t, e);
    }
  });

  document.addEventListener('submit', async (e) => {
    const form = e.target.closest('form[data-form="sync"]');
    if (!form) return;
    e.preventDefault();
    const modo = e.submitter?.dataset.modo ?? 'accedi';
    const email = form.email.value.trim();
    const password = form.password.value;
    for (const b of form.querySelectorAll('button')) b.disabled = true;
    try {
      if (modo === 'registrati') await app.sync.registrati(email, password);
      else await app.sync.accedi(email, password);
      toast(app.sync.info().stato === 'collegato' ? 'Collegato: i progressi ora si sincronizzano.' : 'Account creato: controlla l\'email per confermarlo, poi accedi.');
    } catch (err) {
      toast(err.message || 'Accesso non riuscito.');
      for (const b of form.querySelectorAll('button')) b.disabled = false;
    }
  });

  document.addEventListener('click', (e) => {
    const azione = e.target.closest('[data-azione]');
    if (azione && azione.tagName !== 'INPUT' && azione.tagName !== 'LABEL') {
      gestisciAzione(azione, e);
      return;
    }
    const giornoSett = e.target.closest('#settimana [data-giorno]');
    if (giornoSett) {
      const d = giornoSett.dataset.giorno;
      app.selezionato = app.selezionato === d ? null : d;
      renderSettimana();
      return;
    }
    const giornoCal = e.target.closest('#calendario [data-giorno]');
    if (giornoCal) {
      apriGiorno(giornoCal.dataset.giorno);
      return;
    }
    if (e.target.closest('[data-chiudi]')) {
      chiudiDialogo(e.target.closest('dialog'));
    }
  });

  // Tocco sullo sfondo del dialogo = chiudi.
  for (const dlg of $$('dialog')) {
    dlg.addEventListener('click', (e) => { if (e.target === dlg) chiudiDialogo(dlg); });
    dlg.addEventListener('cancel', (e) => { e.preventDefault(); chiudiDialogo(dlg); });
    dlg.addEventListener('close', () => {
      if (!$$('dialog').some((d) => d.open)) document.documentElement.classList.remove('bloccato');
    });
  }

  // Ricorda quali materie sono aperte nell'avanzamento.
  $('#avanzamento').addEventListener('toggle', (e) => {
    const d = e.target;
    if (!d.matches?.('details.mat')) return;
    if (d.open) app.aperti.add(d.dataset.materia);
    else app.aperti.delete(d.dataset.materia);
    const apri = $('.mat__apri', d);
    if (apri) apri.textContent = d.open ? 'Chiudi' : 'Argomenti';
  }, true);

  $('#metodo').addEventListener('toggle', (e) => {
    const d = e.target;
    if (d.matches?.('details.metodo-altro')) { app.metodoAperto = d.open; return; }
    if (!d.matches?.('details.met')) return;
    app.metodiAperti ??= new Set();
    if (d.open) app.metodiAperti.add(d.dataset.metodo);
    else app.metodiAperti.delete(d.dataset.metodo);
  }, true);

  $('#btn-tema').addEventListener('click', () => {
    const i = TEMI.indexOf(app.locale.tema);
    cambiaTema(TEMI[(i + 1) % TEMI.length]);
    toast(`Tema ${NOMI_TEMA[app.locale.tema]}.`, { durata: 1800 });
  });
  $('#btn-impostazioni').addEventListener('click', () => {
    renderImpostazioni();
    apriDialogo($('#dialogo-impostazioni'));
  });

  const spostaSettimana = (n) => {
    app.settimana = addDays(app.settimana, 7 * n);
    renderSettimana();
  };
  $('#sett-prec').addEventListener('click', () => spostaSettimana(-1));
  $('#sett-succ').addEventListener('click', () => spostaSettimana(1));
  $('#sett-oggi').addEventListener('click', () => {
    app.settimana = lunediDi(app.oggi);
    renderSettimana();
  });

  // Scorrimento orizzontale sulla striscia della settimana.
  let x0 = null;
  let y0 = null;
  const striscia = $('#settimana');
  striscia.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  striscia.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    const dy = e.changedTouches[0].clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) spostaSettimana(dx < 0 ? 1 : -1);
  }, { passive: true });

  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applicaTema);

  // Un'altra scheda ha salvato dei progressi: si ricarica lo stato per non sovrascriverli.
  window.addEventListener('storage', (e) => {
    if (e.key !== CHIAVE) return;
    app.locale = caricaLocale();
    applicaTema();
    aggiornaDisponibilita();
    if (app.locale.snapshot?.hash === app.hash) indicizza();
    else ricalcola(maxISO(app.inizio, app.oggi));
    renderTutto();
  });

  // Se la pagina resta aperta oltre la mezzanotte, si aggiorna da sola.
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible' || app.oggiForzato || app.archivio) return;
    const nuovo = oggiISO();
    if (nuovo !== app.oggi) {
      const settCorrente = app.settimana === lunediDi(app.oggi);
      app.oggi = nuovo;
      if (settCorrente) app.settimana = lunediDi(nuovo);
      ricalcola(maxISO(app.inizio, app.oggi)); // nuovo giorno: il lavoro che resta si ridistribuisce
      renderTutto();
    }
  });
}

/* =========================================================================
   Avvio
   ========================================================================= */

function leggiOggiForzato() {
  const p = new URLSearchParams(location.search).get('oggi');
  if (p && /^\d{4}-\d{2}-\d{2}$/.test(p) && addDays(p, 0) === p) {
    app.oggi = p;
    app.oggiForzato = true;
  }
}

function mostraErrore(msg) {
  $('#avvisi').innerHTML = `<div class="avviso avviso--attenzione">${ICONE.avviso}<p>${msg}</p></div>`;
  for (const s of $$('.sezione')) s.hidden = true;
}

function avviaSync() {
  const url = app.indice?.sincronizzazione?.neonUrl ?? app.piano.sincronizzazione?.neonUrl;
  if (!url) return;
  // In modalità data simulata niente sincronizzazione (salvo prove esplicite),
  // per non mandare al server progressi di prova.
  if (app.oggiForzato && !new URLSearchParams(location.search).has('prova-sync')) return;
  app.sync = creaSync({
    url,
    sessioneVecchia: app.indice.sessioni.find((s) => s.chiaveVecchia)?.id ?? null,
    copiaFormato1: !!app.indice.sessioni.find((s) => s.id === app.indice.attiva)?.chiaveVecchia,
    // Tutte le sessioni viaggiano nella stessa riga: quella aperta dalla memoria, le altre dal browser.
    carica: () => ({
      sessioni: {
        ...leggiSessioniLocali(app.indice, app.sessione.id, PROVA),
        [app.sessione.id]: {
          fatti: app.locale.fatti,
          ore: app.locale.ore ?? {},
          esiti: app.locale.esiti ?? {},
          saltati: app.locale.saltati,
          modifiche: app.locale.modifiche ?? {},
          snapshot: app.locale.snapshot,
        },
      },
      quiz: leggiQuiz(),
    }),
    applica: (unito) => {
      scriviQuiz(unito.quiz);
      for (const [id, stato] of Object.entries(unito.sessioni)) {
        if (id !== app.sessione.id && app.indice.sessioni.some((x) => x.id === id)) scriviSessioneLocale(id, stato, PROVA);
      }
      const mia = unito.sessioni[app.sessione.id];
      if (mia) applicaUnito(mia, { daSync: true });
    },
    collegaAccount: (utente) => {
      const id = utente?.id ?? utente?.email ?? null;
      const prima = app.locale.account;
      const haProgressi = Object.values(app.locale.fatti).some(Boolean)
        || Object.keys(app.locale.ore ?? {}).length > 0 || app.locale.saltati.length > 0;
      if (prima && id && prima !== id && haProgressi) {
        const unisci = confirm('In questo browser ci sono i progressi di un altro account.\n\nOK: uniscili a questo account.\nAnnulla: usa solo i progressi di questo account.');
        if (!unisci) {
          app.locale = { ...statoVuoto(), tema: app.locale.tema };
          aggiornaDisponibilita();
          ricalcola(maxISO(app.inizio, app.oggi));
          renderTutto();
        }
      }
      app.locale.account = id;
      salvaLocale({ daSync: true });
    },
    avvisa: () => {
      if ($('#dialogo-impostazioni').open) {
        const box = $('#imp-sync');
        // Non ridisegnare il modulo mentre si sta scrivendo.
        const scrivendo = box?.contains(document.activeElement) && document.activeElement.matches('input');
        if (!scrivendo) {
          const corpo = $('#di-corpo');
          const scroll = corpo.scrollTop;
          renderImpostazioni();
          corpo.scrollTop = scroll;
        }
      }
      renderPiede();
    },
  });
  app.sync.avvia();
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') app.sync.sincronizza();
  });
}

async function avvia() {
  leggiOggiForzato();
  app.locale = statoVuoto();
  applicaTema();

  // Icone statiche
  $('#btn-impostazioni').innerHTML = ICONE.regola;
  $('#sett-prec').innerHTML = ICONE.sx;
  $('#sett-succ').innerHTML = ICONE.dx;
  for (const b of $$('[data-chiudi]')) b.innerHTML = ICONE.chiudi;
  $('#data-oggi').textContent = dataLunga(app.oggi);

  let piano;
  try {
    app.indice = await caricaIndice();
    app.sessione = sessioneScelta(app.indice);
    app.archivio = app.sessione.archivio;
    migraChiavi(app.indice);
    CHIAVE = chiaveSessione(app.sessione.id, PROVA);
    app.locale = caricaLocale();
    applicaTema();
    const r = await fetch(app.sessione.file, { cache: 'no-cache' });
    if (!r.ok) throw new Error(String(r.status));
    piano = await r.json();
  } catch (e) {
    const locale = location.protocol === 'file:';
    mostraErrore(locale
      ? 'Non riesco a leggere i file del piano aprendo la pagina direttamente: apri la pagina dal sito pubblicato.'
      : 'Non riesco a caricare il piano. Controlla la connessione e ricarica la pagina.');
    $('#pagina').removeAttribute('aria-busy');
    return;
  }

  if (!Array.isArray(piano?.materie)) {
    mostraErrore('Il file del piano non è valido.');
    $('#pagina').removeAttribute('aria-busy');
    return;
  }

  preparaPiano(piano);
  let aggiornato = false;
  const daAtteso = maxISO(app.inizio, app.oggi);
  const daSnap = app.locale.snapshot?.da;
  if (app.archivio) {
    vistaArchivio(); // in archivio il calendario resta com'era
  } else if (!app.locale.snapshot || (daSnap && daSnap !== daAtteso && app.locale.snapshot.hash === app.hash)) {
    // Nessun piano, un piano di un giorno precedente (ogni mattina il lavoro che
    // resta si ridistribuisce da oggi) o calcolato "dal futuro" (data simulata).
    ricalcola(daAtteso);
  } else if (app.locale.snapshot.hash !== app.hash) {
    ricalcola(maxISO(app.inizio, app.oggi));
    aggiornato = true;
  } else {
    indicizza();
  }

  app.settimana = lunediDi(app.archivio ? minISO(app.oggi, app.fine) : app.oggi);
  collegaEventi();
  renderTutto();
  $('#pagina').removeAttribute('aria-busy');
  document.documentElement.classList.add('pronto');
  if (aggiornato) toast('Il piano è stato aggiornato: sessioni ricalcolate da oggi.');

  avviaSync();

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}

avvia();
