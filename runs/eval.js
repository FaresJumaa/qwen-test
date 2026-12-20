const {chromium}=require('playwright');
const dir=process.argv[2];const out=process.argv[3];
(async()=>{
const b=await chromium.launch();const R={};
const ctx=await b.newContext({viewport:{width:1000,height:800},deviceScaleFactor:1});
const p=await ctx.newPage();const errs=[];
p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+dir+'/index.html');
R.no_console_errors=errs.length===0; R.errors=errs;
await p.screenshot({path:out+'/en.png',fullPage:true});
// search
const inputs=await p.$$eval('input',els=>els.map(e=>e.id+':'+e.type));
R.inputs=inputs;
const hasSearch=await p.evaluate(()=>!![...document.querySelectorAll('input')].find(i=>/search|doctor/i.test(i.id+i.placeholder+i.name))||!!document.querySelector('datalist'));
let found=false;
if(hasSearch){const el=await p.$('input[id*=doctor i],input[placeholder*=search i],input[list]');await el.fill('2');found=true;}
R.search_ui_exists=hasSearch;
await p.focus('#doctor');await p.keyboard.type('2');
R.select_typeahead_2=await p.$eval('#doctor',e=>e.value);
// validation
await p.click('#submitButton');
R.errors_shown=await p.$$eval('.error-message',e=>e.filter(x=>x.textContent.trim()).length);
const phoneTest=async v=>{await p.fill('#phone',v);await p.click('#submitButton');return (await p.textContent('#phoneError')).trim()!==''};
R.phone_bad_rejected=(await phoneTest('0612345678'))&&(await phoneTest('05123'))&&(await phoneTest('abc'));
R.phone_good_accepted=!(await phoneTest('0512345678'));
// full booking
await p.fill('#patientName','Test User');await p.fill('#phone','0512345678');
await p.selectOption('#doctor','002');await p.fill('#date','2027-01-15');await p.fill('#time','10:30');
await p.click('#submitButton');
R.row_added=await p.$$eval('#appointmentsList tr',e=>e.length);
R.localStorage_saved=await p.evaluate(()=>Object.values(localStorage).some(v=>v.includes('Test User')));
await p.reload();R.persist_after_reload=await p.$$eval('#appointmentsList tr',e=>e.filter(x=>x.textContent.includes('Test User')).length);
await p.click('#appointmentsList button');
R.delete_works=await p.$$eval('#appointmentsList tr',e=>e.filter(x=>x.textContent.includes('Test User')).length)===0 && await p.evaluate(()=>!Object.values(localStorage).some(v=>v.includes('Test User')));
// Arabic
await p.click('#langButton');
R.rtl=await p.evaluate(()=>document.documentElement.dir==='rtl'||document.body.dir==='rtl'||getComputedStyle(document.body).direction==='rtl');
R.ar_text=await p.textContent('h1');
await p.screenshot({path:out+'/ar.png',fullPage:true});
// 360
const p2=await (await b.newContext({viewport:{width:360,height:740},deviceScaleFactor:1})).newPage();
await p2.goto('file://'+dir+'/index.html');
R.no_hscroll_360=await p2.evaluate(()=>document.documentElement.scrollWidth<=360);
R.scrollWidth_360=await p2.evaluate(()=>document.documentElement.scrollWidth);
await p2.screenshot({path:out+'/mobile360.png',fullPage:true});
console.log(JSON.stringify(R,null,1));await b.close();})();
