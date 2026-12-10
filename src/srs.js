/* ---------- Ôn tập thông minh (SRS) + đồng bộ đếm tiến độ ---------- */
const SRS_NEW=20,SRS_MIN=60e3,SRS_DAY=864e5;
let SRSV={q:[],i:0,flip:false,ok:0,n:0};
function srsWF(){if(srsWF.m)return srsWF.m;const m={};Object.keys(LXD).forEach(k=>{const d=LXD[k];(d.v||[]).forEach(v=>{if(v[6]&&v[6].length&&!m[v[0].toLowerCase()])m[v[0].toLowerCase()]=v[6]})});return srsWF.m=m}
/* Bộ thẻ = từ trong các bài đã qua + từ đã đánh dấu thuộc + từ trong Sổ từ */
function srsDeck(){const m=new Map(),add=(w,ipa,vi,ex)=>{if(!w)return;const k=String(w).toLowerCase().trim();if(!m.has(k))m.set(k,{w,ipa:ipa||"",vi:vi||"",ex:ex||""})};
 Object.values(S.vault||{}).forEach(it=>add(it.w,it.ipa,it.vi,it.ex));
 reviewWords().forEach(w=>add(w[0],w[1],w[2],w[3]));return m}
function srsToday(){const d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()}
function srsDue(){S.srs=S.srs||{};const now=Date.now(),deck=srsDeck(),due=[],fresh=[];
 deck.forEach((c,k)=>{const r=S.srs[k];if(!r)fresh.push(k);else if(r.d<=now)due.push(k)});
 due.sort((a,b)=>S.srs[a].d-S.srs[b].d);
 const nd=S.srsN&&S.srsN.t===srsToday()?S.srsN.c:0;
 return {deck,due,fresh:fresh.slice(0,Math.max(0,SRS_NEW-nd)),total:deck.size}}
function srsCount(){try{const x=srsDue();return x.due.length+x.fresh.length}catch(e){return 0}}
function srsFmt(ms){return ms<3600e3?Math.round(ms/SRS_MIN)+" phút":ms<SRS_DAY?Math.round(ms/3600e3)+" giờ":Math.round(ms/SRS_DAY)+" ngày"}
function srsNext(k,g){const r=(S.srs||{})[k]||{iv:0,n:0},iv=r.iv||0;
 return g===1?SRS_MIN:g===2?10*SRS_MIN:g===3?(iv<SRS_DAY?SRS_DAY:Math.round(iv*2.5/SRS_DAY)*SRS_DAY):(iv<SRS_DAY?4*SRS_DAY:Math.max(4*SRS_DAY,Math.round(iv*4/SRS_DAY)*SRS_DAY))}
function srsStart(){const x=srsDue();SRSV={q:[...x.due,...x.fresh].slice(0,40),i:0,flip:false,ok:0,n:0}}
function srsView(){
 openSheet();mode="srs";stopTimer();closeTip();
 const x=srsDue(),left=x.due.length+x.fresh.length;
 $("shd").style.background="var(--grn)";$("lcrumb").textContent="Ôn tập thông minh · lặp lại ngắt quãng";$("ltitle").textContent="Ôn tập SRS";
 $("peekm").innerHTML=`<span>Ôn đúng lúc sắp quên là nhớ lâu nhất!</span>${mam("happy")}`;
 const learned=Object.keys(S.srs||{}).length;
 $("lprog").innerHTML=`<span class="lst">${left} thẻ cần ôn hôm nay</span><span class="lst">${learned}/${x.total} từ đã vào lịch ôn</span>`;
 $("tabs").innerHTML="";
 let h;
 if(!x.total)h=`<div class="empty">${mam("calm")}<h3>Chưa có từ để ôn</h3><p>Từ của các bài bạn đã qua, từ bấm "Đã thuộc" và từ lưu bằng ngôi sao ☆ sẽ tự vào đây.</p><button class="btn pri" data-act="continue">Học bài tiếp theo →</button></div>`;
 else if(!SRSV.q.length||SRSV.i>=SRSV.q.length){
  const fin=SRSV.q.length&&SRSV.i>=SRSV.q.length;
  h=`<div class="card res">${mam(fin?"happy":"calm")}${fin?`<div class="score">${SRSV.ok}/${SRSV.n}</div><p>Xong lượt ôn! ${left?`Còn <b>${left}</b> thẻ đến hạn.`:"Hôm nay đã ôn xong, mai quay lại nha."}</p>`:`<h3>${left?left+" thẻ đến hạn hôm nay":"Đã ôn xong hôm nay"}</h3><p>Mỗi thẻ có 4 mức: <b>Quên</b> (gặp lại sau 1 phút), <b>Khó</b> (10 phút), <b>Nhớ</b> (1 ngày, rồi giãn dần), <b>Rất dễ</b> (4 ngày, rồi giãn nhanh hơn).</p>`}
  <div class="row">${left?`<button class="btn pri" data-act="srsgo">${fin?"Ôn tiếp":"Bắt đầu ôn"} (${Math.min(left,40)} thẻ)</button>`:""}<button class="btn" data-act="vault" data-t="words">Mở Sổ từ & lỗi sai</button></div></div>`}
 else{const k=SRSV.q[SRSV.i],c=x.deck.get(k);if(!c){SRSV.i++;return srsView()}
  const wf=srsWF()[k],r=(S.srs||{})[k];
  const front=`<span class="big">${esc(c.w)}</span>${c.ipa?`<span style="opacity:.85">${esc(c.ipa)}</span>`:""}<span class="hint">Nhớ nghĩa${wf?" và họ từ":""} rồi bấm để lật</span>`;
  const back=`<span class="big" style="font-size:clamp(22px,4.5vw,32px)">${esc(c.vi)}</span>${c.ex?`<span>${esc(c.ex)}</span>`:""}${wf?`<span class="srswf">${wf.map(f=>`<i>${esc(f[0])}</i> <b>${esc(f[1])}</b> ${esc(f[2])}`).join(" · ")}</span>`:""}`;
  const B=[[1,"Quên","no"],[2,"Khó","hd"],[3,"Nhớ","ok"],[4,"Rất dễ","ez"]];
  h=`<div class="card"><div class="qtop"><span>Thẻ ${SRSV.i+1}/${SRSV.q.length}${r?"":" · từ mới"}</span><span>${r?"Lần ôn thứ "+(r.n+1):"Lần đầu"}</span></div><div class="meter"><i style="width:${SRSV.i/SRSV.q.length*100}%"></i></div>
  <button class="flash${SRSV.flip?" back":""}" data-act="srsflip">${SRSV.flip?back:front}</button>
  <div class="row"><button class="btn" data-act="say" data-s="${esc(c.w)}">${SPK} Nghe</button></div>
  ${SRSV.flip?`<div class="srsb">${B.map(b=>`<button class="btn srs-${b[2]}" data-act="srsr" data-g="${b[0]}"><b>${b[1]}</b><small>${srsFmt(srsNext(k,b[0]))}</small></button>`).join("")}</div>`:`<div class="row"><button class="btn pri" data-act="srsflip">Lật thẻ</button></div>`}
  <p class="keys">Phím tắt: <kbd>Space</kbd> lật · <kbd>1</kbd> Quên · <kbd>2</kbd> Khó · <kbd>3</kbd> Nhớ · <kbd>4</kbd> Rất dễ</p></div>`}
 $("lbody").innerHTML=h}
