import { chromium } from 'playwright';
import fs from 'node:fs';
const browser=await chromium.launch();
const records=[];
for(const [width,dpr] of [[1440,1],[390,2]]) for(const route of ['/','/our-life','/vocations','/vocations/come-and-see']) {
 const context=await browser.newContext({viewport:{width,height:900},deviceScaleFactor:dpr});
 const page=await context.newPage();
 await page.goto((process.env.REVIEW_URL||'http://127.0.0.1:3100')+route);
 const loading=await page.locator('.community-photo img').evaluateAll(imgs=>imgs.map(i=>({alt:i.alt,loading:i.loading,fetchPriority:i.fetchPriority})));
 await page.evaluate(async()=>{for(const i of document.querySelectorAll('.community-photo img')) i.loading='eager';await Promise.all(Array.from(document.images).map(i=>i.decode().catch(()=>{})));});
 const photographs=await page.evaluate(()=>Array.from(document.querySelectorAll('.community-photo img')).map(i=>{const r=performance.getEntriesByName(i.currentSrc)[0];return {alt:i.alt,renderedWidth:i.getBoundingClientRect().width,encodedBodySize:r?.encodedBodySize??null,transferSize:r?.transferSize??null,src:i.currentSrc};}));
 records.push({route,width,dpr,loading,photographs,totalPhotoBytes:photographs.reduce((n,p)=>n+(p.encodedBodySize||0),0)});
 await context.close();
}
await browser.close();
fs.writeFileSync('artifacts/photo-audit/photo-performance.json',JSON.stringify(records,null,2));
console.log(JSON.stringify(records.map(({route,width,totalPhotoBytes,loading})=>({route,width,totalPhotoBytes,loading})),null,2));
