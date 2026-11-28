/* Kiwify — lapisan interaksi (dimuat setelah app.js; hanya menambah, tidak mengubah logika lama) */
(()=>{'use strict';
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const safe=(f,d)=>{try{return f()}catch(e){return d}};
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const typing=()=>{const a=document.activeElement;return a&&(a.tagName==='TEXTAREA'||a.tagName==='SELECT'||(a.tagName==='INPUT'&&a.type!=='range'))};

/* 1. Aurora ambient */
const au=document.createElement('div');au.className='fx-aurora';au.setAttribute('aria-hidden','true');au.innerHTML='<i></i><i></i><i></i>';
document.body.prepend(au);

/* 2. Transisi halaman + scroll state */
const vw=$('#view'),scroller=$('#scroll'),main=$('.main');let lastKey=null,tm;
function decorate(){
  const k=safe(()=>viewKey(view),'');
  if(k!==lastKey){lastKey=k;if(!calm){$$('.card,.qt,.row',vw).forEach((e,i)=>e.style.setProperty('--i',Math.min(i,14)));
    vw.classList.add('enter');clearTimeout(tm);tm=setTimeout(()=>vw.classList.remove('enter'),1200)}}
  if(k==='home')injectHome();
}
new MutationObserver(decorate).observe(vw,{childList:true});decorate();
let raf=0;scroller.addEventListener('scroll',()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;const y=scroller.scrollTop;
  main.classList.toggle('scrolled',y>24);vw.style.setProperty('--sy',y)})},{passive:true});

/* 3. Banner "Pilihan hari ini" + chip mood di Beranda */
function injectHome(){
  const g=$('.greet',vw);if(!g||$('.fx-feature',vw))return;
  const A=safe(()=>ALBUMS,[]);if(!A.length)return;
  const a=A[Math.floor(Date.now()/864e5)%A.length];
  const f=document.createElement('section');f.className='fx-feature';f.style.setProperty('--h',a.hue);
  f.innerHTML=`<img src="${safe(()=>alCover(a),'')}" alt=""><div class="fx-ft"><span class="eyebrow">Pilihan hari ini</span><h2>${E(a.name)}</h2><p>${E(a.artist)} · ${E(a.genre)} · ${a.ids.length} lagu</p>
    <div class="fx-fbtn"><button class="pill-btn" data-fx="feat" data-al="${E(a.name)}">Putar sekarang</button><button class="ghost-btn" style="width:auto" data-act="go" data-go="album:${E(a.name)}">Lihat album</button></div></div>
    <div class="fx-bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>`;
  const c=document.createElement('div');c.className='fx-chips';
  c.innerHTML=Object.keys(safe(()=>GENRES,{})).map(n=>`<button data-fx="mix" data-g="${E(n)}">▶ ${E(n)}</button>`).join('');
  g.after(f);f.after(c);
  if(!calm)[f,c].forEach((e,i)=>e.style.animation=`fxUp .7s var(--ease) ${.05+i*.08}s backwards`);
}
document.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('[data-fx]');if(!b)return;
  if(b.dataset.fx==='feat'){const a=ALBUMS.find(x=>x.name===b.dataset.al);if(a)playList(a.ids.slice(),0,'album:'+a.name)}
  if(b.dataset.fx==='mix'){const ids=viewTracks({type:'genre',arg:b.dataset.g});playList(ids,0,'genre:'+b.dataset.g)}
});

/* 4. Spotlight kursor + tilt 3D (hanya perangkat dengan mouse) */
if(fine&&!calm){let last=null,pend=null,r2=0;
  const TILT='.cv,.np-cv,.hero-cv',SPOT='.card,.qt,.top-card,.fx-feature';
  document.addEventListener('pointermove',e=>{pend=e;if(r2)return;r2=requestAnimationFrame(()=>{r2=0;const ev=pend,t=ev.target;if(!t.closest)return;
    const s=t.closest(SPOT);if(s){const r=s.getBoundingClientRect();s.style.setProperty('--mx',ev.clientX-r.left+'px');s.style.setProperty('--my',ev.clientY-r.top+'px')}
    const k=t.closest(TILT);if(last&&last!==k){last.style.removeProperty('--rx');last.style.removeProperty('--ry');last=null}
    if(k){const r=k.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width-.5,y=(ev.clientY-r.top)/r.height-.5;
      k.style.setProperty('--ry',(x*12).toFixed(1)+'deg');k.style.setProperty('--rx',(-y*12).toFixed(1)+'deg');last=k}})},{passive:true});
  document.addEventListener('pointerleave',()=>{if(last){last.style.removeProperty('--rx');last.style.removeProperty('--ry');last=null}},true);
}

