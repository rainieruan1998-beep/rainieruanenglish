/* ---------- knowledge hub (4-in-1) ---------- */
const KLV=["A0","A1","A2","B1","B2","C1"];
const KCATS=[["v","Từ vựng & Collocations","book"],["p","Mẫu câu","quiz"],["i","Idioms & Phrasal Verbs","heart"],["g","Cấu trúc","gram"]];
const ROLE={S:["Chủ ngữ","S"],V:["Động từ","V"],AUX:["Trợ động từ","AUX"],O:["Tân ngữ / bổ ngữ","O"],C:["Từ nối / dấu hiệu","C"]};
const TONEV={Casual:"Thân mật",Formal:"Trang trọng",Academic:"Học thuật",Neutral:"Trung tính"};
let KBC=null;
function KB(){if(KBC)return KBC;const R={v:[],p:[],i:[],g:[]},seenI=new Set(),seenV=new Set();
 const addI=x=>{const k=x.e.toLowerCase();if(seenI.has(k))return;seenI.add(k);R.i.push(x)};
 KLV.forEach(lv=>{const D=KL[lv];if(!D)return;const src=D.band;
  D.v.forEach((x,n)=>{seenV.add(lv+x[0]);R.v.push({id:`${lv}:v:${n}`,lv,src,w:x[0],pos:x[1],ipa:x[2],vi:x[3],col:x[4],ex:x[5],exv:x[6]})});
  D.p.forEach((x,n)=>R.p.push({id:`${lv}:p:${n}`,lv,src,f:x[0],tone:x[1],vi:x[2],dl:x[3],ck:x[4],ipa:x[5]}));
  D.i.forEach((x,n)=>addI({id:`${lv}:i:${n}`,lv,src,e:x[0],type:x[1],ipa:x[2],lit:x[3],fig:x[4],reg:x[5],ex:x[6]}));
  D.g.forEach((x,n)=>R.g.push(Object.assign({id:`${lv}:g:${n}`,lv,src},x)))});
 TOPICS.forEach(T=>{const K=KH[T.id];if(!K)return;const src=T.t,tid=T.id,lv=T.lv;
  T.w.forEach(w=>{const vx=K.vx[w[0]]||["",[]];R.v.push({id:`${tid}:v:${w[0]}`,lv,src,tid,w:w[0],pos:vx[0],ipa:w[1],vi:w[2],col:vx[1],ex:w[3]})});
  K.pt.forEach((x,n)=>{const c=KPIPA[x[0]]||["",""];R.p.push({id:`${tid}:p:${n}`,lv,src,tid,f:x[0],tone:x[1],vi:x[2],dl:x[3],ck:c[0],ipa:c[1]})});
  K.ip.forEach((x,n)=>{const it={id:`${tid}:i:${n}`,lv,src,tid,e:x[0],type:x[1],ipa:KIPA[x[0]]||"",lit:x[2],fig:x[3],reg:x[4],ex:x[5]};if(seenI.has(x[0].toLowerCase())){R.i.push(Object.assign(it,{dup:1}))}else addI(it)});
  K.gr.forEach((x,n)=>{const c=KGIPA[x.n];R.g.push(Object.assign({id:`${tid}:g:${n}`,lv,src,tid,ki:c||null},x))})});
 const o=k=>KLV.indexOf(k);Object.keys(R).forEach(c=>R[c].forEach((x,n)=>x.n=n));
 Object.keys(R).forEach(c=>R[c].sort((a,b)=>o(a.lv)-o(b.lv)));Object.keys(R).forEach(c=>R[c].forEach((x,n)=>x.n=n));
 return KBC=R}
