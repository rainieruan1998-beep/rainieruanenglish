/* ---------- 38 chuyên đề ngữ pháp theo 4 tầng (khung của Rainie) – gom cấu trúc từ kho ---------- */
const CD38T=["Tầng A0–A1 · Nền tảng","Tầng A2–B1 · Kết nối & Mở rộng","Tầng B2 · Trung cao cấp & Linh hoạt cấu trúc","Tầng C1 · Học thuật & Tinh tế sắc thái"];
const CD38=[
[0,"Bảng chữ cái, Phát âm IPA & Trọng âm cơ bản","Từ loại cơ bản|dịch chuyển trọng âm|Số thứ tự","",1],
[0,"Danh từ (Đếm được/Không đếm được, Số ít/Số nhiều) & Mạo từ (a, an, the)","Danh từ số|Danh từ đếm|đếm được|Mạo từ|Số đếm \\+ danh từ|Danh từ ghép \\(|Danh từ tập hợp|Danh từ có -s","2,3,12"],
[0,"Đại từ (Nhân xưng, Sở hữu, Phản thân, Chỉ định)","^Đại từ|this / that|Tính từ sở hữu|Whose \\+ N|phản thân","1"],
[0,"Động từ To be & Động từ thường ở Hiện tại đơn","Động từ to be|Hiện tại đơn(?! hay)|Câu hỏi Yes/No với to be|Câu hỏi Wh- với|have / has|How \\+ be|Where / Who \\+ be","0,4"],
[0,"Trạng từ chỉ tần suất & Giới từ chỉ thời gian, nơi chốn (in, on, at)","tần suất|Giới từ thời gian|Giới từ nơi chốn|in / on / under|Ngày tháng: on|Giới từ chỉ chuyển động","8"],
[0,"Thì Hiện tại tiếp diễn (Present Continuous)","Hiện tại tiếp diễn|Hiện tại đơn hay hiện tại tiếp diễn","5"],
[0,"Thì Quá khứ đơn (Past Simple – có quy tắc & bất quy tắc)","Past Simple|Quá khứ đơn|Quá khứ của to be|There was|… ago|when \\+ quá khứ","9"],
[0,"Thì Tương lai đơn (Will) & Tương lai gần (Be going to)","will|be going to|Tương lai đơn|Hiện tại tiếp diễn cho kế hoạch|be about to|Thì tương lai trong lịch trình","10"],
[0,"Động từ khuyết thiếu cơ bản (Can, Could, Must, Have to, Should)","^can|can / could|must vs|have to|should / shouldn't|might / may|had better|Modal Verbs of Obligation|need to|be able to","7"],
[1,"Cấu tạo từ (Word Form): Tiền tố & Hậu tố cơ bản (N, V, Adj, Adv)","^Word Form: (hậu tố chỉ|tạo tính từ|tiền tố phủ định un|danh từ trừu tượng|danh từ chỉ sự việc|tiền tố re-|hậu tố tính từ|tiền tố phủ định il|động từ hóa|phân biệt danh từ)|Từ loại sau mạo từ|Danh từ chỉ người vs vật",""],
[1,"Tính từ (đuôi -ed/-ing, trật tự tính từ) & Trạng từ cách thức","-ed và -ing|Thứ tự tính từ|Trạng từ cách thức|Tính từ ghép|Tính từ đứng trước|Tính từ \\+ to V|Tính từ sau động từ nối|Trạng từ đứng giữa|Phân từ làm tính từ",""],
[1,"Câu so sánh (So sánh bằng, So sánh hơn, So sánh nhất)","So sánh|Comparatives|less / the least|the same as|like vs as|prefer A to B","11"],
[1,"Thì Hiện tại hoàn thành & Phân biệt với Quá khứ đơn","Hiện tại hoàn thành(?! tiếp)|Present Perfect(?! Cont)|recently / so far|Hỏi kinh nghiệm","14"],
[1,"Thì Quá khứ tiếp diễn & Quá khứ hoàn thành","Quá khứ tiếp diễn|Quá khứ hoàn thành(?! tiếp)|by the time|while \\(trong khi","15"],
[1,"Danh động từ (V-ing) & Động từ nguyên mẫu (To-V)","Gerunds|to V / V-ing|Danh động từ|stop / remember|try \\+ to V|regret \\+|mean \\+ to V|go on \\+|start / begin|to V chỉ mục đích|after / before \\+ V-ing|\\[V-ing & to V\\]","13"],
[1,"Câu bị động cơ bản (Passive Voice ở các thì thông dụng)","^Bị động (hiện tại|quá khứ đơn|với động từ khuyết thiếu$|với get|khi mô tả)|Passive Voice|Câu bị động trong","17"],
[1,"Câu điều kiện (Conditionals loại 0, 1, 2)","loại 0|loại 1|loại 2|unless|in case|If I were|even if|Mệnh đề thời gian tương lai","16"],
[1,"Mệnh đề quan hệ cơ bản (who, whom, which, that, whose)","Mệnh đề quan hệ (who|với whose|không xác định)|whom \\(tân ngữ|Trạng từ quan hệ why|Đại từ quan hệ trong TOEIC","18"],
[1,"Câu tường thuật (câu kể, câu hỏi, câu mệnh lệnh)","Reported|Tường thuật|Động từ tường thuật","19"],
[1,"Lượng từ (some, any, much, many, a few, a little, plenty of…)","\\[Lượng từ\\]|plenty of|Tính từ chỉ số lượng|Danh từ số lượng","12"],
[2,"Các thì hoàn thành & tiếp diễn nâng cao (HTHT tiếp diễn, Tương lai tiếp diễn/hoàn thành)","Hiện tại hoàn thành tiếp diễn|HTHT tiếp diễn|Tương lai tiếp diễn|Tương lai hoàn thành|Quá khứ hoàn thành tiếp diễn|Tương lai trong quá khứ",""],
[2,"Động từ khuyết thiếu quá khứ chỉ suy đoán / tiếc nuối (Must/Might/Should/Could have + V3)","khuyết thiếu hoàn thành|Suy đoán|needn't have|supposed to \\(lẽ ra đã|would have liked|Động từ nguyên mẫu hoàn thành|Bị động với động từ khuyết thiếu quá khứ","21"],
[2,"Câu điều kiện loại 3 & Câu điều kiện hỗn hợp","loại 3|hỗn hợp|Mixed|Suppose","20"],
[2,"Câu ước (Wish / If only) & Giả định cơ bản (It's time, Would rather)","[Ww]ish|It's \\(high|would rather|as if|Câu giả định & It's high","24"],
[2,"Câu bị động nâng cao (It is said that…, Have/Get sth done)","Bị động khách quan|Thể sai khiến|Having been \\+ V3|make / require|Phân từ bị động|Bị động hiện tại hoàn thành|Bị động quá khứ hoàn thành|Bị động hiện tại tiếp diễn","17"],
[2,"Mệnh đề quan hệ nâng cao (Giới từ + whom/which, rút gọn mệnh đề quan hệ)","Giới từ \\+ which|Rút gọn mệnh đề quan hệ|which thay cho cả|Mệnh đề quan hệ không xác định","18"],
[2,"Mệnh đề trạng ngữ tương phản, nguyên nhân, mục đích (Although, Despite, In order that…)","Although|[Dd]espite|in spite|whereas|so that|in order|because of|due to|as a result of|for fear|even though|now that|so \\+ adj / such|in view of|thanks to",""],
[2,"Câu hỏi đuôi (Tag Questions) & Hòa hợp Chủ ngữ – Động từ","Câu hỏi đuôi|Sự hòa hợp|Danh từ tập hợp|Danh từ có -s nhưng số ít|Neither of / None of",""],
[2,"Cụm động từ (Phrasal Verbs) & Giới từ đi kèm tính từ / danh từ / động từ","\\[Cụm động từ\\]|\\[Giới từ đi kèm\\]|Tính từ \\+ giới từ|Động từ \\+ giới từ|Giới từ sau tính từ",""],
[3,"Đảo ngữ (trạng từ phủ định, Not only… but also, So/Such… that)","Đảo ngữ (với Never|Not only|Not until|với Little|với So|trạng ngữ)|Hardly|No sooner|Only after|Under no|Cụm “not only","22"],
[3,"Đảo ngữ câu điều kiện (Had, Were, Should đứng đầu câu)","Đảo ngữ điều kiện|Were it not|Câu điều kiện trong thư thương mại|Điều kiện ngụ ý|were to \\+ V","22"],
[3,"Thức giả định học thuật (suggest / insist / vital that + S + V nguyên thể)","Câu giả định|Subjunctive|giả định cố định|It is \\+ adj \\+ that|Come what may|Suffice it|lest","24"],
[3,"Mệnh đề phân từ (V-ing, V-ed, Having + V3)","Mệnh đề phân từ|Rút gọn mệnh đề trạng ngữ|Mệnh đề rút gọn|If / When \\+ V3|Rút gọn mệnh đề quan hệ trong thông báo",""],
[3,"Câu chẻ & Cấu trúc nhấn mạnh (It is… that, What… is)","Câu chẻ|Cleft|Nhấn mạnh|All / The only thing|Fronting|Phủ định kép","23"],
[3,"Danh từ hóa (Nominalisation) cho văn phong C1","Danh từ hóa|Danh từ trừu tượng sau động từ|Cụm danh từ phức|Word Form: (tổng ôn|biến thể|sắc thái|tiền tố học thuật|cặp từ)",""],
[3,"So sánh kép & So sánh nâng cao (The more… the more, far/considerably + so sánh hơn)","So sánh kép|Càng ngày càng|far / much|considerably|so sánh học thuật|as \\+ adj \\+ a \\+ N|So sánh nhất với",""],
[3,"Mệnh đề nhượng bộ nâng cao (Albeit, Notwithstanding, Much as, No matter…)","albeit|notwithstanding|Much as|no matter|Try as I might|Adj \\+ though|Though / Although \\+ adj|Be it|Be that as it may|Admittedly|for all \\+ N|Nhượng bộ trong tranh luận",""],
[3,"Văn phong trang trọng, Lược bỏ (Ellipsis) & Phép thay thế (Substitution)","Tỉnh lược|Cụm giới từ trang trọng|whereby|inasmuch|insofar|Cấu trúc song song|Câu chủ đề|in the event|Bị động với chủ ngữ là to V",""]];
let CDS={tab:"cd",i:null,qz:null,a:{}};
function cdItems(k){const re=new RegExp(CD38[k][2]),G=KB().g.filter(x=>!x.dup);const L0=["A0","A1","A2","B1","B2","C1"];
 return G.filter(x=>(CD38[k][0]===4)===(x.lv==="C2")&&re.test(x.n+" ["+x.cat+"]")).sort((a,b)=>L0.indexOf(a.lv)-L0.indexOf(b.lv)).slice(0,28)}
