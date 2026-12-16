import { chromium } from 'playwright';
import fs from 'node:fs';
const base = process.env.REVIEW_URL || 'http://127.0.0.1:3100';
const phase = process.argv[2] || 'after';
const routes=['/','/our-life','/vocations','/vocations/come-and-see','/in-new-zealand','/our-story'];
const browser=await chromium.launch({headless:true});
const page=await browser.newPage({viewport:{width:1440,height:1000}});
const counts={};
for(const route of routes){
 await page.goto(base+route);
 counts[route]=await page.locator('main').evaluate(el=>{
  const copy=el.cloneNode(true);
  copy.querySelectorAll('aside,nav,form,[role="img"],.hero-field,figure').forEach(x=>x.remove());
  copy.querySelectorAll('p,h1,h2,h3,a,li,address,summary').forEach(x=>x.append(' '));
  return copy.textContent.replace(/→|↗/g,' ').trim().split(/\s+/).filter(Boolean).length;
 });
}
fs.mkdirSync('artifacts/photo-audit',{recursive:true});
fs.writeFileSync(`artifacts/photo-audit/${phase}-word-counts.json`,JSON.stringify(counts,null,2));
console.log(counts);
await page.goto(base);
await page.screenshot({path:`artifacts/photo-audit/${phase}-home.png`,fullPage:true});
await browser.close();
