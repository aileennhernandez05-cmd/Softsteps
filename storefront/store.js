'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
function recall(key,fallback){try{return JSON.parse(localStorage.getItem('softsteps.studio.'+key)??localStorage.getItem('plienne.'+key))??fallback}catch{return fallback}}
let pref=recall('prefs',''),welcomeApplied=pref==='all'&&recall('welcome',false),userStill=false;
function persist(key,val){if(!['prefs','bag','lastPaid'].includes(key)&&pref!=='all')return;try{localStorage.setItem('softsteps.studio.'+key,JSON.stringify(val))}catch{}}
let spanish=pref==='all'?recall('es',navigator.language.startsWith('es')):navigator.language.startsWith('es');
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden&&salesOpen&&(document.querySelector('[data-quick-buy]')||['cart','product','setPanel'].includes(opened)))checkStock();
 const film=$('#film');if(!film)return;
 if(document.hidden)film.pause();
 else if(film.dataset.visible&&film.currentSrc&&!film.dataset.paused&&!motion.matches&&!dialog.open)film.play().catch(()=>{});
});
const t=(en,es)=>spanish?es:en;
const money=n=>'$'+(Number.isInteger(n)?n:n.toFixed(2)), icon=k=>`<svg aria-hidden="true" class="icon"><use href="#${k}"/></svg>`;
let route=document.body.dataset.page||'home';
const shopPath='/pilates-grip-socks';
const activeQuery=new URLSearchParams(location.search);
// Request the offer in this shopping tab. Shopify still enforces eligibility.
function rememberWelcome(active){
 welcomeApplied=active;
 if(active&&typeof payControl==='function')payControl.skip=false;
 try{if(!active)sessionStorage.removeItem('soffte.offer.email')}catch{}
 persist('welcome',active);
 try{
  if(active&&pref!=='all')sessionStorage.setItem('soffte.bag.welcome','1');
  else sessionStorage.removeItem('soffte.bag.welcome');
 }catch{}
}
try{
 const hint=JSON.parse(sessionStorage.getItem('soffte.offer.email'));
 if(hint?.until>Date.now()&&typeof hint.email==='string'){signupEmail=hint.email;rememberWelcome(true)}
 else sessionStorage.removeItem('soffte.offer.email');
}catch{}
if(activeQuery.get('welcome')==='first'&&location.pathname.replace(/\/$/,'')===shopPath){
 rememberWelcome(true);
 const clean=new URL(location.href);
 clean.searchParams.delete('welcome');
 history.replaceState(history.state,'',clean.pathname+clean.search+clean.hash);
}else if(pref!=='all'){
 try{welcomeApplied=sessionStorage.getItem('soffte.bag.welcome')==='1'}catch{}
}
const localizedPath=url=>spanish&&pref!=='all'?url+'?lang=es':!spanish&&navigator.language.startsWith('es')&&pref!=='all'?url+'?lang=en':url;
if(activeQuery.get('lang')==='es'||activeQuery.get('lang')==='en')spanish=activeQuery.get('lang')==='es';
const main=$('main'),dialog=$('dialog');
const salesOpen=document.body.dataset.commerce==='open';
const bag=safeBag(recall('bag',{})),saved=new Set(pref==='all'?recall('saved',[]).filter(id=>BY_ID[id]):[]);
const featured=CATALOG.map(p=>p.id);

const colors={'ruffle-cherry':'#790f29,#f7eee3','ruffle-peach':'#ffbfa4,#f8f2e8','ruffle-blue':'#acc9e4','ruffle-sky':'#a7c2d8,#f7eee5','ruffle-cocoa':'#593730,#f6c3c8','ballet-blush':'#facdd3','mocha-slouch':'#886355','ivory-slouch':'#f4eedf','blush-slouch':'#fad2dc','rose-crew':'#ce8e97','ivory-crew':'#f6efe5','cocoa-crew':'#52372b','logo-crew':'#f7c6cb'};
const films={'ruffle-cherry':'tall','ballet-blush':'ballet','ruffle-sky':'winter','ruffle-cocoa':'cocoa'};
const sizes=()=>[t('One size','Talla única')];
function family(p){return p.name.split(' · ')[0]}
function style(p){return ({Ruffle:t('Double Ruffle','Doble Volante'),'Bow Slouch':t('Bow Slouch','Slouch con Moño'),'Bow Crew':t('Bow Crew','Crew con Moño'),'Logo Crew':t('Logo Crew','Crew con Logo'),'Ballet Wrap':t('Ballet Wrap','Ballet Cruzado')})[family(p)]}
function tone(p){const s=p.name.split(' · ')[1];return spanish?({'Cherry & Ivory':'Cereza y Marfil','Sky & Ivory':'Cielo y Marfil','Peach & Ivory':'Durazno y Marfil','Baby Blue':'Azul Cielo','Cocoa & Pink':'Cacao y Rosa',Ivory:'Marfil',Blush:'Rosa Palo',Rose:'Rosa',Cocoa:'Cacao',Mocha:'Moca'})[s]:s}
const label=p=>style(p)+' · '+tone(p);
const count=()=>Object.values(bag).reduce((n,k)=>n+k,0);
function price(n){return Math.floor(n/3)*45+n%3*20}
function bundleName(){return t('The Bow Slouch Trio','Trío Bow Slouch')}
function swatchFill(p){
 const [base,trim]=colors[p.id].split(',');
 return trim?`linear-gradient(135deg,${base} calc(50% - .5px),${trim} calc(50% + .5px))`:base;
}
function swatches(p,mode='pick'){
 const ids=CATALOG.filter(q=>family(p)===family(q));
 return `<div class="swatches">${ids.map(q=>`<button data-${mode}="${q.id}" aria-label="${label(q)}" title="${tone(q)}" aria-pressed="${q===p}"><i style="background:${swatchFill(q)}"></i></button>`).join('')}</div>`
}
const heart=p=>`<button data-love="${p.id}" aria-pressed="${saved.has(p.id)}" aria-label="${t('Save','Guardar')} ${label(p)}">${icon('heart')}</button>`;
function availableLink(){
 return `<a class="availableLink" href="${localizedPath(shopPath)}#available">${t('Shop Bow Slouch','Ver Bow Slouch')}</a>`
}
function archiveGrid(){
 return `<section class="section pastPairs"><div class="heading"><h2>${t('More Styles','Más estilos')}</h2>${availableLink()}</div><div class="grid">${ARCHIVE.map(p=>card(p)).join('')}</div></section>`
}
function card(p,clean=false){
 if(p.soldOut)return `<article class="card sold"><div class="frame"><a class="product-image" href="${pairPath(p)}" aria-label="${label(p)}">${photo(p)}</a><span class="unavailable">${t('Sold out','Agotado')}</span></div><div class="info"><a class="line" href="${pairPath(p)}"><strong>${style(p)}</strong></a><span class="tone">${tone(p)}</span>${availableLink()}</div></article>`

 return `<article class="card" data-display="${clean?'clean':'all'}">
 <div class="frame"><a class="product-image" href="${pairPath(p)}" aria-label="${label(p)}">${photo(p)}</a>
 ${heart(p)}<button class="quick" data-item="${p.id}" aria-label="${t('View pair','Ver par')} · ${label(p)}">${icon('plus')}</button></div>
 <div class="info">${clean?swatches(p,'shade'):''}<a class="line" href="${pairPath(p)}" aria-label="${label(p)}, $20"><strong>${style(p)}</strong><span>$20</span></a><span class="tone">${tone(p)}</span></div></article>`
}
function fitAlt(p){
 if(!p.setting)return plainAlt(p);
 const where={
  reformer:t('beside a Pilates reformer','junto a un reformer de Pilates'),
  mat:t('on a Pilates mat','sobre una colchoneta de Pilates'),
  barre:t('at the ballet barre','junto a la barra de ballet')
 }[p.setting];
 const detail=p.sideBow?t(' with an embroidered bow on the outer ankle',' con un moño bordado en la parte exterior del tobillo'):'';
 return t(`${label(p)} grip socks${detail}, worn ${where}`,`Calcetines de agarre ${label(p)}${detail}, puestos ${where}`);
}
function plainAlt(p){
 if(p.sideBow)return t(`${label(p)} grip socks with an embroidered bow on the outer ankle`,`Calcetines de agarre ${label(p)} con un moño bordado en la parte exterior del tobillo`);
 return t(`${label(p)} grip socks on foot`,`Calcetines de agarre ${label(p)} puestos`);
}
const cardSizes='(max-width: 740px) 49vw, 24vw';
const fitSize=[1817,2272];
function fitCandidates(src,thumb){
 const grid=src.replace(/(.*\/)/,'$1grid/');
 return `${thumb} 480w, ${grid} 900w, ${src} 1817w`;
}
function photoSource(p,src,sizes){
 if(src===p.fit||src===p.plain){
  const [w,h]=fitSize;
  if(!sizes)return `width="${w}" height="${h}" src="${src}"`;
  const thumb=src===p.fit?p.thumb:p.plainThumb;
  return `width="${w}" height="${h}" src="${src}" srcset="${fitCandidates(src,thumb)}" sizes="${sizes}"`;
 }
 if(src===p.img)return `width="1817" height="2272" src="${src}" srcset="${smallPhoto(p)} 620w, medium${pairPath(p)}.webp 1320w, ${src} 1817w" sizes="${sizes}"`;
 return `src="${src}"`;
}
function photo(p,sizes=cardSizes){
 return `<img loading="lazy" decoding="async" ${photoSource(p,p.fit||p.img,sizes)} alt="${p.fit?fitAlt(p):t(p.alt,p.altEs)}">`;
}
let editIndex=0;
function editName(i){return t(['Neutrals','Blush','Ruffles','Studio Week'],['Neutros','Rosas','Volantes','Semana'])[i]}
function editStrip(){
 const b=BUNDLES[editIndex],n=b.ids.length;
 return `<div class="pairRows row${n}">${b.ids.map((id,i)=>{
  const p=BY_ID[id];
  return `<button data-item="${id}" class="piece" style="--i:${i}">${photo(p,'(max-width:760px) 44vw, 32vw')}<strong>${style(p)}</strong><span>${tone(p)}</span></button>`
 }).join('')}</div>
 <div class="editSummary"><span>3 ${t('pairs','pares')} &nbsp;·&nbsp; <strong>$45</strong></span>
 <button class="black" data-bundle="${b.id}">${t('View Trio','Ver trío')}</button></div>`;
}
function setsPanel(){
 return `<section id="sets" class="setEdit section">
 <div class="heading"><h2>${t('The Bow Slouch Trio','Trío Bow Slouch')}</h2><a class="under" href="${shopPath}">${t('Mix Your Own','Arma el tuyo')}</a></div>

 <div id="chosenEdit" aria-live="polite">${editStrip()}</div></section>`
}
function switchEdit(i){
 if(i===editIndex)return;
 editIndex=i;$$('[data-edit]').forEach((b,n)=>b.setAttribute('aria-pressed',n===i));
 $('#chosenEdit').innerHTML=editStrip();
}
function giftStory(key,title,sub,go,cta){
 const file=key==='gift'?'gifts-under-100':'stocking-stuffers';
 return `<article class="giftTile"><img loading="lazy" decoding="async" src="campaign/${file}.webp" srcset="small/${file}.webp 960w, campaign/${file}.webp 1817w" sizes="(max-width:760px) 100vw, 50vw" alt="${key==='gift'?t('Ivory, mocha and cocoa socks in a gift box','Calcetines marfil, moca y cacao en una caja de regalo'):t('Cherry and Ivory Double Ruffles tied with a satin bow','Calcetines de doble volante cereza y marfil con lazo de satén')}"><div><h2>${title}</h2><p>${sub}</p><button data-go="${go}" class="under">${cta}</button></div></article>`
}
function home(firstLook){
 return `${campaignHero(t,firstLook)}
 <section class="section" id="lineup"><div class="heading"><h2>${t('Pilates Grip Socks','Calcetines de Pilates')}</h2><a href="${shopPath}" class="under">${t('Shop All','Ver todo')}</a></div>
 <div class="grid">${featured.map(id=>card(BY_ID[id],true)).join('')}</div></section>














 ${setsPanel()}${archiveGrid()}${questionsPanel("home")}`
}
function bagDeal(n){
 const bundle=price(n),discounted=welcomeApplied&&n>0&&17*n<bundle;
 return {discounted,amt:discounted?17*n:bundle};
}
function header(){
 $('#promo').innerHTML=welcomeApplied?'<button data-act="bag">'+(count()>=3?t('Best price · 3 for $45','Mejor precio · 3 por $45'):t('15% off · Eligible first orders','15% en primeras compras elegibles'))+'</button>':`<button data-go="sets">${t('$20 a pair &nbsp; · &nbsp; Any 3 for $45','$20 el par &nbsp; · &nbsp; 3 por $45')}</button>`;
 $('header').innerHTML=`<a href="/" data-go="home" class="brand" aria-label="${identity}">${word}</a>
 <nav class="navleft" aria-label="${t('Main navigation','Navegación')}"><a class="desk" href="${shopPath}">Bow Slouch</a><button class="desk" data-go="sets">${t('The Trio','El trío')}</button></nav>
 <div class="searchLane"><button class="searchWide" aria-haspopup="dialog" data-act="search" aria-label="${t('Search','Buscar')}">${icon('search')}<span>${t('Search','Buscar')}</span></button></div>
 <div class="navright"><button class="desk lang" data-act="lang">${t('ES','EN')}</button><button data-act="saved" aria-label="${t('Favorites','Favoritos')}">${icon('heart')}${saved.size?'<span class="dot"></span>':''}</button>
 <button data-act="bag" aria-label="${t('Shopping bag','Bolsa')} (${count()})">${icon('bag')}${count()?`<span class="bagcount">${count()}</span>`:''}</button>
 <button class="menuIcon" data-act="menu" aria-label="${t('Menu','Menú')}">${icon('menu')}</button></div>`;
 document.documentElement.lang=t('en','es');scrollState()
}
// Separate the two edges so slight reversals and iOS rubber-banding never stutter.
let compactHeader;
function scrollState(){
 const next=scrollY>(compactHeader?10:44);
 if(next===compactHeader)return;
 compactHeader=next;
 document.body.classList.toggle('filled',next);
}
let page=route,filters={type:'',color:'',size:''},selected='',opened='',lastFocus;

