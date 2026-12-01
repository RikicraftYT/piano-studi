registerTopic("mos", {
  name: "Transistore MOS",
  blurb: "Cap. 7 · Struttura e simbolo, transcaratteristica e caratteristiche di uscita, triodo e saturazione, modelli di ampio segnale, MOS come interruttore, piccolo segnale ($g_m$, $r_o$), inseguitore di source e source comune",
  questions: (() => {
    const n = G.n, u = G.u, int = G.int, pick = G.pick, rnd = G.rnd;
    const mcx = (c, cands, fmt) => G.mc(c, cands.concat(Number.isInteger(c) && Math.abs(c) <= 40 ? [c + 1, c - 1, c + 2, c * 2, c + 3] : [c * 2, c / 2, c * 3, c / 3, c * 1.5, c * 10]), fmt);
    const fx = (x) => Number(x.toFixed(9));
    const F = (unit) => (x) => "$" + u(x, unit) + "$";
    const V = F(r`\text{V}`), mA = F(r`\text{mA}`), mS = F(r`\text{mS}`), kO = F(r`\text{k}\Omega`), O = F(r`\Omega`), W = F(r`\text{W}`);
    const num = (x) => "$" + n(x) + "$";
    const par = (a, b) => a * b / (a + b);
    return [
      /* ---------- struttura e simbolo ---------- */
      ["F", r`Che cosa significa la sigla MOS?`,
        r`Metallo-Ossido-Semiconduttore`, [r`Modulo a Ossido Saturato`, r`Metallo-Ossido-Silicio policristallino`, r`Multiplo a Ossido Simmetrico`],
        r`Il nome ricorda la struttura verticale del dispositivo: un elettrodo (gate), uno strato isolante di ossido e il semiconduttore sotto.`],
      ["F", r`Quanti terminali ha il transistore MOS?`,
        r`quattro: source, drain, gate e body (substrato)`, [r`tre: source, drain e gate`, r`tre: base, collettore ed emettitore`, r`due: gate e canale`],
        r`Il MOS ha source (S), drain (D), gate (G) e body (B). Di solito il body è collegato al source e il MOS si usa come dispositivo a tre terminali.`],
      ["F", r`Com'è fatto un MOS a canale n?`,
        r`due regioni $n^+$ (source e drain) in un substrato di tipo p, con il gate separato dal silicio da un sottile strato di ossido`, [r`due regioni p (source e drain) in un substrato $n^+$, con il gate a contatto diretto con il silicio`, r`tre zone alternate n-p-n, con il gate collegato alla zona centrale`, r`una giunzione pn tra gate e source, polarizzata in diretta`],
        r`Source e drain sono zone ricche di elettroni ($n^+$) separate da una zona di tipo p; sopra c'è il gate, isolato da uno strato di $\text{SiO}_2$.`],
      ["M", r`Come si forma il canale in un MOS a canale n?`,
        r`applicando al gate una tensione positiva superiore alla soglia $V_{TH}$, che accumula elettroni sotto l'ossido e collega source e drain`, [r`facendo entrare una corrente nel gate, che inietta elettroni nel substrato`, r`applicando al gate una tensione negativa, che respinge le lacune verso il drain`, r`polarizzando in diretta la giunzione tra source e substrato`],
        r`Normalmente tra source e drain non passa corrente; sopra soglia sotto l'ossido si forma un "ponte" di elettroni, il canale. Più alta è la tensione di gate, più il canale è "largo".`],
      ["F", r`Quanto vale la corrente di gate di un MOS in continua?`,
        r`zero, perché il gate è isolato dall'ossido`, [r`$i_D/\beta$, come la corrente di base del BJT`, r`circa $0{,}7\ \text{mA}$ quando il MOS conduce`, r`è uguale alla corrente di drain`],
        r`Il gate è separato dal semiconduttore da un isolante: $i_G=0$. Per questo basta "appoggiare" una tensione per comandarlo.`],
      ["F", r`Qual è la differenza fondamentale tra il comando di un MOS e quello di un BJT?`,
        r`il MOS si comanda in tensione ($v_{GS}$), il BJT in corrente ($i_B$)`, [r`il MOS si comanda in corrente ($i_G$), il BJT in tensione ($v_{CE}$)`, r`entrambi si comandano in corrente, ma il MOS ne richiede meno`, r`il MOS non ha un terminale di comando`],
        r`Il gate è isolato e non assorbe corrente: conta solo la tensione $v_{GS}$. Il BJT invece richiede una corrente di base.`],
      ["M", r`Nell'uso più comune, a che cosa è collegato il body del MOS?`,
        r`al source, così il MOS diventa un dispositivo a tre terminali`, [r`al gate, per aumentare la corrente di drain`, r`al drain, per eliminare l'effetto della tensione $v_{DS}$`, r`a nulla: il body resta sempre scollegato`],
        r`Con body e source uniti si individuano, come nel BJT, una porta di ingresso (gate-source) e una di uscita (drain-source).`],
      ["F", r`Che cosa succede alla corrente di un MOS a canale n se, sopra soglia, si aumenta la tensione di gate?`,
        r`aumenta, perché il canale diventa più "largo"`, [r`diminuisce, perché il gate respinge gli elettroni`, r`resta uguale: dipende solo da $v_{DS}$`, r`si annulla, perché l'ossido va in breakdown`],
        r`Sopra soglia la corrente cresce con la tensione di gate: in saturazione $i_D=k_n(v_{GS}-V_{TH})^2$.`],
      ["M", r`Perché il MOS è particolarmente adatto ai circuiti integrati, dove se ne usano miliardi?`,
        r`perché il gate non assorbe corrente: per comandarlo basta una tensione e il comando non consuma`, [r`perché ha una transconduttanza più alta del BJT a parità di corrente`, r`perché non ha tensione di soglia`, r`perché la sua corrente cresce in modo esponenziale con la tensione`],
        r`Il terminale di comando è isolato: niente corrente di comando, quindi consumo molto basso anche con moltissimi transistori.`],

      /* ---------- caratteristiche ---------- */
      ["F", r`Che cosa succede in un MOS a canale n se $v_{GS}<V_{TH}$?`,
        r`il canale non c'è e la corrente di drain è zero: il MOS è interdetto`, [r`il MOS è in triodo e si comporta come un resistore`, r`il MOS è in saturazione con corrente massima`, r`la corrente scorre dal gate al source`],
        r`Sotto la tensione di soglia non si forma il canale: $i_D=0$ (interdizione).`],
      ["F", r`Come cresce la corrente di drain di un MOS in saturazione al crescere di $v_{GS}$, sopra soglia?`,
        r`con il quadrato di $v_{GS}-V_{TH}$: $i_D=k_n(v_{GS}-V_{TH})^2$`, [r`in modo esponenziale: $i_D=I_S\,e^{v_{GS}/V_T}$`, r`linearmente: $i_D=k_n(v_{GS}-V_{TH})$`, r`con la radice: $i_D=k_n\sqrt{v_{GS}-V_{TH}}$`],
        r`La transcaratteristica del MOS è quadratica; nel BJT la legge era esponenziale.`],
      ["F", r`Che cos'è la tensione di overdrive $V_{ov}$ di un MOS?`,
        r`$V_{ov}=v_{GS}-V_{TH}$, cioè di quanto la tensione gate-source supera la soglia`, [r`la tensione massima applicabile al gate prima della rottura dell'ossido`, r`$V_{ov}=v_{DS}-v_{GS}$, la tensione che separa triodo e saturazione`, r`la tensione drain-source in triodo profondo`],
        r`L'overdrive misura "quanto si è sopra la soglia": in saturazione $i_D=k_nV_{ov}^2$.`],
      ["M", r`Da che cosa dipende il parametro $k_n$ del MOS e in che unità si misura?`,
        r`da tecnologia e dimensioni del transistore; si misura in $\text{A/V}^2$`, [r`dalla tensione $v_{DS}$; si misura in $\text{A/V}$`, r`dalla temperatura soltanto; si misura in $\text{V}^{-1}$`, r`dal circuito esterno; è adimensionale`],
        r`$k_n$ è un parametro costruttivo: in $i_D=k_n(v_{GS}-V_{TH})^2$ moltiplica una tensione al quadrato per dare una corrente, quindi $[k_n]=\text{A V}^{-2}$.`],
      ["M", r`Nelle caratteristiche di uscita $i_D(v_{DS})$ del MOS, quale curva separa la regione di triodo da quella di saturazione?`,
        r`$v_{DS}=v_{GS}-V_{TH}$`, [r`$v_{DS}=V_{TH}$`, r`$v_{DS}=v_{GS}$`, r`$v_{DS}=v_{GS}+V_{TH}$`],
        r`Triodo per $v_{DS}<v_{GS}-V_{TH}$, saturazione per $v_{DS}\ge v_{GS}-V_{TH}$: il confine è $v_{DS}=V_{ov}$.`],
      ["M", r`In quale regione la corrente di un MOS dipende sia da $v_{GS}$ sia da $v_{DS}$?`,
        r`in triodo (zona lineare), per $v_{DS}<v_{GS}-V_{TH}$`, [r`in saturazione, per $v_{DS}\ge v_{GS}-V_{TH}$`, r`in interdizione, per $v_{GS}<V_{TH}$`, r`in nessuna: la corrente dipende solo da $v_{GS}$`],
        r`In triodo $i_D=k_n[2(v_{GS}-V_{TH})v_{DS}-v_{DS}^2]$: contano entrambe le tensioni.`],
      ["M", r`Come si comporta un MOS in saturazione?`,
        r`come un generatore di corrente comandato dalla tensione $v_{GS}$: la corrente non dipende quasi da $v_{DS}$`, [r`come un interruttore chiuso con resistenza $R_{ON}$`, r`come un circuito aperto: la corrente è nulla`, r`come un resistore il cui valore dipende da $v_{DS}$`],
        r`In saturazione vale $i_D=k_n(v_{GS}-V_{TH})^2$: la corrente la decide la tensione di ingresso. È la zona usata per amplificare.`],
      ["D", r`Perché bisogna fare attenzione alla parola "saturazione" passando dal BJT al MOS?`,
        r`perché indica condizioni opposte: il MOS in saturazione è a corrente costante come il BJT in zona attiva, mentre il BJT in saturazione è un interruttore chiuso`, [r`perché nel MOS la saturazione non esiste: c'è solo il triodo`, r`perché in entrambi indica la stessa cosa, ma nel MOS si raggiunge con $v_{GS}<V_{TH}$`, r`perché nel MOS saturazione significa che il gate assorbe la corrente massima`],
        r`MOS in saturazione = generatore di corrente (si usa per amplificare); MOS in triodo = come il BJT in saturazione (si usa come interruttore chiuso).`],
      ["M", r`A quale zona del BJT corrisponde il MOS in triodo, quando lo si usa come interruttore chiuso?`,
        r`alla saturazione del BJT`, [r`alla zona attiva del BJT`, r`all'interdizione del BJT`, r`al breakdown del BJT`],
        r`Il BJT saturo ha $v_{CE}\simeq V_{CE,sat}$ (interruttore chiuso), come il MOS in triodo profondo con tensione quasi nulla.`],
      ["M", r`Come si tiene conto del fatto che, in saturazione, la corrente di drain cresce un poco con $v_{DS}$?`,
        r`con il fattore $(1+\lambda v_{DS})$: $i_D=k_n(v_{GS}-V_{TH})^2(1+\lambda v_{DS})$`, [r`sommando il termine $-v_{DS}^2$ della formula del triodo`, r`sostituendo $V_{TH}$ con $V_{TH}+v_{DS}$`, r`non se ne tiene conto: in saturazione $i_D$ è rigorosamente costante`],
        r`È l'equivalente dell'effetto Early del BJT; $\lambda$ è un piccolo parametro del dispositivo, in $\text{V}^{-1}$.`],
      ["M", r`In che unità si misura il parametro $\lambda$ del MOS?`,
        r`$\text{V}^{-1}$`, [r`$\text{A/V}^2$`, r`$\text{V}$`, r`$\Omega$`],
        r`Nel fattore $(1+\lambda v_{DS})$ il prodotto $\lambda v_{DS}$ deve essere adimensionale.`],
      ["D", r`Quale espressione dà la corrente di un MOS in triodo?`,
        r`$i_D=k_n\left[2(v_{GS}-V_{TH})v_{DS}-v_{DS}^2\right]$`, [r`$i_D=k_n(v_{GS}-V_{TH})^2$`, r`$i_D=k_n\left[(v_{GS}-V_{TH})v_{DS}-v_{DS}^2\right]$`, r`$i_D=2k_n(v_{GS}-V_{TH})v_{DS}^2$`],
        r`È la (7.2). Al confine $v_{DS}=V_{ov}$ dà $k_nV_{ov}^2$, cioè si raccorda con la formula della saturazione.`],

      /* ---------- modelli di ampio segnale ---------- */
      ["F", r`Qual è il modello di ampio segnale di un MOS in saturazione?`,
        r`un generatore di corrente comandato dalla tensione di ingresso, $i_D=f(v_{GS})$`, [r`un resistore di valore $R_{ON}$`, r`un generatore di tensione $V_{TH}$`, r`un circuito aperto tra drain e source`],
        r`In saturazione la corrente di uscita la decide $v_{GS}$: generatore di corrente pilotato in tensione.`],
      ["F", r`Come si comporta il canale di un MOS in triodo?`,
        r`come un resistore il cui valore dipende da $v_{GS}$ (e da $v_{DS}$)`, [r`come un generatore di corrente indipendente da $v_{GS}$`, r`come un diodo polarizzato in diretta`, r`come un condensatore tra gate e source`],
        r`In triodo la corrente dipende da $v_{DS}$: il canale è un resistore controllato dalla tensione di gate.`],
      ["M", r`Che cosa si intende per triodo profondo?`,
        r`la condizione $v_{DS}\ll v_{GS}-V_{TH}$, in cui il termine $v_{DS}^2$ è trascurabile e il canale è un resistore vero e proprio`, [r`la condizione $v_{GS}\ll V_{TH}$, in cui il MOS è spento`, r`la condizione $v_{DS}\gg v_{GS}-V_{TH}$, in cui la corrente è costante`, r`la condizione in cui il gate assorbe corrente`],
        r`Con $v_{DS}$ molto piccola $i_D\simeq2k_n(v_{GS}-V_{TH})v_{DS}$: corrente proporzionale alla tensione, quindi un resistore.`],
      ["M", r`Quanto vale la resistenza del canale $R_{ON}$ di un MOS in triodo profondo?`,
        r`$R_{ON}=\dfrac{1}{2k_n(v_{GS}-V_{TH})}$`, [r`$R_{ON}=\dfrac{1}{k_n(v_{GS}-V_{TH})^2}$`, r`$R_{ON}=2k_n(v_{GS}-V_{TH})$`, r`$R_{ON}=\dfrac{v_{GS}}{i_D}$`],
        r`Da $i_D\simeq2k_n(v_{GS}-V_{TH})v_{DS}$ si ricava $R_{ON}=v_{DS}/i_D$.`],
      ["M", r`Come cambia la resistenza $R_{ON}$ di un MOS in triodo profondo se si aumenta $v_{GS}$?`,
        r`diminuisce, perché $R_{ON}$ è inversamente proporzionale a $v_{GS}-V_{TH}$`, [r`aumenta, perché il canale si restringe`, r`non cambia: dipende solo da $k_n$`, r`diminuisce con il quadrato di $v_{GS}$`],
        r`$R_{ON}=1/[2k_n(v_{GS}-V_{TH})]$: più si è sopra soglia, più il canale conduce bene.`],

      /* ---------- interruttore ---------- */
      ["F", r`Quando un MOS usato come interruttore si comporta da interruttore aperto?`,
        r`quando $v_{GS}<V_{TH}$: è interdetto e $i_D=0$`, [r`quando $v_{GS}$ è molto sopra la soglia`, r`quando $v_{DS}=0$`, r`quando è in saturazione`],
        r`Sotto soglia non c'è canale: nessuna corrente, interruttore aperto.`],
      ["F", r`Quando un MOS usato come interruttore si comporta da interruttore chiuso?`,
        r`quando $v_{GS}$ è molto sopra la soglia e il MOS è in triodo profondo, con una piccola resistenza $R_{ON}$`, [r`quando $v_{GS}<V_{TH}$`, r`quando è in saturazione con $v_{DS}$ grande`, r`quando la corrente di gate è massima`],
        r`In triodo profondo il canale è un piccolo resistore: la tensione ai capi è quasi nulla.`],
      ["M", r`Alzando $v_{GS}$ in un MOS usato come interruttore su un carico resistivo, come si muove il punto di lavoro sulla retta di carico?`,
        r`scivola da $Q_{OFF}$, a corrente nulla, a $Q_{ON}$, a tensione quasi nulla`, [r`resta fermo: lo sposta solo $v_{DS}$`, r`scivola da $Q_{ON}$ a $Q_{OFF}$`, r`esce dalla retta di carico e va sull'asse delle tensioni`],
        r`Spento: corrente zero e tutta la tensione sul MOS. Acceso: tensione quasi zero e corrente fissata dal carico.`],
      ["M", r`Qual è il grande vantaggio del MOS rispetto al BJT come interruttore comandato?`,
        r`per tenerlo acceso non serve corrente, basta una tensione: il circuito di comando non consuma`, [r`non ha bisogno di una tensione di comando`, r`ha resistenza in conduzione sempre nulla`, r`commuta senza alcun ritardo`],
        r`Il gate è isolato: una volta applicata la tensione non c'è corrente di comando, a differenza della corrente di base del BJT.`],
      ["M", r`Che soglie hanno tipicamente i MOS di segnale e dove si usano?`,
        r`soglie basse, indicativamente da $0{,}1\ \text{V}$ a $0{,}5\ \text{V}$, nei circuiti integrati analogici e digitali`, [r`soglie da $1\ \text{V}$ a $5\ \text{V}$, nei convertitori di potenza`, r`soglie di circa $0{,}7\ \text{V}$, come la $V_{BE}$ dei BJT`, r`soglie oltre $10\ \text{V}$, per resistere ai disturbi`],
        r`I MOS di potenza hanno invece soglie più alte (da $1\ \text{V}$ a $5\ \text{V}$).`],
      ["M", r`Che caratteristiche hanno i MOS di potenza?`,
        r`soglie più alte (da $1\ \text{V}$ a $5\ \text{V}$) e $R_{ON}$ che può essere di pochi milliohm; si usano come interruttori nei convertitori e per comandare carichi`, [r`soglie di qualche decimo di volt e $R_{ON}$ di decine di kilohm`, r`corrente di gate elevata e soglia nulla`, r`funzionano solo in saturazione, come amplificatori`],
        r`Sono interruttori: devono avere resistenza in conduzione piccolissima per dissipare poco.`],
      ["D", r`Un MOS di potenza fa da interruttore. Perché conviene pilotarlo con una $v_{GS}$ ben più alta della soglia?`,
        r`perché $R_{ON}=1/[2k_n(v_{GS}-V_{TH})]$ si riduce e così la potenza $R_{ON}I^2$ dissipata nel MOS`, [r`perché così il MOS entra in saturazione e la corrente diventa costante`, r`perché la corrente di gate aumenta e il MOS conduce meglio`, r`perché altrimenti il MOS resterebbe sempre interdetto, qualunque sia $v_{GS}$`],
        r`Più overdrive significa canale più conduttivo: minore caduta di tensione e minore dissipazione.`],

      /* ---------- piccolo segnale ---------- */
      ["F", r`In quale regione si polarizza un MOS per usarlo come amplificatore?`,
        r`in saturazione`, [r`in triodo profondo`, r`in interdizione`, r`al confine tra interdizione e triodo`],
        r`In saturazione il MOS è un generatore di corrente comandato in tensione: piccole variazioni di $v_{GS}$ producono variazioni di $i_D$.`],
      ["M", r`Com'è fatto il modello di piccolo segnale del MOS (a bassa frequenza)?`,
        r`ingresso aperto; all'uscita un generatore di corrente $g_mv_{gs}$ con in parallelo $r_o$`, [r`una resistenza $r_\pi$ all'ingresso e un generatore $\beta i_b$ all'uscita`, r`un resistore $R_{ON}$ tra drain e source`, r`un generatore di tensione $V_{TH}$ in serie al gate`],
        r`Il gate non assorbe corrente, quindi all'ingresso non c'è nessuna resistenza.`],
      ["M", r`Quando entra in gioco la capacità $C_{gs}$ nel modello di piccolo segnale del MOS?`,
        r`solo ad alta frequenza`, [r`solo in continua`, r`sempre, perché è la resistenza di ingresso`, r`solo in triodo`],
        r`A bassa frequenza l'ingresso è un circuito aperto; ad alta frequenza conta la capacità tra gate e source.`],
      ["M", r`Quale delle seguenti NON è un'espressione corretta della transconduttanza di un MOS in saturazione?`,
        r`$g_m=I_{D,Q}/V_T$, con $V_T\simeq26\ \text{mV}$`, [r`$g_m=2k_n(V_{GS,Q}-V_{TH})$`, r`$g_m=2\sqrt{k_nI_{D,Q}}$`, r`$g_m=2I_{D,Q}/(V_{GS,Q}-V_{TH})$`],
        r`$g_m=I_C/V_T$ è la transconduttanza del BJT. Per il MOS le tre espressioni corrette sono equivalenti grazie a $I_D=k_nV_{ov}^2$.`],
      ["M", r`Quanto vale la resistenza di uscita $r_o$ del modello di piccolo segnale del MOS?`,
        r`$r_o\simeq\dfrac{1}{\lambda I_{D,Q}}$`, [r`$r_o\simeq\dfrac{\lambda}{I_{D,Q}}$`, r`$r_o\simeq\dfrac{1}{2k_nV_{ov}}$`, r`$r_o\simeq\dfrac{V_{ov}}{2I_{D,Q}}$`],
        r`Viene dalla piccola dipendenza di $i_D$ da $v_{DS}$ espressa dal fattore $(1+\lambda v_{DS})$.`],
      ["M", r`Perché nel modello di piccolo segnale del MOS non c'è l'equivalente della $r_\pi$ del BJT?`,
        r`perché il gate non assorbe corrente: l'ingresso è un circuito aperto`, [r`perché nel MOS $r_\pi$ è sempre nulla`, r`perché è inglobata in $r_o$`, r`perché il MOS non si usa come amplificatore`],
        r`$i_G=0$: tra gate e source, a bassa frequenza, non c'è alcun elemento.`],
      ["D", r`A parità di corrente di polarizzazione, come si confrontano MOS e BJT?`,
        r`il BJT ha transconduttanza più alta ($I/V_T$ con $V_T\simeq26\ \text{mV}$, contro $2I/V_{ov}$ con $V_{ov}$ di qualche centinaio di mV), ma il MOS ha resistenza di ingresso praticamente infinita`, [r`il MOS ha transconduttanza più alta e anche resistenza di ingresso più alta`, r`hanno la stessa transconduttanza, ma il BJT ha resistenza di ingresso infinita`, r`il MOS ha transconduttanza più alta, ma resistenza di ingresso più bassa`],
        r`Con $V_{ov}$ di qualche centinaio di millivolt, $2/V_{ov}$ è minore di $1/V_T$: il BJT amplifica di più, il MOS non carica l'ingresso.`],
      ["D", r`Un MOS in saturazione ha $k_n$ fisso. Se la corrente di polarizzazione $I_D$ viene quadruplicata, come cambia $g_m$?`,
        r`raddoppia`, [r`quadruplica`, r`resta uguale`, r`si dimezza`],
        r`$g_m=2\sqrt{k_nI_D}$: quadruplicando $I_D$ la radice raddoppia. Nel BJT, invece, $g_m$ sarebbe proporzionale alla corrente.`],
      ["F", r`In che unità si misura la transconduttanza $g_m$?`,
        r`in siemens ($\text{A/V}$), di solito in $\text{mS}$`, [r`in ohm`, r`in $\text{A/V}^2$`, r`è adimensionale`],
        r`$g_m$ è un rapporto tra una variazione di corrente di uscita e una variazione di tensione di ingresso.`],

      /* ---------- descrizione dell'amplificatore ---------- */
      ["F", r`Visto dall'esterno, con quali tre elementi si descrive un amplificatore di tensione?`,
        r`resistenza di ingresso $R_{in}$, generatore $A_vv_{in}$ e resistenza di uscita $R_o$`, [r`guadagno, banda e potenza di uscita`, r`$g_m$, $r_o$ e $C_{gs}$`, r`resistenza di ingresso, resistenza di carico e resistenza della sorgente`],
        r`È l'equivalente di Thevenin dell'amplificatore: $R_{in}$ dice quanto "carica" la sorgente, $R_o$ quanto l'uscita "cede" con un carico.`],
      ["F", r`Nel modello di un amplificatore di tensione, che cos'è $A_v$?`,
        r`il guadagno a vuoto, cioè senza carico collegato`, [r`il guadagno con il carico nominale collegato`, r`il guadagno con la sorgente cortocircuitata`, r`il rapporto tra potenza di uscita e di ingresso`],
        r`Senza carico in $R_o$ non passa corrente e $v_o=A_vv_{in}$.`],
      ["M", r`Per non perdere segnale nei partitori di ingresso e di uscita, come devono essere $R_{in}$ e $R_o$ di un amplificatore di tensione?`,
        r`$R_{in}$ grande rispetto a $R_g$ e $R_o$ piccola rispetto a $R_L$`, [r`$R_{in}$ piccola rispetto a $R_g$ e $R_o$ grande rispetto a $R_L$`, r`$R_{in}=R_g$ e $R_o=R_L$`, r`entrambe piccole`],
        r`$\dfrac{v_o}{v_s}=\dfrac{R_{in}}{R_{in}+R_g}\,A_v\,\dfrac{R_L}{R_L+R_o}$: i due rapporti si avvicinano a 1 con $R_{in}\gg R_g$ e $R_o\ll R_L$.`],
      ["M", r`Un amplificatore ($R_{in}$, $A_v$, $R_o$) è pilotato da una sorgente $v_s$ con resistenza $R_g$ e chiuso su $R_L$. Quanto vale $v_o/v_s$?`,
        r`$\dfrac{R_{in}}{R_{in}+R_g}\cdot A_v\cdot\dfrac{R_L}{R_L+R_o}$`, [r`$\dfrac{R_g}{R_{in}+R_g}\cdot A_v\cdot\dfrac{R_o}{R_L+R_o}$`, r`$A_v\cdot\dfrac{R_L}{R_g}$`, r`$\dfrac{R_{in}}{R_{in}+R_g}\cdot A_v$`],
        r`Si formano due partitori: all'ingresso tra $R_g$ e $R_{in}$, all'uscita tra $R_o$ e $R_L$.`],

      /* ---------- inseguitore di source ---------- */
      ["F", r`Nell'amplificatore a drain comune (inseguitore di source), dove si preleva l'uscita?`,
        r`sul source, ai capi di $R_S$`, [r`sul drain, ai capi di $R_D$`, r`sul gate`, r`tra drain e gate`],
        r`Il source "insegue" il gate: da qui il nome.`],
      ["M", r`Com'è il guadagno di tensione dell'inseguitore di source?`,
        r`positivo e poco minore di 1: $A_v=\dfrac{g_mR_S}{1+g_mR_S}$`, [r`negativo e molto grande: $A_v=-g_mR_S$`, r`esattamente uguale a 1, qualunque sia $g_m$`, r`positivo e molto maggiore di 1: $A_v=1+g_mR_S$`],
        r`Da $v_o=g_mR_S(v_T-v_o)$ si ricava il risultato: con $g_mR_S\gg1$ il guadagno tende a 1.`],
      ["M", r`Quanto vale la resistenza di ingresso dell'inseguitore di source polarizzato con il partitore $R_{G1}$-$R_{G2}$?`,
        r`$R_{G1}\parallel R_{G2}$, perché il gate non assorbe corrente`, [r`$R_{G1}+R_{G2}$`, r`$(1+g_mR_S)(R_{G1}\parallel R_{G2})$`, r`$1/g_m$`],
        r`La sorgente vede solo il partitore; con resistori da centinaia di $\text{k}\Omega$ o da $\text{M}\Omega$ la resistenza di ingresso è altissima.`],
      ["M", r`Quanto vale, con buona approssimazione, la resistenza di uscita dell'inseguitore di source quando $g_mR_S\gg1$?`,
        r`$1/g_m$`, [r`$R_S$`, r`$R_D$`, r`$R_{G1}\parallel R_{G2}$`],
        r`$R_{out}=\dfrac{R_S}{1+g_mR_S}\simeq\dfrac{1}{g_m}$: è bassa.`],
      ["M", r`A che cosa serve l'inseguitore di source?`,
        r`a fare da buffer: permette a una sorgente con resistenza alta di pilotare un carico con resistenza bassa senza perdere segnale`, [r`ad amplificare molto la tensione, invertendola`, r`a raddrizzare il segnale`, r`a trasformare una tensione in una corrente costante`],
        r`Guadagno circa 1, resistenza di ingresso altissima, resistenza di uscita bassa: un "adattatore".`],
      ["M", r`Nell'inseguitore di source, perché la tensione di gate si calcola con il partitore "a vuoto", $V_G=V_{AL}R_{G2}/(R_{G1}+R_{G2})$?`,
        r`perché il gate non assorbe corrente, quindi il partitore non è caricato`, [r`perché la corrente di drain non passa nel partitore`, r`perché $R_S$ è cortocircuitata dal condensatore`, r`perché il MOS è in triodo`],
        r`Con $i_G=0$ in $R_{G1}$ e $R_{G2}$ passa la stessa corrente.`],
      ["D", r`Nella polarizzazione dell'inseguitore, l'equazione $I_D=k_n(V_G-R_SI_D-V_{TH})^2$ ha due soluzioni. Quale si tiene?`,
        r`quella che dà $V_{GS}=V_G-R_SI_D>V_{TH}$; l'altra corrisponde a un MOS spento e non ha senso fisico`, [r`quella con la corrente più grande`, r`indifferentemente l'una o l'altra`, r`quella che dà $V_{GS}<V_{TH}$`],
        r`Nell'Esempio 7.1 le soluzioni sono $0{,}498\ \text{mA}$ ($V_{GS}=2{,}0\ \text{V}$, valida) e $1{,}01\ \text{mA}$ ($V_{GS}=-0{,}42\ \text{V}$, sotto soglia).`],
      ["M", r`Trovato il punto di lavoro di un MOS che si suppone in saturazione, che cosa bisogna verificare?`,
        r`che $V_{DS}>V_{GS}-V_{TH}$`, [r`che $V_{DS}<V_{GS}-V_{TH}$`, r`che $V_{GS}<V_{TH}$`, r`che la corrente di gate sia positiva`],
        r`È la condizione di saturazione. Nell'Esempio 7.1: $V_{DS}=7{,}3\ \text{V}>1\ \text{V}$.`],
      ["M", r`Nell'analisi a centro banda di un amplificatore a MOS, come si trattano i condensatori di accoppiamento e di bypass?`,
        r`come cortocircuiti`, [r`come circuiti aperti`, r`come resistori di valore $1/C$`, r`si eliminano insieme ai resistori di polarizzazione`],
        r`A centro banda i condensatori grandi hanno impedenza trascurabile per il segnale.`],
      ["D", r`All'uscita dell'inseguitore di source si collega, tramite $C_o$, un carico $R_L$. Che cosa cambia nel guadagno?`,
        r`al posto di $R_S$ si usa $R_S\parallel R_L$, quindi il guadagno diminuisce un poco`, [r`nulla, perché il condensatore blocca il carico`, r`al posto di $R_S$ si usa $R_S+R_L$, quindi il guadagno aumenta`, r`il guadagno diventa negativo`],
        r`Per il segnale $R_L$ è in parallelo a $R_S$. Nell'Esempio 7.1, con $R_L=10\ \text{k}\Omega$, il guadagno passa da $0{,}82$ a $0{,}76$.`],
      ["D", r`Nel calcolo del guadagno dell'inseguitore di source con un generatore di prova $v_T$ al gate, quanto vale $v_{gs}$?`,
        r`$v_{gs}=v_T-v_o$, perché il source si muove insieme all'uscita`, [r`$v_{gs}=v_T$, perché il source è a massa`, r`$v_{gs}=v_o$`, r`$v_{gs}=0$, perché il gate non assorbe corrente`],
        r`Sostituendo in $v_o=g_mR_Sv_{gs}$ si ottiene $A_v=g_mR_S/(1+g_mR_S)$.`],
      ["D", r`Per calcolare la resistenza di uscita dell'inseguitore si spegne l'ingresso e si applica all'uscita un generatore di prova. Quanto vale allora $v_{gs}$?`,
        r`$v_{gs}=-v_T$, perché il gate è a massa e il source è alla tensione di prova`, [r`$v_{gs}=v_T$`, r`$v_{gs}=0$`, r`$v_{gs}=v_T/(1+g_mR_S)$`],
        r`Da $v_T=R_S(g_mv_{gs}+i_T)$ con $v_{gs}=-v_T$ si ricava $R_{out}=R_S/(1+g_mR_S)$.`],
      ["D", r`In un inseguitore di source si aumenta $R_S$ e, ricalcolata la polarizzazione, $g_m$ diminuisce. Che cosa succede a $A_v$ e a $R_{out}$ (Esercizio 7.4)?`,
        r`$A_v$ aumenta (si avvicina di più a 1) e anche $R_{out}$ aumenta, perché $g_m$ è diminuito`, [r`$A_v$ diminuisce e $R_{out}$ diminuisce`, r`$A_v$ diventa maggiore di 1 e $R_{out}$ resta uguale`, r`entrambi restano invariati`],
        r`Con $R_S=10\ \text{k}\Omega$: $A_v=7{,}2/8{,}2\simeq0{,}88$ e $R_{out}\simeq1{,}2\ \text{k}\Omega$, contro $0{,}82$ e $826\ \Omega$.`],

      /* ---------- source comune ---------- */
      ["F", r`Nell'amplificatore a source comune, dove si preleva l'uscita?`,
        r`sul drain, con il source a massa per il segnale`, [r`sul source, ai capi di $R_S$`, r`sul gate`, r`sul body`],
        r`È l'equivalente dell'emettitore comune del BJT.`],
      ["M", r`Quanto vale il guadagno a centro banda dell'amplificatore a source comune?`,
        r`$A_v=-g_m(R_D\parallel R_L\parallel r_o)\simeq-g_mR_D$: alto e invertente`, [r`$A_v=g_mR_S/(1+g_mR_S)$: circa 1`, r`$A_v=+g_mR_D$: alto e non invertente`, r`$A_v=-R_D/R_S$, indipendente da $g_m$`],
        r`La corrente $g_mv_{gs}$ attraversa la resistenza vista dal drain; il segno meno indica l'inversione.`],
      ["M", r`Nell'amplificatore a source comune di Fig. 7.16, a che cosa serve il condensatore $C_S$ in parallelo a $R_S$?`,
        r`a cortocircuitare $R_S$ per il segnale, mettendo il source a massa in alternata`, [r`a bloccare la componente continua verso il carico`, r`a filtrare l'alimentazione`, r`a polarizzare il gate`],
        r`In continua $C_S$ è aperto e $R_S$ stabilizza il punto di lavoro; per il segnale il source è a massa.`],
      ["M", r`Quanto valgono le resistenze di ingresso e di uscita dell'amplificatore a source comune?`,
        r`$R_{in}=R_{G1}\parallel R_{G2}$ e $R_{out}\simeq R_D$`, [r`$R_{in}\simeq1/g_m$ e $R_{out}\simeq R_D$`, r`$R_{in}=R_{G1}\parallel R_{G2}$ e $R_{out}\simeq1/g_m$`, r`$R_{in}=R_D$ e $R_{out}=R_{G1}\parallel R_{G2}$`],
        r`L'ingresso è lo stesso dell'inseguitore (il gate non assorbe corrente); l'uscita vede circa $R_D$.`],
      ["M", r`Quale stadio a MOS si usa per amplificare e quale come buffer?`,
        r`il source comune per amplificare, il drain comune (inseguitore) come buffer`, [r`il drain comune per amplificare, il source comune come buffer`, r`entrambi per amplificare: differiscono solo per il segno`, r`entrambi come buffer`],
        r`Source comune: $-g_mR_D$, alto. Drain comune: guadagno circa 1 ma $R_{out}\simeq1/g_m$ bassa.`],
      ["F", r`A quale configurazione del BJT corrisponde l'amplificatore a MOS a source comune?`,
        r`all'emettitore comune`, [r`al collettore comune`, r`alla base comune`, r`all'inseguitore di emettitore`],
        r`Ingresso sul gate (come la base), uscita sul drain (come il collettore), source a massa per il segnale.`],

      ["D", r`Un MOS ha $k_n=2\ \text{mA/V}^2$ e $V_{TH}=0{,}8\ \text{V}$, con $v_{GS}=1{,}5\ \text{V}$. Quanto vale $i_D$ con $v_{DS}=3\ \text{V}$ e con $v_{DS}=0{,}2\ \text{V}$ (Esercizio 7.1)?`,
        r`$0{,}98\ \text{mA}$ (saturazione) e $0{,}48\ \text{mA}$ (triodo)`, [r`$0{,}98\ \text{mA}$ in entrambi i casi (saturazione)`, r`$0{,}48\ \text{mA}$ (triodo) e $0{,}98\ \text{mA}$ (saturazione)`, r`$4{,}5\ \text{mA}$ (saturazione) e $0{,}56\ \text{mA}$ (triodo)`],
        r`$V_{ov}=0{,}7\ \text{V}$. Con $v_{DS}=3\ \text{V}>V_{ov}$: $i_D=2\cdot0{,}49=0{,}98\ \text{mA}$. Con $v_{DS}=0{,}2\ \text{V}<V_{ov}$: $i_D=2(2\cdot0{,}7\cdot0{,}2-0{,}04)=0{,}48\ \text{mA}$.`],
      ["D", r`Un MOS con $k_n=2\ \text{mA/V}^2$ è polarizzato in saturazione con $I_D=1\ \text{mA}$. Quanto valgono $V_{ov}$ e $g_m$ (Esercizio 7.3)?`,
        r`$V_{ov}\simeq0{,}707\ \text{V}$ e $g_m\simeq2{,}83\ \text{mS}$`, [r`$V_{ov}=0{,}5\ \text{V}$ e $g_m=4\ \text{mS}$`, r`$V_{ov}\simeq0{,}707\ \text{V}$ e $g_m\simeq1{,}41\ \text{mS}$`, r`$V_{ov}\simeq1{,}41\ \text{V}$ e $g_m\simeq5{,}66\ \text{mS}$`],
        r`$V_{ov}=\sqrt{I_D/k_n}=\sqrt{0{,}5}\simeq0{,}707\ \text{V}$; $g_m=2k_nV_{ov}=2\sqrt{k_nI_D}=2I_D/V_{ov}\simeq2{,}83\ \text{mS}$: le tre formule danno lo stesso risultato.`],
      ["D", r`In un MOS in saturazione, a $k_n$ fisso, si raddoppia la tensione di overdrive. Come cambiano $I_D$ e $g_m$?`,
        r`$I_D$ quadruplica e $g_m$ raddoppia`, [r`$I_D$ raddoppia e $g_m$ quadruplica`, r`$I_D$ e $g_m$ raddoppiano entrambi`, r`$I_D$ quadruplica e $g_m$ resta uguale`],
        r`$I_D=k_nV_{ov}^2$ (quadratica) e $g_m=2k_nV_{ov}$ (lineare in $V_{ov}$).`],
      ["D", r`Perché un MOS usato come interruttore chiuso deve lavorare in triodo profondo e non in saturazione?`,
        r`perché in triodo profondo la tensione ai suoi capi è quasi nulla e dissipa poco; in saturazione avrebbe una tensione $v_{DS}$ elevata con la corrente del carico`, [r`perché in saturazione il gate assorbirebbe corrente`, r`perché in saturazione la corrente sarebbe nulla`, r`perché in triodo profondo la corrente non dipende dal carico`],
        r`Interruttore chiuso significa tensione quasi zero: è il punto $Q_{ON}$, con il canale ridotto a una piccola $R_{ON}$.`],
      ["D", r`Perché la resistenza di uscita del source comune è circa $R_D$, mentre quella dell'inseguitore è circa $1/g_m$?`,
        r`perché dal drain si vede il generatore di corrente $g_mv_{gs}$ (con $r_o$ grande) in parallelo a $R_D$, mentre dal source la retroazione di $v_{gs}=-v_T$ fa apparire una resistenza $1/g_m$`, [r`perché nel source comune il MOS è in triodo e nell'inseguitore in saturazione`, r`perché nel source comune il gate assorbe corrente`, r`perché $R_D$ è sempre molto più piccola di $1/g_m$`],
        r`Source comune: $R_{out}=R_D\parallel r_o\simeq R_D$. Drain comune: $R_{out}=R_S/(1+g_mR_S)=R_S\parallel(1/g_m)$.`],

      /* ---------- generatori ---------- */
      () => { const kn = pick([0.25, 0.5, 1, 2, 4]), vth = pick([0.5, 0.8, 1, 1.2]), vov = rnd(0.3, 1.5, 0.1); const vgs = fx(vth + vov), vds = rnd(Math.ceil(vov) + 1, 10, 0.5); const id = kn * vov * vov;
        const m = mcx(id, [kn * vgs * vgs, kn * vov, 2 * kn * vov * vov, id / 2], mA);
        return ["F", r`Un MOS a canale n ha $k_n=${n(kn)}\ \text{mA/V}^2$ e $V_{TH}=${n(vth)}\ \text{V}$. Con $v_{GS}=${n(vgs)}\ \text{V}$ e $v_{DS}=${n(vds)}\ \text{V}$, quanto vale $i_D$?`, m.good, m.bad,
          r`$V_{ov}=${n(vgs)}-${n(vth)}=${n(vov)}\ \text{V}$; $v_{DS}>V_{ov}$, quindi saturazione: $i_D=k_nV_{ov}^2=${n(kn)}\cdot${n(vov)}^2=${n(id)}\ \text{mA}$.`]; },
      () => { const kn = pick([0.5, 1, 2, 4]), vth = pick([0.5, 0.8, 1]), vov = rnd(0.6, 2, 0.1); const vgs = fx(vth + vov); const vds = rnd(0.1, fx(vov - 0.3), 0.1); const id = kn * (2 * vov * vds - vds * vds);
        const m = mcx(id, [kn * vov * vov, 2 * kn * vov * vds, kn * (2 * vgs * vds - vds * vds), kn * (vov * vds - vds * vds)], mA);
        return ["M", r`Un MOS a canale n ha $k_n=${n(kn)}\ \text{mA/V}^2$ e $V_{TH}=${n(vth)}\ \text{V}$. Con $v_{GS}=${n(vgs)}\ \text{V}$ e $v_{DS}=${n(vds)}\ \text{V}$, quanto vale $i_D$?`, m.good, m.bad,
          r`$V_{ov}=${n(vov)}\ \text{V}>v_{DS}$: triodo. $i_D=k_n[2V_{ov}v_{DS}-v_{DS}^2]=${n(kn)}\,[2\cdot${n(vov)}\cdot${n(vds)}-${n(vds)}^2]=${n(id)}\ \text{mA}$.`]; },
      () => { const vth = pick([0.5, 0.8, 1, 1.5]); let vgs, vds;
        do { vgs = rnd(0.2, 4, 0.1); vds = rnd(0.1, 5, 0.1); } while (Math.abs(vgs - vth) < 0.15 || Math.abs(vds - (vgs - vth)) < 0.15);
        const vov = fx(vgs - vth); const reg = vgs < vth ? 0 : vds >= vov ? 2 : 1;
        const opts = [r`interdizione: $i_D=0$`, r`triodo (zona lineare)`, r`saturazione (zona attiva)`];
        const extra = r`non si può stabilire senza conoscere $k_n$`;
        const bad = opts.filter((_, i) => i !== reg).concat([extra]);
        const why = reg === 0 ? r`$v_{GS}=${n(vgs)}\ \text{V}<V_{TH}$: il canale non c'è.` : reg === 2 ? r`$V_{ov}=${n(vov)}\ \text{V}$ e $v_{DS}=${n(vds)}\ \text{V}\ge V_{ov}$: saturazione.` : r`$V_{ov}=${n(vov)}\ \text{V}$ e $v_{DS}=${n(vds)}\ \text{V}<V_{ov}$: triodo.`;
        return ["M", r`Un MOS a canale n con $V_{TH}=${n(vth)}\ \text{V}$ lavora con $v_{GS}=${n(vgs)}\ \text{V}$ e $v_{DS}=${n(vds)}\ \text{V}$. In quale regione si trova?`, opts[reg], bad,
          why + r` La regione dipende solo dalle tensioni, non da $k_n$.`]; },
      () => { const kn = pick([0.5, 1, 2, 5, 10]), vth = pick([0.8, 1, 1.5, 2]), vgs = pick([3.3, 5, 10, 12]); const vov = fx(vgs - vth); const ron = 1000 / (2 * kn * vov);
        const m = mcx(ron, [1000 / (kn * vov), 1000 / (2 * kn * vgs), 1000 / (kn * vov * vov), ron * 2 * vov], O);
        return ["M", r`Un MOS ha $k_n=${n(kn)}\ \text{mA/V}^2$ e $V_{TH}=${n(vth)}\ \text{V}$. Quanto vale $R_{ON}$ in triodo profondo con $v_{GS}=${n(vgs)}\ \text{V}$?`, m.good, m.bad,
          r`$R_{ON}=\dfrac{1}{2k_n(v_{GS}-V_{TH})}=\dfrac{1}{2\cdot${n(kn)}\cdot10^{-3}\cdot${n(vov)}}\simeq${n(ron)}\ \Omega$.`]; },
      () => { const ron = pick([5, 10, 20, 50]), i = pick([2, 5, 10, 20]); const p = ron / 1000 * i * i;
        const m = mcx(p, [ron / 1000 * i, p * 1000, p / 2, ron * i / 100], W);
        return ["F", r`Un MOS di potenza usato come interruttore ha $R_{ON}=${ron}\ \text{m}\Omega$ e conduce $${i}\ \text{A}$. Che potenza dissipa?`, m.good, m.bad,
          r`$P=R_{ON}I^2=${n(ron / 1000)}\cdot${i}^2=${n(p)}\ \text{W}$.`]; },
      () => { const kn = pick([1, 2, 4]), vth = pick([0.8, 1]), vgs = pick([5, 10]), i = pick([50, 100, 200]); const vov = fx(vgs - vth); const ron = 1000 / (2 * kn * vov); const p = ron * (i / 1000) ** 2;
        const m = mcx(p, [ron * i / 1000, (1000 / (kn * vov)) * (i / 1000) ** 2, p * 1000, (1000 / (2 * kn * vgs)) * (i / 1000) ** 2], W);
        return ["D", r`Un MOS con $k_n=${kn}\ \text{mA/V}^2$ e $V_{TH}=${n(vth)}\ \text{V}$ è pilotato con $v_{GS}=${vgs}\ \text{V}$ e fa da interruttore chiuso per una corrente di $${i}\ \text{mA}$. Che potenza dissipa?`, m.good, m.bad,
          r`$R_{ON}=1/[2k_n(v_{GS}-V_{TH})]=1/(2\cdot${n(kn / 1000)}\cdot${n(vov)})\simeq${n(ron)}\ \Omega$; $P=R_{ON}I^2=${n(ron)}\cdot${n(i / 1000)}^2\simeq${n(p)}\ \text{W}$.`]; },
      () => { const kn = pick([0.5, 1, 2, 4]), vth = pick([0.5, 0.8, 1]), vov = rnd(0.2, 1.5, 0.1); const vgs = fx(vth + vov); const g = 2 * kn * vov;
        const m = mcx(g, [kn * vov, kn * vov * vov, 2 * kn * vgs, g * 2], mS);
        return ["F", r`Un MOS in saturazione ha $k_n=${n(kn)}\ \text{mA/V}^2$, $V_{TH}=${n(vth)}\ \text{V}$ ed è polarizzato con $V_{GS}=${n(vgs)}\ \text{V}$. Quanto vale $g_m$?`, m.good, m.bad,
          r`$g_m=2k_n(V_{GS}-V_{TH})=2\cdot${n(kn)}\cdot${n(vov)}=${n(g)}\ \text{mS}$.`]; },
      () => { const kn = pick([0.5, 1, 2, 4]), id = pick([0.25, 0.5, 1, 2, 4, 8]); const g = 2 * Math.sqrt(kn * id);
        const m = mcx(g, [Math.sqrt(kn * id), 2 * kn * id, id / 0.026, g * g], mS);
        return ["M", r`Un MOS con $k_n=${n(kn)}\ \text{mA/V}^2$ è polarizzato in saturazione con $I_D=${n(id)}\ \text{mA}$. Quanto vale $g_m$?`, m.good, m.bad,
          r`$g_m=2\sqrt{k_nI_D}=2\sqrt{${n(kn)}\cdot${n(id)}}\simeq${n(g)}\ \text{mS}$ (con $k_n$ in $\text{mA/V}^2$ e $I_D$ in mA). $I_D/V_T$ sarebbe la formula del BJT.`]; },
      () => { const id = pick([0.5, 1, 2, 3, 5]), vov = pick([0.2, 0.25, 0.4, 0.5, 0.8, 1]); const g = 2 * id / vov;
        const m = mcx(g, [id / vov, id / 0.026, 2 * vov / id, g / 4], mS);
        return ["M", r`Un MOS in saturazione è polarizzato con $I_D=${n(id)}\ \text{mA}$ e tensione di overdrive $V_{ov}=${n(vov)}\ \text{V}$. Quanto vale $g_m$?`, m.good, m.bad,
          r`$g_m=2I_D/V_{ov}=2\cdot${n(id)}/${n(vov)}=${n(g)}\ \text{mS}$.`]; },
      () => { const kn = pick([0.5, 1, 2]), vth = pick([0.5, 0.8, 1]), vov = pick([0.5, 1, 1.5, 2]); const id = kn * vov * vov; const vgs = vth + vov;
        const m = mcx(vgs, [vov, vth + id / kn, vth + Math.sqrt(kn * id), vth + vov * vov], V);
        return ["M", r`Un MOS con $k_n=${n(kn)}\ \text{mA/V}^2$ e $V_{TH}=${n(vth)}\ \text{V}$ deve condurre in saturazione $I_D=${n(id)}\ \text{mA}$. Quale $V_{GS}$ serve?`, m.good, m.bad,
          r`$V_{ov}=\sqrt{I_D/k_n}=\sqrt{${n(id)}/${n(kn)}}=${n(vov)}\ \text{V}$, quindi $V_{GS}=V_{TH}+V_{ov}=${n(vgs)}\ \text{V}$.`]; },
      () => { const lam = pick([0.01, 0.02, 0.025, 0.05]), id = pick([0.5, 1, 2, 4]); const ro = 1 / (lam * id);
        const m = mcx(ro, [lam / id, 1 / lam, ro / 2, id / lam], kO);
        return ["F", r`Un MOS in saturazione ha $\lambda=${n(lam)}\ \text{V}^{-1}$ ed è polarizzato con $I_D=${n(id)}\ \text{mA}$. Quanto vale $r_o$?`, m.good, m.bad,
          r`$r_o\simeq\dfrac{1}{\lambda I_D}=\dfrac{1}{${n(lam)}\cdot${n(id)}\cdot10^{-3}}=${n(ro)}\ \text{k}\Omega$.`]; },
      () => { const kn = pick([0.5, 1, 2]), vov = pick([0.5, 1, 1.5]), lam = pick([0.02, 0.05]), vds = pick([4, 5, 8, 10]); const i0 = kn * vov * vov, id = i0 * (1 + lam * vds);
        const m = mcx(id, [i0, i0 * lam * vds, i0 * (1 - lam * vds), id * 2], mA);
        return ["M", r`Un MOS in saturazione ha $k_n=${n(kn)}\ \text{mA/V}^2$, $V_{ov}=${n(vov)}\ \text{V}$ e $\lambda=${n(lam)}\ \text{V}^{-1}$. Quanto vale $i_D$ con $v_{DS}=${vds}\ \text{V}$?`, m.good, m.bad,
          r`$i_D=k_nV_{ov}^2(1+\lambda v_{DS})=${n(i0)}\cdot(1+${n(lam * vds)})=${n(id)}\ \text{mA}$.`]; },
      () => { const vth = pick([0.5, 0.8, 1, 1.2]), vgs = rnd(1.5, 5, 0.1); const vov = fx(vgs - vth);
        const m = mcx(vov, [vgs, vth, vgs + vth, vov / 2], V);
        return ["F", r`Un MOS ha $V_{TH}=${n(vth)}\ \text{V}$ e lavora con $v_{GS}=${n(vgs)}\ \text{V}$. Qual è la minima $v_{DS}$ perché sia in saturazione?`, m.good, m.bad,
          r`Saturazione per $v_{DS}\ge v_{GS}-V_{TH}=${n(vgs)}-${n(vth)}=${n(vov)}\ \text{V}$.`]; },
      () => { const g = pick([0.5, 1, 2, 4, 5]), rs = pick([1, 2, 2.2, 4.7, 10]); const x = g * rs; const av = x / (1 + x);
        const fmt = (v) => "$" + n(v) + "$";
        const m = mcx(av, [x, 1 / (1 + x), -x, 1 - av / 10], fmt);
        return ["M", r`In un inseguitore di source il MOS ha $g_m=${n(g)}\ \text{mS}$ e $R_S=${n(rs)}\ \text{k}\Omega$ (nessun carico). Quanto vale il guadagno $A_v$?`, m.good, m.bad,
          r`$g_mR_S=${n(x)}$; $A_v=\dfrac{g_mR_S}{1+g_mR_S}=\dfrac{${n(x)}}{${n(1 + x)}}\simeq${n(av)}$: positivo e minore di 1.`]; },
      () => { const g = pick([0.5, 1, 2, 4, 5]), rs = pick([1, 2, 2.2, 4.7, 10]); const x = g * rs; const ro = rs * 1000 / (1 + x);
        const m = mcx(ro, [rs * 1000, rs * 1000 * (1 + x), rs * 1000 + 1000 / g], O);
        return ["M", r`In un inseguitore di source il MOS ha $g_m=${n(g)}\ \text{mS}$ e $R_S=${n(rs)}\ \text{k}\Omega$. Quanto vale la resistenza di uscita?`, m.good, m.bad,
          r`$R_{out}=\dfrac{R_S}{1+g_mR_S}=\dfrac{${n(rs * 1000)}}{${n(1 + x)}}\simeq${n(ro)}\ \Omega$ (circa $1/g_m=${n(1000 / g)}\ \Omega$).`]; },
      () => { const g = pick([1, 2, 4, 5]), rd = pick([2.2, 4.7, 10]), rl = pick([4.7, 10, 22]); const av = -g * par(rd, rl);
        const fmt = (v) => "$" + n(v) + "$";
        const m = mcx(av, [-g * rd, -av, -g * (rd + rl), -g * rl], fmt);
        return ["M", r`Un amplificatore a source comune ha $g_m=${n(g)}\ \text{mS}$, $R_D=${n(rd)}\ \text{k}\Omega$ e carico $R_L=${n(rl)}\ \text{k}\Omega$ ($r_o$ trascurabile). Quanto vale il guadagno a centro banda?`, m.good, m.bad,
          r`$A_v=-g_m(R_D\parallel R_L)=-${n(g)}\cdot${n(par(rd, rl))}\simeq${n(av)}$.`]; },
      () => { const r1 = pick([1000, 1200, 2200, 470, 820]), r2 = pick([680, 330, 1000, 560, 220]); const rin = par(r1, r2);
        const m = mcx(rin, [r1 + r2, r1, r2], kO);
        return ["F", r`Un amplificatore a MOS è polarizzato con il partitore $R_{G1}=${r1}\ \text{k}\Omega$, $R_{G2}=${r2}\ \text{k}\Omega$. Quanto vale la sua resistenza di ingresso?`, m.good, m.bad,
          r`Il gate non assorbe corrente: $R_{in}=R_{G1}\parallel R_{G2}=${n(rin)}\ \text{k}\Omega$.`]; },
      () => { const val = pick([9, 12, 15]), r1 = pick([1000, 1200, 2200]), r2 = pick([330, 470, 680, 1000]); const vg = val * r2 / (r1 + r2);
        const m = mcx(vg, [val * r1 / (r1 + r2), val * r2 / r1, val / 2], V);
        return ["F", r`Il gate di un MOS è polarizzato da un partitore con $R_{G1}=${r1}\ \text{k}\Omega$ (verso $V_{AL}=${val}\ \text{V}$) e $R_{G2}=${r2}\ \text{k}\Omega$ (verso massa). Quanto vale $V_G$?`, m.good, m.bad,
          r`Il partitore lavora a vuoto: $V_G=V_{AL}\dfrac{R_{G2}}{R_{G1}+R_{G2}}=${val}\cdot\dfrac{${r2}}{${r1 + r2}}\simeq${n(vg)}\ \text{V}$.`]; },
      () => { const rin = pick([10, 20, 50, 100]), rg = pick([1, 2, 5, 10]), av = -pick([20, 40, 50, 100]), ro = pick([1, 2, 5]), rl = pick([2, 5, 8, 10]); const g = rin / (rin + rg) * av * rl / (rl + ro);
        const fmt = (v) => "$" + n(v) + "$";
        const m = mcx(g, [av, av * rin / (rin + rg), av * rl / (rl + ro), rg / (rin + rg) * av * ro / (rl + ro)], fmt);
        return ["D", r`Un amplificatore ha $R_{in}=${rin}\ \text{k}\Omega$, $A_v=${av}$, $R_o=${ro}\ \text{k}\Omega$. È pilotato da una sorgente con $R_g=${rg}\ \text{k}\Omega$ ed è chiuso su $R_L=${rl}\ \text{k}\Omega$. Quanto vale $v_o/v_s$?`, m.good, m.bad,
          r`$\dfrac{v_o}{v_s}=\dfrac{${rin}}{${rin + rg}}\cdot(${av})\cdot\dfrac{${rl}}{${rl + ro}}\simeq${n(g)}$.`]; },
      () => { const kn = pick([0.5, 1, 2, 4]), id = pick([0.5, 1, 2]), rd = pick([4.7, 10, 15]); const g = 2 * Math.sqrt(kn * id); const av = -g * rd;
        const fmt = (v) => "$" + n(v) + "$";
        const m = mcx(av, [-Math.sqrt(kn * id) * rd, -2 * kn * id * rd, -av, -id / 0.026 * rd], fmt);
        return ["D", r`Un amplificatore a source comune usa un MOS con $k_n=${n(kn)}\ \text{mA/V}^2$ polarizzato con $I_D=${n(id)}\ \text{mA}$ e $R_D=${n(rd)}\ \text{k}\Omega$ (senza carico, $r_o$ trascurabile). Quanto vale il guadagno a centro banda?`, m.good, m.bad,
          r`$g_m=2\sqrt{k_nI_D}\simeq${n(g)}\ \text{mS}$, quindi $A_v\simeq-g_mR_D\simeq${n(av)}$.`]; },
      () => { const kn = pick([0.5, 1, 2]), vth = pick([0.8, 1, 1.5]), rs = pick([1, 2, 2.2, 4.7]), vg = rnd(2.5, 6, 0.5); const X = vg - vth;
        const a = kn * rs * rs, b = 2 * kn * rs * X + 1, c = kn * X * X; const d = Math.sqrt(b * b - 4 * a * c); const y1 = (b - d) / (2 * a), y2 = (b + d) / (2 * a);
        const m = mcx(y1, [y2, kn * X * X, X / rs], mA);
        return ["D", r`Il gate di un MOS ($k_n=${n(kn)}\ \text{mA/V}^2$, $V_{TH}=${n(vth)}\ \text{V}$) è a $V_G=${n(vg)}\ \text{V}$ e il source va a massa tramite $R_S=${n(rs)}\ \text{k}\Omega$. Supponendo il MOS in saturazione, quanto vale $I_D$?`, m.good, m.bad,
          r`$I_D=k_n(V_G-R_SI_D-V_{TH})^2$ ha due soluzioni, $${n(y1)}\ \text{mA}$ e $${n(y2)}\ \text{mA}$. Con la seconda $V_{GS}=V_G-R_SI_D=${n(vg - rs * y2)}\ \text{V}<V_{TH}$: va scartata. Resta $I_D\simeq${n(y1)}\ \text{mA}$ ($V_{GS}\simeq${n(vg - rs * y1)}\ \text{V}$).`]; },
      () => { const val = pick([9, 12, 15]), rd = pick([1, 2.2, 3.3, 4.7]), rs = pick([1, 2.2, 4.7]), id = pick([0.5, 0.8, 1, 1.2]); const vds = val - (rd + rs) * id;
        const m = mcx(vds, [val - rd * id, val - rs * id, val - (rd + rs) * id / 2, (rd + rs) * id], V);
        return ["F", r`In uno stadio a MOS con $V_{AL}=${val}\ \text{V}$, $R_D=${n(rd)}\ \text{k}\Omega$ e $R_S=${n(rs)}\ \text{k}\Omega$ scorre $I_D=${n(id)}\ \text{mA}$. Quanto vale $V_{DS}$?`, m.good, m.bad,
          r`La stessa corrente attraversa $R_D$, il MOS e $R_S$: $V_{DS}=V_{AL}-(R_D+R_S)I_D=${val}-${n(rd + rs)}\cdot${n(id)}=${n(vds)}\ \text{V}$.`]; },
      () => { const id = pick([0.5, 1, 2]), vov = pick([0.2, 0.26, 0.3, 0.4, 0.52]); const rat = vov / 0.052;
        const fmt = (v) => "$" + n(v) + "$";
        const m = mcx(rat, [vov / 0.026, 0.052 / vov, 2 * vov / 0.026, rat * 4], fmt);
        return ["D", r`Un BJT e un MOS sono polarizzati con la stessa corrente $I=${n(id)}\ \text{mA}$; il MOS ha $V_{ov}=${n(vov)}\ \text{V}$. Quanto vale il rapporto $g_{m,BJT}/g_{m,MOS}$ (con $V_T=26\ \text{mV}$)?`, m.good, m.bad,
          r`$g_{m,BJT}=I/V_T$, $g_{m,MOS}=2I/V_{ov}$: il rapporto è $V_{ov}/(2V_T)=${n(vov)}/0{,}052\simeq${n(rat)}$, indipendente da $I$.`]; },
      () => { const g = pick([1, 2, 4]), rs = pick([2.2, 4.7, 10]), rl = pick([2.2, 4.7, 10]); const rp = par(rs, rl); const av = g * rp / (1 + g * rp); const av0 = g * rs / (1 + g * rs);
        const fmt = (v) => "$" + n(v) + "$";
        const m = mcx(av, [av0, g * (rs + rl) / (1 + g * (rs + rl)), g * rp, 1 / (1 + g * rp)], fmt);
        return ["D", r`Un inseguitore di source ha $g_m=${n(g)}\ \text{mS}$ e $R_S=${n(rs)}\ \text{k}\Omega$; all'uscita si collega tramite $C_o$ un carico $R_L=${n(rl)}\ \text{k}\Omega$. Quanto vale il guadagno a centro banda?`, m.good, m.bad,
          r`Per il segnale $R_L$ è in parallelo a $R_S$: $R_S\parallel R_L=${n(rp)}\ \text{k}\Omega$, $A_v=\dfrac{g_m(R_S\parallel R_L)}{1+g_m(R_S\parallel R_L)}\simeq${n(av)}$ (a vuoto sarebbe $${n(av0)}$).`]; },
      () => { const id = pick([0.5, 1, 2, 4]), g = pick([1, 2, 4, 5, 8]); const vov = 2 * id / g;
        const m = mcx(vov, [id / g, g / (2 * id), 2 * g / id, vov * 2], V);
        return ["M", r`Un MOS in saturazione con $I_D=${n(id)}\ \text{mA}$ ha $g_m=${n(g)}\ \text{mS}$. Quanto vale la sua tensione di overdrive?`, m.good, m.bad,
          r`Da $g_m=2I_D/V_{ov}$: $V_{ov}=2I_D/g_m=2\cdot${n(id)}/${n(g)}=${n(vov)}\ \text{V}$.`]; },
    ];
  })()
});
