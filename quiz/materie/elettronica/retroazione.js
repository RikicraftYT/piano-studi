registerTopic("retroazione", {
  name: "Amplificatori e retroazione",
  blurb: "Cap. 8 · Equivalenti di Norton e Thevenin, guadagno con sorgente e carico, i quattro amplificatori ideali, principio della retroazione ($A$, $\beta$, $T$, $A_f$), sensibilità, le quattro configurazioni e le resistenze di ingresso e di uscita",
  questions: (() => {
    const n = G.n, u = G.u, int = G.int, pick = G.pick, rnd = G.rnd;
    const mcx = (c, cands, fmt) => G.mc(c, cands.concat(Number.isInteger(c) && Math.abs(c) <= 40 ? [c + 1, c - 1, c + 2, c * 2, c + 3] : [c * 2, c / 2, c * 3, c / 3, c * 1.5, c * 10]), fmt);
    const F = (unit) => (x) => "$" + u(x, unit) + "$";
    const V = F(r`\text{V}`), mV = F(r`\text{mV}`), kO = F(r`\text{k}\Omega`), O = F(r`\Omega`), MO = F(r`\text{M}\Omega`), pc = F(r`\%`);
    const num = (x) => "$" + n(x) + "$";
    const num4 = (x) => "$" + n(x, 4) + "$";
    return [
      /* ---------- descrivere un amplificatore ---------- */
      ["F", r`Guardando un amplificatore come una "scatola nera" che lavora in modo lineare, come si scrive in generale la sua uscita?`,
        r`$x_o(t)=A\,x_{in}(t)+x_{off}$: una copia ingrandita (e magari spostata) dell'ingresso`, [r`$x_o(t)=x_{in}(t)/A$: una copia ridotta dell'ingresso`, r`$x_o(t)=A\,x_{in}^2(t)$`, r`$x_o(t)=A+x_{in}(t)$`],
        r`$A$ è l'amplificazione, $x_{off}$ l'offset di uscita.`],
      ["M", r`Nell'equivalente di Norton completo dell'amplificatore (Fig. 8.1), che cosa rappresentano $G_{m21}$ e $G_{m12}$?`,
        r`la transconduttanza diretta, che porta il segnale dall'ingresso all'uscita, e quella inversa, che lo riporta indietro`, [r`le ammettenze di ingresso e di uscita`, r`il guadagno di tensione e quello di corrente`, r`le resistenze di sorgente e di carico`],
        r`Il modello ha un'ammettenza all'ingresso ($Y_{11}$), una all'uscita ($Y_{22}$) e due generatori pilotati, uno in avanti ($G_{m21}$) e uno all'indietro ($G_{m12}$).`],
      ["M", r`Perché nell'equivalente di Norton di un amplificatore reale si pone $G_{m12}=0$?`,
        r`perché in un amplificatore vero il segnale va solo in avanti, dall'ingresso all'uscita`, [r`perché l'uscita è sempre cortocircuitata`, r`perché la resistenza di ingresso è infinita`, r`perché il guadagno è molto grande`],
        r`Senza trasmissione all'indietro resta il modello semplificato con $R_{in}$, $R_{out}$ e $G_m$.`],
      ["F", r`Da quali tre numeri è descritto l'equivalente di Norton semplificato di un amplificatore?`,
        r`resistenza di ingresso $R_{in}=1/Y_{11}$, resistenza di uscita $R_{out}=1/Y_{22}$ e transconduttanza $G_m=G_{m21}$`, [r`guadagno, banda e offset`, r`$\beta$, $T$ e $A_f$`, r`$R_g$, $R_L$ e $A_v$`],
        r`È la Fig. 8.2: $R_{in}$ all'ingresso, un generatore $G_mv_{in}$ con $R_{out}$ in parallelo all'uscita.`],
      ["M", r`Che legame c'è tra l'equivalente di Norton ($G_m$, $R_{out}$) e quello di Thevenin ($A_v$, $R_{out}$) di un amplificatore?`,
        r`$A_v=G_mR_{out}$, il guadagno a vuoto`, [r`$A_v=G_m/R_{out}$`, r`$A_v=R_{out}/G_m$`, r`$A_v=G_m+1/R_{out}$`],
        r`Trasformazione Norton-Thevenin: il generatore di corrente $G_mv_{in}$ con $R_{out}$ in parallelo equivale a un generatore di tensione $G_mR_{out}v_{in}$ con $R_{out}$ in serie.`],
      ["F", r`Che cosa si intende per guadagno a vuoto $A_v$ di un amplificatore?`,
        r`il guadagno che si misura senza nessun carico collegato all'uscita`, [r`il guadagno con l'uscita in cortocircuito`, r`il guadagno quando l'ingresso è spento`, r`il guadagno con il carico nominale`],
        r`Senza carico in $R_{out}$ non passa corrente e $v_o=A_vv_{in}$.`],
      ["F", r`Collegando a un amplificatore una sorgente reale ($v_g$, $R_g$) e un carico $R_L$, che cosa si forma?`,
        r`due partitori: uno all'ingresso tra $R_g$ e $R_{in}$, uno all'uscita tra $R_{out}$ e $R_L$`, [r`un solo partitore tra $R_g$ e $R_L$`, r`un anello di retroazione tra uscita e ingresso`, r`un filtro passa-basso tra $R_{in}$ e $R_{out}$`],
        r`Solo una parte di $v_g$ arriva all'amplificatore e solo una parte di $A_vv_{in}$ arriva al carico.`],
      ["M", r`Qual è il problema del guadagno effettivo $v_o/v_g$ di un amplificatore con sorgente e carico reali?`,
        r`dipende da $R_g$ e $R_L$, che chi progetta l'amplificatore spesso non conosce`, [r`è sempre maggiore del guadagno a vuoto`, r`dipende solo da $A_v$`, r`è sempre negativo`],
        r`$\dfrac{v_o}{v_g}=\dfrac{R_{in}}{R_g+R_{in}}A_v\dfrac{R_L}{R_L+R_{out}}$: cambiando sorgente o carico cambia il guadagno.`],
      ["M", r`Quale espressione dà il guadagno di un amplificatore di tensione pilotato da una sorgente con resistenza $R_g$ e chiuso su $R_L$?`,
        r`$\dfrac{v_o}{v_g}=\dfrac{R_{in}}{R_g+R_{in}}\cdot A_v\cdot\dfrac{R_L}{R_L+R_{out}}$`, [r`$\dfrac{v_o}{v_g}=\dfrac{R_g}{R_g+R_{in}}\cdot A_v\cdot\dfrac{R_{out}}{R_L+R_{out}}$`, r`$\dfrac{v_o}{v_g}=A_v\dfrac{R_L}{R_g}$`, r`$\dfrac{v_o}{v_g}=\dfrac{A_v}{1+A_v}$`],
        r`È la (8.1): prodotto dei due partitori per il guadagno a vuoto.`],

      /* ---------- amplificatori ideali ---------- */
      ["F", r`Quali resistenze ideali ha un amplificatore di tensione?`,
        r`$R_{in}=\infty$ e $R_{out}=0$`, [r`$R_{in}=0$ e $R_{out}=\infty$`, r`$R_{in}=0$ e $R_{out}=0$`, r`$R_{in}=\infty$ e $R_{out}=\infty$`],
        r`Deve leggere una tensione senza assorbire corrente e fornire una tensione indipendente dal carico.`],
      ["F", r`Quali resistenze ideali ha un amplificatore di transresistenza ($v_o=R_mi_{in}$)?`,
        r`$R_{in}=0$ e $R_{out}=0$`, [r`$R_{in}=\infty$ e $R_{out}=0$`, r`$R_{in}=0$ e $R_{out}=\infty$`, r`$R_{in}=\infty$ e $R_{out}=\infty$`],
        r`Legge una corrente (resistenza nulla, come un amperometro) e fornisce una tensione (resistenza nulla, come un generatore di tensione).`],
      ["F", r`Quali resistenze ideali ha un amplificatore di corrente ($i_o=A_ii_{in}$)?`,
        r`$R_{in}=0$ e $R_{out}=\infty$`, [r`$R_{in}=\infty$ e $R_{out}=0$`, r`$R_{in}=0$ e $R_{out}=0$`, r`$R_{in}=\infty$ e $R_{out}=\infty$`],
        r`Legge una corrente (resistenza nulla) e fornisce una corrente (resistenza infinita, come un generatore di corrente ideale).`],
      ["F", r`Quali resistenze ideali ha un amplificatore di transconduttanza ($i_o=G_mv_{in}$)?`,
        r`$R_{in}=\infty$ e $R_{out}=\infty$`, [r`$R_{in}=0$ e $R_{out}=0$`, r`$R_{in}=\infty$ e $R_{out}=0$`, r`$R_{in}=0$ e $R_{out}=\infty$`],
        r`Legge una tensione (resistenza infinita) e fornisce una corrente (resistenza infinita).`],
      ["M", r`Che resistenza deve avere, idealmente, una porta che deve leggere una tensione?`,
        r`infinita, come un voltmetro: non deve assorbire corrente`, [r`nulla, come un amperometro`, r`uguale alla resistenza della sorgente`, r`nulla, come un generatore di tensione ideale`],
        r`Se la porta assorbisse corrente, una parte della tensione cadrebbe sulla resistenza della sorgente.`],
      ["M", r`Che resistenza deve avere, idealmente, una porta che deve leggere una corrente?`,
        r`nulla, come un amperometro: non deve far cadere tensione`, [r`infinita, come un voltmetro`, r`infinita, come un generatore di corrente ideale`, r`uguale alla resistenza di carico`],
        r`Con resistenza nulla tutta la corrente della sorgente entra nella porta.`],
      ["M", r`Che resistenza deve avere, idealmente, una porta che deve fornire una tensione?`,
        r`nulla, come un generatore di tensione ideale: la tensione resta fissa qualunque sia il carico`, [r`infinita, come un generatore di corrente ideale`, r`infinita, come un voltmetro`, r`uguale alla resistenza di carico, per il massimo trasferimento`],
        r`Una resistenza di uscita nulla non forma partitore con il carico.`],
      ["M", r`Che resistenza deve avere, idealmente, una porta che deve fornire una corrente?`,
        r`infinita, come un generatore di corrente ideale: la corrente resta fissa qualunque sia il carico`, [r`nulla, come un generatore di tensione ideale`, r`nulla, come un amperometro`, r`uguale alla resistenza della sorgente`],
        r`In parallelo a un generatore di corrente, una resistenza finita "ruberebbe" parte della corrente al carico.`],
      ["M", r`Perché esistono esattamente quattro tipi di amplificatore ideale?`,
        r`perché ingresso e uscita possono essere ciascuno una tensione o una corrente`, [r`perché le configurazioni di retroazione sono quattro`, r`perché ci sono quattro tipi di transistore`, r`perché i segni del guadagno possono essere quattro`],
        r`Tensione-tensione, corrente-tensione (transresistenza), corrente-corrente, tensione-corrente (transconduttanza).`],
      ["M", r`In quali unità si misurano il coefficiente $R_m$ di un amplificatore di transresistenza e il coefficiente $G_m$ di uno di transconduttanza?`,
        r`$R_m$ in ohm, $G_m$ in siemens`, [r`entrambi adimensionali`, r`$R_m$ in siemens, $G_m$ in ohm`, r`entrambi in volt`],
        r`$R_m=v_o/i_{in}$ (tensione su corrente), $G_m=i_o/v_{in}$ (corrente su tensione).`],

      /* ---------- principio ---------- */
      ["F", r`Quali sono i due problemi di un amplificatore reale che la retroazione negativa risolve?`,
        r`il guadagno impreciso (dipende da temperatura, parametri dei transistori…) e resistenze di ingresso e di uscita non ideali`, [r`il consumo eccessivo e il rumore termico`, r`la banda troppo larga e il guadagno troppo basso`, r`l'offset e la tensione di alimentazione`],
        r`La retroazione negativa (o controreazione) rende il guadagno preciso e spinge le resistenze verso i valori ideali.`],
      ["F", r`Quali sono i tre passi della retroazione?`,
        r`si misura l'uscita, se ne prende una frazione fissa $\beta x_o$ e la si confronta con l'ingresso: l'amplificatore è pilotato dalla differenza`, [r`si amplifica l'ingresso, lo si filtra e lo si somma all'uscita`, r`si misura l'ingresso, lo si moltiplica per $\beta$ e lo si manda all'uscita`, r`si misura l'uscita, la si amplifica di nuovo e la si somma all'ingresso`],
        r`L'amplificatore non è pilotato dall'ingresso, ma dall'errore $\varepsilon=x_{in}-x_f$.`],
      ["F", r`Che cos'è la retroazione negativa, detta anche controreazione?`,
        r`il confronto tra l'ingresso e una frazione dell'uscita, usato per stabilizzare il guadagno e controllare le resistenze`, [r`il collegamento dell'uscita direttamente a massa`, r`l'aumento del guadagno sommando l'uscita all'ingresso`, r`l'eliminazione dell'alimentazione negativa`],
        r`È la definizione del glossario: si sottrae all'ingresso una parte dell'uscita.`],
      ["M", r`Dalle relazioni $\varepsilon=x_{in}-x_f$, $x_o=A\varepsilon$, $x_f=\beta x_o$, quanto vale il guadagno ad anello chiuso?`,
        r`$A_f=\dfrac{A}{1+\beta A}$`, [r`$A_f=\dfrac{A}{1-\beta A}$`, r`$A_f=\beta A$`, r`$A_f=\dfrac{1+\beta A}{A}$`],
        r`$x_o=A(x_{in}-\beta x_o)$, quindi $x_o(1+\beta A)=Ax_{in}$.`],
      ["F", r`Che cos'è il guadagno d'anello $T$?`,
        r`$T=\beta A$: quanto viene amplificato un segnale che fa un giro completo dell'anello (attraverso $A$ e poi $\beta$)`, [r`$T=A/\beta$: il guadagno ad anello chiuso`, r`$T=1+A$: il guadagno a vuoto aumentato di uno`, r`$T=A_f/A$: la riduzione di guadagno`],
        r`Compare al denominatore: $A_f=A/(1+T)$.`],
      ["M", r`Che cosa succede al guadagno ad anello chiuso se $|T|\gg1$?`,
        r`$A_f\simeq1/\beta$: non dipende più da $A$, ma solo dalla rete di retroazione`, [r`$A_f\simeq A$: la retroazione non ha effetto`, r`$A_f\simeq\beta$`, r`$A_f$ diventa infinito`],
        r`Nel denominatore $1+\beta A$ l'1 è trascurabile: $A_f\simeq A/(\beta A)=1/\beta$.`],
      ["M", r`Perché è vantaggioso che, con $|T|\gg1$, il guadagno valga circa $1/\beta$?`,
        r`perché $\beta$ si realizza con pochi resistori precisi e stabili: all'amplificatore di base si chiede solo un guadagno grande, non preciso`, [r`perché $\beta$ è sempre maggiore di $A$`, r`perché così il guadagno diventa infinito`, r`perché così non serve più l'alimentazione`],
        r`Il guadagno lo fissa la rete passiva; le imprecisioni di $A$ quasi non contano.`],
      ["M", r`Quanto vale l'errore $\varepsilon$ in un amplificatore retroazionato, e che cosa significa per $x_f$?`,
        r`$\varepsilon=x_{in}/(1+T)$: con $T$ grande è minuscolo, quindi $x_f$ è quasi uguale all'ingresso`, [r`$\varepsilon=x_{in}(1+T)$: con $T$ grande è enorme`, r`$\varepsilon=x_{in}$, sempre`, r`$\varepsilon=\beta x_{in}$`],
        r`$\varepsilon=x_{in}-\beta x_o=x_{in}\left(1-\dfrac{\beta A}{1+\beta A}\right)$. Negli op-amp diventerà il "cortocircuito virtuale".`],
      ["M", r`Come si definisce la sensibilità $S_A^{A_f}$ del guadagno ad anello chiuso rispetto ad $A$?`,
        r`come il rapporto tra la variazione percentuale di $A_f$ e quella di $A$: $\dfrac{\Delta A_f/A_f}{\Delta A/A}$`, [r`come la differenza $A-A_f$`, r`come il rapporto $A_f/A$`, r`come la derivata di $A$ rispetto a $\beta$`],
        r`Risponde alla domanda: "se $A$ cambia dell'1%, di quanto per cento cambia $A_f$?".`],
      ["M", r`Quanto vale la sensibilità di $A_f$ alle variazioni di $A$?`,
        r`$S_A^{A_f}=\dfrac{1}{1+T}$`, [r`$S_A^{A_f}=1+T$`, r`$S_A^{A_f}=T$`, r`$S_A^{A_f}=\beta$`],
        r`La retroazione riduce le variazioni percentuali del guadagno di un fattore $1+T$.`],
      ["D", r`Derivando $A_f=A/(1+\beta A)$ rispetto ad $A$, che cosa si ottiene?`,
        r`$\dfrac{\partial A_f}{\partial A}=\dfrac{1}{(1+\beta A)^2}$`, [r`$\dfrac{\partial A_f}{\partial A}=\dfrac{1}{1+\beta A}$`, r`$\dfrac{\partial A_f}{\partial A}=\dfrac{\beta}{(1+\beta A)^2}$`, r`$\dfrac{\partial A_f}{\partial A}=-\dfrac{\beta A}{(1+\beta A)^2}$`],
        r`Moltiplicando per $A/A_f=1+\beta A$ si ottiene la sensibilità $1/(1+T)$.`],
      ["D", r`Un amplificatore con $A=10^5$ è retroazionato con $\beta=0{,}01$. Se $A$ si dimezza, di quanto cambia $A_f$ (Esempio 8.1)?`,
        r`da circa $99{,}9$ a circa $99{,}8$: una variazione di circa lo $0{,}1\%$`, [r`da $100$ a $50$: si dimezza anche $A_f$`, r`da circa $99{,}9$ a circa $49{,}9$`, r`non cambia affatto: resta esattamente $100$`],
        r`$T=10^3$: $A_f=10^5/1001\simeq99{,}9$; con $A=5\cdot10^4$, $T=500$ e $A_f=5\cdot10^4/501\simeq99{,}8$. Il $-50\%$ di $A$ diventa circa $-0{,}1\%$ di $A_f$.`],
      ["M", r`Qual è lo "scambio" tipico della retroazione negativa?`,
        r`si rinuncia a gran parte del guadagno per ottenere un guadagno preciso e resistenze quasi ideali`, [r`si rinuncia alla precisione per ottenere più guadagno`, r`si rinuncia alla banda per ridurre il consumo`, r`si aumenta il guadagno a scapito delle resistenze`],
        r`Nell'Esempio 8.2 il guadagno passa da $10^4$ a $10$, ma diventa preciso e le resistenze migliorano di un fattore $1001$.`],
      ["F", r`Il libro paragona la retroazione alla guida di un'auto al centro della corsia. Perché?`,
        r`perché si misura dove si è, lo si confronta con dove si vorrebbe essere e si corregge in base alla differenza, anche se lo sterzo è un po' duro o leggero`, [r`perché si guida sempre alla massima velocità`, r`perché si guarda solo la strada davanti senza correggere`, r`perché lo sterzo deve essere perfettamente tarato`],
        r`Il risultato non dipende dalla precisione dello "sterzo" ($A$), ma dalla correzione continua dell'errore.`],
      ["M", r`Con $|T|\gg1$, che cosa succede ad $A_f$ se il guadagno $A$ dell'amplificatore di base raddoppia?`,
        r`resta praticamente uguale, perché $A_f\simeq1/\beta$`, [r`raddoppia anche lui`, r`si dimezza`, r`quadruplica`],
        r`Con $T=10^4$, anche un raddoppio di $A$ cambierebbe $A_f$ solo dello $0{,}01\%$ (Esempio 8.1).`],

      /* ---------- quattro configurazioni ---------- */
      ["F", r`Come è collegata all'uscita la rete $\beta$ quando misura la tensione di uscita?`,
        r`in parallelo all'uscita, come un voltmetro`, [r`in serie all'uscita, come un amperometro`, r`in serie all'ingresso`, r`in parallelo all'ingresso`],
        r`Per leggere una tensione ci si collega ai due morsetti di uscita.`],
      ["F", r`Come è collegata all'uscita la rete $\beta$ quando misura la corrente di uscita?`,
        r`in serie all'uscita, come un amperometro`, [r`in parallelo all'uscita, come un voltmetro`, r`in parallelo all'ingresso`, r`a massa, senza collegamenti all'uscita`],
        r`Per leggere una corrente bisogna esserne attraversati.`],
      ["F", r`Come si realizza il confronto di tensione all'ingresso?`,
        r`la rete $\beta$ produce una tensione $v_f$ in serie all'ingresso: l'amplificatore vede $v_\varepsilon=v_g-v_f$`, [r`la rete $\beta$ preleva una corrente in parallelo all'ingresso`, r`si collega l'uscita direttamente all'ingresso`, r`si mette un voltmetro tra ingresso e uscita`],
        r`Confronto di tensione = collegamento in serie all'ingresso.`],
      ["F", r`Come si realizza il confronto di corrente all'ingresso?`,
        r`la rete $\beta$ preleva una corrente $i_f$ in parallelo all'ingresso: all'amplificatore arriva $i_\varepsilon=i_g-i_f$`, [r`la rete $\beta$ produce una tensione in serie all'ingresso`, r`si mette un amperometro in serie all'uscita`, r`si cortocircuita l'ingresso`],
        r`Confronto di corrente = collegamento in parallelo all'ingresso.`],
      ["M", r`Come cambia la resistenza di ingresso con il confronto di tensione (serie)?`,
        r`aumenta: $R_{in,f}=R_{in}(1+T)$`, [r`diminuisce: $R_{in,f}=R_{in}/(1+T)$`, r`non cambia`, r`diventa $R_{in}\cdot\beta$`],
        r`$v_g=(1+\beta A)v_\varepsilon$ e $i_g=v_\varepsilon/R_{in}$: la sorgente vede passare poca corrente, cioè una resistenza grande.`],
      ["M", r`Come cambia la resistenza di ingresso con il confronto di corrente (parallelo)?`,
        r`diminuisce: $R_{in,f}=R_{in}/(1+T)$`, [r`aumenta: $R_{in,f}=R_{in}(1+T)$`, r`non cambia`, r`diventa infinita`],
        r`$i_g=(1+\beta A)i_\varepsilon$ e $v_{in}=R_{in}i_\varepsilon$: la tensione all'ingresso è piccola, quindi la resistenza vista è piccola.`],
      ["M", r`Come cambia la resistenza di uscita con la misura di tensione (parallelo)?`,
        r`diminuisce: $R_{out,f}=R_{out}/(1+T)$`, [r`aumenta: $R_{out,f}=R_{out}(1+T)$`, r`non cambia`, r`diventa $R_{out}\beta$`],
        r`Se qualcuno prova a cambiare la tensione di uscita, l'amplificatore se ne accorge e la riporta indietro: l'uscita diventa un generatore di tensione "rigido".`],
      ["M", r`Come cambia la resistenza di uscita con la misura di corrente (serie)?`,
        r`aumenta: $R_{out,f}=R_{out}(1+T)$`, [r`diminuisce: $R_{out,f}=R_{out}/(1+T)$`, r`non cambia`, r`si annulla`],
        r`L'amplificatore si oppone a ogni variazione della corrente di uscita: l'uscita si comporta come un generatore di corrente "rigido".`],
      ["M", r`Quale configurazione di retroazione è adatta a un amplificatore di tensione?`,
        r`misura di tensione (parallelo) e confronto di tensione (serie): $R_{in}$ aumenta e $R_{out}$ diminuisce`, [r`misura di corrente e confronto di corrente`, r`misura di tensione e confronto di corrente`, r`misura di corrente e confronto di tensione`],
        r`Servono $R_{in}$ alta (legge una tensione) e $R_{out}$ bassa (fornisce una tensione).`],
      ["M", r`Quale configurazione di retroazione è adatta a un amplificatore di transresistenza?`,
        r`misura di tensione (parallelo) e confronto di corrente (parallelo): $R_{in}$ e $R_{out}$ diminuiscono`, [r`misura di tensione e confronto di tensione`, r`misura di corrente e confronto di corrente`, r`misura di corrente e confronto di tensione`],
        r`Legge una corrente ($R_{in}$ bassa) e fornisce una tensione ($R_{out}$ bassa).`],
      ["M", r`Quale configurazione di retroazione è adatta a un amplificatore di corrente?`,
        r`misura di corrente (serie) e confronto di corrente (parallelo): $R_{in}$ diminuisce e $R_{out}$ aumenta`, [r`misura di tensione e confronto di tensione`, r`misura di tensione e confronto di corrente`, r`misura di corrente e confronto di tensione`],
        r`Legge una corrente ($R_{in}$ bassa) e fornisce una corrente ($R_{out}$ alta).`],
      ["M", r`Quale configurazione di retroazione è adatta a un amplificatore di transconduttanza?`,
        r`misura di corrente (serie) e confronto di tensione (serie): $R_{in}$ e $R_{out}$ aumentano`, [r`misura di tensione e confronto di tensione`, r`misura di tensione e confronto di corrente`, r`misura di corrente e confronto di corrente`],
        r`Legge una tensione ($R_{in}$ alta) e fornisce una corrente ($R_{out}$ alta).`],
      ["M", r`Qual è la regola pratica per l'effetto della retroazione sulle resistenze?`,
        r`collegamento in serie: la resistenza si moltiplica per $1+T$; in parallelo: si divide per $1+T$`, [r`collegamento in serie: si divide per $1+T$; in parallelo: si moltiplica per $1+T$`, r`le resistenze si moltiplicano sempre per $\beta$`, r`le resistenze non cambiano: cambia solo il guadagno`],
        r`In ogni caso la retroazione spinge le resistenze verso i valori ideali dell'amplificatore che si vuole costruire.`],
      ["D", r`Perché, intuitivamente, il confronto di tensione aumenta la resistenza vista dalla sorgente?`,
        r`perché la corrente che entra è dovuta solo a $v_\varepsilon$, molto più piccola di $v_g$: la sorgente vede passare poca corrente`, [r`perché la rete $\beta$ aggiunge in serie una resistenza molto grande`, r`perché l'amplificatore assorbe tutta la corrente della sorgente`, r`perché la tensione di uscita si somma a quella della sorgente`],
        r`Con $v_\varepsilon=v_g/(1+T)$, $i_g=v_\varepsilon/R_{in}$ e quindi $R_{in,f}=R_{in}(1+T)$.`],
      ["D", r`Perché, intuitivamente, il confronto di corrente riduce la resistenza vista dalla sorgente?`,
        r`perché all'amplificatore arriva solo $i_\varepsilon$, molto più piccola di $i_g$: la tensione all'ingresso è piccola pur passando la corrente $i_g$`, [r`perché la rete $\beta$ cortocircuita l'ingresso`, r`perché la corrente di uscita si sottrae a quella di ingresso`, r`perché l'amplificatore non assorbe corrente`],
        r`$v_{in}=R_{in}i_\varepsilon=R_{in}i_g/(1+T)$.`],
      ["D", r`Come si calcola la resistenza di uscita di un amplificatore retroazionato?`,
        r`si spegne l'ingresso ($x_{in}=0$), si collega all'uscita un generatore di prova e si calcola il rapporto tra la sua tensione e la sua corrente, tenendo conto della reazione dell'amplificatore`, [r`si stacca la rete $\beta$ e si misura $R_{out}$ dell'amplificatore di base`, r`si cortocircuita l'uscita e si misura la corrente con l'ingresso acceso`, r`si moltiplica sempre $R_{out}$ per $\beta$`],
        r`Con misura di tensione, $\varepsilon=-\beta v_t$ e $i_t=(1+\beta A)v_t/R_{out}$: $R_{out,f}=R_{out}/(1+T)$.`],
      ["D", r`Che cosa succederebbe se, per un amplificatore di tensione, la retroazione misurasse la corrente di uscita invece della tensione?`,
        r`la resistenza di uscita aumenterebbe di un fattore $1+T$, allontanandosi dal valore ideale nullo`, [r`la resistenza di uscita diminuirebbe ancora di più`, r`la resistenza di ingresso diventerebbe nulla`, r`non cambierebbe nulla: conta solo il confronto all'ingresso`],
        r`La misura di corrente rende l'uscita un generatore di corrente rigido: adatta agli amplificatori di corrente e di transconduttanza, non a quelli di tensione.`],
      ["D", r`Amplificatore di base con $A=10^4$, $R_{in}=10\ \text{k}\Omega$, $R_{out}=1\ \text{k}\Omega$, retroazionato misurando la tensione e confrontando la tensione con $\beta=0{,}1$. Che cosa si ottiene (Esempio 8.2)?`,
        r`$A_f\simeq10$, $R_{in,f}\simeq10\ \text{M}\Omega$, $R_{out,f}\simeq1\ \Omega$`, [r`$A_f\simeq10^3$, $R_{in,f}\simeq10\ \Omega$, $R_{out,f}\simeq1\ \text{M}\Omega$`, r`$A_f\simeq10$, $R_{in,f}\simeq10\ \Omega$, $R_{out,f}\simeq1\ \text{M}\Omega$`, r`$A_f\simeq0{,}1$, $R_{in,f}\simeq10\ \text{k}\Omega$, $R_{out,f}\simeq1\ \text{k}\Omega$`],
        r`$T=10^3$: $A_f\simeq1/\beta=10$; $R_{in,f}=10^4\cdot1001\simeq10\ \text{M}\Omega$; $R_{out,f}=1000/1001\simeq1\ \Omega$.`],
      ["M", r`Nel confronto di tensione, che relazione lega la tensione della sorgente $v_g$ all'errore $v_\varepsilon$?`,
        r`$v_g=v_\varepsilon+v_f=(1+\beta A)v_\varepsilon$`, [r`$v_g=v_\varepsilon-v_f=(1-\beta A)v_\varepsilon$`, r`$v_g=\beta Av_\varepsilon$`, r`$v_g=v_\varepsilon/(1+\beta A)$`],
        r`$v_f=\beta x_o=\beta Av_\varepsilon$; da qui $R_{in,f}=R_{in}(1+T)$.`],
      ["D", r`Esercizio 8.4: per l'amplificatore di transresistenza, perché si usa la misura di tensione con il confronto di corrente?`,
        r`perché deve leggere una corrente (bassa $R_{in}$, ottenuta col parallelo all'ingresso) e fornire una tensione (bassa $R_{out}$, ottenuta col parallelo all'uscita)`, [r`perché deve leggere una tensione e fornire una corrente`, r`perché così entrambe le resistenze aumentano`, r`perché è l'unica configurazione che dà $A_f\simeq1/\beta$`],
        r`Tutte e quattro le configurazioni danno $A_f\simeq1/\beta$; la scelta dipende dalle resistenze che servono.`],
      ["F", r`Come si chiama $A_f=x_o/x_{in}$ di un amplificatore retroazionato?`,
        r`guadagno ad anello chiuso`, [r`guadagno d'anello`, r`guadagno a vuoto`, r`fattore di retroazione`],
        r`Il guadagno d'anello è $T=\beta A$; il fattore di retroazione è $\beta$; il guadagno ad anello chiuso è $A_f=A/(1+T)$.`],

      ["D", r`Si vuole $A_f=20$ con un errore rispetto a $1/\beta$ minore dello $0{,}1\%$ (Esercizio 8.2). Quanto deve valere almeno $A$?`,
        r`circa $2\cdot10^4$`, [r`circa $999$`, r`circa $200$`, r`circa $2\cdot10^6$`],
        r`$A_f=\dfrac{1}{\beta}\dfrac{T}{1+T}$: errore $1/(1+T)<10^{-3}$, quindi $T>999$. Con $\beta=1/20$: $A=T/\beta>999\cdot20\simeq2\cdot10^4$.`],
      ["D", r`Il guadagno $A$ varia del $\pm30\%$ con la temperatura. Quale guadagno d'anello serve perché $A_f$ vari meno dello $0{,}05\%$ (Esercizio 8.3)?`,
        r`$T>599$`, [r`$T>60$`, r`$T>6000$`, r`$T>0{,}6$`],
        r`$0{,}30/(1+T)<0{,}0005$, quindi $1+T>600$.`],
      ["D", r`Un amplificatore con $R_{in}=5\ \text{k}\Omega$, $A_v=200$, $R_{out}=500\ \Omega$ è pilotato da una sorgente con $R_g=5\ \text{k}\Omega$ e chiuso su $R_L=500\ \Omega$ (Esercizio 8.1). Quanto vale $v_o/v_g$?`,
        r`$50$: il guadagno si è ridotto di un fattore 4`, [r`$100$: si è ridotto di un fattore 2`, r`$200$: non cambia`, r`$25$: si è ridotto di un fattore 8`],
        r`Entrambi i partitori valgono $0{,}5$: $v_o/v_g=0{,}5\cdot200\cdot0{,}5=50$.`],
      ["M", r`Con $T$ molto grande il segnale riportato indietro $x_f$ è quasi uguale all'ingresso. Come si chiamerà questa proprietà negli amplificatori operazionali?`,
        r`cortocircuito virtuale`, [r`massa reale`, r`reiezione del modo comune`, r`slew rate`],
        r`L'errore $\varepsilon=x_{in}/(1+T)$ è minuscolo: i due ingressi dell'op-amp si portano alla stessa tensione.`],
      ["M", r`In un amplificatore retroazionato, da che cosa è pilotato l'amplificatore di base $A$?`,
        r`dall'errore $\varepsilon=x_{in}-x_f$, non direttamente dall'ingresso`, [r`direttamente da $x_{in}$`, r`dall'uscita $x_o$`, r`dalla somma $x_{in}+x_f$`],
        r`È il nodo di confronto della Fig. 8.9: $x_o=A\varepsilon$.`],
      ["D", r`Con $|T|\gg1$, che cosa succede ad $A_f$ se si raddoppia $\beta$ lasciando invariato $A$?`,
        r`si dimezza circa, perché $A_f\simeq1/\beta$`, [r`raddoppia`, r`resta invariato, perché dipende solo da $A$`, r`si riduce di un fattore $1+T$`],
        r`Il guadagno ad anello chiuso lo fissa la rete di retroazione: $A_f\simeq1/\beta$.`],
      ["D", r`Con la misura di tensione all'uscita, ingresso spento e generatore di prova $v_t$, perché $R_{out,f}=R_{out}/(1+T)$?`,
        r`perché $\varepsilon=-\beta v_t$, il generatore interno vale $-\beta Av_t$ e la corrente in $R_{out}$ diventa $i_t=(1+\beta A)v_t/R_{out}$`, [r`perché la rete $\beta$ è in serie a $R_{out}$ e la moltiplica`, r`perché con l'ingresso spento il generatore interno vale $Av_t$, concorde con $v_t$`, r`perché la corrente in $R_{out}$ è $v_t/[R_{out}(1+\beta A)]$`],
        r`L'amplificatore reagisce in verso opposto alla tensione di prova: la corrente richiesta è $1+T$ volte maggiore.`],

      /* ---------- generatori ---------- */
      () => { const rin = pick([2, 5, 10, 20, 50]), rg = pick([1, 2, 5, 10]), av = pick([50, 100, 200, 500]), ro = pick([0.1, 0.5, 1, 2]), rl = pick([0.5, 1, 2, 5]); const g = rin / (rg + rin) * av * rl / (rl + ro);
        const m = mcx(g, [av, av * rin / (rg + rin), av * rl / (rl + ro), av * rg / (rg + rin) * ro / (rl + ro)], num);
        return ["M", r`Un amplificatore con $R_{in}=${n(rin)}\ \text{k}\Omega$, $A_v=${av}$, $R_{out}=${n(ro * 1000)}\ \Omega$ è pilotato da una sorgente con $R_g=${rg}\ \text{k}\Omega$ ed è chiuso su $R_L=${n(rl * 1000)}\ \Omega$. Quanto vale $v_o/v_g$?`, m.good, m.bad,
          r`$\dfrac{v_o}{v_g}=\dfrac{${rin}}{${rg + rin}}\cdot${av}\cdot\dfrac{${n(rl * 1000)}}{${n((rl + ro) * 1000)}}\simeq${n(g)}$.`]; },
      () => { const k1 = pick([0.5, 0.8, 0.9]), k2 = pick([0.5, 0.8, 0.9]), av = pick([100, 200, 400]); const rin = 10, rg = rin * (1 - k1) / k1, ro = 1, rl = ro * k2 / (1 - k2); const fac = 1 / (k1 * k2);
        const m = mcx(fac, [k1 * k2, 1 / k1 + 1 / k2, fac * fac], num);
        return ["M", r`Un amplificatore con $A_v=${av}$ è collegato a sorgente e carico reali: il partitore di ingresso trasmette il $${n(k1 * 100)}\%$ di $v_g$ e quello di uscita il $${n(k2 * 100)}\%$ di $A_vv_{in}$. Di quale fattore si è ridotto il guadagno rispetto ad $A_v$?`, m.good, m.bad,
          r`$v_o/v_g=${n(k1)}\cdot${av}\cdot${n(k2)}=${n(av * k1 * k2)}$: il guadagno si riduce di un fattore $1/(${n(k1)}\cdot${n(k2)})\simeq${n(fac)}$.`]; },
      () => { const a = pick([50, 100, 200, 500, 1000]), b = pick([0.01, 0.02, 0.05, 0.1]); const af = a / (1 + b * a);
        const m = mcx(af, [1 / b, a * b, a / (1 - b * a) > 0 ? a / (1 - b * a) : a / (b * a - 1) * 2, a], num);
        return ["M", r`Un amplificatore con guadagno $A=${a}$ è retroazionato con $\beta=${n(b)}$. Quanto vale esattamente il guadagno ad anello chiuso?`, m.good, m.bad,
          r`$T=\beta A=${n(b * a)}$; $A_f=\dfrac{A}{1+T}=\dfrac{${a}}{${n(1 + b * a, 6)}}\simeq${n(af)}$ (il valore approssimato $1/\beta=${n(1 / b)}$ vale solo se $T\gg1$).`]; },
      () => { const ae = pick([1, 2, 5]), ex = pick([4, 5, 6]), b = pick([0.001, 0.01, 0.02, 0.1]); const a = ae * 10 ** ex; const t = a * b;
        const m = mcx(t, [a / b, b / a, 1 + t], num);
        return ["F", r`Un amplificatore con $A=${n(a)}$ è retroazionato con $\beta=${n(b)}$. Quanto vale il guadagno d'anello $T$?`, m.good, m.bad,
          r`$T=\beta A=${n(b)}\cdot${n(a)}=${n(t, 6)}$.`]; },
      () => { const b = pick([0.01, 0.02, 0.05, 0.1]), a = pick([1e4, 2e4, 5e4, 1e5]); const t = a * b; const e = 100 / (1 + t);
        const m = mcx(e, [100 / t * 100, 100 * b, 1 / (1 + t), e * 10], pc);
        return ["M", r`Un amplificatore con $A=${n(a)}$ è retroazionato con $\beta=${n(b)}$. Di quanto, in percentuale, $A_f$ è più piccolo del valore ideale $1/\beta$?`, m.good, m.bad,
          r`$A_f=\dfrac{1}{\beta}\cdot\dfrac{T}{1+T}$: l'errore relativo è $\dfrac{1}{1+T}=\dfrac{1}{${n(1 + t, 6)}}\simeq${n(e)}\%$.`]; },
      () => { const da = pick([10, 20, 30, 50]), t = pick([99, 199, 499, 999]); const df = da / (1 + t);
        const m = mcx(df, [da, da * (1 + t), da / t * 10, df * 10], pc);
        return ["M", r`Il guadagno $A$ di un amplificatore varia del $${da}\%$ con la temperatura. Con un guadagno d'anello $T=${t}$, di quanto varia circa $A_f$?`, m.good, m.bad,
          r`La sensibilità è $1/(1+T)$: $\Delta A_f/A_f\simeq${da}\%/${1 + t}\simeq${n(df)}\%$.`]; },
      () => { const da = pick([10, 20, 30, 50]), df = pick([0.01, 0.05, 0.1]); const t = da / df - 1;
        const m = mcx(t, [da / df * 100, df / da, da * df, t / 10], (x) => "$" + n(x, 6) + "$");
        return ["D", r`Il guadagno $A$ di un amplificatore varia del $\pm${da}\%$. Quale guadagno d'anello minimo serve perché $A_f$ vari meno del $${n(df)}\%$?`, m.good, m.bad,
          r`Serve $\dfrac{${da}\%}{1+T}<${n(df)}\%$, cioè $1+T>${n(da / df)}$: $T>${n(t, 6)}$.`]; },
      () => { const af = pick([10, 20, 50, 100]), err = pick([0.1, 0.01]); const t = 100 / err - 1; const a = t * af;
        const m = mcx(a, [t, af / err, a / af / af, a * 100], num);
        return ["D", r`Si vuole $A_f=${af}$ con un errore rispetto a $1/\beta$ minore dello $${n(err)}\%$. Quanto deve valere almeno $A$?`, m.good, m.bad,
          r`L'errore è $1/(1+T)<${n(err / 100)}$, quindi $T>${n(t, 6)}$. Con $\beta=1/${af}$: $A=T/\beta>${n(t, 6)}\cdot${af}\simeq${n(a)}$.`]; },
      () => { const rin = pick([1, 2, 5, 10, 20]), t = pick([99, 199, 499, 999]); const rf = rin * (1 + t);
        const m = mcx(rf, [rin / (1 + t), rin * t * 10, rin], kO);
        return ["M", r`Un amplificatore ha $R_{in}=${rin}\ \text{k}\Omega$. Lo si retroaziona con confronto di tensione (serie) e guadagno d'anello $T=${t}$. Quanto vale la resistenza di ingresso ad anello chiuso?`, m.good, m.bad,
          r`Confronto in serie: $R_{in,f}=R_{in}(1+T)=${rin}\cdot${1 + t}=${n(rf)}\ \text{k}\Omega$.`]; },
      () => { const rin = pick([1, 2, 5, 10, 20]), t = pick([99, 199, 499, 999]); const rf = rin * 1000 / (1 + t);
        const m = mcx(rf, [rin * 1000 * (1 + t), rin * 1000, rin * 1000 / t / 10], O);
        return ["M", r`Un amplificatore ha $R_{in}=${rin}\ \text{k}\Omega$. Lo si retroaziona con confronto di corrente (parallelo) e $T=${t}$. Quanto vale la resistenza di ingresso ad anello chiuso?`, m.good, m.bad,
          r`Confronto in parallelo: $R_{in,f}=R_{in}/(1+T)=${rin * 1000}/${1 + t}\simeq${n(rf)}\ \Omega$.`]; },
      () => { const ro = pick([100, 200, 500, 1000, 2000]), t = pick([99, 199, 499, 999]); const rf = ro / (1 + t);
        const m = mcx(rf, [ro * (1 + t), ro, ro / t * 10], O);
        return ["M", r`Un amplificatore ha $R_{out}=${ro}\ \Omega$. La retroazione misura la tensione di uscita, con $T=${t}$. Quanto vale la resistenza di uscita ad anello chiuso?`, m.good, m.bad,
          r`Misura di tensione (parallelo): $R_{out,f}=R_{out}/(1+T)=${ro}/${1 + t}\simeq${n(rf)}\ \Omega$.`]; },
      () => { const ro = pick([1, 2, 5, 10]), t = pick([99, 199, 499, 999]); const rf = ro * (1 + t) / 1000;
        const m = mcx(rf, [ro / (1 + t) / 1000, ro / 1000, rf * 10], MO);
        return ["M", r`Un amplificatore ha $R_{out}=${ro}\ \text{k}\Omega$. La retroazione misura la corrente di uscita, con $T=${t}$. Quanto vale la resistenza di uscita ad anello chiuso?`, m.good, m.bad,
          r`Misura di corrente (serie): $R_{out,f}=R_{out}(1+T)=${ro}\cdot${1 + t}\ \text{k}\Omega\simeq${n(rf)}\ \text{M}\Omega$.`]; },
      () => { const tipi = [["di tensione", 1, 0], ["di transresistenza", 0, 0], ["di corrente", 0, 1], ["di transconduttanza", 1, 1]]; const k = int(0, 3); const [nome, inUp, outUp] = tipi[k];
        const lab = (a, b) => r`$R_{in}${a ? r`(1+T)` : r`/(1+T)`}$ e $R_{out}${b ? r`(1+T)` : r`/(1+T)`}$`;
        const good = lab(inUp, outUp); const bad = [[1, 0], [0, 0], [0, 1], [1, 1]].filter(([a, b]) => !(a === inUp && b === outUp)).map(([a, b]) => lab(a, b));
        return ["D", r`Un amplificatore ${nome} viene retroazionato con la configurazione adatta, con guadagno d'anello $T$. Come diventano le resistenze di ingresso e di uscita?`, good, bad,
          r`Per l'amplificatore ${nome} si usano ${inUp ? "il confronto di tensione (serie)" : "il confronto di corrente (parallelo)"} e ${outUp ? "la misura di corrente (serie)" : "la misura di tensione (parallelo)"}: serie moltiplica per $1+T$, parallelo divide.`]; },
      () => { const a = pick([1e4, 2e4, 1e5]), b = pick([0.01, 0.02, 0.1]), f = pick([0.5, 2]); const af1 = a / (1 + a * b), a2 = a * f, af2 = a2 / (1 + a2 * b); const d = (af2 - af1) / af1 * 100;
        const m = mcx(d, [(f - 1) * 100, d * 10, (f - 1) * 100 / (a * b), -d], (x) => "$" + (x > 0 ? "+" : "") + n(x, 2) + r`\%$`);
        return ["D", r`Un amplificatore con $A=${n(a)}$ è retroazionato con $\beta=${n(b)}$. Se $A$ ${f < 1 ? "si dimezza" : "raddoppia"}, di quanto varia in percentuale $A_f$?`, m.good, m.bad,
          r`Prima $A_f=${n(a)}/${n(1 + a * b, 6)}\simeq${n(af1, 5)}$; dopo $A_f=${n(a2)}/${n(1 + a2 * b, 6)}\simeq${n(af2, 5)}$. Variazione circa $${n(d, 2)}\%$: la variazione di $A$ è ridotta di circa $1+T$.`]; },
      () => { const x = pick([0.5, 1, 2, 5]), t = pick([99, 999, 9999]); const e = x * 1000 / (1 + t);
        const m = mcx(e, [x * 1000, x * 1000 * (1 + t) / 1000, e * 100, x * 1000 / t / 10], mV);
        return ["M", r`In un amplificatore retroazionato con $T=${t}$ l'ingresso vale $x_{in}=${n(x)}\ \text{V}$. Quanto vale l'errore $\varepsilon$ che pilota l'amplificatore di base?`, m.good, m.bad,
          r`$\varepsilon=\dfrac{x_{in}}{1+T}=\dfrac{${n(x)}}{${1 + t}}\ \text{V}\simeq${n(e)}\ \text{mV}$: il segnale riportato indietro è quasi uguale all'ingresso.`]; },
      () => { const gm = pick([2, 5, 10, 20, 40]), ro = pick([1, 2, 5, 10]); const av = gm * ro;
        const m = mcx(av, [gm / ro, ro / gm, gm + ro], num);
        return ["F", r`L'equivalente di Norton di un amplificatore ha $G_m=${gm}\ \text{mS}$ e $R_{out}=${ro}\ \text{k}\Omega$. Quanto vale il guadagno a vuoto $A_v$ dell'equivalente di Thevenin?`, m.good, m.bad,
          r`$A_v=G_mR_{out}=${gm}\ \text{mS}\cdot${ro}\ \text{k}\Omega=${av}$.`]; },
      () => { const av = pick([10, 20, 50, 100]), vin = pick([10, 20, 50]), ro = pick([100, 500, 1000]), rl = pick([500, 1000, 2000, 4000]); const vo = av * vin * rl / (rl + ro) / 1000;
        const m = mcx(vo, [av * vin / 1000, av * vin * ro / (rl + ro) / 1000, vo * 1000 / av], V);
        return ["M", r`Un amplificatore con guadagno a vuoto $A_v=${av}$ e $R_{out}=${ro}\ \Omega$ riceve $v_{in}=${vin}\ \text{mV}$ ed è chiuso su $R_L=${rl}\ \Omega$. Quanto vale $v_o$?`, m.good, m.bad,
          r`$v_o=A_vv_{in}\dfrac{R_L}{R_L+R_{out}}=${av}\cdot${vin}\ \text{mV}\cdot\dfrac{${rl}}{${rl + ro}}\simeq${n(vo)}\ \text{V}$.`]; },
      () => { const vg = pick([10, 20, 50, 100]), rg = pick([1, 2, 5, 10]), rin = pick([5, 10, 20, 50]); const vin = vg * rin / (rg + rin);
        const m = mcx(vin, [vg, vg * rg / (rg + rin), vg * rin / rg], mV);
        return ["F", r`Una sorgente con $v_g=${vg}\ \text{mV}$ e $R_g=${rg}\ \text{k}\Omega$ pilota un amplificatore con $R_{in}=${rin}\ \text{k}\Omega$. Quanto vale $v_{in}$?`, m.good, m.bad,
          r`Partitore di ingresso: $v_{in}=v_g\dfrac{R_{in}}{R_g+R_{in}}=${vg}\cdot\dfrac{${rin}}{${rg + rin}}\simeq${n(vin)}\ \text{mV}$.`]; },
      () => { const rm = pick([1, 2, 5, 10, 47]), i = pick([10, 20, 50, 100]); const vo = rm * i / 1000;
        const m = mcx(vo, [rm / i, i / rm, vo * 1000], V);
        return ["F", r`Un amplificatore ideale di transresistenza ha $R_m=${rm}\ \text{k}\Omega$. Quanto vale $v_o$ con $i_{in}=${i}\ \mu\text{A}$?`, m.good, m.bad,
          r`$v_o=R_mi_{in}=${rm}\cdot10^3\cdot${i}\cdot10^{-6}=${n(vo)}\ \text{V}$.`]; },
      () => { const gm = pick([1, 2, 5, 10]), v = pick([10, 20, 50, 100]); const io = gm * v / 1000;
        const m = mcx(io, [gm / v, v / gm, io * 1000], F(r`\text{mA}`));
        return ["F", r`Un amplificatore ideale di transconduttanza ha $G_m=${gm}\ \text{mS}$. Quanto vale $i_o$ con $v_{in}=${v}\ \text{mV}$?`, m.good, m.bad,
          r`$i_o=G_mv_{in}=${gm}\ \text{mS}\cdot${v}\ \text{mV}=${n(io)}\ \text{mA}$.`]; },
      () => { const af = pick([5, 10, 20, 50, 100, 200]); const b = 1 / af;
        const m = mcx(b, [af, 1 - b, b * 10], num4);
        return ["F", r`Si vuole un amplificatore retroazionato con $A_f\simeq${af}$, usando un amplificatore di base con guadagno enorme. Quanto deve valere $\beta$?`, m.good, m.bad,
          r`Con $|T|\gg1$, $A_f\simeq1/\beta$: $\beta=1/${af}\simeq${n(b, 4)}$.`]; },
      () => { const a = pick([1e4, 1e5]), rin = pick([5, 10, 20]), ro = pick([500, 1000, 2000]), b = pick([0.01, 0.1]); const t = a * b; const rif = rin * (1 + t) / 1000, rof = ro / (1 + t);
        const fmt = (x) => r`$R_{in,f}\simeq` + u(x[0], r`\text{M}\Omega`) + r`$, $R_{out,f}\simeq` + u(x[1], r`\Omega`) + "$";
        const good = fmt([rif, rof]); const bad = [fmt([rin / (1 + t) / 1000, ro * (1 + t)]), fmt([rin / 1000, ro]), fmt([rif * 10, rof / 10])];
        return ["D", r`Un amplificatore di base con $A=${n(a)}$, $R_{in}=${rin}\ \text{k}\Omega$, $R_{out}=${ro}\ \Omega$ è retroazionato misurando la tensione e confrontando la tensione, con $\beta=${n(b)}$. Che resistenze si ottengono?`, good, bad,
          r`$T=\beta A=${n(t, 6)}$. Confronto in serie: $R_{in,f}=${rin}\ \text{k}\Omega\cdot${n(1 + t, 6)}\simeq${n(rif)}\ \text{M}\Omega$. Misura in parallelo: $R_{out,f}=${ro}/${n(1 + t, 6)}\simeq${n(rof)}\ \Omega$. E $A_f\simeq1/\beta=${n(1 / b)}$.`]; },
      () => { const a = pick([1e3, 1e4, 1e5]), b = pick([0.01, 0.02, 0.05, 0.1]), vin = pick([10, 20, 50, 100]); const af = a / (1 + a * b); const vo = af * vin / 1000;
        const m = mcx(vo, [a * vin / 1000, b * vin / 1000, vo * 1000, vo / 10], V);
        return ["D", r`Un amplificatore con $A=${n(a)}$ è retroazionato con $\beta=${n(b)}$. In ingresso ci sono $${vin}\ \text{mV}$: quanto vale l'uscita?`, m.good, m.bad,
          r`$A_f=\dfrac{A}{1+\beta A}=\dfrac{${n(a)}}{${n(1 + a * b, 6)}}\simeq${n(af, 4)}$; $v_o=A_fv_{in}\simeq${n(vo)}\ \text{V}$ (con $T=${n(a * b)}$, quasi $v_{in}/\beta$).`]; },
      () => { const rin = pick([1, 2, 5, 10]), ro = pick([10, 20, 50]), t = pick([99, 199, 999]);
        const fmt = (x) => r`$R_{in,f}\simeq` + u(x[0], r`\Omega`) + r`$, $R_{out,f}\simeq` + u(x[1], r`\text{M}\Omega`) + "$";
        const g = [rin * 1000 / (1 + t), ro * (1 + t) / 1000];
        const bad = [fmt([rin * 1000 * (1 + t), ro / (1 + t) / 1000]), fmt([rin * 1000, ro / 1000]), fmt([rin * 1000 * (1 + t), g[1]])];
        return ["D", r`Un amplificatore di base con $R_{in}=${rin}\ \text{k}\Omega$ e $R_{out}=${ro}\ \text{k}\Omega$ viene retroazionato come amplificatore di corrente, con $T=${t}$. Che resistenze si ottengono?`, fmt(g), bad,
          r`Amplificatore di corrente: confronto di corrente (parallelo) e misura di corrente (serie). $R_{in,f}=${rin * 1000}/${1 + t}\simeq${n(g[0])}\ \Omega$; $R_{out,f}=${ro}\ \text{k}\Omega\cdot${1 + t}\simeq${n(g[1])}\ \text{M}\Omega$.`]; },
      () => { const af0 = pick([10, 20, 50, 100]), t = pick([9, 19, 49, 99]); const af = af0 * t / (1 + t);
        const m = mcx(af, [af0, af0 * (1 + t) / t, af0 / (1 + t)], num4);
        return ["M", r`Un amplificatore retroazionato ha $1/\beta=${af0}$ e guadagno d'anello $T=${t}$. Quanto vale esattamente $A_f$?`, m.good, m.bad,
          r`$A_f=\dfrac{A}{1+T}=\dfrac{1}{\beta}\cdot\dfrac{T}{1+T}=${af0}\cdot\dfrac{${t}}{${t + 1}}=${n(af, 4)}$.`]; },
    ];
  })()
});
