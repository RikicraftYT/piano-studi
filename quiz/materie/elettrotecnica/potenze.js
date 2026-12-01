registerTopic("potenze", {
  name: "Potenza in alternata e rifasamento",
  blurb: "Potenza attiva, reattiva, apparente e complessa, conservazione, linee di trasmissione, caduta di tensione e rendimento, rifasamento, massimo trasferimento",
  questions: (() => {
    const n = G.n, u = G.u, int = G.int, pick = G.pick;
    const F = (unit) => (x) => "$" + u(x, unit) + "$";
    const V = F(r`\text{V}`), A = F(r`\text{A}`), W = F(r`\text{W}`), VAR = F(r`\text{VAR}`), VA = F(r`\text{VA}`), O = F(r`\Omega`), UF = F(r`\mu\text{F}`), KW = F(r`\text{kW}`), KVAR = F(r`\text{kVAR}`), KVA = F(r`\text{kVA}`);
    const PI = Math.PI, rad = (x) => x * PI / 180, deg = (x) => x * 180 / PI;
    const num = (x) => "$" + n(x) + "$";
    const pctf = (x) => "$" + n(x, 3) + r`\%$`;
    return [
      /* ---------- definizioni ---------- */
      ["F", r`In regime sinusoidale la potenza istantanea $p(t)=u(t)\,i(t)$ di un bipolo è:`,
        r`un termine costante (la potenza attiva) più un termine che oscilla a frequenza doppia con valor medio nullo`, [r`costante`, r`una sinusoide alla stessa frequenza della tensione, con valor medio nullo`, r`sempre positiva`],
        r`$p=\tfrac12\hat U\hat I\cos(\varphi_u-\varphi_i)+\tfrac12\hat U\hat I\cos(2\omega t+\varphi_u+\varphi_i)$.`],
      ["F", r`Come si calcola la potenza attiva di un bipolo in regime sinusoidale?`,
        r`$P=\tfrac12\hat U\hat I\cos(\varphi_u-\varphi_i)=U_{eff}I_{eff}\cos\varphi$`, [r`$P=\hat U\hat I$`, r`$P=\tfrac12\hat U\hat I\sin(\varphi_u-\varphi_i)$`, r`$P=U_{eff}I_{eff}$ sempre`],
        r`È il valor medio della potenza istantanea su un periodo. Con i valori di picco compare il $\tfrac12$, con gli efficaci no.`],
      ["F", r`In quali unità si esprimono potenza attiva, reattiva e apparente?`,
        r`watt (W), volt-ampere reattivi (VAR), volt-ampere (VA)`, [r`watt per tutte e tre`, r`VA, W, VAR`, r`joule, watt, volt`],
        r`Sono tutte dimensionalmente $\text{V}\cdot\text{A}$; le unità diverse servono a non confonderle.`],
      ["M", r`Che cos'è la potenza apparente $S=\tfrac12\hat U\hat I$?`,
        r`il prodotto delle ampiezze diviso 2 (cioè $U_{eff}I_{eff}$): il valore massimo che la potenza attiva potrebbe avere; non si conserva`, [r`la potenza effettivamente consumata, che si conserva`, r`la parte immaginaria della potenza complessa`, r`la potenza dissipata nei resistori`],
        r`$S$ è anche l'ampiezza della parte oscillante di $p(t)$. Si usa per dimensionare macchine e linee (che sentono la corrente), ma non vale per essa il bilancio.`],
      ["F", r`Come si definisce la potenza complessa di un bipolo (con fasori di picco)?`,
        r`$\underline S=\tfrac12\underline U\,\underline I^{*}=P+jQ$`, [r`$\underline S=\underline U\,\underline I$`, r`$\underline S=\tfrac12\underline U^{*}\underline I^{*}$`, r`$\underline S=\underline U/\underline I$`],
        r`Il coniugato della corrente fa comparire la differenza di fase $\varphi_u-\varphi_i$. Con fasori efficaci: $\underline S=\underline U\,\underline I^{*}$.`],
      ["M", r`Che cosa si conserva in un circuito in regime sinusoidale?`,
        r`la potenza complessa: quindi separatamente la potenza attiva e la potenza reattiva`, [r`solo la potenza apparente`, r`la potenza apparente e quella attiva`, r`nessuna potenza in media`],
        r`$\sum_k\underline S_k=0$ (tutte assorbite) comporta $\sum P_k=0$ e $\sum Q_k=0$. La potenza apparente non si conserva.`],
      ["M", r`La potenza reattiva di un bipolo vale:`,
        r`$Q=\tfrac12\hat U\hat I\sin(\varphi_u-\varphi_i)$`, [r`$Q=\tfrac12\hat U\hat I\cos(\varphi_u-\varphi_i)$`, r`$Q=\tfrac12\hat U\hat I$`, r`$Q=\hat U\hat I\tan(\varphi_u-\varphi_i)$`],
        r`È la parte immaginaria di $\underline S$.`],
      ["F", r`Quali bipoli passivi assorbono potenza attiva?`,
        r`solo i resistori`, [r`solo gli induttori`, r`induttori e condensatori`, r`tutti i bipoli in egual misura`],
        r`Nei resistori tensione e corrente sono in fase: $P=\tfrac12R\hat I^2=\hat U^2/(2R)$. $L$ e $C$ hanno sfasamento $\pm90^\circ$ e $\cos=0$.`],
      ["M", r`Che segno ha la potenza reattiva assorbita da un induttore e da un condensatore?`,
        r`positiva per l'induttore, negativa per il condensatore`, [r`negativa per l'induttore, positiva per il condensatore`, r`positiva per entrambi`, r`nulla per entrambi`],
        r`Induttore: $\varphi_u-\varphi_i=+90^\circ$, $Q_L=\tfrac12\omega L\hat I^2>0$. Condensatore: $-90^\circ$, $Q_C=-\tfrac12\omega C\hat U^2<0$.`],
      ["D", r`Che legame c'è tra la potenza reattiva di un induttore e la sua energia media?`,
        r`$Q_L=2\omega\,(W_L)_{media}$, con $(W_L)_{media}=\tfrac14L\hat I^2$`, [r`$Q_L=(W_L)_{media}/\omega$`, r`$Q_L=\omega\,(W_L)_{max}$ con $(W_L)_{max}=L\hat I^2$`, r`nessun legame`],
        r`$2\omega\cdot\tfrac14L\hat I^2=\tfrac12\omega L\hat I^2=Q_L$. La potenza reattiva misura lo scambio di energia con i campi.`],
      ["D", r`Per un condensatore vale $Q_C=-2\omega\,(W_C)_{media}$. Quanto vale l'energia media $(W_C)_{media}$?`,
        r`$+\tfrac14C\hat U^2$ (positiva: un'energia non può essere negativa)`, [r`$-\tfrac14C\hat U^2$`, r`$\tfrac12C\hat U^2$`, r`zero`],
        r`$u^2$ ha media $\hat U^2/2$, quindi $\tfrac12C\cdot\hat U^2/2$. Il segno meno sta nella relazione con $Q_C$, non nell'energia (nelle slide c'è un refuso su questo segno).`],
      ["M", r`La potenza complessa assorbita da un'impedenza $\underline Z$ percorsa da una corrente di ampiezza $\hat I$ è:`,
        r`$\underline S=\tfrac12\underline Z\,\hat I^2$`, [r`$\underline S=\tfrac12\underline Z^{*}\hat I^2$`, r`$\underline S=\tfrac12|\underline Z|\,\hat I^2$`, r`$\underline S=\underline Z\,\hat I$`],
        r`$\tfrac12\underline U\underline I^*=\tfrac12\underline Z\underline I\underline I^*=\tfrac12\underline Z\hat I^2$: la parte reale di $\underline Z$ dà $P$, la parte immaginaria $Q$.`],
      ["D", r`In funzione della tensione, la potenza complessa assorbita da un'impedenza $\underline Z$ è:`,
        r`$\underline S=\dfrac{\hat U^2}{2\,\underline Z^{*}}=\tfrac12\underline Y^{*}\hat U^2$`, [r`$\underline S=\dfrac{\hat U^2}{2\,\underline Z}$`, r`$\underline S=\tfrac12\underline Y\,\hat U^2$`, r`$\underline S=\tfrac12\underline Z\,\hat U^2$`],
        r`$\underline I^*=\underline U^*/\underline Z^*$, quindi $\tfrac12\underline U\underline U^*/\underline Z^*$. Il coniugato si dimentica facilmente.`],
      ["M", r`Un generatore alimenta tre carichi in parallelo che assorbono $\underline S_1$, $\underline S_2$, $\underline S_3$. Quanto vale la potenza complessa erogata dal generatore?`,
        r`$\underline S_G=\underline S_1+\underline S_2+\underline S_3$`, [r`$|\underline S_G|=|\underline S_1|+|\underline S_2|+|\underline S_3|$`, r`$\underline S_G=\underline S_1\,\underline S_2\,\underline S_3$`, r`dipende dall'ordine dei carichi`],
        r`Conservazione della potenza complessa: si sommano $P$ con $P$ e $Q$ con $Q$.`],
      ["M", r`Nota la potenza complessa $\underline S_G$ erogata da un generatore di ampiezza $\hat E$, come si ottiene l'ampiezza della sua corrente?`,
        r`$\hat I_G=2|\underline S_G|/\hat E$`, [r`$\hat I_G=\mathrm{Re}(\underline S_G)/\hat E$`, r`$\hat I_G=|\underline S_G|/(2\hat E)$`, r`$\hat I_G=2P_G/\hat E$ sempre`],
        r`$|\underline S_G|=\tfrac12\hat E\hat I_G$. Usare solo $P$ trascurerebbe la parte di corrente legata a $Q$.`],
      ["F", r`Che cos'è il fattore di potenza di un carico?`,
        r`$\cos\varphi=P/S$, con $\varphi$ lo sfasamento tra tensione e corrente`, [r`$\sin\varphi=Q/S$`, r`il rapporto $Q/P$`, r`il rapporto tra tensione e corrente`],
        r`Vale 1 per un carico puramente resistivo, 0 per un carico puramente reattivo.`],
      ["M", r`Un carico è puramente induttivo. Quanto valgono $P$ e $Q$?`,
        r`$P=0$ e $Q=S>0$`, [r`$P=S$ e $Q=0$`, r`$P=0$ e $Q=-S$`, r`$P=Q=S/\sqrt2$`],
        r`Sfasamento $+90^\circ$: $\cos=0$, $\sin=1$.`],
      ["M", r`I generatori in regime sinusoidale possono:`,
        r`erogare o assorbire sia potenza attiva sia potenza reattiva, con qualsiasi combinazione di segni`, [r`solo erogare potenza attiva`, r`solo assorbire potenza reattiva`, r`erogare potenza attiva solo se assorbono potenza reattiva`],
        r`Dipende da come sono collegati e da cosa c'è nel circuito.`],
      ["M", r`Un wattmetro inserito su un carico in alternata misura:`,
        r`la potenza attiva $P$`, [r`la potenza apparente $S$`, r`la potenza reattiva $Q$`, r`il valore massimo della potenza istantanea`],
        r`Lo strumento fa la media del prodotto $u\,i$, cioè $P$.`],
      ["M", r`Un carico è un resistore $R$ in serie a una reattanza $X$, percorso da una corrente di ampiezza $\hat I$. Quanto valgono $P$ e $Q$?`,
        r`$P=\tfrac12R\hat I^2$ e $Q=\tfrac12X\hat I^2$`, [r`$P=\tfrac12|\underline Z|\hat I^2$ e $Q=0$`, r`$P=\tfrac12X\hat I^2$ e $Q=\tfrac12R\hat I^2$`, r`$P=R\hat I^2$ e $Q=X\hat I^2$`],
        r`$\underline S=\tfrac12(R+jX)\hat I^2$.`],
      ["M", r`Un carico assorbe $P$ e $Q$. Come si ricavano resistenza e reattanza della sua impedenza serie equivalente, nota l'ampiezza di corrente?`,
        r`$R=2P/\hat I^2$ e $X=2Q/\hat I^2$`, [r`$R=P/\hat I$ e $X=Q/\hat I$`, r`$R=2Q/\hat I^2$ e $X=2P/\hat I^2$`, r`$R=\hat I^2/(2P)$ e $X=\hat I^2/(2Q)$`],
        r`Da $\underline Z=2\underline S/\hat I^2$.`],
      ["D", r`La potenza reattiva di un circuito si conserva. Che cosa significa in pratica per un generatore che alimenta un induttore e un condensatore?`,
        r`la potenza reattiva erogata dal generatore è $Q_L+Q_C$: se si compensano, il generatore non fornisce potenza reattiva`, [r`il generatore fornisce sempre $|Q_L|+|Q_C|$`, r`il generatore fornisce solo $Q_L$`, r`la potenza reattiva del generatore è sempre nulla`],
        r`$Q_L>0$ e $Q_C<0$ si sommano algebricamente: è il principio del rifasamento.`],
      ["M", r`Perché un carico con basso fattore di potenza è indesiderato, a parità di potenza attiva?`,
        r`perché richiede più corrente, quindi più perdite e più caduta di tensione nelle linee`, [r`perché consuma più energia attiva`, r`perché abbassa la frequenza di rete`, r`perché il wattmetro non riesce a misurarlo`],
        r`$\hat I=2P/(\hat U\cos\varphi)$: a $P$ fissata, se $\cos\varphi$ scende la corrente sale.`],

      /* ---------- linea ---------- */
      ["M", r`Una linea monofase ha conduttore di andata e di ritorno, ciascuno con resistenza $R_L$ e reattanza $X_L$. Quanto vale l'impedenza totale della linea?`,
        r`$\underline Z=2R_L+j\,2X_L$`, [r`$\underline Z=R_L+jX_L$`, r`$\underline Z=R_L/2+jX_L/2$`, r`$\underline Z=2R_L\,X_L$`],
        r`I due conduttori sono in serie con il carico.`],
      ["M", r`La caduta di tensione su una linea monofase ($\Delta U=\hat E-\hat U$) si approssima con:`,
        r`$\Delta U\approx2R_L\hat I\cos\varphi+2X_L\hat I\sin\varphi$`, [r`$\Delta U\approx2R_L\hat I$`, r`$\Delta U\approx2R_L\hat I\sin\varphi+2X_L\hat I\cos\varphi$`, r`$\Delta U\approx|\underline Z|\,\hat I$`],
        r`Si trascura la componente in quadratura nel calcolo del modulo di $\underline E$. $\varphi$ è lo sfasamento del carico.`],
      ["M", r`Scritta in funzione delle potenze del carico, la caduta di tensione di linea è:`,
        r`$\Delta U\approx\dfrac{4R_LP+4X_LQ}{\hat U}$`, [r`$\Delta U\approx\dfrac{4R_LQ+4X_LP}{\hat U}$`, r`$\Delta U\approx\dfrac{2R_LP}{\hat U^2}$`, r`$\Delta U\approx(R_L+X_L)\,S$`],
        r`Da $\hat I\cos\varphi=2P/\hat U$ e $\hat I\sin\varphi=2Q/\hat U$.`],
      ["M", r`Il rendimento di una linea monofase che alimenta un carico $P$, $Q$ alla tensione $\hat U$ è:`,
        r`$\eta=\dfrac{P}{P+4R_L(P^2+Q^2)/\hat U^2}$`, [r`$\eta=\dfrac{P}{P+Q}$`, r`$\eta=\dfrac{P}{\sqrt{P^2+Q^2}}$`, r`$\eta=1-\dfrac{R_L}{X_L}$`],
        r`Perdite $=\tfrac12\cdot2R_L\hat I^2$ con $\hat I=2\sqrt{P^2+Q^2}/\hat U$.`],
      ["M", r`A parità di potenza attiva trasmessa, come cambiano perdite e caduta di tensione se il carico richiede meno potenza reattiva?`,
        r`diminuiscono entrambe`, [r`aumentano entrambe`, r`le perdite diminuiscono, la caduta aumenta`, r`non cambiano`],
        r`Meno $Q$ significa meno corrente. È il motivo per cui si rifasano gli impianti.`],
      ["M", r`Perché l'energia si trasmette ad alta tensione?`,
        r`perché a parità di potenza la corrente è minore: perdite e caduta relativa scendono con il quadrato della tensione`, [r`perché ad alta tensione aumenta la potenza reattiva`, r`perché ad alta tensione i conduttori hanno resistenza nulla`, r`perché la frequenza aumenta`],
        r`Perdite $\propto(P^2+Q^2)/\hat U^2$ e $\Delta U/\hat U\propto1/\hat U^2$.`],
      ["D", r`Una linea alimenta un carico ohmico-capacitivo. Che cosa può succedere alla tensione?`,
        r`la tensione al carico può risultare maggiore di quella alla partenza ($\hat E<\hat U$)`, [r`la tensione al carico è sempre la metà di quella alla partenza`, r`la caduta di tensione è sempre maggiore che con un carico induttivo`, r`la tensione al carico si annulla`],
        r`Con $Q<0$ il termine $4X_LQ/\hat U$ è negativo e può prevalere: $\Delta U<0$.`],
      ["D", r`Come si calcola esattamente la tensione $\hat E$ alla partenza della linea con il bilancio delle potenze?`,
        r`$\hat E=\dfrac{2}{\hat I}\sqrt{(P+R_L\hat I^2)^2+(Q+X_L\hat I^2)^2}$`, [r`$\hat E=\hat U+2R_L\hat I$`, r`$\hat E=\dfrac{2(P+Q)}{\hat I}$`, r`$\hat E=\sqrt{\hat U^2+(2R_L\hat I)^2}$`],
        r`Il generatore eroga $P+R_L\hat I^2$ e $Q+X_L\hat I^2$ (carico più linea, con $\tfrac12\cdot2R_L\hat I^2$); poi $\hat E=2|\underline S_G|/\hat I$.`],

      /* ---------- rifasamento ---------- */
      ["F", r`Come si rifasa un carico ohmico-induttivo?`,
        r`collegando un condensatore in parallelo al carico`, [r`collegando un induttore in parallelo`, r`collegando un resistore in serie`, r`aumentando la tensione di alimentazione`],
        r`Il condensatore assorbe potenza reattiva negativa e compensa quella positiva del carico.`],
      ["M", r`Che cosa cambia nel carico dopo il rifasamento con un condensatore in parallelo?`,
        r`nulla: il carico assorbe la stessa $P$ e la stessa $Q$; diminuisce la $Q$ richiesta alla rete`, [r`il carico assorbe meno potenza attiva`, r`la tensione sul carico si dimezza`, r`il carico diventa puramente resistivo`],
        r`Il condensatore è in parallelo: il carico vede la stessa tensione. Cambia solo la corrente in linea.`],
      ["M", r`Quanto vale la potenza reattiva di un condensatore di rifasamento sotto una tensione di ampiezza $\hat U$?`,
        r`$Q_C=-\tfrac12\omega C\hat U^2$`, [r`$Q_C=\tfrac12\omega C\hat U^2$`, r`$Q_C=-\dfrac{\hat U^2}{2\omega C}$`, r`$Q_C=-\omega C\hat U$`],
        r`Con i valori efficaci: $Q_C=-\omega CU^2$.`],
      ["M", r`Per un rifasamento perfetto di un carico che assorbe $Q$ (tensione di ampiezza $\hat U$), la capacità necessaria è:`,
        r`$C=\dfrac{2Q}{\omega\hat U^2}$`, [r`$C=\dfrac{Q}{2\omega\hat U^2}$`, r`$C=\dfrac{2P}{\omega\hat U^2}$`, r`$C=\dfrac{\omega\hat U^2}{2Q}$`],
        r`Imponendo $Q+Q_C=0$ con $Q_C=-\tfrac12\omega C\hat U^2$. Con valori efficaci $C=Q/(\omega U^2)$.`],
      ["M", r`Per portare il fattore di potenza da $\cos\varphi$ a $\cos\varphi'$ (rifasamento parziale), la capacità è:`,
        r`$C=\dfrac{2P(\tan\varphi-\tan\varphi')}{\omega\hat U^2}$`, [r`$C=\dfrac{2P(\cos\varphi'-\cos\varphi)}{\omega\hat U^2}$`, r`$C=\dfrac{2Q\tan\varphi'}{\omega\hat U^2}$`, r`$C=\dfrac{2P\tan\varphi}{\omega\hat U^2}$`],
        r`$Q_C=Q'-Q=P\tan\varphi'-P\tan\varphi$; la $P$ resta la stessa.`],
      ["M", r`Dopo un rifasamento perfetto, come sono la corrente di linea e la tensione?`,
        r`in fase, e la corrente di linea è la minima possibile per quella potenza attiva`, [r`in quadratura`, r`in opposizione`, r`la corrente è nulla`],
        r`Il carico più il condensatore assorbono solo $P$: $\hat I_G=2P/\hat U$.`],
      ["M", r`Che cosa succede se si mette un condensatore troppo grande (sovra-rifasamento)?`,
        r`la corrente di linea torna a crescere e diventa capacitiva (in anticipo)`, [r`la corrente si annulla`, r`la potenza attiva del carico aumenta`, r`il carico si spegne`],
        r`$Q+Q_C<0$: si ha di nuovo potenza reattiva in linea, di segno opposto.`],
      ["M", r`Come si rifasa un carico ohmico-capacitivo?`,
        r`con un induttore (reattanza induttiva) in parallelo`, [r`con un altro condensatore in parallelo`, r`con un resistore in parallelo`, r`non si può rifasare`],
        r`Serve potenza reattiva positiva per compensare quella negativa del carico.`],
      ["D", r`Nel diagramma fasoriale del rifasamento perfetto, la corrente del condensatore $\hat I_C$ è legata alla corrente del carico da:`,
        r`$\hat I_C=\hat I\sin\varphi$, da cui $C=\dfrac{\hat I\sin\varphi}{\omega\hat U}$`, [r`$\hat I_C=\hat I\cos\varphi$`, r`$\hat I_C=\hat I$`, r`$\hat I_C=\hat I\tan\varphi$`],
        r`Il condensatore deve annullare la componente della corrente del carico in quadratura con la tensione.`],
      ["D", r`Che cosa si ottiene con il rifasamento "in serie" (condensatore in serie al carico)?`,
        r`a parità di corrente si riduce la tensione richiesta al generatore`, [r`si riduce la corrente a parità di tensione`, r`si annulla la potenza attiva`, r`si aumenta la tensione sul carico a parità di tensione del generatore, sempre`],
        r`In serie la corrente è la stessa: la caduta sul condensatore compensa quella reattiva del carico.`],
      ["M", r`A parità di potenza attiva, di quanto si riduce la corrente di linea portando il fattore di potenza da $0{,}6$ a $1$?`,
        r`al $60\%$ del valore iniziale`, [r`al $40\%$`, r`al $36\%$`, r`non cambia`],
        r`$\hat I\propto1/\cos\varphi$: $\hat I'/\hat I=0{,}6/1$. Le perdite in linea scendono al $36\%$.`],

      /* ---------- massimo trasferimento ---------- */
      ["M", r`Un generatore con impedenza interna $\underline Z=R+jX$ alimenta un carico $\underline Z_u$ libero di variare. Quando la potenza attiva al carico è massima?`,
        r`quando $\underline Z_u=\underline Z^{*}=R-jX$`, [r`quando $\underline Z_u=\underline Z$`, r`quando $\underline Z_u=0$`, r`quando $\underline Z_u$ è infinita`],
        r`$X_u=-X$ annulla la reattanza totale (corrente massima), $R_u=R$ ottimizza il compromesso tra corrente e resistenza del carico.`],
      ["M", r`Quanto vale la massima potenza trasferibile a un carico da un generatore di ampiezza $\hat E$ e impedenza interna $R+jX$?`,
        r`$(P_u)_{max}=\dfrac{\hat E^2}{8R}$`, [r`$(P_u)_{max}=\dfrac{\hat E^2}{4R}$`, r`$(P_u)_{max}=\dfrac{\hat E^2}{2R}$`, r`$(P_u)_{max}=\dfrac{\hat E^2}{8|\underline Z|}$`],
        r`Con $\underline Z_u=\underline Z^*$: $\hat I=\hat E/(2R)$, $P_u=\tfrac12R\hat I^2=\hat E^2/(8R)$. Con valori efficaci: $E^2/(4R)$.`],
      ["D", r`Nella condizione di massimo trasferimento di potenza, quanto vale il rendimento (potenza al carico / potenza erogata dal generatore ideale)?`,
        r`$50\%$`, [r`$100\%$`, r`$25\%$`, r`$75\%$`],
        r`$R_u=R$ e la corrente è la stessa: metà della potenza si dissipa nell'impedenza interna. Per questo non si usa nelle linee di potenza.`],
      ["M", r`La potenza attiva assorbita da un carico $\underline Z_u=R_u+jX_u$ alimentato da un generatore $\hat E$ con impedenza $R+jX$ è:`,
        r`$P_u=\tfrac12\hat E^2\dfrac{R_u}{(R+R_u)^2+(X+X_u)^2}$`, [r`$P_u=\tfrac12\hat E^2\dfrac{R_u}{R+R_u}$`, r`$P_u=\tfrac12\hat E^2\dfrac{|\underline Z_u|}{|\underline Z+\underline Z_u|}$`, r`$P_u=\hat E^2\dfrac{R_u}{(R+R_u)^2}$`],
        r`$\hat I^2=\hat E^2/|\underline Z+\underline Z_u|^2$ e $P_u=\tfrac12R_u\hat I^2$.`],

      /* ---------- errori tipici ---------- */
      ["M", r`Due carichi in parallelo assorbono rispettivamente $S_1=1000\ \text{VA}$ e $S_2=1000\ \text{VA}$. La potenza apparente totale è necessariamente $2000\ \text{VA}$?`,
        r`no: lo è solo se i due carichi hanno lo stesso fattore di potenza; in generale si sommano $P$ e $Q$ e poi si calcola $S$`, [r`sì, sempre`, r`sì, se sono in parallelo`, r`no, è sempre $1000\ \text{VA}$`],
        r`$S=\sqrt{(P_1+P_2)^2+(Q_1+Q_2)^2}\le S_1+S_2$.`],
      ["M", r`Con quali valori nelle formule $P=\tfrac12\hat U\hat I\cos\varphi$ compare il fattore $\tfrac12$?`,
        r`con i valori di picco; con i valori efficaci si scrive $P=UI\cos\varphi$`, [r`con i valori efficaci`, r`sempre, con qualunque valore`, r`solo per i condensatori`],
        r`$\hat U\hat I/2=(\sqrt2U)(\sqrt2I)/2=UI$.`],
      ["D", r`Due carichi in parallelo: il primo assorbe $P_1=3\ \text{kW}$ con $Q_1=4\ \text{kVAR}$, il secondo $P_2=3\ \text{kW}$ con $Q_2=-4\ \text{kVAR}$. Qual è il fattore di potenza complessivo?`,
        r`$1$`, [r`$0{,}6$`, r`$0{,}8$`, r`$0$`],
        r`$P=6\ \text{kW}$, $Q=0$: il secondo carico (capacitivo) rifasa perfettamente il primo.`],

      ["F", r`Quanto vale il fattore di potenza di un carico puramente resistivo?`,
        r`$1$`, [r`$0$`, r`$0{,}707$`, r`dipende dalla frequenza`],
        r`Tensione e corrente in fase: $\varphi=0$, $\cos\varphi=1$, $Q=0$, $S=P$.`],
      ["F", r`Qual è la relazione tra potenza attiva, reattiva e apparente?`,
        r`$S^2=P^2+Q^2$`, [r`$S=P+Q$`, r`$P^2=S^2+Q^2$`, r`$S=P\cdot Q$`],
        r`Formano un triangolo rettangolo: $P=S\cos\varphi$, $Q=S\sin\varphi$, $\tan\varphi=Q/P$.`],
      ["F", r`Una potenza reattiva assorbita positiva indica un carico:`,
        r`ohmico-induttivo (corrente in ritardo sulla tensione)`, [r`ohmico-capacitivo`, r`puramente resistivo`, r`che eroga potenza attiva`],
        r`$Q=S\sin(\varphi_u-\varphi_i)>0$ quando la tensione anticipa la corrente.`],
      ["F", r`Il contatore di energia di un'abitazione misura (e fa pagare) principalmente:`,
        r`l'energia attiva, in kWh`, [r`l'energia apparente, in kVAh`, r`la potenza reattiva, in kVAR`, r`la corrente massima`],
        r`L'energia attiva è quella trasformata in lavoro o calore: $\int P\,dt$.`],
      ["F", r`A che cosa serve principalmente il rifasamento di un impianto?`,
        r`a ridurre la corrente in linea a parità di potenza attiva, quindi perdite e cadute di tensione`, [r`ad aumentare la potenza attiva del carico`, r`a ridurre la frequenza`, r`a trasformare il carico in un generatore`],
        r`Si annulla (o si riduce) la potenza reattiva che la rete deve trasportare.`],
      ["M", r`Perché induttori e condensatori ideali non assorbono potenza attiva?`,
        r`perché in ogni periodo immagazzinano energia e poi la restituiscono: il valor medio della potenza è nullo`, [r`perché la corrente che li attraversa è nulla`, r`perché la loro tensione è costante`, r`perché la loro impedenza è infinita`],
        r`Con uno sfasamento di $\pm90^\circ$ la potenza istantanea oscilla a $2\omega$ con media zero.`],
      ["M", r`Un carico RC serie in regime sinusoidale assorbe potenza reattiva:`,
        r`negativa`, [r`positiva`, r`nulla`, r`uguale alla potenza attiva`],
        r`$\underline Z=R-jX_C$: $Q=\tfrac12(-X_C)\hat I^2<0$.`],
      ["M", r`Perché i condensatori di rifasamento si installano possibilmente vicino ai carichi?`,
        r`perché così la corrente reattiva non percorre la linea a monte, che lavora con la sola corrente attiva`, [r`perché lontano dal carico non funzionano`, r`perché vicino al carico la tensione è più alta`, r`perché riducono la potenza attiva del carico`],
        r`Il condensatore fornisce localmente la potenza reattiva: tutta la rete a monte ne beneficia.`],
      ["D", r`In un rifasamento perfetto, che relazione c'è tra la corrente di linea $\hat I_G$ e la corrente del carico $\hat I$?`,
        r`$\hat I_G=\hat I\cos\varphi$`, [r`$\hat I_G=\hat I\sin\varphi$`, r`$\hat I_G=\hat I/\cos\varphi$`, r`$\hat I_G=\hat I$`],
        r`Resta solo la componente della corrente del carico in fase con la tensione.`],
      ["M", r`Con fasori espressi in valore efficace, la potenza complessa si scrive:`,
        r`$\underline S=\underline U\,\underline I^{*}$`, [r`$\underline S=\tfrac12\underline U\,\underline I^{*}$`, r`$\underline S=\underline U^{*}\underline I$`, r`$\underline S=2\,\underline U\,\underline I^{*}$`],
        r`Il $\tfrac12$ compare solo con i fasori di picco, perché $\hat U\hat I/2=UI$.`],
      ["D", r`Per un'utenza che deve lavorare alla tensione di rete, perché il rifasamento si fa di norma in parallelo e non in serie?`,
        r`perché in parallelo il carico resta alla tensione di rete e il condensatore non interferisce con il suo funzionamento`, [r`perché in serie il condensatore assorbirebbe potenza attiva`, r`perché in serie non si riduce mai la potenza reattiva`, r`perché in parallelo il condensatore non assorbe corrente`],
        r`In serie cambierebbe la tensione ai capi del carico al variare del suo assorbimento.`],

      /* ---------- GENERATE ---------- */
      () => { const S = pick([5, 10, 13, 25]), P = pick([3, 4, 5, 12, 20, 24]); if (P >= S) return ["F", r`Un carico ha $S=10\ \text{kVA}$ e $P=6\ \text{kW}$. Quanto vale $|Q|$?`, r`$8\ \text{kVAR}$`, [r`$4\ \text{kVAR}$`, r`$16\ \text{kVAR}$`, r`$11{,}7\ \text{kVAR}$`], r`$|Q|=\sqrt{S^2-P^2}=\sqrt{100-36}=8\ \text{kVAR}$.`];
        const Q = Math.sqrt(S * S - P * P);
        const m = G.mc(Q, [S - P, S + P, Math.hypot(S, P), Q * Q], KVAR);
        return ["F", r`Un carico ha potenza apparente $${S}\ \text{kVA}$ e potenza attiva $${P}\ \text{kW}$. Quanto vale il modulo della potenza reattiva?`, m.good, m.bad,
          r`$|Q|=\sqrt{S^2-P^2}=\sqrt{${S * S}-${P * P}}=${n(Q)}\ \text{kVAR}$.`]; },
      () => { const P = pick([4, 6, 8, 10]), Q = pick([3, 6, 8]), qc = pick([-1, -2, -3, -4]); const c2 = P / Math.hypot(P, Q + qc);
        const m = G.mc(c2, [P / Math.hypot(P, Q), P / Math.hypot(P, Q - qc), P / (P + Q + qc), 1], num);
        return ["M", r`Un carico assorbe $${P}\ \text{kW}$ e $${Q}\ \text{kVAR}$. Si aggiunge in parallelo un condensatore con $Q_C=${qc}\ \text{kVAR}$. Qual è il nuovo fattore di potenza visto dalla rete?`, m.good, m.bad,
          r`$Q'=${Q}${qc}=${Q + qc}\ \text{kVAR}$; $\cos\varphi'=\dfrac{${P}}{\sqrt{${P * P}+${(Q + qc) ** 2}}}=${n(c2)}$.`]; },
      () => { const U = pick([230, 400]), P = pick([500, 1000, 2000, 3000]); const R = U * U / P;
        const m = G.mc(R, [P / U, U / P, R / 2, R * 2], O);
        return ["F", r`Una stufa (carico resistivo) assorbe $${P}\ \text{W}$ a $${U}\ \text{V}$ efficaci. Quanto vale la sua resistenza?`, m.good, m.bad,
          r`$P=U^2/R\Rightarrow R=U^2/P=${U * U}/${P}=${n(R)}\ \Omega$.`]; },
      () => { const pf = pick([0.5, 0.6, 0.7, 0.8, 0.9]), P = pick([2, 5, 10]);
        const m = G.mc(P / pf, [P * pf, P / pf / pf, P, P * Math.sqrt(1 - pf * pf)], KVA);
        return ["F", r`Un motore assorbe $${P}\ \text{kW}$ con fattore di potenza $${n(pf)}$. Che potenza apparente deve fornire la rete?`, m.good, m.bad,
          r`$S=P/\cos\varphi=${P}/${n(pf)}=${n(P / pf)}\ \text{kVA}$: la rete e i cavi vanno dimensionati su questo valore.`]; },
      () => { const Uh = pick([100, 200, 325]), Ih = pick([2, 4, 5]), ph = pick([30, 45, 60, -30]); const P = 0.5 * Uh * Ih * Math.cos(rad(ph)), Q = 0.5 * Uh * Ih * Math.sin(rad(ph));
        const c = (a, b) => "$" + n(a) + (b < 0 ? "-" : "+") + "j" + n(Math.abs(b)) + r`\ \text{VA}$`;
        const good = c(P, Q); const bad = [c(2 * P, 2 * Q), c(P, -Q), c(Q, P)].filter((s, i, a) => s !== good && a.indexOf(s) === i);
        for (let k = 3; bad.length < 3; k++) { const s2 = c(P * k, Q * k); if (!bad.includes(s2)) bad.push(s2); }
        return ["M", r`Un bipolo ha $\underline U=${Uh}\ \text{V}$ (fase $0$) e $\underline I=${Ih}\,e^{${ph > 0 ? "-" : ""}j${Math.abs(ph)}^\circ}\ \text{A}$ (fasori di picco, convenzione utilizzatori). Quanto vale la potenza complessa assorbita?`, good, bad.slice(0, 3),
          r`$\underline S=\tfrac12\underline U\underline I^*=\tfrac12\cdot${Uh}\cdot${Ih}\,e^{${ph < 0 ? "-" : ""}j${Math.abs(ph)}^\circ}=${n(P)}${Q < 0 ? "-" : "+"}j${n(Math.abs(Q))}\ \text{VA}$.`]; },
      () => { const U = pick([100, 220, 230, 400]), I = pick([2, 5, 10, 16, 20]), c = pick([0.6, 0.7, 0.8, 0.9, 1]); const P = U * I * c;
        const m = G.mc(P, [U * I, U * I * Math.sqrt(1 - c * c) || U * I / 2, P / 2, P * Math.SQRT2], W);
        return ["F", r`Un carico è alimentato a $${U}\ \text{V}$ efficaci e assorbe $${I}\ \text{A}$ efficaci con $\cos\varphi=${n(c)}$. Quanta potenza attiva assorbe?`, m.good, m.bad,
          r`$P=U_{eff}I_{eff}\cos\varphi=${U}\cdot${I}\cdot${n(c)}=${n(P)}\ \text{W}$.`]; },
      () => { const Uh = pick([100, 200, 325, 400]), Ih = pick([2, 4, 10, 20]), c = pick([0.5, 0.6, 0.8, 1]); const P = 0.5 * Uh * Ih * c;
        const m = G.mc(P, [Uh * Ih * c, 0.5 * Uh * Ih, P * Math.SQRT2, P / 2], W);
        return ["M", r`Tensione e corrente di un bipolo hanno ampiezze $\hat U=${Uh}\ \text{V}$ e $\hat I=${Ih}\ \text{A}$, con $\cos(\varphi_u-\varphi_i)=${n(c)}$. Quanto vale $P$?`, m.good, m.bad,
          r`Con i valori di picco: $P=\tfrac12\hat U\hat I\cos\varphi=\tfrac12\cdot${Uh}\cdot${Ih}\cdot${n(c)}=${n(P)}\ \text{W}$.`]; },
      () => { const U = pick([100, 230, 400]), I = pick([5, 10, 20]), ph = pick([30, 37, 45, 60, -30, -45]); const Q = U * I * Math.sin(rad(ph));
        const m = G.mc(Q, [-Q, U * I * Math.cos(rad(ph)), U * I, Q / 2], VAR);
        return ["M", r`Un carico alimentato a $${U}\ \text{V}$ efficaci assorbe $${I}\ \text{A}$ efficaci; la corrente è ${ph > 0 ? "in ritardo" : "in anticipo"} di $${Math.abs(ph)}^\circ$ sulla tensione. Quanto vale $Q$?`, m.good, m.bad,
          r`$\varphi=\varphi_u-\varphi_i=${ph}^\circ$; $Q=UI\sin\varphi=${n(Q)}\ \text{VAR}$ (${ph > 0 ? "positiva: carico induttivo" : "negativa: carico capacitivo"}).`]; },
      () => { const P = pick([3, 6, 8, 12, 30]), Q = pick([4, 8, 6, 5, 16, 40]) * pick([1, -1]); const S = Math.hypot(P, Q);
        const m = G.mc(S, [P + Math.abs(Q), Math.abs(P - Math.abs(Q)) || P / 2, P * Math.abs(Q) / 10, S * S], KVA);
        return ["F", r`Un carico assorbe $P=${P}\ \text{kW}$ e $Q=${Q}\ \text{kVAR}$. Quanto vale la potenza apparente?`, m.good, m.bad,
          r`$S=\sqrt{P^2+Q^2}=\sqrt{${P * P}+${Q * Q}}=${n(S)}\ \text{kVA}$.`]; },
      () => { const S = pick([5, 10, 20, 50]), c = pick([0.6, 0.7, 0.8, 0.9]);
        const m = G.mc(S * c, [S * Math.sqrt(1 - c * c), S / c, S, S * c * c], KW);
        return ["F", r`Un carico ha potenza apparente $${S}\ \text{kVA}$ e fattore di potenza $${n(c)}$. Quanto vale la potenza attiva?`, m.good, m.bad, r`$P=S\cos\varphi=${n(S * c)}\ \text{kW}$.`]; },
      () => { const P = pick([3, 6, 8, 10, 12]), S = pick([5, 10, 15, 20]); if (P >= S) return ["F", r`Un carico assorbe $P=8\ \text{kW}$ con $S=10\ \text{kVA}$. Qual è il fattore di potenza?`, r`$0{,}8$`, [r`$0{,}6$`, r`$1{,}25$`, r`$0{,}75$`], r`$\cos\varphi=P/S=0{,}8$.`];
        const m = G.mc(P / S, [S / P, Math.sqrt(1 - (P / S) ** 2), 1 - P / S, P / S / 2], num);
        return ["F", r`Un carico assorbe $P=${P}\ \text{kW}$ con potenza apparente $S=${S}\ \text{kVA}$. Qual è il fattore di potenza?`, m.good, m.bad, r`$\cos\varphi=P/S=${n(P / S)}$.`]; },
      () => { const P = pick([4, 6, 8, 10, 20]), c = pick([0.6, 0.7, 0.8, 0.9]); const Q = P * Math.tan(Math.acos(c));
        const m = G.mc(Q, [P / c, P * c, P * Math.sqrt(1 - c * c), P], KVAR);
        return ["M", r`Un carico induttivo assorbe $P=${P}\ \text{kW}$ con $\cos\varphi=${n(c)}$. Quanta potenza reattiva assorbe?`, m.good, m.bad,
          r`$\tan\varphi=${n(Math.tan(Math.acos(c)))}$; $Q=P\tan\varphi=${n(Q)}\ \text{kVAR}$.`]; },
      () => { const P = pick([1000, 2000, 3000, 4600]), U = pick([230, 400]), c = pick([0.6, 0.8, 0.9, 1]); const I = P / (U * c);
        const m = G.mc(I, [P / U, P * c / U, I * Math.SQRT2, P / (U * c * Math.SQRT2)], A);
        return ["M", r`Un carico monofase assorbe $${P}\ \text{W}$ a $${U}\ \text{V}$ efficaci con $\cos\varphi=${n(c)}$. Qual è la corrente efficace?`, m.good, m.bad,
          r`$I=\dfrac{P}{U\cos\varphi}=\dfrac{${P}}{${U}\cdot${n(c)}}=${n(I)}\ \text{A}$.`]; },
      () => { const R = pick([5, 10, 20, 50]), Ih = pick([1, 2, 3, 4]);
        const m = G.mc(0.5 * R * Ih * Ih, [R * Ih * Ih, 0.5 * R * Ih, R * Ih * Ih / 4, 2 * R * Ih * Ih], W);
        return ["F", r`Un resistore da $${R}\ \Omega$ è percorso da una corrente sinusoidale di ampiezza $${Ih}\ \text{A}$. Quanta potenza attiva assorbe?`, m.good, m.bad,
          r`$P=\tfrac12R\hat I^2=\tfrac12\cdot${R}\cdot${Ih * Ih}=${n(0.5 * R * Ih * Ih)}\ \text{W}$ (con l'efficace $I=${n(Ih / Math.SQRT2)}\ \text{A}$: $RI^2$, stesso risultato).`]; },
      () => { const w = pick([100, 314, 1000]), L = pick([0.01, 0.05, 0.1, 0.2]), Ih = pick([1, 2, 5]); const Q = 0.5 * w * L * Ih * Ih;
        const m = G.mc(Q, [-Q, w * L * Ih * Ih, 0.5 * Ih * Ih / (w * L), Q / w], VAR);
        return ["M", r`Un induttore da $${n(L * 1000)}\ \text{mH}$ è percorso da una corrente di ampiezza $${Ih}\ \text{A}$ a $\omega=${w}\ \text{rad/s}$. Quanta potenza reattiva assorbe?`, m.good, m.bad,
          r`$Q_L=\tfrac12\omega L\hat I^2=\tfrac12\cdot${n(w * L)}\cdot${Ih * Ih}=${n(Q)}\ \text{VAR}$, positiva.`]; },
      () => { const w = pick([314, 1000]), C = pick([10, 50, 100, 200]), Uh = pick([10, 50, 100, 325]); const Q = -0.5 * w * C * 1e-6 * Uh * Uh;
        const m = G.mc(Q, [-Q, 2 * Q, Q / Uh, -0.5 * Uh * Uh / (w * C * 1e-6)], VAR);
        return ["M", r`Un condensatore da $${C}\ \mu\text{F}$ è sottoposto a una tensione di ampiezza $${Uh}\ \text{V}$ a $\omega=${w}\ \text{rad/s}$. Quanta potenza reattiva assorbe?`, m.good, m.bad,
          r`$Q_C=-\tfrac12\omega C\hat U^2=-\tfrac12\cdot${w}\cdot${n(C * 1e-6)}\cdot${Uh * Uh}=${n(Q)}\ \text{VAR}$: negativa, cioè la "fornisce".`]; },
      () => { const p1 = pick([2, 3, 4]), q1 = pick([1, 2, 3]), p2 = pick([1, 2, 5]), q2 = pick([-1, 2, 4, -3]); const S = Math.hypot(p1 + p2, q1 + q2);
        const m = G.mc(S, [Math.hypot(p1, q1) + Math.hypot(p2, q2), p1 + p2 + q1 + q2, Math.hypot(p1 + p2, q1 - q2), p1 + p2], KVA);
        return ["M", r`Due carichi in parallelo assorbono $P_1=${p1}\ \text{kW}$, $Q_1=${q1}\ \text{kVAR}$ e $P_2=${p2}\ \text{kW}$, $Q_2=${q2}\ \text{kVAR}$. Qual è la potenza apparente totale?`, m.good, m.bad,
          r`Si sommano separatamente: $P=${p1 + p2}\ \text{kW}$, $Q=${q1 + q2}\ \text{kVAR}$; $S=\sqrt{P^2+Q^2}=${n(S)}\ \text{kVA}$. Sommare le $S$ dei singoli carichi è sbagliato.`]; },
      () => { const p = pick([600, 800, 1200, 2000]), q = pick([0, 450, 600, 800, 1600]), E = pick([100, 200, 325, 400]); const I = 2 * Math.hypot(p, q) / E;
        const m = G.mc(I, [2 * p / E, Math.hypot(p, q) / E, Math.hypot(p, q) / (2 * E), 2 * (p + q) / E], A);
        return ["M", r`Un generatore di ampiezza $\hat E=${E}\ \text{V}$ alimenta carichi che assorbono in totale $P=${p}\ \text{W}$ e $Q=${q}\ \text{VAR}$. Qual è l'ampiezza della corrente erogata?`, m.good, m.bad,
          r`$\hat I_G=\dfrac{2|\underline S_G|}{\hat E}=\dfrac{2\cdot${n(Math.hypot(p, q))}}{${E}}=${n(I)}\ \text{A}$.`]; },
      () => { const P = pick([100, 200, 400, 800]), Q = pick([100, 150, 300, -200]), Ih = pick([2, 4, 5, 10]); const R = 2 * P / (Ih * Ih), X = 2 * Q / (Ih * Ih);
        const c = (a, b) => "$" + n(a) + (b < 0 ? "-" : "+") + "j" + n(Math.abs(b)) + r`\ \Omega$`;
        const good = c(R, X); const bad = [c(P / (Ih * Ih), Q / (Ih * Ih)), c(X, R), c(2 * P / Ih, 2 * Q / Ih)].filter((s, i, a) => s !== good && a.indexOf(s) === i);
        for (let k = 3; bad.length < 3; k++) { const s2 = c(R * k, X * k); if (!bad.includes(s2)) bad.push(s2); }
        return ["M", r`Un carico assorbe $P=${P}\ \text{W}$ e $Q=${Q}\ \text{VAR}$ con una corrente di ampiezza $${Ih}\ \text{A}$. Qual è la sua impedenza (serie equivalente)?`, good, bad.slice(0, 3),
          r`$\underline Z=\dfrac{2\underline S}{\hat I^2}=\dfrac{2(${P}${Q < 0 ? "-" : "+"}j${Math.abs(Q)})}{${Ih * Ih}}$.`]; },
      () => { const RL = pick([0.1, 0.2, 0.5]), XL = pick([0.1, 0.2, 0.3]), P = pick([2000, 5000, 10000]), Q = pick([1000, 2000, 5000]), U = pick([325, 400, 565]); const dU = (4 * RL * P + 4 * XL * Q) / U;
        const m = G.mc(dU, [(4 * RL * Q + 4 * XL * P) / U, 4 * RL * P / U, (2 * RL * P + 2 * XL * Q) / U, dU * 2], V);
        return ["M", r`Una linea monofase ha, per conduttore, $R_L=${n(RL)}\ \Omega$ e $X_L=${n(XL)}\ \Omega$. Il carico assorbe $P=${P}\ \text{W}$ e $Q=${Q}\ \text{VAR}$ con $\hat U=${U}\ \text{V}$. Qual è circa la caduta di tensione (in ampiezza)?`, m.good, m.bad,
          r`$\Delta U\approx\dfrac{4R_LP+4X_LQ}{\hat U}=\dfrac{${n(4 * RL * P)}+${n(4 * XL * Q)}}{${U}}=${n(dU)}\ \text{V}$.`]; },
      () => { const RL = pick([0.2, 0.5, 1]), P = pick([2000, 4000, 8000]), Q = pick([0, 1500, 3000, 6000]), U = pick([325, 400, 565]); const loss = 4 * RL * (P * P + Q * Q) / (U * U); const eta = P / (P + loss) * 100;
        const m = G.mc(eta, [P / (P + 4 * RL * P * P / (U * U)) * 100 === eta ? 99.9 : P / (P + 4 * RL * P * P / (U * U)) * 100, P / Math.hypot(P, Q) * 100, 100 - loss / P * 200, eta - 5], pctf);
        return ["D", r`Una linea monofase ha $R_L=${n(RL)}\ \Omega$ per conduttore. Il carico assorbe $P=${P}\ \text{W}$, $Q=${Q}\ \text{VAR}$ a $\hat U=${U}\ \text{V}$. Qual è il rendimento della linea?`, m.good, m.bad,
          r`Perdite $=4R_L\dfrac{P^2+Q^2}{\hat U^2}=${n(loss)}\ \text{W}$; $\eta=\dfrac{P}{P+${n(loss)}}=${n(eta)}\%$.`]; },
      () => { const P = pick([1000, 2000, 4000]), Q = pick([0, 750, 1500, 3000]), U = pick([325, 400]); const I = 2 * Math.hypot(P, Q) / U;
        const m = G.mc(I, [2 * P / U, Math.hypot(P, Q) / U, 2 * (P + Q) / U, I / Math.SQRT2], A);
        return ["M", r`Un carico assorbe $P=${P}\ \text{W}$ e $Q=${Q}\ \text{VAR}$ con tensione di ampiezza $${U}\ \text{V}$. Qual è l'ampiezza della corrente in linea?`, m.good, m.bad,
          r`$\hat I=\dfrac{2\sqrt{P^2+Q^2}}{\hat U}=${n(I)}\ \text{A}$.`]; },
      () => { const U = 230, f = 50, Q = pick([500, 1000, 1380, 2000, 3000]); const C = Q / (2 * PI * f * U * U) * 1e6;
        const m = G.mc(C, [C * 2, C / 2, Q / (2 * PI * f * U) * 1e6 / 1000, C * Math.SQRT2], UF);
        return ["M", r`Un carico alimentato a $230\ \text{V}$ efficaci, $50\ \text{Hz}$, assorbe $Q=${Q}\ \text{VAR}$. Quale condensatore in parallelo lo rifasa perfettamente?`, m.good, m.bad,
          r`Con valori efficaci $C=\dfrac{Q}{\omega U^2}=\dfrac{${Q}}{314{,}2\cdot230^2}=${n(C)}\ \mu\text{F}$ (equivale a $2Q/(\omega\hat U^2)$ con $\hat U=230\sqrt2$).`]; },
      () => { const U = pick([230, 400]), P = pick([2000, 5000, 10000]), c1 = pick([0.6, 0.7, 0.8]), c2 = pick([0.9, 0.95]); const t1 = Math.tan(Math.acos(c1)), t2 = Math.tan(Math.acos(c2)); const C = P * (t1 - t2) / (2 * PI * 50 * U * U) * 1e6;
        const m = G.mc(C, [P * t1 / (2 * PI * 50 * U * U) * 1e6, P * (c2 - c1) / (2 * PI * 50 * U * U) * 1e6, C * 2, C / 2], UF);
        return ["D", r`Un carico assorbe $${P}\ \text{W}$ a $${U}\ \text{V}$ efficaci, $50\ \text{Hz}$, con $\cos\varphi=${n(c1)}$. Quale condensatore in parallelo porta il fattore di potenza a $${n(c2)}$?`, m.good, m.bad,
          r`$\tan\varphi=${n(t1)}$, $\tan\varphi'=${n(t2)}$; $C=\dfrac{P(\tan\varphi-\tan\varphi')}{\omega U^2}=${n(C)}\ \mu\text{F}$ (valori efficaci).`]; },
      () => { const U = pick([230, 400]), C = pick([20, 50, 100, 200]); const Q = -2 * PI * 50 * C * 1e-6 * U * U;
        const m = G.mc(Q, [-Q, Q / 2, Q * 2, Q / U], VAR);
        return ["M", r`Un condensatore da $${C}\ \mu\text{F}$ è collegato a $${U}\ \text{V}$ efficaci, $50\ \text{Hz}$. Quanta potenza reattiva assorbe?`, m.good, m.bad,
          r`$Q_C=-\omega CU^2=-314{,}2\cdot${n(C * 1e-6)}\cdot${U * U}=${n(Q)}\ \text{VAR}$.`]; },
      () => { const U = 230, P = pick([1840, 2300, 3450, 4600]), c = pick([0.6, 0.7, 0.8]); const I1 = P / (U * c), I2 = P / U;
        const m = G.mc(I2, [I1, P * c / U, I1 * c * c, I2 / c / c], A);
        return ["M", r`Un carico assorbe $${P}\ \text{W}$ a $230\ \text{V}$ efficaci con $\cos\varphi=${n(c)}$ (corrente $${n(I1)}\ \text{A}$). Dopo un rifasamento perfetto, quanto vale la corrente di linea?`, m.good, m.bad,
          r`Resta solo la parte attiva: $I=P/U=${n(I2)}\ \text{A}$. La potenza del carico non cambia.`]; },
      () => { const c1 = pick([0.5, 0.6, 0.7, 0.8]), c2 = pick([0.9, 0.95, 1]); const ratio = (c1 / c2) ** 2 * 100;
        const m = G.mc(ratio, [c1 / c2 * 100, (1 - c1 / c2) * 100, c2 / c1 * 100, ratio / 2], pctf);
        return ["D", r`A parità di potenza attiva e di tensione, il fattore di potenza di un carico passa da $${n(c1)}$ a $${n(c2)}$. A che percentuale si riducono le perdite nella linea?`, m.good, m.bad,
          r`$I\propto1/\cos\varphi$, perdite $\propto I^2$: $(${n(c1)}/${n(c2)})^2=${n(ratio)}\%$ delle perdite iniziali.`]; },
      () => { const E = pick([10, 20, 50, 100]), R = pick([2, 4, 5, 10, 25]);
        const m = G.mc(E * E / (8 * R), [E * E / (4 * R), E * E / (2 * R), E * E / R, E / (8 * R)], W);
        return ["M", r`Un generatore di ampiezza $\hat E=${E}\ \text{V}$ ha impedenza interna con parte reale $R=${R}\ \Omega$. Qual è la massima potenza attiva trasferibile a un carico?`, m.good, m.bad,
          r`$(P_u)_{max}=\dfrac{\hat E^2}{8R}=\dfrac{${E * E}}{${8 * R}}=${n(E * E / (8 * R))}\ \text{W}$, con $\underline Z_u=\underline Z^*$.`]; },
      () => { const R = pick([2, 4, 5, 8, 10]), X = pick([3, 6, 10, 12]) * pick([1, -1]);
        const c = (a, b) => "$" + n(a) + (b < 0 ? "-" : "+") + "j" + n(Math.abs(b)) + r`\ \Omega$`;
        return ["F", r`Un generatore ha impedenza interna $\underline Z=${R}${X < 0 ? "-" : "+"}j${Math.abs(X)}\ \Omega$. Quale carico assorbe la massima potenza attiva?`, c(R, -X), [c(R, X), c(-R, X), c(2 * R, 0)],
          r`Il coniugato: $\underline Z_u=\underline Z^*=${R}${X < 0 ? "+" : "-"}j${Math.abs(X)}\ \Omega$. La reattanza si annulla e $R_u=R$.`]; },
      () => { const E = pick([20, 50, 100]), R = pick([4, 5, 10]), X = pick([3, 5, 10]), Ru = pick([2, 4, 5, 10, 20]); const P = 0.5 * E * E * Ru / ((R + Ru) ** 2 + X * X);
        const m = G.mc(P, [0.5 * E * E * Ru / (R + Ru) ** 2, E * E * Ru / ((R + Ru) ** 2 + X * X), E * E / (8 * R), P / 2], W);
        return ["D", r`Un generatore $\hat E=${E}\ \text{V}$ con impedenza interna $${R}+j${X}\ \Omega$ alimenta un resistore da $${Ru}\ \Omega$. Quanta potenza attiva gli arriva?`, m.good, m.bad,
          r`$\hat I^2=\dfrac{${E * E}}{(${R}+${Ru})^2+${X}^2}=${n(E * E / ((R + Ru) ** 2 + X * X))}$; $P_u=\tfrac12R_u\hat I^2=${n(P)}\ \text{W}$.`]; },
      () => { const L = pick([10, 50, 100, 200]), Ih = pick([1, 2, 4]); const Wm = 0.25 * L * Ih * Ih;
        const m = G.mc(Wm, [0.5 * L * Ih * Ih, L * Ih * Ih, Wm / 2, Wm * 4], F(r`\text{mJ}`));
        return ["D", r`Un induttore da $${L}\ \text{mH}$ è percorso da una corrente sinusoidale di ampiezza $${Ih}\ \text{A}$. Quanto vale la sua energia media su un periodo?`, m.good, m.bad,
          r`$(W_L)_{media}=\tfrac12L\,\overline{i^2}=\tfrac12L\dfrac{\hat I^2}{2}=\tfrac14L\hat I^2=${n(Wm)}\ \text{mJ}$ (il massimo è il doppio).`]; },
      () => { const w = pick([314, 1000]), Wm = pick([1, 2, 5, 10]);
        const m = G.mc(2 * w * Wm, [w * Wm, -2 * w * Wm, Wm / w, 2 * Wm], VAR);
        return ["D", r`Un induttore in regime sinusoidale a $\omega=${w}\ \text{rad/s}$ ha energia media $${Wm}\ \text{J}$. Quanta potenza reattiva assorbe?`, m.good, m.bad,
          r`$Q_L=2\omega(W_L)_{media}=2\cdot${w}\cdot${Wm}=${2 * w * Wm}\ \text{VAR}$.`]; },
      () => { const pa = pick([3, 6, 10]), qa = pick([4, 8]), pb = pick([2, 4, 5]), qb = pick([0, -2, 1, -3]); const cf = (pa + pb) / Math.hypot(pa + pb, qa + qb);
        const m = G.mc(cf, [(pa / Math.hypot(pa, qa) + (pb / Math.hypot(pb, qb) || 1)) / 2, (pa + pb) / (Math.hypot(pa, qa) + Math.hypot(pb, qb)) === cf ? 0.5 : (pa + pb) / (Math.hypot(pa, qa) + Math.hypot(pb, qb)), pa / Math.hypot(pa, qa), 1], num);
        return ["D", r`Due carichi in parallelo: il primo assorbe $${pa}\ \text{kW}$ e $${qa}\ \text{kVAR}$, il secondo $${pb}\ \text{kW}$ e $${qb}\ \text{kVAR}$. Qual è il fattore di potenza complessivo?`, m.good, m.bad,
          r`$P=${pa + pb}$, $Q=${qa + qb}$, $S=${n(Math.hypot(pa + pb, qa + qb))}$; $\cos\varphi=P/S=${n(cf)}$.`]; },
      () => { const U = pick([100, 230, 400]), I = pick([2, 5, 10, 13]);
        const m = G.mc(U * I, [U * I / 2, U * I * Math.SQRT2, U * I * 2, U / I], VA);
        return ["F", r`Un carico alimentato a $${U}\ \text{V}$ efficaci assorbe $${I}\ \text{A}$ efficaci. Quanto vale la sua potenza apparente?`, m.good, m.bad,
          r`$S=U_{eff}I_{eff}=${U * I}\ \text{VA}$ (con i valori di picco: $\tfrac12\hat U\hat I$, stesso numero).`]; },
      () => { const pu = pick([0, 30, 60]), pi2 = pick([-60, -30, 0, 30, 60]), Uh = pick([100, 200]), Ih = pick([2, 4, 10]); const ph = pu - pi2; const P = 0.5 * Uh * Ih * Math.cos(rad(ph));
        const m = G.mc(P, [0.5 * Uh * Ih * Math.cos(rad(pu + pi2)), 0.5 * Uh * Ih * Math.sin(rad(ph)), Uh * Ih * Math.cos(rad(ph)), 0.5 * Uh * Ih], W);
        return ["M", r`Un bipolo ha $u=${Uh}\cos(\omega t${pu ? "+" + pu + "^\\circ" : ""})\ \text{V}$ e $i=${Ih}\cos(\omega t${pi2 < 0 ? pi2 + "^\\circ" : pi2 > 0 ? "+" + pi2 + "^\\circ" : ""})\ \text{A}$ (convenzione utilizzatori). Quanta potenza attiva assorbe?`, m.good, m.bad,
          r`$\varphi_u-\varphi_i=${ph}^\circ$; $P=\tfrac12\cdot${Uh}\cdot${Ih}\cdot\cos(${ph}^\circ)=${n(P)}\ \text{W}$.`]; },
      () => { const pu = pick([0, 20, 45]), pi2 = pick([-50, -20, 10, 40, 80]); const ph = pu - pi2; const s = ph > 0 ? 1 : -1;
        if (ph === 0) return ["F", r`Tensione e corrente di un bipolo sono in fase. Quanto vale la sua potenza reattiva?`, r`zero`, [r`positiva`, r`negativa`, r`pari alla potenza apparente`], r`$\sin0=0$: il bipolo si comporta da resistore.`];
        return ["M", r`Un bipolo ha tensione con fase $${pu}^\circ$ e corrente con fase $${pi2}^\circ$. Che segno ha la potenza reattiva assorbita e come si comporta?`, s > 0 ? r`positiva: comportamento ohmico-induttivo` : r`negativa: comportamento ohmico-capacitivo`, [s > 0 ? r`negativa: comportamento ohmico-capacitivo` : r`positiva: comportamento ohmico-induttivo`, r`nulla: comportamento resistivo`, r`non si può dire senza conoscere le ampiezze`],
          r`$\varphi_u-\varphi_i=${ph}^\circ$: $\sin(${ph}^\circ)${s > 0 ? ">" : "<"}0$. ${s > 0 ? "La corrente è in ritardo." : "La corrente è in anticipo."}`]; },
      () => { const pl = pick([1000, 2000]), ql = pick([800, 1500]), qc = pick([-500, -800, -1500, -2000]); const Q = ql + qc;
        const m = G.mc(Q, [ql - qc, ql, qc, Math.abs(ql) + Math.abs(qc)], VAR);
        return ["M", r`Un generatore alimenta in parallelo un carico ($P=${pl}\ \text{W}$, $Q=${ql}\ \text{VAR}$) e un condensatore ($Q_C=${qc}\ \text{VAR}$). Quanta potenza reattiva eroga il generatore?`, m.good, m.bad,
          r`Conservazione: $Q_G=${ql}+(${qc})=${Q}\ \text{VAR}$${Q < 0 ? " (negativa: il sistema è sovra-rifasato)" : ""}.`]; },
      () => { const Uh = pick([100, 200, 325]), Ih = pick([2, 5, 10]);
        const m = G.mc(0.5 * Uh * Ih, [Uh * Ih, 0, Uh * Ih / Math.SQRT2, Uh * Ih * 2], VA);
        return ["D", r`Tensione e corrente di un bipolo hanno ampiezze $${Uh}\ \text{V}$ e $${Ih}\ \text{A}$. Qual è l'ampiezza della parte oscillante (a $2\omega$) della potenza istantanea?`, m.good, m.bad,
          r`$p=P+\tfrac12\hat U\hat I\cos(2\omega t+\dots)$: l'ampiezza è $S=\tfrac12\hat U\hat I=${n(0.5 * Uh * Ih)}$.`]; },
      () => { const U = 230, I = pick([5, 10, 20]), c = pick([0.6, 0.8]); const Ic = I * Math.sqrt(1 - c * c); const C = Ic / (2 * PI * 50 * U) * 1e6;
        const m = G.mc(C, [I / (2 * PI * 50 * U) * 1e6, I * c / (2 * PI * 50 * U) * 1e6, C * 2, C / Math.SQRT2], UF);
        return ["D", r`Un carico a $230\ \text{V}$ efficaci, $50\ \text{Hz}$, assorbe $${I}\ \text{A}$ con $\cos\varphi=${n(c)}$ (induttivo). Con il metodo delle correnti, quale $C$ lo rifasa perfettamente?`, m.good, m.bad,
          r`Il condensatore deve portare $I_C=I\sin\varphi=${n(Ic)}\ \text{A}$; $C=\dfrac{I\sin\varphi}{\omega U}=${n(C)}\ \mu\text{F}$.`]; },
      () => { const U = pick([220, 230, 400]), P = pick([1000, 2000, 3000]), RL = pick([0.25, 0.5, 1]); const I = P / U; const loss = 2 * RL * I * I;
        const m = G.mc(loss, [RL * I * I, 4 * RL * I * I, 2 * RL * I, loss / 2 === loss ? 1 : loss * 1.5], W);
        return ["M", r`Una linea monofase con $R_L=${n(RL)}\ \Omega$ per conduttore alimenta un carico resistivo da $${P}\ \text{W}$ a $${U}\ \text{V}$ efficaci. Quanta potenza si perde nella linea?`, m.good, m.bad,
          r`$I=P/U=${n(I)}\ \text{A}$ (efficaci); due conduttori: $P_{perse}=2R_LI^2=${n(loss)}\ \text{W}$.`]; },
    ];
  })()
});
