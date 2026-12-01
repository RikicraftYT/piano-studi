// Motore di pianificazione: trasforma materie, argomenti e ore disponibili
// in sessioni di studio assegnate ai giorni. Nessuna dipendenza dal DOM,
// così è testabile anche fuori dal browser.

/* ---------- Date (stringhe ISO "AAAA-MM-GG", calcoli in UTC) ---------- */

export function parseISO(s) {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

export function toISO(date) {
  return date.toISOString().slice(0, 10);
}

export function addDays(s, n) {
  const d = parseISO(s);
  d.setUTCDate(d.getUTCDate() + n);
  return toISO(d);
}

/** Giorni da `a` a `b` (positivo se b è dopo a). */
export function diffDays(a, b) {
  return Math.round((parseISO(b) - parseISO(a)) / 86400000);
}

/** 0 = lunedì … 6 = domenica */
export function weekday(s) {
  return (parseISO(s).getUTCDay() + 6) % 7;
}

export function lunediDi(s) {
  return addDays(s, -weekday(s));
}

export function oggiISO(now = new Date()) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/* ---------- Blocchi di lavoro ---------- */

const arrotonda15 = (min) => Math.max(0, Math.round(min / 15) * 15);

/** Divide `minuti` in blocchi da al massimo `max`, multipli di 15 e il più possibile uguali. */
function dividi(minuti, max) {
  if (minuti <= 0) return [];
  const n = Math.ceil(minuti / max);
  const quarti = minuti / 15;
  const base = Math.floor(quarti / n);
  let resto = quarti - base * n;
  const out = [];
  for (let i = 0; i < n; i++) {
    const q = base + (resto > 0 ? 1 : 0);
    if (resto > 0) resto--;
    out.push(q * 15);
  }
  return out.filter((x) => x > 0);
}

const TITOLI_RIPASSO = ['Ripasso generale', "Simulazione d'esame", 'Ripasso dei punti deboli'];

/**
 * Trasforma ogni argomento in uno o più blocchi (teoria, poi esercizi)
 * e aggiunge i blocchi di ripasso finale di ogni materia.
 * Gli id dei blocchi non dipendono dalle date: le spunte restano valide
 * anche quando il piano viene ricalcolato.
 */
export function costruisciBlocchi(piano) {
  const max = piano.impostazioni?.durataBlocco ?? 90;
  const blocchi = [];

  for (const m of piano.materie) {
    let ordine = 0;

    for (const a of m.argomenti ?? []) {
      const totale = arrotonda15((a.ore ?? m.oreArgomento ?? 2) * 60);
      const quota = a.esercizi === false ? 0 : (a.quotaEsercizi ?? m.quotaEsercizi ?? 0);
      const minEs = arrotonda15(totale * quota);
      const minTeo = totale - minEs;
      const parti = [
        ...dividi(minTeo, max).map((d) => ({ tipo: a.tipo ?? 'teoria', durata: d })),
        ...dividi(minEs, max).map((d) => ({ tipo: 'esercizi', durata: d })),
      ];
      const perTipo = {};
      parti.forEach((p) => { perTipo[p.tipo] = (perTipo[p.tipo] ?? 0) + 1; });
      const contatori = {};

      for (const p of parti) {
        contatori[p.tipo] = (contatori[p.tipo] ?? 0) + 1;
        blocchi.push({
          id: `${m.id}.${a.id}.${p.tipo[0]}${contatori[p.tipo]}`,
          materia: m.id,
          argomento: a.id,
          titolo: a.titolo,
          tipo: p.tipo,
          durata: p.durata,
          indice: contatori[p.tipo],
          di: perTipo[p.tipo],
          fase: 'studio',
          ordine: ordine++,
          disponibileDal: a.disponibileDal ?? null,
          fattoIniziale: !!a.fatto,
        });
      }
    }

    const rip = m.ripasso ?? {};
    const tipoSim = m.tipoRipasso === 'quiz' ? 'quiz' : 'esercizi';
    const durate = dividi(arrotonda15((rip.ore ?? 0) * 60), max);
    durate.forEach((d, i) => {
      const ultimo = i === durate.length - 1 && durate.length > 1;
      const k = i % TITOLI_RIPASSO.length;
      blocchi.push({
        id: `${m.id}.ripasso.${i + 1}`,
        materia: m.id,
        argomento: null,
        titolo: ultimo ? 'Ripasso finale' : TITOLI_RIPASSO[k],
        tipo: !ultimo && k === 1 ? tipoSim : 'ripasso',
        durata: d,
        indice: i + 1,
        di: durate.length,
        fase: 'ripasso',
        ordine: ordine++,
        disponibileDal: null,
        fattoIniziale: false,
      });
    });
  }
  return blocchi;
}

/* ---------- Disponibilità ---------- */

function espandiIntervalli(voci = []) {
  const mappa = new Map();
  for (const v of voci) {
    if (typeof v === 'string') { mappa.set(v, ''); continue; }
    const dal = v.data ?? v.dal;
    const al = v.al ?? dal;
    if (!dal) continue;
    for (let d = dal; d <= al; d = addDays(d, 1)) mappa.set(d, v.nota ?? '');
  }
  return mappa;
}

/**
 * Restituisce una funzione che, per ogni data, dice quanti minuti di studio
 * sono disponibili e perché (feriale, weekend, eccezione, non disponibile, esame).
 */
export function creaDisponibilita(piano, saltati = []) {
  const imp = piano.impostazioni ?? {};
  const settimana = imp.oreSettimanali ?? [3, 3, 3, 3, 3, 5, 5];
  const nonDisp = espandiIntervalli(imp.giorniNonDisponibili);
  const eccezioni = new Map();
  for (const e of imp.eccezioni ?? []) {
    const dal = e.data ?? e.dal;
    const al = e.al ?? dal;
    for (let d = dal; d <= al; d = addDays(d, 1)) eccezioni.set(d, e);
  }
  const saltatiSet = new Set(saltati);
  const esami = new Map();
  for (const m of piano.materie) {
    if (!m.esame?.data) continue;
    if (!esami.has(m.esame.data)) esami.set(m.esame.data, []);
    esami.get(m.esame.data).push(m.id);
  }
  const studioNelGiornoEsame = imp.studioNelGiornoEsame ?? false;

  return function disponibilita(data) {
    const esamiOggi = esami.get(data) ?? [];
    if (saltatiSet.has(data)) return { minuti: 0, motivo: 'saltato', nota: 'Giorno saltato', esami: esamiOggi };
    if (nonDisp.has(data)) return { minuti: 0, motivo: 'non-disponibile', nota: nonDisp.get(data), esami: esamiOggi };
    let ore = settimana[weekday(data)] ?? 0;
    let motivo = weekday(data) >= 5 ? 'weekend' : 'feriale';
    let nota = '';
    if (eccezioni.has(data)) {
      const e = eccezioni.get(data);
      ore = e.ore ?? 0;
      motivo = 'eccezione';
      nota = e.nota ?? '';
    }
    if (esamiOggi.length && !studioNelGiornoEsame) {
      return { minuti: 0, motivo: 'esame', nota, esami: esamiOggi };
    }
    return { minuti: Math.round(ore * 60), motivo, nota, esami: esamiOggi };
  };
}

/* ---------- Pianificazione ---------- */

const PESO_PRIORITA = { alta: 1.15, normale: 1, bassa: 0.85 };
const TOLLERANZA = 15; // minuti che si possono sforare in un giorno
const MINIMO_UTILE = 30; // sotto questa soglia il giorno è considerato pieno

/**
 * Assegna i blocchi ai giorni a partire da `da`.
 * Strategia: giorno per giorno, si dà il prossimo blocco alla materia più
 * "sotto pressione" (lavoro rimasto / tempo disponibile prima della sua
 * scadenza). Negli ultimi giorni prima di ogni esame la materia ha la
 * precedenza e si fa ripasso. Al massimo `maxMateriePerGiorno` materie al giorno.
 *
 * @returns {{assegnazioni: Object<string,string>, nonPianificati: string[]}}
 */
export function pianifica(piano, blocchi, { da, saltati = [] } = {}) {
  const imp = piano.impostazioni ?? {};
  const maxMaterie = imp.maxMateriePerGiorno ?? 2;
  const disponibilita = creaDisponibilita(piano, saltati);

  const materie = piano.materie.filter((m) => m.esame?.data && m.esame.data > da);
  const assegnazioni = {};
  const nonPianificati = [];

  // Blocchi di materie senza esame futuro: non pianificabili.
  const idsMaterie = new Set(materie.map((m) => m.id));
  for (const b of blocchi) if (!idsMaterie.has(b.materia)) nonPianificati.push(b.id);
  if (!materie.length) return { assegnazioni, nonPianificati };

  const ultimoEsame = materie.reduce((x, m) => (m.esame.data > x ? m.esame.data : x), da);
  const giorni = [];
  for (let d = da; d < ultimoEsame; d = addDays(d, 1)) giorni.push(d);
  const capacita = giorni.map((d) => disponibilita(d).minuti);
  const prefisso = [0];
  capacita.forEach((c, i) => prefisso.push(prefisso[i] + c));
  const capTra = (i, j) => (j > i ? prefisso[Math.min(j, giorni.length)] - prefisso[Math.max(i, 0)] : 0);

  const st = materie.map((m) => {
    const propri = blocchi.filter((b) => b.materia === m.id).sort((a, b) => a.ordine - b.ordine);
    const indiceEsame = diffDays(da, m.esame.data);
    // Finestra di ripasso: gli ultimi `giorni` giorni utili prima dell'esame,
    // allargata se in quei giorni non ci sono abbastanza ore per tutto il ripasso.
    const voluti = m.ripasso?.giorni ?? 0;
    const minutiRipasso = propri.filter((b) => b.fase === 'ripasso').reduce((s, b) => s + b.durata, 0);
    let inizioRipasso = indiceEsame;
    let trovati = 0;
    let accumulati = 0;
    for (let i = Math.min(indiceEsame, giorni.length) - 1; i >= 0; i--) {
      const bastano = trovati >= voluti && accumulati >= minutiRipasso;
      if (bastano || trovati >= voluti * 2 + 3) break;
      if (capacita[i] >= MINIMO_UTILE) { trovati++; accumulati += capacita[i]; inizioRipasso = i; }
    }
    if (!voluti && !minutiRipasso) inizioRipasso = indiceEsame;
    return {
      m,
      peso: PESO_PRIORITA[m.priorita] ?? 1,
      studio: propri.filter((b) => b.fase === 'studio'),
      ripasso: propri.filter((b) => b.fase === 'ripasso'),
      indiceEsame,
      inizioRipasso,
    };
  });

  const minuti = (lista) => lista.reduce((s, b) => s + b.durata, 0);

  for (let i = 0; i < giorni.length; i++) {
    const data = giorni[i];
    let libero = capacita[i];
    const materieOggi = new Map(); // id -> blocchi assegnati oggi

    while (libero >= MINIMO_UTILE) {
      let scelta = null;
      let miglior = -Infinity;

      for (const s of st) {
        if (i >= s.indiceEsame) continue;
        if (!materieOggi.has(s.m.id) && materieOggi.size >= maxMaterie) continue;

        const inRipasso = i >= s.inizioRipasso;
        const candidati = inRipasso ? [...s.studio, ...s.ripasso] : s.studio;
        const prossimo = candidati.find((b) => !b.disponibileDal || b.disponibileDal <= data);
        if (!prossimo || prossimo.durata > libero + TOLLERANZA) continue;

        let pressione;
        if (inRipasso) {
          const resto = minuti(s.studio) + minuti(s.ripasso);
          pressione = 10 + resto / Math.max(capTra(i, s.indiceEsame), 1);
        } else {
          pressione = minuti(s.studio) / Math.max(capTra(i, s.inizioRipasso), 1);
        }
        let punteggio = pressione * s.peso;
        // Varietà: dopo un blocco della stessa materia, le altre guadagnano spazio.
        const giaOggi = materieOggi.get(s.m.id) ?? 0;
        if (giaOggi) punteggio *= Math.pow(0.7, giaOggi);

        if (punteggio > miglior) { miglior = punteggio; scelta = { s, b: prossimo }; }
      }

      if (!scelta) break;
      const { s, b } = scelta;
      assegnazioni[b.id] = data;
      libero -= b.durata;
      materieOggi.set(s.m.id, (materieOggi.get(s.m.id) ?? 0) + 1);
      s.studio = s.studio.filter((x) => x !== b);
      s.ripasso = s.ripasso.filter((x) => x !== b);
    }
  }

  for (const s of st) for (const b of [...s.studio, ...s.ripasso]) nonPianificati.push(b.id);
  return { assegnazioni, nonPianificati };
}

/** Hash breve e stabile di una stringa (per capire se piano.json è cambiato). */
export function hashStringa(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}
