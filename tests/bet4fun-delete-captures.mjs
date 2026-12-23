import {readFileSync} from "node:fs";
import vm from "node:vm";
import test from "node:test";
import assert from "node:assert/strict";
const src=readFileSync(new URL("../bet4fun/app.js",import.meta.url),"utf8");
const logic=src.slice(src.indexOf("function detachDeletedCaptures("),src.indexOf("async function renderCaptures()"));
const fixture=()=>[
 {id:'bet1',captureId:'local-a',capturePath:null,receiptCaptureIds:['local-a','cloud-a','missing'],captureFingerprints:['original'],legs:[{stake:15,odds:2}],result:'won',actualProfit:4},
 {id:'bet2',capturePath:'account/bet2/cloud-a.png',captureFileId:'cloud-a',receiptCaptureIds:['cloud-a','cloud-b'],legs:[{stake:5,odds:2}],result:'pending'},
 {id:'bet3',capturePath:'account/bet3/cloud-b.png',captureFileId:'cloud-b',receiptCaptureIds:['cloud-b'],result:'pending'}
];
function harness(approve=true,failedId=''){
 const bets=fixture(),calls=[],button={disabled:false},notices=[];
 let local=[{id:'local-a'},{id:'local-b'}];
 const remote=[{id:'cloud-a',object_path:'account/bet2/cloud-a.png'},{id:'cloud-b',object_path:'account/bet3/cloud-b.png'}];
 const client={storage:{from(bucket){assert.equal(bucket,'bet-captures');return{async remove(paths){calls.push(['storage',...paths]);return paths[0].includes(failedId)&&failedId?{error:{message:'failure'}}:{data:[]}}}}},from(table){assert.equal(table,'captures');return{
 select(){return {eq(k,v){assert.equal(k,'user_id');assert.equal(v,'account');return{order(){return{range:async()=>({data:remote})}}}}}},
 delete(){return{eq(k,v){assert.equal(k,'user_id');assert.equal(v,'account');return{eq(k,id){assert.equal(k,'id');return{select:async()=>{calls.push(['record',id]);return{data:[{id}]}}}}}}}}
 }}};
 const c=vm.createContext({bets,cloudUser:{id:'account'},cloud:client,cloudLoaded:true,captureReadInProgress:false,$:()=>button,$$:()=>[],window:{confirm:msg=>{calls.push(['confirm',msg]);return approve}},captureRequest:async(mode,fn)=>fn({getAll:()=>local.slice(),delete:id=>{calls.push(['local',id]);local=local.filter(x=>x.id!==id)}}),save:async()=>calls.push(['save']),renderCaptures:async()=>calls.push(['render']),showCaptureToast:m=>notices.push(m)});
 vm.runInContext(logic,c);return{c,bets,calls,notices};
}
test('cancel leaves all local and cloud data unchanged',async()=>{
 const h=harness(false);let before=JSON.stringify(h.bets);
 await h.c.deleteAllCaptures();
 assert.equal(JSON.stringify(h.bets),before);
 assert.deepEqual(h.calls.map(x=>x[0]),['confirm','render']);
});
test('confirmed deletion scopes cloud requests and preserves bets, results and duplicate-protection',async()=>{
 const h=harness();await h.c.deleteAllCaptures();
 assert.equal(h.bets.length,3);assert.equal(h.bets[0].actualProfit,4);assert.equal(h.bets[0].legs[0].stake,15);
 assert.equal(h.bets[0].captureId,null);assert.deepEqual([...h.bets[0].receiptCaptureIds],['missing']);assert.deepEqual(h.bets[0].captureFingerprints,['original']);
 assert.equal(h.bets[1].capturePath,null);assert.equal(h.bets[2].capturePath,null);
 assert.ok(h.notices[0].includes('Borradas 4 capturas'));
});
test('storage failure keeps only failed capture reference and reports partial result',async()=>{
 const h=harness(true,'cloud-b');await h.c.deleteAllCaptures();
 assert.equal(h.bets[1].capturePath,null);assert.equal(h.bets[2].capturePath,'account/bet3/cloud-b.png');
 assert.ok(h.notices[0].includes('Borradas 3 de 4'));
 assert.equal(h.calls.some(x=>x[0]==='record'&&x[1]==='cloud-b'),false);
});
