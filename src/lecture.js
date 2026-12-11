/* ================= Bài giảng trình chiếu cho từng bài (mô hình 3P: Presentation – Practice – Production) =================
   Mỗi bài trên lộ trình có 9 slide dựng tự động từ dữ liệu bài học, cùng phong cách với file mẫu của Rainie.
   Xem trong web (toàn màn hình, phím ←/→) hoặc tải về PowerPoint (.pptx). */
const LEC_C={blue:["#2563eb","#eff6ff"],teal:["#0d9488","#ecfeff"],orange:["#ea580c","#fff7ed"],red:["#e11d48","#fff1f2"],green:["#16a34a","#f0fdf4"],navy:["#1f3864","#1f3864"]};
const lecTxt=s=>String(s==null?"":s).replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/\s+/g," ").trim();
const lecCut=(s,n)=>{s=lecTxt(s);return s.length>n?s.slice(0,n-1).replace(/\s+\S*$/,"")+"…":s};
/* một dòng = mảng các đoạn [chữ, kiểu]; kiểu: b (đậm), r (đỏ), g (xanh lá), o (cam), m (mờ), a (đáp án – ẩn đến khi bấm Hiện đáp án) */
const LR=(t,k)=>[t,k||""];
function lecMistakes(un,D){const out=[];
 const src=D?String(D.g[4]||""):String((un.gr||{}).more||"");
 (src.match(/<s>(.*?)<\/s>\s*→\s*<b>(.*?)<\/b>/g)||[]).forEach(m=>{const x=m.match(/<s>(.*?)<\/s>\s*→\s*<b>(.*?)<\/b>/);out.push([lecTxt(x[1]),lecTxt(x[2])])});
 (src.match(/✗\s*([^→✓]+?)\s*→\s*✓\s*([^·✗]+)/g)||[]).forEach(m=>{const x=m.match(/✗\s*([^→✓]+?)\s*→\s*✓\s*([^·✗]+)/);out.push([lecTxt(x[1]),lecTxt(x[2]).replace(/[.]$/,"")])});
 const Q=D?D.e.filter(e=>e[0]==="mc").map(e=>[e[1],e[2],e[3]]):(un.q||[]).map(q=>[q[0],q[1],q[2]]);
 Q.forEach(([q,o,a])=>{if(out.length>=3||!/_{2,}/.test(q))return;const w=o.findIndex((x,i)=>i!==a);if(w<0)return;out.push([q.replace(/_{2,}/,o[w]),q.replace(/_{2,}/,o[a])])});
 return out.slice(0,3)}
