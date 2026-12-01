registerTopic("corrente", {
    name: "Corrente",
    blurb: "Densità di corrente, Ohm, Joule, reti di resistori, fem, circuiti RC",
    questions: (() => {
      const n = G.n, u = G.u;
      const U = (unit) => (x) => "$" + G.u(x, unit) + "$";
      const E = Math.exp;
      return [
      /* ---------- STATICHE ESISTENTI ---------- */
      ["F", r`Quale è l'unità di misura nel SI della densità di corrente $\vec j$?`,
        r`$\text{A/m}^2$`, [r`$\text{A}\cdot\text{m}$`, r`$\text{C/m}^3$`, r`$\text{A/m}$`],
        r`$i=\int\vec j\cdot d\vec\Sigma$: $\vec j$ è corrente per unità di superficie.`],
      ["F", r`Un filo cilindrico omogeneo ha lunghezza $h$ e diametro $d$. Se $h$ e $d$ raddoppiano (stesso materiale), la resistenza:`,
        r`si dimezza`, [r`raddoppia`, r`resta invariata`, r`diventa un quarto`],
        r`$R=\rho h/\Sigma$ con $\Sigma\propto d^2$: lunghezza $\times2$, sezione $\times4$, quindi $R\to R/2$.`],
      ["M", r`In regime stazionario un conduttore a sezione variabile è percorso da corrente. Passando a una sezione di area dimezzata:`,
        r`$i$ resta invariata e $j$ raddoppia`, [r`$i$ si dimezza e $j$ resta invariata`, r`sia $i$ sia $j$ raddoppiano`, r`$i$ resta invariata e $j$ si dimezza`],
        r`In regime stazionario $\nabla\cdot\vec j=0$: $i$ è la stessa in ogni sezione. Da $i=j\Sigma$, se $\Sigma$ dimezza allora $j$ raddoppia.`],
      ["M", r`Che cosa implica l'equazione di continuità $\nabla\cdot\vec j=-\partial\rho/\partial t$ in regime stazionario?`,
        r`$\nabla\cdot\vec j=0$: le linee di corrente sono chiuse o vanno da infinito a infinito`,
        [r`$\nabla\times\vec j=0$`, r`$\vec j=0$ ovunque`, r`$\rho$ cresce linearmente nel tempo`],
        r`Con $\partial\rho/\partial t=0$ la divergenza di $\vec j$ si annulla: tutta la corrente che entra in un volume ne esce.`],
      ["M", r`In un filo di rame vale $\vec v_d\propto\vec E$. Se il campo elettrico applicato raddoppia, la velocità di deriva:`,
        r`raddoppia`, [r`quadruplica`, r`resta invariata`, r`si dimezza`],
        r`Nel modello di Drude $\vec v_d=-\dfrac{e\tau}{m}\vec E$: è proporzionale a $\vec E$. Di conseguenza anche $\vec j=n e\vec v_d$ raddoppia.`],
      ["D", r`Nel modello di Drude la conducibilità è $\sigma=\dfrac{n e^2\tau}{m}$. Se il tempo medio tra due urti $\tau$ raddoppia (a parità di $n$), la resistività:`,
        r`si dimezza`, [r`raddoppia`, r`resta invariata`, r`quadruplica`],
        r`$\rho=1/\sigma\propto1/\tau$: più tempo libero tra gli urti significa conduzione migliore.`],
      ["D", r`In un filo di rame ($n\approx8{,}5\cdot10^{28}\ \text{m}^{-3}$) di sezione $1\ \text{mm}^2$ passa una corrente di $1\ \text{A}$. La velocità di deriva è dell'ordine di:`,
        r`$7\cdot10^{-5}\ \text{m/s}$`, [r`$7\cdot10^{-2}\ \text{m/s}$`, r`$7\cdot10^{-8}\ \text{m/s}$`, r`$3\cdot10^{8}\ \text{m/s}$`],
        r`$v_d=\dfrac{i}{nA e}=\dfrac{1}{8{,}5\cdot10^{28}\cdot10^{-6}\cdot1{,}6\cdot10^{-19}}\approx7\cdot10^{-5}\ \text{m/s}$: i portatori vanno molto lentamente.`],
      ["M", r`Un resistore da $100\ \Omega$ è sottoposto a $20\ \text{V}$. La potenza dissipata è:`,
        r`$4\ \text{W}$`, [r`$0{,}2\ \text{W}$`, r`$20\ \text{W}$`, r`$2000\ \text{W}$`],
        r`$P=V^2/R=400/100=4\ \text{W}$ (con $i=0{,}2\ \text{A}$ e $P=iV$).`],
      ["M", r`Un resistore da $50\ \text{W}$ funziona per $10$ minuti. L'energia dissipata è:`,
        r`$30\ \text{kJ}$`, [r`$500\ \text{J}$`, r`$3\ \text{kJ}$`, r`$300\ \text{kJ}$`],
        r`$E=Pt=50\cdot600=3\cdot10^4\ \text{J}=30\ \text{kJ}$.`],
      ["D", r`Un filo di rame ($\rho=1{,}7\cdot10^{-8}\ \Omega\cdot\text{m}$) lungo $100\ \text{m}$ ha diametro $1\ \text{mm}$. La resistenza è circa:`,
        r`$2{,}2\ \Omega$`, [r`$0{,}54\ \Omega$`, r`$1{,}7\ \Omega$`, r`$8{,}7\ \Omega$`],
        r`$\Sigma=\pi(0{,}5\cdot10^{-3})^2\approx7{,}85\cdot10^{-7}\ \text{m}^2$, quindi $R=\rho L/\Sigma\approx2{,}2\ \Omega$. Attenzione a usare il raggio, non il diametro.`],
      ["F", r`Due resistori da $6\ \Omega$ e $3\ \Omega$ sono collegati in parallelo. La resistenza equivalente è:`,
        r`$2\ \Omega$`, [r`$9\ \Omega$`, r`$4{,}5\ \Omega$`, r`$18\ \Omega$`],
        r`$\dfrac1{R_{eq}}=\dfrac16+\dfrac13=\dfrac12$, quindi $R_{eq}=2\ \Omega$.`],
      ["M", r`Due resistori da $100\ \Omega$ e $300\ \Omega$ in serie sono alimentati con $20\ \text{V}$. La tensione ai capi del resistore da $300\ \Omega$ è:`,
        r`$15\ \text{V}$`, [r`$5\ \text{V}$`, r`$10\ \text{V}$`, r`$20\ \text{V}$`],
        r`Partitore: $i=\dfrac{20}{400}=0{,}05\ \text{A}$, quindi $V_2=300\cdot0{,}05=15\ \text{V}$.`],
      ["M", r`Una corrente totale di $12\ \text{A}$ si divide tra $R_1=2\ \Omega$ e $R_2=4\ \Omega$ in parallelo. La corrente in $R_1$ è:`,
        r`$8\ \text{A}$`, [r`$4\ \text{A}$`, r`$6\ \text{A}$`, r`$3\ \text{A}$`],
        r`In parallelo le correnti sono inversamente proporzionali alle resistenze: $i_1=12\cdot\dfrac{4}{2+4}=8\ \text{A}$ e $i_2=4\ \text{A}$.`],
      ["D", r`Tre resistori uguali $R$: due in parallelo, collegati in serie al terzo. La resistenza equivalente è:`,
        r`$\dfrac{3R}{2}$`, [r`$\dfrac{2R}{3}$`, r`$\dfrac{R}{3}$`, r`$3R$`],
        r`Il parallelo vale $R/2$; in serie con $R$ si ottiene $R/2+R=3R/2$.`],
      ["M", r`La legge delle maglie di Kirchhoff è una conseguenza diretta di:`,
        r`la circuitazione nulla di $\vec E$ in regime stazionario (conservatività)`,
        [r`la conservazione della carica`, r`la legge di Joule`, r`la forza di Lorentz`],
        r`La somma delle variazioni di potenziale lungo una maglia è zero perché $\oint\vec E\cdot d\vec s=0$. La legge dei nodi discende invece dalla conservazione della carica.`],
      ["M", r`Un generatore reale con fem $12\ \text{V}$ e resistenza interna $0{,}5\ \Omega$ eroga $4\ \text{A}$. La tensione ai suoi morsetti è:`,
        r`$10\ \text{V}$`, [r`$12\ \text{V}$`, r`$14\ \text{V}$`, r`$8\ \text{V}$`],
        r`$V=\mathcal E-ri=12-0{,}5\cdot4=10\ \text{V}$.`],
      ["D", r`Un generatore con fem $\mathcal E$ e resistenza interna $r$ alimenta un carico $R$. La potenza trasferita al carico è massima quando:`,
        r`$R=r$`, [r`$R=0$`, r`$R\to\infty$`, r`$R=2r$`],
        r`$P=R\dfrac{\mathcal E^2}{(R+r)^2}$ ha un massimo per $R=r$, dove vale $\mathcal E^2/(4r)$.`],
      ["M", r`In un circuito RC con generatore $\mathcal E$, resistore $R$ e condensatore inizialmente scarico, subito dopo la chiusura dell'interruttore la corrente vale:`,
        r`$\mathcal E/R$`, [r`$0$`, r`$C\mathcal E/R$`, r`$\mathcal E/(RC)$`],
        r`A $t=0$ il condensatore scarico ha $V_C=0$ e si comporta come un cortocircuito: $i(0)=\mathcal E/R$.`],
      ["M", r`Durante la carica di un condensatore attraverso un resistore, dopo un tempo $t=\tau=RC$ la carica ha raggiunto circa:`,
        r`il $63\%$ del valore finale`, [r`il $37\%$ del valore finale`, r`il $50\%$ del valore finale`, r`l'$86\%$ del valore finale`],
        r`$q(t)=C\mathcal E\left(1-e^{-t/RC}\right)$: per $t=\tau$ si ha $1-e^{-1}\approx0{,}63$.`],
      ["M", r`Un condensatore carico a $V_0$ si scarica su un resistore $R$. Dopo quanto tempo la tensione si dimezza?`,
        r`$t=RC\ln2\approx0{,}69\,RC$`, [r`$t=RC$`, r`$t=RC/2$`, r`$t=2RC$`],
        r`$V(t)=V_0e^{-t/RC}=V_0/2$ implica $t=RC\ln2$.`],
      ["M", r`In un circuito RC con $C=10\ \mu\text{F}$ e $R=2\ \text{k}\Omega$ la costante di tempo è:`,
        r`$20\ \text{ms}$`, [r`$2\ \text{ms}$`, r`$200\ \text{ms}$`, r`$0{,}2\ \text{ms}$`],
        r`$\tau=RC=2\cdot10^3\cdot10\cdot10^{-6}=2\cdot10^{-2}\ \text{s}=20\ \text{ms}$.`],
      ["M", r`Un condensatore $C=10\ \mu\text{F}$ viene caricato completamente da un generatore da $12\ \text{V}$. L'energia immagazzinata è:`,
        r`$720\ \mu\text{J}$`, [r`$1{,}44\ \text{mJ}$`, r`$120\ \mu\text{J}$`, r`$60\ \mu\text{J}$`],
        r`$U=\tfrac12C\mathcal E^2=\tfrac12\cdot10^{-5}\cdot144=7{,}2\cdot10^{-4}\ \text{J}$. Con $C\mathcal E^2$ si otterrebbe l'energia fornita dal generatore.`],
      ["D", r`Un condensatore $C$ inizialmente scarico viene caricato da un generatore ideale $\mathcal E$ attraverso un resistore $R$. L'energia dissipata in $R$ nell'intero processo è:`,
        r`$\tfrac12C\mathcal E^2$, indipendentemente da $R$`, [r`$C\mathcal E^2$`, r`un valore che cresce con $R$`, r`un valore che tende a zero se $R\to0$`],
        r`Il generatore eroga $W_{gen}=C\mathcal E^2$: metà va nel condensatore, metà è dissipata in $R$. $R$ influenza solo la durata ($\tau=RC$).`],

      /* ---------- STATICHE NUOVE: FACILI ---------- */
      ["F", r`Quale espressione definisce l'intensità di corrente attraverso una superficie $\Sigma$?`,
        r`$i=\dfrac{dq}{dt}$`, [r`$i=q\cdot t$`, r`$i=\dfrac{dt}{dq}$`, r`$i=\dfrac{dq}{d\Sigma}$`],
        r`L'intensità di corrente è la carica che attraversa $\Sigma$ nell'unità di tempo: $i=\lim_{\Delta t\to0}\Delta q/\Delta t$, misurata in $\text{A}=\text{C/s}$.`],
      ["F", r`Il verso convenzionale della corrente è quello delle cariche positive. In un filo metallico, dove i portatori sono elettroni, gli elettroni si muovono mediamente:`,
        r`in verso opposto a $\vec j$ (e quindi opposto a $\vec E$)`, [r`nello stesso verso di $\vec j$`, r`perpendicolarmente a $\vec E$`, r`in modo disordinato, senza alcun moto medio`],
        r`Per portatori negativi $\vec j=-n_-e\vec v_d$: $\vec v_d$ è opposta a $\vec j$ e a $\vec E$. In presenza di campo il moto medio (deriva) non è nullo.`],
      ["F", r`Per portatori di carica negativa la densità di corrente è $\vec j=-n_-e\,\vec v_d$. Quindi $\vec j$ risulta:`,
        r`concorde con $\vec E$ e opposta a $\vec v_d$`, [r`concorde con $\vec v_d$ e opposta a $\vec E$`, r`opposta sia a $\vec E$ sia a $\vec v_d$`, r`perpendicolare a $\vec E$`],
        r`Nel modello di Drude $\vec j=\sigma\vec E$ con $\sigma>0$: $\vec j$ è sempre concorde con $\vec E$, qualunque sia il segno dei portatori.`],
      ["F", r`Quale è l'unità di misura nel SI della resistività $\rho$?`,
        r`$\Omega\cdot\text{m}$`, [r`$\Omega/\text{m}$`, r`$\Omega\cdot\text{m}^2$`, r`$\Omega^{-1}\text{m}^{-1}$`],
        r`Da $R=\rho h/\Sigma$ si ha $\rho=R\Sigma/h$, quindi $\Omega\cdot\text{m}^2/\text{m}=\Omega\cdot\text{m}$. L'unità $\Omega^{-1}\text{m}^{-1}$ è quella della conducibilità $\sigma$.`],
      ["F", r`Che cosa accade a un materiale superconduttore al di sotto della sua temperatura critica?`,
        r`Ha resistenza nulla: può mantenere una corrente senza ddp applicata e senza effetto Joule`,
        [r`Ha resistenza molto piccola ma non nulla, quindi dissipa pochissimo`, r`Conduce solo se è applicata una ddp, ma senza dissipare`, r`Diventa un isolante`],
        r`Sotto la temperatura critica $R=0$: la corrente persiste senza ddp e $P=Ri^2=0$.`],
      ["F", r`In un collegamento di resistori in parallelo è la stessa per tutti i resistori:`,
        r`la differenza di potenziale ai capi`, [r`la corrente`, r`la potenza dissipata`, r`la resistenza`],
        r`I resistori in parallelo sono collegati agli stessi due nodi, quindi hanno la stessa $\Delta V$; la corrente si ripartisce ($i_k=\Delta V/R_k$).`],

      /* ---------- STATICHE NUOVE: MEDIE ---------- */
      ["M", r`Nel modello di Drude-Lorentz, aumentando la temperatura di un metallo la resistività:`,
        r`aumenta, perché le vibrazioni reticolari rendono più frequenti gli urti ($\tau$ diminuisce)`,
        [r`diminuisce, perché aumentano gli elettroni liberi`, r`resta invariata, perché $n$ ed $m$ non cambiano`, r`si annulla sopra una temperatura critica`],
        r`Più vibrazioni del reticolo significano più urti, quindi $\tau$ più piccolo; da $\rho=m/(ne^2\tau)$ la resistività cresce.`],
      ["M", r`Per un materiale la conducibilità è $\sigma=\dfrac{ne^2\tau}{m}$. Se $n$ raddoppia e $\tau$ si dimezza, $\sigma$:`,
        r`resta invariata`, [r`raddoppia`, r`si dimezza`, r`quadruplica`],
        r`$\sigma\propto n\tau$: $2\cdot\tfrac12=1$.`],
      ["M", r`In un materiale con portatori di entrambi i segni vale $\sigma=ne^2\left(\dfrac{\tau_+}{m_+}+\dfrac{\tau_-}{m_-}\right)$. Questo significa che:`,
        r`i due tipi di portatori danno contributi che si sommano, perché $\vec j$ è concorde con $\vec E$ per entrambi`,
        [r`i contributi si sottraggono, perché i portatori si muovono in versi opposti`, r`prevale sempre il contributo dei portatori positivi`, r`la corrente totale si annulla`],
        r`I portatori positivi derivano con $\vec E$, i negativi contro $\vec E$, ma $\vec j=n_+e\vec v_{d+}-n_-e\vec v_{d-}$ ha in entrambi i casi il verso di $\vec E$: le conducibilità si sommano.`],
      ["M", r`In assenza di campo elettrico, la velocità media degli elettroni di conduzione in un metallo è:`,
        r`nulla, pur essendo i singoli elettroni in moto termico disordinato`, [r`pari alla velocità di deriva`, r`nulla perché gli elettroni sono fermi`, r`pari alla velocità della luce`],
        r`Il moto termico è disordinato e senza direzione preferenziale: la velocità media è nulla. Solo con $\vec E$ compare una velocità media non nulla, la velocità di deriva.`],
      ["M", r`Una superficie chiusa contiene una carica $q_{int}$ che diminuisce nel tempo. Il flusso uscente $\oint\vec j\cdot\hat u_n\,d\Sigma$ è:`,
        r`positivo, pari a $-\dfrac{\partial q_{int}}{\partial t}$`, [r`negativo, pari a $\dfrac{\partial q_{int}}{\partial t}$`, r`nullo`, r`positivo, pari a $\dfrac{\partial q_{int}}{\partial t}$`],
        r`Conservazione della carica: $i=\oint\vec j\cdot\hat u_n\,d\Sigma=-\partial q_{int}/\partial t$. Se $q_{int}$ diminuisce, $\partial q_{int}/\partial t<0$ e $i>0$: cariche positive escono.`],
      ["M", r`Un filo omogeneo, percorso da corrente stazionaria, si restringe fino a una sezione 4 volte più piccola. La velocità di deriva dei portatori nel tratto stretto, rispetto a quello largo, è:`,
        r`4 volte maggiore`, [r`4 volte minore`, r`invariata`, r`16 volte maggiore`],
        r`$i=j\Sigma$ è costante e $j=ne\,v_d$ con $n$ fisso: $v_d\propto1/\Sigma$.`],
      ["M", r`Un resistore ohmico è collegato a una tensione costante. Se la sua resistenza raddoppia, la potenza dissipata:`,
        r`si dimezza`, [r`raddoppia`, r`quadruplica`, r`resta invariata`],
        r`$P=V^2/R$ con $V$ fissa: $R\to2R$ implica $P\to P/2$ (a corrente fissata varrebbe invece $P=Ri^2$ e $P$ raddoppierebbe).`],
      ["M", r`Due resistori identici $R$ sono collegati in parallelo alla stessa tensione $V$. Rispetto a un solo resistore, la potenza totale dissipata è:`,
        r`doppia`, [r`metà`, r`quadrupla`, r`uguale`],
        r`Ogni resistore dissipa $V^2/R$: in totale $2V^2/R$ (cioè $V^2/R_{eq}$ con $R_{eq}=R/2$).`],
      ["M", r`Siano $R_1<R_2$. La resistenza equivalente del loro collegamento in parallelo è:`,
        r`minore di $R_1$`, [r`compresa tra $R_1$ e $R_2$`, r`maggiore di $R_2$`, r`pari a $(R_1+R_2)/2$`],
        r`$\dfrac1{R_{eq}}=\dfrac1{R_1}+\dfrac1{R_2}>\dfrac1{R_1}$, quindi $R_{eq}<R_1$: aggiungere un percorso in parallelo diminuisce sempre la resistenza.`],
      ["M", r`Che cos'è la forza elettromotrice $\mathcal E$ di un generatore?`,
        r`Il lavoro per unità di carica compiuto dalle forze non elettrostatiche all'interno del generatore, $\mathcal E=\int\vec E_{em}\cdot d\vec s$`,
        [r`La forza con cui il generatore spinge ciascuna carica, misurata in newton`, r`La potenza erogata dal generatore`, r`La differenza di potenziale ai morsetti con il circuito chiuso`],
        r`La fem è misurata in volt (lavoro per unità di carica). Con circuito chiuso la tensione ai morsetti vale $\mathcal E-ri$, quindi in generale è diversa dalla fem.`],
      ["M", r`A circuito aperto ($i=0$), la differenza di potenziale ai morsetti di un generatore reale con fem $\mathcal E$ e resistenza interna $r$ vale:`,
        r`$\mathcal E$`, [r`$0$`, r`$\mathcal E/2$`, r`$2\mathcal E$`],
        r`$V_A-V_B=\mathcal E-ri$: con $i=0$ resta $\mathcal E$. Per questo la fem si misura con un voltmetro a circuito aperto.`],
      ["M", r`I morsetti di un generatore reale (fem $\mathcal E$, resistenza interna $r$) vengono collegati con un filo di resistenza trascurabile. La corrente vale:`,
        r`$\mathcal E/r$`, [r`infinita`, r`$0$`, r`$\mathcal E\,r$`],
        r`$i=\dfrac{\mathcal E}{R+r}$ con $R\to0$ dà $i=\mathcal E/r$: la resistenza interna limita la corrente di cortocircuito.`],
      ["M", r`Perché in un generatore serve un campo elettromotore $\vec E_{em}$ non elettrostatico?`,
        r`Perché il campo elettrostatico è conservativo ($\oint\vec E_{es}\cdot d\vec s=0$) e da solo non può sostenere una corrente stazionaria in un circuito chiuso`,
        [r`Perché il campo elettrostatico non agisce sulle cariche positive`, r`Per annullare la resistenza interna del generatore`, r`Per evitare l'effetto Joule nel resistore`],
        r`Lungo un circuito chiuso con resistori serve $\oint\vec E\cdot d\vec s=\mathcal E\neq0$: la circuitazione viene dal solo $\vec E_{em}$ (forza chimica, meccanica, ecc.) interno al generatore.`],
      ["M", r`Per un ramo di circuito vale $V_A-V_B+\sum\mathcal E_k=R_{tot}\,i$. Un ramo con $R_{tot}=5\ \Omega$ contiene un generatore con $\mathcal E=4\ \text{V}$ e si ha $V_A-V_B=6\ \text{V}$. La corrente è:`,
        r`$2\ \text{A}$`, [r`$0{,}4\ \text{A}$`, r`$1{,}2\ \text{A}$`, r`$0{,}8\ \text{A}$`],
        r`$i=\dfrac{(V_A-V_B)+\mathcal E}{R_{tot}}=\dfrac{6+4}{5}=2\ \text{A}$.`],
      ["M", r`Nella carica di un condensatore da un generatore ideale $\mathcal E$ attraverso un resistore $R$, per $t\to\infty$ valgono:`,
        r`$i=0$, $V_C=\mathcal E$, $V_R=0$`, [r`$i=\mathcal E/R$, $V_C=0$, $V_R=\mathcal E$`, r`$i=0$, $V_C=0$, $V_R=\mathcal E$`, r`$i=\mathcal E/R$, $V_C=\mathcal E$, $V_R=0$`],
        r`$V_C=\mathcal E(1-e^{-t/RC})\to\mathcal E$, $i=\dfrac{\mathcal E}{R}e^{-t/RC}\to0$ e $V_R=Ri\to0$. La prima opzione errata descrive invece $t=0$.`],
      ["M", r`Nella carica di un condensatore da un generatore ideale $\mathcal E$ attraverso un resistore $R$, in ogni istante vale:`,
        r`$V_R(t)+V_C(t)=\mathcal E$`, [r`$V_R(t)=V_C(t)$`, r`$V_R(t)\cdot V_C(t)=\mathcal E$`, r`$V_C(t)=\mathcal E$`],
        r`Legge delle maglie: $\mathcal E=Ri(t)+q(t)/C=V_R+V_C$. Con $V_R=\mathcal E e^{-t/RC}$ e $V_C=\mathcal E(1-e^{-t/RC})$ la somma è costante.`],
      ["M", r`Nel circuito di carica RC si raddoppia $R$ lasciando invariati $\mathcal E$ e $C$. La carica finale sul condensatore e la costante di tempo diventano:`,
        r`carica finale invariata, costante di tempo doppia`, [r`carica finale dimezzata, costante di tempo doppia`, r`carica finale invariata, costante di tempo dimezzata`, r`carica finale doppia, costante di tempo invariata`],
        r`$q_\infty=C\mathcal E$ non dipende da $R$; $\tau=RC$ raddoppia: $R$ influenza solo la durata del processo.`],

      /* ---------- STATICHE NUOVE: DIFFICILI ---------- */
      ["D", r`Un condensatore viene caricato da un generatore ideale $\mathcal E$ attraverso un resistore $R$. Se $\mathcal E$ raddoppia (con $R$ e $C$ invariati), l'energia dissipata in $R$ durante l'intero processo:`,
        r`quadruplica`, [r`raddoppia`, r`resta invariata`, r`si dimezza`],
        r`L'energia dissipata è $W_R=\tfrac12C\mathcal E^2$: dipende da $\mathcal E^2$, quindi $\mathcal E\to2\mathcal E$ la porta a $4W_R$.`],
      ["D", r`Un condensatore $C$ carico a $V_0$ si scarica su un resistore $R$. Dopo quanto tempo l'energia elettrostatica si riduce a metà del valore iniziale?`,
        r`$t=\dfrac{RC}{2}\ln2\approx0{,}35\,RC$`, [r`$t=RC\ln2\approx0{,}69\,RC$`, r`$t=\dfrac{RC}{2}$`, r`$t=2RC\ln2$`],
        r`$U\propto q^2\propto e^{-2t/RC}$: $e^{-2t/RC}=\tfrac12$ implica $t=\tfrac{RC}{2}\ln2$. La tensione si dimezza invece dopo $RC\ln2$.`],
      ["D", r`All'istante iniziale della carica di un condensatore scarico attraverso un resistore $R$ da un generatore ideale $\mathcal E$, la potenza erogata dal generatore:`,
        r`è tutta dissipata in $R$: $P_{gen}=P_R=\mathcal E^2/R$ e $P_C=0$`, [r`si ripartisce a metà tra $R$ e condensatore`, r`va tutta nel condensatore: $P_C=\mathcal E^2/R$`, r`è nulla perché $i(0)=0$`],
        r`A $t=0$ $V_C=0$ e $i=\mathcal E/R$: $P_{gen}=i\mathcal E=\mathcal E^2/R=Ri^2=P_R$, mentre $P_C=V_Ci=0$.`],
      ["D", r`Durante la carica di un condensatore (scarico) attraverso $R$ da un generatore ideale $\mathcal E$, la potenza assorbita dal condensatore $P_C=V_C\,i$ è massima all'istante:`,
        r`$t=RC\ln2$, dove vale $\mathcal E^2/(4R)$`, [r`$t=0$`, r`$t=RC$`, r`$t\to\infty$`],
        r`$P_C=\dfrac{\mathcal E^2}{R}\left(e^{-t/RC}-e^{-2t/RC}\right)$ è nulla per $t=0$ e per $t\to\infty$; la derivata si annulla per $e^{-t/RC}=\tfrac12$, cioè $t=RC\ln2$, dove $P_C=\mathcal E^2/(4R)$.`],
      ["D", r`Un blocco di sezione $\Sigma$ e lunghezza $L$ è formato da due tratti di lunghezza $L/2$ in serie lungo la corrente, con resistività $\rho$ e $3\rho$. La resistenza è:`,
        r`$\dfrac{2\rho L}{\Sigma}$`, [r`$\dfrac{3\rho L}{\Sigma}$`, r`$\dfrac{3\rho L}{2\Sigma}$`, r`$\dfrac{\rho L}{\Sigma}$`],
        r`Le resistenze in serie si sommano: $R=\dfrac{\rho L/2}{\Sigma}+\dfrac{3\rho L/2}{\Sigma}=\dfrac{2\rho L}{\Sigma}$.`],
      ["D", r`Un blocco di lunghezza $L$ è formato da due parti affiancate, ciascuna di sezione $\Sigma/2$ e lunghezza $L$, con resistività $\rho$ e $3\rho$. Con la corrente lungo $L$, la resistenza è:`,
        r`$\dfrac{3\rho L}{2\Sigma}$`, [r`$\dfrac{2\rho L}{\Sigma}$`, r`$\dfrac{2\rho L}{3\Sigma}$`, r`$\dfrac{\rho L}{\Sigma}$`],
        r`Le due parti sono in parallelo: $G=\dfrac{\Sigma}{2\rho L}+\dfrac{\Sigma}{6\rho L}=\dfrac{2\Sigma}{3\rho L}$, quindi $R=\dfrac{3\rho L}{2\Sigma}$.`],
      ["D", r`Tre resistori $R$, $2R$ e $3R$ sono collegati in parallelo. La resistenza equivalente è:`,
        r`$\dfrac{6R}{11}$`, [r`$\dfrac{11R}{6}$`, r`$6R$`, r`$\dfrac{R}{6}$`],
        r`$\dfrac1{R_{eq}}=\dfrac1R\left(1+\dfrac12+\dfrac13\right)=\dfrac{11}{6R}$, quindi $R_{eq}=\dfrac{6R}{11}$.`],
      ["D", r`Un filo percorso da una corrente $i$ fissata ha diametro che raddoppia (stesso materiale e stessa lunghezza). La potenza dissipata per effetto Joule:`,
        r`diventa un quarto`, [r`si dimezza`, r`raddoppia`, r`resta invariata`],
        r`$P=Ri^2$ con $i$ fissa e $R=\rho L/\Sigma\propto1/d^2$: con $d\to2d$ si ha $R\to R/4$ e quindi $P\to P/4$.`],
      ["D", r`Due generatori con $\mathcal E_1=10\ \text{V}$ e $\mathcal E_2=4\ \text{V}$, ciascuno con resistenza interna $1\ \Omega$, sono collegati in serie in opposizione (polarità opposte) a un resistore $R=4\ \Omega$. La corrente è:`,
        r`$1\ \text{A}$`, [r`$2{,}3\ \text{A}$`, r`$1{,}5\ \text{A}$`, r`$1{,}2\ \text{A}$`],
        r`$i=\dfrac{\mathcal E_1-\mathcal E_2}{R+r_1+r_2}=\dfrac{6}{6}=1\ \text{A}$. Sommare le fem darebbe $14/6\approx2{,}3\ \text{A}$; trascurare le $r$ darebbe $1{,}5\ \text{A}$.`],

      /* ---------- GENERATORI: FACILI ---------- */
      () => {
        const q = G.int(12, 96), t = G.pick([2, 3, 4, 5, 8]); const i = q / t;
        const m = G.mc(i, [q * t, t / q, 2 * q / t, q / (t + 1)], U(r`\text{A}`));
        return ["F", r`Attraverso la sezione di un conduttore passa una carica di $${n(q)}\ \text{C}$ in $${n(t)}\ \text{s}$, con flusso costante. L'intensità di corrente è:`,
          m.good, m.bad, r`$i=\dfrac{\Delta q}{\Delta t}=\dfrac{${n(q)}}{${n(t)}}=${n(i)}\ \text{A}$.`];
      },
      () => {
        const i = G.pick([0.5, 1, 2, 5, 10]); const N = i / 1.6e-19;
        const m = G.mc(N, [i * 1.6e-19, N / 1000, N * 1000, N / 2], U(r`\text{s}^{-1}`));
        return ["F", r`In un conduttore passa una corrente stazionaria di $${n(i)}\ \text{A}$. Quanti elettroni attraversano una sezione ogni secondo? ($e=1{,}6\cdot10^{-19}\ \text{C}$)`,
          m.good, m.bad, r`$N=\dfrac{i}{e}=\dfrac{${n(i)}}{1{,}6\cdot10^{-19}}\approx${n(N)}\ \text{s}^{-1}$.`];
      },
      () => {
        const i = G.int(2, 40), S = G.pick([0.5, 1, 1.5, 2.5, 4, 6]); const j = i / (S * 1e-6);
        const m = G.mc(j, [i / S, i * S * 1e-6, j / 1000, j * 1000], U(r`\text{A/m}^2`));
        return ["F", r`Un filo con sezione di $${n(S)}\ \text{mm}^2$ è percorso da una corrente uniforme di $${n(i)}\ \text{A}$. La densità di corrente è:`,
          m.good, m.bad, r`$j=\dfrac{i}{\Sigma}=\dfrac{${n(i)}}{${n(S)}\cdot10^{-6}}=${n(j)}\ \text{A/m}^2$ (con $1\ \text{mm}^2=10^{-6}\ \text{m}^2$).`];
      },
      () => {
        const V = G.pick([12, 24, 110, 230]), i = G.int(2, 9); const P = V * i;
        const m = G.mc(P, [V / i, V * i / 2, V * i * i, V * V * i], U(r`\text{W}`));
        return ["F", r`Un apparecchio alimentato a $${n(V)}\ \text{V}$ assorbe una corrente di $${n(i)}\ \text{A}$. La potenza assorbita è:`,
          m.good, m.bad, r`$P=V\,i=${n(V)}\cdot${n(i)}=${n(P)}\ \text{W}$.`];
      },
      () => {
        const V = G.pick([6, 12, 24, 48, 230]), R = G.pick([3, 4, 6, 8, 10, 12, 15, 20, 25, 40, 50]); const i = V / R;
        const m = G.mc(i, [V * R, R / V, V / (2 * R), 2 * V / R], U(r`\text{A}`));
        return ["F", r`Un resistore ohmico da $${n(R)}\ \Omega$ è collegato a una differenza di potenziale di $${n(V)}\ \text{V}$. La corrente che lo attraversa è:`,
          m.good, m.bad, r`Legge di Ohm: $i=\dfrac{V}{R}=\dfrac{${n(V)}}{${n(R)}}=${n(i)}\ \text{A}$.`];
      },
      () => {
        const vals = [10, 20, 30, 40, 50, 60, 80, 100, 120];
        const R1 = G.pick(vals), R2 = G.pick(vals.filter(x => x !== R1)), R3 = G.pick(vals.filter(x => x !== R1 && x !== R2));
        const s = R1 + R2 + R3, par = 1 / (1 / R1 + 1 / R2 + 1 / R3);
        const m = G.mc(s, [par, s / 3, R2 + R3, R1 + R2, R1 * R2 * R3], U(r`\Omega`));
        return ["F", r`Tre resistori da $${n(R1)}\ \Omega$, $${n(R2)}\ \Omega$ e $${n(R3)}\ \Omega$ sono collegati in serie. La resistenza equivalente è:`,
          m.good, m.bad, r`In serie le resistenze si sommano: $R_{eq}=${n(R1)}+${n(R2)}+${n(R3)}=${n(s)}\ \Omega$.`];
      },
      () => {
        const vals = [10, 20, 30, 40, 60, 90, 120, 150];
        const R1 = G.pick(vals), R2 = G.pick(vals.filter(x => x !== R1)); const p = R1 * R2 / (R1 + R2);
        const m = G.mc(p, [R1 + R2, (R1 + R2) / 2, R1 * R2, Math.abs(R1 - R2)], U(r`\Omega`));
        return ["F", r`Due resistori da $${n(R1)}\ \Omega$ e $${n(R2)}\ \Omega$ sono collegati in parallelo. La resistenza equivalente è:`,
          m.good, m.bad, r`$R_{eq}=\dfrac{R_1R_2}{R_1+R_2}=\dfrac{${n(R1)}\cdot${n(R2)}}{${n(R1 + R2)}}=${n(p)}\ \Omega$.`];
      },
      () => {
        const P = G.rnd(200, 2000, 100), h = G.int(2, 10); const Ek = P * h / 1000;
        const m = G.mc(Ek, [P * h, P * h / 100, P / (1000 * h), 60 * P * h / 1000], U(r`\text{kWh}`));
        return ["F", r`Un forno elettrico da $${n(P)}\ \text{W}$ resta acceso per $${n(h)}$ ore. L'energia elettrica dissipata è:`,
          m.good, m.bad, r`$E=Pt=${n(P)}\ \text{W}\cdot${n(h)}\ \text{h}=${n(P * h)}\ \text{Wh}=${n(Ek)}\ \text{kWh}$.`];
      },
      () => {
        const R = G.pick([2, 4, 5, 8, 10, 20, 25, 50, 100, 200, 500]); const g = 1 / R;
        const m = G.mc(g, [R, 1 / (R * R), 2 / R, 1 / (2 * R)], U(r`\Omega^{-1}`));
        return ["F", r`La conduttanza $G=1/R$ di un resistore da $${n(R)}\ \Omega$ vale:`,
          m.good, m.bad, r`$G=\dfrac1R=\dfrac1{${n(R)}}=${n(g)}\ \Omega^{-1}$.`];
      },
      () => {
        const k = G.pick([3, 4, 5]);
        const m = G.mc(k * k, [k, 2 * k, 1 / (k * k), k * k * k], x => "moltiplicata per $" + n(x) + "$");
        return ["F", r`La tensione applicata a un resistore ohmico viene moltiplicata per $${n(k)}$. La potenza dissipata viene:`,
          m.good, m.bad, r`$P=V^2/R$ con $R$ costante: se $V\to${n(k)}V$ allora $P\to${n(k)}^2P=${n(k * k)}P$.`];
      },
      () => {
        const R = G.int(1, 9), C = G.pick([2, 5, 10, 20, 50, 100]); const tau = R * C;
        const m = G.mc(tau, [tau / 1000, tau * 1000, R / C, 0.693 * tau], U(r`\text{ms}`));
        return ["F", r`In un circuito RC si ha $R=${n(R)}\ \text{k}\Omega$ e $C=${n(C)}\ \mu\text{F}$. La costante di tempo $\tau=RC$ vale:`,
          m.good, m.bad, r`$\tau=RC=${n(R)}\cdot10^3\cdot${n(C)}\cdot10^{-6}\ \text{s}=${n(tau)}\ \text{ms}$.`];
      },
      () => {
        const C = G.int(2, 20), Ev = G.pick([6, 9, 12, 24]); const q = C * Ev;
        const m = G.mc(q, [C * Ev / 2, C * Ev * Ev, Ev / C, C * Ev * 1000], U(r`\mu\text{C}`));
        return ["F", r`Un condensatore da $${n(C)}\ \mu\text{F}$ viene caricato completamente da un generatore ideale da $${n(Ev)}\ \text{V}$ attraverso un resistore. La carica finale è:`,
          m.good, m.bad, r`$q_\infty=C\mathcal E=${n(C)}\cdot${n(Ev)}=${n(q)}\ \mu\text{C}$, indipendentemente dal valore di $R$.`];
      },
      () => {
        const R = G.pick([2, 3, 5, 10, 20, 50]), i = G.pick([0.5, 1, 2, 3, 4]); const P = R * i * i;
        const m = G.mc(P, [R * i, i * i / R, R * R * i, 2 * R * i, R * i * i * i, R * i * i / 2, R * R * i * i], U(r`\text{W}`));
        return ["F", r`Un resistore da $${n(R)}\ \Omega$ è percorso da una corrente di $${n(i)}\ \text{A}$. La potenza dissipata per effetto Joule è:`,
          m.good, m.bad, r`$P=R\,i^2=${n(R)}\cdot${n(i)}^2=${n(P)}\ \text{W}$.`];
      },
      () => {
        const Ev = G.pick([6, 9, 12, 24]), r0 = G.pick([0.2, 0.5, 1]), R = G.pick([2, 4, 5, 8, 10]); const i = Ev / (R + r0);
        const m = G.mc(i, [Ev / R, Ev / r0, Ev / (R - r0), Ev * (R + r0)], U(r`\text{A}`));
        return ["F", r`Un generatore con fem $${n(Ev)}\ \text{V}$ e resistenza interna $${n(r0)}\ \Omega$ alimenta un resistore da $${n(R)}\ \Omega$. La corrente nel circuito è:`,
          m.good, m.bad, r`Il generatore reale è in serie con $R$: $i=\dfrac{\mathcal E}{R+r}=\dfrac{${n(Ev)}}{${n(R + r0)}}=${n(i)}\ \text{A}$.`];
      },

      /* ---------- GENERATORI: MEDI ---------- */
      () => {
        const i = G.int(1, 10), S = G.int(1, 4); const v = i / (8.5e28 * 1.6e-19 * S * 1e-6);
        const m = G.mc(v, [v / 1e6, v * 1000, v / 1000, v * 2], U(r`\text{m/s}`));
        return ["M", r`In un filo di rame ($n=8{,}5\cdot10^{28}\ \text{m}^{-3}$, $e=1{,}6\cdot10^{-19}\ \text{C}$) di sezione $${n(S)}\ \text{mm}^2$ passa una corrente di $${n(i)}\ \text{A}$. La velocità di deriva dei portatori è circa:`,
          m.good, m.bad, r`$v_d=\dfrac{j}{ne}=\dfrac{i}{n e\Sigma}=\dfrac{${n(i)}}{8{,}5\cdot10^{28}\cdot1{,}6\cdot10^{-19}\cdot${n(S)}\cdot10^{-6}}\approx${n(v)}\ \text{m/s}$.`];
      },
      () => {
        const V = G.pick([12, 24, 60, 100, 230]); const vals = [10, 20, 30, 50, 100, 150, 200];
        const R1 = G.pick(vals), R2 = G.pick(vals.filter(x => x !== R1)); const V2 = V * R2 / (R1 + R2);
        const m = G.mc(V2, [V * R1 / (R1 + R2), V / 2, V * R2 / R1, V * (R1 + R2) / R2], U(r`\text{V}`));
        return ["M", r`Due resistori $R_1=${n(R1)}\ \Omega$ e $R_2=${n(R2)}\ \Omega$ in serie sono alimentati con $${n(V)}\ \text{V}$. La tensione ai capi di $R_2$ è:`,
          m.good, m.bad, r`$i=\dfrac{V}{R_1+R_2}=\dfrac{${n(V)}}{${n(R1 + R2)}}\ \text{A}$, quindi $V_2=R_2\,i=${n(V2)}\ \text{V}$.`];
      },
      () => {
        const I = G.pick([6, 8, 10, 12, 15, 20]); const vals = [1, 2, 3, 4, 6, 8, 12];
        const R1 = G.pick(vals), R2 = G.pick(vals.filter(x => x !== R1)); const i1 = I * R2 / (R1 + R2);
        const m = G.mc(i1, [I * R1 / (R1 + R2), I / 2, I * R1 / R2, I * R2 / R1], U(r`\text{A}`));
        return ["M", r`Una corrente totale di $${n(I)}\ \text{A}$ si divide tra $R_1=${n(R1)}\ \Omega$ e $R_2=${n(R2)}\ \Omega$ collegati in parallelo. La corrente in $R_1$ è:`,
          m.good, m.bad, r`In parallelo $V$ è comune e $i_1=V/R_1$: $i_1=I\dfrac{R_2}{R_1+R_2}=${n(I)}\cdot\dfrac{${n(R2)}}{${n(R1 + R2)}}=${n(i1)}\ \text{A}$.`];
      },
      () => {
        const R1 = G.pick([10, 20, 30, 40, 50]), R2 = G.pick([20, 30, 60, 90]), R3 = G.pick([30, 60, 120, 180]);
        const par = R2 * R3 / (R2 + R3); const req = R1 + par;
        const m = G.mc(req, [R1 + R2 + R3, R1 * (R2 + R3) / (R1 + R2 + R3), (R1 + R2) * R3 / (R1 + R2 + R3), R1 + (R2 + R3) / 2, (R1 + R2 + R3) / 3], U(r`\Omega`));
        return ["M", r`Un resistore $R_1=${n(R1)}\ \Omega$ è in serie con il parallelo di $R_2=${n(R2)}\ \Omega$ e $R_3=${n(R3)}\ \Omega$. La resistenza equivalente è:`,
          m.good, m.bad, r`Parallelo: $\dfrac{${n(R2)}\cdot${n(R3)}}{${n(R2 + R3)}}=${n(par)}\ \Omega$; in serie con $R_1$: $R_{eq}=${n(R1)}+${n(par)}=${n(req)}\ \Omega$.`];
      },
      () => {
        const Ev = G.pick([6, 9, 12, 24]), r0 = G.pick([0.2, 0.5, 1]), R = G.pick([2, 4, 5, 8, 10]);
        const i = Ev / (R + r0), V = R * i;
        const m = G.mc(V, [Ev, Ev * r0 / (R + r0), Ev * (R + r0) / R, Ev / 2, Ev * R / (R - r0)], U(r`\text{V}`));
        return ["M", r`Un generatore con fem $${n(Ev)}\ \text{V}$ e resistenza interna $${n(r0)}\ \Omega$ alimenta un resistore da $${n(R)}\ \Omega$. La tensione ai morsetti del generatore è:`,
          m.good, m.bad, r`$i=\dfrac{\mathcal E}{R+r}=${n(i)}\ \text{A}$; $V=\mathcal E-ri=R\,i=${n(V)}\ \text{V}$, minore della fem.`];
      },
      () => {
        const dv = G.pick([2, 4, 6, 8, 10, 12]), Ev = G.pick([3, 5, 9, 15]), R = G.pick([2, 4, 5, 10]); const i = (dv + Ev) / R;
        const m = G.mc(i, [(dv - Ev) / R, dv / R, Ev / R, (dv + Ev) * R, (dv + Ev) / (2 * R)], U(r`\text{A}`));
        return ["M", r`Per un ramo di circuito vale $V_A-V_B+\sum\mathcal E_k=R_{tot}\,i$. Un ramo con $R_{tot}=${n(R)}\ \Omega$ contiene un generatore con $\mathcal E=${n(Ev)}\ \text{V}$ e si ha $V_A-V_B=${n(dv)}\ \text{V}$. La corrente $i$ vale:`,
          m.good, m.bad, r`$i=\dfrac{(V_A-V_B)+\mathcal E}{R_{tot}}=\dfrac{${n(dv)}+${n(Ev)}}{${n(R)}}=${n(i)}\ \text{A}$.`];
      },
      () => {
        const R = G.int(1, 5), C = G.pick([10, 20, 50, 100]), k = G.pick([1, 2, 3]), Ev = G.pick([6, 9, 12, 24]);
        const tau = R * C, V = Ev * (1 - E(-k));
        const m = G.mc(V, [Ev * E(-k), Ev * (1 - E(-k / 2)), Ev * (1 - E(-2 * k)), Ev * (1 - E(-1)), Ev / 2], U(r`\text{V}`));
        return ["M", r`Un condensatore da $${n(C)}\ \mu\text{F}$, inizialmente scarico, è caricato da un generatore ideale da $${n(Ev)}\ \text{V}$ attraverso un resistore da $${n(R)}\ \text{k}\Omega$. Dopo $t=${n(k * tau)}\ \text{ms}$ la tensione sul condensatore vale circa:`,
          m.good, m.bad, r`$\tau=RC=${n(tau)}\ \text{ms}$, quindi $t=${n(k)}\tau$ e $V_C=\mathcal E\left(1-e^{-t/\tau}\right)=${n(Ev)}\,(1-e^{-${n(k)}})=${n(V)}\ \text{V}$.`];
      },
      () => {
        const R = G.int(1, 5), C = G.pick([10, 20, 50, 100]), k = G.pick([1, 2, 3]), V0 = G.pick([6, 9, 12, 24]);
        const tau = R * C, V = V0 * E(-k);
        const m = G.mc(V, [V0 * (1 - E(-k)), V0 * E(-k / 2), V0 / k, V0 * E(-2 * k)], U(r`\text{V}`));
        return ["M", r`Un condensatore da $${n(C)}\ \mu\text{F}$ carico a $${n(V0)}\ \text{V}$ si scarica su un resistore da $${n(R)}\ \text{k}\Omega$. Dopo $t=${n(k * tau)}\ \text{ms}$ la tensione sul condensatore vale circa:`,
          m.good, m.bad, r`$\tau=RC=${n(tau)}\ \text{ms}$, quindi $t=${n(k)}\tau$ e $V_C=V_0e^{-t/\tau}=${n(V0)}\,e^{-${n(k)}}=${n(V)}\ \text{V}$.`];
      },
      () => {
        const R = G.pick([1, 2, 4, 5]), C = G.pick([10, 20, 50, 100]), k = G.pick([1, 2, 3]), Ev = G.pick([6, 9, 12, 24]);
        const tau = R * C, I0 = Ev / R, i = I0 * E(-k);
        const m = G.mc(i, [I0, I0 * (1 - E(-k)), I0 * E(-2 * k), I0 * E(-k / 2)], U(r`\text{mA}`));
        return ["M", r`Un condensatore da $${n(C)}\ \mu\text{F}$, inizialmente scarico, è caricato da un generatore ideale da $${n(Ev)}\ \text{V}$ attraverso un resistore da $${n(R)}\ \text{k}\Omega$. Dopo $t=${n(k * tau)}\ \text{ms}$ la corrente nel circuito vale circa:`,
          m.good, m.bad, r`$i(0)=\mathcal E/R=${n(I0)}\ \text{mA}$ e $\tau=${n(tau)}\ \text{ms}$, quindi $t=${n(k)}\tau$ e $i=i(0)\,e^{-${n(k)}}=${n(i)}\ \text{mA}$.`];
      },
      () => {
        const C = G.pick([2, 4, 5, 10, 20]), Ev = G.pick([6, 9, 12]); const U0 = 0.5 * C * Ev * Ev;
        const m = G.mc(U0, [C * Ev * Ev, C * Ev / 2, C * Ev * Ev / 4, 2 * C * Ev * Ev], U(r`\mu\text{J}`));
        return ["M", r`Un condensatore da $${n(C)}\ \mu\text{F}$ è caricato completamente da un generatore da $${n(Ev)}\ \text{V}$. L'energia elettrostatica immagazzinata è:`,
          m.good, m.bad, r`$U=\tfrac12C\mathcal E^2=\tfrac12\cdot${n(C)}\cdot${n(Ev)}^2=${n(U0)}\ \mu\text{J}$.`];
      },
      () => {
        const C = G.pick([2, 4, 5, 10, 20]), Ev = G.pick([6, 9, 12]), R = G.pick([100, 200, 500, 1000]); const W = C * Ev * Ev;
        const m = G.mc(W, [0.5 * W, C * Ev, 2 * W, W / 4], U(r`\mu\text{J}`));
        return ["M", r`Un condensatore da $${n(C)}\ \mu\text{F}$, inizialmente scarico, viene caricato completamente da un generatore ideale da $${n(Ev)}\ \text{V}$ attraverso un resistore da $${n(R)}\ \Omega$. Il lavoro totale compiuto dal generatore è:`,
          m.good, m.bad, r`$W_{gen}=C\mathcal E^2=${n(C)}\cdot${n(Ev)}^2=${n(W)}\ \mu\text{J}$: metà finisce nel condensatore, metà è dissipata in $R$ (che non influenza il risultato).`];
      },
      () => {
        const C = G.pick([100, 220, 470, 1000]), V0 = G.pick([10, 12, 20, 24]), R = G.pick([10, 50, 100]); const W = 0.5 * C * V0 * V0 / 1000;
        const m = G.mc(W, [C * V0 * V0 / 1000, C * V0 / 2000, 0.5 * C * V0 * V0 / 1e6, 0.25 * C * V0 * V0 / 1000], U(r`\text{mJ}`));
        return ["M", r`Un condensatore da $${n(C)}\ \mu\text{F}$ carico a $${n(V0)}\ \text{V}$ si scarica completamente su un resistore da $${n(R)}\ \Omega$. L'energia totale dissipata nel resistore è:`,
          m.good, m.bad, r`L'energia dissipata è pari a quella iniziale del condensatore: $W_R=\tfrac12CV_0^2=\tfrac12\cdot${n(C)}\ \mu\text{F}\cdot${n(V0)}^2=${n(W)}\ \text{mJ}$, indipendente da $R$.`];
      },
      () => {
        const mat = G.pick([["rame", 1.7e-8], ["alluminio", 2.8e-8], ["oro", 2.4e-8]]); const L = G.pick([10, 20, 50, 100]), d = G.pick([0.5, 0.8, 1, 1.5, 2]);
        const S = Math.PI * Math.pow(d * 1e-3 / 2, 2); const R = mat[1] * L / S;
        const m = G.mc(R, [R * 4, R / 4, R * 2, R * Math.PI / 4], U(r`\Omega`));
        return ["M", r`Un filo di ${mat[0]} ($\rho=${n(mat[1])}\ \Omega\cdot\text{m}$) è lungo $${n(L)}\ \text{m}$ e ha diametro $${n(d)}\ \text{mm}$. La sua resistenza è circa:`,
          m.good, m.bad, r`$\Sigma=\pi(d/2)^2=${n(S)}\ \text{m}^2$, quindi $R=\dfrac{\rho L}{\Sigma}=${n(R)}\ \Omega$. Occorre il raggio, non il diametro.`];
      },
      () => {
        const i = G.pick([5, 10, 16, 20]), S = G.pick([1.5, 2.5, 4, 6]), rho = 1.7e-8; const Sm = S * 1e-6; const Ef = rho * i / Sm;
        const m = G.mc(Ef, [rho * i * Sm, rho * i / S, i / (rho * Sm), Ef * 1000], U(r`\text{V/m}`));
        return ["M", r`In un filo di rame ($\rho=1{,}7\cdot10^{-8}\ \Omega\cdot\text{m}$) di sezione $${n(S)}\ \text{mm}^2$ passa una corrente uniforme di $${n(i)}\ \text{A}$. Il campo elettrico nel filo vale:`,
          m.good, m.bad, r`$j=\dfrac{i}{\Sigma}=${n(i / Sm)}\ \text{A/m}^2$ e, per la legge di Ohm, $E=\rho\,j=${n(Ef)}\ \text{V/m}$.`];
      },
      () => {
        const R1 = G.pick([10, 20, 30, 50, 100]), kk = G.pick([0.5, 2, 3, 4]), P1 = G.pick([2, 4, 6, 10, 12]); const R2 = R1 * kk; const P2 = P1 * kk;
        const m = G.mc(P2, [P1 / kk, P1 * kk * kk, P1 / (kk * kk), P1 * (R1 + R2) / R1], U(r`\text{W}`));
        return ["M", r`Due resistori $R_1=${n(R1)}\ \Omega$ e $R_2=${n(R2)}\ \Omega$ sono collegati in serie. $R_1$ dissipa $${n(P1)}\ \text{W}$. La potenza dissipata da $R_2$ è:`,
          m.good, m.bad, r`In serie la corrente è la stessa e $P=Ri^2\propto R$: $P_2=P_1\dfrac{R_2}{R_1}=${n(P1)}\cdot${n(kk)}=${n(P2)}\ \text{W}$.`];
      },
      () => {
        const k = G.pick([3, 4, 9]), r0 = G.pick([0.5, 1, 2]); const R = k * r0; const eta = 100 * R / (R + r0);
        const m = G.mc(eta, [100 * r0 / (R + r0), 100 * (R - r0) / (R + r0), 100 * R / (R + 2 * r0), 100 * (R + r0) / (R + 2 * r0)], U(r`\%`));
        return ["M", r`Un generatore reale con resistenza interna $r=${n(r0)}\ \Omega$ alimenta un carico $R=${n(R)}\ \Omega$. Quale percentuale della potenza erogata dal generatore è dissipata nel carico?`,
          m.good, m.bad, r`Stessa corrente in $R$ e in $r$: $\dfrac{P_R}{P_{gen}}=\dfrac{Ri^2}{(R+r)i^2}=\dfrac{R}{R+r}=\dfrac{${n(R)}}{${n(R + r0)}}=${n(eta)}\%$.`];
      },
      () => {
        const j1 = G.pick([1, 2, 3, 4, 5]), d1 = G.pick([2, 3, 4, 6]), d2 = G.pick([1, 2, 3].filter(x => x !== d1)); const j2 = j1 * (d1 / d2) * (d1 / d2);
        const m = G.mc(j2, [j1 * d1 / d2, j1 * (d2 / d1) * (d2 / d1), j1 * d2 / d1, j1 * Math.pow(d1 / d2, 3)], U(r`\text{A/mm}^2`));
        return ["M", r`Un conduttore cilindrico di diametro $${n(d1)}\ \text{mm}$, in cui la densità di corrente è $${n(j1)}\ \text{A/mm}^2$, si restringe a un diametro di $${n(d2)}\ \text{mm}$ (regime stazionario). Nel tratto stretto la densità di corrente è:`,
          m.good, m.bad, r`$i=j\Sigma$ è costante e $\Sigma\propto d^2$: $j_2=j_1\left(\dfrac{d_1}{d_2}\right)^2=${n(j1)}\cdot\left(\dfrac{${n(d1)}}{${n(d2)}}\right)^2=${n(j2)}\ \text{A/mm}^2$.`];
      },
      () => {
        const j = G.pick([2, 3, 4, 5, 6]), rho = 1.7e-8; const jm = j * 1e6; const p = rho * jm * jm;
        const m = G.mc(p, [rho * jm, p * 1e-12, p / 1000, p * 1000], U(r`\text{W/m}^3`));
        return ["M", r`In un conduttore di rame ($\rho=1{,}7\cdot10^{-8}\ \Omega\cdot\text{m}$) la densità di corrente è $${n(j)}\ \text{A/mm}^2$. La potenza dissipata per unità di volume è:`,
          m.good, m.bad, r`$P_\tau=\vec j\cdot\vec E=\rho j^2$, con $j=${n(jm)}\ \text{A/m}^2$: $P_\tau=1{,}7\cdot10^{-8}\cdot(${n(jm)})^2=${n(p)}\ \text{W/m}^3$.`];
      },

      /* ---------- GENERATORI: DIFFICILI ---------- */
      () => {
        const tau0 = G.pick([1.5, 2, 2.5, 3, 4]) * 1e-14; const nn = 8.5e28, ee = 1.6e-19, me = 9.1e-31;
        const sigma = nn * ee * ee * tau0 / me, rho = 1 / sigma;
        const m = G.mc(rho, [sigma, rho * ee, 2 * rho, rho / 2], U(r`\Omega\cdot\text{m}`));
        return ["D", r`Un metallo ha $n=8{,}5\cdot10^{28}\ \text{m}^{-3}$ elettroni di conduzione e, nel modello di Drude, un tempo medio tra gli urti $\tau=${n(tau0)}\ \text{s}$ ($e=1{,}6\cdot10^{-19}\ \text{C}$, $m=9{,}1\cdot10^{-31}\ \text{kg}$). La resistività vale circa:`,
          m.good, m.bad, r`$\sigma=\dfrac{ne^2\tau}{m}=${n(sigma)}\ \Omega^{-1}\text{m}^{-1}$, quindi $\rho=\dfrac1\sigma=${n(rho)}\ \Omega\cdot\text{m}$ (ordine di grandezza dei metalli).`];
      },
      () => {
        const k = G.pick([2, 3, 4]);
        const m = G.mc(k * k, [k, k * k * k, 1 / (k * k), 1 / k], x => "moltiplicata per $" + n(x) + "$");
        return ["D", r`Un filo omogeneo viene stirato (volume e resistività costanti) fino a una lunghezza pari a $${n(k)}$ volte quella iniziale. La sua resistenza viene:`,
          m.good, m.bad, r`A volume costante la sezione diventa $\Sigma/${n(k)}$. Da $R=\rho L/\Sigma$: $R\to\rho\,${n(k)}L\cdot${n(k)}/\Sigma=${n(k * k)}R$.`];
      },
      () => {
        const R = G.int(1, 5), C = G.pick([10, 20, 50, 100]), f = G.pick([0.5, 0.9, 0.95]); const tau = R * C; const t = -tau * Math.log(1 - f);
        const m = G.mc(t, [-tau * Math.log(f), tau * f, tau / (1 - f), tau * f / (1 - f)], U(r`\text{ms}`));
        return ["D", r`Un condensatore inizialmente scarico viene caricato da un generatore ideale $\mathcal E$ attraverso un resistore da $${n(R)}\ \text{k}\Omega$; si ha $C=${n(C)}\ \mu\text{F}$. Dopo quanto tempo la tensione sul condensatore raggiunge il $${n(f * 100)}\%$ di $\mathcal E$?`,
          m.good, m.bad, r`$V_C=\mathcal E(1-e^{-t/\tau})=${n(f)}\mathcal E$ implica $t=-\tau\ln(1-${n(f)})$ con $\tau=${n(tau)}\ \text{ms}$: $t=${n(t)}\ \text{ms}$.`];
      },
      () => {
        const R = G.int(1, 5), C = G.pick([10, 20, 50, 100]), f = G.pick([0.25, 0.2, 0.1, 0.05]); const tau = R * C; const t = -tau * Math.log(f);
        const m = G.mc(t, [-tau * Math.log(1 - f), tau * f, tau * (1 - f), tau / f], U(r`\text{ms}`));
        return ["D", r`Un condensatore da $${n(C)}\ \mu\text{F}$ carico a $V_0$ si scarica su un resistore da $${n(R)}\ \text{k}\Omega$. Dopo quanto tempo la sua tensione scende al $${n(f * 100)}\%$ di $V_0$?`,
          m.good, m.bad, r`$V_C=V_0e^{-t/\tau}=${n(f)}V_0$ implica $t=-\tau\ln${n(f)}$ con $\tau=${n(tau)}\ \text{ms}$: $t=${n(t)}\ \text{ms}$.`];
      },
      () => {
        const C = G.pick([100, 220, 470, 1000]), V0 = G.pick([10, 12, 20, 24]), k = G.pick([1, 2]); const U0 = 0.5 * C * V0 * V0 / 1000; const Ut = U0 * E(-2 * k);
        const m = G.mc(Ut, [U0 * E(-k), U0 * (1 - E(-2 * k)), U0 * E(-k / 2), U0 * E(-4 * k)], U(r`\text{mJ}`));
        return ["D", r`Un condensatore da $${n(C)}\ \mu\text{F}$ carico a $${n(V0)}\ \text{V}$ si scarica su un resistore $R$. Dopo un tempo pari a $${n(k)}\tau$ (con $\tau=RC$) l'energia ancora immagazzinata nel condensatore è:`,
          m.good, m.bad, r`$U_0=\tfrac12CV_0^2=${n(U0)}\ \text{mJ}$. Poiché $U\propto V_C^2\propto e^{-2t/\tau}$, per $t=${n(k)}\tau$: $U=U_0e^{-${n(2 * k)}}=${n(Ut)}\ \text{mJ}$.`];
      },
      () => {
        const R = G.pick([10, 20, 50, 100]), Ev = G.pick([6, 12, 24]); const x = Ev * Ev / R; const P = x * E(-2);
        const m = G.mc(P, [x * E(-1), x * (1 - E(-1)) * (1 - E(-1)), x, x * (1 - E(-2))], U(r`\text{W}`));
        return ["D", r`Un condensatore inizialmente scarico è caricato da un generatore ideale da $${n(Ev)}\ \text{V}$ attraverso un resistore da $${n(R)}\ \Omega$. All'istante $t=\tau=RC$ la potenza dissipata nel resistore è:`,
          m.good, m.bad, r`$P_R=Ri^2=\dfrac{\mathcal E^2}{R}e^{-2t/\tau}$; per $t=\tau$: $P_R=\dfrac{${n(Ev)}^2}{${n(R)}}e^{-2}=${n(x)}\cdot0{,}135=${n(P)}\ \text{W}$.`];
      },
      () => {
        const Ev = G.pick([6, 12, 24]), r0 = G.pick([0.5, 1, 2, 4]); const P = Ev * Ev / (4 * r0);
        const m = G.mc(P, [Ev * Ev / r0, Ev * Ev / (2 * r0), Ev * Ev / (8 * r0), Ev * Ev / (4 * r0) * 2 / 3], U(r`\text{W}`));
        return ["D", r`Un generatore con fem $${n(Ev)}\ \text{V}$ e resistenza interna $${n(r0)}\ \Omega$ alimenta un carico $R$ variabile. La massima potenza che può essere trasferita al carico è:`,
          m.good, m.bad, r`$P_R=\dfrac{R\,\mathcal E^2}{(R+r)^2}$ è massima per $R=r$ e vale $\dfrac{\mathcal E^2}{4r}=\dfrac{${n(Ev)}^2}{4\cdot${n(r0)}}=${n(P)}\ \text{W}$.`];
      },
      () => {
        const k = G.pick([2, 3, 4, 5]), R0 = G.pick([6, 12, 20, 30, 60]); const Rc = R0 * 2 * k / (k + 1);
        const m = G.mc(Rc, [R0 * (k + 1) / 2, R0 * k, R0 * 2 / (k + 1), R0 * (k + 1)], U(r`\Omega`));
        return ["D", r`Una barra omogenea di resistività $\rho$ avrebbe resistenza $R_0=${n(R0)}\ \Omega$. La barra reale ha la stessa forma, ma è composta da due metà affiancate lungo tutta la lunghezza (ciascuna di sezione $\Sigma/2$), con resistività $\rho$ e $${n(k)}\rho$. Con la corrente lungo la barra, la sua resistenza è:`,
          m.good, m.bad, r`Le due metà sono in parallelo: $G=\dfrac{1}{2R_0}\left(1+\dfrac1{${n(k)}}\right)$, quindi $R=R_0\dfrac{2\cdot${n(k)}}{${n(k)}+1}=${n(Rc)}\ \Omega$.`];
      }
      ];
    })()
  });
