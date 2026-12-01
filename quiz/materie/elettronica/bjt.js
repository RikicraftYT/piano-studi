registerTopic("bjt", {
  name: "Transistore bipolare (BJT)",
  blurb: "Cap. 6 · Simbolo e caratteristiche, regioni di funzionamento, modelli di ampio segnale, BJT come interruttore e come amplificatore, modello di piccolo segnale ($g_m$, $r_\\pi$, $r_o$, effetto Early), analisi completa a emettitore comune, risposta in frequenza, degenerazione di emettitore",
  questions: (() => {
    const n = G.n, u = G.u, int = G.int, pick = G.pick;
    const F = (unit) => (x) => "$" + u(x, unit) + "$";
    // errate di riserva con lo stesso segno della corretta (evita i valori opposti aggiunti da G.mc)
    const MC = (c, cands, fmt) => G.mc(c, cands.concat([c * 2, c / 2, c * 1.5, c * 3]), fmt);
    const V = F(r`\text{V}`), mV = F(r`\text{mV}`), mA = F(r`\text{mA}`), uA = F(r`\mu\text{A}`), mS = F(r`\text{mS}`), kO = F(r`\text{k}\Omega`), O = F(r`\Omega`);
    const Hz = F(r`\text{Hz}`), DB = F(r`\text{dB}`), NUM = (x) => "$" + n(x) + "$";
    const par = (a, b) => a * b / (a + b);
    const VT = 26; // mV
    // polarizzazione semplice in zona attiva (VCE > 1 V)
    const semp = () => { for (;;) { const VAL = pick([9, 12, 15]), RB = pick([470, 680, 820, 1000]), b = pick([100, 150, 200]), RC = pick([2.2, 3.3, 4.7]);
      const IB = (VAL - 0.7) / RB * 1000, IC = b * IB / 1000, VCE = VAL - RC * IC; if (VCE > 1) return { VAL, RB, b, RC, IB, IC, VCE }; } };
    // polarizzazione con degenerazione di emettitore, zona attiva
    const deg = () => { for (;;) { const VAL = pick([12, 15]), R1 = pick([47, 56, 68, 82]), R2 = pick([10, 12]), RE = pick([1, 1.2, 1.5]), RC = pick([2.2, 3.3, 4.7]), RL = pick([4.7, 10]), b = pick([50, 100, 200]);
      const Vth = VAL * R2 / (R1 + R2), Rth = par(R1, R2), IB = (Vth - 0.7) / (Rth + (b + 1) * RE), IC = b * IB, VCE = VAL - RC * IC - RE * (b + 1) * IB;
      if (VCE > 1.5) return { VAL, R1, R2, RE, RC, RL, b, Vth, Rth, IB, IC, VCE }; } };
    return [
      /* ---------- simbolo e caratteristiche ---------- */
      ["F", r`Come si chiamano i tre terminali del transistore bipolare?`,
        r`emettitore, base e collettore`, [r`source, gate e drain`, r`anodo, catodo e base`, r`ingresso, uscita e massa`],
        r`BJT: Bipolar Junction Transistor, terminali E, B, C.`],
      ["F", r`Nel collegamento a emettitore comune, quali sono le due porte del BJT?`,
        r`ingresso tra base ed emettitore, uscita tra collettore ed emettitore`, [r`ingresso tra collettore ed emettitore, uscita tra base ed emettitore`, r`ingresso tra base e collettore, uscita tra collettore ed emettitore`, r`ingresso tra base e massa, uscita tra base e collettore`],
        r`L'emettitore è in comune tra ingresso e uscita.`],
      ["F", r`Come funziona un BJT PNP rispetto all'NPN studiato nel manuale?`,
        r`allo stesso modo, con tutte le tensioni e le correnti girate`, [r`in modo completamente diverso: non ha zona attiva`, r`allo stesso modo, ma con $\beta$ sempre minore di $1$`, r`come un diodo Zener`],
        r`Il manuale studia l'NPN; per il PNP si invertono versi e segni.`],
      ["M", r`Come si misurano le caratteristiche del BJT nel banco di misura del manuale?`,
        r`un generatore regolabile applica $v_{BE}$, un altro $v_{CE}$, e due amperometri misurano $i_B$ e $i_C$`, [r`un solo generatore tra base e collettore e un voltmetro sull'emettitore`, r`si misura solo $i_C$ al variare di $v_{CE}$, con la base scollegata`, r`un generatore di corrente sull'emettitore e due voltmetri`],
        r`Facendo variare $v_{BE}$ si ottengono caratteristica di ingresso e transcaratteristica; facendo variare $v_{CE}$ le caratteristiche di uscita.`],
      ["F", r`Come si comporta il BJT tra base ed emettitore?`,
        r`come un diodo, con una soglia $V_{BE\gamma}$ di circa $0{,}6$–$0{,}7\ \text{V}$`, [r`come un resistore lineare`, r`come un circuito aperto in ogni caso`, r`come un generatore di corrente`],
        r`$i_B$ e $i_C$ hanno la stessa forma esponenziale del diodo: $i_C=I_{C0}\left(e^{v_{BE}/V_T}-1\right)$.`],
      ["F", r`Che cos'è la transcaratteristica del BJT?`,
        r`il grafico della corrente di collettore $i_C$ in funzione di $v_{BE}$`, [r`il grafico di $i_B$ in funzione di $v_{CE}$`, r`il grafico di $i_C$ in funzione di $v_{CE}$`, r`il grafico di $v_{CE}$ in funzione di $v_{BE}$`],
        r`Ingresso-uscita: ha la stessa forma della caratteristica di ingresso, ma su scala molto più grande.`],
      ["M", r`In un transistore per segnali, che ordini di grandezza hanno $i_B$ e $i_C$?`,
        r`$i_B$ decine di $\mu\text{A}$, $i_C$ qualche $\text{mA}$: la corrente di base è da $10$ a $100$ volte più piccola`, [r`$i_B$ qualche $\text{A}$, $i_C$ qualche $\text{mA}$`, r`sono circa uguali`, r`$i_B$ qualche $\text{mA}$, $i_C$ decine di $\mu\text{A}$`],
        r`Le due curve esponenziali differiscono solo per la scala.`],
      ["F", r`Quale relazione lega le tre correnti del BJT?`,
        r`$i_E=i_C+i_B$`, [r`$i_C=i_E+i_B$`, r`$i_B=i_C+i_E$`, r`$i_E=i_C-i_B$`],
        r`Legge di Kirchhoff: le correnti che entrano (base e collettore, per l'NPN) escono dall'emettitore.`],
      ["F", r`Quali sono le tre regioni di funzionamento del BJT?`,
        r`interdizione, zona attiva, saturazione`, [r`triodo, saturazione, breakdown`, r`diretta, inversa, breakdown`, r`lineare, quadratica, esponenziale`],
        r`Interdizione: spento. Zona attiva: amplifica. Saturazione: interruttore chiuso.`],
      ["F", r`In zona attiva, quale relazione lega la corrente di collettore a quella di base?`,
        r`$i_C=\beta\,i_B$, indipendente da $v_{CE}$`, [r`$i_C=i_B/\beta$`, r`$i_C=\beta\,v_{CE}$`, r`$i_C<\beta\,i_B$, decisa dal circuito esterno`],
        r`Le curve di uscita sono quasi orizzontali: il BJT è un generatore di corrente pilotato.`],
      ["F", r`Quali valori ha tipicamente il guadagno di corrente $\beta$ (o $h_{FE}$)?`,
        r`tra $50$ e $300$`, [r`tra $0{,}5$ e $1$`, r`tra $5000$ e $10\,000$`, r`esattamente $100$ per tutti i transistori`],
        r`Nei conti si usa spesso $\beta=100$, ma varia molto tra esemplari.`],
      ["F", r`Che cosa caratterizza la saturazione del BJT?`,
        r`$v_{CE}$ piccola e circa costante ($0{,}1$–$0{,}3\ \text{V}$), corrente decisa dal circuito esterno con $i_C<\beta i_B$`, [r`$i_C=\beta i_B$ con $v_{CE}$ qualsiasi`, r`tutte le correnti nulle`, r`$v_{BE}$ sotto la soglia`],
        r`È il rubinetto tutto aperto: le curve di uscita sono quasi verticali.`],
      ["F", r`Che cosa succede in interdizione?`,
        r`$v_{BE}<V_{BE\gamma}$: il transistore è spento e tutte le correnti sono circa zero`, [r`$v_{CE}=V_{CE,sat}$ e la corrente è massima`, r`$i_C=\beta i_B$`, r`la base conduce ma il collettore no`],
        r`È il rubinetto chiuso; nel modello i tre terminali sono scollegati.`],
      ["M", r`Qual è il modello di ampio segnale del BJT in zona attiva?`,
        r`una batteria $V_{BE\gamma}$ tra base ed emettitore e un generatore di corrente $\beta i_B$ tra collettore ed emettitore`, [r`una batteria $V_{BE\gamma}$ in ingresso e una batteria $V_{CE,sat}$ in uscita`, r`tre terminali scollegati`, r`una resistenza $r_\pi$ e un generatore $g_mv_\pi$`],
        r`È la versione semplificata del modello di Ebers-Moll. Il modello con $r_\pi$ e $g_mv_\pi$ è quello di piccolo segnale.`],
      ["M", r`Qual è il modello di ampio segnale del BJT in saturazione?`,
        r`una batteria $V_{BE\gamma}$ all'ingresso e una batteria $V_{CE,sat}$ all'uscita`, [r`una batteria $V_{BE\gamma}$ e un generatore $\beta i_B$`, r`un cortocircuito tra tutti e tre i terminali`, r`un circuito aperto all'uscita`],
        r`In saturazione l'uscita ha tensione circa fissa, non corrente fissa.`],
      ["M", r`Nel metodo per il punto di lavoro di un BJT, che cosa si fa per prima cosa con i componenti reattivi?`,
        r`condensatori sostituiti da circuiti aperti, induttori da cortocircuiti (fili)`, [r`condensatori sostituiti da cortocircuiti, induttori da circuiti aperti`, r`si lasciano come impedenze $1/(j\omega C)$ e $j\omega L$`, r`si eliminano insieme ai resistori`],
        r`In continua il condensatore non porta corrente e l'induttore non ha tensione.`],
      ["M", r`Dopo aver ipotizzato la zona attiva e risolto il circuito, che cosa si verifica?`,
        r`$I_B>0$ e $V_{CE}>V_{CE,sat}$`, [r`$I_B>0$ e $I_C<\beta I_B$`, r`$V_{BE}<V_{BE\gamma}$`, r`$V_{CE}<V_{CE,sat}$`],
        r`Se fallisce, si cambia ipotesi: per la saturazione si verifica $I_B>0$ e $I_C<\beta I_B$.`],
      ["D", r`Quali condizioni verificano l'ipotesi di saturazione?`,
        r`$I_B>0$ e $I_C<\beta I_B$`, [r`$I_B>0$ e $V_{CE}>V_{CE,sat}$`, r`$I_B=0$ e $I_C=0$`, r`$V_{BE}<V_{BE\gamma}$ e $I_C>\beta I_B$`],
        r`In saturazione la base "chiede" più corrente di collettore di quanta il circuito possa dare.`],

      /* ---------- interruttore ---------- */
      ["M", r`Qual è la differenza tra un diodo e un BJT usati come interruttori?`,
        r`il diodo si apre e chiude da solo; il BJT è comandato dalla tensione applicata alla base`, [r`il diodo è comandato dalla base, il BJT no`, r`entrambi si aprono da soli in base alla tensione ai loro capi`, r`il BJT conduce in entrambi i versi`],
        r`Nel BJT lo stato dell'uscita collettore-emettitore dipende da un ingresso separato, come in un relè.`],
      ["M", r`Usando il BJT come interruttore, quali regioni corrispondono all'interruttore aperto e chiuso?`,
        r`interdizione = aperto, saturazione = chiuso`, [r`saturazione = aperto, interdizione = chiuso`, r`zona attiva = chiuso, interdizione = aperto`, r`zona attiva = aperto, saturazione = chiuso`],
        r`In interdizione $I_C=0$ e $V_{CE}=V_{AL}$; in saturazione $V_{CE}=V_{CE,sat}\simeq0$.`],
      ["M", r`Nel BJT usato come interruttore con resistore $R_C$ verso $V_{AL}$, qual è la retta di carico di uscita?`,
        r`$v_{CE}=V_{AL}-R_Ci_C$`, [r`$v_{CE}=R_Ci_C-V_{AL}$`, r`$v_{BE}=V_{AL}-R_Ci_B$`, r`$i_C=\beta(V_{AL}-v_{CE})$`],
        r`Kirchhoff sulla maglia di uscita; il punto di lavoro sta sulla curva di uscita scelta dall'ingresso.`],
      ["M", r`Nel BJT come interruttore, con ingresso basso ($V_{in}<V_{BE\gamma}$), dove sta il punto di lavoro?`,
        r`$I_C=0$ e $V_{CE}=V_{AL}$: su $R_C$ non c'è tensione`, [r`$V_{CE}=V_{CE,sat}$ e su $R_C$ c'è quasi tutta $V_{AL}$`, r`$I_C=\beta I_B$ a metà della retta di carico`, r`$V_{CE}=0$ e $I_C=0$`],
        r`Transistore spento: interruttore aperto.`],
      ["M", r`Nel dimensionare $R_B$ per saturare un BJT, perché si prende un margine (per esempio un fattore $2$) sulla corrente di base?`,
        r`perché $\beta$ varia molto da un esemplare all'altro`, [r`perché la tensione di soglia è incerta di un fattore $2$`, r`per ridurre la potenza dissipata`, r`perché in saturazione $\beta$ raddoppia`],
        r`Serve $\beta I_B>I_{C,sat}$ con sicurezza anche per il transistore con $\beta$ più basso.`],

      /* ---------- amplificatore ---------- */
      ["F", r`Nella relazione $v_{out}=A\,v_{in}+v_{o,off}$ di un amplificatore, che cos'è $v_{o,off}$?`,
        r`l'offset: una tensione presente in uscita anche con ingresso nullo`, [r`il guadagno`, r`la tensione di alimentazione`, r`la tensione di saturazione`],
        r`$A$ è il guadagno.`],
      ["M", r`Da dove viene l'energia in più del segnale amplificato?`,
        r`dall'alimentazione: il segnale di ingresso comanda quanta energia arriva al carico`, [r`dal segnale di ingresso, che viene moltiplicato`, r`dal transistore, che la genera`, r`dal condensatore di disaccoppiamento`],
        r`L'amplificatore ha una terza porta, l'alimentazione. È il rubinetto: l'ingresso non fornisce energia, la dosa.`],
      ["M", r`Che cosa significa polarizzare un BJT per usarlo come amplificatore?`,
        r`metterlo in zona attiva con una tensione continua, più o meno a metà della retta di carico`, [r`portarlo in saturazione`, r`portarlo in interdizione`, r`collegare l'emettitore all'alimentazione`],
        r`Attorno al punto $Q$ così scelto il segnale può oscillare in entrambi i versi senza uscire dalla zona attiva.`],
      ["M", r`Perché il BJT in zona attiva amplifica un piccolo segnale di ingresso?`,
        r`perché la transcaratteristica è ripidissima: pochi millivolt su $v_{BE}$ cambiano molto $i_C$, e quindi la tensione su $R_C$`, [r`perché $v_{CE}$ è sempre maggiore di $v_{BE}$`, r`perché il transistore immagazzina energia`, r`perché $r_\pi$ è molto grande`],
        r`$v_{CE}=V_{AL}-R_CI_{C,Q}-R_Ci_c(t)$: la parte di segnale è $-R_Ci_c$.`],
      ["F", r`Perché l'amplificatore a emettitore comune si dice invertente?`,
        r`perché se l'ingresso sale, $i_C$ sale e $v_{CE}$ scende: l'uscita è sfasata di $180^\circ$`, [r`perché inverte alimentazione e massa`, r`perché il guadagno è minore di $1$`, r`perché la corrente scorre dall'emettitore al collettore`],
        r`Il segno meno in $A_v=-g_mR_C$ esprime proprio questa inversione.`],
      ["M", r`Che cosa succede all'uscita dell'amplificatore a BJT se il segnale di ingresso è troppo grande?`,
        r`il transistore arriva in saturazione o in interdizione e l'uscita viene "tagliata": distorsione`, [r`il guadagno aumenta`, r`l'uscita cambia frequenza`, r`il transistore va in breakdown e si rompe sempre`],
        r`Il modello lineare vale solo finché il punto di lavoro resta in zona attiva.`],

      /* ---------- piccolo segnale ---------- */
      ["D", r`Nel modello di piccolo segnale a parametri $y$ del BJT, che cosa rappresentano $y_{21}$ e $y_{11}$?`,
        r`$y_{21}$ è la transconduttanza $g_m$; $y_{11}$ è l'inverso della resistenza di ingresso $r_\pi$`, [r`$y_{21}$ è $1/r_o$; $y_{11}$ è $g_m$`, r`$y_{21}$ è la retroazione interna; $y_{11}$ è $\beta$`, r`$y_{21}$ è $r_\pi$; $y_{11}$ è $r_o$`],
        r`$y_{22}=1/r_o$ e $y_{12}$, il "ritorno" dell'uscita sull'ingresso, è praticamente zero.`],
      ["F", r`Quanto vale la transconduttanza $g_m$ di un BJT?`,
        r`$g_m=I_{C,Q}/V_T$`, [r`$g_m=V_T/I_{C,Q}$`, r`$g_m=\beta/I_{B,Q}$`, r`$g_m=I_{B,Q}/V_T$`],
        r`Si deriva $i_C=I_{C0}e^{v_{BE}/V_T}$ e si ottiene $i_C/V_T$: stesso ragionamento della resistenza dinamica del diodo.`],
      ["M", r`Da che cosa dipende la transconduttanza $g_m$ di un BJT, e come si ottiene più guadagno?`,
        r`solo dalla corrente di polarizzazione: per avere più guadagno si fa passare più corrente`, [r`solo da $\beta$: serve un transistore con $\beta$ più alto`, r`dalla tensione $V_{CE}$: serve più alimentazione`, r`dalla resistenza di base: serve $R_B$ più grande`],
        r`$g_m=I_{C,Q}/V_T$ non contiene parametri del singolo transistore.`],
      ["M", r`Quanto vale la resistenza di ingresso di piccolo segnale $r_\pi$?`,
        r`$r_\pi=V_T/I_{B,Q}=\beta/g_m$`, [r`$r_\pi=V_T/I_{C,Q}$`, r`$r_\pi=g_m/\beta$`, r`$r_\pi=|V_A|/I_{C,Q}$`],
        r`È detta anche $h_{ie}$. Con $I_{C,Q}=1\ \text{mA}$ e $\beta=100$: $r_\pi\simeq2{,}6\ \text{k}\Omega$.`],
      ["F", r`Quali sono i valori tipici di $g_m$ e $r_\pi$ con $I_{C,Q}=1\ \text{mA}$ a $27\ {}^\circ\text{C}$ e $\beta=100$?`,
        r`$g_m\simeq38\ \text{mS}$, $r_\pi\simeq2{,}6\ \text{k}\Omega$`, [r`$g_m\simeq26\ \text{mS}$, $r_\pi\simeq100\ \Omega$`, r`$g_m\simeq3{,}8\ \text{S}$, $r_\pi\simeq26\ \Omega$`, r`$g_m\simeq38\ \text{mS}$, $r_\pi\simeq26\ \text{k}\Omega$`],
        r`$g_m=1/26\ \text{S}$, $r_\pi=100/0{,}0385$.`],
      ["M", r`Che cos'è l'effetto Early?`,
        r`la leggera inclinazione delle curve di uscita in zona attiva: prolungate, si incontrano nel punto $-V_A$ dell'asse delle tensioni`, [r`la caduta di $\beta$ con la temperatura`, r`il passaggio dalla zona attiva alla saturazione`, r`la corrente di perdita del collettore`],
        r`Ne nasce una resistenza di uscita finita $r_o\simeq|V_A|/I_{C,Q}$; $|V_A|$ va da qualche decina a qualche centinaio di volt.`],
      ["M", r`Se le curve di uscita del BJT in zona attiva fossero perfettamente orizzontali, quanto varrebbe $r_o$?`,
        r`infinita`, [r`zero`, r`$r_\pi$`, r`$|V_A|$`],
        r`$y_{22}=\partial i_C/\partial v_{CE}$ sarebbe zero, quindi $r_o=1/y_{22}=\infty$.`],
      ["M", r`Com'è fatto il modello $\pi$ di piccolo segnale del BJT?`,
        r`una resistenza $r_\pi$ all'ingresso; all'uscita un generatore di corrente $g_mv_\pi$ con in parallelo $r_o$`, [r`una batteria $V_{BE\gamma}$ e un generatore $\beta i_B$`, r`una resistenza $r_\pi$ in serie all'uscita`, r`un generatore di tensione $g_mv_\pi$ in serie a $r_o$`],
        r`Nel modello $h$ equivalente il generatore dipende dalla corrente di base: $h_{fe}i_b$.`],
      ["D", r`Quando il modello $\pi$ e il modello $h$ del BJT danno gli stessi risultati?`,
        r`quando $h_{fe}=g_mr_\pi\simeq\beta$`, [r`quando $h_{fe}=g_m/r_\pi$`, r`quando $r_\pi=r_o$`, r`sempre, senza condizioni sui parametri`],
        r`$g_mv_\pi=g_mr_\pi i_b$: i due generatori coincidono se $h_{fe}=g_mr_\pi$.`],

      /* ---------- analisi completa ---------- */
      ["F", r`Nel circuito di piccolo segnale di un amplificatore a transistori, che cosa diventa l'alimentazione $V_{AL}$?`,
        r`massa: i generatori costanti si spengono`, [r`un circuito aperto`, r`un generatore di corrente`, r`resta $V_{AL}$`],
        r`Per questo nel circuito di piccolo segnale sia $R_B$ sia $R_C$ vanno a massa.`],
      ["M", r`A che cosa serve il condensatore $C_{in}$ all'ingresso dell'amplificatore?`,
        r`ad aggiungere il segnale senza disturbare la polarizzazione: in continua è un circuito aperto`, [r`a stabilizzare il punto di lavoro contro le variazioni di $\beta$`, r`ad aumentare il guadagno a bassa frequenza`, r`a filtrare le frequenze alte del segnale`],
        r`Il generatore di segnale non sposta il punto di lavoro.`],
      ["M", r`Che tipo di filtro formano $C_{in}$ e $R_{in}$ all'ingresso dell'amplificatore a emettitore comune?`,
        r`un passa-alto con $\omega_0=1/(R_{in}C_{in})$`, [r`un passa-basso con $\omega_0=1/(R_{in}C_{in})$`, r`un passa-alto con $\omega_0=R_{in}C_{in}$`, r`un passa-banda centrato su $\omega_0=\sqrt{R_{in}C_{in}}$`],
        r`$K(j\omega)=\dfrac{j\omega C_{in}R_{in}}{1+j\omega C_{in}R_{in}}$: le basse frequenze vengono bloccate.`],
      ["F", r`Quanto valgono modulo e fase di $K$ alla frequenza di taglio $\omega=\omega_0$ del passa-alto di ingresso?`,
        r`$|K|=1/\sqrt2$ (cioè $-3\ \text{dB}$) e fase $45^\circ$`, [r`$|K|=1/2$ (cioè $-6\ \text{dB}$) e fase $90^\circ$`, r`$|K|=1$ e fase $0^\circ$`, r`$|K|=0$ e fase $-45^\circ$`],
        r`$|K|=\dfrac{\omega/\omega_0}{\sqrt{1+(\omega/\omega_0)^2}}$ e $\angle K=\dfrac\pi2-\arctan\dfrac{\omega}{\omega_0}$.`],
      ["F", r`Come si comporta il passa-alto di ingresso per $\omega\ll\omega_0$?`,
        r`$|K|\simeq\omega/\omega_0$ cresce di $20\ \text{dB}$ per decade e il segnale è anticipato di $90^\circ$`, [r`$|K|\simeq1$ e fase nulla`, r`$|K|$ cala di $20\ \text{dB}$ per decade e il segnale è ritardato di $90^\circ$`, r`$|K|=1/\sqrt2$ e fase $45^\circ$`],
        r`Il condensatore è quasi un circuito aperto: il segnale passa poco.`],
      ["M", r`Quanto vale il guadagno a centro banda dell'amplificatore a emettitore comune elementare?`,
        r`$A_v\simeq-g_mR_C$`, [r`$A_v\simeq g_mR_C$`, r`$A_v\simeq-R_C/R_B$`, r`$A_v\simeq-\beta$`],
        r`A centro banda il condensatore è un cortocircuito: $v_o=-R_Cg_mv_\pi$ con $v_\pi=v_{in}$. Il segno meno è l'inversione di fase.`],
      ["D", r`Nell'amplificatore elementare con $R_B$ dall'alimentazione alla base, quanto vale la resistenza $R_{in}$ vista dopo il condensatore di ingresso?`,
        r`$R_B\parallel r_\pi$`, [r`$R_B+r_\pi$`, r`$r_\pi$ soltanto`, r`$R_C\parallel r_\pi$`],
        r`Nel piccolo segnale l'alimentazione è massa: $R_B$ va da base a massa, in parallelo a $r_\pi$.`],
      ["M", r`Come si sceglie $C_{in}$ in fase di progetto?`,
        r`abbastanza grande da avere $\omega_0$ molto più bassa della frequenza minima del segnale`, [r`abbastanza piccolo da avere $\omega_0$ sopra la banda del segnale`, r`in modo che $\omega_0$ coincida con la frequenza del segnale`, r`il più piccolo possibile, per non alterare la polarizzazione`],
        r`Così tutto il segnale è a centro banda e il guadagno è $-g_mR_C$.`],

      /* ---------- degenerazione ---------- */
      ["M", r`Perché la polarizzazione semplice con un solo resistore $R_B$ è poco affidabile?`,
        r`perché $I_{C,Q}=\beta(V_{AL}-V_{BE\gamma})/R_B$ dipende direttamente da $\beta$, che è molto incerto`, [r`perché $V_{BE\gamma}$ varia del $\pm70\%$`, r`perché $R_B$ cambia con la frequenza`, r`perché la corrente di base è nulla`],
        r`$\beta$ può differire del $\pm70\%$ tra esemplari e cambia di circa l'$1\%$ per grado: punto di lavoro e guadagno non sono controllati.`],
      ["M", r`Di quanto può variare $\beta$ tra due transistori dello stesso modello, e con la temperatura?`,
        r`anche del $\pm70\%$ tra esemplari, e di circa l'$1\%$ per ogni grado`, [r`al massimo dell'$1\%$ tra esemplari`, r`del $\pm70\%$ per ogni grado`, r`non varia: è un dato preciso del costruttore`],
        r`Per questo un buon circuito non deve dipendere da $\beta$.`],
      ["M", r`Come stabilizza il punto di lavoro il resistore $R_E$ sull'emettitore?`,
        r`se la corrente aumenta, sale la tensione su $R_E$; con la base tenuta ferma dal partitore $V_{BE}$ cala e la corrente torna giù`, [r`limita la tensione di alimentazione`, r`aumenta $\beta$`, r`porta il transistore in saturazione quando la corrente cresce`],
        r`Il circuito si autocorregge: è il primo esempio di retroazione.`],
      ["M", r`Nel circuito con degenerazione di emettitore, come si tratta il partitore di base $R_{B1}$–$R_{B2}$?`,
        r`lo si sostituisce con l'equivalente di Thevenin: $V_{Th}=V_{AL}\dfrac{R_{B2}}{R_{B1}+R_{B2}}$, $R_{Th}=R_{B1}\parallel R_{B2}$`, [r`lo si sostituisce con la sola resistenza $R_{B1}+R_{B2}$`, r`si trascura, perché la base non assorbe corrente`, r`lo si sostituisce con un generatore di corrente $V_{AL}/R_{B1}$`],
        r`Poi si scrive Kirchhoff sulla maglia di ingresso con $I_E=(\beta+1)I_B$ in $R_E$.`],
      ["D", r`Nella polarizzazione con degenerazione, $I_C=\beta\dfrac{V_{Th}-V_{BE\gamma}}{R_{Th}+(\beta+1)R_E}$. Quando la corrente diventa quasi indipendente da $\beta$?`,
        r`quando $(\beta+1)R_E\gg R_{Th}$: allora $I_C\simeq(V_{Th}-V_{BE\gamma})/R_E$`, [r`quando $R_{Th}\gg(\beta+1)R_E$`, r`quando $R_E=0$`, r`quando $V_{Th}=V_{BE\gamma}$`],
        r`$\beta$ compare sopra e sotto e si semplifica: la corrente dipende solo da tensioni e resistori.`],
      ["D", r`Nell'esempio del manuale con degenerazione di emettitore, $\beta$ passa da $50$ a $200$. Come cambia $I_C$?`,
        r`di circa il $13\%$ (da $1{,}19$ a $1{,}34\ \text{mA}$)`, [r`quadruplica, come $\beta$`, r`raddoppia`, r`non cambia affatto`],
        r`Con la polarizzazione semplice, invece, la corrente sarebbe passata da $0{,}57$ a $2{,}26\ \text{mA}$, quasi in saturazione.`],
      ["M", r`Quanto vale, approssimativamente, il guadagno dell'amplificatore con degenerazione di emettitore?`,
        r`$A_v\simeq-\dfrac{R_C\parallel R_L}{R_E}$, valido se $(1+h_{fe})R_E\gg r_\pi$`, [r`$A_v\simeq-g_m(R_C\parallel R_L)$`, r`$A_v\simeq-\dfrac{R_E}{R_C\parallel R_L}$`, r`$A_v\simeq-\beta\dfrac{R_C}{R_E}$`],
        r`Il guadagno dipende solo dal rapporto tra due resistenze, non dal transistore. Il prezzo è un guadagno più basso.`],
      ["D", r`Perché, con la degenerazione di emettitore, la resistenza di ingresso dell'amplificatore aumenta?`,
        r`perché $R_E$, vista dalla base, appare moltiplicata per $(1+h_{fe})$`, [r`perché $R_E$ si somma a $R_C$`, r`perché $r_\pi$ diventa infinita`, r`perché il partitore di base viene scollegato`],
        r`$R_{in}=R_{B1}\parallel R_{B2}\parallel\left[r_\pi+(1+h_{fe})R_E\right]$.`],
      ["D", r`Che cosa succede mettendo un condensatore molto grande in parallelo a $R_E$?`,
        r`il punto di lavoro non cambia (in continua il condensatore è aperto), mentre il guadagno torna $-g_m(R_C\parallel R_L)$`, [r`il punto di lavoro cambia e il guadagno resta $-(R_C\parallel R_L)/R_E$`, r`il transistore va in saturazione`, r`il guadagno si annulla`],
        r`Per il segnale il condensatore è un corto che "nasconde" $R_E$: si ottengono stabilità e guadagno insieme.`],
      ["D", r`Perché a volte si bypassa con il condensatore solo una parte di $R_E$?`,
        r`per scegliere un compromesso tra stabilità del guadagno e valore del guadagno`, [r`per ridurre la potenza dissipata da $R_E$`, r`per spostare il punto di lavoro in saturazione`, r`per eliminare il condensatore di ingresso`],
        r`La parte non bypassata resta nel circuito di segnale e fissa il guadagno come rapporto di resistenze.`],
      ["M", r`Nell'amplificatore con degenerazione di emettitore, a che cosa servono i condensatori $C_1$ e $C_2$?`,
        r`a separare ingresso e uscita dalla continua, senza alterare la polarizzazione`, [r`a bypassare $R_E$`, r`a formare un filtro passa-basso sull'uscita`, r`ad aumentare $\beta$`],
        r`$R_L$ è il carico, collegato attraverso $C_2$.`],
      ["D", r`Nell'amplificatore con degenerazione, $\beta$ passa da $50$ a $200$. Come cambia, secondo l'esempio del manuale, il guadagno?`,
        r`quasi per niente: da circa $-2{,}38$ a $-2{,}42$`, [r`quadruplica`, r`si dimezza`, r`cambia segno`],
        r`$A_v\simeq-(R_C\parallel R_L)/R_E=-2{,}48$: il guadagno praticamente non dipende dal transistore.`],
      ["D", r`Un amplificatore a emettitore comune ha $A_v=-g_mR_C$. Se $\beta$ raddoppia con lo stesso $R_B$, che cosa succede al guadagno, nella polarizzazione semplice?`,
        r`raddoppia anch'esso, perché raddoppia $I_{C,Q}$ e quindi $g_m$ (se il transistore resta in zona attiva)`, [r`resta uguale, perché $g_m$ non dipende da $\beta$`, r`si dimezza`, r`si annulla`],
        r`$I_{C,Q}=\beta I_B$ con $I_B$ fissato da $R_B$: il guadagno segue $\beta$. È il difetto che la degenerazione corregge.`],

      ["F", r`Qual è il simbolo del BJT studiato nel manuale e come si chiama il collegamento più usato?`,
        r`il BJT NPN; il collegamento più usato è a emettitore comune`, [r`il MOS a canale n; il collegamento più usato è a source comune`, r`il BJT PNP; il collegamento più usato è a base comune`, r`il diodo Zener; il collegamento più usato è in inversa`],
        r`Nel collegamento a emettitore comune l'emettitore è condiviso tra porta di ingresso e porta di uscita.`],
      ["F", r`In quale regione il BJT si comporta come un generatore di corrente pilotato?`,
        r`in zona attiva`, [r`in saturazione`, r`in interdizione`, r`in breakdown`],
        r`In zona attiva $i_C=\beta i_B$ non dipende da $v_{CE}$: è la zona in cui il transistore amplifica.`],
      ["F", r`Che cosa diventano i condensatori di disaccoppiamento nel circuito di piccolo segnale, a frequenza abbastanza alta?`,
        r`cortocircuiti`, [r`circuiti aperti`, r`generatori di tensione`, r`resistori di valore $r_\pi$`],
        r`In generale sono impedenze $1/(j\omega C)$; a centro banda si trattano come fili.`],
      ["D", r`Nell'esempio di BJT come interruttore ($V_{AL}=5\ \text{V}$, $R_C=1\ \text{k}\Omega$, $\beta=100$) si calcola $R_B\simeq45\ \text{k}\Omega$ e si sceglie il valore commerciale $39\ \text{k}\Omega$. Perché non $47\ \text{k}\Omega$?`,
        r`perché un valore più piccolo dà più corrente di base e mantiene il margine per la saturazione`, [r`perché un valore più grande farebbe saturare troppo il transistore`, r`perché $47\ \text{k}\Omega$ non è un valore commerciale`, r`perché con $39\ \text{k}\Omega$ il transistore resta in zona attiva`],
        r`Con $39\ \text{k}\Omega$: $I_B=110\ \mu\text{A}$, $\beta I_B=11\ \text{mA}>4{,}8\ \text{mA}$: saturo con margine.`],
      ["D", r`Nell'esempio di polarizzazione semplice del manuale ($R_B=1\ \text{M}\Omega$, $R_C=4{,}7\ \text{k}\Omega$), che cosa succede passando da $\beta=50$ a $\beta=200$?`,
        r`la corrente passa da $0{,}57$ a $2{,}26\ \text{mA}$ e $V_{CE}$ scende da $9{,}3$ a $1{,}4\ \text{V}$: quasi in saturazione`, [r`la corrente resta circa costante`, r`la corrente cambia solo del $13\%$`, r`il transistore va in interdizione`],
        r`$I_C=\beta(V_{AL}-V_{BE\gamma})/R_B$ è proporzionale a $\beta$: senza degenerazione il punto di lavoro non è controllato.`],
      ["D", r`Nel modello a parametri $y$, perché si pone $y_{12}\simeq0$?`,
        r`perché nel transistore l'uscita praticamente non "torna indietro" sull'ingresso: $i_B$ quasi non dipende da $v_{CE}$`, [r`perché $i_C$ non dipende da $v_{BE}$`, r`perché $r_o$ è nulla`, r`perché la base non assorbe corrente`],
        r`$y_{12}=\partial i_B/\partial v_{CE}$ a $v_{BE}$ costante.`],

      /* ================= GENERATORI ================= */
      () => { const b = pick([50, 80, 100, 150, 200]), IB = pick([5, 10, 20, 25, 40]); const IC = b * IB / 1000;
        const m = MC(IC, [IB / b, (b + 1) * IB / 1000, b * IB], mA);
        return ["F", r`Un BJT in zona attiva ha $\beta=${b}$ e $I_B=${IB}\ \mu\text{A}$. Quanto vale $I_C$?`, m.good, m.bad, r`$I_C=\beta I_B=${b}\cdot${IB}\ \mu\text{A}=${n(IC)}\ \text{mA}$.`]; },
      () => { const b = pick([50, 100, 150, 200]), IC = pick([1, 2, 5, 10]); const IE = IC * (b + 1) / b;
        const f4 = (x) => "$" + u(x, r`\text{mA}`, 4) + "$";
        const m = MC(IE, [IC, IC * (b - 1) / b, IC * (b + 1)], f4);
        return ["F", r`Un BJT in zona attiva ha $\beta=${b}$ e $I_C=${IC}\ \text{mA}$. Quanto vale la corrente di emettitore?`, m.good, m.bad,
          r`$I_B=I_C/\beta=${n(IC / b * 1000)}\ \mu\text{A}$; $I_E=I_C+I_B=${n(IE, 4)}\ \text{mA}$.`]; },
      () => { const IC = pick([0.5, 1, 2, 2.6, 5]); const g = IC / VT * 1000;
        const m = MC(g, [VT / IC, IC * VT / 1000, g / 100], mS);
        return ["F", r`Un BJT è polarizzato con $I_{C,Q}=${n(IC)}\ \text{mA}$ a $27\ {}^\circ\text{C}$ ($V_T=26\ \text{mV}$). Quanto vale $g_m$?`, m.good, m.bad,
          r`$g_m=I_{C,Q}/V_T=${n(IC)}/26=${n(g)}\ \text{mS}$.`]; },
      () => { const IC = pick([0.5, 1, 2, 5]), b = pick([50, 100, 150, 200]); const g = IC / VT; const rp = b / g / 1000;
        const m = MC(rp, [g * b, VT / IC / 1000, rp * 10], kO);
        return ["M", r`Un BJT ha $I_{C,Q}=${n(IC)}\ \text{mA}$, $\beta=${b}$, $V_T=26\ \text{mV}$. Quanto vale $r_\pi$?`, m.good, m.bad,
          r`$g_m=${n(g * 1000)}\ \text{mS}$; $r_\pi=\beta/g_m=${b}/${n(g)}\ \text{S}=${n(rp)}\ \text{k}\Omega$.`]; },
      () => { const IC = pick([0.5, 1, 2, 4]), VA = pick([50, 80, 100, 150]); const ro = VA / IC;
        const m = MC(ro, [IC / VA * 1000, VA * IC, VA / IC / 1000], kO);
        return ["M", r`Un BJT ha $I_{C,Q}=${n(IC)}\ \text{mA}$ e tensione di Early $|V_A|=${VA}\ \text{V}$. Quanto vale circa $r_o$?`, m.good, m.bad,
          r`$r_o\simeq|V_A|/I_{C,Q}=${VA}/${n(IC)}\ \text{mA}=${n(ro)}\ \text{k}\Omega$.`]; },
      () => { const VAL = pick([5, 9, 12]), RC = pick([0.47, 1, 2.2]), Vs = 0.2; const IC = (VAL - Vs) / RC;
        const m = MC(IC, [VAL / RC + 0.7, (VAL - 0.7) / RC, VAL * RC], mA);
        return ["F", r`Un BJT usato come interruttore ha $R_C=${n(RC)}\ \text{k}\Omega$ verso $V_{AL}=${VAL}\ \text{V}$ e $V_{CE,sat}=0{,}2\ \text{V}$. Quanto vale la corrente di collettore da saturo?`, m.good, m.bad,
          r`$I_C=\dfrac{V_{AL}-V_{CE,sat}}{R_C}=\dfrac{${n(VAL - Vs)}}{${n(RC)}}=${n(IC)}\ \text{mA}$.`]; },
      () => { const VAL = pick([5, 12]), RC = pick([1, 2.2]), b = pick([50, 100, 200]); const IC = (VAL - 0.2) / RC; const IB = 2 * IC / b; const RB = (VAL - 0.7) / IB;
        const m = MC(RB, [(VAL - 0.7) / (IC / b), VAL / IB, (VAL - 0.7) / IC], kO);
        return ["D", r`Interruttore a BJT: $V_{AL}=${VAL}\ \text{V}$, $R_C=${n(RC)}\ \text{k}\Omega$, $\beta=${b}$, $V_{CE,sat}=0{,}2\ \text{V}$, $V_{BE\gamma}=0{,}7\ \text{V}$. Il comando vale $${VAL}\ \text{V}$. Quale $R_B$ dà una corrente di base doppia del minimo necessario per saturare?`, m.good, m.bad,
          r`$I_{C}=${n(IC)}\ \text{mA}$; minimo $I_B=I_C/\beta=${n(IC / b * 1000)}\ \mu\text{A}$, con margine $2$: $${n(IB * 1000)}\ \mu\text{A}$. $R_B=\dfrac{${n(VAL - 0.7)}\ \text{V}}{${n(IB * 1000)}\ \mu\text{A}}=${n(RB)}\ \text{k}\Omega$ (poi si sceglie il valore commerciale inferiore).`]; },
      () => { const VAL = 5, RC = 1, b = pick([50, 100, 200]), RB = pick([10, 22, 39, 100, 220, 470]); const IB = 4.3 / RB, ICs = 4.8; const sat = b * IB > ICs;
        const good = sat ? r`in saturazione, perché $\beta I_B=${n(b * IB)}\ \text{mA}>${n(ICs)}\ \text{mA}$` : r`in zona attiva, perché $\beta I_B=${n(b * IB)}\ \text{mA}<${n(ICs)}\ \text{mA}$`;
        const bad = sat ? [r`in zona attiva, perché $I_B>0$`, r`in interdizione, perché $I_B$ è piccola`, r`in zona attiva, perché $\beta I_B>${n(ICs)}\ \text{mA}$`]
                        : [r`in saturazione, perché $I_B>0$`, r`in interdizione, perché $\beta I_B<${n(ICs)}\ \text{mA}$`, r`in saturazione, perché $\beta I_B<${n(ICs)}\ \text{mA}$`];
        return ["D", r`BJT con $V_{AL}=5\ \text{V}$, $R_C=1\ \text{k}\Omega$, $\beta=${b}$, $V_{CE,sat}=0{,}2\ \text{V}$, $V_{BE\gamma}=0{,}7\ \text{V}$; comando di $5\ \text{V}$ sulla base attraverso $R_B=${RB}\ \text{k}\Omega$. In che regione lavora?`, good, bad,
          r`$I_B=4{,}3/${RB}=${n(IB * 1000)}\ \mu\text{A}$; la corrente massima che il circuito può dare è $I_{C,sat}=(5-0{,}2)/1=4{,}8\ \text{mA}$. Si confronta con $\beta I_B$.`]; },
      () => { const s = semp();
        const m = MC(s.VCE, [s.VAL - s.RC * s.IB / 1000, s.VAL - s.RC * s.IC - 0.7, s.RC * s.IC], V);
        return ["M", r`Polarizzazione semplice: $V_{AL}=${s.VAL}\ \text{V}$, $R_B=${s.RB}\ \text{k}\Omega$ dall'alimentazione alla base, $R_C=${n(s.RC)}\ \text{k}\Omega$, $\beta=${s.b}$, $V_{BE\gamma}=0{,}7\ \text{V}$. Quanto vale $V_{CE}$?`, m.good, m.bad,
          r`$I_B=\dfrac{${s.VAL}-0{,}7}{${s.RB}\ \text{k}\Omega}=${n(s.IB)}\ \mu\text{A}$, $I_C=${n(s.IC)}\ \text{mA}$, $V_{CE}=${s.VAL}-${n(s.RC)}\cdot${n(s.IC)}=${n(s.VCE)}\ \text{V}>V_{CE,sat}$: zona attiva.`]; },
      () => { const s = semp();
        const m = MC(s.IC, [s.IB / 1000, s.VAL / s.RB * s.b, s.IC * (s.b + 1) / s.b * 2], mA);
        return ["F", r`Polarizzazione semplice: $V_{AL}=${s.VAL}\ \text{V}$, $R_B=${s.RB}\ \text{k}\Omega$, $\beta=${s.b}$, $V_{BE\gamma}=0{,}7\ \text{V}$, transistore in zona attiva. Quanto vale $I_{C,Q}$?`, m.good, m.bad,
          r`$I_{C,Q}=\beta\dfrac{V_{AL}-V_{BE\gamma}}{R_B}=${s.b}\cdot\dfrac{${n(s.VAL - 0.7)}}{${s.RB}\ \text{k}\Omega}=${n(s.IC)}\ \text{mA}$.`]; },
      () => { const VAL = pick([9, 12, 15]), RC = pick([2.2, 3.3, 4.7]), b = pick([100, 120, 150]); const IC = VAL / 2 / RC, IB = IC / b, RB = (VAL - 0.7) / IB;
        const m = MC(RB, [VAL / 2 / IB, VAL / IB, (VAL - 0.7) / IC], kO);
        return ["D", r`Polarizzazione semplice con $V_{AL}=${VAL}\ \text{V}$, $R_C=${n(RC)}\ \text{k}\Omega$, $\beta=${b}$, $V_{BE\gamma}=0{,}7\ \text{V}$. Quale $R_B$ dà $V_{CE,Q}=V_{AL}/2$?`, m.good, m.bad,
          r`$I_C=\dfrac{V_{AL}/2}{R_C}=${n(IC)}\ \text{mA}$, $I_B=${n(IB * 1000)}\ \mu\text{A}$, $R_B=\dfrac{${n(VAL - 0.7)}\ \text{V}}{I_B}=${n(RB)}\ \text{k}\Omega$.`]; },
      () => { const IC = pick([0.5, 1, 2, 2.05]), RC = pick([2.2, 3.3, 4.7, 10]); const A = IC / VT * RC * 1000;
        const m = MC(A, [A / 1000, RC / (VT / IC), IC * RC], (x) => "$" + n(-x) + "$");
        return ["M", r`Amplificatore a emettitore comune con $I_{C,Q}=${n(IC)}\ \text{mA}$ ($V_T=26\ \text{mV}$) e $R_C=${n(RC)}\ \text{k}\Omega$. Quanto vale il guadagno a centro banda?`, m.good, m.bad,
          r`$A_v=-g_mR_C=-\dfrac{${n(IC)}}{26}\ \text{S}\cdot${n(RC * 1000, 4)}\ \Omega=-${n(A)}$.`]; },
      () => { const A = pick([10, 50, 100, 173, 200, 500]); const d = 20 * Math.log10(A);
        const m = MC(d, [10 * Math.log10(A), -d, 20 * Math.log(A)], DB);
        return ["M", r`Un amplificatore a emettitore comune ha $A_v=-${A}$. Quanto vale il modulo del guadagno in decibel?`, m.good, m.bad,
          r`$|A_v|_{dB}=20\log_{10}${A}=${n(d)}\ \text{dB}$; il segno meno indica solo l'inversione di fase.`]; },
      () => { const RB = pick([220, 470, 1000]), rp = pick([1.3, 1.5, 2.6, 5.2]), C = pick([0.1, 1, 10]); const Rin = par(RB, rp); const f0 = 1 / (2 * Math.PI * Rin * 1000 * C * 1e-6);
        const m = MC(f0, [1 / (Rin * 1000 * C * 1e-6), 1 / (2 * Math.PI * RB * 1000 * C * 1e-6), f0 * 10], Hz);
        return ["D", r`Amplificatore a emettitore comune con $R_B=${RB}\ \text{k}\Omega$, $r_\pi=${n(rp)}\ \text{k}\Omega$ e $C_{in}=${n(C)}\ \mu\text{F}$. Quanto vale la frequenza di taglio $f_0=\omega_0/(2\pi)$ del passa-alto di ingresso?`, m.good, m.bad,
          r`$R_{in}=R_B\parallel r_\pi=${n(Rin)}\ \text{k}\Omega$; $f_0=\dfrac{1}{2\pi R_{in}C_{in}}=${n(f0)}\ \text{Hz}$.`]; },
      () => { const x = pick([0.1, 0.5, 1, 2, 10]), A = pick([50, 100, 173]); const K = x / Math.sqrt(1 + x * x); const g = A * K;
        const m = MC(g, [A * x, A / Math.sqrt(2), A * (1 - K) + 1], NUM);
        return ["D", r`Un amplificatore a emettitore comune ha $|A_v|=${A}$ a centro banda. Quanto vale $|A_v|$ alla frequenza $f=${n(x)}\,f_0$, dove $f_0$ è il taglio del passa-alto di ingresso?`, m.good, m.bad,
          r`$|K|=\dfrac{f/f_0}{\sqrt{1+(f/f_0)^2}}=\dfrac{${n(x)}}{\sqrt{1+${n(x * x)}}}=${n(K)}$, quindi $|A_v|=${A}\cdot${n(K)}=${n(g)}$.`]; },
      () => { const d = deg();
        const m = MC(d.Vth, [d.VAL * d.R1 / (d.R1 + d.R2), d.VAL * d.R2 / d.R1, d.VAL / 2], V);
        return ["M", r`Rete di base con $V_{AL}=${d.VAL}\ \text{V}$, $R_{B1}=${d.R1}\ \text{k}\Omega$ (verso l'alimentazione) e $R_{B2}=${d.R2}\ \text{k}\Omega$ (verso massa). Quanto vale la tensione di Thevenin vista dalla base?`, m.good, m.bad,
          r`$V_{Th}=V_{AL}\dfrac{R_{B2}}{R_{B1}+R_{B2}}=${d.VAL}\cdot\dfrac{${d.R2}}{${d.R1 + d.R2}}=${n(d.Vth)}\ \text{V}$; $R_{Th}=${n(d.Rth)}\ \text{k}\Omega$.`]; },
      () => { const d = deg();
        const m = MC(d.IC, [(d.Vth - 0.7) / d.Rth * d.b, d.Vth / d.RE, (d.Vth - 0.7) / (d.Rth + d.RE) * d.b / 10], mA);
        return ["D", r`Polarizzazione con degenerazione: $V_{Th}=${n(d.Vth)}\ \text{V}$, $R_{Th}=${n(d.Rth)}\ \text{k}\Omega$, $R_E=${n(d.RE)}\ \text{k}\Omega$, $\beta=${d.b}$, $V_{BE\gamma}=0{,}7\ \text{V}$. Quanto vale $I_C$ (formula esatta)?`, m.good, m.bad,
          r`$I_B=\dfrac{V_{Th}-V_{BE\gamma}}{R_{Th}+(\beta+1)R_E}=\dfrac{${n(d.Vth - 0.7)}}{${n(d.Rth)}+${d.b + 1}\cdot${n(d.RE)}}=${n(d.IB * 1000)}\ \mu\text{A}$; $I_C=\beta I_B=${n(d.IC)}\ \text{mA}$.`]; },
      () => { const d = deg(); const ap = (d.Vth - 0.7) / d.RE;
        const m = MC(ap, [d.Vth / d.RE, (d.Vth - 0.7) / (d.RE + d.Rth), (d.Vth - 0.7) / d.RE * d.b / 10], mA);
        return ["M", r`Polarizzazione con degenerazione di emettitore e $(\beta+1)R_E\gg R_{Th}$: $V_{Th}=${n(d.Vth)}\ \text{V}$, $R_E=${n(d.RE)}\ \text{k}\Omega$, $V_{BE\gamma}=0{,}7\ \text{V}$. Quanto vale circa $I_C$?`, m.good, m.bad,
          r`$I_C\simeq\dfrac{V_{Th}-V_{BE\gamma}}{R_E}=\dfrac{${n(d.Vth - 0.7)}}{${n(d.RE)}}=${n(ap)}\ \text{mA}$: non dipende da $\beta$.`]; },
      () => { const d = deg();
        const m = MC(d.VCE, [d.VAL - d.RC * d.IC, d.VAL - (d.RC + d.RE) * d.IC - 0.7, d.VAL - d.RE * d.IC], V);
        return ["D", r`Amplificatore con degenerazione: $V_{AL}=${d.VAL}\ \text{V}$, $R_C=${n(d.RC)}\ \text{k}\Omega$, $R_E=${n(d.RE)}\ \text{k}\Omega$, $\beta=${d.b}$; si è trovato $I_C=${n(d.IC)}\ \text{mA}$. Quanto vale $V_{CE}$?`, m.good, m.bad,
          r`$V_{CE}=V_{AL}-R_CI_C-R_EI_E$ con $I_E=\tfrac{\beta+1}{\beta}I_C=${n(d.IC * (d.b + 1) / d.b)}\ \text{mA}$: $V_{CE}=${n(d.VCE)}\ \text{V}>V_{CE,sat}$, zona attiva.`]; },
      () => { const d = deg(); const g = d.IC / VT, rp = d.b / g / 1000, RCL = par(d.RC, d.RL); const Av = RCL * d.b / (rp + (1 + d.b) * d.RE);
        const neg = (x) => "$" + n(-x) + "$";
        const m = MC(Av, [g * RCL * 1000, d.RC / d.RE, RCL * d.b / rp], neg);
        return ["D", r`Amplificatore con degenerazione di emettitore: $R_C=${n(d.RC)}\ \text{k}\Omega$, $R_L=${n(d.RL)}\ \text{k}\Omega$, $R_E=${n(d.RE)}\ \text{k}\Omega$, $h_{fe}=\beta=${d.b}$, $r_\pi=${n(rp)}\ \text{k}\Omega$. Quanto vale il guadagno a centro banda (formula esatta)?`, m.good, m.bad,
          r`$A_v=-(R_C\parallel R_L)\dfrac{h_{fe}}{r_\pi+(1+h_{fe})R_E}=-${n(RCL)}\cdot\dfrac{${d.b}}{${n(rp)}+${d.b + 1}\cdot${n(d.RE)}}=-${n(Av)}$ (approssimato: $-${n(RCL / d.RE)}$).`]; },
      () => { const RC = pick([3.3, 4.7, 10]), RL = pick([4.7, 10, 22]), RE = pick([0.47, 1, 1.2, 2.2]); const A = par(RC, RL) / RE;
        const neg = (x) => "$" + n(-x) + "$";
        const m = MC(A, [RC / RE, (RC + RL) / RE, RE / par(RC, RL)], neg);
        return ["M", r`Amplificatore con degenerazione di emettitore, $R_C=${n(RC)}\ \text{k}\Omega$, $R_L=${n(RL)}\ \text{k}\Omega$, $R_E=${n(RE)}\ \text{k}\Omega$. Quanto vale approssimativamente il guadagno?`, m.good, m.bad,
          r`$A_v\simeq-\dfrac{R_C\parallel R_L}{R_E}=-\dfrac{${n(par(RC, RL))}}{${n(RE)}}=-${n(A)}$.`]; },
      () => { const d = deg(); const rp = d.b * VT / d.IC / 1000; const Rb = rp + (1 + d.b) * d.RE; const Rin = par(d.Rth, Rb);
        const m = MC(Rin, [par(d.Rth, rp), Rb, d.Rth], kO);
        return ["D", r`Amplificatore con degenerazione: $R_{B1}\parallel R_{B2}=${n(d.Rth)}\ \text{k}\Omega$, $r_\pi=${n(rp)}\ \text{k}\Omega$, $h_{fe}=${d.b}$, $R_E=${n(d.RE)}\ \text{k}\Omega$ non bypassata. Quanto vale la resistenza di ingresso?`, m.good, m.bad,
          r`Dalla base si vede $r_\pi+(1+h_{fe})R_E=${n(Rb)}\ \text{k}\Omega$; in parallelo al partitore: $R_{in}=${n(Rin)}\ \text{k}\Omega$.`]; },
      () => { const IC = pick([1, 1.18, 1.29, 2]), RC = pick([3.3, 4.7]), RL = pick([4.7, 10]); const A = IC / VT * par(RC, RL) * 1000;
        const neg = (x) => "$" + n(-x) + "$";
        const m = MC(A, [par(RC, RL), IC / VT * RC * 1000, A / 1000], neg);
        return ["M", r`Amplificatore con $R_E$ completamente bypassata da un grande condensatore: $I_{C,Q}=${n(IC)}\ \text{mA}$, $R_C=${n(RC)}\ \text{k}\Omega$, $R_L=${n(RL)}\ \text{k}\Omega$, $V_T=26\ \text{mV}$. Quanto vale il guadagno a centro banda?`, m.good, m.bad,
          r`$R_E$ è nascosta per il segnale: $A_v=-g_m(R_C\parallel R_L)=-${n(IC / VT * 1000)}\ \text{mS}\cdot${n(par(RC, RL))}\ \text{k}\Omega=-${n(A)}$.`]; },
      () => { const A = pick([20, 50, 100, 150]), vin = pick([1, 2, 5, 10]); const vo = A * vin;
        const m = MC(vo, [vin / A, vo / 2, vo * 2], mV);
        return ["F", r`Un amplificatore ha $A_v=-${A}$. In ingresso c'è una sinusoide di ampiezza $${vin}\ \text{mV}$. Quanto vale l'ampiezza della sinusoide di uscita?`, m.good, m.bad,
          r`$|v_o|=|A_v|\,v_{in}=${A}\cdot${vin}=${vo}\ \text{mV}$, sfasata di $180^\circ$.`]; },
      () => { const g = pick([20, 38.5, 50, 76.9]), rp = pick([1.3, 2, 2.6]); const h = g * rp;
        const m = MC(h, [g / rp, rp / g * 1000, g * rp * 10], NUM);
        return ["M", r`Un BJT ha $g_m=${n(g)}\ \text{mS}$ e $r_\pi=${n(rp)}\ \text{k}\Omega$. Quanto vale $h_{fe}$ del modello $h$ equivalente?`, m.good, m.bad,
          r`$h_{fe}=g_mr_\pi=${n(g)}\ \text{mS}\cdot${n(rp)}\ \text{k}\Omega=${n(h)}\simeq\beta$.`]; },
    ];
  })()
});
