registerSubject("sicurezza", {
  name: "Sicurezza aeronautica",
  short: "Sicurezza",
  blurb: "Enti e normativa, safety e security, fattore umano, incidenti e inchieste, sicurezza strutturale, SMS, sistemi di bordo, navigazione, traffico aereo e aeroporti.",
  glyph: "✈︎",
  colors: { light: ["#5a3e9e", "#ece7f7"], dark: ["#b9a2f2", "#2a2145"] }
});

/* Aiuto per domande di abbinamento: da una tabella [voce, descrizione] genera
   una domanda "quale voce corrisponde a questa descrizione?" (o il contrario),
   con le risposte sbagliate prese dalle altre righe della tabella. */
const SIC = {
  match(level, table, ask, explain, reverse) {
    return () => {
      const i = Math.floor(Math.random() * table.length);
      const row = table[i];
      const col = reverse ? 1 : 0, key = reverse ? 0 : 1;
      const others = G.shuffle(table.filter((_, j) => j !== i).map((x) => x[col]).filter((s, j, a) => s !== row[col] && a.indexOf(s) === j)).slice(0, 3);
      return [level, ask(row[key], row), row[col], others, explain ? explain(row) : row[0] + ": " + row[1] + "."];
    };
  }
};
