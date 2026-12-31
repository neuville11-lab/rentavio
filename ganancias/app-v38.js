
const $ = (id) => document.getElementById(id);
const sources = ["Surebets", "Promociones", "Cashback", "Ventas", "Otros"];
const colors = { Surebets: "#346b5d", Promociones: "#99601f", Cashback: "#714a8a", Ventas: "#526c87", Otros: "#696371" };
const currency = (cents) => new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format((cents || 0) / 100);
const signedCurrency = amount => (amount>0?"+":"")+currency(amount);
const formatMonth = (key) => new Intl.DateTimeFormat("es-ES", { month: "long", year: "numeric" }).format(new Date(`${key}-15T12:00:00`));
const formatDate = (value) => new Intl.DateTimeFormat("es-ES", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(`${value}T12:00:00`));
const monthKey = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
let selectedMonth = monthKey(new Date()), entries = [], salesItems = [], activeSource = "Todos", activeSalesFilter = "all", busy = false, entryEdit = null, saleEdit = null;
let state={entries:[],sales:[]}, client=null, user=null, revision=0, epoch=0, savingCloud=false;
const validDate = (s) => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) && Number.isFinite(Date.parse(s)) && new Date(s).toISOString().slice(0,10) === s;
const validMonth = x => typeof x==="string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(x);
const bookedOn = item => validDate(item.saleDate) ? item.saleDate : validDate(item.accountDate) ? item.accountDate : validMonth(item.accountDate) ? item.accountDate+"-01" : "";
const unbookedSale = item => item.status==="sold" && !bookedOn(item);
const validId = x => typeof x === "string" && /^[a-zA-Z0-9_-]{1,128}$/.test(x);
const cents = (n) => Number.isInteger(n) && Math.abs(n) <= 1000000000;
const note = x => typeof x === "string" && x.length <= 300;
const title = x => typeof x === "string" && x.trim().length > 0 && x.length <= 100;
const discountOk = x => x.discount===undefined || Boolean(x.source==="Promociones" && x.status==="settled" && x.discount && typeof x.discount.cash==="boolean" && cents(x.discount.priceCents) && x.amountCents>0 && x.amountCents<=x.discount.priceCents && (x.discount.photo===undefined || photoIdOk(x.discount.photo)));
const savingsOnly = x => x.discount?.cash===false;
const currencyCodeOk = value => typeof value==="string" && /^[A-Z]{3}$/.test(value);
const cashExpenseOk = x => x.cashExpense===undefined || Boolean(x.source==="Cashback" && validCashExpense(x.cashExpense));
function validCashExpense(e){
 if(!e||!currencyCodeOk(e.unit)||!Number.isFinite(e.original)||e.original<=0||e.original>1e8||
   !validDate(e.date)||!cents(e.euroCents)||e.euroCents<0)return false;
 if(e.unit==="EUR")return e.method==="eur"&&e.euroCents===Math.round(e.original*100);
 if(e.method==="manual")return e.euroCents>0;
 return e.method==="frankfurter"&&validDate(e.rateDate)&&e.rateDate<=e.date&&Number.isFinite(e.rate)&&e.rate>0&&e.euroCents===Math.round(e.original*e.rate*100);
}
const entryOk = x => x && validId(x.id) && validDate(x.date) && sources.includes(x.source) && title(x.title) && note(x.note) && cents(x.amountCents) && x.amountCents !== 0 && ["settled","pending"].includes(x.status) && (x.promo===undefined||x.source==="Promociones"&&promoMetaOk(x.promo)) && discountOk(x) && (x.cashProvider===undefined||x.source==="Cashback"&&entryCashProviderOk(x.cashProvider)) && cashExpenseOk(x);
const productTypes = ["resale", "closet"];
const cashbackNames = {igraal:"iGraal",widilo:"Widilo",bestprice:"BestPrice"};
const entryCashbackNames = {...cashbackNames,...{"gelt":"Gelt","promos-app":"Promos App","cuponera":"Cuponera","sumup":"SumUp","apuestas":"Apuestas"}};
function entryCashProviderOk(p){
 return Boolean(p&&(Object.hasOwn(entryCashbackNames,p.platform)&&p.label===""||p.platform==="other"&&textField(p.label,70)));
}
function entryCashProviderFor(x){
 if(x?.source!=="Cashback")return undefined;
 if(entryCashProviderOk(x.cashProvider))return x.cashProvider;
 const lead=x.title?.trim().toLowerCase().split(/\s*(?:[·–—:|]|\s-\s)\s*/)[0];
 const platform=Object.keys(entryCashbackNames).find(k=>entryCashbackNames[k].toLowerCase()===lead);
 return platform?{platform,label:""}:undefined;
}
function renderEntryCash(x){
 const provider=entryCashProviderFor(x);
 if(!provider)return escapeHtml(x.title);
 const name=cashbackName(provider);
 const logo=!Object.hasOwn(entryCashbackNames,provider.platform)?"":'<img src="./cashback/'+provider.platform+(provider.platform==="apuestas"?'.svg':'.png')+'" alt="" decoding="async">';
 const description=x.title.trim().toLowerCase()===name.toLowerCase()?"":'<small>'+escapeHtml(x.title)+'</small>';
 return '<span class="entry-promo-brand"><span class="entry-promo-logo" aria-hidden="true">'+escapeHtml(name.slice(0,2).toUpperCase())+logo+'</span><span><strong>'+escapeHtml(name)+'</strong>'+description+'</span></span>';
}
const photoIdOk = x => typeof x === "string" && /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(x);
const textField = (x, max) => typeof x==="string" && x.trim().length>0 && x.length<=max;
const nonnegative = n => cents(n) && n>=0;
// Labels for the purchase, not credentials or the active Rentavio account.
function purchaseSourceOk(x){
 return x===undefined || Boolean(x&&typeof x.shop==="string"&&x.shop.length<=80&&typeof x.account==="string"&&x.account.length<=80);
}
function readPurchaseSource(f){
 const shop=f.buyShop.value.trim(), account=f.buyAccount.value.trim();
 return shop||account?{purchaseSource:{shop,account}}:{};
}
// Keep catalog labels centralized; saved purchases still use the same plain-text shop field.
const purchaseShops=[
 {id:"nike",label:"Nike",asset:"nike.svg"},
 {id:"adidas",label:"Adidas",asset:"adidas.svg"},
 {id:"sports-direct",label:"Sports Direct",asset:"sports-direct.svg",aliases:["SportDirect","Sport Direct"]},
 {id:"privalia",label:"Privalia",asset:"privalia.png"},
 {id:"amazon",label:"Amazon",asset:"amazon.svg"},
 {id:"aliexpress",label:"AliExpress",asset:"aliexpress.jpg"},
 {id:"zalando",label:"Zalando",asset:"zalando.png"},
 {id:"zalando-prive",label:"Zalando Privé",asset:"zalando-prive.png",aliases:["Privé by Zalando"]}
];
const shopKey=name=>name.normalize("NFD").toLowerCase().replace(/[^a-z0-9]/g,"");
const shopByText=name=>purchaseShops.find(shop=>[shop.label,...(shop.aliases||[])].some(label=>shopKey(label)===shopKey(name)));
function shopLogo(shop){
 const img=document.createElement("img");
 img.src="./tiendas/"+shop.asset;img.alt="";img.className="purchase-shop-logo";
 img.addEventListener("error",()=>{img.hidden=true;},{once:true});
 return img;
}
function fillShopPicker(form,value){
 const picker=form.querySelector("[data-purchase-shop]"), details=picker.querySelector("details");
 const shop=value?shopByText(value):null;
 paintShopPicker(picker,shop?.id||(value?"other":"none"),value,shop);
 details.open=false;
}
function paintShopPicker(picker,key,value,shop=null){
 const input=picker.querySelector('[name="buyShop"]'), label=picker.querySelector("[data-purchase-shop-choice]");
 input.value=value;
 if(shop)label.replaceChildren(shopLogo(shop),document.createTextNode(shop.label));
 else label.textContent=key==="other"?"Otra tienda":"Elegir tienda";
 picker.querySelector("[data-purchase-shop-custom]").hidden=key!=="other";
 for(const button of picker.querySelectorAll("[data-shop-option]"))button.setAttribute("aria-pressed",String(button.dataset.shopOption===key));
}
function setupPurchaseShopPickers(){
 for(const picker of document.querySelectorAll("[data-purchase-shop]")){
  const details=picker.querySelector("details"), summary=details.querySelector("summary");
  const input=picker.querySelector('[name="buyShop"]'), list=picker.querySelector("[data-purchase-shop-options]");
  for(const [key,label,shop] of [...purchaseShops.map(s=>[s.id,s.label,s]),["other","Otra tienda",null],["none","Sin indicar",null]]){
   const b=document.createElement("button");b.type="button";b.className="purchase-shop-option";b.dataset.shopOption=key;
   if(shop)b.append(shopLogo(shop));
   b.append(document.createTextNode(label));list.append(b);
   b.addEventListener("click",()=>{
    const keepCustom=key==="other"&&!picker.querySelector("[data-purchase-shop-custom]").hidden;
    paintShopPicker(picker,key,shop?.label||(keepCustom?input.value:""),shop);
    details.open=false;
    (key==="other"?input:summary).focus();
   });
  }
  picker.addEventListener("focusout",event=>{if(event.relatedTarget&&!picker.contains(event.relatedTarget))details.open=false;});
  picker.addEventListener("keydown",event=>{
   if(event.key==="Escape"&&details.open){event.preventDefault();event.stopPropagation();details.open=false;summary.focus();}
  });
  document.addEventListener("pointerdown",event=>{if(details.open&&!picker.contains(event.target))details.open=false;});
  paintShopPicker(picker,"none","");
 }
}
function fillPurchaseSource(f,source){
 fillShopPicker(f.buyShop.form,source?.shop||"");
 f.buyAccount.value=source?.account||"";
}
function purchaseSourceText(source){
 return [source?.shop&&"Comprado en "+source.shop,source?.account&&"Cuenta: "+source.account].filter(Boolean).join(" · ");
}
function purchaseSourceFor(sale,orders){
 return sale.origin==="closet"?undefined:sale.version===3?orders.get(sale.orderId)?.purchaseSource:sale.purchaseSource;
}
const extrasFor = x => x.version===2 || x.version===3 ? x.expenses : x.promotionCents ? [{type:"featured",label:"",amount:x.promotionCents}] : [];
const expenseTotal = x => (x.shippingCents||0) + extrasFor(x).reduce((n,e)=>n+e.amount,0);
const cashbackFor = x => x.version===3 ? x.cashbackShares : x.cashback ? [x.cashback] : [];
const cashbackTotal = x => cashbackFor(x).reduce((n,cb)=>n+cb.amount,0);
const netCost = x => x.purchaseCents + expenseTotal(x) - cashbackTotal(x);
const durationStart = x => x.listedDate || x.purchaseDate;
const saleDuration = x => x.status==="sold" && x.origin!=="closet" && validDate(x.purchaseDate) && validDate(x.saleDate) && x.saleDate>=x.purchaseDate ? daysBetween(x.purchaseDate,x.saleDate) : null;
const saleDurations = rows => rows.map(saleDuration).filter(days=>days!==null);
const daysFormat = new Intl.NumberFormat("es-ES",{maximumFractionDigits:1});
function averageDays(days){
 if(!days.length)return "—";
 const avg=Math.round(10*days.reduce((a,b)=>a+b,0)/days.length)/10;
 return daysFormat.format(avg)+(avg===1?" día":" días");
}
const cashbackName = x => x.platform==="other" ? x.label : entryCashbackNames[x.platform];
const costLabel = x => x.type==="other" ? x.label : "Destacado Vinted";

const cashbackOk = cb => Boolean(cb && nonnegative(cb.amount) && cb.amount>0 && (Object.hasOwn(cashbackNames,cb.platform)&&cb.label==="" || cb.platform==="other"&&textField(cb.label,70)));
function saleOk(x){
 if(!x || !validId(x.id) || !title(x.title) || !note(x.note) || !purchaseSourceOk(x.purchaseSource) || ![x.purchaseCents,x.expectedCents,x.saleCents,x.promotionCents].every(nonnegative))return false;
 if(x.status==="active" ? !((x.expectedCents>0 || x.version===3) && x.saleCents===0 && x.saleDate==="") : !(x.status==="sold" && x.saleCents>0))return false;
 if(x.version===undefined) return validDate(x.purchaseDate) && (x.status!=="sold" || validDate(x.saleDate) && x.saleDate>=x.purchaseDate);
 if(![2,3].includes(x.version) || !productTypes.includes(x.origin) || !textField(x.category,70) || x.promotionCents!==0 || !nonnegative(x.shippingCents))return false;
 if(!Array.isArray(x.expenses)||x.expenses.length>12||!x.expenses.every(e=>e&&nonnegative(e.amount)&&e.amount>0&&(e.type==="featured"&&e.label===""||e.type==="other"&&textField(e.label,90))))return false;
 const cb=x.cashback;
 if(cb!==null&&!cashbackOk(cb))return false;
 if(x.version===3&&(!validId(x.orderId)||!Number.isInteger(x.orderSlot)||x.orderSlot<0||x.orderSlot>=100||x.origin!=="resale"||cb!==null||!Array.isArray(x.cashbackShares)||x.cashbackShares.length>12||!x.cashbackShares.every(cashbackOk)))return false;
 if(x.photo!==null&&!photoIdOk(x.photo))return false;
 if(x.origin==="closet")return x.purchaseDate===""&&x.listedDate===""&&x.saleDate===""
    &&(x.accountDate===undefined||x.accountDate===""||x.status==="sold"&&(validMonth(x.accountDate)||validDate(x.accountDate)));
 return validDate(x.purchaseDate)&&(x.listedDate===""||validDate(x.listedDate)&&x.listedDate>=x.purchaseDate)
   &&(x.status!=="sold"||validDate(x.saleDate)&&x.saleDate>=durationStart(x));
}


