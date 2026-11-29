/* Kiwify Chat — tampilan & fitur ala Telegram + stiker kustom + panggilan suara.
   Memakai state global dari app.js (USER, USERS, MESSAGES, CHAT_WITH, api, esc, toast, ...). */
(function(){
'use strict';
const LS=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const LSset=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};

const IC={
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  back:'<path d="M15 5l-7 7 7 7"/>',
  more:'<circle cx="12" cy="5" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="12" cy="19" r="1.4"/>',
  smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14c1 1.6 2.4 2.4 4 2.4s3-.8 4-2.4"/><path d="M9 9.5h.01M15 9.5h.01"/>',
  send:'<path d="M21 3 10 14"/><path d="M21 3l-7 18-4-7-7-4z"/>',
  music:'<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
  reply:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 6 6v3"/>',
  copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
  trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  fwd:'<path d="m15 5 5 5-5 5"/><path d="M20 10H10a6 6 0 0 0-6 6v3"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14a6.5 6.5 0 0 1 3.5 6"/>',
  sticker:'<path d="M20 12a8 8 0 1 1-8-8h1a7 7 0 0 0 7 7z"/><path d="M9 10h.01M13 13c-.8.8-2.2.8-3 0"/>',
  image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.7"/><path d="m21 16-5-5-8 8"/>',
  check:'<path d="m5 12 5 5 9-10"/>',
  bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
  bellOff:'<path d="M6 16V11a6 6 0 0 1 9-5.2M18 11v5l2 2H4M10 21h4M3 3l18 18"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  refresh:'<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/>',
  palette:'<path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-1 1.6-2-.5-1.3.2-2.5 1.6-2.5H17a4 4 0 0 0 4-4c0-5-4-9.5-9-9.5z"/><path d="M7.5 11h.01M10 7.5h.01M14.5 7.5h.01"/>',
  eraser:'<path d="m7 21 11-11-4-4L3 17l3 4z"/><path d="M21 21H7"/>',
  chat:'<path d="M21 12a8 8 0 0 1-11.7 7L4 20l1.1-4.2A8 8 0 1 1 21 12z"/>',
  phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  phoneOff:'<path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91"/><line x1="23" y1="1" x2="1" y2="23"/>',
  mic:'<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/>',
  micOff:'<line x1="1" y1="1" x2="23" y2="23"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V5a3 3 0 0 0-5.94-.6"/><path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"/><line x1="12" y1="19" x2="12" y2="22"/>'
};
const ico=(n,c='')=>`<svg class="ck-ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]||''}</svg>`;

const EMOJI={
  'Wajah':'😀 😃 😄 😁 😆 😅 😂 🤣 🥲 😊 😇 🙂 😉 😍 🥰 😘 😋 😜 🤪 😎 🤩 🥳 😏 😒 😞 😔 😟 😕 🙁 😣 😖 😫 😩 🥺 😢 😭 😤 😠 😡 🤯 😳 🥵 🥶 😱 😨 😰 😥 😓 🤗 🤔 🤭 🤫 😶 😐 😑 😬 🙄 😯 😴 🤤 😪 😵 🤐 🥴 🤢 🤮 🤧 😷 🤒 🤕'.split(' '),
  'Gestur':'👍 👎 👌 ✌️ 🤞 🤟 🤘 🤙 👈 👉 👆 👇 ☝️ ✋ 🤚 🖐 👋 👏 🙌 🤝 🙏 💪 ✍️ 🫶 🫰 🤌'.split(' '),
  'Hati & simbol':'❤️ 🧡 💛 💚 💙 💜 🖤 🤍 🤎 💔 ❣️ 💕 💞 💓 💗 💖 💘 💝 ✨ ⭐ 🌟 🔥 💯 ✅ ❌ ⚡ 💥 💫 🎉 🎊'.split(' '),
  'Musik & hobi':'🎵 🎶 🎧 🎤 🎸 🎹 🥁 🎷 🎺 🎻 📻 🎬 🎮 📚 ✏️ 🎨 ⚽ 🏀 🏍 🚗 ✈️ 🌙 ☀️ 🌈 ☕ 🍜 🍕 🍔 🍟 🍩 🍫 🍰 🐱 🐶 🦈 🐟'.split(' ')
};

const BGS=[['aurora','Aurora'],['sage','Sage'],['night','Malam'],['sunset','Senja'],['dots','Titik'],['plain','Polos']];

const CK={
  ui:{q:'',filter:'all',menu:false,hmenu:false,panel:null,ptab:'emoji',stab:'mine',open:false,mm:null,reply:null,find:null},
  bg:LS('kiwify.chat.bg','aurora'),
  muted:new Set(LS('kiwify.chat.muted',[])),
  hidden:new Set(LS('kiwify.chat.hidden',[])),
  cleared:LS('kiwify.chat.cleared',{}),
  draft:'',
  seenWith:'',
  scrollTop:null,
  renderedMsgIds:new Set(),
  stk:new Map(),mine:[],comm:[],stkTried:new Set(),stkFetching:false,stkLoaded:{mine:false,comm:false},
  call:{status:'idle',peerId:null,peerName:'',callId:null,muted:false,seconds:0,timer:null,pollTimer:null,pc:null,stream:null,remoteAudio:null,pendingCandidates:[]}
};

/* ---------- parsing pesan ---------- */
function parse(m){
  let t=String(m.text||''),reply=null,stk=null,x;
  if((x=t.match(/^⟦r:([^⟧]+)⟧/))){reply=x[1];t=t.slice(x[0].length)}
  if((x=t.match(/^⟦s:([A-Za-z0-9_]+)⟧/))){stk=x[1];t=t.slice(x[0].length)}
  return {text:t.trim(),reply,stk};
}
function preview(m){
  if(!m)return 'Pesan';
  const p=parse(m);
  if(p.stk)return '🖼 Stiker';
  if(p.text)return p.text;
  if(m.songId){const s=get(m.songId);return '🎵 '+(s?s.title:(m.songTitle||'Lagu'))}
  return 'Pesan';
}
const sameId=(a,b)=>String(a)===String(b);
const meId=()=>USER?String(USER.id):'';
function threadOf(peerId){
  const clr=CK.cleared[peerId]||0;
  return MESSAGES.filter(m=>{
    const mine=sameId(m.fromId,meId())&&sameId(m.toId,peerId),theirs=sameId(m.fromId,peerId)&&sameId(m.toId,meId());
    if(!mine&&!theirs)return false;
    if(CK.hidden.has(String(m.id)))return false;
    if((m.ts||0)<=clr)return false;
    return true;
  });
}
function fmtListTime(m){
  if(!m)return '';
  const d=new Date(m.createdAt||(m.ts||0)*1000),n=new Date();
  if(d.toDateString()===n.toDateString())return d.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});
  if(n-d<6*864e5)return d.toLocaleDateString('id-ID',{weekday:'short'});
  return d.toLocaleDateString('id-ID',{day:'numeric',month:'short'});
}
function dayLabel(d){
  const n=new Date(),y=new Date(n.getTime()-864e5);
  if(d.toDateString()===n.toDateString())return 'Hari ini';
  if(d.toDateString()===y.toDateString())return 'Kemarin';
  return d.toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:d.getFullYear()===n.getFullYear()?undefined:'numeric'});
}
const hhmm=m=>new Date(m.createdAt||(m.ts||0)*1000).toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});
function linkify(s){return esc(s).replace(/(https?:\/\/[^\s<]+)/g,u=>`<a href="${u}" target="_blank" rel="noopener noreferrer">${u}</a>`)}
function hi(s,q){
  const h=linkify(s);if(!q)return h;
  try{return h.replace(new RegExp('('+q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','gi'),'<mark>$1</mark>')}catch(e){return h}
}
const EMOJI_ONLY=/^(?:\p{Extended_Pictographic}[\ufe0f\u200d\p{Extended_Pictographic}]*\s*){1,4}$/u;

/* ---------- panggilan suara (WebRTC + signaling) ---------- */
const RTC_CFG={iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'}]};
const fmtDur=s=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;

function renderCallUi(){
  let host=document.getElementById('ck-call-root');
  if(!host){
    host=document.createElement('div');
    host.id='ck-call-root';
    document.body.appendChild(host);
  }
  const c=CK.call;
  if(c.status==='idle'){host.innerHTML='';return}
  const peer=USERS.find(u=>sameId(u.id,c.peerId))||{username:c.peerName||'Pengguna'};
  if(c.status==='incoming'){
    host.innerHTML=`<div class="ck-call-banner">
      <div class="ck-call-info">${renderUserAvatar(peer,'ck-av')}<span><b>${esc(peer.username)}</b><small>Panggilan suara masuk…</small></span></div>
      <div class="ck-call-acts">
        <button type="button" class="ck-cbtn accept" id="ck-call-accept" title="Terima">${ico('phone')}</button>
        <button type="button" class="ck-cbtn hangup" id="ck-call-reject" title="Tolak">${ico('phoneOff')}</button>
      </div>
    </div>`;
    host.querySelector('#ck-call-accept').onclick=acceptCall;
    host.querySelector('#ck-call-reject').onclick=()=>endCall('reject');
    return;
  }
  const label=c.status==='calling'?'Memanggil…':c.status==='connecting'?'Menghubungkan…':fmtDur(c.seconds);
  host.innerHTML=`<div class="ck-call-bar ${c.status}">
    <div class="ck-call-info">${renderUserAvatar(peer,'ck-av')}<span><b>${esc(peer.username)}</b><small id="ck-call-dur">${label}</small></span></div>
    <div class="ck-call-acts">
      <button type="button" class="ck-cbtn${c.muted?' on':''}" id="ck-call-mute" title="${c.muted?'Aktifkan mic':'Bisukan mic'}">${ico(c.muted?'micOff':'mic')}</button>
      <button type="button" class="ck-cbtn hangup" id="ck-call-hangup" title="Tutup panggilan">${ico('phoneOff')}</button>
    </div>
  </div>`;
  host.querySelector('#ck-call-mute').onclick=toggleCallMute;
  host.querySelector('#ck-call-hangup').onclick=()=>endCall('hangup');
}

function startCallTimer(){
  clearInterval(CK.call.timer);
  CK.call.seconds=0;
  CK.call.timer=setInterval(()=>{
    CK.call.seconds++;
    const el=document.getElementById('ck-call-dur');
    if(el&&CK.call.status==='connected')el.textContent=fmtDur(CK.call.seconds);
  },1000);
}

function getCallUser(){
  if(typeof USER!=='undefined'&&USER&&USER.id)return USER;
  if(window.USER&&window.USER.id)return window.USER;
  try{
    const s=JSON.parse(localStorage.getItem('kiwify.sb_user.v1')||'null');
    if(s&&s.id)return s;
  }catch(e){}
  return null;
}

async function sendSignal(toId,payload){
  const activeUser=getCallUser();
  if(!activeUser||!toId)return;
  await api('call_signal',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({toId:String(toId),signal:payload})});
}

async function ensurePeerConnection(peerId){
  if(CK.call.pc)return CK.call.pc;
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){
    throw new Error('Browser tidak mendukung akses mikrofon atau belum menggunakan HTTPS.');
  }
  const stream=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
  CK.call.stream=stream;
  const pc=new RTCPeerConnection(RTC_CFG);
  CK.call.pc=pc;
  stream.getTracks().forEach(t=>pc.addTrack(t,stream));
  pc.ontrack=ev=>{
    if(!CK.call.remoteAudio){
      const au=document.createElement('audio');
      au.autoplay=true;au.playsInline=true;
      document.body.appendChild(au);
      CK.call.remoteAudio=au;
    }
    CK.call.remoteAudio.srcObject=ev.streams[0];
  };
  pc.onicecandidate=ev=>{
    if(ev.candidate){
      sendSignal(peerId,{type:'candidate',callId:CK.call.callId,candidate:ev.candidate}).catch(()=>{});
    }
  };
  pc.onconnectionstatechange=()=>{
    if(pc.connectionState==='connected'){
      CK.call.status='connected';
      startCallTimer();
      renderCallUi();
    }else if(pc.connectionState==='failed'||pc.connectionState==='disconnected'||pc.connectionState==='closed'){
      cleanupCall(false);
    }
  };
  return pc;
}

async function startVoiceCall(peerId){
  const activeUser=getCallUser();
  if(!peerId||!activeUser||sameId(peerId,String(activeUser.id)))return;
  if(CK.call.status!=='idle'){toast('Sedang ada panggilan aktif');return}
  const peer=USERS.find(u=>sameId(u.id,peerId));
  const callId='c_'+Date.now()+'_'+Math.random().toString(36).slice(2,7);
  CK.call={...CK.call,status:'calling',peerId,peerName:peer?peer.username:'',callId,muted:false,seconds:0,pendingCandidates:[]};
  renderCallUi();
  try{
    const pc=await ensurePeerConnection(peerId);
    const offer=await pc.createOffer();
    await pc.setLocalDescription(offer);
    await sendSignal(peerId,{type:'offer',callId,fromName:activeUser.username,sdp:offer});
  }catch(err){
    cleanupCall(false);
    toast(err.message||'Gagal memulai panggilan suara');
  }
}

async function acceptCall(){
  const c=CK.call;
  if(c.status!=='incoming'||!c.peerId||!c.remoteOffer)return;
  c.status='connecting';
  renderCallUi();
  try{
    const pc=await ensurePeerConnection(c.peerId);
    await pc.setRemoteDescription(new RTCSessionDescription(c.remoteOffer));
    for(const cand of c.pendingCandidates){
      try{await pc.addIceCandidate(new RTCIceCandidate(cand))}catch(e){}
    }
    c.pendingCandidates=[];
    const answer=await pc.createAnswer();
    await pc.setLocalDescription(answer);
    await sendSignal(c.peerId,{type:'answer',callId:c.callId,sdp:answer});
    c.status='connected';
    startCallTimer();
    renderCallUi();
  }catch(err){
    cleanupCall(false);
    toast(err.message||'Gagal menjawab panggilan');
  }
}

function toggleCallMute(){
  if(!CK.call.stream)return;
  CK.call.muted=!CK.call.muted;
  CK.call.stream.getAudioTracks().forEach(t=>{t.enabled=!CK.call.muted});
  renderCallUi();
}

function cleanupCall(notifyPeer=true){
  const peerId=CK.call.peerId,callId=CK.call.callId;
  clearInterval(CK.call.timer);
  if(CK.call.pc){try{CK.call.pc.close()}catch(e){}}
  if(CK.call.stream){try{CK.call.stream.getTracks().forEach(t=>t.stop())}catch(e){}}
  if(CK.call.remoteAudio){try{CK.call.remoteAudio.srcObject=null;CK.call.remoteAudio.remove()}catch(e){}}
  if(notifyPeer&&peerId){sendSignal(peerId,{type:'hangup',callId}).catch(()=>{})}
  CK.call={status:'idle',peerId:null,peerName:'',callId:null,muted:false,seconds:0,timer:null,pollTimer:CK.call.pollTimer,pc:null,stream:null,remoteAudio:null,pendingCandidates:[],remoteOffer:null};
  renderCallUi();
}
function endCall(reason='hangup'){
  const peerId=CK.call.peerId,callId=CK.call.callId;
  cleanupCall(false);
  if(peerId){
    sendSignal(peerId,{type:reason==='reject'?'reject':'hangup',callId}).catch(()=>{});
  }
  toast(reason==='reject'?'Panggilan ditolak':'Panggilan diakhiri');
}

async function handleIncomingSignal(sig){
  const activeUser=getCallUser();
  if(!sig||!sig.type||!activeUser)return;
  const fromId=String(sig.fromId||'');
  if(!fromId||sameId(fromId,String(activeUser.id)))return;

  if(sig.type==='offer'){
    if(CK.call.status!=='idle'){
      if(!sameId(fromId,CK.call.peerId)){
        sendSignal(fromId,{type:'hangup',callId:sig.callId}).catch(()=>{});
      }
      return;
    }
    const peer=(typeof USERS!=='undefined'&&Array.isArray(USERS)?USERS:[]).find(u=>sameId(u.id,fromId));
    CK.call={
      ...CK.call,
      status:'incoming',
      peerId:fromId,
      peerName:sig.fromName||(peer?peer.username:'Pengguna'),
      callId:sig.callId,
      remoteOffer:sig.sdp,
      pendingCandidates:Array.isArray(CK.call.pendingCandidates)?CK.call.pendingCandidates:[]
    };
    renderCallUi();
  }else if(sig.type==='answer'){
    if(CK.call.pc&&CK.call.status==='calling'){
      await CK.call.pc.setRemoteDescription(new RTCSessionDescription(sig.sdp));
      for(const cand of CK.call.pendingCandidates){
        try{await CK.call.pc.addIceCandidate(new RTCIceCandidate(cand))}catch(e){}
      }
      CK.call.pendingCandidates=[];
      CK.call.status='connecting';
      renderCallUi();
    }
  }else if(sig.type==='candidate'){
    if(!sig.candidate)return;
    if(CK.call.pc&&CK.call.pc.remoteDescription){
      try{await CK.call.pc.addIceCandidate(new RTCIceCandidate(sig.candidate))}catch(e){}
    }else{
      CK.call.pendingCandidates.push(sig.candidate);
    }
  }else if(sig.type==='reject'){
    if(sameId(fromId,CK.call.peerId)){
      cleanupCall(false);
      toast('Panggilan ditolak');
    }
  }else if(sig.type==='hangup'){
    if(sameId(fromId,CK.call.peerId)){
      cleanupCall(false);
      toast('Panggilan ditutup');
    }
  }
}

function startCallPolling(){
  if(CK.call.pollTimer)clearInterval(CK.call.pollTimer);
  const tick=async()=>{
    const activeUser=getCallUser();
    if(!activeUser||!activeUser.id||typeof api!=='function')return;
    try{
      const r=await api('call_poll');
      if(r&&Array.isArray(r.signals)){
        for(const s of r.signals)await handleIncomingSignal(s);
      }
    }catch(e){}
  };
  tick();
  CK.call.pollTimer=setInterval(tick,1200);
}
window.startCallPolling=startCallPolling;
window.cleanupCall=cleanupCall;
startCallPolling();

/* ---------- stiker: cache & pemuatan ---------- */
function stkAdd(list){(list||[]).forEach(s=>{if(s&&s.id&&s.image)CK.stk.set(s.id,s)})}
async function stkFetchIds(ids){
  ids=ids.filter(i=>!CK.stk.has(i)&&!CK.stkTried.has(i));
  if(!ids.length)return false;
  ids.forEach(i=>CK.stkTried.add(i));
  try{const r=await api('stickers',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ids})});stkAdd(r.stickers);return true}catch(e){return false}
}
async function stkLoadScope(scope){
  try{
    const r=await api('stickers',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({scope})});
    const list=(r.stickers||[]).filter(s=>s&&s.image);stkAdd(list);
    CK[scope==='mine'?'mine':'comm']=list.map(s=>s.id);CK.stkLoaded[scope==='mine'?'mine':'comm']=true;
  }catch(e){}
}
let stkTimer=null;
function stkEnsure(root){
  const need=[...root.querySelectorAll('[data-stk-need]')].map(e=>e.dataset.stkNeed).filter(i=>!CK.stk.has(i)&&!CK.stkTried.has(i));
  if(!need.length)return;
  clearTimeout(stkTimer);
  stkTimer=setTimeout(async()=>{if(await stkFetchIds([...new Set(need)]))redraw()},120);
}

