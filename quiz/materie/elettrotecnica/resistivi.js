registerTopic("resistivi", {
  name: "Reti resistive e teoremi",
  blurb: "Bipoli ideali, serie e parallelo, partitori, bipolo attivo, Millman, sovrapposizione, Thevenin e Norton, stella-triangolo",
  questions: (() => {
    const n = G.n, u = G.u, int = G.int, pick = G.pick, rnd = G.rnd;
    const F = (unit) => (x) => "$" + u(x, unit) + "$";
    const V = F(r`\text{V}`), A = F(r`\text{A}`), W = F(r`\text{W}`), O = F(r`\Omega`), MS = F(r`\text{mS}`);
    const par = (...rs) => 1 / rs.reduce((s, x) => s + 1 / x, 0);
    const Rs = [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 30, 40, 60];
    return [
      /* ---------- bipoli ideali ---------- */
      ["F", r`Un generatore ideale di tensione $e$ impone:`,
        r`la tensione ai suoi capi, $u=e$, qualunque sia la corrente, che è decisa dal resto del circuito`, [r`la corrente che lo attraversa`, r`sia la tensione sia la corrente`, r`la potenza erogata`],
        r`È la sua relazione costitutiva: $u=e$ per ogni $i$. La corrente (e quindi la potenza $e\,i$) dipende da ciò che è collegato.`],
      ["F", r`Un generatore ideale di corrente $i_c$ impone:`,
        r`la corrente nel lato, $i=i_c$, qualunque sia la tensione ai suoi capi`, [r`la tensione ai suoi capi`, r`una tensione proporzionale alla corrente`, r`la potenza assorbita dal carico`],
        r`$i=i_c$ per ogni $u$: la tensione la decide il circuito esterno.`],
      ["M", r`Che cosa succede, nel modello ideale, se si chiude in cortocircuito un generatore ideale di tensione $e\neq0$?`,
        r`si ottiene un circuito impossibile: il corto impone $u=0$ e il generatore $u=e$`, [r`circola una corrente pari a $e$ ampere`, r`il generatore si spegne e la tensione diventa nulla`, r`la corrente è nulla`],
        r`Le due relazioni costitutive sono incompatibili. Nella realtà la corrente diventerebbe molto grande, limitata solo dalla resistenza interna.`],
      ["M", r`Che cosa succede, nel modello ideale, se un generatore ideale di corrente $i_c\neq0$ viene lasciato a circuito aperto?`,
        r`il circuito è impossibile: l'aperto impone $i=0$ e il generatore $i=i_c$`, [r`la tensione ai capi è nulla`, r`la corrente si annulla e il generatore non eroga`, r`la tensione vale $i_c$ volt`],
        r`Situazione duale del generatore di tensione in corto: le relazioni costitutive sono incompatibili.`],
      ["F", r`La relazione costitutiva del resistore (convenzione utilizzatori) e l'unità della conduttanza sono:`,
        r`$u=R\,i$; la conduttanza $G=1/R$ si misura in siemens`, [r`$i=R\,u$; la conduttanza si misura in ohm`, r`$u=R/i$; la conduttanza si misura in henry`, r`$u=R\,i^2$; la conduttanza si misura in watt`],
        r`Legge di Ohm $u=Ri$, equivalente a $i=Gu$ con $G=1/R$ in siemens ($\text{S}=\Omega^{-1}$).`],
      ["F", r`Quanta potenza assorbono un cortocircuito e un circuito aperto?`,
        r`nessuna: nel primo $u=0$, nel secondo $i=0$`, [r`il cortocircuito una potenza infinita`, r`il circuito aperto assorbe $u^2$`, r`dipende dal generatore collegato`],
        r`$p=u\,i$ e in entrambi i casi uno dei due fattori è nullo.`],
      ["F", r`Un interruttore ideale chiuso e uno aperto equivalgono rispettivamente a:`,
        r`un cortocircuito e un circuito aperto`, [r`un circuito aperto e un cortocircuito`, r`un resistore piccolo e uno grande`, r`un generatore di tensione e uno di corrente`],
        r`Chiuso: $u=0$ per ogni $i$. Aperto: $i=0$ per ogni $u$.`],
      ["M", r`Nel piano tensione-corrente, come si rappresenta un resistore lineare?`,
        r`con una retta passante per l'origine, di pendenza legata a $R$`, [r`con una retta parallela all'asse delle correnti che non passa per l'origine`, r`con una parabola`, r`con un punto isolato`],
        r`$u=Ri$ è una proporzionalità diretta. I generatori ideali sono invece rette parallele agli assi ($u=e$ o $i=i_c$).`],
      ["M", r`In convenzione degli utilizzatori un resistore assorbe $P=R\,i^2=u^2/R$. Che cosa rappresenta l'area del rettangolo di lati $u$ e $i$ nel piano $u$-$i$?`,
        r`la potenza assorbita`, [r`la resistenza`, r`l'energia immagazzinata`, r`la conduttanza`],
        r`L'area del rettangolo è il prodotto $u\cdot i$, cioè la potenza.`],

      /* ---------- serie, parallelo, partitori ---------- */
      ["F", r`Più resistori in serie equivalgono a un unico resistore di resistenza:`,
        r`$R_{eq}=R_1+R_2+\dots$`, [r`$1/R_{eq}=1/R_1+1/R_2+\dots$`, r`$R_{eq}=R_1R_2\cdots$`, r`la resistenza più piccola`],
        r`Stessa corrente, le tensioni si sommano: $u=(R_1+R_2+\dots)\,i$.`],
      ["F", r`Più resistori in parallelo equivalgono a un unico resistore con:`,
        r`$G_{eq}=G_1+G_2+\dots$, cioè $1/R_{eq}=1/R_1+1/R_2+\dots$`, [r`$R_{eq}=R_1+R_2+\dots$`, r`$G_{eq}=1/(G_1+G_2)$`, r`$R_{eq}$ pari alla resistenza più grande`],
        r`Stessa tensione, le correnti si sommano: $i=(G_1+G_2+\dots)\,u$.`],
      ["M", r`Il parallelo di più resistori ha una resistenza equivalente:`,
        r`minore della più piccola tra le resistenze`, [r`maggiore della più grande`, r`compresa tra la più piccola e la più grande`, r`uguale alla media delle resistenze`],
        r`Aggiungere un ramo in parallelo offre una strada in più alla corrente: la conduttanza totale cresce, la resistenza scende sotto ogni singolo valore.`],
      ["F", r`$n$ resistori uguali di valore $R$ collegati in parallelo equivalgono a:`,
        r`$R/n$`, [r`$nR$`, r`$R/n^2$`, r`$R$`],
        r`$G_{eq}=n\,G$, quindi $R_{eq}=R/n$.`],
      ["M", r`In un partitore di tensione con $R_1$ e $R_2$ in serie sotto la tensione $u$, la tensione su $R_1$ è:`,
        r`$u_1=\dfrac{R_1}{R_1+R_2}\,u$`, [r`$u_1=\dfrac{R_2}{R_1+R_2}\,u$`, r`$u_1=\dfrac{R_1+R_2}{R_1}\,u$`, r`$u_1=\dfrac{R_1R_2}{R_1+R_2}\,u$`],
        r`La corrente è $u/(R_1+R_2)$; moltiplicata per $R_1$ dà la tensione su $R_1$. Nella serie la tensione maggiore cade sulla resistenza maggiore.`],
      ["M", r`In un partitore di corrente con $R_1$ e $R_2$ in parallelo, alimentati dalla corrente totale $i$, la corrente in $R_1$ è:`,
        r`$i_1=\dfrac{R_2}{R_1+R_2}\,i=\dfrac{G_1}{G_1+G_2}\,i$`, [r`$i_1=\dfrac{R_1}{R_1+R_2}\,i$`, r`$i_1=\dfrac{G_2}{G_1+G_2}\,i$`, r`$i_1=\dfrac{R_1R_2}{R_1+R_2}\,i$`],
        r`Le correnti si ripartiscono in proporzione alle conduttanze: al numeratore c'è la resistenza dell'altro ramo.`],
      ["M", r`In due resistori in parallelo, dove passa la corrente maggiore?`,
        r`nel resistore con resistenza minore`, [r`nel resistore con resistenza maggiore`, r`la corrente è uguale nei due`, r`dipende dal verso della tensione`],
        r`Stessa tensione: $i_k=u/R_k$, più grande dove $R_k$ è più piccola.`],
      ["M", r`Due generatori ideali di tensione $E_1$ ed $E_2$ sono in serie con le polarità concordi. Equivalgono a:`,
        r`un generatore ideale di tensione $E_1+E_2$`, [r`un generatore di tensione $E_1E_2/(E_1+E_2)$`, r`un generatore di corrente $E_1+E_2$`, r`un generatore di tensione pari alla più grande tra le due`],
        r`In serie le tensioni si sommano con il loro segno (se si contrappongono il risultato è $E_1-E_2$).`],
      ["M", r`Due generatori ideali di corrente in parallelo, con correnti $i_1$ e $i_2$ dirette nello stesso verso, equivalgono a:`,
        r`un generatore ideale di corrente $i_1+i_2$`, [r`un generatore di corrente $i_1-i_2$`, r`un generatore di tensione`, r`un circuito impossibile`],
        r`In parallelo le correnti si sommano con il loro segno.`],
      ["D", r`Due generatori ideali di tensione con $E_1\neq E_2$ vengono collegati in parallelo. Che cosa si ottiene?`,
        r`un circuito impossibile: la KVL sulla maglia che formano non può essere soddisfatta`, [r`un generatore equivalente da $(E_1+E_2)/2$`, r`un generatore equivalente da $E_1+E_2$`, r`un generatore equivalente pari al più grande dei due`],
        r`Sulla maglia dei due generatori la KVL darebbe $E_1-E_2=0$. Con valori diversi il modello ideale non ha soluzione.`],
      ["D", r`Due generatori ideali di corrente con $i_1\neq i_2$ vengono collegati in serie. Che cosa si ottiene?`,
        r`un circuito impossibile: la KCL nel nodo comune non può essere soddisfatta`, [r`un generatore equivalente da $i_1+i_2$`, r`un generatore equivalente da $i_1-i_2$`, r`un generatore di tensione nulla`],
        r`Nel nodo tra i due generatori arrivano solo loro: la KCL imporrebbe $i_1=i_2$.`],
      ["M", r`Un resistore è collegato in parallelo a un generatore ideale di tensione $E$. Visto dai morsetti esterni, il gruppo equivale a:`,
        r`il solo generatore ideale $E$: la tensione ai morsetti resta $E$ qualunque cosa si colleghi`, [r`un generatore di tensione $E$ in serie al resistore`, r`un generatore di corrente $E/R$`, r`un resistore di valore $R$`],
        r`Il resistore cambia la corrente erogata dal generatore, ma non la relazione tra tensione e corrente ai morsetti esterni.`],
      ["M", r`Un resistore è collegato in serie a un generatore ideale di corrente $I_0$. Visto dai morsetti esterni, il gruppo equivale a:`,
        r`il solo generatore ideale di corrente $I_0$`, [r`un generatore di corrente $I_0$ in parallelo al resistore`, r`un generatore di tensione $R\,I_0$`, r`un circuito aperto`],
        r`La corrente esterna resta $I_0$ per qualsiasi tensione: il resistore cambia solo la tensione ai capi del generatore.`],

      /* ---------- bipolo attivo ---------- */
      ["F", r`Il bipolo attivo elementare (generatore $E$ in serie a $R$), in convenzione dei generatori, ha relazione costitutiva:`,
        r`$u=E-R\,i$`, [r`$u=E+R\,i$`, r`$u=R\,i-E$`, r`$i=E-R\,u$`],
        r`La tensione ai morsetti è quella del generatore meno la caduta sulla resistenza interna. In convenzione utilizzatori diventa $u=E+Ri$.`],
      ["M", r`Per un bipolo attivo $E$, $R$ (serie), quanto valgono la tensione a vuoto e la corrente di cortocircuito?`,
        r`tensione a vuoto $E$, corrente di cortocircuito $E/R$`, [r`tensione a vuoto $E/R$, corrente di cortocircuito $E$`, r`tensione a vuoto $0$, corrente di cortocircuito $E/R$`, r`tensione a vuoto $RE$, corrente di cortocircuito $E$`],
        r`A vuoto $i=0$ quindi $u=E$; in corto $u=0$ quindi $i=E/R$. Sono le intersezioni della retta $u=E-Ri$ con gli assi.`],
      ["M", r`Per il bipolo attivo $u=E-R\,i$, il bilancio di potenza moltiplicando per $i$ è $u\,i=E\,i-R\,i^2$. Che cosa significa?`,
        r`la potenza erogata all'esterno è quella del generatore meno quella dissipata nella resistenza interna`, [r`la potenza erogata è sempre uguale a quella del generatore`, r`la resistenza interna genera potenza`, r`la potenza esterna è sempre negativa`],
        r`$E\,i$ è prodotta dal generatore, $R\,i^2$ si perde in calore, $u\,i$ arriva al carico.`],
      ["M", r`Un generatore di tensione $E$ in serie a $R$ è equivalente, agli effetti esterni, a un generatore di corrente $I_0$ in parallelo alla conduttanza $G$, se:`,
        r`$I_0=E/R$ e $G=1/R$`, [r`$I_0=E\,R$ e $G=R$`, r`$I_0=E$ e $G=1/R$`, r`$I_0=E/R$ e $G=R$`],
        r`Le due relazioni $u=E-Ri$ e $i=I_0-Gu$ coincidono per $I_0=E/R$, $G=1/R$.`],
      ["D", r`Un bipolo attivo serie ($E$, $R$) e il suo equivalente parallelo ($I_0=E/R$, $G=1/R$) sono lasciati a vuoto. Quanta potenza dissipano al loro interno?`,
        r`il serie nessuna, il parallelo $I_0^2/G=E^2/R$`, [r`entrambi nessuna`, r`entrambi $E^2/R$`, r`il serie $E^2/R$, il parallelo nessuna`],
        r`A vuoto nel serie non circola corrente; nel parallelo tutta $I_0$ passa in $G$. L'equivalenza vale solo per ciò che si vede dall'esterno.`],
      ["F", r`Che cosa permette di calcolare la formula di Millman?`,
        r`la tensione tra due nodi a cui sono collegati più rami in parallelo, ciascuno con un generatore e una resistenza`, [r`la resistenza equivalente di una rete a ponte`, r`la potenza dissipata in un ramo`, r`la corrente in un circuito con un solo nodo`],
        r`Con rami $E_k$, $R_k$ tutti tra gli stessi due nodi: $U=\dfrac{\sum_kE_k/R_k}{\sum_k1/R_k}$.`],
      ["M", r`Nella formula di Millman $U=\dfrac{\sum E_k/R_k}{\sum 1/R_k}$, un ramo che contiene solo un resistore (senza generatore):`,
        r`contribuisce solo al denominatore`, [r`contribuisce solo al numeratore`, r`va escluso dalla formula`, r`fa annullare $U$`],
        r`Per quel ramo $E_k=0$: il termine al numeratore è nullo, ma la conduttanza $1/R_k$ resta al denominatore.`],
      ["M", r`Nota la tensione $U$ data da Millman, come si trova la corrente $I_k$ nel ramo $k$ (generatore $E_k$ in serie a $R_k$, corrente nel verso di $E_k$)?`,
        r`$I_k=\dfrac{E_k-U}{R_k}$`, [r`$I_k=\dfrac{U}{R_k}$`, r`$I_k=\dfrac{E_k+U}{R_k}$`, r`$I_k=E_k\,R_k-U$`],
        r`KVL sul ramo: $U=E_k-R_kI_k$.`],
      ["M", r`Un ramo di Millman contiene un generatore ideale di corrente $I_0$ (diretto verso il nodo superiore). Come entra nella formula?`,
        r`aggiunge $I_0$ al numeratore e niente al denominatore`, [r`aggiunge $I_0$ al denominatore`, r`aggiunge $1/I_0$ al numeratore`, r`non si può usare Millman`],
        r`Il numeratore è la somma delle correnti di cortocircuito dei rami ($E_k/R_k$, oppure $I_0$); il denominatore la somma delle conduttanze (un generatore ideale di corrente ha conduttanza nulla).`],

      /* ---------- sovrapposizione ---------- */
      ["F", r`Che cosa afferma il principio di sovrapposizione degli effetti?`,
        r`in un circuito lineare ogni tensione o corrente è la somma degli effetti dei singoli generatori, ciascuno agente da solo`, [r`la potenza totale è la somma delle potenze dovute ai singoli generatori`, r`le resistenze in serie si sommano`, r`ogni generatore eroga la stessa potenza`],
        r`Si accende un generatore alla volta, spegnendo gli altri, e si sommano i risultati.`],
      ["F", r`Nella sovrapposizione, come si "spegne" un generatore ideale di tensione?`,
        r`lo si sostituisce con un cortocircuito`, [r`lo si sostituisce con un circuito aperto`, r`lo si sostituisce con un resistore da $1\ \Omega$`, r`si inverte la sua polarità`],
        r`Spento significa $e=0$: la relazione $u=0$ per ogni $i$ è quella del cortocircuito.`],
      ["F", r`Nella sovrapposizione, come si "spegne" un generatore ideale di corrente?`,
        r`lo si sostituisce con un circuito aperto`, [r`lo si sostituisce con un cortocircuito`, r`lo si lascia com'è`, r`lo si sostituisce con un generatore di tensione nulla`],
        r`Spento significa $i_c=0$: la relazione $i=0$ per ogni $u$ è quella del circuito aperto.`],
      ["M", r`Perché la sovrapposizione non si può usare direttamente per calcolare la potenza?`,
        r`perché la potenza è quadratica nelle correnti e tensioni, non lineare`, [r`perché la potenza non si conserva`, r`perché la potenza dei generatori spenti è infinita`, r`perché la potenza dipende dal nodo di riferimento`],
        r`$P=R(i'+i'')^2\neq Ri'^2+Ri''^2$: prima si sommano le correnti, poi si calcola la potenza.`],
      ["D", r`Che cosa è necessario perché valga la sovrapposizione degli effetti?`,
        r`che il circuito sia lineare (bipoli con relazioni costitutive lineari e generatori indipendenti)`, [r`che ci sia un solo generatore`, r`che tutti i resistori siano uguali`, r`che il circuito non abbia maglie`],
        r`Con relazioni lineari le equazioni del circuito formano un sistema lineare, la cui soluzione dipende linearmente dai termini noti (i generatori).`],

      /* ---------- R equivalente, Thevenin, Norton ---------- */
      ["F", r`Un bipolo fatto solo di resistori, visto da due morsetti, equivale a:`,
        r`un unico resistore $R_{AB}=U/I$`, [r`un generatore di tensione`, r`un circuito aperto`, r`un generatore di corrente in parallelo a un resistore`],
        r`Senza generatori il rapporto tra tensione e corrente ai morsetti è una costante: la resistenza equivalente.`],
      ["M", r`In che cosa consiste il metodo della "falsa posizione" per calcolare $R_{AB}$?`,
        r`si assume un valore comodo per una corrente (per esempio $1\ \text{A}$ in un ramo lontano), si risale con KVL e KCL fino a $U$ e $I$ ai morsetti e si calcola $U/I$`, [r`si sostituisce ogni resistore con un corto e si misura la corrente`, r`si sommano tutte le resistenze e si divide per il numero di nodi`, r`si sceglie a caso una resistenza e la si usa come $R_{AB}$`],
        r`Funziona perché in un circuito lineare il rapporto $U/I$ non dipende dal valore assunto: scalando tutte le correnti, tutte le tensioni scalano dello stesso fattore.`],
      ["F", r`Che cosa afferma il teorema di Thevenin?`,
        r`un bipolo lineare con generatori e resistori, visto da due morsetti, equivale a un generatore di tensione in serie a una resistenza`, [r`ogni circuito equivale a un unico resistore`, r`ogni circuito equivale a un generatore di corrente ideale`, r`la potenza erogata è sempre massima`],
        r`$U=E_{eq}-R_{AB}\,I$ (convenzione dei generatori).`],
      ["M", r`Nel teorema di Thevenin, come si calcola $E_{eq}$?`,
        r`è la tensione tra i morsetti a vuoto ($I=0$)`, [r`è la tensione tra i morsetti in cortocircuito`, r`è la somma delle tensioni dei generatori interni`, r`è la tensione sul resistore più grande`],
        r`Con $I=0$ la relazione $U=E_{eq}-R_{AB}I$ dà $U=E_{eq}$.`],
      ["M", r`Nel teorema di Thevenin, come si calcola $R_{AB}$?`,
        r`è la resistenza vista dai morsetti con tutti i generatori interni spenti`, [r`è la somma di tutte le resistenze del circuito`, r`è la resistenza vista con i generatori accesi`, r`è il rapporto tra la tensione e la corrente di un generatore interno`],
        r`Spenti i generatori (tensione → corto, corrente → aperto) resta una rete di resistori di cui si calcola la resistenza equivalente.`],
      ["F", r`Che cosa afferma il teorema di Norton?`,
        r`un bipolo lineare, visto da due morsetti, equivale a un generatore di corrente in parallelo a una conduttanza`, [r`un bipolo lineare equivale a un generatore di tensione in parallelo a una resistenza`, r`ogni bipolo assorbe una corrente costante`, r`la corrente in ogni lato è la somma delle correnti dei generatori`],
        r`$I=I_{eq}-G_{AB}\,U$, con $I_{eq}$ corrente di cortocircuito e $G_{AB}=1/R_{AB}$.`],
      ["M", r`Nel teorema di Norton, $I_{eq}$ è:`,
        r`la corrente che circola unendo i morsetti con un cortocircuito`, [r`la corrente a morsetti aperti`, r`la corrente nel generatore più grande`, r`la somma delle correnti di tutti i rami`],
        r`Con $U=0$ la relazione $I=I_{eq}-G_{AB}U$ dà $I=I_{eq}$.`],
      ["M", r`Che relazione c'è tra i parametri di Thevenin e quelli di Norton dello stesso bipolo?`,
        r`$I_{eq}=E_{eq}/R_{AB}$ e $G_{AB}=1/R_{AB}$`, [r`$I_{eq}=E_{eq}\,R_{AB}$`, r`$I_{eq}=E_{eq}$`, r`non c'è relazione: sono due circuiti diversi`],
        r`Sono la stessa retta $U$-$I$ vista in due modi: intercetta sull'asse delle tensioni $E_{eq}$, sull'asse delle correnti $I_{eq}$, pendenza $R_{AB}$.`],
      ["D", r`Per un bipolo con generatori interni sono note la tensione a vuoto $E_{eq}$ e la corrente di cortocircuito $I_{eq}$. Come si ottiene $R_{AB}$ senza spegnere i generatori?`,
        r`$R_{AB}=E_{eq}/I_{eq}$`, [r`$R_{AB}=E_{eq}\,I_{eq}$`, r`$R_{AB}=I_{eq}/E_{eq}$`, r`non si può: bisogna per forza spegnere i generatori`],
        r`Thevenin e Norton descrivono la stessa retta: il rapporto tra le due intercette è la pendenza $R_{AB}$.`],
      ["M", r`In quale situazione conviene di più usare Thevenin o Norton?`,
        r`quando interessa la corrente o la tensione in un solo ramo (o su un carico che cambia)`, [r`quando si vogliono tutte le correnti del circuito`, r`quando il circuito non ha generatori`, r`quando il circuito ha un solo nodo`],
        r`Si riduce tutto il resto del circuito a un equivalente semplice e si studia il ramo di interesse; se il carico cambia, l'equivalente resta lo stesso.`],
      ["M", r`Un partitore $R_1$ (in alto) e $R_2$ (in basso) è alimentato da $E$. Visto dai morsetti di $R_2$, il suo equivalente di Thevenin è:`,
        r`$E_{eq}=E\dfrac{R_2}{R_1+R_2}$ e $R_{eq}=\dfrac{R_1R_2}{R_1+R_2}$`, [r`$E_{eq}=E$ e $R_{eq}=R_1+R_2$`, r`$E_{eq}=E\dfrac{R_1}{R_1+R_2}$ e $R_{eq}=R_1$`, r`$E_{eq}=E\dfrac{R_2}{R_1+R_2}$ e $R_{eq}=R_1+R_2$`],
        r`A vuoto $R_2$ è il partitore di tensione. Spento $E$ (corto), $R_1$ e $R_2$ risultano in parallelo visti dai morsetti.`],
      ["M", r`Un resistore $R$ è in parallelo a un cortocircuito. Qual è la resistenza equivalente del gruppo?`,
        r`zero`, [r`$R$`, r`$R/2$`, r`infinita`],
        r`Il cortocircuito impone $u=0$: tutta la corrente passa nel corto e il gruppo è un corto.`],
      ["M", r`Un resistore $R$ è in serie a un circuito aperto. Qual è il comportamento del gruppo?`,
        r`è un circuito aperto: la corrente è nulla`, [r`è un resistore $R$`, r`è un cortocircuito`, r`è un resistore $2R$`],
        r`In serie la corrente è la stessa, e il circuito aperto la impone nulla.`],

      /* ---------- stella-triangolo ---------- */
      ["F", r`Come sono collegati tre resistori "a stella" e tre "a triangolo"?`,
        r`a stella: un estremo ciascuno in un centro comune; a triangolo: ciascuno tra due dei tre morsetti`, [r`a stella: tutti in serie; a triangolo: tutti in parallelo`, r`a stella: tutti in parallelo; a triangolo: tutti in serie`, r`a stella: tra due morsetti; a triangolo: verso un centro comune`],
        r`La stella ha un nodo interno (centro stella); il triangolo collega direttamente le tre coppie di morsetti.`],
      ["M", r`Quando conviene la trasformazione stella-triangolo?`,
        r`quando una rete non si riesce a ridurre con serie e parallelo (per esempio una rete a ponte)`, [r`sempre, prima di ogni altro calcolo`, r`solo quando i resistori sono tutti uguali`, r`quando il circuito contiene solo generatori`],
        r`Trasformando una stella in triangolo (o viceversa) compaiono nuovi serie e paralleli che prima non c'erano.`],
      ["M", r`Trasformazione triangolo → stella, con $\Sigma=R_{12}+R_{13}+R_{23}$. Quanto vale $R_1$ (ramo di stella verso il morsetto 1)?`,
        r`$R_1=\dfrac{R_{12}R_{13}}{\Sigma}$`, [r`$R_1=\dfrac{R_{23}}{\Sigma}$`, r`$R_1=\dfrac{R_{12}R_{23}}{\Sigma}$`, r`$R_1=\dfrac{\Sigma}{R_{23}}$`],
        r`Regola: prodotto dei due lati del triangolo che toccano il morsetto 1, diviso la somma dei tre.`],
      ["M", r`Trasformazione stella → triangolo, con $\Delta=R_1R_2+R_2R_3+R_3R_1$. Quanto vale $R_{12}$?`,
        r`$R_{12}=\dfrac{\Delta}{R_3}$`, [r`$R_{12}=\dfrac{\Delta}{R_1R_2}$`, r`$R_{12}=\dfrac{R_1R_2}{\Delta}$`, r`$R_{12}=R_1+R_2$`],
        r`Il lato tra 1 e 2 si ottiene dividendo $\Delta$ per la resistenza di stella del morsetto opposto, il 3.`],
      ["F", r`Tre resistori uguali $R_Y$ a stella equivalgono a un triangolo di resistori uguali di valore:`,
        r`$3R_Y$`, [r`$R_Y/3$`, r`$R_Y$`, r`$\sqrt3\,R_Y$`],
        r`Con valori uguali $\Delta=3R_Y^2$ e $R_\Delta=\Delta/R_Y=3R_Y$.`],
      ["M", r`Passando da triangolo a stella, le resistenze:`,
        r`diminuiscono (nel caso simmetrico $R_Y=R_\Delta/3$)`, [r`aumentano (nel caso simmetrico $R_Y=3R_\Delta$)`, r`restano uguali`, r`diventano conduttanze`],
        r`Un errore tipico è usare il fattore 3 al contrario: la stella "dentro" il triangolo ha resistenze più piccole.`],
      ["M", r`Per un tripolo a stella ($R_1$, $R_2$, $R_3$), con il morsetto 3 come riferimento, la matrice di resistenza che lega $(U_{13},U_{23})$ a $(I_1,I_2)$ è:`,
        r`$\begin{pmatrix}R_1+R_3&R_3\\R_3&R_2+R_3\end{pmatrix}$`, [r`$\begin{pmatrix}R_1&R_3\\R_3&R_2\end{pmatrix}$`, r`$\begin{pmatrix}R_1+R_2&R_3\\R_3&R_1+R_2\end{pmatrix}$`, r`$\begin{pmatrix}R_1+R_3&-R_3\\-R_3&R_2+R_3\end{pmatrix}$`],
        r`$U_{13}=R_1I_1+R_3(I_1+I_2)$ e $U_{23}=R_2I_2+R_3(I_1+I_2)$: $R_3$ è attraversata dalla somma delle due correnti.`],
      ["D", r`Che relazione c'è tra la matrice di resistenza (stella) e quella di conduttanza (triangolo) di due tripoli equivalenti?`,
        r`sono simmetriche e una è l'inversa dell'altra`, [r`sono uguali`, r`una è la trasposta dell'altra ma non l'inversa`, r`la loro somma è la matrice identità`],
        r`Entrambe descrivono lo stesso legame tra $(U_{13},U_{23})$ e $(I_1,I_2)$, una in un verso e una nell'altro.`],
      ["D", r`Perché un tripolo si descrive con solo due correnti e due tensioni?`,
        r`perché la terza corrente segue dalla KCL e la terza tensione dalla KVL`, [r`perché uno dei tre morsetti ha sempre corrente nulla`, r`perché un tripolo è sempre simmetrico`, r`perché la terza tensione è sempre uguale alla prima`],
        r`$I_3=-(I_1+I_2)$ e $U_{12}=U_{13}-U_{23}$: le grandezze indipendenti sono due e due.`],
      ["D", r`Una stella ha matrice di resistenza $\begin{pmatrix}20&5\\5&15\end{pmatrix}\ \Omega$. Quali sono i tre resistori della stella?`,
        r`$R_3=5\ \Omega$, $R_1=15\ \Omega$, $R_2=10\ \Omega$`, [r`$R_1=20\ \Omega$, $R_2=15\ \Omega$, $R_3=5\ \Omega$`, r`$R_3=5\ \Omega$, $R_1=25\ \Omega$, $R_2=20\ \Omega$`, r`$R_1=R_2=R_3=13{,}3\ \Omega$`],
        r`Il termine fuori diagonale è $R_3=5$; poi $R_1=20-5=15$ e $R_2=15-5=10\ \Omega$.`],
      ["D", r`Per la stella $R_1=15\ \Omega$, $R_2=10\ \Omega$, $R_3=5\ \Omega$, quanto vale il lato $R_{12}$ del triangolo equivalente?`,
        r`$55\ \Omega$`, [r`$25\ \Omega$`, r`$27{,}5\ \Omega$`, r`$18{,}3\ \Omega$`],
        r`$\Delta=15\cdot10+10\cdot5+5\cdot15=275$; $R_{12}=\Delta/R_3=275/5=55\ \Omega$ (e $R_{13}=275/10=27{,}5$, $R_{23}=275/15\approx18{,}3\ \Omega$).`],

      /* ---------- metodo ---------- */
      ["M", r`In un circuito con più generatori interessa la corrente in un solo ramo. Quale scelta è in genere più rapida?`,
        r`ridurre il resto del circuito a un equivalente di Thevenin o Norton visto da quel ramo`, [r`scrivere tutte le $2l$ equazioni del circuito`, r`usare la trasformazione stella-triangolo`, r`calcolare la potenza di ogni generatore`],
        r`L'equivalente concentra il resto della rete in due parametri; il ramo di interesse si risolve poi con una sola equazione.`],
      ["M", r`Qual è un buon controllo finale dopo aver risolto un circuito?`,
        r`verificare che la potenza erogata dai generatori sia uguale a quella assorbita dagli altri bipoli`, [r`verificare che tutte le correnti siano positive`, r`verificare che tutte le tensioni siano uguali`, r`verificare che la somma delle resistenze sia uguale alla somma delle tensioni`],
        r`Il bilancio di potenza deve chiudersi: se non torna, c'è un errore di calcolo o di segno.`],
      ["D", r`Due resistori $R_1$ e $R_2$ in serie dissipano in totale una certa potenza. Si raddoppia la tensione di alimentazione. La potenza totale:`,
        r`quadruplica`, [r`raddoppia`, r`resta uguale`, r`si dimezza`],
        r`$P=U^2/(R_1+R_2)$: è proporzionale al quadrato della tensione.`],

      /* ---------- GENERATE ---------- */
      () => { const a = pick(Rs), b = pick(Rs), c = pick(Rs); const s = a + b + c;
        const m = G.mc(s, [par(a, b, c), a * b * c / 100, s / 3, a + b], O);
        return ["F", r`Tre resistori da $${a}$, $${b}$ e $${c}\ \Omega$ sono in serie. La resistenza equivalente è:`, m.good, m.bad, r`In serie si sommano: $${a}+${b}+${c}=${s}\ \Omega$.`]; },
      () => { const a = pick(Rs), b = pick(Rs); const p = par(a, b);
        const m = G.mc(p, [a + b, (a + b) / 2, a * b, 1 / (a + b)], O);
        return ["F", r`Due resistori da $${a}\ \Omega$ e $${b}\ \Omega$ sono in parallelo. La resistenza equivalente è:`, m.good, m.bad, r`$R_{eq}=\dfrac{R_1R_2}{R_1+R_2}=\dfrac{${a}\cdot${b}}{${a + b}}=${n(p)}\ \Omega$.`]; },
      () => { const a = pick(Rs), b = pick(Rs), c = pick(Rs); const p = par(a, b, c);
        const m = G.mc(p, [a + b + c, (a + b + c) / 3, a * b * c / (a + b + c), par(a, b) + c], O);
        return ["M", r`Tre resistori da $${a}$, $${b}$ e $${c}\ \Omega$ sono in parallelo. La resistenza equivalente è:`, m.good, m.bad,
          r`$G_{eq}=\tfrac1{${a}}+\tfrac1{${b}}+\tfrac1{${c}}=${n(1 / p)}\ \text{S}$, quindi $R_{eq}=${n(p)}\ \Omega$. È più piccola della minore delle tre.`]; },
      () => { const R = pick([10, 20, 30, 60, 100, 120]), k = int(2, 6);
        const m = G.mc(R / k, [R * k, R / (k * k), R, R / (k + 1)], O);
        return ["F", r`$${k}$ resistori uguali da $${R}\ \Omega$ sono in parallelo. La resistenza equivalente è:`, m.good, m.bad, r`$R_{eq}=R/n=${R}/${k}=${n(R / k)}\ \Omega$.`]; },
      () => { const R = pick([2.2, 4.7, 10, 22, 47, 100]), k = int(2, 8);
        const m = G.mc(R * k, [R / k, R * k * k, R + k, R * (k - 1)], O);
        return ["F", r`$${k}$ resistori uguali da $${n(R)}\ \Omega$ sono in serie. La resistenza equivalente è:`, m.good, m.bad, r`$R_{eq}=nR=${k}\cdot${n(R)}=${n(R * k)}\ \Omega$.`]; },
      () => { const r1 = pick(Rs), r2 = pick(Rs), e = pick([6, 9, 12, 24, 48, 100]); const u1 = e * r1 / (r1 + r2);
        const m = G.mc(u1, [e * r2 / (r1 + r2), e, e * r1 / r2, e / 2 === u1 ? e * 0.75 : e / 2], V);
        return ["M", r`Partitore di tensione: $R_1=${r1}\ \Omega$ e $R_2=${r2}\ \Omega$ in serie, alimentati con $${e}\ \text{V}$. Quanto vale la tensione su $R_1$?`, m.good, m.bad,
          r`$u_1=E\dfrac{R_1}{R_1+R_2}=${e}\cdot\dfrac{${r1}}{${r1 + r2}}=${n(u1)}\ \text{V}$.`]; },
      () => { const r1 = pick(Rs), r2 = pick(Rs), r3 = pick(Rs), e = pick([12, 24, 30, 60, 100]); const u2 = e * r2 / (r1 + r2 + r3);
        const m = G.mc(u2, [e * r2 / (r1 + r2), e / 3, e * (r1 + r3) / (r1 + r2 + r3), e * r2 / (r1 + r3)], V);
        return ["M", r`Tre resistori in serie, $${r1}$, $${r2}$ e $${r3}\ \Omega$, sono alimentati con $${e}\ \text{V}$. Quanto vale la tensione sul resistore da $${r2}\ \Omega$?`, m.good, m.bad,
          r`$i=${e}/${r1 + r2 + r3}=${n(e / (r1 + r2 + r3))}\ \text{A}$; $u_2=${r2}\,i=${n(u2)}\ \text{V}$.`]; },
      () => { const r1 = pick(Rs), r2 = pick(Rs), i = pick([1, 2, 3, 5, 6, 10]); const i1 = i * r2 / (r1 + r2);
        const m = G.mc(i1, [i * r1 / (r1 + r2), i / 2 === i1 ? i * 0.75 : i / 2, i, i * r1 / r2], A);
        return ["M", r`Una corrente di $${i}\ \text{A}$ si divide tra $R_1=${r1}\ \Omega$ e $R_2=${r2}\ \Omega$ in parallelo. Quanta corrente passa in $R_1$?`, m.good, m.bad,
          r`$i_1=i\dfrac{R_2}{R_1+R_2}=${i}\cdot\dfrac{${r2}}{${r1 + r2}}=${n(i1)}\ \text{A}$: al numeratore va la resistenza dell'altro ramo.`]; },
      () => { const a = pick(Rs), b = pick(Rs), c = pick(Rs), i = pick([2, 3, 6, 10, 12]); const g = 1 / a + 1 / b + 1 / c; const ia = i * (1 / a) / g;
        const m = G.mc(ia, [i / 3, i * a / (a + b + c), i * (1 / b) / g, i - ia], A);
        return ["D", r`Una corrente di $${i}\ \text{A}$ si divide tra tre resistori in parallelo da $${a}$, $${b}$ e $${c}\ \Omega$. Quanta corrente passa nel resistore da $${a}\ \Omega$?`, m.good, m.bad,
          r`Partitore con le conduttanze: $i_1=i\dfrac{G_1}{G_1+G_2+G_3}=${i}\cdot\dfrac{${n(1 / a)}}{${n(g)}}=${n(ia)}\ \text{A}$.`]; },
      () => { const r1 = pick(Rs), r2 = pick(Rs), r3 = pick(Rs); const eq = r1 + par(r2, r3);
        const m = G.mc(eq, [r1 + r2 + r3, par(r1 + r2, r3), par(r1, r2, r3), r1 + (r2 + r3) / 2], O);
        return ["M", r`$R_1=${r1}\ \Omega$ è in serie al parallelo di $R_2=${r2}\ \Omega$ e $R_3=${r3}\ \Omega$. La resistenza equivalente è:`, m.good, m.bad,
          r`$R_2\parallel R_3=${n(par(r2, r3))}\ \Omega$; più $R_1$: $${n(eq)}\ \Omega$.`]; },
      () => { const r1 = pick(Rs), r2 = pick(Rs), r3 = pick(Rs); const eq = par(r1 + r2, r3);
        const m = G.mc(eq, [r1 + r2 + r3, r1 + par(r2, r3), par(r1, r2, r3), (r1 + r2) * r3 / 10], O);
        return ["M", r`La serie di $R_1=${r1}\ \Omega$ e $R_2=${r2}\ \Omega$ è in parallelo a $R_3=${r3}\ \Omega$. La resistenza equivalente è:`, m.good, m.bad,
          r`$R_1+R_2=${r1 + r2}\ \Omega$; in parallelo con $${r3}$: $\dfrac{${r1 + r2}\cdot${r3}}{${r1 + r2 + r3}}=${n(eq)}\ \Omega$.`]; },
      () => { const ri = pick([1, 2, 4, 5, 10]); const eq = ri + par(ri, ri + par(ri, 2 * ri));
        const m = G.mc(eq, [4 * ri, ri + par(ri, ri), par(ri, ri, ri) + ri, 2 * ri], O);
        return ["D", r`Una scala di resistori: tra $A$ e il nodo $C$ c'è $R=${ri}\ \Omega$; tra $C$ e $B$ c'è un altro $R$; sempre da $C$ parte un ramo con $R$ verso il nodo $D$, e tra $D$ e $B$ ci sono in parallelo $R$ e $2R$. Quanto vale $R_{AB}$?`, m.good, m.bad,
          r`Dal fondo: $R\parallel2R=\tfrac23R$; in serie a $R$: $\tfrac53R$; in parallelo a $R$: $\tfrac{5}{8}R$; più $R$ iniziale: $\tfrac{13}{8}R=${n(eq)}\ \Omega$.`]; },
      () => { const e = pick([6, 9, 12, 24, 48]), ri = pick([0.1, 0.2, 0.5, 1, 2]), i = pick([1, 2, 3, 4, 5]); const v = e - ri * i;
        const m = G.mc(v, [e + ri * i, e, ri * i, e - i], V);
        return ["F", r`Un generatore reale ha $E=${e}\ \text{V}$ e resistenza interna $R=${n(ri)}\ \Omega$ ed eroga $${i}\ \text{A}$. Qual è la tensione ai morsetti?`, m.good, m.bad,
          r`$u=E-Ri=${e}-${n(ri)}\cdot${i}=${n(v)}\ \text{V}$.`]; },
      () => { const e = pick([1.5, 6, 9, 12, 24]), ri = pick([0.05, 0.1, 0.2, 0.5, 1, 2]); const icc = e / ri;
        const m = G.mc(icc, [e * ri, ri / e, e, icc / 2], A);
        return ["F", r`Un bipolo attivo con $E=${n(e)}\ \text{V}$ in serie a $R=${n(ri)}\ \Omega$ viene cortocircuitato. Quanto vale la corrente?`, m.good, m.bad,
          r`In corto $u=0$: $i_{cc}=E/R=${n(e)}/${n(ri)}=${n(icc)}\ \text{A}$.`]; },
      () => { const e = pick([6, 10, 12, 20, 24]), ri = pick([2, 4, 5, 10]);
        const m = G.mc(e / ri, [e * ri, ri / e, e, e / ri / 2], A);
        return ["M", r`Si vuole sostituire un generatore $E=${e}\ \text{V}$ in serie a $R=${ri}\ \Omega$ con un generatore di corrente in parallelo a una resistenza. Quanto deve valere la corrente del generatore?`, m.good, m.bad,
          r`$I_0=E/R=${n(e / ri)}\ \text{A}$, con in parallelo la stessa $R=${ri}\ \Omega$ (cioè $G=${n(1 / ri)}\ \text{S}$).`]; },
      () => { const i0 = pick([0.5, 1, 2, 3, 5]), ri = pick([4, 5, 10, 20, 50]);
        const m = G.mc(i0 * ri, [i0 / ri, ri / i0, i0, i0 * ri * 2], V);
        return ["M", r`Un generatore di corrente $I_0=${n(i0)}\ \text{A}$ in parallelo a $R=${ri}\ \Omega$ va trasformato in un generatore di tensione in serie a una resistenza. Quanto vale la tensione?`, m.good, m.bad,
          r`$E=I_0\,R=${n(i0)}\cdot${ri}=${n(i0 * ri)}\ \text{V}$, con in serie la stessa $R$.`]; },
      () => { const e1 = pick([6, 10, 12, 20]), r1 = pick([2, 4, 5, 10]), e2 = pick([4, 8, 9, 15, 24]), r2 = pick([2, 3, 6, 10]); const U = (e1 / r1 + e2 / r2) / (1 / r1 + 1 / r2);
        const m = G.mc(U, [(e1 + e2) / 2, e1 + e2, (e1 * r1 + e2 * r2) / (r1 + r2), (e1 / r1 + e2 / r2)], V);
        return ["M", r`Due rami in parallelo tra i nodi $A$ e $B$: il primo con $E_1=${e1}\ \text{V}$ in serie a $R_1=${r1}\ \Omega$, il secondo con $E_2=${e2}\ \text{V}$ in serie a $R_2=${r2}\ \Omega$ (polarità concordi verso $A$). Quanto vale $U_{AB}$?`, m.good, m.bad,
          r`Millman: $U=\dfrac{${e1}/${r1}+${e2}/${r2}}{1/${r1}+1/${r2}}=\dfrac{${n(e1 / r1 + e2 / r2)}}{${n(1 / r1 + 1 / r2)}}=${n(U)}\ \text{V}$.`]; },
      () => { const e1 = pick([10, 12, 20, 24]), r1 = pick([2, 4, 5]), e2 = pick([6, 8, 9, 15]), r2 = pick([3, 6, 10]), r3 = pick([4, 5, 10, 20]); const U = (e1 / r1 + e2 / r2) / (1 / r1 + 1 / r2 + 1 / r3);
        const m = G.mc(U, [(e1 / r1 + e2 / r2) / (1 / r1 + 1 / r2), (e1 + e2) / 3, (e1 / r1 + e2 / r2 + 1 / r3) / (1 / r1 + 1 / r2), U * 2], V);
        return ["D", r`Tra i nodi $A$ e $B$ ci sono tre rami: $E_1=${e1}\ \text{V}$ con $R_1=${r1}\ \Omega$, $E_2=${e2}\ \text{V}$ con $R_2=${r2}\ \Omega$, e un resistore da $${r3}\ \Omega$ da solo. Generatori orientati verso $A$. Quanto vale $U_{AB}$?`, m.good, m.bad,
          r`Millman: $U=\dfrac{${n(e1 / r1)}+${n(e2 / r2)}}{${n(1 / r1)}+${n(1 / r2)}+${n(1 / r3)}}=${n(U)}\ \text{V}$. Il ramo senza generatore entra solo al denominatore.`]; },
      () => { const e1 = pick([12, 20, 24, 30]), r1 = pick([2, 4, 5]), e2 = pick([6, 8, 10]), r2 = pick([2, 3, 6]); const U = (e1 / r1 + e2 / r2) / (1 / r1 + 1 / r2); const i1 = (e1 - U) / r1;
        const m = G.mc(i1, [e1 / r1, U / r1, (e1 + U) / r1, -i1], A);
        return ["D", r`Due rami in parallelo: $E_1=${e1}\ \text{V}$ con $R_1=${r1}\ \Omega$ ed $E_2=${e2}\ \text{V}$ con $R_2=${r2}\ \Omega$, polarità concordi. Quanto vale la corrente nel ramo 1, nel verso di $E_1$?`, m.good, m.bad,
          r`Millman: $U=${n(U)}\ \text{V}$. Poi $I_1=(E_1-U)/R_1=(${e1}-${n(U)})/${r1}=${n(i1)}\ \text{A}$. (Nel ramo 2 circola la stessa corrente in verso opposto: il generatore più forte carica l'altro.)`]; },
      () => { const e = pick([10, 12, 20, 24]), i0 = pick([1, 2, 3]), r1 = pick([2, 4, 5, 10]), r2 = pick([4, 5, 10, 20]); const vE = e * r2 / (r1 + r2);
        const m = G.mc(vE, [e, e * r1 / (r1 + r2), i0 * par(r1, r2), vE + i0 * par(r1, r2)], V);
        return ["M", r`Un nodo $A$ è collegato a terra tramite $R_2=${r2}\ \Omega$, a un generatore $E=${e}\ \text{V}$ (verso terra) tramite $R_1=${r1}\ \Omega$, e riceve da un generatore di corrente $I_0=${i0}\ \text{A}$. Con la sovrapposizione, qual è il contributo del solo $E$ alla tensione di $A$?`, m.good, m.bad,
          r`Spento $I_0$ (circuito aperto) resta il partitore: $V_A'=E\dfrac{R_2}{R_1+R_2}=${n(vE)}\ \text{V}$.`]; },
      () => { const e = pick([10, 12, 20, 24]), i0 = pick([1, 2, 3]), r1 = pick([2, 4, 5, 10]), r2 = pick([4, 5, 10, 20]); const vI = i0 * par(r1, r2);
        const m = G.mc(vI, [i0 * r2, i0 * r1, i0 * (r1 + r2), e * r2 / (r1 + r2) + vI], V);
        return ["M", r`Un nodo $A$ è collegato a terra tramite $R_2=${r2}\ \Omega$, a un generatore $E=${e}\ \text{V}$ tramite $R_1=${r1}\ \Omega$, e riceve da un generatore di corrente $I_0=${i0}\ \text{A}$. Qual è il contributo del solo $I_0$ alla tensione di $A$?`, m.good, m.bad,
          r`Spento $E$ (corto), $R_1$ e $R_2$ sono in parallelo tra $A$ e terra: $V_A''=I_0\,(R_1\parallel R_2)=${i0}\cdot${n(par(r1, r2))}=${n(vI)}\ \text{V}$.`]; },
      () => { const e = pick([10, 12, 20, 24]), i0 = pick([1, 2, 3]), r1 = pick([2, 4, 5, 10]), r2 = pick([4, 5, 10, 20]); const v = (e / r1 + i0) / (1 / r1 + 1 / r2);
        const m = G.mc(v, [e * r2 / (r1 + r2), i0 * par(r1, r2), e + i0 * r2, (e + i0) * r2 / (r1 + r2)], V);
        return ["D", r`Un nodo $A$ è collegato a terra tramite $R_2=${r2}\ \Omega$, a un generatore $E=${e}\ \text{V}$ tramite $R_1=${r1}\ \Omega$, e riceve da un generatore di corrente $I_0=${i0}\ \text{A}$. Quanto vale la tensione di $A$ (somma dei due contributi)?`, m.good, m.bad,
          r`$V_A=E\dfrac{R_2}{R_1+R_2}+I_0(R_1\parallel R_2)=\dfrac{E/R_1+I_0}{1/R_1+1/R_2}=${n(v)}\ \text{V}$ (stesso risultato con Millman).`]; },
      () => { const e = pick([12, 24, 30, 60]), r1 = pick(Rs), r2 = pick(Rs); const eeq = e * r2 / (r1 + r2);
        const m = G.mc(eeq, [e, e * r1 / (r1 + r2), e * r2 / r1, e / 2 === eeq ? e * 0.4 : e / 2], V);
        return ["M", r`Partitore $R_1=${r1}\ \Omega$ (in alto) e $R_2=${r2}\ \Omega$ (in basso) alimentato da $E=${e}\ \text{V}$. Quanto vale la tensione di Thevenin vista ai capi di $R_2$?`, m.good, m.bad,
          r`A vuoto è il partitore: $E_{eq}=E\dfrac{R_2}{R_1+R_2}=${n(eeq)}\ \text{V}$.`]; },
      () => { const r1 = pick(Rs), r2 = pick(Rs); const req = par(r1, r2);
        const m = G.mc(req, [r1 + r2, r1, r2 === req ? r1 * 2 : r2, (r1 + r2) / 2], O);
        return ["M", r`Partitore $R_1=${r1}\ \Omega$ e $R_2=${r2}\ \Omega$ alimentato da un generatore ideale di tensione. Qual è la resistenza di Thevenin vista ai capi di $R_2$?`, m.good, m.bad,
          r`Spento il generatore (corto), $R_1$ e $R_2$ sono in parallelo tra i morsetti: $R_{eq}=${n(req)}\ \Omega$.`]; },
      () => { const eeq = pick([5, 6, 10, 12, 20]), req = pick([1, 2, 4, 5, 10]), rl = pick([1, 2, 3, 5, 10, 20]); const i = eeq / (req + rl);
        const m = G.mc(i, [eeq / rl, eeq / req, eeq / (req * rl), eeq * (req + rl) / 100], A);
        return ["M", r`Un circuito ha equivalente di Thevenin $E_{eq}=${eeq}\ \text{V}$, $R_{eq}=${req}\ \Omega$. Ai suoi morsetti si collega un carico da $${rl}\ \Omega$. Quanta corrente lo attraversa?`, m.good, m.bad,
          r`$I=\dfrac{E_{eq}}{R_{eq}+R_L}=\dfrac{${eeq}}{${req + rl}}=${n(i)}\ \text{A}$.`]; },
      () => { const eeq = pick([6, 10, 12, 20, 24]), req = pick([2, 3, 4, 5, 6]);
        const m = G.mc(eeq / req, [eeq * req, req / eeq, eeq, eeq / req / 2], A);
        return ["M", r`Un bipolo ha equivalente di Thevenin $E_{eq}=${eeq}\ \text{V}$, $R_{eq}=${req}\ \Omega$. Quanto vale la corrente $I_{eq}$ del suo equivalente di Norton?`, m.good, m.bad,
          r`$I_{eq}=E_{eq}/R_{eq}=${n(eeq / req)}\ \text{A}$: è la corrente di cortocircuito.`]; },
      () => { const v0 = pick([6, 9, 12, 15, 20]), icc = pick([0.5, 1, 2, 3, 4]);
        const m = G.mc(v0 / icc, [v0 * icc, icc / v0, v0, v0 / icc / 2], O);
        return ["D", r`Misurando un bipolo si trova tensione a vuoto $${v0}\ \text{V}$ e corrente di cortocircuito $${n(icc)}\ \text{A}$. Qual è la sua resistenza equivalente di Thevenin?`, m.good, m.bad,
          r`$R_{eq}=E_{eq}/I_{eq}=${v0}/${n(icc)}=${n(v0 / icc)}\ \Omega$.`]; },
      () => { const ri = pick([2, 4, 5, 8, 10, 20]);
        const fmt = (x) => "$" + u(x, r`\text{S}`) + "$";
        const m = G.mc(1 / ri, [ri, 1 / (2 * ri), 2 / ri, ri / 10], fmt);
        return ["F", r`Un resistore ha $R=${ri}\ \Omega$. Quanto vale la sua conduttanza?`, m.good, m.bad, r`$G=1/R=1/${ri}=${n(1 / ri)}\ \text{S}$.`]; },
      () => { const g1 = pick([1, 2, 5, 10, 20]), g2 = pick([2, 4, 5, 10, 25]);
        const m = G.mc(g1 + g2, [g1 * g2 / (g1 + g2), Math.abs(g1 - g2) || g1 * 3, g1 * g2, (g1 + g2) / 2], MS);
        return ["F", r`Due conduttanze da $${g1}\ \text{mS}$ e $${g2}\ \text{mS}$ sono in parallelo. La conduttanza equivalente è:`, m.good, m.bad,
          r`In parallelo le conduttanze si sommano: $${g1 + g2}\ \text{mS}$.`]; },
      () => { const ri = pick(Rs), i = pick([0.5, 1, 1.5, 2, 3]);
        const m = G.mc(ri * i * i, [ri * i, ri * ri * i, ri * i * i / 2, ri * i * i * 2], W);
        return ["F", r`Un resistore da $${ri}\ \Omega$ è attraversato da $${n(i)}\ \text{A}$. Quanta potenza dissipa?`, m.good, m.bad, r`$P=R\,i^2=${ri}\cdot${n(i * i)}=${n(ri * i * i)}\ \text{W}$.`]; },
      () => { const ri = pick(Rs), v = pick([5, 10, 12, 20, 24]);
        const m = G.mc(v * v / ri, [v / ri, v * ri, v * v * ri, v * v / ri / 2], W);
        return ["F", r`Ai capi di un resistore da $${ri}\ \Omega$ ci sono $${v}\ \text{V}$. Quanta potenza dissipa?`, m.good, m.bad, r`$P=u^2/R=${v * v}/${ri}=${n(v * v / ri)}\ \text{W}$.`]; },
      () => { const v = pick([5, 10, 12, 24, 230]), i = pick([0.1, 0.2, 0.5, 2, 4]);
        const m = G.mc(v / i, [v * i, i / v, v / i / 2, v * i * 2], O);
        return ["F", r`Un resistore ha $${v}\ \text{V}$ ai capi ed è attraversato da $${n(i)}\ \text{A}$. Quanto vale $R$?`, m.good, m.bad, r`$R=u/i=${v}/${n(i)}=${n(v / i)}\ \Omega$.`]; },
      () => { const e = pick([12, 24, 48]), ri = pick([1, 2, 3, 4]), rl = pick([2, 4, 6, 8, 10, 12]); const i = e / (ri + rl); const pl = rl * i * i, pr = ri * i * i;
        const m = G.mc(pl, [e * i, pr, e * e / rl, pl + pr], W);
        return ["M", r`Un generatore $E=${e}\ \text{V}$ con resistenza interna $${ri}\ \Omega$ alimenta un carico da $${rl}\ \Omega$. Quanta potenza arriva al carico?`, m.good, m.bad,
          r`$i=${e}/${ri + rl}=${n(i)}\ \text{A}$; $P_L=R_Li^2=${n(pl)}\ \text{W}$. Il generatore eroga $Ei=${n(e * i)}\ \text{W}$, di cui $${n(pr)}\ \text{W}$ si perdono nella resistenza interna.`]; },
      () => { const ri = pick([1, 2, 4, 5]), rl = pick([1, 2, 4, 8, 10, 20]); const eta = rl / (ri + rl) * 100;
        const fmt = (x) => "$" + n(x, 3) + r`\%$`;
        const m = G.mc(eta, [ri / (ri + rl) * 100, rl / ri * 100 > 100 ? 50 : rl / ri * 100, 50 === eta ? 75 : 50, 100 - eta / 2], fmt);
        return ["D", r`Un generatore con resistenza interna $${ri}\ \Omega$ alimenta un carico da $${rl}\ \Omega$. Che frazione della potenza prodotta ($E\,i$) arriva al carico?`, m.good, m.bad,
          r`$\dfrac{R_Li^2}{Ei}=\dfrac{R_L}{R+R_L}=\dfrac{${rl}}{${ri + rl}}\approx${n(eta)}\%$. Il resto si dissipa dentro il generatore.`]; },
      () => { const e = pick([12, 24, 48, 100]), ri = pick([1, 2, 4, 5, 10]), rl = pick([2, 5, 10, 20, 50]); const v = e * rl / (ri + rl);
        const m = G.mc(v, [e, e * ri / (ri + rl), e - ri, e * rl / ri], V);
        return ["M", r`Un bipolo attivo con $E=${e}\ \text{V}$ e resistenza interna $${ri}\ \Omega$ alimenta un carico da $${rl}\ \Omega$. Qual è la tensione ai morsetti?`, m.good, m.bad,
          r`È un partitore: $u=E\dfrac{R_L}{R+R_L}=${n(v)}\ \text{V}$, minore della tensione a vuoto $${e}\ \text{V}$.`]; },
      () => { const ry = pick([2, 5, 10, 12, 20, 30]);
        const m = G.mc(3 * ry, [ry / 3, ry, Math.sqrt(3) * ry, 2 * ry], O);
        return ["F", r`Una stella simmetrica ha tre resistori da $${ry}\ \Omega$. Ogni lato del triangolo equivalente vale:`, m.good, m.bad, r`$R_\Delta=3R_Y=${3 * ry}\ \Omega$.`]; },
      () => { const rd = pick([3, 6, 9, 12, 30, 60, 90]);
        const m = G.mc(rd / 3, [rd * 3, rd, rd / Math.sqrt(3), rd / 2], O);
        return ["F", r`Un triangolo simmetrico ha tre resistori da $${rd}\ \Omega$. Ogni ramo della stella equivalente vale:`, m.good, m.bad, r`$R_Y=R_\Delta/3=${n(rd / 3)}\ \Omega$.`]; },
      () => { const a = pick([10, 20, 30, 40, 60]), b = pick([10, 20, 30, 50]), c = pick([10, 20, 40, 60]); const s = a + b + c;
        const m = G.mc(a * b / s, [b * c / s, a * c / s, s / 3, a * b / (a + b)], O);
        return ["M", r`Triangolo con $R_{12}=${a}\ \Omega$, $R_{13}=${b}\ \Omega$, $R_{23}=${c}\ \Omega$. Quanto vale il ramo $R_1$ della stella equivalente?`, m.good, m.bad,
          r`$R_1=\dfrac{R_{12}R_{13}}{R_{12}+R_{13}+R_{23}}=\dfrac{${a}\cdot${b}}{${s}}=${n(a * b / s)}\ \Omega$.`]; },
      () => { const a = pick([2, 3, 5, 10]), b = pick([4, 5, 6, 10]), c = pick([2, 5, 8, 10]); const d = a * b + b * c + c * a;
        const m = G.mc(d / c, [d / a, d / b, a + b, a * b / c], O);
        return ["M", r`Stella con $R_1=${a}\ \Omega$, $R_2=${b}\ \Omega$, $R_3=${c}\ \Omega$. Quanto vale il lato $R_{12}$ del triangolo equivalente?`, m.good, m.bad,
          r`$\Delta=R_1R_2+R_2R_3+R_3R_1=${d}$; $R_{12}=\Delta/R_3=${d}/${c}=${n(d / c)}\ \Omega$.`]; },
      () => { const r3 = pick([2, 4, 5, 10]), r1 = pick([3, 5, 8, 10]), r2 = pick([1, 4, 6, 12]);
        const fmt = (x) => "$R_1=" + u(x, r`\Omega`) + "$";
        const m = G.mc(r1, [r1 + r3, r3, r2, r1 + r2 + r3], fmt);
        return ["D", r`Una stella ha matrice di resistenza $\begin{pmatrix}${r1 + r3}&${r3}\\${r3}&${r2 + r3}\end{pmatrix}\ \Omega$ (morsetto 3 come riferimento). Quanto vale $R_1$?`, m.good, m.bad,
          r`Il termine fuori diagonale è $R_3=${r3}\ \Omega$; il primo termine diagonale è $R_1+R_3$, quindi $R_1=${r1 + r3}-${r3}=${r1}\ \Omega$.`]; },
      () => { const e1 = pick([3, 5, 6, 9, 12]), e2 = pick([2, 4, 6, 10]), conc = pick([true, false]);
        const res = conc ? e1 + e2 : e1 - e2;
        const m = G.mc(res, conc ? [e1 - e2, e1 * e2, (e1 + e2) / 2] : [e1 + e2, e2 - e1, e1 * e2], V);
        return ["F", r`Due generatori ideali di tensione da $${e1}\ \text{V}$ e $${e2}\ \text{V}$ sono in serie ${conc ? "con polarità concordi" : "con polarità opposte (il secondo si contrappone al primo)"}. Che tensione si ottiene, nel verso del primo?`, m.good, m.bad,
          r`In serie le tensioni si sommano con il segno: $${conc ? `${e1}+${e2}` : `${e1}-${e2}`}=${res}\ \text{V}$.`]; },
      () => { const i1 = pick([1, 2, 3, 5]), i2 = pick([0.5, 1.5, 2, 4]), conc = pick([true, false]);
        const res = conc ? i1 + i2 : i1 - i2;
        const m = G.mc(res, conc ? [i1 - i2, i1 * i2, (i1 + i2) / 2] : [i1 + i2, i2 - i1, i1 * i2], A);
        return ["F", r`Due generatori ideali di corrente da $${i1}\ \text{A}$ e $${n(i2)}\ \text{A}$ sono in parallelo, ${conc ? "con correnti nello stesso verso" : "con correnti in versi opposti"}. A quale generatore equivalgono (nel verso del primo)?`, m.good, m.bad,
          r`In parallelo le correnti si sommano con il segno: $${n(res)}\ \text{A}$.`]; },
    ];
  })()
});
