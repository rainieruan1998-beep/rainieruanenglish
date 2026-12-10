/* ---------- vocab vault & mistake notebook ---------- */
let FULLD=null;
function fullD(){if(FULLD)return FULLD;FULLD={};const add=(w,ipa,vi,ex)=>{const k=String(w).toLowerCase().replace(/ \(.*\)$/,"").trim();if(!k||FULLD[k])return;FULLD[k]=[String(w).replace(/ \(.*\)$/,""),ipa||"",vi||"",ex||""]};
 L.forEach(lv=>lv.units.forEach(u=>u.w.forEach(w=>add(w[0],w[1],w[2],w[3]))));TOPICS.forEach(T=>{T.w.forEach(w=>add(w[0],w[1],w[2],w[3]));T.idm.forEach(x=>add(x[0],"",x[1],x[2]))});READ.forEach(r=>r.g.forEach(g=>add(g[0],g[1],g[2],"")));IDIOMS.forEach(g=>g.i.forEach(x=>add(x[0],"",x[1],x[2])));return FULLD}
const BMK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/></svg>';
const starBtn=w=>{const k=String(w).toLowerCase().replace(/ \(.*\)$/,"").trim();return `<button class="star${S.vault[k]?" on":""}" data-act="star" data-k="${esc(k)}" aria-label="Lưu “${esc(w)}” vào sổ từ" title="Lưu vào sổ từ">${BMK}</button>`};
const strip=s=>String(s||"").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();
function logMistake(q,correct,given,note,src,say){if(!q||correct==null)return;const k=strip(q).slice(0,120)+"→"+strip(correct);const m=S.mist[k]||{q:strip(q),a:strip(correct),n:0,b:0};m.g=strip(given);m.note=strip(note).slice(0,300);m.src=src||m.src||"";m.say=say||m.say||"";m.n++;m.b=0;m.at=today();delete S.mist[k];S.mist[k]=m;const ks=Object.keys(S.mist);if(ks.length>300)delete S.mist[ks[0]]}
function logFromItem(it,given){
 const src=mode==="lesson"?`${L[cur.l].id} · ${U().t}`:mode==="topic"?`Chủ đề · ${tpT().t}`:mode==="gen"?"Luyện tập vô hạn":mode==="idiom"?"Thành ngữ":mode==="ipa"?"Phát âm IPA":mode==="review"?"Ôn nhanh":mode==="test"?"Kiểm tra cuối chặng":"Luyện IELTS";
 let correct,g=given,q=it.q+(it.sub&&it.t!=="type"?` (${it.sub})`:"");
 if(it.t==="mc"){correct=it.o[it.a];g=typeof given==="number"?it.o[given]:given}else if(it.t==="match"){correct=it.ws.map(w=>w[0]+" = "+w[2]).join("; ");g="nối nhầm "+it.err+" lần"}else correct=it.ans;
 const note=it.e?strip(it.e):it.w?`${it.w[0]} ${it.w[1]}: ${it.w[2]}${it.w[3]?". Ví dụ: "+it.w[3]:""}`:it.rule?strip(it.rule):"";
 logMistake(q,correct,g,note,src,it.say||(it.w&&it.w[0])||"");
 if(it.w&&it.w[0]){/* also keep the word handy */}
}
let VT={tab:"words",deck:"words",q:[],i:0,flip:false,ok:0,grad:0,re:{}};
function vtStart(deck){VT.deck=deck;const src=deck==="words"?S.vault:S.mist;VT.q=Object.keys(src).sort((a,b)=>(src[a].b||0)-(src[b].b||0)).slice(0,20);VT.i=0;VT.flip=false;VT.ok=0;VT.grad=0;VT.re={};VT.tab="review"}
function vaultView(){
 openSheet();mode="vault";stopTimer();closeTip();
 const nw=Object.keys(S.vault).length,nm=Object.keys(S.mist).length;
 $("shd").style.background="var(--blu)";$("lcrumb").textContent="Công cụ · lưu tự động trên trình duyệt";$("ltitle").textContent="Sổ từ & lỗi sai";
 $("peekm").innerHTML=`<span>${VT.tab==="mist"?"Sai là quà, ôn lại là nhớ lâu!":"Lưu từ hay để ôn mỗi ngày nha!"}</span>${mam("happy")}`;
 $("lprog").innerHTML=`<span class="lst">${nw} từ đã lưu</span><span class="lst">${nm} câu trong sổ lỗi</span>${S.mastered?`<span class="lst">${S.mastered} lỗi đã khắc phục</span>`:""}`;
 $("tabs").innerHTML=[["words",`Sổ từ (${nw})`,"book"],["mist",`Sổ lỗi sai (${nm})`,"pen"],["review","Ôn thẻ nhanh","cards"]].map(x=>`<button class="tab${VT.tab===x[0]?" on":""}" data-act="vtab" data-t="${x[0]}"><span class="n">${ic(x[2])}</span>${x[1]}</button>`).join("");
 let h="";
 if(VT.tab==="words"){
  h=nw?`<div class="row" style="justify-content:flex-start;margin:0 0 14px"><button class="btn pri" data-act="vstart" data-d="words">${ic("cards")} Ôn thẻ ${Math.min(nw,20)} từ</button></div><div class="words">${Object.entries(S.vault).reverse().map(([k,v])=>`<div class="w"><div class="wh"><b>${esc(v.w)}</b>${v.ipa?`<span class="ipa">${esc(v.ipa)}</span>`:""}<button class="say" data-act="say" data-s="${esc(v.w)}" aria-label="Nghe">${SPK}</button>${starBtn(v.w)}</div><div class="vi">${esc(v.vi)}</div>${v.ex?`<div class="ex"><button class="say" data-act="say" data-s="${esc(v.ex)}" aria-label="Nghe câu">${SPK}</button><span>${esc(v.ex)}</span></div>`:""}<div class="boxl" title="Mức nhớ">${[0,1,2,3].map(i=>`<i class="${(v.b||0)>i?"on":""}"></i>`).join("")}<small>Lưu ${esc(v.at||"")}</small></div></div>`).join("")}</div>`
   :`<div class="empty">${mam("calm")}<h3>Sổ từ đang trống</h3><p>Bấm vào ngôi sao <span class="star on demo">${BMK}</span> bên cạnh bất kỳ từ vựng nào: trong bài học, chủ đề, thẻ tra nghĩa khi đọc bài, bảng từ IELTS hay thẻ thành ngữ. Từ sẽ được lưu tự động vào đây.</p><div class="row"><button class="btn pri" data-act="go" data-v="topics">Mở thư viện chủ đề</button></div></div>`;
 }else if(VT.tab==="mist"){
  const arr=Object.entries(S.mist).reverse();
  h=nm?`<div class="row" style="justify-content:flex-start;margin:0 0 14px"><button class="btn pri" data-act="vstart" data-d="mist">${ic("cards")} Ôn thẻ ${Math.min(nm,20)} lỗi sai</button>${VT.clr?`<span class="lst">Xóa hết ${nm} câu?</span><button class="btn" data-act="mclrok">Xóa hết</button><button class="btn" data-act="mclrno">Giữ lại</button>`:`<button class="btn" data-act="mclr">Xóa hết sổ lỗi</button>`}</div>
   <div class="mlist">${arr.map(([k,m],i)=>`<div class="mi"><div class="mih"><span class="tagx">${esc(m.src||"Bài tập")}</span><small>Sai ${m.n} lần · ${esc(m.at||"")}</small>${m.say?sayBtns(m.say):""}<button class="vx" data-act="mdel" data-i="${i}" aria-label="Xóa">×</button></div><p class="mq">${esc(m.q)}</p><div class="mans">${m.g?`<span class="mg"><b>Bạn trả lời:</b> ${esc(m.g)}</span>`:""}<span class="ma"><b>Đáp án:</b> ${esc(m.a)}</span></div>${m.note?`<small class="mn">${esc(m.note)}</small>`:""}</div>`).join("")}</div>`
   :`<div class="empty">${mam("happy")}<h3>Chưa có lỗi sai nào</h3><p>Mỗi khi bạn trả lời sai trong bài tập, kiểm tra chặng, luyện tập vô hạn, bài đọc hay bài nghe, câu đó sẽ tự động được ghi vào đây cùng đáp án và lời giải thích. Câu nào bạn nhớ được 3 lần liên tiếp khi ôn thẻ sẽ tự rời sổ.</p></div>`;
 }else{
  if(!VT.q.length&&VT.i===0){h=`<div class="empty">${mam("calm")}<h3>Chọn bộ thẻ để ôn</h3><p>Ôn tối đa 20 thẻ mỗi lượt, thẻ bạn chưa nhớ được ưu tiên trước.</p><div class="row"><button class="btn pri" data-act="vstart" data-d="words"${nw?"":" disabled"}>Từ đã lưu (${nw})</button><button class="btn pri" data-act="vstart" data-d="mist"${nm?"":" disabled"}>Lỗi sai (${nm})</button></div></div>`}
  else if(VT.i>=VT.q.length){h=`<div class="card res">${mam("happy")}<div class="score">${VT.ok}/${VT.q.length-Object.keys(VT.re).length}</div><p>Đã nhớ ${VT.ok} thẻ${VT.grad?`, ${VT.grad} lỗi sai đã khắc phục và rời sổ`:""}. Giỏi lắm!</p><div class="row"><button class="btn pri" data-act="vstart" data-d="${VT.deck}">Ôn lượt mới</button><button class="btn" data-act="vtab" data-t="${VT.deck==="words"?"words":"mist"}">Về ${VT.deck==="words"?"sổ từ":"sổ lỗi"}</button></div></div>`}
  else{const k=VT.q[VT.i],src=VT.deck==="words"?S.vault:S.mist,it=src[k];
   if(!it){VT.i++;return vaultView()}
   const front=VT.deck==="words"?`<span class="big">${esc(it.w)}</span>${it.ipa?`<span style="opacity:.85">${esc(it.ipa)}</span>`:""}<span class="hint">Nhớ nghĩa rồi bấm để lật</span>`:`<span class="vq">${esc(it.q)}</span><span class="hint">Nhớ đáp án rồi bấm để lật</span>`;
   const back=VT.deck==="words"?`<span class="big" style="font-size:clamp(24px,5vw,34px)">${esc(it.vi)}</span>${it.ex?`<span>${esc(it.ex)}</span>`:""}`:`<span class="big" style="font-size:clamp(22px,4.5vw,30px)">${esc(it.a)}</span>${it.g?`<span style="opacity:.8">Lần trước bạn trả lời: ${esc(it.g)}</span>`:""}${it.note?`<span style="font-size:14px">${esc(it.note)}</span>`:""}`;
   h=`<div class="card"><div class="qtop"><span>Thẻ ${VT.i+1}/${VT.q.length} · ${VT.deck==="words"?"Sổ từ":"Sổ lỗi sai"}</span><span>Mức nhớ ${it.b||0}/${VT.deck==="words"?4:3}</span></div><div class="meter"><i style="width:${VT.i/VT.q.length*100}%"></i></div>
   <button class="flash${VT.flip?" back":""}" data-act="vflip">${VT.flip?back:front}</button>
   <div class="row">${it.say||it.w?`<button class="btn" data-act="say" data-s="${esc(it.say||it.w)}">${SPK} Nghe</button>`:""}<button class="btn" data-act="vno">Chưa nhớ</button><button class="btn ok" data-act="vyes">Đã nhớ</button></div><p class="keys">Phím tắt: <kbd>Space</kbd> lật thẻ · <kbd>1</kbd> chưa nhớ · <kbd>2</kbd> đã nhớ</p></div>`}
 }
 $("lbody").innerHTML=h;
}
function vtAnswer(ok){const k=VT.q[VT.i],src=VT.deck==="words"?S.vault:S.mist,it=src[k];if(!it){VT.i++;vaultView();return}
 if(ok){it.b=(it.b||0)+1;VT.ok++;sGood();if(VT.deck==="mist"&&it.b>=3){delete S.mist[k];VT.grad++;S.mastered=(S.mastered||0)+1;toast("Đã khắc phục lỗi này!",0,0,true);confetti(innerWidth/2,innerHeight*.4,50)}addXP(1)}
 else{it.b=0;sTap();if(!VT.re[k]){VT.re[k]=1;VT.q.push(k)}}
 save();mark();VT.i++;VT.flip=false;if(VT.i>=VT.q.length){sWin();confetti(innerWidth/2,innerHeight*.4,90)}vaultView();sideNav()}
