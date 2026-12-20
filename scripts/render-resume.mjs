import { chromium } from 'playwright-core';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const b = await chromium.launch({executablePath: process.env.CHROMIUM_BIN});
try {
  const p = await b.newPage();
  await p.goto(pathToFileURL(resolve('scripts/resume.html')).href);
  await p.emulateMedia({media:'print'});
  const gaps=await p.locator('footer').evaluateAll(nodes=>nodes.map(el=>Math.floor(el.getBoundingClientRect().top-el.previousElementSibling.getBoundingClientRect().bottom)));
  console.log('Clearance above footer in pixels:',gaps);
  if(gaps.length!==2 || Math.min(...gaps)<12) throw Error('Check résumé layout');
  await p.pdf({path:process.argv[2] || 'public/Sudip-Kumar-Resume.pdf',printBackground:true,preferCSSPageSize:true});
} finally {await b.close()}
