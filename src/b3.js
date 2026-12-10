/* ---------- Batch 3 merge ---------- */
const B3IPA={"once in a blue moon":["/wʌns ɪn ə ˌbluː ˈmuːn/","một lần dưới trăng xanh","Casual"],"brush up on":["/ˌbrʌʃ ˈʌp ɒn/","chải lại lên trên","Neutral"],"food for thought":["/ˌfuːd fə ˈθɔːt/","thức ăn cho suy nghĩ","Neutral"]};
function b3Role(tok){const t=tok.trim(),l=t.toLowerCase();
 if(/^s(\s|$|\()/.test(l))return"S";if(/^(by o|o)(\s|$|\))/.test(l))return"O";
 if(/^\(?should\)?$|^(didn't|did|be|have|has|had|would|must|should|have to|is|was|will|it is|it was)\b/.test(l)&&!/v\(|v2|v3|v-ing|to-v/.test(l))return"AUX";
 if(/^(wish|said|told|enjoy|decide)/.test(l))return"V";
 if(/^(adj|more|the most|the|than)/.test(l))return /adj/.test(l)?"O":"C";
 if(/(^|[^a-z])(v|v2|v3|v-ing|to-v)([^a-z]|$)|v\(/i.test(t))return"V";return"C"}
function b3Formula(s){return s.split(" | ").map(seg=>{const m=seg.match(/^([^:]{2,40}):\s*(.+)$/);const body=m?m[2]:seg;return[m?m[1]:"",body.split(/\s\+\s|,\s(?=S\b)/).map(p=>[p.trim(),b3Role(p)])]})}
function b3All(R){const have=new Set(R.i.map(x=>x.e.toLowerCase()));
 B3.grammar.forEach((g,n)=>{const mm=g.commonMistake.match(/Sai:\s*(.+?)\s*->\s*Đúng:\s*(.+)$/)||[0,"",""],wrong=mm[1].replace(/\s*\(.*?\)\s*$/,"").trim(),right=mm[2].trim(),rows=b3Formula(g.formula);
  R.g.push({id:"b3:"+g.id,lv:g.level,src:"Kiến thức bổ sung",b3:1,gt:g.title.split(" (")[0],n:g.title,tag:(g.title.match(/\((.*?)\)/)||[0,""])[1]+" "+g.title.split(" (")[0]+" batch3",ki:null,f:rows[0][1],fl:rows,use:g.explanation,dont:[[wrong,right]],
   q:[["Chọn câu đúng:",n%2?[wrong,right]:[right,wrong],n%2?1:0,`Đúng: ${right}`]]})});
 B3.vocabulary.forEach(v=>R.v.push({id:"b3:"+v.id,lv:v.level,src:"IELTS · "+v.topic,b3:1,w:v.word,pos:v.pos,ipa:v.ipa.replace(/\./g,""),vi:v.meaning,fam:[[v.word,v.pos],...v.wordFamily.map(s=>{const m=s.match(/^(.+?)\s*\((\w+)\)$/);return m?[m[1],m[2]]:[s,""]})],col:v.collocations,ex:v.example}));
 B3.idiomsAndPhrasals.forEach(x=>{const k=x.phrase.toLowerCase(),I=B3IPA[k]||["","",""];R.i.push({id:"b3:"+x.id,lv:x.level,src:"Kiến thức bổ sung",b3:1,dup:have.has(k)?1:undefined,e:x.phrase,type:x.type==="Phrasal Verb"?"Phrasal verb":"Thành ngữ",ipa:I[0],lit:I[1],fig:x.meaning,reg:I[2],ex:x.example})})}
/* view */
let B3C="g";const B3A={};
const b3Items=c=>KB()[c].filter(x=>String(x.id).startsWith("b3:")&&(TF==="all"||x.lv===TF)&&kmatch(c,x,KQ.trim()));
function b3Ex(e,i){const a=B3A[e.id]||{},lv=lvBadge(e.level);
 if(e.type==="multiple-choice"){const done=a.pick!=null;return `<div class="tri b3e"><div class="trh"><span class="qn">${i+1}</span><div>${lv} <small>Trắc nghiệm</small><p>${esc(e.question)}</p></div></div><div class="go2">${e.options.map(o=>`<button class="gopt${done&&o===e.answer?" right":""}${done&&a.pick===o&&o!==e.answer?" wrong":""}" ${done?"disabled":""} data-act="b3mc" data-id="${e.id}" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div>${done?`<div class="gex ${a.pick===e.answer?"g":"r"}">${a.pick===e.answer?"Đúng!":"Chưa đúng. Đáp án: <b>"+esc(e.answer)+"</b>."} ${esc(e.explanation)}</div>`:""}</div>`}
 return `<div class="tri b3e"><div class="trh"><span class="qn">${i+1}</span><div>${lv} <small>Viết lại câu</small><p>${esc(e.question)}</p></div></div><div class="trt">${ic("bolt")}Gợi ý: <b>${esc(e.hint||"")}</b></div><textarea class="wtx trx b3x" data-id="${e.id}" placeholder="${esc(e.hint||"Viết câu của bạn…")}">${esc(a.txt||"")}</textarea><div class="row" style="justify-content:flex-start;margin:6px 0"><button class="btn pri" data-act="b3tr" data-id="${e.id}">Kiểm tra</button></div>${a.res?`<div class="wr ${a.res}"><span>${a.res==="g"?ic("check"):"!"}</span><div>${a.res==="g"?"Chính xác!":a.res==="y"?"Gần đúng, so lại với câu mẫu nhé.":"Chưa khớp với câu mẫu."}<small>${esc(e.explanation)}</small></div></div><div class="b85 trm"><div class="bh"><span>Câu mẫu</span>${sayBtns(e.answer.replace(/\s*\(.*?\)/g,""))}</div><p>${esc(e.answer)}</p></div>`:""}</div>`}
function b3Grid(){const C=[["g","Ngữ pháp","gram"],["v","Từ vựng IELTS","book"],["i","Idioms & Phrasal verbs","heart"],["ex","Bài tập","star"]];
 const cnt=c=>c==="ex"?B3.exercises.filter(e=>TF==="all"||e.level===TF).length:b3Items(c).length;
 $("kcat").hidden=false;$("kcat").innerHTML=C.map(([c,l,i2])=>`<button class="kct${B3C===c?" on":""}" data-act="b3c" data-c="${c}">${ic(i2)}${l}<small>${cnt(c)}</small></button>`).join("");
 let h=`<div class="ugnote">${ic("bolt")}<span><b>Kiến thức bổ sung</b>: ${B3.grammar.length} chủ điểm ngữ pháp A1–C1, ${B3.vocabulary.length} từ vựng IELTS, ${B3.idiomsAndPhrasals.length} idioms / phrasal verbs và ${B3.exercises.length} bài tập. Các mục này cũng đã có trong tab Kiến thức A0–C1 và ô tìm kiếm.</span></div>`;
 if(B3C==="ex"){const L2=B3.exercises.filter(e=>TF==="all"||e.level===TF);h+=`<div class="trl" style="grid-column:1/-1">${L2.map(b3Ex).join("")||`<div class="kempty">${mam("calm")}<p>Không có bài tập ở cấp này.</p></div>`}</div>`;$("tgrid").className="kgrid k-g";$("tgrid").innerHTML=h;
  document.querySelectorAll(".b3x").forEach(ta=>ta.oninput=()=>{(B3A[ta.dataset.id]=B3A[ta.dataset.id]||{}).txt=ta.value});return}
 const L2=b3Items(B3C);if(B3C==="g")h+=roleLegend();h+=L2.map((x,i)=>CARD[B3C](x,i)).join("")||`<div class="kempty">${mam("calm")}<p>Không có mục nào khớp.</p></div>`;
 $("tgrid").className="kgrid k-"+B3C;$("tgrid").innerHTML=h}
function b3Check(id){const e=B3.exercises.find(x=>x.id===id),a=B3A[id]=B3A[id]||{},v=(a.txt||"").trim();if(!v)return;
 const nz=s=>norm(s).replace(/\s+/g," ").trim(),full=nz(e.answer),short=nz(e.answer.replace(/\s*\(.*?\)/g,"")),me=nz(v);
 if(me===full||me===short)a.res="g";else{const A=new Set(short.split(" ")),B=me.split(" "),hit=B.filter(w=>A.has(w)).length;a.res=hit/Math.max(A.size,B.length)>=.75?"y":"r"}
 if(a.res==="g"){sGood();addXP(3)}else{sBad();try{logMistake(e.question,e.answer,v,e.explanation,"Bài tập vận dụng · Viết lại câu","")}catch(_){}}b3Refresh()}
