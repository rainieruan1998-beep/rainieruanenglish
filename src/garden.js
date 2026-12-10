/* ---------- Cây điều ước: tưới nước bằng XP, 100 lần tưới thì nở hoa ---------- */
const GSTAGE=[[0,"Hạt giống","Hạt điều ước đã gieo. Tưới nước để hạt nảy mầm nhé."],[5,"Nảy mầm","Một mầm xanh nhỏ xíu đã nhú lên khỏi đất."],[15,"Cây non","Thân cây đã cứng cáp, có những chiếc lá đầu tiên."],[30,"Cây nhỏ","Tán lá bắt đầu xòe ra, cây lớn từng ngày."],[50,"Cây lớn","Cây cao vượt đầu người, tán lá xanh mát."],[75,"Cây cổ thụ","Rễ to, thân sần sùi, tán rộng như chiếc ô khổng lồ. Sắp nở hoa rồi!"],[100,"Cây điều ước nở hoa","Cả cây nở rộ hoa hồng! Hãy treo một điều ước lên cành 🎋"]];
const GCOL=[["#F472B6","#FBCFE8"],["#FB923C","#FED7AA"],["#A78BFA","#DDD6FE"],["#FACC15","#FEF08A"],["#F87171","#FECACA"],["#60A5FA","#BFDBFE"]];
const GPER=2,GFREE=20,GMAX=GSTAGE.length-1;let GPOP=0,GWISH=false;
function gS(){S.garden=S.garden||{w:0,u:0,f:0};S.garden.wl=S.garden.wl||[];return S.garden}
function gXP(){return Object.values(S.xp||{}).reduce((a,b)=>a+(+b||0),0)}
function gDrops(){const g=gS();return Math.max(0,GFREE+Math.floor(gXP()/GPER)-g.u)}
function gStage(w){let s=0;GSTAGE.forEach((x,i)=>{if(w>=x[0])s=i});return s}
let GSVGN=0;
function gBow(x,y,c){return `<g transform="translate(${x} ${y})"><path d="M0 0 C-5 -5 -9 -1 -7 3 C-5 5 -2 3 0 0 Z M0 0 C5 -5 9 -1 7 3 C5 5 2 3 0 0 Z" fill="${c||"#DC2626"}"/><path d="M0 0 l-3 8 M0 0 l3 8" stroke="${c||"#DC2626"}" stroke-width="1.8" stroke-linecap="round"/><circle r="1.6" fill="#991B1B"/></g>`}
function gStar(x,y,r,c){const pts=[];for(let i=0;i<10;i++){const a=Math.PI/5*i-Math.PI/2,rr=i%2?r*.45:r;pts.push((x+Math.cos(a)*rr).toFixed(1)+","+(y+Math.sin(a)*rr).toFixed(1))}return `<polygon points="${pts.join(" ")}" fill="${c||"#FACC15"}"/>`}
function gSvg(st,f,big){const [c1,c2]=GCOL[f%GCOL.length],sz=big?150:26,id="g"+(GSVGN++);
 let h=`<svg viewBox="0 0 120 130" width="${sz}" height="${sz*130/120}" aria-hidden="true"><defs>
 <radialGradient id="${id}l" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#BEF264"/><stop offset=".45" stop-color="#4ADE80"/><stop offset="1" stop-color="#166534"/></radialGradient>
 <radialGradient id="${id}d" cx="40%" cy="30%" r="75%"><stop offset="0" stop-color="#86EFAC"/><stop offset=".5" stop-color="#22C55E"/><stop offset="1" stop-color="#14532D"/></radialGradient>
 <radialGradient id="${id}w" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FEF9C3" stop-opacity=".95"/><stop offset="1" stop-color="#FEF9C3" stop-opacity="0"/></radialGradient>
 <linearGradient id="${id}t" x1="0" x2="1"><stop offset="0" stop-color="#5B3418"/><stop offset=".55" stop-color="#9A6233"/><stop offset="1" stop-color="#6B3F1F"/></linearGradient>
 <linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#86EFAC"/><stop offset="1" stop-color="#15803D"/></linearGradient></defs>`;
 if(big)h+=`<ellipse cx="60" cy="124" rx="48" ry="5" fill="rgba(0,0,0,.10)"/>`;
 if(st<3){h+=`<path d="M14 120 Q60 100 106 120 Z" fill="#8B5A3C"/><path d="M22 118 Q60 104 98 118" stroke="#6B4226" stroke-width="2" fill="none"/>`;
  if(st>=1)h+=`<path d="M20 119 q4 -6 8 0 M90 119 q4 -6 8 0" stroke="#4ADE80" stroke-width="2.4" fill="none" stroke-linecap="round"/>`}
 else h+=`<path d="M8 121 Q14 106 60 104 Q106 106 112 121 Z" fill="url(#${id}g)"/><path d="M12 119 l2 -4 l2 4 M24 113 l2 -4 l2 4 M92 113 l2 -4 l2 4 M104 118 l2 -4 l2 4" stroke="#15803D" stroke-width="1.4" fill="none"/>`;
 if(st===0)h+=`<ellipse cx="60" cy="110" rx="5" ry="3.4" fill="#A16207"/><path d="M57 109 q3 -2 6 0" stroke="#FDE68A" stroke-width="1" fill="none"/><circle cx="68" cy="104" r="1.4" fill="#FDE68A"/>`;
 if(st===1)h+=`<path d="M60 111 L60 98" stroke="#16A34A" stroke-width="3.5" stroke-linecap="round"/><path d="M60 100 q-10 -8 -14 -2 q7 6 14 2" fill="#4ADE80"/><path d="M60 100 q10 -8 14 -2 q-7 6 -14 2" fill="#22C55E"/>`;
 if(st===2)h+=`<path d="M60 112 L60 78" stroke="#92400E" stroke-width="4.5" stroke-linecap="round"/><path d="M60 92 l-12 -8" stroke="#92400E" stroke-width="2.5" stroke-linecap="round"/>
  <circle cx="60" cy="72" r="12" fill="url(#${id}l)"/><circle cx="49" cy="82" r="8" fill="url(#${id}d)"/><circle cx="70" cy="80" r="8" fill="url(#${id}d)"/>`;
 if(st>=3){const k=st===3?.66:st===4?.84:1;
  h+=`<g transform="translate(60 112) scale(${k}) translate(-60 -112)">`;
  /* thân cong có rễ */
  h+=`<path d="M50 112 C52 98 50 86 54 74 C55 68 52 62 48 56 L54 54 C57 60 59 64 61 66 C64 60 70 56 76 50 L80 54 C74 60 68 66 67 74 C66 86 70 100 72 112 C66 114 56 114 50 112 Z" fill="url(#${id}t)"/>`;
  h+=`<path d="M53 76 C44 70 36 64 28 58 M67 72 C76 66 84 62 92 56" stroke="url(#${id}t)" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
  if(st>=5)h+=`<path d="M50 112 q-8 1 -14 -2 M72 112 q8 1 14 -2" stroke="#6B3F1F" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M58 104 q2 -10 -1 -20 M64 98 q-1 -8 1 -14" stroke="#4A2A12" stroke-width="1.2" fill="none" opacity=".7"/>`;
  /* tán lá nhiều lớp */
  const B=[[20,44,12,"d"],[100,42,12,"d"],[32,48,14,"d"],[88,46,14,"d"],[34,30,16,"l"],[86,28,16,"l"],[60,24,22,"l"],[47,40,14,"d"],[74,38,14,"d"],[60,12,10,"l"],[46,17,10,"l"],[74,16,10,"l"]];
  B.forEach(([x,y,r,t])=>{h+=`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id}${t})"/>`});
  h+=`<circle cx="52" cy="22" r="10" fill="url(#${id}w)"/><circle cx="80" cy="34" r="7" fill="url(#${id}w)"/><circle cx="30" cy="40" r="6" fill="url(#${id}w)"/>`;
  if(st===4)h+=gStar(70,22,2.4)+gStar(40,46,2);
  if(st>=5){h+=gStar(48,18,2.8)+gStar(86,28,2.4)+gStar(26,54,2.2)+gStar(66,46,2);
   h+=`<path d="M28 56 Q50 72 72 58" stroke="#F59E0B" stroke-width="1" fill="none"/>`+[[38,62],[50,65],[62,62]].map(([x,y])=>`<path d="M${x} ${y} l0 5" stroke="#F59E0B" stroke-width="1"/>`+gStar(x,y+7,1.8)).join("")}
  if(st===6){h+=gBow(58,40)+gBow(86,32)+gBow(30,44)+gBow(46,58)+gBow(78,54);
   const P=[[44,28],[66,20],[78,48],[38,58],[90,52],[54,40],[24,40],[96,40],[60,8]];
   P.forEach(([x,y],i)=>{h+=`<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-2.6" rx="1.9" ry="3" fill="${i%2?c1:c2}" transform="rotate(${a})"/>`).join("")}<circle r="1.2" fill="#FDE047"/></g>`});
   h+=gStar(10,22,3.2,"#FDE047")+gStar(110,14,2.6,"#FDE047")+gStar(104,84,2,"#5EEAD4")+gStar(14,88,2,"#5EEAD4")}
  h+=`</g>`}
 return h+`</svg>`}
function gardenCard(){const g=gS(),st=gStage(g.w),dr=gDrops(),nx=GSTAGE[st+1],cur=GSTAGE[st];
 const pct=nx?Math.round((g.w-cur[0])/(nx[0]-cur[0])*100):100,toNext=nx?nx[0]-g.w:0,xpLeft=GPER-(gXP()%GPER),total=Math.min(100,g.w);
 let btn;
 if(st===GMAX)btn=GWISH?`<div class="gwish"><input id="gwi" maxlength="80" placeholder="Viết điều ước của bạn… (vd: Đạt IELTS 7.0)"><button class="go" data-act="gpick">🎋 Treo điều ước & trồng cây mới</button></div>`:`<button class="go" data-act="gwishopen">🎋 Treo điều ước lên cây</button>`;
 else btn=`<div class="gbtns"><button class="go"${dr?"":" disabled"} data-act="gwater">💧 Tưới${dr?` <small>(còn ${dr} giọt)</small>`:""}</button>${dr>=10?`<button class="go gmany" data-act="gwater10">💧×10</button>`:""}</div>`;
 const W=g.wl.slice(-3).reverse();
 return `<div class="tc gdn"><div class="th"><span class="ic" style="font-size:20px">🌳</span>Cây điều ước<small>${g.f?`${g.f} cây đã nở hoa`:"Cây đầu tiên"}</small></div>
 <div class="gbox"><div class="gplant${GPOP?" pop":""}">${GPOP?`<span class="gdrop">💧</span>`:""}${gSvg(st,g.f,1)}</div>
 <div class="ginfo"><b>${cur[1]}</b><p>${cur[2]}</p><div class="pbar" title="${total}/100 lần tưới"><i style="width:${total}%"></i></div><small>${nx?`Đã tưới ${total}/100 · còn ${toNext} lần → “${nx[1]}”`:"Đã tưới đủ 100/100 lần"}</small>
 <small class="gtip">${dr?`💧 ${dr} giọt · ${GPER} XP = 1 giọt`:`Học thêm <b>${xpLeft} XP</b> để có giọt mới`}</small></div></div>
 ${W.length?`<div class="gwl">${W.map(w=>`<span>🎋 ${esc(w)}</span>`).join("")}</div>`:""}
 ${g.f?`<div class="gshelf">${Array.from({length:Math.min(g.f,12)},(_,i)=>gSvg(6,i,0)).join("")}${g.f>12?`<small>+${g.f-12}</small>`:""}</div>`:""}${btn}</div>`}
function gWaterN(n){const g=gS();n=Math.min(n,gDrops(),100-g.w);if(n<=0){toast(gDrops()?"Cây đã đủ nước rồi":"Hết nước rồi, học thêm để có giọt mới nhé",lastXY[0],lastXY[1]-10);return}
 const before=gStage(g.w);g.u+=n;g.w+=n;const after=gStage(g.w);GPOP=1;save();try{sGood()}catch(_){}
 if(after===GMAX){try{sWin();confetti(lastXY[0],lastXY[1],80)}catch(_){}}
 toast(after>before?`Cây lên cấp: ${GSTAGE[after][1]}!`:`Đã tưới ${n>1?n+" lần ":""}💧`,lastXY[0],lastXY[1]-10)}
function gardenAct(a){const g=gS();
 if(a==="gwater")gWaterN(1);
 if(a==="gwater10")gWaterN(10);
 if(a==="gwishopen"){GWISH=true;gRender();setTimeout(()=>{const i=document.getElementById("gwi");if(i)i.focus()},50);return}
 if(a==="gpick"){const i=document.getElementById("gwi"),w=(i&&i.value.trim())||"Học tiếng Anh thật giỏi";g.wl.push(w.slice(0,80));g.f++;g.w=0;GWISH=false;save();try{sGood()}catch(_){}toast("Đã treo điều ước! Trồng cây mới nha 🌱",lastXY[0],lastXY[1]-10)}
 gRender();setTimeout(()=>{GPOP=0},700)}
function gRender(){const el=document.getElementById("gslot");if(el)el.innerHTML=gardenCard()}
