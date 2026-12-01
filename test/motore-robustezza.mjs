// Robustezza del motore su ogni sessione dell'indice: ricalcolando da ogni giorno
// (con e senza saltare quel giorno), nessun blocco va oltre il suo esame, prima
// del giorno di partenza o sul giorno saltato, e nessun blocco si perde (tranne
// il ripasso facoltativo prima di un appello intermedio).
// Ciò che non entra (ore insufficienti) è riportato ma non è un errore.
import fs from 'node:fs';
import * as S from '../scheduler.js';

const RADICE = new URL('../', import.meta.url).pathname;
const indice = JSON.parse(fs.readFileSync(RADICE + 'sessioni/indice.json', 'utf8'));
let errori = 0;

for (const sess of indice.sessioni) {
  const piano = JSON.parse(fs.readFileSync(RADICE + sess.file, 'utf8'));
  const blocchi = S.costruisciBlocchi(piano).filter((b) => !b.fattoIniziale);
  const inizio = piano.impostazioni.inizio;
  const base = S.pianifica(piano, blocchi, { da: inizio }).assegnazioni;
  const limite = (b) => {
    const m = piano.materie.find((x) => x.id === b.materia);
    const ultimo = S.appelliDi(m).at(-1);
    return b.fase === 'orale' ? m.esame.orale.data : ultimo;
  };
  const fine = piano.materie.flatMap((m) => S.appelliDi(m)).sort().at(-1);
  let casi = 0;
  let conFuori = 0;
  for (let d = S.addDays(inizio, 1); d < fine; d = S.addDays(d, 1)) {
    for (const salta of [false, true]) {
      casi++;
      const pool = blocchi.filter((b) => base[b.id] >= d);
      const r = S.pianifica(piano, pool, { da: d, saltati: salta ? [d] : [] });
      const violazioni = Object.entries(r.assegnazioni).filter(([id, x]) => {
        const b = pool.find((y) => y.id === id);
        const lim = limite(b);
        return (lim && x >= lim) || x < d || (salta && x === d);
      });
      // Il ripasso prima di un appello intermedio è facoltativo: se non entra si lascia perdere (non è un errore).
      const persi = pool.filter((b) => b.fase !== 'preappello' && !(b.id in r.assegnazioni) && !r.nonPianificati.includes(b.id)).length;
      if (r.nonPianificati.length) conFuori++;
      if (violazioni.length || persi) {
        errori++;
        console.log(`✗ ${sess.id} da ${d}${salta ? ' (saltato)' : ''}: ${violazioni.length} blocchi fuori dai limiti, ${persi} persi`);
      }
    }
  }
  console.log(`${sess.id}: ${casi} ricalcoli, nessun blocco fuori dai limiti${errori ? ' (tranne quelli segnalati)' : ''}; ${conFuori} con lavoro che non entra`);
}
process.exitCode = errori ? 1 : 0;
