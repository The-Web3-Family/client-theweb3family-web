const {chromium}=require('playwright'),fs=require('fs');const [,,mode,a,b,n]=process.argv;
(async()=>{const br=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await br.newPage();p.on('console',m=>console.log(m.text()));p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://127.0.0.1:8765/index.html');await p.waitForFunction('window.ready',null,{timeout:60000});
const L=mode==='s'?a.split(',').map(x=>Math.round(x*30)):Array.from({length:Math.ceil((+b)/(+n))},(_,k)=>k*n+ +a).filter(x=>x<+b);
fs.mkdirSync(mode==='s'?'st':'fr',{recursive:true});const t0=Date.now();
for(const i of L){const d=await p.evaluate(i=>go(i),i);fs.writeFileSync((mode==='s'?'st/':'fr/')+String(i).padStart(4,'0')+'.jpg',Buffer.from(d.split(',')[1],'base64'))}
console.log(L.length,'frames',(Date.now()-t0)/1000,'s');await br.close()})()
