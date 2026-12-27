'use strict';
let es=query.get('lang')==='es'||(!query.has('lang')&&navigator.language.startsWith('es'));
const tr=(a,b)=>es?b:a;
const token=fragment.get('order')||'', eventId=query.get('event')||'';
if(token)history.replaceState(null,'',location.pathname+location.search);
let p=Object.hasOwn(BY_ID,query.get('pair'))?query.get('pair'):'',source='',photo='',processing=false;
const nextLang=()=>{es=!es;document.documentElement.lang=es?'es':'en'};
const fits=()=>[['small',tr('Runs small','Chico')],['true',tr('True to size','Talla normal')],['large',tr('Runs large','Grande')]];
const shot=()=>p?`<img src="${thumb(BY_ID[p])}" alt=""><span>${esc(pairTitle(BY_ID[p]))}</span>`:tr('Choose your pair','Elige tu par');
// Some mobile browsers add EXIF or color tags even to a canvas export.
function removeMetadata(url){
 const bin=atob(url.split(',')[1]);
 let out=bin.slice(0,2),i=2;
 while(i+4<=bin.length&&bin.charCodeAt(i)===255){
  const marker=bin.charCodeAt(i+1);
  if(marker===218)return 'data:image/jpeg;base64,'+btoa(out+bin.slice(i));
  const len=bin.charCodeAt(i+2)*256+bin.charCodeAt(i+3);
  if(len<2)break;
  if(!(marker>=224&&marker<=239)&&marker!==254)out+=bin.slice(i,i+2+len);
  i+=2+len;
 }
 throw Error();
}
async function resize(file){
 if(file.size>20000000||!/^image\/(jpeg|webp|png|heic|avif)$/.test(file.type))throw Error();
 const im=new Image(),url=URL.createObjectURL(file);
 try{
  im.src=url;await im.decode();
  let scale=Math.min(1,1440/Math.max(im.naturalWidth,im.naturalHeight));
  const c=document.createElement('canvas');
  while(scale>0.002){
   c.width=Math.round(im.naturalWidth*scale);c.height=Math.round(im.naturalHeight*scale);
   const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(im,0,0,c.width,c.height);
   const jpg=c.toDataURL('image/jpeg',.83);if(jpg.length<=970000)return removeMetadata(jpg);
   scale*=.74;
  }
  throw Error();
 }finally{URL.revokeObjectURL(url)}
}
function showForm(old={}){
 document.documentElement.lang=es?'es':'en';
 tools.innerHTML=`<button class="text" id="lang">${tr('Español','English')}</button>`;
 root.innerHTML=`<section class="paper">
 ${source?`<div class="kicker">${esc(source)}</div>`:''}
 <h1>${tr('How did they feel?','¿Qué te parecieron?')}</h1>
 <p class="intro">${tr('Tell us about the grip, the fit, or your last class in them. Every experience is welcome.','Cuéntanos cómo te fue con el agarre y el ajuste en clase. Todas las experiencias son bienvenidas.')}</p>
 <form id="note">
 ${token?`<div class="selected">${shot()}</div>`:`<button type="button" id="pick" class="selected"><span class="pair" id="chosen">${shot()}</span><span class="chev" aria-hidden="true"></span></button>`}
 <fieldset class="rating"><legend>${tr('Your rating','Tu calificación')}</legend>
 <div class="stars">${[1,2,3,4,5].map(n=>`<label><input type="radio" name="rating" value="${n}" aria-label="${n} ${tr('out of 5','de 5')}" required ${Number(old.rating)===n?'checked':''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 15.1 8.4 22 9.4 17 14.3 18.2 21.2 12 17.9 5.8 21.2 7 14.3 2 9.4 8.9 8.4Z"/></svg></label>`).join('')}<output id="rated"></output></div></fieldset>
 <fieldset><legend>${tr('Fit','Ajuste')} <span class="hint">${tr('Optional','Opcional')}</span></legend><div class="fits">${fits().map(([v,s])=>`<label><input type="radio" name="fit" value="${v}" ${old.fit===v?'checked':''}><span>${s}</span></label>`).join('')}</div></fieldset>
 <label>${tr('Your review','Tu reseña')}<textarea name="body" rows="4" required maxlength="1500" minlength="8" placeholder="${tr('What would you tell a friend?','¿Qué le dirías a una amiga?')}">${esc(old.body)}</textarea></label>
 <div class="photo"><input type="file" id="snap" class="visually" accept="image/jpeg,image/png,image/webp,image/heic,image/avif"><label for="snap" class="text">${tr('Add a photo','Agrega una foto')}</label><span class="hint">${tr('Optional','Opcional')}</span><div id="preview"></div></div>
 <label>${tr('Display name','Nombre público')} <span class="hint">${tr('Optional','Opcional')}</span><input name="author" value="${esc(old.author)}" autocomplete="off" maxlength="36" placeholder="${tr('Anonymous','Anónimo')}"></label>
 <input tabindex="-1" aria-hidden="true" class="visually" name="website" autocomplete="off">
 <label class="check"><input name="consent" type="checkbox" required ${old.consent?'checked':''}><span>${tr('I’ve tried this pair. SOFFTE may publish my review, display name and any photo I own and include.','He probado este par. SOFFTE puede publicar mi reseña, mi nombre y la foto que me pertenece y que adjunto.')}</span></label>
 <p class="hint">${tr('Leave out private details. We check all reviews for spam and personal information before publishing.','Evita datos privados. Revisamos todas las reseñas para detectar spam y datos personales antes de publicarlas.')} <a class="text" target="_blank" href="/privacy${es?'?lang=es':''}">${tr('Privacy','Privacidad')}</a></p>
 <p id="err" class="error" role="alert"></p><button type="submit" class="fill wide">${tr('Submit review','Enviar reseña')}</button></form></section>`;
 const form=el('#note'),error=el('#err'),send=el('#note [type=submit]');
 el('#lang').onclick=()=>{if(processing||send.disabled)return;const saved=Object.fromEntries(new FormData(form));nextLang();showForm(saved)};
 if(!token)el('#pick').onclick=()=>{
  pop(tr('Your pair','Tu par'),`<div class="picker">${CATALOG.map(q=>`<button data-p="${q.id}" aria-pressed="${q.id===p}"><img loading="lazy" src="${thumb(q)}" alt=""><span>${esc(pairTitle(q))}</span></button>`).join('')}</div>`);
  modal.querySelectorAll('[data-p]').forEach(btn=>btn.onclick=()=>{p=btn.dataset.p;el('#chosen').innerHTML=shot();error.textContent='';modal.close()});
 };
 function rate(){const n=Number(form.elements.rating.value);el('#rated').textContent=n?n+' / 5':'';el('.stars').querySelectorAll('label').forEach((node,i)=>node.classList.toggle('on',i<n))}
 rate();form.addEventListener('change',rate);
 function preview(){
  el('#preview').innerHTML=photo?`<img alt="${tr('Photo preview','Vista previa')}" src="${photo}"><button type="button" class="text">${tr('Remove','Quitar')}</button>`:'';
  if(photo)el('#preview button').onclick=()=>{photo='';el('#snap').value='';preview()};
 }
 preview();
 el('#snap').onchange=async e=>{
  const f=e.target.files[0];if(!f||processing)return;
  processing=send.disabled=e.target.disabled=true;error.textContent='';
  try{photo=await resize(f)}catch{photo='';error.textContent=tr('Try a JPG or PNG up to 20 MB.','Prueba una foto JPG o PNG de hasta 20 MB.')}
  finally{processing=send.disabled=e.target.disabled=false;preview()}
 };
 form.onsubmit=async e=>{
  e.preventDefault();if(processing||send.disabled)return;
  if(!p){error.textContent=tr('Choose your pair first.','Primero elige un par.');el('#pick').focus();return}
  const b=Object.fromEntries(new FormData(form));
  send.disabled=true;error.textContent='';
  try{
   await api('submit',{...b,product:p,token,event:eventId,photo,consent:!!b.consent,rating:Number(b.rating)});
   photo='';tools.innerHTML='';
   root.innerHTML=`<section class="paper done"><img src="${thumb(BY_ID[p])}" alt=""><h1>${tr('Thank you.','Gracias.')}</h1><p>${tr('Your review is with the SOFFTE team. We’ll check it before it appears on the product page.','El equipo de SOFFTE recibió tu reseña. La revisaremos antes de publicarla en la página del producto.')}</p><a href="/pilates-grip-socks" class="fill">${tr('Explore the collection','Ver la colección')}</a></section>`;
   scrollTo(0,0);
  }catch(ex){error.textContent=es?'No se pudo enviar. '+ex.message:ex.message;send.disabled=false}
 };
}
(async()=>{
 try{
  if(token){const r=await api('check',{token});p=r.product;source=tr('Your order','Tu pedido')}
  else if(eventId)source=(await api('popup?id='+encodeURIComponent(eventId))).title;
  showForm();
 }catch(e){
  root.innerHTML=`<section class="paper"><h1>${tr('Review link','Enlace de reseña')}</h1><p>${esc(e.message)}</p><a href="/" class="text">SOFFTE</a></section>`;
 }
})();
