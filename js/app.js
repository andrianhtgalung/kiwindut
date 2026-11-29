/* Kiwify — logika aplikasi interaktif + akun pengguna, pesan & berbagi lagu */
/* ============ icons ============ */
const I={
  home:'<path d="M3.5 10.5 12 3.5l8.5 7V20a1 1 0 0 1-1 1H15v-6H9v6H4.5a1 1 0 0 1-1-1z"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
  library:'<path d="M5 4v16M10 4v16M14.5 4.5l5 15"/>',
  heart:'<path d="M12 20s-7.2-4.4-9.3-9A5 5 0 0 1 12 6.3 5 5 0 0 1 21.3 11c-2.1 4.6-9.3 9-9.3 9z"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  play:'<path class="f" d="M8 5.2v13.6c0 .8.9 1.3 1.5.8l10.3-6.8a1 1 0 0 0 0-1.6L9.5 4.4C8.9 3.9 8 4.4 8 5.2z"/>',
  pause:'<rect class="f" x="6" y="4.5" width="4" height="15" rx="1"/><rect class="f" x="14" y="4.5" width="4" height="15" rx="1"/>',
  next:'<path class="f" d="M5 6.2v11.6c0 .8.9 1.2 1.5.7l8-5.8a.9.9 0 0 0 0-1.4l-8-5.8C5.9 5 5 5.4 5 6.2z"/><rect class="f" x="16.5" y="5" width="2.6" height="14" rx="1"/>',
  prev:'<path class="f" d="M19 6.2v11.6c0 .8-.9 1.2-1.5.7l-8-5.8a.9.9 0 0 1 0-1.4l8-5.8c.6-.5 1.5-.1 1.5.7z"/><rect class="f" x="4.9" y="5" width="2.6" height="14" rx="1"/>',
  shuffle:'<path d="M3 7h3.2c2 0 3.3 1 4.3 2.7l2.8 4.8c1 1.6 2.2 2.5 4.2 2.5H21M3 17h3.2c1.5 0 2.5-.5 3.3-1.4M14.4 8.3C15.2 7.5 16.2 7 17.5 7H21M18.2 4 21 7l-2.8 3M18.2 14l2.8 3-2.8 3"/>',
  repeat:'<path d="M4 11.5V10a3.5 3.5 0 0 1 3.5-3.5H20M17 3.5l3 3-3 3M20 12.5V14a3.5 3.5 0 0 1-3.5 3.5H4M7 20.5l-3-3 3-3"/>',
  queue:'<path d="M3 6h13M3 11h13M3 16h8"/><path class="f" d="M15 13.5v7l5.5-3.5z"/>',
  vol:'<path d="M4 9.5v5h3.5l5 4v-13l-5 4z"/><path d="M16 9a4.2 4.2 0 0 1 0 6M18.6 6.5a8 8 0 0 1 0 11"/>',
  mute:'<path d="M4 9.5v5h3.5l5 4v-13l-5 4z"/><path d="m16.5 9.5 5 5M21.5 9.5l-5 5"/>',
  more:'<circle class="f" cx="5" cy="12" r="1.7"/><circle class="f" cx="12" cy="12" r="1.7"/><circle class="f" cx="19" cy="12" r="1.7"/>',
  clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  upload:'<path d="M12 15.5V4M7.5 8.5 12 4l4.5 4.5M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/>',
  panel:'<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M14.5 4v16"/>',
  close:'<path d="M6 6l12 12M18 6 6 18"/>',
  back:'<path d="m14.5 5-7 7 7 7"/>',
  trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  wave:'<path d="M3 12c2-5 4-5 6 0s4 5 6 0 4-5 6 0"/>',
  user:'<circle cx="12" cy="8.5" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>',
  disc:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.2"/>',
  next2:'<path d="M5 12h12M13 7l5 5-5 5"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  moon:'<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
  timer:'<path d="M10 2h4M12 14l3-3"/><circle cx="12" cy="14" r="8"/>',
  msg:'<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
  send:'<path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z"/>',
  share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/>'
};
I.image='<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="1.7"/><path d="m4 18 5-5 4 4 3-3 5 5"/>';
I.pet='<circle cx="12" cy="12" r="8"/><path d="M12 12a1.5 1.5 0 0 1 3 0a3 3 0 0 1-6 0a4.5 4.5 0 0 1 9 0"/>';
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

/* ============ utils ============ */
const $=(s,el=document)=>el.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const fmtLong=s=>{const m=Math.round(s/60);return m>=60?`${Math.floor(m/60)} j ${m%60} mnt`:`${m} mnt`};
function hash(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){let s=seed>>>0||1;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}}
const fr=(a,b,c)=>{const x=Math.sin((a%10007)*12.9898+b*78.233+c*37.719)*43758.5453;return x-Math.floor(x)};

/* ============ music catalogue ============ */
const SCALES={major:[0,2,4,5,7,9,11],minor:[0,2,3,5,7,8,10],dorian:[0,2,3,5,7,9,10],lydian:[0,2,4,6,7,9,11]};
const MODE_ID={major:'mayor',minor:'minor',dorian:'dorian',lydian:'lydian'};
const NOTE=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];
const GENRES={
  'Lo-fi':    {k:'lofi', bpm:[72,86],  len:[130,160],scales:['major','dorian'],progs:[[1,4,0,5],[3,2,1,0],[0,5,1,4]],cb:1,hue:28, style:0,blurb:'Hangat, santai, cocok buat belajar'},
  'Synthwave':{k:'synth',bpm:[96,110], len:[150,180],scales:['minor'],progs:[[0,5,2,6],[0,6,5,6],[5,6,0,0]],cb:1,hue:305,style:2,blurb:'Lampu neon dan jalan malam'},
  'Pop':      {k:'pop',  bpm:[98,112], len:[150,180],scales:['major'],progs:[[0,4,5,3],[5,3,0,4],[0,5,3,4]],cb:1,hue:345,style:5,blurb:'Melodi yang gampang nempel'},
  'Ambient':  {k:'amb',  bpm:[60,70],  len:[160,190],scales:['major','lydian'],progs:[[0,3],[0,5,3,4],[3,0]],cb:2,hue:175,style:1,blurb:'Ruang tenang tanpa ketukan'},
  'House':    {k:'house',bpm:[120,124],len:[160,190],scales:['minor','dorian'],progs:[[0,6,5,6],[0,3,0,4],[0,5,6,4]],cb:1,hue:215,style:3,blurb:'Empat ketukan, lantai dansa'},
  'Chiptune': {k:'chip', bpm:[132,148],len:[110,140],scales:['major'],progs:[[0,5,3,4],[0,3,4,4],[5,3,0,4]],cb:1,hue:95, style:4,blurb:'Suara konsol 8-bit'}
};
const CATALOG=[]; // lagu bawaan dihapus: hanya unggahan pengguna yang tampil
const TRACKS=[];const BY=new Map();
CATALOG.forEach(([artist,album,genre,titles])=>{
  const G=GENRES[genre];const ah=(G.hue+(hash(album)%30)-15+360)%360;
  titles.forEach(title=>{
    const seed=hash(title+artist);const r=rng(seed);
    const bpm=G.bpm[0]+Math.floor(r()*(G.bpm[1]-G.bpm[0]+1));
    const base=45+Math.floor(r()*8);
    const scaleName=G.scales[Math.floor(r()*G.scales.length)];
    const prog=G.progs[Math.floor(r()*G.progs.length)];
    const target=G.len[0]+r()*(G.len[1]-G.len[0]);
    const bars=Math.max(16,Math.round(target*bpm/240/4)*4);
    const t={id:'t'+(TRACKS.length+1),title,artist,album,genre,G,seed,bpm,base,scaleName,scale:SCALES[scaleName],prog,cb:G.cb,bars,steps:bars*16,dur:bars*240/bpm,hue:ah,style:G.style};
    TRACKS.push(t);BY.set(t.id,t);
  });
});
let LOCAL=[];
const get=id=>BY.get(id);
let ALBUMS=[],ARTISTS=[];
/* ---- Edit nama & foto (lagu, artis, album): disimpan sebagai "override" per pengguna ---- */
function normEdits(d){
  const out={songs:{},artists:{},albums:{}};
  if(!d||typeof d!=='object')return out;
  ['songs','artists','albums'].forEach(k=>{
    const src=d[k];if(!src||typeof src!=='object')return;
    Object.keys(src).forEach(id=>{
      const e=src[id];if(!e||typeof e!=='object')return;
      const o={};
      if(typeof e.n==='string'&&e.n.trim())o.n=e.n.trim().slice(0,80);
      if(typeof e.i==='string'&&e.i.startsWith('data:image/'))o.i=e.i;
      if(o.n||o.i)out[k][id]=o;
    });
  });
  return out;
}
function applyEdits(){
  const E=S.edits;
  LOCAL.forEach(t=>{
    if(!t.o)t.o={title:t.title,artist:t.artist,album:t.album};
    t.title=(E.songs[t.id]&&E.songs[t.id].n)||t.o.title;
    t.artist=(E.artists[t.o.artist]&&E.artists[t.o.artist].n)||t.o.artist;
    t.album=(E.albums[t.o.album]&&E.albums[t.o.album].n)||t.o.album;
  });
}
function rebuildCatalog(){
  applyEdits();
  const al=new Map(),ar=new Map();
  LOCAL.forEach(t=>{
    const an=t.album||'Unggahan';
    if(!al.has(an))al.set(an,{name:an,key:t.o.album,artist:t.uploader||t.artist,genre:'Unggahan',hue:t.hue,style:1,ids:[]});
    al.get(an).ids.push(t.id);
    const rn=t.artist||'File lokal';
    if(!ar.has(rn))ar.set(rn,{name:rn,key:t.o.artist,genre:'Unggahan',hue:t.hue,style:1,ids:[]});
    ar.get(rn).ids.push(t.id);
  });
  ALBUMS=[...al.values()];ARTISTS=[...ar.values()];
}

/* ============ cover art ============ */
const COV=new Map();
function blobUrl(d){try{const b=atob(d.split(',')[1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return URL.createObjectURL(new Blob([u],{type:'image/jpeg'}))}catch(e){return d}}
function paint(x,key,hue,style,S){
  const R=rng(hash(key));
  const g=x.createLinearGradient(0,0,S,S);
  g.addColorStop(0,`hsl(${hue} 55% 17%)`);g.addColorStop(1,`hsl(${(hue+40)%360} 65% 46%)`);
  x.fillStyle=g;x.fillRect(0,0,S,S);
  if(style===0){const cx=S*(.25+R()*.5),cy=S*(.25+R()*.5);
    for(let i=0;i<14;i++){x.strokeStyle=`hsla(${hue+20},80%,82%,${.05+.05*(i%3)})`;x.lineWidth=S*.02;x.beginPath();x.arc(cx,cy,S*.07+i*S*.065,0,7);x.stroke()}
    x.fillStyle=`hsl(${hue+25} 92% 76%)`;x.beginPath();x.arc(cx,cy,S*.08,0,7);x.fill();
  }else if(style===1){for(let i=0;i<16;i++){const y0=S*(.12+i*.052),a=S*.025*(1+R()*1.4),f=1.5+R()*2.5,ph=R()*6;
      x.strokeStyle=`hsla(${hue+i*5},70%,86%,${.12+.02*i})`;x.lineWidth=S*.008+1;x.beginPath();
      for(let px=0;px<=S;px+=S/60){const y=y0+Math.sin(px/S*f*6.28+ph)*a;px?x.lineTo(px,y):x.moveTo(px,y)}x.stroke()}
  }else if(style===2){const hz=S*.66,cx=S*(.4+R()*.2),r=S*.27;
    const sg=x.createLinearGradient(0,hz-r,0,hz);sg.addColorStop(0,'hsl(46 96% 66%)');sg.addColorStop(1,'hsl(332 86% 60%)');
    x.fillStyle=sg;x.beginPath();x.arc(cx,hz-S*.02,r,Math.PI,0);x.fill();
    x.fillStyle=`hsl(${hue} 60% 14%)`;for(let i=0;i<6;i++){const y=hz-S*.15+i*S*.026;x.fillRect(0,y,S,2+i*1.6)}
    x.fillRect(0,hz-S*.02,S,S);x.strokeStyle=`hsla(${hue+20},90%,66%,.75)`;x.lineWidth=1.5;
    for(let i=-8;i<=8;i++){x.beginPath();x.moveTo(cx,hz);x.lineTo(cx+i*S*.16,S);x.stroke()}
    for(let i=1;i<8;i++){const y=hz+Math.pow(i/7,2)*(S-hz);x.beginPath();x.moveTo(0,y);x.lineTo(S,y);x.stroke()}
  }else if(style===3){const n=7,ph=R()*6;for(let i=0;i<n;i++)for(let j=0;j<n;j++){
      const v=(Math.sin(i*.9+ph)+Math.cos(j*.8+ph*.5))*.25+.5;x.fillStyle=`hsla(${hue+60},85%,76%,${.35+.6*v})`;
      x.beginPath();x.arc((i+.5)*S/n,(j+.5)*S/n,S/n*.44*(.2+.8*v),0,7);x.fill()}
  }else if(style===4){const n=8,c=S*.62/n,ox=S*.19,oy=S*.19;x.fillStyle=`hsl(${hue+40} 90% 72%)`;
    for(let j=0;j<n;j++)for(let i=0;i<n/2;i++)if(R()>.5){x.fillRect(ox+i*c,oy+j*c,c,c);x.fillRect(ox+(n-1-i)*c,oy+j*c,c,c)}
    x.fillStyle='rgba(0,0,0,.18)';for(let y=0;y<S;y+=4)x.fillRect(0,y,S,1);
  }else{x.globalCompositeOperation='screen';for(let i=0;i<6;i++){x.fillStyle=`hsla(${hue+R()*140-70},85%,62%,.55)`;x.beginPath();x.arc(S*R(),S*R(),S*(.14+R()*.26),0,7);x.fill()}x.globalCompositeOperation='source-over'}
}
function cover(key,hue,style){
  if(COV.has(key))return COV.get(key);
  const c=document.createElement('canvas');c.width=c.height=220;paint(c.getContext('2d'),key,hue,style,220);
  const u=blobUrl(c.toDataURL('image/jpeg',.8));COV.set(key,u);return u;
}
function mosaic(key,tracks){
  if(COV.has(key))return COV.get(key);
  const c=document.createElement('canvas');c.width=c.height=220;const x=c.getContext('2d');
  tracks.slice(0,4).forEach((t,i)=>{x.save();x.translate((i%2)*110,Math.floor(i/2)*110);paint(x,t.local?'u:'+t.id:'al:'+t.album,t.hue,t.style,110);x.restore()});
  const u=blobUrl(c.toDataURL('image/jpeg',.8));COV.set(key,u);return u;
}
const tBase=t=>t.local?cover('u:'+t.id,t.hue,1):cover('al:'+t.album,t.hue,t.style);
const alBase=a=>cover('al:'+(a.key||a.name),a.hue,a.style);
const arBase=a=>cover('ar:'+(a.key||a.name),(a.hue+180)%360,a.style);
const tCover=t=>(S.edits.songs[t.id]&&S.edits.songs[t.id].i)||tBase(t);
const alCover=a=>(S.edits.albums[a.key]&&S.edits.albums[a.key].i)||alBase(a);
const arCover=a=>(S.edits.artists[a.key]&&S.edits.artists[a.key].i)||arBase(a);
function plCover(p){const ts=p.tracks.map(get).filter(Boolean);
  if(ts.length>=4)return mosaic('pl:'+p.id+':'+p.tracks.slice(0,4).join(),ts);
  if(ts.length)return tCover(ts[0]);return cover('ple:'+p.id,hash(p.id)%360,1)}

/* ============ audio engine & 5-band EQ ============ */
const EQ_FREQS=[60,230,910,3600,14000];
const EQ_LABELS=['60Hz','230Hz','910Hz','3.6k','14k'];
const EQ_PRESETS={Flat:[0,0,0,0,0],Bass:[6,4,0,-1,-2],Vocal:[-2,-1,4,3,1],'Lo-Fi':[3,2,-2,-4,-6]};
let AC=null,MASTER,ANALYSER,NOISE,EQ_FILTERS=[];
function ensureCtx(){
  if(!AC){
    AC=new (window.AudioContext||window.webkitAudioContext)();
    MASTER=AC.createGain();
    EQ_FILTERS=EQ_FREQS.map((freq,i)=>{
      const f=AC.createBiquadFilter();
      f.type=i===0?'lowshelf':i===EQ_FREQS.length-1?'highshelf':'peaking';
      f.frequency.value=freq;f.Q.value=1.1;f.gain.value=(S.eq&&S.eq[i])||0;return f;
    });
    const comp=AC.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=4;
    ANALYSER=AC.createAnalyser();ANALYSER.fftSize=256;ANALYSER.smoothingTimeConstant=.78;
    MASTER.connect(EQ_FILTERS[0]);
    for(let i=0;i<EQ_FILTERS.length-1;i++)EQ_FILTERS[i].connect(EQ_FILTERS[i+1]);
    EQ_FILTERS[EQ_FILTERS.length-1].connect(comp);
    comp.connect(ANALYSER);ANALYSER.connect(AC.destination);
    NOISE=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=NOISE.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    applyVolume();
  }
  if(AC.state==='suspended')AC.resume();
}
function applyEQ(){if(!EQ_FILTERS.length)return;EQ_FILTERS.forEach((f,i)=>f.gain.setTargetAtTime(S.eq[i]||0,AC.currentTime,.03))}
const mtof=m=>440*Math.pow(2,(m-69)/12);
function tone(bus,t,m,len,o={}){
  const a=Math.min(o.a??.008,len*.4),vol=o.vol??.1;
  const osc=AC.createOscillator();osc.type=o.type||'sine';osc.frequency.value=mtof(m);if(o.detune)osc.detune.value=o.detune;
  const g=AC.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+a);
  if(o.sus)g.gain.setValueAtTime(vol,t+Math.max(a,len*.7));
  g.gain.exponentialRampToValueAtTime(.0001,t+len);
  let n=osc;if(o.cut){const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=o.cut;f.Q.value=o.q||.7;osc.connect(f);n=f}
  n.connect(g);g.connect(bus);osc.start(t);osc.stop(t+len+.05);
}
function kick(bus,t,v){const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(44,t+.13);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+.38);o.connect(g);g.connect(bus);o.start(t);o.stop(t+.42)}
function noiseHit(bus,t,v,dur,type,freq){const s=AC.createBufferSource();s.buffer=NOISE;const f=AC.createBiquadFilter();f.type=type;f.frequency.value=freq;
  const g=AC.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f);f.connect(g);g.connect(bus);s.start(t,Math.random()*1.5,dur+.03)}
const snare=(bus,t,v,len=1)=>{noiseHit(bus,t,v,.16*len,'highpass',1300);tone(bus,t,54,.09,{type:'triangle',vol:v*.6})};
const hat=(bus,t,v,open)=>noiseHit(bus,t,v,open?.2:.035,'highpass',7500);
const crackle=(bus,t,v)=>noiseHit(bus,t,v,.008,'bandpass',2600);
const dm=(T,deg,oct)=>T.base+12*oct+T.scale[((deg%7)+7)%7]+12*Math.floor(deg/7);
const chordN=(T,deg,n,oct)=>[0,2,4,6].slice(0,n).map(k=>dm(T,deg+k,oct));
const MEL=[0,2,4,7,1,4,5,-1,2,3];
const mel=(T,chord,r,oct)=>dm(T,chord+MEL[Math.floor(r*MEL.length)],oct);

