/* ---------- views ---------- */
let VIEW="home",TF="all",TMODE="topic";
const NAV=[["home","Tổng quan","home","Tổng quan"],["road","Lộ trình A0–C1","path","Lộ trình"],["topics","Thư viện chủ đề","book","Chủ đề"],["skills","Luyện 4 kỹ năng","pen","Kỹ năng"],["prog","Tiến độ","star","Tiến độ"]];
const TOOLS=[["ipa","Phát âm IPA","spk"],["idioms","Thành ngữ","heart"],["review","Ôn nhanh 10 câu","cards"]];
const totalUnits=()=>L.reduce((s,x)=>s+x.units.length,0);
const passedUnits=()=>L.reduce((s,x,l)=>s+x.units.filter((_,u)=>passed(l,u)).length,0);
const lvBadge=id=>`<span class="lvb" style="background:var(--l-${id})">${id}</span>`;
function sideNav(){
 const onSheet=!$("sheet").hidden,x=xpToday();
 const cnt={road:passedUnits()+"/"+totalUnits(),topics:TOPICS.length};
 $("side").innerHTML=`<button class="brand" data-act="go" data-v="home">${mam("calm")}<span>Mầm English<small>A0 → C1 · IELTS 7.5</small></span></button>`+
 NAV.map(n=>`<button class="nv${VIEW===n[0]&&!onSheet?" on":""}" data-act="go" data-v="${n[0]}" data-m="1" aria-label="${n[1]}">${ic(n[2])}<span class="f">${n[1]}</span><span class="s">${n[3]}</span>${cnt[n[0]]?`<small>${cnt[n[0]]}</small>`:""}</button>`).join("")+
 `<div class="sgrp">Công cụ</div>`+TOOLS.map(n=>`<button class="nv${onSheet&&mode===(n[0]==="idioms"?"idiom":n[0])?" on":""}" data-act="${n[0]}">${ic(n[2])}<span class="f">${n[1]}</span></button>`).join("")+
 `<div class="sfoot"><div class="r" style="color:#F97316">${ic("fire")}<span style="color:var(--ink)">${streak()} ngày liên tiếp</span></div><div class="r" style="color:var(--pri)">${ic("bolt")}<span style="color:var(--ink)">${x}/${GOAL} XP hôm nay</span></div><div class="pbar"><i style="width:${Math.min(100,x/GOAL*100)}%"></i></div></div>`;
 $("mbrand").innerHTML=mam("calm")+"Mầm English";
}
function topbar(){
 const [fl]=firstOpen(),x=xpToday(),p=Math.min(1,x/GOAL),C=2*Math.PI*14;
 $("fire").innerHTML=`<svg viewBox="0 0 24 24"><path d="M12 2c1 4 7 6.5 7 12a7 7 0 0 1-14 0c0-3.5 2.4-5 2.4-8 2.2 1.2 3.4 3.4 3.4 5.6 1.3-2.4 1.6-6.4 1.2-9.6z"/></svg>${streak()}`;
 $("lvl").innerHTML=`<svg viewBox="0 0 34 34"><circle cx="17" cy="17" r="14" fill="none" stroke="var(--panel)" stroke-width="5"/><circle cx="17" cy="17" r="14" fill="none" stroke="var(--suc)" stroke-width="5" stroke-linecap="round" stroke-dasharray="${C*p} ${C}" transform="rotate(-90 17 17)"/></svg><div><b>Cấp ${L[fl].id}</b><small>${x}/${GOAL} XP</small></div>`;
 sideNav();
}
function show(v){document.querySelectorAll("main .view").forEach(s=>s.hidden=s.id!=="v-"+v)}
function go(v){if(!$("sheet").hidden){stopTimer();stopPlay();MK=null;try{speechSynthesis.cancel()}catch(e){}}VIEW=v;show(v);home();window.scrollTo(0,0)}
function home(){topbar();if(VIEW==="home")homeView();else if(VIEW==="road")dashboard();else if(VIEW==="topics")topicsLib();else if(VIEW==="skills")skillsView();else if(VIEW==="prog")progView();todayPanel()}
function openSheet(){const s=$("sheet");if(s.hidden){document.querySelectorAll("main .view").forEach(x=>x.hidden=x!==s);s.hidden=false;window.scrollTo(0,0)}sideNav()}
function closeSheet(){stopTimer();stopPlay();MK=null;$("sheet").hidden=true;try{speechSynthesis.cancel()}catch(e){}show(VIEW);home();window.scrollTo(0,0)}
const allIdioms=()=>IDIOMS.flatMap(g=>g.i);
const idiomOfDay=()=>{const a=allIdioms(),d=new Date(),n=Math.floor((d-new Date(d.getFullYear(),0,0))/864e5);return a[n%a.length]};
function topicPct(id){return Math.round(((S.tps[id]||[]).length)/TT2.length*100)}
function topicCard(T,i){const p=topicPct(T.id);return `<button class="tcard" data-act="topic" data-id="${T.id}" style="animation-delay:${(i||0)*.03}s"><div class="tt">${lvBadge(T.lv)}<small style="margin-left:auto;color:var(--mute);font-weight:700">${p}%</small></div><h3>${T.t}</h3><div class="vi2">${T.vi}</div><p>${T.d}</p><div class="sks"><span>${ic("book")}Từ vựng</span><span>${ic("list")}Đọc</span><span>${ic("head")}Nghe</span><span>${ic("spk")}Nói</span><span>${ic("pen")}Viết</span><span>${ic("heart")}Idiom</span></div><div class="pbar"><i style="width:${p}%"></i></div></button>`}
function lessonCard(l,u,i){const un=L[l].units[u],ps=passed(l,u),sc=S.done[uk(l,u)],st=stepsOf(l,u).length;return `<button class="tcard" data-act="unit" data-l="${l}" data-u="${u}" style="animation-delay:${(i||0)*.02}s"><div class="tt">${lvBadge(L[l].id)}<small style="color:var(--mute);font-weight:700">Bài ${u+1}</small><small style="margin-left:auto;font-weight:700;color:${ps?"var(--ok)":"var(--mute)"}">${ps?"Đã qua · "+sc+"%":st+"/5 bước"}</small></div><h3>${esc(un.t)}</h3><div class="vi2">${esc(un.g)}</div><p>${un.w.slice(0,5).map(w=>w[0]).join(" · ")} …</p><div class="sks"><span>${un.w.length} từ</span><span>${un.p.length} mẫu câu</span><span>~25 câu bài tập</span></div><div class="pbar"><i style="width:${ps?100:st/5*100}%"></i></div></button>`}
function homeView(){
 const [fl,fu]=firstOpen(),un=L[fl].units[fu],st=stepsOf(fl,fu).length,io=idiomOfDay();
 $("hello").innerHTML=`${mam("calm")}<p>Hôm nay mình học bài <b>${esc(un.t)}</b> nha!</p>`;
 const sug=TOPICS.filter(T=>T.lv===L[fl].id);const sg=(sug.length?sug:TOPICS.filter(T=>topicPct(T.id)<100)).slice(0,3);
 $("homeMain").innerHTML=`<button class="cont" data-act="unit" data-l="${fl}" data-u="${fu}"><div class="ct">${lvBadge(L[fl].id)}<span>Bài ${fu+1}/${L[fl].units.length} · ${esc(L[fl].name)}</span></div><h2>${esc(un.t)}</h2><p>${esc(un.g)} · ${un.w.length} từ mới · ${un.p.length} mẫu câu</p><div class="cst">${TABS.map(t=>`<span class="${stepsOf(fl,fu).includes(t[0])?"d":""}">${ic(t[2])}${t[1]}</span>`).join("")}</div><span class="cgo">${st?"Học tiếp":"Bắt đầu học"} →</span>${mam("happy")}</button>
 <div class="lvrow"><h2>Chủ đề gợi ý cho bạn</h2><button class="more" data-act="go" data-v="topics">Xem cả thư viện →</button></div><div class="tgrid">${sg.map(topicCard).join("")}</div>
 <div class="lvrow"><h2>Thành ngữ hôm nay</h2><button class="more" data-act="idioms">72 thành ngữ →</button></div><div class="idd"><b>${esc(io[0])}</b><p style="margin:4px 0">${esc(io[1])}</p><div class="ex" style="color:var(--ink)">${sayBtns(io[2])}<span><i>${esc(io[2])}</i></span></div></div>`;
}
function dashboard(){
 const lv=L[cur.l],[fl,fu]=firstOpen(),fo=order(fl,fu);
 $("sticker").innerHTML="";
 $("bandbar").innerHTML=bstrip(fl);
 $("vpath").innerHTML=ic("path");$("vlist").innerHTML=ic("list");
 $("vpath").classList.toggle("on",view==="path");$("vlist").classList.toggle("on",view==="list");
 const dn=lv.units.filter((_,u)=>passed(cur.l,u)).length;
 $("t1").innerHTML=`<b>${lv.units.length}</b>Bài trong chặng`;$("t2").innerHTML=`<b>${dn}</b>Đã xong`;$("t3").innerHTML=`<b>${lv.units.length-dn}</b>Còn lại`;
 $("lvname").innerHTML=`${lv.id} <span>·</span> ${lv.name} <span class="bandtag">IELTS ≈ ${BAND[lv.id]}</span>`;
 $("lvtb").innerHTML=`${ic("quiz")}Kiểm tra cuối chặng${S.lt[lv.id]!=null?" · "+S.lt[lv.id]+"%":""}`;
 $("chips").innerHTML=L.map((x,l)=>{const d=x.units.filter((_,u)=>passed(l,u)).length;return `<button class="chip${l===cur.l?" on":""}" data-act="lv" data-l="${l}">${x.id}<small>${x.name} · ${d}/${x.units.length}</small></button>`}).join("");
 const pth=$("path");pth.className="path"+(view==="list"?" list":"");
 pth.innerHTML=lv.units.map((u,i)=>{
  const o=order(cur.l,i),isCur=o===fo,ps=passed(cur.l,i),lock=o>fo,side=i%2?"R":"L",st=stepsOf(cur.l,i);
  const wl=u.w.slice(0,4).map(w=>w[0]).join(" · ")+" …";
  const steps=`<span class="stp">${TABS.map(t=>`<span class="${st.includes(t[0])?"d":""}" title="${t[1]}">${ic(t[2])}</span>`).join("")}</span>`;
  const sc=S.done[uk(cur.l,i)];
  const top=isCur?`<span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 4.5l13 7.5-13 7.5z"/></svg></span>`:`<span class="badge">${ps?ic("check"):lock?ic("lock"):ic("star")}</span>`;
  const foot=isCur?`<span class="pill">${ic("glass")}Bắt đầu học</span>${steps}`:ps?`<span class="pill">Điểm cao nhất ${sc}%</span>${steps}`:lock?`<span class="pill soon">Sắp tới ${ic("glass")}</span>`:`<span class="pill">Học tiếp</span>${steps}`;
  return `<button class="uc ${side}${isCur?" cur":""}${ps?" pass":""}${lock?" lock":""}" style="grid-column:${i%2+1};grid-row:${i+1} / span 2;animation-delay:${i*.05}s" data-act="unit" data-l="${cur.l}" data-u="${i}"><span class="dot"></span>${top}<h3>${esc(u.t)}</h3><div class="wl">${esc(wl)}</div><p>${u.w.length} từ mới · ${esc(u.g)}</p><div class="ucb">${foot}</div></button>`;
 }).join("");
}
function todayPanel(){
 const d=new Date(),wd=["CN","T2","T3","T4","T5","T6","T7"][d.getDay()],dt=wd+", "+String(d.getDate()).padStart(2,"0")+"."+String(d.getMonth()+1).padStart(2,"0");
 const rw=reviewWords().length;let tw=0,kw=0;L.forEach((lv,l)=>lv.units.forEach((u2,u)=>u2.w.forEach((w,i)=>{tw++;if(S.known[uk(l,u)+"-"+i])kw++})));
 const x=xpToday(),C=2*Math.PI*28,p=Math.min(1,x/GOAL);
 $("today").innerHTML=`<h2>Hôm nay <span class="cal"><i>TH ${d.getMonth()+1}</i><b>${d.getDate()}</b></span></h2>
 <div class="tc b"><div class="th"><span class="ic">${ic("cards")}</span>Ôn từ vựng<small>${dt}</small></div><div class="tin2">${rw?`Có <b>${rw} từ</b> sẵn sàng để ôn: chọn nghĩa, nghe, gõ từ, xếp câu.`:"Từ vựng sẽ xuất hiện ở đây sau khi bạn đánh dấu “Đã thuộc” hoặc qua một bài. Giờ ôn thử bằng từ của bài đang học nhé."}</div><button class="go" data-act="review">Ôn nhanh 10 câu →</button></div>
 <div class="tc y"><div class="ring"><svg viewBox="0 0 70 70"><circle cx="35" cy="35" r="28" fill="none" stroke="var(--surf)" stroke-width="9"/><circle cx="35" cy="35" r="28" fill="none" stroke="#F59E0B" stroke-width="9" stroke-linecap="round" stroke-dasharray="${C*p} ${C}" transform="rotate(-90 35 35)"/><text x="35" y="40" text-anchor="middle" font-size="15" font-weight="800" fill="currentColor">${x}</text></svg><p><b>Mục tiêu ${GOAL} XP</b><br>${x>=GOAL?"Xong mục tiêu hôm nay rồi, giỏi quá!":`Còn ${GOAL-x} XP nữa. Mỗi câu đúng +2, qua bài +20.`}</p></div></div>
 <div class="tc o"><div class="th"><span class="ic" style="font-weight:800;font-size:12px">IPA</span>Học phát âm<small>${ipaDone()}/6 nhóm</small></div><div class="tin2">44 âm tiếng Anh, khẩu hình giải thích bằng tiếng Việt, cặp từ dễ nhầm, trọng âm, đuôi -s và -ed.</div><button class="go" data-act="ipa">Học IPA →</button></div>
 <div class="tc k"><div class="th"><span class="ic">${ic("heart")}</span>Từ đã thuộc<small>${kw}/${tw}</small></div><div class="bar"><i style="width:${kw/tw*100}%"></i></div></div>`;
}
function topicsLib(){
 const lvs=TMODE==="topic"?["A0","A1","A2","B1","B2","C1"]:L.map(x=>x.id);
 if(TF!=="all"&&!lvs.includes(TF))TF="all";
 $("tseg").innerHTML=[["topic",`Chủ đề 4 kỹ năng (${TOPICS.length})`],["lesson",`Bài học lộ trình (${totalUnits()})`]].map(x=>`<button class="${TMODE===x[0]?"on":""}" data-act="tmode" data-v="${x[0]}">${x[1]}</button>`).join("");
 const cnt=id=>TMODE==="topic"?TOPICS.filter(T=>id==="all"||T.lv===id).length:(id==="all"?totalUnits():L.find(x=>x.id===id).units.length);
 $("tfil").innerHTML=["all",...lvs].map(id=>`<button class="fbtn${TF===id?" on":""}" data-act="tf" data-v="${id}">${id==="all"?"Tất cả":id} <small>${cnt(id)}</small></button>`).join("");
 if(TMODE==="topic")$("tgrid").innerHTML=TOPICS.filter(T=>TF==="all"||T.lv===TF).map(topicCard).join("");
 else{let h=[],i=0;L.forEach((lv,l)=>{if(TF!=="all"&&lv.id!==TF)return;lv.units.forEach((_,u)=>h.push(lessonCard(l,u,i++)))});$("tgrid").innerHTML=h.join("")}
}
function skillsView(){
 const C=[["read","blu","book","Đọc hiểu",READ.length+" bài đọc từ A1 đến band 8: True/False/Not Given, trắc nghiệm, tiêu đề, điền từ.",READ.filter(r=>S.rd[r.t]!=null).length+"/"+READ.length+" bài","ie"],
 ["listen","pur","head","Nghe",LIS.length+" bài nghe kiểu IELTS từ band 3 → 7.5, nghe chậm, xem lời thoại.",LIS.filter(x=>S.ls[x.t]!=null).length+"/"+LIS.length+" bài","ie"],
 ["write","yel","pen","Viết","Tiêu chí band 7.5, bài mẫu có chú thích, "+WPROMPTS.length+" đề luyện, khung viết có phân tích.",Object.keys(S.wr).length+" bài nháp","ie"],
 ["speak","pnk","spk","Nói",P1.length+" chủ đề Part 1, "+P2.length+" thẻ Part 2 & 3, nói theo cấp độ, shadowing, thi thử.","Bốc chủ đề","ie"],
 ["plan","grn","path","Lộ trình 7.5","Quy đổi trình độ sang band, kế hoạch mỗi tuần, máy tính điểm Overall.","Kế hoạch","ie"]];
 const T2=[["ipa","org","spk","Phát âm IPA","Đủ 44 âm, khẩu hình bằng tiếng Việt, cặp từ dễ nhầm, trọng âm.",ipaDone()+"/6 nhóm"],["idioms","grn","heart","Thành ngữ",IDIOMS.length+" chủ đề, "+allIdioms().length+" idiom có ví dụ và bài luyện.",Object.keys(S.idm).filter(k=>S.idm[k]>=70).length+"/"+IDIOMS.length+" nhóm"],["review","blu","cards","Ôn nhanh","10 câu trộn từ những bài bạn đã học.","Làm ngay"],["topics","pur","book","Thư viện chủ đề",TOPICS.length+" chủ đề 4 kỹ năng theo trình độ A0–C1.","Mở thư viện"]];
 $("skillsBody").innerHTML=`${bstrip(firstOpen()[0])}<div class="lvrow"><h2>Luyện thi IELTS <span>· mục tiêu 7.5</span></h2></div><div class="iecards">${C.map((c,i)=>`<button class="iec" style="background:var(--${c[1]});animation-delay:${i*.05}s" data-act="ie" data-t="${c[0]}"><span class="ic">${ic(c[2])}</span><b>${c[3]}</b><p>${c[4]}</p><small>${c[5]} →</small></button>`).join("")}</div>
 <div class="lvrow"><h2>Công cụ luyện tập</h2></div><div class="iecards">${T2.map((c,i)=>`<button class="iec" style="background:var(--${c[1]});animation-delay:${i*.05}s" data-act="${c[0]==="topics"?"go":c[0]}" data-v="topics"><span class="ic">${ic(c[2])}</span><b>${c[3]}</b><p>${c[4]}</p><small>${c[5]} →</small></button>`).join("")}</div>`;
}
function progView(){
 let tw=0,kw=0;L.forEach((lv,l)=>lv.units.forEach((u2,u)=>u2.w.forEach((w,i)=>{tw++;if(S.known[uk(l,u)+"-"+i])kw++})));
 const xpAll=Object.values(S.xp).reduce((s,x)=>s+x,0),tps=TOPICS.filter(T=>(S.tps[T.id]||[]).length).length;
 const avg=o=>{const v=Object.values(o).filter(x=>typeof x==="number");return v.length?Math.round(v.reduce((s,x)=>s+x,0)/v.length)+"%":"–"};
 const days=[],d0=new Date();d0.setDate(d0.getDate()-27);const set=new Set(S.days);
 for(let i=0;i<28;i++){const d=new Date(d0);d.setDate(d0.getDate()+i);days.push([dkey(d),d.getDate(),i===27])}
 const xs=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);xs.push([["CN","T2","T3","T4","T5","T6","T7"][d.getDay()],S.xp[dkey(d)]||0])}
 const mx=Math.max(GOAL,...xs.map(x=>x[1]));
 $("progBody").innerHTML=`<div class="statg">${[[passedUnits()+"/"+totalUnits(),"bài đã qua"],[kw+"/"+tw,"từ đã thuộc"],[streak()+" ngày","chuỗi học liên tiếp"],[xpAll,"tổng XP"],[tps+"/"+TOPICS.length,"chủ đề đã mở"]].map(s=>`<div class="stat2"><b>${s[0]}</b><span>${s[1]}</span></div>`).join("")}</div>
 <div class="g2"><div class="cardx"><h3 style="margin-bottom:12px">Tiến độ theo chặng</h3><div class="lvl2">${L.map((x,l)=>{const d=x.units.filter((_,u)=>passed(l,u)).length;return `<div class="lvr">${lvBadge(x.id)}<div><div class="pbar"><i style="width:${d/x.units.length*100}%"></i></div></div><small>${d}/${x.units.length}${S.lt[x.id]!=null?" · KT "+S.lt[x.id]+"%":""}</small></div>`}).join("")}</div>
 <h3 style="margin:20px 0 12px">XP 7 ngày gần nhất</h3><div class="xpb">${xs.map(x=>`<div><em>${x[1]}</em><i style="height:${Math.max(3,x[1]/mx*100)}%"></i><small>${x[0]}</small></div>`).join("")}</div></div>
 <div class="cardx"><h3 style="margin-bottom:12px">Lịch học 4 tuần</h3><div class="cal2">${days.map(x=>`<span class="${set.has(x[0])?"on":""}${x[2]?" td":""}" title="${x[0]}">${x[1]}</span>`).join("")}</div>
 <h3 style="margin:20px 0 10px">Kỹ năng</h3><div class="lvl2">${[["Đọc IELTS",avg(S.rd)],["Nghe IELTS",avg(S.ls)],["Bài đọc chủ đề",avg(Object.fromEntries(Object.entries(S.tsc).filter(x=>x[0][0]==="r")))],["Bài nghe chủ đề",avg(Object.fromEntries(Object.entries(S.tsc).filter(x=>x[0][0]==="l")))],["Phát âm IPA",ipaDone()+"/6 nhóm"],["Thành ngữ",Object.keys(S.idm).filter(k=>S.idm[k]>=70).length+"/"+IDIOMS.length+" nhóm"]].map(r=>`<div class="lvr" style="grid-template-columns:minmax(0,1fr) auto"><b style="font-weight:600">${r[0]}</b><small>${r[1]}</small></div>`).join("")}</div>
 <div class="set" style="margin-top:20px"><h3 style="margin-bottom:6px">Cài đặt</h3><label><input type="checkbox" id="slow"${S.slow?" checked":""}> Đọc chậm khi bấm nghe</label><label><input type="checkbox" id="sfx"${S.sfx===false?"":" checked"}> Âm thanh vui khi trả lời</label><button class="lnk" data-act="reset">Xóa toàn bộ tiến độ</button></div></div></div>`;
}
/* ---------- topic module ---------- */
const TT2=[["vocab","Từ vựng & mẫu câu","book"],["read","Đọc","list"],["listen","Nghe","head"],["speak","Nói","spk"],["write","Viết","pen"],["idiom","Thành ngữ","heart"],["quiz","Bài tập","quiz"]];
const TC2={vocab:"pnk",read:"blu",listen:"pur",speak:"org",write:"yel",idiom:"grn",quiz:"grn"};
let TP={id:null,tab:"vocab"};const TA={},TSUB={};
const tpT=()=>TOPICS.find(x=>x.id===TP.id);
const tpP=key=>{const T=TOPICS.find(x=>x.id===key.slice(2));return key[0]==="r"?T.rd:T.ls};
function testBlock(P,key){const a=TA[key]||{},sb=TSUB[key],sc=scoreOf(P.q,a);
 return `<div class="qs">${sb?`<div class="rscore">${mam(sc>=70?"happy":"calm")}<div><b>${sc}%</b><p>${sc>=70?"Làm tốt lắm!":"Đọc giải thích bên dưới rồi làm lại nhé."}</p></div></div>`:""}
 ${P.q.map((q,qi)=>{const opts=q.t==="tfng"?["True","False","Not Given"]:q.o;const ok=sb&&(q.t==="fill"?fillOk(q,a[qi]):a[qi]===q.a);
  return `<div class="rq${sb?(ok?" g":" r"):""}"><div class="rqh"><span class="qn">${qi+1}</span><small>${q.t==="tfng"?"True / False / Not Given":q.t==="mc"?"Multiple choice":"Completion"}</small></div><p>${q.q}</p>${q.t==="fill"?`<input class="tin" id="xf-${key}-${qi}" ${sb?"disabled":""} value="${esc(a[qi]||"")}" placeholder="Gõ câu trả lời">`:`<div class="ro">${opts.map((o,oi)=>`<button class="ch${a[qi]===oi?" picked":""}${sb&&oi===q.a?" right":""}${sb&&a[qi]===oi&&oi!==q.a?" wrong":""}" ${sb?"disabled":""} data-act="xpick" data-key="${key}" data-q="${qi}" data-o="${oi}">${q.t==="mc"?"ABCD"[oi]+". ":""}${o}</button>`).join("")}</div>`}${sb?`<div class="rex"><b>${ok?"Đúng":"Đáp án: "+(q.t==="fill"?[].concat(q.a)[0]:opts[q.a])}</b> ${q.e}</div>`:""}</div>`}).join("")}
 <div class="row" style="justify-content:flex-start">${sb?`<button class="btn pri" data-act="xreset" data-key="${key}">Làm lại</button>`:`<button class="btn pri" data-act="xsubmit" data-key="${key}">Nộp bài</button>`}</div></div>`}
