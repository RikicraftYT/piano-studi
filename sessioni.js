// Sessioni d'esame: elenco, scelta della sessione da mostrare e chiavi di
// salvataggio nel browser. Usato sia dal piano (app.js) sia dai quiz.
//
// sessioni/indice.json:
//   { "attiva": "<id>", "sincronizzazione": { "neonUrl": "…" },
//     "sessioni": [ { "id": "<id>", "titolo": "…", "file": "sessioni/<id>/piano.json",
//                     "chiaveVecchia": "piano-studi:v1" } ] }
// La sessione attiva è quella su cui si lavora; le altre sono in archivio (sola lettura).

import { unisciStati } from './sync.js';
import { hashStringa } from './scheduler.js';

export const RE_ID_SESSIONE = /^[a-z0-9][a-z0-9-]{0,39}$/;
const PARAMETRO = 'sessione';
const CHIAVE_TEMA = 'piano-studi:tema';
export const TEMI = ['auto', 'light', 'dark'];

/** Scarica e controlla l'indice delle sessioni. */
export async function caricaIndice(base = '') {
  const r = await fetch(`${base}sessioni/indice.json`, { cache: 'no-cache' });
  if (!r.ok) throw new Error(`indice: ${r.status}`);
  const indice = await r.json();
  const sessioni = (Array.isArray(indice?.sessioni) ? indice.sessioni : [])
    .filter((s) => s && RE_ID_SESSIONE.test(s.id) && typeof s.file === 'string');
  if (!sessioni.length) throw new Error('indice senza sessioni');
  const attiva = sessioni.some((s) => s.id === indice.attiva) ? indice.attiva : sessioni.at(-1).id;
  return { ...indice, sessioni, attiva };
}

/** La sessione da mostrare: quella chiesta con ?sessione=<id> se esiste, altrimenti l'attiva. */
export function sessioneScelta(indice, search = location.search) {
  const chiesta = new URLSearchParams(search).get(PARAMETRO);
  const s = indice.sessioni.find((x) => x.id === chiesta) ?? indice.sessioni.find((x) => x.id === indice.attiva);
  return { ...s, archivio: s.id !== indice.attiva };
}

/** Indirizzo di una pagina per una sessione (l'attiva non ha bisogno del parametro). */
export function urlSessione(indice, id, pagina = './') {
  const p = new URLSearchParams(location.search);
  if (id === indice.attiva) p.delete(PARAMETRO); else p.set(PARAMETRO, id);
  const q = p.toString();
  return `${pagina}${q ? `?${q}` : ''}`;
}

/** Chiave del browser con i progressi di una sessione (con data simulata: una copia a parte). */
export function chiaveSessione(id, prova = false) {
  return `piano-studi:s:${id}${prova ? ':prova' : ''}`;
}

/**
 * Prima apertura dopo l'arrivo delle sessioni: i progressi salvati con la
 * vecchia chiave unica passano alla sessione che la eredita. La vecchia chiave
 * resta com'è, come copia di sicurezza; se nel frattempo la versione
 * precedente (ancora in memoria) ci ha scritto, quelle modifiche si uniscono
 * per orario a quelle nuove, così non si perde nulla.
 */
export function migraChiavi(indice) {
  try {
    for (const s of indice.sessioni) {
      if (!s.chiaveVecchia) continue;
      for (const prova of [false, true]) {
        const vecchia = `${s.chiaveVecchia}${prova ? ':prova' : ''}`;
        const nuova = chiaveSessione(s.id, prova);
        const dati = localStorage.getItem(vecchia);
        if (!dati) continue;
        const attuale = localStorage.getItem(nuova);
        if (attuale === null) { localStorage.setItem(nuova, dati); localStorage.setItem(`${nuova}:unita`, String(hashStringa(dati))); continue; }
        const impronta = String(hashStringa(dati));
        if (localStorage.getItem(`${nuova}:unita`) === impronta) continue; // già unita così com'è
        const n = JSON.parse(attuale);
        const u = unisciStati(n, JSON.parse(dati));
        localStorage.setItem(nuova, JSON.stringify({ ...n, fatti: u.fatti, ore: u.ore, saltati: u.saltati, modifiche: u.modifiche, snapshot: u.snapshot }));
        localStorage.setItem(`${nuova}:unita`, impronta);
      }
    }
    if (localStorage.getItem(CHIAVE_TEMA) === null) {
      for (const s of indice.sessioni) {
        const t = s.chiaveVecchia && JSON.parse(localStorage.getItem(s.chiaveVecchia) || '{}').tema;
        if (TEMI.includes(t)) { localStorage.setItem(CHIAVE_TEMA, t); break; }
      }
    }
  } catch { /* archiviazione non disponibile */ }
}

/** Stati salvati nel browser di tutte le sessioni (per la sincronizzazione). */
export function leggiSessioniLocali(indice, escludi = null, prova = false) {
  const out = {};
  for (const s of indice.sessioni) {
    if (s.id === escludi) continue;
    try {
      const raw = localStorage.getItem(chiaveSessione(s.id, prova));
      if (raw) out[s.id] = JSON.parse(raw);
    } catch { /* dato illeggibile: si ignora */ }
  }
  return out;
}

/** Scrive nel browser lo stato di una sessione che non è quella aperta, tenendo il resto (tema, account). */
export function scriviSessioneLocale(id, stato, prova = false) {
  try {
    const k = chiaveSessione(id, prova);
    const prima = JSON.parse(localStorage.getItem(k) || '{}');
    localStorage.setItem(k, JSON.stringify({ ...prima, ...stato }));
  } catch { /* spazio pieno o archiviazione bloccata */ }
}

/* ---------- Tema, uguale per tutte le sessioni e per i quiz ---------- */

export function leggiTema() {
  try {
    // Se il tema non è ancora stato spostato nella sua chiave, vale quello della versione precedente.
    const t = localStorage.getItem(CHIAVE_TEMA) ?? JSON.parse(localStorage.getItem('piano-studi:v1') || '{}').tema;
    return TEMI.includes(t) ? t : 'auto';
  } catch {
    return 'auto';
  }
}

export function salvaTema(t) {
  try { localStorage.setItem(CHIAVE_TEMA, TEMI.includes(t) ? t : 'auto'); } catch { /* niente */ }
}
