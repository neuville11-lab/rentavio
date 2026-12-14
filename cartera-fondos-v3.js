'use strict';
window.rentavioFondo = (() => {
const isin='IE00BYX5NX33', initial={date:'2026-12-11',nav:14.03};
const src='https://uniqa-flv.factsetdigitalsolutions.com/index.php?id=161&isin=IE00BYX5NX33&pdfid=&r=display%2FchartTab';
const pformat=new Intl.NumberFormat('es-ES',{maximumFractionDigits:2,minimumFractionDigits:2,signDisplay:'exceptZero'});
const date=d=>/^\d{4}-\d{2}-\d{2}$/.test(d??'')&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d;
const cents=x=>Number.isSafeInteger(x)&&x>0&&x<=1000000000;
const valid=t=>t&&date(t.date)&&['buy','sell'].includes(t.kind)&&cents(t.amount)&&cents(t.units);
const qok=q=>q&&date(q.date)&&q.date<=new Date().toISOString().slice(0,10)&&typeof q.nav==='number'&&q.nav>0&&q.nav<10000;
let quotes=[initial];
function acceptQuotations(result){
 if(result?.isin!==isin||!Array.isArray(result.quotes)||result.quotes.length>6000)return;
 const m=new Map([[initial.date,initial]]);
 for(const q of result.quotes){if(!qok(q))return;m.set(q.date,q);}
 quotes=[...m.values()].sort((a,b)=>a.date.localeCompare(b.date));
}
async function refresh(){ try{const r=await fetch('/datos/fidelity-ie00byx5nx33.json',{cache:'no-cache'});if(r.ok)acceptQuotations(await r.json());}catch{} }
function decode(f){
 if(f?.isin!==isin||!Array.isArray(f.trades)||!f.trades.length||f.trades.length>2000||!f.trades.every(valid))return null;
 const trades=f.trades.slice().sort((a,b)=>a.date.localeCompare(b.date));
 let units=0;for(const t of trades){units+=(t.kind==='buy'?1:-1)*t.units;if(units<0)return null;}
 return {isin,trades};
}
function timeline(f){
 const events=new Map(),add=(dt,t)=>{if(!events.has(dt))events.set(dt,[]);if(t)events.get(dt).push(t);};
 f.trades.forEach(t=>add(t.date,t));const qm=new Map(quotes.filter(q=>q.date>=f.trades[0].date).map(q=>[q.date,q]));
 qm.forEach((v,k)=>add(k));
 let units=0,invested=0,returned=0,withdrawnOn='';
 return [...events].sort(([a],[b])=>a.localeCompare(b)).map(([date,trades])=>{
  let amount=0,qty=0;
  for(const t of trades){if(t.kind==='buy'){units+=t.units;invested+=t.amount;}else{units-=t.units;returned+=t.amount;withdrawnOn=t.date;}amount+=t.amount;qty+=t.units;}
  const nav=qm.get(date)?.nav??(qty?amount*10/qty:null);
  return {date,units,invested,returned,withdrawnOn,nav,public:qm.has(date),value:Math.round((nav??0)*units/10),status:units?'active':'closed'};
 }).filter(x=>x.invested>0&&x.nav!==null);
}
function payload(p,f){
 const points=timeline(f);
 return {name:p.name,platform:p.platform,investedOn:f.trades[0].date,fund:f,snapshots:points.slice(-120).map(({date,value,invested,returned,status,withdrawnOn})=>({date,value,invested,returned,status,...(withdrawnOn?{withdrawnOn}:{})}))};
}
// TIR con fechas: el valor a cierre es una valoración teórica, no una venta.
function annualized(events){
 const daily=new Map();
 for(const {date:day,amount} of events){
  if(!date(day)||!Number.isFinite(amount))return null;
  daily.set(day,(daily.get(day)||0)+amount);
 }
 const dated=[...daily].filter(([,n])=>n!==0).sort(([a],[b])=>a.localeCompare(b));
 if(dated.length<2||!dated.some(([,n])=>n<0)||!dated.some(([,n])=>n>0))return null;
 const first=Date.parse(dated[0][0]), scale=dated.reduce((z,[,n])=>z+Math.abs(n),0);
 const terms=dated.map(([day,amount])=>[(Date.parse(day)-first)/31536000000,amount/scale]);
 // Iterar en log(1+tasa) evita probar tasas no válidas (menores o iguales a -100%).
 const f=x=>terms.reduce((z,[t,n])=>z+n*Math.exp(-x*t),0);
 const roots=[], add=x=>{if(!roots.some(r=>Math.abs(r-x)<1e-6))roots.push(x);};
 let prev=-9.2, pv=f(prev);
 for(let i=1;i<=280;i++){
  const cur=-9.2+i*.05,cv=f(cur);
  if(cv===0)add(cur);
  if(pv!==0&&cv!==0&&Math.sign(pv)!==Math.sign(cv)){
   let a=prev,b=cur,fa=pv;
   for(let j=0;j<52;j++){const m=(a+b)/2,fm=f(m);if(Math.sign(fm)===Math.sign(fa))a=m;else b=m;}
   add((a+b)/2);
  }
  prev=cur;pv=cv;
 }
 return roots.length===1?Math.expm1(roots[0]):null;
}
function returnEvents(f,current){
 if(!current?.date||!f?.trades?.length)return null;
 return [...f.trades.map(t=>({date:t.date,amount:t.kind==='buy'?-t.amount:t.amount})),{date:current.date,amount:current.value}];
}
const ytdBaseSource='https://dokumenty.analizy.pl/pobierz/fzg/FIL143_P_EUR/KA/2025-12-31#page=1';
function fundYtd(){
 const current=quotes.at(-1),year=Number(current.date.slice(0,4)),prior=String(year-1);
 const closing=quotes.findLast(q=>q.date.startsWith(prior+'-12-')&&Number(q.date.slice(-2))>=23);
 const base=year===2026?1531.0814e6/123506731:closing?.nav;
 return {year,date:current.date,rate:base?current.nav/base-1:null,estimated:year===2026};
}
function markup(p,fmt,safe,short,brandIcon){
 const all=timeline(p.fund), current=all.at(-1), g=current.value+current.returned-current.invested;
 const annual=annualized(returnEvents(p.fund,current)), ytd=fundYtd();
 const signed=g=> (g>0?'+':'')+fmt(g), unit=new Intl.NumberFormat('es-ES',{minimumFractionDigits:3,maximumFractionDigits:3}).format(current.units/1000);
 return `<article class="pc-item pf-card" id="fidelity-fondo">
  <div class="pf-head"><div class="pf-label"><span class="pc-brand-chip">${brandIcon(p.platform)}MyInvestor</span><span class="pf-isin">${isin}</span></div><h3>${safe(p.name)}</h3><span class="pf-caption">Fondo indexado global · Clase EUR de acumulación</span></div>
  <div class="pf-hero"><div><small>Valor de tu posición</small><strong>${fmt(current.value)}</strong><span>Valoración · ${safe(short(current.date))} ${current.public?'':'· estimada'}</span></div><div><small>Ganancia desde el inicio</small><strong class="${g>=0?'pc-pos':'pc-neg'}">${signed(g)}</strong><span>${pformat.format(g/current.invested*100)} % sobre lo aportado</span></div></div>
  <div class="pf-rate-strip"><div><small>Rentabilidad anualizada</small><b class="${annual!==null&&annual<0?'pc-neg':'pc-pos'}">${annual===null?'—':pformat.format(annual*100)+' %'}</b><span>Según tus movimientos (TIR)</span></div><div><small>YTD del fondo · ${ytd.year}</small><b class="${ytd.rate!==null&&ytd.rate<0?'pc-neg':'pc-pos'}">${ytd.rate===null?'—':(ytd.estimated?'≈ ':'')+pformat.format(ytd.rate*100)+' %'}</b><span>Desde el cierre anterior · ${safe(short(ytd.date))}</span></div></div>
  <div class="pf-metrics"><div><small>Aportado</small><b>${fmt(current.invested)}</b></div><div><small>Recuperado</small><b>${fmt(current.returned)}</b></div><div><small>Participaciones</small><b>${unit}</b></div></div>
  <div class="pf-visual"><div class="pf-actions"><div><h4>Evolución del fondo</h4><span class="pf-caption">Desde ${safe(short(all[0].date))}</span></div><label class="pf-select">Ver <select data-fund-view><option value="nav">Precio por participación</option><option value="value">Valor de mi posición</option><option value="gain">Mi ganancia acumulada</option></select></label></div><div data-fund-chart></div></div>
  <div class="pf-foot"><p>Las fechas de compra y venta usan el movimiento conciliado. Los puntos históricos se estiman con las operaciones; los tramos sin datos diarios se muestran discontinuos. <a href="${src}" target="_blank" rel="noopener noreferrer">Fuente del valor liquidativo</a>. ${ytd.estimated?`<a href="${ytdBaseSource}" target="_blank" rel="noopener noreferrer">Cierre de referencia del YTD</a> (estimado con la ficha de Fidelity).`:``}</p><button type="button" class="pc-button primary" data-fund-add="${safe(p.id)}">＋ Registrar operación</button></div></article>`;
}
function trend(host,points,{fmt,short,gaps=false}){
 if(!points.length){host.textContent="Aún no hay datos para esta gráfica.";return;}
 const vals=points.map(p=>p.value),lo=Math.min(...vals),hi=Math.max(...vals),pad=Math.max(2,(hi-lo)*.085,hi===lo?Math.abs(hi)*.04:0);
 const bottom=lo-pad,top=hi+pad,start=Date.parse(points[0].date),end=Date.parse(points.at(-1).date);
 const x=p=>64+(Date.parse(p.date)-start)/(end-start||1)*352,y=v=>138-(v-bottom)/(top-bottom)*116;
 const axis=v=>Math.abs(v)>=100000?new Intl.NumberFormat('es-ES',{notation:'compact',maximumFractionDigits:2}).format(v/100)+' €':fmt(v);
 const segments=points.slice(1).map((p,i)=>{
  const prior=points[i],span=(Date.parse(p.date)-Date.parse(prior.date))/86400000;
  return `<path class="pc-trend-line ${gaps&&span>45?'pc-trend-gap':''}" d="M${x(prior)} ${y(prior.value)}L${x(p)} ${y(p.value)}"/>`;
 }).join('');
 const ticks=[top,(top+bottom)/2,bottom];
 host.innerHTML=`<div class="pc-trend">
  <svg viewBox="0 0 428 151" role="img" aria-label="Evolución del ${short(points[0].date)} al ${short(points.at(-1).date)}">
   ${ticks.map((v,i)=>`<text class="pc-trend-tick" x="56" y="${26+i*58}" text-anchor="end">${axis(v)}</text><path class="pc-trend-grid" d="M64 ${22+i*58}H416"/>`).join('')}
   ${segments}<line class="pc-trend-guide" x1="416" x2="416" y1="22" y2="138"/><circle class="pc-trend-focus" cx="416" cy="138" r="3.1"/>
  </svg>
  <div class="pc-trend-dates"><span>${short(points[0].date)}</span><span>${short(points.at(-1).date)}</span></div>
  <label class="pc-trend-inspect"><span>Explorar fechas</span><input type="range" min="0" max="${points.length-1}" value="${points.length-1}" ${points.length===1?'disabled':''}><output></output></label>
 </div>`;
 const svg=host.querySelector('svg'),r=host.querySelector('input'),out=host.querySelector('output'),dot=host.querySelector('.pc-trend-focus'),guide=host.querySelector('.pc-trend-guide');
 const select=()=>{
  const p=points[Number(r.value)],pos=x(p),label=short(p.date)+' · '+fmt(p.value);
  dot.setAttribute('cx',pos);dot.setAttribute('cy',y(p.value));guide.setAttribute('x1',pos);guide.setAttribute('x2',pos);out.textContent=label;r.setAttribute('aria-valuetext',label);
 };
 r.addEventListener('input',select);
 svg.addEventListener('click',e=>{
  if(points.length<2)return;
  const matrix=svg.getScreenCTM();if(!matrix)return;
  const local=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
  const nearest=points.reduce((best,p,i)=>Math.abs(x(p)-local.x)<Math.abs(x(points[best])-local.x)?i:best,0);
  r.value=String(nearest);select();
 });
 select();
}
function chart(p,host,view,fmt,short){
 const points=timeline(p.fund).map(t=>({date:t.date,value:view==='nav'?t.nav*100:view==='gain'?t.value+t.returned-t.invested:t.value}));
 trend(host,points,{fmt,short,gaps:true});
}
return {refresh,decode,timeline,payload,markup,chart,trend,annualized,returnEvents,fundYtd};
})();
