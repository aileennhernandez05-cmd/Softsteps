'use strict';
// Shared copy for the build, language switcher and interactive catalog.
function pairPath(p){return '/'+p.img.split('/').pop().split('.')[0]}
function smallPhoto(p){return 'small'+pairPath(p)+'.webp'}
function pairAnchor(p){return `<a href="${pairPath(p)}">${label(p)}</a>`}
function crumbs(name,product=false){
 return `<nav class="trail" aria-label="${t('Breadcrumb','Ruta')}"><a href="/">${t('Home','Inicio')}</a>${product?`<a href="${shopPath}">${t('Pilates Grip Socks','Calcetines de Pilates')}</a>`:''}<span aria-current="page">${name}</span></nav>`
}
function answers(key){
 return [...(BY_ID[key]?.soldOut?[[t('Is this pair available?','¿Está disponible?'),t('This style is sold out. Explore Bow Slouch in Blush, Ivory and Mocha.','Agotado. Descubre Bow Slouch en Rosa Palo, Marfil y Moca.')]]:[]),[t('What size is Bow Slouch?','¿Qué talla es Bow Slouch?'),t('All three colors come in one size.','Los tres colores vienen en talla única.')],
 [t('How much is shipping?','¿Cuánto cuesta el envío?'),t('US standard shipping is $8, or free at $45 after discounts.','El envío estándar en EE. UU. cuesta $8 o es gratis desde $45 después de descuentos.')],
 [t('Can I mix colors?','¿Puedo combinar colores?'),t('Yes. Choose any three pairs for $45, or a single pair for $20. Your bag applies the price automatically.','Sí. Elige tres pares por $45 o un par por $20. El precio se aplica en tu bolsa.')],
 ...(salesOpen?[]:[[t('When can I order?','¿Cuándo puedo comprar?'),t('Checkout is closed. Join the list for launch updates.','El pago está cerrado. Suscríbete para recibir novedades.')]])]
}
function questionsPanel(key){
 return `<section class="answers"><h2>${t('Good to Know','Lo que debes saber')}</h2><div>${answers(key).map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>`
}
function pairTabs(p){
 const tabs=[
  ['details',t('Details','Detalles'),`<p>${t(p.desc,p.descEs)}</p>${sourcePhotos(p)}`],
  ['fit',t('Fit','Talla'),`<p>${p.soldOut?t('This style is sold out.','Este estilo está agotado.'):t('One size, in all three colors.','Talla única en los tres colores.')}</p><a class="under" href="/grip-sock-guide">${t('Fit & Colors','Talla y colores')}</a>`],
  ['ship',t('Shipping & Returns','Envíos y devoluciones'),`<p>${t('US standard shipping is $8, or free at $45 after discounts. Review shipping and return policies at checkout.','Envío estándar en EE. UU. por $8, o gratis desde $45 después de descuentos. Consulta las políticas al pagar.')}</p><a class="under" href="${localizedPath('/shipping')}">${t('Shipping details','Detalles de envío')}</a> · <a class="under" href="${localizedPath('/returns')}">${t('Returns','Devoluciones')}</a>`]
 ];
 return `<div class="tabs"><div role="tablist" aria-label="${t('About this pair','Sobre este par')}">${tabs.map(([k,name],i)=>`<button type="button" role="tab" data-tab="${k}" id="for-${k}" aria-controls="tab-${k}" aria-selected="${!i}" tabindex="${i?-1:0}">${name}</button>`).join('')}</div>${tabs.map(([k,,body],i)=>`<div role="tabpanel" id="tab-${k}" aria-labelledby="for-${k}" ${i?'hidden':''}>${body}</div>`).join('')}</div>`
}
function productPage(p){
 const friends=COLLECTION.filter(q=>family(q)===family(p));
 return `<article class="pairPage">
 ${pairGallery(p)}
 <div class="pairDetails"><div class="pairTitle"><span class="kicker">${t('Pilates Grip Socks','Calcetines de Pilates')}</span><h1>${style(p)}<span class="sr"> ${t('Pilates Grip Socks in','Calcetines de Pilates en')} ${tone(p)}</span></h1>${heart(p)}</div>
 <div class="pairTone"><strong>${p.soldOut?t('Sold Out','Agotado'):'$20'}</strong></div>
 <div class="toneName" aria-live="polite">${t('Color','Color')} <strong>${tone(p)}</strong></div>
 <nav class="tones" aria-label="${t('Colors','Colores')}">${friends.map(q=>`<a href="${pairPath(q)}" data-tone="${q.id}" ${q===p?'aria-current="page"':''} aria-label="${tone(q)}" title="${tone(q)}"><span style="background:${swatchFill(q)}"></span></a>`).join('')}</nav>
 ${p.soldOut?`<div class="soldAction">${availableLink()}</div>`:`<div class="pairBuy" data-quick-buy="${p.id}">
  <div class="inlineSizes"><button type="button" data-inline-size="OS" aria-pressed="true">${t('One Size','Talla única')}</button><button type="button" class="under" data-info="size">${t('Size Guide','Tallas')}</button></div>
  <button data-inline-add="${p.id}" class="black">${t('Add to Bag','Añadir a la bolsa')}</button>
  <span role="status"></span>
 </div>
 <button class="trioNote" data-bundle="b-trio"><span>${t('Any 3 for $45, shipped free in the US','3 por $45, con envío gratis en EE. UU.')}</span><span class="under">${t('Shop the Trio','Ver el trío')}</span></button>${salesOpen?'':`<p class="sample">${t('Collection preview. Checkout is closed.','Vista previa. Pagos desactivados.')}</p>`}`}
 ${pairTabs(p)}</div></article>
 <section class="shelf related"><h2>${p.soldOut?t('Available Now','Disponibles'):t('Complete the Set','Completa el set')}</h2><div class="row">${CATALOG.filter(q=>q!==p).map(card).join('')}${trioCard()}</div></section>
 <section class="feedback" id="reviews" data-product="${p.id}"><div class="heading"><h2>${t('Reviews','Reseñas')}</h2><a class="under" href="/review?pair=${p.id}${spanish?'&lang=es':''}">${t('Write a Review','Escribe una reseña')}</a></div><div class="reviewFeed" aria-live="polite"></div></section>
 ${crumbs(tone(p),true)}`
}
function guidePage(){return `<section class="listing"><div class="intro"><h1>${t('Fit & Colors','Talla y colores')}</h1><p>${t('One size. $20 a pair, or any three for $45.','Talla única. $20 el par o tres por $45.')}</p></div><div class="toneGuide">${CATALOG.map(p=>`<article><a href="${pairPath(p)}">${photo(p,'(max-width:760px) 100vw, 33vw')}</a><h2>${tone(p)}</h2><p>${t(p.desc,p.descEs)}</p><a class="under" href="${pairPath(p)}">${t('Shop','Comprar')} ${tone(p)}</a></article>`).join('')}</div></section>${questionsPanel('guide')}`}
function aboutPage(){const p=CATALOG[1];return `${story({level:1,cls:'lead',title:t('About','Acerca de')+' '+identity,line:t('Pilates grip socks with a gathered cuff and little bows underfoot.','Calcetines de Pilates con puño fruncido y moños en la planta.'),media:`<picture>${wideImage(p,p.fit,'100vw',true)}</picture>`,cta:shopNow()})}<section class="tiles three">${CATALOG.map(tile).join('')}</section>`}
function pageContent(key,firstLook){
 if(key==='home')return home(firstLook);
 if(key==='shop')return shop();
 if(key==='guide')return guidePage();
 if(key==='about')return aboutPage();
 if(key==='terms'||key==='privacy')return policyPage(key);
 if(key==='shipping'||key==='returns')return shippingPage(key);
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

// Shipping and returns pages share one Shipping & Returns layout. Only facts already published on the storefront are used.
// Return terms are not published anywhere yet, so this keeps the existing checkout wording.
function shippingPage(kind){
 const ship=kind==='shipping',heading=ship?t('Shipping','Envíos'):t('Returns','Devoluciones');
 const rows=[
  [t('US standard shipping','Envío estándar en EE. UU.'),t('US standard shipping is $8 below $45 and free at $45 or more after discounts.','El envío estándar en EE. UU. cuesta $8 por debajo de $45 y es gratis desde $45 después de descuentos.')],
  [t('Any 3 for $45','3 por $45'),t('Any three Bow Slouch pairs are $45, and standard shipping in the US is free. Mix your colors.','Tres pares Bow Slouch cuestan $45 y el envío estándar en EE. UU. es gratis. Combina tus colores.')],
  [t('Taxes','Impuestos'),t('Shopify confirms the order total, shipping, taxes and policies before payment.','Shopify confirma el total, envío, impuestos y políticas antes de pagar.')]
 ];
 const jump=(id,label,on)=>`<a href="#${id}"${on?' aria-current="true"':''}>${label}</a>`;
 return `${crumbs(heading)}<article class="essay ourStory policySheet"><h1>${t('Shipping &amp; Returns','Envíos y devoluciones')}</h1>
 <nav class="policyJump" aria-label="${t('On this page','En esta página')}">${jump('shipping',t('Shipping','Envíos'),ship)}${jump('returns',t('Returns','Devoluciones'),!ship)}</nav>
 <section class="policyBlock" id="shipping" aria-labelledby="shipping-title"><h2 id="shipping-title">${t('Shipping','Envíos')}</h2><dl class="policyRows">${rows.map(([h,p])=>`<div class="policyRow"><dt>${h}</dt><dd>${p}</dd></div>`).join('')}</dl></section>
 <section class="policyBlock" id="returns" aria-labelledby="returns-title"><h2 id="returns-title">${t('Returns','Devoluciones')}</h2><dl class="policyRows"><div class="policyRow"><dt>${t('Return policy','Política de devoluciones')}</dt><dd>${t('Review shipping and return policies at checkout.','Consulta las políticas de envío y devolución al pagar.')}</dd></div></dl></section>
 <div class="policyEnd"><a class="black" href="${localizedPath(shopPath)}">${t('Shop Bow Slouch','Ver Bow Slouch')}</a><a class="pairLink" href="/terms">${t('Terms','Términos')}</a></div></article>`
}
