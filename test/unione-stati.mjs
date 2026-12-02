import { unisciStati, impronta } from '../sync.js';
let ko = 0; const ok = (c, m) => { console.log(c ? 'PASS' : 'FAIL', m); if (!c) ko++; };
const S = (fatti = {}, saltati = [], modifiche = {}, snapshot = null) => ({ fatti, saltati, modifiche, snapshot });

// 1. spunte diverse sui due dispositivi: unione
let u = unisciStati(S({ a: '2026-12-01' }, [], { 'f:a': 10 }), S({ b: '2026-12-02' }, [], { 'f:b': 20 }));
ok(u.fatti.a && u.fatti.b, 'spunte di entrambi i dispositivi');
// 2. tolta sul telefono dopo, presente sul PC prima: resta tolta
u = unisciStati(S({}, [], { 'f:a': 30 }), S({ a: '2026-12-01' }, [], { 'f:a': 10 }));
ok(!('a' in u.fatti), 'spunta tolta più di recente vince');
// 3. rimessa sul PC dopo che il telefono l'aveva tolta
u = unisciStati(S({}, [], { 'f:a': 30 }), S({ a: '2026-12-05' }, [], { 'f:a': 40 }));
ok(u.fatti.a === '2026-12-05', 'spunta rimessa più tardi vince');
// 4. dati vecchi senza orari: unione
u = unisciStati(S({ a: '2026-12-03' }), S({ a: '2026-12-01', b: false }));
ok(u.fatti.a === '2026-12-01' && u.fatti.b === false, 'senza orari: unione, data più vecchia');
// 5. giorni saltati: aggiunto e poi ripristinato
u = unisciStati(S({}, ['2026-12-10'], { 's:2026-12-10': 10 }), S({}, [], { 's:2026-12-10': 50 }));
ok(!u.saltati.includes('2026-12-10'), 'giorno ripristinato più tardi vince');
u = unisciStati(S({}, ['2026-12-10'], { 's:2026-12-10': 60 }), S({}, [], { 's:2026-12-10': 50 }));
ok(u.saltati.includes('2026-12-10'), 'giorno saltato più tardi vince');
// 6. calendario più recente
const snap = (c, d) => ({ hash: 'h', calcolatoIl: c, assegnazioni: { 'eln.c01.t1': d } });
u = unisciStati(S({}, [], {}, snap('2026-12-01T10:00:00Z', '2026-12-03')), S({}, [], {}, snap('2026-12-02T10:00:00Z', '2026-12-04')));
ok(u.snapshot.assegnazioni['eln.c01.t1'] === '2026-12-04', 'calendario più recente');
// 7. idempotenza e simmetria
const A = S({ a: '2026-12-02', c: false }, ['2026-12-10'], { 'f:a': 5, 'f:c': 7, 's:2026-12-10': 9, 'f:z': 11 }, snap('2026-12-01T10:00:00Z', '2026-12-05'));
const B = S({ b: '2026-12-03', a: '2026-12-01' }, ['2026-12-11'], { 'f:b': 6, 'f:a': 3, 's:2026-12-11': 8 }, snap('2026-12-01T11:00:00Z', '2026-12-06'));
const ab = unisciStati(A, B), ba = unisciStati(B, A);
ok(impronta(ab) === impronta(ba), 'simmetrica');
ok(impronta(unisciStati(ab, ab)) === impronta(ab), 'idempotente');
ok(impronta(unisciStati(ab, A)) === impronta(ab), 'unire di nuovo non cambia nulla');
// 8. input malformati non rompono
u = unisciStati(null, { fatti: 'x', saltati: 'abc', modifiche: 3 });
ok(u && Object.keys(u.fatti).length === 0 && u.saltati.length === 0, 'input malformati');
// 9. attacchi e dati falsi
u = unisciStati(S({ __proto__x: 1 }, ['9999-01-01-"><img src=x onerror=alert(1)>', 'x', '2027-02-31', '2026-12-10']), {});
ok(JSON.stringify(u.saltati) === '["2026-12-10"]', 'giorni saltati: solo date reali');
u = unisciStati({ fatti: JSON.parse('{"__proto__":"2026-12-01","eln.c01.t1":"2026-12-01","<b>":true,"x.y":"zz"}') }, {});
ok(JSON.stringify(u.fatti) === '{"eln.c01.t1":"2026-12-01"}' && ({}).inquinato === undefined, 'spunte: id e valori validi, niente __proto__');
u = unisciStati(S({ a: '2026-12-01' }, [], { 'f:a': 1e300 }), S({}, [], { 'f:a': Date.now() + 5 * 86400000 }));
ok(u.modifiche['f:a'] <= Date.now() + 86400000 + 1000, 'orari nel futuro limitati a un giorno');
u = unisciStati(S({}, [], {}, { hash: 'h', calcolatoIl: 'zzz', assegnazioni: {} }), S({}, [], {}, { hash: 'h', calcolatoIl: '2099-01-01T00:00:00Z', assegnazioni: {} }));
ok(u.snapshot === null, 'calendari con data non valida o futura scartati');
// 10. registro delle ore
u = unisciStati({ ore: { '2026-12-02|eln': 180 }, modifiche: { 'o:2026-12-02|eln': 10 } }, { ore: { '2026-12-02|elt': 120 }, modifiche: { 'o:2026-12-02|elt': 11 } });
ok(u.ore['2026-12-02|eln'] === 180 && u.ore['2026-12-02|elt'] === 120, 'ore: unione tra dispositivi');
u = unisciStati({ ore: {}, modifiche: { 'o:2026-12-02|eln': 30 } }, { ore: { '2026-12-02|eln': 180 }, modifiche: { 'o:2026-12-02|eln': 10 } });
ok(!u.ore['2026-12-02|eln'], 'ore: spunta tolta più tardi vince');
u = unisciStati({ ore: { 'x|eln': 60, '2026-12-02|<b>': 60, '2026-12-02|eln': 99999, '2026-12-03|eln': 90 } }, {});
ok(JSON.stringify(u.ore) === '{"2026-12-03|eln":90}', 'ore: chiavi e valori non validi scartati');
// esiti degli esami: vince la modifica più recente, anche quando l'esito viene tolto
u = unisciStati({ esiti: { leg: 'passato|2027-01-21' }, modifiche: { 'x:leg': 10 } }, { esiti: {}, modifiche: { 'x:leg': 20 } });
ok(!u.esiti.leg, 'esiti: tolto più tardi vince');
u = unisciStati({ esiti: { 'leg:sicurezza': 'passato|2027-01-21' }, modifiche: { 'x:leg:sicurezza': 30 } }, { esiti: { fis2: 'ripetere|2027-01-22' }, modifiche: { 'x:fis2': 5 } });
ok(u.esiti['leg:sicurezza'] === 'passato|2027-01-21' && u.esiti.fis2 === 'ripetere|2027-01-22', 'esiti: unione tra dispositivi');
u = unisciStati({ esiti: { eln: 'boh|2027-01-07', '<x>': 'passato|2027-01-07', elt: 'passato|2027-02-30' } }, {});
ok(Object.keys(u.esiti).length === 0, 'esiti: valori non validi scartati');
process.exit(ko ? 1 : 0);