const kbList=(c,tid)=>KB()[c].filter(x=>tid?x.tid===tid:!x.dup);
/* --- card renderers --- */
const posB=p=>p?`<span class="pos pos-${p}">${p}</span>`:"";
const toneB=t=>`<span class="tone t-${t}">${t}<small>${TONEV[t]||""}</small></span>`;
const slotT=f=>esc(f).replace(/\{([^}]+)\}/g,'<span class="vslot">$1</span>');
const kpBadge=id=>{const s=(S.kp||{})[id];return s!=null?`<span class="kpd${s>=70?" ok":""}">${s>=70?ic("check"):""}${s}%</span>`:""};
const prBtn=(c,x)=>`<button class="kpb" data-act="kprac" data-c="${c}" data-n="${x.n}">${ic("bolt")}Luyện mục này</button>${kpBadge(x.id)}`;
const lvT=x=>`${lvBadge(x.lv)}<small class="ksrc">${esc(x.src)}</small>`;
function cardV(x,i,xt){return `<div class="kc kv" style="animation-delay:${Math.min(i||0,12)*.02}s"><div class="kch">${lvT(x)}${starBtn(x.w)}</div>
 <div class="kw"><b>${esc(x.w)}</b>${posB(x.pos)}</div><div class="kip"><span class="ipa">${esc(x.ipa)}</span>${sayBtns(x.w)}</div><div class="kvi">${esc(x.vi)}</div>
 ${x.col&&x.col.length?`<div class="colls"><small>Collocations</small>${x.col.map(c=>`<button class="coll" data-act="say" data-s="${esc(c.replace(/\b(sb|sth)\b/g,"").replace(/\+ ?V-ing|\+ ?V/,""))}">${esc(c)}</button>`).join("")}</div>`:""}
 <div class="kex"><button class="say" data-act="say" data-s="${esc(x.ex)}" aria-label="Nghe câu">${SPK}</button><div><i>${esc(x.ex)}</i>${x.exv?`<small>${esc(x.exv)}</small>`:""}</div></div>
 <div class="kft">${prBtn("v",x)}${xt||""}</div></div>`}
function cardP(x,i){return `<div class="kc kp" style="animation-delay:${Math.min(i||0,12)*.02}s"><div class="kch">${lvT(x)}${toneB(x.tone)}</div>
 <div class="kfr">${slotT(x.f)}</div>${x.ck?`<div class="kip"><b class="kck">${esc(x.ck)}</b><span class="ipa">${esc(x.ipa)}</span>${sayBtns(x.ck.replace(/…/g,""))}</div>`:""}<div class="kvi">${esc(x.vi)}</div>
 <div class="dlgs">${x.dl.map((d,j)=>`<div class="dlg"><small>Hội thoại ${j+1}</small>${d.map((l,k)=>`<div class="dl2"><span class="who w${k}">${"AB"[k]}</span><span>${esc(l)}</span><button class="say" data-act="say" data-s="${esc(l)}" aria-label="Nghe">${SPK}</button></div>`).join("")}</div>`).join("")}</div>
 <div class="kft">${prBtn("p",x)}</div></div>`}
function cardI(x,i){return `<div class="kc ki" style="animation-delay:${Math.min(i||0,12)*.02}s"><div class="kch">${lvT(x)}<span class="ity${x.type==="Phrasal verb"?" pv":""}">${esc(x.type)}</span><span class="reg r-${x.reg}">${x.reg}</span></div>
 <div class="kw"><b>${esc(x.e)}</b>${starBtn(x.e)}</div><div class="kip"><span class="ipa">${esc(x.ipa)}</span>${sayBtns(x.e)}</div>
 <div class="lf"><div class="lit"><small>Nghĩa đen</small>${esc(x.lit)}</div><div class="fig"><small>Nghĩa bóng</small><b>${esc(x.fig)}</b></div></div>
 <div class="kex"><button class="say" data-act="say" data-s="${esc(x.ex)}" aria-label="Nghe câu">${SPK}</button><div><i>${esc(x.ex)}</i></div></div>
 <div class="kft">${prBtn("i",x)}</div></div>`}
const GCK={};
const fml=f=>`<div class="fml">${f.map(p=>`<span class="fp r${p[1]}" title="${ROLE[p[1]]?ROLE[p[1]][0]:""}">${esc(p[0])}</span>`).join("")}</div>`;
const roleLegend=()=>`<div class="rleg">${Object.keys(ROLE).map(r=>`<span><i class="r${r}"></i>${r} · ${ROLE[r][0]}</span>`).join("")}</div>`;
function cardG(x,i){const done=x.q.every((_,qi)=>GCK[x.id+"-"+qi]!=null);
 return `<div class="kc kg" data-gid="${x.id}" style="animation-delay:${Math.min(i||0,12)*.02}s"><div class="kch">${lvT(x)}<span class="gtag">${esc(x.tag.split(" ").slice(0,3).join(" · "))}</span></div>
 <h3 class="gn">${esc(x.n)}</h3>${x.ki?`<div class="kip"><b class="kck">${esc(x.ki[0])}</b><span class="ipa">${esc(x.ki[1])}</span>${sayBtns(x.ki[0].replace(/[…|]/g," ").replace(/\s*\/\s*/g,", "))}</div>`:""}${fml(x.f)}
 <p class="guse">${esc(x.use)}</p>
 <div class="dsay">${x.dont.map(d=>`<div class="ds"><div class="dn"><small>Đừng nói</small><s>${esc(d[0])}</s></div><div class="sy"><small>Hãy nói</small><b>${esc(d[1])}</b><button class="say" data-act="say" data-s="${esc(d[1].replace(/\s*\(.*?\)/g,""))}" aria-label="Nghe">${SPK}</button></div></div>`).join("")}</div>
 <div class="gck"><small>Kiểm tra nhanh · 2 câu</small>${x.q.map((q,qi)=>{const g=GCK[x.id+"-"+qi];return `<div class="gq"><p>${qi+1}. ${esc(q[0])}</p><div class="go2">${q[1].map((o,oi)=>`<button class="gopt${g!=null&&oi===q[2]?" right":""}${g===oi&&oi!==q[2]?" wrong":""}" ${g!=null?"disabled":""} data-act="gck" data-c="${x.n}" data-q="${qi}" data-o="${oi}">${esc(o)}</button>`).join("")}</div>${g!=null?`<div class="gex ${g===q[2]?"g":"r"}">${g===q[2]?"Đúng!":"Chưa đúng."} ${esc(q[3])}</div>`:""}</div>`}).join("")}${done?`<button class="lnk" data-act="gckr" data-c="${x.n}">Làm lại 2 câu</button>`:""}</div>
 <div class="kft">${prBtn("g",x)}</div></div>`}
