/* ---------- Từ vựng theo 20 chủ đề (A1 → C1) ---------- */
const TV20=[
["T01","Personal Identity & Family","Bản thân & Gia đình","👨‍👩‍👧",/Family|Personal Information|Friendship|Relationship/i],
["T02","Daily Life & Routines","Đời sống & Thói quen","⏰",/Daily|Days, Months|Alphabet|Housework|Weekend|Phones & Messages|Sinh tồn|Tính từ cơ bản/i],
["T03","Food, Drink & Nutrition","Ẩm thực & Dinh dưỡng","🥗",/Food|Cooking|Ordering|Recipe|Eating/i],
["T04","Home, Housing & Urbanization","Nhà cửa & Đô thị hóa","🏙️",/Housing|My Home|Town & Places|Urbanis|City vs|Getting Around|Hometown/i],
["T05","Clothes, Fashion & Appearance","Thời trang & Ngoại hình","👗",/Clothes|Fashion/i],
["T06","Education & Lifelong Learning","Giáo dục & Học tập","🎓",/Education|Classroom|School Life|Higher Education/i],
["T07","Work, Career & Business","Công việc & Kinh doanh","💼",/(^|\W)Work|Job|Leadership|Negotiation|Corporate|Công việc/i],
["T08","Economics, Finance & Consumerism","Kinh tế & Tài chính","📈",/Finance|Shopping|Money|Econom/i],
["T09","Science & Technology","Khoa học & Công nghệ","🔬",/^Chuyên đề · Technology|Science & Discovery|Space|Genetic/i],
["T10","Artificial Intelligence & Digital World","AI & Thế giới số","🤖",/\bAI\b|Social Media|Smartphones|Data Privacy/],
["T11","Health, Medicine & Well-being","Sức khỏe & Y tế","🩺",/Health|Body/i],
["T12","Psychology, Emotions & Mindset","Tâm lý học & Cảm xúc","🧠",/Psychology|Mental/i],
["T13","Environment, Nature & Climate","Môi trường & Khí hậu","🌍",/Environment|Climate|Weather|Animals/i],
["T14","Travel, Tourism & Culture","Du lịch & Văn hóa","✈️",/Travel|Holiday|Hotel|Tourism|Globalis|Language & Identity|Festival/i],
["T15","Media, Communication & Advertising","Truyền thông & Quảng cáo","📱",/Media|News|Advertis/i],
["T16","Arts, Entertainment & Literature","Nghệ thuật & Văn học","🎨",/Arts|Movies|Music|Entertainment/i],
["T17","Sports, Fitness & Leisure","Thể thao & Giải trí","⚽",/Sport|Hobbies|Fitness/i],
["T18","Society, Demographics & Inequality","Xã hội & Nhân khẩu","⚖️",/Society|Ageing|Volunteer|Community/i],
["T19","Crime, Law & Ethics","Tội phạm & Pháp luật","🏛️",/Crime|Law/i],
["T20","Global Issues, Politics & Future","Vấn đề toàn cầu","🌐",/Government|Policy|Politic/i],
["X1","Academic & Linking Words","Từ học thuật & nối ý","📝",/Academic|Học thuật|IELTS/i],
["X2","Everyday Idioms","Thành ngữ đời thường","💬",/Idiom/i]];
const TVL=[["A1","A0–A1"],["A2","A2"],["B1","B1"],["B2","B2"],["C1","C1"]];
let TVS={t:null,lv:"all",q:""};
function tvTopicOf(src){src=String(src||"").replace(/^IELTS · IELTS (Speaking|Writing) - /,"");
 /* ưu tiên khớp cụ thể trước (AI trước Science, Health Policy trước Policy…) */
 const order=["X2","T10","T12","T11","T19","T13","T03","T05","T15","T16","T17","T14","T06","T04","T08","T07","T01","T18","T09","T20","X1","T02"];
 for(const id of order){const t=TV20.find(x=>x[0]===id);if(t[4].test(src))return id}return "T02"}