/* ---------- render (dioptimasi agar tidak lag saat membuka chat) ---------- */
let redrawRaf=0,redrawForce=false;
function redraw(force=false){
  if(force)redrawForce=true;
  if(redrawRaf)return;
  redrawRaf=requestAnimationFrame(()=>{
    const f=redrawForce;
    redrawRaf=0;redrawForce=false;
    if(typeof view!=='undefined'&&view.type==='messages'&&typeof refreshChatView==='function'){
      refreshChatView(f);
    }
  });
}

function chatItems(peers){
  const q=CK.ui.q.trim().toLowerCase(),f=CK.ui.filter;
  return peers.map(u=>{
    const th=threadOf(u.id),last=th[th.length-1]||null;
    const unread=th.filter(m=>sameId(m.fromId,u.id)&&!m.readAt).length;
    return {u,last,unread,online:isUserOnline(u),ts:last?(last.ts||0):0};
  }).filter(x=>(!q||x.u.username.toLowerCase().includes(q))&&(f==='all'||(f==='unread'&&x.unread)||(f==='online'&&x.online)))
    .sort((a,b)=>b.ts-a.ts||a.u.username.localeCompare(b.u.username));
}
function listHtml(peers){
  const items=chatItems(peers);
  if(!items.length)return `<div class="ck-empty-list">${CK.ui.q?'Tidak ada hasil.':CK.ui.filter==='unread'?'Tidak ada pesan belum dibaca.':CK.ui.filter==='online'?'Tidak ada yang online.':'Belum ada pengguna lain.'}</div>`;
  return items.map(({u,last,unread,online})=>{
    const mine=last&&sameId(last.fromId,meId());
    const tk=mine?getMsgTickInfo(last,u):null;
    const muted=CK.muted.has(String(u.id));
    return `<button class="ck-item${sameId(u.id,CHAT_WITH)&&CK.ui.open?' on':''}" data-ck="open" data-v="${esc(u.id)}">
      <span class="ck-avw">${renderUserAvatar(u,'ck-av')}<i class="ck-dot${online?' on':''}"></i></span>
      <span class="ck-imid">
        <span class="ck-irow"><b>${esc(u.username)}</b>${muted?`<span class="ck-mute">${ico('bellOff')}</span>`:''}<small class="${unread&&!muted?'hot':''}">${mine&&tk?`<span class="ck-tk ${tk.cls}">${tk.ticks}</span>`:''}${fmtListTime(last)}</small></span>
        <span class="ck-irow"><span class="ck-prev">${last?(mine?'<em>Kamu:</em> ':'')+esc(preview(last)):`<em>${esc(fmtLastSeen(u))}</em>`}</span>${unread?`<span class="ck-badge${muted?' mute':''}">${unread}</span>`:''}</span>
      </span></button>`;
  }).join('');
}
function menuHtml(){
  const it=(a,i,t)=>`<button data-ck="${a}">${ico(i)}<span>${t}</span></button>`;
  return `<div class="ck-pop ck-menu">
    <div class="ck-menu-me">${renderUserAvatar(USER,'ck-av')}<span><b>${esc(USER.username)}</b><small>${USER.bio?esc(USER.bio):'Ketuk Profil saya untuk mengisi bio'}</small></span></div>
    ${it('myprofile','user','Profil saya')}${it('contacts','users','Kontak')}${it('mystickers','sticker','Stiker saya')}${it('bgpick','palette','Latar chat')}
    ${it('upload','music','Unggah &amp; kirim lagu')}${it('readall','check','Tandai semua dibaca')}${it('reload','refresh','Muat ulang')}</div>`;
}
function headMenuHtml(peer){
  const muted=CK.muted.has(String(peer.id));
  const it=(a,i,t,c='')=>`<button class="${c}" data-ck="${a}">${ico(i)}<span>${t}</span></button>`;
  return `<div class="ck-pop ck-hmenu">${it('call','phone','Telepon suara')}${it('profile','user','Lihat profil')}${it('searchchat','search','Cari di chat')}${it('mute',muted?'bell':'bellOff',muted?'Aktifkan notifikasi':'Bisukan')}${it('songpick','music','Kirim lagu')}${it('clearchat','eraser','Bersihkan riwayat','danger')}</div>`;
}
function bubbleHtml(m,peer,p,q,grp,isFresh){
  const me=sameId(m.fromId,meId());
  const tk=me?getMsgTickInfo(m,peer):null;
  const animCls=isFresh?' anim':'';
  let inner='';
  if(p.reply){
    const rm=MESSAGES.find(x=>sameId(x.id,p.reply));
    inner+=`<div class="ck-quote" data-ck="jump" data-v="${esc(p.reply)}"><b>${rm?(sameId(rm.fromId,meId())?'Kamu':esc(rm.fromName||peer.username)):'Pesan'}</b><span>${rm?esc(preview(rm)).slice(0,90):'Pesan tidak tersedia'}</span></div>`;
  }
  const time=`<span class="ck-time">${hhmm(m)}${tk?`<span class="ck-tk ${tk.cls}" title="${esc(tk.title)}">${tk.ticks}</span>`:''}${m._pending?'<span class="ck-tk sent">🕓</span>':''}</span>`;
  if(p.stk&&!inner){
    const s=CK.stk.get(p.stk);
    return `<div class="ck-msg ${me?'me':'them'} stk ${grp}${animCls}" data-mid="${esc(m.id)}">${s?`<img class="ck-stk" src="${esc(s.image)}" alt="Stiker" draggable="false" decoding="async">`:`<span class="ck-stk ck-ph" data-stk-need="${esc(p.stk)}"></span>`}${time}${menuBtn(m)}${mmHtml(m,p,me)}</div>`;
  }
  if(p.stk)inner+=s2(p.stk);
  const big=p.text&&!m.songId&&!p.stk&&EMOJI_ONLY.test(p.text);
  if(p.text)inner+=`<div class="ck-text${big?' big':''}">${hi(p.text,q)}</div>`;
  if(m.songId){
    const song=get(m.songId);
    inner+=`<button class="ck-song" data-act="playsongid" data-id="${esc(m.songId)}"><span class="ck-song-ic">${ico('music')}</span><span><b>${esc(song?song.title:(m.songTitle||'Lagu dibagikan'))}</b><small>${song?esc(song.artist):'Ketuk untuk memutar'}</small></span></button>`;
  }
  return `<div class="ck-msg ${me?'me':'them'} ${grp}${big?' bigemoji':''}${animCls}" data-mid="${esc(m.id)}">${inner}${time}${menuBtn(m)}${mmHtml(m,p,me)}</div>`;
}
function s2(id){const s=CK.stk.get(id);return s?`<img class="ck-stk inline" src="${esc(s.image)}" alt="Stiker" decoding="async">`:`<span class="ck-stk inline ck-ph" data-stk-need="${esc(id)}"></span>`}
const menuBtn=m=>m._pending?'':`<button class="ck-mbtn" data-ck="mm" data-v="${esc(m.id)}" aria-label="Menu pesan">${ico('more')}</button>`;
function mmHtml(m,p,me){
  if(CK.ui.mm!==String(m.id))return '';
  const it=(a,i,t,c='')=>`<button class="${c}" data-ck="${a}" data-v="${esc(m.id)}">${ico(i)}<span>${t}</span></button>`;
  return `<div class="ck-pop ck-mm">${it('reply','reply','Balas')}${p.text?it('copy','copy','Salin teks'):''}${it('forward','fwd','Teruskan')}${it('delme','trash','Hapus untuk saya','danger')}${me?it('delall','trash','Hapus untuk semua','danger'):''}</div>`;
}
function panelHtml(){
  const t=CK.ui.panel;if(!t)return '';
  const tabs=`<div class="ck-ptabs"><button class="${CK.ui.ptab==='emoji'?'on':''}" data-ck="ptab" data-v="emoji">Emoji</button><button class="${CK.ui.ptab==='stk'?'on':''}" data-ck="ptab" data-v="stk">Stiker</button></div>`;
  let body='';
  if(CK.ui.ptab==='emoji'){
    body=Object.entries(EMOJI).map(([g,l])=>`<h4>${g}</h4><div class="ck-egrid">${l.map(e=>`<button type="button" data-ck="emoji" data-v="${e}">${e}</button>`).join('')}</div>`).join('');
  }else{
    const mineTab=CK.ui.stab==='mine';
    const ids=mineTab?CK.mine:CK.comm;
    body=`<div class="ck-stabs"><button class="${mineTab?'on':''}" data-ck="stab" data-v="mine">Stiker saya</button><button class="${!mineTab?'on':''}" data-ck="stab" data-v="comm">Komunitas</button></div>
      <div class="ck-sgrid">${mineTab?`<button type="button" class="ck-snew" data-ck="newsticker" title="Buat stiker">${ico('plus')}<span>Buat</span></button>`:''}
      ${ids.map(id=>{const s=CK.stk.get(id);return s?`<button type="button" class="ck-sitem" data-ck="sendstk" data-v="${esc(id)}" title="${esc(s.name||'Stiker')}"><img src="${esc(s.image)}" alt="" loading="lazy" decoding="async"></button>`:''}).join('')}</div>
      ${!ids.length?`<p class="ck-hint">${CK.stkLoaded[mineTab?'mine':'comm']?(mineTab?'Belum ada stiker. Ketuk “Buat” untuk membuat stiker dari fotomu.':'Belum ada stiker komunitas.'):'Memuat stiker…'}</p>`:''}`;
  }
  return `<div class="ck-panel">${tabs}<div class="ck-pbody">${body}</div></div>`;
}
function feedHtml(peer){
  const th=threadOf(peer.id),q=CK.ui.find;
  const list=q?th.filter(m=>preview(m).toLowerCase().includes(q.toLowerCase())):th;
  if(!list.length){
    return `<div class="ck-blank sm">${q?'Tidak ada pesan yang cocok.':`Belum ada pesan dengan ${esc(peer.username)}.<br>Sapa, kirim lagu, atau kirim stiker!`}</div>`;
  }
  const firstOpen=!CK.renderedMsgIds.size;
  let html='',lastDay='',prev=null;
  list.forEach((m,i)=>{
    const d=new Date(m.createdAt||(m.ts||0)*1000),day=d.toDateString();
    if(day!==lastDay){html+=`<div class="ck-day"><span>${dayLabel(d)}</span></div>`;lastDay=day;prev=null}
    const next=list[i+1];
    const sameP=prev&&sameId(prev.fromId,m.fromId)&&Math.abs((m.ts||0)-(prev.ts||0))<300;
    const sameN=next&&sameId(next.fromId,m.fromId)&&Math.abs((next.ts||0)-(m.ts||0))<300&&new Date(next.createdAt||(next.ts||0)*1000).toDateString()===day;
    const mid=String(m.id);
    const isFresh=!firstOpen&&!CK.renderedMsgIds.has(mid);
    html+=bubbleHtml(m,peer,parse(m),q,(sameP?'cont':'first')+(sameN?' more':' last'),isFresh);
    prev=m;
  });
  return html;
}
function mainHtml(peer){
  if(!peer)return `<div class="ck-blank">${ico('chat')}<b>Pilih chat untuk mulai</b><span>Kirim pesan, lagu, emoji, atau stiker buatanmu sendiri.</span></div>`;
  const online=isUserOnline(peer),q=CK.ui.find,rp=CK.ui.reply;
  return `<header class="ck-head">
      <button class="ck-ibtn ck-backbtn" data-ck="back" aria-label="Kembali">${ico('back')}</button>
      <button class="ck-peer" data-ck="profile"><span class="ck-avw">${renderUserAvatar(peer,'ck-av')}<i class="ck-dot${online?' on':''}"></i></span>
        <span><b>${esc(peer.username)}</b><small class="${online?'on':''}">${esc(fmtLastSeen(peer))}</small></span></button>
      <button class="ck-ibtn ck-callbtn" data-ck="call" aria-label="Telepon suara" title="Telepon suara">${ico('phone')}</button>
      <button class="ck-ibtn" data-ck="searchchat" aria-label="Cari di chat">${ico('search')}</button>
      <button class="ck-ibtn" data-ck="hmenu" aria-label="Menu chat">${ico('more')}</button>
      ${CK.ui.hmenu?headMenuHtml(peer):''}
    </header>
    ${q!==null?`<div class="ck-findbar">${ico('search')}<input id="ck-find" value="${esc(q)}" placeholder="Cari pesan di chat ini" autocomplete="off"><button class="ck-ibtn" data-ck="closefind" aria-label="Tutup">${ico('x')}</button></div>`:''}
    <div class="chat-feed ck-feed" id="chat-feed">${feedHtml(peer)}</div>
    ${panelHtml()}
    ${rp?`<div class="ck-replybar">${ico('reply')}<span><b>Balas ${sameId(rp.fromId,meId())?'dirimu':esc(rp.fromName||peer.username)}</b><small>${esc(preview(rp)).slice(0,80)}</small></span><button class="ck-ibtn" data-ck="cancelreply" aria-label="Batal">${ico('x')}</button></div>`:''}
    <form class="ck-form" id="ck-form" autocomplete="off">
      <button type="button" class="ck-ibtn${CK.ui.panel?' on':''}" data-ck="panel" aria-label="Emoji dan stiker">${ico('smile')}</button>
      <button type="button" class="ck-ibtn" data-ck="songpick" aria-label="Lampirkan lagu">${ico('music')}</button>
      <input id="chat-input" type="text" maxlength="400" placeholder="Pesan" autocomplete="off" value="${esc(CK.draft)}">
      <button type="submit" class="ck-send" aria-label="Kirim">${ico('send')}</button>
    </form>`;
}
function render(){
  const curFeed=document.getElementById('chat-feed');
  if(curFeed&&CK.renderedMsgIds.size)CK.scrollTop=curFeed.scrollTop;
  if(!SERVER)return `<div class="empty"><b>Server tidak aktif</b><span>Fitur login, pesan, dan unggah lagu antar pengguna membutuhkan server.</span></div>`;
  if(!USER)return `<div class="empty"><b>Masuk untuk berkirim pesan &amp; berbagi lagu</b><span>Buat akun atau masuk agar bisa mengirim pesan, lagu, dan stiker ke pengguna lain.</span><button class="pill-btn" data-act="auth">Masuk / Daftar</button></div>`;
  const peers=USERS.filter(u=>!sameId(u.id,USER.id));
  if(CHAT_WITH&&!CK.ui.open&&CK.seenWith!==String(CHAT_WITH)){
    CK.ui.open=true;
    CK.renderedMsgIds.clear();
    CK.scrollTop=null;
  }
  CK.seenWith=String(CHAT_WITH||'');
  const peer=CK.ui.open?peers.find(u=>sameId(u.id,CHAT_WITH)):null;
  const unreadAll=peers.reduce((n,u)=>n+threadOf(u.id).filter(m=>sameId(m.fromId,u.id)&&!m.readAt).length,0);
  const f=CK.ui.filter,tab=(k,t)=>`<button class="${f===k?'on':''}" data-ck="filter" data-v="${k}">${t}</button>`;
  return `<div class="ck${CK.ui.open&&peer?' in-chat':''}" data-bg="${CK.bg}">
    <aside class="ck-side">
      <div class="ck-side-top"><button class="ck-ibtn" data-ck="menu" aria-label="Menu">${ico('menu')}</button>
        <label class="ck-search">${ico('search')}<input id="ck-q" type="search" placeholder="Cari" value="${esc(CK.ui.q)}" autocomplete="off"></label></div>
      ${CK.ui.menu?menuHtml():''}
      <div class="ck-tabs">${tab('all','Semua')}${tab('unread','Belum dibaca'+(unreadAll?` <i>${unreadAll}</i>`:''))}${tab('online','Online')}</div>
      <div class="ck-list" id="ck-list">${listHtml(peers)}</div>
    </aside>
    <section class="ck-main">${mainHtml(peer)}</section>
  </div>`;
}

