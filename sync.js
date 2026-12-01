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
  const fatti = {};
  const saltati = [];
  const modifiche = {};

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
  if (sa && sb) snapshot = (sb.calcolatoIl ?? '') > (sa.calcolatoIl ?? '') ? sb : sa;

  return { fatti, saltati, modifiche, snapshot };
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

function normalizza(s) {
  return {
    fatti: s?.fatti && typeof s.fatti === 'object' ? s.fatti : {},
    saltati: Array.isArray(s?.saltati) ? s.saltati.filter((d) => typeof d === 'string') : [],
    modifiche: s?.modifiche && typeof s.modifiche === 'object' ? s.modifiche : {},
    snapshot: s?.snapshot && typeof s.snapshot === 'object' ? s.snapshot : null,
  };
}

/** Rappresentazione stabile della parte sincronizzata, per capire se è cambiato qualcosa. */
export function impronta(s) {
  const n = normalizza(s);
  const ordina = (o) => Object.fromEntries(Object.entries(o).sort(([x], [y]) => (x < y ? -1 : 1)));
  return JSON.stringify({
    f: ordina(n.fatti),
    s: [...n.saltati].sort(),
    m: ordina(n.modifiche),
    c: n.snapshot?.calcolatoIl ?? null,
  });
}

/* =========================================================================
   Collegamento a Neon
   ========================================================================= */

const TABELLA = 'progressi';

/**
 * Crea il gestore della sincronizzazione.
 * - `url`: indirizzo del database Neon (https://ep-….neon.tech/neondb), pubblico, senza password.
 * - `carica`: funzione che restituisce lo stato locale da sincronizzare.
 * - `applica`: funzione che riceve lo stato unito e lo salva/mostra.
 * - `avvisa`: funzione chiamata a ogni cambio di stato della sincronizzazione.
 */
export function creaSync({ url: indirizzo, carica, applica, avvisa = () => {} }) {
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
    imposta('caricamento');
    try {
      const c = await prendiClient();
      const { data } = await c.auth.getSession();
      utente = data?.session ? (data.user ?? data.session.user ?? null) : null;
      if (utente) {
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
    imposta('collegato');
    await sincronizza();
  }

  async function esci() {
    const c = await prendiClient();
    await c.auth.signOut();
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
        const unito = remoto ? unisciStati(locale, remoto) : unisciStati(locale, {});
        if (impronta(unito) !== impronta(locale)) applica(unito);
        if (!remoto || impronta(unito) !== impronta(remoto)) {
          const dati = { versione: 1, ...unito };
          const r = riga
            ? await c.from(TABELLA).update({ dati, aggiornato: new Date().toISOString() }).eq('user_id', riga.user_id)
            : await c.from(TABELLA).insert({ dati });
          if (r.error) throw r.error;
        }
        ultima = new Date();
        imposta('collegato');
      } catch (e) {
        imposta('errore', messaggio(e));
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
