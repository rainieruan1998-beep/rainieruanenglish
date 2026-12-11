/* ================= Giao diện mới cho phần Ngữ pháp: công thức tổng quát dạng thẻ màu, mổ xẻ ví dụ theo từ loại,
   lỗi người Việt hay mắc & ghi nhớ nhanh. Dùng cho mọi bài (bài 5 phần LX và bài tự sinh). ================= */
const G2C={s:["#2563eb","#fff"],v:["#059669","#fff"],be:["#0d9488","#fff"],adj:["#7c3aed","#fff"],adv:["#ea580c","#fff"],n:["#2563eb","#fff"],x:["#334155","#e2e8f0"],w:["#475569","#fff"]};
function g2Kind(t){const s=t.trim(),l=s.toLowerCase();
 if(/^s\b|^s\(|chủ ngữ|người cảm nhận|tác nhân/i.test(s))return "s";
 if(/^(be|am|is|are|was|were|been|being)\b|am\s*\/\s*is|is\s*\/\s*are|to be/i.test(l))return "be";
 if(/adj|tính từ/i.test(s))return "adj";
 if(/adv|trạng từ|-ly\b/i.test(s))return "adv";
 if(/^(v|v-ing|v3|v-ed|v2|v1|ved|to v|v nguyên|do|does|did|have|has|had|will|would|can|could|should|must|may|might|shall|aux)\b|động từ|trợ động/i.test(s))return "v";
 if(/^(n|o)\b|^n\(|danh từ|tân ngữ|noun|cụm danh/i.test(s))return "n";
 return "x"}
const GX_ROLE={S:"s",V:"v",AUX:"be",O:"n",C:"x"};
const gxChip=(t,k)=>{const [bg,fg]=G2C[k||g2Kind(t)];return `<span class="gxtok" style="background:${bg};color:${fg}">${esc(t)}</span>`};
function gxPlain(r){/* hàng không có dấu + : "Nhãn: a few (vài) N số nhiều" → nhãn + thẻ màu + ghi chú */
 let lab="",c=r;const m=r.match(/^([^:()]{2,24}):\s*(.+)$/);if(m){lab=m[1];c=m[2]}
 const out=[];c.split(/(\([^)]*\))/).forEach(seg=>{seg=seg.trim();if(!seg)return;if(/^\(/.test(seg)){out.push(`<i class="gxnote">${esc(seg)}</i>`);return}
  seg.split(/\s+(?=(?:N|V|S|O|Adj|Adv|V-ing|V3|to V|danh từ|động từ|tính từ)\b)/).forEach((q,j)=>{if(j)out.push(`<i class="gxplus">+</i>`);out.push(gxChip(q))})});
 return `<div class="gxfr">${lab?`<small class="gxrl">${esc(lab)}</small>`:""}${out.join("")}</div>`}
function gxRows(rows){return rows.slice(0,5).map(([lab,parts])=>`<div class="gxfr">${lab?`<small class="gxrl">${esc(lab)}</small>`:""}${(parts||[]).map((p,i)=>(i?`<i class="gxplus">+</i>`:"")+String(p[0]).replace(/^\+\s*/,"").split(/\s+·\s+/).map(t=>{const m=t.match(/^(.*?)\s*(\([^)]*\))?$/);return gxChip(m[1]||t,GX_ROLE[p[1]]||g2Kind(t))+(m[2]?`<i class="gxnote">${esc(m[2])}</i>`:"")}).join(`<i class="gxplus">/</i>`)).join("")}</div>`).join("")}
function g2Formula(rule){const rows=lecTxt(rule).replace(/^\s*Công thức:\s*/i,"").split(/\s+·\s+|;\s+|\n|\.\s+(?=[A-Z])/).map(r=>r.trim()).filter(Boolean).slice(0,4);
 return rows.map(r=>{if(!/\+/.test(r))return gxPlain(r);
  const parts=r.split(/\s*\+\s*/);const html=[];parts.forEach((p,i)=>{if(i)html.push(`<i class="gxplus">+</i>`);
   p.split(/,\s*/).forEach((q,j)=>{if(j)html.push(`<i class="gxplus">,</i>`);if(!q)return;const k=g2Kind(q),[bg,fg]=G2C[k];html.push(`<span class="gxtok" style="background:${bg};color:${fg}">${esc(q)}</span>`)})});
  return `<div class="gxfr">${html.join("")}</div>`}).join("")}
/* --- nhận diện từ loại đơn giản cho câu ví dụ --- */
const G2W={pron:"i you he she it we they",obj:"me him her us them",det:"a an the some any every each no",poss:"my your his its our their",dem:"this that these those",qt:"few little much many several enough plenty lots all both most",be:"am is are was were be been being",aux:"do does did will would shall should can could may might must have has had",prep:"despite in on at to for from with by of about into onto over under after before during without between through across behind near since until up down off out",conj:"and but or so because although though while when if unless whereas however therefore",num:"one two three four five six seven eight nine ten eleven twelve twenty thirty forty fifty hundred thousand million first second third fourth fifth sixth seventh eighth ninth tenth last",q:"what where when why how who which whose",adv:"very really often always never usually sometimes already yet still just also too quite rather well fast hard soon now then here there today tomorrow yesterday not",adj:"good bad big small happy sad red blue green new old young tired bored boring interesting expensive cheap beautiful nice hot cold busy free late early easy difficult hard important tall short long fast slow rich poor clean dirty full empty great high low kind angry ready sure true wrong right best better worse worst black white yellow pink brown grey gray orange purple dark light warm cool sunny rainy cheap safe dangerous delicious famous friendly lovely ugly lazy funny healthy"};
const G2S={};Object.keys(G2W).forEach(k=>G2W[k].split(" ").forEach(w=>{if(!G2S[w])G2S[w]=k}));
function g2Tag(sent){const raw=(sent.match(/[A-Za-z][A-Za-z'’-]*|\d+|[.,;:!?]/g)||[]);const out=[];let verb=false,subj=false,first=true,n=0,pp=false;
 const NOTLY=/(family|only|friendly|lovely|ugly|early|silly|daily|likely|lonely|holy|jelly|belly|rely|reply|apply|supply|italy|july)$/,NOTADJ=/(hospital|animal|festival|capital|signal|arrival|music|traffic|topic|logic|clinic|panic|picnic|total|interval|tribal)$/;
 for(let i=0;i<raw.length&&n<14;i++){const t=raw[i];if(/^[.,;:!?]$/.test(t)){verb=false;subj=false;first=true;pp=false;continue}
  const w=t.toLowerCase().replace(/’/g,"'"),k=G2S[w],prev=out[out.length-1];let tag;n++;
  const after=prev&&!first?prev:null;
  if(/^\d+$/.test(w))tag=["Số từ","x"];
  else if(k==="pron"&&!verb){tag=["S (Đại từ)","s"];subj=true}
  else if(k==="pron"||k==="obj")tag=["O (Tân ngữ)","n"];
  else if(k==="det")tag=["Mạo từ","w"];
  else if(k==="poss")tag=["TT sở hữu","w"];
  else if(k==="dem")tag=["Từ chỉ định","w"];
  else if(k==="num")tag=["Số từ","x"];
  else if(k==="qt")tag=["Lượng từ","w"];
  else if(k==="be"){tag=["V (To be)","be"];verb=true}
  else if(k==="aux"){if(subj&&!verb&&/^(have|has|had|do|does|did)$/.test(w)&&!(raw[i+1]&&/^[a-z]+(ed|en)$/.test(raw[i+1])&&w.startsWith("ha"))&&!(raw[i+1]&&/^(not|n't)$/.test(raw[i+1])))tag=["V (Động từ)","v"];else tag=["Trợ ĐT","v"];if(tag[0]==="V (Động từ)")verb=true}
  else if(k==="q")tag=["Từ để hỏi","w"];
  else if(k==="conj"){tag=["Liên từ","w"];verb=false;subj=false}
  else if(k==="prep"){tag=["Giới từ","w"];if(!subj)pp=true}
  else if(k==="adv"||(/ly$/.test(w)&&!NOTLY.test(w)))tag=["Adv (Trạng từ)","adv"];
  else if(/^[A-Z]/.test(t)&&!first&&w!=="i")tag=[subj||verb?"N (Danh từ riêng)":"S (Danh từ riêng)",subj||verb?"n":"s"];
  else if(after&&after[2]==="Trợ ĐT"&&/^(have|has|had)$/i.test(after[0])&&/(ed|en|wn|ne|t)$/.test(w)){tag=["V3 (Phân từ II)","v"];verb=true}
  else if(after&&after[1]==="be"&&/ing$/.test(w))tag=["V-ing","v"];
  else if(after&&after[1]==="be"&&/ed$/.test(w))tag=["Adj-ed / V3","adj"];
  else if(k==="adj"||(/(ful|ous|ive|able|ible|less|ish|ic|al)$/.test(w)&&w.length>4&&!NOTADJ.test(w))||(/est$/.test(w)&&w.length>4&&!/(interest|test|rest|forest|guest|west|nest|chest|request|contest|protest|harvest|suggest)$/.test(w)))tag=["Adj (Tính từ)","adj"];
  else if(after&&after[1]==="be"&&!k)tag=["Bổ ngữ (Adj/N)","adj"];
  else if(subj&&!verb){tag=[/ing$/.test(w)&&after&&after[2]==="Trợ ĐT"?"V-ing":"V (Động từ)","v"];verb=true}
  else if(!subj&&!verb&&!pp&&(first||(after&&(/Mạo từ|sở hữu|chỉ định|Số từ|Lượng từ/.test(after[2])||after[1]==="adj")))){tag=[/^[A-Z]/.test(t)&&!first?"S (Danh từ riêng)":"S (Danh từ)","s"];subj=true}
  else if(/^[A-Z]/.test(t))tag=["N (Danh từ riêng)","n"];
  else tag=["N (Danh từ)","n"];
  /* cụm danh từ làm chủ ngữ: mạo từ/tính từ + danh từ ở đầu câu */
  if(tag[1]==="s"&&after&&after[1]==="s"&&after[2]==="S (Danh từ)"){after[2]="Bổ nghĩa";after[1]="w"}
  out.push([t,tag[1],tag[0]]);first=false}
 return out}
function g2PickEx(ex){const ok=ex.filter(e=>e&&e[0]&&!/→|_{2,}|\.\.\.|…/.test(e[0]));const s=(ok.length?ok:ex).slice().sort((a,b)=>Math.abs(lecTxt(a[0]).split(" ").length-7)-Math.abs(lecTxt(b[0]).split(" ").length-7));return s[0]}
const g2Bold=s=>esc(s).replace(/((?:Tính từ|Danh từ|Động từ(?: thường)?|Trạng từ|Chủ ngữ|Tân ngữ|Mệnh đề|Đại từ)(?:\s*\([^)]*\))?)/g,"<b>$1</b>");
function g2View(o){let ex=g2PickEx(o.ex||[]);if((!ex||/→|_{2,}/.test(ex[0]))&&o.mist&&o.mist[0])ex=[o.mist[0][1],ex&&ex[1]&&!/→/.test(ex[1])?ex[1]:""];const T=ex?g2Tag(lecTxt(ex[0])):[];
 const mist=o.mist[0];
 const quick=lecTxt(o.rule).replace(/^\s*Công thức:\s*/i,"").split(/\s+·\s+|;\s+/)[0];
 return `<div class="gx"><h3 class="gxt">${esc(o.name)}</h3>
 <div class="gxlab">Công thức tổng quát</div><div class="gxf">${o.rows?gxRows(o.rows):g2Formula(o.rule)}</div>
 <p class="gxuse">${g2Bold(lecCut(o.use,320))}</p>
 ${gxGloss(o.name+" "+lecTxt(o.rule)+" "+o.use,3,1)}
 ${ex?`<div class="gxex"><div class="gxexh"><span>🔍 Mổ xẻ ví dụ chuẩn (nhận diện từ loại)</span><button class="say" data-act="say" data-s="${esc(lecTxt(ex[0]))}" aria-label="Nghe câu ví dụ">${SPK}</button></div>
  <div class="gxtoks">${T.map(([w,k,l])=>`<span class="gxw"><b class="k-${k}">${esc(w)}</b><small class="k-${k}">${esc(l)}</small></span>`).join("")}</div>
  <p class="gxvi">→ ${esc(lecTxt(ex[1]||""))}</p></div>`:""}
 <div class="gxtwo"><div class="gxbad"><h4>✕ Lỗi người Việt hay mắc</h4>${mist?`<p class="gxs">${esc(mist[0])}</p><p class="gxok">✓ ${esc(mist[1])}</p>${o.why?`<small>${esc(lecCut(o.why,110))}</small>`:""}`:`<small>Đọc kỹ công thức và đặt đúng vị trí từng thành phần trong câu.</small>`}</div>
  <div class="gxgood"><h4>✓ Ghi nhớ nhanh</h4><p class="gxq">${esc(lecCut(quick,90))}</p>${ex?`<small>VD: ${esc(lecCut(ex[0],80))}</small>`:""}</div></div>
 ${(o.ex||[]).length>1?`<details class="gxmore"><summary>Thêm ví dụ (${o.ex.length})</summary><ul class="exl">${o.ex.map(e=>`<li><button class="say" data-act="say" data-s="${esc(lecTxt(e[0]).replace(/.*→ /,""))}" aria-label="Nghe">${SPK}</button><div>${esc(lecTxt(e[0]))}<span>${esc(lecTxt(e[1]))}</span></div></li>`).join("")}</ul></details>`:""}
 ${o.extra?`<div class="gxextra">${o.extra}</div>`:""}
 <button class="btn pri gxgo" data-act="tab" data-t="quiz">✅ Đã hiểu công thức • Bắt đầu luyện tập${o.n?` (${o.n} bài)`:""}</button>
 ${o.card?`<div class="row"><button class="btn" data-act="tab" data-t="card">Ôn Thẻ nhớ trước →</button></div>`:""}</div>`}
/* bài 5 phần (LX) */
{const _lxg=lxGram;lxGram=function(D){try{const un=U();const why=String(D.g[4]||"").replace(/✗[^·]*/g,"").replace(/^[\s·]+|[\s·]+$/g,"");
 return g2View({name:D.g[0],rule:D.g[2],use:D.g[1],ex:D.g[3],mist:lecMistakes(un,D),why:why||D.g[4],n:D.e.length})}catch(e){console.error(e);return _lxg(D)}}}
/* bài tự sinh */
{const _lessonG2=lesson;lesson=function(){_lessonG2.apply(this,arguments);try{if(cur.tab!=="gram")return;const un=U(),lv=L[cur.l];if(LXD[lv.id+"|"+un.t]||LXD["*|"+un.t])return;const g=un.gr||{};
 const more=String(g.more||"");const extra=more.replace(/Lỗi hay gặp:[^<]*(?:<s>.*?<\/s>\s*→\s*<b>.*?<\/b>[^<]*)*/g,"").trim();
 const G0=(()=>{try{const nm=String(un.g).split(/\s\+\s/)[0].trim().toLowerCase();return KB().g.find(x=>(x.gt||x.n).replace(/\s*\(.*?\)\s*$/,"").toLowerCase()===nm||x.n.toLowerCase()===nm)}catch(e){return null}})();
 $("lbody").innerHTML=g2View({rows:G0?(G0.fl?G0.fl:[["",G0.f]]):null,name:un.g,rule:g.rule,use:g.p,ex:g.ex||[],mist:lecMistakes(un,null),why:"",n:(un.q||[]).length?10:0,extra:extra.length>20?extra:"",card:1})}catch(e){console.error(e)}}}


/* ---- 📘 Thuật ngữ: giải thích ngay các khái niệm xuất hiện trong bài (nguyên âm, phụ âm, tân ngữ…) ---- */
const GX_GLOSS=[
 [/nguyên âm|vowel/i,"Nguyên âm","Âm phát ra mà luồng hơi không bị môi, răng, lưỡi cản lại. Chữ viết thường là a, e, i, o, u, nhưng điều quan trọng là ÂM ĐỌC đầu tiên chứ không phải chữ cái: an apple /ˈæpl/, an egg /eɡ/, an hour /ˈaʊə(r)/ (chữ h câm, bắt đầu bằng âm /aʊ/) → dùng an."],
 [/phụ âm|consonant/i,"Phụ âm","Âm phát ra khi luồng hơi bị môi, răng hoặc lưỡi chặn lại, ví dụ /b/, /k/, /t/, /m/, /s/. Chú ý: a university /ˌjuːnɪˈvɜːsəti/ và a European bắt đầu bằng âm /j/; a one-day trip bắt đầu bằng âm /w/ → đều là phụ âm nên dùng a."],
 [/không đếm được|uncountable/i,"Danh từ không đếm được","Danh từ không đếm trực tiếp bằng số, không có dạng số nhiều, không đi với a/an: water, rice, money, information, advice. Muốn đếm phải dùng đơn vị: a glass of water, two pieces of advice."],
 [/(?<!không )đếm được|countable/i,"Danh từ đếm được","Danh từ đếm bằng số được, có số ít và số nhiều: a book → two books, a child → three children."],
 [/số ít/i,"Số ít","Chỉ MỘT người/vật (a cat, the house, she, it). Với thì hiện tại đơn, chủ ngữ số ít (he/she/it) thì động từ thêm -s/-es."],
 [/số nhiều/i,"Số nhiều","Chỉ từ HAI trở lên (cats, children, they, we). Động từ đi với chủ ngữ số nhiều giữ nguyên mẫu ở hiện tại đơn."],
 [/mệnh đề|clause/i,"Mệnh đề","Một cụm có đủ chủ ngữ + động từ: I was tired / because it rained. Một câu có thể gồm nhiều mệnh đề."],
 [/to be|am \/ is \/ are|am\/is\/are/i,"Động từ to be","am / is / are (hiện tại), was / were (quá khứ). Nghĩa 'thì, là, ở', dùng để giới thiệu, miêu tả trạng thái, vị trí. Không đi cùng động từ thường: ✗ I am go."],
 [/động từ thường/i,"Động từ thường","Động từ chỉ hành động: go, eat, play, study. Khi phủ định/hỏi ở hiện tại đơn và quá khứ đơn phải mượn trợ động từ do/does/did."],
 [/trợ động từ|\baux\b/i,"Trợ động từ","Động từ 'phụ' giúp tạo câu hỏi, phủ định, thì: do/does/did, have/has, will, be (trong thì tiếp diễn, bị động)."],
 [/V-ing|danh động từ|gerund/i,"V-ing","Động từ thêm -ing: dùng trong thì tiếp diễn (I am reading) hoặc làm danh từ (Reading is fun)."],
 [/\bV3\b|quá khứ phân từ|past participle|phân từ/i,"V3 (quá khứ phân từ)","Cột thứ ba trong bảng động từ bất quy tắc (go – went – gone) hoặc V-ed với động từ có quy tắc. Dùng cho thì hoàn thành và câu bị động."],
 [/tính từ|\badj\b/i,"Tính từ (Adj)","Từ miêu tả đặc điểm của danh từ: big, happy, beautiful. Đứng trước danh từ (a big house) hoặc sau to be (The house is big)."],
 [/trạng từ|\badv\b/i,"Trạng từ (Adv)","Bổ nghĩa cho động từ, tính từ hoặc cả câu: quickly, very, always. Nhiều trạng từ = tính từ + ly (slow → slowly)."],
 [/mạo từ|article/i,"Mạo từ","a / an (chưa xác định, lần đầu nhắc) và the (đã xác định, người nghe biết là cái nào)."],
 [/đại từ|pronoun/i,"Đại từ","Từ thay cho danh từ: I, you, he, she, it, we, they (chủ ngữ); me, him, her, us, them (tân ngữ)."],
 [/chủ ngữ|\bS\b/,"Chủ ngữ (S)","Người hoặc vật thực hiện hành động hay được nói đến, thường đứng đầu câu: Lan, My brother, They."],
 [/tân ngữ|\bO\b/,"Tân ngữ (O)","Người hoặc vật chịu tác động của động từ, đứng sau động từ: I love music. She calls me."]];
function gxGloss(text,max,lite){const t=String(text||"");const hit=GX_GLOSS.filter(g=>g[0].test(t)&&!(lite&&/Chủ ngữ|Tân ngữ|Đại từ|Mệnh đề/.test(g[1]))).slice(0,max||4);if(!hit.length)return "";
 return `<div class="gxgl"><h4>📘 Thuật ngữ trong bài</h4>${hit.map(g=>`<p><b>${esc(g[1])}:</b> ${esc(g[2])}</p>`).join("")}</div>`}
/* ---- dùng chung: hộp mổ xẻ ví dụ + ghi nhớ nhanh cho Thư viện ngữ pháp và 25 chuyên đề ---- */
function gxBreak(en,vi){en=lecTxt(en).replace(/\s*\(.*?\)/g,"");if(!en)return "";const T=g2Tag(en);
 return `<div class="gxex"><div class="gxexh"><span>🔍 Mổ xẻ ví dụ chuẩn (nhận diện từ loại)</span><button class="say" data-act="say" data-s="${esc(en)}" aria-label="Nghe câu ví dụ">${SPK}</button></div><div class="gxtoks">${T.map(([w,k,l])=>`<span class="gxw"><b class="k-${k}">${esc(w)}</b><small class="k-${k}">${esc(l)}</small></span>`).join("")}</div>${vi?`<p class="gxvi">→ ${esc(lecTxt(vi))}</p>`:""}</div>`}
function gxQuick(rule,ex){const q=lecTxt(rule).replace(/^\s*Công thức:\s*/i,"").split(/\s+·\s+|;\s+/)[0];return `<div class="gxgood gxq1"><h4>✓ Ghi nhớ nhanh</h4><p class="gxq">${esc(lecCut(q,90))}</p>${ex?`<small>VD: ${esc(lecCut(ex,90))}</small>`:""}</div>`}
/* Thư viện ngữ pháp (thẻ cấu trúc) */
{const _cardG=cardG;const nw=function(x,i){let h=_cardG(x,i);try{const good=(x.dont&&x.dont[0])?x.dont[0][1]:((x.q||[]).find(q=>/_{2,}/.test(q[0]))||[]).length?(()=>{const q=x.q.find(q=>/_{2,}/.test(q[0]));return q[0].replace(/_{2,}/,q[1][q[2]])})():"";
  const rule=x.fl?x.fl.map(r=>(r[1]||[]).map(p=>p[0]).join(" ")).join(" · "):(x.f||[]).map(p=>p[0]).join(" ");
  const add=gxGloss(x.n+" "+x.use,2,1)+(good?gxBreak(good,""):"")+gxQuick(rule,good);h=h.replace(/(<p class="guse">[\s\S]*?<\/p>)/,"$1"+add)}catch(e){}return h};
 cardG=nw;try{CARD.g=nw}catch(e){}}
/* 25 chuyên đề trọng tâm */
{const _gtv=gtView;gtView=function(){_gtv.apply(this,arguments);try{if(GTS.id==null)return;const x=GT25[GTS.id],b=$("lbody");const c=b.querySelector(".gtcard");if(!c||b.querySelector(".gxex"))return;
  const ex=x[5][0]||[];const rule=(x[3][0]?x[3][0][1]:"").split("|").map(t=>t.split("@")[0]).join(" ");
  c.insertAdjacentHTML("beforeend",gxGloss(x[1]+" "+x[2]+" "+rule+" "+x[4])+gxBreak(ex[0]||"",ex[1]||"")+gxQuick(rule,ex[0]||""))}catch(e){console.error(e)}}}
(function(){if(typeof document==="undefined")return;const st=document.createElement("style");st.textContent=`
.gx{max-width:760px}.gxt{font-size:26px;margin:0 0 10px;font-weight:800}
.gxlab{font-size:13px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--mut,#64748b);margin:6px 0 6px}
.gxf{background:#1e293b;border-radius:16px;padding:14px 16px;display:grid;gap:10px;margin-bottom:14px}
.gxfr{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px}.gxftx{color:#cbd5e1;font-size:15px}
.gxtok{border-radius:10px;padding:6px 12px;font-weight:700;font-size:15px;line-height:1.2}
.gxplus{font-style:normal;color:#94a3b8;font-weight:700}
.gxrl{display:block;width:100%;color:#94a3b8;font-size:12px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;margin-bottom:-2px}.gxnote{font-style:italic;color:#cbd5e1;font-size:14px}
.gxuse{font-size:16px;line-height:1.6;margin:0 0 14px}
.gxex{border:1.5px solid #cbd5e1;border-radius:16px;padding:14px 16px;margin-bottom:14px;background:color-mix(in srgb,var(--surf,#fff) 92%,#94a3b8)}
.gxexh{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:13px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:var(--mut,#475569);margin-bottom:10px}
.gxtoks{display:flex;flex-wrap:wrap;gap:12px 10px}.gxw{display:inline-flex;flex-direction:column;align-items:center;gap:4px}
.gxw b{border:1.5px solid;border-radius:8px;padding:5px 10px;font-size:17px;background:#fff}.gxw small{font-size:11.5px;font-weight:700;border-radius:6px;padding:2px 6px;white-space:nowrap}
.gxw .k-s{color:#1d4ed8;border-color:#93c5fd}.gxw small.k-s{background:#dbeafe}
.gxw .k-v{color:#047857;border-color:#6ee7b7}.gxw small.k-v{background:#d1fae5}
.gxw .k-be{color:#0f766e;border-color:#5eead4}.gxw small.k-be{background:#ccfbf1}
.gxw .k-adj{color:#6d28d9;border-color:#c4b5fd}.gxw small.k-adj{background:#ede9fe}
.gxw .k-adv{color:#c2410c;border-color:#fdba74}.gxw small.k-adv{background:#ffedd5}
.gxw .k-n{color:#1d4ed8;border-color:#93c5fd}.gxw small.k-n{background:#dbeafe}
.gxw .k-w,.gxw .k-x{color:#334155;border-color:#cbd5e1}.gxw small.k-w,.gxw small.k-x{background:#e2e8f0}
.gxq1{margin:0 0 12px}
.gxgl{border:1.5px solid #bfdbfe;background:#eff6ff;color:#1e3a8a;border-radius:14px;padding:12px 14px;margin:0 0 14px}.gxgl h4{margin:0 0 8px;font-size:13px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:#1d4ed8}.gxgl p{margin:0 0 6px;font-size:14.5px;line-height:1.55}
.gxvi{margin:12px 0 0;font-style:italic;color:var(--mut,#475569);font-size:14.5px}
.gxtwo{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:14px}@media(max-width:560px){.gxtwo{grid-template-columns:1fr}}
.gxbad,.gxgood{border-radius:14px;padding:12px 14px;border:1.5px solid}.gxbad{background:#fff1f2;border-color:#fecdd3;color:#7f1d1d}.gxgood{background:#f0fdf4;border-color:#bbf7d0;color:#14532d}
.gxbad h4,.gxgood h4{margin:0 0 8px;font-size:13px;font-weight:800;letter-spacing:.04em;text-transform:uppercase}.gxbad h4{color:#e11d48}.gxgood h4{color:#16a34a}
.gxs{text-decoration:line-through;margin:0 0 4px;font-size:15px}.gxok{margin:0 0 4px;font-weight:700;color:#15803d;font-size:14.5px}.gxq{margin:0 0 6px;font-weight:800;font-size:15.5px}
.gxbad small,.gxgood small{font-size:12.5px;opacity:.85;display:block;line-height:1.45}
.gxmore{margin:0 0 14px}.gxmore summary{cursor:pointer;font-weight:700;color:var(--link,#2563eb)}
.gxextra{margin:0 0 14px;font-size:15px;line-height:1.6}
.gxgo{width:100%;justify-content:center;font-size:17px;padding:14px;border-radius:14px}
`;document.head.appendChild(st)})();
