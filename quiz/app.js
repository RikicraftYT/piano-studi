// Quiz d'esame, integrato nel piano di studi.
// Le banche di domande (quiz/materie/<banca>/…, elencate in quiz/banche.json)
// registrano materie e argomenti con registerSubject/registerTopic (vedi
// quiz/lib.js). Si caricano solo le banche che la sessione dichiara nel suo
// campo "quiz"; colori e date d'esame arrivano dal file della sessione.
import { caricaIndice, sessioneScelta, urlSessione, leggiTema, salvaTema, leggiSessioniLocali, migraChiavi } from '../sessioni.js';

(() => {
  'use strict';

  const LEVELS = { F: 'Facile', M: 'Media', D: 'Difficile' };
  const LET = ['A', 'B', 'C', 'D'];
  const SIZES = [10, 20, 30];
  const TEMI = ['auto', 'light', 'dark'];
  const NOMI_TEMA = { auto: 'automatico', light: 'chiaro', dark: 'scuro' };

  // Banca dei quiz → materia del piano (per colore e date d'esame), nell'ordine in cui mostrarle.
  // Viene dal campo "quiz" del file della sessione.
  let MATERIE_PIANO = {};
  let indice = null;
  let sessione = null;

  const app = document.getElementById('quiz-app');
  const timerEl = document.getElementById('q-timer');
  const titoloEl = document.getElementById('q-titolo');
  const root = document.documentElement;

  /* ---------- utilità ---------- */
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fmtTime = (s) => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  const fmtDate = (d) => new Date(d).toLocaleDateString('it-IT', { day: '2-digit', month: 'short' });
  // Come nel piano, ?oggi=AAAA-MM-GG simula un'altra data (per le prove).
  const oggiForzato = /^\d{4}-\d{2}-\d{2}$/.test(new URLSearchParams(location.search).get('oggi') || '') ? new URLSearchParams(location.search).get('oggi') : null;
  const oggiISO = () => { if (oggiForzato) return oggiForzato; const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const dataCorta = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('it-IT', { weekday: 'short', day: 'numeric', month: 'short' });
  function typeset(el) {
    if (window.renderMathInElement) {
      renderMathInElement(el, {
        delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
        throwOnError: false,
      });
    }
  }
  function store(key, val) {
    try { if (val === undefined) return JSON.parse(localStorage.getItem(key)); localStorage.setItem(key, JSON.stringify(val)); } catch (e) { return null; }
  }
  const qCount = (tid) => TOPICS[tid].questions.length;
  // Argomenti e domande di ogni banca (quiz/conteggi.json): la pagina iniziale non scarica le domande.
  let conteggi = {};
  const subjCount = (s) => conteggi[s]?.domande ?? SUBJECTS[s].topics.reduce((n, t) => n + qCount(t), 0);
  const subjTopics = (s) => conteggi[s]?.argomenti ?? SUBJECTS[s].topics.length;

  /* ---------- tema (condiviso con il piano) ---------- */
  const temaSalvato = leggiTema;
  function applicaTema(t) {
    root.dataset.theme = t;
    const scuro = t === 'dark' || (t === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
    for (const m of document.querySelectorAll('meta[name="theme-color"]')) m.setAttribute('content', scuro ? '#0e1420' : '#f4f0e8');
    const btn = document.getElementById('btn-tema');
    btn.innerHTML = ICONE[t];
    btn.setAttribute('aria-label', `Tema: ${NOMI_TEMA[t]}. Tocca per cambiare`);
  }
  const svg = (c) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${c}</svg>`;
  const ICONE = {
    light: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>'),
    dark: svg('<path d="M20.5 13.4A8.5 8.5 0 1 1 10.6 3.5a6.6 6.6 0 0 0 9.9 9.9z"/>'),
    auto: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" stroke="none"/>'),
  };
  applicaTema(temaSalvato());
  document.getElementById('btn-tema').addEventListener('click', () => {
    const t = TEMI[(TEMI.indexOf(temaSalvato()) + 1) % TEMI.length];
    salvaTema(t);
    applicaTema(t);
  });
  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => applicaTema(temaSalvato()));

  /* ---------- colori e date dal piano ---------- */
  let piano = { materie: [] };
  const materiaPiano = (sk) => piano.materie.find((m) => m.id === MATERIE_PIANO[sk]);
  const colore = (sk) => materiaPiano(sk)?.colore ?? '#66707f';
  const cardVars = (sk) => `--c:${esc(colore(sk))}`;
  function prossimoAppello(sk) {
    const m = materiaPiano(sk);
    const appelli = [...(m?.esame?.appelli ?? []), m?.esame?.data].filter(Boolean).sort();
    const oggi = oggiISO();
    const i = appelli.findIndex((d) => d >= oggi);
    return i < 0 ? null : { data: appelli[i], n: i + 1, tot: [...new Set(appelli)].length };
  }
  function applyAccent(sk) {
    if (sk) root.style.setProperty('--c', colore(sk));
    else root.style.removeProperty('--c');
  }

  /* ---------- dati salvati ---------- */
  const subjectKeys = () => Object.keys(SUBJECTS).sort((a, b) => {
    const ka = Object.keys(MATERIE_PIANO).indexOf(a);
    const kb = Object.keys(MATERIE_PIANO).indexOf(b);
    return (ka < 0 ? 99 : ka) - (kb < 0 ? 99 : kb);
  });
  let allSettings = store('quiz-settings') || {};
  let history = store('quiz-history') || [];
  const vuotiVoluti = new Set(); // materie in cui si è appena premuto "Deseleziona tutti"
  function settingsFor(sk) {
    const all = SUBJECTS[sk].topics;
    const s = allSettings[sk] || {};
    // Domande non ancora caricate: non si tocca la scelta salvata.
    if (!all.length) return { topics: [], level: 'all', size: 10 };
    const out = {
      topics: (Array.isArray(s.topics) ? s.topics : all).filter((t) => all.includes(t)),
      level: ['all', 'F', 'M', 'D'].includes(s.level) ? s.level : 'all',
      size: SIZES.includes(s.size) ? s.size : 10,
    };
    // Nessun argomento scelto: si torna a tutti, salvo subito dopo "Deseleziona tutti".
    if (!out.topics.length && !vuotiVoluti.has(sk)) out.topics = all.slice();
    allSettings[sk] = out;
    return out;
  }
  const saveSettings = () => store('quiz-settings', allSettings);

  let current = null; // materia aperta
  let banche = {}; // banca → file degli argomenti (quiz/banche.json)
  const caricate = new Map(); // banca → caricamento delle sue domande
  const pronte = new Set(); // banche con le domande già caricate
  let coda = Promise.resolve(); // caricamenti delle banche, uno dopo l'altro
  let avvisoDeboli = '';
  let session = null; // quiz in corso
  let timerId = null;

  // Istanzia una voce della banca: se è un generatore, produce una nuova versione con numeri casuali.
  function instantiate(tid, i) {
    const raw = TOPICS[tid].questions[i];
    const q = typeof raw === 'function' ? raw() : raw;
    return { topic: tid, id: tid + ':' + i, lv: q[0], p: q[1], good: q[2], bad: q[3], e: q[4] };
  }

  // Pesca le domande: ripartite tra gli argomenti scelti, privilegiando quelle viste meno spesso.
  function draw(st) {
    const seen = store('quiz-seen') || {};
    const per = new Map();
    for (const t of st.topics) {
      const items = [];
      TOPICS[t].questions.forEach((_, i) => {
        const q = instantiate(t, i);
        if (st.level === 'all' || q.lv === st.level) items.push(q);
      });
      per.set(t, shuffle(items).sort((a, b) => (seen[a.id] || 0) - (seen[b.id] || 0)));
    }
    const keys = shuffle([...per.keys()]);
    const take = new Map(keys.map((k) => [k, 0]));
    let left = st.size;
    while (left > 0) {
      let moved = false;
      for (const k of keys) {
        if (left > 0 && take.get(k) < per.get(k).length) { take.set(k, take.get(k) + 1); left--; moved = true; }
      }
      if (!moved) break;
    }
    const out = [];
    for (const k of keys) out.push(...per.get(k).slice(0, take.get(k)));
    out.forEach((q) => { seen[q.id] = (seen[q.id] || 0) + 1; });
    store('quiz-seen', seen);
    return shuffle(out);
  }

  /* ---------- schermata materie ---------- */
  function renderSubjects() {
    stopTimer(); session = null; current = null;
    applyAccent(null);
    titoloEl.textContent = 'Quiz d\'esame';
    document.title = 'Quiz · Piano di studi';

    app.innerHTML = `
      <div class="q-home">
        <section class="q-hero">
          <div class="q-eyebrow">Allenamento per gli esami</div>
          <h1>Quale materia<br>ripassiamo oggi?</h1>
          <p class="q-lead">Scegli la materia, poi gli argomenti. Ogni quiz pesca domande diverse e privilegia quelle che hai visto meno; il resoconto con le spiegazioni arriva quando consegni.</p>
        </section>

        <section class="q-subjects" aria-label="Materie">
          ${subjectKeys().map((sk) => {
            const S = SUBJECTS[sk];
            const h = history.filter((x) => x.subject === sk);
            const last = h[0];
            const avg = h.length ? Math.round(h.slice(0, 10).reduce((a, x) => a + pct(x.correct, x.total), 0) / Math.min(h.length, 10)) : null;
            const app_ = prossimoAppello(sk);
            return `<button class="q-subj" type="button" data-subject="${esc(sk)}" style="${cardVars(sk)}">
              <span class="q-glyph" aria-hidden="true">${esc(S.glyph || S.name[0])}</span>
              <span class="q-subj-body">
                <span class="q-subj-name">${esc(S.name)}</span>
                ${app_ ? `<span class="q-esame">${app_.tot > 1 ? `${app_.n}° appello` : 'Esame'} · ${esc(dataCorta(app_.data))}</span>` : ''}
                <span class="q-subj-blurb">${esc(S.blurb || '')}</span>
                <span class="q-subj-meta">
                  <span><b>${subjTopics(sk)}</b> argomenti</span>
                  <span><b>${subjCount(sk)}</b> domande</span>
                  <span>${h.length ? `<b>${h.length}</b> quiz svolt${h.length === 1 ? 'o' : 'i'}` : 'nessun quiz ancora'}</span>
                </span>
                ${avg !== null ? `<span class="q-subj-score"><span class="q-track"><i style="width:${avg}%"></i></span><span>media ultimi quiz <b>${avg}%</b> · ultimo ${fmtDate(last.date)}</span></span>` : ''}
              </span>
              <span class="q-go" aria-hidden="true">→</span>
            </button>`;
          }).join('')}
        </section>

        ${history.some((h) => SUBJECTS[h.subject]) ? historyCard(history.filter((h) => SUBJECTS[h.subject]), true) : ''}
        <p class="q-sync" id="q-sync">${testoSync()}</p>
      </div>`;

    app.querySelectorAll('.q-subj').forEach((b) => b.addEventListener('click', () => openSubject(b.dataset.subject)));
  }

  function topicLabel(h) {
    if (!Array.isArray(h.tids)) return h.topics || '';
    const S = SUBJECTS[h.subject];
    if (S && h.tids.length === subjTopics(h.subject)) return 'tutti gli argomenti';
    if (!h.tids.every((t) => TOPICS[t])) return h.topics || ''; // domande di questa materia non ancora caricate
    const names = h.tids.map((t) => TOPICS[t].name);
    return names.length > 2 ? names.slice(0, 2).join(' · ') + ` e altri ${names.length - 2}` : names.join(' · ');
  }

  function historyCard(list, showSubject) {
    return `<section class="q-card q-history">
      <h2>Ultimi tentativi</h2>
      <ul class="q-hist">
        ${list.slice(0, 6).map((h) => `<li>
          <span>${fmtDate(h.date)}${showSubject && SUBJECTS[h.subject] ? ` · <span class="q-chip q-subj-chip" style="${cardVars(h.subject)}">${esc(SUBJECTS[h.subject].short || SUBJECTS[h.subject].name)}</span>` : ''} · ${esc(topicLabel(h))}</span>
          <span class="q-score">${h.correct}/${h.total} · ${pct(h.correct, h.total)}% · ${fmtTime(h.secs)}</span></li>`).join('')}
      </ul>
    </section>`;
  }

  /* ---------- schermata argomenti di una materia ---------- */
  async function openSubject(sk, { deboli = false } = {}) {
    if (!SUBJECTS[sk]) return renderSubjects();
    const hash = '#' + sk + (deboli ? '/deboli' : '');
    if (location.hash !== hash) { try { window.history.pushState(null, '', hash); } catch (e) { /* niente */ } }
    await apriMateria(sk, { deboli });
    window.scrollTo({ top: 0 });
  }

  /** Carica le domande della materia (una volta sola) e mostra la sua pagina. */
  async function apriMateria(sk, { deboli = false } = {}) {
    current = sk;
    history = store('quiz-history') || []; // può essere cambiato in un'altra pagina o dalla sincronizzazione
    if (!caricate.has(sk)) {
      app.innerHTML = '<p class="q-lead q-caricamento">Carico le domande…</p>';
      // Un file di domande si aggancia all'ultima materia registrata (quiz/lib.js): le banche
      // si caricano una alla volta, dicendo prima a quale materia appartengono.
      coda = coda.then(() => {
        CURRENT_SUBJECT = sk; // eslint-disable-line no-undef
        return caricaScript((banche[sk] ?? []).map((f) => `quiz/materie/${sk}/${f}.js`));
      });
      caricate.set(sk, coda);
    }
    await caricate.get(sk);
    pronte.add(sk);
    if (current !== sk) return;
    avvisoDeboli = deboli ? selezionaDeboli(sk) : '';
    renderSubject();
  }

  /* ---------- risultati per argomento ed errori da ripassare ---------- */

  /** Risposte giuste e date per argomento, dagli ultimi tentativi (sincronizzati). */
  function statArgomenti(sk) {
    const out = new Map();
    for (const h of history) {
      if (h.subject !== sk || !h.pt) continue;
      for (const [t, [g, n]] of Object.entries(h.pt)) {
        const x = out.get(t) ?? { g: 0, n: 0 };
        x.g += g; x.n += n;
        out.set(t, x);
      }
    }
    return out;
  }

  /** Domande sbagliate e non ancora azzeccate di una materia. */
  function erroriAperti(sk) {
    const errori = store('quiz-errori') || {};
    return Object.keys(errori).filter((id) => errori[id] > 0 && id.startsWith(sk + '/'))
      .filter((id) => { const [t, i] = id.split(':'); return TOPICS[t] && TOPICS[t].questions[Number(i)]; });
  }

  /**
   * Seleziona gli argomenti più deboli (almeno 4 risposte, meno del 70% giuste,
   * i tre peggiori). Se non ce ne sono, quelli mai provati; altrimenti tutti.
   */
  function selezionaDeboli(sk) {
    const st = settingsFor(sk);
    const stat = statArgomenti(sk);
    const deboli = SUBJECTS[sk].topics
      .map((t) => ({ t, x: stat.get(t) }))
      .filter(({ x }) => x && x.n >= 4 && x.g / x.n < 0.7)
      .sort((a, b) => a.x.g / a.x.n - b.x.g / b.x.n).slice(0, 3).map(({ t }) => t);
    let testo;
    if (deboli.length) { st.topics = deboli; testo = 'Selezionati gli argomenti in cui sbagli di più.'; }
    else {
      const mai = SUBJECTS[sk].topics.filter((t) => !stat.get(t));
      if (mai.length && mai.length < SUBJECTS[sk].topics.length) { st.topics = mai; testo = 'Nessun argomento debole: selezionati quelli che non hai ancora provato.'; }
      else { st.topics = SUBJECTS[sk].topics.slice(); testo = 'Ancora nessun dato sugli argomenti: selezionati tutti.'; }
    }
    vuotiVoluti.delete(sk);
    saveSettings();
    return testo;
  }

  function ripassaErrori() {
    const qs = erroriAperti(current).map((id) => { const [t, i] = id.split(':'); return instantiate(t, Number(i)); });
    if (!qs.length) return;
    newSession(shuffle(qs).slice(0, 30).map((q) => ({ ...q, opts: shuffle([{ t: q.good, ok: true }, ...q.bad.map((t) => ({ t, ok: false }))]) })));
  }

  function renderSubject() {
    stopTimer(); session = null;
    const sk = current, S = SUBJECTS[sk], st = settingsFor(sk);
    applyAccent(sk);
    titoloEl.textContent = S.short || S.name;
    document.title = (S.short || S.name) + ' · Quiz';
    const avail = st.topics.reduce((n, t) => n + qCount(t), 0);
    const hist = history.filter((h) => h.subject === sk);
    const allOn = st.topics.length === S.topics.length;
    const stat = statArgomenti(sk);
    const errori = erroriAperti(sk);

    app.innerHTML = `
      <div class="q-home">
        <nav class="q-crumbs"><button type="button" class="q-link" id="back">← Tutte le materie</button></nav>
        <section class="q-hero">
          <div class="q-eyebrow">${esc(S.name)}</div>
          <h1>Scegli gli argomenti,<br>poi consegna alla fine.</h1>
          <p class="q-lead">Rispondi con calma, segna le domande dubbie e rivedile con la griglia. Le spiegazioni compaiono solo dopo la consegna.</p>
        </section>

        ${errori.length ? `<section class="q-card q-errori">
          <div><h2>Ripassa gli errori</h2><p class="q-muted">${errori.length} ${errori.length === 1 ? 'domanda sbagliata' : 'domande sbagliate'} e non ancora azzeccate. Tornano finché non rispondi giusto.</p></div>
          <button class="q-btn" type="button" id="erroriBtn">Ripassa${errori.length > 30 ? ' 30' : ''} →</button>
        </section>` : ''}
        ${avvisoDeboli ? `<p class="q-avviso">${esc(avvisoDeboli)}</p>` : ''}

        <section>
          <div class="q-sec-head">
            <h2>Argomenti <span class="q-muted q-small">${st.topics.length} di ${S.topics.length} selezionati</span></h2>
            <div class="q-sel-azioni">
              ${allOn ? '' : '<button type="button" class="q-link" id="toggleAll">Seleziona tutti</button>'}
              ${st.topics.length ? '<button type="button" class="q-link" id="noneAll">Deseleziona tutti</button>' : ''}
            </div>
          </div>
          <div class="q-topics" aria-label="Argomenti">
            ${S.topics.map((tid, i) => {
              const t = TOPICS[tid];
              const on = st.topics.includes(tid);
              return `<button class="q-topic" type="button" data-topic="${esc(tid)}" aria-pressed="${on}">
                <span class="q-tick" aria-hidden="true">✓</span>
                <span class="q-t-num">${String(i + 1).padStart(2, '0')}</span>
                <h3>${esc(t.name)}</h3>
                <p>${esc(t.blurb)}</p>
                <span class="q-count">${qCount(tid)} domande${stat.get(tid) ? `<span class="q-acc${stat.get(tid).g / stat.get(tid).n < 0.7 ? ' q-acc--bassa' : ''}">${pct(stat.get(tid).g, stat.get(tid).n)}% giuste</span>` : ''}</span>
              </button>`;
            }).join('')}
          </div>
        </section>

        <section class="q-card q-setup" aria-label="Impostazioni">
          <div class="q-field"><span>Difficoltà</span>
            <div class="q-seg" data-seg="level">
              ${[['all', 'Tutte'], ['F', 'Facile'], ['M', 'Media'], ['D', 'Difficile']].map(([v, l]) => `<button type="button" data-v="${v}" aria-pressed="${st.level === v}">${l}</button>`).join('')}
            </div>
          </div>
          <div class="q-field"><span>Domande per quiz</span>
            <div class="q-seg" data-seg="size">
              ${SIZES.map((v) => `<button type="button" data-v="${v}" aria-pressed="${st.size === v}">${v}</button>`).join('')}
            </div>
          </div>
          <div class="q-start">
            ${!st.topics.length ? '<div class="q-start-info">Scegli almeno un argomento per iniziare.</div>' : `<div class="q-start-info">Il quiz pesca <b>${st.size}</b> domande${st.topics.length > 1 ? ', ripartite tra gli argomenti scelti,' : ''} da <b>${avail}</b> disponibili${st.level === 'all' ? '' : ` (solo livello ${LEVELS[st.level].toLowerCase()})`}.</div>`}
            <button class="q-btn" type="button" id="startBtn"${st.topics.length ? '' : ' disabled'}>Inizia il quiz →</button>
          </div>
        </section>

        ${hist.length ? historyCard(hist, false) : ''}
      </div>`;

    document.getElementById('back').addEventListener('click', goHome);
    app.querySelectorAll('.q-topic').forEach((b) => b.addEventListener('click', () => {
      const k = b.dataset.topic;
      st.topics = st.topics.includes(k) ? st.topics.filter((x) => x !== k) : S.topics.filter((x) => x === k || st.topics.includes(x));
      if (st.topics.length) vuotiVoluti.delete(sk); else vuotiVoluti.add(sk);
      saveSettings(); renderSubject();
      app.querySelector(`[data-topic="${CSS.escape(k)}"]`)?.focus({ preventScroll: true });
    }));
    const ta = document.getElementById('toggleAll');
    if (ta) ta.addEventListener('click', () => { vuotiVoluti.delete(sk); st.topics = S.topics.slice(); saveSettings(); renderSubject(); });
    const na = document.getElementById('noneAll');
    if (na) na.addEventListener('click', () => { vuotiVoluti.add(sk); st.topics = []; saveSettings(); renderSubject(); });
    app.querySelectorAll('.q-seg').forEach((seg) => seg.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      st[seg.dataset.seg] = seg.dataset.seg === 'size' ? Number(b.dataset.v) : b.dataset.v;
      saveSettings(); renderSubject();
    }));
    document.getElementById('startBtn').addEventListener('click', startQuiz);
    const eb = document.getElementById('erroriBtn');
    if (eb) eb.addEventListener('click', ripassaErrori);
  }

  function goHome() {
    avvisoDeboli = '';
    try { if (location.hash) window.history.pushState(null, '', location.pathname + location.search); } catch (e) { /* niente */ }
    renderSubjects(); window.scrollTo({ top: 0 });
  }

  /* ---------- quiz ---------- */
  function newSession(qs) {
    session = { qs, ans: qs.map(() => null), flags: new Set(), cur: 0, t0: Date.now(), confirming: false, subject: current };
    startTimer(); renderQuiz(); window.scrollTo({ top: 0 });
  }
  function startQuiz() {
    if (!settingsFor(current).topics.length) return;
    const qs = draw(settingsFor(current)).map((q) => ({ ...q, opts: shuffle([{ t: q.good, ok: true }, ...q.bad.map((t) => ({ t, ok: false }))]) }));
    newSession(qs);
  }

  function startTimer() {
    timerEl.hidden = false;
    const tick = () => { timerEl.textContent = fmtTime(Math.floor((Date.now() - session.t0) / 1000)); };
    tick(); clearInterval(timerId); timerId = setInterval(tick, 1000);
  }
  function stopTimer() { clearInterval(timerId); timerId = null; timerEl.hidden = true; }

  function renderQuiz() {
    const s = session, q = s.qs[s.cur];
    const answered = s.ans.filter((a) => a !== null).length;
    const unanswered = s.qs.length - answered;
    const last = s.cur === s.qs.length - 1;

    app.innerHTML = `
      <div class="q-quiz">
        <article class="q-card q-qcard" aria-live="polite">
          <div class="q-head">
            <span class="q-num">DOMANDA ${s.cur + 1} / ${s.qs.length}</span>
            <span class="q-tags"><span class="q-chip">${esc(TOPICS[q.topic].name)}</span><span class="q-chip ${q.lv}">${LEVELS[q.lv]}</span></span>
          </div>
          <p class="q-prompt">${esc(q.p)}</p>
          <div class="q-opts" role="radiogroup" aria-label="Risposte">
            ${q.opts.map((o, i) => `<button class="q-opt" type="button" role="radio" aria-checked="${s.ans[s.cur] === i}" data-i="${i}">
              <span class="q-L">${LET[i]}</span><span class="q-T">${esc(o.t)}</span></button>`).join('')}
          </div>
          <div class="q-foot">
            <div class="q-row">
              <button class="q-btn ghost" type="button" id="prev" ${s.cur === 0 ? 'disabled' : ''}>← Indietro</button>
              <button class="q-btn ghost q-flag" type="button" id="flag" aria-pressed="${s.flags.has(s.cur)}">⚑ ${s.flags.has(s.cur) ? 'Segnata' : 'Segna per dopo'}</button>
            </div>
            <div class="q-row">
              ${s.ans[s.cur] !== null ? '<button class="q-btn ghost" type="button" id="clear">Cancella risposta</button>' : ''}
              ${last ? '<button class="q-btn" type="button" id="submit">Consegna</button>' : '<button class="q-btn" type="button" id="next">Avanti →</button>'}
            </div>
          </div>
        </article>

        <aside class="q-card q-side" aria-label="Navigazione">
          <h3>${answered} / ${s.qs.length} risposte</h3>
          <div class="q-progress"><i style="width:${pct(answered, s.qs.length)}%"></i></div>
          <div class="q-grid">
            ${s.qs.map((_, i) => `<button type="button" data-go="${i}" class="${s.ans[i] !== null ? 'done' : ''} ${i === s.cur ? 'cur' : ''} ${s.flags.has(i) ? 'flag' : ''}" aria-label="Domanda ${i + 1}${s.ans[i] !== null ? ', risposta data' : ''}${s.flags.has(i) ? ', segnata' : ''}">${i + 1}</button>`).join('')}
          </div>
          <div class="q-legend"><span><i class="q-lg done"></i>risposta data</span><span><i class="q-lg flag"></i>segnata per dopo</span></div>
          ${s.confirming ? `<div class="q-confirm">
              <span>${unanswered ? `Hai lasciato <b>${unanswered}</b> ${unanswered === 1 ? 'domanda' : 'domande'} senza risposta${s.flags.size ? ` e ne hai <b>${s.flags.size}</b> segnat${s.flags.size === 1 ? 'a' : 'e'}` : ''}.` : `Tutte le domande hanno una risposta${s.flags.size ? `, ma ne hai <b>${s.flags.size}</b> segnat${s.flags.size === 1 ? 'a' : 'e'}` : ''}.`} Consegnare adesso?</span>
              <div class="q-row"><button class="q-btn" type="button" id="confirmYes">Sì, consegna</button><button class="q-btn ghost" type="button" id="confirmNo">Continua</button></div>
            </div>`
          : `<button class="q-btn ${last ? '' : 'ghost'}" type="button" id="submitSide">Consegna il quiz</button>`}
        </aside>
      </div>`;

    app.querySelectorAll('.q-opt').forEach((b) => b.addEventListener('click', () => { s.ans[s.cur] = Number(b.dataset.i); renderQuiz(); }));
    app.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => go(Number(b.dataset.go))));
    const on = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener('click', fn); };
    on('prev', () => go(s.cur - 1));
    on('next', () => go(s.cur + 1));
    on('flag', () => { s.flags.has(s.cur) ? s.flags.delete(s.cur) : s.flags.add(s.cur); renderQuiz(); });
    on('clear', () => { s.ans[s.cur] = null; renderQuiz(); });
    const ask = () => { s.confirming = true; renderQuiz(); };
    on('submit', ask); on('submitSide', ask);
    on('confirmNo', () => { s.confirming = false; renderQuiz(); });
    on('confirmYes', submit);
    typeset(app);
  }

  function go(i) {
    if (!session || i < 0 || i >= session.qs.length) return;
    session.cur = i; session.confirming = false; renderQuiz();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.addEventListener('keydown', (e) => {
    if (!session || e.ctrlKey || e.metaKey || e.altKey) return;
    if (!document.querySelector('.q-quiz')) return;
    const k = e.key.toLowerCase();
    const idx = ['a', 'b', 'c', 'd', '1', '2', '3', '4'].indexOf(k);
    if (idx >= 0 && session.qs[session.cur].opts[idx % 4]) { session.ans[session.cur] = idx % 4; renderQuiz(); }
    else if (e.key === 'ArrowRight') go(session.cur + 1);
    else if (e.key === 'ArrowLeft') go(session.cur - 1);
    else if (k === 'f') { session.flags.has(session.cur) ? session.flags.delete(session.cur) : session.flags.add(session.cur); renderQuiz(); }
  });

  // Uscire dalla pagina con un quiz in corso chiede conferma.
  window.addEventListener('beforeunload', (e) => { if (session) { e.preventDefault(); e.returnValue = ''; } });

  /* ---------- consegna e risultati ---------- */
  function submit() {
    const s = session;
    const secs = Math.floor((Date.now() - s.t0) / 1000);
    const items = s.qs.map((q, i) => ({ q, a: s.ans[i], flag: s.flags.has(i), ok: s.ans[i] !== null && q.opts[s.ans[i]].ok }));
    const correct = items.filter((x) => x.ok).length;
    const tids = [...new Set(items.map((x) => x.q.topic))];
    history = store('quiz-history') || []; // rilegge: la sincronizzazione può averlo aggiornato
    const pt = {};
    for (const x of items) { const v = pt[x.q.topic] ?? [0, 0]; v[1]++; if (x.ok) v[0]++; pt[x.q.topic] = v; }
    history.unshift({ date: Date.now(), subject: s.subject, correct, total: items.length, secs, tids, topics: tids.map((t) => TOPICS[t].name).join(' · '), pt });
    // Errori da ripassare: una domanda sbagliata (o lasciata vuota) resta finché non la azzecchi.
    const errori = store('quiz-errori') || {};
    const ora = Date.now();
    for (const x of items) {
      if (!x.ok) errori[x.q.id] = ora;
      else if (errori[x.q.id] > 0) errori[x.q.id] = -ora;
    }
    store('quiz-errori', errori);
    history = history.slice(0, 100);
    store('quiz-history', history);
    if (sync) sync.programma(1000);
    stopTimer();
    session = null;
    renderResult({ items, correct, secs });
    window.scrollTo({ top: 0 });
  }

  function renderResult(res, filter = 'all') {
    const { items, correct, secs } = res;
    const total = items.length;
    const wrong = items.filter((x) => x.a !== null && !x.ok).length;
    const skipped = items.filter((x) => x.a === null).length;

    const group = (keyFn, labelFn) => {
      const m = new Map();
      items.forEach((x) => { const k = keyFn(x); const g = m.get(k) || { n: 0, c: 0 }; g.n++; if (x.ok) g.c++; m.set(k, g); });
      return [...m].map(([k, g]) => `<div class="q-bar"><span>${esc(labelFn(k))}</span><span class="q-track"><i style="width:${pct(g.c, g.n)}%"></i></span><span class="v">${g.c}/${g.n}</span></div>`).join('');
    };

    const shown = items.map((x, i) => ({ ...x, i })).filter((x) =>
      filter === 'all' ? true : filter === 'wrong' ? !x.ok : filter === 'flag' ? x.flag : x.a === null);

    app.innerHTML = `
      <div class="q-result">
        <section class="q-card q-summary">
          <div class="q-ring" style="--p:${pct(correct, total)}"><div class="q-ring-in"><div><b>${pct(correct, total)}%</b><br><small>${correct} su ${total}</small></div></div></div>
          <div>
            <div class="q-eyebrow">Resoconto · ${esc(SUBJECTS[current].name)}</div>
            <h1>${pct(correct, total) >= 80 ? 'Ottimo lavoro.' : pct(correct, total) >= 60 ? 'Buona base, da rifinire.' : 'Da ripassare con calma.'}</h1>
            <div class="q-stats">
              <span>Corrette <b>${correct}</b></span><span>Errate <b>${wrong}</b></span><span>Non risposte <b>${skipped}</b></span><span>Tempo <b>${fmtTime(secs)}</b></span>
            </div>
            <div class="q-row" style="margin-top:18px">
              <button class="q-btn" type="button" id="again">Nuovo quiz</button>
              ${wrong + skipped ? '<button class="q-btn ghost" type="button" id="retry">Rifai solo errori e omesse</button>' : ''}
            </div>
          </div>
        </section>

        <section class="q-breaks">
          <div class="q-card q-break"><h3>Per argomento</h3>${group((x) => x.q.topic, (k) => TOPICS[k].name)}</div>
          <div class="q-card q-break"><h3>Per difficoltà</h3>${group((x) => x.q.lv, (k) => LEVELS[k])}</div>
        </section>

        <section>
          <div class="q-filters">
            <h2>Revisione</h2>
            <div class="q-seg" id="filters">
              ${[['all', 'Tutte'], ['wrong', `Errate/omesse (${wrong + skipped})`], ['flag', `Segnate (${items.filter((x) => x.flag).length})`]].map(([v, l]) => `<button type="button" data-v="${v}" aria-pressed="${filter === v}">${l}</button>`).join('')}
            </div>
          </div>
        </section>

        <section class="q-review">
          ${shown.length ? shown.map((x) => {
            const st = x.a === null ? 'skip' : x.ok ? 'ok' : 'bad';
            return `<article class="q-card q-rev ${st}">
              <div class="q-head">
                <span class="q-verdict ${st}">Domanda ${x.i + 1} · ${st === 'ok' ? 'Corretta' : st === 'bad' ? 'Errata' : 'Non risposta'}${x.flag ? ' · ⚑' : ''}</span>
                <span class="q-tags"><span class="q-chip">${esc(TOPICS[x.q.topic].name)}</span><span class="q-chip ${x.q.lv}">${LEVELS[x.q.lv]}</span></span>
              </div>
              <p class="q-prompt">${esc(x.q.p)}</p>
              <div class="q-opts">
                ${x.q.opts.map((o, j) => {
                  const cls = o.ok ? 'right' : j === x.a ? 'wrong' : '';
                  const tag = o.ok ? (j === x.a ? 'La tua risposta · corretta' : 'Risposta corretta') : j === x.a ? 'La tua risposta' : '';
                  return `<div class="q-ropt ${cls}"><span class="q-L">${LET[j]}</span><span>${esc(o.t)}${tag ? `<span class="q-tag">${tag}</span>` : ''}</span></div>`;
                }).join('')}
              </div>
              <div class="q-expl"><b>Spiegazione</b>${esc(x.q.e)}</div>
            </article>`;
          }).join('') : '<div class="q-card q-rev"><p class="q-muted" style="margin:0">Nessuna domanda in questa categoria.</p></div>'}
        </section>
      </div>`;

    document.getElementById('again').addEventListener('click', () => { renderSubject(); window.scrollTo({ top: 0 }); });
    const rt = document.getElementById('retry');
    if (rt) rt.addEventListener('click', () => {
      const redo = items.filter((x) => !x.ok).map((x) => x.q);
      newSession(shuffle(redo).map((q) => ({ ...q, opts: shuffle(q.opts) })));
    });
    document.getElementById('filters').addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      renderResult(res, b.dataset.v);
    });
    typeset(app);
  }

  /* ---------- navigazione ---------- */
  window.addEventListener('popstate', () => {
    if (session) { try { window.history.pushState(null, '', '#' + current); } catch (e) { /* niente */ } return; }
    const [sk, extra] = location.hash.slice(1).split('/');
    if (SUBJECTS[sk]) apriMateria(sk, { deboli: extra === 'deboli' }); else renderSubjects();
  });

  /* ---------- sincronizzazione con l'account del piano ----------
     Stesso account e stessa riga su Neon del piano: lo storico dei quiz e le
     domande viste viaggiano insieme ai progressi. Si attiva solo se su questo
     browser si è già fatto l'accesso dal piano. */
  let sync = null;
  function testoSync() {
    const i = sync && sync.info();
    if (!i) return '';
    if (i.stato === 'collegato' || i.stato === 'in-corso') return `Risultati sincronizzati con il tuo account${i.email ? ` (${esc(i.email)})` : ''}.`;
    if (i.stato === 'errore') return `Sincronizzazione non riuscita (${esc(i.errore)}): riprovo tra poco.`;
    if (i.stato === 'disconnesso' && i.errore) return esc(i.errore);
    return '';
  }
  async function avviaSync() {
    const url = indice && indice.sincronizzazione && indice.sincronizzazione.neonUrl;
    let ricordato = false;
    try { ricordato = localStorage.getItem('piano-studi:sync') === '1'; } catch (e) { /* niente */ }
    if (!url || !ricordato) return;
    try {
      const m = await import(new URL('sync.js', document.baseURI).href);
      const vecchia = indice.sessioni.find((x) => x.chiaveVecchia);
      sync = m.creaSync({
        url,
        sessioneVecchia: vecchia ? vecchia.id : null,
        // I progressi delle sessioni si inviano così come sono nel browser (per non perderli sul server).
        carica: () => ({ sessioni: leggiSessioniLocali(indice), quiz: m.leggiQuiz() }),
        // Qui si aggiornano solo i quiz: i progressi del piano li unisce la pagina del piano.
        applica: (unito) => {
          m.scriviQuiz(unito.quiz);
          history = store('quiz-history') || [];
          if (!session && !document.querySelector('.q-result')) {
            if (!current) renderSubjects();
            else if (pronte.has(current)) renderSubject(); // se le domande stanno ancora arrivando, ci pensa il caricamento
          }
        },
        avvisa: () => { const el = document.getElementById('q-sync'); if (el) el.innerHTML = testoSync(); },
      });
      sync.avvia();
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') sync.sincronizza(); });
    } catch (e) { /* senza sincronizzazione i risultati restano su questo browser */ }
  }

  /** Carica in ordine gli script di una lista (le banche dipendono da _materia.js). */
  function caricaScript(srcs) {
    return Promise.all(srcs.map((src) => new Promise((ok) => {
      const el = document.createElement('script');
      el.src = src;
      el.async = false; // eseguiti nell'ordine in cui sono aggiunti
      el.onload = ok;
      el.onerror = () => { console.error('Banca di domande non trovata: ' + src); ok(); };
      document.body.append(el);
    })));
  }

  async function avvia() {
    try {
      indice = await caricaIndice();
      sessione = sessioneScelta(indice);
      migraChiavi(indice);
      const [rp, rb] = await Promise.all([fetch(sessione.file, { cache: 'no-cache' }), fetch('quiz/banche.json', { cache: 'no-cache' })]);
      if (!rp.ok || !rb.ok) throw new Error('file mancanti');
      piano = await rp.json();
      banche = await rb.json();
      try { const rc = await fetch('quiz/conteggi.json', { cache: 'no-cache' }); if (rc.ok) conteggi = await rc.json(); } catch (e) { /* senza: si contano dopo */ }
      const elenco = (Array.isArray(piano.quiz) ? piano.quiz : []).filter((q) => q && Array.isArray(banche[q.banca]));
      MATERIE_PIANO = Object.fromEntries(elenco.map((q) => [q.banca, q.materia]));
      // Per la pagina iniziale bastano le schede delle materie; le domande si caricano quando apri una materia.
      await caricaScript(elenco.map((q) => `quiz/materie/${q.banca}/_materia.js`));
      const piano_ = document.querySelector('.schede a[href="./"]');
      if (piano_) piano_.href = urlSessione(indice, sessione.id);
    } catch (e) {
      app.innerHTML = '<p class="q-lead">Non riesco a caricare i quiz. Controlla la connessione e ricarica la pagina.</p>';
      document.documentElement.classList.add('pronto');
      return;
    }
    if (!Object.keys(SUBJECTS).length) {
      app.innerHTML = `<section class="q-hero"><div class="q-eyebrow">${esc(sessione.titolo || '')}</div><h1>Nessun quiz per questa sessione</h1><p class="q-lead">Le materie di questa sessione non hanno ancora banche di domande.</p></section>`;
      document.documentElement.classList.add('pronto');
      return;
    }
    const [start, extra] = location.hash.slice(1).split('/');
    if (SUBJECTS[start]) await apriMateria(start, { deboli: extra === 'deboli' }); else renderSubjects();
    document.documentElement.classList.add('pronto');
    avviaSync();
  }
  avvia();
})();
