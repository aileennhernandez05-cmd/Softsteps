'use strict';

// Home page stories. One idea per banner: a title, one line and one link.
function wideImage(p,src,sizes,eager){
 return `<img ${photoSource(p,src,sizes)} ${eager?'fetchpriority="high"':'loading="lazy" decoding="async"'} alt="">`;
}
function story({cls='',attrs='',media,title,line='',cta,level=2}){
 return `<section class="story ${cls}" ${attrs}>${media}<div class="storyCopy"><h${level}>${title}</h${level}>${line?`<p>${line}</p>`:''}${cta}</div></section>`;
}
function shopNow(p){return `<a class="under" href="${localizedPath(p?pairPath(p):shopPath)}">${t('Shop Now','Comprar')}</a>`}
// Three flat pairs side by side: the picture of the set wherever it is sold.
function trioArt(sizes,eager=false){
 return `<span class="trioArt">${CATALOG.map(p=>wideImage(p,p.flat,sizes,eager)).join('')}</span>`;
}
function alpineStory(level=2){
 return story({level,cls:'alpine'+(level===1?' lead':''),attrs:'data-snow',title:t('Alpine Pilates','Pilates alpino'),
  line:t('Sky &amp; Ivory has sold out. Be first for the next one.','Cielo y Marfil se agotó. Entérate primero del próximo.'),
  media:`<picture><source media="(min-width:761px), (orientation:landscape)" srcset="campaign/winter-wide.webp"><img width="1817" height="2272" ${level===1?'fetchpriority="high"':'loading="lazy" decoding="async"'} src="campaign/winter.webp" srcset="small/winter.webp 960w, medium/winter.webp 1320w, campaign/winter.webp 1817w" sizes="100vw" alt="${t('Sky and Ivory ruffle socks on a Pilates reformer in the snow','Calcetines Cielo y Marfil en un reformer sobre la nieve')}"></picture>`,
  cta:`<button class="under" data-act="join">${t('Join the List','Unirme a la lista')}</button>`});
}
// Shared campaign links open with their own picture. The home page leads with a pair in stock.
function leadStory(first){
 if(first==='alpine')return alpineStory(1);
 const p=CATALOG.find(p=>p.id===first);
 return story({level:1,cls:'lead',title:'Bow Slouch'+(p?` · ${tone(p)}`:''),
  line:t('A gathered cuff. Little bows underfoot.','Puño fruncido. Moñitos en la planta.'),
  media:p?`<picture>${wideImage(p,p.fit,'100vw',true)}</picture>`:`<span class="trioArt studio">${CATALOG.map((p,i)=>i?wideImage(p,p.fit,'(max-width:760px) 1px, 34vw'):wideImage(p,p.fit,'(max-width:760px) 100vw, 34vw',true)).join('')}</span>`,cta:shopNow(p)});
}
function tile(p){
 return `<a class="tile" href="${localizedPath(pairPath(p))}"><img ${photoSource(p,p.plain,'(max-width:760px) 50vw, 25vw')} loading="lazy" decoding="async" alt="${plainAlt(p)}"><strong>${tone(p)}</strong></a>`;
}
function detail(file,title,line,p){
 return story({title,line,media:`<picture><img width="940" height="1175" loading="lazy" decoding="async" src="campaign/${file}.webp" alt=""></picture>`,cta:shopNow(p)});
}
function home(first=document.body.dataset.firstLook){
 const [blush,ivory]=CATALOG;
 return `${leadStory(first)}
 <section class="tiles" id="lineup" aria-label="${t('Shop by color','Comprar por color')}">${CATALOG.map(tile).join('')}
 <button class="tile" data-bundle="b-trio">${trioArt('(max-width:760px) 34vw, 17vw')}<strong>${t('The Trio','El trío')}</strong></button></section>
 ${story({cls:'set centered',attrs:'id="sets"',title:t('Any 3 for $45','3 pares por $45'),line:t('Mix your colors. Ships free in the US.','Combina tus colores. Envío gratis en EE. UU.'),
  media:trioArt('(max-width:760px) 60vw, 40vw'),cta:`<button class="under" data-bundle="b-trio">${t('Shop the Trio','Comprar el trío')}</button>`})}
 <div class="pairStories">${detail('cuff',t('The Cuff','El puño'),t('Gathered, with a stitched bow.','Fruncido, con un moño bordado.'),blush)}${detail('grip',t('The Grip','El agarre'),t('Little bows, from heel to toe.','Moñitos del talón a la punta.'),ivory)}</div>
 ${first==='alpine'?'':alpineStory()}`;
}
