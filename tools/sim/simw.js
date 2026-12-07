const fs=require('fs'),vm=require('vm');
const W=process.argv[2], files=process.argv[3].split(',');
const ctx={console,Math,performance:{now:()=>Date.now()},module:undefined};vm.createContext(ctx);
for(const f of ['i18n','units','battle',...files]) vm.runInContext(fs.readFileSync(W+'/js/'+f+'.js','utf8').replace(/^const |^let /gm,'var '),ctx,{filename:f});
const only=process.argv[4];
for(const cp of ctx.CAMPAIGNS) for(const b of cp.battles){
  if(only&&b.id!==only) continue;
  for(const mode of ['ai','idle']){
  let res=[];
  for(let run=0;run<4;run++){
    const spec=Object.assign({},b,{era:+b.date.slice(0,4)});
    ctx.startBattle(spec,{diff:1,train:0,supply:0,reserve:[]}); const B=ctx.B; B.headless=true;
    let tt=0;
    while(!B.over&&B.t<900){ ctx.step(.1); tt+=.1; if(B.t<(+process.env.WAIT||0)) continue;
      if(mode==='ai'&&tt>=2){tt=0; for(const u of B.units){ if(!ctx.alive(u)||u.side!=='P'||u.rout) continue;
        const o=B.obj; let t=null,bd=1e9; for(const e of B.units){ if(!ctx.alive(e)||e.side!=='E'||!e.vis) continue; const d=Math.hypot(e.x-u.x,e.y-u.y); if(d<bd){bd=d;t=e;} }
        if(o.type==='escape'){ const p={w:[0,u.y],e:[B.map.W,u.y],n:[u.x,0],s:[u.x,B.map.H]}[o.edge]; if(u.order!=='move') ctx.orderMove(u,p[0],p[1]); }
        else if((o.type==='capture'||o.type==='hold')&&o.x!=null&&(!t||bd>6)){ if(Math.hypot(u.x-o.x,u.y-o.y)>o.r*.6) ctx.orderMove(u,o.x+(Math.random()-.5)*o.r,o.y+(Math.random()-.5)*o.r); }
        else if(t){ const shock=['melee','cav','cmd'].includes(u.d.cls); if(u.d.cls==='cmd'){} else if(!shock || t.mor<45 || bd<4 || B.t>150){ if(u.tgt!==t.id) ctx.orderAttack(u,t,false);} }
        else { const g=o.x!=null?[o.x,o.y]:[B.map.W*.75,B.map.H/2]; if(u.order==='idle') ctx.orderMove(u,g[0],g[1]); }
      }}
    }
    res.push((B.over?(B.over.win?'W':'L'):'T')+Math.round(B.t)+' P'+(B.over?B.over.lossP+'/'+B.over.startMen:'')+' E'+Math.round(B.lostE));
  }
  console.log(cp.id,b.id,mode.padEnd(4),res.join(' | '));
  }
}