/* ---------- kirim pesan (pastikan textbox kosong setelah kirim) ---------- */
function clearChatInput(){
  CK.draft='';
  const inp=$('#chat-input');
  if(inp){inp.value=''}
}

async function send({text='',songId='',stk='',toId=null,keepReply=false}={}){
  const peerId=toId||CHAT_WITH;if(!peerId||!USER)return;
  text=String(text).trim().slice(0,400);
  let body='';
  if(!toId&&CK.ui.reply&&!keepReply)body+=`⟦r:${CK.ui.reply.id}⟧`;
  if(stk)body+=`⟦s:${stk}⟧`;
  body+=text;
  if(!body.trim()&&!songId)return;

  if(!toId){
    clearChatInput();
    CK.ui.reply=null;
    CK.ui.mm=null;
  }

  const tempId='tmp_'+Date.now()+'_'+Math.random().toString(36).slice(2,7);
  const peer=USERS.find(x=>sameId(x.id,peerId)),songObj=songId?get(songId):null;
  const now=Date.now();
  const opt={id:tempId,_pending:true,fromId:USER.id,fromName:USER.username,toId:peerId,toName:peer?peer.username:'',text:body,songId:songId||'',songTitle:songObj?songObj.title:'',
    deliveredAt:peer&&isUserOnline(peer)?new Date().toISOString():null,readAt:null,createdAt:new Date(now).toISOString(),ts:Math.floor(now/1000)};
  MESSAGES.push(opt);
  redraw(false);
  try{
    const res=await api('send_msg',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({toId:peerId,text:body,songId,songTitle:opt.songTitle})});
    MESSAGES=MESSAGES.filter(m=>m.id!==tempId);
    if(res&&res.message)mergeMessages([res.message]);
    if(!toId)clearChatInput();
    redraw(false);
  }catch(err){
    MESSAGES=MESSAGES.filter(m=>m.id!==tempId);
    if(!toId&&text){CK.draft=text;const inp=$('#chat-input');if(inp)inp.value=text}
    redraw(false);toast(err.message||'Gagal mengirim pesan');
  }
}

