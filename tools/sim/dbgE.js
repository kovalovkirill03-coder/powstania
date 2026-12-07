const fs=require('fs'),vm=require('vm');
const ctx={console,Math,performance:{now:()=>Date.now()}};vm.createContext(ctx);
for(const f of ['i18n','units','battle',process.argv[2]]) vm.runInContext(fs.readFileSync(process.env.HOME+'/Documents/Powstania/web/js/'+f+'.js','utf8').replace(/^const |^let /gm,'var '),ctx);
const b=ctx.CAMPAIGNS.flatMap(c=>c.battles).find(b=>b.id===process.argv[3]);
ctx.startBattle(Object.assign({},b,{era:1648}),{diff:1}); const B=ctx.B; B.headless=true;
let tt=0,last=0;
while(!B.over&&B.t<400){ctx.step(.1);tt+=.1;
 if(tt>=2){tt=0;for(const u of B.units){if(!ctx.alive(u)||u.side!=='P'||u.rout)continue;let t=null,bd=1e9;for(const e of B.units){if(!ctx.alive(e)||e.side!=='E'||!e.vis)continue;const d=Math.hypot(e.x-u.x,e.y-u.y);if(d<bd){bd=d;t=e}} if(t){if(u.tgt!==t.id&&u.d.cls!=='cmd')ctx.orderAttack(u,t)} else if(u.order==='idle'&&B.obj.x) ctx.orderMove(u,B.obj.x,B.obj.y)}}
 if(B.t-last>=15){last=B.t;console.log(Math.round(B.t), B.units.filter(u=>u.side==='E').map(u=>u.k.slice(0,6)+':'+(u.gone||'')+Math.round(u.men)+'/'+Math.round(u.mor)+(u.rout?'R':'')+'@'+u.x.toFixed(0)+','+u.y.toFixed(0)).join(' '));}
}
console.log(B.over, B.msgs.map(m=>Math.round(m.t)+' '+m.text).join('\n'));