function buildTopicQuiz(T){
 const lvIdx=Math.max(0,L.findIndex(x=>x.id===T.lv)),pool=[...T.w,...lvWords(lvIdx)],ws=shuf(T.w),allI=allIdioms(),phr=TOPICS.flatMap(t=>t.p);
 const basic=[...ws.slice(0,3).map(w=>qVocab(w,pool)),...ws.slice(3,5).map(w=>qRev(w,pool)),qIPA(ws[5],pool),qMatch(shuf(T.w).slice(0,4))];
 const idq=T.idm.map(x=>{const o=shuf([x,...shuf(allI.filter(y=>y[1]!==x[1])).slice(0,3)]);return{t:"mc",tag:"Thành ngữ",q:`“${x[0]}” nghĩa là gì?`,o:o.map(y=>y[1]),a:o.indexOf(x),f:"ipx",e:`<b>${esc(x[0])}</b>: ${esc(x[1])}. Ví dụ: <i>${esc(x[2])}</i>`,sw:[x[2]],h:"Xem lại tab Thành ngữ của chủ đề."}});
 const mid=[...ws.map(w=>qBlank(w,pool)).filter(Boolean).slice(0,2),...idq,...shuf(T.p).slice(0,2).map(p=>qTr1(p,phr))];
 const adv=[...shuf(T.p).slice(0,2).map(p=>qOrder(p[0],p[1])),...ws.slice(6,8).map(w=>qType(w))];
 return mkZ([...lvl(shuf(basic),1),...lvl(shuf(mid),2),...lvl(shuf(adv),3)]);
}
function topicView(){
 openSheet();mode="topic";stopTimer();
 const T=tpT(),b=$("lbody"),st=S.tps[T.id]||[];
 if(!st.includes(TP.tab)){st.push(TP.tab);S.tps[T.id]=st;save();mark();setTimeout(()=>{addXP(2);sideNav()},30)}
 $("shd").style.background=`var(--${TC2[TP.tab]})`;
 $("lcrumb").textContent=`Thư viện chủ đề · ${T.lv} · IELTS ≈ ${BAND[T.lv]}`;
 $("ltitle").textContent=T.t;
 $("peekm").innerHTML=`<span>${T.vi}</span>${mam("happy")}`;
 const pc=topicPct(T.id);
 $("lprog").innerHTML=`<div class="lbar"><i style="width:${pc}%"></i><span class="lmam" style="left:${pc}%">${mam("calm")}</span></div><span class="lst">${(S.tps[T.id]||[]).length}/${TT2.length} phần</span><span class="lxp">${ic("bolt","f")}${xpToday()} XP</span>`;
 $("tabs").innerHTML=TT2.map(t=>`<button class="tab${TP.tab===t[0]?" on":""}${(S.tps[T.id]||[]).includes(t[0])?" dn":""}" data-act="ttab" data-t="${t[0]}"><span class="n">${ic(t[2])}</span>${t[1]}</button>`).join("");
 let h="";const nx=(t,l)=>`<div class="row"><button class="btn pri" data-act="ttab" data-t="${t}">Tiếp: ${l} →</button></div>`;
 if(TP.tab==="vocab"){
  h=`<div class="intro">${mam("calm")}<p>${T.d} Bấm loa để nghe, đọc to theo, thuộc từ nào thì bấm tim.</p></div><div class="words">${T.w.map((w,i)=>{const k=S.tk[T.id+"-"+i];return `<div class="w"><span class="wn">${i+1}</span><div class="wh"><b>${w[0]}</b><span class="ipa">${w[1]}</span><button class="say" data-act="say" data-s="${esc(w[0])}" aria-label="Nghe">${SPK}</button></div><div class="vi">${w[2]}</div><div class="ex"><button class="say" data-act="say" data-s="${esc(w[3])}" aria-label="Nghe câu">${SPK}</button><span>${w[3]}</span></div><button class="kn${k?" on":""}" data-act="tknown" data-i="${i}">${ic("heart")}${k?"Đã thuộc":"Đánh dấu đã thuộc"}</button></div>`}).join("")}</div>
  <h3 class="sec"><span style="background:var(--grn)">${ic("quiz")}</span>Mẫu câu giao tiếp</h3><ul class="exl phr">${T.p.map(p=>`<li>${sayBtns(p[0])}<div><b>${esc(p[0])}</b><span>${esc(p[1])}</span></div></li>`).join("")}</ul>${nx("read","Đọc")}`;
 }else if(TP.tab==="read"){
  const P=T.rd;h=`<div class="rd"><article class="psg"><div class="ph"><h3>${P.t}</h3>${lvBadge(T.lv)}</div>${P.p.map((x,i)=>`<p><b class="pl2">${"ABCDE"[i]}</b>${x}</p>`).join("")}</article>${testBlock(P,"r-"+T.id)}</div>${nx("listen","Nghe")}`;
 }else if(TP.tab==="listen"){
  const P=T.ls,key="l-"+T.id,showTr=TSUB[key]||IE.tr;
  h=`${canSpeak?"":`<div class="note">Trình duyệt này chưa đọc được tiếng Anh. Hãy mở bằng Chrome, Edge hoặc Safari.</div>`}<div class="rd"><article class="psg"><div class="ph"><h3>Bài nghe</h3>${lvBadge(T.lv)}</div>
  <div class="player"><button class="btn pri" data-act="tplay" id="plbtn">${PL.on?"Dừng":"Nghe bài"}</button><label class="opts" style="margin:0"><input type="checkbox" id="plslow"${IE.ns?" checked":""}> Nghe chậm</label><button class="btn" data-act="ttr">${showTr?"Ẩn lời thoại":"Hiện lời thoại"}</button></div>
  <p class="ptip">Người nói: ${Object.entries(P.sp).map(([k,v])=>`<b>${k}</b> = ${v}`).join(", ")}. Đọc câu hỏi trước, nghe rồi trả lời.</p>
  <div class="trs${showTr?"":" hid"}">${P.l.map((x,i)=>`<div class="tl"><b>${x[0]}</b><span class="txt">${esc(x[1])}</span><button class="say" data-act="tfrom" data-i="${i}" aria-label="Nghe từ câu này">${SPK}</button></div>`).join("")}</div></article>${testBlock(P,key)}</div>${nx("speak","Nói")}`;
 }else if(TP.tab==="speak"){
  h=`<div class="intro">${mam("calm")}<p>Nghe câu hỏi, nhìn khung trả lời, tự nói câu của bạn trong thời gian bấm giờ, rồi mở câu mẫu để so sánh. Nên tự ghi âm bằng điện thoại để nghe lại.</p></div><div class="slv">${T.sk.map((x,i)=>`<div class="slq"><div class="slh"><span class="qn">${i+1}</span><b>${x[0]}</b>${sayBtns(x[0])}<button class="btn tm" data-act="timer" data-s="45" data-l="45 giây">45 giây</button></div><div class="frame"><small>Khung trả lời</small>${x[1]}</div><details class="samp"><summary>Xem câu mẫu</summary><p>${x[2]}</p>${sayBtns(x[2])}</details></div>`).join("")}</div>
  <h3 class="sec"><span style="background:var(--org)">${ic("spk")}</span>Nói theo mẫu câu</h3><ol class="sq">${T.p.map(p=>`<li>${sayBtns(p[0])}<span>${esc(p[0])}<small style="display:block;color:var(--mute);font-weight:500">${esc(p[1])}</small></span></li>`).join("")}</ol>${nx("write","Viết")}`;
 }else if(TP.tab==="write"){
  const W=T.wr,dr=S.tw[T.id]||"";
  h=`<div class="prompt"><small>Đề viết · tối thiểu ${W.min} từ</small><p>${W.p}</p></div><div class="crit">${W.tips.map((x,i)=>`<div class="cr" style="background:var(--${["blu","grn","pnk"][i%3]})"><b>Mẹo ${i+1}</b><p>${x}</p></div>`).join("")}</div>
  <div class="wbar"><span id="wcnt" class="lst">${(dr.match(/[A-Za-z][A-Za-z'-]*/g)||[]).length} / ${W.min} từ</span><button class="btn" data-act="timer" data-s="${W.min>=200?2400:W.min>=100?1200:600}" data-l="Bấm giờ">Bấm giờ</button></div>
  <textarea id="twx" class="wtx" placeholder="Viết bài ở đây. Bài nháp được tự lưu.">${esc(dr)}</textarea>
  <div class="row" style="justify-content:flex-start"><button class="btn pri" data-act="tanalyze">Phân tích bài viết</button></div><div id="wres"></div>
  <details class="samp"><summary>Xem bài mẫu</summary><p style="white-space:pre-line">${esc(W.m)}</p></details>${nx("idiom","Thành ngữ")}`;
 }else if(TP.tab==="idiom"){
  h=`<div class="intro">${mam("happy")}<p>Thành ngữ giúp bạn nói tự nhiên hơn và tăng điểm Lexical Resource trong IELTS Speaking. Trong bài viết học thuật nên hạn chế dùng.</p></div><div class="idgrid">${T.idm.map(x=>`<div class="idd"><b>${esc(x[0])}</b><p style="margin:4px 0">${esc(x[1])}</p><div class="ex" style="color:var(--ink)">${sayBtns(x[2])}<span><i>${esc(x[2])}</i></span></div></div>`).join("")}</div><div class="row" style="justify-content:flex-start"><button class="btn" data-act="idioms">Xem thư viện ${allIdioms().length} thành ngữ</button><button class="btn pri" data-act="ttab" data-t="quiz">Tiếp: Bài tập →</button></div>`;
 }else{
  h=`<div class="intro">${mam("happy")}<p>Bài tập tổng hợp cả chủ đề, đi từ dễ đến khó: từ vựng, phiên âm, nối từ, thành ngữ, dịch câu, sắp xếp câu và gõ từ.</p></div><div id="pquiz"></div>`;
 }
 b.innerHTML=h;
 if($("pquiz")){if(!Z.p||Z.p.tid!==T.id){Z.p=buildTopicQuiz(T);Z.p.tid=T.id}draw("p")}
 const pls=$("plslow");if(pls)pls.onchange=()=>{IE.ns=pls.checked};
 const tw=$("twx");if(tw)tw.oninput=()=>{const n=(tw.value.match(/[A-Za-z][A-Za-z'-]*/g)||[]).length;$("wcnt").textContent=n+" / "+T.wr.min+" từ";$("wcnt").classList.toggle("okc",n>=T.wr.min);if(tw.value.trim())S.tw[T.id]=tw.value;else delete S.tw[T.id];save()};
}
/* ---------- idioms module ---------- */
let IDG=0;
function buildIdiomQuiz(g){
 const G=IDIOMS[g].i,all=allIdioms(),list=[];
 shuf(G).slice(0,3).forEach(x=>{const o=shuf([x,...shuf(all.filter(y=>y[1]!==x[1])).slice(0,3)]);list.push({t:"mc",d:1,tag:"Nghĩa",q:`“${x[0]}” nghĩa là gì?`,o:o.map(y=>y[1]),a:o.indexOf(x),f:"ipx",e:`<b>${esc(x[0])}</b>: ${esc(x[1])}. Ví dụ: <i>${esc(x[2])}</i>`,sw:[x[2]],h:"Nghĩa của thành ngữ thường không suy ra từ từng chữ, hãy nhớ cả cụm."})});
 shuf(G).slice(0,3).forEach(x=>{const o=shuf([x,...shuf(G.filter(y=>y!==x)).slice(0,3)]);list.push({t:"mc",d:2,tag:"Chọn thành ngữ",q:`Thành ngữ nào có nghĩa “${x[1]}”?`,o:o.map(y=>y[0]),a:o.indexOf(x),f:"ipx",e:`<b>${esc(x[0])}</b> = ${esc(x[1])}. Ví dụ: <i>${esc(x[2])}</i>`,sw:[x[0]],h:"Loại trừ những cụm bạn đã chắc nghĩa trước."})});
 shuf(G).slice(0,2).forEach(x=>{const re=new RegExp(x[0].replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"i");if(!re.test(x[2]))return;const o=shuf([x,...shuf(G.filter(y=>y!==x)).slice(0,3)]);list.push({t:"mc",d:3,tag:"Điền vào câu",q:x[2].replace(re,"_____"),sub:"Chọn thành ngữ phù hợp với ngữ cảnh",o:o.map(y=>y[0]),a:o.indexOf(x),f:"ipx",e:`Câu đúng: <i>${esc(x[2])}</i>. <b>${esc(x[0])}</b> = ${esc(x[1])}.`,sw:[x[2]],h:"Đọc cả câu, đoán nghĩa chỗ trống bằng tiếng Việt trước rồi mới chọn."})});
 list.push(Object.assign(qMatch(shuf(G).slice(0,4).map(x=>[x[0],"",x[1],x[2]])),{d:2}));
 return mkZ(list.sort((a,b)=>a.d-b.d));
}
function idiomView(){
 openSheet();mode="idiom";stopTimer();
 const G=IDIOMS[IDG],dn=Object.keys(S.idm).filter(k=>S.idm[k]>=70).length;
 $("shd").style.background="var(--yel)";$("lcrumb").textContent=`Thành ngữ · Chủ đề ${IDG+1}/${IDIOMS.length}`;$("ltitle").textContent="Thành ngữ tiếng Anh";
 $("peekm").innerHTML=`<span>Dùng idiom khi nói để nghe tự nhiên hơn!</span>${mam("happy")}`;
 $("lprog").innerHTML=`<div class="lbar"><i style="width:${dn/IDIOMS.length*100}%"></i><span class="lmam" style="left:${dn/IDIOMS.length*100}%">${mam("calm")}</span></div><span class="lst">${dn}/${IDIOMS.length} nhóm đã qua</span>`;
 $("tabs").innerHTML=IDIOMS.map((g,i)=>`<button class="tab${i===IDG?" on":""}${(S.idm[i]||0)>=70?" dn":""}" data-act="idg" data-g="${i}"><span class="n">${(S.idm[i]||0)>=70?ic("check"):i+1}</span>${g.n}</button>`).join("");
 $("lbody").innerHTML=`<div class="intro">${mam("calm")}<p>Thành ngữ (idiom) là cụm từ có nghĩa bóng, không dịch từng chữ được. Dùng 1–2 idiom tự nhiên trong IELTS Speaking giúp tăng điểm Lexical Resource. Trong Writing học thuật nên hạn chế.</p></div>
 <div class="idgrid">${G.i.map((x,i)=>`<div class="idc" style="animation-delay:${i*.04}s"><b>${esc(x[0])}</b><div class="vi">${esc(x[1])}</div><div class="ex">${sayBtns(x[2])}<span><i>${esc(x[2])}</i></span></div></div>`).join("")}</div>
 <h3 class="sec"><span style="background:var(--grn)">${ic("pen")}</span>Luyện tập: ${G.n} <small>${S.idm[IDG]!=null?"điểm cao nhất "+S.idm[IDG]+"%":"chưa làm"}</small></h3><div id="dquiz"></div>`;
 if(!Z.d||Z.d.g!==IDG){Z.d=buildIdiomQuiz(IDG);Z.d.g=IDG}
 draw("d");
}
