import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';
const dir='artifacts/photo-audit/candidates';
const browser=await chromium.launch();const page=await browser.newPage();const results=[];
for(const width of [1440,1280,1024,768,430,390,320]){
 await page.setViewportSize({width,height:900});await page.goto(pathToFileURL(path.resolve(dir,'index.html')).href);
 await page.evaluate(async()=>Promise.all([...document.images].map(i=>i.decode())));
 const images=await page.locator('img').evaluateAll(list=>list.map(i=>({alt:i.alt,naturalWidth:i.naturalWidth,width:i.getBoundingClientRect().width,height:i.getBoundingClientRect().height,ratioError:Math.abs(i.getBoundingClientRect().width/i.getBoundingClientRect().height-i.naturalWidth/i.naturalHeight)})));
 results.push({width,overflow:await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth),images});
 for(let i=0;i<images.length;i++)await page.locator('figure').nth(i).screenshot({path:`${dir}/crop-${width}-${i+1}.png`});
}
await browser.close();fs.writeFileSync(`${dir}/crop-qa.json`,JSON.stringify(results,null,2));
const layers=[];let top=0;
for(const width of [1440,1280,1024,768,430,390,320]){let h=0;for(let i=1;i<=4;i++){const buf=await sharp(`${dir}/crop-${width}-${i}.png`).resize({width:280}).png().toBuffer();const m=await sharp(buf).metadata();layers.push({input:buf,left:(i-1)*300,top});h=Math.max(h,m.height);}top+=h+20;}
await sharp({create:{width:1200,height:top,channels:3,background:'#ddd'}}).composite(layers).jpeg({quality:90}).toFile(`${dir}/crop-review.jpg`);
console.log({checks:results.length*4,failures:results.filter(r=>r.overflow>1||r.images.some(i=>i.ratioError>0.002||!i.naturalWidth))});