function lecBuild(l,u){const lv=L[l],un=lv.units[u],D=LXD[lv.id+"|"+un.t]||LXD["*|"+un.t];
 const gName=D?D.g[0]:(un.g||"");const gUse=D?D.g[1]:lecTxt((un.gr||{}).p);const gRule=(D?D.g[2]:lecTxt((un.gr||{}).rule)).replace(/^\s*Công thức:\s*/i,"");
 const ex=D?D.g[3].map(x=>[x[0],x[1]]):((un.gr||{}).ex||[]).map(x=>[lecTxt(x[0]),lecTxt(x[1])]);
 const W=D?D.v.map(v=>[v[0],v[1],v[3],v[4],v[6]||[]]):(un.w||[]).map(w=>[w[0],w[1],w[2],w[3],[]]);
 const lvl=lv.id,tag=`${lvl} · Bài ${u+1}`,N=9,S=[];
 const mist=lecMistakes(un,D);
 /* 1. Bìa */
 S.push({k:"cover",chip:`BÀI GIẢNG TIẾNG ANH • ${tag}`,title:un.t.toUpperCase(),sub:gName,meta:[["Đối tượng: ",`Học viên trình độ ${lvl} – ${lv.name||""}`],["Phương pháp: ","Chuẩn sư phạm TESOL 3P (Presentation – Practice – Production)"],["Thời lượng: ","45 phút"]]});
 /* 2. Mục tiêu */
 S.push({k:"grid",chip:"TỔNG QUAN",title:"MỤC TIÊU BÀI HỌC (LESSON OBJECTIVES)",boxes:[
  {c:"blue",h:"1. Từ vựng chủ đề",L:[[LR(`Nắm ${Math.min(W.length,D?8:12)} từ về “${un.t}”: `),LR(W.slice(0,4).map(w=>w[0]).join(", "),"b"),LR("…")]]},
  {c:"teal",h:"2. Ngữ pháp trọng tâm",L:[[LR(lecCut(gName,70),"b")],[LR(lecCut(gUse,120))]]},
  {c:"orange",h:"3. Tránh lỗi hay gặp",L:mist.length?[[LR("Không viết: "),LR(lecCut(mist[0][0],60),"r")],[LR("→ Viết đúng: "),LR(lecCut(mist[0][1],60),"g")]]:[[LR("Nhận ra và tự sửa các lỗi dùng sai cấu trúc trong bài.")]]},
  {c:"green",h:"4. Vận dụng giao tiếp",L:[[LR(`Tự nói và viết được 4 câu về “${un.t}” bằng cấu trúc vừa học.`)]]}]});
 /* 3. Dẫn nhập ngữ cảnh */
 let ctx=[];if(D){const t=D.l[1];if(D.l[0]==="d")ctx=t.split("\n").slice(0,4).map(x=>{const m=x.match(/^([A-Z][a-z]*):\s*(.*)$/);return m?[LR(m[1]+": ","b"),LR(lecCut(m[2],110))]:[LR(lecCut(x,110))]});else ctx=(t.match(/[^.!?]+[.!?]/g)||[t]).slice(0,3).map(x=>[LR(lecCut(x,130))])}
 else{const E=ex.slice(0,1).concat(W.filter(w=>w[3]).slice(0,3).map(w=>[w[3],""]));ctx=E.slice(0,4).map(x=>[LR(lecCut(x[0],120),"b")].concat(x[1]?[LR("  ("+lecCut(x[1],60)+")","m")]:[]))}
 S.push({k:"stack",chip:"BƯỚC 1 • 10 PHÚT",title:"DẪN NHẬP NGỮ CẢNH (PRESENTATION)",boxes:[
  {c:"blue",h:D&&D.l[0]==="d"?"Nghe và đọc đoạn hội thoại sau:":"Đọc đoạn sau và để ý cấu trúc được dùng:",L:ctx},
  {c:"orange",h:"QUY LUẬT VÀNG CẦN NHỚ:",L:[[LR("• Cấu trúc: ","b"),LR(lecCut(gRule,150),"r")],[LR("• Dùng khi: ","b"),LR(lecCut(gUse,150))]]}]});
 /* 4. Kiến thức 1: ngữ pháp */
 S.push({k:"know",chip:"KIẾN THỨC • 15 PHÚT",title:"NHÁNH 1: "+lecCut(gName,60).toUpperCase(),boxes:[
  {c:"red",h:"Công thức:",L:[[LR(lecCut(gRule,160),"b")],[LR(lecCut(gUse,140),"m")]]},
  {c:"blue",h:"Cách dùng:",L:lecCut(gUse,260).split(/(?<=[.;])\s+/).slice(0,4).map(x=>[LR("• "+x)])},
  {c:"teal",h:"Ví dụ minh họa:",L:ex.slice(0,3).flatMap((x,i)=>[[LR(`${i+1}. `),LR(lecCut(x[0],90),"b")],[LR("    → "+lecCut(x[1],80),"m")]])}]});
 /* 5. Kiến thức 2: từ vựng */
 const W8=W.slice(0,8);
 S.push({k:"know",chip:"KIẾN THỨC • 10 PHÚT",title:"NHÁNH 2: TỪ VỰNG CHỦ ĐỀ",boxes:[
  {c:"teal",h:`Từ vựng trọng tâm về “${lecCut(un.t,40)}”:`,L:[[LR("Nghe – đọc to – đặt câu với từng từ. Chú ý trọng âm và dạng từ (word forms).","m")]]},
  {c:"blue",h:"Từ & phiên âm:",L:W8.slice(0,4).map(w=>[LR(w[0],"b"),LR("  "+w[1],"o"),LR("  "+lecCut(w[2],34))])},
  {c:"blue",h:"Từ & phiên âm (tiếp):",L:W8.slice(4,8).map(w=>[LR(w[0],"b"),LR("  "+w[1],"o"),LR("  "+lecCut(w[2],34))])}]});
 /* 6. Lỗi sai */
 const mm=mist.length?mist:[[gName,gRule]];
 S.push({k:"vs",chip:"LƯU Ý QUAN TRỌNG",title:"CẢNH BÁO LỖI SAI KINH ĐIỂN",intro:"Những lỗi người Việt hay mắc với cấu trúc này:",boxes:[
  {c:"red",h:"❌ CÁCH VIẾT SAI",L:mm.map(x=>[LR("• "+lecCut(x[0],70))]).concat([[LR("Lý do sai: dùng sai dạng hoặc sai vị trí của cấu trúc.","m")]])},
  {c:"green",h:"✅ CÁCH SỬA ĐÚNG",L:mm.map(x=>[LR("• "+lecCut(x[1],70),"g")]).concat([[LR("Ghi nhớ: ","b"),LR(lecCut(gRule,80),"m")]])}]});
 /* 7. Luyện tập 1 */
 let Q=(D?D.e.filter(e=>e[0]==="mc").map(e=>[e[1],e[2],e[3]]):(un.q||[]).map(q=>[q[0],q[1],q[2]])).filter(q=>/_{2,}/.test(q[0])&&q[1].every(o=>lecTxt(o).length<=40)).slice(0,5);
 if(Q.length<4){const pool=W.filter(w=>w[2]);pool.slice(0,8).forEach((w,i)=>{if(Q.length>=5)return;const o=[w[2],pool[(i+3)%pool.length][2],pool[(i+5)%pool.length][2]].map(x=>lecCut(x,30));if(new Set(o).size<3)return;const r=i%3;[o[0],o[r]]=[o[r],o[0]];Q.push([`“${w[0]}” nghĩa là ___`,o,r])})}
 S.push({k:"full",chip:"PRACTICE • 5 PHÚT",title:"LUYỆN TẬP 1: CHỌN ĐÁP ÁN ĐÚNG",boxes:[{c:"blue",h:"Chọn đáp án đúng để hoàn thành câu:",L:Q.map((q,i)=>[LR(`${i+1}.  ${lecCut(q[0].replace(/_{2,}/,"_______"),110)}   `),LR("("+q[1].map(lecTxt).join(" / ")+")","m"),LR("   →  "+lecTxt(q[1][q[2]]),"a")]).concat([[LR("💡 Mẹo cho giáo viên: bấm “Hiện đáp án” sau khi học viên trả lời.","m")]])}]});
 /* 8. Luyện tập 2 */
 let P2,h2;
 if(D){const wf=D.e.filter(e=>e[0]==="wf").slice(0,4),rw=D.e.filter(e=>e[0]==="rw").slice(0,1);h2="Điền dạng đúng của từ trong ngoặc, rồi viết lại câu:";
  P2=wf.map((e,i)=>[LR(`${i+1}.  ${lecCut(e[1].replace(/_{2,}/,"_______"),110)}`),LR("   →  "+e[2].split("/")[0],"a")]).concat(rw.map((e,i)=>[LR(`${wf.length+i+1}.  ${lecCut(e[1],110)}`),LR("   →  "+lecCut(e[2],100),"a")]))}
 else{h2="Điền từ vựng phù hợp vào chỗ trống:";const pool=W.filter(w=>w[3]&&new RegExp("\\b"+String(w[0]).replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\b","i").test(w[3])).slice(0,5);
  P2=pool.map((w,i)=>[LR(`${i+1}.  ${lecCut(String(w[3]).replace(new RegExp("\\b"+String(w[0]).replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\b","i"),"_______"),110)}`),LR("   →  "+w[0],"a")]);
  if(!P2.length)P2=W.slice(0,5).map((w,i)=>[LR(`${i+1}.  ${w[2]}  = ?`),LR("   →  "+w[0],"a")])}
 S.push({k:"full",chip:"PRACTICE • 5 PHÚT",title:"LUYỆN TẬP 2: "+(D?"WORD FORM & VIẾT LẠI CÂU":"ĐIỀN TỪ VỰNG"),boxes:[{c:"orange",h:h2,L:P2}]});
 /* 9. Vận dụng */
 const samp=(D?D.e.filter(e=>e[0]==="rw").map(e=>e[2]).concat(ex.map(x=>x[0])):ex.map(x=>x[0]).concat(W.filter(w=>w[3]).slice(3).map(w=>w[3]))).slice(0,4);
 S.push({k:"two",chip:"BƯỚC 4 • 10 PHÚT",title:"VẬN DỤNG THỰC TẾ (PRODUCTION)",boxes:[
  {c:"teal",h:"Nhiệm vụ của học viên:",L:[[LR(`Viết 4 câu về “${un.t}” của chính bạn:`,"b")],[LR("1. Một câu dùng "),LR(lecCut(gName,40),"o")],[LR("2. Một câu dùng 2 từ mới trong bài")],[LR("3. Một câu hỏi để hỏi bạn cùng lớp")],[LR("4. Một câu nêu cảm nghĩ hoặc kế hoạch của bạn")],[LR("Đọc to cho bạn cùng lớp nghe và sửa lỗi cho nhau.","m")]]},
  {c:"blue",h:"Bài mẫu tham khảo:",L:samp.map((x,i)=>[LR(`${i+1}. ${lecCut(x,90)}`)]).concat([[LR(`🎉 Hoàn thành ${tag}!`,"b")]])}]});
 S.forEach((s,i)=>{s.n=i+1;s.N=N});return {title:un.t,tag,S}}

/* ---------- vẽ slide trong web (khung 1280×720, tự co giãn) ---------- */
const LEC_LAY={grid:[[60,130,560,250],[660,130,560,250],[60,410,560,250],[660,410,560,250]],stack:[[60,120,1160,300],[60,445,1160,215]],know:[[60,115,1160,140],[60,280,520,380],[600,280,620,380]],vs:[[60,165,560,480],[660,165,560,480]],full:[[60,120,1160,560]],two:[[60,120,660,560],[740,120,480,560]]};
const lecSpan=([t,k])=>`<span class="lk-${k||"n"}">${esc(t)}</span>`;
function lecSlideHTML(s){
 if(s.k==="cover")return `<div class="lsl lcover"><i class="lcbar"></i><div class="lcin"><span class="lchip">${esc(s.chip)}</span><h1>${esc(s.title)}</h1><p class="lsub">${esc(s.sub)}</p><i class="lrule"></i>${s.meta.map(m=>`<p class="lmeta"><b>${esc(m[0])}</b>${esc(m[1])}</p>`).join("")}</div></div>`;
 const lay=LEC_LAY[s.k];
 return `<div class="lsl"><div class="lhd"><span class="lchip">${esc(s.chip)}</span><h2>${esc(s.title)}</h2></div>${s.intro?`<p class="lintro">${esc(s.intro)}</p>`:""}${s.boxes.map((b,i)=>{const [x,y,w,h]=lay[i],[c,f]=LEC_C[b.c];return `<div class="lbox" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-color:${c};background:${f}"><h3 style="color:${c}">${esc(b.h)}</h3>${b.L.map(l=>`<p>${l.map(lecSpan).join("")}</p>`).join("")}</div>`}).join("")}<span class="lno">${s.n}/${s.N}</span></div>`}
let LEC=null;
function lecOpen(){const d=lecBuild(cur.l,cur.u);LEC={d,i:0,ans:false};let o=document.getElementById("lecov");
 if(!o){o=document.createElement("div");o.id="lecov";o.setAttribute("role","dialog");o.setAttribute("aria-label","Bài giảng");document.body.appendChild(o)}
 o.hidden=false;document.body.style.overflow="hidden";lecRender()}
function lecRender(){const o=document.getElementById("lecov");if(!o||!LEC)return;const s=LEC.d.S[LEC.i];
 o.innerHTML=`<div class="lectop"><b>📽 Bài giảng · ${esc(LEC.d.title)}</b><span class="lecsp"></span><button class="lecb" data-lec="ans">${LEC.ans?"Ẩn đáp án":"Hiện đáp án"}</button><button class="lecb" data-lec="ppt">⬇ Tải PowerPoint</button><button class="lecb" data-lec="fs">⤢ Toàn màn hình</button><button class="lecb lecx" data-lec="x" aria-label="Đóng">✕</button></div>
 <div class="lecst"><div class="lecsc${LEC.ans?" ans":""}">${lecSlideHTML(s)}</div></div>
 <div class="lecnav"><button class="lecb" data-lec="prev" ${LEC.i?"":"disabled"}>← Trước</button><span>${LEC.i+1} / ${LEC.d.S.length}</span><button class="lecb pri" data-lec="next" ${LEC.i<LEC.d.S.length-1?"":"disabled"}>Tiếp →</button></div>`;
 lecFit()}
function lecFit(){const st=document.querySelector("#lecov .lecst"),sc=document.querySelector("#lecov .lecsc");if(!st||!sc)return;const k=Math.min(st.clientWidth/1280,st.clientHeight/720);sc.style.transform=`scale(${k})`;sc.style.left=(st.clientWidth-1280*k)/2+"px";sc.style.top=(st.clientHeight-720*k)/2+"px"}
function lecClose(){const o=document.getElementById("lecov");if(o)o.hidden=true;document.body.style.overflow="";LEC=null;if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}
/* ---------- xuất PowerPoint bằng PptxGenJS (tải khi cần) ---------- */
function lecLoadPptx(){return new Promise((ok,no)=>{if(window.PptxGenJS)return ok();const s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/pptxgenjs/3.12.0/pptxgen.bundle.js";s.onload=()=>ok();s.onerror=()=>no(new Error("load"));document.head.appendChild(s)})}
const LEC_K={b:{bold:true,color:"1E293B"},r:{bold:true,color:"E11D48"},g:{bold:true,color:"16A34A"},o:{color:"EA580C"},m:{color:"64748B",italic:true},a:{bold:true,color:"16A34A"},n:{color:"1E293B"}};
async function lecPptx(){try{toast("Đang tạo file PowerPoint…",innerWidth/2,80,true)}catch(e){}
 try{await lecLoadPptx()}catch(e){try{toast("Không tải được công cụ tạo PowerPoint. Kiểm tra kết nối mạng rồi thử lại.",innerWidth/2,80,true)}catch(_){}return}
 const d=LEC.d,p=new PptxGenJS();p.layout="LAYOUT_WIDE";p.title=d.title;const px=v=>v/96;
 d.S.forEach(s=>{const sl=p.addSlide();sl.background={color:"FFFFFF"};
  if(s.k==="cover"){sl.background={color:"1F3864"};sl.addShape(p.ShapeType.rect,{x:0,y:0,w:.18,h:7.5,fill:{color:"14B8A6"}});
   sl.addText(s.chip,{x:.9,y:1.5,w:4.6,h:.4,fontSize:11,bold:true,color:"FFFFFF",fill:{color:"14B8A6"},rectRadius:.08,shape:p.ShapeType.roundRect,align:"center",fontFace:"Arial"});
   sl.addText(s.title,{x:.9,y:2.05,w:11,h:1.4,fontSize:38,bold:true,color:"FFFFFF",fontFace:"Arial",valign:"top"});
   sl.addText(s.sub,{x:.9,y:3.5,w:11,h:.6,fontSize:18,color:"DBEAFE",fontFace:"Arial"});
   sl.addShape(p.ShapeType.line,{x:.9,y:4.3,w:2.6,h:0,line:{color:"F97316",width:3}});
   sl.addText(s.meta.map(m=>[{text:m[0],options:{bold:true,color:"FB923C"}},{text:m[1]+"\n",options:{color:"FFFFFF"}}]).flat(),{x:.9,y:4.5,w:11,h:1.4,fontSize:16,fontFace:"Arial",valign:"top"});return}
  sl.addShape(p.ShapeType.rect,{x:0,y:0,w:13.333,h:.92,fill:{color:"1F3864"}});
  sl.addText(s.chip,{x:.35,y:.24,w:1.9,h:.44,fontSize:9,bold:true,color:"FFFFFF",fill:{color:"14B8A6"},shape:p.ShapeType.roundRect,rectRadius:.08,align:"center",fontFace:"Arial",fit:"shrink"});
  sl.addText(s.title,{x:2.45,y:.16,w:10.5,h:.6,fontSize:20,bold:true,color:"FFFFFF",fontFace:"Arial",fit:"shrink"});
  sl.addText(`${s.n}/${s.N}`,{x:12.4,y:7.1,w:.8,h:.3,fontSize:9,color:"94A3B8",align:"right"});
  if(s.intro)sl.addText(s.intro,{x:.62,y:1.1,w:12,h:.4,fontSize:14,bold:true,color:"1E293B",fontFace:"Arial"});
  const lay=LEC_LAY[s.k];s.boxes.forEach((b,i)=>{const [x,y,w,h]=lay[i],[c,f]=LEC_C[b.c];
   sl.addShape(p.ShapeType.roundRect,{x:px(x),y:px(y),w:px(w),h:px(h),fill:{color:f.slice(1)},line:{color:c.slice(1),width:2},rectRadius:.15});
   const runs=[{text:b.h+"\n",options:{bold:true,color:c.slice(1),fontSize:19}}];b.L.forEach(l=>{l.forEach(([t,k],j)=>runs.push({text:t+(j===l.length-1?"\n":""),options:Object.assign({fontSize:16},LEC_K[k||"n"])}))});
   sl.addText(runs,{x:px(x)+.15,y:px(y)+.1,w:px(w)-.3,h:px(h)-.2,valign:"top",fontFace:"Arial",paraSpaceAfter:6})})});
 const fn=("Bai giang "+d.tag.replace(/ · /g," ")+" "+d.title).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").replace(/[^A-Za-z0-9 _.-]/g,"").replace(/\s+/g," ").trim();
 let dl=null;try{dl=window.claude&&window.claude.use?await window.claude.use("downloads"):null}catch(e){}
 if(dl){try{const blob=await p.write({outputType:"blob"});await dl.save({filename:fn+".pptx",data:blob});return}catch(e){if(e&&(e.code==="declined"||e.code==="rate_limited"))return}}
 try{await p.writeFile({fileName:fn+".pptx"})}catch(e){try{toast("Chưa tải được file, thử lại nhé.",innerWidth/2,80,true)}catch(_){}}}
document.addEventListener("click",ev=>{const t=ev.target.closest("[data-lec]");if(!t)return;ev.preventDefault();ev.stopPropagation();const a=t.dataset.lec;
 if(a==="open"){lecOpen();return}if(!LEC)return;
 if(a==="x")lecClose();else if(a==="next"&&LEC.i<LEC.d.S.length-1){LEC.i++;lecRender()}else if(a==="prev"&&LEC.i>0){LEC.i--;lecRender()}
 else if(a==="ans"){LEC.ans=!LEC.ans;lecRender()}else if(a==="ppt")lecPptx();
 else if(a==="fs"){const o=document.getElementById("lecov");(document.fullscreenElement?document.exitFullscreen():o.requestFullscreen?o.requestFullscreen():Promise.resolve()).then(()=>setTimeout(lecFit,120)).catch(()=>{})}},true);
document.addEventListener("keydown",ev=>{if(!LEC)return;if(ev.key==="ArrowRight"||ev.key==="PageDown"){if(LEC.i<LEC.d.S.length-1){LEC.i++;lecRender()}ev.preventDefault();ev.stopPropagation()}else if(ev.key==="ArrowLeft"||ev.key==="PageUp"){if(LEC.i>0){LEC.i--;lecRender()}ev.preventDefault();ev.stopPropagation()}else if(ev.key==="Escape"){lecClose();ev.stopPropagation()}},true);
addEventListener("resize",()=>{if(LEC)lecFit()});
/* nút mở bài giảng trên đầu mỗi bài học */
{const _lessonLec=lesson;lesson=function(){_lessonLec.apply(this,arguments);try{const pr=document.getElementById("lprog");if(pr&&!pr.querySelector(".leco"))pr.insertAdjacentHTML("beforeend",`<button class="leco" data-lec="open" title="Xem bài giảng trình chiếu của bài này">📽 Bài giảng</button>`)}catch(e){}}}
(function(){if(typeof document==="undefined")return;const st=document.createElement("style");st.textContent=`
.leco{border:0;border-radius:999px;padding:6px 14px;font:700 14px/1 inherit;background:#1f3864;color:#fff;cursor:pointer;box-shadow:0 4px 12px -6px rgba(15,23,42,.6)}.leco:hover{background:#14b8a6}
#lecov{position:fixed;inset:0;z-index:300;background:rgba(15,23,42,.92);display:flex;flex-direction:column;color:#fff}
#lecov[hidden]{display:none}
.lectop,.lecnav{display:flex;align-items:center;gap:8px;padding:10px 14px;flex-wrap:wrap}.lectop b{font-size:15px}.lecsp{flex:1}
.lecnav{justify-content:center;gap:16px;font-weight:700}
.lecb{border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:#fff;border-radius:10px;padding:8px 12px;font:600 14px/1 inherit;cursor:pointer}.lecb:hover:not([disabled]){background:#14b8a6;border-color:#14b8a6}.lecb[disabled]{opacity:.35;cursor:default}.lecb.pri{background:#2563eb;border-color:#2563eb}
.lecst{position:relative;flex:1;min-height:0;margin:0 10px}
.lecsc{position:absolute;width:1280px;height:720px;transform-origin:0 0}
.lsl{position:absolute;inset:0;background:#fff;border-radius:10px;overflow:hidden;color:#1e293b;font-family:Arial,"Be Vietnam Pro",sans-serif}
.lhd{position:absolute;left:0;right:0;top:0;height:88px;background:#1f3864;display:flex;align-items:center;gap:22px;padding:0 34px}
.lhd h2{margin:0;color:#fff;font-size:31px;font-weight:800;letter-spacing:.2px;line-height:1.15}
.lchip{background:#14b8a6;color:#fff;font-size:15px;font-weight:800;border-radius:8px;padding:8px 14px;white-space:nowrap;max-width:240px;text-align:center}
.lintro{position:absolute;left:60px;top:110px;margin:0;font-size:23px;font-weight:700}
.lbox{position:absolute;border:3px solid;border-radius:22px;padding:18px 24px;box-shadow:0 6px 0 -1px rgba(15,23,42,.12);overflow:hidden}
.lbox h3{margin:0 0 12px;font-size:26px;font-weight:800}
.lbox p{margin:0 0 11px;font-size:23px;line-height:1.38}
.lk-b{font-weight:700}.lk-r{color:#e11d48;font-weight:700}.lk-g{color:#16a34a;font-weight:700}.lk-o{color:#ea580c}.lk-m{color:#64748b;font-size:.88em}
.lk-a{color:#16a34a;font-weight:700;visibility:hidden}.ans .lk-a{visibility:visible}
.lno{position:absolute;right:22px;bottom:12px;font-size:13px;color:#94a3b8}
.lcover{background:#1f3864;color:#fff}.lcbar{position:absolute;left:0;top:0;bottom:0;width:18px;background:#14b8a6}
.lcin{position:absolute;left:86px;right:86px;top:140px}.lcin h1{font-size:60px;line-height:1.12;margin:22px 0 14px;font-weight:800}
.lsub{font-size:30px;color:#dbeafe;margin:0 0 26px}.lrule{display:block;width:250px;height:4px;background:#f97316;margin:0 0 26px}
.lmeta{font-size:23px;margin:0 0 10px;color:#fff}.lmeta b{color:#fb923c}
`;document.head.appendChild(st)})();
