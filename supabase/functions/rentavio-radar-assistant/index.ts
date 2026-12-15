// Read public structured product metadata only; never fetch arbitrary hosts.
const origins=new Set(["https://rentavio.xyz","https://www.rentavio.xyz","https://neuville11-lab.github.io"]);
const stores:Record<string,string>={"www.nike.com":"Nike","nike.com":"Nike","www.adidas.es":"Adidas","adidas.es":"Adidas","www.footlocker.es":"Foot Locker","footlocker.es":"Foot Locker","www.jdsports.es":"JD Sports","jdsports.es":"JD Sports","www.zalando.es":"Zalando","zalando.es":"Zalando","www.sportsdirect.es":"Sports Direct","sportsdirect.es":"Sports Direct","www.sportsdirect.com":"Sports Direct","es.sportsdirect.com":"Sports Direct"};
const providers=["compsapi","swanum","resellpro"];
const obj=(x:any)=>x&&typeof x==="object"&&!Array.isArray(x);
const arr=(x:any)=>Array.isArray(x)?x:x==null?[]:[x];
const str=(x:any)=>typeof x==="string"?x.trim().slice(0,250):"";
const money=(x:any)=>{if(typeof x!=="number"&&typeof x!=="string"||typeof x==="string"&&!/^\d+(?:[.,]\d{1,2})?$/.test(x.trim()))return null;const n=Number(String(x).replace(",","."));return Number.isFinite(n)&&n>0&&n<=100000?Math.round(n*100)/100:null;};
const norm=(s:any)=>str(s).toUpperCase().replace(/^EU\s*/,"").replace(",",".");
const types=(x:any,t:string)=>arr(x?.["@type"]).some(v=>typeof v==="string"&&v.split("/").pop()===t);
function shopUrl(raw:string){const u=new URL(raw);if(u.protocol!=="https:"||!Object.hasOwn(stores,u.hostname)||u.username||u.password||u.port||u.pathname==="/"||u.href.length>1500)throw Error("Enlace no admitido. Usa una ficha de producto de Nike, Adidas, Foot Locker, JD Sports, Zalando o Sports Direct.");u.hash="";u.search="";return u;}
async function getHtml(input:string){
 let u=shopUrl(input);
 for(let i=0;i<3;i++){
  const r=await fetch(u,{redirect:"manual",headers:{Accept:"text/html,application/xhtml+xml","Accept-Language":"es-ES,es;q=0.9"},signal:AbortSignal.timeout(10000)});
  if(r.status>=300&&r.status<400&&r.headers.get("location")){await r.body?.cancel();u=shopUrl(new URL(r.headers.get("location")!,u).href);continue;}
  if(!r.ok||!r.headers.get("content-type")?.includes("html")||!r.body)throw Error("La tienda no ha permitido leer la ficha. Introduce los datos que falten manualmente.");
  const reader=r.body.getReader(),dec=new TextDecoder();let html="",bytes=0;
  try{while(true){const {done,value}=await reader.read();if(done)break;bytes+=value.length;if(bytes>5_000_000)throw Error("Ficha demasiado grande para lectura automática.");html+=dec.decode(value,{stream:true});}html+=dec.decode();}finally{await reader.cancel().catch(()=>{});}
  return {html,url:u.href,shop:stores[u.hostname]};
 }
 throw Error("Demasiadas redirecciones en la tienda.");
}
function extractProduct(html:string,url:string,shop:string){
 const nodes:any[]=[];
 for(const m of html.matchAll(/<script\b(?=[^>]*\btype\s*=\s*["']application\/ld\+json["'])[^>]*>([\s\S]*?)<\/script\s*>/gi)){
  try{const x=JSON.parse(m[1].trim());for(const n of arr(x)){nodes.push(n,...arr(n?.["@graph"]));}}catch{}
 }
 const group=nodes.find(x=>types(x,"ProductGroup"));
 const p=group||nodes.find(x=>types(x,"Product"));
 if(!p)throw Error("No se han encontrado datos estructurados de producto. Usa el registro manual.");
 const variants=arr(p.hasVariant).filter(obj);const all=variants.length?variants:[p];
 const brandRaw=str(p.brand?.name||p.brand||all[0]?.brand?.name||all[0]?.brand);
 const brand=/^nike(?: sportswear| performance| sb)?$/i.test(brandRaw)?"Nike":/^adidas(?: originals| performance| sportswear)?$/i.test(brandRaw)?"Adidas":null;
 const storeSku=str(p.productGroupID||p.sku);const sku=shop==="Zalando"?str(p.mpn):str(p.mpn||p.productGroupID||p.sku);
 const name=str(p.name||all[0]?.name);
 const variantsOut:any[]=[];const priceSet=new Set<number>(),lowSet=new Set<number>();
 function priceOffer(o:any){if(!obj(o)||o.priceCurrency!=="EUR")return null;return money(o.price);}
 for(const v of all){
  const size=str(v.size?.name||v.size?.value||v.size);
  const offers=arr(v.offers).filter(obj);
  for(const o of offers){
   const price=priceOffer(o);if(price!==null)priceSet.add(price);
   const stock=str(o.availability).split("/").pop();
   if(size)variantsOut.push({size:norm(size),price,available:stock==="InStock"||stock==="LimitedAvailability"?true:stock==="OutOfStock"||stock==="SoldOut"||stock==="Discontinued"?false:null});
  }
 }
 for(const o of arr(p.offers)){const price=priceOffer(o);if(price!==null)priceSet.add(price);if(o?.priceCurrency==="EUR"){const low=money(o.lowPrice);if(low!==null)lowSet.add(low);}}
 const unique=[...new Map(variantsOut.map(x=>[JSON.stringify(x),x])).values()];
 const image=arr(p.image||all[0]?.image)[0];let photo=str(image?.url||image);
 if(!/^https:\/\/[^ ]+$/i.test(photo))photo="";
 return {url,shop,brand,sku,storeSku,name,price:priceSet.size===1&&lowSet.size===0?[...priceSet][0]:null,fromPrice:lowSet.size?Math.min(...lowSet):priceSet.size?Math.min(...priceSet):null,sizes:unique,photo,currency:"EUR",warnings:["Datos declarados por la tienda; confirma precio, referencia y stock antes de comprar.","No se deduce stock si la ficha no declara disponibilidad."]};
}
function zalandoHint(input:string){
 const u=shopUrl(input);if(stores[u.hostname]!=="Zalando")return null;
 const m=u.pathname.match(/^\/((?:nike|adidas)-[a-z0-9-]+)-([a-z0-9]{9}-[a-z0-9]{3})\.html$/i);
 if(!m)return null;
 const brand=m[1].startsWith("nike-")?"Nike":"Adidas";
 const name=m[1].replace(/^(?:nike|adidas)-(?:sportswear-|originals-|performance-)?/,"").replace(/-zapatillas(?:-de-[a-z]+)?-/," ").replace(/-/g," ").replace(/\bwhiteblack\b/gi,"white black");
 return {url:u.href,shop:"Zalando",brand,name:brand+" "+name,sku:"",storeSku:m[2].toUpperCase(),price:null,fromPrice:null,sizes:[],photo:"",currency:"EUR",partial:true,warnings:["Identificación orientativa a partir del enlace. No se ha leído el precio ni el stock en directo."]};
}
Deno.serve(async(req:Request)=>{
 const origin=req.headers.get("origin")||"";
 const headers={"Access-Control-Allow-Origin":origins.has(origin)?origin:"https://rentavio.xyz","Access-Control-Allow-Headers":"authorization, apikey, x-client-info, content-type","Access-Control-Allow-Methods":"POST, OPTIONS","Vary":"Origin","Content-Type":"application/json","Cache-Control":"no-store"};
 const reply=(data:any,status=200)=>new Response(JSON.stringify(data),{status,headers});
 if(origin&&!origins.has(origin))return reply({error:"Origen no autorizado"},403);
 if(req.method==="OPTIONS")return new Response(null,{status:204,headers});
 if(req.method!=="POST")return reply({error:"Método no permitido"},405);
 try{
  const auth=req.headers.get("authorization")||"",base=Deno.env.get("SUPABASE_URL"),anon=Deno.env.get("SUPABASE_ANON_KEY"),service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if(!auth.startsWith("Bearer ")||!base||!anon||!service)return reply({error:"Sesión o servicio no disponible"},401);
  const verified=await fetch(base+"/auth/v1/user",{headers:{Authorization:auth,apikey:anon},signal:AbortSignal.timeout(8000)});
  if(!verified.ok)return reply({error:"Sesión no válida"},401);
  const u=await verified.json();
  if(!u.id||u.app_metadata?.provider!=="google"&&!u.app_metadata?.providers?.includes("google"))return reply({error:"Cuenta Google requerida"},403);
  const raw=await req.text();if(raw.length>6000)return reply({error:"Petición demasiado grande"},413);
  const b=JSON.parse(raw);
  async function vault(provider:string,action:string,key:string|null=null){
   if(!providers.includes(provider))throw Error("Proveedor no admitido");
   const r=await fetch(base+"/rest/v1/rpc/rentavio_radar_vault",{method:"POST",headers:{apikey:service!,Authorization:"Bearer "+service,"Content-Type":"application/json"},body:JSON.stringify({p_user:u.id,p_provider:provider,p_action:action,p_key:key}),signal:AbortSignal.timeout(8000)});
   if(!r.ok)throw Error("No se pudo acceder al almacén privado de claves.");
   return await r.json();
  }
  if(b.action==="status"){const statuses=await Promise.all(providers.map(async p=>[p,Boolean((await vault(p,"status")).configured)]));return reply({configured:Object.fromEntries(statuses)});}
  if(b.action==="set"||b.action==="delete"){
   if(!providers.includes(b.provider))return reply({error:"Proveedor no admitido"},400);
   const k=b.key;
   if(b.action==="set"&&(typeof k!=="string"||!/^[-a-zA-Z0-9_.]{8,200}$/.test(k)||b.provider==="swanum"&&!k.startsWith("sc_live_")||b.provider==="resellpro"&&!k.startsWith("rp_live_")))return reply({error:"Formato de clave no válido"},400);
   const result=await vault(b.provider,b.action,b.action==="set"?k:null);return reply({configured:Boolean(result.configured)});
  }
  if(b.action==="product"){
   if(typeof b.url!=="string"||b.url.length>1500)return reply({error:"Enlace no válido"},400);
   try{const p=await getHtml(b.url);return reply({product:extractProduct(p.html,p.url,p.shop)});}catch(e){let hint=null;try{hint=zalandoHint(b.url)}catch{}if(hint)return reply({product:hint});return reply({error:e instanceof Error?e.message:"No se pudo leer el producto"},422);}
  }
  if(b.action==="lookup"){
   if(!providers.includes(b.provider)||typeof b.q!=="string"||!b.q.trim()||b.q.length>180||typeof b.size!=="string"||b.size.length>20||!["Nike","Adidas"].includes(b.brand))return reply({error:"Faltan datos de la consulta"},400);
   const {key}=await vault(b.provider,"read");
   if(!key)return reply({error:"Configura una clave de "+b.provider+" primero."},400);
   const endpoint=b.provider==="swanum"?"rentavio-radar-comps":"rentavio-radar-alt-comps";
   const upstream=await fetch(base+"/functions/v1/"+endpoint,{method:"POST",headers:{Authorization:auth,apikey:anon,"Content-Type":"application/json"},body:JSON.stringify({key,provider:b.provider,q:b.q,size:b.size,brand:b.brand}),signal:AbortSignal.timeout(25000)});
   const result=await upstream.json();if(!upstream.ok)return reply({error:typeof result.error==="string"?result.error:"Consulta no disponible"},upstream.status);
   return reply(result);
  }
  if(b.action==="scan"){
   // One explicitly initiated CompsAPI request across sizes; no automatic paid fallback.
   if(typeof b.sku!=="string"||!b.sku.trim()||b.sku.length>60||!["Nike","Adidas"].includes(b.brand))return reply({error:"Falta una referencia exacta o marca"},400);
   const {key}=await vault("compsapi","read");if(!key)return reply({error:"Configura CompsAPI para analizar las tallas."},400);
   const url=new URL("https://api.compsapi.com/v1/sold");
   for(const [k,v] of Object.entries({q:b.sku.trim(),source:"vinted",market:"eu",days:"90",size:"100",native_price:"1"}))url.searchParams.set(k,v);
   const r=await fetch(url,{headers:{"X-API-Key":key,Accept:"application/json"},redirect:"error",signal:AbortSignal.timeout(15000)});
   if(!r.ok)return reply({error:r.status===429?"Cuota de CompsAPI agotada":"Consulta de CompsAPI no disponible"},r.status===429?429:502);
   const d=await r.json();if(!Array.isArray(d.items))return reply({error:"Formato del proveedor no reconocido"},502);
   const rows=[],seen=new Set<string>();
   const sku=norm(b.sku).replace(/[^A-Z0-9]/g,"");
   for(const x of d.items.slice(0,100)){
    if(!obj(x))continue;
    const title=str(x.title),size=norm(x.raw?.size||x.size),condition=str(x.raw?.condition||x.condition),price=money(x.native_price),id=str(String(x.item_id??"")),date=Date.parse(x.last_sold);
    if(!id||seen.has(id)||x.native_currency!=="EUR"||price===null||!size||!Number.isFinite(date)||date>Date.now()||Date.now()-date>90*86400000)continue;
    seen.add(id);
    const exact=sku.length>=5&&norm(title).replace(/[^A-Z0-9]/g,"").includes(sku);
    const newItem=/^(new with tags|new without tags|new|nuevo con etiquetas|nuevo sin etiquetas|nuevo|neuf avec étiquette|neuf sans étiquette|neu mit etikett|neu ohne etikett)$/i.test(condition);
    rows.push({title,size,condition,price,exact,newItem,estimated:Boolean(x.price_estimated||x.native_price_estimated),days:typeof x.raw?.days_on_market==="number"?x.raw.days_on_market:null});
   }
   return reply({provider:"compsapi",market:"Zona euro",rows});
  }
  return reply({error:"Acción no admitida"},400);
 }catch{return reply({error:"No se pudo completar la operación. Revisa la sesión o inténtalo más tarde."},502);}
});