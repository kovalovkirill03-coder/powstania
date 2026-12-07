const fs=require('fs'),vm=require('vm');
const ctx={console,Math,performance:{now:()=>Date.now()}};vm.createContext(ctx);
for(const f of ['i18n','units','battle','c1768','c1794','c1918ua','c1918pl','c1920ua','c1943upa','c1863','c1919sl','c1944','c1648']) vm.runInContext(fs.readFileSync(process.env.HOME+'/Documents/Powstania/web/js/'+f+'.js','utf8').replace(/^const |^let /gm,'var '),ctx);
const b=ctx.CAMPAIGNS.flatMap(c=>c.battles).find(b=>b.id===process.argv[2]);
ctx.startBattle(Object.assign({},b,{era:1900}),{diff:1}); const B=ctx.B; B.headless=true;
console.log('start', B.startMen, B.obj, B.units.filter(u=>u.side==='P').map(u=>u.k+'@'+u.x+','+u.y+' men'+u.men).join(' '));
for(const u of B.units) if(u.side==='P') { const o=B.obj; const p={w:[0,u.y],e:[B.map.W,u.y],n:[u.x,0],s:[u.x,B.map.H]}[o.edge]; ctx.orderMove(u,p[0],p[1]); console.log(u.k,'path',u.path.length, JSON.stringify(u.path.slice(0,3))); }
for(let i=0;i<900&&!B.over;i++){ctx.step(.1);}
console.log(B.t, B.over, B.escaped, B.units.filter(u=>u.side==='P').map(u=>u.k+':'+u.gone+'@'+u.x.toFixed(1)+','+u.y.toFixed(1)).join(' '));