const GEN={
  lofi(T,c){const{s,sec,chord,amp:A,bus,sd,rnd,bar}=c;const t=c.t+(s%2?sd*.2:0);
    if(s===0)chordN(T,chord,4,1).forEach(m=>tone(bus,t,m,sd*15.6,{type:'triangle',vol:.032*A,a:.08,sus:true,cut:1300}));
    if(s===0||s===10)tone(bus,t,dm(T,chord,0),sd*(s?5:8),{vol:.17*A,a:.01});
    if(sec===1||sec===3){if(s===0||s===10||(s===7&&rnd(1)>.55))kick(bus,t,.5*A);if(s===4||s===12)snare(bus,t,.15*A,1)}
    if(sec!==0&&s%2===0&&rnd(2)>.15)hat(bus,t,(s%4?.03:.05)*A);
    if((sec===1||(sec===2&&bar%2))&&s%2===0&&rnd(3)>.6)tone(bus,t,mel(T,chord,rnd(4),2),sd*3,{vol:.07*A,cut:3000});
    if(rnd(5)>.72)crackle(bus,c.t,.02);
  },
  synth(T,c){const{t,s,sec,chord,amp:A,bus,sd,rnd}=c;
    if(s%2===0)tone(bus,t,dm(T,chord,0)+(s%4===2&&rnd(1)>.5?12:0),sd*1.7,{type:'sawtooth',vol:.05*A,cut:sec===1?1000:650});
    if(s===0)chordN(T,chord,3,1).forEach(m=>{tone(bus,t,m,sd*16,{type:'sawtooth',vol:.016*A,a:.3,sus:true,cut:1700,detune:-9});tone(bus,t,m,sd*16,{type:'sawtooth',vol:.016*A,a:.3,sus:true,cut:1700,detune:9})});
    if(sec===1||sec===3){if(s===0||s===8)kick(bus,t,.6*A);if(s===4||s===12)snare(bus,t,.26*A,1.7)}
    if(sec!==0&&s%2===0)hat(bus,t,.035*A);
    if(sec===1&&s%2===0&&rnd(3)>.35)tone(bus,t,mel(T,chord,rnd(4),2),sd*2.5,{type:'square',vol:.028*A,cut:2600});
    if(sec===2&&s%2===0){const ch=chordN(T,chord,3,2);tone(bus,t,ch[(s/2)%3],sd*3,{type:'triangle',vol:.05*A})}
  },
  pop(T,c){const{t,s,sec,chord,amp:A,bus,sd,rnd}=c;
    if(s===0||s===6||s===10)chordN(T,chord,3,1).forEach(m=>tone(bus,t,m,sd*5,{type:'triangle',vol:.04*A,cut:2400}));
    if([0,6,8,14].includes(s))tone(bus,t,dm(T,chord,0),sd*2,{type:'triangle',vol:.16*A});
    if(sec===1||sec===3){if(s===0||s===6||s===8)kick(bus,t,.55*A);if(s===4||s===12)snare(bus,t,.2*A,1.2);if(s%2===0)hat(bus,t,.03*A)}
    if(sec===2&&(s===4||s===12))snare(bus,t,.08*A,.6);
    if((sec===1||sec===2)&&s%2===0&&rnd(3)>.42){const m=mel(T,chord,rnd(4),2);tone(bus,t,m,sd*2.6,{type:'triangle',vol:.055*A});tone(bus,t,m+12,sd*2,{vol:.015*A})}
  },
  amb(T,c){const{t,s,sec,chord,amp:A,bus,sd,rnd,bar}=c;
    if(s===0&&bar%2===0)chordN(T,chord,4,1).forEach(m=>{tone(bus,t,m,sd*32,{vol:.03*A,a:1.4,sus:true});tone(bus,t,m+12,sd*32,{type:'triangle',vol:.008*A,a:2,sus:true,cut:1800})});
    if(s===0&&bar%4===0)tone(bus,t,dm(T,0,0),sd*64,{vol:.06*A,a:2,sus:true});
    if(rnd(1)>(sec===1?.86:.93)){const m=mel(T,chord,rnd(2),3);tone(bus,t,m,2.6,{vol:.032*A,a:.005});tone(bus,t,m+19,1.2,{vol:.006*A})}
  },
  house(T,c){const{t,s,sec,chord,amp:A,bus,sd,rnd,bar}=c;
    if(sec!==2&&s%4===0&&(sec!==0||bar>=2))kick(bus,t,.62*A);
    if(sec===1&&(s===4||s===12))snare(bus,t,.15*A,.8);
    if(sec!==0&&s%4===2)hat(bus,t,.06*A,true);
    if(s%2===1)hat(bus,t,.018*A);
    if(sec!==0&&s%4===2)tone(bus,t,dm(T,chord,0),sd*1.6,{type:'sawtooth',vol:.08*A,cut:520,q:3});
    if(sec!==0&&[3,6,10,13].includes(s)&&rnd(s)>.35)chordN(T,chord,3,1).forEach(m=>tone(bus,t,m,sd*1.3,{type:'square',vol:.022*A,cut:1900}));
    if(sec===2&&s===0)chordN(T,chord,4,1).forEach(m=>tone(bus,t,m,sd*16,{type:'sawtooth',vol:.016*A,a:.5,sus:true,cut:1200}));
  },
  chip(T,c){const{t,s,sec,chord,amp:A,bus,sd,rnd}=c;
    if(s%2===0)tone(bus,t,dm(T,chord,s%4===0?0:4,0),sd*1.6,{type:'triangle',vol:.15*A});
    if(sec===1&&rnd(3)>.4)tone(bus,t,mel(T,chord,rnd(4),2),sd*1.8,{type:'square',vol:.024*A});
    if(sec!==1){const ch=chordN(T,chord,3,2);tone(bus,t,ch[s%3],sd*.9,{type:'square',vol:.014*A})}
    if(sec===1||sec===3){if(s%8===0)kick(bus,t,.45*A);if(s%8===4)noiseHit(bus,t,.16*A,.09,'highpass',1800)}
    if(s%2===0&&sec!==0)noiseHit(bus,t,.03*A,.02,'highpass',8000);
  }
};
function playStep(T,step,t,bus,sd){
  const bar=step>>4,s=step&15,B=T.bars;
  const sec=bar<4?0:bar>=B-4?3:(((bar-4)>>3)%3===2?2:1);
  let amp=1;if(sec===3)amp=Math.max(.04,1-(step-(B-4)*16)/64);if(bar<2)amp=.55+.45*(step/32);
  const chord=T.prog[Math.floor(bar/T.cb)%T.prog.length];
  const rnd=k=>fr(T.seed,(bar%4)+sec*10,s*7+k);
  GEN[T.G.k](T,{t,s,bar,sec,chord,amp,bus,sd,rnd});
}
const E={track:null,offset:0,playing:false,bus:null,src:null,timer:null,startTime:0,
  play(T,offset){ensureCtx();this.halt();this.track=T;this.offset=offset||0;
    this.bus=AC.createGain();this.bus.connect(MASTER);this.startTime=AC.currentTime+.06;this.playing=true;
    if(T.buffer){const src=AC.createBufferSource();src.buffer=T.buffer;src.connect(this.bus);src.start(this.startTime,this.offset);this.src=src}
    else{this.sd=60/T.bpm/4;this.step=Math.ceil(this.offset/this.sd-1e-6);this.next=this.startTime+(this.step*this.sd-this.offset);
      this.timer=setInterval(()=>this.sched(),25);this.sched()}
  },
  sched(){const ahead=document.hidden?1.6:.15;const T=this.track;
    while(this.next<AC.currentTime+ahead&&this.step<T.steps){playStep(T,this.step,this.next,this.bus,this.sd);this.step++;this.next+=this.sd}},
  pos(){if(!this.track)return 0;if(!this.playing)return this.offset;return Math.max(this.offset,this.offset+AC.currentTime-this.startTime)},
  halt(){if(this.timer){clearInterval(this.timer);this.timer=null}
    if(this.src){try{this.src.stop()}catch(e){}this.src=null}
    if(this.bus){const b=this.bus;b.gain.setTargetAtTime(0,AC.currentTime,.015);setTimeout(()=>b.disconnect(),250);this.bus=null}},
  pause(){this.offset=this.pos();this.playing=false;this.halt()},
  setOffset(o){this.offset=o}
};

/* ============ state, auth & social ============ */
const KEY='kiwify.v1';
const S={likes:new Set(),playlists:[],recent:[],volume:.75,muted:false,shuffle:false,repeat:'off',panel:true,vizMode:'bars',eq:[0,0,0,0,0],theme:(()=>{try{return localStorage.getItem('kiwify.theme')==='light'?'light':'dark'}catch(e){return 'dark'}})(),edits:{songs:{},artists:{},albums:{}}};
const API='api/api.php';
const SB_URL='https://sunygyjszqfxcwkatqdn.supabase.co';
const SB_KEY='sb_publishable_fPDEu2gae27T40AvFBtRxw_XvGQe53w';
const SB_TABLE='gelombang_users';
const SB_SONGS='kiwify_songs';
const SB_STICKERS='kiwify_stickers';
const SB_BUCKET='songs';
const SB_USER_KEY='kiwify.sb_user.v1';
let SERVER=false,USER=null,USERS=[],MESSAGES=[],CHAT_WITH=null,USE_SB=false;

function sbHeaders(extra={}){
  return {'apikey':SB_KEY,'Authorization':'Bearer '+SB_KEY,'Content-Type':'application/json',...extra};
}
async function sbHash(pw){
  const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(pw));
  return Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,'0')).join('');
}
function sbLoadUser(){
  try{
    const u=JSON.parse(localStorage.getItem(SB_USER_KEY)||'null');
    if(!u||!u.id||!u.username)return null;
    return {id:u.id,username:u.username,bio:u.bio||'',avatar:u.avatar||''};
  }catch(e){return null}
}
function sbSaveUser(u){
  try{
    if(u)localStorage.setItem(SB_USER_KEY,JSON.stringify({id:u.id,username:u.username,bio:u.bio||'',avatar:u.avatar||''}));
    else localStorage.removeItem(SB_USER_KEY);
  }catch(e){}
}
function extractProfile(row){
  if(!row)return {bio:'',avatar:''};
  const stProf=(row.state&&typeof row.state==='object'&&row.state._profile)||{};
  return {
    bio:typeof row.bio==='string'?row.bio:(stProf.bio||''),
    avatar:typeof row.avatar==='string'?row.avatar:(stProf.avatar||'')
  };
}
async function sbReq(path,opts={}){
  const ctl=typeof AbortController!=='undefined'?new AbortController():null;
  const to=ctl?setTimeout(()=>ctl.abort(),15000):null;
  let r;
  try{r=await fetch(`${SB_URL}/rest/v1/${path}`,{cache:'no-store',...opts,signal:ctl?ctl.signal:undefined,headers:sbHeaders(opts.headers||{})})}
  catch(e){throw new Error(e&&e.name==='AbortError'?'Koneksi lambat, coba lagi.':(e&&e.message)||'Gagal terhubung')}
  finally{if(to)clearTimeout(to)}
  let j=null;try{j=await r.json()}catch(e){}
  if(!r.ok)throw new Error((j&&(j.message||j.error))||('HTTP '+r.status));
  return j;
}

