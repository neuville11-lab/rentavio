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
  const {key,q,size,brand}=JSON.parse(raw);
  if(typeof key!=="string"||!/^sc_live_[a-zA-Z0-9_-]{8,180}$/.test(key)||typeof q!=="string"||!q.trim()||q.length>180||typeof size!=="string"||size.length>20||!["Nike","Adidas"].includes(brand))return respond({error:"Revisa la clave, referencia y talla"},400);
  const url=new URL("https://swanum.com/comps/api/v1/vinted/sold");
  for(const [k,v] of Object.entries({q:q.trim(),country:"ES",brand,size,days:"90",limit:"40"}))if(v)url.searchParams.set(k,v);
  const upstream=await fetch(url,{headers:{"X-API-Key":key,Accept:"application/json"},redirect:"error",signal:AbortSignal.timeout(12000)});
  if(!upstream.ok)return respond({error:upstream.status===429?"Cuota del proveedor agotada":upstream.status===401||upstream.status===403?"Clave o plan del proveedor no válido":"Proveedor no disponible"},upstream.status===429?429:502);
  const data=await upstream.json(),stats=data.stats||{};
  if(stats.currency&&stats.currency!=="EUR")return respond({error:"El proveedor no devolvió precios en euros"},502);
  const num=(v:unknown)=>typeof v==="number"&&Number.isFinite(v)&&v>=0?v:null;
  return respond({market:"ES",count:num(stats.count),median:num(stats.median),p25:num(stats.p25),p75:num(stats.p75),days:num(stats.median_days_to_sell),currency:stats.currency||null,items:Array.isArray(data.items)?data.items.slice(0,40).map((x:Record<string,unknown>)=>({title:typeof x.title==="string"?x.title.slice(0,200):"",size:typeof x.size==="string"?x.size.slice(0,50):"",condition:typeof x.condition==="string"?x.condition.slice(0,50):"",price:num(x.price??x.sold_price),url:typeof x.url==="string"&&/^https:\/\/([a-z0-9-]+\.)?vinted\.[a-z.]+\//i.test(x.url)?x.url.slice(0,600):null})):[]});
 }catch{return respond({error:"No se pudo completar la consulta"},502)}
});