const initial=[{id:'flare',name:'Flare',duration:700},{id:'coil',name:'Coil',duration:950},{id:'cut',name:'Cut',duration:450}];
export function frameAt(frames,elapsed){
 let offset=0;for(const f of frames){offset+=f.duration;if(elapsed<offset)return f}return frames.at(-1);
}
const art={
 flare:'<path fill="#ffb17b" d="m248 60 19 63 63-22-32 43 56 29-71 5-9 60-29-45-48 38 16-54-57-11 57-23-16-59 43 39z"/><circle cx="250" cy="157" r="23" fill="#16194c"/>',
 coil:'<path fill="none" stroke="#ffb17b" stroke-width="19" d="M145 165c17-81 150-109 190-32s-100 107-132 44 62-82 79-35-47 50-49 20"/>',
 cut:'<path fill="#ffb17b" d="m113 193 115-110-27 58 127-59-39 59 92 13-157 60 39-57z"/><path fill="#fff0d0" d="m138 181 93-54-52 56z"/>'
};
export class RelayTimeline extends HTMLElement{
 #root;#saved=structuredClone(initial);#draft=structuredClone(initial);#id='flare';#raf=0;
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});
  this.#root.innerHTML=`<style>
  :host{display:block;background:#fff0d0;color:#18163d;padding:clamp(1rem,3vw,1.8rem);font:15px/1.45 system-ui;color-scheme:light;border:2px solid #17163d;box-shadow:6px 6px #14153f}*{box-sizing:border-box}
  h2{font:900 clamp(1.9rem,5vw,3.1rem)/1 system-ui;margin:.35rem 0;letter-spacing:-.06em}small{font:800 .73rem ui-monospace,monospace;text-transform:uppercase;letter-spacing:.12em}p{margin:.6rem 0}
  svg{display:block;width:100%;max-height:390px;background:#2521ca;border:3px solid #1c1948;margin:.75rem 0}
  .ghost{opacity:.22;transform:translate(13px,-10px)}.edge{transform-box:fill-box;transform-origin:left;transform:scaleX(var(--progress,0))}.aperture{transform-box:fill-box;transform-origin:center;animation-duration:260ms;animation-fill-mode:both}[data-active=true] .aperture{animation-name:cut-in}@keyframes cut-in{0%{transform:translateX(-12px) scaleX(.8);opacity:.55}62%{transform:translateX(3px) scaleX(1.025)}100%{transform:none;opacity:1}}
  .rail,.actions{display:flex;gap:.5rem;flex-wrap:wrap;margin:.5rem 0}button,input{font:inherit;min-height:44px;background:#ffce9f;border:1px solid #312052;color:#211947;padding:.35rem .65rem}button{cursor:pointer}button[aria-pressed=true],button[data-primary]{background:#2720c3;color:#fff0d0}button:disabled{opacity:.52;cursor:default}input{background:#fff8e8;width:8rem}:focus-visible{outline:3px solid #6f27c6;outline-offset:3px}[aria-invalid=true]{border:2px solid #933619}
  @media(prefers-reduced-motion:reduce){.aperture{animation:none!important}}
  </style><section aria-label="Story panel timing"><small>01 / Sequence desk</small><h2>Panel timing</h2><p>Set each panel duration, reorder the rail, and play the draft before saving it.</p>
  <svg viewBox="0 0 500 274" aria-hidden="true"><defs><pattern id="dots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="#15143e"/></pattern><clipPath id="window"><path d="M50 44 445 50 421 248 61 241Z"/></clipPath></defs>
  <path fill="#15143e" d="m30 33 431 7-21 218-388 4z"/><path fill="#eee0cb" d="m50 44 395 6-24 198-360-7z"/><path fill="url(#dots)" d="m50 44 395 6-24 198-360-7z" opacity=".64"/>
  <g clip-path="url(#window)"><path fill="#4140e4" d="m51 72 378 30-8 131-355-7z"/><g class="ghost"></g><g class="aperture"></g></g>
  <path d="M73 232h340v8H73Z" fill="#1a1944"/><path class="edge" d="M73 232h340v8H73Z" fill="#ffb17b"/></svg>
  <div class="rail" role="group" aria-label="Frame rail"></div><label>Selected frame duration (ms) <input type="number" min="100" max="4000" step="1" required></label>
  <div class="actions"><button id="earlier">Move earlier</button><button id="later">Move later</button></div>
  <div class="actions"><button id="play" data-primary>Play draft</button><button id="save">Save sequence</button><button id="cancel">Cancel draft</button></div><p role="status"></p></section>`;
  this.#root.querySelector('input').oninput=e=>{
   this.#stop();this.#paint(this.#id,0,false);e.target.setAttribute('aria-invalid',String(!e.target.validity.valid));
   if(e.target.validity.valid)this.#draft.find(f=>f.id===this.#id).duration=e.target.valueAsNumber;
   this.#buttons();this.#status(e.target.validity.valid?'Draft duration updated.':'Enter an integer duration from 100 through 4000 ms.');
  };
  this.#root.getElementById('earlier').onclick=()=>this.#move(-1);this.#root.getElementById('later').onclick=()=>this.#move(1);
  this.#root.getElementById('play').onclick=()=>this.#raf?this.#stop(true):this.#play();
  this.#root.getElementById('save').onclick=()=>{if(!this.#root.querySelector('input').validity.valid)return;this.#stop();this.#saved=structuredClone(this.#draft);this.#draw('Sequence saved.');this.#selected()?.focus();this.dispatchEvent(new CustomEvent('relay-sequence',{detail:this.value,bubbles:true,composed:true}))};
  this.#root.getElementById('cancel').onclick=()=>this.#cancel();
  this.#root.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();this.#cancel()}});
  this.#draw('Draft ready.');
 }
 disconnectedCallback(){this.#stop()}
 get value(){return structuredClone(this.#saved)}
 #selected(){return this.#root.querySelector('.rail [aria-pressed=true]')}
 #cancel(){this.#stop();this.#draft=structuredClone(this.#saved);this.#draw('Draft restored.');this.#selected()?.focus()}
 #move(delta){if(!this.#root.querySelector('input').validity.valid)return;this.#stop();const i=this.#draft.findIndex(f=>f.id===this.#id),j=i+delta;if(j<0||j>=this.#draft.length)return;[this.#draft[i],this.#draft[j]]=[this.#draft[j],this.#draft[i]];this.#draw('Moved to slot '+(j+1)+'.');this.#selected()?.focus()}
 #status(text){this.#root.querySelector('[role=status]').textContent=text+' Total: '+this.#draft.reduce((s,f)=>s+f.duration,0)+' ms.'}
 #buttons(){
  const i=this.#draft.findIndex(f=>f.id===this.#id),valid=this.#root.querySelector('input').validity.valid;
  for(const [id,v] of [['earlier',!valid||i===0],['later',!valid||i===this.#draft.length-1],['play',!valid],['save',!valid||JSON.stringify(this.#saved)===JSON.stringify(this.#draft)]])this.#root.getElementById(id).disabled=v;
 }
 #paint(id,progress,enter){
  const svg=this.#root.querySelector('svg');
  if(svg.dataset.frame!==id||(enter&&svg.dataset.active==='false')){
   const prior=svg.dataset.frame===id?null:svg.dataset.frame;svg.dataset.frame=id;svg.dataset.active='false';
   svg.querySelector('.ghost').innerHTML=art[prior]??'';
   svg.querySelector('.aperture').innerHTML=art[id];
   if(enter){void svg.getBoundingClientRect();svg.dataset.active='true'}
  }
  svg.style.setProperty('--progress',String(progress));
 }
 #draw(text){
  const root=this.#root,rail=root.querySelector('.rail'),input=root.querySelector('input');
  rail.replaceChildren();
  for(const f of this.#draft){
   const b=document.createElement('button');b.textContent=f.name;b.setAttribute('aria-pressed',String(f.id===this.#id));
   b.onclick=()=>{this.#stop();this.#id=f.id;this.#draw(f.name+' selected.');this.#selected()?.focus()};
   b.onkeydown=e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();const i=this.#draft.indexOf(f);rail.children[Math.max(0,Math.min(this.#draft.length-1,i+d))].click()}};
   rail.append(b);
  }
  input.value=this.#draft.find(f=>f.id===this.#id).duration;input.setAttribute('aria-invalid','false');
  this.#paint(this.#id,0,false);this.#buttons();this.#status(text);
 }
 #stop(report=false){if(this.#raf)cancelAnimationFrame(this.#raf);this.#raf=0;this.#root.getElementById('play').textContent='Play draft';if(report){this.#paint(this.#id,0,false);this.#status('Playback stopped.')}}
 #play(){
  this.#root.querySelector('svg').dataset.active='false';
  const total=this.#draft.reduce((s,f)=>s+f.duration,0),start=performance.now();this.#root.getElementById('play').textContent='Stop preview';this.#status('Playing draft.');
  const step=now=>{
   const elapsed=Math.max(0,now-start);const f=frameAt(this.#draft,elapsed);
   this.#paint(f.id,Math.min(elapsed/total,1),true);
   if(elapsed<total)this.#raf=requestAnimationFrame(step);else{this.#stop();this.#status('Playback complete.')}
  };
  this.#raf=requestAnimationFrame(step);
 }
}
if(!customElements.get('relay-timeline'))customElements.define('relay-timeline',RelayTimeline);
