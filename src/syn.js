/* ---------- 60-topic curriculum + Instant Lesson Synthesizer ---------- */
const CMIN={full:{A0:40,A1:45,A2:50,B1:55,B2:60,C1:60},syn:{A0:20,A1:20,A2:25,B1:25,B2:30,C1:30}};
let CURC=null;
function CUR(){if(CURC)return CURC;const o=k=>KLV.indexOf(k),A=[];
 TOPICS.forEach(T=>A.push({id:T.id,lv:T.lv,t:T.t,vi:T.vi,cat:FULLCAT[T.id]||"daily",full:true,min:CMIN.full[T.lv]}));
 STOP.forEach(s=>A.push({id:s.id,lv:s.lv,t:s.t,vi:s.vi,cat:s.cat,full:false,min:CMIN.syn[s.lv],s}));
 PACKS.forEach(k=>A.push({id:k.id,lv:k.level,t:k.title,vi:k.title_vi,cat:k.category,full:false,pack:k,min:k.est_minutes}));
 return CURC=A.sort((a,b)=>o(a.lv)-o(b.lv)||(b.full-a.full))}
const curT=id=>CUR().find(x=>x.id===id);
const hsh=s=>{let h=7;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))>>>0;return h};
const pickBy=(arr,score,n,seed)=>arr.map((x,i)=>({x,s:score(x)+((hsh(seed+(x.id||i))%1000)/1e4)})).sort((a,b)=>b.s-a.s).slice(0,n).map(y=>y.x);
/* synthesize knowledge items for every seed topic; called from KB() */
function packAll(R){PACKS.forEach(k=>{const tid=k.id,lv=k.level,src=k.title;
 k.vocabulary.forEach((x,n)=>R.v.push({id:`${tid}:v:${n}`,lv,src,tid,syn:1,w:x.word,pos:x.pos,ipa:x.ipa,vi:x.vi,col:x.collocations,ex:x.example,exv:x.example_vi}));
 k.patterns.forEach((x,n)=>R.p.push({id:`${tid}:p:${n}`,lv,src,tid,syn:1,f:x.frame,tone:x.tone,vi:x.vi,dl:x.dialogues,ck:x.key_chunk,ipa:x.ipa}));
 k.idioms.forEach((x,n)=>R.i.push({id:`${tid}:i:${n}`,lv,src,tid,syn:1,e:x.expression,type:x.type,ipa:x.ipa,lit:x.literal_vi,fig:x.figurative_vi,reg:x.register,ex:x.example}));
 k.grammar.forEach((x,n)=>R.g.push({id:`${tid}:g:${n}`,lv,src,tid,syn:1,n:x.name,tag:x.tag,ki:x.key,f:x.formula,use:x.usage,dont:x.dont,q:x.check}))})}
function famOf(s){return String(s||"").split(", ").filter(Boolean).map(p=>{const i=p.lastIndexOf(":");return[p.slice(0,i),p.slice(i+1)]})}
function vxAll(R){Object.entries(VX2).forEach(([tid,V])=>{const lv=(TOPICS.find(t=>t.id===tid)||STOP.find(s=>s.id===tid)||{}).lv,src=(TOPICS.find(t=>t.id===tid)||STOP.find(s=>s.id===tid)||{}).t;
 R.v.forEach(x=>{if(x.tid===tid&&V.f[x.w])x.fam=famOf(V.f[x.w])});
 V.w.forEach((row,k)=>{const f=row.split("|");R.v.push({id:`${tid}:v:x${k}`,lv,src,tid,syn:1,w:f[0],pos:f[1],ipa:f[2],vi:f[3],fam:famOf(f[4]),col:f[5].split(";"),ex:f[6]})})});R.v.forEach(x=>{if(x.tid&&VX2[x.tid]&&(!x.fam||x.fam.length<2)&&FAMFIX[x.w])x.fam=famOf(FAMFIX[x.w])})}
