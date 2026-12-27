(()=>{
'use strict';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
window.loadPairReviews=()=>{
 const box=document.querySelector('.feedback[data-product]');if(!box)return;
 const feed=box.querySelector('.reviewFeed'),p=box.dataset.product;
 let seen=0;
 const more=document.createElement('button');more.className='under';more.textContent=t('More reviews','Ver más');
 const load=async()=>{
  more.disabled=true;
  try{
   const res=await fetch('/api/reviews/public?product='+encodeURIComponent(p)+'&offset='+seen,{cache:'no-store'});
   if(!res.ok)throw Error();
   const data=await res.json();
   if(!box.isConnected)return;
   if(seen===0){
    feed.innerHTML=data.count?`<p class="reviewAvg">${data.average.toFixed(1)} / 5 · ${data.count} ${t(data.count===1?'review':'reviews',data.count===1?'reseña':'reseñas')}</p>`:`<p>${t('Have you worn this pair? Share how it felt in class.','¿Ya usaste este par? Cuéntanos cómo te fue en clase.')}</p>`;
    if(data.count){
     const jump=document.createElement('a');jump.className='reviewJump';jump.href='#reviews';jump.textContent='★ '+data.average.toFixed(1)+' ('+data.count+')';
     document.querySelector('.pairTone')?.after(jump);
    }
   }
   for(const r of data.rows){
    const fit={small:t('Runs small','Queda chico'),true:t('True to size','Talla normal'),large:t('Runs large','Queda grande')}[r.fit];
    const source=r.proof==='verified'?t('Verified purchase','Compra verificada'):r.proof==='receipt'?t('Receipt link','Enlace de recibo'):r.channel==='popup'?t('Pop-up','Evento'):'';
    feed.insertAdjacentHTML('beforeend',`<article class="reviewRow"><div><strong>${esc(r.author)}</strong><small>${[source,fit,new Date(r.created).toLocaleDateString(spanish?'es':'en-US',{year:'numeric',month:'short',day:'numeric'})].filter(Boolean).join(' · ')}</small></div><div><span role="img" aria-label="${r.rating}/5">${'★'.repeat(r.rating)+'☆'.repeat(5-r.rating)}</span><p>${esc(r.body)}</p>${r.photo?`<a href="/api/reviews/photo/${r.id}" target="_blank" rel="noopener"><img loading="lazy" src="/api/reviews/photo/${r.id}" alt="${t('Customer photo','Foto del cliente')}"></a>`:''}${r.reply?`<aside><strong>SOFFTE</strong><p>${esc(r.reply)}</p></aside>`:''}</div></article>`);
   }
   seen+=data.rows.length;
   if(seen<data.count&&data.rows.length)box.append(more);else more.remove();
  }catch{if(!seen)feed.textContent=t('Reviews are temporarily unavailable.','Reseñas no disponibles.');more.textContent=t('Try again','Intentar de nuevo');box.append(more)}
  finally{more.disabled=false}
 };
 more.onclick=load;load();
};
window.loadPairReviews();
})();
