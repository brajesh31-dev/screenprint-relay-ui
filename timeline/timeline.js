const initial=[{id:'flare',name:'Flare',duration:700},{id:'coil',name:'Coil',duration:950},{id:'cut',name:'Cut',duration:450}];
export function frameAt(frames,elapsed){
 let offset=0;for(const f of frames){offset+=f.duration;if(elapsed<offset)return f}return frames.at(-1);
}
const art={
 flare:`<path fill="#31284e" d="M0 0h520v246H0z"/><path fill="url(#winter)" d="M0 0h520v246H0z"/><path fill="#f1a77e" d="M0 157c80-16 133-9 188-32s101-18 156-3 134-6 176 9v48H0Z"/><circle cx="369" cy="85" r="36" fill="#ffd6a6"/><path fill="#b37174" d="m0 173 68-69 42 33 61-42 96 75 79-45 98 55 76-13v79H0z"/><path fill="#5a415e" d="m0 179 78-43 58 28 66-18 83 54 92-35 75 41 68-21v61H0z"/><path fill="#1c213a" d="m0 183 20-10 47 24 43-22 33 29 31-15 41 22 58-12 36 27 55-15 66 11 90-15v39H0z"/><path fill="#181b31" stroke="#dd967b" stroke-width=".85" d="m99 199 29-107 24-5 21 106-8 4-17-90-11 0-25 89z"/><path d="M123 119h36m-40 16h44m-49 16h52m-55 17h58m-62 18h65M128 120l37 48m-4-32-46 32m12-49 28 21" fill="none" stroke="#d68273" stroke-width="1.5"/><path d="M141 91q92 45 212 46T520 111" fill="none" stroke="#221a2d" stroke-width="3"/><path d="M141 88q92 45 212 46t167-26" fill="none" stroke="#f3c38e" stroke-opacity=".65"/><path fill="#211d30" d="m286 129 22 2 14 15-3 15h-36l-5-9z"/><path fill="#fbb57f" d="m287 139 10-3v14h-13zm13-3 8 1 8 12-16 1z"/><path d="M0 216q66 6 108-25m-67 39 50-18m278 17 64-10m-173-56q44 17 87 12" fill="none" stroke="#f1a77e" opacity=".46"/>`,
 coil:`<path fill="#b16365" d="M0 0h520v246H0z"/><path fill="url(#winter)" d="M0 0h520v246H0z"/><path fill="#452e48" d="M0 176h520v70H0zM0 34l137 27 21 144-158 21ZM520 64l-88 44-8 111 96-16Z"/><path fill="#161a2b" d="M145 24h226l35 34v143l-20 35H140l-29-31V64Z"/><path fill="#9b5f62" d="M153 33h212l31 31v128l-20 33H154l-33-31V68Z"/><path fill="#42334a" d="M156 42h206l26 25v120l-18 25H159l-29-25V75Z"/><path d="M175 0c23 41 4 54 19 87s68 93 139 89 130-61 187-36" fill="none" stroke="#241c2e" stroke-width="14"/><path d="M172 0c23 41 4 54 19 87s68 93 139 89 130-61 187-36" fill="none" stroke="#f3ad83" stroke-width="5"/><circle cx="276" cy="118" r="69" fill="#171b30" stroke="#de9275" stroke-width="3"/><circle cx="276" cy="118" r="57" fill="#676077" stroke="#e7ac86" stroke-width="2"/><circle cx="276" cy="118" r="45" fill="#292640" stroke="#b67675" stroke-width="3"/><path d="M276 118l-41-30m41 30 3-48m-3 48 42-22m-42 22 40 29m-40-29-2 47m2-47-42 23" fill="none" stroke="#d89982" stroke-width="6"/><circle cx="276" cy="118" r="14" fill="#d39b80" stroke="#232238" stroke-width="5"/><path d="M143 82h55m-54 9h40m176 61h18m-27 9h27m-228 23h35M154 56l-11 15 0 104m219-118 9 16v39" fill="none" stroke="#f2aa82" opacity=".64"/><path fill="#f7bd84" d="M55 88h51v50H55zM449 125h52v19h-52z"/><path d="M63 97h34m-34 8h28m-28 9h31m361 34h47" fill="none" stroke="#572e46"/>`,
 cut:`<path fill="#674662" d="M0 0h520v246H0z"/><path fill="url(#winter)" d="M0 0h520v246H0z"/><path fill="#f2a578" d="M205 0h125l-11 170-37 76h-43l-22-100z"/><path fill="#c77d76" d="m0 123 110-31 96 18 63 42 55-36 58-34 138 15v149H0Z"/><path fill="#4c3b56" d="M0 40l152 61 26 54h-28l13 91H0zm520-4L359 93l-33 66 47 4-28 83h175z"/><path fill="#24203a" d="M0 37l153 61 10 17-163-47zm0 69 158 36 4 11L0 128zm520-72L357 90l-7 16 170-49zm0 67-173 39-8 15 181-28z"/><path d="M0 19l242 113m278-111L292 133M3 194l225-29m292 34-220-33" stroke="#e9a17f" fill="none" opacity=".74"/><path fill="#26233b" d="M137 182l28 1 28 63H69l17-13zm73-21 73-6 64 91H190z"/><path fill="#9f6471" d="M224 164l50-4 51 77H198z"/><path fill="#241e37" d="M237 167l27-1 23 33h-65z"/><path fill="#ffb88a" d="M240 172l15-1 11 21h-32zm20-1 7 0 10 20h-8zM222 215h28v7h-28zm62-1h23l4 8h-24z"/><path d="M173 229l-88 16m263-19 93 19m-263-2 29-28m102-2 46 29" stroke="#f4b786" fill="none" opacity=".7"/><path d="M66 149h63m-55 7h46m273-7h63m-58 8h46" stroke="#d39181" fill="none"/>`
};
const shots={flare:['01','Signal ridge'],coil:['02','Drive wheel'],cut:['03','Terminal approach']};
const screws=[[31,32],[588,32],[31,302],[588,302]].map(([x,y])=>'<g transform="translate('+x+' '+y+')"><circle r="8" fill="#121826" stroke="#758796"/><circle r="5.5" fill="url(#nickel)"/><path d="M-3 2 3-2" stroke="#263340" stroke-width="1.5"/></g>').join('');
const perforations=Array.from({length:19},(_,i)=>'<rect x="'+(78+i*26)+'" y="10" width="13" height="7" rx="1.8"/><rect x="'+(78+i*26)+'" y="248" width="13" height="7" rx="1.8"/>').join('');
export class RelayTimeline extends HTMLElement{
 #root;#saved=structuredClone(initial);#draft=structuredClone(initial);#id='flare';#raf=0;
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});
  this.#root.innerHTML=`<style>
  :host{display:block;background:linear-gradient(155deg,#272737,#1a1a2b 68%);color:#f8e5ce;padding:clamp(.9rem,2.7vw,1.7rem);font:15px/1.45 system-ui;color-scheme:dark;border:1px solid #555971;border-radius:12px;box-shadow:inset 0 1px #c6c8b733,0 13px 23px #0d0b1a90}
  *{box-sizing:border-box}h2{font:normal clamp(1.85rem,4vw,2.7rem)/1 Georgia,serif;margin:.45rem 0 .3rem;letter-spacing:-.035em}
  small{font:700 .68rem ui-monospace,monospace;text-transform:uppercase;letter-spacing:.13em;color:#e9bc94}p{margin:.45rem 0;color:#d5c0b4}
  #film{display:block;width:100%;height:auto;max-height:520px;margin:0;overflow:visible;background:transparent;filter:drop-shadow(0 14px 15px #080712a0)}
  .ghost{opacity:0;mix-blend-mode:screen}.edge{transform-box:fill-box;transform-origin:left;transform:scaleX(var(--progress,0))}
  .aperture{filter:none}.iris{transform-box:fill-box;transform-origin:center}.pulse{opacity:0}.feed{transform:translateY(var(--travel,0px))}
  [data-active=true] .iris{animation:shutter-seat var(--cycle,.3s) cubic-bezier(.21,.78,.34,1) both}
  [data-active=true] .aperture{animation:soft-expose var(--cycle,.3s) linear both}
  [data-active=true][data-negative=true] .aperture{animation-name:expose}
  [data-active=true][data-negative=true] .pulse{animation:inverse-burst var(--cycle,.3s) linear both}
  [data-active=true] .ghost{animation:afterimage var(--cycle,.3s) ease-out both}
  [data-active=true] .feed{animation:pull-down var(--cycle,.3s) cubic-bezier(.23,.75,.35,1.05) both}
  @keyframes shutter-seat{0%{transform:scaleY(.86)}22%{transform:scaleY(.045)}54%{transform:scaleY(1.048)}75%{transform:scaleY(.974)}100%{transform:scaleY(1)}}
  @keyframes expose{0%,21%{filter:brightness(.32)}32%{filter:invert(1) brightness(1.15)}42%{filter:sepia(.24) brightness(1.32)}68%{filter:brightness(1.04)}100%{filter:none}}
  @keyframes soft-expose{0%,22%{filter:brightness(.55)}55%{filter:brightness(1.12)}100%{filter:none}}
  @keyframes inverse-burst{0%,23%{opacity:0}33%{opacity:.78}47%{opacity:.13}65%,100%{opacity:0}}
  @keyframes afterimage{0%,24%{opacity:0;transform:translateX(-4px)}44%{opacity:.24;transform:translateX(2px)}100%{opacity:0;transform:translateX(7px)}}
  @keyframes pull-down{0%{transform:translateY(-6px)}27%{transform:translateY(-17px)}57%{transform:translateY(4px)}81%{transform:translateY(-1px)}100%{transform:translateY(0)}}
  .machine{margin:1rem 0 .58rem}.kicker{display:flex;align-items:center;gap:.6rem}.kicker:before{content:'';height:7px;width:7px;border-radius:50%;background:#f5a26c;box-shadow:0 0 12px #ff8c61}
  .rail,.actions{display:flex;gap:.5rem;flex-wrap:wrap}.rail{margin:.55rem 0 1rem}.actions{margin:.7rem 0 0}.rail button{flex:1 1 7rem;text-align:left}.rail button span{display:block;font:700 .64rem ui-monospace,monospace;letter-spacing:.07em;opacity:.78;margin-bottom:.19rem}
  button,input{font:inherit;min-height:44px;border:1px solid #65738a;color:#f8e5ce;background:linear-gradient(#3b4059,#262940);padding:.4rem .68rem;border-radius:4px;box-shadow:inset 0 1px #b1b8c34a,0 2px #131426}
  button{cursor:pointer}button[aria-pressed=true],button[data-primary]{background:linear-gradient(#ffd5a2,#c98157);color:#281a28;border-color:#f2bf8f;box-shadow:inset 0 1px #fff1d3,0 2px #543329}
  button:active,button[data-resist=true]{transform:translateY(2px);box-shadow:inset 0 2px #1e183374}
  button:disabled{opacity:.47;cursor:default}input{width:8rem}:focus-visible{outline:3px solid #ffc38b;outline-offset:3px}[aria-invalid=true]{border:2px solid #ff9976}
  .work{display:flex;gap:.45rem 1rem;align-items:center;flex-wrap:wrap}.work label{display:flex;gap:.45rem;align-items:center;flex-wrap:wrap}.work .actions{margin:0}.status{font:600 .76rem ui-monospace,monospace;color:#d6c7bd;margin:.9rem 0 .12rem;min-height:1.1em}
  @media(prefers-reduced-motion:reduce){.iris,.aperture,.pulse,.ghost,.feed{animation:none!important}button{transition:none}}
  </style><section aria-label="Story panel timing"><small class="kicker">EDITOR'S BENCH · MODEL SR-03</small><h2>Panel timing</h2><p>Check each cut in the film gate, then save the draft sequence.</p>
  <div class="machine"><svg id="film" viewBox="0 0 620 335" aria-hidden="true" data-active="false"><defs>
   <linearGradient id="nickel" x2="0" y2="1"><stop stop-color="#e5e1d1"/><stop offset=".105" stop-color="#8696a5"/><stop offset=".38" stop-color="#4f5b72"/><stop offset=".52" stop-color="#aab6bd"/><stop offset=".67" stop-color="#4f566e"/><stop offset="1" stop-color="#26283d"/></linearGradient>
   <linearGradient id="plate" x2="0" y2="1"><stop stop-color="#596076"/><stop offset=".28" stop-color="#363c54"/><stop offset=".7" stop-color="#22253b"/><stop offset="1" stop-color="#353c50"/></linearGradient>
   <linearGradient id="winter" x2="0" y2="1"><stop stop-color="#5b5d96"/><stop offset=".55" stop-color="#996b91"/><stop offset="1" stop-color="#ea9d7d"/></linearGradient>
   <linearGradient id="shield" x2="1" y2=".8"><stop stop-color="#e4dec3" stop-opacity=".16"/><stop offset=".24" stop-color="#b9cde2" stop-opacity=".02"/><stop offset=".5" stop-color="#a9cbde" stop-opacity=".04"/><stop offset="1" stop-color="#ddba9a" stop-opacity=".17"/></linearGradient>
   <radialGradient id="halo"><stop stop-color="#ffe4ab" stop-opacity=".88"/><stop offset=".24" stop-color="#f09553" stop-opacity=".35"/><stop offset="1" stop-color="#ed6d42" stop-opacity="0"/></radialGradient>
   <linearGradient id="lightfall" x2="0" y2="1"><stop stop-color="#17162c" stop-opacity=".42"/><stop offset=".19" stop-color="#30264b" stop-opacity="0"/><stop offset=".72" stop-color="#30264b" stop-opacity="0"/><stop offset="1" stop-color="#120e21" stop-opacity=".58"/></linearGradient>
   <pattern id="grain" width="9" height="7" patternUnits="userSpaceOnUse"><path d="M1 1h2m2 4h3" stroke="#ece5c8" stroke-opacity=".24" stroke-width=".43"/><path d="M0 4h1m5-3h1" stroke="#0c0b1e" stroke-opacity=".54" stroke-width=".45"/></pattern>
   <pattern id="brushed" width="43" height="8" patternUnits="userSpaceOnUse"><path d="M0 1h43m-43 3h19m3 0h20m-34 2h24m7 0h5" stroke="#d3d3c2" stroke-opacity=".16" stroke-width=".45"/></pattern>
   <clipPath id="window"><rect x="50" y="45" width="520" height="236" rx="8"/></clipPath>
   <clipPath id="blade"><rect class="iris" x="50" y="45" width="520" height="236" rx="6"/></clipPath>
  </defs>
  <path d="M18 7h584l13 12v287l-15 13H19L5 306V19Z" fill="#16192f" stroke="#121629" stroke-width="3"/>
  <path d="M22 10h575l13 11v281l-13 12H23L11 302V22Z" fill="url(#nickel)" stroke="#9c9f9f" stroke-width="1.2"/>
  <path d="M25 17h570l8 9v271l-9 10H26l-8-10V26Z" fill="url(#plate)" stroke="#29334c" stroke-width="2"/>
  <path d="M25 17h570l8 9v271l-9 10H26l-8-10V26Z" fill="url(#brushed)" opacity=".48"/>
  <path d="M43 40h532l7 8v230l-8 9H44l-7-9V48Z" fill="#16182c" stroke="#141623" stroke-width="4"/>
  <path d="M48 42h523l5 5v233l-5 5H48l-5-5V47Z" fill="#111223" stroke="url(#nickel)" stroke-width="3"/>
  <g clip-path="url(#window)">
   <path d="M50 45h520v236H50Z" fill="#141324"/>
   <g clip-path="url(#blade)"><g transform="translate(50 42)"><g class="aperture"></g><g class="ghost"></g></g></g>
   <path d="M50 45h520v236H50Z" fill="url(#grain)" opacity=".75"/>
   <path d="M50 45h520v236H50Z" fill="url(#lightfall)"/>
   <path class="pulse" d="M50 45h520v236H50Z" fill="#e9c29c" style="mix-blend-mode:screen"/>
   <path d="M50 45h520v236H50Z" fill="url(#shield)"/>
   <path d="M63 55h495l-8 208M65 63v203h483" stroke="#fee7c9" stroke-opacity=".38" fill="none" stroke-width=".8"/>
   <g transform="translate(54 28)"><g class="feed" fill="#ebccb0" opacity=".28">${perforations}</g></g>
   <path d="M64 78V65h17m464 13V65h-17M64 248v12h17m464-12v12h-17" fill="none" stroke="#fbe0b6" stroke-width="1.15" opacity=".66"/>
  </g>
  <path d="M51 287h518m-521 1h523" stroke="#666d82" opacity=".6"/>
  ${screws}
  <circle cx="579" cy="299" r="27" fill="url(#halo)"/><circle cx="579" cy="299" r="3.15" fill="#ffac70" stroke="#6b4339"/>
  <path d="M195 298h232v3H195Z" fill="#14182d"/><path class="edge" d="M195 298h232v3H195Z" fill="#f8ad78"/>
  <text x="54" y="302" fill="#f4c99d" font-family="monospace" font-size="9" letter-spacing="1.8"><tspan class="frame-number">01</tspan> / <tspan class="frame-title">Signal ridge</tspan></text>
  <text x="470" y="302" fill="#c8b9b5" font-family="monospace" font-size="8" letter-spacing="1.2">SINGLE GATE</text>
  </svg></div>
  <div class="rail" role="group" aria-label="Frame rail"></div>
  <div class="work"><label>Selected frame duration (ms) <input type="number" min="100" max="4000" step="1" required></label>
   <div class="actions"><button id="earlier">Move earlier</button><button id="later">Move later</button></div></div>
  <div class="actions"><button id="play" data-primary>Play draft</button><button id="save">Save sequence</button><button id="cancel">Cancel draft</button></div><p role="status" class="status"></p></section>`;
  this.#root.addEventListener('pointerdown',e=>{const button=e.target.closest('button');if(button&&!button.disabled)button.dataset.resist='true'});
  for(const event of ['pointerup','pointercancel','pointerout','focusout'])this.#root.addEventListener(event,e=>{const b=e.target.closest('button');if(b)delete b.dataset.resist});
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
 #paint(id,progress,enter,length=320){
  const svg=this.#root.querySelector('svg');
  if(svg.dataset.frame!==id||(enter&&svg.dataset.active==='false')){
   const prior=svg.dataset.frame===id?null:svg.dataset.frame;svg.dataset.frame=id;svg.dataset.active='false';
   svg.querySelector('.frame-number').textContent=shots[id][0];svg.querySelector('.frame-title').textContent=shots[id][1];
   svg.style.setProperty('--cycle',Math.max(72,Math.min(320,length*.78))+'ms');
   svg.dataset.negative=String(length>=340);
   svg.querySelector('.ghost').innerHTML=art[prior]??'';
   svg.querySelector('.aperture').innerHTML=art[id];
   if(enter){void svg.getBoundingClientRect();svg.dataset.active='true'}
  }
  if(!enter)svg.dataset.active='false';
  svg.style.setProperty('--progress',String(progress));
 }
 #draw(text){
  const root=this.#root,rail=root.querySelector('.rail'),input=root.querySelector('input');
  rail.replaceChildren();
  for(const f of this.#draft){
   const b=document.createElement('button'),id=document.createElement('span');id.textContent=shots[f.id][0]+'  /  '+shots[f.id][1];b.setAttribute('aria-label',f.name);b.append(id,document.createTextNode(f.name));b.setAttribute('aria-pressed',String(f.id===this.#id));
   b.onclick=()=>{this.#stop();this.#id=f.id;this.#draw(f.name+' selected.');this.#paint(f.id,0,true,180);this.#selected()?.focus()};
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
   this.#paint(f.id,Math.min(elapsed/total,1),true,f.duration);
   if(elapsed<total)this.#raf=requestAnimationFrame(step);else{this.#stop();this.#status('Playback complete.')}
  };
  this.#raf=requestAnimationFrame(step);
 }
}
if(!customElements.get('relay-timeline'))customElements.define('relay-timeline',RelayTimeline);