async function api(action,opts={}){
  if(action==='ping'){
    try{
      const r=await fetch(API+'?action=ping',{cache:'no-store'});
      if(r.ok){const d=await r.json();if(d&&d.ok){USE_SB=false;return d}}
    }catch(e){}
    USE_SB=true;
    return {ok:true,cloud:'supabase',user:sbLoadUser()};
  }

  if(!USE_SB){
    const r=await fetch(API+'?action='+action,opts);let data=null;
    try{data=await r.json()}catch(e){throw new Error('Respon server bukan JSON (status '+r.status+')')}
    if(!r.ok||data&&data.ok===false)throw new Error(data&&data.error||'Server error '+r.status);
    return data;
  }

  const body=opts&&typeof opts.body==='string'&&opts.body?JSON.parse(opts.body):{};

  if(action==='register'){
    const username=String(body.username||'').trim();
    const password=String(body.password||'');
    if(!/^[a-zA-Z0-9_]{3,24}$/.test(username))throw new Error('Username harus 3–24 karakter (huruf, angka, atau _).');
    if(password.length<4)throw new Error('Password minimal 4 karakter.');
    const exists=await sbReq(`${SB_TABLE}?select=id,username&username=ilike.${encodeURIComponent(username)}`);
    if(Array.isArray(exists)&&exists.length>0)throw new Error('Username sudah digunakan.');
    const password_hash=await sbHash(password);
    const created=await sbReq(SB_TABLE,{method:'POST',headers:{'Prefer':'return=representation'},body:JSON.stringify({username,password_hash,state:{_profile:{bio:'',avatar:''}}})});
    const row=Array.isArray(created)?created[0]:created;
    const prof=extractProfile(row);
    const u={id:row.id,username:row.username,bio:prof.bio,avatar:prof.avatar};
    sbSaveUser(u);
    return {ok:true,user:u};
  }

  if(action==='login'){
    const username=String(body.username||'').trim();
    const password=String(body.password||'');
    let rows=null;
    try{
      rows=await sbReq(`${SB_TABLE}?select=id,username,password_hash,bio,avatar,state&username=ilike.${encodeURIComponent(username)}`);
    }catch(e){
      rows=await sbReq(`${SB_TABLE}?select=id,username,password_hash,state&username=ilike.${encodeURIComponent(username)}`);
    }
    const ph=await sbHash(password);
    const match=(rows||[]).find(r=>r.password_hash===ph);
    if(!match)throw new Error('Username atau password salah.');
    const prof=extractProfile(match);
    const u={id:match.id,username:match.username,bio:prof.bio,avatar:prof.avatar};
    sbSaveUser(u);
    return {ok:true,user:u};
  }

  if(action==='logout'){
    sbSaveUser(null);
    return {ok:true};
  }

  if(action==='update_profile'){
    const u=sbLoadUser();
    if(!u)throw new Error('Silakan masuk terlebih dahulu.');
    const bio=String(body.bio??'').trim().slice(0,160);
    const avatar=String(body.avatar??'');
    if(avatar&&avatar.length>350000)throw new Error('Ukuran foto profil terlalu besar. Pilih gambar lain.');
    const nowIso=new Date().toISOString();
    let curState={};
    try{
      const rows=await sbReq(`${SB_TABLE}?select=state&id=eq.${encodeURIComponent(u.id)}`);
      if(rows&&rows[0]&&rows[0].state&&typeof rows[0].state==='object')curState=rows[0].state;
    }catch(e){}
    const nextState={...curState,_profile:{bio,avatar}};
    try{
      await sbReq(`${SB_TABLE}?id=eq.${encodeURIComponent(u.id)}`,{
        method:'PATCH',
        headers:{'Prefer':'return=minimal'},
        body:JSON.stringify({bio,avatar,state:nextState,updated_at:nowIso})
      });
    }catch(e){
      await sbReq(`${SB_TABLE}?id=eq.${encodeURIComponent(u.id)}`,{
        method:'PATCH',
        headers:{'Prefer':'return=minimal'},
        body:JSON.stringify({state:nextState,updated_at:nowIso})
      });
    }
    const updatedUser={...u,bio,avatar};
    sbSaveUser(updatedUser);
    return {ok:true,user:updatedUser};
  }

  if(action==='state'){
    const u=sbLoadUser();
    if(!u)return {ok:true,state:null};
    let rows=null;
    try{
      rows=await sbReq(`${SB_TABLE}?select=bio,avatar,state&id=eq.${encodeURIComponent(u.id)}`);
    }catch(e){
      rows=await sbReq(`${SB_TABLE}?select=state&id=eq.${encodeURIComponent(u.id)}`);
    }
    const row=rows&&rows[0]?rows[0]:null;
    if(row&&USER&&String(USER.id)===String(u.id)){
      const prof=extractProfile(row);
      USER={...USER,bio:prof.bio,avatar:prof.avatar};
      sbSaveUser(USER);
    }
    const st=row?row.state:null;
    return {ok:true,state:st&&Object.keys(st).length>0?st:null};
  }

  if(action==='save'){
    const u=sbLoadUser();
    if(!u)return {ok:true};
    const payload={...body,_profile:{bio:(USER&&USER.bio)||u.bio||'',avatar:(USER&&USER.avatar)||u.avatar||''}};
    await sbReq(`${SB_TABLE}?id=eq.${encodeURIComponent(u.id)}`,{
      method:'PATCH',
      headers:{'Prefer':'return=minimal'},
      body:JSON.stringify({state:payload,updated_at:new Date().toISOString()})
    });
    return {ok:true};
  }

  if(action==='users'){
    let rows=null;
    try{
      rows=await sbReq(`${SB_TABLE}?select=id,username,bio,avatar,last_seen,updated_at&limit=200`);
    }catch(e){
      try{
        rows=await sbReq(`${SB_TABLE}?select=id,username,state,last_seen,updated_at&limit=200`);
      }catch(e2){
        rows=await sbReq(`${SB_TABLE}?select=id,username,updated_at&limit=100`);
      }
    }
    const normalized=(rows||[]).map(r=>{
      const prof=extractProfile(r);
      return {id:r.id,username:r.username,bio:prof.bio,avatar:prof.avatar,last_seen:r.last_seen,updated_at:r.updated_at};
    });
    return {ok:true,users:normalized};
  }

  if(action==='users_presence'){
    const rows=await sbReq(`${SB_TABLE}?select=id,last_seen,updated_at&limit=200`).catch(()=>sbReq(`${SB_TABLE}?select=id,updated_at&limit=200`));
    return {ok:true,users:rows||[]};
  }

  if(action==='heartbeat'){
    const u=sbLoadUser();
    if(!u)return {ok:true};
    const nowIso=new Date().toISOString();
    try{
      await sbReq(`${SB_TABLE}?id=eq.${encodeURIComponent(u.id)}`,{
        method:'PATCH',
        headers:{'Prefer':'return=minimal'},
        body:JSON.stringify({last_seen:nowIso,updated_at:nowIso})
      });
    }catch(e){
      try{
        await sbReq(`${SB_TABLE}?id=eq.${encodeURIComponent(u.id)}`,{
          method:'PATCH',
          headers:{'Prefer':'return=minimal'},
          body:JSON.stringify({updated_at:nowIso})
        });
      }catch(e2){}
    }
    return {ok:true,last_seen:nowIso};
  }

  if(action==='mark_read'){
    const u=sbLoadUser();
    const peerId=String(body.peerId||'').trim();
    if(!u||!peerId)return {ok:true};
    const nowIso=new Date().toISOString();
    try{
      await sbReq(`gelombang_messages?from_id=eq.${encodeURIComponent(peerId)}&to_id=eq.${encodeURIComponent(u.id)}&read_at=is.null`,{
        method:'PATCH',
        headers:{'Prefer':'return=minimal'},
        body:JSON.stringify({read_at:nowIso,delivered_at:nowIso})
      });
    }catch(e){}
    return {ok:true,read_at:nowIso};
  }

  if(action==='mark_delivered'){
    const u=sbLoadUser();
    if(!u)return {ok:true};
    const nowIso=new Date().toISOString();
    try{
      await sbReq(`gelombang_messages?to_id=eq.${encodeURIComponent(u.id)}&delivered_at=is.null`,{
        method:'PATCH',
        headers:{'Prefer':'return=minimal'},
        body:JSON.stringify({delivered_at:nowIso})
      });
    }catch(e){}
    return {ok:true};
  }

  if(action==='songs'){
    try{
      const rows=await sbReq(`${SB_SONGS}?select=*&order=created_at.asc&limit=500`);
      return (rows||[]).map(r=>({id:r.id,file:r.path,url:r.url,title:r.title,artist:r.artist,
        duration:r.duration,uploaderId:r.uploader_id||'',uploader:r.uploader||'',uploaded:r.created_at}));
    }catch(e){return []}
  }

  if(action==='upload'){
    const u=sbLoadUser();
    if(!u)throw new Error('Silakan masuk terlebih dahulu.');
    const fd=opts.body;
    const f=fd&&fd.get?fd.get('file'):null;
    if(!f)throw new Error('File tidak diterima.');
    if(f.size>50*1024*1024)throw new Error('Ukuran file maksimal 50 MB.');
    const ext=(f.name.split('.').pop()||'').toLowerCase();
    if(!['mp3','wav','ogg','m4a','aac','flac','opus','webm'].includes(ext))throw new Error('Format tidak didukung.');
    const id='s'+Array.from(crypto.getRandomValues(new Uint8Array(6))).map(b=>b.toString(16).padStart(2,'0')).join('');
    const path=id+'.'+ext;
    const MIME={mp3:'audio/mpeg',wav:'audio/wav',ogg:'audio/ogg',m4a:'audio/mp4',aac:'audio/aac',flac:'audio/flac',opus:'audio/ogg',webm:'audio/webm'};
    const up=await fetch(`${SB_URL}/storage/v1/object/${SB_BUCKET}/${path}`,{
      method:'POST',
      headers:{'apikey':SB_KEY,'Authorization':'Bearer '+SB_KEY,'Content-Type':f.type||MIME[ext]||'application/octet-stream','x-upsert':'false'},
      body:f
    });
    if(!up.ok){
      let j=null;try{j=await up.json()}catch(e){}
      const msg=(j&&(j.message||j.error))||('HTTP '+up.status);
      throw new Error(/bucket not found/i.test(msg)?'Bucket "'+SB_BUCKET+'" belum dibuat di Supabase.':/row-level security|policy|unauthorized/i.test(msg)?'Izin upload Supabase Storage belum diatur (jalankan SQL setup).':msg);
    }
    const url=`${SB_URL}/storage/v1/object/public/${SB_BUCKET}/${path}`;
    const base=f.name.replace(/\.[^.]+$/,'');
    const title=String(fd.get('title')||base).trim().slice(0,120)||base;
    const artist=String(fd.get('artist')||u.username).trim().slice(0,120)||u.username;
    const duration=Math.max(0,parseFloat(fd.get('duration'))||0);
    try{
      await sbReq(SB_SONGS,{method:'POST',headers:{'Prefer':'return=minimal'},
        body:JSON.stringify({id,path,url,title,artist,duration,size:f.size,uploader_id:String(u.id),uploader:u.username})});
    }catch(e){
      fetch(`${SB_URL}/storage/v1/object/${SB_BUCKET}/${path}`,{method:'DELETE',headers:{'apikey':SB_KEY,'Authorization':'Bearer '+SB_KEY}}).catch(()=>{});
      throw new Error('Gagal menyimpan data lagu: '+e.message+' (tabel '+SB_SONGS+' belum dibuat?)');
    }
    const shareTo=String(fd.get('shareTo')||'').trim();
    if(shareTo){
      try{
        const target=USERS.find(x=>String(x.id)===shareTo);
        await sbReq('gelombang_messages',{method:'POST',headers:{'Prefer':'return=minimal'},body:JSON.stringify({
          from_id:String(u.id),from_name:u.username,to_id:shareTo,to_name:target?target.username:'Pengguna',
          text:'Mengunggah lagu baru: '+title,song_id:id,song_title:title})});
      }catch(e){}
    }
    return {id,file:path,url,title,artist,duration,uploaderId:String(u.id),uploader:u.username};
  }

  if(action==='delete'){
    const u=sbLoadUser();
    if(!u)throw new Error('Silakan masuk terlebih dahulu.');
    const id=String(body.id||'');
    const rows=await sbReq(`${SB_SONGS}?select=id,path,uploader_id&id=eq.${encodeURIComponent(id)}`);
    const row=rows&&rows[0];
    if(!row)throw new Error('Lagu tidak ditemukan.');
    if(row.uploader_id&&String(row.uploader_id)!==String(u.id))throw new Error('Kamu hanya bisa menghapus lagu yang kamu unggah sendiri.');
    await fetch(`${SB_URL}/storage/v1/object/${SB_BUCKET}/${row.path}`,{method:'DELETE',headers:{'apikey':SB_KEY,'Authorization':'Bearer '+SB_KEY}}).catch(()=>{});
    await sbReq(`${SB_SONGS}?id=eq.${encodeURIComponent(id)}`,{method:'DELETE',headers:{'Prefer':'return=minimal'}});
    return {ok:true};
  }

  if(action==='messages'){
    const u=sbLoadUser();
    if(!u)return {ok:true,messages:[]};
    const uid=encodeURIComponent(u.id);
    const rows=await sbReq(`gelombang_messages?select=*&or=(from_id.eq.${uid},to_id.eq.${uid})&order=created_at.desc&limit=300`);
    const msgs=(rows||[]).slice().reverse().map(m=>({
      id:m.id,
      fromId:m.from_id,
      fromName:m.from_name,
      toId:m.to_id,
      toName:m.to_name,
      text:m.text||'',
      songId:m.song_id||'',
      songTitle:m.song_title||'',
      deliveredAt:m.delivered_at||null,
      readAt:m.read_at||null,
      createdAt:m.created_at,
      ts:Math.floor(new Date(m.created_at).getTime()/1000)
    }));
    return {ok:true,messages:msgs};
  }

  if(action==='send_msg'){
    const u=sbLoadUser();
    if(!u)throw new Error('Silakan masuk terlebih dahulu.');
    const toId=String(body.toId||'').trim();
    const text=String(body.text||'').trim().slice(0,500);
    const songId=String(body.songId||'').trim();
    const songTitle=String(body.songTitle||'').trim();
    if(!toId)throw new Error('Penerima belum dipilih.');
    if(!text&&!songId)throw new Error('Tulis pesan atau pilih lagu terlebih dahulu.');
    const target=USERS.find(x=>String(x.id)===toId);
    const peerOnline=target?isUserOnline(target):false;
    const nowIso=new Date().toISOString();
    const basePayload={
      from_id:String(u.id),
      from_name:u.username,
      to_id:toId,
      to_name:target?target.username:'Pengguna',
      text,
      song_id:songId,
      song_title:songTitle
    };
    let created=null;
    try{
      created=await sbReq('gelombang_messages',{
        method:'POST',
        headers:{'Prefer':'return=representation'},
        body:JSON.stringify(peerOnline?{...basePayload,delivered_at:nowIso}:basePayload)
      });
    }catch(e){
      created=await sbReq('gelombang_messages',{
        method:'POST',
        headers:{'Prefer':'return=representation'},
        body:JSON.stringify(basePayload)
      });
    }
    const m=Array.isArray(created)?created[0]:created;
    return {
      ok:true,
      message:{
        id:m.id,
        fromId:m.from_id,
        fromName:m.from_name,
        toId:m.to_id,
        toName:m.to_name,
        text:m.text||'',
        songId:m.song_id||'',
        songTitle:m.song_title||'',
        deliveredAt:m.delivered_at||(peerOnline?nowIso:null),
        readAt:m.read_at||null,
        createdAt:m.created_at,
        ts:Math.floor(new Date(m.created_at).getTime()/1000)
      }
    };
  }

  if(action==='stickers'){
    const u=sbLoadUser();
    const sel='select=id,owner_id,owner_name,name,image,created_at';
    const okId=x=>/^[A-Za-z0-9_]{1,40}$/.test(x);
    let q;
    if(Array.isArray(body.ids)&&body.ids.length){q=`${SB_STICKERS}?${sel}&id=in.(${body.ids.filter(okId).slice(0,40).join(',')})`}
    else if(body.scope==='mine'){if(!u)return {ok:true,stickers:[]};q=`${SB_STICKERS}?${sel}&owner_id=eq.${encodeURIComponent(u.id)}&order=created_at.desc&limit=100`}
    else q=`${SB_STICKERS}?${sel}&order=created_at.desc&limit=40`;
    const rows=await sbReq(q);
    return {ok:true,stickers:(rows||[]).map(r=>({id:r.id,ownerId:r.owner_id,owner:r.owner_name||'',name:r.name||'',image:r.image}))};
  }

  if(action==='sticker_add'){
    const u=sbLoadUser();
    if(!u)throw new Error('Silakan masuk terlebih dahulu.');
    const image=String(body.image||'');
    if(!/^data:image\/(png|webp|jpeg);base64,[A-Za-z0-9+/=]+$/.test(image)||image.length>200000)throw new Error('Gambar stiker tidak valid atau terlalu besar.');
    const mine=await sbReq(`${SB_STICKERS}?select=id&owner_id=eq.${encodeURIComponent(u.id)}&limit=100`);
    if((mine||[]).length>=60)throw new Error('Batas 60 stiker per pengguna. Hapus sebagian dulu.');
    const id='st'+Array.from(crypto.getRandomValues(new Uint8Array(6))).map(b=>b.toString(16).padStart(2,'0')).join('');
    const name=String(body.name||'').trim().slice(0,30);
    await sbReq(SB_STICKERS,{method:'POST',headers:{'Prefer':'return=minimal'},body:JSON.stringify({id,owner_id:String(u.id),owner_name:u.username,name,image})});
    return {ok:true,sticker:{id,ownerId:String(u.id),owner:u.username,name,image}};
  }

  if(action==='sticker_delete'){
    const u=sbLoadUser();
    if(!u)throw new Error('Silakan masuk terlebih dahulu.');
    const id=String(body.id||'');
    if(!/^[A-Za-z0-9_]{1,40}$/.test(id))throw new Error('ID stiker tidak valid.');
    await sbReq(`${SB_STICKERS}?id=eq.${encodeURIComponent(id)}&owner_id=eq.${encodeURIComponent(u.id)}`,{method:'DELETE',headers:{'Prefer':'return=minimal'}});
    return {ok:true};
  }

  if(action==='delete_msg'){
    const u=sbLoadUser();
    if(!u)throw new Error('Silakan masuk terlebih dahulu.');
    const id=String(body.id||'').trim();
    if(!id||id.startsWith('tmp_'))throw new Error('Pesan belum terkirim.');
    const del=await sbReq(`gelombang_messages?id=eq.${encodeURIComponent(id)}&from_id=eq.${encodeURIComponent(u.id)}`,{method:'DELETE',headers:{'Prefer':'return=representation'}});
    if(!Array.isArray(del)||!del.length)throw new Error('Pesan tidak bisa dihapus (jalankan supabase-meta.sql terbaru).');
    return {ok:true};
  }

  if(action==='call_signal'){
    const u=sbLoadUser()||USER;
    if(!u||!u.id)return {ok:true};
    const toId=String(body.toId||'').trim();
    const signal=body.signal||null;
    if(!toId||!signal)return {ok:true};
    await sbReq('call_signals',{
      method:'POST',
      headers:{'Prefer':'return=minimal'},
      body:JSON.stringify({
        from_id:String(u.id),
        to_id:toId,
        signal:{...signal,fromId:String(u.id)}
      })
    });
    return {ok:true};
  }

  if(action==='call_poll'){
    const u=sbLoadUser()||USER;
    if(!u||!u.id)return {ok:true,signals:[]};
    const me=encodeURIComponent(String(u.id));
    const rows=await sbReq(`call_signals?select=id,from_id,signal&to_id=eq.${me}&order=id.asc&limit=30`);
    const list=Array.isArray(rows)?rows:[];
    if(list.length){
      const ids=list.map(r=>r.id).filter(x=>x!==undefined&&x!==null);
      if(ids.length){
        await sbReq(`call_signals?id=in.(${ids.join(',')})`,{
          method:'DELETE',
          headers:{'Prefer':'return=minimal'}
        }).catch(()=>{});
      }
    }
    return {
      ok:true,
      signals:list.map(r=>({
        id:r.id,
        fromId:String((r.signal&&r.signal.fromId)||r.from_id||''),
        ...(r.signal||{})
      }))
    };
  }

  return {ok:true};

}
function addServerSong(s){
  const t={id:s.id,title:s.title,artist:s.artist||'File lokal',album:s.uploader?('Unggahan '+s.uploader):'Komunitas',genre:'Lokal',dur:+s.duration||0,
    url:s.url||('music/'+encodeURIComponent(s.file)),hue:hash(s.id)%360,style:1,local:true,server:true,
    uploaderId:s.uploaderId||'',uploader:s.uploader||''};
  if(!BY.has(t.id))LOCAL.push(t);BY.set(t.id,t);rebuildCatalog();return t;
}
function readLocal(){try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}}
function applyState(d){
  S.likes=new Set();S.playlists=[];S.recent=[];if(!SERVER)S.edits=normEdits(d&&d.edits);
  if(d){S.likes=new Set((d.likes||[]).filter(get));S.playlists=(d.playlists||[]).filter(p=>p.id!=='pfokus'&&p.id!=='pmalam').map(p=>({...p,tracks:p.tracks.filter(get)}));
    S.recent=(d.recent||[]).filter(get);['volume','muted','shuffle','repeat','panel','vizMode','eq','theme'].forEach(k=>{if(k in d)S[k]=d[k]})}
  else{S.playlists=[]}
  if(!Array.isArray(S.eq)||S.eq.length!==5)S.eq=[0,0,0,0,0];
  if(window.innerWidth<=1100)S.panel=false;
  applyTheme();rebuildCatalog();
}
function editsForSave(){
  if(SERVER)return {songs:{},artists:{},albums:{}}; // dengan server: disimpan bersama lewat metaPush
  const E=S.edits,songs={};
  Object.keys(E.songs).forEach(id=>{if(!id.startsWith('u'))songs[id]=E.songs[id]});
  return {songs,artists:E.artists,albums:E.albums};
}
let saveT;
function save(){
  const keep=i=>!i.startsWith('u');
  const d={likes:[...S.likes].filter(keep),playlists:S.playlists.map(p=>({...p,tracks:p.tracks.filter(keep)})),recent:S.recent.filter(keep),
    volume:S.volume,muted:S.muted,shuffle:S.shuffle,repeat:S.repeat,panel:S.panel,vizMode:S.vizMode,eq:S.eq,theme:S.theme,edits:editsForSave()};
  if(!USER){try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){toast('Penyimpanan browser penuh, perubahan foto mungkin tidak tersimpan')}}
  if(SERVER){clearTimeout(saveT);saveT=setTimeout(()=>{
    api('save',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)}).catch(err=>toast('Gagal menyimpan ke server: '+err.message))},400)}
}
function uploaderAv(t){
  const u=USERS.find(x=>String(x.id)===String(t.uploaderId));
  return u&&u.avatar?`<img class="uploader-av" src="${esc(u.avatar)}" alt="">`:'';
}
function renderUserAvatar(u,cls='chat-avatar'){
  const name=(u&&u.username)||'?';
  const av=(u&&u.avatar)||'';
  if(av){
    return `<img class="${cls} has-img" src="${esc(av)}" alt="${esc(name)}">`;
  }
  return `<span class="${cls}">${esc(name[0].toUpperCase())}</span>`;
}
function renderAuthBtn(){
  const b=$('#btn-auth');if(!b)return;
  if(USER){
    b.className='user-pill logged';
    b.title='Lihat & edit profil';
    const avHtml=USER.avatar
      ?`<img class="user-pill-av" src="${esc(USER.avatar)}" alt="">`
      :`<span class="user-dot"></span>`;
    b.innerHTML=`${avHtml}<span>${esc(USER.username)}</span>`;
  }else{
    b.className='user-pill';
    b.title='Masuk atau daftar akun';
    b.textContent='Masuk';
  }
}
let chatPollTimer=null,chatPollBusy=false,chatRtWs=null,chatRtReconnect=null,presenceTimer=null;
const ONLINE_WINDOW_MS=25000;
function getUserLastSeenTs(u){
  if(!u)return 0;
  const raw=u.last_seen||u.lastSeen||u.updated_at||u.updatedAt;
  if(!raw)return 0;
  const t=new Date(raw).getTime();
  return Number.isFinite(t)?t:0;
}
function isUserOnline(u){
  if(!u)return false;
  if(USER&&String(u.id)===String(USER.id))return !document.hidden;
  const ts=getUserLastSeenTs(u);
  return ts>0&&(Date.now()-ts)<=ONLINE_WINDOW_MS;
}
function fmtLastSeen(u){
  if(!u)return '';
  if(isUserOnline(u))return 'Online';
  const ts=getUserLastSeenTs(u);
  if(!ts)return 'Offline';
  const diff=Math.max(1,Math.floor((Date.now()-ts)/1000));
  if(diff<60)return 'Terakhir dilihat baru saja';
  const mins=Math.floor(diff/60);
  if(mins<60)return `Terakhir dilihat ${mins} mnt lalu`;
  const d=new Date(ts),now=new Date();
  const timeStr=d.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});
  if(d.toDateString()===now.toDateString())return `Terakhir dilihat hari ini ${timeStr}`;
  const yest=new Date(now.getTime()-86400000);
  if(d.toDateString()===yest.toDateString())return `Terakhir dilihat kemarin ${timeStr}`;
  const dateStr=d.toLocaleDateString('id-ID',{day:'numeric',month:'short'});
  return `Terakhir dilihat ${dateStr}, ${timeStr}`;
}
function getMsgTickInfo(m,peer){
  // Centang 2 biru = dibaca, Centang 2 abu = online namun belum dibaca, Centang 1 = offline
  if(m.readAt){
    return {ticks:'✓✓',cls:'read',title:'Dibaca'};
  }
  const peerOnline=peer?isUserOnline(peer):false;
  if(m.deliveredAt||peerOnline){
    return {ticks:'✓✓',cls:'delivered',title:'Online · Belum dibaca'};
  }
  return {ticks:'✓',cls:'sent',title:'Terkirim · Penerima offline'};
}
function msgKey(m){
  if(!m)return '';
  return String(m.id||(m.fromId||'')+'|'+(m.toId||'')+'|'+(m.ts||m.createdAt||'')+'|'+(m.text||'')+'|'+(m.songId||''));
}
function msgSig(m){
  return `${msgKey(m)}|${m.deliveredAt||''}|${m.readAt||''}`;
}
function mergeMessages(incoming){
  const map=new Map();
  MESSAGES.forEach(m=>{if(m)map.set(msgKey(m),m)});
  (incoming||[]).forEach(m=>{
    if(!m)return;
    const k=msgKey(m);
    const prev=map.get(k);
    if(prev){
      map.set(k,{
        ...prev,
        ...m,
        deliveredAt:m.deliveredAt||prev.deliveredAt||null,
        readAt:m.readAt||prev.readAt||null
      });
    }else{
      map.set(k,m);
    }
  });
  const merged=[...map.values()].sort((a,b)=>(a.ts||0)-(b.ts||0));
  const changed=merged.length!==MESSAGES.length||merged.some((m,i)=>msgSig(m)!==msgSig(MESSAGES[i]));
  MESSAGES=merged;
  return changed;
}
function replaceMessages(fresh,startedAt){
  const old=new Map(MESSAGES.map(m=>[msgKey(m),m]));
  const merged=(fresh||[]).map(m=>{const p=old.get(msgKey(m));return p?{...m,deliveredAt:m.deliveredAt||p.deliveredAt||null,readAt:m.readAt||p.readAt||null}:m});
  const have=new Set(merged.map(msgKey));
  const cut=Math.floor((startedAt||Date.now())/1000)-3;
  MESSAGES.forEach(m=>{if(!have.has(msgKey(m))&&(m._pending||(m.ts||0)>=cut))merged.push(m)});
  merged.sort((a,b)=>(a.ts||0)-(b.ts||0));
  const changed=merged.length!==MESSAGES.length||merged.some((m,i)=>msgSig(m)!==msgSig(MESSAGES[i]));
  MESSAGES=merged;
  return changed;
}
async function pingPresence(){
  if(!SERVER||!USER)return;
  try{
    const res=await api('heartbeat',{method:'POST'});
    if(res&&res.last_seen){
      const me=USERS.find(x=>String(x.id)===String(USER.id));
      if(me)me.last_seen=res.last_seen;
    }
  }catch(e){}
}
async function markThreadRead(peerId){
  if(!SERVER||!USER||!peerId)return;
  const unread=MESSAGES.filter(m=>String(m.fromId)===String(peerId)&&String(m.toId)===String(USER.id)&&!m.readAt);
  if(!unread.length)return;
  const nowIso=new Date().toISOString();
  unread.forEach(m=>{m.readAt=nowIso;if(!m.deliveredAt)m.deliveredAt=nowIso});
  try{
    await api('mark_read',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({peerId})});
  }catch(e){}
}
function refreshChatView(forceScroll=false){
  if(view.type!=='messages')return;
  const inp=$('#chat-input');
  const sel=$('#chat-song');
  const draft=inp?inp.value:'';
  const songDraft=sel?sel.value:'';
  const wasFocused=inp&&document.activeElement===inp;
  const feedBefore=$('#chat-feed');
  const nearBottom=forceScroll||!feedBefore||(feedBefore.scrollHeight-feedBefore.scrollTop-feedBefore.clientHeight<90);
  const feedTop=feedBefore?feedBefore.scrollTop:0;
  const listTop=($('#ck-list')||{}).scrollTop||0;
  const focId=document.activeElement&&(document.activeElement.id==='ck-q'||document.activeElement.id==='ck-find')?document.activeElement.id:'';
  renderMain(false);
  const newInp=$('#chat-input');
  const newSel=$('#chat-song');
  if(newSel&&songDraft)newSel.value=songDraft;
  if(newInp&&draft){newInp.value=draft}
  if(newInp&&wasFocused){newInp.focus()}
  const feedAfter=$('#chat-feed');
  if(feedAfter&&nearBottom)feedAfter.scrollTop=feedAfter.scrollHeight;
  else if(feedAfter)feedAfter.scrollTop=feedTop;
  const nl=$('#ck-list');if(nl)nl.scrollTop=listTop;
  if(focId){const fe=$('#'+focId);if(fe){fe.focus();try{fe.setSelectionRange(fe.value.length,fe.value.length)}catch(_){}}}
}
const NOTIF_MUTE_KEY='kiwify.notif.mute';
let NOTIF_KNOWN_IDS=new Set(),NOTIF_BOOTED=false,notifBannerTimer=null;

