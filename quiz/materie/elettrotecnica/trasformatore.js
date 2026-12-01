registerTopic("trasformatore", {
  name: "Il trasformatore",
  blurb: "Induttori accoppiati, trasformatore ideale, impedenze riportate, circuito equivalente reale, prove a vuoto e in corto, rendimento, caduta di tensione, trasformatore trifase",
  questions: (() => {
    const n = G.n, u = G.u, int = G.int, pick = G.pick;
    const F = (unit) => (x) => "$" + u(x, unit) + "$";
    const V = F(r`\text{V}`), A = F(r`\text{A}`), W = F(r`\text{W}`), O = F(r`\Omega`), MO = F(r`\text{m}\Omega`), KW = F(r`\text{kW}`);
    const S3 = Math.sqrt(3), PI = Math.PI;
    const num = (x) => "$" + n(x) + "$";
    const pctf = (x) => "$" + n(x, 4) + r`\%$`;
    return [
      /* ---------- ideale ---------- */
      ["F", r`Com'è fatto, in principio, un trasformatore monofase?`,
        r`due avvolgimenti (primario con $N_1$ spire e secondario con $N_2$) sullo stesso nucleo ferromagnetico, che convoglia un flusso comune`, [r`un induttore in serie a un condensatore`, r`due resistori collegati da un nucleo di rame`, r`un generatore e un motore sullo stesso albero`],
        r`Il nucleo ad alta permeabilità fa sì che lo stesso flusso per spira $\phi_s$ attraversi entrambi gli avvolgimenti.`],
      ["F", r`Come si definisce il rapporto di trasformazione $n$?`,
        r`$n=N_1/N_2$, rapporto tra le spire del primario e del secondario`, [r`$n=N_2/N_1$`, r`$n=N_1\cdot N_2$`, r`$n=I_1/I_2$`],
        r`Nel trasformatore ideale vale anche $n=U_1/U_2$.`],
      ["F", r`Nel trasformatore ideale, che relazione c'è tra le tensioni?`,
        r`$u_1=n\,u_2$`, [r`$u_2=n\,u_1$`, r`$u_1=n^2u_2$`, r`$u_1=-u_2/n$`],
        r`Faraday: $u_1=N_1\,d\phi_s/dt$ e $u_2=N_2\,d\phi_s/dt$, quindi $u_1/u_2=N_1/N_2$.`],
      ["M", r`Nel trasformatore ideale, con entrambe le correnti prese entranti nei morsetti contrassegnati, che relazione c'è tra le correnti?`,
        r`$i_2=-n\,i_1$`, [r`$i_2=n\,i_1$`, r`$i_2=-i_1/n$`, r`$i_2=i_1$`],
        r`Ampère con $H\approx0$ nel nucleo: $N_1i_1+N_2i_2=0$. Se invece $i_2$ si prende uscente (convenzione dei generatori) si scrive $i_2=+n\,i_1$.`],
      ["M", r`Da dove nasce la relazione tra le correnti del trasformatore ideale?`,
        r`dalla legge di Ampère: $N_1i_1+N_2i_2=\oint\vec H\cdot d\vec l\approx0$ perché il nucleo ha permeabilità molto elevata`, [r`dalla legge di Faraday`, r`dalla legge di Ohm applicata agli avvolgimenti`, r`dalla conservazione della carica`],
        r`La forza magnetomotrice totale necessaria per sostenere il flusso è trascurabile se $\mu$ è molto grande.`],
      ["M", r`Un trasformatore ideale con $n>1$ (abbassatore):`,
        r`riduce la tensione di un fattore $n$ e aumenta la corrente dello stesso fattore`, [r`riduce sia tensione sia corrente`, r`aumenta sia tensione sia corrente`, r`riduce la potenza di un fattore $n$`],
        r`$U_2=U_1/n$ e $I_2=nI_1$: il prodotto, cioè la potenza, non cambia.`],
      ["M", r`Che cosa si può dire delle potenze del trasformatore ideale?`,
        r`$\underline S_1=\underline S_2$: stessa potenza attiva e reattiva tra primario e secondario (rendimento unitario)`, [r`$P_1>P_2$ a causa delle perdite`, r`$\underline S_2=n\,\underline S_1$`, r`assorbe potenza reattiva per magnetizzare il nucleo`],
        r`$\tfrac12\underline U_1\underline I_1^*=\tfrac12n\underline U_2\cdot\underline I_2^*/n=\underline S_2$. Non assorbe reattiva perché $H\approx0$.`],
      ["M", r`Quali ipotesi definiscono il trasformatore ideale?`,
        r`flussi dispersi nulli, resistenza degli avvolgimenti nulla e permeabilità del nucleo tanto grande da poter porre $H\approx0$ (nessuna perdita nel ferro)`, [r`numero di spire uguale nei due avvolgimenti`, r`funzionamento in continua`, r`secondario sempre a vuoto`],
        r`Togliendo queste ipotesi si arriva al circuito equivalente del trasformatore reale.`],
      ["M", r`Perché un trasformatore non funziona in corrente continua (a regime)?`,
        r`perché la tensione indotta nel secondario richiede un flusso variabile nel tempo`, [r`perché il rame non conduce la continua`, r`perché il nucleo diventa un isolante`, r`perché il rapporto di spire si inverte`],
        r`$u_2=N_2\,d\phi_s/dt$: con flusso costante la tensione indotta è nulla.`],
      ["M", r`Un carico $\underline Z$ è collegato al secondario di un trasformatore ideale con rapporto $n$. Quale impedenza si vede dal primario?`,
        r`$n^2\,\underline Z$`, [r`$n\,\underline Z$`, r`$\underline Z/n^2$`, r`$\underline Z$`],
        r`$\underline U_1/\underline I_1=n\underline U_2/(\underline I_2/n)=n^2\underline Z$ (in modulo, con i versi coerenti).`],
      ["M", r`Un generatore $\underline E$ con impedenza interna $\underline Z_g$ alimenta il primario di un trasformatore ideale (rapporto $n$). Qual è l'equivalente di Thevenin visto dai morsetti secondari?`,
        r`$\underline E_{eq}=\underline E/n$ e $\underline Z_{eq}=\underline Z_g/n^2$`, [r`$\underline E_{eq}=n\underline E$ e $\underline Z_{eq}=n^2\underline Z_g$`, r`$\underline E_{eq}=\underline E/n$ e $\underline Z_{eq}=\underline Z_g/n$`, r`$\underline E_{eq}=\underline E$ e $\underline Z_{eq}=\underline Z_g$`],
        r`A vuoto $I_1=0$ e $U_2=E/n$; spento il generatore, $\underline Z_g$ vista dal secondario si divide per $n^2$.`],
      ["M", r`Nel circuito con generatore ($\underline E$, $\underline Z_g$), trasformatore ideale ($n$) e carico $\underline Z$, la corrente primaria è:`,
        r`$\underline I_1=\dfrac{\underline E}{\underline Z_g+n^2\underline Z}$`, [r`$\underline I_1=\dfrac{\underline E}{\underline Z_g+\underline Z}$`, r`$\underline I_1=\dfrac{\underline E}{\underline Z_g+\underline Z/n^2}$`, r`$\underline I_1=\dfrac{n\underline E}{\underline Z_g+\underline Z}$`],
        r`Si riporta il carico al primario: $\underline E=\underline Z_g\underline I_1+n^2\underline Z\,\underline I_1$.`],
      ["M", r`Come conviene "spostare" un'impedenza da un lato all'altro di un trasformatore ideale?`,
        r`moltiplicandola per $n^2$ verso il primario, dividendola per $n^2$ verso il secondario`, [r`moltiplicandola per $n$ verso il primario`, r`lasciandola invariata`, r`dividendola per $n$ verso il primario`],
        r`Le tensioni scalano con $n$, le correnti con $1/n$: il loro rapporto con $n^2$.`],
      ["M", r`Un trasformatore ideale ha il secondario aperto. Quanta corrente assorbe il primario?`,
        r`nessuna`, [r`la corrente nominale`, r`una corrente infinita`, r`$U_1/n$`],
        r`$i_1=-i_2/n=0$. Nel trasformatore reale invece circola la piccola corrente a vuoto $I_{01}$ di magnetizzazione.`],
      ["M", r`Che cosa si intende per forza magnetomotrice in un circuito magnetico con due avvolgimenti?`,
        r`la quantità $N_1i_1+N_2i_2$, uguale alla circuitazione di $\vec H$ lungo il cammino medio`, [r`la tensione indotta nel secondario`, r`la forza meccanica tra i due avvolgimenti`, r`il flusso magnetico nel nucleo`],
        r`È la "corrente totale concatenata" dal cammino del flusso.`],

      /* ---------- reale ---------- */
      ["M", r`Nel circuito equivalente del trasformatore reale, che cosa rappresenta l'impedenza $\underline Z_{01}$ in parallelo al primario?`,
        r`la magnetizzazione del nucleo ($X_m$) e le perdite nel ferro ($R_0$: isteresi e correnti parassite)`, [r`la resistenza degli avvolgimenti e i flussi dispersi`, r`l'impedenza del carico`, r`la capacità tra le spire`],
        r`$\underline Z_{01}=R_0\parallel jX_m$; vi circola la corrente a vuoto $\underline I_{01}$.`],
      ["M", r`Nel circuito equivalente del trasformatore reale, che cosa rappresenta l'impedenza $\underline Z_2=R_2+jX_2$ in serie al secondario?`,
        r`la resistenza degli avvolgimenti (perdite nel rame) e i flussi dispersi`, [r`la magnetizzazione del nucleo`, r`le perdite nel ferro`, r`il carico nominale`],
        r`Sono gli effetti che si manifestano sotto carico e dipendono dalla corrente $I_2$.`],
      ["M", r`Da che cosa dipendono le perdite nel ferro e quelle nel rame di un trasformatore?`,
        r`nel ferro circa dal quadrato della tensione (quasi costanti in servizio), nel rame dal quadrato della corrente di carico`, [r`entrambe dal quadrato della corrente`, r`entrambe dalla tensione`, r`nel ferro dalla corrente, nel rame dalla tensione`],
        r`$P_0=U_1^2/R_0$, $P_{Cu}=R_2I_2^2$.`],
      ["M", r`Come si esegue la prova a vuoto di un trasformatore e che cosa si ricava?`,
        r`secondario aperto, primario alla tensione nominale (di solito sul lato BT): si ricavano $\underline Z_{01}$, $n$ e le perdite nel ferro $P_0$`, [r`secondario in corto, tensione ridotta: si ricavano $\underline Z_2$ e le perdite nel rame`, r`entrambi gli avvolgimenti aperti: si ricava la resistenza`, r`secondario a carico nominale: si ricava il rendimento`],
        r`A vuoto la corrente è piccola: le perdite nel rame sono trascurabili e la potenza assorbita è quella del ferro.`],
      ["M", r`Come si esegue la prova di cortocircuito e che cosa si ricava?`,
        r`secondario in corto, primario a tensione molto ridotta in modo che circoli la corrente nominale (di solito sul lato AT): si ricavano $\underline Z_2$ e le perdite nel rame nominali`, [r`secondario aperto, tensione nominale: si ricavano $\underline Z_{01}$ e $P_0$`, r`primario in corto e secondario a tensione nominale`, r`secondario in corto e tensione nominale al primario`],
        r`A tensione ridotta le perdite nel ferro ($\propto U^2$) sono trascurabili: la potenza assorbita è quella del rame.`],
      ["D", r`Perché la prova di cortocircuito si fa a tensione molto ridotta?`,
        r`perché con il secondario in corto basta una piccola tensione per far circolare la corrente nominale; a tensione nominale la corrente sarebbe enorme`, [r`per misurare le perdite nel ferro`, r`perché il trasformatore non regge la tensione nominale a vuoto`, r`per far saturare il nucleo`],
        r`L'unica impedenza che limita la corrente è la piccola $\underline Z_2$ riportata.`],
      ["M", r`Che cos'è la tensione di cortocircuito $u_{cc}$ di un trasformatore (per esempio $6\%$)?`,
        r`la tensione da applicare in prova di corto, in percentuale della nominale, per far circolare la corrente nominale`, [r`la caduta di tensione a vuoto`, r`la tensione che il trasformatore perde in un cortocircuito reale`, r`la tensione minima di funzionamento`],
        r`Da $u_{cc}$ si ricava il modulo dell'impedenza di corto: $Z_{cc}=u_{cc}\,U_n/I_n$.`],
      ["M", r`Nel trasformatore reale, la corrente primaria è:`,
        r`$\underline I_1=\underline I_{01}+\dfrac{N_2}{N_1}\underline I_2$ (con $\underline I_2$ uscente): la corrente a vuoto più quella "riportata" del carico`, [r`$\underline I_1=n\,\underline I_2$`, r`$\underline I_1=\underline I_{01}$ sempre`, r`$\underline I_1=\underline I_2-\underline I_{01}$`],
        r`La forza magnetomotrice necessaria per il flusso, $N_1I_{01}$, si assume indipendente dal carico.`],
      ["F", r`Il rendimento di un trasformatore è il rapporto:`,
        r`tra la potenza attiva erogata al secondario e quella assorbita al primario`, [r`tra la potenza apparente nominale e quella assorbita`, r`tra la tensione secondaria e quella primaria`, r`tra le perdite nel ferro e quelle nel rame`],
        r`$\eta=P_2/P_1=P_2/(P_2+P_{perse})$.`],
      ["M", r`Qual è il rendimento convenzionale di un trasformatore con fattore di carico $\alpha=I_2/I_{2n}$?`,
        r`$\eta=\dfrac{\alpha S_n\cos\varphi_2}{\alpha S_n\cos\varphi_2+P_0+\alpha^2(P_{Cu})_n}$`, [r`$\eta=\dfrac{S_n}{S_n+P_0+(P_{Cu})_n}$`, r`$\eta=\dfrac{\alpha S_n}{\alpha S_n+\alpha P_0+(P_{Cu})_n}$`, r`$\eta=1-\dfrac{P_0}{(P_{Cu})_n}$`],
        r`Le perdite nel ferro sono fisse; quelle nel rame scalano con $\alpha^2$.`],
      ["M", r`Come varia il rendimento di un trasformatore al variare del carico?`,
        r`è basso a carichi molto piccoli (pesano le perdite fisse), raggiunge un massimo e poi cala lentamente (pesano le perdite nel rame)`, [r`è costante`, r`cresce sempre con il carico`, r`decresce sempre con il carico`],
        r`$P_0$ è fisso, $\alpha^2(P_{Cu})_n$ cresce con il quadrato del carico.`],
      ["D", r`Per quale fattore di carico il rendimento di un trasformatore è massimo (a $\cos\varphi_2$ fissato)?`,
        r`quando le perdite nel rame uguagliano quelle nel ferro: $\alpha=\sqrt{P_0/(P_{Cu})_n}$`, [r`sempre a pieno carico, $\alpha=1$`, r`quando $\alpha=P_0/(P_{Cu})_n$`, r`a vuoto`],
        r`Derivando $\eta(\alpha)$ si trova $P_0=\alpha^2(P_{Cu})_n$: perdite variabili = perdite fisse.`],
      ["M", r`A parità di corrente erogata, come influisce il fattore di potenza del carico sul rendimento del trasformatore?`,
        r`un $\cos\varphi_2$ più basso riduce il rendimento, perché le perdite restano uguali ma la potenza attiva erogata diminuisce`, [r`un $\cos\varphi_2$ più basso aumenta il rendimento`, r`non influisce`, r`con $\cos\varphi_2=0$ il rendimento è massimo`],
        r`Le perdite dipendono da tensione e corrente, non dalla potenza attiva.`],
      ["M", r`Che cos'è la caduta di tensione da vuoto a carico di un trasformatore?`,
        r`la differenza tra l'ampiezza della tensione secondaria a vuoto ($U_{20}=U_1/n$) e quella a carico`, [r`la differenza tra tensione primaria e secondaria`, r`la tensione sulla resistenza $R_0$`, r`la tensione di cortocircuito`],
        r`Sotto carico $\underline U_2=\underline U_{20}-\underline Z_2\underline I_2$.`],
      ["M", r`La caduta di tensione del trasformatore si approssima con:`,
        r`$\Delta U\approx R_2I_2\cos\varphi_2+X_2I_2\sin\varphi_2$`, [r`$\Delta U\approx R_2I_2$`, r`$\Delta U\approx X_2I_2\cos\varphi_2+R_2I_2\sin\varphi_2$`, r`$\Delta U\approx|\underline Z_{01}|\,I_2$`],
        r`Equivale a $\dfrac{P\,R_2+Q\,X_2}{U_{20}}$: stessa struttura della caduta su una linea.`],
      ["D", r`Con un carico ohmico-capacitivo, la caduta di tensione del trasformatore può essere:`,
        r`negativa: la tensione a carico supera quella a vuoto`, [r`solo positiva`, r`sempre nulla`, r`infinita`],
        r`Con $\sin\varphi_2<0$ il termine $X_2I_2\sin\varphi_2$ è negativo e può prevalere.`],
      ["D", r`Trasformatore da $100\ \text{kVA}$, $400\ \text{V}$ al secondario, $P_{cc}=1800\ \text{W}$ alla corrente nominale. Quanto vale $R_2$ (riportata al secondario)?`,
        r`$0{,}0288\ \Omega$`, [r`$0{,}0916\ \Omega$`, r`$0{,}096\ \Omega$`, r`$1{,}6\ \Omega$`],
        r`$I_{2n}=S_n/U_{2n}=250\ \text{A}$; $R_2=P_{cc}/I_{2n}^2=1800/62500=0{,}0288\ \Omega$.`],
      ["D", r`Stesso trasformatore ($100\ \text{kVA}$, $400\ \text{V}$, $u_{cc}=6\%$, $R_2=0{,}0288\ \Omega$). Quanto vale $X_2$?`,
        r`circa $0{,}0916\ \Omega$`, [r`$0{,}096\ \Omega$`, r`$0{,}0672\ \Omega$`, r`$0{,}0288\ \Omega$`],
        r`$Z_2=u_{cc}U_{2n}/I_{2n}=0{,}06\cdot400/250=0{,}096\ \Omega$; $X_2=\sqrt{0{,}096^2-0{,}0288^2}\approx0{,}0916\ \Omega$.`],
      ["D", r`Con $R_2=0{,}0288\ \Omega$ e $X_2=0{,}0916\ \Omega$, alla corrente nominale di $250\ \text{A}$ e $\cos\varphi_2=0{,}8$, quanto vale la caduta di tensione?`,
        r`circa $19{,}5\ \text{V}$`, [r`circa $7{,}2\ \text{V}$`, r`circa $24\ \text{V}$`, r`circa $13{,}7\ \text{V}$`],
        r`$0{,}0288\cdot250\cdot0{,}8+0{,}0916\cdot250\cdot0{,}6=5{,}76+13{,}74\approx19{,}5\ \text{V}$, circa il $5\%$ di $400\ \text{V}$.`],

      /* ---------- trifase e distribuzione ---------- */
      ["F", r`Com'è fatto, in principio, un trasformatore trifase?`,
        r`come tre trasformatori monofase (uno per fase) con gli avvolgimenti su un unico nucleo`, [r`come un trasformatore monofase con tre spire`, r`come tre generatori in serie`, r`come un unico avvolgimento a triangolo`],
        r`Ogni fase ha il suo primario ($A$-$A'$...) e il suo secondario ($a$-$a'$...).`],
      ["M", r`Trasformatore trifase stella-stella con $N_1$ e $N_2$ spire per fase. Che rapporto c'è tra le tensioni di linea?`,
        r`$U_{AB}/U_{ab}=N_1/N_2$`, [r`$U_{AB}/U_{ab}=\sqrt3\,N_1/N_2$`, r`$U_{AB}/U_{ab}=N_1/(\sqrt3N_2)$`, r`$U_{AB}/U_{ab}=N_2/N_1$`],
        r`$\dfrac{\sqrt3U_{AA'}}{\sqrt3U_{aa'}}$: i fattori $\sqrt3$ si semplificano.`],
      ["M", r`Trasformatore trifase triangolo-stella con $N_1$ e $N_2$ spire per fase. Che rapporto c'è tra le tensioni di linea?`,
        r`$U_{AB}/U_{ab}=\dfrac{1}{\sqrt3}\dfrac{N_1}{N_2}$`, [r`$U_{AB}/U_{ab}=N_1/N_2$`, r`$U_{AB}/U_{ab}=\sqrt3\,N_1/N_2$`, r`$U_{AB}/U_{ab}=3N_1/N_2$`],
        r`Il primario a triangolo ha la concatenata su ogni avvolgimento; il secondario a stella dà sulla linea $\sqrt3$ volte la tensione di avvolgimento.`],
      ["M", r`Perché nella distribuzione in bassa tensione si usa spesso un trasformatore triangolo-stella?`,
        r`perché il secondario a stella rende disponibile il centro stella, quindi il neutro, per le utenze a $230\ \text{V}$`, [r`perché il triangolo-stella non ha perdite`, r`perché il secondario a triangolo darebbe tensioni più alte`, r`perché così non servono conduttori di protezione`],
        r`Uscita a quattro fili: tre fasi (U, V, W) e neutro N.`],
      ["M", r`Che cos'è il conduttore PE negli schemi di distribuzione TT e TN-S?`,
        r`il conduttore di protezione, collegato alle masse metalliche degli apparecchi`, [r`il neutro`, r`una quarta fase`, r`il conduttore che porta la corrente di carico`],
        r`Serve a portare a terra le masse, in modo che un guasto d'isolamento non le lasci in tensione.`],
      ["D", r`Che cosa distingue lo schema TN-S dallo schema TT?`,
        r`nel TN-S le masse sono collegate tramite il PE al punto di neutro del trasformatore, con PE e neutro separati; nel TT le masse vanno a un impianto di terra locale dell'utente, distinto da quello del neutro`, [r`nel TN-S non c'è il neutro`, r`nel TT neutro e PE sono lo stesso conduttore`, r`non c'è differenza: sono due nomi dello stesso schema`],
        r`T = neutro a terra alla cabina; seconda lettera: masse a terra localmente (T) o al neutro (N); S = neutro e protezione separati.`],

      ["F", r`Un trasformatore con $n=N_1/N_2<1$ è:`,
        r`un elevatore: la tensione secondaria è maggiore di quella primaria`, [r`un abbassatore`, r`un trasformatore che non cambia la tensione`, r`un trasformatore impossibile`],
        r`$U_2=U_1/n>U_1$ se $n<1$: il secondario ha più spire del primario.`],
      ["F", r`Che cosa conserva (idealmente) un trasformatore tra primario e secondario?`,
        r`la potenza`, [r`la tensione`, r`la corrente`, r`l'impedenza`],
        r`Cambia tensione e corrente in senso opposto, lasciando invariato il prodotto.`],
      ["F", r`In un trasformatore, quale avvolgimento ha la tensione più alta?`,
        r`quello con più spire`, [r`quello con meno spire`, r`sempre il primario`, r`quello percorso dalla corrente maggiore`],
        r`$U_1/U_2=N_1/N_2$: la tensione per spira è la stessa nei due avvolgimenti.`],
      ["M", r`Perché l'avvolgimento di alta tensione di un trasformatore ha in genere conduttori più sottili?`,
        r`perché porta una corrente minore (a parità di potenza la corrente è inversamente proporzionale alla tensione)`, [r`perché ha meno spire`, r`perché è più lontano dal nucleo`, r`perché lavora in continua`],
        r`$I_1/I_2=N_2/N_1$: dove la tensione è alta la corrente è bassa.`],
      ["M", r`Che cosa sono i flussi dispersi di un trasformatore?`,
        r`le parti di flusso che si concatenano con un solo avvolgimento invece che con entrambi`, [r`il flusso che attraversa l'aria esterna al locale`, r`il flusso che si annulla nel nucleo`, r`le perdite per isteresi`],
        r`Nel circuito equivalente si rappresentano con una reattanza in serie ($X_2$).`],
      ["M", r`Da che cosa sono dovute le perdite nel ferro di un trasformatore?`,
        r`dall'isteresi del materiale e dalle correnti parassite (di Foucault) indotte nel nucleo`, [r`dalla resistenza degli avvolgimenti`, r`dai flussi dispersi`, r`dalla corrente di carico`],
        r`Per ridurre le correnti parassite il nucleo si costruisce con lamierini isolati tra loro.`],
      ["M", r`Com'è la corrente a vuoto $I_{01}$ di un trasformatore di potenza rispetto alla corrente nominale?`,
        r`molto più piccola`, [r`uguale`, r`molto più grande`, r`nulla anche nel trasformatore reale`],
        r`Con un nucleo ad alta permeabilità serve poca forza magnetomotrice per sostenere il flusso.`],
      ["M", r`Come si ottiene $\underline Z_{01}$ dalla prova a vuoto?`,
        r`come rapporto tra tensione applicata e corrente a vuoto: $\underline Z_{01}=\underline U_1/\underline I_{01}$`, [r`come rapporto tra potenza e corrente`, r`come rapporto tra le tensioni dei due avvolgimenti`, r`come prodotto tra tensione e corrente`],
        r`Poi la si scompone in $R_0$ (dalla potenza attiva) e $X_m$ (dalla potenza reattiva).`],
      ["D", r`Perché la prova a vuoto si esegue di solito sul lato di bassa tensione?`,
        r`perché la tensione nominale da applicare è più bassa e più facile da generare e misurare`, [r`perché sul lato AT il trasformatore non si magnetizza`, r`perché sul lato BT non ci sono perdite`, r`per far circolare la corrente nominale`],
        r`Il nucleo si magnetizza allo stesso modo da qualunque lato lo si alimenti alla tensione nominale.`],
      ["D", r`Perché la prova di cortocircuito si esegue di solito sul lato di alta tensione?`,
        r`perché la corrente nominale sul lato AT è più piccola, quindi più facile da far circolare e misurare`, [r`perché sul lato AT non ci sono flussi dispersi`, r`perché il lato BT non può essere cortocircuitato`, r`per misurare le perdite nel ferro`],
        r`Si cortocircuita il lato BT e si alimenta il lato AT a tensione ridotta.`],
      ["M", r`Che ordine di grandezza ha il rendimento di un trasformatore di potenza a carico nominale?`,
        r`molto alto, tipicamente oltre il $97\%$`, [r`circa il $50\%$`, r`circa il $75\%$`, r`circa il $63\%$`],
        r`Nell'esempio delle slide, $100\ \text{kVA}$ con $252+1800\ \text{W}$ di perdite: circa il $98\%$ a $\cos\varphi=1$.`],
      ["D", r`Nel trasformatore reale a vuoto (secondario aperto), quanto vale la tensione secondaria?`,
        r`$U_{20}=U_1/n$: in $\underline Z_2$ non circola corrente e non c'è caduta`, [r`zero`, r`$U_1$`, r`$U_1/n$ meno la caduta su $\underline Z_{01}$`],
        r`$\underline Z_{01}$ è in parallelo al primario e non modifica la tensione sul trasformatore ideale del modello.`],
      ["M", r`Un trasformatore può cambiare la frequenza di una tensione?`,
        r`no: tensioni e correnti secondarie hanno la stessa frequenza di quelle primarie`, [r`sì, in rapporto $n$`, r`sì, in rapporto $n^2$`, r`solo se è trifase`],
        r`Primario e secondario condividono lo stesso flusso, che varia alla frequenza di alimentazione.`],
      ["D", r`Nel trasformatore reale, a che cosa è uguale la forza magnetomotrice $N_1I_1-N_2I_2$ (con $I_2$ uscente)?`,
        r`a $N_1I_{01}$, la forza magnetomotrice a vuoto necessaria per sostenere il flusso, assunta indipendente dal carico`, [r`a zero, come nell'ideale`, r`a $N_2I_2$`, r`alla tensione primaria`],
        r`È l'ipotesi che porta al circuito equivalente con $\underline Z_{01}$ in parallelo al primario.`],
      ["M", r`Le curve del rendimento in funzione del carico, per $\cos\varphi_2=1$ e $\cos\varphi_2=0{,}7$, come si confrontano?`,
        r`la curva con $\cos\varphi_2=1$ sta sopra a quella con $0{,}7$`, [r`coincidono`, r`quella con $0{,}7$ sta sopra`, r`si incrociano a pieno carico`],
        r`A parità di corrente le perdite sono le stesse, ma con $\cos\varphi_2$ più basso si eroga meno potenza attiva.`],
      ["M", r`In un trasformatore trifase stella-stella, quale tensione c'è ai capi di ciascun avvolgimento?`,
        r`la tensione stellata (concatenata divisa per $\sqrt3$)`, [r`la concatenata`, r`la concatenata per $\sqrt3$`, r`zero`],
        r`A stella ogni avvolgimento è tra un filo e il centro stella.`],
      ["F", r`Per un trasformatore monofase, la potenza apparente nominale vale:`,
        r`$S_n=U_{2n}I_{2n}$`, [r`$S_n=U_{2n}/I_{2n}$`, r`$S_n=P_0+(P_{Cu})_n$`, r`$S_n=\sqrt3U_{2n}I_{2n}$`],
        r`Si esprime in kVA: il trasformatore si dimensiona su tensione e corrente, non sulla potenza attiva del carico.`],

      /* ---------- GENERATE ---------- */
      () => { const U1 = pick([230, 400, 690]), nn = pick([0.01, 0.02, 0.05, 0.1, 0.5]);
        const m = G.mc(U1 / nn, [U1 * nn, U1 / nn / nn, U1, U1 / nn / 10], V);
        return ["F", r`Un trasformatore elevatore ideale ha $n=N_1/N_2=${n(nn)}$ e $${U1}\ \text{V}$ al primario. Qual è la tensione secondaria?`, m.good, m.bad, r`$U_2=U_1/n=${n(U1 / nn)}\ \text{V}$.`]; },
      () => { const P = pick([1, 2, 5, 10]), U1 = pick([230, 400, 1000]); const I1 = P * 1000 / U1;
        const m = G.mc(I1, [P * 1000 / (U1 / 10), P / U1, I1 * 2, U1 / P], A);
        return ["M", r`Un trasformatore ideale alimenta un carico resistivo da $${P}\ \text{kW}$. Il primario è a $${U1}\ \text{V}$ efficaci. Quanta corrente efficace assorbe il primario?`, m.good, m.bad,
          r`La potenza si conserva: $I_1=P/U_1=${n(I1)}\ \text{A}$, qualunque sia $n$.`]; },
      () => { const N2 = pick([50, 100, 200]), nn = pick([2, 5, 10, 20]);
        const fmt = (x) => "$" + n(x) + r`\ \text{spire}$`;
        const m = G.mc(N2 * nn, [N2 / nn, N2 * nn * nn, N2 + nn, N2], fmt);
        return ["F", r`Il secondario di un trasformatore ha $${N2}$ spire e $n=N_1/N_2=${nn}$. Quante spire ha il primario?`, m.good, m.bad, r`$N_1=nN_2=${N2 * nn}$.`]; },
      () => { const nn = pick([2, 3, 5, 10]), X = pick([2, 5, 10, 20]);
        const m = G.mc(nn * nn * X, [nn * X, X / (nn * nn), X, -nn * nn * X], O);
        return ["M", r`Un condensatore con $|X_C|=${X}\ \Omega$ è collegato al secondario di un trasformatore ideale con $n=${nn}$. Quanto vale il modulo della reattanza vista dal primario?`, m.good, m.bad,
          r`Si riporta con $n^2$ come ogni impedenza: $${nn * nn}\cdot${X}=${nn * nn * X}\ \Omega$, sempre capacitiva.`]; },
      () => { const E = pick([1000, 2000, 10000]), nn = pick([5, 10, 20]), Rg = pick([100, 400, 1000]), R = pick([1, 2, 5, 10]); const I2 = (E / nn) / (Rg / (nn * nn) + R);
        const m = G.mc(I2, [(E / nn) / (Rg + R), E / (Rg + R * nn * nn), (E / nn) / R, I2 / nn], A);
        return ["D", r`Un generatore $E=${E}\ \text{V}$ con $R_g=${Rg}\ \Omega$ alimenta un trasformatore ideale con $n=${nn}$; al secondario c'è un resistore da $${R}\ \Omega$. Quanta corrente lo attraversa?`, m.good, m.bad,
          r`Thevenin al secondario: $E/n=${n(E / nn)}\ \text{V}$, $R_g/n^2=${n(Rg / (nn * nn))}\ \Omega$. $I_2=\dfrac{${n(E / nn)}}{${n(Rg / (nn * nn))}+${R}}=${n(I2)}\ \text{A}$.`]; },
      () => { const U20 = pick([230, 400]), dU = pick([5, 8, 12, 19.5, 20]);
        const m = G.mc(dU / U20 * 100, [U20 / dU, dU, dU / U20, 100 - dU / U20 * 100], (x) => "$" + n(x, 3) + r`\%$`);
        return ["F", r`La tensione secondaria di un trasformatore passa da $${U20}\ \text{V}$ a vuoto a $${n(U20 - dU)}\ \text{V}$ a carico. Qual è la caduta di tensione percentuale?`, m.good, m.bad,
          r`$\Delta U/U_{20}=${n(dU)}/${U20}=${n(dU / U20 * 100)}\%$.`]; },
      () => { const Sn = pick([50, 100, 250]), P0 = pick([200, 300, 500]), Pcu = pick([1200, 2000, 3500]); const eta = Sn * 1000 / (Sn * 1000 + P0 + Pcu) * 100;
        const m = G.mc(eta, [Sn * 1000 / (Sn * 1000 + Pcu) * 100, Sn * 1000 / (Sn * 1000 + P0) * 100, 100 - (P0 + Pcu) / 100, eta - 3], pctf);
        return ["M", r`Un trasformatore da $${Sn}\ \text{kVA}$ ha $P_0=${P0}\ \text{W}$ e $(P_{Cu})_n=${Pcu}\ \text{W}$. Qual è il rendimento a pieno carico con carico resistivo?`, m.good, m.bad,
          r`$\eta=\dfrac{${Sn * 1000}}{${Sn * 1000}+${P0}+${Pcu}}=${n(eta, 4)}\%$.`]; },
      () => { const U = pick([230, 400]), R0 = pick([500, 1000, 2000, 4000]);
        const m = G.mc(U * U / R0, [U / R0, R0 / U, U * U / R0 * 2, U * U / R0 / 2], W);
        return ["M", r`Nel circuito equivalente di un trasformatore $R_0=${R0}\ \Omega$ (riferita al lato a $${U}\ \text{V}$). Quanto valgono le perdite nel ferro alla tensione nominale?`, m.good, m.bad, r`$P_0=U^2/R_0=${U * U}/${R0}=${n(U * U / R0)}\ \text{W}$.`]; },
      () => { const Sn = pick([25, 50, 100]), U2 = pick([230, 400]), a = pick([0.5, 0.75, 1.1]);
        const m = G.mc(a * Sn * 1000 / U2, [Sn * 1000 / U2, a * Sn * 1000 / (S3 * U2), a * a * Sn * 1000 / U2, Sn * 1000 / (a * U2)], A);
        return ["F", r`Un trasformatore monofase da $${Sn}\ \text{kVA}$, $${U2}\ \text{V}$ al secondario, lavora con fattore di carico $\alpha=${n(a)}$. Quanta corrente eroga?`, m.good, m.bad,
          r`$I_2=\alpha I_{2n}=${n(a)}\cdot${n(Sn * 1000 / U2)}=${n(a * Sn * 1000 / U2)}\ \text{A}$.`]; },
      () => { const P0 = pick([200, 300, 500]), Pcu = pick([1200, 2000, 3500]), a = pick([0.25, 0.5, 0.75]); const tot = P0 + a * a * Pcu;
        const m = G.mc(tot, [P0 + Pcu, P0 + a * Pcu, a * a * (P0 + Pcu), a * (P0 + Pcu)], W);
        return ["M", r`Un trasformatore ha $P_0=${P0}\ \text{W}$ e $(P_{Cu})_n=${Pcu}\ \text{W}$. Quanto valgono le perdite totali con $\alpha=${n(a)}$?`, m.good, m.bad,
          r`$P_0+\alpha^2(P_{Cu})_n=${P0}+${n(a * a)}\cdot${Pcu}=${n(tot)}\ \text{W}$.`]; },
      () => { const Z1 = pick([200, 800, 1800, 5000]), Z2 = pick([2, 8, 50]); const nn = Math.sqrt(Z1 / Z2);
        const m = G.mc(nn, [Z1 / Z2, Math.sqrt(Z2 / Z1), Z2 / Z1, nn / 2], num);
        return ["M", r`Un carico da $${Z2}\ \Omega$ al secondario di un trasformatore ideale appare come $${Z1}\ \Omega$ dal primario. Quanto vale $n$?`, m.good, m.bad, r`$n^2=${Z1}/${Z2}\Rightarrow n=${n(nn)}$.`]; },
      () => { const U2 = pick([230, 400]), R2 = pick([0.02, 0.03]), X2 = pick([0.06, 0.09]), I2 = pick([100, 250]), c = pick([0.8, 1]); const dU = R2 * I2 * c + X2 * I2 * Math.sqrt(1 - c * c);
        const m = G.mc(U2 - dU, [U2 + dU, U2, U2 - R2 * I2, U2 - Math.hypot(R2, X2) * I2], V);
        return ["D", r`Un trasformatore ha $U_{20}=${U2}\ \text{V}$, $R_2=${n(R2)}\ \Omega$, $X_2=${n(X2)}\ \Omega$. Che tensione c'è al secondario quando eroga $${I2}\ \text{A}$ con $\cos\varphi_2=${n(c)}$ induttivo?`, m.good, m.bad,
          r`$\Delta U\approx${n(R2 * I2 * c)}+${n(X2 * I2 * Math.sqrt(1 - c * c))}=${n(dU)}\ \text{V}$; $U_2\approx${n(U2 - dU)}\ \text{V}$.`]; },
      () => { const S = pick([100, 250, 400]), P0 = pick([300, 600, 900]), Pcu = pick([2000, 4000, 6000]); const a = Math.sqrt(P0 / Pcu); const eta = a * S * 1000 / (a * S * 1000 + 2 * P0) * 100;
        const m = G.mc(eta, [S * 1000 / (S * 1000 + P0 + Pcu) * 100, a * S * 1000 / (a * S * 1000 + P0) * 100, eta - 1, 100 - P0 / 100], pctf);
        return ["D", r`Un trasformatore da $${S}\ \text{kVA}$ ha $P_0=${P0}\ \text{W}$ e $(P_{Cu})_n=${Pcu}\ \text{W}$. Quanto vale il rendimento massimo con carico resistivo?`, m.good, m.bad,
          r`Massimo per $\alpha=\sqrt{P_0/(P_{Cu})_n}=${n(a)}$, dove le perdite totali sono $2P_0=${2 * P0}\ \text{W}$: $\eta=\dfrac{${n(a * S * 1000)}}{${n(a * S * 1000)}+${2 * P0}}=${n(eta, 4)}\%$.`]; },
      () => { const U1 = pick([230, 400, 1000, 10000, 20000]), nn = pick([2, 5, 10, 20, 25, 50]);
        const m = G.mc(U1 / nn, [U1 * nn, U1 / (nn * nn), U1 / nn / S3, U1 - nn], V);
        return ["F", r`Un trasformatore ideale con $n=N_1/N_2=${nn}$ ha $${U1}\ \text{V}$ al primario. Qual è la tensione secondaria?`, m.good, m.bad, r`$U_2=U_1/n=${n(U1 / nn)}\ \text{V}$.`]; },
      () => { const U1 = pick([230, 400, 10000, 15000, 20000]), U2 = pick([12, 24, 115, 230, 400]); if (U2 >= U1) return ["F", r`Un trasformatore porta $230\ \text{V}$ a $12\ \text{V}$. Quanto vale $n=N_1/N_2$?`, r`$19{,}2$`, [r`$0{,}0522$`, r`$368$`, r`$4{,}38$`], r`$n=U_1/U_2=230/12\approx19{,}2$.`];
        const m = G.mc(U1 / U2, [U2 / U1, (U1 / U2) ** 2, Math.sqrt(U1 / U2), U1 / U2 / S3], num);
        return ["F", r`Un trasformatore ideale abbassa la tensione da $${U1}\ \text{V}$ a $${U2}\ \text{V}$. Quanto vale $n=N_1/N_2$?`, m.good, m.bad, r`$n=U_1/U_2=${n(U1 / U2)}$.`]; },
      () => { const nn = pick([2, 5, 10, 20]), I2 = pick([5, 10, 20, 50, 100]);
        const m = G.mc(I2 / nn, [I2 * nn, I2 / (nn * nn), I2, I2 * nn * nn], A);
        return ["F", r`Un trasformatore ideale con $n=${nn}$ eroga $${I2}\ \text{A}$ al secondario. Quanta corrente assorbe il primario (in modulo)?`, m.good, m.bad, r`$I_1=I_2/n=${n(I2 / nn)}\ \text{A}$: dove la tensione è più alta la corrente è più bassa.`]; },
      () => { const nn = pick([2, 4, 5, 10]), Z = pick([2, 4, 8, 10, 50]);
        const m = G.mc(nn * nn * Z, [nn * Z, Z / (nn * nn), Z / nn, Z], O);
        return ["M", r`Un resistore da $${Z}\ \Omega$ è collegato al secondario di un trasformatore ideale con $n=${nn}$. Che resistenza si vede dal primario?`, m.good, m.bad, r`$R'=n^2R=${nn * nn}\cdot${Z}=${nn * nn * Z}\ \Omega$.`]; },
      () => { const nn = pick([2, 5, 10, 20]), Zg = pick([10, 50, 100, 400]);
        const m = G.mc(Zg / (nn * nn), [Zg * nn * nn, Zg / nn, Zg, Zg * nn], O);
        return ["M", r`Un generatore con resistenza interna $${Zg}\ \Omega$ alimenta il primario di un trasformatore ideale con $n=${nn}$. Qual è la resistenza di Thevenin vista dal secondario?`, m.good, m.bad, r`$R_{eq}=R_g/n^2=${n(Zg / (nn * nn))}\ \Omega$.`]; },
      () => { const nn = pick([2, 5, 10, 20]), E = pick([100, 230, 400, 1000]);
        const m = G.mc(E / nn, [E * nn, E / (nn * nn), E, E * nn * nn], V);
        return ["F", r`Un generatore $E=${E}\ \text{V}$ alimenta il primario di un trasformatore ideale con $n=${nn}$. Qual è la tensione di Thevenin vista dal secondario?`, m.good, m.bad, r`A vuoto $I_1=0$: $E_{eq}=E/n=${n(E / nn)}\ \text{V}$.`]; },
      () => { const E = pick([100, 230]), Rg = pick([10, 20, 50]), nn = pick([2, 5, 10]), R = pick([1, 2, 4]); const I1 = E / (Rg + nn * nn * R); const I2 = nn * I1;
        const m = G.mc(I1, [E / (Rg + R), E / (Rg + R / (nn * nn)), I2, E / (nn * nn * R)], A);
        return ["M", r`Un generatore $E=${E}\ \text{V}$ con $R_g=${Rg}\ \Omega$ alimenta, tramite un trasformatore ideale con $n=${nn}$, un carico da $${R}\ \Omega$. Qual è la corrente primaria?`, m.good, m.bad,
          r`Carico riportato: $n^2R=${nn * nn * R}\ \Omega$. $I_1=\dfrac{E}{R_g+n^2R}=\dfrac{${E}}{${Rg + nn * nn * R}}=${n(I1)}\ \text{A}$ (e $I_2=nI_1=${n(I2)}\ \text{A}$).`]; },
      () => { const Rg = pick([100, 400, 800]), R = pick([4, 8, 16]); const nn = Math.sqrt(Rg / R);
        const m = G.mc(nn, [Rg / R, R / Rg, Math.sqrt(R / Rg), nn * 2], num);
        return ["D", r`Si vuole che un altoparlante da $${R}\ \Omega$ appaia come $${Rg}\ \Omega$ visto da un amplificatore, interponendo un trasformatore ideale. Quanto deve valere $n=N_1/N_2$?`, m.good, m.bad,
          r`$n^2R=${Rg}\Rightarrow n=\sqrt{${Rg}/${R}}=${n(nn)}$. È l'adattamento d'impedenza.`]; },
      () => { const N1 = pick([500, 1000, 2000, 4000]), U1 = pick([230, 400, 1000]), U2 = pick([12, 24, 48, 115]);
        const fmt = (x) => "$" + n(Math.round(x)) + r`\ \text{spire}$`;
        const m = G.mc(N1 * U2 / U1, [N1 * U1 / U2, N1 / U2, N1 * U2 / U1 * 2, N1 * U2 / U1 / 2], fmt);
        return ["M", r`Il primario di un trasformatore ha $${N1}$ spire ed è alimentato a $${U1}\ \text{V}$. Quante spire servono al secondario per avere $${U2}\ \text{V}$ (trasformatore ideale)?`, m.good, m.bad,
          r`$N_2=N_1\dfrac{U_2}{U_1}=${N1}\cdot\dfrac{${U2}}{${U1}}\approx${Math.round(N1 * U2 / U1)}$ spire.`]; },
      () => { const P2 = pick([1, 2, 5, 10, 50]);
        const m = G.mc(P2, [P2 * 0.95, P2 * 1.05, P2 / 2, P2 * 2], KW);
        return ["F", r`Un trasformatore ideale eroga $${P2}\ \text{kW}$ al carico. Quanta potenza attiva assorbe al primario?`, m.good, m.bad, r`Nel trasformatore ideale $\underline S_1=\underline S_2$: $${P2}\ \text{kW}$, rendimento unitario.`]; },
      () => { const Sn = pick([25, 50, 100, 160, 250]), U2 = pick([230, 400]), Pcc = pick([600, 900, 1800, 2500, 3500]); const I2n = Sn * 1000 / U2; const R2 = Pcc / (I2n * I2n);
        const m = G.mc(R2 * 1000, [Pcc / I2n * 1000, R2 * 1000 * 2, U2 * U2 / Pcc * 1000, R2 * 1000 / 2], MO);
        return ["D", r`Un trasformatore monofase da $${Sn}\ \text{kVA}$ ha tensione secondaria nominale $${U2}\ \text{V}$. Nella prova di corto, alla corrente nominale, assorbe $${Pcc}\ \text{W}$. Quanto vale $R_2$ riportata al secondario?`, m.good, m.bad,
          r`$I_{2n}=S_n/U_{2n}=${n(I2n)}\ \text{A}$; $R_2=P_{cc}/I_{2n}^2=${n(R2 * 1000)}\ \text{m}\Omega$.`]; },
      () => { const Sn = pick([50, 100, 250]), U2 = 400, ucc = pick([4, 5, 6]); const I2n = Sn * 1000 / U2; const Z = ucc / 100 * U2 / I2n;
        const m = G.mc(Z * 1000, [ucc * U2 / I2n * 1000, Z * 1000 * S3, ucc / 100 * U2 * 1000, Z * 500], MO);
        return ["D", r`Un trasformatore monofase da $${Sn}\ \text{kVA}$, $400\ \text{V}$ al secondario, ha $u_{cc}=${ucc}\%$. Qual è il modulo dell'impedenza di corto riportata al secondario?`, m.good, m.bad,
          r`$I_{2n}=${n(I2n)}\ \text{A}$; $Z_{cc}=u_{cc}\dfrac{U_{2n}}{I_{2n}}=${n(ucc / 100)}\cdot\dfrac{400}{${n(I2n)}}=${n(Z * 1000)}\ \text{m}\Omega$.`]; },
      () => { const Z = pick([50, 96, 120]), R = pick([20, 28.8, 40]); const X = Math.sqrt(Z * Z - R * R);
        const m = G.mc(X, [Z - R, Z + R, Math.hypot(Z, R), Z], MO);
        return ["M", r`Dalle prove si ricava per un trasformatore $|\underline Z_2|=${Z}\ \text{m}\Omega$ e $R_2=${n(R)}\ \text{m}\Omega$. Quanto vale $X_2$?`, m.good, m.bad,
          r`$X_2=\sqrt{Z_2^2-R_2^2}=${n(X)}\ \text{m}\Omega$.`]; },
      () => { const Sn = pick([50, 100, 250]), P0 = pick([150, 252, 400, 600]), Pcu = pick([1000, 1800, 3000]), a = pick([0.25, 0.5, 0.75, 1]), c = pick([0.7, 0.8, 1]); const P2 = a * Sn * 1000 * c; const eta = P2 / (P2 + P0 + a * a * Pcu) * 100;
        const m = G.mc(eta, [P2 / (P2 + P0 + Pcu) * 100, P2 / (P2 + a * P0 + a * Pcu) * 100, P2 / (P2 + P0) * 100, eta - 2], pctf);
        return ["D", r`Trasformatore da $${Sn}\ \text{kVA}$, $P_0=${P0}\ \text{W}$, $(P_{Cu})_n=${Pcu}\ \text{W}$. Qual è il rendimento con fattore di carico $\alpha=${n(a)}$ e $\cos\varphi_2=${n(c)}$?`, m.good, m.bad,
          r`$P_2=\alpha S_n\cos\varphi_2=${n(P2)}\ \text{W}$; perdite $P_0+\alpha^2(P_{Cu})_n=${n(P0 + a * a * Pcu)}\ \text{W}$; $\eta=${n(eta, 4)}\%$.`]; },
      () => { const P0 = pick([200, 250, 400, 500]), Pcu = pick([800, 1600, 2000, 3200]); const a = Math.sqrt(P0 / Pcu);
        const m = G.mc(a, [P0 / Pcu, 1, Pcu / P0 > 4 ? 0.9 : Math.sqrt(Pcu / P0), a * a * 2], num);
        return ["D", r`Un trasformatore ha $P_0=${P0}\ \text{W}$ e $(P_{Cu})_n=${Pcu}\ \text{W}$. Per quale fattore di carico il rendimento è massimo?`, m.good, m.bad,
          r`Massimo quando $\alpha^2(P_{Cu})_n=P_0$: $\alpha=\sqrt{${P0}/${Pcu}}=${n(a)}$.`]; },
      () => { const Pcu = pick([1000, 1800, 2500]), a = pick([0.25, 0.5, 0.75, 1.2]);
        const m = G.mc(a * a * Pcu, [a * Pcu, Pcu, Pcu / a, a * a * a * Pcu], W);
        return ["M", r`Un trasformatore ha perdite nel rame di $${Pcu}\ \text{W}$ alla corrente nominale. Quanto valgono al $${n(a * 100)}\%$ del carico nominale?`, m.good, m.bad,
          r`$P_{Cu}=\alpha^2(P_{Cu})_n=${n(a * a)}\cdot${Pcu}=${n(a * a * Pcu)}\ \text{W}$.`]; },
      () => { const R2 = pick([0.02, 0.03, 0.05]), X2 = pick([0.05, 0.08, 0.1]), I2 = pick([100, 200, 250]), c = pick([0.6, 0.8, 1]); const s = Math.sqrt(1 - c * c); const dU = R2 * I2 * c + X2 * I2 * s;
        const m = G.mc(dU, [R2 * I2 * s + X2 * I2 * c, R2 * I2, Math.hypot(R2, X2) * I2, dU / 2], V);
        return ["M", r`Un trasformatore ha $R_2=${n(R2)}\ \Omega$ e $X_2=${n(X2)}\ \Omega$ (riportate al secondario) ed eroga $${I2}\ \text{A}$ con $\cos\varphi_2=${n(c)}$ (induttivo). Qual è circa la caduta di tensione?`, m.good, m.bad,
          r`$\Delta U\approx R_2I_2\cos\varphi_2+X_2I_2\sin\varphi_2=${n(R2 * I2 * c)}+${n(X2 * I2 * s)}=${n(dU)}\ \text{V}$.`]; },
      () => { const R2 = pick([0.02, 0.04]), X2 = pick([0.06, 0.1]), P = pick([20000, 40000, 80000]), Q = pick([0, 15000, 30000]), U20 = pick([230, 400]); const dU = (P * R2 + Q * X2) / U20;
        const m = G.mc(dU, [(P * X2 + Q * R2) / U20, P * R2 / U20, dU * 2, (P + Q) * (R2 + X2) / U20], V);
        return ["M", r`Un trasformatore ($R_2=${n(R2)}\ \Omega$, $X_2=${n(X2)}\ \Omega$, $U_{20}=${U20}\ \text{V}$) alimenta un carico con $P=${n(P / 1000)}\ \text{kW}$ e $Q=${n(Q / 1000)}\ \text{kVAR}$. Qual è circa la caduta di tensione?`, m.good, m.bad,
          r`$\Delta U\approx\dfrac{PR_2+QX_2}{U_{20}}=\dfrac{${n(P * R2)}+${n(Q * X2)}}{${U20}}=${n(dU)}\ \text{V}$.`]; },
      () => { const Sn = pick([10, 25, 50, 100]), U = pick([230, 400]);
        const m = G.mc(Sn * 1000 / U, [Sn * 1000 / (S3 * U), Sn * 1000 * U / 1e6, Sn * 1000 / U / 2, Sn / U], A);
        return ["F", r`Un trasformatore monofase da $${Sn}\ \text{kVA}$ ha $${U}\ \text{V}$ al secondario. Qual è la corrente secondaria nominale?`, m.good, m.bad, r`$I_{2n}=S_n/U_{2n}=${n(Sn * 1000 / U)}\ \text{A}$.`]; },
      () => { const U1 = pick([10000, 15000, 20000]), N = pick([25, 50, 87]);
        const m = G.mc(U1 / N, [U1 * S3 / N, U1 / (S3 * N), U1 / N / N, U1 * N / 1000], V);
        return ["M", r`Trasformatore trifase stella-stella con $N_1/N_2=${N}$. Al primario la concatenata è $${U1}\ \text{V}$. Qual è la concatenata secondaria?`, m.good, m.bad,
          r`Stella-stella: le concatenate stanno nel rapporto spire, $${U1}/${N}=${n(U1 / N)}\ \text{V}$.`]; },
      () => { const U1 = pick([10000, 15000, 20000]), N = pick([25, 43.3, 50, 86.6]); const U2 = U1 * S3 / N;
        const m = G.mc(U2, [U1 / N, U1 / (S3 * N), U1 * 3 / N, U2 * S3], V);
        return ["D", r`Trasformatore trifase triangolo-stella con $N_1/N_2=${n(N)}$. Al primario la concatenata è $${U1}\ \text{V}$. Qual è la concatenata secondaria?`, m.good, m.bad,
          r`Ogni avvolgimento primario ha la concatenata $${U1}\ \text{V}$; il secondario di fase dà $${n(U1 / N)}\ \text{V}$ stellati, quindi $U_{ab}=\sqrt3\cdot${n(U1 / N)}=${n(U2)}\ \text{V}$.`]; },
      () => { const U1 = pick([10000, 15000, 20000]), U2 = 400; const N = U1 * S3 / U2;
        const m = G.mc(N, [U1 / U2, U1 / (S3 * U2), U1 * 3 / U2, N / 3], num);
        return ["D", r`Un trasformatore triangolo-stella deve dare $400\ \text{V}$ concatenati al secondario da $${U1}\ \text{V}$ concatenati al primario. Quanto deve valere il rapporto spire per fase $N_1/N_2$?`, m.good, m.bad,
          r`$\dfrac{U_{AB}}{U_{ab}}=\dfrac{1}{\sqrt3}\dfrac{N_1}{N_2}\Rightarrow\dfrac{N_1}{N_2}=\sqrt3\cdot\dfrac{${U1}}{400}=${n(N)}$.`]; },
      () => { const U = pick([230, 400]), P0 = pick([50, 100, 252, 400]); const R0 = U * U / P0;
        const m = G.mc(R0, [U / P0, P0 / U, R0 / 2, U * U / P0 / 1000], O);
        return ["M", r`Nella prova a vuoto a $${U}\ \text{V}$ un trasformatore assorbe $${P0}\ \text{W}$. Quanto vale la resistenza $R_0$ del circuito equivalente (lato prova)?`, m.good, m.bad,
          r`A vuoto la potenza attiva è quella del ferro: $P_0=U^2/R_0\Rightarrow R_0=${n(R0)}\ \Omega$.`]; },
      () => { const U = pick([230, 400]), I0 = pick([0.5, 1, 2, 3]), P0 = pick([30, 60, 100, 150]); const c0 = P0 / (U * I0); if (c0 >= 1) return ["M", r`Nella prova a vuoto a $230\ \text{V}$ si misurano $1\ \text{A}$ e $46\ \text{W}$. Qual è il fattore di potenza a vuoto?`, r`$0{,}2$`, [r`$0{,}98$`, r`$5$`, r`$0{,}046$`], r`$\cos\varphi_0=P_0/(UI_0)=46/230=0{,}2$.`];
        const m = G.mc(c0, [Math.sqrt(1 - c0 * c0), U * I0 / P0 > 1 ? c0 * 2 : U * I0 / P0, P0 / U, c0 / 2], num);
        return ["M", r`Nella prova a vuoto a $${U}\ \text{V}$ un trasformatore assorbe $${n(I0)}\ \text{A}$ e $${P0}\ \text{W}$. Qual è il fattore di potenza a vuoto?`, m.good, m.bad,
          r`$\cos\varphi_0=\dfrac{P_0}{UI_0}=\dfrac{${P0}}{${n(U * I0)}}=${n(c0)}$: basso, perché la corrente a vuoto è soprattutto di magnetizzazione.`]; },
      () => { const U = pick([230, 400]), I0 = pick([1, 2, 3]), P0 = pick([30, 60, 100]); const S0 = U * I0; const Q0 = Math.sqrt(S0 * S0 - P0 * P0); const Xm = U * U / Q0;
        const m = G.mc(Xm, [U / I0, U * U / S0, U * U / P0, Xm / 2], O);
        return ["D", r`Nella prova a vuoto a $${U}\ \text{V}$ un trasformatore assorbe $${I0}\ \text{A}$ e $${P0}\ \text{W}$. Quanto vale la reattanza di magnetizzazione $X_m$ (modello parallelo)?`, m.good, m.bad,
          r`$S_0=${S0}\ \text{VA}$, $Q_0=\sqrt{S_0^2-P_0^2}=${n(Q0)}\ \text{VAR}$; $X_m=U^2/Q_0=${n(Xm)}\ \Omega$.`]; },
      () => { const a = pick([0.5, 0.75, 1]), Sn = 100, c = pick([0.7, 1]); const P2 = a * Sn * 1000 * c; const eta = P2 / (P2 + 252 + a * a * 1800) * 100;
        const m = G.mc(eta, [P2 / (P2 + 252 + 1800) * 100, P2 / (P2 + 252) * 100, 100 - (252 + a * a * 1800) / 1000, eta - 1.5], pctf);
        return ["M", r`Il trasformatore delle slide ($100\ \text{kVA}$, $P_0=252\ \text{W}$, $P_{cc}=1800\ \text{W}$) lavora con $\alpha=${n(a)}$ e $\cos\varphi_2=${n(c)}$. Qual è il rendimento convenzionale?`, m.good, m.bad,
          r`$P_2=${n(P2)}\ \text{W}$; perdite $252+${n(a * a)}\cdot1800=${n(252 + a * a * 1800)}\ \text{W}$; $\eta=${n(eta, 4)}\%$.`]; },
      () => { const Sn = pick([100, 250, 400, 630]), U = 400; const I = Sn * 1000 / (S3 * U);
        const m = G.mc(I, [Sn * 1000 / U, Sn * 1000 / (3 * U), I * S3, Sn * 1000 / (S3 * 230)], A);
        return ["M", r`Un trasformatore trifase MT/BT da $${Sn}\ \text{kVA}$ ha $400\ \text{V}$ concatenati al secondario. Qual è la corrente di linea nominale lato BT?`, m.good, m.bad,
          r`$I=\dfrac{S_n}{\sqrt3\,U}=${n(I)}\ \text{A}$.`]; },
    ];
  })()
});
