'use strict';

// A look binds the campaign photograph, its local atmosphere and the exact SKU.
// Keep a URL for each campaign. The first entry is the homepage and its link preview.
function campaignLooks(t){
 return [
  {id:'alpine',slug:'alpine-pilates',file:'winter',pair:'ruffle-sky',title:t('Alpine Pilates','Pilates alpino'),
   caption:t('Sky & Ivory · Sold out','Cielo y Marfil · Agotado'),
   alt:t('Sky and Ivory ruffle socks on a Pilates reformer in the snow','Calcetines Cielo y Marfil en un reformer sobre la nieve')},
  ...CATALOG.map(p=>({id:p.id,slug:'studio-'+p.id,file:pairPath(p).slice(1),pair:p.id,title:'Bow Slouch',caption:tone(p)+' · '+t('One size','Talla única'),alt:fitAlt(p)}))];
}
function campaignHero(t,first=document.body.dataset.firstLook){
 const all=campaignLooks(t);
 const start=Math.max(0,all.findIndex(s=>s.id===first));
 const looks=all.slice(start).concat(all.slice(0,start));
 return `<section class="alpine oneLook" data-campaigns aria-label="${t('Seasonal collections','Colecciones de temporada')}" aria-roledescription="${t('carousel','carrusel')}">
 ${looks.map((s,i)=>`<div data-look="${s.id}" data-share-path="/${s.slug}" data-pair="${s.pair}" data-caption="${s.caption}" data-title="${s.title}" ${s.id==='alpine'?'data-snow':''} ${i?'hidden':''}>
 <picture>${s.id==='alpine'?`<source media="(min-width:961px), (orientation:landscape)" srcset="campaign/${s.file}-wide.webp">
 <img width="1817" height="2272" srcset="small/${s.file}.webp 960w, medium/${s.file}.webp 1320w, campaign/${s.file}.webp 1817w" sizes="100vw" fetchpriority="${i?'low':'high'}" src="campaign/${s.file}.webp" alt="${s.alt}">`:`<img width="1817" height="2272" fetchpriority="${i?'low':'high'}" src="fit/studio-v2/${s.file}.webp" alt="${s.alt}">`}</picture></div>`).join('')}
 <div class="winterTitle"><div class="lookCopy"><h1><span class="sr">${t('SOFFTE Pilates Grip Socks','Calcetines de Pilates SOFFTE')} · </span><span class="campaignName">${looks[0].title}</span></h1>
 <p>${looks[0].caption}</p></div>
 <a href="${looks[0].id==='alpine'?shopPath+'#available':pairPath(BY_ID[looks[0].pair])}" data-hero-action data-item="${looks[0].pair}" class="under">${looks[0].id==='alpine'?t('Shop Bow Slouch','Ver Bow Slouch'):t('Shop the Look','Ver el look')}</a></div>
 <div class="lookControls">${looks.map((s,i)=>`<button type="button" class="lookSelect" aria-label="${t('Show','Ver')} ${s.title} ${s.caption}" aria-pressed="${i===0}" disabled><span></span></button>`).join('')}
 <button type="button" class="weather-switch" aria-label="${t('Pause animation','Pausar animación')}" aria-pressed="false"></button></div></section>`;
}

