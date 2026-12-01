(() => {
  // Helper locali
  const U = (unit) => (x) => "$" + G.u(x, unit) + "$";
  const DEG = (sig = 3) => (x) => "$" + G.n(x, sig) + r`^\circ$`;
  const asd = (x) => Math.asin(x) * 180 / Math.PI;
  const acd = (x) => Math.acos(x) * 180 / Math.PI;
  const atd = (x) => Math.atan(x) * 180 / Math.PI;
  const IO = (x) => "$" + (x === 1 ? "" : G.n(x)) + "I_0$";
  const far = (t, arr) => { const seen = new Set(); return arr.filter((v) => { if (!isFinite(v) || Math.abs(v - t) < 1.5) return false; const k = G.n(v); if (seen.has(k)) return false; seen.add(k); return true; }); };
  const farRel = (t, arr) => arr.filter((v) => Math.abs(v - t) / t >= 0.05);
  const h = 6.63e-34, c = 3e8, e = 1.6e-19;

  registerTopic("ottica", {
    name: "Ottica ondulatoria",
    blurb: "Dualismo onda-corpuscolo, Huygens, rifrazione, interferenza, lamine sottili, diffrazione, reticoli",
    questions: [
      // ---------------- Dualismo onda-corpuscolo ----------------
      ["F", r`Quale fenomeno mette in evidenza la natura corpuscolare della luce?`,
        r`L'effetto fotoelettrico`, [r`L'esperimento di Young con due fenditure`, r`La diffrazione da una fenditura singola`, r`La legge di Snell`],
        r`Nell'effetto fotoelettrico l'energia viene ceduta agli elettroni in quanti (fotoni). Interferenza e diffrazione mostrano invece il comportamento ondulatorio.`],
      ["F", r`L'energia di un fotone di frequenza $\nu$ è:`,
        r`$h\nu$`, [r`$h/\nu$`, r`$h\nu/c$`, r`$\nu/h$`],
        r`$U=h\nu$, con $h$ costante di Planck. La grandezza $h\nu/c$ è invece la quantità di moto del fotone.`],
      ["F", r`Quali sono massa e velocità di un fotone?`,
        r`Massa nulla e velocità $c$ in qualunque sistema di riferimento`,
        [r`Massa nulla e velocità $c$ solo nel vuoto in quiete rispetto alla sorgente`, r`Massa piccola ma non nulla e velocità $c$`, r`Massa nulla e velocità dipendente dall'energia`],
        r`I fotoni hanno massa nulla e si muovono a $c$ in ogni sistema di riferimento; la quantità di moto è $p=U/c$.`],
      ["M", r`Una lastra metallica è illuminata con luce monocromatica di frequenza inferiore alla soglia fotoelettrica. Aumentando molto l'intensità del fascio:`,
        r`non vengono comunque emessi elettroni`, [r`vengono emessi elettroni con energia cinetica bassa`, r`gli elettroni vengono emessi dopo un certo ritardo`, r`vengono emessi elettroni solo se la lastra è carica`],
        r`Ogni elettrone assorbe un solo fotone: se $h\nu<W$ nessun fotone ha energia sufficiente, e più fotoni (più intensità) non cambiano la situazione.`],
      ["F", r`Un fotone ha lunghezza d'onda $\lambda$. Se la lunghezza d'onda si dimezza, la quantità di moto del fotone:`,
        r`raddoppia`, [r`si dimezza`, r`quadruplica`, r`resta invariata`],
        r`$p=U/c=h\nu/c=h/\lambda$: la quantità di moto è inversamente proporzionale a $\lambda$.`],
      ["D", r`Nell'effetto fotoelettrico con $\nu>\nu_0$ l'energia cinetica massima degli elettroni è $K=h\nu-W$. Se la frequenza raddoppia, $K$:`,
        r`più che raddoppia`, [r`raddoppia esattamente`, r`aumenta ma meno del doppio`, r`resta invariata`],
        r`Con la nuova frequenza $K'=2h\nu-W=2K+W>2K$, perché $W>0$: la relazione non è di proporzionalità diretta.`],
      ["M", r`Un fotone ha lunghezza d'onda $\lambda=500\ \text{nm}$. La sua energia vale circa (usando $h=6{,}63\cdot10^{-34}\ \text{J}\cdot\text{s}$ e $c=3\cdot10^8\ \text{m/s}$):`,
        r`$2{,}49\ \text{eV}$`, [r`$1{,}24\ \text{eV}$`, r`$3{,}98\ \text{eV}$`, r`$4{,}97\ \text{eV}$`],
        r`$U=\dfrac{hc}{\lambda}=\dfrac{6{,}63\cdot10^{-34}\cdot3\cdot10^8}{5\cdot10^{-7}}\approx3{,}98\cdot10^{-19}\ \text{J}=2{,}49\ \text{eV}$.`],
      ["D", r`Un metallo ha lavoro di estrazione $W=2{,}0\ \text{eV}$. La frequenza di soglia dell'effetto fotoelettrico vale circa:`,
        r`$4{,}8\cdot10^{14}\ \text{Hz}$`, [r`$3{,}0\cdot10^{33}\ \text{Hz}$`, r`$3{,}0\cdot10^{14}\ \text{Hz}$`, r`$9{,}7\cdot10^{14}\ \text{Hz}$`],
        r`$\nu_0=W/h=\dfrac{2{,}0\cdot1{,}6\cdot10^{-19}}{6{,}63\cdot10^{-34}}\approx4{,}8\cdot10^{14}\ \text{Hz}$. Attenzione: il lavoro va convertito da eV a J.`],
      ["M", r`Quando conviene usare la descrizione ondulatoria e quando quella corpuscolare?`,
        r`L'ondulatoria è più comoda a basse frequenze, l'aspetto quantistico domina alle alte frequenze; entrambi sono sempre presenti`,
        [r`L'ondulatoria vale solo a basse frequenze e la corpuscolare solo ad alte frequenze, in modo esclusivo`, r`La corpuscolare è più comoda a basse frequenze, l'ondulatoria ad alte`, r`La luce è solo onda: i fotoni sono una convenzione di calcolo`],
        r`La natura è duale: a basse frequenze (fotoni poco energetici e numerosissimi) basta il modello ondulatorio, ad alte frequenze l'aspetto quantistico risulta dominante.`],

      // ---------------- Huygens-Fresnel ----------------
      ["F", r`Secondo il principio di Huygens-Fresnel, ogni elemento $d\Sigma$ di una superficie d'onda si comporta come:`,
        r`una sorgente di onde secondarie sferiche`, [r`una sorgente di onde piane`, r`uno specchio che riflette l'onda primaria`, r`un assorbitore dell'onda primaria`],
        r`La perturbazione in $P$ si ottiene sovrapponendo tutte le onde sferiche elementari emesse dagli elementi di superficie e che raggiungono $P$.`],
      ["M", r`Nel principio di Huygens-Fresnel, a cosa serve il fattore di obliquità $f(\theta)$?`,
        r`Descrive come l'ampiezza dell'onda secondaria varia con l'angolo $\theta$ rispetto alla direzione di propagazione`,
        [r`Fornisce la fase iniziale delle onde secondarie`, r`Dà la velocità di propagazione nel mezzo`, r`Rende le onde secondarie piane invece che sferiche`],
        r`L'ampiezza di $d\xi_P$ è proporzionale a quella dell'onda primaria, all'area $d\Sigma$ e a $f(\theta)/s$: le onde secondarie non sono emesse in modo isotropo.`],
      ["M", r`Di quali grandezze è proporzionale l'ampiezza dell'onda secondaria emessa da $d\Sigma$ nel principio di Huygens-Fresnel?`,
        r`Ampiezza dell'onda primaria e area $d\Sigma$ (con dipendenza angolare $f(\theta)$)`,
        [r`Solo area $d\Sigma$, indipendentemente dall'onda primaria`, r`Quadrato dell'ampiezza primaria e inverso dell'area`, r`Solo frequenza dell'onda primaria`],
        r`Nell'espressione $d\xi_P=\dfrac{A}{s}f(\theta)\,d\Sigma\cos[\dots]$ compaiono l'ampiezza $A$ dell'onda primaria, $d\Sigma$ e il fattore $f(\theta)$.`],

      // ---------------- Riflessione e rifrazione ----------------
      ["F", r`Un'onda luminosa passa dall'aria al vetro. Quale grandezza resta invariata?`,
        r`La frequenza`, [r`La lunghezza d'onda`, r`La velocità di propagazione`, r`Il numero d'onda`],
        r`Frequenza e pulsazione sono fissate dalla sorgente. Cambiano invece $v$, $\lambda=\lambda_0/n$ e $k=nk_0$.`],
      ["F", r`Un fascio luminoso incide su una superficie riflettente con angolo $\theta_i$ rispetto alla normale. L'angolo di riflessione $\theta_r$ vale:`,
        r`$\theta_r=\theta_i$`, [r`$\theta_r=90^\circ-\theta_i$`, r`$\theta_r=\theta_i/n$`, r`$\theta_r=\arcsin(n\sin\theta_i)$`],
        r`Il raggio riflesso giace nel piano di incidenza e forma con la normale lo stesso angolo di quello incidente.`],
      ["F", r`Luce di lunghezza d'onda nel vuoto $\lambda_0=600\ \text{nm}$ entra in un vetro di indice $n=1{,}5$. La lunghezza d'onda nel vetro è:`,
        r`$400\ \text{nm}$`, [r`$900\ \text{nm}$`, r`$267\ \text{nm}$`, r`$300\ \text{nm}$`],
        r`$\lambda=\lambda_0/n=600/1{,}5=400\ \text{nm}$ (la frequenza non cambia, diminuiscono $v$ e $\lambda$).`],
      ["F", r`Passando dal vuoto a un mezzo di indice $n=2$, il numero d'onda $k$ della luce:`,
        r`raddoppia`, [r`si dimezza`, r`resta invariato`, r`quadruplica`],
        r`$k=\dfrac{2\pi}{\lambda}=\dfrac{2\pi n}{\lambda_0}=nk_0$: con $n=2$ il numero d'onda raddoppia.`],
      ["F", r`Un raggio passa da un mezzo con $n_1$ a uno con $n_2>n_1$. Rispetto alla normale, il raggio rifratto:`,
        r`si avvicina alla normale ($\theta_t<\theta_i$)`, [r`si allontana dalla normale ($\theta_t>\theta_i$)`, r`resta parallelo al raggio incidente`, r`si allontana, fino a riflettersi totalmente`],
        r`Da $n_1\sin\theta_i=n_2\sin\theta_t$ con $n_2>n_1$ segue $\sin\theta_t<\sin\theta_i$.`],
      ["F", r`Un raggio passa dall'aria ($n=1$) all'acqua ($n=1{,}33$) con $\theta_i=30^\circ$. L'angolo di rifrazione è circa:`,
        r`$22{,}1^\circ$`, [r`$40{,}0^\circ$`, r`$22{,}5^\circ$`, r`$39{,}9^\circ$`],
        r`$\sin\theta_t=\dfrac{\sin30^\circ}{1{,}33}=0{,}376$, quindi $\theta_t\approx22{,}1^\circ$.`],
      ["M", r`L'angolo limite per un raggio che passa dal vetro ($n=1{,}5$) all'aria è circa:`,
        r`$41{,}8^\circ$`, [r`$48{,}2^\circ$`, r`$33{,}7^\circ$`, r`$60^\circ$`],
        r`$\theta_i=\arcsin\left(\dfrac{n_2}{n_1}\right)=\arcsin\dfrac1{1{,}5}\approx41{,}8^\circ$. Oltre questo angolo si ha riflessione totale.`],
      ["M", r`Perché non si ha riflessione totale per un raggio che passa dall'aria al vetro?`,
        r`Perché $n_1<n_2$, quindi $\sin\theta_t=\dfrac{n_1}{n_2}\sin\theta_i<1$ per ogni $\theta_i$`,
        [r`Perché il vetro assorbe parte della luce`, r`Perché l'angolo limite in questo caso vale $90^\circ$ esatti`, r`Perché la frequenza cambia nel vetro`],
        r`La riflessione totale richiede $\theta_t=\pi/2$ con $n_1>n_2$, cioè $\sin\theta_i=n_2/n_1<1$. Se $n_1<n_2$ questa condizione non è mai raggiunta.`],
      ["F", r`Un fascio di luce bianca passa dall'aria al vetro. Quale componente colorata forma con la normale l'angolo di rifrazione minore?`,
        r`Il violetto (lunghezza d'onda più corta)`, [r`Il rosso (lunghezza d'onda più lunga)`, r`Il verde (lunghezza d'onda intermedia)`, r`Nessuna: tutti i colori hanno lo stesso angolo`],
        r`Per la legge di Cauchy $n$ diminuisce all'aumentare di $\lambda$: il violetto ha $n$ maggiore, quindi $\sin\theta_t=\sin\theta_i/n$ minore. L'angolo di rifrazione cresce con $\lambda$.`],
      ["D", r`Perché la luce bianca riflessa da una superficie di vetro resta bianca, mentre quella rifratta si disperde nei colori?`,
        r`Perché $\theta_r=\theta_i$ non dipende da $n$, mentre $\theta_t$ dipende da $n(\lambda)$ tramite la legge di Snell`,
        [r`Perché la luce riflessa cambia frequenza e quella rifratta no`, r`Perché la luce rifratta viaggia più veloce di quella riflessa`, r`Perché solo la luce rifratta è coerente`],
        r`Nella riflessione l'angolo è uguale a quello incidente per tutti i colori; nella rifrazione $\sin\theta_t=(n_1/n_2(\lambda))\sin\theta_i$ varia con la lunghezza d'onda.`],

      // ---------------- Coerenza e interferenza ----------------
      ["F", r`Due sorgenti si dicono coerenti se:`,
        r`generano onde con la stessa frequenza e differenza di fase costante nel tempo`,
        [r`generano onde con la stessa ampiezza`, r`generano onde con frequenze molto diverse ma in fase`, r`hanno la stessa potenza e lo stesso colore`],
        r`Solo con frequenza uguale e $\delta$ costante il termine di interferenza è stabile e può essere osservato.`],
      ["M", r`Perché illuminando uno schermo con due lampadine comuni non si osservano frange di interferenza?`,
        r`Le sorgenti sono incoerenti: la differenza di fase varia rapidamente nel tempo`,
        [r`Le lampadine emettono luce di frequenza troppo bassa`, r`La luce non può interferire con altra luce`, r`Le onde luminose sono longitudinali`],
        r`Se $\delta$ varia nel tempo il termine $\cos\delta$ ha media nulla e si osserva solo la somma delle intensità.`],
      ["F", r`Due onde coerenti in fase hanno ciascuna intensità $I_0$. Nei punti di interferenza costruttiva l'intensità vale:`,
        r`$4I_0$`, [r`$2I_0$`, r`$I_0$`, r`$8I_0$`],
        r`$I=I_1+I_2+2\sqrt{I_1I_2}\cos\delta=4I_0$ per $\delta=0$: le ampiezze si sommano e l'intensità è proporzionale al quadrato dell'ampiezza.`],
      ["F", r`Due sorgenti incoerenti hanno ciascuna intensità $I_0$. L'intensità media nel punto di sovrapposizione è:`,
        r`$2I_0$`, [r`$4I_0$`, r`$0$`, r`$I_0$`],
        r`Per sorgenti coerenti $I=4I_0\cos^2(\delta/2)$; se $\delta$ varia in modo casuale $\langle\cos^2(\delta/2)\rangle=1/2$ e $I=2I_0$.`],
      ["F", r`Quando la differenza di cammino ottico tra due onde coerenti in fase alla sorgente è un multiplo intero della lunghezza d'onda:`,
        r`la differenza di fase è $\delta=2m\pi$ e l'interferenza è costruttiva`,
        [r`la differenza di fase è $\delta=(2m+1)\pi$ e l'interferenza è distruttiva`, r`la differenza di fase è $\delta=m\pi/2$ e l'intensità è $2I_0$`, r`non c'è interferenza`],
        r`$\delta=k_0\,\Delta(nr)=\dfrac{2\pi}{\lambda_0}m\lambda_0=2m\pi$, quindi $\cos\delta=1$.`],
      ["D", r`Due raggi coerenti e in fase alla sorgente percorrono ciascuno un tratto geometrico $L=2\ \mu\text{m}$: uno in aria ($n=1$), l'altro in vetro ($n=1{,}5$). Per $\lambda_0=500\ \text{nm}$ l'interferenza nel punto di ricombinazione è:`,
        r`costruttiva ($\delta=4\pi$)`, [r`distruttiva ($\delta=3\pi$)`, r`distruttiva ($\delta=\pi$)`, r`costruttiva ($\delta=2\pi$)`],
        r`Differenza di cammino ottico $(n_2-n_1)L=0{,}5\cdot2\ \mu\text{m}=1\ \mu\text{m}=2\lambda_0$, quindi $\delta=k_0\cdot2\lambda_0=4\pi$.`],
      ["D", r`Due onde coerenti con ampiezze $A_1=A_2=A$ si sovrappongono con differenza di fase $\delta=2\pi/3$. L'ampiezza risultante è:`,
        r`$A$`, [r`$2A$`, r`$\sqrt2\,A$`, r`$0$`],
        r`$A_R=\sqrt{A^2+A^2+2A^2\cos\delta}$ con $\cos(2\pi/3)=-1/2$: $A_R=\sqrt{2A^2-A^2}=A$.`],
      ["D", r`Due onde coerenti hanno intensità $I_1=I_0$ e $I_2=4I_0$ e sono in opposizione di fase ($\delta=\pi$). L'intensità risultante è:`,
        r`$I_0$`, [r`$5I_0$`, r`$9I_0$`, r`$3I_0$`],
        r`$I=I_1+I_2+2\sqrt{I_1I_2}\cos\pi=5I_0-4I_0=I_0$, cioè $(\sqrt{I_2}-\sqrt{I_1})^2$.`],
      ["M", r`Per quale motivo l'interferenza si osserva solo se la differenza di cammino geometrico è inferiore alla lunghezza di coerenza?`,
        r`Oltre quella distanza le due onde provengono da pacchetti d'onda diversi, quindi incoerenti`,
        [r`Oltre quella distanza la luce viene assorbita dall'aria`, r`Oltre quella distanza la frequenza cambia`, r`Oltre quella distanza la luce diventa longitudinale`],
        r`La luce è emessa in pacchetti d'onda finiti: sovrapponendo parti di pacchetti diversi la fase relativa non è costante.`],

      // ---------------- Young ----------------
      ["F", r`Nell'esperimento di Young la prima fenditura (davanti alle due) serve a:`,
        r`produrre un'onda quasi sferica che illumina le due fenditure garantendo sorgenti coerenti e sincrone`,
        [r`aumentare l'intensità della luce`, r`polarizzare il fascio`, r`separare i colori della luce`],
        r`Le due fenditure successive sono illuminate dalla stessa onda e quindi hanno $\phi_2-\phi_1=0$ e sono coerenti.`],
      ["F", r`Nell'esperimento di Young, se la distanza $d$ tra le fenditure raddoppia (con $\lambda$ e $L$ fissati), la distanza tra frange chiare consecutive:`,
        r`si dimezza`, [r`raddoppia`, r`resta invariata`, r`quadruplica`],
        r`$\Delta x=\dfrac{\lambda L}{d}$ è inversamente proporzionale a $d$.`],
      ["M", r`L'esperimento di Young viene ripetuto con tutto l'apparato immerso in un liquido di indice $n>1$ (sorgente a $\lambda_0$ fissata). La distanza tra le frange:`,
        r`diminuisce di un fattore $n$`, [r`aumenta di un fattore $n$`, r`resta invariata`, r`diminuisce di un fattore $n^2$`],
        r`$\Delta x=\dfrac{\lambda L}{d}=\dfrac{\lambda_0L}{nd}$: nel mezzo la lunghezza d'onda si riduce di $n$.`],
      ["F", r`Nell'esperimento di Young con luce monocromatica, $\lambda=600\ \text{nm}$, $d=0{,}3\ \text{mm}$, $L=1{,}5\ \text{m}$. La distanza tra due massimi consecutivi è:`,
        r`$3\ \text{mm}$`, [r`$1{,}5\ \text{mm}$`, r`$0{,}3\ \text{mm}$`, r`$30\ \text{mm}$`],
        r`$\Delta x=\dfrac{\lambda L}{d}=\dfrac{6\cdot10^{-7}\cdot1{,}5}{3\cdot10^{-4}}=3\cdot10^{-3}\ \text{m}$.`],
      ["M", r`Nell'esperimento di Young con interfrangia $\Delta x$, a quale distanza dal massimo centrale si trova il primo minimo?`,
        r`$\Delta x/2$`, [r`$\Delta x$`, r`$2\Delta x$`, r`$\Delta x/4$`],
        r`$x_{min}=\dfrac{2m+1}{2}\dfrac{\lambda L}{d}$: per $m=0$ si ha $x=\dfrac{\lambda L}{2d}=\dfrac{\Delta x}{2}$.`],
      ["D", r`Nell'esperimento di Young reale, perché l'intensità dei massimi diminuisce allontanandosi da $x=0$ invece di valere sempre $4I_0$?`,
        r`Per effetto della diffrazione da ciascuna fenditura, del fattore di obliquità e del piccolo disallineamento delle polarizzazioni`,
        [r`Perché la lunghezza d'onda cresce con la distanza dal centro`, r`Perché le sorgenti perdono coerenza lontano dal centro`, r`Perché la legge di Snell modifica l'intensità`],
        r`La figura di interferenza è modulata dall'inviluppo di diffrazione; contribuiscono anche $f(\theta)$ e la non perfetta parallelismo dei campi $\vec E$.`],
      ["M", r`In un esperimento di Young con $d=2\lambda$, in direzione $\theta=30^\circ$ si ha un massimo di ordine:`,
        r`$m=1$`, [r`$m=2$`, r`$m=3$`, r`$m=1/2$ (un minimo)`],
        r`$d\sin\theta=2\lambda\cdot0{,}5=\lambda=m\lambda$ quindi $m=1$; equivalentemente $\delta=kd\sin\theta=2\pi$.`],
      ["D", r`Due sorgenti coerenti emettono con fasi iniziali che differiscono di $\pi$ ($\phi_2-\phi_1=\pi$). Nel punto equidistante dalle due sorgenti ($r_1=r_2$) si ha:`,
        r`un minimo di interferenza`, [r`un massimo di intensità $4I_0$`, r`intensità $2I_0$`, r`un massimo di intensità $I_0$`],
        r`$\delta=\phi_2-\phi_1+k(r_2-r_1)=\pi$, quindi $\cos\delta=-1$ e $I=0$ per ampiezze uguali.`],

      // ---------------- Fasori e N sorgenti ----------------
      ["M", r`Con $N=5$ sorgenti coerenti equispaziate, tra due massimi principali consecutivi ci sono:`,
        r`$4$ minimi e $3$ massimi secondari`, [r`$5$ minimi e $4$ massimi secondari`, r`$3$ minimi e $2$ massimi secondari`, r`$4$ minimi e $4$ massimi secondari`],
        r`Tra due massimi principali ci sono $N-1=4$ minimi e $N-2=3$ massimi secondari.`],
      ["F", r`Con $N=10$ sorgenti coerenti di intensità $I_0$ ciascuna, l'intensità di un massimo principale è:`,
        r`$100I_0$`, [r`$10I_0$`, r`$20I_0$`, r`$1000I_0$`],
        r`Per $\delta\to2m\pi$ vale $\dfrac{\sin(N\delta/2)}{\sin(\delta/2)}\to N$, quindi $I=N^2I_0=100I_0$ (le ampiezze si sommano).`],
      ["M", r`Aumentando il numero $N$ di sorgenti coerenti (stesso passo $d$ e stessa $\lambda$), come cambiano i massimi principali?`,
        r`Restano nelle stesse posizioni, diventano più stretti e di intensità $N^2I_0$`,
        [r`Si spostano verso angoli maggiori e restano ugualmente larghi`, r`Restano nelle stesse posizioni e larghezza, ma con intensità $NI_0$`, r`Diventano più larghi e meno intensi`],
        r`$\sin\theta_M=m\lambda/d$ non dipende da $N$; la larghezza è $\Delta\sin\theta=2\lambda/(Nd)$ e l'energia si concentra nei massimi principali.`],
      ["M", r`Quanti massimi principali di interferenza ($m=0,\pm1,\pm2,\dots$) si osservano con $N$ sorgenti di passo $d=2{,}2\ \mu\text{m}$ e $\lambda=500\ \text{nm}$?`,
        r`$9$`, [r`$4$`, r`$5$`, r`$8$`],
        r`$\sin\theta_M=m\lambda/d\le1$ implica $m\le d/\lambda=4{,}4$, quindi $m=0,\pm1,\dots,\pm4$: $9$ massimi.`],
      ["D", r`Con $N=4$ sorgenti, i minimi sono in $\sin\theta=m'\dfrac{\lambda}{Nd}$. Quale valore di $m'$ NON corrisponde a un minimo?`,
        r`$m'=4$`, [r`$m'=1$`, r`$m'=2$`, r`$m'=3$`],
        r`Per $m'=0,N,2N,\dots$ anche il denominatore $\sin(\delta/2)$ si annulla: sono massimi principali. Per $N=4$, $m'=4$ coincide con il massimo di ordine $1$.`],

      // ---------------- Lamine sottili ----------------
      ["M", r`Perché l'interferenza su lamine sottili è detta a "divisione d'ampiezza", a differenza di Young?`,
        r`Le due onde coerenti nascono dalla riflessione parziale sulle due facce, separate in profondità e non lateralmente`,
        [r`Perché l'ampiezza delle due onde è sempre diversa`, r`Perché si usano due sorgenti luminose distinte`, r`Perché la luce viene prima polarizzata`],
        r`Un unico fascio è diviso in due componenti (riflessa subito / rifratta, riflessa e rifratta ancora) con differenza di cammino ottico $2n_2d$.`],
      ["M", r`Una lamina trasparente di indice $n=1{,}5$ in aria è osservata in riflessione, incidenza quasi normale, con $\lambda_0=600\ \text{nm}$. Lo spessore minimo non nullo per riflessione massima è:`,
        r`$100\ \text{nm}$`, [r`$200\ \text{nm}$`, r`$400\ \text{nm}$`, r`$133\ \text{nm}$`],
        r`$\delta=\dfrac{4\pi n d}{\lambda_0}+\pi=2\pi$ implica $d=\dfrac{\lambda_0}{4n}=\dfrac{600}{6}=100\ \text{nm}$.`],
      ["D", r`Una lamina d'olio, di spessore molto minore di $\lambda$, galleggia nell'aria ed è osservata in riflessione quasi normale. Essa appare:`,
        r`scura, perché $\delta\approx\pi$ e le due riflessioni interferiscono distruttivamente`,
        [r`brillante, perché i due raggi sono in fase`, r`colorata di giallo`, r`trasparente senza riflessione`],
        r`Per $d\to0$ il termine $4\pi nd/\lambda_0$ si annulla, ma resta lo sfasamento di $\pi$ dovuto alla riflessione: $\cos\delta=-1$.`],
      ["M", r`Una lamina di indice $n$ in aria presenta riflessione nulla (interferenza distruttiva) per spessori $d=m'\dfrac{\lambda_0}{2n}$ con $m'=0,1,2,\dots$. Per $n=1{,}5$ e $\lambda_0=600\ \text{nm}$ il primo spessore non nullo è:`,
        r`$200\ \text{nm}$`, [r`$100\ \text{nm}$`, r`$300\ \text{nm}$`, r`$400\ \text{nm}$`],
        r`$d=\dfrac{\lambda_0}{2n}=\dfrac{600}{3}=200\ \text{nm}$. Ricorda: i massimi sono in $(2m-1)\lambda_0/(4n)$, i minimi in $m'\lambda_0/(2n)$.`],
      ["M", r`Luce bianca incide su una lamina di spessore variabile (per esempio una bolla di sapone). Si osservano frange di diverse colorazioni perché:`,
        r`la condizione di massimo dipende da $\lambda_0$ e da $d$: a spessori diversi sono rinforzati colori diversi`,
        [r`la lamina assorbe i colori in modo selettivo e non interferisce`, r`ogni colore ha un indice di rifrazione uguale`, r`la luce bianca è incoerente per definizione e non interferisce`],
        r`Per un dato $d$ solo le $\lambda_0$ tali che $d=(2m-1)\lambda_0/(4n)$ sono riflesse con massima intensità.`],

      // ---------------- Diffrazione ----------------
      ["M", r`Qual è la differenza tra diffrazione di Fraunhofer e di Fresnel?`,
        r`Nella prima sorgente e schermo sono molto lontani (fronti incidenti piani), nella seconda sono più ravvicinati e i raggi non sono paralleli`,
        [r`La prima riguarda onde sonore, la seconda onde luminose`, r`Nella prima è presente un ostacolo, nella seconda una fenditura`, r`La prima non richiede il principio di Huygens-Fresnel`],
        r`Entrambe si calcolano con Kirchhoff e Huygens-Fresnel; cambia la geometria. Il caso Fraunhofer è quello con formule semplici a $\sin(\alpha/2)/(\alpha/2)$.`],
      ["F", r`Nella diffrazione di Fraunhofer da una fenditura di larghezza $a$, i minimi di intensità si trovano in:`,
        r`$\sin\theta_m=m\dfrac{\lambda}{a}$, con $m=\pm1,\pm2,\dots$`, [r`$\sin\theta_m=(2m+1)\dfrac{\lambda}{2a}$`, r`$\sin\theta_m=m\dfrac{\lambda}{2a}$`, r`$\sin\theta_m=m\dfrac{a}{\lambda}$`],
        r`$I\propto\left[\dfrac{\sin(\pi a\sin\theta/\lambda)}{\pi a\sin\theta/\lambda}\right]^2$ si annulla per $\pi a\sin\theta/\lambda=m\pi$, escluso $m=0$.`],
      ["F", r`Una fenditura di larghezza $a=2\lambda$ è investita da un'onda piana di lunghezza d'onda $\lambda$. Il primo minimo si trova a:`,
        r`$\theta=30^\circ$`, [r`$\theta=60^\circ$`, r`$\theta=14{,}5^\circ$`, r`$\theta=90^\circ$`],
        r`$\sin\theta_1=\lambda/a=1/2$ implica $\theta_1=30^\circ$.`],
      ["D", r`Che cosa accade ai minimi di diffrazione se la larghezza della fenditura è $a<\lambda$?`,
        r`Non esistono minimi: $\sin\theta_m=m\lambda/a>1$ non ha soluzioni`,
        [r`Esiste solo il primo minimo a $90^\circ$`, r`I minimi si presentano a distanze maggiori`, r`I minimi coincidono con i massimi`],
        r`Per $a=\lambda$ il primo minimo è a $\pi/2$; per $a<\lambda$ nessun valore di $\theta$ soddisfa $\sin\theta=\lambda/a$.`],
      ["D", r`Secondo il principio di Babinet, la figura di diffrazione di un sottile filo di larghezza $a$ rispetto a quella di una fenditura di larghezza $a$ è:`,
        r`complementare: stessa distribuzione di intensità fuori dalla direzione del fascio incidente`,
        [r`identica anche nella direzione del fascio incidente`, r`con minimi e massimi scambiati ovunque`, r`assente, perché un ostacolo non diffrange`],
        r`Fenditura + ostacolo complementare ricostruiscono l'onda incidente, che esiste solo per $\theta\approx0$: altrove le due figure coincidono.`],
      ["D", r`Una fenditura di larghezza $a=0{,}1\ \text{mm}$ è illuminata con $\lambda=500\ \text{nm}$. Su uno schermo a $L=2\ \text{m}$ (angoli piccoli) il massimo centrale è largo:`,
        r`$2\ \text{cm}$`, [r`$1\ \text{cm}$`, r`$0{,}2\ \text{cm}$`, r`$4\ \text{cm}$`],
        r`$w=\dfrac{2\lambda L}{a}=\dfrac{2\cdot5\cdot10^{-7}\cdot2}{10^{-4}}=2\cdot10^{-2}\ \text{m}$ (distanza tra i primi due minimi).`],
      ["F", r`Se si raddoppia la larghezza $a$ di una fenditura (stessa $\lambda$ e stessa distanza dallo schermo), la larghezza del massimo centrale di diffrazione:`,
        r`si dimezza`, [r`raddoppia`, r`resta invariata`, r`quadruplica`],
        r`$\Delta(\sin\theta)=2\lambda/a$ è inversamente proporzionale ad $a$. Per $a\gg\lambda$ la diffrazione è trascurabile.`],
      ["D", r`Nella diffrazione da fenditura singola, per $\sin\theta=\lambda/(2a)$ il rapporto $I/I_{max}$ vale:`,
        r`$4/\pi^2\approx0{,}41$`, [r`$1/2$`, r`$2/\pi\approx0{,}64$`, r`$0$`],
        r`$\alpha/2=\pi a\sin\theta/\lambda=\pi/2$, quindi $\dfrac{I}{I_{max}}=\left[\dfrac{\sin(\pi/2)}{\pi/2}\right]^2=\dfrac4{\pi^2}$.`],
      ["M", r`Un reticolo ha fenditure di larghezza $a$ e passo $d=3a$. Quale massimo principale di interferenza NON si osserva?`,
        r`Quello di ordine $m=3$`, [r`Quello di ordine $m=1$`, r`Quello di ordine $m=2$`, r`Quello di ordine $m=0$`],
        r`Il massimo $d\sin\theta=m\lambda$ coincide con il minimo di diffrazione $a\sin\theta=m'\lambda$ quando $d/a=m/m'$: $m=3m'$, quindi manca $m=3,6,\dots$`],
      ["D", r`Un reticolo ha passo $d=4a$. Quali ordini di interferenza risultano soppressi dalla diffrazione?`,
        r`$m=\pm4,\pm8,\dots$`, [r`$m=\pm2,\pm4,\dots$`, r`$m=\pm1,\pm2,\pm3$`, r`$m=\pm3,\pm6,\dots$`],
        r`Da $d/a=m/m'=4$ segue $m=4m'$.`],

      // ---------------- Reticoli, potere dispersivo e risolutivo ----------------
      ["M", r`Il potere dispersivo di un reticolo è $D=\dfrac{d\theta}{d\lambda}=\dfrac{m}{d\cos\theta}$. A parità di ordine e di angolo, ha $D$ maggiore il reticolo con:`,
        r`passo $d$ minore`, [r`passo $d$ maggiore`, r`più fenditure ma stesso passo`, r`fenditure più larghe`],
        r`$D\propto1/d$: reticoli con righe più fitte separano di più angolarmente due lunghezze d'onda. Il numero $N$ non compare in $D$ (influisce sul potere risolutivo).`],
      ["F", r`Un reticolo con $N=2000$ fenditure è usato nell'ordine $m=2$. Il suo potere risolutivo $R=\lambda/\Delta\lambda$ è:`,
        r`$4000$`, [r`$1000$`, r`$2002$`, r`$2\cdot10^6$`],
        r`$R=mN=2\cdot2000=4000$.`],
      ["F", r`Quale condizione definisce il criterio di Rayleigh per distinguere due lunghezze d'onda vicine?`,
        r`Il massimo principale di una cade nel primo minimo dell'altra`,
        [r`I due massimi principali hanno la stessa intensità`, r`I due massimi principali coincidono`, r`Le due righe hanno larghezza angolare nulla`],
        r`Con questa condizione minima, $\Delta\sin\theta$ tra le righe è la metà della larghezza $2\lambda/(Nd)$ e si ottiene $R=mN$.`],
      ["M", r`Un reticolo di ordine $m=2$ deve risolvere un doppietto con $\lambda=600\ \text{nm}$ e $\Delta\lambda=0{,}6\ \text{nm}$. Il numero minimo di fenditure illuminate è:`,
        r`$500$`, [r`$1000$`, r`$250$`, r`$2000$`],
        r`$R=\lambda/\Delta\lambda=1000=mN$ implica $N=1000/2=500$.`],
      ["D", r`Con luce bianca, un reticolo di diffrazione mostra:`,
        r`un massimo centrale bianco e, negli ordini successivi, spettri con il rosso deviato di più del violetto`,
        [r`spettri in tutti gli ordini, compreso il centrale, con il violetto deviato di più`, r`un massimo centrale bianco e spettri con il violetto deviato di più del rosso`, r`solo il massimo centrale, perché la luce bianca è incoerente`],
        r`Per $m=0$ vale $\theta=0$ per ogni $\lambda$. Per $m\neq0$, $\sin\theta=m\lambda/d$ cresce con $\lambda$: il rosso è più deviato del violetto.`],
      ["D", r`In un reticolo, la luce di $\lambda_1=600\ \text{nm}$ nell'ordine $m=2$ coincide in direzione con una radiazione di $\lambda_2$ nell'ordine $m=3$. Il valore di $\lambda_2$ è:`,
        r`$400\ \text{nm}$`, [r`$900\ \text{nm}$`, r`$200\ \text{nm}$`, r`$450\ \text{nm}$`],
        r`$d\sin\theta=2\lambda_1=3\lambda_2$ implica $\lambda_2=\tfrac23\cdot600=400\ \text{nm}$ (sovrapposizione degli ordini).`],
      // ================= GENERATORI =================
      // --- fotoni ed effetto fotoelettrico ---
      () => {
        const nu = G.rnd(30, 90, 5) / 10 * 1e14; // 3,0 .. 9,0 e14 Hz
        const E = h * nu;
        const m = G.mc(E, [E * 2 * Math.PI, E / (2 * Math.PI), E * 2, E / 2], U(r`\text{J}`));
        return ["F", r`Un fotone ha frequenza $\nu=${G.n(nu)}\ \text{Hz}$. La sua energia vale (con $h=6{,}63\cdot10^{-34}\ \text{J}\cdot\text{s}$):`,
          m.good, m.bad, r`$U=h\nu=6{,}63\cdot10^{-34}\cdot${G.n(nu)}\approx${G.n(E)}\ \text{J}$.`];
      },
      () => {
        const lam = G.rnd(350, 700, 50);
        const E = h * c / (lam * 1e-9) / e;
        const m = G.mc(E, [E * 1.6, E / 1.6, E * 2 * Math.PI, E / 2], U(r`\text{eV}`));
        return ["M", r`Un fotone ha lunghezza d'onda $\lambda=${lam}\ \text{nm}$. La sua energia in eV vale circa (con $h=6{,}63\cdot10^{-34}\ \text{J}\cdot\text{s}$, $c=3\cdot10^8\ \text{m/s}$, $1\ \text{eV}=1{,}6\cdot10^{-19}\ \text{J}$):`,
          m.good, m.bad, r`$U=\dfrac{hc}{\lambda}=${G.n(h * c / (lam * 1e-9))}\ \text{J}=${G.n(E)}\ \text{eV}$.`];
      },
      () => {
        const W = G.rnd(20, 45, 1) / 10;
        const nu0 = W * e / h;
        const m = G.mc(nu0, [nu0 * 2 * Math.PI, nu0 / (2 * Math.PI), nu0 * 2, nu0 / 2], U(r`\text{Hz}`));
        return ["M", r`Un metallo ha lavoro di estrazione $W=${G.n(W)}\ \text{eV}$. La frequenza di soglia dell'effetto fotoelettrico è circa (con $h=6{,}63\cdot10^{-34}\ \text{J}\cdot\text{s}$, $1\ \text{eV}=1{,}6\cdot10^{-19}\ \text{J}$):`,
          m.good, m.bad, r`$\nu_0=\dfrac{W}{h}=\dfrac{${G.n(W)}\cdot1{,}6\cdot10^{-19}}{6{,}63\cdot10^{-34}}\approx${G.n(nu0)}\ \text{Hz}$.`];
      },
      () => {
        const W = G.rnd(20, 45, 1) / 10;
        const l0 = h * c / (W * e) * 1e9;
        const m = G.mc(l0, [l0 * 2, l0 / 2, l0 * 2 * Math.PI, l0 / 1.6], U(r`\text{nm}`));
        return ["M", r`Un metallo ha lavoro di estrazione $W=${G.n(W)}\ \text{eV}$. La massima lunghezza d'onda che produce effetto fotoelettrico è circa (con $h=6{,}63\cdot10^{-34}\ \text{J}\cdot\text{s}$, $c=3\cdot10^8\ \text{m/s}$, $1\ \text{eV}=1{,}6\cdot10^{-19}\ \text{J}$):`,
          m.good, m.bad, r`$\lambda_0=\dfrac{hc}{W}=\dfrac{6{,}63\cdot10^{-34}\cdot3\cdot10^8}{${G.n(W)}\cdot1{,}6\cdot10^{-19}}\approx${G.n(l0)}\ \text{nm}$.`];
      },
      () => {
        const lam = G.rnd(200, 300, 10);
        const W = G.rnd(20, 38, 1) / 10;
        const E = h * c / (lam * 1e-9) / e;
        const K = E - W;
        const m = G.mc(K, [E + W, E, 2 * K, K / 2, W], U(r`\text{eV}`));
        return ["M", r`Luce di lunghezza d'onda $\lambda=${lam}\ \text{nm}$ illumina un metallo con lavoro di estrazione $W=${G.n(W)}\ \text{eV}$. L'energia cinetica massima degli elettroni emessi è circa (con $hc/e=1{,}243\cdot10^{-6}\ \text{V}\cdot\text{m}$):`,
          m.good, m.bad, r`$K=h\nu-W=\dfrac{hc}{\lambda}-W=${G.n(E)}-${G.n(W)}=${G.n(K)}\ \text{eV}$.`];
      },
      () => {
        const lam = G.rnd(300, 700, 50);
        const p = h / (lam * 1e-9);
        const m = G.mc(p, [p * 2 * Math.PI, p / 2, p * 2, p / (2 * Math.PI)], U(r`\text{kg}\cdot\text{m/s}`));
        return ["M", r`Un fotone ha lunghezza d'onda $\lambda=${lam}\ \text{nm}$. La sua quantità di moto vale (con $h=6{,}63\cdot10^{-34}\ \text{J}\cdot\text{s}$):`,
          m.good, m.bad, r`$p=\dfrac{U}{c}=\dfrac{h}{\lambda}=\dfrac{6{,}63\cdot10^{-34}}{${G.n(lam * 1e-9)}}\approx${G.n(p)}\ \text{kg}\cdot\text{m/s}$.`];
      },

      // --- riflessione e rifrazione ---
      () => {
        let n1, n2, ti, s, tt, cands;
        do {
          n1 = G.pick([1.00, 1.33, 1.50, 1.62]); n2 = G.pick([1.00, 1.33, 1.50, 1.62, 1.90]);
          ti = G.rnd(20, 70, 5); s = n1 * Math.sin(ti * Math.PI / 180) / n2;
          if (n1 === n2 || s > 0.93 || s < 0.3) continue;
          tt = asd(s);
          const inv = n2 * Math.sin(ti * Math.PI / 180) / n1;
          cands = far(tt, [inv <= 1 ? asd(inv) : NaN, 90 - tt, atd(n1 * Math.tan(ti * Math.PI / 180) / n2), ti * n2 / n1, ti * n1 / n2]);
        } while (n1 === n2 || s > 0.93 || s < 0.3 || cands.length < 3);
        const m = G.mc(tt, cands, DEG());
        return ["M", r`Un raggio passa da un mezzo di indice $n_1=${G.n(n1)}$ a un mezzo di indice $n_2=${G.n(n2)}$ con angolo di incidenza $\theta_i=${ti}^\circ$. L'angolo di rifrazione è circa:`,
          m.good, m.bad, r`$\sin\theta_t=\dfrac{n_1}{n_2}\sin\theta_i=${G.n(s)}$ da cui $\theta_t\approx${G.n(tt)}^\circ$.`];
      },
      () => {
        let n1, n2, t, cs;
        do { n1 = G.pick([1.40, 1.50, 1.62, 1.80, 2.42]); n2 = G.pick([1.00, 1.33]); t = n1 > n2 ? asd(n2 / n1) : NaN;
          cs = far(t, [acd(n2 / n1), atd(n2 / n1), asd(n2 * n2 / (n1 * n1)), asd(n2 / (2 * n1))]); } while (!(n1 > n2) || cs.length < 3);
        const m = G.mc(t, cs, DEG());
        return ["M", r`Un raggio viaggia in un mezzo di indice $n_1=${G.n(n1)}$ e incide sulla superficie di separazione con un mezzo di indice $n_2=${G.n(n2)}$. L'angolo limite per la riflessione totale è circa:`,
          m.good, m.bad, r`$\theta_{lim}=\arcsin\left(\dfrac{n_2}{n_1}\right)=\arcsin(${G.n(n2 / n1)})\approx${G.n(t)}^\circ$.`];
      },
      () => {
        const n = G.pick([1.33, 1.45, 1.50, 1.62, 1.90, 2.42]);
        const v = c / n;
        const m = G.mc(v, farRel(v, [c * n, c / (n * n), c / 2, c * (n - 1)]), U(r`\text{m/s}`));
        return ["F", r`Qual è la velocità della luce in un mezzo trasparente di indice di rifrazione $n=${G.n(n)}$ (con $c=3\cdot10^8\ \text{m/s}$)?`,
          m.good, m.bad, r`$v=\dfrac cn=\dfrac{3\cdot10^8}{${G.n(n)}}\approx${G.n(v)}\ \text{m/s}$.`];
      },
      () => {
        const l0 = G.rnd(400, 700, 50); const n = G.pick([1.33, 1.50, 1.62]);
        const l = l0 / n;
        const m = G.mc(l, farRel(l, [l0 * n, l0 / (n * n), l0 / 2, l0 * (n - 1)]), U(r`\text{nm}`));
        return ["F", r`Luce di lunghezza d'onda $\lambda_0=${l0}\ \text{nm}$ nel vuoto entra in un mezzo di indice $n=${G.n(n)}$. La lunghezza d'onda nel mezzo è:`,
          m.good, m.bad, r`$\lambda=\dfrac{\lambda_0}{n}=\dfrac{${l0}}{${G.n(n)}}\approx${G.n(l)}\ \text{nm}$ (la frequenza resta invariata).`];
      },
      () => {
        const n2 = G.pick([1.33, 1.50, 1.62, 1.90]); const ti = G.rnd(30, 70, 5);
        const tt = asd(Math.sin(ti * Math.PI / 180) / n2);
        const phi = 180 - ti - tt;
        const r1 = (x) => Math.round(x * 10) / 10;
        const m = G.mc(r1(phi), [ti + tt, 180 - ti + tt, 90 - tt, 180 - 2 * ti].map(r1), DEG(4));
        return ["D", r`Un raggio incide dall'aria ($n=1$) su una lastra trasparente di indice $n=${G.n(n2)}$ con angolo di incidenza $\theta_i=${ti}^\circ$. L'angolo tra il raggio riflesso e il raggio rifratto è circa:`,
          m.good, m.bad, r`$\theta_t=\arcsin\dfrac{\sin${ti}^\circ}{${G.n(n2)}}\approx${G.n(tt, 3)}^\circ$; il riflesso forma $\theta_i$ con la normale da un lato, il rifratto $\theta_t$ dall'altro: l'angolo è $180^\circ-\theta_i-\theta_t\approx${G.n(phi, 4)}^\circ$.`];
      },
      () => {
        const n1 = G.pick([1.46, 1.48, 1.50, 1.52]); const n2 = G.pick([1.38, 1.40, 1.42, 1.44]);
        const a = acd(n2 / n1);
        const m = G.mc(a, [asd(n2 / n1), atd(n2 / n1), 2 * a, a / 2], DEG());
        return ["D", r`In una fibra ottica il nucleo ha indice $n_1=${G.n(n1)}$ e il rivestimento $n_2=${G.n(n2)}$. Un raggio nel nucleo subisce riflessione totale sulla superficie di separazione solo se forma con l'asse della fibra un angolo minore di circa:`,
          m.good, m.bad, r`Il raggio incide sul rivestimento con $\theta_i=90^\circ-\alpha$; serve $\theta_i\ge\theta_{lim}=\arcsin(n_2/n_1)$, quindi $\alpha\le\arccos(n_2/n_1)\approx${G.n(a)}^\circ$.`];
      },

      // --- Young ---
      () => {
        const lam = G.rnd(450, 700, 10); const d = G.pick([0.2, 0.25, 0.3, 0.4, 0.5]); const L = G.pick([1.0, 1.5, 2.0, 2.5, 3.0]);
        const dx = lam * 1e-9 * L / (d * 1e-3) * 1e3;
        const m = G.mc(dx, [dx * 2, dx / 2, dx * 10, dx / 10], U(r`\text{mm}`));
        return ["F", r`Nell'esperimento di Young due fenditure distanti $d=${G.n(d)}\ \text{mm}$ sono illuminate con luce di $\lambda=${lam}\ \text{nm}$; lo schermo è a $L=${G.n(L)}\ \text{m}$. La distanza tra due massimi consecutivi (angoli piccoli) è:`,
          m.good, m.bad, r`$\Delta x=\dfrac{\lambda L}{d}=\dfrac{${G.n(lam * 1e-9)}\cdot${G.n(L)}}{${G.n(d * 1e-3)}}\approx${G.n(dx)}\ \text{mm}$.`];
      },
      () => {
        const lam = G.rnd(450, 700, 10); const d = G.pick([0.2, 0.25, 0.3, 0.4, 0.5]); const L = G.pick([1.0, 1.5, 2.0, 2.5]); const k = G.int(1, 4);
        const dx = lam * 1e-9 * L / (d * 1e-3) * 1e3;
        const x = k * dx;
        const m = G.mc(x, [x * (k + 0.5) / k, x * (k - 0.5) / k, 2 * x, x / 2], U(r`\text{mm}`));
        return ["F", r`Nell'esperimento di Young ($d=${G.n(d)}\ \text{mm}$, $\lambda=${lam}\ \text{nm}$, $L=${G.n(L)}\ \text{m}$) a quale distanza dal massimo centrale si trova il massimo di ordine $m=${k}$ (angoli piccoli)?`,
          m.good, m.bad, r`$x_{max}=m\dfrac{\lambda L}{d}=${k}\cdot${G.n(dx)}\ \text{mm}=${G.n(x)}\ \text{mm}$.`];
      },
      () => {
        const lam = G.rnd(450, 700, 10); const d = G.pick([0.2, 0.25, 0.3, 0.4, 0.5]); const L = G.pick([1.0, 1.5, 2.0, 2.5]); const k = G.int(1, 3);
        const dx = lam * 1e-9 * L / (d * 1e-3) * 1e3;
        const x = (k - 0.5) * dx;
        const m = G.mc(x, [k * dx, (k + 0.5) * dx, (k - 1) * dx, 2 * k * dx], U(r`\text{mm}`));
        return ["M", r`Nell'esperimento di Young ($d=${G.n(d)}\ \text{mm}$, $\lambda=${lam}\ \text{nm}$, $L=${G.n(L)}\ \text{m}$) a quale distanza dal massimo centrale (da un lato) si trova il minimo di intensità numero $${k}$? (I minimi sono numerati dal più vicino al centro: $1,2,3,\dots$)`,
          m.good, m.bad, r`$x_{min}=\dfrac{2m+1}{2}\dfrac{\lambda L}{d}$ con $m=${k - 1}$: $x=${G.n(k - 0.5)}\cdot${G.n(dx)}\ \text{mm}=${G.n(x)}\ \text{mm}$.`];
      },
      () => {
        const lam = G.rnd(450, 700, 10); const L = G.pick([1.0, 1.5, 2.0, 3.0]); const dxs = G.pick([2, 3, 4, 5, 6]);
        const d = lam * 1e-9 * L / (dxs * 1e-3) * 1e3; // mm
        const m = G.mc(d, [d * 2, d / 2, d * 10, d / 10], U(r`\text{mm}`));
        return ["M", r`Nell'esperimento di Young con luce di $\lambda=${lam}\ \text{nm}$ e schermo a $L=${G.n(L)}\ \text{m}$ si misura una distanza tra massimi consecutivi $\Delta x=${dxs}\ \text{mm}$. La distanza tra le fenditure è:`,
          m.good, m.bad, r`$d=\dfrac{\lambda L}{\Delta x}=\dfrac{${G.n(lam * 1e-9)}\cdot${G.n(L)}}{${dxs}\cdot10^{-3}}\approx${G.n(d)}\ \text{mm}$.`];
      },
      () => {
        const d = G.pick([0.2, 0.25, 0.4, 0.5]); const L = G.pick([1.0, 1.5, 2.0]); const lamT = G.rnd(450, 700, 10);
        const dxShown = Number((lamT * 1e-9 * L / (d * 1e-3) * 1e3).toPrecision(3)); // mm
        const lam = dxShown * 1e-3 * d * 1e-3 / L * 1e9; // nm
        const m = G.mc(lam, [lam * 2, lam / 2, lam * 10, lam / 10], U(r`\text{nm}`));
        return ["M", r`In un esperimento di Young con $d=${G.n(d)}\ \text{mm}$ e schermo a $L=${G.n(L)}\ \text{m}$ la distanza tra massimi consecutivi vale $\Delta x=${G.n(dxShown)}\ \text{mm}$. La lunghezza d'onda della luce è circa:`,
          m.good, m.bad, r`$\lambda=\dfrac{\Delta x\,d}{L}=\dfrac{${G.n(dxShown * 1e-3)}\cdot${G.n(d * 1e-3)}}{${G.n(L)}}\approx${G.n(lam)}\ \text{nm}$.`];
      },
      () => {
        const l0 = G.rnd(500, 650, 10); const d = G.pick([0.2, 0.25, 0.4, 0.5]); const L = G.pick([1.0, 1.5, 2.0]); const n = G.pick([1.33, 1.50]);
        const dx0 = l0 * 1e-9 * L / (d * 1e-3) * 1e3;
        const dx = dx0 / n;
        const m = G.mc(dx, [dx0, dx0 * n, dx0 / (n * n)], U(r`\text{mm}`));
        return ["D", r`Un apparato di Young ($d=${G.n(d)}\ \text{mm}$, $L=${G.n(L)}\ \text{m}$) è interamente immerso in un liquido di indice $n=${G.n(n)}$. La luce ha lunghezza d'onda $\lambda_0=${l0}\ \text{nm}$ nel vuoto. La distanza tra massimi consecutivi è:`,
          m.good, m.bad, r`Nel liquido $\lambda=\lambda_0/n$, quindi $\Delta x=\dfrac{\lambda_0L}{nd}=\dfrac{${G.n(dx0)}\ \text{mm}}{${G.n(n)}}\approx${G.n(dx)}\ \text{mm}$.`];
      },
      () => {
        let d, lam, q;
        do { d = G.rnd(30, 60, 5) / 10; lam = G.rnd(450, 650, 50) / 1000; q = d / lam; } while (Math.abs(q - Math.round(q)) < 0.04);
        const f = Math.floor(q); const N = 2 * f + 1;
        const m = G.mc(N, [f, 2 * f, 2 * f - 1, 2 * f + 2], (x) => "$" + x + "$");
        return ["M", r`Due fenditure distanti $d=${G.n(d)}\ \mu\text{m}$ sono illuminate con luce di $\lambda=${G.n(lam * 1000)}\ \text{nm}$. Quanti massimi di interferenza (compreso quello centrale) si possono osservare complessivamente, considerando tutte le direzioni $|\sin\theta|<1$?`,
          m.good, m.bad, r`$\sin\theta=m\lambda/d<1$ implica $|m|<d/\lambda=${G.n(q)}$, quindi $m=0,\pm1,\dots,\pm${f}$: $${N}$ massimi.`];
      },
      () => {
        const k = G.int(1, 7);
        const val = 4 * Math.pow(Math.cos(k * Math.PI / 4), 2);
        const vv = Math.round(val);
        const all = [[0, r`$0$`], [1, r`$I_0$`], [2, r`$2I_0$`], [4, r`$4I_0$`]];
        const good = all.find((a) => a[0] === vv)[1];
        const bad = all.filter((a) => a[0] !== vv).map((a) => a[1]);
        return ["M", r`Due sorgenti coerenti e in fase, ciascuna di intensità $I_0$, illuminano un punto dello schermo; il cammino delle due onde differisce di $\Delta r=${k}\lambda/4$. L'intensità risultante nel punto è:`,
          good, bad, r`$\delta=\dfrac{2\pi}{\lambda}\Delta r=${k}\pi/2$ e $I=4I_0\cos^2\dfrac\delta2=4I_0\cos^2\dfrac{${k}\pi}{4}=${vv === 1 ? "" : G.n(vv)}${vv === 0 ? "" : "I_0"}${vv === 0 ? "0" : ""}$.`];
      },
      () => {
        const [a, b] = G.pick([[3, 4], [6, 8], [5, 12], [8, 15]]);
        const sw = Math.random() < 0.5; const A1 = sw ? b : a, A2 = sw ? a : b;
        const A = Math.sqrt(A1 * A1 + A2 * A2);
        const m = G.mc(A, [A1 + A2, Math.abs(A1 - A2), A1 * A1 + A2 * A2], (x) => "$" + G.n(x) + "$");
        return ["M", r`Due onde coerenti con la stessa pulsazione e direzione di oscillazione hanno ampiezze $A_1=${A1}$ e $A_2=${A2}$ (unità arbitrarie) e differenza di fase $\delta=\pi/2$. L'ampiezza dell'onda risultante è:`,
          m.good, m.bad, r`$A=\sqrt{A_1^2+A_2^2+2A_1A_2\cos\delta}=\sqrt{${A1 * A1}+${A2 * A2}}=${G.n(A)}$.`];
      },
      () => {
        let p, q; do { p = G.int(1, 4); q = G.int(1, 4); } while (p === q);
        const I1 = p * p, I2 = q * q; const mx = Math.random() < 0.5;
        if (mx) {
          const v = (p + q) * (p + q);
          const m = G.mc(v, [I1 + I2, p + q, Math.abs(I1 - I2), 2 * (I1 + I2)], IO);
          return ["M", r`Due onde coerenti hanno intensità $I_1=${I1}I_0$ e $I_2=${I2}I_0$. L'intensità massima ottenibile per interferenza costruttiva ($\delta=0$) è:`,
            m.good, m.bad, r`$I_{max}=(\sqrt{I_1}+\sqrt{I_2})^2=(${p}+${q})^2I_0=${v}I_0$.`];
        }
        const v = (p - q) * (p - q);
        const m = G.mc(v, [I1 + I2, Math.abs(I1 - I2), (p + q) * (p + q), I1 * I2], IO);
        return ["M", r`Due onde coerenti hanno intensità $I_1=${I1}I_0$ e $I_2=${I2}I_0$. L'intensità minima ottenibile per interferenza distruttiva ($\delta=\pi$) è:`,
          m.good, m.bad, r`$I_{min}=(\sqrt{I_1}-\sqrt{I_2})^2=(${p}-${q})^2I_0=${v}I_0$.`];
      },

      // --- N sorgenti, reticolo ---
      () => {
        const N = G.int(4, 12); const lam = G.rnd(450, 650, 50); const d = G.pick([2, 3, 4, 5]);
        const w = 2 * lam * 1e-9 / (N * d * 1e-6);
        const m = G.mc(w, [w / 2, w * N, 4 * lam * 1e-9 / (N * d * 1e-6), 2 * lam * 1e-9 / (d * 1e-6)], (x) => "$" + G.n(x) + "$");
        return ["D", r`Un reticolo è formato da $N=${N}$ fenditure di passo $d=${d}\ \mu\text{m}$, illuminate con $\lambda=${lam}\ \text{nm}$. La larghezza di un massimo principale, misurata come distanza in $\sin\theta$ tra i due minimi adiacenti, è:`,
          m.good, m.bad, r`I minimi più vicini sono a $\sin\theta=m\lambda/d\pm\lambda/(Nd)$, quindi $\Delta(\sin\theta)=\dfrac{2\lambda}{Nd}=${G.n(w)}$.`];
      },
      () => {
        const N = G.int(5, 12);
        if (Math.random() < 0.5) {
          const m = G.mc(N - 1, [N - 2, N, N + 1], (x) => "$" + x + "$");
          return ["F", r`Un reticolo ha $N=${N}$ fenditure. Quanti minimi di intensità ci sono tra due massimi principali consecutivi?`,
            m.good, m.bad, r`I minimi sono in $\sin\theta=m'\lambda/(Nd)$ con $m'\ne0,N,2N,\dots$: tra due massimi principali ce ne sono $N-1=${N - 1}$.`];
        }
        const m = G.mc(N - 2, [N - 1, N, N - 3], (x) => "$" + x + "$");
        return ["M", r`Un reticolo ha $N=${N}$ fenditure. Quanti massimi secondari ci sono tra due massimi principali consecutivi?`,
          m.good, m.bad, r`Tra due massimi principali ci sono $N-1$ minimi, quindi $N-2=${N - 2}$ massimi secondari (di intensità molto minore, $\sim1/N^2$).`];
      },
      () => {
        let n, lam, mm, s, t, cs;
        do { n = G.pick([300, 400, 500, 600]); lam = G.rnd(450, 650, 50); mm = G.int(1, 2); s = mm * lam * 1e-9 * n * 1e3;
          t = s <= 0.9 ? asd(s) : NaN; cs = far(t, [asd(lam * 1e-9 * n * 1e3 / mm), atd(s), asd(s / 2), acd(s)]); } while (s > 0.9 || s < 0.25 || cs.length < 3);
        const m = G.mc(t, cs, DEG());
        return ["M", r`Un reticolo ha $${n}\ \text{righe/mm}$ ed è illuminato perpendicolarmente con luce di $\lambda=${lam}\ \text{nm}$. L'angolo del massimo principale di ordine $m=${mm}$ è circa:`,
          m.good, m.bad, r`$d=\dfrac{1}{${n}}\ \text{mm}=${G.n(1000 / n)}\ \mu\text{m}$ e $\sin\theta=\dfrac{m\lambda}{d}=${G.n(s)}$, quindi $\theta\approx${G.n(t)}^\circ$.`];
      },
      () => {
        let n, lam, q;
        do { n = G.pick([200, 250, 300, 400, 500, 600]); lam = G.rnd(450, 650, 50); q = 1000 / n / (lam / 1000); } while (Math.abs(q - Math.round(q)) < 0.05);
        const mx = Math.floor(q);
        const m = G.mc(mx, [mx + 1, mx - 1, 2 * mx + 1], (x) => "$" + x + "$");
        return ["M", r`Un reticolo con $${n}\ \text{righe/mm}$ è illuminato con luce di $\lambda=${lam}\ \text{nm}$ (incidenza normale). Qual è l'ordine massimo $m$ di massimo principale osservabile da un lato?`,
          m.good, m.bad, r`Serve $\sin\theta=m\lambda/d<1$, cioè $m<d/\lambda=\dfrac{${G.n(1000 / n)}\ \mu\text{m}}{${G.n(lam / 1000)}\ \mu\text{m}}=${G.n(q)}$: $m_{max}=${mx}$.`];
      },
      () => {
        let n, mm, lam, s, c0;
        do { n = G.pick([500, 600]); mm = G.pick([1, 2]); lam = G.rnd(500, 600, 20); s = mm * lam * 1e-9 * n * 1e3; c0 = Math.sqrt(1 - s * s); } while (s < 0.45 || s > 0.88);
        const dl = G.pick([1, 2, 5]);
        const d = 1e-3 / n;
        const Dth = mm * dl * 1e-9 / (d * c0) * 1e3; // mrad
        const m = G.mc(Dth, [Dth * c0, Dth * c0 * c0, Dth / (mm * mm * c0 * c0)], U(r`\text{mrad}`));
        return ["D", r`Un reticolo da $${n}\ \text{righe/mm}$ è illuminato perpendicolarmente con luce contenente due righe, $\lambda=${lam}\ \text{nm}$ e $\lambda+\Delta\lambda$ con $\Delta\lambda=${dl}\ \text{nm}$. Usando $D=\dfrac{d\theta}{d\lambda}=\dfrac{m}{d\cos\theta}$, la separazione angolare delle due righe nell'ordine $m=${mm}$ è circa:`,
          m.good, m.bad, r`$\sin\theta=\dfrac{m\lambda}{d}=${G.n(s)}$, $\cos\theta=${G.n(c0)}$; $\Delta\theta\approx D\,\Delta\lambda=\dfrac{${mm}\cdot${dl}\cdot10^{-9}}{${G.n(d)}\cdot${G.n(c0)}}\approx${G.n(Dth)}\ \text{mrad}$.`];
      },
      () => {
        const N = G.pick([500, 1000, 2000, 5000, 10000]); const mm = G.pick([2, 3]);
        const R = mm * N;
        const m = G.mc(R, [N / mm, N + mm, mm * mm * N, N / (mm * mm)], (x) => "$" + G.n(x) + "$");
        return ["F", r`Un reticolo di diffrazione con $N=${G.n(N)}$ fenditure illuminate è usato nell'ordine $m=${mm}$. Il suo potere risolutivo $R=\lambda/\Delta\lambda$ vale:`,
          m.good, m.bad, r`$R=mN=${mm}\cdot${G.n(N)}=${G.n(R)}$.`];
      },
      () => {
        const lam = G.pick([500, 550, 600, 650]); const N = G.pick([1000, 2000, 5000, 10000]); const mm = G.pick([2, 3]);
        const dl = lam / (mm * N);
        const m = G.mc(dl, [lam / N, mm * lam / N, lam / mm], U(r`\text{nm}`));
        return ["M", r`Un reticolo con $N=${G.n(N)}$ fenditure è usato nell'ordine $m=${mm}$ intorno a $\lambda=${lam}\ \text{nm}$. La minima differenza di lunghezza d'onda $\Delta\lambda$ risolvibile (criterio di Rayleigh) è:`,
          m.good, m.bad, r`$\Delta\lambda=\dfrac{\lambda}{mN}=\dfrac{${lam}\ \text{nm}}{${mm}\cdot${G.n(N)}}\approx${G.n(dl)}\ \text{nm}$.`];
      },
      () => {
        const dl = G.pick([0.1, 0.2, 0.25, 0.5, 1]); const mm = G.pick([2, 3]);
        const N = 600 / (mm * dl);
        const m = G.mc(N, [600 / dl, mm * 600 / dl, 600 / (mm * mm * dl)], (x) => "$" + G.n(x) + "$");
        return ["M", r`Si vogliono risolvere (criterio di Rayleigh) due righe di lunghezza d'onda $\lambda=600\ \text{nm}$ e $\lambda+\Delta\lambda$ con $\Delta\lambda=${G.n(dl)}\ \text{nm}$ usando l'ordine $m=${mm}$ di un reticolo. Il numero minimo di fenditure illuminate è:`,
          m.good, m.bad, r`$R=\dfrac{\lambda}{\Delta\lambda}=${G.n(600 / dl)}=mN$ implica $N=\dfrac{${G.n(600 / dl)}}{${mm}}=${G.n(N)}$.`];
      },
      () => {
        const mm = G.pick([2, 3]); const l1 = 12 * G.int(50, 60); const mp = mm + 1;
        const l2 = l1 * mm / mp;
        const m = G.mc(l2, [l1 * mp / mm, l1 / mp, l1 / mm, l1 * mm / (mm + 2)], U(r`\text{nm}`));
        return ["D", r`In un reticolo la radiazione di lunghezza d'onda $\lambda_1=${l1}\ \text{nm}$ compare nell'ordine $m=${mm}$. Quale lunghezza d'onda $\lambda_2$ compare nella stessa direzione nell'ordine $m'=${mp}$?`,
          m.good, m.bad, r`$d\sin\theta=${mm}\lambda_1=${mp}\lambda_2$ implica $\lambda_2=\dfrac{${mm}}{${mp}}\cdot${l1}=${G.n(l2)}\ \text{nm}$.`];
      },

      // --- lamine sottili (lamina di indice n in aria, luce riflessa, incidenza quasi normale) ---
      () => {
        const l0 = G.rnd(450, 650, 10); const n = G.pick([1.33, 1.40, 1.50, 1.60]);
        const d = l0 / (4 * n);
        const m = G.mc(d, [l0 / (2 * n), l0 / 4, n * l0 / 4, l0 / n], U(r`\text{nm}`));
        return ["M", r`Una lamina sottile di indice $n=${G.n(n)}$, sospesa in aria, è illuminata quasi perpendicolarmente con luce di lunghezza d'onda nel vuoto $\lambda_0=${l0}\ \text{nm}$ e osservata in riflessione. Lo spessore minimo non nullo per cui la riflessione è massima è circa:`,
          m.good, m.bad, r`$\delta=\dfrac{4\pi nd}{\lambda_0}+\pi=2\pi$ implica $d_{min}=\dfrac{\lambda_0}{4n}=\dfrac{${l0}}{${G.n(4 * n)}}\approx${G.n(d)}\ \text{nm}$.`];
      },
      () => {
        const l0 = G.rnd(450, 650, 10); const n = G.pick([1.33, 1.40, 1.50, 1.60]);
        const d = l0 / (2 * n);
        const m = G.mc(d, [l0 / (4 * n), l0 / n, l0 / 2, 3 * l0 / (4 * n)], U(r`\text{nm}`));
        return ["M", r`Una lamina sottile di indice $n=${G.n(n)}$, sospesa in aria, è osservata in riflessione quasi normale con luce di $\lambda_0=${l0}\ \text{nm}$. Il più piccolo spessore non nullo per cui la luce riflessa si annulla (interferenza distruttiva) è circa:`,
          m.good, m.bad, r`$\delta=\dfrac{4\pi nd}{\lambda_0}+\pi=(2m'+1)\pi$ implica $d=m'\dfrac{\lambda_0}{2n}$; per $m'=1$ si ha $d=\dfrac{${l0}}{${G.n(2 * n)}}\approx${G.n(d)}\ \text{nm}$.`];
      },
      () => {
        let n, d, l0;
        do { n = G.pick([1.33, 1.40, 1.50]); d = G.rnd(90, 130, 5); l0 = 4 * n * d; } while (l0 < 450 || l0 > 700);
        const m = G.mc(l0, [2 * n * d, 4 * d / n, n * d, 8 * n * d], U(r`\text{nm}`));
        return ["M", r`Una lamina di spessore $d=${d}\ \text{nm}$ e indice $n=${G.n(n)}$, sospesa in aria, è osservata in riflessione quasi normale. La lunghezza d'onda nel vuoto riflessa con massima intensità nella condizione di spessore minimo ($d=\lambda_0/4n$) è:`,
          m.good, m.bad, r`$\lambda_0=4nd=4\cdot${G.n(n)}\cdot${d}\ \text{nm}=${G.n(l0)}\ \text{nm}$.`];
      },
      () => {
        const l0 = G.rnd(450, 650, 10); const n = G.pick([1.33, 1.40, 1.50, 1.60]); const k = G.int(2, 4);
        const d = k * l0 / (2 * n);
        const m = G.mc(d, [k * l0 / (4 * n), (2 * k - 1) * l0 / (4 * n), k * l0 / n, (2 * k + 1) * l0 / (4 * n)], U(r`\text{nm}`));
        return ["D", r`Una lamina di indice $n=${G.n(n)}$ in aria è osservata in riflessione quasi normale con $\lambda_0=${l0}\ \text{nm}$. La riflessione è nulla per $d=m'\lambda_0/(2n)$ con $m'=0,1,2,\dots$. Qual è lo spessore con $m'=${k}$?`,
          m.good, m.bad, r`$d=m'\dfrac{\lambda_0}{2n}=${k}\cdot\dfrac{${l0}}{${G.n(2 * n)}}\approx${G.n(d)}\ \text{nm}$.`];
      },

      // --- diffrazione da fenditura ---
      () => {
        let a, lam;
        let s, t, cs;
        do { a = G.pick([1.0, 1.5, 2.0, 2.5, 3.0, 4.0]); lam = G.rnd(450, 650, 50); s = lam / 1000 / a; t = asd(s);
          cs = far(t, [asd(s / 2), atd(s), acd(s), asd(Math.min(2 * s, 1) * 0.9)]); } while (s < 0.15 || cs.length < 3);
        const m = G.mc(t, cs, DEG());
        return ["F", r`Una fenditura di larghezza $a=${G.n(a)}\ \mu\text{m}$ è illuminata perpendicolarmente con luce di $\lambda=${lam}\ \text{nm}$. L'angolo del primo minimo di diffrazione è circa:`,
          m.good, m.bad, r`$\sin\theta_1=\dfrac{\lambda}{a}=${G.n(s)}$, quindi $\theta_1\approx${G.n(t)}^\circ$.`];
      },
      () => {
        const lam = G.rnd(450, 700, 10); const a = G.pick([0.05, 0.1, 0.2, 0.25, 0.5]); const L = G.pick([1.0, 1.5, 2.0, 3.0]);
        const w = 2 * lam * 1e-9 * L / (a * 1e-3) * 1e3;
        const m = G.mc(w, [w / 2, w * 2, w / 4, w * 4], U(r`\text{mm}`));
        return ["M", r`Una fenditura di larghezza $a=${G.n(a)}\ \text{mm}$ è illuminata con luce di $\lambda=${lam}\ \text{nm}$; lo schermo è a $L=${G.n(L)}\ \text{m}$. La larghezza del massimo centrale di diffrazione (distanza tra i primi due minimi, angoli piccoli) è:`,
          m.good, m.bad, r`$w=\dfrac{2\lambda L}{a}=\dfrac{2\cdot${G.n(lam * 1e-9)}\cdot${G.n(L)}}{${G.n(a * 1e-3)}}\approx${G.n(w)}\ \text{mm}$.`];
      },
      () => {
        const lam = G.rnd(450, 700, 50); const aT = G.pick([0.05, 0.1, 0.2, 0.25]); const L = G.pick([1.0, 1.5, 2.0, 3.0]);
        const wShown = Number((2 * lam * 1e-9 * L / (aT * 1e-3) * 1e3).toPrecision(3)); // mm
        const a = 2 * lam * 1e-9 * L / (wShown * 1e-3) * 1e3; // mm
        const m = G.mc(a, [a / 2, a * 2, a / 4, a * 4], U(r`\text{mm}`));
        return ["D", r`Con luce di $\lambda=${lam}\ \text{nm}$ e schermo a $L=${G.n(L)}\ \text{m}$, il massimo centrale di diffrazione di una fenditura risulta largo $w=${G.n(wShown)}\ \text{mm}$ (tra i primi due minimi, angoli piccoli). La larghezza della fenditura è circa:`,
          m.good, m.bad, r`$w=\dfrac{2\lambda L}{a}$ implica $a=\dfrac{2\lambda L}{w}=\dfrac{2\cdot${G.n(lam * 1e-9)}\cdot${G.n(L)}}{${G.n(wShown * 1e-3)}}\approx${G.n(a)}\ \text{mm}$.`];
      },
      () => {
        const k = G.int(2, 4); const w = G.rnd(20, 80, 5) / 10;
        const m = G.mc(k * w, [w / k, k * k * w, w, k * w + w], U(r`\text{mm}`));
        return ["F", r`Per una certa fenditura il massimo centrale di diffrazione è largo $${G.n(w)}\ \text{mm}$ sullo schermo. La larghezza della fenditura viene ridotta a $1/${k}$ del valore iniziale (stessa $\lambda$, stessa distanza). La nuova larghezza del massimo centrale è:`,
          m.good, m.bad, r`$w\propto\lambda L/a$ è inversamente proporzionale ad $a$: $w'=${k}w=${G.n(k * w)}\ \text{mm}$.`];
      },
      () => {
        const r0 = G.int(2, 5); const a = G.pick([1, 1.5, 2, 2.5]);
        const m = G.mc(r0, [r0 - 1, r0 + 1, 2 * r0], (x) => "$" + x + "$");
        return ["M", r`Un reticolo ha fenditure di larghezza $a=${G.n(a)}\ \mu\text{m}$ e passo $d=${G.n(r0 * a)}\ \mu\text{m}$. Qual è il primo ordine di massimo principale di interferenza ($m>0$) soppresso da un minimo di diffrazione?`,
          m.good, m.bad, r`Il massimo $d\sin\theta=m\lambda$ coincide con il minimo $a\sin\theta=m'\lambda$ se $m/m'=d/a=${r0}$: il primo ordine mancante è $m=${r0}$.`];
      },
      () => {
        const r0 = G.int(2, 5); const a = G.pick([1, 1.5, 2, 2.5]);
        const m = G.mc(2 * r0 - 1, [2 * r0 + 1, 2 * r0, r0, 2 * r0 - 2], (x) => "$" + x + "$");
        return ["D", r`Un reticolo ha fenditure di larghezza $a=${G.n(a)}\ \mu\text{m}$ e passo $d=${G.n(r0 * a)}\ \mu\text{m}$. Quanti massimi principali di interferenza (compreso quello centrale) sono visibili all'interno del massimo centrale di diffrazione?`,
          m.good, m.bad, r`Il massimo centrale di diffrazione arriva fino a $\sin\theta=\lambda/a$; gli ordini $m$ con $m\lambda/d<\lambda/a$, cioè $|m|<d/a=${r0}$, sono visibili ($m=0,\pm1,\dots,\pm${r0 - 1}$); l'ordine $\pm${r0}$ cade sul minimo. Totale $2\cdot${r0}-1=${2 * r0 - 1}$.`];
      },
    ]
  });
})();
