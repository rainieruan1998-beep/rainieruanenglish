/* ---------- Phát âm & Nối âm (IPA Lab) ---------- */
const IPA44=[
/* [ký hiệu, nhóm, mẹo khẩu hình, [3 từ ví dụ]] */
["ɪ","sv","Âm “i” ngắn, bật nhanh. Miệng hơi mở, lưỡi thả lỏng, không kéo dài như “i” tiếng Việt.",["ship","sit","big"]],
["e","sv","Giống “e” tiếng Việt nhưng ngắn, miệng mở vừa, hai mép hơi kéo ngang.",["bed","red","pen"]],
["æ","sv","Lai giữa “a” và “e”: mở miệng rộng, hạ hàm, đẩy lưỡi ra trước. Người Việt hay đọc thành “e”.",["cat","bad","apple"]],
["ʌ","sv","Giống “ơ/ă” ngắn, miệng mở vừa, lưỡi nằm giữa. Phát nhanh, dứt khoát.",["cup","bus","love"]],
["ɒ","sv","Giống “o” ngắn, môi hơi tròn, hàm hạ thấp (giọng Anh). Giọng Mỹ thường đọc gần /ɑː/.",["hot","dog","stop"]],
["ʊ","sv","“u” ngắn, môi tròn nhẹ, không chu môi mạnh. Bật nhanh.",["book","put","good"]],
["ə","sv","Âm “ơ” yếu, rất nhẹ, xuất hiện ở âm tiết không nhấn. Đây là âm phổ biến nhất tiếng Anh.",["about","teacher","banana"]],
["iː","lv","“i” dài, kéo hai mép miệng sang ngang như đang cười, giữ âm lâu hơn /ɪ/.",["sheep","see","teacher"]],
["ɑː","lv","“a” dài, mở miệng rộng, lưỡi hạ thấp ra sau.",["car","father","start"]],
["ɔː","lv","“o” dài, môi tròn, hàm hạ. Kéo dài âm.",["door","four","walk"]],
["uː","lv","“u” dài, chu tròn môi về trước, giữ lâu.",["food","blue","school"]],
["ɜː","lv","“ơ” dài, môi hơi bẹt, lưỡi ở giữa. Giọng Mỹ có thêm âm r cong lưỡi.",["bird","work","learn"]],
["eɪ","dp","Trượt từ /e/ sang /ɪ/: “ây”. Người Việt hay đọc thành “e” và mất phần “i”.",["day","name","rain"]],
["aɪ","dp","Trượt từ /a/ sang /ɪ/: “ai”.",["my","time","light"]],
["ɔɪ","dp","Trượt từ /ɔ/ sang /ɪ/: “oi”.",["boy","coin","enjoy"]],
["aʊ","dp","Trượt từ /a/ sang /ʊ/: “ao”.",["now","house","town"]],
["əʊ","dp","Trượt từ /ə/ sang /ʊ/: “âu” (giọng Anh). Đừng đọc thành “ô” phẳng.",["go","home","phone"]],
["ɪə","dp","Trượt từ /ɪ/ sang /ə/: “ia”.",["here","near","idea"]],
["eə","dp","Trượt từ /e/ sang /ə/: “e-ơ”.",["hair","care","where"]],
["ʊə","dp","Trượt từ /ʊ/ sang /ə/: “u-ơ”.",["tour","pure","sure"]],
["p","vl","Mím môi rồi bật hơi mạnh (đặt tờ giấy trước miệng sẽ thấy rung). Khác “p” tiếng Việt không bật hơi.",["pen","happy","stop"]],
["t","vl","Đầu lưỡi chạm lợi trên, bật hơi. Âm cuối /t/ phải nghe được, đừng nuốt mất.",["ten","water","cat"]],
["k","vl","Cuống lưỡi chạm vòm mềm, bật hơi như “kh” nhẹ.",["cat","school","book"]],
["f","vl","Răng trên chạm môi dưới, thổi hơi. Không rung cổ họng.",["fish","coffee","laugh"]],
["θ","vl","Đặt đầu lưỡi giữa hai hàm răng, thổi hơi nhẹ. Không đọc thành “th” tiếng Việt hay /s/, /t/.",["think","three","bath"]],
["s","vl","Đầu lưỡi gần lợi trên, hơi thoát ra như tiếng xì. Âm cuối -s phải rõ.",["sun","city","bus"]],
["ʃ","vl","Chu môi, lưỡi lùi sau một chút: “sh” như suỵt.",["she","ocean","wash"]],
["tʃ","vl","Bắt đầu như /t/ rồi bật sang /ʃ/: “ch” bật hơi.",["chair","teacher","watch"]],
["h","vl","Thở hơi nhẹ ra từ cổ họng, giống “h” tiếng Việt.",["hat","hello","behind"]],
["b","vd","Mím môi, bật ra có rung cổ họng (khác /p/ không rung).",["bad","baby","job"]],
["d","vd","Như /t/ nhưng có rung cổ họng.",["dog","ladder","bed"]],
["ɡ","vd","Như /k/ nhưng có rung cổ họng.",["go","bigger","dog"]],
["v","vd","Răng trên chạm môi dưới như /f/ nhưng rung cổ họng. Đừng đọc thành “v” Việt hay /b/.",["very","seven","love"]],
["ð","vd","Lưỡi giữa hai hàm răng như /θ/ nhưng có rung. Không đọc thành /d/ hay /z/.",["this","mother","breathe"]],
["z","vd","Như /s/ nhưng có rung, nghe như tiếng ong vo ve.",["zoo","busy","rise"]],
["ʒ","vd","Như /ʃ/ nhưng có rung: “gi” mềm.",["vision","pleasure","garage"]],
["dʒ","vd","Như /tʃ/ nhưng có rung: “gi” bật mạnh.",["job","age","bridge"]],
["m","vd","Mím môi, âm ra mũi.",["man","summer","room"]],
["n","vd","Đầu lưỡi chạm lợi trên, âm ra mũi. Âm cuối /n/ phải giữ rõ.",["no","dinner","sun"]],
["ŋ","vd","Cuống lưỡi chạm vòm mềm, âm ra mũi: “ng”. Không thêm /k/ ở cuối.",["sing","long","thinking"]],
["l","vd","Đầu lưỡi chạm lợi trên. Âm cuối /l/ (dark L) uốn lưỡi về sau, nghe như “âu”.",["light","hello","feel"]],
["r","vd","Cong lưỡi lên nhưng không chạm vòm, môi hơi tròn. Không rung lưỡi như “r” tiếng Việt.",["right","sorry","red"]],
["w","vd","Chu tròn môi rồi mở nhanh: “qu/oa”.",["we","window","away"]],
["j","vd","Lưỡi nâng gần vòm cứng: “d” miền Nam / “i” nối.",["yes","yellow","young"]]];
const IPAGR=[["sv","Nguyên âm ngắn","pnk",7],["lv","Nguyên âm dài","blu",5],["dp","Nguyên âm đôi","pur",8],["vl","Phụ âm vô thanh","yel",9],["vd","Phụ âm hữu thanh","grn",15]];
const PAIRS=[
["ship","/ʃɪp/","sheep","/ʃiːp/","/ɪ/ ngắn ↔ /iː/ dài","/iː/ kéo dài và cười rộng miệng; /ɪ/ bật nhanh, miệng thả lỏng."],
["bed","/bed/","bad","/bæd/","/e/ ↔ /æ/","/æ/ phải mở miệng rộng hơn hẳn, hạ hàm xuống."],
["think","/θɪŋk/","sink","/sɪŋk/","/θ/ ↔ /s/","/θ/ đặt lưỡi giữa răng; /s/ lưỡi phía sau răng."],
["light","/laɪt/","right","/raɪt/","/l/ ↔ /r/","/l/ đầu lưỡi chạm lợi; /r/ cong lưỡi, không chạm, môi tròn."],
["pack","/pæk/","back","/bæk/","/p/ ↔ /b/","/p/ bật hơi mạnh, không rung; /b/ rung cổ họng."],
["full","/fʊl/","fool","/fuːl/","/ʊ/ ↔ /uː/","/uː/ chu môi và kéo dài."],
["cut","/kʌt/","cat","/kæt/","/ʌ/ ↔ /æ/","/ʌ/ như “ă”; /æ/ mở rộng, lai “a-e”."],
["very","/ˈveri/","berry","/ˈberi/","/v/ ↔ /b/","/v/ răng trên chạm môi dưới; /b/ hai môi mím."],
["three","/θriː/","tree","/triː/","/θ/ ↔ /t/","/θ/ lưỡi giữa răng, thổi hơi; /t/ chạm lợi rồi bật."],
["they","/ðeɪ/","day","/deɪ/","/ð/ ↔ /d/","/ð/ lưỡi giữa răng, rung; /d/ lưỡi chạm lợi."],
["sip","/sɪp/","zip","/zɪp/","/s/ ↔ /z/","/z/ rung cổ họng như tiếng ong."],
["rice","/raɪs/","rise","/raɪz/","/s/ ↔ /z/ cuối từ","Âm cuối rất quan trọng: /z/ làm nguyên âm trước dài hơn."],
["wash","/wɒʃ/","watch","/wɒtʃ/","/ʃ/ ↔ /tʃ/ cuối từ","/tʃ/ có tiếng “t” bật trước."],
["fan","/fæn/","van","/væn/","/f/ ↔ /v/","/v/ giống /f/ nhưng rung cổ họng."],
["white","/waɪt/","wide","/waɪd/","/t/ ↔ /d/ cuối từ","Người Việt hay nuốt âm cuối: /t/ dứt khoát, /d/ kéo nguyên âm dài hơn."]];
const CONNECT=[
["Nối phụ âm + nguyên âm","Phụ âm cuối của từ trước “nhảy” sang nguyên âm đầu của từ sau.",[["turn it off","tur‿ni‿toff","/tɜː.nɪ.tɒf/","Please turn it off before you leave."],["pick it up","pi‿ki‿tup","/pɪ.kɪ.tʌp/","Can you pick it up for me?"],["check it out","che‿ki‿tout","/tʃe.kɪ.taʊt/","This app is great, check it out!"],["an apple","a‿napple","/ə.næpl/","I eat an apple every day."],["get up","ge‿tup","/ɡe.tʌp/","I get up at six."]]],
["Flap T (giọng Mỹ)","/t/ đứng giữa hai nguyên âm đọc nhẹ như /d/ lướt.",[["water","wa-der","/ˈwɑːɾər/","Can I have some water?"],["better","be-der","/ˈbeɾər/","I feel much better now."],["city","ci-dy","/ˈsɪɾi/","Ho Chi Minh City is busy."],["get it","ge-dit","/ɡeɾɪt/","Did you get it?"],["a lot of","a lo-da","/ə ˈlɑːɾə/","There are a lot of people here."]]],
["Nuốt âm (Elision)","Âm /t/, /d/ giữa ba phụ âm thường bị lược bớt.",[["next day","nex‿day","/neks deɪ/","I'll call you next day."],["last night","las‿night","/lɑːs naɪt/","I slept late last night."],["handbag","han-bag","/ˈhænbæɡ/","Her handbag is red."],["must be","mus‿be","/mʌs bi/","You must be tired."],["friendship","frien-ship","/ˈfrenʃɪp/","Our friendship is important."]]],
["Đồng hóa (Assimilation)","/t/, /d/ + /j/ (you) biến thành /tʃ/, /dʒ/.",[["did you","di-dju","/ˈdɪdʒu/","Did you see that?"],["would you","woul-dju","/ˈwʊdʒu/","Would you like some tea?"],["don't you","don-chu","/ˈdəʊntʃu/","Don't you like it?"],["got you","go-tcha","/ˈɡɒtʃə/","Got you! I understand now."],["meet you","mee-tchu","/ˈmiːtʃu/","Nice to meet you."]]],
["Rút gọn thân mật (Reductions)","Văn nói thân mật, nghe nhiều trong phim. Không dùng khi viết trang trọng.",[["going to","gonna","/ˈɡʌnə/","I'm gonna call you later."],["want to","wanna","/ˈwɑːnə/","Do you wanna go out?"],["have got to","gotta","/ˈɡɑːɾə/","I've gotta go now."],["let me","lemme","/ˈlemi/","Lemme help you with that."],["give me","gimme","/ˈɡɪmi/","Gimme a second."],["kind of","kinda","/ˈkaɪndə/","I'm kinda tired."],["don't know","dunno","/dəˈnəʊ/","I dunno where he is."],["should have","shoulda","/ˈʃʊdə/","You shoulda told me!"]]]];
let LAB={tab:"path",sym:0,pair:0,lq:null,ls:{n:0,ok:0},rec:null,rmsg:""};
function labView(){openSheet();mode="lab";const b=$("lbody");
 $("shd").style.background="var(--pur)";$("lcrumb").textContent="Phát âm & Nối âm · IPA Lab";$("ltitle").textContent="Phát Âm & Nối Âm (IPA Lab)";
 $("peekm").innerHTML=`<span>Nghe, nhìn khẩu hình, rồi đọc to theo!</span>${mam("happy")}`;
 S.lab=S.lab||{pairs:{},syms:{}};const ps=Object.keys(S.lab.pairs).length,ss=Object.keys(S.lab.syms).length;
 $("lprog").innerHTML=`<span class="lst">${ss}/44 âm đã nghe · ${ps}/15 cặp âm đã luyện</span><span class="lxp">${ic("bolt","f")}${xpToday()} XP</span>`;
 $("tabs").innerHTML=[["path","9 bài nền tảng","list"],["chart","Bảng 44 âm IPA","spk"],["pairs","Cặp âm hay nhầm","head"],["conn","Nối âm & rút gọn","path"],["old","Bài luyện theo nhóm","pen"]].map(t=>`<button class="tab${LAB.tab===t[0]?" on":""}" data-act="labtab" data-t="${t[0]}"><span class="n">${ic(t[2])}</span>${t[1]}</button>`).join("");
 if(LAB.tab==="path")b.innerHTML=labPath();else if(LAB.tab==="chart")b.innerHTML=labChart();else if(LAB.tab==="pairs")b.innerHTML=labPairs();else b.innerHTML=labConn()}
