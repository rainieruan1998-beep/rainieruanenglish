/* ---------- Thi thử TOEIC & IELTS + Đề tổng hợp ngẫu nhiên ---------- */
(()=>{let seed=29;const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;const mix=(opts,ans)=>{const c=opts[ans],o=opts.slice();for(let i=o.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return [o,o.indexOf(c)]};
 if(typeof P1SET!=="undefined")P1SET.forEach(q=>{const [o,a]=mix(q[1],q[2]);q[1]=o;q[2]=a});
 MOCK_TOEIC.forEach(T=>{T.p2.forEach(q=>{const [o,a]=mix(q[1],q[2]);q[1]=o;q[2]=a});T.p5.forEach(q=>{const [o,a]=mix(q[1],q[2]);q[1]=o;q[2]=a});T.p6.forEach(p=>p.q.forEach(q=>{const [o,a]=mix(q[0],q[1]);q[0]=o;q[1]=a}));T.p7.forEach(p=>p.q.forEach(q=>{const [o,a]=mix(q[1],q[2]);q[1]=o;q[2]=a}))});
 MOCK_IELTS.forEach(T=>[T.L,T.R].forEach(S=>S.q.forEach(q=>{if(q[0]==="mcq"&&q[1].indexOf("Which paragraph")<0){const [o,a]=mix(q[2],q[3]);q[2]=o;q[3]=a}})))})();
const MKT={id:null,sec:0,ans:{},done:false,end:0,tick:null,rand:null,showTx:false};
const mkNorm=s=>String(s||"").toLowerCase().replace(/[£%.,]/g,"").replace(/\s+/g," ").trim();
/* build a flat list of sections & questions for any test */
function mkTest(id){
 if(id==="rand")return MKT.rand;
 const p1i=(q,i,pre)=>({k:pre+i,type:"p1",img:q[0],o:q[1],a:q[2],ex:q[3]});
 if(id==="p1set"&&typeof P1SET!=="undefined")return {id,t:"Luyện Part 1 · Nhìn tranh & nghe",min:15,kind:"p1",secs:[{n:"Part 1 · Mô tả tranh",sk:"L",items:P1SET.map((q,i)=>p1i(q,i,"q1-"))}]};
 const T=MOCK_TOEIC.find(x=>x.id===id);
 if(T)return {id,t:T.t,min:T.min,kind:"toeic",secs:[
  ...(typeof P1SET!=="undefined"?[{n:"Part 1 · Nhìn tranh",sk:"L",items:(id==="toeic1"?P1SET.slice(0,6):P1SET.slice(6,12)).map((q,i)=>p1i(q,i,"p1-"))}]:[]),
  {n:"Part 2 · Hỏi – đáp",sk:"L",items:T.p2.map((q,i)=>({k:"p2-"+i,type:"p2",q:q[0],o:q[1],a:q[2]}))},
  {n:"Part 5 · Hoàn thành câu",sk:"R",items:T.p5.map((q,i)=>({k:"p5-"+i,type:"mcq",q:q[0],o:q[1],a:q[2],ex:q[3]}))},
  {n:"Part 6 · Hoàn thành đoạn văn",sk:"R",items:T.p6.flatMap((p,j)=>p.q.map((q,i)=>({k:`p6-${j}-${i}`,type:"mcq",ctx:i===0?p.t:null,ctxk:"p6-"+j,q:`Chỗ trống [${i+1}]`,o:q[0],a:q[1],ex:q[2]})))},
  {n:"Part 7 · Đọc hiểu",sk:"R",items:T.p7.flatMap((p,j)=>p.q.map((q,i)=>({k:`p7-${j}-${i}`,type:"mcq",ctx:i===0?p.t:null,ctxk:"p7-"+j,q:q[0],o:q[1],a:q[2],ex:q[3]})))}]};
 const I=MOCK_IELTS.find(x=>x.id===id);
 if(I){const conv=(S,pre)=>S.q.map((q,i)=>q[0]==="gap"?{k:pre+i,type:"gap",q:q[1],acc:q[2]}:q[0]==="tf"?{k:pre+i,type:"mcq",q:q[1],o:["TRUE","FALSE","NOT GIVEN"],a:["TRUE","FALSE","NOT GIVEN"].indexOf(q[2]),tf:1}:{k:pre+i,type:"mcq",q:q[1],o:q[2],a:q[3]});
  return {id,t:I.t,min:I.min,kind:"ielts",secs:[{n:"Listening · "+I.L.title.split("–")[0].trim(),sk:"L",script:I.L.script,title:I.L.title,items:conv(I.L,"L")},{n:"Reading · "+I.R.title,sk:"R",paras:I.R.paras,title:I.R.title,items:conv(I.R,"R")}]}}
 return null}
function mkRandom(){const pick=(a,n)=>shuf(a.slice()).slice(0,n);const vb=VBANK.filter(x=>x.vi&&x.word.split(" ").length<=3);
 const v1=pick(vb,12).map((x,i)=>{const o=shuf([x.vi,...pick(vb.filter(y=>y.vi!==x.vi&&y.level===x.level),3).map(y=>y.vi)]);return {k:"v"+i,type:"mcq",q:`“${x.word}” ${x.ipa||""} nghĩa là gì?`,o,a:o.indexOf(x.vi),ex:`${x.word} (${x.pos}) = ${x.vi}. Ví dụ: ${x.example}`}});
 const v2=pick(vb.filter(x=>x.example&&new RegExp("\\b"+x.word.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\b","i").test(x.example)),8).map((x,i)=>{const s=x.example.replace(new RegExp("\\b"+x.word.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\b","i"),"___");const o=shuf([x.word,...pick(vb.filter(y=>y.pos===x.pos&&y.word!==x.word&&y.level===x.level),3).map(y=>y.word)]);return {k:"w"+i,type:"mcq",q:s+` (${x.vi})`,o,a:o.indexOf(x.word),ex:x.example}});
 let g=[];try{const R=KB();g=pick(R.g.filter(x=>!x.dup&&x.q&&x.q[0]&&x.q[0][0].includes("___")),20).map((x,i)=>{const q=x.q[0];return {k:"g"+i,type:"mcq",q:q[0],o:q[1],a:q[2],ex:(x.n?x.n+": ":"")+(q[3]||"")}})}catch(e){}
 MKT.rand={id:"rand",t:"Đề tổng hợp ngẫu nhiên",min:25,kind:"mix",secs:[{n:"Từ vựng · nghĩa",sk:"V",items:v1},{n:"Từ vựng · điền từ",sk:"V",items:v2},{n:"Ngữ pháp & cấu trúc",sk:"G",items:g}]}}
