registerTopic("materia", {
  name: "Magnetismo nella materia",
  blurb: "Dia/para/ferromagnetismo, M e H, correnti di magnetizzazione, rifrazione delle linee di B, isteresi",
  questions: [
    /* ======================= STATICHE ======================= */
    ["F", r`Un solenoide rettilineo indefinito è riempito da un materiale. Il rapporto tra il campo $B$ misurato al suo interno e il campo $B_0$ del solenoide vuoto (stessa corrente) definisce:`,
      r`la permeabilità magnetica relativa $k_m$`, [r`la suscettività magnetica $\chi_m$`, r`la magnetizzazione $M$`, r`il campo magnetizzante $H$`],
      r`Per definizione $k_m=B/B_0$; la suscettività è invece $\chi_m=k_m-1$.`],
    ["F", r`Quale relazione lega la suscettività magnetica alla permeabilità relativa?`,
      r`$\chi_m=k_m-1$`, [r`$\chi_m=k_m+1$`, r`$\chi_m=1/k_m$`, r`$\chi_m=\mu_0k_m$`],
      r`Da $\Delta B=B-B_0=(k_m-1)B_0=\chi_mB_0$ si ottiene $\chi_m=k_m-1=(B-B_0)/B_0$.`],
    ["F", r`Qual è l'unità di misura nel SI del vettore magnetizzazione $\vec M$?`,
      r`$\text{A/m}$`, [r`$\text{A}\cdot\text{m}^2$`, r`$\text{T}$`, r`$\text{A/m}^2$`],
      r`$\vec M$ è il momento magnetico per unità di volume: $\text{A}\cdot\text{m}^2/\text{m}^3=\text{A/m}$ (la stessa unità di $\vec H$).`],
    ["F", r`Qual è l'unità di misura nel SI della permeabilità magnetica assoluta $\mu=\mu_0k_m$?`,
      r`$\text{H/m}$ (equivalente a $\text{T}\cdot\text{m/A}$)`, [r`$\text{T}$`, r`$\text{A/m}$`, r`è adimensionale`],
      r`$\mu_0=4\pi\cdot10^{-7}\ \text{H/m}$ e $k_m$ è adimensionale, quindi $\mu$ si misura in $\text{H/m}$.`],
    ["F", r`Una sostanza diamagnetica è caratterizzata da:`,
      r`$\chi_m<0$, $k_m<1$, $B<B_0$`, [r`$\chi_m>0$, $k_m>1$, $B>B_0$`, r`$\chi_m<0$, $k_m>1$, $B<B_0$`, r`$\chi_m=0$, $k_m=1$, $B=B_0$`],
      r`Nei diamagnetici $\chi_m$ è negativo e piccolo in modulo, quindi $k_m=1+\chi_m$ è appena inferiore a $1$ e il campo nel mezzo è lievemente ridotto.`],
    ["F", r`Una sostanza paramagnetica è caratterizzata da:`,
      r`$\chi_m>0$ piccolo, $k_m$ di poco maggiore di $1$`, [r`$\chi_m<0$ e $k_m<1$`, r`$\chi_m\gg1$ e $k_m\gg1$`, r`$\chi_m=-1$ e $k_m=0$`],
      r`Nei paramagnetici $\chi_m$ è positivo e piccolo: il campo nel mezzo è leggermente maggiore di $B_0$.`],
    ["F", r`Che cosa accade al campo magnetico all'interno di un superconduttore (effetto Meissner)?`,
      r`$\chi_m=-1$, $k_m=0$ e quindi $B=0$`, [r`$\chi_m=0$ e $B=B_0$`, r`$\chi_m\to\infty$ e $B\gg B_0$`, r`$\chi_m=1$ e $B=2B_0$`],
      r`Il superconduttore è un diamagnete perfetto: $k_m=1+\chi_m=0$, dunque $B=k_mB_0=0$ al suo interno.`],
    ["F", r`In un materiale paramagnetico la suscettività segue la legge di Curie $\chi_m=c\,\rho/T$. Se la temperatura assoluta raddoppia (a parità di densità $\rho$), $\chi_m$:`,
      r`si dimezza`, [r`raddoppia`, r`resta invariata`, r`diventa quattro volte più piccola`],
      r`$\chi_m\propto1/T$: a $T$ doppia la suscettività è la metà.`],
    ["F", r`Che cosa succede a una sostanza ferromagnetica portata oltre la temperatura di Curie?`,
      r`diventa paramagnetica`, [r`diventa diamagnetica`, r`diventa un superconduttore`, r`resta ferromagnetica ma con $M_r$ maggiore`],
      r`Sopra la temperatura di Curie l'ordinamento degli spin è distrutto dall'agitazione termica e il materiale si comporta da paramagnete.`],
    ["F", r`Il vettore magnetizzazione $\vec M$ è definito come:`,
      r`il momento magnetico per unità di volume, $\vec M=n\langle\vec m\rangle$`, [r`il campo magnetico generato dalle sole correnti di conduzione`, r`il momento magnetico totale del campione`, r`la corrente per unità di superficie`],
      r`$\vec M=d\vec m/d\tau=n\langle\vec m\rangle$, con $n$ densità volumica di molecole e $\langle\vec m\rangle$ momento magnetico medio per molecola.`],
    ["F", r`Il campo magnetizzante $\vec H$ è prodotto da:`,
      r`le sole correnti di conduzione`, [r`le sole correnti di magnetizzazione`, r`tutte le correnti, di conduzione e di magnetizzazione`, r`la sola magnetizzazione $\vec M$`],
      r`Da $\oint\vec H\cdot d\vec s=i$ (somma delle correnti di conduzione concatenate) segue che $\vec H$ dipende solo dalle correnti di conduzione.`],
    ["F", r`Nel ciclo di isteresi, la magnetizzazione residua $M_r$ è il valore di $M$ quando:`,
      r`$H=0$`, [r`$M=0$`, r`$B=0$`, r`$H=H_c$`],
      r`$M_r$ è la magnetizzazione che rimane dopo aver riportato $H$ a zero; il campo coercitivo $H_c$ è invece il valore di $H$ per cui $M=0$.`],
    ["F", r`Nel ciclo di isteresi, il campo coercitivo $H_c$ è il valore di $H$ per cui:`,
      r`$M=0$`, [r`$H=0$`, r`$M=M_{sat}$`, r`$M=M_r$`],
      r`Partendo dalla magnetizzazione residua $M_r$, bisogna applicare un campo opposto di intensità $H_c$ per annullare $M$.`],
    ["F", r`Quali sostanze ferromagnetiche diventano magneti permanenti dopo un ciclo di isteresi?`,
      r`quelle dure, con $M_r$ e $H_c$ grandi`, [r`quelle dolci, con $M_r$ e $H_c$ piccoli`, r`quelle dure, con $M_r$ e $H_c$ piccoli`, r`quelle dolci, con $M_r$ e $H_c$ grandi`],
      r`Un magnete permanente deve conservare a lungo la magnetizzazione e resistere a campi smagnetizzanti: servono $M_r$ e $H_c$ grandi (materiali duri).`],
    ["F", r`Quali sostanze ferromagnetiche si usano per realizzare elettromagneti?`,
      r`quelle dolci, con $M_r$ e $H_c$ piccoli`, [r`quelle dure, con $M_r$ e $H_c$ grandi`, r`le diamagnetiche`, r`solo i superconduttori`],
      r`Nei materiali dolci la magnetizzazione segue la corrente e quasi sparisce quando questa si annulla: l'elettromagnete si può accendere e spegnere.`],
    ["F", r`Le correnti amperiane in un materiale magnetizzato sono:`,
      r`correnti di origine atomica, associate al moto degli elettroni`, [r`correnti di conduzione macroscopiche`, r`correnti dovute alla sola forza di Lorentz sugli ioni`, r`correnti presenti solo nei superconduttori`],
      r`Il moto di un elettrone intorno al nucleo equivale a una spira elementare di corrente: è l'origine microscopica della magnetizzazione.`],
    ["F", r`Quale equazione della magnetostatica esprime il fatto che le linee di $\vec B$ sono chiuse (assenza di monopoli magnetici)?`,
      r`$\nabla\cdot\vec B=0$`, [r`$\nabla\times\vec B=0$`, r`$\nabla\cdot\vec B=\mu_0\vec j$`, r`$\nabla\times\vec B=0$ ovunque`],
      r`Il flusso di $\vec B$ attraverso una superficie chiusa è sempre nullo: $\oint\vec B\cdot\hat u_n\,d\Sigma=0\Rightarrow\nabla\cdot\vec B=0$.`],

    ["M", r`La densità superficiale di corrente di magnetizzazione su un cilindro magnetizzato uniformemente è $\vec j_{s,m}=\vec M\times\hat u_n$. Si misura in:`,
      r`$\text{A/m}$`, [r`$\text{A/m}^2$`, r`$\text{A}$`, r`$\text{T}$`],
      r`$\vec M$ si misura in $\text{A/m}$ e $\hat u_n$ è adimensionale: la corrente superficiale è corrente per unità di lunghezza.`],
    ["M", r`Se la magnetizzazione non è uniforme compare una densità di corrente di magnetizzazione di volume $\vec j_m=\nabla\times\vec M$. La sua unità di misura è:`,
      r`$\text{A/m}^2$`, [r`$\text{A/m}$`, r`$\text{A}\cdot\text{m}$`, r`$\text{T/m}$`],
      r`$\nabla\times$ aggiunge $\text{m}^{-1}$ a $\text{A/m}$: si ottiene $\text{A/m}^2$, come per ogni densità di corrente volumica.`],
    ["M", r`Nella legge di Ampere per il campo magnetizzante $\oint\vec H\cdot d\vec s=i$, la corrente $i$ è:`,
      r`la somma delle sole correnti di conduzione concatenate`, [r`la somma delle correnti di conduzione e di magnetizzazione`, r`la sola corrente di magnetizzazione`, r`la corrente totale divisa per $k_m$`],
      r`Da $\oint\vec B\cdot d\vec s=\mu_0(i+i_m)$ e $\oint\vec M\cdot d\vec s=i_m$ si ricava $\oint(\vec B/\mu_0-\vec M)\cdot d\vec s=i$, cioè $\oint\vec H\cdot d\vec s=i$.`],
    ["M", r`Dalla relazione $\vec B=\mu_0(\vec H+\vec M)$ si ricava che la magnetizzazione vale:`,
      r`$\vec M=\dfrac{\vec B}{\mu_0}-\vec H$`, [r`$\vec M=\mu_0\vec B-\vec H$`, r`$\vec M=\dfrac{\vec B}{\mu_0}+\vec H$`, r`$\vec M=\mu_0(\vec B-\vec H)$`],
      r`È la definizione stessa di $\vec H=\vec B/\mu_0-\vec M$, riscritta per $\vec M$.`],
    ["M", r`Per un materiale paramagnetico o diamagnetico valgono le relazioni:`,
      r`$\vec M=\chi_m\vec H$ e $\vec B=\mu\vec H$ con $\mu=\mu_0k_m$`, [r`$\vec M=\chi_m\vec B$ e $\vec B=\mu_0\vec H$`, r`$\vec M=k_m\vec H$ e $\vec B=\mu_0\vec H$`, r`$\vec M=\chi_m\vec H$ e $\vec B=\mu_0\chi_m\vec H$`],
      r`$\vec B=\mu_0(\vec H+\chi_m\vec H)=\mu_0(1+\chi_m)\vec H=\mu_0k_m\vec H=\mu\vec H$.`],
    ["M", r`Un solenoide indefinito con $n$ spire per unità di lunghezza è percorso da $i$ ed è riempito da un materiale lineare con permeabilità relativa $k_m$. Quanto vale $H$ all'interno?`,
      r`$H=ni$, indipendente dal materiale`, [r`$H=k_mni$`, r`$H=ni/k_m$`, r`$H=\mu_0k_mni$`],
      r`$H$ dipende solo dalle correnti di conduzione: $Hl=nli$. Poi $B=\mu H=k_m\mu_0ni$.`],
    ["M", r`All'interfaccia tra due mezzi magnetici con permeabilità diverse, quale componente di $\vec B$ si conserva?`,
      r`la componente normale: $B_{1n}=B_{2n}$`, [r`la componente tangenziale: $B_{1t}=B_{2t}$`, r`il modulo: $B_1=B_2$`, r`nessuna componente`],
      r`Deriva da $\nabla\cdot\vec B=0$ (flusso nullo attraverso una piccola scatola a cavallo dell'interfaccia).`],
    ["M", r`All'interfaccia tra due mezzi magnetici, in assenza di correnti di conduzione superficiali, quale componente di $\vec H$ si conserva?`,
      r`la componente tangenziale: $H_{1t}=H_{2t}$`, [r`la componente normale: $H_{1n}=H_{2n}$`, r`il modulo: $H_1=H_2$`, r`nessuna componente`],
      r`Dalla circuitazione $\oint\vec H\cdot d\vec s=0$ su un cammino rettangolare a cavallo dell'interfaccia (nessuna corrente di conduzione concatenata). Il salto di $B_t$ è dovuto alla corrente di magnetizzazione superficiale.`],
    ["M", r`I campi in due mezzi con permeabilità relative $k_{m1}$ e $k_{m2}$ formano con la normale all'interfaccia gli angoli $\theta_1$ e $\theta_2$. La legge di rifrazione delle linee di $\vec B$ è:`,
      r`$\dfrac{\tan\theta_1}{\tan\theta_2}=\dfrac{k_{m1}}{k_{m2}}$`, [r`$\dfrac{\tan\theta_1}{\tan\theta_2}=\dfrac{k_{m2}}{k_{m1}}$`, r`$\dfrac{\sin\theta_1}{\sin\theta_2}=\dfrac{k_{m1}}{k_{m2}}$`, r`$\dfrac{\cos\theta_1}{\cos\theta_2}=\dfrac{k_{m1}}{k_{m2}}$`],
      r`Da $B_{1}\cos\theta_1=B_{2}\cos\theta_2$ e $H_1\sin\theta_1=H_2\sin\theta_2$ con $B=\mu H$ si ottiene $\tan\theta_1/\mu_1=\tan\theta_2/\mu_2$ e quindi $\tan\theta_1/\tan\theta_2=k_{m1}/k_{m2}$.`],
    ["M", r`Nel modello di Bohr, il momento magnetico orbitale di un elettrone ($\vec L$ momento angolare orbitale) è:`,
      r`$\vec m=-\dfrac{e}{2m_e}\vec L$`, [r`$\vec m=-\dfrac{e}{m_e}\vec L$`, r`$\vec m=+\dfrac{e}{2m_e}\vec L$`, r`$\vec m=-\dfrac{2m_e}{e}\vec L$`],
      r`La corrente della spira equivalente ha verso opposto al moto dell'elettrone: $\vec m$ è antiparallelo a $\vec L$ e $m/L=e/(2m_e)$. Vale anche per orbite non circolari e in meccanica quantistica.`],
    ["M", r`Il magnetone di Bohr $m_B$ è definito da:`,
      r`$m_B=\dfrac{e\hbar}{2m_e}$`, [r`$m_B=\dfrac{e\hbar}{m_e}$`, r`$m_B=\dfrac{e}{2m_e}$`, r`$m_B=\dfrac{eh}{2m_e}$`],
      r`Sostituendo $L_z\to\hbar$ in $m=\dfrac{e}{2m_e}L$ si ottiene la proiezione elementare del momento orbitale, $m_B=\dfrac{e\hbar}{2m_e}\approx9{,}27\cdot10^{-24}\ \text{A}\cdot\text{m}^2$.`],
    ["M", r`Per un elettrone, le proiezioni del momento angolare di spin e del momento magnetico di spin sono:`,
      r`$S_z=\pm\hbar/2$ e $m_{S,z}=\pm m_B$`, [r`$S_z=\pm\hbar$ e $m_{S,z}=\pm m_B$`, r`$S_z=\pm\hbar/2$ e $m_{S,z}=\pm m_B/2$`, r`$S_z=\pm\hbar/2$ e $m_{S,z}=0$`],
      r`Con $\vec m_S=-\dfrac{e}{m_e}\vec S$ e $S_z=\pm\hbar/2$: $m_{S,z}=\pm\dfrac{e\hbar}{2m_e}=\pm m_B$.`],
    ["M", r`Il momento magnetico totale di un atomo si scrive $\vec m=-g\dfrac{e}{2m_e}\vec J$ con $\vec J=\vec L+\vec S$. Il fattore $g$ soddisfa:`,
      r`$1\le g\le2$`, [r`$g=1$ sempre`, r`$g=2$ sempre`, r`$g\ge2$`],
      r`Per solo momento orbitale $g=1$, per solo spin $g=2$; il caso generale è intermedio.`],
    ["M", r`Un elettrone con momento angolare $\vec L$ in un campo $\vec B$ è soggetto al momento meccanico $\vec M=\vec m\times\vec B$. Perché $|\vec L|$ non cambia?`,
      r`perché $d\vec L/dt=\vec\omega_L\times\vec L$ è perpendicolare a $\vec L$: cambiano solo direzione e verso`, [r`perché il momento meccanico è nullo`, r`perché $\vec L$ è parallelo a $\vec B$`, r`perché l'elettrone non ha massa efficace`],
      r`Dal teorema del momento angolare $d\vec L/dt=\vec M=\vec\omega_L\times\vec L$ con $\vec\omega_L=e\vec B/(2m_e)$: moto di precessione di Larmor a modulo costante.`],
    ["M", r`Il fenomeno che porta alla magnetizzazione di tutti gli atomi opposta al campo applicato e quindi al diamagnetismo è:`,
      r`la precessione di Larmor degli orbitali elettronici`, [r`l'allineamento dei momenti di spin ai domini di Weiss`, r`l'effetto Joule`, r`la saturazione delle pareti di Bloch`],
      r`La precessione equivale a una corrente aggiuntiva che genera un momento magnetico opposto a $\vec B$.`],
    ["M", r`Il paramagnetismo si manifesta quando:`,
      r`non c'è compensazione di $\vec J$ a livello atomico o molecolare, e $\vec m\neq0$ è dell'ordine di $m_B$`, [r`$\vec L$ e $\vec S$ hanno risultante nulla e $\vec J=0$`, r`gli spin sono allineati spontaneamente in domini`, r`il materiale è superconduttore`],
      r`Atomi con $\vec J\neq0$ hanno un momento magnetico permanente che il campo tende ad allineare, in competizione con l'agitazione termica (legge di Curie).`],
    ["M", r`Il ferromagnetismo è dovuto:`,
      r`all'allineamento degli spin degli elettroni di alcuni atomi, in regioni dette domini di Weiss`, [r`alla precessione di Larmor`, r`al moto orbitale degli elettroni nei metalli`, r`alla corrente di conduzione nei fili`],
      r`I domini di Weiss, con spin allineati, sono separati dalle pareti di Bloch.`],
    ["M", r`Per ricondurre un materiale ferromagnetico allo stato vergine si può:`,
      r`eseguire una serie di cicli di isteresi sempre più piccoli`, [r`applicare un campo $H$ costante molto grande`, r`ripetere più volte lo stesso ciclo massimo`, r`portare $H$ a zero una sola volta`],
      r`Cicli di ampiezza decrescente riportano gradualmente $M$ e $H$ a zero lungo traiettorie interne al ciclo principale.`],
    ["M", r`Nel ciclo di isteresi di un ferromagnete la relazione tra $M$ e $H$ è:`,
      r`non biunivoca: dipende dalla storia magnetica del materiale`, [r`lineare, $M=\chi_mH$ con $\chi_m$ costante`, r`biunivoca ma non lineare`, r`la stessa per tutti i materiali`],
      r`Per lo stesso valore di $H$ si hanno valori diversi di $M$ a seconda del percorso seguito: per questo $\chi_m$ non è funzione univoca di $B$.`],
    ["M", r`La curva di prima magnetizzazione di un ferromagnete parte dallo stato vergine e:`,
      r`porta, al crescere di $H$, alla magnetizzazione di saturazione $M_{sat}$`, [r`porta alla magnetizzazione residua $M_r$ con $H=0$`, r`porta a $M=0$ al campo $H_c$`, r`resta sempre lineare con pendenza $\chi_m$ costante`],
      r`Al crescere di $H$ i domini allineati col campo si espandono finché $M$ raggiunge $M_{sat}$.`],
    ["M", r`Nello stato vergine di un ferromagnete i domini di Weiss hanno orientazioni diverse perché:`,
      r`in questo modo si minimizza l'energia del sistema`, [r`un campo esterno li ha orientati a caso`, r`la temperatura è sopra quella di Curie`, r`gli spin sono tutti antiparalleli al campo`],
      r`La magnetizzazione risultante è nulla ma localmente gli spin sono allineati nei domini.`],
    ["M", r`Perché in un ferromagnete, tornando a $H=0$, resta una magnetizzazione residua?`,
      r`le impurezze contrastano il rilassamento delle pareti di Bloch`, [r`perché il campo $H$ non si annulla mai`, r`perché $\chi_m<0$`, r`perché i domini spariscono definitivamente`],
      r`Le pareti di Bloch non tornano alla configurazione iniziale (vergine) perché trattenute dalle impurezze: da qui isteresi e $M_r$.`],
    ["M", r`Come varia in modulo la suscettività di una sostanza diamagnetica passando da gas a liquidi a solidi?`,
      r`$|\chi_m|$ cresce, perché aumenta la densità`, [r`$|\chi_m|$ diminuisce, perché aumenta la densità`, r`resta uguale`, r`dipende solo dalla temperatura, come in Curie`],
      r`Nei diamagnetici $\chi_m$ è piccolo e dipende dalla densità del materiale (non dalla temperatura).`],
    ["M", r`Un campione posto in un campo non uniforme viene attratto verso la zona di campo maggiore. Il campione è:`,
      r`paramagnetico (o ferromagnetico)`, [r`diamagnetico`, r`un superconduttore`, r`non può accadere`],
      r`Il campo induce un momento concorde a $\vec B$: il campione è attratto verso il campo più intenso; i diamagnetici hanno momento indotto discorde e sono respinti.`],
    ["M", r`Un solenoide percorso da $i$ è riempito con un mezzo di suscettività $\chi_m$. Si può pensare che il campo sia generato da due solenoidi: uno percorso da $i$ e l'altro percorso da:`,
      r`$\chi_mi$, la corrente amperiana che scorre sulla superficie del mezzo`, [r`$k_mi$, la corrente di conduzione`, r`$i/\chi_m$`, r`$(1-\chi_m)i$`],
      r`$B=(1+\chi_m)\mu_0ni=\mu_0ni+\mu_0n(\chi_mi)$: il secondo termine è la corrente di magnetizzazione sulla superficie.`],
    ["M", r`In un cilindro magnetizzato uniformemente le correnti amperiane si compensano all'interno e rimangono solo sulla superficie laterale perché:`,
      r`nelle interfacce interne tra elementi adiacenti le correnti hanno verso opposto`, [r`la corrente è nulla dove $B=0$`, r`$\vec M$ è nullo all'interno`, r`le correnti interne si concentrano sulle basi`],
      r`Ogni elemento di volume equivale a una spira $di_m$ con $M\,dz=di_m$; le spire adiacenti si elidono e rimane solo la corrente $i_m=Mh$ al bordo.`],
    ["M", r`Un solenoide vuoto produce $B_0=2\ \text{mT}$. Riempito con un materiale con $k_m=500$ (a pari corrente) il campo diventa:`,
      r`$1\ \text{T}$`, [r`$4\ \mu\text{T}$`, r`$0{,}1\ \text{T}$`, r`$10\ \text{T}$`],
      r`$B=k_mB_0=500\cdot2\ \text{mT}=1000\ \text{mT}=1\ \text{T}$.`],
    ["M", r`Un solenoide vuoto produce $B_0=0{,}5\ \text{T}$. Riempito con un materiale paramagnetico di $\chi_m=4\cdot10^{-4}$, la variazione di campo $\Delta B=B-B_0$ vale:`,
      r`$200\ \mu\text{T}$`, [r`$0{,}5\ \mu\text{T}$`, r`$2\ \text{mT}$`, r`$20\ \mu\text{T}$`],
      r`$\Delta B=\chi_mB_0=4\cdot10^{-4}\cdot0{,}5\ \text{T}=2\cdot10^{-4}\ \text{T}=200\ \mu\text{T}$.`],
    ["M", r`Un materiale con $\chi_m=-1$ ha permeabilità relativa:`,
      r`$k_m=0$`, [r`$k_m=1$`, r`$k_m=-1$`, r`$k_m=2$`],
      r`$k_m=1+\chi_m=0$: è il caso del superconduttore, in cui $B=0$.`],
    ["M", r`Quale tra le seguenti affermazioni su $\vec B$, $\vec H$ e $\vec M$ è corretta in generale?`,
      r`$\vec B=\mu_0(\vec H+\vec M)$`, [r`$\vec B=\mu_0\vec H$ in ogni materiale`, r`$\vec B=\mu_0(\vec H-\vec M)$`, r`$\vec B=\vec H+\vec M$`],
      r`È la definizione di $\vec H$; $\vec B=\mu_0\vec H$ vale solo nel vuoto (dove $\vec M=0$).`],
    ["D", r`Un mezzo ferromagnetico ($k_{m2}\gg k_{m1}$) è a contatto con l'aria. Le linee di $\vec B$ passano dall'aria al ferro. Nel ferro l'angolo $\theta_2$ rispetto alla normale tende a:`,
      r`$\pi/2$: le linee diventano quasi parallele alla superficie (schermo magnetico)`, [r`$0$: le linee diventano ortogonali alla superficie`, r`$\pi/4$ qualunque sia $\theta_1$`, r`$\theta_2=\theta_1$`],
      r`$\tan\theta_2=(k_{m2}/k_{m1})\tan\theta_1\gg\tan\theta_1$, quindi $\theta_2\to\pi/2$: il ferro convoglia il flusso al suo interno e scherma lo spazio racchiuso.`],
    ["D", r`Una linea di $\vec B$ attraversa l'interfaccia da un mezzo con $k_{m1}=1$ a un mezzo con $k_{m2}=1000$, formando in ingresso $\theta_1=1^\circ$ con la normale. L'angolo $\theta_2$ è circa:`,
      r`$86{,}7^\circ$`, [r`$1000^\circ$`, r`$0{,}001^\circ$`, r`$45^\circ$`],
      r`$\tan\theta_2=1000\tan1^\circ\approx17{,}5$, quindi $\theta_2\approx86{,}7^\circ$: quasi parallela alla superficie.`],
    ["D", r`In un elettromagnete con traferro di larghezza $h$, il campo $B$ nel traferro è uguale a quello nel ferro perché:`,
      r`la componente normale di $\vec B$ si conserva attraverso l'interfaccia`, [r`la componente tangenziale di $\vec B$ si conserva`, r`$H$ ha lo stesso valore nei due mezzi`, r`$\mu=\mu_0$ nel ferro`],
      r`Le linee attraversano il traferro perpendicolarmente: $B_{1n}=B_{2n}$. $H$ invece cambia: nel traferro $H_0=B/\mu_0$, nel ferro $H=B/\mu$.`],
    ["D", r`In un elettromagnete a $N$ spire percorse da $i$, con traferro $h$ e lunghezza media totale $s$, la legge di Ampere per $\vec H$ si scrive:`,
      r`$H(s-h)+H_0h=Ni$`, [r`$Hs+H_0h=Ni$`, r`$H(s-h)+H_0h=0$ sempre`, r`$B(s-h)+B h=\mu_0Ni$`],
      r`Il cammino è lungo $s-h$ nel ferro (campo $H$) e $h$ nel traferro (campo $H_0=B/\mu_0$); le correnti di conduzione concatenate sono $N$ spire di corrente $i$.`],
    ["D", r`Nell'elettromagnete con traferro, con $B=\mu_0H_0$ nel traferro, i possibili punti di lavoro si trovano intersecando il ciclo di isteresi con una retta di equazione:`,
      r`$B=-\mu_0\dfrac{s-h}{h}H+\dfrac{\mu_0Ni}{h}$`, [r`$B=\mu_0\dfrac{s-h}{h}H+\dfrac{\mu_0Ni}{h}$`, r`$B=-\mu_0\dfrac{h}{s-h}H+\mu_0Ni$`, r`$B=\mu_0 Ni/s$ indipendente da $H$`],
      r`Da $H(s-h)+Bh/\mu_0=Ni$ si ricava $B$ in funzione di $H$: pendenza negativa $-\mu_0(s-h)/h$ e intercetta $\mu_0Ni/h$.`],
    ["D", r`Con corrente $i=0$ nell'elettromagnete con traferro (magnete permanente), il segno relativo di $B$ e $H$ è:`,
      r`opposti nel ferro, concordi nel traferro`, [r`concordi in entrambi`, r`opposti in entrambi`, r`concordi nel ferro, opposti nel traferro`],
      r`Con $Ni=0$: $H(s-h)=-H_0h$, quindi $H$ ha segno opposto a $H_0$. Poiché $B$ è concorde con $H_0=B/\mu_0$, nel ferro $B$ e $H$ sono opposti.`],
    ["D", r`Perché in un caso generale (ad esempio un magnete con forma qualsiasi) non valgono le relazioni $\vec M=\chi\vec H$ e $\vec B=\mu\vec H$?`,
      r`perché $\vec B$, $\vec H$ e $\vec M$ in generale non sono paralleli`, [r`perché $\chi$ è sempre negativo`, r`perché $\vec H$ non esiste fuori dal solenoide`, r`perché valgono solo per $T$ sopra quella di Curie`],
      r`Le relazioni scalari valgono nel solenoide indefinito o toroidale, dove i vettori sono paralleli; in generale servono relazioni tra componenti.`],
    ["D", r`In un atomo $\vec L$ e $\vec S$ hanno risultante nulla (per simmetria e principio di Pauli), quindi $\vec J=0$. L'effetto magnetico del campo è:`,
      r`solo il diamagnetismo, per la precessione di Larmor`, [r`nessun effetto`, r`paramagnetismo con $m\approx m_B$`, r`ferromagnetismo con domini`],
      r`Con $\vec J=0$ il momento permanente è nullo, ma la precessione di Larmor è comunque presente e genera un momento indotto opposto a $\vec B$.`],
    ["D", r`Nella precessione di Larmor la frequenza angolare di precessione dell'elettrone è:`,
      r`$\omega_L=\dfrac{eB}{2m_e}$, proporzionale a $B$`, [r`$\omega_L=\dfrac{eB}{m_e}$`, r`$\omega_L=\dfrac{2m_e}{eB}$`, r`$\omega_L=\dfrac{eB^2}{2m_e}$`],
      r`Da $d\vec L/dt=\dfrac{e}{2m_e}\vec B\times\vec L=\vec\omega_L\times\vec L$ con $\vec\omega_L=\dfrac{e}{2m_e}\vec B$.`],
    ["D", r`Confrontando i rapporti tra modulo del momento magnetico e modulo del momento angolare, quanto vale $m_S/S$ rispetto a $m_L/L$ per l'elettrone?`,
      r`$m_S/S=e/m_e$, il doppio di $m_L/L=e/(2m_e)$`, [r`sono uguali`, r`$m_S/S$ è la metà di $m_L/L$`, r`$m_S/S$ è nullo`],
      r`$\vec m_S=-\dfrac{e}{m_e}\vec S$ e $\vec m_L=-\dfrac{e}{2m_e}\vec L$: lo spin è magneticamente due volte più efficace (da cui $1\le g\le2$).`],
    ["D", r`Per un ferromagnete la relazione $\vec B=\mu\vec H$ con $\mu$ costante:`,
      r`non vale, perché $\chi_m$ non è funzione univoca di $H$ e dipende dalla storia del materiale`, [r`vale con $\mu\approx\mu_0$`, r`vale con $k_m$ pari al valore a saturazione`, r`vale se $T$ è minore di quella di Curie`],
      r`Nel ciclo di isteresi non c'è corrispondenza biunivoca tra $M$ e $H$: $k_m$ dipende dal punto del ciclo.`],
    ["D", r`Un elettrone di Bohr ha momento angolare orbitale $L=m_evr$. Il rapporto tra i moduli di momento magnetico $m$ e di $L$ è:`,
      r`$m/L=\dfrac{e}{2m_e}$`, [r`$m/L=\dfrac{e}{m_e}$`, r`$m/L=\dfrac{2m_e}{e}$`, r`$m/L=\dfrac{e}{4\pi m_e}$`],
      r`$i=e/T=ev/(2\pi r)$, $m=i\pi r^2=evr/2$ e $L=m_evr$, quindi $m/L=e/(2m_e)$.`],
    ["D", r`Un cilindro di altezza $h$ è magnetizzato uniformemente con magnetizzazione $M$ parallela all'asse. La corrente di magnetizzazione totale sulla superficie laterale è:`,
      r`$i_m=Mh$`, [r`$i_m=M/h$`, r`$i_m=\mu_0Mh$`, r`$i_m=0$`],
      r`$\oint\vec M\cdot d\vec s=\int M\,dz=Mh=i_m$, ovvero $j_{s,m}=M$ in $\text{A/m}$.`],
    ["D", r`Un campione in un solenoide indefinito ha $B=B_0+\chi_mB_0$. Il secondo termine è interpretabile come:`,
      r`campo generato dalle correnti amperiane di magnetizzazione`, [r`campo generato dalle correnti di conduzione`, r`campo magnetizzante $H$`, r`campo del vuoto $B_0$`],
      r`$B_0=\mu_0ni$ è dovuto alle correnti di conduzione; $\chi_mB_0=\mu_0M$ è il contributo della materia magnetizzata.`],
    ["D", r`In un ferromagnete a $H=0$ la magnetizzazione è $M_r\neq0$. Quanto vale in quel punto $B$?`,
      r`$B=\mu_0M_r$`, [r`$B=0$`, r`$B=\mu_0(H_c+M_r)$`, r`$B=M_r/\mu_0$`],
      r`$B=\mu_0(H+M)$ con $H=0$ dà $B=\mu_0M_r$: il materiale mantiene un campo anche senza correnti di conduzione.`],
    ["D", r`In un ferromagnete con magnetizzazione residua positiva si applica un campo opposto fino ad annullare $M$ (cioè $H=-H_c$). In quel punto $B$ vale:`,
      r`$B=\mu_0H$ con $H=-H_c$, quindi $B=-\mu_0H_c$`, [r`$B=0$ sempre`, r`$B=\mu_0M_r$`, r`$B=+\mu_0H_c$`],
      r`Con $M=0$, $B=\mu_0(H+M)=\mu_0H=-\mu_0H_c$: è un campo di verso opposto a quello residuo.`],
    /* ======================= GENERATORI ======================= */
    () => { // B in solenoide pieno
      const m0 = 4e-7 * Math.PI, n = G.pick([500, 800, 1000, 1500, 2000]), i = G.pick([0.1, 0.2, 0.3, 0.5, 0.8, 1]), km = G.pick([20, 50, 100, 200, 500]);
      const B0 = m0 * n * i, B = km * B0;
      const m = G.mc(B, [B0, B * km, B0 / km], x => "$" + G.u(x * 1e3, r`\text{mT}`) + "$");
      return ["M", r`Un solenoide indefinito con $n=${G.n(n)}\ \text{spire/m}$ percorso da $i=${G.n(i)}\ \text{A}$ è riempito con un materiale lineare di permeabilità relativa $k_m=${G.n(km)}$. Il campo $B$ all'interno vale:`,
        m.good, m.bad, r`$B=k_m\mu_0ni=${G.n(km)}\cdot4\pi\cdot10^{-7}\cdot${G.n(n)}\cdot${G.n(i)}\approx${G.n(B * 1e3)}\ \text{mT}$.`];
    },
    () => { // B da B0 e km
      const B0 = G.pick([1, 2, 3, 4, 5]), km = G.pick([5, 10, 20, 40, 80]);
      const B = km * B0;
      const m = G.mc(B, [(km - 1) * B0, B0 / km, B0 * (km + 1)], x => "$" + G.u(x, r`\text{mT}`) + "$");
      return ["M", r`Un solenoide vuoto produce un campo $B_0=${G.n(B0)}\ \text{mT}$. Riempito con un materiale di $k_m=${G.n(km)}$ (stessa corrente) il campo diventa:`,
        m.good, m.bad, r`$B=k_mB_0=${G.n(km)}\cdot${G.n(B0)}\ \text{mT}=${G.n(B)}\ \text{mT}$. Attenzione: $(k_m-1)B_0=\chi_mB_0$ è solo la variazione $\Delta B$.`];
    },
    () => { // km da B e B0
      const B0 = G.pick([0.5, 1, 2, 4]), km = G.int(4, 60), B = km * B0;
      const m = G.mc(km, [1 / km, km - 1, km + 1], x => "$" + G.n(x) + "$");
      return ["F", r`Un solenoide vuoto produce $B_0=${G.n(B0)}\ \text{mT}$; riempito con un materiale (stessa corrente) misura $B=${G.n(B)}\ \text{mT}$. La permeabilità relativa $k_m$ è:`,
        m.good, m.bad, r`$k_m=B/B_0=${G.n(B)}/${G.n(B0)}=${G.n(km)}$.`];
    },
    () => { // chi da km
      const km = G.pick([15, 30, 80, 250, 600]);
      const m = G.mc(km - 1, [km, km + 1, 1 - km, 1 / km], x => "$" + G.n(x) + "$");
      return ["F", r`Un materiale ferromagnetico ha permeabilità relativa $k_m=${G.n(km)}$. La sua suscettività magnetica $\chi_m$ vale:`,
        m.good, m.bad, r`$\chi_m=k_m-1=${G.n(km)}-1=${G.n(km - 1)}$.`];
    },
    () => { // km da chi diamagnetico
      const a = G.int(1, 9), chi = -a * 1e-5;
      const m = G.mc(1 + chi, [1 - chi, chi, -chi, 1 + 2 * chi], x => "$" + G.n(x, 7) + "$");
      return ["M", r`Una sostanza diamagnetica ha suscettività $\chi_m=${G.n(chi)}$. La sua permeabilità relativa $k_m$ vale:`,
        m.good, m.bad, r`$k_m=1+\chi_m=1-${G.n(a * 1e-5)}=${G.n(1 + chi, 7)}$, appena minore di $1$ (sostanza diamagnetica).`];
    },
    () => { // DeltaB da chi
      const B0 = G.pick([0.5, 1, 2]), chi = G.pick([2, 3, 5, 8]) * 1e-5;
      const dB = chi * B0 * 1e6;
      const m = G.mc(dB, [dB * 10, dB / 10, dB * 100], x => "$" + G.u(x, r`\mu\text{T}`) + "$");
      return ["M", r`Un solenoide vuoto produce $B_0=${G.n(B0)}\ \text{T}$. Riempito con un materiale paramagnetico di suscettività $\chi_m=${G.n(chi)}$, la variazione di campo $\Delta B=B-B_0$ vale:`,
        m.good, m.bad, r`$\Delta B=\chi_mB_0=${G.n(chi)}\cdot${G.n(B0)}\ \text{T}=${G.n(dB)}\ \mu\text{T}$.`];
    },
    () => { // Curie
      const T1 = G.pick([200, 300, 400]), T2 = G.pick([100, 150, 600, 800]), x1 = G.pick([2, 3, 4, 6]) * 1e-4;
      const x2 = x1 * T1 / T2;
      const m = G.mc(x2, [x1 * T2 / T1, x1 * (T1 / T2) ** 2, x1, x1 * (T2 - T1) / T1], x => "$" + G.n(x) + "$");
      return ["M", r`Un gas paramagnetico a $T_1=${G.n(T1)}\ \text{K}$ ha suscettività $\chi_m=${G.n(x1)}$. Nell'ipotesi che valga la legge di Curie ($\chi_m\propto\rho/T$), a parità di densità la suscettività a $T_2=${G.n(T2)}\ \text{K}$ vale:`,
        m.good, m.bad, r`$\chi_m\propto1/T$: $\chi_{m2}=\chi_{m1}T_1/T_2=${G.n(x1)}\cdot${G.n(T1)}/${G.n(T2)}=${G.n(x2)}$.`];
    },
    () => { // M = n m
      const mB = 9.27e-24, n = G.pick([2, 4, 6, 8]) * 1e28, k = G.pick([1, 2, 3]);
      const M = n * k * mB;
      const m = G.mc(M, [2 * M, M / 2, 10 * M, M / 10], x => "$" + G.u(x, r`\text{A/m}`) + "$");
      return ["D", r`Un campione ferromagnetico ha $n=${G.n(n)}\ \text{m}^{-3}$ atomi per unità di volume, ciascuno con momento magnetico $${G.n(k)}\,m_B$ allineato (con $m_B=9{,}27\cdot10^{-24}\ \text{A}\cdot\text{m}^2$). La magnetizzazione è:`,
        m.good, m.bad, r`$M=n\langle m\rangle=${G.n(n)}\cdot${G.n(k)}\cdot9{,}27\cdot10^{-24}\approx${G.n(M)}\ \text{A/m}$.`];
    },
    () => { // M = m/V
      const mt = G.pick([2, 5, 8, 12]), Vc = G.pick([1, 2, 4, 5]);
      const V = Vc * 1e-6, M = mt / V;
      const m = G.mc(M, [mt * V, mt / Vc, M / 1000, M * 1000], x => "$" + G.u(x, r`\text{A/m}`) + "$");
      return ["F", r`Un magnete uniformemente magnetizzato ha momento magnetico totale $m=${G.n(mt)}\ \text{A}\cdot\text{m}^2$ e volume $V=${G.n(Vc)}\ \text{cm}^3$. Il modulo della magnetizzazione è:`,
        m.good, m.bad, r`$M=m/V=${G.n(mt)}/(${G.n(Vc)}\cdot10^{-6}\ \text{m}^3)=${G.n(M)}\ \text{A/m}$. Attenzione alla conversione $1\ \text{cm}^3=10^{-6}\ \text{m}^3$.`];
    },
    () => { // im = M h
      const M = G.pick([1, 2, 3, 5]) * 1e5, hc = G.pick([2, 4, 5, 10]);
      const im = M * hc / 100;
      const m = G.mc(im, [M / (hc / 100), im * 100, im / 100, im * 2 * Math.PI], x => "$" + G.u(x, r`\text{A}`) + "$");
      return ["F", r`Un cilindro di altezza $h=${G.n(hc)}\ \text{cm}$ è magnetizzato uniformemente, con $M=${G.n(M)}\ \text{A/m}$ parallela all'asse. La corrente di magnetizzazione totale sulla superficie laterale è:`,
        m.good, m.bad, r`$i_m=Mh=${G.n(M)}\cdot${G.n(hc / 100)}\ \text{m}=${G.n(im)}\ \text{A}$.`];
    },
    () => { // M da im
      const im = G.pick([5, 10, 20, 40]) * 1e3, hc = G.pick([2, 4, 5, 8]);
      const M = im / (hc / 100);
      const m = G.mc(M, [im * hc / 100, im / hc, M * 100, im * hc], x => "$" + G.u(x, r`\text{A/m}`) + "$");
      return ["M", r`La superficie laterale di un cilindro alto $h=${G.n(hc)}\ \text{cm}$, magnetizzato uniformemente lungo l'asse, è percorsa da una corrente di magnetizzazione totale $i_m=${G.n(im)}\ \text{A}$. La magnetizzazione vale:`,
        m.good, m.bad, r`$i_m=Mh\Rightarrow M=i_m/h=${G.n(im)}/${G.n(hc / 100)}=${G.n(M)}\ \text{A/m}$ (è anche la densità superficiale di corrente $j_{s,m}$).`];
    },
    () => { // H = n i
      const n = G.pick([500, 1000, 2000, 4000]), i = G.pick([0.5, 1, 2, 3, 5]), km = G.pick([20, 40, 50, 80, 150]);
      const H = n * i;
      const m = G.mc(H, [km * H, H / km, (km - 1) * H], x => "$" + G.u(x, r`\text{A/m}`) + "$");
      return ["F", r`Un solenoide indefinito con $n=${G.n(n)}\ \text{spire/m}$ è percorso da $i=${G.n(i)}\ \text{A}$ e riempito con un materiale di $k_m=${G.n(km)}$. Il campo magnetizzante $H$ al suo interno vale:`,
        m.good, m.bad, r`$H$ dipende solo dalle correnti di conduzione: $H=ni=${G.n(n)}\cdot${G.n(i)}=${G.n(H)}\ \text{A/m}$, qualunque sia $k_m$.`];
    },
    () => { // M = chi H
      const n = G.pick([1000, 2000, 4000]), i = G.int(1, 5), chi = G.pick([1, 2, 3, 5]) * 1e-4;
      const H = n * i, M = chi * H;
      const m = G.mc(M, [H * (1 + chi), H / chi, chi * n, chi * i], x => "$" + G.u(x, r`\text{A/m}`) + "$");
      return ["M", r`Un solenoide indefinito con $n=${G.n(n)}\ \text{spire/m}$, percorso da $i=${G.n(i)}\ \text{A}$, è riempito con un materiale paramagnetico di suscettività $\chi_m=${G.n(chi)}$. La magnetizzazione del materiale è:`,
        m.good, m.bad, r`$H=ni=${G.n(H)}\ \text{A/m}$, quindi $M=\chi_mH=${G.n(chi)}\cdot${G.n(H)}=${G.n(M)}\ \text{A/m}$.`];
    },
    () => { // B = mu0 (H+M)
      const m0 = 4e-7 * Math.PI, H = G.pick([2e4, 5e4, 1e5]), M = G.pick([3e5, 5e5, 8e5]);
      const B = m0 * (H + M);
      const m = G.mc(B, [m0 * M, m0 * H, m0 * (M - H)], x => "$" + G.u(x, r`\text{T}`) + "$");
      return ["M", r`In un punto di un materiale ferromagnetico si ha $H=${G.n(H)}\ \text{A/m}$ e $M=${G.n(M)}\ \text{A/m}$ (paralleli e concordi). Il campo $B$ vale:`,
        m.good, m.bad, r`$B=\mu_0(H+M)=4\pi\cdot10^{-7}\cdot(${G.n(H)}+${G.n(M)})\approx${G.n(B)}\ \text{T}$.`];
    },
    () => { // M da B e H
      const m0 = 4e-7 * Math.PI, B = G.pick([0.5, 1, 1.5]), H = G.pick([20000, 50000, 100000]);
      const M = B / m0 - H;
      const m = G.mc(M, [B / m0 + H, B / m0, B / m0 - 2 * H], x => "$" + G.u(x, r`\text{A/m}`) + "$");
      return ["D", r`In un ferromagnete si misura $B=${G.n(B)}\ \text{T}$ in un punto in cui $H=${G.n(H)}\ \text{A/m}$ (paralleli e concordi). La magnetizzazione $M$ vale:`,
        m.good, m.bad, r`Da $\vec B=\mu_0(\vec H+\vec M)$: $M=B/\mu_0-H=${G.n(B)}/(4\pi\cdot10^{-7})-${G.n(H)}\approx${G.n(M)}\ \text{A/m}$.`];
    },
    () => { // toroide
      const m0 = 4e-7 * Math.PI, N = G.pick([200, 400, 500]), i = G.pick([0.2, 0.5, 1]), rc = G.pick([6, 8, 10, 12, 15]), km = G.pick([100, 200, 300, 500]);
      const r_ = rc / 100, H = N * i / (2 * Math.PI * r_), B = m0 * km * H;
      const m = G.mc(B, [m0 * H, m0 * km * N * i / r_, m0 * km * N * i * 2 * Math.PI * r_], x => "$" + G.u(x * 1e3, r`\text{mT}`) + "$");
      return ["M", r`Un toroide di raggio medio $r=${G.n(rc)}\ \text{cm}$ ha $N=${G.n(N)}$ spire percorse da $i=${G.n(i)}\ \text{A}$ ed è riempito con un materiale di $k_m=${G.n(km)}$. Il campo $B$ lungo la circonferenza media vale:`,
        m.good, m.bad, r`$\oint\vec H\cdot d\vec s=Ni\Rightarrow H=\dfrac{Ni}{2\pi r}=${G.n(H)}\ \text{A/m}$; $B=\mu_0k_mH\approx${G.n(B * 1e3)}\ \text{mT}$.`];
    },
    () => { // B = mu H
      const m0 = 4e-7 * Math.PI, H = G.pick([100, 200, 400, 800]), km = G.pick([100, 200, 500, 1000]);
      const B = m0 * km * H;
      const m = G.mc(B, [m0 * H, km * H, m0 * H / km], x => "$" + G.u(x * 1e3, r`\text{mT}`) + "$");
      return ["F", r`In un materiale lineare con $k_m=${G.n(km)}$ il campo magnetizzante vale $H=${G.n(H)}\ \text{A/m}$. Il campo $B$ è:`,
        m.good, m.bad, r`$B=\mu H=\mu_0k_mH=4\pi\cdot10^{-7}\cdot${G.n(km)}\cdot${G.n(H)}\approx${G.n(B * 1e3)}\ \text{mT}$.`];
    },
    () => { // chi da M e H
      const H = G.pick([5000, 10000, 20000]), chi = G.pick([1, 2, 3, 5]) * 1e-4;
      const M = chi * H, m0 = 4e-7 * Math.PI;
      const m = G.mc(chi, [H / M, 1 + chi, M / (m0 * H)], x => "$" + G.n(x) + "$");
      return ["M", r`Un campione paramagnetico, in un campo magnetizzante $H=${G.n(H)}\ \text{A/m}$, acquista una magnetizzazione $M=${G.n(M)}\ \text{A/m}$. La suscettività vale:`,
        m.good, m.bad, r`$M=\chi_mH\Rightarrow\chi_m=M/H=${G.n(M)}/${G.n(H)}=${G.n(chi)}$.`];
    },
    () => { // rifrazione: theta2
      const deg = Math.PI / 180, km1 = G.pick([1, 2, 4]), q = G.pick([2, 3, 5, 8]), t1 = G.pick([10, 20, 30, 40]);
      const km2 = km1 * q, t2 = Math.atan(q * Math.tan(t1 * deg)) / deg;
      const fmt = x => "$" + G.n(x) + "^\\circ$";
      const m = G.mc(t2, [Math.atan(Math.tan(t1 * deg) / q) / deg, t1 * q, 90 - t2], fmt);
      return ["M", r`Una linea di $\vec B$ passa da un mezzo con $k_{m1}=${G.n(km1)}$ a un mezzo con $k_{m2}=${G.n(km2)}$ e forma nel primo un angolo $\theta_1=${G.n(t1)}^\circ$ con la normale all'interfaccia. L'angolo $\theta_2$ nel secondo mezzo è circa:`,
        m.good, m.bad, r`$\tan\theta_2=\dfrac{k_{m2}}{k_{m1}}\tan\theta_1=${G.n(q)}\cdot\tan${G.n(t1)}^\circ\approx${G.n(q * Math.tan(t1 * deg))}$, quindi $\theta_2\approx${G.n(t2)}^\circ$ (le linee si avvicinano alla superficie nel mezzo più permeabile).`];
    },
    () => { // rifrazione: km2 da angoli
      const deg = Math.PI / 180, km1 = G.pick([100, 200, 500]), t1 = G.pick([20, 30, 45]), t2 = G.pick([60, 70, 75, 80]);
      const km2 = km1 * Math.tan(t2 * deg) / Math.tan(t1 * deg);
      const m = G.mc(km2, [km1 * Math.tan(t1 * deg) / Math.tan(t2 * deg), km1 * t2 / t1, km1 * Math.sin(t2 * deg) / Math.sin(t1 * deg)], x => "$" + G.n(x) + "$");
      return ["D", r`Una linea di $\vec B$ attraversa l'interfaccia tra due materiali. Nel primo ($k_{m1}=${G.n(km1)}$) forma un angolo $\theta_1=${G.n(t1)}^\circ$ con la normale, nel secondo $\theta_2=${G.n(t2)}^\circ$. La permeabilità relativa del secondo materiale è circa:`,
        m.good, m.bad, r`$\dfrac{\tan\theta_1}{\tan\theta_2}=\dfrac{k_{m1}}{k_{m2}}\Rightarrow k_{m2}=k_{m1}\dfrac{\tan${G.n(t2)}^\circ}{\tan${G.n(t1)}^\circ}\approx${G.n(km2)}$.`];
    },
    () => { // B normale
      const deg = Math.PI / 180, B = G.pick([0.4, 0.6, 0.8, 1.2]), t = G.pick([20, 30, 35, 50, 60]);
      const Bn = B * Math.cos(t * deg);
      const m = G.mc(Bn, [B * Math.sin(t * deg), B * Math.tan(t * deg), B / Math.cos(t * deg)], x => "$" + G.u(x, r`\text{T}`) + "$");
      return ["F", r`Nel mezzo 1 il campo ha modulo $B_1=${G.n(B)}\ \text{T}$ e forma un angolo $\theta_1=${G.n(t)}^\circ$ con la normale all'interfaccia con il mezzo 2. La componente normale del campo nel mezzo 2 vale:`,
        m.good, m.bad, r`La componente normale si conserva: $B_{2n}=B_{1n}=B_1\cos\theta_1=${G.n(B)}\cdot\cos${G.n(t)}^\circ\approx${G.n(Bn)}\ \text{T}$.`];
    },
    () => { // modulo B2 da aria a mezzo
      const deg = Math.PI / 180, B = G.pick([0.1, 0.2, 0.3]), k = G.pick([2, 4, 10]), t = G.pick([20, 30, 60, 70]);
      const Bn = B * Math.cos(t * deg), Bt = B * Math.sin(t * deg), B2 = Math.hypot(Bn, k * Bt);
      const m = G.mc(B2, [B, k * B, Math.hypot(Bn, Bt / k), Bn + k * Bt], x => "$" + G.u(x * 1e3, r`\text{mT}`) + "$");
      return ["D", r`Nell'aria ($k_m\approx1$) il campo ha modulo $B_1=${G.n(B * 1e3)}\ \text{mT}$ e forma un angolo $\theta_1=${G.n(t)}^\circ$ con la normale alla superficie di un materiale con $k_m=${G.n(k)}$. Il modulo del campo $B_2$ nel materiale è circa:`,
        m.good, m.bad, r`$B_{2n}=B_1\cos\theta_1=${G.n(Bn * 1e3)}\ \text{mT}$; $H_t$ si conserva e $B=\mu H$, quindi $B_{2t}=k_mB_{1t}=${G.n(k * Bt * 1e3)}\ \text{mT}$. Allora $B_2=\sqrt{B_{2n}^2+B_{2t}^2}\approx${G.n(B2 * 1e3)}\ \text{mT}$.`];
    },
    () => { // momento orbitale L = k hbar
      const mB = 9.27e-24, k = G.pick([1, 2, 3]);
      const mm = k * mB;
      const m = G.mc(mm, [2 * mm, mm / 2, mm / (2 * Math.PI)], x => "$" + G.u(x, r`\text{A}\cdot\text{m}^2`) + "$");
      return ["F", r`Un elettrone ha momento angolare orbitale di modulo $L=${G.n(k)}\hbar$. Il modulo del suo momento magnetico orbitale è:`,
        m.good, m.bad, r`$m=\dfrac{e}{2m_e}L=${G.n(k)}\,\dfrac{e\hbar}{2m_e}=${G.n(k)}\,m_B\approx${G.n(mm)}\ \text{A}\cdot\text{m}^2$.`];
    },
    () => { // m = e v r /2
      const e = 1.602e-19, v = G.pick([1, 1.5, 2, 2.2]) * 1e6, r_ = G.pick([0.5, 1, 2]) * 1e-10;
      const mm = e * v * r_ / 2;
      const m = G.mc(mm, [e * v * r_, 2 * e * v * r_, e * v * r_ / 4], x => "$" + G.u(x, r`\text{A}\cdot\text{m}^2`) + "$");
      return ["M", r`Nel modello di Bohr un elettrone percorre un'orbita circolare di raggio $r=${G.n(r_)}\ \text{m}$ con velocità $v=${G.n(v)}\ \text{m/s}$. Il modulo del momento magnetico orbitale $m=i\pi r^2$ vale (con $e=1{,}602\cdot10^{-19}\ \text{C}$):`,
        m.good, m.bad, r`$i=e/T=\dfrac{ev}{2\pi r}$, quindi $m=i\pi r^2=\dfrac{evr}{2}=${G.n(mm)}\ \text{A}\cdot\text{m}^2$.`];
    },
    () => { // corrente orbitale
      const e = 1.602e-19, v = G.pick([1, 1.5, 2, 2.5]) * 1e6, r_ = G.pick([0.5, 1, 2]) * 1e-10;
      const i = e * v / (2 * Math.PI * r_);
      const m = G.mc(i, [e * v / r_, e * v / (Math.PI * r_), 2 * Math.PI * e * v / r_], x => "$" + G.u(x * 1e3, r`\text{mA}`) + "$");
      return ["M", r`Un elettrone ($e=1{,}602\cdot10^{-19}\ \text{C}$) percorre un'orbita circolare di raggio $r=${G.n(r_)}\ \text{m}$ con velocità $v=${G.n(v)}\ \text{m/s}$. L'intensità della corrente equivalente è:`,
        m.good, m.bad, r`$i=\dfrac{e}{T}=\dfrac{ev}{2\pi r}=\dfrac{1{,}602\cdot10^{-19}\cdot${G.n(v)}}{2\pi\cdot${G.n(r_)}}\approx${G.n(i * 1e3)}\ \text{mA}$.`];
    },
    () => { // omega_L
      const e = 1.602e-19, me = 9.109e-31, B = G.pick([0.5, 1, 2, 5]);
      const w = e * B / (2 * me);
      const m = G.mc(w, [2 * w, w / (2 * Math.PI), 2 * Math.PI * w, w / 2], x => "$" + G.u(x, r`\text{rad/s}`) + "$");
      return ["M", r`Un atomo è immerso in un campo magnetico $B=${G.n(B)}\ \text{T}$. La frequenza angolare di precessione di Larmor dell'elettrone ($e=1{,}602\cdot10^{-19}\ \text{C}$, $m_e=9{,}109\cdot10^{-31}\ \text{kg}$) è:`,
        m.good, m.bad, r`$\omega_L=\dfrac{eB}{2m_e}=\dfrac{1{,}602\cdot10^{-19}\cdot${G.n(B)}}{2\cdot9{,}109\cdot10^{-31}}\approx${G.n(w)}\ \text{rad/s}$.`];
    },
    () => { // f_L
      const e = 1.602e-19, me = 9.109e-31, B = G.pick([0.5, 1, 2, 5]);
      const f = e * B / (4 * Math.PI * me);
      const m = G.mc(f, [2 * Math.PI * f, f / (2 * Math.PI), 2 * f], x => "$" + G.u(x * 1e-9, r`\text{GHz}`) + "$");
      return ["D", r`Un atomo è in un campo $B=${G.n(B)}\ \text{T}$. La frequenza (non angolare) di Larmor $f_L=\omega_L/2\pi$ dell'elettrone è circa ($e=1{,}602\cdot10^{-19}\ \text{C}$, $m_e=9{,}109\cdot10^{-31}\ \text{kg}$):`,
        m.good, m.bad, r`$\omega_L=\dfrac{eB}{2m_e}$ e $f_L=\dfrac{\omega_L}{2\pi}=\dfrac{eB}{4\pi m_e}\approx${G.n(f * 1e-9)}\ \text{GHz}$.`];
    },
    () => { // rapporto omega_L
      let B1, B2;
      do { B1 = G.pick([0.5, 1, 2]); B2 = G.pick([3, 4, 5, 6]); } while (false);
      const q = B2 / B1;
      const m = G.mc(q, [B1 / B2, q * q, B2 - B1, B1 * B2], x => "$" + G.n(x) + "$");
      return ["F", r`Il campo magnetico applicato a un atomo passa da $B_1=${G.n(B1)}\ \text{T}$ a $B_2=${G.n(B2)}\ \text{T}$. Di quale fattore cambia la frequenza di precessione di Larmor?`,
        m.good, m.bad, r`$\omega_L=eB/(2m_e)\propto B$: il rapporto è $B_2/B_1=${G.n(B2)}/${G.n(B1)}=${G.n(q)}$.`];
    },
    () => { // momento meccanico
      const mB = 9.27e-24, k = G.pick([1, 2, 3]), B = G.pick([0.5, 1, 2]), a = G.pick([20, 30, 40, 60, 70]);
      const deg = Math.PI / 180, mm = k * mB, M = mm * B * Math.sin(a * deg);
      const m = G.mc(M, [mm * B * Math.cos(a * deg), mm * B, mm * B * Math.tan(a * deg)], x => "$" + G.u(x, r`\text{N}\cdot\text{m}`) + "$");
      return ["M", r`Un momento magnetico di modulo $m=${G.n(k)}\,m_B$ ($m_B=9{,}27\cdot10^{-24}\ \text{A}\cdot\text{m}^2$) forma un angolo $${G.n(a)}^\circ$ con un campo $B=${G.n(B)}\ \text{T}$. Il modulo del momento meccanico $\vec M=\vec m\times\vec B$ è:`,
        m.good, m.bad, r`$M=mB\sin\alpha=${G.n(k)}\cdot9{,}27\cdot10^{-24}\cdot${G.n(B)}\cdot\sin${G.n(a)}^\circ\approx${G.n(M)}\ \text{N}\cdot\text{m}$.`];
    },
    () => { // H0 nel traferro
      const m0 = 4e-7 * Math.PI, B = G.pick([0.2, 0.5, 0.8, 1, 1.2]);
      const H0 = B / m0;
      const m = G.mc(H0, [m0 * B, B, B / (2 * m0), 2 * B / m0], x => "$" + G.u(x, r`\text{A/m}`) + "$");
      return ["F", r`In un elettromagnete con traferro il campo nel ferro ha modulo $B=${G.n(B)}\ \text{T}$. Il campo magnetizzante $H_0$ nel traferro (aria, $\mu\approx\mu_0$) vale:`,
        m.good, m.bad, r`La componente normale di $B$ si conserva, quindi nel traferro $B=\mu_0H_0\Rightarrow H_0=B/\mu_0=${G.n(B)}/(4\pi\cdot10^{-7})\approx${G.n(H0)}\ \text{A/m}$.`];
    },
    () => { // N i con traferro
      const m0 = 4e-7 * Math.PI, B = G.pick([0.6, 0.8, 1, 1.2]), H = G.pick([300, 500, 800, 1200]), s = G.pick([0.4, 0.5, 0.6]), hm = G.pick([1, 2, 3]), h = hm * 1e-3;
      const gap = B * h / m0, iron = H * (s - h), Ni = gap + iron;
      const m = G.mc(Ni, [gap, iron, (s - h) * (H + B / m0)], x => "$" + G.u(x, r`\text{A}`) + "$");
      return ["D", r`Un elettromagnete ha lunghezza media totale $s=${G.n(s)}\ \text{m}$ (traferro compreso) e traferro $h=${G.n(hm)}\ \text{mm}$. Nel ferro $B=${G.n(B)}\ \text{T}$ e $H=${G.n(H)}\ \text{A/m}$. La forza magnetomotrice $Ni$ necessaria è circa:`,
        m.good, m.bad, r`$Ni=H(s-h)+H_0h$ con $H_0=B/\mu_0$: $${G.n(H)}\cdot${G.n(s - h)}+\dfrac{${G.n(B)}}{4\pi\cdot10^{-7}}\cdot${G.n(h)}\approx${G.n(iron)}+${G.n(gap)}\approx${G.n(Ni)}\ \text{A}$.`];
    },
    () => { // H nel magnete permanente
      const m0 = 4e-7 * Math.PI, B = G.pick([0.4, 0.6, 0.8]), hm = G.pick([2, 5, 10]), s = G.pick([0.1, 0.15]), h = hm * 1e-3;
      const Hm = -B * h / (m0 * (s - h));
      const m = G.mc(Hm, [-Hm, -B / m0, B * h / (m0 * s) * -1, -B * (s - h) / (m0 * h)], x => "$" + G.u(x, r`\text{A/m}`) + "$");
      return ["D", r`Un magnete permanente (nessuna corrente, $Ni=0$) ha lunghezza media totale $s=${G.n(s)}\ \text{m}$ e un traferro $h=${G.n(hm)}\ \text{mm}$. Se nel traferro $B=${G.n(B)}\ \text{T}$, il campo $H$ nel ferro (componente lungo $\vec B$) vale circa:`,
        m.good, m.bad, r`Da $H(s-h)+H_0h=0$ con $H_0=B/\mu_0$: $H=-\dfrac{Bh}{\mu_0(s-h)}\approx${G.n(Hm)}\ \text{A/m}$. Il segno negativo indica che $H$ è opposto a $B$ nel ferro.`];
    },
    () => { // superconduttore
      const H = G.pick([1, 2, 5, 10]) * 1e3, m0 = 4e-7 * Math.PI;
      const m = G.mc(-H, [H, 0, -m0 * H], x => "$" + G.u(x, r`\text{A/m}`) + "$");
      return ["M", r`Un superconduttore ($\chi_m=-1$) è immerso in un campo magnetizzante $H=${G.n(H)}\ \text{A/m}$. La magnetizzazione al suo interno è:`,
        m.good, m.bad, r`$M=\chi_mH=-H=-${G.n(H)}\ \text{A/m}$, cosicché $B=\mu_0(H+M)=0$ (effetto Meissner).`];
    },
    () => { // circuitazione di H
      const N = G.pick([50, 100, 200, 500]), i = G.pick([0.5, 1, 2, 4]), km = G.pick([200, 500, 1000]);
      const v = N * i, m0 = 4e-7 * Math.PI;
      const m = G.mc(v, [km * v, v / km, m0 * v], x => "$" + G.u(x, r`\text{A}`) + "$");
      return ["F", r`Una linea chiusa concatena $N=${G.n(N)}$ spire percorse da $i=${G.n(i)}\ \text{A}$ che passano in un materiale con $k_m=${G.n(km)}$. La circuitazione $\oint\vec H\cdot d\vec s$ lungo la linea vale:`,
        m.good, m.bad, r`$\oint\vec H\cdot d\vec s$ è uguale alla somma delle correnti di conduzione concatenate: $Ni=${G.n(N)}\cdot${G.n(i)}=${G.n(v)}\ \text{A}$, indipendentemente da $k_m$.`];
    },
    () => { // filo in mezzo
      const i = G.pick([5, 10, 20, 50]), rc = G.pick([1, 2, 5]), k = G.pick([2, 5, 10, 50]);
      const B0 = 2e-7 * i / (rc / 100), B = k * B0;
      const m = G.mc(B, [B0, 2 * B, B / 2, Math.PI * B], x => "$" + G.u(x * 1e3, r`\text{mT}`) + "$");
      return ["M", r`Un filo rettilineo indefinito percorso da $i=${G.n(i)}\ \text{A}$ è immerso in un mezzo omogeneo con $k_m=${G.n(k)}$. Il campo $B$ a distanza $r=${G.n(rc)}\ \text{cm}$ dal filo vale:`,
        m.good, m.bad, r`$H=\dfrac{i}{2\pi r}$ e $B=\mu H=k_m\mu_0\dfrac{i}{2\pi r}=${G.n(k)}\cdot2\cdot10^{-7}\cdot\dfrac{${G.n(i)}}{${G.n(rc / 100)}}\approx${G.n(B * 1e3)}\ \text{mT}$.`];
    },
    () => { // corrente amperiana chi i
      const i = G.pick([2, 5, 10, 20]), chi = G.pick([1, 2, 5]) * 1e-3;
      const v = chi * i;
      const m = G.mc(v, [i / chi, i * (1 + chi), chi / i], x => "$" + G.u(x, r`\text{A}`) + "$");
      return ["M", r`Le spire di un solenoide sono percorse da $i=${G.n(i)}\ \text{A}$ e il solenoide è riempito con un materiale paramagnetico di suscettività $\chi_m=${G.n(chi)}$. La corrente di magnetizzazione equivalente per spira (corrente amperiana superficiale) è:`,
        m.good, m.bad, r`$B=B_0+\chi_mB_0=\mu_0n\,i+\mu_0n(\chi_mi)$: la corrente amperiana vale $\chi_mi=${G.n(chi)}\cdot${G.n(i)}=${G.n(v)}\ \text{A}$.`];
    },
    () => { // DeltaB da km
      const B0 = G.pick([1, 2, 3, 5]), km = G.pick([20, 50, 100]);
      const dB = (km - 1) * B0;
      const m = G.mc(dB, [km * B0, B0 / km, (km + 1) * B0], x => "$" + G.u(x, r`\text{mT}`) + "$");
      return ["M", r`Un solenoide vuoto produce $B_0=${G.n(B0)}\ \text{mT}$; riempito con un materiale con $k_m=${G.n(km)}$ (stessa corrente) il campo varia di $\Delta B=B-B_0$ pari a:`,
        m.good, m.bad, r`$\Delta B=(k_m-1)B_0=\chi_mB_0=${G.n(km - 1)}\cdot${G.n(B0)}\ \text{mT}=${G.n(dB)}\ \text{mT}$.`];
    },
    () => { // B residuo
      const m0 = 4e-7 * Math.PI, Mr = G.pick([3, 5, 8, 10]) * 1e5;
      const B = m0 * Mr;
      const m = G.mc(B, [Mr / m0, 2 * B, B / 2], x => "$" + G.u(x, r`\text{T}`) + "$");
      return ["M", r`Un ferromagnete duro, riportato a $H=0$ dopo la saturazione, ha magnetizzazione residua $M_r=${G.n(Mr)}\ \text{A/m}$. Il campo $B$ nel materiale in quel punto vale:`,
        m.good, m.bad, r`$B=\mu_0(H+M)=\mu_0M_r=4\pi\cdot10^{-7}\cdot${G.n(Mr)}\approx${G.n(B)}\ \text{T}$.`];
    },
    () => { // B a -Hc
      const m0 = 4e-7 * Math.PI, Hc = G.pick([5e4, 1e5, 2e5]);
      const B = -m0 * Hc;
      const m = G.mc(B, [m0 * Hc, 0, -Hc / m0], x => "$" + G.u(x * 1e3, r`\text{mT}`) + "$");
      return ["M", r`Un ferromagnete è stato portato a magnetizzazione residua positiva e viene poi sottoposto a un campo opposto $H=-H_c$ con $H_c=${G.n(Hc)}\ \text{A/m}$, per cui la magnetizzazione si annulla. In quel punto $B$ vale:`,
        m.good, m.bad, r`$M=0\Rightarrow B=\mu_0(H+M)=\mu_0H=-4\pi\cdot10^{-7}\cdot${G.n(Hc)}\approx${G.n(B * 1e3)}\ \text{mT}$.`];
    },
    () => { // Curie rapporto
      const a = G.pick([2, 3, 4, 6]); let b;
      do { b = G.pick([2, 3, 5, 8]); } while (b === a);
      const q = a / b;
      const m = G.mc(q, [b / a, a * b, a / (b * b), a * b * b], x => "$" + G.n(x) + "$");
      return ["M", r`Per un gas paramagnetico vale $\chi_m=c\,\rho/T$. Se la densità $\rho$ viene moltiplicata per $${G.n(a)}$ e la temperatura assoluta $T$ per $${G.n(b)}$, la suscettività viene moltiplicata per:`,
        m.good, m.bad, r`$\chi_m\propto\rho/T$: il fattore è $${G.n(a)}/${G.n(b)}=${G.n(q)}$.`];
    },
    () => { // omega_L / frequenza orbitale? confronto con  orbitale: spin moment proiezione
      const mB = 9.27e-24, k = G.pick([2, 3, 4, 5]); // k elettroni spaiati
      const mm = k * mB;
      const m = G.mc(mm, [2 * mm, mm / 2, mm * 1e3], x => "$" + G.u(x, r`\text{A}\cdot\text{m}^2`) + "$");
      return ["M", r`Un atomo ha $${G.n(k)}$ elettroni con spin allineati e momento orbitale totale nullo. Poiché la proiezione del momento magnetico di spin di ciascuno è $m_B$ (con $m_B=9{,}27\cdot10^{-24}\ \text{A}\cdot\text{m}^2$), il momento magnetico totale dell'atomo vale:`,
        m.good, m.bad, r`$m=${G.n(k)}\,m_B=${G.n(k)}\cdot9{,}27\cdot10^{-24}\approx${G.n(mm)}\ \text{A}\cdot\text{m}^2$.`];
    },
  ]
});
