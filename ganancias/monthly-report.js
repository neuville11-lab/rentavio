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
 right(W-M-18,195,"Resultado del mes anterior",9,"#d9dfda");right(W-M-18,215,sign(d.prior),16,"#ffffff",true);right(W-M-18,239,d.realCount+" movimientos confirmados",10,"#d9dfda");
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
   const d=reportData(reportMonth,entries,generated,prior,r=>dailyBreakdownItems([r]));
   const pdf=generatePDF(d),url=URL.createObjectURL(new Blob([pdf],{type:"application/pdf"})),link=document.createElement("a");
   link.href=url;link.download="Rentavio-informe-"+reportMonth+".pdf";document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);toast("Informe mensual generado.");
 }catch(e){toast("No se pudo generar el PDF. "+(e.message||"Inténtalo de nuevo."));}
 finally{b.disabled=false;b.textContent="Descargar informe PDF";}
}
const button=document.getElementById("monthly-report");if(button)button.addEventListener("click",download);
})();