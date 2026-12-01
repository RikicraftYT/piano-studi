registerTopic("digitali", {
  name: "Circuiti digitali e memorie",
  blurb: "Cap. 11-12 · Livelli logici e margini di rumore, inverter a MOS e CMOS, porte logiche con interruttori, algebra di Boole e De Morgan, Karnaugh, latch SR e flip-flop D; memorie: classificazione, organizzazione, ROM, EPROM/E$^2$PROM/Flash a gate flottante, SRAM, DRAM",
  questions: (() => {
    const n = G.n, u = G.u, int = G.int, pick = G.pick, rnd = G.rnd;
    const mcx = (c, cands, fmt) => G.mc(c, cands.concat(Number.isInteger(c) && Math.abs(c) <= 40 ? [c + 1, c - 1, c + 2, c * 2, c + 3] : [c * 2, c / 2, c * 3, c / 3, c * 1.5, c * 10]), fmt);
    const F = (unit) => (x) => "$" + u(x, unit) + "$";
    const V = F(r`\text{V}`), ns = F(r`\text{ns}`);
    const num = (x) => "$" + x + "$";
    const pick4 = (good, cands) => { const seen = new Set([good]); const bad = []; for (const c of cands) { if (!seen.has(c)) { seen.add(c); bad.push(c); } if (bad.length === 3) break; } return bad; };
    const bytes = (b) => { const e = Math.log2(b); const un = e >= 30 ? [30, "GiB"] : e >= 20 ? [20, "MiB"] : e >= 10 ? [10, "KiB"] : [0, "byte"]; return "$" + 2 ** (e - un[0]) + r`\ \text{` + un[1] + "}$"; };
    return [
      /* ---------- livelli logici ---------- */
      ["F", r`Come sono rappresentati fisicamente i valori logici 0 e 1 in un circuito digitale?`,
        r`da due intervalli di tensione: una tensione "alta" (vicina all'alimentazione) vale 1, una "bassa" (vicina a $0\ \text{V}$) vale 0`, [r`da due valori di corrente esatti, $0$ e $1\ \text{A}$`, r`dalla frequenza del segnale`, r`dal verso della corrente nel filo`],
        r`Non servono valori esatti: basta che la tensione cada nell'intervallo giusto.`],
      ["F", r`Come funziona l'inverter con un MOS e un resistore di carico $R_L$ verso $V_{AL}$?`,
        r`ingresso basso: MOS spento e uscita tirata su a $V_{AL}$; ingresso alto: MOS acceso che porta l'uscita vicino a zero`, [r`ingresso basso: MOS acceso e uscita a zero; ingresso alto: MOS spento e uscita alta`, r`l'uscita copia l'ingresso`, r`il MOS lavora sempre in saturazione come amplificatore`],
        r`È il MOS usato come interruttore: con $v_{in}<V_{TH}$ in $R_L$ non passa corrente.`],
      ["M", r`Che cosa indica $V_{IL,max}$?`,
        r`la tensione di ingresso più alta che viene ancora letta come 0`, [r`la tensione di ingresso più bassa che viene già letta come 1`, r`la tensione più alta che una porta può dare in uscita quando vuole dare 0`, r`la tensione più bassa che una porta dà in uscita quando vuole dare 1`],
        r`Le soglie di ingresso si prendono nei punti in cui la caratteristica ha pendenza $-1$.`],
      ["M", r`Che cosa indica $V_{IH,min}$?`,
        r`la tensione di ingresso più bassa che viene già letta come 1`, [r`la tensione di ingresso più alta che viene ancora letta come 0`, r`la tensione più bassa che una porta dà in uscita quando vuole dare 1`, r`la tensione massima di alimentazione`],
        r`Sopra $V_{IH,min}$ l'ingresso è sicuramente un 1.`],
      ["M", r`Che cosa indica $V_{OL,max}$?`,
        r`la tensione più alta che la porta può dare in uscita quando vuole dare 0`, [r`la tensione di ingresso più alta letta come 0`, r`la tensione più bassa che la porta dà in uscita quando vuole dare 1`, r`la tensione minima di alimentazione`],
        r`È ciò che la porta "garantisce" per il livello basso.`],
      ["M", r`Che cosa indica $V_{OH,min}$?`,
        r`la tensione più bassa che la porta può dare in uscita quando vuole dare 1`, [r`la tensione più alta che la porta dà in uscita quando vuole dare 0`, r`la tensione di ingresso più bassa letta come 1`, r`la tensione di soglia del MOS`],
        r`È ciò che la porta "garantisce" per il livello alto.`],
      ["F", r`Che cos'è la fascia vietata di un ingresso logico?`,
        r`l'intervallo tra $V_{IL,max}$ e $V_{IH,min}$: tensioni che non sono né 0 né 1`, [r`l'intervallo sopra la tensione di alimentazione`, r`l'intervallo tra $V_{OL,max}$ e $V_{IL,max}$`, r`le tensioni negative`],
        r`Il segnale ci passa solo durante le transizioni, e in quegli istanti l'informazione non è valida.`],
      ["M", r`Perché due porte collegate in cascata si capiscano sempre, che condizioni devono valere?`,
        r`$V_{OH,min}>V_{IH,min}$ e $V_{OL,max}<V_{IL,max}$`, [r`$V_{OH,min}<V_{IH,min}$ e $V_{OL,max}>V_{IL,max}$`, r`$V_{OH,min}=V_{OL,max}$`, r`$V_{IH,min}<V_{IL,max}$`],
        r`Ciò che la prima garantisce deve stare dentro ciò che la seconda accetta.`],
      ["F", r`Come si definiscono i margini di rumore?`,
        r`$NM_H=V_{OH,min}-V_{IH,min}$ e $NM_L=V_{IL,max}-V_{OL,max}$`, [r`$NM_H=V_{IH,min}-V_{OH,min}$ e $NM_L=V_{OL,max}-V_{IL,max}$`, r`$NM_H=V_{OH,min}-V_{OL,max}$ e $NM_L=V_{IH,min}-V_{IL,max}$`, r`$NM_H=V_{AL}-V_{IH,min}$ e $NM_L=V_{IL,max}$`],
        r`È lo spazio che avanza tra ciò che una porta garantisce e ciò che la successiva accetta.`],
      ["M", r`Che significato pratico ha il margine di rumore?`,
        r`è il disturbo più grande che si può sommare al segnale lungo il filo senza che la porta successiva sbagli`, [r`è la massima frequenza di funzionamento`, r`è la potenza consumata a riposo`, r`è il ritardo tra ingresso e uscita`],
        r`Margini grandi significano un circuito robusto.`],
      ["M", r`La vecchia logica TTL ha $V_{OH,min}=2{,}4\ \text{V}$, $V_{OL,max}=0{,}4\ \text{V}$, $V_{IH,min}=2{,}0\ \text{V}$, $V_{IL,max}=0{,}8\ \text{V}$. Quanto valgono i margini di rumore (Esempio 11.1)?`,
        r`$NM_H=NM_L=0{,}4\ \text{V}$`, [r`$NM_H=2\ \text{V}$, $NM_L=0{,}4\ \text{V}$`, r`$NM_H=0{,}4\ \text{V}$, $NM_L=1{,}2\ \text{V}$`, r`$NM_H=NM_L=1{,}6\ \text{V}$`],
        r`$2{,}4-2{,}0=0{,}4\ \text{V}$ e $0{,}8-0{,}4=0{,}4\ \text{V}$: tollera disturbi fino a $0{,}4\ \text{V}$.`],
      ["M", r`Qual è il difetto dell'inverter con MOS e resistore di carico?`,
        r`quando l'uscita è bassa il MOS è acceso e nel resistore passa corrente di continuo, anche se il circuito non fa niente`, [r`quando l'uscita è alta il MOS assorbe corrente dal gate`, r`non può dare un'uscita alta`, r`funziona solo con alimentazione negativa`],
        r`Con miliardi di porte sarebbe un consumo enorme: per questo si usa la logica CMOS.`],
      ["F", r`Com'è fatto un inverter CMOS?`,
        r`un pMOS verso l'alimentazione e un nMOS verso massa, con i gate collegati insieme all'ingresso`, [r`due nMOS in serie verso massa con un resistore di pull-up`, r`un nMOS e un resistore di carico`, r`un BJT e un diodo`],
        r`Il pMOS funziona al contrario dell'nMOS: si accende quando il suo gate è basso.`],
      ["M", r`Nell'inverter CMOS, che cosa succede con $v_{in}=0$ e con $v_{in}=V_{DD}$?`,
        r`con $v_{in}=0$ nMOS spento e pMOS acceso (uscita a $V_{DD}$); con $v_{in}=V_{DD}$ nMOS acceso e pMOS spento (uscita a massa)`, [r`con $v_{in}=0$ entrambi accesi; con $v_{in}=V_{DD}$ entrambi spenti`, r`con $v_{in}=0$ nMOS acceso (uscita a massa); con $v_{in}=V_{DD}$ pMOS acceso (uscita a $V_{DD}$)`, r`in entrambi i casi l'uscita è a $V_{DD}/2$`],
        r`In ogni stato uno dei due transistori è spento.`],
      ["D", r`Perché un inverter CMOS a riposo non consuma quasi nulla?`,
        r`perché in ciascuno dei due stati uno dei due MOS è spento, quindi tra alimentazione e massa non passa corrente: consuma solo mentre commuta`, [r`perché i MOS lavorano in saturazione con corrente piccola`, r`perché il resistore di carico è molto grande`, r`perché l'alimentazione è staccata quando non commuta`],
        r`In più l'uscita arriva esattamente a 0 e a $V_{DD}$ e i margini di rumore sono ampi: per questo quasi tutta l'elettronica digitale moderna è CMOS.`],
      ["M", r`Quali vantaggi ha la logica CMOS, oltre al consumo quasi nullo a riposo?`,
        r`l'uscita arriva esattamente a 0 e a $V_{DD}$ e i margini di rumore sono ampi`, [r`non ha tempi di propagazione`, r`non richiede alimentazione`, r`usa un solo tipo di transistore`],
        r`Sono i motivi per cui quasi tutta l'elettronica digitale moderna è CMOS.`],

      /* ---------- porte logiche ---------- */
      ["F", r`Che cos'è una tabella di verità?`,
        r`l'elenco dell'uscita di una porta (o funzione) per ogni combinazione degli ingressi`, [r`l'elenco delle tensioni di soglia di una famiglia logica`, r`la tabella dei tempi di propagazione`, r`la mappa degli indirizzi di una memoria`],
        r`Ogni porta fa un'operazione dell'algebra di Boole descritta dalla sua tabella di verità.`],
      ["F", r`A che cosa serve un resistore di pull-up?`,
        r`a portare l'uscita a 1 (verso l'alimentazione) quando niente la collega a massa`, [r`a portare l'uscita a 0 quando niente la collega all'alimentazione`, r`a limitare la corrente di gate`, r`ad aumentare la velocità della porta`],
        r`Il pull-down fa il contrario: porta l'uscita a 0 quando niente la collega all'alimentazione.`],
      ["M", r`Pensando ai transistori come interruttori (chiuso quando la variabile vale 1), come si realizza una porta NOT?`,
        r`un interruttore verso massa e un resistore di pull-up`, [r`un interruttore verso l'alimentazione e un pull-up`, r`due interruttori in serie verso massa`, r`un interruttore in serie all'uscita, senza resistori`],
        r`Se $X=1$ l'interruttore porta l'uscita a massa (0); se $X=0$ il pull-up la porta a 1.`],
      ["M", r`Come si realizza una porta OR con interruttori?`,
        r`due interruttori in parallelo verso l'alimentazione, con resistore di pull-down`, [r`due interruttori in serie verso l'alimentazione, con pull-down`, r`due interruttori in parallelo verso massa, con pull-up`, r`due interruttori in serie verso massa, con pull-up`],
        r`Basta che uno dei due sia chiuso perché l'uscita vada a 1.`],
      ["M", r`Come si realizza una porta NOR con interruttori?`,
        r`due interruttori in parallelo verso massa, con resistore di pull-up`, [r`due interruttori in serie verso massa, con pull-up`, r`due interruttori in parallelo verso l'alimentazione, con pull-down`, r`due interruttori in serie verso l'alimentazione, con pull-down`],
        r`Basta un interruttore chiuso per portare l'uscita a 0: è l'OR negato.`],
      ["M", r`Come si realizza una porta AND con interruttori?`,
        r`due interruttori in serie verso l'alimentazione, con resistore di pull-down`, [r`due interruttori in parallelo verso l'alimentazione, con pull-down`, r`due interruttori in serie verso massa, con pull-up`, r`due interruttori in parallelo verso massa, con pull-up`],
        r`L'uscita va a 1 solo se sono chiusi entrambi.`],
      ["M", r`Come si realizza una porta NAND con interruttori?`,
        r`due interruttori in serie verso massa, con resistore di pull-up`, [r`due interruttori in parallelo verso massa, con pull-up`, r`due interruttori in serie verso l'alimentazione, con pull-down`, r`due interruttori in parallelo verso l'alimentazione, con pull-down`],
        r`L'uscita va a 0 solo se entrambi sono chiusi: è l'AND negato.`],
      ["F", r`Qual è la regola per leggere una rete di interruttori?`,
        r`interruttori in serie = AND, in parallelo = OR; se collegano l'uscita a massa (con pull-up) il risultato è negato`, [r`interruttori in serie = OR, in parallelo = AND`, r`interruttori in serie = NOT, in parallelo = NAND`, r`la funzione non dipende da come sono collegati`],
        r`In serie devono essere chiusi tutti, in parallelo ne basta uno.`],
      ["D", r`Come si realizza con interruttori e resistori la porta $Y=\overline{A\cdot B+C}$ (Esercizio 11.2)?`,
        r`pull-up verso l'alimentazione e, verso massa, due rami in parallelo: uno con $A$ e $B$ in serie, l'altro con $C$`, [r`pull-down verso massa e, verso l'alimentazione, $A$, $B$ e $C$ tutti in serie`, r`pull-up e, verso massa, $A$ in parallelo a $B$, il tutto in serie a $C$`, r`pull-down e, verso l'alimentazione, $A$ e $B$ in parallelo, in serie a $C$`],
        r`Verso massa con pull-up si ottiene la funzione negata: il ramo con $A$ e $B$ in serie realizza $A\cdot B$, il ramo con $C$ in parallelo aggiunge $+C$, e l'uscita vale $\overline{A\cdot B+C}$.`],
      ["F", r`Che cosa vale $A+\overline{A}$ nell'algebra di Boole?`,
        r`$1$`, [r`$0$`, r`$A$`, r`$\overline{A}$`],
        r`Legge del complemento: $A+\overline{A}=1$, $A\cdot\overline{A}=0$.`],
      ["F", r`Che cosa vale $A\cdot0$ e $A+1$?`,
        r`$A\cdot0=0$ e $A+1=1$`, [r`$A\cdot0=A$ e $A+1=A$`, r`$A\cdot0=1$ e $A+1=0$`, r`$A\cdot0=A$ e $A+1=1$`],
        r`Leggi di annullamento.`],
      ["F", r`Che cosa vale $A+A$ e $A\cdot A$?`,
        r`$A$ in entrambi i casi`, [r`$2A$ e $A^2$`, r`$1$ e $0$`, r`$0$ e $1$`],
        r`Idempotenza: nell'algebra di Boole non ci sono numeri, solo 0 e 1.`],
      ["M", r`Che cosa vale $A+AB$ (assorbimento)?`,
        r`$A$`, [r`$AB$`, r`$A+B$`, r`$1$`],
        r`Se $A=1$ la somma vale 1; se $A=0$ anche $AB=0$. Quindi vale sempre $A$.`],
      ["D", r`Che cosa vale $A+\overline{A}B$?`,
        r`$A+B$`, [r`$A$`, r`$AB$`, r`$\overline{A}+B$`],
        r`È la seconda forma dell'assorbimento.`],
      ["D", r`Quale delle seguenti è la forma distributiva "insolita" valida nell'algebra di Boole ma non in quella dei numeri?`,
        r`$A+BC=(A+B)(A+C)$`, [r`$A(B+C)=AB+AC$`, r`$A+0=A$`, r`$A\cdot1=A$`],
        r`Nell'algebra di Boole valgono entrambe le distributive.`],
      ["M", r`Che cosa dicono le leggi di De Morgan?`,
        r`$\overline{A+B}=\overline{A}\cdot\overline{B}$ e $\overline{A\cdot B}=\overline{A}+\overline{B}$`, [r`$\overline{A+B}=\overline{A}+\overline{B}$ e $\overline{A\cdot B}=\overline{A}\cdot\overline{B}$`, r`$A+B=A\cdot B$`, r`$\overline{A+B}=A\cdot B$`],
        r`Si trasforma un AND in un OR (e viceversa) negando tutto.`],
      ["M", r`Quale conseguenza pratica hanno le leggi di De Morgan?`,
        r`con sole porte NAND (oppure sole NOR) si può costruire qualsiasi funzione logica`, [r`le porte AND e OR sono la stessa porta`, r`ogni funzione si può costruire con sole porte NOT`, r`le porte NAND consumano meno delle NOR`],
        r`NAND e NOR sono porte universali.`],
      ["D", r`Che cosa si ottiene collegando insieme i due ingressi di una porta NAND?`,
        r`un inverter, perché $\overline{A\cdot A}=\overline{A}$`, [r`una porta AND`, r`un'uscita sempre a 1`, r`un buffer non invertente`],
        r`Per idempotenza $A\cdot A=A$.`],
      ["D", r`Come si ottiene una porta OR con tre porte NAND (Esercizio 11.5)?`,
        r`si negano $A$ e $B$ con due NAND a ingressi uniti e si combinano con una terza NAND: $\overline{\overline{A}\cdot\overline{B}}=A+B$`, [r`si mettono tre NAND in serie, ciascuna con un solo ingresso`, r`si collega l'uscita di una NAND all'ingresso di un'altra due volte`, r`non è possibile: servono porte NOR`],
        r`Per De Morgan $\overline{\overline{A}\cdot\overline{B}}=\overline{\overline{A}}+\overline{\overline{B}}=A+B$.`],
      ["M", r`Quale funzione calcola l'OR esclusivo $Y=A\oplus B$ e come si scrive con AND, OR e NOT (Esercizio 11.3)?`,
        r`vale 1 se $A$ e $B$ sono diversi: $Y=\overline{A}B+A\overline{B}$`, [r`vale 1 se $A$ e $B$ sono uguali: $Y=AB+\overline{A}\,\overline{B}$`, r`vale 1 se almeno uno è 1: $Y=A+B$`, r`vale 1 solo se entrambi sono 1: $Y=AB$`],
        r`Righe con $Y=1$: $AB=01$ e $10$. Servono due AND, due NOT e una OR.`],

      /* ---------- combinatori ---------- */
      ["F", r`Che cos'è un circuito combinatorio?`,
        r`un circuito fatto solo di porte logiche, senza memoria: le uscite dipendono solo dagli ingressi in quel momento`, [r`un circuito con elementi di memoria, le cui uscite dipendono anche dal passato`, r`un circuito che combina segnali analogici e digitali`, r`un circuito che funziona solo con il clock`],
        r`Ha $n$ ingressi e $m$ uscite e si descrive con una tabella di verità.`],
      ["M", r`Qual è il metodo per scrivere la formula di una funzione a partire dalla tabella di verità?`,
        r`si prendono le righe con $Y=1$, per ognuna si scrive l'AND delle variabili (negando quelle che valgono 0) e si sommano in OR tutti i prodotti`, [r`si prendono le righe con $Y=0$ e si scrive l'OR delle variabili`, r`si sommano tutte le righe della tabella`, r`si moltiplicano tutte le colonne di ingresso`],
        r`È la somma di prodotti. Per esempio la riga $A=0,B=0,C=0$ diventa $\overline{A}\,\overline{B}\,\overline{C}$.`],
      ["M", r`In che ordine sono disposte le colonne di una mappa di Karnaugh per due variabili $AB$, e perché?`,
        r`$00,\ 01,\ 11,\ 10$ (codice Gray): tra due caselle vicine cambia un solo bit`, [r`$00,\ 01,\ 10,\ 11$, in ordine binario crescente`, r`$11,\ 10,\ 01,\ 00$, in ordine decrescente`, r`in un ordine qualsiasi, purché tutte le combinazioni ci siano`],
        r`Così caselle vicine differiscono per una sola variabile e si possono raggruppare.`],
      ["M", r`Come si raggruppano gli 1 in una mappa di Karnaugh?`,
        r`in rettangoli più grandi possibile di 1, 2, 4, 8… caselle; anche la prima e l'ultima colonna sono considerate vicine`, [r`in gruppi di 3 caselle allineate`, r`uno per uno, senza raggruppamenti`, r`in rettangoli di qualsiasi dimensione, anche 6 caselle`],
        r`Gruppi più grandi danno termini più semplici.`],
      ["M", r`Raggruppato un insieme di 1 in una mappa di Karnaugh, quali variabili compaiono nel termine corrispondente?`,
        r`solo quelle che non cambiano all'interno del gruppo`, [r`solo quelle che cambiano all'interno del gruppo`, r`tutte le variabili, sempre`, r`solo la variabile della riga`],
        r`Se in un gruppo una variabile vale sia 0 sia 1, non conta e sparisce.`],
      ["D", r`Nell'esempio del libro la funzione vale 1 per $C=0$ (qualunque $AB$) e per $AB=01$. Che formula dà la mappa di Karnaugh?`,
        r`$Y=\overline{C}+\overline{A}\cdot B$`, [r`$Y=C+A\cdot\overline{B}$`, r`$Y=\overline{C}\cdot\overline{A}\cdot B$`, r`$Y=\overline{A}+\overline{C}$`],
        r`Gruppo da 4 sulla riga $C=0$: termine $\overline{C}$. Gruppo da 2 sulla colonna $AB=01$: termine $\overline{A}B$. Da cinque AND a tre ingressi si passa a un NOT, un AND e un OR.`],
      ["D", r`Semplifica con una mappa di Karnaugh la funzione di tre variabili che vale 1 per $ABC=000,\ 001,\ 010,\ 011,\ 110$ (Esercizio 11.4).`,
        r`$Y=\overline{A}+B\overline{C}$`, [r`$Y=A+BC$`, r`$Y=\overline{A}\cdot B\overline{C}$`, r`$Y=\overline{A}+\overline{B}C$`],
        r`Gruppo da 4 con $A=0$ (termine $\overline{A}$) e gruppo da 2 $\{010,\ 110\}$ (termine $B\overline{C}$).`],

      /* ---------- sequenziali ---------- */
      ["F", r`Che cos'è un circuito sequenziale?`,
        r`un circuito la cui uscita dipende sia dagli ingressi attuali sia da ciò che è successo prima, grazie a elementi di memoria`, [r`un circuito in cui le porte sono collegate in sequenza`, r`un circuito senza memoria`, r`un circuito che elabora un bit alla volta senza clock`],
        r`Si chiama anche macchina a stati finiti.`],
      ["M", r`Com'è fatto il latch SR descritto nel libro?`,
        r`due porte NOR, ciascuna con l'uscita che rientra nell'altra`, [r`due porte AND in serie`, r`un inverter CMOS e un condensatore`, r`un flip-flop D con il clock fisso a 1`],
        r`Ingressi $S$ (set) e $R$ (reset), uscite $Q$ e $\overline{Q}$.`],
      ["M", r`Che cosa fa il latch SR a porte NOR con $S=R=0$?`,
        r`resta com'era: è lo stato di memoria, che ricorda l'ultimo comando ricevuto`, [r`porta $Q$ a 1`, r`porta $Q$ a 0`, r`porta entrambe le uscite a 0`],
        r`Le due porte "si tengono a vicenda".`],
      ["D", r`Perché $S=R=1$ è lo stato vietato del latch SR a porte NOR?`,
        r`perché entrambe le uscite vanno a 0 e, quando $S$ e $R$ tornano a 0, il latch finisce in set o in reset a seconda di quale ingresso torna a 0 per primo: il risultato è imprevedibile`, [r`perché il latch si brucia`, r`perché le uscite vanno entrambe a 1 e consumano troppo`, r`perché il latch entra in oscillazione permanente`],
        r`$Q$ e $\overline{Q}$ non sono più l'una l'opposto dell'altra; il vero problema arriva dopo, al ritorno a 0.`],
      ["F", r`A che cosa serve il clock nei sistemi digitali?`,
        r`a scandire gli istanti precisi in cui avvengono tutti i cambiamenti, come un metronomo`, [r`a fornire l'alimentazione alle porte`, r`a misurare l'ora corrente`, r`a ridurre i margini di rumore`],
        r`È un segnale periodico.`],
      ["M", r`Come funziona il flip-flop D?`,
        r`sul fronte di salita del clock copia l'ingresso $D$ sull'uscita $Q$ e la tiene ferma fino al fronte successivo`, [r`copia continuamente $D$ su $Q$, senza bisogno del clock`, r`inverte $Q$ a ogni fronte del clock`, r`porta $Q$ a 1 con $S$ e a 0 con $R$`],
        r`Non ha stati vietati ed è il mattone di registri e memorie.`],
      ["M", r`Perché una porta logica non risponde all'istante?`,
        r`perché le capacità interne si devono caricare e scaricare: l'uscita cambia dopo un tempo di propagazione $t_p$`, [r`perché il gate assorbe corrente`, r`perché l'alimentazione si abbassa`, r`perché i margini di rumore sono piccoli`],
        r`$t_p$ va da decine di picosecondi a qualche nanosecondo.`],
      ["D", r`Che cosa limita la frequenza massima di clock di un processore?`,
        r`il periodo del clock deve essere più lungo del ritardo del percorso più lento tra due flip-flop`, [r`il numero di bit della memoria`, r`il margine di rumore delle porte`, r`la capacità della DRAM`],
        r`Lungo una catena di porte i ritardi si sommano.`],

      /* ---------- memorie: classificazione e organizzazione ---------- */
      ["F", r`Che differenza c'è tra memorie ad accesso sequenziale e ad accesso casuale?`,
        r`nel sequenziale i dati sono in fila e per leggere il $j$-esimo bisogna scorrere i precedenti; nel casuale ogni dato ha un indirizzo e si raggiunge direttamente`, [r`nel sequenziale i dati si perdono a corrente staccata, nel casuale no`, r`nel casuale i dati sono scritti a caso`, r`nel sequenziale ogni dato ha un indirizzo, nel casuale no`],
        r`L'accesso casuale richiede un po' di spazio per gli indirizzi, ma il tempo di accesso è breve e uguale per tutti i dati.`],
      ["F", r`Che cos'è una memoria non volatile?`,
        r`una memoria che tiene i dati anche a corrente staccata`, [r`una memoria che perde i dati appena letti`, r`una memoria che si può scrivere una volta sola`, r`una memoria che va rinfrescata periodicamente`],
        r`Esempi: ROM, PROM, EPROM, E$^2$PROM, Flash.`],
      ["M", r`Come si cancella una EPROM?`,
        r`illuminando il chip con raggi ultravioletti`, [r`con una tensione elevata di segno opposto`, r`togliendo l'alimentazione`, r`non si può cancellare`],
        r`L'EPROM si scrive elettricamente e si cancella con la luce UV; l'E$^2$PROM si scrive e cancella elettricamente.`],
      ["M", r`Che differenza c'è tra PROM e ROM?`,
        r`la ROM è scritta in fabbrica una volta per tutte; la PROM la può scrivere l'utente, ma una volta sola`, [r`la PROM si cancella con i raggi UV`, r`la ROM è volatile e la PROM no`, r`la PROM si riscrive milioni di volte`],
        r`Entrambe sono non volatili.`],
      ["M", r`Che cosa sono le memorie Flash?`,
        r`E$^2$PROM che si cancellano a blocchi e reggono milioni di riscritture, come quelle delle chiavette USB`, [r`RAM statiche molto veloci`, r`ROM programmate in fabbrica`, r`DRAM senza refresh`],
        r`Sono non volatili e si scrivono e cancellano elettricamente.`],
      ["F", r`Che cosa caratterizza le RAM (SRAM e DRAM) rispetto alle memorie non volatili?`,
        r`tengono i dati solo finché sono alimentate, si riscrivono quante volte si vuole e sono molto più veloci`, [r`tengono i dati per anni senza alimentazione`, r`si possono scrivere una sola volta`, r`sono ad accesso sequenziale`],
        r`Per questo sono la memoria di lavoro dei processori.`],
      ["D", r`Perché il nome "RAM" è considerato storico e un po' improprio?`,
        r`perché anche ROM e Flash sono quasi sempre ad accesso casuale; oggi "RAM" indica di fatto una memoria volatile che si legge e si scrive`, [r`perché le RAM moderne sono ad accesso sequenziale`, r`perché le RAM non si possono scrivere`, r`perché le RAM sono non volatili`],
        r`Random Access Memory descrive il modo di accesso, comune a quasi tutte le memorie.`],
      ["F", r`Nell'organizzazione a matrice di una memoria, che cosa sono le word line?`,
        r`le righe, una per ogni parola`, [r`le colonne, una per ogni bit della parola`, r`i fili di alimentazione`, r`le uscite del blocco di I/O`],
        r`Le bit line sono le colonne, una per ogni bit della parola (di solito 32 o 64).`],
      ["M", r`Che cosa fa il decoder di una memoria?`,
        r`riceve l'indirizzo e accende la word line corrispondente`, [r`legge i bit dalle bit line`, r`rinfresca le celle DRAM`, r`converte i dati da binario a decimale`],
        r`Le celle della riga accesa si collegano alle bit line; il blocco di I/O legge o scrive i bit.`],
      ["M", r`Come sono collegate righe e colonne della matrice di memoria?`,
        r`non direttamente, ma solo attraverso le celle che stanno agli incroci`, [r`direttamente, con un filo a ogni incrocio`, r`tramite il decoder`, r`non sono collegate in alcun modo`],
        r`A ogni incrocio c'è una cella che memorizza un bit.`],

      /* ---------- ROM ---------- */
      ["M", r`Nella ROM a diodi, come si memorizza uno 0 e come un 1?`,
        r`un diodo all'incrocio memorizza uno 0, l'assenza del diodo un 1`, [r`un diodo memorizza un 1, l'assenza uno 0`, r`un condensatore carico memorizza un 1`, r`due diodi in antiparallelo memorizzano uno 0`],
        r`La word line accesa è portata a massa: il diodo tira giù la bit line (0); senza diodo il pull-up la tiene alta (1).`],
      ["M", r`Nella ROM a diodi, a che cosa servono i resistori di pull-up sulle bit line?`,
        r`a portare a livello alto le bit line non collegate tramite diodo alla word line accesa`, [r`a limitare la corrente nei diodi delle word line spente`, r`a cancellare la memoria`, r`ad accendere le word line`],
        r`Senza pull-up le bit line senza diodo resterebbero indefinite.`],
      ["D", r`Nella ROM a diodi, perché i diodi delle word line non selezionate non disturbano la lettura?`,
        r`perché quelle word line restano alte, quindi i loro diodi sono spenti`, [r`perché sono scollegati dal decoder`, r`perché sono polarizzati in breakdown`, r`perché le bit line sono a massa`],
        r`Solo la word line selezionata è portata a massa e solo i suoi diodi possono condurre.`],
      ["F", r`Perché la ROM a diodi è di sola lettura?`,
        r`perché il dato dipende dalla presenza fisica del diodo, messo in fabbrica`, [r`perché i diodi si bruciano se si prova a scrivere`, r`perché manca il decoder`, r`perché è volatile`],
        r`Non si può cambiare dopo la fabbricazione.`],

      /* ---------- gate flottante ---------- */
      ["M", r`Com'è fatto il transistore a gate flottante (FAMOS) delle EPROM ed E$^2$PROM?`,
        r`è un MOS con due gate sovrapposti: il gate di controllo, collegato alla word line, e sotto un gate flottante completamente circondato da isolante`, [r`è un MOS senza gate`, r`è un MOS con il gate collegato al drain`, r`è un BJT con la base isolata`],
        r`Il gate flottante è una piccola "trappola" per elettroni.`],
      ["M", r`Che cosa succede quando si scrive una cella a gate flottante?`,
        r`con una tensione più alta del normale alcuni elettroni attraversano l'isolante e restano intrappolati nel gate flottante: la soglia sale da $V_{th}$ a $V'_{th}$`, [r`il gate flottante si collega al source e la soglia si annulla`, r`l'ossido si rompe e il transistore conduce sempre`, r`la soglia scende da $V_{th}$ a zero`],
        r`La carica negativa intrappolata "scherma" il gate di controllo.`],
      ["M", r`Perché gli elettroni intrappolati nel gate flottante restano lì per anni anche a corrente staccata?`,
        r`perché il gate flottante è completamente circondato da isolante`, [r`perché sono trattenuti dalla tensione della word line`, r`perché vengono rinfrescati periodicamente`, r`perché sono legati agli atomi del substrato`],
        r`Per questo E$^2$PROM e Flash sono non volatili.`],
      ["M", r`Come si cancella una E$^2$PROM o una Flash?`,
        r`con una tensione elevata di segno opposto, che tira fuori gli elettroni dal gate flottante`, [r`con raggi ultravioletti`, r`togliendo l'alimentazione per qualche secondo`, r`leggendo la cella`],
        r`Le EPROM si cancellano invece con luce ultravioletta.`],
      ["D", r`Come si legge una cella E$^2$PROM/Flash e quale bit dà un transistore programmato?`,
        r`si applica alla word line una tensione $V_{WL}$ con $V_{th}<V_{WL}<V'_{th}$: i transistori normali conducono (0), quelli programmati restano spenti e la bit line resta alta (1)`, [r`si applica $V_{WL}>V'_{th}$: tutti conducono e i programmati danno 1`, r`si applica $V_{WL}<V_{th}$: i programmati conducono e danno 0`, r`si misura la carica del gate flottante con un amplificatore di carica`],
        r`Con $V_{WL}$ a metà strada tra le due soglie i due stati sono distinguibili.`],
      ["D", r`Che cosa succederebbe leggendo una Flash con $V_{WL}>V'_{th}$ (Esercizio 12.3)?`,
        r`condurrebbero tutti i transistori, programmati e no, e si leggerebbe sempre 0`, [r`non condurrebbe nessun transistore e si leggerebbe sempre 1`, r`si cancellerebbe la memoria`, r`la lettura sarebbe corretta ma più veloce`],
        r`Sopra entrambe le soglie i due stati non si distinguono più.`],
      ["M", r`Nella scrittura di una E$^2$PROM/Flash, quali transistori si "programmano"?`,
        r`quelli che devono memorizzare 1, portandoli a soglia alta; li sceglie il blocco di I/O in base al dato`, [r`tutti i transistori della riga`, r`quelli che devono memorizzare 0`, r`quelli della colonna selezionata dal decoder`],
        r`Si accende una word line, si alza l'alimentazione e si programmano i transistori scelti.`],

      /* ---------- SRAM ---------- */
      ["F", r`Com'è fatta la cella elementare della SRAM?`,
        r`è un circuito bistabile: due inverter collegati ad anello, ciascuno con l'uscita sull'ingresso dell'altro`, [r`un transistore e un condensatore`, r`un transistore a gate flottante`, r`un diodo all'incrocio di riga e colonna`],
        r`Ci sono due stati stabili ($x=1,\ y=0$ e $x=0,\ y=1$): la cella memorizza un bit finché è alimentata.`],
      ["M", r`Come si scrive un bit in una cella SRAM?`,
        r`si mette il valore su $b_j$ e il suo opposto su $\overline{b_j}$, poi si accende la word line: i MOS di accesso forzano la cella`, [r`si carica un condensatore attraverso la bit line`, r`si applica una tensione elevata per intrappolare elettroni`, r`si toglie l'alimentazione agli inverter`],
        r`Spenta la word line, la cella è di nuovo isolata e mantiene il dato da sola.`],
      ["M", r`Come si legge una cella SRAM?`,
        r`si accende la word line senza forzare le bit line: è la cella a imporre il suo stato su $b_j$ e $\overline{b_j}$`, [r`si scarica la cella sulla bit line e poi la si riscrive`, r`si applica una tensione tra le due soglie`, r`si misura la corrente di gate`],
        r`I buffer di lettura leggono lo stato imposto dalla cella.`],
      ["M", r`Quanti transistori usa una cella SRAM e che conseguenze ha?`,
        r`sei (due per ogni inverter CMOS più i due di accesso): è veloce ma occupa molto spazio`, [r`uno, più un condensatore: è compatta ma lenta`, r`due: è economica e lenta`, r`quattro, senza transistori di accesso`],
        r`Per questo la SRAM si usa per le memorie cache dentro il processore.`],
      ["D", r`Perché leggere una cella SRAM non ne distrugge il contenuto, a differenza della DRAM?`,
        r`perché la cella bistabile è attiva e mantiene il proprio stato anche mentre pilota le bit line`, [r`perché la SRAM non viene mai letta direttamente`, r`perché la SRAM ha un condensatore più grande della bit line`, r`perché la SRAM è non volatile`],
        r`Nella DRAM la carica del piccolo condensatore si ridistribuisce sulla bit line e il dato va riscritto.`],

      /* ---------- DRAM ---------- */
      ["F", r`Come memorizza un bit la cella DRAM?`,
        r`come carica in un minuscolo condensatore, a cui si accede con un solo MOS (cella 1T1C): carico = 1, scarico = 0`, [r`con due inverter ad anello`, r`con elettroni intrappolati in un gate flottante`, r`con un diodo presente o assente`],
        r`La word line comanda il gate del MOS, che collega il condensatore alla bit line.`],
      ["D", r`Perché la lettura di una cella DRAM è distruttiva?`,
        r`perché il condensatore "versa" la sua carica sulla bit line, di capacità molto più grande: la tensione cambia di pochissimo e il dato originario è perso e va riscritto`, [r`perché la lettura richiede una tensione che rompe l'ossido`, r`perché la lettura cancella il gate flottante`, r`perché la lettura spegne gli inverter della cella`],
        r`Un amplificatore apposito rileva la piccola variazione della bit line.`],
      ["M", r`Che cos'è il refresh della DRAM e perché serve?`,
        r`la rilettura e riscrittura periodica di tutte le celle, perché le correnti di perdita scaricano i condensatori in decine di millisecondi`, [r`la cancellazione periodica con raggi UV`, r`l'aggiornamento del clock del processore`, r`la sostituzione delle celle guaste`],
        r`Da qui il nome "dinamica".`],
      ["D", r`Perché la memoria principale dei computer è DRAM, mentre le cache sono SRAM?`,
        r`la DRAM (un transistore e un condensatore per bit) è molto più compatta ed economica; la SRAM (sei transistori) è più veloce ma occupa più spazio`, [r`la DRAM è non volatile e la SRAM no`, r`la DRAM è più veloce e la SRAM più economica`, r`la SRAM ha bisogno di refresh e la DRAM no`],
        r`Compattezza per la memoria grande, velocità per quella piccola vicino al processore.`],
      ["M", r`Quali memorie della Tabella 12.1 richiedono il refresh?`,
        r`solo la DRAM`, [r`DRAM e SRAM`, r`ROM e Flash`, r`tutte le memorie volatili e la Flash`],
        r`La SRAM tiene il dato con la cella bistabile finché è alimentata; ROM e Flash sono non volatili.`],
      ["M", r`Quanti cicli di scrittura reggono, indicativamente, le memorie Flash/E$^2$PROM secondo la Tabella 12.1?`,
        r`da $10^4$ a $10^6$`, [r`illimitati`, r`uno solo`, r`da $10$ a $100$`],
        r`SRAM e DRAM invece si riscrivono un numero illimitato di volte.`],
      ["F", r`Quale elemento memorizza il bit in ciascun tipo di memoria?`,
        r`ROM: diodo/MOS; Flash/E$^2$PROM: gate flottante; SRAM: bistabile a 6 transistori; DRAM: un transistore e un condensatore`, [r`ROM: condensatore; Flash: bistabile; SRAM: gate flottante; DRAM: diodo`, r`tutte usano un condensatore`, r`ROM: gate flottante; Flash: diodo; SRAM: 1T1C; DRAM: bistabile`],
        r`È la riga "Elemento" della Tabella 12.1.`],

      /* ---------- generatori ---------- */
      () => { const voh = rnd(2.4, 5, 0.1), vih = rnd(1.5, 3.5, 0.1), vil = rnd(0.5, 1.5, 0.1), vol = rnd(0, 0.4, 0.1); if (voh <= vih || vil <= vol) return ["F", r`Una famiglia logica ha $V_{OH,min}=4{,}4\ \text{V}$, $V_{OL,max}=0{,}1\ \text{V}$, $V_{IH,min}=3{,}5\ \text{V}$, $V_{IL,max}=1{,}5\ \text{V}$. Quanto valgono i margini di rumore?`, r`$NM_H=0{,}9\ \text{V}$, $NM_L=1{,}4\ \text{V}$`, [r`$NM_H=1{,}4\ \text{V}$, $NM_L=0{,}9\ \text{V}$`, r`$NM_H=4{,}3\ \text{V}$, $NM_L=2{,}0\ \text{V}$`, r`$NM_H=2{,}9\ \text{V}$, $NM_L=3{,}4\ \text{V}$`], r`$NM_H=4{,}4-3{,}5$, $NM_L=1{,}5-0{,}1$ (Esercizio 11.1).`];
        const h = voh - vih, l = vil - vol; const f = (a, b) => r`$NM_H=` + u(a, r`\text{V}`) + r`$, $NM_L=` + u(b, r`\text{V}`) + "$";
        const good = f(h, l); const bad = pick4(good, [f(l, h), f(voh - vol, vih - vil), f(voh - vil, vih - vol), f(h + 0.1, l + 0.1), f(h + 0.2, l), f(h, l + 0.3)]);
        return ["F", r`Una famiglia logica ha $V_{OH,min}=${n(voh)}\ \text{V}$, $V_{OL,max}=${n(vol)}\ \text{V}$, $V_{IH,min}=${n(vih)}\ \text{V}$, $V_{IL,max}=${n(vil)}\ \text{V}$. Quanto valgono i margini di rumore?`, good, bad,
          r`$NM_H=V_{OH,min}-V_{IH,min}=${n(h)}\ \text{V}$; $NM_L=V_{IL,max}-V_{OL,max}=${n(l)}\ \text{V}$.`]; },
      () => { const voh = rnd(2.4, 4.8, 0.1), vih = rnd(1.8, 2.3, 0.1), vil = rnd(0.6, 1.5, 0.1), vol = rnd(0.1, 0.5, 0.1); const h = voh - vih, l = vil - vol; const mn = Math.min(h, l);
        const m = mcx(mn, [Math.max(h, l), h + l, (h + l) / 2], V);
        return ["M", r`Una famiglia logica ha $V_{OH,min}=${n(voh)}\ \text{V}$, $V_{OL,max}=${n(vol)}\ \text{V}$, $V_{IH,min}=${n(vih)}\ \text{V}$, $V_{IL,max}=${n(vil)}\ \text{V}$. Qual è il disturbo più grande che si può tollerare con certezza su entrambi i livelli?`, m.good, m.bad,
          r`$NM_H=${n(h)}\ \text{V}$, $NM_L=${n(l)}\ \text{V}$: conta il più piccolo, $${n(mn)}\ \text{V}$.`]; },
      () => { const voh = rnd(2.0, 3.0, 0.1), vol = rnd(0.2, 0.8, 0.1), vih = rnd(1.8, 2.8, 0.1), vil = rnd(0.3, 1.0, 0.1); const h = voh - vih, l = vil - vol;
        if (Math.abs(h) < 0.05 || Math.abs(l) < 0.05) return ["M", r`Una porta con $V_{OH,min}=2{,}4\ \text{V}$ pilota una porta con $V_{IH,min}=2{,}0\ \text{V}$; inoltre $V_{OL,max}=0{,}4\ \text{V}$ e $V_{IL,max}=0{,}8\ \text{V}$. Le due porte sono compatibili?`, r`sì: entrambi i margini sono positivi ($0{,}4\ \text{V}$)`, [r`no: il margine alto è negativo`, r`no: il margine basso è negativo`, r`no: entrambi i margini sono negativi`], r`Servono $V_{OH,min}>V_{IH,min}$ e $V_{OL,max}<V_{IL,max}$.`];
        const opts = [r`sì: entrambi i margini sono positivi`, r`no: il margine alto è negativo`, r`no: il margine basso è negativo`, r`no: entrambi i margini sono negativi`];
        const k = h > 0 && l > 0 ? 0 : h <= 0 && l > 0 ? 1 : h > 0 ? 2 : 3;
        return ["D", r`Una porta con $V_{OH,min}=${n(voh)}\ \text{V}$ e $V_{OL,max}=${n(vol)}\ \text{V}$ pilota una porta con $V_{IH,min}=${n(vih)}\ \text{V}$ e $V_{IL,max}=${n(vil)}\ \text{V}$. Le due porte si capiscono sempre?`, opts[k], opts.filter((_, i) => i !== k),
          r`$NM_H=${n(voh)}-${n(vih)}=${n(h)}\ \text{V}$; $NM_L=${n(vil)}-${n(vol)}=${n(l)}\ \text{V}$. Servono entrambi positivi.`]; },
      () => { const gates = { AND: [0, 0, 0, 1], OR: [0, 1, 1, 1], NAND: [1, 1, 1, 0], NOR: [1, 0, 0, 0], XOR: [0, 1, 1, 0] }; const names = Object.keys(gates); const g = pick(names);
        const col = (k) => "$" + gates[k].join("") + "$"; const bad = names.filter((k) => k !== g).map(col); const good = col(g);
        return ["F", r`Qual è la colonna di uscita della porta ${g} a due ingressi, per $AB=00,\ 01,\ 10,\ 11$ nell'ordine?`, good, G.shuffle(bad).slice(0, 3),
          r`${g}: ${{ AND: "1 solo se tutti gli ingressi sono 1", OR: "1 se almeno un ingresso è 1", NAND: "AND negato, 0 solo se entrambi sono 1", NOR: "OR negato, 1 solo se entrambi sono 0", XOR: "1 se gli ingressi sono diversi" }[g]}.`]; },
      () => { const fs = [[r`Y=\overline{C}+\overline{A}B`, (a, b, c) => !c || (!a && b)], [r`Y=\overline{A}+B\overline{C}`, (a, b, c) => !a || (b && !c)], [r`Y=AB+C`, (a, b, c) => (a && b) || c], [r`Y=\overline{A+B}+AC`, (a, b, c) => !(a || b) || (a && c)]];
        const [ex, fn] = pick(fs); const combos = []; for (let i = 0; i < 8; i++) combos.push([i >> 2 & 1, i >> 1 & 1, i & 1]);
        const ones = combos.filter((c) => fn(...c)), zeros = combos.filter((c) => !fn(...c)); const s = (c) => "$ABC=" + c.join("") + "$";
        const good = s(pick(ones)); const bad = G.shuffle(zeros).slice(0, 3).map(s);
        return ["D", r`Per quale combinazione di ingressi la funzione $${ex}$ vale 1?`, good, bad,
          r`Sostituendo i valori: la funzione vale 1 per $ABC=${ones.map((c) => c.join("")).join(",\\ ")}$ e 0 per le altre.`]; },
      () => { const na = int(10, 24), w = pick([8, 16, 32, 64]); const b = 2 ** na * w / 8;
        const good = bytes(b); const bad = pick4(good, [bytes(b * 8), bytes(b / 8 >= 1 ? b / 8 : b * 16), bytes(2 ** na), bytes(b * 2), bytes(b / 2)]);
        return ["D", r`Una memoria ha $${na}$ bit di indirizzo e parole da $${w}$ bit. Qual è la sua capacità?`, good, bad,
          r`Word line: $2^{${na}}$; capacità $2^{${na}}\cdot${w / 8}\ \text{byte}=${good.slice(1, -1)}$ (con $1\ \text{KiB}=2^{10}$ byte).`]; },
      () => { const na = int(8, 30); const wl = 2 ** na;
        const fmt = (e) => "$2^{" + e + "}$";
        const good = fmt(na); const bad = [fmt(na + 1), fmt(na - 1), "$" + 2 * na + "$"];
        return ["F", r`Una memoria ha $${na}$ bit di indirizzo. Quante word line (parole indirizzabili) ha?`, good, bad,
          r`Ogni combinazione dell'indirizzo seleziona una word line: $2^{${na}}${na <= 20 ? "=" + wl : ""}$.`]; },
      () => { const e = int(10, 30); const words = 2 ** e; const lab = e >= 30 ? "2^{30}" : e >= 20 ? 2 ** (e - 20) + r`\cdot2^{20}` : e >= 10 ? 2 ** (e - 10) + r`\cdot2^{10}` : String(words);
        const m = mcx(e, [e + 1, e - 1, 2 * e], num);
        return ["M", r`Una memoria deve contenere $${lab}$ parole. Quanti bit di indirizzo servono?`, m.good, m.bad,
          r`Con $N$ bit si indirizzano $2^N$ parole: $2^N=2^{${e}}$, quindi $N=${e}$.`]; },
      () => { const k = int(3, 12), tp = pick([0.05, 0.1, 0.2, 0.5, 1]); const t = k * tp; const f = 1000 / t;
        const fmt = (x) => r`$t=` + u(x, r`\text{ns}`) + r`$, $f_{max}\simeq` + u(1000 / x, r`\text{MHz}`) + "$";
        const good = fmt(t); const bad = pick4(good, [fmt(tp), fmt(t * 2), fmt(t / 2), fmt(t + tp)]);
        return ["D", r`Il percorso più lento tra due flip-flop attraversa $${k}$ porte, ciascuna con tempo di propagazione $${n(tp)}\ \text{ns}$. Quanto vale il ritardo totale e quale frequenza di clock non si può superare?`, good, bad,
          r`I ritardi si sommano: $${k}\cdot${n(tp)}=${n(t)}\ \text{ns}$. Il periodo deve essere più lungo: $f<1/${n(t)}\ \text{ns}\simeq${n(f)}\ \text{MHz}$.`]; },
      () => { const s = int(0, 1), rr = int(0, 1), q0 = int(0, 1);
        const opts = [r`$Q=1$ (set)`, r`$Q=0$ (reset)`, r`$Q=${q0}$: resta com'era (memoria)`, r`$Q=\overline{Q}=0$ (stato vietato)`];
        const k = s && rr ? 3 : s ? 0 : rr ? 1 : 2; const bad = opts.filter((_, i) => i !== k);
        return ["M", r`Un latch SR a porte NOR ha $Q=${q0}$. Si applicano $S=${s}$ e $R=${rr}$. Che cosa succede?`, opts[k], bad,
          r`Tabella 11.1: $S=R=0$ memoria, $S=1,R=0$ set, $S=0,R=1$ reset, $S=R=1$ stato vietato (entrambe le uscite a 0).`]; },
      () => { const N = pick([4, 6, 8]); const dio = Array.from({ length: N }, () => int(0, 1)); if (dio.every((x) => x === dio[0])) dio[0] = 1 - dio[0];
        const word = dio.map((d) => (d ? 0 : 1)).join(""); const pos = dio.map((d, i) => (d ? i + 1 : 0)).filter((x) => x).join(", ");
        const good = "$" + word + "$"; const bad = pick4(good, ["$" + dio.join("") + "$", "$" + word.split("").reverse().join("") + "$", "$" + "1".repeat(N) + "$", "$" + "0".repeat(N) + "$"]);
        return ["M", r`In una ROM a diodi con $${N}$ bit line, sulla word line selezionata ci sono diodi sulle bit line $${pos}$ (numerate da sinistra). Che parola si legge?`, good, bad,
          r`La word line accesa è a massa: le bit line con diodo vengono tirate giù (0), le altre restano alte grazie al pull-up (1).`]; },
      () => { const N = pick([4, 6, 8]); const pr = Array.from({ length: N }, () => int(0, 1)); if (pr.every((x) => x === pr[0])) pr[0] = 1 - pr[0];
        const word = pr.join(""); const pos = pr.map((d, i) => (d ? i + 1 : 0)).filter((x) => x).join(", ");
        const good = "$" + word + "$"; const bad = pick4(good, ["$" + pr.map((d) => 1 - d).join("") + "$", "$" + word.split("").reverse().join("") + "$", "$" + "0".repeat(N) + "$", "$" + "1".repeat(N) + "$"]);
        return ["D", r`In una riga di una Flash con $${N}$ celle, sono programmati (soglia alta) i transistori in posizione $${pos}$. Leggendo con $V_{th}<V_{WL}<V'_{th}$, che parola si ottiene?`, good, bad,
          r`I transistori normali conducono e tirano giù la bit line (0); quelli programmati restano spenti e la bit line resta alta (1).`]; },
      () => { const k = int(2, 6); const rows = 2 ** k;
        const m = mcx(rows, [2 * k, k * k, rows / 2], num);
        return ["F", r`Quante righe ha la tabella di verità di una funzione di $${k}$ variabili?`, m.good, m.bad,
          r`Ogni variabile vale 0 o 1: le combinazioni sono $2^{${k}}=${rows}$.`]; },
      () => { const kb = pick([1, 4, 16, 64, 256]); const bits = kb * 1024; const t = 6 * bits;
        const m = mcx(t, [bits, 4 * bits, 2 * bits], (x) => "$" + n(x) + "$");
        return ["M", r`Quanti transistori servono per le sole celle di una SRAM da $${kb}\cdot1024$ bit?`, m.good, m.bad,
          r`Ogni cella SRAM usa 6 transistori (due inverter CMOS più due MOS di accesso): $6\cdot${bits}=${n(t)}$. Una DRAM ne userebbe uno per bit, più un condensatore.`]; },
      () => { const L = 4; const ds = Array.from({ length: L }, () => int(0, 1)); if (ds.every((x) => x === ds[0])) ds[1] = 1 - ds[1];
        const good = "$" + ds.join("") + "$"; const bad = pick4(good, ["$" + ds.map((d) => 1 - d).join("") + "$", "$0" + ds.slice(0, 3).join("") + "$", "$" + ds.slice().reverse().join("") + "$", "$1" + ds.slice(0, 3).join("") + "$", "$" + ds.slice(1).join("") + ds[0] + "$", "$" + ds.slice(1).join("") + "0$", "$" + ds.slice(1).join("") + "1$", "$0000$", "$1111$"]);
        return ["D", r`Un flip-flop D riceve, nell'istante di quattro fronti di salita consecutivi del clock, $D=${ds.join(",\\ ")}$; tra un fronte e l'altro $D$ cambia più volte. Quali valori assume $Q$ subito dopo ciascun fronte?`, good, bad,
          r`Sul fronte di salita il flip-flop copia $D$ su $Q$ e la tiene ferma fino al fronte successivo, qualunque cosa faccia $D$ nel frattempo.`]; },
      () => { const rows = int(10, 20), w = pick([32, 64]); const bits = 2 ** rows * w;
        const fmt = (e) => "$2^{" + e + "}$ bit"; const e = rows + Math.log2(w);
        const good = fmt(e); const bad = [fmt(e - 3), fmt(rows), fmt(e + 1)];
        return ["M", r`Una memoria ha $2^{${rows}}$ word line e $${w}$ bit line. Quanti bit contiene?`, good, bad,
          r`Una cella a ogni incrocio: $2^{${rows}}\cdot${w}=2^{${rows}}\cdot2^{${Math.log2(w)}}=2^{${e}}$ bit.`]; },
    ];
  })()
});
