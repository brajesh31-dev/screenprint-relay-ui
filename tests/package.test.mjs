import {test} from 'node:test';
import {execFileSync} from 'node:child_process';
import {mkdtempSync,mkdirSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import assert from 'node:assert/strict';
for(const [dir,tags] of [["timeline", ["relay-timeline"]], ["crop", ["relay-crop"]], ["frames", ["relay-frames"]], ["slate", ["relay-slate"]], ["dialogue", ["relay-dialogue"]], ["contact", ["relay-contact"]], ["caption", ["relay-caption"]], ["contrast", ["relay-contrast"]], ["names", ["relay-names"]], ["cue", ["relay-cue"]], [".", ["relay-timeline", "relay-crop", "relay-frames", "relay-slate", "relay-dialogue", "relay-contact", "relay-caption", "relay-contrast", "relay-names", "relay-cue"]]]){
 test(dir+' installs offline and registers only its intended elements',()=>{
  const t=mkdtempSync(join(tmpdir(),'caliper-consumer-'));
  try{
   const [archive]=JSON.parse(execFileSync('npm',['pack','--ignore-scripts','--json','--pack-destination',t],{cwd:resolve(dir),encoding:'utf8'}));
   assert.ok(archive.files.some(f=>f.path==='LICENSE'));
   assert.ok(!archive.files.some(f=>f.path.startsWith('tests/')||f.path.endsWith('.html')));
   const consumer=join(t,'consumer');mkdirSync(consumer);
   const env={...process.env,PKG:archive.name};
   execFileSync('npm',['install','--offline','--ignore-scripts','--no-audit','--no-fund','--no-save',join(t,archive.filename)],{cwd:consumer,env});
   const result=execFileSync(process.execPath,['--input-type=module','-e',`const tags=[];globalThis.HTMLElement=class{};globalThis.customElements={get:k=>tags.includes(k),define:k=>tags.push(k)};await import(process.env.PKG);console.log(JSON.stringify(tags))`],{cwd:consumer,env,encoding:'utf8'});
   assert.deepEqual(JSON.parse(result),tags);
  }finally{rmSync(t,{recursive:true,force:true})}
 })
}
test('gallery and all ten isolated demos resolve to their modules',()=>{
 for(const d of ["timeline", "crop", "frames", "slate", "dialogue", "contact", "caption", "contrast", "names", "cue"]){assert.ok(readFileSync('index.html','utf8').includes('<relay-'+d+'>'));assert.ok(readFileSync(d+'/index.html','utf8').includes('./'+d+'.js'));}
});
