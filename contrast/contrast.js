const fields=[["ink", "Text ink (#RRGGBB)", "text", "#1b1752"], ["paper", "Background ink (#RRGGBB)", "text", "#ffcc9c"]];
export function calculate(v){
 if(!fields.every(([id,,type,,lo,hi])=>type==='number'?Number.isInteger(v[id])&&v[id]>=Number(lo)&&v[id]<=Number(hi):typeof v[id]==='string'&&v[id].length<=5000))return null;
 const rgb=h=>/^#[a-f0-9]{6}$/i.test(h)?[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255):null;
 const a=rgb(v.ink),b=rgb(v.paper);if(!a||!b)return null;
 const L=x=>x.map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4).reduce((sum,n,i)=>sum+n*[.2126,.7152,.0722][i],0);
 const x=L(a),y=L(b),ratio=(Math.max(x,y)+.05)/(Math.min(x,y)+.05);return {ratio,normal:ratio>=4.5,large:ratio>=3};
}
export class RelayContrast extends HTMLElement{
 #root;#text='';
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});
  this.#root.innerHTML=`<style>
  :host{display:block;background:#fff0d0;color:#191645;padding:clamp(1rem,3vw,1.6rem);font:15px/1.45 system-ui;border:2px solid #1c1949;box-shadow:5px 5px #171540;color-scheme:light}*{box-sizing:border-box}
  h2{font:900 clamp(1.65rem,5vw,2.6rem)/1 system-ui;margin:.4rem 0;letter-spacing:-.055em}p{margin:.65rem 0}small{font:800 .73rem ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase}
  .fields{display:grid;gap:.55rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,9rem),1fr))}label{display:grid;align-content:space-between;gap:.25rem}input,textarea,button{font:inherit;width:100%;min-width:0;min-height:44px;color:#221948;background:#fff7e6;border:1px solid #312052;padding:.35rem .6rem}button{width:auto;cursor:pointer}button:disabled{opacity:.5;cursor:default}textarea{resize:vertical;min-height:72px} :focus-visible{outline:3px solid #6f27c6;outline-offset:3px}[aria-invalid=true]{border:2px solid #933619}
  .stamp{display:grid;place-items:center;font:800 2.2rem ui-monospace,monospace;color:#ffb17b;height:58px;margin-top:.8rem;background:radial-gradient(circle,#14153f 1.1px,transparent 1.6px) 0 0/7px 7px,#2620c8}.stamp b{transform:rotate(-7deg);transition:transform .25s}.stamp[data-active=true] b{transform:rotate(0deg) scale(1.1)}[role=status]{background:#efe0c2;white-space:pre-wrap;overflow-wrap:anywhere;padding:.55rem;margin:.55rem 0}
  @media(prefers-reduced-motion:reduce){.stamp b{transition:none}}
  </style><section aria-label="Ink contrast"><small>08 / Check</small><h2>Ink contrast</h2><p>Check two solid sRGB colors using WCAG contrast. Texture and opacity are not included.</p><div class="fields">
  ${fields.map(([k,n,t,val,lo,hi])=>'<label>'+n+(t==='textarea'?'<textarea id="'+k+'" maxlength="5000">'+val+'</textarea>':'<input id="'+k+'" type="'+t+'" '+(t==='number'?'required min="'+lo+'" max="'+hi+'" step="1"':'maxlength="40"')+' value="'+val+'">')+'</label>').join('')}</div><div class="stamp" aria-hidden="true"><b>◐</b></div><p role="status"></p></section>`;
  this.#root.addEventListener('input',()=>this.#paint(true));
  const copy=this.#root.querySelector('button');
  if(copy)copy.onclick=async()=>{try{await navigator.clipboard.writeText(this.#text);this.#root.querySelector('.copy-status').textContent='Copied.'}catch{this.#root.querySelector('.copy-status').textContent='Could not access clipboard. Select and copy the result text.'}};
  this.#paint(false);
 }
 get value(){return Object.fromEntries(fields.map(([key,,t])=>[key,this.#root.getElementById(key)[t==='number'?'valueAsNumber':'value']]))}
 #paint(emit){
  const v=this.value,r=calculate(v),status=this.#root.querySelector('[role=status]'),copy=this.#root.querySelector('button'),stamp=this.#root.querySelector('.stamp');
  for(const [k] of fields){const el=this.#root.getElementById(k);el.setAttribute('aria-invalid',String(!el.validity.valid))}
  this.#text=r?(r.ratio.toFixed(2)+':1 · normal AA '+(r.normal?'pass':'fail')+' · large AA '+(r.large?'pass':'fail')):'';status.textContent=r?this.#text:'Check input values or their permitted relationship.';
  stamp.dataset.active=String(emit&&!!r);if(copy){copy.disabled=!r||!this.#text;this.#root.querySelector('.copy-status').textContent=''}
  if(r){stamp.style.background=v.paper;stamp.style.color=v.ink}
  if(r&&emit)this.dispatchEvent(new CustomEvent('relay-contrast',{detail:{...v,...r},bubbles:true,composed:true}));
 }
}
if(!customElements.get('relay-contrast'))customElements.define('relay-contrast',RelayContrast);