let BKT="all";
const BKTOP=()=>[...new Set(VBANK.map(x=>x.topic))];
function bankGrid(){const q=KQ.trim(),items=KB().v.filter(x=>String(x.id).startsWith("bank:")&&(TF==="all"||x.lv===TF)&&kmatch("v",x,q));
 $("kcat").hidden=false;$("kcat").innerHTML=[["all","Tất cả"],...BKTOP().map(t=>[t,t+" · "+VBANK.find(x=>x.topic===t).topic_vi])].map(c=>`<button class="kct${BKT===c[0]?" on":""}" data-act="bkt" data-t="${esc(c[0])}">${esc(c[1])}<small>${c[0]==="all"?items.length:items.filter(x=>x.src==="Chuyên đề · "+c[0]).length}</small></button>`).join("");
 const list=items.filter(x=>BKT==="all"||x.src==="Chuyên đề · "+BKT);let h=`<div class="ugnote">${ic("bolt")}<span><b>Từ vựng chuyên đề</b>: ${VBANK.length} từ theo danh sách Oxford 3000/5000, chia theo 22 chủ đề: Kinh doanh, Khoa học & AI, Công nghệ, Luật & Chính trị, Tâm lý học, Y tế, Giáo dục, Du lịch, Xã hội & Văn hóa, Nghệ thuật, Nhà ở & Đô thị, Thể thao, Ẩm thực, Môi trường, Truyền thông, Công việc, Viết học thuật, Thành ngữ… từ A1 đến C1. Bấm <b>Luyện mục này</b> trên từng thẻ để làm mini-quiz, bấm ngôi sao để lưu vào sổ từ.</span></div>`;
 if(!list.length)h+=`<div class="kempty">${mam("calm")}<p>Không có từ nào khớp bộ lọc.</p></div>`;
 BKTOP().filter(t=>BKT==="all"||BKT===t).forEach(t=>{const L2=list.filter(x=>x.src==="Chuyên đề · "+t);if(!L2.length)return;h+=`<div class="klv"><b>${esc(t)}</b><small>${esc(VBANK.find(x=>x.topic===t).topic_vi)} · ${L2.length} từ</small></div>`+L2.map((x,i)=>cardV(x,i)).join("")});
 $("tgrid").className="kgrid k-v";$("tgrid").innerHTML=h}
function synAll(R){
 packAll(R);b3All(R);try{gxAll(R)}catch(e){console.error(e)}try{ix2All(R)}catch(e){console.error(e)}try{advEnrich(R)}catch(e){console.error(e)}try{texAll(R)}catch(e){console.error(e)}try{a0AdjAll(R)}catch(e){console.error(e)}try{rfillAll(R)}catch(e){console.error(e)}VBANK.forEach((x,n)=>R.v.push({id:"bank:"+x.id,lv:x.level,src:"Chuyên đề · "+x.topic,w:x.word,pos:x.pos,ipa:x.ipa,vi:x.vi,fam:x.word_family.map(f=>[f.word,f.pos]),col:x.collocations,ex:x.example}));const pool={};["p","i","g"].forEach(c=>pool[c]=R[c].filter(x=>!x.dup));
 STOP.forEach(s=>{const tid=s.id,lv=s.lv,src=s.t,words=new Set();
  s.w.forEach((row,k)=>{const f=row.split("|");words.add(f[0].toLowerCase());R.v.push({id:`${tid}:v:${k}`,lv,src,tid,syn:1,w:f[0],pos:f[1],ipa:f[2],vi:f[3],col:f[4]?f[4].split(";"):[],ex:f[5]})});
  const P=s.p;R.p.push({id:`${tid}:p:0`,lv,src,tid,syn:1,f:P[0],tone:P[1],vi:P[2],dl:P[3],ck:P[4],ipa:P[5]});
  const ov=t=>{const h=kfold(t);let n=0;words.forEach(w=>{if(h.includes(kfold(w)))n++});return n};
  const copy=(c,x,k)=>Object.assign({},x,{id:`${tid}:${c}:x${k}`,tid,dup:1,syn:1,from:x.src});
  const same=c=>pool[c].filter(x=>x.lv===lv);
  pickBy(same("p"),x=>ov(x.dl.flat().join(" ")+" "+x.f),2,tid+"p").forEach((x,k)=>R.p.push(copy("p",x,k)));
  const ip=same("i"),pv=ip.filter(x=>x.type==="Phrasal verb"),id2=ip.filter(x=>x.type!=="Phrasal verb");
  [...pickBy(id2,x=>ov(x.ex+" "+x.fig+" "+x.e),2,tid+"i"),...pickBy(pv,x=>ov(x.ex+" "+x.e),2,tid+"v")].forEach((x,k)=>R.i.push(copy("i",x,k)));
  const gp=same("g"),gk=(s.gk||[]).map(kfold),used=new Set(),gs=[];
  gk.forEach(k=>{const m=gp.find(x=>!used.has(x.id)&&kfold(x.n+" "+x.tag).includes(k));if(m){used.add(m.id);gs.push(m)}});
  pickBy(gp.filter(x=>!used.has(x.id)),()=>0,2-gs.length,tid+"g").forEach(x=>gs.push(x));
  gs.slice(0,2).forEach((x,k)=>R.g.push(copy("g",x,k)))});vxAll(R)}
