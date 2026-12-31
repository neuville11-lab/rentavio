/* Public reward guides read exclusively from the catalogue. Timing analysis is private. */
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
  let card=[...doc.querySelectorAll('.promo:not(.coming-soon)')].find(c=>norm(c.querySelector('h3')?.textContent)===norm(name));
  if(!card)throw Error('Esta promoción ya no figura en el catálogo.');
  if(card.dataset.promoValidUntil&&Date.now()>=Date.parse(card.dataset.promoValidUntil)){const next=card.dataset.promoNext&&doc.getElementById(card.dataset.promoNext)?.content?.firstElementChild;if(next)card=next;else throw Error('La vigencia de esta promoción ha finalizado; consulta el catálogo para ver ofertas actuales.');}
  const details=card.querySelector('.promo-detail-body');if(!details)throw Error('No se han publicado condiciones para esta promoción.');
  const highlight=card.querySelector('.promo-highlight'),state=card.querySelector('.promo-badges .state');
  const hero=document.querySelector('.promo-article-head'),heroLogo=hero.querySelector('img'),sourceLogo=card.querySelector('.promo-logo');
  hero.querySelector('h1').textContent=card.querySelector('h3').textContent;
  hero.querySelector('.promo-kicker').textContent=card.querySelector('.promo-badges .tag')?.textContent||'Promociones';
  if(!document.body.dataset.promoName)document.title='Promoción de '+name+' | Rentavio';
  if(sourceLogo){const img=safeClone(sourceLogo);if(img.hasAttribute('src')){if(heroLogo)heroLogo.replaceWith(img);else hero.querySelector('.promo-article-brand').prepend(img);}}
  const reward=document.createElement('section');reward.className='promo-live-top';reward.setAttribute('aria-label','Recompensa');
  if(highlight){const copy=safeClone(highlight);for(const node of copy.querySelectorAll('small'))if(/^Oferta variable$/i.test(node.textContent.trim()))node.remove();reward.append(copy);}
  if(state){const badge=safeClone(state);reward.append(badge);}
  container.replaceChildren(reward);
  const links=document.querySelector('#promo-actions'),sources=document.querySelector('#promo-sources');
  const content=safeClone(details);let hasReferral=false;const seen=new Set();
  for(const link of [...content.querySelectorAll('a[href]')]){
   const isAction=link.classList.contains('btn')||link.classList.contains('promo-contact');
   const a=safeAction(link,false);if(a){
     const key=a.href;if(!seen.has(key)){seen.add(key);(isAction?links:sources).append(a);}
     if(isAction&&(/\b(ref|referral|padrino|c)=/i.test(a.href)||a.rel.includes('sponsored')||a.href.includes('/@rentavio')))hasReferral=true;
   }
   if(link.closest('.links'))link.remove();
  }
  content.querySelectorAll('.links,.topline').forEach(n=>n.remove());
  document.querySelector('#promo-action').hidden=!links.childElementCount;
  document.querySelector('#promo-disclosure').hidden=!hasReferral;
  const sourcePanel=document.querySelector('#promo-source');sourcePanel.hidden=!sources.childElementCount;
  if(sources.childElementCount>3){const sourceDetails=document.createElement('details');sourceDetails.className='promo-source-details';const sourceSummary=document.createElement('summary');sourceSummary.textContent='Fuentes oficiales ('+sources.childElementCount+')';sourceDetails.append(sourceSummary,sources);sourcePanel.replaceChildren(sourceDetails);}
  const structured=doc.querySelector('#promo-structured-data');let guide=null;try{const entry=JSON.parse(structured?.textContent||'[]').find(t=>norm(t.name)===norm(name));guide=entry?.guideNext&&Date.now()>=Date.parse(entry.guideNext.from)?entry.guideNext.guide:entry?.guide;}catch{}
  const guideSection=document.createElement('section');guideSection.className='promo-steps-section';
  const heading=document.createElement('h2');heading.textContent='Cómo conseguirlo';guideSection.append(heading);
  const code=content.querySelector('.promo-code');if(code){
    const c=safeClone(code);const copy=document.createElement('button');copy.className='promo-copy';copy.type='button';copy.textContent='Copiar';
    const raw=code.textContent.replace(code.querySelector('.promo-code-label')?.textContent||'','').trim();
    copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(raw);copy.textContent='Copiado';setTimeout(()=>copy.textContent='Copiar',1800);}catch{copy.textContent='Código: '+raw}});
    c.append(copy);guideSection.append(c);
  }
  if(guide?.steps?.length){
   const list=document.createElement('ol');list.className='promo-steps';
   for(const [i,step] of guide.steps.entries()){
     const li=document.createElement('li'), num=document.createElement('span');num.className='promo-step-num';num.textContent=String(i+1).padStart(2,'0');num.setAttribute('aria-hidden','true');
     const copy=document.createElement('div');copy.className='promo-step-copy';
     if(typeof step==='string'){const p=document.createElement('p');p.textContent=step;copy.append(p);}
     else{const h=document.createElement('strong');h.textContent=step.title;copy.append(h);if(step.detail){const p=document.createElement('p');p.textContent=step.detail;copy.append(p);}}
     li.append(num,copy);list.append(li);
   }
   guideSection.append(list);
   if(guide.facts?.headers?.length&&guide.facts.rows?.length){
     const fact=document.createElement('div');fact.className='promo-facts';
     const title=document.createElement('h3');title.textContent='Importes y tramos';fact.append(title);
     const table=document.createElement('table');table.setAttribute('aria-label','Importes y tramos');const head=table.createTHead().insertRow();
     for(const label of guide.facts.headers){const th=document.createElement('th');th.scope='col';th.textContent=label;head.append(th);}
     const body=table.createTBody();for(const values of guide.facts.rows){const row=body.insertRow();for(const value of values){const td=row.insertCell();td.textContent=value;}}
     fact.append(table);guideSection.append(fact);
   }
   if(guide.note){const note=document.createElement('p');note.className='promo-essential-note';note.textContent=guide.note;guideSection.append(note);}
   if(guide.extra?.length){const extra=document.createElement('details');extra.className='promo-extra';const summary=document.createElement('summary');summary.textContent='Condiciones adicionales';extra.append(summary);const ul=document.createElement('ul');for(const line of guide.extra){const li=document.createElement('li');li.textContent=line;ul.append(li);}extra.append(ul);guideSection.append(extra);}
  }else{
   content.querySelectorAll('.promo-code').forEach(n=>n.remove());content.className='promo-terms';guideSection.append(content);
  }
  container.append(guideSection);
  // Place the actual offer action under the reward, above the steps, on phones and desktop.
  reward.after(document.querySelector('#promo-action'));
  status.hidden=true;container.hidden=false;
 }catch(error){container.hidden=true;fail(error?.message||'No se pudieron cargar las condiciones actuales.');}
})();