const TVPOL=/politic|elect|vote|voting|govern|democra|diplomat|parliament|policy|sanction|treaty|campaign|minister|referendum|sovereign|bureaucra|legislat|ideolog/i,TVPOLV=/chính trị|bầu|chính phủ|quốc hội|ngoại giao|chính sách|dân chủ|bộ trưởng|lập pháp|ứng cử/i;
function tvIndex(){if(tvIndex.m)return tvIndex.m;const m={};TV20.forEach(t=>m[t[0]]={all:[],seen:new Set()});
 KB().v.filter(x=>!x.dup).forEach(x=>{let id=tvTopicOf(x.src);if(id==="T19"&&/Politics/.test(x.src)&&(TVPOL.test(x.w)||TVPOLV.test(x.vi)))id="T20";const b=m[id],k=String(x.w).toLowerCase().trim();if(b.seen.has(k))return;b.seen.add(k);b.all.push(x)});
 const rk={A0:0,A1:0,A2:1,B1:2,B2:3,C1:4};
 Object.values(m).forEach(b=>b.all.sort((a,c)=>(rk[a.lv]??5)-(rk[c.lv]??5)||String(a.w).localeCompare(String(c.w))));
 return tvIndex.m=m}
const tvLv=x=>x.lv==="A0"?"A1":x.lv;
function tvView(){openSheet();mode="tv20";stopTimer();closeTip();
 const m=tvIndex(),tot=Object.values(m).reduce((s,b)=>s+b.all.length,0);
 $("shd").style.background="var(--blu)";$("lcrumb").textContent="Từ vựng · sắp xếp theo chủ đề và cấp độ";
 $("peekm").innerHTML=`<span>Học theo chủ đề, nhớ theo cụm!</span>${mam("happy")}`;
 let h="";
 if(!TVS.t){$("ltitle").textContent="Từ vựng theo chủ đề";
  $("lprog").innerHTML=`<span class="lst">${TV20.length} chủ đề</span><span class="lst">${tot} từ · A1 → C1</span>`;
  $("tabs").innerHTML=`<button class="tab on"><span class="n">${ic("book")}</span>Theo chủ đề</button><button class="tab" data-act="tvold"><span class="n">${ic("list")}</span>Danh sách & bộ lọc cũ</button>`;
  h=`<div class="tvg">${TV20.map(t=>{const b=m[t[0]].all,c=TVL.map(l=>b.filter(x=>tvLv(x)===l[0]).length);return `<button class="tvc" data-act="tvt" data-v="${t[0]}"><span class="tvi">${t[3]}</span><b>${esc(t[2])}</b><small>${esc(t[1])}</small><span class="tvn">${b.length} từ</span><span class="tvbar">${TVL.map((l,k)=>`<i title="${l[1]}: ${c[k]}" style="flex:${c[k]||0}" class="l${k}"></i>`).join("")}</span></button>`}).join("")}</div>
  <p class="tvlg">${TVL.map((l,k)=>`<span><i class="l${k}"></i>${l[1]}</span>`).join("")}</p>`}
 else{const t=TV20.find(x=>x[0]===TVS.t),b=m[t[0]].all,q=TVS.q.toLowerCase();
  $("ltitle").textContent=t[3]+" "+t[2];
  $("lprog").innerHTML=`<span class="lst">${esc(t[1])}</span><span class="lst">${b.length} từ</span>`;
  $("tabs").innerHTML=[["all","Tất cả",b.length],...TVL.map(l=>[l[0],l[1],b.filter(x=>tvLv(x)===l[0]).length])].map(x=>`<button class="tab${TVS.lv===x[0]?" on":""}" data-act="tvl" data-v="${x[0]}"${x[2]?"":" disabled"}>${x[1]} <small>(${x[2]})</small></button>`).join("");
  const list=b.filter(x=>(TVS.lv==="all"||tvLv(x)===TVS.lv)&&(!q||(x.w+" "+x.vi).toLowerCase().includes(q)));
  const groups=TVS.lv==="all"?TVL.map(l=>[l[1],list.filter(x=>tvLv(x)===l[0])]).filter(g=>g[1].length):[[null,list]];
  h=`<div class="row tvtop"><button class="btn" data-act="tvb">← 22 chủ đề</button><input class="tvq" id="tvq" placeholder="Tìm trong chủ đề…" value="${esc(TVS.q)}"></div>
  ${list.length?groups.map(g=>`${g[0]?`<h3 class="tvh">${g[0]} <small>${g[1].length} từ</small></h3>`:""}<div class="kgrid k-v">${g[1].slice(0,TVS.lv==="all"?60:400).map((x,i)=>cardV(x,i)).join("")}</div>${TVS.lv==="all"&&g[1].length>60?`<button class="btn tvmore" data-act="tvl" data-v="${TVL.find(l=>l[1]===g[0])[0]}">Xem đủ ${g[1].length} từ ${g[0]} →</button>`:""}`).join(""):`<div class="empty">${mam("calm")}<p>Không có từ phù hợp.</p></div>`}`}
 $("lbody").innerHTML=h;
 const qi=$("tvq");if(qi)qi.oninput=e=>{TVS.q=e.target.value;clearTimeout(tvView.tm);tvView.tm=setTimeout(()=>{const p=qi.selectionStart;tvView();const n=$("tvq");n.focus();n.setSelectionRange(p,p)},250)}}
