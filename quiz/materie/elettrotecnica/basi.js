registerTopic("basi", {
  name: "Leggi di base e potenza",
  blurb: "Corrente e tensione, strumenti, leggi di Kirchhoff, grafi e alberi, potenziali, convenzioni di segno, conservazione della potenza, Aron",
  questions: (() => {
    const n = G.n, u = G.u, int = G.int, pick = G.pick, rnd = G.rnd;
    const F = (unit) => (x) => "$" + u(x, unit) + "$";
    const V = F(r`\text{V}`), A = F(r`\text{A}`), W = F(r`\text{W}`), C = F(r`\text{C}`), S = F(r`\text{s}`);
    return [
      /* ---------- corrente, tensione, strumenti ---------- */
      ["F", r`Qual è l'unità di misura della corrente elettrica nel SI?`,
        r`l'ampere, pari a un coulomb al secondo`, [r`il volt, pari a un joule al coulomb`, r`il coulomb, pari a un ampere al secondo`, r`il watt, pari a un joule al secondo`],
        r`La corrente è carica che attraversa una superficie nell'unità di tempo: $i=Q/\Delta t$, quindi $1\ \text{A}=1\ \text{C/s}$.`],
      ["F", r`Che cosa significa che la corrente $i$ in un lato vale $-3\ \text{A}$?`,
        r`che le cariche positive si muovono in verso opposto alla freccia di riferimento`, [r`che il bipolo sta erogando potenza`, r`che la misura è sbagliata: una corrente non può essere negativa`, r`che la corrente è alternata`],
        r`Il segno della corrente dipende solo dal verso di riferimento (la freccia) scelto: $i<0$ indica un flusso effettivo opposto alla freccia. Cambiando il verso della freccia la corrente diventa $+3\ \text{A}$.`],
      ["F", r`Se $u_{AB}=12\ \text{V}$, quanto vale $u_{BA}$?`,
        r`$-12\ \text{V}$`, [r`$12\ \text{V}$`, r`$0\ \text{V}$`, r`$24\ \text{V}$`],
        r`Invertendo l'ordine dei nodi la tensione cambia segno: $u_{BA}=-u_{AB}$.`],
      ["F", r`La tensione $u_{AB}$ tra due nodi è definita come:`,
        r`il lavoro per portare una carica da $A$ a $B$, diviso la carica`, [r`la carica che passa da $A$ a $B$ in un secondo`, r`la potenza scambiata tra $A$ e $B$`, r`il lavoro per portare una carica da $A$ a $B$, moltiplicato per la carica`],
        r`$u_{AB}=L_{AB}/q$, in joule al coulomb, cioè volt.`],
      ["M", r`Qual è l'ipotesi fondamentale che permette di parlare di "tensione tra due nodi" nella teoria dei circuiti?`,
        r`la tensione tra due punti non dipende dal percorso scelto per andare dall'uno all'altro`, [r`la corrente è la stessa in tutti i lati del circuito`, r`tutti i bipoli sono lineari`, r`la potenza totale del circuito è positiva`],
        r`Se il lavoro per unità di carica dipendesse dal percorso, la tensione $u_{AB}$ non sarebbe univoca. Nei circuiti si assume che non lo sia (campi variabili confinati dentro i componenti).`],
      ["F", r`Come si collega un amperometro per misurare la corrente in un lato?`,
        r`in serie al lato, in modo che la corrente da misurare lo attraversi`, [r`in parallelo al lato`, r`tra il lato e il nodo di riferimento`, r`indifferentemente in serie o in parallelo`],
        r`L'amperometro deve essere attraversato dalla corrente: va inserito in serie, aprendo il lato. Idealmente ha resistenza nulla.`],
      ["F", r`Come si collega un voltmetro per misurare $u_{AB}$?`,
        r`in parallelo, tra i nodi $A$ e $B$`, [r`in serie al bipolo tra $A$ e $B$`, r`in serie, tra $A$ e il nodo di riferimento`, r`solo dopo aver scollegato il bipolo`],
        r`Il voltmetro misura la differenza di potenziale tra i suoi morsetti: si collega in parallelo. Idealmente non assorbe corrente.`],
      ["M", r`Un amperometro misura $+2\ \text{A}$. Lo si gira, scambiando i suoi morsetti, senza cambiare il circuito. Che cosa legge?`,
        r`$-2\ \text{A}$`, [r`$+2\ \text{A}$`, r`$0\ \text{A}$`, r`$+4\ \text{A}$`],
        r`La corrente nel lato non cambia; cambia il verso rispetto al quale lo strumento la conta. La lettura cambia segno.`],
      ["M", r`Un voltmetro ha il morsetto $+$ sul nodo $B$ e il morsetto $-$ sul nodo $A$. Che cosa misura?`,
        r`$u_{BA}=-u_{AB}$`, [r`$u_{AB}$`, r`$|u_{AB}|$`, r`il potenziale assoluto di $B$`],
        r`Il voltmetro legge la tensione dal morsetto $+$ al morsetto $-$: qui $u_{BA}$.`],

      /* ---------- Kirchhoff ---------- */
      ["F", r`La legge di Kirchhoff delle correnti (KCL) esprime:`,
        r`che in una superficie chiusa non si accumula carica: la corrente entrante è uguale a quella uscente`, [r`che la somma delle tensioni in una maglia è nulla`, r`che la potenza totale si conserva`, r`che la corrente è la stessa in ogni lato`],
        r`KCL: $\sum i_{entranti}=\sum i_{uscenti}$ su ogni superficie chiusa (in particolare attorno a un nodo). Discende dalla conservazione della carica.`],
      ["F", r`La legge di Kirchhoff delle tensioni (KVL) afferma che:`,
        r`la somma delle tensioni lungo un percorso chiuso è nulla`, [r`la somma delle correnti in un nodo è nulla`, r`la tensione è la stessa su tutti i lati`, r`la somma delle tensioni dei generatori è nulla`],
        r`KVL: $u_{AB}+u_{BC}+\dots+u_{NA}=0$ su ogni maglia. È la conseguenza del fatto che la tensione non dipende dal percorso.`],
      ["M", r`Scrivendo la KVL su una maglia, con quale segno compare una tensione la cui freccia è opposta al verso di percorrenza scelto?`,
        r`con il segno meno`, [r`con il segno più`, r`non compare`, r`dipende dal tipo di bipolo`],
        r`Si fissa un verso di percorrenza: le tensioni concordi entrano con $+$, quelle opposte con $-$. Il risultato non dipende dal verso scelto (cambia solo il segno di tutta l'equazione).`],
      ["M", r`Un circuito è collegato al resto del mondo da un solo filo. Che cosa dice la KCL su quel filo?`,
        r`la corrente nel filo è nulla`, [r`la corrente nel filo è uguale alla corrente totale del circuito`, r`la corrente nel filo dipende dalla tensione`, r`non si può dire nulla senza conoscere i bipoli`],
        r`Una superficie chiusa attorno al circuito è attraversata da un solo filo: la corrente entrante deve uguagliare quella uscente, che è zero. Quindi $i=0$.`],
      ["M", r`Un tripolo ha le correnti $i_1$ e $i_2$ entranti nei morsetti 1 e 2. La corrente $i_3$, presa uscente dal morsetto 3, vale:`,
        r`$i_3=i_1+i_2$`, [r`$i_3=-(i_1+i_2)$`, r`$i_3=i_1-i_2$`, r`$i_3$ è indipendente da $i_1$ e $i_2$`],
        r`KCL sulla superficie che racchiude il tripolo: ciò che entra ($i_1+i_2$) esce dal terzo morsetto.`],
      ["F", r`Per un bipolo, la corrente che entra da un morsetto e quella che esce dall'altro sono:`,
        r`uguali in ogni istante`, [r`uguali solo in continua`, r`diverse se il bipolo è un generatore`, r`opposte di segno`],
        r`KCL applicata a una superficie che racchiude il bipolo: $i=i'$. Per questo si parla di "corrente del bipolo".`],
      ["M", r`Una superficie chiusa taglia tre fili, con correnti $i_1$, $i_2$, $i_3$ tutte orientate verso l'interno. Che cosa vale sempre?`,
        r`$i_1+i_2+i_3=0$`, [r`$i_1=i_2=i_3$`, r`$i_1+i_2=i_3$`, r`$i_1+i_2+i_3>0$`],
        r`Con tutte le correnti entranti la KCL dice che la loro somma è nulla: almeno una è negativa, cioè in realtà esce.`],
      ["F", r`Due bipoli si dicono in serie quando:`,
        r`sono attraversati dalla stessa corrente perché collegati in un nodo in cui non arriva nient'altro`, [r`hanno la stessa tensione ai capi`, r`sono collegati agli stessi due nodi`, r`hanno lo stesso valore di resistenza`],
        r`In un nodo con solo due bipoli la KCL impone che la corrente che entra da uno esca nell'altro: stessa corrente.`],
      ["F", r`Due bipoli si dicono in parallelo quando:`,
        r`sono collegati alla stessa coppia di nodi, quindi hanno la stessa tensione`, [r`sono attraversati dalla stessa corrente`, r`sono collegati in un nodo comune`, r`hanno la stessa potenza`],
        r`Stessi due nodi significa stessa tensione (KVL sulla maglia formata dai due bipoli).`],
      ["M", r`Le leggi di Kirchhoff valgono:`,
        r`per qualunque circuito, indipendentemente dalla natura dei bipoli`, [r`solo per circuiti con resistori`, r`solo in regime stazionario`, r`solo se i bipoli sono lineari`],
        r`KCL e KVL dipendono solo da come sono collegati i bipoli (topologia), non da cosa sono. Le proprietà dei bipoli entrano con le relazioni costitutive.`],

      /* ---------- grafi, alberi, equazioni ---------- */
      ["M", r`Un circuito ha $n$ nodi. Quante tensioni sono indipendenti?`,
        r`$n-1$`, [r`$n$`, r`$n+1$`, r`$l-n+1$`],
        r`Bastano le tensioni di $n-1$ lati che formano un albero (o i potenziali di $n-1$ nodi rispetto al riferimento): tutte le altre si ricavano con la KVL.`],
      ["M", r`Un circuito ha $n$ nodi e $l$ lati. Quante correnti sono indipendenti?`,
        r`$l-n+1$`, [r`$n-1$`, r`$l$`, r`$l-n$`],
        r`Le correnti dei lati del co-albero ($l-(n-1)$ lati) sono indipendenti; le altre si ricavano con la KCL.`],
      ["F", r`Che cos'è un albero di un circuito?`,
        r`un insieme di lati che collega tutti i nodi senza formare percorsi chiusi`, [r`un insieme di lati che forma una sola maglia`, r`l'insieme dei lati che contengono generatori`, r`il percorso più corto tra due nodi`],
        r`Un albero tocca tutti gli $n$ nodi con esattamente $n-1$ lati e non contiene maglie.`],
      ["M", r`Quanti lati ha un albero di un circuito con $n$ nodi?`,
        r`$n-1$`, [r`$n$`, r`$l-n+1$`, r`dipende dall'albero scelto`],
        r`Ogni albero di un grafo connesso con $n$ nodi ha sempre $n-1$ lati, qualunque sia la scelta.`],
      ["M", r`Che cosa si intende per co-albero?`,
        r`l'insieme dei lati che non appartengono all'albero scelto`, [r`un secondo albero disgiunto dal primo`, r`l'insieme dei nodi esclusi dall'albero`, r`l'insieme dei lati con i generatori`],
        r`Se l'albero ha $n-1$ lati, il co-albero ne ha $l-n+1$. Le loro correnti sono le correnti indipendenti.`],
      ["D", r`Perché le tensioni dei lati d'albero permettono di calcolare tutte le altre tensioni?`,
        r`perché ogni lato di co-albero chiude con l'albero esattamente una maglia, su cui si scrive la KVL`, [r`perché i lati d'albero contengono tutti i generatori`, r`perché nei lati d'albero la corrente è nulla`, r`perché le tensioni del co-albero sono sempre nulle`],
        r`Aggiungendo all'albero un lato del co-albero si forma una sola maglia: la KVL su quella maglia dà la tensione del lato aggiunto in funzione delle tensioni d'albero.`],
      ["D", r`Perché le correnti del co-albero permettono di calcolare tutte le altre correnti?`,
        r`perché togliendo un lato d'albero si separano i nodi in due gruppi, e la KCL sul taglio esprime quella corrente tramite le correnti di co-albero`, [r`perché le correnti d'albero sono sempre nulle`, r`perché nel co-albero ci sono tutti i nodi`, r`perché le correnti d'albero dipendono solo dalle tensioni`],
        r`Ogni lato d'albero definisce un taglio (insieme di lati che separa il grafo) che contiene, oltre a lui, solo lati di co-albero: la KCL su quel taglio dà la sua corrente.`],
      ["M", r`Qual è l'albero più comodo per descrivere le tensioni di un circuito?`,
        r`quello "a stella": tutti i lati (anche fittizi) dal nodo di riferimento agli altri nodi, cioè i potenziali di nodo`, [r`quello con più generatori`, r`quello che contiene il lato più lungo`, r`un albero che chiude almeno una maglia`],
        r`Con un nodo di riferimento a potenziale zero, le $n-1$ tensioni indipendenti sono i potenziali degli altri nodi e ogni tensione si scrive $u_{AB}=V_A-V_B$.`],
      ["D", r`Un circuito ha $l$ lati. Quante sono in tutto le incognite e come si ottengono altrettante equazioni?`,
        r`$2l$ incognite (una tensione e una corrente per lato): $n-1$ KCL, $l-n+1$ KVL e $l$ relazioni costitutive`, [r`$l$ incognite: $l$ equazioni KCL`, r`$2l$ incognite: $l$ KCL e $l$ KVL`, r`$n$ incognite: le KCL ai nodi`],
        r`$(n-1)+(l-n+1)+l=2l$: le leggi di Kirchhoff danno $l$ equazioni topologiche, le relazioni costitutive le altre $l$.`],
      ["M", r`Con le sole leggi di Kirchhoff si possono sempre calcolare tutte le tensioni e correnti di un circuito?`,
        r`no: servono anche le relazioni costitutive dei bipoli`, [r`sì, sempre`, r`sì, se il circuito ha un solo generatore`, r`sì, se il numero di nodi è pari`],
        r`KCL e KVL danno solo $l$ equazioni indipendenti su $2l$ incognite. Le relazioni tensione-corrente dei componenti completano il sistema.`],

      /* ---------- potenziali ---------- */
      ["F", r`Scelto un nodo di riferimento a potenziale nullo, come si calcola la tensione $u_{AB}$?`,
        r`$u_{AB}=V_A-V_B$`, [r`$u_{AB}=V_B-V_A$`, r`$u_{AB}=V_A+V_B$`, r`$u_{AB}=V_A\cdot V_B$`],
        r`Il potenziale di un nodo è la sua tensione verso il riferimento; la tensione tra due nodi è la differenza dei potenziali.`],
      ["M", r`Se si cambia il nodo di riferimento dei potenziali, che cosa succede?`,
        r`tutti i potenziali cambiano della stessa costante, mentre le tensioni restano uguali`, [r`cambiano tutte le tensioni`, r`cambiano le correnti`, r`non cambia nulla, neppure i potenziali`],
        r`$V'_k=V_k-V_{rif}$ per ogni nodo: la differenza $V_A-V_B$ non cambia.`],
      ["M", r`Qual è la differenza tra potenziale e tensione?`,
        r`il potenziale appartiene a un nodo (rispetto al riferimento), la tensione a una coppia di nodi`, [r`il potenziale si misura in volt, la tensione in joule`, r`la tensione esiste solo ai capi dei generatori`, r`non c'è differenza: sono due nomi della stessa cosa`],
        r`Entrambi si misurano in volt, ma $V_A$ dipende dal riferimento scelto, $u_{AB}$ no.`],
      ["F", r`Che cosa vale la tensione tra due punti di uno stesso conduttore ideale (cortocircuito)?`,
        r`zero`, [r`la tensione del generatore`, r`dipende dalla corrente`, r`è indeterminata`],
        r`Un conduttore ideale ha $u=0$ qualunque sia la corrente: i due punti sono di fatto lo stesso nodo.`],

      /* ---------- potenza e convenzioni ---------- */
      ["F", r`La potenza istantanea di un bipolo si calcola come:`,
        r`$p=u\cdot i$, in watt`, [r`$p=u/i$, in ohm`, r`$p=u+i$, in watt`, r`$p=u\cdot i$, in joule`],
        r`Tensione per corrente: $\text{V}\cdot\text{A}=\text{J/C}\cdot\text{C/s}=\text{J/s}=\text{W}$.`],
      ["M", r`Nella convenzione degli utilizzatori, come sono disposte le frecce di tensione e corrente?`,
        r`la corrente entra nel morsetto indicato dalla freccia della tensione (il "$+$")`, [r`la corrente esce dal morsetto "$+$"`, r`tensione e corrente hanno frecce parallele e concordi esternamente`, r`la corrente è sempre positiva`],
        r`Con la corrente che entra nel morsetto $+$, il prodotto $p=u\,i$ è la potenza assorbita dal bipolo.`],
      ["M", r`In convenzione degli utilizzatori un bipolo ha $p=u\,i=-20\ \text{W}$. Che cosa sta facendo?`,
        r`eroga $20\ \text{W}$ al resto del circuito`, [r`assorbe $20\ \text{W}$`, r`assorbe $-20\ \text{W}$ dalla rete, cioè dissipa`, r`non scambia potenza`],
        r`In convenzione utilizzatori $u\,i$ è la potenza assorbita: un valore negativo significa che il bipolo eroga.`],
      ["M", r`In convenzione dei generatori un bipolo ha $u\,i=+50\ \text{W}$. Che cosa significa?`,
        r`il bipolo eroga $50\ \text{W}$`, [r`il bipolo assorbe $50\ \text{W}$`, r`il bipolo è un resistore`, r`il bipolo non scambia potenza`],
        r`In convenzione dei generatori (corrente uscente dal morsetto $+$) il prodotto $u\,i$ è la potenza erogata.`],
      ["F", r`Un resistore in convenzione degli utilizzatori ha potenza $p=R\,i^2$. Che segno ha?`,
        r`sempre positivo o nullo: il resistore assorbe sempre`, [r`sempre negativo`, r`dipende dal verso della corrente`, r`positivo solo se $u>0$`],
        r`$R>0$ e $i^2\ge0$: un resistore non può erogare potenza, la dissipa per effetto Joule.`],
      ["M", r`Un bipolo è descritto in convenzione dei generatori. La potenza che assorbe vale:`,
        r`$-u\,i$`, [r`$u\,i$`, r`$|u\,i|$`, r`$u/i$`],
        r`Potenza assorbita e potenza erogata sono opposte: in convenzione dei generatori $u\,i$ è erogata, quindi l'assorbita è $-u\,i$.`],
      ["F", r`Che cosa afferma il teorema di conservazione della potenza in un circuito?`,
        r`la somma delle potenze assorbite da tutti i bipoli è nulla in ogni istante`, [r`la potenza dei generatori è sempre maggiore di quella dei resistori`, r`la potenza è la stessa in tutti i bipoli`, r`la potenza totale cresce nel tempo`],
        r`$\sum_k p_k=0$ con tutte le potenze prese come assorbite: la potenza erogata da alcuni bipoli è assorbita dagli altri.`],
      ["D", r`Da che cosa discende il teorema di conservazione della potenza nei circuiti?`,
        r`dalle sole leggi di Kirchhoff, indipendentemente dalla natura dei bipoli`, [r`dalla legge di Ohm`, r`dal fatto che i resistori dissipano`, r`dall'equilibrio termico del circuito`],
        r`Scrivendo le tensioni come differenze di potenziali (KVL) e raccogliendo per nodo, ogni nodo contribuisce $V_k\sum i=0$ (KCL). Vale quindi per qualsiasi bipolo, anche non lineare.`],
      ["M", r`Un generatore eroga $100\ \text{W}$ a due soli resistori. Il primo assorbe $60\ \text{W}$. Quanto assorbe il secondo?`,
        r`$40\ \text{W}$`, [r`$60\ \text{W}$`, r`$160\ \text{W}$`, r`$100\ \text{W}$`],
        r`Conservazione della potenza: $100=60+P_2$, quindi $P_2=40\ \text{W}$.`],
      ["F", r`Che cosa si ottiene integrando nel tempo la potenza istantanea $p(t)$?`,
        r`l'energia scambiata, in joule`, [r`la carica, in coulomb`, r`la tensione media`, r`la corrente efficace`],
        r`$W=\int_{t_1}^{t_2}p(t)\,dt$. A potenza costante $W=P\,\Delta t$.`],
      ["M", r`A quanti joule corrisponde $1\ \text{kWh}$?`,
        r`$3{,}6\cdot10^{6}\ \text{J}$`, [r`$1000\ \text{J}$`, r`$3600\ \text{J}$`, r`$3{,}6\cdot10^{3}\ \text{kJ}^2$`],
        r`$1\ \text{kWh}=1000\ \text{W}\cdot3600\ \text{s}=3{,}6\cdot10^6\ \text{J}$.`],

      /* ---------- wattmetro, Aron, potenziali e potenza ---------- */
      ["M", r`Il wattmetro misura la potenza perché:`,
        r`misura insieme la corrente (circuito amperometrico in serie) e la tensione (circuito voltmetrico in parallelo) e ne fa il prodotto`, [r`misura solo la corrente e la moltiplica per una resistenza interna nota`, r`misura il calore sviluppato`, r`misura solo la tensione`],
        r`Ha due circuiti: uno attraversato dalla corrente del lato, uno sottoposto alla tensione. La lettura è $W=u\,i$ secondo i versi dei suoi morsetti.`],
      ["M", r`Con il metodo di Aron, quanti wattmetri servono per misurare la potenza assorbita da un tripolo?`,
        r`due`, [r`uno`, r`tre`, r`quattro`],
        r`Con un morsetto (per esempio $B$) come riferimento, $P=u_{AB}\,i_A+u_{CB}\,i_C$: due prodotti, due wattmetri.`],
      ["D", r`Nel metodo di Aron con il morsetto $B$ come comune, quali grandezze misurano i due wattmetri?`,
        r`$W_1=u_{AB}\,i_A$ e $W_2=u_{CB}\,i_C$, e la potenza totale è $W_1+W_2$`, [r`$W_1=u_{AB}\,i_B$ e $W_2=u_{CB}\,i_B$`, r`$W_1=u_{AC}\,i_A$ e $W_2=u_{AC}\,i_C$, e $P=W_1-W_2$`, r`$W_1=u_{AB}\,i_A$ e $W_2=u_{BC}\,i_C$, e $P=W_1\cdot W_2$`],
        r`Ogni wattmetro ha l'amperometrico su un filo e il voltmetrico tra quel filo e il filo comune $B$.`],
      ["D", r`Perché nel metodo di Aron non serve misurare la corrente nel morsetto $B$?`,
        r`perché per la KCL $i_B=-(i_A+i_C)$, e prendendo $B$ come riferimento il suo contributo $V_B\,i_B$ è nullo`, [r`perché nel morsetto $B$ la corrente è sempre nulla`, r`perché la tensione $u_{AC}$ è nulla`, r`perché il terzo wattmetro darebbe sempre lettura negativa`],
        r`$P=V_A i_A+V_B i_B+V_C i_C$; scegliendo $V_B=0$ resta $P=u_{AB}i_A+u_{CB}i_C$.`],
      ["D", r`Generalizzando il metodo di Aron, quanti wattmetri servono per misurare la potenza assorbita da un $m$-polo (componente con $m$ morsetti)?`,
        r`$m-1$`, [r`$m$`, r`$2m$`, r`sempre 2`],
        r`Prendendo un morsetto come riferimento il suo potenziale è nullo e il suo termine sparisce: restano $m-1$ prodotti tensione-corrente.`],
      ["M", r`Con i potenziali di nodo, la potenza assorbita da un bipolo collegato ai nodi $A$ e $B$ (correnti $i_A$ e $i_B$ entranti) è:`,
        r`$P=V_A\,i_A+V_B\,i_B$, che con $i_B=-i_A$ diventa $(V_A-V_B)\,i_A$`, [r`$P=V_A\,i_B+V_B\,i_A$`, r`$P=(V_A+V_B)\,i_A$`, r`$P=V_A\,V_B/i_A$`],
        r`Ogni morsetto porta una "potenza" $V_k i_k$ (con corrente entrante); sommando e usando la KCL si ritrova $u_{AB}\,i$.`],
      ["M", r`Un wattmetro inserito su un bipolo dà una lettura negativa. Che cosa significa, se i suoi morsetti sono in convenzione utilizzatori rispetto al bipolo?`,
        r`il bipolo sta erogando potenza invece di assorbirla`, [r`lo strumento è guasto`, r`il bipolo è un resistore`, r`la tensione è nulla`],
        r`La lettura è la potenza assorbita secondo i versi dello strumento: negativa significa potenza che esce dal bipolo.`],
      ["F", r`Che cos'è un nodo in un circuito?`,
        r`un punto in cui sono collegati i morsetti di due o più bipoli`, [r`un percorso chiuso`, r`un bipolo con resistenza nulla`, r`il punto in cui la tensione è massima`],
        r`I nodi sono i punti di collegamento; i lati sono i bipoli che li uniscono.`],
      ["F", r`Che cos'è una maglia?`,
        r`un percorso chiuso formato da lati del circuito`, [r`un insieme di lati che tocca tutti i nodi senza chiudersi`, r`un nodo con tre o più lati`, r`un generatore con la sua resistenza interna`],
        r`Su ogni maglia si può scrivere la KVL.`],
      ["M", r`In regime stazionario un conduttore cambia sezione lungo il percorso. La corrente nelle diverse sezioni è:`,
        r`la stessa in ogni sezione`, [r`maggiore dove la sezione è più grande`, r`maggiore dove la sezione è più piccola`, r`nulla dove la sezione cambia`],
        r`Ogni tratto è in serie al successivo: per la KCL la corrente che entra in un tratto ne esce. Cambia la densità di corrente, non la corrente.`],
      ["D", r`In un circuito ogni bipolo è descritto in convenzione utilizzatori. La somma di tutti i prodotti $u_k\,i_k$ vale zero. Questo resta vero se alcune correnti sono scelte in convenzione dei generatori, sommando ancora i prodotti $u_k\,i_k$ così come sono?`,
        r`no: per quei bipoli bisogna cambiare segno al prodotto prima di sommare`, [r`sì, il segno delle frecce non conta`, r`sì, ma solo in continua`, r`no, il teorema non vale più in alcun modo`],
        r`Il teorema vale con tutte le potenze espresse nello stesso modo (tutte assorbite). Per i bipoli in convenzione dei generatori la potenza assorbita è $-u_k i_k$.`],

      ["D", r`Scrivendo la KCL per tutti gli $n$ nodi di un circuito, una delle equazioni risulta sempre dipendente dalle altre. Perché?`,
        r`ogni corrente di lato esce da un nodo ed entra in un altro, quindi sommando tutte le $n$ equazioni si ottiene l'identità $0=0$`, [r`perché il nodo di riferimento ha corrente nulla`, r`perché le correnti dei generatori non compaiono nella KCL`, r`perché un nodo ha sempre un solo lato`],
        r`Ogni lato compare in esattamente due equazioni, con segni opposti: la somma di tutte è identicamente nulla, quindi le indipendenti sono $n-1$.`],
      ["D", r`Perché le maglie "fondamentali" (ognuna formata dall'albero più un solo lato di co-albero) danno equazioni KVL indipendenti?`,
        r`perché ciascuna contiene un lato di co-albero che non compare in nessun'altra`, [r`perché nessuna contiene lati d'albero`, r`perché hanno tutte lo stesso numero di lati`, r`perché in ognuna c'è un generatore`],
        r`Il lato di co-albero esclusivo di ogni maglia non può essere eliminato combinando le altre equazioni: sono $l-n+1$ equazioni indipendenti.`],
      ["D", r`Un tripolo ha i morsetti ai potenziali $V_A=10\ \text{V}$, $V_B=0$, $V_C=5\ \text{V}$; le correnti entranti sono $i_A=2\ \text{A}$ e $i_C=-1\ \text{A}$. Quanta potenza assorbe?`,
        r`$15\ \text{W}$`, [r`$25\ \text{W}$`, r`$20\ \text{W}$`, r`$5\ \text{W}$`],
        r`$P=V_Ai_A+V_Bi_B+V_Ci_C=10\cdot2+0\cdot i_B+5\cdot(-1)=15\ \text{W}$. Con $V_B=0$ non serve conoscere $i_B$ (è l'idea del metodo di Aron).`],
      ["D", r`Un bipolo è descritto in convenzione degli utilizzatori. Si inverte solo la freccia della corrente. Che cosa cambia?`,
        r`la descrizione passa in convenzione dei generatori: $u\,i$ cambia segno e ora indica la potenza erogata, ma la potenza fisica scambiata è la stessa`, [r`il bipolo inizia a erogare potenza`, r`la tensione cambia segno`, r`niente: il prodotto $u\,i$ resta uguale`],
        r`I versi di riferimento sono una scelta di chi scrive le equazioni: cambiano i segni dei numeri, non il comportamento del circuito.`],
      ["D", r`In un nodo convergono quattro lati. È possibile che, con tutte le frecce orientate verso il nodo, le quattro correnti valgano tutte $+1\ \text{A}$?`,
        r`no: con tutte le frecce entranti la somma deve essere zero, quindi almeno una corrente deve essere negativa o tutte nulle`, [r`sì, se nel nodo c'è un generatore`, r`sì, in regime variabile`, r`sì, se le correnti sono alternate`],
        r`La KCL vale in ogni istante e per ogni circuito: $\sum i_{entranti}=0$. Quattro correnti positive darebbero $4\ \text{A}$ che si accumulano nel nodo.`],
      ["M", r`Un sottocircuito è collegato al resto della rete solo da due fili. Che relazione c'è tra le correnti nei due fili?`,
        r`la corrente che entra da un filo esce dall'altro: si comporta come un bipolo`, [r`le due correnti sono indipendenti`, r`le due correnti sono sempre nulle`, r`la somma delle due correnti entranti è pari alla corrente del generatore interno`],
        r`KCL sulla superficie che racchiude il sottocircuito: $i_{entrante}=i_{uscente}$. Per questo qualunque parte di rete vista da due morsetti è un bipolo.`],
      ["D", r`Un circuito ha $4$ nodi e $6$ lati. Si scelgono come incognite i potenziali dei nodi (uno è il riferimento). Quante sono le incognite di tensione e quante KVL restano da scrivere?`,
        r`$3$ potenziali; nessuna KVL, perché scrivere le tensioni come differenze di potenziali la soddisfa automaticamente`, [r`$4$ potenziali e $3$ KVL`, r`$3$ potenziali e $3$ KVL`, r`$6$ potenziali e nessuna KVL`],
        r`Con $u_{AB}=V_A-V_B$ ogni somma lungo una maglia si annulla da sola. Restano $n-1=3$ KCL più le relazioni costitutive.`],

      /* ---------- GENERATE ---------- */
      () => { const q = rnd(2, 60, 2), t = rnd(1, 10); const c = q / t;
        const m = G.mc(c, [q * t, t / q, c * 2, c / 2], A);
        return ["F", r`Attraverso una sezione di un conduttore passano $${n(q)}\ \text{C}$ in $${n(t)}\ \text{s}$, con flusso costante. La corrente vale:`, m.good, m.bad,
          r`$i=Q/\Delta t=${n(q)}/${n(t)}=${n(c)}\ \text{A}$.`]; },
      () => { const i = rnd(0.5, 5, 0.5), t = int(2, 40); const q = i * t;
        const m = G.mc(q, [i / t, t / i, q * 60, q / 2], C);
        return ["F", r`Una corrente costante di $${n(i)}\ \text{A}$ circola per $${t}\ \text{s}$. Quanta carica attraversa una sezione del filo?`, m.good, m.bad,
          r`$Q=i\,\Delta t=${n(i)}\cdot${t}=${n(q)}\ \text{C}$.`]; },
      () => { const q = int(2, 40) * 10, i = pick([0.5, 2, 4, 5]); const t = q / i;
        const m = G.mc(t, [q * i, i / q, t / 60, t * 2], S);
        return ["F", r`Quanto tempo serve a una corrente costante di $${n(i)}\ \text{A}$ per trasportare $${q}\ \text{C}$?`, m.good, m.bad,
          r`$\Delta t=Q/i=${q}/${n(i)}=${n(t)}\ \text{s}$.`]; },
      () => { const i = pick([1, 2, 5, 10]) * 1e-3, t = pick([1, 2, 10]); const N = i * t / 1.602e-19;
        const fmt = (x) => "$" + n(x) + "$";
        const m = G.mc(N, [N / 1000, N * 1000, i * t * 1.602e-19, N / t / t], fmt);
        return ["M", r`Una corrente di $${n(i * 1000)}\ \text{mA}$ scorre per $${t}\ \text{s}$. Quanti elettroni (carica $1{,}602\cdot10^{-19}\ \text{C}$) attraversano una sezione?`, m.good, m.bad,
          r`$Q=i\,t=${n(i * t)}\ \text{C}$; $N=Q/e=${n(N)}$ elettroni.`]; },
      () => { const mah = pick([1000, 2000, 2500, 3000, 4000, 5000]); const q = mah * 3.6;
        const m = G.mc(q, [mah / 1000, mah * 3600, mah * 0.06, q * 1000], C);
        return ["M", r`Una batteria ha capacità $${mah}\ \text{mAh}$. A quanta carica corrisponde?`, m.good, m.bad,
          r`$1\ \text{mAh}=10^{-3}\ \text{A}\cdot3600\ \text{s}=3{,}6\ \text{C}$, quindi $Q=${mah}\cdot3{,}6=${n(q)}\ \text{C}$.`]; },
      () => { const p = pick([500, 1000, 1500, 2000, 2500]), h = pick([0.5, 1, 2, 3, 4]); const kwh = p * h / 1000; const J = p * h * 3600;
        const fmt = (x) => "$" + u(x, r`\text{kWh}`) + "\\ (" + n(x * 3.6e6) + r`\ \text{J})$`;
        const m = G.mc(kwh, [kwh * 1000, kwh / 60, kwh * 60, kwh * 3.6], fmt);
        return ["F", r`Un apparecchio assorbe $${p}\ \text{W}$ costanti per $${n(h)}\ \text{h}$. L'energia assorbita è:`, m.good, m.bad,
          r`$W=P\,t=${n(p / 1000)}\ \text{kW}\cdot${n(h)}\ \text{h}=${n(kwh)}\ \text{kWh}$, cioè $${n(J)}\ \text{J}$.`]; },
      () => { const p = pick([800, 1200, 2000, 2200]), h = pick([2, 3, 4, 5]), d = pick([20, 30]), c = pick([0.2, 0.25, 0.3]); const cost = p / 1000 * h * d * c;
        const fmt = (x) => "$" + u(x, r`\text{euro}`) + "$";
        const m = G.mc(cost, [cost * 1000, p * h * d * c / 100, cost / d, cost * 3.6], fmt);
        return ["M", r`Una stufa da $${p}\ \text{W}$ funziona $${h}$ ore al giorno per $${d}$ giorni. Con l'energia a $${n(c)}\ \text{euro/kWh}$, quanto costa?`, m.good, m.bad,
          r`Energia: $${n(p / 1000)}\ \text{kW}\cdot${h * d}\ \text{h}=${n(p / 1000 * h * d)}\ \text{kWh}$; costo $${n(p / 1000 * h * d)}\cdot${n(c)}=${n(cost)}\ \text{euro}$.`]; },
      () => { const a = rnd(1, 9), b = rnd(1, 9), c2 = rnd(1, 9); const d = a + b - c2;
        const m = G.mc(d, [a + b + c2, -d, c2 - a + b, a - b + c2], A);
        return ["F", r`In un nodo entrano le correnti $i_1=${a}\ \text{A}$ e $i_2=${b}\ \text{A}$ ed esce la corrente $i_3=${c2}\ \text{A}$. Quanto vale la corrente $i_4$, presa uscente dal nodo?`, m.good, m.bad,
          r`KCL: entranti = uscenti, $${a}+${b}=${c2}+i_4$, quindi $i_4=${n(d)}\ \text{A}$${d < 0 ? " (negativa: in realtà entra nel nodo)" : ""}.`]; },
      () => { const a = rnd(0.2, 3, 0.1), b = int(100, 900), c2 = rnd(0.5, 4, 0.5); const tot = a + b / 1000 + c2;
        const m = G.mc(tot, [a + b + c2, a + c2, tot - 2 * b / 1000, a + b / 100 + c2], A);
        return ["M", r`Tre lati entrano in un nodo con correnti entranti $${n(a)}\ \text{A}$, $${b}\ \text{mA}$ e $${n(c2)}\ \text{A}$. Un quarto lato porta via tutta la corrente. Quanto vale?`, m.good, m.bad,
          r`Attenzione alle unità: $${b}\ \text{mA}=${n(b / 1000)}\ \text{A}$. Somma: $${n(tot)}\ \text{A}$.`]; },
      () => { const i1 = int(-6, 8), i2 = int(-6, 8); const i3 = -(i1 + i2);
        if (i1 === 0 || i2 === 0 || i3 === 0) return ["F", r`Tre lati convergono in un nodo, con correnti $i_1=2\ \text{A}$ e $i_2=3\ \text{A}$ entranti. La corrente $i_3$, presa anch'essa entrante, vale:`, r`$-5\ \text{A}$`, [r`$5\ \text{A}$`, r`$1\ \text{A}$`, r`$-1\ \text{A}$`], r`Con tutte le correnti entranti $i_1+i_2+i_3=0$, quindi $i_3=-5\ \text{A}$: in realtà esce.`];
        const m = G.mc(i3, [-i3, i1 - i2, i2 - i1, i1 + i2 + 1], A);
        return ["F", r`Tre lati convergono in un nodo, con correnti $i_1=${i1}\ \text{A}$ e $i_2=${i2}\ \text{A}$ entranti. La corrente $i_3$, presa anch'essa entrante, vale:`, m.good, m.bad,
          r`Con tutte le correnti entranti $i_1+i_2+i_3=0$, quindi $i_3=-(${i1}${i2 < 0 ? "" : "+"}${i2})=${i3}\ \text{A}$.`]; },
      () => { const u1 = int(2, 15), u2 = int(2, 15), u4 = int(1, 12); const u3 = -u1 + u2 - u4;
        const m = G.mc(u3, [u1 + u2 + u4, -u3, u1 - u2 + u4, u1 + u2 - u4], V);
        return ["M", r`In una maglia $A$-$B$-$C$-$D$, percorsa nel verso $A\to B\to C\to D\to A$, le tensioni sono $u_1=u_{AB}=${u1}\ \text{V}$, $u_2=u_{CB}=${u2}\ \text{V}$, $u_3=u_{CD}$ e $u_4=u_{DA}=${u4}\ \text{V}$. Quanto vale $u_3$?`, m.good, m.bad,
          r`KVL: $u_{AB}+u_{BC}+u_{CD}+u_{DA}=0$, con $u_{BC}=-u_2$. Quindi $${u1}-${u2}+u_3+${u4}=0$ e $u_3=${u3}\ \text{V}$.`]; },
      () => { const a = int(3, 20), b = int(3, 20), c2 = int(3, 20), d = int(3, 20); const e = a - b + c2 - d;
        const m = G.mc(-e, [e, a + b + c2 + d, -(a + b + c2 + d), a + b - c2 - d], V);
        return ["M", r`Lungo una maglia chiusa di cinque bipoli, percorsa in un verso, quattro tensioni hanno valori $+${a}$, $-${b}$, $+${c2}$, $-${d}\ \text{V}$ (già con il segno rispetto al verso di percorrenza). Quanto vale la quinta, con lo stesso criterio di segno?`, m.good, m.bad,
          r`La somma con segno lungo la maglia è nulla: $${a}-${b}+${c2}-${d}+u_5=0$, quindi $u_5=${n(-e)}\ \text{V}$.`]; },
      () => { const va = int(-10, 30), vb = int(-10, 30); if (va === vb) return ["F", r`I potenziali dei nodi $A$ e $B$ sono $V_A=10\ \text{V}$ e $V_B=4\ \text{V}$. Quanto vale $u_{AB}$?`, r`$6\ \text{V}$`, [r`$-6\ \text{V}$`, r`$14\ \text{V}$`, r`$40\ \text{V}$`], r`$u_{AB}=V_A-V_B=10-4=6\ \text{V}$.`];
        const m = G.mc(va - vb, [vb - va, va + vb, -(va + vb), va * vb], V);
        return ["F", r`I potenziali dei nodi $A$ e $B$, rispetto al nodo di riferimento, sono $V_A=${va}\ \text{V}$ e $V_B=${vb}\ \text{V}$. Quanto vale $u_{AB}$?`, m.good, m.bad,
          r`$u_{AB}=V_A-V_B=${va}-(${vb})=${va - vb}\ \text{V}$.`]; },
      () => { const va = int(5, 40), uab = int(-15, 25); const vb = va - uab;
        const m = G.mc(vb, [va + uab, uab - va, -vb, uab], V);
        return ["M", r`Il nodo $A$ ha potenziale $V_A=${va}\ \text{V}$ e la tensione $u_{AB}$ vale $${uab}\ \text{V}$. Qual è il potenziale di $B$?`, m.good, m.bad,
          r`$u_{AB}=V_A-V_B$, quindi $V_B=V_A-u_{AB}=${va}-(${uab})=${vb}\ \text{V}$.`]; },
      () => { const ab = int(-12, 20), bc = int(-12, 20); const ac = ab + bc;
        const m = G.mc(ac, [ab - bc, bc - ab, -ac, ab * bc], V);
        return ["F", r`Sono note $u_{AB}=${ab}\ \text{V}$ e $u_{BC}=${bc}\ \text{V}$. Quanto vale $u_{AC}$?`, m.good, m.bad,
          r`$u_{AC}=V_A-V_C=(V_A-V_B)+(V_B-V_C)=u_{AB}+u_{BC}=${ac}\ \text{V}$ (è la KVL sulla maglia $A$-$B$-$C$).`]; },
      () => { const x = int(-20, 20) || 7;
        const m = G.mc(-x, [x, 0, 2 * x, x / 2], V);
        return ["F", r`Se $u_{AB}=${x}\ \text{V}$, quanto vale $u_{BA}$?`, m.good, m.bad, r`$u_{BA}=-u_{AB}=${-x}\ \text{V}$.`]; },
      () => { const nn = int(3, 12);
        const fmt = (x) => "$" + x + "$";
        const m = G.mc(nn - 1, [nn, nn + 1, nn - 2, 2 * nn], fmt);
        return ["F", r`Un circuito ha $${nn}$ nodi. Quante equazioni KCL indipendenti si possono scrivere?`, m.good, m.bad,
          r`Le KCL indipendenti sono $n-1=${nn - 1}$: l'equazione dell'ultimo nodo è la somma (cambiata di segno) delle altre.`]; },
      () => { const nn = int(3, 9), l = nn + int(1, 7);
        const fmt = (x) => "$" + x + "$";
        const m = G.mc(l - nn + 1, [nn - 1, l - nn, l, l + nn - 1], fmt);
        return ["M", r`Un circuito ha $${nn}$ nodi e $${l}$ lati. Quante equazioni KVL indipendenti si possono scrivere (cioè quante maglie indipendenti ci sono)?`, m.good, m.bad,
          r`Le KVL indipendenti sono $l-n+1=${l}-${nn}+1=${l - nn + 1}$, una per ogni lato del co-albero.`]; },
      () => { const nn = int(3, 10), l = nn + int(1, 8);
        const fmt = (x) => "$" + x + "$";
        const m = G.mc(nn - 1, [l - nn + 1, nn, l - 1, l], fmt);
        return ["F", r`Un circuito ha $${nn}$ nodi e $${l}$ lati. Quanti lati ha un suo albero?`, m.good, m.bad,
          r`Un albero ha sempre $n-1=${nn - 1}$ lati; il co-albero ne ha $l-n+1=${l - nn + 1}$.`]; },
      () => { const nn = int(3, 10), l = nn + int(1, 8);
        const fmt = (x) => "$" + x + "$";
        const m = G.mc(l - nn + 1, [nn - 1, l - nn, nn, l + 1], fmt);
        return ["M", r`Un circuito ha $${nn}$ nodi e $${l}$ lati. Quanti lati ha il co-albero?`, m.good, m.bad,
          r`Co-albero = lati non nell'albero: $l-(n-1)=${l}-${nn - 1}=${l - nn + 1}$.`]; },
      () => { const l = int(4, 15);
        const fmt = (x) => "$" + x + "$";
        const m = G.mc(2 * l, [l, l + 1, 4 * l, 2 * l - 1], fmt);
        return ["M", r`Un circuito ha $${l}$ lati. Quante incognite (tensioni e correnti di lato) ci sono in tutto?`, m.good, m.bad,
          r`Una tensione e una corrente per lato: $2l=${2 * l}$ incognite, risolte da $l$ equazioni di Kirchhoff e $l$ relazioni costitutive.`]; },
      () => { const uu = int(-24, 24) || 12, ii = rnd(-5, 5, 0.5) || 2; const p = uu * ii;
        const m = G.mc(p, [-p, uu / ii, Math.abs(p) * (p > 0 ? 2 : -2), uu + ii], W);
        return ["M", r`In convenzione degli utilizzatori un bipolo ha $u=${uu}\ \text{V}$ e $i=${n(ii)}\ \text{A}$. Quanto vale la potenza assorbita?`, m.good, m.bad,
          r`In convenzione utilizzatori $p_{ass}=u\,i=${n(p)}\ \text{W}$${p < 0 ? `: negativa, quindi il bipolo eroga $${n(-p)}\ \text{W}$` : ""}.`]; },
      () => { const uu = int(5, 30), ii = rnd(-4, 4, 0.5) || 1.5; const p = uu * ii;
        const m = G.mc(-p, [p, uu / ii, 2 * p, uu + ii], W);
        return ["M", r`In convenzione dei generatori un bipolo ha $u=${uu}\ \text{V}$ e $i=${n(ii)}\ \text{A}$. Quanto vale la potenza che il bipolo assorbe?`, m.good, m.bad,
          r`In convenzione generatori $u\,i=${n(p)}\ \text{W}$ è la potenza erogata; quella assorbita è l'opposta, $${n(-p)}\ \text{W}$.`]; },
      () => { const e = int(6, 48), i = rnd(0.5, 6, 0.5); const p = e * i;
        const m = G.mc(p, [-p, e / i, p / 2, e + i], W);
        return ["F", r`Un generatore ideale di tensione da $${e}\ \text{V}$ è attraversato da $${n(i)}\ \text{A}$, che escono dal suo morsetto positivo. Quanta potenza eroga?`, m.good, m.bad,
          r`La corrente esce dal morsetto $+$: è la convenzione dei generatori, quindi $P_{erog}=E\,i=${n(p)}\ \text{W}$.`]; },
      () => { const pg = int(5, 30) * 10, p1 = int(1, Math.floor(pg / 20)) * 10, p2 = int(1, Math.floor(pg / 20)) * 10; const p3 = pg - p1 - p2;
        const m = G.mc(p3, [pg + p1 + p2, p1 + p2, pg - p1, -p3 === p3 ? pg : -p3], W);
        return ["F", r`In un circuito un solo generatore eroga $${pg}\ \text{W}$; ci sono altri tre bipoli. Due assorbono $${p1}\ \text{W}$ e $${p2}\ \text{W}$. Quanto assorbe il terzo?`, m.good, m.bad,
          r`Conservazione: potenza erogata = somma delle assorbite, $${pg}=${p1}+${p2}+P_3$, quindi $P_3=${p3}\ \text{W}$${p3 < 0 ? " (negativa: in realtà eroga)" : ""}.`]; },
      () => { const ps = [int(-40, 80), int(-40, 80), int(-40, 80)]; const x = -(ps[0] + ps[1] + ps[2]);
        const m = G.mc(x, [-x, ps[0] + ps[1] - ps[2], Math.abs(x) + 10, x + 20], W);
        return ["M", r`In un circuito con quattro bipoli, tutti in convenzione degli utilizzatori, tre hanno $u\,i$ pari a $${ps[0]}\ \text{W}$, $${ps[1]}\ \text{W}$ e $${ps[2]}\ \text{W}$. Quanto vale $u\,i$ per il quarto?`, m.good, m.bad,
          r`Tutte assorbite: $\sum p_k=0$, quindi $p_4=-(${ps.map((v, i) => (i && v >= 0 ? "+" : "") + v).join("")})=${x}\ \text{W}$.`]; },
      () => { const e = int(10, 60), p = int(2, 30) * 10; const i = p / e;
        const m = G.mc(i, [e / p, p * e, i * 2, e / i], A);
        return ["F", r`Un generatore ideale di tensione da $${e}\ \text{V}$ eroga $${p}\ \text{W}$. Quanta corrente fornisce?`, m.good, m.bad,
          r`$P=E\,i$, quindi $i=P/E=${p}/${e}=${n(i)}\ \text{A}$.`]; },
      () => { const uab = int(100, 400), ia = rnd(1, 10, 0.5), ucb = int(100, 400), ic = rnd(-6, 10, 0.5) || 3; const w1 = uab * ia, w2 = ucb * ic;
        const m = G.mc(w1 + w2, [w1 - w2, w1, w1 * w2 / 1000, Math.abs(w1) + Math.abs(w2) + 100], W);
        return ["M", r`Metodo di Aron su un tripolo, morsetto comune $B$: $u_{AB}=${uab}\ \text{V}$, $i_A=${n(ia)}\ \text{A}$, $u_{CB}=${ucb}\ \text{V}$, $i_C=${n(ic)}\ \text{A}$. Quanto vale la potenza assorbita dal tripolo?`, m.good, m.bad,
          r`$W_1=u_{AB}i_A=${n(w1)}\ \text{W}$, $W_2=u_{CB}i_C=${n(w2)}\ \text{W}$, $P=W_1+W_2=${n(w1 + w2)}\ \text{W}$.`]; },
      () => { const w1 = int(5, 40) * 100, w2 = int(-15, 30) * 100;
        const m = G.mc(w1 + w2, [w1 - w2, w2 - w1, (w1 + w2) / 2, w1 * 2], W);
        return ["F", r`Due wattmetri in inserzione Aron leggono $W_1=${w1}\ \text{W}$ e $W_2=${w2}\ \text{W}$. Qual è la potenza assorbita dal carico?`, m.good, m.bad,
          r`Con Aron la potenza è la somma algebrica delle letture: $${w1}${w2 < 0 ? "" : "+"}${w2}=${w1 + w2}\ \text{W}$. Una lettura negativa va sommata con il suo segno.`]; },
      () => { const ii = rnd(0.5, 8, 0.5) * pick([1, -1]);
        const m = G.mc(-ii, [ii, 0, 2 * ii, Math.abs(ii) + 1], A);
        return ["F", r`Un amperometro inserito in un lato legge $${n(ii)}\ \text{A}$. Che cosa leggerebbe se fosse collegato con i morsetti invertiti?`, m.good, m.bad,
          r`La corrente reale non cambia; invertendo lo strumento si inverte il verso di riferimento: lettura $${n(-ii)}\ \text{A}$.`]; },
      () => { const uu = int(-30, 30) || 9;
        const m = G.mc(-uu, [uu, 0, 2 * uu, uu / 2], V);
        return ["F", r`Un voltmetro tra i nodi $A$ ($+$) e $B$ ($-$) legge $${uu}\ \text{V}$. Se si scambiano i suoi collegamenti, che cosa legge?`, m.good, m.bad,
          r`Ora misura $u_{BA}=-u_{AB}=${-uu}\ \text{V}$.`]; },
      () => { const va = int(-10, 30), vb = int(-10, 30), ia = rnd(0.5, 5, 0.5); const p = (va - vb) * ia;
        if (va === vb) return ["M", r`Un bipolo tra i nodi $A$ e $B$ ha $V_A=V_B$. La potenza che assorbe è:`, r`nulla`, [r`$V_A\,i$`, r`$2V_A\,i$`, r`indeterminata`], r`$P=(V_A-V_B)\,i_A=0$.`];
        const m = G.mc(p, [(va + vb) * ia, -p, va * ia, vb * ia === p ? p + 10 : vb * ia], W);
        return ["M", r`Un bipolo collegato ai nodi $A$ e $B$ ha $V_A=${va}\ \text{V}$, $V_B=${vb}\ \text{V}$; la corrente $i_A=${n(ia)}\ \text{A}$ entra dal morsetto $A$. Quanta potenza assorbe?`, m.good, m.bad,
          r`$P=V_A i_A+V_B i_B$ con $i_B=-i_A$: $P=(V_A-V_B)\,i_A=(${va - vb})\cdot${n(ia)}=${n(p)}\ \text{W}$.`]; },
      () => { const i1 = rnd(0.5, 6, 0.5), i2 = rnd(0.5, 6, 0.5);
        const m = G.mc(i1 + i2, [i1 - i2, i2 - i1, i1 * i2, -(i1 + i2)], A);
        return ["F", r`Un tripolo ha correnti $i_1=${n(i1)}\ \text{A}$ e $i_2=${n(i2)}\ \text{A}$ entranti nei morsetti 1 e 2. Quanto vale la corrente uscente dal morsetto 3?`, m.good, m.bad,
          r`KCL sul tripolo: $i_3=i_1+i_2=${n(i1 + i2)}\ \text{A}$.`]; },
      () => { const p = int(1, 9) * 10, T = int(2, 10);
        const fmt = (x) => "$" + u(x, r`\text{J}`) + "$";
        const W2 = p * T / 2;
        const m = G.mc(W2, [p * T, p * T * T / 2, p / 2, p * T / 4], fmt);
        return ["D", r`La potenza assorbita da un bipolo cresce linearmente da $0$ a $${p}\ \text{W}$ in $${T}\ \text{s}$. Quanta energia assorbe in quell'intervallo?`, m.good, m.bad,
          r`$W=\int_0^T p\,dt$ è l'area del triangolo: $\tfrac12\cdot${p}\cdot${T}=${n(W2)}\ \text{J}$.`]; },
      () => { const p1 = int(1, 9) * 100, t1 = int(1, 5), p2 = int(1, 9) * 100, t2 = int(1, 5); const avg = (p1 * t1 + p2 * t2) / (t1 + t2);
        const m = G.mc(avg, [(p1 + p2) / 2 === avg ? avg + 50 : (p1 + p2) / 2, p1 + p2, p1 * t1 + p2 * t2, avg * 2], W);
        return ["M", r`Un bipolo assorbe $${p1}\ \text{W}$ per $${t1}\ \text{s}$ e poi $${p2}\ \text{W}$ per $${t2}\ \text{s}$. Qual è la potenza media nell'intero intervallo?`, m.good, m.bad,
          r`$P_{media}=\dfrac{W}{T}=\dfrac{${p1}\cdot${t1}+${p2}\cdot${t2}}{${t1 + t2}}=${n(avg)}\ \text{W}$.`]; },
      () => { const v = pick([3.7, 7.4, 12]), mah = pick([2000, 3000, 5000]); const wh = v * mah / 1000;
        const fmt = (x) => "$" + u(x, r`\text{Wh}`) + "$";
        const m = G.mc(wh, [wh * 1000, v * mah, wh / v, mah / v / 1000], fmt);
        return ["M", r`Una batteria da $${n(v)}\ \text{V}$ ha capacità $${mah}\ \text{mAh}$. Quanta energia contiene, supponendo la tensione costante?`, m.good, m.bad,
          r`$W=V\cdot Q=${n(v)}\ \text{V}\cdot${n(mah / 1000)}\ \text{Ah}=${n(wh)}\ \text{Wh}$ (circa $${n(wh * 3600)}\ \text{J}$).`]; },
      () => { const uu = -int(2, 20), ii = -rnd(0.5, 5, 0.5); const p = uu * ii;
        const m = G.mc(p, [-p, uu + ii, p * 2, -p / 2], W);
        return ["M", r`In convenzione degli utilizzatori un bipolo ha $u=${uu}\ \text{V}$ e $i=${n(ii)}\ \text{A}$ (entrambe negative). Quanta potenza assorbe?`, m.good, m.bad,
          r`$p=u\,i=(${uu})\cdot(${n(ii)})=${n(p)}\ \text{W}>0$: il bipolo assorbe. Contano i segni di entrambe le grandezze.`]; },
      () => { const ia = rnd(1, 6, 0.5), ib = rnd(1, 6, 0.5); const ic = -(ia + ib);
        const m = G.mc(ic, [ia + ib, ia - ib, -ia, ib - ia === ic ? 0 : ib - ia], A);
        return ["M", r`Una superficie chiusa taglia tre fili. Nei primi due le correnti verso l'interno valgono $${n(ia)}\ \text{A}$ e $${n(ib)}\ \text{A}$. Quanto vale la corrente verso l'interno nel terzo filo?`, m.good, m.bad,
          r`Tutte verso l'interno: la somma è nulla, $i_3=-(${n(ia)}+${n(ib)})=${n(ic)}\ \text{A}$. Il segno meno indica che la corrente in realtà esce.`]; },
    ];
  })()
});
