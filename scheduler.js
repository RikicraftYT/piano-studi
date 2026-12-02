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

/* ---------- Appelli ---------- */

/**
 * Tutti gli appelli di una materia, in ordine. L'ultimo è la scadenza di
 * preparazione; i precedenti sono tentativi (si provano con quello che si sa).
 */
export function appelliDi(m) {
  const lista = [...(m.esame?.appelli ?? []), m.esame?.data].filter(Boolean);
  return [...new Set(lista)].sort();
}

/* ---------- Blocchi di lavoro ---------- */

const arrotonda15 = (min) => Math.max(0, Math.round(min / 15) * 15);

/** Divide `minuti` in blocchi da al massimo `max`, multipli di 15 e il più possibile uguali. */
function dividi(minuti, max) {
  if (minuti <= 0) return [];
  // Durata massima valida: multiplo di 15, almeno 15 (protegge da valori sbagliati in piano.json).
  max = Math.max(15, Math.floor((Number(max) || 90) / 15) * 15);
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
        ...dividi(minEs, max).map((d) => ({ tipo: m.tipoEsercizi ?? 'esercizi', durata: d })),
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
          rif: a.rif ?? null,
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
    const durate = dividi(arrotonda15((rip.ore ?? 0) * 60), Math.min(max, 60));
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

    // Ripasso prima di ogni appello che non è l'ultimo: si ripassa quello che si
    // è studiato fin lì, per provare l'esame.
    const appelli = appelliDi(m);
    const orePre = m.esame?.preAppello?.ore ?? 4;
    appelli.slice(0, -1).forEach((dataAppello, k) => {
      const dPre = dividi(arrotonda15(orePre * 60), Math.min(max, 60));
      dPre.forEach((d, i) => {
        blocchi.push({
          id: `${m.id}.pre${k + 1}.${i + 1}`,
          materia: m.id,
          argomento: null,
          titolo: `Ripasso per il ${k + 1}° appello`,
          tipo: i === dPre.length - 1 && dPre.length > 1 ? (m.tipoRipasso === 'quiz' ? 'quiz' : 'esercizi') : 'ripasso',
          durata: d,
          indice: i + 1,
          di: dPre.length,
          fase: 'preappello',
          appello: dataAppello,
          ordine: ordine++,
          disponibileDal: null,
          fattoIniziale: false,
        });
      });
    });

    // Preparazione dell'orale, tra lo scritto e l'orale.
    const orale = m.esame?.orale;
    if (orale?.data) {
      const dOr = dividi(arrotonda15((orale.ore ?? 8) * 60), Math.min(max, 60));
      dOr.forEach((d, i) => {
        blocchi.push({
          id: `${m.id}.orale.${i + 1}`,
          materia: m.id,
          argomento: null,
          titolo: i === dOr.length - 1 && dOr.length > 1 ? "Simulazione dell'orale" : "Preparazione all'orale",
          tipo: 'ripasso',
          durata: d,
          indice: i + 1,
          di: dOr.length,
          fase: 'orale',
          ordine: ordine++,
          disponibileDal: null,
          fattoIniziale: false,
        });
      });
    }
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
  // Periodi con un orario settimanale diverso (es. mesi di lezione).
  const periodi = (imp.periodi ?? []).filter((p) => p.dal && p.al);
  const saltatiSet = new Set(saltati);
  const esami = new Map();
  const orali = new Map();
  const aggiungi = (mappa, data, id) => {
    if (!mappa.has(data)) mappa.set(data, []);
    mappa.get(data).push(id);
  };
  for (const m of piano.materie) {
    for (const d of appelliDi(m)) aggiungi(esami, d, m.id);
    if (m.esame?.orale?.data) aggiungi(orali, m.esame.orale.data, m.id);
  }
  const studioNelGiornoEsame = imp.studioNelGiornoEsame ?? false;

  return function disponibilita(data) {
    const esamiOggi = esami.get(data) ?? [];
    const oraliOggi = orali.get(data) ?? [];
    const base = { esami: esamiOggi, orali: oraliOggi };
    if (saltatiSet.has(data)) return { ...base, minuti: 0, motivo: 'saltato', nota: 'Giorno saltato' };
    if (nonDisp.has(data)) return { ...base, minuti: 0, motivo: 'non-disponibile', nota: nonDisp.get(data) };
    const periodo = periodi.find((p) => data >= p.dal && data <= p.al);
    const orario = periodo?.oreSettimanali ?? settimana;
    let ore = orario[weekday(data)] ?? 0;
    let motivo = weekday(data) >= 5 ? 'weekend' : 'feriale';
    let nota = '';
    if (eccezioni.has(data)) {
      const e = eccezioni.get(data);
      ore = e.ore ?? 0;
      motivo = 'eccezione';
      nota = e.nota ?? '';
    }
    if ((esamiOggi.length || oraliOggi.length) && !studioNelGiornoEsame) {
      return { ...base, minuti: 0, motivo: 'esame', nota };
    }
    return { ...base, minuti: Math.round(ore * 60), motivo, nota };
  };
}

