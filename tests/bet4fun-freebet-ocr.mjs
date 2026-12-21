import {readFileSync} from "node:fs";
import vm from "node:vm";
import test from "node:test";
import assert from "node:assert/strict";
const src=readFileSync(new URL("../bet4fun/app.js",import.meta.url),"utf8");
const ctx=vm.createContext({});
vm.runInContext(src.slice(src.indexOf("const MIXED_FREEBET"),src.indexOf("const twoLegKind"))+
                src.slice(src.indexOf("function parseQualifyingCapture("),src.indexOf("async function readCapture(")),ctx);
const raw=`Calculadora Normal
Tipo de Apuesta Modo
Apuesta Gratuita v Simple v
Cuotasafavor 3,85 € Comisiona Favor 0O %
Cuotas enContra 4,00 Comision en Contra 2 %
Cantidad aapostar 7.16 € Riesgo 21.48 €
Resultados de la Operacion
Casa de Apuestas Exchange Total
Si Casa de Apuestas (favor) gana: +28.50€ -21.48€ = 7.02€
Si el Exchange (contra) gana +0.00€ +7.02€ = 7.02€`;
const sparse=`Apuesta Gratuita v Simple
Cantidad Apuesta 10
Cuotas a favor 3,85 Comision a Favor %
Cuotas en Contra 4,00 Comision en Contra %
Cantidad a apostar 7:16 Riesgo 21.48`;
const parse=(...args)=>ctx.parseQualifyingCapture(...args);
test("Vilibets: Apuesta Gratuita with numerals separated by OCR",()=>{
 const data=parse(raw,false,sparse);
 assert.equal(data.kind,"Surebet con freebet");
 assert.equal(data.verified,true);
 assert.deepEqual({...data.fields},{eventAt:"",bookmaker2:"Betfair Exchange",exchangeSide2:"lay",exchangeCommission2:2,backCommission:0,freebetLeg:"1",freebetReturn:"no",stake1:10,odds1:3.85,odds2:4,stake2:7.16});
});
test("Apuesta Normal stays a qualifying bet; it loses the stake when the lay wins",()=>{
 const d=parse(raw.replace("Apuesta Gratuita","Normal").replace("+0.00€ +7.02€ = 7.02€","-10.00€ +7.02€ = -2.98€"),false,sparse.replace("Apuesta Gratuita","Normal"));
 assert.equal(d.kind,"Apuesta para obtener un bono");assert.equal(d.verified,true);
});
test("paid-back bonus requires both rows to match; inconsistent amounts stay blank",()=>{
 const cash=parse(raw.replace("+28.50€ -21.48€ = 7.02€","+38.50€ -21.48€ = 17.02€"),false,sparse);
 assert.equal(cash.fields.freebetReturn,"cash");
 const mismatch=parse(raw.replace("= 7.02€","= 8.00€"),false,sparse);
 assert.equal(mismatch.kind,"Surebet con freebet");
 assert.equal(mismatch.verified,false);assert.equal(mismatch.fields.freebetReturn,"");assert.equal(mismatch.fields.stake1,undefined);
});
test("an ordinary bookmaker ticket saying freebet is not this calculator",()=>{
 assert.equal(parse("Winamax Apuesta gratuita Cuota 3.85"),null);
});
