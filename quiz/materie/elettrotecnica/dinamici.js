registerTopic("dinamici", {
  name: "Condensatori, induttori e transitori",
  blurb: "Leggi di C e L, energia e variabili di stato, circuiti RC e RL, serie e parallelo, rendimento di carica, impulso, rampa e onda quadra",
  questions: (() => {
    const n = G.n, u = G.u, int = G.int, pick = G.pick;
    const F = (unit) => (x) => "$" + u(x, unit) + "$";
    const V = F(r`\text{V}`), A = F(r`\text{A}`), J = F(r`\text{J}`), MJ = F(r`\text{mJ}`), MS = F(r`\text{ms}`), S = F(r`\text{s}`),
      UF = F(r`\mu\text{F}`), MH = F(r`\text{mH}`), UC = F(r`\mu\text{C}`), MA = F(r`\text{mA}`);
    const E = Math.exp, ln = Math.log;
    const pctf = (x) => "$" + n(x, 3) + r`\%$`;
    return [
      /* ---------- leggi di base ---------- */
      ["F", r`Qual è la relazione costitutiva del condensatore (convenzione utilizzatori)?`,
        r`$i=C\dfrac{du}{dt}$, che discende da $Q=C\,u$`, [r`$u=C\dfrac{di}{dt}$`, r`$u=C\,i$`, r`$i=\dfrac1C\dfrac{du}{dt}$`],
        r`La carica sulle armature è $Q=Cu$; la corrente è la sua derivata: $i=dQ/dt=C\,du/dt$.`],
      ["F", r`Qual è la relazione costitutiva dell'induttore (convenzione utilizzatori)?`,
        r`$u=L\dfrac{di}{dt}$, che discende da $\Phi=L\,i$`, [r`$i=L\dfrac{du}{dt}$`, r`$u=L\,i$`, r`$u=\dfrac1L\dfrac{di}{dt}$`],
        r`Il flusso concatenato è $\Phi=Li$; per la legge di Faraday $u=d\Phi/dt=L\,di/dt$.`],
      ["F", r`In quale unità si misurano capacità e induttanza?`,
        r`farad (coulomb/volt) e henry (weber/ampere)`, [r`henry e farad`, r`coulomb e weber`, r`ohm e siemens`],
        r`$C=Q/u$ in $\text{C/V}=\text{F}$; $L=\Phi/i$ in $\text{Wb/A}=\text{H}=\text{V}\cdot\text{s/A}$.`],
      ["F", r`In un circuito in continua (tutte le grandezze costanti) un condensatore si comporta come:`,
        r`un circuito aperto`, [r`un cortocircuito`, r`un resistore`, r`un generatore di tensione nulla`],
        r`Con $u$ costante $du/dt=0$, quindi $i=0$.`],
      ["F", r`In un circuito in continua un induttore si comporta come:`,
        r`un cortocircuito`, [r`un circuito aperto`, r`un generatore di corrente nulla`, r`un resistore di valore $L$`],
        r`Con $i$ costante $di/dt=0$, quindi $u=0$.`],
      ["M", r`Qual è la forma integrale della relazione del condensatore?`,
        r`$u(t)=u(t_0)+\dfrac1C\displaystyle\int_{t_0}^{t}i\,dt'$`, [r`$u(t)=C\displaystyle\int_{t_0}^{t}i\,dt'$`, r`$i(t)=i(t_0)+\dfrac1C\displaystyle\int_{t_0}^{t}u\,dt'$`, r`$u(t)=\dfrac1C\,i(t)$`],
        r`Integrando $i=C\,du/dt$: serve conoscere la tensione iniziale $u(t_0)$, cioè lo stato del condensatore.`],
      ["M", r`Qual è la forma integrale della relazione dell'induttore?`,
        r`$i(t)=i(t_0)+\dfrac1L\displaystyle\int_{t_0}^{t}u\,dt'$`, [r`$u(t)=u(t_0)+\dfrac1L\displaystyle\int_{t_0}^{t}i\,dt'$`, r`$i(t)=L\displaystyle\int_{t_0}^{t}u\,dt'$`, r`$i(t)=u(t)/L$`],
        r`Integrando $u=L\,di/dt$: la corrente attuale dipende dalla corrente iniziale e da tutta la storia della tensione.`],
      ["M", r`Un condensatore a facce piane parallele ha $C=\varepsilon S/d$. Se si raddoppia la distanza tra le armature:`,
        r`la capacità si dimezza`, [r`la capacità raddoppia`, r`la capacità quadruplica`, r`la capacità non cambia`],
        r`$C$ è inversamente proporzionale a $d$.`],
      ["M", r`Per un induttore avvolto su un nucleo vale $L=N^2\mu S/l$. Se si raddoppia il numero di spire:`,
        r`l'induttanza quadruplica`, [r`l'induttanza raddoppia`, r`l'induttanza si dimezza`, r`l'induttanza non cambia`],
        r`$L\propto N^2$: ogni spira produce flusso e ogni spira lo concatena.`],
      ["M", r`Che cosa limita l'uso della relazione $\Phi=L\,i$ in un induttore reale con nucleo ferromagnetico?`,
        r`la saturazione del nucleo: oltre una certa corrente il flusso non cresce più in proporzione`, [r`il fatto che la corrente non può superare $1\ \text{A}$`, r`la capacità tra le spire, che annulla l'induttanza`, r`il fatto che in continua l'induttore è un circuito aperto`],
        r`Il modello lineare vale finché il materiale non satura; un induttore reale ha anche la resistenza degli avvolgimenti.`],
      ["F", r`Quanto vale $1\ \mu\text{F}$ in farad?`,
        r`$10^{-6}\ \text{F}$`, [r`$10^{-3}\ \text{F}$`, r`$10^{-9}\ \text{F}$`, r`$10^{-12}\ \text{F}$`],
        r`Micro $=10^{-6}$; milli $10^{-3}$, nano $10^{-9}$, pico $10^{-12}$.`],

      /* ---------- energia e stato ---------- */
      ["F", r`L'energia immagazzinata in un condensatore con tensione $u$ è:`,
        r`$W_C=\tfrac12C\,u^2$`, [r`$W_C=C\,u^2$`, r`$W_C=\tfrac12C\,u$`, r`$W_C=\tfrac12u^2/C$`],
        r`Si ottiene integrando la potenza $u\,C\,du/dt$ da $0$ a $u$.`],
      ["F", r`L'energia immagazzinata in un induttore percorso dalla corrente $i$ è:`,
        r`$W_L=\tfrac12L\,i^2$`, [r`$W_L=L\,i^2$`, r`$W_L=\tfrac12L\,i$`, r`$W_L=\tfrac12i^2/L$`],
        r`Integrando $u\,i=L\,i\,di/dt$ da $0$ a $i$.`],
      ["M", r`Dove è immagazzinata l'energia nel condensatore e nell'induttore?`,
        r`nel campo elettrico tra le armature e nel campo magnetico (soprattutto nel nucleo)`, [r`in entrambi i casi nel campo magnetico`, r`in entrambi i casi nel campo elettrico`, r`nel resistore collegato in serie`],
        r`Il condensatore accumula carica e quindi campo elettrico; l'induttore porta corrente e quindi campo magnetico.`],
      ["M", r`Condensatori e induttori ideali, a differenza dei resistori:`,
        r`non dissipano energia: la immagazzinano e la possono restituire`, [r`dissipano più energia dei resistori`, r`erogano energia continuamente come generatori`, r`assorbono sempre potenza positiva`],
        r`La loro potenza può essere positiva (accumulo) o negativa (restituzione); in media su un ciclo completo il bilancio è nullo.`],
      ["M", r`Quali sono le variabili di stato del condensatore e dell'induttore?`,
        r`la tensione $u_C$ per il condensatore e la corrente $i_L$ per l'induttore`, [r`la corrente $i_C$ e la tensione $u_L$`, r`la carica per entrambi`, r`la potenza per entrambi`],
        r`Da esse dipende l'energia immagazzinata, quindi lo "stato" del componente.`],
      ["M", r`Perché la tensione di un condensatore non può cambiare istantaneamente (con correnti finite)?`,
        r`perché un salto di $u$ richiederebbe $du/dt$ infinita, cioè una corrente infinita`, [r`perché il condensatore è un circuito aperto`, r`perché la carica è sempre nulla`, r`perché la corrente nel condensatore è sempre costante`],
        r`$i=C\,du/dt$: con $i$ finita, $u_C$ è continua. Equivalentemente l'energia $\tfrac12Cu^2$ non può saltare.`],
      ["M", r`Perché la corrente di un induttore non può cambiare istantaneamente (con tensioni finite)?`,
        r`perché un salto di $i$ richiederebbe $di/dt$ infinita, cioè una tensione infinita`, [r`perché l'induttore è un cortocircuito`, r`perché la tensione dell'induttore è sempre costante`, r`perché il flusso è sempre nullo`],
        r`$u=L\,di/dt$: con $u$ finita, $i_L$ è continua.`],
      ["M", r`Al momento della chiusura di un interruttore, quale grandezza di un condensatore può saltare?`,
        r`la corrente $i_C$`, [r`la tensione $u_C$`, r`la carica $Q$`, r`l'energia immagazzinata`],
        r`Solo la variabile di stato ($u_C$, e quindi $Q$ ed energia) è continua; la corrente può cambiare di colpo.`],
      ["D", r`Si apre bruscamente un interruttore in serie a un induttore percorso da corrente. Che cosa succede, nel modello ideale?`,
        r`la corrente dovrebbe annullarsi di colpo, cosa che richiederebbe una tensione infinita: in pratica si crea una forte sovratensione (scintilla)`, [r`la corrente si annulla senza conseguenze`, r`la tensione sull'induttore si annulla`, r`l'induttore si comporta da condensatore`],
        r`$i_L$ non può saltare: $u=L\,di/dt$ diventa enorme. Per questo i circuiti con induttori prevedono un percorso per la corrente (per esempio un diodo di ricircolo).`],
      ["D", r`Perché l'energia di un condensatore si dice "funzione di stato"?`,
        r`perché il lavoro scambiato tra due istanti dipende solo dalla tensione iniziale e finale, non da come è variata`, [r`perché è sempre nulla a regime`, r`perché dipende dalla corrente istantanea`, r`perché dipende dal tempo trascorso`],
        r`$\int u\,i\,dt=\int Cu\,du=\tfrac12C(u_2^2-u_1^2)$: conta solo lo stato iniziale e finale.`],
      ["M", r`Trovata la tensione $u_C(t)$ di un condensatore, come si ricavano le altre grandezze del circuito?`,
        r`sostituendo il condensatore con un generatore fittizio di tensione $u_C(t)$ e risolvendo il circuito resistivo che resta`, [r`sostituendo il condensatore con un cortocircuito`, r`derivando $u_C$ per ogni lato del circuito`, r`sostituendo il condensatore con un circuito aperto`],
        r`In ogni istante il condensatore impone la sua tensione: è come un generatore di tensione noto.`],

      /* ---------- RC e RL ---------- */
      ["F", r`Qual è la costante di tempo di un circuito RC?`,
        r`$\tau=R\,C$`, [r`$\tau=R/C$`, r`$\tau=C/R$`, r`$\tau=1/(RC)$`],
        r`Ohm per farad dà secondi: $\Omega\cdot\text{F}=\text{s}$.`],
      ["F", r`Qual è la costante di tempo di un circuito RL?`,
        r`$\tau=L/R$`, [r`$\tau=R\,L$`, r`$\tau=R/L$`, r`$\tau=1/(RL)$`],
        r`Henry su ohm dà secondi: $\text{H}/\Omega=\text{s}$.`],
      ["M", r`Per il circuito con generatore $E$, resistore $R$ e condensatore $C$ in serie, l'equazione di stato è:`,
        r`$\dfrac{du_C}{dt}=\dfrac{E-u_C}{RC}$`, [r`$\dfrac{du_C}{dt}=\dfrac{E+u_C}{RC}$`, r`$\dfrac{du_C}{dt}=RC\,(E-u_C)$`, r`$u_C=E-RC\,\dfrac{du_C}{dt}$, con $u_C$ costante`],
        r`KVL $E=Ri+u_C$ con $i=C\,du_C/dt$.`],
      ["M", r`Per sorgente costante $E$, la tensione del condensatore nel circuito RC serie, partendo da $u_C(t_0)$, è:`,
        r`$u_C(t)=E+\bigl(u_C(t_0)-E\bigr)e^{-(t-t_0)/RC}$`, [r`$u_C(t)=E\,e^{-(t-t_0)/RC}$`, r`$u_C(t)=u_C(t_0)+E\,e^{-(t-t_0)/RC}$`, r`$u_C(t)=\bigl(E-u_C(t_0)\bigr)e^{-(t-t_0)/RC}$`],
        r`Valore finale $E$ più un termine transitorio che parte da $u_C(t_0)-E$ e decade con $\tau=RC$.`],
      ["M", r`La regola generale per la risposta di un circuito del primo ordine a una sorgente costante è:`,
        r`$x(t)=x_\infty+(x_0-x_\infty)\,e^{-(t-t_0)/\tau}$`, [r`$x(t)=x_0\,e^{-(t-t_0)/\tau}$`, r`$x(t)=x_\infty\,e^{-(t-t_0)/\tau}$`, r`$x(t)=x_0+x_\infty\,e^{-(t-t_0)/\tau}$`],
        r`Bastano tre ingredienti: valore iniziale, valore finale (a regime) e costante di tempo.`],
      ["M", r`Nel circuito RC serie con sorgente $E$ costante, come evolve la corrente dopo la chiusura dell'interruttore?`,
        r`parte dal valore $\bigl(E-u_C(0)\bigr)/R$ e decade esponenzialmente a zero con la stessa $\tau$`, [r`parte da zero e cresce fino a $E/R$`, r`è costante e vale $E/R$`, r`oscilla attorno a $E/R$`],
        r`$i=C\,du_C/dt=\dfrac{E-u_C(0)}{R}e^{-t/RC}$: a regime il condensatore è un circuito aperto.`],
      ["M", r`Durante la carica di un condensatore da zero, dopo un tempo pari a $\tau$ la tensione ha raggiunto circa:`,
        r`il $63\%$ del valore finale`, [r`il $37\%$`, r`il $50\%$`, r`il $95\%$`],
        r`$1-e^{-1}\approx0{,}632$.`],
      ["F", r`Dopo quanto tempo, in pratica, un transitorio del primo ordine si considera esaurito?`,
        r`circa $5\tau$ (si è a circa il $99\%$)`, [r`esattamente $\tau$`, r`$2\tau$`, r`mai: serve un tempo infinito anche in pratica`],
        r`$1-e^{-5}\approx0{,}993$; a $3\tau$ si è al $95\%$.`],
      ["M", r`Un condensatore carico a $U_0$ si scarica su un resistore $R$ (nessun generatore). Come varia la sua tensione?`,
        r`$u_C(t)=U_0\,e^{-t/RC}$`, [r`$u_C(t)=U_0\bigl(1-e^{-t/RC}\bigr)$`, r`$u_C(t)=U_0-t/RC$`, r`resta costante`],
        r`È la formula generale con $x_\infty=0$: la tensione decade a zero.`],
      ["M", r`La risposta di un circuito RC può essere vista come somma di due parti. Quali?`,
        r`la risposta dovuta allo stato iniziale (che si smorza) e quella dovuta alla sorgente`, [r`la parte reale e la parte immaginaria`, r`la risposta del resistore e quella del condensatore`, r`la risposta a $t<0$ e quella a $t>0$`],
        r`Per linearità: evoluzione libera (sorgente spenta, parte da $u_C(0)$) più evoluzione forzata (parte da zero, va a regime).`],
      ["M", r`In un circuito lineare con un solo condensatore e più resistori, quale $R$ si usa nella costante di tempo?`,
        r`la resistenza equivalente di Thevenin vista dai morsetti del condensatore, con i generatori spenti`, [r`la somma di tutte le resistenze`, r`la resistenza più vicina al condensatore`, r`la resistenza più grande`],
        r`Visto dal condensatore, il resto del circuito è un equivalente di Thevenin: il circuito diventa un RC serie.`],
      ["M", r`Nel circuito duale RL (generatore di corrente $I_0$ in parallelo a $R$ e $L$), la corrente nell'induttore è:`,
        r`$i_L(t)=I_0+\bigl(i_L(t_0)-I_0\bigr)e^{-(t-t_0)R/L}$`, [r`$i_L(t)=I_0\,e^{-(t-t_0)R/L}$`, r`$i_L(t)=I_0+i_L(t_0)\,e^{-(t-t_0)RL}$`, r`$i_L(t)=I_0\bigl(1-e^{-(t-t_0)L/R}\bigr)$`],
        r`Stessa struttura dell'RC: valore finale $I_0$ (a regime l'induttore è un corto e prende tutta la corrente), costante di tempo $L/R$.`],
      ["M", r`Nel circuito RL alimentato da una sorgente costante, quale grandezza parte dal valore massimo e decade a zero?`,
        r`la tensione sull'induttore`, [r`la corrente nell'induttore`, r`la corrente del generatore`, r`l'energia magnetica`],
        r`È il duale della corrente nel condensatore: $u_L=L\,di_L/dt$ si annulla quando $i_L$ arriva a regime.`],
      ["M", r`Se si aumenta la resistenza $R$, come cambia la durata del transitorio?`,
        r`nell'RC diventa più lento ($\tau=RC$ cresce), nell'RL più veloce ($\tau=L/R$ diminuisce)`, [r`diventa più lento in entrambi`, r`diventa più veloce in entrambi`, r`non cambia in nessuno dei due`],
        r`$R$ compare al numeratore in $RC$ e al denominatore in $L/R$.`],
      ["M", r`La tangente all'esponenziale $u_C(t)$ nell'istante iniziale, prolungata, raggiunge il valore finale dopo:`,
        r`un tempo pari a $\tau$`, [r`un tempo pari a $5\tau$`, r`un tempo pari a $\tau/2$`, r`mai`],
        r`La pendenza iniziale è $(x_\infty-x_0)/\tau$: proseguendo a quella velocità costante si arriverebbe al valore finale in $\tau$. È un modo grafico per leggere $\tau$.`],
      ["D", r`Un generatore $E$ con resistenza $R_1$ alimenta il parallelo di $R_2$ e di un condensatore $C$ inizialmente scarico. Qual è la costante di tempo?`,
        r`$\tau=\dfrac{R_1R_2}{R_1+R_2}\,C$`, [r`$\tau=(R_1+R_2)\,C$`, r`$\tau=R_1C$`, r`$\tau=R_2C$`],
        r`Spento $E$, il condensatore vede $R_1$ e $R_2$ in parallelo: $R_{Th}=R_1\parallel R_2$.`],
      ["D", r`Nello stesso circuito ($E$, $R_1$, parallelo di $R_2$ e $C$), a quale valore tende la tensione del condensatore?`,
        r`$E\dfrac{R_2}{R_1+R_2}$`, [r`$E$`, r`$E\dfrac{R_1}{R_1+R_2}$`, r`$0$`],
        r`A regime $C$ è aperto: resta il partitore $R_1$, $R_2$. È la tensione di Thevenin vista dal condensatore.`],
      ["F", r`In quale unità si misura una costante di tempo?`,
        r`in secondi`, [r`in hertz`, r`in ohm`, r`è adimensionale`],
        r`$\Omega\cdot\text{F}=\text{s}$ e $\text{H}/\Omega=\text{s}$.`],
      ["D", r`Un circuito con un generatore costante e un induttore viene acceso a $t=0$ con $i_L(0)=0$. Quanto vale la tensione sull'induttore subito dopo l'accensione?`,
        r`la tensione di Thevenin vista dall'induttore (all'istante iniziale l'induttore si comporta come un circuito aperto)`, [r`zero, perché l'induttore è un corto`, r`infinita`, r`la tensione a regime`],
        r`$i_L$ resta zero: in quell'istante l'induttore impone corrente nulla, come un aperto, e su di lui c'è tutta la tensione a vuoto.`],

      /* ---------- serie e parallelo ---------- */
      ["F", r`Due condensatori $C_1$ e $C_2$ in parallelo equivalgono a:`,
        r`$C_{eq}=C_1+C_2$`, [r`$C_{eq}=\dfrac{C_1C_2}{C_1+C_2}$`, r`$C_{eq}=C_1C_2$`, r`$C_{eq}=|C_1-C_2|$`],
        r`Stessa tensione, le cariche si sommano: $Q=(C_1+C_2)U$.`],
      ["F", r`Due condensatori $C_1$ e $C_2$ in serie equivalgono a:`,
        r`$C_{eq}=\dfrac{C_1C_2}{C_1+C_2}$`, [r`$C_{eq}=C_1+C_2$`, r`$C_{eq}=\sqrt{C_1C_2}$`, r`$C_{eq}=C_1/C_2$`],
        r`Stessa carica su entrambi, le tensioni si sommano: $1/C_{eq}=1/C_1+1/C_2$. Il risultato è minore del più piccolo.`],
      ["F", r`Due induttori $L_1$ e $L_2$ (non accoppiati) in serie equivalgono a:`,
        r`$L_{eq}=L_1+L_2$`, [r`$L_{eq}=\dfrac{L_1L_2}{L_1+L_2}$`, r`$L_{eq}=L_1L_2$`, r`$L_{eq}=\sqrt{L_1L_2}$`],
        r`Gli induttori si combinano come le resistenze.`],
      ["F", r`Due induttori $L_1$ e $L_2$ (non accoppiati) in parallelo equivalgono a:`,
        r`$L_{eq}=\dfrac{L_1L_2}{L_1+L_2}$`, [r`$L_{eq}=L_1+L_2$`, r`$L_{eq}=L_1-L_2$`, r`$L_{eq}=2L_1L_2$`],
        r`Come le resistenze in parallelo.`],
      ["M", r`Nelle regole di serie e parallelo, condensatori e induttori si comportano rispettivamente come:`,
        r`le conduttanze e le resistenze`, [r`le resistenze e le conduttanze`, r`entrambi come le resistenze`, r`entrambi come le conduttanze`],
        r`I condensatori in parallelo si sommano (come $G$), gli induttori in serie si sommano (come $R$).`],
      ["M", r`Due condensatori in serie, inizialmente scarichi, vengono caricati. Che cosa hanno in comune?`,
        r`la stessa carica $Q$; le tensioni si sommano`, [r`la stessa tensione; le cariche si sommano`, r`la stessa energia`, r`niente`],
        r`Sono attraversati dalla stessa corrente per lo stesso tempo, quindi accumulano la stessa carica.`],
      ["M", r`Nel partitore capacitivo (due condensatori in serie sotto la tensione $U$), su quale condensatore cade la tensione maggiore?`,
        r`su quello di capacità minore`, [r`su quello di capacità maggiore`, r`la tensione si divide a metà`, r`dipende dall'ordine in serie`],
        r`$U_1=\dfrac{C_2}{C_1+C_2}U$: con la stessa carica, $U=Q/C$ è più grande dove $C$ è più piccola.`],
      ["M", r`Hai condensatori da $1\ \mu\text{F}$ che reggono $50\ \text{V}$. Ti serve un equivalente da $1\ \mu\text{F}$ che regga $100\ \text{V}$. Quale collegamento funziona?`,
        r`due coppie in serie (ogni coppia $0{,}5\ \mu\text{F}$, $100\ \text{V}$), con le due coppie in parallelo`, [r`due condensatori in parallelo`, r`due condensatori in serie`, r`quattro condensatori in parallelo`],
        r`La serie divide la tensione (due da $50\ \text{V}$ reggono $100\ \text{V}$) ma dimezza la capacità; mettendo in parallelo due di queste serie si torna a $1\ \mu\text{F}$.`],
      ["M", r`Nel partitore induttivo (due induttori in serie sotto la tensione $u$), quanto vale la tensione su $L_1$?`,
        r`$u_1=\dfrac{L_1}{L_1+L_2}\,u$`, [r`$u_1=\dfrac{L_2}{L_1+L_2}\,u$`, r`$u_1=\dfrac{L_1L_2}{L_1+L_2}\,u$`, r`$u_1=u/2$ sempre`],
        r`Stessa $di/dt$ in entrambi: la tensione si divide in proporzione alle induttanze, come per le resistenze.`],

      /* ---------- rendimento di carica ---------- */
      ["F", r`Si carica un condensatore da $0$ a $E$ con un generatore ideale $E$ attraverso un resistore. Che frazione dell'energia erogata dal generatore resta nel condensatore?`,
        r`il $50\%$`, [r`il $100\%$`, r`il $63\%$`, r`dipende dal valore di $R$`],
        r`Il generatore eroga $E\cdot Q=CE^2$; nel condensatore restano $\tfrac12CE^2$: rendimento $0{,}5$.`],
      ["M", r`Nella carica di un condensatore con un gradino di tensione, come dipende dal valore di $R$ l'energia dissipata nel resistore?`,
        r`non dipende da $R$: è sempre $\tfrac12CE^2$`, [r`cresce con $R$`, r`diminuisce con $R$ e si annulla per $R\to0$`, r`è nulla se $R$ è molto grande`],
        r`$R$ cambia solo la durata della carica ($\tau=RC$), non il bilancio energetico: con $R$ piccola la corrente è più intensa ma dura meno.`],
      ["D", r`Si carica un condensatore in tre gradini uguali ($E/3$, $2E/3$, $E$), aspettando l'equilibrio a ogni gradino. Qual è il rendimento della carica?`,
        r`$0{,}75$`, [r`$0{,}5$`, r`$0{,}67$`, r`$0{,}9$`],
        r`Lavoro del generatore: $\tfrac E3\tfrac Q3+\tfrac{2E}3\tfrac Q3+E\tfrac Q3=\tfrac23EQ$. Energia finale $\tfrac12EQ$. $\eta=\tfrac{1/2}{2/3}=0{,}75$.`],
      ["D", r`Generalizzando la carica a gradini, con $n$ gradini uguali il rendimento vale:`,
        r`$\dfrac{n}{n+1}$`, [r`$\dfrac{1}{n}$`, r`$1-\dfrac1{n^2}$`, r`$\dfrac12$ per ogni $n$`],
        r`Lavoro $\dfrac{EQ}{n^2}\sum_{k=1}^nk=\dfrac{(n+1)EQ}{2n}$, energia finale $\tfrac12EQ$: rapporto $\dfrac{n}{n+1}$ (per $n=1$ si ritrova $0{,}5$).`],

      /* ---------- sorgenti non stazionarie ---------- */
      ["M", r`Un circuito RC (condensatore scarico) riceve un impulso di tensione di ampiezza $E$ e durata $T$. Che cosa fa la tensione del condensatore?`,
        r`cresce verso $E$ durante l'impulso, poi decade esponenzialmente verso zero`, [r`segue esattamente l'impulso`, r`resta nulla durante l'impulso e poi sale a $E$`, r`cresce linearmente per sempre`],
        r`Durante l'impulso vale $E(1-e^{-t/RC})$; dopo, $u_C(T)\,e^{-(t-T)/RC}$.`],
      ["D", r`Per un impulso molto breve ($T\ll RC$) di ampiezza $E$, la risposta di un RC inizialmente scarico è circa:`,
        r`$u_C\approx\dfrac{E\,T}{RC}\,e^{-t/RC}$: conta solo l'area dell'impulso`, [r`$u_C\approx E\,e^{-t/RC}$`, r`$u_C\approx E\bigl(1-e^{-t/RC}\bigr)$`, r`$u_C\approx0$ sempre`],
        r`Con $T\ll RC$ si ha $1-e^{-T/RC}\approx T/RC$: il condensatore arriva a $E\,T/RC$ e poi si scarica.`],
      ["D", r`Come si calcola la risposta di un circuito RC a una sorgente $e_g(t)$ qualsiasi, partendo da condensatore scarico in $t_0$?`,
        r`$u_C(t)=\displaystyle\int_{t_0}^{t}e_g(t')\,\frac{1}{RC}\,e^{-\frac{t-t'}{RC}}\,dt'$`, [r`$u_C(t)=e_g(t)\,e^{-t/RC}$`, r`$u_C(t)=RC\,\dfrac{de_g}{dt}$`, r`$u_C(t)=\displaystyle\int_{t_0}^{t}e_g(t')\,dt'$`],
        r`Si scompone la sorgente in tanti impulsi brevissimi e si sommano le risposte (sovrapposizione): è un integrale di convoluzione.`],
      ["D", r`Qual è la risposta di un RC a un impulso di Dirac di area unitaria?`,
        r`$\dfrac{1}{RC}\,e^{-t/RC}$`, [r`$1-e^{-t/RC}$`, r`$RC\,e^{-t/RC}$`, r`$e^{-t/RC}$`],
        r`Limite dell'impulso breve con $E\,T=1$.`],
      ["M", r`A un RC si applica la rampa $e_g=\alpha t$. Esaurito il transitorio, la tensione del condensatore:`,
        r`segue la rampa con la stessa pendenza, ma in ritardo di $RC$`, [r`si stabilizza su un valore costante`, r`cresce con pendenza doppia`, r`oscilla attorno alla rampa`],
        r`$u_C(t)=\alpha(t-RC)+\alpha RC\,e^{-t/RC}\to\alpha(t-RC)$.`],
      ["D", r`Un RC è alimentato da un'onda quadra $\pm E$ di periodo $T$, con $RC\ll T/2$. A regime la tensione del condensatore:`,
        r`raggiunge quasi $\pm E$ in ogni semiperiodo`, [r`resta quasi nulla`, r`è un'onda triangolare di piccola ampiezza`, r`cresce senza limite`],
        r`Il transitorio si esaurisce ben prima della fine di ogni semiperiodo. Con $RC\gg T/2$ invece l'oscillazione sarebbe piccola e quasi triangolare.`],
      ["D", r`Per un RC alimentato da un'onda quadra $\pm E$ di periodo $T$, a regime la tensione oscilla tra $\pm U_2$ con:`,
        r`$U_2=E\,\dfrac{1-e^{-T/(2RC)}}{1+e^{-T/(2RC)}}$`, [r`$U_2=E\,e^{-T/(2RC)}$`, r`$U_2=E\bigl(1-e^{-T/RC}\bigr)$`, r`$U_2=E/2$`],
        r`Imponendo che in mezzo periodo la tensione passi da $-U_2$ a $+U_2$: $U_2=E+(-U_2-E)\,e^{-T/2RC}$.`],
      ["M", r`Un interruttore è rimasto a lungo chiuso su un circuito con generatore costante $E$, resistore e condensatore in serie. Quanto vale $u_C$ un istante prima che l'interruttore si apra?`,
        r`$E$: a regime il condensatore è un circuito aperto e non c'è caduta sul resistore`, [r`zero`, r`$E/2$`, r`$0{,}63\,E$`],
        r`A regime in continua $i=0$, quindi $u_R=0$ e $u_C=E$. Questo diventa il valore iniziale del transitorio successivo.`],

      /* ---------- GENERATE ---------- */
      () => { const c = pick([1, 2, 4.7, 10, 22, 47, 100]), v = pick([5, 9, 12, 24, 50]); const q = c * v;
        const m = G.mc(q, [c / v, v / c, q / 2, q * 1000], UC);
        return ["F", r`Un condensatore da $${n(c)}\ \mu\text{F}$ è caricato a $${v}\ \text{V}$. Quanta carica c'è su ciascuna armatura?`, m.good, m.bad, r`$Q=Cu=${n(c)}\ \mu\text{F}\cdot${v}\ \text{V}=${n(q)}\ \mu\text{C}$.`]; },
      () => { const c = pick([2, 5, 10, 20, 50]), q = pick([10, 40, 100, 200, 500]);
        const m = G.mc(q / c, [q * c, c / q, q / c / 2, q / c * 10], V);
        return ["F", r`Un condensatore da $${c}\ \mu\text{F}$ porta una carica di $${q}\ \mu\text{C}$. Qual è la sua tensione?`, m.good, m.bad, r`$u=Q/C=${q}/${c}=${n(q / c)}\ \text{V}$ (i micro si semplificano).`]; },
      () => { const c = pick([10, 47, 100, 220, 470, 1000]), v = pick([5, 10, 12, 25, 50]); const w = 0.5 * c * 1e-6 * v * v * 1000;
        const m = G.mc(w, [2 * w, w / v, c * 1e-6 * v * 1000 / 2, w * 1000], MJ);
        return ["F", r`Quanta energia immagazzina un condensatore da $${c}\ \mu\text{F}$ carico a $${v}\ \text{V}$?`, m.good, m.bad,
          r`$W=\tfrac12Cu^2=\tfrac12\cdot${n(c * 1e-6)}\cdot${v * v}=${n(w / 1000)}\ \text{J}=${n(w)}\ \text{mJ}$.`]; },
      () => { const l = pick([10, 20, 50, 100, 200, 500]), i = pick([0.5, 1, 2, 3, 5]); const w = 0.5 * l * i * i;
        const m = G.mc(w, [l * i * i, 0.5 * l * i, w / 1000, 2 * l * i], MJ);
        return ["F", r`Quanta energia immagazzina un induttore da $${l}\ \text{mH}$ percorso da $${n(i)}\ \text{A}$?`, m.good, m.bad,
          r`$W=\tfrac12Li^2=\tfrac12\cdot${l}\ \text{mH}\cdot${n(i * i)}\ \text{A}^2=${n(w)}\ \text{mJ}$.`]; },
      () => { const c = pick([1, 2, 5, 10, 20]), k = pick([100, 200, 500, 1000, 2000]); const i = c * k / 1000;
        const m = G.mc(i, [c / k, k / c / 1000, c * k, i / 2], MA);
        return ["M", r`La tensione di un condensatore da $${c}\ \mu\text{F}$ cresce linearmente con pendenza $${k}\ \text{V/s}$. Quanta corrente lo attraversa?`, m.good, m.bad,
          r`$i=C\,du/dt=${c}\cdot10^{-6}\cdot${k}=${n(i / 1000)}\ \text{A}=${n(i)}\ \text{mA}$, costante.`]; },
      () => { const l = pick([5, 10, 20, 50, 100]), k = pick([10, 50, 100, 200, 500]); const v = l * k / 1000;
        const m = G.mc(v, [l / k, k / l, l * k, v * 2], V);
        return ["M", r`La corrente in un induttore da $${l}\ \text{mH}$ varia con pendenza costante $${k}\ \text{A/s}$. Qual è la tensione ai suoi capi?`, m.good, m.bad,
          r`$u=L\,di/dt=${n(l / 1000)}\cdot${k}=${n(v)}\ \text{V}$.`]; },
      () => { const l = pick([10, 20, 50, 100]), v = pick([1, 2, 5, 10, 12]); const k = v / (l / 1000);
        const fmt = (x) => "$" + u(x, r`\text{A/s}`) + "$";
        const m = G.mc(k, [v * l / 1000, l / v, k / 1000, k * 2], fmt);
        return ["M", r`Ai capi di un induttore da $${l}\ \text{mH}$ c'è una tensione costante di $${v}\ \text{V}$. Con che velocità cresce la corrente?`, m.good, m.bad,
          r`$di/dt=u/L=${v}/${n(l / 1000)}=${n(k)}\ \text{A/s}$: con tensione costante la corrente cresce linearmente.`]; },
      () => { const R = pick([1, 2, 4.7, 10, 22, 47]), c = pick([1, 2.2, 10, 47, 100]); const t = R * c;
        const m = G.mc(t, [R / c, c / R, t * 1000, t / 1000], MS);
        return ["F", r`Un circuito RC ha $R=${n(R)}\ \text{k}\Omega$ e $C=${n(c)}\ \mu\text{F}$. Quanto vale la costante di tempo?`, m.good, m.bad,
          r`$\tau=RC=${n(R * 1000)}\ \Omega\cdot${n(c * 1e-6)}\ \text{F}=${n(t / 1000)}\ \text{s}=${n(t)}\ \text{ms}$ (comodo: $\text{k}\Omega\cdot\mu\text{F}=\text{ms}$).`]; },
      () => { const l = pick([10, 20, 50, 100, 200]), R = pick([2, 5, 10, 20, 50]); const t = l / R;
        const m = G.mc(t, [l * R, R / l, t * 1000, t / 1000], MS);
        return ["F", r`Un circuito RL ha $L=${l}\ \text{mH}$ e $R=${R}\ \Omega$. Quanto vale la costante di tempo?`, m.good, m.bad, r`$\tau=L/R=${n(l / 1000)}/${R}=${n(t)}\ \text{ms}$.`]; },
      () => { const e = pick([5, 10, 12, 20, 24]), k = pick([1, 2, 3, 5]); const v = e * (1 - E(-k));
        const pct = { 1: "63", 2: "86", 3: "95", 5: "99" }[k];
        const m = G.mc(v, [e * E(-k), e * k / 5, e, e * (1 - E(-k - 1))], V);
        return ["M", r`Un condensatore scarico viene caricato da $E=${e}\ \text{V}$ attraverso un resistore. Quanto vale $u_C$ dopo $${k === 1 ? "" : k}\tau$?`, m.good, m.bad,
          r`$u_C=E\bigl(1-e^{-${k}}\bigr)=${e}\cdot${n(1 - E(-k))}=${n(v)}\ \text{V}$, circa il $${pct}\%$ di $E$.`]; },
      () => { const e = pick([10, 12, 20, 24]), R = pick([1, 2, 5, 10]), c = pick([10, 20, 50, 100]), t = pick([5, 10, 20, 50, 100]); const tau = R * c; const v = e * (1 - E(-t / tau));
        const m = G.mc(v, [e * E(-t / tau), e * t / tau > e ? e / 2 : e * t / tau, e, e * (1 - E(-tau / t))], V);
        return ["M", r`$E=${e}\ \text{V}$ carica un condensatore da $${c}\ \mu\text{F}$, inizialmente scarico, attraverso $${R}\ \text{k}\Omega$. Quanto vale $u_C$ dopo $${t}\ \text{ms}$?`, m.good, m.bad,
          r`$\tau=${R}\ \text{k}\Omega\cdot${c}\ \mu\text{F}=${tau}\ \text{ms}$; $u_C=E\bigl(1-e^{-t/\tau}\bigr)=${e}\bigl(1-e^{-${n(t / tau)}}\bigr)=${n(v)}\ \text{V}$.`]; },
      () => { const u0 = pick([10, 12, 20, 50, 100]), R = pick([1, 2, 5, 10]), c = pick([10, 20, 47, 100]), t = pick([5, 10, 20, 50, 100]); const tau = R * c; const v = u0 * E(-t / tau);
        const m = G.mc(v, [u0 * (1 - E(-t / tau)), u0 * E(-tau / t), u0 - t / tau, u0 / 2], V);
        return ["M", r`Un condensatore da $${c}\ \mu\text{F}$, carico a $${u0}\ \text{V}$, si scarica su $${R}\ \text{k}\Omega$. Qual è la sua tensione dopo $${t}\ \text{ms}$?`, m.good, m.bad,
          r`$\tau=${tau}\ \text{ms}$; $u_C=U_0\,e^{-t/\tau}=${u0}\,e^{-${n(t / tau)}}=${n(v)}\ \text{V}$.`]; },
      () => { const tau = pick([2, 5, 10, 20, 47]), p = pick([50, 80, 90, 95, 99]); const t = -tau * ln(1 - p / 100);
        const m = G.mc(t, [tau * p / 100, tau * ln(p / 100) * -1, tau, 5 * tau], MS);
        return ["D", r`In un circuito RC con $\tau=${tau}\ \text{ms}$, un condensatore scarico viene caricato verso $E$. Dopo quanto tempo raggiunge il $${p}\%$ di $E$?`, m.good, m.bad,
          r`$1-e^{-t/\tau}=${n(p / 100)}\Rightarrow t=-\tau\ln(${n(1 - p / 100)})=${n(t)}\ \text{ms}$.`]; },
      () => { const R = pick([1, 2, 4.7, 10]), c = pick([10, 22, 47, 100]); const t = R * c * ln(2);
        const m = G.mc(t, [R * c, R * c / 2, R * c * 2, R * c * ln(2) * 2], MS);
        return ["M", r`Un condensatore da $${c}\ \mu\text{F}$ si scarica su $${n(R)}\ \text{k}\Omega$. Dopo quanto tempo la sua tensione si è dimezzata?`, m.good, m.bad,
          r`$e^{-t/\tau}=\tfrac12\Rightarrow t=\tau\ln2=${n(R * c)}\cdot0{,}693=${n(t)}\ \text{ms}$.`]; },
      () => { const e = pick([10, 12, 20, 24, 48]), u0 = pick([0, 2, 4, 6, 8]), R = pick([2, 4, 5, 10, 20]); const i0 = (e - u0) / R;
        const m = G.mc(i0, [e / R === i0 ? (e + u0) / R : e / R, u0 / R || e / R / 2, (e + u0) / R, 0], A);
        return ["M", r`In un circuito RC serie con $E=${e}\ \text{V}$ e $R=${R}\ \Omega$, il condensatore ha $u_C(0)=${u0}\ \text{V}$. Quanta corrente circola subito dopo la chiusura dell'interruttore?`, m.good, m.bad,
          r`$u_C$ non salta: $i(0^+)=\dfrac{E-u_C(0)}{R}=\dfrac{${e}-${u0}}{${R}}=${n(i0)}\ \text{A}$.`]; },
      () => { const e = pick([10, 12, 20, 24]), R = pick([1, 2, 5, 10]), k = pick([1, 2, 3]); const i = e / R * E(-k);
        const m = G.mc(i, [e / R, e / R * (1 - E(-k)), e / R * E(-1) / k, 0], A);
        return ["M", r`Un RC serie con $E=${e}\ \text{V}$, $R=${R}\ \Omega$ e condensatore scarico viene chiuso a $t=0$. Quanto vale la corrente a $t=${k === 1 ? "" : k}\tau$?`, m.good, m.bad,
          r`$i(t)=\dfrac ER\,e^{-t/\tau}=${n(e / R)}\,e^{-${k}}=${n(i)}\ \text{A}$.`]; },
      () => { const i0 = pick([1, 2, 5, 10]), l = pick([10, 20, 50, 100]), R = pick([5, 10, 20, 50]), t = pick([1, 2, 5, 10]); const tau = l / R; const i = i0 * (1 - E(-t / tau));
        const m = G.mc(i, [i0 * E(-t / tau), i0, i0 * t / tau > i0 ? i0 / 2 : i0 * t / tau, i0 * (1 - E(-tau / t))], A);
        return ["M", r`Un generatore di corrente $I_0=${i0}\ \text{A}$ alimenta il parallelo di $R=${R}\ \Omega$ e $L=${l}\ \text{mH}$, con $i_L(0)=0$. Quanto vale $i_L$ dopo $${t}\ \text{ms}$?`, m.good, m.bad,
          r`$\tau=L/R=${n(tau)}\ \text{ms}$; $i_L=I_0\bigl(1-e^{-t/\tau}\bigr)=${i0}\bigl(1-e^{-${n(t / tau)}}\bigr)=${n(i)}\ \text{A}$.`]; },
      () => { const e = pick([6, 12, 24, 48]), R = pick([2, 3, 4, 6, 8]), l = pick([10, 50, 100]);
        const m = G.mc(e / R, [e * R, 0, e / R / 2, e * l / R / 1000], A);
        return ["F", r`Un generatore $E=${e}\ \text{V}$ alimenta $R=${R}\ \Omega$ in serie a $L=${l}\ \text{mH}$. A che valore tende la corrente dopo il transitorio?`, m.good, m.bad,
          r`A regime l'induttore è un cortocircuito: $i_\infty=E/R=${n(e / R)}\ \text{A}$. L'induttanza cambia solo la velocità ($\tau=L/R$).`]; },
      () => { const a = pick([1, 2, 4.7, 10, 22]), b = pick([1, 2.2, 4.7, 10, 47]); const s = a * b / (a + b);
        const m = G.mc(s, [a + b, (a + b) / 2, a * b, Math.min(a, b) * 1.5], UF);
        return ["F", r`Due condensatori da $${n(a)}\ \mu\text{F}$ e $${n(b)}\ \mu\text{F}$ sono in serie. La capacità equivalente è:`, m.good, m.bad,
          r`$C_{eq}=\dfrac{C_1C_2}{C_1+C_2}=${n(s)}\ \mu\text{F}$, minore della più piccola.`]; },
      () => { const a = pick([1, 2.2, 4.7, 10]), b = pick([2, 4.7, 10, 22]), c = pick([1, 3.3, 10, 47]); const s = a + b + c;
        const m = G.mc(s, [1 / (1 / a + 1 / b + 1 / c), s / 3, a * b * c, a + b], UF);
        return ["F", r`Tre condensatori da $${n(a)}$, $${n(b)}$ e $${n(c)}\ \mu\text{F}$ sono in parallelo. La capacità equivalente è:`, m.good, m.bad, r`In parallelo le capacità si sommano: $${n(s)}\ \mu\text{F}$.`]; },
      () => { const a = pick([10, 20, 30, 60]), b = pick([10, 15, 30, 40]), ser = pick([true, false]); const res = ser ? a + b : a * b / (a + b);
        const m = G.mc(res, ser ? [a * b / (a + b), a * b, (a + b) / 2] : [a + b, a * b, (a + b) / 2], MH);
        return ["F", r`Due induttori non accoppiati da $${a}\ \text{mH}$ e $${b}\ \text{mH}$ sono ${ser ? "in serie" : "in parallelo"}. L'induttanza equivalente è:`, m.good, m.bad,
          ser ? r`In serie gli induttori si sommano, come le resistenze: $${a + b}\ \text{mH}$.` : r`In parallelo: $\dfrac{L_1L_2}{L_1+L_2}=${n(res)}\ \text{mH}$.`]; },
      () => { const c1 = pick([1, 2, 3, 5, 10]), c2 = pick([1, 2, 4, 6, 10]), uu = pick([12, 30, 60, 100]); const u1 = uu * c2 / (c1 + c2);
        const m = G.mc(u1, [uu * c1 / (c1 + c2), uu / 2 === u1 ? uu * 0.3 : uu / 2, uu, uu * c1 / c2], V);
        return ["M", r`Due condensatori scarichi, $C_1=${c1}\ \mu\text{F}$ e $C_2=${c2}\ \mu\text{F}$, in serie, vengono caricati sotto $${uu}\ \text{V}$. Quanto vale la tensione su $C_1$?`, m.good, m.bad,
          r`$U_1=U\dfrac{C_2}{C_1+C_2}=${uu}\cdot\dfrac{${c2}}{${c1 + c2}}=${n(u1)}\ \text{V}$: la tensione maggiore va sul condensatore più piccolo.`]; },
      () => { const c1 = pick([2, 3, 6, 10]), c2 = pick([3, 6, 10, 15]), uu = pick([12, 24, 60]); const q = c1 * c2 / (c1 + c2) * uu;
        const m = G.mc(q, [(c1 + c2) * uu, c1 * uu, c2 * uu, q / 2], UC);
        return ["M", r`Due condensatori scarichi da $${c1}\ \mu\text{F}$ e $${c2}\ \mu\text{F}$ in serie vengono caricati sotto $${uu}\ \text{V}$. Quanta carica si accumula su ciascuno?`, m.good, m.bad,
          r`La carica è la stessa: $Q=C_{eq}U=${n(c1 * c2 / (c1 + c2))}\ \mu\text{F}\cdot${uu}\ \text{V}=${n(q)}\ \mu\text{C}$.`]; },
      () => { const c = pick([10, 47, 100, 220, 470]), e = pick([5, 10, 12, 24]); const w = 0.5 * c * e * e / 1000;
        const m = G.mc(w, [2 * w, w / 2, w * 1000, c * e / 1000], MJ);
        return ["M", r`Un condensatore da $${c}\ \mu\text{F}$, scarico, viene caricato fino a $${e}\ \text{V}$ da un generatore ideale attraverso un resistore. Quanta energia si dissipa nel resistore?`, m.good, m.bad,
          r`Tanta quanta ne resta nel condensatore: $\tfrac12CE^2=${n(w)}\ \text{mJ}$. Il generatore ne eroga il doppio, $CE^2=${n(2 * w)}\ \text{mJ}$.`]; },
      () => { const c = pick([10, 47, 100, 220]), e = pick([5, 10, 12, 24]); const w = c * e * e / 1000;
        const m = G.mc(w, [w / 2, w / 4, w * 1000, c * e / 1000], MJ);
        return ["M", r`Un generatore ideale da $${e}\ \text{V}$ carica completamente, attraverso un resistore, un condensatore scarico da $${c}\ \mu\text{F}$. Quanta energia eroga il generatore?`, m.good, m.bad,
          r`$W_{gen}=E\,Q=E\cdot CE=CE^2=${n(w)}\ \text{mJ}$: metà resta nel condensatore, metà si dissipa.`]; },
      () => { const k = pick([2, 4, 5, 9, 10, 19]);
        const m = G.mc(k / (k + 1) * 100, [50, (1 - 1 / (k * k)) * 100, 100 / k, (k - 1) / k * 100], pctf);
        return ["D", r`Si carica un condensatore in $${k}$ gradini di tensione uguali, aspettando ogni volta l'equilibrio. Qual è il rendimento della carica?`, m.good, m.bad,
          r`$\eta=\dfrac{n}{n+1}=\dfrac{${k}}{${k + 1}}\approx${n(k / (k + 1) * 100)}\%$.`]; },
      () => { const R1 = pick([2, 4, 5, 10]), R2 = pick([4, 5, 10, 20]), c = pick([10, 20, 50, 100]); const tau = R1 * R2 / (R1 + R2) * c;
        const m = G.mc(tau, [(R1 + R2) * c, R1 * c, R2 * c, tau * 2], MS);
        return ["D", r`Un generatore $E$ con $R_1=${R1}\ \text{k}\Omega$ alimenta il parallelo di $R_2=${R2}\ \text{k}\Omega$ e $C=${c}\ \mu\text{F}$. Qual è la costante di tempo?`, m.good, m.bad,
          r`Spento $E$, il condensatore vede $R_1\parallel R_2=${n(R1 * R2 / (R1 + R2))}\ \text{k}\Omega$: $\tau=${n(tau)}\ \text{ms}$.`]; },
      () => { const e = pick([12, 20, 24, 30]), R1 = pick([2, 4, 5, 10]), R2 = pick([4, 5, 10, 20]); const v = e * R2 / (R1 + R2);
        const m = G.mc(v, [e, e * R1 / (R1 + R2), e / 2 === v ? e * 0.3 : e / 2, 0], V);
        return ["M", r`Un generatore $E=${e}\ \text{V}$ con $R_1=${R1}\ \Omega$ alimenta il parallelo di $R_2=${R2}\ \Omega$ e di un condensatore. A regime, quanto vale $u_C$?`, m.good, m.bad,
          r`A regime $C$ è un aperto: partitore $E\dfrac{R_2}{R_1+R_2}=${n(v)}\ \text{V}$.`]; },
      () => { const e = pick([10, 12, 20]), u0 = pick([2, 4, 5, 6]); const v = e + (u0 - e) * E(-1);
        const m = G.mc(v, [e * (1 - E(-1)), u0 + e * (1 - E(-1)), e * E(-1), u0 * E(-1)], V);
        return ["D", r`In un RC serie con $E=${e}\ \text{V}$ il condensatore parte da $u_C(0)=${u0}\ \text{V}$. Quanto vale $u_C$ dopo un tempo $\tau$?`, m.good, m.bad,
          r`$u_C=E+(u_0-E)e^{-1}=${e}+(${u0}-${e})\cdot0{,}368=${n(v)}\ \text{V}$.`]; },
      () => { const t95 = pick([15, 30, 60, 150, 300]); const tau = t95 / 3;
        const m = G.mc(tau, [t95, t95 / 5, t95 / 2, t95 * 0.63], MS);
        return ["M", r`Si osserva che un condensatore, in carica da zero, raggiunge il $95\%$ della tensione finale dopo circa $${t95}\ \text{ms}$. Quanto vale circa la costante di tempo?`, m.good, m.bad,
          r`Il $95\%$ si raggiunge a circa $3\tau$: $\tau\approx${t95}/3=${n(tau)}\ \text{ms}$.`]; },
      () => { const c = pick([10, 100, 470]), u0 = pick([10, 20, 50]); const w0 = 0.5 * c * u0 * u0 / 1000; const w = w0 * E(-2);
        const m = G.mc(w, [w0 * E(-1), w0 / 2, w0 * (1 - E(-1)), w0], MJ);
        return ["D", r`Un condensatore da $${c}\ \mu\text{F}$ carico a $${u0}\ \text{V}$ si scarica su un resistore. Quanta energia contiene ancora dopo un tempo $\tau=RC$?`, m.good, m.bad,
          r`$u=U_0e^{-1}$, quindi $W=\tfrac12Cu^2=W_0e^{-2}$: $${n(w0)}\cdot0{,}135=${n(w)}\ \text{mJ}$. L'energia decade con costante $\tau/2$.`]; },
      () => { const a = pick([10, 20, 50, 100]), R = pick([1, 2, 5, 10]), c = pick([10, 20, 100]), t = pick([0.5, 1, 2]); const tau = R * c / 1000; const v = a * (t - tau);
        const m = G.mc(v, [a * t, a * (t + tau), a * tau, a * (t - 2 * tau)], V);
        return ["D", r`Un RC con $R=${R}\ \text{k}\Omega$ e $C=${c}\ \mu\text{F}$ è alimentato dalla rampa $e_g=${a}\,t\ \text{V}$ ($t$ in secondi), partendo da zero. Quanto vale circa $u_C$ a $t=${n(t)}\ \text{s}$, a transitorio esaurito?`, m.good, m.bad,
          r`$RC=${n(tau)}\ \text{s}$; a regime $u_C\approx\alpha(t-RC)=${a}\cdot(${n(t)}-${n(tau)})=${n(v)}\ \text{V}$: la rampa in ritardo di $RC$.`]; },
      () => { const e = pick([5, 10, 12]), T = pick([1, 2, 5]), R = pick([1, 2, 10]), c = pick([1, 2, 10]); const tau = R * c; const v = e * (1 - E(-T / tau));
        const m = G.mc(v, [e, e * T / tau > e ? e * 0.5 : e * T / tau, e * E(-T / tau), 0], V);
        return ["M", r`Un impulso di $${e}\ \text{V}$ della durata di $${T}\ \text{ms}$ alimenta un RC ($R=${R}\ \text{k}\Omega$, $C=${c}\ \mu\text{F}$) inizialmente scarico. Quanto vale $u_C$ alla fine dell'impulso?`, m.good, m.bad,
          r`$\tau=${tau}\ \text{ms}$; $u_C(T)=E\bigl(1-e^{-T/\tau}\bigr)=${e}\bigl(1-e^{-${n(T / tau)}}\bigr)=${n(v)}\ \text{V}$. Poi si scarica verso zero.`]; },
      () => { const e = pick([5, 10]), tp = pick([0.5, 1, 2, 5]), rc = pick([1, 2, 5]); const x = E(-tp / rc); const u2 = e * (1 - x) / (1 + x);
        const m = G.mc(u2, [e, e * (1 - x), e * x, e / 2], V);
        return ["D", r`Un RC con $RC=${rc}\ \text{ms}$ è alimentato da un'onda quadra $\pm${e}\ \text{V}$ con semiperiodo $T/2=${n(tp)}\ \text{ms}$. A regime, qual è il massimo della tensione sul condensatore?`, m.good, m.bad,
          r`$U_2=E\dfrac{1-e^{-T/2RC}}{1+e^{-T/2RC}}$ con $e^{-${n(tp / rc)}}=${n(x)}$: $U_2=${n(u2)}\ \text{V}$.`]; },
      () => { const eps = pick([1, 2, 4, 10]), S2 = pick([10, 20, 50, 100]), d = pick([0.1, 0.2, 0.5, 1]); const c = 8.85e-12 * eps * S2 * 1e-4 / (d * 1e-3);
        const fmt = (x) => "$" + u(x * 1e12, r`\text{pF}`) + "$";
        const m = G.mc(c, [c * 10, c / 10, c * 100, 8.85e-12 * S2 * 1e-4 / (d * 1e-3)], fmt);
        return ["M", r`Un condensatore piano ha armature di $${S2}\ \text{cm}^2$ a distanza $${n(d)}\ \text{mm}$, con dielettrico di permettività relativa $${eps}$ ($\varepsilon_0=8{,}85\cdot10^{-12}\ \text{F/m}$). Quanto vale $C$?`, m.good, m.bad,
          r`$C=\varepsilon_0\varepsilon_r S/d=8{,}85\cdot10^{-12}\cdot${eps}\cdot${n(S2 * 1e-4)}/${n(d * 1e-3)}=${n(c * 1e12)}\ \text{pF}$.`]; },
      () => { const al = pick([50, 100, 200, 400]), N = pick([20, 50, 100, 200]); const l = al * N * N * 1e-9;
        const fmt = (x) => "$" + u(x * 1000, r`\text{mH}`) + "$";
        const m = G.mc(l, [al * N * 1e-9, l * 2, l / 4, l * 1000], fmt);
        return ["M", r`Un nucleo ha induttanza specifica $A_l=${al}\ \text{nH/spira}^2$. Che induttanza si ottiene avvolgendo $${N}$ spire?`, m.good, m.bad,
          r`$L=A_l\,N^2=${al}\cdot10^{-9}\cdot${N * N}=${n(l * 1000)}\ \text{mH}$.`]; },
      () => { const l = pick([10, 50, 100, 200]), i1 = pick([1, 2]), i2 = pick([3, 4, 5]); const dw = 0.5 * l * (i2 * i2 - i1 * i1);
        const m = G.mc(dw, [0.5 * l * (i2 - i1) * (i2 - i1), l * (i2 * i2 - i1 * i1), 0.5 * l * (i2 - i1), 0.5 * l * i2 * i2], MJ);
        return ["D", r`La corrente in un induttore da $${l}\ \text{mH}$ passa da $${i1}\ \text{A}$ a $${i2}\ \text{A}$. Quanta energia ha assorbito l'induttore?`, m.good, m.bad,
          r`$\Delta W=\tfrac12L\bigl(i_2^2-i_1^2\bigr)=\tfrac12\cdot${l}\cdot(${i2 * i2}-${i1 * i1})=${n(dw)}\ \text{mJ}$: conta solo lo stato iniziale e finale.`]; },
    ];
  })()
});