/* ---------- modal bantu ---------- */
function ckModal(html,cls=''){
  const root=$('#modal-root');
  root.innerHTML=`<div class="modal-bg"><div class="modal ck-modal ${cls}">${html}</div></div>`;
  const close=()=>{root.innerHTML=''};
  root.querySelector('.modal-bg').addEventListener('mousedown',e=>{if(e.target.classList.contains('modal-bg'))close()});
  root.querySelectorAll('[data-mclose]').forEach(b=>b.onclick=close);
  return {root,close,el:root.querySelector('.ck-modal')};
}
function contactsModal(title,onPick){
  const peers=USERS.filter(u=>!sameId(u.id,USER.id));
  const m=ckModal(`<h2>${title}</h2><input class="ck-mq" placeholder="Cari pengguna" autocomplete="off"><div class="ck-mlist">${peers.map(u=>`<button data-uid="${esc(u.id)}" data-n="${esc(u.username.toLowerCase())}">${renderUserAvatar(u,'ck-av')}<span><b>${esc(u.username)}</b><small>${esc(fmtLastSeen(u))}</small></span></button>`).join('')||'<p class="ck-hint">Belum ada pengguna lain.</p>'}</div><div class="modal-btns"><button class="btn-plain" data-mclose>Tutup</button></div>`);
  const q=m.el.querySelector('.ck-mq');
  q.oninput=()=>m.el.querySelectorAll('.ck-mlist button').forEach(b=>b.hidden=!b.dataset.n.includes(q.value.trim().toLowerCase()));
  m.el.querySelectorAll('.ck-mlist button').forEach(b=>b.onclick=()=>{m.close();onPick(b.dataset.uid)});
}
function songModal(){
  const songs=[...LOCAL,...TRACKS];
  const m=ckModal(`<h2>Kirim lagu</h2><input class="ck-mq" placeholder="Cari lagu atau artis" autocomplete="off"><div class="ck-mlist">${songs.map(s=>`<button data-sid="${esc(s.id)}" data-n="${esc((s.title+' '+s.artist).toLowerCase())}"><img class="ck-av sq" src="${tCover(s)}" alt=""><span><b>${esc(s.title)}</b><small>${esc(s.artist)}</small></span></button>`).join('')}</div><div class="modal-btns"><button class="btn-plain" data-mclose>Batal</button></div>`);
  const q=m.el.querySelector('.ck-mq');
  q.oninput=()=>m.el.querySelectorAll('.ck-mlist button').forEach(b=>b.hidden=!b.dataset.n.includes(q.value.trim().toLowerCase()));
  m.el.querySelectorAll('.ck-mlist button').forEach(b=>b.onclick=()=>{m.close();send({songId:b.dataset.sid})});
}
function bgModal(){
  const m=ckModal(`<h2>Latar chat</h2><div class="ck-bgs">${BGS.map(([k,n])=>`<button class="${CK.bg===k?'on':''}" data-bg="${k}"><span class="ck-bgsw" data-bg="${k}"></span>${n}</button>`).join('')}</div><div class="modal-btns"><button class="btn-plain" data-mclose>Selesai</button></div>`);
  m.el.querySelectorAll('[data-bg]').forEach(b=>{if(b.tagName==='BUTTON')b.onclick=()=>{CK.bg=b.dataset.bg;LSset('kiwify.chat.bg',CK.bg);m.close();redraw()}});
}

