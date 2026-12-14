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
function markup(p,fmt,safe,short,brandIcon){
 const all=timeline(p.fund), current=all.at(-1), g=current.value+current.returned-current.invested;
 const signed=g=> (g>0?'+':'')+fmt(g), unit=new Intl.NumberFormat('es-ES',{minimumFractionDigits:3,maximumFractionDigits:3}).format(current.units/1000);
 return `<article class="pc-item pf-card" id="fidelity-fondo">
  <div class="pf-head"><div class="pf-label"><span class="pc-brand-chip">${brandIcon(p.platform)}MyInvestor</span><span class="pf-isin">${isin}</span></div><h3>${safe(p.name)}</h3><span class="pf-caption">Fondo indexado global · Clase EUR de acumulación</span></div>
  <div class="pf-hero"><div><small>Valor de tu posición</small><strong>${fmt(current.value)}</strong><span>Valoración · ${safe(short(current.date))} ${current.public?'':'· estimada'}</span></div><div><small>Ganancia desde el inicio</small><strong class="${g>=0?'pc-pos':'pc-neg'}">${signed(g)}</strong><span>${pformat.format(g/current.invested*100)} % sobre lo aportado</span></div></div>
  <div class="pf-metrics"><div><small>Aportado</small><b>${fmt(current.invested)}</b></div><div><small>Recuperado</small><b>${fmt(current.returned)}</b></div><div><small>Participaciones</small><b>${unit}</b></div></div>
  <div class="pf-visual"><div class="pf-actions"><div><h4>Evolución del fondo</h4><span class="pf-caption">Desde ${safe(short(all[0].date))}</span></div><label class="pf-select">Ver <select data-fund-view><option value="nav">Precio por participación</option><option value="value">Valor de mi posición</option><option value="gain">Mi ganancia acumulada</option></select></label></div><div data-fund-chart></div></div>
  <div class="pf-foot"><p>Las fechas de compra y venta usan el movimiento conciliado. Los puntos históricos se estiman con las operaciones; los tramos sin datos diarios se muestran discontinuos. <a href="${src}" target="_blank" rel="noopener noreferrer">Fuente del valor liquidativo</a>.</p><button type="button" class="pc-button primary" data-fund-add="${safe(p.id)}">＋ Registrar operación</button></div></article>`;
}
function chart(p,host,view,fmt,short){
 const points=timeline(p.fund), val=t=>view==='nav'?t.nav*100:view==='gain'?t.value+t.returned-t.invested:t.value;
 const values=points.map(val), lo=Math.min(...values),hi=Math.max(...values), pad=Math.max((hi-lo)*.085,view==='nav'?10:100),bottom=lo-pad,top=hi+pad;
 const start=Date.parse(points[0].date), end=Date.parse(points.at(-1).date), x=t=>62+(Date.parse(t.date)-start)/(end-start||1)*474, y=v=>172-(v-bottom)/(top-bottom)*153;
 const line=points.slice(1).map((t,i)=>{const prev=points[i],gap=(Date.parse(t.date)-Date.parse(prev.date))/86400000;return `<path d="M${x(prev)} ${y(val(prev))}L${x(t)} ${y(val(t))}" stroke="#39785c" stroke-width="2.5" ${gap>45?'stroke-dasharray="4 5"':''}/>`;}).join('');
 const ticks=[top,(top+bottom)/2,bottom];
 host.innerHTML=`<svg viewBox="0 0 550 190" role="img" aria-label="Evolución desde ${short(points[0].date)} hasta ${short(points.at(-1).date)}">
 ${ticks.map((v,i)=>`<text x="55" y="${23+i*76.5}" text-anchor="end">${fmt(v)}</text><path d="M61 ${19+i*76.5}H539" stroke="#deded1" stroke-dasharray="4 4"/>`).join('')}${line}
 ${points.map(t=>`<circle cx="${x(t)}" cy="${y(val(t))}" r="2.4" fill="${t.public?'#286a4d':'#65907c'}"><title>${short(t.date)} · ${fmt(val(t))}</title></circle>`).join('')}</svg>
 <div class="pf-axis"><span>${short(points[0].date)} · ${fmt(values[0])}</span><b>${short(points.at(-1).date)} · ${fmt(values.at(-1))}</b></div><label class="pf-range"><span>Explorar fechas</span><input type="range" min="0" max="${points.length-1}" value="${points.length-1}"><output></output></label>`;
 const range=host.querySelector('input'),out=host.querySelector('output');const show=()=>{const t=points[Number(range.value)];out.textContent=short(t.date)+' · '+fmt(val(t));};range.addEventListener('input',show);show();
}
return {refresh,decode,timeline,payload,markup,chart};
})();
