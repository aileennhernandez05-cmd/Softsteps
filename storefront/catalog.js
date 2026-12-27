const CATALOG = [
  { id: 'blush-slouch', colors: ['pink'], cat: 'slouch', name: 'Bow Slouch · Blush', img: 'images/bow-slouch-blush.jpg', alt: 'Blush pink slouch socks with pink bow grips', desc: 'Our signature slouchy cuff in soft blush, with tone-on-tone bow grips.', altEs: 'Calcetines slouch rosa palo con agarres de moño rosa', descEs: 'Nuestro puño slouch estrella en rosa palo suave, con agarres de moño del mismo tono.' },
  { id: 'ivory-slouch', colors: ['white'], cat: 'slouch', name: 'Bow Slouch · Ivory', img: 'images/bow-slouch-ivory.jpg', alt: 'Ivory slouch socks with pink bow grips', desc: 'Creamy ivory with a scrunchy cuff and pink bows on the soles.', altEs: 'Calcetines slouch marfil con agarres de moño rosa', descEs: 'Marfil cremoso con puño fruncido y moños rosas en las suelas.' },
  { id: 'mocha-slouch', colors: ['brown'], cat: 'slouch', name: 'Bow Slouch · Mocha', img: 'images/bow-slouch-mocha.jpg', alt: 'Mocha brown slouch socks with pale pink bow grips', desc: 'Warm mocha with a slouchy cuff and pale pink bows underfoot.', altEs: 'Calcetines slouch color moca con agarres de moño rosa pálido', descEs: 'Moca cálido con puño slouch y moños rosa pálido en la suela.' },
];
const ARCHIVE=[
  { id: 'ivory-crew', colors: ['white'], cat: 'crew', name: 'Bow Crew · Ivory', img: 'images/bow-crew-ivory.jpg', alt: 'Ivory crew socks with an embroidered pink bow', desc: 'A small rose bow sits just below the cuff. Pink bow grips frame the words “soft steps” on the sole.', altEs: 'Calcetines crew marfil con un moño rosa bordado', descEs: 'Un pequeño moño rosa bordado bajo el puño. Los agarres rosas enmarcan las palabras “soft steps” en la suela.' },
  { id: 'rose-crew', colors: ['pink'], cat: 'crew', name: 'Bow Crew · Rose', img: 'images/bow-crew-rose.jpg', sole: 'images/bow-crew-rose-sole.jpg', alt: 'Rose pink crew socks with white bows', desc: 'Dusty rose with a little white bow on the cuff, white bow grips and Soft Steps lettering on the sole.', altEs: 'Calcetines crew rosa con moños blancos', descEs: 'Rosa empolvado con un moñito blanco en el puño, agarres de moño blancos y nuestro logo soft steps. en la suela.' },
  { id: 'cocoa-crew', colors: ['brown'], cat: 'crew', name: 'Bow Crew · Cocoa', img: 'images/bow-crew-cocoa.jpg', sole: 'images/bow-crew-cocoa-sole.jpg', alt: 'Chocolate brown crew socks with cream bows on the cuff and cream bow grips', desc: 'Rich cocoa with cream bows and Soft Steps lettering on the sole.', altEs: 'Calcetines crew color chocolate con moños crema en el puño y agarres de moño crema', descEs: 'Cacao intenso con moños crema y nuestro logo soft steps. en la suela.' },
  { id: 'logo-crew', colors: ['pink'], cat: 'crew', name: 'Logo Crew · Blush', img: 'images/logo-crew-blush.jpg', alt: 'Light pink ribbed crew socks with Soft Steps stitched on the cuff', desc: 'A taller ribbed crew with Soft Steps stitched on the leg.', altEs: 'Calcetines crew rosa claro acanalados con soft steps. bordado', descEs: 'Un crew acanalado más alto con soft steps. bordado en la pierna.' },
  { id: 'ruffle-sky', colors: ['white', 'blue'], cat: 'ruffle', name: 'Ruffle · Sky & Ivory', img: 'images/ruffle-sky-ivory.jpg', alt: 'White ruffle socks with blue trim and blue bow grips', desc: 'Frilly ivory with a baby blue ruffle trim, bow and grips.', altEs: 'Calcetines blancos con volantes azules y agarres de moño azules', descEs: 'Marfil con volantes y ribete azul cielo, moño y agarres a juego.' },
  { id: 'ruffle-peach', colors: ['white', 'peach'], cat: 'ruffle', name: 'Ruffle · Peach & Ivory', img: 'images/ruffle-peach-ivory.jpg', alt: 'White ruffle socks with peach trim and peach bow grips', desc: 'Frilly ivory with a sweet peach ruffle, bow and grips.', altEs: 'Calcetines blancos con volantes durazno y agarres de moño durazno', descEs: 'Marfil con un dulce volante durazno, moño y agarres a juego.' },
  { id: 'ruffle-blue', colors: ['blue'], cat: 'ruffle', name: 'Ruffle · Baby Blue', img: 'images/ruffle-baby-blue.jpg', alt: 'Baby blue ruffle socks with white bow and grips', desc: 'Soft baby blue with layered ruffles and a white bow.', altEs: 'Calcetines azul cielo con volantes, moño y agarres blancos', descEs: 'Azul cielo suave con volantes en capas y un moño blanco.' },
  { id: 'ruffle-cocoa', colors: ['brown', 'pink'], cat: 'ruffle', name: 'Ruffle · Cocoa & Pink', img: 'images/ruffle-cocoa-pink.jpg', alt: 'Brown ruffle socks with pink trim and pink bow grips', desc: 'Chocolate brown with a pink ruffle, pink bow and pink grips.', altEs: 'Calcetines café con volantes rosas y agarres de moño rosas', descEs: 'Café chocolate con volante rosa, moño rosa y agarres rosas.' },
  { id: 'ruffle-cherry', colors: ['red', 'white'], cat: 'ruffle', name: 'Ruffle · Cherry & Ivory', img: 'images/ruffle-cherry-ivory.jpg', sole: 'images/ruffle-cherry-ivory-sole.jpg', alt: 'Ivory socks with a cherry red and white double ruffle cuff, red bow and red bow grips', desc: 'Frilly ivory with a deep cherry ruffle, a cherry bow and Soft Steps lettering on the sole.', altEs: 'Calcetines marfil con doble volante rojo cereza y blanco, moño rojo y agarres de moño rojos', descEs: 'Marfil con volantes y un volante rojo cereza, un moño cereza y nuestro logo soft steps. en la suela.' },
  { id: 'ballet-blush', colors: ['pink'], cat: 'ballet', name: 'Ballet Wrap · Blush', img: 'images/ballet-wrap-blush.jpg', sole: 'images/ballet-wrap-blush-sole.jpg', alt: 'Blush pink ballet-style grip socks with crossed straps over an open top and a slouchy ribbed leg', desc: 'A ballet flat–inspired sock with crossed straps, a slouchy leg and Soft Steps lettering on the sole.', altEs: 'Calcetines estilo ballet rosa palo con tiras cruzadas sobre el empeine abierto y pierna slouch acanalada', descEs: 'Un calcetín inspirado en las balerinas, con tiras cruzadas, pierna slouch y nuestro logo soft steps. en la suela.' }
].map(p=>({...p,soldOut:true}));
const COLLECTION=CATALOG.concat(ARCHIVE);
const BY_ID = Object.fromEntries(COLLECTION.map(p=>[p.id,p]));
const BUNDLES = [{id:'b-trio',ids:CATALOG.map(p=>p.id),price:45}];
const SIZES=['OS'];
// Originals are accessible in the product details, separate from the two on-foot views.
const photosReady = [
 'ruffle-cherry-ivory', 'ruffle-sky-ivory', 'ruffle-peach-ivory',
 'ruffle-baby-blue', 'ruffle-cocoa-pink', 'ballet-wrap-blush',
 'bow-slouch-blush', 'bow-slouch-ivory', 'bow-slouch-mocha',
 'bow-crew-ivory', 'bow-crew-cocoa', 'bow-crew-rose', 'logo-crew-blush'
];
// Each setting describes the scene in the on-foot photograph.
const studioSettings={
 'ruffle-cherry':'reformer','blush-slouch':'mat','ballet-blush':'barre',
 'cocoa-crew':'reformer','ruffle-sky':'mat','ivory-slouch':'reformer',
 'rose-crew':'mat','ruffle-blue':'barre','mocha-slouch':'mat',
 'ivory-crew':'reformer','ruffle-peach':'barre','ruffle-cocoa':'reformer','logo-crew':'mat'
};
COLLECTION.forEach(p=>{
 const file=p.img.split('/').pop().split('.')[0];
 if(photosReady.includes(file)){
  p.original=p.img;
  if(p.id==='ivory-crew'){
   p.details=['upright2k','diagonal2k','pack2k','open2k'];
   p.sole='images/bow-crew-ivory-sole.jpg';
   p.wrap='images/bow-crew-ivory-wrap.jpg';
   p.fold='images/bow-crew-ivory-fold.jpg';
  }
  p.img='products/'+file+'.webp';
  // Keep the product slug stable when changing the on-foot artwork.
  p.sideBow=/^(ruffle-|bow-)/.test(file);
  const fitDir='fit/neutral/';
  const setting=studioSettings[p.id];
  const lead=setting?'fit/studio-v2/':fitDir;
  p.fit=lead+file+'.webp';
  p.thumb=lead+'small/'+file+'.webp';
  if(setting)p.setting=setting;
  if(setting){
   p.plain=fitDir+file+'.webp';
   p.plainThumb=fitDir+'small/'+file+'.webp';
  }
 }
});

// Flat pairs with the grips showing, for the styles in stock.
CATALOG.forEach(p=>{
 p.flat=p.img;
 p.flatThumb=p.img.replace('products/','products/small/');
});
