import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
import sharp from 'sharp';
const routes=['/','/our-life','/vocations','/in-new-zealand','/our-story','/contact','/our-story/our-founder','/safeguarding','/in-new-zealand/meet-the-brothers','/in-new-zealand/pray-with-us','/vocations/come-and-see','/donate','/privacy'];
const widths=[1440,1280,1024,768,430,390,320];
const base=process.env.REVIEW_URL||'http://127.0.0.1:3100';
const out='artifacts/photo-audit/qa';fs.mkdirSync(out,{recursive:true});
const browser=await chromium.launch();const context=await browser.newContext();const page=await context.newPage();
await page.addInitScript(()=>{window.__reviewCLS=0;new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.__reviewCLS+=e.value;}).observe({type:'layout-shift',buffered:true});});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
const records=[];const accessibility=[];
for(const width of widths){await page.setViewportSize({width,height:900});for(const route of routes){
 const response=await page.goto(base+route);await page.evaluate(async()=>{for(const img of document.images){img.loading='eager';}await Promise.all(Array.from(document.images).map(img=>img.decode().catch(()=>{})));});
 const layout=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,h1:document.querySelectorAll('main h1').length,brokenImages:Array.from(document.images).filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src),cls:window.__reviewCLS,imageTransfer:performance.getEntriesByType('resource').filter(r=>r.initiatorType==='img').reduce((n,r)=>n+r.transferSize,0),photographs:Array.from(document.querySelectorAll('.community-photo img')).map(img=>{const r=img.getBoundingClientRect();return {alt:img.alt,src:img.currentSrc,width:r.width,height:r.height,ratioError:Math.abs(r.width/r.height-Number(img.getAttribute('width'))/Number(img.getAttribute('height'))),objectFit:getComputedStyle(img).objectFit};})}));
 const robots=await response.headerValue('x-robots-tag');
 const slug=route==='/'?'home':route.slice(1).replaceAll('/','-');
 await page.screenshot({path:`${out}/${slug}-${width}.png`,fullPage:true});
 const photos=page.locator('.community-photo');
 for(let i=0;i<await photos.count();i++) await photos.nth(i).screenshot({path:`${out}/photo-${slug}-${width}-${i+1}.png`});
 records.push({route,width,status:response.status(),robots,...layout});
 if(width===1440){const axe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();accessibility.push({route,violations:axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.length}))});}
}}
await browser.close();
fs.writeFileSync(`${out}/results.json`,JSON.stringify({records,accessibility,errors},null,2));
for(const width of [1440,390]){for(let n=0;n<routes.length;n+=3){const layers=[];let height=0;for(let j=0;j<Math.min(3,routes.length-n);j++){const route=routes[n+j];const slug=route==='/'?'home':route.slice(1).replaceAll('/','-');const buf=await sharp(`${out}/${slug}-${width}.png`).resize({width:340}).png().toBuffer();const m=await sharp(buf).metadata();height=Math.max(height,m.height+40);layers.push({input:buf,left:j*360,top:40});layers.push({input:Buffer.from(`<svg width="340" height="40"><rect width="340" height="40" fill="#ddd"/><text x="8" y="26" font-family="Arial" font-size="15">${route}</text></svg>`),left:j*360,top:0});}await sharp({create:{width:1080,height,channels:3,background:'#ddd'}}).composite(layers).jpeg({quality:85}).toFile(`${out}/sheet-${width}-${n/3+1}.jpg`);}}
const failed=records.filter(r=>r.status!==200||r.h1!==1||r.overflow>1||r.brokenImages.length||!['noindex','nofollow','noarchive'].every(v=>r.robots?.includes(v))||r.cls>0.1||r.photographs.some(p=>p.ratioError>0.01));
console.log(JSON.stringify({viewports:records.length,failed,accessibility,errors,maxCLS:Math.max(...records.map(r=>r.cls)),maxImageTransfer:Math.max(...records.map(r=>r.imageTransfer))},null,2));
if(failed.length||errors.length||accessibility.some(r=>r.violations.length))process.exitCode=1;
