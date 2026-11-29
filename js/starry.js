/* Kiwify — Starry Night: langit berputar ala lukisan, bergerak & bereaksi pada kursor */
(function(){
  'use strict';
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const small=innerWidth<700;
  const bg=document.createElement('canvas'),fg=document.createElement('canvas');
  bg.id='sky-flow';fg.id='sky-stars';
  [bg,fg].forEach(c=>{c.setAttribute('aria-hidden','true');document.body.prepend(c)});
  const bx=bg.getContext('2d'),fx=fg.getContext('2d');
  const BASE='#050b24',FADE='rgba(5,11,36,0.05)';
  const PAL=['#16318a','#22449f','#2f5bc0','#4a7fd8','#7aa5e8','#aecaf4','#f1d97c'];
  const VORT=[{x:.50,y:.36,r:.20,d:1,s:1.7},{x:.74,y:.30,r:.14,d:-1,s:1.4},{x:.28,y:.24,r:.13,d:1,s:1.3},{x:.60,y:.62,r:.16,d:-1,s:1.0},{x:.12,y:.52,r:.12,d:1,s:1.0}];
  const STARS=[[.18,.14,15],[.34,.10,12],[.45,.20,17],[.58,.09,13],[.66,.24,15],[.78,.12,12],[.90,.30,14],[.26,.34,11],[.52,.42,13],[.72,.44,11],[.08,.28,10]];
  const TW=Array.from({length:small?40:90},()=>[Math.random(),Math.random()*.7,Math.random()*6.28,Math.random()*1.6+.4]);
  const WIN=Array.from({length:22},(_,i)=>[.28+Math.random()*.62,.935+Math.random()*.05,Math.random()*6.28]);
  let W,H,bw,bh,P=[],t=0,last=0,mouse={x:0,y:0,t:-1e9},moon;
  const rnd=Math.random;

  function makeMoon(){
    const c=document.createElement('canvas');c.width=c.height=170;const x=c.getContext('2d');
    const g=x.createRadialGradient(70,85,6,85,85,50);g.addColorStop(0,'#fffbe0');g.addColorStop(1,'#ffd75e');
    x.fillStyle=g;x.beginPath();x.arc(85,85,46,0,6.283);x.fill();
    x.globalCompositeOperation='destination-out';x.beginPath();x.arc(106,72,42,0,6.283);x.fill();
    moon=c;
  }
  function spawn(p){p.x=rnd()*bw;p.y=rnd()*bh;p.l=60+rnd()*140;p.w=.9+rnd()*1.6;return p}
  function size(){
    W=innerWidth;H=innerHeight;const S=small?.4:.5;
    bw=bg.width=Math.ceil(W*S);bh=bg.height=Math.ceil(H*S);fg.width=W;fg.height=H;
    bx.fillStyle=BASE;bx.fillRect(0,0,bw,bh);
    const n=small?320:Math.min(900,Math.round(bw*bh/420));
    P=Array.from({length:n},()=>spawn({}));
    for(let i=0;i<(reduce?260:90);i++)flow(1/60,true);
    if(reduce)stars();
  }
  function field(nx,ny,p){
    const asp=H/W;let vx=.38*(1+.6*Math.sin(ny*9+t*.45)),vy=.3*Math.sin(nx*7+t*.35+ny*3);
    for(const v of VORT){
      const cx=v.x+Math.sin(t*.07+v.r*30)*.015,cy=v.y+Math.cos(t*.06+v.r*20)*.015;
      const dx=nx-cx,dy=(ny-cy)*asp,d2=dx*dx+dy*dy,w=Math.exp(-d2/(v.r*v.r)),inv=1/Math.sqrt(d2+.002);
      vx+=-dy*inv*v.d*w*v.s;vy+=dx*inv*v.d*w*v.s/asp*1;
    }
    if(t*1000-mouse.t<2500){
      const dx=nx-mouse.x/W,dy=(ny-mouse.y/H)*asp,d2=dx*dx+dy*dy,w=Math.exp(-d2/.012),inv=1/Math.sqrt(d2+.002);
      vx+=-dy*inv*w*2.2;vy+=dx*inv*w*2.2/asp;
    }
    p.m=Math.min(1,Math.hypot(vx,vy)/2.2);return [vx,vy];
  }
  function flow(dt,quiet){
    bx.fillStyle=FADE;bx.fillRect(0,0,bw,bh);
    const buckets=PAL.map(()=>[]);
    for(const p of P){
      const [vx,vy]=field(p.x/bw,p.y/bh,p);const sp=2.2*dt*60;
      const nx=p.x+vx*sp,ny=p.y+vy*sp;
      let ci=Math.min(PAL.length-2,Math.floor(p.m*(PAL.length-1)*.95+rnd()*1.2));
      if(rnd()<.012)ci=PAL.length-1;
      buckets[ci].push(p.x,p.y,nx,ny,p.w);
      p.x=nx;p.y=ny;
      if(--p.l<=0||nx<0||nx>bw||ny<0||ny>bh)spawn(p);
    }
    bx.lineCap='round';
    buckets.forEach((b,i)=>{
      if(!b.length)return;bx.strokeStyle=PAL[i];bx.globalAlpha=i===PAL.length-1?.9:.55;
      for(let k=0;k<b.length;k+=5){bx.lineWidth=b[k+4]*(small?.8:1);bx.beginPath();bx.moveTo(b[k],b[k+1]);bx.lineTo(b[k+2],b[k+3]);bx.stroke()}
    });
    bx.globalAlpha=1;
  }
  function star(x,y,r,ph){
    const pulse=1+.12*Math.sin(t*1.6+ph),R=r*pulse;
    const g=fx.createRadialGradient(x,y,0,x,y,R*4.2);
    g.addColorStop(0,'rgba(255,248,200,.95)');g.addColorStop(.18,'rgba(255,222,110,.55)');g.addColorStop(.5,'rgba(120,160,255,.16)');g.addColorStop(1,'rgba(40,70,180,0)');
    fx.fillStyle=g;fx.beginPath();fx.arc(x,y,R*4.2,0,6.283);fx.fill();
    for(let i=0;i<3;i++){
      fx.strokeStyle=i===1?'rgba(150,185,255,.5)':'rgba(255,226,130,.5)';fx.lineWidth=1.6-i*.3;
      fx.setLineDash([R*(.9+i*.3),R*(.5+i*.2)]);fx.lineDashOffset=-t*(18+i*9)*(i%2?-1:1);
      fx.beginPath();fx.arc(x,y,R*(1.5+i*.75),0,6.283);fx.stroke();
    }
    fx.setLineDash([]);fx.fillStyle='#fffbe6';fx.beginPath();fx.arc(x,y,R*.42,0,6.283);fx.fill();
  }
  function stars(){
    fx.clearRect(0,0,W,H);
    TW.forEach(([x,y,ph,s])=>{const a=.25+.55*Math.max(0,Math.sin(t*s+ph));fx.fillStyle=`rgba(255,240,190,${a})`;fx.fillRect(x*W,y*H,1.6,1.6)});
    // bulan sabit
    const mx=W*.88,my=H*.17,ms=Math.min(W,H)/620+.3;
    const mg=fx.createRadialGradient(mx,my,10,mx,my,150*ms);mg.addColorStop(0,'rgba(255,225,130,.42)');mg.addColorStop(1,'rgba(255,225,130,0)');
    fx.fillStyle=mg;fx.beginPath();fx.arc(mx,my,150*ms,0,6.283);fx.fill();
    fx.drawImage(moon,mx-85*ms,my-85*ms,170*ms,170*ms);
    STARS.forEach(([x,y,r],i)=>star(x*W,y*H*.95,r*(small?.6:.9),i*1.7));
    // perbukitan & desa
    const hy=H*.93;fx.fillStyle='rgba(3,6,20,.93)';fx.beginPath();fx.moveTo(0,H);fx.lineTo(0,hy);
    for(let x=0;x<=W;x+=40)fx.lineTo(x,hy+Math.sin(x*.012)*10+Math.sin(x*.031)*5);
    fx.lineTo(W,H);fx.fill();
    WIN.forEach(([x,y,ph])=>{const a=.35+.6*Math.max(0,Math.sin(t*.8+ph*3));fx.fillStyle=`rgba(255,210,90,${a})`;fx.fillRect(x*W,y*H,3,4)});
    // pohon cemara
    const cx=W*.1,base=H*1.01,h=H*(small?.38:.55),w=Math.min(70,W*.07),sw=Math.sin(t*.7)*5;
    fx.fillStyle='#02040f';fx.beginPath();fx.moveTo(cx-w*.5,base);
    fx.bezierCurveTo(cx-w*1.1,base-h*.35,cx-w*.2+sw*.3,base-h*.6,cx+sw*.6,base-h*.86);
    fx.bezierCurveTo(cx+w*.1+sw,base-h*.98,cx+sw,base-h*1.03,cx+w*.15+sw,base-h);
    fx.bezierCurveTo(cx+w*.9+sw*.5,base-h*.7,cx+w*1.2,base-h*.3,cx+w*.55,base);fx.fill();
  }
  function loop(ts){
    requestAnimationFrame(loop);
    if(document.hidden)return;
    const dt=Math.min(.05,(ts-last)/1000||.016);last=ts;t+=dt;
    flow(dt);stars();
  }
  addEventListener('pointermove',e=>{mouse.x=e.clientX;mouse.y=e.clientY;mouse.t=t*1000},{passive:true});
  let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(size,200)});
  function watchHome(){
    const v=document.getElementById('view');
    const upd=()=>document.body.classList.toggle('on-home',!!(v&&v.querySelector('.greet')));
    upd();if(v)new MutationObserver(upd).observe(v,{childList:true});
  }
  makeMoon();size();watchHome();
  if(!reduce)requestAnimationFrame(loop);
})();