const CARD={v:cardV,p:cardP,i:cardI,g:cardG};
/* --- search --- */
let KQ="",KCAT="v";
const kfold=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/đ/g,"d");
function khay(c,x){if(c==="v")return [x.w,x.vi,x.pos,(x.col||[]).join(" "),x.ex,x.exv,x.src].join(" ");if(c==="p")return [x.f,x.vi,x.tone,x.ck,x.dl.flat().join(" "),x.src].join(" ");if(c==="i")return [x.e,x.lit,x.fig,x.type,x.reg,x.ex,x.src].join(" ");return [x.n,x.tag,x.use,x.f.map(p=>p[0]).join(" "),x.dont.flat().join(" "),x.ki?x.ki[0]:"",x.src].join(" ")}
const kmatch=(c,x,q)=>{if(!q)return true;const h=kfold(khay(c,x));return kfold(q).split(/\s+/).filter(Boolean).every(t=>h.includes(t))};
function hubGrid(){const q=KQ.trim(),R={};KCATS.forEach(([c])=>R[c]=kbList(c).filter(x=>(TF==="all"||x.lv===TF)&&kmatch(c,x,q)));
 $("kcat").innerHTML=KCATS.map(([c,l,icn])=>`<button class="kct${KCAT===c?" on":""}" data-act="kcat" data-c="${c}">${ic(icn)}${l}<small>${R[c].length}</small></button>`).join("");
 const list=R[KCAT];let h="";
 if(!list.length){const oth=KCATS.filter(([c])=>c!==KCAT&&R[c].length);h=`<div class="kempty">${mam("calm")}<p>Không có mục nào khớp${q?` với “<b>${esc(q)}</b>”`:""} trong tab này.${oth.length?" Có kết quả ở: "+oth.map(([c,l])=>`<button class="lnk" data-act="kcat" data-c="${c}">${l} (${R[c].length})</button>`).join(" "):""}</p></div>`}
 else{let lv=null;h=KCAT==="g"?roleLegend():"";list.forEach((x,i)=>{if(TF==="all"&&x.lv!==lv){lv=x.lv;h+=`<div class="klv">${lvBadge(lv)}<b>${KL[lv]?KL[lv].band:""}</b><small>${list.filter(y=>y.lv===lv).length} mục</small></div>`}h+=CARD[KCAT](x,i)})}
 $("tgrid").className="kgrid k-"+KCAT;$("tgrid").innerHTML=h}
