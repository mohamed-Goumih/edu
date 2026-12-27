/* GoumihEdu — décoration hivernale autonome, décembre à février. */
(() => {
  'use strict';
  const month = new Date().getUTCMonth();
  if (![11, 0, 1].includes(month) || document.getElementById('ge-winter-layer')) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches) return;
  const add = (tag, cls, parent) => {
    const element = document.createElement(tag);
    if (cls) element.className = cls;
    if (parent) parent.appendChild(element);
    return element;
  };
  const style = add('style', '', document.head);
  style.id = 'ge-winter-style';
  style.textContent = `
#ge-winter-layer{position:fixed;inset:0;overflow:hidden;pointer-events:none!important;z-index:25;contain:layout paint style;user-select:none}
#ge-winter-layer *{pointer-events:none!important;box-sizing:border-box}
#ge-winter-layer .ge-w-lane{position:absolute;top:0;bottom:0;overflow:hidden}
#ge-winter-layer .ge-w-flake{position:absolute;top:-22px;left:var(--x);color:#edfaff;font:700 var(--size)/1 system-ui,sans-serif;text-shadow:0 0 2px #448bc7,0 0 4px #9ac8e9;opacity:var(--opacity);will-change:transform;animation:ge-w-fall var(--duration) linear var(--delay) infinite}
#ge-winter-layer .ge-w-dot{height:var(--size);width:var(--size);background:#f7fdff;border-radius:50%;box-shadow:0 0 4px #77aee1}
#ge-winter-layer .ge-w-mascot{position:absolute;bottom:max(18px,env(safe-area-inset-bottom));left:50%;width:var(--mascot-width);transform:translateX(-50%);filter:drop-shadow(0 2px 3px #1b4d6b40)}
#ge-winter-layer .ge-w-mascot svg{display:block;width:100%;height:auto;overflow:visible;transform-origin:50% 92%;animation:ge-w-mascot-play 4.8s ease-in-out infinite;will-change:transform}
#ge-winter-layer .ge-w-orbit{transform-box:view-box;transform-origin:50% 48%;animation:ge-w-orbit 5s linear infinite}
#ge-winter-layer .ge-w-wave{transform-box:view-box;transform-origin:66% 48%;animation:ge-w-wave 1.7s ease-in-out infinite}
@keyframes ge-w-fall{0%{transform:translate3d(0,-12px,0) rotate(0deg)}35%{transform:translate3d(var(--drift),36vh,0) rotate(100deg)}70%{transform:translate3d(calc(var(--drift)*-.6),74vh,0) rotate(210deg)}100%{transform:translate3d(0,calc(100vh + 42px),0) rotate(360deg)}}
@keyframes ge-w-mascot-play{0%,100%{transform:translate(0,0) rotate(-4deg)}25%{transform:translate(5px,-10px) rotate(7deg)}50%{transform:translate(0,-19px) rotate(-3deg)}75%{transform:translate(-5px,-7px) rotate(-9deg)}}
@keyframes ge-w-orbit{to{transform:rotate(360deg)}}
@keyframes ge-w-wave{0%,100%{transform:rotate(-12deg)}50%{transform:rotate(28deg)}}
#ge-winter-layer.ge-w-paused *{animation-play-state:paused!important}
@media(prefers-reduced-motion:reduce){#ge-winter-layer{display:none!important}}
@media print{#ge-winter-layer{display:none!important}}
`;
  const layer = add('div', '', document.body);
  layer.id = 'ge-winter-layer';
  layer.setAttribute('aria-hidden', 'true');
  layer.setAttribute('inert', '');
  // A handful of nearly translucent flakes pass over the page without intercepting clicks.
  const veil=add('div','ge-w-lane',layer);
  veil.style.left='0';veil.style.width='100%';
  for(let i=0;i<6;i++){
    const f=add('span','ge-w-flake ge-w-dot',veil);
    f.style.setProperty('--x',(9+i*16+(Math.random()*4))+'%');
    f.style.setProperty('--size',(2+Math.random()*2)+'px');
    f.style.setProperty('--opacity','.25');
    f.style.setProperty('--duration',(20+i*3)+'s');
    f.style.setProperty('--delay',(-i*4-2)+'s');
    f.style.setProperty('--drift',(i%2?8:-8)+'px');
  }
  const lanes = Array.from({length:4}, (_, n) => {
    const lane = add('div', 'ge-w-lane', layer);
    for (let k=0; k<9; k++) {
      const dot = k%3!==0;
      const flake = add('span', dot?'ge-w-flake ge-w-dot':'ge-w-flake', lane);
      if (!dot) flake.textContent = k%2?'❄':'✳';
      const random=(lo,hi)=>lo+Math.random()*(hi-lo);
      flake.style.setProperty('--x',random(8,85)+'%');
      flake.style.setProperty('--size',random(dot?2:7,dot?5:13)+'px');
      flake.style.setProperty('--opacity',random(.35,.78).toFixed(2));
      flake.style.setProperty('--duration',random(14,28).toFixed(1)+'s');
      flake.style.setProperty('--delay',-random(1,27).toFixed(1)+'s');
      flake.style.setProperty('--drift',random(-10,10).toFixed(1)+'px');
    }
    return lane;
  });
  const mascot = add('div','ge-w-mascot',layer);
  mascot.innerHTML = `<svg viewBox="0 0 84 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <ellipse cx="43" cy="94" rx="27" ry="4" fill="#95c9ec" opacity=".45"/>
    <g fill="#edf9ff" stroke="#8ebbd9" stroke-width="2"><circle cx="42" cy="74" r="20"/><circle cx="42" cy="48" r="15"/><circle cx="42" cy="28" r="12"/></g>
    <path d="M30 20h24l-3-12H34z" fill="#1b4d6b"/><rect x="27" y="18" width="30" height="5" rx="2.5" fill="#1b4d6b"/>
    <path d="M29 39c9 5 17 5 26 0l1 7c-9 5-19 5-28 0z" fill="#f2b705"/>
    <path d="M53 44l3 13 7-3-4-13z" fill="#f2b705"/>
    <g fill="#17213a"><circle cx="38" cy="27" r="1.9"/><circle cx="46" cy="27" r="1.9"/><circle cx="42" cy="52" r="2"/><circle cx="42" cy="72" r="2"/><circle cx="42" cy="81" r="2"/></g>
    <path d="M43 30l10 3-10 2z" fill="#f26b1d"/>
    <path d="M37 35q5 4 10 0" fill="none" stroke="#1b4d6b" stroke-width="1.6" stroke-linecap="round"/>
    <g stroke="#80563c" stroke-width="2.8" stroke-linecap="round" fill="none"><path d="M29 48l-13-9m0 0-3-6m3 6-6 0"/><g class="ge-w-wave"><path d="M55 48l13-10m0 0 3-6m-3 6 6-1"/></g></g>
    <g class="ge-w-orbit" fill="#f4fbff" stroke="#8ebbd9" stroke-width="1.4"><circle cx="9" cy="48" r="5"/><circle cx="75" cy="48" r="4"/></g>
  </svg>`;
  const visibleRect = el => {
    if (!el || el.hidden || getComputedStyle(el).display==='none') return null;
    const r=el.getBoundingClientRect();
    return r.width>1 && r.height>1 ? r:null;
  };
  let frame=0;
  function layout(){
    frame=0;
    const w=document.documentElement.clientWidth, h=innerHeight;
    const app=visibleRect(document.querySelector('.wrap'));
    const l=visibleRect(document.getElementById('railL')), r=visibleRect(document.getElementById('railR'));
    let gaps=[];
    const push=(left,right,cap=104)=>{
      left=Math.max(0,left);right=Math.min(w,right);
      if(right-left<8)return;
      if(right-left>cap){const edge=left===0?left:(right===w?right-cap:(left+right-cap)/2);left=edge;right=edge+cap}
      gaps.push({left,width:right-left});
    };
    if(app){
      if(l){push(0,l.left-3,104);push(l.right+3,app.left-3,30)}
      else push(0,app.left-3,104);
      if(r){push(app.right+3,r.left-3,30);push(r.right+3,w,104)}
      else push(app.right+3,w,104);
    }
    if(gaps.length===0&&w>300){push(0,9,9);push(w-9,w,9)}
    const max=gaps.reduce((best,v)=>!best||v.width>best.width?v:best,null);
    lanes.forEach((lane,i)=>{
      const gap=gaps[i];
      lane.hidden=!gap;
      if(!gap){lane.style.display='none';return}
      lane.style.display='block';
      lane.style.left=gap.left+'px';lane.style.width=gap.width+'px';
      Array.from(lane.children).forEach((flake,k)=>{
        flake.hidden=gap.width<24 && (k>3||!flake.classList.contains('ge-w-dot'));
        flake.style.display=flake.hidden?'none':'';
      });
    });
    if(max&&max.width>=26&&w>=1000&&h>=450){
      mascot.style.display='block';
      mascot.style.left=(max.left+max.width/2)+'px';
      mascot.style.setProperty('--mascot-width',Math.min(78,max.width-3)+'px');
    }else mascot.style.display='none';
    layer.classList.toggle('ge-w-paused',document.hidden||motion.matches);
  }
  const queue=()=>{if(!frame)frame=requestAnimationFrame(layout)};
  window.addEventListener('resize',queue,{passive:true});
  document.addEventListener('visibilitychange',queue);
  motion.addEventListener?.('change',queue);
  const ro=typeof ResizeObserver==='function'?new ResizeObserver(queue):null;
  const mo=new MutationObserver(queue);
  mo.observe(document.body,{attributes:true,attributeFilter:['class']});
  [document.querySelector('.wrap'),document.getElementById('railL'),document.getElementById('railR')].filter(Boolean).forEach(el=>{
    ro?.observe(el);
    mo.observe(el,{attributes:true,attributeFilter:['hidden','style','class']});
  });
  queue();
})();
