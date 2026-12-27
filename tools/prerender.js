// Writes the English first paint of every storefront page from the same
// functions the browser runs, then stamps CSS and JS links with content hashes.
//   node tools/prerender.js
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const root=path.join(__dirname,'..','storefront');
const types={html:'text/html',js:'text/javascript',css:'text/css',webp:'image/webp',svg:'image/svg+xml',woff:'font/woff'};
const hash=f=>crypto.createHash('sha256').update(fs.readFileSync(path.join(root,f))).digest('hex').slice(0,12);
const pages=fs.readdirSync(root).filter(f=>f.endsWith('.html')&&fs.readFileSync(path.join(root,f),'utf8').includes('id="drawer"'));
const server=http.createServer((q,r)=>{
 const file=path.join(root,q.url.split('?')[0]);
 if(!file.startsWith(root)||!fs.existsSync(file)){r.statusCode=404;return r.end()}
 r.setHeader('content-type',types[path.extname(file).slice(1)]||'application/octet-stream');fs.createReadStream(file).pipe(r);
}).listen(0,async()=>{
 const browser=await chromium.launch(),page=await browser.newPage({locale:'en-US'});
 for(const file of pages){
  await page.goto(`http://localhost:${server.address().port}/${file}`);
  const parts=await page.evaluate(()=>{header();footer();
   document.querySelectorAll('.footGroup').forEach(d=>d.open=false);
   return {promo:$('#promo').innerHTML,header:$('header').innerHTML,main:pageContent(page),footer:$('footer').innerHTML}});
  let html=fs.readFileSync(path.join(root,file),'utf8');
  const put=(open,close,body)=>{const a=html.search(open),i=html.indexOf('>',a)+1,j=html.indexOf(close,i);if(a<0||j<0)throw Error(file+' '+close);html=html.slice(0,i)+body+html.slice(j)};
  put(/<main /,'</main>',parts.main);put(/<footer/,'</footer>',parts.footer);put(/<header>/,'</header>',parts.header);put(/<div id="promo">/,'</div>',parts.promo);
  html=html.replace(/(href|src)="([\w-]+\.(?:css|js))\?v=\w+"/g,(_,a,f)=>`${a}="${f}?v=${hash(f)}"`).replace(/[ \t]+$/gm,'');
  fs.writeFileSync(path.join(root,file),html);
 }
 console.log(pages.length+' pages');await browser.close();server.close();
});
