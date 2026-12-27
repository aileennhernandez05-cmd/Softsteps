'use strict';
const labels=['SOFFTE','Nouelle','Mouvae','Ailenne','Demi Pas','In Eights','Après Mat'];
const slug=n=>n.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');
const requestedName=new URLSearchParams(location.search).get('name')?.toLowerCase();
const identity=labels.find(n=>slug(n)===requestedName)||labels[0];
const soffte=`<svg viewBox="0 0 360 65" class="logo" role="img" aria-label="SOFFTE" fill="currentColor">
<path d="M59 21H39C39 17 36 14 30 14C24 14 22 16 22 19C22 22 26 23 37 25C51 28 60 32 60 44C60 58 48 64 30 64C13 64 1 58 1 43H21C21 48 25 51 31 51C37 51 40 49 40 46C40 43 37 42 25 40C10 37 2 32 2 21C2 8 13 1 30 1C48 1 58 8 59 21Z"/>
<path fill-rule="evenodd" d="M94 1C115 1 127 13 127 32.5S115 64 94 64S61 52 61 32.5S73 1 94 1ZM94 16C86 16 82 22 82 32.5S86 49 94 49S106 43 106 32.5S102 16 94 16Z"/>
<path d="M129 63V10Q129 2 138 2H184V18H150V27H179V42H150V63ZM187 63V10Q187 2 196 2H242V18H208V27H237V42H208V63ZM244 2H301V19H283V63H262V19H244ZM303 2H358V17H324V25H354V39H324V48H359V63H312Q303 63 303 54Z"/>
</svg>`;
const nouelle=`<svg class="logo" role="img" aria-label="Nouelle" viewBox="0 0 364 62"><text x="0" y="54" fill="currentColor" font-family="Baskerville,Georgia,serif" font-size="74" textLength="360" lengthAdjust="spacingAndGlyphs" letter-spacing="-3">NOUELLE</text></svg>`;
const mouvae=`<svg class="logo" role="img" aria-label="Mouvae" viewBox="0 0 363 62"><g transform="translate(10 0) skewX(-10)" fill="currentColor" fill-rule="evenodd">
<path d="M0 60V2H20L34 34L48 2H68V60H53V24L40 55H28L15 24V60Z"/>
<path d="M104 1A31 30 0 1 1 104 61A31 30 0 1 1 104 1M104 15A15 16 0 1 0 104 47A15 16 0 1 0 104 15"/>
<path d="M140 2H156V36Q156 47 168 47Q180 47 180 36V2H196V36Q196 61 168 61Q140 61 140 36ZM198 2H216L231 41L246 2H263L240 60H222Z"/>
<path d="M246 60L269 2H286L309 60H292L289 51H266L263 60ZM270 39H285L278 17Z"/>
<path d="M311 60V2H352V15H326V25H349V37H326V47H353V60Z"/></g></svg>`;
function typeset(n,face,size,track,weight,skew=0){
 const left=skew?10:1;
 return `<svg class="logo" role="img" aria-label="${n}" viewBox="0 0 364 70"><text x="${left}" y="59" font-size="${size}" letter-spacing="${track}" font-family="${face}" fill="currentColor" font-weight="${weight}" textLength="${360-left}" lengthAdjust="spacingAndGlyphs" transform="skewX(${skew})">${n.toUpperCase()}</text></svg>`;
}
const ailenne=typeset('Ailenne','Georgia,Times New Roman,serif',77,2.4,400);
const demipas=typeset('Demi Pas','Inter,Arial,sans-serif',67,-4.4,700);
const ineights=`<svg class="logo" role="img" aria-label="In Eights" viewBox="0 0 412 68">
<text x="1" y="58" fill="currentColor" font-family="Inter,Arial,sans-serif" font-size="66" font-weight="700" letter-spacing="-3" textLength="344" lengthAdjust="spacingAndGlyphs">IN EIGHTS</text>
<path transform="rotate(20 380 34)" stroke="currentColor" stroke-width="6" fill="none" d="M380 34 C330 0 430 0 380 34S430 68 380 34Z"/></svg>`;
const apresmat=typeset('Après Mat','Georgia,Times New Roman,serif',65,-2.8,400,-8);
const signature=n=>({SOFFTE:soffte,Soffte:soffte,Nouelle:nouelle,Mouvae:mouvae,Ailenne:ailenne,'Demi Pas':demipas,'In Eights':ineights,'Après Mat':apresmat})[n];
const word=signature(identity);
document.documentElement.dataset.name=slug(identity);