function isNotifMuted(peerId){
  try{
    if(localStorage.getItem(NOTIF_MUTE_KEY)==='1')return true;
    const mutedList=JSON.parse(localStorage.getItem('kiwify.chat.muted')||'[]');
    if(peerId&&Array.isArray(mutedList)&&mutedList.includes(String(peerId)))return true;
  }catch(e){}
  return false;
}

function playMsgChime(){
  try{
    ensureCtx();
    const now=AC.currentTime;
    [[880,0],[1174.66,0.11]].forEach(([freq,delay])=>{
      const osc=AC.createOscillator(),g=AC.createGain();
      osc.type='sine';osc.frequency.setValueAtTime(freq,now+delay);
      g.gain.setValueAtTime(0.0001,now+delay);
      g.gain.exponentialRampToValueAtTime(0.08,now+delay+0.02);
      g.gain.exponentialRampToValueAtTime(0.0001,now+delay+0.24);
      osc.connect(g);g.connect(AC.destination);
      osc.start(now+delay);osc.stop(now+delay+0.26);
    });
  }catch(e){}
}

function formatNotifPreview(m){
  let txt=String(m.text||'');
  txt=txt.replace(/^⟦r:[^⟧]+⟧/,'');
  if(/^⟦s:[^⟧]+⟧/.test(txt))return '🖼 Mengirim stiker';
  txt=txt.trim();
  if(txt)return txt;
  if(m.songId)return '🎵 '+(m.songTitle||'Membagikan lagu');
  return 'Pesan baru';
}

function showMsgBanner(m,senderName,bodyText){
  const old=document.querySelector('.msg-notif-banner');
  if(old)old.remove();
  clearTimeout(notifBannerTimer);
  const peer=USERS.find(u=>String(u.id)===String(m.fromId));
  const av=peer&&peer.avatar
    ?`<img class="msg-notif-av" src="${esc(peer.avatar)}" alt="">`
    :`<span class="msg-notif-av">${esc((senderName||'?').slice(0,1))}</span>`;
  const el=document.createElement('div');
  el.className='msg-notif-banner';
  el.innerHTML=`${av}<div class="msg-notif-body"><b>${esc(senderName)}</b><small>${esc(bodyText)}</small></div><span class="msg-notif-pill">Buka</span>`;
  el.onclick=()=>{
    el.remove();
    CHAT_WITH=String(m.fromId);
    go('messages');
  };
  document.body.appendChild(el);
  notifBannerTimer=setTimeout(()=>el.remove(),5500);
}

function notifyIncomingMessages(list){
  if(!USER||!Array.isArray(list)||!list.length)return;
  const uid=String(USER.id);
  const incoming=list.filter(m=>m&&String(m.toId)===uid&&String(m.fromId)!==uid);
  if(!incoming.length)return;
  const latest=incoming[incoming.length-1];
  const fromId=String(latest.fromId);
  const inSameRoom=view.type==='messages'&&String(CHAT_WITH)===fromId&&!document.hidden;
  if(inSameRoom||isNotifMuted(fromId))return;

  const peer=USERS.find(u=>String(u.id)===fromId);
  const senderName=(peer&&peer.username)||latest.fromName||'Pesan baru';
  const bodyText=formatNotifPreview(latest);

  playMsgChime();
  if(!document.hidden)showMsgBanner(latest,senderName,bodyText);

  if('Notification' in window&&Notification.permission==='granted'){
    const opts={
      body:bodyText,
      icon:(peer&&peer.avatar)||'icons/icon-192.png',
      badge:'icons/favicon.png',
      tag:'kiwify-msg-'+fromId,
      renotify:true,
      data:{peerId:fromId}
    };
    if('serviceWorker' in navigator&&navigator.serviceWorker.controller){
      navigator.serviceWorker.ready.then(reg=>reg.showNotification(senderName,opts)).catch(()=>{});
    }else{
      try{
        const n=new Notification(senderName,opts);
        n.onclick=()=>{window.focus();CHAT_WITH=fromId;go('messages');n.close()};
      }catch(e){}
    }
  }
}

function updateNotifBtn(){
  const btn=$('#btn-notif');
  if(!btn)return;
  const muted=isNotifMuted('');
  const granted=('Notification' in window)&&Notification.permission==='granted';
  const on=granted&&!muted;
  btn.innerHTML=`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${
    on
      ?'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>'
      :'<path d="M6 16V11a6 6 0 0 1 9-5.2M18 11v5l2 2H4M10 21h4M3 3l18 18"/>'
  }</svg>`;
  btn.classList.toggle('on',on);
  btn.title=on?'Notifikasi aktif (ketuk untuk bisukan)':'Aktifkan notifikasi pesan masuk';
}
async function syncSocial(){
  if(!SERVER)return;
  try{(await api('songs')).forEach(addServerSong)}catch(e){}
  try{USERS=(await api('users')).users||[]}catch(e){}
  if(USER){
    try{
      const fresh=(await api('messages')).messages||[];
      MESSAGES=fresh.slice().sort((a,b)=>(a.ts||0)-(b.ts||0));
      MESSAGES.forEach(m=>NOTIF_KNOWN_IDS.add(msgKey(m)));
      NOTIF_BOOTED=true;
      if(MESSAGES.some(m=>String(m.toId)===String(USER.id)&&!m.deliveredAt)){
        api('mark_delivered',{method:'POST'}).catch(()=>{});
      }
      if(view.type==='messages'&&CHAT_WITH){
        await markThreadRead(CHAT_WITH);
      }
    }catch(e){}
  }else{MESSAGES=[]}
}
async function pollMessages(){
  if(!SERVER||!USER||chatPollBusy)return;
  chatPollBusy=true;
  const startedAt=Date.now();
  try{
    const presSig=()=>USERS.map(u=>`${u.id}:${isUserOnline(u)}`).join('|');
    const prevPresence=presSig();
    const [msgRes,usrRes]=await Promise.all([
      api('messages').catch(()=>null),
      api(USE_SB?'users_presence':'users').catch(()=>null)
    ]);
    let needRefresh=false;
    if(usrRes&&Array.isArray(usrRes.users)){
      if(USE_SB){
        const byId=new Map(USERS.map(u=>[String(u.id),u]));let unknown=false;
        usrRes.users.forEach(p=>{const u=byId.get(String(p.id));if(!u)unknown=true;else{u.last_seen=p.last_seen;u.updated_at=p.updated_at}});
        if(unknown&&typeof usersLoad==='function')usersLoad(true);
      }else USERS=usrRes.users;
      if(presSig()!==prevPresence)needRefresh=true;
    }
    if(msgRes&&Array.isArray(msgRes.messages)){
      const brandNew=NOTIF_BOOTED?msgRes.messages.filter(m=>m&&!NOTIF_KNOWN_IDS.has(msgKey(m))):[];
      msgRes.messages.forEach(m=>{if(m)NOTIF_KNOWN_IDS.add(msgKey(m))});
      if(brandNew.length)notifyIncomingMessages(brandNew);
      if(replaceMessages(msgRes.messages,startedAt))needRefresh=true;
      if(MESSAGES.some(m=>String(m.toId)===String(USER.id)&&!m.deliveredAt)){
        api('mark_delivered',{method:'POST'}).catch(()=>{});
      }
      if(view.type==='messages'&&CHAT_WITH){
        const hasUnread=MESSAGES.some(m=>String(m.fromId)===String(CHAT_WITH)&&String(m.toId)===String(USER.id)&&!m.readAt);
        if(hasUnread){
          await markThreadRead(CHAT_WITH);
          needRefresh=true;
        }
      }
    }
    if(needRefresh)refreshChatView(false);
  }catch(e){}finally{
    chatPollBusy=false;
  }
}
function connectRealtimeChat(){
  if(typeof WebSocket==='undefined'||typeof SB_URL==='undefined'||typeof SB_KEY==='undefined')return;
  if(chatRtWs){try{chatRtWs.close()}catch(e){}chatRtWs=null}
  clearTimeout(chatRtReconnect);
  if(!SERVER||!USER)return;
  try{
    const wsUrl=SB_URL.replace(/^http/i,'ws')+'/realtime/v1/websocket?apikey='+encodeURIComponent(SB_KEY)+'&vsn=1.0.0';
    const ws=new WebSocket(wsUrl);
    chatRtWs=ws;
    ws.onopen=()=>{
      ws.send(JSON.stringify({
        topic:'realtime:public:gelombang_messages',
        event:'phx_join',
        payload:{config:{broadcast:{ack:false,self:false},presence:{key:''},postgres_changes:[{event:'*',schema:'public',table:'gelombang_messages'}]}},
        ref:'1'
      }));
    };
    ws.onmessage=ev=>{
      try{
        const msg=JSON.parse(ev.data);
        const rec=msg&&msg.payload&&msg.payload.data&&msg.payload.data.record;
        if(!rec||!USER)return;
        const uid=String(USER.id);
        if(String(rec.from_id)!==uid&&String(rec.to_id)!==uid)return;
        const parsed={
          id:rec.id,
          fromId:rec.from_id,
          fromName:rec.from_name,
          toId:rec.to_id,
          toName:rec.to_name,
          text:rec.text||'',
          songId:rec.song_id||'',
          songTitle:rec.song_title||'',
          deliveredAt:rec.delivered_at||null,
          readAt:rec.read_at||null,
          createdAt:rec.created_at,
          ts:Math.floor(new Date(rec.created_at||Date.now()).getTime()/1000)
        };
        const isFreshMsg=NOTIF_BOOTED&&!NOTIF_KNOWN_IDS.has(msgKey(parsed));
        NOTIF_KNOWN_IDS.add(msgKey(parsed));
        if(isFreshMsg)notifyIncomingMessages([parsed]);
        if(mergeMessages([parsed])){
          if(String(rec.to_id)===uid&&!rec.delivered_at){
            api('mark_delivered',{method:'POST'}).catch(()=>{});
          }
          if(view.type==='messages'&&String(rec.from_id)===String(CHAT_WITH)&&String(rec.to_id)===uid&&!rec.read_at){
            markThreadRead(CHAT_WITH);
          }
          refreshChatView(false);
        }
      }catch(e){}
    };
    ws.onclose=()=>{
      chatRtWs=null;
      if(SERVER&&USER)chatRtReconnect=setTimeout(connectRealtimeChat,2500);
    };
    ws.onerror=()=>{try{ws.close()}catch(e){}};
  }catch(e){}
}
function startChatPolling(){
  clearInterval(chatPollTimer);
  clearInterval(presenceTimer);
  connectRealtimeChat();
  pingPresence();
  presenceTimer=setInterval(()=>{
    if(!document.hidden)pingPresence();
  },10000);
  chatPollTimer=setInterval(()=>{
    if(!document.hidden)pollMessages();
  },3000);
}
function stopChatPolling(){
  clearInterval(chatPollTimer);chatPollTimer=null;
  clearInterval(presenceTimer);presenceTimer=null;
  clearTimeout(chatRtReconnect);chatRtReconnect=null;
  if(chatRtWs){try{chatRtWs.close()}catch(e){}chatRtWs=null}
}

/* ============ dynamic accent, theme & sleep timer ============ */
function applyDynamicAccent(t){
  const root=document.documentElement;
  if(!t){root.style.removeProperty('--accent');root.style.removeProperty('--accent-text');return}
  const isLight=root.dataset.theme==='light';
  root.style.setProperty('--accent',`hsl(${t.hue} 85% ${isLight?'52%':'62%'})`);
  root.style.setProperty('--accent-text',`hsl(${t.hue} 80% ${isLight?'36%':'68%'})`);
}
const isDay=()=>S.theme==='light';
function applyTheme(){
  const root=document.documentElement;
  const day=isDay();
  root.dataset.theme=day?'light':'dark';
  try{localStorage.setItem('kiwify.theme',day?'light':'dark')}catch(e){}
  const mc=document.querySelector('meta[name="theme-color"]');if(mc)mc.setAttribute('content',day?'#f3f0ea':'#15181d');
  const btn=$('#btn-theme');
  if(btn){btn.innerHTML=ic(day?'sun':'moon');
    const lbl=day?'Mode siang aktif — ketuk untuk mode malam':'Mode malam aktif — ketuk untuk mode siang';
    btn.title=lbl;btn.setAttribute('aria-label',lbl);btn.setAttribute('aria-pressed',day?'false':'true')}
  applyDynamicAccent(get(P.cur));
}
let sleepEnd=0,sleepTimer=null;
function setSleep(mins){
  clearInterval(sleepTimer);sleepTimer=null;sleepEnd=0;
  if(mins>0){
    sleepEnd=Date.now()+mins*60000;
    toast(`Timer tidur diatur: ${mins} menit`);
    sleepTimer=setInterval(()=>{
      if(sleepEnd-Date.now()<=0){
        clearInterval(sleepTimer);sleepTimer=null;sleepEnd=0;
        if(P.playing){E.pause();P.playing=false;refresh()}
        toast('Waktu tidur tiba. Pemutaran dijeda.');
      }
      updateSleepBtn();
    },1000);
  }else{toast('Timer tidur dimatikan')}
  updateSleepBtn();
}
function updateSleepBtn(){
  const b=$('#btn-sleep');if(!b)return;
  b.classList.toggle('on',sleepEnd>0);
  b.title=sleepEnd>0?`Timer tidur: ${Math.ceil((sleepEnd-Date.now())/60000)} mnt tersisa`:'Timer tidur';
}

const P={cur:null,playing:false,ctx:[],seq:[],pos:0,queue:[],ctxKey:null};

/* ============ playback control ============ */
function shuffled(arr,first){const a=arr.filter(x=>x!==first);for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return first!=null?[first,...a]:a}
function playList(ids,i=0,key=null){if(!ids.length)return;P.ctx=ids.slice();P.ctxKey=key;
  if(S.shuffle){P.seq=shuffled(P.ctx,P.ctx[i]);P.pos=0}else{P.seq=P.ctx.slice();P.pos=i}
  startTrack(P.seq[P.pos])}
async function ensureBuffer(t){
  if(t.buffer||!t.url)return true;ensureCtx();toast('Memuat '+t.title+'…');
  try{const r=await fetch(t.url);if(!r.ok)throw new Error(r.status);t.buffer=await AC.decodeAudioData(await r.arrayBuffer());t.dur=t.buffer.duration;return true}
  catch(e){toast('Gagal memuat '+t.title);return false}
}
function startTrack(id,offset=0){const t=get(id);if(!t)return;
  if(t.url&&!t.buffer){ensureBuffer(t).then(ok=>{if(ok)startTrack(id,offset)});return}
  E.play(t,offset);P.cur=id;P.playing=true;applyDynamicAccent(t);
  S.recent=[id,...S.recent.filter(x=>x!==id)].slice(0,12);save();refresh();setSession(t)}
function next(auto){
  if(auto&&S.repeat==='one')return startTrack(P.cur);
  if(P.queue.length)return startTrack(P.queue.shift());
  if(!P.seq.length)return;
  let p=P.pos+1;
  if(p>=P.seq.length){if(S.repeat==='all'){if(S.shuffle)P.seq=shuffled(P.ctx);p=0}
    else{P.pos=0;E.halt();E.playing=false;E.offset=0;P.cur=P.seq[0];E.track=get(P.cur);P.playing=false;refresh();return}}
  P.pos=p;startTrack(P.seq[p]);
}
function prev(){if(E.pos()>3||P.pos===0)return seek(0);P.pos--;startTrack(P.seq[P.pos])}
function toggle(){
  if(!P.cur){if(!LOCAL.length){toast('Belum ada lagu. Unggah lagu dulu.');return}playList(LOCAL.map(t=>t.id),0,'local');return}
  const cur=get(P.cur);
  if(!P.playing&&cur.url&&!cur.buffer){startTrack(P.cur,E.offset);return}
  if(P.playing){E.pause();P.playing=false}else{E.play(cur,E.offset);P.playing=true}
  refresh();
}
function seek(sec){const t=get(P.cur);if(!t)return;sec=Math.max(0,Math.min(t.dur-.5,sec));if(P.playing)E.play(t,sec);else E.setOffset(sec);tickUI(true)}
function applyVolume(){if(MASTER)MASTER.gain.setTargetAtTime(S.muted?0:S.volume*S.volume,AC.currentTime,.02)}
function setShuffle(on){S.shuffle=on;if(P.seq.length){if(on){P.seq=shuffled(P.ctx,P.cur);P.pos=0}else{P.seq=P.ctx.slice();P.pos=Math.max(0,P.seq.indexOf(P.cur))}}save();refresh()}
function toggleLike(id){if(!id)return;if(S.likes.has(id)){S.likes.delete(id);toast('Dihapus dari Lagu yang disukai')}else{S.likes.add(id);toast('Ditambahkan ke Lagu yang disukai')}save();refresh()}
function upcoming(n=10){const out=P.queue.map((id,i)=>({id,q:i}));for(let i=P.pos+1;i<P.seq.length&&out.length<n;i++)out.push({id:P.seq[i],s:i});return out.slice(0,n)}
function setSession(t){try{if(!('mediaSession' in navigator))return;
  navigator.mediaSession.metadata=new MediaMetadata({title:t.title,artist:t.artist,album:t.album,artwork:[{src:tCover(t),sizes:'300x300',type:'image/jpeg'}]});
  const h={play:()=>{if(!P.playing)toggle()},pause:()=>{if(P.playing)toggle()},nexttrack:()=>next(),previoustrack:()=>prev()};
  for(const k in h)navigator.mediaSession.setActionHandler(k,h[k])}catch(e){}}

/* ============ views ============ */
let view={type:'home'};const hist=[];
const parseGo=g=>{const i=g.indexOf(':');return i<0?{type:g}:{type:g.slice(0,i),arg:g.slice(i+1)}};
const viewKey=v=>v.arg!=null?v.type+':'+v.arg:v.type;
function go(g){const v=typeof g==='string'?parseGo(g):g;
  if(v.type==='messages'){syncSocial().then(()=>renderMain(false))}
  if(viewKey(v)===viewKey(view)&&v.type!=='search')return;
  hist.push(view);view=v;renderMain(true);renderSide();closeMobilePanel()
}
function back(){if(!hist.length)return;view=hist.pop();renderMain(true);renderSide()}
function closeMobilePanel(){if(window.innerWidth<=1100&&S.panel){S.panel=false;renderPanel();layout()}}

