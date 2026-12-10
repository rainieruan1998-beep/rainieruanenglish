const SIPA={"Hi, I'm Lan. Nice to meet you.":"/haɪ aɪm læn naɪs tə miːt juː/","Good morning!":"/ɡʊd ˈmɔːnɪŋ/","Thank you. — You're welcome.":"/ˈθæŋk juː jɔː ˈwelkəm/","See you later!":"/siː juː ˈleɪtə/",
"This is my mother.":"/ðɪs ɪz maɪ ˈmʌðə/","I have one brother and one sister.":"/aɪ hæv wʌn ˈbrʌðər ənd wʌn ˈsɪstə/","My house is small but nice.":"/maɪ haʊs ɪz smɔːl bət naɪs/","I live with my parents.":"/aɪ lɪv wɪð maɪ ˈpeərənts/",
"Can I see the menu, please?":"/kən aɪ siː ðə ˈmenjuː pliːz/","I'd like the chicken, please.":"/aɪd laɪk ðə ˈtʃɪkɪn pliːz/","Not too spicy, please.":"/nɒt tuː ˈspaɪsi pliːz/","Can we have the bill, please?":"/kən wi hæv ðə bɪl pliːz/",
"Excuse me, where is the bus stop?":"/ɪkˈskjuːz miː weər ɪz ðə ˈbʌs stɒp/","Go straight and turn left.":"/ɡəʊ streɪt ənd tɜːn left/","How much is a ticket to Hue?":"/haʊ mʌtʃ ɪz ə ˈtɪkɪt tə hweɪ/","Can you show me on the map?":"/kən juː ʃəʊ miː ɒn ðə mæp/",
"Could you send me the file?":"/kʊd juː send miː ðə faɪl/","I'll get back to you this afternoon.":"/aɪl ɡet bæk tə juː ðɪs ˌɑːftəˈnuːn/","Sorry, I'm running a bit late.":"/ˈsɒri aɪm ˈrʌnɪŋ ə bɪt leɪt/","Let's discuss it in the meeting.":"/lets dɪˈskʌs ɪt ɪn ðə ˈmiːtɪŋ/",
"I'd like to make an appointment.":"/aɪd laɪk tə meɪk ən əˈpɔɪntmənt/","I've had a headache since yesterday.":"/aɪv hæd ə ˈhedeɪk sɪns ˈjestədeɪ/","How often should I take this?":"/haʊ ˈɒfn ʃʊd aɪ teɪk ðɪs/","I feel much better now.":"/aɪ fiːl mʌtʃ ˈbetə naʊ/",
"I spend too much time scrolling.":"/aɪ spend tuː mʌtʃ taɪm ˈskrəʊlɪŋ/","Did you see what she posted?":"/dɪd juː siː wɒt ʃiː ˈpəʊstɪd/","I turned off my notifications.":"/aɪ tɜːnd ɒf maɪ ˌnəʊtɪfɪˈkeɪʃnz/","Be careful what you share online.":"/bi ˈkeəfl wɒt juː ʃeər ˌɒnˈlaɪn/",
"I always bring my own bag.":"/aɪ ˈɔːlweɪz brɪŋ maɪ əʊn bæɡ/","Let's turn off the lights.":"/lets tɜːn ɒf ðə laɪts/","This bottle is reusable.":"/ðɪs ˈbɒtl ɪz ˌriːˈjuːzəbl/","Every little helps.":"/ˈevri ˈlɪtl helps/",
"What if we met you halfway?":"/wɒt ɪf wi met juː ˌhɑːfˈweɪ/","That's a little outside our budget.":"/ðæts ə ˈlɪtl ˌaʊtˈsaɪd ˈaʊə ˈbʌdʒɪt/","I see where you're coming from, but…":"/aɪ siː weə jɔː ˈkʌmɪŋ frɒm bʌt/","Let's put that in writing.":"/lets pʊt ðæt ɪn ˈraɪtɪŋ/",
"That advert is really catchy.":"/ðæt ˈædvɜːt ɪz ˈrɪəli ˈkætʃi/","It's just a marketing trick.":"/ɪts dʒʌst ə ˈmɑːkɪtɪŋ trɪk/","I never trust sponsored posts.":"/aɪ ˈnevə trʌst ˈspɒnsəd pəʊsts/","The brand has a strong image.":"/ðə brænd həz ə strɒŋ ˈɪmɪdʒ/",
"The figures point to a slowdown in growth.":"/ðə ˈfɪɡəz pɔɪnt tʊ ə ˈsləʊdaʊn ɪn ɡrəʊθ/","Rising interest rates tend to cool demand.":"/ˈraɪzɪŋ ˈɪntrəst reɪts tend tə kuːl dɪˈmɑːnd/","Globalisation has created both winners and losers.":"/ˌɡləʊbəlaɪˈzeɪʃn həz kriˈeɪtɪd bəʊθ ˈwɪnəz ənd ˈluːzəz/","The long-term implications remain unclear.":"/ðə ˌlɒŋˈtɜːm ˌɪmplɪˈkeɪʃnz rɪˈmeɪn ʌnˈklɪə/",
"The technology raises serious ethical questions.":"/ðə tekˈnɒlədʒi ˈreɪzɪz ˈsɪəriəs ˈeθɪkl ˈkwestʃənz/","Who should be held accountable?":"/huː ʃʊd bi held əˈkaʊntəbl/","Regulation struggles to keep pace with innovation.":"/ˌreɡjuˈleɪʃn ˈstrʌɡlz tə kiːp peɪs wɪð ˌɪnəˈveɪʃn/","We need clear safeguards in place.":"/wi niːd klɪə ˈseɪfɡɑːdz ɪn pleɪs/"};
/* dictionary for reading tooltips */
let GLD=null;
function glDict(){if(GLD)return GLD;GLD={};const add=(w,ipa,vi,ex)=>{const k=w.toLowerCase().replace(/ \(.*\)$/,"");if(!/^[a-z][a-z'-]+$/.test(k)||GLD[k])return;GLD[k]=[w.replace(/ \(.*\)$/,""),ipa,vi,ex||""]};
 TOPICS.forEach(T=>T.w.forEach(w=>add(w[0],w[1],w[2],w[3])));L.forEach(lv=>lv.units.forEach(u=>u.w.forEach(w=>add(w[0],w[1],w[2],w[3]))));READ.forEach(r=>r.g.forEach(g=>add(g[0],g[1],g[2],"")));return GLD}
const COMMON=new Set("the and for are but not you all any can her was one our out day get has him his how man new now old see two way who boy did its let put say she too use this that with have from they will would there their what about which when your said each make like time just know take than them these some could into year good well very also back over only then more most such here much".split(" "));
function lemmaOf(tok){const t=tok.toLowerCase(),D=glDict();if(D[t])return t;for(const s of ["s","es","ed","d","ing"]){if(t.endsWith(s)){const b=t.slice(0,-s.length);if(D[b])return b;if(s==="ing"&&D[b+"e"])return b+"e";if(s==="es"&&b.endsWith("i")&&D[b.slice(0,-1)+"y"])return b.slice(0,-1)+"y"}}return null}
function markText(text,prio){const D=glDict(),seen=new Set(),pr=new Set((prio||[]).map(x=>x.toLowerCase()));
 return text.split(/([A-Za-z][A-Za-z'-]*)/).map(tok=>{if(!/^[A-Za-z]/.test(tok))return esc(tok);const k=lemmaOf(tok);if(!k||COMMON.has(k)||(k.length<5&&!pr.has(k)))return esc(tok);const first=!seen.has(k);seen.add(k);return `<button class="vw${pr.has(k)?" pr":""}" data-act="vw" data-k="${esc(k)}">${esc(tok)}</button>`}).join("")}
function showTip(btn){closeTip();const e=glDict()[btn.dataset.k];if(!e)return;const d=document.createElement("div");d.className="vtip";d.id="vtip";d.setAttribute("role","dialog");
 d.innerHTML=`<div class="vth"><b>${esc(e[0])}</b><span class="ipa">${esc(e[1])}</span>${sayBtns(e[0])}<button class="vx" data-act="vclose" aria-label="Đóng">×</button></div><div class="vi">${esc(e[2])}</div>${e[3]?`<div class="ex">${sayBtns(e[3])}<span><i>${esc(e[3])}</i></span></div>`:""}`;
 document.body.appendChild(d);const r=btn.getBoundingClientRect(),W=Math.min(320,innerWidth-16);d.style.width=W+"px";let x=Math.min(Math.max(8,r.left),innerWidth-W-8),y=r.bottom+8;if(y+d.offsetHeight>innerHeight-8)y=Math.max(8,r.top-d.offsetHeight-8);d.style.left=x+"px";d.style.top=y+"px";speak(e[0])}
function closeTip(){const t=$("vtip");if(t)t.remove()}
/* listening blanks */
function blanksFor(T){const vocab=new Set(T.w.map(w=>w[0].toLowerCase()));return T.ls.l.map((ln,li)=>{const toks=ln[1].split(/([A-Za-z][A-Za-z'-]*)/);let best=-1,bs=-1;toks.forEach((tk,i)=>{if(!/^[A-Za-z]{4,}$/.test(tk)||COMMON.has(tk.toLowerCase()))return;const s=(vocab.has(tk.toLowerCase())?100:0)+tk.length+(i>1?1:0);if(s>bs){bs=s;best=i}});return {toks,bi:best}})}
const FB={};
/* speaking compare */
const SRC=window.SpeechRecognition||window.webkitSpeechRecognition;let REC=null;
function lcsMatch(a,b){const n=a.length,m=b.length,dp=Array.from({length:n+1},()=>new Array(m+1).fill(0));for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)dp[i][j]=a[i]===b[j]?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1]);const ok=new Array(n).fill(false);let i=0,j=0;while(i<n&&j<m){if(a[i]===b[j]){ok[i]=true;i++;j++}else if(dp[i+1][j]>=dp[i][j+1])i++;else j++}return ok}
const wnorm=s=>norm(s.replace(/[—–…]/g," ")).replace(/\bi'm\b/g,"i am").replace(/\bit's\b/g,"it is").replace(/\blet's\b/g,"let us").replace(/\bthat's\b/g,"that is").replace(/\byou're\b/g,"you are").replace(/\bi'll\b/g,"i will").replace(/\bi've\b/g,"i have").replace(/\bi'd\b/g,"i would").split(" ").filter(Boolean);
function scoreSpeech(target,said){const a=wnorm(target),b=wnorm(said),ok=lcsMatch(a,b),hit=ok.filter(Boolean).length;return {pct:a.length?Math.round(hit/a.length*100):0,ok,words:a}}
function showSpeech(i,target,said){const r=scoreSpeech(target,said),el=$("spr-"+i);if(!el)return;const fb=r.pct>=90?["Xuất sắc!","g"]:r.pct>=70?["Khá tốt, gần đúng rồi!","g"]:r.pct>=40?["Được một nửa, thử lại nhé!","r"]:["Chưa khớp, nghe mẫu rồi thử lại.","r"];
 el.innerHTML=`<div class="spres ${fb[1]}"><span class="spct">${r.pct}%</span><div><b>${fb[0]}</b><p class="spw">${r.words.map((w,k)=>`<span class="${r.ok[k]?"hit":"miss"}">${esc(w)}</span>`).join(" ")}</p><small>Máy nghe được: “${esc(said||"…")}”</small>${r.ok.includes(false)?`<small>Những từ màu đỏ là từ máy không nghe ra. Bấm nghe mẫu, chú ý âm cuối và trọng âm của các từ đó.</small>`:""}</div></div>`;
 if(r.pct>=80){sGood();confetti(lastXY[0],lastXY[1],20);const k=TP.id+"-"+i;S.tsp=S.tsp||{};if(!S.tsp[k]){S.tsp[k]=1;addXP(2);save()}}else sBad()}
function spFallback(i,msg){const el=$("spf-"+i);if(!el)return;el.hidden=false;el.querySelector(".spm").textContent=msg;const inp=$("spi-"+i);if(inp)inp.focus()}
function recordCheck(i,target,btn){
 if(!SRC){spFallback(i,"Trình duyệt này không hỗ trợ nhận diện giọng nói.");return}
 if(REC){try{REC.abort()}catch(e){}REC=null}
 let got=false;const st=$("sps-"+i);
 try{REC=new SRC();REC.lang="en-US";REC.interimResults=false;REC.maxAlternatives=3;
  REC.onresult=e=>{got=true;const alts=[...e.results[0]].map(x=>x.transcript);let best=alts[0],bp=-1;alts.forEach(x=>{const p=scoreSpeech(target,x).pct;if(p>bp){bp=p;best=x}});showSpeech(i,target,best)};
  REC.onerror=e=>{got=true;if(["not-allowed","service-not-allowed","audio-capture","network"].includes(e.error))spFallback(i,e.error==="network"?"Không kết nối được dịch vụ nhận diện giọng nói.":"Micro bị chặn trong khung xem này.");else if(st)st.textContent="Không nghe rõ, bấm ghi âm và đọc lại nhé."};
  REC.onend=()=>{btn.classList.remove("rec");btn.lastChild.textContent="Ghi âm & chấm điểm";if(!got&&st)st.textContent="Chưa nghe thấy gì, thử lại nhé.";REC=null};
  REC.start();btn.classList.add("rec");btn.lastChild.textContent="Đang nghe… đọc câu";if(st)st.textContent="Hãy đọc to câu ở trên.";
 }catch(e){spFallback(i,"Không mở được micro.")}}
/* writing */
const LINK_BY={A0:["and","but","because","so","also","I like","I am"],A1:["and","but","because","so","then","also","very"],A2:["first","then","after that","however","because","for example","finally"],B1:["in my opinion","however","for example","firstly","secondly","as a result","although"],B2:["moreover","on the other hand","nevertheless","whereas","consequently","a case in point is","it is true that"],C1:["it could be argued that","notwithstanding","consequently","thereby","to a certain extent","a case in point is","in light of"]};
const CHECK=[["A0",["Mỗi câu đều có chủ ngữ và động từ (I am…, She has…).","Viết hoa chữ đầu câu, tên riêng và chữ I.","Có dấu chấm cuối mỗi câu.","Dùng a / an trước danh từ số ít."]],["A2",["Động từ chia đúng thì (hiện tại, quá khứ) và đúng ngôi (he/she/it + -s).","Danh từ số nhiều có -s; không thêm -s cho information, advice, money.","Dùng từ nối để nối ý: and, but, because, so, however."]],["B1",["Có ít nhất 2 câu phức: mệnh đề quan hệ (which, who), câu điều kiện (if)…","Mỗi đoạn có một câu chủ đề rõ ràng.","Có ví dụ cụ thể cho ý chính."]],["B2",["Không viết tắt (don't → do not) và không dùng văn nói (a lot of, kids).","Đa dạng từ nối, không lặp lại một từ quá 3 lần.","Mở bài nêu rõ quan điểm, kết bài nhắc lại bằng từ khác."]],["C1",["Có collocation học thuật và cách nói thận trọng (may, tend to, arguably).","Dùng được câu đảo ngữ, mệnh đề phân từ hoặc câu chẻ ở chỗ phù hợp.","Lập luận cân nhắc cả phía ngược lại trước khi bác bỏ."]]];
const lvOrd=["A0","A1","A2","B1","B2","C1"];
function checklist(lv){const n=lvOrd.indexOf(lv);return CHECK.filter(c=>lvOrd.indexOf(c[0])<=n).flatMap(c=>c[1])}
function insertAtCursor(ta,txt){const s=ta.selectionStart??ta.value.length,e=ta.selectionEnd??s,before=ta.value.slice(0,s),after=ta.value.slice(e);const pre=before&&!/\s$/.test(before)?" ":"",post=after&&!/^\s/.test(after)?" ":"";ta.value=before+pre+txt+post+after;const p=(before+pre+txt+post).length;ta.focus();try{ta.setSelectionRange(p,p)}catch(e){}ta.dispatchEvent(new Event("input"))}
const PLAYI='<svg class="i" viewBox="0 0 24 24" style="width:18px;height:18px"><path d="M7 4.5l13 7.5-13 7.5z" fill="currentColor"/></svg>',PAUSEI='<svg class="i" viewBox="0 0 24 24" style="width:18px;height:18px"><path d="M8 5v14M16 5v14" stroke-width="3"/></svg>';
let TPR=1;
function topicView(){
 openSheet();mode="topic";stopTimer();closeTip();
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
 const prio=T.w.map(w=>w[0]);
 if(TP.tab==="vocab"){
  h=`<div class="intro">${mam("calm")}<p>${T.d} Bấm loa để nghe, đọc to theo, thuộc từ nào thì bấm tim.</p></div><div class="words">${T.w.map((w,i)=>{const k=S.tk[T.id+"-"+i];return `<div class="w"><span class="wn">${i+1}</span><div class="wh"><b>${w[0]}</b><span class="ipa">${w[1]}</span><button class="say" data-act="say" data-s="${esc(w[0])}" aria-label="Nghe">${SPK}</button></div><div class="vi">${w[2]}</div><div class="ex"><button class="say" data-act="say" data-s="${esc(w[3])}" aria-label="Nghe câu">${SPK}</button><span>${w[3]}</span></div><button class="kn${k?" on":""}" data-act="tknown" data-i="${i}">${ic("heart")}${k?"Đã thuộc":"Đánh dấu đã thuộc"}</button></div>`}).join("")}</div>
  <h3 class="sec"><span style="background:var(--grn)">${ic("quiz")}</span>Mẫu câu giao tiếp</h3><ul class="exl phr">${T.p.map(p=>`<li>${sayBtns(p[0])}<div><b>${esc(p[0])}</b>${SIPA[p[0]]?`<span class="ipa">${SIPA[p[0]]}</span>`:""}<span>${esc(p[1])}</span></div></li>`).join("")}</ul>${nx("read","Đọc")}`;
 }else if(TP.tab==="read"){
  const P=T.rd;h=`<div class="intro">${mam("calm")}<p>Từ được <span class="vw demo">tô sáng</span> là từ vựng đáng học. Bấm vào để xem nghĩa tiếng Việt, phiên âm và câu ví dụ. Sau đó làm câu hỏi bên phải.</p></div><div class="rd"><article class="psg"><div class="ph"><h3>${P.t}</h3>${lvBadge(T.lv)}</div>${P.p.map((x,i)=>`<p><b class="pl2">${"ABCDE"[i]}</b>${markText(x,prio)}</p>`).join("")}</article>${testBlock(P,"r-"+T.id)}</div>${nx("listen","Nghe")}`;
 }else if(TP.tab==="listen"){
  const P=T.ls,key="l-"+T.id,showTr=TSUB[key]||IE.tr,bl=blanksFor(T),fb=FB[T.id]||{},chk=fb.done;
  const nB=bl.filter(x=>x.bi>=0).length,nOk=chk?bl.filter((x,li)=>x.bi>=0&&norm(fb[li]||"")===norm(x.toks[x.bi])).length:0;
  h=`${canSpeak?"":`<div class="note">Trình duyệt này chưa đọc được tiếng Anh. Hãy mở bằng Chrome, Edge hoặc Safari.</div>`}
  <div class="player2"><button class="btn pri" data-act="tplay" data-m="tp" id="plbtn">${PL.on?(PL.paused?PLAYI+"Tiếp tục":PAUSEI+"Tạm dừng"):PLAYI+"Phát"}</button><button class="btn" data-act="tstop">Dừng</button><div class="spd" role="group" aria-label="Tốc độ">${[0.75,1].map(r=>`<button class="${TPR===r?"on":""}" data-act="tspd" data-r="${r}">${r===1?"1.0":r}×</button>`).join("")}</div><span class="ptip" style="margin:0!important">Người nói: ${Object.entries(P.sp).map(([k,v])=>`<b>${k}</b> = ${v}`).join(", ")}</span></div>
  <div class="rd"><article class="psg"><div class="ph"><h3>Điền từ vào lời thoại</h3><span class="lst">${chk?nOk+"/"+nB+" đúng":nB+" chỗ trống"}</span></div>
  <p class="ptip">Nghe bài, điền từ còn thiếu vào mỗi câu. Bấm loa ở đầu dòng để nghe lại riêng câu đó.</p>
  <div class="trs fbx">${bl.map((x,li)=>`<div class="tl"><b>${P.l[li][0]}</b><span class="txt">${x.toks.map((tk,ti)=>ti===x.bi?(chk?(norm(fb[li]||"")===norm(tk)?`<mark class="okw">${esc(tk)}</mark>`:`<mark class="badw"><s>${esc(fb[li]||"…")}</s> ${esc(tk)}</mark>`):`<input class="fbi" id="fb-${li}" value="${esc(fb[li]||"")}" size="${Math.max(4,tk.length)}" autocomplete="off" spellcheck="false" aria-label="Từ còn thiếu">`):esc(tk)).join("")}</span><button class="say" data-act="tfrom" data-i="${li}" aria-label="Nghe câu này">${SPK}</button></div>`).join("")}</div>
  <div class="row" style="justify-content:flex-start">${chk?`<button class="btn" data-act="fbreset">Làm lại điền từ</button>`:`<button class="btn pri" data-act="fbcheck">Kiểm tra điền từ</button>`}<button class="btn" data-act="ttr">${showTr?"Ẩn lời thoại gốc":"Xem lời thoại gốc"}</button></div>
  <div class="trs orig${showTr?"":" hidden2"}">${P.l.map(x=>`<div class="tl2"><b>${x[0]}</b> ${esc(x[1])}</div>`).join("")}</div></article>
  <div><h3 class="sec" style="margin-top:0"><span style="background:var(--pur)">${ic("quiz")}</span>Câu hỏi nghe hiểu</h3>${testBlock(P,key)}</div></div>${nx("speak","Nói")}`;
 }else if(TP.tab==="speak"){
  const sup=!!SRC;
  h=`<div class="intro">${mam("happy")}<p>Bấm <b>Nghe mẫu</b>, nhìn phiên âm IPA, rồi bấm <b>Ghi âm & chấm điểm</b> và đọc to câu đó. Máy so từng từ bạn nói với câu mẫu và cho điểm độ chính xác.${sup?"":" Trình duyệt này không có nhận diện giọng nói, nên sẽ dùng chế độ dự phòng."}</p></div>
  <div class="spl">${T.p.map((p,i)=>`<div class="spc2"><div class="sph"><span class="qn">${i+1}</span><div><b>${esc(p[0])}</b><span class="ipa">${SIPA[p[0]]||""}</span><small>${esc(p[1])}</small></div></div>
   <div class="row" style="justify-content:flex-start;margin-top:10px"><button class="btn" data-act="say" data-s="${esc(p[0])}">${SPK} Nghe mẫu</button><button class="btn" data-act="slow" data-s="${esc(p[0])}">0.6× Chậm</button><button class="btn pri recb" data-act="rec" data-i="${i}">${ic("spk")}<span>Ghi âm & chấm điểm</span></button></div>
   <small class="sps" id="sps-${i}"></small>
   <div class="spf" id="spf-${i}" hidden><p class="spm"></p><p class="ptip" style="margin:4px 0!important">Chế độ dự phòng: bấm vào ô dưới, dùng nút micro trên bàn phím điện thoại để đọc câu (bàn phím tự đổi giọng nói thành chữ), hoặc gõ lại đúng những gì bạn vừa nói. Rồi bấm Chấm điểm.</p><div class="row" style="justify-content:flex-start;margin:0"><input class="tin" id="spi-${i}" placeholder="Câu bạn vừa nói…" style="flex:1 1 220px;width:auto"><button class="btn pri" data-act="spcheck" data-i="${i}">Chấm điểm</button></div></div>
   <div id="spr-${i}"></div></div>`).join("")}</div>
  <h3 class="sec"><span style="background:var(--org)">${ic("head")}</span>Trả lời câu hỏi</h3><div class="slv">${T.sk.map((x,i)=>`<div class="slq"><div class="slh"><span class="qn">${i+1}</span><b>${x[0]}</b>${sayBtns(x[0])}<button class="btn tm" data-act="timer" data-s="45" data-l="45 giây">45 giây</button></div><div class="frame"><small>Khung trả lời</small>${x[1]}</div><details class="samp"><summary>Xem câu mẫu</summary><p>${x[2]}</p>${sayBtns(x[2])}</details></div>`).join("")}</div>${nx("write","Viết")}`;
 }else if(TP.tab==="write"){
  const W=T.wr,dr=S.tw[T.id]||"",chips=[...T.w.map(w=>w[0]),...(LINK_BY[T.lv]||[])];
  h=`<div class="prompt"><small>Đề viết · tối thiểu ${W.min} từ</small><p>${W.p}</p></div>
  <div class="crit">${W.tips.map((x,i)=>`<div class="cr" style="background:var(--${["blu","grn","pnk"][i%3]})"><b>Gợi ý ${i+1}</b><p>${x}</p></div>`).join("")}</div>
  <div class="wbar"><span id="wcnt" class="lst${(dr.match(/[A-Za-z][A-Za-z'-]*/g)||[]).length>=W.min?" okc":""}">${(dr.match(/[A-Za-z][A-Za-z'-]*/g)||[]).length} / ${W.min} từ</span><button class="btn" data-act="timer" data-s="${W.min>=200?2400:W.min>=100?1200:600}" data-l="Bấm giờ">Bấm giờ</button></div>
  <div class="wchips"><small>Bấm để chèn vào bài:</small>${chips.map(c=>`<button class="wchip" data-act="wins" data-w="${esc(c)}">${esc(c)}</button>`).join("")}</div>
  <textarea id="twx" class="wtx" placeholder="Viết bài ở đây. Bài nháp được tự lưu.">${esc(dr)}</textarea>
  <div class="row" style="justify-content:flex-start"><button class="btn pri" data-act="wself" aria-expanded="${!!TP.self}">${TP.self?"Ẩn tự kiểm tra & bài mẫu":"Tự kiểm tra & xem bài mẫu"}</button></div>
  <div id="wselfp"${TP.self?"":" hidden"}><div class="selfg"><div class="cardx"><h3 style="margin-bottom:8px">Tự kiểm tra ngữ pháp</h3><div class="chk">${checklist(T.lv).map((c,i)=>`<label><input type="checkbox" class="cki"> <span>${c}</span></label>`).join("")}</div><p class="ptip" id="ckn" style="margin:8px 0 0!important">Đánh dấu từng mục sau khi đã soát lại bài.</p><div id="wres"></div></div>
  <div class="cardx"><h3 style="margin-bottom:8px">Bài mẫu ${T.lv==="C1"?"C1 (band 7.5+)":"cấp "+T.lv}</h3><p style="white-space:pre-line;line-height:1.75;margin:0">${esc(W.m)}</p><div class="row" style="justify-content:flex-start">${sayBtns(W.m.split("\n")[0])}</div></div></div></div>${nx("idiom","Thành ngữ")}`;
 }else if(TP.tab==="idiom"){
  h=`<div class="intro">${mam("happy")}<p>Thành ngữ giúp bạn nói tự nhiên hơn và tăng điểm Lexical Resource trong IELTS Speaking. Trong bài viết học thuật nên hạn chế dùng.</p></div><div class="idgrid">${T.idm.map(x=>`<div class="idd"><b>${esc(x[0])}</b><p style="margin:4px 0">${esc(x[1])}</p><div class="ex" style="color:var(--ink)">${sayBtns(x[2])}<span><i>${esc(x[2])}</i></span></div></div>`).join("")}</div><div class="row" style="justify-content:flex-start"><button class="btn" data-act="idioms">Xem thư viện ${allIdioms().length} thành ngữ</button><button class="btn pri" data-act="ttab" data-t="quiz">Tiếp: Bài tập →</button></div>`;
 }else{
  h=`<div class="intro">${mam("happy")}<p>Bài tập tổng hợp cả chủ đề, đi từ dễ đến khó: từ vựng, phiên âm, nối từ, thành ngữ, dịch câu, sắp xếp câu và gõ từ.</p></div><div id="pquiz"></div>`;
 }
 b.innerHTML=h;
 if($("pquiz")){if(!Z.p||Z.p.tid!==T.id){Z.p=buildTopicQuiz(T);Z.p.tid=T.id}draw("p")}
 const tw=$("twx");if(tw){tw.oninput=()=>{const n=(tw.value.match(/[A-Za-z][A-Za-z'-]*/g)||[]).length;$("wcnt").textContent=n+" / "+T.wr.min+" từ";$("wcnt").classList.toggle("okc",n>=T.wr.min);if(tw.value.trim())S.tw[T.id]=tw.value;else delete S.tw[T.id];save()};if(TP.self&&tw.value.trim().length>20)$("wres").innerHTML=analyze(tw.value,false,T.wr.min)}
 document.querySelectorAll(".cki").forEach(c=>c.onchange=()=>{const all=document.querySelectorAll(".cki"),n=[...all].filter(x=>x.checked).length;$("ckn").textContent=n===all.length?"Tuyệt! Bạn đã soát xong mọi mục.":`Đã soát ${n}/${all.length} mục.`;if(n===all.length){sGood();confetti(lastXY[0],lastXY[1],24)}});
 document.querySelectorAll(".fbi").forEach(inp=>inp.oninput=()=>{(FB[T.id]=FB[T.id]||{})[inp.id.slice(3)]=inp.value});
}