/* ---------- library grid: level tabs + category chips + live search + load more ---------- */
let TCAT="all",TPG=12;
const catOf=id=>CATS.find(c=>c[0]===id)||CATS[0];
const catB=id=>{const c=catOf(id);return `<span class="ctag c-${c[0]}">${c[1]}</span>`};
function curStat(x){if(x.full){const p=topicPct(x.id),q=S.tq[x.id]||0;return{p,done:q>=70||p>=100,q}}
 const y=(S.sy||{})[x.id]||{t:[],q:0},p=Math.round(Math.min(y.t.length,SYT.length)/SYT.length*100);return{p,done:(y.q||0)>=70,q:y.q||0}}
function curHay(x){if(x.pack){const k=x.pack;return [x.t,x.vi,catOf(x.cat)[1],catOf(x.cat)[2],k.vocabulary.map(v=>v.word+" "+v.vi+" "+v.collocations.join(" ")).join(" "),k.patterns.map(p=>p.frame+" "+p.vi).join(" "),k.idioms.map(i=>i.expression+" "+i.figurative_vi).join(" "),k.grammar.map(g=>g.name+" "+g.tag).join(" ")].join(" ")}if(x.full){const T=TOPICS.find(t=>t.id===x.id);return [x.t,x.vi,catOf(x.cat)[1],catOf(x.cat)[2],T.d,T.w.map(w=>w[0]+" "+w[2]).join(" "),Object.values((KH[x.id]||{vx:{}}).vx).map(v=>v[1].join(" ")).join(" "),(KH[x.id]?KH[x.id].gr.map(g=>g.n+" "+g.tag).join(" "):"")].join(" ")}
 return [x.t,x.vi,catOf(x.cat)[1],catOf(x.cat)[2],x.s.w.map(r=>{const f=r.split("|");return f[0]+" "+f[3]+" "+f[4]}).join(" "),x.s.p[0],x.s.p[2],kbList("g",x.id).map(g=>g.n+" "+g.tag).join(" "),kbList("i",x.id).map(i=>i.e).join(" ")].join(" ")}
const curOk=(x,q)=>!q||kfold(q).split(/\s+/).filter(Boolean).every(t=>kfold(curHay(x)).includes(t));
function curCard(x,i){const st=curStat(x);
 return `<button class="tcard cc" data-act="${x.full?"topic":"stopic"}" data-id="${x.id}" style="animation-delay:${Math.min(i%12,11)*.03}s"><div class="tt">${lvBadge(x.lv)}${catB(x.cat)}<span class="cbad${st.done?" ok":st.p?" go":""}">${st.done?ic("check")+"Hoàn thành":st.p?st.p+"%":"Mới"}</span></div>
 <h3>${esc(x.t)}</h3><div class="vi2">${esc(x.vi)}</div>
 <div class="cmeta"><span>${ic("clock")}~${x.min} phút</span><span class="ckind${x.full?" f":x.pack?" pk":""}">${x.full?"Bài đầy đủ 4 kỹ năng":x.pack?"Gói 4-in-1 mới":"Bài học nhanh"}</span></div>
 <div class="pbar"><i style="width:${st.done?100:st.p}%"></i></div></button>`}
