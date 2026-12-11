/* ================= Đọc không giới hạn: mỗi lần vào tab Đọc của chủ đề có 2 bài đọc mới (kèm câu hỏi),
   lấy từ kho chung (bài đọc chủ đề + Đọc song ngữ + bài đọc/nghe của các bài 5 phần). Bài đã gặp được ghi nhớ,
   chỉ quay lại khi đã đọc hết kho. ================= */
let RDP=null,RDSEL=null,RDLAST="";
function rdSplit(text){const s=String(text).match(/[^.!?]+[.!?]+["’”']?\s*/g)||[text];const n=s.length,k=n>=7?3:n>=4?2:1,per=Math.ceil(n/k),out=[];for(let i=0;i<n;i+=per)out.push(s.slice(i,i+per).join("").trim());return out}
function rdFill(paras){const sents=paras.join(" ").match(/[^.!?]+[.!?]/g)||[];const pool=sents.slice(1).concat(sents.slice(0,1));
 for(const sn of pool){const ws=(sn.match(/\b[a-z]{6,}\b/g)||[]).filter(w=>!/^(because|people|really|should|would|without|through|before|another|however|something|everyone|believe|always|little)$/.test(w));if(!ws.length)continue;const w=ws[Math.floor(ws.length/2)];
  return {t:"fill",q:esc(sn.trim().replace(new RegExp("\\b"+w+"\\b"),"______"))+" (ONE WORD)",a:w,e:"“"+esc(sn.trim())+"”"}}return null}
function rdPool(){if(RDP)return RDP;const P=[],seenT=new Set();const add=x=>{const k=x.t.toLowerCase();if(seenT.has(k)||!x.q.length)return;seenT.add(k);P.push(x)};
 try{TOPICS.forEach(T=>{if(T.rd&&T.rd.p)add({id:"tp:"+T.id,own:T.id,lv:T.lv,t:T.rd.t,p:T.rd.p,q:T.rd.q,src:"Chủ đề · "+T.vi})})}catch(e){}
 try{(typeof READ!=="undefined"?READ:[]).forEach((x,i)=>{if(x&&x.p&&x.q)add({id:"ie:"+i,lv:x.lv||"B2",t:x.t,p:x.p,q:x.q,src:"IELTS Reading · "+(x.band||"")})})}catch(e){}
 try{(typeof GR!=="undefined"?GR:[]).forEach(x=>{const p=x.p.map(y=>y[0]);const q=(x.q||[]).map(([q,o,a,e])=>({t:"mc",q:esc(q),o:o.map(esc),a,e:esc(e||"")}));const f=rdFill(p);if(f)q.push(f);add({id:"gr:"+x.id,lv:x.lv,t:x.t,p,q,src:"Đọc song ngữ · "+(x.k||"")})})}catch(e){}
 try{Object.keys(LXD).forEach(key=>{const D=LXD[key];if(!D||!D.l||!D.l[1])return;const [lv,t]=key.split("|");const typ=D.l[0];
  const p=typ==="d"?(()=>{const ls=D.l[1].split("\n"),o=[];for(let i=0;i<ls.length;i+=2)o.push(ls.slice(i,i+2).join(" "));return o})():rdSplit(D.l[1]);
  const q=(D.l[2]||[]).map(([q,o,a,e])=>({t:"mc",q:esc(q),o:o.map(esc),a,e:esc(e||"")}));const f=typ==="d"?null:rdFill(p);if(f)q.push(f);
  add({id:"lx:"+key,lv:lv==="*"?"B1":lv,t:(typ==="d"?"Hội thoại · ":"")+t,p,q,src:"Bài "+lv+" · "+t})})}catch(e){}
 return RDP=P}
const RDLV=["A0","A1","A2","B1","B2","C1","C2"];
function rdPick(T){const P=rdPool();S.rdSeen=S.rdSeen||[];let seen=new Set(S.rdSeen);
 let cand=P.filter(x=>!seen.has(x.id));if(cand.length<2){S.rdSeen=S.rdSeen.slice(-Math.floor(P.length/4));seen=new Set(S.rdSeen);cand=P.filter(x=>!seen.has(x.id))}
 const li=RDLV.indexOf(T.lv),kw=new RegExp((T.t+" "+T.vi).toLowerCase().split(/[^a-zà-ỹ]+/).filter(w=>w.length>3&&!/^(and|with|the|của|và|cho)$/.test(w)).join("|")||"^$","i");
 const sc=x=>{const d=Math.abs(RDLV.indexOf(x.lv)-li);return (x.own===T.id?-5:0)+(kw.test(x.t+" "+x.src)?-2:0)+d*1.2+Math.random()*1.5};
 const pick=cand.map(x=>[sc(x),x]).sort((a,b)=>a[0]-b[0]).slice(0,2).map(z=>z[1]);
 pick.forEach(x=>S.rdSeen.push(x.id));if(S.rdSeen.length>2000)S.rdSeen=S.rdSeen.slice(-1500);try{save()}catch(e){}return pick}
const rdKey=x=>x.own?"r-"+x.own:"rp-"+x.id.replace(/[^A-Za-z0-9_-]/g,"_");
function rdHTML(T){const P=rdPool();const done=RDSEL&&RDSEL.p.every(x=>TSUB[rdKey(x)]);
 if(!RDSEL||RDSEL.tp!==TP||RDSEL.T!==T.id||(RDLAST!=="read"&&done))RDSEL={tp:TP,T:T.id,p:rdPick(T)};
 const prio=T.w.map(w=>w[0]),nSeen=new Set(S.rdSeen||[]).size;
 return `<div class="intro">${mam("calm")}<p><b>Mỗi lần vào có 2 bài đọc mới</b> lấy từ kho <b>${P.length} bài</b> (bạn đã gặp ${Math.min(nSeen,P.length)} bài, bài cũ chỉ quay lại khi đã đọc hết kho). Từ được <span class="vw demo">tô sáng</span> là từ vựng đáng học, bấm vào để xem nghĩa. Mỗi câu trả lời đúng = 1 giọt 💧.</p></div>
 ${RDSEL.p.map((x,i)=>{const key=rdKey(x),pp={t:x.t,p:x.p,q:x.q};RDQ[key]=pp;return `<h3 class="sec" style="margin-top:${i?26:6}px"><span style="background:var(--${i?"pur":"blu"})">${ic("book")}</span>Bài đọc ${i+1}/2 <small>${esc(x.src)}</small></h3><div class="rd"><article class="psg"><div class="ph"><h3>${esc(x.t)}</h3>${lvBadge(x.lv)}</div>${x.p.map((s,j)=>`<p><b class="pl2">${"ABCDEFG"[j]}</b>${markText(s,prio)}</p>`).join("")}</article>${testBlock(pp,key)}</div>`}).join("")}
 <div class="row" style="justify-content:flex-start;margin-top:14px"><button class="btn" data-act="rdnew">🔄 Đổi 2 bài khác</button></div>`}
const RDQ={};
/* thay nội dung tab Đọc */
{const _tvRd=topicView;topicView=function(){_tvRd.apply(this,arguments);try{if(TP.tab!=="read"){RDLAST=TP.tab;return}const T=TOPICS.find(x=>x.id===TP.id);if(!T)return;const b=$("lbody"),old=b.querySelector(".rd");if(!old)return;
const intro=b.querySelector(".intro");if(intro)intro.remove();old.outerHTML=`<div id="rdx">${rdHTML(T)}</div>`;RDLAST="read"}catch(e){console.error(e)}}}
/* nộp bài cho các bài lấy từ kho (khóa rp-…) */
document.addEventListener("click",ev=>{const t=ev.target.closest("[data-act]");if(!t)return;const a=t.dataset.act,k=t.dataset.key||"";
 if(a==="rdnew"){ev.stopPropagation();ev.preventDefault();RDSEL=null;topicView();try{document.getElementById("rdx").scrollIntoView({block:"start"})}catch(e){}return}
 if(a==="xsubmit"&&k.startsWith("rp-")){ev.stopPropagation();ev.preventDefault();const P=RDQ[k];if(!P)return;
  P.q.forEach((q,qi)=>{if(q.t==="fill"){const el=$("xf-"+k+"-"+qi);(TA[k]=TA[k]||{})[qi]=el?el.value:""}});TSUB[k]=true;
  const A=TA[k]||{};let ok=0;P.q.forEach((q,qi)=>{if(q.t==="fill"?fillOk(q,A[qi]):A[qi]===q.a)ok++});
  try{const g=gS();g.qa=(g.qa||0)+ok}catch(e){}try{logTest(P.q,A,"Đọc · "+P.t)}catch(e){}
  const sc=scoreOf(P.q,A);S.tsc[k]=Math.max(S.tsc[k]||0,sc);save();mark();if(sc>=70){sWin();confetti(innerWidth/2,innerHeight*.4,100)}addXP(5);topicView();return}
 if(a==="xsubmit"&&k.startsWith("r-")){/* bài của chủ đề: cộng giọt nước theo số câu đúng, phần còn lại để mã gốc xử lý */
  try{const T=TOPICS.find(x=>x.id===k.slice(2));const P=T&&T.rd;if(P){const A=Object.assign({},TA[k]||{});P.q.forEach((q,qi)=>{if(q.t==="fill"){const el=$("xf-"+k+"-"+qi);A[qi]=el?el.value:""}});let ok=0;P.q.forEach((q,qi)=>{if(q.t==="fill"?fillOk(q,A[qi]):A[qi]===q.a)ok++});const g=gS();g.qa=(g.qa||0)+ok}}catch(e){}}},true);
