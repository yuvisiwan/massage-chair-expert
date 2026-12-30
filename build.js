const fs=require('fs');
const path=require('path');
const out='dist';
fs.rmSync(out,{recursive:true,force:true});
fs.mkdirSync(out,{recursive:true});
const rootFiles=['index.html','styles.css','main.js','config.js','404.html','robots.txt','sitemap.xml','indexnow-key.txt'];
for(const file of rootFiles){if(fs.existsSync(file))fs.copyFileSync(file,path.join(out,file));}
for(const dir of ['public','blog','new-year-sale','comfort','premium','luxury','compare','book-demo','thank-you','about','contact','privacy','terms','warranty','disclaimer','cookies']){
  if(fs.existsSync(dir))fs.cpSync(dir,path.join(out,dir),{recursive:true});
}
