const fields=[["first", "First frame", 0, 1000000, 0], ["last", "Last frame (inclusive)", 0, 1000000, 71], ["fps", "Frames per second", 1, 240, 24]];
export function calculate(v){
 if(!fields.every(([k,,lo,hi])=>Number.isInteger(v[k])&&v[k]>=lo&&v[k]<=hi))return null;
 if(v.last<v.first)return null;const frames=v.last-v.first+1;return {frames,fps:v.fps,seconds:(frames/v.fps).toFixed(3)};
}
export class RelayFrames extends HTMLElement{
 #root;
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});
  this.#root.innerHTML=`<style>
  :host{display:block;background:#30293b;color:#f2dcc3;padding:clamp(1rem,3vw,1.6rem);font:15px/1.45 system-ui;border:1px solid #6e6173;border-radius:8px;color-scheme:dark}*{box-sizing:border-box}
  h2{font:normal clamp(1.55rem,5vw,2.35rem)/1 Georgia,serif;margin:.4rem 0;letter-spacing:-.055em}p{margin:.65rem 0}small{font:800 .73rem ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase}
  .fields{display:grid;gap:.55rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,9rem),1fr))}label{display:grid;align-content:space-between;gap:.25rem}input{font:inherit;width:100%;min-width:0;min-height:44px;color:#f3ddc5;background:#252133;border:1px solid #74677d;padding:.35rem .6rem}input:focus-visible{outline:3px solid #f1b389;outline-offset:3px}input[aria-invalid=true]{border:2px solid #933619}
  svg{display:block;background:#211e31;width:100%;height:145px;margin-top:.8rem}svg[data-valid=false] .layer{visibility:hidden}rect{transition:x .22s,y .22s,width .22s,height .22s}#strip{transform-box:fill-box;transform-origin:left;transition:transform .22s}@media(prefers-reduced-motion:reduce){#strip,rect{transition:none}}
  </style><section aria-label="Frame interval"><small>03 / Deliver</small><h2>Frame interval</h2><p>Calculate inclusive exported frames at an integer rate. Endpoints and counts are exact; only time in seconds is rounded.</p><div class="fields">
  ${fields.map(([k,n,lo,hi,initial])=>'<label>'+n+'<input type="number" required step="1" min="'+lo+'" max="'+hi+'" id="'+k+'" value="'+initial+'"></label>').join('')}</div>
  <svg viewBox="0 0 400 204" aria-hidden="true"><defs><pattern id="dots" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.6" fill="#211d61"/></pattern></defs><g class="layer"><path fill="#424258" d="M24 56h352v92H24z"/><path id="strip" fill="#e4ad88" d="M37 69h326v66H37z"/><path fill="url(#dots)" d="M37 76h326v52H37z"/></g></svg><p role="status"></p></section>`;
  this.#root.addEventListener('input',()=>this.#paint(true));this.#paint(false);
 }
 get value(){return Object.fromEntries(fields.map(([k])=>[k,this.#root.getElementById(k).valueAsNumber]))}
 #render(v,r){const strip=this.#root.getElementById('strip');strip.style.transform='scaleX('+Math.min(1,r.frames/144)+')';
 return r.frames+' frames · exact '+r.frames+'/'+r.fps+' seconds · '+r.seconds+' s rounded.';}
 #paint(emit){
  const v=this.value,r=calculate(v);
  for(const [k] of fields){const i=this.#root.getElementById(k);i.setAttribute('aria-invalid',String(!i.validity.valid))}
  this.#root.querySelector('svg').dataset.valid=String(!!r);
  this.#root.querySelector('[role=status]').textContent=r?this.#render(v,r):'Check input limits and relationship between values.';
  if(r&&emit)this.dispatchEvent(new CustomEvent('relay-frames',{detail:{...v,...r},bubbles:true,composed:true}));
 }
}
if(!customElements.get('relay-frames'))customElements.define('relay-frames',RelayFrames);
