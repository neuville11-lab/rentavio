import {readFileSync} from "node:fs";
import vm from "node:vm";
import test from "node:test";
import assert from "node:assert/strict";
const src=readFileSync(new URL("../bet4fun/app.js",import.meta.url),"utf8");
const ctx=vm.createContext({});
vm.runInContext(src.slice(src.indexOf("function groupOcrLines("),src.indexOf("function parseWinamaxSupercuota(")),ctx);
const line=(y,cells)=>cells.map(([x,text,w=40])=>({text,bbox:{x0:x,x1:x+w,y0:y-7,y1:y+7}}));
function make({p1='H1(-7.5)',p2='H2(+7.5)',o1='2.350',o2='1.833',profit1='1.14',profit2='1.23'}={}){
 const words=[
 ...line(100,[[34,'Equipo',65],[107,'Alfa',45],[160,'-',10],[180,'Equipo',65],[255,'Beta',50]]),
 ...line(125,[[34,'Balonmano',100],[145,'/',12],[170,'Francia',65]]),
 ...line(180,[[192,'Cuota',46],[479,'Apuesta',64],[874,'Beneficio',74]]),
 ...line(220,[[39,'Winamax',70],[193,p1,61],[315,o1,40],[537,'17.5',35],[603,'EUR',35],[915,profit1,30]]),
 ...line(257,[[39,'Jokerbet',70],[193,p2,61],[316,o2,39],[527,'22.49',45],[603,'EUR',35],[915,profit2,30]]),
 ...line(295,[[350,'Apuesta',70],[423,'total:',40],[529,'39.99',44],[603,'EUR',35]])
 ];
 return ctx.parseCaptureBet(words,'',1000);
}
test('compact handicap: quotes no longer become part of the selection',()=>{
 const p=make();
 assert.equal(p.fields.odds1,'2.35'); assert.equal(p.fields.odds2,'1.833');
 assert.equal(p.fields.selection1,'H1(-7.5)'); assert.equal(p.fields.selection2,'H2(+7.5)');
 assert.equal(p.fields.stake1,'17.5'); assert.equal(p.fields.stake2,'22.49');
 assert.equal(p.fields.eventAt,'');
});
test('refuses a compact quote with incompatible printed profit',()=>{
 const p=make({profit1:'9.14'}); assert.equal(p.fields.odds1,'');
});
test('does not infer odds from a different handicap line',()=>{
 const p=make({p2:'H2(+8.5)'}); assert.equal(p.fields.odds1,'');
});
test('compact 1X2 remains supported',()=>{
 const p=make({p1:'1',p2:'X2'}); assert.equal(p.fields.odds1,'2.35'); assert.equal(p.fields.odds2,'1.833');
 assert.equal(p.fields.selection1,'1'); assert.equal(p.fields.selection2,'X2');
});
test('compressed OCR: confused H1, glued arrow digit and missing decimal are validated',()=>{
 const p=make({p1:'HI(-7.5)',o1:'2.3504',o2:'1833'});
 assert.equal(p.fields.odds1,'2.35'); assert.equal(p.fields.odds2,'1.833');
 assert.equal(p.fields.selection1,'H1(-7.5)'); assert.equal(p.fields.selection2,'H2(+7.5)');
});
