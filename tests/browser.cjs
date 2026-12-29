const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const http=require('node:http');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'../site'),prefix='/container-query-specimen-room/';
const files=new Set(fs.readdirSync(root,{recursive:true}).filter(x=>fs.statSync(path.join(root,x)).isFile()));
const mime={'.html':'text/html','.mjs':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.txt':'text/plain','.xml':'application/xml'};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,'http://localhost');
  let name=u.pathname.startsWith(prefix)?u.pathname.slice(prefix.length):'';
  if(u.pathname===prefix)name='index.html';
  const ok=files.has(name);if(!ok)name='404.html';
  res.writeHead(ok?200:404,{'Content-Type':mime[path.extname(name)]||'text/plain'});
  res.end(fs.readFileSync(path.join(root,name)));
});
async function text(page,id,value){assert.equal(await page.locator('#'+id).textContent(),String(value),id);}
async function read(page,k,w){
 const a=await page.locator('#frame-'+k).evaluate(el=>{let c=el.querySelector('article'),img=c.querySelector('img'),copy=c.querySelector('.copy'),title=c.querySelector('h3'),r=el.getBoundingClientRect(),i=img.getBoundingClientRect(),p=copy.getBoundingClientRect(),s=getComputedStyle(c);return {w:r.width,ctype:getComputedStyle(el).containerType,cname:getComputedStyle(el).containerName,mode:s.getPropertyValue('--specimen-mode').trim(),dir:s.flexDirection,gap:parseFloat(s.gap),font:parseFloat(getComputedStyle(title).fontSize),aw:i.width,cw:p.width,ax:i.x-r.x,ay:i.y-r.y,cx:p.x-r.x,cy:p.y-r.y,ah:i.height}});
 const mode=w<240?'compact':w<360?'study':'gallery',dir=w<240?'column':'row',art=w<240?w-24:w<360?84:120,gap=w<360?10:16,copy=w<240?w-24:w-24-art-gap,font=w<360?18:23;
 assert.equal(a.w,w);assert.equal(a.ctype,'inline-size');assert.equal(a.cname,'room');assert.equal(a.mode,mode);assert.equal(a.dir,dir);assert.equal(a.gap,gap);assert.equal(a.font,font);
 assert.ok(Math.abs(a.aw-art)<.2);assert.ok(Math.abs(a.cw-copy)<.2);assert.ok(Math.abs(a.ax-12)<.2);assert.ok(Math.abs(a.ay-12)<.2);assert.equal(a.ah,84);
 if(dir==='column'){assert.ok(Math.abs(a.cx-a.ax)<.2);assert.ok(Math.abs(a.cy-a.ay-a.ah-gap)<.2);}else{assert.ok(Math.abs(a.cy-a.ay)<.2);assert.ok(Math.abs(a.cx-a.ax-art-gap)<.2);}
 await text(page,'size-'+k,w+' px');await text(page,'mode-'+k,mode);await text(page,'model-'+k,mode);await text(page,'match-'+k,'Matches model');await text(page,'geometry-'+k,art+' / '+copy+' px · '+dir+' / '+gap+' gap / '+font+' title');assert.equal(await page.locator('#'+k).inputValue(),String(w));return a;
}
async function pair(page,a,b){await read(page,'a',a);await read(page,'b',b);}
async function journey(browser,url,width,motion){
 const ctx=await browser.newContext({viewport:{width,height:900},hasTouch:width<=390,reducedMotion:motion}),page=await ctx.newPage(),errors=[],outside=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith(url))outside.push(r.url());});
 for(const p of ['', 'archive.html','method.html','privacy.html']){assert.equal((await page.goto(url+p)).status(),200);assert.equal(await page.locator('h1').count(),1);assert.equal(await page.locator('img').evaluateAll(a=>a.every(e=>e.complete&&e.naturalWidth>0)),true);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);}
 assert.equal((await page.goto(url+'lab.html')).status(),200);await page.waitForFunction(()=>document.getElementById('match-a').textContent==='Matches model');await pair(page,200,240);await text(page,'applied','200 / 240 px');
 await page.locator('#a').fill('239');await pair(page,239,240);await page.locator('#a').focus();await page.keyboard.press('ArrowRight');await pair(page,240,240);await page.keyboard.press('ArrowRight');await pair(page,241,240);
 await page.locator('#b').focus();await page.keyboard.press('ArrowLeft');await pair(page,241,239);await text(page,'applied','200 / 240 px');
 if(width<=390)await page.locator('#apply').tap();else{await page.locator('#apply').focus();await page.keyboard.press('Enter');}await text(page,'applied','241 / 239 px');
 const cap=Number(await page.locator('#a').getAttribute('max'));assert.ok(cap>=240&&cap<=540);
 if(cap>=360){await page.locator('#a').fill('359');await pair(page,359,239);await page.locator('#a').focus();await page.keyboard.press('ArrowRight');await pair(page,360,239);if(cap>=361){await page.keyboard.press('ArrowRight');await pair(page,361,239);}}
 await page.locator('#a').focus();await page.keyboard.press('End');await pair(page,cap,239);await page.locator('#b').focus();await page.keyboard.press('Home');await pair(page,cap,160);await page.locator('#apply').click();await text(page,'applied',cap+' / 160 px');
 await page.locator('#b').fill('240');await pair(page,cap,240);await page.locator('#restore').click();await pair(page,cap,160);await page.locator('#undo').click();await pair(page,241,239);await text(page,'history',1);await page.locator('#reset').click();await pair(page,200,240);await text(page,'history',0);assert.ok(await page.locator('#undo').isDisabled());
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);assert.equal(await page.locator('img').evaluateAll(a=>a.every(e=>e.complete&&e.naturalWidth>0)),true);assert.equal((await page.goto(url+'missing')).status(),404);assert.equal(await page.locator('h1').textContent(),'Missing room.');assert.deepEqual(errors,[]);assert.deepEqual(outside,[]);await ctx.close();console.log('Passed independent container queries',width,motion);
}
(async()=>{await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const url='http://127.0.0.1:'+server.address().port+prefix;let browser;try{browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']});for(const width of [320,390,768,1440])for(const motion of ['reduce','no-preference'])await journey(browser,url,width,motion);}finally{if(browser)await browser.close();server.close();}})().catch(e=>{console.error(e);process.exitCode=1});
