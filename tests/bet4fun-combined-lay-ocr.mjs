import {readFileSync} from "node:fs";
import vm from "node:vm";
import test from "node:test";
import assert from "node:assert/strict";
const src=readFileSync(new URL("../bet4fun/app.js",import.meta.url),"utf8");
const ctx=vm.createContext({});
vm.runInContext(src.slice(src.indexOf("function groupOcrLines("),src.indexOf("function parseWinamaxSupercuota(")),ctx);
const box=(x,y)=>([text,w=40])=>({text,bbox:{x0:x,x1:x+w,y0:y-7,y1:y+7}});
const line=(y,cells)=>cells.map(([x,...cell])=>box(x,y)(cell));
const parsed=(x=60,risk=22.8)=>{
 const headers=line(180,[[250,"Cuota",52],[580,"Apuesta",78],[1120,"Beneficio",85]]);
 const back=line(221,[[40,"PokerStars"],[146,"(ES)"],[255,"1",9],[384,"1.400",44],[690,"59.18",50],[758,"EUR"],[1170,"0.87"]]);
 const lay=line(268,[[40,"Betfair"],[146,"(ES)"],[255,"1-",15],[272,"contra"],[384,"1.380",44],[690,risk.toFixed(2),50],[758,"EUR"],[1170,"0.82"]]);
 const obligations=line(302,[[620,"Obligaciones",91]]);
 const stake=line(335,[[718,String(x),24]]);
 const label=line(366,[[614,"Apuesta"],[660,"a"],[684,"favor"]]);
 return {lines:ctx.groupOcrLines([...headers,...back,...lay,...obligations,...stake,...label]),fields:{event:"Equipo Local – Equipo Visitante",eventAt:"2026-12-23T19:00",sport:"Fútbol"},legRows:[
  {bookmaker:"PokerStars",y:221,stake:59.18,total:59.18+risk,profit:.87},
  {bookmaker:"Betfair",y:268,stake:risk,total:59.18+risk,profit:.82}
 ],text:""};
};
test("distinguishes the Exchange lay stake from the first shown liability",()=>{
 const shot=ctx.parseSurebetLayoutLay(parsed());
 assert.equal(shot.verified,true);
 assert.equal(shot.fields.stake1,59.18); assert.equal(shot.fields.odds1,1.4);
 assert.equal(shot.fields.stake2,60); assert.equal(shot.fields.odds2,1.38);
 assert.equal(shot.fields.exchangeSide2,"lay"); assert.equal(shot.fields.exchangeCommission2,"");
 assert.equal(shot.fields.selection2,"En contra: 1");
});
test("does not copy any stake from an inconsistent screenshot",()=>{
 const shot=ctx.parseSurebetLayoutLay(parsed(50));
 assert.equal(shot.verified,false); assert.equal(shot.fields.stake2,undefined);
 assert.equal(shot.fields.exchangeSide2,"lay");
});
test("checks that the kickoff exists and keeps the local time",()=>{
 assert.equal(ctx.parseSurebetEventStart("Evento en 2 días (2026-12-23 19:00 +01:00)"),"2026-12-23T19:00");
 assert.equal(ctx.parseSurebetEventStart("2026-02-31 19:00"),"");
});
