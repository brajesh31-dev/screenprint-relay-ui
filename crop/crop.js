const fields=[["width", "Source width (px)", 1, 16000, 1600], ["height", "Source height (px)", 1, 16000, 900], ["rw", "Ratio width", 1, 100, 4], ["rh", "Ratio height", 1, 100, 5], ["inset", "Safe inset per edge (%)", 0, 49, 10]];
export function calculate(v){
 if(!fields.every(([k,,lo,hi])=>Number.isInteger(v[k])&&v[k]>=lo&&v[k]<=hi))return null;
 const gcd=(a,b)=>b?gcd(b,a%b):a;const d=gcd(v.rw,v.rh),rw=v.rw/d,rh=v.rh/d;
 const factor=Math.min(Math.floor(v.width/rw),Math.floor(v.height/rh));
 if(!factor)return null;
 const w=factor*rw,h=factor*rh;return {w,h,x:Math.floor((v.width-w)/2),y:Math.floor((v.height-h)/2),safeW:Math.floor(w*(100-2*v.inset)/100),safeH:Math.floor(h*(100-2*v.inset)/100)};
}
export class RelayCrop extends HTMLElement{
 #root;
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});
  this.#root.innerHTML=`<style>
  :host{display:block;background:#fff0d0;color:#191645;padding:clamp(1rem,3vw,1.6rem);font:15px/1.45 system-ui;border:2px solid #1c1949;box-shadow:5px 5px #171540;color-scheme:light}*{box-sizing:border-box}
  h2{font:900 clamp(1.7rem,5vw,2.65rem)/1 system-ui;margin:.4rem 0;letter-spacing:-.055em}p{margin:.65rem 0}small{font:800 .73rem ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase}
  .fields{display:grid;gap:.55rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,9rem),1fr))}label{display:grid;align-content:space-between;gap:.25rem}input{font:inherit;width:100%;min-width:0;min-height:44px;color:#221948;background:#fff7e6;border:1px solid #312052;padding:.35rem .6rem}input:focus-visible{outline:3px solid #6f27c6;outline-offset:3px}input[aria-invalid=true]{border:2px solid #933619}
  svg{display:block;background:#2521ca;width:100%;height:145px;margin-top:.8rem}svg[data-valid=false] .layer{visibility:hidden}rect{transition:x .22s,y .22s,width .22s,height .22s}#strip{transform-box:fill-box;transform-origin:left;transition:transform .22s}@media(prefers-reduced-motion:reduce){#strip,rect{transition:none}}
  </style><section aria-label="Crop aperture"><small>02 / Compose</small><h2>Crop aperture</h2><p>Fit a requested crop ratio inside the source. The safe area removes the chosen percentage from each edge.</p><div class="fields">
  ${fields.map(([k,n,lo,hi,initial])=>'<label>'+n+'<input type="number" required step="1" min="'+lo+'" max="'+hi+'" id="'+k+'" value="'+initial+'"></label>').join('')}</div>
  <svg viewBox="0 0 400 204" aria-hidden="true"><defs><pattern id="dots" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.6" fill="#211d61"/></pattern></defs><g class="layer"><rect id="source" fill="#3730ef"/><rect id="crop" fill="url(#dots)" stroke="#ffb17b" stroke-width="2"/><rect id="safe" fill="none" stroke="#fff0d0" stroke-dasharray="5 4"/></g></svg><p role="status"></p></section>`;
  this.#root.addEventListener('input',()=>this.#paint(true));this.#paint(false);
 }
 get value(){return Object.fromEntries(fields.map(([k])=>[k,this.#root.getElementById(k).valueAsNumber]))}
 #render(v,r){const sx=Math.min(340/v.width,145/v.height),width=v.width*sx,height=v.height*sx;
 const rect=(id,x,y,w,h)=>{for(const [k,n] of Object.entries({x,y,width:w,height:h}))this.#root.getElementById(id).setAttribute(k,n)};
 const x=200-width/2,y=102-height/2;
 rect('source',x,y,width,height);rect('crop',x+r.x*sx,y+r.y*sx,r.w*sx,r.h*sx);
 rect('safe',x+(r.x+(r.w-r.safeW)/2)*sx,y+(r.y+(r.h-r.safeH)/2)*sx,r.safeW*sx,r.safeH*sx);
 return 'Crop '+r.w+' × '+r.h+' px at ('+r.x+', '+r.y+') · Safe '+r.safeW+' × '+r.safeH+' px.';}
 #paint(emit){
  const v=this.value,r=calculate(v);
  for(const [k] of fields){const i=this.#root.getElementById(k);i.setAttribute('aria-invalid',String(!i.validity.valid))}
  this.#root.querySelector('svg').dataset.valid=String(!!r);
  this.#root.querySelector('[role=status]').textContent=r?this.#render(v,r):'Check input limits and relationship between values.';
  if(r&&emit)this.dispatchEvent(new CustomEvent('relay-crop',{detail:{...v,...r},bubbles:true,composed:true}));
 }
}
if(!customElements.get('relay-crop'))customElements.define('relay-crop',RelayCrop);
