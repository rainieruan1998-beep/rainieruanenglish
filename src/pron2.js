/* ---------- Phát âm đuôi -ed: hướng dẫn chi tiết + bài tập mở rộng ---------- */
const EDW={
 "ɪd":["wanted","needed","decided","started","visited","invited","waited","ended","added","painted","planted","hated","created","attended","shouted","landed","collected","expected","included","protected","repeated","treated","voted","graduated","counted","rested","printed","pretended"],
 "t":["stopped","looked","laughed","washed","watched","helped","worked","kissed","missed","fixed","danced","cooked","jumped","talked","walked","finished","hoped","liked","asked","passed","touched","reached","produced","practised","coughed","mixed","relaxed","dressed","shopped","picked","photographed","brushed"],
 "d":["played","called","lived","cleaned","opened","cried","studied","enjoyed","listened","changed","arrived","closed","moved","loved","believed","smiled","stayed","filled","rained","answered","travelled","damaged","judged","raised","seemed","showed","followed","explained","happened","bathed","breathed","borrowed"]};
const EDWHY={
 fixed:"x đọc /ks/, âm cuối /s/ vô thanh → /t/.",danced:"ce đọc /s/ vô thanh → /t/.",produced:"ce đọc /s/ vô thanh → /t/.",practised:"se ở đây đọc /s/ vô thanh → /t/.",
 laughed:"gh đọc /f/ vô thanh → /t/.",coughed:"gh đọc /f/ vô thanh → /t/.",photographed:"ph đọc /f/ vô thanh → /t/.",mixed:"x đọc /ks/ → /t/.",relaxed:"x đọc /ks/ → /t/.",
 changed:"ge đọc /dʒ/ hữu thanh → /d/.",damaged:"ge đọc /dʒ/ hữu thanh → /d/.",judged:"dge đọc /dʒ/ hữu thanh → /d/.",raised:"se ở đây đọc /z/ hữu thanh → /d/.",closed:"se đọc /z/ hữu thanh → /d/.",
 bathed:"the đọc /ð/ hữu thanh → /d/.",breathed:"the đọc /ð/ hữu thanh → /d/.",played:"Tận cùng nguyên âm /eɪ/ → /d/.",stayed:"Tận cùng nguyên âm → /d/.",cried:"Tận cùng nguyên âm /aɪ/ → /d/.",studied:"Tận cùng nguyên âm /i/ → /d/.",
 showed:"Tận cùng nguyên âm /əʊ/ → /d/.",followed:"Tận cùng nguyên âm → /d/.",borrowed:"Tận cùng nguyên âm → /d/.",enjoyed:"Tận cùng nguyên âm /ɔɪ/ → /d/.",answered:"Âm cuối /ə/ (hoặc /r/) hữu thanh → /d/."};
const edWhy=(w,k)=>EDWHY[w]||(k==="ɪd"?"Gốc tận cùng bằng âm /t/ hoặc /d/ → thêm âm tiết /ɪd/.":k==="t"?"Âm cuối của gốc là âm vô thanh → /t/.":"Âm cuối của gốc là âm hữu thanh → /d/.");
const EDK=["t","d","ɪd"];
const edOf=w=>EDK.find(k=>EDW[k].includes(w));
const edShuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let EDX=null;
const edNew=()=>{
 const sort=edShuf([...edShuf(EDW["ɪd"]).slice(0,4),...edShuf(EDW.t).slice(0,4),...edShuf(EDW.d).slice(0,4)]);
 const odd=[];for(let i=0;i<6;i++){const ks=edShuf(EDK),a=ks[0],b=ks[1];const three=edShuf(EDW[a]).slice(0,3),one=edShuf(EDW[b])[0];const opts=edShuf([...three,one]);odd.push({o:opts,a:opts.indexOf(one),k:b,base:a})}
 EDX={sort,sa:{},odd,oa:{}}};
