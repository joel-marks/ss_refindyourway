// Dev-only (D32). Run after `npm run build`: node scripts/verify-arrow-circle.mjs
// Measures the arrow's drawn ink against the circle centre (must be within 1px), all four directions, at 390 and 1440.
import { chromium } from 'playwright';
import http from 'node:http';
import { mkdirSync, createReadStream, existsSync, statSync } from 'node:fs';
import path from 'node:path';
const ROOT=path.resolve('dist');
const OUT=process.env.SHOT_DIR||'/tmp/arrow-shots';
mkdirSync(OUT,{recursive:true});const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.woff2':'font/woff2'};
const server=http.createServer((q,r)=>{let p=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]));if(existsSync(p)&&statSync(p).isDirectory())p=path.join(p,'index.html');if(!existsSync(p)){r.writeHead(404);r.end();return;}r.writeHead(200,{'content-type':types[path.extname(p)]||'application/octet-stream'});createReadStream(p).pipe(r);});
await new Promise(r=>server.listen(4399,r));
const b=await chromium.launch();
let fail=0;
for(const route of ['/','/training/','/i-is-for-instead/']) for(const w of [390,1440]){
  const page=await b.newPage({viewport:{width:w,height:900},deviceScaleFactor:8});
  await page.goto('http://localhost:4399'+route,{waitUntil:'networkidle'});
  await page.evaluate(()=>window.scrollTo(0,2000));
  await page.waitForTimeout(600);
  for(const dir of ['up','right','down','left']){
    await page.evaluate(d=>document.querySelector('.arrow-circle').dataset.direction=d,dir);
    await page.mouse.move(0,0);
    const box=await page.locator('.arrow-circle').boundingBox();
    const file=`${OUT}/${(route.replace(/\//g,'')||'home')}-${w}-${dir}.png`;
    await page.screenshot({path:file,clip:{x:box.x-4,y:box.y-4,width:box.width+8,height:box.height+8}});
    const {readFileSync}=await import('node:fs');
    const b64=readFileSync(file).toString('base64');
    const S=8,Rn=box.width/2-6;
    const r=await page.evaluate(async([b64,S,Rn])=>{const im=new Image();im.src='data:image/png;base64,'+b64;await im.decode();const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.drawImage(im,0,0);const d=g.getImageData(0,0,c.width,c.height).data;let x0=1e9,y0=1e9,x1=-1,y1=-1;const cx=c.width/2,cy=c.height/2,R=Rn*S;for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++){const i=(y*c.width+x)*4;if(d[i]>200&&d[i+1]>200&&d[i+2]>200&&(x-cx)**2+(y-cy)**2<R*R){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}}return {x0,x1,y0,y1,cx,cy};},[b64,S,Rn]);
    const dx=((r.x0+r.x1+1)/2-r.cx)/S,dy=((r.y0+r.y1+1)/2-r.cy)/S;
    const x0=r.x0,x1=r.x1,y0=r.y0,y1=r.y1;
    const ok=Math.abs(dx)<=1&&Math.abs(dy)<=1;if(!ok)fail++;
    console.log(route,w,dir,`ink ${(x1-x0+1)/S}x${(y1-y0+1)/S}px offset dx=${dx.toFixed(2)} dy=${dy.toFixed(2)}`,ok?'OK':'FAIL');
  }
  await page.close();
}
await b.close();server.close();console.log(fail?'FAILURES '+fail:'ALL OK');