function infoLink(k,title){if(k==='privacy'||k==='terms')return `<a href="/${k}">${title}</a>`;return `<button data-info="${k}">${title}</button>`}
function newsletter(compact=false){
 return `<form class="signup" data-signup="${compact?'welcome':'footer'}" action="/join" method="post">
 <label class="sr" for="${compact?'welcomeEmail':'footerEmail'}">${t('Email address','Correo electrónico')}</label>
 <div class="address"><span aria-hidden="true">✉</span><input type="email" required maxlength="254" autocomplete="email" id="${compact?'welcomeEmail':'footerEmail'}" placeholder="${t('Email address','Correo electrónico')}"><button type="submit" aria-label="${t('Sign up for SOFFTE emails','Suscribirme a los correos de SOFFTE')}">→</button></div>
 <small>${SOFFTE_CONSENT[spanish?'es':'en'].email} <a href="/privacy" target="_blank">${t('Privacy','Privacidad')}</a></small>
 <a class="subscribeText" href="${localizedPath('/join')}">${t('Prefer text updates?','¿Prefieres mensajes de texto?')}</a><span class="signupStatus" role="status"></span>
 </form>`
}
function footer(){
 const helpLinks=`<a href="${localizedPath('/review')}">${t('Write a Review','Escribe una reseña')}</a><a href="/grip-sock-guide">${t('Fit & Colors','Talla y colores')}</a>`+infoLink('shipping',t('Shipping & Returns','Envíos y devoluciones'))+infoLink('size',t('Size Guide','Tallas'))+`<button data-act="faq">${t('FAQs','Preguntas')}</button>`;
 const moreLinks=`<a href="${localizedPath('/join')}">${t('Email & Text Updates','Novedades por correo y SMS')}</a><a href="/about">${t('About','Acerca de')} ${identity}</a><a href="${shopPath}">${t('All Pilates Socks','Todos los calcetines')}</a><button data-act="join">${t('Welcome Offer','Oferta de bienvenida')}</button><button data-act="lang">${t('Español','English')}</button>`;
 $('footer').innerHTML=`<div class="manifesto"><h2>${t(identity+' makes Pilates socks that hold steady on the reformer and feel soft all the way home.',identity+' crea calcetines de Pilates con agarre en el reformer y suavidad hasta llegar a casa.')}</h2></div>
 <div class="resources">
 <section class="letter"><h2>${t('First to Know','Entérate primero')}</h2><p>${t('Join for new colors, limited sets and 15% off your first order at launch.','Recibe novedades y un 15% en tu primera compra en el lanzamiento.')}</p>${newsletter()}</section>
 <details class="footGroup"><summary>${t('Help','Ayuda')}</summary><div>${helpLinks}</div></details>
 <details class="footGroup"><summary>${t('More','Más')}</summary><div>${moreLinks}</div></details></div>
 <div class="socialRail"><button data-act="share"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V2m-5 5 5-5 5 5M5 10H3v11h18V10h-2"/></svg>${t('Share','Compartir')}</button>
 <button data-act="copy"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-2 2M14 10a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l2-2"/></svg>${t('Copy Link','Copiar enlace')}</button></div>
 <nav class="policies" aria-label="${t('Site information','Información')}">${infoLink('map',t('Sitemap','Mapa del sitio'))}${infoLink('access',t('Accessibility','Accesibilidad'))}${infoLink('privacy',t('Privacy','Privacidad'))}${infoLink('terms',t('Terms','Términos'))}<a href="/unsubscribe${spanish?'?lang=es':''}">${t('Unsubscribe','Cancelar suscripción')}</a><button data-act="prefs">${t('Cookie Settings','Cookies')}</button><button data-act="optout">${t('Do Not Sell or Share My Personal Information','No vender ni compartir mis datos personales')}</button></nav>
 <div class="footEnd"><span>© 2026 ${identity}</span><button data-go="home" aria-label="${t('Back to top','Volver arriba')}">${word}</button><span>USD $</span></div>`;
 adaptFooter();
}
const largeFooter=matchMedia('(min-width:761px)');
function adaptFooter(){$$('.footGroup').forEach(d=>d.open=largeFooter.matches)}
largeFooter.addEventListener('change',adaptFooter);
function information(key){
 const entries={
 shipping:[t('Shipping & Returns','Envíos y devoluciones'),t('US standard shipping is $8 below $45 and free at $45 or more after discounts. Review shipping and return policies at checkout.','Envío estándar en EE. UU. por $8 o gratis desde $45 después de descuentos. Consulta las políticas al pagar.')],
 size:[t('Size Guide','Guía de tallas'),t('Bow Slouch comes in one size in all three colors.','Bow Slouch viene en talla única en los tres colores.')],
 about:['SOFFTE',t('Bow Slouch in Blush, Ivory and Mocha.','Bow Slouch en Rosa, Marfil y Moca.')],
 access:[t('Accessibility','Accesibilidad'),t('Use Tab to move between controls, Enter to choose an item and Escape to close a panel. Tap a product image to enlarge it. The store follows your reduced motion setting. You can also pause animation here.','Usa Tab para moverte, Enter para elegir y Escape para cerrar. Toca una foto para ampliarla. Respetamos la preferencia de movimiento reducido.')],
 privacy:[t('Privacy','Privacidad'),t('Your bag stays in this browser. If you allow preferences, this preview also remembers favorites, language and the welcome offer. If you sign up, SOFFTE stores your contact and your choices. The storefront uses no advertising pixels or third-party analytics.','La bolsa queda en este navegador. Si aceptas preferencias, se recuerdan favoritos, idioma y oferta. Si te registras, SOFFTE guarda tus datos y preferencias. Esta tienda no utiliza píxeles publicitarios ni análisis de terceros.')],
 terms:salesOpen?[t('Terms','Términos'),t('Review final prices, discounts and store policies at checkout.','Revisa precios, descuentos y políticas al pagar.')]:[t('Preview Terms','Términos de la vista previa'),t('This public preview shows sample pricing in US dollars. Checkout is off. Photos include AI campaign and catalog studies. Confirm final colors, embroidery and soles against physical samples before ordering. The welcome discount is a simulation.','Vista pública con precios de muestra en USD. Los pagos están desactivados. Algunas fotografías se crearon con IA. Confirma colores, bordados y suelas con muestras físicas. El descuento es una simulación.')],
 map:[t('Sitemap','Mapa del sitio'),'']
 };
 const [title,body]=entries[key];
 let extra='';
 if(key==='map')extra=`<nav class="links"><a href="/">SOFFTE</a><a href="${shopPath}">Bow Slouch</a><button data-go="sets">${bundleName()}</button>${infoLink('size',entries.size[0])}${infoLink('privacy',entries.privacy[0])}${infoLink('terms',entries.terms[0])}</nav>`;
 if(key==='privacy')extra=`<button class="under" data-act="prefs">${t('Cookie Settings','Cookies')}</button>`;
 if(key==='access')extra=`<button class="under" data-act="motionMode">${userStill?t('Use system setting','Usar ajuste del dispositivo'):t('Reduce motion','Reducir movimiento')}</button>`;
 openPanel(title,`<div class="details reading"><p>${body}</p>${extra}</div>`,'helpPanel');
}
let mailReady=false;
function signupNote(){
 if(!mailReady)return t('Signup request received. Welcome emails are paused.','Solicitud recibida. Los correos de bienvenida están en pausa.');
 return t('New signups receive a welcome email from SOFFTE.','Los nuevos registros reciben un correo de SOFFTE en tu correo.');
}
function welcome(){
 $('#invite')?.remove();offered=true;
 const message=signupNote()+' '+(salesOpen?t('First-order eligibility is confirmed at checkout.','Confirmamos la oferta al pagar.'):t('Your 15% offer starts at launch.','Tu 15% de descuento estará disponible al abrir la tienda.'));
 openPanel(identity,`<div class="offerArt"><img src="fit/studio-v2/bow-slouch-blush.webp" alt=""></div>
 <div class="offerCopy"><h2>${welcomeApplied?t('Thank you.','Gracias.'):t('15% Off Your First Order','15% en tu primera compra')}</h2>
 <p>${welcomeApplied?message:salesOpen?t('Join for new shades and early access to limited sets.','Recibe nuevos tonos y acceso anticipado.'):t('Join for early access to new shades and sets. Your offer starts at launch.','Descubre nuevos tonos y sets antes que nadie. Oferta válida desde el lanzamiento.')}</p>
 ${welcomeApplied?`<a class="under" href="${localizedPath('/grip-sock-guide')}">${t('Find your pair','Encuentra tu par')}</a>`:newsletter(true)}
 <button class="pass" data-act="close">${welcomeApplied?t('Continue','Continuar'):t('No thanks','No, gracias')}</button></div>`,'welcome');
}
document.addEventListener('submit',async e=>{
 const f=e.target;if(!f.matches('[data-signup]'))return;
 e.preventDefault();if(f.dataset.busy)return;
 const input=f.querySelector('[type=email]'),status=f.querySelector('.signupStatus');
 f.dataset.busy='true';f.setAttribute('aria-busy','true');status.textContent=t('Saving…','Guardando…');
 try{
  const res=await fetch('/api/reviews/subscribe',{method:'POST',headers:{'Content-Type':'application/json','X-Soffte':'1'},body:JSON.stringify({source:f.dataset.signup,email:input.value.trim(),emailConsent:true,phone:'',lang:spanish?'es':'en',version:SOFFTE_CONSENT.version})});
  const data=await res.json();
  if(!res.ok||!data.ok)throw Error(data.error||'Please try again.');
  signupEmail=input.value.trim();
  try{sessionStorage.setItem('soffte.offer.email',JSON.stringify({email:signupEmail,until:Date.now()+1800000}))}catch{}
  f.reset();mailReady=data.welcome===true;rememberWelcome(true);status.textContent=signupNote();
  if(f.dataset.signup==='footer'){
   const guide=document.createElement('a');guide.href=localizedPath('/grip-sock-guide');guide.className='subscribeText';guide.textContent=t('Find your pair','Encuentra tu par');
   f.replaceChildren(status,guide);status.tabIndex=-1;status.focus({preventScroll:true});
  }
  if(f.isConnected&&f.dataset.signup==='welcome'&&opened==='welcome')welcome();
 }catch(err){status.textContent=spanish?'No se pudo guardar. Inténtalo otra vez.':err.message}
 finally{delete f.dataset.busy;f.removeAttribute('aria-busy')}
});
function setPrivacy(level){
 pref=level;persist('prefs',level);
 if(level==='essential'){
  rememberWelcome(welcomeApplied);
  for(const key of ['es','saved','welcome','dismissed']){
   try{for(const prefix of ['softsteps.studio.','plienne.'])localStorage.removeItem(prefix+key)}catch{}
  }
 }else{persist('es',spanish);persist('saved',[...saved]);rememberWelcome(welcomeApplied)}
 $('#cookieChoice')?.remove();if(opened==='preference')closePanel();scheduleOffer();
}
function settings(optout=false){
 $('#cookieChoice')?.remove();
 const title=optout?t('Your Privacy Choices','Tus opciones de privacidad'):t('Cookie Settings','Cookies');
 openPanel(title,`<div class="details reading"><h3>${t('Essential storage','Almacenamiento esencial')}</h3><p>${t('This storefront keeps your bag and privacy choice on this device. It does not sell or share personal information for advertising.','Guardamos la bolsa y la opción de privacidad en este dispositivo. No vendemos ni compartimos información con fines publicitarios.')}</p>
 <h3>${t('Optional preferences','Preferencias opcionales')}</h3><p>${t('Remember favorites, language and your offer on future visits. Choosing essentials only clears these saved preferences.','Recordar favoritos, idioma y oferta en próximas visitas. Solo lo esencial elimina las preferencias guardadas.')}</p>
 <p>${pref==='all'?t('Preferences enabled','Preferencias activadas'):t('Essentials only','Solo esenciales')}</p></div>`,'preference',`<button class="black" data-act="minimal">${t('Use Essentials Only','Solo esenciales')}</button><button class="under" data-act="allow">${t('Allow Preferences','Aceptar preferencias')}</button>`);
}
function cookieNotice(){
 if(pref||$('#cookieChoice')||dialog.open)return;
 document.body.insertAdjacentHTML('beforeend',`<aside id="cookieChoice" aria-label="${t('Cookie choices','Opciones de cookies')}">
 <button data-act="minimal" class="x" aria-label="${t('Close with essentials only','Cerrar con lo esencial')}">${icon('close')}</button>
 <p>${t('Your bag stays on this device. May we also remember favorites, language and your welcome offer?','Tu bolsa queda en este dispositivo. ¿Podemos recordar tus favoritos, idioma y oferta?')}</p>
 <div><button data-act="minimal">${t('Essentials Only','Solo esenciales')}</button><button data-act="allow">${t('Allow Preferences','Aceptar preferencias')}</button></div>
 <button class="under" data-act="prefs">${t('Cookie Settings','Cookies')}</button></aside>`);
}
let offered=false,offerTimer;
function scheduleOffer(){
 clearTimeout(offerTimer);
 try{if(sessionStorage.getItem('soffte.offer.closed'))return}catch{}
 if(lastPurchase()||offered||welcomeApplied||!pref||(pref==='all'&&recall('dismissed',0)>Date.now()-7*86400000))return;
 offerTimer=setTimeout(()=>{
  if(dialog.open||document.hidden||$('#cookieChoice')){scheduleOffer();return}
  if(offered||welcomeApplied||$('#invite'))return;
  offered=true;document.body.insertAdjacentHTML('beforeend',`<aside id="invite"><button data-act="join">${t('Get 15% Off','Obtén un 15%')}</button><button data-act="dismiss" aria-label="${t('Dismiss offer','Cerrar oferta')}">${icon('close')}</button></aside>`);
 },7000);
}
async function social(native){
 const id=new URLSearchParams(location.search).get('pair'),pair=Object.hasOwn(BY_ID,id)&&BY_ID[id];
 // Share a stable URL for the current frame, independent of the recipient’s carousel clock.
 const story=route==='home'&&(!location.hash||location.hash==='#home')&&$('[data-campaigns]')?.dataset.sharePath;
 const url=location.origin+(pair?pairPath(pair):story||location.pathname+location.hash);
 try{
  if(native&&navigator.share){await navigator.share({title:identity,url});return}
  await navigator.clipboard.writeText(url);
  const control=$(native?'[data-act="share"]':'[data-act="copy"]');
  const html=control.innerHTML;control.textContent=t('Link copied','Copiado');
  setTimeout(()=>control.innerHTML=html,2100);
 }catch(error){
  if(error.name!=='AbortError')openPanel(t('Share','Compartir'),'<div class="details"><input id="shareurl" readonly aria-label="URL"></div>','helpPanel');
  if($('#shareurl')){$('#shareurl').value=url;$('#shareurl').select()}
 }
}

