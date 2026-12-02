// Sincronizzazione dei progressi tra dispositivi tramite Neon
// (Managed Better Auth per il login, Data API per salvare i dati).
//
// La parte di unione (`unisciStati`) è pura e non dipende dal browser,
// così si può verificare anche fuori dalla pagina.

/* =========================================================================
   Unione di due stati
   ========================================================================= */

/**
 * Unisce lo stato di due dispositivi.
 * Ogni spunta e ogni giorno saltato ha l'ora dell'ultima modifica in
 * `modifiche` ("f:<id blocco>" e "s:<data>"): per ciascuno vince la modifica
 * più recente, così togliere una spunta su un dispositivo non viene annullato
 * dall'altro. A parità (dati vecchi senza ora) si tiene ciò che c'è.
 * Del calendario calcolato si tiene il più recente.
 */
export function unisciStati(a, b) {
  const A = normalizza(a);
  const B = normalizza(b);
  const fatti = Object.create(null);
  const ore = Object.create(null);
  const esiti = Object.create(null);
  const saltati = [];
  const modifiche = Object.create(null);

  // Esiti degli esami: per ogni prova vince la modifica più recente (anche "tolto").
  const chiaviEsiti = new Set([...Object.keys(A.esiti), ...Object.keys(B.esiti), ...chiavi(A.modifiche, 'x:'), ...chiavi(B.modifiche, 'x:')]);
  for (const k of chiaviEsiti) {
    const km = `x:${k}`;
    const ta = A.modifiche[km] ?? 0;
    const tb = B.modifiche[km] ?? 0;
    const v = ta > tb ? A.esiti[k] : tb > ta ? B.esiti[k] : (A.esiti[k] ?? B.esiti[k]);
    if (v) esiti[k] = v;
    if (Math.max(ta, tb)) modifiche[km] = Math.max(ta, tb);
  }

  // Registro delle ore: per ogni "giorno|materia" vince la modifica più recente.
  const chiaviOre = new Set([...Object.keys(A.ore), ...Object.keys(B.ore), ...chiavi(A.modifiche, 'o:'), ...chiavi(B.modifiche, 'o:')]);
  for (const k of chiaviOre) {
    const km = `o:${k}`;
    const ta = A.modifiche[km] ?? 0;
    const tb = B.modifiche[km] ?? 0;
    const v = ta > tb ? A.ore[k] : tb > ta ? B.ore[k] : (A.ore[k] ?? B.ore[k]);
    if (v) ore[k] = v;
    if (Math.max(ta, tb)) modifiche[km] = Math.max(ta, tb);
  }

  const idFatti = new Set([
    ...Object.keys(A.fatti), ...Object.keys(B.fatti),
    ...chiavi(A.modifiche, 'f:'), ...chiavi(B.modifiche, 'f:'),
  ]);
  for (const id of idFatti) {
    const k = `f:${id}`;
    const ta = A.modifiche[k] ?? 0;
    const tb = B.modifiche[k] ?? 0;
    const va = A.fatti[id];
    const vb = B.fatti[id];
    let v;
    if (ta > tb) v = va;
    else if (tb > ta) v = vb;
    else v = va !== undefined ? scegliValore(va, vb) : vb;
    if (v !== undefined) fatti[id] = v;
    if (Math.max(ta, tb)) modifiche[k] = Math.max(ta, tb);
  }

  const giorni = new Set([
    ...A.saltati, ...B.saltati,
    ...chiavi(A.modifiche, 's:'), ...chiavi(B.modifiche, 's:'),
  ]);
  for (const d of giorni) {
    const k = `s:${d}`;
    const ta = A.modifiche[k] ?? 0;
    const tb = B.modifiche[k] ?? 0;
    const inA = A.saltati.includes(d);
    const inB = B.saltati.includes(d);
    const dentro = ta > tb ? inA : tb > ta ? inB : (inA || inB);
    if (dentro) saltati.push(d);
    if (Math.max(ta, tb)) modifiche[k] = Math.max(ta, tb);
  }
  saltati.sort();

  const sa = A.snapshot;
  const sb = B.snapshot;
  let snapshot = sa ?? sb ?? null;
  if (sa && sb) snapshot = sb.calcolatoIl > sa.calcolatoIl ? sb : sa;

  return { fatti: { ...fatti }, ore: { ...ore }, esiti: { ...esiti }, saltati, modifiche: { ...modifiche }, snapshot, quiz: unisciQuiz(A.quiz, B.quiz) };
}