function libMatchTopic(T,q){if(!q)return true;const K=KH[T.id]||{vx:{},pt:[],ip:[],gr:[]};return kmatch("x",{n:[T.t,T.vi,T.d,T.w.map(w=>w.join(" ")).join(" "),T.p.map(p=>p.join(" ")).join(" "),K.pt.map(p=>p[0]+" "+p[2]).join(" "),K.ip.map(x=>x.join(" ")).join(" "),K.gr.map(g=>g.n+" "+g.tag).join(" "),Object.values(K.vx).map(v=>v[1].join(" ")).join(" ")].join(" "),tag:"",use:"",f:[],dont:[],src:""},q)}
/* --- practice this item --- */
let KP=null;
const ksc=s=>String(s).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
function kmq(tag,q,right,wrong,e,sw,h,d,sub){const o=[right];wrong.forEach(w=>{if(w&&!o.includes(w)&&o.length<4)o.push(w)});const s=shuf(o);return{t:"mc",tag,q,sub:sub||"",o:s,a:s.indexOf(right),f:"ipx",e,sw:sw||[],h:h||"Đọc lại thẻ kiến thức ở trên.",d}}
const clean=s=>String(s).replace(/\s*\(.*?\)/g,"").trim();
function buildItemQuiz(c,x){const all=KB()[c].filter(y=>y.id!==x.id&&!y.dup),L2=[];
 if(c==="v"){const same=shuf(all.filter(y=>y.pos===x.pos)).concat(shuf(all)),e=`<b>${esc(x.w)}</b> <span class="ipa">${esc(x.ipa)}</span> (${x.pos}): ${esc(x.vi)}. Collocations: ${esc((x.col||[]).join(", "))}. Ví dụ: <i>${esc(x.ex)}</i>`;
  L2.push(kmq("Nghĩa",`“${x.w}” nghĩa là gì?`,x.vi,same.map(y=>y.vi),e,[x.w],`Câu ví dụ: ${x.ex}`,1));
  L2.push(kmq("Phiên âm",`Chọn phiên âm đúng của “${x.w}”`,x.ipa,shuf(all).map(y=>y.ipa),e,[x.w],"Nghe từ rồi so với các phiên âm. Dấu ˈ đứng trước âm tiết được nhấn.",1));
  L2.push(kmq("Chọn từ",`Từ nào có nghĩa “${x.vi}”?`,x.w,same.map(y=>y.w),e,[x.w],`Từ này đọc là ${x.ipa}.`,2));
  const cl=(x.col||[]).find(z=>new RegExp("\\b"+ksc(x.w)+"\\w*\\b","i").test(z));
  if(cl){const m=cl.match(new RegExp("\\b"+ksc(x.w)+"\\w*\\b","i"))[0];L2.push(kmq("Collocation",`Hoàn thành cụm từ: “${cl.replace(m,"_____")}”`,x.w,same.map(y=>y.w),e,[cl],`Cụm này có nghĩa liên quan tới “${x.vi}”.`,2))}
  const em=x.ex.match(new RegExp("\\b"+ksc(x.w.split(" ")[0])+"\\w*","i"));
  if(em)L2.push(kmq("Điền từ",x.ex.replace(em[0],"_____"),x.w,same.map(y=>y.w),e,[x.ex],`Từ cần điền mang nghĩa “${x.vi}”.`,2,x.exv?"Nghĩa: "+x.exv:"Chọn từ phù hợp với chỗ trống (có thể đã chia dạng)"));
  L2.push(Object.assign(qOrder(x.ex,x.exv||""),{d:3}))}
 else if(c==="p"){const e=`<b>${esc(x.f.replace(/[{}]/g,""))}</b> · ${x.tone}: ${esc(x.vi)}. Ví dụ: <i>${esc(x.dl[0][1])}</i>`;
  L2.push(kmq("Ý nghĩa",`Mẫu câu “${x.f.replace(/[{}]/g,"")}” dùng để nói gì?`,x.vi,shuf(all).map(y=>y.vi),e,[x.dl[0][1]],"Đọc hai hội thoại ví dụ của mẫu câu.",1));
  L2.push(kmq("Sắc thái",`Mẫu “${x.f.replace(/[{}]/g,"")}” mang sắc thái nào?`,x.tone,["Casual","Formal","Academic"].filter(t=>t!==x.tone),e+`<br>Casual: nói chuyện thân mật. Formal: lịch sự, công việc. Academic: bài viết/nói học thuật, IELTS.`,[],"Ai sẽ nói câu này và trong hoàn cảnh nào?",1));
  const dd=x.dl.flat().find(l=>x.ck&&l.toLowerCase().includes(x.ck.replace(/…/g,"").split(" ").slice(0,3).join(" ").toLowerCase()));
  if(dd&&x.ck&&!x.ck.includes("…")){const re=new RegExp(ksc(x.ck),"i");if(re.test(dd))L2.push(kmq("Điền mẫu câu",dd.replace(re,"_____"),x.ck,shuf(all.filter(y=>y.ck&&!y.ck.includes("…"))).map(y=>y.ck),e,[dd],`Mẫu câu: ${x.f.replace(/[{}]/g,"")}`,2))}
  const ls=x.dl.map(d=>d[1]).filter(l=>l.split(" ").length<=16);
  ls.slice(0,2).forEach(l=>L2.push(Object.assign(qOrder(l,"Câu trả lời dùng mẫu: "+x.f.replace(/[{}]/g,"")),{d:3})))}
 else if(c==="i"){const e=`<b>${esc(x.e)}</b> <span class="ipa">${esc(x.ipa)}</span>. Nghĩa đen: ${esc(x.lit)}. Nghĩa bóng: <b>${esc(x.fig)}</b>. Ví dụ: <i>${esc(x.ex)}</i>`;
  L2.push(kmq("Nghĩa bóng",`“${x.e}” thực sự nghĩa là gì?`,x.fig,[x.lit,...shuf(all).map(y=>y.fig)],e,[x.e,x.ex],"Đừng dịch từng chữ: thành ngữ và phrasal verb mang nghĩa bóng.",1));
  const ws=x.e.split(" "),re=new RegExp(ws.map((w,k)=>k===0&&x.type==="Phrasal verb"?ksc(w.slice(0,Math.max(2,w.length-1)))+"\\w*":ksc(w)).join("\\s+"),"i"),m=x.ex.match(re);
  if(m){const pool=shuf(all.filter(y=>y.type===x.type)).map(y=>y.e);L2.push(kmq("Điền vào câu",x.ex.replace(m[0],"_____"),x.e,pool,e,[x.ex],`Nghĩa cần điền: ${x.fig}`,2,x.type==="Phrasal verb"?"Đáp án ở dạng nguyên mẫu; trong câu có thể đã chia thì.":""))}
  L2.push(kmq("Sắc thái",`“${x.e}” phù hợp nhất với văn phong nào?`,x.reg,["Casual","Neutral","Formal"].filter(t=>t!==x.reg),e+"<br>Casual: bạn bè, thân mật. Neutral: dùng được hầu hết tình huống. Formal: công việc, học thuật.",[],"Nghĩ xem câu ví dụ được nói trong tình huống nào.",2));
  L2.push(Object.assign(qOrder(x.ex),{d:3}))}
 else{const e=`<b>${esc(x.n)}</b>: ${esc(x.use)}`;
  x.dont.forEach(d=>{const w=clean(d[0]),r=clean(d[1]);const ot=shuf(all.flatMap(y=>y.dont.map(z=>clean(z[0])))).slice(0,1);L2.push(kmq("Câu nào đúng?","Chọn câu đúng ngữ pháp",r,[w,...ot],`Đừng nói “${esc(w)}”. Hãy nói “<b>${esc(r)}</b>”. `+e,[r],x.f.map(p=>p[0]).join(" "),1))});
  x.q.forEach(q=>L2.push(kmq(x.n.length>26?"Ngữ pháp":x.n,q[0],q[1][q[2]],q[1].filter((_,k)=>k!==q[2]),esc(q[3])+" "+e,[q[0].replace("___",q[1][q[2]])],x.f.map(p=>p[0]).join(" "),2)));
  const ok=clean(x.dont[0][1]);if(ok.split(" ").length<=16)L2.push(Object.assign(qOrder(ok,"Câu đúng dùng cấu trúc: "+x.n),{d:3}))}
 L2.forEach(it=>{it.h=it.h||"Xem lại thẻ kiến thức phía trên."});
 return mkZ(L2.sort((a,b)=>(a.d||1)-(b.d||1)))}
