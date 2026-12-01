registerTopic("conversione", {
  name: "Acquisizione e conversione",
  blurb: "Cap. 10 · Catena di acquisizione, filtro EMI e anti-aliasing, Sample & Hold, teorema di Nyquist e aliasing, LSB ed errore di quantizzazione, ADC flash e SAR, DAC a resistenze pesate e R-2R, termostato e sistema multicanale",
  questions: (() => {
    const n = G.n, u = G.u, int = G.int, pick = G.pick, rnd = G.rnd;
    const mcx = (c, cands, fmt) => G.mc(c, cands.concat(Number.isInteger(c) && Math.abs(c) <= 40 ? [c + 1, c - 1, c + 2, c * 2, c + 3] : [c * 2, c / 2, c * 3, c / 3, c * 1.5, c * 10]), fmt);
    const F = (unit) => (x) => "$" + u(x, unit) + "$";
    const V = F(r`\text{V}`), mV = F(r`\text{mV}`), uA = F(r`\mu\text{A}`), Hz = F(r`\text{Hz}`), kHz = F(r`\text{kHz}`), us = F(r`\mu\text{s}`);
    const num = (x) => "$" + n(x, 6) + "$";
    const bin = (k, N) => k.toString(2).padStart(N, "0");
    const bfmt = (s) => r`$${s}_2$`;
    // 4 opzioni distinte da una lista di candidati stringa
    const pick4 = (good, cands) => { const seen = new Set([good]); const bad = []; for (const c of cands) { if (!seen.has(c)) { seen.add(c); bad.push(c); } if (bad.length === 3) break; } return bad; };
    return [
      /* ---------- catena di acquisizione ---------- */
      ["F", r`In che ordine si trovano i blocchi della catena di acquisizione di un segnale analogico?`,
        r`filtro EMI, filtro passa-basso (anti-aliasing), amplificatore, Sample & Hold, ADC, microprocessore`, [r`ADC, Sample & Hold, amplificatore, filtro, microprocessore`, r`amplificatore, ADC, filtro anti-aliasing, Sample & Hold, microprocessore`, r`Sample & Hold, filtro EMI, ADC, amplificatore, microprocessore`],
        r`Prima si puliscono e si limitano in banda il segnale, poi lo si porta all'ampiezza giusta, lo si "fotografa" e lo si converte.`],
      ["F", r`A che cosa serve il filtro EMI all'inizio della catena di acquisizione?`,
        r`a togliere i disturbi a frequenza altissima, per esempio le interferenze captate dai cavi come da un'antenna`, [r`ad amplificare il segnale del sensore`, r`a campionare il segnale`, r`a convertire il segnale in binario`],
        r`Il segnale utile sta alle basse frequenze, i disturbi molto più in alto: un passa-basso li elimina facilmente.`],
      ["M", r`Perché il filtro EMI riesce a separare facilmente il segnale utile dai disturbi?`,
        r`perché il segnale utile sta alle basse frequenze (fino a qualche decina o centinaio di kHz) e i disturbi molto più in alto (fino ai GHz)`, [r`perché i disturbi hanno ampiezza molto più grande del segnale`, r`perché i disturbi sono in continua`, r`perché il segnale e i disturbi hanno la stessa frequenza ma fase opposta`],
        r`Bande ben separate nello spettro: basta un passa-basso.`],
      ["F", r`A che cosa serve il filtro passa-basso anti-aliasing?`,
        r`a togliere le frequenze più alte di quelle che interessano, prima del campionamento`, [r`a togliere la componente continua del segnale`, r`ad aumentare la frequenza di campionamento`, r`a ricostruire il segnale dopo il DAC`],
        r`Deve eliminare tutto ciò che sta sopra $f_s/2$, che altrimenti si "travestirebbe" da segnale a bassa frequenza.`],
      ["M", r`Perché il filtro anti-aliasing va messo prima del campionatore e non dopo?`,
        r`perché dopo il campionamento una componente sopra $f_s/2$ dà gli stessi campioni di una a frequenza più bassa e non si può più distinguere`, [r`perché dopo il campionatore il segnale è digitale e non si può filtrare`, r`perché il filtro dopo il campionatore aumenterebbe il rumore di quantizzazione`, r`perché il Sample & Hold non accetta segnali filtrati`],
        r`L'aliasing falsa il segnale "senza rimedio": va evitato prima.`],
      ["F", r`A che cosa serve l'amplificatore nella catena di acquisizione?`,
        r`a portare il segnale all'ampiezza giusta perché occupi tutto l'intervallo di ingresso dell'ADC, sfruttandone tutti i livelli`, [r`a eliminare i disturbi ad alta frequenza`, r`a mantenere fermo il segnale durante la conversione`, r`a convertire la tensione in corrente`],
        r`Un segnale piccolo userebbe pochi gradini dell'ADC e la conversione sarebbe meno precisa.`],
      ["F", r`A che cosa serve il circuito Sample & Hold?`,
        r`a prelevare il valore del segnale e mantenerlo costante mentre l'ADC fa la conversione`, [r`a filtrare il segnale prima del campionamento`, r`a convertire il numero binario in tensione`, r`a moltiplicare la frequenza di campionamento`],
        r`L'ADC ha bisogno di un po' di tempo per convertire, e nel frattempo il valore non deve cambiare.`],
      ["F", r`Che cos'è la frequenza di campionamento $f_s$?`,
        r`il numero di letture del segnale al secondo: $f_s=1/t_s$, con $t_s$ periodo di campionamento`, [r`la massima frequenza contenuta nel segnale`, r`la frequenza del clock del microprocessore`, r`il numero di bit dell'ADC`],
        r`Il Sample & Hold legge il segnale a intervalli regolari $t_s$.`],

      /* ---------- campionamento ---------- */
      ["F", r`Che cosa afferma il teorema di Nyquist-Shannon?`,
        r`un segnale con banda limitata a $f_B$ si può ricostruire esattamente dai campioni se $f_s>2f_B$`, [r`un segnale si può ricostruire se $f_s>f_B/2$`, r`un segnale si può ricostruire solo se $f_s=f_B$`, r`la frequenza di campionamento deve essere minore della banda`],
        r`Bisogna campionare almeno due volte per ogni oscillazione della componente più veloce.`],
      ["M", r`Che cos'è l'aliasing?`,
        r`il fenomeno per cui una componente a frequenza $f>f_s/2$ produce gli stessi campioni di una a frequenza più bassa $|f-kf_s|$`, [r`l'errore dovuto all'arrotondamento al gradino più vicino`, r`il ritardo introdotto dal Sample & Hold`, r`la distorsione dovuta allo slew rate`],
        r`Dopo il campionamento le due componenti non si distinguono più e il segnale risulta falsato.`],
      ["F", r`Il libro spiega l'aliasing con le ruote delle auto che nei film sembrano girare all'indietro. Perché?`,
        r`perché si "fotografa" troppo di rado qualcosa che si muove velocemente, ottenendo un'immagine sbagliata`, [r`perché la pellicola ha troppa risoluzione`, r`perché le ruote girano davvero all'indietro durante la frenata`, r`perché il proiettore ha una lampada a $50\ \text{Hz}$`],
        r`Campionare troppo lentamente crea un movimento apparente che non esiste.`],
      ["M", r`Perché i CD audio usano una frequenza di campionamento di $44{,}1\ \text{kHz}$?`,
        r`perché l'audio arriva a $f_B=20\ \text{kHz}$ e serve $f_s>40\ \text{kHz}$`, [r`perché l'audio arriva a $44{,}1\ \text{kHz}$`, r`perché l'orecchio sente fino a $88{,}2\ \text{kHz}$`, r`perché con 16 bit servono $44{,}1$ mila livelli`],
        r`È l'applicazione diretta del teorema di Nyquist.`],
      ["M", r`Una sinusoide a $900\ \text{Hz}$ è campionata a $f_s=1\ \text{kHz}$. Che cosa "vede" il microprocessore (Esempio 10.1)?`,
        r`un segnale a $100\ \text{Hz}$ che in realtà non esiste`, [r`il segnale corretto a $900\ \text{Hz}$`, r`un segnale a $1{,}9\ \text{kHz}$`, r`un segnale costante`],
        r`$|900-1000|=100\ \text{Hz}$: è l'alias.`],
      ["D", r`Si può correggere l'aliasing elaborando i campioni dopo la conversione?`,
        r`no: dopo il campionamento la componente originale e il suo alias danno gli stessi campioni e non si possono più distinguere`, [r`sì, con un filtro passa-basso digitale`, r`sì, aumentando il numero di bit`, r`sì, ripetendo la conversione con un ADC più veloce sugli stessi campioni`],
        r`Per questo il filtro anti-aliasing va messo prima del campionatore.`],

      /* ---------- quantizzazione ---------- */
      ["F", r`Che cos'è l'LSB di un ADC a $N$ bit con intervallo di ingresso da $0$ a $V_{ref}$?`,
        r`l'altezza di un gradino, $1\ \text{LSB}=V_{ref}/2^N$: la più piccola variazione che l'ADC riesce a vedere`, [r`il bit più importante del codice, che vale $V_{ref}/2$`, r`la massima tensione convertibile, $V_{ref}\cdot2^N$`, r`il tempo necessario per una conversione`],
        r`L'ADC divide l'intervallo in $2^N$ gradini uguali.`],
      ["F", r`Quanto vale da solo il bit più significativo (MSB) di un convertitore con riferimento $V_{ref}$?`,
        r`$V_{ref}/2$`, [r`$V_{ref}/2^N$`, r`$V_{ref}$`, r`$V_{ref}/4$`],
        r`Il primo bit $b_1$ pesa $V_{ref}/2$, il secondo $V_{ref}/4$ e così via.`],
      ["M", r`Nella relazione $V_{in}=V_{ref}\sum_{n=1}^{N}b_n2^{-n}+\varepsilon_q$, quanto pesa l'ultimo bit $b_N$?`,
        r`$1\ \text{LSB}=V_{ref}/2^N$`, [r`$V_{ref}/2$`, r`$V_{ref}/N$`, r`$2^N\ \text{LSB}$`],
        r`Ogni bit vale la metà del precedente; l'ultimo vale proprio un LSB.`],
      ["M", r`Che cos'è l'errore di quantizzazione e quanto vale al massimo, con gradini centrati?`,
        r`quanto si perde arrotondando al gradino: $|\varepsilon_q|\le\frac{1}{2}\ \text{LSB}$`, [r`l'errore dovuto all'aliasing: al massimo $f_s/2$`, r`l'errore del Sample & Hold: al massimo $1\ \text{LSB}$`, r`l'errore di offset dell'amplificatore: al massimo $V_{ref}/2$`],
        r`Tutte le tensioni sullo stesso gradino danno lo stesso codice; se il gradino è centrato, l'errore massimo è mezzo gradino.`],
      ["M", r`Che effetto ha aggiungere un bit a un ADC, a parità di $V_{ref}$?`,
        r`dimezza l'LSB e quindi dimezza l'errore di quantizzazione`, [r`raddoppia l'LSB`, r`dimezza la frequenza di campionamento minima`, r`non cambia la risoluzione, solo la velocità`],
        r`$1\ \text{LSB}=V_{ref}/2^N$: con $N+1$ bit i gradini sono il doppio, alti la metà.`],
      ["M", r`Com'è fatta la caratteristica ingresso-uscita di un ADC?`,
        r`una scala con $2^N$ gradini larghi $1\ \text{LSB}$: tutte le tensioni sullo stesso gradino danno lo stesso numero`, [r`una retta continua con pendenza $2^N$`, r`una parabola`, r`un solo gradino a $V_{ref}/2$`],
        r`Dove si trovasse esattamente la tensione dentro il gradino non si sa più: è l'origine dell'errore di quantizzazione.`],
      ["M", r`Un ADC a 10 bit ha $V_{ref}=5\ \text{V}$. Quanti livelli distingue e quanto vale l'LSB (Esempio 10.2)?`,
        r`$1024$ livelli, $1\ \text{LSB}\simeq4{,}88\ \text{mV}$`, [r`$1000$ livelli, $1\ \text{LSB}=5\ \text{mV}$`, r`$512$ livelli, $1\ \text{LSB}\simeq9{,}77\ \text{mV}$`, r`$1024$ livelli, $1\ \text{LSB}\simeq2{,}44\ \text{mV}$`],
        r`$2^{10}=1024$; $5/1024\simeq4{,}88\ \text{mV}$; errore massimo $\pm2{,}44\ \text{mV}$.`],

      /* ---------- flash ---------- */
      ["F", r`Qual è il convertitore A/D più veloce tra quelli descritti?`,
        r`il convertitore flash`, [r`il convertitore ad approssimazioni successive (SAR)`, r`il DAC a scala R-2R`, r`il convertitore multicanale`],
        r`Converte in un solo passo, con tutti i comparatori che lavorano insieme.`],
      ["M", r`Nel convertitore flash, come si ottengono le tensioni di soglia?`,
        r`con una fila di $2^N$ resistori uguali alimentata da $V_{ref}$: un partitore con tante prese, a $V_{ref}/2^N$, $2V_{ref}/2^N$, …`, [r`con un DAC comandato da un registro`, r`con $N$ diodi Zener diversi`, r`con un integratore che genera una rampa`],
        r`Ogni presa del partitore va a un comparatore.`],
      ["M", r`Che cos'è il codice termometrico del convertitore flash?`,
        r`la colonna di 1 data dai comparatori con soglia sotto l'ingresso, la cui altezza dipende da $V_{in}$ come la colonnina di un termometro`, [r`il codice binario finale prodotto dal decoder`, r`il codice che indica la temperatura del chip`, r`il codice Gray usato nelle mappe di Karnaugh`],
        r`Tutti i comparatori con soglia sotto $V_{in}$ danno 1, gli altri 0; un decoder conta gli 1 e scrive il risultato in binario.`],
      ["M", r`Qual è il difetto principale del convertitore flash?`,
        r`il numero di comparatori: ne servono $2^N-1$ (255 per 8 bit, 4095 per 12 bit), quindi si usa solo con pochi bit`, [r`è molto lento, perché richiede $N$ passi`, r`richiede resistori di valori molto diversi`, r`funziona solo con segnali in continua`],
        r`Il numero di comparatori raddoppia a ogni bit in più.`],
      ["M", r`Nel convertitore flash, che cosa fa il circuito di decodifica?`,
        r`conta gli 1 del codice termometrico e scrive il risultato in binario`, [r`genera le tensioni di soglia`, r`mantiene fermo il segnale durante la conversione`, r`confronta l'ingresso con una sola soglia`],
        r`È l'ultimo stadio: dal codice termometrico al numero binario a $N$ bit.`],

      /* ---------- SAR ---------- */
      ["F", r`A quale gioco il libro paragona il convertitore ad approssimazioni successive (SAR)?`,
        r`al gioco "indovina il numero": a ogni domanda si dimezza l'intervallo`, [r`al gioco del termometro`, r`al tiro alla fune`, r`al gioco dell'oca`],
        r`"È più grande di 50?" "Sì." "Più grande di 75?" "No."… Con $N$ domande si trova un numero a $N$ bit.`],
      ["M", r`Di quali blocchi è fatto un convertitore SAR?`,
        r`un solo comparatore, un DAC e un registro`, [r`$2^N-1$ comparatori e un decoder`, r`un integratore e un contatore`, r`una scala R-2R e un sommatore`],
        r`Il registro prova i codici, il DAC li trasforma in tensione, il comparatore dice se $V_{in}$ è più grande.`],
      ["M", r`Che cosa fa il SAR al primo passo della conversione?`,
        r`mette a 1 il primo bit e gli altri a 0; il DAC genera $V_{ref}/2$ e, se $V_{in}$ è più grande, il bit resta 1, altrimenti torna 0`, [r`mette a 1 tutti i bit e li azzera uno alla volta`, r`mette a 1 l'ultimo bit e risale verso il primo`, r`confronta $V_{in}$ con tutte le soglie contemporaneamente`],
        r`Poi ripete con il secondo bit, e così via fino all'ultimo.`],
      ["M", r`Perché il SAR è il compromesso più usato, per esempio nei microcontrollori?`,
        r`perché usa un solo comparatore, al prezzo di $N$ passi invece di uno`, [r`perché è il più veloce in assoluto`, r`perché non ha errore di quantizzazione`, r`perché non richiede il Sample & Hold`],
        r`Flash: un passo, $2^N-1$ comparatori. SAR: $N$ passi, un comparatore.`],
      ["D", r`ADC SAR a 4 bit, $V_{ref}=5\ \text{V}$, $V_{in}=3{,}2\ \text{V}$ (Esempio 10.3). Qual è il risultato e quanto vale l'errore?`,
        r`$1010_2=10$, cioè $3{,}125\ \text{V}$: errore $75\ \text{mV}$, meno di $1\ \text{LSB}$`, [r`$1011_2=11$, cioè $3{,}4375\ \text{V}$: errore $237{,}5\ \text{mV}$`, r`$1100_2=12$, cioè $3{,}75\ \text{V}$`, r`$0101_2=5$, cioè $1{,}5625\ \text{V}$`],
        r`Prove: $1000$ ($2{,}5$, sì), $1100$ ($3{,}75$, no), $1010$ ($3{,}125$, sì), $1011$ ($3{,}4375$, no).`],
      ["D", r`Come si colloca la tensione corrispondente al codice finale di un SAR rispetto a $V_{in}$?`,
        r`non supera $V_{in}$ e ne differisce per meno di $1\ \text{LSB}$`, [r`è sempre maggiore di $V_{in}$ di mezzo LSB`, r`coincide sempre esattamente con $V_{in}$`, r`può differire da $V_{in}$ di molti LSB`],
        r`Un bit resta a 1 solo se $V_{in}\ge V_{DAC}$: alla fine $V_{DAC}\le V_{in}<V_{DAC}+1\ \text{LSB}$. Nell'Esempio 10.3 l'errore è $75\ \text{mV}$ con LSB di $312{,}5\ \text{mV}$.`],

      /* ---------- DAC ---------- */
      ["F", r`Quali blocchi compongono la catena di uscita che porta un numero dal microprocessore a un attuatore?`,
        r`convertitore D/A, buffer e attuatore`, [r`ADC, Sample & Hold e sensore`, r`filtro EMI, amplificatore e comparatore`, r`multiplexer, ADC e attuatore`],
        r`Il buffer fornisce la corrente necessaria all'attuatore.`],
      ["F", r`Quale relazione dà la tensione di uscita di un DAC a $N$ bit?`,
        r`$V_o=V_{ref}\displaystyle\sum_{j=1}^{N}b_j2^{-j}$`, [r`$V_o=V_{ref}\displaystyle\sum_{j=1}^{N}b_j2^{j}$`, r`$V_o=V_{ref}/2^N$`, r`$V_o=\displaystyle\sum_{j=1}^{N}b_j/V_{ref}$`],
        r`Ogni bit "acceso" aggiunge il suo peso: $V_{ref}/2$ il primo, $V_{ref}/4$ il secondo, e così via.`],
      ["M", r`Com'è fatto un DAC a resistenze pesate?`,
        r`è un sommatore invertente: ogni bit comanda un interruttore (un MOS) che collega a $V_{ref}$ un resistore, e i resistori raddoppiano da un bit all'altro ($2R$, $4R$, …)`, [r`è una fila di $2^N$ resistori uguali con un comparatore per presa`, r`è un integratore con un condensatore per bit`, r`è un non invertente con un solo resistore variabile`],
        r`Ogni bit manda nella massa virtuale $b_jV_{ref}/(2^jR)$, metà del precedente; le correnti si sommano in $R_F$.`],
      ["M", r`Quanto vale la tensione di uscita del DAC a resistenze pesate?`,
        r`$V_o=-\dfrac{R_F}{R}V_{ref}\left(b_12^{-1}+b_22^{-2}+\dots+b_N2^{-N}\right)$`, [r`$V_o=\dfrac{R}{R_F}V_{ref}\left(b_12^{-1}+\dots+b_N2^{-N}\right)$`, r`$V_o=-R_FV_{ref}\left(b_1+b_2+\dots+b_N\right)$`, r`$V_o=-\dfrac{R_F}{R}V_{ref}\left(b_12+b_24+\dots+b_N2^N\right)$`],
        r`È un sommatore invertente: $V_o=-R_F\sum_jb_jV_{ref}/(2^jR)$.`],
      ["D", r`Qual è il difetto del DAC a resistenze pesate con molti bit?`,
        r`servono resistori molto diversi (con 12 bit il più grande vale $4096R$) e difficili da costruire tutti precisi: il resistore del primo bit dovrebbe sbagliare meno di $1/4096$`, [r`servono $2^N-1$ comparatori`, r`la conversione richiede $N$ passi`, r`funziona solo con $V_{ref}$ negativa`],
        r`Per questo si preferisce la scala R-2R, con due soli valori.`],
      ["M", r`Qual è il vantaggio della scala R-2R rispetto al DAC a resistenze pesate?`,
        r`usa solo due valori di resistenza, $R$ e $2R$`, [r`non richiede l'op-amp`, r`ha una formula di uscita diversa e più precisa`, r`converte in un solo passo da analogico a digitale`],
        r`Il risultato è lo stesso, ma costruire resistori tutti uguali (in rapporto) è molto più facile.`],
      ["D", r`Qual è il "trucco" della scala R-2R che fa dimezzare la corrente da un ramo all'altro?`,
        r`da ogni nodo, guardando verso destra, si vede sempre $2R$ in parallelo a $2R$, cioè $R$: in ogni nodo la corrente si divide esattamente a metà`, [r`ogni resistore $2R$ ha il doppio della tensione del precedente`, r`gli interruttori dimezzano la tensione a ogni passo`, r`i resistori sono collegati tutti in serie`],
        r`Nei rami verticali scendono $V_{ref}/(2R)$, $V_{ref}/(4R)$, …: proprio i pesi dei bit.`],
      ["D", r`Nella scala R-2R, perché la posizione dei deviatori non cambia le correnti nei rami?`,
        r`perché ogni ramo finisce comunque a zero volt: verso la massa virtuale del sommatore ($b_j=1$) o verso la massa ($b_j=0$)`, [r`perché i deviatori sono sempre aperti`, r`perché le correnti sono imposte da generatori di corrente`, r`perché la massa virtuale è a $V_{ref}$`],
        r`Il deviatore decide solo dove va la corrente del ramo, non quanto vale.`],
      ["M", r`Che tensione di uscita dà la scala R-2R con il sommatore invertente?`,
        r`la stessa del DAC a resistenze pesate: $V_o=-R_F\dfrac{V_{ref}}{R}\displaystyle\sum_{j=1}^{N}b_j2^{-j}$`, [r`$V_o=V_{ref}\cdot2^N$`, r`$V_o=-\dfrac{R}{R_F}V_{ref}\displaystyle\sum_jb_j$`, r`$V_o=-2R_F\dfrac{V_{ref}}{R}\displaystyle\sum_jb_j2^{j}$`],
        r`Cambia la realizzazione, non il risultato.`],
      ["M", r`Nella scala R-2R, quanta corrente esce dal generatore $V_{ref}$?`,
        r`$V_{ref}/R$`, [r`$V_{ref}/(2R)$`, r`$V_{ref}/(2^NR)$`, r`$2V_{ref}/R$`],
        r`La scala vista dal generatore equivale a $R$; la corrente poi si divide a metà a ogni nodo.`],
      ["M", r`Nel DAC a resistenze pesate, quanta corrente manda nella massa virtuale il bit $j$-esimo quando è a 1?`,
        r`$V_{ref}/(2^jR)$`, [r`$V_{ref}/(jR)$`, r`$2^jV_{ref}/R$`, r`$V_{ref}/R$`],
        r`Il suo resistore vale $2^jR$ e ha ai capi $V_{ref}$ (l'altro lato è a massa virtuale).`],

      /* ---------- esempi di sistemi ---------- */
      ["F", r`Come funziona il termostato descritto nel libro?`,
        r`un comparatore confronta la tensione del sensore con quella corrispondente alla temperatura desiderata e accende o spegne il riscaldamento`, [r`un ADC a 16 bit misura la temperatura e un DAC regola la potenza`, r`un integratore accumula l'errore di temperatura`, r`un filtro passa-banda seleziona la temperatura giusta`],
        r`L'uscita è ON quando la temperatura è sotto la soglia e OFF quando la supera.`],
      ["M", r`Che problema ha un termostato con un comparatore semplice quando la temperatura è vicina alla soglia?`,
        r`basta un piccolo disturbo per far accendere e spegnere il riscaldamento di continuo`, [r`il riscaldamento resta sempre acceso`, r`il comparatore va in breakdown`, r`la temperatura viene misurata con aliasing`],
        r`Si risolve con un comparatore con isteresi.`],
      ["M", r`Come si comporta un comparatore con isteresi in un termostato?`,
        r`accende il riscaldamento sotto una soglia e lo spegne sopra un'altra, un po' più alta`, [r`usa una sola soglia, ma con un ritardo fisso`, r`spegne il riscaldamento sotto la soglia e lo accende sopra`, r`accende e spegne il riscaldamento a intervalli fissi di tempo`],
        r`Le due soglie evitano le commutazioni continue dovute ai disturbi.`],
      ["F", r`In un sistema con molti sensori, come si evita di usare un ADC per ciascuno?`,
        r`con un multiplexer analogico che collega un sensore alla volta a un unico Sample & Hold e a un unico ADC`, [r`sommando i segnali dei sensori con un sommatore invertente`, r`usando un convertitore flash con molti bit`, r`collegando tutti i sensori in parallelo all'ingresso dell'ADC`],
        r`Il multiplexer è una specie di commutatore.`],
      ["M", r`Qual è il prezzo da pagare usando un multiplexer con $K$ canali davanti a un unico ADC?`,
        r`ogni canale viene letto meno spesso: $f_{s,canale}=f_{s,ADC}/K$`, [r`ogni canale ha $K$ bit in meno`, r`l'LSB diventa $K$ volte più grande`, r`l'ADC deve avere $K$ comparatori`],
        r`La frequenza di campionamento si divide tra i canali; per Nyquist si riduce anche la banda massima di ogni segnale.`],
      ["D", r`Con 8 sensori, un multiplexer e un ADC da 100 kcampioni/s, la banda dei sensori deve stare sotto $6{,}25\ \text{kHz}$ (Esercizio 10.5). Perché in pratica si sceglie un limite ancora più basso?`,
        r`per lasciare spazio al filtro anti-aliasing, che non taglia di colpo`, [r`perché il multiplexer dimezza ancora la frequenza`, r`perché l'ADC perde un bit per ogni canale`, r`perché il Sample & Hold richiede $f_s>4f_B$`],
        r`$f_s$ per canale $=100/8=12{,}5\ \text{kHz}$, quindi $f_B<6{,}25\ \text{kHz}$; un filtro reale ha bisogno di margine.`],
      ["M", r`Per un ADC a 12 bit economico, da usare in un microcontrollore, quale architettura è più adatta?`,
        r`il SAR, perché con un solo comparatore raggiunge molti bit con $N$ passi`, [r`il flash, perché con 12 bit bastano 12 comparatori`, r`il DAC a resistenze pesate`, r`il flash, perché il SAR non può superare 8 bit`],
        r`Un flash a 12 bit richiederebbe 4095 comparatori.`],
      ["D", r`Un ADC converte $3{,}2\ \text{V}$ con 10 bit e $V_{ref}=5\ \text{V}$ (Esempio 10.2). Quale codice binario si ottiene?`,
        r`$1010001111_2$, cioè $655$`, [r`$1100100000_2$, cioè $800$`, r`$1010010000_2$, cioè $656$`, r`$0101000111_2$, cioè $327$`],
        r`$3{,}2/0{,}00488\simeq655$, che in binario è $1010001111$.`],
      ["M", r`Raddoppiando $V_{ref}$ di un ADC senza cambiare il numero di bit, che cosa succede all'LSB?`,
        r`raddoppia: la risoluzione peggiora, ma si può convertire un intervallo doppio`, [r`si dimezza`, r`non cambia`, r`si quadruplica`],
        r`$1\ \text{LSB}=V_{ref}/2^N$.`],

      ["D", r`Un segnale ha banda $5\ \text{kHz}$. Qual è la minima frequenza di campionamento e, se si campiona a $8\ \text{kHz}$, dove appare una componente a $6\ \text{kHz}$ (Esercizio 10.1)?`,
        r`$f_s>10\ \text{kHz}$; la componente appare a $2\ \text{kHz}$`, [r`$f_s>5\ \text{kHz}$; la componente appare a $6\ \text{kHz}$`, r`$f_s>10\ \text{kHz}$; la componente appare a $14\ \text{kHz}$`, r`$f_s>2{,}5\ \text{kHz}$; la componente appare a $4\ \text{kHz}$`],
        r`Nyquist: $f_s>2f_B$. Alias: $|6-8|=2\ \text{kHz}$.`],
      ["D", r`Quanti bit servono a un ADC con $V_{ref}=3{,}3\ \text{V}$ per avere un errore di quantizzazione minore di $1\ \text{mV}$ (Esercizio 10.2)?`,
        r`$11$ bit ($\text{LSB}\simeq1{,}61\ \text{mV}$, errore massimo $0{,}8\ \text{mV}$)`, [r`$10$ bit ($\text{LSB}\simeq3{,}22\ \text{mV}$)`, r`$12$ bit, perché servono $2^N>3300$`, r`$9$ bit ($\text{LSB}\simeq6{,}4\ \text{mV}$)`],
        r`$\text{LSB}<2\ \text{mV}$, quindi $2^N>1650$: $N=11$.`],
      ["D", r`Conversione SAR a 5 bit di $V_{in}=1{,}7\ \text{V}$ con $V_{ref}=4\ \text{V}$ (Esercizio 10.3). Che codice si ottiene?`,
        r`$01101_2=13$, cioè $1{,}625\ \text{V}$`, [r`$01110_2=14$, cioè $1{,}75\ \text{V}$`, r`$10000_2=16$, cioè $2\ \text{V}$`, r`$01100_2=12$, cioè $1{,}5\ \text{V}$`],
        r`$\text{LSB}=0{,}125\ \text{V}$. Prove: $10000$ ($2{,}0$, no), $01000$ ($1{,}0$, sì), $01100$ ($1{,}5$, sì), $01110$ ($1{,}75$, no), $01101$ ($1{,}625$, sì).`],
      ["D", r`Un DAC a resistenze pesate a 4 bit ha $R=R_F=10\ \text{k}\Omega$ e $V_{ref}=5\ \text{V}$ (Esercizio 10.4). Quanto vale $V_o$ per i codici $0001$, $1000$, $1111$?`,
        r`$-0{,}3125\ \text{V}$, $-2{,}5\ \text{V}$, $-4{,}6875\ \text{V}$`, [r`$-2{,}5\ \text{V}$, $-0{,}3125\ \text{V}$, $-4{,}6875\ \text{V}$`, r`$-0{,}3125\ \text{V}$, $-2{,}5\ \text{V}$, $-5\ \text{V}$`, r`$+0{,}3125\ \text{V}$, $+2{,}5\ \text{V}$, $+4{,}6875\ \text{V}$`],
        r`$V_o=-5\sum_jb_j2^{-j}$: $0001\to-5/16$, $1000\to-5/2$, $1111\to-5\cdot15/16$.`],
      ["D", r`Perché portare il segnale, con l'amplificatore, a occupare tutto l'intervallo $[0,V_{ref}]$ rende la conversione più precisa?`,
        r`perché l'errore di quantizzazione resta di mezzo LSB, ma diventa più piccolo rispetto all'ampiezza del segnale, che usa tutti i livelli`, [r`perché l'amplificatore riduce l'LSB dell'ADC`, r`perché l'amplificatore elimina l'aliasing`, r`perché così l'ADC può lavorare con meno bit e quindi più velocemente`],
        r`Un segnale piccolo cadrebbe su pochi gradini: lo stesso errore assoluto peserebbe molto di più.`],
      ["D", r`Confronta un ADC flash e un SAR a 8 bit: comparatori e passi necessari.`,
        r`flash: 255 comparatori, un passo; SAR: un comparatore, 8 passi`, [r`flash: 8 comparatori, 8 passi; SAR: 255 comparatori, un passo`, r`flash: 256 comparatori, un passo; SAR: 8 comparatori, un passo`, r`entrambi: un comparatore, 8 passi`],
        r`Flash: $2^N-1$ comparatori in parallelo. SAR: un comparatore e un passo per bit.`],
      ["M", r`In un ADC SAR, quanti passi di confronto servono per una conversione a $N$ bit?`,
        r`$N$`, [r`$2^N$`, r`$2^N-1$`, r`uno solo`],
        r`A ogni passo si decide un bit, dal più significativo al meno significativo.`],

      /* ---------- generatori ---------- */
      () => { const fb = pick([1, 2, 3.4, 5, 10, 15, 20]); const fs = 2 * fb;
        const m = mcx(fs, [fb, fb / 2, 4 * fb], kHz);
        return ["F", r`Un segnale ha banda $f_B=${n(fb)}\ \text{kHz}$. Sopra quale frequenza bisogna campionarlo per poterlo ricostruire?`, m.good, m.bad,
          r`Nyquist: $f_s>2f_B=${n(fs)}\ \text{kHz}$.`]; },
      () => { const fs = pick([8, 10, 20, 44.1, 48]); const fb = fs / 2;
        const m = mcx(fb, [fs, 2 * fs, fs / 4], kHz);
        return ["F", r`Un sistema campiona a $f_s=${n(fs)}\ \text{kHz}$. Qual è la massima banda che può avere il segnale per evitare l'aliasing?`, m.good, m.bad,
          r`Serve $f_B<f_s/2=${n(fb)}\ \text{kHz}$.`]; },
      () => { const fs = pick([1000, 2000, 8000, 10000]); const d = rnd(fs / 20, fs * 0.45, fs / 20); const up = pick([true, false]); const f = up ? fs + d : fs - d;
        const m = mcx(d, [f, f + fs, fs / 2, Math.abs(f - fs / 2)], Hz);
        return ["M", r`Una sinusoide a $${n(f, 4)}\ \text{Hz}$ viene campionata a $f_s=${n(fs, 4)}\ \text{Hz}$ senza filtro anti-aliasing. A che frequenza apparirà dopo il campionamento?`, m.good, m.bad,
          r`La frequenza supera $f_s/2$: l'alias è $|f-f_s|=|${n(f, 4)}-${n(fs, 4)}|=${n(d, 4)}\ \text{Hz}$.`]; },
      () => { const fs = pick([8, 10, 12, 16]), fb = fs / 2 - pick([1, 2, 3]); const f = fs / 2 + pick([1, 2, 3]); const al = fs - f;
        const m = mcx(al, [f, f - fs / 2, 2 * fs - f], kHz);
        return ["M", r`Un segnale ha banda utile $${n(fb)}\ \text{kHz}$, ma contiene anche un disturbo a $${n(f)}\ \text{kHz}$. Campionando a $${fs}\ \text{kHz}$ senza filtro anti-aliasing, dove si "traveste" il disturbo?`, m.good, m.bad,
          r`$${n(f)}\ \text{kHz}>f_s/2$: appare a $|${n(f)}-${fs}|=${n(al)}\ \text{kHz}$, dentro la banda utile, e non si può più togliere.`]; },
      () => { const fs = pick([1, 2, 5, 10, 20, 50, 100]); const ts = 1000 / fs;
        const m = mcx(ts, [fs, ts * 1000, ts / 2], us);
        return ["F", r`Un Sample & Hold campiona a $f_s=${fs}\ \text{kHz}$. Quanto vale il periodo di campionamento?`, m.good, m.bad,
          r`$t_s=1/f_s=1/(${fs}\cdot10^3)\ \text{s}=${n(ts)}\ \mu\text{s}$.`]; },
      () => { const N = pick([8, 10, 12, 16]), vr = pick([1, 2.5, 3.3, 5, 10]); const l = vr / 2 ** N * 1000;
        const m = mcx(l, [vr / N * 1000, vr / 2 ** (N - 1) * 1000, vr / (2 ** N - 1) * 1000 * 10, l / 2], mV);
        return ["F", r`Un ADC a $${N}$ bit converte tensioni tra $0$ e $${n(vr)}\ \text{V}$. Quanto vale $1\ \text{LSB}$?`, m.good, m.bad,
          r`$1\ \text{LSB}=V_{ref}/2^N=${n(vr)}/${2 ** N}\simeq${n(l)}\ \text{mV}$.`]; },
      () => { const N = int(4, 16); const lv = 2 ** N;
        const m = mcx(lv, [2 * N, lv - 1, lv * 2], num);
        return ["F", r`Quanti livelli distingue un ADC a $${N}$ bit?`, m.good, m.bad,
          r`$2^N=2^{${N}}=${lv}$ livelli.`]; },
      () => { const N = pick([8, 10, 12]), vr = pick([2.5, 3.3, 5]); const l = vr / 2 ** N * 1000; const e = l / 2;
        const m = mcx(e, [l, 2 * l, e / 2], mV);
        return ["M", r`Qual è l'errore massimo di quantizzazione di un ADC a $${N}$ bit con $V_{ref}=${n(vr)}\ \text{V}$ (gradini centrati)?`, m.good, m.bad,
          r`$1\ \text{LSB}=${n(vr)}/${2 ** N}\simeq${n(l)}\ \text{mV}$; $|\varepsilon_q|\le\frac{1}{2}\ \text{LSB}\simeq${n(e)}\ \text{mV}$.`]; },
      () => { const vr = pick([1, 2.5, 3.3, 5, 10]), e = pick([0.5, 1, 2, 5]); const ratio = vr / (2 * e / 1000); const N = Math.ceil(Math.log2(ratio) + 1e-9);
        const m = mcx(N, [N - 1, N + 1, Math.ceil(Math.log2(vr / (e / 1000)))], num);
        return ["D", r`Quanti bit servono almeno a un ADC con $V_{ref}=${n(vr)}\ \text{V}$ per avere un errore di quantizzazione minore di $${n(e)}\ \text{mV}$?`, m.good, m.bad,
          r`Serve $\frac{1}{2}\ \text{LSB}<${n(e)}\ \text{mV}$, cioè $\text{LSB}<${n(2 * e)}\ \text{mV}$: $2^N>${n(vr)}/${n(2 * e / 1000)}\simeq${n(ratio, 4)}$, quindi $N=${N}$ ($\text{LSB}\simeq${n(vr / 2 ** N * 1000)}\ \text{mV}$).`]; },
      () => { const N = pick([8, 10]), vr = pick([2.5, 3.3, 5]); const l = vr / 2 ** N; const k = int(5, 2 ** N - 5); const vin = Number(((k + rnd(0.1, 0.4, 0.05)) * l).toPrecision(5)); const code = Math.floor(vin / l);
        const m = mcx(code, [code + 1, code - 1, Math.floor(vin / (vr / 2 ** (N - 1)))], (x) => "$" + x + "$");
        return ["M", r`Un ADC a $${N}$ bit con $V_{ref}=${n(vr)}\ \text{V}$ riceve $V_{in}=${n(vin, 5)}\ \text{V}$. Quale codice (in decimale) produce, prendendo il gradino in cui cade la tensione?`, m.good, m.bad,
          r`$1\ \text{LSB}=${n(l * 1000, 4)}\ \text{mV}$; $V_{in}/\text{LSB}\simeq${n(vin / l, 5)}$: il gradino è il numero $${code}$.`]; },
      () => { const N = pick([4, 5]), vr = pick([4, 5, 8, 3.2, 1.6]); const l = vr / 2 ** N; let code, vin;
        do { vin = rnd(0.1, vr - 0.1, 0.01); code = Math.floor(vin / l + 1e-9); } while (Math.abs(vin / l - Math.round(vin / l)) < 0.08);
        let reg = 0; const rows = [];
        for (let b = N - 1; b >= 0; b--) { const tr = reg | (1 << b); const vd = tr * l; const ok = vin >= vd; rows.push(r`${bin(tr, N)}\ (${n(vd, 4)}\ \text{V},\ ${ok ? "\\text{sì}" : "\\text{no}"})`); if (ok) reg = tr; }
        const good = bfmt(bin(code, N)); const rev = bin(code, N).split("").reverse().join("");
        const bad = pick4(good, [bfmt(bin(Math.min(code + 1, 2 ** N - 1), N)), bfmt(bin(Math.max(code - 1, 0), N)), bfmt(rev), bfmt(bin(2 ** N - 1 - code, N)), bfmt(bin((code + 2) % 2 ** N, N))]);
        return ["D", r`Conversione SAR a $${N}$ bit di $V_{in}=${n(vin)}\ \text{V}$ con $V_{ref}=${n(vr)}\ \text{V}$. Quale codice si ottiene?`, good, bad,
          r`$\text{LSB}=${n(l, 4)}\ \text{V}$. Prove: $${rows.join(";\\ ")}$. Risultato $${bin(code, N)}_2=${code}$, cioè $${n(code * l, 4)}\ \text{V}$.`]; },
      () => { const N = pick([4, 8]), vr = pick([4, 5, 8, 10]); const vin = rnd(0.2, vr - 0.2, 0.1); if (Math.abs(vin - vr / 2) < 0.15) return ["M", r`In un SAR con $V_{ref}=8\ \text{V}$ e $V_{in}=5\ \text{V}$, che tensione genera il DAC al secondo passo?`, r`$6\ \text{V}$`, [r`$2\ \text{V}$`, r`$4\ \text{V}$`, r`$5\ \text{V}$`], r`Primo passo: $4\ \text{V}$, sì ($b_1=1$). Secondo passo: codice $11\dots$, $V_{ref}(1/2+1/4)=6\ \text{V}$.`];
        const b1 = vin >= vr / 2; const v2 = b1 ? 0.75 * vr : 0.25 * vr;
        const m = mcx(v2, [b1 ? 0.25 * vr : 0.75 * vr, vr / 2, vr / 4 + vr / 2 + vr / 8], V);
        return ["M", r`Un ADC SAR a $${N}$ bit ha $V_{ref}=${n(vr)}\ \text{V}$ e converte $V_{in}=${n(vin)}\ \text{V}$. Che tensione genera il DAC al secondo passo?`, m.good, m.bad,
          r`Primo passo: $V_{DAC}=V_{ref}/2=${n(vr / 2)}\ \text{V}$; $V_{in}$ ${b1 ? "è maggiore: $b_1=1$" : "è minore: $b_1=0$"}. Secondo passo: codice $${b1 ? "11" : "01"}0\dots$, cioè $${n(v2)}\ \text{V}$.`]; },
      () => { const N = pick([4, 5, 6, 8]), vr = pick([1, 2, 4, 5, 8, 10]); const k = int(1, 2 ** N - 1); const vo = vr * k / 2 ** N; const rev = parseInt(bin(k, N).split("").reverse().join(""), 2);
        const m = mcx(vo, [vr * rev / 2 ** N, vr * k / 2 ** (N - 1), vr * k / (2 ** N - 1) + (k === 2 ** N - 1 ? 0.1 : 0), k / 2 ** N], V);
        return ["M", r`Un DAC a $${N}$ bit con $V_{ref}=${n(vr)}\ \text{V}$ riceve il codice $${bin(k, N)}$ (il primo bit è l'MSB). Quanto vale $V_o=V_{ref}\sum_jb_j2^{-j}$?`, m.good, m.bad,
          r`Il codice vale $${k}$ in decimale: $V_o=V_{ref}\cdot${k}/2^{${N}}=${n(vo, 4)}\ \text{V}$.`]; },
      () => { const vr = pick([5, 10, 2.5]), q = pick([1, 0.5, 2]); const k = int(1, 15); const s = k / 16; const vo = -q * vr * s; const rev = parseInt(bin(k, 4).split("").reverse().join(""), 2) / 16;
        const m = mcx(vo, [-vo, -q * vr * rev, -q * vr * s * 2, -vr * s / q], V);
        const rr = q === 1 ? r`R_F=R=10\ \text{k}\Omega` : q === 0.5 ? r`R=20\ \text{k}\Omega,\ R_F=10\ \text{k}\Omega` : r`R=10\ \text{k}\Omega,\ R_F=20\ \text{k}\Omega`;
        return ["D", r`Un DAC a resistenze pesate a 4 bit ha $${rr}$ e $V_{ref}=${n(vr)}\ \text{V}$. Quanto vale $V_o$ per il codice $${bin(k, 4)}$?`, m.good, m.bad,
          r`$V_o=-\dfrac{R_F}{R}V_{ref}\sum_jb_j2^{-j}=-${n(q)}\cdot${n(vr)}\cdot\dfrac{${k}}{16}=${n(vo, 4)}\ \text{V}$.`]; },
      () => { const N = int(3, 12); const c = 2 ** N - 1;
        const m = mcx(c, [2 ** N, N, 2 ** (N - 1)], num);
        return ["F", r`Quanti comparatori servono a un convertitore flash a $${N}$ bit?`, m.good, m.bad,
          r`$2^N-1=${c}$. Per questo il flash si usa solo con pochi bit.`]; },
      () => { const N = pick([4, 6, 8, 10, 12]); const m = mcx(2 ** N, [N, 2 ** (N - 1), 2 * N], (x) => r`$${x}R$`);
        return ["M", r`In un DAC a resistenze pesate a $${N}$ bit, il resistore del primo bit vale $2R$. Quanto vale quello dell'ultimo bit?`, m.good, m.bad,
          r`I resistori raddoppiano da un bit all'altro: l'ultimo vale $2^NR=${2 ** N}R$. Con valori così diversi è difficile avere precisione.`]; },
      () => { const K = pick([4, 8, 16, 10]), fs = pick([50, 100, 200, 500]); const fb = fs / (2 * K);
        const m = mcx(fb, [fs / K, fs / 2, fs * K / 2], kHz);
        return ["M", r`$${K}$ sensori sono collegati a un multiplexer e a un ADC da $${fs}$ kcampioni/s. Qual è la massima banda teorica dei segnali dei sensori?`, m.good, m.bad,
          r`Ogni canale è campionato a $${fs}/${K}=${n(fs / K)}\ \text{kHz}$; per Nyquist $f_B<${n(fb)}\ \text{kHz}$ (in pratica meno, per il filtro).`]; },
      () => { const K = pick([4, 8, 16, 32]), fs = pick([100, 200, 500, 1000]); const fc = fs / K;
        const m = mcx(fc, [fs * K, fs, fc / 2], kHz);
        return ["F", r`Un ADC da $${fs}$ kcampioni/s legge a turno $${K}$ canali tramite un multiplexer. Con che frequenza viene campionato ciascun canale?`, m.good, m.bad,
          r`$f_{s,canale}=f_{s,ADC}/K=${fs}/${K}=${n(fc)}\ \text{kHz}$.`]; },
      () => { const vr = pick([5, 10]), rk = pick([1, 10]), j = int(1, 4); const i = vr / (2 ** j * rk) * 1000;
        const m = mcx(i, [vr / (j * rk) * 1000, vr / rk * 1000, i / 2], uA);
        return ["M", r`In una scala R-2R con $R=${rk}\ \text{k}\Omega$ e $V_{ref}=${vr}\ \text{V}$, quanta corrente scende nel ramo verticale del bit $b_${j}$?`, m.good, m.bad,
          r`Dal generatore esce $V_{ref}/R$ e a ogni nodo la corrente si dimezza: nel ramo $j$ scende $V_{ref}/(2^jR)=${vr}/(${2 ** j}\cdot${rk}\ \text{k}\Omega)=${n(i)}\ \mu\text{A}$.`]; },
      () => { const N = pick([3, 4]), vr = pick([4, 8, 5]); const l = vr / 2 ** N; let vin; do { vin = rnd(0.1, vr - 0.1, 0.1); } while (Math.abs(vin / l - Math.round(vin / l)) < 0.1); const k = Math.floor(vin / l);
        const m = mcx(k, [k + 1, 2 ** N - 1 - k, N], (x) => "$" + x + "$");
        return ["M", r`In un convertitore flash a $${N}$ bit con $V_{ref}=${n(vr)}\ \text{V}$ le soglie sono a multipli di $V_{ref}/2^N$. Con $V_{in}=${n(vin)}\ \text{V}$, quanti comparatori danno 1?`, m.good, m.bad,
          r`Soglie a $${n(l)}$, $${n(2 * l)}$, … $\text{V}$: quelle sotto $${n(vin)}\ \text{V}$ sono $${k}$ (codice termometrico alto $${k}$).`]; },
      () => { const n1 = pick([8, 10]), d = pick([2, 3, 4]); const f = 2 ** d;
        const m = mcx(f, [d, 2 * d, f * 2], num);
        return ["M", r`Si passa da un ADC a $${n1}$ bit a uno a $${n1 + d}$ bit con lo stesso $V_{ref}$. Di quale fattore si riduce l'LSB?`, m.good, m.bad,
          r`Ogni bit in più dimezza l'LSB: $${d}$ bit in più lo dividono per $2^{${d}}=${f}$.`]; },
      () => { const vr = pick([2, 4, 5, 8, 10]), j = int(1, 5); const w = vr / 2 ** j;
        const m = mcx(w, [vr / j, vr / 2 ** (j - 1), vr * 2 ** -(j + 1)], V);
        return ["F", r`In un convertitore con $V_{ref}=${vr}\ \text{V}$, quanto pesa il bit $b_${j}$ (con $b_1$ MSB)?`, m.good, m.bad,
          r`Il bit $j$-esimo pesa $V_{ref}\cdot2^{-j}=${vr}/${2 ** j}=${n(w)}\ \text{V}$.`]; },
      () => { const N = pick([8, 10, 12]), vr = pick([2.5, 4.096, 5]); const k = int(1, 2 ** N - 1); const v = vr * k / 2 ** N;
        const m = mcx(v, [vr * k / N, vr * (k + 1) / 2 ** N + 0.5, v / 2], V);
        return ["M", r`Un ADC a $${N}$ bit con $V_{ref}=${n(vr, 4)}\ \text{V}$ restituisce il codice decimale $${k}$. A che tensione corrisponde (estremo inferiore del gradino)?`, m.good, m.bad,
          r`$V=k\cdot\text{LSB}=${k}\cdot${n(vr, 4)}/${2 ** N}\simeq${n(v, 4)}\ \text{V}$.`]; },
      () => { const N = pick([4, 6, 8, 10]), q = pick([1, 2, 0.5]), vr = pick([5, 10]); const vo = -q * vr * (1 - 2 ** -N);
        const m = mcx(vo, [-q * vr, -q * vr * N / 2, q * vr * (1 - 2 ** -N), -vr * (1 - 2 ** -N) / q], (x) => "$" + n(x, 5) + r`\ \text{V}$`);
        return ["D", r`Un DAC a scala R-2R a $${N}$ bit ha $R_F/R=${n(q)}$ e $V_{ref}=${vr}\ \text{V}$. Quanto vale $V_o$ con tutti i bit a 1?`, m.good, m.bad,
          r`$\sum_{j=1}^{${N}}2^{-j}=1-2^{-${N}}$: $V_o=-${n(q)}\cdot${vr}\cdot(1-2^{-${N}})\simeq${n(vo, 5)}\ \text{V}$, un LSB sotto il fondo scala.`]; },
      () => { const N = pick([8, 10, 12]), tp = pick([0.5, 1, 2]); const tc = N * tp; const fmax = 1000 / tc;
        const m = mcx(tc, [tp, 2 ** N * tp / 100, (2 ** N - 1) * tp], us);
        return ["M", r`Un ADC SAR a $${N}$ bit impiega $${n(tp)}\ \mu\text{s}$ per ogni confronto. Quanto dura una conversione?`, m.good, m.bad,
          r`Servono $N=${N}$ passi: $${N}\cdot${n(tp)}=${n(tc)}\ \mu\text{s}$ (al massimo circa $${n(fmax)}$ mila conversioni al secondo).`]; },
      () => { const K = pick([4, 8, 16]), fb = pick([1, 2, 5, 10]); const fs = 2 * fb * K;
        const m = mcx(fs, [fb * K, 2 * fb, fs * 2], kHz);
        return ["D", r`Un sistema con multiplexer deve acquisire $${K}$ sensori, ciascuno con banda $${fb}\ \text{kHz}$, con un solo ADC. Quale frequenza di campionamento minima deve avere l'ADC (teorica)?`, m.good, m.bad,
          r`Ogni canale richiede $f_s>2f_B=${2 * fb}\ \text{kHz}$; l'ADC serve $K$ canali: $f_{s,ADC}>${K}\cdot${2 * fb}=${fs}\ \text{kHz}$.`]; },
      () => { const vmax = pick([0.1, 0.2, 0.5, 1]), vr = pick([2.5, 5]); const g = vr / vmax;
        const m = mcx(g, [vmax / vr, g / 2, g * 2], (x) => "$" + n(x) + "$");
        return ["M", r`Un sensore dà una tensione tra $0$ e $${n(vmax)}\ \text{V}$; l'ADC accetta da $0$ a $${vr}\ \text{V}$. Che guadagno deve avere l'amplificatore per sfruttare tutti i livelli?`, m.good, m.bad,
          r`Il massimo del segnale deve arrivare a $V_{ref}$: $G=${vr}/${n(vmax)}=${n(g)}$.`]; },
      () => { const fs = pick([1000, 2000, 10000]); const d = rnd(fs / 20, fs * 0.45, fs / 20); const f = 2 * fs - d;
        const m = mcx(d, [f - fs, f, fs - d / 2], Hz);
        return ["D", r`Una sinusoide a $${n(f, 5)}\ \text{Hz}$ viene campionata a $f_s=${n(fs, 5)}\ \text{Hz}$. A che frequenza apparirà, tra $0$ e $f_s/2$?`, m.good, m.bad,
          r`L'alias è $|f-kf_s|$ con il $k$ intero più vicino: $k=2$, $|${n(f, 5)}-${n(2 * fs, 5)}|=${n(d, 5)}\ \text{Hz}$.`]; },
    ];
  })()
});