function filtered(){return CATALOG.filter(p=>(!filters.type||p.cat===filters.type)&&(!filters.color||p.colors.includes(filters.color)))}
function shop(){
 return `<section class="section listing" id="available"><div class="heading"><h1>Bow Slouch</h1><span>${t('One size · $20 each · 3 for $45','Talla única · $20 · 3 por $45')}</span></div><div class="grid">${CATALOG.map(p=>card(p)).join('')}</div></section>${archiveGrid()}${questionsPanel('shop')}`





}
function render(){
 $('#film')?.pause();document.body.classList.toggle('catalog',page==='shop');main.innerHTML=pageContent(page);header();footer();choreograph();window.loadPairReviews?.();
 if(salesOpen&&$('[data-quick-buy]')){applyStock();checkStock()}
}
function go(place,historyChange=true){
 closePanel(false);
 const target=place==='shop'?'shop':'home';
 if(target!==route){
  const path=localizedPath(target==='shop'?shopPath:'/')+(target==='shop'?(filters.type?'#'+filters.type:''):place==='home'?'':'#'+place);
  return historyChange?location.assign(path):location.replace(path);
 }
 if(historyChange&&location.hash!=='#'+place){
  const url=new URL(location.href);url.searchParams.delete('pair');url.searchParams.delete('offer');url.hash=place==='home'||place==='shop'?'':place;history.pushState({},'',url);
 }
 const el=['sets','gifts','campaign','lineup'].includes(place)?document.getElementById(place):null;
 if(el) el.scrollIntoView({behavior:motion.matches||!historyChange?'instant':'smooth'});else window.scrollTo({top:0,behavior:'instant'});
 scrollState()
}
const empty=(msg,cmd='shop')=>`<div class="empty"><p>${msg}</p><button class="black" ${cmd==='shop'?'data-go="shop"':'data-act="clear"'}>${cmd==='shop'?t('Shop All','Ver todo'):t('Clear filters','Borrar filtros')}</button></div>`;
function openPanel(title,body,kind='',bottom=''){
 if(!dialog.open)lastFocus=document.activeElement;
 opened=kind;dialog.className=kind;
 const heading=kind==='search'?`<h2 id="dtitle" class="sr">${title}</h2>`:`<div class="dhead"><h2 id="dtitle">${title}</h2><button aria-label="${t('Close','Cerrar')}" data-act="close">${icon('close')}</button></div>`;
 dialog.innerHTML=`${heading}<div class="dbody">${body}</div>${bottom?`<div class="dfoot">${bottom}</div>`:''}`;
 if(!dialog.open){$('#film')?.pause();dialog.showModal();document.documentElement.classList.add('locked')}
 $('.dbody').scrollTop=0;
 if(salesOpen&&['cart','product','setPanel'].includes(kind)){applyStock();checkStock()}
}
function closePanel(focus=true){
 if(!dialog.open)return;
 if(opened==='preference'&&!pref){pref='essential';persist('prefs',pref);scheduleOffer()}
 if(opened==='welcome'){persist('dismissed',Date.now());try{sessionStorage.setItem('soffte.offer.closed','1')}catch{}}
 if(!pref)setTimeout(cookieNotice,1100);
 dialog.close();const film=$('#film');if(film?.dataset.visible&&!film.dataset.paused&&film.currentSrc&&!motion.matches)film.play().catch(()=>{});document.documentElement.classList.remove('locked');opened='';dialog.innerHTML='';if(focus&&lastFocus?.isConnected)lastFocus.focus({preventScroll:true})
}
function sizing(){
 return `<div class="subline"><strong>${t('One size','Talla única')}</strong><span id="sizeMsg" role="status"></span></div>`
}
// Each surface owns its own pending choice. An older decode cannot win after a
// second tap, closing the drawer, navigating back or changing the filter.
const pendingTone=new WeakMap();
function sourcePhotos(p){
 const names=[t('Pair laid flat','Par en plano'),t('Sole','Suela'),t('Paper sleeve','Envoltorio de papel'),t('Folded soles','Suelas dobladas')];
 const originals=[p.original,p.sole,p.wrap,p.fold].filter(Boolean);
 const real=`<details class="sources"><summary>${t('Original product photos','Fotos originales del producto')}</summary><div>${originals.map((src,i)=>`<button data-original-photo type="button"><img loading="lazy" decoding="async" src="${src}" alt="${label(p)} · ${names[i]}"></button>`).join('')}</div></details>`;
 if(!p.details)return real;
 const photos=p.details.map((file,i)=>`<button data-original-photo type="button"><img loading="lazy" decoding="async" width="600" height="750" data-master="fit/details/${file}.webp" src="fit/details/small/${file}.webp" alt="${label(p)} · ${names[i]}"></button>`);
 return `<details class="sources stills"><summary>${t('Details &amp; packaging','Detalles y empaque')}</summary><div>${photos.join('')}</div></details>`+real;
}
function viewIndex(rail){
 return Math.max(0,Math.min(rail.children.length-1,Math.round(rail.scrollLeft/Math.max(1,rail.clientWidth))));
}
function shadeTargets(root,mode){
 if(mode==='card')return [root.querySelector('.product-image')];
 return Array.from(root.querySelectorAll('.photoSlide'));
}
function previewImage(pair,slot){
 const angle=Number(slot.dataset.angle||0);
 const full=[pair.fit,pair.plain][angle];
 const thumb=[pair.thumb,pair.plainThumb][angle];
 const image=new Image();
 image.draggable=false;
 [image.width,image.height]=fitSize;
 const sizes=slot.querySelector('img').sizes;
 if(sizes){
  image.sizes=sizes;
  image.srcset=fitCandidates(full,thumb);
 }
 image.src=full;
 return image.decode().catch(()=>{
  const failed=image.currentSrc;
  image.removeAttribute('srcset');
  image.src=failed.endsWith(thumb)?full:thumb;
  return image.decode();
 }).then(()=>image);
}
// Start loading on intent. Avoid downloading every color on page load.
function warmTone(event){
 const target=event.target.closest?.('[data-tone],[data-pick],[data-shade]');
 if(!target||target.contains(event.relatedTarget)||target.matches('[aria-current],[aria-pressed=true]'))return;
 const pair=BY_ID[target.dataset.tone||target.dataset.pick||target.dataset.shade];
 const card=target.closest('.card');
 const root=card||target.closest('.pairPage,.dbody');
 if(!pair||!root||navigator.connection?.saveData)return;
 for(const slot of shadeTargets(root,card?'card':'gallery')){
  previewImage(pair,slot).catch(()=>{});
 }
}
document.addEventListener('pointerover',warmTone,{passive:true});
document.addEventListener('focusin',event=>{
 if(event.target.matches?.(':focus-visible'))warmTone(event);
});
function stagePhoto(slot,oldImage,incoming){
 const previous=slot.querySelector('.retiringPhoto');
 if(previous)previous.remove();
 oldImage.replaceWith(incoming);
 if(motion.matches||userStill||!oldImage.animate||!oldImage.naturalWidth)return;
 oldImage.classList.add('retiringPhoto');
 oldImage.alt='';oldImage.setAttribute('aria-hidden','true');
 slot.append(oldImage);
 const dissolve=oldImage.animate([{opacity:1},{opacity:0}],{duration:235,easing:'cubic-bezier(.32,0,.2,1)'});
 dissolve.oncancel=dissolve.onfinish=()=>oldImage.remove();
}
function swapAngles(root,p,ready){
 const current=root.querySelector('.pairGallery');
 current.dataset.viewing=p.id;
 current.setAttribute('aria-label',label(p));
 const angles=pairAngles(p);
 for(const slot of root.querySelectorAll('.photoSlide')){
  const n=Number(slot.dataset.angle),info=angles[n];
  const old=slot.querySelector('img');
  const img=ready.get(slot);
  img.alt=info.alt;
  slot.setAttribute('aria-label',slideLabel(info,n,angles.length));
  stagePhoto(slot,old,img);
 }
}
function replaceProductInfo(p,back){
 const template=document.createElement('template');
 template.innerHTML=productPage(p);
 const next=template.content,details=main.querySelector('.pairDetails');
 const size=details.querySelector('[data-inline-size][aria-pressed=true]')?.dataset.inlineSize;
 const nav=details.querySelector('.tones');
 const open=new Set(Array.from(details.querySelectorAll('details[open]'),d=>d.querySelector('summary').textContent));
 const nextDetails=next.querySelector('.pairDetails');
 // Keep the actual links in place for touch and keyboard focus.
 for(const a of nav.querySelectorAll('[data-tone]')){
  if(a.dataset.tone===p.id)a.setAttribute('aria-current','page');
  else a.removeAttribute('aria-current');
 }
 nextDetails.querySelector('.tones').replaceWith(nav);
 nextDetails.querySelectorAll('details').forEach(d=>d.open=open.has(d.querySelector('summary').textContent));
 if(size)nextDetails.querySelector(`[data-inline-size="${size}"]`).setAttribute('aria-pressed','true');
 details.replaceWith(nextDetails);
 for(const sel of ['.trail','.feedback','.related'])main.querySelector(sel).replaceWith(next.querySelector(sel));
 route=page=document.body.dataset.page=p.id;
 const path=pairPath(p);
 if(!back)history.pushState({tone:p.id},'',localizedPath(path));
 document.title=label(p)+' | SOFFTE';
 document.querySelector('link[rel=canonical]').href=location.origin+path;
 document.querySelector('link[rel=alternate][type="text/markdown"]').href=path+'.md';
 window.loadPairReviews?.();
 // The HTML for the deep link is the authoritative source for product metadata.
 refreshPairHead(p);
}
async function refreshPairHead(p){
 try{
  const res=await fetch(pairPath(p),{headers:{Accept:'text/html'}});
  if(!res.ok)return;
  const html=await res.text();
  if(route!==p.id)return;
  const doc=new DOMParser().parseFromString(html.split('</head>')[0]+'</head>','text/html');
  if(!doc.querySelector('link[rel=canonical]')?.href.endsWith(pairPath(p)))return;
  document.title=doc.title;
  for(const tag of doc.querySelectorAll('meta[name=description],meta[property^="og:"],meta[name^="twitter:"]')){
   const k=tag.hasAttribute('name')?'name':'property';
   const dest=document.querySelector(`meta[${k}="${tag.getAttribute(k)}"]`);
   if(dest)dest.content=tag.content;
  }
  const schema='script[type="application/ld+json"]';
  if(doc.querySelector(schema))document.querySelector(schema).textContent=doc.querySelector(schema).textContent;
 }catch{/* Navigation and purchasing do not depend on the metadata request. */}
}
function refreshQuick(p,details){
 const btn=details.querySelector('[data-love]');
 btn.outerHTML=heart(p);
 details.querySelector('.line[aria-live] span').textContent=tone(p);
 details.querySelector('p').textContent=t(p.desc,p.descEs);
 details.querySelector('#sizeMsg').textContent='';
 details.querySelector('.pairLink')?.remove();
 if(route!==p.id)details.insertAdjacentHTML('beforeend',detailLink(p));
 dialog.querySelector('[data-add]').dataset.add=p.id;
 for(const btn of details.querySelectorAll('[data-size]')){
  btn.setAttribute('aria-label',sizes()[SIZES.indexOf(btn.dataset.size)]);
 }
}
function refreshCard(root,p,image){
 const link=root.querySelector('.product-image');
 image.alt=fitAlt(p);
 stagePhoto(link,link.querySelector('img'),image);
 link.href=pairPath(p);link.setAttribute('aria-label',label(p));
 const line=root.querySelector('.line');
 line.href=link.href;line.setAttribute('aria-label',label(p)+', $20');
 root.querySelector('.tone').textContent=tone(p);
 root.querySelector('[data-love]').outerHTML=heart(p);
 const quick=root.querySelector('[data-item]');
 quick.dataset.item=p.id;delete quick.dataset.pressed;
 quick.setAttribute('aria-label',t('View pair','Ver par')+' · '+label(p));
}
async function changeTone(control,p,mode,back=false){
 if(!control||!p)return;
 const cardMode=mode==='card';
 const root=cardMode?control.closest('.card'):mode==='page'?main:dialog.querySelector('.dbody');
 const boundary=cardMode?root:root.querySelector('.pairGallery');
 const token={};
 pendingTone.set(boundary,token);
 const id=cardMode?root.querySelector('[data-item]').dataset.item:boundary.dataset.viewing;
 root.querySelectorAll('.tonePending').forEach(a=>a.classList.remove('tonePending'));
 boundary.removeAttribute('aria-busy');
 if(id===p.id&&(mode!=='page'||location.pathname===pairPath(p))){
  if(cardMode)root.querySelector('.tone').textContent=tone(p);
  return;
 }
 const valid=()=>boundary.isConnected&&pendingTone.get(boundary)===token;
 const ready=new Map();
 boundary.setAttribute('aria-busy','true');
 if(!back)control.classList.add('tonePending');
 try{
  // Commit both angles together. A swipe during decode must never expose a previous color.
  await Promise.all(shadeTargets(root,mode).map(async slot=>ready.set(slot,await previewImage(p,slot))));
  if(!valid())return;
  const focused=control===document.activeElement;
  if(cardMode)refreshCard(root,p,ready.get(root.querySelector('.product-image')));
  else{
   swapAngles(root,p,ready);
   if(mode==='page')replaceProductInfo(p,back);
   else refreshQuick(p,root.querySelector('.details'));
  }
  if(mode!=='page'){
   const key=cardMode?'shade':'pick';
   root.querySelectorAll(`[data-${key}]`).forEach(b=>b.setAttribute('aria-pressed',b.dataset[key]===p.id));
  }
  if(focused)control.focus({preventScroll:true});
  if(salesOpen&&!cardMode){applyStock();checkStock()}
 }catch{
  if(!valid())return;
  if(mode==='page'){
   if(back)location.reload();else location.assign(localizedPath(pairPath(p)));
  }else{
   const error=mode==='drawer'?root.querySelector('#sizeMsg'):root.querySelector('.tone');
   error.textContent=t('Couldn’t load this color. Try again.','No se pudo cargar el color. Inténtalo de nuevo.');
  }
 }finally{
  if(valid()){boundary.removeAttribute('aria-busy');control.classList.remove('tonePending')}
 }
}