function labChart(){const x=IPA44[LAB.sym],g=IPAGR.find(z=>z[0]===x[1]);
 return `<div class="intro">${mam("calm")}<p>Bấm vào một ký hiệu để nghe từ ví dụ, xem cách đặt miệng và lưỡi. Âm đơn lẻ khó phát riêng nên máy đọc qua <b>từ ví dụ</b>: hãy để ý âm đó trong từ.</p></div>
 <div class="ipad t-${g[2]}"><div class="ipab"><span class="ipas">/${esc(x[0])}/</span><small>${esc(g[1])}</small><button class="btn pri" data-act="say" data-s="${esc(x[3][0])}">${SPK}<span>Nghe</span></button><button class="btn" data-act="slow" data-s="${esc(x[3].join(", "))}">0.6× cả 3 từ</button></div>
 <div class="ipat"><b>👄 Khẩu hình</b><p>${esc(x[2])}</p><div class="sx">${x[3].map(w=>`<button class="sxb" data-act="say" data-s="${esc(w)}">${SPK}<span>${esc(w)}</span></button>`).join("")}</div></div></div>
 ${IPAGR.map(([k,n,c,cnt])=>`<h3 class="sec"><span style="background:var(--${c})">${ic("spk")}</span>${n} <small>${cnt} âm</small></h3><div class="ipag">${IPA44.map((y,i)=>y[1]!==k?"":`<button class="ipac t-${c}${i===LAB.sym?" on":""}${S.lab.syms[y[0]]?" seen":""}" data-act="labsym" data-i="${i}"><b>${esc(y[0])}</b><small>${esc(y[3][0])}</small></button>`).join("")}</div>`).join("")}`}