/* ---------- stiker: kelola & pembuat ---------- */
async function stickerManager(){
  const draw=()=>{
    const m=ckModal(`<h2>Stiker saya</h2><p class="ck-hint" style="margin:-6px 0 10px">Stiker buatanmu bisa dipakai di semua chat dan dilihat penerima.</p>
      <div class="ck-sgrid big"><button type="button" class="ck-snew" id="skn">${ico('plus')}<span>Buat</span></button>${CK.mine.map(id=>{const s=CK.stk.get(id);return s?`<div class="ck-sitem"><img src="${esc(s.image)}" alt=""><button class="ck-sdel" data-del="${esc(id)}" aria-label="Hapus stiker">${ico('x')}</button></div>`:''}).join('')}</div>
      ${!CK.mine.length?'<p class="ck-hint">Belum ada stiker.</p>':''}<div class="modal-btns"><button class="btn-plain" data-mclose>Tutup</button></div>`,'wide');
    m.el.querySelector('#skn').onclick=()=>{m.close();stickerMaker(()=>stickerManager())};
    m.el.querySelectorAll('[data-del]').forEach(b=>b.onclick=async()=>{
      try{await api('sticker_delete',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:b.dataset.del})});
        CK.mine=CK.mine.filter(i=>i!==b.dataset.del);CK.comm=CK.comm.filter(i=>i!==b.dataset.del);CK.stk.delete(b.dataset.del);m.close();draw();toast('Stiker dihapus')}
      catch(e){toast(e.message||'Gagal menghapus stiker')}});
  };
  if(!CK.stkLoaded.mine)await stkLoadScope('mine');
  draw();
}
function stickerMaker(onDone){
  const SZ=512;
  const st={img:null,zoom:1,ox:0,oy:0,shape:'round',border:true,cap:'',pos:'bottom'};
  const m=ckModal(`<h2>Buat stiker</h2>
    <div class="ck-sm-stage"><canvas id="sm-c" width="${SZ}" height="${SZ}"></canvas><div class="ck-sm-empty" id="sm-empty">${ico('image')}<span>Pilih gambar</span></div></div>
    <p class="ck-hint" style="text-align:center;margin:4px 0 10px">Geser gambar untuk mengatur posisi</p>
    <div class="ck-sm-row"><label class="pill-btn ck-file">Pilih gambar<input type="file" id="sm-f" accept="image/*" hidden></label></div>
    <label class="ck-fl">Zoom<input type="range" id="sm-z" min="0.5" max="3" step="0.02" value="1"></label>
    <label class="ck-fl">Teks (opsional)<input type="text" id="sm-t" maxlength="40" placeholder="Tulisan di stiker" autocomplete="off"></label>
    <div class="ck-sm-opts">
      <label>Bentuk<select id="sm-s"><option value="round">Kotak membulat</option><option value="circle">Lingkaran</option><option value="free">Bebas (transparan)</option></select></label>
      <label>Posisi teks<select id="sm-p"><option value="bottom">Bawah</option><option value="top">Atas</option></select></label>
      <label class="ck-chk"><input type="checkbox" id="sm-b" checked> Garis tepi putih</label>
    </div>
    <label class="ck-fl">Nama stiker (opsional)<input type="text" id="sm-n" maxlength="30" placeholder="mis. Kaget" autocomplete="off"></label>
    <div class="modal-btns"><button class="btn-plain" data-mclose>Batal</button><button class="pill-btn" id="sm-save" disabled>Simpan stiker</button></div>`,'ck-sm');
  const c=m.el.querySelector('#sm-c'),x=c.getContext('2d'),q=s=>m.el.querySelector(s);
  function shapePath(ctx,s){
    ctx.beginPath();
    if(s==='circle')ctx.arc(SZ/2,SZ/2,SZ/2-8,0,Math.PI*2);
    else{const r=96,p=8,w=SZ-p*2;ctx.moveTo(p+r,p);ctx.arcTo(p+w,p,p+w,p+w,r);ctx.arcTo(p+w,p+w,p,p+w,r);ctx.arcTo(p,p+w,p,p,r);ctx.arcTo(p,p,p+w,p,r);ctx.closePath()}
  }
  function drawImg(ctx){
    const im=st.img,base=st.shape==='free'?Math.min((SZ-24)/im.width,(SZ-24)/im.height):Math.max(SZ/im.width,SZ/im.height);
    const sc=base*st.zoom,w=im.width*sc,h=im.height*sc;
    ctx.drawImage(im,SZ/2-w/2+st.ox,SZ/2-h/2+st.oy,w,h);
  }
  function paint(ctx=x){
    ctx.clearRect(0,0,SZ,SZ);
    if(!st.img)return;
    if(st.shape==='free'){
      if(st.border){ctx.save();ctx.shadowColor='#fff';ctx.shadowBlur=14;for(let i=0;i<5;i++)drawImg(ctx);ctx.restore()}
      drawImg(ctx);
    }else{
      ctx.save();shapePath(ctx,st.shape);ctx.clip();ctx.fillStyle='#fff';ctx.fillRect(0,0,SZ,SZ);drawImg(ctx);ctx.restore();
      if(st.border){shapePath(ctx,st.shape);ctx.lineWidth=14;ctx.strokeStyle='#fff';ctx.stroke()}
    }
    if(st.cap){
      let fs=84;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';
      do{ctx.font=`800 ${fs}px Figtree,Impact,'Arial Black',sans-serif`;fs-=4}while(ctx.measureText(st.cap).width>SZ-60&&fs>20);
      const y=st.pos==='top'?fs+54:SZ-fs-54;
      ctx.lineWidth=Math.max(8,fs/5);ctx.strokeStyle='#111';ctx.strokeText(st.cap,SZ/2,y);ctx.fillStyle='#fff';ctx.fillText(st.cap,SZ/2,y);
    }
  }
  const bind=(id,ev,fn)=>q(id).addEventListener(ev,fn);
  bind('#sm-f','change',e=>{
    const f=e.target.files[0];if(!f)return;
    if(!f.type.startsWith('image/')){toast('Pilih file gambar');return}
    const r=new FileReader();r.onload=ev=>{const im=new Image();im.onload=()=>{st.img=im;st.ox=st.oy=0;st.zoom=1;q('#sm-z').value=1;q('#sm-empty').hidden=true;q('#sm-save').disabled=false;paint()};im.onerror=()=>toast('Gambar tidak bisa dibaca');im.src=ev.target.result};r.readAsDataURL(f);
  });
  bind('#sm-z','input',e=>{st.zoom=+e.target.value;paint()});
  bind('#sm-t','input',e=>{st.cap=e.target.value.trim();paint()});
  bind('#sm-s','change',e=>{st.shape=e.target.value;paint()});
  bind('#sm-p','change',e=>{st.pos=e.target.value;paint()});
  bind('#sm-b','change',e=>{st.border=e.target.checked;paint()});
  let drag=null;
  c.addEventListener('pointerdown',e=>{if(!st.img)return;drag={x:e.clientX,y:e.clientY,ox:st.ox,oy:st.oy};c.setPointerCapture(e.pointerId)});
  c.addEventListener('pointermove',e=>{if(!drag)return;const k=SZ/c.getBoundingClientRect().width;st.ox=drag.ox+(e.clientX-drag.x)*k;st.oy=drag.oy+(e.clientY-drag.y)*k;paint()});
  c.addEventListener('pointerup',()=>{drag=null});
  c.addEventListener('pointercancel',()=>{drag=null});
  bind('#sm-save','click',async()=>{
    if(!st.img)return;
    const btn=q('#sm-save');btn.disabled=true;btn.textContent='Menyimpan…';
    try{
      let out='';
      for(const [sz,qual] of [[320,.9],[320,.75],[256,.7],[200,.6]]){
        const t=document.createElement('canvas');t.width=t.height=sz;t.getContext('2d').drawImage(c,0,0,sz,sz);
        out=t.toDataURL('image/webp',qual);
        if(!/^data:image\/webp/.test(out))out=t.toDataURL('image/png');
        if(out.length<=150000)break;
      }
      if(out.length>190000)throw new Error('Stiker terlalu besar, coba gambar lain.');
      const r=await api('sticker_add',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:q('#sm-n').value.trim(),image:out})});
      if(r&&r.sticker){CK.stk.set(r.sticker.id,r.sticker);CK.mine.unshift(r.sticker.id);CK.stkLoaded.mine=true}
      m.close();toast('Stiker berhasil dibuat');
      if(typeof onDone==='function')onDone();else redraw();
    }catch(err){btn.disabled=false;btn.textContent='Simpan stiker';toast(err.message||'Gagal menyimpan stiker')}
  });
  paint();
}

