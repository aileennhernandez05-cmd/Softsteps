/* SOFFTE — Alpine Pilates. The photo is a normal, stationary <picture>.
   Canvas draws a transparent volume of falling snow in front of the lens. */
(() => {
 'use strict';
 if(!window.Path2D || !window.ResizeObserver || !window.IntersectionObserver) return;
 const root=document.documentElement;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const scenes=new Map();
 const tau=Math.PI*2, random=Math.random;
 const range=(a,b)=>a+(b-a)*random();
 const clamp=x=>Math.max(0,Math.min(1,x));
 const ease=x=>(x=clamp(x),x*x*(3-2*x));
 let paused=false;

 // Coordinates in the two original exposures. Even-odd contours leave air
 // under the bent elbow, around the tucked leg and on either side of the bar.
 const portrait={
  face:[1238,497,150,187],
  silhouette:new Path2D(`
  M1122 488 C1085 398 1160 333 1239 330 C1321 324 1390 425 1355 510
  L1333 550 Q1405 605 1411 686 L1462 714 Q1540 742 1528 931
  L1535 1120 L1573 1302 Q1589 1211 1651 1241 Q1706 1242 1695 1319
  L1817 1299 V1660 L115 2120 L42 1601 L186 1579 L209 1597 L282 1563
  L92 1296 C53 1265 79 1211 125 1224 L404 1339 Q427 1346 430 1380
  L466 1441 L534 1360 L740 1107 L747 1040 Q725 1005 749 920
  Q764 854 861 821 L967 772 Q1042 719 1112 695 L1197 682 L1196 651
  Q1133 609 1122 488 Z
  M948 905 Q1016 876 1074 873 Q1078 961 1091 986 L1107 1101 L1086 1143
  Q989 941 948 905 Z
  M309 1536 L186 1336 L368 1420 L411 1481 Z
  M1448 1280 L1444 1203 L1401 1195 L1408 1035 Z
  M633 1454 L765 1359 L733 1434 Z`)
 };
 const wide={
  face:[2024,335,108,132],
  silhouette:new Path2D(`
  M1944 326 C1910 250 2011 185 2069 238 Q2135 304 2090 373
  Q2146 424 2147 463 L2192 484 Q2245 529 2228 682 L2259 875
  Q2270 807 2346 855 L2347 898 L2512 876 L2513 703 L2550 702 L2545 900
  L2720 957 L2720 1060 L1263 1357 L1186 1082 L1286 1065 L1302 1076 L1350 1054
  L1219 864 Q1190 829 1235 822 L1432 901 L1484 974 L1530 915 L1677 742 L1677 693
  Q1660 599 1735 567 L1831 519 Q1904 461 1996 459 L1996 436 Q1948 405 1944 326 Z
  M1820 609 L1912 586 Q1911 647 1930 726 L1919 775 Q1846 626 1820 609 Z
  M1378 1037 L1280 893 L1414 957 L1440 997 Z
  M1598 981 L1692 908 L1675 967 Z
  M2142 802 L2148 709 L2174 844 L2166 811 Z`)
 };

 // Cache soft, irregular clusters at several focus distances. A flake's
 // projected area, blur, velocity and exposure all depend on its distance.
 const stamps=[];
 function flakeStamp(blur){
  const c=document.createElement('canvas');c.width=c.height=48;
  const g=c.getContext('2d');g.translate(24,24);
  const spots=blur<.5?9:4;
  for(let i=0;i<spots;i++){
   const theta=tau*i/spots+range(-.4,.4),offset=i===0?0:range(1,8)*(1-blur*.72);
   const x=offset*Math.cos(theta),y=offset*Math.sin(theta)*.78;
   const radius=range(5,8)+11*blur+(i===0?3:0);
   const grad=g.createRadialGradient(x,y,0,x,y,radius);
   const alpha=i===0 ? .94-.26*blur : .49;
   grad.addColorStop(0,'rgba(255,255,255,'+alpha+')');
   grad.addColorStop(.23+.12*(1-blur),'rgba(244,250,255,'+alpha*.76+')');
   grad.addColorStop(.68,'rgba(232,244,255,'+alpha*.21+')');
   grad.addColorStop(1,'rgba(227,240,255,0)');
   g.fillStyle=grad;g.fillRect(x-radius,y-radius,2*radius,2*radius);
  }
  return c;
 }
 function makeStamps(){
  if(stamps.length)return;
  for(const defocus of [.26,.06,.12,.65,1])stamps.push(Array.from({length:5},()=>flakeStamp(defocus)));
 }
 // Floor describes the depth-specific ground plane. Few flakes are between
 // the lens and the sitter, and very few of those are close to the lens.
 const bands=[
 // population, diameter,   speed,    opacity,   floor,      focus
  [116, 1.25,3.15,  .039,.097, .27,.71, .45,.57, 0],
  [ 62, 2.7,5.2,  .078,.152, .4,.88,  .55,.69, 1],
  [ 24, 3.75,7.4,  .104,.214, .37,.84, .64,.79, 2],
  [ 15, 4.1,6.9,  .138,.267, .26,.56, 1.1,1.1, 2],
  [  9, 7.25,13.5, .183,.333, .21,.48, 1.1,1.1, 3],
  [  2, 14,25,    .238,.400, .11,.28, 1.1,1.1, 4]
 ];
 function seed(p,initial,w,h){
  const b=bands[p.z];
  p.floor=range(b[7],b[8]);
  p.x=range(-.04,1.04)*w;
  p.y=initial?range(-.05,p.floor)*h:-30;
  p.size=range(b[1],b[2]);p.fall=range(b[3],b[4]);p.alpha=range(b[5],b[6]);
  p.turn=range(1.5,4.6);p.roll=range(0,tau);p.sway=range(.04,.29);p.drift=range(-.15,.20);
  p.phase=range(0,tau);p.delay=range(-.45,.45);
  p.art=stamps[b[9]][Math.floor(random()*5)];
  return p;
 }
 function create(host){
  const photo=host.querySelector('img'),mini=host.matches('.menuEdit');
  if(!photo) return;
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{alpha:true});
  if(!ctx)return;
  canvas.setAttribute('aria-hidden','true');canvas.className='snow-air';host.append(canvas);
  let toggle=null;
  if(!mini&&!host.hasAttribute("data-look")){
   toggle=document.createElement('button');toggle.type='button';toggle.className='weather-switch';
   toggle.addEventListener('click',()=>{
    paused=!paused;root.classList.toggle('weather-paused',paused);sync();
   });host.append(toggle);
  }
  let w=0,h=0,ratio=1,unit=1,visible=false,request=0,previous=0,elapsed=range(0,27);
  let mask,face,layerBreak=0,items=[],originX=0,originY=0,span=0,exposureKey;
  function resize(){
   if(!photo.naturalWidth||!host.clientWidth||!host.clientHeight)return;
   const iw=photo.naturalWidth,ih=photo.naturalHeight;
   const key=[iw,ih,host.clientWidth,host.clientHeight,window.devicePixelRatio].join('/');
   if(key===exposureKey)return;
   exposureKey=key;
   w=host.clientWidth;h=host.clientHeight;
   ratio=Math.min(window.devicePixelRatio||1,2,Math.sqrt(2100000/(w*h)));
   canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
   ctx.setTransform(ratio,0,0,ratio,0,0);
   const exposure=iw>ih?wide:portrait;
   const crop=getComputedStyle(photo).objectPosition.split(' ').map(v=>parseFloat(v)/100);
   const scale=Math.max(w/iw,h/ih);
   originX=(w-iw*scale)*crop[0];originY=(h-ih*scale)*crop[1];span=ih*scale;
   const [x,y,rx,ry]=exposure.face;
   face=[originX+x*scale,originY+y*scale,rx*scale,ry*scale];
   mask=new Path2D();mask.rect(0,0,w,h);
   mask.addPath(exposure.silhouette,new DOMMatrix([scale,0,0,scale,originX,originY]));
   unit=Math.max(1.04,Math.min(1.92,span/515));
   const density=Math.min(3.25,Math.max(.35,(w*h/206000)**.61))*(mini ? .65 : 1);
   items=[];makeStamps();
   bands.forEach((b,z)=>{
    if(z===3)layerBreak=items.length;
    for(let i=0;i<Math.round(b[0]*density);i++)items.push(seed({z},true,w,h));
   });
   draw(0);play();
  }
  function draw(dt){
   if(!w||!h)return;
   const t=elapsed;
   ctx.clearRect(0,0,w,h);
   ctx.save();ctx.clip(mask,'evenodd');
   const fallScale=Math.max(330,Math.min(1080,span));
   for(let i=0;i<items.length;i++){
    if(i===layerBreak){ctx.restore();ctx.save()}
    const p=items[i],rear=i<layerBreak;
    // A gust crosses the slope, reaching adjacent flakes at different times.
    const gust=t-p.x*.0034+p.y*.0018+p.delay;
    const air=.19+.20*Math.sin(gust*.76)+.12*Math.sin(gust*1.23-1.6)+.16*Math.sin(gust*.32);
    const roll=p.roll+t*p.turn, flutter=t*1.61+p.phase;
    const vx=air+p.drift+p.sway*Math.sin(flutter)+.06*Math.cos(roll);
    const step=dt*p.fall*fallScale;
    p.x+=step*vx;p.y+=step*(.94+.10*Math.cos(flutter*.86)+.055*Math.sin(roll));
    if(p.x>w+22)p.x=-21;else if(p.x< -22)p.x=w+21;
    const floor=rear?Math.min(h+28,originY+p.floor*span):h+28;
    if(p.y>floor){seed(p,false,w,h);continue}
    const distance=rear?ease((floor-p.y)/(span*.072)):1;
    const flutterLight=.82+.13*Math.cos(roll)+.05*Math.sin(flutter*.7);
    let alpha=p.alpha*distance*flutterLight;
    if(!rear){
     // Keep the eyes clear and ease out of the bottom type area.
     const r2=((p.x-face[0])/face[2])**2+((p.y-face[1])/face[3])**2;
     alpha*=.07+.93*ease((r2-.5)/1.65);
     alpha*=1-.69*ease((p.y/h-.69)/.26);
    }
    if(alpha<.009)continue;
    const d=unit*p.size*(.94+.10*Math.sin(roll));
    const angle=.22*Math.sin(roll)-Math.atan(vx),c=Math.cos(angle),s=Math.sin(angle);
    ctx.globalAlpha=alpha;
    ctx.setTransform(ratio*c,ratio*s,-ratio*s,ratio*c,ratio*p.x,ratio*p.y);
    const length=d*(1.07+.27*Math.abs(Math.cos(roll)))+Math.min(1.6,p.fall*fallScale*.005);
    ctx.drawImage(p.art,-d/2,-length/2,d,length);
   }
   ctx.restore();
  }
  function ok(){
   return visible&&!host.hidden&&w>0&&!document.hidden&&!paused&&!reduced.matches&&!root.classList.contains('still')&&
    (mini||!root.classList.contains('locked'));
  }
  function frame(now){
   request=0;
   if(!host.isConnected||!ok())return;
   if(!previous)previous=now;
   const delta=now-previous;
   if(delta>=1000/63){
    const dt=Math.min(.06,delta*.001);previous=now;elapsed+=dt;draw(dt);
   }
   request=requestAnimationFrame(frame);
  }
  function play(){
   if(toggle){
    const spanish=root.lang==='es';
    toggle.setAttribute('aria-label',spanish?(paused?'Reanudar nieve':'Pausar nieve'):(paused?'Resume snowfall':'Pause snowfall'));
    toggle.setAttribute('aria-pressed',String(paused));
   }
   if(!ok()){cancelAnimationFrame(request);request=0;previous=0}
   else if(!request)request=requestAnimationFrame(frame);
  }
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;play()});
  const sizing=new ResizeObserver(resize);
  photo.addEventListener('load',resize);observer.observe(host);sizing.observe(host);
  return {play,dispose(){
   cancelAnimationFrame(request);observer.disconnect();sizing.disconnect();
   photo.removeEventListener('load',resize);canvas.remove();toggle?.remove();items=[];
  }};
 }
 let feature;
 function sync(){
  const host=document.querySelector('[data-campaigns]');
  if(feature?.host!==host){
   feature?.dispose();
   feature=host?mountCampaign(host,()=>paused,()=>{
    paused=!paused;
    root.classList.toggle('weather-paused',paused);
    sync();
   }):null;
  }
  feature?.sync();
  const off=reduced.matches||root.classList.contains('still');
  for(const [host,scene] of scenes){
   if(off||!host.isConnected){scene.dispose();scenes.delete(host)}
   else scene.play();
  }
  if(off)return;
  document.querySelectorAll('[data-snow]').forEach(host=>{
   if(scenes.has(host))return;
   const scene=create(host);if(scene)scenes.set(host,scene);
  });
 }
 const edits=new MutationObserver(sync);
 edits.observe(root,{attributes:true,attributeFilter:['class','lang']});
 for(const parent of document.querySelectorAll('main,#drawer'))edits.observe(parent,{childList:true});
 reduced.addEventListener('change',sync);
 document.addEventListener('visibilitychange',sync);
 window.addEventListener('pageshow',sync);
 sync();
})();