/**
 * Risultati dei quiz: lo storico è l'unione dei tentativi dei due dispositivi
 * (un tentativo è identificato da ora e materia), le domande viste tengono il
 * conteggio più alto.
 */
function unisciQuiz(a, b) {
  const perChiave = new Map();
  for (const t of [...a.storico, ...b.storico]) perChiave.set(`${t.date}|${t.subject}`, t);
  const storico = [...perChiave.values()].sort((x, y) => y.date - x.date).slice(0, MAX_STORICO);
  const viste = Object.create(null);
  for (const [id, n] of [...Object.entries(a.viste), ...Object.entries(b.viste)]) viste[id] = Math.max(viste[id] ?? 0, n);
  // Domande sbagliate: per ognuna vale l'ultima volta (sbagliata = orario positivo, poi azzeccata = negativo).
  const errori = Object.create(null);
  for (const [id, t] of [...Object.entries(a.errori), ...Object.entries(b.errori)]) {
    if (!(id in errori) || Math.abs(t) > Math.abs(errori[id])) errori[id] = t;
  }
  return { storico, viste: { ...viste }, errori: { ...errori } };
}

/** A parità di ora: una data batte "non fatto", e tra due date vince la prima. */
function scegliValore(va, vb) {
  if (vb === undefined) return va;
  if (typeof va === 'string' && typeof vb === 'string') return va < vb ? va : vb;
  if (typeof va === 'string') return va;
  if (typeof vb === 'string') return vb;
  return va;
}

function chiavi(mod, prefisso) {
  return Object.keys(mod).filter((k) => k.startsWith(prefisso)).map((k) => k.slice(prefisso.length));
}

/* ---------- Validazione dei dati in arrivo ----------
   Tutto ciò che arriva da un file importato, da un codice incollato o dal
   server passa da qui: si tiene solo ciò che ha la forma attesa. */

const RE_DATA = /^\d{4}-\d{2}-\d{2}$/;
const RE_ID = /^[a-z0-9][a-z0-9.-]{0,79}$/i;
const MAX_VOCI = 5000;
const UN_GIORNO = 86400000;
export const MAX_STORICO = 100;
const MAX_VISTE = 20000;
const RE_ARGOMENTO = /^[a-z0-9][a-z0-9-]{0,29}\/[a-z0-9][a-z0-9-]{0,39}$/i; // "economia/kpi"
const RE_VISTA = /^[a-z0-9][a-z0-9-]{0,29}\/[a-z0-9][a-z0-9-]{0,39}:\d{1,4}$/i; // "economia/kpi:9"
const intero = (x, min, max) => Number.isInteger(x) && x >= min && x <= max;

/** Vero solo per una data reale "AAAA-MM-GG" (niente 31 febbraio, niente testo in coda). */
export function dataValida(d) {
  if (typeof d !== 'string' || !RE_DATA.test(d)) return false;
  const t = new Date(`${d}T00:00:00Z`);
  return !Number.isNaN(t.getTime()) && t.toISOString().slice(0, 10) === d;
}

/** Chiave del registro delle ore: "AAAA-MM-GG|idmateria". */
const chiaveOreValida = (k) => {
  const [d, m, ...resto] = String(k).split('|');
  return !resto.length && dataValida(d) && /^[a-z0-9][a-z0-9-]{0,19}$/i.test(m ?? '');
};

const idValido = (id) => RE_ID.test(id) && !['__proto__', 'constructor', 'prototype'].includes(id);

