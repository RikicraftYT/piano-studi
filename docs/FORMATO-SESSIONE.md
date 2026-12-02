# Formato di una sessione

Il sito è un'interfaccia fissa. Ogni sessione d'esami è descritta da un solo file, `sessioni/<id>/piano.json`, e l'elenco delle sessioni sta in `sessioni/indice.json`. Per passare a una nuova sessione bastano questi file: il codice non cambia.

## L'indice: `sessioni/indice.json`

```json
{
  "attiva": "2027-estate",
  "sincronizzazione": { "neonUrl": "https://ep-….apirest.….neon.tech/neondb/rest/v1" },
  "sessioni": [
    { "id": "2026-inverno", "titolo": "Sessione invernale 2026/27", "file": "sessioni/2026-inverno/piano.json", "chiaveVecchia": "piano-studi:v1" },
    { "id": "2027-estate",  "titolo": "Sessione estiva 2027",       "file": "sessioni/2027-estate/piano.json" }
  ]
}
```

- `attiva` è la sessione su cui si lavora. Le altre restano consultabili **in archivio, in sola lettura**: si aprono dalle Impostazioni → Sessione, oppure con `?sessione=<id>` nell'indirizzo.
- `id` può contenere solo minuscole, cifre e trattini (per esempio `2027-estate`). **Non va mai cambiato**, perché i progressi salvati sono legati a lui.
- `chiaveVecchia` serve solo alla prima sessione: i progressi salvati prima che esistessero le sessioni appartengono a lei.
- `sincronizzazione.neonUrl` indica il database per l'accesso con account. È uno solo per tutte le sessioni, che finiscono nella stessa riga, una per ciascuna.

## Il file della sessione: `sessioni/<id>/piano.json`

```jsonc
{
  "meta": { "titolo": "Sessione estiva 2027" },           // titolo in testata
  "impostazioni": {
    "inizio": "2027-05-15",                               // primo giorno del piano
    "oreSettimanali": [4, 4, 4, 4, 4, 5, 5],              // ore di studio lun…dom
    "periodi": [ { "dal": "…", "al": "…", "oreSettimanali": [3, 4, 4, 3, 4, 5, 5], "nota": "Lezioni" } ],
    "durataBlocco": 15,                                   // granularità del piano in minuti (15 = ore a passi di 15 minuti)
    "maxMateriePerGiorno": 2,
    "studioNelGiornoEsame": false,
    "giorniNonDisponibili": [ { "data": "…", "nota": "…" }, { "dal": "…", "al": "…", "nota": "…" } ],
    "eccezioni": [ { "data": "…", "ore": 2, "nota": "Giornata piena" } ]
  },
  "materie": [{
    "id": "mec", "nome": "Meccanica del volo", "nomeBreve": "Meccanica",
    "colore": "#2E86AB",                                  // colore fisso della materia in tutto il sito
    "unita": "capitoli",
    "priorita": "massima" | "alta" | "normale" | "bassa",
    "stato": "da iniziare",                               // solo informativo
    "esame": {
      "data": "2027-07-10",                               // ultimo appello = scadenza di preparazione
      "appelli": ["2027-06-20", "2027-07-10"],            // tutti gli appelli
      "tipo": "Scritto + orale",
      "preAppello": { "ore": 4 },                         // ripasso il giorno prima degli appelli intermedi
      "prove": [ { "id": "a", "nome": "Parte A", "parti": ["Parte A"] } ],  // facoltativo: più prove con esito separato
      "orale": { "data": "…", "provvisoria": true, "ore": 12 }
    },
    "oreArgomento": 3,                                    // ore di default per argomento
    "quotaEsercizi": 0.4,                                 // parte delle ore per gli esercizi
    "tipoEsercizi": "quiz",                               // facoltativo, per le materie a quiz
    "tipoRipasso": "quiz",                                // facoltativo
    "ripasso": { "giorni": 2, "ore": 8 },                 // ripasso finale prima dell'esame
    "fonte": "Dispensa del corso",                        // "Come studiare"
    "metodo": ["Consiglio 1", "Consiglio 2"],             // "Come studiare"
    "argomenti": [{
      "id": "cap1", "titolo": "…", "rif": "Cap. 1", "parte": "Parte I",
      "ore": 2.5, "esercizi": false, "disponibileDal": "2027-06-01", "fatto": true
    }]
  }],
  "strategia": {                                          // "Come studiare": fasi e consigli generali
    "fasi": [ { "periodo": "15 maggio – 10 giugno", "titolo": "…", "testo": "…" } ],
    "consigli": ["…"]
  },
  "quiz": [                                               // banche di domande della sessione
    { "banca": "fisica2", "materia": "fis2" },
    { "banca": "sicurezza", "materia": "leg", "etichetta": "Sicurezza" }
  ]
}
```

- Anche gli `id` di materie e argomenti identificano i progressi salvati: non si cambiano una volta in uso.
- `esame.prove` serve quando un esame ha più prove con esito separato (per esempio Sicurezza e Legislazione): ognuna elenca le `parti` (il campo `parte` degli argomenti) che copre. Dopo un appello, nella scheda dell'esame si segna "Passato" o "Da ripetere": una prova passata, o da ripetere senza altri appelli, toglie i suoi argomenti dal piano.
- `fatto: true` toglie l'argomento dal piano. Serve per ciò che si sa già e alleggerisce il carico.
- `quiz` collega ogni banca di `quiz/banche.json` a una materia della sessione, da cui prende colore e prossimo appello. Le banche si possono riusare tra una sessione e l'altra; lo storico dei quiz è per banca.

## Banche di domande: `quiz/banche.json`

Ogni banca ha una cartella `quiz/materie/<banca>/`, con dentro `_materia.js` e un file per argomento. `quiz/banche.json` elenca gli argomenti nell'ordine in cui mostrarli:

```json
{ "fisica2": ["elettrostatica", "corrente", "…"] }
```

`quiz/check.js` controlla che le domande siano valide e che l'elenco corrisponda ai file presenti. Dopo aver aggiunto o cambiato domande va eseguito con `--aggiorna`, che riscrive `quiz/conteggi.json` (argomenti e domande di ogni banca, mostrati nella pagina iniziale dei quiz senza scaricare le domande).

## Checklist per una nuova sessione

1. **Dati da raccogliere:**
   - date degli appelli, con il tipo di prova;
   - orario delle lezioni e fine delle lezioni;
   - ore di studio possibili e giorni in cui non si può studiare;
   - materiale di ogni materia: indici, dispense, slide;
   - a che punto si è con ciascuna materia.
2. Scrivere `sessioni/<id>/piano.json` con materie, argomenti, ore, date, colori e "Come studiare".
3. Per le materie nuove con prove a risposta multipla, creare le banche in `quiz/materie/<banca>/`, elencarle in `quiz/banche.json` e collegarle nel campo `quiz`.
4. Eseguire i controlli:
   - `node strumenti/verifica-sessione.mjs`: forma del file, date, colori, banche e **carico** (ore necessarie contro ore disponibili);
   - `node quiz/check.js`: domande dei quiz;
   - `node test/tutti.mjs`: tutti i controlli (motore su ogni sessione, pagina, sincronizzazione con un finto Neon, quiz, sessioni e archivio). Avvia da solo un piccolo server locale; per i test nel browser serve Playwright.
5. Aggiungere la sessione a `sessioni/indice.json` e impostarla come `attiva`. Da quel momento la sessione precedente passa in archivio.
6. Pubblicare. Al primo avvio ogni dispositivo apre la nuova sessione; i progressi delle sessioni passate restano dove sono.
