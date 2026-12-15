// Makes learn/pdf/*.pdf from the printable worksheets (learn/ws-*.html). Needs Playwright + Chromium. Run after tools/build-pages.js.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const dir=path.join(__dirname,'..','learn'),out=path.join(dir,'pdf');
(async()=>{fs.mkdirSync(out,{recursive:true});const b=await chromium.launch(),pg=await b.newPage();let n=0;
 for(const f of fs.readdirSync(dir).filter(f=>/^ws-.*\.html$/.test(f))){
  await pg.goto('file://'+path.join(dir,f));await pg.emulateMedia({media:'print'});
  await pg.pdf({path:path.join(out,f.replace('.html','.pdf')),format:'A4',margin:{top:'14mm',bottom:'14mm',left:'14mm',right:'14mm'}});n++}
 await b.close();console.log('pdfs',n)})();
