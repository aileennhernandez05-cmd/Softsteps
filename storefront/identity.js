'use strict';
// SOFFTE is the only brand name. The old ?name= brand-test switch and the rejected
// alternate names were removed, so a shared ?name= link always shows SOFFTE.
const identity='SOFFTE';
const soffte=`<svg viewBox="0 0 360 65" class="logo" role="img" aria-label="SOFFTE" fill="currentColor">
<path d="M59 21H39C39 17 36 14 30 14C24 14 22 16 22 19C22 22 26 23 37 25C51 28 60 32 60 44C60 58 48 64 30 64C13 64 1 58 1 43H21C21 48 25 51 31 51C37 51 40 49 40 46C40 43 37 42 25 40C10 37 2 32 2 21C2 8 13 1 30 1C48 1 58 8 59 21Z"/>
<path fill-rule="evenodd" d="M94 1C115 1 127 13 127 32.5S115 64 94 64S61 52 61 32.5S73 1 94 1ZM94 16C86 16 82 22 82 32.5S86 49 94 49S106 43 106 32.5S102 16 94 16Z"/>
<path d="M129 63V10Q129 2 138 2H184V18H150V27H179V42H150V63ZM187 63V10Q187 2 196 2H242V18H208V27H237V42H208V63ZM244 2H301V19H283V63H262V19H244ZM303 2H358V17H324V25H354V39H324V48H359V63H312Q303 63 303 54Z"/>
</svg>`;
const word=soffte;
document.documentElement.dataset.name='soffte';