const LISTS=[];const reg=ids=>(LISTS.push(ids),LISTS.length-1);
function viewTracks(v){
  switch(v.type){
    case 'liked':return [...S.likes].reverse().filter(get);
    case 'playlist':{const p=S.playlists.find(p=>p.id===v.arg);return p?p.tracks.filter(get):[]}
    case 'album':return TRACKS.concat(LOCAL).filter(t=>t.album===v.arg).map(t=>t.id);
    case 'artist':return TRACKS.concat(LOCAL).filter(t=>t.artist===v.arg).map(t=>t.id);
    case 'genre':return TRACKS.filter(t=>t.genre===v.arg).map(t=>t.id);
    case 'local':return LOCAL.map(t=>t.id);
    case 'recent':return S.recent.filter(get);
  }return[];
}
function greet(){const h=new Date().getHours();const base=h<11?'Selamat pagi':h<15?'Selamat siang':h<18?'Selamat sore':'Selamat malam';return USER?`${base}, ${USER.username}`:base}
const playFab=(go,label='Putar')=>{const on=P.ctxKey===go&&P.playing;return `<button class="play-fab" data-act="playgo" data-go="${esc(go)}" aria-label="${on?'Jeda':label}">${ic(on?'pause':'play')}</button>`};

function rows(ids,opts={}){
  if(!ids.length)return '';
  const k=reg(ids);
  return `<div class="tl"><div class="tl-head"><span>#</span><span>Judul</span><span class="c-album">Album</span><span></span><span>${ic('clock','sm')}</span><span></span></div>
  ${ids.map((id,i)=>{const t=get(id);const on=P.cur===id;const lk=S.likes.has(id);
    return `<div class="row${on?' on':''}${on&&P.playing?' playing':''}" data-act="playrow" data-list="${k}" data-i="${i}" data-key="${esc(opts.key||'')}">
      <span class="r-n"><span class="num">${i+1}</span><span class="r-play">${ic(on&&P.playing?'pause':'play','sm')}</span><span class="eq"><i></i><i></i><i></i></span></span>
      <span class="r-t"><img src="${tCover(t)}" alt=""><span class="r-tt"><b>${esc(t.title)}${t.uploader?`<span class="uploader-tag"${t.uploaderId?` data-act="viewprofile" data-uid="${esc(t.uploaderId)}" title="Lihat profil @${esc(t.uploader)}"`:''}>${uploaderAv(t)}@${esc(t.uploader)}</span>`:''}</b><a data-act="go" data-go="artist:${esc(t.artist)}">${esc(t.artist)}</a></span></span>
      <span class="r-al c-album"><a data-act="go" data-go="album:${esc(t.album)}">${esc(t.album)}</a></span>
      <button class="r-like${lk?' liked':''}" data-act="like" data-id="${id}" aria-label="${lk?'Batal sukai':'Sukai'}">${ic('heart','sm')}</button>
      <span class="r-d">${fmt(t.dur)}</span>
      <button class="r-more" data-act="more" data-id="${id}" data-pl="${esc(opts.pl||'')}" aria-label="Opsi lainnya">${ic('more','sm')}</button>
    </div>`}).join('')}</div>`;
}
function card(go,img,title,sub,round){return `<div class="card${round?' round-cv':''}" data-act="go" data-go="${esc(go)}" tabindex="0"><div class="cv"><img src="${img}" alt="">${playFab(go)}</div><b>${esc(title)}</b><small>${esc(sub)}</small></div>`}

function vHome(){
  rebuildCatalog();
  const tiles=[{go:'liked',img:null,name:'Lagu yang disukai'},...S.playlists.map(p=>({go:'playlist:'+p.id,img:plCover(p),name:p.name})),...ALBUMS.map(a=>({go:'album:'+a.name,img:alCover(a),name:a.name}))].slice(0,6);
  const rec=S.recent.filter(get).slice(0,6);
  return `<h1 class="greet">${esc(greet())}</h1>
  <div class="quick">${tiles.map(q=>`<div class="qt" data-act="go" data-go="${esc(q.go)}" tabindex="0">${q.img?`<img src="${q.img}" alt="">`:`<span class="liked-cover">${ic('heart','f')}</span>`}<span>${esc(q.name)}</span>${playFab(q.go)}</div>`).join('')}</div>
  ${LOCAL.length?`<section class="sec"><div class="sec-head"><h2>Unggahan Komunitas</h2><small>Lagu yang diunggah oleh pengguna</small></div>${rows(LOCAL.slice(0,6).map(t=>t.id),{key:'local'})}</section>`:''}
  ${rec.length?`<section class="sec"><div class="sec-head"><h2>Baru diputar</h2></div><div class="cards">${rec.map((id,i)=>{const t=get(id);return `<div class="card" data-act="playrecent" data-i="${i}" tabindex="0"><div class="cv"><img src="${tCover(t)}" alt=""><button class="play-fab" data-act="playrecent" data-i="${i}" aria-label="Putar">${ic(P.cur===id&&P.playing?'pause':'play')}</button></div><b>${esc(t.title)}</b><small>${esc(t.artist)}</small></div>`}).join('')}</div></section>`:''}
  ${ALBUMS.length?`<section class="sec"><div class="sec-head"><h2>Album</h2><small>Dari lagu yang diunggah pengguna</small></div><div class="cards">${ALBUMS.map(a=>card('album:'+a.name,alCover(a),a.name,a.artist)).join('')}</div></section>`:''}
  ${ARTISTS.length?`<section class="sec"><div class="sec-head"><h2>Artis</h2></div><div class="cards">${ARTISTS.map(a=>card('artist:'+a.name,arCover(a),a.name,'Artis · '+a.ids.length+' lagu',true)).join('')}</div></section>`:''}
  ${!LOCAL.length?`<div class="empty"><b>Belum ada lagu</b><span>${USER?'Unggah lagu pertamamu, nanti muncul di sini untuk semua pengguna.':'Masuk terlebih dahulu untuk mengunggah lagu.'}</span><button class="pill-btn" data-act="${USER?'upload':'auth'}">${USER?'Unggah lagu':'Masuk sekarang'}</button></div>`:''}`;
}
function hero({hue,img,liked,circle,eyebrow,title,desc,meta}){
  return `<header class="hero" style="--h:${hue}"><div class="hero-cv${circle?' circle':''}">${liked?`<span class="liked-cover">${ic('heart','lg')}</span>`:`<img src="${img}" alt="">`}</div>
  <div class="hero-txt"><span class="eyebrow">${eyebrow}</span><h1>${esc(title)}</h1>${desc?`<p>${esc(desc)}</p>`:''}<p class="meta">${meta}</p></div></header>`;
}
function metaLine(ids,lead){const d=ids.reduce((s,id)=>s+get(id).dur,0);return [lead,`${ids.length} lagu`,ids.length?fmtLong(d):null].filter(Boolean).join(' • ')}
function actionsRow(key,ids,extra=''){return `<div class="actions">${ids.length?playFab(key):''}${ids.length?`<button class="icon-btn${S.shuffle?' on':''}" data-act="shuffle" aria-label="Acak" title="Acak">${ic('shuffle')}</button>`:''}${extra}</div>`}
function vCollection(v){
  const ids=viewTracks(v);const key=viewKey(v);let h='',extra='',empty='';let pl='';
  if(v.type==='liked'){h=hero({hue:30,liked:true,eyebrow:'Playlist',title:'Lagu yang disukai',meta:metaLine(ids,'Koleksi kamu')});
    empty=`<div class="empty"><b>Lagu yang kamu sukai muncul di sini</b><span>Tekan ikon hati di lagu mana pun untuk menyimpannya.</span><button class="pill-btn" data-act="go" data-go="search">Cari lagu</button></div>`}
  else if(v.type==='playlist'){const p=S.playlists.find(p=>p.id===v.arg);if(!p)return `<div class="empty"><b>Playlist tidak ditemukan</b></div>`;pl=p.id;
    h=hero({hue:hash(p.id)%360,img:plCover(p),eyebrow:'Playlist',title:p.name,desc:p.desc,meta:metaLine(ids,'Dibuat oleh kamu')});
    extra=`<button class="icon-btn" data-act="plmenu" data-pl="${p.id}" aria-label="Opsi playlist">${ic('more','lg')}</button>`;
    empty=`<div class="empty"><b>Playlist ini masih kosong</b><span>Buka menu ⋯ di lagu mana pun, lalu pilih “Tambahkan ke playlist”.</span><button class="pill-btn" data-act="go" data-go="search">Cari lagu</button></div>`}
  else if(v.type==='album'){const a=ALBUMS.find(a=>a.name===v.arg);if(!a)return '';
    h=hero({hue:a.hue,img:alCover(a),eyebrow:'Album',title:a.name,meta:metaLine(ids,esc(a.artist))});
    extra=`<button class="icon-btn" data-act="editalbum" data-key="${esc(a.key)}" title="Edit nama &amp; foto album" aria-label="Edit nama dan foto album">${ic('edit','lg')}</button>`}
  else if(v.type==='artist'){const a=ARTISTS.find(a=>a.name===v.arg);if(!a)return '';
    h=hero({hue:(a.hue+180)%360,img:arCover(a),circle:true,eyebrow:'Artis',title:a.name,meta:metaLine(ids,'Artis')});
    extra=`<button class="icon-btn" data-act="editartist" data-key="${esc(a.key)}" title="Edit nama &amp; foto artis" aria-label="Edit nama dan foto artis">${ic('edit','lg')}</button>`}
  else if(v.type==='genre'&&GENRES[v.arg]){const G=GENRES[v.arg];h=hero({hue:G.hue,img:cover('mix:'+v.arg,G.hue,G.style),eyebrow:'Mix',title:v.arg+' Mix',desc:G.blurb+'.',meta:metaLine(ids,'Kiwify')})}
  else if(v.type==='local'){h=hero({hue:200,img:cover('local-hero',200,1),eyebrow:'Komunitas & Lokal',title:'Unggahan Pengguna',desc:SERVER?'Lagu yang diunggah oleh pengguna terdaftar akan tersimpan di server dan bisa didengarkan maupun dibagikan antar pengguna.':'Mode tanpa server: file hanya ada selama halaman terbuka.',meta:metaLine(ids,'Komunitas')});
    extra=`<button class="ghost-btn" style="width:auto" data-act="upload">${ic('upload','sm')} Unggah Lagu</button>`;
    empty=`<div class="empty"><b>Belum ada unggahan</b><span>${USER?'Unggah file MP3, WAV, OGG, atau M4A untuk dibagikan ke pengguna lain.':'Masuk terlebih dahulu untuk mengunggah dan berbagi lagu ke pengguna lain.'}</span><button class="pill-btn" data-act="${USER?'upload':'auth'}">${USER?'Pilih file':'Masuk sekarang'}</button></div>`}
  let more='';
  if(v.type==='artist'){const a=ALBUMS.filter(x=>x.artist===v.arg);more=`<section class="sec"><h2>Diskografi</h2><div class="cards">${a.map(x=>card('album:'+x.name,alCover(x),x.name,'Album')).join('')}</div></section>
    <section class="sec"><h2>Artis serupa</h2><div class="cards">${ARTISTS.filter(x=>x.name!==v.arg).slice(0,4).map(x=>card('artist:'+x.name,arCover(x),x.name,'Artis · '+x.ids.length+' lagu',true)).join('')}</div></section>`}
  return h+actionsRow(key,ids,extra)+(ids.length?rows(ids,{key,pl}):empty)+more;
}

/* ============ messages & song sharing view ============ */
function vMessages(){
  if(window.KiwiChat)return KiwiChat.render();
  if(!SERVER){
    return `<div class="empty"><b>Server PHP tidak aktif</b><span>Fitur login, pesan, dan unggah lagu antar pengguna membutuhkan server PHP (<code>php -S localhost:8000</code>).</span></div>`;
  }
  if(!USER){
    return `<div class="empty"><b>Masuk untuk berkirim pesan & berbagi lagu</b><span>Buat akun atau masuk agar bisa mengirim pesan dan membagikan lagu ke pengguna lain.</span><button class="pill-btn" data-act="auth">Masuk / Daftar</button></div>`;
  }
  const peers=USERS.filter(u=>String(u.id)!==String(USER.id));
  if(!CHAT_WITH&&peers.length)CHAT_WITH=peers[0].id;
  const activePeer=peers.find(u=>String(u.id)===String(CHAT_WITH));
  const thread=MESSAGES.filter(m=>(String(m.fromId)===String(USER.id)&&String(m.toId)===String(CHAT_WITH))||(String(m.fromId)===String(CHAT_WITH)&&String(m.toId)===String(USER.id)));
  const shareableSongs=[...LOCAL,...TRACKS];

  return `<div class="sec-head"><h1>Pesan & Berbagi Lagu</h1><button class="ghost-btn" style="width:auto" data-act="refreshchat">Muat ulang</button></div>
  <div class="chat-wrap">
    <div class="chat-users">
      <div class="chat-users-head"><span>Pengguna (${peers.length})</span></div>
      <div class="chat-user-list">
        ${peers.length?peers.map(u=>{
          const online=isUserOnline(u);
          const statusTxt=fmtLastSeen(u);
          const unreadCnt=MESSAGES.filter(m=>String(m.fromId)===String(u.id)&&String(m.toId)===String(USER.id)&&!m.readAt).length;
          return `<button class="chat-user${String(u.id)===String(CHAT_WITH)?' on':''}" data-act="chatwith" data-uid="${u.id}">
            <span class="chat-av-wrap">${renderUserAvatar(u,'chat-avatar')}<span class="presence-dot${online?' online':''}" title="${esc(statusTxt)}"></span></span>
            <span style="min-width:0;flex:1;display:grid;gap:2px;text-align:left">
              <b style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(u.username)}</span>
                ${unreadCnt?`<span class="unread-badge">${unreadCnt}</span>`:''}
              </b>
              <small class="presence-sub${online?' online':''}">${esc(statusTxt)}</small>
            </span>
          </button>`;
        }).join(''):`<p style="padding:12px;color:var(--muted);font-size:12px">Belum ada pengguna lain yang mendaftar.</p>`}
      </div>
    </div>
    <div class="chat-box">
      ${activePeer?(()=>{
        const peerOnline=isUserOnline(activePeer);
        const peerStatus=fmtLastSeen(activePeer);
        return `
        <div class="chat-head">
          <button type="button" class="chat-peer-btn" data-act="viewprofile" data-uid="${activePeer.id}" title="Lihat profil ${esc(activePeer.username)}">
            <span class="chat-av-wrap">${renderUserAvatar(activePeer,'chat-avatar')}<span class="presence-dot${peerOnline?' online':''}"></span></span>
            <span style="display:grid;gap:2px;text-align:left;min-width:0">
              <span style="display:flex;align-items:center;gap:6px"><b>${esc(activePeer.username)}</b></span>
              <small class="presence-sub${peerOnline?' online':''}" style="display:flex;align-items:center;gap:6px">
                <span class="presence-dot-inline${peerOnline?' online':''}"></span>${esc(peerStatus)}${activePeer.bio?` · <span class="peer-bio-inline">${esc(activePeer.bio)}</span>`:''}
              </small>
            </span>
          </button>
          <button class="ghost-btn" style="width:auto;padding:6px 12px;font-size:12px" data-act="upload">${ic('upload','sm')} Unggah & Kirim Lagu</button>
        </div>
        <div class="chat-feed" id="chat-feed">
          ${thread.length?thread.map(m=>{
            const me=String(m.fromId)===String(USER.id);
            const song=m.songId?get(m.songId):null;
            const time=m.createdAt?new Date(m.createdAt).toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'}):'';
            const tick=me?getMsgTickInfo(m,activePeer):null;
            return `<div class="msg-bubble${me?' me':''}">
              <div class="msg-meta">
                <b>${me?'Kamu':esc(m.fromName)}</b>
                <span style="display:inline-flex;align-items:center;gap:4px">
                  <span>${time}</span>
                  ${me&&tick?`<span class="msg-tick ${tick.cls}" title="${esc(tick.title)}" aria-label="${esc(tick.title)}">${tick.ticks}</span>`:''}
                </span>
              </div>
              ${m.text?`<div>${esc(m.text)}</div>`:''}
              ${m.songId?`<button class="msg-song" data-act="playsongid" data-id="${esc(m.songId)}">
                ${ic('play','sm')}
                <span><b>${esc(song?song.title:(m.songTitle||'Lagu dibagikan'))}</b><small>${song?esc(song.artist):'Klik untuk memutar'}</small></span>
              </button>`:''}
            </div>`;
          }).join(''):`<div class="empty" style="padding:24px"><span>Belum ada pesan dengan ${esc(activePeer.username)}. Mulai sapa atau kirim lagu!</span></div>`}
        </div>
        <form class="chat-form" id="chat-form">
          <div class="chat-attach">
            <span>Lampirkan lagu:</span>
            <select id="chat-song">
              <option value="">— Tanpa lagu —</option>
              ${shareableSongs.map(s=>`<option value="${s.id}">${esc(s.title)} (${esc(s.artist)})</option>`).join('')}
            </select>
          </div>
          <div class="chat-row">
            <input id="chat-input" type="text" maxlength="500" placeholder="Tulis pesan untuk ${esc(activePeer.username)}…" autocomplete="off">
            <button type="submit" class="pill-btn" style="padding:8px 16px">${ic('send','sm')}</button>
          </div>
        </form>`;
      })():`<div class="empty"><b>Pilih pengguna</b><span>Pilih pengguna di sebelah kiri untuk mulai berkirim pesan.</span></div>`}
    </div>
  </div>`;
}

function vSearchShell(){return `<label class="sbox">${ic('search')}<input id="q" type="search" placeholder="Mau dengar apa?" autocomplete="off" aria-label="Cari lagu, artis, atau album"></label><div id="results" style="display:grid;gap:30px"></div>`}
let QUERY='';
function vResults(){
  const q=QUERY.trim().toLowerCase();
  if(!q)return `<div class="empty"><b>Cari lagu, artis, atau album</b><span>${LOCAL.length?'Ketik judul, nama artis, atau pengunggah.':'Belum ada lagu yang diunggah.'}</span></div>`;
  const all=TRACKS.concat(LOCAL);
  const tr=all.filter(t=>(t.title+' '+t.artist+' '+t.album+' '+t.genre+' '+(t.uploader||'')).toLowerCase().includes(q)).map(t=>t.id);
  const ar=ARTISTS.filter(a=>a.name.toLowerCase().includes(q));
  const al=ALBUMS.filter(a=>(a.name+' '+a.artist).toLowerCase().includes(q));
  if(!tr.length&&!ar.length&&!al.length)return `<div class="empty"><b>Tidak ada hasil untuk “${esc(QUERY)}”</b><span>Periksa ejaan, atau coba kata yang lebih pendek.</span></div>`;
  let top='';
  if(ar.length&&ar[0].name.toLowerCase().startsWith(q)){const a=ar[0];top=`<div class="top-card" data-act="go" data-go="artist:${esc(a.name)}"><img src="${arCover(a)}" alt="" style="border-radius:50%"><b>${esc(a.name)}</b><span><span class="tag">Artis</span></span>${playFab('artist:'+a.name)}</div>`}
  else if(tr.length){const t=get(tr[0]);top=`<div class="top-card" data-act="playrow" data-list="${reg(tr)}" data-i="0"><img src="${tCover(t)}" alt=""><b>${esc(t.title)}</b><span style="color:var(--muted)">${esc(t.artist)} <span class="tag">Lagu</span></span><button class="play-fab" data-act="playrow" data-list="${reg(tr)}" data-i="0" aria-label="Putar">${ic(P.cur===t.id&&P.playing?'pause':'play')}</button></div>`}
  return `${tr.length?`<div class="top-res"><section class="sec"><h2>Hasil teratas</h2>${top}</section><section class="sec" style="min-width:0"><h2>Lagu</h2>${rows(tr.slice(0,5))}</section></div>`:''}
    ${ar.length?`<section class="sec"><h2>Artis</h2><div class="cards">${ar.map(a=>card('artist:'+a.name,arCover(a),a.name,'Artis',true)).join('')}</div></section>`:''}
    ${al.length?`<section class="sec"><h2>Album</h2><div class="cards">${al.map(a=>card('album:'+a.name,alCover(a),a.name,a.artist)).join('')}</div></section>`:''}`;
}
function libItems(){
  const it=[{go:'liked',mini:true,name:'Lagu yang disukai',sub:`Playlist • ${S.likes.size} lagu`}];
  S.playlists.forEach(p=>it.push({go:'playlist:'+p.id,img:plCover(p),name:p.name,sub:`Playlist • ${p.tracks.length} lagu`}));
  it.push({go:'local',img:cover('local-hero',200,1),name:'Unggahan Komunitas',sub:`Lagu pengguna • ${LOCAL.length} lagu`});
  ARTISTS.forEach(a=>it.push({go:'artist:'+a.name,img:arCover(a),name:a.name,sub:'Artis',round:true}));
  return it.map(x=>`<button class="lib-item${viewKey(view)===x.go?' on':''}${P.ctxKey===x.go&&P.playing?' playing':''}" data-act="go" data-go="${esc(x.go)}">${x.mini?`<span class="mini-liked">${ic('heart','sm')}</span>`:`<img src="${x.img}" alt="" ${x.round?'style="border-radius:50%"':''}>`}<span><b>${esc(x.name)}</b><small>${x.sub}</small></span></button>`).join('');
}
function vLibrary(){return `<div class="sec-head"><h1>Koleksi kamu</h1><span style="display:flex;gap:4px"><button class="icon-btn" data-act="upload" aria-label="Unggah lagu">${ic('upload')}</button><button class="icon-btn" data-act="newpl" aria-label="Buat playlist">${ic('plus')}</button></span></div><div style="display:grid;gap:2px;margin:-14px -10px 0">${libItems()}</div>`}

