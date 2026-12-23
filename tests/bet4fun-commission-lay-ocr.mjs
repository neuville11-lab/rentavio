import {readFileSync} from "node:fs";
import vm from "node:vm";
import test from "node:test";
import assert from "node:assert/strict";
const src=readFileSync(new URL("../bet4fun/app.js",import.meta.url),"utf8");
const ctx=vm.createContext({});
vm.runInContext(src.slice(src.indexOf("function groupOcrLines("),src.indexOf("function parseWinamaxSupercuota(")),ctx);
const line=(y,cells)=>cells.map(([x,text,w=25])=>({text,bbox:{x0:x,x1:x+w,y0:y-7,y1:y+7}}));
function make({rate='2%', layOdds='1.4304', backOdds='1.6104', backRate='0.00', layProfit='2.54', selection='Superior', risk='9.89', layAmount='23', stake='20', total='29.89'}={}){
 const words=[
 ...line(22,[[1450,'2026-12-24',90],[1545,'14:00',48]]),
 ...line(90,[[40,'Equipo',65],[110,'Alfa',45],[160,'-',10],[180,'Equipo',65],[250,'Beta',50]]),
 ...line(130,[[40,'Fútbol',55],[100,'/',9],[115,'Liga',45]]),
 ...line(193,[[157,'Cuota',60],[490,'Con',30],[530,'comisión',70],[763,'Apuesta',90],[1126,'Beneficio',90]]),
 ...line(232,[[45,'OlyBet',50],[105,'(ES)',30],[157,'Superior',79],[240,'a',12],[258,'2.5',32],[379,backOdds,50],[466,'@',10],[525,backRate,42],[567,'%',10],[705,'1.610',50],[826,stake,40],[891,'EUR',35],[1175,'2.31',40]]),
 ...line(276,[[45,'Betfair',64],[112,'(ES)',30],[157,selection,79],[240,'a',12],[258,'2.5-',38],[299,'contra',51],[379,layOdds,50],[465,'O',10],[550,rate,30],[705,'3.279',50],[826,risk,40],[891,'EUR',35],[1175,layProfit,40]]),
 ...line(305,[[772,'Obligaciones',100]]),
 ...line(340,[[826,layAmount,40]]),
 ...line(371,[[768,'Apuesta',68],[839,'a',10],[852,'favor',40]]),
 ...line(405,[[612,'Apuesta',78],[692,'total:',50],[826,total,40],[891,'EUR',35]])];
 return ctx.parseSurebetLayoutLay(ctx.parseCaptureBet(words,'',1901));
}
test('table with commission: original quote, risk, actual lay stake and commission are distinct',()=>{
 const r=make();assert.equal(r.verified,true);
 assert.equal(r.fields.odds1,1.61);assert.equal(r.fields.odds2,1.43);
 assert.equal(r.fields.stake1,20);assert.equal(r.fields.stake2,23);
 assert.equal(r.fields.exchangeCommission2,2);
 assert.equal(r.fields.selection1,'Superior a 2.5');
 assert.equal(r.fields.selection2,'En contra: Superior a 2.5');
 assert.equal(r.fields.eventAt,'2026-12-24T14:00');
});
test('OCR decimal missing and arrow confused with percent',()=>assert.equal(make({backOdds:'16104',layOdds:'1.430%'}).verified,true));
test('does not use effective odds, liability or a mismatched selection',()=>{
 for(const data of [{layOdds:'3.279'},{risk:'23.00'},{layAmount:'20'},{selection:'Inferior'},{layProfit:'4.54'},{rate:'4%'},{backRate:'1.00'}]){
  const r=make(data);assert.equal(r.verified,false,JSON.stringify(data));assert.equal(r.fields.stake2,undefined);
 }
});
