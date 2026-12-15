const fields=[["f", "Focal length (mm)", "50", "2", "1500"], ["n", "F-number", "8", "0.7", "64"], ["c", "Circle of confusion (mm)", "0.03", "0.001", "0.2"], ["s", "Focus distance (m)", "3", "0.01", "200"]];
export function calculate(v){
 if(!fields.every(([k,,,lo,hi])=>Number.isFinite(v[k])&&v[k]>=+lo&&v[k]<=+hi))return null;
 const sf=v.s*1000;if(sf<=v.f)return null;const hyper=v.f*v.f/(v.n*v.c)+v.f,near=sf*(hyper-v.f)/(hyper+sf-2*v.f),far=sf>=hyper?null:sf*(hyper-v.f)/(hyper-sf);return {near:near/1000,far:far===null?null:far/1000,hyper:hyper/1000};
}
const textSafe=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const etch=(x,y,s)=>'<text x="'+x+'" y="'+y+'" fill="#e5c69a" font-family="monospace" font-size="8" letter-spacing="1">'+textSafe(s)+'</text>';
const curve=(d,fill)=>'<path d="'+d+'" fill="'+fill+'" stroke="#d5af7d" stroke-width="1"/>';
const line=(x,y,x2,y2)=>'<path d="M'+x+' '+y+'L'+x2+' '+y2+'" fill="none" stroke="#e6c59a" stroke-width="1"/>';
const box=(x,y,w,h,c,edge)=>'<rect x="'+x+'" y="'+y+'" width="'+Math.max(0,w)+'" height="'+Math.max(0,h)+'" rx="2" fill="'+c+'"'+(edge?' stroke="#ddbb8b"':'')+'/>';
const draw=(v,r)=>{const span=Math.max(v.s*1.4,r.far??v.s*2.5);const pos=m=>53+Math.min(276,m/span*276);
 return curve('M'+pos(r.near)+' 70 '+pos(r.far??span)+' 43v54Z','url(#glass)')+line(45,70,337,70)+line(pos(v.s),31,pos(v.s),104)+etch(pos(v.s)-13,124,'FOCUS')+etch(273,124,r.far===null?'∞':'FAR');};
