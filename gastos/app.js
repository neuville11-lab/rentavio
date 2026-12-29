(() => {
'use strict';
const categories=['Hipoteca / Alquiler','Comunidad','Electricidad','Agua','Gas','Internet / Teléfono','Supermercado','Restaurantes / Comidas fuera','Ropa / Calzado','Transporte','Combustible','Seguros','Salud / Farmacia','Mantenimiento del hogar','Ocio / Entretenimiento','Viajes / Vacaciones','Deporte','Regalos','Cuidado personal','Suscripciones','Educación','Mascotas','Impuestos / Tasas','Otros'];
const table='rentavio_expenses',$=id=>document.getElementById(id),form=$('form'),modal=$('modal'),month=$('month');
const money=c=>new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR'}).format(c/100);
const pct=x=>new Intl.NumberFormat('es-ES',{maximumFractionDigits:1}).format(x)+'%';
const dateKey=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const monthName=m=>new Intl.DateTimeFormat('es-ES',{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(m+'-15T12:00:00Z'));
const dateLabel=d=>new Intl.DateTimeFormat('es-ES',{day:'2-digit',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(d+'T12:00:00Z'));
const shades=['#367551','#669978','#8fba90','#a9b79b','#607e71','#b3c8aa','#8ca3a0','#a9c5b7'];
let client,user=null,rows=[],editing=null,loadToken=0,sessionToken=0,working=false;
function node(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n}
function setStatus(id,msg,error=false){const n=$(id);n.textContent=msg;n.classList.toggle('error',error)}
function addOption(select,value,label){const option=node('option',label);option.value=value;select.append(option)}
function populateCategories(select,all,extra=[]){const old=select.value;select.replaceChildren();if(all)addOption(select,'','Todas');for(const cat of [...new Set([...categories,...extra])])addOption(select,cat,cat);if(!all)addOption(select,'__custom','＋ Otra categoría…');if([...select.options].some(o=>o.value===old))select.value=old}
function resetCategories(){populateCategories($('category'),false,rows.map(r=>r.category));populateCategories($('filter-category'),true,rows.map(r=>r.category))}
function sum(items){return items.reduce((total,row)=>total+Number(row.amount_cents),0)}
function grouped(items){const groups=new Map;for(const row of items){const old=groups.get(row.category)||{amount:0,count:0};old.amount+=Number(row.amount_cents);old.count++;groups.set(row.category,old)}return [...groups.entries()].sort((a,b)=>b[1].amount-a[1].amount||a[0].localeCompare(b[0],'es'))}
function empty(text){return node('div',text,'gx-empty')}
function renderSummary(){
 const total=sum(rows);$('total').textContent=money(total);$('fixed').textContent=money(sum(rows.filter(r=>r.kind==='fijo')));$('variable').textContent=money(sum(rows.filter(r=>r.kind==='variable')));$('count').textContent=rows.length+' '+(rows.length===1?'gasto registrado':'gastos registrados');
 const groups=grouped(rows),host=$('breakdown');host.replaceChildren();$('category-count').textContent=groups.length+' '+(groups.length===1?'categoría':'categorías');
 if(!groups.length){host.append(empty('Todavía no hay gastos en este mes. Registra el primero para ver tu distribución.'));return}
 const stack=node('div',undefined,'gx-stack');stack.setAttribute('aria-hidden','true');const grid=node('div',undefined,'gx-category-grid');
 groups.forEach(([category,g],i)=>{const share=total?g.amount/total*100:0,color=shades[i%shades.length],seg=node('i');seg.style.width=share+'%';seg.style.background=color;stack.append(seg);const card=node('div',undefined,'gx-cat'),top=node('div',undefined,'gx-cat-top'),name=node('span',undefined,'gx-cat-name'),dot=node('i');dot.style.background=color;name.append(dot,node('span',category));top.append(name,node('strong',money(g.amount)));const bar=node('div',undefined,'gx-bar'),fill=node('i');fill.style.width=share+'%';fill.style.background=color;bar.append(fill);card.append(top,bar,node('small',pct(share)+' del total · '+g.count+' '+(g.count===1?'gasto':'gastos')));grid.append(card)});host.append(stack,grid);
}
function renderList(){
 const cat=$('filter-category').value,kind=$('filter-kind').value,search=$('search').value.toLocaleLowerCase('es-ES').trim();const items=rows.filter(r=>(!cat||r.category===cat)&&(!kind||r.kind===kind)&&(!search||(r.description+' '+r.category).toLocaleLowerCase('es-ES').includes(search)));
 const host=$('expense-list');host.replaceChildren();$('filtered-count').textContent=items.length+' '+(items.length===1?'gasto':'gastos');
 if(!items.length)host.append(empty(rows.length?'Ningún gasto coincide con estos filtros.':'No hay movimientos para este mes.'));
 for(const row of items){const card=node('article',undefined,'gx-row');card.append(node('span',dateLabel(row.expense_date),'gx-row-date'),node('span',row.description,'gx-row-concept'),node('span',row.category,'gx-row-category'),node('span',row.kind==='fijo'?'Fijo':'Variable','gx-row-kind'),node('strong',money(row.amount_cents),'gx-row-amount'));const actions=node('div',undefined,'gx-row-actions');const edit=node('button','Editar','gx-quiet'),remove=node('button','Eliminar','gx-quiet gx-danger');edit.type=remove.type='button';edit.addEventListener('click',()=>openForm(row));remove.addEventListener('click',()=>deleteExpense(row,remove));actions.append(edit,remove);card.append(actions);host.append(card)}
 $('filtered-total').replaceChildren(node('span','Total de movimientos visibles'),node('strong',money(sum(items))));
}
function render(){resetCategories();renderSummary();renderList()}
function clear(){rows=[];editing=null;if(modal.open)modal.close();render()}
function shiftMonth(delta){const [y,m]=month.value.split('-').map(Number),d=new Date(Date.UTC(y,m-1+delta,1));month.value=d.toISOString().slice(0,7);void loadMonth()}
function bounds(m){const [y,n]=m.split('-').map(Number);return [m+'-01',new Date(Date.UTC(y,n,1)).toISOString().slice(0,10)]}
async function loadMonth(){
 if(!user)return;const token=++loadToken,uid=user.id,selected=month.value;if(!/^\d{4}-\d{2}$/.test(selected))return;
 $('month-title').textContent=monthName(selected);rows=[];render();setStatus('status','Cargando gastos…');const [start,end]=bounds(selected);const all=[];
 try{for(let from=0;;from+=500){const {data,error}=await client.from(table).select('id,expense_date,description,category,kind,amount_cents').eq('user_id',uid).gte('expense_date',start).lt('expense_date',end).order('expense_date',{ascending:false}).order('id',{ascending:false}).range(from,from+499);if(token!==loadToken||user?.id!==uid)return;if(error)throw error;all.push(...(data||[]));if(!data||data.length<500)break}rows=all;render();setStatus('status','');}
 catch{if(token===loadToken&&user?.id===uid)setStatus('status','No se pudieron cargar tus gastos. Inténtalo de nuevo cambiando de mes o recargando.',true)}
}
function customState(){const custom=form.elements.category.value==='__custom';$('custom-wrap').hidden=!custom;form.elements.custom.required=custom}
function openForm(row=null){if(!user)return;editing=row;form.reset();populateCategories($('category'),false,rows.map(r=>r.category));form.elements.description.value=row?.description||'';form.elements.date.value=row?.expense_date||(dateKey().startsWith(month.value)?dateKey():month.value+'-01');form.elements.amount.value=row?Number(row.amount_cents)/100:'';form.elements.category.value=row?.category||categories[0];form.elements.kind.value=row?.kind||'variable';$('modal-title').textContent=row?'Editar gasto':'Registrar gasto';setStatus('form-status','');customState();modal.showModal();form.elements.description.focus()}
function amountCents(v){if(!/^\d+(?:\.\d{1,2})?$/.test(v))return null;const [whole,dec='']=v.split('.'),c=Number(whole)*100+Number(dec.padEnd(2,'0'));return Number.isSafeInteger(c)&&c>0&&c<=10000000000?c:null}
form.addEventListener('submit',async e=>{e.preventDefault();if(!user||working)return;const uid=user.id,desc=form.elements.description.value.trim(),cat=form.elements.category.value==='__custom'?form.elements.custom.value.trim():form.elements.category.value,amount=amountCents(form.elements.amount.value),date=form.elements.date.value;if(!amount||!desc||!cat||!date){setStatus('form-status','Completa todos los datos con un importe válido.',true);return}const payload={expense_date:date,description:desc,category:cat,kind:form.elements.kind.value,amount_cents:amount};working=true;$('save').disabled=true;setStatus('form-status','Guardando…');try{const result=editing?await client.from(table).update(payload).eq('id',editing.id).eq('user_id',uid).select('id').single():await client.from(table).insert({...payload,user_id:uid}).select('id').single();if(result.error)throw result.error;if(user?.id!==uid)return;modal.close();editing=null;month.value=date.slice(0,7);await loadMonth();if(user?.id===uid)setStatus('status','Gasto guardado.')}catch{if(user?.id===uid)setStatus('form-status','No se pudo guardar el gasto. Vuelve a intentarlo.',true)}finally{working=false;$('save').disabled=false}});
async function deleteExpense(row,button){if(!user||!confirm('¿Eliminar este gasto? Esta acción no se puede deshacer.'))return;const uid=user.id;button.disabled=true;try{const {error}=await client.from(table).delete().eq('id',row.id).eq('user_id',uid).select('id').single();if(error)throw error;if(user?.id===uid){await loadMonth();setStatus('status','Gasto eliminado.')}}catch{if(user?.id===uid)setStatus('status','No se pudo eliminar el gasto.',true)}finally{button.disabled=false}}
async function applySession(session){
 if(session?.user?.id&&session.user.id===user?.id)return;
 const token=++sessionToken;loadToken++;user=null;clear();$('workspace').hidden=true;$('session').hidden=true;$('gate').hidden=false;
 if(!session){$('gate-msg').textContent='Accede con la misma cuenta de Google que ya utilizas en Rentavio. Tus gastos son privados y se sincronizan entre tus dispositivos.';return}
 $('gate-msg').textContent='Comprobando tu cuenta…';let result;try{result=await client.auth.getUser()}catch{result={error:true}}const {data,error}=result;if(token!==sessionToken)return;if(error||!data?.user||data.user.is_anonymous){$('gate-msg').textContent='No se ha podido confirmar tu cuenta. Vuelve a iniciar sesión.';return}
 user=data.user;$('gate').hidden=true;$('workspace').hidden=false;$('session').hidden=false;await loadMonth();
}
$('login').addEventListener('click',async()=>{if(!client)return;$('login').disabled=true;try{const {error}=await client.auth.signInWithOAuth({provider:'google',options:{redirectTo:new URL('/gastos/',location.origin).href,queryParams:{prompt:'select_account'}}});if(error)throw error}catch{$('gate-msg').textContent='No se pudo iniciar sesión. Inténtalo de nuevo o accede a Ganancias y vuelve aquí.';$('login').disabled=false}});
$('logout').addEventListener('click',async()=>{if(!client)return;try{const {error}=await client.auth.signOut({scope:'local'});if(error)throw error;await applySession(null)}catch{setStatus('status','No se pudo cerrar sesión. Inténtalo de nuevo.',true)}});
$('add').addEventListener('click',()=>openForm());$('close').addEventListener('click',()=>{if(!working)modal.close()});$('cancel').addEventListener('click',()=>{if(!working)modal.close()});modal.addEventListener('cancel',e=>{if(working)e.preventDefault()});$('category').addEventListener('change',customState);$('prev').addEventListener('click',()=>shiftMonth(-1));$('next').addEventListener('click',()=>shiftMonth(1));month.addEventListener('change',()=>loadMonth());for(const id of ['filter-category','filter-kind','search'])$(id).addEventListener(id==='search'?'input':'change',renderList);
month.value=dateKey().slice(0,7);render();
async function boot(){if(!window.supabase?.createClient||!window.rentavioGananciasConfig){$('gate-msg').textContent='No se ha podido cargar el acceso. Recarga la página.';return}
 const {url,publicKey}=window.rentavioGananciasConfig;client=window.supabase.createClient(url,publicKey,{auth:{flowType:'pkce',detectSessionInUrl:true,persistSession:true,autoRefreshToken:true}});$('login').disabled=false;
 client.auth.onAuthStateChange((event,session)=>{if(event!=='INITIAL_SESSION'&&event!=='TOKEN_REFRESHED')setTimeout(()=>void applySession(session),0)});
 try{const {data,error}=await client.auth.getSession();if(error)throw error;await applySession(data.session)}catch{$('gate-msg').textContent='No se pudo comprobar la sesión. Puedes volver a iniciar sesión.'}
}
void boot();
})();