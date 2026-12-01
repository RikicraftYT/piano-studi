registerTopic("segnali", {
  name: "Sistemi, segnali e interruttori",
  blurb: "Cap. 1–2 · Componenti lineari e non lineari, generatori pilotati, sistema elettronico, sensori e termistore NTC, segnali analogici e digitali, serie di Fourier e banda, campionamento e quantizzazione, interruttore ideale e reale, relè, interruttori elettronici",
  questions: (() => {
    const n = G.n, u = G.u, int = G.int, pick = G.pick;
    const F = (unit) => (x) => "$" + u(x, unit) + "$";
    // errate di riserva con lo stesso segno della corretta (evita i valori opposti aggiunti da G.mc)
    const MC = (c, cands, fmt) => G.mc(c, cands.concat([c * 2, c / 2, c * 1.5, c * 3]), fmt);
    const V = F(r`\text{V}`), mV = F(r`\text{mV}`), mA = F(r`\text{mA}`), W = F(r`\text{W}`), kO = F(r`\text{k}\Omega`);
    const GC = F(r`{}^\circ\text{C}`), DB = F(r`\text{dB}`), RS = F(r`\text{rad/s}`), MS = F(r`\text{ms}`);
    const NUM = (x) => "$" + n(x, 4) + "$";
    const rd = (x) => Math.round(x * 1000) / 1000;
    const mcs = (good, cands) => {
      const seen = new Set([good]), bad = [];
      for (const s of cands) { if (!seen.has(s)) { seen.add(s); bad.push(s); } if (bad.length === 3) break; }
      if (bad.length < 3) throw new Error("mcs: servono 3 errate distinte per " + good);
      return { good, bad };
    };
    const T0 = 298.15;
    return [
      /* ---------- componenti lineari e non lineari ---------- */
      ["F", r`Quando un componente si dice lineare?`,
        r`quando tensione e corrente sono legate da una proporzionalità, o da derivate e integrali`, [r`quando la sua caratteristica è una retta qualsiasi, anche non passante per l'origine`, r`quando dissipa una potenza proporzionale alla corrente`, r`quando la sua resistenza cresce linearmente con la temperatura`],
        r`Lineare significa che raddoppiando la tensione raddoppia la corrente. Sono lineari, nel modello ideale, $v=Ri$, $v=L\,di/dt$ e $i=C\,dv/dt$: derivate e integrali sono operazioni lineari.`],
      ["F", r`Quale di questi componenti è non lineare?`,
        r`il diodo`, [r`il condensatore ideale`, r`l'induttore ideale`, r`il resistore ideale`],
        r`Il diodo ha una caratteristica esponenziale. Resistore, induttore e condensatore ideali sono lineari.`],
      ["D", r`Perché un trasformatore reale con nucleo in ferro è considerato non lineare?`,
        r`per la saturazione e l'isteresi del nucleo`, [r`perché ha due avvolgimenti`, r`perché funziona solo in alternata`, r`perché la sua resistenza cambia con la frequenza`],
        r`È il nucleo di ferro a rompere la linearità: satura e presenta isteresi. Il trasformatore ideale sarebbe lineare.`],
      ["M", r`Perché il termistore è un componente non lineare?`,
        r`perché la sua resistenza dipende dalla temperatura, e quindi anche dalla potenza che dissipa`, [r`perché conduce in un solo verso`, r`perché ha una caratteristica a gradino`, r`perché contiene un generatore interno`],
        r`È un resistore costruito apposta per cambiare resistenza con la temperatura: per descriverlo non basta un numero $R$, serve tutta la curva.`],
      ["M", r`Com'è fatta la caratteristica corrente-tensione di un resistore lineare?`,
        r`una retta passante per l'origine, con pendenza $1/R$`, [r`una retta orizzontale ad altezza $R$`, r`un'esponenziale crescente`, r`una retta verticale in corrispondenza di $v=R$`],
        r`Da $i=v/R$: nel grafico con $v$ in ascissa e $i$ in ordinata è una retta per l'origine di pendenza $1/R$.`],
      ["M", r`Un resistore a strato metallico reale è perfettamente lineare?`,
        r`no: la linearità è un'approssimazione, valida finché si resta in un certo intervallo di funzionamento`, [r`sì, per costruzione`, r`sì, ma solo in continua`, r`no: è sempre fortemente non lineare e va descritto con la sua curva`],
        r`La resistenza cambia un po' con temperatura, tensione e frequenza: lo si tratta come lineare con buona approssimazione.`],
      ["F", r`Un generatore di tensione ideale:`,
        r`mantiene ai suoi capi una tensione fissa, qualunque sia la corrente richiesta`, [r`eroga una corrente fissa, qualunque sia la tensione`, r`ha una tensione proporzionale alla corrente erogata`, r`ha una tensione che dipende da un'altra grandezza del circuito`],
        r`Nel grafico tensione-corrente la sua caratteristica è una retta verticale in corrispondenza di $V_0$.`],
      ["F", r`Un generatore di corrente ideale:`,
        r`impone la corrente, qualunque sia la tensione ai suoi capi`, [r`impone la tensione, qualunque sia la corrente`, r`impone la potenza erogata`, r`eroga corrente solo se la tensione è positiva`],
        r`È il duale del generatore di tensione: la tensione ai suoi capi la decide il resto del circuito.`],

      /* ---------- generatori pilotati ---------- */
      ["F", r`Che cos'è un generatore pilotato (o dipendente)?`,
        r`un generatore il cui valore dipende da una tensione o corrente presente in un'altra parte del circuito`, [r`un generatore regolabile a mano`, r`un generatore che si accende solo quando arriva un comando digitale`, r`un generatore il cui valore dipende dalla corrente che esso stesso eroga`],
        r`La grandezza che lo comanda si chiama grandezza di pilotaggio. È il mattone dei modelli di transistori e amplificatori.`],
      ["F", r`Che cosa indica la sigla VCCS?`,
        r`un generatore di corrente controllato in tensione`, [r`un generatore di tensione controllato in corrente`, r`un generatore di tensione controllato in tensione`, r`un generatore di corrente controllato in corrente`],
        r`Voltage Controlled Current Source: $i_o=G_m\,v_{in}$, con $G_m$ transconduttanza.`],
      ["M", r`In un generatore CCVS, $v_o=R_m\,i_{in}$. In che unità si misura $R_m$ e come si chiama?`,
        r`in ohm; si chiama transresistenza`, [r`in siemens; si chiama transconduttanza`, r`è adimensionale; si chiama guadagno di tensione`, r`è adimensionale; si chiama guadagno di corrente`],
        r`È una tensione divisa per una corrente, come una resistenza, ma tra due punti diversi del circuito: da qui il prefisso "trans".`],
      ["M", r`In un generatore VCCS, $i_o=G_m\,v_{in}$. In che unità si misura $G_m$?`,
        r`in siemens`, [r`in ohm`, r`in volt`, r`è adimensionale`],
        r`$G_m$ è una corrente divisa per una tensione: una transconduttanza, misurata in siemens.`],
      ["D", r`Un transistore in zona attiva, all'uscita, si comporta come un generatore di corrente comandato dalla tensione base-emettitore. Di quale generatore pilotato si tratta?`,
        r`VCCS, con coefficiente in siemens`, [r`CCVS, con coefficiente in ohm`, r`VCVS, con coefficiente adimensionale`, r`CCCS, con coefficiente in siemens`],
        r`Uscita in corrente, comando in tensione: generatore di corrente pilotato in tensione. Il coefficiente è una transconduttanza.`],
      ["D", r`Quali dei quattro generatori pilotati hanno un coefficiente adimensionale?`,
        r`VCVS (guadagno di tensione $k_v$) e CCCS (guadagno di corrente $k_i$)`, [r`CCVS e VCCS`, r`VCVS e CCVS`, r`VCCS e CCCS`],
        r`Quando uscita e pilotaggio sono la stessa grandezza (tensione/tensione o corrente/corrente) il rapporto non ha dimensioni.`],
      ["M", r`Negli schemi, come si riconosce un generatore dipendente?`,
        r`ha il simbolo a rombo: con i segni $+/-$ è di tensione, con la freccia è di corrente`, [r`ha il simbolo a cerchio con una sinusoide`, r`ha il simbolo a rombo: con la freccia è di tensione, con $+/-$ è di corrente`, r`è disegnato tratteggiato`],
        r`Il rombo distingue i generatori pilotati da quelli indipendenti, disegnati con il cerchio.`],

      /* ---------- che cosa fa l'elettronica, sistema ---------- */
      ["F", r`Quali sono i tre grandi problemi di cui si occupa l'Elettronica?`,
        r`elaborare segnali, trasmettere informazione, convertire energia elettrica`, [r`produrre energia, trasportarla, distribuirla`, r`misurare, memorizzare, stampare`, r`progettare motori, freni e trasmissioni`],
        r`Il manuale tratta soprattutto il primo (elaborazione) e il terzo (conversione di energia, per esempio negli alimentatori).`],
      ["F", r`In un sistema elettronico di controllo, in quali tre passi si articola il controllo?`,
        r`misurare (sensori), decidere (unità di controllo), agire (attuatori)`, [r`alimentare, amplificare, filtrare`, r`campionare, quantizzare, codificare`, r`misurare, memorizzare, trasmettere`],
        r`I sensori trasformano la grandezza fisica in tensione, la ECU calcola i comandi, gli attuatori li traducono in un'azione fisica.`],
      ["F", r`Che cosa fa un attuatore?`,
        r`trasforma un comando elettrico in un'azione fisica, come aprire una valvola`, [r`trasforma una grandezza fisica in una tensione`, r`fornisce l'energia a tutto il sistema`, r`converte i segnali analogici in digitali`],
        r`$A: v_{out}\to$ grandezza fisica. Il percorso inverso lo fa il sensore.`],
      ["F", r`Nello schema di un sistema elettronico, che cosa indicano le sigle ECU e PS?`,
        r`l'unità elettronica di controllo e l'alimentatore`, [r`il sensore e l'attuatore`, r`il convertitore A/D e il convertitore D/A`, r`il microprocessore e la memoria`],
        r`ECU: Electronic Control Unit. PS: Power Supply, che dà energia a tutta l'elettronica.`],
      ["M", r`Perché nella ECU servono circuiti di ingresso e di uscita attorno al microprocessore?`,
        r`perché il microprocessore lavora con segnali digitali, mentre sensori e attuatori sono quasi sempre analogici`, [r`perché il microprocessore non può essere alimentato direttamente`, r`perché servono a memorizzare il programma`, r`perché i sensori forniscono segnali troppo veloci`],
        r`I circuiti di ingresso e di uscita fanno da traduttori tra il mondo analogico e quello digitale.`],
      ["F", r`Di quali due parti è fatto un sensore?`,
        r`un trasduttore e un circuito di condizionamento`, [r`un attuatore e un amplificatore`, r`un microprocessore e una memoria`, r`un raddrizzatore e un filtro`],
        r`Il trasduttore trasforma la grandezza fisica in una grandezza elettrica; il condizionamento la trasforma in una tensione leggibile dal resto del sistema.`],
      ["M", r`In un sensore di temperatura a termistore, qual è il ruolo del circuito di condizionamento?`,
        r`trasformare la variazione di resistenza del termistore in una tensione`, [r`trasformare la temperatura in resistenza`, r`riscaldare il termistore fino alla temperatura di riferimento`, r`convertire la tensione in un numero binario`],
        r`Il termistore dà una resistenza, ma la ECU legge tensioni: il modo più semplice è un partitore con un resistore fisso $R_B$.`],

      /* ---------- termistore NTC ---------- */
      ["F", r`Che cosa significa la sigla NTC di un termistore?`,
        r`coefficiente di temperatura negativo: la resistenza diminuisce quando la temperatura aumenta`, [r`la resistenza aumenta quando la temperatura aumenta`, r`la resistenza non dipende dalla temperatura`, r`la tensione diminuisce quando la corrente aumenta`],
        r`Negative Temperature Coefficient: $R_T=R_0\exp\!\left[B\left(\tfrac1T-\tfrac1{T_0}\right)\right]$ scende sotto $R_0$ se $T>T_0$.`],
      ["M", r`Nella legge del termistore $R_T=R_0\exp\!\left[B\left(\tfrac1T-\tfrac1{T_0}\right)\right]$, in che unità va espressa $T$?`,
        r`in kelvin`, [r`in gradi Celsius`, r`in kelvin o Celsius indifferentemente`, r`in gradi Fahrenheit`],
        r`$T$ è la temperatura assoluta. Anche $T_0$ (di solito $25\ {}^\circ\text{C}=298{,}15\ \text{K}$) va in kelvin.`],
      ["M", r`Che cosa rappresenta il parametro $B$ nella legge del termistore NTC e qual è il suo ordine di grandezza?`,
        r`un parametro del materiale dato dal costruttore, tipicamente tra $3000$ e $5000\ \text{K}$`, [r`la resistenza a $25\ {}^\circ\text{C}$, tipicamente $10\ \text{k}\Omega$`, r`la temperatura di riferimento, tipicamente $298\ \text{K}$`, r`un coefficiente adimensionale tra $1$ e $2$`],
        r`$B$ ha le dimensioni di una temperatura (moltiplica $1/T$ all'esponente). $R_0$ è invece la resistenza alla temperatura di riferimento $T_0$.`],
      ["M", r`Un termistore NTC con $R_0=10\ \text{k}\Omega$ a $25\ {}^\circ\text{C}$ ha in un certo istante $R_T=15\ \text{k}\Omega$. Che cosa si può dire della temperatura?`,
        r`è minore di $25\ {}^\circ\text{C}$`, [r`è maggiore di $25\ {}^\circ\text{C}$`, r`è esattamente $25\ {}^\circ\text{C}$`, r`non si può dire senza conoscere $B$`],
        r`In un NTC la resistenza cresce quando la temperatura scende: $R_T>R_0$ implica $T<T_0$. $B$ serve solo per il valore esatto.`],
      ["M", r`Perché la tensione letta su un termistore NTC non si converte in temperatura con una semplice proporzione?`,
        r`perché il termistore è molto sensibile ma anche molto non lineare: serve la formula esatta o una tabella`, [r`perché la tensione è troppo piccola`, r`perché il partitore introduce un offset costante`, r`perché la relazione è lineare solo sopra $100\ {}^\circ\text{C}$`],
        r`Attorno alla temperatura ambiente la curva è molto ripida e curva: si usa $\tfrac1T=\tfrac1{T_0}+\tfrac1B\ln\tfrac{R_T}{R_0}$.`],
      ["D", r`Un termistore NTC $R_T$ è in serie a un resistore fisso $R_B$, alimentati con $V_{PS}$; si legge la tensione $V_T$ ai capi del termistore. Se la temperatura aumenta, $V_T$:`,
        r`diminuisce, perché $R_T$ diminuisce`, [r`aumenta, perché $R_T$ aumenta`, r`aumenta, perché $R_T$ diminuisce`, r`resta costante, perché $V_{PS}$ è costante`],
        r`$V_T=V_{PS}\dfrac{R_T}{R_T+R_B}$ cresce con $R_T$. In un NTC, se $T$ sale $R_T$ scende, quindi scende anche $V_T$.`],
      ["D", r`Nel partitore del termistore, $V_T=V_{PS}\dfrac{R_T}{R_T+R_B}$. Come si ricava $R_T$ dalla tensione misurata?`,
        r`$R_T=\dfrac{R_B}{V_{PS}/V_T-1}$`, [r`$R_T=R_B\left(\dfrac{V_{PS}}{V_T}-1\right)$`, r`$R_T=R_B\dfrac{V_T}{V_{PS}}$`, r`$R_T=\dfrac{R_B}{V_T/V_{PS}-1}$`],
        r`$\dfrac{V_{PS}}{V_T}=\dfrac{R_T+R_B}{R_T}=1+\dfrac{R_B}{R_T}$, da cui $R_T=\dfrac{R_B}{V_{PS}/V_T-1}$.`],

      /* ---------- segnali analogici, sinusoide, Fourier ---------- */
      ["F", r`Che cosa caratterizza un segnale analogico?`,
        r`varia con continuità nel tempo e può assumere qualunque valore in un certo intervallo`, [r`può assumere solo due valori`, r`cambia valore solo in istanti precisi`, r`è sempre periodico`],
        r`L'intervallo tra il valore minimo e il massimo che può assumere si chiama dinamica (o range).`],
      ["F", r`Che cos'è la dinamica (range) di un segnale analogico?`,
        r`l'intervallo tra il suo valore minimo e il suo valore massimo`, [r`la sua velocità di variazione`, r`l'intervallo di frequenze che contiene`, r`il numero di livelli con cui viene quantizzato`],
        r`È l'escursione dei valori del segnale. L'intervallo di frequenze è invece la banda.`],
      ["F", r`Quali sono le tre caratteristiche di una sinusoide $v(t)=A\sin(\omega_0t+\varphi)$?`,
        r`l'ampiezza $A$, il periodo $T$ (o la frequenza $f_0=1/T$) e la fase $\varphi$`, [r`il valor medio, la banda e la dinamica`, r`l'ampiezza, la banda e il numero di armoniche`, r`il valore efficace, il duty cycle e la fase`],
        r`Con $\omega_0=2\pi f_0=2\pi/T$.`],
      ["M", r`Come appare una sinusoide di ampiezza $A$ e frequenza $f_0$ nel dominio delle frequenze?`,
        r`come una sola riga verticale, alta $A$, alla frequenza $f_0$`, [r`come una serie di righe a $f_0$, $3f_0$, $5f_0$, …`, r`come una curva continua su tutte le frequenze`, r`come una riga a frequenza zero alta $A$`],
        r`Il dominio delle frequenze dice quali frequenze sono presenti e con quale ampiezza: la sinusoide ne contiene una sola.`],
      ["M", r`Che cosa afferma, in sostanza, la serie di Fourier?`,
        r`ogni segnale periodico si può scrivere come somma di sinusoidi a frequenze multiple della frequenza del segnale`, [r`ogni segnale si può scrivere come somma di onde quadre`, r`ogni segnale periodico contiene solo armoniche dispari`, r`ogni segnale periodico ha valor medio nullo`],
        r`$v(t)=a_0+\sum_n\left[a_n\cos(n\omega_0t)+b_n\sin(n\omega_0t)\right]$: è come un accordo fatto da una nota fondamentale e dai suoi armonici.`],
      ["F", r`Nella serie di Fourier di un segnale periodico, che cosa rappresenta il coefficiente $a_0$?`,
        r`il valor medio del segnale`, [r`l'ampiezza della fondamentale`, r`il valore di picco del segnale`, r`la fase della fondamentale`],
        r`$a_0=\dfrac1T\displaystyle\int_{-T/2}^{T/2}v(t)\,dt$: è la parte costante del segnale.`],
      ["F", r`Nella serie di Fourier, che cos'è l'armonica fondamentale?`,
        r`il termine con $n=1$, alla stessa frequenza del segnale`, [r`il termine costante $a_0$`, r`l'armonica di ampiezza maggiore, qualunque sia $n$`, r`il termine con $n=2$`],
        r`I termini con $n=2,3,\dots$ sono le armoniche superiori, a frequenze doppie, triple, …`],
      ["D", r`Un'onda quadra pari (vale $+V_0$ per $|t|<T/4$ e $-V_0$ altrove nel periodo). Quali coefficienti di Fourier sono nulli e perché?`,
        r`tutti i $b_n$, perché il segnale è pari e contiene solo coseni`, [r`tutti gli $a_n$, perché il segnale è pari e contiene solo seni`, r`nessuno: un'onda quadra contiene tutte le componenti`, r`solo $a_0$, perché il segnale è periodico`],
        r`Un segnale simmetrico rispetto all'asse verticale si costruisce solo con coseni. Inoltre $a_0=0$ perché sta sopra lo zero quanto sta sotto.`],
      ["M", r`Quali armoniche contiene un'onda quadra pari a valor medio nullo?`,
        r`solo quelle dispari ($f_0$, $3f_0$, $5f_0$, …), con ampiezze che calano come $1/n$`, [r`solo quelle pari, con ampiezze costanti`, r`tutte, con ampiezze che calano come $1/n^2$`, r`solo la fondamentale`],
        r`$v(t)=\dfrac{4V_0}{\pi}\left[\cos\omega_0t-\tfrac13\cos3\omega_0t+\tfrac15\cos5\omega_0t-\dots\right]$.`],
      ["D", r`Quanto vale l'ampiezza della fondamentale di un'onda quadra pari di ampiezza $V_0$?`,
        r`$\dfrac{4}{\pi}V_0\approx1{,}27\,V_0$`, [r`$V_0$`, r`$\dfrac{2}{\pi}V_0\approx0{,}64\,V_0$`, r`$\dfrac{V_0}{\sqrt2}\approx0{,}71\,V_0$`],
        r`Le ampiezze delle armoniche sono $1{,}27V_0$, $0{,}42V_0$, $0{,}25V_0$, …: la fondamentale supera addirittura l'ampiezza dell'onda.`],
      ["D", r`Nello sviluppo dell'onda quadra compare $-\tfrac13\cos(3\omega_0t)$. Che cosa significa il segno meno?`,
        r`equivale a una sinusoide sfasata di $180^\circ$`, [r`che quell'armonica ha frequenza negativa`, r`che quell'armonica va sottratta al valor medio`, r`che quell'armonica è in quadratura (sfasata di $90^\circ$)`],
        r`$-\cos x=\cos(x+\pi)$: il segno compare nello spettro delle fasi.`],
      ["M", r`Approssimando un'onda quadra con un numero finito di armoniche, che cosa resta sempre vicino ai salti?`,
        r`delle piccole oscillazioni (fenomeno di Gibbs)`, [r`un gradino perfettamente verticale`, r`un valor medio diverso da zero`, r`una componente continua`],
        r`Più armoniche si aggiungono più i fronti diventano ripidi, ma vicino ai salti restano piccole oscillazioni.`],
      ["D", r`Un circuito taglia le frequenze alte di un'onda quadra. Che cosa succede ai fronti del segnale in uscita?`,
        r`vengono arrotondati, perché un segnale che cambia bruscamente contiene frequenze alte`, [r`diventano più ripidi`, r`restano identici, cambia solo l'ampiezza`, r`spariscono: l'uscita diventa costante`],
        r`I fronti ripidi sono fatti dalle armoniche alte: se il circuito le elimina, il segnale si arrotonda.`],
      ["F", r`Che cos'è la banda di un segnale?`,
        r`l'intervallo di frequenze in cui si trovano le sue componenti importanti`, [r`l'intervallo tra il suo valore minimo e massimo`, r`la frequenza della sua armonica fondamentale`, r`il numero di bit con cui è codificato`],
        r`Per esempio i suoni udibili occupano la banda da $20\ \text{Hz}$ a $20\ \text{kHz}$.`],
      ["M", r`Qual è la banda dei suoni udibili?`,
        r`da $20\ \text{Hz}$ a $20\ \text{kHz}$`, [r`da $0$ a $50\ \text{Hz}$`, r`da $20\ \text{kHz}$ a $20\ \text{MHz}$`, r`da $1\ \text{kHz}$ a $4\ \text{kHz}$`],
        r`È l'esempio di banda citato nel manuale.`],
      ["M", r`Perché il concetto di banda è fondamentale nel progetto di un circuito?`,
        r`perché, per trattare un segnale senza deformarlo, il circuito deve funzionare bene su tutte le frequenze della sua banda`, [r`perché determina la tensione di alimentazione necessaria`, r`perché fissa il numero di bit del convertitore`, r`perché indica il valor medio del segnale`],
        r`Se il circuito attenua una parte della banda, alcune componenti si perdono e il segnale cambia forma.`],

      /* ---------- digitale, conversione ---------- */
      ["F", r`Che cos'è un segnale digitale?`,
        r`una sequenza di simboli che cambiano solo in istanti precisi; nella codifica binaria i simboli sono 0 e 1`, [r`un segnale che varia con continuità e può assumere qualsiasi valore`, r`un segnale sinusoidale ad alta frequenza`, r`un segnale con valor medio nullo`],
        r`Fisicamente è una tensione che può stare su due livelli, uno per ciascun simbolo.`],
      ["M", r`Perché i microprocessori lavorano con segnali digitali, anche se il mondo fisico è analogico?`,
        r`perché sono molto più facili da memorizzare, elaborare e trasmettere senza errori: basta distinguere "alto" da "basso"`, [r`perché contengono più informazione dei segnali analogici a parità di banda`, r`perché non hanno bisogno di alimentazione`, r`perché i sensori forniscono già segnali digitali`],
        r`Non serve leggere un valore preciso, solo decidere tra due livelli: il segnale resiste meglio ai disturbi.`],
      ["F", r`Quali sono i due passi per trasformare un segnale analogico in digitale?`,
        r`campionamento e quantizzazione`, [r`raddrizzamento e filtraggio`, r`amplificazione e modulazione`, r`campionamento e raddrizzamento`],
        r`Si legge il valore a intervalli regolari (campionamento) e lo si arrotonda al livello rappresentabile più vicino, codificandolo in binario (quantizzazione).`],
      ["D", r`Nel campionamento di un segnale analogico, che cosa si perde?`,
        r`quello che succede tra una lettura e l'altra`, [r`il valore esatto di ogni lettura, per l'arrotondamento`, r`la componente continua del segnale`, r`niente: il campionamento non perde informazione in nessun caso`],
        r`L'arrotondamento dei valori letti è invece l'errore di quantizzazione, dovuto al secondo passo.`],
      ["M", r`Che cos'è l'errore di quantizzazione?`,
        r`l'errore dovuto all'arrotondamento di ogni valore letto al livello rappresentabile più vicino`, [r`l'errore dovuto alla perdita dei valori tra un campione e l'altro`, r`l'errore del sensore nella misura della grandezza fisica`, r`il ritardo tra la lettura e la conversione`],
        r`Con un numero finito di bit i livelli sono finiti: ogni campione viene arrotondato, con un piccolo errore.`],
      ["D", r`Qual è l'ordine dei blocchi nella catena di acquisizione, dal sensore al microprocessore?`,
        r`sensore, filtro, amplificatore, Sample & Hold, ADC, microprocessore`, [r`sensore, ADC, filtro, amplificatore, Sample & Hold, microprocessore`, r`sensore, Sample & Hold, DAC, filtro, microprocessore`, r`sensore, amplificatore, DAC, filtro, microprocessore`],
        r`Il convertitore analogico-digitale (ADC) è l'ultimo blocco prima del microprocessore; il S/H gli fornisce un valore fermo.`],
      ["F", r`A che cosa serve il circuito Sample & Hold nella catena di acquisizione?`,
        r`a "congelare" il valore del segnale durante la lettura del convertitore`, [r`a eliminare le frequenze troppo alte`, r`ad amplificare il segnale del sensore`, r`a convertire il segnale digitale in analogico`],
        r`Preleva il valore del segnale e lo mantiene costante mentre l'ADC lo converte.`],
      ["M", r`Nella catena di uscita, dal microprocessore all'attuatore, quale convertitore si incontra?`,
        r`il convertitore digitale-analogico (DAC)`, [r`il convertitore analogico-digitale (ADC)`, r`il raddrizzatore`, r`il Sample & Hold`],
        r`La catena di uscita fa il percorso inverso di quella di acquisizione: microprocessore, DAC, attuatore.`],

      /* ---------- interruttore ideale e reale ---------- */
      ["F", r`In quali tre famiglie si dividono gli interruttori?`,
        r`meccanici, elettromeccanici (relè), elettronici (diodi e transistori)`, [r`ideali, reali, virtuali`, r`analogici, digitali, misti`, r`a bassa, media e alta tensione`],
        r`I meccanici si azionano a mano, i relè con una corrente, gli elettronici sono dispositivi a semiconduttore.`],
      ["F", r`Che cosa vale per un interruttore ideale aperto?`,
        r`la corrente è nulla, qualunque sia la tensione ai suoi capi`, [r`la tensione è nulla, qualunque sia la corrente`, r`tensione e corrente sono entrambe nulle`, r`la corrente è proporzionale alla tensione`],
        r`Aperto (OFF) è come un filo tagliato: $i=0$.`],
      ["F", r`Che cosa vale per un interruttore ideale chiuso?`,
        r`la tensione ai suoi capi è nulla, qualunque sia la corrente`, [r`la corrente è nulla, qualunque sia la tensione`, r`la tensione è uguale a quella di alimentazione`, r`dissipa una potenza proporzionale alla corrente`],
        r`Chiuso (ON) è come un filo intero: $v_{AB}=0$.`],
      ["D", r`Nel grafico tensione-corrente (tensione in ascissa), dove stanno le caratteristiche dell'interruttore ideale?`,
        r`chiuso sull'asse verticale, aperto sull'asse orizzontale`, [r`chiuso sull'asse orizzontale, aperto sull'asse verticale`, r`entrambe sulla bisettrice`, r`chiuso su una retta di pendenza $1/R$, aperto sull'asse verticale`],
        r`Chiuso: tensione zero e corrente qualsiasi (asse delle correnti). Aperto: corrente zero e tensione qualsiasi (asse delle tensioni).`],
      ["M", r`In quali tre modi un interruttore reale si discosta da quello ideale?`,
        r`tensione di isolamento finita, resistenza di chiusura non nulla, tempo di commutazione non nullo`, [r`corrente di perdita, soglia di conduzione, guadagno finito`, r`capacità parassita, induttanza dei contatti, rumore termico`, r`peso, ingombro, costo`],
        r`$V_{iso}$ finita (scintilla oltre una certa tensione), $R_{SW}>0$ (dissipa), $t_c>0$ (i contatti si devono muovere).`],
      ["M", r`Che cosa succede se ai capi di un interruttore reale aperto si supera la tensione di isolamento $V_{iso}$?`,
        r`l'isolante tra i contatti cede, scatta una scintilla e la corrente torna a passare`, [r`l'interruttore si chiude meccanicamente`, r`la corrente si annulla definitivamente`, r`la tensione resta bloccata a $V_{iso}$ senza passaggio di corrente`],
        r`La caratteristica dell'interruttore aperto coincide con l'asse orizzontale solo finché $|v_{AB}|<V_{iso}$.`],
      ["M", r`Quali sono i valori tipici dei parametri di un interruttore meccanico reale?`,
        r`$V_{iso}\approx1\ \text{kV}$, $R_{SW}$ da $1$ a $10\ \text{m}\Omega$, $t_c$ da $1$ a $10\ \text{ms}$`, [r`$V_{iso}\approx10\ \text{V}$, $R_{SW}$ da $1$ a $10\ \Omega$, $t_c$ da $1$ a $10\ \mu\text{s}$`, r`$V_{iso}\approx1\ \text{MV}$, $R_{SW}\approx0$, $t_c\approx1\ \text{s}$`, r`$V_{iso}\approx1\ \text{kV}$, $R_{SW}$ da $1$ a $10\ \text{k}\Omega$, $t_c$ da $1$ a $10\ \text{ns}$`],
        r`Nell'interruttore ideale: $V_{iso}=\infty$, $R_{SW}=0$, $t_c=0$.`],
      ["D", r`Com'è fatta la caratteristica di un interruttore reale chiuso e qual è il suo modello?`,
        r`una retta molto ripida ma non verticale, di pendenza $1/R_{SW}$: il modello è un resistore`, [r`una retta verticale: il modello è un cortocircuito`, r`una retta orizzontale: il modello è un generatore di corrente`, r`un'esponenziale: il modello è un diodo`],
        r`I contatti hanno una piccola resistenza $R_{SW}$: con corrente $i$ ai capi c'è la tensione $R_{SW}\,i$.`],
      ["M", r`Perché ogni interruttore reale ha una corrente massima da non superare?`,
        r`perché la resistenza di chiusura dissipa $P_{SW}=R_{SW}i^2$ e con troppa corrente i contatti si surriscaldano`, [r`perché oltre quella corrente si supera la tensione di isolamento`, r`perché la corrente massima è quella che fa aprire i contatti`, r`perché oltre quella corrente aumenta il tempo di commutazione`],
        r`La potenza cresce con il quadrato della corrente e diventa calore sui contatti.`],
      ["M", r`Come si misura il tempo di commutazione di un interruttore?`,
        r`si osserva che, dopo il comando di chiusura, la tensione ai suoi capi scende da $V_S$ a zero in un tempo $t_c$`, [r`si misura la corrente massima che l'interruttore sopporta`, r`si misura la tensione a cui scocca la scintilla`, r`si misura la resistenza tra i contatti aperti`],
        r`Il passaggio da aperto a chiuso non è istantaneo perché i contatti si devono muovere.`],

      /* ---------- relè ---------- */
      ["F", r`Che cos'è un relè?`,
        r`un interruttore azionato da un piccolo elettromagnete: una corrente nella bobina chiude il contatto`, [r`un interruttore a semiconduttore senza parti in movimento`, r`un diodo che conduce in entrambi i versi`, r`un trasformatore con più secondari`],
        r`Con una piccola corrente di comando si controlla un circuito anche molto potente.`],
      ["M", r`Nel relè descritto nel manuale, che cosa tiene aperto il contatto quando la corrente di comando è nulla?`,
        r`una molla`, [r`il campo magnetico della bobina`, r`la tensione del carico`, r`un diodo in serie al contatto`],
        r`Quando passa $i_c$, la forza magnetica vince la molla e il contatto si chiude.`],
      ["M", r`Che cosa significa che le due porte di un relè sono isolate galvanicamente?`,
        r`che non sono collegate elettricamente: l'unico legame tra comando e uscita è il campo magnetico`, [r`che hanno la stessa massa`, r`che sono collegate da un resistore di valore molto alto`, r`che possono lavorare solo alla stessa tensione`],
        r`Grazie all'isolamento il circuito di comando può lavorare a pochi volt anche se il carico è sulla rete a $230\ \text{V}$.`],
      ["M", r`Perché in un relè il circuito di comando può essere alimentato a $5\ \text{V}$ anche se il carico è collegato alla rete a $230\ \text{V}$?`,
        r`perché bobina e contatto sono isolati galvanicamente`, [r`perché il relè abbassa la tensione come un trasformatore`, r`perché la bobina sopporta anche $230\ \text{V}$`, r`perché il contatto è un diodo che blocca la tensione di rete`],
        r`L'unico legame tra porta di comando (C-D) e porta di uscita (A-B) è il campo magnetico.`],
      ["D", r`Si vuole accendere un carico alimentato dalla rete da un pannello lontano. Qual è il vantaggio di usare un relè invece di un interruttore meccanico nel pannello?`,
        r`nel pannello arrivano solo fili sottili a bassa tensione, che non toccano mai la rete`, [r`il carico riceve più potenza`, r`non serve più alimentare la bobina`, r`i fili verso il pannello portano tutta la corrente del carico, ma con meno perdite`],
        r`Con l'interruttore meccanico i fili verso il pannello portano tutta la corrente del carico e sono collegati alla rete: servono fili grossi e un buon isolamento.`],

      /* ---------- interruttori elettronici ---------- */
      ["M", r`Quali limiti di interruttori meccanici e relè risolvono i dispositivi a semiconduttore?`,
        r`la lentezza, l'usura dei contatti e l'ingombro`, [r`la caduta di tensione in conduzione e la corrente di perdita`, r`il costo dell'alimentazione`, r`la necessità di un comando`],
        r`Commutano in microsecondi o meno, non hanno parti in movimento e se ne possono mettere miliardi su un chip.`],
      ["M", r`Ordine di grandezza dei tempi di commutazione: diodo contro interruttore meccanico?`,
        r`circa $1\ \mu\text{s}$ contro circa $10\ \text{ms}$`, [r`circa $1\ \text{ms}$ contro circa $10\ \mu\text{s}$`, r`circa $1\ \text{s}$ contro circa $10\ \text{ms}$`, r`circa $1\ \text{ns}$ contro circa $1\ \text{s}$`],
        r`Il semiconduttore è migliaia di volte più veloce.`],
      ["M", r`Che cosa si paga, rispetto a un contatto meccanico, usando un interruttore a semiconduttore?`,
        r`una caduta di tensione più grande in conduzione e una piccola corrente di perdita da spento`, [r`un tempo di commutazione più lungo`, r`l'usura dei contatti`, r`la necessità di una bobina di comando`],
        r`Circa $0{,}7\ \text{V}$ per un diodo al silicio contro pochi millivolt di un contatto; da spento lascia passare una corrente piccolissima.`],
      ["M", r`Qual è la differenza tra diodo e transistore visti come interruttori?`,
        r`il diodo è un interruttore non comandato (si apre e chiude da solo in base alla tensione), il transistore è comandato da un ingresso separato`, [r`il diodo è comandato, il transistore no`, r`entrambi sono comandati da una corrente di base`, r`il diodo è un interruttore meccanico, il transistore elettronico`],
        r`Il transistore si comporta come un relè: lo stato dell'uscita dipende da un segnale applicato a un altro terminale.`],
      ["D", r`Un carico da $20\ \text{A}$ comandato da un diodo (caduta $0{,}8\ \text{V}$) dissipa sul dispositivo $16\ \text{W}$, contro $2\ \text{W}$ di un contatto meccanico. Perché conviene comunque il semiconduttore?`,
        r`commuta in microsecondi, non ha contatti che si usurano o fanno archi, si comanda elettricamente e si integra`, [r`perché in realtà dissipa meno del contatto meccanico`, r`perché la caduta di tensione aumenta la tensione sul carico`, r`perché non ha bisogno di dissipare calore`],
        r`Dissipa otto volte di più, ma vince per velocità, affidabilità e integrazione.`],

      /* ================= GENERATORI ================= */
      // NTC: RT dalla tensione misurata
      () => { const RB = pick([4.7, 10, 22]), VPS = 5, VT = pick([1, 1.5, 2, 2.5, 3, 3.5, 4]); const RT = RB / (VPS / VT - 1);
        const m = MC(RT, [RB * (VPS / VT - 1), RB * VT / VPS, RB * VPS / VT], kO);
        return ["M", r`Un termistore è in serie a $R_B=${n(RB)}\ \text{k}\Omega$; il partitore è alimentato con $V_{PS}=${VPS}\ \text{V}$ e ai capi del termistore si misura $V_T=${n(VT)}\ \text{V}$. Quanto vale $R_T$?`, m.good, m.bad,
          r`$R_T=\dfrac{R_B}{V_{PS}/V_T-1}=\dfrac{${n(RB)}}{${n(VPS / VT)}-1}=${n(RT)}\ \text{k}\Omega$.`]; },
      // NTC: tensione dal valore di resistenza
      () => { const RB = pick([10, 22]), VPS = pick([3.3, 5]), RT = pick([2.2, 4.7, 6.8, 15, 33, 47]); const VT = VPS * RT / (RT + RB);
        const m = MC(VT, [VPS * RB / (RT + RB), VPS * RT / RB, VPS / 2], V);
        return ["M", r`Un termistore con $R_T=${n(RT)}\ \text{k}\Omega$ è in serie a $R_B=${RB}\ \text{k}\Omega$, con alimentazione $V_{PS}=${n(VPS)}\ \text{V}$. Quanto vale la tensione $V_T$ ai capi del termistore?`, m.good, m.bad,
          r`Partitore: $V_T=V_{PS}\dfrac{R_T}{R_T+R_B}=${n(VPS)}\cdot\dfrac{${n(RT)}}{${n(RT + RB)}}=${n(VT)}\ \text{V}$.`]; },
      // NTC: temperatura dalla resistenza
      () => { const B = pick([3450, 3950, 4250]), RT = pick([4, 5, 6.67, 8, 12, 15, 20]); const R0 = 10;
        const inv = 1 / T0 + Math.log(RT / R0) / B, Tc = 1 / inv - 273.15;
        const wrong1 = 1 / (1 / T0 - Math.log(RT / R0) / B) - 273.15, wrong2 = 1 / (1 / T0 + Math.log10(RT / R0) / B) - 273.15, wrong3 = 25 * R0 / RT;
        const m = MC(Tc, [wrong1, wrong2, wrong3], GC);
        return ["D", r`Un termistore NTC ha $R_0=10\ \text{k}\Omega$ a $T_0=298{,}15\ \text{K}$ ($25\ {}^\circ\text{C}$) e $B=${B}\ \text{K}$. Si ricava $R_T=${n(RT)}\ \text{k}\Omega$. Qual è la temperatura?`, m.good, m.bad,
          r`$\dfrac1T=\dfrac1{T_0}+\dfrac1B\ln\dfrac{R_T}{R_0}=\dfrac1{298{,}15}+\dfrac{\ln(${n(RT / R0)})}{${B}}=${n(inv, 4)}\ \text{K}^{-1}$, quindi $T=${n(1 / inv, 4)}\ \text{K}=${n(Tc)}\ {}^\circ\text{C}$. Controllo: ${RT < R0 ? r`$R_T<R_0$, quindi più caldo di $25\ {}^\circ\text{C}$` : r`$R_T>R_0$, quindi più freddo di $25\ {}^\circ\text{C}$`}.`]; },
      // NTC: resistenza a una temperatura
      () => { const B = pick([3450, 3950, 4250]), Tc = pick([0, 10, 40, 50, 60, 80]); const T = Tc + 273.15, x = B * (1 / T - 1 / T0), R = 10 * Math.exp(x);
        const m = MC(R, [10 * Math.exp(-x), 10 * T0 / T, Tc === 0 ? 20 : 10 * 25 / Tc], kO);
        return ["D", r`Un termistore NTC ha $R_0=10\ \text{k}\Omega$ a $25\ {}^\circ\text{C}$ e $B=${B}\ \text{K}$. Quanto vale la sua resistenza a $${Tc}\ {}^\circ\text{C}$?`, m.good, m.bad,
          r`$R_T=R_0\exp\!\left[B\left(\tfrac1T-\tfrac1{T_0}\right)\right]$ con $T=${n(T, 5)}\ \text{K}$: esponente $${n(x)}$, quindi $R_T=${n(R)}\ \text{k}\Omega$. ${Tc > 25 ? "Più caldo: resistenza sotto $R_0$." : "Più freddo: resistenza sopra $R_0$."}`]; },
      // onda quadra: ampiezza armonica n
      () => { const V0 = pick([1, 2, 5, 10]), k = pick([1, 3, 5, 7]); const A = 4 * V0 / (k * Math.PI);
        const m = MC(A, [4 * V0 / Math.PI, V0 / k, 4 * V0 / (k * k * Math.PI), 2 * V0 / (k * Math.PI)], V);
        return ["M", r`Un'onda quadra pari di ampiezza $V_0=${V0}\ \text{V}$ viene scomposta in serie di Fourier. Quanto vale l'ampiezza dell'armonica di ordine $${k}$?`, m.good, m.bad,
          r`$|a_n|=\dfrac{4V_0}{n\pi}=\dfrac{4\cdot${V0}}{${k}\pi}=${n(A)}\ \text{V}$: le ampiezze calano come $1/n$.`]; },
      // onda quadra filtrata: armoniche che passano
      () => { const f0 = pick([1, 2, 5]), k = pick([4, 6, 8, 10]); const fc = k * f0;
        const lst = (arr) => "$" + arr.map((x) => x * f0).join(r`,\ `) + r`\ \text{kHz}$`;
        const odd = [], all = [], odd2 = [];
        for (let i = 1; i < k; i++) { all.push(i); if (i % 2) odd.push(i); }
        for (let i = 1; i <= k + 1; i += 2) odd2.push(i);
        const m = mcs(lst(odd), [lst(all), lst(odd2), lst([1])]);
        return ["D", r`Un'onda quadra pari con $f_0=${f0}\ \text{kHz}$ entra in un circuito che lascia passare solo le frequenze sotto $${fc}\ \text{kHz}$. Quali componenti passano?`, m.good, m.bad,
          r`L'onda quadra contiene solo armoniche dispari ($f_0$, $3f_0$, $5f_0$, …): passano quelle sotto $${fc}\ \text{kHz}$. L'uscita è un'onda quadra con i fronti arrotondati.`]; },
      // terza armonica
      () => { const f0 = pick([50, 100, 200, 500, 1000]), k = pick([2, 3, 5]);
        const name = { 2: "seconda", 3: "terza", 5: "quinta" }[k];
        const m = MC(k * f0, [f0 / k, f0 + k, f0 * (k + 1)], F(r`\text{Hz}`));
        return ["F", r`Un segnale periodico ha frequenza $f_0=${f0}\ \text{Hz}$. A quale frequenza si trova la sua ${name} armonica?`, m.good, m.bad,
          r`L'armonica di ordine $n$ è a $nf_0=${k}\cdot${f0}=${k * f0}\ \text{Hz}$.`]; },
      // ADC: livelli
      () => { const N = pick([8, 10, 12, 16]);
        const m = MC(Math.pow(2, N), [2 * N, Math.pow(2, N - 1), N * N], NUM);
        return ["F", r`Quanti livelli distingue un convertitore A/D a $${N}$ bit?`, m.good, m.bad,
          r`Con $N$ bit si hanno $2^N=2^{${N}}=${n(Math.pow(2, N), 6)}$ combinazioni, una per livello.`]; },
      // ADC: risoluzione
      () => { const N = pick([8, 10, 12]), Vr = pick([2.5, 3.3, 5, 10]); const lsb = Vr / Math.pow(2, N) * 1000;
        const m = MC(lsb, [Vr / N * 1000, Vr / Math.pow(2, N - 1) * 1000, Vr / (2 * N) * 1000], mV);
        return ["M", r`Un ADC a $${N}$ bit converte tensioni tra $0$ e $${n(Vr)}\ \text{V}$. Qual è la più piccola variazione di tensione che riesce a distinguere?`, m.good, m.bad,
          r`È un LSB: $${n(Vr)}/2^{${N}}=${n(Vr)}/${Math.pow(2, N)}=${n(lsb)}\ \text{mV}$.`]; },
      // sinusoide: periodo da frequenza
      () => { const f = pick([50, 60, 100, 250, 400, 500]); const T = 1000 / f;
        const m = MC(T, [f / 1000, 1000 / (2 * Math.PI * f), 2 * T], MS);
        return ["F", r`Quanto vale il periodo di una sinusoide di frequenza $${f}\ \text{Hz}$?`, m.good, m.bad, r`$T=1/f_0=1/${f}\ \text{s}=${n(T)}\ \text{ms}$.`]; },
      // sinusoide: pulsazione
      () => { const f = pick([50, 60, 100, 1000]); const w = 2 * Math.PI * f;
        const m = MC(w, [f / (2 * Math.PI), Math.PI * f, f], RS);
        return ["M", r`Quanto vale la pulsazione $\omega_0$ di una sinusoide di frequenza $${f}\ \text{Hz}$?`, m.good, m.bad, r`$\omega_0=2\pi f_0=2\pi\cdot${f}=${n(w)}\ \text{rad/s}$.`]; },
      // sinusoide: valore in un istante
      () => { const A = pick([2, 5, 10, 12]), T = pick([12, 24, 60]), k = pick([1, 2, 3, 4, 5, 7, 8, 9, 10, 11]); const t = k * T / 12;
        const val = rd(A * Math.sin(k * Math.PI / 6));
        const m = MC(val, [rd(A * Math.cos(k * Math.PI / 6)), -val, rd(A * k / 12)], V);
        return ["D", r`Una tensione sinusoidale $v(t)=A\sin(2\pi t/T)$ ha ampiezza $A=${A}\ \text{V}$ e periodo $T=${T}\ \text{ms}$. Quanto vale all'istante $t=${n(t)}\ \text{ms}$?`, m.good, m.bad,
          r`$t/T=${k}/12$, quindi l'angolo è $${k}\cdot30^\circ=${30 * k}^\circ$ e $v=${A}\sin(${30 * k}^\circ)=${n(val)}\ \text{V}$.`]; },
      // generatori pilotati
      () => { const t = pick(["VCVS", "CCVS", "VCCS", "CCCS"]); let q, c, fmt, cands, sp;
        if (t === "VCVS") { const k = pick([5, 10, 20, 50]), v = pick([10, 20, 50, 100]); c = k * v / 1000; fmt = V; cands = [k * v, v / k / 1000, k / v];
          q = r`un VCVS con guadagno $k_v=${k}$ è pilotato da $v_{in}=${v}\ \text{mV}$. Quanto vale $v_o$?`; sp = r`$v_o=k_v\,v_{in}=${k}\cdot${v}\ \text{mV}=${n(c)}\ \text{V}$.`; }
        else if (t === "CCVS") { const R = pick([1, 2, 5, 10]), i = pick([0.1, 0.2, 0.5, 1]); c = R * i; fmt = V; cands = [R / i, i / R, R * i * 1000];
          q = r`un CCVS con transresistenza $R_m=${R}\ \text{k}\Omega$ è pilotato da $i_{in}=${n(i)}\ \text{mA}$. Quanto vale $v_o$?`; sp = r`$v_o=R_m\,i_{in}=${R}\ \text{k}\Omega\cdot${n(i)}\ \text{mA}=${n(c)}\ \text{V}$.`; }
        else if (t === "VCCS") { const g = pick([10, 20, 40, 50]), v = pick([10, 20, 50]); c = g * v / 1000; fmt = mA; cands = [g * v, v / g, g / v];
          q = r`un VCCS con transconduttanza $G_m=${g}\ \text{mS}$ è pilotato da $v_{in}=${v}\ \text{mV}$. Quanto vale $i_o$?`; sp = r`$i_o=G_m\,v_{in}=${g}\cdot10^{-3}\ \text{S}\cdot${v}\cdot10^{-3}\ \text{V}=${n(c)}\ \text{mA}$.`; }
        else { const k = pick([50, 100, 200]), i = pick([10, 20, 50]); c = k * i / 1000; fmt = mA; cands = [k * i, i / k, k / i];
          q = r`un CCCS con guadagno $k_i=${k}$ è pilotato da $i_{in}=${i}\ \mu\text{A}$. Quanto vale $i_o$?`; sp = r`$i_o=k_i\,i_{in}=${k}\cdot${i}\ \mu\text{A}=${n(c)}\ \text{mA}$.`; }
        const m = MC(c, cands, fmt);
        return ["M", "Generatori pilotati: " + q, m.good, m.bad, sp]; },
      // dB da rapporto
      () => { const A = pick([2, 5, 10, 20, 50, 100, 200, 500, 1000]); const d = 20 * Math.log10(A);
        const m = MC(d, [10 * Math.log10(A), 20 * Math.log(A), 40 * Math.log10(A)], DB);
        return ["M", r`Un circuito moltiplica l'ampiezza di un segnale per $${A}$. Quanto vale il guadagno in decibel?`, m.good, m.bad,
          r`Per un rapporto di ampiezze $|K|_{dB}=20\log_{10}|K|=20\log_{10}${A}=${n(d)}\ \text{dB}$.`]; },
      // dB a rapporto
      () => { const d = pick([6, 20, 26, 40, 46, 60, 80]); const A = Math.pow(10, d / 20);
        const m = MC(A, [Math.pow(10, d / 10), d / 20, Math.pow(10, d / 40)], (x) => "$" + n(x) + "$");
        return ["D", r`Un guadagno di tensione vale $${d}\ \text{dB}$. A quale rapporto di ampiezze corrisponde?`, m.good, m.bad,
          r`$|K|=10^{|K|_{dB}/20}=10^{${n(d / 20)}}\approx${n(A)}$.`]; },
      // interruttore: tensione e potenza
      () => { const R = pick([2, 5, 8, 10]), I = pick([5, 10, 15, 20, 30]); const P = R * 1e-3 * I * I;
        const m = MC(P, [R * 1e-3 * I, R * 1e-3 * I * I / 2, R * I * I], W);
        return ["M", r`Un interruttore chiuso con $R_{SW}=${R}\ \text{m}\Omega$ porta una corrente di $${I}\ \text{A}$. Quanta potenza dissipa?`, m.good, m.bad,
          r`$P_{SW}=R_{SW}\,i^2=${n(R * 1e-3)}\cdot${I}^2=${n(P)}\ \text{W}$ (la tensione ai capi è $${n(R * 1e-3 * I)}\ \text{V}$).`]; },
      () => { const R = pick([1, 2, 5, 10]), I = pick([2, 5, 10, 20]); const v = R * I;
        const m = MC(v, [R * I * I, R / I, v * 1000], mV);
        return ["F", r`Un interruttore chiuso con resistenza $R_{SW}=${R}\ \text{m}\Omega$ porta $${I}\ \text{A}$. Quanto vale la tensione ai suoi capi?`, m.good, m.bad,
          r`$v=R_{SW}\,i=${R}\ \text{m}\Omega\cdot${I}\ \text{A}=${v}\ \text{mV}$.`]; },
      // diodo contro contatto
      () => { const R = pick([2, 5, 10]), I = pick([10, 20, 40]), Vd = pick([0.7, 0.8]); const ratio = Vd * I / (R * 1e-3 * I * I);
        const m = MC(ratio, [1 / ratio, Vd / (R * 1e-3), ratio * I / 10], (x) => "$" + n(x) + "$");
        return ["D", r`Un carico da $${I}\ \text{A}$ può essere comandato da un contatto con $R_{SW}=${R}\ \text{m}\Omega$ o da un diodo con caduta $${n(Vd)}\ \text{V}$. Quante volte più potenza dissipa il diodo?`, m.good, m.bad,
          r`Diodo: $${n(Vd)}\cdot${I}=${n(Vd * I)}\ \text{W}$. Contatto: $${n(R * 1e-3)}\cdot${I}^2=${n(R * 1e-3 * I * I)}\ \text{W}$. Rapporto $${n(ratio)}$.`]; },
    ];
  })()
});
