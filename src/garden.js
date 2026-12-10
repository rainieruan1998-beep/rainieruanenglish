/* ---------- Vườn hoa: tưới nước bằng XP ---------- */
const GSTAGE=[[0,"Hạt giống","Gieo xong rồi! Tưới nước để hạt nảy mầm nhé."],[2,"Nảy mầm","Một mầm xanh nhỏ xíu đã nhú lên."],[5,"Cây non","Cây đang lớn, có hai lá đầu tiên."],[9,"Cây lớn","Cây cao hơn rồi, thêm nhiều lá."],[14,"Nụ hoa","Sắp nở rồi, cố thêm chút nữa!"],[20,"Nở hoa","Hoa nở rồi! Bạn học chăm quá 🌸"]];
const GCOL=[["#F472B6","#FBCFE8"],["#FB923C","#FED7AA"],["#A78BFA","#DDD6FE"],["#FACC15","#FEF08A"],["#F87171","#FECACA"],["#60A5FA","#BFDBFE"]];
const GPER=10;let GPOP=0;
function gS(){S.garden=S.garden||{w:0,u:0,f:0};return S.garden}
function gXP(){return Object.values(S.xp||{}).reduce((a,b)=>a+(+b||0),0)}
function gDrops(){const g=gS();return Math.max(0,3+Math.floor(gXP()/GPER)-g.u)}
function gStage(w){let s=0;GSTAGE.forEach((x,i)=>{if(w>=x[0])s=i});return s}
function gSvg(st,f,big){const [c1,c2]=GCOL[f%GCOL.length],sz=big?150:26,stem=["","M60 92 L60 82","M60 92 L60 70","M60 92 L60 56","M60 92 L60 44","M60 92 L60 42"][st];
 let h=`<svg viewBox="0 0 120 130" width="${sz}" height="${sz*130/120}" aria-hidden="true">`;
 if(big)h+=`<ellipse cx="60" cy="124" rx="40" ry="5" fill="rgba(0,0,0,.07)"/>`;
 h+=`<path d="M30 92 H90 L83 122 H37 Z" fill="#E8956B"/><rect x="26" y="86" width="68" height="10" rx="5" fill="#D97B50"/><ellipse cx="60" cy="88" rx="30" ry="4" fill="#7C4A2D"/>`;
 if(st===0)h+=`<ellipse cx="60" cy="86" rx="5" ry="3.4" fill="#A16207"/><path d="M57 85 q3 -2 6 0" stroke="#FDE68A" stroke-width="1" fill="none"/>`;
 if(st>=1)h+=`<path d="${stem}" stroke="#16A34A" stroke-width="4" stroke-linecap="round" fill="none"/>`;
 if(st===1)h+=`<path d="M60 83 q-9 -7 -12 -2 q6 5 12 2" fill="#4ADE80"/><path d="M60 83 q9 -7 12 -2 q-6 5 -12 2" fill="#22C55E"/>`;
 if(st>=2)h+=`<path d="M60 78 q-16 -10 -20 -2 q9 8 20 2" fill="#4ADE80"/><path d="M60 74 q16 -10 20 -2 q-9 8 -20 2" fill="#22C55E"/>`;
 if(st>=3)h+=`<path d="M60 64 q-14 -9 -18 -2 q8 7 18 2" fill="#22C55E"/><path d="M60 62 q14 -9 18 -2 q-8 7 -18 2" fill="#4ADE80"/>`;
 if(st===4)h+=`<ellipse cx="60" cy="40" rx="7" ry="10" fill="${c1}"/><path d="M53 44 q7 8 14 0 q-2 6 -7 7 q-5 -1 -7 -7" fill="#16A34A"/>`;
 if(st===5){for(let i=0;i<6;i++){const a=i*60;h+=`<ellipse cx="60" cy="27" rx="8" ry="13" fill="${i%2?c1:c2}" stroke="${c1}" stroke-width="1.2" transform="rotate(${a} 60 40)"/>`}
  h+=`<circle cx="60" cy="40" r="8" fill="#FDE047" stroke="#F59E0B" stroke-width="1.5"/>`;if(big)h+=`<circle cx="57" cy="38" r="1.3" fill="#78350F"/><circle cx="63" cy="38" r="1.3" fill="#78350F"/><path d="M57 42 q3 2.5 6 0" stroke="#78350F" stroke-width="1.2" fill="none" stroke-linecap="round"/>`}
 return h+`</svg>`}
function gardenCard(){const g=gS(),st=gStage(g.w),dr=gDrops(),nx=GSTAGE[st+1],cur=GSTAGE[st];
 const pct=nx?Math.round((g.w-cur[0])/(nx[0]-cur[0])*100):100,toNext=nx?nx[0]-g.w:0,xpLeft=GPER-(gXP()%GPER);
 const btn=st===5?`<button class="go" data-act="gpick">Hái hoa & gieo hạt mới →</button>`:`<button class="go"${dr?"":" disabled"} data-act="gwater">💧 Tưới nước${dr?` <small>(còn ${dr} giọt)</small>`:""}</button>`;
 return `<div class="tc gdn"><div class="th"><span class="ic" style="font-size:20px">🌱</span>Vườn của mình<small>${g.f?`${g.f} bông đã hái`:"Bông đầu tiên"}</small></div>
 <div class="gbox"><div class="gplant${GPOP?" pop":""}">${GPOP?`<span class="gdrop">💧</span>`:""}${gSvg(st,g.f,1)}</div>
 <div class="ginfo"><b>${cur[1]}</b><p>${cur[2]}</p>${nx?`<div class="pbar"><i style="width:${pct}%"></i></div><small>Còn ${toNext} lần tưới → “${nx[1]}”</small>`:""}
 <small class="gtip">${dr?`💧 ${dr} giọt · ${GPER} XP = 1 giọt`:`Học thêm <b>${xpLeft} XP</b> để có giọt mới`}</small></div></div>
 ${g.f?`<div class="gshelf">${Array.from({length:Math.min(g.f,12)},(_,i)=>gSvg(5,i,0)).join("")}${g.f>12?`<small>+${g.f-12}</small>`:""}</div>`:""}${btn}</div>`}
function gardenAct(a){const g=gS();
 if(a==="gwater"){if(!gDrops()){toast("Hết nước rồi, học thêm để có giọt mới nhé",lastXY[0],lastXY[1]-10);return}
  const before=gStage(g.w);g.u++;g.w++;const after=gStage(g.w);GPOP=1;save();try{sGood()}catch(_){}
  toast(after>before?`Cây lên cấp: ${GSTAGE[after][1]}!`:"Đã tưới 💧",lastXY[0],lastXY[1]-10)}
 if(a==="gpick"){g.f++;g.w=0;save();try{sGood()}catch(_){}toast("Đã hái hoa! Gieo hạt mới nha 🌱",lastXY[0],lastXY[1]-10)}
 gRender();setTimeout(()=>{GPOP=0},700)}
function gRender(){const el=document.getElementById("gslot");if(el)el.innerHTML=gardenCard()}