/* ---------- aksi ---------- */
function msgById(id){return MESSAGES.find(m=>sameId(m.id,id))}
function closePops(){const had=CK.ui.menu||CK.ui.hmenu||CK.ui.mm;CK.ui.menu=CK.ui.hmenu=false;CK.ui.mm=null;return had}
const ACT={
  call(){closePops();if(CHAT_WITH)startVoiceCall(CHAT_WITH)},
  menu(){const v=!CK.ui.menu;closePops();CK.ui.menu=v;redraw()},
  hmenu(){const v=!CK.ui.hmenu;closePops();CK.ui.hmenu=v;redraw()},
  filter(v){CK.ui.filter=v;redraw()},
  open(v){
    if(!sameId(CHAT_WITH,v)){CK.renderedMsgIds.clear();CK.scrollTop=null;}
    CHAT_WITH=v;CK.ui.open=true;CK.ui.reply=null;CK.ui.find=null;CK.ui.panel=null;CK.draft='';
    closePops();markThreadRead(v);redraw(true);
  },
  back(){CK.ui.open=false;CK.ui.find=null;CK.ui.panel=null;CK.renderedMsgIds.clear();CK.scrollTop=null;redraw()},
  profile(){closePops();if(CHAT_WITH)viewPeerProfileModal(CHAT_WITH);redraw()},
  myprofile(){closePops();redraw();openAuthModal()},
  contacts(){closePops();redraw();contactsModal('Kontak',id=>ACT.open(id))},
  mystickers(){closePops();redraw();stickerManager()},
  bgpick(){closePops();redraw();bgModal()},
  upload(){closePops();redraw();const f=$('#file');if(f)f.click()},
  readall(){closePops();USERS.filter(u=>!sameId(u.id,USER.id)).forEach(u=>markThreadRead(u.id));redraw();toast('Semua pesan ditandai dibaca')},
  reload(){closePops();syncSocial().then(()=>{redraw();toast('Chat diperbarui')})},
  searchchat(){closePops();CK.ui.find=CK.ui.find===null?'':null;redraw();setTimeout(()=>{const f=$('#ck-find');if(f)f.focus()},0)},
  closefind(){CK.ui.find=null;redraw()},
  mute(){closePops();const k=String(CHAT_WITH);CK.muted.has(k)?CK.muted.delete(k):CK.muted.add(k);LSset('kiwify.chat.muted',[...CK.muted]);redraw();toast(CK.muted.has(k)?'Chat dibisukan':'Notifikasi diaktifkan')},
  songpick(){closePops();CK.ui.panel=null;redraw();songModal()},
  clearchat(){
    closePops();redraw();
    const peer=USERS.find(u=>sameId(u.id,CHAT_WITH));if(!peer)return;
    modal({title:'Bersihkan riwayat?',body:`<p style="color:var(--muted);font-size:14px">Pesan dengan ${esc(peer.username)} disembunyikan dari tampilanmu. Penerima tetap melihat pesannya.</p>`,ok:'Bersihkan',danger:true,
      onOk:()=>{CK.cleared[CHAT_WITH]=Math.floor(Date.now()/1000);LSset('kiwify.chat.cleared',CK.cleared);CK.renderedMsgIds.clear();CK.scrollTop=null;redraw()}});
  },
  panel(){closePops();CK.ui.panel=CK.ui.panel?null:CK.ui.ptab;if(CK.ui.panel&&CK.ui.ptab==='stk')loadStk();redraw()},
  ptab(v){CK.ui.ptab=v;CK.ui.panel=v;if(v==='stk')loadStk();redraw()},
  stab(v){CK.ui.stab=v;loadStk();redraw()},
  emoji(v){
    const i=$('#chat-input');if(!i)return;
    const a=i.selectionStart??i.value.length,b=i.selectionEnd??a;
    i.value=i.value.slice(0,a)+v+i.value.slice(b);CK.draft=i.value;
    const p=a+v.length;i.setSelectionRange(p,p);i.focus();
  },
  sendstk(v){CK.ui.panel=null;send({stk:v})},
  newsticker(){stickerMaker()},
  mm(v){const same=CK.ui.mm===String(v);closePops();CK.ui.mm=same?null:String(v);redraw()},
  reply(v){const m=msgById(v);closePops();if(m)CK.ui.reply=m;redraw();setTimeout(()=>{const i=$('#chat-input');if(i)i.focus()},0)},
  cancelreply(){CK.ui.reply=null;redraw()},
  copy(v){const m=msgById(v);closePops();if(m){const t=parse(m).text;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('Teks disalin'),()=>toast('Gagal menyalin'))}redraw()},
  forward(v){
    const m=msgById(v);closePops();redraw();if(!m)return;
    contactsModal('Teruskan ke…',async id=>{const p=parse(m);await send({toId:id,text:p.text,songId:m.songId||'',stk:p.stk||''});toast('Pesan diteruskan')});
  },
  delme(v){closePops();CK.hidden.add(String(v));LSset('kiwify.chat.hidden',[...CK.hidden]);redraw()},
  async delall(v){
    closePops();const m=msgById(v);redraw();if(!m)return;
    modal({title:'Hapus untuk semua?',body:'<p style="color:var(--muted);font-size:14px">Pesan ini akan dihapus dari chat kedua pihak.</p>',ok:'Hapus',danger:true,
      onOk:async()=>{try{await api('delete_msg',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:v})});MESSAGES=MESSAGES.filter(x=>!sameId(x.id,v));redraw()}catch(e){toast(e.message||'Gagal menghapus pesan');return false}}});
  },
  jump(v){const el=document.querySelector(`.ck-msg[data-mid="${CSS.escape(String(v))}"]`);if(el){el.scrollIntoView({block:'center',behavior:'auto'});el.classList.add('flash');setTimeout(()=>el.classList.remove('flash'),1200)}}
};
async function loadStk(){
  const scope=CK.ui.stab==='mine'?'mine':'community';
  if(CK.stkLoaded[CK.ui.stab==='mine'?'mine':'comm'])return;
  await stkLoadScope(scope);redraw();
}

