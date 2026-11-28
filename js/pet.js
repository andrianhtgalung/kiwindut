/* Cinna — peliharaan Cinnamon Roll (ala Pou) */
(function(){
const KEY='kiwify.pet.v1';
const STG=[['Bayi',0],['Anak',30],['Remaja',120],['Dewasa',300],['Raja Laut',600]];
const SCALE=[.5,.62,.75,.88,1];
const FOODS=[['🥛','Susu',0,15,0],['🍎','Apel',5,25,0],['🧁','Kue',12,40,12]];
const STATS=[['hun','🍽️','Kenyang'],['hap','😊','Senang'],['ene','⚡','Energi'],['cln','🫧','Bersih']];
const cl=v=>Math.max(0,Math.min(100,v));
const fresh=()=>({name:'Cinna',xp:0,coins:20,hun:80,hap:80,ene:80,cln:80,sleep:false,t:Date.now()});
let S=fresh(),root=null,tm=null,panel='',game=null,sayT=null,lastKey='';
function load(){try{return Object.assign(fresh(),JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){return fresh()}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const stage=()=>{let i=0;STG.forEach((s,k)=>{if(S.xp>=s[1])i=k});return i};
function step(){
  let m=(Date.now()-S.t)/60000;S.t=Date.now();if(m>480)m=480;
  const sl=S.sleep;
  S.hun=cl(S.hun-m*(sl?.4:1.2));S.cln=cl(S.cln-m*.7);
  S.ene=cl(S.ene+(sl?4:-.5)*m);
  S.hap=cl(S.hap-m*(S.hun<20||S.cln<20?1.2:.5));
  if(sl&&S.ene>=100)S.sleep=false;
  save();
}
function mood(){
  if(S.sleep)return'sleep';
  if(S.hun<25)return'hungry';
  const a=(S.hun+S.hap+S.ene+S.cln)/4;
  return a<35?'sad':a<62?'meh':'happy';
}
const IMG=new Image();IMG.src='icons/pet.png';
const A={x:.5,tx:.5,y:0,vy:0,sq:0,sv:0,wob:0,wv:0,t:0,next:0,hop:0,ts:0,box:null};
let raf=0;
A.jump=v=>{if(A.y>1)return;A.vy=v;A.sq=-.12;A.wv+=(Math.random()-.5)*4};
function physics(dt,md){
  const sl=md==='sleep';
  if(A.y>0||A.vy>0){A.vy-=1900*dt;A.y+=A.vy*dt;if(A.y<=0){const im=-A.vy;A.y=0;A.vy=0;A.sv+=Math.min(3,im/380);A.wv+=(Math.random()-.5)*3}}
  A.sv+=(-170*A.sq-9*A.sv)*dt;A.sq+=A.sv*dt;
  A.wv+=(-55*A.wob-4.5*A.wv)*dt;A.wob+=A.wv*dt;
  if(sl){A.tx=A.x;return}
  if(A.t>A.next){A.tx=.22+Math.random()*.56;A.next=A.t+4+Math.random()*6}
  const d=A.tx-A.x;A.mv=Math.abs(d)>.008;
  if(A.mv&&md!=='hungry'||A.mv&&Math.random()<.5){
    A.x+=Math.sign(d)*(md==='sad'?.06:.11)*dt;
    if(A.y===0&&A.t>A.hop){A.jump(md==='sad'?150:230);A.hop=A.t+(md==='sad'?.8:.5)}
  }else if(md==='happy'&&A.y===0&&Math.random()<.1*dt*10/10)A.jump(330);
  A.lean=A.mv?Math.sign(d)*9:0;
}
function hit(e){const r=$('#pb').getBoundingClientRect(),b=A.box;if(!b)return true;const x=e.clientX-r.left,y=e.clientY-r.top;return x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h}
function frame(ts){
  const cv=root&&document.body.contains(root)?$('#pb'):null;
  if(!cv){raf=0;return}
  raf=requestAnimationFrame(frame);
  if(!IMG.naturalWidth)return;
  const dt=Math.min(.05,(ts-(A.ts||ts))/1000);A.ts=ts;A.t+=dt;
  const md=mood(),st=stage(),sl=md==='sleep',dpr=window.devicePixelRatio||1,cw=cv.clientWidth,ch=cv.clientHeight;
  if(!cw||!ch)return;
  if(cv.width!==Math.round(cw*dpr)){cv.width=Math.round(cw*dpr);cv.height=Math.round(ch*dpr)}
  const g=cv.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,cw,ch);
  physics(dt,md);
  const H=ch*.78*SCALE[st],W=H*IMG.naturalWidth/IMG.naturalHeight,floor=ch-14,px=cw*A.x;
  const br=Math.sin(A.t*(sl?1:2.3))*(sl?.022:.013),slump=md==='sad'?.05:0;
  const sY=1-A.sq+br-slump,sX=1+A.sq*.6-br*.5+slump*.5,Hh=H*sY,dw=W*sX,top=floor-A.y-Hh;
  const amp={happy:6,meh:3.5,sad:1.8,hungry:2.5,sleep:0}[md],base=sl?7:A.lean||0;
  const sh=1-Math.min(.5,A.y/320);
  g.fillStyle='rgba(0,0,0,.26)';g.beginPath();g.ellipse(px,floor+3,W*.34*sh,7*sh,0,0,7);g.fill();
  const N=60,nw=IMG.naturalWidth,nh=IMG.naturalHeight,sp=nh/N,tr=md==='hungry'?Math.sin(A.t*45)*1.1:0;
  for(let i=0;i<N;i++){
    const h=(i+.5)/N,k=Math.pow(1-h,1.4);
    const off=k*(Math.sin(A.t*1.1-(1-h)*1.1)*amp+A.wob*16+base)+tr;
    const sy=i*sp;
    g.drawImage(IMG,0,sy,nw,Math.min(sp+1,nh-sy),px-dw/2+off,top+i*Hh/N,dw,Hh/N+.8);
  }
  A.box={x:px-dw/2,y:top,w:dw,h:Hh};
}
function chomp(){for(let k=0;k<3;k++)setTimeout(()=>{A.sv+=1.8},k*230)}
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
    if(e.target.closest('#pb')){if(!hit(e))return;if(S.sleep)return say('Ssst… lagi tidur 😴');S.hap=cl(S.hap+3);gain(.5);save();bump();say('Hehe, geli! 💕');update();return}
    if(f){eat(+f.dataset.f);return}
    if(!a)return;act(a.dataset.a);
  };
}
function act(k){
  if(k==='sleep'){S.sleep=!S.sleep;panel='';endGame();save();say(S.sleep?'Selamat tidur…':'Selamat pagi! ☀️');return update()}
  if(S.sleep)return say('Ssst… lagi tidur 😴');
  if(k==='feed'){panel=panel==='feed'?'':'feed';endGame()}
  if(k==='play'){panel='game';startGame()}
  if(k==='bath'){S.cln=cl(S.cln+35);S.hap=cl(S.hap-2);gain(4);shake();panel='';endGame();save();say('Bersih dan wangi! 🫧')}
  update();
}
function eat(i){
  const f=FOODS[i];
  if(S.coins<f[2])return say('Koin kurang 🪙');
  if(S.hun>=98)return say('Sudah kenyang 😋');
  S.coins-=f[2];S.hun=cl(S.hun+f[3]);S.hap=cl(S.hap+f[4]);gain(5);save();chomp();say('Nyam nyam! '+f[0]);update();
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