/* ---------- Pianificazione ---------- */

const PESO_PRIORITA = { massima: 3, alta: 1.15, normale: 1, bassa: 0.85 };
// Con blocchi lunghi si può sforare un giorno di 15 minuti e un ritaglio sotto
// i 30 minuti non si usa; con blocchi da 15 minuti il giorno si riempie esatto.
const TOLLERANZA_BASE = 15; // minuti che si possono sforare in un giorno
const MINIMO_UTILE_BASE = 30; // sotto questa soglia il giorno è considerato pieno
const LIMITE_CREDITO = 600; // minuti
const SOGLIA_CRITICA = 0.75; // quota di ore oltre cui una scadenza è considerata stretta

/**
 * Assegna i blocchi ai giorni a partire da `da`.
 *
 * Strategia "a quote": ogni giorno ogni materia matura un credito di minuti
 * proporzionale alla sua urgenza (lavoro rimasto / ore disponibili prima del
 * suo ripasso finale) e il prossimo blocco va alla materia con più credito.
 * Così si studiano più materie in parallelo, con più tempo a quelle con
 * l'esame vicino, invece di finire una materia e poi passare alla successiva.
 * Hanno la precedenza le materie il cui lavoro, sommato a quello degli esami
 * precedenti, satura le ore rimaste fino al loro esame.
 * Negli ultimi giorni prima di ogni esame la materia ha la precedenza e si fa
 * ripasso; tra scritto e orale si prepara l'orale.
 * Al massimo `maxMateriePerGiorno` materie al giorno.
 *
 * @returns {{assegnazioni: Object<string,string>, nonPianificati: string[]}}
 */