function tvAct(a,t){if(a==="tvopen"){TVS={t:null,lv:"all",q:""};tvView();scrollTo(0,0)}
 else if(a==="tvt"){TVS={t:t.dataset.v,lv:"all",q:""};tvView();scrollTo(0,0)}
 else if(a==="tvl"){TVS.lv=t.dataset.v;tvView();scrollTo(0,0)}
 else if(a==="tvb"){TVS.t=null;tvView();scrollTo(0,0)}
 else if(a==="tvold"){TMODE="kb";TF="all";KCAT="v";KQ="";go("topics")}}

/* ---------- Nhập từ vựng từ file JSON (lưu trên trình duyệt) ---------- */
const TVIK="hocTA_imp";
function tvImp(){if(tvImp.d)return tvImp.d;try{tvImp.d=JSON.parse(localStorage.getItem(TVIK)||"{}")}catch(e){tvImp.d={}}return tvImp.d}
function tvImpSave(){try{localStorage.setItem(TVIK,JSON.stringify(tvImp.d||{}));return true}catch(e){return false}}
const TVLVOK={A0:"A0",A1:"A1",A2:"A2",B1:"B1",B2:"B2",C1:"C1",C2:"C1"};
function tvNorm(o,tid){if(!o||typeof o!=="object")return null;
 const w=String(o.word||o.w||"").trim(),vi=String(o.meaning_vi||o.vi||o.meaning||"").trim();if(!w||!vi)return null;
 let ipa=String(o.ipa||"").trim();if(ipa&&!ipa.startsWith("/"))ipa="/"+ipa.replace(/\/$/,"")+"/";
 const lv=TVLVOK[String(o.level||o.lv||"").toUpperCase()]||"B1";
 const fam=Array.isArray(o.word_family)?o.word_family.map(f=>[String(f.word||f[0]||""),String(f.pos||f[1]||"")]).filter(f=>f[0]):[];
 if(fam.length&&!fam.some(f=>f[0].toLowerCase()===w.toLowerCase()))fam.unshift([w,String(o.pos||"")]);
 const col=(Array.isArray(o.collocations)?o.collocations:Array.isArray(o.col)?o.col:[]).map(String).filter(Boolean).slice(0,6);
 return {id:"imp:"+tid+":"+w.toLowerCase(),lv,src:"Từ bạn đã nhập",w,pos:String(o.pos||""),ipa,vi,col,ex:String(o.example_en||o.ex||""),exv:String(o.example_vi||o.exv||""),fam,imp:1}}
