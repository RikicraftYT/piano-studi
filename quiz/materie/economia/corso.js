registerTopic("corso", {
  name: "Il corso, l'azienda, le società e le imposte",
  blurb: "L0 · Esame e voto, perché l'economia a un ingegnere, curva a J, tre contabilità, l'azienda come sistema, fattori e stakeholder, strategia e valore, modelli organizzativi, funzioni e processi, forme societarie, sistema tributario, IRPEF, IRES, IRAP e IVA",
  questions: (() => {
    const pick = G.pick, int = G.int;
    const t = EURO.t, m = EURO.m;
    const rd = (x) => Math.round(x * 100) / 100;
    const opt = (x) => EURO.opt(x);
    const mc = (c, cands) => G.mc(rd(c), cands.map(rd), opt);
    const pc1 = (x) => "$" + x.toFixed(1).replace(".", "{,}") + "\\%$";
    // abbinamento da una tabella [voce, descrizione]; extra = righe usate solo come risposte sbagliate
    const match = (level, table, ask, explain, reverse, extra = []) => () => {
      const i = Math.floor(Math.random() * table.length), row = table[i];
      const col = reverse ? 1 : 0, key = reverse ? 0 : 1;
      const others = G.shuffle(table.filter((_, j) => j !== i).concat(extra).map((x) => x[col]).filter((s, j, a) => s !== row[col] && a.indexOf(s) === j)).slice(0, 3);
      return [level, ask(row[key], row), row[col], others, explain ? explain(row) : row[0] + ": " + row[1] + "."];
    };
    const irpef = (R, sec = 0.33) => 0.23 * Math.min(R, 28000) + sec * Math.max(0, Math.min(R, 50000) - 28000) + 0.43 * Math.max(0, R - 50000);
    const marg = (R) => (R <= 28000 ? 23 : R <= 50000 ? 33 : 43);

    return [
      /* ---------- il corso e l'esame ---------- */
      ["F", r`Com'è strutturata la prova scritta di Economia e Organizzazione d'Impresa (EOI)?`,
        r`10 domande a risposta multipla, 2 domande aperte ed esercizi su costi e indici di bilancio, per un massimo di 30 punti`, [r`30 domande a risposta multipla da un punto ciascuna`, r`solo esercizi su costi e indici di bilancio, per un massimo di 30 punti`, r`2 domande aperte e un orale obbligatorio sugli esercizi`],
        r`Ogni parte vale al massimo 10 punti: quiz (10), domande aperte (2 da 5 punti), esercizi (10).`],
      ["F", r`Nella parte a risposta multipla della prova di EOI, come si assegnano i punti?`,
        r`+1 per la risposta giusta, $-0{,}5$ per quella errata o lasciata vuota`, [r`+1 per la giusta, 0 per l'errata o vuota`, r`+1 per la giusta, $-0{,}5$ per l'errata, 0 per la vuota`, r`+1 per la giusta, $-1$ per l'errata o vuota`],
        r`Esempio della slide: 7 giuste e 3 no danno $7-1{,}5=5{,}5$ punti.`],
      ["M", r`Con le regole di punteggio dei quiz di EOI, conviene lasciare in bianco una domanda di cui non si è sicuri?`,
        r`no: la risposta vuota vale $-0{,}5$ come quella errata, quindi rispondendo non si rischia di perdere di più`, [r`sì: la risposta vuota non toglie punti`, r`sì: la risposta errata toglie un punto intero`, r`dipende: la vuota toglie $-0{,}25$`],
        r`Lasciando in bianco si prende $-0{,}5$ di sicuro; rispondendo, alla peggio si prende lo stesso $-0{,}5$ (finché valgono le regole della slide).`],
      ["F", r`Come si calcola il voto finale dell'insegnamento di cui EOI fa parte?`,
        r`$0{,}5\cdot EOI+0{,}3\cdot\text{Sicurezza}+0{,}2\cdot\text{Legislazione e fattori umani}$`, [r`la media aritmetica delle tre prove`, r`$0{,}5\cdot EOI+0{,}2\cdot\text{Sicurezza}+0{,}3\cdot\text{Legislazione e fattori umani}$`, r`il voto di EOI, perché le altre due prove sono solo di idoneità`],
        r`È una media pesata: EOI pesa la metà, Sicurezza il 30%, Legislazione aeronautica e fattori umani il 20%.`],
      ["M", r`Che cosa succede se uno studente consegna di nuovo una delle tre prove dell'insegnamento in un appello successivo?`,
        r`il nuovo voto sostituisce il precedente`, [r`vale il migliore dei due voti`, r`si fa la media dei due voti`, r`non è possibile: le tre prove vanno sostenute nello stesso appello`],
        r`Le prove si possono sostenere anche in appelli diversi; consegnando di nuovo, il nuovo voto sostituisce quello vecchio.`],
      () => { const E = int(18, 30), S = int(18, 30), L = int(18, 30); const v = 0.5 * E + 0.3 * S + 0.2 * L;
        const g = G.mc(v, [(E + S + L) / 3, 0.5 * E + 0.2 * S + 0.3 * L, 0.3 * E + 0.5 * S + 0.2 * L, 0.5 * E + 0.3 * L + 0.2 * S], (x) => "$" + x.toFixed(1).replace(".", "{,}") + "$");
        return ["F", r`Voti delle tre prove: EOI ${E}, Sicurezza ${S}, Legislazione aeronautica e fattori umani ${L}. Qual è il voto finale dell'insegnamento (in trentesimi)?`, g.good, g.bad,
          r`$0{,}5\cdot${E}+0{,}3\cdot${S}+0{,}2\cdot${L}=${G.n(0.5 * E, 3)}+${G.n(0.3 * S, 3)}+${G.n(0.2 * L, 3)}=${v.toFixed(1).replace(".", "{,}")}$.`]; },
      () => { const k = int(4, 9), w = int(0, 10 - k), b = 10 - k - w; const s = k - 0.5 * (w + b);
        const g = G.mc(s, [k - 0.5 * w, k, k - (w + b), k - 0.25 * (w + b)], (x) => "$" + G.n(x, 3) + "$ punti");
        return ["M", r`Nei 10 quiz di EOI uno studente dà ${k} risposte giuste, ${w} errate e ne lascia ${b} in bianco. Quanti punti ottiene in questa parte?`, g.good, g.bad,
          r`Giusta $+1$; errata o vuota $-0{,}5$: $${k}-0{,}5\cdot${w + b}=${G.n(s, 3)}$. L'errore tipico è non penalizzare le risposte vuote.`]; },

      /* ---------- perché l'economia a un ingegnere ---------- */
      ["F", r`Quale frase di P. Drucker riassume, nel corso, il legame tra misure economiche e decisioni?`,
        r`"What gets measured gets managed": ciò che si misura si può gestire`, [r`"Revenue is vanity, profit is sanity": il fatturato fa scena`, r`"Think well, act better": prima la strategia, poi l'azione`, r`"Cash is king": conta solo la cassa`],
        r`Prezzo, costo, margine, profitto, valore, cassa, investimenti e finanziamenti sono i dati per decidere, cioè per gestire.`],
      ["F", r`Quale orizzonte temporale hanno le decisioni strategiche, secondo il corso?`,
        r`medio-lungo: 3–5 anni e oltre`, [r`breve: mese, trimestre, anno`, r`giorni–mesi`, r`sempre esattamente un esercizio`],
        r`Le decisioni operative usano al meglio risorse e capacità produttiva nel breve; quelle strategiche riguardano capacità produttiva, acquisizioni, posizionamento.`],
      ["M", r`Quale di queste è una decisione strategica in un'impresa aerospaziale?`,
        r`lanciare un nuovo velivolo o una nuova costellazione`, [r`organizzare i turni del reparto compositi`, r`definire i lotti di produzione del mese`, r`programmare i cicli in autoclave della settimana`],
        r`Turni, lotti e cicli in autoclave sono decisioni operative (breve periodo); il nuovo programma cambia capacità e posizionamento per anni.`],
      match("M", [
        ["Pianificare", "business plan decennale: mercato, investimenti, finanziamenti"],
        ["Programmare", "budget annuale e piano di commessa: milestone, ore, acquisti"],
        ["Attuare", "progettazione, integrazione e test, lancio, fornitori"],
        ["Misurare", "avanzamento e costi a finire rispetto al budget: gli scostamenti"],
        ["Intervenire", "ripianificare le attività, rinegoziare con i fornitori"],
      ], (d) => r`In un programma spaziale (OrbitaTech), a quale fase del ciclo di pianificazione e controllo corrisponde: «${d}»?`,
        (row) => r`Le fasi sono pianificare, programmare, attuare, misurare, intervenire (il ciclo THINK, ACT, MEASURE, IMPROVE). «${row[1]}» è la fase "${row[0]}".`),
      ["M", r`Che effetti ha un ritardo in un programma aerospaziale, secondo il corso?`,
        r`sposta avanti i ricavi, allunga i costi fissi e aumenta il fabbisogno finanziario`, [r`riduce i costi fissi, perché si produce meno`, r`non ha effetti economici se il prezzo è già concordato`, r`anticipa i ricavi e riduce il fabbisogno finanziario`],
        r`I costi di struttura continuano a correre mentre i ricavi slittano: serve più finanziamento.`],
      match("M", [
        ["Programmi pluriennali", "anni di sviluppo e decenni di produzione: bisogna valutare denaro, tempo e rischio"],
        ["Sviluppo e certificazione", "prove e certificazione (EASA, FAA) prima di vendere: costi fissi e leva operativa alti"],
        ["Make-or-buy", "produrre o acquistare dipende da costi rilevanti, volumi e competenze"],
        ["Supply chain complessa", "fornitori tier 1–3 e lead time lunghi: magazzino, crediti e debiti pesano sulla cassa"],
      ], (d) => r`Quale tratto tipico del settore aerospaziale corrisponde a questa conseguenza economica? «${d}»`,
        (row) => r`${row[0]}: ${row[1]}.`),
      ["M", r`Perché, secondo il corso, la certificazione (EASA, FAA) rende alta la leva operativa di un'impresa aerospaziale?`,
        r`perché prove e certificazione si pagano prima di vendere e generano costi fissi elevati`, [r`perché la certificazione aumenta il prezzo di vendita`, r`perché i costi di certificazione sono variabili con i volumi`, r`perché la certificazione riduce gli ammortamenti`],
        r`Costi fissi alti significano leva operativa alta: il risultato cambia molto al variare dei volumi.`],

      /* ---------- la curva a J ---------- */
      ["F", r`Nella "curva a J" di un programma aerospaziale, che cosa indica il punto più basso del flusso di cassa cumulato?`,
        r`il massimo fabbisogno finanziario, cioè quanti soldi servono al massimo`, [r`l'anno con il flusso annuo più negativo`, r`il punto di pareggio economico del programma`, r`l'anno in cui iniziano le consegne`],
        r`Conta il minimo del cumulato, non del flusso annuo: nel caso AeroNova circa $-640$ M€ all'anno 6. Sei anni di sole spese: chi finanzia, e a che costo?`],
      ["D", r`Nel caso AeroNova S.p.A. (curva a J della slide), il cumulato raggiunge circa $-640$ M€ all'anno 6 e torna a zero all'anno 13. Che cosa significa il ritorno a zero?`,
        r`che in quell'anno i flussi positivi hanno recuperato tutta la cassa spesa negli anni di sviluppo`, [r`che da quell'anno il flusso annuo diventa positivo`, r`che il programma ha raggiunto la massima esposizione`, r`che il programma ha creato valore tenendo conto del costo del capitale`],
        r`Il flusso annuo diventa positivo già dall'anno 7; il cumulato torna a zero solo all'anno 13. Il semplice cumulato non considera il costo del capitale.`],
      () => { const n = int(3, 5); const neg = Array.from({ length: n }, () => -10 * int(4, 15)); const pos = Array.from({ length: 7 }, (_, i) => 10 * int(3 + i, 6 + i));
        const f = neg.concat(pos); let c = 0; const cum = f.map((x) => (c += x)); const minC = Math.min(...cum); const minF = Math.min(...f);
        const g = G.mc(minC, [minF, cum[n - 2], cum[n], minC / 2], (x) => "$" + G.n(x, 4) + "$ M€");
        return ["M", r`Un programma ha questi flussi di cassa annui (M€): ${f.map((x) => "$" + x + "$").join("; ")}. Qual è la massima esposizione finanziaria (minimo del cumulato)?`, g.good, g.bad,
          r`Cumulato: ${cum.map((x) => "$" + x + "$").join("; ")}. Il minimo è $${minC}$ M€ (anno ${cum.indexOf(minC) + 1}): è la somma dei flussi negativi iniziali, non il flusso annuo peggiore ($${minF}$).`]; },
      () => { let f, cum, y;
        do { const n = int(3, 4); f = Array.from({ length: n }, () => -10 * int(5, 12)).concat(Array.from({ length: 8 }, (_, i) => 10 * int(4 + i, 7 + i))); let c = 0; cum = f.map((x) => (c += x)); y = cum.findIndex((x) => x >= 0) + 1; } while (y < 1);
        const firstPos = f.findIndex((x) => x > 0) + 1; const yMin = cum.indexOf(Math.min(...cum)) + 1;
        const g = G.mc(y, [firstPos, yMin, y + 1, y - 1, y + 2], (x) => "anno " + x);
        return ["D", r`Flussi di cassa annui di un programma (M€, anni 1, 2, 3...): ${f.map((x) => "$" + x + "$").join("; ")}. In quale anno il flusso cumulato torna per la prima volta a zero o sopra?`, g.good, g.bad,
          r`Cumulato: ${cum.map((x) => "$" + x + "$").join("; ")}. Diventa $\ge0$ all'anno ${y}. Il primo flusso annuo positivo (anno ${firstPos}) non basta: va recuperato tutto il cumulato negativo.`]; },

      /* ---------- difficoltà e domande del corso ---------- */
      match("M", [
        ["Impostare il problema", "costi e profitti rilevanti cambiano con la decisione, il contesto competitivo e la fase strategica"],
        ["Un nuovo linguaggio", "vocabolario specifico (costo, spesa, ricavo, reddito), con una sintassi semplice: l'algebra"],
        ["Una scienza sociale", "un sistema logico, non un'equazione con una sola soluzione: contano ipotesi e giudizio"],
      ], (d) => r`Quale delle tre difficoltà del percorso indicate dal corso corrisponde a questa descrizione? «${d}»`,
        (row) => r`${row[0]}: ${row[1]}.`, false, [["La mancanza di dati", "-"]]),
      ["M", r`Una linea di assemblaggio dedicata a un cliente che riduce gli ordini: che cosa insegna l'esempio della slide?`,
        r`che ammortamenti e personale della linea restano anche se i volumi calano: l'impresa non può eliminare i costi quando vuole`, [r`che tutti i costi si riducono in proporzione agli ordini`, r`che conviene sempre vendere subito l'impianto`, r`che i costi fissi diventano variabili nel breve periodo`],
        r`È il tema della flessibilità e del controllo dei costi: i costi fissi non seguono i volumi.`],
      match("M", [
        ["Contabilità civilistica", "scritture contabili e bilancio (Parte II)"],
        ["Controllo di gestione", "programmazione, budget, scostamenti (Parte III)"],
        ["Dinamica competitiva", "strategia, vantaggio, valore (Parti II–IV)"],
        ["Teorie economiche", "microeconomia, domanda e offerta (solo cenni)"],
      ], (d) => r`Per rispondere alle domande del corso servono quattro prospettive. Quale comprende: «${d}»?`,
        (row) => r`${row[0]}: ${row[1]}.`),
      ["M", r`Quali tecniche di valutazione degli investimenti sono nel programma (Parte 4) del corso?`,
        r`NPV, CVE, PBP, IRR, WAPI`, [r`ROE, ROI, ROS, NAT`, r`FIFO, LIFO, costo medio ponderato`, r`DSO, DPO, DWO`],
        r`La Parte 4 tratta strategie e investimenti: denaro, tempo, rischio, flussi di cassa, costo del capitale, orizzonte, tasso di sviluppo.`],
      ["M", r`Che cosa tratta la Parte 3 del corso (contabilità industriale e direzionale)?`,
        r`classificazioni dei costi, relazioni costi-volumi-risultati, business plan, budget e analisi degli scostamenti`, [r`partita doppia, rettifiche e chiusura dei conti`, r`configurazioni societarie e sistema fiscale`, r`tecniche NPV, IRR e payback`],
        r`Costi variabili/fissi, diretti/indiretti, strategici/tattici, monetari/non monetari; decisioni di breve e di medio-lungo; pianificazione strategica e controllo budgetario.`],

      /* ---------- le tre contabilità ---------- */
      ["F", r`Quale delle tre contabilità è obbligatoria per legge?`,
        r`la contabilità generale (civilistica)`, [r`la contabilità industriale (analitica)`, r`la contabilità direzionale`, r`tutte e tre`],
        r`Industriale e direzionale sono facoltative e seguono regole decise dall'impresa; la generale segue codice civile, OIC, IAS/IFRS.`],
      () => { const C = ["contabilità generale", "contabilità industriale", "contabilità direzionale"];
        const attr = pick([
          ["chi sono i destinatari principali", ["soci, banche, fisco", "management operativo", "vertice strategico"], "solo l'Agenzia delle Entrate"],
          ["qual è la domanda tipica", ["reddito e patrimonio?", "quanto costa un prodotto?", "l'investimento crea valore?"], "quanta IVA si deve versare?"],
          ["qual è l'oggetto", ["l'impresa nel complesso", "prodotti, commesse, reparti", "business, investimenti"], "il singolo dipendente"],
          ["qual è l'orizzonte", ["consuntivo annuale", "budget e consuntivo", "pluriennale"], "giornaliero"],
        ]);
        const i = int(0, 2);
        return ["M", r`Per la ${C[i]}, ${attr[0]}?`, attr[1][i], attr[1].filter((_, j) => j !== i).concat([attr[2]]),
          r`Generale: ${attr[1][0]}. Industriale: ${attr[1][1]}. Direzionale: ${attr[1][2]}.`]; },
      ["M", r`AeroComp deve decidere se acquistare una seconda autoclave per le staffe in composito. Quale contabilità fornisce le informazioni chiave?`,
        r`la contabilità direzionale: flussi di cassa e rischio dell'investimento`, [r`la contabilità generale: le fatture registrate nel CE`, r`la contabilità industriale: il consuntivo rispetto al preventivo`, r`nessuna: è una decisione puramente tecnica`],
        r`Stessa commessa vista tre volte: la generale registra fatture e costi, l'industriale calcola il costo pieno di ogni staffa, la direzionale valuta l'investimento.`],
      ["D", r`Per fissare il prezzo da offrire in una gara per staffe in composito, quale informazione serve prima di tutto (proposta degli appunti)?`,
        r`il costo della staffa, quindi la contabilità industriale (e la direzionale se servono nuovi investimenti)`, [r`l'utile dell'ultimo bilancio civilistico`, r`l'IVA da versare nel mese`, r`il patrimonio netto dell'impresa`],
        r`La slide pone la domanda senza soluzione: gli appunti propongono la contabilità industriale, più la direzionale se la gara richiede investimenti.`],
      ["M", r`Da che cosa dipende il tipo di decisione (operativa, tattica, finanziaria, strategica), secondo la L0?`,
        r`dalla posizione gerarchica di chi decide e dall'orizzonte temporale`, [r`solo dall'importo in euro della decisione`, r`dalla forma giuridica della società`, r`dal regime IVA dell'impresa`],
        r`Il capo reparto guarda l'operatività, il consiglio di amministrazione la strategia; la pianificazione viene prima, il controllo dopo.`],
      match("F", [
        ["Operative", "giorni–mesi"],
        ["Tattiche", "mesi–1 anno"],
        ["Finanziarie", "breve e lungo periodo"],
        ["Strategiche", "3–5 anni e oltre"],
      ], (d) => r`Quale tipo di decisione ha, secondo la L0, questo orizzonte temporale: ${d}?`,
        (row) => r`Decisioni ${row[0].toLowerCase()}: ${row[1]}.`),

      /* ---------- l'azienda come sistema ---------- */
      ["F", r`Che cos'è l'economia aziendale?`,
        r`la scienza economico-sociale che studia, in modo qualitativo e quantitativo, l'ordine economico degli istituti`, [r`la scienza che studia solo i mercati finanziari`, r`l'insieme delle norme del codice civile sulle società`, r`la tecnica di registrazione in partita doppia`],
        r`Gli istituti sono famiglie, imprese e pubbliche amministrazioni; nel corso si studiano le imprese (aziende di produzione).`],
      ["M", r`Quale evento è considerato l'"atto di nascita" dell'economia aziendale?`,
        r`la prolusione di G. Zappa dell'a.a. 1926-1927, "Tendenze nuove negli studi di ragioneria"`, [r`la Summa de Arithmetica di Luca Pacioli del 1494`, r`l'introduzione del codice civile del 1942`, r`la riforma dei bilanci del D.Lgs. 139/2015`],
        r`È una scienza economica autonoma e unitaria, di origine recente, nata dagli studi di Ragioneria (precursori Villa, Marchi, Cerboni, Rossi, Besta).`],
      ["M", r`Secondo Zappa (1927), che cos'è l'azienda?`,
        r`una coordinazione economica in atto istituita e retta per il soddisfacimento dei bisogni umani`, [r`un insieme di beni organizzati per produrre utili per i soci`, r`un contratto con cui due o più persone conferiscono beni`, r`un'unità tecnica di produzione di beni materiali`],
        r`Tre parole chiave: coordinazione (attività collegate), durata (continuità nel tempo), bisogni umani (il fine).`],
      ["M", r`Quali sono le tre parole chiave della definizione di azienda di Zappa?`,
        r`coordinazione, durata, bisogni umani`, [r`capitale, lavoro, profitto`, r`ricavi, costi, utile`, r`strategia, struttura, controllo`],
        r`L'azienda coordina attività collegate, è fatta per durare e ha come fine il soddisfacimento dei bisogni umani. È una scienza sociale: non si può ignorare il comportamento umano.`],
      match("M", [
        ["Negentropico", "riduce il disordine e persegue l'organizzazione"],
        ["Teleologico", "ha un fine: il soggetto economico lo orienta a creare valore"],
        ["Dinamico", "cambia di continuo e cerca l'equilibrio"],
        ["Aperto", "scambia continuamente con l'ambiente"],
        ["Economico", "il valore dell'output supera quello delle risorse in input"],
        ["Complesso", "molti elementi, nessuna causa-effetto univoca"],
        ["Sociale", "è legato alla società umana e ai suoi rapporti"],
      ], (d) => r`L'azienda come sistema ha sette caratteristiche. Quale corrisponde a: «${d}»?`,
        (row) => r`${row[0]}: ${row[1]}.`),
      ["F", r`Perché il corso usa l'esempio del satellite (struttura, potenza, assetto, payload) per descrivere l'azienda?`,
        r`perché, come in un sistema, le parti non funzionano da sole: ognuna contribuisce a una finalità comune`, [r`perché l'azienda deve sempre produrre beni ad alta tecnologia`, r`perché ogni funzione aziendale deve essere autonoma dalle altre`, r`perché il valore dell'azienda è la somma dei valori delle parti`],
        r`La slide richiama il motto di Aristotele: il tutto è maggiore della somma delle parti.`],
      match("M", [
        ["Elemento umano", "persone, competenze, tempo"],
        ["Elemento materiale", "risorse fisiche, beni strumentali, risorse finanziarie"],
        ["Elemento organizzativo", "specializzazione, coordinamento"],
        ["Soggetto economico", "chi ha il potere decisionale"],
      ], (d) => r`Nell'azienda come sistema, a che cosa corrisponde: «${d}»?`,
        (row) => r`${row[0]}: ${row[1]}. I sottosistemi si relazionano secondo gli obiettivi del soggetto economico.`),
      match("M", [
        ["Gestione (aspetto oggettivo)", "le operazioni dei processi di produzione economica"],
        ["Organizzazione (aspetto soggettivo)", "la divisione di compiti e funzioni tra le persone"],
        ["Rilevazione (aspetto cognitivo)", "informazione e controllo sugli accadimenti: la contabilità"],
      ], (d) => r`Quale "momento dell'amministrazione" riguarda: «${d}»?`,
        (row) => r`I tre momenti sono gestione (oggettivo), organizzazione (soggettivo) e rilevazione (cognitivo). Qui: ${row[0]}.`, false,
        [["Pianificazione (aspetto strategico)", "-"]]),

      /* ---------- fattori produttivi, finanziatori, stakeholder ---------- */
      match("M", [
        ["Azionisti", "capitale proprio"],
        ["Finanziatori \"puri\"", "banche, obbligazionisti"],
        ["Finanziatori \"funzionali\"", "fornitori, TFR, debiti diversi"],
      ], (d) => r`Chi finanzia l'impresa attraverso: ${d}?`,
        (row) => r`Azionisti: capitale proprio. Finanziatori puri: banche e obbligazionisti. Finanziatori funzionali: fornitori, TFR, debiti diversi.`, false,
        [["Clienti a pronti", "-"]]),
      ["M", r`Un produttore di motori paga i fornitori a 90 giorni. Che tipo di finanziatori sono, in questo ruolo, i fornitori?`,
        r`finanziatori "funzionali"`, [r`finanziatori "puri"`, r`azionisti`, r`sostituti d'imposta`],
        r`Le dilazioni di pagamento nascono dal ciclo operativo: fornitori, TFR e debiti diversi sono finanziatori funzionali.`],

      /* ---------- strategia e valore ---------- */
      match("M", [
        ["Think well", "tutto parte dalla strategia"],
        ["The right direction", "la strategia deve generare competitività"],
        ["Act better", "la competitività deve generare profitto, cassa e crescita"],
        ["For value", "profitto, cassa e crescita devono durare"],
      ], (d) => r`Nel modello di S. Guelfi ("Il governo del rischio competitivo"), quale gradino significa: «${d}»?`,
        (row) => r`I gradini, dal basso: Think well, The right direction, Act better, For value. "${row[0]}": ${row[1]}.`),
      match("M", [
        ["Competitività", "Strategia"],
        ["Ricavi", "Competitività"],
        ["Margine", "Ricavi"],
        ["Rendimento", "Margine"],
        ["Differenziale di valore", "Rendimento"],
        ["Profitto", "Differenziale di valore"],
        ["Valore corrente e strategico", "Profitto"],
        ["Sostenibilità finanziaria", "Valore corrente e strategico"],
      ], (d) => r`Nel loop della creazione di valore, la meta di ogni passo è l'origine del successivo. Partendo da «${d}», qual è la meta?`,
        (row) => r`${row[1]} porta a ${row[0]}. Il loop: strategia, competitività, ricavi, margine, rendimento, differenziale di valore, profitto, valore, sostenibilità finanziaria, e di nuovo strategia.`),
      match("D", [
        ["Clienti", "da competitività a ricavi"],
        ["Costi", "da ricavi a margine"],
        ["Capitale investito / finanziato", "da margine a rendimento"],
        ["Rischio operativo e finanziario / costo del capitale", "da rendimento a differenziale di valore"],
        ["Sviluppo / tempo", "da profitto a valore corrente e strategico"],
        ["Flussi di cassa operativi / finanziari", "da valore a sostenibilità finanziaria"],
      ], (d) => r`Nel loop della creazione di valore, quale "soglia di attenzione" sta nel passaggio ${d}?`,
        (row) => r`Passaggio ${row[1]}: la soglia di attenzione è «${row[0]}».`),
      ["D", r`Nella "scala" della creazione di valore (slide 47, corretta negli appunti), che cosa si toglie dal risultato operativo per arrivare al risultato ante imposte contabile?`,
        r`solo gli interessi (oneri finanziari): il costo del capitale proprio non è un costo del CE`, [r`gli interessi e il costo del capitale proprio`, r`lavoro e ammortamenti`, r`i costi operativi esterni`],
        r`Il costo del capitale proprio si toglie solo per arrivare al profitto economico, dopo le imposte.`],
      ["M", r`Nella scala della creazione di valore, che cosa si ottiene togliendo dai ricavi i costi operativi esterni (materie, componenti, servizi)?`,
        r`il valore aggiunto`, [r`il risultato operativo`, r`il profitto economico`, r`il margine di contribuzione`],
        r`Poi togliendo lavoro e ammortamenti si arriva al risultato operativo, togliendo gli interessi al risultato ante imposte, togliendo le imposte al risultato netto.`],
      ["D", r`Qual è l'ultimo gradino della scala del valore negli appunti, e che cosa si toglie dal risultato netto per raggiungerlo?`,
        r`il profitto economico, togliendo il costo del capitale proprio`, [r`il valore aggiunto, togliendo i costi esterni`, r`il risultato operativo, togliendo gli ammortamenti`, r`l'utile distribuibile, togliendo la riserva legale`],
        r`È un passaggio fuori dal CE: nel Blocco 6 il profitto economico si calcola come $RON-WACC\cdot CINO$.`],

      /* ---------- modelli organizzativi ---------- */
      match("M", [
        ["Funzionale", "specializzazione ed economie di scala, ma coordinamento difficile (\"silos\")"],
        ["Divisionale", "responsabilità chiare sui risultati, ma risorse duplicate"],
        ["A matrice", "coordina funzioni e prodotti, ma ogni persona ha due capi"],
      ], (d) => r`Quale modello organizzativo ha questi pro e contro: ${d}?`,
        (row) => r`${row[0]}: ${row[1]}. Il funzionale è adatto a un'impresa mono-prodotto.`, false, [["Per processi", "-"]]),
      ["M", r`Nel modello divisionale, quali funzioni restano tipicamente al centro, come staff?`,
        r`amministrazione, sistemi informativi e qualità`, [r`produzione e acquisti`, r`vendite e post vendita`, r`ricerca e sviluppo di ogni prodotto`],
        r`Le divisioni sono autonome, ciascuna con le proprie funzioni; in aerospazio possono essere Aeronautica e Spazio, o per prodotto, cliente (civile/difesa) o area.`],
      ["M", r`In un'impresa aerospaziale organizzata a matrice, chi coordina i tecnici delle varie funzioni sul singolo programma?`,
        r`il program manager`, [r`il direttore del personale`, r`il collegio sindacale`, r`il sostituto d'imposta`],
        r`Ogni cella risponde a due capi: quello della funzione e quello del prodotto (programma).`],

      /* ---------- funzioni e processi ---------- */
      ["M", r`Che differenza c'è tra funzione e processo?`,
        r`la funzione raggruppa competenze omogenee (le "colonne"); il processo attraversa più funzioni in orizzontale verso un obiettivo comune`, [r`sono sinonimi`, r`la funzione attraversa più processi in orizzontale`, r`il processo esiste solo nelle imprese di servizi`],
        r`Un processo è un insieme di attività interdipendenti che trasformano un input in un output per un cliente interno o esterno, verso un obiettivo; per esempio dall'ordine alla consegna di un componente.`],
      () => { const T = [["Ricerca e Sviluppo", "operative"], ["Produzione e Logistica", "operative"], ["Acquisti", "operative"], ["Marketing", "operative"],
          ["Organizzazione e Personale", "integrative"], ["Finanza", "integrative"],
          ["Pianificazione strategica", "di controllo"], ["Controllo di gestione", "di controllo"], ["Amministrazione", "di controllo"], ["Sistemi informativi", "di controllo"]];
        const [f, c] = pick(T); const all = ["operative", "integrative", "di controllo", "di vendita"];
        return ["M", r`Nella classificazione delle aree funzionali (slide 53), a quale gruppo appartiene l'area «${f}»?`, "aree " + c, all.filter((x) => x !== c).map((x) => "aree " + x),
          r`Operative: R&S, Produzione e Logistica, Acquisti, Marketing. Integrative: Organizzazione e Personale, Finanza. Di controllo: Pianificazione strategica, Controllo di gestione, Amministrazione, Sistemi informativi.`]; },
      match("M", [
        ["Marketing", "analizzare mercati e clienti"],
        ["Ricerca e Sviluppo", "ideare il prodotto"],
        ["Produzione", "realizzare il prodotto"],
        ["Acquisti", "acquisire le risorse"],
        ["Post vendita", "governare il cliente"],
        ["Logistica", "gestire le risorse fisiche (entrata, stoccaggio, uscita)"],
      ], (d) => r`Nella catena principale delle attività (slide 52), quale funzione ha il compito di ${d}?`,
        (row) => r`${row[0]}: ${row[1]}.`),
      match("D", [
        ["Processi direzionali", "pianificazione di medio-lungo termine, decisioni non strutturate"],
        ["Processi gestionali", "traducono gli obiettivi in programmi e li controllano, decisioni semi-strutturate"],
        ["Processi operativi", "realizzano gli obiettivi, decisioni strutturate (regole fisse)"],
      ], (d) => r`Quale tipo di processo corrisponde a: «${d}»?`,
        (row) => r`${row[0]}: ${row[1]}. Esempi: strategico (direzionale), commerciale (gestionale), amministrativo o produttivo (operativo).`, false,
        [["Processi integrativi", "-"]]),
      ["M", r`A quale tipo appartiene, secondo la slide, il processo commerciale?`,
        r`processi gestionali, con decisioni semi-strutturate`, [r`processi direzionali, con decisioni non strutturate`, r`processi operativi, con decisioni strutturate`, r`processi integrativi, senza decisioni`],
        r`Esempi della slide: strategico (direzionale), commerciale (gestionale), amministrativo e produttivo (operativi).`],
      ["D", r`Nelle slide 52 e 53 alcune funzioni sono classificate in gruppi diversi. Quale classificazione usare se si chiedono le aree funzionali?`,
        r`quella della slide 53: Finanza integrativa, Amministrazione e Sistemi informativi di controllo`, [r`quella della slide 52: Amministrazione e Finanza integrative, Sistemi informativi di supporto`, r`nessuna: le funzioni non si classificano`, r`quella del codice civile, art. 2424`],
        r`Gli appunti consigliano la slide 53 per le aree funzionali; la 52 segue la logica della catena del valore.`],

      /* ---------- configurazioni societarie ---------- */
      ["F", r`Che differenza c'è tra società di persone e società di capitali quanto a responsabilità?`,
        r`nelle società di persone i soci rispondono in modo illimitato e solidale; in quelle di capitali la responsabilità è limitata al capitale`, [r`nelle società di capitali i soci rispondono con tutto il loro patrimonio`, r`non c'è differenza: decide lo statuto`, r`nelle società di persone risponde solo la società`],
        r`Le società di capitali hanno personalità giuridica: i creditori si rivalgono solo sul patrimonio sociale. Eccezione nelle società di persone: gli accomandanti della S.a.s.`],
      ["D", r`Che cosa significa, correttamente, responsabilità solidale dei soci?`,
        r`il creditore può chiedere l'intero debito a uno qualunque dei soci obbligati, che poi ha diritto di regresso sugli altri`, [r`ogni socio paga solo la propria quota del debito`, r`il socio paga per gli altri solo se dimostra che i loro beni non bastano`, r`risponde solo il socio amministratore`],
        r`Gli appunti correggono la slide 57 citando l'art. 1292 c.c.: non serve dimostrare prima che gli altri soci non possono pagare.`],
      ["D", r`Nella S.n.c., che cosa prevede il beneficio di preventiva escussione (art. 2304 c.c.)?`,
        r`il creditore della società deve prima agire sul patrimonio sociale, e solo dopo può rivalersi sui soci`, [r`il creditore deve prima agire sul patrimonio degli altri soci`, r`il socio risponde solo fino alla quota conferita`, r`il creditore non può mai rivalersi sui soci`],
        r`La condizione riguarda i beni della società, non quelli degli altri soci; opera in fase di esecuzione.`],
      ["M", r`Nella S.a.s., che differenza c'è tra accomandatari e accomandanti?`,
        r`gli accomandatari apportano capitale e lavoro, amministrano e rispondono illimitatamente; gli accomandanti apportano capitale e rispondono nei limiti della quota`, [r`gli accomandanti amministrano e rispondono illimitatamente`, r`entrambi rispondono in modo limitato`, r`gli accomandatari sono solo finanziatori senza voto`],
        r`La S.a.s. è una "società mista" (accomandare = affidare).`],
      ["M", r`Che cosa succede se un socio accomandante di una S.a.s. amministra la società?`,
        r`perde la responsabilità limitata`, [r`diventa automaticamente sindaco`, r`acquista la personalità giuridica`, r`la società si trasforma in S.r.l.`],
        r`Gli accomandanti non devono gestire; anche il loro nome è escluso dalla ragione sociale.`],
      ["D", r`Come classifica il codice civile le società in base all'oggetto sociale?`,
        r`commerciali (attività dell'art. 2195 c.c.) e non commerciali, per esempio agricole, per le quali si può usare anche la società semplice`, [r`quotate e non quotate`, r`con e senza dipendenti`, r`pubbliche e private`],
        r`L'altra classificazione è per responsabilità: di persone (illimitata e solidale) e di capitali (limitata al capitale).`],
      ["F", r`Qual è il capitale minimo di S.r.l. e S.p.A.?`,
        r`S.r.l. 10.000 € (ammesso da 1 € con vincoli); S.p.A. 50.000 €`, [r`S.r.l. 50.000 €; S.p.A. 120.000 €`, r`S.r.l. 1 €; S.p.A. 10.000 €`, r`non è previsto per nessuna delle due`],
        r`Per S.n.c. e S.a.s. il capitale minimo non è previsto.`],
      ["M", r`In una S.r.l. con capitale inferiore a 10.000 €, come vanno fatti i conferimenti?`,
        r`solo in denaro, interamente versati, agli amministratori`, [r`anche in natura, versati al 25% in banca`, r`solo con beni immobili`, r`con azioni di altre società`],
        r`È uno dei vincoli che accompagnano il capitale ridotto (da 1 €).`],
      () => { const c = pick([1000, 2000, 3000, 5000, 6000, 8000]); const U = pick([4000, 6000, 10000]);
        const g = mc(10000 - c, [10000, U / 5, c / 5, 10000 - c / 5]);
        return ["D", r`Una S.r.l. ha capitale sociale di ${t(c)} € e un utile di ${t(U)} €. Fino a quale importo della riserva legale deve accantonare almeno $1/5$ degli utili netti?`, g.good, g.bad,
          r`Art. 2463, c. 5: si accantona almeno 1/5 degli utili finché riserva più capitale arrivano a 10.000 €: $10.000-${m(c)}=${m(10000 - c)}$ €. La slide diceva "fino a 10.000 €", gli appunti la correggono.`]; },
      ["D", r`Entro quali termini il notaio deposita l'atto costitutivo di una S.r.l. al Registro delle Imprese, secondo la normativa richiamata negli appunti?`,
        r`entro 10 giorni (la slide indicava 20 giorni)`, [r`entro 20 giorni, come dice la slide`, r`entro 30 giorni`, r`entro 90 giorni`],
        r`Art. 2330 c.c. (richiamato dall'art. 2463): 10 giorni. Il termine generale di registrazione fiscale degli atti è di 30 giorni. All'esame conviene segnalare la differenza.`],
      match("M", [
        ["Assemblea dei soci", "organo deliberante"],
        ["Amministratore Unico o CdA", "organo di amministrazione"],
        ["Sindaco Unico o Collegio Sindacale", "organo di controllo, obbligatorio solo nei casi dell'art. 2477 c.c."],
        ["Revisore", "controllo contabile"],
      ], (d) => r`Nella S.r.l., quale organo è: ${d}?`,
        (row) => r`${row[0]}: ${row[1]}. Dei debiti della S.r.l. risponde solo la società.`),
      ["D", r`Che cosa prevede la S.p.A. per il controllo interno, rispetto alla S.r.l.?`,
        r`la S.p.A. ha sempre il Collegio Sindacale (sistema classico); nella S.r.l. l'organo di controllo è obbligatorio solo nei casi dell'art. 2477`, [r`nessuna delle due ha organi di controllo`, r`la S.r.l. ha sempre il Collegio Sindacale, la S.p.A. mai`, r`entrambe devono avere un sindaco unico`],
        r`La S.p.A. può scegliere il sistema classico, dualistico o monistico; negli ultimi due il controllo spetta al consiglio di sorveglianza o a un comitato interno al CdA. Per le quotate vigila la CONSOB.`],
      ["F", r`Che differenza c'è tra un'azione e un'obbligazione?`,
        r`l'azione è una quota di capitale e rende soci; l'obbligazione è un titolo di debito e dà un diritto di credito`, [r`sono la stessa cosa con nomi diversi`, r`l'obbligazione rende soci, l'azione è un prestito`, r`l'azione dà diritto a un interesse fisso`],
        r`L'azione dà diritto a dividendo e voto (se previsto); l'obbligazione non dà lo status di socio.`],
      match("M", [
        ["Ordinarie", "dividendo e voto"],
        ["Privilegiate", "priorità sugli utili, voto limitato"],
        ["Di risparmio", "senza voto, per piccoli risparmiatori"],
      ], (d) => r`Quale tipo di azione ha queste caratteristiche: ${d}?`,
        (row) => r`Azioni ${row[0].toLowerCase()}: ${row[1]}.`, false, [["Obbligazioni convertibili", "-"]]),
      () => { const v = pick([1, 2, 5]); const C = pick([300000, 500000, 1000000]); const c = pick([1000, 5000, 10000, 20000]);
        const g = G.mc(c / v, [C / v, c, c * v, (c / C) * 100], (x) => "$" + EURO.m(x) + "$ azioni");
        return ["F", r`Il capitale di una S.p.A. è di ${t(C)} €, diviso in azioni da ${v} € ciascuna. Quante azioni riceve un socio che conferisce ${t(c)} €?`, g.good, g.bad,
          r`$${m(c)}/${v}=${m(c / v)}$ azioni. Il capitale è diviso in $${m(C / v)}$ azioni in tutto.`]; },
      ["D", r`Che cos'è la società in accomandita per azioni (S.a.p.a.)?`,
        r`una forma rara che unisce gli accomandatari amministratori con responsabilità illimitata (dalla S.a.s.) al capitale in azioni (dalla S.p.A.)`, [r`una S.p.A. senza consiglio di amministrazione`, r`una cooperativa con azioni di risparmio`, r`una S.a.s. in cui tutti i soci hanno responsabilità limitata`],
        r`Gli accomandatari sono amministratori di diritto, revocabili dai soci con la maggioranza del capitale. In Italia è usata rarissimamente.`],
      ["M", r`Qual è lo scopo di una società cooperativa?`,
        r`lo scopo mutualistico: un'attività economica a favore dei soci a condizioni migliori di quelle di mercato`, [r`massimizzare gli utili da distribuire ai soci`, r`raccogliere capitali in Borsa`, r`svolgere attività senza alcun contenuto economico`],
        r`Il lucro è possibile ma secondario; gli utili vanno ai soci solo entro una percentuale minima del capitale. Servono di norma almeno 9 soci (3 a certe condizioni).`],
      ["D", r`Quali regole si applicano a una cooperativa con 3–8 soci?`,
        r`obbligatoriamente quelle della S.r.l.`, [r`obbligatoriamente quelle della S.p.A.`, r`quelle della S.n.c.`, r`nessuna: con meno di 9 soci non può esistere`],
        r`Di norma valgono le regole della S.p.A.; si possono usare quelle della S.r.l. se i soci sono meno di 20 o l'attivo non supera 1 milione di euro; con 3–8 soci sono obbligatorie.`],
      match("M", [
        ["Di consumo", "acquisti all'ingrosso e prezzi di favore ai soci"],
        ["Di produzione e lavoro", "i lavoratori sono imprenditori"],
        ["Edilizie", "immobili per i soci"],
        ["Di credito", "finanziamenti ai soci a condizioni di favore"],
        ["Sociali (L. 381/1991)", "servizi socio-sanitari e inserimento lavorativo"],
      ], (d) => r`Quale tipo di cooperativa si occupa di: ${d}?`,
        (row) => r`Cooperative ${row[0].toLowerCase()}: ${row[1]}.`),
      match("M", [
        ["S.r.l. (o S.r.l.s.)", "uno studio di droni con poco capitale, i cui soci vogliono proteggere il patrimonio personale"],
        ["S.a.s.", "un investitore finanzia l'officina di un tecnico senza volerla gestire"],
        ["S.p.A.", "una startup di lanciatori con molti investitori e una futura quotazione"],
      ], (d) => r`Quale forma societaria è più adatta a questa situazione? «${d}»`,
        (row) => r`${row[0]}. S.r.l.: responsabilità limitata; S.a.s.: l'investitore è accomandante; S.p.A.: azioni trasferibili. Una startup spaziale nasce spesso S.r.l. e diventa S.p.A. per raccogliere capitali.`, false,
        [["S.n.c.", "-"]]),
      () => { const T = [["Personalità giuridica", ["No", "No", "Sì", "Sì"]], ["Capitale minimo", ["non previsto", "non previsto", "10.000 € (da 1 €)", "50.000 €"]], ["Amministrazione", ["i soci", "gli accomandatari", "anche non soci", "anche non soci"]], ["Responsabilità", ["illimitata e solidale", "mista", "limitata", "limitata"]]];
        const F = ["S.n.c.", "S.a.s.", "S.r.l.", "S.p.A."];
        const [a, v] = pick(T); const i = int(0, 3); const good = v[i];
        const pool = { "Personalità giuridica": ["No", "Sì", "Sì, solo se quotata", "Sì, solo per i soci accomandanti"], "Capitale minimo": ["non previsto", "10.000 € (da 1 €)", "50.000 €", "120.000 €"], "Amministrazione": ["i soci", "gli accomandatari", "anche non soci", "solo il collegio sindacale"], "Responsabilità": ["illimitata e solidale", "mista", "limitata", "limitata ai soli amministratori"] }[a];
        const bad = G.shuffle(pool.filter((x) => x !== good)).slice(0, 3);
        return ["M", r`Nel quadro di sintesi delle forme societarie, che cosa vale per la ${F[i]} alla voce «${a}»?`, good, bad,
          r`${a}: S.n.c. ${v[0]}; S.a.s. ${v[1]}; S.r.l. ${v[2]}; S.p.A. ${v[3]}.`]; },

      /* ---------- sistema tributario ---------- */
      ["F", r`Che cosa afferma il principio di capacità contributiva?`,
        r`ciascuno contribuisce alle spese pubbliche in base alla propria ricchezza`, [r`tutti pagano la stessa imposta in euro`, r`paga solo chi usa i servizi pubblici`, r`le imposte crescono meno che proporzionalmente al reddito`],
        r`Chi ha 40.000 € di reddito paga più di chi ne ha 20.000.`],
      ["M", r`Che cosa significa che un'imposta è progressiva?`,
        r`che il prelievo cresce più che proporzionalmente al reddito`, [r`che l'aliquota è la stessa per tutti`, r`che il prelievo cresce meno che proporzionalmente al reddito`, r`che l'imposta aumenta ogni anno`],
        r`Esempio della slide: Bianchi, 40.000 € di reddito, paga 10.400 € di IRPEF; Rossi, 80.000 €, ne paga 26.600 (circa 2,6 volte con il doppio del reddito).`],
      match("F", [
        ["Imposta", "prelievo coattivo per i servizi pubblici generali, senza legame diretto con un servizio (es. IRPEF, IRES)"],
        ["Tassa", "pagata dal cittadino per un servizio speciale reso a lui (es. rifiuti, scuola)"],
        ["Contributo", "a carico di chi trae un beneficio particolare da un servizio generale (es. un'opera pubblica)"],
      ], (d) => r`Quale tipo di tributo è: «${d}»?`,
        (row) => r`${row[0]}: ${row[1]}.`, false, [["Accisa", "-"]]),
      ["F", r`Quali di queste sono imposte dirette, secondo la classificazione della slide?`,
        r`IRPEF, IRES, IRAP`, [r`IVA e imposta di registro`, r`IRPEF e IVA`, r`IRES e imposta di registro`],
        r`Le dirette colpiscono reddito o patrimonio; le indirette (IVA, registro) produzione, scambi e consumi. La natura dell'IRAP è discussa in dottrina.`],
      match("M", [
        ["Soggetto passivo", "chi deve pagare l'imposta e fare gli adempimenti"],
        ["Base imponibile", "il valore su cui si calcola l'imposta"],
        ["Aliquota", "la percentuale applicata alla base"],
        ["Periodo d'imposta", "il periodo di riferimento del tributo, di norma l'anno solare"],
        ["Sostituto d'imposta", "chi trattiene una ritenuta e la versa allo Stato (es. il datore di lavoro)"],
      ], (d) => r`Quale termine del sistema tributario indica: ${d}?`,
        (row) => r`${row[0]}: ${row[1]}.`),
      ["M", r`Quali sono le aliquote IRPEF 2026 riportate nella slide?`,
        r`23% fino a 28.000 €, 33% da 28.000 a 50.000 €, 43% oltre 50.000 €`, [r`23% fino a 28.000 €, 35% da 28.000 a 50.000 €, 43% oltre 50.000 €`, r`24% su tutto il reddito`, r`23% fino a 50.000 €, 43% oltre`],
        r`L'IRPEF è progressiva per scaglioni. Nel 2025 il secondo scaglione era al 35%; nel 2026 scende al 33%.`],
      () => { const R = pick([32000, 36000, 40000, 45000, 55000, 60000, 70000, 80000, 90000, 100000, 120000]); const I = irpef(R);
        const g = mc(I, [R * marg(R) / 100, irpef(R, 0.35), 0.23 * R, I + 0.1 * Math.max(0, R - 28000)]);
        return [R > 50000 ? "D" : "M", r`Con le aliquote IRPEF 2026 (23% fino a 28.000 €, 33% da 28.000 a 50.000 €, 43% oltre), quanta IRPEF lorda paga chi ha un reddito imponibile di ${t(R)} €?`, g.good, g.bad,
          r`Per scaglioni: $23\%\cdot${m(Math.min(R, 28000))}$${R > 28000 ? r` $+\,33\%\cdot${m(Math.min(R, 50000) - 28000)}$` : ""}${R > 50000 ? r` $+\,43\%\cdot${m(R - 50000)}$` : ""} $=${m(rd(I))}$ €. Errore tipico: applicare l'aliquota marginale a tutto il reddito.`]; },
      () => { const R = pick([40000, 60000, 80000, 100000, 120000]); const I = irpef(R); const am = I / R * 100;
        const g = G.mc(am, [marg(R), irpef(R, 0.35) / R * 100, 23, (marg(R) + 23) / 2], pc1);
        return ["D", r`Con le aliquote IRPEF 2026 (23% / 33% / 43%, scaglioni 28.000 e 50.000 €), qual è l'aliquota media per un reddito imponibile di ${t(R)} €?`, g.good, g.bad,
          r`IRPEF lorda $=${m(rd(I))}$ €; aliquota media $=${m(rd(I))}/${m(R)}=${am.toFixed(1).replace(".", "{,}")}\%$, sempre sotto la marginale (${marg(R)}%).`]; },
      ["M", r`Che differenza c'è tra aliquota marginale e aliquota media?`,
        r`la marginale è quella applicata all'ultimo euro di reddito; la media è l'imposta totale divisa per il reddito`, [r`la marginale è la media delle aliquote degli scaglioni`, r`la media è sempre maggiore della marginale`, r`sono la stessa cosa in un sistema progressivo`],
        r`In un sistema a scaglioni l'aliquota media resta sempre sotto la marginale.`],
      ["M", r`Una persona ha 60.000 € di reddito imponibile. A quale parte del reddito si applica l'aliquota del 43%?`,
        r`solo ai 10.000 € oltre i 50.000 €`, [r`a tutti i 60.000 €`, r`ai 32.000 € oltre i 28.000 €`, r`a nessuna parte: il 43% vale oltre 100.000 €`],
        r`Con gli scaglioni ogni aliquota si applica solo alla parte di reddito che cade nello scaglione: IRPEF 2026 $=6.440+7.260+4.300=18.000$ €.`],
      ["M", r`Che differenza c'è tra una deduzione e una detrazione?`,
        r`la deduzione riduce il reddito imponibile, la detrazione riduce direttamente l'imposta`, [r`la deduzione riduce l'imposta, la detrazione il reddito`, r`sono sinonimi`, r`la deduzione vale solo per le imprese, la detrazione solo per le persone fisiche`],
        r`Per questo una deduzione vale di più quando l'aliquota marginale è alta: 1.000 € dedotti al 43% fanno risparmiare 430 €.`],
      () => { const R = pick([15000, 20000, 25000, 35000, 40000, 45000, 60000, 80000, 100000]); const X = pick([500, 1000, 2000]); const s = X * marg(R) / 100;
        const g = mc(s, [X, X * irpef(R) / R, X * 0.23, X * 0.33, X * 0.43]);
        return ["D", r`Un contribuente con reddito imponibile di ${t(R)} € sostiene ${t(X)} € di spese deducibili. Di quanto si riduce la sua IRPEF 2026 (aliquote 23% / 33% / 43%)?`, g.good, g.bad,
          r`La deduzione riduce l'imponibile: il risparmio è $${m(X)}\cdot${marg(R)}\%=${m(rd(s))}$ € (aliquota marginale). Una detrazione di ${t(X)} € farebbe risparmiare ${t(X)} €.`]; },
      () => { const R = pick([40000, 45000, 60000, 70000]); const X = pick([2000, 4000, 5000]); const Y = pick([500, 800, 1200]); const I = irpef(R - X) - Y;
        const g = mc(I, [irpef(R) - Y, irpef(R - X), irpef(R) - X - Y, irpef(R - X - Y)]);
        return ["D", r`Reddito soggetto a IRPEF ${t(R)} €, spese deducibili ${t(X)} €, detrazioni d'imposta ${t(Y)} €. Quanto vale l'imposta netta 2026 (23% fino a 28.000 €, 33% fino a 50.000 €, 43% oltre)?`, g.good, g.bad,
          r`Imponibile $=${m(R)}-${m(X)}=${m(R - X)}$ €; IRPEF lorda $=${m(rd(irpef(R - X)))}$ €; netta $=${m(rd(irpef(R - X)))}-${m(Y)}=${m(rd(I))}$ €. Le deduzioni si tolgono dal reddito, le detrazioni dall'imposta.`]; },
      ["M", r`Su quale base si calcolano le addizionali regionale e comunale all'IRPEF?`,
        r`sul reddito imponibile IRPEF`, [r`sull'IRPEF lorda`, r`sul reddito lordo prima delle deduzioni`, r`sul valore della produzione netta`],
        r`L'addizionale regionale ha un'aliquota tra 1,23% e 3,33% a seconda della Regione di residenza; quella comunale è in parte nazionale e in parte decisa dal Comune.`],
      ["F", r`Qual è l'aliquota IRES riportata nel corso e a chi si applica?`,
        r`24%, proporzionale, alle società di capitali e agli enti con personalità giuridica`, [r`43%, progressiva, alle persone fisiche`, r`3,9% alle attività autonomamente organizzate`, r`22% su tutti gli scambi di beni`],
        r`La base imponibile è l'utile del CE corretto dalle variazioni fiscali; si versa a giugno (saldo e primo acconto) e a novembre (secondo acconto).`],
      ["D", r`Come si determina la base imponibile IRES se si parte dall'utile netto del CE?`,
        r`utile netto più le variazioni in aumento (comprese le imposte sul reddito, non deducibili), meno le variazioni in diminuzione`, [r`utile netto senza alcuna correzione`, r`utile netto meno le imposte sul reddito`, r`ricavi meno costi per il personale`],
        r`L'IRES non è deducibile da se stessa: partendo dall'utile netto le imposte vanno riaggiunte, così si ottiene lo stesso risultato che partendo dall'utile ante imposte.`],
      ["M", r`Che cosa colpisce l'IRAP e con quale aliquota ordinaria?`,
        r`il valore della produzione netto delle attività autonomamente organizzate, al 3,9%`, [r`l'utile netto delle società, al 24%`, r`il reddito delle persone fisiche, al 23%`, r`gli scambi di beni e servizi, al 22%`],
        r`Di norma non si deducono personale e interessi; dal 2015 sono deducibili i dipendenti a tempo indeterminato. Il gettito va alle Regioni.`],
      ["D", r`Perché, nell'esercizio sulle imposte di AeroComp, il carico fiscale arriva al 33% dell'utile ante imposte, sopra il 24% nominale dell'IRES?`,
        r`per le variazioni fiscali che allargano la base IRES e per l'IRAP, calcolata su una base diversa dall'utile`, [r`perché l'IRES è progressiva`, r`perché l'IVA a debito si somma alle imposte sul reddito`, r`perché l'IRAP ha aliquota del 9%`],
        r`IRES $24\%\cdot1.050.000=252.000$; IRAP $3{,}9\%\cdot2.000.000=78.000$; totale 330.000 su 1.000.000 di utile ante imposte.`],
      () => { const U = pick([200000, 400000, 500000, 800000, 1000000]); const a = pick([10000, 20000, 40000, 80000]); const d = pick([10000, 20000, 30000].filter((x) => x !== a)); const B = U + a - d; const I = 0.24 * B;
        const g = mc(I, [0.24 * U, 0.24 * (U + a + d), 0.24 * (U - a + d), 0.24 * (U + a), 0.24 * (U - a - d)]);
        return ["M", r`Utile ante imposte ${t(U)} €, variazioni fiscali in aumento ${t(a)} € e in diminuzione ${t(d)} €. Quanto vale l'IRES (24%)?`, g.good, g.bad,
          r`Imponibile $=${m(U)}+${m(a)}-${m(d)}=${m(B)}$ €; IRES $=24\%\cdot${m(B)}=${m(rd(I))}$ €.`]; },
      () => { const U = pick([500000, 1000000, 2000000]); const a = pick([40000, 80000, 100000]); const d = pick([20000, 30000, 50000]); const BI = pick([1.5, 2, 2.5]) * U;
        const ires = 0.24 * (U + a - d), irap = 0.039 * BI; const inc = (ires + irap) / U * 100;
        const g = G.mc(inc, [ires / U * 100, 24, (0.24 * U + irap) / U * 100, (ires + 0.039 * U) / U * 100], pc1);
        return ["D", r`Utile ante imposte ${t(U)} €; variazioni in aumento ${t(a)} € e in diminuzione ${t(d)} €; base IRAP (semplificata) ${t(BI)} €. IRES 24%, IRAP 3,9%. Qual è l'incidenza delle imposte sull'utile ante imposte?`, g.good, g.bad,
          r`IRES $=24\%\cdot${m(U + a - d)}=${m(rd(ires))}$; IRAP $=3{,}9\%\cdot${m(BI)}=${m(rd(irap))}$; totale $${m(rd(ires + irap))}$, cioè $${inc.toFixed(1).replace(".", "{,}")}\%$ dell'utile ante imposte.`]; },
      () => { const B = pick([1000000, 1500000, 2000000, 3000000, 4000000]); const g = mc(0.039 * B, [0.24 * B, 0.39 * B, 0.039 * B * 1.22, 0.0039 * B]);
        return ["F", r`La base imponibile IRAP (valore della produzione netto, semplificato) di un'impresa è ${t(B)} €. Quanto vale l'IRAP all'aliquota ordinaria del 3,9%?`, g.good, g.bad, r`$3{,}9\%\cdot${m(B)}=${m(rd(0.039 * B))}$ €.`]; },

      /* ---------- IVA ---------- */
      match("F", [
        ["4%", "beni di prima necessità (pane, latte, frutta)"],
        ["5%", "alcuni beni e servizi specifici"],
        ["10%", "alcuni alimenti, energia, trasporti"],
        ["22%", "tutto il resto (aliquota ordinaria)"],
      ], (d) => r`L'IVA, principale imposta indiretta, è proporzionale con aliquote differenziate. Quale aliquota si applica a: ${d}?`,
        (row) => r`IVA ${row[0]}: ${row[1]}.`),
      ["M", r`In una filiera (fornitore, produttore, distributore, consumatore), chi sopporta economicamente l'IVA?`,
        r`il consumatore finale: ogni operatore versa solo l'IVA sul valore che aggiunge e recupera quella pagata`, [r`il fornitore iniziale, che la versa per primo`, r`ogni operatore sull'intero prezzo di vendita`, r`il produttore, perché è il soggetto passivo IRES`],
        r`Nell'esempio della slide il totale versato all'Erario, 8.800 €, è il 22% del prezzo finale di 40.000 € e grava sul consumatore.`],
      () => { const A = pick([8000, 10000, 12000]), B = A + pick([10000, 15000, 20000]), C = B + pick([10000, 15000]);
        const g = mc(0.22 * (B - A), [0.22 * B, 0.22 * A, 0.22 * (C - B), 0.22 * C, 0.22 * (A + B), 0.22 * (C - A)]);
        return ["D", r`Filiera con IVA al 22%: un fornitore vende laminati a un produttore per ${t(A)} €; il produttore vende a un distributore per ${t(B)} €; il distributore vende al consumatore per ${t(C)} € (prezzi senza IVA). Quanta IVA versa all'Erario il produttore?`, g.good, g.bad,
          r`IVA a debito $22\%\cdot${m(B)}=${m(rd(0.22 * B))}$ meno IVA a credito $22\%\cdot${m(A)}=${m(rd(0.22 * A))}$: versa $${m(rd(0.22 * (B - A)))}$ €, cioè l'IVA sul valore che aggiunge.`]; },
      () => { const A = pick([8000, 10000, 12000]), B = A + pick([10000, 15000, 20000]), C = B + pick([10000, 15000]);
        const g = mc(0.22 * C, [0.22 * (A + B + C), 0.22 * (C - B), 0.22 * (C - A), C * 1.22]);
        return ["M", r`Filiera con IVA al 22%: prezzi di vendita (senza IVA) ${t(A)} € dal fornitore al produttore, ${t(B)} € dal produttore al distributore, ${t(C)} € dal distributore al consumatore finale. Quanta IVA incassa in tutto l'Erario?`, g.good, g.bad,
          r`Ognuno versa l'IVA sul valore aggiunto: $22\%\cdot${m(A)}+22\%\cdot${m(B - A)}+22\%\cdot${m(C - B)}=22\%\cdot${m(C)}=${m(rd(0.22 * C))}$ €, pagati di fatto dal consumatore finale.`]; },
      () => { const V = pick([16000, 25000, 30000, 40000]), Aq = pick([6000, 10000, 12000]); const al = pick([22, 10]);
        const g = mc((V - Aq) * al / 100, [V * al / 100, Aq * al / 100, (V + Aq) * al / 100, al === 22 ? (V - Aq) * 0.1 : (V - Aq) * 0.22]);
        return ["F", r`In un mese un'impresa vende per ${t(V)} € e acquista per ${t(Aq)} € (imponibili), tutto con IVA al ${al}%. Quanta IVA deve versare?`, g.good, g.bad,
          r`IVA da versare $=$ IVA sulle vendite $-$ IVA sugli acquisti $=${m(rd(V * al / 100))}-${m(rd(Aq * al / 100))}=${m(rd((V - Aq) * al / 100))}$ €.`]; },
    ];
  })()
});
