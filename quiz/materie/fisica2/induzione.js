registerTopic("induzione", {
  name: "Induzione elettromagnetica",
  blurb: "Faraday–Neumann–Lenz, fem cinetica, autoinduzione, mutua induzione, circuiti RL, energia magnetica",
  questions: [
    // ---------- Faraday–Neumann–Lenz: concetti e verso (Lenz) ----------
    ["F", r`Quale unità è equivalente al weber ($\text{Wb}$), unità di misura del flusso magnetico?`,
      r`$\text{V}\cdot\text{s}$`, [r`$\text{V}/\text{s}$`, r`$\text{T}/\text{m}^2$`, r`$\text{A}\cdot\text{s}$`],
      r`$\Phi=BS$ si misura in $\text{T}\cdot\text{m}^2$, e dalla legge di Faraday $\mathcal E=-d\Phi/dt$ segue $\text{Wb}=\text{V}\cdot\text{s}$.`],
    ["F", r`Secondo la legge di Lenz, la corrente indotta in un circuito ha un verso tale da:`,
      r`opporsi alla variazione di flusso che l'ha generata`,
      [r`opporsi al flusso stesso, annullandolo sempre`, r`rinforzare la variazione di flusso che l'ha generata`, r`produrre sempre un campo concorde con quello esterno`],
      r`Il segno meno in $\mathcal E=-d\Phi/dt$ esprime che la corrente indotta si oppone alla variazione del flusso, non al flusso in sé.`],
    ["F", r`Una spira ferma è immersa in un campo magnetico uniforme, costante nel tempo e molto intenso. La fem indotta nella spira è:`,
      r`nulla, perché $d\Phi/dt=0$`,
      [r`proporzionale a $B$, quindi molto grande`, r`pari a $BS$ in valore assoluto`, r`dipende solo dalla resistenza della spira`],
      r`La fem dipende dalla variazione del flusso nel tempo, non dal suo valore: con $\Phi$ costante si ha $\mathcal E=0$.`],
    ["F", r`In una spira ferma immersa in un campo magnetico che varia nel tempo, le cariche vengono messe in moto da:`,
      r`un campo elettrico indotto, associato alla variazione di $\vec B$`,
      [r`la forza magnetica $q\vec v\times\vec B$, perché le cariche si muovono`, r`un campo elettrostatico prodotto da cariche ferme`, r`il campo magnetico, che compie lavoro sulle cariche`],
      r`Se $\vec v=0$ la forza di Lorentz si riduce a $q\vec E$: la fem va spiegata con un campo elettrico generato da $\partial\vec B/\partial t$. La forza magnetica non compie lavoro.`],
    ["F", r`Il polo nord di un magnete viene avvicinato dall'alto, lungo l'asse, a una spira conduttrice orizzontale. Vista dall'alto, la corrente indotta è:`,
      r`antioraria`, [r`oraria`, r`nulla, perché la spira è ferma`, r`oraria solo quando il magnete si ferma`],
      r`Il campo del magnete nella spira punta verso il basso e cresce: la spira genera un campo verso l'alto, che corrisponde a una corrente antioraria vista dall'alto.`],
    ["M", r`Una spira giace nel piano del foglio in un campo magnetico uniforme entrante nel foglio, la cui intensità aumenta nel tempo. La corrente indotta nella spira è:`,
      r`antioraria`, [r`oraria`, r`nulla, perché il campo è uniforme`, r`oraria, perché genera un campo concorde a quello esterno`],
      r`Il flusso entrante aumenta: la spira genera un campo uscente, e una corrente antioraria produce un campo uscente all'interno della spira.`],
    ["M", r`Un filo rettilineo indefinito, verticale, è percorso da una corrente diretta verso l'alto che aumenta nel tempo. Una spira rettangolare, nello stesso piano, si trova a destra del filo. La corrente indotta nella spira è:`,
      r`antioraria`, [r`oraria`, r`nulla, perché la spira è ferma`, r`oraria, perché il campo del filo è concorde alla corrente`],
      r`A destra del filo il campo (regola della mano destra) è entrante nel foglio e cresce: la spira genera un campo uscente, quindi corrente antioraria.`],
    ["M", r`Una spira si allontana, restando nel suo piano, da un filo rettilineo verticale percorso da corrente costante verso l'alto; la spira si trova a destra del filo. La corrente indotta è:`,
      r`oraria`, [r`antioraria`, r`nulla, perché la corrente nel filo è costante`, r`oraria solo se la spira ruota`],
      r`A destra del filo il campo è entrante e il suo valore sulla spira diminuisce con la distanza: il flusso entrante cala, la spira genera campo entrante, quindi corrente oraria.`],
    ["M", r`Una spira piana ha il piano parallelo alle linee di un campo magnetico uniforme che cresce nel tempo. La fem indotta è:`,
      r`nulla, perché il flusso resta nullo`, [r`massima, perché il campo è massimo nel piano della spira`, r`proporzionale a $dB/dt$ moltiplicato per l'area`, r`diversa da zero ma senza corrente`],
      r`$\Phi=\vec B\cdot\hat n\,S=0$ in ogni istante, quindi $d\Phi/dt=0$ e non c'è fem.`],
    ["M", r`Una bobina di $200$ spire è attraversata da un flusso che, in ciascuna spira, passa da $0$ a $5\ \text{mWb}$ in $0{,}1\ \text{s}$. La fem media indotta ai suoi capi vale:`,
      r`$10\ \text{V}$`, [r`$0{,}05\ \text{V}$`, r`$0{,}1\ \text{V}$`, r`$1\ \text{V}$`],
      r`$|\mathcal E|=N\,\Delta\Phi/\Delta t=200\cdot5\cdot10^{-3}/0{,}1=10\ \text{V}$. Senza il fattore $N$ si otterrebbe $0{,}05\ \text{V}$.`],
    ["D", r`Il flusso attraverso una spira è $\Phi(t)=\Phi_0\sin(\omega t)$. In quale istante il modulo della fem indotta è massimo?`,
      r`quando $\Phi=0$`, [r`quando $\Phi=\Phi_0$`, r`in ogni istante allo stesso modo`, r`solo per $t=0$ e mai più`],
      r`$\mathcal E=-\omega\Phi_0\cos(\omega t)$ è massima in modulo dove $\sin(\omega t)=0$, cioè dove il flusso è nullo ma varia più rapidamente.`],

    // ---------- fem cinetica: barra, disco di Barlow ----------
    ["M", r`Una sbarra verticale chiude un circuito scorrendo su due rotaie orizzontali e si muove verso destra. Il campo magnetico uniforme è entrante nel foglio. Nella sbarra la corrente indotta è diretta:`,
      r`verso l'alto`, [r`verso il basso`, r`verso destra, come la velocità`, r`non c'è corrente, perché la velocità è costante`],
      r`$\vec v\times\vec B$ con $\vec v$ verso destra e $\vec B$ entrante punta verso l'alto. Equivalente con Lenz: il flusso entrante aumenta, corrente antioraria, quindi verso l'alto nella sbarra di destra.`],
    ["M", r`Sulla sbarra mobile di un circuito chiuso scorrevole su rotaie in campo $\vec B$ perpendicolare, la forza magnetica dovuta alla corrente indotta:`,
      r`si oppone al moto, ed è proporzionale a $v$`, [r`è concorde al moto, ed è proporzionale a $v$`, r`si oppone al moto ed è indipendente da $v$`, r`è nulla se la velocità è costante`],
      r`$F=iBb=\dfrac{B^2b^2}{R}v$: forza viscosa che frena la sbarra, in accordo con la legge di Lenz. Per mantenere $v$ costante serve una forza esterna uguale e opposta.`],
    ["M", r`Una sbarra ($b=0{,}4\ \text{m}$) scorre con $v=3\ \text{m/s}$ su rotaie chiuse su un circuito di resistenza totale $R=2\ \Omega$, in $B=0{,}5\ \text{T}$ perpendicolare. La forza magnetica sulla sbarra ha modulo:`,
      r`$0{,}06\ \text{N}$`, [r`$0{,}3\ \text{N}$`, r`$0{,}12\ \text{N}$`, r`$0{,}03\ \text{N}$`],
      r`$F=\dfrac{B^2b^2v}{R}=\dfrac{0{,}25\cdot0{,}16\cdot3}{2}=0{,}06\ \text{N}$. Si ottiene $0{,}3\ \text{N}$ se si dimentica un fattore $Bb$ e $0{,}12\ \text{N}$ se si dimentica di dividere per $R$.`],
    ["M", r`Una sbarra viene mossa a velocità costante su rotaie chiuse in un campo magnetico. Dove va a finire il lavoro compiuto dalla forza esterna?`,
      r`è interamente dissipato per effetto Joule nel circuito`,
      [r`è immagazzinato come energia cinetica della sbarra`, r`è immagazzinato come energia magnetica nella sbarra`, r`è dissipato solo se la resistenza della sbarra è nulla`],
      r`$P=Fv=\mathcal E i=Ri^2$: con $v$ costante l'energia cinetica non cambia, e tutta la potenza meccanica diventa calore.`],
    ["D", r`In un circuito con sbarra mobile (resto invariato), la velocità della sbarra raddoppia. La potenza meccanica necessaria per mantenerla a velocità costante:`,
      r`quadruplica`, [r`raddoppia`, r`resta invariata`, r`aumenta di otto volte`],
      r`$P=\dfrac{B^2b^2}{R}v^2\propto v^2$: con $v\to2v$ si ha $P\to4P$.`],
    ["D", r`Una sbarra conduttrice si muove in un campo magnetico uniforme, ma i suoi estremi non sono collegati ad alcun circuito. Cosa succede?`,
      r`ai capi della sbarra compare una d.d.p. $vBb$, ma non c'è corrente né forza frenante a regime`,
      [r`non succede nulla, perché serve un circuito chiuso per avere una d.d.p.`, r`circola corrente e la sbarra viene frenata`, r`la sbarra è frenata anche senza corrente`],
      r`La forza di Lorentz sposta le cariche fino a che il campo elettrostatico che si crea la compensa: $E=vB$, $T=vBb$. Senza corrente non c'è forza $i\vec\ell\times\vec B$.`],
    ["M", r`Un disco metallico di raggio $a=0{,}2\ \text{m}$ ruota con $\omega=100\ \text{rad/s}$ in un campo uniforme $B=0{,}1\ \text{T}$ perpendicolare al disco (disco di Barlow). La fem tra centro e bordo è:`,
      r`$0{,}2\ \text{V}$`, [r`$0{,}4\ \text{V}$`, r`$1\ \text{V}$`, r`$0{,}1\ \text{V}$`],
      r`$\mathcal E=\tfrac12\omega Ba^2=\tfrac12\cdot100\cdot0{,}1\cdot0{,}04=0{,}2\ \text{V}$. Senza il fattore $\tfrac12$ si avrebbe $0{,}4\ \text{V}$.`],
    ["D", r`Nel disco di Barlow, il campo elettrico indotto $E=r\omega B$ cresce con la distanza $r$ dall'asse. Il fattore $\tfrac12$ in $\mathcal E=\tfrac12\omega Ba^2$ deriva da:`,
      r`l'integrale $\int_0^a r\,dr=a^2/2$ lungo il raggio`,
      [r`la media tra campo massimo e campo nullo ottenuta per simmetria`, r`il fatto che il disco ha un solo verso di rotazione`, r`la resistenza interna del disco`],
      r`$\mathcal E=\int_0^a \omega B r\,dr=\tfrac12\omega Ba^2$: la velocità cresce linearmente con $r$, quindi l'integrale dà $a^2/2$.`],
    ["D", r`Un disco di Barlow viene fatto ruotare con velocità angolare doppia (stessi $B$ e circuito). Momento frenante elettromagnetico e potenza dissipata:`,
      r`il momento raddoppia, la potenza quadruplica`,
      [r`il momento quadruplica, la potenza aumenta di otto volte`, r`il momento e la potenza raddoppiano`, r`il momento e la potenza quadruplicano`],
      r`$M=\dfrac{B^2a^4}{4R}\omega\propto\omega$ e $P=M\omega\propto\omega^2$.`],

    // ---------- campo elettrico indotto, Faraday differenziale ----------
    ["M", r`La legge di Faraday in forma differenziale, $\nabla\times\vec E=-\partial\vec B/\partial t$, implica che il campo elettrico indotto:`,
      r`ha circuitazione non nulla: non è conservativo`,
      [r`è irrotazionale e ammette un potenziale scalare`, r`ha sempre divergenza non nulla`, r`dipende solo dalle cariche ferme presenti`],
      r`Per il teorema di Stokes $\oint\vec E\cdot d\vec s=-d\Phi/dt\neq0$ quando $\vec B$ varia: le linee di $\vec E$ sono chiuse.`],
    ["M", r`In una regione cilindrica di raggio $R=10\ \text{cm}$ il campo $\vec B$, uniforme e parallelo all'asse, varia con $dB/dt=0{,}5\ \text{T/s}$. A distanza $r=4\ \text{cm}$ dall'asse il campo elettrico indotto vale:`,
      r`$0{,}01\ \text{V/m}$`, [r`$0{,}02\ \text{V/m}$`, r`$0{,}005\ \text{V/m}$`, r`$0{,}25\ \text{V/m}$`],
      r`$E\cdot2\pi r=\pi r^2\,dB/dt$ implica $E=\tfrac r2\,dB/dt=0{,}02\cdot0{,}5=0{,}01\ \text{V/m}$.`],
    ["D", r`Un solenoide indefinito, di raggio $R$, ha un campo $B(t)$ uniforme al suo interno e nullo all'esterno. A distanza $r>R$ dall'asse il modulo del campo elettrico indotto è:`,
      r`non nullo e proporzionale a $1/r$`,
      [r`nullo, perché il campo magnetico esterno è nullo`, r`proporzionale a $r$`, r`proporzionale a $1/r^2$`],
      r`Il flusso concatenato è $\pi R^2B$, quindi $E\cdot2\pi r=-\pi R^2\,dB/dt$ e $|E|=\dfrac{R^2}{2r}\left|\dfrac{dB}{dt}\right|$. Il campo $\vec E$ esiste anche dove $\vec B=0$.`],

    // ---------- correnti di Foucault ----------
    ["F", r`Le correnti di Foucault (correnti parassite) sono:`,
      r`correnti indotte in un conduttore massiccio da un flusso magnetico variabile o da un moto relativo nel campo`,
      [r`correnti prodotte dall'effetto Joule in un conduttore ideale`, r`correnti che circolano solo nei superconduttori`, r`correnti dovute alla corrente di spostamento`],
      r`Sono correnti indotte, concatenate alle linee di $\vec B$; se il conduttore si muove in un campo costante hanno un effetto frenante.`],
    ["M", r`Il nucleo di ferro di un trasformatore è realizzato con lamierini isolati tra loro per:`,
      r`ridurre le correnti di Foucault e la potenza dissipata`,
      [r`aumentare le correnti di Foucault`, r`eliminare il campo magnetico dentro il nucleo`, r`aumentare la permeabilità del ferro`],
      r`I lamierini isolati riducono la sezione dei percorsi chiusi delle correnti parassite, aumentandone la resistenza e diminuendo la fem indotta per ciascun percorso.`],
    ["M", r`Un magnete cade lungo l'asse di un tubo verticale di rame. Rispetto alla caduta in un tubo di plastica, il magnete:`,
      r`cade più lentamente, per le correnti indotte nel rame che frenano il moto`,
      [r`cade più velocemente, perché il rame è attratto dal magnete`, r`cade alla stessa velocità, perché il rame non è magnetico`, r`cade più lentamente per l'attrito dell'aria nel tubo di rame`],
      r`Il flusso variabile induce correnti nel tubo; per la legge di Lenz esse si oppongono al moto. L'energia potenziale persa è dissipata per effetto Joule.`],

    // ---------- legge di Felici ----------
    ["M", r`Il flusso attraverso una spira di resistenza $R=0{,}5\ \Omega$ passa da $0$ a $2\ \text{mWb}$. La carica totale che attraversa la spira è:`,
      r`$4\ \text{mC}$`, [r`$1\ \text{mC}$`, r`$2\ \text{mC}$`, r`$8\ \text{mC}$`],
      r`Legge di Felici: $q=|\Delta\Phi|/R=2\cdot10^{-3}/0{,}5=4\cdot10^{-3}\ \text{C}$.`],
    ["D", r`Lo stesso cambiamento di flusso attraverso una spira avviene in un tempo dieci volte più breve. La carica totale che circola e la corrente massima tipica diventano:`,
      r`carica invariata, corrente circa dieci volte maggiore`,
      [r`carica dieci volte maggiore, corrente invariata`, r`carica dieci volte minore, corrente invariata`, r`carica e corrente dieci volte maggiori`],
      r`$q=\Delta\Phi/R$ non dipende dalla legge temporale; $i\sim\Delta\Phi/(R\,\Delta t)$ scala con $1/\Delta t$.`],
    ["M", r`Una spira di area $S$ ruota con velocità angolare $\omega$ in un campo uniforme $\vec B$ perpendicolare all'asse di rotazione. Con $N$ spire, la fem massima vale:`,
      r`$NBS\omega$`, [r`$BS\omega$`, r`$NBS$`, r`$NBS\omega/2$`],
      r`$\Phi=NBS\cos\omega t$, quindi $\mathcal E=NBS\omega\sin\omega t$, con massimo $NBS\omega$.`],

    // ---------- autoinduzione e solenoide ----------
    ["F", r`L'induttanza $L$ di una spira dipende:`,
      r`solo dalla forma del circuito e dalle proprietà magnetiche del mezzo`,
      [r`solo dalla corrente che vi circola`, r`dal flusso e dalla corrente in modo indipendente`, r`solo dalla resistenza del filo`],
      r`$L=\Phi/i$ è un rapporto costante per un circuito rigido in un mezzo lineare: dipende da geometria e mezzo, non da $i$.`],
    ["F", r`Quale delle seguenti unità equivale all'henry ($\text{H}$)?`,
      r`$\Omega\cdot\text{s}$`, [r`$\Omega/\text{s}$`, r`$\text{V}\cdot\text{A}$`, r`$\text{Wb}\cdot\text{A}$`],
      r`$L=\Phi/i$ si misura in $\text{Wb/A}=\text{V}\cdot\text{s/A}=\Omega\cdot\text{s}$.`],
    ["M", r`Un induttore da $50\ \text{mH}$ è percorso da una corrente che cresce linearmente da $0$ a $2\ \text{A}$ in $10\ \text{ms}$. Il modulo della fem autoindotta vale:`,
      r`$10\ \text{V}$`, [r`$0{,}1\ \text{V}$`, r`$100\ \text{V}$`, r`$5\ \text{V}$`],
      r`$|\mathcal E_L|=L\,\dfrac{di}{dt}=0{,}05\cdot\dfrac{2}{0{,}01}=10\ \text{V}$.`],
    ["M", r`Un solenoide di $1000$ spire, lungo $0{,}5\ \text{m}$ e di sezione $2\cdot10^{-4}\ \text{m}^2$, ha induttanza circa:`,
      r`$0{,}50\ \text{mH}$`, [r`$1{,}0\ \text{mH}$`, r`$0{,}25\ \text{mH}$`, r`$0{,}50\ \mu\text{H}$`],
      r`$L=\mu_0 n^2\Sigma d=\mu_0\dfrac{N^2\Sigma}{\ell}=4\pi\cdot10^{-7}\cdot\dfrac{10^6\cdot2\cdot10^{-4}}{0{,}5}\approx5{,}0\cdot10^{-4}\ \text{H}$.`],
    ["D", r`Si raddoppia il numero di spire di un solenoide, mantenendo la stessa lunghezza e la stessa sezione. L'induttanza:`,
      r`quadruplica`, [r`raddoppia`, r`resta invariata`, r`si dimezza`],
      r`$L=\mu_0N^2\Sigma/\ell\propto N^2$: la fem per unità di corrente cresce sia perché il campo è più intenso sia perché ci sono più spire concatenate.`],
    ["D", r`Un solenoide viene allungato raddoppiando sia il numero di spire sia la lunghezza (stessa densità di spire $n$, stessa sezione). L'induttanza:`,
      r`raddoppia`, [r`quadruplica`, r`resta invariata`, r`si dimezza`],
      r`$L=\mu_0n^2\Sigma d$ con $n$ e $\Sigma$ fissi è proporzionale alla lunghezza $d$.`],
    ["F", r`Si inserisce nel solenoide un nucleo di materiale lineare con permeabilità relativa $\mu_r=500$ (che riempie tutto il volume). L'induttanza:`,
      r`aumenta di un fattore $500$`, [r`diminuisce di un fattore $500$`, r`resta invariata`, r`aumenta di un fattore $500^2$`],
      r`Con $\mu=\mu_r\mu_0$, $L=\mu n^2\Sigma d$ è moltiplicata per $\mu_r$.`],
    ["F", r`Un induttore ideale è percorso da una corrente continua costante. La tensione ai suoi capi vale:`,
      r`zero, perché $di/dt=0$`, [r`$Li$`, r`$L\,i^2/2$`, r`infinita`],
      r`$V_L=L\,di/dt=0$: in regime stazionario un induttore ideale si comporta come un cortocircuito.`],
    ["M", r`Un induttore impedisce alla corrente di variare istantaneamente perché:`,
      r`una variazione brusca di $i$ produrrebbe una fem autoindotta infinita`,
      [r`la sua resistenza è molto elevata`, r`accumula carica elettrica come un condensatore`, r`la corrente è proporzionale alla tensione`],
      r`$\mathcal E_L=-L\,di/dt$ diverge se $i$ salta: la corrente è quindi una funzione continua del tempo.`],

    // ---------- circuito RL ----------
    ["M", r`In un circuito RL serie, un interruttore viene chiuso su un generatore $\mathcal E$ a $t=0$ (corrente iniziale nulla). Subito dopo la chiusura:`,
      r`$i=0$ e tutta la tensione $\mathcal E$ cade sull'induttore`,
      [r`$i=\mathcal E/R$ e la tensione sull'induttore è nulla`, r`$i=\mathcal E/R$ e la tensione sull'induttore è $\mathcal E$`, r`$i=0$ e la tensione sull'induttore è nulla`],
      r`$i(0)=0$ per continuità, quindi $V_R=0$ e $\mathcal E=V_L$ in quell'istante: $|\mathcal E_L|=\mathcal E$.`],
    ["M", r`Un induttore da $0{,}2\ \text{H}$ è in serie a un resistore da $100\ \Omega$. La costante di tempo del circuito RL è:`,
      r`$2\ \text{ms}$`, [r`$20\ \text{ms}$`, r`$0{,}5\ \text{ms}$`, r`$200\ \text{ms}$`],
      r`$\tau=L/R=0{,}2/100=2\cdot10^{-3}\ \text{s}$.`],
    ["F", r`Nella chiusura di un circuito RL, dopo un tempo $t=\tau=L/R$ la corrente ha raggiunto circa:`,
      r`il $63\%$ del valore finale $\mathcal E/R$`, [r`il $37\%$ del valore finale`, r`il $50\%$ del valore finale`, r`il $95\%$ del valore finale`],
      r`$i(t)=\dfrac{\mathcal E}{R}\left(1-e^{-t/\tau}\right)$: per $t=\tau$ vale $1-e^{-1}\approx0{,}63$.`],
    ["D", r`Nella chiusura di un circuito RL, dopo quanto tempo la corrente raggiunge metà del valore finale?`,
      r`$t=\tau\ln2\approx0{,}69\,\tau$`, [r`$t=\tau/2$`, r`$t=\tau$`, r`$t=2\tau$`],
      r`$1-e^{-t/\tau}=\tfrac12$ implica $e^{-t/\tau}=\tfrac12$, cioè $t=\tau\ln2$.`],
    ["D", r`In un circuito RL serie la resistenza $R$ viene raddoppiata (stessi $\mathcal E$ ed $L$). Corrente finale e costante di tempo:`,
      r`la corrente finale si dimezza e $\tau$ si dimezza`,
      [r`la corrente finale si dimezza e $\tau$ raddoppia`, r`la corrente finale raddoppia e $\tau$ si dimezza`, r`la corrente finale si dimezza e $\tau$ resta invariata`],
      r`$i_\infty=\mathcal E/R$ e $\tau=L/R$ sono entrambe inversamente proporzionali a $R$.`],
    ["D", r`Aprendo bruscamente l'interruttore di un circuito RL percorso da corrente, ai contatti compare una tensione molto elevata (scintilla) perché:`,
      r`$di/dt$ diventa molto grande e $\mathcal E_L=-L\,di/dt$ si oppone alla diminuzione della corrente`,
      [r`l'induttanza $L$ aumenta all'apertura`, r`la fem del generatore si moltiplica`, r`la resistenza del circuito diventa nulla`],
      r`Con resistenza di apertura $R'\gg R$ si ha $|\mathcal E_L|(0)=\mathcal E\,R'/R\gg\mathcal E$ e $\tau'=L/R'\ll\tau$.`],
    ["D", r`Nell'apertura di un circuito RL, l'extracorrente di apertura (nell'istante iniziale) ha verso:`,
      r`uguale a quello della corrente che circolava prima, perché si oppone alla sua diminuzione`,
      [r`opposto a quello della corrente che circolava prima`, r`indipendente dal verso della corrente originaria`, r`nullo: non circola corrente alcuna`],
      r`La fem autoindotta tende a mantenere il flusso: la corrente non può azzerarsi bruscamente e continua a circolare nello stesso verso, decadendo con $\tau'=L/R'$.`],

    // ---------- energia magnetica ----------
    ["F", r`La corrente in un induttore raddoppia. L'energia magnetica immagazzinata:`,
      r`quadruplica`, [r`raddoppia`, r`resta invariata`, r`si dimezza`],
      r`$U=\tfrac12Li^2\propto i^2$.`],
    ["M", r`In un circuito RL alimentato da un generatore, il lavoro erogato si ripartisce in due contributi. Quale è corretta?`,
      r`$R i^2dt$ dissipato per effetto Joule e $Li\,di$ immagazzinato come energia magnetica`,
      [r`tutto dissipato per effetto Joule`, r`tutto immagazzinato nell'induttore`, r`$Li\,di$ dissipato per effetto Joule e $Ri^2dt$ immagazzinato`],
      r`$\mathcal E\,i\,dt=Ri^2dt+L\,i\,di$: il secondo termine integrato da $0$ a $i$ dà $\tfrac12Li^2$.`],
    ["M", r`In un campo magnetico $B=0{,}5\ \text{T}$ nel vuoto, la densità di energia magnetica vale circa:`,
      r`$9{,}95\cdot10^{4}\ \text{J/m}^3$`, [r`$1{,}99\cdot10^{5}\ \text{J/m}^3$`, r`$4{,}97\cdot10^{4}\ \text{J/m}^3$`, r`$2{,}49\cdot10^{4}\ \text{J/m}^3$`],
      r`$u_m=\dfrac{B^2}{2\mu_0}=\dfrac{0{,}25}{2\cdot4\pi\cdot10^{-7}}\approx9{,}95\cdot10^4\ \text{J/m}^3$.`],
    ["D", r`Nei materiali ferromagnetici, percorrendo un intero ciclo di isteresi, l'integrale $\oint H\,dB$ rappresenta:`,
      r`l'energia per unità di volume dissipata in calore per ciclo`,
      [r`l'energia per unità di volume restituita interamente al circuito`, r`sempre zero, come nei mezzi lineari`, r`l'energia magnetica massima immagazzinata`],
      r`Nei mezzi lineari $\oint H\,dB=0$ (energia restituita); nel ferromagnetico l'area del ciclo è il lavoro irreversibile trasformato in calore.`],

    // ---------- mutua induzione ----------
    ["M", r`Due circuiti rigidi sono accoppiati. Una corrente di $1\ \text{A}$ nel circuito 1 produce un flusso di $2\ \text{mWb}$ attraverso il circuito 2. Una corrente di $1\ \text{A}$ nel circuito 2 produrrà attraverso il circuito 1 un flusso di:`,
      r`$2\ \text{mWb}$`, [r`$1\ \text{mWb}$`, r`$4\ \text{mWb}$`, r`$0{,}5\ \text{mWb}$`],
      r`Vale $M_{12}=M_{21}=M$: qui $M=\Phi_{1\to2}/i_1=2\ \text{mH}$ e $\Phi_{2\to1}=Mi_2=2\ \text{mWb}$.`],
    ["M", r`La corrente nel circuito 1 passa da $5\ \text{A}$ a $0$ in $0{,}1\ \text{s}$ (variazione uniforme). Con $M=20\ \text{mH}$, il modulo della fem media indotta nel circuito 2 è:`,
      r`$1\ \text{V}$`, [r`$0{,}1\ \text{V}$`, r`$10\ \text{V}$`, r`$0{,}5\ \text{V}$`],
      r`$|\mathcal E_2|=M\left|\dfrac{di_1}{dt}\right|=0{,}02\cdot\dfrac{5}{0{,}1}=1\ \text{V}$.`],
    ["D", r`Due circuiti accoppiati hanno $L_1=2\ \text{H}$, $L_2=3\ \text{H}$, $M=1\ \text{H}$ e sono percorsi da $i_1=2\ \text{A}$ e $i_2=1\ \text{A}$. L'energia magnetica totale è:`,
      r`$7{,}5\ \text{J}$`, [r`$5{,}5\ \text{J}$`, r`$3{,}5\ \text{J}$`, r`$9{,}5\ \text{J}$`],
      r`$U=\tfrac12L_1i_1^2+\tfrac12L_2i_2^2+Mi_1i_2=4+1{,}5+2=7{,}5\ \text{J}$.`],
    ["D", r`Per due circuiti accoppiati con induttanze $L_1=4\ \text{mH}$ e $L_2=9\ \text{mH}$, quale è il massimo valore possibile del coefficiente di mutua induzione $M$?`,
      r`$6\ \text{mH}$`, [r`$13\ \text{mH}$`, r`$36\ \text{mH}$`, r`$6{,}5\ \text{mH}$`],
      r`Vale $M\le\sqrt{L_1L_2}=\sqrt{36}=6\ \text{mH}$ (coefficiente di accoppiamento $k=M/\sqrt{L_1L_2}\le1$), perché l'energia magnetica deve restare non negativa.`],
    ["M", r`Il circuito 1 viene chiuso su un generatore; vicino ad esso c'è un circuito 2 chiuso su un resistore, senza contatto elettrico. Nel circuito 2 si osserva:`,
      r`una corrente transitoria con verso tale da opporsi all'aumento del flusso, che si annulla a regime`,
      [r`nessuna corrente, perché non c'è contatto elettrico`, r`una corrente costante a regime`, r`una corrente transitoria con lo stesso verso di quella nel circuito 1`],
      r`Mentre $i_1$ cresce, il flusso $Mi_1$ nel circuito 2 varia e per Lenz si genera una corrente che si oppone all'aumento; a regime $di_1/dt=0$ e la fem è nulla.`]
,

    // =================== GENERATORI ===================
    // 1 fem cinetica barra
    () => {
      const b = G.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.8]), v = G.pick([1.5, 2, 3, 4, 5, 6]), B = G.pick([0.1, 0.2, 0.4, 0.5, 0.8]);
      const e = v * B * b;
      const m = G.mc(e, [2 * e, e / 2, v * B, B * b, v * b, 4 * e, e / 4], x => "$" + G.u(x, r`\text{V}`) + "$");
      return ["F", r`Una sbarra conduttrice di lunghezza $b=${G.n(b)}\ \text{m}$ si muove con velocità $v=${G.n(v)}\ \text{m/s}$ perpendicolarmente a un campo uniforme $B=${G.n(B)}\ \text{T}$ (sbarra, velocità e campo mutuamente perpendicolari). La fem ai suoi capi vale:`,
        m.good, m.bad, r`$\mathcal E=vBb=${G.n(v)}\cdot${G.n(B)}\cdot${G.n(b)}=${G.n(e)}\ \text{V}$.`];
    },
    // 2 corrente indotta nella barra
    () => {
      const b = G.pick([0.2, 0.4, 0.5, 0.8]), v = G.pick([2, 3, 5, 6]), B = G.pick([0.2, 0.5, 1]), R = G.pick([2, 4, 5, 10]);
      const e = v * B * b, i = e / R;
      const m = G.mc(i * 1000, [e * R * 1000, 2 * i * 1000, i * 500, e * 1000], x => "$" + G.u(x, r`\text{mA}`) + "$");
      return ["F", r`Una sbarra di lunghezza $b=${G.n(b)}\ \text{m}$ scorre con $v=${G.n(v)}\ \text{m/s}$ su rotaie parallele chiuse su un circuito di resistenza totale $R=${G.n(R)}\ \Omega$, in un campo uniforme $B=${G.n(B)}\ \text{T}$ perpendicolare al piano. La corrente indotta vale:`,
        m.good, m.bad, r`$i=\dfrac{vBb}{R}=\dfrac{${G.n(v)}\cdot${G.n(B)}\cdot${G.n(b)}}{${G.n(R)}}=${G.n(i * 1000)}\ \text{mA}$.`];
    },
    // 3 forza frenante
    () => {
      const b = G.pick([0.2, 0.3, 0.4, 0.5]), v = G.pick([2, 3, 4, 5]), B = G.pick([0.5, 0.8, 1, 1.2]), R = G.pick([0.5, 1, 2, 4]);
      const F = B * B * b * b * v / R;
      const m = G.mc(F * 1000, [B * b * v / R * 1000, B * B * b * b * v * 1000, 2 * F * 1000, F * 500, 4 * F * 1000, F * 250], x => "$" + G.u(x, r`\text{mN}`) + "$");
      return ["M", r`Una sbarra di lunghezza $b=${G.n(b)}\ \text{m}$ scorre con velocità costante $v=${G.n(v)}\ \text{m/s}$ su rotaie chiuse su un circuito di resistenza totale $R=${G.n(R)}\ \Omega$, in $B=${G.n(B)}\ \text{T}$ perpendicolare al piano. Il modulo della forza magnetica sulla sbarra è:`,
        m.good, m.bad, r`$F=iBb=\dfrac{B^2b^2v}{R}=\dfrac{${G.n(B)}^2\cdot${G.n(b)}^2\cdot${G.n(v)}}{${G.n(R)}}=${G.n(F * 1000)}\ \text{mN}$.`];
    },
    // 4 potenza meccanica
    () => {
      const b = G.pick([0.2, 0.3, 0.4, 0.5]), v = G.pick([2, 3, 4, 5]), B = G.pick([0.5, 0.8, 1, 1.2]), R = G.pick([2, 4, 5, 8]);
      const e = v * B * b, P = e * e / R;
      const m = G.mc(P * 1000, [2 * P * 1000, P * 500, 4 * P * 1000, e * e * R * 1000, P * R * 1000], x => "$" + G.u(x, r`\text{mW}`) + "$");
      return ["M", r`Per mantenere a velocità costante $v=${G.n(v)}\ \text{m/s}$ una sbarra di lunghezza $b=${G.n(b)}\ \text{m}$ che chiude un circuito di resistenza totale $R=${G.n(R)}\ \Omega$ in $B=${G.n(B)}\ \text{T}$ (perpendicolare al piano), serve una potenza meccanica pari a:`,
        m.good, m.bad, r`$\mathcal E=vBb=${G.n(e)}\ \text{V}$ e $P=\dfrac{\mathcal E^2}{R}=${G.n(P * 1000)}\ \text{mW}$ (uguale alla potenza dissipata per effetto Joule).`];
    },
    // 5 scala potenza
    () => {
      const k = G.pick([2, 3, 4, 5]);
      const m = G.mc(k * k, [k, k ** 3, 1 / k, 2 * k + 1], x => "$" + G.n(x) + "$");
      return ["F", r`La velocità di una sbarra che chiude un circuito (campo e resistenza invariati) viene moltiplicata per $${G.n(k)}$ e mantenuta costante. La potenza meccanica necessaria viene moltiplicata per:`,
        m.good, m.bad, r`$P=\dfrac{B^2b^2}{R}v^2\propto v^2$: il fattore è $${G.n(k)}^2=${G.n(k * k)}$.`];
    },
    // 6 Faraday variazione di B
    () => {
      const S = G.pick([50, 100, 200, 250]), B1 = G.pick([10, 20, 30]), B2 = G.pick([50, 60, 80, 100]), dt = G.pick([10, 20, 25, 50]);
      const c = S * (B2 - B1) * 0.1 / dt;
      const m = G.mc(c, [S * (B2 + B1) * 0.1 / dt, S * B2 * 0.1 / dt, c * 1e4, c / 100], x => "$" + G.u(x, r`\text{mV}`) + "$");
      return ["F", r`Una spira piana di area $${G.n(S)}\ \text{cm}^2$ è perpendicolare a un campo uniforme che passa in modo lineare da $${G.n(B1)}\ \text{mT}$ a $${G.n(B2)}\ \text{mT}$ in $${G.n(dt)}\ \text{ms}$. Il modulo della fem media indotta è:`,
        m.good, m.bad, r`$|\mathcal E|=S\,\dfrac{\Delta B}{\Delta t}=${G.n(S)}\cdot10^{-4}\cdot\dfrac{${G.n(B2 - B1)}\cdot10^{-3}}{${G.n(dt)}\cdot10^{-3}}=${G.n(c)}\ \text{mV}$.`];
    },
    // 7 N spire
    () => {
      const N = G.pick([50, 100, 200, 500]), Ph = G.pick([1, 2, 3, 4, 5]), dt = G.pick([10, 20, 40, 50]);
      const c = N * Ph / dt;
      const m = G.mc(c, [c / N, c * N, c / 1000, c * 1000], x => "$" + G.u(x, r`\text{V}`) + "$");
      return ["F", r`Una bobina di $N=${G.n(N)}$ spire è attraversata da un flusso che, in ciascuna spira, passa uniformemente da $0$ a $${G.n(Ph)}\ \text{mWb}$ in $${G.n(dt)}\ \text{ms}$. Il modulo della fem media ai capi della bobina è:`,
        m.good, m.bad, r`$|\mathcal E|=N\,\dfrac{\Delta\Phi}{\Delta t}=${G.n(N)}\cdot\dfrac{${G.n(Ph)}\cdot10^{-3}}{${G.n(dt)}\cdot10^{-3}}=${G.n(c)}\ \text{V}$.`];
    },
    // 8 flusso sinusoidale
    () => {
      const P0 = G.pick([2, 4, 5, 10]), f = G.pick([50, 60, 100, 400]);
      const c = 2 * Math.PI * f * P0 * 1e-3;
      const m = G.mc(c, [f * P0 * 1e-3, 2 * c, c / 2, 2 * Math.PI * c], x => "$" + G.u(x, r`\text{V}`) + "$");
      return ["M", r`Il flusso attraverso una spira varia come $\Phi(t)=\Phi_0\sin(2\pi f t)$ con $\Phi_0=${G.n(P0)}\ \text{mWb}$ e $f=${G.n(f)}\ \text{Hz}$. Il valore massimo del modulo della fem indotta è:`,
        m.good, m.bad, r`$\mathcal E=-\dfrac{d\Phi}{dt}=-2\pi f\Phi_0\cos(2\pi ft)$, con massimo $2\pi f\Phi_0=${G.n(c)}\ \text{V}$.`];
    },
    // 9 spira rotante
    () => {
      const N = G.pick([100, 200, 500]), B = G.pick([0.1, 0.2, 0.5]), S = G.pick([100, 200, 250]), f = G.pick([20, 25, 50]);
      const c = N * B * S * 1e-4 * 2 * Math.PI * f;
      const m = G.mc(c, [N * B * S * 1e-4 * f, c / N, c / 2, c * 2], x => "$" + G.u(x, r`\text{V}`) + "$");
      return ["M", r`Una bobina di $N=${G.n(N)}$ spire, ciascuna di area $${G.n(S)}\ \text{cm}^2$, ruota con frequenza $f=${G.n(f)}\ \text{Hz}$ attorno a un asse perpendicolare a un campo uniforme $B=${G.n(B)}\ \text{T}$. Il valore massimo della fem è:`,
        m.good, m.bad, r`$\mathcal E_{max}=NBS\omega=NBS\cdot2\pi f=${G.n(N)}\cdot${G.n(B)}\cdot${G.n(S * 1e-4)}\cdot2\pi\cdot${G.n(f)}=${G.n(c)}\ \text{V}$.`];
    },
    // 10 Barlow fem
    () => {
      const a = G.pick([0.1, 0.2, 0.3]), B = G.pick([50, 100, 200]), w = G.pick([50, 100, 150, 200]);
      const c = 0.5 * w * (B * 1e-3) * a * a * 1000;
      const m = G.mc(c, [2 * c, c / 2, 0.5 * w * (B * 1e-3) * a * 1000, w * (B * 1e-3) * a * 1000], x => "$" + G.u(x, r`\text{mV}`, 4) + "$");
      return ["M", r`Un disco metallico di raggio $a=${G.n(a)}\ \text{m}$ ruota con velocità angolare $\omega=${G.n(w)}\ \text{rad/s}$ in un campo uniforme $B=${G.n(B)}\ \text{mT}$ perpendicolare al disco. La fem indotta tra il centro e il bordo è:`,
        m.good, m.bad, r`$\mathcal E=\tfrac12\omega Ba^2=\tfrac12\cdot${G.n(w)}\cdot${G.n(B * 1e-3)}\cdot${G.n(a)}^2=${G.n(c, 4)}\ \text{mV}$.`];
    },
    // 11 Barlow momento frenante
    () => {
      const a = G.pick([0.1, 0.15, 0.2]), B = G.pick([0.5, 1, 1.5]), w = G.pick([20, 50, 100]), R = G.pick([0.02, 0.05, 0.1]);
      const c = B * B * a ** 4 * w / (4 * R) * 1000;
      const m = G.mc(c, [2 * c, 4 * c, c / 2, B * B * a * a * w / (4 * R) * 1000], x => "$" + G.u(x, r`\text{mN}\cdot\text{m}`) + "$");
      return ["D", r`Un disco di Barlow di raggio $a=${G.n(a)}\ \text{m}$ ruota con $\omega=${G.n(w)}\ \text{rad/s}$ in $B=${G.n(B)}\ \text{T}$ uniforme e perpendicolare; il circuito di chiusura ha resistenza totale $R=${G.n(R)}\ \Omega$. Il modulo del momento frenante elettromagnetico è:`,
        m.good, m.bad, r`$M=\dfrac{B^2a^4}{4R}\omega=\dfrac{${G.n(B)}^2\cdot${G.n(a)}^4\cdot${G.n(w)}}{4\cdot${G.n(R)}}\approx${G.n(c)}\ \text{mN}\cdot\text{m}$.`];
    },
    // 12 Felici, variazione di B
    () => {
      const S = G.pick([100, 200, 400]), B1 = G.pick([0.2, 0.4, 0.6]), B2 = G.pick([0.8, 1, 1.2]), R = G.pick([0.5, 1, 2, 4]);
      const c = S * (B2 - B1) * 0.1 / R;
      const m = G.mc(c, [S * (B2 + B1) * 0.1 / R, S * (B2 - B1) * 0.1 * R, c * 1e4, c / 2], x => "$" + G.u(x, r`\text{mC}`) + "$");
      return ["M", r`Una spira di area $${G.n(S)}\ \text{cm}^2$ e resistenza $R=${G.n(R)}\ \Omega$ è perpendicolare a un campo uniforme che passa lentamente da $${G.n(B1)}\ \text{T}$ a $${G.n(B2)}\ \text{T}$. La carica totale che attraversa la spira è:`,
        m.good, m.bad, r`Legge di Felici: $q=\dfrac{|\Delta\Phi|}{R}=\dfrac{S\,\Delta B}{R}=\dfrac{${G.n(S)}\cdot10^{-4}\cdot${G.n(B2 - B1)}}{${G.n(R)}}=${G.n(c)}\ \text{mC}$.`];
    },
    // 13 Felici, rotazione di 180 gradi
    () => {
      const B = G.pick([0.1, 0.2, 0.5]), S = G.pick([100, 200, 400]), R = G.pick([0.1, 0.2, 0.5, 1]);
      const c = 2 * B * S * 1e-4 / R * 1000;
      const m = G.mc(c, [c / 2, 2 * c, c / 4, c * 1e4], x => "$" + G.u(x, r`\text{mC}`) + "$");
      return ["M", r`Una spira di area $${G.n(S)}\ \text{cm}^2$ e resistenza $R=${G.n(R)}\ \Omega$, con piano perpendicolare a un campo uniforme $B=${G.n(B)}\ \text{T}$, viene ruotata di $180^\circ$ attorno a un suo diametro. La carica totale che circola è:`,
        m.good, m.bad, r`Il flusso passa da $+BS$ a $-BS$: $q=\dfrac{2BS}{R}=\dfrac{2\cdot${G.n(B)}\cdot${G.n(S * 1e-4)}}{${G.n(R)}}=${G.n(c)}\ \text{mC}$.`];
    },
    // 14 E indotto dentro la regione di campo
    () => {
      const R = G.pick([5, 8, 10]), r1 = G.pick([10, 20, 30, 40]), d = G.pick([0.2, 0.5, 1, 2]);
      const c = r1 * d / 2;
      const out = (R * 1e-2) ** 2 / (2 * r1 * 1e-3) * d * 1000;
      const m = G.mc(c, [2 * c, out, c / 2, 4 * c], x => "$" + G.u(x, r`\text{mV/m}`) + "$");
      return ["M", r`In una regione cilindrica di raggio $R=${G.n(R)}\ \text{cm}$ il campo magnetico, uniforme e parallelo all'asse, varia con $dB/dt=${G.n(d)}\ \text{T/s}$. A distanza $r=${G.n(r1)}\ \text{mm}$ dall'asse il modulo del campo elettrico indotto è:`,
        m.good, m.bad, r`$E\cdot2\pi r=\pi r^2\left|\dfrac{dB}{dt}\right|$ implica $E=\dfrac r2\left|\dfrac{dB}{dt}\right|=\dfrac{${G.n(r1 * 1e-3)}}{2}\cdot${G.n(d)}=${G.n(c)}\ \text{mV/m}$.`];
    },
    // 15 E indotto fuori dalla regione di campo
    () => {
      const R = G.pick([2, 3, 4, 5]), r1 = G.pick([8, 10, 12, 15, 20]), d = G.pick([0.2, 0.5, 1, 2]);
      const c = R * R / (2 * r1) * 10 * d;
      const m = G.mc(c, [5 * r1 * d, 5 * R * d, 2 * c, c / 2], x => "$" + G.u(x, r`\text{mV/m}`) + "$");
      return ["D", r`Una regione cilindrica di raggio $R=${G.n(R)}\ \text{cm}$ contiene un campo magnetico uniforme e parallelo all'asse, con $dB/dt=${G.n(d)}\ \text{T/s}$; fuori dalla regione il campo è nullo. A distanza $r=${G.n(r1)}\ \text{cm}$ dall'asse il modulo del campo elettrico indotto è:`,
        m.good, m.bad, r`Il flusso concatenato è $\pi R^2B$, quindi $E=\dfrac{R^2}{2r}\left|\dfrac{dB}{dt}\right|=\dfrac{${G.n((R * 1e-2) ** 2)}}{2\cdot${G.n(r1 * 1e-2)}}\cdot${G.n(d)}=${G.n(c)}\ \text{mV/m}$.`];
    },
    // 16 fem su una circonferenza interna
    () => {
      const r1 = G.pick([2, 3, 4, 5, 6, 8]), d = G.pick([0.5, 1, 2, 4]);
      const c = Math.PI * (r1 * 1e-2) ** 2 * d * 1000;
      const m = G.mc(c, [Math.PI * 0.01 * d * 1000, 2 * Math.PI * (r1 * 1e-2) * d * 1000, c / 2, 2 * c], x => "$" + G.u(x, r`\text{mV}`) + "$");
      return ["M", r`Un campo magnetico uniforme, parallelo all'asse di una regione cilindrica di raggio $10\ \text{cm}$, varia con $dB/dt=${G.n(d)}\ \text{T/s}$. La fem lungo una circonferenza coassiale di raggio $r=${G.n(r1)}\ \text{cm}$ vale in modulo:`,
        m.good, m.bad, r`$|\mathcal E|=\pi r^2\left|\dfrac{dB}{dt}\right|=\pi\cdot${G.n((r1 * 1e-2) ** 2)}\cdot${G.n(d)}=${G.n(c)}\ \text{mV}$ (conta solo il flusso concatenato dalla circonferenza).`];
    },
    // 17 induttanza solenoide
    () => {
      const N = G.pick([500, 800, 1000, 1500]), l = G.pick([20, 25, 40, 50]), r1 = G.pick([10, 15, 20, 25]);
      const L = 4 * Math.PI * 1e-7 * N * N * Math.PI * (r1 * 1e-3) ** 2 / (l * 1e-2) * 1000;
      const m = G.mc(L, [4 * L, L / N, L / 2, 2 * L], x => "$" + G.u(x, r`\text{mH}`) + "$");
      return ["M", r`Un solenoide lungo $${G.n(l)}\ \text{cm}$, con $N=${G.n(N)}$ spire e raggio $${G.n(r1)}\ \text{mm}$, può essere considerato ideale. La sua induttanza vale circa:`,
        m.good, m.bad, r`$L=\mu_0\dfrac{N^2\Sigma}{\ell}=4\pi\cdot10^{-7}\cdot\dfrac{${G.n(N)}^2\cdot\pi\cdot(${G.n(r1 * 1e-3)})^2}{${G.n(l * 1e-2)}}\approx${G.n(L)}\ \text{mH}$.`];
    },
    // 18 fem autoindotta
    () => {
      const L = G.pick([20, 50, 80, 200, 500]), di = G.pick([1, 2, 3, 5]), dt = G.pick([5, 10, 20, 50]);
      const c = L * di / dt;
      const m = G.mc(c, [c / 1000, c * 1000, L * 1e-3 * di, L * di], x => "$" + G.u(x, r`\text{V}`) + "$");
      return ["F", r`In un induttore da $L=${G.n(L)}\ \text{mH}$ la corrente varia uniformemente di $${G.n(di)}\ \text{A}$ in $${G.n(dt)}\ \text{ms}$. Il modulo della fem autoindotta è:`,
        m.good, m.bad, r`$|\mathcal E_L|=L\left|\dfrac{di}{dt}\right|=${G.n(L * 1e-3)}\cdot\dfrac{${G.n(di)}}{${G.n(dt * 1e-3)}}=${G.n(c)}\ \text{V}$.`];
    },
    // 19 nucleo ferromagnetico
    () => {
      const L0 = G.pick([2, 5, 10, 20]), mu = G.pick([200, 500, 1000, 2000]);
      const c = L0 * 1e-3 * mu;
      const m = G.mc(c, [L0 * 1e-3 / mu, L0 * 1e-3 * mu * mu, L0 * 1e-3 * Math.sqrt(mu), L0 * 1e-3 + mu], x => "$" + G.u(x, r`\text{H}`) + "$");
      return ["F", r`Un solenoide nel vuoto ha induttanza $L_0=${G.n(L0)}\ \text{mH}$. Inserendo un nucleo di materiale lineare con $\mu_r=${G.n(mu)}$ che riempie tutto il volume, l'induttanza diventa:`,
        m.good, m.bad, r`Con $\mu=\mu_r\mu_0$ si ha $L=\mu_rL_0=${G.n(mu)}\cdot${G.n(L0 * 1e-3)}=${G.n(c)}\ \text{H}$.`];
    },
    // 20 costante di tempo RL
    () => {
      const L = G.pick([12, 24, 36, 60, 150]), R = G.pick([20, 30, 40, 50, 80, 100, 200, 250]);
      const c = L / R;
      const m = G.mc(c, [R / L, L * R, c * 1000, c / 1000], x => "$" + G.u(x, r`\text{ms}`) + "$");
      return ["F", r`Un induttore ideale da $L=${G.n(L)}\ \text{mH}$ è in serie a un resistore da $R=${G.n(R)}\ \Omega$. La costante di tempo del circuito RL è:`,
        m.good, m.bad, r`$\tau=\dfrac LR=\dfrac{${G.n(L * 1e-3)}}{${G.n(R)}}\ \text{s}=${G.n(c)}\ \text{ms}$.`];
    },
    // 21 corrente RL in un istante
    () => {
      const tau = G.pick([2, 5, 10]), R = G.pick([10, 20, 30, 50]), k = G.pick([1, 2, 3]), E = G.pick([6, 12, 24]);
      const L = tau * R, I = E / R * 1000, f1 = 1 - Math.exp(-k);
      const m = G.mc(I * f1, [I, I * Math.exp(-k), I * (1 - Math.exp(-2 * k)), I * (1 - Math.exp(-k / 2))], x => "$" + G.u(x, r`\text{mA}`) + "$");
      return ["M", r`Un induttore da $L=${G.n(L)}\ \text{mH}$ è in serie a un resistore $R=${G.n(R)}\ \Omega$ e a un generatore $\mathcal E=${G.n(E)}\ \text{V}$. L'interruttore viene chiuso a $t=0$ con corrente iniziale nulla. All'istante $t=${G.n(k * tau)}\ \text{ms}$ la corrente vale:`,
        m.good, m.bad, r`$\tau=L/R=${G.n(tau)}\ \text{ms}$, quindi $t=${G.n(k)}\tau$ e $i=\dfrac{\mathcal E}{R}\left(1-e^{-${G.n(k)}}\right)=${G.n(I)}\ \text{mA}\cdot${G.n(f1)}=${G.n(I * f1)}\ \text{mA}$.`];
    },
    // 22 tensione sull'induttore
    () => {
      const tau = G.pick([2, 5, 10]), R = G.pick([10, 20, 30, 50]), k = G.pick([1, 2, 3]), E = G.pick([6, 12, 24]);
      const L = tau * R, c = E * Math.exp(-k);
      const m = G.mc(c, [E * (1 - Math.exp(-k)), E, E * Math.exp(-2 * k), E * Math.exp(-k / 2)], x => "$" + G.u(x, r`\text{V}`) + "$");
      return ["M", r`Un induttore ideale da $L=${G.n(L)}\ \text{mH}$ è in serie a un resistore $R=${G.n(R)}\ \Omega$ e a un generatore $\mathcal E=${G.n(E)}\ \text{V}$, chiuso a $t=0$ con corrente iniziale nulla. All'istante $t=${G.n(k * tau)}\ \text{ms}$ la tensione ai capi dell'induttore vale in modulo:`,
        m.good, m.bad, r`$\tau=L/R=${G.n(tau)}\ \text{ms}$, quindi $|\mathcal E_L|=\mathcal E\,e^{-t/\tau}=${G.n(E)}\cdot e^{-${G.n(k)}}=${G.n(c)}\ \text{V}$.`];
    },
    // 23 energia a regime
    () => {
      const E = G.pick([6, 12, 24]), R = G.pick([2, 4, 5, 8]), L = G.pick([50, 100, 200, 500]);
      const i = E / R, c = 0.5 * L * i * i;
      const m = G.mc(c, [2 * c, 0.5 * L * i, 0.5 * L * E * E, c / 2], x => "$" + G.u(x, r`\text{mJ}`) + "$");
      return ["M", r`Un induttore ideale da $L=${G.n(L)}\ \text{mH}$ è in serie a un resistore $R=${G.n(R)}\ \Omega$ e a un generatore $\mathcal E=${G.n(E)}\ \text{V}$. A regime, l'energia immagazzinata nell'induttore vale:`,
        m.good, m.bad, r`A regime $i=\mathcal E/R=${G.n(i)}\ \text{A}$ e $U=\tfrac12Li^2=\tfrac12\cdot${G.n(L * 1e-3)}\cdot${G.n(i)}^2=${G.n(c)}\ \text{mJ}$.`];
    },
    // 24 tempo per raggiungere una frazione
    () => {
      const L = G.pick([12, 24, 36, 60, 150]), R = G.pick([20, 30, 40, 50, 80, 100, 200, 250]), f = G.pick([0.75, 0.8, 0.9, 0.95]);
      const tau = L / R, c = -tau * Math.log(1 - f);
      const m = G.mc(c, [f * tau, -tau * Math.log(f), tau / (1 - f), tau * Math.log(f / (1 - f))], x => "$" + G.u(x, r`\text{ms}`) + "$");
      return ["M", r`Un circuito RL serie ha $L=${G.n(L)}\ \text{mH}$ e $R=${G.n(R)}\ \Omega$ ed è chiuso a $t=0$ su un generatore (corrente iniziale nulla). Dopo quanto tempo la corrente raggiunge il $${G.n(f * 100)}\%$ del valore finale?`,
        m.good, m.bad, r`$\tau=L/R=${G.n(tau)}\ \text{ms}$. Da $1-e^{-t/\tau}=${G.n(f)}$ segue $t=-\tau\ln(${G.n(1 - f)})=${G.n(c)}\ \text{ms}$.`];
    },
    // 25 apertura: picco di fem
    () => {
      const E = G.pick([6, 12, 24]), R = G.pick([10, 20, 50]), Rp = G.pick([1000, 2000, 5000, 10000]);
      const c = E * Rp / R;
      const m = G.mc(c, [E, E * R / Rp, E * Rp, c / R], x => "$" + G.u(x, r`\text{V}`) + "$");
      return ["D", r`Un circuito RL è percorso da corrente a regime $i_0=\mathcal E/R$ con $\mathcal E=${G.n(E)}\ \text{V}$ e $R=${G.n(R)}\ \Omega$. All'apertura il generatore viene escluso e l'induttore si richiude su una resistenza totale $R'=${G.n(Rp)}\ \Omega$ (scintilla). Nell'istante iniziale dopo l'apertura, il modulo della fem autoindotta è:`,
        m.good, m.bad, r`La corrente non cambia subito: $i(0)=\mathcal E/R$. La fem autoindotta deve sostenere la corrente su $R'$: $|\mathcal E_L|=R'\,i(0)=\mathcal E\,\dfrac{R'}{R}=${G.n(E)}\cdot\dfrac{${G.n(Rp)}}{${G.n(R)}}=${G.n(c)}\ \text{V}$.`];
    },
    // 26 apertura: costante di tempo
    () => {
      const L = G.pick([0.2, 0.5, 1, 2]), R = G.pick([10, 20, 50]), Rp = G.pick([1000, 2000, 5000]);
      const c = L / Rp * 1e6;
      const m = G.mc(c, [L / R * 1e6, c * 1000, c / 1000, 2 * c], x => "$" + G.u(x, r`\mu\text{s}`) + "$");
      return ["D", r`Un induttore da $L=${G.n(L)}\ \text{H}$, in serie a un resistore $R=${G.n(R)}\ \Omega$, viene scollegato dal generatore; il circuito si richiude attraverso una scintilla di resistenza $R'=${G.n(Rp)}\ \Omega\gg R$. Con quale costante di tempo decade la corrente subito dopo l'apertura?`,
        m.good, m.bad, r`$\tau'=\dfrac{L}{R'}=\dfrac{${G.n(L)}}{${G.n(Rp)}}\ \text{s}=${G.n(c)}\ \mu\text{s}$, molto minore di $\tau=L/R$.`];
    },
    // 27 di/dt iniziale
    () => {
      const E = G.pick([6, 12, 24]), L = G.pick([20, 50, 100, 200, 300]);
      const c = E / (L * 1e-3);
      const m = G.mc(c, [c / 1000, c * 1000, E * L * 1e-3, E / L], x => "$" + G.u(x, r`\text{A/s}`) + "$");
      return ["F", r`Un induttore ideale da $L=${G.n(L)}\ \text{mH}$ (corrente iniziale nulla) viene collegato in serie a un resistore e a un generatore $\mathcal E=${G.n(E)}\ \text{V}$. Subito dopo la chiusura dell'interruttore, la rapidità di variazione della corrente $di/dt$ vale:`,
        m.good, m.bad, r`A $t=0$ la caduta sul resistore è nulla e $\mathcal E=L\,\dfrac{di}{dt}$, quindi $\dfrac{di}{dt}=\dfrac{\mathcal E}{L}=\dfrac{${G.n(E)}}{${G.n(L * 1e-3)}}=${G.n(c)}\ \text{A/s}$.`];
    },
    // 28 energia di un induttore
    () => {
      const L = G.pick([10, 40, 100, 200, 500]), i = G.pick([2, 3, 4, 5, 6]);
      const c = 0.5 * L * i * i;
      const m = G.mc(c, [2 * c, L * i / 2, L * i, c / 2, 4 * c, c / 4], x => "$" + G.u(x, r`\text{mJ}`) + "$");
      return ["F", r`Un induttore da $L=${G.n(L)}\ \text{mH}$ è percorso da una corrente $i=${G.n(i)}\ \text{A}$. L'energia magnetica immagazzinata vale:`,
        m.good, m.bad, r`$U=\tfrac12Li^2=\tfrac12\cdot${G.n(L * 1e-3)}\cdot${G.n(i)}^2=${G.n(c)}\ \text{mJ}$.`];
    },
    // 29 energia, scala con la corrente
    () => {
      const U1 = G.pick([0.5, 1, 2, 4]), k = G.pick([1.5, 2, 2.5, 3, 4]);
      const c = U1 * k * k;
      const m = G.mc(c, [U1 * k, U1 * k ** 3, U1 / (k * k), U1 * Math.sqrt(k)], x => "$" + G.u(x, r`\text{J}`) + "$");
      return ["F", r`Un induttore con corrente $i_1$ immagazzina un'energia magnetica $U_1=${G.n(U1)}\ \text{J}$. Se la corrente diventa $${G.n(k)}\,i_1$, l'energia immagazzinata diventa:`,
        m.good, m.bad, r`$U=\tfrac12Li^2\propto i^2$: $U=${G.n(U1)}\cdot${G.n(k)}^2=${G.n(c)}\ \text{J}$.`];
    },
    // 30 variazione di energia
    () => {
      const L = G.pick([20, 50, 100, 200]), i1 = G.pick([1, 2, 3]), i2 = G.pick([4, 5, 6]);
      const c = 0.5 * L * (i2 * i2 - i1 * i1);
      const m = G.mc(c, [0.5 * L * (i2 - i1) ** 2, 0.5 * L * i2 * i2, 0.5 * L * (i2 + i1) ** 2, 0.5 * L * (i2 - i1)], x => "$" + G.u(x, r`\text{mJ}`) + "$");
      return ["M", r`In un induttore da $L=${G.n(L)}\ \text{mH}$ la corrente passa da $${G.n(i1)}\ \text{A}$ a $${G.n(i2)}\ \text{A}$. La variazione dell'energia magnetica immagazzinata è:`,
        m.good, m.bad, r`$\Delta U=\tfrac12L\left(i_2^2-i_1^2\right)=\tfrac12\cdot${G.n(L * 1e-3)}\cdot(${G.n(i2 * i2)}-${G.n(i1 * i1)})=${G.n(c)}\ \text{mJ}$.`];
    },
    // 31 densità di energia
    () => {
      const B = G.pick([0.3, 0.4, 0.5, 0.8, 1.5]);
      const c = B * B / (2 * 4 * Math.PI * 1e-7);
      const m = G.mc(c, [2 * c, c / 2, B / (2 * 4 * Math.PI * 1e-7), c / 4], x => "$" + G.u(x, r`\text{J/m}^3`) + "$");
      return ["F", r`In una regione di vuoto è presente un campo magnetico uniforme $B=${G.n(B)}\ \text{T}$. La densità di energia magnetica vale circa:`,
        m.good, m.bad, r`$u_m=\dfrac{B^2}{2\mu_0}=\dfrac{${G.n(B)}^2}{2\cdot4\pi\cdot10^{-7}}\approx${G.n(c)}\ \text{J/m}^3$.`];
    },
    // 32 energia in un volume
    () => {
      const B = G.pick([0.2, 0.5, 1.5]), V = G.pick([20, 50, 100, 200]);
      const c = B * B / (2 * 4 * Math.PI * 1e-7) * V * 1e-6;
      const m = G.mc(c, [2 * c, c / 2, c * 1e6, c * 1e3], x => "$" + G.u(x, r`\text{J}`) + "$");
      return ["M", r`Un campo magnetico uniforme $B=${G.n(B)}\ \text{T}$ occupa nel vuoto un volume di $${G.n(V)}\ \text{cm}^3$. L'energia magnetica contenuta è circa:`,
        m.good, m.bad, r`$U=\dfrac{B^2}{2\mu_0}V=\dfrac{${G.n(B)}^2}{2\cdot4\pi\cdot10^{-7}}\cdot${G.n(V * 1e-6)}\approx${G.n(c)}\ \text{J}$.`];
    },
    // 33 energia in un solenoide
    () => {
      const N = G.pick([500, 1000, 2000]), l = G.pick([20, 40, 50]), S = G.pick([10, 20, 50]), i = G.pick([1, 2, 3, 5]);
      const L = 4 * Math.PI * 1e-7 * N * N * S * 1e-4 / (l * 1e-2);
      const c = 0.5 * L * i * i * 1000;
      const m = G.mc(c, [2 * c, c / 2, c * 1e4, 4 * c], x => "$" + G.u(x, r`\text{mJ}`) + "$");
      return ["D", r`Un solenoide ideale ha $N=${G.n(N)}$ spire, lunghezza $${G.n(l)}\ \text{cm}$ e sezione $${G.n(S)}\ \text{cm}^2$ ed è percorso da una corrente $i=${G.n(i)}\ \text{A}$. L'energia magnetica immagazzinata vale:`,
        m.good, m.bad, r`$L=\mu_0\dfrac{N^2\Sigma}{\ell}\approx${G.n(L * 1000)}\ \text{mH}$ e $U=\tfrac12Li^2\approx${G.n(c)}\ \text{mJ}$.`];
    },
    // 34 mutua induzione: fem
    () => {
      const M = G.pick([5, 10, 20, 40]), di = G.pick([1, 2, 4, 5]), dt = G.pick([10, 20, 50, 100]);
      const c = M * di / dt;
      const m = G.mc(c, [c / 1000, c * 1000, M * 1e-3 * di, M * di], x => "$" + G.u(x, r`\text{V}`) + "$");
      return ["F", r`Due circuiti accoppiati hanno coefficiente di mutua induzione $M=${G.n(M)}\ \text{mH}$. La corrente nel circuito 1 varia uniformemente di $${G.n(di)}\ \text{A}$ in $${G.n(dt)}\ \text{ms}$. Il modulo della fem indotta nel circuito 2 è:`,
        m.good, m.bad, r`$|\mathcal E_2|=M\left|\dfrac{di_1}{dt}\right|=${G.n(M * 1e-3)}\cdot\dfrac{${G.n(di)}}{${G.n(dt * 1e-3)}}=${G.n(c)}\ \text{V}$.`];
    },
    // 35 mutua induzione: flusso
    () => {
      const M = G.pick([10, 20, 40, 50]), i1 = G.pick([3, 4, 5]);
      const c = M * i1;
      const m = G.mc(c, [2 * c, M / i1, M * i1 * i1, c / 1000], x => "$" + G.u(x, r`\text{mWb}`) + "$");
      return ["F", r`Due circuiti rigidi accoppiati hanno $M=${G.n(M)}\ \text{mH}$. Quando nel circuito 1 circola $i_1=${G.n(i1)}\ \text{A}$ (e nel 2 non circola corrente), il flusso del campo di 1 attraverso il circuito 2 vale:`,
        m.good, m.bad, r`$\Phi_{1,2}=M\,i_1=${G.n(M)}\ \text{mH}\cdot${G.n(i1)}\ \text{A}=${G.n(c)}\ \text{mWb}$.`];
    },
    // 36 energia di due circuiti accoppiati
    () => {
      const L1 = G.pick([20, 40, 50]), L2 = G.pick([30, 60, 80]), M = G.pick([5, 10, 15]), i1 = G.pick([1, 2, 3]), i2 = G.pick([1, 2, 3, 4]);
      const t1 = 0.5 * L1 * i1 * i1, t2 = 0.5 * L2 * i2 * i2, t3 = M * i1 * i2, c = t1 + t2 + t3;
      const m = G.mc(c, [c - t3, c - 2 * t3, c + t3, c + 2 * t3], x => "$" + G.u(x, r`\text{mJ}`) + "$");
      return ["D", r`Due circuiti accoppiati hanno $L_1=${G.n(L1)}\ \text{mH}$, $L_2=${G.n(L2)}\ \text{mH}$ e $M=${G.n(M)}\ \text{mH}$ e sono percorsi da $i_1=${G.n(i1)}\ \text{A}$ e $i_2=${G.n(i2)}\ \text{A}$ (con verso tale che il termine di accoppiamento sia positivo). L'energia magnetica totale è:`,
        m.good, m.bad, r`$U=\tfrac12L_1i_1^2+\tfrac12L_2i_2^2+Mi_1i_2=${G.n(t1)}+${G.n(t2)}+${G.n(t3)}=${G.n(c)}\ \text{mJ}$.`];
    },
    // 37 coefficiente di accoppiamento
    () => {
      const a = G.pick([2, 3, 4, 5]), b = G.pick([6, 7, 8, 9]), M = G.int(1, a * b - 1);
      const L1 = a * a, L2 = b * b, k = M / (a * b);
      const m = G.mc(k, [M / (L1 + L2), 2 * M / (L1 + L2), M / (L1 * L2), k * k], x => "$" + G.n(x) + "$");
      return ["D", r`Due circuiti accoppiati hanno $L_1=${G.n(L1)}\ \text{mH}$, $L_2=${G.n(L2)}\ \text{mH}$ e $M=${G.n(M)}\ \text{mH}$. Il coefficiente di accoppiamento $k=M/\sqrt{L_1L_2}$ vale:`,
        m.good, m.bad, r`$\sqrt{L_1L_2}=\sqrt{${G.n(L1 * L2)}}=${G.n(a * b)}\ \text{mH}$, quindi $k=\dfrac{${G.n(M)}}{${G.n(a * b)}}\approx${G.n(k)}$ (sempre $k\le1$).`];
    },
    // 38 Lenz con magnete: verso e forza
    () => {
      const pole = G.pick(["nord", "sud"]), app = G.pick([true, false]);
      const Bdir = pole === "nord" ? -1 : 1;
      const Bind = app ? -Bdir : Bdir;
      const dir = Bind > 0 ? "antioraria" : "oraria", other = Bind > 0 ? "oraria" : "antioraria";
      const force = app ? "respinta" : "attratta", fo = app ? "attratta" : "respinta";
      const mk = (d, f) => d + " vista dall'alto; la spira è " + f + " dal magnete";
      const good = mk(dir, force), bad = [mk(other, force), mk(dir, fo), mk(other, fo)];
      const mov = app ? "avvicinato dall'alto" : "allontanato verso l'alto";
      return ["M", r`Il polo ${pole} di un magnete a sbarra, posto sopra una spira conduttrice orizzontale e sul suo asse, viene ${mov}. Quale affermazione descrive correttamente la corrente indotta e l'interazione con il magnete?`,
        good, bad, r`Sotto il polo ${pole} il campo è diretto verso ${Bdir < 0 ? "il basso" : "l'alto"} e il flusso ${app ? "aumenta" : "diminuisce"}: il campo indotto è verso ${Bind > 0 ? "l'alto" : "il basso"}, quindi corrente ${dir} vista dall'alto. Per Lenz la spira si oppone al moto: ${force} dal magnete.`];
    },
    // 39 Lenz con campo nel piano del foglio
    () => {
      const Bz = G.pick([1, -1]), inc = G.pick([true, false]);
      const Bind = inc ? -Bz : Bz;
      const dir = Bind > 0 ? "antioraria" : "oraria", other = Bind > 0 ? "oraria" : "antioraria";
      const fld = Bind > 0 ? "uscente dal foglio" : "entrante nel foglio", fo = Bind > 0 ? "entrante nel foglio" : "uscente dal foglio";
      const mk = (d, f) => d + "; il campo indotto è " + f;
      const good = mk(dir, fld), bad = [mk(other, fld), mk(dir, fo), mk(other, fo)];
      return ["M", r`Una spira giace nel piano del foglio, in un campo magnetico uniforme ${Bz > 0 ? "uscente dal" : "entrante nel"} foglio la cui intensità ${inc ? "aumenta" : "diminuisce"} nel tempo. Quale affermazione descrive correttamente la corrente indotta nella spira?`,
        good, bad, r`Il flusso ${inc ? "aumenta" : "diminuisce"}: il campo indotto è ${fld}${inc ? ", opposto a quello esterno" : ", concorde a quello esterno"}. Un campo ${fld} all'interno della spira corrisponde a corrente ${dir}.`];
    },
    // 40 barra: verso della corrente e forza
    () => {
      const vx = G.pick([1, -1]), Bz = G.pick([1, -1]);
      const up = (-vx * Bz) > 0;
      const cur = up ? "verso l'alto" : "verso il basso", co = up ? "verso il basso" : "verso l'alto";
      const frc = vx > 0 ? "verso sinistra" : "verso destra", fo = vx > 0 ? "verso destra" : "verso sinistra";
      const mk = (c, f) => "corrente " + c + ", forza " + f;
      const good = mk(cur, frc), bad = [mk(co, frc), mk(cur, fo), mk(co, fo)];
      return ["M", r`Una sbarra verticale chiude un circuito scorrendo su due rotaie orizzontali e si muove verso ${vx > 0 ? "destra" : "sinistra"} con velocità costante, in un campo magnetico uniforme ${Bz > 0 ? "uscente dal" : "entrante nel"} foglio. Quale coppia descrive correttamente il verso della corrente indotta nella sbarra e della forza magnetica su di essa?`,
        good, bad, r`Il verso della corrente è quello di $\vec v\times\vec B$: ${cur}. La forza $i\vec\ell\times\vec B$ si oppone al moto (Lenz): ${frc}.`];
    },
    // 41 filo + spira: verso e forza
    () => {
      const cu = G.pick([1, -1]), inc = G.pick([true, false]);
      const Bz = cu > 0 ? -1 : 1; // a destra del filo: corrente verso l'alto => campo entrante
      const Bind = inc ? -Bz : Bz;
      const dir = Bind > 0 ? "antioraria" : "oraria", other = Bind > 0 ? "oraria" : "antioraria";
      const force = inc ? "respinta" : "attratta", fo = inc ? "attratta" : "respinta";
      const mk = (d, f) => d + "; la spira è " + f + " dal filo";
      const good = mk(dir, force), bad = [mk(other, force), mk(dir, fo), mk(other, fo)];
      return ["M", r`Un filo rettilineo indefinito, verticale, è percorso da una corrente diretta ${cu > 0 ? "verso l'alto" : "verso il basso"} la cui intensità ${inc ? "aumenta" : "diminuisce"} nel tempo. Una spira ferma, nello stesso piano, si trova a destra del filo. Quale affermazione descrive correttamente la corrente indotta e la forza sulla spira?`,
        good, bad, r`A destra del filo il campo è ${Bz < 0 ? "entrante nel" : "uscente dal"} foglio e il suo modulo ${inc ? "aumenta" : "diminuisce"}: il campo indotto è ${Bind > 0 ? "uscente" : "entrante"}, quindi corrente ${dir}. Per Lenz la spira tende a ${inc ? "ridurre" : "aumentare"} il flusso: è ${force} dal filo.`];
    }
  ]
});
