// Run with: node scripts/smoke.mjs https://sudipkumar.com (or https://<preview>.sudipkumr.pages.dev)
// Requires playwright-core and CHROMIUM_BIN. Browser checks are read-only.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const base=process.argv[2];
if (!base || !/^https:\/\/(?:sudipkumar\.com|[a-z0-9-]+\.sudipkumr\.pages\.dev)$/.test(base)) throw Error('Pass the primary domain or an isolated portfolio preview');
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
 assert.deepEqual(errors,[]);console.log({uniqueTitles:titles.size,uniqueDescriptions:descriptions.size,rows,fresh,errors});
}finally{await browser.close()}
