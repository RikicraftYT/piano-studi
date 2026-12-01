registerTopic("kpi", {
  name: "SP riclassificato e indici (KPI)",
  blurb: "L5 · Riclassificazione finanziaria e funzionale (CCN, margini di struttura, CCNO, CINO, PFN), indici 1–32: liquidità e struttura, elasticità e leve, giorni e rotazioni, ROE/ROI/ROS e DuPont, indicatori di mercato, rischio e costo del capitale, profitto e valore economico, sviluppo, limiti dell'analisi",
  questions: (() => {
    const pick = G.pick, int = G.int;
    const t = EURO.t, m = EURO.m;
    const rd = (x) => Math.round(x * 100) / 100;
    const k = (x) => EURO.t(Math.round(x)) + " €/000";
    const mcK = (c, cands) => G.mc(Math.round(c), cands.map(Math.round), k);
    const R2 = (x) => "$" + x.toFixed(2).replace(".", "{,}") + "$";
    const d2 = (x) => x.toFixed(2).replace(".", "{,}");
    const pc1 = (x) => "$" + x.toFixed(1).replace(".", "{,}") + "\\%$";
    const pc2 = (x) => "$" + x.toFixed(2).replace(".", "{,}") + "\\%$";
    const p1 = (x) => x.toFixed(1).replace(".", "{,}");
    const gg = (x) => "$" + Math.round(x) + "$ giorni";
    const mcR = (c, cands) => G.mc(c, cands, R2);
    const match = (level, table, ask, explain, reverse, extra = []) => () => {
      const i = Math.floor(Math.random() * table.length), row = table[i];
      const col = reverse ? 1 : 0, key = reverse ? 0 : 1;
      const others = G.shuffle(table.filter((_, j) => j !== i).concat(extra).map((x) => x[col]).filter((s, j, a) => s !== row[col] && a.indexOf(s) === j)).slice(0, 3);
      return [level, ask(row[key], row), row[col], others, explain ? explain(row) : row[0] + ": " + row[1] + "."];
    };
    // Stato Patrimoniale coerente (€/000): crediti e debiti operativi tutti entro 12 mesi
    const sp = () => {
      let s;
      do {
        s = { imm: 500 * int(2, 10), mat: 1000 * int(10, 60), rim: 1000 * int(5, 25), cli: 1000 * int(8, 30), alt: 500 * int(1, 6), liq: 500 * int(2, 14),
          tfr: 500 * int(2, 10), bM: 1000 * int(4, 30), bB: 1000 * int(2, 12), forn: 1000 * int(6, 25), dop: 500 * int(2, 10) };
        s.att = s.imm + s.mat + s.rim + s.cli + s.alt + s.liq;
        s.pn = s.att - s.tfr - s.bM - s.bB - s.forn - s.dop;
      } while (s.pn < 0.2 * s.att);
      s.AI = s.imm + s.mat; s.AC = s.rim + s.cli + s.alt + s.liq; s.PC = s.bB + s.forn + s.dop; s.Pcons = s.bM + s.tfr;
      s.Li = s.liq; s.Ld = s.cli + s.alt;
      s.CCN = s.AC - s.PC; s.MS1 = s.pn - s.AI; s.MS2 = s.pn + s.Pcons - s.AI;
      s.CCNO = s.rim + s.cli + s.alt - s.forn - s.dop; s.CINO = s.AI - s.tfr + s.CCNO;
      s.PFN = s.bM + s.bB - s.liq; s.PFNbt = s.bB - s.liq;
      return s;
    };
    const testoSP = (s) => r`SP (€/000). Attivo: immobilizzazioni immateriali ${t(s.imm)}, materiali ${t(s.mat)}, rimanenze ${t(s.rim)}, crediti verso clienti ${t(s.cli)}, altri crediti operativi ${t(s.alt)}, liquidità ${t(s.liq)}. Passivo: patrimonio netto ${t(s.pn)}, TFR ${t(s.tfr)}, banche oltre 12 mesi ${t(s.bM)}, banche entro 12 mesi ${t(s.bB)}, fornitori ${t(s.forn)}, altri debiti operativi ${t(s.dop)}. Crediti e debiti operativi scadono tutti entro 12 mesi.`;
    // dati di redditività coerenti (€/000), imposte 24%
    const red = () => {
      const CINO = 1000 * int(10, 100), NAT = pick([0.8, 1, 1.2, 1.25, 1.5, 1.6, 2, 2.5]), ros = pick([5, 6, 8, 10, 12, 15]);
      const R = CINO * NAT, RO = R * ros / 100, PN = CINO * pick([0.4, 0.5, 0.6, 0.625, 0.8]), PFN = CINO - PN;
      const OF = Math.round(PFN * pick([0.04, 0.05, 0.06])), UN = Math.round((RO - OF) * 0.76);
      return { CINO, NAT, ros, R, RO, PN, PFN, OF, UN, ROI: RO / CINO * 100, ROE: UN / PN * 100, lev: CINO / PN, inc: UN / RO };
    };

    return [
      /* ---------- perché l'analisi per indici ---------- */
      ["F", r`Qual è lo scopo primario dell'impresa secondo la L5?`,
        r`creare valore per i soci, in equilibrio patrimoniale e finanziario nel tempo, tenendo conto degli stakeholder`, [r`massimizzare il fatturato dell'anno`, r`minimizzare le imposte pagate`, r`distribuire tutto l'utile ai soci ogni anno`],
        r`Gli stakeholder sono dipendenti, clienti, fornitori, collettività, erario, finanziatori.`],
      ["M", r`Come si misura il valore creato da una società quotata e da una non quotata?`,
        r`quotata: variazione della capitalizzazione (numero di azioni per quotazione); non quotata: si stima con indicatori di performance e profittabilità`, [r`in entrambi i casi con l'utile netto`, r`quotata: con il fatturato; non quotata: con il patrimonio netto contabile`, r`in entrambi i casi con il dividendo per azione`],
        r`Stimare il valore creato da una non quotata è il punto d'arrivo della lezione (profitto e valore economico).`],
      ["M", r`A quali condizioni gli indici di bilancio sono "segnaletici", cioè dicono qualcosa di vero?`,
        r`bilancio attendibile, bilancio riclassificato con lettura della Nota Integrativa, indici valutati come sistema organico`, [r`basta che il bilancio sia approvato dall'assemblea`, r`basta calcolare almeno dieci indici`, r`basta confrontarli con la media nazionale`],
        r`Regola d'oro: un indice da solo dice poco; serve sempre un confronto e il sistema degli altri indici.`],
      match("M", [
        ["Patrimoniale", "attività e passività: come si finanziano gli investimenti?"],
        ["Economico", "ricavi e costi: quanto è redditizia l'impresa?"],
        ["Finanziario", "flussi di cassa in entrata e uscita: è solvibile?"],
        ["Competitivo", "ha un vantaggio di costo o di differenziazione?"],
      ], (d) => r`Quale dei quattro profili dell'analisi risponde alla domanda «${d}»?`,
        (row) => r`Profilo ${row[0].toLowerCase()}: ${row[1]}`),
      ["F", r`Come si definisce, in generale, un KPI (indicatore) nella L5?`,
        r`risultato ottenuto diviso energia (risorse) impiegata, come un rendimento`, [r`energia impiegata divisa risultato ottenuto`, r`differenza tra ricavi e costi`, r`valore assoluto dell'utile`],
        r`Per avere un KPI alto: a parità di risultato si usa meno energia, a parità di energia si ottiene più risultato.`],
      match("M", [
        ["Positività", "il valore è favorevole o no?"],
        ["Tendenza", "migliora o peggiora?"],
        ["Volatilità", "è stabile o oscilla?"],
        ["Concentrazione", "dipende da pochi clienti?"],
      ], (d) => r`Nella lettura di un KPI, quale aspetto corrisponde alla domanda «${d}»?`,
        (row) => r`${row[0]}: ${row[1]}`),
      match("M", [
        ["indici 1–3", "situazione finanziaria: liquidità, disponibilità, autocopertura"],
        ["indici 4–5", "struttura finanziaria: indipendenza finanziaria"],
        ["indici 6–9bis", "elasticità di impieghi e fonti, BEP, leve operative"],
        ["indici 10–20", "dilazione e rotazione: DSO, DPO, DWO, rotazioni, NAT, durata PFN"],
        ["indici 21–23", "redditività: ROE, ROI, ROS"],
        ["indici 25–28", "rischio: beta, costo del capitale (Ke, WACC)"],
        ["indici 29–32", "profittabilità: profitto economico, valore economico, POI, IVPN"],
      ], (d) => r`Nella mappa degli indici della L5, quali numeri corrispondono alla famiglia «${d}»?`,
        (row) => r`${row[0]}: ${row[1]}. Gli indici di sviluppo (g) chiudono la mappa.`),

      /* ---------- dal civilistico al riclassificato ---------- */
      ["M", r`Perché lo SP civilistico non basta per l'analisi della solvibilità?`,
        r`perché comunica la natura del finanziamento e non la sua esigibilità: un mutuo sta tutto in D) Debiti, sia la rata dei prossimi 12 mesi sia quella tra 10 anni`, [r`perché non riporta il patrimonio netto`, r`perché è redatto a valori di mercato`, r`perché non distingue attivo e passivo`],
        r`Per questo serve la Nota Integrativa (scadenze entro/oltre 12 mesi) e poi la riclassificazione.`],
      ["F", r`Quali sono i due criteri di riclassificazione dello SP visti nella L5?`,
        r`finanziario (conta la scadenza) e funzionale (conta l'area di gestione: operativa o finanziaria)`, [r`per natura e per destinazione`, r`a costo del venduto e a valore aggiunto`, r`a valori contabili e a valori di mercato`],
        r`Il finanziario porta a CCN e indici di liquidità; il funzionale a CINO, CCNO e PFN.`],
      ["M", r`Nella riclassificazione finanziaria, che cosa decide dove va una voce?`,
        r`la scadenza (entro o oltre 12 mesi), non il nome della voce civilistica`, [r`il nome della voce civilistica`, r`se la voce è operativa o finanziaria`, r`l'importo della voce`],
        r`Esempio: un mutuo di 100 di cui 10 da rimborsare entro 12 mesi va per 10 nelle passività correnti e per 90 nelle consolidate.`],
      () => { const D = 1000 * int(5, 40), q = 1000 * int(1, 5);
        const g = mcK(q, [D, D - q, 0, q * 2, D + q]);
        return ["F", r`Un mutuo bancario di ${t(D)} €/000 va rimborsato per ${t(q)} €/000 entro 12 mesi e per il resto negli anni successivi. Nella riclassificazione finanziaria, quanto va nelle passività correnti?`, g.good, g.bad,
          r`Conta la scadenza: ${t(q)} nelle passività correnti, ${t(D - q)} nelle consolidate. Nel civilistico il mutuo sta tutto in D.4.`]; },
      ["D", r`Un credito verso un cliente con scadenza a 18 mesi: dove va nel riclassificato finanziario e dove nel funzionale?`,
        r`finanziario: attività immobilizzate (scade oltre 12 mesi); funzionale: CCNO (è commerciale, quindi operativo)`, [r`in entrambi nell'attivo corrente`, r`finanziario: attivo corrente; funzionale: PFN`, r`in entrambi tra le immobilizzazioni`],
        r`È la differenza vista nell'esercizio OrbitaTech: nel finanziario il credito a 18 mesi va tra le immobilizzazioni, nel funzionale resta nel CCNO.`],
      ["M", r`Dove va il TFR nella riclassificazione finanziaria e in quella funzionale?`,
        r`finanziaria: tra le passività consolidate; funzionale: si sottrae dal capitale investito (CINO)`, [r`in entrambe tra le passività correnti`, r`finanziaria: patrimonio netto; funzionale: PFN`, r`in entrambe nella PFN`],
        r`$CINO=CFNO-TFR+CCNO$.`],
      ["M", r`Che cosa sono, nello SP finanziario, le liquidità immediate (Li) e le liquidità differite (Ld)?`,
        r`Li: cassa e banche attive; Ld: crediti e ratei attivi (senza magazzino)`, [r`Li: crediti a breve; Ld: magazzino`, r`Li: titoli immobilizzati; Ld: crediti oltre 12 mesi`, r`Li: cassa e magazzino; Ld: immobilizzazioni`],
        r`L'attivo corrente è $Li+Ld+$ magazzino.`],
      ["D", r`Perché il margine di struttura secondario $MS2=PN+\text{Pcons}-AI$ coincide sempre con il CCN?`,
        r`perché totale impieghi = totale fonti: $AI+AC=PN+\text{Pcons}+PC$, quindi $PN+\text{Pcons}-AI=AC-PC$`, [r`perché il TFR è nullo`, r`è una coincidenza dei dati del caso guida`, r`perché le passività consolidate sono sempre pari all'attivo immobilizzato`],
        r`Se $MS2>0$ le fonti durevoli coprono per intero gli impieghi durevoli.`],
      ["M", r`AeroStrutture ha $MS1=PN-AI=-20.000$ e $MS2=+16.000$ (€/000). Come si legge?`,
        r`il PN non basta a coprire le immobilizzazioni, ma aggiungendo mutui e TFR la copertura è completa`, [r`l'impresa è insolvente`, r`il PN copre da solo tutte le immobilizzazioni`, r`le passività correnti finanziano le immobilizzazioni`],
        r`MS1 negativo e MS2 positivo: gli impieghi durevoli sono finanziati da fonti durevoli, non solo dai soci.`],
      ["M", r`Che differenza c'è tra CCN (criterio finanziario) e CCNO (criterio funzionale)?`,
        r`il CCN include cassa e debiti bancari a breve; il CCNO li esclude, perché vanno nella PFN`, [r`sono la stessa grandezza`, r`il CCNO include la cassa, il CCN no`, r`il CCN esclude il magazzino, il CCNO lo include`],
        r`Il CCNO è rimanenze più crediti operativi meno debiti operativi (fornitori, acconti, altri).`],
      ["M", r`Che cosa significa una PFN negativa?`,
        r`che l'impresa ha cassa netta (net cash): la liquidità supera i debiti finanziari`, [r`che l'impresa è in perdita`, r`che il patrimonio netto è negativo`, r`che i debiti finanziari superano la liquidità`],
        r`$PFN=$ debiti finanziari $-$ liquidità $-$ attività finanziarie a breve. Nel caso guida SkyEng ha $PFN=-1.500$ €/000.`],
      ["M", r`Che cosa comporta un CCNO che cresce durante l'anno?`,
        r`cassa assorbita: più crediti e magazzino (o meno debiti operativi) da finanziare`, [r`cassa generata`, r`un aumento automatico dell'utile`, r`una riduzione della PFN`],
        r`È il tema dei flussi di cassa (L7): la crescita del circolante assorbe liquidità.`],
      () => { const T = [["mutuo bancario", "PFN (debito finanziario)"], ["scoperto di conto corrente", "PFN (debito finanziario)"], ["obbligazioni emesse", "PFN (debito finanziario)"], ["cassa e depositi bancari", "PFN (si sottrae dai debiti finanziari)"],
          ["crediti verso clienti", "CCNO (attività operativa circolante)"], ["rimanenze di materie prime", "CCNO (attività operativa circolante)"], ["debiti verso fornitori", "CCNO (passività operativa, si sottrae)"], ["acconti da clienti", "CCNO (passività operativa, si sottrae)"],
          ["impianti e macchinari", "CFNO (capitale fisso operativo)"], ["brevetti", "CFNO (capitale fisso operativo)"], ["trattamento di fine rapporto", "si sottrae dal capitale investito (CINO)"]];
        const [v, c] = pick(T); const all = [...new Set(T.map((x) => x[1]))].filter((x) => x !== c);
        const bad = G.shuffle(all.filter((x) => x.slice(0, 3) !== c.slice(0, 3))).slice(0, 2).concat(G.shuffle(all.filter((x) => x.slice(0, 3) === c.slice(0, 3))).slice(0, 1));
        while (bad.length < 3) bad.push(G.shuffle(all.filter((x) => !bad.includes(x)))[0]);
        return ["M", r`Nella riclassificazione funzionale, dove va la voce «${v}»?`, c, bad,
          r`Metodo rapido: nasce dal ciclo operativo (comprare, produrre, vendere, pagare dipendenti e fisco)? Allora CCNO se circolante o CFNO se immobilizzazione. È denaro prestato o depositato? Allora PFN. Il TFR si sottrae dal capitale investito, il PN sta nel CANO.`]; },
      match("M", [
        ["Criterio finanziario", "pago i debiti in scadenza?"],
        ["Criterio funzionale", "quanto rende il capitale investito?"],
      ], (d) => r`Quale criterio di riclassificazione dello SP risponde alla domanda «${d}»?`,
        (row) => r`Finanziario: scadenza, CCN, margini di struttura, indici di liquidità e disponibilità. Funzionale: area di gestione, CCNO, PFN, CINO, autocopertura, IF, ROI.`, false,
        [["Criterio civilistico", "-"], ["Criterio fiscale", "-"]]),
      ["M", r`Nel caso guida, che cosa distingue AeroStrutture (capital-intensive) da SkyEng (servizi di ingegneria)?`,
        r`Aero ha CINO per circa il 76% fisso e debito netto; Sky ha CINO per circa il 90% circolante e cassa netta`, [r`Aero ha cassa netta, Sky debito netto`, r`entrambe hanno CINO quasi tutto circolante`, r`Sky ha impianti costosi e magazzino elevato`],
        r`Aero: autoclavi, magazzino elevato, cicli lunghi, acconti dai clienti. Sky: pochi investimenti fissi, personale alto e fisso, clienti lenti, nessun debito netto.`],
      () => { const s = sp(); const v = s.CCN;
        const g = mcK(v, [s.MS1, s.CCNO, s.AC - s.forn - s.dop, s.AC - s.PC - s.bM]);
        return ["F", testoSP(s) + r` Quanto vale il capitale circolante netto (CCN, criterio finanziario)?`, g.good, g.bad,
          r`$AC=${m(s.rim)}+${m(s.cli)}+${m(s.alt)}+${m(s.liq)}=${m(s.AC)}$; $PC=${m(s.bB)}+${m(s.forn)}+${m(s.dop)}=${m(s.PC)}$; $CCN=${m(v)}$ €/000 (uguale a $MS2$).`]; },
      () => { const s = sp(); const v = s.MS1;
        const g = mcK(v, [s.MS2, s.pn - s.mat, s.pn + s.tfr - s.AI, s.AI - s.pn + s.bM]);
        return ["M", testoSP(s) + r` Quanto vale il margine di struttura primario $MS1$?`, g.good, g.bad,
          r`$MS1=PN-AI=${m(s.pn)}-${m(s.AI)}=${m(v)}$ €/000. Con le passività consolidate: $MS2=${m(s.MS2)}$.`]; },
      () => { const s = sp(); const v = s.CCNO;
        const g = mcK(v, [s.CCN, s.CCNO + s.liq, s.rim + s.cli + s.alt - s.forn, s.CCNO - s.bB]);
        return ["M", testoSP(s) + r` Quanto vale il capitale circolante netto operativo (CCNO)?`, g.good, g.bad,
          r`$CCNO=(${m(s.rim)}+${m(s.cli)}+${m(s.alt)})-(${m(s.forn)}+${m(s.dop)})=${m(v)}$ €/000. Cassa e banche a breve vanno nella PFN.`]; },
      () => { const s = sp(); const v = s.CINO;
        const g = mcK(v, [s.CINO + s.tfr, s.AI + s.CCN, s.att, s.AI - s.tfr + s.CCN]);
        return ["D", testoSP(s) + r` Quanto vale il capitale investito netto operativo (CINO)?`, g.good, g.bad,
          r`$CFNO=${m(s.AI)}$; $CCNO=${m(s.CCNO)}$; $CINO=CFNO-TFR+CCNO=${m(s.AI)}-${m(s.tfr)}+${m(s.CCNO)}=${m(v)}$ €/000. Controllo: $CANO=PN+PFN=${m(s.pn)}+${m(s.PFN)}=${m(s.pn + s.PFN)}$.`]; },
      () => { const s = sp(); const v = s.PFN;
        const g = mcK(v, [s.bM + s.bB, s.PFNbt, s.bM - s.liq + s.tfr, s.bM + s.bB + s.liq]);
        return ["M", testoSP(s) + r` Quanto vale la posizione finanziaria netta (PFN)?`, g.good, g.bad,
          r`$PFN=$ debiti finanziari $-$ liquidità $=${m(s.bM)}+${m(s.bB)}-${m(s.liq)}=${m(v)}$ €/000 (di cui a breve ${t(s.PFNbt)}).`]; },

      /* ---------- indici 1–5 ---------- */
      ["F", r`Che motto accompagna, nella L5, gli indici di situazione finanziaria?`,
        r`"Revenue is vanity. Profit is sanity. Cash is reality."`, [r`"What gets measured gets managed."`, r`"Think well, act better, for value."`, r`"Cash is king, debt is queen."`],
        r`Il fatturato fa scena, il profitto è buon senso, la cassa è la realtà.`],
      ["F", r`Che cosa misura l'indice di liquidità (quick ratio, acid test) e quando è buono?`,
        r`se si pagano i debiti a breve senza vendere il magazzino: $(Li+Ld)/(\text{debiti a breve})$, buono se maggiore di 1`, [r`se si pagano i debiti a breve con tutto il circolante, magazzino compreso; buono se minore di 1`, r`quanti anni di MOL servono per rimborsare i debiti`, r`il rapporto tra PFN e PN; buono se maggiore di 1`],
        r`AeroStrutture: $(5.000+39.000)/56.000=0{,}79$: senza vendere il magazzino non copre i debiti a breve.`],
      ["M", r`L'indice di disponibilità (current ratio) è maggiore di 1. A che cosa equivale?`,
        r`a un capitale circolante netto positivo (CCN maggiore di 0)`, [r`a una PFN negativa`, r`a un ROE maggiore del ROI`, r`a un magazzino nullo`],
        r`$ID=CCL/PC$: se l'attivo corrente supera le passività correnti, $CCN=AC-PC>0$.`],
      () => { const s = sp(); const v = (s.Li + s.Ld) / s.PC;
        const g = mcR(v, [s.AC / s.PC, s.Li / s.PC, (s.Li + s.Ld) / (s.forn + s.dop), (s.Li + s.Ld) / (s.PC + s.Pcons)]);
        return ["M", testoSP(s) + r` Quanto vale l'indice di liquidità (quick ratio)?`, g.good, g.bad,
          r`$IL=(Li+Ld)/PC=(${m(s.liq)}+${m(s.Ld)})/${m(s.PC)}\approx${d2(v)}$. Il magazzino non entra; i debiti a breve comprendono anche le banche entro 12 mesi.`]; },
      () => { const s = sp(); const v = s.AC / s.PC;
        const g = mcR(v, [(s.Li + s.Ld) / s.PC, s.AC / (s.PC + s.Pcons), s.AC / (s.forn + s.dop), (s.AC - s.liq) / s.PC]);
        return ["F", testoSP(s) + r` Quanto vale l'indice di disponibilità (current ratio)?`, g.good, g.bad,
          r`$ID=AC/PC=${m(s.AC)}/${m(s.PC)}\approx${d2(v)}$ (il CCN è ${t(s.CCN)} €/000).`]; },
      () => { const AC = 10 * int(20, 60), mag = 10 * int(5, Math.floor(AC / 25)), PC = 10 * int(12, 40); const IL = (AC - mag) / PC, ID = AC / PC;
        const ok = (x) => R2(x);
        const good = r`$ID=${d2(ID)}$; $IL=${d2(IL)}$`;
        const pool = [[IL, ID], [ID, mag / PC], [PC / AC, PC / (AC - mag)], [ID, (AC - mag) / AC], [(AC - mag) / PC, mag / PC]].map(([a, b]) => r`$ID=${d2(a)}$; $IL=${d2(b)}$`);
        const bad = pool.filter((x, j, a) => x !== good && a.indexOf(x) === j).slice(0, 3);
        return ["F", r`Attivo corrente ${AC} (di cui magazzino ${mag}), passività correnti ${PC}. Quanto valgono indice di disponibilità e indice di liquidità?`, good, bad,
          r`$ID=${AC}/${PC}=${d2(ID)}$; $IL=(${AC}-${mag})/${PC}=${d2(IL)}$: la liquidità esclude il magazzino.`]; },
      ["M", r`Che cosa misura l'autocopertura del CFNO, $(PN+PFN_{mlt})/CFNO$?`,
        r`se gli investimenti durevoli sono finanziati da fonti durevoli; bene se almeno 1`, [r`se i debiti a breve sono coperti dal magazzino`, r`il rendimento del capitale fisso`, r`quanti giorni servono per incassare i crediti`],
        r`AeroStrutture: $(60.000+30.000)/80.000=1{,}125$; SkyEng $3{,}25$.`],
      () => { const s = sp(); const v = (s.pn + s.bM) / s.AI;
        const g = mcR(v, [s.pn / s.AI, (s.pn + s.PFN) / s.AI, (s.pn + s.Pcons) / s.AI, (s.pn + s.bM) / s.CINO]);
        return ["D", testoSP(s) + r` Quanto vale l'autocopertura del CFNO?`, g.good, g.bad,
          r`$PFN_{mlt}=$ banche oltre 12 mesi $=${m(s.bM)}$; $CFNO=${m(s.AI)}$; autocopertura $=(${m(s.pn)}+${m(s.bM)})/${m(s.AI)}\approx${d2(v)}$.`]; },
      ["M", r`Che cosa indica l'indice di indipendenza finanziaria $PFN/PN=0{,}62$ (AeroStrutture)?`,
        r`0,62 € di debito finanziario netto per ogni euro dei soci; sopra 1 l'indipendenza si riduce`, [r`che il 62% dell'attivo è finanziato dai soci`, r`che l'impresa ha cassa netta`, r`che il ROE è il 62% del ROI`],
        r`$37.000/60.000=0{,}62$. SkyEng ha $-0{,}13$: PFN negativa, cioè cassa netta.`],
      () => { const s = sp(); const v = s.PFN / s.pn;
        const g = mcR(v, [(s.bM + s.bB) / s.pn, s.PFN / s.CINO, s.pn / s.PFN, (s.bM + s.bB + s.forn) / s.pn]);
        return ["M", testoSP(s) + r` Quanto vale l'indice di indipendenza finanziaria $PFN/PN$ (valori contabili)?`, g.good, g.bad,
          r`$PFN=${m(s.bM)}+${m(s.bB)}-${m(s.liq)}=${m(s.PFN)}$; $PFN/PN=${m(s.PFN)}/${m(s.pn)}\approx${d2(v)}$. Si usa il debito netto, non quello lordo.`]; },
      ["D", r`Che differenza c'è tra l'indice 4 e l'indice 5 di indipendenza finanziaria?`,
        r`il 4 usa PFN e PN a valori contabili; il 5 a valori economici ($VPN=PN+$ avviamento)`, [r`il 4 usa il debito lordo, il 5 quello netto`, r`il 4 è a breve termine, il 5 a medio-lungo`, r`il 4 si calcola sul CINO, il 5 sul totale attivo`],
        r`Stesso rapporto, con PN e PFN a valore economico.`],

      /* ---------- elasticità, BEP e leve ---------- */
      ["M", r`Che cosa misura il grado di elasticità degli investimenti $GEI=CCNO/CINO$?`,
        r`la quota del capitale investito liquidabile entro l'esercizio successivo`, [r`la quota delle fonti da rimborsare entro l'anno`, r`il rendimento del capitale circolante`, r`la velocità di incasso dei crediti`],
        r`AeroStrutture $0{,}24$, SkyEng $0{,}90$. Impieghi "rigidi" (GEI basso) significano lenta reazione ai cali di domanda.`],
      () => { const s = sp(); const v = s.CCNO / s.CINO;
        const g = mcR(v, [s.CCN / s.CINO, s.CCNO / s.att, (s.CINO - s.CCNO) / s.CINO, s.PFNbt / s.CINO]);
        return ["D", testoSP(s) + r` Quanto vale il grado di elasticità degli investimenti (GEI)?`, g.good, g.bad,
          r`$CCNO=${m(s.CCNO)}$; $CINO=${m(s.CINO)}$; $GEI=CCNO/CINO\approx${d2(v)}$.`]; },
      () => { const s = sp(); const v = s.PFNbt / s.CINO;
        const g = mcR(v, [s.bB / s.CINO, s.PFN / s.CINO, s.PFNbt / s.pn, s.PC / s.att]);
        return ["D", testoSP(s) + r` Quanto vale il grado di elasticità dei finanziamenti $GEF=PFN_{bt}/CANO$?`, g.good, g.bad,
          r`$PFN_{bt}=${m(s.bB)}-${m(s.liq)}=${m(s.PFNbt)}$; $CANO=PN+PFN=${m(s.pn + s.PFN)}$; $GEF\approx${d2(v)}$: quota delle fonti da rimborsare entro l'esercizio successivo.`]; },
      ["M", r`Che cosa indica il Break Even Point normalizzato $BEP_n=CFT/MDC$?`,
        r`la percentuale minima dei ricavi attuali che serve per coprire tutti i costi; per 365 dà il giorno dell'anno del pareggio`, [r`i ricavi in euro che servono per il pareggio`, r`il numero di pezzi da vendere per il pareggio`, r`il rapporto tra costi variabili e ricavi`],
        r`AeroStrutture: $46.000/60.000=76{,}7\%$; $BEP=0{,}767\cdot120=92$ M€, giorno 280 (7 ottobre) con vendite uniformi.`],
      () => { const R = 1000 * int(30, 150), mp = pick([40, 50, 60]), MDC = R * mp / 100, CFT = 100 * Math.round(MDC * pick([0.7, 0.75, 0.8, 0.85]) / 100); const b = CFT / MDC * 100;
        const g = G.mc(b, [CFT / R * 100, MDC / CFT * 100, (MDC - CFT) / MDC * 100, CFT / (R - MDC) * 100], pc1);
        return ["M", r`Ricavi ${t(R)}, margine di contribuzione ${t(MDC)}, costi fissi totali ${t(CFT)} (€/000). Quanto vale il BEP normalizzato?`, g.good, g.bad,
          r`$BEP_n=CFT/MDC=${m(CFT)}/${m(MDC)}\approx${p1(b)}\%$ dei ricavi attuali, cioè circa ${t(Math.round(R * b / 100))} €/000 di ricavi.`]; },
      () => { const mp = pick([40, 50, 60]), MDC = 1000 * int(20, 80), CFT = 100 * Math.round(MDC * pick([0.6, 0.7, 0.75, 0.8, 0.9]) / 100); const day = CFT / MDC * 365;
        const g = G.mc(Math.round(day), [Math.round(CFT / (MDC / (mp / 100)) * 365), Math.round(365 - day), Math.round(MDC / CFT * 100), Math.round(day * 0.8), Math.round(Math.min(364, day * 1.15))], (x) => "giorno " + x);
        return ["D", r`Margine di contribuzione ${t(MDC)} €/000 (MdC% ${mp}%), costi fissi totali ${t(CFT)} €/000, vendite uniformi nell'anno. In quale giorno dell'anno si raggiunge il pareggio?`, g.good, g.bad,
          r`$BEP_n=${m(CFT)}/${m(MDC)}\approx${p1(CFT / MDC * 100)}\%$; giorno $\approx BEP_n\cdot365\approx${Math.round(day)}$.`]; },
      match("M", [
        ["Meno costi fissi", "rinegoziare contratti, ridurre capacità inutilizzata"],
        ["Da fisso a variabile", "make or buy, subfornitura per i picchi"],
        ["Più fatturato (VPM)", "volumi, prezzi e mix; servizi MRO"],
        ["Acquisti migliori", "accordi quadro, meno scarti"],
        ["Struttura efficiente", "digitalizzare amministrazione e qualità"],
      ], (d) => r`Quale leva per ridurre il BEP% corrisponde a questi esempi: ${d}?`,
        (row) => r`${row[0]}: ${row[1]}.`),
      ["M", r`Come si definiscono la leva operativa sui volumi (LOV) e quella sui prezzi (LOP)?`,
        r`$LOV=MDC/ROL$ e $LOP=\text{Ricavi}/ROL$`, [r`$LOV=\text{Ricavi}/ROL$ e $LOP=MDC/ROL$`, r`$LOV=ROL/MDC$ e $LOP=ROL/\text{Ricavi}$`, r`$LOV=CFT/MDC$ e $LOP=CFT/\text{Ricavi}$`],
        r`$\Delta ROL\%=\Delta\text{Volumi}\%\cdot LOV$; $\Delta ROL\%=\Delta\text{Prezzi}\%\cdot LOP$. AeroStrutture: LOV 4,29, LOP 8,57.`],
      ["D", r`Perché la leva sui prezzi (LOP) è sempre maggiore della leva sui volumi (LOV)?`,
        r`perché un aumento di prezzo fa crescere solo i ricavi, mentre un aumento di volumi fa crescere anche i costi variabili`, [r`perché i prezzi variano più dei volumi`, r`perché la LOP include gli oneri finanziari`, r`non è vero: LOV è sempre maggiore`],
        r`AeroStrutture, +1%: volumi → MDC $+600$, ROL $+4{,}3\%$; prezzi → ricavi $+1.200$, ROL $+8{,}6\%$. Un aumento di prezzo "va tutto in utile operativo".`],
      () => { const R = 1000 * int(40, 150), MDC = R * pick([0.4, 0.5, 0.6]), ROL = 100 * Math.round(MDC * pick([0.15, 0.2, 0.25, 0.3]) / 100); const d = pick([1, 2, 5]); const tipo = pick(["volumi", "prezzi"]);
        const L = tipo === "volumi" ? MDC / ROL : R / ROL, L2 = tipo === "volumi" ? R / ROL : MDC / ROL; const v = d * L;
        const g = G.mc(v, [d * L2, d, d * ROL / R * 100, d * L / 2], pc1);
        return ["D", r`Ricavi ${t(R)}, margine di contribuzione ${t(MDC)}, ROL ${t(ROL)} (€/000). Di quanto varia in percentuale il ROL se aumentano del ${d}% i ${tipo} (tutto il resto invariato)?`, g.good, g.bad,
          r`${tipo === "volumi" ? r`$LOV=MDC/ROL=${m(MDC)}/${m(ROL)}\approx${d2(L)}$` : r`$LOP=\text{Ricavi}/ROL=${m(R)}/${m(ROL)}\approx${d2(L)}$`}; $\Delta ROL\%\approx${d}\%\cdot${d2(L)}=${p1(v)}\%$.`]; },

      /* ---------- giorni e rotazioni ---------- */
      ["M", r`Perché nel DSO i ricavi al denominatore si moltiplicano per $(1+IVA)$?`,
        r`perché i crediti verso clienti contengono l'IVA, mentre i ricavi del CE no`, [r`per tener conto dell'inflazione`, r`perché l'IVA è un costo dell'impresa`, r`per convertire i ricavi in flussi di cassa netti`],
        r`$DSO=\text{Crediti medi}/[\text{Ricavi}\cdot(1+IVA)]\cdot365$; lo stesso vale per i debiti verso fornitori nel DPO.`],
      () => { const R = 1000 * int(20, 150), c0 = 500 * int(6, 40), c1 = c0 + 500 * pick([-4, -3, -2, -1, 1, 2, 3, 4, 5, 6]), iva = 22; const med = (c0 + c1) / 2; const v = med / (R * 1.22) * 365;
        const g = G.mc(Math.round(v), [Math.round(med / R * 365), Math.round(c1 / (R * 1.22) * 365), Math.round(c0 / (R * 1.22) * 365), Math.round(med / (R * 1.22) * 360 + 5)], gg);
        return ["M", r`Ricavi ${t(R)} €/000 (IVA ${iva}%); crediti verso clienti a inizio anno ${t(c0)} e a fine anno ${t(c1)} €/000. Quanto vale il DSO?`, g.good, g.bad,
          r`Crediti medi $=(${m(c0)}+${m(c1)})/2=${m(med)}$; $DSO=${m(med)}/(${m(R)}\cdot1{,}22)\cdot365\approx${Math.round(v)}$ giorni.`]; },
      ["M", r`Nel DPO di AeroStrutture gli acquisti sono 69.000 €/000, mentre materie (54.000) più servizi (14.000) fanno 68.000. Perché?`,
        r`perché gli acquisti non sono i consumi: il magazzino materie prime è aumentato di 1.000`, [r`per un errore di arrotondamento`, r`perché si aggiunge l'IVA`, r`perché si includono gli ammortamenti`],
        r`$\text{Acquisti}=54.000+1.000+14.000=69.000$: le materie comprate e rimaste in magazzino sono acquisti ma non consumi.`],
      () => { const cons = 1000 * int(10, 60), sv = 1000 * int(3, 20), mp0 = 500 * int(4, 20), dmp = 500 * int(-4, 6), f0 = 500 * int(6, 30), f1 = 500 * int(6, 30);
        const A = cons + dmp + sv; const med = (f0 + f1) / 2; const v = med / (A * 1.22) * 365;
        const g = G.mc(Math.round(v), [Math.round(med / ((cons + sv) * 1.22) * 365), Math.round(med / (A) * 365), Math.round(f1 / (A * 1.22) * 365), Math.round(med / (cons * 1.22) * 365)], gg);
        return ["D", r`Consumi di materie ${t(cons)}, servizi ${t(sv)} €/000; magazzino materie prime da ${t(mp0)} a ${t(mp0 + dmp)}; debiti verso fornitori da ${t(f0)} a ${t(f1)} €/000; IVA 22%. Quanto vale il DPO?`, g.good, g.bad,
          r`$\text{Acquisti}=$ consumi $+$ variazione magazzino MP $+$ servizi $=${m(cons)}${dmp < 0 ? "" : "+"}${m(dmp)}+${m(sv)}=${m(A)}$; fornitori medi $${m(med)}$; $DPO=${m(med)}/(${m(A)}\cdot1{,}22)\cdot365\approx${Math.round(v)}$ giorni.`]; },
      ["D", r`Un'impresa incassa i clienti a 70 giorni e paga i fornitori a 75. Si può concludere che non deve finanziare nulla perché $70-75=-5$ giorni?`,
        r`no: i giorni si riferiscono a basi diverse (ricavi e acquisti) e vanno trasformati in euro`, [r`sì: con DPO maggiore del DSO non serve finanziamento`, r`sì, ma solo se l'IVA è al 22%`, r`no: bisogna sommare i giorni, non sottrarli`],
        r`Esempio della slide: ricavi 2,0 M€, acquisti 1,36 M€: crediti $467.945$ €, debiti $340.932$ €, da finanziare circa $127.014$ €.`],
      () => { const R = 100000 * int(10, 40), mg = pick([0.25, 0.3, 0.32, 0.35, 0.4]), A = R * (1 - mg), dso = pick([60, 70, 80, 90]), dpo = dso + pick([0, 5, 10, 15]);
        const C = R * 1.22 * dso / 365, D = A * 1.22 * dpo / 365; const v = C - D;
        const g = G.mc(Math.round(v), [Math.round((dso - dpo) * R * 1.22 / 365), Math.round(R * dso / 365 - A * dpo / 365), 0, Math.round(C)], (x) => EURO.opt(x));
        return ["D", r`Ricavi ${t(R)} €, acquisti ${t(A)} € (IVA 22% su entrambi); incasso medio a ${dso} giorni, pagamento medio a ${dpo} giorni. Quanti euro di crediti meno debiti commerciali bisogna finanziare?`, g.good, g.bad,
          r`Crediti $=${m(R)}\cdot1{,}22\cdot${dso}/365\approx${m(Math.round(C))}$; debiti $=${m(A)}\cdot1{,}22\cdot${dpo}/365\approx${m(Math.round(D))}$; differenza $\approx${m(Math.round(v))}$ €. I giorni non si sottraggono.`]; },
      () => { const R = 1000 * int(20, 200), dd = pick([5, 10, 15]); const day = R * 1.22 / 365; const v = day * dd;
        const g = mcK(v, [R / 365 * dd, day, R * 1.22 * dd / 100, v * 2]);
        return ["M", r`Un'impresa ha ricavi di ${t(R)} €/000 (IVA 22%). Quanta cassa libera, circa, se riduce il DSO di ${dd} giorni?`, g.good, g.bad,
          r`Un giorno di DSO vale $${m(R)}\cdot1{,}22/365\approx${m(Math.round(day))}$ €/000; per ${dd} giorni circa ${t(Math.round(v))} €/000 (AeroStrutture: 1 giorno $\approx401$ €/000).`]; },
      ["M", r`Nel calcolo del DWO dei prodotti finiti, che cosa va al denominatore?`,
        r`il costo del venduto (o di produzione), perché la giacenza è valutata a costo`, [r`i ricavi di vendita con IVA`, r`gli acquisti di materie prime`, r`il margine di contribuzione`],
        r`DWO MP: consumi di materie; DWO SEM: consumi di semilavorati; DWO PF: costo del venduto. Giacenza media $=$ (iniziale $+$ finale)/2.`],
      () => { const cons = 1000 * int(10, 80), m0 = 500 * int(4, 30), m1 = 500 * int(4, 30); const med = (m0 + m1) / 2; const dwo = med / cons * 365, rot = cons / med;
        const asR = Math.random() < 0.5;
        if (asR) { const g = mcR(rot, [med / cons, 365 / rot / 10, cons / m1, cons / m0 === rot ? rot + 1 : cons / m0]);
          return ["M", r`Consumi di materie prime ${t(cons)} €/000; magazzino MP a inizio anno ${t(m0)} e a fine anno ${t(m1)} €/000. Quanto vale la rotazione del magazzino materie prime (RMT)?`, g.good, g.bad,
            r`Magazzino medio $=${m(med)}$; $RMT=${m(cons)}/${m(med)}\approx${d2(rot)}$ volte l'anno $=365/DWO$ (DWO $\approx${Math.round(dwo)}$ giorni).`]; }
        const g = G.mc(Math.round(dwo), [Math.round(m1 / cons * 365), Math.round(med / (cons * 1.22) * 365), Math.round(cons / med), Math.round(dwo * 2)], gg);
        return ["M", r`Consumi di materie prime ${t(cons)} €/000; magazzino MP a inizio anno ${t(m0)} e a fine anno ${t(m1)} €/000. Quanto vale il DWO delle materie prime?`, g.good, g.bad,
          r`Giacenza media $=(${m(m0)}+${m(m1)})/2=${m(med)}$; $DWO=${m(med)}/${m(cons)}\cdot365\approx${Math.round(dwo)}$ giorni. Niente IVA: la giacenza è a costo.`]; },
      ["F", r`Che cosa indica una rotazione del magazzino più alta?`,
        r`che il magazzino si rinnova più volte nell'anno: meno capitale fermo`, [r`che il magazzino è più grande`, r`che l'impresa vende meno`, r`che i giorni di giacenza aumentano`],
        r`Rotazione $=365/DWO=$ consumi (o CdV) $/$ magazzino medio.`],
      () => { const a = int(40, 120), b = int(15, 60), c = int(10, 40), dso = int(40, 120), dpo = int(40, 120); const v = a + b + c + dso - dpo;
        const g = G.mc(v, [a + b + c + dso + dpo, a + b + c - dso + dpo, dso - dpo, a + b + c], gg);
        return ["M", r`DWO materie prime ${a}, semilavorati ${b}, prodotti finiti ${c}; DSO ${dso}; DPO ${dpo} giorni. Qual è la durata indicativa del ciclo del circolante da finanziare?`, g.good, g.bad,
          r`$\text{Ciclo}\approx DWO_{MP}+DWO_{SEM}+DWO_{PF}+DSO-DPO=${v}$ giorni. È solo un indicatore di durata: per sapere quanti euro finanziare si calcola voce per voce.`]; },
      ["D", r`Il ciclo del circolante di AeroStrutture è circa $84+42+23+85-91=143$ giorni. Perché la slide usa il simbolo $\approx$, pur avendo detto che "i giorni non si sottraggono"?`,
        r`perché il ciclo in giorni è solo un indicatore di durata: i vari giorni hanno basi diverse (consumi, CdV, ricavi, acquisti)`, [r`per gli arrotondamenti dei singoli DWO`, r`perché manca l'IVA nei DWO`, r`perché i giorni dell'anno sono 360`],
        r`Se la domanda è quanti euro finanziare, si calcolano in euro crediti, magazzino e debiti.`],
      () => { const CINO = 1000 * int(10, 100), CCNO = 500 * int(4, Math.floor(CINO / 1000)), R = 1000 * int(15, 200);
        const tipo = pick(["NAT", "NWCT", "inc"]);
        if (tipo === "inc") { const v = CCNO / R * 100; const g = G.mc(v, [R / CCNO, CCNO / CINO * 100, CINO / R * 100, v * 2], pc1);
          return ["M", r`Ricavi ${t(R)}, CINO ${t(CINO)}, CCNO ${t(CCNO)} (€/000). Quanto vale l'incidenza del CCNO sui ricavi?`, g.good, g.bad,
            r`$CCNO/\text{Ricavi}=${m(CCNO)}/${m(R)}\approx${p1(v)}\%$: se il rapporto resta costante, ogni 100 € di crescita dei ricavi richiede circa ${p1(v).replace("{,}", ",")} € di nuovo CCNO.`]; }
        const v = tipo === "NAT" ? R / CINO : R / CCNO; const g = mcR(v, [tipo === "NAT" ? R / CCNO : R / CINO, tipo === "NAT" ? CINO / R : CCNO / R, (R - CCNO) / CINO, v * 1.22]);
        return ["F", r`Ricavi ${t(R)}, CINO ${t(CINO)}, CCNO ${t(CCNO)} (€/000). Quanto vale ${tipo === "NAT" ? "il NAT (rotazione del CINO)" : "il NWCT (rotazione del CCNO)"}?`, g.good, g.bad,
          r`${tipo === "NAT" ? r`$NAT=\text{Ricavi}/CINO=${m(R)}/${m(CINO)}` : r`$NWCT=\text{Ricavi}/CCNO=${m(R)}/${m(CCNO)}`}\approx${d2(v)}$.`]; },
      () => { const PFN = 1000 * int(5, 80), MOL = 1000 * int(4, 40); const v = PFN / MOL;
        const g = mcR(v, [MOL / PFN, PFN / (MOL * 0.76), PFN / MOL / 2, (PFN + MOL) / MOL]);
        return ["F", r`PFN ${t(PFN)} €/000, MOL (EBITDA) ${t(MOL)} €/000. Quanto vale la durata della PFN (NFPD)?`, g.good, g.bad,
          r`$NFPD=PFN/MOL=${m(PFN)}/${m(MOL)}\approx${d2(v)}$ anni di MOL per rimborsare i debiti finanziari netti.`]; },

      /* ---------- redditività e DuPont ---------- */
      ["F", r`Come si calcola il ROE e con che cosa va confrontato?`,
        r`utile d'esercizio diviso patrimonio netto; va confrontato con il costo del capitale proprio Ke`, [r`risultato operativo diviso CINO; va confrontato con il tasso d'inflazione`, r`utile diviso ricavi; va confrontato con il ROS dei concorrenti`, r`dividendi divisi utile; va confrontato con il payout`],
        r`È il rendimento del capitale dei soci (apporti e riserve di utili). Caso guida: AeroStrutture 15,2%, SkyEng 31,7%.`],
      ["M", r`Nella scomposizione del ROE (DuPont), quali sono i quattro fattori?`,
        r`$ROS\cdot\text{Rotazione}\cdot\text{Leva}\cdot\text{Gestione extra-operativa}$, cioè $\frac{RO}{\text{Ricavi}}\cdot\frac{\text{Ricavi}}{CINO}\cdot\frac{CINO}{PN}\cdot\frac{\text{Utile}}{RO}$`, [r`$ROI\cdot ROS\cdot NAT\cdot\text{Payout}$`, r`$\frac{\text{Utile}}{\text{Ricavi}}\cdot\frac{\text{Ricavi}}{PN}\cdot\frac{PN}{CINO}\cdot\frac{RO}{\text{Utile}}$`, r`$ROS\cdot NAT\cdot\frac{PFN}{PN}\cdot(1-t)$`],
        r`I primi due fattori sono la gestione economica, il terzo quella finanziaria, il quarto quella extra-operativa e fiscale. Semplificando resta Utile/PN.`],
      ["D", r`AeroStrutture ha leva $CINO/PN=1{,}62$ e incidenza $\text{Utile}/RO=0{,}65$. Il ROE è maggiore o minore del ROI?`,
        r`maggiore, perché il prodotto $1{,}62\cdot0{,}65=1{,}05$ è maggiore di 1`, [r`maggiore, perché basta che la leva sia maggiore di 1`, r`minore, perché l'incidenza è minore di 1`, r`uguale, perché leva e incidenza si compensano sempre`],
        r`$ROE=ROI\cdot\text{leva}\cdot\text{incidenza}$: conta il prodotto, non la sola leva. SkyEng: $0{,}88\cdot0{,}75=0{,}65$, quindi ROE minore del ROI.`],
      ["M", r`Come si scompone il ROI?`,
        r`$ROI=ROS\cdot NAT$, cioè $(RO/\text{Ricavi})\cdot(\text{Ricavi}/CINO)$`, [r`$ROI=ROE\cdot\text{leva}$`, r`$ROI=ROS/NAT$`, r`$ROI=\text{Utile}/PN$`],
        r`Nessun manager muove da solo il ROI, ma ogni driver ha un responsabile (margini o capitale investito). Albero DuPont: Brown, 1915.`],
      match("M", [
        ["Azienda da margini", "poche unità vendute, ROS alto"],
        ["Azienda da volumi", "molte unità, margine basso, NAT alto"],
        ["Azienda leader", "molte unità e margine alto: ROS e NAT entrambi alti"],
      ], (d) => r`Nel piano (NAT, ROS) le curve a ROI costante sono iperboli $ROS=ROI/NAT$. Quale modello corrisponde a: ${d}?`,
        (row) => r`${row[0]}: ${row[1]}.`, false, [["Azienda in liquidazione", "-"]]),
      () => { const d = red(); const g = G.mc(d.ROI, [d.ros, d.RO / d.PN * 100, d.UN / d.CINO * 100, d.ROE], pc1);
        return ["F", r`Risultato operativo ${t(d.RO)}, ricavi ${t(d.R)}, CINO ${t(d.CINO)}, patrimonio netto ${t(d.PN)} (€/000). Quanto vale il ROI?`, g.good, g.bad,
          r`$ROI=RO/CINO=${m(d.RO)}/${m(d.CINO)}=${p1(d.ROI)}\%$, cioè $ROS\cdot NAT=${d.ros}\%\cdot${String(d.NAT).replace(".", "{,}")}$.`]; },
      () => { const d = red(); const g = G.mc(d.ROE, [d.ROI, d.UN / d.CINO * 100, d.RO / d.PN * 100, d.UN / d.R * 100], pc1);
        return ["F", r`Utile netto ${t(d.UN)}, risultato operativo ${t(d.RO)}, CINO ${t(d.CINO)}, patrimonio netto ${t(d.PN)} (€/000). Quanto vale il ROE?`, g.good, g.bad,
          r`$ROE=\text{Utile}/PN=${m(d.UN)}/${m(d.PN)}\approx${p1(d.ROE)}\%$.`]; },
      () => { const d = red(); const ask = pick(["leva", "inc"]);
        const v = ask === "leva" ? d.lev : d.inc;
        const g = mcR(v, ask === "leva" ? [d.PN / d.CINO, d.PFN / d.PN, d.CINO / d.PFN, d.inc] : [d.RO / d.UN, d.UN / d.R, d.lev, 0.76]);
        return ["M", r`Ricavi ${t(d.R)}, risultato operativo ${t(d.RO)}, utile netto ${t(d.UN)}, CINO ${t(d.CINO)}, PN ${t(d.PN)} (€/000). Nella scomposizione DuPont del ROE, quanto vale ${ask === "leva" ? "la leva finanziaria" : "il fattore della gestione extra-operativa e fiscale"}?`, g.good, g.bad,
          r`${ask === "leva" ? r`$\text{Leva}=CINO/PN=${m(d.CINO)}/${m(d.PN)}\approx${d2(v)}$` : r`$\text{Utile}/RO=${m(d.UN)}/${m(d.RO)}\approx${d2(v)}$`}. $ROE=${p1(d.ros)}\%\cdot${d2(d.NAT)}\cdot${d2(d.lev)}\cdot${d2(d.inc)}\approx${p1(d.ROE)}\%$.`]; },
      () => { const d = red(); const pr = d.lev * d.inc; const sopra = pr > 1;
        const good = sopra ? r`ROE maggiore del ROI, perché leva per incidenza $\approx${d2(pr)}$ è maggiore di 1` : r`ROE minore del ROI, perché leva per incidenza $\approx${d2(pr)}$ è minore di 1`;
        const bad = sopra ? [r`ROE minore del ROI, perché l'incidenza $${d2(d.inc)}$ è minore di 1`, r`ROE uguale al ROI, perché la leva compensa le imposte`, r`non si può dire senza il costo del capitale`] : [r`ROE maggiore del ROI, perché la leva $${d2(d.lev)}$ è maggiore di 1`, r`ROE uguale al ROI, perché la leva compensa le imposte`, r`non si può dire senza il costo del capitale`];
        if (sopra && d.lev <= 1) bad[0] = r`ROE minore del ROI, perché la leva $${d2(d.lev)}$ non supera 1`;
        return ["D", r`CINO ${t(d.CINO)}, PN ${t(d.PN)}, risultato operativo ${t(d.RO)}, utile netto ${t(d.UN)} (€/000). Il ROE è maggiore o minore del ROI?`, good, bad,
          r`$ROI=${p1(d.ROI)}\%$, $ROE=${p1(d.ROE)}\%$. $ROE=ROI\cdot(CINO/PN)\cdot(\text{Utile}/RO)=ROI\cdot${d2(d.lev)}\cdot${d2(d.inc)}$: conta il prodotto, non la sola leva.`]; },
      () => { const ros = pick([5, 8, 10, 12, 15, 20]), nat = pick([0.8, 1.2, 1.5, 2, 2.5, 3]); const v = ros * nat;
        const g = G.mc(v, [ros / nat, ros + nat, ros, ros * nat * 0.76], pc1);
        return ["F", r`Un'impresa ha ROS del ${ros}% e NAT (rotazione del CINO) pari a ${String(nat).replace(".", ",")}. Quanto vale il ROI?`, g.good, g.bad,
          r`$ROI=ROS\cdot NAT=${ros}\%\cdot${String(nat).replace(".", "{,}")}=${p1(v)}\%$.`]; },
      ["D", r`Per Franchetti S.p.A. la slide 48 usa rotazione 1,49 e leva 2,22, mentre le slide 49–50 usano un CINO di 3.218. Che cosa consigliano gli appunti all'esame?`,
        r`dichiarare quale definizione di capitale si usa: con il CINO la rotazione è 1,96 e la leva 1,69; il ROE non cambia`, [r`usare sempre il totale attivo, perché è quello della slide 48`, r`ignorare la leva e calcolare solo il ROI`, r`ricalcolare il ROE, che con il CINO cambia`],
        r`I valori della slide 48 corrispondono al totale attivo (circa 4.237), non al CINO. Con il CINO il ROI sale a circa 32% invece di 24%.`],

      /* ---------- indicatori di mercato ---------- */
      ["M", r`Che cosa indica un P/E alto?`,
        r`che gli investitori pagano molti euro per 1 € di utile: attese di crescita (oppure euforia)`, [r`che l'impresa distribuisce molti dividendi`, r`che l'impresa è molto indebitata`, r`che l'utile per azione è alto rispetto al prezzo`],
        r`$P/E=$ prezzo dell'azione $/$ utile per azione. Dipende da settore e congiuntura; controlla se l'utile usato è "normalizzato".`],
      () => { const P = pick([20, 30, 45, 60, 65.375, 80]), eps = pick([1.5, 2, 2.5, 2.94, 3, 4]), div = rd(eps * pick([0.3, 0.4, 0.45, 0.5, 0.6])); const ask = pick(["pe", "rend", "pay"]);
        const v = ask === "pe" ? P / eps : ask === "rend" ? div / P * 100 : div / eps * 100;
        const fmt = ask === "pe" ? (x) => "$" + G.n(x, 3) + "$" : pc1;
        const cands = ask === "pe" ? [eps / P * 100, P / div, P * eps / 10, P / eps * 1.5] : ask === "rend" ? [div / eps * 100, eps / P * 100, P / div, div / P * 1000] : [div / P * 100, eps / P * 100, 100 - div / eps * 100, eps / div * 10];
        const g = G.mc(v, cands, fmt);
        const q = ask === "pe" ? "il P/E" : ask === "rend" ? "il rendimento azionario (dividend yield)" : "il payout";
        return ["F", r`Prezzo dell'azione ${String(P).replace(".", ",")} €, utile per azione ${String(eps).replace(".", ",")} €, dividendo per azione ${String(div).replace(".", ",")} €. Quanto vale ${q}?`, g.good, g.bad,
          ask === "pe" ? r`$P/E=${G.n(P, 5)}/${G.n(eps, 3)}\approx${G.n(v, 3)}$.` : ask === "rend" ? r`Rendimento $=\text{dividendo}/\text{prezzo}=${G.n(div, 3)}/${G.n(P, 5)}\approx${p1(v)}\%$.` : r`Payout $=\text{dividendi}/\text{utile}=${G.n(div, 3)}/${G.n(eps, 3)}\approx${p1(v)}\%$: il resto va a riserva.`]; },
      ["M", r`Che cosa significa un payout basso?`,
        r`che gran parte dell'utile è trattenuta a riserva per crescere`, [r`che l'impresa è in perdita`, r`che il prezzo dell'azione è basso`, r`che l'impresa ha molto debito`],
        r`Franchetti: payout $305{,}2/680{,}7=45\%$, quindi il 55% va a riserva (aumenta il PN).`],

      /* ---------- rischio e costo del capitale ---------- */
      match("M", [
        ["Rischio del contesto competitivo", "sviluppo e profittabilità"],
        ["Rischio strategico", "obiettivi e competitività"],
        ["Rischio strutturale", "leva operativa, risorse, processi"],
      ], (d) => r`Il rischio operativo $\beta_u$ ha tre componenti. Quale riguarda: ${d}?`,
        (row) => r`${row[0]}: ${row[1]}. $\beta_u$ è il beta "unlevered", senza debito.`, false, [["Rischio di cambio", "-"]]),
      ["M", r`Come cambia il beta dell'equity $\beta_e$ quando aumenta il rapporto $PFN/PN$?`,
        r`aumenta: più debito significa più rischio per i soci`, [r`diminuisce, grazie allo scudo fiscale`, r`non cambia, dipende solo da $\beta_u$`, r`diventa uguale a $\beta_u$`],
        r`$\beta_e=\beta_u\cdot[1+(1-t)\cdot PFN/PN]=\beta_u+\beta_f$. La slide indica per il beta un intervallo tipico 0,2–3,5.`],
      () => { const bu = pick([0.8, 0.9, 1, 1.1, 1.2]), rr = pick([0.2, 0.4, 0.5, 0.6, 0.8, 1]); const be = bu * (1 + 0.76 * rr);
        const g = mcR(be, [bu * (1 + rr), bu * 0.76 * rr, bu + rr, bu * (1 + 0.24 * rr)]);
        return ["M", r`$\beta_u=${G.n(bu, 2)}$, aliquota fiscale 24%, $PFN/PN=${G.n(rr, 2)}$. Quanto vale il beta dell'equity $\beta_e$?`, g.good, g.bad,
          r`$\beta_f=${G.n(bu, 2)}\cdot0{,}76\cdot${G.n(rr, 2)}=${d2(bu * 0.76 * rr)}$; $\beta_e=\beta_u+\beta_f\approx${d2(be)}$.`]; },
      () => { const be = pick([0.8, 1, 1.2, 1.38, 1.47, 1.6]), rf = pick([3, 3.5, 4]), pr = pick([4, 5.5, 7]); const ke = rf + pr * be;
        const g = G.mc(ke, [rf + pr, (rf + pr) * be, pr * be, rf * be + pr], pc2);
        return ["M", r`Con il CAPM: tasso senza rischio ${String(rf).replace(".", ",")}%, premio per il rischio di mercato $R_m-R_f=${G.n(pr, 2)}\%$, $\beta_e=${G.n(be, 3)}$. Quanto vale il costo del capitale proprio Ke?`, g.good, g.bad,
          r`$K_e=R_f+(R_m-R_f)\cdot\beta_e=${G.n(rf, 2)}\%+${G.n(pr, 2)}\%\cdot${G.n(be, 3)}=${d2(ke)}\%$.`]; },
      ["M", r`Nella formula del WACC, perché il costo del debito compare come $K_d\cdot(1-t_c)$?`,
        r`per lo scudo fiscale: gli interessi riducono le imposte`, [r`perché il debito è più rischioso del capitale proprio`, r`per togliere l'IVA dagli interessi`, r`perché il debito si rimborsa a rate`],
        r`$WACC=K_e\cdot PN/CINO+K_d\cdot(1-t_c)\cdot PFN/CINO$: è il costo del capitale per l'impresa.`],
      ["D", r`Come calcola $K_d$ il corso, e come si fa spesso nella pratica?`,
        r`il corso divide gli oneri finanziari per la PFN (debito netto); nella pratica spesso per il debito finanziario lordo`, [r`entrambi dividono per il patrimonio netto`, r`il corso usa il tasso BCE, la pratica il tasso dei BTP`, r`il corso divide per il CINO, la pratica per i ricavi`],
        r`AeroStrutture: $2.000/37.000=5{,}41\%$ (corso) contro $2.000/42.000=4{,}76\%$ sul lordo. All'esame si usa la convenzione del corso.`],
      () => { const OF = 100 * int(5, 40), PFN = 1000 * int(10, 60), DL = PFN + 1000 * int(2, 10); const v = OF / PFN * 100;
        const g = G.mc(v, [OF / DL * 100, v * 0.76, PFN / OF, OF / PFN * 1.24 * 100], pc2);
        return ["F", r`Oneri finanziari ${t(OF)} €/000; debiti finanziari ${t(DL)} €/000; liquidità ${t(DL - PFN)} €/000. Quanto vale $K_d$ con la convenzione del corso?`, g.good, g.bad,
          r`$PFN=${m(DL)}-${m(DL - PFN)}=${m(PFN)}$; $K_d=\text{oneri finanziari}/PFN=${m(OF)}/${m(PFN)}\approx${d2(v)}\%$.`]; },
      () => { const PN = 1000 * int(20, 80), PFN = 1000 * int(10, 50), ke = pick([9, 10, 11, 11.58, 12]), kd = pick([4, 5, 5.41, 6]); const CINO = PN + PFN;
        const w = ke * PN / CINO + kd * 0.76 * PFN / CINO;
        const g = G.mc(w, [ke * PN / CINO + kd * PFN / CINO, (ke + kd) / 2, ke * PFN / CINO + kd * 0.76 * PN / CINO, ke * PN / CINO], pc2);
        return ["D", r`$PN=${m(PN)}$, $PFN=${m(PFN)}$ €/000; $K_e=${G.n(ke, 4)}\%$, $K_d=${G.n(kd, 3)}\%$, aliquota $t_c=24\%$. Quanto vale il WACC?`, g.good, g.bad,
          r`$CINO=${m(CINO)}$; pesi $${d2(PN / CINO)}$ e $${d2(PFN / CINO)}$; $WACC=${G.n(ke, 4)}\%\cdot${d2(PN / CINO)}+${G.n(kd, 3)}\%\cdot0{,}76\cdot${d2(PFN / CINO)}\approx${d2(w)}\%$.`]; },

      /* ---------- profitto e valore economico ---------- */
      ["M", r`In che cosa il profitto economico (EP) differisce dall'utile contabile?`,
        r`toglie anche la remunerazione chiesta dai soci (costo del capitale proprio), oltre al costo del debito`, [r`non considera le imposte`, r`include gli ammortamenti come ricavo`, r`è calcolato solo sui flussi di cassa`],
        r`$EP=RON-WACC\cdot CINO=(ROI_{netto}-WACC)\cdot CINO$. Un'impresa può avere utile positivo ed EP negativo: in quel caso distrugge valore.`],
      () => { const CINO = 1000 * int(20, 120), roi = pick([8, 10, 12, 14, 15, 18]), w = pick([6, 7, 8, 8.73, 9, 10]); const EBIT = CINO * roi / 100; const RON = EBIT * 0.76; const EP = RON - w / 100 * CINO;
        const g = mcK(EP, [EBIT - w / 100 * CINO, RON, (roi - w) / 100 * CINO * 1.24, RON - 0.24 * CINO * w / 100]);
        return ["D", r`EBIT ${t(EBIT)} €/000, aliquota sulle imposte operative 24%, CINO ${t(CINO)} €/000, WACC ${String(w).replace(".", ",")}%. Quanto vale il profitto economico?`, g.good, g.bad,
          r`$RON=${m(EBIT)}\cdot0{,}76=${m(rd(RON))}$; costo del capitale $=${G.n(w, 3)}\%\cdot${m(CINO)}=${m(rd(w / 100 * CINO))}$; $EP\approx${m(Math.round(EP))}$ €/000 (${EP >= 0 ? "crea" : "distrugge"} valore). Si usa il RON, non l'EBIT.`]; },
      ["D", r`La slide 71 scrive "spread = ROI − WACC". Che cosa precisano gli appunti?`.replace("−", "meno"),
        r`va usato il ROI netto (dopo le imposte): con il ROI lordo l'EP di AeroStrutture verrebbe circa 5.500 invece di 2.173`, [r`va usato il ROE al posto del ROI`, r`va usato il WACC al lordo dello scudo fiscale`, r`lo spread si calcola in euro, non in percentuale`],
        r`AeroStrutture: ROI netto 10,97%, WACC 8,73%, spread 2,24%, $EP\approx2.173$ €/000.`],
      ["M", r`Da che cosa dipende il valore economico (VE) dell'impresa, oltre al profitto economico dell'anno?`,
        r`dal tasso di sviluppo g e dalla durata del vantaggio competitivo CAP (anni di rendimento superiore al costo del capitale)`, [r`solo dal fatturato dell'anno`, r`dal payout e dal P/E`, r`dall'aliquota IVA`],
        r`$VE=EP\cdot(1+g)\cdot\{1-[(1+g)/(1+WACC)]^{CAP}\}/(WACC-g)$: è una serie geometrica di EP crescenti attualizzati al WACC.`],
      () => { const EP = 100 * int(10, 50), g_ = pick([0, 0.02, 0.03]), W = pick([0.08, 0.09, 0.1]), CAP = pick([3, 4, 5]); const q = (1 + g_) / (1 + W);
        const VE = EP * (1 + g_) * (1 - Math.pow(q, CAP)) / (W - g_);
        const g = mcK(VE, [EP * CAP, EP * (1 + g_) / (W - g_), EP * Math.pow(1 + g_, CAP) * CAP, EP * (1 - Math.pow(q, CAP)) / (W - g_)]);
        return ["D", r`Profitto economico ${t(EP)} €/000, che cresce al tasso $g=${p1(g_ * 100)}\%$ per $CAP=${CAP}$ anni; WACC $${p1(W * 100)}\%$. Quanto vale il valore economico VE?`, g.good, g.bad,
          r`$q=(1+g)/(1+WACC)=${G.n(q, 4)}$; $VE=EP\cdot(1+g)\cdot(1-q^{${CAP}})/(WACC-g)\approx${m(Math.round(VE))}$ €/000. Non è $EP\cdot CAP$: ogni anno va attualizzato.`]; },
      ["M", r`Che cosa rappresenta il valore economico VE nella slide 67, e come si ottiene il valore del PN?`,
        r`VE è l'avviamento, il valore creato; valore del PN $=PN$ contabile $+VE$`, [r`VE è il PN contabile; il valore del PN è VE meno i debiti`, r`VE è il fatturato atteso; il valore del PN è VE per il P/E`, r`VE è il CINO; il valore del PN è CINO meno PFN`],
        r`AeroStrutture: $VE\approx15.554$, valore del PN $\approx60.000+15.554=75.554$ €/000.`],
      () => { const PN = 1000 * int(20, 100), VE = 500 * int(-10, 60), EP = 100 * int(5, 60), Cm = 1000 * int(30, 150); const ask = pick(["ivpn", "poi"]);
        if (ask === "ivpn") { const v = (PN + VE) / PN; const g = mcR(v, [VE / PN, PN / (PN + VE), (PN + VE) / Cm, v + 1]);
          return ["M", r`Patrimonio netto contabile ${t(PN)} €/000, valore economico (VE) ${t(VE)} €/000. Quanto vale l'IVPN (valorizzazione del PN)?`, g.good, g.bad,
            r`Valore del PN $=${m(PN)}+${m(VE)}=${m(PN + VE)}$; $IVPN=${m(PN + VE)}/${m(PN)}\approx${d2(v)}$ (${v > 1 ? "maggiore di 1: si crea valore" : "minore di 1: si distrugge valore"}).`]; }
        const v = EP / Cm * 100; const g = G.mc(v, [EP / PN * 100, Cm / EP, v * 0.76, v * 2], pc2);
        return ["M", r`Profitto economico ${t(EP)} €/000, CINO medio ${t(Cm)} €/000. Quanto vale il POI (Profit on Investment)?`, g.good, g.bad,
          r`$POI=EP/CINO_{medio}=${m(EP)}/${m(Cm)}\approx${d2(v)}\%$ (AeroStrutture: $2.173/95.000=2{,}29\%$).`]; },
      () => { const n = 1000 * int(1, 20), P = pick([5, 8, 10, 12.5, 20]), PN = 1000 * int(5, 100); const cap = n * P; const v = cap - PN;
        const g = mcK(v, [cap, PN - cap, cap + PN, cap / PN * 1000]);
        return ["F", r`Una società quotata ha ${t(n)} migliaia di azioni a ${String(P).replace(".", ",")} € l'una e un patrimonio netto contabile di ${t(PN)} €/000. Quanto vale l'Economic Value (MVA) della slide 69?`, g.good, g.bad,
          r`Capitalizzazione $=${m(n)}\cdot${G.n(P, 3)}=${m(cap)}$ €/000; $MVA=${m(cap)}-${m(PN)}=${m(v)}$ €/000.`]; },
      ["M", r`Quando, secondo la slide 69, la crescita crea valore?`,
        r`quando il ROI supera il WACC; se il ROI è minore del WACC, crescere distrugge valore`, [r`sempre, perché aumenta il fatturato`, r`quando il ROE supera il ROI`, r`quando il payout è maggiore del 50%`],
        r`Si crea valore solo se il ROI netto supera il WACC (spread positivo).`],
      ["M", r`Che sequenza di sviluppo genera la strategia secondo la slide 70?`,
        r`g CINO, poi g VP, g ROL, g RON, g PE, g VE`, [r`g VE, poi g PE, g RON, g ROL, g VP, g CINO`, r`g utile, poi g dividendi, g prezzo`, r`g ricavi, poi g costi, g IVA`],
        r`Gli investimenti (CINO) generano produzione, risultati operativi, profitto economico e valore. $g=$ valore anno $n/$ valore anno $n-1$ $-1$.`],
      () => { const a = 100 * int(50, 200), gr = pick([-10, -5, 2, 4, 5, 8, 10, 12, 15, 20]); const b = Math.round(a * (1 + gr / 100)); const v = (b / a - 1) * 100;
        const g = G.mc(v, [(a / b - 1) * 100, b / a * 100, (b - a) / b * 100, v * 2], pc1);
        return ["F", r`Il CINO passa da ${t(a)} €/000 a ${t(b)} €/000 in un anno. Qual è il tasso di sviluppo g del CINO?`, g.good, g.bad,
          r`$g=\text{valore}_n/\text{valore}_{n-1}-1=${m(b)}/${m(a)}-1\approx${p1(v)}\%$.`]; },
      () => { const RON = 100 * int(20, 120), dC = 100 * int(-20, 150); const v = RON - dC;
        const g = mcK(v, [RON + dC, dC - RON, RON, -dC]);
        return ["M", r`Risultato operativo netto (RON) ${t(RON)} €/000; il CINO aumenta di ${t(dC)} €/000 nell'anno. Quanto vale il flusso operativo netto FCON?`, g.good, g.bad,
          r`$FCON=RON-\Delta CINO=${m(RON)}-(${m(dC)})=${m(v)}$ €/000: ${v >= 0 ? "si genera cassa, che può ridurre la PFN o essere distribuita" : "c'è un fabbisogno, da coprire con nuovo debito o capitale"}.`]; },
      ["D", r`La slide 72 definisce ROS $=RON/VP$ e NAT $=VP/CINO$. Quali definizioni usare negli esercizi, secondo gli appunti?`,
        r`quelle delle slide 44 e 51: ROS $=$ risultato operativo / ricavi, NAT $=$ ricavi / CINO`, [r`quelle della slide 72, perché sono più recenti`, r`indifferentemente, perché danno lo stesso valore`, r`nessuna: negli esercizi si usa solo il ROE`],
        r`Nella slide 72 le grandezze sono dopo le imposte e sul valore della produzione: è un'incoerenza segnalata.`],

      /* ---------- limiti e confronti ---------- */
      match("M", [
        ["solo effetti monetari", "motivazione, mercato, concorrenza"],
        ["solo dati consuntivi", "il futuro"],
        ["valori contabili", "i valori di mercato delle attività"],
        ["molte stime", "valori certi di rimanenze, ammortamenti e fondi"],
      ], (d) => r`Limiti dell'analisi: il bilancio riporta «${d}». Che cosa, di conseguenza, non dice?`,
        (row) => r`Il bilancio riporta ${row[0]}, quindi non dice ${row[1]}. Non riporta nemmeno il valore di mercato dell'azienda.`, true),
      match("M", [
        ["Budget", "dipende da cura e validità delle ipotesi"],
        ["Storico", "le condizioni sono cambiate?"],
        ["Concorrenti", "confronto a parità di condizioni (ceteris paribus)"],
      ], (d) => r`Quale base di confronto degli indici richiede questa attenzione: «${d}»?`,
        (row) => r`${row[0]}: ${row[1]}.`, false, [["Media nazionale", "-"]]),
      ["M", r`Il cruscotto finale confronta AeroStrutture e SkyEng. Che cosa mostra il confronto?`,
        r`due modelli di business diversi, non quale impresa sia "migliore": le due imprese non sono concorrenti`, [r`che SkyEng è migliore in tutto`, r`che AeroStrutture è in crisi di liquidità`, r`che le due imprese hanno lo stesso ROI`],
        r`Esempio: Aero usa il debito (PFN/PN 0,62) e ha gli acconti (CCNO/ricavi 19%); Sky è molto liquida e "leggera" (NAT 2,9).`],
    ];
  })()
});
