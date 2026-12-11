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
function g2Formula(rule){const rows=lecTxt(rule).replace(/^\s*Công thức:\s*/i,"").split(/\s+·\s+|;\s+|\n|\.\s+(?=[A-Z])/).map(r=>r.trim()).filter(Boolean).slice(0,4);
 return rows.map(r=>{if(!/\+/.test(r))return `<div class="g2fr g2ftx">${esc(r)}</div>`;
  const parts=r.split(/\s*\+\s*/);const html=[];parts.forEach((p,i)=>{if(i)html.push(`<i class="g2plus">+</i>`);
   p.split(/,\s*/).forEach((q,j)=>{if(j)html.push(`<i class="g2plus">,</i>`);if(!q)return;const k=g2Kind(q),[bg,fg]=G2C[k];html.push(`<span class="g2tok" style="background:${bg};color:${fg}">${esc(q)}</span>`)})});
  return `<div class="g2fr">${html.join("")}</div>`}).join("")}
/* --- nhận diện từ loại đơn giản cho câu ví dụ --- */
const G2W={pron:"i you he she it we they",obj:"me him her us them",det:"a an the some any every each no",poss:"my your his its our their",dem:"this that these those",be:"am is are was were be been being",aux:"do does did will would shall should can could may might must have has had",prep:"despite in on at to for from with by of about into onto over under after before during without between through across behind near since until up down off out",conj:"and but or so because although though while when if unless whereas however therefore",num:"one two three four five six seven eight nine ten eleven twelve twenty thirty forty fifty hundred thousand million first second third fourth fifth sixth seventh eighth ninth tenth last",q:"what where when why how who which whose",adv:"very really often always never usually sometimes already yet still just also too quite rather well fast hard soon now then here there today tomorrow yesterday not",adj:"good bad big small happy sad red blue green new old young tired bored boring interesting expensive cheap beautiful nice hot cold busy free late early easy difficult hard important tall short long fast slow rich poor clean dirty full empty great high low kind angry ready sure true wrong right best better worse worst"};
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
  else if(subj&&!verb){tag=[/ing$/.test(w)&&after&&after[2]==="Trợ ĐT"?"V-ing":"V (Động từ)","v"];verb=true}
  else if(!subj&&!verb&&!pp&&(first||(after&&(/Mạo từ|sở hữu|chỉ định|Số từ/.test(after[2])||after[1]==="adj")))){tag=[/^[A-Z]/.test(t)&&!first?"S (Danh từ riêng)":"S (Danh từ)","s"];subj=true}
  else if(/^[A-Z]/.test(t))tag=["N (Danh từ riêng)","n"];
  else tag=["N (Danh từ)","n"];
  /* cụm danh từ làm chủ ngữ: mạo từ/tính từ + danh từ ở đầu câu */
  if(tag[1]==="s"&&after&&after[1]==="s"&&after[2]==="S (Danh từ)"){after[2]="Bổ nghĩa";after[1]="w"}
  out.push([t,tag[1],tag[0]]);first=false}
 return out}