function mountCampaign(host,paused,toggle){
 const HOLD=12000, FADE=1500;
 const root=document.documentElement, media=matchMedia('(prefers-reduced-motion: reduce)');
 const stages=[...host.querySelectorAll('[data-look]')], buttons=[...host.querySelectorAll('.lookSelect')];
 const tracks=buttons.map(button=>button.querySelector('span'));
 const title=host.querySelector('.campaignName'),copy=host.querySelector('.lookCopy'),caption=copy.querySelector('p');
 const action=host.querySelector('[data-item]'),control=host.querySelector('.weather-switch');
 const images=stages.map(el=>el.querySelector('img'));
 const chalet=host.querySelector('[data-look="chalet"]');
 const light=chalet?chaletLight(chalet):null;
 const ready=stages.map(()=>false),failed=stages.map(()=>false);
 const events=new AbortController(),opts={signal:events.signal};
 let current=0, transition=null, seen=false, frame=0, previous=0, elapsed=0, touch=null;
 const reduced=()=>media.matches||root.classList.contains('still');
 const active=()=>seen&&host.isConnected&&!document.hidden&&!root.classList.contains('locked');
 const auto=()=>!paused()&&!reduced()&&!host.querySelector(':focus-visible')&&!touch;
 const smooth=x=>x*x*(3-2*x);
 // The fill and the photograph use the same visible time. Completed looks
 // stay white until the sequence wraps or the shopper returns to one.
 function progress(){
  tracks.forEach((track,i)=>{
   const amount=reduced()?Number(i===current):i<current?1:i===current?elapsed/HOLD:0;
   track.style.setProperty('--played',String(amount));
  });
 }
 const next=(direction=1)=>{for(let j=1;j<stages.length;j++){
  const n=(current+j*direction+stages.length)%stages.length;
  if(ready[n])return n;
 }return current};
 function select(n){
  current=n;
  const s=stages[n].dataset;
  title.textContent=s.title;caption.textContent=s.caption;
  action.dataset.item=s.pair;action.href=pairPath(BY_ID[s.pair]);
  if(s.look==='alpine'&&BY_ID[s.pair]?.soldOut)action.href=localizedPath(shopPath)+'#available';
  if(action.hasAttribute?.('data-hero-action'))action.textContent=s.look==='alpine'?t('Shop Bow Slouch','Ver Bow Slouch'):t('Shop the Look','Ver el look');
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(n===j)));
  stages.forEach((el,j)=>el.setAttribute('aria-hidden',String(j!==n)));
  host.dataset.scene=s.look;host.dataset.sharePath=s.sharePath;
  progress();
 }
 function settle(n,position=0){
  transition=null;elapsed=position;
  stages.forEach((el,i)=>{
   el.hidden=i!==n;el.style.removeProperty('opacity');el.style.removeProperty('z-index');
  });
  copy.style.opacity='1';select(n);
 }
 function change(n,manual){
  if(!ready[n])return;
  if(transition)settle(current);
  if(n===current){elapsed=0;progress();return}
  if(paused()||reduced()||!ready[current]){settle(n);return}
  // The outgoing layer stays opaque. Only the incoming picture dissolves.
  const incoming=stages[n];
  incoming.style.zIndex='-2';incoming.style.opacity='0';incoming.hidden=false;
  transition={from:current,to:n,time:0,duration:manual?780:FADE,manual};
 }
 function step(ms){
  frame=0;
  if(!active()||reduced()||paused())return;
  if(!previous)previous=ms;
  // Use visible wall time for the carousel even when the browser throttles frames.
  const delta=ms-previous;
  if(delta>=1000/32){
   previous=ms;
   if(transition){
    const f=transition;
    f.time+=delta;
    const x=Math.min(1,f.time/f.duration);
    stages[f.to].style.opacity=smooth(x);
    copy.style.opacity=smooth(Math.min(1,Math.abs(x-.5)*2.5));
    if(x>=.5&&current!==f.to){elapsed=0;select(f.to)}
    if(x>=1)settle(f.to);
   }else if(auto()&&ready[current]&&next()!==current){
    elapsed=Math.min(HOLD,elapsed+delta);
    tracks[current].style.setProperty('--played',String(elapsed/HOLD));
    if(elapsed===HOLD)change(next(),false);
   }
   if(light&&!light.host.hidden)light.draw(Math.min(.1,delta/1000));
  }
  frame=requestAnimationFrame(step);
 }
 function sync(){
  const off=reduced(),frozen=paused();
  const es=root.lang==='es';
  if((frozen||off)&&transition)settle(current,elapsed);
  progress();
  control.hidden=off;
  control.setAttribute('aria-label',es?(frozen?'Reanudar animación':'Pausar animación'):(frozen?'Resume animation':'Pause animation'));
  control.setAttribute('aria-pressed',String(frozen));
  light?.hide(off);
  if(!active()||off||frozen){cancelAnimationFrame(frame);frame=0;previous=0}
  else if(!frame)frame=requestAnimationFrame(step);
 }
 function loaded(i,value){
  ready[i]=value;failed[i]=!value;
  buttons[i].disabled=!value;
  host.classList.toggle('oneLook',ready.filter(Boolean).length<2);
  // A decoded secondary image can finish before the lead load event.
  if(failed[current]&&ready.includes(true))settle(ready.indexOf(true));
  if(transition&&!ready[transition.to])settle(transition.from);
 }
 images.forEach((image,i)=>{
  image.addEventListener('load',()=>loaded(i,!!image.naturalWidth),opts);
  image.addEventListener('error',()=>loaded(i,false),opts);
  if(image.complete)loaded(i,!!image.naturalWidth);
  buttons[i].addEventListener('click',()=>change(i,true),opts);
 });
 control.addEventListener('click',toggle,opts);
 action.addEventListener('pointerdown',()=>{action.dataset.pressed=action.dataset.item},opts);
 action.addEventListener('pointercancel',()=>{delete action.dataset.pressed},opts);
 action.addEventListener('keydown',()=>{delete action.dataset.pressed},opts);
 host.addEventListener('keydown',e=>{
  if(!['ArrowRight','ArrowLeft'].includes(e.key))return;
  e.preventDefault();const n=next(e.key==='ArrowRight'?1:-1);change(n,true);buttons[n].focus({preventScroll:true});
 },opts);
 host.addEventListener('pointerdown',e=>{
  if(e.target.closest('button,a')||!e.isPrimary||e.button!==0)return;
  touch={x:e.clientX,y:e.clientY,id:e.pointerId};host.setPointerCapture(e.pointerId);
 },opts);
 host.addEventListener('pointerup',e=>{
  if(touch?.id!==e.pointerId)return;
  const dx=e.clientX-touch.x,dy=e.clientY-touch.y;touch=null;
  if(Math.abs(dx)>40&&Math.abs(dx)>1.45*Math.abs(dy))change(next(dx<0?1:-1),true);
 },opts);
 host.addEventListener('lostpointercapture',()=>{touch=null},opts);
 const visible=new IntersectionObserver(([e])=>{seen=e.isIntersecting&&e.intersectionRatio>=.15;sync()},{threshold:[0,.15]});
 visible.observe(host);
 select(current);
 return {host,sync,dispose(){
  cancelAnimationFrame(frame);events.abort();visible.disconnect();light?.dispose();
 }};
}
