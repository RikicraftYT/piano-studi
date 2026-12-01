registerTopic("riclassificazione", {
  name: "Riclassificare il Conto Economico",
  blurb: "L4 · Perché riclassificare, CE a costo del venduto, CE a margine di contribuzione, punto di pareggio e leva operativa, CE a valore aggiunto e sua distribuzione, CE a MOL (EBITDA) e multipli, confronto tra gli schemi",
  questions: (() => {
    const pick = G.pick, int = G.int, rnd = G.rnd;
    const t = EURO.t, m = EURO.m;
    const rd = (x) => Math.round(x * 100) / 100;
    const k = (x) => EURO.t(Math.round(x)) + " €/000";                 // importi in migliaia di euro
    const mcK = (c, cands) => G.mc(Math.round(c), cands.map(Math.round), k);
    const mcE = (c, cands) => G.mc(rd(c), cands.map(rd), (x) => EURO.opt(x));
    const pc1 = (x) => "$" + x.toFixed(1).replace(".", "{,}") + "\\%$";
    const p1 = (x) => x.toFixed(1).replace(".", "{,}");                 // percentuale dentro $...$ (senza \%)
    const R2 = (x) => "$" + x.toFixed(2).replace(".", "{,}") + "$";
    const d2 = (x) => x.toFixed(2).replace(".", "{,}");
    const match = (level, table, ask, explain, reverse, extra = []) => () => {
      const i = Math.floor(Math.random() * table.length), row = table[i];
      const col = reverse ? 1 : 0, key = reverse ? 0 : 1;
      const others = G.shuffle(table.filter((_, j) => j !== i).concat(extra).map((x) => x[col]).filter((s, j, a) => s !== row[col] && a.indexOf(s) === j)).slice(0, 3);
      return [level, ask(row[key], row), row[col], others, explain ? explain(row) : row[0] + ": " + row[1] + "."];
    };
    // dati coerenti per un CE a margine di contribuzione / MOL (€/000), stile AeroComp
    const aero = () => {
      const R = 1000 * int(15, 30);
      const mat = 100 * Math.round(R * pick([0.3, 0.32, 0.35]) / 100), en = 100 * int(4, 9), prov = 100 * int(3, 6);
      const CV = mat + en + prov;
      const pp = 100 * Math.round(R * 0.2 / 100), pc = 100 * int(10, 18), alt = 100 * int(8, 14);
      const CFm = pp + pc + alt, amm = 100 * int(10, 20), int_ = 100 * int(2, 5), tx = pick([24, 28]);
      const MdC = R - CV, EBITDA = MdC - CFm, EBIT = EBITDA - amm, EBT = EBIT - int_, UN = EBT * (1 - tx / 100);
      return { R, mat, en, prov, CV, pp, pc, alt, CFm, amm, int_, tx, MdC, EBITDA, EBIT, EBT, UN };
    };
    const testoAero = (a) => r`Dati (€/000): ricavi ${t(a.R)}; materie prime ${t(a.mat)}, energia per autoclavi ${t(a.en)}, provvigioni agli agenti ${t(a.prov)} (variabili); personale di produzione ${t(a.pp)}, personale commerciale e amministrativo ${t(a.pc)}, certificazioni, manutenzioni e affitti ${t(a.alt)} (fissi monetari); ammortamenti ${t(a.amm)}; interessi passivi ${t(a.int_)}; imposte ${a.tx}% sul risultato ante imposte.`;
    // dati per pareggio e leva (€/000)
    const cvp = () => {
      const mp = pick([30, 35, 40, 45, 50, 55, 60]), R = 1000 * int(10, 40), MdC = R * mp / 100;
      const CF = 100 * Math.round(MdC * pick([0.6, 0.65, 0.7, 0.75, 0.8, 0.85]) / 100);
      return { mp, R, CV: R - MdC, MdC, CF, RO: MdC - CF };
    };

    return [
      /* ---------- perché riclassificare ---------- */
      ["F", r`La riclassificazione del Conto Economico cambia l'utile dell'esercizio?`,
        r`no: riorganizza le stesse voci, cambiano solo i risultati intermedi e la loro lettura`, [r`sì: lo aumenta perché esclude gli ammortamenti`, r`sì: lo riduce perché aggiunge il costo del capitale proprio`, r`dipende dallo schema scelto`],
        r`Tutti gli schemi (costo del venduto, margine di contribuzione, valore aggiunto, MOL) arrivano allo stesso RO caratteristico e allo stesso utile netto.`],
      ["F", r`Secondo quale criterio sono classificati i costi nel CE civilistico (art. 2425 c.c.)?`,
        r`per natura (materie, servizi, personale, ammortamenti...)`, [r`per funzione (produzione, R&S, vendite)`, r`per variabilità (fissi e variabili)`, r`per monetarietà (monetari e non monetari)`],
        r`Il CE civilistico è uno schema a scalare con i costi per natura: serve soprattutto all'informativa verso terzi.`],
      ["M", r`Qual è il limite gestionale del CE civilistico che giustifica le riclassificazioni?`,
        r`i costi per natura non dicono in quale funzione nascono, né se sono fissi o variabili`, [r`non riporta l'utile dell'esercizio`, r`non comprende le imposte`, r`riporta i flussi di cassa e non i costi`],
        r`Il CE civilistico serve ai terzi; il management ha bisogno di schemi per decidere.`],
      ["M", r`I dividendi distribuiti ai soci compaiono nel Conto Economico?`,
        r`no: riducono le riserve di utili nello SP senza passare dal CE`, [r`sì, tra gli oneri finanziari`, r`sì, tra i costi per servizi`, r`sì, come rettifica di valore`],
        r`Il CE spiega una variazione dello SP, quella delle riserve di utili: utile d'esercizio (CE) verso riserve (SP); i dividendi le riducono direttamente.`],
      match("M", [
        ["CE a costo del venduto", "Quanto rende la produzione? Quanto costano le funzioni (R&S, vendite, amministrazione)?"],
        ["CE a margine di contribuzione", "Come cambia il reddito al variare dei volumi? Dov'è il punto di pareggio?"],
        ["CE a valore aggiunto", "Quanta ricchezza crea l'impresa trasformando i fattori acquistati all'esterno, e a chi va?"],
        ["CE a Margine Operativo Lordo", "Quanta cassa potenziale genera la gestione operativa, prima di ammortamenti e finanza?"],
      ], (d) => r`Quale schema di riclassificazione del CE risponde a questa domanda? «${d}»`,
        (row) => r`${row[0]}: ${row[1]}`, false, [["CE civilistico (art. 2425)", "-"]]),
      () => { const S = ["Civilistico (art. 2425)", "Costo del venduto", "Margine di contribuzione", "Valore aggiunto", "MOL"];
        const A = pick([
          ["con quale criterio sono classificati i costi", ["natura", "funzione", "variabilità", "provenienza", "monetarietà"]],
          ["qual è il margine chiave", ["A − B", "margine lordo", "margine di contribuzione", "valore aggiunto", "EBITDA"]],
          ["quali dati servono", ["contabilità generale", "contabilità analitica (centri di costo)", "separazione tra costi fissi e variabili", "bilancio civilistico (classificazione per natura)", "fissi e variabili, più monetari e non monetari"]],
        ]);
        const i = int(0, 4); const fmt = (s) => s.replace("A − B", "A meno B");
        const bad = G.shuffle(A[1].filter((_, j) => j !== i)).slice(0, 3).map(fmt);
        return ["M", r`Nel quadro di sintesi delle riclassificazioni, per lo schema «${S[i]}» ${A[0]}?`, fmt(A[1][i]), bad,
          r`${S.map((s, j) => s + ": " + fmt(A[1][j])).join("; ")}.`]; },
      ["M", r`Secondo quali criteri si possono classificare i costi nelle diverse riclassificazioni del CE?`,
        r`natura, funzione, variabilità, provenienza (e monetarietà per il MOL)`, [r`solo natura e funzione`, r`competenza e cassa`, r`ordinari e straordinari`],
        r`Ogni criterio illumina alcuni aspetti e ne tralascia altri.`],
      ["M", r`Nel caso Gardsen compare una riga "proventi e oneri straordinari". Esiste ancora nello schema di legge?`,
        r`no: la sezione E è stata eliminata dal D.Lgs. 139/2015 (bilanci dal 2016); nelle slide è una "voce didattica"`, [r`sì, è la sezione E obbligatoria del CE`, r`sì, ma solo per le S.p.A. quotate`, r`no, è stata spostata nella sezione D`],
        r`Serve solo per esercitarsi sui risultati intermedi.`],

      /* ---------- costo del venduto ---------- */
      ["F", r`Il CE a costo del venduto classifica i costi secondo quale criterio?`,
        r`per funzione (destinazione): produzione, R&S, commerciale, amministrazione`, [r`per natura`, r`per variabilità`, r`per provenienza`],
        r`È lo schema "by function", ammesso dagli IAS/IFRS (IAS 1) e diffuso nei grandi gruppi.`],
      ["M", r`Perché il CE a costo del venduto non si ricava dal bilancio civilistico?`,
        r`perché serve sapere in quale funzione nasce ogni costo: richiede la contabilità analitica (centri di costo)`, [r`perché il civilistico non riporta i ricavi`, r`perché serve conoscere i flussi di cassa`, r`perché richiede la separazione tra costi monetari e non monetari`],
        r`Nel civilistico i costi sono per natura; in Italia lo schema per funzione è usato soprattutto internamente.`],
      ["M", r`Un fornitore di aerostrutture ha 10 M€ di costo del personale: 6,5 in produzione, 2 in progettazione, 1,5 in vendite e amministrazione. Nel CE a costo del venduto, dove vanno i 6,5 M€?`,
        r`nel costo del venduto`, [r`nei costi di R&S`, r`nei costi generali e amministrativi`, r`in un'unica voce "Personale"`],
        r`Per natura ci sarebbe una sola voce "Personale" di 10; per funzione 6,5 vanno nel costo del venduto, 2 in R&S, 1,5 in vendite e amministrazione. Solo così si vede se il margine lordo copre la R&S dei nuovi programmi.`],
      ["F", r`Come si calcola il margine lordo industriale?`,
        r`ricavi netti meno costo del venduto`, [r`ricavi meno costi variabili`, r`valore della produzione meno acquisti esterni`, r`ricavi meno costi operativi di R&S, vendite e amministrazione`],
        r`Poi togliendo i costi operativi (R&S, commerciali, generali e amministrativi) si arriva al risultato operativo caratteristico.`],
      ["M", r`Quali rimanenze entrano nel calcolo del costo del venduto?`,
        r`materie prime, semilavorati e prodotti finiti`, [r`solo le materie prime`, r`solo i prodotti finiti`, r`solo le rimanenze di merci acquistate`],
        r`$CdV=$ rim. iniziali $+$ acquisti $+$ costi di trasformazione $-$ rim. finali. Il magazzino è un "serbatoio": quello che non resta come rimanenza esce come costo dei beni venduti.`],
      ["M", r`Che cosa misurano, nel CE a costo del venduto di Gardsen, il margine lordo (30,8% dei ricavi) e i costi operativi (14,4%)?`,
        r`il margine lordo l'efficienza della produzione; i costi operativi il peso delle funzioni`, [r`il margine lordo la cassa generata; i costi operativi gli investimenti`, r`il margine lordo il peso delle funzioni; i costi operativi l'efficienza produttiva`, r`entrambi la redditività del capitale investito`],
        r`Le percentuali sui ricavi (analisi verticale) permettono confronti nel tempo e con i concorrenti.`],
      ["M", r`Che cos'è l'analisi verticale del Conto Economico?`,
        r`l'espressione di ogni voce in percentuale dei ricavi, per confronti nel tempo e con i concorrenti`, [r`il confronto dei bilanci di due anni consecutivi in euro`, r`la scomposizione del ROE in fattori`, r`il calcolo dei flussi di cassa per area`],
        r`Esempio: Gardsen ha margine lordo 30,8%, costi operativi 14,4%, RO caratteristico 16,4% dei ricavi.`],
      ["M", r`Quale di queste è un esempio di gestione accessoria nel CE riclassificato?`,
        r`affitti attivi o proventi da partecipazioni`, [r`vendita dei prodotti tipici`, r`stipendi del reparto produzione`, r`consumi di materie prime`],
        r`Risultato operativo caratteristico $\pm$ gestione accessoria $=$ risultato operativo complessivo, circa l'EBIT gestionale.`],
      ["D", r`Gardsen: RO caratteristico 12.365, gestione accessoria $+1.051$, oneri della gestione finanziaria 670, straordinari $-280$, imposte 4.986 (€/000). Quanto vale il risultato ordinario di competenza?`,
        r`12.746 €/000`, [r`13.416 €/000`, r`12.466 €/000`, r`11.695 €/000`],
        r`RO complessivo $=12.365+1.051=13.416$; risultato ordinario $=13.416-670=12.746$; poi straordinari ($12.466$ ante imposte) e imposte (utile 7.480).`],
      () => { const RI = 10 * int(8, 20), A = 50 * int(8, 18), T = 50 * int(4, 10), RF = 10 * int(10, 25); const C = RI + A + T - RF;
        const g = mcK(C, [A + T, RI + A + T + RF, A + T + RF - RI, RI + A - RF, RI + A + T, A + T - RF]);
        return ["F", r`Rimanenze iniziali ${t(RI)}, acquisti ${t(A)}, costi di trasformazione ${t(T)}, rimanenze finali ${t(RF)} (€/000). Quanto vale il costo del venduto?`, g.good, g.bad,
          r`$CdV=RI+\text{acquisti}+\text{trasformazione}-RF=${m(RI)}+${m(A)}+${m(T)}-${m(RF)}=${m(C)}$ €/000.`]; },
      () => { const R = 1000 * int(20, 60), cdv = 100 * Math.round(R * pick([0.6, 0.65, 0.7]) / 100), rs = 100 * int(5, 15), co = 100 * int(8, 20), ga = 100 * int(10, 25); const ML = R - cdv, RO = ML - rs - co - ga;
        const g = mcK(RO, [ML, ML - rs, R - rs - co - ga, RO + ga]);
        return ["M", r`CE a costo del venduto (€/000): ricavi netti ${t(R)}, costo del venduto ${t(cdv)}, costi di R&S ${t(rs)}, commerciali ${t(co)}, generali e amministrativi ${t(ga)}. Quanto vale il risultato operativo caratteristico?`, g.good, g.bad,
          r`Margine lordo $=${m(R)}-${m(cdv)}=${m(ML)}$; costi operativi $=${m(rs + co + ga)}$; RO caratteristico $=${m(RO)}$ €/000.`]; },
      () => { const R = 1000 * int(20, 60), cdv = 100 * Math.round(R * pick([0.55, 0.6, 0.65, 0.7, 0.72]) / 100); const ml = (R - cdv) / R * 100;
        const g = G.mc(ml, [cdv / R * 100, (R - cdv) / cdv * 100, 100 - ml / 2, ml + 10], pc1);
        return ["F", r`Ricavi netti ${t(R)} €/000, costo del venduto ${t(cdv)} €/000. Qual è il margine lordo industriale in percentuale dei ricavi?`, g.good, g.bad,
          r`$(${m(R)}-${m(cdv)})/${m(R)}=${p1(ml)}\%$: misura l'efficienza della produzione.`]; },

      /* ---------- margine di contribuzione ---------- */
      ["F", r`Come si definisce il margine di contribuzione?`,
        r`ricavi meno costi variabili`, [r`ricavi meno costi fissi`, r`ricavi meno costo del venduto`, r`valore della produzione meno acquisti esterni`],
        r`$MdC=$ Ricavi $-$ Costi variabili; $MdC\%=MdC/\text{Ricavi}$.`],
      () => { const V = ["materie prime", "energia", "provvigioni", "trasporti"], F = ["stipendi di struttura", "affitti", "ammortamenti", "costi di R&S"];
        const inv = Math.random() < 0.5;
        if (!inv) { const v = pick(V); return ["F", r`Quale di questi costi è variabile, secondo la classificazione del CE a margine di contribuzione?`, v, G.shuffle(F).slice(0, 3),
          r`Variabili: seguono i volumi (materie, energia, provvigioni, trasporti). Fissi: costanti nel breve periodo (stipendi di struttura, affitti, ammortamenti, R&S).`]; }
        const f = pick(F); return ["F", r`Quale di questi costi è fisso nel breve periodo, secondo la classificazione del CE a margine di contribuzione?`, f, G.shuffle(V).slice(0, 3),
          r`Fissi: stipendi di struttura, affitti, ammortamenti, R&S. Variabili: materie, energia, provvigioni, trasporti.`]; },
      () => { const T = [["materie prime (resine, fibra di carbonio)", "costo variabile"], ["energia per autoclavi", "costo variabile"], ["provvigioni agli agenti", "costo variabile"],
          ["personale di produzione", "costo fisso monetario"], ["personale commerciale e amministrativo", "costo fisso monetario"], ["certificazioni, manutenzioni, affitti", "costo fisso monetario"],
          ["ammortamenti", "costo fisso non monetario"], ["interessi passivi", "onere finanziario (non operativo)"]];
        const [v, c] = pick(T); const all = ["costo variabile", "costo fisso monetario", "costo fisso non monetario", "onere finanziario (non operativo)"];
        return ["M", r`Nell'esercizio AeroComp (CE a margine di contribuzione e a MOL), come si classifica la voce «${v}»?`, c, all.filter((x) => x !== c),
          r`Per ogni voce ci si chiede: variabile o fissa? Monetaria o no? Operativa o finanziaria? Variabili: materie, energia, provvigioni. Fissi monetari: personale, certificazioni, manutenzioni, affitti. Fisso non monetario: ammortamenti. Finanziaria: interessi.`]; },
      ["M", r`Che cosa significa che il margine di contribuzione percentuale è, per esempio, il 60%?`,
        r`che ogni euro di ricavo in più lascia 0,60 € per coprire prima i costi fissi e poi formare utile`, [r`che l'utile è il 60% dei ricavi`, r`che i costi fissi sono il 60% dei ricavi`, r`che il 60% dei costi è variabile`],
        r`È l'intuizione del MdC: oltre il punto di pareggio, il MdC% di ogni euro in più diventa utile.`],
      ["M", r`Perché il CE a margine di contribuzione non si ricava dal bilancio civilistico?`,
        r`perché il civilistico non distingue i costi fissi da quelli variabili`, [r`perché il civilistico non riporta i costi del personale`, r`perché richiede di conoscere il costo del capitale proprio`, r`perché il civilistico non riporta le rimanenze`],
        r`È uno schema a uso interno: mostra come una variazione dei ricavi si riflette sul reddito.`],
      () => { const a = cvp(); const g = G.mc(a.mp, [100 - a.mp, a.RO / a.R * 100, a.CF / a.R * 100, a.mp + 10], pc1);
        return ["F", r`Ricavi ${t(a.R)} €/000, costi variabili ${t(a.CV)} €/000, costi fissi ${t(a.CF)} €/000. Qual è il margine di contribuzione percentuale?`, g.good, g.bad,
          r`$MdC=${m(a.R)}-${m(a.CV)}=${m(a.MdC)}$; $MdC\%=${m(a.MdC)}/${m(a.R)}=${a.mp}\%$. I costi fissi non entrano nel MdC.`]; },

      /* ---------- punto di pareggio e leva ---------- */
      ["F", r`Come si calcolano i ricavi di pareggio (BEP) con lo schema a margine di contribuzione?`,
        r`$BEP=\text{Costi fissi}/MdC\%$`, [r`$BEP=\text{Costi variabili}/MdC\%$`, r`$BEP=\text{Costi fissi}\cdot MdC\%$`, r`$BEP=MdC/\text{Risultato operativo}$`],
        r`Gardsen: $32.471/59{,}4\%\approx54.660$ €/000 di ricavi servono per coprire i costi fissi.`],
      ["M", r`Come si definisce il grado di leva operativa?`,
        r`margine di contribuzione diviso risultato operativo caratteristico`, [r`ricavi divisi costi fissi`, r`risultato operativo diviso ricavi`, r`costi fissi divisi costi variabili`],
        r`Gardsen: $44.836/12.365\approx3{,}6$, quindi ricavi $+10\%$ portano il RO a circa $+36\%$.`],
      ["M", r`La leva operativa di Gardsen è circa 3,6. Che cosa succede al RO caratteristico se i ricavi calano del 10%, a parità di struttura dei costi?`,
        r`cala di circa il 36%`, [r`cala del 10%`, r`cala di circa il 3,6%`, r`resta invariato, perché i costi fissi non cambiano`],
        r`La leva è un amplificatore in entrambi i versi: $\Delta RO\%\approx\text{leva}\cdot\Delta\text{ricavi}\%$.`],
      ["M", r`Che relazione c'è tra peso dei costi fissi e leva operativa?`,
        r`più pesano i costi fissi, più la leva operativa è alta`, [r`più pesano i costi fissi, più la leva è bassa`, r`la leva dipende solo dai costi variabili`, r`non c'è relazione`],
        r`Con costi fissi alti il RO è piccolo rispetto al MdC, quindi il rapporto $MdC/RO$ è grande: il risultato oscilla molto con i volumi.`],
      ["M", r`Nel diagramma di redditività, come sono disegnate le rette di ricavi e costi totali?`,
        r`i ricavi partono da zero; i costi totali partono dai costi fissi e salgono meno ripidi; l'incrocio è il pareggio`, [r`entrambe partono da zero e non si incrociano mai`, r`i costi totali partono da zero e salgono più ripidi dei ricavi`, r`i ricavi partono dai costi fissi e i costi da zero`],
        r`A sinistra del punto di pareggio c'è perdita, a destra utile. Per Gardsen l'incrocio è a circa 55 M€.`],
      ["D", r`Nel calcolo del fatturato di pareggio operativo (AeroComp), quali costi fissi si usano e che cosa si esclude?`,
        r`tutti i costi fissi, ammortamenti compresi; si escludono gli interessi, perché il pareggio è sul risultato operativo`, [r`solo i costi fissi monetari; ammortamenti e interessi si escludono`, r`costi fissi più interessi passivi`, r`solo gli ammortamenti`],
        r`AeroComp: costi fissi $6.700+1.800=8.500$; $BEP=8.500/60\%\approx14.167$ €/000.`],
      ["M", r`Che cos'è il margine di sicurezza (definizione degli appunti)?`,
        r`la quota di cui i ricavi possono calare prima di andare in perdita: (ricavi meno ricavi di pareggio) diviso ricavi`, [r`la differenza tra margine di contribuzione e costi fissi`, r`il rapporto tra costi fissi e ricavi`, r`la riserva legale accantonata`],
        r`Gardsen: $(75.478-54.660)/75.478\approx28\%$.`],
      ["M", r`AeroComp: ricavi 20.000, MdC 12.000, costi fissi totali 8.500, RO 3.500 (€/000). Se i ricavi crescono del 10% a parità di struttura dei costi, quanto diventa il RO?`,
        r`4.700 €/000 (+34,3%)`, [r`3.850 €/000 (+10%)`, r`5.500 €/000 (+57%)`, r`4.350 €/000 (+24,3%)`],
        r`Ricavi 22.000, MdC 13.200, RO $=13.200-8.500=4.700$: $+34{,}3\%$, cioè $10\%\cdot3{,}43$ (leva).`],
      () => { const a = cvp(); const B = a.CF / (a.mp / 100);
        const g = mcK(B, [a.CF / (1 - a.mp / 100), a.R - a.RO, a.CF + a.MdC, a.CF + a.CV, B * a.mp / 100 + a.CF]);
        return ["M", r`Ricavi ${t(a.R)} €/000, costi variabili ${t(a.CV)} €/000, costi fissi totali ${t(a.CF)} €/000. Quali sono i ricavi di pareggio (BEP)?`, g.good, g.bad,
          r`$MdC\%=${m(a.MdC)}/${m(a.R)}=${a.mp}\%$; $BEP=${m(a.CF)}/${a.mp}\%\approx${m(Math.round(B))}$ €/000.`]; },
      () => { const mp = pick([40, 50, 60]), CFm = 100 * int(40, 70), amm = 100 * int(10, 25), it = 100 * int(2, 6); const B = (CFm + amm) / (mp / 100);
        const g = mcK(B, [CFm / (mp / 100), (CFm + amm + it) / (mp / 100), (CFm + it) / (mp / 100), (CFm + amm) / (1 - mp / 100)]);
        return ["D", r`Un'impresa ha MdC% pari al ${mp}%, costi fissi monetari ${t(CFm)} €/000, ammortamenti ${t(amm)} €/000 e interessi passivi ${t(it)} €/000. Quali sono i ricavi di pareggio operativo?`, g.good, g.bad,
          r`Si usano tutti i costi fissi, ammortamenti compresi, senza interessi: $(${m(CFm)}+${m(amm)})/${mp}\%\approx${m(Math.round(B))}$ €/000.`]; },
      () => { const u = pick([50, 100, 150, 200, 250]), Q = 100 * int(5, 40), cv = pick([100, 150, 200, 300, 400]); const p = cv + u, CF = Q * u;
        const g = G.mc(Q, [Math.round(CF / p),Math.round(CF / cv), Math.round(CF / (p + cv)), Q * 2], (x) => "$" + EURO.m(x) + "$ pezzi");
        return ["M", r`Costi fissi ${t(CF)} €, prezzo unitario ${t(p)} €, costo variabile unitario ${t(cv)} €. Qual è la quantità di pareggio?`, g.good, g.bad,
          r`$Q^*=CF/(p-c_v)=${m(CF)}/${u}=${m(Q)}$ pezzi (formula in quantità degli appunti).`]; },
      () => { const u = pick([50, 100, 200, 250]), Q = 100 * int(5, 30), cv = pick([150, 200, 300]); const p = cv + u, CF = Q * u;
        const g = mcE(Q * p, [CF, Q * cv, CF / cv * p, CF * 2, CF / p * u]);
        return ["M", r`Costi fissi ${t(CF)} €, prezzo ${t(p)} €/pezzo, costo variabile ${t(cv)} €/pezzo. A quanto ammontano i ricavi di pareggio?`, g.good, g.bad,
          r`$Q^*=${m(CF)}/(${p}-${cv})=${m(Q)}$ pezzi; ricavi di pareggio $=${m(Q)}\cdot${m(p)}=${m(Q * p)}$ €. Con la formula a ricavi: $CF/MdC\%$ dà lo stesso valore.`]; },
      () => { const a = cvp(); const L = a.MdC / a.RO;
        const g = G.mc(L, [a.R / a.RO, a.RO / a.MdC, a.CF / a.RO, a.MdC / a.CF], R2);
        return ["M", r`Ricavi ${t(a.R)}, costi variabili ${t(a.CV)}, costi fissi ${t(a.CF)} (€/000). Qual è il grado di leva operativa?`, g.good, g.bad,
          r`$RO=${m(a.MdC)}-${m(a.CF)}=${m(a.RO)}$; leva $=MdC/RO=${m(a.MdC)}/${m(a.RO)}\approx${d2(L)}$.`]; },
      () => { const a = cvp(); const gr = pick([5, 10, 15, 20]); const sg = pick([1, -1]); const newRO = a.MdC * (1 + sg * gr / 100) - a.CF; const d = (newRO / a.RO - 1) * 100;
        const g = G.mc(d, [sg * gr, sg * gr * a.R / a.RO, sg * gr * a.mp / 100, sg * gr * a.CF / a.RO], pc1);
        return ["D", r`Ricavi ${t(a.R)}, costi variabili ${t(a.CV)}, costi fissi ${t(a.CF)} (€/000). Se i volumi ${sg > 0 ? "crescono" : "calano"} del ${gr}% (prezzi e struttura dei costi invariati), di quanto varia in percentuale il RO caratteristico?`, g.good, g.bad,
          r`Leva $=${m(a.MdC)}/${m(a.RO)}\approx${d2(a.MdC / a.RO)}$; nuovo $RO=${m(rd(a.MdC * (1 + sg * gr / 100)))}-${m(a.CF)}=${m(rd(newRO))}$: variazione $${p1(d)}\%$, cioè leva per ${sg > 0 ? "+" : "-"}${gr}%.`]; },
      () => { const a = cvp(); const B = a.CF / (a.mp / 100); const ms = (a.R - B) / a.R * 100;
        const g = G.mc(ms, [B / a.R * 100, a.RO / a.R * 100, a.mp, 100 - a.mp], pc1);
        return ["D", r`Ricavi ${t(a.R)}, costi variabili ${t(a.CV)}, costi fissi ${t(a.CF)} (€/000). Di quanto possono calare in percentuale i ricavi prima di andare in perdita (margine di sicurezza)?`, g.good, g.bad,
          r`$BEP=${m(a.CF)}/${a.mp}\%\approx${m(Math.round(B))}$; margine di sicurezza $=(${m(a.R)}-${m(Math.round(B))})/${m(a.R)}\approx${p1(ms)}\%$ (pari anche a $RO/MdC$, l'inverso della leva).`]; },

      /* ---------- valore aggiunto ---------- */
      ["M", r`Secondo quale criterio è costruito il CE a valore aggiunto?`,
        r`per provenienza: separa i fattori acquistati all'esterno dai fattori interni`, [r`per funzione`, r`per variabilità`, r`per monetarietà`],
        r`È a uso interno ma ricostruibile dal civilistico: basta la classificazione per natura.`],
      ["F", r`Come si calcola il valore aggiunto?`,
        r`valore della produzione meno acquisti esterni (materie e servizi)`, [r`ricavi meno costi variabili`, r`ricavi meno costo del venduto`, r`valore della produzione meno costo del personale`],
        r`Il VA remunera i fattori interni: lavoro, capitale, Stato, soci.`],
      ["M", r`Quali fattori remunera il valore aggiunto?`,
        r`i fattori interni: lavoro, capitale (ammortamenti e finanziatori), Stato e soci`, [r`solo i fornitori di materie e servizi`, r`solo i soci`, r`solo il personale`],
        r`Nel caso Gardsen: personale 54,8%, ammortamenti 17,6%, Stato 11,1%, utile 16,7% del VA (finanziatori netti $-0{,}2\%$).`],
      ["M", r`Come cambia il rapporto valore aggiunto / ricavi con l'integrazione verticale?`,
        r`cresce: chi fa in casa le lavorazioni compra meno all'esterno e ha un VA/ricavi più alto`, [r`cala sempre`, r`non cambia, perché i ricavi restano uguali`, r`diventa negativo`],
        r`Esempio aerospace "make or buy": chi fa in casa le lavorazioni meccaniche ha VA/ricavi più alto di chi le compra dalla supply chain.`],
      ["D", r`Un'impresa che fa in casa le lavorazioni meccaniche ha un rapporto VA/ricavi più alto di un concorrente che le compra. Significa che è più profittevole?`,
        r`non necessariamente: il VA più alto deve coprire più personale e più ammortamenti`, [r`sì, sempre: più VA significa più utile`, r`sì, perché il VA coincide con l'utile operativo`, r`no, perché un VA alto indica sempre perdite`],
        r`Il VA da solo non misura la performance: spiega come cambia nel tempo il contenuto di trasformazione.`],
      ["M", r`Nella distribuzione del valore aggiunto di Gardsen, il personale assorbe il 54,8% del VA. Che cosa indica?`,
        r`che è un'impresa labour-intensive`, [r`che è un'impresa capital-intensive`, r`che è molto indebitata`, r`che paga poche imposte`],
        r`Oltre metà della ricchezza creata va a remunerare il lavoro.`],
      ["D", r`Nella distribuzione del VA di Gardsen compare "Finanziatori (netto) $-101$" €/000. Che cosa rappresenta?`,
        r`un saldo di oneri finanziari, straordinari e gestione accessoria ($670+280-1.051$), non quanto ricevono le banche`, [r`gli interessi pagati alle banche`, r`i dividendi ai soci`, r`un credito verso le banche`],
        r`Gli oneri finanziari sono 670; la riga mescola tre cose diverse e serve a far tornare il totale a 44.745.`],
      ["D", r`Perché nel CE a valore aggiunto di Gardsen il valore della produzione è 78.055 e non 80.050 come nel civilistico?`,
        r`perché esclude gli "altri ricavi" (1.995), spostati nella gestione accessoria`, [r`perché esclude la variazione delle rimanenze`, r`perché toglie le imposte`, r`perché aggiunge gli ammortamenti`],
        r`$80.050-1.995=78.055$. Anche una parte di servizi e ammortamenti è spostata nella gestione accessoria (servizi 9.860 invece di 9.984, ammortamenti 7.880 invece di 8.150).`],
      ["M", r`Come si passa dai ricavi al valore della produzione nello schema a valore aggiunto?`,
        r`ricavi più la variazione delle rimanenze (finali meno iniziali)`, [r`ricavi meno gli acquisti`, r`ricavi più gli acquisti esterni`, r`ricavi meno la variazione delle rimanenze`],
        r`$\text{Ricavi}+(RF-RI)=$ valore della produzione. Poi si tolgono acquisti e servizi esterni per arrivare al VA.`],
      ["D", r`Nel confronto "tre modi di scrivere la stessa cosa", dove finiscono i costi di trasformazione (lavoro, servizi, ammortamenti industriali) nello schema a valore aggiunto?`,
        r`i servizi si sottraggono prima del valore aggiunto; lavoro e ammortamenti dopo`, [r`tutti prima del valore aggiunto`, r`tutti dopo il valore aggiunto`, r`lavoro prima del VA, servizi e ammortamenti dopo`],
        r`I servizi sono acquisti esterni; lavoro e ammortamenti remunerano fattori interni.`],
      () => { const R = 1000 * int(20, 60), RI = 100 * int(10, 40), RF = 100 * int(10, 40), mat = 100 * Math.round(R * pick([0.25, 0.3, 0.35]) / 100), sv = 100 * Math.round(R * pick([0.1, 0.12, 0.15]) / 100), pers = 100 * Math.round(R * 0.3 / 100);
        const VA = R + RF - RI - mat - sv;
        const g = mcK(VA, [R - mat - sv, R + RI - RF - mat - sv, VA - pers, R + RF - RI - mat, R + RF - RI - sv]);
        return ["M", r`Dati (€/000): ricavi netti ${t(R)}, rimanenze di prodotti iniziali ${t(RI)} e finali ${t(RF)}, consumi di materie ${t(mat)}, servizi acquistati all'esterno ${t(sv)}, personale ${t(pers)}. Quanto vale il valore aggiunto?`, g.good, g.bad,
          r`$VP=${m(R)}+(${m(RF)}-${m(RI)})=${m(R + RF - RI)}$; $VA=VP-${m(mat)}-${m(sv)}=${m(VA)}$ €/000. Il personale si toglie dopo il VA.`]; },
      () => { const VA = 1000 * int(15, 50), pers = 100 * Math.round(VA * pick([0.45, 0.5, 0.55, 0.6]) / 100), amm = 100 * Math.round(VA * pick([0.1, 0.15, 0.2]) / 100); const RO = VA - pers - amm;
        const g = mcK(RO, [VA - pers, VA - amm, RO + pers / 10, VA]);
        return ["F", r`Valore aggiunto ${t(VA)} €/000, costo del personale ${t(pers)} €/000, ammortamenti e accantonamenti ${t(amm)} €/000. Quanto vale il risultato operativo caratteristico?`, g.good, g.bad,
          r`$RO=VA-\text{personale}-\text{ammortamenti}=${m(VA)}-${m(pers)}-${m(amm)}=${m(RO)}$ €/000.`]; },
      () => { const P = 1000 * int(10, 30), A = 100 * int(30, 90), F = 100 * int(2, 10), T = 100 * int(15, 50), U = 100 * int(20, 80); const VA = P + A + F + T + U; const q = P / VA * 100;
        const g = G.mc(q, [P / (VA - P) * 100, P / (P + U) * 100, U / VA * 100, (P + A) / VA * 100], pc1);
        return ["D", r`Distribuzione del valore aggiunto (€/000): personale ${t(P)}, ammortamenti ${t(A)}, finanziatori ${t(F)}, Stato (imposte) ${t(T)}, utile ${t(U)}. Che quota del VA va al personale?`, g.good, g.bad,
          r`$VA=${m(P)}+${m(A)}+${m(F)}+${m(T)}+${m(U)}=${m(VA)}$; quota del personale $=${m(P)}/${m(VA)}\approx${p1(q)}\%$.`]; },
      ["M", r`Nell'esercizio AeroComp, ipotizzando che certificazioni, manutenzioni e affitti siano acquisti esterni, il VA è 10.800 €/000 e il personale 5.500. Che cosa resta togliendo il personale?`,
        r`5.300 €/000, cioè di nuovo l'EBITDA`, [r`3.500 €/000, cioè l'EBIT`, r`2.304 €/000, cioè l'utile netto`, r`12.000 €/000, cioè il MdC`],
        r`$10.800-5.500=5.300$: in questo caso VA meno personale coincide con il MOL. Lo schema a costo del venduto invece non si può fare: mancano i costi per funzione.`],

      /* ---------- MOL / EBITDA ---------- */
      ["F", r`Che cosa significa EBITDA?`,
        r`Earnings Before Interest, Taxes, Depreciation and Amortization: risultato prima di interessi, imposte e ammortamenti`, [r`Earnings Before Interest and Taxes: risultato operativo dopo gli ammortamenti`, r`utile netto dopo interessi e imposte`, r`margine di contribuzione meno costi fissi totali`],
        r`In italiano è il Margine Operativo Lordo (MOL).`],
      ["M", r`Come si arriva all'EBITDA nel CE a MOL?`,
        r`margine di contribuzione meno costi fissi monetari`, [r`margine di contribuzione meno costi fissi totali`, r`ricavi meno costi variabili`, r`risultato operativo meno ammortamenti`],
        r`Poi togliendo ammortamenti, accantonamenti e svalutazioni si arriva al RO caratteristico. Equivalentemente $EBITDA=RO+$ ammortamenti, accantonamenti e svalutazioni.`],
      ["M", r`Che cosa sono i costi fissi monetari?`,
        r`i costi fissi che generano un'uscita di cassa (esclusi ammortamenti, accantonamenti e svalutazioni)`, [r`tutti i costi fissi, ammortamenti compresi`, r`i costi variabili pagati in contanti`, r`gli interessi passivi`],
        r`Gardsen: $32.471-8.150=24.321$ €/000.`],
      match("M", [
        ["Proxy della cassa", "esclude i costi non monetari e approssima il cash flow operativo"],
        ["Confrontabilità", "è neutrale rispetto ad ammortamenti, debito e fisco"],
        ["Valutazione", "il valore d'impresa si stima come EBITDA per un multiplo di settore"],
      ], (d) => r`L'EBITDA è molto usato per tre motivi. Quale corrisponde a: «${d}»?`,
        (row) => r`${row[0]}: ${row[1]}.`, false, [["Prudenza", "-"]]),
      ["M", r`Qual è il principale limite dell'EBITDA indicato nella slide 30?`,
        r`ignora gli investimenti: nell'aerospazio va letto insieme a capex e flussi di cassa`, [r`dipende dalla politica di ammortamento`, r`include gli interessi passivi`, r`è influenzato dall'aliquota fiscale`],
        r`Ammortamenti, debito e fisco sono proprio ciò da cui l'EBITDA è neutrale.`],
      ["D", r`Oltre agli investimenti, che cosa non considera l'EBITDA, e perché è solo un'approssimazione della cassa?`,
        r`le variazioni del capitale circolante (crediti, magazzino, fornitori)`, [r`i costi del personale`, r`i consumi di materie prime`, r`i ricavi non ancora incassati, che esclude`],
        r`Un EBITDA alto con crediti e magazzino in forte crescita può accompagnarsi a poca cassa.`],
      ["D", r`Nel multiplo EV/EBITDA (L4) e nella slide 69 della L5 compare la sigla EV. Hanno lo stesso significato?`,
        r`no: nella L4 è l'Enterprise Value (valore dell'intera impresa), nella L5 l'Economic Value (valore economico creato)`, [r`sì: in entrambi i casi è l'Enterprise Value`, r`sì: in entrambi i casi è l'Economic Value`, r`no: nella L4 è l'Equity Value, nella L5 l'Enterprise Value`],
        r`Sono grandezze diverse: attenzione alle sigle.`],
      ["M", r`Dato l'Enterprise Value ottenuto con un multiplo dell'EBITDA, come si stima il valore delle sole azioni (integrazione degli appunti)?`,
        r`sottraendo la posizione finanziaria netta (debiti finanziari meno liquidità)`, [r`aggiungendo la posizione finanziaria netta`, r`moltiplicando di nuovo per il multiplo`, r`sottraendo il patrimonio netto contabile`],
        r`L'EV è il valore dell'intera impresa, che spetta a finanziatori e soci: togliendo il debito netto resta il valore per gli azionisti.`],
      ["D", r`Gardsen: la slide 28 calcola l'EBITDA in 20.515 togliendo 8.150 di ammortamenti, ma la slide 23 dice che nella gestione caratteristica sono 7.880. Come comportarsi?`,
        r`seguire i dati del testo dell'esercizio; sulla Gardsen il docente usa 20.515 (con 7.880 sarebbe 20.245)`, [r`usare sempre 20.245, perché la slide 28 è sbagliata`, r`usare la media dei due valori`, r`escludere gli ammortamenti dal calcolo`],
        r`Il metodo non cambia; con 7.880 l'EBITDA sarebbe $12.365+7.880=20.245$ (26,8%).`],
      ["M", r`Tra l'EBITDA di Gardsen (20.515) e l'utile netto (7.480) che cosa c'è?`,
        r`ammortamenti, gestione finanziaria, straordinari, imposte (e il saldo della gestione accessoria)`, [r`solo le imposte`, r`solo gli ammortamenti`, r`i costi variabili e i costi fissi monetari`],
        r`L'EBITDA si ferma prima di ammortamenti, interessi e imposte.`],
      () => { const a = aero(); const g = mcK(a.EBITDA, [a.MdC, a.EBIT, a.MdC - a.CFm - a.int_, a.R - a.CFm]);
        return ["M", testoAero(a) + r` Quanto vale l'EBITDA (MOL)?`, g.good, g.bad,
          r`$MdC=${m(a.R)}-${m(a.CV)}=${m(a.MdC)}$; $EBITDA=MdC-\text{fissi monetari}=${m(a.MdC)}-${m(a.CFm)}=${m(a.EBITDA)}$ €/000.`]; },
      () => { const a = aero(); const g = mcK(a.EBIT, [a.EBITDA, a.EBT, a.EBIT + a.int_ * 2, a.MdC - a.amm]);
        return ["M", testoAero(a) + r` Quanto vale il risultato operativo (EBIT)?`, g.good, g.bad,
          r`$EBITDA=${m(a.MdC)}-${m(a.CFm)}=${m(a.EBITDA)}$; $EBIT=EBITDA-\text{ammortamenti}=${m(a.EBITDA)}-${m(a.amm)}=${m(a.EBIT)}$ €/000. Gli interessi vengono dopo.`]; },
      () => { const a = aero(); const g = mcK(a.UN, [a.EBT, a.EBIT * (1 - a.tx / 100) - a.int_, (a.EBITDA - a.int_) * (1 - a.tx / 100), a.EBIT * (1 - a.tx / 100)]);
        return ["D", testoAero(a) + r` Quanto vale l'utile netto?`, g.good, g.bad,
          r`$EBIT=${m(a.EBIT)}$; ante imposte $=${m(a.EBIT)}-${m(a.int_)}=${m(a.EBT)}$; imposte $${a.tx}\%=${m(rd(a.EBT * a.tx / 100))}$; utile $\approx${m(Math.round(a.UN))}$ €/000.`]; },
      () => { const a = aero(); const em = a.EBITDA / a.R * 100;
        const g = G.mc(em, [a.EBIT / a.R * 100, a.MdC / a.R * 100, a.UN / a.R * 100, a.EBITDA / a.MdC * 100], pc1);
        return ["M", testoAero(a) + r` Qual è l'EBITDA margin (EBITDA su ricavi)?`, g.good, g.bad,
          r`$EBITDA=${m(a.EBITDA)}$; $EBITDA\ margin=${m(a.EBITDA)}/${m(a.R)}\approx${p1(em)}\%$.`]; },
      () => { const a = aero(); const B = (a.CFm + a.amm) / (a.MdC / a.R);
        const g = mcK(B, [a.CFm / (a.MdC / a.R), (a.CFm + a.amm + a.int_) / (a.MdC / a.R), (a.CFm + a.amm) / (a.CV / a.R), a.CFm + a.amm + a.CV]);
        return ["D", testoAero(a) + r` Qual è il fatturato di pareggio operativo?`, g.good, g.bad,
          r`$MdC\%=${m(a.MdC)}/${m(a.R)}\approx${p1(a.MdC / a.R * 100)}\%$; costi fissi totali $=${m(a.CFm)}+${m(a.amm)}=${m(a.CFm + a.amm)}$ (ammortamenti sì, interessi no); $BEP\approx${m(Math.round(B))}$ €/000.`]; },
      () => { const RO = 100 * int(20, 150), amm = 100 * int(10, 60), acc = 100 * int(0, 8); const E = RO + amm + acc;
        const g = mcK(E, [RO + amm, RO + acc, RO, E + amm]);
        return ["F", r`Risultato operativo caratteristico ${t(RO)} €/000; ammortamenti ${t(amm)}, accantonamenti e svalutazioni ${t(acc)} €/000. Quanto vale l'EBITDA?`, g.good, g.bad,
          r`$EBITDA=RO+\text{ammortamenti, accantonamenti e svalutazioni}=${m(E)}$ €/000.`]; },
      () => { const MdC = 1000 * int(10, 40), CFt = 100 * Math.round(MdC * pick([0.6, 0.7, 0.8]) / 100), amm = 100 * Math.round(CFt * pick([0.2, 0.25, 0.3]) / 100); const E = MdC - (CFt - amm);
        const g = mcK(E, [MdC - CFt, MdC - amm, CFt - amm, E + amm]);
        return ["M", r`Margine di contribuzione ${t(MdC)} €/000; costi fissi totali ${t(CFt)} €/000, di cui ammortamenti ${t(amm)} €/000. Quanto vale l'EBITDA?`, g.good, g.bad,
          r`Costi fissi monetari $=${m(CFt)}-${m(amm)}=${m(CFt - amm)}$; $EBITDA=${m(MdC)}-${m(CFt - amm)}=${m(E)}$ €/000.`]; },
      () => { const E = int(5, 30), mu = pick([6, 7, 8, 9, 10]); const EV = E * mu;
        const g = G.mc(EV, [E * mu * 1.2, E + mu, E * (mu + 2), EV / 2], (x) => "$" + G.n(x, 4) + "$ M€");
        return ["F", r`Un'impresa ha EBITDA di ${E} M€; il multiplo di settore è ${mu}. Qual è l'Enterprise Value stimato con il metodo dei multipli?`, g.good, g.bad,
          r`$EV=EBITDA\cdot\text{multiplo}=${E}\cdot${mu}=${EV}$ M€ (Gardsen: $20{,}5\cdot8\approx164$ M€).`]; },
      () => { const E = int(8, 30), mu = pick([6, 7, 8, 9]), P = 5 * int(2, 12); const EV = E * mu; const V = EV - P;
        const g = G.mc(V, [EV, EV + P, (E - P / mu) * mu - P, E * mu - P * mu / 2], (x) => "$" + G.n(x, 4) + "$ M€");
        return ["D", r`EBITDA ${E} M€, multiplo di settore ${mu}, posizione finanziaria netta (debiti finanziari meno liquidità) ${P} M€. Qual è il valore indicativo delle azioni?`, g.good, g.bad,
          r`$EV=${E}\cdot${mu}=${EV}$ M€; valore delle azioni $\approx EV-PFN=${EV}-${P}=${V}$ M€.`]; },

      /* ---------- altri calcoli ---------- */
      () => { const a = aero(); const ros = a.EBIT / a.R * 100;
        const g = G.mc(ros, [a.EBITDA / a.R * 100, a.UN / a.R * 100, a.EBT / a.R * 100, a.MdC / a.R * 100], pc1);
        return ["F", testoAero(a) + r` Qual è il ROS (risultato operativo su ricavi)?`, g.good, g.bad,
          r`$EBIT=${m(a.MdC)}-${m(a.CFm)}-${m(a.amm)}=${m(a.EBIT)}$; $ROS=${m(a.EBIT)}/${m(a.R)}\approx${p1(ros)}\%$.`]; },
      () => { const R = 1000 * int(10, 40), mat = 100 * Math.round(R * pick([0.25, 0.3, 0.35]) / 100), en = 100 * int(3, 9), prov = 100 * int(2, 8), aff = 100 * int(5, 15); const MdC = R - mat - en - prov;
        const g = mcK(MdC, [R - mat, MdC - aff, R - mat - en, R - mat - en - prov - aff]);
        return ["F", r`Ricavi ${t(R)} €/000; materie prime ${t(mat)}, energia ${t(en)}, provvigioni ${t(prov)}, affitti ${t(aff)} (€/000). Quanto vale il margine di contribuzione?`, g.good, g.bad,
          r`Si tolgono solo i costi variabili (materie, energia, provvigioni): $MdC=${m(R)}-${m(mat)}-${m(en)}-${m(prov)}=${m(MdC)}$ €/000. Gli affitti sono fissi.`]; },
      ["F", r`Quale formula dà il costo del venduto (CdV)?`,
        r`$CdV=RI+\text{acquisti}+\text{costi di trasformazione}-RF$`, [r`$CdV=\text{acquisti}+RF-RI$`, r`$CdV=\text{ricavi}-MdC$`, r`$CdV=\text{acquisti}-\text{costi di trasformazione}$`],
        r`RI e RF sono le rimanenze iniziali e finali. Esempio: $100+500+300-150=750$.`],
      ["F", r`Secondo quale criterio sono classificati i costi nel CE a Margine Operativo Lordo?`,
        r`variabilità e monetarietà: fissi e variabili, monetari e non monetari`, [r`solo natura`, r`solo funzione`, r`solo provenienza`],
        r`Servono la separazione fissi/variabili e quella tra costi monetari (che generano uscite di cassa) e non monetari (ammortamenti, accantonamenti, svalutazioni).`],
      ["F", r`Gardsen ha MdC% pari al 59,4%. Che cosa significa in pratica?`,
        r`ogni euro di ricavo lascia circa 0,594 € di margine per coprire i costi fissi e poi formare utile`, [r`l'utile netto è il 59,4% dei ricavi`, r`i costi variabili sono il 59,4% dei ricavi`, r`il 59,4% dei costi è fisso`],
        r`Con costi fissi 32.471 €/000 servono circa 54.660 €/000 di ricavi per il pareggio.`],
      ["M", r`Se aumentano i costi fissi e il MdC% resta invariato, che cosa succede ai ricavi di pareggio?`,
        r`aumentano in proporzione ai costi fissi`, [r`diminuiscono`, r`restano invariati`, r`dipendono solo dai costi variabili`],
        r`$BEP=CF/MdC\%$: a parità di MdC% il BEP è proporzionale ai costi fissi.`],
      () => { const a = cvp(); const g = mcK(a.RO, [a.MdC, a.R - a.CF, a.RO + a.CV / 10, a.CF - a.MdC / 2]);
        return ["M", r`Ricavi ${t(a.R)} €/000 con MdC% del ${a.mp}%; costi fissi ${t(a.CF)} €/000. Quanto vale il risultato operativo caratteristico?`, g.good, g.bad,
          r`$MdC=${a.mp}\%\cdot${m(a.R)}=${m(a.MdC)}$; $RO=MdC-CF=${m(a.MdC)}-${m(a.CF)}=${m(a.RO)}$ €/000.`]; },
      () => { const CFt = 1000 * int(10, 40), amm = 100 * Math.round(CFt * pick([0.15, 0.2, 0.25, 0.3]) / 100), acc = 100 * int(1, 6); const CFm = CFt - amm - acc;
        const g = mcK(CFm, [CFt - amm, CFt, CFt + amm, CFt - acc]);
        return ["M", r`Costi fissi totali ${t(CFt)} €/000, di cui ammortamenti ${t(amm)} e accantonamenti ${t(acc)} €/000. Quanto valgono i costi fissi monetari?`, g.good, g.bad,
          r`Si escludono i costi che non generano uscite di cassa: $${m(CFt)}-${m(amm)}-${m(acc)}=${m(CFm)}$ €/000.`]; },
      () => { const ROc = 100 * int(50, 150), acc = 100 * int(-5, 12), of = 100 * int(3, 9), st = 100 * int(-4, 2), tx = pick([24, 28]); const EBT = ROc + acc - of + st; const UN = EBT * (1 - tx / 100);
        const g = mcK(UN, [EBT, (ROc + acc) * (1 - tx / 100), (ROc - of) * (1 - tx / 100), (ROc + acc - of) * (1 - tx / 100)]);
        return ["D", r`CE riclassificato (€/000): RO caratteristico ${t(ROc)}; gestione accessoria $${m(acc)}$; oneri della gestione finanziaria ${t(of)}; proventi e oneri straordinari $${m(st)}$; imposte ${tx}% sul risultato ante imposte. Quanto vale il risultato netto?`, g.good, g.bad,
          r`RO complessivo $=${m(ROc + acc)}$; risultato ordinario $=${m(ROc + acc - of)}$; ante imposte $=${m(EBT)}$; netto $=${m(EBT)}\cdot(1-${tx}\%)\approx${m(Math.round(UN))}$ €/000.`]; },
      () => { const a = cvp(); const gr = pick([5, 10, 20]); const nRO = a.MdC * (1 + gr / 100) - a.CF;
        const g = mcK(nRO, [a.RO * (1 + gr / 100), a.MdC * (1 + gr / 100), a.RO + a.CF * gr / 100, a.MdC * (1 + gr / 100) - a.CF * (1 + gr / 100), a.RO + a.R * gr / 100, a.RO + a.CV * gr / 100]);
        return ["D", r`Ricavi ${t(a.R)}, costi variabili ${t(a.CV)}, costi fissi ${t(a.CF)} (€/000). I volumi crescono del ${gr}% a prezzi invariati. Quanto diventa il RO caratteristico?`, g.good, g.bad,
          r`Crescono ricavi e costi variabili, quindi il MdC: $${m(a.MdC)}\cdot(1+${gr}\%)=${m(rd(a.MdC * (1 + gr / 100)))}$; i fissi restano: $RO=${m(Math.round(nRO))}$ €/000 (era ${t(a.RO)}).`]; },
      () => { const R = 1000 * int(20, 80), em = pick([15, 20, 25, 30]), am = pick([5, 8, 10, 12]); const ros = em - am;
        const g = G.mc(ros, [em, em + am, am, em * (1 - am / 100)], pc1);
        return ["D", r`Un'impresa ha ricavi ${t(R)} €/000, EBITDA margin del ${em}% e ammortamenti, accantonamenti e svalutazioni pari al ${am}% dei ricavi. Qual è il ROS (risultato operativo su ricavi)?`, g.good, g.bad,
          r`$EBIT=EBITDA-\text{ammortamenti}$, quindi in percentuale dei ricavi $ROS=${em}\%-${am}\%=${ros}\%$ (cioè ${t(R * ros / 100)} €/000).`]; },

      /* ---------- confronto e sintesi ---------- */
      ["F", r`Nei diversi schemi riclassificati di Gardsen (costo del venduto, margine di contribuzione, valore aggiunto, MOL), che cosa resta uguale?`,
        r`il risultato operativo caratteristico (12.365) e l'utile netto (7.480)`, [r`il margine lordo`, r`il margine di contribuzione`, r`nessun risultato: ogni schema dà un utile diverso`],
        r`Cambiano i risultati intermedi: margine lordo 23.251, MdC 44.836, VA 44.745, EBITDA 20.515.`],
      ["M", r`Nel CE civilistico, a che cosa corrisponde approssimativamente la differenza $A-B$?`,
        r`all'EBIT civilistico (risultato operativo)`, [r`all'EBITDA`, r`all'utile netto`, r`al margine di contribuzione`],
        r`Poi $(A-B)\pm C\pm D$ dà il risultato prima delle imposte e, tolte le imposte, l'utile.`],
      ["M", r`Nel CE a margine di contribuzione di Gardsen, che cosa succede dopo il risultato operativo caratteristico?`,
        r`le righe sono identiche allo schema a costo del venduto: gestione accessoria, oneri finanziari, straordinari, imposte, fino a 7.480`, [r`si sottraggono i costi variabili`, r`si aggiungono gli ammortamenti`, r`si calcola il valore aggiunto`],
        r`Cambia solo la lettura dei margini sopra il RO caratteristico.`],
      ["D", r`Perché, con i dati di AeroComp (costi per natura con indicazione fisso/variabile), non si può costruire il CE a costo del venduto?`,
        r`perché mancano i costi divisi per funzione (produzione, R&S, vendite, amministrazione)`, [r`perché mancano i ricavi`, r`perché manca la distinzione tra fissi e variabili`, r`perché mancano le imposte`],
        r`Il CE a costo del venduto richiede la contabilità analitica; per MdC e MOL bastano fissi/variabili e monetari/non monetari.`],
      ["M", r`Per chi è pensato principalmente il CE civilistico e per chi le riclassificazioni gestionali?`,
        r`il civilistico per i terzi (informativa esterna); le riclassificazioni per il management che deve decidere`, [r`il civilistico per il management, le riclassificazioni per il fisco`, r`entrambi solo per le banche`, r`il civilistico per i dipendenti, le riclassificazioni per i soci`],
        r`Gli schemi gestionali richiedono più dati di quelli del civilistico.`],
      ["M", r`Quale riclassificazione si usa per stimare il punto di pareggio e la leva operativa?`,
        r`il CE a margine di contribuzione`, [r`il CE a costo del venduto`, r`il CE a valore aggiunto`, r`il CE civilistico`],
        r`Margine di contribuzione: volumi, pareggio, leva operativa. Costo del venduto: efficienza produttiva e peso delle funzioni. VA: ricchezza creata e distribuzione. MOL: proxy della cassa e multipli.`],
    ];
  })()
});
