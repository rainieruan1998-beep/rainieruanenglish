/* Chống lặp kiến thức trên lộ trình chính A0 → C2:
   mỗi điểm ngữ pháp chỉ dạy chính thức một lần. Bài tự sinh (không phải bài 5 phần LX) nếu trùng
   ngữ pháp với bài trước sẽ được đổi sang một điểm ngữ pháp CHƯA dùng, cùng cấp độ (hoặc cấp gần nhất). */
const DDLV=["A0","A1","A2","B1","B2","C1","C2"];
const ddNorm=s=>String(s||"").toLowerCase().replace(/\(.*?\)/g," ").replace(/[“”"'’]/g,"").replace(/\s+/g," ").trim();
const DDSTOP=new Set("to be the a an v n s o with and or of in on at for is are was were it its do does did vs ing word form adj adv sb sth v3 who which that this these those not no can will would have has had câu trong với và hay để của các những một khi cho".split(" "));
const DDVI=["đảo ngữ","tường thuật","bị động","mệnh đề quan hệ","câu điều kiện","so sánh","câu ước","câu chẻ","danh từ hóa","hiện tại hoàn thành","quá khứ hoàn thành","phân từ"];
const DDCORE=new Set(["although","despite","however","whereas","therefore","nevertheless","unless","whereby"]);
const ddTok=s=>{const n=ddNorm(s),t=new Set((n.match(/[a-z][a-z\-]{2,}/g)||[]).filter(w=>!DDSTOP.has(w)));DDVI.forEach(v=>{if(n.includes(v))t.add(v)});return t};
function ddSame(a,b){if(a.n===b.n)return true;const A=a.t,B=b.t;if(!A.size||!B.size)return false;let k=0,kw="",core=0;A.forEach(w=>{if(B.has(w)){k++;kw=w;if(DDCORE.has(w))core=1}});if(core)return true;const m=Math.min(A.size,B.size);if(m===1)return k===1&&kw.length>=5;return k>=2&&k>=m*0.6}
function dedupeRoad(){try{const R=KB(),G=(R.g||[]).filter(x=>!x.dup&&x.q&&x.q.length&&!/^(Thành ngữ|Phrasal)/.test(x.cat||""));
 const rule=g=>g.fl?g.fl.map(r=>r[0]+": "+r[1].map(a=>a[0]).join(" ")).join(" · "):(g.f||[]).map(a=>a[0]).join(" ");
 const gname=g=>(g.gt||g.n).replace(/\s*\(.*?\)\s*$/,"");
 const seen=[],usedG=new Set();const mk=s=>({n:ddNorm(s),t:ddTok(s)});
 const KN=new Set(G.map(x=>ddNorm(gname(x))).concat(G.map(x=>ddNorm(x.n))));
 const split=str=>{const f=String(str||"").split(/\s\+\s/),out=[];let i=0;while(i<f.length){let j=f.length,hit=0;for(;j>i+1;j--){if(KN.has(ddNorm(f.slice(i,j).join(" + ")))){hit=1;break}}if(!hit)j=i+1;
   let part=f.slice(i,j).join(" + ");if(!hit&&out.length&&(f[i].length<=10||!/[A-Za-zÀ-ỹ]{4,}/.test(f[i])))out[out.length-1]+=" + "+part;else out.push(part);i=j}return out};
 const parts=u=>{const D=LXD[u._lv+"|"+u.t]||LXD["*|"+u.t];return D?[D.g[0]]:split(u.g)};
 const isDup=p=>{const m=mk(p);return seen.some(x=>ddSame(m,x))};
 const take=p=>{seen.push(mk(p));const g=G.find(x=>ddNorm(gname(x))===ddNorm(p)||ddNorm(x.n)===ddNorm(p));if(g)usedG.add(g)};
 /* lượt 1: ghi nhận toàn bộ bài LX (cố định) trước */
 const ALL=[];DDLV.forEach(id=>{const lv=L.find(x=>x.id===id);if(lv)lv.units.forEach(u=>{u._lv=id;ALL.push(u)})});
 const isLX=u=>!!(LXD[u._lv+"|"+u.t]||LXD["*|"+u.t]);
 ALL.filter(isLX).forEach(u=>parts(u).forEach(take));
 let fixed=0;
 ALL.forEach(u=>{if(isLX(u))return;const ps=parts(u).filter(Boolean),keep=ps.filter(p=>!isDup(p));
  if(keep.length===ps.length){ps.forEach(take);return}
  if(keep.length){/* giữ phần chưa trùng, bỏ phần trùng */
   const g=G.find(x=>ddNorm(gname(x))===ddNorm(keep[0]));keep.forEach(take);if(!g){u.g=keep.join(" + ");fixed++;return}
   u.g=keep.join(" + ");if(keep.length===1)ddApply(u,g,rule,gname);fixed++;return}
  /* toàn bộ trùng → chọn điểm ngữ pháp mới chưa dùng, gần cấp độ nhất */
  const li=DDLV.indexOf(u._lv);const cand=G.filter(x=>!usedG.has(x)&&!isDup(gname(x))&&!/^Word Form/.test(x.n)).map(x=>{const d=DDLV.indexOf(x.lv);return [d<0?9:Math.abs(d-li)+(d<li?.5:0),x]}).filter(z=>z[0]<=1.5).sort((a,b)=>a[0]-b[0]);
  if(!cand.length){ps.forEach(take);return}
  const g=cand[0][1];usedG.add(g);take(gname(g));ddApply(u,g,rule,gname);fixed++});
 /* từ vựng: một từ chỉ xuất hiện ở bài đầu tiên dạy nó; bài sau bỏ từ trùng (giữ 8 từ trọng tâm của bài LX, mỗi bài giữ tối thiểu 16 từ) */
 const SW=new Set();let wdrop=0;const wk=w=>ddNorm(w[0]).replace(/^(to|a|an|the) /,"");
 ALL.forEach(u=>{const D=LXD[u._lv+"|"+u.t]||LXD["*|"+u.t],core=new Set(D?D.v.map(v=>ddNorm(v[0])):[]);
  const keep=[],dup=[];(u.w||[]).forEach(w=>{const k=wk(w);if(core.has(ddNorm(w[0]))||!SW.has(k))keep.push(w);else dup.push(w)});
  const need=Math.max(0,Math.min(16,(u.w||[]).length)-keep.length);const back=dup.slice(0,need);
  if(dup.length-back.length>0){wdrop+=dup.length-back.length;u.w=(u.w||[]).filter(w=>keep.includes(w)||back.includes(w))}
  if(u.core>u.w.length)u.core=u.w.length;u.w.forEach(w=>SW.add(wk(w)))});
 if(typeof window!=="undefined"){window.__dd=fixed;window.__wd=wdrop}}catch(e){console.error(e)}}
function ddApply(u,g,rule,gname){const gq=[];(g.q||[]).forEach(q=>gq.push([q[0],q[1],q[2],q[3]]));
 (g.dont||[]).forEach(([bad,good],i)=>{if(gq.length<3){const o=i%2?[bad,good]:[good,bad];gq.push(["Chọn câu đúng:",o,o.indexOf(good),"Câu đúng: "+good])}});
 const ex=[];gq.forEach(q=>{if(ex.length<4&&/___/.test(q[0]))ex.push([q[0].replace(/_{2,}/,q[1][q[2]]),q[3]])});(g.dont||[]).forEach(([bad,good])=>{if(ex.length<4)ex.push([good,"Tránh viết: "+bad])});
 const more=g.dont&&g.dont.length?"Lỗi hay gặp: "+g.dont.map(([b,c])=>`<s>${esc(b)}</s> → <b>${esc(c)}</b>`).join(" · "):"";
 u.g=gname(g);u.gr={p:esc(g.use||""),rule:rule(g),more,ex};u.q=gq.slice(0,3)}
{const _r216dd=road216;road216=function(){_r216dd.apply(this,arguments);dedupeRoad()}}
