/* Test ścieżek trybu klikalnego (Playwright): dla każdej osoby otwiera kopertę, sprawy „Do załatwienia”, mikrofon, aparat,
   każdą sugestię i każdy przycisk w panelach kart, a potem szuka w rozmowie danych spoza osoby (Marta Kowalska z prototypu
   bazowego), odpowiedzi „nie załatwię” i błędów JS. Uruchamia go testy/sciezki.py: node testy/sciezki.js http://127.0.0.1:PORT */
const {chromium}=require('playwright');
const BAZA=process.argv[2]||'http://127.0.0.1:8790';
const ZAKAZANE=/Marta|Kowalsk|Mokotów|Toyota|Puławsk|Kwiatow|Tego w tej wersji jeszcze nie załatwię|pseudonim/;
// sugestie, które kiedyś trafiały w złą trasę (np. „odblokować” łapane przez /blok/): odpowiedź musi zawierać to słowo
const OCZEK={'Chcę na chwilę odblokować PESEL':/zastrzeżeni/,'Co chce ode mnie Urząd Skarbowy?':/VAT/,'Jedziemy z dziećmi do Egiptu':/paszport/};
(async()=>{
 const b=await chromium.launch();let bledy=[],n=0;
 for(const os of ['ewa','jan']){
  const ctx=await b.newContext({viewport:{width:420,height:860}});
  await ctx.addInitScript(()=>{window.FAST=true});
  const p=await ctx.newPage(),js=[];let krok='';p.on('pageerror',e=>js.push(krok+': '+e.message));
  const nowa=async()=>{await p.goto(BAZA+'/aplikacja?osoba='+os+'&dzis=2026-11-30');await p.waitForFunction(()=>typeof TILES!=='undefined'&&typeof S!=='undefined',null,{timeout:15000});await p.waitForTimeout(300)};
  const sprawdz=async co=>{krok=co;await p.waitForTimeout(700);n++;
   const t=await p.evaluate(()=>(document.querySelector('#chat .msgs')||{}).innerText||'');
   const m=t.match(ZAKAZANE);if(m)bledy.push(os+' / '+co+': „'+m[0]+'”');
   // pierwsza podpowiedź pod odpowiedzią, o jeden krok głębiej (bez kart z potwierdzeniem)
   krok=co+' → podpowiedź';const chip=await p.evaluate(()=>{const c=[...document.querySelectorAll('#chat .chips button')].pop();if(!c)return '';c.click();return c.innerText});
   if(chip){await p.waitForTimeout(700);const t2=await p.evaluate(()=>(document.querySelector('#chat .msgs')||{}).innerText||'');
    const m2=t2.match(ZAKAZANE);if(m2)bledy.push(os+' / '+co+' → '+chip+': „'+m2[0]+'”')}};
  await nowa();const nt=await p.evaluate(()=>TILES.length);
  for(let i=0;i<nt;i++){await nowa();await p.evaluate(i=>{const x=TILES[i];startTopic(x.q||x.h,()=>S[x.k](x.p))},i);await sprawdz('sprawa '+i)}
  for(const [co,sel] of [['koperta','#mailBtn'],['mikrofon','#mic'],['aparat','#cam']]){await nowa();await p.evaluate(s=>document.querySelector(s).click(),sel);await p.waitForTimeout(co==='mikrofon'?2200:0);await sprawdz(co)}
  for(const s of await p.evaluate(()=>OS.sugg.map(s=>s[0]))){await nowa();await p.evaluate(s=>send(s),s);await p.waitForTimeout(700);
   if(OCZEK[s]&&!OCZEK[s].test(await p.evaluate(()=>document.querySelector('#chat .msgs').innerText)))bledy.push(os+' / sugestia „'+s+'”: zła odpowiedź');
   await sprawdz('sugestia „'+s+'”')}
  for(const d of await p.evaluate(()=>DOCS.map(d=>d.id))){
   await nowa();await p.evaluate(d=>openDoc(d),d);await p.waitForTimeout(300);
   const ile=await p.evaluate(()=>document.querySelectorAll('#detail [data-k],#detail .quick button').length);
   for(let k=0;k<ile;k++){await nowa();await p.evaluate(d=>openDoc(d),d);await p.waitForTimeout(300);
    const lbl=await p.evaluate(k=>{const b=[...document.querySelectorAll('#detail [data-k],#detail .quick button')][k];if(!b||b.dataset.a==='qr')return '';b.click();return b.innerText.replace(/\s+/g,' ').trim()},k);
    if(lbl)await sprawdz(d+': '+lbl.slice(0,40))}
  }
  js.forEach(e=>bledy.push(os+' / błąd JS: '+e));
  await ctx.close();
 }
 await b.close();
 console.log('sprawdzonych ścieżek: '+n);
 if(bledy.length){console.log('BŁĘDY:\n'+bledy.join('\n'));process.exit(1)}
 console.log('ok');
})();
