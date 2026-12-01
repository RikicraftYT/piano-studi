registerTopic("elettrostatica", {
    name: "Elettrostatica",
    blurb: "Coulomb, campo e potenziale, dipoli, Gauss, conduttori, condensatori, dielettrici",
    questions: [
      ["F", r`Due cariche puntiformi uguali $q$ poste a distanza $d$ si respingono con forza $F$. Se una delle due cariche raddoppia e la distanza raddoppia, la forza diventa:`,
        r`$F/2$`, [r`$F$`, r`$2F$`, r`$F/4$`],
        r`$F\propto q_1q_2/r^2$: il numeratore raddoppia, il denominatore quadruplica, quindi $F'=\dfrac{2}{4}F=\dfrac F2$.`],
      ["F", r`Raddoppiando la distanza tra due cariche puntiformi, il modulo della forza di Coulomb:`,
        r`diventa un quarto`, [r`raddoppia`, r`si dimezza`, r`diventa un ottavo`],
        r`La forza di Coulomb scala come $1/r^2$: se $r\to 2r$, allora $F\to F/4$.`],
      ["F", r`Quale enunciato esprime il principio di sovrapposizione per la forza elettrostatica?`,
        r`La forza totale su una carica è la somma vettoriale delle forze che ciascuna altra carica eserciterebbe da sola`,
        [r`La forza totale è la somma dei moduli delle singole forze`, r`La forza totale dipende solo dalla carica più vicina`, r`La forza totale è proporzionale alla somma delle cariche sorgenti, a prescindere dalle posizioni`],
        r`Le interazioni coulombiane sono lineari: $\vec F=\sum_i \vec F_i$, dove la somma è vettoriale.`],
      ["F", r`Quale delle seguenti è un'unità di misura corretta per il campo elettrico?`,
        r`$\text{V/m}$`, [r`$\text{V}\cdot\text{m}$`, r`$\text{C/m}^2$`, r`$\text{N}\cdot\text{m}$`],
        r`$\vec E=\vec F/q$ si misura in $\text{N/C}$, equivalente a $\text{V/m}$ perché $\vec E=-\nabla V$.`],
      ["M", r`Quale affermazione sul campo elettrostatico è corretta?`,
        r`È conservativo: $\oint \vec E\cdot d\vec s = 0$ e, per il teorema di Stokes, $\nabla\times\vec E=0$`,
        [r`La circuitazione di $\vec E$ lungo una linea chiusa è in generale non nulla e dipende dalla distanza dalle cariche`, r`È solenoidale, cioè $\nabla\cdot\vec E = 0$ in ogni punto dello spazio`, r`Il lavoro su una carica dipende dal percorso seguito tra due punti`],
        r`La forza di Coulomb è centrale, quindi conservativa: circuitazione e rotore sono nulli. La divergenza vale invece $\rho/\varepsilon_0$, non nulla dove c'è carica.`],
      ["M", r`Un campo elettrico compie il lavoro $W$ su una carica $q_0$ che si sposta dal punto $A$ al punto $B$. Quanto vale $W$?`,
        r`$q_0\,(V_A-V_B)$`, [r`$q_0\,(V_B-V_A)$`, r`$q_0\,(V_A+V_B)$`, r`$(V_A-V_B)/q_0$`],
        r`$W=\int_A^B q_0\vec E\cdot d\vec s=q_0(V_A-V_B)$: il campo compie lavoro positivo se la carica scende in potenziale.`],
      ["M", r`In una regione il potenziale è $V(x,y,z)=3x^2y$ (con $V$ in volt, coordinate in metri). Quanto vale il campo elettrico in $(1,\,2,\,0)$?`,
        r`$\vec E=(-12,\,-3,\,0)\ \text{V/m}$`, [r`$\vec E=(12,\,3,\,0)\ \text{V/m}$`, r`$\vec E=(-6,\,-3,\,0)\ \text{V/m}$`, r`$\vec E=(-3,\,-12,\,0)\ \text{V/m}$`],
        r`$\vec E=-\nabla V$: $E_x=-6xy=-12$, $E_y=-3x^2=-3$, $E_z=0$.`],
      ["M", r`Un filo rettilineo indefinito ha densità lineare di carica uniforme $\lambda$. A distanza $r$ dal filo il modulo del campo è:`,
        r`$\dfrac{\lambda}{2\pi\varepsilon_0 r}$`, [r`$\dfrac{\lambda}{4\pi\varepsilon_0 r^2}$`, r`$\dfrac{\lambda}{2\varepsilon_0}$`, r`$\dfrac{\lambda r}{2\pi\varepsilon_0}$`],
        r`Gauss su un cilindro di raggio $r$ e altezza $h$: $E\cdot 2\pi r h=\lambda h/\varepsilon_0$, da cui $E=\dfrac{\lambda}{2\pi\varepsilon_0 r}$ (radiale).`],
      ["M", r`Un piano indefinito è carico con densità superficiale uniforme $\sigma$. Il campo elettrico generato:`,
        r`è uniforme, perpendicolare al piano, di modulo $\sigma/(2\varepsilon_0)$ da entrambi i lati`,
        [r`ha modulo $\sigma/\varepsilon_0$ e decresce come $1/r$ allontanandosi`, r`decresce come $1/r^2$ allontanandosi dal piano`, r`è nullo ovunque fuori dal piano`],
        r`Gauss su un cilindretto a cavallo del piano: $2E\Sigma=\sigma\Sigma/\varepsilon_0$, quindi $E=\sigma/(2\varepsilon_0)$, indipendente dalla distanza.`],
      ["M", r`Sfera di raggio $R$ e carica totale $q$ distribuita uniformemente in volume. Nei punti interni ($r<R$) il campo vale:`,
        r`$E=\dfrac{q\,r}{4\pi\varepsilon_0R^3}$, cresce linearmente con $r$`,
        [r`$E=\dfrac{q}{4\pi\varepsilon_0R^2}$, costante`, r`$E=0$`, r`$E=\dfrac{q}{4\pi\varepsilon_0r^2}$`],
        r`La carica contenuta in una sfera di raggio $r<R$ è $q\,r^3/R^3$; Gauss dà $E\,4\pi r^2=\dfrac{q r^3}{R^3\varepsilon_0}$.`],
      ["M", r`Dentro un guscio sferico sottile uniformemente carico, il potenziale elettrostatico è:`,
        r`costante e uguale al valore sulla superficie`, [r`nullo`, r`crescente linearmente col raggio`, r`decrescente come $1/r$`],
        r`Dentro il guscio $\vec E=0$, quindi $V$ è costante e, per continuità, uguale a $\dfrac{q}{4\pi\varepsilon_0R}$.`],
      ["D", r`Una sfera di raggio $R$ è carica uniformemente in volume. Quanto vale il rapporto $V(0)/V(R)$ (con $V(\infty)=0$)?`,
        r`$3/2$`, [r`$1$`, r`$2$`, r`$3$`],
        r`All'interno $V(r)=\dfrac{q}{8\pi\varepsilon_0R}\left(3-\dfrac{r^2}{R^2}\right)$: $V(0)=\dfrac32\cdot\dfrac{q}{4\pi\varepsilon_0R}=\dfrac32V(R)$.`],
      ["M", r`A grande distanza $r$ da un dipolo elettrico, come scalano potenziale e modulo del campo?`,
        r`$V\propto 1/r^2$ e $E\propto 1/r^3$`, [r`$V\propto 1/r$ e $E\propto 1/r^2$`, r`$V\propto 1/r^3$ e $E\propto 1/r^4$`, r`$V\propto 1/r^2$ e $E\propto 1/r^2$`],
        r`$V=\dfrac{p\cos\theta}{4\pi\varepsilon_0r^2}$ e derivando si ottengono $E_r$, $E_\theta\propto 1/r^3$.`],
      ["M", r`Un sistema di cariche ha carica totale $Q=0$. Cosa si può dire del momento di dipolo $\vec p$?`,
        r`È intrinseco: non dipende dalla scelta del polo`, [r`Dipende dalla scelta del polo`, r`È necessariamente nullo, perché $Q=0$`, r`È indipendente dal polo solo se le cariche sono disposte in modo simmetrico`],
        r`Cambiando polo, $\vec p=Q\,\overrightarrow{OO'}+\vec p'$. Con $Q=0$ risulta $\vec p=\vec p'$, ma $\vec p$ non è nullo in generale.`],
      ["M", r`Un dipolo $\vec p$ è immerso in un campo uniforme $\vec E$. Quale affermazione è corretta?`,
        r`Equilibrio stabile per $\theta=0$, con $U_e=-pE$; per $\theta=\pi$ l'equilibrio è instabile`,
        [r`Equilibrio stabile per $\theta=\pi$, dove $U_e=+pE$`, r`Sul dipolo agisce una forza risultante non nulla`, r`Il momento meccanico è massimo quando $\vec p\parallel\vec E$`],
        r`$U_e=-\vec p\cdot\vec E$ è minima a $\theta=0$ e massima a $\theta=\pi$. Il momento $\vec p\times\vec E$ è nullo per vettori paralleli; in campo uniforme la forza risultante è nulla.`],
      ["M", r`Un dipolo con $p=2\cdot10^{-9}\ \text{C}\cdot\text{m}$ forma un angolo di $30^\circ$ con un campo uniforme $E=5\cdot10^{3}\ \text{V/m}$. Il modulo del momento meccanico è:`,
        r`$5\cdot10^{-6}\ \text{N}\cdot\text{m}$`, [r`$1\cdot10^{-5}\ \text{N}\cdot\text{m}$`, r`$8{,}7\cdot10^{-6}\ \text{N}\cdot\text{m}$`, r`$2{,}5\cdot10^{-6}\ \text{N}\cdot\text{m}$`],
        r`$M=pE\sin\theta=2\cdot10^{-9}\cdot5\cdot10^3\cdot\tfrac12=5\cdot10^{-6}\ \text{N}\cdot\text{m}$. Senza il seno si otterrebbe il valore $10^{-5}$.`],
      ["D", r`Un dipolo con $\vec p$ parallelo ed equiverso a $\vec E$ è immerso in un campo non uniforme. Oltre a ruotare, il dipolo tende a:`,
        r`traslare verso la zona di campo più intenso`, [r`traslare verso la zona di campo meno intenso`, r`restare fermo, perché la forza risultante è nulla`, r`traslare in direzione ortogonale al campo`],
        r`$\vec F=\nabla(\vec p\cdot\vec E)=p\nabla E$ per $\vec p\parallel\vec E$: punta verso il campo più intenso. Per $\vec p$ antiparallelo il verso si inverte.`],
      ["M", r`Una carica puntiforme $q$ è posta all'esterno di una superficie chiusa $\Sigma$. Quale affermazione è corretta?`,
        r`Il flusso attraverso $\Sigma$ è nullo, ma $\vec E$ non è necessariamente nullo sui punti di $\Sigma$`,
        [r`Il flusso di $\vec E$ attraverso $\Sigma$ vale $q/\varepsilon_0$`, r`Il campo è nullo in ogni punto di $\Sigma$`, r`Il flusso dipende dalla distanza tra $q$ e $\Sigma$`],
        r`Un cono di angolo solido elementare interseca $\Sigma$ un numero pari di volte con flussi opposti: il totale è zero. Il campo punto per punto resta non nullo.`],
      ["M", r`Una carica $q$ è al centro di un cubo. Quanto vale il flusso di $\vec E$ attraverso una singola faccia?`,
        r`$\dfrac{q}{6\varepsilon_0}$`, [r`$\dfrac{q}{\varepsilon_0}$`, r`$\dfrac{q}{4\varepsilon_0}$`, r`$\dfrac{q}{8\varepsilon_0}$`],
        r`Il flusso totale è $q/\varepsilon_0$ e, per simmetria, si ripartisce in modo uguale sulle $6$ facce.`],
      ["M", r`Attraversando uno strato piano di carica con densità superficiale $\sigma$, come si comportano le componenti del campo?`,
        r`La componente tangenziale è continua; quella normale ha un salto $\sigma/\varepsilon_0$`,
        [r`La componente normale è continua; quella tangenziale ha un salto $\sigma/\varepsilon_0$`, r`Entrambe le componenti sono continue`, r`Entrambe le componenti hanno un salto`],
        r`Circuitazione su un rettangolino: $E_{1t}=E_{2t}$. Flusso su un cilindretto: $E_{2n}-E_{1n}=\sigma/\varepsilon_0$.`],
      ["D", r`In una regione priva di cariche, il potenziale elettrostatico soddisfa l'equazione:`,
        r`$\nabla^2V=0$ (equazione di Laplace)`, [r`$\nabla^2V=\rho/\varepsilon_0$ con $\rho\neq0$`, r`$\nabla\times V=0$`, r`$\nabla V=\text{costante}\neq0$`],
        r`Da $\nabla\cdot\vec E=\rho/\varepsilon_0$ e $\vec E=-\nabla V$ si ricava l'equazione di Poisson $\nabla^2V=-\rho/\varepsilon_0$; con $\rho=0$ diventa quella di Laplace.`],
      ["M", r`All'equilibrio elettrostatico, in un conduttore:`,
        r`il campo interno è nullo e il conduttore è equipotenziale`,
        [r`il campo interno è uniforme ma non nullo`, r`la carica è distribuita uniformemente nel volume`, r`il campo sulla superficie è tangente alla superficie stessa`],
        r`Se $\vec E$ fosse non nullo dentro, le cariche libere si muoverebbero. Quindi $\vec E=0$, $V$ costante e la carica sta in superficie.`],
      ["M", r`Subito fuori dalla superficie di un conduttore in equilibrio con densità superficiale $\sigma$, il campo è:`,
        r`perpendicolare alla superficie, di modulo $\sigma/\varepsilon_0$`, [r`tangente alla superficie, di modulo $\sigma/\varepsilon_0$`, r`perpendicolare, di modulo $\sigma/(2\varepsilon_0)$`, r`nullo`],
        r`Il campo interno è nullo e la componente tangenziale è continua, quindi $E_t=0$; il salto normale dà $E_n=\sigma/\varepsilon_0$ (teorema di Coulomb).`],
      ["M", r`Due conduttori sferici di raggi $R_1=2R_2$, lontani tra loro, sono collegati da un filo. All'equilibrio, il rapporto $\sigma_2/\sigma_1$ vale:`,
        r`$2$`, [r`$1/2$`, r`$1$`, r`$4$`],
        r`All'equilibrio $V_1=V_2$, quindi $\sigma_1R_1=\sigma_2R_2$ e $\sigma_2/\sigma_1=R_1/R_2=2$: sulla sfera più piccola il campo è più intenso.`],
      ["D", r`Qual è, in ordine di grandezza, la capacità di una sfera conduttrice isolata di raggio $R=10\ \text{cm}$ ($\varepsilon_0\approx 8{,}85\cdot10^{-12}\ \text{F/m}$)?`,
        r`$11\ \text{pF}$`, [r`$1{,}1\ \text{pF}$`, r`$110\ \text{pF}$`, r`$1{,}1\ \text{nF}$`],
        r`$C=4\pi\varepsilon_0R=4\pi\cdot8{,}85\cdot10^{-12}\cdot0{,}1\approx1{,}1\cdot10^{-11}\ \text{F}=11\ \text{pF}$.`],
      ["F", r`In un condensatore piano si dimezza la distanza tra le armature e si raddoppia la loro area. La capacità:`,
        r`quadruplica`, [r`raddoppia`, r`resta invariata`, r`si dimezza`],
        r`$C=\varepsilon_0\Sigma/d$: l'area raddoppia e la distanza si dimezza, quindi $C\to 4C$.`],
      ["M", r`Due condensatori $C_1=2\ \mu\text{F}$ e $C_2=3\ \mu\text{F}$ in serie sono alimentati con $10\ \text{V}$. La carica su ciascuno è:`,
        r`$12\ \mu\text{C}$`, [r`$50\ \mu\text{C}$`, r`$20\ \mu\text{C}$`, r`$30\ \mu\text{C}$`],
        r`$C_{eq}=\dfrac{C_1C_2}{C_1+C_2}=1{,}2\ \mu\text{F}$; in serie la carica è la stessa: $q=C_{eq}V=12\ \mu\text{C}$.`],
      ["M", r`Gli stessi due condensatori ($C_1=2\ \mu\text{F}$, $C_2=3\ \mu\text{F}$), ora in parallelo ai capi di $10\ \text{V}$, immagazzinano una carica totale di:`,
        r`$50\ \mu\text{C}$`, [r`$12\ \mu\text{C}$`, r`$25\ \mu\text{C}$`, r`$5\ \mu\text{C}$`],
        r`In parallelo $C_{eq}=C_1+C_2=5\ \mu\text{F}$ e $q=C_{eq}V=50\ \mu\text{C}$ (somma di $20$ e $30\ \mu\text{C}$).`],
      ["D", r`Nel vuoto la densità di energia del campo elettrico vale $u=\tfrac12\varepsilon_0E^2$. Se il campo raddoppia, $u$:`,
        r`quadruplica`, [r`raddoppia`, r`resta invariata`, r`aumenta di un fattore $8$`],
        r`$u\propto E^2$: raddoppiando $E$, $u$ diventa $4$ volte maggiore.`],
      ["D", r`Un condensatore piano carico e isolato viene riempito con un dielettrico di costante relativa $k>1$. L'energia immagazzinata:`,
        r`diminuisce di un fattore $k$`, [r`aumenta di un fattore $k$`, r`resta invariata`, r`si annulla`],
        r`La carica resta costante e $C\to kC$. Quindi $U=\dfrac{q^2}{2C}\to \dfrac{U_0}{k}$.`],
      ["D", r`Un condensatore piano collegato a un generatore che mantiene $V$ costante viene riempito con un dielettrico $k>1$. L'energia immagazzinata:`,
        r`aumenta di un fattore $k$`, [r`diminuisce di un fattore $k$`, r`resta invariata`, r`diventa $k^2$ volte maggiore`],
        r`Ora è $V$ a restare costante: $U=\tfrac12CV^2$ con $C\to kC$, quindi $U\to kU_0$ (il generatore fornisce carica aggiuntiva).`],
      ["M", r`Il vettore spostamento elettrico $\vec D$ soddisfa, nei dielettrici, la relazione:`,
        r`$\oint \vec D\cdot d\vec\Sigma=q_{\text{libera}}$`, [r`$\oint \vec D\cdot d\vec\Sigma=q_{\text{totale}}/\varepsilon_0$`, r`$\oint \vec D\cdot d\vec s=0$`, r`$\oint \vec D\cdot d\vec\Sigma=0$ sempre`],
        r`Gauss per $\vec D$ coinvolge solo la carica libera: $\nabla\cdot\vec D=\rho_{\text{lib}}$, con $\vec D=\varepsilon_0\vec E+\vec P$.`],
      ["D", r`All'interfaccia tra due dielettrici, senza cariche libere superficiali, si conservano:`,
        r`la componente tangenziale di $\vec E$ e la componente normale di $\vec D$`,
        [r`la componente normale di $\vec E$ e la tangenziale di $\vec D$`, r`entrambe le componenti di $\vec E$`, r`entrambe le componenti di $\vec D$`],
        r`Circuitazione di $\vec E$ nulla: $E_{1t}=E_{2t}$. Gauss per $\vec D$ senza carica libera: $D_{1n}=D_{2n}$. Da qui la legge di rifrazione delle linee di campo.`],
      ["M", r`Per un dielettrico lineare, la costante dielettrica relativa $k$ e la suscettività $\chi$ sono legate da:`,
        r`$k=1+\chi$`, [r`$k=\chi-1$`, r`$k=1/\chi$`, r`$k=\chi^2$`],
        r`Da $\vec P=\chi\varepsilon_0\vec E$ e $\vec D=\varepsilon_0\vec E+\vec P=\varepsilon_0(1+\chi)\vec E=k\varepsilon_0\vec E$.`]
,
      // ===== statiche aggiuntive =====
      ["F", r`Il rapporto $F_e/F_g$ tra forza elettrostatica e forza gravitazionale tra due protoni è:`,
        r`dell'ordine di $10^{36}$ e indipendente dalla distanza`,
        [r`dell'ordine di $10^{-36}$ e indipendente dalla distanza`, r`dell'ordine di $10^{36}$, ma cresce al crescere della distanza`, r`dell'ordine di $1$, perché entrambe le forze vanno come $1/r^2$`],
        r`Entrambe le forze scalano come $1/r^2$, quindi il rapporto è costante: $\dfrac{k\,e^2}{G_N\,m_p^2}\approx1{,}24\cdot10^{36}$. La struttura della materia è governata dall'interazione elettrostatica.`],
      ["F", r`Quale affermazione sulle linee di campo elettrico è corretta?`,
        r`Non si incrociano mai e si addensano dove il modulo del campo è maggiore`,
        [r`Si addensano dove il modulo del campo è minore`, r`Sono sempre perpendicolari al vettore campo`, r`Partono sempre dalla carica negativa e terminano nella positiva`],
        r`Il campo è tangente alle linee in ogni punto; la densità delle linee è proporzionale a $E$. Le linee escono dalle cariche positive ed entrano in quelle negative.`],
      ["F", r`Il campo elettrico generato da una carica puntiforme negativa $-q$ in un punto $P$ è:`,
        r`diretto verso la carica, con modulo $\dfrac{q}{4\pi\varepsilon_0r^2}$`,
        [r`diretto in verso uscente dalla carica, con modulo $\dfrac{q}{4\pi\varepsilon_0r^2}$`, r`diretto verso la carica, con modulo $\dfrac{q}{4\pi\varepsilon_0r}$`, r`tangente alla circonferenza di raggio $r$ centrata sulla carica`],
        r`$\vec E=\dfrac{1}{4\pi\varepsilon_0}\dfrac{q_i}{r^2}\hat u_r$: con $q_i<0$ il campo è rivolto verso la carica; il modulo vale sempre $\dfrac{|q|}{4\pi\varepsilon_0r^2}$.`],
      ["M", r`Perché il campo elettrico si definisce più correttamente come $\vec E=\lim_{q_0\to0}\vec F/q_0$?`,
        r`Perché una carica di prova grande può perturbare la distribuzione sorgente e quindi alterare il campo da misurare`,
        [r`Perché la forza di Coulomb è proporzionale a $q_0^2$`, r`Perché per $q_0$ grande la legge di Coulomb non è più valida`, r`Perché il campo dipende dal segno di $q_0$`],
        r`Una carica di prova non trascurabile può spostare le cariche che generano il campo (ad esempio su un conduttore): il limite elimina questa perturbazione.`],
      ["F", r`Quali sono le unità di misura nel SI della densità lineare $\lambda$, superficiale $\sigma$ e volumica $\rho$ di carica?`,
        r`$\text{C/m}$, $\text{C/m}^2$, $\text{C/m}^3$`,
        [r`$\text{C/m}^2$, $\text{C/m}$, $\text{C/m}^3$`, r`$\text{C/m}^3$, $\text{C/m}^2$, $\text{C/m}$`, r`$\text{C}\cdot\text{m}$, $\text{C}\cdot\text{m}^2$, $\text{C}\cdot\text{m}^3$`],
        r`Sono carica per unità di lunghezza ($\lambda=dq/dl$), di superficie ($\sigma=dq/d\Sigma$) e di volume ($\rho=dq/d\tau$).`],
      ["M", r`Con la convenzione $V(\infty)=0$, il potenziale $V(P)$ in un punto $P$ rappresenta:`,
        r`il lavoro compiuto dalla forza elettrica per portare una carica positiva unitaria da $P$ all'infinito`,
        [r`il lavoro compiuto dalla forza elettrica per portare una carica positiva unitaria dall'infinito in $P$`, r`la forza che agisce su una carica unitaria posta in $P$`, r`l'energia potenziale di due cariche unitarie poste a distanza $r$`],
        r`$V(r)=\int_r^{\infty}\vec E\cdot d\vec s=W_{r\infty}/q_0$. Il lavoro fatto dal campo da $\infty$ a $P$ è l'opposto: $-V(P)$.`],
      ["M", r`Una carica negativa, soggetta alle sole forze elettrostatiche, viene lasciata libera in una regione con potenziale non uniforme. Essa si muove spontaneamente:`,
        r`verso potenziali crescenti, con aumento dell'energia cinetica`,
        [r`verso potenziali decrescenti, con aumento dell'energia cinetica`, r`lungo una superficie equipotenziale`, r`verso potenziali crescenti, con diminuzione dell'energia cinetica`],
        r`$W=-q_0\Delta V=\Delta E_k$: con $q_0<0$ si ha $\Delta E_k>0$ se $\Delta V>0$. Una carica positiva si muove invece verso potenziali decrescenti.`],
      ["M", r`Quale affermazione sul campo elettrico è corretta?`,
        r`La forza di Coulomb è centrale e quindi conservativa; in generale, però, un campo elettrico non è necessariamente conservativo`,
        [r`Ogni campo elettrico è conservativo, qualunque ne sia la sorgente`, r`Il campo elettrostatico è conservativo perché è uniforme`, r`Il campo elettrostatico è conservativo perché $\nabla\cdot\vec E=0$`],
        r`Un campo elettrostatico ha circuitazione e rotore nulli grazie al carattere centrale della forza di Coulomb. La divergenza vale invece $\rho/\varepsilon_0$ e il campo non è uniforme in generale.`],
      ["M", r`Per una distribuzione di cariche con $Q=0$ e $\vec p=0$, il termine dominante del potenziale a grande distanza $r$ (termine di quadrupolo) scala come:`,
        r`$1/r^3$`, [r`$1/r^2$`, r`$1/r$`, r`$1/r^4$`],
        r`Il termine $n$-esimo dello sviluppo di multipolo va come $1/r^{n+1}$: monopolo $1/r$, dipolo $1/r^2$, quadrupolo $1/r^3$.`],
      ["D", r`Un dipolo elementare con $\vec p=p\,\hat u_x$, $p=2\cdot10^{-9}\ \text{C}\cdot\text{m}$, è immerso nel campo non uniforme $\vec E=(E_0+g\,x)\,\hat u_x$ con $E_0=5\cdot10^{3}\ \text{V/m}$ e $g=3\cdot10^{3}\ \text{V/m}^2$. Il modulo della forza risultante sul dipolo è:`,
        r`$6\cdot10^{-6}\ \text{N}$`, [r`$1\cdot10^{-5}\ \text{N}$`, r`$1{,}6\cdot10^{-5}\ \text{N}$`, r`$0$`],
        r`$\vec F=p_x\,\dfrac{\partial\vec E}{\partial x}$: la parte uniforme $E_0$ non dà forza. Quindi $F=pg=2\cdot10^{-9}\cdot3\cdot10^{3}=6\cdot10^{-6}\ \text{N}$, verso i campi più intensi.`],
      ["M", r`A parità di distanza $r$ dal dipolo (con $r\gg a$), il rapporto tra il modulo del campo sull'asse del dipolo ($\theta=0$) e quello sul piano equatoriale ($\theta=\pi/2$) vale:`,
        r`$2$`, [r`$1/2$`, r`$1$`, r`$4$`],
        r`$E=\dfrac{p}{4\pi\varepsilon_0r^3}\sqrt{3\cos^2\theta+1}$: per $\theta=0$ vale $2\dfrac{p}{4\pi\varepsilon_0r^3}$, per $\theta=\pi/2$ vale $\dfrac{p}{4\pi\varepsilon_0r^3}$.`],
      ["D", r`Se il campo di una carica puntiforme fosse $E\propto 1/r^3$ invece di $1/r^2$, il flusso di $\vec E$ attraverso una sfera centrata sulla carica, in funzione del raggio $r$:`,
        r`dipenderebbe da $r$, decrescendo come $1/r$`, [r`resterebbe uguale a $q/\varepsilon_0$`, r`crescerebbe come $r$`, r`sarebbe nullo`],
        r`$\phi=E\cdot4\pi r^2\propto r^2/r^3=1/r$. La legge di Gauss vale perché i campi coulombiani sono proporzionali a $1/r^2$.`],
      ["M", r`Un guscio sferico di raggio $R$ è uniformemente carico con densità $\sigma$. Attraversando radialmente la superficie del guscio:`,
        r`$E$ subisce un salto $\sigma/\varepsilon_0$ (da $0$ a $\sigma/\varepsilon_0$), mentre $V$ è continuo`,
        [r`$E$ è continuo e $V$ subisce un salto`, r`sia $E$ sia $V$ sono continui`, r`sia $E$ sia $V$ subiscono un salto`],
        r`Dentro $E=0$; fuori, in $r=R$, $E=\dfrac{q}{4\pi\varepsilon_0R^2}=\dfrac{\sigma}{\varepsilon_0}$. Il potenziale vale $\dfrac{q}{4\pi\varepsilon_0R}$ da entrambi i lati.`],
      ["F", r`Le equazioni di Maxwell per l'elettrostatica in forma differenziale sono:`,
        r`$\nabla\cdot\vec E=\dfrac{\rho}{\varepsilon_0}$ e $\nabla\times\vec E=0$`,
        [r`$\nabla\cdot\vec E=0$ e $\nabla\times\vec E=\dfrac{\rho}{\varepsilon_0}$`, r`$\nabla\cdot\vec E=\dfrac{\rho}{\varepsilon_0}$ e $\nabla\times\vec E=\rho$`, r`$\nabla\cdot\vec E=0$ e $\nabla\times\vec E=0$`],
        r`La divergenza esprime la legge di Gauss (le cariche sono sorgenti di $\vec E$); il rotore nullo esprime la conservatività.`],
      ["F", r`Un conduttore cavo, con cavità vuota, riceve una carica in eccesso $Q$. All'equilibrio:`,
        r`la carica si dispone solo sulla superficie esterna e nella cavità $\vec E=0$`,
        [r`la carica si distribuisce uniformemente nel volume del conduttore`, r`la carica si divide tra superficie interna ed esterna`, r`la carica si dispone solo sulla superficie della cavità`],
        r`Per Gauss, una superficie chiusa dentro il conduttore ha flusso nullo, e sulla superficie della cavità non c'è carica. Tutto l'eccesso sta sulla superficie esterna.`],
      ["D", r`Una carica puntiforme $q>0$ è posta nella cavità di un conduttore cavo, isolato e inizialmente neutro. All'equilibrio le cariche indotte sulla superficie della cavità e sulla superficie esterna sono rispettivamente:`,
        r`$-q$ e $+q$`, [r`$+q$ e $-q$`, r`$0$ e $0$`, r`$0$ e $-q$`],
        r`Dentro il conduttore $\vec E=0$, quindi il flusso attraverso una superficie che avvolge la cavità è nullo: la carica indotta sulla cavità è $-q$. Il conduttore è neutro, perciò sull'esterno compare $+q$.`],
      ["F", r`Quale meccanismo di polarizzazione descrive molecole con momento di dipolo intrinseco che tendono a orientarsi lungo le linee del campo?`,
        r`Polarizzazione per orientamento`,
        [r`Polarizzazione elettronica`, r`Polarizzazione ionica`, r`Piezoelettricità`],
        r`Nella polarizzazione per orientamento i dipoli permanenti (ad esempio l'acqua) si allineano al campo. Nella elettronica si deforma la nuvola di elettroni, nella ionica si spostano gli ioni.`],
      ["D", r`Un dielettrico lineare, omogeneo e privo di cariche libere è polarizzato dal campo. Le cariche di polarizzazione sono:`,
        r`presenti solo sulla superficie ($\sigma_p=\vec P\cdot\hat u_n$), con $\rho_p=0$ all'interno`,
        [r`distribuite uniformemente nel volume, con $\rho_p=-\nabla\cdot\vec P\neq0$`, r`presenti solo sulle armature del condensatore`, r`assenti, perché la carica totale del dielettrico è nulla`],
        r`In un dielettrico lineare omogeneo senza cariche libere $\nabla\cdot\vec P=0$, quindi $\rho_p=0$. Compaiono comunque cariche sulla superficie, con somma totale nulla.`],
      ["D", r`Nei dielettrici, quale affermazione sul vettore $\vec D=\varepsilon_0\vec E+\vec P$ è corretta?`,
        r`Il flusso attraverso una superficie chiusa dipende solo dalle cariche libere interne, ma la circuitazione in generale non è nulla`,
        [r`La circuitazione è sempre nulla, come per $\vec E$`, r`Il flusso dipende dalla carica totale, libera e di polarizzazione`, r`Il flusso dipende solo dalle cariche esterne alla superficie`],
        r`Vale $\oint\vec D\cdot\hat u_n\,d\Sigma=q_{\text{lib}}$, ma $\vec D$ non è conservativo: il rotore di $\vec P$ non è nullo in generale.`],
      ["M", r`Quattro cariche uguali $q>0$ sono poste ai vertici di un quadrato. Al centro del quadrato:`,
        r`il campo elettrico è nullo ma il potenziale è diverso da zero`,
        [r`il campo elettrico è diverso da zero e il potenziale è nullo`, r`sia il campo sia il potenziale sono nulli`, r`sia il campo sia il potenziale sono diversi da zero`],
        r`I campi, vettoriali, si annullano a coppie. I potenziali sono scalari e hanno tutti lo stesso segno: $V=4\dfrac{q}{4\pi\varepsilon_0 d}\neq0$, con $d$ distanza dal centro.`],
      ["D", r`Due cariche $+q$ occupano due vertici consecutivi di un quadrato e due cariche $-q$ gli altri due vertici. Al centro del quadrato:`,
        r`il potenziale è nullo e il campo elettrico non lo è`,
        [r`sia il potenziale sia il campo sono nulli`, r`il campo è nullo e il potenziale non lo è`, r`sia il potenziale sia il campo sono diversi da zero`],
        r`I potenziali si cancellano a coppie ($V=0$). I campi delle due cariche positive (repulsivi) e delle due negative (attrattivi) hanno componenti concordi verso il lato negativo: $\vec E\neq0$.`],
      ["F", r`Il raggio di una sfera conduttrice isolata raddoppia. La sua capacità:`,
        r`raddoppia`, [r`quadruplica`, r`si dimezza`, r`resta invariata`],
        r`$C=4\pi\varepsilon_0R$ è proporzionale al raggio.`],

      // ===== generatori =====
      ...(() => {
        const K = 9e9, EPS = 8.85e-12, QE = 1.6e-19, ME = 9.11e-31, MP = 1.67e-27;
        const n = G.n, u = G.u;
        const fm = (unit) => (x) => "$" + u(x, unit) + "$";
        const T = (sym, x, unit) => "$" + sym + "=" + u(x, unit) + "$";
        const mcs = (g, c) => {
          const seen = new Set([g]), bad = [];
          for (const s of c) { if (!seen.has(s)) { seen.add(s); bad.push(s); } if (bad.length === 3) break; }
          if (bad.length < 3) throw new Error("mcs: servono 3 errate distinte per " + g);
          return { good: g, bad };
        };
        const gcd = (a, b) => (b ? gcd(b, a % b) : a);
        const fr = (p, q) => { const g = gcd(p, q); p /= g; q /= g; return "$F'=" + (q === 1 ? String(p) : "\\dfrac{" + p + "}{" + q + "}") + "\\,F$"; };
        const uC = r`\mu\text{C}`, nC = r`\text{nC}`, cm = r`\text{cm}`, mm = r`\text{mm}`, V = r`\text{V}`;
        const kT = r`$k=9\cdot10^{9}\ \text{N}\cdot\text{m}^2/\text{C}^2$`;
        const epsT = r`$\varepsilon_0=8{,}85\cdot10^{-12}\ \text{F/m}$`;
        const fN = fm(r`\text{N}`), fNC = fm(r`\text{N/C}`), fV = fm(V), fcm = fm(cm), fuJ = fm(r`\mu\text{J}`), fnJ = fm(r`\text{nJ}`);
        return [
          // 1 Coulomb
          () => {
            const q1 = G.int(2, 9), q2 = G.int(2, 9), rc = G.rnd(10, 50, 5), rm = rc / 100;
            const F = K * q1 * q2 * 1e-12 / (rm * rm);
            const m = G.mc(F, [F * rm, F / 1e4, F / 4, K * (q1 + q2) * 1e-6 / (rm * rm)], fN);
            return ["F", r`Due cariche puntiformi ${T("q_1", q1, uC)} e ${T("q_2", q2, uC)} sono nel vuoto a distanza ${T("r", rc, cm)}. Quanto vale il modulo della forza di Coulomb? (${kT})`, m.good, m.bad,
              r`$F=k\dfrac{q_1q_2}{r^2}=9\cdot10^{9}\cdot\dfrac{${n(q1)}\cdot10^{-6}\cdot${n(q2)}\cdot10^{-6}}{(${n(rm)})^2}\approx${u(F, r`\text{N}`)}$.`];
          },
          // 2 scala
          () => {
            const a = G.pick([2, 3, 4]), b = G.pick([2, 3]), c = G.pick([2, 3, 4]);
            const m = mcs(fr(a * b, c * c), [fr(a * b, c), fr(a * b, 1), fr(a + b, c * c), fr(a * b * c * c, 1)]);
            return ["F", r`Due cariche puntiformi si respingono con forza $F$. Si moltiplica la prima carica per $${a}$, la seconda per $${b}$ e la distanza tra le cariche per $${c}$. La nuova forza è:`, m.good, m.bad,
              r`$F\propto\dfrac{q_1q_2}{r^2}$: $F'=\dfrac{${a}\cdot${b}}{${c}^{2}}F=\dfrac{${a * b}}{${c * c}}F$.`];
          },
          // 3 campo carica puntiforme
          () => {
            const q = G.int(2, 9), rc = G.rnd(10, 50, 5), rm = rc / 100;
            const E = K * q * 1e-9 / (rm * rm);
            const m = G.mc(E, [E * rm, E / 1e4, 4 * E, E / 4], fNC);
            return ["F", r`Una carica puntiforme ${T("q", q, nC)} è nel vuoto. Quanto vale il modulo del campo elettrico a distanza ${T("r", rc, cm)} da essa? (${kT})`, m.good, m.bad,
              r`$E=\dfrac{kq}{r^2}=\dfrac{9\cdot10^{9}\cdot${n(q)}\cdot10^{-9}}{(${n(rm)})^2}\approx${u(E, r`\text{N/C}`)}$.`];
          },
          // 4 accelerazione elettrone
          () => {
            const Ek = G.int(1, 9), E = Ek * 1e3, a = QE * E / ME;
            const m = G.mc(a, [QE * E / MP, a * MP / ME, 2 * a, a / 2], fm(r`\text{m/s}^2`));
            return ["F", r`Un elettrone ($e=1{,}6\cdot10^{-19}\ \text{C}$, $m_e=9{,}11\cdot10^{-31}\ \text{kg}$) si trova in un campo elettrico uniforme di modulo ${T("E", Ek, r`\text{kV/m}`)}. Trascurando la gravità, il modulo della sua accelerazione è:`, m.good, m.bad,
              r`$a=\dfrac{F}{m_e}=\dfrac{eE}{m_e}=\dfrac{1{,}6\cdot10^{-19}\cdot${n(E)}}{9{,}11\cdot10^{-31}}\approx${u(a, r`\text{m/s}^2`)}$.`];
          },
          // 5 campo nel punto medio di due cariche opposte
          () => {
            const q1 = G.int(2, 5), q2 = G.int(6, 9), dc = G.rnd(20, 60, 10), h = dc / 200;
            const E = K * (q1 + q2) * 1e-9 / (h * h);
            const m = G.mc(E, [K * (q2 - q1) * 1e-9 / (h * h), E / 4, K * (q1 + q2) * 1e-9 / h, K * q2 * 1e-9 / (h * h)], fNC);
            return ["M", r`Due cariche puntiformi di segno opposto, $q_1=+${n(q1)}\ \text{nC}$ e $q_2=-${n(q2)}\ \text{nC}$, sono a distanza ${T("d", dc, cm)}. Quanto vale il modulo del campo elettrico nel punto medio del segmento che le congiunge? (${kT})`, m.good, m.bad,
              r`I due campi hanno lo stesso verso (uscente da $q_1$, entrante in $q_2$) e si sommano: $E=\dfrac{k(q_1+|q_2|)}{(d/2)^2}=\dfrac{9\cdot10^{9}\cdot${n(q1 + q2)}\cdot10^{-9}}{(${n(h)})^2}\approx${u(E, r`\text{N/C}`)}$.`];
          },
          // 6 punto di campo nullo
          () => {
            const pr = G.pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5]]), a = pr[0], b = pr[1], q0 = G.int(1, 4), s = G.int(3, 10);
            const dc = (a + b) * s, x = a * s;
            const m = G.mc(x, [b * s, dc / 2, dc * a * a / (a * a + b * b), dc * b * b / (a * a + b * b)], fcm);
            return ["D", r`Due cariche puntiformi positive, ${T("q_1", a * a * q0, uC)} e ${T("q_2", b * b * q0, uC)}, sono fisse a distanza ${T("d", dc, cm)}. A quale distanza da $q_1$, sul segmento che le congiunge, il campo elettrico totale è nullo?`, m.good, m.bad,
              r`Si impone $\dfrac{kq_1}{x^2}=\dfrac{kq_2}{(d-x)^2}$, quindi $\dfrac{d-x}{x}=\sqrt{\dfrac{q_2}{q_1}}=\dfrac{${b}}{${a}}$ e $x=d\,\dfrac{${a}}{${a + b}}=${n(x)}\ \text{cm}$.`];
          },
          // 7 potenziale carica puntiforme
          () => {
            const q = G.int(2, 9), rc = G.rnd(10, 50, 5), rm = rc / 100;
            const Vv = K * q * 1e-9 / rm;
            const m = G.mc(Vv, [Vv / rm, Vv / 100, 2 * Vv, Vv / 2], fV);
            return ["F", r`Una carica puntiforme ${T("q", q, nC)} è nel vuoto. Qual è il potenziale elettrostatico a distanza ${T("r", rc, cm)} da essa, con $V(\infty)=0$? (${kT})`, m.good, m.bad,
              r`$V=\dfrac{kq}{r}=\dfrac{9\cdot10^{9}\cdot${n(q)}\cdot10^{-9}}{${n(rm)}}\approx${u(Vv, V)}$.`];
          },
          // 8 potenziale di due cariche
          () => {
            let q1, q2, r1c, r2c;
            do { q1 = G.int(2, 9); q2 = G.int(2, 9); r1c = G.rnd(10, 40, 5); r2c = G.rnd(10, 40, 5); } while (Math.abs(q1 / r1c - q2 / r2c) < 1e-9);
            const r1 = r1c / 100, r2 = r2c / 100;
            const Vv = K * 1e-9 * (q1 / r1 - q2 / r2);
            const m = G.mc(Vv, [K * 1e-9 * (q1 / r1 + q2 / r2), -Vv, K * 1e-9 * (q1 - q2) / (r1 + r2), K * 1e-9 * (q1 / (r1 * r1) - q2 / (r2 * r2))], fV);
            return ["M", r`Nel punto $P$ si misura il potenziale (con $V(\infty)=0$) generato da due cariche puntiformi: $q_1=+${n(q1)}\ \text{nC}$ a distanza ${T("r_1", r1c, cm)} e $q_2=-${n(q2)}\ \text{nC}$ a distanza ${T("r_2", r2c, cm)} da $P$. Il potenziale in $P$ è: (${kT})`, m.good, m.bad,
              r`I potenziali si sommano algebricamente: $V=k\left(\dfrac{q_1}{r_1}+\dfrac{q_2}{r_2}\right)=9\cdot10^{9}\cdot10^{-9}\left(\dfrac{${n(q1)}}{${n(r1)}}-\dfrac{${n(q2)}}{${n(r2)}}\right)\approx${u(Vv, V)}$.`];
          },
          // 9 lavoro del campo
          () => {
            const q0 = G.int(2, 9), VA = G.rnd(100, 900, 50); let VB;
            do { VB = G.rnd(100, 900, 50); } while (VB === VA);
            const W = q0 * (VA - VB);
            const m = G.mc(W, [-W, q0 * (VA + VB), q0 * VA, q0 * VB], fuJ);
            return ["F", r`Una carica ${T("q_0", q0, uC)} si sposta dal punto $A$, a potenziale ${T("V_A", VA, V)}, al punto $B$, a potenziale ${T("V_B", VB, V)}. Quanto vale il lavoro compiuto dal campo elettrico?`, m.good, m.bad,
              r`$W_{AB}=q_0(V_A-V_B)=${n(q0)}\ \mu\text{C}\cdot(${n(VA)}-${n(VB)})\ \text{V}=${u(W, r`\mu\text{J}`)}$.`];
          },
          // 10 velocità elettrone
          () => {
            const dV = G.int(1, 9) * 100, v = Math.sqrt(2 * QE * dV / ME);
            const m = G.mc(v, [v / Math.SQRT2, Math.sqrt(2 * QE * dV / MP), 2 * v, v / 2], fm(r`\text{m/s}`));
            return ["M", r`Un elettrone ($e=1{,}6\cdot10^{-19}\ \text{C}$, $m_e=9{,}11\cdot10^{-31}\ \text{kg}$), inizialmente fermo, viene accelerato da una differenza di potenziale ${T(r`\Delta V`, dV, V)}. Trascurando effetti relativistici, la velocità finale è:`, m.good, m.bad,
              r`Conservazione dell'energia: $\tfrac12m_ev^2=e\Delta V$, quindi $v=\sqrt{\dfrac{2e\Delta V}{m_e}}=\sqrt{\dfrac{2\cdot1{,}6\cdot10^{-19}\cdot${n(dV)}}{9{,}11\cdot10^{-31}}}\approx${u(v, r`\text{m/s}`)}$.`];
          },
          // 12 energia potenziale di due cariche
          () => {
            const q1 = G.int(2, 9), q2 = G.int(2, 9), rc = G.rnd(10, 50, 5), rm = rc / 100;
            const U = -K * q1 * q2 * 1e-18 / rm * 1e6;
            const m = G.mc(U, [-U, U / rm, 2 * U, U / 2], fuJ);
            return ["M", r`Due cariche puntiformi $q_1=+${n(q1)}\ \text{nC}$ e $q_2=-${n(q2)}\ \text{nC}$ sono a distanza ${T("r", rc, cm)}. L'energia potenziale elettrostatica del sistema (con $U_e(\infty)=0$) è: (${kT})`, m.good, m.bad,
              r`$U_e=\dfrac{kq_1q_2}{r}=\dfrac{9\cdot10^{9}\cdot(${n(q1)}\cdot10^{-9})(-${n(q2)}\cdot10^{-9})}{${n(rm)}}\approx${u(U, r`\mu\text{J}`)}$: negativa, perché le cariche si attraggono.`];
          },
          // 13 tre cariche triangolo
          () => {
            const q = G.int(2, 9), ac = G.rnd(10, 40, 5), am = ac / 100;
            const U = 3 * K * q * q * 1e-18 / am * 1e6;
            const m = G.mc(U, [U / 3, 2 * U, U / 2, 3 * U], fuJ);
            return ["D", r`Tre cariche puntiformi uguali ${T("q", q, nC)} sono poste ai vertici di un triangolo equilatero di lato ${T("a", ac, cm)}. L'energia potenziale elettrostatica del sistema è: (${kT})`, m.good, m.bad,
              r`Ci sono $3$ coppie, ciascuna con energia $\dfrac{kq^2}{a}$: $U_e=\dfrac{3kq^2}{a}=\dfrac{3\cdot9\cdot10^{9}\cdot(${n(q)}\cdot10^{-9})^2}{${n(am)}}\approx${u(U, r`\mu\text{J}`)}$.`];
          },
          // 14 lavoro avvicinando una carica
          () => {
            const q = G.int(2, 9), q0 = G.int(2, 9), rAc = G.rnd(30, 50, 5), rBc = G.rnd(10, 25, 5), rA = rAc / 100, rB = rBc / 100;
            const W = K * q * q0 * 1e-9 * (1 / rA - 1 / rB);
            const m = G.mc(W, [-W, K * q * q0 * 1e-9 / (rA - rB), K * q * q0 * 1e-9 * (1 / (rA * rA) - 1 / (rB * rB)), K * q * q0 * 1e-9 / rB], fnJ);
            return ["D", r`Una carica puntiforme fissa ${T("q", q, nC)} genera un campo nel vuoto. Una carica ${T("q_0", q0, nC)} (positiva) viene spostata dal campo da una distanza ${T("r_A", rAc, cm)} a una distanza ${T("r_B", rBc, cm)} dalla carica fissa. Il lavoro compiuto dal campo elettrico è: (${kT})`, m.good, m.bad,
              r`$W_{AB}=kqq_0\left(\dfrac1{r_A}-\dfrac1{r_B}\right)=9\cdot10^{9}\cdot${n(q * q0)}\cdot10^{-18}\left(\dfrac1{${n(rA)}}-\dfrac1{${n(rB)}}\right)\approx${u(W, r`\text{nJ}`)}$: negativo, perché la forza è repulsiva e lo spostamento è verso la carica.`];
          },
          // 17 momento di dipolo
          () => {
            const q = G.int(2, 9), a = G.int(1, 9), p = q * 1e-9 * a * 1e-3;
            const m = G.mc(p, [p * 1e3, 2 * p, p / 2, q * 1e-9 / (a * 1e-3)], fm(r`\text{C}\cdot\text{m}`));
            return ["F", r`Un dipolo è formato da due cariche $+q$ e $-q$ con ${T("q", q, nC)}, a distanza ${T("a", a, mm)} l'una dall'altra. Il modulo del momento di dipolo è:`, m.good, m.bad,
              r`$p=q\,a=${n(q)}\cdot10^{-9}\ \text{C}\cdot${n(a)}\cdot10^{-3}\ \text{m}=${u(p, r`\text{C}\cdot\text{m}`)}$.`];
          },
          // 18 momento meccanico
          () => {
            const pn = G.int(2, 9), Ek = G.int(1, 9), th = G.pick([30, 60, 20, 70]), t = th * Math.PI / 180;
            const base = pn * Ek, M = base * Math.sin(t);
            const m = G.mc(M, [base * Math.cos(t), base, base * Math.tan(t), 2 * M], fm(r`\mu\text{N}\cdot\text{m}`));
            return ["M", r`Un dipolo con ${T("p", pn, r`\text{nC}\cdot\text{m}`)} forma un angolo ${T(r`\theta`, th, r`^\circ`)} con un campo elettrico uniforme di modulo ${T("E", Ek, r`\text{kV/m}`)}. Il modulo del momento meccanico che agisce sul dipolo è:`, m.good, m.bad,
              r`$M=pE\sin\theta=${n(pn)}\cdot10^{-9}\cdot${n(Ek)}\cdot10^{3}\cdot\sin${th}^\circ\approx${u(M, r`\mu\text{N}\cdot\text{m}`)}$.`];
          },
          // 19 lavoro per ruotare un dipolo
          () => {
            const pn = G.int(2, 9), Ek = G.int(1, 9), pair = G.pick([[0, 90], [0, 60], [0, 180], [90, 180], [30, 90], [60, 120]]);
            const c1 = Math.cos(pair[0] * Math.PI / 180), c2 = Math.cos(pair[1] * Math.PI / 180), s1 = Math.sin(pair[0] * Math.PI / 180), s2 = Math.sin(pair[1] * Math.PI / 180);
            const pE = pn * Ek, W = pE * (c1 - c2);
            const m = G.mc(W, [-W, pE * (c1 + c2), pE * (s2 - s1), 2 * W, W / 2, 3 * W], fuJ);
            return ["M", r`Un dipolo con ${T("p", pn, r`\text{nC}\cdot\text{m}`)} è in un campo uniforme ${T("E", Ek, r`\text{kV/m}`)}. Quanto vale il lavoro minimo (quasi statico) compiuto da un agente esterno per ruotarlo da $\theta=${pair[0]}^\circ$ a $\theta=${pair[1]}^\circ$ ($\theta$ angolo tra $\vec p$ ed $\vec E$)?`, m.good, m.bad,
              r`Con $U_e=-pE\cos\theta$: $W=\Delta U_e=-pE(\cos${pair[1]}^\circ-\cos${pair[0]}^\circ)$, con $pE=${n(pE)}\ \mu\text{J}$, quindi $W\approx${u(W, r`\mu\text{J}`)}$.`];
          },
          // 20 potenziale di dipolo
          () => {
            const a = G.int(3, 9), rn = G.int(1, 4), th = G.pick([0, 60]), c = Math.cos(th * Math.PI / 180), s = Math.sin(th * Math.PI / 180);
            const p = a * 1e-30, rm = rn * 1e-9, Vv = K * p * c / (rm * rm) * 1e3;
            const m = G.mc(Vv, [K * p * c / rm * 1e3, K * p * c / (rm ** 3) * 1e3, 2 * Vv, K * p * s / (rm * rm) * 1e3], fm(r`\text{mV}`));
            return ["M", r`Una molecola ha momento di dipolo $p=${a}\cdot10^{-30}\ \text{C}\cdot\text{m}$. Qual è il potenziale elettrostatico in un punto a distanza ${T("r", rn, r`\text{nm}`)} (molto maggiore delle dimensioni della molecola) che forma un angolo $\theta=${th}^\circ$ con $\vec p$? (${kT})`, m.good, m.bad,
              r`$V=\dfrac{p\cos\theta}{4\pi\varepsilon_0r^2}=\dfrac{9\cdot10^{9}\cdot${n(a)}\cdot10^{-30}\cdot\cos${th}^\circ}{(${n(rn)}\cdot10^{-9})^2}\approx${u(Vv, r`\text{mV}`)}$.`];
          },
          // 21 campo di dipolo asse / equatore
          () => {
            const a = G.int(3, 9), rn = G.int(1, 4), axis = Math.random() < 0.5;
            const p = a * 1e-30, rm = rn * 1e-9, base = K * p / (rm ** 3);
            const E = axis ? 2 * base : base;
            const cands = axis ? [base, 2 * K * p / (rm * rm), K * p / (rm * rm), 4 * base] : [2 * base, K * p / (rm * rm), base / 2, 4 * base];
            const m = G.mc(E, cands, fm(r`\text{V/m}`));
            const pos = axis ? r`sull'asse del dipolo (retta che contiene le due cariche)` : r`sul piano equatoriale del dipolo (asse del segmento che unisce le cariche)`;
            return ["M", r`Un dipolo ha momento $p=${a}\cdot10^{-30}\ \text{C}\cdot\text{m}$. Qual è il modulo del campo elettrico in un punto ${pos}, a distanza ${T("r", rn, r`\text{nm}`)} dal dipolo (con $r$ molto maggiore della separazione tra le cariche)? (${kT})`, m.good, m.bad,
              axis ? r`Per $\theta=0$: $E=\dfrac{2p}{4\pi\varepsilon_0r^3}=\dfrac{2\cdot9\cdot10^{9}\cdot${n(a)}\cdot10^{-30}}{(${n(rn)}\cdot10^{-9})^3}\approx${u(E, r`\text{V/m}`)}$.`
                   : r`Per $\theta=\pi/2$: $E=\dfrac{p}{4\pi\varepsilon_0r^3}=\dfrac{9\cdot10^{9}\cdot${n(a)}\cdot10^{-30}}{(${n(rn)}\cdot10^{-9})^3}\approx${u(E, r`\text{V/m}`)}$.`];
          },
          // 22 flusso Gauss
          () => {
            const q = G.int(2, 9), fl = q * 1e-9 / EPS;
            const m = G.mc(fl, [fl / (4 * Math.PI), 4 * Math.PI * fl, fl / 2, 2 * fl], fm(r`\text{N}\cdot\text{m}^2/\text{C}`));
            return ["F", r`Una carica puntiforme ${T("q", q, nC)} è racchiusa in una superficie chiusa di forma qualunque. Quanto vale il flusso del campo elettrico attraverso la superficie? (${epsT})`, m.good, m.bad,
              r`Legge di Gauss: $\phi=\dfrac{q}{\varepsilon_0}=\dfrac{${n(q)}\cdot10^{-9}}{8{,}85\cdot10^{-12}}\approx${u(fl, r`\text{N}\cdot\text{m}^2/\text{C}`)}$.`];
          },
          // 23 flusso con cariche interne ed esterne
          () => {
            const q1 = G.int(5, 9), s = G.int(1, 4), q3 = G.int(2, 9);
            const fl = (q1 - s) * 1e-9 / EPS;
            const m = G.mc(fl, [(q1 - s + q3) * 1e-9 / EPS, (q1 + s) * 1e-9 / EPS, q1 * 1e-9 / EPS, (q1 - s - q3) * 1e-9 / EPS], fm(r`\text{N}\cdot\text{m}^2/\text{C}`));
            return ["M", r`Una superficie chiusa $\Sigma$ racchiude le cariche $q_1=+${n(q1)}\ \text{nC}$ e $q_2=-${n(s)}\ \text{nC}$. Una terza carica $q_3=+${n(q3)}\ \text{nC}$ si trova all'esterno di $\Sigma$. Il flusso del campo elettrico totale attraverso $\Sigma$ è: (${epsT})`, m.good, m.bad,
              r`Conta solo la carica interna: $\phi=\dfrac{q_1+q_2}{\varepsilon_0}=\dfrac{(${n(q1)}-${n(s)})\cdot10^{-9}}{8{,}85\cdot10^{-12}}\approx${u(fl, r`\text{N}\cdot\text{m}^2/\text{C}`)}$. La carica esterna dà flusso totale nullo.`];
          },
          // 25 guscio sferico
          () => {
            const Q = G.int(2, 9), Rc = G.rnd(10, 20, 5), inside = Math.random() < 0.5;
            const rc = inside ? G.int(2, Rc - 3) : G.rnd(Rc + 10, 60, 5), rm = rc / 100, Rm = Rc / 100;
            const E = inside ? 0 : K * Q * 1e-9 / (rm * rm);
            const cands = inside ? [K * Q * 1e-9 / (rm * rm), K * Q * 1e-9 / (Rm * Rm), K * Q * 1e-9 * rm / (Rm ** 3)] : [0, K * Q * 1e-9 / (Rm * Rm), K * Q * 1e-9 / rm, K * Q * 1e-9 * rm / (Rm ** 3)];
            const m = G.mc(E, cands, fNC);
            return ["M", r`Un guscio sferico sottile di raggio ${T("R", Rc, cm)} porta una carica totale ${T("Q", Q, nC)} distribuita uniformemente. Quanto vale il modulo del campo elettrico a distanza ${T("r", rc, cm)} dal centro? (${kT})`, m.good, m.bad,
              inside ? r`Per $r<R$ la carica interna alla superficie gaussiana di raggio $r$ è nulla, quindi $E=0$.`
                     : r`Per $r>R$: $E=\dfrac{kQ}{r^2}=\dfrac{9\cdot10^{9}\cdot${n(Q)}\cdot10^{-9}}{(${n(rm)})^2}\approx${u(E, r`\text{N/C}`)}$.`];
          },
          // 26 potenziale di sfera conduttrice
          () => {
            const Q = G.int(2, 9), Rc = G.rnd(5, 20, 5), Rm = Rc / 100;
            const Vv = K * Q * 1e-9 / Rm;
            const m = G.mc(Vv, [0, 1.5 * Vv, Vv / Rm, Vv / 2], fV);
            return ["M", r`Una sfera conduttrice isolata di raggio ${T("R", Rc, cm)} porta una carica ${T("Q", Q, nC)}. Qual è il potenziale al suo centro, con $V(\infty)=0$? (${kT})`, m.good, m.bad,
              r`All'equilibrio il conduttore è equipotenziale, quindi $V(0)=V(R)=\dfrac{kQ}{R}=\dfrac{9\cdot10^{9}\cdot${n(Q)}\cdot10^{-9}}{${n(Rm)}}\approx${u(Vv, V)}$.`];
          },
          // 27 potenziale interno sfera uniforme
          () => {
            const q = G.int(2, 9), Rc = G.pick([10, 15, 20]), f = G.pick([0.2, 0.4, 0.5, 0.6, 0.8]), Rm = Rc / 100, rm = Rm * f;
            const Vv = K * q * 1e-9 / (2 * Rm) * (3 - f * f);
            const m = G.mc(Vv, [K * q * 1e-9 / rm, K * q * 1e-9 / Rm, 1.5 * K * q * 1e-9 / Rm, K * q * 1e-9 / (2 * Rm) * (3 + f * f)], fV);
            return ["D", r`Una sfera di raggio ${T("R", Rc, cm)} porta una carica ${T("q", q, nC)} distribuita uniformemente nel volume. Qual è il potenziale a distanza $r=${n(f * Rc)}\ \text{cm}$ dal centro, con $V(\infty)=0$? (${kT})`, m.good, m.bad,
              r`Dentro la sfera $V(r)=\dfrac{q}{8\pi\varepsilon_0R}\left(3-\dfrac{r^2}{R^2}\right)=\dfrac{kq}{2R}\left(3-${n(f * f)}\right)\approx${u(Vv, V)}$.`];
          },
          // 28 filo indefinito
          () => {
            const l = G.int(2, 9), rc = G.rnd(10, 50, 5), rm = rc / 100;
            const E = 2 * K * l * 1e-9 / rm;
            const m = G.mc(E, [K * l * 1e-9 / rm, 2 * K * l * 1e-9 / (rm * rm), K * l * 1e-9 / (rm * rm), 4 * E], fm(r`\text{V/m}`));
            return ["M", r`Un filo rettilineo indefinito ha densità lineare di carica uniforme ${T(r`\lambda`, l, r`\text{nC/m}`)}. Il modulo del campo elettrico a distanza ${T("r", rc, cm)} dal filo è: (${kT})`, m.good, m.bad,
              r`$E=\dfrac{\lambda}{2\pi\varepsilon_0r}=\dfrac{2k\lambda}{r}=\dfrac{2\cdot9\cdot10^{9}\cdot${n(l)}\cdot10^{-9}}{${n(rm)}}\approx${u(E, r`\text{V/m}`)}$.`];
          },
          // 29 piano indefinito
          () => {
            const sg = G.int(2, 9), E = sg * 1e-9 / (2 * EPS);
            const m = G.mc(E, [2 * E, sg * 1e-9 / (4 * Math.PI * EPS), sg * 1e-9 / (2 * Math.PI * EPS), E / 2], fm(r`\text{V/m}`));
            return ["F", r`Un piano indefinito ha densità superficiale di carica uniforme ${T(r`\sigma`, sg, r`\text{nC/m}^2`)}. Il modulo del campo elettrico vicino al piano è: (${epsT})`, m.good, m.bad,
              r`$E=\dfrac{\sigma}{2\varepsilon_0}=\dfrac{${n(sg)}\cdot10^{-9}}{2\cdot8{,}85\cdot10^{-12}}\approx${u(E, r`\text{V/m}`)}$, indipendente dalla distanza dal piano.`];
          },
          // 30 cilindro uniformemente carico
          () => {
            const rho = G.int(1, 9), Rc = G.int(3, 8), inside = Math.random() < 0.5;
            const rc = inside ? G.int(1, Rc - 1) : Rc + G.int(2, 10), rm = rc / 100, Rm = Rc / 100, rh = rho * 1e-6;
            const E = inside ? rh * rm / (2 * EPS) : rh * Rm * Rm / (2 * EPS * rm);
            const cands = inside ? [rh * rm / EPS, rh * Rm * Rm / (2 * EPS * rm), rh * rm / (3 * EPS), rh * rm * rm / (2 * EPS)]
                                 : [rh * Rm * Rm / (2 * EPS * rm * rm), rh * rm / (2 * EPS), rh * Rm * Rm / (EPS * rm), rh * Rm ** 3 / (3 * EPS * rm * rm)];
            const m = G.mc(E, cands, fm(r`\text{V/m}`));
            return ["D", r`Un cilindro indefinito di raggio ${T("R", Rc, cm)} è carico uniformemente in volume con densità ${T(r`\rho`, rho, r`\mu\text{C/m}^3`)}. Quanto vale il modulo del campo elettrico a distanza ${T("r", rc, cm)} dall'asse? (${epsT})`, m.good, m.bad,
              inside ? r`Gauss: $E\,2\pi rh=\dfrac{\rho\pi r^2h}{\varepsilon_0}$, quindi $E=\dfrac{\rho r}{2\varepsilon_0}\approx${u(E, r`\text{V/m}`)}$.`
                     : r`Gauss: $E\,2\pi rh=\dfrac{\rho\pi R^2h}{\varepsilon_0}$, quindi $E=\dfrac{\rho R^2}{2\varepsilon_0r}\approx${u(E, r`\text{V/m}`)}$.`];
          },
          // 32 due sfere collegate
          () => {
            let R1, R2; do { R1 = G.rnd(5, 25, 5); R2 = G.rnd(5, 25, 5); } while (R1 === R2);
            const Q = G.int(2, 9), q1 = Q * R1 / (R1 + R2);
            const m = G.mc(q1, [Q * R2 / (R1 + R2), Q / 2, Q * R1 * R1 / (R1 * R1 + R2 * R2), Q * R1 / (R1 + R2) * 2], fm(uC));
            return ["M", r`Due sfere conduttrici, di raggi ${T("R_1", R1, cm)} e ${T("R_2", R2, cm)}, molto distanti tra loro, sono collegate da un filo conduttore sottile e portano complessivamente la carica ${T("Q", Q, uC)}. All'equilibrio la carica sulla prima sfera è:`, m.good, m.bad,
              r`All'equilibrio $V_1=V_2$, cioè $\dfrac{q_1}{R_1}=\dfrac{q_2}{R_2}$. Con $q_1+q_2=Q$ si ottiene $q_1=Q\dfrac{R_1}{R_1+R_2}=${n(Q)}\cdot\dfrac{${n(R1)}}{${n(R1 + R2)}}\approx${u(q1, uC)}$.`];
          },
          // 34 condensatore piano
          () => {
            const A = G.pick([100, 200, 300, 400, 500]), h = G.int(1, 5), C = EPS * A * 1e-4 / (h * 1e-3) * 1e12;
            const m = G.mc(C, [C / 10, 10 * C, C / 2, 2 * C], fm(r`\text{pF}`));
            return ["F", r`Un condensatore piano a vuoto ha armature di area ${T(r`\Sigma`, A, r`\text{cm}^2`)} poste a distanza ${T("h", h, mm)}. Trascurando gli effetti di bordo, la capacità è: (${epsT})`, m.good, m.bad,
              r`$C=\varepsilon_0\dfrac{\Sigma}{h}=8{,}85\cdot10^{-12}\cdot\dfrac{${n(A)}\cdot10^{-4}}{${n(h)}\cdot10^{-3}}\approx${u(C, r`\text{pF}`)}$.`];
          },
          // 35 tensione su condensatore in serie
          () => {
            let C1, C2; do { C1 = G.int(1, 9); C2 = G.int(1, 9); } while (C1 === C2);
            const Vt = G.int(6, 24), V1 = Vt * C2 / (C1 + C2);
            const m = G.mc(V1, [Vt * C1 / (C1 + C2), Vt / 2, Vt * C1 * C2 / (C1 + C2), Vt], fV);
            return ["M", r`Due condensatori ${T("C_1", C1, r`\mu\text{F}`)} e ${T("C_2", C2, r`\mu\text{F}`)}, inizialmente scarichi, sono collegati in serie a un generatore da ${T("V", Vt, V)}. La tensione ai capi di $C_1$ è:`, m.good, m.bad,
              r`In serie la carica è la stessa: $q=C_{eq}V$ e $V_1=\dfrac{q}{C_1}=V\dfrac{C_2}{C_1+C_2}=${n(Vt)}\cdot\dfrac{${n(C2)}}{${n(C1 + C2)}}\approx${u(V1, V)}$.`];
          },
          // 36 rete di condensatori
          () => {
            const C1 = G.int(1, 9), C2 = G.int(1, 9), C3 = G.int(1, 9), S = C1 + C2;
            const Ce = S * C3 / (S + C3);
            const m = G.mc(Ce, [C1 + C2 + C3, C1 * C2 / S + C3, 1 / (1 / C1 + 1 / C2 + 1 / C3), (C1 + C3) * C2 / (C1 + C2 + C3)], fm(r`\mu\text{F}`));
            return ["D", r`Due condensatori ${T("C_1", C1, r`\mu\text{F}`)} e ${T("C_2", C2, r`\mu\text{F}`)} sono collegati in parallelo; questo gruppo è collegato in serie a un terzo condensatore ${T("C_3", C3, r`\mu\text{F}`)}. La capacità equivalente è:`, m.good, m.bad,
              r`Il parallelo vale $C_1+C_2=${n(S)}\ \mu\text{F}$; in serie con $C_3$: $C_{eq}=\dfrac{(C_1+C_2)C_3}{C_1+C_2+C_3}=\dfrac{${n(S)}\cdot${n(C3)}}{${n(S + C3)}}\approx${u(Ce, r`\mu\text{F}`)}$.`];
          },
          // 37 energia del condensatore
          () => {
            const C = G.int(2, 9), Vt = G.rnd(10, 50, 5), U = 0.5 * C * Vt * Vt;
            const m = G.mc(U, [C * Vt * Vt, C * Vt / 2, C * Vt * Vt / 4, 2 * C * Vt * Vt], fuJ);
            return ["F", r`Un condensatore ${T("C", C, r`\mu\text{F}`)} è carico alla tensione ${T("V", Vt, V)}. L'energia immagazzinata è:`, m.good, m.bad,
              r`$U_e=\tfrac12CV^2=\tfrac12\cdot${n(C)}\ \mu\text{F}\cdot(${n(Vt)}\ \text{V})^2=${u(U, r`\mu\text{J}`)}$.`];
          },
          // 39 allontanamento armature
          () => {
            const nn = G.pick([2, 3, 4]), iso = Math.random() < 0.5;
            const f = (s) => "$U'=" + s + "$";
            const A = f(nn + r`\,U`), B = f(r`U/` + nn), C2 = f(nn * nn + r`\,U`), D2 = f(r`U/` + nn * nn);
            const m = iso ? mcs(A, [B, C2, D2]) : mcs(B, [A, D2, C2]);
            return ["D", r`Un condensatore piano a vuoto ha energia immagazzinata $U$. Si aumenta di un fattore $${nn}$ la distanza tra le armature${iso ? r`, dopo averlo scollegato dal generatore (carica costante)` : r`, mantenendolo collegato al generatore (tensione costante)`}. La nuova energia è:`, m.good, m.bad,
              iso ? r`La capacità diventa $C/${nn}$; con $q$ costante, $U=\dfrac{q^2}{2C}$ aumenta di un fattore $${nn}$.`
                  : r`La capacità diventa $C/${nn}$; con $V$ costante, $U=\tfrac12CV^2$ diminuisce di un fattore $${nn}$.`];
          },
          // 40 carica di polarizzazione
          () => {
            const s0 = G.int(2, 9), k = G.int(2, 8), sp = s0 * (k - 1) / k;
            const m = G.mc(sp, [s0 / k, (k - 1) * s0, k * s0, s0 * (k + 1) / k, s0 / (k - 1)], fm(r`\text{nC/m}^2`));
            return ["D", r`Le armature di un condensatore piano portano una densità di carica libera ${T(r`\sigma_0`, s0, r`\text{nC/m}^2`)}. Lo spazio tra le armature viene riempito con un dielettrico lineare omogeneo di costante relativa $k=${k}$. La densità superficiale di carica di polarizzazione sulle facce del dielettrico vale (in modulo):`, m.good, m.bad,
              r`$\sigma_p=\dfrac{k-1}{k}\sigma_0=\dfrac{${k - 1}}{${k}}\cdot${n(s0)}\ \text{nC/m}^2\approx${u(sp, r`\text{nC/m}^2`)}$.`];
          },
          // 41 polarizzazione
          () => {
            const Ek = G.int(1, 9) * 10, k = G.int(2, 9), E = Ek * 1e3;
            const P = EPS * (k - 1) * E * 1e6;
            const m = G.mc(P, [EPS * k * E * 1e6, EPS * (k + 1) * E * 1e6, EPS * (k - 1) * E / k * 1e6, EPS * E / (k - 1) * 1e6], fm(r`\mu\text{C/m}^2`));
            return ["M", r`In un dielettrico lineare con costante relativa $k=${k}$ il campo elettrico ha modulo ${T("E", Ek, r`\text{kV/m}`)}. Il modulo della polarizzazione $P$ è: (${epsT})`, m.good, m.bad,
              r`$P=\varepsilon_0(k-1)E=8{,}85\cdot10^{-12}\cdot${k - 1}\cdot${n(E)}\ \text{V/m}\approx${u(P, r`\mu\text{C/m}^2`)}$.`];
          },
          // 42 rifrazione delle linee di campo
          () => {
            const k1 = G.pick([1, 2, 3]), k2 = G.pick([4, 5, 6, 8]), th1 = G.pick([20, 30, 40, 50]);
            const rd = Math.PI / 180, rat = k2 / k1;
            const th2 = Math.atan(rat * Math.tan(th1 * rd)) / rd;
            const m = G.mc(th2, [Math.atan(Math.tan(th1 * rd) / rat) / rd, 90 - th2, Math.asin(Math.sin(th1 * rd) / rat) / rd, th1 * rat > 85 ? th1 + 20 : th1 * rat], (x) => "$" + Math.round(x) + r`^\circ$`);
            return ["D", r`Il campo elettrico attraversa la superficie di separazione tra due dielettrici lineari con costanti relative $k_1=${k1}$ e $k_2=${k2}$, senza cariche libere. Nel primo mezzo la direzione del campo forma un angolo $\theta_1=${th1}^\circ$ con la normale alla superficie. L'angolo $\theta_2$ nel secondo mezzo è circa:`, m.good, m.bad,
              r`Si conservano $E_t$ e $D_n$: $\dfrac{\tan\theta_1}{\tan\theta_2}=\dfrac{k_1}{k_2}$. Quindi $\tan\theta_2=\dfrac{${k2}}{${k1}}\tan${th1}^\circ$ e $\theta_2\approx${Math.round(th2)}^\circ$.`];
          },
          // 43 condensatore sferico
          () => {
            const R1c = G.int(2, 8), R2c = R1c + G.int(1, 4), R1 = R1c / 100, R2 = R2c / 100, f4 = 4 * Math.PI * EPS * 1e12;
            const C = f4 * R1 * R2 / (R2 - R1);
            const m = G.mc(C, [f4 * R1 * R2 / (R1 + R2), f4 * R2, f4 * (R2 - R1), f4 * R1, f4 * (R1 + R2), f4 * R1 * R2 / (R2 - R1) * 2], fm(r`\text{pF}`));
            return ["D", r`Un condensatore sferico a vuoto ha armature concentriche di raggi ${T("R_1", R1c, cm)} e ${T("R_2", R2c, cm)}. La sua capacità è: (${epsT})`, m.good, m.bad,
              r`$C=4\pi\varepsilon_0\dfrac{R_1R_2}{R_2-R_1}=4\pi\cdot8{,}85\cdot10^{-12}\cdot\dfrac{${n(R1)}\cdot${n(R2)}}{${n(R2 - R1)}}\approx${u(C, r`\text{pF}`)}$.`];
          },
          // 44 condensatore cilindrico
          () => {
            const R1 = G.int(1, 3), mm_ = G.pick([2, 3, 4, 5, 6]), R2 = R1 * mm_, f2 = 2 * Math.PI * EPS * 1e12;
            const Cd = f2 / Math.log(mm_);
            const m = G.mc(Cd, [f2 / Math.log10(mm_), 2 * f2 / Math.log(mm_), f2 / (mm_ - 1), f2 * Math.log(mm_)], fm(r`\text{pF/m}`));
            return ["D", r`Un condensatore cilindrico a vuoto, trascurando gli effetti di bordo, ha armature coassiali di raggi ${T("R_1", R1, mm)} e ${T("R_2", R2, mm)}. La capacità per unità di lunghezza è: (${epsT})`, m.good, m.bad,
              r`$C_d=\dfrac{2\pi\varepsilon_0}{\ln(R_2/R_1)}=\dfrac{2\pi\cdot8{,}85\cdot10^{-12}}{\ln${mm_}}\approx${u(Cd, r`\text{pF/m}`)}$.`];
          },
          // 45 campo uniforme tra armature
          () => {
            const Vt = G.pick([100, 200, 300, 400, 500, 600]), h = G.int(1, 5), E = Vt / (h * 1e-3);
            const m = G.mc(E, [E / 1e3, Vt * h * 1e-3, E / 2, 2 * E], fm(r`\text{V/m}`));
            return ["F", r`Tra le armature piane di un condensatore, distanti ${T("h", h, mm)}, c'è una differenza di potenziale ${T("V", Vt, V)}. Trascurando gli effetti di bordo, il campo elettrico tra le armature ha modulo:`, m.good, m.bad,
              r`Il campo è uniforme: $E=\dfrac{V}{h}=\dfrac{${n(Vt)}\ \text{V}}{${n(h)}\cdot10^{-3}\ \text{m}}=${u(E, r`\text{V/m}`)}$.`];
          },
          // 47 lastra conduttrice
          () => {
            const h = G.pick([4, 5, 6, 8, 10]), s = G.int(1, h - 1), V0 = G.rnd(100, 500, 50);
            const Vn = V0 * (h - s) / h;
            const m = G.mc(Vn, [V0 * s / h, V0 * (h + s) / h, V0 * h / (h - s), V0], fV);
            return ["M", r`Un condensatore piano a vuoto, isolato (carica costante), ha armature distanti ${T("h", h, mm)} e differenza di potenziale ${T("V_0", V0, V)}. Si inserisce tra le armature, parallelamente ad esse e senza toccarle, una lastra conduttrice di spessore ${T("s", s, mm)}. La nuova differenza di potenziale è:`, m.good, m.bad,
              r`Il campo $E_0$ non cambia (stessa carica) ed è nullo nella lastra: $V=E_0(h-s)=V_0\dfrac{h-s}{h}=${n(V0)}\cdot\dfrac{${h - s}}{${h}}\approx${u(Vn, V)}$.`];
          },
          // 49 Poisson
          () => {
            const a = G.int(1, 6), b = G.int(1, 6), c = G.int(1, 6), S = a + b + c, co = (z) => (z === 1 ? "" : z);
            const rho = -2 * EPS * S;
            const m = G.mc(rho, [2 * EPS * S, -EPS * S, EPS * S, -4 * EPS * S], fm(r`\text{C/m}^3`));
            return ["D", r`In una regione il potenziale elettrostatico è $V(x,y,z)=${co(a)}x^2+${co(b)}y^2+${co(c)}z^2$ (in volt, coordinate in metri). La densità volumica di carica nella regione è: (${epsT})`, m.good, m.bad,
              r`Equazione di Poisson: $\nabla^2V=-\dfrac{\rho}{\varepsilon_0}$. Qui $\nabla^2V=2(${a}+${b}+${c})=${2 * S}\ \text{V/m}^2$, quindi $\rho=-\varepsilon_0\nabla^2V=-2\varepsilon_0\cdot${S}\approx${u(rho, r`\text{C/m}^3`)}$.`];
          }
        ];
      })()

    ]
  });