function g2PickEx(ex){const ok=ex.filter(e=>e&&e[0]&&!/→|_{2,}|\.\.\.|…/.test(e[0]));const s=(ok.length?ok:ex).slice().sort((a,b)=>Math.abs(lecTxt(a[0]).split(" ").length-7)-Math.abs(lecTxt(b[0]).split(" ").length-7));return s[0]}
const g2Bold=s=>esc(s).replace(/((?:Tính từ|Danh từ|Động từ(?: thường)?|Trạng từ|Chủ ngữ|Tân ngữ|Mệnh đề|Đại từ)(?:\s*\([^)]*\))?)/g,"<b>$1</b>");
function g2View(o){const ex=g2PickEx(o.ex||[]);const T=ex?g2Tag(lecTxt(ex[0])):[];
 const mist=o.mist[0];
 const quick=lecTxt(o.rule).replace(/^\s*Công thức:\s*/i,"").split(/\s+·\s+|;\s+/)[0];
 return `<div class="g2"><h3 class="g2t">${esc(o.name)}</h3>
 <div class="g2lab">Công thức tổng quát</div><div class="g2f">${g2Formula(o.rule)}</div>
 <p class="g2use">${g2Bold(lecCut(o.use,320))}</p>
 ${ex?`<div class="g2ex"><div class="g2exh"><span>🔍 Mổ xẻ ví dụ chuẩn (nhận diện từ loại)</span><button class="say" data-act="say" data-s="${esc(lecTxt(ex[0]))}" aria-label="Nghe câu ví dụ">${SPK}</button></div>
  <div class="g2toks">${T.map(([w,k,l])=>`<span class="g2w"><b class="k-${k}">${esc(w)}</b><small class="k-${k}">${esc(l)}</small></span>`).join("")}</div>
  <p class="g2vi">→ ${esc(lecTxt(ex[1]||""))}</p></div>`:""}
 <div class="g2two"><div class="g2bad"><h4>✕ Lỗi người Việt hay mắc</h4>${mist?`<p class="g2s">${esc(mist[0])}</p><p class="g2ok">✓ ${esc(mist[1])}</p>${o.why?`<small>${esc(lecCut(o.why,110))}</small>`:""}`:`<small>Đọc kỹ công thức và đặt đúng vị trí từng thành phần trong câu.</small>`}</div>
  <div class="g2good"><h4>✓ Ghi nhớ nhanh</h4><p class="g2q">${esc(lecCut(quick,90))}</p>${ex?`<small>VD: ${esc(lecCut(ex[0],80))}</small>`:""}</div></div>
 ${(o.ex||[]).length>1?`<details class="g2more"><summary>Thêm ví dụ (${o.ex.length})</summary><ul class="exl">${o.ex.map(e=>`<li><button class="say" data-act="say" data-s="${esc(lecTxt(e[0]).replace(/.*→ /,""))}" aria-label="Nghe">${SPK}</button><div>${esc(lecTxt(e[0]))}<span>${esc(lecTxt(e[1]))}</span></div></li>`).join("")}</ul></details>`:""}
 ${o.extra?`<div class="g2extra">${o.extra}</div>`:""}
 <button class="btn pri g2go" data-act="tab" data-t="quiz">✅ Đã hiểu công thức • Bắt đầu luyện tập${o.n?` (${o.n} bài)`:""}</button>
 ${o.card?`<div class="row"><button class="btn" data-act="tab" data-t="card">Ôn Thẻ nhớ trước →</button></div>`:""}</div>`}
/* bài 5 phần (LX) */
{const _lxg=lxGram;lxGram=function(D){try{const un=U();const why=String(D.g[4]||"").replace(/✗[^·]*/g,"").replace(/^[\s·]+|[\s·]+$/g,"");
 return g2View({name:D.g[0],rule:D.g[2],use:D.g[1],ex:D.g[3],mist:lecMistakes(un,D),why:why||D.g[4],n:D.e.length})}catch(e){console.error(e);return _lxg(D)}}}
/* bài tự sinh */
{const _lessonG2=lesson;lesson=function(){_lessonG2.apply(this,arguments);try{if(cur.tab!=="gram")return;const un=U(),lv=L[cur.l];if(LXD[lv.id+"|"+un.t]||LXD["*|"+un.t])return;const g=un.gr||{};
 const more=String(g.more||"");const extra=more.replace(/Lỗi hay gặp:[^<]*(?:<s>.*?<\/s>\s*→\s*<b>.*?<\/b>[^<]*)*/g,"").trim();
 $("lbody").innerHTML=g2View({name:un.g,rule:g.rule,use:g.p,ex:g.ex||[],mist:lecMistakes(un,null),why:"",n:(un.q||[]).length?10:0,extra:extra.length>20?extra:"",card:1})}catch(e){console.error(e)}}}