function pairAngles(p){
 return [
  {src:p.fit,alt:fitAlt(p)},
  {src:p.plain,alt:plainAlt(p)}
 ];
}
function slideLabel(info,n,count){
 return t(`Enlarge · Photo ${n+1} of ${count}`,`Ampliar · Foto ${n+1} de ${count}`)+' · '+info.alt;
}
function pairGallery(p,compact=false){
 const name=label(p),photos=pairAngles(p);
 const split=compact&&photos.length>1&&matchMedia('(max-width:760px) and (orientation:portrait)').matches;
 const count=photos.length;
 const counter=i=>t(`Photo ${i+1} of ${count}`,`Foto ${i+1} de ${count}`);
 const photo=({src,alt},i,number)=>`<button type="button" class="photoSlide" data-angle="${number}" data-detail-photo="${i}" tabindex="${i?-1:0}" aria-label="${slideLabel({alt},number,count)}">
 <img draggable="false" ${photoSource(p,src)} ${number?'decoding="async" fetchpriority="low"':'fetchpriority="high"'} alt="${alt}"></button>`;
 // In portrait quick shop show both complete views side by side.
 const rail=split?photos.slice(1):photos;
 const offset=split?1:0;
 const gallery=`<div data-viewing="${p.id}" class="pairGallery${compact?' compactPair':''}" role="group" aria-label="${name}">
 <div class="photoRail">${rail.map((p,i)=>photo(p,i,i+offset)).join('')}</div>
 ${split?'':`<span class="enlargeMark" aria-hidden="true">${icon('plus')}</span>`}
 ${rail.length>1?`<div class="photoDots">${rail.map((_,i)=>`<button type="button" data-view="${i}" aria-label="${counter(i+offset)}" aria-pressed="${i===0}"></button>`).join('')}</div>`:''}
 </div>`;
 return split?`<div class="splitPreview">${photo(photos[0],0,0)}${gallery}</div>`:gallery;
}
function updatePhoto(rail){
 const position=viewIndex(rail);
 if(rail.dataset.position===String(position))return;
 rail.dataset.position=String(position);
 Array.from(rail.children).forEach((item,i)=>item.tabIndex=i===position?0:-1);
 rail.parentElement.querySelectorAll('[data-view]').forEach((dot,i)=>dot.setAttribute('aria-pressed',String(i===position)));
}
function choosePhoto(gallery,i,keyboard=false){
 const rail=gallery.querySelector('.photoRail'),frame=rail.children[i];
 if(!frame)return;
 if(keyboard)frame.focus({preventScroll:true});
 rail.scrollTo({left:rail.clientWidth*i,behavior:motion.matches?'instant':'smooth'});
}
document.addEventListener('scroll',event=>{
 if(event.target.classList?.contains('photoRail'))updatePhoto(event.target);
},true);
document.addEventListener('keydown',event=>{
 const gallery=event.target.closest?.('.pairGallery');
 if(!gallery||!['ArrowLeft','ArrowRight'].includes(event.key))return;
 const rail=gallery.querySelector('.photoRail'),n=rail.children.length;
 const from=Number(event.target.closest('button')?.dataset.view??event.target.closest('button')?.dataset.detailPhoto??rail.dataset.position??0);
 event.preventDefault();
 choosePhoto(gallery,(from+n+(event.key==='ArrowLeft'?-1:1))%n,true);
});

