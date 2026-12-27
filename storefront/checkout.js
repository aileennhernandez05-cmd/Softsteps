'use strict';
// Loading the page never creates a cart or clears a saved bag.
let signupEmail='',onlineInventory=null,inventorySerial=0;
function safeBag(input){
 const clean={};
 if(!input||typeof input!=='object'||Array.isArray(input))return clean;
 for(const [k,q] of Object.entries(input)){
  const [p,z]=k.split(':');
  if(Object.hasOwn(BY_ID,p)&&!BY_ID[p].soldOut&&['OS','S','M','L'].includes(z)&&k===p+':'+z&&Number.isSafeInteger(q)&&q>0&&q<=50)clean[p+':OS']=Math.min(50,(clean[p+':OS']||0)+q);
 }
 return clean;
}
function applyStock(){
 if(!salesOpen||!onlineInventory)return;
 const panel=document.querySelector('[data-quick-buy]');
 if(panel){
  const add=panel.querySelector('[data-inline-add]'),status=panel.querySelector('[role=status]');
  let invalid=false;
  for(const b of panel.querySelectorAll('[data-inline-size]')){
   const key=panel.dataset.quickBuy+':'+b.dataset.inlineSize;
   b.disabled=(onlineInventory[key]||0)<=(bag[key]||0);
   if(!b.disabled)b.setAttribute('aria-pressed','true');
   if(b.disabled&&b.getAttribute('aria-pressed')==='true'){
    b.setAttribute('aria-pressed','false');invalid=true;
   }
  }
  const previouslyUnavailable=add.disabled;
  add.disabled=!panel.querySelector('[data-inline-size]:enabled');
  if(add.disabled)status.textContent=t('No more pairs available','No quedan pares disponibles');
  else if(invalid)status.textContent=t('Choose another color','Elige otro color');
  else if(previouslyUnavailable)status.textContent='';
 }
 if(!dialog.open)return;
 const add=dialog.querySelector('[data-add],[data-addset]');
 if(add){
  const ids=add.dataset.add?[add.dataset.add]:BUNDLES.find(g=>g.id===add.dataset.addset).ids;
  const unavailable=z=>ids.some(p=>(onlineInventory[p+':'+z]||0)<=(bag[p+':'+z]||0));
  for(const b of dialog.querySelectorAll('[data-size]')){
   b.disabled=unavailable(b.dataset.size);
   b.style.textDecoration=b.disabled?'line-through':'none';
   if(b.disabled)b.setAttribute('aria-label',b.dataset.size+' '+t('Unavailable','Agotada'));
  }
  selected='OS';
  if(unavailable(selected)){
   selected='';dialog.querySelectorAll('[data-size]').forEach(b=>b.setAttribute('aria-pressed','false'));
   $('#sizeMsg').textContent=t('Choose another color','Elige otro color');
  }
  add.disabled=SIZES.every(unavailable);
  if(add.disabled)$('#sizeMsg').textContent=t('Sold out','Agotado');
 }
 focusThird(thirdColor);
 const pay=dialog.querySelector('[data-checkout]');
 if(pay&&!pay.dataset.busy){
  const short=Object.keys(bag).find(k=>bag[k]>(onlineInventory[k]||0));
  pay.disabled=!!short;
  const status=$('#checkoutNote');
  if(short){
   const [p,z]=short.split(':');
   status.textContent=label(BY_ID[p])+' · '+z+' — '+(onlineInventory[short]||0)+t(' available. Update your bag.',' disponibles. Actualiza tu bolsa.');
  }else status.textContent=t('Shipping and taxes at checkout.','Envío e impuestos al pagar.');
  for(const b of dialog.querySelectorAll('[data-inc]'))b.disabled=bag[b.dataset.inc]>=onlineInventory[b.dataset.inc]||count()>=50;
 }
}
async function checkStock(){
 if(!salesOpen)return;
 const seq=++inventorySerial;
 try{
  const r=await fetch('/api/shopify/stock',{cache:'no-store'}),s=await r.json();
  if(seq!==inventorySerial)return;
  if(!r.ok||!s.open||!s.available)throw Error();
  onlineInventory=s.available;applyStock();
 }catch{
  if(seq!==inventorySerial)return;
  onlineInventory=null;focusThird('');
  const status=$('#checkoutNote');
  if(status)status.textContent=t('Availability will be checked again at checkout.','Confirmaremos las existencias al pagar.');
 }
}
function payControl(){
 const welcome=salesOpen&&bagDeal(count()).discounted;
 const identity=salesOpen&&count()>0&&count()<3&&!payControl.skip?`<div style="margin:10px 0"><label for="welcomeBuyer" style="font-size:13px">${welcome?t('Confirm your first order with your signup email','Confirma tu primer pedido con tu correo de registro'):t('Signup email for 15% off your first order (optional)','Correo de registro para el 15% en tu primer pedido (opcional)')}</label><input id="welcomeBuyer" type="email" maxlength="254" autocomplete="email" placeholder="${t('Email address','Correo electrónico')}" style="display:block;box-sizing:border-box;width:100%;border:1px solid #b5aaa5;background:white;color:#292724;border-radius:12px;margin:6px 0;padding:11px;font-size:16px"><button type="button" class="under" id="skipWelcome" ${welcome?"":'hidden style="display:none"'}>${t('Continue without 15% off','Continuar sin el 15%')}</button></div>`:'';

 return salesOpen?`${identity}<button class="black" data-checkout>${t('Checkout','Pagar')}</button><small id="checkoutNote" role="status">${t('Shipping and taxes at checkout.','Envío e impuestos al pagar.')}</small><small>${t('Change quantities here for the best price.','Ajusta las cantidades aquí para obtener el mejor precio.')}</small>`:
 `<button class="black" data-go="shop">${t('Continue Shopping','Seguir comprando')}</button><small>${t('Preview only. Checkout is disabled.','Vista previa. El pago está desactivado.')}</small>`;
}
async function beginCheckout(btn){
 if(!salesOpen||btn.disabled)return;
 if(typeof reconcilePaidBag==='function'&&recall('receipt',null)?.reference){
  btn.disabled=true;btn.dataset.busy='1';
  if(await reconcilePaidBag(true)||!btn.isConnected)return;
  btn.disabled=false;delete btn.dataset.busy;
 }
 const field=$('#welcomeBuyer');
 if(field){field.required=!!welcomeApplied;if(!field.reportValidity())return;signupEmail=field.value.trim();field.disabled=true}
 const snapshot=JSON.stringify(bag);
 const data=JSON.stringify({...(field?{email:signupEmail}:{}),items:Object.entries(bag).map(([key,qty])=>({key,qty})),welcome:!!welcomeApplied});
 const status=$('#checkoutNote');btn.disabled=true;btn.dataset.busy='1';
 status.textContent=t('Checking availability and price…','Verificando tallas y precio…');
 try{
  const r=await fetch('/api/shopify/checkout',{method:'POST',headers:{'Content-Type':'application/json','X-Soffte':'1'},body:data,cache:'no-store'});
  const result=await r.json();
  if(!btn.isConnected||!dialog.open||snapshot!==JSON.stringify(bag))return;
  if(result.review&&field){
   field.disabled=false;btn.disabled=false;delete btn.dataset.busy;
   const skip=$('#skipWelcome');
   skip.hidden=false;if(skip.style)skip.style.display='inline-block';
   skip.textContent=t('Review regular price · ','Revisar precio normal · ')+money(result.total/100);
   status.textContent=t('We couldn’t confirm 15% off. Check your email or review the regular price.','No pudimos confirmar el 15%. Revisa el correo o el precio normal.');
   skip.focus();return;
  }
  if(!r.ok||!result.url)throw Error(result.error||'');
  if(btn.isConnected&&dialog.open&&new URL(result.url).protocol==='https:'){
   try{localStorage.setItem('softsteps.studio.receipt',JSON.stringify({reference:result.reference,snapshot:JSON.stringify(bag),until:Date.now()+604800000}))}catch{}
   location.assign(result.url);
  }
 }catch(e){
  if(field)field.disabled=false;
  if(!btn.isConnected)return;
  btn.disabled=false;delete btn.dataset.busy;
  status.textContent=spanish?'No pudimos confirmar tu bolsa. Revisa el precio y las tallas.':e.message||'Your bag is saved. Please try again.';
  if(e.message?.includes('sold out'))checkStock();
 }
}

