// Run with: node scripts/smoke.mjs https://sudipkumar.com (or https://<preview>.sudipkumr.pages.dev,
// or http://localhost:4173 after `npm run build && npm run preview`)
// Requires playwright-core and CHROMIUM_BIN. Browser checks are read-only.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const base=process.argv[2];
if (!base || !/^(?:https:\/\/(?:sudipkumar\.com|[a-z0-9-]+\.sudipkumr\.pages\.dev)|http:\/\/localhost:\d+)$/.test(base)) throw Error('Pass the primary domain or an isolated portfolio preview');
const routes=['/', '/projects','/case-study/shopify-seo'];
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BIN,args:['--disable-webgl']});
try {
 const p=await browser.newPage({viewport:{width:1440,height:920}, reducedMotion:'no-preference'});
 p.setDefaultTimeout(10000);
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.route('**/*',r=>r.request().method()==='GET'?r.continue():r.abort());
 for(const path of routes){
  const r=await p.goto(base+path,{waitUntil:'domcontentloaded'});
  assert.equal(r.status(),200);await p.waitForSelector('.hire-button');await p.waitForTimeout(600);
  assert.equal(await p.locator('h1').count(),1);
  assert(await p.evaluate(()=>matchMedia('(any-pointer:fine)').matches&&!document.createElement('canvas').getContext('webgl')));
 }
 assert.deepEqual(errors,[]);console.log('WebGL disabled: all 3 routes remain visible');
 await p.setViewportSize({width:390,height:844});
 await p.goto(base+'/projects');await p.waitForSelector('main a[href^="/case-study/"]');
 const links=await p.locator('main a[href^="/case-study/"]').evaluateAll(nodes=>nodes.map(n=>n.pathname));
 assert.equal(new Set(links).size,9);assert.equal(await p.locator('[aria-roledescription="carousel"]').count(),0);
 const titles=new Set(),descriptions=new Set();let fresh=0,rows=0;
 for(const path of ['/', '/projects', ...links]){
  await p.goto(base+path,{waitUntil:'domcontentloaded'});await p.waitForSelector('.hire-button');await p.waitForTimeout(350);
  titles.add(await p.title());descriptions.add(await p.locator('meta[name="description"]').getAttribute('content'));
  assert.equal(await p.locator('link[rel=canonical]').getAttribute('href'),'https://sudipkumar.com'+path);
  assert.equal(await p.locator('#profile-jsonld').count(),path==='/'?1:0);
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  if(path==='/projects')continue;
  assert(!(await p.locator('form').evaluate(f=>f.checkValidity())));
  assert.equal(await p.locator('a[href^="tel:"]').count(),1);
  const phone=await p.locator('a[href^="tel:"]').evaluate(a=>[a.getAttribute('href'),a.textContent]);
  assert.equal(phone[0],'tel:'+phone[1].replace(/\s/g,''),`${path}: phone link must dial the number shown`);
  if(path==='/')continue;
  const body=await p.locator('body').innerText();
  assert(!/Our Methodology|financial industry|Week 11-12|Featured Publications|HARO Link Building Technique/.test(body));
  const data=await p.locator('tbody tr').evaluateAll(tr=>tr.map(r=>Array.from(r.cells,c=>c.innerText.trim())));
  assert.equal(data.length,10);rows+=data.length;
  for(const [,start,end,delta] of data){
    if(start==='Not ranking'){assert.equal(delta,`New at #${end}`);fresh++;}
    else assert.equal(Number(delta),Number(start)-Number(end));
  }
  if(path.endsWith('programmatic-seo'))assert.match(body,/Brackets mark variable parts/);
 }
 assert.equal(titles.size,11);assert.equal(descriptions.size,11);assert.equal(fresh,21);
 assert.equal(await p.locator('.hire-button').getAttribute('href'),'/meet');await p.getByRole('button',{name:'Toggle Menu'}).click();await p.locator('header nav:visible a[href$="#contact"]').click();await p.waitForURL(base+'/#contact');await p.waitForSelector('#profile-jsonld',{state:'attached'});
 assert.equal(await p.locator('link[rel=canonical]').getAttribute('href'),'https://sudipkumar.com/');
 // Moving between pages starts at the top, Back returns to where the visitor was, and #section links reach their section.
 const y=()=>p.evaluate(()=>Math.round(scrollY));
 const reaches=async(id,label)=>{
  await p.waitForFunction(id=>{const t=document.getElementById(id)?.getBoundingClientRect().top;return t>=0&&t<200},id,{timeout:4000}).catch(()=>{throw Error(`${label}: #${id} is not at the top of the screen`)});
 };
 await p.goto(base+'/projects');await p.waitForSelector('.hire-button');
 const card=p.locator('main a[href="/case-study/shopify-seo"]');await card.scrollIntoViewIfNeeded();
 await p.waitForTimeout(500);const before=await y();assert(before>500);
 await card.click();await p.waitForURL('**/case-study/shopify-seo');await p.waitForTimeout(600);
 assert.equal(await y(),0,'case study opened from /projects must start at the top');
 await p.goBack();await p.waitForTimeout(300);const after=await y();assert(Math.abs(after-before)<50,`Back must restore the scroll position (left at ${before}, returned to ${after})`);
 await p.goto(base+'/case-study/shopify-seo');await p.locator('main').getByRole('link',{name:'Back to Projects'}).click();await reaches('projects','Back to Projects');
 for(const id of ['contact','projects']){await p.goto('about:blank');await p.goto(base+'/#'+id);await p.waitForSelector('.hire-button');await p.waitForTimeout(800);await reaches(id,`/#${id}`);}

 // The HTML itself must carry the page: same content with JavaScript off, and visible.
 const off=await (await browser.newContext({javaScriptEnabled:false})).newPage();
 const words=t=>t.split(/\s+/).filter(Boolean).length;
 const counts={};
 for(const path of ['/', '/projects', ...links]){
  await p.goto(base+path);await p.waitForSelector('.hire-button');await p.waitForTimeout(500);await off.goto(base+path);
  const [live,plain]=[words(await p.locator('main').innerText()),words(await off.locator('main').innerText())];
  counts[path]=plain;
  assert(plain>=live*.95,`${path}: ${plain} words without JavaScript, ${live} with`);
  assert.equal(await off.locator('h1').count(),1);assert.equal(await off.locator('h1').innerText(),await p.locator('h1').innerText());
  assert.equal(await off.locator('main [style*="opacity:0"], main [style*="opacity: 0"]').count(),0,`${path}: content is hidden without JavaScript`);
 }
 console.log('Words without JavaScript:',counts);
 assert.deepEqual(errors,[]);console.log({uniqueTitles:titles.size,uniqueDescriptions:descriptions.size,rows,fresh,errors});
}finally{await browser.close()}