/** Esito di una prova: chiave "materia" o "materia:prova", valore "passato|AAAA-MM-GG" o "ripetere|AAAA-MM-GG". */
const RE_ESITO_CHIAVE = /^[a-z0-9][a-z0-9-]{0,19}(:[a-z0-9][a-z0-9-]{0,19})?$/i;
const esitoValido = (v) => typeof v === 'string' && /^(passato|ripetere)\|\d{4}-\d{2}-\d{2}$/.test(v) && dataValida(v.slice(-10));

/** Un'ora di modifica valida: numero finito, positivo, non oltre un giorno nel futuro. */
function oraValida(t, adesso) {
  return typeof t === 'number' && Number.isFinite(t) && t > 0 ? Math.min(t, adesso + UN_GIORNO) : null;
}

function oggetto(x) {
  return x !== null && typeof x === 'object' && !Array.isArray(x);
}

function normalizza(s) {
  const adesso = Date.now();
  const fatti = Object.create(null);
  if (oggetto(s?.fatti)) {
    for (const [id, v] of Object.entries(s.fatti).slice(0, MAX_VOCI)) {
      if (!idValido(id)) continue;
      if (v === true || v === false || v === 'noto' || dataValida(v)) fatti[id] = v;
    }
  }
  const ore = Object.create(null);
  if (oggetto(s?.ore)) {
    for (const [k, min] of Object.entries(s.ore).slice(0, MAX_VOCI)) {
      if (chiaveOreValida(k) && typeof min === 'number' && min > 0 && min <= 1440) ore[k] = Math.round(min);
    }
  }
  const esiti = Object.create(null);
  if (oggetto(s?.esiti)) {
    for (const [k, v] of Object.entries(s.esiti).slice(0, 200)) {
      if (RE_ESITO_CHIAVE.test(k) && esitoValido(v)) esiti[k] = v;
    }
  }
  const saltati = Array.isArray(s?.saltati)
    ? [...new Set(s.saltati.filter(dataValida))].slice(0, MAX_VOCI) : [];
  const modifiche = Object.create(null);
  if (oggetto(s?.modifiche)) {
    for (const [k, t] of Object.entries(s.modifiche).slice(0, MAX_VOCI * 2)) {
      const ok = (k.startsWith('f:') && idValido(k.slice(2))) || (k.startsWith('s:') && dataValida(k.slice(2)))
        || (k.startsWith('o:') && chiaveOreValida(k.slice(2)))
        || (k.startsWith('x:') && RE_ESITO_CHIAVE.test(k.slice(2)));
      const ora = oraValida(t, adesso);
      if (ok && ora) modifiche[k] = ora;
    }
  }
  return { fatti, ore, esiti, saltati, modifiche, snapshot: snapshotValido(s?.snapshot, adesso), quiz: quizValido(s?.quiz, adesso) };
}

/** Storico dei quiz e domande viste: si tiene solo ciò che ha la forma attesa. */
function quizValido(q, adesso) {
  const storico = [];
  for (const t of Array.isArray(q?.storico) ? q.storico.slice(0, MAX_STORICO * 2) : []) {
    if (!oggetto(t) || !oraValida(t.date, adesso) || !idValido(String(t.subject ?? ''))) continue;
    if (!intero(t.total, 1, 500) || !intero(t.correct, 0, t.total) || !intero(t.secs, 0, 864000)) continue;
    const voce = { date: Math.min(t.date, adesso + UN_GIORNO), subject: t.subject, correct: t.correct, total: t.total, secs: t.secs };
    if (Array.isArray(t.tids)) voce.tids = t.tids.filter((x) => typeof x === 'string' && RE_ARGOMENTO.test(x)).slice(0, 50);
    if (typeof t.topics === 'string') voce.topics = t.topics.slice(0, 300);
    // Risposte giuste per argomento in quel tentativo: { "materia/argomento": [giuste, totali] }.
    if (oggetto(t.pt)) {
      const pt = {};
      for (const [k, v] of Object.entries(t.pt).slice(0, 50)) {
        if (RE_ARGOMENTO.test(k) && Array.isArray(v) && intero(v[1], 1, 500) && intero(v[0], 0, v[1])) pt[k] = [v[0], v[1]];
      }
      if (Object.keys(pt).length) voce.pt = pt;
    }
    storico.push(voce);
  }
  storico.sort((x, y) => y.date - x.date);
  const viste = Object.create(null);
  if (oggetto(q?.viste)) {
    for (const [id, n] of Object.entries(q.viste).slice(0, MAX_VISTE)) {
      if (RE_VISTA.test(id) && intero(n, 1, 1e6)) viste[id] = n;
    }
  }
  const errori = Object.create(null);
  if (oggetto(q?.errori)) {
    for (const [id, t] of Object.entries(q.errori).slice(0, MAX_VISTE)) {
      if (RE_VISTA.test(id) && typeof t === 'number' && Number.isFinite(t) && t !== 0 && Math.abs(t) <= adesso + UN_GIORNO) errori[id] = t;
    }
  }
  return { storico: storico.slice(0, MAX_STORICO), viste, errori };
}