/* ============ rendering ============ */
function renderMain(reset){
  LISTS.length=0;const el=$('#view');
  if(view.type==='search'){
    if(!$('#q')||reset){el.className='view';el.innerHTML=vSearchShell();$('#q').value=QUERY;$('#q').addEventListener('input',e=>{QUERY=e.target.value;LISTS.length=0;$('#results').innerHTML=vResults()});if(reset&&window.innerWidth>760)$('#q').focus()}
    $('#results').innerHTML=vResults();
  }else if(view.type==='pet'){
    el.className='view';el.innerHTML='<div id="pet-root"></div>';window.KiwiPet&&KiwiPet.mount($('#pet-root'));
  }else if(view.type==='messages'){
    el.className='view';
    el.innerHTML=vMessages();
    const feed=$('#chat-feed');if(feed)feed.scrollTop=feed.scrollHeight;
    if(window.KiwiChat)KiwiChat.bind(el);
    const cf=$('#chat-form');
    if(cf)cf.onsubmit=async e=>{
      e.preventDefault();
      const inp=$('#chat-input'),sel=$('#chat-song');
      const text=inp.value.trim(),songId=sel.value;
      if(!text&&!songId)return;
      try{
        const nowSec=Math.floor(Date.now()/1000);
        const tempId='tmp_'+Date.now()+'_'+Math.random().toString(36).slice(2,7);
        const targetPeer=USERS.find(x=>String(x.id)===String(CHAT_WITH));
        const songObj=songId?get(songId):null;
        const peerIsOn=targetPeer?isUserOnline(targetPeer):false;
        const optimisticMsg={
          id:tempId,
          _pending:true,
          fromId:USER.id,
          fromName:USER.username,
          toId:CHAT_WITH,
          toName:targetPeer?targetPeer.username:'',
          text,
          songId:songId||'',
          songTitle:songObj?songObj.title:'',
          deliveredAt:peerIsOn?new Date().toISOString():null,
          readAt:null,
          createdAt:new Date().toISOString(),
          ts:nowSec
        };
        MESSAGES.push(optimisticMsg);
        inp.value='';
        if(sel)sel.value='';
        refreshChatView(true);
        try{
          const res=await api('send_msg',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({toId:CHAT_WITH,text,songId,songTitle:optimisticMsg.songTitle})});
          MESSAGES=MESSAGES.filter(m=>m.id!==tempId);
          if(res&&res.message)mergeMessages([res.message]);
          refreshChatView(true);
        }catch(sendErr){
          MESSAGES=MESSAGES.filter(m=>m.id!==tempId);
          inp.value=text;
          if(sel&&songId)sel.value=songId;
          refreshChatView(false);
          throw sendErr;
        }
      }catch(err){toast(err.message)}
    };
  }else{
    const coll=['liked','playlist','album','artist','genre','local'].includes(view.type);
    el.className='view'+(coll?' has-hero':'');
    el.innerHTML=view.type==='home'?vHome():view.type==='library'?vLibrary():vCollection(view);
  }
  if(reset)$('#scroll').scrollTop=0;
  $('#btn-back').disabled=!hist.length;
  $('#tabbar').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.go===view.type||(b.dataset.go==='library'&&['liked','playlist','local'].includes(view.type))));
}
function renderSide(){
  $('#nav').innerHTML=`<button class="${view.type==='home'?'on':''}" data-act="go" data-go="home">${ic('home')} Beranda</button>
    <button class="${view.type==='search'?'on':''}" data-act="go" data-go="search">${ic('search')} Cari</button>
    <button class="${view.type==='messages'?'on':''}" data-act="go" data-go="messages">${ic('msg')} Pesan & Berbagi</button>
    <button class="${view.type==='pet'?'on':''}" data-act="go" data-go="pet">${ic('pet')} mofusand</button>`;
  $('#lib').innerHTML=libItems();
}
function renderPanel(){
  const b=$('#panel-body');const t=get(P.cur);
  if(!t){b.innerHTML=`<div class="empty"><b>Belum ada yang diputar</b><span>Pilih lagu, album, atau mix untuk mulai mendengarkan.</span><button class="pill-btn" data-act="toggle">Putar sesuatu</button></div>`;return}
  const lk=S.likes.has(t.id);
  const facts=t.local?[t.uploader?'Diunggah @'+t.uploader:'File lokal',fmt(t.dur)]:[`${t.bpm} BPM`,`${NOTE[t.base%12]} ${MODE_ID[t.scaleName]}`,t.genre,`${t.bars} birama`];
  const up=upcoming();
  const modeLabel={bars:'BARS',wave:'WAVE',pulse:'PULSE'}[S.vizMode]||'BARS';
  const eqMatch=Object.entries(EQ_PRESETS).find(([,vals])=>vals.every((v,i)=>v===(S.eq[i]||0)))?.[0]||'';

  b.innerHTML=`<img class="np-cv" src="${tCover(t)}" alt="Sampul ${esc(t.album)}">
  <div class="np-title"><div><b>${esc(t.title)}</b>${t.local?`<span style="color:var(--muted)">${esc(t.artist)}</span>`:`<a data-act="go" data-go="artist:${esc(t.artist)}">${esc(t.artist)}</a>`}</div>
    <button class="icon-btn" data-act="editsong" data-id="${t.id}" title="Edit nama &amp; foto lagu" aria-label="Edit nama dan foto lagu">${ic('edit')}</button>
    <button class="icon-btn" data-act="sharesong" data-id="${t.id}" title="Kirim lagu ke pengguna" aria-label="Kirim lagu">${ic('share')}</button>
    <button class="icon-btn${lk?' liked':''}" data-act="like" data-id="${t.id}" aria-label="Sukai">${ic('heart','lg')}</button></div>
  <div class="facts">${facts.map(f=>`<span>${esc(f)}</span>`).join('')}</div>
  <div class="viz-box" data-act="vizmode" title="Klik untuk ganti mode visualizer">
    <canvas id="viz" aria-hidden="true"></canvas>
    <span class="viz-badge">${modeLabel}</span>
  </div>
  <div class="np-ctrl"><div class="pb-seek"><span class="mono" data-cur>0:00</span><input type="range" min="0" max="1000" value="0" data-seek aria-label="Posisi lagu"><span class="mono" data-dur>0:00</span></div>${ctrlButtons()}</div>
  <div class="eq-box">
    <div class="eq-head"><span>Equalizer</span><div class="eq-presets">${Object.keys(EQ_PRESETS).map(k=>`<button data-act="eqpreset" data-preset="${k}" class="${eqMatch===k?'on':''}">${k}</button>`).join('')}</div></div>
    <div class="eq-sliders">${EQ_LABELS.map((lbl,i)=>`<div class="eq-band"><b data-eqval="${i}">${S.eq[i]>0?'+'+S.eq[i]:S.eq[i]}</b><input type="range" min="-12" max="12" step="1" value="${S.eq[i]||0}" data-eq="${i}" aria-label="EQ ${lbl}"><small>${lbl}</small></div>`).join('')}</div>
  </div>
  <div class="upnext"><h3>Berikutnya<small>${P.queue.length?P.queue.length+' di antrean (seret untuk urutkan)':''}</small></h3>
  ${up.length?up.map(u=>{const x=get(u.id);const isQ=u.q!=null;
    return `<button class="un" ${isQ?`draggable="true" data-qidx="${u.q}"`:''} data-act="jump" ${isQ?`data-q="${u.q}"`:`data-s="${u.s}"`}>
      ${isQ?'<span class="drag-grip" aria-hidden="true">⋮⋮</span>':''}
      <img src="${tCover(x)}" alt=""><span><b>${esc(x.title)}</b><small>${esc(x.artist)}</small></span>${isQ?'<span class="q-badge">ANTREAN</span>':''}
    </button>`}).join(''):`<p style="margin:4px 6px 6px;color:var(--muted)">Tidak ada lagu berikutnya. Tambahkan lewat menu ⋯ di lagu mana pun.</p>`}</div>`;
  bindQueueDrag();
  tickUI(true);
}
function bindQueueDrag(){
  let dragFrom=null;
  document.querySelectorAll('.un[draggable="true"]').forEach(el=>{
    el.addEventListener('dragstart',e=>{dragFrom=+el.dataset.qidx;el.classList.add('dragging');e.dataTransfer.effectAllowed='move'});
    el.addEventListener('dragend',()=>{el.classList.remove('dragging');document.querySelectorAll('.un.drag-over').forEach(x=>x.classList.remove('drag-over'))});
    el.addEventListener('dragover',e=>{e.preventDefault();el.classList.add('drag-over')});
    el.addEventListener('dragleave',()=>el.classList.remove('drag-over'));
    el.addEventListener('drop',e=>{
      e.preventDefault();el.classList.remove('drag-over');
      const to=+el.dataset.qidx;
      if(dragFrom!==null&&dragFrom!==to){
        const [item]=P.queue.splice(dragFrom,1);
        P.queue.splice(to,0,item);
        renderPanel();
      }
    });
  });
}
function ctrlButtons(){return `<div class="pb-btns">
  <button class="icon-btn${S.shuffle?' on':''}" data-act="shuffle" aria-label="Acak" title="Acak">${ic('shuffle')}</button>
  <button class="icon-btn" data-act="prev" aria-label="Sebelumnya" title="Sebelumnya">${ic('prev')}</button>
  <button class="pp" data-act="toggle" aria-label="${P.playing?'Jeda':'Putar'}">${ic(P.playing?'pause':'play')}</button>
  <button class="icon-btn" data-act="next" aria-label="Berikutnya" title="Berikutnya">${ic('next')}</button>
  <button class="icon-btn${S.repeat!=='off'?' on':''}" data-act="repeat" aria-label="Ulangi" title="Ulangi">${ic('repeat')}${S.repeat==='one'?'<span class="rep-one">1</span>':''}</button></div>`}
function renderPlayer(){
  const t=get(P.cur);
  const pl=$('#player'),appEl=$('#app');
  if(pl)pl.hidden=!t;
  if(appEl)appEl.classList.toggle('no-player',!t);
  $('#pb-mid').innerHTML=ctrlButtons()+`<div class="pb-seek"><span class="mono" data-cur>0:00</span><input type="range" min="0" max="1000" value="0" data-seek aria-label="Posisi lagu"><span class="mono" data-dur>0:00</span></div>`;
  if(t){$('#pb-cv').src=tCover(t);$('#pb-t').textContent=t.title;const a=$('#pb-a');a.textContent=t.artist;
    if(t.local){a.removeAttribute('data-act')}else{a.dataset.act='go';a.dataset.go='artist:'+t.artist}
    const l=$('#pb-like');l.classList.toggle('liked',S.likes.has(t.id));l.hidden=false}
  else{$('#pb-like').hidden=true;$('#pb-cv').removeAttribute('src')}
  $('#pb-mute').innerHTML=ic(S.muted||S.volume===0?'mute':'vol');
  const v=$('#vol');v.value=Math.round((S.muted?0:S.volume)*100);v.style.setProperty('--p',v.value+'%');
  $('#pb-panel').classList.toggle('on',S.panel);
  document.title=t&&P.playing?`${t.title} · ${t.artist}`:'Kiwify';
  try{if('mediaSession' in navigator)navigator.mediaSession.playbackState=t&&P.playing?'playing':'paused'}catch(e){}
}
function layout(){$('#app').classList.toggle('with-panel',S.panel)}
function refresh(){renderAuthBtn();renderPlayer();renderPanel();renderSide();renderMain(false)}

let seeking=false;
function tickUI(force){
  const t=get(P.cur);const pos=t?E.pos():0;const d=t?t.dur:0;
  document.querySelectorAll('[data-seek]').forEach(s=>{if(seeking&&document.activeElement===s)return;s.value=d?Math.round(pos/d*1000):0;s.style.setProperty('--p',(s.value/10)+'%')});
  document.querySelectorAll('[data-cur]').forEach(e=>{if(!(seeking&&e.parentNode.contains(document.activeElement)))e.textContent=fmt(pos)});
  document.querySelectorAll('[data-dur]').forEach(e=>e.textContent=fmt(d));
}
setInterval(()=>{if(P.playing){const t=get(P.cur);if(t&&E.pos()>=t.dur-.03)next(true)}},200);
function frame(){
  if(P.playing)tickUI();
  const c=$('#viz');
  const VC=window.__vc||(window.__vc={});
  if(c&&S.panel&&ANALYSER&&(VC.f=!VC.f)){
    const w=c.clientWidth,h=c.clientHeight,dpr=devicePixelRatio||1;
    if(c.width!==w*dpr){c.width=w*dpr;c.height=h*dpr}
    const x=c.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,w,h);
    const nowT=performance.now();if(!VC.c||nowT-VC.t>1500){VC.t=nowT;VC.c=getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()||'#f3b13c'}const col=VC.c;
    x.fillStyle=col;x.strokeStyle=col;
    if(S.vizMode==='wave'){
      const data=(VC.a1||(VC.a1=new Uint8Array(ANALYSER.fftSize)));ANALYSER.getByteTimeDomainData(data);
      x.lineWidth=2;x.beginPath();const slice=w/data.length;
      for(let i=0;i<data.length;i++){const v=P.playing?data[i]/128.0:1;const y=v*h/2;i===0?x.moveTo(0,y):x.lineTo(i*slice,y)}
      x.stroke();
    }else if(S.vizMode==='pulse'){
      const data=(VC.a2||(VC.a2=new Uint8Array(ANALYSER.frequencyBinCount)));ANALYSER.getByteFrequencyData(data);
      const bass=P.playing?(data[1]+data[2]+data[3])/765:0;
      const cx=w/2,cy=h/2,r=10+bass*(h*0.36);
      x.globalAlpha=0.25;x.beginPath();x.arc(cx,cy,r*1.45,0,Math.PI*2);x.fill();
      x.globalAlpha=0.85;x.beginPath();x.arc(cx,cy,r,0,Math.PI*2);x.fill();x.globalAlpha=1;
    }else{
      const data=(VC.a2||(VC.a2=new Uint8Array(ANALYSER.frequencyBinCount)));ANALYSER.getByteFrequencyData(data);
      const n=40,bw=w/n;
      for(let i=0;i<n;i++){const v=P.playing?data[Math.floor(i*data.length*.8/n)]/255:0;const bh=Math.max(2,v*h);x.globalAlpha=.35+.65*v;x.fillRect(i*bw+1,h-bh,bw-2,bh)}
      x.globalAlpha=1;
    }
  }
  requestAnimationFrame(frame);
}

/* ============ menus, modals, auth & share ============ */
const menu=$('#menu');
function openMenu(anchor,html){
  menu.innerHTML=html;menu.hidden=false;const r=anchor.getBoundingClientRect();const w=menu.offsetWidth,h=menu.offsetHeight;
  let left=Math.min(r.right-w,innerWidth-w-8);left=Math.max(8,left);let top=r.bottom+4;if(top+h>innerHeight-8)top=Math.max(8,r.top-h-4);
  menu.style.left=left+'px';menu.style.top=top+'px';menu.querySelector('button')?.focus();
}
const closeMenu=()=>{menu.hidden=true};
function trackMenu(btn){const id=btn.dataset.id,pl=btn.dataset.pl;const t=get(id);
  const canDel=t.server&&USER&&(!t.uploaderId||t.uploaderId===USER.id);
  openMenu(btn,`<button data-act="qnext" data-id="${id}">${ic('next2','sm')} Putar berikutnya</button>
  <button data-act="qadd" data-id="${id}">${ic('queue','sm')} Tambahkan ke antrean</button>
  <button data-act="sharesong" data-id="${id}">${ic('share','sm')} Kirim ke pengguna…</button>
  <button data-act="editsong" data-id="${id}">${ic('edit','sm')} Edit nama & foto</button>
  <button data-act="like" data-id="${id}">${ic('heart','sm')} ${S.likes.has(id)?'Hapus dari Lagu yang disukai':'Simpan ke Lagu yang disukai'}</button>
  ${pl?`<button class="danger" data-act="plremove" data-id="${id}" data-pl="${esc(pl)}">${ic('trash','sm')} Hapus dari playlist ini</button>`:''}
  <hr><div class="mh">Tambahkan ke playlist</div>
  <button data-act="newpl" data-add="${id}">${ic('plus','sm')} Playlist baru</button>
  ${S.playlists.map(p=>`<button data-act="pladd" data-id="${id}" data-pl="${p.id}">${ic('library','sm')} ${esc(p.name)}</button>`).join('')}
  ${canDel?`<hr><button class="danger" data-act="songdel" data-id="${id}">${ic('trash','sm')} Hapus file dari server</button>`:''}
  ${t.local?'':`<hr><button data-act="go" data-go="artist:${esc(t.artist)}">${ic('user','sm')} Buka artis</button><button data-act="go" data-go="album:${esc(t.album)}">${ic('disc','sm')} Buka album</button>`}`)}

function modal({title,body,ok,danger,onOk}){
  const root=$('#modal-root');
  root.innerHTML=`<div class="modal-bg"><form class="modal" id="mform"><h2>${esc(title)}</h2>${body}<div class="modal-btns"><button type="button" class="btn-plain" data-close>Batal</button><button type="submit" class="${danger?'btn-danger':'pill-btn'}">${esc(ok)}</button></div></form></div>`;
  const close=()=>{root.innerHTML=''};
  root.querySelector('[data-close]').onclick=close;
  root.querySelector('.modal-bg').addEventListener('mousedown',e=>{if(e.target.classList.contains('modal-bg'))close()});
  root.querySelector('#mform').onsubmit=async e=>{e.preventDefault();if((await onOk(root))!==false)close()};
  (root.querySelector('input')||root.querySelector('[type=submit]')).focus();
}

