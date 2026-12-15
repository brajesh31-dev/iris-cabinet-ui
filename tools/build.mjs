import {copyFile,mkdir,readFile,rm,writeFile} from 'node:fs/promises';
const controls=["exposure-dial", "view-cone", "crop-lens", "scan-plate", "light-proof", "density-stack", "focus-rack", "exposure-balance", "interval-register", "field-wedge"];
const sha=process.env.GITHUB_SHA??null;
if(sha!==null&&!/^[0-9a-f]{40}$/.test(sha))throw new Error('Invalid source revision');
const {version}=JSON.parse(await readFile('package.json','utf8'));
await rm('dist',{recursive:true,force:true});
await mkdir('dist/docs',{recursive:true});
for(const f of ['index.html','gallery.css','iris-cabinet-ui.js','LICENSE','NOTICE','README.md','ACCESSIBILITY.md','CHANGELOG.md','CONTRIBUTING.md','SECURITY.md','RELEASE.md','llm.txt','llms.txt','docs/API.md','docs/ARCHITECTURE.md','docs/VERIFICATION.md','docs/hero.svg'])await copyFile(f,'dist/'+f);
for(const d of controls){
  await mkdir('dist/'+d);
  for(const f of ['index.html',d+'.js','README.md','LICENSE'])await copyFile(d+'/'+f,'dist/'+d+'/'+f);
}
const guides=['AUTHORS.md','MAINTAINERS.md','PRIVACY.md','DISCLAIMER.md','QUICKSTART.md','COMPATIBILITY.md','SUPPORT.md','CODE_OF_CONDUCT.md',
'docs/README.md','docs/INTEGRATION.md','docs/OPTICAL-CALCULATIONS.md','docs/PROJECT-CHECKLIST.md'];
for(const guide of guides) await copyFile(guide,'dist/'+guide);
await mkdir('dist/examples/studio-card',{recursive:true});
for(const f of ['index.html','studio.css','studio.js'])await copyFile('examples/studio-card/'+f,'dist/examples/studio-card/'+f);
await writeFile('dist/.nojekyll','');
await writeFile('dist/version.json',JSON.stringify({version,sha})+'\n');
