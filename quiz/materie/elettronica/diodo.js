registerTopic("diodo", {
  name: "Diodo, protezioni e limitatori",
  blurb: "Cap. 3–4 · Simbolo e caratteristica, equazione di Shockley, retta di carico, metodo ipotesi–analisi–verifica, modelli ideale, a soglia e a retta tangente, piccolo segnale e $r_d$, breakdown e Zener, limiti di impiego, protezione ESD, limitatore a due diodi, protezione con Zener",
  questions: (() => {
    const n = G.n, u = G.u, int = G.int, pick = G.pick;
    const F = (unit) => (x) => "$" + u(x, unit) + "$";
    // errate di riserva con lo stesso segno della corretta (evita i valori opposti aggiunti da G.mc)
    const MC = (c, cands, fmt) => G.mc(c, cands.concat([c * 2, c / 2, c * 1.5, c * 3]), fmt);
    const V = F(r`\text{V}`), mV = F(r`\text{mV}`), uV = F(r`\mu\text{V}`), mA = F(r`\text{mA}`), uA = F(r`\mu\text{A}`), nA = F(r`\text{nA}`);
    const A = F(r`\text{A}`), W = F(r`\text{W}`), O = F(r`\Omega`), kO = F(r`\text{k}\Omega`);
    const PC = (x) => "$" + n(x) + r`\%$`;
    const mcs = (good, cands) => {
      const seen = new Set([good]), bad = [];
      for (const s of cands) { if (!seen.has(s)) { seen.add(s); bad.push(s); } if (bad.length === 3) break; }
      if (bad.length < 3) throw new Error("mcs: servono 3 errate distinte per " + good);
      return { good, bad };
    };
    return [
      /* ---------- simbolo e caratteristica ---------- */
      ["F", r`Come si chiamano i terminali del diodo e in che verso può scorrere la corrente?`,
        r`anodo e catodo; la corrente scorre dall'anodo al catodo`, [r`anodo e catodo; la corrente scorre dal catodo all'anodo`, r`base ed emettitore; la corrente scorre dalla base all'emettitore`, r`source e drain; la corrente scorre in entrambi i versi`],
        r`La freccia del simbolo indica il verso permesso, dall'anodo (A) al catodo (C).`],
      ["F", r`Secondo la convenzione del manuale, che cosa sono $v_D$ e $i_D$?`,
        r`$v_D$ è la tensione dell'anodo rispetto al catodo, $i_D$ la corrente che entra nell'anodo`, [r`$v_D$ è la tensione del catodo rispetto all'anodo, $i_D$ la corrente che entra nel catodo`, r`$v_D$ è la tensione dell'anodo rispetto a massa, $i_D$ la corrente nel carico`, r`$v_D$ è la tensione di soglia, $i_D$ la corrente di saturazione`],
        r`Con questa convenzione il diodo conduce per $v_D$ positiva oltre la soglia e $i_D>0$.`],
      ["F", r`Qual è l'ordine di grandezza della tensione di soglia $V_\gamma$ dei diodi al silicio?`,
        r`tra $0{,}6\ \text{V}$ e $1\ \text{V}$`, [r`tra $26$ e $50\ \text{mV}$`, r`tra $5$ e $10\ \text{V}$`, r`tra $0{,}1$ e $0{,}3\ \text{V}$`],
        r`Sotto la soglia passa una corrente trascurabile; sopra, la corrente diventa importante. Nei conti si usa spesso $0{,}7\ \text{V}$.`],
      ["F", r`Quando si dice che un diodo è in polarizzazione inversa (interdetto)?`,
        r`quando la tensione è sotto la soglia e passa solo una corrente piccolissima`, [r`quando la tensione supera la soglia e la corrente passa`, r`quando la corrente scorre dall'anodo al catodo`, r`quando la tensione ai capi è esattamente $V_\gamma$`],
        r`In conduzione (polarizzazione diretta) $v_D$ è positiva e oltre la soglia; interdetto significa sotto la soglia.`],
      ["M", r`Nel banco di misura della caratteristica del diodo, come vanno collegati gli strumenti?`,
        r`amperometro in serie (resistenza piccolissima) e voltmetro in parallelo al diodo (resistenza grandissima)`, [r`amperometro in parallelo e voltmetro in serie`, r`entrambi in serie al diodo`, r`amperometro in serie (resistenza grandissima) e voltmetro in parallelo (resistenza piccolissima)`],
        r`Così entrambi gli strumenti disturbano poco la misura.`],
      ["F", r`Qual è l'equazione di Shockley del diodo?`,
        r`$i_D=I_S\left[\exp\!\left(\dfrac{v_D}{\eta V_T}\right)-1\right]$`, [r`$i_D=I_S\exp\!\left(-\dfrac{v_D}{\eta V_T}\right)$`, r`$i_D=\dfrac{v_D-V_\gamma}{r_D}$`, r`$i_D=I_S\left(\dfrac{v_D}{V_T}\right)^2$`],
        r`$I_S$ è la corrente di saturazione inversa, $V_T$ la tensione termica, $\eta$ il coefficiente di idealità.`],
      ["M", r`Che cosa rappresenta $I_S$ nell'equazione del diodo e quanto vale tipicamente?`,
        r`la corrente di saturazione inversa, che scorre per $v_D$ molto negativa: può essere anche $10^{-14}\ \text{A}$`, [r`la corrente massima sopportabile, dell'ordine degli ampere`, r`la corrente alla tensione di soglia, circa $1\ \text{mA}$`, r`la corrente di breakdown, dell'ordine dei milliampere`],
        r`Per $v_D\ll0$ l'esponenziale va a zero e $i_D\simeq-I_S$: una corrente piccolissima che passa "al contrario".`],
      ["F", r`Quanto vale la tensione termica $V_T=k_BT/q$ a $27\ {}^\circ\text{C}$?`,
        r`circa $26\ \text{mV}$`, [r`circa $0{,}7\ \text{V}$`, r`circa $2{,}6\ \text{mV}$`, r`circa $260\ \text{mV}$`],
        r`È un numero da ricordare: compare in tutti i dispositivi a semiconduttore.`],
      ["M", r`Che valori assume il coefficiente di idealità $\eta$ e quale valore si usa nel manuale?`,
        r`tra $1$ e $2$; si usa $\eta=1$`, [r`tra $0$ e $1$; si usa $\eta=0{,}5$`, r`tra $10$ e $100$; si usa $\eta=26$`, r`è sempre $2$`],
        r`Con $\eta=1$ l'equazione diventa $i_D=I_S\left(e^{v_D/V_T}-1\right)$.`],
      ["M", r`Perché, guardata "da lontano", la caratteristica del diodo sembra una spezzata con un ginocchio?`,
        r`perché l'esponenziale cresce velocissimo: pochi centesimi di volt cambiano la corrente di molte volte`, [r`perché il diodo contiene un interruttore meccanico`, r`perché la corrente è limitata da $I_S$`, r`perché sopra la soglia il diodo diventa un resistore lineare`],
        r`Per $v_D=0{,}6\ \text{V}$, $e^{0{,}6/0{,}026}\approx10^{10}$. È questa osservazione a giustificare i modelli semplificati.`],

      /* ---------- punto di lavoro, retta di carico ---------- */
      ["M", r`Nel circuito con generatore $V_S$, resistore $R_S$ e diodo in serie, perché l'equazione del punto di lavoro non si risolve con normali passaggi algebrici?`,
        r`perché è trascendente: $V_D$ compare sia fuori sia dentro l'esponenziale`, [r`perché ha infinite soluzioni`, r`perché il diodo non rispetta la legge di Kirchhoff`, r`perché $I_S$ non è noto`],
        r`$\dfrac{V_S-V_D}{R_S}=I_S\left(e^{V_D/V_T}-1\right)$ si risolve al computer, graficamente o con modelli approssimati.`],
      ["F", r`Quali sono i due punti più comodi per disegnare la retta di carico $i_D=(V_S-v_D)/R_S$?`,
        r`$(V_S,\,0)$, diodo come circuito aperto, e $(0,\,V_S/R_S)$, diodo come cortocircuito`, [r`$(0,\,0)$ e $(V_S,\,V_S/R_S)$`, r`$(V_\gamma,\,0)$ e $(0,\,V_\gamma/R_S)$`, r`$(V_S,\,V_S/R_S)$ e $(0,\,V_S)$`],
        r`Con $I_D=0$ tutta la tensione è sul diodo; con $V_D=0$ la corrente è $V_S/R_S$.`],
      ["M", r`Che cos'è graficamente il punto di lavoro $Q$ di un diodo?`,
        r`l'intersezione tra la retta di carico e la caratteristica del diodo`, [r`il punto in cui la caratteristica del diodo taglia l'asse delle tensioni`, r`il punto della caratteristica in cui la corrente vale $V_S/R_S$`, r`il ginocchio della caratteristica, a $V_\gamma$`],
        r`È l'unico punto che soddisfa contemporaneamente il circuito esterno (la retta) e il diodo (la curva).`],
      ["M", r`Che cosa descrive la retta di carico?`,
        r`solo il circuito esterno al diodo, ridotto al suo equivalente di Thevenin`, [r`solo il diodo`, r`sia il diodo sia il circuito esterno`, r`la potenza massima dissipabile dal diodo`],
        r`La curva descrive il dispositivo, la retta il resto del circuito. Lo stesso ragionamento vale per i transistori.`],

      /* ---------- metodo e modelli ---------- */
      ["F", r`In che ordine si applica il metodo ipotesi–analisi–verifica?`,
        r`si sceglie lo stato di ogni diodo, lo si sostituisce con il suo circuito equivalente, si risolve il circuito lineare, si verifica la coerenza`, [r`si risolve il circuito non lineare, poi si sceglie lo stato dei diodi`, r`si misura la corrente, si calcola la tensione, si sceglie il modello`, r`si verifica la coerenza, si sceglie lo stato, si risolve`],
        r`Se la verifica fallisce l'ipotesi era sbagliata: si cambia e si ricomincia.`],
      ["M", r`Nel metodo ipotesi–analisi–verifica, quali condizioni si controllano alla fine?`,
        r`se il diodo è supposto ON deve risultare $I_D>0$; se è supposto OFF deve risultare $V_D<V_\gamma$`, [r`se ON deve risultare $V_D<V_\gamma$; se OFF deve risultare $I_D>0$`, r`in entrambi i casi deve risultare $V_D>0$`, r`in entrambi i casi la potenza deve essere positiva`],
        r`Ogni ipotesi fissa una grandezza (la tensione se ON, la corrente se OFF): si verifica l'altra.`],
      ["M", r`In un circuito con $n$ diodi, quante combinazioni di stati ON/OFF esistono?`,
        r`$2^n$; conviene partire da quella più probabile`, [r`$n$`, r`$2n$`, r`$n^2$`],
        r`Ogni diodo può essere ON o OFF: le combinazioni sono $2^n$.`],
      ["F", r`Nel modello del diodo ideale, a che cosa equivale il diodo?`,
        r`a un cortocircuito quando conduce e a un circuito aperto quando è interdetto`, [r`a un generatore $V_\gamma$ quando conduce e a un cortocircuito quando è interdetto`, r`a un resistore di valore $r_d$`, r`a un generatore di corrente $I_S$`],
        r`$v_D<0\Rightarrow i_D=0$ (OFF); $i_D>0\Rightarrow v_D=0$ (ON).`],
      ["M", r`Quando è accettabile il modello del diodo ideale?`,
        r`quando la tensione del generatore è molto più grande della soglia $V_\gamma$`, [r`quando la tensione del generatore è vicina a $V_\gamma$`, r`quando la corrente è molto piccola`, r`solo in polarizzazione inversa oltre il breakdown`],
        r`Il modello ideale ignora la soglia: l'errore è piccolo solo se $V_S\gg V_\gamma$.`],
      ["F", r`Nel modello a soglia, a che cosa equivale un diodo in conduzione?`,
        r`a un generatore di tensione $V_\gamma$ (una "batteria" da circa $0{,}7\ \text{V}$)`, [r`a un cortocircuito`, r`a un resistore $r_D$`, r`a un generatore di corrente $I_S$`],
        r`$v_D<V_\gamma\Rightarrow i_D=0$ (OFF, aperto); $i_D>0\Rightarrow v_D=V_\gamma$ (ON). È il modello usato più spesso.`],
      ["D", r`Nel modello della retta tangente, a che cosa equivale un diodo in conduzione?`,
        r`a un generatore $V_{\gamma1}$ in serie a un resistore $r_D$`, [r`a un generatore $V_\gamma$ in parallelo a $r_D$`, r`a un solo resistore $r_D$`, r`a un generatore di corrente in parallelo a $r_D$`],
        r`Una retta inclinata corrisponde a un generatore più una resistenza: $\dfrac1{r_D}=\dfrac{di_D}{dv_D}\Big|_{Q_0}\simeq\dfrac{I_{D0}}{V_T}$, $V_{\gamma1}=V_{D0}-r_DI_{D0}$.`],
      ["M", r`Nel modello della retta tangente, come si sceglie il punto $Q_0$ in cui tracciare la tangente?`,
        r`vicino al punto di lavoro, usando una prima stima ottenuta per esempio con il modello a soglia`, [r`sempre all'origine`, r`sempre alla tensione di breakdown`, r`nel punto in cui la corrente è $I_S$`],
        r`La tangente approssima bene la curva solo vicino al punto in cui è tracciata.`],
      ["M", r`Quando conviene usare il modello della retta tangente invece di quello a soglia?`,
        r`quando $V_S$ è vicina a $V_\gamma$, o quando interessa conoscere bene $V_D$`, [r`sempre, perché il modello a soglia sbaglia di molto la corrente`, r`quando il diodo è interdetto`, r`quando $V_S$ è molto più grande di $V_\gamma$`],
        r`Se $V_S\gg V_\gamma$ il modello a soglia "basta e avanza": nell'esempio del manuale sbaglia la corrente solo dello $0{,}2\%$.`],
      ["D", r`Con $V_S=5\ \text{V}$ e $R_S=1\ \text{k}\Omega$ la corrente esatta nel diodo è $4{,}3075\ \text{mA}$. Che errori commettono il modello ideale e quello a soglia ($V_\gamma=0{,}7\ \text{V}$)?`,
        r`ideale circa $+16\%$ ($5\ \text{mA}$); a soglia circa $0{,}2\%$ ($4{,}30\ \text{mA}$)`, [r`ideale circa $0{,}2\%$; a soglia circa $+16\%$`, r`entrambi circa $+16\%$`, r`ideale circa $-16\%$ ($3{,}6\ \text{mA}$); a soglia circa $0{,}2\%$`],
        r`Ideale: $5/1=5\ \text{mA}$. Soglia: $(5-0{,}7)/1=4{,}30\ \text{mA}$. La retta tangente dà praticamente il valore esatto.`],
      ["D", r`Con $V_S=-3\ \text{V}$, $R_S=470\ \Omega$ e $V_\gamma=0{,}7\ \text{V}$ si parte apposta dall'ipotesi "diodo ON". Dove fallisce la verifica?`,
        r`risulta $I_D=(-3-0{,}7)/470\approx-7{,}9\ \text{mA}<0$: impossibile per un diodo ON`, [r`risulta $V_D=0{,}7\ \text{V}>V_\gamma$`, r`risulta $I_D\approx+7{,}9\ \text{mA}$, quindi l'ipotesi è giusta`, r`risulta $V_D=-3\ \text{V}<V_\gamma$`],
        r`Con l'ipotesi OFF invece $I_D=0$ e $V_D=-3\ \text{V}<V_\gamma$: verificata.`],

      /* ---------- piccolo segnale ---------- */
      ["M", r`Che differenza c'è tra un modello di ampio segnale e uno di piccolo segnale?`,
        r`il primo descrive tutta la curva, anche il passaggio da acceso a spento; il secondo vale solo per piccole variazioni attorno al punto di lavoro`, [r`il primo vale solo per tensioni grandi, il secondo solo per tensioni piccole`, r`il primo è lineare, il secondo non lineare`, r`il primo si usa in alternata, il secondo in continua`],
        r`Il modello di piccolo segnale sostituisce la curva con la sua tangente in $Q$: è lineare ma valido solo vicino a $Q$.`],
      ["F", r`Nella notazione del manuale, che cosa indicano $v_D$, $V_D$ e $v_d$?`,
        r`la grandezza totale, la sua parte continua e la parte di segnale`, [r`la parte continua, la grandezza totale e la parte di segnale`, r`il segnale, la tensione di soglia e la tensione termica`, r`la tensione diretta, quella inversa e quella di breakdown`],
        r`Minuscola con pedice maiuscolo: totale. Maiuscola con pedice maiuscolo: continua. Minuscola con pedice minuscolo: segnale. $v_D(t)=V_D+v_d(t)$.`],
      ["D", r`Aggiungendo un piccolo generatore sinusoidale $v_s(t)$ in serie a $V_S$, come si muove la retta di carico?`,
        r`trasla su e giù nel tempo restando parallela a sé stessa`, [r`ruota attorno al punto $(V_S,0)$`, r`resta ferma: cambia solo la curva del diodo`, r`cambia pendenza al ritmo del segnale`],
        r`$i_D=-\dfrac{1}{R_S}v_D+\dfrac{V_S+v_s(t)}{R_S}$: la pendenza resta $-1/R_S$, cambia l'intercetta.`],
      ["M", r`Che cos'è la resistenza dinamica $r_d$ di un diodo e quanto vale?`,
        r`l'inverso della pendenza della caratteristica nel punto di lavoro: $r_d\simeq V_T/I_{DQ}$`, [r`il rapporto $V_{DQ}/I_{DQ}$ nel punto di lavoro`, r`la resistenza del diodo interdetto, $V_T/I_S$`, r`una resistenza costante pari a circa $26\ \Omega$ per tutti i diodi`],
        r`$\dfrac1{r_d}=\dfrac{di_D}{dv_D}\Big|_Q\simeq\dfrac{I_{DQ}}{V_T}$. Con $I_{DQ}=1\ \text{mA}$ a $27\ {}^\circ\text{C}$, $r_d\simeq26\ \Omega$.`],
      ["M", r`Che cosa succede alla resistenza dinamica $r_d$ se aumenta la corrente di polarizzazione del diodo?`,
        r`diminuisce, perché la curva è più ripida`, [r`aumenta, perché la tensione sul diodo cresce`, r`non cambia, dipende solo dalla temperatura`, r`diventa negativa`],
        r`$r_d=V_T/I_{DQ}$ è inversamente proporzionale alla corrente.`],
      ["M", r`Nel circuito di piccolo segnale, che cosa diventa un generatore di tensione costante?`,
        r`un cortocircuito (un filo)`, [r`un circuito aperto`, r`un resistore $r_d$`, r`un generatore di corrente`],
        r`Spento significa tensione nulla: un filo. Le parti costanti si calcolano a parte, nella polarizzazione.`],
      ["M", r`Qual è l'ordine corretto dei passi dell'analisi di piccolo segnale?`,
        r`polarizzazione, parametri in $Q$, circuito di piccolo segnale, calcolo delle parti variabili`, [r`circuito di piccolo segnale, polarizzazione, parametri, calcolo`, r`parametri, polarizzazione, calcolo, circuito di piccolo segnale`, r`calcolo delle parti variabili, poi polarizzazione`],
        r`$r_d$ dipende da $I_{DQ}$: prima si trova il punto di lavoro, poi i parametri, poi si risolve il circuito lineare.`],
      ["M", r`Fino a quale ampiezza vale, in pratica, il modello di piccolo segnale del diodo?`,
        r`$|v_d|\ll2V_T\approx50\ \text{mV}$: qualche millivolt ai capi del diodo`, [r`$|v_d|\ll V_\gamma\approx0{,}7\ \text{V}$`, r`$|v_d|\ll V_S$`, r`qualunque ampiezza, purché il diodo resti acceso`],
        r`Sviluppando l'esponenziale: il termine quadratico $\tfrac12(v_d/V_T)^2$ è trascurabile rispetto a $v_d/V_T$ se $|v_d|\ll2V_T$.`],
      ["D", r`Nello sviluppo in serie del diodo, qual è il rapporto tra il termine quadratico e quello lineare?`,
        r`$\dfrac{|v_d|}{2V_T}$`, [r`$\dfrac{|v_d|}{V_T}$`, r`$\dfrac{2V_T}{|v_d|}$`, r`$\dfrac{v_d^2}{V_T}$`],
        r`$\dfrac{\tfrac12(v_d/V_T)^2}{v_d/V_T}=\dfrac{v_d}{2V_T}$: per un errore del $10\%$ serve $|v_d|<0{,}2V_T\approx5{,}2\ \text{mV}$.`],
      ["M", r`Un diodo acceso è alimentato tramite $R_S$ da una tensione continua più un piccolo segnale. Dove finisce quasi tutta la variazione di tensione?`,
        r`su $R_S$, perché il diodo acceso tiene la tensione quasi costante`, [r`sul diodo, perché la sua resistenza dinamica è grande`, r`si divide a metà tra diodo e resistore`, r`sul generatore`],
        r`$r_d$ è piccola (pochi ohm) rispetto a $R_S$: il partitore $r_d/(R_S+r_d)$ lascia sul diodo solo una frazione minima.`],

      /* ---------- breakdown e Zener ---------- */
      ["F", r`Che cosa succede se la tensione inversa su un diodo supera la tensione di breakdown $V_{BD}$?`,
        r`il diodo ricomincia a condurre al contrario e la tensione ai suoi capi resta quasi costante`, [r`il diodo si apre definitivamente`, r`la corrente inversa scende a zero`, r`il diodo conduce in diretta`],
        r`È la regione di breakdown (o di rottura) della caratteristica.`],
      ["M", r`Perché nei diodi normali il breakdown va evitato?`,
        r`perché tensione e corrente alte insieme danno una grande potenza dissipata, $|V_{BD}|\,|i_D|$, che può distruggere il diodo`, [r`perché in breakdown il diodo smette di condurre`, r`perché il breakdown abbassa la tensione di soglia`, r`perché in breakdown la tensione cresce senza limiti`],
        r`Nei diodi normali $|V_{BD}|$ va da decine a centinaia di volt: con corrente significativa la potenza è enorme.`],
      ["F", r`Che cos'è un diodo Zener?`,
        r`un diodo costruito per lavorare in breakdown, con tensione di breakdown bassa e precisa`, [r`un diodo con tensione di soglia nulla`, r`un diodo che conduce solo in diretta, senza breakdown`, r`un diodo a emissione di luce`],
        r`Di solito $|V_{BD}|$ è tra $1$ e $30\ \text{V}$; in breakdown la tensione resta quasi uguale qualunque sia la corrente.`],
      ["M", r`Perché i diodi Zener sono buoni riferimenti di tensione?`,
        r`perché in breakdown la loro tensione resta quasi uguale qualunque sia la corrente`, [r`perché la loro tensione di soglia non dipende dalla temperatura`, r`perché in diretta hanno resistenza nulla`, r`perché non lasciano passare corrente`],
        r`Il ginocchio di breakdown è basso e netto: si usano nei regolatori di tensione.`],
      ["M", r`Per lo Zener si usano $v_Z=-v_D$ e $i_Z=-i_D$. Perché?`,
        r`perché così in breakdown tensione e corrente sono entrambe positive`, [r`perché lo Zener conduce solo in diretta`, r`perché lo Zener ha anodo e catodo scambiati nel simbolo`, r`perché così si ottiene $v_Z=V_\gamma$`],
        r`È solo un cambio di convenzione: lo Zener lavora in inversa, dove $v_D$ e $i_D$ sono negative.`],

      /* ---------- limiti di impiego ---------- */
      ["F", r`Quanta potenza dissipa un diodo in conduzione?`,
        r`$P_D=V_DI_D\simeq V_\gamma I_D$`, [r`$P_D=V_\gamma^2/I_D$`, r`$P_D=I_S V_T$`, r`$P_D=r_dI_D$`],
        r`La potenza diventa calore e scalda la giunzione.`],
      ["M", r`Qual è, per il silicio, la temperatura massima di giunzione oltre la quale il diodo si rompe?`,
        r`da $150$ a $175\ {}^\circ\text{C}$`, [r`circa $27\ {}^\circ\text{C}$`, r`da $60$ a $80\ {}^\circ\text{C}$`, r`oltre $1000\ {}^\circ\text{C}$`],
        r`Per questo il costruttore indica una potenza massima $P_{D,max}$.`],
      ["D", r`Il punto di lavoro di un diodo deve restare sotto l'iperbole $v_Di_D=P_{D,max}$. A che cosa equivale in pratica?`,
        r`a una corrente massima $I_{D,max}\simeq P_{D,max}/V_\gamma$, perché in conduzione la tensione è circa costante`, [r`a una tensione massima $V_{D,max}=P_{D,max}/I_S$`, r`a una resistenza minima $r_d=V_T/P_{D,max}$`, r`a una tensione inversa massima pari a $V_{BD}$`],
        r`In conduzione $v_D\approx V_\gamma$: il limite di potenza si traduce in un limite di corrente.`],
      ["M", r`Come si modella la corrente di perdita di un diodo interdetto e quanto vale tipicamente?`,
        r`con un generatore di corrente in parallelo al circuito aperto; va dai picoampere ai microampere`, [r`con un resistore in serie; vale qualche milliampere`, r`con un generatore di tensione $V_\gamma$; vale circa $1\ \text{mA}$`, r`non si modella: è sempre nulla`],
        r`Un diodo spento non è un circuito aperto perfetto: lascia passare la piccola corrente $I_S$ (leakage).`],
      ["M", r`Come varia la corrente di perdita di un diodo con la temperatura?`,
        r`cresce molto: indicativamente raddoppia ogni $10\ {}^\circ\text{C}$`, [r`diminuisce di $2\ \text{mV}$ per grado`, r`resta costante`, r`raddoppia ogni grado`],
        r`Anche la soglia dipende dalla temperatura: scende di circa $2\ \text{mV}$ per ogni grado in più.`],
      ["M", r`Come varia la tensione di soglia di un diodo quando la temperatura aumenta?`,
        r`scende di circa $2\ \text{mV}$ per ogni grado in più`, [r`sale di circa $2\ \text{mV}$ per ogni grado in più`, r`raddoppia ogni $10\ {}^\circ\text{C}$`, r`non cambia`],
        r`È un effetto da ricordare insieme all'aumento della corrente di perdita.`],
      ["M", r`Perché, secondo l'esempio del manuale, la batteria dell'auto ferma al sole d'estate tende a scaricarsi di più?`,
        r`perché le migliaia di diodi interdetti nelle centraline lasciano passare una corrente di perdita che cresce molto con la temperatura`, [r`perché d'estate la tensione di soglia dei diodi aumenta`, r`perché i diodi vanno in breakdown`, r`perché d'estate i diodi conducono in diretta`],
        r`A motore spento i diodi sono interdetti, ma ognuno perde un po' di corrente: sommata su migliaia di diodi e settimane di sosta contribuisce a scaricare la batteria.`],
      ["F", r`In quanto tempo, circa, un diodo passa da acceso a spento?`,
        r`circa $1\ \mu\text{s}$ o meno`, [r`circa $10\ \text{ms}$`, r`circa $1\ \text{s}$`, r`circa $100\ \text{ms}$`],
        r`Contro circa $10\ \text{ms}$ di un interruttore meccanico: per questo i diodi sostituiscono gli interruttori meccanici che devono aprirsi e chiudersi da soli.`],

      /* ---------- Cap. 4: protezione e limitatore ---------- */
      ["F", r`Che cos'è una scarica elettrostatica (ESD) dal punto di vista di un circuito?`,
        r`un impulso che può portare all'ingresso migliaia di volt per pochi nanosecondi`, [r`una caduta lenta della tensione di alimentazione`, r`un disturbo a $50\ \text{Hz}$ proveniente dalla rete`, r`una corrente di perdita dei diodi`],
        r`È la "scossa" che si prende toccando una maniglia: per noi innocua, ma può rompere i transistori di un ingresso.`],
      ["F", r`Molti circuiti sopportano in ingresso solo tensioni comprese in quale intervallo?`,
        r`tra la massa ($0\ \text{V}$) e la tensione di alimentazione`, [r`tra $-V_{PS}$ e $+V_{PS}$`, r`tra $0$ e $V_\gamma$`, r`qualsiasi, purché la corrente sia piccola`],
        r`Se l'ingresso esce da questo intervallo il circuito si può rompere: servono i circuiti di protezione.`],
      ["F", r`Com'è fatto il circuito di protezione ESD a due diodi?`,
        r`un diodo collega l'ingresso a massa, l'altro lo collega all'alimentazione; un resistore in serie limita la corrente`, [r`due diodi in serie tra ingresso e uscita`, r`due diodi in parallelo tra ingresso e massa, con lo stesso verso`, r`un diodo in serie all'ingresso e uno Zener verso l'alimentazione`],
        r`$D_1$ ha l'anodo a massa e il catodo sull'uscita; $D_2$ ha l'anodo sull'uscita e il catodo su $V_{PS}$.`],
      ["D", r`Nel limitatore a due diodi ($D_1$ verso massa, $D_2$ verso $V_{PS}$), quanto valgono le tensioni dei diodi in funzione dell'uscita $V_o$?`,
        r`$V_{D1}=-V_o$, $V_{D2}=V_o-V_{PS}$`, [r`$V_{D1}=V_o$, $V_{D2}=V_{PS}-V_o$`, r`$V_{D1}=V_o-V_{PS}$, $V_{D2}=-V_o$`, r`$V_{D1}=V_{D2}=V_o$`],
        r`$D_1$: anodo a massa, catodo su $V_o$. $D_2$: anodo su $V_o$, catodo su $V_{PS}$. $v_D$ è sempre anodo meno catodo.`],
      ["M", r`Nel funzionamento normale del limitatore entrambi i diodi sono spenti. Quanto vale l'uscita?`,
        r`$V_o=V_S$: in $R_S$ non passa corrente e non c'è caduta`, [r`$V_o=V_{PS}$`, r`$V_o=V_S-V_\gamma$`, r`$V_o=0$`],
        r`Con i diodi aperti il resistore non porta corrente: il segnale passa intatto.`],
      ["D", r`In quale intervallo dell'ingresso i due diodi del limitatore restano spenti?`,
        r`$-V_{\gamma1}<V_S<V_{PS}+V_{\gamma2}$`, [r`$0<V_S<V_{PS}$`, r`$-V_{PS}<V_S<V_{PS}$`, r`$V_{\gamma1}<V_S<V_{PS}-V_{\gamma2}$`],
        r`Serve $-V_S<V_{\gamma1}$ per $D_1$ e $V_S-V_{PS}<V_{\gamma2}$ per $D_2$.`],
      ["M", r`Che cosa succede nel limitatore se l'ingresso supera $V_{PS}+V_\gamma$?`,
        r`si accende $D_2$: l'uscita resta a $V_{PS}+V_\gamma$ e la corrente in eccesso finisce nell'alimentazione`, [r`si accende $D_1$: l'uscita va a $-V_\gamma$`, r`si accendono entrambi i diodi e l'uscita va a zero`, r`l'uscita segue l'ingresso e il circuito si rompe`],
        r`$D_2$ diventa una batteria da $V_\gamma$ verso $V_{PS}$; la differenza $V_S-(V_{PS}+V_\gamma)$ cade su $R_S$.`],
      ["M", r`Che cosa succede nel limitatore se l'ingresso scende sotto $-V_\gamma$?`,
        r`si accende $D_1$: l'uscita resta a $-V_\gamma$ e la corrente viene presa da massa`, [r`si accende $D_2$: l'uscita resta a $V_{PS}+V_\gamma$`, r`l'uscita va a zero`, r`l'uscita segue l'ingresso`],
        r`$I_{D1}=(-V_\gamma-V_S)/R_S$: caso simmetrico della sovratensione positiva.`],
      ["M", r`Com'è fatta la caratteristica ingresso-uscita del limitatore a due diodi?`,
        r`una spezzata a tre tratti: pendenza $1$ al centro, orizzontale ai due lati`, [r`una retta di pendenza $1$`, r`una retta orizzontale`, r`una spezzata a due tratti con pendenza $1$ e $-1$`],
        r`Al centro $V_o=V_S$; ai lati l'uscita è "tagliata" a $-V_{\gamma1}$ o a $V_{PS}+V_{\gamma2}$.`],
      ["M", r`Qual è il ruolo del resistore $R_S$ nel limitatore di protezione?`,
        r`limitare la corrente nei diodi durante la sovratensione`, [r`fissare la tensione di limitazione`, r`polarizzare i diodi in conduzione`, r`ridurre la tensione di alimentazione`],
        r`Senza $R_S$ la corrente della scarica sarebbe enorme e brucerebbe i diodi.`],
      ["D", r`Limitatore con $V_S=6\ \text{V}$, $V_{PS}=5\ \text{V}$, $V_\gamma=0{,}6\ \text{V}$. Si ipotizzano entrambi i diodi spenti. Che cosa dice la verifica?`,
        r`fallisce su $D_2$: risulterebbe $V_{D2}=1\ \text{V}>V_\gamma$`, [r`fallisce su $D_1$: risulterebbe $V_{D1}=6\ \text{V}>V_\gamma$`, r`è verificata: l'uscita vale $6\ \text{V}$`, r`fallisce su entrambi i diodi`],
        r`Con i diodi spenti $V_o=6\ \text{V}$: $V_{D1}=-6\ \text{V}$ (va bene), $V_{D2}=6-5=1\ \text{V}$ (non può essere spento). Con $D_2$ ON: $V_o=5{,}6\ \text{V}$, $I_{D2}=0{,}4\ \text{mA}$.`],
      ["D", r`Durante una sovratensione positiva sul limitatore a due diodi, che cosa si richiede all'alimentazione $V_{PS}$?`,
        r`deve essere in grado di assorbire la corrente che arriva attraverso $D_2$`, [r`deve spegnersi per proteggere il circuito`, r`deve fornire la corrente a $D_1$`, r`niente: la corrente si chiude su $R_S$`],
        r`Con $D_2$ acceso la corrente della scarica entra nell'alimentazione, che deve poterla assorbire.`],
      ["D", r`Uno Zener tra ingresso e massa protegge un amplificatore. Che cosa fa quando $V_e>|V_{BD}|$ e quando $V_e<-V_\gamma$?`,
        r`nel primo caso va in breakdown e tiene l'uscita a $|V_{BD}|$; nel secondo conduce in diretta e la tiene a $-V_\gamma$`, [r`nel primo caso conduce in diretta a $V_\gamma$; nel secondo va in breakdown a $-|V_{BD}|$`, r`in entrambi i casi l'uscita va a zero`, r`in entrambi i casi è spento e $V_Z=V_e$`],
        r`Per $-V_\gamma<V_e<|V_{BD}|$ lo Zener è spento e $V_Z=V_e$.`],
      ["M", r`Quali vantaggi ha la protezione con un solo Zener rispetto a quella con due diodi?`,
        r`basta un componente e la soglia positiva si sceglie scegliendo lo Zener, senza dipendere dall'alimentazione`, [r`non serve il resistore in serie`, r`l'uscita resta sempre tra $0$ e $V_{PS}$`, r`la soglia negativa è nulla`],
        r`Con lo Zener l'uscita resta tra $-V_\gamma$ e $|V_{BD}|$.`],

      ["M", r`Nel modello a soglia, che cosa vale per il punto di lavoro del circuito $V_S$, $R_S$, diodo quando $V_S\le V_\gamma$?`,
        r`il diodo è spento: $I_D=0$ e $V_D=V_S$`, [r`il diodo conduce con $I_D=(V_S-V_\gamma)/R_S$`, r`il diodo è in breakdown`, r`$V_D=V_\gamma$ e $I_D=0$`],
        r`Con il diodo aperto in $R_S$ non passa corrente: tutta la tensione del generatore è sul diodo.`],
      ["D", r`Un generatore $V_S=0{,}5\ \text{V}$ alimenta un diodo tramite $R_S$. Che cosa prevedono il modello ideale e quello a soglia ($V_\gamma=0{,}7\ \text{V}$)?`,
        r`l'ideale prevede conduzione con $I_D=V_S/R_S$, quello a soglia diodo spento con $I_D=0$`, [r`entrambi prevedono diodo spento`, r`entrambi prevedono $I_D=V_S/R_S$`, r`l'ideale prevede diodo spento, quello a soglia conduzione`],
        r`Con $V_S<V_\gamma$ i due modelli danno risposte qualitativamente diverse: il modello ideale, che ignora la soglia, qui non è adeguato.`],
      ["D", r`Che cosa succederebbe, nel limitatore a due diodi, togliendo il resistore $R_S$ in serie all'ingresso (sorgente con resistenza trascurabile)?`,
        r`durante una sovratensione la corrente nei diodi sarebbe enorme e li brucerebbe`, [r`la tensione di uscita non verrebbe più limitata, ma i diodi resterebbero integri`, r`i diodi resterebbero sempre spenti`, r`l'uscita si porterebbe sempre a $0\ \text{V}$`],
        r`I diodi limitano la tensione, ma la corrente la limita solo $R_S$ (o la resistenza della sorgente).`],
      ["D", r`Due diodi uguali in serie portano $3{,}6\ \text{mA}$. Rispetto a un solo diodo che porti la stessa corrente, la tensione su ciascuno è:`,
        r`la stessa: dipende solo dalla corrente che lo attraversa`, [r`la metà`, r`il doppio`, r`nulla, perché le soglie si compensano`],
        r`Per ogni diodo vale $V_D=V_T\ln(I_D/I_S)$: stessa corrente, stessa tensione. È la tensione totale sulla serie a raddoppiare.`],
      ["M", r`Nel modello della retta tangente, che cosa rappresenta $V_{\gamma1}$?`,
        r`il punto in cui la retta tangente taglia l'asse delle tensioni`, [r`la tensione del diodo nel punto $Q_0$`, r`la tensione di breakdown`, r`la tensione termica moltiplicata per $\eta$`],
        r`$V_{\gamma1}=V_{D0}-r_DI_{D0}$: si torna indietro lungo la tangente fino a corrente nulla.`],

      /* ================= GENERATORI ================= */
      () => { const VS = pick([2, 3, 5, 9, 12]), R = pick([0.47, 1, 2.2, 4.7]); const I = VS / R;
        const m = MC(I, [(VS - 0.7) / R, R / VS, I / 2], mA);
        return ["F", r`Un diodo ideale è in serie a $R_S=${n(R)}\ \text{k}\Omega$ e a un generatore $V_S=${VS}\ \text{V}$ che lo polarizza in diretta. Quanto vale la corrente?`, m.good, m.bad,
          r`Diodo ideale ON = cortocircuito: $I_D=V_S/R_S=${VS}/${n(R)}=${n(I)}\ \text{mA}$.`]; },
      () => { const VS = pick([2, 3, 5, 9, 12]), R = pick([0.47, 1, 2.2, 4.7]), Vg = pick([0.6, 0.7]); const I = (VS - Vg) / R;
        const m = MC(I, [VS / R, (VS + Vg) / R, (VS - 2 * Vg) / R], mA);
        return ["F", r`Modello a soglia ($V_\gamma=${n(Vg)}\ \text{V}$): un diodo è in serie a $R_S=${n(R)}\ \text{k}\Omega$ e a $V_S=${VS}\ \text{V}$, in diretta. Quanto vale la corrente?`, m.good, m.bad,
          r`Diodo ON = batteria $V_\gamma$: $I_D=\dfrac{V_S-V_\gamma}{R_S}=\dfrac{${VS}-${n(Vg)}}{${n(R)}}=${n(I)}\ \text{mA}$.`]; },
      () => { const VS = pick([1.5, 2, 3, 5, 10]), Vg = 0.7; const e = Vg / (VS - Vg) * 100;
        const m = MC(e, [Vg / VS * 100, 2 * e, e / 2], PC);
        return ["D", r`Diodo in serie a $R_S$ con $V_S=${n(VS)}\ \text{V}$. Di quanto il modello ideale sovrastima la corrente rispetto al modello a soglia con $V_\gamma=0{,}7\ \text{V}$?`, m.good, m.bad,
          r`$\dfrac{V_S/R_S}{(V_S-V_\gamma)/R_S}-1=\dfrac{V_\gamma}{V_S-V_\gamma}=\dfrac{0{,}7}{${n(VS - Vg)}}\approx${n(e)}\%$. Più $V_S$ si avvicina alla soglia, peggio va il modello ideale.`]; },
      () => { const VS = pick([3, 5, 9, 12]), R = pick([0.47, 1, 2.2]), Vg = 0.7; const I = (VS - 2 * Vg) / R;
        const m = MC(I, [(VS - Vg) / R, VS / R, I / 2], mA);
        return ["M", r`Due diodi uguali in serie, polarizzati in diretta, sono alimentati da $V_S=${VS}\ \text{V}$ attraverso $R_S=${n(R)}\ \text{k}\Omega$. Con il modello a soglia ($V_\gamma=0{,}7\ \text{V}$) quanto vale la corrente?`, m.good, m.bad,
          r`Due batterie da $0{,}7\ \text{V}$ in serie: $I=\dfrac{${VS}-1{,}4}{${n(R)}}=${n(I)}\ \text{mA}$.`]; },
      () => { const I = pick([0.5, 1, 2, 2.6, 5, 10, 13]); const rdv = 26 / I;
        const m = MC(rdv, [26 * I, 52 / I, 700 / I], O);
        return ["F", r`Un diodo è polarizzato con $I_{DQ}=${n(I)}\ \text{mA}$ a $27\ {}^\circ\text{C}$ ($V_T\approx26\ \text{mV}$). Quanto vale la resistenza dinamica $r_d$?`, m.good, m.bad,
          r`$r_d=V_T/I_{DQ}=26\ \text{mV}/${n(I)}\ \text{mA}=${n(rdv)}\ \Omega$.`]; },
      () => { const VT = 25.85, ID = pick([1, 2, 4.3, 5]); const VD = VT * 1e-3 * Math.log(ID * 1e-3 / 1e-14); const rD = VT / ID; const Vg1 = VD - rD * ID * 1e-3;
        const f4 = (x) => "$" + u(x, r`\text{V}`, 4) + "$";
        const m = MC(Vg1, [VD + VT * 1e-3, VD, VD - 2 * VT * 1e-3], f4);
        return ["D", r`Retta tangente: nel punto $Q_0$ il diodo ha $I_{D0}=${n(ID)}\ \text{mA}$ e $V_{D0}=${n(VD, 4)}\ \text{V}$, con $V_T=25{,}85\ \text{mV}$. Quanto vale $V_{\gamma1}$?`, m.good, m.bad,
          r`$r_D=V_T/I_{D0}=${n(rD)}\ \Omega$; $V_{\gamma1}=V_{D0}-r_DI_{D0}=${n(VD, 4)}-${n(rD)}\cdot${n(ID * 1e-3)}=${n(Vg1, 4)}\ \text{V}$ (cioè $V_{D0}-V_T$).`]; },
      () => { const VS = pick([1.5, 2, 3, 5]), R = pick([100, 220, 470, 1000]), Vg1 = pick([0.62, 0.65, 0.67]), rD = pick([5, 6, 10, 13]); const I = (VS - Vg1) / (R + rD) * 1000;
        const m = MC(I, [(VS - Vg1) / R * 1000, (VS - 0.7) / R * 1000, VS / (R + rD) * 1000], mA);
        return ["D", r`Con il modello della retta tangente il diodo acceso è un generatore $V_{\gamma1}=${n(Vg1)}\ \text{V}$ in serie a $r_D=${rD}\ \Omega$. È alimentato da $V_S=${n(VS)}\ \text{V}$ tramite $R_S=${R}\ \Omega$. Quanto vale la corrente?`, m.good, m.bad,
          r`$I_D=\dfrac{V_S-V_{\gamma1}}{R_S+r_D}=\dfrac{${n(VS - Vg1)}}{${R + rD}}=${n(I)}\ \text{mA}$.`]; },
      () => { const I = pick([1, 2, 4.3, 5]), R = pick([0.47, 1, 2.2]), vs = pick([5, 10, 20]); const rdv = 26 / I; const vd = vs * rdv / (R * 1000 + rdv) * 1000;
        const m = MC(vd, [vs * 1000, vd * 10, vd / 10], uV);
        return ["D", r`Un diodo polarizzato con $I_{DQ}=${n(I)}\ \text{mA}$ ($V_T=26\ \text{mV}$) è in serie a $R_S=${n(R)}\ \text{k}\Omega$; al generatore continuo si somma una sinusoide di ampiezza $${vs}\ \text{mV}$. Quanto vale l'ampiezza di $v_d$ sul diodo?`, m.good, m.bad,
          r`$r_d=26/${n(I)}=${n(rdv)}\ \Omega$; partitore: $v_d=v_s\dfrac{r_d}{R_S+r_d}=${vs}\ \text{mV}\cdot\dfrac{${n(rdv)}}{${n(R * 1000 + rdv, 4)}}\approx${n(vd)}\ \mu\text{V}$, ben sotto $50\ \text{mV}$.`]; },
      () => { const I = pick([1, 2, 4.3]), R = pick([1, 2.2, 4.7]), vs = pick([10, 20, 50]); const rdv = 26 / I; const id = vs / (R * 1000 + rdv) * 1000;
        const m = MC(id, [vs / rdv * 1000, id * 10, vs / (R * 1000) * 100], uA);
        return ["M", r`Un diodo con $I_{DQ}=${n(I)}\ \text{mA}$ ($V_T=26\ \text{mV}$) è in serie a $R_S=${n(R)}\ \text{k}\Omega$; si aggiunge in serie al generatore un segnale di ampiezza $${vs}\ \text{mV}$. Quanto vale l'ampiezza della corrente di segnale $i_d$?`, m.good, m.bad,
          r`$i_d=\dfrac{v_s}{R_S+r_d}$ con $r_d=${n(rdv)}\ \Omega$: $i_d=\dfrac{${vs}\ \text{mV}}{${n(R * 1000 + rdv, 4)}\ \Omega}\approx${n(id)}\ \mu\text{A}$.`]; },
      () => { const x = pick([5, 10, 20]); const v = 2 * x / 100 * 26;
        const m = MC(v, [x / 100 * 26, 52, 4 * x / 100 * 26], mV);
        return ["D", r`Qual è la massima ampiezza di $v_d$ perché, nello sviluppo dell'esponenziale del diodo, il termine quadratico resti sotto il $${x}\%$ di quello lineare? ($V_T=26\ \text{mV}$)`, m.good, m.bad,
          r`Il rapporto quadratico/lineare è $|v_d|/(2V_T)$: $|v_d|<${n(x / 100)}\cdot2\cdot26=${n(v)}\ \text{mV}$.`]; },
      () => { const P = pick([0.5, 1, 1.5, 2, 3]), Vg = pick([0.7, 0.8, 0.9, 1]); const I = P / Vg;
        const m = MC(I, [P * Vg, Vg / P, P / (Vg * Vg)], A);
        return ["F", r`Un diodo con $V_\gamma=${n(Vg)}\ \text{V}$ ha potenza massima $P_{D,max}=${n(P)}\ \text{W}$. Qual è la massima corrente continua che può portare?`, m.good, m.bad,
          r`$I_{D,max}\simeq P_{D,max}/V_\gamma=${n(P)}/${n(Vg)}=${n(I)}\ \text{A}$.`]; },
      () => { const I = pick([0.1, 0.5, 1, 2, 3]), Vg = pick([0.7, 0.8]); const P = I * Vg;
        const m = MC(P, [I / Vg, Vg / I, I * I * Vg], W);
        return ["F", r`Un diodo con soglia $${n(Vg)}\ \text{V}$ conduce una corrente continua di $${n(I)}\ \text{A}$. Quanta potenza dissipa, circa?`, m.good, m.bad,
          r`$P_D\simeq V_\gamma I_D=${n(Vg)}\cdot${n(I)}=${n(P)}\ \text{W}$.`]; },
      () => { const T = pick([-15, 5, 45, 65, 85, 105]); const dT = T - 25; const Vg = 0.7 - 0.002 * dT;
        const f3 = (x) => "$" + u(x, r`\text{V}`, 3) + "$";
        const m = MC(Vg, [0.7 + 0.002 * dT, 0.7, 0.7 - 0.004 * dT], f3);
        return ["M", r`Un diodo ha soglia $0{,}7\ \text{V}$ a $25\ {}^\circ\text{C}$. Quanto vale, circa, a $${T}\ {}^\circ\text{C}$?`, m.good, m.bad,
          r`La soglia scende di circa $2\ \text{mV}$ per grado: $0{,}7-0{,}002\cdot(${dT})=${n(Vg)}\ \text{V}$.`]; },
      () => { const I0 = pick([1, 2, 5, 10]), dT = pick([10, 20, 30, 40, 50]); const I = I0 * Math.pow(2, dT / 10);
        const m = MC(I, [I0 * 2 * dT / 10, I0 * (1 + dT / 10), I0 * Math.pow(10, dT / 10)], nA);
        return ["M", r`A $25\ {}^\circ\text{C}$ un diodo interdetto perde $${I0}\ \text{nA}$. Quanto perde, indicativamente, a $${25 + dT}\ {}^\circ\text{C}$?`, m.good, m.bad,
          r`La corrente di perdita raddoppia circa ogni $10\ {}^\circ\text{C}$: $${I0}\cdot2^{${dT / 10}}=${n(I)}\ \text{nA}$.`]; },
      () => { const VS = pick([3, 5, 9, 10, 12]), R = pick([0.5, 1, 2, 2.5, 4]); const I = VS / R;
        const m = MC(I, [VS * R, R / VS, (VS - 0.7) / R], mA);
        return ["F", r`Un diodo è alimentato da $V_S=${VS}\ \text{V}$ attraverso $R_S=${n(R)}\ \text{k}\Omega$. In quale punto la retta di carico taglia l'asse delle correnti?`, m.good, m.bad,
          r`Ponendo $v_D=0$ (diodo come cortocircuito): $i_D=V_S/R_S=${n(I)}\ \text{mA}$. L'altro punto è $(V_S,0)=(${VS}\ \text{V},0)$.`]; },
      () => { const VS = pick([-5, -3, -1, 0.3, 0.5, 2, 5, 9]), R = 1; const on = VS > 0.7;
        const ON = (x) => r`ON, con $I_D=${n(x)}\ \text{mA}$`, OFF = (x) => r`OFF, con $V_D=${n(x)}\ \text{V}$`;
        const good = on ? ON(VS - 0.7) : OFF(VS);
        const m = mcs(good, on ? [OFF(VS), ON(VS), ON(VS + 0.7)] : [ON(VS - 0.7), OFF(0.7), ON(Math.abs(VS))]);
        return ["M", r`Un diodo ($V_\gamma=0{,}7\ \text{V}$, modello a soglia) è in serie a $R_S=1\ \text{k}\Omega$ e a $V_S=${n(VS)}\ \text{V}$ (anodo verso il positivo del generatore). In che stato è il diodo?`, m.good, m.bad,
          on ? r`Ipotesi ON: $I_D=(${n(VS)}-0{,}7)/1\ \text{k}\Omega=${n(VS - 0.7)}\ \text{mA}>0$: verificata.`
             : r`Ipotesi ON darebbe $I_D=(${n(VS)}-0{,}7)/1\ \text{k}\Omega<0$: falsa. Ipotesi OFF: $I_D=0$, $V_D=V_S=${n(VS)}\ \text{V}<V_\gamma$: verificata.`]; },
      () => { const VPS = pick([3.3, 5]), Vg = pick([0.6, 0.7]), VS = pick([-5, -2, -1, 1, 2, 3, 6, 8, 10, 12]);
        const Vo = VS < -Vg ? -Vg : VS > VPS + Vg ? VPS + Vg : VS;
        const m = MC(Vo, [VS, VPS, VPS + Vg, -Vg, 0, VPS - Vg], V);
        const zona = VS < -Vg ? r`$V_S<-V_\gamma$: conduce $D_1$ e l'uscita resta a $-V_\gamma$` : VS > VPS + Vg ? r`$V_S>V_{PS}+V_\gamma=${n(VPS + Vg)}\ \text{V}$: conduce $D_2$ e l'uscita resta a $V_{PS}+V_\gamma$` : r`$-V_\gamma<V_S<V_{PS}+V_\gamma$: diodi spenti, $V_o=V_S$`;
        return ["M", r`Limitatore a due diodi con $V_{PS}=${n(VPS)}\ \text{V}$ e $V_\gamma=${n(Vg)}\ \text{V}$. Con ingresso $V_S=${VS}\ \text{V}$, quanto vale l'uscita $V_o$?`, m.good, m.bad,
          zona + r`: $V_o=${n(Vo)}\ \text{V}$.`]; },
      () => { const VPS = pick([3.3, 5]), Vg = 0.6, VS = pick([6, 8, 10, 12, 15]), R = pick([1, 2.2, 4.7]); const I = (VS - VPS - Vg) / R;
        const m = MC(I, [(VS - VPS) / R, VS / R, (VS - Vg) / R], mA);
        return ["M", r`Limitatore a due diodi: $V_{PS}=${n(VPS)}\ \text{V}$, $R_S=${n(R)}\ \text{k}\Omega$, $V_\gamma=0{,}6\ \text{V}$. Con $V_S=${VS}\ \text{V}$, quanta corrente passa nel diodo verso l'alimentazione?`, m.good, m.bad,
          r`$D_2$ ON, $V_o=V_{PS}+V_\gamma=${n(VPS + Vg)}\ \text{V}$; $I_{D2}=\dfrac{V_S-V_o}{R_S}=\dfrac{${n(VS - VPS - Vg)}}{${n(R)}}=${n(I)}\ \text{mA}$.`]; },
      () => { const Vg = pick([0.6, 0.7]), VS = pick([-2, -3, -5, -10]), R = pick([1, 2.2, 4.7]); const I = (-Vg - VS) / R;
        const m = MC(I, [-VS / R, (-VS + Vg) / R, (-VS - 2 * Vg) / R], mA);
        return ["M", r`Limitatore a due diodi con $R_S=${n(R)}\ \text{k}\Omega$ e $V_\gamma=${n(Vg)}\ \text{V}$. Con $V_S=${VS}\ \text{V}$, quanta corrente passa nel diodo verso massa?`, m.good, m.bad,
          r`$D_1$ ON, $V_o=-V_\gamma$; $I_{D1}=\dfrac{-V_\gamma-V_S}{R_S}=\dfrac{${n(-Vg - VS)}}{${n(R)}}=${n(I)}\ \text{mA}$, presa da massa.`]; },
      () => { const VPS = pick([3.3, 5]), Vg = 0.6, Vm = pick([20, 50, 100]), Im = pick([5, 10, 20]); const R = (Vm - VPS - Vg) / Im;
        const m = MC(R, [Vm / Im, (Vm - VPS) / Im, (Vm + VPS + Vg) / Im], kO);
        return ["D", r`Limitatore a due diodi con $V_{PS}=${n(VPS)}\ \text{V}$, $V_\gamma=0{,}6\ \text{V}$. Ogni diodo sopporta al massimo $${Im}\ \text{mA}$ e la sovratensione può arrivare a $${Vm}\ \text{V}$. Quale valore minimo deve avere $R_S$?`, m.good, m.bad,
          r`Con $D_2$ acceso $V_o=${n(VPS + Vg)}\ \text{V}$: $R_S\ge\dfrac{${Vm}-${n(VPS + Vg)}}{${Im}\ \text{mA}}=${n(R)}\ \text{k}\Omega$.`]; },
      () => { const VBD = pick([3.3, 4.7, 5.1, 6.2]), Ve = pick([-10, -5, -2, 0.3, 2, 3, 8, 10, 15]); const Vz = Ve > VBD ? VBD : Ve < -0.7 ? -0.7 : Ve;
        const m = MC(Vz, [Ve, VBD, -0.7, -VBD, 0.7], V);
        const why = Ve > VBD ? r`$V_e>|V_{BD}|$: lo Zener è in breakdown` : Ve < -0.7 ? r`$V_e<-V_\gamma$: lo Zener conduce in diretta` : r`$-V_\gamma<V_e<|V_{BD}|$: lo Zener è spento`;
        return ["M", r`Protezione con Zener verso massa ($|V_{BD}|=${n(VBD)}\ \text{V}$, $V_\gamma=0{,}7\ \text{V}$), con un resistore in serie all'ingresso. Con $V_e=${n(Ve)}\ \text{V}$, quanto vale $V_Z$?`, m.good, m.bad,
          why + r`, quindi $V_Z=${n(Vz)}\ \text{V}$.`]; },
      () => { const ID = pick([0.1, 1, 2, 5, 10]); const VD = 0.02585 * Math.log(ID * 1e-3 / 1e-14);
        const f3 = (x) => "$" + u(x, r`\text{V}`, 3) + "$";
        const m = MC(VD, [0.02585 * Math.log10(ID * 1e-3 / 1e-14), 0.7, VD + 0.1], f3);
        return ["D", r`Un diodo ha $I_S=10^{-14}\ \text{A}$, $\eta=1$, $V_T=25{,}85\ \text{mV}$. Quale tensione serve per avere $I_D=${n(ID)}\ \text{mA}$?`, m.good, m.bad,
          r`Invertendo Shockley (con $e^{v_D/V_T}\gg1$): $V_D=V_T\ln(I_D/I_S)=0{,}02585\cdot\ln(${n(ID * 1e-3)}/10^{-14})=${n(VD)}\ \text{V}$.`]; },
      () => { const k = pick([2, 10, 100]); const d = 26 * Math.log(k);
        const m = MC(d, [26 * k, 26 * Math.log10(k), 26 / k], mV);
        return ["D", r`Di quanto deve aumentare la tensione su un diodo acceso per moltiplicare la corrente per $${k}$? ($V_T=26\ \text{mV}$, $\eta=1$)`, m.good, m.bad,
          r`$I_2/I_1=e^{\Delta V/V_T}$, quindi $\Delta V=V_T\ln${k}=26\cdot${n(Math.log(k))}=${n(d)}\ \text{mV}$: pochi centesimi di volt cambiano molto la corrente.`]; },
    ];
  })()
});