/* 5. Ripple + ledakan hati saat menyukai lagu */
document.addEventListener('pointerdown',e=>{
  const b=e.target.closest&&e.target.closest('.pill-btn,.ghost-btn,.play-fab,.pp,.round,.icon-btn,.fx-chips button');if(!b||calm)return;
  if(getComputedStyle(b).position==='static')b.style.position='relative';b.style.overflow='hidden';
  const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)*2,s=document.createElement('span');s.className='fx-rip';
  s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.appendChild(s);setTimeout(()=>s.remove(),650);
});
document.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('[data-act="like"],[data-act="likecur"]');if(!b||calm)return;
  const x=e.clientX||b.getBoundingClientRect().left,y=e.clientY||b.getBoundingClientRect().top,id=b.dataset.id||safe(()=>P.cur);
  setTimeout(()=>{if(!safe(()=>S.likes.has(id)))return;
    for(let i=0;i<8;i++){const h=document.createElement('span');h.className='fx-heart';h.textContent='♥';const a=Math.random()*Math.PI*2,d=30+Math.random()*44;
      h.style.cssText=`left:${x}px;top:${y}px;--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d-26}px;--rot:${(Math.random()*80-40)|0}deg`;
      document.body.appendChild(h);setTimeout(()=>h.remove(),950)}},40);
},true);

/* 6. Command palette: Ctrl/⌘ + K */
const pal=document.createElement('div');pal.className='fx-pal';pal.hidden=true;
pal.innerHTML=`<div class="fx-pal-box" role="dialog" aria-label="Pencarian cepat"><div class="fx-pal-in"><svg class="ic" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg><input id="fx-q" placeholder="Cari lagu, album, artis, playlist, atau halaman…" autocomplete="off" aria-label="Pencarian cepat"></div><div class="fx-pal-list" id="fx-list"></div><div class="fx-pal-foot"><span>↑↓ pilih</span><span>Enter buka / putar</span><span>Esc tutup</span></div></div>`;
document.body.appendChild(pal);
const qi=$('#fx-q',pal),ql=$('#fx-list',pal);let items=[],sel=0;
function build(q){
  q=q.trim().toLowerCase();const out=[];
  const pages=[['home','Beranda','Halaman utama'],['search','Cari','Pencarian lengkap'],['messages','Pesan & Berbagi','Obrolan dan kirim lagu'],['pet','mofusand','Peliharaan virtual']];
  pages.forEach(([g,n,s])=>out.push({k:'Halaman',n,s,run:()=>go(g),ic:'→',h:n+' '+s}));
  safe(()=>S.playlists,[]).forEach(p=>out.push({k:'Playlist',n:p.name,s:p.tracks.length+' lagu',img:safe(()=>plCover(p)),run:()=>go('playlist:'+p.id),h:p.name}));
  ALBUMS.forEach(a=>out.push({k:'Album',n:a.name,s:a.artist,img:alCover(a),run:()=>go('album:'+a.name),h:a.name+' '+a.artist}));
  ARTISTS.forEach(a=>out.push({k:'Artis',n:a.name,s:a.genre,img:safe(()=>arCover(a)),run:()=>go('artist:'+a.name),h:a.name+' '+a.genre}));
  safe(()=>TRACKS.concat(LOCAL),TRACKS).forEach(t=>out.push({k:'Lagu',n:t.title,s:t.artist,img:safe(()=>tCover(t)),h:t.title+' '+t.artist+' '+(t.album||''),
    run:()=>{const al=ALBUMS.find(a=>a.name===t.album);t.local||!al?playList([t.id],0,null):playList(al.ids.slice(),al.ids.indexOf(t.id),'album:'+al.name)}}));
  return (q?out.filter(o=>o.h.toLowerCase().includes(q)):out.filter(o=>o.k==='Halaman'||o.k==='Playlist')).slice(0,9);
}
function drawPal(){
  items=build(qi.value);sel=Math.min(sel,Math.max(0,items.length-1));
  ql.innerHTML=items.length?items.map((o,i)=>`<button data-i="${i}" class="${i===sel?'on':''}">${o.img?`<img src="${o.img}" alt="">`:`<span class="pi">${o.ic||'♪'}</span>`}<span><b>${E(o.n)}</b><small>${E(o.s)}</small></span><em>${o.k}</em></button>`).join(''):'<p style="margin:18px;color:var(--muted);text-align:center">Tidak ada hasil.</p>';
}
function openPal(){pal.hidden=false;qi.value='';sel=0;drawPal();qi.focus()}
function closePal(){pal.hidden=true}
function runPal(i){const o=items[i];if(!o)return;closePal();o.run()}
qi.addEventListener('input',()=>{sel=0;drawPal()});
pal.addEventListener('keydown',e=>{e.stopPropagation();
  if(e.key==='Escape')closePal();
  else if(e.key==='ArrowDown'){e.preventDefault();sel=(sel+1)%items.length;drawPal();$('.on',ql)?.scrollIntoView({block:'nearest'})}
  else if(e.key==='ArrowUp'){e.preventDefault();sel=(sel-1+items.length)%items.length;drawPal();$('.on',ql)?.scrollIntoView({block:'nearest'})}
  else if(e.key==='Enter'){e.preventDefault();runPal(sel)}});
