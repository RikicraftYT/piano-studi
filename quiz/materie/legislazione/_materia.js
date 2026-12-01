registerSubject("legislazione", {
  name: "Legislazione aeronautica e Fattori umani",
  short: "Legislazione",
  blurb: "Sicurezza e aeronavigabilità, ICAO e autorità, enti e norme europee, certificazione e navigabilità continua; fattori umani, errore umano, prestazioni, modello SHELL, HFACS e casi di studio.",
  glyph: "§",
  colors: { light: ["#a8335f", "#f7e4ec"], dark: ["#ef8db3", "#3a1a28"] }
});
/* Domande di abbinamento da una tabella [voce, descrizione] (come SIC.match in Sicurezza). */
const LEG = {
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
