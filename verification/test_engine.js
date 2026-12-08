const fs=require('fs');
const h=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8');
const m=h.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
const mod={exports:{}}; new Function('module',m)(mod); const E=mod.exports;
const ref=JSON.parse(fs.readFileSync(require('path').join(__dirname,'reference_cases.json'),'utf8'));
let maxd=0,n=0,maxk=0,modelMis=0;
for(const c of ref.cases){
  const i=c.input; const p={age:i.age,sex:i.sex,sbp:i.sbp,bp_tx:!!i.bp_tx,tc:i.tc,hdl:i.hdl,statin:!!i.statin,dm:!!i.dm,smoking:!!i.smoking,egfr:i.egfr,bmi:i.bmi,uacr:i.uacr??null,hba1c:i.hba1c??null};
  for(const t of ['10yr','30yr']){const r=E.prevent(p,t); if(r.model!==c.model) modelMis++;
    for(const o of E.OUT){maxd=Math.max(maxd,Math.abs(r[o]-c.prevent[t][o]));n++}}
  if(c.kfre){for(const y of [2,5]) maxk=Math.max(maxk,Math.abs(E.kfre(i.age,i.sex==='male',i.egfr,i.uacr,y)-c.kfre[y+'y']))}
}
let maxe=0; for(const e of ref.egfr) maxe=Math.max(maxe,Math.abs(E.ckdEpi2021(e.cr,e.age,e.sex==='female')-e.egfr));
// preventr published test cases
const B={age:50,sex:'female',sbp:160,bp_tx:true,tc:200,hdl:45,statin:false,dm:true,smoking:false,egfr:90,bmi:35,uacr:null,hba1c:null};
const r=x=>Math.round(x*1000)/1000;
const T=[[{},'10yr',[0.147,0.092,0.081,0.044,0.054]],[{},'30yr',[0.53,0.354,0.39,0.198,0.221]],[{hba1c:9.2},'10yr',[0.181,0.112,0.106,0.054,0.067]],[{uacr:92},'10yr',[0.181,0.111,0.105,0.055,0.065]],[{uacr:92},'30yr',[0.565,0.381,0.437,0.22,0.241]],[{sex:'male'},'10yr',[0.163,0.102,0.106,0.056,0.052]],[{sex:'male',uacr:92},'10yr',[0.195,0.123,0.13,0.066,0.063]],[{sex:'male',hba1c:9.2},'30yr',[0.525,0.36,0.442,0.212,0.214]]];
let pass=0; for(const [x,t,exp] of T){const o=E.prevent({...B,...x},t); const got=E.OUT.map(k=>r(o[k])); if(JSON.stringify(got)===JSON.stringify(exp)) pass++; else console.log('FAIL',x,t,got,exp)}
console.log({comparisons:n,maxPreventDiff:maxd,modelMismatches:modelMis,maxKfreDiff:maxk,maxEgfrDiff:maxe,preventrTestsPassed:pass+'/'+T.length});
console.log('KFRE at centering, 5y NA:',E.kfre(70.36,true,36.11,170.2,5).toFixed(4),'(expected ~1-0.924 at mean sex)');
const ok = maxd < 1e-9 && maxk < 1e-9 && maxe < 1e-9 && modelMis === 0 && pass === T.length;
console.log(ok ? 'ALL CHECKS PASSED' : 'CHECKS FAILED'); process.exit(ok ? 0 : 1);