function mkAll(T){return T.secs.flatMap(s=>s.items)}
function mkCorrect(it){const v=MKT.ans[it.k];if(v==null||v==="")return false;return it.type==="gap"?it.acc.some(a=>mkNorm(a)===mkNorm(v)):v===it.a}
const IELTS_BAND=p=>{const r=Math.round(p*40);return r>=39?9:r>=37?8.5:r>=35?8:r>=32?7.5:r>=30?7:r>=26?6.5:r>=23?6:r>=18?5.5:r>=16?5:r>=13?4.5:r>=11?4:r>=8?3.5:r>=6?3:2.5};
const TOEIC_SC=p=>Math.max(5,Math.min(495,Math.round((5+p*490)/5)*5));
function mkScore(T){const by={};T.secs.forEach(s=>{by[s.sk]=by[s.sk]||[0,0];s.items.forEach(it=>{by[s.sk][1]++;if(mkCorrect(it))by[s.sk][0]++})});const tot=mkAll(T),ok=tot.filter(mkCorrect).length;
 if(T.kind==="toeic"){const L=TOEIC_SC(by.L[0]/by.L[1]),R=TOEIC_SC(by.R[0]/by.R[1]);return {ok,n:tot.length,big:L+R,lab:"điểm TOEIC ước tính",parts:[["Listening",L+"/495"],["Reading",R+"/495"]]}}
 if(T.kind==="ielts"){const L=IELTS_BAND(by.L[0]/by.L[1]),R=IELTS_BAND(by.R[0]/by.R[1]);return {ok,n:tot.length,big:(Math.round((L+R))/2).toFixed(1).replace(/\.0$/,".0"),lab:"band IELTS ước tính (L+R)",parts:[["Listening","Band "+L],["Reading","Band "+R]]}}
 if(T.kind==="p1"){const pc=Math.round(ok/tot.length*100);return {ok,n:tot.length,big:pc+"%",lab:"Part 1 – nghe mô tả tranh",parts:[["Đúng",ok+"/"+tot.length],["TOEIC Part 1 ước tính",Math.round(ok/tot.length*6)+"/6"]]}}
 const pc=Math.round(ok/tot.length*100),lv=pc>=90?"C1":pc>=78?"B2":pc>=62?"B1":pc>=45?"A2":"A1";return {ok,n:tot.length,big:pc+"%",lab:"trình độ ước tính: "+lv,parts:[["Từ vựng",(by.V||[0,0]).join("/")],["Ngữ pháp",(by.G||[0,0]).join("/")]]}}
