/* Mục "Nâng cấp & từ đồng nghĩa" trong bước Từ vựng của mọi bài lộ trình */
let _SYNIPA=null;
function synIpa(w){if(!_SYNIPA){_SYNIPA={};try{KB().v.forEach(x=>{const k=String(x.w).toLowerCase();if(x.ipa&&!_SYNIPA[k])_SYNIPA[k]=x.ipa})}catch(e){}}return _SYNIPA[w.toLowerCase()]||SYNIPA[w]||""}
let _UPGM=null;
function upgRows(){if(!_UPGM){_UPGM=[];try{UPG2.forEach(r=>{const f=r.split("|");if(f.length>=6)_UPGM.push([f[0],f[2],[f[3],f[4]].filter(Boolean).join(", "),f[5],f[1]])})}catch(e){}}return _UPGM}
function synRows(words,seed,stage){const rows=[],used=new Set();
 words.forEach(w=>{const k=String(w).toLowerCase();if(used.has(k))return;const s=SYNM[k];if(s){rows.push([w,s[0],s[1],s[2]]);used.add(k)}});
 const U=upgRows();words.forEach(w=>{const k=String(w).toLowerCase();const u=U.find(x=>x[0].toLowerCase()===k);if(u&&!used.has(k)){rows.push([u[0],u[1],u[2],u[3]]);used.add(k)}});
 const lvOk=["A0","A1"].includes(stage)?["A1"]:stage==="A2"?["A1","A2"]:["A1","A2","B1","B2"];
 const pool=U.filter(u=>lvOk.includes(u[4])&&!used.has(u[0].toLowerCase()));let i=seed%Math.max(1,pool.length);
 while(rows.length<8&&pool.length){const u=pool[i%pool.length];if(!used.has(u[0].toLowerCase())){rows.push([u[0],u[1],u[2],u[3]]);used.add(u[0].toLowerCase())}i+=7;if(used.size>pool.length+words.length)break}
 return rows.slice(0,12)}
function synChip(w){w=w.trim();const ip=synIpa(w);return `<button class="synx" data-act="say" data-s="${esc(w)}"><b>${esc(w)}</b>${ip?`<small class="ipa">${esc(ip)}</small>`:""}</button>`}
function synSection(words,seed,stage){const rows=synRows(words,seed,stage);if(!rows.length)return "";
 return `<h3 class="sec"><span style="background:var(--grn)">${ic("bolt")}</span>Nâng cấp & từ đồng nghĩa <small>${rows.length} từ gốc · ${rows.reduce((n,r)=>n+r[1].split(",").length+r[2].split(",").length,0)} từ thay thế</small></h3>
 <div class="intro">${mam("calm")}<p>Thay từ cơ bản bằng <b>từ đồng nghĩa</b> để câu tự nhiên hơn, hoặc dùng <b>từ nâng cấp</b> (B2–C1) khi viết và nói IELTS. Bấm vào từ để nghe.</p></div>
 <div class="synl">${rows.map(r=>`<div class="synr"><div class="synh"><button class="say" data-act="say" data-s="${esc(r[0])}" aria-label="Nghe">${SPK}</button><b>${esc(r[0])}</b>${synIpa(r[0])?`<span class="ipa">${esc(synIpa(r[0]))}</span>`:""}<i>${esc(r[3])}</i></div><div class="sync"><span class="synt">Đồng nghĩa</span>${r[1].split(",").filter(s=>s.trim()).map(synChip).join("")}</div><div class="sync"><span class="synt up">Nâng cấp</span>${r[2].split(",").filter(s=>s.trim()).map(synChip).join("")}</div></div>`).join("")}</div>`}
const _lessonSyn=lesson;lesson=function(){_lessonSyn();try{if(cur.tab!=="vocab")return;const un=U(),lv=L[cur.l];let words=un.w.map(w=>w[0]);try{const D=LXD[lxKey()];if(D)words=D.v.map(v=>v[0]).concat(words)}catch(e){}
 const b=$("lbody"),h=synSection(words,cur.u*13+cur.l*5,lv.id);if(!h)return;const rows=b.querySelectorAll(":scope > .row");const last=rows[rows.length-1];if(last)last.insertAdjacentHTML("beforebegin",h);else b.insertAdjacentHTML("beforeend",h)}catch(e){console.error(e)}};