function validate(data) {
 if(!data || !Array.isArray(data.entries)||!Array.isArray(data.sales)||data.entries.length+data.sales.length>20000||!data.entries.every(entryOk)||!data.sales.every(saleOk)||new Set(data.entries.map(x=>x.id)).size!==data.entries.length||new Set(data.sales.map(x=>x.id)).size!==data.sales.length) throw Error("La copia no tiene un formato válido de Rentavio.");
 if(data.bet4funBothDays!==undefined&&(!Array.isArray(data.bet4funBothDays)||data.bet4funBothDays.length>10000||!data.bet4funBothDays.every(validDate)))throw Error("Revisa las fechas de Bet4fun.");
 const orders=data.orders===undefined?[]:data.orders;
 if(!Array.isArray(orders)||orders.length>20000||!orders.every(orderOk)||new Set(orders.map(o=>o.id)).size!==orders.length)throw Error("Hay un pedido con datos no válidos.");
 const byId=new Map(orders.map(o=>[o.id,o])), assigned=new Set(), allocations=new Map();
 for(const x of data.sales.filter(x=>x.version===3)){
   const order=byId.get(x.orderId), key=x.orderId+":"+x.orderSlot;
   if(!order||assigned.has(key)||order.date!==x.purchaseDate)throw Error("Un artículo no coincide con su pedido.");
   if(!allocations.has(order.id))allocations.set(order.id,allocateOrder(order));
   const share=allocations.get(order.id)[x.orderSlot];
   if(!share||share.purchaseCents!==x.purchaseCents||share.shippingCents!==x.shippingCents||
      share.cashbackShares.length!==x.cashbackShares.length||share.cashbackShares.some((a,i)=>["platform","label","amount"].some(k=>a[k]!==x.cashbackShares[i][k])))throw Error("El reparto de un pedido no coincide con sus artículos.");
   assigned.add(key);
 }
}
const blank=()=>({entries:[],sales:[]});
let bet4funDays=[], bet4funPendingDays=new Map(), bet4funBonusDays=new Map(), bet4funBonusSync="idle", bet4funSync="idle", bet4funLastLoad=0, bet4funRefreshAgain=false, bet4funStorageTimer=0;
const madridDayFmt=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Madrid",year:"numeric",month:"2-digit",day:"2-digit"});
function groupBet4funNet(rows){
 const grouped=new Map(), seen=new Set();
 for(const x of rows){
  if(!x||!validId(x.id)||seen.has(x.id)||x.placed===false||!["won","lost"].includes(x.result))continue;
  if(typeof x.profit!=="number"&&!(typeof x.profit==="string"&&x.profit.trim()))continue;
  const amount=Math.round(Number(x.profit)*100);
  if(!cents(amount))continue;
  const start=typeof x.start==="string"?Date.parse(x.start):NaN;
  const date=validDate(x.finished)?x.finished:Number.isFinite(start)?madridDayFmt.format(start):x.day;
  if(!validDate(date))continue;
  seen.add(x.id);
  const old=grouped.get(date)||{date,count:0,amountCents:0,components:[]};
  old.count++;old.amountCents+=amount;
  if(amount)old.components.push({title:typeof x.event==="string"&&x.event.trim()?x.event.trim().slice(0,100):"Apuesta liquidada",amountCents:amount});
  grouped.set(date,old);
 }
 return [...grouped.values()];
}
function mergeRealizedBonuses(days,rows){const grouped=new Map(days.map(x=>[x.date,{...x,components:[...x.components]}]));const today=madridDayFmt.format(new Date());for(const row of deduplicateBet4funRows(rows)){const day=row.actual_date,raw=row.actual_amount;if(row.status!=='received'||!validDate(day)||day>today||raw==null)continue;const amount=Math.round(Number(raw)*100);if(!Number.isSafeInteger(amount)||amount<0)continue;const old=grouped.get(day)||{date:day,count:0,amountCents:0,components:[]};old.bonusCount=(old.bonusCount||0)+1;old.amountCents+=amount;old.components.push({title:'Bono obtenido · '+String(row.bookmaker||'').slice(0,90),amountCents:amount});grouped.set(day,old);}return [...grouped.values()];}
function groupBet4funPending(rows){
 const grouped=new Map(), seen=new Set();
 for(const x of rows){
  if(!x||!validId(x.id)||seen.has(x.id)||x.placed===false||x.result!=="pending"||!validDate(x.registered))continue;
  const raw=[x.profit0,x.profit1].filter(value=>value!==null&&value!==undefined);
  if(!raw.length||!raw.every(value=>typeof value==="number"||typeof value==="string"&&value.trim()))continue;
  const amounts=raw.map(value=>Math.round(Number(value)*100));
  if(!amounts.every(cents))continue;
  seen.add(x.id);
  const old=grouped.get(x.registered)||{amountCents:0,count:0};
  grouped.set(x.registered,{amountCents:old.amountCents+Math.min(...amounts),count:old.count+1});
 }
 return grouped;
}
function groupExpectedBonusPending(rows){
 const grouped=new Map();
 for(const row of deduplicateBet4funRows(rows)){
  const timestamp=typeof row.created_at==="string"?Date.parse(row.created_at):NaN;
  if(row.status!=="pending"||!Number.isFinite(timestamp))continue;
  const day=madridDayFmt.format(timestamp);
  if(!validDate(day))continue;
  const amount=Math.round(Number(row.amount)*100);
  if(!Number.isSafeInteger(amount)||amount<=0)continue;
  const prior=grouped.get(day)||{amountCents:0,count:0};
  grouped.set(day,{amountCents:prior.amountCents+amount,count:prior.count+1});
 }
 return grouped;
}
function dailyPendingBalances(movements, betDays, month, bonusDays=new Map()){
 const pending=new Map(), manualBetDays=new Set();
 const item=date=>pending.get(date)||{net:0,count:0,overlap:false};
 for(const entry of movements){
  if(entry.status!=="pending"||!entry.date.startsWith(month+"-")||entry.monthOnly||savingsOnly(entry))continue;
  if(entry.source==="Surebets"||entry.source==="Apuestas")manualBetDays.add(entry.date);
  const old=item(entry.date);
  pending.set(entry.date,{...old,net:old.net+entry.amountCents,count:old.count+1});
 }
 for(const [date,value] of betDays){
  if(!date.startsWith(month+"-"))continue;
  const old=item(date);
  // A manual pending betting total for the same date can already include these bets.
  if(manualBetDays.has(date))pending.set(date,{...old,overlap:true});
  else pending.set(date,{net:old.net+value.amountCents,count:old.count+value.count,overlap:false});
 }
 for(const [date,value] of bonusDays){
  if(!date.startsWith(month+"-"))continue;
  const old=item(date);
  // A manually entered pending betting total can already include the
  // bonus; retain the existing manual-over-automatic precedence.
  if(manualBetDays.has(date))pending.set(date,{...old,bonusOverlap:true});
  else pending.set(date,{...old,net:old.net+value.amountCents,count:old.count+value.count,bonusCents:value.amountCents,bonusCount:value.count});
 }
 return pending;
}
function bet4funExpenseMovements(){
 const costs=user?.user_metadata?.bet4fun_access_costs;
 if(!Array.isArray(costs))return [];
 const seen=new Set(), rows=[];
 for(const cost of costs){
  if(!cost||!validId(cost.id)||seen.has(cost.id)||!validDate(cost.date)||typeof cost.amount!=="number")continue;
  const amount=Math.round(cost.amount*100);
  if(!cents(amount)||amount<=0)continue;
  const label=cost.provider==="surebet"?"Surebet.com":cost.provider==="vilibets"?"Vilibets":typeof cost.concept==="string"?cost.concept.trim().slice(0,100):"";
  seen.add(cost.id);
  rows.push({id:"bet4fun-cost:"+cost.id,date:cost.date,source:"Surebets",title:label||"Gasto de acceso",
    note:"Gasto de acceso registrado en Bet4fun",amountCents:-amount,status:"settled",fromBet4fun:true,fromBet4funCost:true});
 }
 return rows;
}
function bet4funMovements(){
 const manual=new Set(state.entries.filter(x=>x.source==="Surebets"&&x.status==="settled").map(x=>x.date));
 const both=new Set(state.bet4funBothDays||[]);
 return bet4funDays.map(x=>({...x,id:"bet4fun:"+x.date,source:"Surebets",title:"Bet4fun · neto del día",note:x.count+(x.count===1?" apuesta liquidada":" apuestas liquidadas")+(x.bonusCount?' · '+x.bonusCount+' bonos obtenidos':''),status:"settled",fromBet4fun:true,overlap:manual.has(x.date),included:!manual.has(x.date)||both.has(x.date)}));
}
function deduplicateBet4funRows(rows){
 const latest=new Map();
 for(const row of rows){
  if(!row||!validId(row.id))continue;
  const previous=latest.get(row.id);
  if(!previous||String(row.updated_at||"")>=String(previous.updated_at||""))latest.set(row.id,row);
 }
 return [...latest.values()];
}
async function refreshBet4fun(force=false){
 if(!client||!user)return;
 if(bet4funSync==="loading"){if(force)bet4funRefreshAgain=true;return;}
 if(!force&&Date.now()-bet4funLastLoad<10000)return;
 const uid=user.id, marker=epoch, current=()=>marker===epoch&&user?.id===uid;
 bet4funSync="loading";bet4funBonusSync="loading";
 try{
  // Bet4fun keeps access costs in this same user's profile, not in the bets table.
  try{
   const fresh=await client.auth.getUser();
   if(!current())return;
   if(!fresh?.error&&fresh?.data?.user?.id===uid)user=fresh.data.user;
  }catch{if(!current())return;}
  if(!current())return;
  hydrate();
  const rows=[],size=250;
  for(let offset=0;;offset+=size){
   const {data,error}=await client.from("bets")
    .select("id,updated_at,event:payload->>event,result:payload->>result,profit:payload->actualProfit,finished:payload->>eventFinishedDate,start:payload->>eventAt,day:payload->>eventDate,placed:payload->placed,registered:payload->>date,profit0:payload->legs->0->profit,profit1:payload->legs->1->profit")
    .eq("user_id",uid).in("payload->>result",["won","lost","void","pending"]).order("id").range(offset,offset+size-1);
   if(!current())return;
   if(error||!Array.isArray(data))throw Error("Bet4fun");
   rows.push(...data);if(data.length<size)break;
  }
  // Both balances are computed from the same authoritative cloud snapshot; each ID belongs to one status only.
  const snapshot=deduplicateBet4funRows(rows);
  bet4funDays=groupBet4funNet(snapshot);bet4funPendingDays=groupBet4funPending(snapshot);
  try{
   const bonuses=[];
   for(let offset=0;;offset+=size){
    const {data,error}=await client.from("bet4fun_expected_bonuses")
      .select("id,bookmaker,expected_date,amount,status,created_at,updated_at,actual_date,actual_amount").eq("user_id",uid).in("status",["pending","received"]).order("id").range(offset,offset+size-1);
    if(!current())return;
    if(error||!Array.isArray(data))throw Error("Bonos");
    bonuses.push(...data);if(data.length<size)break;
   }
   bet4funBonusDays=groupExpectedBonusPending(bonuses);bet4funDays=mergeRealizedBonuses(bet4funDays,bonuses);bet4funBonusSync="ready";
  }catch{if(!current())return;bet4funBonusDays=new Map();bet4funBonusSync="error";}
  bet4funSync="ready";bet4funLastLoad=Date.now();hydrate();
 }catch{
  if(!current())return;
  bet4funSync="error";bet4funBonusSync="error";bet4funBonusDays=new Map();
  hydrate();
 }finally{
  if(current()&&bet4funRefreshAgain){bet4funRefreshAgain=false;void refreshBet4fun(true);}
 }
}
const bet4funLink='<a class="g-edit" href="/bet4fun/#dashboard">Ver Bet4fun</a>';
async function commit(next){
 if(!user||!client)throw Error("Inicia sesión con Google antes de guardar.");
 if(savingCloud)throw Error("Ya se está guardando otro cambio.");
 validate(next);
 if(new TextEncoder().encode(JSON.stringify(next)).length>3900000)throw Error("La copia es demasiado grande.");
 const id=user.id, generation=epoch, prev=revision;
 savingCloud=true;
 try{
  const table=client.from("rentavio_ganancias");
  const op=prev===0?table.insert({user_id:id,payload:next,revision:1}):table.update({payload:next,revision:prev+1}).eq("user_id",id).eq("revision",prev);
  const {data,error}=await op.select("revision").maybeSingle();
  if(error?.code==="23505"||(!error&&!data))throw Error("Los datos cambiaron en otro dispositivo. Recarga antes de guardar.");
  if(error)throw Error("No se pudo guardar en tu cuenta. Revisa la conexión.");
  if(generation!==epoch||user?.id!==id)return;
  revision=Number(data.revision);state=next;hydrate();
 }finally{savingCloud=false;}
}
async function update(bucket,item,id){
 const previous=state[bucket];
 const next=bucket==="sales"&&item&&previous.some(x=>x.id===id)
  ?previous.map(x=>x.id===id?item:x)
  :previous.filter(x=>x.id!==id);
 if(item&&!next.some(x=>x.id===id))next.push(item);
 await commit({...state,[bucket]:next});
}
function hydrate(){
 salesItems=state.sales.slice(); // Insertion order; dates still drive the separate accounting summary.
 entries=[...state.entries.map(x=>x.cashExpense?{...x,grossCents:x.amountCents,amountCents:x.amountCents-x.cashExpense.euroCents}:x),...bet4funMovements().filter(x=>x.included),...bet4funExpenseMovements(),...salesItems.filter(x=>x.status==="sold"&&bookedOn(x)).map(x=>({id:"sale:"+x.id,date:bookedOn(x),monthOnly:!x.saleDate&&validMonth(x.accountDate),source:"Ventas",title:x.title,note:x.note,amountCents:saleProfit(x),status:"settled",fromSale:true}))].sort((a,b)=>b.date.localeCompare(a.date));
 render(); renderSales();
}
const confirmed = rows => rows.filter(x=>x.status!=="pending"&&!savingsOnly(x));
const sum = rows => confirmed(rows).reduce((n,x)=>n+x.amountCents,0);
const editButtons=(x,sale)=>`<button type="button" class="g-edit" data-edit-${sale?"sale":"entry"}="${escapeHtml(x.id)}" aria-label="Editar ${escapeHtml(x.title)}">Editar</button>`;
function show(id) { $(id).classList.remove("hidden"); }
function hide(id) { $(id).classList.add("hidden"); }
function toast(message) { $("toast").textContent = message; show("toast"); window.setTimeout(() => hide("toast"), 2800); }
function showLoginError(message) { $("login-error").textContent = message; show("login-error"); }
function localDate(date) { return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`; }
function offsetMonth(key, offset) { const date = new Date(`${key}-15T12:00:00`); date.setMonth(date.getMonth()+offset); return monthKey(date); }
function monthBounds(key) { const start = new Date(`${key}-01T12:00:00`); const end = new Date(start); end.setMonth(end.getMonth()+1); return { start: localDate(start), end: localDate(end) }; }
function daysBetween(start, end) { return (Date.parse(end)-Date.parse(start))/86400000; }
function saleProfit(item) { return (item.status === "sold" ? item.saleCents : item.expectedCents) - netCost(item); }


const bucket="rentavio-sales-photos";
let draftPhoto=null, draftPhotoURL="", photoRemoved=false, photoObserver=null, photoRequestEpoch=0;
const photoURLs=new Map();
const saleForm=()=>$("sale-form");
const saleFields=()=>saleForm().elements;
const fieldMoney=e=>Math.round((Number(e.value)||0)*100);
const expenseRows=()=>Array.from($("sale-expenses").children);
const photoPath=(uid,id)=>uid+"/"+id+".jpg";

let saleCopy=null;
function openSaleModal(id=null,duplicate=false){
 if(busy)return;
 const original=typeof id==="string"?state.sales.find(x=>x.id===id)||null:null;
 if(duplicate&&!original)return;
 saleEdit=duplicate?null:original;
 saleCopy=duplicate?original:null;
 const form=saleForm(), f=form.elements;
 form.reset();
 $("sale-expenses").replaceChildren();
 $("sale-expense-add").disabled=false;
 f.purchaseDate.value=localDate(new Date());
 f.purchase.value="";
 fillPurchaseSource(f,saleCopy?purchaseSourceFor(saleCopy,new Map((state.orders||[]).map(o=>[o.id,o]))):saleEdit?.purchaseSource);
 photoRemoved=false;setDraftPhoto(null);
 if(saleEdit){
  const x=saleEdit;
  f.title.value=x.title;f.category.value=x.category||"";f.origin.value=x.origin||"resale";f.note.value=x.note;
  f.status.value=x.status;f.purchase.value=x.purchaseCents/100;f.expected.value=x.expectedCents?x.expectedCents/100:"";f.salePrice.value=x.saleCents?x.saleCents/100:"";
  f.purchaseDate.value=x.purchaseDate;f.listedDate.value=x.listedDate||"";f.saleDate.value=x.saleDate;
  f.shipping.value=(x.shippingCents||0)/100;
  for(const expense of extrasFor(x)) addExpense(expense);
  if(x.cashback){f.hasCashback.checked=true;f.platform.value=x.cashback.platform;f.platformOther.value=x.cashback.label;f.cashbackAmount.value=x.cashback.amount/100;}
  if(x.photo) showDraftSavedPhoto(x.photo);
 }
 if(saleCopy){
  f.title.value=saleCopy.title;f.category.value=saleCopy.category||"";f.origin.value=saleCopy.origin||"resale";f.note.value=saleCopy.note||"";
  f.status.value="active";f.purchase.value=saleCopy.purchaseCents/100;f.expected.value=saleCopy.expectedCents?saleCopy.expectedCents/100:"";
  f.listedDate.value="";f.saleDate.value="";f.salePrice.value="";
  if(photoIdOk(saleCopy.photo))showDraftSavedPhoto(saleCopy.photo);
 }
 $("sale-copy-info").hidden=!saleCopy;
 $("sale-modal-title").textContent=saleEdit?"Editar artículo":saleCopy?"Duplicar artículo":"Añadir artículo";
 hide("sale-form-error");syncSaleForm();updateSalePreview();show("sale-modal");f.title.focus();
}
// A radar opportunity is a draft, never a financial transaction.
function openRadarDraft(o){
 if(!user||busy||$("sales-view").classList.contains("hidden")||!$("radar-panel").open||!$("sale-modal").classList.contains("hidden")||!$("order-modal").classList.contains("hidden"))return;
 const validAmount=n=>Number.isSafeInteger(n)&&n>=0&&n<=10000000;
 if(!o||!textField(o.title,100)||!textField(o.sku,60)||!textField(o.shop,80)||!validAmount(o.buy)||o.buy===0||!validAmount(o.expenses)||!validAmount(o.cashback)||o.cashback>=o.buy+o.expenses||!(o.expected===null||validAmount(o.expected)))return;
 openSaleModal();
 const f=saleFields();
 f.title.value=o.title;
 f.category.value="Calzado";
 f.origin.value="resale";
 f.status.value="active";
 f.purchase.value=o.buy/100;
 f.expected.value=o.expected>0?o.expected/100:"";
 fillPurchaseSource(f,{shop:o.shop,account:""});
 if(o.expenses>0)addExpense({type:"other",label:"Gastos del radar (revisar)",amount:o.expenses});
 f.note.value=("Radar · SKU "+o.sku+". Revisa fecha, precio y gastos reales."+ (o.cashback>0?" Cashback indicado: "+currency(o.cashback)+". Anótalo si ya lo has recibido y confirma plataforma.":"")).slice(0,300);
 syncSaleForm();updateSalePreview();
 toast("Borrador del radar: verifica la compra antes de guardar. No se ha registrado todavía.");
}
function resetSalePhoto(){
 photoRequestEpoch++;
 if(draftPhotoURL)URL.revokeObjectURL(draftPhotoURL);
 draftPhotoURL="";draftPhoto=null;
 const img=$("sale-photo-preview");img.hidden=true;img.removeAttribute("src");
 $("sale-photo-clear").hidden=true;
}
function closeSaleModal(force=false){
 if(busy&&force!==true)return;
 hide("sale-modal");resetSalePhoto();saleForm().reset();$("sale-expenses").replaceChildren();saleEdit=null;saleCopy=null;
}
function setDraftPhoto(file){
 resetSalePhoto();
 draftPhoto=file;
 if(file){
  draftPhotoURL=URL.createObjectURL(file);
  const img=$("sale-photo-preview");img.src=draftPhotoURL;img.hidden=false;
  $("sale-photo-clear").hidden=false;
 }
}
function showDraftSavedPhoto(id){
 const marker=photoRequestEpoch;
 $("sale-photo-clear").hidden=false;
 const img=$("sale-photo-preview"),current=()=>marker===photoRequestEpoch&&!photoRemoved&&!draftPhoto;
 void loadPrivateImage(img,id,current).then(ok=>{if(ok&&current())img.hidden=false;});
}
async function getPhotoURL(id){
 if(!user||!client||!photoIdOk(id))return "";
 const uid=user.id, marker=epoch, path=photoPath(uid,id), saved=photoURLs.get(path);
 if(saved && saved.expires>Date.now()+30000)return saved.promise;
 const promise=(async()=>{
  try{
   let timer;
   try{
    const signed=client.storage.from(bucket).createSignedUrl(path,300);
    const {data,error}=await Promise.race([signed,new Promise(resolve=>{timer=setTimeout(()=>resolve({error:true}),5000);})]);
    return !error&&marker===epoch&&user?.id===uid?data?.signedUrl||"":"";
   }finally{clearTimeout(timer);}
  }catch{return "";}
 })();
 photoURLs.set(path,{expires:Date.now()+285000,promise});
 const url=await promise;
 if(!url&&photoURLs.get(path)?.promise===promise)photoURLs.delete(path);
 if(photoURLs.size>240)photoURLs.delete(photoURLs.keys().next().value);
 return url;
}
const photoLoads=new WeakMap();
function requestImage(img,url,current){
 return new Promise(resolve=>{
  let timer;
  const finish=ok=>{clearTimeout(timer);img.removeEventListener("load",loaded);img.removeEventListener("error",failed);resolve(ok);};
  const loaded=()=>finish(current()&&img.naturalWidth>0),failed=()=>finish(false);
  if(!current()){resolve(false);return;}
  img.removeAttribute("src");
  img.addEventListener("load",loaded);
  img.addEventListener("error",failed);
  timer=setTimeout(failed,5000);
  img.src=url;
  if(img.complete&&img.naturalWidth>0)loaded();
 });
}
async function loadPrivateImage(img,id,isCurrent){
 const uid=user?.id, marker=epoch, run=Symbol(), key=photoPath(uid,id);
 photoLoads.set(img,run);
 const current=()=>uid&&user?.id===uid&&epoch===marker&&photoLoads.get(img)===run&&isCurrent();
 for(let attempt=0;attempt<2&&current();attempt++){
  const pending=getPhotoURL(id), cacheEntry=photoURLs.get(key), url=await pending;
  if(!current())return false;
  if(url&&await requestImage(img,url,current))return true;
  if(!current())return false;
  if(photoURLs.get(key)===cacheEntry)photoURLs.delete(key);
 }
 if(current())img.removeAttribute("src");
 return false;
}
let viewerToken=0;
function closeSalePhoto(){
 const dialog=$("sale-photo-viewer"), img=$("sale-photo-full");
 viewerToken++;img.hidden=true;img.onload=null;img.onerror=null;img.removeAttribute("src");img.alt="";
 $("sale-photo-title").textContent="";$("sale-photo-status").textContent="";$("sale-photo-status").hidden=false;
 if(dialog.open)dialog.close();
}
function openSalePhoto(id){
 const item=state.sales.find(x=>x.id===id);
 return openPrivatePhoto(item?.title,item?.photo);
}
function openDiscountPhoto(id){
 const item=state.entries.find(x=>x.id===id);
 return openPrivatePhoto(item?.title,item?.discount?.photo);
}
async function openPrivatePhoto(title,photo){
 if(!user||!photoIdOk(photo))return;
 const dialog=$("sale-photo-viewer"), img=$("sale-photo-full"), status=$("sale-photo-status"), token=++viewerToken;
 $("sale-photo-title").textContent=title;img.alt="Foto de "+title;
 status.hidden=false;status.textContent="Cargando foto…";img.hidden=true;
 if(!dialog.open)dialog.showModal();
 const isCurrent=()=>token===viewerToken&&dialog.open;
 const failed=()=>{if(isCurrent()){img.hidden=true;status.hidden=false;status.textContent="No se ha podido abrir la foto. Cierra el visor e inténtalo otra vez.";}};
 const ok=await loadPrivateImage(img,photo,isCurrent);
 if(!isCurrent())return;
 if(!ok){failed();return;}
 img.hidden=false;status.hidden=true;
}
$("sales-view").addEventListener("click",event=>{
 const button=event.target.closest("[data-view-sale]");
 if(button)void openSalePhoto(button.dataset.viewSale);
 const receipt=event.target.closest("[data-order-document]");
 if(receipt)void downloadOrderReceipt(receipt.dataset.orderDocument,receipt);
});
$("sale-photo-viewer-close").addEventListener("click",closeSalePhoto);
$("sale-photo-viewer").addEventListener("cancel",event=>{event.preventDefault();closeSalePhoto();});
$("sale-photo-viewer").addEventListener("click",event=>{if(event.target===event.currentTarget)closeSalePhoto();});

function watchSalePhotos(){
 if(photoObserver)photoObserver.disconnect();
 const imgs=Array.from($("sales-view").querySelectorAll("img[data-photo]"));
 const load=async img=>{
  const id=img.dataset.photo, uid=user?.id, marker=epoch, frame=img.parentElement, hint=frame.querySelector(".sale-thumb-hint");
  const current=()=>img.isConnected&&marker===epoch&&user?.id===uid;
  const unavailable=()=>{
   if(!current())return;
   img.hidden=true;img.removeAttribute("src");hint.textContent="Foto no disponible";hint.hidden=false;
  };
  if(!uid)return;
  const ok=await loadPrivateImage(img,id,current);
  if(!current())return;
  if(ok){img.hidden=false;hint.hidden=true;}else unavailable();
 };
 // Small inventories include the most recent rows even if the table starts hidden.
 for(const img of imgs.slice(0,24))void load(img);
 const rest=imgs.slice(24);
 if(!rest.length)return;
 if(!("IntersectionObserver" in window)){rest.forEach(load);return;}
 const observer=new IntersectionObserver(items=>{
  for(const item of items)if(item.isIntersecting){observer.unobserve(item.target);void load(item.target);}
 },{rootMargin:"180px"});
 photoObserver=observer;
 rest.forEach(img=>observer.observe(img));
}
function syncSaleForm(){
 const f=saleFields(), sold=f.status.value==="sold", dated=f.origin.value!=="closet", linked=saleEdit?.version===3, cb=!linked&&f.hasCashback.checked;
 $("sale-order-info").hidden=!linked;
 $("sale-purchase-source").hidden=linked||!dated;
 f.buyShop.disabled=f.buyAccount.disabled=linked||!dated;
 if(linked){
  const source=(state.orders||[]).find(o=>o.id===saleEdit.orderId)?.purchaseSource;
  $("sale-order-source").textContent=purchaseSourceText(source)||"Este artículo usa los datos de su pedido.";
 }else $("sale-order-source").textContent="";
 $("sale-cashback-box").hidden=linked;
 f.hasCashback.disabled=linked;
 f.purchase.readOnly=linked;f.shipping.readOnly=linked;f.purchaseDate.readOnly=linked;
 f.origin.disabled=linked;
 $("sale-date-fields").hidden=!dated;
 $("sale-sold-date").hidden=!sold||!dated;
 $("sale-price-field").hidden=!sold;
 $("sale-estimated-field").hidden=sold;
 $("sale-purchase-hint").textContent=dated?"en euros":"opcional, si recuerdas lo que pagaste";
 f.purchase.required=dated;f.expected.required=!sold&&!linked;f.salePrice.required=sold;
 f.purchaseDate.required=dated;f.listedDate.required=false;f.saleDate.required=sold&&dated;
 f.purchaseDate.disabled=!dated;f.listedDate.disabled=!dated;f.saleDate.disabled=!sold||!dated;
 f.expected.disabled=sold;f.salePrice.disabled=!sold;
 if(sold&&dated&&!f.saleDate.value)f.saleDate.value=localDate(new Date());
 $("sale-cashback-fields").hidden=!cb;
 const radios=Array.from(f.platform);
 radios.forEach(el=>{el.required=cb;el.disabled=!cb;});
 f.cashbackAmount.required=cb;f.cashbackAmount.disabled=!cb;
 const other=cb&&f.platform.value==="other";
 $("sale-platform-other").hidden=!other;f.platformOther.disabled=!other;f.platformOther.required=other;
}
function addExpense(item={type:"featured",label:"",amount:0}){
 if(expenseRows().length>=12)return;
 const row=$("sale-expense-template").content.firstElementChild.cloneNode(true), type=row.querySelector("[data-cost-type]"), label=row.querySelector("[data-cost-label]");
 type.value=item.type;label.value=item.label;row.querySelector("[data-cost-amount]").value=item.amount?item.amount/100:"";
 const sync=()=>{const other=type.value==="other";row.querySelector("[data-cost-detail]").hidden=!other;label.required=other;label.disabled=!other;};
 type.addEventListener("change",sync);sync();
 row.querySelector("[data-cost-remove]").addEventListener("click",()=>{row.remove();$("sale-expense-add").disabled=false;updateSalePreview();});
 $("sale-expenses").append(row);$("sale-expense-add").disabled=expenseRows().length>=12;
}
function updateSalePreview(){
 const f=saleFields(), sold=f.status.value==="sold";
 const linked=saleEdit?.version===3;
 const cost=fieldMoney(f.purchase)+fieldMoney(f.shipping)+expenseRows().reduce((n,r)=>n+fieldMoney(r.querySelector("[data-cost-amount]")),0)-(linked?cashbackTotal(saleEdit):f.hasCashback.checked?fieldMoney(f.cashbackAmount):0);
 const profit=fieldMoney(sold?f.salePrice:f.expected)-cost, box=$("sale-profit-preview");
 box.classList.toggle("loss",profit<0);
 box.querySelector("span").textContent=sold?"BENEFICIO REAL":"BENEFICIO POTENCIAL";
 box.querySelector("strong").textContent=linked&&!sold&&!fieldMoney(f.expected)?"—":currency(profit);
 box.querySelector("small").textContent="Coste real: "+currency(cost)+(linked?" · incluye tu parte del envío y del cashback":" · compra + gastos − cashback");
}
async function compressSalePhoto(file){
 if(!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size>15000000)throw Error("Elige una imagen JPG, PNG o WebP de hasta 15 MB.");
 let img;
 try{img=await createImageBitmap(file);}catch{throw Error("No hemos podido abrir esa imagen. Prueba con otra.");}
 try{
  const scale=Math.min(1,1100/Math.max(img.width,img.height)), canvas=document.createElement("canvas");
  canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));
  const ctx=canvas.getContext("2d",{alpha:false});ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/jpeg",.83));
  if(!blob||blob.size>1048576)throw Error("La foto no se pudo reducir lo suficiente.");
  return blob;
 }finally{img.close();}
}
async function removeSalePhoto(uid,id,warn=true){
 if(!photoIdOk(id)||!client||user?.id!==uid)return;
 const path=photoPath(uid,id);photoURLs.delete(path);
 try{const {error}=await client.storage.from(bucket).remove([path]);if(error)throw error;}catch{if(warn)toast("El cambio se guardó, pero no se pudo borrar el archivo de la foto anterior.");}
}


function renderSalesAccounting(){
 const sold=salesItems.filter(x=>x.status==="sold");
 const left=sold.filter(unbookedSale);
 const monthly=sum(entries.filter(x=>x.fromSale&&x.date.startsWith(selectedMonth)));
 const cumulative=sold.reduce((n,x)=>n+saleProfit(x),0);
 const monthDays=saleDurations(sold.filter(x=>x.saleDate?.startsWith(selectedMonth)));
 $("sales-month-days").textContent=averageDays(monthDays);
 $("sales-month-days-note").textContent=monthDays.length===0?"Sin ventas con fechas este mes":monthDays.length===1?"1 artículo vendido este mes con fechas":monthDays.length+" artículos vendidos este mes con fechas";
 $("sales-month-name").textContent=formatMonth(selectedMonth);
 $("sales-month-net").textContent=currency(monthly);
 $("sales-all-time").textContent=currency(cumulative);
 $("sales-month-net").classList.toggle("loss",monthly<0);
 $("sales-all-time").classList.toggle("loss",cumulative<0);
 $("sales-unbooked").classList.toggle("hidden",!left.length);
 $("sales-undated").textContent=(left.length===1?"1 venta sin mes":"Ventas sin mes ("+left.length+")")+": "+currency(left.reduce((n,x)=>n+saleProfit(x),0))+". Ya incluidas en el acumulado.";
 $("sales-book-month").textContent="Sumar a "+formatMonth(selectedMonth);
}
$("sales-book-month").addEventListener("click",async()=>{
 const button=$("sales-book-month"), month=selectedMonth;
 const left=state.sales.filter(unbookedSale);
 if(!user||!left.length)return;
 if(!window.confirm("¿Sumar "+left.length+(left.length===1?" venta de armario a ":" ventas de armario a ")+formatMonth(month)+"? No se añadirá una fecha de venta."))return;
 button.disabled=true;
 try{
  await commit({...state,sales:state.sales.map(x=>unbookedSale(x)?{...x,accountDate:month}:x)});
  toast("Ventas incluidas en "+formatMonth(month)+".");
 }catch(e){toast(e.message||"No se pudo actualizar el resumen.");}
 finally{button.disabled=false;}
});
function dailyBreakdownItems(rows){
 return rows.flatMap(entry=>{
  const label=entry.source==="Ventas"?"Ventas online":entry.source;
  if(entry.fromBet4funCost)return [{title:entry.title,source:"Gasto de Bet4fun",amountCents:entry.amountCents}];
  if(entry.fromBet4fun&&Array.isArray(entry.components)&&entry.components.length)return entry.components.map(item=>({...item,source:"Surebets · Bet4fun"}));
  if(entry.cashExpense)return [
   {title:entry.title,source:"Cashback bruto",amountCents:entry.grossCents},
   {title:"Gasto para conseguir "+entry.title,source:"Cashback",amountCents:-entry.cashExpense.euroCents}
  ];
  return [{title:entry.title,source:label,amountCents:entry.amountCents}];
 });
}
function renderDayBreakdown(day, rows){
 const panel=$("daily-breakdown"), body=$("daily-breakdown-body"), chart=$("day-source-chart");
 panel.hidden=!day;
 if(!day){body.replaceChildren();chart.replaceChildren();return;}
 $("daily-breakdown-title").textContent="Desglose del "+formatDate(day);
 chart.innerHTML=renderSourceShares(rows)||'<p class="g-share-empty">No hay saldo neto por origen para este día.</p>';
 const items=dailyBreakdownItems(rows);
 const gains=items.filter(x=>x.amountCents>0).sort((a,b)=>b.amountCents-a.amountCents);
 const costs=items.filter(x=>x.amountCents<0).sort((a,b)=>a.amountCents-b.amountCents);
 if(!gains.length&&!costs.length){
  body.textContent=rows.length?"Los movimientos confirmados de este día no cambiaron el balance.":"No hay ganancias ni pérdidas confirmadas este día.";
  return;
 }
 const col=(label,items,tone)=>`<section class="g-breakdown-col ${tone}"><div class="g-breakdown-top"><h4>${label}</h4><strong>${signedCurrency(items.reduce((sum,item)=>sum+item.amountCents,0))}</strong></div>${items.length?`<ul>${items.map(item=>`<li><div><b>${escapeHtml(item.title)}</b><small>${escapeHtml(item.source)}</small></div><span>${signedCurrency(item.amountCents)}</span></li>`).join("")}</ul>`:'<p>Sin movimientos de este tipo.</p>'}</section>`;
 body.innerHTML=col("Ganancias",gains,"is-gain")+col("Pérdidas y gastos",costs,"is-loss");
}
let shownMadridDay = "";
const chosenDailyDates=new Map();
function renderTodayNet(now=new Date()){
 const today=madridDayFmt.format(now);
 shownMadridDay=today;
 const month=selectedMonth;
 const [year,num]=month.split("-").map(Number);
 const dayCount=new Date(Date.UTC(year,num,0)).getUTCDate();
 const days=Array.from({length:dayCount},(_,i)=>month+"-"+String(i+1).padStart(2,"0"));
 const dayMap=new Map();
 const pendingByDay=dailyPendingBalances(entries,bet4funPendingDays,month,bet4funBonusDays);
 const matching=confirmed(entries.filter(entry=>entry.date.startsWith(month)));
 for(const entry of matching){
  if(entry.monthOnly)continue;
  const item=dayMap.get(entry.date)||{net:0,count:0,entries:[]};
  item.net+=entry.amountCents;item.count++;item.entries.push(entry);
  dayMap.set(entry.date,item);
 }
 const available=day=>day<=today||dayMap.has(day)||Boolean(pendingByDay.get(day)?.bonusCount||pendingByDay.get(day)?.bonusOverlap);
 const last=days.filter(available).at(-1);
 const selected=chosenDailyDates.get(month)||(today.startsWith(month)?today:days.filter(day=>available(day)&&(dayMap.has(day)||pendingByDay.has(day))).at(-1)||last);
 const values=Array.from(dayMap.values(),x=>x.net);
 const limit=n=>{
  if(n<=0)return 0;
  const unit=Math.pow(10,Math.floor(Math.log10(n)));
  const rounded=[1,2,5,10].find(k=>k>=n/unit);
  return rounded*unit;
 };
 const ceiling=limit(Math.max(0,...values)), floor=limit(-Math.min(0,...values));
 const upper=ceiling||(!floor?100:0), lower=floor;
 const y=amount=>6+(upper-amount)/(upper+lower)*88;
 const zero=y(0);
 const ready=available;
 const net=dayMap.get(selected)?.net||0, count=dayMap.get(selected)?.count||0;
 $("daily-balance-month").textContent=formatMonth(month)+" · Ganancias y pérdidas confirmadas";
 const picker=$("daily-balance-picker"), slider=$("daily-balance-slider");
 const availableDays=days.filter(ready);
 const sliderEnd=last?Number(last.slice(-2)):1;
 slider.max=String(sliderEnd);
 slider.disabled=availableDays.length<2;
 $("daily-slider-end").textContent=last?String(sliderEnd):"—";
 function syncSlider(day){
  const value=day?Number(day.slice(-2)):1;
  slider.value=String(value);
  slider.style.setProperty("--day-progress",((sliderEnd>1?(value-1)/(sliderEnd-1)*100:0).toFixed(2))+"%");
  slider.setAttribute("aria-valuetext",day?formatDate(day):"Sin días disponibles");
  $("daily-slider-value").textContent=day?(day===today?"Hoy · ":"")+formatDate(day):"Sin días disponibles";
 }
 function updateReadout(day, amount, total){
  $("today-net-day").textContent=day?(day===today?"Ganado hoy · ":"")+formatDate(day):"Este mes aún no ha empezado";
  $("today-net-value").textContent=day?signedCurrency(amount):"—";
  $("today-net-value").classList.toggle("loss",amount<0);
  const heroValue=$("daily-hero-value"), heroDate=$("daily-hero-date");
  if(heroValue&&heroDate){
   heroDate.textContent=day?(day===today?"Hoy · ":"")+formatDate(day):"Este mes aún no ha empezado";
   heroValue.textContent=day?signedCurrency(amount):"—";
   heroValue.classList.toggle("loss",amount<0);
  }
  const pending=pendingByDay.get(day);
  const pendingNet=pending?.net||0;
  const potentialValue=$("daily-potential-value"), potentialNote=$("daily-potential-note");
  if(potentialValue&&potentialNote){
   potentialValue.textContent=day?signedCurrency(pendingNet):"—";
   potentialValue.classList.toggle("loss",Boolean(day)&&pendingNet<0);
   const notes=[];
   if(day&&(pending?.overlap||pending?.bonusOverlap))notes.push("Se usa el importe de apuestas anotado a mano para no duplicarlo con Bet4fun.");
   if(day&&pending?.bonusCount)notes.push("Incluye bonos registrados (fecha de alta): "+signedCurrency(pending.bonusCents)+".");
   if(day&&bet4funBonusSync==="error")notes.push("No se pudieron actualizar los bonos previstos.");
   if(day&&(bet4funSync==="idle"||bet4funSync==="loading"))notes.push("Comprobando Bet4fun…");
   if(day&&bet4funSync==="error")notes.push("No se pudo actualizar Bet4fun; el total puede estar incompleto.");
   potentialNote.textContent=notes.join(" ");
   potentialNote.hidden=!notes.length;
  }
  $("today-net-count").textContent=day?(total===0?"Sin movimientos confirmados":total===1?"1 movimiento confirmado":total+" movimientos confirmados"):"";
 }
 const plot=$("daily-balance-plot");
 plot.style.setProperty("--days",dayCount);
 // The line stops at the last available day; future days have no value.
 const points=days.flatMap((day,i)=>ready(day)?[[(i+.5)/dayCount*1000,y(dayMap.get(day)?.net||0)]]:[]);
 const path=points.map(([x,yy],i)=>`${i===0?"M":"L"} ${x.toFixed(2)} ${yy.toFixed(2)}`).join(" ");
 const area=points.length>1?`${path} L ${points.at(-1)[0].toFixed(2)} ${zero} L ${points[0][0].toFixed(2)} ${zero} Z`:"";
 const axisLabel=value=>new Intl.NumberFormat("es-ES",{style:"currency",currency:"EUR",minimumFractionDigits:0,maximumFractionDigits:2,notation:Math.abs(value)>=1000000?"compact":"standard"}).format(value/100);
 const ticks=[...(ceiling?[ceiling]:[]),0,...(floor?[-floor]:[])];
 const graphic=`<div class="g-line-surface" aria-hidden="true">${ticks.map(value=>`<span class="g-line-grid ${value===0?"g-zero-line":""}" style="top:${y(value)}%"><span>${axisLabel(value)}</span></span>`).join("")}<svg class="g-line-svg" viewBox="0 0 1000 100" preserveAspectRatio="none" focusable="false"><defs><clipPath id="daily-above-zero"><rect width="1000" height="${zero}"/></clipPath><clipPath id="daily-below-zero"><rect y="${zero}" width="1000" height="${100-zero}"/></clipPath></defs>${path?`<path class="g-line-fill is-gain" d="${area}" clip-path="url(#daily-above-zero)"/><path class="g-line-fill is-loss" d="${area}" clip-path="url(#daily-below-zero)"/><path class="g-line-path is-gain" d="${path}" clip-path="url(#daily-above-zero)"/><path class="g-line-path is-loss" d="${path}" clip-path="url(#daily-below-zero)"/>`:""}</svg></div>`;
 plot.innerHTML=graphic+days.map((day,i)=>{
  const stat=dayMap.get(day), amount=stat?.net||0, available=ready(day);
  const label=formatDate(day)+": "+(available?signedCurrency(amount):"día futuro");
  const tick=i===0||(i+1)%5===0||(i===dayCount-1&&dayCount%5>2);
  return `<button class="g-daily-bin ${available?(amount<0?"is-loss":amount>0?"is-gain":"is-flat"):"is-future"}" type="button" data-plot-day="${day}" title="${escapeHtml(label)}" aria-label="${escapeHtml(label)}" aria-pressed="${selected===day}" ${available?"":"disabled"}><span class="g-daily-line-hit" aria-hidden="true"><i class="g-daily-point ${stat?.count?"has-movement":""}" style="top:${y(amount)}%"></i></span><span class="g-daily-tick" aria-hidden="true">${tick?i+1:""}</span></button>`;
 }).join("");
 picker.innerHTML=availableDays.map(day=>`<option value="${day}">${escapeHtml(day===today?"Hoy ("+day.slice(-2)+")":day.slice(-2))}</option>`).join("");
 if(selected)picker.value=selected;
 picker.disabled=!last;
 const adjust=(day, scroll=true)=>{
  if(!day||!days.includes(day)||!ready(day))return;
  chosenDailyDates.set(month,day);
  picker.value=day;
  syncSlider(day);
  plot.querySelectorAll("[data-plot-day]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.plotDay===day)));
  updateReadout(day,dayMap.get(day)?.net||0,dayMap.get(day)?.count||0);
  renderDayBreakdown(day,dayMap.get(day)?.entries||[]);
  if(scroll)$("daily-breakdown").scrollIntoView({block:"nearest",behavior:"instant"});
 };
 picker.onchange=()=>adjust(picker.value);
 slider.oninput=()=>{
  const value=Number(slider.value);
  let day=days[value-1];
  // Future dates without a confirmed movement remain unselectable.
  if(!day||!ready(day)){
   const current=Number(picker.value.slice(-2))||1;
   day=value>=current?availableDays.find(d=>Number(d.slice(-2))>=value):availableDays.findLast(d=>Number(d.slice(-2))<=value);
  }
  if(day)adjust(day,false);
  else syncSlider(picker.value);
 };
 plot.onclick=e=>adjust(e.target.closest("[data-plot-day]")?.dataset.plotDay);
 syncSlider(selected);
 updateReadout(selected,net,count);
 renderDayBreakdown(selected,dayMap.get(selected)?.entries||[]);
 const leftovers=matching.filter(x=>x.monthOnly);
 const note=$("daily-balance-note");
 note.hidden=!leftovers.length;
 note.textContent=leftovers.length?"Incluido solo en el balance mensual, por no tener día exacto: "+signedCurrency(sum(leftovers))+".":"";
}
setInterval(()=>{
 if (!document.hidden && user && shownMadridDay!==madridDayFmt.format(new Date()))renderTodayNet();
},30000);
function render() {
 renderTodayNet();
  const thisMonth = entries.filter((entry) => entry.date.startsWith(selectedMonth));
  const total = sum(thisMonth);
  renderSalesAccounting();
  const previousMonth = offsetMonth(selectedMonth, -1);
  const previousTotal = sum(entries.filter((entry) => entry.date.startsWith(previousMonth)));
  $("month-label").textContent = formatMonth(selectedMonth);
  $("gain-today").textContent = " · Hoy: " + currency(sum(entries.filter(x=>!x.monthOnly&&x.date===localDate(new Date()))));
  $("total-value").textContent = currency(total);
  $("count-value").textContent = String(thisMonth.length);
  $("count-caption").textContent = thisMonth.length === 1 ? "movimiento este mes" : "movimientos este mes";
  $("average-value").textContent = currency(confirmed(thisMonth).length ? Math.round(total / confirmed(thisMonth).length) : 0);
  const chip = $("change-chip");
  chip.textContent = previousTotal > 0 ? `${total >= previousTotal ? "+" : ""}${Math.round((total - previousTotal) / previousTotal * 100)}%` : (total ? "NUEVO" : "—");
  chip.style.background = total >= previousTotal ? "var(--lime)" : "#ffb2a1";
  $("count-dots").innerHTML = Array.from({ length: Math.min(thisMonth.length, 14) }, () => "<i></i>").join("");
  $("pending-amount").textContent = thisMonth.some(x=>x.status==="pending") ? `Pendiente de confirmar: ${currency(thisMonth.filter(x=>x.status==="pending").reduce((n,x)=>n+x.amountCents,0))}` : ""; renderChart(); renderSources(confirmed(thisMonth)); renderRows(thisMonth); renderCategoryViews();
}

let trendWindowEnd = selectedMonth;
function trendMonthsFor(selection){
  if(selection>trendWindowEnd)trendWindowEnd=selection;
  else if(selection<offsetMonth(trendWindowEnd,-5))trendWindowEnd=offsetMonth(selection,5);
  return Array.from({length:6},(_,index)=>offsetMonth(trendWindowEnd,index-5));
}
function renderChart() {
  const months = trendMonthsFor(selectedMonth);
  const totals = months.map((month) => sum(entries.filter((entry) => entry.date.startsWith(month))));
  const max = Math.max(...totals.map(Math.abs), 100);
  $("chart").innerHTML = months.map((month, i) => {
    const height = totals[i] ? Math.max(7, Math.abs(totals[i]) / max * 100) : 3;
    const label = new Intl.DateTimeFormat("es-ES", { month: "short" }).format(new Date(`${month}-15T12:00:00`)).replace(".", "");
    return `<button type="button" class="bar-column ${month === selectedMonth ? "current" : ""}" data-month="${month}" aria-pressed="${month === selectedMonth}" aria-label="Ver ${escapeHtml(formatMonth(month))}: ${escapeHtml(currency(totals[i]))}"><div class="bar-track"><div class="bar ${month === selectedMonth ? "current" : ""} ${totals[i]<0?"g-negative":""}" style="height:${height}%"><span class="bar-value">${escapeHtml(currency(totals[i]))}</span></div></div><span class="bar-month">${escapeHtml(label)}</span></button>`;
  }).join("");
  document.querySelectorAll("[data-month]").forEach((bar) => bar.addEventListener("click", () => { selectedMonth = bar.dataset.month; void loadEntries().catch((error) => toast(error.message)); }));
  $("chart-total").textContent = currency(totals.reduce((sum, amount) => sum + amount, 0));
}

const sourcePercent=new Intl.NumberFormat("es-ES",{style:"percent",maximumFractionDigits:1});
function renderSourceShares(rows) {
  const net=new Map(sources.map(source=>[source,0]));
  for(const entry of confirmed(rows)){
    if(net.has(entry.source))net.set(entry.source,net.get(entry.source)+entry.amountCents);
  }
  const pools=[
    {label:"Ganancias netas por origen",kind:"gain",items:[...net].filter(([,n])=>n>0)},
    {label:"Pérdidas netas por origen",kind:"loss",items:[...net].filter(([,n])=>n<0)}
  ];
  return pools.filter(pool=>pool.items.length).map(({label,kind,items})=>{
    items.sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]));
    const total=items.reduce((sum,[,n])=>sum+Math.abs(n),0);
    let from=0;
    const slices=items.map(([source,amount],i)=>{
      const start=from;
      from=i===items.length-1?100:Math.min(100,from+Math.abs(amount)/total*100);
      return colors[source]+" "+start+"% "+from+"%";
    });
    const center=escapeHtml(signedCurrency(kind==="gain"?total:-total));
    const shortLabel=kind==="gain"?"Ganancias":"Pérdidas";
    return `<section class="g-share-group g-share-${kind}" aria-label="${label}"><div class="g-share-ring" style="--g-share-slices:${slices.join(",")}" aria-hidden="true"><div class="g-share-ring-center"><small>${shortLabel}</small><strong>${center}</strong></div></div><div class="g-share-legend"><h5>${label}</h5><ul class="g-share-list">${items.map(([source,amount])=>{
      const name=source==="Ventas"?"Ventas online":source;
      const percent=sourcePercent.format(Math.abs(amount)/total);
      return `<li class="g-share-row"><i aria-hidden="true" style="background:${colors[source]}"></i><span class="g-share-name">${escapeHtml(name)}<small class="g-share-amount">${escapeHtml(signedCurrency(amount))}</small></span><strong class="g-share-percent">${percent}</strong></li>`;
    }).join("")}</ul></div></section>`;
  }).join("");
}
function renderSources(rows) {
  const markup=renderSourceShares(rows);
  $("source-list").innerHTML=markup;
  if(markup){show("source-list");hide("source-empty");} else {hide("source-list");show("source-empty");}
}

function renderRows(rows) {
  const queryText = $("search").value.trim().toLocaleLowerCase("es-ES");
  const shown = rows.filter((entry) => (activeSource === "Todos" || entry.source === activeSource) && `${entry.title} ${entry.source} ${entry.note}`.toLocaleLowerCase("es-ES").includes(queryText));
  $("filter-pills").innerHTML = ["Todos", ...sources].map((source) => `<button type="button" class="filter-pill ${activeSource === source ? "selected" : ""}" data-quick-filter="${escapeHtml(source)}" aria-pressed="${activeSource === source}">${source === "Todos" ? "Todo" : escapeHtml(source)}</button>`).join("");
  document.querySelectorAll("[data-quick-filter]").forEach((button) => button.addEventListener("click", () => { activeSource = button.dataset.quickFilter; render(); $("filter-pills").querySelector("[aria-pressed=true]")?.focus({preventScroll:true}); }));
  $("records-subtitle").textContent = activeSource === "Todos" ? formatMonth(selectedMonth) : `${activeSource} · ${formatMonth(selectedMonth)}`;
  $("entries-body").innerHTML = shown.map((entry) => {
    const date=escapeHtml(entry.monthOnly?formatMonth(entry.date.slice(0,7)):formatDate(entry.date));
    const tone=savingsOnly(entry)||entry.status==="pending"?"neutral":entry.amountCents<0?"negative":"positive";
    return `<tr class="movement-row" role="row"><td class="movement-date" role="cell">${date}</td><td class="movement-meta" role="cell"><span class="origin-tag"><i style="background:${colors[entry.source] || colors.Otros}"></i>${escapeHtml(entry.source)}</span><span class="movement-mobile-date">${date}</span></td><td class="concept movement-concept" role="cell">${entry.promo?renderPromoBrand(entry.promo):escapeHtml(entry.title)}</td><td class="movement-note${entry.note?"":" no-note"}" role="cell">${escapeHtml(entry.note || "—")}</td><td class="amount-cell movement-amount ${tone}" role="cell"><span class="movement-value">${escapeHtml((entry.fromBet4fun?signedCurrency(entry.amountCents):currency(entry.amountCents)))}</span>${savingsOnly(entry)?' <small class="g-status">Ahorro</small>':entry.status==="pending"?' <small class="g-status">Pendiente</small>':""}</td><td class="movement-actions" role="cell">${entry.fromBet4funCost?'<a class="g-edit" href="/bet4fun/#gastos">Ver gastos</a>':entry.fromBet4fun?bet4funLink:entry.fromSale?'<span class="g-status">Del inventario</span>':editButtons(entry,false)}${entry.fromSale||entry.fromBet4fun?'':`<button class="delete-row" data-delete="${escapeHtml(entry.id)}" title="Borrar movimiento" aria-label="Borrar ${escapeHtml(entry.title)}">×</button>`}</td></tr>`;
  }).join("");
  $("entry-count").textContent = `${shown.length} ${shown.length === 1 ? "movimiento" : "movimientos"}`;
  $("table-total").textContent = currency(sum(shown));
  if (!rows.length) show("empty-state"); else hide("empty-state");
  if (rows.length && !shown.length) $("entries-body").innerHTML = `<tr class="movement-no-results" role="row"><td colspan="6" role="cell">No hay movimientos que coincidan con el filtro o la búsqueda.</td></tr>`;
  $("entries-body").querySelectorAll("[data-edit-entry]").forEach(button=>button.addEventListener("click",()=>openModal(button.dataset.editEntry)));
  document.querySelectorAll("[data-delete]").forEach((button) => button.addEventListener("click", () => void removeEntry(button.dataset.delete)));
}

async function loadEntries() { hydrate(); }
function cleanupDiscountPhoto(uid,id){
 if(id&&!state.entries.some(x=>x.discount?.photo===id)&&!state.sales.some(x=>x.photo===id))void removeSalePhoto(uid,id);
}
async function removeEntry(id) {
  if(busy||!user||!window.confirm("¿Borrar este movimiento?")) return;
  const uid=user.id, marker=epoch, photo=state.entries.find(x=>x.id===id)?.discount?.photo;
  busy=true;
  try {
   await update("entries",null,id);
   if(marker===epoch&&user?.id===uid){toast("Movimiento borrado.");cleanupDiscountPhoto(uid,photo);}
  } catch(e){if(marker===epoch)toast(e.message);}
  finally{busy=false;}
}

const salesMobile=window.matchMedia("(max-width:900px)");
salesMobile.addEventListener("change",()=>{if(user)renderSales();});
function renderSales() {
 const sold=salesItems.filter(x=>x.status==="sold"), available=salesItems.filter(x=>x.status==="active");
 const timed=saleDurations(sold);
 const stock=available.reduce((n,x)=>n+netCost(x),0),realized=sold.reduce((n,x)=>n+saleProfit(x),0),potential=available.reduce((n,x)=>n+(x.expectedCents?saleProfit(x):0),0);
 $("sales-capital").textContent=currency(stock);$("sales-realized").textContent=currency(realized);$("sales-potential").textContent=currency(potential);
 $("sales-realized").className="sales-result"+(realized<0?" loss":"");$("sales-potential").className="sales-result"+(potential<0?" loss":"");
 $("sales-days").textContent=averageDays(timed);
 const search=$("sales-search").value.trim().toLocaleLowerCase("es-ES");
 const filters=[["all","Todos",salesItems.length],["active","En venta",available.length],["sold","Vendidos",sold.length]];
 $("sales-filters").innerHTML=filters.map(([key,label,count])=>'<button type="button" class="filter-pill '+(activeSalesFilter===key?"selected":"")+'" data-sale-filter="'+key+'" aria-pressed="'+(activeSalesFilter===key)+'">'+label+'<span>'+count+'</span></button>').join("");
 document.querySelectorAll("[data-sale-filter]").forEach(b=>b.addEventListener("click",()=>{activeSalesFilter=b.dataset.saleFilter;renderSales();}));
 const ordersById=new Map((state.orders||[]).map(o=>[o.id,o]));
 const shown=salesItems.filter(x=>{
  if(activeSalesFilter!=="all"&&x.status!==activeSalesFilter)return false;
  const source=purchaseSourceFor(x,ordersById);
  return [x.title,x.category,x.note,source?.shop,source?.account].join(" ").toLocaleLowerCase("es-ES").includes(search);
 });
 $("sales-caption").textContent=activeSalesFilter==="all"?"Artículos en orden de registro, del primero al último.":shown.length+" "+(activeSalesFilter==="active"?"artículos en venta":"artículos vendidos")+".";
 const cards=salesMobile.matches, table=$("sales-body"), mobile=$("sales-cards");
 const opened=new Set(Array.from(mobile.querySelectorAll("details[open]"),el=>el.dataset.saleDetail));
 (cards?table:mobile).replaceChildren();
 (cards?mobile:table).innerHTML=shown.map(x=>{
  const done=x.status==="sold", profit=saleProfit(x), days=saleDuration(x), noDates=x.origin==="closet";
  const dates=noDates?"De mi armario":["Compra "+formatDate(x.purchaseDate),x.listedDate&&"Publicado "+formatDate(x.listedDate),done&&"Venta "+formatDate(x.saleDate)].filter(Boolean).join(" · ");
  const expenseInfo=[x.shippingCents&&"Envío "+currency(x.shippingCents),...extrasFor(x).map(e=>costLabel(e)+" "+currency(e.amount))].filter(Boolean).join(" · ");
  const cbMarkup=cashbackFor(x).map(cb=>{
   const logo=Object.hasOwn(cashbackNames,cb.platform)?'<img src="./cashback/'+cb.platform+'.png" alt="">':"";
   return '<small class="sale-cashback-tag">'+logo+escapeHtml(cashbackName(cb))+' · cashback '+currency(cb.amount)+'</small>';
  }).join("");
  const receipt=ordersById.get(x.orderId)?.receipt;
  const purchaseLabel=purchaseSourceText(purchaseSourceFor(x,ordersById));
  const duplicateButton='<button type="button" class="g-edit" data-duplicate-sale="'+escapeHtml(x.id)+'" aria-label="Duplicar '+escapeHtml(x.title)+'">Duplicar</button>';
  const receiptButton=receiptOk(receipt)?'<button type="button" class="g-edit" data-order-document="'+escapeHtml(x.orderId)+'">Descargar justificante</button>':"";
  const orderButton=x.version===3?'<button type="button" class="g-edit" data-edit-order="'+escapeHtml(x.orderId)+'">Editar pedido</button>':"";
  const thumb=photoIdOk(x.photo)?'<button type="button" class="sale-photo-trigger" data-view-sale="'+escapeHtml(x.id)+'" aria-label="Ampliar foto de '+escapeHtml(x.title)+'"><span class="sale-thumb-frame"><img class="sale-thumb" data-photo="'+x.photo+'" alt="" decoding="async" hidden><span class="sale-thumb-hint">Cargando foto…</span></span><span>Ver foto</span></button>':"";
  if(cards){
   const measured=done||x.expectedCents>0;
   const buyPrice=currency(x.purchaseCents);
   const closingPrice=done?currency(x.saleCents):measured?currency(x.expectedCents):"—";
   const gain=measured?currency(profit):"—";
   const balanceLabel=done?"Beneficio neto":"Beneficio estimado";
   const photo=thumb||'<span class="sale-card-no-photo" aria-hidden="true">Sin foto</span>';
   return `<article class="sale-card" aria-label="${escapeHtml(x.title)}">
    <div class="sale-card-heading">${photo}<div class="sale-card-summary">
      <strong class="sale-card-title">${escapeHtml(x.title)}</strong>
      <div class="sale-card-actions"><span class="sale-status ${x.status}">${done?"Vendido":"En venta"}</span>${editButtons(x,true)}</div>
    </div></div>
    <dl class="sale-card-amounts">
      <div><dt>Compra</dt><dd>${buyPrice}</dd></div>
      <div><dt>${done?"Vendido por":"Precio estimado"}</dt><dd>${closingPrice}</dd></div>
      <div class="sale-card-net${measured&&profit<0?" loss":""}"><dt>${balanceLabel}</dt><dd>${gain}</dd></div>
    </dl>
    <details data-sale-detail="${escapeHtml(x.id)}"${opened.has(x.id)?" open":""}>
      <summary>Ver detalles</summary>
      <div class="sale-card-detail">
       <p><b>Coste real:</b> ${currency(netCost(x))}${expenseInfo?" · "+escapeHtml(expenseInfo):""}</p>
       ${cbMarkup}
       <p>${escapeHtml(dates)}${days===null?"":" · "+days+" días hasta la venta"}</p>
       ${x.category?"<p><b>Categoría:</b> "+escapeHtml(x.category)+"</p>":""}
       ${purchaseLabel?"<p>"+escapeHtml(purchaseLabel)+"</p>":""}
       ${x.note?"<p><b>Nota:</b> "+escapeHtml(x.note)+"</p>":""}
       <div class="sale-card-detail-actions">${duplicateButton}${orderButton}${receiptButton}<button type="button" class="g-edit sale-card-delete" data-sale-delete="${escapeHtml(x.id)}" aria-label="Borrar ${escapeHtml(x.title)}">Borrar artículo</button></div>
      </div>
    </details>
   </article>`;
  }
  return '<tr><td class="sale-product"><div class="sale-product-cell">'+thumb+'<div><strong>'+escapeHtml(x.title)+'</strong>'+(x.category?'<small>'+escapeHtml(x.category)+'</small>':"")+'<small>'+escapeHtml(dates)+'</small>'+(purchaseLabel?'<small class="sale-purchase-label">'+escapeHtml(purchaseLabel)+'</small>':"")+(x.note?'<small>'+escapeHtml(x.note)+'</small>':"")+'</div></div></td>'+
    '<td><span class="sale-status '+x.status+'">'+(done?"Vendido":"En venta")+'</span></td>'+
    '<td>'+currency(x.purchaseCents)+'</td><td>'+(x.expectedCents?currency(x.expectedCents):"—")+'</td><td>'+(done?currency(x.saleCents):"—")+'</td>'+
    '<td class="sale-cost"><strong>'+currency(netCost(x))+'</strong>'+(expenseInfo?'<small>'+escapeHtml(expenseInfo)+'</small>':"")+
    cbMarkup+'</td>'+
    '<td class="sale-profit '+(profit<0&&(done||x.expectedCents)?"loss":"")+'">'+(done||x.expectedCents?currency(profit):"—")+'</td><td>'+(days===null?"—":days+' d')+'</td>'+
    '<td>'+editButtons(x,true)+duplicateButton+orderButton+receiptButton+'<button type="button" class="delete-row" data-sale-delete="'+escapeHtml(x.id)+'" aria-label="Borrar '+escapeHtml(x.title)+'">×</button></td></tr>';
 }).join("");
 watchSalePhotos();
 $("sales-count").textContent=shown.length+" "+(shown.length===1?"artículo":"artículos");
 $("sales-open-count").textContent=String(available.length);
 if(!shown.length){show("sales-empty");$("sales-empty").querySelector("b").textContent=salesItems.length?"No hay artículos con este filtro.":"Tu primer artículo, bien medido.";}
 else hide("sales-empty");
 document.querySelectorAll("[data-edit-sale]").forEach(b=>b.addEventListener("click",()=>openSaleModal(b.dataset.editSale)));
 document.querySelectorAll("[data-duplicate-sale]").forEach(b=>b.addEventListener("click",()=>openSaleModal(b.dataset.duplicateSale,true)));
 document.querySelectorAll("[data-edit-order]").forEach(b=>b.addEventListener("click",()=>openOrderModal(b.dataset.editOrder)));
 document.querySelectorAll("[data-sale-delete]").forEach(b=>b.addEventListener("click",()=>void removeSale(b.dataset.saleDelete)));
}

async function removeSale(id){
 const x=state.sales.find(item=>item.id===id), uid=user?.id;
 if(!x||!uid||busy||savingCloud)return;
 const receipt=x.orderId&&!state.sales.some(item=>item.id!==id&&item.orderId===x.orderId)
   ? (state.orders||[]).find(o=>o.id===x.orderId)?.receipt : null;
 if(!window.confirm("¿Borrar este artículo y, si está vendido, su importe del balance?"+(receipt?" Es el último artículo del pedido: también se borrará su justificante.":"")))return;
 try{
  if(receipt)await commit({...state,sales:state.sales.filter(item=>item.id!==id),orders:state.orders.map(o=>{
   if(o.id!==x.orderId)return o;
   const {receipt:removed,...rest}=o;return rest;
  })});
  else await update("sales",null,id);
  if(user?.id!==uid)return;
  toast("Artículo borrado.");
  if(x.photo&&!state.sales.some(item=>item.photo===x.photo))await removeSalePhoto(uid,x.photo);
  if(receipt)await removeOrderReceipt(uid,receipt);
 }
 catch(e){toast(e.message);}
}


const sectionViews={
 overview:{hash:"resumen",label:"Resumen"},
 promociones:{hash:"promociones",label:"Promociones",single:"promoción"},
 cashback:{hash:"cashback",label:"Cashback",single:"cashback"},
 sales:{hash:"ventas",label:"Ventas online"}
};
const categoryKeys=["promociones","cashback"];
let entryScope="", entryDiscount=false;
const viewFromHash=()=>Object.keys(sectionViews).find(key=>"#"+sectionViews[key].hash===location.hash)||"overview";

function setView(view,writeHash=false){
 if(!sectionViews[view])view="overview";
 const target=sectionViews[view];
 if(view==="overview"&&location.hash==="#surebets")history.replaceState(null,"",location.pathname+location.search+"#resumen");
 if(writeHash&&location.hash!=="#"+target.hash)history.pushState(null,"",location.pathname+location.search+"#"+target.hash);
 for(const key of Object.keys(sectionViews)){
  const on=key===view, tab=$("nav-"+key);
  $(key+"-view").classList.toggle("hidden",!on);
  tab.classList.toggle("active",on);
  if(on)tab.setAttribute("aria-current","page");else tab.removeAttribute("aria-current");
 }
 document.querySelector(".breadcrumb b").textContent=target.label;
 window.scrollTo({top:0,behavior:"instant"});
}

function expenseLabel(entry){
 const expense=entry.cashExpense;
 if(!expense)return "";
 const original=new Intl.NumberFormat("es-ES",{maximumFractionDigits:8}).format(expense.original)+" "+expense.unit;
 const euroLabel=currency(expense.euroCents);
 const fxLabel=expense.unit==="EUR"?"":expense.method==="manual"?" ("+euroLabel+", cargo real)":" (≈ "+euroLabel+")";
 return '<br><small class="cash-expense-detail">'+escapeHtml("Bruto: "+currency(entry.grossCents)+" · Gasto: "+(expense.unit==="EUR"?euroLabel:original+fxLabel))+'</small>';
}
function renderCategoryViews(){
 for(const key of categoryKeys){
  const cfg=sectionViews[key],rows=entries.filter(x=>x.source===cfg.label&&x.date.startsWith(selectedMonth));
  const settled=sum(rows),pending=rows.filter(x=>x.status==="pending").reduce((n,x)=>n+x.amountCents,0);
  $(key+"-month").textContent=formatMonth(selectedMonth);
  $(key+"-confirmed").textContent=currency(settled);
  $(key+"-confirmed").classList.toggle("loss",settled<0);
  $(key+"-pending").textContent=currency(pending);
  $(key+"-pending").classList.toggle("loss",pending<0);
  if(key==="promociones")$("promociones-savings").textContent=currency(rows.filter(savingsOnly).reduce((n,x)=>n+x.amountCents,0));
  $(key+"-empty").classList.toggle("hidden",rows.length>0);
  const tbody=$(key+"-rows");
  tbody.innerHTML=rows.map(x=>{
   const details='<td class="concept">'+(x.promo?renderPromoBrand(x.promo,true):x.source==="Cashback"?renderEntryCash(x):escapeHtml(x.title))+expenseLabel(x)+(x.discount?'<br><small>Precio original: '+escapeHtml(currency(x.discount.priceCents))+' · Tras descuento: '+escapeHtml(currency(x.discount.priceCents-x.amountCents))+'</small>'+(photoIdOk(x.discount.photo)?'<br><button type="button" class="g-edit g-discount-view-photo" data-view-discount-photo="'+escapeHtml(x.id)+'" aria-label="Ver foto de '+escapeHtml(x.title)+'">Ver foto</button>':""):"")+'</td><td>'+(savingsOnly(x)?'<span class="g-status">Ahorro</span>':x.status==="pending"?'<span class="g-status">Pendiente</span>':"Confirmado")+'</td>';
   const label=x.title;
   return '<tr><td>'+escapeHtml(formatDate(x.date))+'</td>'+details+'<td>'+escapeHtml(x.note||"—")+'</td><td class="amount-cell">'+escapeHtml(currency(x.amountCents))+'</td><td><button type="button" class="g-edit" data-edit-entry="'+escapeHtml(x.id)+'" aria-label="Editar '+escapeHtml(label)+'">Editar</button> <button type="button" class="delete-row" data-category-delete="'+escapeHtml(x.id)+'" aria-label="Borrar '+escapeHtml(label)+'">×</button></td></tr>';
  }).join("");
 }
}
// Bet4fun writes locally just before synchronising to the cloud. Never read or count its cache as a second source.
function scheduleBet4funRefresh(){
 if(!user)return;
 void refreshBet4fun(true);
 clearTimeout(bet4funStorageTimer);
 bet4funStorageTimer=setTimeout(()=>{if(user&&!document.hidden)void refreshBet4fun(true);},2000);
}
document.addEventListener("visibilitychange",()=>{if(!document.hidden)scheduleBet4funRefresh();});
window.addEventListener("storage",event=>{if(user&&(event.key==="bet4fun-bets:"+user.id||event.key==="bet4fun-expected-bonuses-updated:"+user.id))scheduleBet4funRefresh();});
window.addEventListener("focus",()=>{if(user&&Date.now()-bet4funLastLoad>=1000)scheduleBet4funRefresh();});
setInterval(()=>{if(user&&!document.hidden&&viewFromHash()==="overview"&&bet4funSync!=="loading")void refreshBet4fun();},15000);

$("sale-photo-input").addEventListener("change",()=>{
 const f=$("sale-photo-input"), file=f.files?.[0];
 if(!file)return;
 if(!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size>15000000){
  $("sale-form-error").textContent="Elige una imagen JPG, PNG o WebP de hasta 15 MB.";show("sale-form-error");f.value="";return;
 }
 hide("sale-form-error");photoRemoved=false;setDraftPhoto(file);
});
$("sale-photo-clear").addEventListener("click",()=>{photoRemoved=true;resetSalePhoto();$("sale-photo-input").value="";});
$("sale-expense-add").addEventListener("click",()=>{addExpense();expenseRows().at(-1)?.querySelector("select").focus();});
$("sale-form").addEventListener("input", updateSalePreview);
$("sale-form").addEventListener("change",()=>{syncSaleForm();updateSalePreview();});
$("sale-form").addEventListener("submit",async event=>{
 event.preventDefault();
 if(busy||!user||!client)return;
 const uid=user.id,generation=epoch,oldPhoto=saleEdit?.photo||null, file=draftPhoto, f=saleFields();
 const title=f.title.value.trim(),origin=f.origin.value,status=f.status.value,sold=status==="sold",dated=origin==="resale";
 const item={
  version:2,id:saleEdit?.id||crypto.randomUUID(),title,origin,status,category:f.category.value.trim(),note:f.note.value.trim(),
  ...(dated&&saleEdit?.version!==3?readPurchaseSource(f):{}),
  purchaseCents:fieldMoney(f.purchase),shippingCents:fieldMoney(f.shipping),promotionCents:0,
  expectedCents:sold?(saleEdit?.expectedCents||0):fieldMoney(f.expected),saleCents:sold?fieldMoney(f.salePrice):0,
  purchaseDate:dated?f.purchaseDate.value:"",listedDate:dated?f.listedDate.value:"",saleDate:dated&&sold?f.saleDate.value:"",
  expenses:expenseRows().map(r=>{const type=r.querySelector("[data-cost-type]").value;return {type,label:type==="other"?r.querySelector("[data-cost-label]").value.trim():"",amount:fieldMoney(r.querySelector("[data-cost-amount]"))};}),
  cashback:f.hasCashback.checked?{platform:f.platform.value,label:f.platform.value==="other"?f.platformOther.value.trim():"",amount:fieldMoney(f.cashbackAmount)}:null,
  photo:photoRemoved?null:oldPhoto||(photoIdOk(saleCopy?.photo)?saleCopy.photo:null),
  accountDate:!dated&&sold?(saleEdit?.status==="sold"?(saleEdit.accountDate||saleEdit.saleDate||""):localDate(new Date())):""
 };
 if(saleEdit?.version===3)Object.assign(item,{version:3,orderId:saleEdit.orderId,orderSlot:saleEdit.orderSlot,origin:"resale",purchaseDate:saleEdit.purchaseDate,purchaseCents:saleEdit.purchaseCents,shippingCents:saleEdit.shippingCents,cashback:null,cashbackShares:saleEdit.cashbackShares});
 const error=(message)=>{$("sale-form-error").textContent=message;show("sale-form-error");};
 if(dated&&item.listedDate&&item.listedDate<item.purchaseDate){error("La publicación no puede ser anterior a la compra.");return;}
 if(dated&&sold&&item.saleDate<durationStart(item)){error("La venta no puede ser anterior a la publicación o a la compra.");return;}
 if(!saleOk(item)){error("Revisa el tipo de producto, los importes y los datos obligatorios.");return;}
 busy=true;hide("sale-form-error");$("sale-save").disabled=true;$("sale-save").textContent="Guardando…";
 try{
  if(file){
   const blob=await compressSalePhoto(file);
   if(generation!==epoch||user?.id!==uid)return;
   const photo=crypto.randomUUID();
   const {error: uploadError}=await client.storage.from(bucket).upload(photoPath(uid,photo),blob,{contentType:"image/jpeg",upsert:false,cacheControl:"300"});
   if(uploadError)throw Error("No se pudo guardar la foto. Revisa la conexión e inténtalo otra vez.");
   item.photo=photo;
  }
  if(generation!==epoch||user?.id!==uid)return;
  await update("sales",item,item.id);
  if(generation!==epoch||user?.id!==uid)return;
  const duplicated=Boolean(saleCopy);
  if(duplicated&&activeSalesFilter==="sold"){activeSalesFilter="all";renderSales();}
  closeSaleModal(true);toast(duplicated?"Copia guardada como artículo nuevo.":"Artículo guardado.");
  if(oldPhoto&&item.photo!==oldPhoto&&!state.sales.some(x=>x.photo===oldPhoto))void removeSalePhoto(uid,oldPhoto);
 }catch(e){if(generation===epoch)error(e.message||"No se pudo guardar.");}
 finally{busy=false;$("sale-save").disabled=false;$("sale-save").innerHTML='Guardar artículo <span>✳</span>';}
});


document.querySelectorAll("[data-g-view]").forEach(link=>link.addEventListener("click",event=>{
 if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
 event.preventDefault();setView(link.dataset.gView,true);if(link.dataset.gView==="overview")void refreshBet4fun(true);
}));
window.addEventListener("hashchange",()=>{if(user)setView(viewFromHash());});
document.querySelectorAll("[data-g-month]").forEach(button=>button.addEventListener("click",()=>{
 selectedMonth=offsetMonth(selectedMonth,Number(button.dataset.gMonth));render();
}));
for(const key of categoryKeys){
 $(key+"-add").addEventListener("click",()=>openModal(null,key));
 $(key+"-rows").addEventListener("click",event=>{
  const edit=event.target.closest("[data-edit-entry]");
  const remove=event.target.closest("[data-category-delete]");
  const photo=event.target.closest("[data-view-discount-photo]");
  if(edit)openModal(edit.dataset.editEntry,key);
  if(photo)void openDiscountPhoto(photo.dataset.viewDiscountPhoto);
  if(remove)void removeEntry(remove.dataset.categoryDelete);
 });
}
$("sale-add").addEventListener("click", openSaleModal);
$("sales-empty-add").addEventListener("click", openSaleModal);
$("sale-close").addEventListener("click", closeSaleModal);
$("sale-cancel").addEventListener("click", closeSaleModal);
$("sale-close-bg").addEventListener("click", closeSaleModal);
$("sales-search").addEventListener("input", () => renderSales());

$("month-prev").addEventListener("click", () => { selectedMonth = offsetMonth(selectedMonth, -1); void loadEntries().catch((e) => toast(e.message)); });
$("month-next").addEventListener("click", () => { selectedMonth = offsetMonth(selectedMonth, 1); void loadEntries().catch((e) => toast(e.message)); });
$("search").addEventListener("input", () => render());
$("export").addEventListener("click", () => {
  const rows = entries.filter((entry) => entry.date.startsWith(selectedMonth));
  if (!rows.length) return toast("No hay movimientos para exportar.");
  const content = "\uFEFF" + [["Fecha", "Origen", "Concepto", "Ganancia (€)", "Ahorro (€)", "Nota", "Estado"], ...rows.map((item) => [item.date, item.source, item.title, savingsOnly(item)?"":(item.amountCents / 100).toFixed(2).replace(".", ","), savingsOnly(item)?(item.amountCents / 100).toFixed(2).replace(".", ","):"", item.note || "",savingsOnly(item)?"Ahorro":item.status==="pending"?"Pendiente":"Confirmado"])].map((row) => row.map((cell) => `"${(typeof cell==="string"&&/^[=+@\t\r]|^-(?!\d)/.test(cell.trimStart())?"'"+cell:String(cell)).replaceAll('"', '""')}"`).join(";")).join("\n");
  const url = URL.createObjectURL(new Blob([content], { type: "text/csv;charset=utf-8" })); const link = document.createElement("a"); link.href = url; link.download = `rentavio-ganancias-${selectedMonth}.csv`; link.click(); URL.revokeObjectURL(url);
});

let promoCatalog=[],promoCatalogState="idle",promoSelection;
const promoAssetOk=x=>typeof x==="string"&&x.length<=160&&(/^\/assets\/[a-z0-9_/-]+\.(png|jpe?g|svg|webp|gif|avif)$/i).test(x);
const promoMetaOk=x=>x&&textField(x.name,100)&&typeof x.campaign==="string"&&x.campaign.length<=100&&(x.logo===""||promoAssetOk(x.logo));
function renderPromoBrand(p,withCampaign=false){
 const initials=p.name.trim().slice(0,2).toLocaleUpperCase("es-ES");
 const img=promoAssetOk(p.logo)?'<img alt="" src="'+escapeHtml(p.logo)+'" decoding="async">':"";
 return '<span class="entry-promo-brand"><span class="entry-promo-logo" aria-hidden="true">'+escapeHtml(initials)+img+'</span><span><strong>'+escapeHtml(p.name)+'</strong>'+(withCampaign&&p.campaign?'<small>'+escapeHtml(p.campaign)+'</small>':"")+'</span></span>';
}
function readPromoCards(html){
 const template=document.createElement("template");template.innerHTML=html;
 const seen=new Set(), data=[];
 for(const card of template.content.querySelectorAll("article.promo")){
  const name=card.querySelector(".promo-title h3")?.textContent?.trim()||"";
  const campaign=card.querySelector(".promo-context")?.textContent?.trim().slice(0,100)||"";
  const raw=card.querySelector(".promo-logo")?.getAttribute("src")||"";
  const path=raw.startsWith("assets/")?"/"+raw:raw;
  const item={name,campaign,logo:promoAssetOk(path)?path:""};
  const key=name.toLocaleLowerCase("es-ES")+"|"+campaign;
  if(!promoMetaOk(item)||seen.has(key))continue;
  seen.add(key);data.push(item);
 }
 return data.sort((a,b)=>a.name.localeCompare(b.name,"es"));
}
function paintPromoOptions(){
 const search=$("entry-promo-search").value.trim().toLocaleLowerCase("es-ES");
 let shown=0;const same=(a,b)=>a?.name===b.name&&a?.campaign===b.campaign;
 const options=promoCatalog.map((item,index)=>{
  if(search&&!((item.name+" "+item.campaign).toLocaleLowerCase("es-ES").includes(search)))return "";
  shown++;
  return '<button type="button" class="entry-promo-option" aria-pressed="'+same(promoSelection,item)+'" data-promo-option="'+index+'">'+renderPromoBrand(item,true)+'</button>';
 }).join("");
 $("entry-promo-options").innerHTML=options+'<button type="button" class="entry-promo-option" aria-pressed="'+(promoSelection===null)+'" data-promo-option="manual"><strong>Otra promoción</strong></button>';
 $("entry-promo-status").textContent=promoCatalogState==="loading"?"Cargando catálogo…":promoCatalogState==="error"?"No se pudo cargar el catálogo. Puedes usar «Otra promoción».":!shown&&search?"No hay coincidencias.":"";
}
function paintPromoSelection(){
 $("entry-promo-selection").innerHTML=promoSelection?renderPromoBrand(promoSelection,true):promoSelection===null?"Otra promoción":"Elegir promoción";
}
async function ensurePromoCatalog(){
 if(promoCatalogState==="loading"||promoCatalogState==="ready")return;
 promoCatalogState="loading";paintPromoOptions();
 try{
  const response=await fetch("/promociones.html",{credentials:"omit",cache:"no-cache"});
  if(!response.ok)throw Error("Catálogo no disponible");
  promoCatalog=readPromoCards(await response.text());
  if(!promoCatalog.length)throw Error("Catálogo vacío");
  promoCatalogState="ready";
 }catch{promoCatalogState="error";}
 paintPromoOptions();
}
$("entry-promo-picker").addEventListener("toggle",()=>{
 if($("entry-promo-picker").open)void ensurePromoCatalog();
});
$("entry-promo-search").addEventListener("input",paintPromoOptions);
$("entry-promo-options").addEventListener("click",event=>{
 const choice=event.target.closest("[data-promo-option]");if(!choice)return;
 const key=choice.dataset.promoOption, selected=key==="manual"?null:promoCatalog[Number(key)];
 if(selected===undefined)return;
 promoSelection=selected;paintPromoSelection();paintPromoOptions();syncEntryFields();
 $("entry-promo-picker").open=false;
 if(selected===null)$("entry-form").elements.title.focus();else $("entry-promo-selection").focus();
});
document.addEventListener("error",event=>{
 if(event.target.matches?.(".entry-promo-logo img"))event.target.hidden=true;
},true);

const cashFxApi = "https://api.frankfurter.dev/v2/rate/";
const cashFxCache = new Map();
let cashFxTimer, cashFxVersion=0, cashFxSaved=null;
const cashExpenseFields = document.createElement("section");
cashExpenseFields.id="entry-cash-expense";
cashExpenseFields.hidden=true;
cashExpenseFields.innerHTML=`<label class="cash-expense-toggle"><input type="checkbox" name="hasCashExpense"> Añadir gasto</label>
 <fieldset class="cash-expense-fields" hidden disabled><div class="cash-expense-grid">
 <label>Importe del gasto<input type="number" step="any" min="0.00000001" max="100000000" name="cashExpenseAmount" inputmode="decimal" placeholder="Ej. 1"></label>
 <label>Moneda<select name="cashExpensePicker"><option value="EUR">Euro (EUR)</option><option value="USD">Dólar estadounidense (USD)</option><option value="GBP">Libra esterlina (GBP)</option><option value="CHF">Franco suizo (CHF)</option><option value="CAD">Dólar canadiense (CAD)</option><option value="AUD">Dólar australiano (AUD)</option><option value="JPY">Yen (JPY)</option><option value="MXN">Peso mexicano (MXN)</option><option value="other">Otra moneda</option></select></label></div>
 <label class="cash-expense-other" hidden>Código de moneda<input type="text" name="cashExpenseUnit" minlength="3" maxlength="3" pattern="[A-Za-z]{3}" autocapitalize="characters" spellcheck="false" placeholder="Ej. BRL" title="Código de tres letras, por ejemplo BRL"></label>
 <div class="cash-expense-fx" hidden><label>Fecha del gasto (opcional)<input type="date" name="cashExpenseDate"></label>
 <details><summary>Usar el importe real cargado en euros</summary><label>Importe en euros<input type="number" name="cashExpenseReal" min="0.01" step="0.01" max="10000000" inputmode="decimal" placeholder="Solo si conoces el cargo exacto"></label></details></div>
 <div id="cash-expense-preview" role="status" aria-live="polite"></div></fieldset>`;
$("entry-amount-field").after(cashExpenseFields);
const cashDeferred = document.createElement("style");
cashDeferred.textContent=`#entry-cash-expense [hidden],#entry-cash-expense[hidden]{display:none!important}
 #entry-cash-expense{padding:10px 12px;border:1px solid #dcd9ce;border-radius:8px;background:#f8f6ef;margin:3px 0}
 #entry-cash-expense .cash-expense-toggle{display:flex;align-items:center;gap:8px;cursor:pointer;font-weight:650}
 #entry-cash-expense .cash-expense-toggle input{width:auto;margin:0;accent-color:#386354}
 .cash-expense-fields{border:0;margin:0;padding:8px 0 0;min-width:0}
 .cash-expense-grid{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:10px}
 .cash-expense-fields label{min-width:0}.cash-expense-fields :is(input,select){width:100%;min-width:0}.cash-expense-other{margin-top:8px}
 .cash-expense-fx{display:grid;gap:8px;margin-top:8px}.cash-expense-fx summary{cursor:pointer;color:#39594a;font-size:.86rem}
 .cash-expense-fx details[open] label{margin-top:5px}
 #cash-expense-preview{color:#315d49;font-weight:650;font-size:.86rem;margin-top:8px}
 .cash-expense-detail{color:#52605a;white-space:normal}`;
document.head.append(cashDeferred);
$("cashback-confirmed").closest("article").querySelector("small").textContent="neto tras gastos este mes";
$("cashback-pending").closest("article").querySelector("small").textContent="neto previsto tras gastos";

const selectedCashUnit = f => f.cashExpensePicker.value==="other"?f.cashExpenseUnit.value.trim().toUpperCase():f.cashExpensePicker.value;
function readCashExpense(f, fallbackDate){
 const unit=selectedCashUnit(f);
 const original=f.cashExpenseAmount.valueAsNumber, date=unit==="EUR"?fallbackDate:f.cashExpenseDate.value||fallbackDate;
 const manual=unit!=="EUR"&&f.cashExpenseReal.value!==""?Math.round(f.cashExpenseReal.valueAsNumber*100):null;
 if(!currencyCodeOk(unit)||!Number.isFinite(original)||original<=0||original>1e8||!validDate(date)||
   (manual!==null&&(!cents(manual)||manual<=0)))return null;
 return {unit,original,date,manual};
}
async function convertCashExpense({unit,original,date,manual}, saved){
 if(unit==="EUR")return {unit,original,date,euroCents:Math.round(original*100),method:"eur"};
 if(manual!==null)return {unit,original,date,euroCents:manual,method:"manual"};
 if(date>localDate(new Date()))throw Error("La fecha del gasto no puede ser futura para consultar el cambio.");
 const key=unit+":"+date;
 let row;
 if(saved?.method==="frankfurter"&&saved.unit===unit&&saved.date===date){
  row={rate:saved.rate,date:saved.rateDate};
 }else{
  if(!cashFxCache.has(key)){
   const pending=(async()=>{
    const response=await fetch(cashFxApi+unit+"/EUR?date="+date,{credentials:"omit",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(8000)});
    if(!response.ok)throw Error("No hay tipo de cambio disponible.");
    const q=await response.json();
    if(q.base!==unit||q.quote!=="EUR"||!validDate(q.date)||q.date>date||!Number.isFinite(q.rate)||q.rate<=0)throw Error("Tipo de cambio sin verificar.");
    return q;
   })().catch(error=>{cashFxCache.delete(key);throw error;});
   cashFxCache.set(key,pending);
  }
  try{row=await cashFxCache.get(key);}catch{throw Error("No he podido convertir "+unit+". Indica el importe real en euros o inténtalo de nuevo.");}
 }
 return {unit,original,date,euroCents:Math.round(original*row.rate*100),rateDate:row.date,rate:row.rate,method:"frankfurter"};
}
function syncCashExpense(source){
 const f=$("entry-form").elements, cash=source==="Cashback", enabled=cash&&f.hasCashExpense.checked;
 const pane=cashExpenseFields.querySelector("fieldset");
 cashExpenseFields.hidden=!cash;
 f.hasCashExpense.disabled=!cash;
 pane.hidden=pane.disabled=!enabled;
 f.cashExpenseUnit.required=f.cashExpenseAmount.required=enabled;
 const other=f.cashExpensePicker.value==="other";
 pane.querySelector(".cash-expense-other").hidden=!other;
 f.cashExpenseUnit.disabled=!enabled||!other;
 f.cashExpenseUnit.required=enabled&&other;
 const fx=selectedCashUnit(f)!=="EUR";
 pane.querySelector(".cash-expense-fx").hidden=!fx;
 f.cashExpenseDate.disabled=f.cashExpenseReal.disabled=!enabled||!fx;
 f.cashExpenseDate.max=localDate(new Date());
 clearTimeout(cashFxTimer);
 const stamp=++cashFxVersion;
 const preview=$("cash-expense-preview");
 preview.textContent="";
 if(!enabled)return;
 const draft=readCashExpense(f,f.date.value);
 if(!draft)return;
 const gross=Math.round(f.amount.valueAsNumber*100);
 cashFxTimer=setTimeout(async()=>{
  if(draft.unit!=="EUR"&&draft.manual===null)preview.textContent="Consultando el cambio…";
  try{
   const expense=await convertCashExpense(draft,cashFxSaved);
   if(stamp!==cashFxVersion)return;
   if(!validCashExpense(expense))throw Error("Revisa el importe del gasto.");
   preview.replaceChildren(document.createTextNode("Gasto: "+(expense.method==="frankfurter"?"≈ ":"")+currency(expense.euroCents)+(Number.isFinite(gross)?" · Cashback neto: "+currency(gross-expense.euroCents):"")));
   if(expense.rateDate){
    const sourceLink=document.createElement("a");
    sourceLink.href="https://frankfurter.dev/"; sourceLink.target="_blank"; sourceLink.rel="noopener noreferrer"; sourceLink.textContent="Frankfurter";
    const line=document.createElement("small");line.style.display="block";line.append("Cambio de referencia del "+formatDate(expense.rateDate)+" · ",sourceLink);
    preview.append(line);
   }
  }catch(e){if(stamp===cashFxVersion)preview.textContent=e.message;}
 },250);
}
$("entry-form").addEventListener("input",event=>{
 if(["hasCashExpense","cashExpenseAmount","cashExpenseUnit","cashExpensePicker","cashExpenseDate","cashExpenseReal","date","amount"].includes(event.target.name)){
  syncCashExpense(entryScope||$("entry-form").elements.source.value);
 }
});
function syncEntryFields(){
 const f=$("entry-form").elements;
 const source=entryScope||f.source.value, compact=source==="Surebets", promo=source==="Promociones"&&!entryDiscount, manual=!compact&&(!promo||promoSelection===null);
  const fields=$("entry-discount-fields");
  fields.hidden=fields.disabled=!entryDiscount;
  $("entry-amount-field").hidden=f.amount.disabled=entryDiscount;
  $("save-entry").innerHTML=entryDiscount?'Guardar descuento <span>✳</span>':'Guardar ganancia <span>✳</span>';
  syncDiscountPreview();
 $("entry-status-field").hidden=compact||entryDiscount;
 $("entry-promo-field").hidden=!promo;
 const cash=source==="Cashback", platform=String(f.cashProvider.value||"");
 const cashFields=$("entry-cashback-fields"), cashOther=$("entry-cashback-other");
 cashFields.hidden=cashFields.disabled=!cash;
 cashOther.hidden=f.cashProviderOther.disabled=!(cash&&platform==="other");
 f.cashProviderOther.required=cash&&platform==="other";
 for(const radio of f.cashProvider)radio.required=cash&&entryEdit?.source!=="Cashback";
 const amountLabel=$("entry-amount-field");
 amountLabel.firstChild.textContent=cash?"Cashback bruto ":"Resultado neto ";
 amountLabel.querySelector(".label-muted").textContent=cash?"en euros, antes de restar gastos":"en euros, admite pérdidas";
 syncCashExpense(source);
 $("entry-title-field").hidden=!manual;
 $("entry-title-label").textContent=entryDiscount?"Tienda y producto":source==="Cashback"?"Compra o concepto (opcional)":"Concepto";
 f.title.placeholder=entryDiscount?"Ej. Amazon · Mochila":source==="Cashback"?"Ej. Sports Direct":"Ej. Surebet fútbol, venta de zapatillas…";
 f.title.required=manual&&(!cash||!platform);
 f.title.disabled=!manual;f.status.disabled=compact||entryDiscount;
 return source;
}
$("entry-form").elements.source.addEventListener("change",syncEntryFields);
$("entry-cashback-fields").addEventListener("change",e=>{if(e.target.name==="cashProvider")syncEntryFields();});
function discountAmounts(f){
  const price=Math.round(f.listPrice.valueAsNumber*100), discount=Math.round(f.discountAmount.valueAsNumber*100);
  return cents(price)&&cents(discount)&&price>0&&discount>0&&discount<=price?{price,discount}:null;
}
function syncDiscountPreview(){
  if(!entryDiscount)return;
  const f=$("entry-form").elements, a=discountAmounts(f);
  $("entry-discount-preview").textContent=a?"Coste tras descuento: "+currency(a.price-a.discount)+" · Descuento: "+currency(a.discount)
    :f.listPrice.valueAsNumber>0&&f.discountAmount.valueAsNumber>f.listPrice.valueAsNumber
      ?"El descuento no puede superar el precio original.":"Introduce los dos importes para calcular el coste.";
}
$("entry-form").addEventListener("input",e=>{if(["listPrice","discountAmount"].includes(e.target.name))syncDiscountPreview();});
$("promociones-discount-add").addEventListener("click",()=>openModal(null,"promociones",true));
let discountDraftFile=null, discountDraftUrl="", discountPhotoRemoved=false, discountPreviewToken=0;
function resetDiscountPhoto(){
 discountPreviewToken++;
 if(discountDraftUrl)URL.revokeObjectURL(discountDraftUrl);
 discountDraftUrl="";discountDraftFile=null;discountPhotoRemoved=false;
 $("entry-discount-photo").value="";
 const img=$("entry-discount-photo-preview");
 img.hidden=true;img.removeAttribute("src");
 $("entry-discount-photo-clear").hidden=true;
 $("entry-discount-photo-status").textContent="";
}
function showSavedDiscountPhoto(id){
 if(!photoIdOk(id))return;
 const token=discountPreviewToken;
 $("entry-discount-photo-clear").hidden=false;
 $("entry-discount-photo-status").textContent="Foto guardada.";
 void getPhotoURL(id).then(url=>{
  if(url&&token===discountPreviewToken){
   const img=$("entry-discount-photo-preview");img.src=url;img.hidden=false;
  }
 });
}
$("entry-discount-photo").addEventListener("change",event=>{
 const input=event.currentTarget,file=input.files?.[0];
 if(!file)return;
 if(!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size>15000000){
  $("entry-discount-photo-status").textContent="Elige una imagen JPG, PNG o WebP de hasta 15 MB.";
  input.value="";return;
 }
 resetDiscountPhoto();
 discountDraftFile=file;discountDraftUrl=URL.createObjectURL(file);
 const img=$("entry-discount-photo-preview");img.src=discountDraftUrl;img.hidden=false;
 $("entry-discount-photo-clear").hidden=false;
 $("entry-discount-photo-status").textContent="Foto lista para guardar.";
});
$("entry-discount-photo-clear").addEventListener("click",()=>{
 resetDiscountPhoto();discountPhotoRemoved=true;
 $("entry-discount-photo-status").textContent="Sin foto.";
});
function openModal(id=null,section="",discount=false){
 if(busy)return;
 const form=$("entry-form");form.reset();resetDiscountPhoto();entryEdit=typeof id==="string"?state.entries.find(x=>x.id===id)||null:null;
 cashFxSaved=entryEdit?.cashExpense||null;
 const cashDetails=cashExpenseFields.querySelector("details");
 cashDetails.open=cashFxSaved?.method==="manual";
 if(cashFxSaved){
  const f=form.elements;
  f.hasCashExpense.checked=true;
  f.cashExpenseAmount.value=cashFxSaved.original;
  const known=[...f.cashExpensePicker.options].some(o=>o.value===cashFxSaved.unit);
  f.cashExpensePicker.value=known?cashFxSaved.unit:"other";
  if(!known)f.cashExpenseUnit.value=cashFxSaved.unit;
  if(cashFxSaved.unit!=="EUR")f.cashExpenseDate.value=cashFxSaved.date;
  if(cashFxSaved.method==="manual")f.cashExpenseReal.value=cashFxSaved.euroCents/100;
 }
 const cfg=categoryKeys.includes(section)?sectionViews[section]:null;
 entryDiscount=discount||Boolean(entryEdit?.discount);
  entryScope=entryDiscount?"Promociones":cfg?.label||"";
 promoSelection=entryEdit?.source==="Promociones"?(entryEdit.promo||null):undefined;
 $("entry-promo-picker").open=false;$("entry-promo-search").value="";paintPromoSelection();paintPromoOptions();
 $("entry-source-field").hidden=Boolean(cfg)||entryDiscount;
 form.elements.date.value=entryEdit?.date||(selectedMonth===monthKey(new Date())?localDate(new Date()):selectedMonth+"-01");
 if(entryEdit){
  for(const key of ["source","title","note","status"])form.elements[key].value=entryEdit[key];
  form.elements.amount.value=entryEdit.amountCents/100;
  const provider=entryCashProviderFor(entryEdit);
  if(provider){form.elements.cashProvider.value=provider.platform;form.elements.cashProviderOther.value=provider.label;}
   if(entryEdit.discount){
     form.elements.listPrice.value=entryEdit.discount.priceCents/100;
     form.elements.discountAmount.value=entryEdit.amountCents/100;
     form.elements.discountCash.checked=entryEdit.discount.cash;
     showSavedDiscountPhoto(entryEdit.discount.photo);
   }
 }else if(entryScope||sources.includes(activeSource))form.elements.source.value=entryScope||activeSource;
 $("modal-title").textContent=entryDiscount?(entryEdit?"Editar descuento":"Anotar descuento"):cfg?(entryEdit?"Editar ":"Anotar ")+cfg.single:entryEdit?"Editar movimiento":"Anotar movimiento";
 const source=syncEntryFields();hide("form-error");show("modal");
 (entryDiscount?form.elements.title:source==="Surebets"?form.elements.amount:source==="Promociones"?$("entry-promo-selection"):source==="Cashback"?($("entry-cashback-fields").querySelector("input:checked")||form.elements.cashProvider[0]):form.elements.title).focus();
}
function closeModal(force=false) { if(busy&&force!==true)return; hide("modal");resetDiscountPhoto();clearTimeout(cashFxTimer);cashFxVersion++; }
$("modal-close").addEventListener("click", closeModal); $("cancel-entry").addEventListener("click", closeModal); $("modal-close-bg").addEventListener("click", closeModal);
document.addEventListener("keydown", (event) => { if (event.key === "Escape") { closeModal(); closeSaleModal(); } });
$("entry-form").addEventListener("submit", async (event) => {
  event.preventDefault(); if (busy) return;
  const element=event.currentTarget; const form=new FormData(element);
   const amounts=entryDiscount?discountAmounts(element.elements):null;
   if(entryDiscount&&!amounts){$("form-error").textContent="Revisa el precio y el descuento. El descuento debe ser positivo y no superar el precio.";show("form-error");return;}
   const amountCents=amounts?amounts.discount:Math.round(Number(form.get("amount"))*100);
  const date = String(form.get("date")); const source=entryScope||String(form.get("source")); const compact=source==="Surebets";
  const isPromo=source==="Promociones"&&!entryDiscount;
  if(isPromo&&promoSelection===undefined){$("form-error").textContent="Elige una promoción del catálogo u «Otra promoción».";show("form-error");$("entry-promo-selection").focus();return;}
  const promo=isPromo&&promoSelection?promoSelection:null;
  const platform=source==="Cashback"?String(form.get("cashProvider")||""):"";
  const cashProvider=platform?{platform,label:platform==="other"?String(form.get("cashProviderOther")||"").trim():""}:null;
  if(cashProvider&&!entryCashProviderOk(cashProvider)){$("form-error").textContent="Revisa el nombre de la plataforma.";show("form-error");return;}
  if(source==="Cashback"&&!cashProvider&&entryEdit?.source!=="Cashback"){$("form-error").textContent="Elige una plataforma de cashback.";show("form-error");return;}
  const title=compact?(entryEdit?.source==="Surebets"?entryEdit.title:"Surebet"):promo?promo.name:String(form.get("title")||"").trim()||(cashProvider?cashbackName(cashProvider):"");
  const status=entryDiscount?"settled":compact?(entryEdit?.source==="Surebets"?entryEdit.status:"settled"):String(form.get("status"));
  const note=String(form.get("note")||"").trim();
  if (!sources.includes(source) || !cents(amountCents) || amountCents === 0 || !title || !validDate(date)) return;
  const hasExpense=source==="Cashback"&&element.elements.hasCashExpense.checked;
  const expenseDraft=hasExpense?readCashExpense(element.elements,date):null;
  if(hasExpense&&(!expenseDraft||amountCents<0)){$("form-error").textContent="Revisa el cashback, el importe y la moneda del gasto.";show("form-error");return;}
  if(!user||!client)return;
  const uid=user.id, marker=epoch, file=amounts?discountDraftFile:null, oldPhoto=entryEdit?.discount?.photo;
  let photo=discountPhotoRemoved?undefined:oldPhoto;
  busy = true; hide("form-error"); $("entry-discount-photo").disabled=true; $("entry-discount-photo-clear").disabled=true; $("save-entry").disabled = true; $("save-entry").textContent = "Guardando…";
  try {
    const id=entryEdit?.id||crypto.randomUUID();
    const cashExpense=expenseDraft?await convertCashExpense(expenseDraft,cashFxSaved):null;
    if(cashExpense&&!validCashExpense(cashExpense))throw Error("Revisa el importe del gasto.");
    if(marker!==epoch||user?.id!==uid)return;
    if(file){
     const blob=await compressSalePhoto(file);
     if(marker!==epoch||user?.id!==uid)return;
     const idForPhoto=crypto.randomUUID();
     const {error}=await client.storage.from(bucket).upload(photoPath(uid,idForPhoto),blob,{contentType:"image/jpeg",upsert:false,cacheControl:"300"});
     if(error)throw Error("No se pudo guardar la foto. Revisa la conexión e inténtalo otra vez.");
     photo=idForPhoto;
    }
    if(marker!==epoch||user?.id!==uid)return;
    selectedMonth=date.slice(0,7); activeSource="Todos";
    await update("entries",{id,date,source,title,amountCents,note:note.slice(0,300),status,...(promo?{promo}:{}),...(cashProvider?{cashProvider}:{}),...(cashExpense?{cashExpense}:{}),...(amounts?{discount:{priceCents:amounts.price,cash:element.elements.discountCash.checked,...(photo?{photo}:{})}}:{})},id);
    if(marker!==epoch||user?.id!==uid)return;
    closeModal(true); element.reset(); toast(amounts?"Descuento guardado.":"Movimiento guardado.");
    if(photo!==oldPhoto)cleanupDiscountPhoto(uid,oldPhoto);
  } catch (error) {
    if(marker===epoch){$("form-error").textContent = error.message || "No se pudo guardar."; show("form-error");}
  }
  finally { busy = false; $("entry-discount-photo").disabled=false; $("entry-discount-photo-clear").disabled=false; $("save-entry").disabled = false; $("save-entry").innerHTML = entryDiscount?'Guardar descuento <span>✳</span>':'Guardar ganancia <span>✳</span>'; }
});

function gate(message){closeModal(true);closeSaleModal(true);closeOrderModal(true);closeSalePhoto();hide("app");show("g-auth");$("g-auth-status").textContent=message;}
function googleUser(u){const m=u?.app_metadata||{};return m.provider==="google"||(Array.isArray(m.providers)&&m.providers.includes("google"));}
async function readSession(session){
 if(session?.user && user?.id===session.user.id)return;
 const generation=++epoch;
 user=null;state=blank();revision=0;entries=[];salesItems=[];bet4funDays=[];bet4funPendingDays=new Map();bet4funBonusDays=new Map();bet4funBonusSync="idle";bet4funSync="idle";bet4funLastLoad=0;bet4funRefreshAgain=false;clearTimeout(bet4funStorageTimer);photoObserver?.disconnect();photoURLs.clear();
 $("entries-body").replaceChildren();$("sales-body").replaceChildren();$("sales-cards").replaceChildren();for(const key of categoryKeys)$(key+"-rows").replaceChildren();
 gate(session?.user?"Abriendo tu registro…":"");$("g-google").disabled=Boolean(session?.user);
 if(!session?.user)return;
 try{
  const verified=await client.auth.getUser();
  if(generation!==epoch)return;
  if(verified.error||verified.data.user?.id!==session.user.id||!googleUser(verified.data.user))throw Error("Esta sección requiere una cuenta de Google.");
  const {data,error}=await client.from("rentavio_ganancias").select("payload,revision").eq("user_id",session.user.id).maybeSingle();
  if(generation!==epoch)return;
  if(error)throw Error("No se pudo abrir tu registro. Comprueba tu conexión.");
  const next=data?.payload||blank();validate(next);revision=Number(data?.revision||0);user=verified.data.user;state=next;
  selectedMonth=monthKey(new Date());activeSource="Todos";activeSalesFilter="all";$("search").value="";$("sales-search").value="";
  $("user-name").textContent="Cuenta de Google";$("avatar").textContent="G";
  hide("g-auth");show("app");setView(viewFromHash());hydrate();void refreshBet4fun();
 }catch(e){if(generation!==epoch)return;user=null;gate(e.message||"No se pudo comprobar el acceso.");$("g-google").disabled=false;}
}
$("g-google").addEventListener("click",async()=>{
 if(!client)return;$("g-google").disabled=true;$("g-auth-status").textContent="Abriendo Google…";
 try{
  try { sessionStorage.removeItem("rentavio-blog-oauth-in-progress"); sessionStorage.removeItem("rentavio-cartera-oauth-in-progress"); } catch {}
  const {error}=await client.auth.signInWithOAuth({provider:"google",options:{redirectTo:new URL("/ganancias/",location.origin).href,queryParams:{prompt:"select_account"}}});if(error)throw error;
 }catch{$("g-auth-status").textContent="No se pudo conectar con Google. Vuelve a intentarlo.";$("g-google").disabled=false;}
});
$("g-signout").addEventListener("click",async()=>{
 if(!client)return;$("g-signout").disabled=true;
 try{const {error}=await client.auth.signOut({scope:"local"});if(error)throw error;await readSession(null);}
 catch{toast("No se pudo cerrar sesión. Vuelve a intentarlo.");}finally{$("g-signout").disabled=false;}
});
async function bootAuth(){
 if(!window.supabase?.createClient||!window.rentavioGananciasConfig){gate("No se ha podido cargar el acceso. Recarga la página.");return;}
 const {url,publicKey}=window.rentavioGananciasConfig;
 client=window.supabase.createClient(url,publicKey,{auth:{flowType:"pkce",detectSessionInUrl:true,persistSession:true,autoRefreshToken:true}});
 const callback=new URLSearchParams(location.search);
 const {data,error}=await client.auth.getSession();
 // Only fixed routes initiated by this browser tab can use the shared callback.
 if(callback.has("code")||callback.has("error")||callback.has("error_description")){
  const routes=[["rentavio-blog-oauth-in-progress","/blog/editor.html"],["rentavio-cartera-oauth-in-progress","/cartera.html"]];
  let destination="", newest=0;
  try {
   const now=Date.now();
   for(const [key,path] of routes){
    const t=Number(sessionStorage.getItem(key)); sessionStorage.removeItem(key);
    if(t>newest&&now>=t&&now-t<15*60*1000){newest=t;destination=path;}
   }
  } catch {}
  if(destination){
   const ok=callback.has("code")&&!error&&data.session&&!callback.has("error")&&!callback.has("error_description");
   location.replace(ok?destination:destination+"?login=error");
   return;
  }
 }
 client.auth.onAuthStateChange((event,session)=>{setTimeout(()=>{if(event!=="INITIAL_SESSION")void readSession(session);},0);});
 if(error||callback.has("error")||callback.has("error_description")){gate("No se pudo completar el acceso con Google. Inténtalo de nuevo.");$("g-google").disabled=false;return;}
 await readSession(data.session);
 if(data.session&&callback.has("code")){callback.delete("code");history.replaceState(null,"",location.pathname+(callback.size?"?"+callback.toString():""));}
}

const orderForm=()=>$("order-form");
const orderItems=()=>Array.from($("order-lines").children);
const orderCashbacks=()=>Array.from($("order-cashbacks").children);
let orderEdit=null, orderBusy=false, receiptRemoved=false, orderFilesEpoch=0;
const receiptBucket="rentavio-order-receipts";
const receiptFormats={"application/pdf":"pdf","image/jpeg":"jpg","image/png":"png"};
const receiptOk=x=>Boolean(x&&photoIdOk(x.id)&&["pdf","jpg","png"].includes(x.ext));
const receiptPath=(uid,receipt)=>uid+"/"+receipt.id+"."+receipt.ext;
const orderPhotoURLs=new Map();
function revokeOrderPhoto(input){
 const url=orderPhotoURLs.get(input);
 if(url){URL.revokeObjectURL(url);orderPhotoURLs.delete(input);}
}
function releaseOrderFiles(){
 orderFilesEpoch++;
 for(const input of orderPhotoURLs.keys())revokeOrderPhoto(input);
 receiptRemoved=false;
}
function paintReceipt(){
 const file=$("order-receipt").files[0], saved=receiptOk(orderEdit?.receipt), keep=saved&&!receiptRemoved;
 $("order-receipt-status").textContent=file?file.name+" · se guardará con el pedido":
  receiptRemoved?"Se quitará al guardar.":keep?"Justificante guardado. Puedes descargarlo o sustituirlo.":"PDF, JPG o PNG, hasta 6 MB. Solo visible desde tu cuenta.";
 $("order-receipt-download").hidden=!keep;
 $("order-receipt-remove").hidden=!keep;
 $("order-receipt-reset").hidden=!file&&!receiptRemoved;
}
$("order-receipt").addEventListener("change",()=>{if($("order-receipt").files.length)receiptRemoved=false;paintReceipt();});
$("order-receipt-reset").addEventListener("click",()=>{$("order-receipt").value="";receiptRemoved=false;paintReceipt();});
$("order-receipt-remove").addEventListener("click",()=>{$("order-receipt").value="";receiptRemoved=true;paintReceipt();});
$("order-receipt-download").addEventListener("click",event=>{if(orderEdit)void downloadOrderReceipt(orderEdit.id,event.currentTarget);});
async function downloadOrderReceipt(orderId,button){
 const receipt=(state.orders||[]).find(o=>o.id===orderId)?.receipt;
 if(!user||!client||!receiptOk(receipt))return;
 const uid=user.id, marker=epoch;
 button.disabled=true;
 try{
  const {data,error}=await client.storage.from(receiptBucket).download(receiptPath(uid,receipt));
  if(marker!==epoch||user?.id!==uid)return;
  if(error||!data)throw Error();
  const url=URL.createObjectURL(data), link=document.createElement("a");
  link.href=url;link.download="justificante-compra."+receipt.ext;
  document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),2000);
 }catch{if(marker===epoch)toast("No se pudo descargar el justificante. Inténtalo otra vez.");}
 finally{button.disabled=false;}
}
async function receiptUpload(uid,file,stillCurrent){
 const type=file.type, ext=Object.hasOwn(receiptFormats,type)?receiptFormats[type]:null;
 if(!ext||file.size<5||file.size>6000000)throw Error("El justificante debe ser un PDF, JPG o PNG de hasta 6 MB.");
 const bytes=new Uint8Array(await file.slice(0,8).arrayBuffer());
 const magic=ext==="pdf"?[37,80,68,70,45]:ext==="jpg"?[255,216,255]:[137,80,78,71,13,10,26,10];
 if(!magic.every((b,i)=>bytes[i]===b))throw Error("No hemos podido reconocer el formato del justificante.");
 if(!stillCurrent())throw Error("La sesión ha cambiado.");
 const receipt={id:crypto.randomUUID(),ext};
 const {error}=await client.storage.from(receiptBucket).upload(receiptPath(uid,receipt),file,{contentType:type,upsert:false,cacheControl:"0"});
 if(error)throw Error("No se pudo guardar el justificante. Revisa la conexión e inténtalo otra vez.");
 return receipt;
}
async function removeOrderReceipt(uid,receipt,warn=true){
 if(!receiptOk(receipt)||!client||user?.id!==uid)return;
 try{
  const {error}=await client.storage.from(receiptBucket).remove([receiptPath(uid,receipt)]);
  if(error)throw error;
 }catch{if(warn&&user?.id===uid)toast("El cambio se guardó, pero no se pudo borrar el justificante anterior.");}
}
const unitsOf = order => order.lines.reduce((n,line)=>n+line.quantity,0);
// Every original unit has a fixed index; rounding never changes when a unit sells or is removed.
const partCents=(centsAll,count,index)=>Math.floor(centsAll/count)+(index<centsAll%count?1:0);
function orderOk(order){
 if(!order||!validId(order.id)||!validDate(order.date)||!["same","mixed"].includes(order.mode)||
    !nonnegative(order.subtotal)||!nonnegative(order.shipping)||!Array.isArray(order.lines)||!order.lines.length||order.lines.length>30||
    !order.lines.every(l=>l&&title(l.title)&&textField(l.category,70)&&Number.isInteger(l.quantity)&&l.quantity>=1&&l.quantity<=100&&nonnegative(l.priceCents))||
    !Array.isArray(order.cashbacks)||order.cashbacks.length>12||!order.cashbacks.every(cashbackOk)||
    !(order.receipt==null||receiptOk(order.receipt))||!purchaseSourceOk(order.purchaseSource))return false;
 if(unitsOf(order)>100)return false;
 return order.mode==="same" ? order.lines.length===1 && order.lines[0].priceCents===0 :
   order.subtotal===order.lines.reduce((sum,line)=>sum+line.priceCents*line.quantity,0);
}
function allocateOrder(order){
 const total=unitsOf(order), out=[];
 for(const line of order.lines){
  for(let n=0;n<line.quantity;n++){
   const index=out.length;
   out.push({title:line.title,category:line.category,
    purchaseCents:order.mode==="same"?partCents(order.subtotal,total,index):line.priceCents,
    shippingCents:partCents(order.shipping,total,index),
    cashbackShares:order.cashbacks.map(cb=>({platform:cb.platform,label:cb.label,amount:partCents(cb.amount,total,index)})).filter(cb=>cb.amount>0)});
  }
 }
 return out;
}
function makeOrderSale(order,line,slot,id){
 return {version:3,id,title:line.title,category:line.category,origin:"resale",status:"active",note:"",
  purchaseCents:line.purchaseCents,shippingCents:line.shippingCents,promotionCents:0,expectedCents:0,saleCents:0,
  purchaseDate:order.date,listedDate:"",saleDate:"",expenses:[],cashback:null,cashbackShares:line.cashbackShares,
  photo:null,accountDate:"",orderId:order.id,orderSlot:slot};
}
function addOrderLine(item={title:"",category:"",quantity:1,priceCents:0}){
 if(orderItems().length>=30)return;
 const row=$("order-line-template").content.firstElementChild.cloneNode(true);
 row.querySelector("[data-order-title]").value=item.title;
 row.querySelector("[data-order-category]").value=item.category;
 row.querySelector("[data-order-quantity]").value=item.quantity;
 row.querySelector("[data-order-price]").value=orderEdit?.mode==="mixed"?item.priceCents/100:item.priceCents?item.priceCents/100:"";
 const photoInput=row.querySelector("[data-order-photo]"), preview=row.querySelector("[data-order-photo-preview]");
 const help=row.querySelector("[data-order-photo-help]"), reset=row.querySelector("[data-order-photo-reset]");
 const first=orderItems().reduce((n,r)=>n+Number(r.querySelector("[data-order-quantity]").value),0);
 const oldPhotos=orderEdit?state.sales.filter(x=>x.orderId===orderEdit.id&&x.orderSlot>=first&&x.orderSlot<first+item.quantity).map(x=>x.photo):[];
 const old=oldPhotos.length&&oldPhotos.every(x=>x===oldPhotos[0])?oldPhotos[0]:null;
 const hint=orderEdit?"Si eliges otra foto, sustituirá la de las unidades de este producto.":"Si hay varias unidades iguales, todas tendrán esta foto.";
 let request=0;
 const paint=()=>{
  const marker=++request, modal=orderFilesEpoch, file=photoInput.files[0];
  revokeOrderPhoto(photoInput);preview.removeAttribute("src");preview.hidden=true;help.textContent=hint;reset.hidden=!file;
  if(file&&["image/jpeg","image/png","image/webp"].includes(file.type)&&file.size<=15000000){
   const url=URL.createObjectURL(file);orderPhotoURLs.set(photoInput,url);preview.src=url;preview.hidden=false;
  }else if(!file&&photoIdOk(old)){
   void getPhotoURL(old).then(url=>{if(url&&request===marker&&modal===orderFilesEpoch&&row.isConnected){preview.src=url;preview.hidden=false;}});
  }
 };
 photoInput.addEventListener("change",paint);
 reset.addEventListener("click",()=>{photoInput.value="";paint();});
 row.querySelector("[data-order-line-remove]").addEventListener("click",()=>{revokeOrderPhoto(photoInput);row.remove();refreshOrderForm();});
 paint();
 $("order-lines").append(row);
}
let cashbackRadioGroup=0;
function addOrderCashback(item={platform:"igraal",label:"",amount:0}){
 if(orderCashbacks().length>=12)return;
 const row=$("order-cashback-template").content.firstElementChild.cloneNode(true);
 const group="order-platform-"+(++cashbackRadioGroup);
 row.querySelectorAll("[data-order-platform]").forEach(radio=>{
  radio.name=group;
  radio.checked=radio.value===item.platform;
 });
 row.querySelector("[data-order-other]").value=item.label;
 row.querySelector("[data-order-cash]").value=item.amount?item.amount/100:"";
 row.querySelector("[data-order-cashback-remove]").addEventListener("click",()=>{row.remove();refreshOrderForm();});
 $("order-cashbacks").append(row);
}
function readOrderForm(){
 const f=orderForm().elements, mixed=f.mode.value==="mixed";
 const lines=(mixed?orderItems():orderItems().slice(0,1)).map(row=>({
  title:row.querySelector("[data-order-title]").value.trim(),
  category:row.querySelector("[data-order-category]").value.trim(),
  quantity:row.querySelector("[data-order-quantity]").valueAsNumber,
  priceCents:mixed?fieldMoney(row.querySelector("[data-order-price]")):0
 }));
 const subtotal=mixed?lines.reduce((n,l)=>n+l.quantity*l.priceCents,0):fieldMoney(f.subtotal);
 const cashbacks=orderCashbacks().map(row=>{
  const platform=row.querySelector("[data-order-platform]:checked")?.value||"igraal";
  return {platform,label:platform==="other"?row.querySelector("[data-order-other]").value.trim():"",amount:fieldMoney(row.querySelector("[data-order-cash]"))};
 });
 return {id:orderEdit?.id||"draft",mode:f.mode.value,date:f.date.value,subtotal,shipping:fieldMoney(f.shipping),lines,cashbacks,...readPurchaseSource(f)};
}
function refreshOrderForm(){
 const f=orderForm().elements, mixed=f.mode.value==="mixed";
 f.mode.disabled=Boolean(orderEdit);
 f.subtotal.readOnly=mixed;f.subtotal.required=!mixed;
 $("order-line-add").hidden=!mixed||Boolean(orderEdit);
 $("order-line-add").disabled=orderItems().length>=30;
 $("order-edit-explanation").hidden=!orderEdit;
 orderItems().forEach((row,i)=>{
  const active=mixed||i===0;
  row.hidden=!active;
  for(const key of ["title","category","quantity"]){
   const el=row.querySelector("[data-order-"+key+"]");
   el.disabled=!active;
   el.readOnly=Boolean(orderEdit);
  }
  row.querySelector("[data-order-photo]").disabled=!active;
  const price=row.querySelector("[data-order-price]");
  row.querySelector("[data-order-price-field]").hidden=!mixed;
  price.disabled=!active||!mixed;price.required=active&&mixed;
  row.querySelector("[data-order-line-remove]").hidden=!mixed||i===0||Boolean(orderEdit);
 });
 $("order-cashback-add").disabled=orderCashbacks().length>=12;
 for(const row of orderCashbacks()){
  const other=row.querySelector("[data-order-platform]:checked")?.value==="other", name=row.querySelector("[data-order-other]");
  row.querySelector("[data-order-other-field]").hidden=!other;
  name.disabled=!other;name.required=other;
 }
 const data=readOrderForm(), total=unitsOf(data), box=$("order-preview");
 if(mixed)f.subtotal.value=Number.isFinite(data.subtotal)?(data.subtotal/100).toFixed(2):"";
 box.querySelector("strong").textContent=Number.isInteger(total)&&total>0&&total<=100?total+(total===1?" unidad":" unidades")+" · "+currency(data.subtotal+data.shipping)+" pagados":"—";
 const cashback=data.cashbacks.reduce((n,cb)=>n+cb.amount,0);
 box.querySelector("small").textContent=total>0&&total<=100?
  "Envío: "+currency(data.shipping)+" · Cashback: "+currency(cashback)+". Reparto entre "+total+(total===1?" unidad comprada.":" unidades compradas, estén vendidas o no.") :
  "Indica entre 1 y 100 unidades. El envío y el cashback se reparten por igual.";
 const detail=$("order-cost-preview");
 detail.hidden=!orderOk(data);
 if(!detail.hidden){
  const costs=allocateOrder(data).map(x=>x.purchaseCents+x.shippingCents-cashbackTotal({version:3,cashbackShares:x.cashbackShares}));
  const lo=Math.min(...costs), hi=Math.max(...costs);
  detail.textContent="Coste real por unidad: "+currency(lo)+(lo===hi?"":" a "+currency(hi))+".";
 }
}
function openOrderModal(id=null){
 if(busy||orderBusy||!user)return;
 orderEdit=typeof id==="string"?(state.orders||[]).find(x=>x.id===id)||null:null;
 if(typeof id==="string"&&!orderEdit)return;
 const f=orderForm().elements;releaseOrderFiles();orderForm().reset();
 $("order-lines").replaceChildren();$("order-cashbacks").replaceChildren();
 f.date.value=orderEdit?.date||localDate(new Date());
 fillPurchaseSource(f,orderEdit?.purchaseSource);
 f.mode.value=orderEdit?.mode||"same";
 f.subtotal.value=orderEdit?orderEdit.subtotal/100:"";
 f.shipping.value=orderEdit?orderEdit.shipping/100:0;
 if(orderEdit){
  for(const line of orderEdit.lines)addOrderLine(line);
  for(const cb of orderEdit.cashbacks)addOrderCashback(cb);
 }else addOrderLine();
 $("order-modal-title").textContent=orderEdit?"Editar pedido":"Añadir pedido";
 $("order-save").textContent=orderEdit?"Guardar cambios":"Guardar pedido";
 hide("order-form-error");paintReceipt();refreshOrderForm();show("order-modal");f.date.focus();
}
function closeOrderModal(force=false){
 if(orderBusy&&force!==true)return;
 hide("order-modal");releaseOrderFiles();orderForm().reset();$("order-lines").replaceChildren();$("order-cashbacks").replaceChildren();orderEdit=null;
}
function buildOrderState(current,order,existing=null,newId=()=>crypto.randomUUID(),photos=[]){
 const allocated=allocateOrder(order), bySlot=order.lines.flatMap((line,i)=>Array(line.quantity).fill(photos[i]||null));
 if(!existing)return {...current,orders:[...(current.orders||[]),order],sales:[...current.sales,...allocated.map((line,i)=>({...makeOrderSale(order,line,i,newId()),photo:bySlot[i]}))]};
 // Keep each unit's original identity, even if some units have already been sold or deleted.
 if(existing.lines.length!==order.lines.length||existing.mode!==order.mode||existing.lines.some((l,i)=>l.quantity!==order.lines[i].quantity))throw Error("No se pueden cambiar las cantidades de un pedido guardado.");
 const sales=current.sales.map(x=>{
  if(x.orderId!==order.id||x.version!==3)return x;
  const {purchaseCents,shippingCents,cashbackShares}=allocated[x.orderSlot];
  const next={...x,purchaseDate:order.date,purchaseCents,shippingCents,cashbackShares,photo:bySlot[x.orderSlot]||x.photo};
  if(!saleOk(next))throw Error("La fecha de compra no puede ser posterior a la publicación o venta de un artículo del pedido.");
  return next;
 });
 return {...current,orders:(current.orders||[]).map(o=>o.id===order.id?order:o),sales};
}
$("order-form").addEventListener("submit",async event=>{
 event.preventDefault();
 if(busy||orderBusy||!user||!client)return;
 if(!orderForm().reportValidity())return;
 const error=message=>{$("order-form-error").textContent=message;show("order-form-error");};
 const order=readOrderForm(), existing=orderEdit;
 if(!orderOk(order)){error("Revisa los productos, importes y fechas. Puedes registrar hasta 100 unidades por pedido.");return;}
 if(!existing)order.id=crypto.randomUUID();
 const generation=epoch, uid=user.id, save=$("order-save");
 const sameSession=()=>generation===epoch&&user?.id===uid;
 const receiptFile=$("order-receipt").files[0], oldReceipt=existing?.receipt||null;
 const activeRows=order.mode==="mixed"?orderItems():orderItems().slice(0,1);
 const photos=[], oldPhotos=new Set(state.sales.filter(x=>x.orderId===order.id&&x.photo).map(x=>x.photo));
 let start=0, uploadedReceipt=null, writeStarted=false;
 const files=activeRows.map((row,i)=>{
  const from=start;start+=order.lines[i].quantity;
  return !existing||state.sales.some(x=>x.orderId===order.id&&x.orderSlot>=from&&x.orderSlot<start)?row.querySelector("[data-order-photo]").files[0]:null;
 });
 if(oldReceipt&&!receiptRemoved)order.receipt=oldReceipt;
 orderBusy=true;busy=true;save.disabled=true;save.textContent="Guardando…";hide("order-form-error");
 try{
  // Reject incompatible dates before uploading files.
  buildOrderState(state,order,existing,()=> "draft");
  for(let i=0;i<files.length;i++){
   if(!files[i])continue;
   const blob=await compressSalePhoto(files[i]);
   if(!sameSession())return;
   const photo=crypto.randomUUID();
   const {error: uploadError}=await client.storage.from(bucket).upload(photoPath(uid,photo),blob,{contentType:"image/jpeg",upsert:false,cacheControl:"300"});
   if(uploadError)throw Error("No se pudo guardar la foto de "+order.lines[i].title+".");
   photos[i]=photo;
  }
  if(!sameSession())return;
  if(receiptFile){uploadedReceipt=await receiptUpload(uid,receiptFile,sameSession);order.receipt=uploadedReceipt;}
  if(!sameSession())return;
  const next=buildOrderState(state,order,existing,undefined,photos);
  validate(next);
  writeStarted=true;
  await commit(next);
  if(!sameSession())return;
  closeOrderModal(true);
  toast(existing?"Pedido actualizado.":unitsOf(order)+(unitsOf(order)===1?" artículo añadido.":" artículos añadidos."));
  for(const old of oldPhotos)if(!state.sales.some(x=>x.photo===old))void removeSalePhoto(uid,old);
  if(oldReceipt&&oldReceipt.id!==order.receipt?.id)void removeOrderReceipt(uid,oldReceipt);
 }catch(e){
  if(sameSession()){
   // A concurrent-edit rejection cannot have committed; a network failure can be ambiguous.
   if(!writeStarted||e.message.startsWith("Los datos cambiaron")){
    for(const photo of photos)if(photo)void removeSalePhoto(uid,photo,false);
    if(uploadedReceipt)void removeOrderReceipt(uid,uploadedReceipt,false);
   }
   error(e.message||"No se pudo guardar el pedido.");
  }
 }
 finally{orderBusy=false;busy=false;save.disabled=false;save.textContent=orderEdit?"Guardar cambios":"Guardar pedido";}
});
$("order-form").addEventListener("input",refreshOrderForm);
$("order-form").addEventListener("change",refreshOrderForm);
$("order-add").addEventListener("click",()=>openOrderModal());
$("sales-empty-order").addEventListener("click",()=>openOrderModal());
$("order-line-add").addEventListener("click",()=>{addOrderLine();refreshOrderForm();orderItems().at(-1)?.querySelector("[data-order-title]").focus();});
$("order-cashback-add").addEventListener("click",()=>{addOrderCashback();refreshOrderForm();orderCashbacks().at(-1)?.querySelector("[data-order-platform]:checked")?.focus();});
for(const id of ["order-close","order-cancel","order-close-bg"])$(id).addEventListener("click",()=>closeOrderModal());
$("sale-open-order").addEventListener("click",()=>{
 const id=saleEdit?.orderId;if(!id||busy)return;
 if(!window.confirm("Abres el pedido y se descartan los cambios del artículo que no hayas guardado. ¿Continuar?"))return;
 closeSaleModal();openOrderModal(id);
});
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!$("order-modal").classList.contains("hidden"))closeOrderModal();});

setupPurchaseShopPickers();
void bootAuth().catch(()=>gate("No se pudo comprobar el acceso. Recarga la página."));