function labPairs(){const p=PAIRS[LAB.pair],st=S.lab.pairs[LAB.pair]||{};
 const q=LAB.lq,rec=LAB.rec;
 return `<div class="intro">${mam("calm")}<p>15 cặp âm người Việt hay nhầm. Nghe máy đọc rồi chọn đúng từ, sau đó bấm <b>🎙️ Thu âm kiểm tra</b> để máy nghe bạn đọc.</p></div>
 <div class="pairl">${PAIRS.map((x,i)=>`<button class="cchip${i===LAB.pair?" on":""}" data-act="labpair" data-i="${i}">${esc(x[0])} / ${esc(x[2])}${S.lab.pairs[i]&&S.lab.pairs[i].ok?" ✓":""}</button>`).join("")}</div>
 <div class="pcard"><small class="ptag">${esc(p[4])}</small>
  <div class="pw">${[0,2].map(k=>`<div class="pwi"><b>${esc(p[k])}</b><span class="ipa">${esc(p[k+1])}</span><div class="row"><button class="say" data-act="say" data-s="${esc(p[k])}" aria-label="Nghe">${SPK}</button><button class="say sl" data-act="slow" data-s="${esc(p[k])}">0.6×</button></div></div>`).join('<i class="pvs">vs</i>')}</div>
  <p class="ptip">👄 ${esc(p[5])}</p>
  <h4>1. Nghe & chọn</h4>
  <div class="row"><button class="btn pri" data-act="labplay">🔊 Phát ngẫu nhiên</button>${q?`<button class="btn" data-act="labreplay">Nghe lại</button>`:""}<span class="lst">Đúng ${LAB.ls.ok}/${LAB.ls.n}</span></div>
  ${q?`<div class="row">${[p[0],p[2]].map(w=>`<button class="ch${q.ans!=null?(w===q.w?" right":w===q.ans?" wrong":""):""}" ${q.ans!=null?"disabled":""} data-act="labans" data-w="${esc(w)}">${esc(w)}</button>`).join("")}</div>${q.ans!=null?`<p class="gex ${q.ans===q.w?"g":"r"}">${q.ans===q.w?"Chính xác!":"Chưa đúng, máy đọc “"+esc(q.w)+"”."} Bấm “Phát ngẫu nhiên” để nghe tiếp.</p>`:""}`:""}
  <h4>2. 🎙️ Thu âm kiểm tra</h4>
  <div class="row">${[p[0],p[2]].map(w=>`<button class="btn recb${rec===w?" rec":""}" data-act="labrec" data-w="${esc(w)}">🎙️ Đọc “${esc(w)}”</button>`).join("")}</div>
  ${LAB.rmsg?`<div class="spres ${LAB.rok?"g":"r"}"><p>${LAB.rmsg}</p></div>`:""}
  ${!SRC?`<p class="ptip">Trình duyệt này không hỗ trợ nhận diện giọng nói. Hãy thử Chrome trên máy tính hoặc Android.</p>`:""}
 </div>`}