(function(){if(typeof document==="undefined")return;const st=document.createElement("style");st.textContent=`
.g2{max-width:760px}.g2t{font-size:26px;margin:0 0 10px;font-weight:800}
.g2lab{font-size:13px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--mut,#64748b);margin:6px 0 6px}
.g2f{background:#1e293b;border-radius:16px;padding:14px 16px;display:grid;gap:10px;margin-bottom:14px}
.g2fr{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px}.g2ftx{color:#cbd5e1;font-size:15px}
.g2tok{border-radius:10px;padding:6px 12px;font-weight:700;font-size:15px;line-height:1.2}
.g2plus{font-style:normal;color:#94a3b8;font-weight:700}
.g2use{font-size:16px;line-height:1.6;margin:0 0 14px}
.g2ex{border:1.5px solid #cbd5e1;border-radius:16px;padding:14px 16px;margin-bottom:14px;background:color-mix(in srgb,var(--surf,#fff) 92%,#94a3b8)}
.g2exh{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:13px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:var(--mut,#475569);margin-bottom:10px}
.g2toks{display:flex;flex-wrap:wrap;gap:12px 10px}.g2w{display:inline-flex;flex-direction:column;align-items:center;gap:4px}
.g2w b{border:1.5px solid;border-radius:8px;padding:5px 10px;font-size:17px;background:#fff}.g2w small{font-size:11.5px;font-weight:700;border-radius:6px;padding:2px 6px;white-space:nowrap}
.g2w .k-s{color:#1d4ed8;border-color:#93c5fd}.g2w small.k-s{background:#dbeafe}
.g2w .k-v{color:#047857;border-color:#6ee7b7}.g2w small.k-v{background:#d1fae5}
.g2w .k-be{color:#0f766e;border-color:#5eead4}.g2w small.k-be{background:#ccfbf1}
.g2w .k-adj{color:#6d28d9;border-color:#c4b5fd}.g2w small.k-adj{background:#ede9fe}
.g2w .k-adv{color:#c2410c;border-color:#fdba74}.g2w small.k-adv{background:#ffedd5}
.g2w .k-n{color:#1d4ed8;border-color:#93c5fd}.g2w small.k-n{background:#dbeafe}
.g2w .k-w,.g2w .k-x{color:#334155;border-color:#cbd5e1}.g2w small.k-w,.g2w small.k-x{background:#e2e8f0}
.g2vi{margin:12px 0 0;font-style:italic;color:var(--mut,#475569);font-size:14.5px}
.g2two{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:14px}@media(max-width:560px){.g2two{grid-template-columns:1fr}}
.g2bad,.g2good{border-radius:14px;padding:12px 14px;border:1.5px solid}.g2bad{background:#fff1f2;border-color:#fecdd3;color:#7f1d1d}.g2good{background:#f0fdf4;border-color:#bbf7d0;color:#14532d}
.g2bad h4,.g2good h4{margin:0 0 8px;font-size:13px;font-weight:800;letter-spacing:.04em;text-transform:uppercase}.g2bad h4{color:#e11d48}.g2good h4{color:#16a34a}
.g2s{text-decoration:line-through;margin:0 0 4px;font-size:15px}.g2ok{margin:0 0 4px;font-weight:700;color:#15803d;font-size:14.5px}.g2q{margin:0 0 6px;font-weight:800;font-size:15.5px}
.g2bad small,.g2good small{font-size:12.5px;opacity:.85;display:block;line-height:1.45}
.g2more{margin:0 0 14px}.g2more summary{cursor:pointer;font-weight:700;color:var(--link,#2563eb)}
.g2extra{margin:0 0 14px;font-size:15px;line-height:1.6}
.g2go{width:100%;justify-content:center;font-size:17px;padding:14px;border-radius:14px}
`;document.head.appendChild(st)})();
