'use strict';

// Christmas morning. Photograph and detail coordinates stay in the same space.
// Light and steam are separate from the garment and never deform the knit.
function chaletLight(host){
 const img=host.querySelector('img'), canvas=document.createElement('canvas');
 const ctx=canvas.getContext('2d',{alpha:true});
 if(!ctx)return {host,draw(){},hide(){},dispose(){}};
 canvas.setAttribute('aria-hidden','true');canvas.className='chalet-air';host.append(canvas);
 const wide={
  width:960, cup:[362,299,1], sun:[242,48], ornament:[134,175],
  field:[100,302,70], slope:.52, shaft:450,
  glass:new Path2D('M130 0 H153 L157 61 L133 61 L94 51 V37 L145 22 Z M177 0 H298 L300 47 L179 57 Z'),
  bulbs:[[42,42,4],[16,96,3],[52,106,2],[81,91,4],[74,158,4],[100,147,3]],
  glints:[[317,285,5],[138,155,4],[405,292,3],[253,70,6]]
 };
 const portrait={
  width:600,cup:[131,365,1.04],sun:[103,75], ornament:[26,136],
  field:[0,177,102], slope:.45, shaft:510,
  glass:new Path2D('M0 0 H51 L55 67 L12 47 L27 27 L0 22 Z M50 87 L59 89 V97 H43 Z M71 0 H164 L171 86 L77 95 Z'),
  bulbs:[[10,38,3],[4,125,3],[7,161,3],[48,183,3],[50,226,3],[13,256,3],[8,202,2]],
  glints:[[84,351,4],[30,117,4],[175,354,4],[147,91,6]]
 };
 // Soft falloff textures are painted just once per visit to the homepage.
 function stamp(color,stops){
  const el=document.createElement('canvas');el.width=el.height=96;
  const g=el.getContext('2d'),r=g.createRadialGradient(48,48,0,48,48,48);
  for(const [s,a] of stops)r.addColorStop(s,'rgba('+color+','+a+')');
  g.fillStyle=r;g.fillRect(0,0,96,96);return el;
 }
 const halo=stamp('255,181,75',[[0,.98],[.09,.74],[.28,.32],[.6,.082],[1,0]]);
 const filament=stamp('255,245,208',[[0,1],[.33,.94],[.6,.39],[1,0]]);
 const dim=stamp('69,32,7',[[0,1],[.32,.87],[.55,.48],[1,0]]);
 const air=stamp('251,250,245',[[0,.92],[.32,.67],[.63,.23],[1,0]]);
 const {sin,cos,PI}=Math;
 const sunshine=stamp('255,220,155',[[0,.98],[.16,.66],[.4,.31],[.8,.042],[1,0]]);
 const bright=stamp('255,250,224',[[0,1],[.14,.92],[.42,.26],[1,0]]);
 // Cache long, feathered strips for the uneven light entering between the branches.
 function shaftTexture(){
  const c=document.createElement('canvas');c.width=240;c.height=480;
  const g=c.getContext('2d');
  const band=g.createLinearGradient(0,0,240,0);
  for(const [pos,a] of [[0,0],[.09,.09],[.2,.44],[.24,.17],[.37,.47],[.46,.95],
   [.5,.87],[.55,.98],[.63,.53],[.68,.23],[.78,.41],[.86,.14],[1,0]]){
   band.addColorStop(pos,'rgba(255,221,166,'+a+')');
  }
  g.fillStyle=band;g.fillRect(0,0,240,480);
  g.globalCompositeOperation='destination-in';
  const fade=g.createLinearGradient(0,0,0,480);
  fade.addColorStop(0,'transparent');fade.addColorStop(.12,'white');
  fade.addColorStop(.52,'rgba(0,0,0,.52)');fade.addColorStop(1,'transparent');
  g.fillStyle=fade;g.fillRect(0,0,240,480);return c;
 }
 const beam=shaftTexture();
 const dust=Array.from({length:51},()=>({u:Math.random(),v:Math.random(),p:Math.random()*PI*2,
  speed:.013+Math.random()*.029,spread:.6+Math.random()*1.9}));
 function light(t){
  const [x,y]=scene.sun;
  // A cloud edge softens the direct light, then clears. Keep the whites below clipping.
  const sky=.50+.29*sin(t*.74-.7)+.15*sin(t*1.19+.62)+.06*cos(t*2.34);
  const wind=sin(t*.55)*5+sin(t*.86)*2;
  ctx.save();ctx.globalCompositeOperation='screen';
  ctx.translate(x,y);ctx.transform(1,0,scene.slope,1,0,0);
  ctx.globalAlpha=.085+.155*sky;
  ctx.drawImage(beam,-99+wind,-49,205,scene.shaft);
  ctx.globalAlpha=.035+.066*sky;
  ctx.drawImage(beam,-131+wind*.6,-52,107,scene.shaft*.92);
  paint(sunshine,16,14,208,201,.13+.27*sky);
  paint(bright,9,12,69,74,.06+.23*sky);
  for(const d of dust){
   const v=(d.v+t*d.speed)%1;
   const sx=169*(d.u-.5)+10*sin(t*.57+d.p)+wind,sy=v*scene.shaft*.68;
   const exposure=sin(PI*v)**1.6*(1-Math.min(1,Math.abs(sx)/104));
   const alpha=exposure*(.35+.51*sky)*(.74+.26*sin(t*2.6+d.p));
   paint(air,sx,sy,d.spread,d.spread,alpha);
  }
  ctx.restore();
  // Small specular reflections belong only to the glazed lip, bauble and sill.
  for(const [i,[gx,gy,r]] of scene.glints.entries()){
   const pulse=(.5+.5*sin(t*(1.03+i*.18)+i*3.8))**5;
   paint(sunshine,gx,gy,6*r,5*r,.07+.42*pulse);
   paint(bright,gx,gy,1.7*r,1.35*r,.08+.86*pulse);
   paint(bright,gx,gy,4.3*r,.28*r,.38*pulse);
  }
  const [ax,ay]=scene.ornament;
  paint(bright,ax,ay,7,7,.09+.36*sky);
  const [cx,cy]=scene.cup;
  paint(sunshine,cx,cy-4,109,83,.02+.104*sky);
  paint(bright,cx+6*sin(t*.5),cy,24,2.1,.04+.17*sky);
 }
 // Slow convection. Vapour narrows at the rim, curls, then breaks up in the light.
 // Compute a small translucent density field once per frame, outside the main canvas.
 const vapour=document.createElement('canvas');vapour.width=112;vapour.height=172;
 const vap=vapour.getContext('2d');
 const pixels=vap.createImageData(vapour.width,vapour.height);
 const profile=Float32Array.from({length:1024},(_,i)=>Math.exp(-i/96));
 function steam(t){
  const [x,y,s]=scene.cup,rgba=pixels.data;
  for(let row=0;row<172;row++){
   const u=(171-row)/171,age=t-4.35*u,swirl=age*1.82+sin(age*.86)*.49;
   const drift=u*(13*sin(1.32*age)+8*cos(swirl*1.53)+16);
   const fade=Math.min(1,16*u)*Math.pow(Math.max(0,sin(PI*(.95*u+.05))),.82)*(1-.42*u);
   const a=48+drift+(3+12*u)*sin(swirl+.4);
   const b=63+drift+(5+u*15)*cos(.85*swirl-.2);
   const c=56+drift+9*cos(swirl*.84+2.5);
   const wa=5.5+9*u+2*sin(swirl*1.65),wb=5+14*u+2*cos(swirl*1.28);
   const densityA=fade*(.68+.26*cos(1.43*swirl));
   const densityB=fade*(.59+.29*sin(1.72*swirl+.6));
   for(let col=0;col<112;col++){
    const da=(col-a)/wa,db=(col-b)/wb,dc=(col-c)/(13+u*10);
    const value=(profile[Math.min(1023,96*da*da|0)]*densityA+
     profile[Math.min(1023,96*db*db|0)]*densityB+
     profile[Math.min(1023,96*dc*dc|0)]*.36*fade);
    const offset=(row*112+col)*4;
    rgba[offset]=255;rgba[offset+1]=249;rgba[offset+2]=236;rgba[offset+3]=value*65;
   }
  }
  vap.putImageData(pixels,0,0);
  ctx.save();ctx.globalAlpha=1;ctx.globalCompositeOperation='screen';
  ctx.drawImage(vapour,x-56*s,y-172*s,112*s,172*s);ctx.restore();
 }
 let scene,flakes=[],t=0;
 function paint(st,x,y,rx,ry,a){
  ctx.globalAlpha=a;ctx.drawImage(st,x-rx,y-ry,rx*2,ry*2);
 }
 function resize(){
  const w=host.clientWidth,h=host.clientHeight,iw=img.naturalWidth,ih=img.naturalHeight;
  if(!w||!h||!iw||!ih)return;
  const scale=Math.max(w/iw,h/ih);
  const [x,y]=getComputedStyle(img).objectPosition.split(' ').map(u=>parseFloat(u)/100);
  const ratio=Math.min(devicePixelRatio||1,2,Math.sqrt(1840000/(w*h)));
  canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
  scene=iw>ih?wide:portrait;
  const factor=ratio*scale*iw/scene.width;
  ctx.setTransform(factor,0,0,factor,ratio*(w-iw*scale)*x,ratio*(h-ih*scale)*y);
  const [left,right,floor]=scene.field;
  flakes=Array.from({length:Math.ceil((right-left)*floor/620)},()=>{
   const depth=Math.random()**1.6;
   return {x:left+Math.random()*(right-left),y:Math.random()*floor,
    phase:Math.random()*2*PI,v:19+depth*66+Math.random()*13,r:1.3+depth*3.15,
    a:.48+Math.random()*.43};
  });
  draw(0);
 }
 function draw(dt){
  if(!scene)return;
  t+=dt;
  ctx.save();ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);ctx.restore();
  ctx.save();ctx.clip(scene.glass);
  const [left,right,floor]=scene.field;
  for(const f of flakes){
   const drift=sin(t*.71-f.y*.005)+.38*cos(1.3*t+f.phase);
   f.x+=dt*f.v*(.13+.2*drift+.09*sin(t*2.1+f.phase));
   f.y+=dt*f.v*(1+.11*cos(t*1.6+f.phase));
   if(f.y>floor+6){f.y=-6;f.x=left+Math.random()*(right-left)}
   if(f.x>right+6)f.x=left-6;
   if(f.x<left-6)f.x=right+6;
   paint(air,f.x,f.y,f.r,f.r*(1+.13*sin(f.phase+2*t)),f.a*(.83+.17*sin(t+f.phase)));
  }
  ctx.restore();
  // A few bulbs warm and fade at a time, each with its own slow filament cycle.
  scene.bulbs.forEach(([x,y,r],i)=>{
   const phase=i*2.39996;
   const level=.5+.34*sin(t*(1.38+.45*sin(i*3.8))+phase)+.16*cos(.79*t+phase*3);
   const glow=level*level;
   if(level<.46)paint(dim,x,y,2.2*r,2.2*r,(.46-level)*1.3);
   paint(halo,x,y,9*r,9*r,.045+.77*glow);
   paint(filament,x,y,1.64*r,1.42*r,glow*.89);
  });
  light(t);steam(t);
  ctx.globalAlpha=1;
 }
 const observer=new ResizeObserver(resize);
 observer.observe(host);img.addEventListener('load',resize);
 return {host,draw,hide(off){canvas.hidden=off},dispose(){
  img.removeEventListener('load',resize);observer.disconnect();canvas.remove();flakes=[];
 }};
}