function cdHome(){let h=`<div class="intro">${mam("calm")}<p><b>${CD38.length} chuyên đề</b> chia ${CD38T.length} tầng theo khung CEFR. Mỗi chuyên đề gom đầy đủ các cấu trúc liên quan trong kho (công thức tô màu, lỗi người Việt hay mắc, câu kiểm tra), kèm <b>bài luyện 10 câu trộn</b>.</p></div>`;
 CD38T.forEach((tn,ti)=>{h+=`<h3 class="sec"><span style="background:var(--${["grn","blu","pur","org","pnk"][ti]})">${ic("gram")}</span>${tn}</h3><div class="grg">`+CD38.map((c,k)=>[c,k]).filter(([c])=>c[0]===ti).map(([c,k])=>{const n=cdItems(k).length,s=(S.cd38||{})[k];return `<button class="grc gtc" data-act="cdopen" data-i="${k}"><b>${esc(c[1])}</b><span class="grm">${n} cấu trúc${s!=null?` · <b class="${s>=8?"ok":""}">${s}/10</b>`:""}</span></button>`}).join("")+`</div>`});return h}
function cdQuiz(k){const it=cdItems(k).filter(x=>x.q&&x.q.length),pool=[];it.forEach(x=>x.q.forEach(q=>pool.push([q,x.n])));for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}return pool.slice(0,10)}
function cdOpen(k){const c=CD38[k],it=cdItems(k),gts=c[3]?c[3].split(",").map(Number):[];const Q=CDS.qz||[];const A=CDS.a,nA=Object.keys(A).length,ok=Q.filter((q,i)=>A[i]===q[0][2]).length;
 return `<div class="intro">${mam("happy")}<p>Chuyên đề <b>${k+1}/38</b> · ${esc(CD38T[c[0]])}. Gồm <b>${it.length} cấu trúc</b> từ kho, sắp theo cấp độ.</p></div>
 <div class="row" style="justify-content:flex-start;flex-wrap:wrap">${c[4]?`<button class="btn" data-act="cdlab">🔊 Lộ trình phát âm 9 bài (IPA Lab)</button>`:""}${gts.map(g=>`<button class="btn" data-act="gtopen" data-i="${g}">📖 Bài học chi tiết: ${esc(GT25[g][1])}</button>`).join("")}<button class="btn pri" data-act="cdqz">🎯 Luyện 10 câu trộn</button></div>
 ${Q.length?`<div class="card gtcard mkcard"><h3>🎯 Luyện tập ${Q.length} câu</h3>${Q.map((qq,i)=>{const q=qq[0],d=A[i]!=null;return `<div class="gtq"><p><b>${i+1}.</b> ${esc(q[0])}</p><div class="gto">${q[1].map((o,j)=>`<button class="gtopt${d?(j===q[2]?" ok":A[i]===j?" no":""):""}" ${d?"disabled":""} data-act="cda" data-i="${i}" data-j="${j}">${esc(o)}</button>`).join("")}</div>${d?`<div class="fb ${A[i]===q[2]?"ok":"no"}"><b>${A[i]===q[2]?"Chính xác!":"Chưa đúng."}</b> ${esc(q[3])} <small>(${esc(qq[1])})</small></div>`:""}</div>`}).join("")}${nA===Q.length?`<div class="fb ${ok>=8?"ok":"no"}"><b>Kết quả: ${ok}/${Q.length}</b></div><div class="row"><button class="btn" data-act="cdqz">Làm bộ câu khác</button></div>`:""}</div>`:""}
 ${roleLegend()}<div class="kgrid k-g">${it.map((x,i)=>cardG(x,i)).join("")}</div>`}
