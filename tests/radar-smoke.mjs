import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { chromium } from "playwright";
const js=readFileSync("ganancias/radar-v1.js","utf8");
const line=js.split("\n").find(x=>x.trimStart().startsWith("const template = "));
const template=JSON.parse(line.trim().slice("const template = ".length,-1));
const script=template.match(/<script>([\s\S]*?)<\/script>/)[1];
new Function(js);new Function(script);
const estimate=new Function(script.slice(script.indexOf("function estimate("),script.indexOf("const $="))+";return estimate")();
const date="2026-12-15",now=Date.parse(date);
const o={sku:"SKU",size:"42",condition:"new",buy:4000,expenses:500,cashback:0,original:10000};
const comps=[6000,7000,8000,9000,10000].map(price=>({sku:"SKU",size:"42",condition:"new",kind:"observed",price,date}));
assert.equal(estimate(o,comps,now).profit,2500);
assert.equal(estimate(o,[{...comps[0],kind:"active"}],now).profit,null);
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage({viewport:{width:390,height:844}});
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.route("https://radar.test/**",route=>{
  if(route.request().url().endsWith("/radar.js"))return route.fulfill({contentType:"application/javascript",body:js});
  return route.fulfill({contentType:"text/html",body:`<!doctype html><details id="radar-panel"><summary>Radar</summary><div id="radar-host"></div></details><script src="/radar.js"></script><script>
  window.saved=null;window.draft=null;window.calls=[];
  const client={
   from(){
    let pending=null;
    const chain={select(){return chain},eq(){return chain},insert(row){pending=row;return chain},update(row){pending=row;return chain},
     async single(){window.saved=pending;return {data:{revision:pending.revision},error:null}},
     async maybeSingle(){if(pending){window.saved=pending;return {data:{revision:pending.revision},error:null}}return {data:window.saved,error:null}}
    };return chain;
   },
   functions:{invoke:async(name,options)=>{window.calls.push({name,provider:options.body.provider});return {data:{count:5,median:80,p25:70,p75:90,days:5,currency:"EUR",items:[]}}}}
  };
  window.RentavioRadar.mount("test-user",d=>{window.draft=d},client).then(()=>{document.querySelector("details").open=true});
  </script>`});
 });
 await page.goto("https://radar.test/");
 const frame=page.frameLocator("iframe");
 const form=frame.locator("#offer");
 await form.locator('[name="model"]').fill("Pegasus 41");
 await form.locator('[name="sku"]').fill("TEST-001");
 await form.locator('[name="size"]').fill("42");
 await form.locator('[name="shop"]').fill("Test shop");
 await form.locator('[name="buy"]').fill("40");
 await form.locator('[name="original"]').fill("100");
 await form.locator('[name="url"]').fill("https://example.com/shoe");
 await form.locator('button[type="submit"]').click();
 await page.waitForFunction(()=>window.saved?.payload.offers.length===1);
 await frame.locator("#offers article").waitFor();
 await frame.getByRole("button",{name:"Registrar compra en Ventas online"}).click();
 await page.waitForFunction(()=>window.draft?.sku==="TEST-001");
 await frame.locator("#provider-offer").selectOption({index:1});
 await frame.locator("#provider-key").fill("sc_live_test123456789");
 await frame.getByRole("button",{name:"Consultar ventas"}).click();
 await frame.locator("#provider-result").getByText("Mediana",{exact:true}).waitFor();
 for(const [provider,key] of [["compsapi","test_comps_key_123"],["resellpro","rp_live_test123456789"]]){
  await frame.locator("#provider-choice").selectOption(provider);
  await frame.locator("#provider-key").fill(key);
  await frame.getByRole("button",{name:"Consultar ventas"}).click();
  await frame.locator("#provider-result").getByText("Mediana",{exact:true}).waitFor();
 }
 assert.deepEqual(await page.evaluate(()=>window.calls),[{name:"rentavio-radar-comps",provider:"swanum"},{name:"rentavio-radar-alt-comps",provider:"compsapi"},{name:"rentavio-radar-alt-comps",provider:"resellpro"}]);
 assert.equal(await frame.locator("#provider-compare .metrics").count(),3);
 assert.equal(await frame.locator("#provider-key").inputValue(),"");
 await page.evaluate(()=>window.RentavioRadar.reset());
 assert.equal(await page.locator("iframe").count(),0);
 assert.deepEqual(errors,[]);
 console.log("Radar: cálculo, navegador móvil, guardado simulado, borrador y proveedor simulado OK");
}finally{await browser.close()}
