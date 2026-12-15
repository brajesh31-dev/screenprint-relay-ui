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

const slugs=['timeline','crop','frames','slate','dialogue','contact','caption','contrast','names','cue'];
try{
 const p=await browser.newPage({viewport:{width:1280,height:1020}});p.on('pageerror',e=>errors.push(String(e)));
 assert.equal((await p.goto(base+'/')).status(),200);
 assert.deepEqual(await (await p.request.get(base+'/version.json')).json(),{version:'1.0.0',sha:process.env.GITHUB_SHA??null});
 const t=p.locator('relay-timeline'),duration=t.getByRole('spinbutton',{name:'Selected frame duration (ms)'});
 await t.getByRole('button',{name:'Flare'}).press('ArrowRight');assert.equal(await duration.inputValue(),'950');
 await t.getByRole('button',{name:'Move earlier'}).press('Enter');
 assert.match(await t.getByRole('status').textContent(),/Moved to slot 1/);
 assert.deepEqual((await t.evaluate(e=>e.value)).map(f=>f.id),['flare','coil','cut']);
 await duration.press('Escape');
 assert.deepEqual(await t.locator('.rail button').allTextContents(),['Flare','Coil','Cut']);
 await t.getByRole('button',{name:'Coil'}).click();await t.getByRole('button',{name:'Move earlier'}).click();await duration.fill('620');
 await t.getByRole('button',{name:'Save sequence'}).press('Enter');
 assert.deepEqual((await t.evaluate(e=>e.value)).map(f=>[f.id,f.duration]),[['coil',620],['flare',700],['cut',450]]);
 await t.getByRole('button',{name:'Play draft'}).press('Enter');
 await p.waitForFunction(()=>{const s=document.querySelector('relay-timeline').shadowRoot.querySelector('svg');return s.dataset.frame==='coil'&&Number(s.style.getPropertyValue('--progress'))>0});
 await p.waitForFunction(()=>document.querySelector('relay-timeline').shadowRoot.querySelector('svg').dataset.frame==='flare');
 assert.ok(await t.locator('.ghost path').count());
 if(proof)await p.screenshot({path:join(proof,'storyboard-playback.png'),fullPage:true});
 await p.waitForFunction(()=>document.querySelector('relay-timeline').shadowRoot.querySelector('[role=status]').textContent.includes('Playback complete.'));
 assert.equal(await t.locator('svg').getAttribute('data-frame'),'cut');
 assert.equal(await t.locator('svg').evaluate(e=>e.style.getPropertyValue('--progress')),'1');
 const tests=[
  ['crop','Ratio width','8',/Crop 1440 × 900/],
  ['frames','Last frame (inclusive)','47',/48 frames.*48\/24/],
  ['slate','Shot','12',/SCA12-SH012-TK02/],
  ['dialogue','Seconds available','2',/budget 4/],
  ['contact','Panels','25',/3 sheets.*11 empty/],
  ['caption','Characters per line','8',/Too long:|Outside\nthe/],
  ['contrast','Background ink (#RRGGBB)','#1b1752',/1\.00:1.*normal AA fail/],
  ['names','Starting number','8',/reel-b0008\.png/],
  ['cue','Cue frame (start of B)','20',/4–19 \(16 frames\) \/ 20–47 \(28 frames\)/]
 ];
 for(const [slug,label,n,expect] of tests){
  const scope=p.locator('relay-'+slug);await scope.getByLabel(label,{exact:true}).fill(n);assert.match(await scope.getByRole('status').textContent(),expect);
 }
 if(proof)await p.screenshot({path:join(proof,'gallery-desktop.png'),fullPage:true});
 for(const slug of slugs){
  assert.equal((await p.goto(base+'/'+slug+'/')).status(),200);
  const tag='relay-'+slug;await p.locator(tag).locator('h2').waitFor();
  assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('main > *')].filter(e=>e.tagName.includes('-')).map(e=>e.localName)),[tag]);
 }
 const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
 const m=await ctx.newPage();m.on('pageerror',e=>errors.push(String(e)));await m.goto(base+'/');
 const mt=m.locator('relay-timeline');await mt.getByRole('button',{name:'Cut'}).tap();
 await mt.getByRole('button',{name:'Move earlier'}).tap();await mt.getByRole('button',{name:'Save sequence'}).tap();
 assert.deepEqual((await mt.evaluate(e=>e.value)).map(f=>f.id),['flare','cut','coil']);
 await mt.getByRole('button',{name:'Play draft'}).tap();
 assert.equal(await mt.locator('.aperture').evaluate(e=>getComputedStyle(e).animationName),'none');
 await mt.getByRole('button',{name:'Stop preview'}).tap();
 assert.equal(await m.evaluate(()=>document.documentElement.scrollWidth),390);
 if(proof)await m.screenshot({path:join(proof,'gallery-mobile-reduced.png'),fullPage:true});
 await ctx.close();assert.deepEqual(errors,[]);
 console.log('Chromium verified 11 built routes, all nine result edits, timeline rail and true playback, keyboard and 390px touch/reduced.');
}finally{await browser.close();server.close()}