function labConn(){if(LAB.tab==="old"){setTimeout(()=>{ig=0;Z.i=null;ipaView()},0);return ""}
 return `<div class="intro">${mam("calm")}<p>Người bản xứ không đọc rời từng từ. Bấm <b>Nghe</b> để nghe tốc độ thường và <b>0.6×</b> để nghe chậm, nhìn cột “Nghe thành” để bắt chước.</p></div>`+CONNECT.map(([t,d,items],k)=>`<h3 class="sec"><span style="background:var(--${["blu","pnk","yel","grn","pur"][k]})">${ic("path")}</span>${esc(t)}</h3><p class="cnd">${esc(d)}</p><div class="cng">${items.map(([w,h,ipa,ex])=>`<div class="cnc"><div class="cnr"><div><small>Viết</small><b>${esc(w)}</b></div><span class="cna">→</span><div><small>Nghe thành</small><b class="cnh">${esc(h).replace(/‿/g,'<i class="lk">‿</i>')}</b></div></div><span class="ipa">${esc(ipa)}</span><div class="row"><button class="say" data-act="say" data-s="${esc(w)}" aria-label="Nghe">${SPK}</button><button class="say sl" data-act="slow" data-s="${esc(w)}">0.6×</button></div><div class="ex">${sayBtns(ex)}<span><i>${esc(ex)}</i></span></div></div>`).join("")}</div>`).join("")}
