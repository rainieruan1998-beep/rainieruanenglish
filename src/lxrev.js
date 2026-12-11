/* Bài 5 phần (LX): từ đã dạy ở bài LX trước đó được gắn nhãn "Ôn lại" thay vì tính là từ mới */
let LXFIRST=null;
const lxFirst=()=>{if(LXFIRST)return LXFIRST;LXFIRST={};
 L.forEach(lv=>lv.units.forEach(u=>{const k=LXD[lv.id+"|"+u.t]?lv.id+"|"+u.t:(LXD["*|"+u.t]?"*|"+u.t:null);if(!k)return;const D=LXD[k];
  D.v.forEach(v=>{const w=String(v[0]).toLowerCase().trim();if(!LXFIRST[w])LXFIRST[w]={d:D,t:u.t,lv:lv.id}})}));return LXFIRST};
{const _lxV=lxVocab;lxVocab=function(D,un){let h=_lxV.apply(this,arguments);try{const F=lxFirst();let n=0;
 D.v.forEach(v=>{const f=F[String(v[0]).toLowerCase().trim()];if(f&&f.d!==D){n++;const tag=`<b>${esc(v[0])}</b>`;const at=h.indexOf(tag);if(at>=0){h=h.slice(0,at+tag.length)+`<span class="lxrev" title="Đã học ở bài ${esc(f.lv)} · ${esc(f.t)}">🔁 Ôn lại · ${esc(f.lv)} · ${esc(f.t)}</span>`+h.slice(at+tag.length)}}});
 if(n)h=`<p class="lxrevn">🔁 ${n} từ trong bài này đã học ở bài trước, được giữ lại để ôn và dùng trong bài tập.</p>`+h}catch(e){}return h}}
{const st=document.createElement("style");st.textContent=`.lxrev{display:inline-block;margin-left:8px;padding:2px 8px;border-radius:999px;font-size:11.5px;font-weight:600;background:#eef2ff;color:#4338ca;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis;vertical-align:middle}.lxrevn{margin:0 0 12px;padding:8px 12px;border-radius:10px;background:#eef2ff;color:#3730a3;font-size:13.5px}@media (prefers-color-scheme:dark){.lxrev,.lxrevn{background:#312e81;color:#e0e7ff}}`;document.head.appendChild(st)}
