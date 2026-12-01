registerTopic("opamp", {
  name: "Amplificatore operazionale",
  blurb: "Cap. 9 · Modo differenziale e comune, CMRR, op-amp ideale, non invertente, invertente e buffer, sommatori e differenziale, integratore e derivatore, filtri attivi, limiti reali (offset, GBW, slew rate), comparatore",
  questions: (() => {
    const n = G.n, u = G.u, int = G.int, pick = G.pick, rnd = G.rnd;
    const mcx = (c, cands, fmt) => G.mc(c, cands.concat(Number.isInteger(c) && Math.abs(c) <= 40 ? [c + 1, c - 1, c + 2, c * 2, c + 3] : [c * 2, c / 2, c * 3, c / 3, c * 1.5, c * 10]), fmt);
    const F = (unit) => (x) => "$" + u(x, unit) + "$";
    const V = F(r`\text{V}`), mV = F(r`\text{mV}`), uV = F(r`\mu\text{V}`), kO = F(r`\text{k}\Omega`), Hz = F(r`\text{Hz}`), kHz = F(r`\text{kHz}`), nF = F(r`\text{nF}`), ms = F(r`\text{ms}`), dB = F(r`\text{dB}`), SR = F(r`\text{V}/\mu\text{s}`);
    const num = (x) => "$" + n(x) + "$";
    const sg = (x) => (x < 0 ? "(" + n(x) + ")" : n(x));
    return [
      /* ---------- struttura ---------- */
      ["F", r`Quali terminali ha un amplificatore operazionale?`,
        r`due ingressi (non invertente $v^+$ e invertente $v^-$), un'uscita e due terminali di alimentazione, di solito $\pm V_{AL}$`, [r`un ingresso, un'uscita e un terminale di massa`, r`due uscite complementari e un ingresso`, r`gate, drain e source`],
        r`È un circuito integrato con due ingressi e un'uscita, alimentato di solito in modo simmetrico.`],
      ["M", r`In generale l'uscita di un op-amp si scrive $v_o=A^+v^++A^-v^-$. Come si definiscono il guadagno differenziale e quello di modo comune?`,
        r`$A_d=\dfrac{A^+-A^-}{2}$ e $A_{cm}=A^++A^-$`, [r`$A_d=A^+-A^-$ e $A_{cm}=\dfrac{A^++A^-}{2}$`, r`$A_d=A^+A^-$ e $A_{cm}=A^+/A^-$`, r`$A_d=A^++A^-$ e $A_{cm}=A^+-A^-$`],
        r`Sostituendo $v^+=v_{cm}+v_d/2$ e $v^-=v_{cm}-v_d/2$ si ottiene $v_o=A_{cm}v_{cm}+A_dv_d$.`],
      ["F", r`Come si definiscono la tensione differenziale e quella di modo comune all'ingresso di un op-amp?`,
        r`$v_d=v^+-v^-$ (la differenza) e $v_{cm}=\dfrac{v^++v^-}{2}$ (la media)`, [r`$v_d=\dfrac{v^+-v^-}{2}$ e $v_{cm}=v^++v^-$`, r`$v_d=v^++v^-$ e $v_{cm}=v^+-v^-$`, r`$v_d=v^+\cdot v^-$ e $v_{cm}=v^+/v^-$`],
        r`L'op-amp è progettato per amplificare la differenza e ignorare ciò che i due ingressi hanno in comune.`],
      ["M", r`Note $v_d$ e $v_{cm}$, come si ricavano le tensioni dei due ingressi?`,
        r`$v^+=v_{cm}+v_d/2$ e $v^-=v_{cm}-v_d/2$`, [r`$v^+=v_{cm}+v_d$ e $v^-=v_{cm}-v_d$`, r`$v^+=v_d+v_{cm}/2$ e $v^-=v_d-v_{cm}/2$`, r`$v^+=v_d$ e $v^-=v_{cm}$`],
        r`Sommando si ritrova $v^++v^-=2v_{cm}$, sottraendo $v^+-v^-=v_d$.`],
      ["F", r`Che valori hanno $A_d$ e $A_{cm}$ in un buon op-amp?`,
        r`$A_d$ grandissimo ($10^4$-$10^6$) e $A_{cm}$ il più piccolo possibile (1-10)`, [r`$A_d$ e $A_{cm}$ entrambi intorno a $10^5$`, r`$A_d\simeq1$ e $A_{cm}$ grandissimo`, r`$A_d$ di circa 10 e $A_{cm}$ nullo per costruzione`],
        r`Deve amplificare molto la differenza e quasi niente il modo comune.`],
      ["M", r`Che cos'è il CMRR di un op-amp e che valori tipici ha?`,
        r`il rapporto di reiezione del modo comune $A_d/A_{cm}$, tipicamente da $80\ \text{dB}$ a $120\ \text{dB}$`, [r`il rapporto $A_{cm}/A_d$, tipicamente da $-80$ a $-120\ \text{dB}$`, r`la massima velocità di variazione dell'uscita, in $\text{V}/\mu\text{s}$`, r`il prodotto guadagno-banda, tipicamente $1\ \text{MHz}$`],
        r`$\text{CMRR}=A_d/A_{cm}$, $\text{CMRR}_{dB}=20\log_{10}(A_d/A_{cm})$: dice quanto l'op-amp è bravo a ignorare il modo comune.`],
      ["M", r`Perché un CMRR alto è utile?`,
        r`perché spesso il segnale utile è la differenza tra due fili, mentre i disturbi arrivano uguali su entrambi e vengono eliminati`, [r`perché aumenta la banda dell'amplificatore`, r`perché riduce lo slew rate`, r`perché permette di usare un'alimentazione singola`],
        r`I disturbi comuni ai due ingressi sono modo comune: un buon op-amp li ignora.`],
      ["F", r`Com'è fatta la caratteristica statica $v_o(v_d)$ di un op-amp?`,
        r`una zona lineare molto ripida (pendenza $A_d$) e due zone di saturazione con l'uscita bloccata a circa $\pm V_{AL}$`, [r`una retta con pendenza 1 per ogni valore di $v_d$`, r`una parabola con il vertice in $v_d=0$`, r`un gradino che vale zero per $v_d<0$ e $V_{AL}$ per $v_d>0$, senza zona lineare`],
        r`L'uscita non può andare oltre le tensioni di alimentazione.`],
      ["M", r`Perché un op-amp usato da solo, ad anello aperto, non è utilizzabile come amplificatore?`,
        r`perché la zona lineare è strettissima: con $A_d=10^6$ bastano pochi microvolt per mandarlo in saturazione, e qualunque disturbo lo fa`, [r`perché ad anello aperto il guadagno è nullo`, r`perché ad anello aperto gli ingressi assorbono molta corrente`, r`perché ad anello aperto l'uscita è sempre zero`],
        r`Nell'Esempio 9.1, con alimentazione $\pm3\ \text{V}$, bastano $3\ \mu\text{V}$. Per amplificare serve la retroazione.`],
      ["M", r`Quali valori hanno, tipicamente, la resistenza di ingresso e quella di uscita del circuito equivalente dell'op-amp?`,
        r`$R_{in}$ grande (da $1\ \text{M}\Omega$ fino a $\text{T}\Omega$) e $R_o$ piccola (da $10\ \Omega$ a qualche centinaio)`, [r`$R_{in}$ piccola (qualche ohm) e $R_o$ grande (qualche megaohm)`, r`entrambe di circa $1\ \text{k}\Omega$`, r`$R_{in}$ e $R_o$ entrambe infinite`],
        r`Sono già vicine ai valori ideali di un amplificatore di tensione.`],

      /* ---------- regole ideali e non invertente ---------- */
      ["F", r`Quali sono le due regole dell'op-amp ideale con retroazione negativa?`,
        r`cortocircuito virtuale $v^+=v^-$ e correnti di ingresso nulle $i^+=i^-=0$`, [r`$v_o=0$ e $i^+=i^-$`, r`$v^+=0$ e $v^-=v_o$`, r`$v^+=-v^-$ e $i_o=0$`],
        r`Con $A_d$ enorme e $v_o$ finita, $v_d=v_o/A_d$ è praticamente zero; con $R_{in}$ enorme negli ingressi non entra corrente.`],
      ["M", r`Perché, con retroazione negativa, i due ingressi dell'op-amp stanno praticamente alla stessa tensione?`,
        r`perché $v_d=v_o/A_d$: con $A_d$ enorme e $v_o$ finita, $v_d$ è quasi zero`, [r`perché i due ingressi sono collegati internamente`, r`perché la resistenza di ingresso è nulla`, r`perché l'uscita è a massa`],
        r`Il cortocircuito è "virtuale": nessun collegamento fisico, è la retroazione che corregge l'uscita e forza $v^+=v^-$.`],
      ["M", r`Quando NON vale il cortocircuito virtuale?`,
        r`quando non c'è retroazione negativa o quando l'op-amp è in saturazione`, [r`quando l'ingresso non invertente è a massa`, r`quando il guadagno del circuito è maggiore di 10`, r`quando si usano resistori diversi da $1\ \text{k}\Omega$`],
        r`Per esempio nel comparatore, che lavora senza retroazione: lì l'uscita satura e $v^+\neq v^-$.`],
      ["M", r`Nell'amplificatore non invertente, che tipo di retroazione realizza il partitore $R_1$-$R_2$?`,
        r`retroazione tensione-tensione: misura la tensione di uscita e confronta una tensione all'ingresso`, [r`retroazione corrente-corrente`, r`retroazione positiva`, r`nessuna: il partitore serve solo a polarizzare`],
        r`Il partitore riporta una frazione $\beta$ dell'uscita sull'ingresso invertente, dove viene confrontata con il segnale.`],
      ["M", r`Nell'analisi del non invertente con il modello completo, quanto vale il fattore di retroazione $\beta$ (trascurando $R_o$)?`,
        r`$\beta=\dfrac{R_{11}}{R_{11}+R_2}$, con $R_{11}=R_1\parallel R_{in}$`, [r`$\beta=\dfrac{R_2}{R_1+R_2}$`, r`$\beta=\dfrac{R_1+R_2}{R_1}$`, r`$\beta=R_2/R_1$`],
        r`$\beta$ è la frazione dell'uscita che il partitore riporta indietro; con $R_{in}\gg R_1$, $\beta\simeq R_1/(R_1+R_2)$ e $1/\beta=1+R_2/R_1$.`],
      ["F", r`Quanto vale il guadagno dell'amplificatore non invertente con op-amp ideale?`,
        r`$A_{v,f}=1+\dfrac{R_2}{R_1}$`, [r`$A_{v,f}=-\dfrac{R_2}{R_1}$`, r`$A_{v,f}=\dfrac{R_2}{R_1}$`, r`$A_{v,f}=\dfrac{R_1}{R_1+R_2}$`],
        r`$v^-=v^+=v_e$, in $R_1$ passa $v_e/R_1$, che passa tutta in $R_2$: $v_o=v_e(1+R_2/R_1)$.`],
      ["M", r`Come sono le resistenze di ingresso e di uscita dell'amplificatore non invertente?`,
        r`resistenza di ingresso altissima e di uscita bassissima`, [r`resistenza di ingresso pari a $R_1$ e di uscita pari a $R_2$`, r`resistenza di ingresso nulla e di uscita infinita`, r`entrambe pari a $R_1\parallel R_2$`],
        r`Il segnale entra direttamente nell'ingresso non invertente, che non assorbe corrente; la retroazione tensione-tensione abbassa la resistenza di uscita.`],
      ["F", r`Come si ottiene un inseguitore di tensione (buffer) con un op-amp?`,
        r`collegando l'uscita direttamente all'ingresso invertente e il segnale a quello non invertente: guadagno 1`, [r`collegando entrambi gli ingressi a massa`, r`collegando l'uscita all'ingresso non invertente`, r`mettendo un condensatore tra uscita e ingresso invertente`],
        r`È il non invertente con $R_2=0$ e senza $R_1$: $A_{v,f}=1$.`],
      ["M", r`A che cosa serve un buffer con op-amp, se non amplifica?`,
        r`a collegare una sorgente debole a un carico pesante senza che la sorgente "si sieda", grazie a resistenza di ingresso altissima e di uscita bassissima`, [r`a invertire il segno del segnale`, r`a integrare il segnale`, r`a confrontare il segnale con una soglia`],
        r`L'uscita copia l'ingresso, ma la corrente al carico la fornisce l'op-amp, non la sorgente.`],

      /* ---------- invertente ---------- */
      ["F", r`Quanto vale il guadagno dell'amplificatore invertente con op-amp ideale?`,
        r`$A_{v,f}=-\dfrac{R_2}{R_1}$`, [r`$A_{v,f}=1+\dfrac{R_2}{R_1}$`, r`$A_{v,f}=-\dfrac{R_1}{R_2}$`, r`$A_{v,f}=-\left(1+\dfrac{R_2}{R_1}\right)$`],
        r`$v^-=v^+=0$, in $R_1$ passa $v_{in}/R_1$ che attraversa $R_2$: $v_o=-R_2v_{in}/R_1$.`],
      ["M", r`Che cos'è la massa virtuale nell'amplificatore invertente?`,
        r`il nodo invertente, che sta a zero volt grazie alla retroazione pur non essendo collegato a massa`, [r`il morsetto di massa dell'alimentazione`, r`l'ingresso non invertente collegato a massa`, r`il nodo di uscita quando l'op-amp è saturo`],
        r`Con $v^+=0$ il cortocircuito virtuale impone $v^-=0$.`],
      ["M", r`Quanto vale la resistenza di ingresso vista dalla sorgente in un amplificatore invertente?`,
        r`$R_1$, perché dall'altra parte di $R_1$ c'è la massa virtuale`, [r`infinita, perché l'op-amp non assorbe corrente`, r`$R_1+R_2$`, r`$R_2$`],
        r`La sorgente vede $R_1$ verso un nodo a zero volt. A differenza del non invertente, qui la resistenza di ingresso non è altissima.`],
      ["F", r`Che cosa indica il segno meno nel guadagno dell'amplificatore invertente?`,
        r`che l'uscita è capovolta, cioè sfasata di $180^\circ$ rispetto all'ingresso`, [r`che il guadagno è minore di 1`, r`che l'uscita è ritardata di un quarto di periodo`, r`che il circuito assorbe potenza dall'uscita`],
        r`Un ingresso positivo dà un'uscita negativa e viceversa.`],
      ["D", r`Un resistore è collegato tra la massa virtuale di un amplificatore invertente e la massa vera. Che cosa cambia?`,
        r`niente: ha zero volt da entrambi i lati e non ci passa corrente`, [r`il guadagno raddoppia`, r`il guadagno diventa positivo`, r`la resistenza di ingresso si dimezza`],
        r`È la proprietà che permette di costruire i sommatori: ogni ingresso manda la sua corrente nella massa virtuale indipendentemente dagli altri.`],

      /* ---------- sommatori e differenziali ---------- */
      ["M", r`Perché, in un sommatore invertente, ogni ingresso contribuisce all'uscita indipendentemente dagli altri?`,
        r`perché il nodo invertente è sempre a zero volt (massa virtuale): ogni ingresso vi manda la corrente $v_i/R_i$, e le correnti si sommano in $R_f$`, [r`perché ogni ingresso ha il suo op-amp`, r`perché i resistori di ingresso sono tutti uguali`, r`perché gli ingressi sono collegati all'ingresso non invertente`],
        r`$v_o=-R_f\sum_i v_i/R_i$: scegliendo i resistori si sceglie il peso di ciascun ingresso.`],
      ["M", r`Quale espressione dà l'uscita di un sommatore invertente con $n$ ingressi e resistenza di retroazione $R_f$?`,
        r`$v_o=-R_f\displaystyle\sum_{i=1}^{n}\frac{v_i}{R_i}$`, [r`$v_o=R_f\displaystyle\sum_{i=1}^{n}v_iR_i$`, r`$v_o=-\displaystyle\sum_{i=1}^{n}\frac{R_i}{R_f}v_i$`, r`$v_o=\left(1+\dfrac{R_f}{R_i}\right)\displaystyle\sum_{i=1}^{n}v_i$`],
        r`Ogni peso vale $R_f/R_i$, con il segno meno.`],
      ["M", r`Con un solo op-amp, come si ottiene un'uscita che dipende dalla differenza di due segnali?`,
        r`usando entrambi gli ingressi: un segnale entra nell'invertente tramite $R_1$, l'altro nel non invertente`, [r`con un sommatore invertente a due ingressi`, r`mettendo due condensatori in serie agli ingressi`, r`invertendo l'alimentazione`],
        r`Il sommatore invertente fa solo somme, con il segno meno. Per la sovrapposizione degli effetti, $v_1$ vede un invertente e $v_2$ un non invertente.`],
      ["D", r`Nel circuito di Fig. 9.12 ($v_1$ sull'invertente tramite $R_1$, $v_2$ direttamente sul non invertente) l'uscita è $v_o=-\gamma v_1+\alpha v_2$. Che legame c'è tra i pesi?`,
        r`$\gamma=R_2/R_1$ e $\alpha=\gamma+1$: i due pesi non sono indipendenti`, [r`$\alpha=\gamma=R_2/R_1$`, r`$\alpha=\gamma-1$`, r`$\alpha$ e $\gamma$ si scelgono liberamente`],
        r`Con solo $v_1$ è un invertente ($-R_2/R_1$), con solo $v_2$ un non invertente ($1+R_2/R_1$).`],
      ["D", r`Nel circuito che amplifica la differenza di due segnali, come si ottiene un peso $\alpha<\gamma+1$ per l'ingresso non invertente?`,
        r`riducendo $v_2$ con un partitore $R_3$-$R_4$ prima dell'ingresso non invertente`, [r`aggiungendo un resistore $R_x$ tra ingresso invertente e massa`, r`aumentando $R_1$`, r`mettendo un condensatore in parallelo a $R_2$`],
        r`$v_o=-\dfrac{R_2}{R_1}v_1+\left(1+\dfrac{R_2}{R_1}\right)\dfrac{R_4}{R_3+R_4}v_2$.`],
      ["D", r`Come si ottiene un peso $\alpha>\gamma+1$ per l'ingresso non invertente?`,
        r`aggiungendo un resistore $R_x$ tra l'ingresso invertente e massa: $\alpha=1+R_2/(R_1\parallel R_x)$`, [r`mettendo un partitore $R_3$-$R_4$ prima dell'ingresso non invertente`, r`aggiungendo un resistore tra uscita e ingresso non invertente`, r`non è possibile con un solo op-amp`],
        r`Con solo $v_2$ attivo, $R_x$ è in parallelo a $R_1$ e aumenta il guadagno non invertente.`],
      ["D", r`Perché il resistore $R_x$ tra ingresso invertente e massa cambia solo il peso di $v_2$ e non quello di $v_1$?`,
        r`perché quando agisce solo $v_1$ il nodo invertente è a massa virtuale e $R_x$ ha zero volt ai capi; quando agisce solo $v_2$, invece, $R_x$ è in parallelo a $R_1$`, [r`perché $R_x$ è collegato all'ingresso non invertente`, r`perché $v_1$ non passa mai per il nodo invertente`, r`perché $R_x$ è in serie a $R_2$`],
        r`Con $v_2=0$ l'ingresso non invertente è a massa e quello invertente è massa virtuale.`],
      ["M", r`Quale condizione deve valere perché il circuito di Fig. 9.13 sia un amplificatore differenziale, cioè con uscita dipendente solo da $v_2-v_1$?`,
        r`$\dfrac{R_4}{R_3}=\dfrac{R_2}{R_1}$; allora $v_o=\dfrac{R_2}{R_1}(v_2-v_1)$`, [r`$R_1=R_2$ e $R_3=R_4$; allora $v_o=v_2-v_1$ sempre`, r`$R_3=R_2$ e $R_4=R_1$`, r`$R_1R_2=R_3R_4$`],
        r`Imponendo pesi uguali, $\left(1+\dfrac{R_2}{R_1}\right)\dfrac{R_4}{R_3+R_4}=\dfrac{R_2}{R_1}$, si ottiene $R_4/R_3=R_2/R_1$.`],
      ["M", r`Come si scelgono in pratica i resistori di un amplificatore differenziale, e perché devono essere precisi?`,
        r`$R_3=R_1$ e $R_4=R_2$: più i rapporti sono uguali, meglio il circuito elimina il modo comune`, [r`tutti uguali, per avere guadagno 1`, r`$R_3=R_2$ e $R_4=R_1$, per simmetria`, r`con tolleranze larghe, perché la retroazione corregge gli errori`],
        r`Nell'Esercizio 9.3 un errore dell'1% su $R_4$ produce circa $8{,}3\ \text{mV}$ in uscita con $v_1=v_2=1\ \text{V}$, invece di zero.`],
      ["D", r`Nel sommatore generalizzato, con $A=\sum a_i$ (pesi positivi) e $B=\sum b_j$ (pesi negativi), quando servono i resistori $R_x$ e $R_y$?`,
        r`se $A=B+1$ nessuno dei due; se $A>B+1$ serve $R_x$ (dall'invertente a massa); se $A<B+1$ serve $R_y$ (dal non invertente a massa)`, [r`servono sempre entrambi`, r`se $A>B$ serve $R_y$, se $A<B$ serve $R_x$`, r`se $A=B$ nessuno; altrimenti serve sempre $R_x$`],
        r`È la generalizzazione del caso a due ingressi, dove il peso positivo era $\gamma+1$.`],
      ["M", r`Nel sommatore generalizzato, quanto vale il peso $b_j$ di una tensione che entra nell'ingresso invertente tramite $R_j$?`,
        r`$b_j=R_f/R_j$`, [r`$b_j=R_j/R_f$`, r`$b_j=1+R_f/R_j$`, r`$b_j=R_fR_j$`],
        r`È lo stesso peso del sommatore invertente.`],

      /* ---------- altri circuiti ---------- */
      ["M", r`Quanto vale il guadagno di corrente dell'amplificatore di corrente di Fig. 9.16?`,
        r`$A_I=-\left(1+\dfrac{R_2}{R_1}\right)$`, [r`$A_I=-\dfrac{R_2}{R_1}$`, r`$A_I=1+\dfrac{R_1}{R_2}$`, r`$A_I=\dfrac{R_1}{R_1+R_2}$`],
        r`$i_e$ passa tutta in $R_2$ (nodo $x$ a massa virtuale), il nodo $y$ va a $-R_2i_e$ e in $R_1$ passa $-R_2i_e/R_1$: $i_o=-\dfrac{R_2}{R_1}i_e-i_e$.`],
      ["M", r`Che cosa calcola un op-amp con un resistore $R$ in ingresso e un condensatore $C$ in retroazione?`,
        r`l'integrale del segnale: $v_o(t)=-\dfrac{1}{RC}\displaystyle\int v_e(t)\,dt$`, [r`la derivata del segnale: $v_o=-RC\,dv_e/dt$`, r`il logaritmo del segnale`, r`il quadrato del segnale`],
        r`La corrente $v_e/R$ arriva alla massa virtuale e carica il condensatore; l'uscita è l'opposto della tensione su $C$.`],
      ["F", r`Che cosa dà in uscita un integratore se in ingresso c'è una tensione costante?`,
        r`una rampa`, [r`una tensione costante`, r`un'onda quadra`, r`zero`],
        r`L'integrale di una costante cresce linearmente nel tempo (con segno opposto).`],
      ["M", r`Qual è la funzione di trasferimento dell'integratore in regime sinusoidale?`,
        r`$H(j\omega)=-\dfrac{1}{j\omega RC}$: il guadagno è tanto più grande quanto più la frequenza è bassa`, [r`$H(j\omega)=-j\omega RC$: il guadagno cresce con la frequenza`, r`$H(j\omega)=-\dfrac{R_2}{R_1}$, costante`, r`$H(j\omega)=\dfrac{1}{1+j\omega RC}$`],
        r`È $-Z_2/Z_1$ con $Z_2=1/(j\omega C)$ e $Z_1=R$.`],
      ["D", r`Qual è il problema dell'integratore in continua e come si risolve nei circuiti reali?`,
        r`in continua il condensatore è aperto e il guadagno è infinito: anche l'offset viene integrato finché l'uscita satura; si mette un resistore grande in parallelo al condensatore`, [r`in continua il guadagno è nullo; si aggiunge un secondo condensatore in serie`, r`in continua l'op-amp oscilla; si riduce l'alimentazione`, r`in continua il condensatore si scarica; si usa un condensatore più grande`],
        r`Il resistore in parallelo limita il guadagno in continua.`],
      ["M", r`Che cosa calcola il derivatore con op-amp?`,
        r`$v_o=-RC\dfrac{dv_e}{dt}$`, [r`$v_o=-\dfrac{1}{RC}\displaystyle\int v_e\,dt$`, r`$v_o=RC\,v_e$`, r`$v_o=-\dfrac{v_e}{RC}$`],
        r`Nel condensatore in ingresso passa $C\,dv_e/dt$, che attraversa $R$ verso l'uscita.`],
      ["M", r`Perché il derivatore si usa poco nella pratica?`,
        r`perché il suo guadagno cresce con la frequenza ($H=-j\omega RC$) e amplifica molto i disturbi ad alta frequenza`, [r`perché il suo guadagno è infinito in continua`, r`perché richiede un'alimentazione molto alta`, r`perché funziona solo con segnali costanti`],
        r`I disturbi sono spesso ad alta frequenza: il derivatore li esalta.`],

      /* ---------- filtri attivi ---------- */
      ["M", r`Generalizzando l'amplificatore invertente con due impedenze $Z_1$ (in ingresso) e $Z_2$ (in retroazione), che funzione di trasferimento si ottiene?`,
        r`$H(j\omega)=-\dfrac{Z_2(j\omega)}{Z_1(j\omega)}$`, [r`$H(j\omega)=1+\dfrac{Z_2}{Z_1}$`, r`$H(j\omega)=-\dfrac{Z_1}{Z_2}$`, r`$H(j\omega)=\dfrac{Z_2}{Z_1+Z_2}$`],
        r`Il ragionamento è identico a quello con i resistori; con R e C il guadagno dipende dalla frequenza: si ottengono filtri.`],
      ["M", r`Perché i filtri con op-amp si chiamano attivi, e che vantaggi hanno?`,
        r`perché contengono un amplificatore: possono anche amplificare, non servono induttori e l'uscita ha bassa resistenza`, [r`perché consumano più potenza dei filtri passivi`, r`perché funzionano solo con segnali attivi, cioè non nulli`, r`perché contengono induttori e condensatori`],
        r`Si realizzano con soli resistori e condensatori attorno all'op-amp.`],
      ["M", r`Nel passa-basso attivo con $Z_1=R_1$ e $Z_2=R_2\parallel C_2$, che cosa succede a bassa e ad alta frequenza?`,
        r`a bassa frequenza $C_2$ è aperto e il guadagno è $-R_2/R_1$; ad alta frequenza $C_2$ cortocircuita $R_2$ e il guadagno va a zero`, [r`a bassa frequenza il guadagno è zero; ad alta frequenza vale $-R_2/R_1$`, r`il guadagno è sempre $-R_2/R_1$`, r`a bassa frequenza il guadagno è infinito`],
        r`$H=-\dfrac{R_2}{R_1}\cdot\dfrac{1}{1+j\omega R_2C_2}$, con $\omega_p=1/(R_2C_2)$.`],
      ["M", r`Di quanto cala il guadagno del passa-basso attivo sopra la frequenza di taglio $\omega_p$?`,
        r`di $20\ \text{dB}$ per decade`, [r`di $40\ \text{dB}$ per decade`, r`di $6\ \text{dB}$ per decade`, r`non cala: resta costante`],
        r`Sopra $\omega_p$ il modulo è circa $\dfrac{R_2}{R_1}\cdot\dfrac{\omega_p}{\omega}$: un decimo per ogni decade.`],
      ["M", r`Com'è fatto il passa-alto attivo e qual è la sua frequenza di taglio?`,
        r`$Z_1=R_1+1/(j\omega C_1)$ e $Z_2=R_2$; $\omega_p=1/(R_1C_1)$`, [r`$Z_1=R_1$ e $Z_2=R_2\parallel C_2$; $\omega_p=1/(R_2C_2)$`, r`$Z_1=R_1\parallel C_1$ e $Z_2=R_2$; $\omega_p=1/(R_2C_1)$`, r`$Z_1=R_1$ e $Z_2=1/(j\omega C_2)$; $\omega_p=1/(R_1C_2)$`],
        r`A bassa frequenza il condensatore in serie blocca il segnale; ad alta frequenza è un filo e il guadagno torna $-R_2/R_1$.`],
      ["D", r`Nel passa-banda attivo di Fig. 9.22 (con $\omega_{p1}<\omega_{p2}$), quanto vale il guadagno in banda e come va fuori banda?`,
        r`in banda $|H|\simeq R_2/R_1$; sotto $\omega_{p1}$ cresce di $20\ \text{dB}$ per decade, sopra $\omega_{p2}$ cala di $20\ \text{dB}$ per decade`, [r`in banda $|H|\simeq R_1/R_2$; fuori banda è costante`, r`in banda $|H|\simeq1$; fuori banda cala di $40\ \text{dB}$ per decade da entrambi i lati`, r`in banda $|H|\simeq R_2C_1$; sotto $\omega_{p1}$ cala, sopra $\omega_{p2}$ cresce`],
        r`$C_1$ in serie a $R_1$ blocca le basse frequenze, $C_2$ in parallelo a $R_2$ taglia le alte. In banda $|H|\simeq\omega_{p1}R_2C_1=R_2/R_1$.`],
      ["D", r`Nel passa-banda attivo, quanto vale circa $|H|$ per $\omega<\omega_{p1}$?`,
        r`$|H|\simeq\omega R_2C_1$`, [r`$|H|\simeq R_2/R_1$`, r`$|H|\simeq1/(\omega R_1C_1)$`, r`$|H|\simeq0$ esattamente`],
        r`Con $\omega$ piccola le due radici al denominatore valgono circa 1: resta il numeratore $\omega R_2C_1$, che cresce di $20\ \text{dB}$ per decade.`],
      ["F", r`Il libro propone un passa-banda con $f_{p1}=40\ \text{Hz}$ e $f_{p2}=15\ \text{kHz}$. Per che cosa è adatto?`,
        r`per la banda audio`, [r`per eliminare la frequenza di rete a $50\ \text{Hz}$`, r`per segnali radio a modulazione di frequenza`, r`per segnali in continua`],
        r`Lascia passare le frequenze tra decine di hertz e una quindicina di kilohertz.`],

      /* ---------- op-amp reale ---------- */
      ["F", r`Che cos'è la tensione di offset $V_{OS}$ di un op-amp?`,
        r`l'uscita non è esattamente zero con i due ingressi uguali: è come un piccolo generatore (da qualche $\mu\text{V}$ a qualche mV) in serie a un ingresso, amplificato come il segnale`, [r`la tensione massima che l'uscita può raggiungere`, r`la tensione di alimentazione minima`, r`la differenza tra le due tensioni di alimentazione`],
        r`È uno dei limiti dell'op-amp reale.`],
      ["M", r`Che ordine di grandezza hanno le correnti di polarizzazione $I_B$ degli ingressi di un op-amp reale?`,
        r`picoampere negli op-amp con ingressi a MOS, nanoampere o più in quelli con ingressi a BJT`, [r`milliampere in tutti gli op-amp`, r`ampere negli op-amp di potenza e microampere in quelli a MOS`, r`sono esattamente zero, come nell'op-amp ideale`],
        r`Passando nei resistori esterni creano piccoli errori di tensione.`],
      ["M", r`Che cosa dice il prodotto guadagno-banda (GBW) di un op-amp?`,
        r`che, in prima approssimazione, guadagno per banda è costante: più guadagno si chiede, meno banda si ottiene ($f_B\simeq\text{GBW}/A_f$)`, [r`che il guadagno è uguale alla banda`, r`che la banda è indipendente dal guadagno`, r`che il guadagno cresce con la frequenza`],
        r`Per un non invertente con guadagno $A_f$, la banda è circa $\text{GBW}/A_f$.`],
      ["M", r`Che cos'è lo slew rate di un op-amp?`,
        r`la massima velocità di variazione della tensione di uscita, per esempio in $\text{V}/\mu\text{s}$`, [r`la massima tensione di uscita`, r`il tempo di propagazione tra ingresso e uscita`, r`la pendenza della zona lineare della caratteristica`],
        r`Una sinusoide di ampiezza $V_p$ e frequenza $f$ non si deforma se $2\pi fV_p<\text{SR}$.`],
      ["D", r`Op-amp con $\text{GBW}=1\ \text{MHz}$ e $\text{SR}=0{,}5\ \text{V}/\mu\text{s}$, non invertente con guadagno 10 e uscita di ampiezza $5\ \text{V}$ (Esempio 9.3). Quale limite conta di più?`,
        r`lo slew rate: limita a circa $16\ \text{kHz}$, contro i $100\ \text{kHz}$ del limite di banda`, [r`il GBW: limita a $100\ \text{kHz}$, contro i $160\ \text{kHz}$ dello slew rate`, r`il GBW: limita a $10\ \text{kHz}$`, r`nessuno dei due: il circuito funziona fino a $1\ \text{MHz}$`],
        r`$f_B\simeq1\ \text{MHz}/10=100\ \text{kHz}$; $f<0{,}5\cdot10^6/(2\pi\cdot5)\simeq16\ \text{kHz}$. Con segnali grandi il limite vero è lo slew rate.`],
      ["F", r`Entro quali valori può variare la tensione di uscita di un op-amp?`,
        r`resta sempre tra le tensioni di alimentazione (o poco dentro)`, [r`può superare le alimentazioni se il guadagno è alto`, r`tra $0$ e $1\ \text{V}$`, r`non ha limiti`],
        r`È l'escursione di uscita: oltre si ha saturazione.`],

      /* ---------- comparatore ---------- */
      ["F", r`Come funziona un op-amp usato come comparatore?`,
        r`senza retroazione: l'uscita va a $+V_{AL}$ se $v^+>v^-$ e a $-V_{AL}$ se $v^+<v^-$`, [r`con retroazione negativa: l'uscita è proporzionale a $v^+-v^-$`, r`con un condensatore in retroazione: l'uscita è l'integrale della differenza`, r`l'uscita vale sempre $v^+$`],
        r`Il guadagno enorme lo manda quasi sempre in saturazione: risponde "quale tensione è più grande?" con un livello logico.`],
      ["M", r`Nel comparatore vale il cortocircuito virtuale?`,
        r`no, perché non c'è retroazione negativa`, [r`sì, come in ogni circuito con op-amp`, r`sì, ma solo quando l'uscita è a $+V_{AL}$`, r`sì, se gli ingressi hanno la stessa resistenza`],
        r`Le due regole dell'op-amp ideale valgono solo con retroazione negativa e op-amp non saturo.`],
      ["M", r`Il comparatore è il componente alla base di quale tipo di circuito?`,
        r`dei convertitori analogico-digitali`, [r`dei filtri passa-basso attivi`, r`degli integratori`, r`degli amplificatori differenziali`],
        r`Nel Capitolo 10 il convertitore flash usa una fila di comparatori, il SAR uno solo.`],
      ["D", r`Un progettista analizza un comparatore applicando $v^+=v^-$. Che errore sta facendo?`,
        r`usa il cortocircuito virtuale senza retroazione negativa: nel comparatore l'uscita satura e i due ingressi possono avere tensioni diverse`, [r`nessuno: la regola vale sempre`, r`dovrebbe porre $v^+=-v^-$`, r`dovrebbe porre $v^+=v_o$`],
        r`Il cortocircuito virtuale è una conseguenza della retroazione negativa.`],

      /* ---------- generatori ---------- */
      () => { let vp, vm; do { vp = rnd(0.5, 5, 0.1); vm = rnd(0.5, 5, 0.1); } while (Math.abs((vp - vm) - (vp + vm) / 2) < 0.05); if (vp === vm) return ["F", r`Gli ingressi di un op-amp sono a $v^+=2\ \text{V}$ e $v^-=1\ \text{V}$. Quanto valgono $v_d$ e $v_{cm}$?`, r`$v_d=1\ \text{V}$, $v_{cm}=1{,}5\ \text{V}$`, [r`$v_d=1{,}5\ \text{V}$, $v_{cm}=1\ \text{V}$`, r`$v_d=0{,}5\ \text{V}$, $v_{cm}=3\ \text{V}$`, r`$v_d=-1\ \text{V}$, $v_{cm}=1{,}5\ \text{V}$`], r`$v_d=v^+-v^-$, $v_{cm}=(v^++v^-)/2$.`];
        const d = vp - vm, c = (vp + vm) / 2; const f = (a, b) => r`$v_d=` + u(a, r`\text{V}`) + r`$, $v_{cm}=` + u(b, r`\text{V}`) + "$";
        return ["F", r`Gli ingressi di un op-amp sono a $v^+=${n(vp)}\ \text{V}$ e $v^-=${n(vm)}\ \text{V}$. Quanto valgono la tensione differenziale e quella di modo comune?`, f(d, c), [f(c, d), f(-d, c), f(d / 2, vp + vm)],
          r`$v_d=v^+-v^-=${n(d)}\ \text{V}$; $v_{cm}=(v^++v^-)/2=${n(c)}\ \text{V}$.`]; },
      () => { const ad = pick([1e4, 1e5, 2e5]), vd = pick([5, 10, 20, 50]), acm = pick([1, 2, 5]), vcm = pick([0.1, 0.2, 0.5, 1]); const a1 = ad * vd * 1e-6, vo = a1 + acm * vcm;
        const m = mcx(vo, [a1, a1 - acm * vcm, acm * vcm, ad * vcm / 1e4], V);
        return ["M", r`Un op-amp ha $A_d=${n(ad)}$ e $A_{cm}=${acm}$. Con $v_d=${vd}\ \mu\text{V}$ e $v_{cm}=${n(vcm)}\ \text{V}$, quanto vale $v_o$ (in zona lineare)?`, m.good, m.bad,
          r`$v_o=A_dv_d+A_{cm}v_{cm}=${n(a1)}+${n(acm * vcm)}=${n(vo)}\ \text{V}$.`]; },
      () => { const ad = pick([1e4, 1e5, 1e6]), acm = pick([1, 10]); const c = 20 * Math.log10(ad / acm);
        const m = mcx(c, [10 * Math.log10(ad / acm), 20 * Math.log10(ad), c + 20, c / 2], dB);
        return ["F", r`Un op-amp ha $A_d=${n(ad)}$ e $A_{cm}=${acm}$. Quanto vale il CMRR in decibel?`, m.good, m.bad,
          r`$\text{CMRR}=A_d/A_{cm}=${n(ad / acm)}$; $\text{CMRR}_{dB}=20\log_{10}(${n(ad / acm)})=${n(c)}\ \text{dB}$.`]; },
      () => { const ad = pick([1e4, 1e5, 1e6]), val = pick([3, 5, 12, 15]); const vd = val / ad * 1e6;
        const m = mcx(vd, [vd * 1000, ad / val, vd / 10], uV);
        return ["M", r`Un op-amp ad anello aperto ha $A_d=${n(ad)}$ ed è alimentato a $\pm${val}\ \text{V}$. Quale $v_d$ basta per portare l'uscita in saturazione?`, m.good, m.bad,
          r`$v_d=V_{AL}/A_d=${val}/${n(ad)}=${n(vd)}\ \mu\text{V}$: la zona lineare è strettissima.`]; },
      () => { const r1 = pick([1, 2, 4.7, 10]), k = pick([2, 4, 5, 9, 10, 19]), ve = pick([0.1, 0.2, 0.5]); const r2 = r1 * k; const g = 1 + k; const vo = g * ve;
        const m = mcx(vo, [k * ve, -k * ve, ve * r1 / (r1 + r2)], V);
        return ["F", r`Un amplificatore non invertente ha $R_1=${n(r1)}\ \text{k}\Omega$ e $R_2=${n(r2)}\ \text{k}\Omega$. Quanto vale $v_o$ con $v_e=${n(ve)}\ \text{V}$?`, m.good, m.bad,
          r`$A_{v,f}=1+R_2/R_1=${g}$, quindi $v_o=${g}\cdot${n(ve)}=${n(vo)}\ \text{V}$.`]; },
      () => { const r1 = pick([1, 2, 5, 10]), k = pick([2, 3, 4, 5, 10, 20]), vin = pick([0.1, 0.2, 0.3, 0.5, -0.2]); const r2 = r1 * k; const vo = -k * vin;
        const m = mcx(vo, [-vo, (1 + k) * vin, -vin / k], V);
        return ["F", r`Un amplificatore invertente ha $R_1=${r1}\ \text{k}\Omega$ e $R_2=${r2}\ \text{k}\Omega$. Quanto vale $v_o$ con $v_{in}=${n(vin)}\ \text{V}$?`, m.good, m.bad,
          r`$v_o=-\dfrac{R_2}{R_1}v_{in}=-${k}\cdot${sg(vin)}=${n(vo)}\ \text{V}$.`]; },
      () => { const g = pick([5, 11, 21, 51, 101]), r1 = pick([1, 2, 10]); const r2 = (g - 1) * r1;
        const m = mcx(r2, [g * r1, r1 / (g - 1), (g + 1) * r1], kO);
        return ["M", r`Si vuole un amplificatore non invertente con guadagno $${g}$ e $R_1=${r1}\ \text{k}\Omega$. Quanto deve valere $R_2$?`, m.good, m.bad,
          r`$1+R_2/R_1=${g}$, quindi $R_2=${g - 1}\cdot R_1=${n(r2)}\ \text{k}\Omega$.`]; },
      () => { const rin = pick([1, 2, 5, 10, 20]), k = pick([2, 5, 10, 20, 50]); const r2 = rin * k;
        const m = mcx(r2, [rin / k, rin * (k - 1), rin * (k + 1)], kO);
        return ["M", r`Si vuole un amplificatore invertente con guadagno $-${k}$ e resistenza di ingresso $${rin}\ \text{k}\Omega$. Quanto deve valere $R_2$?`, m.good, m.bad,
          r`La resistenza di ingresso è $R_1=${rin}\ \text{k}\Omega$; $R_2/R_1=${k}$, quindi $R_2=${n(r2)}\ \text{k}\Omega$.`]; },
      () => { const rf = pick([10, 20, 50, 100]), r1 = pick([10, 20, 50]), r2 = pick([5, 10, 25, 100]), v1 = pick([0.1, 0.2, 0.5, 1]), v2 = pick([-0.5, -0.2, 0.2, 0.4]); const vo = -rf * (v1 / r1 + v2 / r2);
        const m = mcx(vo, [-vo, -(v1 + v2) * rf / (r1 + r2), -(r1 * v1 + r2 * v2) / rf], V);
        return ["M", r`Un sommatore invertente ha $R_f=${rf}\ \text{k}\Omega$, $R_1=${r1}\ \text{k}\Omega$ e $R_2=${r2}\ \text{k}\Omega$. Con $v_1=${n(v1)}\ \text{V}$ e $v_2=${n(v2)}\ \text{V}$, quanto vale $v_o$?`, m.good, m.bad,
          r`$v_o=-R_f\left(\dfrac{v_1}{R_1}+\dfrac{v_2}{R_2}\right)=-(${n(rf / r1)}\cdot${sg(v1)}+${n(rf / r2)}\cdot${sg(v2)})=${n(vo)}\ \text{V}$.`]; },
      () => { const rf = pick([10, 20, 30, 60]), w1 = pick([1, 2, 3, 4]), w2 = pick([0.5, 0.25, 2, 5]); const r1 = rf / w1, r2 = rf / w2;
        const f = (a) => r`$R_1=` + u(a[0], r`\text{k}\Omega`) + r`$, $R_2=` + u(a[1], r`\text{k}\Omega`) + "$";
        if (w1 === w2) return ["M", r`Si vuole $v_o=-2(v_1+v_2)$ con un sommatore invertente e $R_f=20\ \text{k}\Omega$. Quanto valgono $R_1$ e $R_2$?`, r`$R_1=R_2=10\ \text{k}\Omega$`, [r`$R_1=R_2=40\ \text{k}\Omega$`, r`$R_1=R_2=20\ \text{k}\Omega$`, r`$R_1=10\ \text{k}\Omega$, $R_2=40\ \text{k}\Omega$`], r`Ogni peso vale $R_f/R_i$: $R_i=R_f/2=10\ \text{k}\Omega$.`];
        return ["M", r`Si vuole un sommatore invertente con $v_o=-(${n(w1)}v_1+${n(w2)}v_2)$ e $R_f=${rf}\ \text{k}\Omega$. Quanto valgono $R_1$ e $R_2$?`, f([r1, r2]), [f([r1 * 2, r2 * 2]), f([r2, r1]), f([r1 / 2, r2 / 2])],
          r`Il peso di ogni ingresso è $R_f/R_i$: $R_1=${rf}/${n(w1)}=${n(r1)}\ \text{k}\Omega$, $R_2=${rf}/${n(w2)}=${n(r2)}\ \text{k}\Omega$.`]; },
      () => { const r1 = pick([1, 2, 10]), k = pick([2, 5, 10, 20]), v1 = rnd(0.1, 1, 0.1), v2 = rnd(0.1, 1, 0.1); const vo = k * (v2 - v1);
        const m = mcx(vo, [-vo, k * (v1 + v2), (k + 1) * v2 - k * v1 + (vo === 0 ? 0.1 : 0)], V);
        return ["M", r`Un amplificatore differenziale ha $R_1=R_3=${r1}\ \text{k}\Omega$ e $R_2=R_4=${r1 * k}\ \text{k}\Omega$. Con $v_1=${n(v1)}\ \text{V}$ (invertente) e $v_2=${n(v2)}\ \text{V}$, quanto vale $v_o$?`, m.good, m.bad,
          r`$v_o=\dfrac{R_2}{R_1}(v_2-v_1)=${k}\cdot(${n(v2)}-${n(v1)})=${n(vo)}\ \text{V}$.`]; },
      () => { const r1 = pick([1, 2, 10]), k = pick([1, 2, 3, 4]), v1 = pick([0.1, 0.2, 0.5]), v2 = pick([0.1, 0.3, 0.4, 0.6]); const vo = -k * v1 + (k + 1) * v2;
        const m = mcx(vo, [k * (v2 - v1), -k * v1 + k * v2 + 2 * v2, -(k + 1) * v1 + k * v2, -k * v1 - (k + 1) * v2], V);
        return ["D", r`Nel circuito di Fig. 9.12 ($v_1$ entra nell'invertente tramite $R_1=${r1}\ \text{k}\Omega$, $R_2=${r1 * k}\ \text{k}\Omega$ in retroazione, $v_2$ direttamente nel non invertente), con $v_1=${n(v1)}\ \text{V}$ e $v_2=${n(v2)}\ \text{V}$, quanto vale $v_o$?`, m.good, m.bad,
          r`Sovrapposizione: $v_o=-\dfrac{R_2}{R_1}v_1+\left(1+\dfrac{R_2}{R_1}\right)v_2=-${k}\cdot${n(v1)}+${k + 1}\cdot${n(v2)}=${n(vo)}\ \text{V}$.`]; },
      () => { const k = pick([1, 2, 4]), r3 = pick([10, 20]), r4 = pick([10, 30, 40]), v1 = pick([0.2, 0.5]), v2 = pick([0.5, 1, 2]); const pa = r4 / (r3 + r4); const vo = -k * v1 + (1 + k) * pa * v2;
        const m = mcx(vo, [-k * v1 + (1 + k) * v2, -k * v1 + k * pa * v2, -k * v1 + (1 + k) * (r3 / (r3 + r4)) * v2], V);
        return ["D", r`Un op-amp ha $R_2/R_1=${k}$; $v_1=${n(v1)}\ \text{V}$ entra nell'invertente tramite $R_1$, mentre $v_2=${n(v2)}\ \text{V}$ arriva al non invertente attraverso il partitore $R_3=${r3}\ \text{k}\Omega$, $R_4=${r4}\ \text{k}\Omega$ (verso massa). Quanto vale $v_o$?`, m.good, m.bad,
          r`$v_o=-\dfrac{R_2}{R_1}v_1+\left(1+\dfrac{R_2}{R_1}\right)\dfrac{R_4}{R_3+R_4}v_2=-${n(k * v1)}+${1 + k}\cdot${n(pa)}\cdot${n(v2)}=${n(vo)}\ \text{V}$.`]; },
      () => { const r1 = pick([10, 20]), k = pick([1, 2]), rx = pick([10, 20, 40]), v1 = pick([0.1, 0.2]), v2 = pick([0.1, 0.2, 0.5]); const r2 = r1 * k; const rp = r1 * rx / (r1 + rx); const vo = -k * v1 + (1 + r2 / rp) * v2;
        const m = mcx(vo, [-k * v1 + (1 + k) * v2, -(r2 / rp) * v1 + (1 + r2 / rp) * v2, -k * v1 + (1 + r2 / rx) * v2], V);
        return ["D", r`Nel circuito di Fig. 9.14 ($R_1=${r1}\ \text{k}\Omega$, $R_2=${r2}\ \text{k}\Omega$, $R_x=${rx}\ \text{k}\Omega$ dall'invertente a massa, $v_2$ direttamente sul non invertente), con $v_1=${n(v1)}\ \text{V}$ e $v_2=${n(v2)}\ \text{V}$, quanto vale $v_o$?`, m.good, m.bad,
          r`$R_x$ conta solo per $v_2$: $R_1\parallel R_x=${n(rp)}\ \text{k}\Omega$, $v_o=-${k}\cdot${n(v1)}+\left(1+\dfrac{${r2}}{${n(rp)}}\right)${n(v2)}=${n(vo)}\ \text{V}$.`]; },
      () => { const r1 = pick([1, 2, 5]), r2 = pick([10, 20, 50]), ie = pick([10, 20, 50, 100]); const ai = -(1 + r2 / r1); const io = ai * ie;
        const m = mcx(io, [-r2 / r1 * ie, -io, (1 + r1 / r2) * ie], F(r`\mu\text{A}`));
        return ["M", r`Nell'amplificatore di corrente di Fig. 9.16, con $R_1=${r1}\ \text{k}\Omega$ e $R_2=${r2}\ \text{k}\Omega$, entra $i_e=${ie}\ \mu\text{A}$. Quanto vale $i_o$?`, m.good, m.bad,
          r`$A_I=-\left(1+\dfrac{R_2}{R_1}\right)=${n(ai)}$, quindi $i_o=${n(io)}\ \mu\text{A}$.`]; },
      () => { const rk = pick([10, 20, 100]), c = pick([10, 100, 1000]), vin = pick([0.5, 1, 2]), vt = pick([2, 5, 10]); const rc = rk * 1e3 * c * 1e-9 * 1000; const t = vt * rc / vin;
        const m = mcx(t, [vt * rc, vin * rc / vt, t / 2], ms);
        return ["M", r`Un integratore ha $R=${rk}\ \text{k}\Omega$ e $C=${c}\ \text{nF}$, con il condensatore scarico. A $t=0$ si applica in ingresso un gradino di $${n(vin)}\ \text{V}$. Dopo quanto tempo l'uscita arriva a $-${vt}\ \text{V}$?`, m.good, m.bad,
          r`$RC=${n(rc)}\ \text{ms}$; $v_o=-\dfrac{V_{in}\,t}{RC}$, quindi $t=\dfrac{${vt}\cdot${n(rc)}}{${n(vin)}}=${n(t)}\ \text{ms}$.`]; },
      () => { const rk = pick([10, 20, 50]), c = pick([100, 220, 470]), vin = pick([0.1, 0.2, 0.5]), t = pick([1, 2, 5]); const rc = rk * c * 1e-3; const vo = -vin * t / rc;
        const m = mcx(vo, [-vo, -vin * rc / t, -vin * t * rc], V);
        return ["M", r`Un integratore ($R=${rk}\ \text{k}\Omega$, $C=${c}\ \text{nF}$) parte con il condensatore scarico e riceve una tensione costante di $${n(vin)}\ \text{V}$. Quanto vale l'uscita dopo $${t}\ \text{ms}$ (se non satura)?`, m.good, m.bad,
          r`$RC=${n(rc)}\ \text{ms}$; $v_o=-\dfrac{1}{RC}\int v_e\,dt=-\dfrac{${n(vin)}\cdot${t}}{${n(rc)}}\simeq${n(vo)}\ \text{V}$.`]; },
      () => { const rk = pick([10, 22, 47, 100]), c = pick([1, 2.2, 4.7, 10]); const f = 1 / (2 * Math.PI * rk * 1e3 * c * 1e-9);
        const m = mcx(f, [2 * Math.PI * f, f / (2 * Math.PI), 1 / (rk * 1e3 * c * 1e-9)], Hz);
        return ["M", r`Un passa-basso attivo ha $R_2=${rk}\ \text{k}\Omega$ e $C_2=${n(c)}\ \text{nF}$ in retroazione. Qual è la frequenza di taglio?`, m.good, m.bad,
          r`$f_p=\dfrac{1}{2\pi R_2C_2}=\dfrac{1}{2\pi\cdot${n(rk * 1e3)}\cdot${n(c * 1e-9)}}\simeq${n(f)}\ \text{Hz}$.`]; },
      () => { const g = pick([2, 5, 10, 20]), rin = pick([1, 10]), fc = pick([100, 500, 1000, 2000]); const r2 = g * rin; const c = 1 / (2 * Math.PI * fc * r2 * 1e3) * 1e9;
        const fmt = (x) => r`$R_2=` + u(r2, r`\text{k}\Omega`) + r`$, $C_2\simeq` + u(x, r`\text{nF}`) + "$";
        const m = mcx(c, [c * 2 * Math.PI, 1 / (fc * r2 * 1e3) * 1e9 / 1, 1 / (2 * Math.PI * fc * rin * 1e3) * 1e9], fmt);
        return ["D", r`Si vuole un passa-basso attivo con guadagno $-${g}$ in banda, frequenza di taglio $${fc}\ \text{Hz}$ e resistenza di ingresso $${rin}\ \text{k}\Omega$. Come si scelgono $R_2$ e $C_2$?`, m.good, m.bad,
          r`$R_1=${rin}\ \text{k}\Omega$; $R_2=${g}R_1=${r2}\ \text{k}\Omega$; $C_2=\dfrac{1}{2\pi f_pR_2}=\dfrac{1}{2\pi\cdot${fc}\cdot${n(r2 * 1e3)}}\simeq${n(c)}\ \text{nF}$.`]; },
      () => { const g = pick([2, 5, 10]), fc = pick([50, 100, 200, 500]), c = pick([47, 100, 220]); const r1 = 1 / (2 * Math.PI * fc * c * 1e-9) / 1e3; const r2 = g * r1;
        const fmt = (x) => r`$R_1\simeq` + u(x[0], r`\text{k}\Omega`) + r`$, $R_2\simeq` + u(x[1], r`\text{k}\Omega`) + "$";
        return ["D", r`Si vuole un passa-alto attivo con guadagno $-${g}$ in banda e frequenza di taglio $${fc}\ \text{Hz}$, con $C_1=${c}\ \text{nF}$. Quanto valgono $R_1$ e $R_2$?`, fmt([r1, r2]), [fmt([r2, r1]), fmt([r1 * 2 * Math.PI, r2 * 2 * Math.PI]), fmt([r1, r1 / g])],
          r`$R_1=\dfrac{1}{2\pi f_pC_1}=\dfrac{1}{2\pi\cdot${fc}\cdot${n(c * 1e-9)}}\simeq${n(r1)}\ \text{k}\Omega$; $R_2=${g}R_1\simeq${n(r2)}\ \text{k}\Omega$.`]; },
      () => { const r1 = pick([1, 2, 10]), k = pick([5, 10, 20, 50]); const r2 = r1 * k;
        const m = mcx(k, [1 / k, k + 1, k * 2], num);
        return ["M", r`Un passa-banda attivo (Fig. 9.22) ha $R_1=${r1}\ \text{k}\Omega$ e $R_2=${r2}\ \text{k}\Omega$, con $\omega_{p1}\ll\omega_{p2}$. Quanto vale il modulo del guadagno in banda?`, m.good, m.bad,
          r`Tra $\omega_{p1}$ e $\omega_{p2}$, $|H|\simeq\omega_{p1}R_2C_1=R_2/R_1=${k}$.`]; },
      () => { const gbw = pick([1, 2, 5, 10]), af = pick([2, 5, 10, 20, 50, 100]); const fb = gbw * 1000 / af;
        const m = mcx(fb, [gbw * 1000 * af, gbw * 1000, fb / 10], kHz);
        return ["F", r`Un op-amp con $\text{GBW}=${gbw}\ \text{MHz}$ è usato come non invertente con guadagno $${af}$. Quanto vale circa la banda?`, m.good, m.bad,
          r`$f_B\simeq\text{GBW}/A_f=${gbw}\ \text{MHz}/${af}=${n(fb)}\ \text{kHz}$.`]; },
      () => { const gbw = pick([1, 2, 5, 10]), fb = pick([20, 50, 100, 200]); const af = gbw * 1000 / fb;
        const m = mcx(af, [gbw * fb, fb / gbw, af * 2], num);
        return ["M", r`Con un op-amp da $\text{GBW}=${gbw}\ \text{MHz}$, qual è il massimo guadagno che si può avere con una banda di $${fb}\ \text{kHz}$?`, m.good, m.bad,
          r`$A_f\simeq\text{GBW}/f_B=${gbw}\ \text{MHz}/${fb}\ \text{kHz}=${n(af)}$.`]; },
      () => { const sr = pick([0.5, 1, 2, 10]), vp = pick([1, 2, 5, 10]); const f = sr * 1e6 / (2 * Math.PI * vp) / 1000;
        const m = mcx(f, [sr * 1e3 / vp, f * 2 * Math.PI * 2 * Math.PI, sr * 1e6 * 2 * Math.PI * vp / 1e9], kHz);
        return ["M", r`Un op-amp ha slew rate $${n(sr)}\ \text{V}/\mu\text{s}$. Fino a che frequenza può dare in uscita una sinusoide di ampiezza $${vp}\ \text{V}$ senza deformarla?`, m.good, m.bad,
          r`Serve $2\pi fV_p<\text{SR}$: $f<\dfrac{${n(sr)}\cdot10^6}{2\pi\cdot${vp}}\simeq${n(f)}\ \text{kHz}$.`]; },
      () => { const f = pick([10, 20, 50, 100]), vp = pick([1, 2, 5, 10]); const s = 2 * Math.PI * f * 1e3 * vp / 1e6;
        const m = mcx(s, [f * 1e3 * vp / 1e6, s * 1e3, s / (2 * Math.PI) / (2 * Math.PI)], SR);
        return ["M", r`Che slew rate minimo serve a un op-amp per dare una sinusoide di ampiezza $${vp}\ \text{V}$ a $${f}\ \text{kHz}$ senza deformarla?`, m.good, m.bad,
          r`La massima pendenza della sinusoide è $2\pi fV_p=2\pi\cdot${f}\cdot10^3\cdot${vp}\simeq${n(s * 1e6)}\ \text{V/s}=${n(s)}\ \text{V}/\mu\text{s}$.`]; },
      () => { const gbw = pick([1, 2, 5]), sr = pick([0.5, 1, 2]), g = pick([5, 10, 20]), vp = pick([1, 2, 5, 10]); const fb = gbw * 1000 / g, fs = sr * 1e6 / (2 * Math.PI * vp) / 1000;
        const lim = fs < fb ? "lo slew rate" : "il prodotto guadagno-banda"; const fmin = Math.min(fb, fs);
        const fmt = (x) => "$" + u(x, r`\text{kHz}`) + "$";
        const m = mcx(fmin, [Math.max(fb, fs), gbw * 1000, fb * fs / 100], (x) => fmt(x));
        return ["D", r`Op-amp con $\text{GBW}=${gbw}\ \text{MHz}$ e $\text{SR}=${n(sr)}\ \text{V}/\mu\text{s}$, usato come non invertente con guadagno $${g}$ e uscita sinusoidale di ampiezza $${vp}\ \text{V}$. Fino a che frequenza funziona correttamente?`, m.good, m.bad,
          r`Limite di banda: $${gbw}\ \text{MHz}/${g}=${n(fb)}\ \text{kHz}$. Limite di slew rate: $${n(sr)}\cdot10^6/(2\pi\cdot${vp})\simeq${n(fs)}\ \text{kHz}$. Conta il più basso: qui ${lim}.`]; },
      () => { const g = pick([11, 21, 101]), ad = pick([1e4, 1e5]); const t = ad / g; const e = 100 / (1 + t);
        const m = mcx(e, [100 / ad, 100 * g / ad * 10, e * 100], F(r`\%`));
        return ["D", r`Un non invertente con op-amp ($A_d=${n(ad)}$) ha guadagno ideale $${g}$. Di quanto, in percentuale, il guadagno vero è più basso di quello ideale?`, m.good, m.bad,
          r`$\beta=1/${g}$, $T=\beta A_d\simeq${n(t)}$; errore relativo $1/(1+T)\simeq${n(e)}\%$.`]; },
      () => { const val = pick([5, 12, 15]), vp = rnd(0.1, 4, 0.1), vm = rnd(0.1, 4, 0.1); if (vp === vm) return ["F", r`Un comparatore alimentato a $\pm12\ \text{V}$ ha $v^+=1\ \text{V}$ e $v^-=2\ \text{V}$. Quanto vale circa l'uscita?`, r`$-12\ \text{V}$`, [r`$+12\ \text{V}$`, r`$-1\ \text{V}$`, r`$0\ \text{V}$`], r`$v^+<v^-$: l'uscita satura in basso.`];
        const vo = vp > vm ? val : -val;
        const m = mcx(vo, [-vo, vp - vm, 0], V);
        return ["F", r`Un op-amp usato come comparatore, alimentato a $\pm${val}\ \text{V}$, ha $v^+=${n(vp)}\ \text{V}$ e $v^-=${n(vm)}\ \text{V}$. Quanto vale circa l'uscita?`, m.good, m.bad,
          r`Senza retroazione l'uscita satura: ${vp > vm ? r`$v^+>v^-$, quindi circa $+V_{AL}$` : r`$v^+<v^-$, quindi circa $-V_{AL}$`}.`]; },
      () => { const val = pick([5, 10, 12]), k = pick([10, 20, 50]), vin = pick([0.3, 0.5, 1]); const ideal = -k * vin;
        const m = mcx(-val, [ideal, val, -val / k], V);
        return ["D", r`Un invertente con guadagno $-${k}$ è alimentato a $\pm${val}\ \text{V}$. In ingresso c'è una tensione continua di $${n(vin)}\ \text{V}$. Quanto vale circa l'uscita?`, m.good, m.bad,
          r`Il conto ideale darebbe $${n(ideal)}\ \text{V}$, ma l'uscita non può superare le alimentazioni: l'op-amp satura a circa $-${val}\ \text{V}$ e non vale più il cortocircuito virtuale.`]; },
      () => { const rk = pick([1, 10, 100]), c = pick([1, 10, 100]), sl = pick([1, 2, 5, 10]); const rc = rk * 1e3 * c * 1e-9; const vo = -rc * sl * 1000;
        const m = mcx(vo, [-vo, -sl / rc / 1000, vo * 1000], mV);
        return ["M", r`Un derivatore con op-amp ha $R=${rk}\ \text{k}\Omega$ e $C=${c}\ \text{nF}$. In ingresso c'è una rampa che sale di $${sl}\ \text{V/ms}$. Quanto vale l'uscita?`, m.good, m.bad,
          r`$v_o=-RC\,\dfrac{dv_e}{dt}=-${n(rc)}\ \text{s}\cdot${sl * 1000}\ \text{V/s}=${n(vo)}\ \text{mV}$ (costante).`]; },
      () => { const r1 = pick([1, 2, 5, 10]), r2 = pick([9, 10, 18, 40, 90]); const b = r1 / (r1 + r2);
        const m = mcx(b, [r2 / (r1 + r2), r1 / r2, 1 + r2 / r1], (x) => "$" + n(x, 3) + "$");
        return ["F", r`In un non invertente con $R_1=${r1}\ \text{k}\Omega$ e $R_2=${r2}\ \text{k}\Omega$ (op-amp con $R_{in}$ molto grande), quanto vale il fattore di retroazione $\beta$?`, m.good, m.bad,
          r`$\beta=\dfrac{R_1}{R_1+R_2}=\dfrac{${r1}}{${r1 + r2}}\simeq${n(b)}$; infatti $1/\beta=1+R_2/R_1$.`]; },
      () => { const k = pick([2, 5, 10]), r1 = 10, e = pick([1, 2, 5]), vc = pick([1, 2]); const r4 = r1 * k * (1 + e / 100); const vo = (-k * vc + (1 + k) * r4 / (r1 + r4) * vc) * 1000;
        const m = mcx(vo, [0, -vo, vo * 10, k * vc * e * 10], mV);
        return ["D", r`Un differenziale ha $R_1=R_3=10\ \text{k}\Omega$ e $R_2=${10 * k}\ \text{k}\Omega$, ma $R_4$ è più grande del $${e}\%$ del valore giusto. Con $v_1=v_2=${vc}\ \text{V}$, quanto vale $v_o$?`, m.good, m.bad,
          r`$R_4=${n(r4)}\ \text{k}\Omega$: $v_o=-${k}\cdot${vc}+${1 + k}\cdot\dfrac{${n(r4)}}{${n(10 + r4)}}\cdot${vc}\simeq${n(vo)}\ \text{mV}$ invece di zero: lo squilibrio dei rapporti degrada la reiezione del modo comune.`]; },
    ];
  })()
});
