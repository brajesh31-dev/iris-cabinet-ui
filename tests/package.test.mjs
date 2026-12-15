import {test} from 'node:test';
import {execFileSync} from 'node:child_process';
import {mkdtempSync,mkdirSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import assert from 'node:assert/strict';
const slugs=["comparator", "conversion", "register", "batch-gauge", "repeatability", "stack-limits", "shim-stack", "pin-gauge", "zero-correction", "pattern-spacing"];
for(const [dir,tags] of [["exposure-dial", ["iris-exposure-dial"]], ["view-cone", ["iris-view-cone"]], ["crop-lens", ["iris-crop-lens"]], ["scan-plate", ["iris-scan-plate"]], ["light-proof", ["iris-light-proof"]], ["density-stack", ["iris-density-stack"]], ["focus-rack", ["iris-focus-rack"]], ["exposure-balance", ["iris-exposure-balance"]], ["interval-register", ["iris-interval-register"]], ["field-wedge", ["iris-field-wedge"]], [".", ["iris-exposure-dial", "iris-view-cone", "iris-crop-lens", "iris-scan-plate", "iris-light-proof", "iris-density-stack", "iris-focus-rack", "iris-exposure-balance", "iris-interval-register", "iris-field-wedge"]]]){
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
 for(const d of ["exposure-dial", "view-cone", "crop-lens", "scan-plate", "light-proof", "density-stack", "focus-rack", "exposure-balance", "interval-register", "field-wedge"]){assert.ok(readFileSync('index.html','utf8').includes('<iris-'+d+'>'));assert.ok(readFileSync(d+'/index.html','utf8').includes('./'+d+'.js'));}
});
