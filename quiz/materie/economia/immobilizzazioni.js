registerTopic("immobilizzazioni", {
  name: "Le immobilizzazioni",
  blurb: "L2 · Capitalizzazione, tipi di immobilizzazioni, ammortamento (costante, decrescente, per unità), fondo e VCN, dismissioni, svalutazioni e ripristini, R&S e avviamento, aspetti fiscali",
  questions: (() => {
    const pick = G.pick, int = G.int;
    const t = EURO.t, m = EURO.m;
    const opt = (x) => EURO.opt(x);
    const mc = (c, cands) => G.mc(c, cands, opt);
    return [
      /* ---------- natura e capitalizzazione ---------- */
      ["F", r`Quando una spesa va capitalizzata (iscritta come attività) invece di essere un costo dell'esercizio?`,
        r`quando i suoi benefici si manifestano in periodi futuri`, [r`quando supera i 10.000 €`, r`quando è pagata in contanti`, r`sempre, se riguarda la produzione`],
        r`Se i benefici si esauriscono nel periodo è un costo di competenza; se durano più periodi è un'attività immobilizzata.`],
      ["F", r`Che cos'è l'ammortamento?`,
        r`il processo con cui il costo di un'immobilizzazione viene ripartito sugli esercizi in cui produce benefici`, [r`il denaro accantonato per ricomprare il bene`, r`la perdita di valore di mercato del bene`, r`il rimborso di un mutuo`],
        r`Realizza la correlazione nel tempo tra ricavi e costi: la quota di ammortamento è il costo di competenza del periodo.`],
      ["F", r`Il carburante usato per un test motore e il banco prova su cui si fa il test sono, rispettivamente:`,
        r`un costo dell'esercizio e un'attività da capitalizzare`, [r`entrambi costi dell'esercizio`, r`entrambi attività`, r`un'attività e un costo`],
        r`Il carburante si consuma nel test; il banco prova servirà per molti anni.`],
      ["M", r`Un bene da 100 € con vita utile 5 anni (quote costanti, residuo nullo). Che differenza c'è tra capitalizzarlo e spesarlo subito?`,
        r`capitalizzandolo il CE di ogni anno riceve 20 € di ammortamento; spesandolo tutti i 100 € vanno nel CE del primo anno`, [r`nessuna differenza nel CE`, r`capitalizzandolo il costo totale diventa 120 €`, r`spesandolo il costo si ripartisce automaticamente in 5 anni`],
        r`Senza capitalizzazione un anno risulta in perdita e gli altri in utile; con la capitalizzazione il costo segue i benefici.`],
      ["M", r`Che cosa comprende il costo d'acquisto da capitalizzare (art. 2426 n. 1)?`,
        r`prezzo più oneri accessori (trasporto, installazione, collaudo) e quanto serve a rendere il bene funzionante`, [r`solo il prezzo di listino`, r`prezzo più formazione del personale`, r`prezzo più interessi del primo anno di leasing`],
        r`Stessa logica negli IAS/IFRS (IAS 16).`],
      ["M", r`Per un bene costruito internamente, che cosa si capitalizza?`,
        r`il costo di produzione: costi diretti più una quota ragionevole di costi indiretti`, [r`il prezzo di mercato del bene`, r`solo i costi delle materie`, r`niente: i beni interni non si capitalizzano`],
        r`Nel CE l'importo compare in A4 (incrementi di immobilizzazioni per lavori interni).`],
      ["M", r`La formazione degli operatori di un nuovo banco prova va capitalizzata?`,
        r`no: non serve a rendere il bene utilizzabile, è un costo del periodo`, [r`sì, fa parte degli oneri accessori`, r`sì, ma solo per metà`, r`sì, se dura più di un mese`],
        r`Nel caso PropulTech: prezzo 5.000 + opere murarie 400 + collaudo 100 = 5.500 capitalizzati; formazione 60 a CE.`],
      ["F", r`La manutenzione ordinaria e la manutenzione straordinaria di un impianto si trattano:`,
        r`l'ordinaria come costo, la straordinaria (più funzioni o vita più lunga) come capitalizzabile`, [r`entrambe come costi`, r`entrambe come capitalizzabili`, r`l'ordinaria come capitalizzabile e la straordinaria come costo`],
        r`La manutenzione ordinaria (es. filtri dell'autoclave) non migliora il bene.`],
      ["M", r`Beni di costo unitario fino a 516,46 € (es. piccoli utensili) possono essere trattati:`,
        r`come costo dell'esercizio, deducibili per intero (art. 102 TUIR)`, [r`solo come immobilizzazioni`, r`come crediti`, r`come rimanenze`],
        r`Ragioni di rilevanza e una norma fiscale specifica.`],
      ["M", r`Come si trattano i costi di ricerca e quelli di sviluppo?`,
        r`la ricerca sempre a costo; lo sviluppo è capitalizzabile se ci sono i requisiti`, [r`entrambi sempre capitalizzati`, r`entrambi sempre a costo`, r`la ricerca capitalizzata, lo sviluppo a costo`],
        r`La ricerca produce conoscenze con benefici troppo incerti; lo sviluppo applica le conoscenze a un prodotto specifico, fattibile e recuperabile.`],
      ["M", r`In termini contabili, che cosa significa "capitalizzare" un costo già registrato?`,
        r`fare una scrittura di rettifica che sposta il costo dal CE allo SP`, [r`pagarlo con il capitale sociale`, r`aumentare il capitale sociale`, r`trasformarlo in un debito`],
        r`Poi l'attività si ammortizza sulla durata dei suoi effetti.`],

      /* ---------- tipi ---------- */
      ["F", r`Quali sono le tre famiglie di immobilizzazioni nella voce B dell'attivo?`,
        r`immateriali (B.I), materiali (B.II), finanziarie (B.III)`, [r`correnti, fisse, liquide`, r`proprie, di terzi, in leasing`, r`brevetti, impianti, crediti commerciali`],
        r`Immateriali: senza consistenza fisica; materiali: beni fisici durevoli; finanziarie: investimenti finanziari durevoli.`],
      ["F", r`Quale di questi è un esempio di immobilizzazione immateriale in un'impresa aerospaziale?`,
        r`licenze di un software CAD`, [r`un'autoclave per compositi`, r`una partecipazione in una joint venture`, r`un magazzino di superleghe`],
        r`Altri esempi: sviluppo di un sensore stellare, brevetti, avviamento.`],
      ["F", r`Quale di questi è un esempio di immobilizzazione materiale?`,
        r`una clean room`, [r`un brevetto`, r`un credito finanziario a lungo termine`, r`l'avviamento`],
        r`Altri esempi: terreni, capannoni, autoclavi, banchi prova motori.`],
      ["M", r`I terreni si ammortizzano?`,
        r`no: hanno vita utile illimitata`, [r`sì, in 33 anni`, r`sì, con il metodo delle unità prodotte`, r`solo se edificabili`],
        r`Fabbricati, impianti e macchinari invece si ammortizzano.`],
      ["M", r`Come diventano costo le risorse naturali come i giacimenti?`,
        r`con l'ammortamento per esaurimento (depletion), in base a quanto si estrae`, [r`non diventano mai costo`, r`con quote costanti di 10 anni`, r`con una svalutazione unica alla fine`],
        r`Il consumo della risorsa segue l'estrazione, non il tempo.`],
      ["M", r`Come si tratta l'avviamento secondo il Codice civile/OIC e secondo IFRS e US GAAP?`,
        r`OIC: si ammortizza; IFRS e US GAAP: non si ammortizza e si sottopone a impairment test`, [r`in tutti i sistemi si ammortizza in 5 anni`, r`in nessun sistema compare in bilancio`, r`OIC: impairment test; IFRS: ammortamento`],
        r`Per l'OIC 24, se la vita utile non è stimabile, l'avviamento si ammortizza entro 10 anni.`],
      ["M", r`Secondo gli IFRS (IAS 38), come si trattano le immateriali con vita utile indefinita (es. marchi)?`,
        r`non si ammortizzano e si sottopongono a impairment test annuale`, [r`si ammortizzano in 5 anni`, r`si spesano subito`, r`si rivalutano ogni anno al valore di mercato`],
        r`Per l'OIC italiano invece le immateriali si ammortizzano sempre; se la vita non è stimabile valgono limiti di legge.`],

      /* ---------- ammortamento ---------- */
      ["F", r`Come si determina la vita utile di un'immobilizzazione?`,
        r`come il minimo tra vita fisica (deterioramento) e vita economica (obsolescenza)`, [r`come il massimo tra vita fisica ed economica`, r`sempre uguale alla vita fisica`, r`dalla durata del finanziamento usato per acquistarla`],
        r`Un banco prova potrebbe durare 20 anni ma con i nuovi motori servirà solo 10: vita utile 10 anni.`],
      ["F", r`Qual è la formula di base dell'ammortamento annuo a quote costanti?`,
        r`$\dfrac{\text{Costo storico}-\text{Valore residuo}}{\text{Vita utile}}$`, [r`$\dfrac{\text{Costo storico}+\text{Valore residuo}}{\text{Vita utile}}$`, r`$\text{Costo storico}\times\text{Vita utile}$`, r`$\dfrac{\text{Valore di mercato}}{\text{Vita utile}}$`],
        r`Gli elementi sono tre: vita utile, valore residuo, metodo. Vita e residuo sono stime.`],
      ["M", r`Perché il valore residuo si stima spesso pari a zero?`,
        r`per prudenza, perché è una stima difficile`, [r`perché la legge lo impone`, r`perché i beni a fine vita non valgono mai nulla`, r`per aumentare l'utile`],
        r`Un residuo pari a zero porta a quote più alte, quindi a un risultato più prudente.`],
      ["F", r`Che cos'è il fondo ammortamento?`,
        r`la somma degli ammortamenti accumulati fino a quel momento`, [r`il denaro messo da parte per ricomprare il bene`, r`il valore di mercato del bene`, r`il debito contratto per l'acquisto`],
        r`Non è denaro: è una rettifica del costo storico.`],
      ["F", r`Come si calcola il valore contabile netto (VCN) di un'immobilizzazione?`,
        r`costo storico meno fondo ammortamento`, [r`costo storico più fondo ammortamento`, r`valore di mercato meno debiti`, r`quota annua per vita utile`],
        r`È il costo ancora da ammortizzare. Vale sempre: costo storico = fondo + VCN.`],
      ["M", r`Perché non si ammortizza in base al consumo fisico misurato o al valore di mercato?`,
        r`misurare il consumo fisico è troppo oneroso e usare il valore di mercato viola il principio del costo: si usa un criterio indiretto, sistematico e razionale`, [r`perché la legge vieta qualsiasi stima`, r`perché il valore di mercato è sempre più alto`, r`perché il consumo fisico è sempre nullo`],
        r`Il criterio è fissato a priori (sistematico) e coerente con l'uso (razionale).`],
      ["F", r`Quali sono i tre metodi principali di ammortamento?`,
        r`quote costanti, quote decrescenti, in base alle unità prodotte`, [r`quote costanti, quote crescenti, quote casuali`, r`lineare, esponenziale, logaritmico`, r`civilistico, fiscale, finanziario`],
        r`Costanti: servizi regolari. Decrescenti: benefici maggiori all'inizio. Unità: conta l'uso, non il tempo.`],
      ["M", r`Con quale ipotesi si usa l'ammortamento a quote costanti?`,
        r`il bene cede i suoi servizi in modo regolare e continuo nel tempo`, [r`il bene è più utile nei primi anni`, r`il bene si consuma in base ai pezzi prodotti`, r`il bene non perde valore`],
        r`Il coefficiente è $1/n$: per 5 anni, il 20% l'anno.`],
      ["M", r`Con l'ammortamento a quote decrescenti, rispetto a quello lineare, il totale ammortamento sull'intera vita utile è:`,
        r`lo stesso`, [r`maggiore`, r`minore`, r`dipende dal valore di mercato`],
        r`Cambia solo la distribuzione nel tempo: quote più alte all'inizio, più basse alla fine.`],
      ["D", r`Con il metodo della "somma delle cifre degli anni" per un bene da 5.500 e vita 10 anni, quanto vale la quota dell'anno $k$?`,
        r`$5.500\times\dfrac{11-k}{55}$`, [r`$5.500\times\dfrac{k}{55}$`, r`$5.500/10$`, r`$5.500\times\dfrac{11-k}{10}$`],
        r`$55=1+2+\dots+10$: primo anno $10/55$ (1.000), ultimo $1/55$ (100).`],
      ["M", r`Per un'autocisterna di rifornimento aerei conviene ammortizzare in base a:`,
        r`i chilometri percorsi (unità di utilizzo)`, [r`il numero di dipendenti`, r`il fatturato dell'aeroporto`, r`gli anni solari, sempre`],
        r`Altre unità tipiche: ore (banchi prova), cicli di cura (autoclavi), pezzi (stampi).`],
      ["M", r`Quale metodo di ammortamento preferisce di solito il fisco e quale il bilancio civilistico?`,
        r`il fisco quello con il maggiore sgravio nei primi anni (entro i coefficienti); il civilistico quello che meglio rappresenta il consumo di utilità`, [r`entrambi impongono il metodo decrescente`, r`il fisco impone il metodo per unità prodotte`, r`il civilistico lascia libertà di cambiare metodo ogni anno`],
        r`Nella prassi si usa spesso un solo metodo, lineare, con i coefficienti fiscali.`],
      ["M", r`Scelto un metodo di ammortamento, lo si può cambiare per migliorare l'utile di un anno?`,
        r`no: per il principio di costanza il metodo va mantenuto`, [r`sì, liberamente`, r`sì, se l'utile è negativo`, r`sì, se lo decide l'assemblea`],
        r`L'ammortamento non è uno strumento per "aggiustare" l'utile.`],

      /* ---------- CE e SP ---------- */
      ["M", r`Come si registra l'ammortamento annuo in contabilità?`,
        r`quota di ammortamento a CE (in dare) e aumento del fondo ammortamento (in avere); il costo storico resta invariato`, [r`riducendo direttamente il costo storico del bene`, r`con un'uscita di cassa`, r`aumentando il patrimonio netto`],
        r`Il fondo accumula le quote; il VCN scende di una quota all'anno.`],
      ["M", r`L'ammortamento comporta un'uscita di cassa?`,
        r`no: è un costo senza esborso; l'uscita di cassa avviene all'acquisto del bene`, [r`sì, ogni anno per l'importo della quota`, r`sì, alla fine della vita utile`, r`sì, ma solo con il metodo decrescente`],
        r`Esempio PropulTech: -5.500 di cassa all'acquisto, poi 550 l'anno a CE senza movimenti di cassa.`],
      ["M", r`Quando il VCN di un bene arriva a zero (residuo nullo), che cosa succede?`,
        r`l'ammortamento si ferma, anche se il bene continua a essere usato`, [r`il bene va eliminato dal bilancio`, r`si continua ad ammortizzare a quote negative`, r`si rivaluta automaticamente`],
        r`Il costo storico e il fondo restano in contabilità finché il bene non viene ceduto o dismesso.`],
      ["D", r`Che cosa NON è l'ammortamento?`,
        r`un accantonamento di denaro per sostituire il bene`, [r`un processo sistematico e razionale di allocazione del costo`, r`una stima basata su vita utile e residuo`, r`un costo senza uscita di cassa`],
        r`Non è nemmeno la misura del valore di mercato: un bene con VCN nullo può valere molto, uno nuovo meno del suo VCN.`],

      /* ---------- dismissioni, svalutazioni, ripristini ---------- */
      ["F", r`Un bene viene venduto a un prezzo superiore al suo VCN. Che cosa si rileva?`,
        r`una plusvalenza (prezzo meno VCN), in A5 del CE`, [r`una minusvalenza in B14`, r`un ripristino di valore`, r`una rivalutazione del patrimonio netto`],
        r`Alla cessione si stornano costo storico e fondo, si rileva l'incasso e la differenza.`],
      ["F", r`Un bene viene venduto a un prezzo inferiore al suo VCN. Che cosa si rileva?`,
        r`una minusvalenza, in B14 del CE`, [r`una plusvalenza in A5`, r`una svalutazione in D19`, r`nulla`],
        r`La minusvalenza riduce l'utile (e quindi le riserve).`],
      ["M", r`Alla cessione di un'immobilizzazione, quali conti si chiudono?`,
        r`il conto del bene (costo storico) e il relativo fondo ammortamento; si rileva l'incasso e la plus o minusvalenza`, [r`solo il fondo ammortamento`, r`solo il conto cassa`, r`nessuno: il bene resta in bilancio fino a fine anno`],
        r`Esempio: costo 10.000, fondo 7.000, prezzo 5.000: plusvalenza $5.000-3.000=2.000$.`],
      ["M", r`Secondo gli IAS/IFRS (IAS 1, par. 87), si possono presentare componenti "straordinari" nel CE?`,
        r`no: lo IAS 1 vieta di qualificare componenti come straordinari, nel CE e nelle note`, [r`sì, in una sezione apposita`, r`sì, ma solo per le plusvalenze`, r`sì, se superano il 10% dei ricavi`],
        r`Nel Codice civile, dal 2016: plusvalenze in A5, minusvalenze in B14, importi eccezionali in Nota integrativa.`],
      ["M", r`Come si definisce il valore recuperabile nell'impairment test (IAS 36)?`,
        r`il maggiore tra fair value netto dei costi di vendita e valore d'uso (flussi futuri attualizzati)`, [r`il minore tra fair value e valore d'uso`, r`il costo storico`, r`il VCN`],
        r`Se il valore recuperabile è inferiore al VCN si svaluta fino al valore recuperabile.`],
      ["M", r`Quando è obbligatoria la svalutazione di un'immobilizzazione secondo l'OIC 9?`,
        r`quando la perdita di valore è durevole`, [r`ogni volta che il valore di mercato scende anche per un giorno`, r`mai: è facoltativa`, r`solo a fine vita utile`],
        r`La svalutazione va a CE in B10c; poi si ammortizza il nuovo VCN sulla vita residua.`],
      ["M", r`Dopo una svalutazione, come si calcolano gli ammortamenti successivi?`,
        r`sul nuovo VCN, ripartito sulla vita utile residua (invariata)`, [r`sul costo storico originale`, r`non si ammortizza più`, r`sul valore di mercato aggiornato ogni anno`],
        r`PropulTech: VCN 3.300 svalutato a 2.100 a fine anno 4; nuova quota $2.100/6=350$.`],
      ["M", r`Quando i motivi di una svalutazione vengono meno, che cosa si fa?`,
        r`si ripristina il valore, ma al massimo fino al valore che il bene avrebbe avuto senza la svalutazione`, [r`si rivaluta il bene al valore di mercato, senza limiti`, r`non si fa nulla`, r`si rivaluta il bene al costo storico`],
        r`È un ripristino, non una rivalutazione: possibile solo dopo una svalutazione. Il ripristino va a CE in A5.`],
      ["M", r`L'avviamento svalutato si può ripristinare?`,
        r`no: è l'eccezione alla regola dei ripristini`, [r`sì, come ogni immobilizzazione`, r`sì, ma solo con gli IFRS`, r`sì, entro 5 anni`],
        r`Una volta svalutato, l'avviamento non torna al valore precedente.`],
      ["D", r`Quando si possono rivalutare le immobilizzazioni oltre il costo storico?`,
        r`solo per leggi speciali (Codice civile) o con il modello della rideterminazione del valore (IAS 16)`, [r`sempre, se il valore di mercato sale`, r`mai, in nessun caso`, r`ogni 5 anni, obbligatoriamente`],
        r`Il principio generale è quello del costo.`],

      /* ---------- immateriali e avviamento ---------- */
      ["M", r`Le migliorie su beni di terzi (es. impianti in un hangar in affitto):`,
        r`sono capitalizzabili e si ammortizzano sulla durata del contratto`, [r`sono sempre costi dell'esercizio`, r`si ammortizzano in 50 anni`, r`appartengono al proprietario dell'hangar e non compaiono nel bilancio`],
        r`La loro utilità dura quanto il diritto di usare il bene.`],
      ["M", r`In quanti anni si ammortizzano i costi di sviluppo capitalizzati se la vita utile non è stimabile (art. 2426 n. 5)?`,
        r`entro 5 anni`, [r`entro 10 anni`, r`entro 1 anno`, r`non si ammortizzano`],
        r`Per l'avviamento invece il limite (OIC 24) è di 10 anni.`],
      ["M", r`Quali sono le condizioni tipiche per capitalizzare i costi di sviluppo?`,
        r`progetto definito con costi misurabili, fattibilità tecnica dimostrata, risorse per completarlo, costi recuperabili con ricavi futuri`, [r`basta che il progetto sia innovativo`, r`basta che il costo superi 516,46 €`, r`basta l'approvazione del collegio sindacale`],
        r`Senza questi requisiti i costi vanno a CE.`],
      ["D", r`Quale vincolo a tutela dei creditori riguarda i costi di sviluppo capitalizzati?`,
        r`finché non sono del tutto ammortizzati, si possono distribuire dividendi solo se le riserve disponibili coprono l'importo non ammortizzato`, [r`non si possono capitalizzare oltre 1 milione di euro`, r`vanno sempre svalutati al primo anno`, r`non si possono vendere`],
        r`È previsto dall'art. 2426 n. 5 c.c.`],
      ["M", r`Per uno star tracker per piccoli satelliti, dove vanno la ricerca sui sensori e lo sviluppo del modello di volo?`,
        r`la ricerca a CE; lo sviluppo nell'attivo B.I.2, se ci sono i requisiti`, [r`entrambi in B.I.2`, r`entrambi a CE, sempre`, r`la ricerca in B.II, lo sviluppo a CE`],
        r`Ricerca = nuove conoscenze, sempre a costo; sviluppo = applicazione a un prodotto specifico.`],
      ["F", r`Come si definisce l'avviamento (goodwill)?`,
        r`prezzo pagato per un'azienda meno il fair value delle attività nette acquisite`, [r`il valore dei brevetti dell'impresa`, r`il valore di mercato delle azioni`, r`il patrimonio netto contabile`],
        r`Esprime la capacità di produrre redditi superiori al normale: clienti, know-how, certificazioni.`],
      ["M", r`Un'impresa può iscrivere in bilancio l'avviamento che ha generato internamente negli anni?`,
        r`no: l'avviamento si iscrive solo se nasce da un'acquisizione (acquisto d'azienda, fusione)`, [r`sì, se un perito lo stima`, r`sì, se l'impresa è quotata`, r`sì, nella Nota integrativa come attività`],
        r`Solo un prezzo effettivamente pagato rende l'avviamento misurabile.`],
      ["D", r`A acquista l'azienda B pagandola 1.800 €; le attività di B valgono 1.000 € e le sue passività 550 € (valori contabili pari al fair value). Quanto vale l'avviamento?`,
        r`1.350 €`, [r`800 €`, r`1.800 €`, r`450 €`],
        r`Attività nette $=1.000-550=450$ €; avviamento $=1.800-450=1.350$ €.`],
      ["D", r`Dopo l'acquisto dell'azienda B (prezzo 1.800 €, avviamento 1.350 €), che cosa succede al patrimonio netto di A?`,
        r`non cambia: A ha scambiato cassa con un insieme di attività e passività`, [r`aumenta di 1.350 €`, r`diminuisce di 1.800 €`, r`aumenta di 450 €`],
        r`Le attività di A crescono di 550 (acquisite più avviamento meno cassa pagata) quanto le passività assunte.`],

      /* ---------- fisco ed esercizi ---------- */
      ["M", r`Perché il reddito imponibile (TUIR) è di norma diverso dall'utile di bilancio?`,
        r`perché il fisco ha fini propri (gettito) e regole proprie, per esempio coefficienti massimi di ammortamento`, [r`perché il fisco usa i valori di mercato`, r`perché il fisco non considera i ricavi`, r`perché il bilancio non comprende le imposte`],
        r`Le imprese scelgono, quando possibile, le norme che fanno risparmiare imposte.`],
      ["M", r`Che cosa prevede la norma fiscale sui coefficienti di ammortamento (D.M. 31/12/1988) per il primo esercizio?`,
        r`i coefficienti massimi sono ridotti a metà`, [r`si ammortizza il doppio`, r`non si ammortizza nulla`, r`si ammortizza tutto il bene`],
        r`Tiene conto del fatto che il bene è usato solo per una parte del primo anno.`],
      ["D", r`AeroComp acquista un'autoclave: prezzo 1.200, trasporto e installazione 80, qualifica del processo 40, manutenzione ordinaria del primo anno 15 (€/000). Quanto si capitalizza?`,
        r`1.320 €/000`, [r`1.335 €/000`, r`1.200 €/000`, r`1.280 €/000`],
        r`Prezzo più oneri per renderla funzionante: $1.200+80+40=1.320$. La manutenzione ordinaria (15) è un costo in B7.`],
      ["D", r`L'autoclave di AeroComp costa 1.320 €/000, ha valore residuo 120 e vita utile 8 anni. A fine anno 5 viene venduta a 500. Che cosa si rileva?`,
        r`una minusvalenza di 70 €/000 in B14`, [r`una plusvalenza di 70 €/000 in A5`, r`una minusvalenza di 820 €/000`, r`nessuna differenza`],
        r`Quota $(1.320-120)/8=150$; VCN dopo 5 anni $1.320-750=570$; $500-570=-70$.`],
      ["D", r`OrbitaTech spende 1.200 €/000 di R&S: ricerca 300, sviluppo capitalizzabile 900 (5 anni, lineare). Quanti costi vanno a CE nell'anno 1 se si capitalizza lo sviluppo?`,
        r`480 €/000`, [r`1.200 €/000`, r`300 €/000`, r`180 €/000`],
        r`Ricerca 300 più ammortamento dello sviluppo $900/5=180$: totale 480. Senza capitalizzazione andrebbero a CE 1.200.`],
      ["D", r`Nello stesso caso (sviluppo 900 capitalizzato in 5 anni), qual è l'effetto complessivo sul risultato operativo nei 5 anni rispetto a spesare tutto subito?`,
        r`nullo: +720 nell'anno 1 e -180 in ciascuno degli anni 2–5`, [r`+720 in totale`, r`-900 in totale`, r`+900 in totale`],
        r`Cambia la distribuzione nel tempo, non il totale: $720-4\times180=0$.`],

      ["F", r`In quale voce del CE va l'ammortamento delle immobilizzazioni materiali e in quale quello delle immateriali?`,
        r`B10b per le materiali, B10a per le immateriali`, [r`B6 per entrambe`, r`D19 per entrambe`, r`B10a per le materiali, B10b per le immateriali`],
        r`B10c accoglie le altre svalutazioni delle immobilizzazioni, B10d la svalutazione dei crediti.`],
      ["M", r`Che cosa significa che il costo d'acquisto di un'immobilizzazione "resta nelle attività in proporzione ai benefici futuri"?`,
        r`ogni anno passa a CE la quota consumata; nello SP resta la parte di costo legata ai benefici ancora da ottenere (il VCN)`, [r`il bene resta nell'attivo al costo pieno fino alla vendita`, r`il bene si rivaluta ogni anno`, r`il costo resta nello SP solo se il bene è assicurato`],
        r`È la logica dell'ammortamento come allocazione del costo nel tempo.`],
      ["D", r`Banco prova PropulTech: costo 5.500 €/000, vita 10 anni, residuo nullo, quote costanti. Quanto vale il VCN a fine anno 3?`,
        r`3.850 €/000`, [r`4.400 €/000`, r`1.650 €/000`, r`3.300 €/000`],
        r`Quota 550; fondo dopo 3 anni 1.650; VCN $5.500-1.650=3.850$.`],
      ["D", r`Lo stesso banco prova (5.500, 10 anni) con quote decrescenti (somma delle cifre): quota e VCN dopo il primo anno?`,
        r`quota 1.000, VCN 4.500 (€/000)`, [r`quota 550, VCN 4.950 (€/000)`, r`quota 1.100, VCN 4.400 (€/000)`, r`quota 500, VCN 5.000 (€/000)`],
        r`$5.500\times10/55=1.000$: il VCN scende più in fretta che con il lineare.`],
      ["M", r`Con le quote decrescenti, rispetto alle quote costanti, che effetto si ha sui CE dei diversi anni?`,
        r`CE più penalizzati nei primi anni e più leggeri negli ultimi`, [r`CE più leggeri nei primi anni`, r`nessun effetto sui CE`, r`CE uguali ma SP diversi`],
        r`Il totale ammortizzato è lo stesso; cambia la distribuzione.`],
      ["D", r`PropulTech a fine anno 4 ha VCN 3.300 e valore recuperabile 2.100 (€/000). Quali costi legati al banco prova vanno a CE nell'anno 4?`,
        r`550 di ammortamento più 1.200 di svalutazione`, [r`solo 550 di ammortamento`, r`solo 1.200 di svalutazione`, r`3.300 di svalutazione`],
        r`Svalutazione $3.300-2.100=1.200$ in B10c, oltre alla quota ordinaria. Dall'anno 5 la quota diventa $2.100/6=350$.`],
      ["D", r`PropulTech, fine anno 6: VCN svalutato 1.400, VCN senza svalutazione 2.200, nuovo valore recuperabile 2.500 (€/000). Di quanto si ripristina?`,
        r`800, fino al tetto di 2.200`, [r`1.100, fino a 2.500`, r`300`, r`nulla: i ripristini non sono ammessi`],
        r`Il ripristino non può superare il valore senza svalutazione: $2.200-1.400=800$ in A5. Poi si torna al piano originario, 550 l'anno.`],
      ["M", r`Quando si fa l'impairment test su un'immobilizzazione secondo lo IAS 36?`,
        r`quando ci sono segnali di una possibile perdita di valore (e ogni anno per avviamento e immateriali a vita indefinita)`, [r`solo alla vendita del bene`, r`ogni mese, per tutti i beni`, r`mai, se si usa l'ammortamento lineare`],
        r`Se il valore recuperabile risulta inferiore al VCN, si svaluta.`],
      ["M", r`Un banco prova completamente ammortizzato (VCN = 0) è ancora usato e potrebbe essere venduto a buon prezzo. Che cosa insegna?`,
        r`il VCN non è il valore di mercato: l'ammortamento alloca il costo, non valuta il bene`, [r`che il bilancio è sbagliato`, r`che il bene va rivalutato subito`, r`che l'ammortamento era troppo basso`],
        r`Allo stesso modo un impianto nuovo può valere sul mercato meno del suo VCN.`],
      ["F", r`Quale principio contabile internazionale riguarda immobili, impianti e macchinari?`,
        r`IAS 16`, [r`IAS 38`, r`IAS 36`, r`IFRS 3`],
        r`IAS 38: attività immateriali; IAS 36: riduzione di valore (impairment); IFRS 3: aggregazioni aziendali.`],
      ["D", r`L'autoclave di AeroComp (costo capitalizzato 1.320, residuo 120, vita 8 anni, €/000): quanto vale il VCN a fine anno 3?`,
        r`870 €/000`, [r`1.170 €/000`, r`990 €/000`, r`450 €/000`],
        r`Quota $(1.320-120)/8=150$; VCN $1.320-3\times150=870$.`],
      ["M", r`Le immobilizzazioni immateriali a vita definita (es. brevetti, licenze a tempo) come si ammortizzano tipicamente?`,
        r`con il metodo lineare se il consumo non è chiaro, spesso riducendo direttamente il valore senza un fondo`, [r`non si ammortizzano`, r`sempre per unità prodotte`, r`solo con quote decrescenti`],
        r`Si ammortizzano sulla vita utile, cioè la durata del diritto o dei benefici.`],
      () => { const c = pick([2000, 5500, 11000]), k = int(2, 6); const lin = c - k * c / 10; let f = 0; for (let j = 1; j <= k; j++) f += c * (11 - j) / 55; const dec = c - f;
        const g = mc(lin - dec, [lin, dec, 0, (lin - dec) / 2]);
        return ["D", r`Bene da ${t(c)} €, vita 10 anni, residuo nullo. A fine anno ${k}, di quanto il VCN con quote costanti supera quello con quote decrescenti (somma delle cifre)?`, g.good, g.bad,
          r`Lineare: $${m(lin)}$; decrescente: $${m(dec)}$; differenza $${m(lin - dec)}$ €.`]; },
      () => { const c = pick([40000, 30000, 60000]), pct = pick([25, 40, 50, 60]), pr = pick([20000, 24000, 30000]); const f = c * pct / 100; const d = pr - (c - f);
        const g = mc(pr * 1.22, [pr, pr * 0.22, (c - f) * 1.22, pr + d]);
        return ["M", r`Un automezzo da ${t(c)} €, ammortizzato al ${pct}%, è venduto a ${t(pr)} € + IVA 22% con bonifico. Quanto entra in banca?`, g.good, g.bad,
          r`In banca entra il prezzo più l'IVA: $${m(pr)}\times1{,}22=${m(pr * 1.22)}$ €. La plus o minusvalenza (${t(d)} €) si calcola sul prezzo senza IVA.`]; },

      /* ---------- GENERATE ---------- */
      () => { const p = pick([5000, 1200, 3000, 8000]), tr = pick([80, 200, 400]), col = pick([40, 100, 150]), form = pick([15, 60, 90]);
        const g = mc(p + tr + col, [p, p + tr + col + form, p + tr, p + form]);
        return ["M", r`Un impianto ha prezzo ${t(p)}, trasporto e installazione ${t(tr)}, collaudo ${t(col)}, formazione degli operatori ${t(form)} (€/000). Quanto si capitalizza (in €/000)?`, g.good, g.bad,
          r`$${m(p)}+${m(tr)}+${m(col)}=${m(p + tr + col)}$; la formazione (${t(form)}) è un costo del periodo.`]; },
      () => { const c = pick([20000, 40000, 5500, 1320, 100000]), res = pick([0, 0, 120, 2000]), n = pick([4, 5, 8, 10]); if (res >= c) return ["F", r`Bene da 20.000 €, 5 anni, residuo 0. Quota annua?`, r`4.000 €`, [r`5.000 €`, r`20.000 €`, r`2.000 €`], r`$20.000/5=4.000$.`];
        const q = (c - res) / n;
        const g = mc(q, [c / n, (c + res) / n, q * 2, c - q]);
        return ["F", r`Un bene costa ${t(c)} €, ha valore residuo ${t(res)} € e vita utile ${n} anni. Qual è la quota di ammortamento annua a quote costanti?`, g.good, g.bad,
          r`$(${m(c)}-${m(res)})/${n}=${m(q)}$ €.`]; },
      () => { const c = pick([20000, 40000, 50000, 5500]), n = pick([5, 8, 10]), k = int(1, n - 1); const q = c / n; const vcn = c - k * q;
        const g = mc(vcn, [k * q, c - (k + 1) * q, c - q, vcn / 2]);
        return ["M", r`Un bene da ${t(c)} € (residuo nullo, ${n} anni, quote costanti). Quanto vale il VCN alla fine dell'anno ${k}?`, g.good, g.bad,
          r`Fondo $=${k}\times${m(q)}=${m(k * q)}$; VCN $=${m(c)}-${m(k * q)}=${m(vcn)}$ €.`]; },
      () => { const c = pick([20000, 40000, 5500, 12000]), n = pick([5, 8, 10]), k = int(1, n - 1); const fondo = k * c / n;
        const g = mc(fondo, [c - fondo, c / n, fondo + c / n, c]);
        return ["F", r`Un bene da ${t(c)} € (residuo nullo) si ammortizza in ${n} anni a quote costanti. Quanto vale il fondo ammortamento dopo ${k} anni?`, g.good, g.bad,
          r`$${k}\times${m(c / n)}=${m(fondo)}$ €. Costo storico = fondo + VCN.`]; },
      () => { const n = pick([4, 5, 8, 10, 20]);
        const g = G.mc(100 / n, [n, 100 / (n + 1), 200 / n, 100 - 100 / n], (x) => "$" + G.n(x, 3) + r`\%$`);
        return ["F", r`Qual è il coefficiente di ammortamento annuo a quote costanti per un bene con vita utile ${n} anni?`, g.good, g.bad, r`$1/${n}=${G.n(100 / n, 3)}\%$ l'anno.`]; },
      () => { const coef = pick([5, 10, 12.5, 20, 25]);
        const fmt = (x) => "$" + G.n(x, 3) + r`$ anni`;
        const g = G.mc(100 / coef, [coef, 100 / coef / 2, 100 / coef + 2, coef / 2], fmt);
        return ["F", r`Un bene si ammortizza con coefficiente costante del ${G.n(coef, 3)}% l'anno. Qual è la sua vita utile?`, g.good, g.bad, r`$100\%/${G.n(coef, 3)}\%=${G.n(100 / coef, 3)}$ anni.`]; },
      () => { const fis = pick([15, 20, 25, 30]), eco = pick([8, 10, 12, 18]);
        const fmt = (x) => "$" + x + r`$ anni`;
        const g = G.mc(Math.min(fis, eco), [Math.max(fis, eco), (fis + eco) / 2, fis + eco, Math.abs(fis - eco) || 1], fmt);
        return ["F", r`Un banco prova ha vita fisica stimata ${fis} anni, ma diventerà obsoleto dopo ${eco} anni. Qual è la vita utile da usare?`, g.good, g.bad,
          r`Vita utile = min(vita fisica, vita economica) = ${Math.min(fis, eco)} anni.`]; },
      () => { const P = pick([150000, 120000, 200000]), R = pick([25000, 20000, 0]), U = pick([250000, 200000, 400000]), y = pick([40000, 30000, 60000]); const cu = (P - R) / U; const q = y * cu;
        const g = mc(q, [y * P / U, (P - R) / 5, q * 2, y * cu / 2]);
        return ["M", r`Un'autocisterna costa ${t(P)} €, ha valore di recupero ${t(R)} € e una vita utile di ${t(U)} km. Nel primo anno percorre ${t(y)} km. Quanto vale l'ammortamento per unità prodotte?`, g.good, g.bad,
          r`Costo unitario $(${m(P)}-${m(R)})/${m(U)}=${m(cu, 2)}$ €/km; quota $${m(y)}\times${m(cu, 2)}=${m(q)}$ €.`]; },
      () => { const c = pick([5500, 2200, 11000, 1100]), k = int(1, 10); const q = c * (11 - k) / 55;
        const g = mc(q, [c / 10, c * k / 55, c * (11 - k) / 10, c * (10 - k) / 55]);
        return ["D", r`Un bene da ${t(c)} € con vita 10 anni si ammortizza con il metodo della somma delle cifre degli anni. Qual è la quota dell'anno ${k}?`, g.good, g.bad,
          r`Quota $=${m(c)}\times\dfrac{11-${k}}{55}=${m(q)}$ €.`]; },
      () => { const c = pick([5500, 1100, 2200]), k = int(1, 9); let f = 0; for (let j = 1; j <= k; j++) f += c * (11 - j) / 55; const vcn = c - f;
        const g = mc(vcn, [c - k * c / 10, f, c - c * (11 - k) / 55, vcn / 2]);
        return ["D", r`Un bene da ${t(c)} € con vita 10 anni si ammortizza a quote decrescenti (somma delle cifre degli anni). Qual è il VCN a fine anno ${k}?`, g.good, g.bad,
          r`Quote $${m(c)}\times(10+9+\dots)/55$; fondo dopo ${k} anni $=${m(f)}$; VCN $=${m(vcn)}$ € (con il lineare sarebbe ${t(c - k * c / 10)} €).`]; },
      () => { const c = pick([10000, 40000, 50000]), fp = pick([30, 40, 60, 70]), pr = pick([2000, 5000, 15000, 30000, 25000]); const f = c * fp / 100, vcn = c - f, d = pr - vcn;
        const g = mc(Math.abs(d), [Math.abs(pr - c), f, vcn, Math.abs(d) * 2]);
        const kind = d > 0 ? "plusvalenza (A5)" : d < 0 ? "minusvalenza (B14)" : "nessuna differenza";
        return ["M", r`Un bene con costo storico ${t(c)} € e fondo ammortamento ${t(f)} € viene venduto a ${t(pr)} €. Di quanto è la ${d >= 0 ? "plusvalenza" : "minusvalenza"}?`, g.good, g.bad,
          r`VCN $=${m(c)}-${m(f)}=${m(vcn)}$; prezzo meno VCN $=${m(d)}$ €: ${kind}.`]; },
      () => { const c = pick([10000, 40000]), f = pick([4000, 7000, 16000]), pr = pick([3000, 5000, 30000]); const vcn = c - f; const d = pr - vcn;
        const right = d > 0 ? r`plusvalenza in A5` : d < 0 ? r`minusvalenza in B14` : r`nessuna plus o minusvalenza`;
        const all = [r`plusvalenza in A5`, r`minusvalenza in B14`, r`svalutazione in D19`, r`ripristino di valore in A5`, r`nessuna plus o minusvalenza`];
        return ["F", r`Un bene (costo ${t(c)} €, fondo ${t(f)} €) viene ceduto a ${t(pr)} €. Che cosa si rileva nel CE?`, right, all.filter((x) => x !== right).slice(0, 3),
          r`VCN ${t(vcn)} €; prezzo meno VCN = ${t(d)} €.`]; },
      () => { const c = pick([5500, 10000, 20000]), n = 10, k = pick([3, 4, 5]), rec = pick([0.4, 0.5, 0.6]); const vcn = c - k * c / n; const vr = Math.round(vcn * rec / 100) * 100;
        const g = mc(vcn - vr, [vr, c - vr, vcn, (vcn - vr) / 2]);
        return ["M", r`Un bene da ${t(c)} € (10 anni, lineare, residuo 0) a fine anno ${k} ha valore recuperabile ${t(vr)} € per una perdita durevole. Di quanto si svaluta?`, g.good, g.bad,
          r`VCN $=${m(vcn)}$; svalutazione $=${m(vcn)}-${m(vr)}=${m(vcn - vr)}$ €, in B10c.`]; },
      () => { const vr = pick([2100, 3000, 4200]), left = pick([4, 5, 6, 7]);
        const g = mc(vr / left, [vr / 10, vr / (left + 1), vr, vr / left * 2]);
        return ["M", r`Dopo una svalutazione il VCN di un impianto è ${t(vr)} € e restano ${left} anni di vita utile. Quanto vale la nuova quota annua?`, g.good, g.bad,
          r`Si ammortizza il nuovo VCN sulla vita residua: $${m(vr)}/${left}=${m(vr / left)}$ €.`]; },
      () => { const senza = pick([2200, 3000, 4000]), sval = pick([1400, 1800, 2500]), rec = pick([2500, 3500, 4500, 2000]); if (sval >= senza) return ["M", r`VCN svalutato 1.400, VCN senza svalutazione 2.200, nuovo valore recuperabile 2.500. Ripristino?`, r`800 €`, [r`1.100 €`, r`300 €`, r`2.500 €`], r`Limite 2.200: ripristino $2.200-1.400=800$.`];
        const target = Math.min(rec, senza); const rip = Math.max(0, target - sval);
        const g = mc(rip, [rec - sval, senza - sval === rip ? rec : senza - sval, rec, 0 === rip ? 100 : 0]);
        return ["D", r`Il VCN svalutato di un bene è ${t(sval)} €; senza la svalutazione sarebbe ${t(senza)} €. Il nuovo valore recuperabile è ${t(rec)} €. Di quanto si ripristina?`, g.good, g.bad,
          r`Tetto: il valore senza svalutazione (${t(senza)}). Si ripristina fino a $\min(${m(rec)},${m(senza)})=${m(target)}$: $${m(rip)}$ € in A5.`]; },
      () => { const price = pick([1800, 2500, 3000, 5000]), att = pick([1000, 1500, 2000]), pas = pick([550, 600, 800]); const an = att - pas; const gw = price - an;
        const g = mc(gw, [price - att, price, an, price - pas]);
        return ["M", r`Un'impresa ne acquista un'altra pagandola ${t(price)} €. Le attività acquisite valgono (fair value) ${t(att)} € e le passività ${t(pas)} €. Quanto vale l'avviamento?`, g.good, g.bad,
          r`Attività nette $=${m(att)}-${m(pas)}=${m(an)}$; avviamento $=${m(price)}-${m(an)}=${m(gw)}$ €.`]; },
      () => { const ric = pick([200, 300, 400]), svi = pick([500, 900, 1000]), n = 5;
        const g = mc(ric + svi / n, [ric + svi, svi / n, ric, ric + svi / 10]);
        return ["M", r`In un anno un'impresa spende ${t(ric)} di ricerca e ${t(svi)} di sviluppo capitalizzabile (5 anni, lineare), in €/000. Quanti costi di R&S vanno a CE nel primo anno?`, g.good, g.bad,
          r`Ricerca tutta a costo (${t(ric)}) più ammortamento dello sviluppo $${m(svi)}/5=${m(svi / 5)}$: $${m(ric + svi / 5)}$.`]; },
      () => { const svi = pick([500, 900, 1000, 1500]), k = int(1, 4);
        const g = mc(svi - k * svi / 5, [svi - (k + 1) * svi / 5, k * svi / 5, svi, svi / 5]);
        return ["M", r`Costi di sviluppo capitalizzati per ${t(svi)} €/000, ammortizzati in 5 anni a quote costanti. Quanto vale il VCN a fine anno ${k}?`, g.good, g.bad, r`$${m(svi)}-${k}\times${m(svi / 5)}=${m(svi - k * svi / 5)}$ €/000.`]; },
      () => { const c = pick([10000, 20000, 50000]), coef = pick([10, 12.5, 20]);
        const g = mc(c * coef / 100 / 2, [c * coef / 100, c * coef / 100 * 2, c / 2, 0]);
        return ["M", r`Fiscalmente, per un bene da ${t(c)} € con coefficiente massimo del ${G.n(coef, 3)}%, quanto si può dedurre come ammortamento nel primo esercizio?`, g.good, g.bad,
          r`Nel primo esercizio il coefficiente è ridotto a metà: $${m(c)}\times${G.n(coef, 3)}\%/2=${m(c * coef / 200)}$ €.`]; },
      () => { const c = pick([5000, 10000, 20000]), n = 5, k = int(1, 4);
        const right = r`costo storico ${t(c)} €, fondo ${t(k * c / n)} €, VCN ${t(c - k * c / n)} €`;
        const bad = [r`costo storico ${t(c - k * c / n)} €, fondo ${t(k * c / n)} €, VCN ${t(c - k * c / n)} €`, r`costo storico ${t(c)} €, fondo ${t(k * c / n)} €, VCN ${t(c)} €`, r`costo storico ${t(c)} €, fondo ${t(c - k * c / n)} €, VCN ${t(k * c / n)} €`];
        return ["M", r`Un bene da ${t(c)} € (5 anni, quote costanti, residuo nullo): che cosa mostra la contabilità a fine anno ${k}?`, right, bad,
          r`Il costo storico resta invariato; il fondo accumula ${k} quote da ${t(c / n)} €; VCN = costo meno fondo.`]; },
      () => { const anni = pick([10, 8, 5]), c = pick([5500, 4000, 2000]); const lin = c / anni, dec1 = c * anni / (anni * (anni + 1) / 2);
        const g = mc(dec1 - lin, [dec1, lin, 0, (dec1 - lin) * 2]);
        return ["D", r`Bene da ${t(c)} €, vita ${anni} anni, residuo nullo. Di quanto la quota del primo anno con la somma delle cifre degli anni supera quella lineare?`, g.good, g.bad,
          r`Lineare $${m(lin)}$; decrescente primo anno $${m(c)}\times${anni}/${anni * (anni + 1) / 2}=${m(dec1)}$; differenza $${m(dec1 - lin)}$ €.`]; },
    ];
  })()
});
