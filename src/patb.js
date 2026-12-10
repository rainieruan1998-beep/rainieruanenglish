/* ---------- Mẫu câu phản xạ (Sentence Patterns Bank) ---------- */
const PBC=[["all","Tất cả"],["op","Đưa ra quan điểm & Tranh luận"],["cmp","So sánh, Đối chiếu & Nhượng bộ"],["cause","Nguyên nhân – Kết quả & Giải pháp"],["work","Công sở, Email & Đàm phán"],["daily","Phản xạ giao tiếp hằng ngày"]];
let PBF="all";const PBA={};
const pbSlot=f=>esc(f).replace(/\[([^\]]+)\]/g,'<span class="pbs">$1</span>');
function pbList(){const q=kfold(KQ.trim());return PATB.filter(x=>(TF==="all"||x.lv===TF)&&(PBF==="all"||x.c===PBF)&&(!q||kfold([x.f,x.vi,x.ex.flat().join(" ")].join(" ")).includes(q)))}
function pbCard(x,i){const a=PBA[x.id]||{},parts=x.d.split("___");
 return `<div class="kc pbc" style="animation-delay:${Math.min(i,12)*.02}s"><div class="kch">${lvBadge(x.lv)}<span class="gtag">${esc(PBC.find(c=>c[0]===x.c)[1])}</span></div>
 <h3 class="pbf">${pbSlot(x.f)}</h3><p class="pbv">${esc(x.vi)}</p>
 <div class="pbex">${x.ex.map(e=>`<div class="ex">${sayBtns(e[0])}<span><b>${esc(e[0])}</b><small>${esc(e[1])}</small></span></div>`).join("")}</div>
 <div class="pbd"><small>⚡ Luyện đặt câu</small><p>${esc(parts[0])}<input class="pbin${a.ok===true?" ok":a.ok===false?" bad":""}" id="pbin-${x.id}" value="${esc(a.v||"")}" ${a.ok===true?"disabled":""} aria-label="Điền vào chỗ trống" autocomplete="off" autocapitalize="off" spellcheck="false">${esc(parts[1]||"")}</p>
 <div class="row"><button class="btn pri" data-act="pbchk" data-id="${x.id}" ${a.ok===true?"disabled":""}>Kiểm tra</button>${a.ok===false?`<button class="btn" data-act="pbshow" data-id="${x.id}">Xem đáp án</button>`:""}${a.ok!=null?`<span class="pbres ${a.ok?"g":"r"}">${a.ok?"✅ Chính xác!":a.show?"Đáp án: <b>"+esc(x.a[0])+"</b>":"❌ Chưa đúng, thử lại nhé."}</span>`:""}</div></div></div>`}
function patGrid(){const L2=pbList();$("kcat").hidden=false;
 $("kcat").innerHTML=PBC.map(([c,l])=>`<button class="kct${PBF===c?" on":""}" data-act="pbf" data-c="${c}">${esc(l)}<small>${PATB.filter(x=>(c==="all"||x.c===c)&&(TF==="all"||x.lv===TF)).length}</small></button>`).join("");
 let h=`<div class="ugnote">${ic("bolt")}<span><b>${PATB.length} mẫu câu phản xạ</b> theo 5 chức năng giao tiếp. Phần <span class="pbs">tô màu</span> là chỗ bạn thay bằng từ của mình. Mỗi mẫu có 2 ví dụ song ngữ và bài <b>⚡ Luyện đặt câu</b>.</span></div>`;
 h+=L2.map(pbCard).join("")||`<div class="kempty">${mam("calm")}<p>Không có mẫu câu phù hợp.</p></div>`;
 $("tgrid").className="kgrid k-pb";$("tgrid").innerHTML=h;
 document.querySelectorAll(".pbin").forEach(inp=>{inp.oninput=()=>{(PBA[inp.id.slice(5)]=PBA[inp.id.slice(5)]||{}).v=inp.value};inp.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();pbCheck(inp.id.slice(5))}}})}
function pbCheck(id){const x=PATB.find(y=>y.id===id),inp=$("pbin-"+id),v=(inp?inp.value:"").trim(),a=PBA[id]=PBA[id]||{};a.v=v;if(!v)return;
 a.ok=x.a.some(s=>norm(s)===norm(v));if(a.ok){sGood();addXP(1)}else{sBad();try{logMistake(x.d,x.a[0],v,x.f,"Mẫu câu · "+x.f,"")}catch(_){}}patGrid();const n=$("pbin-"+id);if(n&&!a.ok)n.focus()}
function pbAct(a,t){if(a==="pbf"){PBF=t.dataset.c;patGrid();return}if(a==="pbchk"){pbCheck(t.dataset.id);return}if(a==="pbshow"){(PBA[t.dataset.id]=PBA[t.dataset.id]||{}).show=true;patGrid();return}}