/* ---------- Risultati dei quiz nel browser ----------
   La pagina dei quiz li salva in due chiavi proprie; la sincronizzazione li
   legge e li riscrive da lì, sia dal piano sia dai quiz. */
const CHIAVI_QUIZ = { storico: 'quiz-history', viste: 'quiz-seen', errori: 'quiz-errori' };

export function leggiQuiz() {
  const leggi = (k, vuoto) => { try { return JSON.parse(localStorage.getItem(k)) ?? vuoto; } catch { return vuoto; } };
  return { storico: leggi(CHIAVI_QUIZ.storico, []), viste: leggi(CHIAVI_QUIZ.viste, {}), errori: leggi(CHIAVI_QUIZ.errori, {}) };
}

export function scriviQuiz(q) {
  if (!q) return;
  // Si unisce a ciò che c'è adesso: nel frattempo la pagina può aver salvato
  // un tentativo o delle domande viste (l'unione non toglie mai nulla).
  const adesso = Date.now();
  const u = unisciQuiz(quizValido(leggiQuiz(), adesso), quizValido(q, adesso));
  try {
    localStorage.setItem(CHIAVI_QUIZ.storico, JSON.stringify(u.storico));
    localStorage.setItem(CHIAVI_QUIZ.viste, JSON.stringify(u.viste));
    localStorage.setItem(CHIAVI_QUIZ.errori, JSON.stringify(u.errori));
  } catch { /* spazio pieno o archiviazione bloccata */ }
}

/** Il calendario salvato si accetta solo se ha la forma giusta e una data di calcolo valida e non futura. */
function snapshotValido(x, adesso) {
  if (!oggetto(x) || typeof x.hash !== 'string' || !oggetto(x.assegnazioni)) return null;
  const quando = Date.parse(x.calcolatoIl);
  if (Number.isNaN(quando) || quando > adesso + UN_GIORNO) return null;
  const assegnazioni = {};
  for (const [id, d] of Object.entries(x.assegnazioni).slice(0, MAX_VOCI)) {
    if (idValido(id) && dataValida(d)) assegnazioni[id] = d;
  }
  return {
    hash: x.hash,
    da: dataValida(x.da) ? x.da : null,
    calcolatoIl: new Date(quando).toISOString(),
    saltati: Array.isArray(x.saltati) ? x.saltati.filter(dataValida) : [],
    assegnazioni,
    nonPianificati: Array.isArray(x.nonPianificati) ? x.nonPianificati.filter((id) => typeof id === 'string' && idValido(id)) : [],
  };
}

export { normalizza };

/** Rappresentazione stabile della parte sincronizzata, per capire se è cambiato qualcosa. */
export function impronta(s) {
  const n = normalizza(s);
  const ordina = (o) => Object.fromEntries(Object.entries(o).sort(([x], [y]) => (x < y ? -1 : 1)));
  return JSON.stringify({
    f: ordina(n.fatti),
    o: ordina(n.ore),
    x: ordina(n.esiti),
    s: [...n.saltati].sort(),
    m: ordina(n.modifiche),
    c: n.snapshot?.calcolatoIl ?? null,
    q: n.quiz.storico.map((t) => `${t.date}|${t.subject}`),
    v: ordina(n.quiz.viste),
    r: ordina(n.quiz.errori),
  });
}

