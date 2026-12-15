import {test} from 'node:test';
import assert from 'node:assert/strict';
globalThis.HTMLElement=class{};
globalThis.customElements={get:()=>true};
const m=await import('../iris-cabinet-ui.js');
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' ≠ '+b);
test('ray geometry, diagonal crop and scan pixel dimensions',()=>{
 const view=m.calculateViewCone({f:18,w:36,h:24});close(view.horizontal,90);assert.ok(view.vertical<90);
 const crop=m.calculateCropLens({aw:18,ah:12,rw:36,rh:24,f:35});close(crop.factor,2);close(crop.equivalent,70);
 const scan=m.calculateScanPlate({w:25.4,h:50.8,scan:1200,print:300});assert.equal(scan.width,1200);assert.equal(scan.height,2400);close(scan.printH,203.2);
});
test('distinct transmission and exposure models preserve exact boundaries',()=>{
 assert.deepEqual(m.calculateLightProof({red:0,green:0,blue:0,warm:100}),{red:0,green:0,blue:0});
 assert.deepEqual(m.calculateDensityStack({a:2,b:3,base:8}),{stops:5,transmission:3.125,shutter:256});
 assert.deepEqual(m.calculateExposureBalance({base:8,oldN:2.8,newN:5.6,oldISO:100,newISO:400}),{ratio:1,shutter:8,ev:0});
});
test('inverse-distance spacing, cadence validation and hyperfocal infinity',()=>{
 const rack=m.calculateFocusRack({near:1,far:4,steps:4}).marks;
 close(rack[0],1);close(rack.at(-1),4);close(1/rack[0]-1/rack[1],1/rack[1]-1/rack[2]);
 assert.equal(m.calculateFocusRack({near:4,far:1,steps:4}),null);
 assert.deepEqual(m.calculateIntervalRegister({count:1,step:4,open:2}),{total:2,on:2,idle:0});
 assert.equal(m.calculateIntervalRegister({count:4,step:2,open:3}),null);
 assert.equal(m.calculateFieldWedge({f:50,n:8,c:.03,s:20}).far,null);
 assert.equal(m.calculateFieldWedge({f:150,n:8,c:.03,s:.1}),null);
});
