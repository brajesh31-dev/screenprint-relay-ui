const fields=[["script", "Dialogue", "textarea", "Hold the door. We are not finished."], ["seconds", "Seconds available", "number", "4", "1", "600"], ["wpm", "Delivery (words/min)", "number", "140", "30", "450"]];
export function calculate(v){
 if(!fields.every(([id,,type,,lo,hi])=>type==='number'?Number.isInteger(v[id])&&v[id]>=Number(lo)&&v[id]<=Number(hi):typeof v[id]==='string'&&v[id].length<=5000))return null;
 const words=v.script.trim().split(/\s+/u).filter(Boolean).length,budget=Math.floor(v.seconds*v.wpm/60);
 return {words,budget,remaining:budget-words,needed:(words*60/v.wpm).toFixed(2)};
}
export class RelayDialogue extends HTMLElement{
 #root;#text='';
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});
  this.#root.innerHTML=`<style>
  :host{display:block;background:#fff0d0;color:#191645;padding:clamp(1rem,3vw,1.6rem);font:15px/1.45 system-ui;border:2px solid #1c1949;box-shadow:5px 5px #171540;color-scheme:light}*{box-sizing:border-box}
  h2{font:900 clamp(1.65rem,5vw,2.6rem)/1 system-ui;margin:.4rem 0;letter-spacing:-.055em}p{margin:.65rem 0}small{font:800 .73rem ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase}
  .fields{display:grid;gap:.55rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,9rem),1fr))}label{display:grid;align-content:space-between;gap:.25rem}input,textarea,button{font:inherit;width:100%;min-width:0;min-height:44px;color:#221948;background:#fff7e6;border:1px solid #312052;padding:.35rem .6rem}button{width:auto;cursor:pointer}button:disabled{opacity:.5;cursor:default}textarea{resize:vertical;min-height:72px} :focus-visible{outline:3px solid #6f27c6;outline-offset:3px}[aria-invalid=true]{border:2px solid #933619}
  .stamp{display:grid;place-items:center;font:800 2.2rem ui-monospace,monospace;color:#ffb17b;height:58px;margin-top:.8rem;background:radial-gradient(circle,#14153f 1.1px,transparent 1.6px) 0 0/7px 7px,#2620c8}.stamp b{transform:rotate(-7deg);transition:transform .25s}.stamp[data-active=true] b{transform:rotate(0deg) scale(1.1)}[role=status]{background:#efe0c2;white-space:pre-wrap;overflow-wrap:anywhere;padding:.55rem;margin:.55rem 0}
  @media(prefers-reduced-motion:reduce){.stamp b{transition:none}}
  </style><section aria-label="Dialogue pace"><small>05 / Budget</small><h2>Dialogue pace</h2><p>Estimate word capacity in a timed delivery. Words are whitespace-delimited; pauses are not inferred.</p><div class="fields">
  ${fields.map(([k,n,t,val,lo,hi])=>'<label>'+n+(t==='textarea'?'<textarea id="'+k+'" maxlength="5000">'+val+'</textarea>':'<input id="'+k+'" type="'+t+'" '+(t==='number'?'required min="'+lo+'" max="'+hi+'" step="1"':'maxlength="40"')+' value="'+val+'">')+'</label>').join('')}</div><div class="stamp" aria-hidden="true"><b>≋</b></div><p role="status"></p></section>`;
  this.#root.addEventListener('input',()=>this.#paint(true));
  const copy=this.#root.querySelector('button');
  if(copy)copy.onclick=async()=>{try{await navigator.clipboard.writeText(this.#text);this.#root.querySelector('.copy-status').textContent='Copied.'}catch{this.#root.querySelector('.copy-status').textContent='Could not access clipboard. Select and copy the result text.'}};
  this.#paint(false);
 }
 get value(){return Object.fromEntries(fields.map(([key,,t])=>[key,this.#root.getElementById(key)[t==='number'?'valueAsNumber':'value']]))}
 #paint(emit){
  const v=this.value,r=calculate(v),status=this.#root.querySelector('[role=status]'),copy=this.#root.querySelector('button'),stamp=this.#root.querySelector('.stamp');
  for(const [k] of fields){const el=this.#root.getElementById(k);el.setAttribute('aria-invalid',String(!el.validity.valid))}
  this.#text=r?(r.words+' words · budget '+r.budget+' · '+Math.abs(r.remaining)+(r.remaining<0?' words over':' words left')+' · '+r.needed+' seconds estimated'):'';status.textContent=r?this.#text:'Check input values or their permitted relationship.';
  stamp.dataset.active=String(emit&&!!r);if(copy){copy.disabled=!r||!this.#text;this.#root.querySelector('.copy-status').textContent=''}
  
  if(r&&emit)this.dispatchEvent(new CustomEvent('relay-dialogue',{detail:{...v,...r},bubbles:true,composed:true}));
 }
}
if(!customElements.get('relay-dialogue'))customElements.define('relay-dialogue',RelayDialogue);
