// User-supplied Swanum key is forwarded only to the fixed provider endpoint.
// No provider key, seller data, or response is persisted or logged.
const allowed=new Set(["https://rentavio.xyz","https://www.rentavio.xyz"]);
Deno.serve(async(req:Request)=>{
 const origin=req.headers.get("origin")||"";
 const headers={"Access-Control-Allow-Origin":allowed.has(origin)?origin:"https://rentavio.xyz","Access-Control-Allow-Headers":"authorization, apikey, x-client-info, content-type","Access-Control-Allow-Methods":"POST, OPTIONS","Vary":"Origin","Content-Type":"application/json","Cache-Control":"no-store"};
 const respond=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers});
 if(origin&&!allowed.has(origin))return respond({error:"Origen no autorizado"},403);
 if(req.method==="OPTIONS")return new Response(null,{status:204,headers});
 if(req.method!=="POST")return respond({error:"Método no permitido"},405);
 try{
  const auth=req.headers.get("authorization")||"";
  if(!auth.startsWith("Bearer "))return respond({error:"Sesión requerida"},401);
  const authUrl=Deno.env.get("SUPABASE_URL"),anon=Deno.env.get("SUPABASE_ANON_KEY");
  if(!authUrl||!anon)return respond({error:"Configuración no disponible"},503);
  const verified=await fetch(authUrl+"/auth/v1/user",{headers:{Authorization:auth,apikey:anon},signal:AbortSignal.timeout(8000)});
  if(!verified.ok)return respond({error:"Sesión no válida"},401);
  const u=await verified.json();
  if(u.app_metadata?.provider!=="google"&&!u.app_metadata?.providers?.includes("google"))return respond({error:"Cuenta Google requerida"},403);
  const raw=await req.text();if(raw.length>4096)return respond({error:"Petición demasiado grande"},413);
  const {key,q,size,brand,provider}=JSON.parse(raw);
  if(!["compsapi","resellpro"].includes(provider)||typeof key!=="string"||!/^[-a-zA-Z0-9_.]{8,200}$/.test(key)||typeof q!=="string"||!q.trim()||q.length>180||typeof size!=="string"||!size.trim()||size.length>20||!["Nike","Adidas"].includes(brand))return respond({error:"Revisa proveedor, clave y referencia"},400);
  const isComps=provider==="compsapi";
  if(!isComps&&!key.startsWith("rp_live_"))return respond({error:"Resell Pro requiere clave personal REST de Max"},400);
  const url=new URL(isComps?"https://api.compsapi.com/v1/sold":"https://resellpro.com/api/v1/items/search");
  const params=isComps?{q:q.trim(),source:"vinted",market:"eu",days:"90",size:"40"}:{q:q.trim(),country:"es",lifecycle:"sold",limit:"40"};
  for(const [k,v] of Object.entries(params))url.searchParams.set(k,v);
  const upstream=await fetch(url,{headers:{"X-API-Key":key,Accept:"application/json"},redirect:"error",signal:AbortSignal.timeout(12000)});
  if(!upstream.ok)return respond({error:upstream.status===429?"Cuota del proveedor agotada":upstream.status===401||upstream.status===403?"Clave o plan del proveedor no válido":"Proveedor no disponible"},upstream.status===429?429:502);
  const data=await upstream.json();
  if(!Array.isArray(data.items))return respond({error:"Formato de respuesta no reconocido"},502);
  const clean=(v:unknown)=>typeof v==="string"?v.slice(0,200):"";
  const num=(v:unknown)=>typeof v==="number"&&Number.isFinite(v)&&v>0?v:null;
  const normalized=(v:unknown)=>clean(v).trim().toUpperCase().replace(/^EU\s*/,"").replace(",",".");
  const seen=new Set<string>();
  const items=[];
  for(const x of data.items.slice(0,100)){
    if(!x||typeof x!=="object")continue;
    const currency=isComps?x.native_currency:x.currency;
    const price=num(isComps?x.native_price:x.price);
    const itemSize=clean(isComps?x.raw?.size:x.size);
    const date=clean(isComps?x.last_sold:x.sold_observed_at);
    if(currency!=="EUR"||price===null||normalized(itemSize)!==normalized(size)||!date||!Number.isFinite(Date.parse(date))||Date.parse(date)>Date.now()||Date.now()-Date.parse(date)>90*86400000)continue;
    const rawUrl=clean(isComps?x.url:x.vinted_url);
    const id=String(x.item_id??rawUrl);
    if(!id||seen.has(id))continue;seen.add(id);
    const days=num(isComps?x.raw?.days_on_market:x.days_to_sell);
    items.push({title:clean(x.title),size:itemSize,condition:clean(x.condition),price,url:/^https:\/\/([a-z0-9-]+\.)?vinted\.[a-z.]+\//i.test(rawUrl)?rawUrl:null,days,estimated:Boolean(x.price_estimated||x.native_price_estimated)});
  }
  const prices=items.map(x=>x.price).sort((a,b)=>a-b);
  const quantile=(p:number)=>{if(!prices.length)return null;const i=(prices.length-1)*p;return Math.round((prices[Math.floor(i)]+(prices[Math.ceil(i)]-prices[Math.floor(i)])*(i%1))*100)/100;};
  const durations=items.map(x=>x.days).filter((x):x is number=>x!==null).sort((a,b)=>a-b);
  const days=durations.length?(durations[Math.floor((durations.length-1)/2)]+durations[Math.ceil((durations.length-1)/2)])/2:null;
  return respond({provider,market:isComps?"Zona euro":"España",count:items.length,median:quantile(.5),p25:quantile(.25),p75:quantile(.75),days,currency:"EUR",items});
 }catch{return respond({error:"No se pudo completar la consulta"},502)}
});