function labAct(a,t){S.lab=S.lab||{pairs:{},syms:{}};
 if(a==="labtab"){LAB.tab=t.dataset.t;labView();return}
 if(a==="labsym"){LAB.sym=+t.dataset.i;const x=IPA44[LAB.sym];S.lab.syms[x[0]]=1;save();speak(x[3][0]);labView();const d=document.querySelector(".ipad");if(d)d.scrollIntoView({behavior:"smooth",block:"center"});return}
 if(a==="labpair"){LAB.pair=+t.dataset.i;LAB.lq=null;LAB.rmsg="";LAB.ls={n:0,ok:0};labView();return}
 if(a==="labplay"){const p=PAIRS[LAB.pair],w=Math.random()<.5?p[0]:p[2];LAB.lq={w,ans:null};speak(w);labView();return}
 if(a==="labreplay"){if(LAB.lq)speak(LAB.lq.w);return}
 if(a==="labans"){const q=LAB.lq;if(!q||q.ans!=null)return;q.ans=t.dataset.w;LAB.ls.n++;if(q.ans===q.w){LAB.ls.ok++;sGood();addXP(1)}else sBad();const r=S.lab.pairs[LAB.pair]=S.lab.pairs[LAB.pair]||{};r.n=(r.n||0)+1;if(q.ans===q.w)r.ok=(r.ok||0)+1;save();labView();return}
 if(a==="labrec"){labRec(t.dataset.w);return}}
