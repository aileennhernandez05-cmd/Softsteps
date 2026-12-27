'use strict';
const q=s=>document.querySelector(s), search=new URLSearchParams(location.search);
q('.brand').innerHTML=soffte;
let es=search.has('lang')?search.get('lang')==='es':navigator.language.startsWith('es');
const i18n=(en,sp)=>es?sp:en;
const stopPage=q('#root').dataset.off==='true';
const lastStep=(off,t)=>off?'':`<a href="/grip-sock-guide" class="text">${t('Find your pair','Encuentra tu par')}</a>`;
function confirmEmailOff(token,t){
 q('#root').innerHTML=`<div class="joinImage"><img src="/fit/studio-v2/bow-slouch-blush.webp" alt=""></div><section class="paper"><h1>${t('Unsubscribe','Cancelar suscripción')}</h1>
 <p class="intro">${t('Stop all SOFFTE marketing emails. Your text preferences will stay the same.','Dejarás de recibir correos promocionales de SOFFTE. Las preferencias de SMS no cambiarán.')}</p>
 <button id="emailOff" class="fill wide">${t('Unsubscribe from emails','Cancelar correos promocionales')}</button><p class="error" role="alert"></p>
 <a href="/unsubscribe" class="text">${t('Use another email or stop texts','Usar otro correo o cancelar SMS')}</a></section>`;
 const btn=q('#emailOff');
 btn.onclick=async()=>{
  btn.disabled=true;
  try{
   const r=await fetch('/api/reviews/leave/'+token,{method:'POST',credentials:'omit',body:new URLSearchParams({'List-Unsubscribe':'One-Click'})});
   if(!r.ok||!(await r.json()).ok)throw Error();
   if(!btn.isConnected)return;
   history.replaceState(null,'',location.pathname+location.search);
   q('#tools').replaceChildren();
   q('.paper').innerHTML=`<h1 tabindex="-1">${t('You’re unsubscribed.','Suscripción cancelada.')}</h1><p class="intro">${t('Marketing emails have stopped. Your text preferences haven’t changed.','Ya no recibirás correos promocionales. Tus preferencias de SMS no cambiaron.')}</p>`;
   q('h1').focus();
  }catch{if(btn.isConnected){q('.error').textContent=t('Try again or use the form below.','Inténtalo otra vez o usa el formulario.');btn.disabled=false}}
 };
}
function view(){
 const off=stopPage||location.hash==='#unsubscribe',lang=es?'es':'en',t=i18n;
 const label=off?t('Unsubscribe','Cancelar suscripción'):t('Join the list','Únete a la lista');
 document.documentElement.lang=lang;
 q('#tools').innerHTML=`<button class="text" type="button">${t('Español','English')}</button>`;
 q('#tools button').onclick=()=>{es=!es;view()};
 if(stopPage&&/^#[0-9a-f]{32}\.[0-9a-f]{64}$/.test(location.hash))return confirmEmailOff(location.hash.slice(1),t);
 q('#root').innerHTML=`<div class="joinImage"><img src="/fit/studio-v2/bow-slouch-blush.webp" alt=""></div><section class="paper">
 <h1>${label}</h1><p class="intro">${off?t('Enter the email or mobile number you want removed from the SOFFTE list.','Escribe el correo o número que quieres dar de baja.'):t('Choose how you’d like to hear about new pairs, Pilates pop-ups and offers.','Elige cómo recibir novedades, eventos de Pilates y ofertas.')}</p>
 <form id="prefForm" method="post" action="/join">
 <label>${t('Email address','Correo electrónico')} <span class="hint">${t('Optional','Opcional')}</span><input name="email" autocomplete="email" maxlength="254" type="email"></label>
 ${off?'':`<label class="check"><input name="mail" type="checkbox"><span>${SOFFTE_CONSENT[lang].email}</span></label>`}
 <label>${t('US mobile number','Celular de EE. UU.')} <span class="hint">${t('Optional','Opcional')}</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" placeholder="(713) 555-0100"></label>
 ${off?'':`<label class="check"><input name="sms" type="checkbox"><span>${SOFFTE_CONSENT[lang].sms}</span></label>`}
 <input tabindex="-1" class="visually" name="website" autocomplete="off" aria-hidden="true">
 <p class="hint"><a href="/privacy" target="_blank">${t('Privacy','Privacidad')}</a> &nbsp;·&nbsp; <a href="/terms" target="_blank">${t('Terms','Términos')}</a></p>
 <p class="error" role="alert" id="issue"></p><button class="fill wide" type="submit">${label}</button></form>
 <a class="text" href="${off?'/join':'/unsubscribe'}${es?'?lang=es':''}">${off?t('Back to signup','Volver al registro'):t('Unsubscribe','Cancelar suscripción')}</a></section>`;
 const form=q('#prefForm'),err=q('#issue'),btn=form.querySelector('[type=submit]');
 form.onsubmit=async e=>{
  e.preventDefault();
  if(btn.disabled)return;
  const data=Object.fromEntries(new FormData(form)),email=data.email.trim(),phone=data.phone.trim();
  if(!email&&!phone){err.textContent=t('Add an email or mobile number.','Ingresa un correo o un celular.');return}
  if(!off&&(!!email!==!!data.mail||!!phone!==!!data.sms)){err.textContent=t('For each channel, enter your contact and check its box. Leave the other blank.','Para cada opción, ingresa tus datos y marca su casilla. Deja las demás en blanco.');return}
  err.textContent='';btn.disabled=true;
  try{
   const res=await fetch('/api/reviews/'+(off?'unsubscribe':'subscribe'),{method:'POST',headers:{'Content-Type':'application/json','X-Soffte':'1'},body:JSON.stringify({email,phone,website:data.website,emailConsent:!!data.mail,smsConsent:!!data.sms,lang,version:SOFFTE_CONSENT.version,source:search.get('source')==='popup'?'popup':'join'})});
   const r=await res.json();
   if(!res.ok||!r.ok)throw Error(r.error||'Try again.');
   if(!form.isConnected)return;
   try{
    if(email&&!off)sessionStorage.setItem('soffte.offer.email',JSON.stringify({email,until:Date.now()+1800000}));
    if(email&&off)sessionStorage.removeItem('soffte.offer.email');
   }catch{}
   form.reset();q('#tools').replaceChildren();
   q('.paper').innerHTML=`<h1 tabindex="-1">${off?t('Request received','Solicitud recibida'):t('Thank you.','Gracias.')}</h1><p class="intro">${off?t('Any matching SOFFTE signups have been stopped.','Cancelamos las suscripciones que coincidan con tus datos.'):r.welcome?t('New signups receive a welcome email from SOFFTE. Previous opt-outs stay in place.','Los nuevos registros reciben un correo de SOFFTE. Las bajas anteriores siguen vigentes.'):t('We’ve received your preferences. Previous opt-outs stay in place.','Recibimos tus preferencias. Las bajas anteriores siguen vigentes.')}</p>${lastStep(off,t)}`;
   q('h1').focus();
  }catch(error){err.textContent=es?'Revisa los datos e inténtalo de nuevo.':error.message;btn.disabled=false}
 };
}
addEventListener('hashchange',view);view();