export function pianifica(piano, blocchi, { da, saltati = [], occupati = {} } = {}) {
  const imp = piano.impostazioni ?? {};
  const passo = Math.max(15, Math.floor((Number(imp.durataBlocco) || 90) / 15) * 15);
  const TOLLERANZA = passo > 15 ? TOLLERANZA_BASE : 0;
  const MINIMO_UTILE = Math.min(MINIMO_UTILE_BASE, passo);
  const maxMaterie = imp.maxMateriePerGiorno ?? 2;
  const disponibilita = creaDisponibilita(piano, saltati);
  const ultimoAppello = (m) => appelliDi(m).at(-1);
  const fineMateria = (m) => (m.esame?.orale?.data > ultimoAppello(m) ? m.esame.orale.data : ultimoAppello(m));

  const materie = piano.materie.filter((m) => ultimoAppello(m) && fineMateria(m) > da);
  const assegnazioni = {};
  const nonPianificati = [];

  // Blocchi di materie senza esame futuro: non pianificabili.
  const idsMaterie = new Set(materie.map((m) => m.id));
  for (const b of blocchi) if (!idsMaterie.has(b.materia)) nonPianificati.push(b.id);
  if (!materie.length) return { assegnazioni, nonPianificati };

  const ultimo = materie.reduce((x, m) => (fineMateria(m) > x ? fineMateria(m) : x), da);
  const giorni = [];
  for (let d = da; d < ultimo; d = addDays(d, 1)) giorni.push(d);
  // `occupati`: minuti già usati in un giorno da sessioni che restano dove sono
  // (per esempio quelle già fatte oggi).
  const capacita = giorni.map((d) => Math.max(0, disponibilita(d).minuti - (occupati[d] ?? 0)));
  const prefisso = [0];
  capacita.forEach((c, i) => prefisso.push(prefisso[i] + c));
  const capTra = (i, j) => (j > i ? prefisso[Math.min(j, giorni.length)] - prefisso[Math.max(i, 0)] : 0);
  const minuti = (lista) => lista.reduce((s, b) => s + b.durata, 0);

  const st = materie.map((m) => {
    const propri = blocchi.filter((b) => b.materia === m.id).sort((a, b) => a.ordine - b.ordine);
    const indiceEsame = diffDays(da, ultimoAppello(m));
    const indiceOrale = m.esame.orale?.data ? diffDays(da, m.esame.orale.data) : indiceEsame;
    const voluti = m.ripasso?.giorni ?? 0;
    const minutiRipasso = minuti(propri.filter((b) => b.fase === 'ripasso'));

    // Le finestre di ripasso prima degli appelli intermedi si calcolano dopo,
    // tutte insieme, perché non si sovrappongano tra materie diverse.
    const finestrePre = [];
    return {
      m,
      peso: PESO_PRIORITA[m.priorita] ?? 1,
      studio: propri.filter((b) => b.fase === 'studio'),
      ripasso: propri.filter((b) => b.fase === 'ripasso'),
      orale: propri.filter((b) => b.fase === 'orale'),
      pre: propri.filter((b) => b.fase === 'preappello'),
      finestrePre,
      indiceEsame,
      indiceOrale,
      inizioRipasso: indiceEsame,
      voluti,
      minutiRipasso,
      credito: 0,
    };
  });

  // Finestre di ripasso finale: gli ultimi `giorni` giorni utili prima
  // dell'esame, allargate finché le ore bastano per tutto il ripasso. Si
  // assegnano in ordine di esame: i giorni già riservati al ripasso di un esame
  // precedente non contano come ore disponibili.
  const riservati = new Set();
  for (const s of [...st].sort((a, b) => a.indiceEsame - b.indiceEsame)) {
    if (!s.voluti && !s.minutiRipasso) continue;
    let inizio = s.indiceEsame;
    let trovati = 0;
    let accumulati = 0;
    for (let i = Math.min(s.indiceEsame, giorni.length) - 1; i >= 0; i--) {
      const bastano = trovati >= s.voluti && accumulati >= s.minutiRipasso;
      if (bastano || trovati >= s.voluti * 2 + 5) break;
      if (capacita[i] >= MINIMO_UTILE) {
        trovati++;
        if (!riservati.has(i)) accumulati += capacita[i];
        inizio = i;
      }
    }
    for (let i = inizio; i < s.indiceEsame; i++) riservati.add(i);
    s.inizioRipasso = inizio;
  }

  // Appelli intermedi: il giorno utile più vicino prima dell'appello, non già
  // preso dal ripasso pre-appello di un'altra materia, è dedicato a ripassare
  // quello che si è studiato fin lì. Gli appelli già passati si ignorano.
  const presi = new Set();
  const intermedi = st.flatMap((s) => appelliDi(s.m).slice(0, -1).map((d) => ({ s, d }))).sort((a, b) => (a.d < b.d ? -1 : 1));
  for (const { s, d } of intermedi) {
    const fine = diffDays(da, d);
    if (fine <= 0) continue;
    for (let i = fine - 1; i >= Math.max(0, fine - 5); i--) {
      if (capacita[i] >= MINIMO_UTILE && !presi.has(i)) {
        presi.add(i);
        s.finestrePre.push({ data: d, inizio: i, fine: i + 1 });
        break;
      }
    }
  }
  for (const s of st) s.pre = s.pre.filter((b) => b.appello > da);

  // Ore davvero disponibili per ogni materia: i giorni riservati al ripasso o
  // all'orale di un'altra materia non contano.
  for (const s of st) {
    const pref = [0];
    for (let i = 0; i < giorni.length; i++) {
      const occupato = st.some((o) => o !== s
        && ((i >= o.inizioRipasso && i < o.indiceEsame) || (i > o.indiceEsame && i < o.indiceOrale)
          || o.finestrePre.some((f) => i >= f.inizio && i < f.fine)));
      pref.push(pref[i] + (occupato ? 0 : capacita[i]));
    }
    s.capTra = (i, j) => (j > i ? pref[Math.min(j, giorni.length)] - pref[Math.max(i, 0)] : 0);
  }

  /**
   * Studio ancora da fare per gli esami che vengono prima di quello di `s`:
   * quelle ore non sono davvero disponibili per `s`.
   */
  function studioPrecedente(s, i) {
    let tot = 0;
    for (const o of st) {
      if (o !== s && i < o.indiceEsame && o.indiceEsame < s.indiceEsame) tot += minuti(o.studio);
    }
    return tot;
  }

  /** Situazione di una materia in un giorno: cosa può fare e quanto è urgente. */
  function stato(s, i, data) {
    const disponibile = (b) => !b.disponibileDal || b.disponibileDal <= data;
    const finestra = s.finestrePre.find((f) => i >= f.inizio && i < f.fine);
    if (finestra) {
      const candidati = s.pre.filter((b) => b.appello === finestra.data);
      if (candidati.length) return { candidati, focus: true, urgenza: 1 };
    }
    if (i > s.indiceEsame && i < s.indiceOrale) {
      return { candidati: s.orale.filter(disponibile), focus: true, urgenza: 1 };
    }
    if (i >= s.indiceEsame) return null;
    if (i >= s.inizioRipasso) {
      const resto = minuti(s.studio) + minuti(s.ripasso);
      return {
        // Nei giorni di ripasso si finisce prima lo studio rimasto, poi si ripassa:
        // se il tempo non basta è meglio perdere un po' di ripasso che un argomento.
        candidati: [...s.studio, ...s.ripasso].filter(disponibile),
        focus: true,
        urgenza: resto / Math.max(s.capTra(i, s.indiceEsame), 1),
      };
    }
    return {
      candidati: s.studio.filter(disponibile),
      focus: false,
      // Con un tetto: se le ore non bastano, la materia non diventa per questo più urgente
      // di quelle con l'esame prima (ci pensa il controllo congiunto delle scadenze).
      urgenza: Math.min(2, minuti(s.studio) / Math.max(s.capTra(i, s.inizioRipasso) - studioPrecedente(s, i), 60)),
    };
  }

  const avanzo = [...capacita]; // minuti ancora liberi in ogni giorno
  const materieDelGiorno = giorni.map(() => new Set());

  for (let i = 0; i < giorni.length; i++) {
    const data = giorni[i];
    let libero = capacita[i];
    if (libero < MINIMO_UTILE) continue;

    // Quote del giorno: ogni materia attiva matura credito in proporzione all'urgenza.
    const attive = st.map((s) => ({ s, x: stato(s, i, data) })).filter(({ x }) => x && x.candidati.length);
    const totale = attive.reduce((t, { s, x }) => t + (x.focus ? 0 : x.urgenza * s.peso), 0);
    for (const { s, x } of attive) {
      if (!x.focus) s.credito += (capacita[i] * x.urgenza * s.peso) / Math.max(totale, 1);
      // Tetto al credito: una materia rimandata a lungo (perché altre avevano la
      // precedenza) non può poi prendersi giorni interi tutti insieme.
      s.credito = Math.max(-LIMITE_CREDITO, Math.min(LIMITE_CREDITO, s.credito));
    }

    // Controllo congiunto: si cerca la prima scadenza in cui il lavoro di tutte
    // le materie con esame entro quella data supera il 75% delle ore rimaste
    // (il resto si perde negli incastri dei blocchi). Quelle materie diventano
    // critiche e le altre usano solo il tempo che avanza. Si guarda solo la
    // prima scadenza stretta: se fossero critiche tutte, non lo sarebbe nessuna.
    const critiche = new Set();
    const perScadenza = [...st].filter((s) => i < s.indiceEsame).sort((a, b) => a.indiceEsame - b.indiceEsame);
    let domanda = 0;
    for (let k = 0; k < perScadenza.length; k++) {
      const s = perScadenza[k];
      domanda += minuti(s.studio) + minuti(s.ripasso);
      if (domanda >= SOGLIA_CRITICA * capTra(i, s.indiceEsame)) {
        for (const x of perScadenza.slice(0, k + 1)) critiche.add(x.m.id);
        break;
      }
    }

    const materieOggi = new Set();
    while (libero >= MINIMO_UTILE) {
      let scelta = null;
      let miglior = -Infinity;

      for (const s of st) {
        if (!materieOggi.has(s.m.id) && materieOggi.size >= maxMaterie) continue;
        const x = stato(s, i, data);
        if (!x) continue;
        const prossimo = x.candidati[0];
        if (!prossimo || prossimo.durata > libero + TOLLERANZA) continue;

        let punteggio = s.credito;
        if (x.focus) punteggio = 1e6 + x.urgenza;
        else if (critiche.has(s.m.id)) punteggio = 1e5 + s.credito; // tempo stretto: precedenza, ma mai sopra il ripasso
        if (punteggio > miglior) { miglior = punteggio; scelta = { s, b: prossimo }; }
      }

      if (!scelta) break;
      const { s, b } = scelta;
      assegnazioni[b.id] = data;
      libero -= b.durata;
      avanzo[i] = libero;
      materieDelGiorno[i].add(s.m.id);
      s.credito -= b.durata;
      materieOggi.add(s.m.id);
      s.studio = s.studio.filter((y) => y !== b);
      s.ripasso = s.ripasso.filter((y) => y !== b);
      s.orale = s.orale.filter((y) => y !== b);
      s.pre = s.pre.filter((y) => y !== b);
    }
  }

  // Secondo passaggio: ciò che è rimasto fuori va nei ritagli liberi prima
  // della scadenza, partendo dai giorni più vicini all'esame, con tre regole:
  // - al massimo `maxMateriePerGiorno` materie al giorno;
  // - l'ordine di studio non si inverte (un blocco non va prima di uno che
  //   lo precede nel programma, né dopo uno che lo segue);
  // - il ripasso finale non va più di 3 giorni prima della sua finestra.
  // Il ripasso per un appello intermedio che non trova posto si lascia perdere
  // (è facoltativo); il resto finisce tra i non pianificati.
  const indice = (id) => (assegnazioni[id] ? diffDays(da, assegnazioni[id]) : null);
  for (const s of st) {
    const catena = blocchi
      .filter((b) => b.materia === s.m.id && (b.fase === 'studio' || b.fase === 'ripasso'))
      .sort((a, b) => a.ordine - b.ordine);
    const rimasti = [...s.studio, ...s.ripasso, ...s.orale, ...s.pre].sort((a, b) => b.ordine - a.ordine);
    for (const b of rimasti) {
      let fine = b.fase === 'orale' ? s.indiceOrale : s.indiceEsame;
      let inizio = b.fase === 'orale' ? s.indiceEsame + 1 : 0;
      if (b.fase === 'preappello') fine = diffDays(da, b.appello);
      if (b.fase === 'ripasso') inizio = Math.max(inizio, s.inizioRipasso - 3);
      if (b.fase === 'studio' || b.fase === 'ripasso') {
        for (const x of catena) {
          const ix = indice(x.id);
          if (ix === null) continue;
          if (x.ordine < b.ordine) inizio = Math.max(inizio, ix);
          if (x.ordine > b.ordine) fine = Math.min(fine, ix + 1);
        }
      }
      let posto = -1;
      for (let i = Math.min(fine, giorni.length) - 1; i >= inizio; i--) {
        const ok = !b.disponibileDal || b.disponibileDal <= giorni[i];
        const materiaOk = materieDelGiorno[i].has(s.m.id) || materieDelGiorno[i].size < maxMaterie;
        if (ok && materiaOk && capacita[i] >= MINIMO_UTILE && avanzo[i] + TOLLERANZA >= b.durata) { posto = i; break; }
      }
      if (posto >= 0) {
        assegnazioni[b.id] = giorni[posto];
        avanzo[posto] -= b.durata;
        materieDelGiorno[posto].add(s.m.id);
      } else if (b.fase !== 'preappello') {
        nonPianificati.push(b.id);
      }
    }
  }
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