function kpView(){openSheet();mode="kprac";stopTimer();closeTip();
 const {c,x}=KP;$("shd").style.background=`var(--${{v:"pnk",p:"grn",i:"yel",g:"blu"}[c]})`;
 $("lcrumb").textContent=`Luyện mục này · ${x.lv} · ${KCATS.find(k=>k[0]===c)[1]}`;$("ltitle").textContent=c==="v"?x.w:c==="i"?x.e:c==="p"?x.f.replace(/[{}]/g,""):x.n;
 $("peekm").innerHTML=`<span>${esc(x.src)}</span>${mam("happy")}`;$("lprog").innerHTML="";$("tabs").innerHTML="";
 $("lbody").innerHTML=`<div class="kpw"><div class="kpcard k-${c}">${CARD[c](x,0)}</div><div><div class="row" style="justify-content:flex-start;margin-top:0"><button class="btn" data-act="kback">← ${KP.from==="topic"?"Quay lại chủ đề":"Quay lại thư viện"}</button></div><div id="kquiz"></div></div></div>`;
 if(!Z.k||Z.k.kid!==x.id){Z.k=buildItemQuiz(c,x);Z.k.kid=x.id}draw("k")}

document.addEventListener("input",e=>{if(e.target&&e.target.id==="ksearch"){KQ=e.target.value;topicsLib()}});