// A completed order clears just its matching bag. The payment proof lives on the server.
const pendingKey='softsteps.studio.receipt';
let verifying=null,retryTimer,retries=0,lastAttempt=0;
function sameCart(a,b){
 return Object.keys(a).length===Object.keys(b).length&&Object.keys(a).every(k=>a[k]===b[k]);
}
function lastPurchase(){
 const v=recall('lastPaid',null);
 return v?.until>Date.now()&&Number.isFinite(v.at)?v:null;
}
function purchaseCard(){
 const v=lastPurchase();
 if(!v)return '';
 const when=new Date(v.at).toLocaleDateString(spanish?'es-US':'en-US',{month:'short',day:'numeric'});
 return `<section class="paidCard" role="status"><strong>${t('Payment confirmed','Pago confirmado')} · ${when}</strong><p>${t('Thank you for your order. Open your confirmation email to view your receipt and track delivery.','Gracias por tu compra. Consulta el recibo y sigue tu envío desde el correo de confirmación.')}</p></section>`;
}
function recoveryForm(){
 return `<details class="orderCheck"><summary>${t('Already paid? Check your order','¿Ya pagaste? Verifica tu pedido')}</summary><form id="recoverBag"><p>${t('For this exact bag purchased in the last 7 days. We’ll clear it only after Shopify confirms payment.','Para esta misma bolsa comprada en los últimos 7 días. Solo se vaciará si Shopify confirma el pago.')}</p><input required name="number" inputmode="numeric" maxlength="16" placeholder="${t('Order number','Número de pedido')}" aria-label="${t('Order number','Número de pedido')}"><input required type="email" name="email" autocomplete="email" maxlength="254" placeholder="${t('Checkout email','Correo del pedido')}" aria-label="${t('Checkout email','Correo del pedido')}"><button class="under" type="submit">${t('Check payment','Verificar pago')}</button><p role="status"></p></form></details>`;
}
function finishPurchase(snapshot,at){
 const saved=safeBag(recall('bag',{}));
 const match=sameCart(snapshot,saved);
 if(match)persist('bag',{});
 if(sameCart(bag,snapshot)){
  for(const k of Object.keys(bag))delete bag[k];
  if(!match)Object.assign(bag,saved);
 }
 signupEmail='';rememberWelcome(false);
 persist('lastPaid',{at,until:at+604800000});
 clearTimeout(offerTimer);$('#invite')?.remove();
 header();
 if(opened==='cart')updateBag();
 else{
  checkStock();
  $('#paidNotice')?.remove();
  document.body.insertAdjacentHTML('beforeend',`<aside id="paidNotice">${purchaseCard()}<button type="button" aria-label="${t('Close','Cerrar')}" data-hide-paid>×</button></aside>`);
  const notice=$('#paidNotice');
  notice.querySelector('button').onclick=()=>notice.remove();
  setTimeout(()=>notice.remove(),9500);
 }
 $('#live').textContent=t('Payment confirmed. Thank you.','Pago confirmado. Gracias.');
}
async function checkExistingOrder(e){
 e.preventDefault();
 const f=e.currentTarget,button=f.querySelector('button'),status=f.querySelector('[role=status]');
 if(button.disabled)return;
 button.disabled=true;
 const snapshot={...bag};
 try{
  const r=await fetch('/api/shopify/recover',{method:'POST',headers:{'Content-Type':'application/json','X-Soffte':'1'},body:JSON.stringify({number:f.elements.number.value.trim().replace(/^#/,''),email:f.elements.email.value.trim(),bag:snapshot}),cache:'no-store'});
  const data=await r.json();
  if(!f.isConnected)return;
  if(!r.ok||!data.paid||!sameCart(bag,snapshot))throw Error();
  finishPurchase(snapshot,data.at);
 }catch{status.textContent=t('No match confirmed. Check your order email before paying again.','No se confirmó el pedido. Revisa tu correo antes de volver a pagar.')}
 finally{button.disabled=false}
}
function reconcilePaidBag(force=false){
 if(!salesOpen||document.hidden)return;
 if(verifying)return verifying;
 const record=recall('receipt',null);
 if(!record?.reference||Date.now()>record.until||(!force&&Date.now()-lastAttempt<900))return;
 clearTimeout(retryTimer);
 lastAttempt=Date.now();
 verifying=(async()=>{
  try{
   const r=await fetch('/api/shopify/paid',{method:'POST',headers:{'Content-Type':'application/json','X-Soffte':'1'},body:JSON.stringify({reference:record.reference}),cache:'no-store',signal:AbortSignal.timeout(9000)});
   if(r.ok){
    const data=await r.json();
    if(data.paid&&recall('receipt',null)?.reference===record.reference){
     finishPurchase(safeBag(JSON.parse(record.snapshot)),data.at||Date.now());
     localStorage.removeItem(pendingKey);
     retries=0;
     return true;
    }
   }
  }catch{}
  if(retries<4&&recall('receipt',null)?.reference===record.reference){
   retryTimer=setTimeout(()=>reconcilePaidBag(),[1600,3500,7000,15000][retries++]);
  }
  return false;
 })().finally(()=>{verifying=null});
 return verifying;
}