function tvTidOf(o,fileTid){const raw=String(o&&o.topic||fileTid||(o&&o.id)||"").toUpperCase();const m=raw.match(/^T\d{2}|^X[12]/);return m&&TV20.some(t=>t[0]===m[0])?m[0]:null}
function tvImport(text){let data;try{data=JSON.parse(text)}catch(e){return {err:"File không đúng định dạng JSON."}}
 const files=Array.isArray(data)&&data.length&&data[0]&&Array.isArray(data[0].words)?data:[data];
 const D=tvImp(),m=tvIndex(),res={add:0,dup:0,bad:0,noT:0,by:{}};
 files.forEach(f=>{const list=Array.isArray(f)?f:Array.isArray(f.words)?f.words:[];const ft=Array.isArray(f)?null:f.id;
  list.forEach(o=>{const tid=tvTidOf(o,ft);if(!tid){res.noT++;return}const x=tvNorm(o,tid);if(!x){res.bad++;return}
   const k=x.w.toLowerCase();D[tid]=D[tid]||[];if(m[tid].seen.has(k)||D[tid].some(y=>y.w.toLowerCase()===k)){res.dup++;return}
   D[tid].push(x);m[tid].seen.add(k);res.add++;res.by[tid]=(res.by[tid]||0)+1})});
 if(!tvImpSave())return {err:"Bộ nhớ trình duyệt đã đầy, không lưu được."};
 tvIndex.m=null;return res}
/* gộp từ đã nhập vào chỉ mục */
const _tvIx=tvIndex;tvIndex=function(){if(tvIndex.m)return tvIndex.m;const m=_tvIx();const D=tvImp(),rk={A0:0,A1:0,A2:1,B1:2,B2:3,C1:4};
 Object.keys(D).forEach(tid=>{const b=m[tid];if(!b)return;(D[tid]||[]).forEach(x=>{const k=x.w.toLowerCase();if(b.seen.has(k)&&!b.all.some(y=>y.imp&&y.w===x.w))return;b.seen.add(k);b.all.push(x)})});
 Object.values(m).forEach(b=>b.all.sort((a,c)=>(rk[a.lv]??5)-(rk[c.lv]??5)||String(a.w).localeCompare(String(c.w))));return tvIndex.m=m};
let TVIR=null;
function tvImpView(){openSheet();mode="tv20";stopTimer();closeTip();
 const D=tvImp(),n=Object.values(D).reduce((s,a)=>s+a.length,0);
 $("ltitle").textContent="Nhập từ vựng";$("lcrumb").textContent="Từ vựng · thêm từ từ file JSON";
 $("lprog").innerHTML=`<span class="lst">${n} từ đã nhập</span><span class="lst">Lưu trên trình duyệt này</span>`;
 $("tabs").innerHTML=`<button class="tab" data-act="tvopen"><span class="n">${ic("book")}</span>Theo chủ đề</button><button class="tab on"><span class="n">${ic("pen")}</span>Nhập từ vựng</button><button class="tab" data-act="tvold"><span class="n">${ic("list")}</span>Danh sách & bộ lọc cũ</button>`;
 const ex=`{"id":"T03","name_vi":"Ẩm thực & Dinh dưỡng","words":[{"word":"nutritious","ipa":"/njuˈtrɪʃəs/","pos":"adj","level":"B1","meaning_vi":"bổ dưỡng","collocations":["nutritious food"],"example_en":"Eat nutritious meals.","example_vi":"Ăn bữa ăn bổ dưỡng.","word_family":[{"word":"nutrition","pos":"n"}]}]}`;
 $("lbody").innerHTML=`<div class="card tvim"><h3>Thêm từ từ file JSON</h3>
 <p>Chọn file <b>T01.json … T20.json</b> do đoạn code Gemini của bạn tạo ra (chọn nhiều file một lúc được), hoặc dán nội dung JSON vào ô bên dưới. Web sẽ tự xếp từ vào đúng chủ đề theo mã <b>T01–T20</b> và đúng cấp độ, đồng thời bỏ những từ đã có.</p>
 <div class="row"><label class="btn pri tvfile">📂 Chọn file .json<input type="file" id="tvf" accept=".json,application/json" multiple hidden></label></div>
 <textarea id="tvta" class="tvta" placeholder='Hoặc dán JSON vào đây, ví dụ:\n${esc(ex)}'></textarea>
 <div class="row"><button class="btn pri" data-act="tvimp">Nhập</button>${n?`<button class="btn" data-act="tvexp">⬇ Tải file từ đã nhập</button><button class="btn" data-act="tvclr">Xóa toàn bộ từ đã nhập</button>`:""}</div>
 ${TVIR?`<div class="tvres ${TVIR.err?"bad":""}">${TVIR.err?esc(TVIR.err):`Đã thêm <b>${TVIR.add}</b> từ${TVIR.dup?` · bỏ qua ${TVIR.dup} từ trùng`:""}${TVIR.bad?` · ${TVIR.bad} mục thiếu từ hoặc nghĩa`:""}${TVIR.noT?` · ${TVIR.noT} mục không rõ chủ đề (cần mã T01–T20)`:""}${Object.keys(TVIR.by).length?"<br>"+Object.entries(TVIR.by).map(([k,v])=>{const t=TV20.find(x=>x[0]===k);return `${t[3]} ${esc(t[2])}: +${v}`}).join(" · "):""}`}</div>`:""}
 ${n?`<h3 class="tvh">Đã nhập theo chủ đề</h3><div class="tvg">${TV20.filter(t=>(D[t[0]]||[]).length).map(t=>`<button class="tvc" data-act="tvt" data-v="${t[0]}"><span class="tvi">${t[3]}</span><b>${esc(t[2])}</b><span class="tvn">+${D[t[0]].length} từ đã nhập</span></button>`).join("")}</div>`:""}
 <p class="tvnote">Lưu ý: từ đã nhập chỉ nằm trên trình duyệt của máy này. Muốn đưa hẳn vào web cho mọi máy, hãy bấm <b>Tải file từ đã nhập</b> rồi gửi file đó cho Claude.</p></div>`;
 const f=$("tvf");if(f)f.onchange=async()=>{let all={add:0,dup:0,bad:0,noT:0,by:{}};for(const file of f.files){const r=tvImport(await file.text());if(r.err){TVIR={err:file.name+": "+r.err};tvImpView();return}["add","dup","bad","noT"].forEach(k=>all[k]+=r[k]);Object.entries(r.by).forEach(([k,v])=>all.by[k]=(all.by[k]||0)+v)}TVIR=all;tvImpView();try{sGood()}catch(e){}}}
