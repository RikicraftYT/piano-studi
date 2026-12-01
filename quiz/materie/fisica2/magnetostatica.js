registerTopic("magnetostatica", (() => {
  const mu = 4 * Math.PI * 1e-7, e = 1.6e-19, mp = 1.67e-27, me = 9.11e-31;
  const P = (x, u) => "$" + G.u(x, u) + "$";
  const f = (u) => (x) => P(x, u);
  return {
    name: "Magnetostatica",
    blurb: "Forza di Lorentz, moto in campo B, forze su fili e spire, dipolo magnetico, effetto Hall, Biot–Savart, Ampère, potenziale vettore",
    questions: [
      ["F", r`La legge di Gauss per il campo magnetico afferma che:`,
        r`il flusso di $\vec B$ attraverso qualsiasi superficie chiusa è nullo`,
        [r`il flusso di $\vec B$ attraverso una superficie chiusa vale $\mu_0 i$`, r`il flusso di $\vec B$ attraverso una superficie chiusa vale $q/\varepsilon_0$`, r`il flusso dipende dal numero di poli racchiusi`],
        r`$\nabla\cdot\vec B=0$: non esistono monopoli magnetici e le linee di $\vec B$ sono chiuse.`],
      ["F", r`La forza magnetica su una carica puntiforme in moto:`,
        r`è perpendicolare alla velocità e non compie lavoro`, [r`è parallela alla velocità`, r`compie lavoro positivo e aumenta l'energia cinetica`, r`è parallela a $\vec B$`],
        r`$\vec F=q\vec v\times\vec B\perp\vec v$, quindi $\vec F\cdot\vec v=0$: la potenza è nulla e $|\vec v|$ non cambia.`],
      ["M", r`Una particella carica entra in un campo $\vec B$ uniforme con velocità perpendicolare a $\vec B$. Raddoppiando la velocità iniziale, raggio $r$ e periodo $T$ dell'orbita:`,
        r`$r$ raddoppia e $T$ resta invariato`, [r`$r$ resta invariato e $T$ si dimezza`, r`$r$ e $T$ raddoppiano`, r`$r$ quadruplica e $T$ resta invariato`],
        r`$r=\dfrac{mv}{qB}\propto v$, mentre $T=\dfrac{2\pi m}{qB}$ non dipende da $v$.`],
      ["M", r`Un protone ($m\approx1{,}67\cdot10^{-27}\ \text{kg}$) con $v=10^{6}\ \text{m/s}$ entra perpendicolarmente in un campo $B=0{,}1\ \text{T}$. Il raggio dell'orbita è circa:`,
        r`$10\ \text{cm}$`, [r`$1\ \text{cm}$`, r`$1\ \text{m}$`, r`$2\ \text{cm}$`],
        r`$r=\dfrac{mv}{eB}=\dfrac{1{,}67\cdot10^{-27}\cdot10^6}{1{,}6\cdot10^{-19}\cdot0{,}1}\approx0{,}10\ \text{m}$.`],
      ["M", r`Un protone si muove in un campo $B=1\ \text{T}$. La frequenza di ciclotrone $f=\dfrac{eB}{2\pi m}$ vale circa:`,
        r`$15\ \text{MHz}$`, [r`$1{,}5\ \text{MHz}$`, r`$150\ \text{MHz}$`, r`$28\ \text{GHz}$`],
        r`$f=\dfrac{1{,}6\cdot10^{-19}}{2\pi\cdot1{,}67\cdot10^{-27}}\approx1{,}5\cdot10^{7}\ \text{Hz}$. Il valore $28\ \text{GHz}$ è invece quello di un elettrone.`],
      ["D", r`Una particella ha velocità con una componente $v_\perp$ perpendicolare a $\vec B$ e una $v_\parallel$ parallela. Il passo dell'elica descritta dipende:`,
        r`da $v_\parallel$ (oltre che da $m/(qB)$), non da $v_\perp$`, [r`solo da $v_\perp$`, r`dal solo modulo di $\vec v$`, r`non dipende da $B$`],
        r`Il passo è $v_\parallel T=\dfrac{2\pi m v_\parallel}{qB}$: $v_\perp$ determina il raggio, ma il periodo $T$ non ne dipende.`],
      ["M", r`Una carica positiva $q=2\ \mu\text{C}$ ha velocità $\vec v=(0,2,0)\ \text{m/s}$ in un campo $\vec B=(0,0,0{,}5)\ \text{T}$. La forza magnetica è:`,
        r`$2\ \mu\text{N}$ diretta lungo $+\hat x$`, [r`$2\ \mu\text{N}$ diretta lungo $-\hat x$`, r`$2\ \mu\text{N}$ diretta lungo $\hat y$`, r`nulla`],
        r`$\vec v\times\vec B=(2\cdot0{,}5,\,0,\,0)=(1,0,0)\ \text{T}\cdot\text{m/s}$, quindi $\vec F=q\,\vec v\times\vec B=2\cdot10^{-6}\ \hat x\ \text{N}$.`],
      ["M", r`In un selettore di velocità sono presenti $E=2000\ \text{V/m}$ e $B=0{,}01\ \text{T}$, perpendicolari. Le particelle che attraversano il selettore senza deviare hanno velocità:`,
        r`$2\cdot10^{5}\ \text{m/s}$`, [r`$2\cdot10^{-5}\ \text{m/s}$`, r`$2\cdot10^{3}\ \text{m/s}$`, r`$2\cdot10^{7}\ \text{m/s}$`],
        r`Equilibrio delle forze $qE=qvB$, quindi $v=E/B=2000/0{,}01=2\cdot10^5\ \text{m/s}$, indipendente da $q$ e $m$.`],
      ["D", r`Due ioni con la stessa carica e la stessa velocità, di masse $m$ e $2m$, entrano perpendicolarmente nello stesso campo $\vec B$. Il rapporto dei raggi $r_{2m}/r_m$ è:`,
        r`$2$`, [r`$1$`, r`$1/2$`, r`$4$`],
        r`$r=mv/(qB)\propto m$ a parità di $q$, $v$, $B$: il principio dello spettrometro di massa.`],
      ["M", r`Un tratto rettilineo di filo lungo $0{,}5\ \text{m}$, percorso da $4\ \text{A}$, è perpendicolare a un campo $B=0{,}2\ \text{T}$. La forza sul filo vale:`,
        r`$0{,}4\ \text{N}$`, [r`$0{,}04\ \text{N}$`, r`$4\ \text{N}$`, r`$0{,}1\ \text{N}$`],
        r`$F=iLB\sin90^\circ=4\cdot0{,}5\cdot0{,}2=0{,}4\ \text{N}$.`],
      ["F", r`Un filo rettilineo percorso da corrente è parallelo a un campo magnetico uniforme. La forza magnetica sul filo è:`,
        r`nulla`, [r`massima`, r`pari a $iLB/2$`, r`diretta lungo il filo`],
        r`$\vec F=i\vec L\times\vec B=0$ se $\vec L\parallel\vec B$.`],
      ["D", r`Una spira percorsa da corrente, in un campo $\vec B$ uniforme, subisce:`,
        r`forza risultante nulla e momento $\vec M=\vec m\times\vec B$`, [r`forza risultante non nulla e momento nullo`, r`solo una forza lungo $\vec B$`, r`nessuna azione, qualunque sia l'orientamento`],
        r`Le forze sui lati si compensano ($\oint d\vec l=0$), ma formano una coppia con momento $\vec m\times\vec B$, con $\vec m=i\Sigma\hat n$.`],
      ["M", r`Una spira quadrata di lato $5\ \text{cm}$ ha $N=10$ spire percorse da $3\ \text{A}$. Il modulo del momento magnetico è:`,
        r`$0{,}075\ \text{A}\cdot\text{m}^2$`, [r`$7{,}5\cdot10^{-3}\ \text{A}\cdot\text{m}^2$`, r`$0{,}75\ \text{A}\cdot\text{m}^2$`, r`$0{,}3\ \text{A}\cdot\text{m}^2$`],
        r`$m=N i\Sigma=10\cdot3\cdot(0{,}05)^2=0{,}075\ \text{A}\cdot\text{m}^2$.`],
      ["D", r`Una spira circolare di raggio $10\ \text{cm}$, percorsa da $2\ \text{A}$, ha normale perpendicolare a un campo $B=0{,}5\ \text{T}$. Il momento meccanico vale:`,
        r`$3{,}14\cdot10^{-2}\ \text{N}\cdot\text{m}$`, [r`$0$`, r`$1{,}57\cdot10^{-2}\ \text{N}\cdot\text{m}$`, r`$6{,}28\cdot10^{-2}\ \text{N}\cdot\text{m}$`],
        r`$m=i\pi r^2\approx6{,}28\cdot10^{-2}\ \text{A}\cdot\text{m}^2$; con $\vec m\perp\vec B$, $M=mB=3{,}14\cdot10^{-2}\ \text{N}\cdot\text{m}$ (massimo).`],
      ["M", r`L'energia potenziale di una spira (dipolo magnetico) in un campo uniforme $\vec B$ è minima quando:`,
        r`$\vec m$ è parallelo ed equiverso a $\vec B$ (con $U=-mB$)`, [r`$\vec m$ è antiparallelo a $\vec B$`, r`$\vec m$ è perpendicolare a $\vec B$`, r`$\vec m$ è nullo`],
        r`$U=-\vec m\cdot\vec B=-mB\cos\theta$ è minima a $\theta=0$ (equilibrio stabile) e massima a $\theta=\pi$ (instabile).`],
      ["M", r`Nell'effetto Hall, il segno della tensione di Hall permette di determinare:`,
        r`il segno dei portatori di carica`, [r`la resistività del materiale`, r`la velocità termica dei portatori`, r`la capacità del campione`],
        r`La polarità del campo di Hall dipende dal segno di $q$ nella forza $q\vec v_d\times\vec B$, perciò distingue conduzione per elettroni o per lacune.`],
      ["M", r`Nell'effetto Hall $E_H=v_dB$. Con $v_d=10^{-4}\ \text{m/s}$ e $B=0{,}5\ \text{T}$, il campo di Hall vale:`,
        r`$5\cdot10^{-5}\ \text{V/m}$`, [r`$2\cdot10^{-4}\ \text{V/m}$`, r`$5\cdot10^{-3}\ \text{V/m}$`, r`$5\cdot10^{-9}\ \text{V/m}$`],
        r`$E_H=v_dB=10^{-4}\cdot0{,}5=5\cdot10^{-5}\ \text{V/m}$. L'equilibrio con la forza magnetica è $qE_H=qv_dB$.`],
      ["D", r`Nell'effetto Hall $E_H=\dfrac{iB}{nea}$. A parità di corrente e campo, se la densità di portatori $n$ aumenta di un fattore $10$, $E_H$:`,
        r`diminuisce di un fattore $10$`, [r`aumenta di un fattore $10$`, r`resta invariato`, r`si annulla`],
        r`$E_H\propto1/n$: a pari $i$, più portatori significano velocità di deriva minore. Perciò l'effetto è più marcato nei semiconduttori che nei metalli.`],
      ["F", r`Spezzando in due una calamita a barra, si ottiene:`,
        r`due calamite, ciascuna con un polo nord e un polo sud`,
        [r`un polo nord isolato e un polo sud isolato`, r`due pezzi non magnetizzati`, r`una calamita con soli poli nord e una con soli poli sud`],
        r`Non esistono monopoli magnetici: la struttura elementare è il dipolo e il campo è solenoidale ($\nabla\cdot\vec B=0$).`],
      ["M", r`In un tubo di flusso del campo magnetico (inviluppo delle linee di campo tangenti a una linea chiusa), il flusso di $\vec B$ attraverso le diverse sezioni del tubo:`,
        r`è lo stesso per ogni sezione, anche se $B$ varia`,
        [r`cresce dove le linee si diradano`, r`diminuisce allontanandosi dalla sorgente`, r`è nullo solo nella sezione centrale`],
        r`Da $\oint\vec B\cdot\hat u_n\,d\Sigma=0$ applicato al tubo, il flusso entrante in una sezione eguaglia quello uscente dall'altra; dove la sezione si restringe, $B$ aumenta.`],
      ["F", r`Una carica positiva si muove in un campo $\vec B$ uniforme perpendicolare alla velocità. La velocità angolare $\vec\omega$ del moto circolare è:`,
        r`parallela a $\vec B$ e di verso opposto`,
        [r`parallela a $\vec B$ e concorde`, r`perpendicolare a $\vec B$`, r`parallela alla velocità $\vec v$`],
        r`Da $q\vec v\times\vec B=m\vec\omega\times\vec v$ si ricava $\vec\omega=-\dfrac{q}{m}\vec B$: opposta a $\vec B$ per $q>0$, concorde per $q<0$.`],
      ["M", r`Una particella ha velocità di modulo $v$ che forma un angolo $\theta$ con un campo $\vec B$ uniforme. Raggio e passo dell'elica descritta sono proporzionali rispettivamente a:`,
        r`$\sin\theta$ e $\cos\theta$`,
        [r`$\cos\theta$ e $\sin\theta$`, r`$\sin\theta$ e $\sin\theta$`, r`$\cos\theta$ e $\cos\theta$`],
        r`$r=\dfrac{mv\sin\theta}{qB}$ dipende da $v_\perp$, mentre il passo $p=v\cos\theta\,\dfrac{2\pi m}{qB}$ dipende da $v_\parallel$.`],
      ["M", r`In una bottiglia magnetica, l'inversione del moto lungo l'asse agli estremi (specchio magnetico) è dovuta:`,
        r`alla componente radiale di $\vec B$, che produce una forza con componente assiale verso il centro`,
        [r`a un campo elettrico presente agli estremi`, r`al lavoro negativo della forza magnetica, che frena la particella`, r`alla componente assiale di $\vec B$, che frena direttamente la particella`],
        r`La forza $q\vec v\times\vec B_r$ ha una componente lungo l'asse diretta verso la zona centrale. La forza magnetica non compie lavoro: $|\vec v|$ resta costante e cambia solo la direzione.`],
      ["M", r`Un protone e un elettrone entrano con la stessa velocità, perpendicolare allo stesso campo $\vec B$ uniforme. Rispetto all'elettrone, il protone descrive un'orbita:`,
        r`circa $1800$ volte più grande e percorsa in verso opposto`,
        [r`circa $1800$ volte più grande e percorsa nello stesso verso`, r`circa $43$ volte più grande e percorsa in verso opposto`, r`di raggio uguale e percorsa in verso opposto`],
        r`$r=mv/(eB)\propto m$ e $m_p/m_e\approx1{,}67\cdot10^{-27}/9{,}11\cdot10^{-31}\approx1800$; le cariche sono di segno opposto, quindi i versi di rotazione sono opposti.`],
      ["M", r`Una particella, accelerata da ferma da una differenza di potenziale $V$, entra perpendicolarmente in un campo $\vec B$ uniforme. Quadruplicando $V$, il raggio dell'orbita:`,
        r`raddoppia`,
        [r`quadruplica`, r`si moltiplica per $\sqrt2$`, r`resta invariato`],
        r`$qV=\tfrac12mv^2$ dà $v=\sqrt{2qV/m}\propto\sqrt V$ e $r=\dfrac{mv}{qB}\propto v$: se $V\to4V$, allora $r\to2r$.`],
      ["M", r`In un selettore di velocità con $\vec E$ e $\vec B$ perpendicolari, una particella positiva con $v>E/B$ viene deviata:`,
        r`nel verso della forza magnetica, perché $qvB>qE$`,
        [r`nel verso della forza elettrica, perché $qE>qvB$`, r`non viene deviata, perché le due forze si equilibrano comunque`, r`lungo la direzione di $\vec B$`],
        r`Le due forze sono opposte e la velocità filtrata è $v=E/B$: se $v$ è maggiore, prevale la forza magnetica $qvB$.`],
      ["F", r`La seconda legge elementare di Laplace esprime la forza su un elemento $d\vec s$ di filo percorso da corrente $i$ come:`,
        r`$d\vec F=i\,d\vec s\times\vec B$`,
        [r`$d\vec F=i\,\vec B\times d\vec s$`, r`$d\vec F=i\,d\vec s\cdot\vec B$`, r`$d\vec B=\dfrac{\mu_0}{4\pi}\dfrac{i\,d\vec s\times\hat u_r}{r^2}$`],
        r`La forza di Lorentz sui portatori, sommata nel volume $d\Sigma\,ds$, dà $d\vec F=\vec j\,d\Sigma\,ds\times\vec B=i\,d\vec s\times\vec B$. L'ultima espressione è invece la prima legge di Laplace per il campo.`],
      ["M", r`Un filo a forma di semicirconferenza di raggio $R$, percorso da corrente $i$, giace in un piano perpendicolare a un campo $\vec B$ uniforme. Il modulo della forza totale sul filo è:`,
        r`$2iRB$`,
        [r`$\pi iRB$`, r`$iRB$`, r`$0$`],
        r`In campo uniforme $\vec F=i\,\vec{PQ}\times\vec B$ dipende solo dagli estremi: $PQ=2R$ è perpendicolare a $\vec B$, quindi $F=2iRB$.`],
      ["M", r`Una spira con momento magnetico $\vec m$ antiparallelo a un campo $\vec B$ uniforme:`,
        r`ha momento meccanico nullo, ma è in equilibrio instabile`,
        [r`ha momento meccanico massimo`, r`è in equilibrio stabile`, r`ha energia potenziale minima $U=-mB$`],
        r`$\vec M=\vec m\times\vec B=0$ per $\theta=\pi$, ma $U=-mB\cos\theta=+mB$ è massima: una piccola perturbazione la fa ruotare verso $\theta=0$.`],
      ["F", r`Una spira ha $\vec m$ che forma un angolo di $30^\circ$ con un campo $\vec B$ uniforme. Rispetto al valore massimo $mB$, il modulo del momento meccanico è:`,
        r`la metà`,
        [r`$\sqrt3/2$ del massimo`, r`nullo`, r`uguale al massimo`],
        r`$M=mB\sin30^\circ=mB/2$. Il massimo si ha per $\vec m\perp\vec B$.`],
      ["D", r`Il lavoro minimo per ruotare una spira di momento magnetico $m$ da $\vec m\parallel\vec B$ (concorde) a $\vec m$ antiparallelo a $\vec B$ è:`,
        r`$2mB$`,
        [r`$mB$`, r`$0$`, r`$4mB$`],
        r`$W=\Delta U=mB-(-mB)=2mB$, con $U=-\vec m\cdot\vec B$.`],
      ["D", r`Una piccola spira con $\vec m$ concorde a $\vec B$ si trova in un campo non uniforme. Oltre a ruotare, essa tende a spostarsi:`,
        r`verso la regione di campo più intenso`,
        [r`verso la regione di campo meno intenso`, r`perpendicolarmente alle linee di $\vec B$`, r`non risente di alcuna forza`],
        r`$\vec F=-\nabla U=\nabla(\vec m\cdot\vec B)$: con $\vec m\parallel\vec B$ la forza punta verso il massimo di $B$ (massimo flusso concatenato).`],
      ["M", r`Una spira piana è percorsa da corrente in senso antiorario per un osservatore che la guarda dall'alto. Il suo momento magnetico $\vec m=i\Sigma\,\hat u_n$ è diretto:`,
        r`verso l'osservatore (verso l'alto)`,
        [r`via dall'osservatore (verso il basso)`, r`nel piano della spira, lungo la corrente`, r`radialmente verso il centro della spira`],
        r`Per la regola della vite destrorsa, una corrente antioraria fa avanzare la vite verso l'osservatore.`],
      ["D", r`Un conduttore a nastro è percorso da corrente lungo $+\hat x$, con $\vec B$ lungo $+\hat z$. I portatori di carica sono elettroni. Quale faccia si carica negativamente?`,
        r`la faccia a $-y$`,
        [r`la faccia a $+y$`, r`la faccia a $+z$`, r`la faccia a $-z$`],
        r`La forza è $\propto \hat x\times\hat z=-\hat y$ per qualunque segno dei portatori (gli elettroni hanno $\vec v_d$ lungo $-\hat x$ e $q<0$): si accumulano su $-y$. Con portatori positivi la stessa faccia sarebbe positiva.`],
      ["F", r`Per la prima legge elementare di Laplace, il campo $d\vec B$ generato da un elemento di corrente $i\,d\vec s$ a distanza $r$ è:`,
        r`perpendicolare sia a $d\vec s$ sia a $\hat u_r$, con modulo $\propto1/r^2$`,
        [r`parallelo a $d\vec s$, con modulo $\propto1/r^2$`, r`perpendicolare sia a $d\vec s$ sia a $\hat u_r$, con modulo $\propto1/r$`, r`diretto lungo $\hat u_r$, con modulo $\propto1/r^2$`],
        r`$d\vec B=\dfrac{\mu_0}{4\pi}\dfrac{i\,d\vec s\times\hat u_r}{r^2}$.`],
      ["F", r`Un elemento di corrente $i\,d\vec s$ genera un campo $d\vec B$ in un punto che si trova sulla retta contenente $d\vec s$. In quel punto $dB$ è:`,
        r`nullo`,
        [r`massimo`, r`diretto lungo $d\vec s$`, r`pari a $\dfrac{\mu_0 i\,ds}{4\pi r^2}$ in ogni caso`],
        r`$|d\vec s\times\hat u_r|=ds\sin\theta=0$ per $\theta=0$ o $\theta=\pi$.`],
      ["M", r`Una carica puntiforme in moto con $v\ll c$ produce un campo elettrico $\vec E$ e un campo magnetico $\vec B$. Tra i due vale:`,
        r`$\vec B=\dfrac{1}{c^2}\,\vec v\times\vec E$`,
        [r`$\vec B=c^2\,\vec v\times\vec E$`, r`$\vec B=\dfrac1c\,\vec E$`, r`$\vec B=\vec v\times\vec E$`],
        r`Da $\vec B=\mu_0\,\vec v\times\varepsilon_0\vec E$ e $\mu_0\varepsilon_0=1/c^2$. Di conseguenza $B/E=v/c^2$ è molto piccolo per $v\ll c$.`],
      ["M", r`Il campo di un filo di lunghezza $2a$, in un punto del piano meridiano a distanza $R$ dal filo, è $B=\dfrac{\mu_0 i a}{2\pi R\sqrt{R^2+a^2}}$. Per $R\ll a$ esso tende a:`,
        r`$\dfrac{\mu_0 i}{2\pi R}$`,
        [r`$\dfrac{\mu_0 i}{4\pi R}$`, r`$\dfrac{\mu_0 i}{2\pi a}$`, r`$\dfrac{\mu_0 i a}{2\pi R^2}$`],
        r`Per $a\gg R$: $\sqrt{R^2+a^2}\simeq a$ e $B\to\dfrac{\mu_0 i}{2\pi R}$ (filo indefinito). L'ultima espressione è invece il limite $R\gg a$.`],
      ["M", r`Sull'asse di una spira circolare di raggio $R$, a distanza $x\gg R$ dal centro, il campo magnetico decresce come:`,
        r`$1/x^3$`,
        [r`$1/x^2$`, r`$1/x$`, r`$1/x^4$`],
        r`$B=\dfrac{\mu_0 iR^2}{2(R^2+x^2)^{3/2}}\simeq\dfrac{\mu_0 iR^2}{2x^3}=\dfrac{\mu_0}{4\pi}\dfrac{2m}{x^3}$: andamento da dipolo.`],
      ["F", r`All'interno di un solenoide rettilineo indefinito percorso da corrente, il campo magnetico:`,
        r`è uniforme e parallelo all'asse, indipendentemente dalla distanza dall'asse`,
        [r`è massimo sull'asse e diminuisce verso le spire`, r`cresce linearmente con la distanza dall'asse`, r`decresce come $1/r$ allontanandosi dall'asse`],
        r`Dalla legge di Ampère su un rettangolo in parte interno e in parte esterno (dove $B=0$): $Bh=\mu_0 nhi$, quindi $B=\mu_0 ni$ in ogni punto interno.`],
      ["M", r`All'interno di un solenoide toroidale con $N$ spire percorse da $i$, il campo a distanza $r$ dall'asse del toro è:`,
        r`$B=\dfrac{\mu_0 Ni}{2\pi r}$, decrescente con $r$`,
        [r`$B=\mu_0 Ni$, uniforme`, r`$B=\dfrac{\mu_0 Ni}{2\pi}\,r$, crescente con $r$`, r`$B=\dfrac{\mu_0 i}{2\pi r}$, decrescente con $r$`],
        r`Percorso circolare di raggio $r$: $B\cdot2\pi r=\mu_0 Ni$, perché sono concatenate $N$ correnti.`],
      ["D", r`Il campo all'esterno di un solenoide toroidale ideale è nullo perché:`,
        r`una circonferenza esterna concatena correnti con somma algebrica nulla`,
        [r`le linee di $\vec B$ sono parallele all'asse`, r`$\nabla\cdot\vec B=0$ implica $\vec B=0$ fuori dal toro`, r`il toro è schermato dal materiale delle spire`],
        r`Fuori dal toro il percorso circolare concatena le stesse correnti entranti e uscenti (versi opposti): $i_c=0$ e, per simmetria, $B=0$.`],
      ["F", r`Due fili rettilinei paralleli sono percorsi da correnti concordi. Tra essi si esercita una forza:`,
        r`attrattiva`,
        [r`repulsiva`, r`nulla`, r`perpendicolare al piano dei due fili`],
        r`Il campo di un filo è perpendicolare al piano dei fili e la forza $i\,d\vec s\times\vec B$ sull'altro punta verso il primo. Con correnti opposte la forza sarebbe repulsiva.`],
      ["M", r`Due fili rettilinei indefiniti e paralleli, a distanza $1\ \text{m}$ e percorsi ciascuno da $1\ \text{A}$, si attraggono con forza per unità di lunghezza:`,
        r`$2\cdot10^{-7}\ \text{N/m}$`,
        [r`$4\pi\cdot10^{-7}\ \text{N/m}$`, r`$10^{-7}\ \text{N/m}$`, r`$2\pi\cdot10^{-7}\ \text{N/m}$`],
        r`$\dfrac{F}{\ell}=\dfrac{\mu_0 i_1i_2}{2\pi r}=\dfrac{4\pi\cdot10^{-7}}{2\pi}=2\cdot10^{-7}\ \text{N/m}$.`],
      ["D", r`Per due elementi di circuito $i_1d\vec s_1$ e $i_2d\vec s_2$, le forze elementari $d\vec F_{1,2}$ e $d\vec F_{2,1}$ calcolate con le leggi di Laplace:`,
        r`in generale non sono opposte, ma lo sono le forze totali tra due circuiti chiusi`,
        [r`sono sempre opposte, elemento per elemento`, r`sono sempre uguali e concordi`, r`non sono opposte nemmeno le forze totali tra circuiti chiusi`],
        r`Le espressioni elementari contengono doppi prodotti vettoriali non simmetrici; integrando sui due circuiti chiusi si ottiene $\vec F_{1,2}=-\vec F_{2,1}$.`],
      ["D", r`La circuitazione di $\vec B$ lungo un percorso chiuso $\gamma$ è nulla. Si può concludere che:`,
        r`la somma algebrica delle correnti concatenate con $\gamma$ è nulla`,
        [r`$\vec B$ è nullo in ogni punto di $\gamma$`, r`non vi sono correnti nello spazio`, r`$\gamma$ non è attraversato da linee di campo`],
        r`$\oint\vec B\cdot d\vec s=\mu_0 i_c$ implica solo $i_c=0$; $\vec B$ può essere non nullo su $\gamma$ (per esempio se $\gamma$ non concatena un filo vicino).`],
      ["F", r`Un conduttore cilindrico indefinito di raggio $R$ è percorso da corrente $i$ distribuita uniformemente. L'andamento di $B(r)$ è:`,
        r`crescente linearmente per $r<R$, decrescente come $1/r$ per $r>R$`,
        [r`costante per $r<R$, decrescente come $1/r$ per $r>R$`, r`nullo per $r<R$, decrescente come $1/r$ per $r>R$`, r`decrescente come $1/r$ per ogni $r$`],
        r`Per $r<R$: $B\,2\pi r=\mu_0 i\,\dfrac{r^2}{R^2}$, cioè $B=\dfrac{\mu_0 ir}{2\pi R^2}$; per $r>R$: $B=\dfrac{\mu_0 i}{2\pi r}$.`],
      ["F", r`In un conduttore cilindrico cavo (corrente sulla superficie, raggio $R$), il campo magnetico nella cavità ($r<R$) è:`,
        r`nullo`,
        [r`$\dfrac{\mu_0 i}{2\pi R}$`, r`$\dfrac{\mu_0 i}{2\pi r}$`, r`$\dfrac{\mu_0 i\,r}{2\pi R^2}$`],
        r`Un percorso circolare con $r<R$ non concatena alcuna corrente: $B\cdot2\pi r=0$.`],
      ["F", r`Un piano indefinito è percorso da corrente uniforme con densità lineare $j_s$. A distanza $d$ dal piano, il campo ha modulo:`,
        r`$\dfrac{\mu_0 j_s}{2}$, indipendente da $d$`,
        [r`$\mu_0 j_s$, indipendente da $d$`, r`$\dfrac{\mu_0 j_s}{2\pi d}$`, r`$\dfrac{\mu_0 j_s}{4\pi d}$`],
        r`Ampère su un rettangolo: $2Bh=\mu_0 j_sh$, quindi $B=\mu_0 j_s/2$, uniforme e parallelo al piano.`],
      ["D", r`Attraversando un piano con densità lineare di corrente $j_s$, la componente di $\vec B$ parallela al piano subisce un salto:`,
        r`$\Delta B=\mu_0 j_s$`,
        [r`$\Delta B=\mu_0 j_s/2$`, r`$\Delta B=0$ (il campo è continuo)`, r`$\Delta B=\mu_0 j_s/(2\pi)$`],
        r`Il campo vale $\mu_0 j_s/2$ da un lato e ha lo stesso modulo, ma verso opposto, dall'altro: il salto è $\mu_0 j_s$.`],
      ["D", r`Il campo magnetico può essere scritto come $\vec B=\nabla\times\vec A$ perché:`,
        r`$\nabla\cdot\vec B=0$`,
        [r`$\nabla\times\vec B=0$`, r`$\vec B$ è un campo conservativo`, r`$\vec j=0$`],
        r`La divergenza di un rotore è identicamente nulla. Il rotore di $\vec B$ non lo è ($\nabla\times\vec B=\mu_0\vec j$), perciò non esiste un potenziale scalare come in elettrostatica.`],
      ["D", r`Il potenziale vettore è definito a meno di un gradiente: $\vec A'=\vec A+\nabla s$ descrive lo stesso campo magnetico perché:`,
        r`$\nabla\times\nabla s=0$`,
        [r`$\nabla\cdot\nabla s=0$`, r`$\nabla s$ è sempre costante`, r`$\nabla\times\vec A=0$`],
        r`$\nabla\times\vec A'=\nabla\times\vec A+\nabla\times\nabla s=\nabla\times\vec A=\vec B$.`],
      ["D", r`Nel gauge di Coulomb ($\nabla\cdot\vec A=0$), in magnetostatica il potenziale vettore soddisfa:`,
        r`$\nabla^2\vec A=-\mu_0\vec j$`,
        [r`$\nabla^2\vec A=\mu_0\vec j$`, r`$\nabla^2\vec A=-\mu_0\vec j/\varepsilon_0$`, r`$\nabla\times\vec A=\mu_0\vec j$`],
        r`$\nabla\times(\nabla\times\vec A)=\nabla(\nabla\cdot\vec A)-\nabla^2\vec A=-\nabla^2\vec A=\mu_0\vec j$: equazione di Poisson per ogni componente, con soluzione $\vec A=\dfrac{\mu_0}{4\pi}\displaystyle\int\dfrac{\vec j\,d\tau}{r}$.`],
      ["M", r`La circuitazione di $\vec A$ lungo un percorso chiuso $\gamma$ è pari a:`,
        r`il flusso di $\vec B$ attraverso una superficie delimitata da $\gamma$`,
        [r`la corrente concatenata con $\gamma$`, r`$\mu_0$ per la corrente concatenata con $\gamma$`, r`zero, perché $\nabla\cdot\vec A=0$`],
        r`Per il teorema di Stokes, $\oint\vec A\cdot d\vec s=\displaystyle\int(\nabla\times\vec A)\cdot\hat u_n\,d\Sigma=\displaystyle\int\vec B\cdot\hat u_n\,d\Sigma$.`],
      ["D", r`L'equazione $\nabla\times\vec B=\mu_0\vec j$ vale soltanto in regime stazionario perché:`,
        r`la divergenza di un rotore è nulla, quindi occorre $\nabla\cdot\vec j=0$`,
        [r`$\nabla\cdot\vec B=0$ vale solo per correnti stazionarie`, r`$\vec B$ cambia segno nel tempo`, r`la forza di Lorentz compie lavoro se $\vec j$ varia`],
        r`Prendendo la divergenza: $\nabla\cdot(\nabla\times\vec B)=0=\mu_0\nabla\cdot\vec j$, compatibile solo con correnti a divergenza nulla.`],
      ["F", r`Il tesla è equivalente a:`,
        r`$\text{N}/(\text{A}\cdot\text{m})$`,
        [r`$\text{N}\cdot\text{A}/\text{m}$`, r`$\text{N}\cdot\text{m}/\text{A}$`, r`$\text{N}/(\text{A}\cdot\text{m}^2)$`],
        r`Da $F=iLB$ si ha $B=F/(iL)$. Il tesla equivale anche a $\text{Wb}/\text{m}^2$.`],
      // ---------------- generatori ----------------
      // G1 forza di Lorentz
      () => { const q = G.int(2, 9), v = G.rnd(10, 90, 10), B = G.rnd(1, 9) / 10, th = G.pick([30, 60]);
        const s = Math.sin(th * Math.PI / 180), c = Math.cos(th * Math.PI / 180); const base = q * 1e-6 * v * B; const F = base * s;
        const m = G.mc(F, [base, base * c, 2 * F, F / 2], f(r`\text{N}`));
        return ["F", r`Una carica ${P(q, r`\mu\text{C}`)} si muove con velocità ${P(v, r`\text{m/s}`)} in un campo magnetico ${P(B, r`\text{T}`)}; la velocità forma un angolo di $${th}^\circ$ con $\vec B$. Il modulo della forza magnetica è:`, m.good, m.bad,
          r`$F=qvB\sin\theta=${G.n(q * 1e-6)}\cdot${G.n(v)}\cdot${G.n(B)}\cdot\sin${th}^\circ=${G.n(F)}\ \text{N}$.`]; },
      // G2 raggio protone
      () => { const v = G.rnd(1, 9) * 1e5, B = G.rnd(1, 9) / 10; const R = mp * v / (e * B) * 100;
        const m = G.mc(R, [2 * R, 2 * Math.PI * R, R * me / mp, R / 2], f(r`\text{cm}`));
        return ["F", r`Un protone ($m_p=1{,}67\cdot10^{-27}\ \text{kg}$) entra con velocità ${P(v, r`\text{m/s}`)} perpendicolare a un campo uniforme ${P(B, r`\text{T}`)}. Il raggio dell'orbita è circa:`, m.good, m.bad,
          r`$r=\dfrac{m_pv}{eB}=\dfrac{1{,}67\cdot10^{-27}\cdot${G.n(v)}}{1{,}6\cdot10^{-19}\cdot${G.n(B)}}\approx${G.n(R)}\ \text{cm}$.`]; },
      // G3 raggio elettrone
      () => { const v = G.rnd(1, 9) * 1e6, Bm = G.rnd(1, 9); const R = me * v / (e * Bm * 1e-3) * 1000;
        const m = G.mc(R, [R * mp / me, 2 * R, R / 2, 2 * Math.PI * R], f(r`\text{mm}`));
        return ["M", r`Un elettrone ($m_e=9{,}11\cdot10^{-31}\ \text{kg}$) con velocità ${P(v, r`\text{m/s}`)} entra perpendicolarmente in un campo uniforme ${P(Bm, r`\text{mT}`)}. Il raggio dell'orbita è circa:`, m.good, m.bad,
          r`$r=\dfrac{m_ev}{eB}=\dfrac{9{,}11\cdot10^{-31}\cdot${G.n(v)}}{1{,}6\cdot10^{-19}\cdot${G.n(Bm * 1e-3)}}\approx${G.n(R)}\ \text{mm}$.`]; },
      // G4 frequenza di ciclotrone
      () => { const B = G.rnd(5, 30, 5) / 10; const fr = e * B / (2 * Math.PI * mp) / 1e6;
        const m = G.mc(fr, [fr * 2 * Math.PI, fr / (2 * Math.PI), fr * mp / me, 2 * fr], f(r`\text{MHz}`));
        return ["M", r`Un protone si muove su un'orbita circolare in un campo uniforme ${P(B, r`\text{T}`)}, perpendicolare alla velocità. La frequenza di rivoluzione è circa:`, m.good, m.bad,
          r`$f=\dfrac{eB}{2\pi m_p}=\dfrac{1{,}6\cdot10^{-19}\cdot${G.n(B)}}{2\pi\cdot1{,}67\cdot10^{-27}}\approx${G.n(fr)}\ \text{MHz}$. Non dipende da $v$.`]; },
      // G5 passo dell'elica
      () => { const v = G.rnd(1, 9) * 1e5, B = G.rnd(1, 9) / 10, th = G.pick([30, 60]); const rad = th * Math.PI / 180;
        const p = 2 * Math.PI * mp * v * Math.cos(rad) / (e * B) * 100;
        const m = G.mc(p, [2 * Math.PI * mp * v * Math.sin(rad) / (e * B) * 100, mp * v * Math.cos(rad) / (e * B) * 100, 2 * Math.PI * mp * v / (e * B) * 100, p / 2], f(r`\text{cm}`));
        return ["M", r`Un protone con velocità ${P(v, r`\text{m/s}`)} entra in un campo uniforme ${P(B, r`\text{T}`)}; la velocità forma un angolo di $${th}^\circ$ con $\vec B$. Il passo dell'elica descritta è circa:`, m.good, m.bad,
          r`$p=v_\parallel T=v\cos${th}^\circ\cdot\dfrac{2\pi m_p}{eB}\approx${G.n(p)}\ \text{cm}$.`]; },
      // G6 raggio dell'elica
      () => { const v = G.rnd(1, 9) * 1e5, B = G.rnd(1, 9) / 10, th = G.pick([30, 60]); const rad = th * Math.PI / 180;
        const R = mp * v * Math.sin(rad) / (e * B) * 100;
        const m = G.mc(R, [mp * v * Math.cos(rad) / (e * B) * 100, mp * v / (e * B) * 100, 2 * Math.PI * R, 2 * R, R / 2], f(r`\text{cm}`));
        return ["M", r`Un protone con velocità ${P(v, r`\text{m/s}`)} entra in un campo uniforme ${P(B, r`\text{T}`)}; la velocità forma un angolo di $${th}^\circ$ con $\vec B$. Il raggio dell'elica descritta è circa:`, m.good, m.bad,
          r`$r=\dfrac{m_pv_\perp}{eB}=\dfrac{m_pv\sin${th}^\circ}{eB}\approx${G.n(R)}\ \text{cm}$.`]; },
      // G7 accelerato da ddp
      () => { const V = G.rnd(1, 9) * 1e3, B = G.rnd(1, 9) / 10; const R = Math.sqrt(2 * mp * V / e) / B * 100;
        const m = G.mc(R, [R / Math.SQRT2, R * Math.SQRT2, 2 * R, R / 2], f(r`\text{cm}`));
        return ["M", r`Un protone, accelerato da fermo da una differenza di potenziale ${P(V, r`\text{V}`)}, entra perpendicolarmente in un campo uniforme ${P(B, r`\text{T}`)}. Il raggio dell'orbita è circa:`, m.good, m.bad,
          r`$v=\sqrt{2eV/m_p}$ e $r=\dfrac{m_pv}{eB}=\dfrac1B\sqrt{\dfrac{2m_pV}{e}}\approx${G.n(R)}\ \text{cm}$.`]; },
      // G8 selettore di velocità
      () => { const E = G.rnd(2, 9) * 1e3, Bm = G.rnd(1, 9); const B = Bm * 1e-3; const v = E / B;
        const m = G.mc(v, [E * B, B / E, 2 * v, v / 2], f(r`\text{m/s}`));
        return ["F", r`In un selettore di velocità i campi $\vec E$ e $\vec B$ sono perpendicolari, con $E=${G.n(E)}\ \text{V/m}$ e $B=${G.n(Bm)}\ \text{mT}$. Passano senza deviare le particelle con velocità:`, m.good, m.bad,
          r`Da $qE=qvB$: $v=\dfrac EB=\dfrac{${G.n(E)}}{${G.n(B)}}=${G.n(v)}\ \text{m/s}$, qualunque siano $q$ e $m$.`]; },
      // G9 spettrometro di massa
      () => { const A = G.int(12, 20), Bm = A + G.int(2, 6); const x = Bm / A; const ft = (y) => "$" + G.n(y) + "$";
        const m = G.mc(x, [A / Bm, x * x, Math.sqrt(x)], ft);
        return ["M", r`Due ioni con la stessa carica e la stessa velocità, di masse $${A}\ \text{u}$ e $${Bm}\ \text{u}$, entrano perpendicolarmente nello stesso campo $\vec B$ uniforme. Il rapporto tra il raggio dell'orbita dello ione più pesante e quello dello ione più leggero è:`, m.good, m.bad,
          r`$r=\dfrac{mv}{qB}\propto m$, quindi $\dfrac{r_2}{r_1}=\dfrac{${Bm}}{${A}}=${G.n(x)}$.`]; },
      // G10 forza su filo
      () => { const i = G.int(2, 9), L = G.rnd(10, 90, 10), B = G.rnd(1, 9) / 10, th = G.pick([30, 60]); const rad = th * Math.PI / 180;
        const base = i * (L / 100) * B; const F = base * Math.sin(rad);
        const m = G.mc(F, [base, base * Math.cos(rad), i * L * B * Math.sin(rad), 2 * F, F / 2], f(r`\text{N}`));
        return ["F", r`Un tratto rettilineo di filo lungo ${P(L, r`\text{cm}`)}, percorso da ${P(i, r`\text{A}`)}, forma un angolo di $${th}^\circ$ con un campo uniforme ${P(B, r`\text{T}`)}. La forza sul tratto di filo ha modulo:`, m.good, m.bad,
          r`$F=iLB\sin\theta=${G.n(i)}\cdot${G.n(L / 100)}\cdot${G.n(B)}\cdot\sin${th}^\circ=${G.n(F)}\ \text{N}$.`]; },
      // G11 semicirconferenza
      () => { const i = G.int(2, 9), R = G.rnd(5, 30, 5), B = G.rnd(1, 9) / 10; const F = 2 * i * (R / 100) * B; const b = i * (R / 100) * B;
        const m = G.mc(F, [Math.PI * b, b, 2 * Math.PI * b, 4 * b], f(r`\text{N}`));
        return ["M", r`Un filo a semicirconferenza di raggio ${P(R, r`\text{cm}`)}, percorso da ${P(i, r`\text{A}`)}, giace in un piano perpendicolare a un campo uniforme ${P(B, r`\text{T}`)}. Il modulo della forza totale sul filo è:`, m.good, m.bad,
          r`In campo uniforme $\vec F=i\,\vec{PQ}\times\vec B$, con $PQ=2R$: $F=2iRB=2\cdot${G.n(i)}\cdot${G.n(R / 100)}\cdot${G.n(B)}=${G.n(F)}\ \text{N}$.`]; },
      // G12 momento magnetico di una bobina
      () => { const N = G.int(5, 50), i = G.int(1, 5), R = G.rnd(2, 10); const Rm = R / 100; const mm = N * i * Math.PI * Rm * Rm;
        const m = G.mc(mm, [N * i * Rm * Rm, Math.PI * i * Rm * Rm, 4 * mm, 2 * Math.PI * N * i * Rm], f(r`\text{A}\cdot\text{m}^2`));
        return ["F", r`Una bobina circolare di $${N}$ spire, ciascuna di raggio ${P(R, r`\text{cm}`)}, è percorsa da ${P(i, r`\text{A}`)}. Il modulo del suo momento magnetico è:`, m.good, m.bad,
          r`$m=Ni\,\pi R^2=${N}\cdot${G.n(i)}\cdot\pi\cdot(${G.n(Rm)})^2=${G.n(mm)}\ \text{A}\cdot\text{m}^2$.`]; },
      // G13 momento meccanico su spira rettangolare
      () => { const N = G.int(2, 20), i = G.int(1, 5), a = G.rnd(2, 10), b = G.rnd(2, 10), B = G.rnd(1, 9) / 10, th = G.pick([30, 60]); const rad = th * Math.PI / 180;
        const base = N * i * (a / 100) * (b / 100) * B; const M = base * Math.sin(rad);
        const m = G.mc(M, [base * Math.cos(rad), M / N, base, M / 2], f(r`\text{N}\cdot\text{m}`));
        return ["M", r`Una bobina rettangolare di $${N}$ spire, di lati ${P(a, r`\text{cm}`)} e ${P(b, r`\text{cm}`)}, percorse da ${P(i, r`\text{A}`)}, è immersa in un campo uniforme ${P(B, r`\text{T}`)}. La normale al piano della bobina forma un angolo di $${th}^\circ$ con $\vec B$. Il momento meccanico ha modulo:`, m.good, m.bad,
          r`$M=mB\sin\theta=N i\,ab\,B\sin${th}^\circ=${G.n(M)}\ \text{N}\cdot\text{m}$.`]; },
      // G14 energia potenziale del dipolo
      () => { const mo = G.rnd(1, 9) / 10, B = G.rnd(1, 9) / 10, th = G.pick([60, 120]); const rad = th * Math.PI / 180; const mB = mo * B;
        const U = -mB * Math.cos(rad);
        const m = G.mc(U, [-U, mB, -mB, mB * Math.sin(rad)], f(r`\text{J}`));
        return ["M", r`Una spira con momento magnetico ${P(mo, r`\text{A}\cdot\text{m}^2`)} si trova in un campo uniforme ${P(B, r`\text{T}`)}; $\vec m$ forma un angolo di $${th}^\circ$ con $\vec B$. L'energia potenziale $U=-\vec m\cdot\vec B$ vale:`, m.good, m.bad,
          r`$U=-mB\cos${th}^\circ=-${G.n(mo)}\cdot${G.n(B)}\cdot\cos${th}^\circ=${G.n(U)}\ \text{J}$.`]; },
      // G15 lavoro di rotazione di 180 gradi
      () => { const mo = G.rnd(1, 9) / 10, B = G.rnd(1, 9) / 10; const mB = mo * B; const W = 2 * mB;
        const m = G.mc(W, [mB, 4 * mB, 0, Math.PI * mB], f(r`\text{J}`));
        return ["D", r`Una spira con momento magnetico ${P(mo, r`\text{A}\cdot\text{m}^2`)}, inizialmente con $\vec m$ concorde a un campo uniforme ${P(B, r`\text{T}`)}, viene ruotata lentamente fino a $\vec m$ antiparallelo a $\vec B$. Il lavoro da compiere è:`, m.good, m.bad,
          r`$W=U_f-U_i=mB-(-mB)=2mB=2\cdot${G.n(mo)}\cdot${G.n(B)}=${G.n(W)}\ \text{J}$.`]; },
      // G16 tensione di Hall dalla velocità di deriva
      () => { const vd = G.rnd(1, 9) * 1e-4, B = G.rnd(1, 9) / 10, b = G.rnd(1, 9); const V = vd * B * (b * 1e-3) * 1e6;
        const m = G.mc(V, [V * 1000, vd * B * 1e6, vd * (b * 1e-3) / B * 1e6, V / 1000], f(r`\mu\text{V}`));
        return ["M", r`In un conduttore a nastro la velocità di deriva dei portatori è ${P(vd, r`\text{m/s}`)}; il campo è ${P(B, r`\text{T}`)}, perpendicolare alla corrente, e la larghezza del nastro (nella direzione della tensione di Hall) è ${P(b, r`\text{mm}`)}. La tensione di Hall vale:`, m.good, m.bad,
          r`$\mathcal E_H=E_Hb=v_dBb=${G.n(vd)}\cdot${G.n(B)}\cdot${G.n(b * 1e-3)}=${G.n(V * 1e-6)}\ \text{V}=${G.n(V)}\ \mu\text{V}$.`]; },
      // G17 densità dei portatori da effetto Hall
      () => { const im = G.int(1, 9), B = G.rnd(1, 9) / 10, a = G.int(1, 5), Em = G.int(1, 9);
        const n = (im * 1e-3 * B) / (e * a * 1e-3 * Em * 1e-3);
        const m = G.mc(n, [n / 1000, n * 1000, (Em * 1e-3 * a * 1e-3) / (im * 1e-3 * B * e), n / 2], f(r`\text{m}^{-3}`));
        return ["D", r`Un campione a nastro, percorso da ${P(im, r`\text{mA}`)} in un campo ${P(B, r`\text{T}`)}, ha spessore ${P(a, r`\text{mm}`)} lungo $\vec B$. La tensione di Hall misurata è ${P(Em, r`\text{mV}`)}. Con $\mathcal E_H=\dfrac{iB}{nea}$, la densità dei portatori è:`, m.good, m.bad,
          r`$n=\dfrac{iB}{ea\,\mathcal E_H}=\dfrac{${G.n(im * 1e-3)}\cdot${G.n(B)}}{1{,}6\cdot10^{-19}\cdot${G.n(a * 1e-3)}\cdot${G.n(Em * 1e-3)}}\approx${G.n(n)}\ \text{m}^{-3}$.`]; },
      // G18 campo di un filo indefinito
      () => { const i = G.int(2, 20), R = G.int(1, 20); const Bm = mu * i / (2 * Math.PI * R / 100) * 1e6;
        const m = G.mc(Bm, [Math.PI * Bm, Bm / 2, 2 * Bm, Bm / Math.PI], f(r`\mu\text{T}`));
        return ["F", r`Un filo rettilineo indefinito è percorso da ${P(i, r`\text{A}`)}. Il modulo del campo magnetico a ${P(R, r`\text{cm}`)} dal filo è:`, m.good, m.bad,
          r`$B=\dfrac{\mu_0 i}{2\pi R}=\dfrac{4\pi\cdot10^{-7}\cdot${G.n(i)}}{2\pi\cdot${G.n(R / 100)}}=${G.n(Bm * 1e-6)}\ \text{T}=${G.n(Bm)}\ \mu\text{T}$.`]; },
      // G19 punto medio tra due fili
      () => { const i1 = G.int(2, 9); let i2 = G.int(1, 9); while (i2 === i1) i2 = G.int(1, 9); const d = G.rnd(10, 40, 5); const opp = G.pick([true, false]);
        const sum = i1 + i2, dif = Math.abs(i1 - i2); const k = mu / (Math.PI * d / 100) * 1e6;
        const c = k * (opp ? sum : dif), w = k * (opp ? dif : sum);
        const m = G.mc(c, [w, c / 2, w / 2, c * 2, c * 3, (c + w) / 2], f(r`\mu\text{T}`));
        return ["D", r`Due fili rettilinei paralleli indefiniti, a distanza ${P(d, r`\text{cm}`)}, sono percorsi da ${P(i1, r`\text{A}`)} e ${P(i2, r`\text{A}`)} con versi ${opp ? "opposti" : "concordi"}. Il modulo del campo magnetico nel punto medio del segmento che li congiunge è:`, m.good, m.bad,
          r`Ogni filo dà $\dfrac{\mu_0 i}{2\pi(d/2)}=\dfrac{\mu_0 i}{\pi d}$ e i due campi ${opp ? "si sommano" : "si sottraggono"}: $B=\dfrac{\mu_0}{\pi d}\,${opp ? "(i_1+i_2)" : "|i_1-i_2|"}=${G.n(c)}\ \mu\text{T}$.`]; },
      // G20 centro di una bobina
      () => { const N = G.int(1, 20), i = G.int(1, 5), R = G.rnd(2, 10); const B = mu * N * i / (2 * R / 100) * 1e6;
        const m = G.mc(B, [B / Math.PI, 2 * B, B / 2, B * Math.PI], f(r`\mu\text{T}`));
        return ["F", r`Una bobina di $${N}$ spire circolari sovrapposte, di raggio ${P(R, r`\text{cm}`)}, è percorsa da ${P(i, r`\text{A}`)}. Il campo magnetico al suo centro è:`, m.good, m.bad,
          r`$B=\dfrac{\mu_0 Ni}{2R}=\dfrac{4\pi\cdot10^{-7}\cdot${N}\cdot${G.n(i)}}{2\cdot${G.n(R / 100)}}=${G.n(B)}\ \mu\text{T}$.`]; },
      // G21 asse di una spira
      () => { const [R, x, rr] = G.pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]]); const i = G.int(2, 10);
        const Rm = R / 100, xm = x / 100, rm = rr / 100; const B = mu * i * Rm * Rm / (2 * rm ** 3) * 1e6;
        const m = G.mc(B, [mu * i * Rm * Rm / (2 * rm ** 2) * 1e6, mu * i * Rm * Rm / (2 * xm ** 3) * 1e6, mu * i / (2 * Rm) * 1e6, B / 2], f(r`\mu\text{T}`));
        return ["M", r`Una spira circolare di raggio ${P(R, r`\text{cm}`)} è percorsa da ${P(i, r`\text{A}`)}. Il campo magnetico sul suo asse, a ${P(x, r`\text{cm}`)} dal centro, vale:`, m.good, m.bad,
          r`$B=\dfrac{\mu_0 iR^2}{2(R^2+x^2)^{3/2}}$ con $\sqrt{R^2+x^2}=${rr}\ \text{cm}$: $B=\dfrac{4\pi\cdot10^{-7}\cdot${G.n(i)}\cdot(${G.n(Rm)})^2}{2\,(${G.n(rm)})^3}=${G.n(B)}\ \mu\text{T}$.`]; },
      // G22 dipolo lontano
      () => { const mo = G.int(1, 9), x = G.rnd(3, 9) / 10; const B = 2e-7 * mo / x ** 3 * 1e6;
        const m = G.mc(B, [B / 2, 2 * B, 2e-7 * mo / x ** 2 * 1e6, B * x, B * Math.PI, B / 4], f(r`\mu\text{T}`));
        return ["M", r`Un dipolo magnetico di momento ${P(mo, r`\text{A}\cdot\text{m}^2`)} produce, sul proprio asse a grande distanza ${P(x, r`\text{m}`)}, un campo di modulo:`, m.good, m.bad,
          r`$B=\dfrac{\mu_0}{4\pi}\dfrac{2m}{x^3}=\dfrac{2\cdot10^{-7}\cdot${G.n(mo)}}{(${G.n(x)})^3}=${G.n(B)}\ \mu\text{T}$.`]; },
      // G23 carica puntiforme in moto
      () => { const q = G.int(1, 9), v = G.rnd(1, 9) * 1e5, R = G.int(1, 9); const Rm = R / 100; const B = 1e-7 * q * 1e-9 * v / (Rm * Rm) * 1e9;
        const m = G.mc(B, [2 * B, 4 * Math.PI * B, 1e-7 * q * 1e-9 * v / Rm * 1e9, B / 2], f(r`\text{nT}`));
        return ["M", r`Una carica ${P(q, r`\text{nC}`)} si muove con velocità ${P(v, r`\text{m/s}`)} (molto minore di $c$). In un punto a ${P(R, r`\text{cm}`)} dalla carica, sulla perpendicolare alla velocità, il campo magnetico ha modulo:`, m.good, m.bad,
          r`$B=\dfrac{\mu_0}{4\pi}\dfrac{qv}{r^2}=\dfrac{10^{-7}\cdot${G.n(q * 1e-9)}\cdot${G.n(v)}}{(${G.n(Rm)})^2}=${G.n(B)}\ \text{nT}$.`]; },
      // G24 solenoide
      () => { const N = G.rnd(200, 900, 100), l = G.rnd(10, 50, 10), i = G.int(1, 5); const lm = l / 100; const B = mu * N * i / lm * 1e3;
        const m = G.mc(B, [mu * N * i * 1e3, mu * N * i * lm * 1e3, B / 2, 2 * B], f(r`\text{mT}`));
        return ["F", r`Un solenoide lungo ${P(l, r`\text{cm}`)}, con $${N}$ spire, è percorso da ${P(i, r`\text{A}`)}. Trascurando gli effetti di bordo, il campo magnetico al suo interno è:`, m.good, m.bad,
          r`$B=\mu_0 ni=\mu_0\dfrac{N}{l}\,i=\dfrac{4\pi\cdot10^{-7}\cdot${N}\cdot${G.n(i)}}{${G.n(lm)}}=${G.n(B)}\ \text{mT}$.`]; },
      // G25 scaling del solenoide
      () => { const a = G.pick([2, 3]), b = G.pick([2, 3, 4]), cc = G.pick([2, 3]); const ft = (y) => "$\\times " + G.n(y) + "$";
        const m = G.mc(a * cc, [a * b * cc, a * cc * b * b, a * cc / b, a * cc / 2], ft);
        return ["M", r`In un solenoide ideale molto lungo si moltiplica la corrente per $${a}$, il raggio delle spire per $${b}$ e il numero di spire per unità di lunghezza per $${cc}$. Il campo magnetico interno viene moltiplicato per:`, m.good, m.bad,
          r`$B=\mu_0 ni$ non dipende dal raggio: il fattore è $${a}\cdot${cc}=${a * cc}$.`]; },
      // G26 toroide
      () => { const N = G.rnd(200, 1000, 100), i = G.int(1, 5), R = G.rnd(5, 20); const B = mu * N * i / (2 * Math.PI * R / 100) * 1e3;
        const m = G.mc(B, [Math.PI * B, B / N, 2 * B, 2 * Math.PI * B], f(r`\text{mT}`));
        return ["M", r`Un solenoide toroidale ha $${N}$ spire percorse da ${P(i, r`\text{A}`)}. Il campo magnetico a ${P(R, r`\text{cm}`)} dall'asse del toro (all'interno del toro) è:`, m.good, m.bad,
          r`$B=\dfrac{\mu_0Ni}{2\pi r}=\dfrac{4\pi\cdot10^{-7}\cdot${N}\cdot${G.n(i)}}{2\pi\cdot${G.n(R / 100)}}=${G.n(B)}\ \text{mT}$.`]; },
      // G27 toroide: dipendenza da r
      () => { const B1 = G.int(2, 9), r1 = G.pick([4, 5, 6]), r2 = G.pick([8, 10, 12, 15]); const B2 = B1 * r1 / r2;
        const m = G.mc(B2, [B1 * r2 / r1, B1 * (r1 / r2) ** 2, B1, B1 * Math.sqrt(r1 / r2)], f(r`\text{mT}`));
        return ["M", r`All'interno di un solenoide toroidale il campo vale ${P(B1, r`\text{mT}`)} a ${P(r1, r`\text{cm}`)} dall'asse del toro. A ${P(r2, r`\text{cm}`)} dall'asse (sempre dentro il toro) vale:`, m.good, m.bad,
          r`$B\propto1/r$: $B_2=B_1\dfrac{r_1}{r_2}=${G.n(B1)}\cdot\dfrac{${r1}}{${r2}}=${G.n(B2)}\ \text{mT}$.`]; },
      // G28 cilindro pieno, punto interno
      () => { const i = G.rnd(10, 100, 10), R = G.int(1, 5), fr = G.pick([0.5, 0.25]); const Rm = R / 100; const B = 2e-7 * i * fr / Rm * 1e6;
        const m = G.mc(B, [B / (fr * fr), B / fr, B * fr, 2 * B], f(r`\mu\text{T}`));
        return ["M", r`Un conduttore cilindrico indefinito di raggio ${P(R, r`\text{cm}`)} è percorso da ${P(i, r`\text{A}`)} distribuiti uniformemente nella sezione. Il campo magnetico a distanza $r=${fr === 0.5 ? "R/2" : "R/4"}$ dall'asse è:`, m.good, m.bad,
          r`Corrente concatenata $i\,r^2/R^2$: $B=\dfrac{\mu_0 i\,r}{2\pi R^2}=\dfrac{2\cdot10^{-7}\cdot${G.n(i)}\cdot${G.n(fr)}}{${G.n(Rm)}}=${G.n(B)}\ \mu\text{T}$.`]; },
      // G29 tubo cavo: dentro o fuori
      () => { const i = G.int(10, 100), R = G.int(1, 5), inside = G.pick([true, false]);
        const rr = inside ? R * G.pick([0.25, 0.5, 0.75]) : R * G.pick([2, 3, 4]); const rm = rr / 100, Rm = R / 100;
        const ext = mu * i / (2 * Math.PI * rm) * 1e6, edge = mu * i / (2 * Math.PI * Rm) * 1e6, lin = mu * i * rm / (2 * Math.PI * Rm * Rm) * 1e6;
        const c = inside ? 0 : ext; const cands = inside ? [ext, lin, edge, 2 * edge] : [0, edge, lin, ext / 2];
        const m = G.mc(c, cands, f(r`\mu\text{T}`));
        return ["M", r`Un tubo conduttore cilindrico cavo indefinito, di raggio ${P(R, r`\text{cm}`)}, è percorso da ${P(i, r`\text{A}`)} distribuiti sulla superficie laterale. Il campo magnetico a ${P(rr, r`\text{cm}`)} dall'asse (${inside ? "dentro la cavità" : "fuori dal tubo"}) vale:`, m.good, m.bad,
          inside ? r`Un percorso circolare di raggio minore di $R$ non concatena correnti: $B=0$.` : r`Fuori dal tubo si concatena tutta la corrente: $B=\dfrac{\mu_0 i}{2\pi r}=\dfrac{2\cdot10^{-7}\cdot${G.n(i)}}{${G.n(rm)}}=${G.n(ext)}\ \mu\text{T}$.`]; },
      // G30 piano di corrente
      () => { const n = G.int(20, 100), i = G.int(1, 5); const js = n * i; const B = mu * js / 2 * 1e6;
        const m = G.mc(B, [2 * B, B / 2, B / Math.PI, Math.PI * B], f(r`\mu\text{T}`));
        return ["M", r`Un piano indefinito è costituito da $${n}$ fili paralleli per metro, ciascuno percorso da ${P(i, r`\text{A}`)} (nello stesso verso). Il campo magnetico a qualunque distanza dal piano ha modulo:`, m.good, m.bad,
          r`$j_s=n\,i=${js}\ \text{A/m}$ e $B=\dfrac{\mu_0 j_s}{2}=\dfrac{4\pi\cdot10^{-7}\cdot${js}}{2}=${G.n(B)}\ \mu\text{T}$, indipendente dalla distanza.`]; },
      // G31 due piani paralleli con correnti opposte
      () => { const j1 = G.int(10, 50); let j2 = G.int(10, 50); while (j2 === j1) j2 = G.int(10, 50); const between = G.pick([true, false]);
        const inn = mu * (j1 + j2) / 2 * 1e6, out = mu * Math.abs(j1 - j2) / 2 * 1e6; const c = between ? inn : out, w = between ? out : inn;
        const m = G.mc(c, [w, 2 * c, 2 * w, c / 2, c * 3, c + w], f(r`\mu\text{T}`));
        return ["D", r`Due piani indefiniti paralleli sono percorsi da correnti uniformi con densità lineari ${P(j1, r`\text{A/m}`)} e ${P(j2, r`\text{A/m}`)}, di versi opposti. Il campo magnetico ${between ? "nella regione compresa tra i due piani" : "nella regione esterna ai piani"} ha modulo:`, m.good, m.bad,
          between ? r`Tra i piani i due campi $\mu_0 j_s/2$ hanno lo stesso verso e si sommano: $B=\dfrac{\mu_0}{2}(j_1+j_2)=${G.n(c)}\ \mu\text{T}$.` : r`All'esterno i due campi hanno versi opposti e si sottraggono: $B=\dfrac{\mu_0}{2}|j_1-j_2|=${G.n(c)}\ \mu\text{T}$.`]; },
      // G32 legge di Ampère con più fili
      () => { const i2 = G.int(1, 8), i1 = i2 + G.int(1, 5), i3 = G.int(1, 9); const T = r`\text{T}\cdot\text{m}`; const G0 = mu * (i1 - i2);
        const m = G.mc(G0, [mu * (i1 + i2), mu * (i1 - i2 + i3), mu * (i1 + i2 + i3), mu * i1, 2 * G0], f(T));
        return ["M", r`Un percorso chiuso $\gamma$ concatena due fili: uno percorso da ${P(i1, r`\text{A}`)} concorde con il verso di percorrenza (regola della vite destrorsa) e uno da ${P(i2, r`\text{A}`)} discorde. Un terzo filo, con ${P(i3, r`\text{A}`)}, passa all'esterno di $\gamma$. La circuitazione di $\vec B$ lungo $\gamma$ vale:`, m.good, m.bad,
          r`Solo le correnti concatenate contano: $\oint\vec B\cdot d\vec s=\mu_0(i_1-i_2)=4\pi\cdot10^{-7}\cdot${i1 - i2}=${G.n(G0)}\ \text{T}\cdot\text{m}$.`]; },
      // G33 fascio di N fili
      () => { const N = G.int(2, 9), i = G.int(1, 9); const T = r`\text{T}\cdot\text{m}`; const G0 = mu * N * i;
        const m = G.mc(G0, [mu * i, N * i, mu * N * i / (2 * Math.PI), mu * i / N], f(T));
        return ["F", r`Un cavo contiene $${N}$ fili, ciascuno percorso da ${P(i, r`\text{A}`)} nello stesso verso, e attraversa la superficie delimitata da un percorso chiuso $\gamma$. La circuitazione di $\vec B$ lungo $\gamma$ vale:`, m.good, m.bad,
          r`$\oint\vec B\cdot d\vec s=\mu_0 i_c=\mu_0\cdot${N}\cdot${G.n(i)}=${G.n(G0)}\ \text{T}\cdot\text{m}$.`]; },
      // G34 forza per unità di lunghezza fra fili
      () => { const i1 = G.int(2, 20), i2 = G.int(2, 20), d = G.rnd(2, 10); const dm = d / 100; const F = 2e-7 * i1 * i2 / dm;
        const m = G.mc(F, [F / 2, 2 * F, 2e-7 * i1 * i2 / (dm * dm), 2e-7 * i1 * i2 * dm], f(r`\text{N/m}`));
        return ["F", r`Due fili rettilinei indefiniti e paralleli, distanti ${P(d, r`\text{cm}`)}, sono percorsi da ${P(i1, r`\text{A}`)} e ${P(i2, r`\text{A}`)}. Il modulo della forza per unità di lunghezza tra i fili è:`, m.good, m.bad,
          r`$\dfrac{F}{\ell}=\dfrac{\mu_0 i_1i_2}{2\pi d}=\dfrac{2\cdot10^{-7}\cdot${i1}\cdot${i2}}{${G.n(dm)}}=${G.n(F)}\ \text{N/m}$.`]; },
      // G35 scaling della forza tra fili
      () => { const a = G.pick([2, 3, 4]), b = G.pick([2, 3, 4]), cc = G.pick([2, 3, 4]); const ft = (y) => "$\\times " + G.n(y) + "$";
        const m = G.mc(a * b / cc, [a * b * cc, a * b / (cc * cc), (a + b) / cc, a * b], ft);
        return ["M", r`La forza per unità di lunghezza tra due fili paralleli indefiniti vale $F_0$. Se la prima corrente viene moltiplicata per $${a}$, la seconda per $${b}$ e la distanza per $${cc}$, la forza per unità di lunghezza diventa:`, m.good, m.bad,
          r`$\dfrac{F}{\ell}=\dfrac{\mu_0i_1i_2}{2\pi d}\propto\dfrac{i_1i_2}{d}$: il fattore è $\dfrac{${a}\cdot${b}}{${cc}}=${G.n(a * b / cc)}$.`]; },
      // G36 punto di campo nullo
      () => { const i1 = G.int(1, 9); let i2 = G.int(1, 9); while (i2 === i1) i2 = G.int(1, 9); const d = G.rnd(10, 40, 5); const x = d * i1 / (i1 + i2);
        const m = G.mc(x, [d * i2 / (i1 + i2), d / 2, d * i1 / i2, d * i2 / i1], f(r`\text{cm}`));
        return ["D", r`Due fili rettilinei paralleli indefiniti, a distanza ${P(d, r`\text{cm}`)}, sono percorsi da correnti equiverse ${P(i1, r`\text{A}`)} (filo 1) e ${P(i2, r`\text{A}`)} (filo 2). Il punto del segmento che li congiunge in cui il campo magnetico è nullo dista dal filo 1:`, m.good, m.bad,
          r`Tra i fili i due campi sono opposti: $\dfrac{i_1}{x}=\dfrac{i_2}{d-x}$, quindi $x=d\,\dfrac{i_1}{i_1+i_2}=${G.n(d)}\cdot\dfrac{${i1}}{${i1 + i2}}=${G.n(x)}\ \text{cm}$.`]; },
      // G37 filo finito
      () => { const [a, R, rr] = G.pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]]); const i = G.int(2, 10);
        const am = a / 100, Rm = R / 100, rm = rr / 100; const B = 2e-7 * i * am / (Rm * rm) * 1e6;
        const m = G.mc(B, [2e-7 * i / Rm * 1e6, 2e-7 * i * am / (Rm * Rm) * 1e6, 2e-7 * i / rm * 1e6, 2e-7 * i * am / (rm * rm) * 1e6], f(r`\mu\text{T}`));
        return ["D", r`Un filo rettilineo di lunghezza totale ${P(2 * a, r`\text{cm}`)} è percorso da ${P(i, r`\text{A}`)}. In un punto del piano passante per il centro del filo e perpendicolare ad esso, a ${P(R, r`\text{cm}`)} dal filo, il campo magnetico vale:`, m.good, m.bad,
          r`$B=\dfrac{\mu_0 i\,a}{2\pi R\sqrt{R^2+a^2}}$ con $a=${a}\ \text{cm}$, $R=${R}\ \text{cm}$, $\sqrt{R^2+a^2}=${rr}\ \text{cm}$: $B=${G.n(B)}\ \mu\text{T}$.`]; },
      // G38 arco di circonferenza
      () => { const k = G.pick([[1, 4, 90], [1, 2, 180], [3, 4, 270]]); const fr = k[0] / k[1], ph = k[2]; const i = G.int(2, 10), R = G.rnd(2, 10); const Rm = R / 100;
        const full = mu * i / (2 * Rm) * 1e6; const B = full * fr;
        const m = G.mc(B, [full, B / Math.PI, B * Math.PI, 2 * B, full * (1 - fr)], f(r`\mu\text{T}`));
        return ["M", r`Un arco di circonferenza di raggio ${P(R, r`\text{cm}`)} e ampiezza $${ph}^\circ$, percorso da ${P(i, r`\text{A}`)}, è raccordato da tratti rettilinei radiali che passano per il centro $O$. Il campo magnetico in $O$ ha modulo:`, m.good, m.bad,
          r`I tratti radiali non contribuiscono ($d\vec s\parallel\hat u_r$). L'arco dà la frazione $${k[0]}/${k[1]}$ del campo della spira: $B=\dfrac{${k[0]}}{${k[1]}}\cdot\dfrac{\mu_0 i}{2R}=${G.n(B)}\ \mu\text{T}$.`]; },
      // G39 circuitazione del potenziale vettore
      () => { const B = G.rnd(1, 9) / 10, R = G.int(2, 9); const Rm = R / 100; const Phi = Math.PI * B * Rm * Rm * 1e3;
        const m = G.mc(Phi, [2 * Math.PI * B * Rm * 1e3, B * Rm * Rm * 1e3, Math.PI * B * Rm * 1e3, 2 * Phi], f(r`\text{mWb}`));
        return ["D", r`In una regione c'è un campo magnetico uniforme ${P(B, r`\text{T}`)}, perpendicolare a un piano. Lungo una circonferenza di raggio ${P(R, r`\text{cm}`)} giacente in quel piano, la circuitazione del potenziale vettore $\oint\vec A\cdot d\vec s$ vale:`, m.good, m.bad,
          r`$\oint\vec A\cdot d\vec s=\Phi(\vec B)=B\,\pi R^2=${G.n(B)}\cdot\pi\cdot(${G.n(Rm)})^2=${G.n(Phi)}\ \text{mWb}$.`]; },
      // G40 lavoro della forza magnetica
      () => { const v = G.rnd(1, 9) * 1e6; const mv2 = me * v * v;
        const m = G.mc(0, [mv2 / 2, mv2, Math.PI * mv2 / 2], f(r`\text{J}`));
        return ["F", r`Un elettrone con velocità ${P(v, r`\text{m/s}`)} descrive un'orbita circolare in un campo magnetico uniforme. Il lavoro compiuto dalla forza magnetica in un quarto di giro è:`, m.good, m.bad,
          r`$\vec F=-e\vec v\times\vec B\perp\vec v$: la potenza $\vec F\cdot\vec v$ è nulla in ogni istante, quindi $W=0$ e $|\vec v|$ resta costante.`]; },
      // G41 raggio da energia cinetica
      () => { const K = G.int(1, 9), B = G.rnd(5, 20) / 10; const Kj = K * 1e6 * e; const R = Math.sqrt(2 * mp * Kj) / (e * B) * 100;
        const m = G.mc(R, [R / Math.SQRT2, R * Math.SQRT2, 2 * R, R / 2], f(r`\text{cm}`));
        return ["M", r`Un protone con energia cinetica ${P(K, r`\text{MeV}`)} ($1\ \text{MeV}=1{,}6\cdot10^{-13}\ \text{J}$) entra perpendicolarmente in un campo uniforme ${P(B, r`\text{T}`)}. Il raggio dell'orbita è circa:`, m.good, m.bad,
          r`$p=\sqrt{2m_pK}$ e $r=\dfrac{p}{eB}=\dfrac{\sqrt{2\cdot1{,}67\cdot10^{-27}\cdot${G.n(Kj)}}}{1{,}6\cdot10^{-19}\cdot${G.n(B)}}\approx${G.n(R)}\ \text{cm}$.`]; }
    ]
  };
})());
