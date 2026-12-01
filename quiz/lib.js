/*
  Librerie comuni per la banca domande.

  STRUTTURA
  - materie/<materia>/_materia.js   chiama registerSubject(...) e va caricato PRIMA degli argomenti
  - materie/<materia>/<argomento>.js chiama registerTopic(...): l'argomento finisce nell'ultima materia registrata
  Per aggiungere una materia: crea la cartella, il file _materia.js, gli argomenti, e aggiungi i <script> in index.html
  (prima _materia.js, poi gli argomenti, nell'ordine in cui vuoi vederli).

  registerSubject(chiave, { name, short, blurb, glyph, colors: { light: [accento, sfondo tenue], dark: [accento, sfondo tenue] } })
  registerTopic(chiave, { name, blurb, questions })

  Una voce dell'array `questions` può essere:
   1) una domanda statica:  [livello, testo, corretta, [errata1, errata2, errata3], spiegazione]
   2) un generatore:        () => [livello, testo, corretta, [errata1, errata2, errata3], spiegazione]
      (la funzione viene richiamata a ogni quiz, quindi i dati cambiano ogni volta)
  Livello: "F" facile, "M" media, "D" difficile.
  Formule in LaTeX tra $...$ (KaTeX). Numeri decimali con la virgola: 2{,}5
*/
const r = String.raw;
const SUBJECTS = {};
const TOPICS = {};
let CURRENT_SUBJECT = null;

function registerSubject(key, def) {
  SUBJECTS[key] = Object.assign({}, def, { key, topics: [] });
  CURRENT_SUBJECT = key;
}
function registerTopic(key, def) {
  const s = def.subject || CURRENT_SUBJECT;
  if (!s || !SUBJECTS[s]) throw new Error("registerTopic(" + key + "): nessuna materia registrata prima");
  const id = s + "/" + key;
  TOPICS[id] = Object.assign({}, def, { key, id, subject: s });
  SUBJECTS[s].topics.push(id);
}

const G = (() => {
  const dec = (x) => String(x).replace(".", "{,}");
  const api = {
    /** intero casuale in [a, b] */
    int: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
    /** numero casuale in [a, b] con passo `step` (default 1) */
    rnd: (a, b, step = 1) => Number((a + step * Math.floor(Math.random() * (Math.round((b - a) / step) + 1))).toPrecision(12)),
    pick: (arr) => arr[Math.floor(Math.random() * arr.length)],
    shuffle: (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
    /** numero in LaTeX: virgola decimale, notazione scientifica se |x|<1e-2 o >=1e4. Es. n(0.000125) -> 1{,}25\cdot10^{-4} */
    n(x, sig = 3) {
      if (x === 0) return "0";
      const a = Math.abs(x);
      if (a >= 1e4 || a < 1e-2) {
        let e = Math.floor(Math.log10(a));
        let m = Number((x / Math.pow(10, e)).toPrecision(sig));
        if (Math.abs(m) >= 10) { m = Number((m / 10).toPrecision(sig)); e += 1; }
        return (m === 1 ? "" : m === -1 ? "-" : dec(m) + "\\cdot") + "10^{" + e + "}";
      }
      return dec(Number(x.toPrecision(sig)));
    },
    /** numero + unità in LaTeX. Es. u(2.5, "\\text{mH}") -> 2{,}5\ \text{mH} */
    u: (x, unit, sig = 3) => api.n(x, sig) + "\\ " + unit,
    /**
     * Costruisce risposta corretta + 3 errate distinte a partire da numeri.
     * c = valore corretto; cands = valori errati candidati (almeno 3 diversi da c); fmt = numero -> stringa LaTeX con $...$
     * Restituisce { good, bad }. Lancia un errore se non ci sono 3 errate distinte (il test lo segnala).
     */
    mc(c, cands, fmt) {
      const good = fmt(c); const seen = new Set([good]); const bad = [];
      // se i candidati coincidono tra loro (succede con certi numeri casuali) si aggiungono errate di riserva
      const spare = c === 0 ? [1, -1, 2, -2, 0.5] : [-c, c * 2, c / 2, c * 3, c / 3, c * 10, c / 10, c + 1, c - 1, c + 2];
      for (const v of cands.concat(spare)) { if (!isFinite(v)) continue; const s = fmt(v); if (!seen.has(s)) { seen.add(s); bad.push(s); } if (bad.length === 3) break; }
      if (bad.length < 3) throw new Error("mc: servono 3 errate distinte per " + good);
      return { good, bad };
    }
  };
  return api;
})();
