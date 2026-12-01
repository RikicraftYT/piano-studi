registerSubject("economia", {
  name: "Economia e organizzazione d'impresa",
  short: "Economia",
  blurb: "Bilancio civilistico, immobilizzazioni e ammortamenti, contabilità generale in partita doppia. Si amplia man mano con le nuove lezioni.",
  glyph: "€",
  colors: { light: ["#2d6a4f", "#e1efe6"], dark: ["#74d3a2", "#15301f"] }
});
// Aiuti per gli importi in euro (formato italiano: 12.000 e 1.333,33)
const EURO = (() => {
  const fmt = (x, dec) => {
    const neg = x < 0; x = Math.abs(x);
    const d = dec === undefined ? (Math.round(x) === x ? 0 : 2) : dec;
    let [i, f] = x.toFixed(d).split(".");
    i = i.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return (neg ? "-" : "") + i + (f ? "," + f : "");
  };
  return {
    t: (x, dec) => fmt(x, dec),                              // nel testo: 12.000 / 1.333,33
    m: (x, dec) => fmt(x, dec).replace(/,/g, "{,}"),          // dentro $...$
    opt: (x, dec) => fmt(x, dec) + " €",                       // come opzione di risposta
  };
})();