/* =========================================================================
   Collegamento a Neon
   ========================================================================= */

/* =========================================================================
   Più sessioni nella stessa riga (formato 2)
   =========================================================================
   { versione: 2, sessioni: { "<id>": { fatti, ore, saltati, modifiche, snapshot } }, quiz: {…} }
   I campi in cima del formato 1 (una sola sessione) appartengono alla
   sessione che eredita la vecchia chiave: si leggono come suoi e, finché
   esiste, si continuano a scrivere anche lì, così un dispositivo con la
   versione precedente ancora in memoria non perde nulla. */

const RE_SESSIONE = /^[a-z0-9][a-z0-9-]{0,39}$/;
const MAX_SESSIONI = 30;
const CAMPI_STATO = ['fatti', 'ore', 'esiti', 'saltati', 'modifiche', 'snapshot'];

const soloStato = (n) => ({ fatti: n.fatti, ore: n.ore, esiti: n.esiti, saltati: n.saltati, modifiche: n.modifiche, snapshot: n.snapshot });
const haCampiVecchi = (x) => oggetto(x) && CAMPI_STATO.some((k) => x[k] !== undefined && x[k] !== null);

/** Valida dati in uno qualsiasi dei due formati e li porta al formato 2. */
export function normalizzaDati(x, vecchia = null) {
  const sessioni = Object.create(null);
  if (oggetto(x?.sessioni)) {
    for (const [id, st] of Object.entries(x.sessioni).slice(0, MAX_SESSIONI)) {
      if (RE_SESSIONE.test(id) && !['__proto__', 'constructor', 'prototype'].includes(id) && oggetto(st)) sessioni[id] = soloStato(normalizza(st));
    }
  }
  if (vecchia && haCampiVecchi(x)) {
    const daVecchi = soloStato(normalizza(x));
    sessioni[vecchia] = sessioni[vecchia] ? soloStato(unisciStati(sessioni[vecchia], daVecchi)) : daVecchi;
  }
  return { sessioni: { ...sessioni }, quiz: quizValido(x?.quiz, Date.now()) };
}

/** Unisce due insiemi di dati sessione per sessione (stessa regola di `unisciStati`) e i risultati dei quiz. */
export function unisciDati(a, b, vecchia = null) {
  const A = normalizzaDati(a, vecchia);
  const B = normalizzaDati(b, vecchia);
  const sessioni = {};
  for (const id of new Set([...Object.keys(A.sessioni), ...Object.keys(B.sessioni)])) {
    sessioni[id] = soloStato(unisciStati(A.sessioni[id] ?? {}, B.sessioni[id] ?? {}));
  }
  return { sessioni, quiz: unisciQuiz(A.quiz, B.quiz) };
}

export function improntaDati(d, vecchia = null) {
  const n = normalizzaDati(d, vecchia);
  const ids = Object.keys(n.sessioni).sort();
  return JSON.stringify({
    s: ids.map((id) => [id, impronta(n.sessioni[id])]),
    q: n.quiz.storico.map((t) => `${t.date}|${t.subject}`),
    v: Object.entries(n.quiz.viste).sort(([x], [y]) => (x < y ? -1 : 1)),
    r: Object.entries(n.quiz.errori).sort(([x], [y]) => (x < y ? -1 : 1)),
  });
}

/**
 * Cosa si scrive nella riga: formato 2 più, finché la sessione ereditata è
 * quella attiva (`copia`), la sua copia nei campi del formato 1. Dopo, non
 * serve più: nessun dispositivo usa ancora la versione precedente.
 */
export function datiDaScrivere(unito, vecchia = null, copia = true) {
  const dati = { versione: 2, sessioni: unito.sessioni, quiz: unito.quiz };
  if (copia && vecchia && unito.sessioni[vecchia]) Object.assign(dati, unito.sessioni[vecchia]);
  return dati;
}

