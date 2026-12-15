// Adapted from the original Iris Cabinet work-print; shadow scope supports multiple independent copies.
const template=`<style>
:host{color-scheme:light;--ink:#292e29;--line:#d0c9b5;--paper:#f5efe2;--need:#e37b44;--chrome:#28473e;font:16px/1.45 "Segoe UI",system-ui,sans-serif}
*{box-sizing:border-box}:host{display:block;color:var(--ink)}button{font:inherit;touch-action:manipulation}main{width:min(100% - 32px,950px);margin:clamp(25px,7vh,90px) auto}.eyebrow, .phase, label,.readout,.mark{font-family:ui-monospace,monospace;letter-spacing:.10em}.eyebrow{font-size:.75rem;display:flex;gap:1rem;justify-content:space-between;border-bottom:1px solid var(--line);padding-bottom:.7rem}.eyebrow span:last-child{color:#535d51}h1{font:clamp(2.6rem,8vw,6.7rem)/.9 Georgia,serif;font-weight:400;letter-spacing:-.06em;margin:.26em 0 .14em}header p{font-size:.96rem;margin:0 0 1.65rem;max-width:49ch}.demo{border:1px solid #d7ceb9;background:var(--paper);border-radius:clamp(15px,4vw,26px);overflow:hidden;box-shadow:0 22px 60px #554a2a15,inset 0 1px #fff7e8}.demo-head{padding:1rem clamp(15px,3vw,27px);display:flex;align-items:baseline;justify-content:space-between;gap:.4rem;flex-wrap:wrap}.demo-head strong{font-family:Georgia,serif;font-size:1.35rem;font-weight:400}.readout{font-size:.75rem;color:#365346}.stage{position:relative;isolation:isolate;margin:0 clamp(10px,2vw,22px);min-height:clamp(248px,39vw,430px);display:grid;place-items:center;overflow:hidden;background:radial-gradient(ellipse at 48% 37%,#f9f0dc 0 17%,#eee3ce 53%,#e4d8c0 100%);border-radius:16px;box-shadow:inset 0 1px 6px #62523613}.optical{width:min(89%,620px);height:auto;overflow:visible;touch-action:none}.lens-hit{fill:transparent;cursor:grab;touch-action:none}.lens-hit:active{cursor:grabbing}.shutter-hit{fill:transparent;cursor:pointer;touch-action:none}.bloom{opacity:0;pointer-events:none}.membrane{transform-box:fill-box;transform-origin:center;transition:transform .18s cubic-bezier(.2,.72,.1,1),filter .24s}.stage[data-phase="compress"] .membrane{transform:scale(.97);filter:brightness(.82)}.stage[data-phase="expose"] .bloom{animation:flash .51s cubic-bezier(.13,.8,.13,1) both}.stage[data-phase="expose"] .membrane{animation:rebound .65s cubic-bezier(.18,.8,.1,1)}@keyframes flash{0%{opacity:.1;transform:scale(.64)}14%{opacity:.84}60%{opacity:.17}100%{opacity:0;transform:scale(1.14)}}@keyframes rebound{0%{transform:scale(.97)}43%{transform:scale(1.029)}70%{transform:scale(.995)}100%{transform:scale(1)}}.bloom{transform-origin:269px 182px}.grain{pointer-events:none;mix-blend-mode:multiply;opacity:.3}.grow{transition:stroke-dashoffset .1s linear}.led{fill:#685740;transition:fill .22s}.stage[data-phase="settled"] .led{fill:#e89151}.buttons,.controls,.phase{display:flex;gap:.6rem;justify-content:center;align-items:center;flex-wrap:wrap}.phase{display:grid;grid-template-columns:repeat(4,1fr);text-align:center;gap:3px;padding:.65rem .5rem .15rem;font-size:.57rem;list-style:none;color:#6f7264;margin:0}.phase .on{color:#264638;font-weight:700}.controls{padding:1.1rem clamp(10px,3vw,40px) .8rem}.slider-wrap{display:grid;grid-template-columns:1fr auto;align-items:center;gap:.15rem .6rem;width:min(92%,415px)}input[type=range]{width:100%;accent-color:#29564f;min-height:44px;margin:0}.slider-wrap label{grid-column:1/-1;text-align:center;font-size:.66rem}button{background:#fcf8ee;color:#213d33;border:1px solid #c9bea5;border-radius:999px;padding:.5rem .9rem;min-height:44px;cursor:pointer}button:focus-visible,input:focus-visible,.optical:focus-visible{outline:3px solid #be562b;outline-offset:4px}.primary{background:#27473d;border-color:#284137;color:#fff4e2;padding-inline:1.25rem;box-shadow:inset 0 1px #c5d6a851,0 3px 0 #26352a35}.primary:active{transform:translateY(2px)}.secondary:active{background:#e1e3d0}.buttons{padding:0 1rem 1.05rem}.instructions{text-align:center;font-size:.78rem;margin:0 1.4rem 1.2rem;color:#4c584d}.foot{border-top:1px solid #dcd4c1;margin:0 1.5rem;padding:.7rem 0;font-size:.72rem}.foot strong{color:#34574b}.fin{opacity:.21;transition:opacity .32s}.stage[data-phase="settled"] .fin{opacity:.71}@media(max-width:480px){main{width:calc(100% - 20px)}.phase{font-size:.49rem}.stage{min-height:238px}.eyebrow{font-size:.63rem}.demo-head{gap:.35rem}.buttons{gap:.35rem}.buttons button{padding-inline:.65rem;font-size:.84rem}}@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}.bloom{opacity:0!important}}
</style><section class="demo" aria-labelledby="object-title">
<div class="demo-head"><strong id="object-title">Exposure dial</strong><span id="reading" class="readout">5.6 mm · Ready</span></div>
<div class="stage" data-phase="rest" id="stage">
<svg class="optical" viewBox="0 0 540 355" role="img" aria-labelledby="artTitle artDesc">
<title id="artTitle">A green enamel camera dial with a copper aperture</title><desc id="artDesc">Eight individually drawn iris blades close around a viewing port when the opening changes.</desc>
<defs>
 <linearGradient id="edge" x1=".18" y1="0" x2=".82" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#b0b2a0"/><stop offset=".17" stop-color="#feeed2"/><stop offset=".34" stop-color="#646d58"/><stop offset=".62" stop-color="#232e26"/><stop offset=".87" stop-color="#8e917b"/><stop offset="1" stop-color="#dad1ae"/></linearGradient>
 <linearGradient id="case" x1=".21" y1="0" x2=".72" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#446d5f"/><stop offset=".22" stop-color="#214841"/><stop offset=".63" stop-color="#1a3c35"/><stop offset="1" stop-color="#152b27"/></linearGradient>
 <linearGradient id="brass" x1=".92" y1="0" x2=".18" y2=".9" gradientUnits="objectBoundingBox"><stop stop-color="#5e3824"/><stop offset=".21" stop-color="#f4c38c"/><stop offset=".4" stop-color="#855f3c"/><stop offset=".66" stop-color="#d59a5d"/><stop offset=".83" stop-color="#6d4127"/><stop offset="1" stop-color="#af7953"/></linearGradient>
 <linearGradient id="blade" x1=".02" y1=".2" x2=".98" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#c2b591"/><stop offset=".24" stop-color="#524e48"/><stop offset=".61" stop-color="#242724"/><stop offset="1" stop-color="#5d6758"/></linearGradient>
 <linearGradient id="glass"><stop stop-color="#5a8574" stop-opacity=".08"/><stop offset=".36" stop-color="#90c7a5" stop-opacity=".26"/><stop offset=".48" stop-color="#e1e6ae" stop-opacity=".58"/><stop offset=".67" stop-color="#205249" stop-opacity=".06"/><stop offset="1" stop-color="#467e6a" stop-opacity=".28"/></linearGradient>
 <radialGradient id="well" cx=".44" cy=".43" r=".61"><stop stop-color="#172d24"/><stop offset=".48" stop-color="#20352a"/><stop offset=".83" stop-color="#151d19"/><stop offset="1" stop-color="#080e0d"/></radialGradient>
 <radialGradient id="optic"><stop stop-color="#d6d197"/><stop offset=".15" stop-color="#afc896"/><stop offset=".36" stop-color="#408473"/><stop offset=".68" stop-color="#16493f"/><stop offset="1" stop-color="#051a19"/></radialGradient>
 <radialGradient id="glow"><stop stop-color="#fff7d0"/><stop offset=".14" stop-color="#ffeab0" stop-opacity=".9"/><stop offset=".36" stop-color="#ecae70" stop-opacity=".54"/><stop offset="1" stop-color="#f08b45" stop-opacity="0"/></radialGradient>
 <filter id="shadow" x="-.25" y="-.25" width="1.5" height="1.7"><feGaussianBlur stdDeviation="10"/></filter>
 <pattern id="lacquer-grain" width="9" height="7" patternUnits="userSpaceOnUse"><path d="M1 2h.65M3 5h1M6 1h.8M7 6h.9" stroke="#0f2c1b" stroke-opacity=".55" stroke-width=".7"/><circle cx="2" cy="6" r=".7" fill="#b8e1ab" opacity=".46"/></pattern>
 <clipPath id="iris-clip"><circle cx="269" cy="182" r="79"/></clipPath>
 <clipPath id="glass-clip"><ellipse cx="269" cy="182" rx="73" ry="73"/></clipPath>
 </defs>
 <ellipse cx="271" cy="294" rx="197" ry="38" fill="#332e1e" opacity=".3" filter="url(#shadow)"/>
 <path d="M72 101Q65 92 79 87L103 75Q106 71 124 71H416Q435 71 438 79L460 90Q475 90 475 105V260Q474 278 461 285L438 303Q430 310 413 310H124Q110 310 101 305L75 289Q65 282 65 268Z" fill="#251f19"/>
 <path d="M65 98Q65 91 77 84L101 70Q112 65 124 65H416Q429 65 438 73L465 89Q475 96 475 107V253Q475 269 464 276L435 295Q427 301 413 301H124Q111 301 102 296L77 280Q64 272 64 260Z" fill="url(#edge)" stroke="#302c22" stroke-width="2"/>
 <path d="M74 103Q74 96 84 89L108 76Q113 73 125 73H415Q427 73 436 80L458 95Q467 101 467 111V253Q467 266 456 272L431 289Q422 294 412 294H125Q115 294 107 290L83 274Q73 268 73 257Z" fill="url(#case)" stroke="#d7e6b277" stroke-width="1.4"/>
 <path d="M81 108L115 82H423L458 108V257L424 286H117L81 258Z" fill="url(#lacquer-grain)" class="grain"/>
 <path d="M95 112L120 94H417L447 114M100 250L123 272H409L443 250" fill="none" stroke="#a2bca4" stroke-width=".9" stroke-opacity=".52"/>
 <g id="bolts" stroke="#0c211c" stroke-width="2"></g>
 <g class="membrane">
  <circle cx="269" cy="184" r="113" fill="#0c221e" opacity=".78"/>
  <circle cx="269" cy="182" r="108" fill="url(#brass)" stroke="#251d17" stroke-width="3"/>
  <circle cx="269" cy="182" r="102" fill="#1c2924" stroke="#e7b880" stroke-width=".7"/>
  <circle cx="269" cy="182" r="95" fill="url(#edge)" stroke="#383b31" stroke-width="3"/>
  <circle cx="269" cy="182" r="89" fill="url(#well)" stroke="#d5ae78" stroke-width="1.5"/>
  <circle cx="269" cy="182" r="78" fill="url(#optic)"/>
  <g id="iris" clip-path="url(#iris-clip)"></g>
  <circle cx="269" cy="182" r="80" fill="none" stroke="#231d18" stroke-width="4"/>
  <circle cx="269" cy="182" r="77" fill="none" stroke="#a4b18b" stroke-width=".8" opacity=".51"/>
  <path d="M205 127Q258 94 333 120L341 142Q259 120 199 176ZM216 228Q270 234 333 208L335 232Q284 265 223 258Z" fill="url(#glass)" clip-path="url(#glass-clip)"/>
  <g id="ticks"></g><path d="M264 65l5-9 5 9z" fill="#f5b778"/>
  <path d="M191 107a101 101 0 0 1 103-24" fill="none" stroke="#fff4ca" stroke-opacity=".73" stroke-width="1.5" stroke-linecap="round"/>
 </g>
 <g class="fin"><path d="M126 139V120H165M127 222V242H166M410 139V119H373M410 222V242H372" fill="none" stroke="#a9c8a3" stroke-width="1.2" stroke-linecap="round"/></g>
 <g transform="translate(382 157)"><rect width="63" height="45" x="-4" y="0" rx="7" fill="#0e2b24" stroke="#a7b18c" stroke-width="1"/><text x="27" y="13" text-anchor="middle" font-size="5.8" letter-spacing="1" fill="#afba95" font-family="monospace">GATE</text><text id="meter" x="27" y="30" text-anchor="middle" font-size="11" fill="#b6d8a4" font-family="monospace">05.6</text></g>
 <g transform="translate(100 158)"><rect width="52" height="40" x="0" y="0" rx="6" fill="#112921" stroke="#a1ae89" stroke-width=".8"/><circle class="led" cx="13" cy="14" r="4" stroke="#d6ba75" stroke-width=".6"/><text x="26" y="31" text-anchor="middle" font-family="monospace" fill="#adbc90" letter-spacing=".7" font-size="6.4">SHUTTER</text></g>
 <circle id="heldRing" class="grow" cx="269" cy="182" r="115" fill="none" stroke="#ffe0a5" stroke-width="3" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100" transform="rotate(-90 269 182)"/>
 <g class="bloom"><circle cx="269" cy="182" r="142" fill="url(#glow)"/><path d="M269 67v230M153 183h232M197 111l144 143M201 248l139-134" stroke="#ffd398" stroke-width=".8" opacity=".71" stroke-linecap="round"/></g>
 <text x="270" y="286" text-anchor="middle" font-family="monospace" font-size="7" letter-spacing="2" fill="#c3c2a0">IRIS CABINET &amp; CO. / MODEL 01</text><circle class="lens-hit" id="lens-hit" cx="269" cy="182" r="104" aria-hidden="true"/><rect class="shutter-hit" id="shutter-hit" x="91" y="149" width="70" height="58" rx="7" aria-hidden="true"/>
</svg></div>
<ol class="phase" id="phases" aria-hidden="true"><li class="on">01 / SET</li><li>02 / COMPRESS</li><li>03 / EXPOSE</li><li>04 / RECORDED</li></ol>
<div class="controls"><div class="slider-wrap"><label for="amount">APERTURE OPENING</label><input id="amount" type="range" min="2" max="9" step=".1" value="5.6"><output id="value" for="amount" class="mark">5.6</output></div></div>
<div class="buttons"><button class="primary" id="record" aria-label="Hold shutter to record aperture">Hold shutter</button><button class="secondary" id="keyboard-record">Record without holding</button><button class="secondary" id="sound" aria-pressed="false">Sound off</button><button class="secondary" id="reset">Reset</button></div>
<p class="instructions">Drag the iris or use the range’s arrow keys. Hold the small shutter on the instrument or the button to record.</p>
<div class="foot" aria-live="polite" id="status"><strong>No exposure recorded.</strong> Changing the opening does not alter a saved reading.</div>
</section>`;
export class IrisExposureDial extends HTMLElement{
 #wire;
 constructor(){
  super();const host=this,root=this.attachShadow({mode:'open'});
  root.innerHTML=template;
  const $=s=>root.querySelector(s), stage=$('#stage'), range=$('#amount'), output=$('#value'), meter=$('#meter'), ring=$('#heldRing'), status=$('#status'), marks=[...$('#phases').children], reduce=matchMedia('(prefers-reduced-motion:reduce)');
const NS='http://www.w3.org/2000/svg';const make=(tag,props)=>{let el=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(props))el.setAttribute(k,v);return el;};
for(let i=0;i<80;i++){const a=i*4.5*Math.PI/180,s=i%5===0?97:98.5,e=101;$('#ticks').append(make('path',{d:`M${269+Math.cos(a)*s} ${182+Math.sin(a)*s}L${269+Math.cos(a)*e} ${182+Math.sin(a)*e}`,stroke:i%5===0?'#d6bb8a':'#8d8c70','stroke-width':i%5===0?'1.2':'.62'}));}
for(const [x,y] of [[101,110],[439,110],[101,251],[439,251]]){let g=make('g',{transform:`translate(${x} ${y}) rotate(25)`});g.append(make('circle',{r:7,fill:'url(#edge)'}),make('path',{d:'M-4 0H4',stroke:'#24382e','stroke-width':2}));$('#bolts').append(g);}
const iris=$('#iris'), nodes=[];for(let i=0;i<8;i++){let blade=make('path',{fill:'url(#blade)',stroke:'#c4b186','stroke-opacity':'.49','stroke-width':'.75'});iris.append(blade);nodes.push(blade);}
let value=5.6, saved=null, held=null, frame=0, settle=0,sound=false,audio,prevTime=0;
function render(){const hole=13+(value-2)*6.2;for(let i=0;i<8;i++){let a=(i*45+2*(value-5.6))*Math.PI/180;
function pt(r,b){return `${(269+Math.cos(a+b)*r).toFixed(2)} ${(182+Math.sin(a+b)*r).toFixed(2)}`;}
nodes[i].setAttribute('d',`M${pt(86,-.53)} A86 86 0 0 1 ${pt(86,.53)} Q${pt(hole+13,.62)} ${pt(hole,.405)} Q${pt(hole-3,0)} ${pt(hole,-.405)} Q${pt(hole+16,-.66)} ${pt(86,-.53)}Z`);}
output.value=value.toFixed(1);meter.textContent=value.toFixed(1).padStart(4,'0');$('#reading').textContent=value.toFixed(1)+' mm · '+(saved===null?'Ready':saved===value?'Recorded':'Preview');}
function phase(name){stage.dataset.phase=name;let n={rest:0,compress:1,expose:2,settled:3}[name];marks.forEach((m,i)=>m.classList.toggle('on',i===n));}
function tick(kind){if(!sound||!audio)return;const t=audio.currentTime;const o=audio.createOscillator(),g=audio.createGain();o.type='triangle';o.frequency.setValueAtTime(kind==='expose'?530:212,t);o.frequency.exponentialRampToValueAtTime(kind==='expose'?107:78,t+.064);g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.065,t+.006);g.gain.exponentialRampToValueAtTime(.001,t+.082);o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+.085);}
function resetHold(){if(!held)return;held=null;cancelAnimationFrame(frame);ring.style.strokeDashoffset=100;phase(saved===null?'rest':'settled');}
function commit(){resetHold();clearTimeout(settle);saved=value;host.dispatchEvent(new CustomEvent('iris-record',{detail:{millimeters:saved},bubbles:true,composed:true}));phase('expose');tick('expose');render();status.textContent='Recorded '+saved.toFixed(1)+' mm. A new dial setting stays a preview until recorded.';if(reduce.matches)phase('settled');else settle=setTimeout(()=>phase('settled'),650);}
function start(kind){if(held)return;clearTimeout(settle);held={kind,start:performance.now()};phase('compress');tick('press');const loop=t=>{if(!held)return;const elapsed=(t-held.start)/680;ring.style.strokeDashoffset=100*(1-Math.min(elapsed,1));if(elapsed>=1)commit();else frame=requestAnimationFrame(loop);};frame=requestAnimationFrame(loop);}
const lens=$('#lens-hit');let drag=null;
lens.addEventListener('pointerdown',e=>{if(e.button!==0)return;resetHold();lens.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,start:value};});
lens.addEventListener('pointermove',e=>{if(e.pointerId!==drag?.id)return;value=Math.round(Math.max(2,Math.min(9,drag.start+((e.clientX-drag.x)-.22*(e.clientY-drag.y))/21))*10)/10;range.value=value;render();});
lens.addEventListener('pointerup',()=>{drag=null;});
for(const event of ['pointercancel','lostpointercapture'])lens.addEventListener(event,()=>{if(!drag)return;value=drag.start;range.value=value;drag=null;render();});
const artShutter=$('#shutter-hit');artShutter.addEventListener('pointerdown',e=>{if(e.button!==0)return;artShutter.setPointerCapture(e.pointerId);start('art');});for(const n of ['pointerup','pointercancel','lostpointercapture'])artShutter.addEventListener(n,resetHold);
const record=$('#record');record.addEventListener('pointerdown',e=>{if(e.button!==0)return;record.setPointerCapture(e.pointerId);start('pointer');});for(const n of ['pointerup','pointercancel','lostpointercapture','blur'])record.addEventListener(n,resetHold);
record.addEventListener('keydown',e=>{if(![' ','Enter'].includes(e.key))return;e.preventDefault();if(!e.repeat)start('key');});record.addEventListener('keyup',e=>{if(![' ','Enter'].includes(e.key))return;e.preventDefault();resetHold();});
root.addEventListener('keydown',e=>{if(e.key==='Escape'){resetHold();if(drag){value=drag.start;range.value=value;drag=null;render()}}});range.addEventListener('input',()=>{value=+range.value;render();});$('#keyboard-record').addEventListener('click',commit);
$('#reset').addEventListener('click',()=>{resetHold();clearTimeout(settle);value=5.6;saved=null;range.value=value;phase('rest');render();status.textContent='No exposure recorded. Changing the opening does not alter a saved reading.';});
$('#sound').addEventListener('click',e=>{sound=!sound;try{if(sound){audio??=new (window.AudioContext||window.webkitAudioContext)();audio.resume().catch(()=>{});}}catch{sound=false;}e.currentTarget.setAttribute('aria-pressed',String(sound));e.currentTarget.textContent=sound?'Sound on':'Sound off';});
render();
  this.#wire={read:()=>({draft:value,recorded:saved}),stop:()=>{resetHold();clearTimeout(settle);if(stage.dataset.phase==='expose')phase('settled')}};
 }
 get value(){return this.#wire.read()}
 disconnectedCallback(){this.#wire.stop()}
}
if(!customElements.get('iris-exposure-dial'))customElements.define('iris-exposure-dial',IrisExposureDial);
