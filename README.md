# Piano di studi

Una pagina web personale per organizzare la sessione d'esami universitaria: tiene insieme le date degli appelli, il lavoro che manca per ogni materia e il tempo davvero disponibile, giorno per giorno.

**Sito:** https://rikicraftyt.github.io/piano-studi/

Pensata per essere usata soprattutto dal telefono, ma comoda anche da computer. Si può aggiungere alla schermata Home come un'app e funziona anche offline.

## Materie della sessione

| Materia | Colore |
|---|---|
| Analisi 2 | blu |
| Fisica 2 | viola |
| Elettronica | ambra |
| Elettrotecnica | verde acqua |
| Economia e Organizzazione d'Impresa | corallo |
| Sicurezza, Legislazione aeronautica e Fattori umani | rosa |

Ogni materia ha un colore fisso, usato ovunque nella pagina.

## Cosa fa

- **Conto alla rovescia degli esami** — una scheda per materia con i giorni che mancano, il tipo di prova, la data e gli eventuali appelli alternativi.
- **Oggi** — quante ore dare a ogni materia (studio o ripasso), senza imporre l'argomento: dentro le ore si sceglie liberamente. Si spunta la materia quando le ore sono fatte.
- **Settimana** — una striscia di sette giorni colorata in base alle materie in programma; toccando un giorno se ne vede il dettaglio.
- **Avanzamento** — una barra per materia con l'elenco degli argomenti, per tenere traccia di quelli finiti, e le ore studiate. Non modifica il piano.
- **Calendario completo** — tutti i giorni fino all'ultimo esame, con giorni di studio, di ripasso, liberi e non disponibili.
- **Piano che si adatta** — ogni mattina il lavoro che resta viene ridistribuito sui giorni successivi rispettando le date degli esami, le ore disponibili e i giorni in cui non si può studiare. Si possono anche saltare giorni in anticipo, e ogni modifica si può annullare.
- **Più dispositivi** — accedendo con un account, ore, avanzamento, giorni saltati e risultati dei quiz restano allineati tra telefono e computer (database Neon). In alternativa i progressi si possono esportare e importare con un file o un codice.
- **Quiz** — migliaia di domande a risposta multipla per tutte le materie, divise per argomento e difficoltà, con formule, esercizi numerici che cambiano a ogni quiz e spiegazioni dopo la consegna.
- **Come studiare** — le fasi della sessione e un metodo per ogni materia, ricavato dal materiale del corso.
- **Tema chiaro e scuro**, automatico o a scelta.

## Come è fatto

Un sito statico in HTML, CSS e JavaScript, senza framework. Le formule dei quiz sono composte con KaTeX. Il piano (materie, esami, argomenti, ore disponibili) sta in un unico file di dati separato dalla logica; le sessioni giorno per giorno vengono calcolate a partire da quei dati.

Senza account i progressi restano solo nel browser. Con l'account vengono salvati su un database Neon, protetto in modo che ogni utente veda solo i propri dati.