function curGrid(){const q=KQ.trim(),base=CUR().filter(x=>(TF==="all"||x.lv===TF)&&curOk(x,q)),list=base.filter(x=>TCAT==="all"||x.cat===TCAT);
 $("tcats").innerHTML=[["all","Tất cả",""],...CATS].map(c=>{const n=c[0]==="all"?base.length:base.filter(x=>x.cat===c[0]).length;return n||c[0]==="all"||TCAT===c[0]?`<button class="cchip${TCAT===c[0]?" on":""}${c[0]!=="all"?" c-"+c[0]:""}" data-act="tcat" data-v="${c[0]}">${c[1]}<small>${n}</small></button>`:""}).join("");
 const done=list.filter(x=>curStat(x).done).length,sh=list.slice(0,TPG);
 $("tgrid").className="tgrid";
 $("tgrid").innerHTML=list.length?`<div class="cinfo">Đang hiển thị <b>${sh.length}</b>/${list.length} chủ đề${TF!=="all"?" cấp "+TF:""}${TCAT!=="all"?" · "+catOf(TCAT)[1]:""} · đã hoàn thành ${done}</div>`+sh.map(curCard).join("")+(list.length>TPG?`<div class="cmore"><button class="btn pri" data-act="tmore">Xem thêm ${Math.min(12,list.length-TPG)} chủ đề</button></div>`:"")
  :`<div class="kempty">${mam("calm")}<p>Không có chủ đề nào khớp${q?` với “<b>${esc(q)}</b>”`:""}. ${TCAT!=="all"?`<button class="lnk" data-act="tcat" data-v="all">Bỏ lọc danh mục</button>`:""} Hoặc thử tab Kiến thức A0–C1.</p></div>`}
/* ---------- synthesized topic view ---------- */
const SYT=[["vocab","Từ vựng & Collocations","book"],["pattern","Mẫu câu","quiz"],["idiom","Idioms & Phrasal Verbs","heart"],["gram","Cấu trúc","gram"],["quiz","Quiz 5 câu","star"]];
const SYC={vocab:"pnk",pattern:"grn",idiom:"yel",gram:"blu",quiz:"pur"};
let SY={id:null,tab:"vocab"};
function packQuiz(k){const L2=k.exercises.map((e,n)=>{if(e.type==="order")return Object.assign(qOrder(e.sentence,e.vi),{d:3,tag:"Sắp xếp câu"});const right=e.options[e.answer];return kmq(n<2?"Từ vựng":"Vận dụng",e.q,right,e.options.filter((_,i)=>i!==e.answer),esc(e.explain),[e.q.replace(/_{3,}/,right)],"Xem lại các tab kiến thức của chủ đề.",n<2?1:2)});return mkZ(L2)}
function synQuiz(id){const pk=PACKS.find(k=>k.id===id);if(pk)return packQuiz(pk);const R={};["v","p","i","g"].forEach(c=>R[c]=kbList(c,id));const V=shuf(R.v),L2=[],allV=KB().v.filter(y=>!y.dup);
 const x=V[0],sameV=shuf(R.v.filter(y=>y!==x)).concat(shuf(allV.filter(y=>y.pos===x.pos&&y.lv===x.lv)));
 L2.push(kmq("Từ vựng",`“${x.w}” nghĩa là gì?`,x.vi,sameV.map(y=>y.vi),`<b>${esc(x.w)}</b> <span class="ipa">${esc(x.ipa)}</span>: ${esc(x.vi)}. Ví dụ: <i>${esc(x.ex)}</i>`,[x.w],`Câu ví dụ: ${x.ex}`,1));
 const y=V[1],em=y.ex.match(new RegExp("\\b"+ksc(y.w.split(" ")[0])+"\\w*","i"));
 if(em)L2.push(kmq("Điền từ",y.ex.replace(em[0],"_____"),y.w,shuf(R.v.filter(z=>z!==y&&z.pos===y.pos)).concat(shuf(R.v.filter(z=>z!==y))).map(z=>z.w),`<b>${esc(y.w)}</b> <span class="ipa">${esc(y.ipa)}</span>: ${esc(y.vi)}.`,[y.ex],`Từ cần điền nghĩa là “${y.vi}”.`,2,"Từ trong câu có thể đã được chia dạng"));
 else L2.push(kmq("Phiên âm",`Chọn phiên âm đúng của “${y.w}”`,y.ipa,shuf(R.v.filter(z=>z!==y)).map(z=>z.ipa),`<b>${esc(y.w)}</b> đọc là <span class="ipa">${esc(y.ipa)}</span>.`,[y.w],"Dấu ˈ đứng trước âm tiết được nhấn.",1));
 const P=R.p[0],line=P.dl.map(d=>d[1]).find(l=>P.ck&&!P.ck.includes("…")&&l.toLowerCase().includes(P.ck.toLowerCase()));
 if(line){const re=new RegExp(ksc(P.ck),"i"),others=KB().p.filter(z=>z.ck&&!z.ck.includes("…")&&z.ck!==P.ck&&z.lv===P.lv);L2.push(kmq("Mẫu câu",line.replace(re,"_____"),P.ck,shuf(others).map(z=>z.ck),`Mẫu câu <b>${esc(P.f.replace(/[{}]/g,""))}</b>: ${esc(P.vi)}.`,[line],P.vi,2))}
 else L2.push(Object.assign(qOrder(P.dl[0][1],"Câu trả lời dùng mẫu: "+P.f.replace(/[{}]/g,"")),{d:3,tag:"Mẫu câu"}));
 const I=shuf(R.i)[0];L2.push(kmq(I.type==="Phrasal verb"?"Phrasal verb":"Thành ngữ",`“${I.e}” thực sự nghĩa là gì?`,I.fig,[I.lit,...shuf(KB().i.filter(z=>z.e!==I.e)).map(z=>z.fig)],`<b>${esc(I.e)}</b> <span class="ipa">${esc(I.ipa)}</span>. Nghĩa đen: ${esc(I.lit)}. Nghĩa bóng: <b>${esc(I.fig)}</b>. Ví dụ: <i>${esc(I.ex)}</i>`,[I.e,I.ex],"Đừng dịch từng chữ.",2));
 const G=shuf(R.g)[0],gq=G.q[hsh(Date.now())%G.q.length];L2.push(kmq(G.n.length>26?"Ngữ pháp":G.n,gq[0],gq[1][gq[2]],gq[1].filter((_,k)=>k!==gq[2]),`${esc(gq[3])} <b>${esc(G.n)}</b>: ${esc(G.use)}`,[gq[0].replace("___",gq[1][gq[2]])],G.f.map(p=>p[0]).join(" "),3));
 L2.forEach(it=>{it.h=it.h||"Xem lại các tab kiến thức của chủ đề."});return mkZ(L2)}