export class IrisFieldWedge extends HTMLElement{
 #root;
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});
  this.#root.innerHTML=`<style>
  :host{display:block;background:#f4ebd9;color:#25342e;padding:clamp(.85rem,2.8vw,1.3rem);font:15px/1.44 system-ui;border:1px solid #beb29b;border-radius:12px;box-shadow:inset 0 1px #fffaf1,0 6px 10px #47392111;color-scheme:light}*{box-sizing:border-box}
  h2{font:normal clamp(1.65rem,5vw,2.25rem)/1 Georgia,serif;margin:.38rem 0 .33rem;letter-spacing:-.04em}p{margin:.65rem 0}small{font:700 .65rem ui-monospace,monospace;letter-spacing:.11em;text-transform:uppercase;color:#436052}
  .fields{display:grid;gap:.55rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,9rem),1fr))}label{display:grid;align-content:space-between;gap:.24rem;font-size:.84rem}
  input{width:100%;min-width:0;min-height:44px;padding:.35rem .57rem;background:#fff8e9;color:#28352e;font:inherit;border:1px solid #9e947c;border-radius:4px}input:focus-visible{outline:3px solid #b3522d;outline-offset:3px}input[aria-invalid=true]{border:2px solid #a23628}
  svg{width:100%;height:clamp(105px,22vw,168px);display:block;margin:.72rem 0;border-radius:8px;background:radial-gradient(ellipse,#eadfca,#dfd2b8)}
  [role=status]{font:600 .75rem/1.45 ui-monospace,monospace;color:#344a3e;min-height:2.2em;overflow-wrap:anywhere}
  .readback{animation:seat .22s ease-out both}@keyframes seat{from{opacity:.63;transform:translateY(1.4px)}to{opacity:1;transform:none}}@media(prefers-reduced-motion:reduce){.readback{animation:none}}
  </style><section aria-label="Field wedge"><small>10 / Advise</small><h2>Field wedge</h2><p>Thin-lens near/far depth-of-field estimate. Enter the circle of confusion for your viewing assumptions; not a focusing guarantee.</p>
  <div class="fields">${fields.map(([k,n,initial,lo,hi])=>'<label>'+n+'<input id="'+k+'" type="number" inputmode="decimal" min="'+lo+'" max="'+hi+'" step="any" required value="'+initial+'"></label>').join('')}</div>
  <svg viewBox="0 0 380 138" aria-hidden="true"><defs><linearGradient id="rim"><stop stop-color="#6e573b"/><stop offset=".2" stop-color="#e0ca99"/><stop offset=".37" stop-color="#675837"/><stop offset=".72" stop-color="#b59a66"/><stop offset="1" stop-color="#574229"/></linearGradient><linearGradient id="case" x2="0" y2="1"><stop stop-color="#466051"/><stop offset=".35" stop-color="#233f35"/><stop offset="1" stop-color="#172c24"/></linearGradient>
  <linearGradient id="brass"><stop stop-color="#bb8d59"/><stop offset=".45" stop-color="#f2d0a0"/><stop offset="1" stop-color="#895a39"/></linearGradient>
  <linearGradient id="glass"><stop stop-color="#c4dfa9" stop-opacity=".73"/><stop offset=".49" stop-color="#81bba5" stop-opacity=".43"/><stop offset=".61" stop-color="#e2efbd" stop-opacity=".71"/><stop offset="1" stop-color="#548c77" stop-opacity=".65"/></linearGradient>
  <linearGradient id="glint"><stop stop-color="#ffebaf" stop-opacity=".8"/><stop offset="1" stop-color="#eaa470" stop-opacity=".16"/></linearGradient><radialGradient id="lamp"><stop stop-color="#fff2bc"/><stop offset=".4" stop-color="#edab64" stop-opacity=".9"/><stop offset="1" stop-color="#ca7644" stop-opacity="0"/></radialGradient>
  <linearGradient id="reflection" x2="1" y2="1"><stop stop-color="#dfefae" stop-opacity=".44"/><stop offset=".33" stop-color="#b4cda0" stop-opacity=".05"/><stop offset="1" stop-color="#ebdfbc" stop-opacity=".22"/></linearGradient>
  <pattern id="mesh" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M8 0H0v8" fill="none" stroke="#bbd4ad" stroke-width=".55" stroke-opacity=".66"/></pattern>
  <pattern id="brush" width="27" height="6" patternUnits="userSpaceOnUse"><path d="M1 .7h17m-10 3h18" stroke="#e0c599" stroke-width=".35" stroke-opacity=".35"/></pattern></defs>
  <path d="M23 8H357l12 11v100l-12 12H23l-12-12V20Z" fill="#3b3323"/><path d="M25 5h330l12 11v100l-12 12H25l-12-12V17Z" fill="url(#rim)" stroke="#715d43"/><path d="M28 11h324l10 10v92l-10 9H28l-10-9V21Z" fill="url(#case)" stroke="#9e9671"/><path d="M31 15h318l9 7v86l-9 9H31l-9-9V22Z" fill="url(#brush)" opacity=".35"/>
  <path d="M29 24v81m322-81v81M39 20h300" stroke="#a8ad87" opacity=".43" fill="none"/><circle cx="27" cy="23" r="4" fill="#ccb283" stroke="#443829"/><circle cx="353" cy="23" r="4" fill="#ccb283" stroke="#443829"/>
  <path d="M25 24l4-2m322 2 4-2" stroke="#443829"/>
  <g class="geometry"></g></svg><p role="status"></p></section>`;
  this.#root.addEventListener('input',()=>this.#paint(true));this.#paint(false);
 }
 get value(){return Object.fromEntries(fields.map(([key])=>[key,this.#root.getElementById(key).valueAsNumber]))}
 #paint(emit){
  const v=this.value,r=calculate(v),g=this.#root.querySelector('.geometry');
  for(const [k] of fields){const i=this.#root.getElementById(k);i.setAttribute('aria-invalid',String(!i.validity.valid))}
  g.classList.remove('readback');g.innerHTML=r?draw(v,r):'';
  if(emit){void getComputedStyle(g).animationName;g.classList.add('readback')}
  this.#root.querySelector('[role=status]').textContent=r?('Near '+r.near.toFixed(2)+' m · far '+(r.far===null?'infinity':r.far.toFixed(2)+' m')+' · hyperfocal '+r.hyper.toFixed(2)+' m'):'Check the entered values and their permitted relationship.';
  if(r&&emit)this.dispatchEvent(new CustomEvent('iris-field-wedge',{detail:{...v,...r},bubbles:true,composed:true}));
 }
}
if(!customElements.get('iris-field-wedge'))customElements.define('iris-field-wedge',IrisFieldWedge);