const TABELLA = 'progressi';
// Ricorda che su questo browser c'è stato un accesso: solo allora l'SDK di
// Neon (circa 640 KB) si carica all'apertura. Altrimenti si carica al login.
const CHIAVE_ACCESSO = 'piano-studi:sync';
const ricorda = (si) => { try { if (si) localStorage.setItem(CHIAVE_ACCESSO, '1'); else localStorage.removeItem(CHIAVE_ACCESSO); } catch { /* niente */ } };
const ricordato = () => { try { return localStorage.getItem(CHIAVE_ACCESSO) === '1'; } catch { return false; } };
const RIPROVA_MS = 60000;

function sessioneScaduta(e) {
  const testo = `${e?.code ?? ''} ${e?.message ?? ''} ${e?.status ?? ''}`.toLowerCase();
  return testo.includes('pgrst301') || testo.includes('pgrst302') || testo.includes('jwt') || testo.includes('401');
}

/**
 * Crea il gestore della sincronizzazione.
 * - `url`: indirizzo del database Neon (https://ep-….neon.tech/neondb), pubblico, senza password.
 * - `carica`: funzione che restituisce i dati locali da sincronizzare (formato 2:
 *   { sessioni: { <id>: stato }, quiz }).
 * - `applica`: funzione che riceve i dati uniti (formato 2) e li salva/mostra.
 * - `sessioneVecchia`: id della sessione a cui appartengono i dati del formato 1.
 * - `avvisa`: funzione chiamata a ogni cambio di stato della sincronizzazione.
 */
export function creaSync({ url: indirizzo, carica, applica, avvisa = () => {}, collegaAccount = () => {}, sessioneVecchia = null, copiaFormato1 = true }) {
  const url = indirizzoDatabase(indirizzo);
  let client = null;
  let utente = null;
  let stato = 'spento'; // spento | caricamento | disconnesso | collegato | in-corso | errore
  let errore = '';
  let ultima = null;
  let timer = null;
  let inCorso = null;
  let ancora = false;

  const imposta = (s, e = '') => { stato = s; errore = e; avvisa(info()); };
  const info = () => ({ stato, errore, ultima, email: utente?.email ?? null, configurato: !!url });

  async function prendiClient() {
    if (client) return client;
    const { createClient } = await import('./vendor/neon.js');
    client = createClient(url);
    return client;
  }

  async function avvia() {
    if (!url) { imposta('spento'); return; }
    if (!ricordato()) { imposta('disconnesso'); return; }
    imposta('caricamento');
    try {
      const c = await prendiClient();
      const { data } = await c.auth.getSession();
      utente = data?.session ? (data.user ?? data.session.user ?? null) : null;
      if (utente) {
        collegaAccount(utente);
        imposta('collegato');
        await sincronizza();
      } else {
        imposta('disconnesso');
      }
    } catch (e) {
      imposta('errore', messaggio(e));
    }
  }

  async function accedi(email, password) {
    const c = await prendiClient();
    const r = await chiamaAuth(() => c.auth.signIn.email({ email, password }));
    utente = r.data?.user ?? null;
    ricorda(true);
    collegaAccount(utente);
    imposta('collegato');
    await sincronizza();
  }

  async function registrati(email, password) {
    const c = await prendiClient();
    const r = await chiamaAuth(() => c.auth.signUp.email({ email, password, name: email.split('@')[0] }));
    utente = r.data?.user ?? null;
    if (!utente) {
      imposta('disconnesso');
      return;
    }
    ricorda(true);
    collegaAccount(utente);
    imposta('collegato');
    await sincronizza();
  }

  async function esci() {
    const c = await prendiClient();
    await c.auth.signOut();
    ricorda(false);
    utente = null;
    imposta('disconnesso');
  }

  /** Scarica lo stato remoto, lo unisce a quello locale e carica il risultato se serve. */
  async function sincronizza() {
    if (!utente) return;
    if (inCorso) { ancora = true; return inCorso; }
    inCorso = (async () => {
      imposta('in-corso');
      try {
        const c = await prendiClient();
        const { data: riga, error } = await c.from(TABELLA).select('user_id, dati').maybeSingle();
        if (error) throw error;
        const locale = carica();
        const remoto = riga?.dati ?? null;
        const v = sessioneVecchia;
        const unito = unisciDati(locale, remoto ?? {}, v);
        if (improntaDati(unito, v) !== improntaDati(locale, v)) applica(unito);
        if (!remoto || remoto.versione !== 2 || improntaDati(unito, v) !== improntaDati(remoto, v)) {
          const dati = datiDaScrivere(unito, v, copiaFormato1);
          const r = riga
            ? await c.from(TABELLA).update({ dati, aggiornato: new Date().toISOString() }).eq('user_id', riga.user_id)
            : await c.from(TABELLA).insert({ dati });
          if (r.error) throw r.error;
        }
        ultima = new Date();
        imposta('collegato');
      } catch (e) {
        if (sessioneScaduta(e)) {
          utente = null;
          imposta('disconnesso', 'Sessione scaduta: accedi di nuovo.');
        } else {
          imposta('errore', messaggio(e));
          programma(RIPROVA_MS); // nuovo tentativo più tardi (rete assente, servizio non raggiungibile)
        }
      } finally {
        inCorso = null;
        if (ancora) { ancora = false; programma(500); }
      }
    })();
    return inCorso;
  }

  /** Dopo una modifica locale: sincronizza fra poco, raggruppando le modifiche ravvicinate. */
  function programma(ms = 2000) {
    if (!utente) return;
    clearTimeout(timer);
    timer = setTimeout(() => { sincronizza(); }, ms);
  }

  return { avvia, accedi, registrati, esci, sincronizza, programma, info };
}