document.addEventListener('click',e=>{
  if(typeof view==='undefined'||view.type!=='messages')return;
  const el=e.target.closest('[data-ck]');
  if(el&&ACT[el.dataset.ck]){e.preventDefault();e.stopPropagation();ACT[el.dataset.ck](el.dataset.v);return}
  if((CK.ui.menu||CK.ui.hmenu||CK.ui.mm)&&!e.target.closest('.ck-pop')){closePops();redraw()}
},true);
document.addEventListener('contextmenu',e=>{
  if(typeof view==='undefined'||view.type!=='messages')return;
  const b=e.target.closest('.ck-msg');if(!b||!b.dataset.mid||String(b.dataset.mid).startsWith('tmp_'))return;
  e.preventDefault();CK.ui.hmenu=CK.ui.menu=false;CK.ui.mm=String(b.dataset.mid);redraw();
});
document.addEventListener('input',e=>{
  const t=e.target;
  if(t.id==='chat-input')CK.draft=t.value;
  else if(t.id==='ck-q'){CK.ui.q=t.value;const l=$('#ck-list');if(l)l.innerHTML=listHtml(USERS.filter(u=>!sameId(u.id,USER.id)))}
  else if(t.id==='ck-find'){
    CK.ui.find=t.value;
    const feed=$('#chat-feed'),peer=USERS.find(u=>sameId(u.id,CHAT_WITH));
    if(feed&&peer)feed.innerHTML=feedHtml(peer);
  }
});
document.addEventListener('submit',e=>{
  if(e.target.id!=='ck-form')return;
  e.preventDefault();
  const i=$('#chat-input');
  const val=i?i.value:CK.draft;
  if(i)i.value='';
  CK.draft='';
  send({text:val});
});
document.addEventListener('keydown',e=>{
  if(typeof view==='undefined'||view.type!=='messages')return;
  if(e.key==='Escape'){if(closePops()||CK.ui.panel||CK.ui.reply||CK.ui.find!==null){CK.ui.panel=null;CK.ui.reply=null;CK.ui.find=null;redraw()}}
});

window.KiwiChat={
  render,
  bind(root){
    const inp=root.querySelector('#chat-input');
    if(inp&&inp.value!==CK.draft)inp.value=CK.draft;
    const feed=root.querySelector('#chat-feed');
    if(feed){
      const wasEmpty=!CK.renderedMsgIds.size;
      feed.querySelectorAll('.ck-msg[data-mid]').forEach(el=>CK.renderedMsgIds.add(String(el.dataset.mid)));
      feed.style.scrollBehavior='auto';
      if(wasEmpty){
        feed.scrollTop=feed.scrollHeight;
        CK.scrollTop=feed.scrollTop;
      }else if(CK.scrollTop!==null){
        const saved=CK.scrollTop;
        feed.scrollTop=saved;
        requestAnimationFrame(()=>{if(feed.isConnected)feed.scrollTop=saved});
      }
    }
    stkEnsure(root);
    if(CK.ui.panel&&CK.ui.ptab==='stk'&&!CK.stkLoaded[CK.ui.stab==='mine'?'mine':'comm'])loadStk();
  }
};
})();