function compressProfileImage(file,size=220,quality=0.82){
  return new Promise((resolve,reject)=>{
    if(!file||!file.type.startsWith('image/')){reject(new Error('Pilih file gambar (JPG, PNG, atau WebP).'));return}
    const reader=new FileReader();
    reader.onerror=()=>reject(new Error('Gagal membaca file gambar.'));
    reader.onload=ev=>{
      const img=new Image();
      img.onerror=()=>reject(new Error('Format gambar tidak valid.'));
      img.onload=()=>{
        const c=document.createElement('canvas');
        c.width=size;c.height=size;
        const ctx=c.getContext('2d');
        const minSide=Math.min(img.width,img.height);
        const sx=(img.width-minSide)/2;
        const sy=(img.height-minSide)/2;
        ctx.drawImage(img,sx,sy,minSide,minSide,0,0,size,size);
        resolve(c.toDataURL('image/jpeg',quality));
      };
      img.src=ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

async function viewPeerProfileModal(uid){
  let u=USERS.find(x=>String(x.id)===String(uid));
  if(!u){await usersLoad();u=USERS.find(x=>String(x.id)===String(uid))}
  if(!u)return;
  const online=isUserOnline(u);
  const statusTxt=fmtLastSeen(u);
  modal({title:'Profil Pengguna',ok:'Tutup',
    body:`<div class="prof-card">
      <div class="prof-av-large">${u.avatar?`<img src="${esc(u.avatar)}" alt="${esc(u.username)}">`:`<span>${esc(u.username[0].toUpperCase())}</span>`}</div>
      <h3 style="margin:6px 0 2px;font-size:18px">${esc(u.username)}</h3>
      <small class="presence-sub${online?' online':''}" style="display:inline-flex;align-items:center;gap:6px">
        <span class="presence-dot-inline${online?' online':''}"></span>${esc(statusTxt)}
      </small>
      <div class="prof-bio-box">${u.bio?esc(u.bio):'<span style="color:var(--muted);font-style:italic">Pengguna ini belum menulis bio.</span>'}</div>
    </div>`,
    onOk:()=>true
  });
}

function openAuthModal(){
  if(!SERVER){toast('Jalankan lewat server PHP untuk menggunakan fitur akun.');return}
  if(USER){
    let draftAvatar=USER.avatar||'';
    modal({title:'Profil & Akun',ok:'Simpan Profil',
      body:`<div class="prof-edit-wrap">
        <div class="prof-av-editor">
          <div class="prof-av-large" id="prof-av-preview">
            ${draftAvatar?`<img src="${esc(draftAvatar)}" alt="${esc(USER.username)}">`:`<span>${esc(USER.username[0].toUpperCase())}</span>`}
          </div>
          <div class="prof-av-actions">
            <input type="file" id="prof-av-file" accept="image/*" hidden>
            <button type="button" class="ghost-btn" style="width:auto;padding:6px 12px;font-size:12px" id="prof-av-pick">${ic('upload','sm')} Ganti Foto Profil</button>
            <button type="button" class="btn-plain" style="padding:6px 10px;font-size:12px" id="prof-av-clear" ${draftAvatar?'':'hidden'}>Hapus Foto</button>
          </div>
        </div>
        <label>Username
          <input type="text" value="${esc(USER.username)}" disabled style="opacity:.7;cursor:not-allowed">
        </label>
        <label>Bio <small id="prof-bio-count" style="float:right;color:var(--muted)">${(USER.bio||'').length}/160</small>
          <textarea id="prof-bio" rows="3" maxlength="160" placeholder="Ceritakan tentang dirimu atau selera musikmu…">${esc(USER.bio||'')}</textarea>
        </label>
        <div style="border-top:1px solid var(--border,rgba(255,255,255,.1));padding-top:10px;margin-top:4px;display:flex;justify-content:space-between;align-items:center">
          <span style="font-size:12px;color:var(--muted)">Ingin ganti akun?</span>
          <button type="button" class="btn-danger" style="padding:6px 12px;font-size:12px" id="prof-logout-btn">Keluar (Logout)</button>
        </div>
      </div>`,
      onOk:async r=>{
        const bio=r.querySelector('#prof-bio').value.trim();
        try{
          const res=await api('update_profile',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({bio,avatar:draftAvatar})});
          if(res&&res.user){
            USER=res.user;
            const idx=USERS.findIndex(x=>String(x.id)===String(USER.id));
            if(idx>=0)USERS[idx]={...USERS[idx],bio:USER.bio,avatar:USER.avatar};
          }
          refresh();
          toast('Profil berhasil diperbarui!');
        }catch(err){toast(err.message);return false}
      }});
    setTimeout(()=>{
      const pickBtn=$('#prof-av-pick'),fileInp=$('#prof-av-file'),clearBtn=$('#prof-av-clear'),prev=$('#prof-av-preview'),bioInp=$('#prof-bio'),cnt=$('#prof-bio-count'),logoutBtn=$('#prof-logout-btn');
      if(pickBtn&&fileInp)pickBtn.onclick=()=>fileInp.click();
      if(fileInp)fileInp.onchange=async e=>{
        const f=e.target.files&&e.target.files[0];
        if(!f)return;
        try{
          draftAvatar=await compressProfileImage(f);
          if(prev)prev.innerHTML=`<img src="${esc(draftAvatar)}" alt="">`;
          if(clearBtn)clearBtn.hidden=false;
        }catch(err){toast(err.message)}
        fileInp.value='';
      };
      if(clearBtn)clearBtn.onclick=()=>{
        draftAvatar='';
        if(prev)prev.innerHTML=`<span>${esc(USER.username[0].toUpperCase())}</span>`;
        clearBtn.hidden=true;
      };
      if(bioInp&&cnt)bioInp.oninput=()=>{cnt.textContent=`${bioInp.value.length}/160`};
      if(logoutBtn)logoutBtn.onclick=async()=>{
        await api('logout',{method:'POST'});
        stopChatPolling();
        if(typeof cleanupCall==='function')cleanupCall(false);
        USER=null;MESSAGES=[];NOTIF_KNOWN_IDS.clear();NOTIF_BOOTED=false;
        $('#modal-root').innerHTML='';
        applyState(readLocal());refresh();toast('Berhasil keluar');
      };
    },0);
    return;
  }
  let mode='login';
  modal({title:'Masuk ke Kiwify',ok:'Masuk',
    body:`<div class="auth-tabs"><button type="button" id="tab-login" class="on">Masuk</button><button type="button" id="tab-reg">Daftar Baru</button></div>
      <label>Username<input id="auth-u" maxlength="24" required placeholder="contoh: budi_99" autocomplete="username"></label>
      <label>Password<input id="auth-p" type="password" minlength="4" required placeholder="Minimal 4 karakter" autocomplete="current-password"></label>`,
    onOk:async r=>{
      const username=r.querySelector('#auth-u').value.trim();
      const password=r.querySelector('#auth-p').value;
      try{
        const res=await api(mode,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username,password})});
        USER=res.user;
        await syncSocial();
        startChatPolling();
        if(typeof startCallPolling==='function')startCallPolling();
        let st=null;try{st=(await api('state')).state}catch(e){}
        applyState(st);
        refresh();
        toast(mode==='login'?`Selamat datang kembali, ${USER.username}!`:`Akun ${USER.username} berhasil dibuat!`);
      }catch(err){toast(err.message);return false}
    }});
  setTimeout(()=>{
    const tl=$('#tab-login'),tr=$('#tab-reg'),h2=$('#mform h2'),sub=$('#mform [type=submit]');
    if(!tl||!tr)return;
    tl.onclick=()=>{mode='login';tl.classList.add('on');tr.classList.remove('on');h2.textContent='Masuk ke Kiwify';sub.textContent='Masuk'};
    tr.onclick=()=>{mode='register';tr.classList.add('on');tl.classList.remove('on');h2.textContent='Buat Akun Baru';sub.textContent='Daftar'};
  },0);
}

function openShareSongModal(songId){
  if(!SERVER){toast('Fitur kirim lagu membutuhkan server PHP.');return}
  if(!USER){openAuthModal();return}
  const t=get(songId);if(!t)return;
  const peers=USERS.filter(u=>u.id!==USER.id);
  if(!peers.length){toast('Belum ada pengguna lain yang terdaftar.');return}
  modal({title:'Kirim Lagu ke Pengguna',ok:'Kirim',
    body:`<p>Bagikan <b>${esc(t.title)}</b> ke pengguna lain:</p>
      <label>Penerima<select id="sh-to">${peers.map(u=>`<option value="${u.id}">${esc(u.username)}</option>`).join('')}</select></label>
      <label>Pesan (opsional)<input id="sh-msg" maxlength="300" placeholder="Coba dengar lagu ini!"></label>`,
    onOk:async r=>{
      const toId=r.querySelector('#sh-to').value;
      const text=r.querySelector('#sh-msg').value.trim();
      try{
        const res=await api('send_msg',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({toId,text,songId:t.id,songTitle:t.title})});
        MESSAGES.push(res.message);CHAT_WITH=toId;
        toast('Lagu terkirim!');
      }catch(err){toast(err.message);return false}
    }});
}

function playlistForm(p,addId){
  modal({title:p?'Edit detail':'Buat playlist',ok:p?'Simpan':'Buat',
    body:`<label>Nama<input id="pl-name" maxlength="60" required value="${p?esc(p.name):'Playlist ku #'+(S.playlists.length+1)}"></label><label>Deskripsi (opsional)<textarea id="pl-desc" rows="3" maxlength="200" placeholder="Tulis sedikit tentang playlist ini">${p?esc(p.desc||''):''}</textarea></label>`,
    onOk:r=>{const name=r.querySelector('#pl-name').value.trim();if(!name){r.querySelector('#pl-name').focus();return false}
      const desc=r.querySelector('#pl-desc').value.trim();
      if(p){p.name=name;p.desc=desc;toast('Playlist disimpan')}
      else{const np={id:'p'+Date.now().toString(36),name,desc,tracks:addId?[addId]:[]};S.playlists.push(np);toast(addId?`Ditambahkan ke ${name}`:'Playlist dibuat');if(!addId){save();go('playlist:'+np.id);refresh();return}}
      save();refresh()}});
  setTimeout(()=>{const i=$('#pl-name');i&&i.select()},0);
}
/* ============ edit bersama: terlihat oleh semua pengguna ============ */
const SB_META='kiwify_meta',META_KIND={songs:'song',artists:'artist',albums:'album'};
let metaSig='';
async function metaFetch(){
  if(USE_SB){
    const rows=await sbReq(`${SB_META}?select=kind,key,name,image&limit=2000`);
    const out={songs:{},artists:{},albums:{}};
    (rows||[]).forEach(r=>{const g={song:'songs',artist:'artists',album:'albums'}[r.kind];if(!g)return;
      const e={};if(r.name)e.n=r.name;if(r.image)e.i=r.image;if(e.n||e.i)out[g][r.key]=e});
    return normEdits(out);
  }
  const r=await fetch(API+'?action=meta',{cache:'no-store'});const d=await r.json();
  if(!r.ok||!d||d.ok===false)throw new Error(d&&d.error||'Server error '+r.status);
  return normEdits(d.meta);
}
let usersSig='',metaWarned=false;
async function usersLoad(live){
  if(!SERVER)return;
  try{
    const list=(await api('users')).users||[];
    const sig=JSON.stringify(list.map(u=>[u.id,u.username,u.bio,u.avatar]));
    if(sig===usersSig)return;
    usersSig=sig;USERS=list;
    if(USER){const me=list.find(u=>String(u.id)===String(USER.id));if(me&&(me.avatar!==USER.avatar||me.bio!==USER.bio)){USER={...USER,bio:me.bio||'',avatar:me.avatar||''};renderAuthBtn()}}
    if(live&&!$('#modal-root').innerHTML){if(view.type==='messages')refreshChatView(false);else refresh()}
  }catch(e){}
}
async function metaLoad(live){
  if(!SERVER)return;
  try{
    const m=await metaFetch();const sig=JSON.stringify(m);
    if(sig===metaSig)return;
    metaSig=sig;S.edits=m;rebuildCatalog();
    if(live&&!$('#modal-root').innerHTML){if(view.type==='messages')refreshChatView(false);else refresh()}
  }catch(e){
    if(USE_SB&&!metaWarned){metaWarned=true;console.warn('Tabel '+SB_META+' belum bisa dibaca. Jalankan supabase-meta.sql di Supabase.',e)}
  }
}
async function metaPush(group,key,e){
  const kind=META_KIND[group];
  if(USE_SB){
    const id=kind+':'+key;
    if(!e)return sbReq(`${SB_META}?id=eq.${encodeURIComponent(id)}`,{method:'DELETE',headers:{'Prefer':'return=minimal'}});
    return sbReq(`${SB_META}?on_conflict=id`,{method:'POST',headers:{'Prefer':'resolution=merge-duplicates,return=minimal'},
      body:JSON.stringify({id,kind,key,name:e.n||null,image:e.i||null,updated_by:USER?USER.username:'',updated_at:new Date().toISOString()})});
  }
  const r=await fetch(API+'?action=meta_set',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind,key,n:e&&e.n||'',i:e&&e.i||''})});
  let d=null;try{d=await r.json()}catch(x){}
  if(!r.ok||(d&&d.ok===false))throw new Error(d&&d.error||'Server error '+r.status);
}

/* ============ edit nama & foto ============ */
function openEditModal(kind,key){
  if(SERVER&&!USER){toast('Masuk dulu untuk mengedit. Perubahan akan terlihat oleh semua pengguna.');openAuthModal();return}
  const cfg={
    song:{store:'songs',label:'lagu',get:()=>{const t=get(key);return t&&{name:t.title,orig:t.o?t.o.title:t.title,base:tBase(t),cur:tCover(t)}}},
    album:{store:'albums',label:'album',get:()=>{const a=ALBUMS.find(x=>x.key===key);return a&&{name:a.name,orig:key,base:alBase(a),cur:alCover(a)}}},
    artist:{store:'artists',label:'artis',get:()=>{const a=ARTISTS.find(x=>x.key===key);return a&&{name:a.name,orig:key,base:arBase(a),cur:arCover(a)}}}
  }[kind];
  const info=cfg&&cfg.get();
  if(!info){toast('Data tidak ditemukan');return}
  let pend; // undefined = foto tidak diubah, null = kembali ke foto bawaan, string = foto baru
  modal({title:`Edit ${cfg.label}`,ok:'Simpan',
    body:`<div class="ed-photo${kind==='artist'?' circle':''}"><img id="ed-prev" src="${info.cur}" alt="Pratinjau foto">
      <div class="ed-btns"><button type="button" class="ghost-btn" id="ed-pick">${ic('image','sm')} Pilih foto…</button><button type="button" class="btn-plain" id="ed-reset">Pakai foto bawaan</button></div></div>
      <label>Nama ${cfg.label}<input id="ed-name" maxlength="80" required value="${esc(info.name)}"></label>
      <p class="ed-note">${SERVER?'Perubahan ini akan terlihat oleh semua pengguna.':'Mode offline: perubahan hanya tersimpan di browser ini.'} File lagu aslinya tidak diubah.</p>
      <input type="file" id="ed-file" accept="image/*" hidden>`,
    onOk:r=>{
      const name=r.querySelector('#ed-name').value.trim();
      if(!name){r.querySelector('#ed-name').focus();return false}
      const bag=S.edits[cfg.store];const e={...(bag[key]||{})};
      if(name===info.orig)delete e.n;else e.n=name;
      if(pend===null)delete e.i;else if(typeof pend==='string')e.i=pend;
      if(e.n||e.i)bag[key]=e;else delete bag[key];
      const oldName=info.name;
      rebuildCatalog();
      if(kind!=='song'&&name!==oldName){
        const nn=name,oo=oldName;
        if(view.type===kind&&view.arg===oo)view.arg=nn;
        hist.forEach(h=>{if(h.type===kind&&h.arg===oo)h.arg=nn});
        if(P.ctxKey===kind+':'+oo)P.ctxKey=kind+':'+nn;
      }
      const label=cfg.label[0].toUpperCase()+cfg.label.slice(1);
      save();refresh();
      if(SERVER){
        metaPush(cfg.store,key,bag[key]||null)
          .then(()=>{metaSig=JSON.stringify(normEdits(S.edits));toast(`${label} diperbarui untuk semua pengguna`)})
          .catch(err=>{toast('Gagal menyimpan: '+err.message+(USE_SB?' (tabel '+SB_META+' sudah dibuat? lihat supabase-meta.sql)':''));metaLoad(true)});
      }else toast(`${label} diperbarui`);
    }});
  const root=$('#modal-root'),prev=root.querySelector('#ed-prev'),file=root.querySelector('#ed-file');
  root.querySelector('#ed-pick').onclick=()=>file.click();
  root.querySelector('#ed-reset').onclick=()=>{pend=null;prev.src=info.base};
  file.onchange=async()=>{
    const f=file.files[0];if(!f)return;
    try{pend=await compressProfileImage(f,320,0.8);prev.src=pend}catch(err){toast(err.message||'Gagal memuat foto')}
    file.value='';
  };
}
let toastT;function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),2500)}

/* ============ uploads ============ */
function triggerUpload(){
  if(SERVER&&!USER){toast('Silakan masuk terlebih dahulu untuk mengunggah lagu.');openAuthModal();return}
  $('#file').click();
}
/* Form detail lagu saat unggah: nama lagu, nama artis, foto (opsional). Mengembalikan {title,artist,img} atau null jika dibatalkan. */
function askSongDetails(fileName,title,artist,idx,total){
  return new Promise(resolve=>{
    const root=$('#modal-root');let img=null,done=false;
    root.innerHTML=`<div class="modal-bg"><form class="modal" id="upform"><h2>Detail lagu${total>1?` (${idx}/${total})`:''}</h2>
      <p class="ed-note" style="word-break:break-all">${esc(fileName)}</p>
      <div class="ed-photo"><img id="up-prev" src="${cover('upnew:'+fileName,hash(fileName)%360,1)}" alt="Pratinjau foto">
        <div class="ed-btns"><button type="button" class="ghost-btn" id="up-pick">${ic('image','sm')} Pilih foto…</button><button type="button" class="btn-plain" id="up-reset">Tanpa foto</button></div></div>
      <label>Nama lagu<input id="up-title" maxlength="120" required value="${esc(title)}"></label>
      <label>Nama artis<input id="up-artist" maxlength="120" required value="${esc(artist)}"></label>
      <p class="ed-note">Foto bersifat opsional; tanpa foto, sampul dibuat otomatis. Semuanya bisa diedit lagi nanti.</p>
      <input type="file" id="up-file" accept="image/*" hidden>
      <div class="modal-btns"><button type="button" class="btn-plain" data-cancel>Batal</button><button type="submit" class="pill-btn">Unggah</button></div></form></div>`;
    const f=root.querySelector('#upform'),prev=root.querySelector('#up-prev'),pick=root.querySelector('#up-file');
    const finish=v=>{if(done)return;done=true;root.innerHTML='';resolve(v)};
    root.querySelector('#up-pick').onclick=()=>pick.click();
    root.querySelector('#up-reset').onclick=()=>{img=null;prev.src=cover('upnew:'+fileName,hash(fileName)%360,1)};
    pick.onchange=async()=>{const im=pick.files[0];if(!im)return;try{img=await compressProfileImage(im,320,0.8);prev.src=img}catch(e){toast(e.message||'Gagal memuat foto')}pick.value=''};
    root.querySelector('[data-cancel]').onclick=()=>finish(null);
    root.querySelector('.modal-bg').addEventListener('mousedown',e=>{if(e.target.classList.contains('modal-bg'))finish(null)});
    f.onsubmit=e=>{e.preventDefault();
      const t=root.querySelector('#up-title').value.trim(),a=root.querySelector('#up-artist').value.trim();
      if(!t){root.querySelector('#up-title').focus();return}
      if(!a){root.querySelector('#up-artist').focus();return}
      finish({title:t,artist:a,img})};
    const ti=root.querySelector('#up-title');ti.focus();ti.select();
  });
}
async function importFiles(files){
  const list=[...files].filter(f=>f.type.startsWith('audio/')||/\.(mp3|wav|ogg|m4a|aac|flac|opus|webm)$/i.test(f.name));
  if(!list.length){toast('Pilih file audio, misalnya MP3 atau WAV');return}
  if(SERVER&&!USER){toast('Silakan masuk terlebih dahulu untuk mengunggah lagu.');openAuthModal();return}
  ensureCtx();toast(`Memuat ${list.length} file…`);let ok=0,idx=0;
  for(const f of list){let buf;idx++;
    try{buf=await AC.decodeAudioData(await f.arrayBuffer())}catch(e){toast(`Format tidak didukung: ${f.name}`);continue}
    const name=f.name.replace(/\.[^.]+$/,'');
    let title=name,artist=USER?USER.username:'File lokal';const m=name.split(' - ');if(m.length>=2){artist=m[0].trim();title=m.slice(1).join(' - ').trim()}
    const det=await askSongDetails(f.name,title,artist,idx,list.length);
    if(!det){toast(`Unggahan ${f.name} dibatalkan`);continue}
    title=det.title;artist=det.artist;const photo=det.img;
    if(SERVER){
      const fd=new FormData();fd.append('file',f);fd.append('title',title);fd.append('artist',artist);fd.append('duration',buf.duration.toFixed(2));
      if(view.type==='messages'&&CHAT_WITH)fd.append('shareTo',CHAT_WITH);
      try{const s=await api('upload',{method:'POST',body:fd});const t=addServerSong(s);t.buffer=buf;t.dur=buf.duration;ok++;
        if(photo){S.edits.songs[t.id]={i:photo};metaPush('songs',t.id,{i:photo}).then(()=>{metaSig=JSON.stringify(normEdits(S.edits))}).catch(err=>toast('Lagu terunggah, tetapi foto gagal disimpan: '+err.message))}
        continue}
      catch(e){toast(`Gagal mengunggah ${f.name}: ${e.message}`);await new Promise(r=>setTimeout(r,1800))}
    }
    const id='u'+(LOCAL.length+1)+Date.now().toString(36);
    const t={id,title,artist,album:USER?('Unggahan '+USER.username):'Unggahan',genre:'Lokal',dur:buf.duration,buffer:buf,hue:Math.floor(Math.random()*360),style:1,local:true};
    if(photo)S.edits.songs[id]={i:photo};
    LOCAL.push(t);BY.set(id,t);rebuildCatalog();ok++}
  if(ok){
    toast(`${ok} lagu ditambahkan ke Unggahan Komunitas`);
    if(view.type==='messages'){await syncSocial();renderMain(false)}
    else if(view.type==='local')refresh();else{go('local');refresh()}
  }
}
$('#file').addEventListener('change',e=>{importFiles(e.target.files);e.target.value=''});
let dragN=0;
addEventListener('dragenter',e=>{if([...e.dataTransfer.types].includes('Files')){dragN++;$('#drop').hidden=false}});
addEventListener('dragleave',()=>{if(--dragN<=0){dragN=0;$('#drop').hidden=true}});
addEventListener('dragover',e=>e.preventDefault());
addEventListener('drop',e=>{e.preventDefault();dragN=0;$('#drop').hidden=true;if(e.dataTransfer.files.length)importFiles(e.dataTransfer.files)});