const edSentences=[["I <u>walked</u> to school and <u>waited</u> for my friend.","walked /t/ · waited /ɪd/"],["She <u>cleaned</u> the room and <u>washed</u> the dishes.","cleaned /d/ · washed /t/"],["We <u>visited</u> Hue and <u>stayed</u> there for three days.","visited /ɪd/ · stayed /d/"],["He <u>looked at</u> the map and <u>laughed</u>.","looked at → /lʊk tæt/ (nối âm) · laughed /t/"],["They <u>decided</u> to <u>move</u> — they <u>moved</u> last year.","decided /ɪd/ · moved /d/"]];
const edBox=()=>{if(!EDX)edNew();const S1=EDX.sa,S2=EDX.oa;const n1=Object.keys(S1).length,ok1=Object.entries(S1).filter(([w,k])=>edOf(w)===k).length,n2=Object.keys(S2).length,ok2=EDX.odd.filter((q,i)=>S2[i]===q.a).length;
 return `<div class="card gtcard mkcard edx" id="edxbox"><h3>🧩 Bài tập thêm · đuôi -ed</h3>
 <p class="gtu">Mỗi lần bấm <b>“Đổi bộ khác”</b> sẽ có bộ từ mới (kho ${EDW.t.length+EDW.d.length+EDW["ɪd"].length} từ). Trả lời đúng được giọt nước tưới cây.</p>
 <h4 class="edh">Phần 1 · Phân loại: đuôi -ed đọc là gì? <small>${ok1}/${n1} đúng · ${EDX.sort.length} từ</small></h4>
 <div class="edgrid">${EDX.sort.map(w=>{const d=S1[w]!=null,c=edOf(w);return `<div class="edw${d?(S1[w]===c?" ok":" no"):""}"><div class="edwt"><b>${esc(w)}</b>${sayBtns(w)}</div><div class="edo">${EDK.map(k=>`<button class="gtopt${d?(k===c?" ok":k===S1[w]?" no":""):""}" data-edx="s" data-w="${esc(w)}" data-k="${k}"${d?" disabled":""}>/${k}/</button>`).join("")}</div>${d?`<small class="edwhy">${esc(edWhy(w,c))}</small>`:""}</div>`}).join("")}</div>
 <h4 class="edh">Phần 2 · Chọn từ có phần -ed phát âm KHÁC các từ còn lại (dạng đề thi) <small>${ok2}/${n2} đúng</small></h4>
 ${EDX.odd.map((q,i)=>{const d=S2[i]!=null;return `<div class="gtq"><p><b>${i+1}.</b> ${sayBtns(q.o.join(". ")+".")}</p><div class="gto">${q.o.map((o,j)=>`<button class="gtopt${d?(j===q.a?" ok":j===S2[i]?" no":""):""}" data-edx="o" data-i="${i}" data-j="${j}"${d?" disabled":""}>${esc(o)}</button>`).join("")}</div>${d?`<p class="gtex">${S2[i]===q.a?"✅ Đúng!":"❌ Chưa đúng."} <b>${esc(q.o[q.a])}</b> đọc /${q.k}/, ba từ còn lại đọc /${q.base}/. ${esc(edWhy(q.o[q.a],q.k))}</p>`:""}</div>`}).join("")}
 <h4 class="edh">Phần 3 · Đọc to theo câu (bấm loa để nghe, rồi tự đọc lại)</h4>
 <div class="edsen">${edSentences.map(s=>`<div class="prr"><span>${s[0]}</span>${sayBtns(s[0].replace(/<[^>]+>/g,""))}<small>${esc(s[1])}</small></div>`).join("")}</div>
 <div class="row" style="margin-top:12px"><button class="btn pri" data-edx="new">🔄 Đổi bộ khác</button></div></div>`};
{const i=PRON.findIndex(p=>/đuôi -ed/.test(p[1]));if(i>=0){const _r=PRON[i][3];PRON[i][3]=()=>_r()+`
 ${prBox("Cách làm 3 bước","<ol style='margin:0;padding-left:20px;line-height:1.8'><li><b>Bỏ -ed</b> để tìm động từ gốc: stopp<s>ed</s> → stop, danc<s>ed</s> → dance.</li><li><b>Xác định ÂM cuối</b> của gốc (nhìn phiên âm, KHÔNG nhìn chữ cái): stop /stɒp/ → âm cuối /p/; dance /dɑːns/ → âm cuối /s/.</li><li><b>Áp quy tắc</b>: /t/ hoặc /d/ → /ɪd/ · âm vô thanh → /t/ · âm hữu thanh và nguyên âm → /d/.</li></ol>")}
 ${prBox("Mẹo nhớ","<ul><li><b>/ɪd/</b>: gốc tận cùng bằng <b>t</b> hoặc <b>d</b> (nhớ “<b>T</b>iền <b>Đ</b>ô”). Đây là trường hợp DUY NHẤT thêm một âm tiết: want (1 âm tiết) → wan-ted (2 âm tiết).</li><li><b>/t/</b>: sau các âm vô thanh, nhớ câu “<b>K</b>hi <b>S</b>ang <b>S</b>ông <b>Ph</b>ải <b>Ch</b>ờ <b>Th</b>u <b>Ph</b>í” = /k/, /s/, /ʃ/ (sh), /p/, /tʃ/ (ch), /θ/ (th), /f/ (f, gh, ph).</li><li><b>/d/</b>: tất cả các trường hợp còn lại (âm hữu thanh như /b g v z m n l r/ và mọi nguyên âm).</li><li>Thử nhanh vô thanh hay hữu thanh: đặt tay lên cổ họng, đọc kéo dài “sssss” (không rung → vô thanh) rồi “zzzzz” (rung → hữu thanh).</li></ul>")}
 ${prBox("Bẫy chính tả hay gặp",prEx([["fixed","/fɪkst/","x đọc /ks/ → /t/","fixed"],["danced","/dɑːnst/","ce đọc /s/ → /t/","danced"],["laughed","/lɑːft/","gh đọc /f/ → /t/","laughed"],["changed","/tʃeɪndʒd/","ge đọc /dʒ/ hữu thanh → /d/","changed"],["played","/pleɪd/","y cuối là nguyên âm → /d/","played"],["breathed","/briːðd/","th ở đây là /ð/ hữu thanh → /d/","breathed"]]))}
 ${prBox("Cùng chữ, khác cách đọc",prEx([["learned (v) – a learned man","/lɜːnd/ – /ˈlɜːnɪd/","đã học – uyên bác","I learned. A learned man."],["aged 30 – an aged man","/eɪdʒd/ – /ˈeɪdʒɪd/","30 tuổi – người già","aged thirty. an aged man."],["blessed (v) – blessed (adj)","/blest/ – /ˈblesɪd/","đã ban phước – thiêng liêng","blessed."]]))}
 ${prBox("Khi nói nhanh: nối âm & nuốt âm","<ul><li>-ed + từ bắt đầu bằng <b>nguyên âm</b>: nối sang từ sau, ví dụ <i>looked at</i> → /lʊk tæt/, <i>cleaned up</i> → /kliːn dʌp/.</li><li>-ed + từ bắt đầu bằng <b>phụ âm</b>: /t/ /d/ rất nhẹ, gần như chỉ ngậm lại, ví dụ <i>walked to school</i>, <i>played football</i>. Nhưng đừng bỏ hẳn, vì người nghe sẽ hiểu thành hiện tại.</li><li>Người Việt hay mắc 2 lỗi ngược nhau: <b>thêm âm tiết</b> (stopped → “stóp-pét”) và <b>bỏ mất đuôi</b> (worked → “wơk”).</li></ul>")}
 ${edBox()}`}}
