registerTopic("trifase", {
  name: "Sistemi trifase",
  blurb: "Terna simmetrica, carico a stella e Millman, tensioni concatenate, potenza trifase, carico a triangolo, guasti, confronto con il monofase",
  questions: (() => {
    const n = G.n, u = G.u, int = G.int, pick = G.pick;
    const F = (unit) => (x) => "$" + u(x, unit) + "$";
    const V = F(r`\text{V}`), A = F(r`\text{A}`), W = F(r`\text{W}`), KW = F(r`\text{kW}`), KVAR = F(r`\text{kVAR}`), KVA = F(r`\text{kVA}`), O = F(r`\Omega`);
    const DEG = (x) => "$" + n(x, 3) + r`^\circ$`;
    const S3 = Math.sqrt(3), PI = Math.PI, hyp = Math.hypot;
    const num = (x) => "$" + n(x) + "$";
    return [
      /* ---------- perché il trifase, terna ---------- */
      ["F", r`Perché l'energia elettrica si produce e si distribuisce quasi sempre in trifase?`,
        r`perché a parità di potenza trasmessa serve meno materiale conduttore e i generatori e motori trifase sono semplici ed economici`, [r`perché il trifase non ha perdite`, r`perché il trifase funziona in continua`, r`perché il monofase non può superare i $230\ \text{V}$`],
        r`Il confronto a parità di potenza, tensione, fattore di potenza e perdite dà il $25\%$ di rame in meno.`],
      ["F", r`Qual è la sequenza tipica della rete elettrica dalla produzione all'utente?`,
        r`alternatore, trasformatore elevatore, linea AT, trasformatore AT/MT, linea MT, trasformatore MT/BT, utenze BT`, [r`alternatore, linea BT, trasformatore MT/AT, utenze AT`, r`alternatore, utenze BT, linea AT`, r`linea AT, alternatore, trasformatore BT/MT`],
        r`Si trasporta ad alta tensione per ridurre le perdite e si abbassa la tensione vicino agli utenti.`],
      ["F", r`Quando una terna di tensioni $\underline E_1$, $\underline E_2$, $\underline E_3$ si dice simmetrica?`,
        r`quando le tre tensioni hanno la stessa ampiezza e sono sfasate di $120^\circ$ una dall'altra`, [r`quando le tre tensioni sono uguali`, r`quando sono sfasate di $90^\circ$`, r`quando la loro somma è $3\hat E$`],
        r`Terna oraria: $\underline E_1=\hat E$, $\underline E_2=\hat Ee^{-j2\pi/3}$, $\underline E_3=\hat Ee^{-j4\pi/3}$.`],
      ["F", r`Quanto vale la somma delle tre tensioni di una terna simmetrica?`,
        r`zero`, [r`$3\hat E$`, r`$\sqrt3\,\hat E$`, r`$\hat E$`],
        r`Tre vettori di uguale modulo a $120^\circ$ formano un triangolo chiuso: $\underline E_1+\underline E_2+\underline E_3=0$.`],
      ["M", r`Che cos'è una terna omopolare?`,
        r`una terna di tre tensioni uguali tra loro (stessa ampiezza e stessa fase)`, [r`una terna con tensioni a $120^\circ$`, r`una terna con una tensione nulla`, r`una terna con tensioni in opposizione`],
        r`La sua somma è $3\underline E_0$, non zero.`],
      ["M", r`Che cosa distingue la terna "oraria" da quella "antioraria"?`,
        r`l'ordine di successione delle fasi (in quella antioraria è invertito)`, [r`l'ampiezza delle tensioni`, r`la frequenza`, r`il fatto che una sia omopolare`],
        r`Nella terna antioraria $\underline E_2$ anticipa $\underline E_1$ di $120^\circ$ invece di ritardare. Cambia per esempio il verso di rotazione di un motore.`],
      ["F", r`Quando un sistema trifase si dice simmetrico ed equilibrato?`,
        r`quando la terna di tensioni è simmetrica e le tre impedenze del carico sono uguali`, [r`quando le tre correnti sono nulle`, r`quando c'è il neutro`, r`quando il carico è puramente resistivo`],
        r`È il caso "facile" in cui ogni fase si studia da sola.`],

      /* ---------- stella ---------- */
      ["F", r`In un sistema a stella, che cosa sono le tensioni stellate e le correnti di linea?`,
        r`le tensioni tra ciascun filo e il centro stella, e le correnti nei tre fili`, [r`le tensioni tra due fili e le correnti nel neutro`, r`le tensioni dei generatori in serie e le correnti di cortocircuito`, r`le tensioni tra i centri stella e le correnti nelle impedenze a triangolo`],
        r`In un carico a stella la corrente di linea coincide con la corrente nell'impedenza di fase.`],
      ["M", r`In un carico a stella senza neutro, come si calcola la tensione tra il centro stella del carico $O'$ e quello dei generatori $O$?`,
        r`con Millman: $\underline U_{O'O}=\dfrac{\sum\underline E_k/\underline Z_k}{\sum1/\underline Z_k}$`, [r`$\underline U_{O'O}=\underline E_1+\underline E_2+\underline E_3$`, r`$\underline U_{O'O}=0$ sempre`, r`$\underline U_{O'O}=\sqrt3\,\underline E_1$`],
        r`I tre rami (generatore più impedenza) sono in parallelo tra $O$ e $O'$: è esattamente la situazione di Millman.`],
      ["M", r`In un sistema simmetrico ed equilibrato a stella, quanto vale $\underline U_{O'O}$?`,
        r`zero`, [r`$\hat E/2$`, r`$\sqrt3\,\hat E$`, r`$\hat E$`],
        r`Il numeratore di Millman è $\underline Z^{-1}(\underline E_1+\underline E_2+\underline E_3)=0$.`],
      ["M", r`Che cosa permette di fare $\underline U_{O'O}=0$ nel caso simmetrico ed equilibrato?`,
        r`studiare una sola fase come circuito monofase ($\underline I_1=\underline E_1/\underline Z$) e ottenere le altre ruotando di $120^\circ$`, [r`trascurare il carico`, r`considerare nulle le correnti`, r`sommare le tre impedenze in serie`],
        r`I due centri stella sono allo stesso potenziale: collegarli con un filo non cambierebbe nulla, e ogni fase è un circuito a sé.`],
      ["M", r`Nel sistema simmetrico ed equilibrato, le tre correnti di linea:`,
        r`formano anch'esse una terna simmetrica, con somma nulla`, [r`sono uguali tra loro`, r`hanno somma pari a $3\hat I$`, r`sono nulle`],
        r`$\underline I_k=\underline E_k/\underline Z$: stessa ampiezza, sfasate di $120^\circ$.`],
      ["M", r`In un sistema simmetrico ed equilibrato (terna oraria) si è calcolato $\underline I_1$. Come si ottiene $\underline I_2$?`,
        r`$\underline I_2=\underline I_1\,e^{-j2\pi/3}$ (stessa ampiezza, ritardata di $120^\circ$)`, [r`$\underline I_2=-\underline I_1$`, r`$\underline I_2=\underline I_1\,e^{+j\pi/6}$`, r`$\underline I_2=\sqrt3\,\underline I_1$`],
        r`Ogni grandezza della fase 2 è quella della fase 1 ruotata di $-120^\circ$ (e di $-240^\circ$ per la fase 3).`],
      ["D", r`In un sistema a tre fili (senza neutro), che cosa vale sempre per le tre correnti di linea, anche con carico squilibrato?`,
        r`$\underline I_1+\underline I_2+\underline I_3=0$`, [r`$\hat I_1=\hat I_2=\hat I_3$`, r`$\underline I_1=\underline I_2=\underline I_3$`, r`$\underline I_1+\underline I_2+\underline I_3=\underline U_{O'O}/\underline Z$`],
        r`KCL sul centro stella del carico (o su una superficie che taglia i tre fili).`],
      ["D", r`Un carico a stella simmetrico ed equilibrato ha il neutro collegato al centro stella dei generatori. Quanta corrente passa nel neutro?`,
        r`nessuna`, [r`$3\hat I$`, r`$\hat I$`, r`$\sqrt3\,\hat I$`],
        r`La corrente nel neutro è la somma delle tre correnti di linea, che formano una terna simmetrica.`],
      ["M", r`Con un carico squilibrato a stella e senza neutro, che cosa succede in generale?`,
        r`$\underline U_{O'O}\neq0$: le tensioni sulle tre impedenze non sono più le stellate del generatore`, [r`le correnti si annullano`, r`le tensioni stellate dei generatori cambiano`, r`il sistema diventa monofase`],
        r`Si risolve con Millman e poi $\underline I_k=(\underline E_k-\underline U_{O'O})/\underline Z_k$.`],

      /* ---------- concatenate ---------- */
      ["F", r`Come si definiscono le tensioni concatenate (o di linea)?`,
        r`come differenze delle stellate: $\underline U_{12}=\underline E_1-\underline E_2$, $\underline U_{23}=\underline E_2-\underline E_3$, $\underline U_{31}=\underline E_3-\underline E_1$`, [r`come somme delle stellate`, r`come le stellate moltiplicate per $3$`, r`come le tensioni tra ciascun filo e terra`],
        r`Sono le tensioni tra due fili di linea.`],
      ["F", r`In una terna simmetrica, che rapporto c'è tra l'ampiezza delle concatenate e quella delle stellate?`,
        r`$\hat U=\sqrt3\,\hat E$`, [r`$\hat U=\hat E/\sqrt3$`, r`$\hat U=3\hat E$`, r`$\hat U=2\hat E$`],
        r`$|\underline E_1-\underline E_2|=2\hat E\cos30^\circ=\sqrt3\,\hat E$. Vale anche per i valori efficaci.`],
      ["M", r`Che sfasamento c'è tra la concatenata $\underline U_{12}$ e la stellata $\underline E_1$ in una terna simmetrica oraria?`,
        r`$\underline U_{12}$ anticipa $\underline E_1$ di $30^\circ$`, [r`$\underline U_{12}$ ritarda $\underline E_1$ di $30^\circ$`, r`sono in fase`, r`$\underline U_{12}$ anticipa di $120^\circ$`],
        r`$\underline U_{12}=\sqrt3\,\hat E\,e^{j\pi/6}$ se $\underline E_1=\hat E$.`],
      ["F", r`La rete di bassa tensione italiana si indica come "$230/400\ \text{V}$". Che cosa significano i due numeri?`,
        r`$230\ \text{V}$ efficaci di tensione stellata (fase-neutro) e $400\ \text{V}$ efficaci di concatenata (fase-fase)`, [r`$230\ \text{V}$ di picco e $400\ \text{V}$ efficaci`, r`$230\ \text{V}$ in monofase e $400\ \text{V}$ in continua`, r`tensione minima e massima ammesse`],
        r`$230\cdot\sqrt3\approx400$.`],
      ["M", r`Quanto vale sempre la somma delle tre tensioni concatenate $\underline U_{12}+\underline U_{23}+\underline U_{31}$?`,
        r`zero, qualunque siano le stellate`, [r`zero solo se la terna è simmetrica`, r`$\sqrt3\,\hat E$`, r`$3\underline E_0$`],
        r`È la KVL sulla maglia dei tre fili: $(\underline E_1-\underline E_2)+(\underline E_2-\underline E_3)+(\underline E_3-\underline E_1)=0$.`],
      ["D", r`Note le tre concatenate, le stellate sono determinate in modo univoco?`,
        r`no: sono determinate solo a meno di una terna omopolare (si può aggiungere uno stesso $\underline E_0$ a tutte)`, [r`sì, sempre`, r`sì, se la terna è oraria`, r`no: le concatenate non dipendono dalle stellate`],
        r`$(\underline E_1+\underline E_0)-(\underline E_2+\underline E_0)=\underline E_1-\underline E_2$: le differenze non cambiano.`],
      ["M", r`Tra un filo di fase e il neutro di un impianto domestico italiano si misura circa:`,
        r`$230\ \text{V}$ efficaci`, [r`$400\ \text{V}$ efficaci`, r`$325\ \text{V}$ efficaci`, r`$133\ \text{V}$ efficaci`],
        r`È una tensione stellata; tra due fasi si misurano $400\ \text{V}$.`],

      /* ---------- potenza ---------- */
      ["F", r`La potenza attiva assorbita da un carico trifase equilibrato, con $U$ e $I$ efficaci di linea, è:`,
        r`$P=\sqrt3\,U\,I\cos\varphi$`, [r`$P=3\,U\,I\cos\varphi$`, r`$P=U\,I\cos\varphi$`, r`$P=\sqrt3\,U\,I$`],
        r`Equivale a $3\,E\,I\cos\varphi$ con $E=U/\sqrt3$ stellata.`],
      ["M", r`Nella formula $P=\sqrt3\,UI\cos\varphi$, che cosa è l'angolo $\varphi$?`,
        r`lo sfasamento tra tensione stellata e corrente di linea, cioè l'argomento dell'impedenza di fase`, [r`lo sfasamento tra concatenata e corrente di linea`, r`l'angolo tra due concatenate`, r`sempre $30^\circ$`],
        r`Un errore tipico è usare l'angolo tra $\underline U_{12}$ e $\underline I_1$, che differisce di $30^\circ$.`],
      ["M", r`Com'è la potenza complessa totale di un carico trifase equilibrato rispetto a quella di una fase?`,
        r`tre volte quella di una fase: $\underline S=3\underline S_m$`, [r`uguale`, r`$\sqrt3$ volte`, r`la metà`],
        r`Le tre fasi assorbono la stessa potenza.`],
      ["M", r`Con i valori di picco $\hat E$ (stellata) e $\hat I$, la potenza attiva trifase equilibrata è:`,
        r`$P=\tfrac32\hat E\hat I\cos\varphi=\tfrac{\sqrt3}2\hat U\hat I\cos\varphi$`, [r`$P=3\hat E\hat I\cos\varphi$`, r`$P=\tfrac12\hat E\hat I\cos\varphi$`, r`$P=\sqrt3\hat U\hat I\cos\varphi$`],
        r`$3\cdot\tfrac12\hat E\hat I\cos\varphi$, e $\hat E=\hat U/\sqrt3$.`],
      ["M", r`La potenza reattiva e quella apparente di un carico trifase equilibrato (valori efficaci di linea) sono:`,
        r`$Q=\sqrt3\,UI\sin\varphi$ e $S=\sqrt3\,UI$`, [r`$Q=3UI\sin\varphi$ e $S=3UI$`, r`$Q=\sqrt3\,UI\cos\varphi$ e $S=UI$`, r`$Q=UI\sin\varphi$ e $S=\sqrt3\,UI\cos\varphi$`],
        r`Stessa struttura della potenza attiva.`],
      ["M", r`Per misurare la potenza di un carico trifase a tre fili (anche squilibrato) bastano:`,
        r`due wattmetri in inserzione Aron`, [r`tre wattmetri sempre`, r`un solo wattmetro`, r`quattro wattmetri`],
        r`È un tripolo: $P=W_1+W_2$ con un filo come comune.`],

      /* ---------- triangolo ---------- */
      ["F", r`In un carico a triangolo, ogni impedenza è sottoposta a:`,
        r`una tensione concatenata`, [r`una tensione stellata`, r`la somma delle tre stellate`, r`la tensione tra i due centri stella`],
        r`Le impedenze sono collegate direttamente tra due fili di linea.`],
      ["F", r`In un carico a triangolo, che differenza c'è tra correnti di fase e correnti di linea?`,
        r`le correnti di fase circolano nelle impedenze ($\underline J_{12}$...), quelle di linea nei fili che arrivano al carico ($\underline I_1$...)`, [r`sono la stessa cosa`, r`le correnti di fase sono nei fili, quelle di linea nelle impedenze`, r`le correnti di linea sono sempre nulle`],
        r`Nella stella coincidono; nel triangolo no.`],
      ["M", r`In un carico a triangolo, come si ottiene la corrente di linea $\underline I_1$ dalle correnti di fase?`,
        r`$\underline I_1=\underline J_{12}-\underline J_{31}$`, [r`$\underline I_1=\underline J_{12}+\underline J_{31}$`, r`$\underline I_1=\underline J_{12}$`, r`$\underline I_1=\sqrt3\,\underline J_{23}$`],
        r`KCL al vertice 1 del triangolo: entra $\underline I_1$, escono $\underline J_{12}$ verso 2 e $-\underline J_{31}$ (cioè entra $\underline J_{31}$ da 3).`],
      ["M", r`In un carico a triangolo equilibrato con tensioni simmetriche, le correnti di linea rispetto a quelle di fase sono:`,
        r`$\sqrt3$ volte più grandi`, [r`uguali`, r`$\sqrt3$ volte più piccole`, r`$3$ volte più grandi`],
        r`$\hat I=\sqrt3\,\hat J$, con $\hat J=\hat U/|\underline Z|$.`],
      ["M", r`Lo stesso carico (tre impedenze $\underline Z$) viene collegato prima a stella e poi a triangolo alla stessa rete. Come cambia la potenza assorbita?`,
        r`a triangolo è tre volte quella a stella`, [r`è la stessa`, r`a triangolo è $\sqrt3$ volte`, r`a triangolo è un terzo`],
        r`A triangolo ogni impedenza vede $\sqrt3$ volte la tensione: potenza per impedenza $\times3$. La corrente di linea è anch'essa tre volte.`],
      ["M", r`Un carico a triangolo equilibrato con impedenza $\underline Z_\Delta$ per lato equivale, visto dalla linea, a una stella equilibrata con impedenza:`,
        r`$\underline Z_Y=\underline Z_\Delta/3$`, [r`$\underline Z_Y=3\underline Z_\Delta$`, r`$\underline Z_Y=\underline Z_\Delta$`, r`$\underline Z_Y=\underline Z_\Delta/\sqrt3$`],
        r`È la trasformazione triangolo-stella nel caso simmetrico, valida anche con impedenze complesse.`],
      ["D", r`Per un carico a triangolo equilibrato, la potenza complessa totale si può scrivere:`,
        r`$\underline S=3\cdot\tfrac12\underline U_{12}\,\underline J_{12}^{*}$`, [r`$\underline S=\tfrac12\underline U_{12}\,\underline I_1^{*}$`, r`$\underline S=3\cdot\tfrac12\underline E_1\,\underline J_{12}^{*}$`, r`$\underline S=\sqrt3\cdot\tfrac12\underline U_{12}\,\underline J_{12}$`],
        r`Ogni lato assorbe $\tfrac12\underline U_{12}\underline J_{12}^*$ (sua tensione per sua corrente): tre lati uguali.`],
      ["D", r`In un carico a triangolo, qual è l'angolo $\varphi$ che compare in $P=\tfrac32\hat U\hat J\cos\varphi$?`,
        r`l'argomento dell'impedenza di lato, cioè lo sfasamento tra concatenata e corrente di fase`, [r`lo sfasamento tra stellata e corrente di fase`, r`lo sfasamento tra concatenata e corrente di linea`, r`sempre $30^\circ$`],
        r`Ogni impedenza ha la sua tensione (concatenata) e la sua corrente (di fase): lo sfasamento tra le due è $\arg\underline Z$. Con i valori di linea si ritrova $P=\sqrt3UI\cos\varphi$ con lo stesso $\varphi$.`],

      /* ---------- guasti ---------- */
      ["M", r`Carico a stella senza neutro, $\underline Z_1=\underline Z_2=\underline Z$, la fase 3 si interrompe. Quanto vale $\underline U_{O'O}$?`,
        r`$\dfrac{\underline E_1+\underline E_2}{2}=-\dfrac{\underline E_3}{2}$`, [r`$0$`, r`$\underline E_3$`, r`$-\underline E_3$`],
        r`Millman con solo due rami uguali: la media di $\underline E_1$ ed $\underline E_2$, che per la terna simmetrica è $-\underline E_3/2$.`],
      ["M", r`Con la fase 3 interrotta (stella senza neutro, $\underline Z_1=\underline Z_2$), che tensione hanno le due impedenze rimaste?`,
        r`ciascuna metà della concatenata $\underline U_{12}$, cioè $\hat U/2$ di ampiezza`, [r`la stellata $\hat E$`, r`la concatenata intera`, r`zero`],
        r`Le due impedenze sono in serie sotto $\underline U_{12}$: $\hat U/2=\tfrac{\sqrt3}2\hat E\approx0{,}87\,\hat E$, una sottotensione.`],
      ["M", r`Carico a stella senza neutro, la fase 3 va in cortocircuito. Quanto vale $\underline U_{O'O}$?`,
        r`$\underline E_3$`, [r`$0$`, r`$-\underline E_3/2$`, r`$\sqrt3\,\underline E_3$`],
        r`Il centro stella del carico si porta al potenziale del filo 3.`],
      ["M", r`Con la fase 3 in cortocircuito (stella senza neutro), che tensione hanno le impedenze delle fasi 1 e 2?`,
        r`la concatenata intera: $\sqrt3$ volte la tensione normale`, [r`la metà della concatenata`, r`la stellata, come prima`, r`zero`],
        r`$\underline U_{1O'}=\underline E_1-\underline E_3$: una forte sovratensione.`],
      ["D", r`Con la fase 3 in cortocircuito (stella senza neutro, impedenze $\underline Z$ sulle fasi 1 e 2), quanto vale la corrente nel filo 3?`,
        r`$\underline I_3=-(\underline I_1+\underline I_2)=3\underline E_3/\underline Z$, cioè tre volte la corrente normale`, [r`$\underline I_3=\underline E_3/\underline Z$`, r`$\underline I_3=0$`, r`$\underline I_3=\sqrt3\,\underline E_3/\underline Z$`],
        r`$\underline I_1+\underline I_2=(\underline E_1+\underline E_2-2\underline E_3)/\underline Z=-3\underline E_3/\underline Z$; la KCL dà $\underline I_3=+3\underline E_3/\underline Z$ (nelle slide c'è un refuso di segno).`],
      ["M", r`Qual è la morale dei guasti su una fase in un carico a stella senza neutro?`,
        r`il sistema diventa disimmetrico e le fasi sane subiscono sovratensioni o sottotensioni`, [r`le fasi sane non risentono del guasto`, r`tutte le correnti si annullano`, r`la potenza totale resta invariata`],
        r`Senza neutro il centro stella del carico si sposta; con il neutro (di impedenza trascurabile) ogni fase resterebbe alla sua stellata.`],
      ["D", r`Un carico a stella squilibrato è collegato con il neutro (impedenza nulla) al centro stella dei generatori. Che tensione ha ciascuna impedenza?`,
        r`la propria tensione stellata: il neutro impone $\underline U_{O'O}=0$ e le fasi diventano indipendenti`, [r`la concatenata`, r`una tensione che dipende dalle altre due impedenze`, r`zero`],
        r`Il neutro fissa il potenziale del centro stella; nel neutro circola la somma delle tre correnti, non più nulla.`],

      /* ---------- trifase vs monofase ---------- */
      ["M", r`A parità di potenza attiva, tensione di linea e fattore di potenza, che rapporto c'è tra la corrente di linea di un sistema monofase e di uno trifase?`,
        r`$I_m/I_t=\sqrt3$`, [r`$I_m/I_t=3$`, r`$I_m/I_t=1/\sqrt3$`, r`$I_m/I_t=1$`],
        r`$\hat I_t=\dfrac{2P}{\sqrt3\hat U\cos\varphi}$, $\hat I_m=\dfrac{2P}{\hat U\cos\varphi}$.`],
      ["M", r`Imponendo anche le stesse perdite in linea, che rapporto c'è tra le resistenze di un conduttore trifase e di uno monofase?`,
        r`$R_t=2R_m$, cioè i conduttori trifase possono avere metà sezione`, [r`$R_t=R_m/2$`, r`$R_t=3R_m$`, r`$R_t=R_m$`],
        r`$3\cdot\tfrac12R_t\hat I_t^2=2\cdot\tfrac12R_m(3\hat I_t^2)\Rightarrow R_t=2R_m$; con $R=\rho l/S$, $S_t=S_m/2$.`],
      ["M", r`Quanto materiale conduttore usa una linea trifase rispetto a una monofase, a parità di potenza, tensione, fattore di potenza e perdite?`,
        r`il $75\%$`, [r`il $50\%$`, r`il $100\%$`, r`il $150\%$`],
        r`$\dfrac{V_t}{V_m}=\dfrac{3S_tl}{2S_ml}=\dfrac{3\cdot\frac12S_m}{2S_m}=\dfrac34$.`],
      ["D", r`Nel confronto rame trifase/monofase, perché la linea trifase ha tre conduttori e quella monofase due?`,
        r`il trifase senza neutro usa tre fili di fase; il monofase ha andata e ritorno`, [r`perché il trifase ha anche il neutro e la terra`, r`perché il monofase non ha ritorno`, r`perché nel trifase ogni fase ha andata e ritorno`],
        r`Nel caso equilibrato il neutro non porta corrente e si può omettere.`],

      ["F", r`Di quanti gradi sono sfasate tra loro le tensioni di una terna simmetrica?`,
        r`$120^\circ$`, [r`$90^\circ$`, r`$60^\circ$`, r`$180^\circ$`],
        r`$360^\circ/3=120^\circ$, cioè $2\pi/3$ radianti.`],
      ["F", r`Quanti conduttori ha una linea trifase a stella senza neutro, e quanti con il neutro?`,
        r`tre senza neutro, quattro con il neutro`, [r`sei e sette`, r`due e tre`, r`tre in entrambi i casi`],
        r`I tre fili di fase più, eventualmente, il neutro collegato al centro stella.`],
      ["F", r`Tra quali punti si misura una tensione concatenata?`,
        r`tra due fili di fase`, [r`tra un filo di fase e il neutro`, r`tra il neutro e la terra`, r`tra i due centri stella`],
        r`La stellata è tra fase e centro stella (o neutro).`],
      ["M", r`In un carico a stella, che relazione c'è tra corrente di linea e corrente nell'impedenza di fase?`,
        r`coincidono`, [r`la corrente di linea è $\sqrt3$ volte quella di fase`, r`la corrente di fase è $\sqrt3$ volte quella di linea`, r`sono sfasate di $30^\circ$`],
        r`Ogni filo di linea arriva direttamente a una sola impedenza.`],
      ["M", r`A che cosa serve il neutro nella distribuzione in bassa tensione?`,
        r`a rendere disponibile la tensione stellata ($230\ \text{V}$) per le utenze monofase e a tenere fermo il centro stella con carichi squilibrati`, [r`a raddoppiare la potenza disponibile`, r`a portare la corrente di guasto verso terra`, r`a ridurre la frequenza`],
        r`Le utenze domestiche si collegano tra una fase e il neutro; distribuendole sulle tre fasi si cerca di equilibrare il carico.`],
      ["M", r`Perché le utenze monofase di un quartiere si distribuiscono il più possibile in modo uniforme sulle tre fasi?`,
        r`per avvicinarsi a un carico trifase equilibrato, con corrente nel neutro piccola e tensioni regolari`, [r`per aumentare la tensione di ciascuna utenza`, r`perché una fase sola non può alimentare più di un'utenza`, r`per ridurre la frequenza di rete`],
        r`Con carico equilibrato la somma delle correnti di fase (corrente di neutro) tende a zero.`],
      ["M", r`Nel caso simmetrico ed equilibrato, che cos'è il "circuito monofase equivalente"?`,
        r`il circuito di una sola fase (stellata del generatore e impedenza di fase) da cui si ricavano tutte le grandezze`, [r`un circuito con le tre impedenze in serie`, r`il circuito tra due fili di linea`, r`il circuito del neutro`],
        r`Se il carico è a triangolo si passa prima alla stella equivalente ($\underline Z/3$).`],
      ["D", r`In un carico a triangolo equilibrato (terna oraria), che sfasamento c'è tra la corrente di linea $\underline I_1$ e la corrente di fase $\underline J_{12}$?`,
        r`$\underline I_1$ ritarda $\underline J_{12}$ di $30^\circ$ (ed è $\sqrt3$ volte più grande)`, [r`$\underline I_1$ anticipa $\underline J_{12}$ di $30^\circ$`, r`sono in fase`, r`sono sfasate di $120^\circ$`],
        r`$\underline I_1=\underline J_{12}-\underline J_{31}=\underline J_{12}(1-e^{j2\pi/3})=\sqrt3\,\underline J_{12}\,e^{-j\pi/6}$.`],
      ["D", r`Per un carico a triangolo equilibrato, la potenza calcolata come $\tfrac32\hat U\hat J\cos\varphi$ coincide con $\sqrt3\,UI\cos\varphi$ (valori efficaci di linea)?`,
        r`sì: con $\hat J=\hat I/\sqrt3$ e $\hat U\hat I/2=UI$ si ottiene la stessa espressione`, [r`no, differiscono di un fattore $\sqrt3$`, r`no, differiscono di un fattore 3`, r`sì, ma solo con carico resistivo`],
        r`$\tfrac32\hat U\dfrac{\hat I}{\sqrt3}\cos\varphi=\tfrac{\sqrt3}{2}\hat U\hat I\cos\varphi=\sqrt3\,UI\cos\varphi$.`],
      ["D", r`Con la stessa sezione dei conduttori e la stessa potenza trasmessa (stessi $U$ e $\cos\varphi$), quanto valgono le perdite di una linea trifase rispetto a una monofase?`,
        r`la metà`, [r`le stesse`, r`un terzo`, r`il doppio`],
        r`$3RI_t^2$ contro $2R(\sqrt3I_t)^2=6RI_t^2$: rapporto $1/2$.`],
      ["M", r`Che cosa vale la somma delle tre tensioni di una terna omopolare $\underline E_0$?`,
        r`$3\underline E_0$`, [r`zero`, r`$\sqrt3\,\underline E_0$`, r`$\underline E_0$`],
        r`Sono tre tensioni uguali: non si annullano.`],

      /* ---------- GENERATE ---------- */
      () => { const I = pick([17.3, 20, 34.6, 50, 86.6]);
        const m = G.mc(I / S3, [I * S3, I / 3, I, I * 3], A);
        return ["M", r`Un carico a triangolo equilibrato assorbe $${n(I)}\ \text{A}$ di linea. Quanto vale la corrente in ciascuna impedenza?`, m.good, m.bad, r`$J=I/\sqrt3=${n(I / S3)}\ \text{A}$.`]; },
      () => { const uu = pick([400, 690]), P = pick([6, 12, 24, 30]), c = pick([0.8, 0.9, 1]); const J = P * 1000 / (3 * uu * c);
        const m = G.mc(J, [P * 1000 / (S3 * uu * c), P * 1000 / (uu * c), J * 3, P * 1000 / (3 * uu)], A);
        return ["D", r`Un carico a triangolo equilibrato assorbe $${P}\ \text{kW}$ a $${uu}\ \text{V}$ concatenati con $\cos\varphi=${n(c)}$. Qual è la corrente in ciascuna impedenza?`, m.good, m.bad,
          r`Ogni lato assorbe $P/3$ sotto la concatenata: $J=\dfrac{P}{3U\cos\varphi}=${n(J)}\ \text{A}$ (la corrente di linea è $\sqrt3$ volte).`]; },
      () => { const uu = pick([400, 690]), I = pick([5, 10, 20, 25]); const Z = uu / (S3 * I);
        const m = G.mc(Z, [uu / I, S3 * uu / I, uu / (3 * I), Z * 2], O);
        return ["M", r`Un carico a stella equilibrato, alimentato a $${uu}\ \text{V}$ concatenati, assorbe $${I}\ \text{A}$ di linea. Qual è il modulo dell'impedenza di fase?`, m.good, m.bad,
          r`Ogni impedenza vede la stellata $E=U/\sqrt3=${n(uu / S3)}\ \text{V}$: $|\underline Z|=E/I=${n(Z)}\ \Omega$.`]; },
      () => { const uu = pick([400, 690]), I = pick([10, 17.3, 34.6]); const Z = uu / (I / S3);
        const m = G.mc(Z, [uu / I, uu / (S3 * I), Z / 3, Z * S3], O);
        return ["D", r`Un carico a triangolo equilibrato, alimentato a $${uu}\ \text{V}$ concatenati, assorbe $${n(I)}\ \text{A}$ di linea. Qual è il modulo dell'impedenza di ciascun lato?`, m.good, m.bad,
          r`$J=I/\sqrt3=${n(I / S3)}\ \text{A}$; $|\underline Z|=U/J=${n(Z)}\ \Omega$.`]; },
      () => { const uu = pick([400, 690]), z = pick([10, 20, 23, 40]); const I = uu / (2 * z);
        const m = G.mc(I, [uu / (S3 * z), uu / z, uu / (3 * z), 0], A);
        return ["D", r`Carico a stella senza neutro, impedenze di modulo $${z}\ \Omega$, rete a $${uu}\ \text{V}$ concatenati. Si interrompe la fase 3. Quanta corrente efficace circola nelle fasi 1 e 2?`, m.good, m.bad,
          r`Le due impedenze sono in serie sotto $U_{12}$: $I=\dfrac{U}{2|\underline Z|}=${n(I)}\ \text{A}$ (circa l'$87\%$ della corrente normale $${n(uu / (S3 * z))}\ \text{A}$, se il carico è resistivo).`]; },
      () => { const e = pick([127, 230]);
        const m = G.mc(e / 2, [e, e * S3, 0, e * S3 / 2], V);
        return ["M", r`Carico a stella senza neutro con impedenze uguali, stellate di $${e}\ \text{V}$ efficaci. Si interrompe la fase 3. Quanto vale il valore efficace di $\underline U_{O'O}$?`, m.good, m.bad,
          r`$\underline U_{O'O}=-\underline E_3/2$: $${n(e / 2)}\ \text{V}$.`]; },
      () => { const P = pick([3, 6, 9, 12, 30]);
        const m = G.mc(P / 3, [P, P / S3, P * 3, P / 2], KW);
        return ["F", r`Un carico trifase equilibrato assorbe in totale $${P}\ \text{kW}$. Quanto assorbe ciascuna fase?`, m.good, m.bad, r`In un carico equilibrato le tre fasi assorbono uguale: $P/3=${n(P / 3)}\ \text{kW}$.`]; },
      () => { const eh = pick([100, 325, 400]);
        const m = G.mc(eh * S3, [eh / S3, eh * Math.SQRT2, eh * 3, eh * 2], V);
        return ["F", r`Le tensioni stellate di una terna simmetrica hanno ampiezza $\hat E=${eh}\ \text{V}$. Qual è l'ampiezza delle concatenate?`, m.good, m.bad, r`$\hat U=\sqrt3\,\hat E=${n(eh * S3)}\ \text{V}$ (vale per picchi ed efficaci).`]; },
      () => { const eh = pick([100, 200, 325]), ih = pick([2, 5, 10]), c = pick([0.6, 0.8, 1]); const P = 1.5 * eh * ih * c;
        const m = G.mc(P, [3 * eh * ih * c, 0.5 * eh * ih * c, S3 * eh * ih * c, P * S3], W);
        return ["M", r`In un carico trifase equilibrato le stellate hanno ampiezza $${eh}\ \text{V}$ e le correnti di linea $${ih}\ \text{A}$, con $\cos\varphi=${n(c)}$. Quanta potenza attiva totale?`, m.good, m.bad,
          r`Con i picchi: $P=\tfrac32\hat E\hat I\cos\varphi=\tfrac32\cdot${eh}\cdot${ih}\cdot${n(c)}=${n(P)}\ \text{W}$.`]; },
      () => { const P = pick([10, 20, 50, 100]), c1 = pick([0.7, 0.75, 0.8]), c2 = pick([0.9, 0.95]); const t1 = Math.tan(Math.acos(c1)), t2 = Math.tan(Math.acos(c2)); const Qc = P * (t1 - t2);
        const m = G.mc(Qc, [P * t1, P * (c2 - c1), Qc / 3, Qc * S3], KVAR);
        return ["M", r`Un impianto trifase assorbe $${P}\ \text{kW}$ con $\cos\varphi=${n(c1)}$. Quanta potenza reattiva deve fornire la batteria di condensatori per portarlo a $${n(c2)}$?`, m.good, m.bad,
          r`$|Q_C|=P(\tan\varphi-\tan\varphi')=${P}(${n(t1)}-${n(t2)})=${n(Qc)}\ \text{kVAR}$ (in totale, sulle tre fasi).`]; },
      () => { const Qc = pick([5, 10, 20, 30]), uu = 400; const e = uu / S3; const C = Qc * 1000 / (3 * 2 * PI * 50 * e * e) * 1e6;
        const m = G.mc(C, [Qc * 1000 / (2 * PI * 50 * e * e) * 1e6, Qc * 1000 / (3 * 2 * PI * 50 * uu * uu) * 1e6, C * 3, C / S3], F(r`\mu\text{F}`));
        return ["D", r`Una batteria di condensatori a stella deve fornire $${Qc}\ \text{kVAR}$ in totale su una rete a $400\ \text{V}$ concatenati, $50\ \text{Hz}$. Quale capacità per fase?`, m.good, m.bad,
          r`Ogni condensatore vede la stellata $E=230{,}9\ \text{V}$ e fornisce $Q_C/3$: $C=\dfrac{Q_C}{3\omega E^2}=${n(C)}\ \mu\text{F}$.`]; },
      () => { const Qc = pick([5, 10, 20, 30]), uu = 400; const C = Qc * 1000 / (3 * 2 * PI * 50 * uu * uu) * 1e6;
        const m = G.mc(C, [C * 3, Qc * 1000 / (2 * PI * 50 * uu * uu) * 1e6, C * S3, C / 3], F(r`\mu\text{F}`));
        return ["D", r`Una batteria di condensatori a triangolo deve fornire $${Qc}\ \text{kVAR}$ in totale su una rete a $400\ \text{V}$ concatenati, $50\ \text{Hz}$. Quale capacità per lato?`, m.good, m.bad,
          r`Ogni condensatore vede la concatenata $400\ \text{V}$: $C=\dfrac{Q_C}{3\omega U^2}=${n(C)}\ \mu\text{F}$, un terzo di quella necessaria a stella.`]; },
      () => { const im = pick([10, 20, 30]); const lossRatio = 0.5;
        const pl = pick([200, 300, 600]);
        const m = G.mc(pl * lossRatio, [pl, pl / 3, pl * 2, pl * 0.75], W);
        return ["D", r`Una linea monofase perde $${pl}\ \text{W}$. Una linea trifase con conduttori della stessa sezione e lunghezza trasmette la stessa potenza (stessa tensione di linea e stesso $\cos\varphi$). Quanto perde?`, m.good, m.bad,
          r`$I_t=I_m/\sqrt3$: perdite $3RI_t^2=RI_m^2$, contro $2RI_m^2$ del monofase. Metà: $${n(pl / 2)}\ \text{W}$.`]; },

      () => { const e = pick([127, 220, 230, 400, 5774, 11547]);
        const m = G.mc(e * S3, [e / S3, e * 3, e * 2, e * Math.SQRT2], V);
        return ["F", r`Una terna simmetrica ha tensioni stellate di $${e}\ \text{V}$ efficaci. Quanto valgono le concatenate?`, m.good, m.bad, r`$U=\sqrt3\,E=${n(e * S3)}\ \text{V}$.`]; },
      () => { const uu = pick([380, 400, 690, 6000, 15000, 20000]);
        const m = G.mc(uu / S3, [uu * S3, uu / 3, uu / 2, uu / Math.SQRT2], V);
        return ["F", r`Una linea trifase ha tensione concatenata di $${uu}\ \text{V}$ efficaci. Quanto vale la tensione stellata?`, m.good, m.bad, r`$E=U/\sqrt3=${n(uu / S3)}\ \text{V}$.`]; },
      () => { const uu = pick([400, 690, 6000]), I = pick([10, 16, 25, 50, 100]), c = pick([0.8, 0.85, 0.9, 1]); const P = S3 * uu * I * c / 1000;
        const m = G.mc(P, [3 * uu * I * c / 1000, uu * I * c / 1000, S3 * uu * I / 1000, P / S3], KW);
        return ["M", r`Un carico trifase equilibrato è alimentato a $${uu}\ \text{V}$ concatenati e assorbe $${I}\ \text{A}$ di linea con $\cos\varphi=${n(c)}$. Quanta potenza attiva assorbe?`, m.good, m.bad,
          r`$P=\sqrt3\,UI\cos\varphi=\sqrt3\cdot${uu}\cdot${I}\cdot${n(c)}=${n(P)}\ \text{kW}$.`]; },
      () => { const uu = pick([400, 690]), P = pick([5, 10, 15, 22, 30, 55]), c = pick([0.8, 0.85, 0.9]); const I = P * 1000 / (S3 * uu * c);
        const m = G.mc(I, [P * 1000 / (3 * uu * c), P * 1000 / (uu * c), P * 1000 / (S3 * uu), I * S3], A);
        return ["M", r`Un motore trifase assorbe $${P}\ \text{kW}$ a $${uu}\ \text{V}$ concatenati con $\cos\varphi=${n(c)}$. Qual è la corrente di linea?`, m.good, m.bad,
          r`$I=\dfrac{P}{\sqrt3\,U\cos\varphi}=\dfrac{${P * 1000}}{\sqrt3\cdot${uu}\cdot${n(c)}}=${n(I)}\ \text{A}$.`]; },
      () => { const uu = pick([400, 690]), I = pick([10, 20, 50]), c = pick([0.6, 0.8]); const Q = S3 * uu * I * Math.sqrt(1 - c * c) / 1000;
        const m = G.mc(Q, [S3 * uu * I * c / 1000, 3 * uu * I * Math.sqrt(1 - c * c) / 1000, uu * I * Math.sqrt(1 - c * c) / 1000, Q * 2], KVAR);
        return ["M", r`Un carico trifase equilibrato induttivo, a $${uu}\ \text{V}$ concatenati, assorbe $${I}\ \text{A}$ con $\cos\varphi=${n(c)}$. Quanta potenza reattiva assorbe?`, m.good, m.bad,
          r`$\sin\varphi=${n(Math.sqrt(1 - c * c))}$; $Q=\sqrt3\,UI\sin\varphi=${n(Q)}\ \text{kVAR}$.`]; },
      () => { const uu = pick([400, 690, 15000]), I = pick([10, 20, 50, 100]); const S = S3 * uu * I / 1000;
        const m = G.mc(S, [3 * uu * I / 1000, uu * I / 1000, S / S3, S * Math.SQRT2], KVA);
        return ["F", r`Una linea trifase a $${uu}\ \text{V}$ concatenati porta $${I}\ \text{A}$ per filo. Quanta potenza apparente trasporta?`, m.good, m.bad, r`$S=\sqrt3\,UI=${n(S)}\ \text{kVA}$.`]; },
      () => { const S = pick([50, 100, 160, 250, 400, 630]), uu = 400; const I = S * 1000 / (S3 * uu);
        const m = G.mc(I, [S * 1000 / uu, S * 1000 / (3 * uu), S * 1000 / (S3 * 230), I / S3], A);
        return ["M", r`Un trasformatore trifase da $${S}\ \text{kVA}$ alimenta una rete a $400\ \text{V}$ concatenati. Qual è la corrente nominale di linea?`, m.good, m.bad,
          r`$I=\dfrac{S}{\sqrt3\,U}=\dfrac{${S * 1000}}{\sqrt3\cdot400}=${n(I)}\ \text{A}$.`]; },
      () => { const e = pick([127, 230]), R = pick([6, 8, 10, 20]), X = pick([0, 6, 8, 15]); const z = hyp(R, X); const I = e / z;
        const m = G.mc(I, [e * S3 / z, e / R, e / (R + X), I * 3], A);
        return ["M", r`Un carico a stella equilibrato con $\underline Z=${R}+j${X}\ \Omega$ per fase è alimentato da una terna simmetrica di stellate $${e}\ \text{V}$ efficaci. Qual è la corrente di linea?`, m.good, m.bad,
          r`$U_{O'O}=0$, quindi $I=E/|\underline Z|=${e}/${n(z)}=${n(I)}\ \text{A}$.`]; },
      () => { const e = pick([127, 230]), R = pick([6, 8, 10, 20]), X = pick([0, 6, 8, 15]); const z = hyp(R, X); const I = e / z; const P = 3 * R * I * I;
        const m = G.mc(P / 1000, [R * I * I / 1000, 3 * z * I * I / 1000, S3 * R * I * I / 1000, 3 * e * I / 1000], KW);
        return ["D", r`Un carico a stella equilibrato con $\underline Z=${R}+j${X}\ \Omega$ per fase è alimentato da stellate di $${e}\ \text{V}$ efficaci. Quanta potenza attiva assorbe in totale?`, m.good, m.bad,
          r`$I=${n(I)}\ \text{A}$; $P=3RI^2=3\cdot${R}\cdot${n(I * I)}=${n(P)}\ \text{W}$.`]; },
      () => { const uu = pick([230, 400]), R = pick([10, 20, 30]), X = pick([0, 10, 17, 40]); const z = hyp(R, X); const J = uu / z; const I = S3 * J;
        const m = G.mc(I, [J, 3 * J, J / S3, uu / (S3 * z)], A);
        return ["M", r`Un carico a triangolo equilibrato con $\underline Z=${R}+j${X}\ \Omega$ per lato è alimentato a $${uu}\ \text{V}$ concatenati efficaci. Qual è la corrente di linea?`, m.good, m.bad,
          r`Corrente di fase $J=U/|\underline Z|=${n(J)}\ \text{A}$; di linea $I=\sqrt3\,J=${n(I)}\ \text{A}$.`]; },
      () => { const uu = pick([230, 400]), R = pick([10, 20, 30, 40]); const P = 3 * uu * uu / R;
        const m = G.mc(P / 1000, [uu * uu / R / 1000, S3 * uu * uu / R / 1000, uu * uu / R / 1000, P / 3000 / 3], KW);
        return ["M", r`Tre resistori da $${R}\ \Omega$ a triangolo sono alimentati a $${uu}\ \text{V}$ concatenati efficaci. Quanta potenza assorbono in totale?`, m.good, m.bad,
          r`Ognuno vede la concatenata: $3\cdot\dfrac{U^2}{R}=3\cdot\dfrac{${uu * uu}}{${R}}=${n(P)}\ \text{W}$.`]; },
      () => { const uu = pick([230, 400]), R = pick([10, 20, 30, 40]); const P = uu * uu / R;
        const m = G.mc(P / 1000, [3 * uu * uu / R / 1000, uu * uu / R / 3000, S3 * uu * uu / R / 1000, P / 2000], KW);
        return ["M", r`Tre resistori da $${R}\ \Omega$ a stella (senza neutro) sono alimentati a $${uu}\ \text{V}$ concatenati efficaci. Quanta potenza assorbono in totale?`, m.good, m.bad,
          r`Ognuno vede la stellata $U/\sqrt3$: $3\cdot\dfrac{U^2/3}{R}=\dfrac{U^2}{R}=${n(P)}\ \text{W}$, un terzo che a triangolo.`]; },
      () => { const py = pick([2, 3, 5, 7.5, 10]);
        const m = G.mc(3 * py, [py, py * S3, py / 3, 2 * py], KW);
        return ["M", r`Tre impedenze uguali collegate a stella assorbono $${n(py)}\ \text{kW}$ da una rete trifase. Quanto assorbirebbero collegate a triangolo alla stessa rete?`, m.good, m.bad,
          r`A triangolo ogni impedenza vede $\sqrt3$ volte la tensione: potenza $\times3$, cioè $${n(3 * py)}\ \text{kW}$.`]; },
      () => { const zd = pick([15, 30, 45, 60, 90]);
        const m = G.mc(zd / 3, [zd * 3, zd / S3, zd, zd * S3], O);
        return ["F", r`Un carico a triangolo equilibrato ha impedenze di modulo $${zd}\ \Omega$. Quanto vale il modulo dell'impedenza di fase della stella equivalente?`, m.good, m.bad, r`$Z_Y=Z_\Delta/3=${n(zd / 3)}\ \Omega$.`]; },
      () => { const uu = pick([380, 400, 690]);
        const m = G.mc(uu / 2, [uu / S3, uu, uu * S3 / 2 / S3 / 2, uu / 3], V);
        return ["M", r`In un carico a stella senza neutro, a $${uu}\ \text{V}$ concatenati, con impedenze uguali, si interrompe la fase 3. Che tensione efficace hanno le due impedenze rimaste?`, m.good, m.bad,
          r`Sono in serie sotto la concatenata $U_{12}$: ciascuna $U/2=${n(uu / 2)}\ \text{V}$, meno della stellata normale ($${n(uu / S3)}\ \text{V}$).`]; },
      () => { const uu = pick([380, 400, 690]);
        const m = G.mc(uu, [uu / S3, uu / 2, uu * S3, 0], V);
        return ["M", r`In un carico a stella senza neutro, a $${uu}\ \text{V}$ concatenati, la fase 3 va in cortocircuito. Che tensione efficace hanno le impedenze delle fasi 1 e 2?`, m.good, m.bad,
          r`Il centro stella va sul filo 3: ciascuna vede la concatenata, $${uu}\ \text{V}$, contro $${n(uu / S3)}\ \text{V}$ normali.`]; },
      () => { const e = pick([127, 230]), z = pick([10, 20, 23, 46]); const I3 = 3 * e / z;
        const m = G.mc(I3, [e / z, S3 * e / z, 2 * e / z, 0], A);
        return ["D", r`Carico a stella senza neutro con impedenze di modulo $${z}\ \Omega$, stellate $${e}\ \text{V}$ efficaci. La fase 3 va in cortocircuito. Quanta corrente efficace passa nel filo 3?`, m.good, m.bad,
          r`$\underline I_3=3\underline E_3/\underline Z$: $3\cdot${e}/${z}=${n(I3)}\ \text{A}$, tre volte la corrente normale ($${n(e / z)}\ \text{A}$).`]; },
      () => { const k = pick([0.25, 0.5, 2, 3, 4]), e = pick([230]); const mag = e * Math.abs(1 - k) / (2 * k + 1);
        const m = G.mc(mag, [e / 2, e, e * Math.abs(1 - k) / (k + 2), 0], V);
        return ["D", r`Carico a stella senza neutro, resistivo: $R_1=R_2=R$ e $R_3=${n(k)}\,R$. Stellate simmetriche di $${e}\ \text{V}$ efficaci. Quanto vale il valore efficace di $\underline U_{O'O}$?`, m.good, m.bad,
          r`Millman: $\underline U_{O'O}=\dfrac{\underline E_1+\underline E_2+\underline E_3/k}{2+1/k}=\underline E_3\dfrac{1-k}{2k+1}$ (usando $\underline E_1+\underline E_2=-\underline E_3$). Modulo $${e}\cdot\dfrac{|1-${n(k)}|}{${n(2 * k + 1)}}=${n(mag)}\ \text{V}$. Per $k\to\infty$ si ritrova $-\underline E_3/2$, per $k\to0$ si ritrova $\underline E_3$.`]; },
      () => { const ph1 = pick([0, 10, 30, 90]), which = pick([2, 3]); const ph = ph1 - (which === 2 ? 120 : 240);
        const m = G.mc(ph, [ph1 + (which === 2 ? 120 : 240), ph1 - 90, ph1 - (which === 2 ? 240 : 120), ph1 + 30], DEG);
        return ["F", r`In una terna simmetrica oraria $\underline E_1$ ha fase $${ph1}^\circ$. Qual è la fase di $\underline E_${which}$?`, m.good, m.bad,
          r`Terna oraria: ogni fase ritarda di $120^\circ$ sulla precedente; $\underline E_${which}$ ha fase $${ph1}^\circ-${which === 2 ? 120 : 240}^\circ=${ph}^\circ$ (equivalente a $${ph + 360}^\circ$).`]; },
      () => { const ph1 = pick([0, 15, 30, -30, 60]);
        const m = G.mc(ph1 + 30, [ph1 - 30, ph1 + 120, ph1, ph1 + 60], DEG);
        return ["M", r`In una terna simmetrica oraria $\underline E_1$ ha fase $${ph1}^\circ$. Qual è la fase della concatenata $\underline U_{12}=\underline E_1-\underline E_2$?`, m.good, m.bad,
          r`$\underline U_{12}$ anticipa $\underline E_1$ di $30^\circ$: fase $${ph1 + 30}^\circ$, ampiezza $\sqrt3$ volte.`]; },
      () => { const uu = pick([400, 690]), I = pick([10, 20, 30]), P = pick([4, 6, 10, 12]); const c = P * 1000 / (S3 * uu * I); if (c >= 1) return ["M", r`Un carico trifase a $400\ \text{V}$ assorbe $10\ \text{A}$ e $5{,}54\ \text{kW}$. Qual è il fattore di potenza?`, r`$0{,}8$`, [r`$0{,}46$`, r`$1{,}39$`, r`$0{,}6$`], r`$\cos\varphi=P/(\sqrt3UI)=5540/6928=0{,}8$.`];
        const m = G.mc(c, [P * 1000 / (3 * uu * I), P * 1000 / (uu * I) > 1 ? c / 2 : P * 1000 / (uu * I), Math.sqrt(1 - c * c), c * S3 > 1 ? c * 0.8 : c * S3], num);
        return ["M", r`Un carico trifase equilibrato a $${uu}\ \text{V}$ concatenati assorbe $${I}\ \text{A}$ di linea e $${P}\ \text{kW}$. Qual è il suo fattore di potenza?`, m.good, m.bad,
          r`$\cos\varphi=\dfrac{P}{\sqrt3\,UI}=\dfrac{${P * 1000}}{${n(S3 * uu * I)}}=${n(c)}$.`]; },
      () => { const im = pick([10, 17.3, 20, 30, 52]);
        const m = G.mc(im / S3, [im * S3, im / 3, im / 2, im], A);
        return ["M", r`Una linea monofase porta $${n(im)}\ \text{A}$. Quanta corrente porterebbe ciascun filo di una linea trifase alla stessa tensione di linea, con stessa potenza e stesso fattore di potenza?`, m.good, m.bad,
          r`$I_t=I_m/\sqrt3=${n(im / S3)}\ \text{A}$.`]; },
      () => { const vm = pick([100, 200, 400, 1000]);
        const fmt = (x) => "$" + u(x, r`\text{kg}`) + "$";
        const m = G.mc(0.75 * vm, [0.5 * vm, vm / S3, 1.5 * vm, vm], fmt);
        return ["M", r`Una linea monofase richiede $${vm}\ \text{kg}$ di rame. Quanto ne servirebbe a una linea trifase equivalente (stessa potenza, tensione, fattore di potenza e perdite)?`, m.good, m.bad,
          r`Il trifase usa il $75\%$: $${n(0.75 * vm)}\ \text{kg}$ (tre fili di metà sezione contro due).`]; },
      () => { const w1 = pick([3, 5, 8, 10]), w2 = pick([-1, 1, 2, 4, 6]);
        const m = G.mc(w1 + w2, [w1 - w2, Math.abs(w1) + Math.abs(w2) + 1, (w1 + w2) * S3, w1 * w2], KW);
        return ["M", r`Un carico trifase a tre fili è misurato con due wattmetri in inserzione Aron: $W_1=${w1}\ \text{kW}$ e $W_2=${w2}\ \text{kW}$. Quanta potenza attiva assorbe?`, m.good, m.bad,
          r`$P=W_1+W_2=${w1 + w2}\ \text{kW}$ (somma algebrica).`]; },
      () => { const e = pick([127, 230]), z = pick([10, 23, 46]), ph = pick([0, 30, 37, 60]); const I = e / z; const P = 3 * e * I * Math.cos(ph * PI / 180) / 1000;
        const m = G.mc(P, [3 * e * I / 1000, e * I * Math.cos(ph * PI / 180) / 1000, S3 * e * I * Math.cos(ph * PI / 180) / 1000, P * Math.cos(ph * PI / 180) || P / 2], KW);
        return ["M", r`Carico a stella equilibrato, stellate $${e}\ \text{V}$ efficaci, impedenza di modulo $${z}\ \Omega$ e argomento $${ph}^\circ$. Quanta potenza attiva totale?`, m.good, m.bad,
          r`$I=${n(I)}\ \text{A}$; $P=3EI\cos\varphi=3\cdot${e}\cdot${n(I)}\cdot\cos${ph}^\circ=${n(P * 1000)}\ \text{W}$.`]; },
      () => { const uu = pick([400, 690]), I = pick([10, 20]), c = pick([0.8, 0.9]); const Pw = S3 * uu * I * c; const wrong = S3 * uu * I * Math.cos(Math.acos(c) + PI / 6);
        const m = G.mc(Pw / 1000, [wrong / 1000, 3 * uu * I * c / 1000, uu * I * c / 1000, S3 * uu * I / 1000], KW);
        return ["D", r`Un carico trifase equilibrato ha corrente di linea in ritardo di $${n(Math.acos(c) * 180 / PI, 3)}^\circ$ sulla tensione stellata; $U=${uu}\ \text{V}$, $I=${I}\ \text{A}$. Quanto vale $P$?`, m.good, m.bad,
          r`$\varphi$ è l'angolo tra stellata e corrente di linea: $P=\sqrt3UI\cos\varphi=${n(Pw)}\ \text{W}$. Usare l'angolo rispetto alla concatenata ($\varphi+30^\circ$) darebbe un valore sbagliato.`]; },
    ];
  })()
});
