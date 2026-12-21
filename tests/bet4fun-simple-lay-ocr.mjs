import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const app=readFileSync(new URL('../bet4fun/app.js',import.meta.url),'utf8');
const ctx=vm.createContext({});
vm.runInContext(app.slice(app.indexOf("function receiptDatedEvent("),app.indexOf("async function readReceiptFile(")),ctx);
const raw=`Betfair Exchange
Rayo Vallecano – Málaga
Más/Menos de 3,5 Goles
01 Igualada
Apuestas en contra Más 3,5 Goles
para €20.00 con riesgo de 2.9, €38.00`;
const y=`yosports.es
¡Tu apuesta se ha realizado!
18 dic 2026 14:29
Rayo Vallecano - Málaga 2.88
Más de 3.5
Total de goles
Cuotas totales:
2.88 20.00€ 57.60€`;
const parse=x=>ctx.receiptParse(x);
const lay=parse(raw), back=parse(y);
test('imports same selection with the cash stake not the liability, and does not assume commission or start date',()=>{
 const d=ctx.buildSimpleLayDraft([back,lay],true).fields;
 assert.equal(d.bookmaker2,'Betfair Exchange');assert.equal(d.exchangeSide2,'lay');
 assert.equal(d.stake2,20);assert.equal(d.odds2,2.9);
 assert.equal(d.exchangeCommission2,'');assert.equal(d.date,'2026-12-18');assert.equal(d.eventAt,'');
 assert.equal(d.selection2,'En contra: Más de 3,5 goles');
 assert.equal(d.selection1,'Más de 3,5 goles');
});
test('recognizes the exchange receipt first even without the explicit option',()=>{
 const d=ctx.buildSimpleLayDraft([lay,back],false).fields;
 assert.equal(d.exchangeSide1,'lay');assert.equal(d.stake1,20);assert.equal(d.bookmaker2,'YoSports');
});
test('preserves the separate bonus workflow',()=>{
 const d=ctx.buildBonusReceiptDraft([lay,back]).fields;
 assert.equal(d.bookmaker2,'Betfair Exchange');assert.equal(d.stake2,20);assert.equal(d.odds2,2.9);
});
test('does not import unmatched slips or inconsistent liability',()=>{
 assert.equal(parse(raw.replace('01 Igualada','No igualada')),null);
 assert.equal(parse(raw.replace('€38.00','€37.00')),null);
});
test('does not pair different fixtures or sides of a known goals market',()=>{
 assert.throws(()=>ctx.buildSimpleLayDraft([{...back,teams:['Atlético','Elche']},lay],true),/no coinciden/);
 assert.throws(()=>ctx.buildSimpleLayDraft([{...back,side:'under',selection:'Menos de 3,5 goles'},lay],true),/selección debe ser la misma/);
});
test('manual review for incomplete reading and no fabricated odds, stake, or commission',()=>{
 const d=ctx.buildSimpleLayDraft([null,null],true).fields;
 assert.equal(d.bookmaker2,'Betfair Exchange');assert.equal(d.exchangeSide2,'lay');
 assert.equal(d.stake2,undefined);assert.equal(d.odds2,undefined);assert.equal(d.exchangeCommission2,'');
 assert.equal(ctx.buildSimpleLayDraft([back,back],false),null);
 assert.throws(()=>ctx.buildSimpleLayDraft([back,back],true),/segunda captura/);
});
test('other matched market preserves the selection',()=>{
 const plain=raw.replace('Más/Menos de 3,5 Goles','Resultado final').replace('Más 3,5 Goles','Rayo Vallecano');
 assert.equal(parse(plain).selection,'En contra: Rayo Vallecano');
});