const _tvAct=tvAct;tvAct=function(a,t){
 if(a==="tvimv"){TVIR=null;tvImpView();scrollTo(0,0);return}
 if(a==="tvimp"){const v=$("tvta").value.trim();if(!v){TVIR={err:"Chưa có nội dung để nhập."}}else TVIR=tvImport(v);tvImpView();return}
 if(a==="tvexp"){const D=tvImp(),out=TV20.filter(t=>(D[t[0]]||[]).length).map(t=>({id:t[0],name_en:t[1],name_vi:t[2],icon:t[3],words:D[t[0]].map(x=>({word:x.w,ipa:x.ipa,pos:x.pos,level:x.lv,meaning_vi:x.vi,collocations:x.col,example_en:x.ex,example_vi:x.exv,word_family:x.fam.map(f=>({word:f[0],pos:f[1]}))}))}));
  const txt=JSON.stringify(out,null,1),fn="tu-vung-da-nhap.json";
  (async()=>{let dl=null;try{dl=window.claude&&window.claude.use?await window.claude.use("downloads"):null}catch(e){}
   if(dl){try{await dl.save({filename:fn,data:txt})}catch(e){TVIR={err:"Chưa tải được file (có thể bạn đã bấm hủy). Thử lại nhé."};tvImpView()}return}
   const b=new Blob([txt],{type:"application/json"}),u=URL.createObjectURL(b),l=document.createElement("a");l.href=u;l.download=fn;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)})();return}
 if(a==="tvclr"){if(!confirm("Xóa toàn bộ từ đã nhập trên máy này?"))return;tvImp.d={};tvImpSave();tvIndex.m=null;TVIR=null;tvImpView();return}
 _tvAct(a,t)};
/* thêm tab Nhập ở trang chủ đề */
const _tvV=tvView;tvView=function(){_tvV();if(!TVS.t){const tb=$("tabs");if(tb&&!tb.querySelector("[data-act=tvimv]"))tb.querySelector("[data-act=tvold]").insertAdjacentHTML("beforebegin",`<button class="tab" data-act="tvimv"><span class="n">${ic("pen")}</span>Nhập từ vựng</button>`)}};
