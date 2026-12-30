/* Current values and terms are read from the canonical catalogue. No duplicate data source. */
(async function(){
 const status=document.querySelector('#promo-load-status'),container=document.querySelector('#promo-live-content');
 if(!status||!container)return;
 const name=document.body.dataset.promoName||new URLSearchParams(location.search).get('oferta');
 const norm=s=>String(s||'').trim().toLocaleLowerCase('es');
 function fail(msg){status.textContent=msg;status.classList.add('promo-error');const a=document.createElement('a');a.href='/promociones.html';a.textContent=' Volver a Promociones.';status.append(a);}
 function safeClone(node){
  const copy=document.importNode(node,true);
  copy.querySelectorAll('script,iframe,object,embed,form,style,link,meta').forEach(n=>n.remove());
  for(const el of [copy,...copy.querySelectorAll('*')]){
   for(const at of [...el.attributes])if(/^on/i.test(at.name)||['srcdoc','style'].includes(at.name))el.removeAttribute(at.name);
   if(el.tagName==='A'){
    try{const u=new URL(el.getAttribute('href')||'',location.origin+'/promociones.html');if(!['http:','https:'].includes(u.protocol))throw Error();el.href=u.href;el.target='_blank';el.rel=[...new Set((el.rel+' noopener noreferrer').trim().split(/\s+/))].join(' ');}
    catch{el.removeAttribute('href');}
   }
   if(el.tagName==='IMG'){
    try{const u=new URL(el.getAttribute('src')||'',location.origin+'/promociones.html');if(u.origin!==location.origin)throw Error();el.src=u.href;}
    catch{el.remove();}
   }
  }
  return copy;
 }
 function safeAction(link,sponsored){const a=safeClone(link);if(!a.hasAttribute('href'))return null;if(sponsored)a.rel=[...new Set((a.rel+' sponsored').split(/\s+/))].join(' ');return a;}
 try{
  if(!name)throw Error('No se indicó ninguna promoción.');
  const response=await fetch('/promociones.html',{cache:'no-cache'});if(!response.ok)throw Error('No se pudo consultar el catálogo.');
  const doc=new DOMParser().parseFromString(await response.text(),'text/html');
  const card=[...doc.querySelectorAll('.promo:not(.coming-soon)')].find(c=>norm(c.querySelector('h3')?.textContent)===norm(name));
  if(!card)throw Error('Esta promoción ya no figura en el catálogo.');
  const details=card.querySelector('.promo-detail-body');if(!details)throw Error('No se han publicado condiciones para esta promoción.');
  const highlight=card.querySelector('.promo-highlight'),state=card.querySelector('.promo-badges .state'),context=card.querySelector('.promo-context');
  const hero=document.querySelector('.promo-article-hero');
  if(!document.body.dataset.promoName){
   document.title='Promoción de '+name+' | Rentavio';hero.querySelector('h1').textContent='Promoción de '+name;
   const sourceLogo=card.querySelector('.promo-logo');if(sourceLogo)hero.querySelector('.promo-article-brand').prepend(safeClone(sourceLogo));
   hero.querySelector('.promo-kicker').textContent=card.querySelector('.promo-badges .tag')?.textContent||'Promociones';
  }
  // Update the logo from the catalogue if it changes.
  const sourceLogo=card.querySelector('.promo-logo'),heroLogo=hero.querySelector('img');
  if(sourceLogo&&heroLogo){const img=safeClone(sourceLogo);if(img.hasAttribute('src'))heroLogo.replaceWith(img);}
  const top=document.createElement('div');top.className='promo-live-top';
  if(highlight)top.append(safeClone(highlight));
  const meta=document.createElement('div');meta.className='promo-live-meta';if(state)meta.append(safeClone(state));
  if(context){const p=document.createElement('p');p.textContent=context.textContent;meta.append(p);}top.append(meta);
  container.replaceChildren(top);
  const content=safeClone(details);content.className='promo-terms';
  content.querySelectorAll('.topline').forEach(n=>n.remove());
  const actions=document.querySelector('#promo-actions'),sources=document.querySelector('#promo-sources');
  actions.replaceChildren();sources.replaceChildren();const seen=new Set();
  for(const link of [...content.querySelectorAll('a[href]')]){
   const isAction=link.classList.contains('btn')||link.classList.contains('promo-contact');
   const a=safeAction(link,isAction);if(a){
     const key=a.href;if(!seen.has(key)){seen.add(key);(isAction?actions:sources).append(a);}
   }
   if(link.closest('.links'))link.remove();
  }
  content.querySelectorAll('.links').forEach(n=>{if(!n.textContent.trim())n.remove()});
  document.querySelector('#promo-action').hidden=!actions.childElementCount;
  if(!sources.childElementCount){const note=document.createElement('p');note.textContent='No hay un enlace público de condiciones adicionales en la ficha. Comprueba los requisitos antes de registrarte.';sources.append(note);}
  if(content.querySelector('table'))for(const t of content.querySelectorAll('table')) t.setAttribute('aria-label','Tramos y condiciones de la promoción');
  const timingData=doc.querySelector('#promo-structured-data');let timing=null;try{timing=JSON.parse(timingData?.textContent||'[]').find(t=>norm(t.name)===norm(name));}catch{}
  if(timing){
    const block=document.createElement('section');block.className='promo-timeline';
    const title=document.createElement('h3');title.textContent='¿Cuánto se tarda?';block.append(title);
    for(const [label,value] of [['Cumplir requisitos',timing.requirements],['Abono o acreditación',timing.credit],['Canje, bloqueo o retirada',timing.withdraw],['Tiempo total',timing.total]]){
      const row=document.createElement('div');const key=document.createElement('strong');key.textContent=label;const text=document.createElement('p');text.textContent=value;row.append(key,text);block.append(row);
    }
    container.append(block);
  }
  container.append(content);
  status.hidden=true;container.hidden=false;
 }catch(error){container.hidden=true;fail(error?.message||'No se pudieron cargar las condiciones actuales.');}
})();
