/* Bài lộ trình B1–C1 định dạng 5 phần: v (8 từ + word forms), g (ngữ pháp), f (mẹo nhớ), e (10 bài tập), l (bài nghe) */
const LXD={};let _lxs=7;const _lxr=()=>(_lxs=(_lxs*9301+49297)%233280)/233280;const _lxsh=(o,a)=>{const c=o[a],n=o.slice();for(let i=n.length-1;i>0;i--){const j=Math.floor(_lxr()*(i+1));[n[i],n[j]]=[n[j],n[i]]}return [n,n.indexOf(c)]};
const LX=(stage,title,d)=>{d.e.forEach(e=>{if(e[0]==="mc"){const r=_lxsh(e[2],e[3]);e[2]=r[0];e[3]=r[1]}});d.l[2].forEach(q=>{const r=_lxsh(q[1],q[2]);q[1]=r[0];q[2]=r[1]});LXD[stage+"|"+title]=d;LXD["*|"+title]=d};
let LXS={k:null,a:{},t:{},sh:{},fi:0,ff:false};
const lxNorm=s=>String(s).toLowerCase().replace(/[’']/g,"'").replace(/[.,!?;:]+$/,"").replace(/\s+/g," ").trim();
function lxKey(){const lv=L[cur.l],un=U(),k=lv.id+"|"+un.t;return LXD[k]?k:"*|"+un.t}
function lxVocab(D,un){const own=new Set(D.v.map(v=>v[0].toLowerCase()));const ext=un.w.filter(w=>!own.has(String(w[0]).toLowerCase())).slice(0,Math.max(0,30-D.v.length));
 return `<div class="intro">${mam("calm")}<p>Bài này có <b>8 từ vựng trọng tâm</b> kèm các dạng từ (word forms) và <b>${ext.length} từ mở rộng</b>. Nghe, đọc to theo, rồi chú ý cách đổi loại từ: đây là phần hay bị hỏi trong bài tập Word Form.</p></div>${IPAG}
 <h3 class="sec"><span style="background:var(--pnk)">${ic("star")}</span>8 từ trọng tâm</h3><div class="lxv">${D.v.map((v,i)=>`<div class="lxw"><div class="wh"><span class="wn">${i+1}</span><b>${esc(v[0])}</b><span class="ipa">${esc(v[1])}</span><span class="lxpos">${esc(v[2])}</span><button class="say" data-act="say" data-s="${esc(v[0])}" aria-label="Nghe">${SPK}</button>${starBtn(v[0])}</div><div class="vi">${esc(v[3])}</div><div class="ex"><button class="say" data-act="say" data-s="${esc(v[4])}" aria-label="Nghe câu ví dụ">${SPK}</button><span>${esc(v[4])}<small>${esc(v[5])}</small></span></div><div class="lxwf"><small>Word forms</small>${v[6].map(f=>`<span><i>${esc(f[0])}</i> <b>${esc(f[1])}</b> ${esc(f[2])}</span>`).join("")}</div></div>`).join("")}</div>
 ${ext.length?`<h3 class="sec"><span style="background:var(--blu)">${ic("book")}</span>Từ mở rộng <small>${ext.length} từ</small></h3><div class="lxext">${ext.map(w=>`<div><button class="say" data-act="say" data-s="${esc(w[0])}" aria-label="Nghe">${SPK}</button><b>${esc(w[0])}</b><span class="ipa">${esc(w[1])}</span><span>${esc(w[2])}</span></div>`).join("")}</div>`:""}`}
function lxGram(D){const g=D.g;return `<div class="gram"><h3>${esc(g[0])}</h3><p>${esc(g[1])}</p><div class="rule">${esc(g[2])}</div><h3 style="font-size:20px;margin-top:16px">Ví dụ</h3><ul class="exl">${g[3].map(e=>`<li><button class="say" data-act="say" data-s="${esc(e[0])}" aria-label="Nghe">${SPK}</button><div>${esc(e[0])}<span>${esc(e[1])}</span></div></li>`).join("")}</ul>${g[4]?`<div class="fb no" style="margin-top:12px"><b>Lỗi hay gặp:</b> ${esc(g[4])}</div>`:""}</div>`}
function lxCard(D){const i=LXS.fi%D.v.length,v=D.v[i];return `<div class="card"><div class="qtop"><span>Thẻ ${i+1}/${D.v.length}</span><span>Bấm thẻ để lật</span></div><div class="meter"><i style="width:${(i+1)/D.v.length*100}%"></i></div>
 <button class="flash${LXS.ff?" back":""}" data-act="lxflip">${LXS.ff?`<span class="big" style="font-size:clamp(24px,4.6vw,34px)">${esc(v[3])}</span><span>${esc(v[4])}</span><span class="lxtip">💡 ${esc(D.f[i])}</span><span class="hint">Bấm để lật lại</span>`:`<span class="big">${esc(v[0])}</span><span style="opacity:.8">${esc(v[1])} · ${esc(v[2])}</span><span class="hint">Đoán nghĩa rồi bấm để lật</span>`}</button>
 <div class="row"><button class="btn" data-act="say" data-s="${esc(v[0])}">${SPK} Nghe</button><button class="btn" data-act="lxfc" data-d="-1">← Trước</button><button class="btn ok" data-act="lxfc" data-d="1">Tiếp →</button></div></div>`}
function lxEx(D){const A=LXS.a,T=LXS.t,n=D.e.length;let ok=0,done=0;D.e.forEach((e,i)=>{if(A[i]!=null){done++;if(A[i]===true)ok++}});
 const lbl={mc:"Trắc nghiệm",wf:"Word Form",rw:"Viết lại câu"};
 return `<div class="intro">${mam("happy")}<p><b>${n} câu tổng hợp</b>: 4 trắc nghiệm, 4 điền dạng đúng của từ (Word Form), 2 viết lại câu nâng cấp văn phong. Câu viết lại bạn tự so với đáp án mẫu.</p></div><div class="card gtcard mkcard">${D.e.map((e,i)=>{const d=A[i]!=null;let body="";
  if(e[0]==="mc")body=`<div class="gto">${e[2].map((o,j)=>`<button class="gtopt${d?(j===e[3]?" ok":T[i]===j?" no":""):""}" ${d?"disabled":""} data-act="lxa" data-i="${i}" data-j="${j}">${esc(o)}</button>`).join("")}</div>`;
  else if(e[0]==="wf")body=`<div class="row" style="justify-content:flex-start;margin:6px 0"><input class="lxin" id="lxi-${i}" value="${esc(T[i]||"")}" ${d?"disabled":""} placeholder="Điền từ đúng…" autocomplete="off" autocapitalize="off"><button class="btn" data-act="lxwf" data-i="${i}" ${d?"disabled":""}>Kiểm tra</button></div>`;
  else body=`<textarea class="wtx lxrw" id="lxi-${i}" placeholder="Viết lại câu…" ${d?"disabled":""}>${esc(T[i]||"")}</textarea><div class="row" style="justify-content:flex-start;margin:6px 0"><button class="btn" data-act="lxrw" data-i="${i}" ${d?"disabled":""}>Xem đáp án mẫu</button></div>`;
  const ans=e[0]==="mc"?e[2][e[3]]:e[0]==="wf"?e[2].split("/")[0]:e[2];
  const fb=d?`<div class="fb ${e[0]==="rw"?"ok":A[i]===true?"ok":"no"}"><b>${e[0]==="rw"?"Đáp án mẫu:":A[i]===true?"Chính xác!":"Chưa đúng. Đáp án: "+esc(ans)}</b>${e[0]==="rw"?" "+esc(ans):""}<br>${esc(e[e[0]==="mc"?4:3])}</div>`:"";
  return `<div class="gtq"><p><span class="lxtag">${lbl[e[0]]}</span> <b>${i+1}.</b> ${esc(e[1])}</p>${body}${fb}</div>`}).join("")}
 ${done===n?`<div class="fb ${ok>=6?"ok":"no"}" style="margin-top:10px"><b>Kết quả: ${ok}/8 câu chấm tự động</b> ${ok>=7?"Rất tốt!":"Xem lại phần Từ vựng và Ngữ pháp rồi làm lại nhé."}</div>`:""}
 <div class="row" style="margin-top:12px">${done?`<button class="btn" data-act="lxr">Làm lại</button>`:""}<button class="btn pri" data-act="tab" data-t="listen">Tiếp: Luyện nghe →</button></div></div>`}
function lxListen(D){const L2=D.l,A=LXS.a,base=100;const lines=L2[1].split("\n");
 return `<div class="intro">${mam("calm")}<p>${L2[0]==="d"?"Hội thoại":"Độc thoại"} khoảng ${L2[1].split(/\s+/).length} từ. Nghe 2 lần trước khi xem lời, rồi trả lời 3 câu hỏi.</p></div>
 <div class="cardx"><div class="row" style="justify-content:flex-start;margin:0 0 8px">${sayBtns(lines.map(x=>x.replace(/^[A-Z][a-z]*:\s*/,"")).join(" "))}<button class="btn" data-act="lxtr">${LXS.sh.tr?"Ẩn lời":"Hiện lời"}</button></div>${LXS.sh.tr?`<div class="lxtr">${lines.map(x=>{const m=x.match(/^([A-Z][a-z]*):\s*(.*)$/);return m?`<p><b>${esc(m[1])}:</b> ${esc(m[2])}</p>`:`<p>${esc(x)}</p>`}).join("")}</div>`:""}</div>
 <div class="card gtcard mkcard">${L2[2].map((q,k)=>{const i=base+k,d=A[i]!=null;return `<div class="gtq"><p><b>${k+1}.</b> ${esc(q[0])}</p><div class="gto">${q[1].map((o,j)=>`<button class="gtopt${d?(j===q[2]?" ok":LXS.t[i]===j?" no":""):""}" ${d?"disabled":""} data-act="lxl" data-i="${i}" data-k="${k}" data-j="${j}">${esc(o)}</button>`).join("")}</div>${d&&q[3]?`<div class="fb ${A[i]===true?"ok":"no"}">${esc(q[3])}</div>`:""}</div>`}).join("")}</div>`}
const _lesson0=lesson;lesson=function(){_lesson0();try{const D=LXD[lxKey()];if(!D)return;const k=lxKey();if(LXS.k!==k)LXS={k,a:{},t:{},sh:{},fi:0,ff:false};const b=$("lbody"),un=U();
 if(cur.tab==="vocab")b.innerHTML=lxVocab(D,un)+`<div class="row"><button class="btn pri" data-act="tab" data-t="gram">Tiếp: Ngữ pháp →</button></div>`;
 else if(cur.tab==="gram")b.innerHTML=lxGram(D)+`<div class="row"><button class="btn pri" data-act="tab" data-t="card">Tiếp: Thẻ nhớ →</button></div>`;
 else if(cur.tab==="card")b.innerHTML=lxCard(D)+`<div class="row"><button class="btn pri" data-act="tab" data-t="quiz">Tiếp: Bài tập →</button></div>`;
 else if(cur.tab==="listen")b.innerHTML=lxListen(D);
 else b.innerHTML=lxEx(D)}catch(e){console.error(e)}};
function lxSave(){document.querySelectorAll('[id^="lxi-"]').forEach(el=>{const i=+el.id.slice(4);if(LXS.a[i]==null)LXS.t[i]=el.value})}
function lxRe(){lxSave();const y=scrollY;lesson();scrollTo(0,y)}
function lxAct(a,t){const D=LXD[lxKey()];if(!D)return;lxSave();const i=+t.dataset.i;
 if(a==="lxflip"){LXS.ff=!LXS.ff;lxRe();return}
 if(a==="lxfc"){LXS.fi=(LXS.fi+ +t.dataset.d+D.v.length)%D.v.length;LXS.ff=false;lxRe();return}
 if(a==="lxtr"){LXS.sh.tr=!LXS.sh.tr;lxRe();return}
 if(a==="lxr"){LXS.a={};LXS.t={};lxRe();return}
 const good=()=>{sGood();addXP(1)},bad=()=>sBad();
 if(a==="lxa"){const e=D.e[i],j=+t.dataset.j;if(LXS.a[i]!=null)return;LXS.t[i]=j;LXS.a[i]=j===e[3];LXS.a[i]?good():bad()}
 else if(a==="lxwf"){const v=($("lxi-"+i)||{}).value||"";if(!v.trim())return;LXS.t[i]=v;LXS.a[i]=D.e[i][2].split("/").some(x=>lxNorm(x)===lxNorm(v));LXS.a[i]?good():bad()}
 else if(a==="lxrw"){LXS.t[i]=($("lxi-"+i)||{}).value||"";LXS.a[i]="rw"}
 else if(a==="lxl"){const q=D.l[2][+t.dataset.k],j=+t.dataset.j;if(LXS.a[i]!=null)return;LXS.t[i]=j;LXS.a[i]=j===q[2];LXS.a[i]?good():bad()}
 const n=D.e.filter((e,k)=>LXS.a[k]!=null).length;if(n===D.e.length&&a!=="lxl"){const ok=D.e.filter((e,k)=>LXS.a[k]===true).length;if(ok===8){sWin();confetti(innerWidth/2,innerHeight*.4,80)}}
 lxRe()}