function synView(){openSheet();mode="syn";stopTimer();closeTip();
 const x=curT(SY.id),b=$("lbody");S.sy=S.sy||{};const y=S.sy[x.id]=S.sy[x.id]||{t:[],q:0};
 if(!y.t.includes(SY.tab)){y.t.push(SY.tab);save();mark();setTimeout(()=>{addXP(2);sideNav()},30)}
 $("shd").style.background=`var(--${SYC[SY.tab]})`;
 $("lcrumb").textContent=`Chủ đề · ${x.lv} · ${catOf(x.cat)[1]} · ~${x.min} phút`;$("ltitle").textContent=x.t;
 $("peekm").innerHTML=`<span>${esc(x.vi)}</span>${mam("happy")}`;
 const pc=curStat(x).p;$("lprog").innerHTML=`<div class="lbar"><i style="width:${pc}%"></i><span class="lmam" style="left:${pc}%">${mam("calm")}</span></div><span class="lst">${Math.min(y.t.length,SYT.length)}/${SYT.length} phần${y.q?" · Quiz "+y.q+"%":""}</span><span class="lxp">${ic("bolt","f")}${xpToday()} XP</span>`;
 $("tabs").innerHTML=SYT.map(t=>`<button class="tab${SY.tab===t[0]?" on":""}${y.t.includes(t[0])?" dn":""}" data-act="sytab" data-t="${t[0]}"><span class="n">${ic(t[2])}</span>${t[0]==="quiz"&&x.pack?"5 bài tập":t[1]}</button>`).join("");
 const nx=(t,l)=>`<div class="row"><button class="btn pri" data-act="sytab" data-t="${t}">Tiếp: ${l} →</button></div>`;
 const note=x.pack?`<div class="synb">${ic("bolt")}<span><b>Gói 4-in-1</b>: 8 từ vựng, 4 mẫu câu, 4 idioms & phrasal verbs, 2 cấu trúc ngữ pháp và 5 bài tập, đều có IPA và nút <b>Luyện mục này</b>.</span></div>`:`<div class="synb">${ic("bolt")}<span><b>Bài học nhanh</b> được ghép tự động từ ${x.s?x.s.w.length:8} từ khóa của chủ đề và kho mẫu câu, thành ngữ, cấu trúc cấp ${x.lv}. Mọi mục đều có IPA và nút <b>Luyện mục này</b>.</span></div>`;
 let h="";
 if(SY.tab==="vocab")h=note+`<div class="kgrid k-v">${kbList("v",x.id).map((v,i)=>cardV(v,i)).join("")}</div>${nx("pattern","Mẫu câu")}`;
 else if(SY.tab==="pattern")h=`<div class="intro">${mam("calm")}<p>${x.pack?"4 mẫu câu dành riêng cho chủ đề “"+esc(x.vi)+"”, mỗi mẫu có 2 hội thoại.":"Mẫu câu đầu tiên dành riêng cho chủ đề “"+esc(x.vi)+"”; hai mẫu sau lấy từ kho cấp "+x.lv+"."} Chữ tô màu là phần bạn thay bằng từ của mình.</p></div><div class="kgrid k-p">${kbList("p",x.id).map(cardP).join("")}</div>${nx("idiom","Idioms & Phrasal Verbs")}`;
 else if(SY.tab==="idiom")h=`<div class="intro">${mam("happy")}<p>So sánh <b>nghĩa đen</b> với <b>nghĩa bóng</b>. Thêm 1–2 cụm này khi nói để tăng điểm từ vựng.</p></div><div class="kgrid k-i">${kbList("i",x.id).map(cardI).join("")}</div>${nx("gram","Cấu trúc")}`;
 else if(SY.tab==="gram")h=roleLegend()+`<div class="kgrid k-g">${kbList("g",x.id).map(cardG).join("")}</div>${nx("quiz","Quiz 5 câu")}`;
 else{h=`<div class="intro">${mam("happy")}<p>${x.pack?"5 bài tập của gói: từ vựng, phrasal verb, ngữ pháp và sắp xếp câu. Đúng từ 4/5 câu là hoàn thành chủ đề.":"5 câu trộn đủ 4 phần: từ vựng, điền từ, mẫu câu, idiom/phrasal verb và cấu trúc. Đúng từ 4/5 câu là hoàn thành chủ đề. Mỗi lần làm lại, câu hỏi được trộn mới."}</p></div><div id="yquiz"></div>`}
 b.innerHTML=h;
 if(SY.tab==="quiz"){if(!Z.y||Z.y.sid!==x.id){Z.y=synQuiz(x.id);Z.y.sid=x.id}draw("y")}}