function labRec(target){const p=PAIRS[LAB.pair],other=target===p[0]?p[2]:p[0];
 if(!SRC){LAB.rok=false;LAB.rmsg="Trình duyệt này không hỗ trợ nhận diện giọng nói.";labView();return}
 if(REC){try{REC.abort()}catch(e){}REC=null}
 let got=false;LAB.rec=target;LAB.rmsg="Đang nghe… hãy đọc “"+esc(target)+"”";LAB.rok=true;labView();
 try{REC=new SRC();REC.lang="en-US";REC.interimResults=false;REC.maxAlternatives=5;
  REC.onresult=e=>{got=true;const alts=[...e.results[0]].map(x=>norm(x.transcript));const hasT=alts.some(x=>x.split(" ").includes(target)),first=alts[0]||"",hasO=first.split(" ").includes(other);
   if(hasT&&!hasO){LAB.rok=true;LAB.rmsg=`✅ Chuẩn! Máy nghe được “<b>${esc(target)}</b>”.`;sGood();addXP(2);const r=S.lab.pairs[LAB.pair]=S.lab.pairs[LAB.pair]||{};r.ok=(r.ok||0)+1;save()}
   else if(hasO){LAB.rok=false;LAB.rmsg=`❌ Máy nghe thành “<b>${esc(other)}</b>”. ${esc(p[5])}`;sBad()}
   else{LAB.rok=false;LAB.rmsg=`🤔 Máy nghe được “<b>${esc(first||"…")}</b>”. Đọc chậm, rõ âm và thử lại nhé.`}};
  REC.onerror=e=>{got=true;LAB.rok=false;LAB.rmsg=["not-allowed","service-not-allowed","audio-capture"].includes(e.error)?"Micro bị chặn trong khung xem này. Hãy mở trang ở tab riêng và cho phép dùng micro.":e.error==="network"?"Không kết nối được dịch vụ nhận diện giọng nói.":"Không nghe rõ, thử lại nhé."};
  REC.onend=()=>{LAB.rec=null;if(!got){LAB.rok=false;LAB.rmsg="Chưa nghe thấy gì, bấm lại và đọc to hơn nhé."}REC=null;if(mode==="lab")labView()};
  REC.start()}catch(e){LAB.rec=null;LAB.rok=false;LAB.rmsg="Không bật được micro.";labView()}}
