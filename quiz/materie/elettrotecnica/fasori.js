registerTopic("fasori", {
  name: "Regime sinusoidale e fasori",
  blurb: "Sinusoidi e valore efficace, fasori, impedenze di R, L, C, serie e parallelo, risonanza, filtri RC, Thevenin in alternata",
  questions: (() => {
    const n = G.n, u = G.u, int = G.int, pick = G.pick;
    const F = (unit) => (x) => "$" + u(x, unit) + "$";
    const V = F(r`\text{V}`), A = F(r`\text{A}`), O = F(r`\Omega`), HZ = F(r`\text{Hz}`), RS = F(r`\text{rad/s}`), MS = F(r`\text{ms}`), MS2 = F(r`\text{mS}`);
    const DEG = (x) => "$" + n(x, 3) + r`^\circ$`;
    const PI = Math.PI, deg = (x) => x * 180 / PI, rad = (x) => x * PI / 180;
    const hyp = Math.hypot;
    return [
      /* ---------- sinusoidi ---------- */
      ["F", r`Quali sono i tre numeri che individuano una sinusoide $a(t)=\hat A\cos(\omega t+\varphi)$?`,
        r`l'ampiezza $\hat A$, la pulsazione $\omega$ e la fase iniziale $\varphi$`, [r`il valore medio, il periodo e la potenza`, r`l'ampiezza, il valore efficace e il valore medio`, r`la frequenza, il periodo e la pulsazione`],
        r`$\hat A$ è il valore di picco, $\omega=2\pi f$ dice quanto velocemente oscilla, $\varphi$ da dove parte a $t=0$.`],
      ["F", r`Che relazione c'è tra pulsazione, frequenza e periodo?`,
        r`$\omega=2\pi f=2\pi/T$`, [r`$\omega=f/2\pi=T/2\pi$`, r`$\omega=2\pi T=2\pi/f$`, r`$\omega=f=1/T$`],
        r`Un periodo corrisponde a un angolo di $2\pi$ radianti.`],
      ["F", r`Qual è il periodo di una tensione a $50\ \text{Hz}$?`,
        r`$20\ \text{ms}$`, [r`$50\ \text{ms}$`, r`$2\ \text{ms}$`, r`$314\ \text{ms}$`],
        r`$T=1/f=1/50=0{,}02\ \text{s}$.`],
      ["F", r`Il valore efficace di una sinusoide di ampiezza $\hat A$ è:`,
        r`$\hat A/\sqrt2$`, [r`$\hat A/2$`, r`$\hat A\sqrt2$`, r`$2\hat A/\pi$`],
        r`È il valore continuo che darebbe la stessa potenza media su un resistore: $A_{eff}=\hat A/\sqrt2\approx0{,}707\,\hat A$.`],
      ["F", r`Quanto vale il valor medio di una sinusoide su un periodo?`,
        r`zero`, [r`$\hat A/\sqrt2$`, r`$\hat A/2$`, r`$\hat A$`],
        r`Le semionde positiva e negativa si compensano.`],
      ["F", r`La tensione di rete ha valore efficace $230\ \text{V}$. Qual è la sua ampiezza (valore di picco)?`,
        r`circa $325\ \text{V}$`, [r`$230\ \text{V}$`, r`circa $163\ \text{V}$`, r`$460\ \text{V}$`],
        r`$\hat U=\sqrt2\cdot230\approx325\ \text{V}$.`],
      ["M", r`Due sinusoidi della stessa frequenza hanno fasi $\varphi_a>\varphi_b$. Che cosa si dice?`,
        r`$a$ è in anticipo su $b$`, [r`$a$ è in ritardo su $b$`, r`$a$ e $b$ sono in fase`, r`$a$ e $b$ sono in quadratura`],
        r`Con fase maggiore, $a$ raggiunge il massimo prima di $b$.`],
      ["F", r`Due sinusoidi isofrequenziali sfasate di $90^\circ$ e di $180^\circ$ si dicono rispettivamente:`,
        r`in quadratura e in opposizione`, [r`in opposizione e in quadratura`, r`in fase e in quadratura`, r`in quadratura e in fase`],
        r`$90^\circ$: una è massima quando l'altra è nulla. $180^\circ$: hanno sempre segno opposto.`],
      ["M", r`Derivando una sinusoide $\hat A\cos(\omega t+\varphi)$ si ottiene una sinusoide con:`,
        r`ampiezza $\omega\hat A$ e fase anticipata di $90^\circ$`, [r`ampiezza $\hat A/\omega$ e fase ritardata di $90^\circ$`, r`ampiezza $\omega\hat A$ e stessa fase`, r`frequenza doppia`],
        r`$-\omega\hat A\sin(\omega t+\varphi)=\omega\hat A\cos(\omega t+\varphi+90^\circ)$.`],
      ["M", r`Integrando una sinusoide $\hat A\cos(\omega t+\varphi)$ (senza costante) si ottiene una sinusoide con:`,
        r`ampiezza $\hat A/\omega$ e fase ritardata di $90^\circ$`, [r`ampiezza $\omega\hat A$ e fase anticipata di $90^\circ$`, r`ampiezza $\hat A/\omega$ e stessa fase`, r`una funzione non sinusoidale`],
        r`$\dfrac{\hat A}{\omega}\sin(\omega t+\varphi)=\dfrac{\hat A}{\omega}\cos(\omega t+\varphi-90^\circ)$.`],
      ["M", r`Come si scrive $\hat A\sin(\omega t+\varphi)$ come coseno?`,
        r`$\hat A\cos(\omega t+\varphi-90^\circ)$`, [r`$\hat A\cos(\omega t+\varphi+90^\circ)$`, r`$-\hat A\cos(\omega t+\varphi)$`, r`$\hat A\cos(\omega t-\varphi)$`],
        r`Il seno è in ritardo di $90^\circ$ sul coseno. Prima di passare ai fasori conviene scrivere tutto con il coseno.`],
      ["M", r`Che cosa si intende per regime sinusoidale di un circuito?`,
        r`la condizione in cui, esauriti i transitori, tutte le tensioni e correnti sono sinusoidi della stessa frequenza dei generatori`, [r`la condizione in cui tutte le grandezze sono costanti`, r`l'istante in cui si accende il generatore`, r`un circuito senza condensatori e induttori`],
        r`In un circuito lineare con generatori sinusoidali a frequenza $f$, a regime ogni grandezza oscilla a $f$; cambiano solo ampiezze e fasi.`],

      /* ---------- fasori ---------- */
      ["F", r`Il fasore della sinusoide $\hat A\cos(\omega t+\varphi)$ è:`,
        r`$\underline A=\hat A\,e^{j\varphi}=\hat A\cos\varphi+j\hat A\sin\varphi$`, [r`$\underline A=\hat A\,e^{j\omega t}$`, r`$\underline A=\omega\hat A\,e^{j\varphi}$`, r`$\underline A=\hat A+j\varphi$`],
        r`Il fasore contiene ampiezza (modulo) e fase (argomento); $\omega$ resta sottintesa.`],
      ["M", r`Perché nel fasore la pulsazione $\omega$ non compare?`,
        r`perché in regime sinusoidale è la stessa per tutte le grandezze del circuito: basta ricordarla a parte`, [r`perché i fasori valgono solo in continua`, r`perché $\omega$ è sempre $1\ \text{rad/s}$`, r`perché $\omega$ si semplifica nel valore efficace`],
        r`Il fasore porta le uniche informazioni che cambiano da una grandezza all'altra: ampiezza e fase.`],
      ["M", r`Che cosa corrisponde, nel dominio dei fasori, alla somma di due sinusoidi della stessa frequenza?`,
        r`la somma dei due fasori (numeri complessi)`, [r`la somma dei moduli dei fasori`, r`il prodotto dei fasori`, r`la somma delle fasi`],
        r`La trasformazione è lineare: $a(t)+b(t)\leftrightarrow\underline A+\underline B$.`],
      ["M", r`Nel dominio dei fasori, derivare e integrare nel tempo corrispondono a:`,
        r`moltiplicare per $j\omega$ e dividere per $j\omega$`, [r`moltiplicare per $\omega$ e dividere per $\omega$`, r`sommare e sottrarre $90^\circ$ al modulo`, r`elevare al quadrato e fare la radice`],
        r`Moltiplicare per $j$ ruota il fasore di $+90^\circ$, coerentemente con la derivata che anticipa la fase.`],
      ["M", r`Perché i fasori sono comodi nei circuiti in regime sinusoidale?`,
        r`trasformano le equazioni differenziali in equazioni algebriche con numeri complessi`, [r`eliminano la necessità delle leggi di Kirchhoff`, r`rendono reali tutte le grandezze`, r`permettono di trascurare i condensatori`],
        r`$d/dt\to j\omega$: un circuito con $L$ e $C$ si risolve come un circuito resistivo, con le impedenze al posto delle resistenze.`],
      ["M", r`Il metodo dei fasori si può usare in un circuito con due generatori a frequenze diverse?`,
        r`non direttamente: i fasori presuppongono un'unica frequenza (si può usare la sovrapposizione, una frequenza alla volta)`, [r`sì, sommando i fasori dei due generatori`, r`sì, usando la frequenza media`, r`sì, se le frequenze sono multiple`],
        r`Ogni fasore sottintende la sua $\omega$: grandezze a frequenze diverse non si possono sommare come fasori.`],
      ["M", r`Il fasore $\underline A=3+j4$ ha modulo e argomento:`,
        r`modulo $5$, argomento circa $53{,}1^\circ$`, [r`modulo $7$, argomento $45^\circ$`, r`modulo $5$, argomento circa $36{,}9^\circ$`, r`modulo $25$, argomento circa $53{,}1^\circ$`],
        r`$|\underline A|=\sqrt{9+16}=5$; $\arg\underline A=\arctan(4/3)\approx53{,}1^\circ$.`],
      ["M", r`Che cosa fa la moltiplicazione di un fasore per $j$?`,
        r`lo ruota di $+90^\circ$ lasciando invariato il modulo`, [r`ne raddoppia il modulo`, r`lo ruota di $-90^\circ$`, r`ne cambia il segno`],
        r`$j=e^{j\pi/2}$; inoltre $j\cdot j=-1$ (rotazione di $180^\circ$) e $-j=e^{-j\pi/2}$.`],
      ["M", r`Qual è il fasore della sinusoide $-\hat A\cos(\omega t+\varphi)$?`,
        r`$\hat A\,e^{j(\varphi+\pi)}$`, [r`$\hat A\,e^{-j\varphi}$`, r`$-\hat A\,e^{-j\varphi}$`, r`$\hat A\,e^{j(\varphi+\pi/2)}$`],
        r`Cambiare segno equivale a sfasare di $180^\circ$.`],
      ["D", r`Qual è il fasore di $10\cos(\omega t+\pi/3)$ in forma cartesiana?`,
        r`$5+j8{,}66$`, [r`$8{,}66+j5$`, r`$10+j1{,}05$`, r`$5-j8{,}66$`],
        r`$10\cos60^\circ=5$, $10\sin60^\circ\approx8{,}66$.`],
      ["M", r`Noto il fasore $\underline X$ di una grandezza, come si torna alla funzione del tempo?`,
        r`$x(t)=|\underline X|\cos(\omega t+\arg\underline X)$`, [r`$x(t)=\mathrm{Re}(\underline X)\cos\omega t$`, r`$x(t)=|\underline X|\sin(\omega t)$`, r`$x(t)=\underline X\,e^{-j\omega t}$`],
        r`Modulo = ampiezza, argomento = fase iniziale.`],

      /* ---------- impedenze ---------- */
      ["F", r`Qual è l'impedenza di un induttore $L$ alla pulsazione $\omega$?`,
        r`$j\omega L$`, [r`$-j/(\omega L)$`, r`$\omega L$`, r`$1/(j\omega L)$`],
        r`$u=L\,di/dt\to\underline U=j\omega L\,\underline I$.`],
      ["F", r`Qual è l'impedenza di un condensatore $C$ alla pulsazione $\omega$?`,
        r`$-j/(\omega C)=1/(j\omega C)$`, [r`$j\omega C$`, r`$\omega C$`, r`$j/(\omega C)$`],
        r`$i=C\,du/dt\to\underline I=j\omega C\,\underline U$, quindi $\underline Z=1/(j\omega C)=-j/(\omega C)$.`],
      ["F", r`In un induttore ideale in regime sinusoidale, la corrente rispetto alla tensione è:`,
        r`in ritardo di $90^\circ$`, [r`in anticipo di $90^\circ$`, r`in fase`, r`in opposizione`],
        r`$\underline I=\underline U/(j\omega L)$: dividere per $j$ ritarda di $90^\circ$.`],
      ["F", r`In un condensatore ideale in regime sinusoidale, la corrente rispetto alla tensione è:`,
        r`in anticipo di $90^\circ$`, [r`in ritardo di $90^\circ$`, r`in fase`, r`in opposizione`],
        r`$\underline I=j\omega C\,\underline U$: moltiplicare per $j$ anticipa di $90^\circ$.`],
      ["F", r`In un resistore in regime sinusoidale, tensione e corrente sono:`,
        r`in fase`, [r`in quadratura`, r`in opposizione`, r`sfasate di $45^\circ$`],
        r`$\underline Z=R$ è reale: nessuno sfasamento.`],
      ["M", r`L'impedenza è definita come $\underline Z=\underline U/\underline I$. Che cosa rappresentano il suo modulo e il suo argomento?`,
        r`il rapporto tra le ampiezze di tensione e corrente, e lo sfasamento $\varphi_u-\varphi_i$`, [r`la potenza e l'energia`, r`la resistenza e la frequenza`, r`la tensione e la corrente`],
        r`$|\underline Z|=\hat U/\hat I$ e $\arg\underline Z=\varphi_u-\varphi_i$.`],
      ["M", r`Scritta l'impedenza come $\underline Z=R+jX$, quando il bipolo si dice induttivo?`,
        r`quando $X>0$: la corrente è in ritardo sulla tensione`, [r`quando $X<0$`, r`quando $R>X$`, r`quando $X=0$`],
        r`$R$ è la resistenza, $X$ la reattanza: positiva per carichi ohmico-induttivi, negativa per carichi ohmico-capacitivi.`],
      ["M", r`Come cambiano le reattanze di un induttore e di un condensatore se la frequenza raddoppia?`,
        r`quella induttiva raddoppia, quella capacitiva si dimezza (in modulo)`, [r`entrambe raddoppiano`, r`entrambe si dimezzano`, r`non cambiano: dipendono solo da $L$ e $C$`],
        r`$X_L=\omega L$ cresce con $\omega$; $|X_C|=1/(\omega C)$ diminuisce.`],
      ["M", r`A frequenza molto bassa e molto alta, come si comportano un induttore e un condensatore?`,
        r`a bassa frequenza $L\approx$ cortocircuito e $C\approx$ circuito aperto; ad alta frequenza il contrario`, [r`a bassa frequenza $L\approx$ aperto e $C\approx$ corto`, r`sempre come resistori`, r`sempre come cortocircuiti`],
        r`$\omega\to0$: $j\omega L\to0$, $1/(j\omega C)\to\infty$. Il caso $\omega=0$ è la continua.`],
      ["M", r`Qual è l'ammettenza di un condensatore $C$?`,
        r`$\underline Y=j\omega C$`, [r`$\underline Y=-j\omega C$`, r`$\underline Y=1/(\omega C)$`, r`$\underline Y=-j/(\omega C)$`],
        r`$\underline Y=1/\underline Z=j\omega C$.`],
      ["M", r`Qual è l'ammettenza di un induttore $L$?`,
        r`$\underline Y=-j/(\omega L)$`, [r`$\underline Y=j\omega L$`, r`$\underline Y=j/(\omega L)$`, r`$\underline Y=\omega L$`],
        r`$\underline Y=1/(j\omega L)=-j/(\omega L)$.`],
      ["F", r`In regime sinusoidale, come si combinano impedenze in serie e in parallelo?`,
        r`in serie si sommano le impedenze, in parallelo le ammettenze`, [r`in serie si sommano le ammettenze, in parallelo le impedenze`, r`si sommano sempre i moduli`, r`si moltiplicano sempre`],
        r`Esattamente come resistenze e conduttanze, ma con numeri complessi.`],
      ["M", r`Le leggi di Kirchhoff valgono anche per i fasori?`,
        r`sì: KCL e KVL valgono per i fasori di correnti e tensioni`, [r`no, solo per i valori efficaci`, r`solo la KCL`, r`solo se il circuito è resistivo`],
        r`Valgono istante per istante e la trasformazione in fasori è lineare: $\sum\underline I=0$, $\sum\underline U=0$.`],
      ["M", r`In un circuito RL serie, $\hat U_R=3\ \text{V}$ e $\hat U_L=4\ \text{V}$. Qual è l'ampiezza della tensione totale?`,
        r`$5\ \text{V}$`, [r`$7\ \text{V}$`, r`$1\ \text{V}$`, r`$12\ \text{V}$`],
        r`Le due tensioni sono in quadratura: si sommano come fasori, $\sqrt{3^2+4^2}=5\ \text{V}$. Sommare i moduli è un errore tipico.`],
      ["M", r`Come si calcola il rapporto tra due numeri complessi $\dfrac{a+jb}{c+jd}$ in forma cartesiana?`,
        r`moltiplicando numeratore e denominatore per il coniugato $c-jd$`, [r`dividendo separatamente le parti reali e immaginarie`, r`dividendo i moduli e sottraendo le parti reali`, r`moltiplicando per $j$`],
        r`Il denominatore diventa reale: $(c+jd)(c-jd)=c^2+d^2$. In forma polare si dividono i moduli e si sottraggono gli argomenti.`],
      ["M", r`Un generatore $\underline E$ alimenta l'impedenza $\underline Z$. Ampiezza e fase della corrente sono:`,
        r`$\hat I=\hat E/|\underline Z|$ e $\varphi_i=\varphi_E-\arg\underline Z$`, [r`$\hat I=\hat E\,|\underline Z|$ e $\varphi_i=\varphi_E+\arg\underline Z$`, r`$\hat I=\hat E/|\underline Z|$ e $\varphi_i=\varphi_E$`, r`$\hat I=\hat E/\mathrm{Re}(\underline Z)$ e $\varphi_i=\arg\underline Z$`],
        r`$\underline I=\underline E/\underline Z$: si dividono i moduli e si sottraggono gli argomenti.`],
      ["M", r`In un RC serie alimentato da una tensione sinusoidale, la corrente rispetto alla tensione del generatore è:`,
        r`in anticipo di un angolo tra $0^\circ$ e $90^\circ$`, [r`in ritardo di un angolo tra $0^\circ$ e $90^\circ$`, r`in anticipo di esattamente $90^\circ$`, r`in fase`],
        r`$\underline Z=R-j/(\omega C)$ ha argomento tra $-90^\circ$ e $0^\circ$: la corrente anticipa di $-\arg\underline Z$.`],
      ["D", r`Per un RL serie alimentato a pulsazione $\omega$, modulo e argomento dell'impedenza sono:`,
        r`$|\underline Z|=\sqrt{R^2+\omega^2L^2}$, $\arg\underline Z=\arctan(\omega L/R)$`, [r`$|\underline Z|=R+\omega L$, $\arg\underline Z=45^\circ$`, r`$|\underline Z|=\sqrt{R^2-\omega^2L^2}$, $\arg\underline Z=\arctan(R/\omega L)$`, r`$|\underline Z|=R\,\omega L$, $\arg\underline Z=90^\circ$`],
        r`$\underline Z=R+j\omega L$: modulo con Pitagora, argomento con l'arcotangente.`],
      ["M", r`Il partitore di tensione con due impedenze in serie si scrive:`,
        r`$\underline U_1=\underline U\dfrac{\underline Z_1}{\underline Z_1+\underline Z_2}$`, [r`$\hat U_1=\hat U\dfrac{|\underline Z_1|}{|\underline Z_1|+|\underline Z_2|}$`, r`$\underline U_1=\underline U\dfrac{\underline Z_2}{\underline Z_1+\underline Z_2}$`, r`$\underline U_1=\underline U\,\underline Z_1\,\underline Z_2$`],
        r`Come in continua, ma con le impedenze complesse: sommare i moduli al denominatore sarebbe sbagliato.`],

      /* ---------- risonanza ---------- */
      ["F", r`Qual è la pulsazione di risonanza di un circuito con $L$ e $C$?`,
        r`$\omega_0=\dfrac{1}{\sqrt{LC}}$`, [r`$\omega_0=\sqrt{LC}$`, r`$\omega_0=\dfrac{1}{LC}$`, r`$\omega_0=\dfrac{L}{C}$`],
        r`È la pulsazione per cui $\omega L=1/(\omega C)$: le due reattanze si compensano.`],
      ["M", r`In un RLC serie alla risonanza, l'impedenza e la corrente sono:`,
        r`$\underline Z=R$; corrente massima $\hat I=\hat E/R$, in fase con la tensione`, [r`$\underline Z=0$; corrente infinita`, r`$\underline Z$ massima; corrente minima`, r`$\underline Z=j\omega_0L$; corrente in ritardo`],
        r`Le reattanze di $L$ e $C$ si annullano: resta solo $R$, che è il valore minimo possibile di $|\underline Z|$.`],
      ["M", r`In un RLC parallelo alla risonanza, la corrente erogata dal generatore è:`,
        r`minima, in fase con la tensione`, [r`massima`, r`nulla anche con $R$ presente`, r`in quadratura con la tensione`],
        r`Le ammettenze di $L$ e $C$ si annullano: resta $\underline Y=1/R$, il valore minimo di $|\underline Y|$.`],
      ["D", r`Un RLC serie lavora a una frequenza inferiore a quella di risonanza. Come si comporta?`,
        r`da carico ohmico-capacitivo: la reattanza capacitiva prevale e la corrente anticipa`, [r`da carico ohmico-induttivo`, r`da puro resistore`, r`da circuito aperto`],
        r`Sotto $\omega_0$: $1/(\omega C)>\omega L$, quindi $X<0$. Sopra $\omega_0$ succede il contrario.`],
      ["D", r`In un RLC serie alla risonanza, come sono le tensioni su $L$ e su $C$?`,
        r`uguali in ampiezza e opposte in fase; possono essere molto maggiori della tensione del generatore`, [r`entrambe nulle`, r`entrambe uguali alla tensione del generatore`, r`in fase tra loro`],
        r`$\underline U_L+\underline U_C=0$, ma ciascuna vale $\omega_0L\,\hat I$: con $R$ piccola si hanno forti sovratensioni sui singoli componenti.`],
      ["D", r`Un induttore ideale e un condensatore ideale sono in parallelo e alimentati alla loro pulsazione di risonanza. L'impedenza del parallelo è:`,
        r`infinita: il parallelo si comporta come un circuito aperto`, [r`nulla`, r`pari a $\omega_0L$`, r`pari a $\sqrt{L/C}$ e reale`],
        r`$\underline Y=j\omega_0C-j/(\omega_0L)=0$: nessuna corrente dal generatore, anche se in $L$ e $C$ circola corrente.`],

      /* ---------- filtri ---------- */
      ["M", r`In un circuito RC serie, prendendo l'uscita ai capi del condensatore si ottiene un filtro:`,
        r`passa-basso`, [r`passa-alto`, r`passa-banda`, r`che non filtra`],
        r`A bassa frequenza $C$ è quasi aperto e ha tutta la tensione; ad alta frequenza è quasi un corto e l'uscita si annulla.`],
      ["M", r`In un circuito RC serie, prendendo l'uscita ai capi del resistore si ottiene un filtro:`,
        r`passa-alto`, [r`passa-basso`, r`passa-banda`, r`elimina-banda`],
        r`Ad alta frequenza $C$ conduce e la tensione cade tutta su $R$; a bassa frequenza la corrente è quasi nulla.`],
      ["M", r`Per un filtro RC, quanto vale il modulo della funzione di trasferimento alla pulsazione $\omega_1=1/(RC)$?`,
        r`$1/\sqrt2\approx0{,}707$`, [r`$0{,}5$`, r`$1$`, r`$0{,}63$`],
        r`A $\omega_1$ le ampiezze di $\hat U_R$ e $\hat U_C$ sono uguali: ciascuna vale $\hat U/\sqrt2$.`],
      ["D", r`La funzione di trasferimento del passa-basso RC è $H(j\omega)=\dfrac{1}{1+j\omega RC}$. Quanto vale la sua fase a $\omega=1/RC$?`,
        r`$-45^\circ$`, [r`$-90^\circ$`, r`$+45^\circ$`, r`$0^\circ$`],
        r`$H=1/(1+j)$: argomento $-\arctan1=-45^\circ$. Per $\omega\to\infty$ tende a $-90^\circ$.`],
      ["D", r`Qual è la funzione di trasferimento del passa-alto RC (uscita sul resistore)?`,
        r`$H(j\omega)=\dfrac{j\omega RC}{1+j\omega RC}$`, [r`$H(j\omega)=\dfrac{1}{1+j\omega RC}$`, r`$H(j\omega)=\dfrac{1}{j\omega RC}$`, r`$H(j\omega)=1+j\omega RC$`],
        r`Partitore: $\dfrac{R}{R+1/(j\omega C)}=\dfrac{j\omega RC}{1+j\omega RC}$.`],
      ["M", r`Che cosa fa un condensatore, in modo intuitivo, a bassa e ad alta frequenza?`,
        r`a bassa frequenza blocca la corrente, ad alta frequenza la lascia passare`, [r`a bassa frequenza la lascia passare, ad alta la blocca`, r`blocca sempre la corrente`, r`la lascia sempre passare`],
        r`$|\underline Z_C|=1/(\omega C)$ è grande a bassa frequenza e piccola ad alta frequenza.`],

      /* ---------- Thevenin e metodo ---------- */
      ["M", r`Come si costruisce l'equivalente di Thevenin di un circuito in regime sinusoidale?`,
        r`$\underline E_{eq}$ è il fasore della tensione a vuoto, $\underline Z_{eq}$ l'impedenza vista con i generatori spenti`, [r`$\underline E_{eq}$ è la tensione efficace, $\underline Z_{eq}$ la resistenza in continua`, r`non esiste in alternata`, r`$\underline E_{eq}$ è la corrente di corto, $\underline Z_{eq}$ la reattanza totale`],
        r`Tutto come in continua, ma con fasori e impedenze.`],
      ["M", r`Qual è l'ordine corretto dei passi per risolvere un circuito in regime sinusoidale?`,
        r`fasori dei generatori, impedenze di $L$ e $C$, soluzione con i complessi, ritorno nel dominio del tempo`, [r`soluzione con i complessi, impedenze, fasori, ritorno nel tempo`, r`equazione differenziale, fasori, impedenze`, r`valori efficaci, somma dei moduli, ritorno nel tempo`],
        r`(1) generatori come fasori (se in seno, passa a coseno); (2) $L\to j\omega L$, $C\to-j/(\omega C)$; (3) risolvi come un circuito resistivo; (4) $x(t)=|X|\cos(\omega t+\arg X)$.`],
      ["F", r`In quale unità si misura l'impedenza?`,
        r`in ohm`, [r`in siemens`, r`in henry`, r`in farad`],
        r`È un rapporto tensione/corrente. L'ammettenza si misura in siemens.`],
      ["M", r`Un errore frequente nel calcolo con le impedenze è:`,
        r`sommare i moduli delle impedenze in serie invece dei numeri complessi`, [r`moltiplicare per $j\omega$ quando si deriva`, r`usare la KCL ai nodi`, r`scrivere i generatori come fasori`],
        r`$|\underline Z_1+\underline Z_2|\neq|\underline Z_1|+|\underline Z_2|$ in generale: si sommano parte reale e immaginaria, poi si fa il modulo.`],
      ["M", r`Ricavata la corrente $\underline I$ con valori di picco, che cosa cambia se si vogliono i valori efficaci?`,
        r`si divide il modulo per $\sqrt2$; la fase resta la stessa`, [r`si moltiplica il modulo per $\sqrt2$`, r`si cambia la fase di $45^\circ$`, r`si prende la parte reale`],
        r`Efficace = picco$/\sqrt2$. Si può anche lavorare dall'inizio con fasori "efficaci": l'importante è non mescolare le due convenzioni.`],

      /* ---------- GENERATE ---------- */
      () => { const f = pick([50, 60, 100, 400, 1000]);
        const m = G.mc(2 * PI * f, [f / (2 * PI), PI * f, 1 / f, 2 * f], RS);
        return ["F", r`Qual è la pulsazione di una sinusoide a $${f}\ \text{Hz}$?`, m.good, m.bad, r`$\omega=2\pi f=2\pi\cdot${f}=${n(2 * PI * f)}\ \text{rad/s}$.`]; },
      () => { const w = pick([314, 628, 1000, 2000, 6280]);
        const m = G.mc(w / (2 * PI), [w * 2 * PI, w / PI, 1 / w, w / 2], HZ);
        return ["F", r`Una sinusoide ha pulsazione $${w}\ \text{rad/s}$. Qual è la sua frequenza?`, m.good, m.bad, r`$f=\omega/(2\pi)=${n(w / (2 * PI))}\ \text{Hz}$.`]; },
      () => { const f = pick([25, 50, 60, 200, 400, 1000]);
        const m = G.mc(1000 / f, [f / 1000, 2000 / f, 1000 / (2 * PI * f), 500 / f], MS);
        return ["F", r`Qual è il periodo di una sinusoide a $${f}\ \text{Hz}$?`, m.good, m.bad, r`$T=1/f=${n(1 / f)}\ \text{s}=${n(1000 / f)}\ \text{ms}$.`]; },
      () => { const a = pick([10, 20, 100, 141, 311, 325, 566]);
        const m = G.mc(a / Math.SQRT2, [a * Math.SQRT2, a / 2, a * 2 / PI, a / 3], V);
        return ["F", r`Una tensione sinusoidale ha ampiezza $${a}\ \text{V}$. Qual è il suo valore efficace?`, m.good, m.bad, r`$U_{eff}=\hat U/\sqrt2=${n(a / Math.SQRT2)}\ \text{V}$.`]; },
      () => { const e = pick([5, 10, 24, 110, 230, 400]);
        const m = G.mc(e * Math.SQRT2, [e / Math.SQRT2, e * 2, e, e * PI / 2], V);
        return ["F", r`Una tensione sinusoidale ha valore efficace $${e}\ \text{V}$. Qual è la sua ampiezza?`, m.good, m.bad, r`$\hat U=\sqrt2\,U_{eff}=${n(e * Math.SQRT2)}\ \text{V}$.`]; },
      () => { const a = pick([2, 4, 5, 10, 20]), ph = pick([30, 45, 60, -30, -60, 120]);
        const re = a * Math.cos(rad(ph)), im = a * Math.sin(rad(ph));
        const c = (x, y) => "$" + n(x) + (y < 0 ? "-" : "+") + "j" + n(Math.abs(y)) + "$";
        const good = c(re, im); const bad = [c(im, re), c(re, -im), c(a, ph * PI / 180)].filter((s, i, arr) => s !== good && arr.indexOf(s) === i);
        for (let k = 2; bad.length < 3; k++) { const s2 = c(re * k, im * k); if (!bad.includes(s2)) bad.push(s2); }
        return ["M", r`Qual è il fasore di $${a}\cos(\omega t${ph < 0 ? "-" : "+"}${Math.abs(ph)}^\circ)$ in forma cartesiana?`, good, bad.slice(0, 3),
          r`$${a}\cos(${ph}^\circ)=${n(re)}$, $${a}\sin(${ph}^\circ)=${n(im)}$.`]; },
      () => { const x = pick([3, 5, 6, 8, 12, 1]), y = pick([4, 12, 8, 6, 5, 1]) * pick([1, -1]);
        const mod = hyp(x, y), ph = deg(Math.atan2(y, x));
        const c = (m2, p) => "$" + n(m2) + r`\ \angle\ ` + n(p, 3) + r`^\circ$`;
        const good = c(mod, ph); const bad = [c(Math.abs(x) + Math.abs(y), ph), c(mod, deg(Math.atan2(x, y))), c(mod * mod, ph)].filter((s, i, arr) => s !== good && arr.indexOf(s) === i);
        for (let k = 2; bad.length < 3; k++) { const s2 = c(mod * k, ph); if (!bad.includes(s2)) bad.push(s2); }
        return ["M", r`Qual è la forma polare (modulo e argomento) del numero complesso $${x}${y < 0 ? "-" : "+"}j${Math.abs(y)}$?`, good, bad.slice(0, 3),
          r`Modulo $\sqrt{${x * x}+${y * y}}=${n(mod)}$; argomento $\arctan(${y}/${x})=${n(ph)}^\circ$.`]; },
      () => { const f = pick([50, 60, 100, 1000]), l = pick([10, 20, 50, 100, 200]); const x = 2 * PI * f * l / 1000;
        const m = G.mc(x, [1 / x, x / (2 * PI), f * l / 1000, x * 1000], O);
        return ["F", r`Qual è la reattanza di un induttore da $${l}\ \text{mH}$ a $${f}\ \text{Hz}$?`, m.good, m.bad, r`$X_L=\omega L=2\pi\cdot${f}\cdot${n(l / 1000)}=${n(x)}\ \Omega$.`]; },
      () => { const f = pick([50, 60, 100, 1000]), c = pick([1, 10, 22, 47, 100]); const x = 1 / (2 * PI * f * c * 1e-6);
        const m = G.mc(x, [2 * PI * f * c * 1e-6, x / (2 * PI), x * 2 * PI, x / 1000], O);
        return ["F", r`Qual è il modulo della reattanza di un condensatore da $${c}\ \mu\text{F}$ a $${f}\ \text{Hz}$?`, m.good, m.bad, r`$|X_C|=\dfrac{1}{\omega C}=\dfrac{1}{2\pi\cdot${f}\cdot${n(c * 1e-6)}}=${n(x)}\ \Omega$.`]; },
      () => { const R = pick([3, 6, 8, 10, 30, 40]), X = pick([4, 8, 6, 10, 40, 30]); const z = hyp(R, X);
        const m = G.mc(z, [R + X, Math.abs(R - X) || R / 2, R * X / (R + X), z * z], O);
        return ["F", r`Un resistore da $${R}\ \Omega$ è in serie a una reattanza induttiva da $${X}\ \Omega$. Qual è il modulo dell'impedenza?`, m.good, m.bad, r`$|\underline Z|=\sqrt{R^2+X^2}=\sqrt{${R * R}+${X * X}}=${n(z)}\ \Omega$.`]; },
      () => { const R = pick([10, 20, 50, 100]), X = pick([10, 20, 50, 100, 173]); const ph = -deg(Math.atan(X / R));
        const m = G.mc(ph, [-ph, deg(Math.atan(R / X)), -90, ph / 2], DEG);
        return ["M", r`Un RC serie ha $R=${R}\ \Omega$ e $|X_C|=${X}\ \Omega$. Qual è l'argomento dell'impedenza?`, m.good, m.bad,
          r`$\underline Z=${R}-j${X}$: $\arg\underline Z=-\arctan(${X}/${R})=${n(ph)}^\circ$. La corrente anticipa la tensione di $${n(-ph)}^\circ$.`]; },
      () => { const w = pick([100, 314, 1000]), l = pick([0.05, 0.1, 0.2, 0.5]), c = pick([20, 50, 100, 200]), R = pick([5, 10, 20]); const xl = w * l, xc = 1 / (w * c * 1e-6); const x = xl - xc;
        const m = G.mc(x, [xl + xc, -x, xl, x * 2], O);
        return ["M", r`Un RLC serie ha $R=${R}\ \Omega$, $L=${n(l * 1000)}\ \text{mH}$, $C=${c}\ \mu\text{F}$, alimentato a $\omega=${w}\ \text{rad/s}$. Quanto vale la reattanza totale $X$?`, m.good, m.bad,
          r`$X=\omega L-\dfrac1{\omega C}=${n(xl)}-${n(xc)}=${n(x)}\ \Omega$ (${x > 0 ? "induttivo" : "capacitivo"}).`]; },
      () => { const e = pick([10, 20, 50, 100, 230]), R = pick([3, 6, 8, 30]), X = pick([4, 8, 6, 40]); const i = e / hyp(R, X);
        const m = G.mc(i, [e / (R + X), e / R, e / X, e * hyp(R, X) / 100], A);
        return ["M", r`Una tensione di ampiezza $${e}\ \text{V}$ alimenta l'impedenza $\underline Z=${R}+j${X}\ \Omega$. Qual è l'ampiezza della corrente?`, m.good, m.bad,
          r`$\hat I=\hat E/|\underline Z|=${e}/${n(hyp(R, X))}=${n(i)}\ \text{A}$.`]; },
      () => { const pe = pick([0, 30, 45, 60]), R = pick([10, 20, 50]), X = pick([10, 20, 50, 87]) * pick([1, -1]); const pz = deg(Math.atan2(X, R)); const pi2 = pe - pz;
        const m = G.mc(pi2, [pe + pz, pz, -pi2, pe], DEG);
        return ["M", r`Un generatore con fase $${pe}^\circ$ alimenta $\underline Z=${R}${X < 0 ? "-" : "+"}j${Math.abs(X)}\ \Omega$. Qual è la fase della corrente?`, m.good, m.bad,
          r`$\arg\underline Z=\arctan(${X}/${R})=${n(pz)}^\circ$; $\varphi_i=\varphi_E-\arg\underline Z=${n(pi2)}^\circ$.`]; },
      () => { const l = pick([1, 10, 100]), c = pick([1, 10, 100]); const w0 = 1 / Math.sqrt(l * 1e-3 * c * 1e-6);
        const m = G.mc(w0, [1 / (l * 1e-3 * c * 1e-6), Math.sqrt(l * 1e-3 * c * 1e-6), w0 / (2 * PI), w0 * 2 * PI], RS);
        return ["M", r`Qual è la pulsazione di risonanza di $L=${l}\ \text{mH}$ e $C=${c}\ \mu\text{F}$?`, m.good, m.bad,
          r`$\omega_0=1/\sqrt{LC}=1/\sqrt{${n(l * 1e-3)}\cdot${n(c * 1e-6)}}=${n(w0)}\ \text{rad/s}$.`]; },
      () => { const l = pick([1, 10, 100]), c = pick([1, 10, 100]); const f0 = 1 / (2 * PI * Math.sqrt(l * 1e-3 * c * 1e-6));
        const m = G.mc(f0, [f0 * 2 * PI, f0 * 2 * PI * 2 * PI, 1 / (l * 1e-3 * c * 1e-6), f0 / 2], HZ);
        return ["M", r`Qual è la frequenza di risonanza di $L=${l}\ \text{mH}$ e $C=${c}\ \mu\text{F}$?`, m.good, m.bad,
          r`$f_0=\dfrac{1}{2\pi\sqrt{LC}}=${n(f0)}\ \text{Hz}$ (attenzione a non confondere $f_0$ con $\omega_0=${n(2 * PI * f0)}\ \text{rad/s}$).`]; },
      () => { const e = pick([10, 20, 50, 100]), R = pick([5, 10, 20, 50]);
        const m = G.mc(e / R, [0, e / R / 2, e * R, e / R * Math.SQRT2], A);
        return ["M", r`Un RLC serie con $R=${R}\ \Omega$ è alimentato alla risonanza da una tensione di ampiezza $${e}\ \text{V}$. Qual è l'ampiezza della corrente?`, m.good, m.bad,
          r`A risonanza $\underline Z=R$: $\hat I=${e}/${R}=${n(e / R)}\ \text{A}$, in fase con la tensione.`]; },
      () => { const e = pick([10, 20]), R = pick([5, 10]), l = pick([0.1, 0.2, 0.5]), c = pick([10, 20, 50]); const w0 = 1 / Math.sqrt(l * c * 1e-6); const i = e / R; const ul = w0 * l * i;
        const m = G.mc(ul, [e, 0, e / 2, ul / 2], V);
        return ["D", r`RLC serie: $R=${R}\ \Omega$, $L=${n(l * 1000)}\ \text{mH}$, $C=${c}\ \mu\text{F}$, alimentato alla risonanza da $${e}\ \text{V}$ di ampiezza. Qual è l'ampiezza della tensione sull'induttore?`, m.good, m.bad,
          r`$\omega_0=${n(w0)}\ \text{rad/s}$, $\hat I=${n(i)}\ \text{A}$; $\hat U_L=\omega_0L\,\hat I=${n(ul)}\ \text{V}$, ${ul > e ? "più della tensione del generatore" : "uguale e opposta a quella del condensatore"}.`]; },
      () => { const R = pick([1, 2, 4.7, 10]), c = pick([10, 22, 47, 100]); const f1 = 1 / (2 * PI * R * 1e3 * c * 1e-9);
        const m = G.mc(f1, [f1 * 2 * PI, 1 / (R * 1e3 * c * 1e-9), f1 / 1000, f1 * 1000], HZ);
        return ["M", r`Un filtro RC ha $R=${n(R)}\ \text{k}\Omega$ e $C=${c}\ \text{nF}$. Qual è la frequenza di taglio $f_1=1/(2\pi RC)$?`, m.good, m.bad,
          r`$RC=${n(R * 1e3 * c * 1e-9)}\ \text{s}$; $f_1=${n(f1)}\ \text{Hz}$.`]; },
      () => { const k = pick([0.5, 2, 3, 10]); const h = 1 / Math.sqrt(1 + k * k);
        const fmt = (x) => "$" + n(x) + "$";
        const m = G.mc(h, [1 / (1 + k), 1 / k > 1 ? 0.9 : 1 / k, Math.sqrt(1 + k * k), 0.707], fmt);
        return ["D", r`Un passa-basso RC lavora a $\omega=${n(k)}\,\omega_1$. Quanto vale $|H|=\hat U_C/\hat U$?`, m.good, m.bad,
          r`$|H|=\dfrac{1}{\sqrt{1+(\omega/\omega_1)^2}}=\dfrac{1}{\sqrt{1+${n(k * k)}}}=${n(h)}$.`]; },
      () => { const k = pick([0.5, 2, 3, 10]); const h = k / Math.sqrt(1 + k * k);
        const fmt = (x) => "$" + n(x) + "$";
        const m = G.mc(h, [1 / Math.sqrt(1 + k * k), k / (1 + k), 0.707, 1], fmt);
        return ["D", r`Un passa-alto RC (uscita sul resistore) lavora a $\omega=${n(k)}\,\omega_1$. Quanto vale $|H|=\hat U_R/\hat U$?`, m.good, m.bad,
          r`$|H|=\dfrac{\omega RC}{\sqrt{1+(\omega RC)^2}}=\dfrac{${n(k)}}{\sqrt{1+${n(k * k)}}}=${n(h)}$.`]; },
      () => { const k = pick([0.5, 1, 2, 3, 10]); const ph = -deg(Math.atan(k));
        const m = G.mc(ph, [-ph, -90, -45 === ph ? -30 : -45, ph / 2], DEG);
        return ["D", r`Che sfasamento introduce un passa-basso RC (uscita su $C$ rispetto all'ingresso) a $\omega=${n(k)}\,\omega_1$?`, m.good, m.bad,
          r`$\arg H=-\arctan(\omega/\omega_1)=-\arctan(${n(k)})=${n(ph)}^\circ$: l'uscita è in ritardo.`]; },
      () => { const a = pick([3, 5, 6, 8]), b = pick([4, 12, 8, 6]); const s = hyp(a, b);
        const m = G.mc(s, [a + b, Math.abs(a - b) || 1.5, (a + b) / 2, s * s], V);
        return ["M", r`Quanto vale l'ampiezza della somma $${a}\cos\omega t+${b}\sin\omega t$ (in volt)?`, m.good, m.bad,
          r`Fasori: $${a}$ e $-j${b}$ (il seno ritarda di $90^\circ$). Somma $${a}-j${b}$, modulo $\sqrt{${a * a}+${b * b}}=${n(s)}\ \text{V}$.`]; },
      () => { const a = pick([2, 5, 10]), w = pick([100, 314, 1000]);
        const m = G.mc(a * w, [a / w, a, a * w * w, w], F(r`\text{V/s}`));
        return ["F", r`Una tensione vale $${a}\cos(${w}\,t)\ \text{V}$ ($t$ in secondi). Qual è l'ampiezza della sua derivata?`, m.good, m.bad,
          r`La derivata ha ampiezza $\omega\hat A=${w}\cdot${a}=${a * w}$ e fase anticipata di $90^\circ$.`]; },
      () => { const ph = pick([0, 30, 45, -20, 90]);
        const m = G.mc(ph - 90, [ph + 90, -ph, ph, ph + 180], DEG);
        return ["F", r`Il generatore vale $e(t)=10\sin(\omega t${ph < 0 ? "-" : "+"}${Math.abs(ph)}^\circ)$. Qual è la fase del suo fasore, scritto rispetto al coseno?`, m.good, m.bad,
          r`$\sin x=\cos(x-90^\circ)$: fase $${ph}^\circ-90^\circ=${ph - 90}^\circ$.`]; },
      () => { const l = pick([10, 50, 100]), f1 = pick([50, 100]), k = pick([2, 3, 4, 10]); const x = 2 * PI * f1 * k * l / 1000;
        const m = G.mc(x, [x / k / k, x / k, x * k, 2 * PI * f1 * l / 1000 / k], O);
        return ["M", r`Un induttore da $${l}\ \text{mH}$ ha reattanza $${n(2 * PI * f1 * l / 1000)}\ \Omega$ a $${f1}\ \text{Hz}$. Quanto vale a $${f1 * k}\ \text{Hz}$?`, m.good, m.bad,
          r`$X_L\propto f$: moltiplicata per $${k}$, cioè $${n(x)}\ \Omega$.`]; },
      () => { const c = pick([10, 47, 100]), f1 = pick([50, 100]), k = pick([2, 4, 5, 10]); const x0 = 1 / (2 * PI * f1 * c * 1e-6); const x = x0 / k;
        const m = G.mc(x, [x0 * k, x0, x0 / k / k, x0 * k * k], O);
        return ["M", r`Un condensatore da $${c}\ \mu\text{F}$ ha $|X_C|=${n(x0)}\ \Omega$ a $${f1}\ \text{Hz}$. Quanto vale a $${f1 * k}\ \text{Hz}$?`, m.good, m.bad,
          r`$|X_C|\propto1/f$: divisa per $${k}$, cioè $${n(x)}\ \Omega$.`]; },
      () => { const e = pick([10, 20, 50, 100]), R = pick([3, 6, 30]), X = pick([4, 8, 40]); const ul = e * X / hyp(R, X);
        const m = G.mc(ul, [e * X / (R + X), e, e - e * R / hyp(R, X), e * R / hyp(R, X)], V);
        return ["D", r`Una tensione di ampiezza $${e}\ \text{V}$ alimenta $R=${R}\ \Omega$ in serie a un induttore con $X_L=${X}\ \Omega$. Qual è l'ampiezza della tensione sull'induttore?`, m.good, m.bad,
          r`$\hat I=${e}/${n(hyp(R, X))}=${n(e / hyp(R, X))}\ \text{A}$; $\hat U_L=X_L\hat I=${n(ul)}\ \text{V}$. Non vale il partitore con i moduli sommati.`]; },
      () => { const uu = pick([10, 50, 100, 230, 325]), i = pick([0.5, 1, 2, 5, 10]);
        const m = G.mc(uu / i, [uu * i, i / uu, uu / i / Math.SQRT2, uu / i * Math.SQRT2], O);
        return ["F", r`Un bipolo in regime sinusoidale ha tensione di ampiezza $${uu}\ \text{V}$ e corrente di ampiezza $${n(i)}\ \text{A}$. Quanto vale $|\underline Z|$?`, m.good, m.bad,
          r`$|\underline Z|=\hat U/\hat I=${n(uu / i)}\ \Omega$ (lo stesso rapporto vale con i valori efficaci).`]; },
      () => { const f = pick([50, 100, 1000]), dt = pick([1, 2, 2.5, 5]); const T = 1000 / f; if (dt >= T) return ["M", r`Due sinusoidi a $50\ \text{Hz}$ raggiungono il massimo a $2{,}5\ \text{ms}$ di distanza. Di quanto sono sfasate?`, r`$45^\circ$`, [r`$90^\circ$`, r`$22{,}5^\circ$`, r`$2{,}5^\circ$`], r`$T=20\ \text{ms}$; $\Delta\varphi=360^\circ\cdot2{,}5/20=45^\circ$.`];
        const ph = 360 * dt / T;
        const m = G.mc(ph, [ph / 2, ph * 2, dt, 360 / dt], DEG);
        return ["M", r`Due sinusoidi a $${f}\ \text{Hz}$ raggiungono il massimo a $${n(dt)}\ \text{ms}$ di distanza. Di quanto sono sfasate?`, m.good, m.bad,
          r`$T=${n(T)}\ \text{ms}$; $\Delta\varphi=360^\circ\cdot\dfrac{\Delta t}{T}=${n(ph)}^\circ$.`]; },
      () => { const uu = pick([10, 100, 325]), f = pick([50, 1000]), c = pick([1, 10, 100]); const i = 2 * PI * f * c * 1e-6 * uu;
        const m = G.mc(i, [uu / (2 * PI * f * c * 1e-6), c * 1e-6 * uu, i / (2 * PI), i * 1000], A);
        return ["M", r`Un condensatore da $${c}\ \mu\text{F}$ è sottoposto a una tensione di ampiezza $${uu}\ \text{V}$ a $${f}\ \text{Hz}$. Qual è l'ampiezza della corrente?`, m.good, m.bad,
          r`$\hat I=\omega C\hat U=2\pi\cdot${f}\cdot${n(c * 1e-6)}\cdot${uu}=${n(i)}\ \text{A}$, in anticipo di $90^\circ$.`]; },
      () => { const uu = pick([10, 100, 325]), f = pick([50, 1000]), l = pick([10, 100, 500]); const i = uu / (2 * PI * f * l / 1000);
        const m = G.mc(i, [uu * 2 * PI * f * l / 1000, uu / (l / 1000), i * 2 * PI, i / 1000], A);
        return ["M", r`Un induttore da $${l}\ \text{mH}$ è sottoposto a una tensione di ampiezza $${uu}\ \text{V}$ a $${f}\ \text{Hz}$. Qual è l'ampiezza della corrente?`, m.good, m.bad,
          r`$\hat I=\dfrac{\hat U}{\omega L}=\dfrac{${uu}}{${n(2 * PI * f * l / 1000)}}=${n(i)}\ \text{A}$, in ritardo di $90^\circ$.`]; },
      () => { const R = pick([3, 6, 8, 10]), X = pick([4, 8, 6, 10]) * pick([1, -1]); const d = R * R + X * X; const g = R / d * 1000, b = -X / d * 1000;
        const c = (x, y) => "$" + n(x) + (y < 0 ? "-" : "+") + "j" + n(Math.abs(y)) + r`\ \text{mS}$`;
        const good = c(g, b); const bad = [c(1000 / R, -1000 / X), c(g, -b), c(b, g)].filter((s, i, arr) => s !== good && arr.indexOf(s) === i);
        for (let k = 2; bad.length < 3; k++) { const s2 = c(g * k, b * k); if (!bad.includes(s2)) bad.push(s2); }
        return ["D", r`Qual è l'ammettenza $\underline Y=1/\underline Z$ dell'impedenza $\underline Z=${R}${X < 0 ? "-" : "+"}j${Math.abs(X)}\ \Omega$?`, good, bad.slice(0, 3),
          r`$\underline Y=\dfrac{R-jX}{R^2+X^2}=\dfrac{${R}${X < 0 ? "+" : "-"}j${Math.abs(X)}}{${d}}\ \text{S}$. Attenzione: la conduttanza non è $1/R$ se c'è anche reattanza.`]; },
      () => { const R = pick([10, 20, 50]), xc = pick([10, 20, 50]); const y = Math.sqrt(1 / (R * R) + 1 / (xc * xc)) * 1000;
        const m = G.mc(y, [(1 / R + 1 / xc) * 1000, 1000 / hyp(R, xc), 1000 / (R + xc), y * 2], MS2);
        return ["M", r`Un resistore da $${R}\ \Omega$ è in parallelo a un condensatore con $|X_C|=${xc}\ \Omega$. Qual è il modulo dell'ammettenza?`, m.good, m.bad,
          r`$\underline Y=\tfrac1{${R}}+j\tfrac1{${xc}}$: $|\underline Y|=\sqrt{(1/${R})^2+(1/${xc})^2}=${n(y)}\ \text{mS}$.`]; },
      () => { const a = pick([3, 6, 8]), b = pick([4, 8, 6]), c = pick([1, 3, 5]), d = pick([1, 4, 12]); const q = hyp(a, b) / hyp(c, d);
        const fmt = (x) => "$" + n(x) + "$";
        const m = G.mc(q, [(a + b) / (c + d), hyp(a, b) * hyp(c, d), a / c, q * q], fmt);
        return ["M", r`Quanto vale il modulo del rapporto $\dfrac{${a}+j${b}}{${c}+j${d}}$?`, m.good, m.bad,
          r`Il modulo di un rapporto è il rapporto dei moduli: $\dfrac{${n(hyp(a, b))}}{${n(hyp(c, d))}}=${n(q)}$.`]; },
      () => { const R = pick([10, 20, 40]), x = pick([10, 20, 40, 69]) * pick([1, -1]); const ph = -deg(Math.atan2(x, R));
        const m = G.mc(ph, [-ph, deg(Math.atan2(R, x)), 0, 90], DEG);
        return ["M", r`Un RLC serie ha $R=${R}\ \Omega$ e reattanza totale $X=${x}\ \Omega$. Di quanti gradi la corrente è sfasata rispetto alla tensione ($\varphi_i-\varphi_u$)?`, m.good, m.bad,
          r`$\varphi_i-\varphi_u=-\arg\underline Z=-\arctan(${x}/${R})=${n(ph)}^\circ$: ${x > 0 ? "corrente in ritardo (carico induttivo)" : "corrente in anticipo (carico capacitivo)"}.`]; },
      () => { const w = pick([314, 1000]), l = pick([0.1, 0.2, 0.5]); const c = 1 / (w * w * l) * 1e6;
        const m = G.mc(c, [1 / (w * l) * 1e6, c * 1000, c / 1000, w * w * l], F(r`\mu\text{F}`));
        return ["D", r`Quale capacità bisogna mettere in serie a un induttore da $${n(l * 1000)}\ \text{mH}$ perché il circuito risuoni a $\omega=${w}\ \text{rad/s}$?`, m.good, m.bad,
          r`$\omega_0^2LC=1\Rightarrow C=\dfrac{1}{\omega^2L}=\dfrac{1}{${w}^2\cdot${n(l)}}=${n(c)}\ \mu\text{F}$.`]; },
    ];
  })()
});
