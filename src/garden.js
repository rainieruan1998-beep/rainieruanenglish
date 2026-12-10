/* ---------- Cây điều ước: tưới nước bằng XP, 100 lần tưới thì nở hoa ---------- */
const GSTAGE=[[0,"Hạt giống","Hạt điều ước đã gieo. Tưới nước để hạt nảy mầm nhé."],[5,"Nảy mầm","Một mầm xanh nhỏ xíu đã nhú lên khỏi đất."],[15,"Cây non","Thân cây đã cứng cáp, có những chiếc lá đầu tiên."],[30,"Cây nhỏ","Tán lá bắt đầu xòe ra, cây lớn từng ngày."],[50,"Cây lớn","Cây cao vượt đầu người, tán lá xanh mát."],[75,"Cây cổ thụ","Rễ to, thân sần sùi, tán rộng như chiếc ô khổng lồ. Sắp nở hoa rồi!"],[100,"Cây điều ước nở hoa","Cả cây nở rộ hoa, những dải vải đỏ điều ước tung bay! Hãy buộc điều ước của bạn lên cành 🎋"]];
const GCOL=[["#F472B6","#FBCFE8"],["#FB923C","#FED7AA"],["#A78BFA","#DDD6FE"],["#FACC15","#FEF08A"],["#F87171","#FECACA"],["#60A5FA","#BFDBFE"]];
const GPER=2,GFREE=20,GMAX=GSTAGE.length-1;let GPOP=0,GWISH=false;
function gS(){S.garden=S.garden||{w:0,u:0,f:0};S.garden.wl=S.garden.wl||[];return S.garden}
function gXP(){return Object.values(S.xp||{}).reduce((a,b)=>a+(+b||0),0)}
function gDrops(){const g=gS();return Math.max(0,GFREE+Math.floor(gXP()/GPER)-g.u)}
function gStage(w){let s=0;GSTAGE.forEach((x,i)=>{if(w>=x[0])s=i});return s}
let GSVGN=0;
function gRib(x,y,l,c){c=c||"#DC2626";const sw=(l*.18).toFixed(1),e=(y+l).toFixed(1);
 return `<g><path d="M${x-1.3} ${y} C${x-1.3+(+sw)} ${y+l*.35} ${x-1.8-(+sw)} ${y+l*.7} ${x-0.6} ${e} L${x+0.6} ${(+e-1.6).toFixed(1)} L${x+1.9} ${e} C${x+0.6-(+sw)} ${y+l*.7} ${x+1.3+(+sw)} ${y+l*.35} ${x+1.3} ${y} Z" fill="${c}"/><path d="M${x+0.3} ${y+1.5} C${x+0.3+(+sw)*.8} ${y+l*.35} ${x-(+sw)*.8} ${y+l*.6} ${x+0.2} ${(y+l*.85).toFixed(1)}" stroke="#FCA5A5" stroke-width=".6" fill="none" opacity=".7"/><rect x="${x-2.2}" y="${y-1.2}" width="4.4" height="2.2" rx="1" fill="#7F1D1D"/></g>`}
