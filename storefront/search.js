'use strict';
// All matching happens in memory. No query history, network lookup or keystroke logging.
const pairFinder=(()=>{
 const words=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z0-9]+/g)||[];
 const facets={
  ruffle:'ruffle ruffles ruffled double frill frilly volante volantes doble olan olanes',
  slouch:'slouch slouchy scrunch scrunched scrunchy stacked ruching ribbed fruncido',
  ballet:'ballet ballerina wrap wraps straps crossed crossover barre bailarina cruzado tiras',
  crew:'crew crews classic straight clasico',
  bow:'bow bows bowtie embroidered ribbon mono monos lazo lazos bordado coquette',
  logo:'logo lettering letters soft steps letras',
  cherry:'cherry red burgundy wine cereza rojo roja vino granate',
  peach:'peach apricot orange durazno melocoton naranja',
  cocoa:'cocoa cacao chocolate brown cafe marron',
  mocha:'mocha moca brown cafe marron',
  pink:'pink blush rose dusty rosa rosado rosada palo',
  sky:'sky blue azul cielo celeste',
  baby:'baby blue bebe azul',
  ivory:'ivory white cream offwhite marfil blanco blanca crema',
  winter:'christmas holiday winter snowy alpine navidad invierno nieve',
 };
 const common=new Set(words('soffte softy socks sock grip grips grippy sticky yoga pilates pilate reformer studio trampoline wellness non slip nonslip anti skid calcetines calcetin medias antideslizantes para de con en the and for with'));
 function build(items){
  return items.map(p=>{
   const main=words(p.name+' '+style(p)+' '+tone(p));
   const keys=new Set([...main,...p.colors,p.cat]);
   if(p.cat==='ruffle'||p.cat==='slouch'||p.name.startsWith('Bow'))keys.add('bow');
   if(p.id==='logo-crew')keys.add('logo');
   if(['ruffle-cherry','ruffle-sky'].includes(p.id))keys.add('winter');
   const terms=new Set([...main,...keys,...words(Array.from(keys,k=>facets[k]||'').join(' '))]);
   return {p,main,terms:[...terms]};
  });
 }
 // A single missing, swapped or mistyped letter should still find an otherwise specific style.
 function closeWord(a,b){
  if(a.length<4||Math.abs(a.length-b.length)>1)return false;
  let i=0;
  while(i<a.length&&a[i]===b[i])i++;
  if(a.length===b.length)return a.slice(i+1)===b.slice(i+1)||
    (a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2));
  return a.length>b.length?a.slice(i+1)===b.slice(i):a.slice(i)===b.slice(i+1)
 }
 function find(index,value,featured){
  const parts=words(value.slice(0,80));
  if(!value.trim())return featured;
  if(!parts.length)return [];
  const tokens=parts.filter(k=>!common.has(k));
  if(!tokens.length)return index.map(row=>row.p);
  const ranked=index.map(({p,main,terms})=>{
   let score=0;
   for(const q of tokens){
    if(main.includes(q))score+=10;
    else if(terms.includes(q))score+=7;
    else if(terms.some(w=>w.startsWith(q)))score+=5;
    else if(q.length>=2&&Array.from(common).some(w=>w.startsWith(q)))score+=2;
    else if(terms.some(w=>closeWord(q,w)))score++;
    else return null;
   }
   return {p,score}
  }).filter(Boolean);
  return ranked.sort((a,b)=>b.score-a.score).map(x=>x.p)
 }
 return {build,find}
})();

