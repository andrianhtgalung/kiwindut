/* Cinna — peliharaan Cinnamon Roll (ala Pou) */
(function(){
const KEY='kiwify.pet.v1';
const STG=[['Adonan',0],['Bayi',30],['Anak',120],['Remaja',300],['Dewasa',600]];
const SCALE=[.55,.7,.82,.92,1];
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
function svg(st,md){
  const ink='#3a1c0c';
  const eyes=md==='sleep'?`<path d="M80 99q7 6 14 0M106 99q7 6 14 0" stroke="${ink}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`
    :`<circle cx="88" cy="98" r="6" fill="${ink}"/><circle cx="112" cy="98" r="6" fill="${ink}"/><circle cx="90" cy="95.5" r="2" fill="#fff"/><circle cx="114" cy="95.5" r="2" fill="#fff"/>`;
  const mouth={happy:'M89 110q11 14 22 0',meh:'M92 116h16',sad:'M91 120q9-10 18 0',hungry:'M92 112q8 10 16 0z',sleep:'M96 115q4 3 8 0'}[md];
  const cheeks=md==='happy'?'<circle cx="78" cy="110" r="5" fill="#ff9aa2" opacity=".7"/><circle cx="122" cy="110" r="5" fill="#ff9aa2" opacity=".7"/>':'';
  const body=st===0?`<ellipse cx="100" cy="112" rx="70" ry="62" fill="#e3a863"/><ellipse cx="100" cy="112" rx="70" ry="62" fill="none" stroke="#b9772f" stroke-width="5"/><ellipse cx="78" cy="78" rx="18" ry="9" fill="#fff" opacity=".25"/>`
    :`<circle cx="100" cy="105" r="78" fill="#dc9b50"/><circle cx="100" cy="105" r="78" fill="none" stroke="#b9772f" stroke-width="6"/><path d="M100 105a9 9 0 0 1 18 0a18 18 0 0 1-36 0a27 27 0 0 1 54 0a36 36 0 0 1-72 0a45 45 0 0 1 90 0" fill="none" stroke="#8a4b1c" stroke-width="7" stroke-linecap="round"/><circle cx="100" cy="105" r="35" fill="#fff4e6"/><ellipse cx="82" cy="82" rx="14" ry="6" fill="#fff" opacity=".5"/>`;
  const spr=st>=2?[[45,70,30],[150,60,-20],[160,130,50],[40,140,-40],[120,38,10]].map(p=>`<rect x="${p[0]}" y="${p[1]}" width="9" height="3.5" rx="1.7" fill="#ff6fa0" transform="rotate(${p[2]} ${p[0]} ${p[1]})"/>`).join(''):'';
  const top=st===3?'<path d="M100 28q4-16 16-18" stroke="#3b7a2e" stroke-width="3" fill="none"/><circle cx="100" cy="32" r="10" fill="#e0243a"/><circle cx="96" cy="28" r="3" fill="#fff" opacity=".6"/>'
    :st===4?'<path d="M66 30l8-24 26 16 26-16 8 24z" fill="#f5c542" stroke="#c99a1b" stroke-width="3" stroke-linejoin="round"/><circle cx="74" cy="8" r="3.5" fill="#e0243a"/><circle cx="100" cy="22" r="3.5" fill="#3aa0ff"/><circle cx="126" cy="8" r="3.5" fill="#e0243a"/>':'';
  return`<svg viewBox="0 0 200 200" width="100%" height="100%"><ellipse cx="100" cy="188" rx="${50*SCALE[st]+20}" ry="7" fill="#000" opacity=".25"/>${body}${spr}${top}${eyes}${cheeks}<path d="${mouth}" stroke="${ink}" stroke-width="3.5" fill="${md==='hungry'?'#7a2d1b':'none'}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
const $=s=>root&&root.querySelector(s);
function say(t){const e=$('#psay');if(!e)return;e.textContent=t;e.classList.add('on');clearTimeout(sayT);sayT=setTimeout(()=>e.classList.remove('on'),2200)}
function bump(){const b=$('#pb');if(!b)return;b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}
function gain(x){const b=stage();S.xp+=x;if(stage()>b){say('Naik tingkat jadi '+STG[stage()][0]+'! 🎉');bump()}}
function render(){
  root.innerHTML=`<div class="pet"><div class="pet-top"><button class="pet-name" id="pn" title="Ganti nama"></button><span class="pet-stg" id="ps"></span><span class="pet-coin" id="pc"></span></div>
  <div class="pet-xp"><i id="px"></i></div>
  <div class="pet-room" id="pr"><div class="pet-say" id="psay"></div><div class="pet-body" id="pb" role="button" aria-label="Elus peliharaan"></div><div class="pet-zz">Zzz</div></div>
  <div class="pet-stats">${STATS.map(s=>`<div class="pst"><span>${s[1]} ${s[2]}</span><b><i id="b-${s[0]}"></i></b></div>`).join('')}</div>
  <div class="pet-acts"><button data-a="feed">🍽️<small>Makan</small></button><button data-a="play">🎮<small>Main</small></button><button data-a="bath">🫧<small>Mandi</small></button><button data-a="sleep" id="a-sleep">🌙<small>Tidur</small></button></div>
  <div class="pet-panel" id="pp"></div></div>`;
  root.onclick=e=>{
    const a=e.target.closest('[data-a]'),f=e.target.closest('[data-f]');
    if(e.target.closest('#pn')){const n=prompt('Nama peliharaan:',S.name);if(n&&n.trim()){S.name=n.trim().slice(0,14);save();update()}return}
    if(e.target.closest('#pb')){if(S.sleep)return say('Ssst… lagi tidur 😴');S.hap=cl(S.hap+3);gain(.5);save();bump();say('Hehe, geli! 💕');update();return}
    if(f){eat(+f.dataset.f);return}
    if(!a)return;act(a.dataset.a);
  };
}
function act(k){
  if(k==='sleep'){S.sleep=!S.sleep;panel='';endGame();save();say(S.sleep?'Selamat tidur…':'Selamat pagi! ☀️');return update()}
  if(S.sleep)return say('Ssst… lagi tidur 😴');
  if(k==='feed'){panel=panel==='feed'?'':'feed';endGame()}
  if(k==='play'){panel='game';startGame()}
  if(k==='bath'){S.cln=cl(S.cln+35);S.hap=cl(S.hap-2);gain(4);bump();panel='';endGame();save();say('Bersih dan wangi! 🫧')}
  update();
}
function eat(i){
  const f=FOODS[i];
  if(S.coins<f[2])return say('Koin kurang 🪙');
  if(S.hun>=98)return say('Sudah kenyang 😋');
  S.coins-=f[2];S.hun=cl(S.hun+f[3]);S.hap=cl(S.hap+f[4]);gain(5);save();bump();say('Nyam nyam! '+f[0]);update();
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
  if(k!==lastKey){lastKey=k;$('#pb').innerHTML=svg(st,md);$('#pb').style.setProperty('--sc',SCALE[st])}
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
window.KiwiPet={mount(el){root=el;S=load();panel='';lastKey='';endGame();step();render();update();clearInterval(tm);tm=setInterval(tick,1000)}};
})();
