/* mofusand — peliharaan virtual (ala Pou) */
(function(){
const KEY='kiwify.pet.v1';
const STG=[['Bayi',0],['Anak',30],['Remaja',120],['Dewasa',300],['Raja Laut',600]];
const SCALE=[.5,.62,.75,.88,1];
const FOODS=[['🥛','Susu',0,15,0],['🍎','Apel',5,25,0],['🧁','Kue',12,40,12]];
const STATS=[['hun','🍽️','Kenyang'],['hap','😊','Senang'],['ene','⚡','Energi'],['cln','🫧','Bersih']];
const cl=v=>Math.max(0,Math.min(100,v));
const fresh=()=>({name:'mofusand',xp:0,coins:20,hun:80,hap:80,ene:80,cln:80,sleep:false,t:Date.now()});
let SV=0,S=fresh(),root=null,tm=null,panel='',game=null,sayT=null,lastKey='';
function load(){try{const d=Object.assign(fresh(),JSON.parse(localStorage.getItem(KEY)||'{}'));if(d.name==='Cinna')d.name='mofusand';return d}catch(e){return fresh()}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const stage=()=>{let i=0;STG.forEach((s,k)=>{if(S.xp>=s[1])i=k});return i};
function step(){
  let m=(Date.now()-S.t)/60000;S.t=Date.now();if(m>480)m=480;
  const sl=S.sleep;
  S.hun=cl(S.hun-m*(sl?.4:1.2));S.cln=cl(S.cln-m*.7);
  S.ene=cl(S.ene+(sl?4:-.5)*m);
  S.hap=cl(S.hap-m*(S.hun<20||S.cln<20?1.2:.5));
  if(sl&&S.ene>=100)S.sleep=false;
  if(Date.now()-SV>5000){SV=Date.now();save()}
}
function mood(){
  if(S.sleep)return'sleep';
  if(S.hun<25)return'hungry';
  const a=(S.hun+S.hap+S.ene+S.cln)/4;
  return a<35?'sad':a<62?'meh':'happy';
}
const IMG=new Image();IMG.src='icons/pet.png';
const A={x:.5,tx:.5,y:0,vy:0,sq:0,sv:0,wob:0,wv:0,t:0,next:0,hop:0,ts:0,box:null,seat:0,hot:{},tv:false,sr:null};
let raf=0;
A.jump=v=>{if(A.y>1)return;A.vy=v;A.sq=-.12;A.wv+=(Math.random()-.5)*4};
function physics(dt,md){
  const sl=md==='sleep';
  if(A.y>0||A.vy>0){A.vy-=1900*dt;A.y+=A.vy*dt;if(A.y<=0){const im=-A.vy;A.y=0;A.vy=0;A.sv+=Math.min(3,im/380);A.wv+=(Math.random()-.5)*3}}
  A.sv+=(-170*A.sq-9*A.sv)*dt;A.sq+=A.sv*dt;
  A.wv+=(-55*A.wob-4.5*A.wv)*dt;A.wob+=A.wv*dt;
  if(sl){A.tx=A.x;A.mv=false;return}
  if(A.t>A.next){A.tx=.22+Math.random()*.56;A.next=A.t+4+Math.random()*6}
  const d=A.tx-A.x;A.mv=Math.abs(d)>.008;
  if(A.mv&&md!=='hungry'||A.mv&&Math.random()<.5){
    A.x+=Math.sign(d)*(md==='sad'?.06:.11)*dt;
    if(A.y===0&&A.t>A.hop){A.jump(md==='sad'?150:230);A.hop=A.t+(md==='sad'?.8:.5)}
  }else if(md==='happy'&&A.y===0&&A.seat<.3&&Math.random()<.1*dt*10/10)A.jump(330);
  A.lean=A.mv?Math.sign(d)*9:0;
}
function hit(e){const r=$('#pb').getBoundingClientRect(),b=A.box;if(!b)return true;const x=e.clientX-r.left,y=e.clientY-r.top;return x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h}
A.p=[];A.sc=null;A.bed=0;A.bl=0;A.nb=3;A.zn=0;
const sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
const rnd=Math.random;
function spawn(n,o){for(let i=0;i<n;i++)A.p.push(Object.assign({vx:0,vy:0,g:0,l:1,m:1,r:3,c:'#fff',k:'c'},typeof o==='function'?o():o))}
function scene(k){if(A.sc)return;A.sc={k,t:0,b:0,sh:0,dur:{apple:3.4,cake:3.4,drink:4.6,bath:4.9}[k],foam:Array.from({length:30},()=>({u:.1+rnd()*.8,v:.15+rnd()*.8,r:6+rnd()*10}))}}
const PC={};
function prop(k,b){
  const key=k+b;if(PC[key])return PC[key];
  const c=document.createElement('canvas');c.width=c.height=120;const g=c.getContext('2d');
  if(k==='apple'){
    g.fillStyle='#e0303c';g.beginPath();g.arc(60,68,40,0,7);g.fill();
    g.fillStyle='#c82330';g.beginPath();g.arc(74,76,30,0,7);g.fill();
    g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.ellipse(44,52,8,13,.6,0,7);g.fill();
    g.strokeStyle='#5a3a1c';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(60,30);g.quadraticCurveTo(60,18,66,10);g.stroke();
    g.fillStyle='#4caf50';g.beginPath();g.ellipse(76,16,13,6,-.4,0,7);g.fill();
  }else{
    g.fillStyle='#f48fb1';g.beginPath();g.moveTo(24,62);g.lineTo(96,62);g.lineTo(86,110);g.lineTo(34,110);g.fill();
    g.fillStyle='#ec6a99';[40,56,72].forEach(x=>g.fillRect(x,64,5,44));
    g.fillStyle='#fff3e0';[[60,50,31],[60,36,23],[60,24,14]].forEach(q=>{g.beginPath();g.arc(q[0],q[1],q[2],0,7);g.fill()});
    g.fillStyle='#e0243a';g.beginPath();g.arc(60,10,7,0,7);g.fill();
  }
  g.globalCompositeOperation='destination-out';
  [[98,48,26],[100,82,26],[60,26,28]].slice(0,b).forEach(q=>{g.beginPath();g.arc(q[0],q[1],q[2],0,7);g.fill()});
  return PC[key]=c;
}
function drawScene(g,dt,px,top,Hh,dw,offAt){
  const s=A.sc;if(!s)return;s.t+=dt;const t=s.t;
  const P=(u,v)=>[px-dw/2+u*dw+offAt(v),top+v*Hh],hold=P(.66,.47),mo=P(.62,.4);
  if(s.k==='apple'||s.k==='cake'){
    const bt=[1,1.8,2.6];
    if(s.b<3&&t>=bt[s.b]){s.b++;A.sv+=2;A.wv+=2;spawn(7,()=>({x:mo[0],y:mo[1],vx:(rnd()-.5)*140,vy:-60-rnd()*90,g:520,l:.7,m:.7,r:3,c:s.k==='apple'?'#e0303c':'#f8bbd0'}))}
    if(t<bt[2]+.25){
      const e=t<1?sm((t-.3)/.7):.65+.35*Math.cos((t-1)*Math.PI*2/.8),z=Hh*.26*sm(t/.3);
      g.drawImage(prop(s.k,s.b),hold[0]+(mo[0]-hold[0])*e-z/2,hold[1]+(mo[1]-hold[1])*e-z/2,z,z);
    }
  }else if(s.k==='drink'){
    if(t<3.2){
      const e=sm((t-.2)/.9),rot=-.75*sm((t-.9)/.4)+Math.sin(t*5)*.03*sm(t-1.3),lv=1-.88*sm((t-1.1)/1.8),k=Hh/230*sm(t/.3);
      g.save();g.translate(hold[0]+(mo[0]+20-hold[0])*e,hold[1]+(mo[1]+14-hold[1])*e);g.scale(k,k);g.rotate(rot);
      const gp=()=>{g.beginPath();g.moveTo(-26,-35);g.lineTo(26,-35);g.lineTo(20,35);g.lineTo(-20,35);g.closePath()};
      gp();g.fillStyle='rgba(255,255,255,.3)';g.fill();
      g.save();gp();g.clip();g.rotate(-rot);g.fillStyle='#fffdf8';g.fillRect(-80,35-70*lv,160,200);g.restore();
      gp();g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=3;g.stroke();g.restore();
      if(Math.sin(t*5)>.9&&t>1.2)spawn(1,{k:'b',x:mo[0]+10,y:mo[1],vy:-40,l:.8,m:.8,r:3});
    }else{
      g.fillStyle='#fff';g.globalAlpha=Math.min(1,(4.6-t)/.8);
      [-1,1].forEach(d=>{g.beginPath();g.ellipse(mo[0]+d*dw*.03,mo[1]+Hh*.018,dw*.03,Hh*.012,d*.3,0,7);g.fill()});g.globalAlpha=1;
    }
  }else if(s.k==='bath'){
    g.fillStyle='#b0bec5';g.fillRect(px-4,0,8,14);g.beginPath();g.ellipse(px,22,30,10,0,0,7);g.fill();
    if(t<3.8)spawn(3,()=>({k:'d',x:px+(rnd()-.5)*50,y:30,vy:520+rnd()*120,l:.5,m:.5}));
    const f=t<2?sm(t/1.8):1-sm((t-2.2)/1.6),n=Math.round(f*s.foam.length);
    s.foam.slice(0,n).forEach(o=>{g.fillStyle='#fff';g.strokeStyle='#cfe9ff';g.lineWidth=1.5;g.beginPath();g.arc(px-dw/2+o.u*dw+offAt(o.v),top+o.v*Hh,o.r*Hh/300,0,7);g.fill();g.stroke()});
    if(t<3.6&&rnd()<.35){const o=s.foam[(rnd()*30)|0];spawn(1,{k:'b',x:px-dw/2+o.u*dw,y:top+o.v*Hh,vx:(rnd()-.5)*30,vy:-50,l:1.4,m:1.4,r:3+rnd()*5})}
    if(t>.3&&t<2.2&&rnd()<.12)A.wv+=(rnd()<.5?-1:1)*6;
    if(t>=3.8&&!s.sh){s.sh=1;shake();spawn(10,()=>{const a=rnd()*6.28;return{k:'s',c:'#fff7a8',x:px,y:top+Hh*.5,vx:Math.cos(a)*120,vy:Math.sin(a)*120,l:1,m:1,r:16}})}
  }
  if(t>=s.dur){A.sc=null;A.jump(380);spawn(8,()=>({k:'h',c:'#ff6b8a',x:px+(rnd()-.5)*dw*.6,y:top+Hh*.2,vx:(rnd()-.5)*40,vy:-70-rnd()*40,l:1.4,m:1.4,r:20}))}
}
function drawP(g,dt){
  A.p=A.p.filter(p=>(p.l-=dt)>0);
  A.p.forEach(p=>{p.vy+=p.g*dt;p.x+=p.vx*dt+(p.k==='z'?Math.sin(p.l*3)*.4:0);p.y+=p.vy*dt;g.globalAlpha=Math.min(1,p.l/p.m*1.6);
    if(p.k==='c'){g.fillStyle=p.c;g.fillRect(p.x,p.y,p.r,p.r)}
    else if(p.k==='d'){g.strokeStyle='#8fd0ff';g.lineWidth=2;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x,p.y+9);g.stroke()}
    else if(p.k==='b'){g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=1.5;g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.stroke()}
    else{g.fillStyle=p.c;g.font='bold '+p.r+'px sans-serif';g.textAlign='center';g.fillText(p.k==='z'?'Z':p.k==='h'?'♥':'✦',p.x,p.y)}});
  g.globalAlpha=1;
}
function rr(g,x,y,w,h,r){r=Math.min(r,w/2,h/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
const fl=(g,c)=>{g.fillStyle=c;g.fill()};
function layout(w,h){const hz=h*.58;return{w,h,hz,b:hz+h*.1,sx:.37,sofa:{x:w*.2,w:w*.34,h:h*.36,sh:h*.144},tv:{x:w*.62,w:w*.3,cab:h*.15},sc:{x:w*.01,w:w*.2,h:h*.3}}}
function frontSofa(g,L){
  const o=L.sofa,b=L.b;
  rr(g,o.x+o.w*.09,b-o.sh,o.w*.82,o.sh-6,8);fl(g,'#f08e8e');
  g.strokeStyle='rgba(120,40,40,.25)';g.lineWidth=2;g.beginPath();g.moveTo(o.x+o.w/2,b-o.sh+4);g.lineTo(o.x+o.w/2,b-10);g.stroke();
  g.fillStyle='#d95f5f';rr(g,o.x,b-o.h*.62,o.w*.12,o.h*.62,10);g.fill();rr(g,o.x+o.w*.88,b-o.h*.62,o.w*.12,o.h*.62,10);g.fill();
  g.fillStyle='#8d5a2b';[.1,.86].forEach(f=>g.fillRect(o.x+o.w*f,b-6,8,8));
}
function roomStatic(g,L,sl){
  const w=L.w,h=L.h,hz=L.hz,b=L.b,o=L.sofa,tv=L.tv,sy=b-o.h;
  let gr=g.createLinearGradient(0,0,0,hz);gr.addColorStop(0,'#ffe9d2');gr.addColorStop(1,'#ffd5b0');g.fillStyle=gr;g.fillRect(0,0,w,hz+4);
  g.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<7;i++)for(let j=0;j<4;j++){g.beginPath();g.arc(w*(i+(j%2?.5:0)+.3)/7,hz*(j+.5)/4,3,0,7);g.fill()}
  g.fillStyle='#e0a96b';g.fillRect(0,hz,w,h-hz);g.strokeStyle='rgba(150,90,40,.25)';g.lineWidth=1.5;
  for(let i=1;i<5;i++){g.beginPath();g.moveTo(0,hz+(h-hz)*i/5);g.lineTo(w,hz+(h-hz)*i/5);g.stroke()}
  g.fillStyle='#fff3e3';g.fillRect(0,hz-4,w,9);
  g.fillStyle='#f6b6c1';g.beginPath();g.ellipse(w*.5,h*.86,w*.3,h*.075,0,0,7);g.fill();
  g.fillStyle='#fff0f3';g.beginPath();g.ellipse(w*.5,h*.86,w*.22,h*.05,0,0,7);g.fill();
  const wx=w*.05,wy=h*.08,ww=w*.15,wh=h*.3;
  rr(g,wx,wy,ww,wh,6);fl(g,'#fff6e8');
  g.fillStyle=sl?'#2b3a67':'#a9defa';g.fillRect(wx+5,wy+5,ww-10,wh-10);
  g.fillStyle=sl?'#fff7c2':'#fff';g.beginPath();
  if(sl)g.arc(wx+ww*.65,wy+wh*.3,8,0,7);else{g.arc(wx+ww*.35,wy+wh*.35,9,0,7);g.arc(wx+ww*.5,wy+wh*.33,12,0,7);g.arc(wx+ww*.65,wy+wh*.37,8,0,7)}
  g.fill();g.fillStyle='#fff6e8';g.fillRect(wx+ww/2-2,wy+5,4,wh-10);g.fillRect(wx+5,wy+wh/2-2,ww-10,4);
  g.fillStyle='#f9a8c0';rr(g,wx-8,wy-4,ww*.22,wh+14,8);g.fill();rr(g,wx+ww*.78+8,wy-4,ww*.22,wh+14,8);g.fill();
  [[.27,'♥','#ff6b8a'],[.38,'★','#ffc233']].forEach((f,i)=>{
    const x=w*f[0],y=h*(.1+i*.03),fw=w*.08,fh=h*.13;rr(g,x,y,fw,fh,4);fl(g,'#b9773f');
    g.fillStyle='#fff8ef';g.fillRect(x+4,y+4,fw-8,fh-8);g.fillStyle=f[2];g.font=(fw*.5)+'px sans-serif';g.textAlign='center';g.fillText(f[1],x+fw/2,y+fh*.62)});
  const lx=w*.575;
  g.strokeStyle='#8d6e63';g.lineWidth=4;g.beginPath();g.moveTo(lx,b-4);g.lineTo(lx,h*.3);g.stroke();g.fillStyle='#8d6e63';g.fillRect(lx-12,b-6,24,6);
  const gl=g.createRadialGradient(lx,h*.28,4,lx,h*.28,h*.3);gl.addColorStop(0,sl?'rgba(255,200,120,.35)':'rgba(255,220,140,.5)');gl.addColorStop(1,'rgba(255,220,140,0)');g.fillStyle=gl;g.fillRect(lx-h*.3,h*-.02,h*.6,h*.6);
  g.fillStyle='#ffcf6e';g.beginPath();g.moveTo(lx-16,h*.3);g.lineTo(lx+16,h*.3);g.lineTo(lx+10,h*.2);g.lineTo(lx-10,h*.2);g.fill();
  rr(g,o.x+o.w*.06,sy,o.w*.88,o.h*.62,12);fl(g,'#e57373');
  rr(g,o.x+o.w*.12,sy+o.h*.08,o.w*.76,o.h*.5,10);fl(g,'#ef9a9a');
  rr(g,o.x+o.w*.1,b-o.sh-6,o.w*.8,10,5);fl(g,'#f4b4b4');
  A.hot.sofa=[o.x,sy,o.w,o.h];
  const cy=b-tv.cab,tx=tv.x,tw=tv.w;
  rr(g,tx,cy,tw,tv.cab,5);fl(g,'#b9773f');g.strokeStyle='#8f5a2c';g.lineWidth=2;g.beginPath();g.moveTo(tx+tw/2,cy+3);g.lineTo(tx+tw/2,b-3);g.stroke();
  g.fillStyle='#e8b04a';[.25,.75].forEach(f=>{g.beginPath();g.arc(tx+tw*f,cy+tv.cab/2,3,0,7);g.fill()});
}
function roomDynamic(g,L,dt){
  const w=L.w,h=L.h,b=L.b,tv=L.tv,cy=b-tv.cab,tx=tv.x,tw=tv.w;
  const tw2=tw*.9,th=h*.2,tx2=tx+tw*.05,ty=cy-th-2,sx=tx2+6,sY=ty+6,sW=tw2-12,sH=th-12;
  rr(g,tx2,ty,tw2,th,8);fl(g,'#3d3a4a');
  if(A.tv){
    g.fillStyle='hsl('+((A.t*50)%360)+' 85% 72%)';g.fillRect(sx,sY,sW,sH);
    const bx=sx+sW/2+Math.sin(A.t*2.5)*sW*.3,by=sY+sH*.6-Math.abs(Math.sin(A.t*4))*sH*.25;
    g.fillStyle='#fff';g.beginPath();g.arc(bx,by,sH*.17,0,7);g.fill();g.fillStyle='#3a1c0c';g.beginPath();g.arc(bx-sH*.06,by-sH*.02,2,0,7);g.arc(bx+sH*.06,by-sH*.02,2,0,7);g.fill();
  }else{g.fillStyle='#22202b';g.fillRect(sx,sY,sW,sH);g.fillStyle='rgba(255,255,255,.1)';g.beginPath();g.moveTo(sx,sY);g.lineTo(sx+sW*.5,sY);g.lineTo(sx,sY+sH*.6);g.fill()}
  g.strokeStyle='#3d3a4a';g.lineWidth=2;g.beginPath();g.moveTo(tx2+tw2/2,ty);g.lineTo(tx2+tw2*.35,ty-12);g.moveTo(tx2+tw2/2,ty);g.lineTo(tx2+tw2*.65,ty-12);g.stroke();
  A.hot.tv=[tx2,ty-12,tw2,th+tv.cab+12];
  const sc=L.sc,r=h*.045,q=A.sr;let x=sc.x;
  if(q){q.t+=dt;if(q.t<2)x=sc.x+sm(q.t/2)*(w+40-sc.x);else if(q.t<3.4)x=-sc.w-20+(sc.x+sc.w+20)*sm((q.t-2)/1.4);else A.sr=null}
  const by2=h-8-(q?Math.abs(Math.sin(A.t*16))*1.5:0),x2=x+sc.w,ang=x*.08;
  g.fillStyle='#7fd1c7';rr(g,x+r,by2-2*r-2,sc.w-2*r,7,3);g.fill();
  g.lineCap='round';g.strokeStyle='#cfd8dc';g.lineWidth=4;g.beginPath();g.moveTo(x2-r,by2-r);g.lineTo(x2-r-4,by2-sc.h);g.stroke();
  g.strokeStyle='#ff8fa3';g.lineWidth=5;g.beginPath();g.moveTo(x2-r-14,by2-sc.h);g.lineTo(x2-r+6,by2-sc.h);g.stroke();
  [x+r,x2-r].forEach(cx=>{g.fillStyle='#4a4a55';g.beginPath();g.arc(cx,by2-r,r,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();
    for(let i=0;i<3;i++){const a=ang+i*Math.PI/3;g.moveTo(cx+Math.cos(a)*r*.7,by2-r+Math.sin(a)*r*.7);g.lineTo(cx-Math.cos(a)*r*.7,by2-r-Math.sin(a)*r*.7)}g.stroke()});
  A.hot.sc=[x,by2-sc.h-6,sc.w,sc.h+6+r];
  if(A.seat<=.5)frontSofa(g,L);
}
let RC=null,RK='';
function drawRoom(g,L,dt,sl,dpr){
  const k=[L.w,L.h,sl,dpr].join();
  if(k!==RK||!RC){RC=document.createElement('canvas');RC.width=Math.round(L.w*dpr);RC.height=Math.round(L.h*dpr);const c=RC.getContext('2d');c.scale(dpr,dpr);roomStatic(c,L,sl);RK=k}
  g.drawImage(RC,0,0,L.w,L.h);roomDynamic(g,L,dt);
}
function furn(e){
  const r=$('#pb').getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,H=A.hot;
  const inn=a=>a&&x>=a[0]&&x<=a[0]+a[2]&&y>=a[1]&&y<=a[1]+a[3];
  if(inn(H.tv)){if(S.sleep)return say('Ssst… lagi tidur 😴');A.tv=!A.tv;say(A.tv?'Acara kartun! 📺':'TV dimatikan');if(A.tv){A.tx=A.L.sx;A.next=A.t+9}}
  else if(inn(H.sc)){if(!A.sr){A.sr={t:0};say('Brum brum! 🛴')}}
  else if(inn(H.sofa)&&!S.sleep){A.tx=A.L.sx;A.next=A.t+9;say('Sofa empuk 🛋️')}
}
function frame(ts){
  const cv=root&&document.body.contains(root)?$('#pb'):null;
  if(!cv){raf=0;return}
  raf=requestAnimationFrame(frame);
  if(!IMG.naturalWidth)return;
  const dt=Math.min(.05,(ts-(A.ts||ts))/1000);A.ts=ts;A.t+=dt;
  const md=mood(),st=stage(),sl=md==='sleep',dpr=Math.min(2,window.devicePixelRatio||1),cw=cv.clientWidth,ch=cv.clientHeight;
  if(!cw||!ch)return;
  if(cv.width!==Math.round(cw*dpr)){cv.width=Math.round(cw*dpr);cv.height=Math.round(ch*dpr)}
  const g=cv.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,cw,ch);
  physics(dt,md);A.bed+=((sl?1:0)-A.bed)*Math.min(1,dt*2.2);
  const L=layout(cw,ch);A.L=L;A.seat+=(((Math.abs(A.x-L.sx)<.05&&!A.mv&&A.y===0)?1:0)-A.seat)*Math.min(1,dt*3);
  const H=ch*.55*SCALE[st],W=H*IMG.naturalWidth/IMG.naturalHeight,floor=(ch-14)+(L.b-L.sofa.sh*.55-(ch-14))*A.seat,px=cw*A.x;
  if(A.tv){if(sl)A.tv=false;else S.hap=cl(S.hap+dt*.8)}
  const br=Math.sin(A.t*(sl?1:2.3))*(sl?.022:.013),slump=(md==='sad'?.05:0)+A.bed*.04;
  const sY=1-A.sq+br-slump,sX=1+A.sq*.6-br*.5+slump*.5,Hh=H*sY,dw=W*sX,top=floor-A.y-Hh;
  const amp={happy:6,meh:3.5,sad:1.8,hungry:2.5,sleep:0}[md],base=sl?7:A.lean||0,tr=md==='hungry'?Math.sin(A.t*45)*1.1:0;
  const offAt=h=>Math.pow(1-h,1.4)*(Math.sin(A.t*1.1-(1-h)*1.1)*amp+A.wob*16+base)+tr;
  drawRoom(g,L,dt,sl,dpr);const sh=1-Math.min(.5,A.y/320);
  g.fillStyle='rgba(0,0,0,.26)';g.beginPath();g.ellipse(px,floor+3,W*.34*sh,7*sh,0,0,7);g.fill();
  const N=60,nw=IMG.naturalWidth,nh=IMG.naturalHeight,sp=nh/N;
  for(let i=0;i<N;i++){const sy=i*sp;g.drawImage(IMG,0,sy,nw,Math.min(sp+1,nh-sy),px-dw/2+offAt((i+.5)/N),top+i*Hh/N,dw,Hh/N+.8)}
  if(A.t>A.nb){A.bl=.2;A.nb=A.t+2.5+rnd()*3.5}
  const cz=Math.max(sl?1:0,A.bl>0?Math.sin(Math.PI*(1-A.bl/.2)):0);A.bl-=dt;
  if(cz>.04)[[.48,.333],[.69,.32]].forEach(e=>{
    const x=px-dw/2+e[0]*dw+offAt(e[1]),y=top+e[1]*Hh,rx=dw*.07,ry=Hh*.052;
    g.fillStyle='#f0d9b8';g.beginPath();g.ellipse(x,y,rx,ry*cz,0,0,7);g.fill();
    if(cz>.85){g.strokeStyle='#4a2d1c';g.lineWidth=Math.max(1.5,dw*.009);g.lineCap='round';g.beginPath();g.arc(x,y-ry*.25,rx*.75,.15*Math.PI,.85*Math.PI);g.stroke()}
  });
  if(A.seat>.5)frontSofa(g,L);
  if(A.bed>.01){
    const e=sm(A.bed),by=floor+14+(top+Hh*.5-floor-14)*e,x0=px-dw*.6;
    g.beginPath();g.moveTo(x0,floor+12);g.lineTo(x0,by+6);
    for(let i=0;i<6;i++)g.quadraticCurveTo(x0+dw*1.2*(i+.5)/6,by-8,x0+dw*1.2*(i+1)/6,by+6);
    g.lineTo(px+dw*.6,floor+12);g.closePath();
    const gr=g.createLinearGradient(0,by,0,floor);gr.addColorStop(0,'#8b9bf0');gr.addColorStop(1,'#5566c4');g.fillStyle=gr;g.fill();
    g.fillStyle='rgba(255,255,255,.25)';for(let i=0;i<10;i++){g.beginPath();g.arc(x0+dw*.15+dw*.225*(i%5)+(i>4?dw*.1:0),by+24+(i>4?28:0),4,0,7);g.fill()}
  }
  if(sl&&A.t>A.zn){A.zn=A.t+1.1;spawn(1,{k:'z',c:'#fff',x:px+dw*.28,y:top+Hh*.18,vx:12,vy:-26,l:2.4,m:2.4,r:16+rnd()*8})}
  drawScene(g,dt,px,top,Hh,dw,offAt);drawP(g,dt);
  A.box={x:px-dw/2,y:top,w:dw,h:Hh};
}
function shake(){for(let k=0;k<6;k++)setTimeout(()=>{A.wv+=(k%2?-1:1)*9},k*120)}
const $=s=>root&&root.querySelector(s);
function say(t){const e=$('#psay');if(!e)return;e.textContent=t;e.classList.add('on');clearTimeout(sayT);sayT=setTimeout(()=>e.classList.remove('on'),2200)}
function bump(){A.jump(380)}
function gain(x){const b=stage();S.xp+=x;if(stage()>b){say('Naik tingkat jadi '+STG[stage()][0]+'! 🎉');bump()}}
function render(){
  root.innerHTML=`<div class="pet"><div class="pet-top"><button class="pet-name" id="pn" title="Ganti nama"></button><span class="pet-stg" id="ps"></span><span class="pet-coin" id="pc"></span></div>
  <div class="pet-xp"><i id="px"></i></div>
  <div class="pet-room" id="pr"><div class="pet-say" id="psay"></div><canvas class="pet-body" id="pb" aria-label="Elus peliharaan"></canvas><div class="pet-zz">Zzz</div></div>
  <div class="pet-stats">${STATS.map(s=>`<div class="pst"><span>${s[1]} ${s[2]}</span><b><i id="b-${s[0]}"></i></b></div>`).join('')}</div>
  <div class="pet-acts"><button data-a="feed">🍽️<small>Makan</small></button><button data-a="play">🎮<small>Main</small></button><button data-a="bath">🫧<small>Mandi</small></button><button data-a="sleep" id="a-sleep">🌙<small>Tidur</small></button></div>
  <div class="pet-panel" id="pp"></div></div>`;
  root.onclick=e=>{
    const a=e.target.closest('[data-a]'),f=e.target.closest('[data-f]');
    if(e.target.closest('#pn')){const n=prompt('Nama peliharaan:',S.name);if(n&&n.trim()){S.name=n.trim().slice(0,14);save();update()}return}
    if(e.target.closest('#pb')){if(!hit(e))return furn(e);if(S.sleep)return say('Ssst… lagi tidur 😴');S.hap=cl(S.hap+3);gain(.5);save();bump();say('Hehe, geli! 💕');update();return}
    if(f){eat(+f.dataset.f);return}
    if(!a)return;act(a.dataset.a);
  };
}
function act(k){
  if(k==='sleep'){S.sleep=!S.sleep;panel='';endGame();save();say(S.sleep?'Selamat tidur…':'Selamat pagi! ☀️');return update()}
  if(S.sleep)return say('Ssst… lagi tidur 😴');
  if(k==='feed'){panel=panel==='feed'?'':'feed';endGame()}
  if(k==='play'){panel='game';startGame()}
  if(k==='bath'){if(A.sc)return say('Tunggu sebentar ya…');S.cln=cl(S.cln+35);S.hap=cl(S.hap-2);gain(4);scene('bath');panel='';endGame();save();say('Bersih dan wangi! 🫧')}
  update();
}
function eat(i){
  const f=FOODS[i];if(A.sc)return say('Tunggu sebentar ya…');
  if(S.coins<f[2])return say('Koin kurang 🪙');
  if(S.hun>=98)return say('Sudah kenyang 😋');
  S.coins-=f[2];S.hun=cl(S.hun+f[3]);S.hap=cl(S.hap+f[4]);gain(5);save();scene(['drink','apple','cake'][i]);panel='';say(i?'Nyam nyam! '+f[0]:'Glek glek! '+f[0]);update();
}
function endGame(){if(game){clearInterval(game.t1);clearInterval(game.t2);game=null}}
function startGame(){
  endGame();game={score:0,left:15};
  setTimeout(()=>{
    const area=$('#pga');if(!area||!game)return;
    game.t2=setInterval(()=>{
      const bad=Math.random()<.25,b=document.createElement('button');
      b.className='pg-it';b.textContent=bad?'🌶️':'🍬';b.style.left=(Math.random()*80+4)+'%';
      b.onclick=()=>{if(!game)return;game.score=Math.max(0,game.score+(bad?-2:1));$('#pgs').textContent=game.score;b.remove()};
      b.addEventListener('animationend',()=>b.remove());area.appendChild(b);
    },520);
    game.t1=setInterval(()=>{
      if(!game)return;game.left--;$('#pgt').textContent=game.left;
      if(game.left<=0){const sc=game.score;endGame();panel='';S.coins+=sc;S.hap=cl(S.hap+12);S.ene=cl(S.ene-15);S.hun=cl(S.hun-6);gain(8+sc/2);save();say('Seru! +'+sc+' 🪙');update()}
    },1000);
  },30);
}
function update(){
  if(!root||!$('#pn'))return;
  const st=stage(),md=mood(),k=st+md;
  $('#pn').textContent=S.name;$('#ps').textContent=STG[st][0];$('#pc').textContent='🪙 '+S.coins;
  const lo=STG[st][1],hi=STG[st+1]?STG[st+1][1]:lo;
  $('#px').style.width=(hi>lo?cl((S.xp-lo)/(hi-lo)*100):100)+'%';
  STATS.forEach(s=>{const e=$('#b-'+s[0]);e.style.width=S[s[0]]+'%';e.className=S[s[0]]<25?'low':''});
  $('#pr').classList.toggle('night',S.sleep);
  $('#a-sleep').innerHTML=S.sleep?'☀️<small>Bangun</small>':'🌙<small>Tidur</small>';
  const pp=$('#pp');
  if(panel==='feed')pp.innerHTML=`<div class="pet-food">${FOODS.map((f,i)=>`<button data-f="${i}"><span>${f[0]}</span><b>${f[1]}</b><small>${f[2]?'🪙 '+f[2]:'Gratis'}</small></button>`).join('')}</div>`;
  else if(panel==='game'){if(!$('#pga'))pp.innerHTML=`<div class="pg-hud"><span>🍬 <b id="pgs">0</b></span><span>Ketuk 🍬, hindari 🌶️!</span><span>⏱ <b id="pgt">15</b></span></div><div class="pg-area" id="pga"></div>`}
  else pp.innerHTML='';
}
function tick(){
  if(!root||!document.body.contains(root)){clearInterval(tm);endGame();root=null;return}
  step();update();
}
window.KiwiPet={mount(el){root=el;if(!raf)raf=requestAnimationFrame(frame);S=load();panel='';lastKey='';endGame();step();render();update();clearInterval(tm);tm=setInterval(tick,1000)}};
})();