function cdRender(){const b=$("lbody");const NG=KB().g.filter(x=>!x.dup).length;
 $("tabs").innerHTML=`<button class="tab${CDS.tab==="cd"?" on":""}" data-act="cdtab" data-t="cd"><span class="n">${ic("list")}</span>${CD38.length} chuyên đề theo tầng</button><button class="tab${CDS.tab==="gt"?" on":""}" data-act="cdtab" data-t="gt"><span class="n">${ic("book")}</span>25 bài học chi tiết</button><button class="tab" data-act="hq-gram"><span class="n">${ic("gram")}</span>Tất cả ${NG} cấu trúc</button>`;
 if(CDS.i!=null){$("ltitle").textContent=CD38[CDS.i][1];$("lprog").innerHTML=`<button class="chip" data-act="cdback">← ${CD38.length} chuyên đề</button>`;b.innerHTML=cdOpen(CDS.i)}
 else{$("ltitle").textContent=`Ngữ pháp: ${CD38.length} chuyên đề · ${NG} cấu trúc`;const d=Object.keys(S.cd38||{}).length;$("lprog").innerHTML=`<span class="lst">${d}/${CD38.length} chuyên đề đã luyện</span>`;b.innerHTML=cdHome()}}
const _gtView0=gtView;gtView=function(){_gtView0();try{if(GTS.id==null&&!GTS.mix&&CDS.tab==="cd")cdRender();else if(GTS.id==null&&!GTS.mix){const tb=$("tabs");tb.innerHTML=`<button class="tab" data-act="cdtab" data-t="cd"><span class="n">${ic("list")}</span>${CD38.length} chuyên đề theo tầng</button><button class="tab on"><span class="n">${ic("book")}</span>25 bài học chi tiết</button><button class="tab" data-act="hq-gram"><span class="n">${ic("gram")}</span>Tất cả cấu trúc</button>`}}catch(e){console.error(e)}};
function cdAct(a,t){
 if(a==="cdtab"){CDS.tab=t.dataset.t;CDS.i=null;GTS.id=null;GTS.mix=false;gtView();scrollTo(0,0);return}
 if(a==="cdopen"){CDS.i=+t.dataset.i;CDS.qz=null;CDS.a={};cdRender();scrollTo(0,0);return}
 if(a==="cdback"){CDS.i=null;cdRender();scrollTo(0,0);return}
 if(a==="cdlab"){LAB.tab="path";labView();scrollTo(0,0);return}
 if(a==="cdqz"){CDS.qz=cdQuiz(CDS.i);CDS.a={};cdRender();const c=document.querySelector("#lbody .gtcard");if(c)c.scrollIntoView({block:"start"});return}
 if(a==="cda"){const i=+t.dataset.i,j=+t.dataset.j,q=CDS.qz[i][0];if(CDS.a[i]!=null)return;CDS.a[i]=j;if(j===q[2]){sGood();addXP(1)}else sBad();
  if(Object.keys(CDS.a).length===CDS.qz.length){const ok=CDS.qz.filter((qq,k)=>CDS.a[k]===qq[0][2]).length;S.cd38=S.cd38||{};S.cd38[CDS.i]=Math.max(S.cd38[CDS.i]||0,ok);save();mark();if(ok===CDS.qz.length)sWin()}
  const y=scrollY;cdRender();scrollTo(0,y)}}
