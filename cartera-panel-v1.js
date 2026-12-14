'use strict';
window.rentavioPortfolioPanel=(()=>{
const palette=['#59806b','#9caa85','#8e9da9','#b79b7e','#8d8193','#a9a39b'];
const compact=x=>new Intl.NumberFormat('es-ES',{notation:'compact',maximumFractionDigits:1}).format(x/100)+' €';
const empty=(host,message)=>{const p=document.createElement('p');p.className='pc-note pc-chart-empty';p.textContent=message;host.replaceChildren(p);};
function waterfall(host,[invested,returned,value],{fmt,signed}){
 if(!invested&&!returned&&!value){empty(host,'Añade una inversión para ver cómo se calcula tu resultado.');return;}
 const result=returned+value-invested,step=-invested+returned;
 const bars=[{a:0,b:-invested,name:'Aportado',amount:-invested,tone:'cost'},{a:-invested,b:step,name:'Recibido',amount:returned,tone:'credit'},{a:step,b:result,name:'Valor actual',amount:value,tone:'credit'},{a:0,b:result,name:'Resultado',amount:result,tone:result<0?'negative':'positive'}];
 const min=Math.min(0,-invested,step,result),max=Math.max(0,step,result),pad=Math.max(1,(max-min)*.09);
 const y=v=>120-(v-(min-pad))/(max-min+pad*2)*102,x=i=>27+i*99,zero=y(0);
 host.innerHTML=`<svg class="pc-viz-svg" viewBox="0 0 408 157" role="img" aria-label="Resultado: ${signed(result)}">
  <line class="pc-viz-baseline" x1="13" x2="397" y1="${zero}" y2="${zero}"/>
  ${bars.map((o,i)=>{
   const top=Math.min(y(o.a),y(o.b)),height=Math.abs(y(o.a)-y(o.b));
   return `<g><title>${o.name}: ${signed(o.amount)}</title>${i<3?`<line class="pc-viz-connector" x1="${x(i)+56}" x2="${x(i+1)}" y1="${y(o.b)}" y2="${y(o.b)}"/>`:''}
    <rect class="pc-viz-bar ${o.tone}" x="${x(i)}" y="${top}" width="56" height="${Math.max(height,1)}" rx="3"/>
    <text class="pc-viz-label" text-anchor="middle" x="${x(i)+28}" y="144">${o.name}</text></g>`;
  }).join('')}
 </svg><div class="pc-viz-figures">${bars.map(o=>`<div><small>${o.name}</small><b class="${o.tone}">${o.name==='Resultado'?signed(o.amount):fmt(Math.abs(o.amount))}</b></div>`).join('')}</div>`;
}
function allocation(host,positions,mode,{fmt,latest,brandMarkup,safe}){
 let items;
 if(mode==='position')items=positions.map((p,i)=>({name:p.name,html:safe(p.name),value:latest(p).value,id:i}));
 else{
  const totals=new Map();
  for(const p of positions)totals.set(p.platform,(totals.get(p.platform)||0)+latest(p).value);
  items=[...totals].map(([name,value],i)=>({name,value,html:brandMarkup(name),id:i}));
 }
 items=items.filter(x=>x.value>0).sort((a,b)=>b.value-a.value);
 const sum=items.reduce((a,p)=>a+p.value,0);
 if(!sum){empty(host,'El reparto aparecerá cuando haya valoraciones superiores a cero.');return;}
 if(items.length===1){host.innerHTML=`<div class="pc-viz-single"><span>${items[0].html}</span><strong>${fmt(sum)}</strong></div>`;return;}
 // Limit the ring to five named slices plus one catch-all while retaining the complete legend.
 const group=items.length>6?[...items.slice(0,5),{name:'Resto de la cartera',value:items.slice(5).reduce((a,p)=>a+p.value,0)}]:items;
 let offset=0;
 const ring=group.map((p,i)=>{const frac=p.value/sum*100, drawn=Math.max(0,frac-.75);
  const mark=`<circle class="pc-ring-arc" cx="70" cy="70" r="52" pathLength="100" stroke="${palette[i]}" stroke-dasharray="${drawn} ${100-drawn}" stroke-dashoffset="${-offset}" transform="rotate(-90 70 70)"><title>${safe(p.name)}: ${fmt(p.value)}</title></circle>`;offset+=frac;return mark;}).join('');
 const pct=new Intl.NumberFormat('es-ES',{style:'percent',maximumFractionDigits:1});
 host.innerHTML=`<div class="pc-viz-allocation"><div class="pc-ring"><svg viewBox="0 0 140 140" role="img" aria-label="Reparto de ${fmt(sum)}"><circle cx="70" cy="70" r="52" class="pc-ring-base"/>${ring}</svg><div><small>Valor total</small><strong>${compact(sum)}</strong></div></div>
 <ul class="pc-ring-legend">${items.map((p,i)=>`<li><i style="--slice:${palette[Math.min(i,5)]}"></i><span>${p.html}</span><b>${fmt(p.value)}<small>${pct.format(p.value/sum)}</small></b></li>`).join('')}</ul></div>`;
}
function flows(host,select,control,positions,{fmt}){
 const trades=positions.flatMap(p=>p.fund?.trades||[]);
 const years=[...new Set(trades.map(t=>t.date.slice(0,4)))].sort().reverse();
 control.hidden=!years.length;
 if(!years.length){select.replaceChildren();empty(host,'Las aportaciones y retiradas aparecerán al registrar operaciones con fecha.');return;}
 const selected=years.includes(select.value)?select.value:years[0];
 if([...select.options].map(x=>x.value).join('|')!==years.join('|'))select.replaceChildren(...years.map(y=>new Option(y,y)));
 select.value=selected;
 const months=Array.from({length:12},()=>({buy:0,sell:0}));
 for(const t of trades)if(t.date.startsWith(selected+'-'))months[Number(t.date.slice(5,7))-1][t.kind]+=t.amount;
 const labels=['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
 const max=Math.max(1,...months.flatMap(m=>[m.buy,m.sell])),height=v=>v?Math.max(1,v/max*53):0;
 const total=months.reduce((a,m)=>[a[0]+m.buy,a[1]+m.sell],[0,0]);
 host.innerHTML=`<svg class="pc-viz-svg" viewBox="0 0 428 155" role="img" aria-label="Aportaciones y retiradas de ${selected}">
 <line class="pc-viz-baseline" x1="12" x2="418" y1="70" y2="70"/>
 ${months.map((m,i)=>{
  const x=15+i*34,a=height(m.buy),b=height(m.sell);
  return `<g><title>${labels[i]}: aportaciones ${fmt(m.buy)}, retiradas ${fmt(m.sell)}</title>
  <rect x="${x}" y="13" width="30" height="132" fill="transparent" data-flow-month="${i}"/>
  <rect class="pc-viz-bar positive" x="${x+6}" y="${70-a}" width="16" height="${a}" rx="2" pointer-events="none"/>
  <rect class="pc-viz-bar cost" x="${x+6}" y="70" width="16" height="${b}" rx="2" pointer-events="none"/>
  <text class="pc-viz-label" text-anchor="middle" x="${x+14}" y="142" pointer-events="none">${labels[i]}</text></g>`;
 }).join('')}</svg>
 <div class="pc-viz-figures pc-flow-figures"><div><small>Aportaciones</small><b class="positive">${fmt(total[0])}</b></div><div><small>Retiradas</small><b class="cost">${fmt(total[1])}</b></div></div>
 <label class="pc-flow-detail">Ver mes <select>${labels.map((m,i)=>`<option value="${i}">${m}</option>`).join('')}</select><output></output></label>
 <p class="pc-note">Solo operaciones con fecha; no incluye valoraciones manuales.</p>`;
 const detail=host.querySelector('select'),out=host.querySelector('output');
 const show=()=>{const m=months[Number(detail.value)];out.textContent=fmt(m.buy)+' aportados · '+fmt(m.sell)+' retirados';};
 detail.value=String(months.findLastIndex(m=>m.buy||m.sell));if(!detail.value)detail.value='0';
 detail.addEventListener('change',show);
 host.querySelector('svg').addEventListener('click',e=>{const i=e.target?.dataset?.flowMonth;if(i!==undefined){detail.value=i;show();}});
 show();
}
return {waterfall,allocation,flows};
})();