const escapeText=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const text=(x,y,t,c='#e6c9a8',size=10)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-family="monospace" font-size="'+size+'">'+escapeText(t)+'</text>';
const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+Math.max(0,w)+'" height="'+Math.max(0,h)+'" rx="2" fill="'+c+'"/>';
const tile=(x,y,w,h,t)=>rect(x,y,w,h,'#5b4a5e')+rect(x+3,y+3,w-6,1,'#ac8983')+text(x+9,y+26,t,'#f4c99e',13);
const bar=(y,w,c)=>rect(51,y,235,11,'#4c4058')+rect(51,y,w,11,c);
const draw=(v,r)=>{const w=260*r.a.count/(r.a.count+r.b.count);return rect(22,22,w,25,'#c48a74')+rect(22+w,22,260-w,25,'#668f90')+rect(21+w,15,2,39,'#f5c69b')+text(22,63,'A '+r.a.count)+text(215,63,'B '+r.b.count);};
const fields=[["first", "First frame", "number", "4", "0", "1000000"], ["last", "Last frame", "number", "47", "0", "1000000"], ["cue", "Cue frame (start of B)", "number", "18", "0", "1000000"]];
export function calculate(v){
 if(!fields.every(([id,,type,,lo,hi])=>type==='number'?Number.isInteger(v[id])&&v[id]>=Number(lo)&&v[id]<=Number(hi):typeof v[id]==='string'&&v[id].length<=5000))return null;
 if(v.cue<=v.first||v.cue>v.last)return null;return {a:{first:v.first,last:v.cue-1,count:v.cue-v.first},b:{first:v.cue,last:v.last,count:v.last-v.cue+1}};
}
export class RelayCue extends HTMLElement{
 #root;#text='';
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});
  this.#root.innerHTML=`<style>
  :host{display:block;background:#30293b;color:#f2dcc3;padding:clamp(1rem,3vw,1.6rem);font:15px/1.45 system-ui;border:1px solid #6e6173;border-radius:8px;color-scheme:dark}*{box-sizing:border-box}
  h2{font:normal clamp(1.55rem,5vw,2.35rem)/1 Georgia,serif;margin:.4rem 0;letter-spacing:-.055em}p{margin:.65rem 0}small{font:800 .73rem ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase}
  .fields{display:grid;gap:.55rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,9rem),1fr))}label{display:grid;align-content:space-between;gap:.25rem}input,textarea,button{font:inherit;width:100%;min-width:0;min-height:44px;color:#f3ddc5;background:#252133;border:1px solid #74677d;padding:.35rem .6rem}button{width:auto;cursor:pointer}button:disabled{opacity:.5;cursor:default}textarea{resize:vertical;min-height:72px} :focus-visible{outline:3px solid #f1b389;outline-offset:3px}[aria-invalid=true]{border:2px solid #933619}
  .register-art{display:block;width:100%;height:79px;margin-top:.8rem;background:#211e31;border:1px solid #6a5c70;border-radius:5px}
  [role=status]{background:#2a2638;white-space:pre-wrap;overflow-wrap:anywhere;padding:.55rem;margin:.55rem 0;border-left:2px solid #c28c74}
  .register-art g{opacity:.92;transition:opacity .18s}.register-art[data-ready=false] g{opacity:0}
  @media(prefers-reduced-motion:reduce){.register-art g{transition:none}}
  </style><section aria-label="Cue split"><small>10 / Cut</small><h2>Cue split</h2><p>Split an inclusive frame interval without duplicating or dropping the frame at the cue. The cue starts B.</p><div class="fields">
  ${fields.map(([k,n,t,val,lo,hi])=>'<label>'+n+(t==='textarea'?'<textarea id="'+k+'" maxlength="5000">'+val+'</textarea>':'<input id="'+k+'" type="'+t+'" '+(t==='number'?'required min="'+lo+'" max="'+hi+'" step="1"':'maxlength="40"')+' value="'+val+'">')+'</label>').join('')}</div><svg class="register-art" viewBox="0 0 308 76" aria-hidden="true"><path d="M9 6h290v64H9Z" fill="none" stroke="#5b4d61"/><g></g></svg><p role="status"></p></section>`;
  this.#root.addEventListener('input',()=>this.#paint(true));
  const copy=this.#root.querySelector('button');
  if(copy)copy.onclick=async()=>{try{await navigator.clipboard.writeText(this.#text);this.#root.querySelector('.copy-status').textContent='Copied.'}catch{this.#root.querySelector('.copy-status').textContent='Could not access clipboard. Select and copy the result text.'}};
  this.#paint(false);
 }
 get value(){return Object.fromEntries(fields.map(([key,,t])=>[key,this.#root.getElementById(key)[t==='number'?'valueAsNumber':'value']]))}
 #paint(emit){
  const v=this.value,r=calculate(v),status=this.#root.querySelector('[role=status]'),copy=this.#root.querySelector('button'),art=this.#root.querySelector('.register-art');
  for(const [k] of fields){const el=this.#root.getElementById(k);el.setAttribute('aria-invalid',String(!el.validity.valid))}
  this.#text=r?(r.a.first+'–'+r.a.last+' ('+r.a.count+' frames) / '+r.b.first+'–'+r.b.last+' ('+r.b.count+' frames)'):'';status.textContent=r?this.#text:'Check input values or their permitted relationship.';
  art.dataset.ready=String(!!r);art.querySelector('g').innerHTML=r?draw(v,r):'';if(copy){copy.disabled=!r||!this.#text;this.#root.querySelector('.copy-status').textContent=''}
  
  if(r&&emit)this.dispatchEvent(new CustomEvent('relay-cue',{detail:{...v,...r},bubbles:true,composed:true}));
 }
}
if(!customElements.get('relay-cue'))customElements.define('relay-cue',RelayCue);
