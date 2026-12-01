(() => {
const c = 3e8, e0 = 8.85e-12, mu0 = 4 * Math.PI * 1e-7;
const U = (unit) => (x) => "$" + G.u(x, unit) + "$";
registerTopic("onde", {
  name: "Onde elettromagnetiche",
  blurb: "Maxwell, corrente di spostamento, onde, equazione d'onda, vettore di Poynting, intensità, radiazione",
  questions: [
    // ===== Corrente di spostamento e Ampère-Maxwell =====
    ["F", r`Che cos'è la densità di corrente di spostamento nel vuoto?`,
      r`$\vec j_s=\varepsilon_0\dfrac{\partial\vec E}{\partial t}$`,
      [r`$\vec j_s=\varepsilon_0\vec E$`, r`$\vec j_s=\dfrac{1}{\mu_0}\dfrac{\partial\vec B}{\partial t}$`, r`$\vec j_s=\rho\vec v$`],
      r`Maxwell ha aggiunto alla legge di Ampère il termine $\varepsilon_0\,\partial\vec E/\partial t$, che ha le dimensioni di una densità di corrente ($\text{A/m}^2$) anche dove non si muovono cariche.`],
    ["F", r`Perché fu necessario aggiungere il termine di spostamento alla legge di Ampère?`,
      r`Perché senza di esso la legge sarebbe incompatibile con la conservazione della carica quando i campi variano nel tempo`,
      [r`Perché la legge di Ampère originale vale solo per campi magnetici molto intensi`, r`Perché altrimenti non esisterebbe la forza di Lorentz`, r`Perché la legge di Ampère originale non vale per i conduttori ohmici`],
      r`Da $\nabla\times\vec B=\mu_0\vec j$ segue $\nabla\cdot\vec j=0$, falso quando $\rho$ varia (ad esempio un condensatore in carica): serve $\vec j+\varepsilon_0\partial\vec E/\partial t$.`],
    ["M", r`Un condensatore piano si sta caricando con una corrente $i$ nei fili. Tra le armature (vuoto) la corrente di spostamento totale $i_s$ vale:`,
      r`$i_s=i$`, [r`$i_s=0$`, r`$i_s=i/2$`, r`$i_s=\varepsilon_0 i$`],
      r`Attraversando la superficie tra le armature, $-i+i_s=0$ (la corrente totale è solenoidale): $i_s=i$. La variazione di $\vec E$ equivale a una corrente.`],
    ["M", r`La forma integrale della legge di Ampère–Maxwell nel vuoto, per una linea chiusa $\gamma$ e una superficie $\Sigma$ che si appoggia su di essa, è:`,
      r`$\displaystyle\oint_\gamma\vec B\cdot d\vec s=\mu_0\left(i+\varepsilon_0\dfrac{d\Phi(\vec E)}{dt}\right)$`,
      [r`$\displaystyle\oint_\gamma\vec B\cdot d\vec s=\mu_0 i+\dfrac{d\Phi(\vec E)}{dt}$`, r`$\displaystyle\oint_\gamma\vec B\cdot d\vec s=\mu_0\varepsilon_0\dfrac{d\Phi(\vec B)}{dt}$`, r`$\displaystyle\oint_\gamma\vec E\cdot d\vec s=-\dfrac{d\Phi(\vec B)}{dt}$`],
      r`La circuitazione di $\vec B$ è $\mu_0$ per la corrente concatenata totale $i+i_s$, con $i_s=\varepsilon_0\,d\Phi(\vec E)/dt$. L'ultima opzione è la legge di Faraday.`],
    ["D", r`Tra le armature di un condensatore (vuoto) si ha $\vec j=0$, eppure in presenza di un campo $\vec E$ variabile nel tempo il campo magnetico:`,
      r`può essere non nullo, perché $\nabla\times\vec B=\mu_0\varepsilon_0\,\partial\vec E/\partial t\neq0$`,
      [r`è sempre nullo perché non ci sono cariche in moto`, r`è nullo perché $\nabla\cdot\vec B=0$`, r`è non nullo solo se $\vec E$ è costante`],
      r`La quarta equazione di Maxwell lega la circolazione di $\vec B$ anche alla variazione di $\vec E$, non solo a $\vec j$.`],
    ["D", r`Un condensatore piano a armature circolari di raggio $R$ si carica con corrente $i$. Il modulo di $B$ tra le armature, a distanza $r<R$ dall'asse (trascurando gli effetti di bordo), è:`,
      r`$B=\dfrac{\mu_0\, i\, r}{2\pi R^2}$`,
      [r`$B=\dfrac{\mu_0\, i}{2\pi r}$`, r`$B=\dfrac{\mu_0\, i\, r}{2\pi R}$`, r`$B=\dfrac{\mu_0\, i}{2\pi R}$`],
      r`$E$ è uniforme, quindi $i_s$ concatenata dal cerchio di raggio $r$ è $i\,\pi r^2/\pi R^2$. Da $B\,2\pi r=\mu_0 i\,r^2/R^2$ si ricava il risultato (cresce linearmente con $r$).`],
    ["D", r`In presenza di dielettrici la corrente di spostamento viene scritta come $i_s=\dfrac{d\Phi(\vec D)}{dt}$. Ciò è conseguenza di:`,
      r`$\nabla\cdot\vec D=\rho$, per cui $\vec j+\partial\vec D/\partial t$ ha divergenza nulla`,
      [r`$\nabla\cdot\vec B=0$`, r`$\nabla\times\vec E=-\partial\vec B/\partial t$`, r`$\vec D=\varepsilon_0\vec E$ sempre valida in ogni mezzo`],
      r`Dall'equazione di continuità e da $\nabla\cdot\vec D=\rho$ si ottiene $\nabla\cdot(\vec j+\partial\vec D/\partial t)=0$: la corrente totale è solenoidale.`],
    ["M", r`In presenza di mezzi dielettrici e magnetizzati la quarta equazione di Maxwell, scritta con il campo $\vec H$, diventa:`,
      r`$\nabla\times\vec H=\vec j+\dfrac{\partial\vec D}{\partial t}$`,
      [r`$\nabla\times\vec H=\vec j+\dfrac{\partial\vec B}{\partial t}$`, r`$\nabla\times\vec H=\mu_0\left(\vec j+\dfrac{\partial\vec D}{\partial t}\right)$`, r`$\nabla\times\vec H=\vec j$`],
      r`Le correnti di magnetizzazione ($\nabla\times\vec M$) sono assorbite nella definizione di $\vec H=\vec B/\mu_0-\vec M$, con $\vec j$ di conduzione.`],

    // ===== Equazioni di Maxwell =====
    ["F", r`Quale equazione di Maxwell (vuoto, forma differenziale) è la legge di Gauss per il campo elettrico?`,
      r`$\nabla\cdot\vec E=\dfrac{\rho}{\varepsilon_0}$`,
      [r`$\nabla\cdot\vec B=0$`, r`$\nabla\times\vec E=-\dfrac{\partial\vec B}{\partial t}$`, r`$\nabla\times\vec E=\dfrac{\rho}{\varepsilon_0}$`],
      r`La divergenza di $\vec E$ è la densità di carica divisa per $\varepsilon_0$: le cariche sono sorgenti di $\vec E$.`],
    ["F", r`La legge di Faraday in forma differenziale è:`,
      r`$\nabla\times\vec E=-\dfrac{\partial\vec B}{\partial t}$`,
      [r`$\nabla\times\vec E=\dfrac{\partial\vec B}{\partial t}$`, r`$\nabla\cdot\vec E=-\dfrac{\partial\vec B}{\partial t}$`, r`$\nabla\times\vec B=-\dfrac{\partial\vec E}{\partial t}$`],
      r`Un campo $\vec B$ variabile genera un campo $\vec E$ non conservativo; il segno meno è la legge di Lenz.`],
    ["F", r`Che cosa esprime l'equazione $\nabla\cdot\vec B=0$?`,
      r`Che le linee di $\vec B$ sono chiuse (non esistono monopoli magnetici)`,
      [r`Che il campo magnetico è sempre nullo`, r`Che $\vec B$ è conservativo`, r`Che non esistono correnti elettriche`],
      r`Il flusso di $\vec B$ attraverso ogni superficie chiusa è nullo: non ci sono "cariche magnetiche" sorgenti.`],
    ["F", r`Quale equazione di Maxwell descrive la generazione di un campo elettrico da parte di un campo magnetico variabile?`,
      r`La legge di Faraday`, [r`La legge di Gauss per $\vec E$`, r`La legge di Gauss per $\vec B$`, r`La legge di Ampère–Maxwell`],
      r`$\nabla\times\vec E=-\partial\vec B/\partial t$: a $\vec B$ variabile corrisponde un $\vec E$ a circuitazione non nulla.`],
    ["M", r`Le equazioni di Maxwell valgono:`,
      r`in generale, sia per campi statici sia per campi variabili nel tempo`,
      [r`solo per campi statici`, r`solo per campi variabili nel tempo`, r`solo in assenza di cariche`],
      r`Sono le leggi fondamentali dell'elettromagnetismo; nel caso statico si riducono a elettrostatica e magnetostatica disaccoppiate.`],
    ["M", r`Nel vuoto, in assenza di cariche libere e di correnti ($\rho=0$, $\vec j=0$), la quarta equazione di Maxwell si scrive:`,
      r`$\nabla\times\vec B=\varepsilon_0\mu_0\dfrac{\partial\vec E}{\partial t}$`,
      [r`$\nabla\times\vec B=0$`, r`$\nabla\times\vec B=\dfrac{\varepsilon_0}{\mu_0}\dfrac{\partial\vec E}{\partial t}$`, r`$\nabla\times\vec B=-\varepsilon_0\mu_0\dfrac{\partial\vec E}{\partial t}$`],
      r`Resta solo il termine di spostamento: $\nabla\times\vec B=\mu_0\varepsilon_0\,\partial\vec E/\partial t$. È questa l'equazione che accoppia i campi permettendo la propagazione.`],
    ["D", r`Nelle equazioni di Maxwell in un materiale, quali campi compaiono nelle leggi di Gauss per l'elettricità e di Ampère–Maxwell?`,
      r`$\nabla\cdot\vec D=\rho$ e $\nabla\times\vec H=\vec j+\partial\vec D/\partial t$`,
      [r`$\nabla\cdot\vec E=\rho$ e $\nabla\times\vec B=\vec j+\partial\vec E/\partial t$`, r`$\nabla\cdot\vec H=\rho$ e $\nabla\times\vec D=\vec j+\partial\vec H/\partial t$`, r`$\nabla\cdot\vec D=0$ e $\nabla\times\vec H=\partial\vec D/\partial t$ sempre`],
      r`Le sorgenti libere $\rho$ e $\vec j$ si legano a $\vec D$ e $\vec H$; la legge di Faraday e $\nabla\cdot\vec B=0$ restano invariate.`],
    ["F", r`La densità di energia elettromagnetica nel vuoto è:`,
      r`$u=\dfrac12\varepsilon_0E^2+\dfrac{B^2}{2\mu_0}$`,
      [r`$u=\varepsilon_0E^2+\dfrac{B^2}{\mu_0}$ per ogni configurazione`, r`$u=\dfrac12\varepsilon_0E+\dfrac{B}{2\mu_0}$`, r`$u=\dfrac12\mu_0E^2+\dfrac{B^2}{2\varepsilon_0}$`],
      r`È la somma della densità di energia elettrica $\tfrac12\varepsilon_0E^2$ e magnetica $B^2/2\mu_0$. L'opzione con $\varepsilon_0E^2+B^2/\mu_0$ vale solo per un'onda piana.`],
    ["D", r`Prendendo la divergenza della quarta equazione di Maxwell e usando la prima, si ottiene:`,
      r`l'equazione di continuità $\nabla\cdot\vec j=-\partial\rho/\partial t$`,
      [r`$\nabla\cdot\vec B=0$`, r`$\nabla\cdot\vec j=0$ sempre`, r`$\nabla\times\vec j=-\partial\rho/\partial t$`],
      r`$\nabla\cdot(\nabla\times\vec B)=0$ implica $\nabla\cdot\vec j=-\varepsilon_0\partial(\nabla\cdot\vec E)/\partial t=-\partial\rho/\partial t$.`],
    ["M", r`Quale equazione di Maxwell esprime l'assenza di monopoli magnetici?`,
      r`$\nabla\cdot\vec B=0$`, [r`$\nabla\cdot\vec E=\rho/\varepsilon_0$`, r`$\nabla\times\vec E=-\partial\vec B/\partial t$`, r`$\nabla\times\vec B=\mu_0\vec j$`],
      r`Flusso nullo di $\vec B$ attraverso ogni superficie chiusa: non esistono sorgenti puntiformi di $\vec B$, e le linee di campo sono chiuse.`],

    // ===== Onde in generale =====
    ["F", r`L'equazione di D'Alembert per un'onda piana $\xi(x,t)$ che si propaga con velocità $v$ è:`,
      r`$\dfrac{\partial^2\xi}{\partial x^2}=\dfrac{1}{v^2}\dfrac{\partial^2\xi}{\partial t^2}$`,
      [r`$\dfrac{\partial^2\xi}{\partial x^2}=v^2\dfrac{\partial^2\xi}{\partial t^2}$`, r`$\dfrac{\partial\xi}{\partial x}=\dfrac{1}{v}\dfrac{\partial\xi}{\partial t}$`, r`$\dfrac{\partial^2\xi}{\partial t^2}=\dfrac{1}{v^2}\dfrac{\partial^2\xi}{\partial x^2}$`],
      r`La derivata seconda spaziale è uguale alla derivata seconda temporale divisa per $v^2$; l'ultima opzione scambia $x$ e $t$ ed è dimensionalmente errata.`],
    ["M", r`La soluzione generale dell'equazione di D'Alembert in una dimensione è:`,
      r`$\xi(x,t)=\xi_1(x-vt)+\xi_2(x+vt)$`,
      [r`$\xi(x,t)=\xi_1(x-vt)\,\xi_2(x+vt)$`, r`$\xi(x,t)=\xi_0\sin(kx-\omega t)$ soltanto`, r`$\xi(x,t)=\xi_1(x^2-v^2t^2)$`],
      r`L'equazione è lineare: la somma di un'onda progressiva e di una regressiva (funzioni arbitrarie di $x\mp vt$) è soluzione (sovrapposizione). Le armoniche sono casi particolari.`],
    ["F", r`L'onda $\xi=\xi_0\sin(kx-\omega t)$ con $k,\omega>0$ si propaga:`,
      r`nel verso positivo dell'asse $x$ con velocità $\omega/k$`,
      [r`nel verso negativo dell'asse $x$ con velocità $\omega/k$`, r`nel verso positivo con velocità $k/\omega$`, r`non si propaga: è un'onda stazionaria`],
      r`Un punto a fase costante soddisfa $kx-\omega t=\text{cost}$, quindi $x=x_0+(\omega/k)t$: moto verso $+x$.`],
    ["F", r`Per un'onda armonica, le relazioni tra lunghezza d'onda, periodo, numero d'onda e pulsazione sono:`,
      r`$\lambda=\dfrac{2\pi}{k}$, $T=\dfrac{2\pi}{\omega}$, $v=\lambda\nu=\dfrac{\omega}{k}$`,
      [r`$\lambda=\dfrac{k}{2\pi}$, $T=\dfrac{\omega}{2\pi}$, $v=\lambda\nu$`, r`$\lambda=2\pi k$, $T=2\pi\omega$, $v=\omega k$`, r`$\lambda=\dfrac{2\pi}{k}$, $T=\dfrac{2\pi}{\omega}$, $v=\dfrac{k}{\omega}$`],
      r`Spostandosi di $\lambda$ a $t$ fisso la fase aumenta di $2\pi$: $k\lambda=2\pi$. Analogamente $\omega T=2\pi$, e $\lambda/T=\omega/k=v$.`],
    ["D", r`Quale delle seguenti funzioni NON è soluzione dell'equazione di D'Alembert con velocità $v$ (con $\omega=kv$ dove compare)?`,
      r`$\xi=\xi_0\sin(kx)\sin(2\omega t)$`,
      [r`$\xi=\xi_0\sin(kx)\cos(\omega t)$`, r`$\xi=\xi_0\exp\left[-(x+vt)^2/a^2\right]$`, r`$\xi=\xi_0\sin(kx-\omega t)+\xi_0\sin(kx+\omega t)$`],
      r`Per $\sin(kx)\sin(2\omega t)$: $\partial_{xx}\xi=-k^2\xi$ ma $\partial_{tt}\xi/v^2=-4k^2\xi$. Le altre sono onda stazionaria, impulso regressivo e somma di onde progressiva e regressiva (anch'essa un'onda stazionaria).`],
    ["F", r`Che cos'è il fronte d'onda?`,
      r`L'insieme dei punti in cui, a un dato istante, la perturbazione ha lo stesso valore (fase); è perpendicolare alla direzione di propagazione`,
      [r`La traiettoria percorsa dalla sorgente`, r`La linea lungo cui l'ampiezza è massima in ogni istante`, r`Il punto in cui l'onda viene riflessa`],
      r`Nelle onde piane i fronti sono piani $x=x_0$; nelle sferiche sono sfere. I raggi sono le linee ortogonali ai fronti.`],
    ["F", r`In un'onda longitudinale la perturbazione:`,
      r`varia lungo la stessa direzione di propagazione`,
      [r`varia in un piano ortogonale alla direzione di propagazione`, r`è sempre polarizzata linearmente`, r`non trasporta energia`],
      r`Esempio: le onde sonore nell'aria. Nelle onde trasversali, come quelle elettromagnetiche, la perturbazione giace nel piano ortogonale alla propagazione.`],
    ["M", r`Quale affermazione è corretta per le onde elettromagnetiche e le onde sonore in aria?`,
      r`Le prime sono trasversali, le seconde longitudinali`,
      [r`Entrambe sono trasversali`, r`Entrambe sono longitudinali`, r`Le prime sono longitudinali, le seconde trasversali`],
      r`I campi $\vec E$ e $\vec B$ sono ortogonali alla direzione di propagazione; il suono è una perturbazione di densità lungo la direzione di propagazione.`],
    ["M", r`Un'onda si dice polarizzata quando:`,
      r`la variazione di direzione del vettore perturbazione (trasversale) nel piano ortogonale alla propagazione segue una legge precisa`,
      [r`ha frequenza ben definita`, r`ha fronti d'onda piani`, r`si propaga in un mezzo non dispersivo`],
      r`La polarizzazione riguarda solo le onde trasversali: per esempio, in un'onda polarizzata linearmente $\vec E$ oscilla sempre lungo la stessa direzione.`],
    ["M", r`Una funzione d'onda piana in una direzione qualsiasi è $\xi=\xi_0\sin(\vec k\cdot\vec r-\omega t)$. Il vettore $\vec k$ ha:`,
      r`direzione di propagazione e modulo $k=2\pi/\lambda$`,
      [r`direzione ortogonale alla propagazione e modulo $2\pi/\lambda$`, r`direzione di propagazione e modulo $\lambda/2\pi$`, r`direzione di propagazione e modulo $\omega$`],
      r`I fronti d'onda sono i piani $\vec k\cdot\vec r=\text{cost}$, perpendicolari a $\vec k$, che indica la direzione di propagazione.`],
    ["M", r`L'ampiezza di un'onda sferica armonica emessa da una sorgente puntiforme di potenza media costante varia con la distanza $r$ come:`,
      r`$\xi_0\propto 1/r$`, [r`$\xi_0\propto 1/r^2$`, r`$\xi_0\propto 1/\sqrt r$`, r`$\xi_0$ costante`],
      r`$P_m=I\,4\pi r^2=\gamma\,\xi_0^2\,4\pi r^2$ costante implica $\xi_0^2\propto1/r^2$, quindi $\xi_0\propto1/r$ (e l'intensità $\propto1/r^2$).`],
    ["M", r`L'ampiezza di un'onda cilindrica armonica emessa da una sorgente lineare (potenza media costante) varia con la distanza $r$ come:`,
      r`$\xi_0\propto1/\sqrt r$`, [r`$\xi_0\propto1/r$`, r`$\xi_0\propto1/r^2$`, r`$\xi_0$ costante`],
      r`$P_m=I\cdot2\pi r h\propto\xi_0^2\,r$ costante implica $\xi_0^2\propto1/r$ e quindi $\xi_0\propto1/\sqrt r$; l'intensità va come $1/r$.`],
    ["F", r`Come si definisce l'intensità di un'onda?`,
      r`Il valore medio dell'energia che attraversa nell'unità di tempo l'unità di superficie ortogonale alla propagazione: $I=P_m/\Sigma$`,
      [r`L'ampiezza massima dell'onda`, r`L'energia totale emessa dalla sorgente`, r`Il valore istantaneo della potenza trasportata`],
      r`L'intensità si misura in $\text{W/m}^2$ ed è un valor medio sul periodo.`],
    ["M", r`Due impulsi che viaggiano in versi opposti si sovrappongono e poi si separano. Per il principio di sovrapposizione:`,
      r`dopo l'incontro ciascun impulso riprende la forma originaria`,
      [r`i due impulsi si annichilano`, r`i due impulsi si fondono in uno solo con ampiezza somma`, r`l'impulso più piccolo viene assorbito dall'altro`],
      r`L'equazione d'onda è lineare: durante la sovrapposizione la perturbazione è la somma, ma gli impulsi proseguono indisturbati.`],
    ["F", r`Secondo l'analisi di Fourier, una funzione periodica può essere espressa come:`,
      r`somma di termini sinusoidali e cosinusoidali`,
      [r`prodotto di termini esponenziali reali`, r`una sola sinusoide`, r`somma di impulsi di Dirac soltanto`],
      r`Il formalismo si estende anche alle funzioni non periodiche (integrale di Fourier): un pacchetto d'onde è sovrapposizione di armoniche con diversi $k$ e $\omega$.`],
    ["M", r`Un pacchetto d'onde ha estensione spaziale $\Delta x$. Per l'analisi di Fourier l'indeterminazione sul numero d'onda è:`,
      r`$\Delta k\ge\dfrac{2\pi}{\Delta x}$: più è localizzato, più è largo in $k$`,
      [r`$\Delta k\le\dfrac{2\pi}{\Delta x}$`, r`$\Delta k=\Delta x$`, r`$\Delta k$ indipendente da $\Delta x$`],
      r`Vale $\Delta k\,\Delta x\ge2\pi$ (e $\Delta\omega\,\Delta t\ge2\pi$). Un'onda armonica pura ($\Delta k=0$) è infinitamente estesa.`],
    ["D", r`Un impulso di durata $\Delta t$ ha una larghezza di banda $\Delta\nu$ che soddisfa:`,
      r`$\Delta\nu\,\Delta t\ge1$`, [r`$\Delta\nu\,\Delta t\le1$`, r`$\Delta\nu\,\Delta t\ge2\pi$`, r`$\Delta\nu=\Delta t$`],
      r`Da $\Delta\omega\,\Delta t\ge2\pi$ e $\Delta\omega=2\pi\,\Delta\nu$ si ottiene $\Delta\nu\,\Delta t\ge1$.`],
    ["M", r`In un mezzo non dispersivo (ad esempio il vuoto per le onde elettromagnetiche) un pacchetto d'onde:`,
      r`si propaga senza deformarsi con velocità pari a quella di fase delle sue componenti`,
      [r`si deforma perché le componenti hanno velocità diverse`, r`ha velocità di gruppo sempre maggiore di quella di fase`, r`ha velocità di gruppo nulla`],
      r`Tutte le armoniche hanno la stessa velocità, indipendente da $k$: $v_g=d\omega/dk=v_f$.`],
    ["D", r`La velocità di gruppo di un pacchetto d'onde è definita da:`,
      r`$v_g=\dfrac{d\omega}{dk}=v_f+k\dfrac{dv_f}{dk}$`,
      [r`$v_g=\dfrac{\omega}{k}$ in ogni caso`, r`$v_g=\dfrac{dk}{d\omega}$`, r`$v_g=v_f-k\dfrac{dv_f}{dk}$`],
      r`Con $\omega(k)=v_f(k)\,k$, derivando si ha $v_g=v_f+k\,dv_f/dk$. Coincide con $v_f$ solo se $v_f$ non dipende da $k$.`],
    ["D", r`In un mezzo con una zona di indice di rifrazione $n<1$, a proposito della velocità di fase $v_f$ e di gruppo $v_g$ si può dire che:`,
      r`$v_f$ può superare $c$ ma $v_g$ resta inferiore a $c$`,
      [r`$v_f<c$ e $v_g>c$`, r`entrambe superano necessariamente $c$`, r`entrambe sono sempre uguali a $c$`],
      r`Se $n<1$, $v_f=c/n>c$, ma il trasporto di energia e informazione avviene alla velocità di gruppo, che rimane subluminale (fuori dalle zone di dispersione anomala con forte assorbimento).`],

    // ===== Onde elettromagnetiche =====
    ["F", r`Dalle equazioni di Maxwell nel vuoto (senza cariche né correnti) si ricava per ogni componente di $\vec E$ e $\vec B$ l'equazione:`,
      r`$\nabla^2\xi=\varepsilon_0\mu_0\dfrac{\partial^2\xi}{\partial t^2}$`,
      [r`$\nabla^2\xi=\dfrac{1}{\varepsilon_0\mu_0}\dfrac{\partial^2\xi}{\partial t^2}$`, r`$\nabla^2\xi=\varepsilon_0\mu_0\dfrac{\partial\xi}{\partial t}$`, r`$\nabla\xi=\varepsilon_0\mu_0\dfrac{\partial\xi}{\partial t}$`],
      r`È un'equazione di D'Alembert con $1/v^2=\varepsilon_0\mu_0$: i campi si propagano come onde con $v=1/\sqrt{\varepsilon_0\mu_0}$.`],
    ["F", r`La velocità di propagazione delle onde elettromagnetiche nel vuoto è data da:`,
      r`$c=\dfrac{1}{\sqrt{\varepsilon_0\mu_0}}$`,
      [r`$c=\sqrt{\varepsilon_0\mu_0}$`, r`$c=\dfrac{1}{\varepsilon_0\mu_0}$`, r`$c=\sqrt{\dfrac{\varepsilon_0}{\mu_0}}$`],
      r`Con $\varepsilon_0=8{,}85\cdot10^{-12}\ \text{F/m}$ e $\mu_0=4\pi\cdot10^{-7}\ \text{H/m}$ si trova $c\approx3\cdot10^8\ \text{m/s}$: la luce è un'onda elettromagnetica.`],
    ["M", r`Calcolando $1/\sqrt{\varepsilon_0\mu_0}$ con $\varepsilon_0=8{,}85\cdot10^{-12}\ \text{F/m}$ e $\mu_0=4\pi\cdot10^{-7}\ \text{H/m}$ si ottiene circa:`,
      r`$3\cdot10^8\ \text{m/s}$`, [r`$9\cdot10^{16}\ \text{m/s}$`, r`$1{,}9\cdot10^9\ \text{m/s}$`, r`$3\cdot10^6\ \text{m/s}$`],
      r`$\varepsilon_0\mu_0\approx1{,}11\cdot10^{-17}\ \text{s}^2/\text{m}^2$, la cui radice è $3{,}3\cdot10^{-9}$: il reciproco è $\approx3\cdot10^8\ \text{m/s}$.`],
    ["F", r`In un'onda elettromagnetica piana nel vuoto i moduli dei campi sono legati da:`,
      r`$E=cB$`, [r`$B=cE$`, r`$E=B$`, r`$E=c^2B$`],
      r`Dalle equazioni di Maxwell $B_y=-E_z/v$ e $B_z=E_y/v$: $B=E/c$.`],
    ["F", r`In un'onda elettromagnetica piana, $\vec E$ e $\vec B$ sono:`,
      r`ortogonali tra loro e alla direzione di propagazione`,
      [r`paralleli tra loro e ortogonali alla propagazione`, r`ortogonali tra loro, ma $\vec E$ parallelo alla propagazione`, r`paralleli alla direzione di propagazione`],
      r`$\vec E\cdot\vec B=0$ e entrambi giacciono nel piano ortogonale a $\hat u_x$: l'onda è trasversale.`],
    ["M", r`Per un'onda EM piana che si propaga lungo $+x$, il prodotto vettoriale $\vec E\times\vec B$:`,
      r`ha la direzione e il verso di propagazione, $\vec E\times\vec B=EB\,\hat u_x$`,
      [r`ha verso opposto alla propagazione`, r`è nullo perché i campi sono ortogonali`, r`è ortogonale alla propagazione`],
      r`$\vec E$, $\vec B$ e $\hat u_x$ formano una terna destra di vettori mutuamente ortogonali.`],
    ["D", r`Perché le componenti lungo $x$ (direzione di propagazione) dei campi di un'onda EM piana sono nulle?`,
      r`Dalle equazioni di Maxwell risultano costanti nello spazio e nel tempo, quindi non partecipano alla propagazione`,
      [r`Perché la forza di Lorentz è sempre ortogonale a $\vec v$`, r`Perché $\nabla\cdot\vec E\neq0$`, r`Perché l'onda è longitudinale`],
      r`Da $\nabla\cdot\vec E=0$, $\nabla\cdot\vec B=0$ e dalle componenti $x$ di Faraday e Ampère–Maxwell si ha $\partial E_x/\partial x=0$, $\partial E_x/\partial t=0$ (idem per $B_x$): campi costanti, che si possono porre nulli.`],
    ["M", r`I campi $\vec E$ e $\vec B$ di un'onda EM piana nel vuoto sono funzioni di $u=x-ct$. Essi risultano:`,
      r`in fase tra loro (si annullano e sono massimi negli stessi punti e istanti)`,
      [r`in quadratura di fase ($\pi/2$)`, r`in opposizione di fase`, r`con frequenze diverse, $\nu_B=c\,\nu_E$`],
      r`$B=E/c$ come funzioni della stessa variabile $u$: hanno la stessa dipendenza da $x$ e $t$.`],
    ["M", r`In un mezzo isotropo e uniforme con permittività $\varepsilon$ e permeabilità $\mu$ la velocità delle onde EM è:`,
      r`$v=\dfrac{1}{\sqrt{\varepsilon\mu}}$`, [r`$v=\sqrt{\varepsilon\mu}$`, r`$v=\sqrt{\dfrac{\mu}{\varepsilon}}$`, r`$v=\dfrac{\varepsilon\mu}{c}$`],
      r`Nelle equazioni di Maxwell al posto di $\varepsilon_0\mu_0$ compare $\varepsilon\mu$. Poiché $\varepsilon\ge\varepsilon_0$ e $\mu\simeq\mu_0$, in genere $v<c$.`],
    ["M", r`Per un mezzo con $k_m\approx1$ e costante dielettrica relativa $k_e$, l'indice di rifrazione è:`,
      r`$n=\sqrt{k_e}$`, [r`$n=k_e$`, r`$n=1/\sqrt{k_e}$`, r`$n=k_e^2$`],
      r`$v=c/\sqrt{k_ek_m}\approx c/\sqrt{k_e}$ e $n=c/v=\sqrt{k_e}$.`],
    ["M", r`Un'onda EM passa dal vuoto a un vetro di indice $n=1{,}5$. Quale grandezza resta invariata?`,
      r`La frequenza $\nu$`, [r`La lunghezza d'onda $\lambda$`, r`La velocità $v$`, r`Il numero d'onda $k$`],
      r`La frequenza è fissata dalla sorgente. Cambiano $v=c/n$, $\lambda=\lambda_0/n$ e $k=nk_0$.`],
    ["F", r`Come sono legate la densità di energia elettrica $u_e$ e quella magnetica $u_m$ in un'onda EM piana nel vuoto?`,
      r`Sono uguali in ogni punto e istante: $u_e=u_m$`,
      [r`$u_e=c\,u_m$`, r`$u_e=2u_m$`, r`$u_m=c^2u_e$`],
      r`$u_m=B^2/2\mu_0=E^2/(2\mu_0c^2)=\tfrac12\varepsilon_0E^2=u_e$. La densità totale è $u=\varepsilon_0E^2=B^2/\mu_0$.`],
    ["M", r`La densità di energia totale di un'onda EM piana nel vuoto, in funzione del solo campo elettrico, è:`,
      r`$u=\varepsilon_0E^2$`, [r`$u=\tfrac12\varepsilon_0E^2$`, r`$u=\tfrac12\varepsilon_0cE^2$`, r`$u=\varepsilon_0cE^2$`],
      r`$u=u_e+u_m=2u_e=\varepsilon_0E^2$. La media nel tempo vale $\tfrac12\varepsilon_0E_0^2$.`],
    ["F", r`Il vettore di Poynting di un'onda EM nel vuoto è:`,
      r`$\vec S=\dfrac{1}{\mu_0}\vec E\times\vec B$`, [r`$\vec S=\mu_0\vec E\times\vec B$`, r`$\vec S=\vec E\cdot\vec B/\mu_0$`, r`$\vec S=\dfrac{1}{\mu_0}\vec E+\vec B$`],
      r`Ha la direzione di propagazione e modulo $EB/\mu_0=\varepsilon_0cE^2$, espresso in $\text{W/m}^2$.`],
    ["F", r`Il modulo del vettore di Poynting rappresenta:`,
      r`l'energia trasportata dall'onda nell'unità di tempo attraverso l'unità di superficie ortogonale alla propagazione`,
      [r`l'energia contenuta nell'unità di volume`, r`la forza esercitata dall'onda sull'unità di superficie`, r`la quantità di moto dell'onda`],
      r`Si misura in $\text{W/m}^2$. La potenza attraverso una superficie è il flusso $P=\int\vec S\cdot\hat u_n\,d\Sigma$.`],
    ["M", r`Per un'onda piana nel vuoto $S=\varepsilon_0cE^2$ si ottiene da $S=u\,c$ perché:`,
      r`l'energia contenuta in un cilindro di base $d\Sigma$ e altezza $c\,dt$ attraversa $d\Sigma$ nel tempo $dt$`,
      [r`l'energia si propaga a velocità $c^2$`, r`$u=\varepsilon_0cE^2$`, r`il campo magnetico non trasporta energia`],
      r`$dU=u\,d\Sigma\,c\,dt$, quindi $S=dU/(d\Sigma\,dt)=uc=\varepsilon_0cE^2$.`],
    ["D", r`Un'onda piana armonica ha $E=E_0\sin(kx-\omega t)$. Perché l'intensità è metà del valore di picco di $S$?`,
      r`Perché il valor medio di $\sin^2$ su un periodo è $1/2$`,
      [r`Perché metà dell'energia viene riflessa`, r`Perché solo il campo $\vec E$ trasporta energia`, r`Perché la media di $\sin$ è $1/2$`],
      r`$S=\varepsilon_0cE_0^2\sin^2(kx-\omega t)$ e $\langle\sin^2\rangle=1/2$, quindi $I=\tfrac12\varepsilon_0cE_0^2$.`],
    ["M", r`Per un'onda EM piana armonica nel vuoto l'intensità in funzione dell'ampiezza $E_0$ è:`,
      r`$I=\tfrac12\varepsilon_0cE_0^2$`, [r`$I=\varepsilon_0cE_0^2$`, r`$I=\tfrac12\varepsilon_0E_0^2$`, r`$I=\tfrac12\varepsilon_0c^2E_0^2$`],
      r`$I=\langle S\rangle=\varepsilon_0c\langle E^2\rangle=\tfrac12\varepsilon_0cE_0^2=\varepsilon_0cE_{eff}^2$. Va ricordato il fattore $c$ (velocità) e il fattore $1/2$ della media.`],
    ["M", r`Il valore efficace del campo elettrico di un'onda armonica di ampiezza $E_0$ è:`,
      r`$E_{eff}=\dfrac{E_0}{\sqrt2}$`, [r`$E_{eff}=\dfrac{E_0}{2}$`, r`$E_{eff}=\sqrt2\,E_0$`, r`$E_{eff}=\dfrac{2E_0}{\pi}$`],
      r`$E_{eff}^2=\langle E^2\rangle=E_0^2/2$, da cui $I=\varepsilon_0cE_{eff}^2$.`],
    ["M", r`Se l'ampiezza $E_0$ di un'onda EM triplica, l'intensità:`,
      r`diventa $9$ volte più grande`, [r`triplica`, r`diventa $27$ volte più grande`, r`diventa $\sqrt3$ volte più grande`],
      r`$I\propto E_0^2$.`],
    ["F", r`Quale esperimento mostrò che le onde elettromagnetiche trasportano quantità di moto (pressione di radiazione)?`,
      r`L'esperimento di Lebedev`, [r`L'esperimento di Millikan`, r`L'esperimento di Faraday`, r`L'esperimento di Oersted`],
      r`Lebedev misurò la pressione esercitata dalla luce su una superficie, in accordo con $P_{rad}=I/c$.`],
    ["M", r`La pressione di radiazione di un'onda di intensità $I$ su una superficie perfettamente assorbente (incidenza normale) è:`,
      r`$P_{rad}=\dfrac{I}{c}$`, [r`$P_{rad}=Ic$`, r`$P_{rad}=\dfrac{2I}{c}$`, r`$P_{rad}=\dfrac{I}{c^2}$`],
      r`Dimensionalmente $\text{W/m}^2$ diviso $\text{m/s}$ dà $\text{N/m}^2$. Il termine $I/c$ viene dalla componente magnetica della forza di Lorentz sulle cariche della superficie.`],
    ["M", r`A parità di intensità, la pressione di radiazione su una superficie perfettamente riflettente (incidenza normale) rispetto a una perfettamente assorbente è:`,
      r`doppia`, [r`uguale`, r`metà`, r`quadrupla`],
      r`Nella riflessione la quantità di moto cambia di $2p$: $P_{rad}=2I/c$.`],
    ["D", r`Per una superficie assorbente investita da un'onda piana, la forza di Lorentz per unità di superficie ha una componente elettrica $\vec F_e^\sigma$ e una magnetica $\vec F_m^\sigma$. Quali sono i loro ruoli?`,
      r`La componente elettrica è responsabile dell'assorbimento di potenza; quella magnetica, diretta lungo la propagazione, di modulo $I/c$, dà la pressione di radiazione`,
      [r`La componente magnetica assorbe potenza; quella elettrica dà la pressione`, r`Entrambe contribuiscono in egual misura alla pressione, che vale $2I/c$`, r`La forza magnetica è nulla perché $\vec B$ non compie lavoro, e non c'è pressione`],
      r`La potenza assorbita è $\vec F_e^\sigma\cdot\vec v\,\sigma$ (il campo magnetico non compie lavoro), mentre $\vec v\times\vec B$ è diretta lungo $\hat u_x$ e dà $F_m^\sigma=I/c$.`],
    ["F", r`Quali cariche emettono onde elettromagnetiche?`,
      r`Le cariche accelerate`, [r`Le cariche in quiete`, r`Le cariche in moto rettilineo uniforme`, r`Solo le cariche negative`],
      r`Una carica ferma o a velocità costante non irradia; l'accelerazione (anche solo centripeta) produce radiazione.`],
    ["F", r`La radiazione di frenamento (bremsstrahlung) viene emessa quando:`,
      r`una carica, ad esempio un fascio di elettroni, viene fermata o rallentata bruscamente da un ostacolo`,
      [r`un elettrone passa a un livello energetico superiore`, r`una carica si muove di moto rettilineo uniforme`, r`un campo magnetico statico attraversa un conduttore`],
      r`Elettroni contro una lastra di piombo o rame producono raggi X.`],
    ["F", r`La radiazione di sincrotrone è emessa da:`,
      r`cariche in moto su orbite circolari (accelerate centripetamente)`,
      [r`cariche ferme`, r`atomi in stati stazionari`, r`cariche in moto rettilineo uniforme`],
      r`Il moto circolare implica un'accelerazione, quindi emissione di radiazione EM.`],
    ["D", r`La radiazione emessa da una carica accelerata ha simmetria assiale rispetto alla direzione di accelerazione. Quale affermazione è corretta?`,
      r`L'emissione avviene in due lobi, con intensità nulla lungo la direzione dell'accelerazione e massima ortogonalmente`,
      [r`L'emissione è isotropa`, r`L'intensità è massima lungo la direzione dell'accelerazione`, r`L'emissione avviene solo in avanti, lungo la velocità`],
      r`Per una carica accelerata (e per un dipolo oscillante) l'intensità va come $\sin^2\theta$ rispetto alla direzione di accelerazione.`],
    ["M", r`Un dipolo oscillante irradia una potenza $P\propto\omega^4$. Raddoppiando la frequenza di oscillazione (stessa ampiezza del dipolo) la potenza irradiata:`,
      r`diventa $16$ volte maggiore`, [r`raddoppia`, r`diventa $4$ volte maggiore`, r`diventa $8$ volte maggiore`],
      r`$P'/P=(2\omega/\omega)^4=16$.`],
    ["M", r`Perché il cielo è blu (diffusione da parte delle molecole dell'aria)?`,
      r`Perché la potenza diffusa va come $\omega^4$, quindi il blu (frequenza maggiore) è diffuso più del rosso`,
      [r`Perché il blu ha velocità minore`, r`Perché le molecole assorbono il rosso e riemettono il blu`, r`Perché la potenza diffusa va come $1/\omega^4$`],
      r`Le molecole eccitate dal campo diventano dipoli oscillanti che irradiano $P\propto\omega^4$: $\nu_{blu}>\nu_{rosso}$.`],
    ["M", r`Un elettrone in un atomo (modello di Bohr) passa da un livello di energia $U_2$ a uno inferiore $U_1$. La radiazione emessa ha frequenza:`,
      r`$\nu=\dfrac{U_2-U_1}{h}$`, [r`$\nu=h\,(U_2-U_1)$`, r`$\nu=\dfrac{U_2+U_1}{h}$`, r`$\nu=\dfrac{h}{U_2-U_1}$`],
      r`Negli stati stazionari non c'è irraggiamento; nella transizione si emette un'energia $\Delta U=h\nu$. Per questo gli spettri atomici sono a righe, diverse per ogni elemento.`],
    ["D", r`Secondo la formula di Cauchy $n(\lambda)=A+B/\lambda^2$ (con $B>0$), in un vetro:`,
      r`l'indice di rifrazione è maggiore per la luce blu che per quella rossa`,
      [r`l'indice di rifrazione è maggiore per la luce rossa`, r`l'indice non dipende dal colore`, r`la luce blu viaggia più veloce di quella rossa`],
      r`Se $\lambda$ è piccola, $n$ è grande, e $v_f=c/n$ è minore: il blu rallenta di più, e viene deviato maggiormente (dispersione).`],
    ["F", r`Quale ordine di frequenza crescente dello spettro elettromagnetico è corretto?`,
      r`onde radio, microonde, infrarosso, visibile, ultravioletto, raggi X, raggi $\gamma$`,
      [r`onde radio, infrarosso, microonde, visibile, raggi X, ultravioletto, raggi $\gamma$`, r`raggi $\gamma$, raggi X, ultravioletto, visibile, infrarosso, microonde, onde radio`, r`microonde, onde radio, infrarosso, visibile, ultravioletto, raggi $\gamma$, raggi X`],
      r`Con $\lambda\nu=c$, la frequenza crescente corrisponde a lunghezza d'onda decrescente. Il visibile è circa $400$–$700\ \text{nm}$.`],
    ["F", r`Quale intervallo di lunghezze d'onda nel vuoto corrisponde approssimativamente alla luce visibile?`,
      r`da $400\ \text{nm}$ a $700\ \text{nm}$`, [r`da $4\ \text{nm}$ a $7\ \text{nm}$`, r`da $4\ \mu\text{m}$ a $7\ \mu\text{m}$`, r`da $40\ \text{cm}$ a $70\ \text{cm}$`],
      r`Il visibile è compreso tra violetto ($\sim400\ \text{nm}$) e rosso ($\sim700\ \text{nm}$), cioè frequenze da $\sim4\cdot10^{14}\ \text{Hz}$ a $\sim7{,}5\cdot10^{14}\ \text{Hz}$.`],
    ["M", r`Tra due onde EM nel vuoto, la luce verde ($\lambda=530\ \text{nm}$) e un'onda radio FM ($\lambda=3\ \text{m}$), quale affermazione è corretta?`,
      r`Hanno la stessa velocità $c$ ma la luce verde ha frequenza maggiore`,
      [r`La luce verde ha velocità maggiore`, r`Hanno la stessa frequenza ma lunghezza d'onda diversa`, r`L'onda radio ha frequenza maggiore perché è più lunga`],
      r`Nel vuoto $v=c$ per tutte le onde EM; $\nu=c/\lambda$ è maggiore per $\lambda$ minore.`],

    // ===================== GENERATORI =====================
    // --- lunghezza d'onda, frequenza, numero d'onda, pulsazione ---
    () => { const nu = G.pick([30, 60, 75, 100, 120, 150, 200, 250, 300, 500, 600, 750]); const lam = c / (nu * 1e6);
      const m = G.mc(lam, [lam / (2 * Math.PI), lam * 2 * Math.PI, lam * 10, lam / 10], U(r`\text{m}`));
      return ["F", r`Un'onda radio nel vuoto ha frequenza $\nu=${G.n(nu)}\ \text{MHz}$. La sua lunghezza d'onda è:`, m.good, m.bad,
        r`$\lambda=\dfrac{c}{\nu}=\dfrac{3\cdot10^8}{${G.n(nu * 1e6)}}=${G.n(lam)}\ \text{m}$.`]; },
    () => { const L = G.pick([300, 400, 500, 600, 750, 1200, 1500]); const nu = c / (L * 1e-9);
      const m = G.mc(nu, [nu * 2 * Math.PI, nu / (2 * Math.PI), nu * 10, nu / 10], U(r`\text{Hz}`));
      return ["F", r`Una radiazione luminosa ha lunghezza d'onda nel vuoto $\lambda=${G.n(L)}\ \text{nm}$. La sua frequenza è:`, m.good, m.bad,
        r`$\nu=\dfrac{c}{\lambda}=\dfrac{3\cdot10^8}{${G.n(L * 1e-9)}}=${G.n(nu)}\ \text{Hz}$.`]; },
    () => { const lam = G.pick([0.5, 2, 4, 5, 8, 10, 20]); const k = 2 * Math.PI / lam;
      const m = G.mc(k, [1 / lam, 2 * Math.PI * lam, Math.PI / lam, lam / (2 * Math.PI)], U(r`\text{rad/m}`));
      return ["F", r`Un'onda armonica ha lunghezza d'onda $\lambda=${G.n(lam)}\ \text{m}$. Il numero d'onda $k$ vale:`, m.good, m.bad,
        r`$k=\dfrac{2\pi}{\lambda}=\dfrac{2\pi}{${G.n(lam)}}=${G.n(k)}\ \text{rad/m}$.`]; },
    () => { const nu = G.pick([1, 2, 5, 10, 50, 100]); const w = 2 * Math.PI * nu * 1e6;
      const m = G.mc(w, [nu * 1e6, nu * 1e6 / (2 * Math.PI), Math.PI * nu * 1e6, 4 * Math.PI * nu * 1e6], U(r`\text{rad/s}`));
      return ["F", r`Un'onda elettromagnetica ha frequenza $\nu=${G.n(nu)}\ \text{MHz}$. La pulsazione $\omega$ vale:`, m.good, m.bad,
        r`$\omega=2\pi\nu=2\pi\cdot${G.n(nu * 1e6)}=${G.n(w)}\ \text{rad/s}$.`]; },
    () => { const v = G.pick([1.5e8, 2e8, 2.4e8, 3e8]); const k = G.pick([2, 4, 5, 10, 20]); const w = v * k;
      const m = G.mc(v, [w * k, k / w, w / (2 * Math.PI * k), 2 * Math.PI * w / k], U(r`\text{m/s}`));
      return ["D", r`Un'onda $\xi(x,t)=\xi_0\sin(kx-\omega t)$ ha $k=${G.n(k)}\ \text{rad/m}$ e $\omega=${G.n(w)}\ \text{rad/s}$. La velocità di propagazione è:`, m.good, m.bad,
        r`$v=\dfrac{\omega}{k}=\dfrac{${G.n(w)}}{${G.n(k)}}=${G.n(v)}\ \text{m/s}$.`]; },
    () => { const k = G.pick([2, 5, 10, 20, 50, 100, 200]); const lam = 2 * Math.PI / k;
      const m = G.mc(lam, [2 * Math.PI * k, 1 / k, Math.PI / k, k / (2 * Math.PI)], U(r`\text{m}`));
      return ["F", r`Un'onda piana ha numero d'onda $k=${G.n(k)}\ \text{rad/m}$. La lunghezza d'onda è:`, m.good, m.bad,
        r`$\lambda=\dfrac{2\pi}{k}=\dfrac{2\pi}{${G.n(k)}}=${G.n(lam)}\ \text{m}$.`]; },
    () => { const nu = G.pick([0.3, 0.6, 0.9, 1.5, 3, 6]); const k = 2 * Math.PI * nu * 1e9 / c;
      const m = G.mc(k, [nu * 1e9 / c, 2 * Math.PI * c / (nu * 1e9), c / (2 * Math.PI * nu * 1e9), 2 * Math.PI * nu * 1e9 * c], U(r`\text{rad/m}`));
      return ["M", r`Un'onda elettromagnetica nel vuoto ha frequenza $\nu=${G.n(nu)}\ \text{GHz}$. Il numero d'onda $k$ vale:`, m.good, m.bad,
        r`$k=\dfrac{\omega}{c}=\dfrac{2\pi\nu}{c}=\dfrac{2\pi\cdot${G.n(nu * 1e9)}}{3\cdot10^8}=${G.n(k)}\ \text{rad/m}$.`]; },

    // --- relazioni E, B, intensità ---
    () => { const E = G.pick([30, 60, 90, 150, 300, 600, 900]); const B = E / c;
      const m = G.mc(B, [E * c, E / (c * c), B * 2, B / 2], U(r`\text{T}`));
      return ["F", r`Un'onda elettromagnetica piana nel vuoto ha campo elettrico di ampiezza $E_0=${G.n(E)}\ \text{V/m}$. L'ampiezza del campo magnetico è:`, m.good, m.bad,
        r`$B_0=\dfrac{E_0}{c}=\dfrac{${G.n(E)}}{3\cdot10^8}=${G.n(B)}\ \text{T}$.`]; },
    () => { const B = G.pick([1, 2, 3, 5, 10, 20]); const E = c * B * 1e-6;
      const m = G.mc(E, [B * 1e-6 / c, B * 1e-6 * c * c, E / 2, E * 2], U(r`\text{V/m}`));
      return ["F", r`Un'onda elettromagnetica piana nel vuoto ha campo magnetico di ampiezza $B_0=${G.n(B)}\ \mu\text{T}$. L'ampiezza del campo elettrico è:`, m.good, m.bad,
        r`$E_0=cB_0=3\cdot10^8\cdot${G.n(B * 1e-6)}=${G.n(E)}\ \text{V/m}$.`]; },
    () => { const E = G.pick([20, 40, 60, 80, 100, 150, 200]); const I = 0.5 * e0 * c * E * E;
      const m = G.mc(I, [e0 * c * E * E, 0.5 * e0 * E * E, 0.5 * e0 * c * c * E * E, 0.5 * e0 * c * E], U(r`\text{W/m}^2`));
      return ["M", r`Un'onda piana armonica nel vuoto ha ampiezza del campo elettrico $E_0=${G.n(E)}\ \text{V/m}$ ($\varepsilon_0=8{,}85\cdot10^{-12}\ \text{F/m}$). L'intensità è:`, m.good, m.bad,
        r`$I=\tfrac12\varepsilon_0cE_0^2=\tfrac12\cdot8{,}85\cdot10^{-12}\cdot3\cdot10^8\cdot${G.n(E)}^2=${G.n(I)}\ \text{W/m}^2$.`]; },
    () => { const I = G.pick([1, 2, 5, 10, 50, 100, 500, 1000]); const E = Math.sqrt(2 * I / (e0 * c));
      const m = G.mc(E, [E / Math.SQRT2, E * Math.SQRT2, 2 * I / (e0 * c), E / 2], U(r`\text{V/m}`));
      return ["M", r`Un'onda piana armonica nel vuoto ha intensità $I=${G.n(I)}\ \text{W/m}^2$ ($\varepsilon_0=8{,}85\cdot10^{-12}\ \text{F/m}$). L'ampiezza del campo elettrico è:`, m.good, m.bad,
        r`Da $I=\tfrac12\varepsilon_0cE_0^2$: $E_0=\sqrt{\dfrac{2I}{\varepsilon_0c}}=\sqrt{\dfrac{2\cdot${G.n(I)}}{8{,}85\cdot10^{-12}\cdot3\cdot10^8}}=${G.n(E)}\ \text{V/m}$.`]; },
    () => { const B = G.pick([1, 2, 3, 5, 10, 20]); const I = c * B * B * 1e-12 / (2 * mu0);
      const m = G.mc(I, [c * B * B * 1e-12 / mu0, B * B * 1e-12 / (2 * mu0), c * B * 1e-6 / (2 * mu0)], U(r`\text{W/m}^2`));
      return ["D", r`Un'onda piana armonica nel vuoto ha ampiezza del campo magnetico $B_0=${G.n(B)}\ \mu\text{T}$ ($\mu_0=4\pi\cdot10^{-7}\ \text{H/m}$). L'intensità è:`, m.good, m.bad,
        r`$I=\tfrac12\varepsilon_0cE_0^2=\dfrac{cB_0^2}{2\mu_0}=\dfrac{3\cdot10^8\cdot(${G.n(B * 1e-6)})^2}{2\cdot4\pi\cdot10^{-7}}=${G.n(I)}\ \text{W/m}^2$.`]; },
    () => { const I = G.pick([100, 200, 400, 1000]); const S = G.pick([0.5, 2, 4, 0.25, 10]); const P = I * S;
      const m = G.mc(P, [I / S, 2 * I * S, I * S / 2, I * S / c], U(r`\text{W}`));
      return ["F", r`Un'onda elettromagnetica di intensità $I=${G.n(I)}\ \text{W/m}^2$ incide ortogonalmente su una superficie di area $\Sigma=${G.n(S)}\ \text{m}^2$. La potenza media che l'attraversa è:`, m.good, m.bad,
        r`$P_m=I\,\Sigma=${G.n(I)}\cdot${G.n(S)}=${G.n(P)}\ \text{W}$.`]; },
    () => { const P = G.pick([10, 50, 100, 500, 1000]); const r_ = G.pick([2, 5, 10, 20]); const I = P / (4 * Math.PI * r_ * r_);
      const m = G.mc(I, [P / (2 * Math.PI * r_ * r_), P / (4 * Math.PI * r_), P / (r_ * r_), P / (Math.PI * r_ * r_)], U(r`\text{W/m}^2`));
      return ["M", r`Una sorgente puntiforme isotropa emette onde elettromagnetiche con potenza media $P=${G.n(P)}\ \text{W}$. L'intensità a distanza $r=${G.n(r_)}\ \text{m}$ è:`, m.good, m.bad,
        r`$I=\dfrac{P}{4\pi r^2}=\dfrac{${G.n(P)}}{4\pi\cdot${G.n(r_ * r_)}}=${G.n(I)}\ \text{W/m}^2$ (la potenza si distribuisce su una sfera).`]; },
    () => { const r1 = G.pick([1, 2, 3, 5]); const n = G.pick([2, 3, 4, 5]); const I1 = G.pick([90, 100, 200, 360, 800]); const I2 = I1 / (n * n);
      const m = G.mc(I2, [I1 / n, I1 * n * n, I1 / Math.sqrt(n), I1 * n], U(r`\text{W/m}^2`));
      return ["M", r`Una sorgente puntiforme isotropa produce a distanza $r_1=${G.n(r1)}\ \text{m}$ un'intensità $I_1=${G.n(I1)}\ \text{W/m}^2$. A distanza $r_2=${G.n(n * r1)}\ \text{m}$ (stessa direzione, nel vuoto) l'intensità è:`, m.good, m.bad,
        r`$I\propto1/r^2$: $I_2=I_1\left(\dfrac{r_1}{r_2}\right)^2=${G.n(I1)}\cdot\dfrac{1}{${n * n}}=${G.n(I2)}\ \text{W/m}^2$.`]; },
    () => { const P = G.pick([100, 500, 1000, 5000]); const d = G.pick([2, 5, 10, 20]); const I = P / (4 * Math.PI * d * d); const E = Math.sqrt(2 * I / (e0 * c));
      const m = G.mc(E, [E / Math.SQRT2, E * Math.SQRT2, E * Math.sqrt(4 * Math.PI)], U(r`\text{V/m}`));
      return ["D", r`Una sorgente puntiforme isotropa emette nel vuoto onde sinusoidali con potenza media $P=${G.n(P)}\ \text{W}$. L'ampiezza $E_0$ del campo elettrico a distanza $r=${G.n(d)}\ \text{m}$ è circa ($\varepsilon_0=8{,}85\cdot10^{-12}\ \text{F/m}$):`, m.good, m.bad,
        r`$I=\dfrac{P}{4\pi r^2}=${G.n(I)}\ \text{W/m}^2$ e $E_0=\sqrt{\dfrac{2I}{\varepsilon_0c}}=${G.n(E)}\ \text{V/m}$.`]; },

    // --- pressione, forza, energia ---
    () => { const refl = G.pick([false, true]); const I = G.pick([300, 600, 900, 1200, 1500]); const p = (refl ? 2 : 1) * I / c;
      const m = G.mc(p, refl ? [I / c, 4 * I / c, I * c] : [2 * I / c, I * c, I / (c * c)], U(r`\text{Pa}`));
      return ["F", r`Un'onda elettromagnetica di intensità $I=${G.n(I)}\ \text{W/m}^2$ incide ortogonalmente su una superficie ${refl ? "perfettamente riflettente" : "perfettamente assorbente"}. La pressione di radiazione è:`, m.good, m.bad,
        refl ? r`$P_{rad}=\dfrac{2I}{c}=\dfrac{2\cdot${G.n(I)}}{3\cdot10^8}=${G.n(p)}\ \text{Pa}$ (la quantità di moto si inverte).`
             : r`$P_{rad}=\dfrac{I}{c}=\dfrac{${G.n(I)}}{3\cdot10^8}=${G.n(p)}\ \text{Pa}$.`]; },
    () => { const I = G.pick([500, 1000, 1400, 2000]); const S = G.pick([10, 50, 100, 400]); const F = 2 * I * S / c;
      const m = G.mc(F, [I * S / c, 4 * I * S / c, I * S * c, I * S / (2 * c)], U(r`\text{N}`));
      return ["M", r`Una vela solare perfettamente riflettente, di area $\Sigma=${G.n(S)}\ \text{m}^2$, è investita ortogonalmente da radiazione di intensità $I=${G.n(I)}\ \text{W/m}^2$. La forza esercitata è:`, m.good, m.bad,
        r`$F=P_{rad}\,\Sigma=\dfrac{2I}{c}\Sigma=\dfrac{2\cdot${G.n(I)}\cdot${G.n(S)}}{3\cdot10^8}=${G.n(F)}\ \text{N}$.`]; },
    () => { const E = G.pick([10, 20, 50, 100, 200, 500]); const u = 0.5 * e0 * E * E;
      const m = G.mc(u, [e0 * E * E, 0.25 * e0 * E * E, 0.5 * e0 * c * E * E], U(r`\text{J/m}^3`));
      return ["D", r`In un'onda piana armonica nel vuoto di ampiezza $E_0=${G.n(E)}\ \text{V/m}$ la densità di energia elettromagnetica totale mediata nel tempo è ($\varepsilon_0=8{,}85\cdot10^{-12}\ \text{F/m}$):`, m.good, m.bad,
        r`$u=\varepsilon_0E^2$ e $\langle E^2\rangle=E_0^2/2$, quindi $\langle u\rangle=\tfrac12\varepsilon_0E_0^2=${G.n(u)}\ \text{J/m}^3$.`]; },
    () => { const u = G.pick([1, 2, 3, 4, 5, 10]) * 1e-7; const I = u * c;
      const m = G.mc(I, [u / c, u * c * c, u * c / 2], U(r`\text{W/m}^2`));
      return ["D", r`In un fascio di onde piane nel vuoto la densità di energia media vale $\langle u\rangle=${G.n(u)}\ \text{J/m}^3$. L'intensità del fascio è:`, m.good, m.bad,
        r`L'energia contenuta in un cilindro di base $\Sigma$ e altezza $c\,dt$ attraversa $\Sigma$ in $dt$: $I=\langle u\rangle c=${G.n(u)}\cdot3\cdot10^8=${G.n(I)}\ \text{W/m}^2$.`]; },

    // --- corrente di spostamento ---
    () => { const A = G.pick([10, 20, 50, 100]); const dE = G.pick([1, 2, 5, 10]) * 1e12; const i = e0 * A * 1e-4 * dE;
      const m = G.mc(i, [i * 1e4, i / 1e4, i * 100, i / 100], U(r`\text{A}`));
      return ["M", r`Tra le armature di un condensatore piano (vuoto) di area $\Sigma=${G.n(A)}\ \text{cm}^2$ il campo elettrico uniforme varia con $dE/dt=${G.n(dE)}\ \text{V/(m\,s)}$. La corrente di spostamento è ($\varepsilon_0=8{,}85\cdot10^{-12}\ \text{F/m}$):`, m.good, m.bad,
        r`$i_s=\varepsilon_0\dfrac{d\Phi(\vec E)}{dt}=\varepsilon_0\Sigma\dfrac{dE}{dt}=8{,}85\cdot10^{-12}\cdot${G.n(A * 1e-4)}\cdot${G.n(dE)}=${G.n(i)}\ \text{A}$ (con $\Sigma$ in $\text{m}^2$).`]; },
    () => { const A = G.pick([50, 100, 200]); const d = G.pick([1, 2, 5]); const dV = G.pick([1e3, 1e4, 5e4, 1e5]); const i = e0 * A * 1e-4 / (d * 1e-3) * dV;
      const m = G.mc(i, [i * 1e4, i / 1e3, i * 1e3, i / 1e4], U(r`\text{A}`));
      return ["D", r`Un condensatore piano a vuoto ha armature di area $\Sigma=${G.n(A)}\ \text{cm}^2$ distanti $d=${G.n(d)}\ \text{mm}$. La tensione varia con $dV/dt=${G.n(dV)}\ \text{V/s}$. La corrente di spostamento tra le armature è ($\varepsilon_0=8{,}85\cdot10^{-12}\ \text{F/m}$):`, m.good, m.bad,
        r`$E=V/d$, quindi $i_s=\varepsilon_0\Sigma\dfrac{dE}{dt}=\dfrac{\varepsilon_0\Sigma}{d}\dfrac{dV}{dt}=${G.n(i)}\ \text{A}$, pari alla corrente $C\,dV/dt$ nei fili.`]; },
    () => { const E0 = G.pick([10, 100, 1000]); const w = G.pick([1e3, 1e6, 1e9]); const j = e0 * w * E0;
      const m = G.mc(j, [e0 * E0, e0 * E0 / w, e0 * w * w * E0], U(r`\text{A/m}^2`));
      return ["D", r`In una regione di vuoto il campo elettrico è $E(t)=E_0\sin(\omega t)$ con $E_0=${G.n(E0)}\ \text{V/m}$ e $\omega=${G.n(w)}\ \text{rad/s}$. Il valore massimo della densità di corrente di spostamento è ($\varepsilon_0=8{,}85\cdot10^{-12}\ \text{F/m}$):`, m.good, m.bad,
        r`$j_s=\varepsilon_0\dfrac{\partial E}{\partial t}=\varepsilon_0\omega E_0\cos(\omega t)$, con massimo $\varepsilon_0\omega E_0=${G.n(j)}\ \text{A/m}^2$.`]; },

    // --- mezzi materiali ---
    () => { const L = G.pick([500, 550, 600, 630, 700]); const n = G.pick([1.33, 1.5, 1.6, 2, 2.4]); const l = L / n;
      const m = G.mc(l, [L * n, L, L / (n * n)], U(r`\text{nm}`));
      return ["M", r`Una luce monocromatica ha lunghezza d'onda $\lambda_0=${G.n(L)}\ \text{nm}$ nel vuoto. In un mezzo trasparente di indice di rifrazione $n=${G.n(n)}$ la lunghezza d'onda è:`, m.good, m.bad,
        r`La frequenza non cambia e $v=c/n$, quindi $\lambda=\dfrac{\lambda_0}{n}=\dfrac{${G.n(L)}}{${G.n(n)}}=${G.n(l)}\ \text{nm}$.`]; },
    () => { const ke = G.pick([4, 9, 16, 2.25, 6.25, 25, 36]); const v = c / Math.sqrt(ke);
      const m = G.mc(v, [c / ke, c * Math.sqrt(ke), c * ke], U(r`\text{m/s}`));
      return ["M", r`Un mezzo non magnetico ($k_m\approx1$) ha costante dielettrica relativa $k_e=${G.n(ke)}$. La velocità delle onde elettromagnetiche nel mezzo è:`, m.good, m.bad,
        r`$n=\sqrt{k_e}=${G.n(Math.sqrt(ke))}$ e $v=\dfrac{c}{n}=\dfrac{3\cdot10^8}{${G.n(Math.sqrt(ke))}}=${G.n(v)}\ \text{m/s}$.`]; },
    () => { const E = G.pick([30, 60, 150, 300]); const n = G.pick([1.5, 2, 2.5, 4]); const B = n * E / c;
      const m = G.mc(B, [E / (n * c), E / c, E * n * n / c], U(r`\text{T}`));
      return ["M", r`In un mezzo non magnetico di indice di rifrazione $n=${G.n(n)}$ si propaga un'onda piana con campo elettrico di ampiezza $E_0=${G.n(E)}\ \text{V/m}$. L'ampiezza del campo magnetico è:`, m.good, m.bad,
        r`In un mezzo $E=vB$ con $v=c/n$: $B_0=\dfrac{E_0}{v}=\dfrac{nE_0}{c}=\dfrac{${G.n(n)}\cdot${G.n(E)}}{3\cdot10^8}=${G.n(B)}\ \text{T}$.`]; },
    () => { const a = G.pick([2, 4, 5, 10, 20]); const v = G.pick([1.5e8, 2e8, 3e8]); const b = a * v; const f = (s, x) => "$" + s + ",\\ v=" + G.u(x, r`\text{m/s}`) + "$";
      const good = f("-x", v);
      const bad = [f("+x", v), f("-x", a / b), f("+x", b * a)];
      return ["M", r`Un'onda è descritta da $\xi(x,t)=\xi_0\sin(ax+bt)$ con $a=${G.n(a)}\ \text{m}^{-1}$ e $b=${G.n(b)}\ \text{s}^{-1}$. L'onda si propaga nel verso e con velocità:`, good, bad,
        r`Una fase costante $ax+bt=\text{cost}$ implica $dx/dt=-b/a$: verso $-x$ e velocità $b/a=\dfrac{${G.n(b)}}{${G.n(a)}}=${G.n(v)}\ \text{m/s}$.`]; },
    () => { const m_ = G.pick([2, 5, 10, 20, 50, 100, 500]); const d = m_ * 3e5; const t = m_;
      const m = G.mc(t, [t * 1000, t / 1000, t * 2, t / 2], U(r`\text{s}`));
      return ["F", r`Un segnale elettromagnetico nel vuoto percorre una distanza $d=${G.n(d)}\ \text{km}$. Il tempo impiegato è:`, m.good, m.bad,
        r`$t=\dfrac{d}{c}=\dfrac{${G.n(d * 1e3)}\ \text{m}}{3\cdot10^8\ \text{m/s}}=${G.n(t)}\ \text{s}$ (attenzione alla conversione da km a m).`]; },

    // --- onde sferiche, cilindriche, dipolo ---
    () => { const P = G.pick([1, 2, 5, 10, 50]); const rr = G.pick([0.5, 1, 2, 3]); const I = P * 1e-3 / (Math.PI * rr * rr * 1e-6);
      const m = G.mc(I, [4 * I, I / 4, I * Math.PI, I / Math.PI]  , U(r`\text{W/m}^2`));
      return ["M", r`Un fascio laser di potenza media $P=${G.n(P)}\ \text{mW}$ ha sezione circolare di raggio $r=${G.n(rr)}\ \text{mm}$ con intensità uniforme. L'intensità è:`, m.good, m.bad,
        r`$I=\dfrac{P}{\pi r^2}=\dfrac{${G.n(P * 1e-3)}}{\pi\cdot(${G.n(rr * 1e-3)})^2}=${G.n(I)}\ \text{W/m}^2$.`]; },
    () => { const A = G.pick([12, 24, 36, 48, 60, 120]); const n = G.pick([2, 3, 4, 6]); const A2 = A / n;
      const m = G.mc(A2, [A / (n * n), A / Math.sqrt(n), A * n], U(r`\text{V/m}`));
      return ["M", r`Un'onda sferica armonica di potenza costante ha, a distanza $r_1$ dalla sorgente, un campo elettrico di ampiezza $${G.n(A)}\ \text{V/m}$. A distanza $r_2=${n}\,r_1$ l'ampiezza è:`, m.good, m.bad,
        r`Per le onde sferiche $\xi_0\propto1/r$ (l'intensità va come $1/r^2$): $E_2=\dfrac{${G.n(A)}}{${n}}=${G.n(A2)}\ \text{V/m}$.`]; },
    () => { const A = G.pick([60, 120, 240, 300]); const mm = G.pick([4, 9, 16, 25]); const A2 = A / Math.sqrt(mm);
      const m = G.mc(A2, [A / mm, A / (mm * mm), A * Math.sqrt(mm)], U(r`\text{V/m}`));
      return ["M", r`Un'onda cilindrica armonica, emessa da una sorgente lineare di potenza costante, ha a distanza $r_1$ un campo elettrico di ampiezza $${G.n(A)}\ \text{V/m}$. A distanza $r_2=${mm}\,r_1$ l'ampiezza è:`, m.good, m.bad,
        r`Per le onde cilindriche $\xi_0\propto1/\sqrt r$: $E_2=\dfrac{${G.n(A)}}{\sqrt{${mm}}}=${G.n(A2)}\ \text{V/m}$.`]; },
    () => { const n = G.pick([2, 3, 4, 5]); const f = x => "$" + G.n(x) + "$ volte";
      const m = G.mc(Math.pow(n, 4), [n * n, n * n * n, 2 * n, Math.pow(n, 5)], f);
      return ["D", r`Un dipolo elettrico oscilla con ampiezza fissata. Se la frequenza di oscillazione viene moltiplicata per $${n}$, la potenza irradiata (che va come $\omega^4$) diventa:`, m.good, m.bad,
        r`$P\propto\omega^4$: il fattore è $${n}^4=${G.n(Math.pow(n, 4))}$.`]; },
    () => { const lb = G.pick([400, 450, 480]); const lr = G.pick([600, 650, 700]); const q = Math.pow(lr / lb, 4); const f = x => "$" + G.n(x) + "$ volte";
      const m = G.mc(q, [Math.pow(lr / lb, 2), lr / lb, Math.pow(lb / lr, 4)], f);
      return ["D", r`Le molecole dell'atmosfera diffondono la luce come dipoli oscillanti con potenza $P\propto\omega^4$. Quante volte è più diffusa la luce blu ($\lambda=${lb}\ \text{nm}$) rispetto a quella rossa ($\lambda=${lr}\ \text{nm}$), a pari intensità incidente?`, m.good, m.bad,
        r`$P_{blu}/P_{rosso}=(\omega_b/\omega_r)^4=(\lambda_r/\lambda_b)^4=\left(\dfrac{${lr}}{${lb}}\right)^4=${G.n(q)}$.`]; },

    // --- atomi, pacchetti, dispersione ---
    () => { const dU = G.pick([1.9, 2, 2.5, 3, 10.2, 12.1]); const h = 6.63e-34, e = 1.6e-19; const nu = dU * e / h;
      const m = G.mc(nu, [dU / h, dU * e * h, nu / (2 * Math.PI), nu * 2 * Math.PI], U(r`\text{Hz}`));
      return ["M", r`Un elettrone in un atomo passa da un livello a uno inferiore emettendo un'energia $\Delta U=${G.n(dU)}\ \text{eV}$ ($h=6{,}63\cdot10^{-34}\ \text{J\,s}$, $1\ \text{eV}=1{,}6\cdot10^{-19}\ \text{J}$). La frequenza della radiazione emessa è:`, m.good, m.bad,
        r`$\nu=\dfrac{\Delta U}{h}=\dfrac{${G.n(dU)}\cdot1{,}6\cdot10^{-19}}{6{,}63\cdot10^{-34}}=${G.n(nu)}\ \text{Hz}$.`]; },
    () => { const dx = G.pick([2, 5, 10, 20, 50, 100]); const dk = 2 * Math.PI / dx;
      const m = G.mc(dk, [1 / dx, 2 * Math.PI * dx, Math.PI / dx, dx / (2 * Math.PI)], U(r`\text{rad/m}`));
      return ["M", r`Un pacchetto d'onde ha estensione spaziale $\Delta x=${G.n(dx)}\ \text{m}$. Dalla relazione $\Delta k\,\Delta x\ge2\pi$, la minima indeterminazione sul numero d'onda è:`, m.good, m.bad,
        r`$\Delta k_{min}=\dfrac{2\pi}{\Delta x}=\dfrac{2\pi}{${G.n(dx)}}=${G.n(dk)}\ \text{rad/m}$.`]; },
    () => { const dt = G.pick([1, 2, 5, 10, 20, 50, 100]); const x = 1e3 / dt;
      const m = G.mc(x, [2 * Math.PI * x, x / (2 * Math.PI), x * 10, x / 10], U(r`\text{MHz}`));
      return ["M", r`Un impulso elettromagnetico dura $\Delta t=${G.n(dt)}\ \text{ns}$. Da $\Delta\omega\,\Delta t\ge2\pi$ la minima larghezza di banda in frequenza $\Delta\nu$ è:`, m.good, m.bad,
        r`$\Delta\nu=\dfrac{\Delta\omega}{2\pi}\ge\dfrac{1}{\Delta t}=\dfrac{1}{${G.n(dt * 1e-9)}\ \text{s}}=${G.n(x)}\ \text{MHz}$.`]; },
    () => { const al = G.pick([0.5, 1, 2, 3]); const k = G.pick([2, 4, 5, 10]); const vg = 2 * al * k;
      const m = G.mc(vg, [al * k, al * k * k, 2 * al * k * k, al * k / 2], U(r`\text{m/s}`));
      return ["D", r`In un mezzo dispersivo la relazione di dispersione è $\omega=\alpha k^2$ con $\alpha=${G.n(al)}\ \text{m}^2/\text{s}$. Per un pacchetto centrato su $k=${G.n(k)}\ \text{rad/m}$ la velocità di gruppo è:`, m.good, m.bad,
        r`$v_g=\dfrac{d\omega}{dk}=2\alpha k=2\cdot${G.n(al)}\cdot${G.n(k)}=${G.n(vg)}\ \text{m/s}$ (mentre $v_f=\omega/k=\alpha k$).`]; },

    // --- flusso, energia, valori efficaci ---
    () => { const I = G.pick([100, 200, 400, 1000]); const S = G.pick([0.5, 1, 2, 4]); const al = G.pick([30, 60]); const co = Math.cos(al * Math.PI / 180); const P = I * S * co;
      const m = G.mc(P, [I * S * Math.sin(al * Math.PI / 180), I * S, I * S / co, I * S * co * co], U(r`\text{W}`));
      return ["M", r`Un fascio di onde piane di intensità $I=${G.n(I)}\ \text{W/m}^2$ colpisce una superficie di area $\Sigma=${G.n(S)}\ \text{m}^2$; la direzione di propagazione forma un angolo di $${al}^\circ$ con la normale alla superficie. La potenza media che attraversa la superficie è:`, m.good, m.bad,
        r`$P=\int\vec S\cdot\hat u_n\,d\Sigma=I\,\Sigma\cos\alpha=${G.n(I)}\cdot${G.n(S)}\cdot\cos${al}^\circ=${G.n(P)}\ \text{W}$.`]; },
    () => { const E = G.pick([30, 60, 90, 150, 300, 600]); const B = E / c; const S = E * B / mu0;
      const m = G.mc(S, [E * B, E * B * mu0, E * B / (2 * mu0), E * E / mu0]  , U(r`\text{W/m}^2`));
      return ["D", r`In un istante, in un punto di un'onda piana nel vuoto, il campo elettrico vale $E=${G.n(E)}\ \text{V/m}$ e il campo magnetico $B=${G.n(B)}\ \text{T}$. Il modulo del vettore di Poynting è ($\mu_0=4\pi\cdot10^{-7}\ \text{H/m}$):`, m.good, m.bad,
        r`$S=\dfrac{EB}{\mu_0}=\dfrac{${G.n(E)}\cdot${G.n(B)}}{4\pi\cdot10^{-7}}=${G.n(S)}\ \text{W/m}^2$ (valore istantaneo, perché $E$ e $B$ sono istantanei).`]; },
    () => { const Ee = G.pick([10, 20, 30, 50, 100]); const I = e0 * c * Ee * Ee;
      const m = G.mc(I, [0.5 * e0 * c * Ee * Ee, e0 * c * Ee, 2 * e0 * c * Ee * Ee]  , U(r`\text{W/m}^2`));
      return ["F", r`Un'onda piana armonica nel vuoto ha campo elettrico di valore efficace $E_{eff}=${G.n(Ee)}\ \text{V/m}$ ($\varepsilon_0=8{,}85\cdot10^{-12}\ \text{F/m}$). L'intensità è:`, m.good, m.bad,
        r`$I=\varepsilon_0cE_{eff}^2=8{,}85\cdot10^{-12}\cdot3\cdot10^8\cdot${G.n(Ee)}^2=${G.n(I)}\ \text{W/m}^2$.`]; },
    () => { const E0 = G.pick([100, 300, 500, 1000, 2000]); const p = 0.5 * e0 * E0 * E0;
      const m = G.mc(p, [e0 * E0 * E0, 0.5 * e0 * c * E0 * E0, 0.5 * e0 * E0 * E0 / c]  , U(r`\text{Pa}`));
      return ["D", r`Un'onda piana armonica nel vuoto con $E_0=${G.n(E0)}\ \text{V/m}$ è completamente assorbita da una superficie (incidenza normale). La pressione di radiazione è ($\varepsilon_0=8{,}85\cdot10^{-12}\ \text{F/m}$):`, m.good, m.bad,
        r`$P_{rad}=\dfrac{I}{c}=\dfrac{\tfrac12\varepsilon_0cE_0^2}{c}=\tfrac12\varepsilon_0E_0^2=${G.n(p)}\ \text{Pa}$.`]; }
  ]
});
})();