/**
 * Accetta sia l'indirizzo del database (https://ep-….neon.tech/neondb) sia
 * l'«API URL» della Data API mostrato in console
 * (https://ep-….apirest.….neon.tech/neondb/rest/v1) e restituisce il primo,
 * da cui l'SDK ricava gli indirizzi di login e dei dati.
 */
export function indirizzoDatabase(indirizzo) {
  if (!indirizzo) return '';
  try {
    const u = new URL(indirizzo.trim());
    u.hostname = u.hostname.replace('.apirest.', '.').replace('.neonauth.', '.');
    const percorso = u.pathname.replace(/\/(rest\/v1|auth)\/?$/, '').replace(/\/+$/, '');
    return `${u.protocol}//${u.host}${percorso}`;
  } catch {
    return '';
  }
}

/** L'SDK a volte restituisce l'errore, a volte lo lancia: in entrambi i casi diventa un messaggio in italiano. */
async function chiamaAuth(fn) {
  let r;
  try {
    r = await fn();
  } catch (e) {
    throw new Error(traduci(e));
  }
  if (r?.error) throw new Error(traduci(r.error));
  return r;
}

function messaggio(e) {
  if (!e) return 'Errore sconosciuto.';
  if (typeof e === 'string') return e;
  if (e.message?.includes('Failed to fetch') || e.name === 'TypeError') return 'Connessione non riuscita.';
  return e.message || e.error_description || 'Errore di sincronizzazione.';
}

function traduci(err) {
  const m = `${err?.message ?? ''} ${err?.code ?? ''} ${err?.error?.message ?? ''}`.toLowerCase();
  if (m.includes('failed to fetch') || m.includes('network')) return 'Connessione non riuscita: controlla la rete e riprova.';
  if (m.includes('invalid') && (m.includes('password') || m.includes('credential') || m.includes('email'))) return 'Email o password non corretti.';
  if (m.includes('exist')) return 'Esiste già un account con questa email: usa «Accedi».';
  if (m.includes('short') || m.includes('length')) return 'La password è troppo corta.';
  if (m.includes('origin')) return 'Questo sito non è tra i domini consentiti nel progetto Neon.';
  if (m.includes('verif')) return 'Devi prima confermare l\'email.';
  return err?.message || 'Operazione non riuscita.';
}