/* ============ events ============ */
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act]');
  if(!menu.hidden&&!e.target.closest('#menu')&&!(el&&el.dataset.act==='more'))closeMenu();
  if(!el)return;const a=el.dataset.act;
  if(el.closest('#menu'))closeMenu();
  switch(a){
    case 'go':e.stopPropagation();go(el.dataset.go);break;
    case 'back':back();break;
    case 'auth':openAuthModal();break;
    case 'sharesong':e.stopPropagation();openShareSongModal(el.dataset.id);break;
    case 'editsong':e.stopPropagation();openEditModal('song',el.dataset.id);break;
    case 'editalbum':e.stopPropagation();openEditModal('album',el.dataset.key);break;
    case 'editartist':e.stopPropagation();openEditModal('artist',el.dataset.key);break;
    case 'chatwith':CHAT_WITH=el.dataset.uid;markThreadRead(CHAT_WITH);renderMain(false);break;
    case 'viewprofile':e.stopPropagation();viewPeerProfileModal(el.dataset.uid);break;
    case 'refreshchat':syncSocial().then(()=>{renderMain(false);toast('Pesan diperbarui')});break;
    case 'playsongid':{const id=el.dataset.id;if(get(id))startTrack(id);else toast('Lagu sudah tidak tersedia');break}
    case 'playgo':{e.stopPropagation();const g=el.dataset.go;
      if(P.ctxKey===g&&P.cur){toggle();break}
      const ids=viewTracks(parseGo(g));if(ids.length)playList(ids,0,g);break}
    case 'playrow':{e.stopPropagation();const ids=LISTS[+el.dataset.list];const i=+el.dataset.i;if(!ids)break;
      if(ids[i]===P.cur){toggle();break}playList(ids,i,el.dataset.key||null);break}
    case 'playrecent':{e.stopPropagation();const ids=S.recent.filter(get).slice(0,6);const i=+el.dataset.i;if(ids[i]===P.cur){toggle();break}playList(ids,i,'recent');break}
    case 'toggle':toggle();break;
    case 'next':next();break;
    case 'prev':prev();break;
    case 'shuffle':setShuffle(!S.shuffle);break;
    case 'repeat':S.repeat=S.repeat==='off'?'all':S.repeat==='all'?'one':'off';save();refresh();break;
    case 'like':e.stopPropagation();toggleLike(el.dataset.id);break;
    case 'likecur':toggleLike(P.cur);break;
    case 'more':e.stopPropagation();if(!menu.hidden){closeMenu();break}trackMenu(el);break;
    case 'qnext':P.queue.unshift(el.dataset.id);toast('Akan diputar berikutnya');renderPanel();break;
    case 'qadd':P.queue.push(el.dataset.id);toast('Ditambahkan ke antrean');renderPanel();break;
    case 'pladd':{const p=S.playlists.find(p=>p.id===el.dataset.pl);if(!p)break;
      if(p.tracks.includes(el.dataset.id)){toast(`Sudah ada di ${p.name}`);break}p.tracks.push(el.dataset.id);save();toast(`Ditambahkan ke ${p.name}`);refresh();break}
    case 'plremove':{const p=S.playlists.find(p=>p.id===el.dataset.pl);if(!p)break;p.tracks=p.tracks.filter(x=>x!==el.dataset.id);save();toast(`Dihapus dari ${p.name}`);refresh();break}
    case 'newpl':playlistForm(null,el.dataset.add||null);break;
    case 'plmenu':{const p=S.playlists.find(p=>p.id===el.dataset.pl);openMenu(el,`<button data-act="pledit" data-pl="${p.id}">${ic('edit','sm')} Edit detail</button><button data-act="plshuffle" data-pl="${p.id}">${ic('shuffle','sm')} Putar acak</button><hr><button class="danger" data-act="pldel" data-pl="${p.id}">${ic('trash','sm')} Hapus playlist</button>`);break}
    case 'pledit':playlistForm(S.playlists.find(p=>p.id===el.dataset.pl));break;
    case 'plshuffle':{const g='playlist:'+el.dataset.pl;S.shuffle=true;save();const ids=viewTracks(parseGo(g));if(ids.length)playList(ids,Math.floor(Math.random()*ids.length),g);else toast('Playlist ini masih kosong');break}
    case 'pldel':{const p=S.playlists.find(p=>p.id===el.dataset.pl);
      modal({title:'Hapus playlist?',danger:true,ok:'Hapus',body:`<p>“${esc(p.name)}” akan dihapus dari Koleksi kamu. Tindakan ini tidak bisa dibatalkan.</p>`,
        onOk:()=>{S.playlists=S.playlists.filter(x=>x!==p);save();toast('Playlist dihapus');if(view.type==='playlist'&&view.arg===p.id){view={type:'home'}}refresh();renderMain(true)}});break}
    case 'songdel':{const t=get(el.dataset.id);if(!t)break;
      modal({title:'Hapus file?',danger:true,ok:'Hapus',body:`<p>“${esc(t.title)}” akan dihapus dari server, juga dari playlist dan Lagu yang disukai.</p>`,
        onOk:()=>{api('delete',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:t.id})})
          .then(()=>{const id=t.id;LOCAL=LOCAL.filter(x=>x.id!==id);BY.delete(id);rebuildCatalog();S.likes.delete(id);S.recent=S.recent.filter(x=>x!==id);
            S.playlists.forEach(p=>p.tracks=p.tracks.filter(x=>x!==id));P.queue=P.queue.filter(x=>x!==id);
            if(P.cur===id){E.halt();E.playing=false;E.track=null;E.offset=0;P.playing=false;P.cur=null}
            const ci=P.seq.indexOf(id);if(ci>=0){P.seq.splice(ci,1);if(ci<P.pos)P.pos--}P.ctx=P.ctx.filter(x=>x!==id);
            save();toast('File dihapus');refresh()})
          .catch(err=>toast('Gagal menghapus: '+err.message))}});break}
    case 'upload':triggerUpload();break;
    case 'togglepanel':S.panel=!S.panel;save();layout();renderPanel();renderPlayer();break;
    case 'openpanel':if(!S.panel){S.panel=true;save();layout();renderPanel();renderPlayer()}break;
    case 'mute':S.muted=!S.muted;if(!S.muted&&S.volume===0)S.volume=.5;applyVolume();save();renderPlayer();break;
    case 'jump':{if(el.dataset.q!=null){const id=P.queue.splice(+el.dataset.q,1)[0];startTrack(id)}else{P.pos=+el.dataset.s;startTrack(P.seq[P.pos])}break}
    case 'vizmode':{const modes=['bars','wave','pulse'];S.vizMode=modes[(modes.indexOf(S.vizMode)+1)%modes.length];save();renderPanel();break}
    case 'eqpreset':{const vals=EQ_PRESETS[el.dataset.preset];if(vals){S.eq=[...vals];ensureCtx();applyEQ();save();renderPanel()}break}
    case 'theme':{S.theme=isDay()?'dark':'light';
      const r=document.documentElement;r.classList.add('theme-anim');setTimeout(()=>r.classList.remove('theme-anim'),600);
      applyTheme();save();toast(isDay()?'Mode siang':'Mode malam');break}
    case 'sleep':{openMenu(el,`<div class="mh">Timer tidur</div>
      <button data-act="setsleep" data-min="15">15 menit</button>
      <button data-act="setsleep" data-min="30">30 menit</button>
      <button data-act="setsleep" data-min="45">45 menit</button>
      <button data-act="setsleep" data-min="60">60 menit</button>
      ${sleepEnd>0?'<hr><button class="danger" data-act="setsleep" data-min="0">Matikan timer</button>':''}`);break}
    case 'setsleep':{setSleep(+el.dataset.min);break}
  }
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){if(!menu.hidden)closeMenu();else if($('#modal-root').innerHTML)$('#modal-root').innerHTML='';return}
  const tag=e.target.tagName;if(tag==='INPUT'&&e.target.type!=='range'||tag==='TEXTAREA'||tag==='SELECT')return;
  if((e.key==='Enter'||e.key===' ')&&e.target.matches('.card,.qt')){e.preventDefault();e.target.click();return}
  if(e.target.matches('button')&&(e.key===' '||e.key==='Enter'))return;
  if(e.key===' '){e.preventDefault();toggle()}
  else if(e.key==='ArrowRight'&&tag!=='INPUT'){seek(E.pos()+5)}
  else if(e.key==='ArrowLeft'&&tag!=='INPUT'){seek(E.pos()-5)}
  else if(e.key.toLowerCase()==='n'&&!e.ctrlKey&&!e.metaKey)next();
  else if(e.key.toLowerCase()==='p'&&!e.ctrlKey&&!e.metaKey)prev();
  else if(e.key.toLowerCase()==='l'&&!e.ctrlKey&&!e.metaKey)toggleLike(P.cur);
  else if(e.key==='/'){e.preventDefault();go('search')}
});
document.addEventListener('input',e=>{
  if(e.target.matches('[data-seek]')){seeking=true;const t=get(P.cur);e.target.style.setProperty('--p',(e.target.value/10)+'%');
    if(t)e.target.parentNode.querySelector('[data-cur]').textContent=fmt(e.target.value/1000*t.dur)}
  if(e.target.id==='vol'){S.volume=e.target.value/100;S.muted=false;e.target.style.setProperty('--p',e.target.value+'%');applyVolume();$('#pb-mute').innerHTML=ic(S.volume===0?'mute':'vol')}
  if(e.target.matches('[data-eq]')){
    const idx=+e.target.dataset.eq,val=+e.target.value;
    S.eq[idx]=val;ensureCtx();applyEQ();
    const lbl=document.querySelector(`[data-eqval="${idx}"]`);
    if(lbl)lbl.textContent=val>0?'+'+val:val;
    document.querySelectorAll('.eq-presets button').forEach(b=>b.classList.remove('on'));
  }
});
document.addEventListener('change',e=>{
  if(e.target.matches('[data-seek]')){seeking=false;const t=get(P.cur);if(t)seek(e.target.value/1000*t.dur);else e.target.value=0}
  if(e.target.id==='vol'||e.target.matches('[data-eq]'))save();
});
document.addEventListener('scroll',closeMenu,true);
addEventListener('resize',()=>{closeMenu()});

/* ============ boot ============ */
$('#brand-mark').innerHTML='<img src="icons/logo.png" alt="Logo Kiwify">';
$('#btn-newpl').innerHTML=ic('plus');
$('#btn-upload').innerHTML=ic('upload','sm')+' Unggah lagu sendiri';
$('#btn-back').innerHTML=ic('back');
$('#btn-msg').innerHTML=ic('msg');
updateNotifBtn();
const notifBtn=$('#btn-notif');
if(notifBtn){
  notifBtn.onclick=async()=>{
    if(!('Notification' in window)){toast('Browser ini tidak mendukung notifikasi');return}
    if(Notification.permission==='default'){
      const perm=await Notification.requestPermission();
      if(perm==='granted'){localStorage.setItem(NOTIF_MUTE_KEY,'0');toast('Notifikasi pesan diaktifkan')}
      else{toast('Izin notifikasi ditolak browser')}
    }else if(Notification.permission==='denied'){
      toast('Izin notifikasi diblokir. Aktifkan lewat ikon gembok di address bar browser.');
    }else{
      const nextMute=!isNotifMuted('');
      localStorage.setItem(NOTIF_MUTE_KEY,nextMute?'1':'0');
      toast(nextMute?'Notifikasi pesan dibisukan':'Notifikasi pesan diaktifkan');
    }
    updateNotifBtn();
  };
}
if('serviceWorker' in navigator){
  navigator.serviceWorker.addEventListener('message',ev=>{
    if(ev.data&&ev.data.type==='OPEN_CHAT'&&ev.data.peerId){
      CHAT_WITH=String(ev.data.peerId);
      go('messages');
    }
  });
}
$('#btn-sleep').innerHTML=ic('timer');
applyTheme();
$('#btn-panel-top').innerHTML=ic('panel');
$('#btn-panel-close').innerHTML=ic('close');
$('#pb-panel').innerHTML=ic('queue');
$('#pb-like').innerHTML=ic('heart');
$('#tabbar').innerHTML=`<button data-act="go" data-go="home">${ic('home','lg')}Beranda</button>
  <button data-act="go" data-go="search">${ic('search','lg')}Cari</button>
  <button data-act="go" data-go="messages">${ic('msg','lg')}Pesan</button>
  <button data-act="go" data-go="pet">${ic('pet','lg')}Pet</button>
  <button data-act="go" data-go="library">${ic('library','lg')}Koleksi</button>`;
clockTick();
(async function boot(){
  try{const p=await api('ping');SERVER=!!p.ok;USER=p.user||null}catch(e){SERVER=false}
  let d=null;
  if(SERVER){
    await syncSocial();
    try{d=(await api('state')).state}catch(e){}
    if(USER){startChatPolling();if(typeof startCallPolling==='function')startCallPolling();}
  }
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&SERVER){metaLoad(true);usersLoad(true);if(USER)pollMessages()}});
  if(!d&&!USER)d=readLocal();
  applyState(d);
  if(SERVER){await metaLoad();usersSig=JSON.stringify(USERS.map(u=>[u.id,u.username,u.bio,u.avatar]));setInterval(()=>{if(!document.hidden){metaLoad(true);usersLoad(true)}},20000)}
  if(SERVER&&!d)save();
  const st=$('#srv-status');st.textContent=SERVER?'● Tersimpan di server PHP':'● Mode offline (tanpa PHP)';st.classList.toggle('on',SERVER);
  P.cur=S.recent.find(get)||null;
  if(P.cur){const t=get(P.cur);
    if(t.local){P.ctx=LOCAL.map(x=>x.id);P.ctxKey='local'}else{P.ctx=TRACKS.filter(x=>x.album===t.album).map(x=>x.id);P.ctxKey='album:'+t.album}
    P.seq=P.ctx.slice();P.pos=P.seq.indexOf(P.cur);E.track=t;applyDynamicAccent(t)}
  try{const cp=new URLSearchParams(location.search).get('chat');if(cp&&USER){CHAT_WITH=String(cp);view={type:'messages'}}}catch(e){}
  layout();refresh();renderMain(true);requestAnimationFrame(frame);
})();
function clockTick(){const d=new Date();const p=n=>String(n).padStart(2,'0');
  $('#clock-t').textContent=`${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
  let ds='';try{ds=d.toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}catch(e){ds=d.toDateString()}
  $('#clock-d').textContent=ds;$('#clock').title=ds;
  const g=document.querySelector('.greet');if(g&&g.textContent!==greet())g.textContent=greet();
  setTimeout(clockTick,1000-d.getMilliseconds()+5)}

/* ============ presence (last seen) & read receipts (centang 1 / 2 / 2 biru) ============ */
(function injectChatStatusStyles(){
  if(document.getElementById('kiwify-chat-status-css'))return;
  const st=document.createElement('style');
  st.id='kiwify-chat-status-css';
  st.textContent=`
    .presence-dot{position:absolute;right:0;bottom:0;width:9px;height:9px;border-radius:50%;background:var(--muted,#8b93a7);border:2px solid var(--bg,#12141a)}
    .presence-dot.online{background:#22c55e}
    .presence-dot-inline{display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--muted,#8b93a7)}
    .presence-dot-inline.online{background:#22c55e}
    .presence-sub{font-size:11px;color:var(--muted,#8b93a7);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .presence-sub.online{color:#22c55e;font-weight:500}
    .unread-badge{background:var(--accent,#f3b13c);color:#111;font-size:10px;font-weight:700;padding:1px 6px;border-radius:999px;line-height:1.3}
    .msg-tick{font-size:11px;font-weight:700;letter-spacing:-1.5px;line-height:1;user-select:none}
    .msg-tick.sent{opacity:.65}
    .msg-tick.delivered{opacity:.85}
    .msg-tick.read{color:#38bdf8;opacity:1;text-shadow:0 0 6px rgba(56,189,248,.35)}
    .user-pill{display:inline-flex;align-items:center;gap:7px}
    .user-pill-av{width:20px;height:20px;border-radius:50%;object-fit:cover;flex-shrink:0}
    .chat-av-wrap{position:relative;display:inline-flex;flex-shrink:0}
    .chat-avatar.has-img{object-fit:cover;background:var(--surface-2,#222)}
    .chat-peer-btn{display:flex;align-items:center;gap:10px;background:none;border:none;color:inherit;padding:2px 6px 2px 0;cursor:pointer;min-width:0;border-radius:8px}
    .chat-peer-btn:hover{background:rgba(255,255,255,.05)}
    .peer-bio-inline{color:var(--muted,#8b93a7);font-weight:400;max-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .prof-edit-wrap{display:grid;gap:12px}
    .prof-av-editor{display:flex;align-items:center;gap:14px;padding:8px 0}
    .prof-av-large{width:76px;height:76px;border-radius:50%;background:var(--accent,#f3b13c);color:#111;font-weight:700;font-size:28px;display:grid;place-items:center;overflow:hidden;flex-shrink:0;border:2px solid rgba(255,255,255,.15)}
    .prof-av-large img{width:100%;height:100%;object-fit:cover}
    .prof-av-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
    .prof-card{display:grid;justify-items:center;text-align:center;gap:4px;padding:8px 0}
    .prof-bio-box{margin-top:10px;width:100%;padding:10px 12px;border-radius:10px;background:rgba(255,255,255,.05);font-size:13px;line-height:1.45;white-space:pre-wrap;word-break:break-word}
  `;
  document.head.appendChild(st);
})();