function detailLink(p){return `<a class="pairLink" href="${pairPath(p)}">${t('View details','Ver detalles')}</a>`}
function details(p){
 if(p.soldOut){location.assign(localizedPath(pairPath(p)));return}
 selected='OS';
 const gallery=pairGallery(p,true);
 const more=route===p.id?'':detailLink(p);
 openPanel(t('Pilates Grip Socks','Calcetines de Pilates'),gallery+`<div class="details"><div class="line"><h3>${style(p)}</h3>${heart(p)}</div><div class="line" aria-live="polite"><span>${tone(p)}</span><strong>$20</strong></div>${swatches(p)}${sizing()}<p>${t(p.desc,p.descEs)}</p>${more}</div>`,'product',`<button class="black" data-add="${p.id}">${t('Add to Bag','Añadir a la bolsa')} &nbsp;·&nbsp; $20</button><small>${t('Any 3 pairs for $45','3 pares por $45')}</small>`)
}
function lineItem(p,sub='',right=''){
 return `<div class="bagline"><button data-item="${p.id}"><img src="${p.thumb||smallPhoto(p)}" alt="${label(p)}"></button><div><button data-item="${p.id}"><strong>${style(p)}</strong></button><span>${tone(p)}</span>${sub}</div>${right}</div>`
}
function bundle(b){
 selected='OS';
 openPanel(bundleName(b),`<div class="details"><p>${b.ids.length} ${t('pairs','pares')} &nbsp;·&nbsp; $${b.price}</p>${sizing()}${b.ids.map(id=>lineItem(BY_ID[id])).join('')}</div>`,'setPanel',`<button class="black" data-addset="${b.id}">${t('Add Set','Añadir paquete')} &nbsp;·&nbsp; $${b.price}</button>`)
}
let thirdColor='';
function canAddThird(id){
 const key=id+':OS';
 return CATALOG.some(p=>p.id===id)&&(!salesOpen||Number.isInteger(onlineInventory?.[key])&&onlineInventory[key]>(bag[key]||0));
}
function focusThird(id){
 const root=dialog.querySelector('.thirdPair');
 if(!root)return;
 const first=CATALOG.find(p=>canAddThird(p.id)&&!bag[p.id+':OS'])||CATALOG.find(p=>canAddThird(p.id));
 thirdColor=canAddThird(id)?id:first?.id||'';
 for(const choice of root.querySelectorAll('[data-third]')){
  choice.disabled=!canAddThird(choice.dataset.third);
  choice.setAttribute('aria-pressed',String(thirdColor===choice.dataset.third));
 }
 const add=root.querySelector('[data-complete-trio]');
 add.disabled=!thirdColor;
 root.hidden=!thirdColor;
 if(thirdColor)add.textContent=t('Add ','Añadir ')+tone(BY_ID[thirdColor]);
}
function trioOffer(amt){
 const delta=amt+8-price(3);
 const heading=delta>0?t(`Add a third pair and save ${money(delta)}`,`Añade un tercer par y ahorra ${money(delta)}`):t(`Add a third pair for ${money(-delta)} more`,`Añade otro par por ${money(-delta)} más`);
 return `<section class="thirdPair" hidden><strong>${heading}</strong>
 <small>${t('US standard, before tax','Con envío estándar en EE. UU., antes de impuestos')} · ${money(amt+8)} → ${money(price(3))}</small>
 <div class="trioRow"><div role="group" aria-label="${t('Third pair color','Color del tercer par')}">${CATALOG.map(p=>`<button type="button" data-third="${p.id}" aria-label="${tone(p)}" title="${tone(p)}"><i style="background:${swatchFill(p)}"></i></button>`).join('')}</div><button type="button" data-complete-trio></button></div></section>`
}
function shippingMeter(amt){
 const remaining=Math.max(0,45-amt),message=remaining?t(`${money(remaining)} to free standard shipping`,`Faltan ${money(remaining)} para el envío gratis`):t('Free standard shipping unlocked','Envío estándar gratis');
 return `<div class="shipping" role="status"><div><span>${message}</span><strong>${remaining?'':'✓'}</strong></div><div class="shipTrack" role="progressbar" aria-label="${t('Free US shipping at $45','Envío gratis en EE. UU. a partir de $45')}" aria-valuemin="0" aria-valuemax="45" aria-valuenow="${Math.min(45,amt)}"><i></i></div>${remaining?`<small>${t('US standard · $8 below $45 after discounts','EE. UU. · $8 por debajo de $45 tras descuentos')}</small>`:''}</div>`
}
function updateBag(){
 const from=document.querySelector('.shipTrack i')?.getBoundingClientRect().width||0;

 $('#paidNotice')?.remove();persist('bag',bag);header();
 const n=count(),{discounted,amt}=bagDeal(n),savings=n*20-amt;
 const items=Object.entries(bag).map(([key,v])=>{
  const [id,sz]=key.split(':'),p=BY_ID[id];
  return lineItem(p,`<span>${t('One size','Talla única')}</span>
  <div class="qty"><button aria-label="${t('Remove one','Quitar uno')} ${label(p)}" data-dec="${key}">${icon('minus')}</button>${v}<button aria-label="${t('Add one','Agregar uno')} ${label(p)}" data-inc="${key}">${icon('plus')}</button></div>`,`<div class="line-end"><span>$${v*20}</span><button class="under" data-remove="${key}">${t('Remove','Quitar')}</button></div>`)
 }).join('');
 openPanel(t('Your Bag','Tu bolsa')+' ('+n+')',purchaseCard()+(n?`${shippingMeter(amt)}${n===2?trioOffer(amt):''}<div class="details">${items}</div>${salesOpen?recoveryForm():""}`:empty(t('Your bag is empty.','Tu bolsa está vacía.'))),'cart',n?`${savings?`<div class="line savings"><span>${discounted?t('Welcome · 15% pending','Bienvenida · 15% pendiente'):welcomeApplied?t('Best price · 3 for $45','Mejor precio · 3 por $45'):t('Bundle savings','Ahorro')}</span><b>−${money(savings)}</b></div>`:''}<div class="line subtotal"><strong>${discounted?t('Estimated subtotal','Subtotal estimado'):t('Subtotal','Subtotal')}</strong><strong>${money(amt)}</strong></div>${payControl()}`:'');
 document.querySelector('#recoverBag')?.addEventListener('submit',checkExistingOrder);
 const field=document.querySelector('#welcomeBuyer');
 if(field){
  field.value=signupEmail;
  field.oninput=()=>{signupEmail=field.value};
  document.querySelector('#skipWelcome').onclick=()=>{payControl.skip=true;rememberWelcome(false);signupEmail='';updateBag()};
 }
 if(n===2)focusThird('');
 const fill=document.querySelector('.shipTrack i');
 if(fill){
  const w=fill.parentElement.clientWidth,ratio=Math.min(1,amt/45);
  fill.style.transform='scaleX('+ratio+')';
  if(w&&!motion.matches)fill.animate([{transform:'scaleX('+Math.min(1,from/w)+')'},{transform:fill.style.transform}],{duration:570,easing:'cubic-bezier(.22,.8,.18,1)'});
 }
 $('#live').textContent=t(n+(n===1?' pair, ':' pairs, ')+money(amt),n+(n===1?' par, ':' pares, ')+money(amt))
}
function wish(){
 let arr=[...saved];openPanel(t('Favorites','Favoritos'),arr.length?`<div class="details">${arr.map(i=>lineItem(BY_ID[i],'',heart(BY_ID[i]))).join('')}</div>`:empty(t('Tap a heart to save a pair here.','Toca el corazón para guardar tus favoritos.')),'saved')
}
function filter(){search()}
function help(){
 openPanel(t('Help & Sizing','Ayuda y tallas'),`<div class="details faq">${questionsPanel('shop')}</div>`)
}
function apply(f){filters=f;history.replaceState({},'',location.pathname+location.search+(f.type?'#'+f.type:''));closePanel(false);main.innerHTML=shop()}
const actions={join:welcome,prefs:()=>settings(),optout:()=>settings(true),allow:()=>setPrivacy('all'),minimal:()=>setPrivacy('essential'),dismiss:()=>{$('#invite')?.remove();persist('dismissed',Date.now())},motionMode:()=>{userStill=!userStill;document.documentElement.classList.toggle('still',userStill);choreograph();information('access')},copy:()=>social(false),share:()=>social(true),menu:collectionMenu,faq:help,saved:wish,filter,search,bag:updateBag,close:closeSmooth,lang:()=>{spanish=!spanish;persist('es',spanish);closePanel(false);render()},clear:()=>apply({type:'',color:'',size:''}),apply:()=>apply(Object.fromEntries(new FormData($('.refine'))))};
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="/"]');
 if(link&&!link.dataset.item&&!link.dataset.go&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
  if(link.dataset.tone){
   e.preventDefault();
   changeTone(link,BY_ID[link.dataset.tone],'page');
   return;
  }
  const href=link.getAttribute('href');
  if(!/[?#]/.test(href)&&localizedPath(href)!==href){e.preventDefault();location.assign(localizedPath(href));return}
 }
 const b=e.target.closest('button,a[data-go],a[data-item]');if(!b)return;const d=b.dataset;
 if('heroAction' in d&&BY_ID[d.pressed||d.item]?.soldOut){delete d.pressed;return}
 if('third' in d){
  if(count()!==2||!CATALOG.some(p=>p.id===d.third))return;
  focusThird(d.third);
  return
 }
 if('completeTrio' in d){
  if(count()!==2||!canAddThird(thirdColor))return;
  const key=thirdColor+':OS';
  bag[key]=(bag[key]||0)+1;
  updateBag();
  const added=dialog.querySelector('[data-inc="'+key+'"]');
  added?.focus({preventScroll:true});
  return
 }
 if((d.add||d.inlineAdd||d.item)&&b.closest('.pairPage,dialog.product,.card')?.querySelector('.pairGallery[aria-busy]'))return;
 if(d.item&&b.closest('.card[aria-busy]')){e.preventDefault();return}
 if('checkout' in d)return beginCheckout(b);
 if(d.go){if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();if(d.go==='shop'){filters={type:'',color:'',size:''};if(page==='shop')main.innerHTML=shop()}go(d.go)}
 else if(d.collection)showCollection(d.collection);
 else if(d.info)information(d.info);
 else if('edit' in d)switchEdit(+d.edit);
 else if(d.act) actions[d.act]?.();
 else if('originalPhoto' in d)openZoom(b.querySelector('img'));
 else if('detailPhoto' in d){openZoom(b.querySelector('img'))}
 else if(d.item){if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();details(BY_ID[(e.detail&&d.pressed)||d.item]);delete d.pressed}
 else if(d.pick)changeTone(b,BY_ID[d.pick],'drawer');
 else if(d.shade)changeTone(b,BY_ID[d.shade],'card');
 else if('cat' in d){filters.type=d.cat;history.replaceState({},'',location.pathname+location.search+(d.cat?'#'+d.cat:''));main.innerHTML=shop()}
 else if('view' in d)choosePhoto(b.closest('.pairGallery'),Number(d.view));
 else if(d.love){
  if(saved.has(d.love))saved.delete(d.love);else saved.add(d.love);
  persist('saved',[...saved]);$$('[data-love]').filter(x=>x.dataset.love===d.love).forEach(x=>x.setAttribute('aria-pressed',saved.has(d.love)));header();if(opened==='saved')wish()
 }
 else if(d.size){selected=d.size;$$('[data-size]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#sizeMsg').textContent=''}
 else if(d.bundle)bundle(BUNDLES.find(x=>x.id===d.bundle));
 else if(d.inlineSize){
  const panel=b.closest('[data-quick-buy]');
  panel.querySelectorAll('[data-inline-size]').forEach(x=>x.setAttribute('aria-pressed',x===b));
  panel.querySelector('[role=status]').textContent='';
 }
 else if(d.add||d.addset||d.inlineAdd){
  const panel=b.closest('[data-quick-buy]');
  const size=panel?panel.querySelector('[data-inline-size][aria-pressed=true]:enabled')?.dataset.inlineSize:selected;
  const status=panel?panel.querySelector('[role=status]'):$('#sizeMsg');
  if(!size){
   status.textContent=t('Choose a size','Elige una talla');
   const row=panel||$('.sizes');
   row.scrollIntoView({block:'nearest',behavior:motion.matches?'instant':'smooth'});
   row.querySelector('button:enabled')?.focus({preventScroll:true});return
  }
  const ids=d.addset?BUNDLES.find(x=>x.id===d.addset).ids:[d.add||d.inlineAdd];
  if(ids.some(id=>!CATALOG.some(p=>p.id===id)))return;
  if(count()+ids.length>50){status.textContent=t('Limit of 50 pairs','Máximo de 50 pares');return}
  if(salesOpen&&onlineInventory&&ids.some(p=>(onlineInventory[p+':'+size]||0)<=(bag[p+':'+size]||0))){applyStock();return}
  status.textContent='';
  for(const id of ids){let k=id+':'+size;bag[k]=(bag[k]||0)+1}updateBag()
 }
 else if(d.inc||d.dec||d.remove){
  const key=d.inc||d.dec||d.remove;const y=$('.dbody').scrollTop;
  if(d.inc&&count()>=50)return;
  if(d.remove||d.dec&&bag[key]===1)delete bag[key];else bag[key]+=d.inc?1:-1;
  updateBag();$('.dbody').scrollTop=y
 }
});
dialog.addEventListener('cancel',e=>{e.preventDefault();closeSmooth()});
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top)closeSmooth()}});
window.addEventListener('scroll',scrollState,{passive:true});
window.addEventListener('popstate',()=>{
 if(BY_ID[route]){
  const wanted=COLLECTION.find(p=>pairPath(p)===location.pathname);
  if(wanted&&family(wanted)===family(BY_ID[route])){
   if(dialog.open)closePanel(false);
   changeTone(main.querySelector('.tones'),wanted,'page',true);
  }else location.reload();
 }
 else if(route==='home')go(location.hash.slice(1)||'home',false);
 else if(route==='shop'){filters.type=categoryHash();main.innerHTML=shop()}
});
// The menu is shared between phone and desktop. Links open the actual filtered collection.
function collectionMenu(){

 openPanel(word,`<div class="menuLead"><button data-go="shop">${t('Shop All','Ver todo')}</button><button data-go="sets">${t('Bundles','Paquetes')}</button></div>
 <div class="miniShop">${CATALOG.map((p,i)=>`<button data-item="${p.id}" style="--i:${i}"><span class="miniImg">${photo(p,'96px')}</span><span>${tone(p)}</span></button>`).join('')}</div>

 <div class="menuSmall"><button data-act="saved">${t('Favorites','Favoritos')}</button><button data-act="faq">${t('Help & Sizing','Ayuda y tallas')}</button><button data-act="lang">${t('Español','English')}</button></div>`,'menuPanel')
}
function showCollection(k){
 filters={type:k,color:'',size:''};
 if(page==='shop'){main.innerHTML=shop();history.replaceState({},'',location.pathname+location.search+'#'+k);closePanel(false);window.scrollTo(0,0);return}
 go('shop')
}
function closeSmooth(){
 const reduce=motion.matches;
 if(!dialog.open||reduce||!dialog.animate){closePanel();return}
 if(dialog.getAnimations().some(a=>a.id==='leave'))return;
 if(opened==='search'){
  const active=dialog.getAnimations().find(a=>a.animationName==='findEnter');
  if(active)active.cancel();
  const exit=dialog.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-10px)'}],{duration:145,easing:'ease-out',id:'leave'});
  exit.onfinish=()=>{if(opened==='search')closePanel()};return
 }
 const shift=opened==='welcome'?'translateY(24px)':opened==='menuPanel'?'translateX(-100%)':innerWidth<740?'translateY(100%)':'translateX(100%)';
 const anim=dialog.animate([{transform:'translate(0)',opacity:1},{transform:shift,opacity:opened==='welcome'?0:1}],{duration:265,easing:'cubic-bezier(.65,0,.28,1)',id:'leave'});
 const old=opened;anim.onfinish=()=>{if(old===opened)closePanel()}
}
const deviceMotion=matchMedia('(prefers-reduced-motion: reduce)');
const motion={get matches(){return userStill||deviceMotion.matches}};
let inview,playback,filmLoad;
const portrait=matchMedia('(max-width: 960px) and (orientation:portrait)');
const desktopMovie='campaign/reel-desktop.mp4';
function mountMovie(){
 const v=$('#film');if(!v)return;
 const path=portrait.matches?'campaign/reel-mobile.mp4':desktopMovie;
 const b=$('#filmToggle');v.pause();v.removeAttribute('src');v.classList.remove('running');b.hidden=true;
 v.resetCaption?.();
 if(motion.matches||navigator.connection?.saveData){v.load();return}
 v.defaultMuted=true;v.muted=true;v.preload='auto';v.src=path;v.load();
}
// Each edit is 126 frames apart. The last dissolve leads into the opening frame.
function connectFilm(v,b){
 const stillPhoto=$('.hero picture img'), headline=$('.headline'), title=headline.querySelector('h2 span'), text=headline.querySelector('p'), link=headline.querySelector('[data-item]');
 const chapters=[
  ['ballet-blush',t('Ballet Wrap','Ballet Cruzado'),t('Crossed straps in soft blush.','Tiras cruzadas en rosa palo.'),t('Shop Now','Comprar')],
  ['ruffle-cherry',t('Cherry on Top','Toque Cereza'),t('The Double Ruffle in Cherry & Ivory.','Doble Volante en Cereza y Marfil.'),t('Shop Now','Comprar')],
 ];
 let current=-1,raf;
 function update(time,still=false){
  const i=Math.floor((time+.375)/5.25)%2;
  if(current!==i){
   const [id,h,p,action]=chapters[i];
   title.textContent=h;text.textContent=p;link.textContent=action;link.dataset.item=id;link.href=pairPath(BY_ID[id]);stillPhoto.alt=label(BY_ID[id]);current=i;
  }
  const distance=(time+3)%5.25-2.625;
  const k=still?1:Math.min(1,Math.abs(distance)/.35);
  const fade=k*k*(3-2*k);
  if(fade<1||headline.style.opacity){
   headline.style.opacity=fade===1?'':String(fade);
   headline.style.transform=fade===1?'':'translateY('+Math.sign(distance)*8*(1-fade)+'px)';
  }
 }
 v.resetCaption=()=>{cancelAnimationFrame(raf);update(0,true)};
 function frame(){
  if(!v.isConnected){v.pause();return}if(v.paused)return;
  update(v.currentTime);
  raf=requestAnimationFrame(frame);
 }
 const play=()=>{
  if(!v.isConnected||motion.matches||v.dataset.paused||!v.dataset.visible||document.hidden||!v.currentSrc||dialog.open)return;
  v.muted=true;
  v.play().catch(()=>{if(v.currentSrc&&v.isConnected&&!v.error&&v.paused){b.hidden=false;b.setAttribute('aria-label',t('Play film','Reproducir vídeo'))}});
 };
 playback=new IntersectionObserver(([entry])=>{
  if(entry.isIntersecting){v.dataset.visible='yes';play()}else{delete v.dataset.visible;v.pause()}
 });
 playback.observe(v);
 v.onplaying=()=>{
  v.classList.add('running');b.hidden=false;b.dataset.playing='yes';b.setAttribute('aria-label',t('Pause film','Pausar vídeo'));
  cancelAnimationFrame(raf);frame();
 };
 v.onpause=()=>{cancelAnimationFrame(raf);update(v.currentTime,true);delete b.dataset.playing;b.setAttribute('aria-label',t('Play film','Reproducir vídeo'))};
 v.onseeked=()=>{if(v.paused)update(v.currentTime,true)};
 v.oncanplay=()=>{
  if(v.dataset.paused){b.hidden=false;b.setAttribute('aria-label',t('Play film','Reproducir vídeo'));return}
  play()
 };
 v.onerror=()=>{v.resetCaption();v.classList.remove('running');b.hidden=true};
 b.onclick=()=>{
  if(v.paused){delete v.dataset.paused;play();return}
  v.dataset.paused='yes';v.pause();
  const d=(v.currentTime+3)%5.25-2.625;
  if(Math.abs(d)<.37)v.currentTime=Math.min(v.duration-1/24,v.currentTime-d+(d<0?-.4:.4));
 };
 // A press begun just before a dissolve still opens the pair that was under the finger.
 link.onpointerdown=()=>{link.dataset.pressed=link.dataset.item};
 link.onpointercancel=()=>{delete link.dataset.pressed};
 link.onkeydown=()=>{delete link.dataset.pressed};
 // Reserve video bandwidth until the shopper approaches this section.
 filmLoad=new IntersectionObserver(([entry],watcher)=>{
  if(!entry.isIntersecting||!v.isConnected)return;
  watcher.disconnect();v.dataset.near='yes';mountMovie();
 },{rootMargin:'560px 0px'});
 filmLoad.observe(v);
}
portrait.addEventListener('change',()=>{if($('#film')?.dataset.near)mountMovie()});
function choreograph(){
 inview?.disconnect();playback?.disconnect();filmLoad?.disconnect();
 if(!('IntersectionObserver' in window))return;
 const entries=$$('.heading,.grid .card,.giftTile,.giftIntro,.setEdit,.manifesto,.letter');
 if(!motion.matches){
  inview=new IntersectionObserver(changes=>{for(const e of changes)if(e.isIntersecting){e.target.classList.add('shown');inview.unobserve(e.target)}},{threshold:.035,rootMargin:'60px 0px 85px 0px'});
  entries.forEach((el,i)=>{el.classList.add('enter');el.style.setProperty('--delay',((el.matches('.card,.giftTile')?Array.from(el.parentNode.children).indexOf(el)%(innerWidth<=740?2:4):0)*64)+'ms');inview.observe(el)})
 }else entries.forEach(el=>el.classList.remove('enter'));
 const v=$('#film');
 if(v){v.resetCaption?.();v.pause();if(motion.matches)mountMovie();connectFilm(v,$('#filmToggle'))}
}
deviceMotion.addEventListener('change',choreograph);
function openZoom(photo){if(!photo)return;
 const viewer=document.createElement('dialog');viewer.className='viewer';
 viewer.setAttribute('aria-label',photo.alt);
 viewer.innerHTML=`<button class="closeZoom" aria-label="${t('Close','Cerrar')}">${icon('close')}</button><div class="zoomScroll"><button aria-label="${t('Toggle zoom','Ampliar foto')}" aria-pressed="false"><img src="${photo.dataset.master||photo.getAttribute('src')}" alt="${photo.alt}"></button></div>`;
 document.body.append(viewer);viewer.showModal();
 const view=viewer.querySelector('.zoomScroll'),target=view.querySelector('button');
 const img=target.querySelector('img');
 function limitZoom(){
  if(!img.naturalWidth)return;
  target.style.setProperty('--native-w',img.naturalWidth+'px');
  target.style.setProperty('--native-h',img.naturalHeight+'px');
 }
 img.addEventListener('load',limitZoom,{once:true});
 limitZoom();
 viewer.querySelector('.closeZoom').onclick=()=>viewer.close();
 viewer.onclose=()=>viewer.remove();
 target.onclick=e=>{
  const r=target.getBoundingClientRect(),x=e.detail?(e.clientX-r.x)/r.width:.5,y=e.detail?(e.clientY-r.y)/r.height:.5;
  const zoom=target.classList.toggle('magnified');target.setAttribute('aria-pressed',zoom);
  view.scrollTo(Math.max(0,x*target.offsetWidth-view.clientWidth/2),Math.max(0,y*target.offsetHeight-view.clientHeight/2));
 }
}
function categoryHash(){
 const type=location.hash.slice(1);
 return CATALOG.some(p=>p.cat===type)?type:'';
}
// A grid failure falls back to the small file. Try an alternate size once,
// then show the same pair's original photograph if both sizes fail.
function recoverFitPhoto(img){
 if(img?.tagName!=='IMG'||!img.complete||img.naturalWidth)return;
 const src=img.getAttribute('src');
 if(!src?.startsWith('fit/'))return;
 const pair=CATALOG.find(p=>[p.fit,p.thumb,p.plain,p.plainThumb].includes(src));
 if(!pair)return;
 const plain=src===pair.plain||src===pair.plainThumb;
 const full=plain?pair.plain:pair.fit,thumb=plain?pair.plainThumb:pair.thumb;
 const failed=img.currentSrc||src;
 if(img.dataset.fitRetry===full){
  img.src=pair.original;
  if(img.alt)img.alt=t(label(pair)+' laid flat with cuff details',label(pair)+' en plano con detalles del puño');
  return;
 }
 img.dataset.fitRetry=full;
 img.removeAttribute('srcset');
 img.src=failed.endsWith(thumb)?full:thumb;
}
function startStore(){
 document.addEventListener('error',event=>recoverFitPhoto(event.target),true);
 if(route==='shop')filters.type=categoryHash();
 if(salesOpen||spanish||identity!=='SOFFTE'||filters.type||!main.innerHTML)render();
 else{
  header();footer();choreograph();
  $$('main [data-love]').forEach(btn=>btn.setAttribute('aria-pressed',saved.has(btn.dataset.love)));
 }
 if(route==='home'&&location.hash)go(location.hash.slice(1),false);
 // Server-rendered images may have failed before this deferred script ran.
 $$('img[src^="fit/"]').forEach(recoverFitPhoto);
}
startStore();
function syncReturn(){
 if(!salesOpen||document.hidden)return;
 const saved=safeBag(recall('bag',{}));
 if(!sameCart(saved,bag)){
  for(const k of Object.keys(bag))delete bag[k];
  Object.assign(bag,saved);
  header();
 }
 if(opened==='cart')updateBag();
 reconcilePaidBag();
}
syncReturn();
window.addEventListener('pageshow',e=>{if(e.persisted){syncReturn();checkStock()}});
window.addEventListener('focus',()=>reconcilePaidBag());
document.addEventListener('visibilitychange',syncReturn);
window.addEventListener('storage',e=>{if(['softsteps.studio.bag','softsteps.studio.lastPaid'].includes(e.key))syncReturn()});

const requestedPair=new URLSearchParams(location.search).get('pair');
if(requestedPair&&Object.hasOwn(BY_ID,requestedPair))details(BY_ID[requestedPair]);

function showEntryOffer(){
 if(route!=='home'||location.hash||welcomeApplied||dialog.open)return false;
 if(pref==='all'&&recall('dismissed',0)>Date.now()-7*86400000)return false;
 try{if(sessionStorage.getItem('soffte.offer.closed'))return false}catch{}
 return true;
}
if(new URLSearchParams(location.search).has('offer')&&!dialog.open)welcome();
else if(showEntryOffer()){
 // Keep the landing offer separate from the privacy notice and any active shopping interaction.
 const art=new Image();art.src='fit/studio-v2/bow-slouch-blush.webp';
 setTimeout(()=>{
  if(showEntryOffer()&&!document.hidden&&scrollY<90&&document.activeElement===document.body)welcome();
  else if(!pref)cookieNotice();
 },950);
}
else if(!dialog.open&&!pref)setTimeout(cookieNotice,1600);
else scheduleOffer();
