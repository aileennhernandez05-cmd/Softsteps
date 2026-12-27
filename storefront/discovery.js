'use strict';
// Shared copy for the build, language switcher and interactive catalog.
function pairPath(p){return '/'+p.img.split('/').pop().split('.')[0]}
function smallPhoto(p){return 'small'+pairPath(p)+'.webp'}
function pairAnchor(p){return `<a href="${pairPath(p)}">${label(p)}</a>`}
function crumbs(name,product=false){
 return `<nav class="trail" aria-label="${t('Breadcrumb','Ruta')}"><a href="/">SOFFTE</a>${product?`<a href="${shopPath}">${t('Pilates Grip Socks','Calcetines de Pilates')}</a>`:''}<span aria-current="page">${name}</span></nav>`
}
const pairing=Object.fromEntries(COLLECTION.map((p,i)=>[p.id,[CATALOG[(i+1)%3].id,'Also available in','Disponible también en']]));
function answers(key){
 return [...(BY_ID[key]?.soldOut?[[t('Is this pair available?','¿Está disponible?'),t('This style is sold out. Explore Bow Slouch in Blush, Ivory and Mocha.','Agotado. Descubre Bow Slouch en Rosa Palo, Marfil y Moca.')]]:[]),[t('What size is Bow Slouch?','¿Qué talla es Bow Slouch?'),t('All three colors come in one size.','Los tres colores vienen en talla única.')],
 [t('How much is shipping?','¿Cuánto cuesta el envío?'),t('US standard shipping is $8, or free at $45 after discounts.','El envío estándar en EE. UU. cuesta $8 o es gratis desde $45 después de descuentos.')],
 [t('Can I mix colors?','¿Puedo combinar colores?'),t('Yes. Choose any three pairs for $45, or a single pair for $20. Your bag applies the price automatically.','Sí. Elige tres pares por $45 o un par por $20. El precio se aplica en tu bolsa.')],
 ...(salesOpen?[]:[[t('When can I order?','¿Cuándo puedo comprar?'),t('Checkout is closed. Join the list for launch updates.','El pago está cerrado. Suscríbete para recibir novedades.')]])]
}
function questionsPanel(key){
 const pair=BY_ID[key];
 return `<section class="answers${pair?' inlineAnswers':''}"><div><h2>${pair?t('About this pair','Sobre este par'):t('Before class','Antes de clase')}</h2>
 ${key==='guide'?'':`<a class="pairLink" href="/grip-sock-guide">${t('Fit & Colors','Talla y colores')}</a>`}</div>
 <div>${pair?sourcePhotos(pair):''}${answers(key).map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>`
}
function productPage(p){
 const [other,en,es]=pairing[p.id],friends=COLLECTION.filter(q=>q!==p&&family(q)===family(p));
 const similar=p.soldOut?CATALOG:[...new Set([BY_ID[other],...friends,...featured.map(id=>BY_ID[id])])].filter(q=>q!==p).slice(0,4);
 return `${crumbs(tone(p),true)}
 <article class="pairPage">
 ${pairGallery(p)}
 <div class="pairDetails"><div class="pairTitle"><h1>${style(p)}<span class="sr"> ${t('Pilates Grip Socks in','Calcetines de Pilates en')} ${tone(p)}</span></h1>${heart(p)}</div>
 <div class="pairTone" aria-live="polite"><span>${tone(p)}</span><strong>${p.soldOut?t('Sold out','Agotado'):'$20 USD'}</strong></div>
 <p>${t(p.desc,p.descEs)}</p>
 ${friends.length?`<nav class="tones" aria-label="${t('Colors','Colores')}">${COLLECTION.filter(q=>family(q)===family(p)).map(q=>`<a href="${pairPath(q)}" data-tone="${q.id}" ${q===p?'aria-current="page"':''} aria-label="${tone(q)}" title="${tone(q)}"><span style="background:${swatchFill(q)}"></span></a>`).join('')}</nav>`:''}
 ${p.soldOut?`<div class="soldAction">${availableLink()}</div>`:`<button data-item="${p.id}" class="choosePair">${t('View pair','Ver par')}<span>${t('One size','Talla única')}</span></button>
 <div class="pairBuy" data-quick-buy="${p.id}">
  <div class="inlineSizes">${t('One size','Talla única')}<button hidden style="display:none" data-inline-size="OS" aria-pressed="true"></button></div>
  <button data-inline-add="${p.id}" class="black">${t('Add to Bag','Añadir a la bolsa')}</button>
  <span role="status"></span>
 </div>
 <p class="sample">${salesOpen?t('One size.','Talla única.'):t('Collection preview. Checkout is closed.','Vista previa. Pagos desactivados.')}</p>`}

 ${questionsPanel(p.id)}
 <p class="compare">${p.soldOut?'':t(en,es)+' '+pairAnchor(BY_ID[other])+'.'}</p></div></article>
 <section class="section feedback" id="reviews" data-product="${p.id}"><div class="heading"><h2>${t('Customer reviews','Reseñas')}</h2><a class="under" href="/review?pair=${p.id}${spanish?'&lang=es':''}">${t('Write a review','Escribe una reseña')}</a></div><div class="reviewFeed" aria-live="polite"></div></section>
 <section class="section related"><div class="heading"><h2>${p.soldOut?'Bow Slouch':t('Wear in rotation','Para alternar')}</h2><a class="under" href="${shopPath}">${t('All pairs','Ver todos')}</a></div><div class="grid">${similar.map(q=>card(q)).join('')}</div></section>`
}
function guidePage(){return `<article class="essay ourStory"><h1>Bow Slouch</h1><p>${t('One size · $20 a pair · 3 for $45','Talla única · $20 el par · 3 por $45')}</p>${CATALOG.map(p=>`<h2>${pairAnchor(p)}</h2><p>${t(p.desc,p.descEs)}</p>`).join('')}</article>${questionsPanel('guide')}`}
function aboutPage(){return `<article class="essay ourStory"><h1>SOFFTE</h1><p>${t('Pilates grip socks with a gathered cuff and little bows underfoot.','Calcetines de Pilates con puño fruncido y moños en la planta.')}</p><a href="${shopPath}">${photo(CATALOG[0])}</a><h2>Bow Slouch</h2><p>${CATALOG.map(pairAnchor).join(' · ')}</p></article>`}
function pageContent(key,firstLook){
 if(key==='home')return home(firstLook);
 if(key==='shop')return shop();
 if(key==='guide')return guidePage();
 if(key==='about')return aboutPage();
 if(key==='terms'||key==='privacy')return policyPage(key);
 return productPage(BY_ID[key]);
}
function policyPage(kind){
 const privacy=kind==='privacy',heading=privacy?t('Privacy','Privacidad'):salesOpen?t('Terms','Términos'):t('Preview terms','Términos de la vista previa');
 const rows=salesOpen&&!privacy?[
 [t('Ordering','Pedidos'),t('Adding a pair to your bag does not reserve stock. Shopify confirms the order total, shipping, taxes and policies before payment.','Agregar un par a la bolsa no reserva existencias. Shopify confirma el total, envío, impuestos y políticas antes de pagar.')],
 [t('Offers','Ofertas'),t('Eligible first orders receive the better of 15% off or set pricing. Discounts do not stack.','En primeras compras elegibles se aplica el mejor precio entre el 15% y el paquete. No se acumulan descuentos.')]
 ]:privacy?[
 ...(salesOpen?[[t('Orders','Pedidos'),t('Shopify processes checkout and fulfillment. SOFFTE uses order references to verify purchase reviews. Ordering does not sign you up for marketing.','Shopify procesa pedidos y pagos. Usamos referencias para verificar reseñas. Comprar no te suscribe a promociones.')]]:[]),
 [t('Your bag','Tu bolsa'),t('Your bag and cookie choices stay in this browser. Clearing site data removes them. You can change your preferences below.','La bolsa y las preferencias quedan en este navegador. Se eliminan al borrar los datos del sitio. Puedes cambiar tus preferencias aquí.')],
 [t('Preferences','Preferencias'),t('If you allow preferences, this browser also remembers your saved pairs, language and welcome offer. The storefront uses no advertising pixels or third-party analytics.','Si aceptas preferencias, el navegador recordará tus favoritos, idioma y oferta de bienvenida. La tienda no utiliza píxeles publicitarios ni análisis de terceros.')],
 [t('Customer reviews','Reseñas'),t('When you submit a review we store the name you give us, rating, fit, comments and optional photo. After moderation these can appear publicly with the product, date, source and our response. Keep personal details out of your review. Order references and any email used for review requests stay private. We use short-lived request limits to reduce spam. Ask the seller who gave you the review link to remove a review or photo.','Guardamos el nombre que elijas, calificación, ajuste, comentarios y foto opcional. Después de moderarlos podemos publicarlos con el producto, fecha, origen y respuesta. Evita datos personales. El correo y los datos de compra son privados. Aplicamos límites temporales para evitar el spam. Pide al vendedor que te dio el enlace que elimine una reseña o foto.')],
 [t('Email and text messages','Correos y mensajes de texto'),t('When you sign up, SOFFTE records the contact details you choose, your permission, the form, the wording and the time. We use them for the updates you select. We do not sell your details or share mobile numbers or SMS consent with third parties or affiliates for their marketing. Service providers may process information to operate the program. Review requests and Pilates attendance do not enroll you.','Al registrarte, SOFFTE guarda tus datos, autorización, formulario, texto y fecha para las novedades que eliges. No vendemos tus datos ni compartimos tu número o consentimiento con terceros o afiliados para su publicidad. Los proveedores pueden procesar datos para operar el servicio. Las reseñas y clases no te inscriben.')],
 [t('Your choices','Tus preferencias'),t('Use the unsubscribe page to remove an email or mobile number at any time. We keep a protected record to honor opt-outs. You can also use the unsubscribe link in a promotional email or reply STOP to our texts.','En la página de bajas puedes eliminar tu correo o teléfono en cualquier momento. Conservamos un registro protegido para respetar las bajas. También puedes usar el enlace de los correos o responder STOP por SMS.')]]:[
 [t('SOFFTE text program','Mensajes de SOFFTE'),t('US subscribers may opt into recurring automated SOFFTE texts about new pairs, pop-ups and offers. Message frequency varies. Message and data rates may apply. Consent is optional and never required to buy. Reply STOP to opt out or HELP for help. Carriers are not responsible for late or undelivered messages. Messages are paused during the preview.','Puedes aceptar mensajes de texto promocionales automatizados y recurrentes de SOFFTE en EE. UU. sobre novedades, eventos y ofertas. La frecuencia varía. Pueden aplicarse cargos. El consentimiento no es necesario para comprar. Responde STOP para cancelar o HELP para ayuda. Los operadores no se responsabilizan por demoras ni entregas fallidas. Los mensajes están en pausa.')],
 [t('Collection preview','Vista previa'),t('You can compare pairs, choose colors and try sets in your bag. Checkout is closed. Adding a pair does not reserve stock, place an order or start a payment. Shipping and returns are closed.','Puedes comparar pares, elegir colores y probar paquetes en tu bolsa. Los pagos están cerrados. Añadir un par no reserva existencias ni crea un pedido. Los envíos y devoluciones están cerrados.')],
 [t('Pricing','Precios'),t('One pair is $20. Any three pairs are $45. Offers do not stack.','Un par cuesta $20. Tres pares cuestan $45. Las ofertas no se acumulan.')],
 [t('Product details','Detalles del producto'),t('Some images are created with AI. Colors, embroidery and grip patterns may vary. Final measurements are pending.','Algunas imágenes se crearon con IA. Los colores, bordados y agarres pueden variar. Las medidas finales están pendientes.')]];
 return `${crumbs(heading)}<article class="essay ourStory"><h1>${heading}</h1>${rows.map(([h,p])=>`<h2>${h}</h2><p>${p}</p>`).join('')}<p><a class="pairLink" href="/unsubscribe">${t('Unsubscribe from email or texts','Cancelar correos o mensajes')}</a> · <a class="pairLink" href="${privacy?'/terms':'/privacy'}">${privacy?t('Terms','Términos'):t('Privacy','Privacidad')}</a></p>${privacy?`<button class="pairLink" data-act="prefs">${t('Cookie settings','Preferencias de cookies')}</button>`:`<a class="pairLink" href="/grip-sock-guide">${t('Grip sock guide','Guía de calcetines')}</a>`}</article>`
}
