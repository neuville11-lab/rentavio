/* Rentavio: PDF monthly report, generated entirely on the user's device. */
(() => {
"use strict";
const W=595.28,H=841.89,M=43,ink="#202833",muted="#63756f",green="#316a55",red="#a34c3d",gold="#edb665",paper="#faf8ef",line="#dce2da";
const euro=c=>new Intl.NumberFormat("es-ES",{style:"currency",currency:"EUR"}).format(c/100);
const sign=c=>(c>0?"+":"")+euro(c);
const sourceNames={Surebets:"Apuestas (Bet4fun)",Promociones:"Promociones",Cashback:"Cashback",Ventas:"Ventas online",Otros:"Otros"};
const cp={ "€":128,"–":150,"—":151,"‘":145,"’":146,"“":147,"”":148,"…":133,"•":149,"−":45," ":32," ":32 };
function hex(s){return Array.from(String(s).normalize("NFC"),c=>{const code=cp[c]??c.charCodeAt(0);return (code>=32&&code<=255?code:63).toString(16).padStart(2,"0")}).join("");}
const rgb=h=>[1,3,5].map(i=>(parseInt(h.slice(i,i+2),16)/255).toFixed(3)).join(" ");
const n=v=>Number(v.toFixed(2));
function reportData(month,rows,generated,prior,split){
 const inMonth=rows.filter(r=>r.date.startsWith(month));
 const real=confirmed(inMonth), held=inMonth.filter(r=>r.status==="pending"),saved=inMonth.filter(r=>savingsOnly(r)&&r.status!=="pending");
 const sources=["Surebets","Cashback","Ventas","Promociones","Otros"];
 const flat=real.flatMap(r=>{
   const fallback=[{title:r.title,amountCents:r.amountCents}];
   let components=split(r);if(!Array.isArray(components)||components.reduce((s,c)=>s+c.amountCents,0)!==r.amountCents)components=fallback;
   return components.map(c=>({date:r.date,monthOnly:!!r.monthOnly,source:r.source,title:c.title,amountCents:c.amountCents,kind:r.fromBet4funCost?"Gasto acceso":r.fromBet4fun&&Array.isArray(r.components)&&r.components.length?(c.amountCents>0?"Ganada":c.amountCents<0?"Perdida":"Sin cambio"):(c.amountCents>0?"Ingreso":c.amountCents<0?"Gasto":"Sin cambio")}))
 });
 const categories=sources.map(key=>{
  const items=flat.filter(x=>x.source===key);
  const gross=items.reduce((s,x)=>s+Math.max(0,x.amountCents),0),cost=items.reduce((s,x)=>s+Math.min(0,x.amountCents),0);
  return {key,label:sourceNames[key],gross,cost,net:gross+cost,count:real.filter(x=>x.source===key).length};
 });
 const [y,m]=month.split("-").map(Number),days=Array.from({length:new Date(Date.UTC(y,m,0)).getUTCDate()},(_,i)=>({day:i+1,net:real.filter(x=>!x.monthOnly&&x.date===month+"-"+String(i+1).padStart(2,"0")).reduce((s,x)=>s+x.amountCents,0)}));
 return {month,generated,prior,categories,days,realCount:real.length,net:sum(inMonth),gross:categories.reduce((s,x)=>s+x.gross,0),cost:categories.reduce((s,x)=>s+x.cost,0),pending:held.reduce((s,x)=>s+x.amountCents,0),pendingCount:held.length,saved:saved.reduce((s,x)=>s+x.amountCents,0),savedCount:saved.length,monthOnly:real.filter(x=>x.monthOnly).reduce((s,x)=>s+x.amountCents,0),monthOnlyCount:real.filter(x=>x.monthOnly).length,detail:flat.sort((a,b)=>a.date.localeCompare(b.date)||a.source.localeCompare(b.source)||a.title.localeCompare(b.title))};
}

function normalizeSport(value){
 const raw=String(value||"").trim(),v=raw.toLocaleLowerCase("es-ES").normalize("NFD").replace(/[\u0300-\u036f]/g,"");
 const variants=[[/futbol americano|american football|\bnfl\b|\bcfl\b/,"Fútbol americano"],[/tenis de mesa|table tennis|ping pong/,"Tenis de mesa"],[/futbol|soccer|football|laliga|premier league|\bmls\b/,"Fútbol"],[/baloncesto|basket|\bnba\b|\bwnba\b|euroleague/,"Baloncesto"],[/tenis|tennis|\bwta\b|\batp\b/,"Tenis"],[/voleibol|volleyball/,"Voleibol"],[/balonmano|handball/,"Balonmano"],[/hockey|nhl/,"Hockey"],[/rugby/,"Rugby"],[/dardos|darts/,"Dardos"],[/beisbol|baseball|mlb/,"Béisbol"],[/mma|ufc|artes marciales/,"MMA"],[/cricket|criquet/,"Críquet"],[/golf/,"Golf"],[/snooker|billar/,"Snooker"],[/esport|e-sport|gaming/,"eSports"],[/badminton/,"Bádminton"],[/boxeo|boxing/,"Boxeo"],[/ciclismo|cycling/,"Ciclismo"],[/padel|paddle/,"Pádel"],[/waterpolo/,"Waterpolo"],[/natacion|swimming/,"Natación"],[/futsal|futbol sala/,"Fútbol sala"],[/automovilismo|formula 1|motogp/,"Motor"]];
 return variants.find(([re])=>re.test(v))?.[1]||"Sin especificar";
}
function normalizeHouse(value){
 const clean=String(value||"").trim().replace(/\s*\(\s*ES\s*\)\s*$/i,"").trim(),key=clean.toLocaleLowerCase("es-ES").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"");
 const known={winamax:"Winamax",jokerbet:"Jokerbet",pokerstars:"PokerStars",betfairexchange:"Betfair Exchange",betfair:"Betfair",olybet:"OlyBet",yosport:"YoSports",yosports:"YoSports",yaascasino:"Yaass Casino",yaasscasino:"Yaass Casino",jaascasino:"Yaass Casino",casinobarcelona:"Casino Barcelona",enracha:"Enracha"};
 return known[key]||clean.slice(0,45)||"Sin especificar";
}
function safeMoney(v){return ((typeof v==="number"||(typeof v==="string"&&v.trim()))&&Number.isFinite(Number(v))&&Number(v)>=0)?Number(v):null;}
function cashRisk(leg,bet){
 if(bet.isFreebetSingle===true||safeMoney(leg.freebetAmount)>0)return 0;
 const stake=safeMoney(leg.stake);if(stake===null)return null;
 const lay=/betfair\s*exchange/i.test(String(leg.bookmaker||""))&&(leg.exchangeSide==="lay"||(leg.exchangeSide!=="back"&&/\b(?:contra|lay)\b/i.test(String(leg.selection||""))));
 const freebet=bet.legs.some(l=>safeMoney(l?.freebetAmount)>0);
 // Match the existing Bet4fun totalStake convention for historical records.
 if(lay&&(leg.exchangeSide==="lay"||freebet)){
  if(leg.exchangeSide!=="lay"){
   const m=String(leg.selection||"").match(/\b(?:riesgo|obligaci[oó]n(?:es)?|liability)\s*(?::|de)?\s*(?:€|EUR)?\s*([\d.,]+)/i);
   if(m){const clean=m[1].includes(",")?m[1].replace(/\./g,"").replace(",","."):m[1],v=safeMoney(clean);if(v!==null)return Math.round(v*100);}
  }
  const odds=safeMoney(leg.odds);if(odds===null||odds<1)return null;
  return Math.round(stake*(odds-1)*100);
 }
 return Math.round(stake*100);
}
function reportBetStats(month,rows){
 const seen=new Set(),houses=new Map(),sports=new Map(),daily=new Map();
 let total=0,operations=0,legs=0,pending=0,voided=0,won=0,lost=0,unclassified=0,missing=0,freebet=0;
 function add(map,label,cash,count=1){const key=label.toLocaleLowerCase("es-ES"),value=map.get(key)||{label,count:0,cash:0};value.count+=count;value.cash+=cash;map.set(key,value);}
 for(const bet of rows){
  if(!bet||!bet.id||seen.has(bet.id)||bet.placed===false||typeof bet.date!=="string"||!bet.date.startsWith(month+"-"))continue;
  seen.add(bet.id);operations++;
  if(bet.result==="pending")pending++;else if(bet.result==="void")voided++;else if(bet.result==="won")won++;else if(bet.result==="lost")lost++;else unclassified++;
  const betLegs=Array.isArray(bet.legs)?bet.legs:[];let cash=0;
  if(!betLegs.length)missing++;
  const validBet={...bet,legs:betLegs};
  if(bet.isFreebetSingle===true)freebet+=Math.round((safeMoney(bet.freebetValue)||0)*100);
  for(const leg of betLegs){
   if(!leg||typeof leg!=="object"){missing++;continue;}
   legs++;
   if(!bet.isFreebetSingle)freebet+=Math.round((safeMoney(leg.freebetAmount)||0)*100);
   const v=cashRisk(leg,validBet);if(v===null)missing++;else cash+=v;
   const name=normalizeHouse(leg.bookmaker);
   add(houses,name,v??0);
  }
  total+=cash;
  add(sports,normalizeSport(bet.sport),cash);
  daily.set(bet.date,(daily.get(bet.date)||0)+cash);
 }
 const sorted=m=>[...m.values()].sort((a,b)=>b.count-a.count||b.cash-a.cash||a.label.localeCompare(b.label,"es"));
 return {total,operations,legs,pending,voided,won,lost,unclassified,missing,freebet,houses:sorted(houses),sports:sorted(sports),daily:[...daily.entries()].sort((a,b)=>a[0].localeCompare(b[0]))};
}
async function loadReportBetStats(month,uid,marker){
 const rows=[],size=250,start=month+"-01",end=offsetMonth(month,1)+"-01";
 for(let offset=0;;offset+=size){
   const {data,error}=await client.from("bets")
     .select("id,date:payload->>date,sport:payload->>sport,result:payload->>result,placed:payload->placed,legs:payload->legs,isFreebetSingle:payload->isFreebetSingle,freebetValue:payload->freebetValue")
     .eq("user_id",uid).gte("payload->>date",start).lt("payload->>date",end).order("id").range(offset,offset+size-1);
   if(marker!==epoch||user?.id!==uid)return null;
   if(error||!Array.isArray(data))throw Error("No se pudieron leer las estadísticas de Bet4fun.");
   rows.push(...data);if(data.length<size)break;
 }
 return reportBetStats(month,rows);
}

function generatePDF(d){
 const pages=[];let stream="";
 const add=s=>{stream+=s+"\n"};
 function rect(x,y,w,h,fill,stroke){if(fill)add(rgb(fill)+" rg");if(stroke)add(rgb(stroke)+" RG");add([n(x),n(H-y-h),n(w),n(h),"re",fill&&stroke?"B":fill?"f":"S"].join(" "));}
 function text(x,y,s,size=10,color=ink,bold=false){add("BT /"+(bold?"F2":"F1")+" "+size+" Tf "+rgb(color)+" rg "+n(x)+" "+n(H-y)+" Td <"+hex(s)+"> Tj ET");}
 function width(s,size){return Array.from(String(s)).reduce((a,c)=>a+((" ilI.,:;'".includes(c))?.29:("MW@%".includes(c))?.87:.55)*size,0)}
 function right(x,y,s,size=10,color=ink,bold=false){text(x-width(s,size),y,s,size,color,bold)}
 function hline(x,y,w,color=line){add(rgb(color)+" RG 0.6 w "+n(x)+" "+n(H-y)+" m "+n(x+w)+" "+n(H-y)+" l S")}
 function short(s,max){s=String(s??"").replace(/\s+/g," ").trim();return s.length>max?s.slice(0,max-1)+"…":s;}
 function begin(label){stream="";rect(0,0,W,H,"#ffffff");rect(0,0,W,92,ink);add(rgb(gold)+" rg 45 781 m 78 785 l 74 819 l 41 815 l h f");text(51,51,"R",22,ink,true);text(89,40,"Rentavio",24,"#ffffff",true);text(90,59,"ESTADO DE GANANCIAS",9,"#d4d7da",true);right(W-M,39,label,10,"#ffffff");right(W-M,57,formatMonth(d.month).toUpperCase(),9,gold,true);}
 function end(){hline(M,801,W-2*M);text(M,817,"RENTAVIO  /  INFORME PRIVADO",8,muted,true);right(W-M,817,"Página "+(pages.length+1),8,muted);pages.push(stream);}
 const cashColor=v=>v<0?red:v>0?green:ink;
 begin("RESUMEN MENSUAL");
 text(M,126,"Informe de ganancias",25,ink,true);text(M,147,formatMonth(d.month)+"  ·  Generado el "+d.generated,10,muted);
 rect(M,169,W-2*M,94,ink);text(M+18,191,"BALANCE NETO CONFIRMADO",10,"#d9dfda",true);text(M+18,233,sign(d.net),35,gold,true);
 right(W-M-18,195,"Resultado del mes anterior",9,"#d9dfda");right(W-M-18,215,sign(d.prior),16,"#ffffff",true);right(W-M-18,239,d.detail.length+" movimientos desglosados",10,"#d9dfda");
 const gap=10,cw=(W-2*M-gap*2)/3;
 [{label:"GANANCIAS",value:sign(d.gross),color:green},{label:"GASTOS Y PÉRDIDAS",value:sign(d.cost),color:red},{label:"PENDIENTE (NO SUMADO)",value:euro(d.pending),color:muted}].forEach((a,i)=>{const x=M+i*(cw+gap);rect(x,275,cw,63,paper,line);text(x+10,295,a.label,8,muted,true);text(x+10,320,a.value,16,a.color,true);});
 text(M,367,"De dónde viene el resultado",17,ink,true);text(M,383,"Ganancias, pérdidas y balance neto por actividad",9,muted);
 text(M,402,"ACTIVIDAD",8,muted,true);right(355,402,"GANANCIAS",8,muted,true);right(450,402,"GASTOS",8,muted,true);right(W-M,402,"NETO",8,muted,true);
 d.categories.forEach((v,i)=>{const y=421+i*25;if(i%2===0)rect(M,y-13,W-2*M,24,paper);text(M+5,y,v.label,10,ink,true);right(355,y,euro(v.gross),10,green);right(450,y,euro(v.cost),10,red);right(W-M-4,y,sign(v.net),11,cashColor(v.net),true);});
 hline(M,539,W-2*M);
 text(M,558,"Balance día a día",16,ink,true);text(M,573,"Ganancias y pérdidas confirmadas, por fecha",9,muted);
 const chartX=M+47,chartY=594,chartH=100,chartW=W-2*M-52,vals=d.days.map(x=>x.net),raw=Math.max(100,...vals.map(Math.abs)),max=Math.ceil(raw/Math.pow(10,Math.floor(Math.log10(raw))))*Math.pow(10,Math.floor(Math.log10(raw))),base=chartY+chartH/2,step=chartW/d.days.length;
 hline(chartX,chartY+5,chartW,line);hline(chartX,base,chartW,"#bbcac2");hline(chartX,chartY+chartH-5,chartW,line);right(chartX-5,chartY+8,euro(max),7,muted);right(chartX-5,base+3,"0 €",7,muted);right(chartX-5,chartY+chartH-2,euro(-max),7,muted);
 for(const day of d.days){const x=chartX+(day.day-1)*step,bar=Math.abs(day.net)/max*(chartH/2-5);if(bar>0)rect(x+step*.18,day.net>=0?base-bar:base,step*.64,Math.max(1,bar),day.net>=0?green:red);if([1,5,10,15,20,25,d.days.length].includes(day.day))text(x+1,chartY+chartH+11,String(day.day),7,muted);}
 text(M,721,"No se incluye en el balance:",9,muted,true);text(M,736,d.pendingCount+" pendientes ("+euro(d.pending)+") · "+d.savedCount+" ahorros no monetarios ("+euro(d.saved)+")",9,muted);
 if(d.monthOnlyCount)text(M,751,"Sin fecha exacta: "+d.monthOnlyCount+" movimientos ("+sign(d.monthOnly)+"), incluidos en el mes.",9,muted);
 text(M,769,"Resultados realizados; las apuestas abiertas y ventas no cobradas quedan excluidas.",8,muted);end();

 // Activity statistics by registration date, separate from the realised balance.
 if(d.betStats){
   const st=d.betStats,pct=(v,den)=>den?new Intl.NumberFormat("es-ES",{style:"percent",maximumFractionDigits:1}).format(v/den):"0 %";
   const startSummary=()=>{
    begin("ACTIVIDAD DE APUESTAS");
    text(M,126,"Estadísticas de Bet4fun",24,ink,true);
    text(M,146,"Operaciones registradas durante el mes seleccionado · Incluye pendientes y anuladas.",9,muted);
    rect(M,163,W-2*M,82,ink);
    text(M+14,184,st.missing?"IMPORTE APOSTADO CONOCIDO":"DINERO TOTAL APOSTADO",9,"#d4d7da",true);
    text(M+14,220,euro(st.total),28,gold,true);
    right(W-M-14,185,"Operaciones registradas",9,"#d4d7da");
    right(W-M-14,208,String(st.operations),22,"#ffffff",true);
    right(W-M-14,228,st.legs+" selecciones individuales",9,"#d4d7da");
    const gap=8,cw=(W-2*M-gap*2)/3;
    [{label:"FINALIZADAS",val:String(st.won+st.lost),color:green},{label:"PENDIENTES",val:String(st.pending),color:muted},{label:"ANULADAS",val:String(st.voided),color:muted}].forEach((a,i)=>{const x=M+i*(cw+gap);rect(x,256,cw,53,paper,line);text(x+9,273,a.label,8,muted,true);text(x+9,293,a.val,16,a.color,true);});
    text(M,328,"Volumen de dinero real acumulado, no saldo inmovilizado; puede reutilizarse.",9,muted);
    text(M,342,"Incluye obligaciones lay cuando corresponde; freebets no sumadas al dinero real.",9,muted);
    if(st.freebet)text(M,356,"Freebets registradas (importe nominal conocido): "+euro(st.freebet)+".",9,muted);
    if(st.missing||st.unclassified)text(M,370,(st.missing?st.missing+" importes o selecciones incompletos; ":"")+(st.unclassified?st.unclassified+" resultados sin clasificar.":""),9,red,true);
   };
   const startContinuation=()=>{begin("ACTIVIDAD DE APUESTAS");text(M,126,"Estadísticas de Bet4fun",23,ink,true);text(M,146,"Distribución de las operaciones registradas durante el mes.",9,muted);};
   let top=386;startSummary();
   function drawDistribution(title,subtitle,rows,den){
    const rowHeight=22;
    const tableHeight=47;
    let offset=0;
    if(top>386&&top+tableHeight+rows.length*rowHeight>775&&tableHeight+rows.length*rowHeight<=605){end();startContinuation();top=170;}
    do{
     if(top+tableHeight+(rows.length?rowHeight:20)>775){end();startContinuation();top=170;}
     text(M,top,title+(offset?" · continuación":""),15,ink,true);
     text(M,top+15,subtitle,9,muted);
     rect(M,top+22,W-2*M,20,ink);
     text(M+6,top+36,"CATEGORÍA",8,"#ffffff",true);
     text(M+167,top+36,"USO (%)",8,"#ffffff",true);
     right(W-M-106,top+36,"NÚM. / %",8,"#ffffff",true);
     right(W-M-10,top+36,"IMPORTE",8,"#ffffff",true);
     top+=47;
     if(!rows.length){text(M+6,top+12,"Sin operaciones registradas.",9,muted);top+=25;break;}
     while(offset<rows.length&&top+rowHeight<=775){
      const r=rows[offset++],share=den?r.count/den:0;
      if(offset%2===1)rect(M,top,W-2*M,rowHeight,paper);
      text(M+6,top+14,short(r.label,26),10,ink,true);
      rect(M+167,top+7,155,8,"#dfe5df");if(share)rect(M+167,top+7,155*share,8,green);
      right(W-M-106,top+14,r.count+" / "+pct(r.count,den),9,ink,true);
      right(W-M-6,top+14,euro(r.cash),9,ink);
      top+=rowHeight;
     }
     if(offset<rows.length){end();startContinuation();top=170;}
    }while(offset<rows.length);
    top+=31;
   }
   drawDistribution("Uso de casas de apuestas","Por selecciones individuales: una operación puede utilizar varias casas.",st.houses,st.legs);
   drawDistribution("Deportes utilizados","Por operaciones registradas: cada apuesta o surebet cuenta una vez.",st.sports,st.operations);
   if(top+28>785){end();startContinuation();top=176;}
   text(M,top,"Importes agrupados según Bet4fun; el balance confirmado sigue en la primera página.",9,muted);end();
 }

 // Group confirmed rows by activity; repeat the activity heading on continuation pages.
 function wrap(s,maxWidth,size){
   const value=String(s??"").replace(/\s+/g," ").trim()||"Movimiento";
   const lines=[];let current="";
   for(const word of value.split(" ")){
     if(current&&width(current+" "+word,size)>maxWidth){lines.push(current);current="";}
     let rem=word;
     while(width(rem,size)>maxWidth){let j=1;while(j<rem.length&&width(rem.slice(0,j+1),size)<=maxWidth)j++;lines.push(rem.slice(0,j));rem=rem.slice(j);}
     if(rem)current=current?current+" "+rem:rem;
   }
   if(current)lines.push(current);return lines;
 }
 let pos=0,detailOpen=false;
 const openDetail=()=>{begin("DETALLE POR ACTIVIDAD");text(M,125,"Movimientos por categoría",21,ink,true);text(M,145,"Resultados confirmados, ordenados por fecha dentro de cada actividad.",9,muted);pos=164;detailOpen=true;};
 const closeDetail=()=>{end();detailOpen=false;};
 const section=(cat,items,continued)=>{
   if(!detailOpen)openDetail();
   const label=cat.key==="Surebets"?"Apuestas":cat.label;
   rect(M,pos,W-2*M,49,paper,line);
   text(M+10,pos+18,label+(continued?" · continuación":""),14,ink,true);
   right(W-M-10,pos+18,"Neto "+sign(cat.net),14,cashColor(cat.net),true);
   text(M+10,pos+36,items.length+" registros · Ganancias "+euro(cat.gross)+" · Gastos y pérdidas "+euro(cat.cost),9,muted);
   pos+=54;rect(M,pos,W-2*M,22,ink);
   text(M+6,pos+14,"FECHA",8,"#ffffff",true);text(M+64,pos+14,"MOVIMIENTO",8,"#ffffff",true);text(M+345,pos+14,"RESULTADO",8,"#ffffff",true);right(W-M-6,pos+14,"IMPORTE",8,"#ffffff",true);
   pos+=22;
 };
 for(const cat of d.categories){
   const items=d.detail.filter(x=>x.source===cat.key);
   if(!items.length)continue;
   if(!detailOpen)openDetail();
   const firstLines=wrap(items[0].title,263,9);
   if(pos+76+Math.max(20,firstLines.length*11+9)>780){closeDetail();openDetail();}
   section(cat,items,false);
   for(let i=0;i<items.length;i++){
     const item=items[i],lines=wrap(item.title,263,9),rowHeight=Math.max(20,lines.length*11+9);
     if(pos+rowHeight>780){closeDetail();openDetail();section(cat,items,true);}
     if(i%2===0)rect(M,pos,W-2*M,rowHeight,paper);
     text(M+6,pos+13,item.monthOnly?"Solo mes":item.date.slice(8)+"/"+item.date.slice(5,7),9,muted);
     lines.forEach((value,j)=>text(M+64,pos+13+j*11,value,9,ink));
     text(M+345,pos+13,item.kind||"Movimiento",8,muted,item.kind==="Ganada"||item.kind==="Perdida");
     right(W-M-6,pos+13,sign(item.amountCents),9,cashColor(item.amountCents),true);
     pos+=rowHeight;
   }
   pos+=17;
 }
 if(detailOpen)closeDetail();
 if(!pages.length)throw Error("Informe vacío.");
 const objects=["<< /Type /Catalog /Pages 2 0 R >>","", "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>"];
 const kids=[];for(const p of pages){let id=objects.length+1;kids.push(id+" 0 R");objects.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 "+W+" "+H+"] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents "+(id+1)+" 0 R >>","<< /Length "+p.length+" >>\nstream\n"+p+"endstream");}
 objects[1]="<< /Type /Pages /Kids ["+kids.join(" ")+"] /Count "+pages.length+" >>";
 let pdf="%PDF-1.4\n",offsets=[0];for(let i=0;i<objects.length;i++){offsets.push(pdf.length);pdf+=(i+1)+" 0 obj\n"+objects[i]+"\nendobj\n"}const xref=pdf.length;pdf+="xref\n0 "+offsets.length+"\n0000000000 65535 f \n"+offsets.slice(1).map(o=>String(o).padStart(10,"0")+" 00000 n \n").join("")+"trailer\n<< /Size "+offsets.length+" /Root 1 0 R >>\nstartxref\n"+xref+"\n%%EOF\n";
 return new TextEncoder().encode(pdf);
}
async function download(){
 const b=document.getElementById("monthly-report");if(!b||!user||b.disabled)return;
 const uid=user.id, marker=epoch, reportMonth=selectedMonth;b.disabled=true;b.textContent="Preparando informe…";
 try{
   if(bet4funSync!=="ready"||Date.now()-bet4funLastLoad>60000){if(bet4funSync==="loading"){toast("Bet4fun se está sincronizando. Prueba en unos segundos.");return;}await refreshBet4fun(true);}
   if(marker!==epoch||user?.id!==uid)return;
   if(bet4funSync!=="ready"){toast("No se pudo sincronizar Bet4fun. Reintenta antes de descargar el informe.");return;}
   const prior=sum(entries.filter(x=>x.date.startsWith(offsetMonth(reportMonth,-1))));
   const generated=new Intl.DateTimeFormat("es-ES",{timeZone:"Europe/Madrid",dateStyle:"short",timeStyle:"short"}).format(new Date());
   const betStats=await loadReportBetStats(reportMonth,uid,marker);
   if(!betStats||marker!==epoch||user?.id!==uid)return;
   const d=reportData(reportMonth,entries,generated,prior,r=>dailyBreakdownItems([r]));d.betStats=betStats;
   const pdf=generatePDF(d),url=URL.createObjectURL(new Blob([pdf],{type:"application/pdf"})),link=document.createElement("a");
   link.href=url;link.download="Rentavio-informe-"+reportMonth+".pdf";document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);toast("Informe mensual generado.");
 }catch(e){toast("No se pudo generar el PDF. "+(e.message||"Inténtalo de nuevo."));}
 finally{b.disabled=false;b.textContent="Descargar informe PDF";}
}
const button=document.getElementById("monthly-report");if(button)button.addEventListener("click",download);
})();