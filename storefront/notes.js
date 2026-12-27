'use strict';
const el=s=>document.querySelector(s), root=el('#root'),tools=el('#tools'),modal=el('#modal');
el('.brand').innerHTML=soffte;
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const pairTitle=p=>p.name.replace(/^Ruffle/,'Double Ruffle');
const thumb=p=>p.thumb?'/'+p.thumb:'/small/'+p.img.split('/').pop();
const options=(selected='')=>CATALOG.map(p=>`<option value="${p.id}" ${selected===p.id?'selected':''}>${esc(pairTitle(p))}</option>`).join('');
const query=new URLSearchParams(location.search);
const fragment=new URLSearchParams(location.hash.slice(1));
const toast=message=>{const t=el('#toast');t.textContent=message;clearTimeout(t.timer);t.timer=setTimeout(()=>t.textContent='',4300)};
async function api(path,body){
 const r=await fetch('/api/reviews/'+path,body?{method:'POST',headers:{'Content-Type':'application/json','X-Soffte':'1'},body:JSON.stringify(body),cache:'no-store'}:{cache:'no-store'});
 const result=await r.json().catch(()=>({error:'The review service is not available. Please try again.'}));
 if(result.error||!r.ok)throw Object.assign(new Error(result.error||'Please try again.'),{status:r.status});
 return result;
}
function pop(title,content){
 modal.innerHTML=`<div class="bar"><h2 id="modalTitle">${esc(title)}</h2><button id="close" class="circle" aria-label="Close">×</button></div>${content}<p id="alert" class="error" role="alert"></p>`;
 el('#close').onclick=()=>modal.close();
 if(!modal.open)modal.showModal();modal.scrollTop=0;
}
modal.addEventListener('close',()=>{if(!modal.open)modal.replaceChildren()});
