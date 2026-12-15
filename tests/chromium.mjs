import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {mkdir,readFile} from 'node:fs/promises';
import {join,resolve,sep} from 'node:path';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const root=resolve('dist');
const server=createServer(async(req,res)=>{
 try{
  const route=new URL(req.url,'http://127.0.0.1').pathname;
  const file=resolve(root,'.'+route+(route.endsWith('/')?'index.html':''));
  if(!file.startsWith(root+sep))return res.writeHead(404).end();
  const ext=file.split('.').at(-1);
  res.setHeader('Content-Type',({html:'text/html',css:'text/css',js:'text/javascript',svg:'image/svg+xml'})[ext]||'text/plain');
  res.end(await readFile(file));
 }catch{res.writeHead(404).end()}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const base='http://127.0.0.1:'+server.address().port;
const proof=process.env.PROJECT_EVIDENCE;
if(proof)await mkdir(proof,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_BIN,args:['--no-sandbox']});
const errors=[];

const slugs=['exposure-dial','view-cone','crop-lens','scan-plate','light-proof','density-stack','focus-rack','exposure-balance','interval-register','field-wedge'];
const edits=[
 ['view-cone','Focal length (mm)','36',/Horizontal 53\.13° · vertical 36\.87°/],
 ['crop-lens','Reference width (mm)','23.5',/1\.306× diagonal factor|reference equivalent/],
 ['scan-plate','Scan pixels per inch','1200',/1701 × 1134 px/],
 ['light-proof','Blue transmission (%)','12',/Modeled swatch rgb\(/],
 ['density-stack','Front filter (stops)','2',/4\.00 stops · 6\.250% throughput · 64\.0000 ms/],
 ['focus-rack','Far subject (m)','3',/0\.90.*3\.00 m/],
 ['exposure-balance','New ISO','200',/16\.000 ms matched shutter · 1\.00 stops/],
 ['interval-register','Exposures','4',/13\.000 s elapsed · 4\.000 s open · 9\.000 s idle/],
 ['field-wedge','Focus distance (m)','1',/Near 0\.92 m · far 1\.10 m/]
];
try{
 const p=await browser.newPage({viewport:{width:1270,height:1000}});p.on('pageerror',e=>errors.push(String(e)));
 assert.equal((await p.goto(base+'/')).status(),200);
 assert.deepEqual(await (await p.request.get(base+'/version.json')).json(),{version:'1.0.0',sha:process.env.GITHUB_SHA??null});
 const dial=p.locator('iris-exposure-dial'),range=dial.getByRole('slider',{name:'APERTURE OPENING'}),stage=dial.locator('.stage');
 assert.equal(await dial.locator('#iris path').count(),8);
 assert.equal(await dial.getByRole('button',{name:'Sound off'}).getAttribute('aria-pressed'),'false');
 await dial.evaluate(e=>{window.phases=[];const d=e.shadowRoot.querySelector('.stage');new MutationObserver(()=>phases.push(d.dataset.phase)).observe(d,{attributes:true,attributeFilter:['data-phase']});window.commits=[];e.addEventListener('iris-record',v=>commits.push(v.detail.millimeters))});
 const before=await dial.locator('#iris path').first().getAttribute('d');
 await range.press('ArrowRight');assert.notEqual(await dial.locator('#iris path').first().getAttribute('d'),before);
 const lens=await dial.locator('#lens-hit').boundingBox(),x=lens.x+lens.width/2,y=lens.y+lens.height/2;
 await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+24,y,{steps:5});await p.mouse.up();
 const v=await dial.evaluate(e=>e.value);
 assert.ok(v.draft>6.5&&v.recorded===null,JSON.stringify(v));
 const shutter=await dial.locator('#shutter-hit').boundingBox(),sx=shutter.x+shutter.width/2,sy=shutter.y+shutter.height/2;
 await p.mouse.move(sx,sy);await p.mouse.down();assert.equal(await stage.getAttribute('data-phase'),'compress');
 await p.mouse.up();assert.equal(await stage.getAttribute('data-phase'),'rest');
 assert.deepEqual(await p.evaluate(()=>commits),[]);
 if(proof)await stage.screenshot({path:join(proof,'dial-01-rest.png')});
 await p.mouse.move(sx,sy);await p.mouse.down();
 await p.waitForFunction(()=>Number(document.querySelector('iris-exposure-dial').shadowRoot.querySelector('#heldRing').style.strokeDashoffset)<70);
 if(proof)await stage.screenshot({path:join(proof,'dial-02-compression.png'),animations:'allow'});
 await p.waitForFunction(()=>document.querySelector('iris-exposure-dial').shadowRoot.querySelector('.stage').dataset.phase==='expose');
 const optic=await dial.evaluate(async e=>{
   const root=e.shadowRoot;const bloom=root.querySelector('.bloom'),object=root.querySelector('.membrane');
   const b=bloom.getAnimations().find(a=>a.animationName==='flash'),r=object.getAnimations().find(a=>a.animationName==='rebound');
   if(!b||!r)throw Error('Missing named optical layers');
   b.pause();r.pause();await Promise.all([b.ready,r.ready]);b.currentTime=72;r.currentTime=280;
   return {bloom:Number(getComputedStyle(bloom).opacity),rebound:new DOMMatrix(getComputedStyle(object).transform).a};
 });
 assert.ok(optic.bloom>.78&&optic.rebound>1.024,JSON.stringify(optic));
 if(proof)await stage.screenshot({path:join(proof,'dial-03-exposure.png'),animations:'allow'});
 await p.mouse.up();await p.waitForFunction(()=>document.querySelector('iris-exposure-dial').shadowRoot.querySelector('.stage').dataset.phase==='settled');
 assert.deepEqual(await p.evaluate(()=>commits),[v.draft]);assert.ok((await p.evaluate(()=>phases)).includes('compress'));
 if(proof)await stage.screenshot({path:join(proof,'dial-04-settled.png')});
 await range.press('ArrowLeft');const changed=await dial.evaluate(e=>e.value);assert.notEqual(changed.draft,changed.recorded);
 await dial.getByRole('button',{name:'Record without holding'}).press('Enter');assert.equal((await dial.evaluate(e=>e.value)).recorded,changed.draft);
 const sibling=await p.evaluate(()=>{const n=document.createElement('iris-exposure-dial');document.body.append(n);const state=n.value;n.remove();return state});assert.deepEqual(sibling,{draft:5.6,recorded:null});
 for(const [slug,label,value,expected] of edits){
  const c=p.locator('iris-'+slug),f=c.getByLabel(label,{exact:true});
  const before=await c.locator('.geometry').evaluate(e=>e.innerHTML);await f.focus();await f.fill(value);
  assert.match(await c.getByRole('status').textContent(),expected);
  assert.notEqual(await c.locator('.geometry').evaluate(e=>e.innerHTML),before,slug+' did not change geometry');
 }
 if(proof)await p.screenshot({path:join(proof,'gallery-desktop.png'),fullPage:true});
 for(const slug of slugs){
  assert.equal((await p.goto(base+'/'+slug+'/')).status(),200);
  const tag='iris-'+slug;
  await p.locator(tag).locator('section').waitFor();
  assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('main > *')].filter(e=>e.tagName.includes('-')).map(e=>e.localName)),[tag]);
 }
 const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
 const m=await ctx.newPage();m.on('pageerror',e=>errors.push(String(e)));await m.goto(base+'/');
 const md=m.locator('iris-exposure-dial'),ms=md.locator('.stage');await ms.waitFor();
 const cdp=await ctx.newCDPSession(m);
 const mbox=await md.locator('#lens-hit').boundingBox(),mx=Math.round(mbox.x+mbox.width/2),my=Math.round(mbox.y+mbox.height/2);
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:mx,y:my}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:mx+22,y:my}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 assert.ok((await md.evaluate(e=>e.value)).draft>6);
 const mSh=await md.locator('#shutter-hit').boundingBox(),point={x:Math.round(mSh.x+mSh.width/2),y:Math.round(mSh.y+mSh.height/2)};
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]});
 await m.waitForFunction(()=>document.querySelector('iris-exposure-dial').shadowRoot.querySelector('.stage').dataset.phase==='settled');
 await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 assert.ok((await md.evaluate(e=>e.value)).recorded>6);assert.equal(await md.locator('.bloom').evaluate(e=>getComputedStyle(e).animationName),'none');
 for(const [slug,label,value,expected] of edits){const c=m.locator('iris-'+slug),f=c.getByLabel(label,{exact:true});await f.tap();await f.fill(value);assert.match(await c.getByRole('status').textContent(),expected)}
 assert.equal(await m.evaluate(()=>document.documentElement.scrollWidth),390);
 if(proof)await m.screenshot({path:join(proof,'gallery-390px-reduced.png'),fullPage:true});
 assert.equal((await m.goto(base+'/examples/studio-card/')).status(),200);
 const output=m.locator('#readout'),print=m.getByRole('button',{name:'Print studio card'});
 await m.locator('iris-density-stack').getByLabel('Front filter (stops)',{exact:true}).waitFor();
 assert.match(await output.textContent(),/Crop 1\.53×.*53\.7 mm.*5\.0 stops.*128\.0 ms/);
 const active=m.locator('iris-crop-lens').getByLabel('Active width (mm)',{exact:true});
 await active.fill('36');
 assert.match(await output.textContent(),/Crop 1\.10×.*128\.0 ms/);
 await active.fill('');
 assert.match(await output.textContent(),/Enter valid framing inputs.*128\.0 ms/);
 assert.equal(await print.isDisabled(),true);
 await active.fill('23.5');
 assert.equal(await print.isEnabled(),true);
 assert.equal(await m.evaluate(()=>document.documentElement.scrollWidth),390);
 await ctx.close();assert.deepEqual(errors,[]);
 console.log('Chromium verified 12 routes, all nine optical render updates, true desktop/touch drag and hold, optical pressure/exposure/settle, keyboard and reduced motion.');
}finally{await browser.close();server.close()}