ql.addEventListener('click',e=>{const b=e.target.closest('button');if(b)runPal(+b.dataset.i)});
pal.addEventListener('mousedown',e=>{if(e.target===pal)closePal()});
const kb=document.createElement('button');kb.className='fx-k';kb.setAttribute('aria-label','Pencarian cepat');kb.innerHTML='Cari cepat <kbd>Ctrl K</kbd>';kb.onclick=openPal;
$('#clock').before(kb);

/* 7. Mode imersif Sedang Diputar */
const np=document.createElement('div');np.className='fx-np';np.setAttribute('aria-hidden','true');
np.innerHTML=`<div class="fx-np-bg"></div><button class="fx-np-x" aria-label="Tutup">✕</button><div class="fx-np-in"><div class="fx-np-st"><canvas></canvas><img alt=""></div>
<div class="fx-np-tx"><span class="eyebrow">Sedang diputar</span><h2></h2><p></p><div class="fx-np-ctl"></div></div></div>`;
document.body.appendChild(np);
const cv=$('canvas',np),cx=cv.getContext('2d'),npImg=$('img',np),npBg=$('.fx-np-bg',np);let npOpen=false,lastId=null;
function syncNP(){
  const t=safe(()=>get(P.cur));const pl=$('#player');pl&&pl.classList.toggle('is-playing',!!safe(()=>P.playing));
  np.classList.toggle('playing',!!safe(()=>P.playing));if(!npOpen||!t)return;
  if(lastId!==t.id){lastId=t.id;const c=tCover(t);npImg.src=c;npBg.style.backgroundImage=`url("${c}")`;$('h2',np).textContent=t.title;$('p',np).textContent=t.artist+(t.album?' · '+t.album:'')}
  $('.fx-np-ctl',np).innerHTML=`${ctrlButtons()}<div class="pb-seek"><span class="mono" data-cur>0:00</span><input type="range" min="0" max="1000" value="0" data-seek aria-label="Posisi lagu"><span class="mono" data-dur>0:00</span></div>`;
  safe(()=>tickUI(true));
}
function setNP(on){
  if(on&&!safe(()=>P.cur)){safe(()=>toast('Putar lagu dulu untuk membuka mode imersif'));return}
  npOpen=on;np.classList.toggle('open',on);np.setAttribute('aria-hidden',!on);lastId=null;
  if(on){syncNP();loop()}
}
function loop(){
  if(!npOpen)return;
  const w=cv.clientWidth,h=cv.clientHeight,d=devicePixelRatio||1;if(cv.width!==w*d){cv.width=w*d;cv.height=h*d}
  cx.setTransform(d,0,0,d,0,0);cx.clearRect(0,0,w,h);
  const an=safe(()=>ANALYSER);
  if(an&&P.playing){const a=(loop.a||(loop.a=new Uint8Array(an.frequencyBinCount)));an.getByteFrequencyData(a);
    const col=getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()||'#f3b13c',n=72,R=w/2*.67,mx=w/2*.3;
    cx.strokeStyle=col;cx.lineCap='round';cx.lineWidth=Math.max(2,w/130);
    for(let i=0;i<n;i++){const m=i<n/2?i:n-1-i,v=a[Math.floor(m*a.length*.7/(n/2))]/255,ang=i/n*Math.PI*2-Math.PI/2,l=4+v*mx;
      cx.globalAlpha=.35+.65*v;cx.beginPath();cx.moveTo(w/2+Math.cos(ang)*R,h/2+Math.sin(ang)*R);cx.lineTo(w/2+Math.cos(ang)*(R+l),h/2+Math.sin(ang)*(R+l));cx.stroke()}
    cx.globalAlpha=1}
  requestAnimationFrame(loop);
}
$('.fx-np-x',np).onclick=()=>setNP(false);
const eb=document.createElement('button');eb.className='icon-btn';eb.title='Mode imersif (F)';eb.setAttribute('aria-label','Mode imersif');
eb.innerHTML='<svg class="ic" viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';eb.onclick=()=>setNP(!npOpen);
$('.pb-right').prepend(eb);
new MutationObserver(syncNP).observe($('#pb-mid'),{childList:true});

/* Pintasan global */
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();pal.hidden?openPal():closePal();return}
  if(e.key==='Escape'&&npOpen){setNP(false);return}
  if((e.key==='f'||e.key==='F')&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!typing()&&pal.hidden){e.preventDefault();setNP(!npOpen)}
});

/* Aksen warna dikunci pada palet (apricot × biru hiu); warna lagu hanya memengaruhi cahaya latar */
window.applyDynamicAccent=function(t){const r=document.documentElement;r.style.removeProperty('--accent');r.style.removeProperty('--accent-text');
  if(t&&t.hue!=null)r.style.setProperty('--tint',t.hue);else r.style.removeProperty('--tint')};
})();