function mkStop(){clearInterval(MKT.tick);MKT.tick=null;try{speechSynthesis.cancel()}catch(e){}}
function mkTime(){const s=Math.max(0,Math.round((MKT.end-Date.now())/1000));return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")}
function mkStartTimer(){mkStop();MKT.tick=setInterval(()=>{if(mode!=="mock"||MKT.done){mkStop();return}const el=document.getElementById("mktime");if(el)el.textContent=mkTime();if(Date.now()>=MKT.end){MKT.done=true;mkFinish();mkView()}},1000)}
function mkFinish(){mkStop();const T=mkTest(MKT.id),r=mkScore(T);S.mock=S.mock||{};const prev=S.mock[MKT.id];if(MKT.id!=="rand"&&(!prev||r.ok>prev.ok))S.mock[MKT.id]={ok:r.ok,n:r.n,big:r.big};save();try{addXP(Math.round(r.ok/2))}catch(e){};try{mark()}catch(e){}}
let mkVoices=null;function mkSay(lines){if(!canSpeak)return;try{speechSynthesis.cancel();if(!mkVoices){const v=speechSynthesis.getVoices().filter(x=>/^en/i.test(x.lang));mkVoices=[v.find(x=>/GB/i.test(x.lang))||v[0],v.find(x=>/US/i.test(x.lang)&&!/female|samantha|zira/i.test(x.name))||v[1]||v[0]]}
 lines.forEach(([sp,t])=>{const u=new SpeechSynthesisUtterance(t);u.lang="en-GB";const vv=mkVoices[sp==="M"?1:0];if(vv)u.voice=vv;u.rate=opt("slow")?0.7:0.9;u.pitch=sp==="M"?0.9:1.05;speechSynthesis.speak(u)})}catch(e){}}
function mkQ(it,i){const d=MKT.done,v=MKT.ans[it.k],ok=d&&mkCorrect(it);let h="";
 if(it.ctx)h+=`<div class="mkctx">${esc(it.ctx).replace(/\n/g,"<br>").replace(/\[(\d)\]/g,'<b class="mkbl">[$1]</b>')}</div>`;
 h+=`<div class="gtq mkqq${d?(ok?" mok":" mno"):""}"><p><b>${i+1}.</b> `;
 if(it.type==="p1"){h+=`<button class="btn mkplay" data-act="mkp1" data-k="${it.k}">🔊 Nghe 4 câu mô tả</button></p><div class="mkimg">${scSvg(it.img)}</div><div class="gto mkp1o">${it.o.map((o,j)=>`<button class="gtopt${d?(j===it.a?" ok":j===v?" no":""):(v===j?" sel":"")}" ${d?"disabled":""} data-act="mka" data-k="${it.k}" data-j="${j}"><b>${"ABCD"[j]}</b>${MKT.showTx||d?" "+esc(o):""}</button>`).join("")}</div>${d?`<div class="fb ${ok?"ok":"no"}">${ok?"<b>Đúng.</b> ":"<b>Chưa đúng.</b> "}${esc(it.ex)}</div>`:""}`}
 else if(it.type==="p2"){h+=`<button class="btn mkplay" data-act="mkp2" data-k="${it.k}">🔊 Nghe câu hỏi & 3 đáp án</button>${MKT.showTx||d?` <span class="mktx">${esc(it.q)}</span>`:""}</p><div class="gto">${it.o.map((o,j)=>`<button class="gtopt${d?(j===it.a?" ok":j===v?" no":""):(v===j?" sel":"")}" ${d?"disabled":""} data-act="mka" data-k="${it.k}" data-j="${j}"><b>${"ABC"[j]}</b>${MKT.showTx||d?" "+esc(o):""}</button>`).join("")}</div>`}
 else if(it.type==="gap"){h+=`${esc(it.q).replace("______",`<input class="mkin${d?(ok?" ok":" no"):""}" data-k="${it.k}" value="${esc(v||"")}" ${d?"disabled":""} autocomplete="off" spellcheck="false">`)}</p>${d&&!ok?`<div class="fb no"><b>Đáp án:</b> ${esc(it.acc[0])}</div>`:""}`}
 else{h+=`${esc(it.q).replace("___",'<span class="gtb">_____</span>')}</p><div class="gto">${it.o.map((o,j)=>`<button class="gtopt${d?(j===it.a?" ok":j===v?" no":""):(v===j?" sel":"")}" ${d?"disabled":""} data-act="mka" data-k="${it.k}" data-j="${j}">${esc(o)}</button>`).join("")}</div>${d&&it.ex?`<div class="fb ${ok?"ok":"no"}">${ok?"<b>Đúng.</b> ":"<b>Chưa đúng.</b> "}${esc(it.ex)}</div>`:""}`}
 return h+`</div>`}
function mkView(){openSheet();mode="mock";stopTimer();closeTip();const b=$("lbody");S.mock=S.mock||{};
 $("shd").style.background="var(--l-IELTS)";$("lcrumb").textContent="Kiểm tra tổng hợp";
 if(!MKT.id){mkStop();$("ltitle").textContent="Thi thử TOEIC & IELTS";$("peekm").innerHTML=`<span>Bấm giờ, chấm điểm, quy đổi band!</span>${mam("happy")}`;$("tabs").innerHTML="";
  $("lprog").innerHTML=`<span class="lst">${Object.keys(S.mock).length} đề đã làm</span>`;
  const card=(id,t,tag,desc,mins,n,col)=>{const s=S.mock[id];return `<button class="grc mkc" data-act="mkgo" data-id="${id}" style="--mc:${col}"><span class="grk" style="background:${col}">${tag}</span><b>${t}</b><small>${desc}</small><span class="grm">⏱ ${mins} phút · ${n} câu${s?` · Tốt nhất: <b class="ok">${s.big}</b>`:""}</span></button>`};
  b.innerHTML=`<div class="intro">${mam("calm")}<p>Làm đề như thi thật: có <b>đồng hồ đếm ngược</b>, nộp bài để xem <b>điểm TOEIC / band IELTS ước tính</b>, đáp án đúng, giải thích và lời thoại. Phần nghe dùng giọng đọc của máy, nên hãy bật loa hoặc đeo tai nghe.</p></div>
  <h3 class="sec">🏢 TOEIC Listening & Reading</h3><div class="grg">${MOCK_TOEIC.map(T=>card(T.id,T.t,"TOEIC","Part 2 nghe hỏi–đáp · Part 5 hoàn thành câu · Part 6 đoạn văn · Part 7 đọc hiểu email, thông báo, tin nhắn",T.min,(typeof P1SET!=="undefined"?6:0)+T.p2.length+T.p5.length+T.p6.reduce((s,p)=>s+p.q.length,0)+T.p7.reduce((s,p)=>s+p.q.length,0),"var(--blu)")).join("")}</div>
  ${typeof P1SET==="undefined"?"":`<div class="grg" style="margin-top:12px">${card("p1set","Luyện Part 1 · Nhìn tranh & nghe","PART 1","12 bức tranh văn phòng, quán cà phê, sân bay, thư viện… Nghe 4 câu mô tả và chọn câu đúng với tranh.",15,12,"var(--yel)")}</div>`}
  <h3 class="sec">🎓 IELTS Academic</h3><div class="grg">${MOCK_IELTS.map(T=>card(T.id,T.t,"IELTS",`Listening: ${T.L.title.split("–")[1].trim()} · Reading: ${T.R.title} (True/False/Not Given, trắc nghiệm, điền từ)`,T.min,T.L.q.length+T.R.q.length,"var(--pur)")).join("")}</div>
  <h3 class="sec">🎲 Đề tổng hợp</h3><div class="grg">${card("rand","Đề tổng hợp ngẫu nhiên","MỚI MỖI LẦN","40 câu trộn từ kho từ vựng và ngữ pháp A1–C1: nghĩa từ, điền từ vào câu, cấu trúc. Mỗi lần bấm là một đề khác.",25,40,"var(--grn)")}</div>`;return}
 const T=mkTest(MKT.id);if(!T){MKT.id=null;return mkView()}const sec=T.secs[MKT.sec],all=mkAll(T),na=all.filter(it=>MKT.ans[it.k]!=null&&MKT.ans[it.k]!=="").length;
 $("ltitle").textContent=T.t;$("peekm").innerHTML=MKT.done?`<span>Xem lại đáp án nhé!</span>${mam("happy")}`:`<span>Cố lên, bình tĩnh làm bài!</span>${mam("calm")}`;
 $("lprog").innerHTML=MKT.done?`<span class="lst">Đã nộp bài</span>`:`<span class="lst mktimer">⏱ <b id="mktime">${mkTime()}</b></span><span class="lst">${na}/${all.length} câu đã làm</span>`;
 $("tabs").innerHTML=`<button class="tab" data-act="mkback"><span class="n">${ic("list")}</span>Danh sách đề</button>`+T.secs.map((s,i)=>`<button class="tab${i===MKT.sec?" on":""}" data-act="mksec" data-i="${i}"><span class="n">${s.items.length}</span>${esc(s.n)}</button>`).join("");
 let h="";
 if(MKT.done){const r=mkScore(T);h+=`<div class="card res mkres">${mam(r.ok/r.n>=.7?"happy":"calm")}<div class="score">${r.big}</div><p><b>${r.ok}/${r.n} câu đúng</b> · ${r.lab}</p><div class="mkparts">${r.parts.map(p=>`<span><small>${p[0]}</small><b>${p[1]}</b></span>`).join("")}</div><div class="row"><button class="btn" data-act="mkback">← Danh sách đề</button><button class="btn pri" data-act="mkgo" data-id="${MKT.id}">Làm lại đề này</button></div><small class="mknote">Điểm quy đổi chỉ mang tính ước tính dựa trên tỉ lệ câu đúng, không thay thế bài thi chính thức.</small></div>`}
 if(sec.script){h+=`<div class="card gtcard mkcard"><h3>🎧 ${esc(sec.title)}</h3><p class="gtu">Bấm nghe đoạn hội thoại (có thể nghe lại), rồi trả lời 10 câu. Câu điền từ: tối đa hai từ và/hoặc một số.</p><div class="row" style="justify-content:flex-start"><button class="btn pri" data-act="mkplayL">▶ Nghe đoạn băng</button><button class="btn" data-act="mkstopL">■ Dừng</button>${MKT.done?"":`<button class="btn" data-act="mktx">${MKT.showTx?"Ẩn":"Hiện"} lời thoại</button>`}</div>${MKT.showTx||MKT.done?`<div class="mkscript">${sec.script.map(l=>`<p><b>${l[0]==="W"?"👩":"👨"}</b> ${esc(l[1])}</p>`).join("")}</div>`:""}</div>`}
 if(sec.paras)h+=`<div class="card gtcard mkcard mkpass"><h3>📖 ${esc(sec.title)}</h3>${sec.paras.map(p=>`<p><b class="mkpl">${p[0]}</b> ${esc(p[1])}</p>`).join("")}</div>`;
 if(sec.items[0]&&sec.items[0].type==="p1")h+=`<div class="intro">${mam("calm")}<p>Nhìn tranh, bấm 🔊 để nghe <b>4 câu mô tả (A, B, C, D)</b> rồi chọn câu đúng nhất với bức tranh. Mẹo: tranh không có người thường dùng bị động <i>has/have been + V3</i>; tranh có người thường dùng <i>is/are + V-ing</i>. Mới học có thể <button class="lnk" data-act="mktx">${MKT.showTx?"ẩn chữ":"hiện chữ"}</button>.</p></div>`;
 if(sec.items[0]&&sec.items[0].type==="p2")h+=`<div class="intro">${mam("calm")}<p>Bấm 🔊 để nghe một câu hỏi và 3 câu trả lời (A, B, C), rồi chọn câu trả lời phù hợp nhất. Như thi thật, chữ được ẩn đi. Bạn mới học có thể <button class="lnk" data-act="mktx">${MKT.showTx?"ẩn chữ":"hiện chữ"}</button>.</p></div>`;
 h+=`<div class="card gtcard mkcard">${sec.items.map((it,i)=>mkQ(it,i)).join("")}</div>`;
 h+=`<div class="row" style="margin-top:12px">${MKT.sec>0?`<button class="btn" data-act="mksec" data-i="${MKT.sec-1}">← Phần trước</button>`:""}${MKT.sec<T.secs.length-1?`<button class="btn pri" data-act="mksec" data-i="${MKT.sec+1}">Phần tiếp →</button>`:MKT.done?"":`<button class="btn pri" data-act="mksubmit">✅ Nộp bài</button>`}</div>`;
 b.innerHTML=h;if(!MKT.done&&!MKT.tick)mkStartTimer()}
function mkAct(a,t){
 if(a==="mock"){MKT.id=null;MKT.done=false;mkView();scrollTo(0,0);return}
 if(a==="mkback"){mkStop();MKT.id=null;mkView();scrollTo(0,0);return}
 if(a==="mkgo"){const id=t.dataset.id;if(id==="rand")mkRandom();MKT.id=id;MKT.sec=0;MKT.ans={};MKT.done=false;MKT.showTx=false;MKT.end=Date.now()+mkTest(id).min*60000;mkStop();mkView();scrollTo(0,0);return}
 if(a==="mksec"){mkSave();MKT.sec=+t.dataset.i;try{speechSynthesis.cancel()}catch(e){}mkView();scrollTo(0,0);return}
 if(a==="mka"){if(MKT.done)return;MKT.ans[t.dataset.k]=+t.dataset.j;try{sTap()}catch(e){}const y=scrollY;mkView();scrollTo(0,y);return}
 if(a==="mkp1"){const it=mkAll(mkTest(MKT.id)).find(x=>x.k===t.dataset.k);if(it)mkSay(it.o.map((o,j)=>["M","ABCD"[j]+". "+o]));return}
 if(a==="mkp2"){const T=mkTest(MKT.id),it=mkAll(T).find(x=>x.k===t.dataset.k);if(it)mkSay([["W",it.q],["M","A. "+it.o[0]],["M","B. "+it.o[1]],["M","C. "+it.o[2]]]);return}
 if(a==="mkplayL"){const s=mkTest(MKT.id).secs[MKT.sec];if(s.script)mkSay(s.script);return}
 if(a==="mkstopL"){try{speechSynthesis.cancel()}catch(e){}return}
 if(a==="mktx"){mkSave();MKT.showTx=!MKT.showTx;const y=scrollY;mkView();scrollTo(0,y);return}
 if(a==="mksubmit"){mkSave();const T=mkTest(MKT.id),left=mkAll(T).filter(it=>MKT.ans[it.k]==null||MKT.ans[it.k]==="").length;if(left&&!confirmLeft(left))return;MKT.done=true;MKT.sec=0;mkFinish();mkView();scrollTo(0,0);return}}
function mkSave(){document.querySelectorAll(".mkin").forEach(el=>{MKT.ans[el.dataset.k]=el.value})}
function confirmLeft(n){const k="mkc"+MKT.id;if(MKT[k])return true;MKT[k]=1;toast(`Còn ${n} câu chưa làm. Bấm Nộp bài lần nữa để nộp.`,innerWidth/2,innerHeight-120);return false}
document.addEventListener("input",ev=>{if(ev.target.classList&&ev.target.classList.contains("mkin"))MKT.ans[ev.target.dataset.k]=ev.target.value});
