const fs=require('fs');
const file=process.argv[2];
const h=fs.readFileSync(file,'utf8');
const js=h.slice(h.lastIndexOf('<script>')+8,h.lastIndexOf('</script>'));
const start=js.indexOf('const norm'), end=js.indexOf('/* ---------- storage');
const analyze=new Function(js.slice(start,end)+';return analyze;')();
const data=require(require('path').resolve(__dirname, process.argv[3]||'data.js'));
let tp=0,fn=0,tn=0,fp=0,mids=0;const miss=[];
for(const [y,t] of data){const r=analyze(t);const flag=(r.level==='high'||r.level==='mid');if(r.level==='mid')mids++;
 if(y&&flag)tp++;else if(y){fn++;miss.push('MISS '+r.level+' '+t.slice(0,60))}else if(flag){fp++;miss.push('FALSE '+r.level+' '+t.slice(0,60))}else tn++;}
console.log({tp,fn,tn,fp,acc:((tp+tn)/data.length*100).toFixed(0)+'%'});miss.forEach(m=>console.log(m));
