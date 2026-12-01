registerTopic("alimentatori", {
  name: "Alimentatori e regolatori",
  blurb: "Cap. 5 · Schema a blocchi, rendimento e sensibilità, raddrizzatori a semionda, a presa centrale e a ponte di Graetz, filtro capacitivo, ripple e picchi di corrente, regolatore a Zener, regolatori a commutazione: duty cycle, volt-secondi, buck, boost, buck-boost",
  questions: (() => {
    const n = G.n, u = G.u, int = G.int, pick = G.pick;
    const F = (unit) => (x) => "$" + u(x, unit) + "$";
    // errate di riserva con lo stesso segno della corretta (evita i valori opposti aggiunti da G.mc)
    const MC = (c, cands, fmt) => G.mc(c, cands.concat([c * 2, c / 2, c * 1.5, c * 3]), fmt);
    const V = F(r`\text{V}`), mA = F(r`\text{mA}`), A = F(r`\text{A}`), W = F(r`\text{W}`), mW = F(r`\text{mW}`), O = F(r`\Omega`);
    const mF = F(r`\text{mF}`), ms = F(r`\text{ms}`), PC = (x) => "$" + n(x) + r`\%$`, NUM = (x) => "$" + n(x) + "$";
    return [
      /* ---------- a che cosa serve, schema ---------- */
      ["F", r`Da quali sorgenti prende tipicamente energia un alimentatore, e perché non vanno bene così come sono?`,
        r`dalla rete, che è alternata ($230\ \text{V}$ efficaci a $50\ \text{Hz}$), o da una batteria, la cui tensione cambia mentre si scarica`, [r`dalla rete, che è continua ma troppo bassa`, r`da una batteria, che è alternata`, r`dalla rete, che fornisce già $5\ \text{V}$ continui ma rumorosi`],
        r`I circuiti elettronici vogliono tensioni continue, precise e stabili, come $5$ o $3{,}3\ \text{V}$.`],
      ["F", r`Qual è l'ordine dei blocchi di un alimentatore da rete?`,
        r`filtro EMI, trasformatore, raddrizzatore, filtro passa-basso, regolatore, carico`, [r`trasformatore, regolatore, raddrizzatore, filtro EMI, carico`, r`raddrizzatore, trasformatore, regolatore, filtro passa-basso, carico`, r`filtro passa-basso, raddrizzatore, trasformatore, regolatore, carico`],
        r`Se la sorgente è una batteria si parte direttamente dal regolatore.`],
      ["F", r`A che cosa serve il filtro EMI all'ingresso di un alimentatore?`,
        r`a bloccare i disturbi, in uscita verso la rete e in entrata verso il circuito`, [r`a togliere il ripple dalla tensione raddrizzata`, r`ad abbassare la tensione di rete`, r`a rendere la tensione sempre positiva`],
        r`Impedisce che i disturbi dell'alimentatore escano verso la rete e che quelli della rete entrino nel circuito.`],
      ["F", r`Quali sono i due compiti del trasformatore in un alimentatore da rete?`,
        r`abbassare la tensione e isolare il circuito dalla rete`, [r`raddrizzare la tensione e filtrarla`, r`alzare la tensione e regolarla`, r`limitare la corrente e proteggere dalle scariche`],
        r`L'isolamento dalla rete è importante per la sicurezza. Con più secondari si ottengono più tensioni.`],
      ["F", r`Che cosa fa il raddrizzatore?`,
        r`rende la tensione sempre dello stesso segno: da alternata diventa pulsante`, [r`rende la tensione perfettamente continua`, r`abbassa la tensione al valore desiderato`, r`stabilizza la tensione contro le variazioni del carico`],
        r`Dopo il raddrizzatore il filtro passa-basso smussa le pulsazioni e il regolatore rende la tensione precisa.`],
      ["F", r`Qual è il compito del regolatore di tensione?`,
        r`rendere la tensione sul carico precisa e stabile, qualunque cosa succeda all'ingresso o al carico`, [r`trasformare l'alternata in continua`, r`isolare il circuito dalla rete`, r`eliminare i disturbi verso la rete`],
        r`Senza regolatore la tensione dipenderebbe dalla rete e il ripple dalla corrente assorbita.`],
      ["F", r`Come si definisce il rendimento di un alimentatore?`,
        r`$\eta=P_L/P_{IN}$, rapporto tra potenza data al carico e potenza presa dalla sorgente`, [r`$\eta=P_{IN}/P_L$`, r`$\eta=P_D/P_{IN}$`, r`$\eta=V_o/V_e$ in ogni caso`],
        r`Equivalentemente $\eta=1-P_D/P_{IN}$, con $P_D=P_{IN}-P_L$ potenza persa.`],
      ["M", r`Perché un rendimento basso è un problema per un alimentatore?`,
        r`perché la potenza persa diventa calore: batterie che durano meno e bisogno di dissipatori`, [r`perché la tensione di uscita diventa negativa`, r`perché aumenta il ripple`, r`perché il trasformatore satura`],
        r`La potenza persa non sparisce: scalda l'alimentatore.`],
      ["M", r`Che cosa misura la sensibilità $S_{V_e}^{V_o}=\dfrac{\Delta V_o/V_o}{\Delta V_e/V_e}\cdot100$?`,
        r`di quanto per cento cambia l'uscita se l'ingresso cambia dell'$1\%$: un buon alimentatore l'ha molto piccola`, [r`il rendimento dell'alimentatore`, r`il rapporto tra tensione di uscita e di ingresso`, r`il ripple percentuale`],
        r`Analogamente si definiscono le sensibilità alla corrente di carico e alla temperatura.`],

      /* ---------- raddrizzatori ---------- */
      ["F", r`Com'è fatto un raddrizzatore a semplice semionda e quanto vale l'uscita quando il diodo conduce?`,
        r`un diodo in serie al carico; in conduzione $V_o=V_e-V_\gamma$`, [r`un diodo in parallelo al carico; in conduzione $V_o=V_\gamma$`, r`quattro diodi a ponte; in conduzione $V_o=V_e-2V_\gamma$`, r`un diodo in serie al carico; in conduzione $V_o=V_e$`],
        r`Quando l'ingresso è sotto $V_\gamma$ il diodo è spento e l'uscita è zero.`],
      ["M", r`Un raddrizzatore a semionda riceve una sinusoide a valor medio nullo. Che cosa si ottiene all'uscita?`,
        r`solo le semionde positive, abbassate di $V_\gamma$: una tensione con valor medio diverso da zero`, [r`una tensione perfettamente continua`, r`la stessa sinusoide traslata di $V_\gamma$`, r`le semionde positive e negative entrambe rese positive`],
        r`Il raddrizzatore crea una componente continua che prima non c'era.`],
      ["M", r`Quali sono i difetti del raddrizzatore a semplice semionda?`,
        r`uscita nulla per metà del tempo, corrente sempre nello stesso verso nel trasformatore, tutta la corrente in un solo diodo`, [r`perde due tensioni di soglia e richiede quattro diodi`, r`i diodi devono sopportare in inversa il doppio della tensione`, r`richiede un trasformatore a presa centrale`],
        r`Il nucleo si magnetizza e va fatto più grande; si usa solo per potenze molto piccole.`],
      ["M", r`Perché nel raddrizzatore a semionda il nucleo del trasformatore va fatto più grande?`,
        r`perché la corrente scorre sempre nello stesso verso e magnetizza il nucleo, che non deve saturare`, [r`perché la tensione di picco è doppia`, r`perché il trasformatore lavora solo metà del tempo`, r`perché serve un secondario doppio`],
        r`Nella doppia semionda e nel ponte la corrente nel trasformatore cambia verso a ogni semionda e il problema scompare.`],
      ["F", r`Com'è fatto il raddrizzatore a doppia semionda descritto nel manuale?`,
        r`un trasformatore con presa centrale e due diodi`, [r`un trasformatore semplice e quattro diodi`, r`un trasformatore semplice e un diodo`, r`un trasformatore con presa centrale e quattro diodi`],
        r`Nella semionda positiva conduce $D_1$, in quella negativa $D_2$; la corrente attraversa il carico sempre nello stesso verso.`],
      ["M", r`Nel raddrizzatore a presa centrale, come si ripartisce il lavoro tra i due diodi?`,
        r`ogni diodo (e ogni metà del secondario) lavora metà del tempo; la potenza persa totale $V_\gamma I_m$ si divide tra i due`, [r`i due diodi conducono sempre insieme e perdono $2V_\gamma I_m$`, r`un diodo conduce sempre, l'altro solo in caso di guasto`, r`ognuno perde $V_\gamma I_m$, per un totale di $2V_\gamma I_m$`],
        r`In ogni istante conduce un solo diodo: in totale si perde $V_\gamma I_m$, come nella semionda.`],
      ["F", r`Quanti diodi usa il ponte di Graetz e con che trasformatore?`,
        r`quattro diodi, con un secondario normale`, [r`due diodi, con un secondario a presa centrale`, r`un diodo, con un secondario normale`, r`quattro diodi, con un secondario a presa centrale`],
        r`In una semionda conducono $D_2$ e $D_4$, nell'altra $D_1$ e $D_3$.`],
      ["M", r`Qual è lo svantaggio del ponte di Graetz rispetto al raddrizzatore a presa centrale?`,
        r`la corrente passa sempre per due diodi: l'uscita perde $2V_\gamma$ e la potenza persa raddoppia`, [r`i diodi devono sopportare in inversa il doppio della tensione`, r`il trasformatore si magnetizza`, r`l'uscita è nulla per metà del tempo`],
        r`Picco in uscita $V_u-2V_\gamma$ e perdite $2V_\gamma I_m$.`],
      ["D", r`Quanto vale, circa, la tensione inversa massima sui diodi nei tre raddrizzatori?`,
        r`semionda $\approx V_u$, presa centrale $\approx2V_u$, Graetz $\approx V_u$`, [r`semionda $\approx2V_u$, presa centrale $\approx V_u$, Graetz $\approx2V_u$`, r`$\approx V_u$ in tutti e tre`, r`semionda $\approx V_u$, presa centrale $\approx V_u$, Graetz $\approx2V_u$`],
        r`Nel raddrizzatore a presa centrale il diodo spento vede tutto il secondario: circa il doppio della tensione di ogni metà.`],
      ["M", r`Quale raddrizzatore conviene a basse tensioni e quale ad alte tensioni?`,
        r`a basse tensioni la presa centrale (perde una sola $V_\gamma$), ad alte il ponte di Graetz (diodi con inversa $V_u$ invece di $2V_u$)`, [r`a basse tensioni Graetz, ad alte la presa centrale`, r`sempre la semplice semionda`, r`sempre il ponte di Graetz`],
        r`Su pochi volt $0{,}7\ \text{V}$ in più sono tanti; ad alte tensioni la $V_\gamma$ in più è trascurabile.`],
      ["M", r`In quale dei tre raddrizzatori c'è una componente continua nella corrente del trasformatore?`,
        r`solo nella semplice semionda`, [r`solo nella presa centrale`, r`solo nel ponte di Graetz`, r`in tutti e tre`],
        r`Negli altri due la corrente nel trasformatore cambia verso a ogni semionda.`],
      ["D", r`Il trasformatore a presa centrale ha il doppio delle spire. Perché alla fine il rame usato è simile a quello di un secondario semplice?`,
        r`perché ogni metà lavora solo metà del tempo e può avere filo più sottile`, [r`perché il ponte di Graetz usa anch'esso due secondari`, r`perché la tensione di ogni metà è doppia`, r`perché la presa centrale elimina il primario`],
        r`È la nota del confronto tra raddrizzatori nel manuale.`],

      /* ---------- filtro capacitivo ---------- */
      ["F", r`Com'è fatto il filtro più semplice dopo il raddrizzatore?`,
        r`un condensatore in parallelo al carico`, [r`un condensatore in serie al carico`, r`un resistore in parallelo al carico`, r`un induttore in parallelo al carico`],
        r`Esistono filtri migliori con induttori e condensatori, e per potenze non piccole servono correttori del fattore di potenza (PFC).`],
      ["M", r`Come funziona il filtro capacitivo dopo il raddrizzatore?`,
        r`al picco i diodi caricano il condensatore; poi i diodi si spengono e il condensatore alimenta da solo il carico scaricandosi un poco`, [r`il condensatore conduce solo durante le semionde negative`, r`il condensatore resta sempre carico alla tensione di picco senza scaricarsi`, r`i diodi conducono sempre e il condensatore assorbe le armoniche`],
        r`L'uscita diventa quasi continua, con una piccola ondulazione (ripple) $\Delta V$.`],
      ["M", r`Perché, superato il picco della tensione raddrizzata, il diodo del filtro capacitivo si spegne?`,
        r`perché l'ingresso scende più in fretta di quanto si scarichi il condensatore: per seguirlo il diodo dovrebbe portare corrente al contrario`, [r`perché la corrente nel carico si annulla`, r`perché il condensatore va in breakdown`, r`perché la tensione sul diodo supera la soglia`],
        r`Il diodo si riaccende quando l'ingresso torna a superare la tensione del condensatore più $V_\gamma$.`],
      ["F", r`Che cos'è il ripple?`,
        r`l'ondulazione residua sovrapposta alla tensione continua di uscita`, [r`la tensione di picco del secondario`, r`la corrente di picco nei diodi`, r`il tempo di conduzione dei diodi`],
        r`Si indica con $\Delta V$: più è piccolo, più l'uscita è vicina a una continua.`],
      ["M", r`Per quanto tempo conducono i diodi in un raddrizzatore con filtro capacitivo?`,
        r`solo per un breve intervallo $t_c$ vicino a ogni picco`, [r`per metà del periodo`, r`per tutto il periodo`, r`solo durante i passaggi per lo zero`],
        r`Nel resto del tempo i diodi sono spenti e il carico è alimentato dal condensatore.`],
      ["M", r`Nella formula $\Delta V\simeq I_uT/(2C)$ si trascura $t_c$ rispetto a $T/2$. Che effetto ha questa approssimazione?`,
        r`il ripple stimato risulta un po' più grande del vero: si è dalla parte della sicurezza`, [r`il ripple stimato risulta più piccolo del vero`, r`la formula diventa esatta`, r`si sottostima la capacità necessaria`],
        r`Si suppone che il condensatore si scarichi per tutto $T/2$, mentre in realtà si scarica per $T/2-t_c$.`],
      ["M", r`Con un raddrizzatore a semplice semionda invece che a doppia semionda, come cambia la capacità di filtro necessaria per lo stesso ripple?`,
        r`raddoppia: la scarica dura un periodo intero, $C\simeq I_uT/\Delta V$`, [r`si dimezza`, r`resta uguale`, r`quadruplica`],
        r`Con la doppia semionda il condensatore viene ricaricato ogni $T/2$, con la semionda ogni $T$.`],
      ["D", r`Che cosa succede ai picchi di corrente nei diodi se si vuole un ripple più piccolo?`,
        r`diventano più grandi, perché il tempo di conduzione si accorcia e la stessa carica va restituita in meno tempo`, [r`diventano più piccoli`, r`non cambiano: dipendono solo dal carico`, r`si annullano`],
        r`$i_{D,max}=I_u\dfrac{T}{t_c}$ con $t_c=\dfrac{T}{2\pi}\arccos\!\left(1-\dfrac{\Delta V}{V_{max}}\right)$, che diminuisce con $\Delta V$. È controintuitivo ma importante.`],
      ["D", r`Come si ottiene la stima $i_{D,max}=I_uT/t_c$ della corrente di picco nei diodi?`,
        r`approssimando l'impulso di corrente con un triangolo di base $t_c$, la cui area deve uguagliare la carica $I_uT/2$ consumata dal carico in mezzo periodo`, [r`dividendo la tensione di picco per la resistenza del carico`, r`moltiplicando la corrente media per $\pi$`, r`dalla legge di Ohm sul diodo`],
        r`$\dfrac{i_{D,max}t_c}{2}=I_u\dfrac T2\Rightarrow i_{D,max}=I_u\dfrac{T}{t_c}$.`],
      ["M", r`Perché per potenze non piccole le norme impongono la correzione del fattore di potenza (PFC)?`,
        r`perché con il filtro capacitivo la corrente presa dalla rete arriva a impulsi, molto diversa da una sinusoide`, [r`perché il rendimento del raddrizzatore è troppo alto`, r`perché la tensione di uscita è troppo stabile`, r`perché il trasformatore si magnetizza`],
        r`I diodi conducono solo vicino ai picchi, con forti impulsi di corrente.`],

      /* ---------- regolatore a Zener ---------- */
      ["F", r`Com'è fatto il regolatore di tensione più semplice?`,
        r`un diodo Zener in serie a un resistore $R_S$, con l'uscita presa ai capi dello Zener`, [r`un diodo normale in parallelo al carico`, r`un condensatore in serie al carico`, r`un interruttore comandato e un induttore`],
        r`Se $V_S$ supera la tensione di breakdown, lo Zener la tiene fissa: $V_o\simeq|V_{BD}|$.`],
      ["D", r`Perché, nel regolatore a Zener senza carico, l'uscita resta ferma quando $V_S$ cambia?`,
        r`la retta di carico si sposta parallela a sé stessa, ma incontra la curva quasi verticale dello Zener sempre alla stessa tensione: cambia solo la corrente`, [r`perché la corrente nello Zener resta costante`, r`perché $R_S$ cambia valore con $V_S$`, r`perché lo Zener si spegne quando $V_S$ aumenta`],
        r`$I_Z=(V_S-|V_{BD}|)/R_S$: le variazioni di $V_S$ finiscono su $R_S$.`],
      ["M", r`Che cosa succede nel regolatore a Zener se $V_S$ scende sotto $|V_{BD}|$?`,
        r`lo Zener si spegne e l'uscita segue l'ingresso`, [r`lo Zener entra in conduzione diretta`, r`l'uscita resta comunque a $|V_{BD}|$`, r`l'uscita va a zero`],
        r`Senza breakdown lo Zener è un circuito aperto: la regolazione si perde.`],
      ["D", r`Per analizzare il regolatore a Zener con carico $R_L$, con che cosa si sostituisce ciò che lo Zener "vede"?`,
        r`con l'equivalente di Thevenin: $V_{th}=V_S\dfrac{R_L}{R_S+R_L}$ e $R_{eq}=R_S\parallel R_L$`, [r`con un generatore $V_S$ in serie a $R_S+R_L$`, r`con un generatore di corrente $V_S/R_L$`, r`con un generatore $V_S$ in serie a $R_L$`],
        r`Ora la pendenza della retta di carico dipende anche da $R_L$.`],
      ["D", r`Qual è la condizione perché il regolatore a Zener con carico funzioni?`,
        r`$V_{th}>|V_{BD}|$, cioè $R_L>R_S\dfrac{|V_{BD}|}{V_S-|V_{BD}|}$: nello Zener deve restare un po' di corrente`, [r`$V_S<|V_{BD}|$`, r`$R_L<R_S$`, r`$I_L>I_S$`],
        r`$I_S=I_Z+I_L$: finché il carico non si prende tutta la corrente, $I_Z>0$ e lo Zener resta in breakdown.`],
      ["M", r`In un regolatore a Zener, che cosa succede se il carico chiede troppa corrente ($R_L$ troppo piccola)?`,
        r`lo Zener si spegne e la regolazione si perde`, [r`lo Zener dissipa troppo e si rompe`, r`la tensione di uscita sale oltre $|V_{BD}|$`, r`il rendimento sale al $100\%$`],
        r`La corrente in $R_S$ è circa fissa: se va tutta al carico, nello Zener non resta niente.`],
      ["M", r`Qual è il caso peggiore per la potenza dissipata dallo Zener in un regolatore?`,
        r`il carico staccato: tutta la corrente di $R_S$ passa nello Zener`, [r`il carico in cortocircuito`, r`la tensione di ingresso al minimo`, r`il carico che assorbe la corrente massima`],
        r`Nell'esempio del manuale lo Zener passa da $105\ \text{mW}$ con carico a circa $160\ \text{mW}$ a vuoto.`],
      ["M", r`Qual è il limite massimo del rendimento di un regolatore lineare?`,
        r`$\eta\le V_Z/V_S$: il rapporto tra tensione di uscita e di ingresso`, [r`$\eta\le V_S/V_Z$`, r`circa l'$80\%$ indipendentemente dalle tensioni`, r`$\eta\le1/2$ sempre`],
        r`$\eta=\dfrac{V_ZI_L}{V_SI_S}$ e $I_L\le I_S$. Da $20$ a $5\ \text{V}$ si arriva al massimo al $25\%$.`],

      /* ---------- regolatori a commutazione ---------- */
      ["F", r`Quali vantaggi hanno i regolatori a commutazione rispetto a quelli lineari?`,
        r`rendimento alto (di solito oltre l'$80\%$) e uscita più bassa o più alta dell'ingresso`, [r`nessun disturbo elettromagnetico`, r`uscita sempre più bassa dell'ingresso e nessun induttore`, r`rendimento limitato a $V_o/V_S$ ma tensione più precisa`],
        r`Invece di bruciare la tensione in eccesso su un resistore, accendono e spengono un interruttore; induttori e condensatori ideali non sprecano energia.`],
      ["M", r`Qual è lo svantaggio principale dei regolatori a commutazione?`,
        r`commutando velocemente generano disturbi elettromagnetici che possono disturbare altri apparecchi`, [r`hanno rendimento più basso dei lineari`, r`possono solo abbassare la tensione`, r`hanno bisogno di grandi dissipatori`],
        r`Per esempio possono dare fastidio alle radio.`],
      ["F", r`Che cos'è il duty cycle $\delta$ del segnale di comando di un convertitore?`,
        r`la frazione del periodo in cui l'interruttore è chiuso: $\delta=T_{ON}/T$`, [r`il rapporto $T_{ON}/T_{OFF}$`, r`la frequenza di commutazione`, r`il rapporto tra tensione di uscita e di ingresso in ogni convertitore`],
        r`$0\le\delta\le1$; per esempio $\delta=0{,}25$ vuol dire chiuso un quarto del tempo.`],
      ["F", r`In che intervallo va di solito la frequenza di commutazione $f_{SW}$ di un convertitore DC-DC?`,
        r`da $10\ \text{kHz}$ a $10\ \text{MHz}$`, [r`da $50$ a $60\ \text{Hz}$`, r`da $1$ a $10\ \text{Hz}$`, r`da $10$ a $100\ \text{GHz}$`],
        r`$f_{SW}=1/T$, con $T=T_{ON}+T_{OFF}$.`],
      ["M", r`Che cosa afferma il bilanciamento volt-secondi?`,
        r`a regime la tensione media sull'induttore è zero: nel grafico di $v_L(t)$ l'area sopra lo zero è uguale a quella sotto`, [r`a regime la corrente media nell'induttore è zero`, r`la tensione sul condensatore è sempre uguale a quella di ingresso`, r`il prodotto tensione per corrente è costante`],
        r`$i_L(T)-i_L(0)=\dfrac1L\displaystyle\int_0^Tv_L\,dt=0$: altrimenti la corrente crescerebbe o calerebbe all'infinito.`],
      ["M", r`Nel convertitore boost, che cosa succede con l'interruttore chiuso?`,
        r`l'induttore è collegato a $V_S$ e si carica; il diodo è spento e il carico è alimentato dal condensatore`, [r`l'induttore cede energia al carico attraverso il diodo`, r`il diodo conduce e il condensatore si carica da $V_S$`, r`l'induttore è cortocircuitato e la sua corrente si annulla`],
        r`$v_L=V_S$, quindi $i_L$ cresce linearmente con pendenza $V_S/L$.`],
      ["M", r`Nel boost, che cosa succede quando l'interruttore si apre?`,
        r`la corrente dell'induttore non può fermarsi di colpo e passa per il diodo verso condensatore e carico; la tensione dell'induttore si somma a quella di ingresso`, [r`la corrente dell'induttore si annulla istantaneamente`, r`il diodo si spegne e il carico resta senza alimentazione`, r`l'induttore si ricarica dal condensatore`],
        r`$v_L=V_S-V_O<0$: la corrente cala. In tutto $i_L$ ha un andamento a dente di sega.`],
      ["F", r`Qual è il rapporto di conversione $V_O/V_S$ del boost ideale?`,
        r`$\dfrac{1}{1-\delta}$`, [r`$\delta$`, r`$\dfrac{\delta}{1-\delta}$`, r`$1-\delta$`],
        r`$V_ST_{ON}+(V_S-V_O)T_{OFF}=0$. Con $\delta<1$ l'uscita è sempre maggiore dell'ingresso; con $\delta=0{,}5$ raddoppia.`],
      ["F", r`Qual è il rapporto di conversione $V_O/V_S$ del buck ideale?`,
        r`$\delta$`, [r`$\dfrac{1}{1-\delta}$`, r`$1-\delta$`, r`$\dfrac{1}{\delta}$`],
        r`$(V_S-V_O)T_{ON}-V_OT_{OFF}=0\Rightarrow V_O=\delta V_S$: l'uscita è più bassa dell'ingresso.`],
      ["D", r`Come si interpreta in modo semplice il risultato $V_O=\delta V_S$ del buck?`,
        r`al nodo $X$ c'è un'onda rettangolare tra $0$ e $V_S$; il filtro $LC$ ne tiene solo il valor medio, $\delta V_S$`, [r`l'induttore divide la tensione come un partitore resistivo`, r`il diodo toglie una frazione $1-\delta$ della tensione`, r`il condensatore si carica alla tensione di picco $V_S$`],
        r`Il filtro passa-basso lascia passare la componente continua dell'onda rettangolare.`],
      ["M", r`Nel buck, che cosa succede con l'interruttore aperto?`,
        r`la corrente dell'induttore continua a girare passando per il diodo di ricircolo; il nodo $X$ è a $0\ \text{V}$ e $v_L=-V_O$`, [r`la corrente dell'induttore si annulla`, r`il nodo $X$ resta a $V_S$ e $v_L=V_S-V_O$`, r`il diodo è spento e il carico è scollegato`],
        r`Con l'interruttore chiuso invece il nodo $X$ è a $V_S$ e $v_L=V_S-V_O$.`],
      ["F", r`Che cosa fa il convertitore buck-boost?`,
        r`dà un'uscita più alta o più bassa dell'ingresso, ma di segno opposto: $V_O/V_{in}=-\delta/(1-\delta)$`, [r`dà sempre un'uscita più alta e dello stesso segno`, r`dà sempre un'uscita più bassa e dello stesso segno`, r`dà un'uscita uguale all'ingresso ma isolata`],
        r`$V_{in}T_{ON}=|V_O|T_{OFF}$.`],
      ["M", r`Nel buck-boost, per quali valori del duty cycle la tensione di uscita (in modulo) è più alta dell'ingresso?`,
        r`per $\delta>1/2$`, [r`per $\delta<1/2$`, r`per ogni $\delta$`, r`mai: il buck-boost abbassa sempre`],
        r`$|V_O|/V_{in}=\delta/(1-\delta)$ vale $1$ per $\delta=1/2$.`],
      ["D", r`Perché i convertitori buck, boost e buck-boost, da soli, non sono ancora regolatori?`,
        r`perché la loro uscita è proporzionale all'ingresso: se l'ingresso cambia, cambia anche l'uscita`, [r`perché il loro rendimento è troppo basso`, r`perché non hanno un condensatore di uscita`, r`perché funzionano solo con ingresso alternato`],
        r`Serve un circuito di controllo che misuri l'uscita, la confronti con $V_{ref}$ e regoli il duty cycle.`],
      ["M", r`In un regolatore a commutazione con controllo del duty cycle, che cosa fa il circuito di controllo se l'uscita è troppo bassa?`,
        r`aumenta il duty cycle`, [r`diminuisce il duty cycle`, r`spegne il convertitore`, r`aumenta la tensione di riferimento`],
        r`Misura l'uscita, la confronta con $V_{ref}$ e corregge: è un esempio di retroazione.`],
      ["D", r`Nel boost con $\delta=0{,}5$, l'interruttore è chiuso e aperto per tempi uguali. Usando il bilanciamento volt-secondi, perché l'uscita raddoppia?`,
        r`perché $V_ST_{ON}=(V_O-V_S)T_{OFF}$ con $T_{ON}=T_{OFF}$ dà $V_O-V_S=V_S$`, [r`perché il condensatore si carica al doppio della tensione di picco`, r`perché il diodo raddoppia la tensione`, r`perché la corrente media nell'induttore è nulla`],
        r`Area positiva $V_ST_{ON}$ uguale all'area negativa $(V_O-V_S)T_{OFF}$.`],
      ["D", r`Come si dimostra il rapporto del buck senza usare direttamente il bilanciamento volt-secondi?`,
        r`scrivendo $i_L(T_{ON})=i_L(0)+\frac{V_S-V_O}{L}T_{ON}$, $i_L(T)=i_L(T_{ON})-\frac{V_O}{L}T_{OFF}$ e imponendo $i_L(T)=i_L(0)$`, [r`imponendo che la tensione sul condensatore sia nulla`, r`imponendo che la corrente nel diodo sia sempre nulla`, r`imponendo $V_O=V_S$ durante $T_{ON}$`],
        r`Si ottiene $(V_S-V_O)T_{ON}=V_OT_{OFF}$, cioè $V_O=\delta V_S$: è lo stesso bilanciamento, scritto con le correnti.`],

      ["M", r`Nell'esempio del manuale (doppia semionda, $V_{max}=12\ \text{V}$, $I_u=1\ \text{A}$, $\Delta V\le1\ \text{V}$) servono $C=10\ \text{mF}$ e $t_c\simeq1{,}31\ \text{ms}$. Qual è la lezione principale?`,
        r`il carico assorbe in media $1\ \text{A}$, ma i diodi devono sopportare picchi di circa $15\ \text{A}$`, [r`i diodi portano in media $15\ \text{A}$`, r`il condensatore deve sopportare $15\ \text{V}$`, r`il ripple è di $15\ \text{mV}$`],
        r`$i_{D,max}=I_uT/t_c=1\cdot20/1{,}31\approx15\ \text{A}$.`],
      ["D", r`Nel regolatore a Zener dell'esempio ($V_S=12\ \text{V}$, $R_S=220\ \Omega$, Zener $5{,}1\ \text{V}$, $R_L=470\ \Omega$), perché il rendimento è solo del $15\%$ circa?`,
        r`perché quasi due terzi della corrente vanno nello Zener e la differenza di tensione $V_S-V_Z$ cade su $R_S$`, [r`perché lo Zener dissipa più potenza del carico per effetto della soglia`, r`perché il ripple è troppo alto`, r`perché $R_L$ è maggiore di $R_S$`],
        r`$\eta=\dfrac{V_ZI_L}{V_SI_S}=\dfrac{5{,}1}{12}\cdot\dfrac{10{,}9}{31{,}4}\approx0{,}43\cdot0{,}35\approx15\%$: si perde sia sulla tensione sia sulla corrente.`],
      ["D", r`In un regolatore a Zener, $V_S$ può variare in un intervallo. Per quale valore di $V_S$ va verificato il carico minimo $R_L$?`,
        r`per il valore minimo di $V_S$, il caso peggiore per mantenere lo Zener in breakdown`, [r`per il valore massimo di $V_S$`, r`per il valore medio di $V_S$`, r`non dipende da $V_S$`],
        r`$R_{L,min}=R_S\dfrac{|V_{BD}|}{V_S-|V_{BD}|}$ cresce quando $V_S$ cala. La potenza massima nello Zener si verifica invece con $V_S$ massima e carico staccato.`],
      ["D", r`Nel boost, in fase $\varphi_2$ (interruttore aperto), perché la tensione dell'induttore è negativa?`,
        r`perché $v_L=V_S-V_O$ e l'uscita è maggiore dell'ingresso: la corrente dell'induttore cala mentre cede energia al carico`, [r`perché il diodo è spento`, r`perché l'induttore è cortocircuitato`, r`perché $V_O$ è negativa`],
        r`Nella fase $\varphi_1$ invece $v_L=V_S>0$ e la corrente cresce: le due aree si bilanciano.`],
      ["M", r`Nel buck-boost, durante la fase con interruttore chiuso, chi alimenta il carico?`,
        r`il condensatore di uscita, mentre l'induttore si carica da $V_{in}$`, [r`direttamente il generatore $V_{in}$ attraverso il diodo`, r`l'induttore, che si scarica`, r`nessuno: il carico resta senza tensione`],
        r`Il diodo è spento; nella fase successiva l'induttore si scarica sul carico attraverso il diodo, $v_L=-|V_O|$.`],
      ["D", r`Un buck ideale è alimentato da una batteria la cui tensione scende da $12$ a $10\ \text{V}$, con $\delta$ fisso. Che cosa succede all'uscita?`,
        r`scende anch'essa, in proporzione: per tenerla costante serve un controllo che aumenti $\delta$`, [r`resta costante, perché il buck è un regolatore`, r`sale, perché $V_O=V_S/(1-\delta)$`, r`si annulla`],
        r`$V_O=\delta V_S$: il convertitore da solo non regola.`],
      ["M", r`Perché il rendimento dei regolatori a commutazione può essere molto alto?`,
        r`perché l'interruttore è o chiuso (tensione quasi nulla) o aperto (corrente nulla), e induttori e condensatori ideali non dissipano energia`, [r`perché la tensione in eccesso cade su un resistore di valore piccolo`, r`perché lavorano a $50\ \text{Hz}$`, r`perché non usano diodi`],
        r`Non si brucia la tensione in eccesso: la si "trasforma" immagazzinando e restituendo energia.`],
      ["M", r`Che forma ha la corrente nell'induttore di un convertitore boost a regime?`,
        r`a dente di sega: sale con interruttore chiuso e scende con interruttore aperto`, [r`perfettamente costante`, r`sinusoidale a $50\ \text{Hz}$`, r`a impulsi stretti vicino ai picchi`],
        r`Le pendenze sono $V_S/L$ nella fase $\varphi_1$ e $(V_S-V_O)/L$ nella fase $\varphi_2$.`],

      /* ================= GENERATORI ================= */
      () => { const Vu = pick([9, 12, 15, 18, 24]), Vg = pick([0.7, 0.8]), t = pick(["semionda", "presa", "graetz"]);
        const Vo = t === "graetz" ? Vu - 2 * Vg : Vu - Vg;
        const nome = { semionda: "a semplice semionda", presa: "a doppia semionda con presa centrale", graetz: "a ponte di Graetz" }[t];
        const m = MC(Vo, [t === "graetz" ? Vu - Vg : Vu - 2 * Vg, Vu, Vu + Vg], V);
        return ["F", r`Raddrizzatore ${nome}, tensione di picco ${t === "presa" ? "su ogni metà del secondario" : "del secondario"} $${Vu}\ \text{V}$, $V_\gamma=${n(Vg)}\ \text{V}$. Quanto vale la tensione di picco sul carico?`, m.good, m.bad,
          t === "graetz" ? r`Nel ponte la corrente passa per due diodi: $V_u-2V_\gamma=${Vu}-${n(2 * Vg)}=${n(Vo)}\ \text{V}$.` : r`Conduce un solo diodo alla volta: $V_u-V_\gamma=${Vu}-${n(Vg)}=${n(Vo)}\ \text{V}$.`]; },
      () => { const Vu = pick([9, 12, 15, 18, 24]), Vg = pick([0.7, 0.8]), pc = Math.random() < 0.5;
        const Vr = pc ? 2 * Vu - Vg : Vu - Vg;
        const m = MC(Vr, [pc ? Vu - Vg : 2 * Vu - Vg, Vu - 2 * Vg, 2 * Vu + Vg], V);
        return ["D", r`Raddrizzatore ${pc ? "a presa centrale (picco su ogni metà del secondario" : "a ponte di Graetz (picco del secondario"} $${Vu}\ \text{V}$), $V_\gamma=${n(Vg)}\ \text{V}$. Quanto vale circa la tensione inversa massima su ciascun diodo?`, m.good, m.bad,
          pc ? r`Il diodo spento vede tutto il secondario meno la caduta dell'altro: $\approx2V_u-V_\gamma=${n(Vr)}\ \text{V}$.` : r`Il diodo spento vede circa una sola $V_u$: $\approx V_u-V_\gamma=${n(Vr)}\ \text{V}$.`]; },
      () => { const Im = pick([0.5, 1, 2, 3]), Vg = pick([0.7, 0.8, 1]), g = Math.random() < 0.5; const P = (g ? 2 : 1) * Vg * Im;
        const m = MC(P, [(g ? 1 : 2) * Vg * Im, Vg * Im / 2, Vg * Im * Im], W);
        return ["M", r`Un raddrizzatore ${g ? "a ponte di Graetz" : "a presa centrale"} alimenta un carico con corrente media $${n(Im)}\ \text{A}$; $V_\gamma=${n(Vg)}\ \text{V}$. Quanta potenza si perde in totale nei diodi?`, m.good, m.bad,
          g ? r`Nel ponte conducono sempre due diodi: $2V_\gamma I_m=${n(P)}\ \text{W}$.` : r`Conduce un diodo alla volta: $V_\gamma I_m=${n(P)}\ \text{W}$, divisa tra i due.`]; },
      () => { const I = pick([0.2, 0.5, 1, 2]), dV = pick([0.5, 1, 2]); const C = I * 0.02 / (2 * dV) * 1000;
        const m = MC(C, [C * 2, C / 1000, I * 0.02 * dV * 1000], mF);
        return ["M", r`Raddrizzatore a doppia semionda sulla rete a $50\ \text{Hz}$. Il carico assorbe $${n(I)}\ \text{A}$ e si vuole un ripple $\Delta V=${n(dV)}\ \text{V}$. Quale capacità serve?`, m.good, m.bad,
          r`$C\simeq\dfrac{I_uT}{2\Delta V}=\dfrac{${n(I)}\cdot0{,}02}{2\cdot${n(dV)}}=${n(C)}\ \text{mF}$.`]; },
      () => { const I = pick([0.2, 0.5, 1, 2]), dV = pick([0.5, 1, 2]); const C = I * 0.02 / dV * 1000;
        const m = MC(C, [C / 2, C * 2, I * 0.01 / dV * 100], mF);
        return ["M", r`Raddrizzatore a semplice semionda sulla rete a $50\ \text{Hz}$. Il carico assorbe $${n(I)}\ \text{A}$ e si vuole un ripple $\Delta V=${n(dV)}\ \text{V}$. Quale capacità serve?`, m.good, m.bad,
          r`A semionda la scarica dura un periodo intero: $C\simeq\dfrac{I_uT}{\Delta V}=\dfrac{${n(I)}\cdot0{,}02}{${n(dV)}}=${n(C)}\ \text{mF}$, il doppio della doppia semionda.`]; },
      () => { const I = pick([0.1, 0.2, 0.5, 1]), C = pick([1, 2.2, 4.7, 10]); const dV = I * 0.02 / (2 * C * 1e-3);
        const m = MC(dV, [dV * 2, dV / 2, I * 0.02 * C], V);
        return ["M", r`Raddrizzatore a doppia semionda a $50\ \text{Hz}$ con filtro da $${n(C)}\ \text{mF}$ e carico che assorbe $${n(I)}\ \text{A}$. Quanto vale circa il ripple?`, m.good, m.bad,
          r`$\Delta V\simeq\dfrac{I_uT}{2C}=\dfrac{${n(I)}\cdot0{,}02}{2\cdot${n(C * 1e-3)}}=${n(dV)}\ \text{V}$.`]; },
      () => { const Vm = pick([9, 12, 15, 24]), dV = pick([0.5, 1, 2]); const tc = 20 / (2 * Math.PI) * Math.acos((Vm - dV) / Vm);
        const m = MC(tc, [10 - tc, 20 / (2 * Math.PI) * Math.acos(dV / Vm), tc * 2 * Math.PI], ms);
        return ["D", r`Filtro capacitivo a doppia semionda, rete a $50\ \text{Hz}$, $V_{max}=${Vm}\ \text{V}$, ripple $\Delta V=${n(dV)}\ \text{V}$. Quanto vale il tempo di conduzione $t_c$ dei diodi?`, m.good, m.bad,
          r`$t_c=\dfrac{T}{2\pi}\arccos\dfrac{V_{max}-\Delta V}{V_{max}}=\dfrac{20\ \text{ms}}{2\pi}\arccos\dfrac{${n(Vm - dV)}}{${Vm}}=${n(tc)}\ \text{ms}$.`]; },
      () => { const Vm = pick([9, 12, 15]), dV = pick([0.5, 1]), I = pick([0.2, 0.5, 1, 2]); const tc = 20 / (2 * Math.PI) * Math.acos((Vm - dV) / Vm); const ip = I * 20 / tc;
        const m = MC(ip, [I, I * 10 / tc, 2 * I], A);
        return ["D", r`Filtro capacitivo a doppia semionda a $50\ \text{Hz}$: carico da $${n(I)}\ \text{A}$, tempo di conduzione dei diodi $t_c=${n(tc)}\ \text{ms}$. Quanto vale circa la corrente di picco nei diodi?`, m.good, m.bad,
          r`$i_{D,max}=I_u\dfrac{T}{t_c}=${n(I)}\cdot\dfrac{20}{${n(tc)}}\approx${n(ip)}\ \text{A}$: molto più della corrente media.`]; },
      () => { const Pin = pick([10, 20, 50, 100]), eta = pick([0.25, 0.4, 0.6, 0.8, 0.9]); const PL = Pin * eta; const PD = Pin - PL;
        const m = MC(eta * 100, [PD / Pin * 100, Pin / PL * 100, PD / PL * 100], PC);
        return ["F", r`Un alimentatore preleva $${Pin}\ \text{W}$ dalla sorgente e ne fornisce $${n(PL)}\ \text{W}$ al carico. Qual è il rendimento?`, m.good, m.bad,
          r`$\eta=P_L/P_{IN}=${n(PL)}/${Pin}=${n(eta * 100)}\%$; i restanti $${n(PD)}\ \text{W}$ diventano calore.`]; },
      () => { const PL = pick([5, 10, 20, 50]), eta = pick([0.5, 0.8, 0.9]); const Pin = PL / eta, PD = Pin - PL;
        const m = MC(PD, [PL * (1 - eta), PL / eta, PL * eta], W);
        return ["M", r`Un regolatore con rendimento $${n(eta * 100)}\%$ fornisce $${PL}\ \text{W}$ al carico. Quanta potenza dissipa in calore?`, m.good, m.bad,
          r`$P_{IN}=P_L/\eta=${n(Pin)}\ \text{W}$; $P_D=P_{IN}-P_L=${n(PD)}\ \text{W}$.`]; },
      () => { const VS = pick([9, 12, 15, 20]), VZ = pick([3.3, 5.1, 6.2]), R = pick([100, 220, 330, 470]); const IZ = (VS - VZ) / R * 1000;
        const m = MC(IZ, [VS / R * 1000, VZ / R * 1000, (VS + VZ) / R * 1000], mA);
        return ["F", r`Regolatore a Zener senza carico: $V_S=${VS}\ \text{V}$, $R_S=${R}\ \Omega$, Zener da $${n(VZ)}\ \text{V}$. Quanta corrente passa nello Zener?`, m.good, m.bad,
          r`$I_Z=\dfrac{V_S-|V_{BD}|}{R_S}=\dfrac{${n(VS - VZ)}}{${R}}=${n(IZ)}\ \text{mA}$.`]; },
      () => { const VS = pick([10, 12, 15]), VZ = 5.1, R = 220, RL = pick([330, 470, 680, 1000]); const IS = (VS - VZ) / R * 1000, IL = VZ / RL * 1000, IZ = IS - IL;
        const m = MC(IZ, [IS, IL, IS + IL], mA);
        return ["M", r`Regolatore a Zener: $V_S=${VS}\ \text{V}$, $R_S=220\ \Omega$, Zener da $5{,}1\ \text{V}$, carico $R_L=${RL}\ \Omega$. Quanta corrente resta nello Zener?`, m.good, m.bad,
          r`$I_S=(${VS}-5{,}1)/220=${n(IS)}\ \text{mA}$; $I_L=5{,}1/${RL}=${n(IL)}\ \text{mA}$; $I_Z=I_S-I_L=${n(IZ)}\ \text{mA}$.`]; },
      () => { const VS = pick([8, 10, 12, 15]), VZ = pick([3.3, 5.1, 6.2]), R = pick([100, 220, 470]); const RL = R * VZ / (VS - VZ);
        const m = MC(RL, [R * (VS - VZ) / VZ, R * VZ / VS, R], O);
        return ["M", r`Regolatore a Zener con $V_S=${VS}\ \text{V}$, $R_S=${R}\ \Omega$, Zener da $${n(VZ)}\ \text{V}$. Qual è il carico $R_L$ minimo per cui lo Zener resta in breakdown?`, m.good, m.bad,
          r`Serve $V_{th}>|V_{BD}|$, cioè $R_L>R_S\dfrac{|V_{BD}|}{V_S-|V_{BD}|}=${R}\cdot\dfrac{${n(VZ)}}{${n(VS - VZ)}}=${n(RL)}\ \Omega$.`]; },
      () => { const VS = pick([12, 14, 15, 20]), VZ = pick([5.1, 6.2]), R = pick([150, 220, 330]); const P = VZ * (VS - VZ) / R * 1000;
        const m = MC(P, [VS * (VS - VZ) / R * 1000, (VS - VZ) * (VS - VZ) / R * 1000, VZ * VZ / R * 1000], mW);
        return ["D", r`Regolatore a Zener ($${n(VZ)}\ \text{V}$) con $V_S=${VS}\ \text{V}$ e $R_S=${R}\ \Omega$. Quanta potenza dissipa lo Zener nel caso peggiore, a carico staccato?`, m.good, m.bad,
          r`A vuoto tutta la corrente passa nello Zener: $I_Z=${n((VS - VZ) / R * 1000)}\ \text{mA}$, $P_Z=V_ZI_Z=${n(P)}\ \text{mW}$.`]; },
      () => { const VS = pick([10, 12, 15]), VZ = 5.1, R = 220, RL = pick([330, 470, 680, 1000]); const IS = (VS - VZ) / R, IL = VZ / RL, eta = VZ * IL / (VS * IS) * 100;
        const m = MC(eta, [VZ / VS * 100, IL / IS * 100, VZ * (IS - IL) / (VS * IS) * 100], PC);
        return ["D", r`Regolatore a Zener: $V_S=${VS}\ \text{V}$, $R_S=220\ \Omega$, Zener da $5{,}1\ \text{V}$, carico $R_L=${RL}\ \Omega$. Quanto vale il rendimento?`, m.good, m.bad,
          r`$I_S=${n(IS * 1000)}\ \text{mA}$, $I_L=${n(IL * 1000)}\ \text{mA}$; $\eta=\dfrac{V_ZI_L}{V_SI_S}=\dfrac{5{,}1\cdot${n(IL * 1000)}}{${VS}\cdot${n(IS * 1000)}}=${n(eta)}\%$ (limite $V_Z/V_S=${n(VZ / VS * 100)}\%$).`]; },
      () => { const VS = pick([9, 12, 15, 20, 24]), VO = pick([3.3, 5]); const e = VO / VS * 100;
        const m = MC(e, [VS / VO * 100, (1 - VO / VS) * 100, e / 2], PC);
        return ["F", r`Un regolatore lineare porta $${VS}\ \text{V}$ a $${n(VO)}\ \text{V}$. Qual è il massimo rendimento possibile?`, m.good, m.bad,
          r`$\eta\le V_o/V_S=${n(VO)}/${VS}=${n(e)}\%$: il resto della tensione cade su un elemento che dissipa.`]; },
      () => { const VS = pick([3.7, 5, 9, 12]), d = pick([0.25, 0.4, 0.5, 0.6, 0.75]); const VO = VS / (1 - d);
        const m = MC(VO, [VS * d, VS * (1 - d), VS * d / (1 - d)], V);
        return ["F", r`Un convertitore boost ideale è alimentato a $${n(VS)}\ \text{V}$ con duty cycle $\delta=${n(d)}$. Quanto vale la tensione di uscita?`, m.good, m.bad,
          r`$V_O=\dfrac{V_S}{1-\delta}=\dfrac{${n(VS)}}{${n(1 - d)}}=${n(VO)}\ \text{V}$.`]; },
      () => { const VS = pick([3.7, 5, 9]), VO = pick([12, 15, 24]); const d = 1 - VS / VO;
        const m = MC(d, [VS / VO, VO / (VS + VO), 1 - VO / (2 * VS) > 0 ? 1 - VO / (2 * VS) : 0.1], NUM);
        return ["M", r`Un boost ideale deve dare $${VO}\ \text{V}$ partendo da $${n(VS)}\ \text{V}$. Quale duty cycle serve?`, m.good, m.bad,
          r`$\dfrac{V_O}{V_S}=\dfrac1{1-\delta}\Rightarrow\delta=1-\dfrac{V_S}{V_O}=1-\dfrac{${n(VS)}}{${VO}}=${n(d)}$.`]; },
      () => { const VS = pick([5, 9, 12, 24, 48]), d = pick([0.2, 0.25, 0.4, 0.5, 0.6]); const VO = VS * d;
        const m = MC(VO, [VS / (1 - d), VS * (1 - d), VS * d / (1 - d)], V);
        return ["F", r`Un buck ideale è alimentato a $${VS}\ \text{V}$ con duty cycle $\delta=${n(d)}$. Quanto vale l'uscita?`, m.good, m.bad, r`$V_O=\delta V_S=${n(d)}\cdot${VS}=${n(VO)}\ \text{V}$.`]; },
      () => { const VS = pick([5, 9, 12, 24]), VO = pick([1.8, 2.5, 3.3]); const d = VO / VS;
        const m = MC(d, [1 - d, VS / VO / 10, 1 - VS / (VS + VO)], NUM);
        return ["M", r`Un buck ideale deve dare $${n(VO)}\ \text{V}$ da $${VS}\ \text{V}$. Quale duty cycle serve?`, m.good, m.bad, r`$\delta=V_O/V_S=${n(VO)}/${VS}=${n(d)}$.`]; },
      () => { const Vin = pick([5, 9, 12]), d = pick([0.25, 0.4, 0.6, 0.75]); const VO = Vin * d / (1 - d);
        const m = MC(VO, [Vin * d, Vin / (1 - d), Vin * (1 - d) / d], V);
        return ["M", r`Un buck-boost ideale è alimentato a $${Vin}\ \text{V}$ con $\delta=${n(d)}$. Quanto vale il modulo della tensione di uscita (che ha segno opposto all'ingresso)?`, m.good, m.bad,
          r`$|V_O|=V_{in}\dfrac{\delta}{1-\delta}=${Vin}\cdot\dfrac{${n(d)}}{${n(1 - d)}}=${n(VO)}\ \text{V}$: ${d > 0.5 ? "con $\\delta>1/2$ alza" : "con $\\delta<1/2$ abbassa"}.`]; },
      () => { const Vin = pick([5, 12]), k = pick([0.5, 2, 3]); const VO = Vin * k; const d = VO / (Vin + VO);
        const m = MC(d, [Vin / (Vin + VO), VO / Vin > 1 ? 1 - Vin / VO : VO / Vin, 1 / (1 + d)], NUM);
        return ["D", r`Un buck-boost ideale alimentato a $${Vin}\ \text{V}$ deve dare in uscita $-${n(VO)}\ \text{V}$. Quale duty cycle serve?`, m.good, m.bad,
          r`$\dfrac{\delta}{1-\delta}=\dfrac{${n(VO)}}{${Vin}}\Rightarrow\delta=\dfrac{|V_O|}{V_{in}+|V_O|}=${n(d)}$.`]; },
      () => { const f = pick([20, 50, 100, 200, 500]), ton = pick([1, 2, 3, 4]); const T = 1000 / f; if (ton >= T) return ["F", r`Un interruttore è comandato con $T_{ON}=2\ \mu\text{s}$ e $T_{OFF}=6\ \mu\text{s}$. Quanto vale il duty cycle?`, r`$0{,}25$`, [r`$0{,}33$`, r`$0{,}75$`, r`$3$`], r`$\delta=T_{ON}/(T_{ON}+T_{OFF})=2/8=0{,}25$.`];
        const d = ton / T;
        const m = MC(d, [ton / (T - ton), 1 - d, T / ton / 10], NUM);
        return ["F", r`Un convertitore commuta a $f_{SW}=${f}\ \text{kHz}$ e l'interruttore resta chiuso $${ton}\ \mu\text{s}$ per periodo. Quanto vale il duty cycle?`, m.good, m.bad,
          r`$T=1/f_{SW}=${n(T)}\ \mu\text{s}$; $\delta=T_{ON}/T=${ton}/${n(T)}=${n(d)}$.`]; },
      () => { const VS = pick([10, 12, 15]), VZ = 5.1, R = pick([220, 330, 470]), RL = pick([100, 150, 220, 330, 470, 1000]); const Vth = VS * RL / (R + RL); const ok = Vth > VZ;
        const good = ok ? r`sì: $V_{th}=${n(Vth)}\ \text{V}>5{,}1\ \text{V}$, lo Zener è in breakdown` : r`no: $V_{th}=${n(Vth)}\ \text{V}<5{,}1\ \text{V}$, lo Zener è spento`;
        const bad = ok ? [r`no: $V_{th}=${n(Vth)}\ \text{V}$ è minore di $V_S$, lo Zener è spento`, r`sì, ma solo perché $R_L>R_S$`, r`no: lo Zener è in conduzione diretta`]
                       : [r`sì: $V_S=${VS}\ \text{V}>5{,}1\ \text{V}$ basta per il breakdown`, r`sì: $V_{th}=${n(Vth)}\ \text{V}$ e lo Zener regola comunque`, r`no: lo Zener è in conduzione diretta`];
        return ["D", r`Regolatore a Zener da $5{,}1\ \text{V}$ con $V_S=${VS}\ \text{V}$, $R_S=${R}\ \Omega$ e carico $R_L=${RL}\ \Omega$. Il regolatore funziona?`, good, bad,
          r`$V_{th}=V_S\dfrac{R_L}{R_S+R_L}=${VS}\cdot\dfrac{${RL}}{${R + RL}}=${n(Vth)}\ \text{V}$; serve $V_{th}>|V_{BD}|$.`]; },
      () => { const dVe = pick([1, 2, 5, 10]), dVo = pick([0.01, 0.02, 0.05, 0.1]); const S = dVo / dVe * 100;
        const m = MC(S, [dVe / dVo * 100, dVo * dVe * 100, S * 10], NUM);
        return ["M", r`La tensione di ingresso di un alimentatore varia del $${dVe}\%$ e l'uscita varia del $${n(dVo)}\%$. Quanto vale la sensibilità $S_{V_e}^{V_o}$ definita con il fattore $100$?`, m.good, m.bad,
          r`$S=\dfrac{\Delta V_o/V_o}{\Delta V_e/V_e}\cdot100=\dfrac{${n(dVo)}}{${dVe}}\cdot100=${n(S)}$. Più è piccola, meglio è.`]; },
    ];
  })()
});