function gBow(x,y,c){return `<g transform="translate(${x} ${y})"><path d="M0 0 C-5 -5 -9 -1 -7 3 C-5 5 -2 3 0 0 Z M0 0 C5 -5 9 -1 7 3 C5 5 2 3 0 0 Z" fill="${c||"#DC2626"}"/><path d="M0 0 l-3 8 M0 0 l3 8" stroke="${c||"#DC2626"}" stroke-width="1.8" stroke-linecap="round"/><circle r="1.6" fill="#991B1B"/></g>`}
function gStar(x,y,r,c){const pts=[];for(let i=0;i<10;i++){const a=Math.PI/5*i-Math.PI/2,rr=i%2?r*.45:r;pts.push((x+Math.cos(a)*rr).toFixed(1)+","+(y+Math.sin(a)*rr).toFixed(1))}return `<polygon points="${pts.join(" ")}" fill="${c||"#FACC15"}"/>`}
function gSvg(st,f,big){const [c1,c2]=GCOL[f%GCOL.length],sz=big?230:30,id="g"+(GSVGN++);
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
 if(st>=3){const k=st===3?.62:st===4?.82:1;
  h+=`<g transform="translate(62 114) scale(${k}) translate(-62 -114)">`;
  /* rễ */
  h+=`<path d="M44 114 C36 113 30 115 24 118 M50 114 C46 117 40 119 34 121 M80 114 C88 113 94 115 100 119 M74 115 C78 118 84 120 90 122" stroke="#5B3418" stroke-width="${st>=5?4:3}" fill="none" stroke-linecap="round"/>`;
  /* thân cong, xòe gốc */
  h+=`<path d="M40 115 C48 110 54 102 56 92 C58 80 50 72 48 62 C47 57 44 53 40 50 L47 47 C51 51 54 55 56 60 C57 52 58 46 58 38 L66 38 C66 46 65 54 63 62 C70 56 78 50 87 44 L91 49 C82 55 73 63 69 72 C66 82 70 94 75 104 C78 109 82 112 86 115 Z" fill="url(#${id}t)"/>`;
  /* cành phụ */
  h+=`<path d="M45 50 C38 47 30 46 22 48 M60 40 C56 32 50 26 42 22 M64 40 C68 30 72 24 78 20 M88 46 C96 44 102 44 108 48 M56 60 C52 58 46 58 40 60" stroke="url(#${id}t)" stroke-width="${st>=5?3.4:2.8}" fill="none" stroke-linecap="round"/>`;
  /* vân gỗ + hốc cây */
  h+=`<path d="M58 108 C60 96 62 86 58 74 M66 104 C66 94 68 86 66 78 M52 70 C54 64 54 58 52 54" stroke="#4A2A12" stroke-width="1" fill="none" opacity=".55"/>`;
  if(st>=4)h+=`<ellipse cx="66" cy="90" rx="4.6" ry="6" fill="#6B3F1F"/><ellipse cx="66" cy="90.6" rx="3" ry="4.4" fill="#2B1608"/>`;
  /* tán lá: các cụm lá lượn sóng */
  const clump=(x,y,r)=>{let c="";const n=7;
   for(let i=0;i<n;i++){const a=i/n*Math.PI*2;c+=`<circle cx="${(x+Math.cos(a)*r*.62).toFixed(1)}" cy="${(y+Math.sin(a)*r*.5).toFixed(1)}" r="${(r*.48).toFixed(1)}" fill="url(#${id}d)"/>`}
   c+=`<circle cx="${x}" cy="${y}" r="${(r*.62).toFixed(1)}" fill="url(#${id}d)"/>`;
   for(let i=0;i<5;i++){const a=Math.PI*(1.05+i*.22);c+=`<circle cx="${(x+Math.cos(a)*r*.34).toFixed(1)}" cy="${(y-r*.12+Math.sin(a)*r*.3).toFixed(1)}" r="${(r*.34).toFixed(1)}" fill="url(#${id}l)"/>`}
   return c};
  const C=[[20,50,14],[104,50,12],[36,32,17],[86,30,17],[60,20,19],[48,50,12],[76,50,13],[60,40,13]];
  C.sort((p,q)=>p[1]-q[1]).reverse().forEach(([x,y,r])=>{h+=clump(x,y,r)});
  h+=`<circle cx="52" cy="18" r="9" fill="url(#${id}w)"/><circle cx="84" cy="28" r="7" fill="url(#${id}w)"/><circle cx="32" cy="34" r="6" fill="url(#${id}w)"/>`;
  /* cỏ ở gốc */
  h+=`<path d="M30 118 l-2 -7 M32 118 l1 -8 M34 118 l3 -6 M92 118 l-2 -7 M94 118 l1 -8 M96 118 l3 -6" stroke="#15803D" stroke-width="1.6" stroke-linecap="round"/>`;
  if(st===4)h+=gStar(70,18,2.4)+gStar(40,44,2);
  if(st>=5){h+=gStar(46,14,2.8)+gStar(92,22,2.4)+gStar(22,46,2.2)+gStar(68,42,2);
   h+=`<path d="M28 58 Q50 72 74 58" stroke="#F59E0B" stroke-width="1" fill="none"/>`+[[38,63],[50,66],[62,63]].map(([x,y])=>`<path d="M${x} ${y} l0 5" stroke="#F59E0B" stroke-width="1"/>`+gStar(x,y+7,1.8)).join("")}
  if(st===6){h+=[[22,56,16],[32,60,20],[44,60,14],[54,56,22],[66,60,18],[76,60,23],[88,58,15],[98,56,19],[106,54,12],[40,44,12],[84,44,13]].map(([x,y,l],i)=>gRib(x,y,l,i%3===2?"#B91C1C":"#DC2626")).join("");
   const P=[[44,26],[68,18],[80,46],[36,56],[98,52],[56,46],[22,42],[104,42],[60,8],[30,26],[92,14]];
   P.forEach(([x,y],i)=>{h+=`<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-2.6" rx="1.9" ry="3" fill="${i%2?c1:c2}" transform="rotate(${a})"/>`).join("")}<circle r="1.2" fill="#FDE047"/></g>`});
   h+=gStar(8,20,3.2,"#FDE047")+gStar(114,12,2.6,"#FDE047")+gStar(108,84,2,"#5EEAD4")+gStar(12,86,2,"#5EEAD4")}
  h+=`</g>`}
 return h+`</svg>`}
function gardenCard(){const g=gS(),st=gStage(g.w),dr=gDrops(),nx=GSTAGE[st+1],cur=GSTAGE[st];
 const pct=nx?Math.round((g.w-cur[0])/(nx[0]-cur[0])*100):100,toNext=nx?nx[0]-g.w:0,xpLeft=GPER-(gXP()%GPER),total=Math.min(100,g.w);
 let btn;
 if(st===GMAX)btn=GWISH?`<div class="gwish"><input id="gwi" maxlength="80" placeholder="Viết điều ước của bạn… (vd: Đạt IELTS 7.0)"><button class="go" data-act="gpick">🎋 Buộc điều ước & trồng cây mới</button></div>`:`<button class="go" data-act="gwishopen">🎋 Buộc dải điều ước lên cây</button>`;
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