document.addEventListener("click",e=>{const t=e.target.closest("[data-edx]");if(!t)return;e.preventDefault();e.stopPropagation();const box=document.getElementById("edxbox");if(!EDX)edNew();
 const m=t.dataset.edx;
 if(m==="s"){const w=t.dataset.w;if(EDX.sa[w]!=null)return;EDX.sa[w]=t.dataset.k;if(edOf(w)===t.dataset.k){sGood();try{addXP(1)}catch(_){}}else sBad();if(typeof canSpeak!=="undefined"&&canSpeak)speak(w)}
 else if(m==="o"){const i=+t.dataset.i,j=+t.dataset.j,q=EDX.odd[i];if(EDX.oa[i]!=null)return;EDX.oa[i]=j;if(j===q.a){sGood();try{addXP(1)}catch(_){}}else sBad()}
 else if(m==="new"){edNew()}
 if(box){const y=window.scrollY;box.outerHTML=edBox();window.scrollTo(0,y)}},true);
{const st=document.createElement("style");st.textContent=`.edx .edh{margin:16px 0 8px;font-size:15px;display:flex;gap:8px;align-items:baseline;flex-wrap:wrap}.edx .edh small{font-weight:600;color:var(--mute,#6b6b6b)}
.edgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px}
.edw{border:1.5px solid var(--line,rgba(0,0,0,.1));border-radius:14px;padding:10px 12px;background:var(--surf)}.edw.ok{border-color:var(--ok);background:var(--okbg)}.edw.no{border-color:var(--bad);background:var(--badbg)}
.edwt{display:flex;align-items:center;gap:6px;margin-bottom:8px;flex-wrap:wrap}.edwt b{font-size:17px;margin-right:auto}
.edo{display:flex;gap:6px;flex-wrap:wrap}.edo .gtopt{padding:6px 12px;min-height:36px}
.edwhy{display:block;margin-top:6px;font-size:12.5px;line-height:1.4;color:var(--ink);opacity:.8}
.edsen .prr span u{text-decoration:none;background:color-mix(in srgb,var(--yel,#fde68a) 70%,transparent);border-radius:4px;padding:0 3px;font-weight:700}`;document.head.appendChild(st)}