function srsRate(g){const k=SRSV.q[SRSV.i];if(!k)return;S.srs=S.srs||{};const isNew=!S.srs[k],iv=srsNext(k,g),r=S.srs[k]||{n:0};
 S.srs[k]={d:Date.now()+iv,iv:g<=2?0:iv,n:(r.n||0)+1};
 if(isNew){const t=srsToday();if(!S.srsN||S.srsN.t!==t)S.srsN={t,c:0};S.srsN.c++}
 SRSV.n++;if(g>=3){SRSV.ok++;addXP(1);sGood()}else{sTap();SRSV.q.push(k)}
 save();SRSV.i++;SRSV.flip=false;if(SRSV.i>=SRSV.q.length){sWin();try{confetti(innerWidth/2,innerHeight*.4,70)}catch(e){}}srsView();sideNav()}
function srsAct(a,t){if(a==="srs"){SRSV={q:[],i:0,flip:false,ok:0,n:0};srsView();window.scrollTo(0,0)}
 else if(a==="srsgo"){srsStart();srsView()}else if(a==="srsflip"){SRSV.flip=!SRSV.flip;srsView()}else if(a==="srsr")srsRate(+t.dataset.g)}
addEventListener("keydown",ev=>{if(mode!=="srs"||$("sheet").hidden||ev.target.tagName==="INPUT"||SRSV.i>=SRSV.q.length||!SRSV.q.length)return;
 if(ev.key===" "){ev.preventDefault();SRSV.flip=!SRSV.flip;srsView()}else if(SRSV.flip&&"1234".includes(ev.key)&&ev.key.length===1)srsRate(+ev.key)},true);

/* Thẻ SRS ở cột "Hôm nay" (thay thẻ "Ôn từ vựng" cũ) */
const _tdp=todayPanel;todayPanel=function(){_tdp();try{const n=srsCount(),el=$("today").querySelector(".tc.b");if(!el)return;
 el.outerHTML=`<div class="tc srsc"><span class="srsbd${n?"":" done"}">${n?n+" TỪ CẦN ÔN":"ĐÃ ÔN XONG"}</span><div class="th"><span class="ic">${ic("cards")}</span>Ôn tập SRS</div><div class="tin2">Nhắc lại từ vựng & Word Form đúng điểm rơi trí nhớ.</div><button class="go" data-act="srs">Ôn ngay →</button></div>`}catch(e){console.error(e)}};

/* Đồng bộ đếm tiến độ: cùng một nguồn S.done */
const _hv=homeView;homeView=function(){_hv();try{const b=[...$("homeMain").querySelectorAll(".cont .ct > span")].find(x=>/^Bài /.test(x.textContent));if(!b)return;
 const [fl,fu]=firstOpen(),dn=passedUnits(),ahead=dn-order(fl,fu);
 b.innerHTML=`Bài tiếp theo: ${fu+1}/${L[fl].units.length} · ${esc(L[fl].name)}`;
 const pp=$("homeMain").querySelector(".cont p");if(pp)pp.insertAdjacentHTML("afterend",`<p class="ctall">✓ Đã xong ${dn}/${totalUnits()} bài trên toàn lộ trình${ahead>0?` (có ${ahead} bài học vượt ở phía sau)`:""}</p>`)}catch(e){console.error(e)}};