function search(){
 const index=pairFinder.build(COLLECTION);
 const picks=featured.map(id=>BY_ID[id]);
 const suggestions=[['Blush','Rosa'],['Ivory','Marfil'],['Mocha','Moca']];
 const prompt=t('Search by style or color','Busca por estilo o color');
 openPanel(t('Search','Buscar'),`<div class="finderHead">
 <label class="finder" for="find">${icon('search')}<input id="find" type="search" placeholder="${prompt}" aria-label="${t('Search','Buscar')}" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="search" maxlength="80" aria-controls="results" autofocus></label>
 <button data-act="close" class="cancelFind">${t('Cancel','Cancelar')}</button></div>
 <div class="findScroll">
 <div class="findStyles" role="group" aria-label="${t('Styles','Estilos')}">${suggestions.map(names=>`<button data-find-style="${t(...names)}" aria-pressed="false">${t(...names)}</button>`).join('')}</div>
 <div class="findTitle"><h3 id="hitCount" role="status" aria-live="polite" aria-atomic="true"></h3><a href="${localizedPath(shopPath)}">${t('Shop all','Ver todos')}</a></div>
 <div class="findGrid" id="results"></div>
 <div class="nothingFound" hidden><p>${t('Try a different color or style.','Prueba otro tono o estilo.')}</p><button class="under" data-reset-find>${t('Clear search','Borrar búsqueda')}</button></div></div>`,'search');
 const field=$('#find'),results=$('#results'),title=$('#hitCount'),empty=$('.nothingFound');
 const rows=new Map();
 const extras=new Map();
 let last='';
 const tileSizes='(max-width:760px) 50vw, 280px';
 function tile(p){
  if(!rows.has(p.id)){
   const a=document.createElement('a');
   a.href=localizedPath(pairPath(p));
   a.setAttribute('aria-label',label(p)+', '+(p.soldOut?t('Sold out','Agotado'):'$20'));
   a.innerHTML=`<img decoding="async" ${photoSource(p,p.fit,tileSizes)} alt=""><div><strong>${style(p)}</strong><span>${p.soldOut?t('Sold out','Agotado'):'$20'}</span></div><span>${tone(p)}</span>`;
   rows.set(p.id,a);
  }
  return rows.get(p.id)
 }
 // Keep the very same image nodes as a query narrows, including the second on-foot angle.
 // Predecode the appropriate resolution, and never hold back text or keyboard input.
 const conserve=navigator.connection?.saveData||/^(slow-)?2g$/.test(navigator.connection?.effectiveType);
 function angle(p){
  if(!extras.has(p.id)){
   const image=new Image(...fitSize);
   image.className='findAngle';image.alt='';image.decoding='async';
   image.sizes=tileSizes;
   image.srcset=fitCandidates(p.plain,p.plainThumb);
   image.src=p.plain;
   extras.set(p.id,image);
  }
  return extras.get(p.id)
 }
 function prepare(pairs){
  if(conserve)return;
  for(const p of pairs){
   const image=angle(p);
   if(!image.complete)image.decode?.().catch(()=>{});
  }
 }
 function draw(){
  const query=field.value.trim(),found=pairFinder.find(index,query,picks);
  const key=(query?'query:':'picks:')+found.map(p=>p.id).join('|');
  for(const b of dialog.querySelectorAll('[data-find-style]')){
   const on=b.dataset.findStyle.toLowerCase()===query.toLowerCase();
   if(b.getAttribute('aria-pressed')!==String(on))b.setAttribute('aria-pressed',on)
  }
  if(key===last)return;
  last=key;
  $('.findScroll').scrollTop=0;
  const n=found.length;
  title.textContent=!query?t('Featured pairs','Destacados'):n?n+' '+(n===1?t('pair','par'):t('pairs','pares')):t('No pairs found','Sin resultados');
  empty.hidden=n!==0;
  results.classList.toggle('singlePair',n===1);
  const current=new Set(found.map(p=>p.id));
  for(const [id,row] of rows)if(!current.has(id)&&row.parentNode)row.remove();
  for(const [i,p] of found.entries()){
   const row=tile(p);
   if(n===1&&!row.querySelector('.findAngle'))row.firstElementChild.after(angle(p));
   if(results.children[i]!==row)results.insertBefore(row,results.children[i]||null)
  }
  if(query&&n>1&&n<=5)prepare(found);
 }
 field.addEventListener('input',e=>{if(!e.isComposing)draw()});
 field.addEventListener('compositionend',draw);
 field.addEventListener('keydown',e=>{
  if(e.isComposing)return;
  if(e.key==='Enter'){e.preventDefault();if(results.childElementCount===1)results.firstElementChild.click();else field.blur()}
  if(e.key==='ArrowDown'&&results.firstElementChild){e.preventDefault();results.firstElementChild.focus()}
 });
 $('.findScroll').addEventListener('click',event=>{
  const b=event.target.closest('[data-find-style],[data-reset-find]');
  if(!b)return;
  field.value=b.getAttribute('aria-pressed')==='true'?'':b.dataset.findStyle||'';
  if(b.hasAttribute('data-reset-find'))field.focus({preventScroll:true});
  draw()
 });
 draw();
 if(document.activeElement!==field)field.focus({preventScroll:true});
 if(!conserve)requestAnimationFrame(()=>{
  if(!field.isConnected)return;
  for(const p of COLLECTION){
   const img=tile(p).firstElementChild;
   if(!img.complete)img.decode?.().catch(()=>{});
  }
  prepare(picks);
 });
}