/* top up roadmap lessons to 20 words using library topics on the same theme */
const UNITMAP={A0:[["classroom","greet"],["greet","days"],["clothes","home"],["classroom"]],A1:[["greet"],["family"],["routine"],["food","shopping"],["days","weather"],["home"]],A2:[["pastholiday"],["plans","hobbies"],["town","citylife"],["health"],["chores","hobbies"],["travel","transport"]],
 B1:[["volunteer","pastholiday"],["interview","office"],["green","citylife","tourism"],["news"],["eshop","shopping"],["apps","social"]],B2:[["fastfashion","remote"],["urban","citylife"],["science","leader"],["globalculture","arts"],["ads","news"],["mental","health"]],
 C1:[["bioethics","climate"],["higheredu","language"],["econ","csr"],["publichealth","ageing"],["climate","space"],["ai","privacy"]],IELTS:[["learning","higheredu"],["climate","green"],["ai","privacy"],["publichealth","health"],["econ","remote"],["urban","ageing"]]};
function fillUnits(){const R=KB();L.forEach(lv=>{const M=UNITMAP[lv.id];if(!M)return;lv.units.forEach((un,ui)=>{if(un._f)return;un._f=un.w.length;const have=new Set(un.w.map(w=>w[0].toLowerCase()));
 (M[ui]||[]).forEach(tid=>R.v.filter(x=>x.tid===tid&&!x.dup).forEach(x=>{if(un.w.length>=20||have.has(x.w.toLowerCase())||!x.ipa||!x.ex)return;have.add(x.w.toLowerCase());un.w.push([x.w,x.ipa,x.vi,x.ex])}))})})}
