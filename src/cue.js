/* ---------- Gợi ý từ gốc / nghĩa tiếng Việt cho câu tự gõ chỗ trống ---------- */
const IRRL=(()=>{const m={};`child children|man men|woman women|foot feet|tooth teeth|mouse mice|person people|goose geese|go went gone goes going|be is am are was were been being|have has had having|do does did done doing|take took taken|eat ate eaten|write wrote written|buy bought|catch caught|think thought|bring brought|come came|become became|get got gotten|make made|say said|tell told|know knew known|give gave given|find found|leave left|feel felt|keep kept|meet met|run ran|sit sat|speak spoke spoken|break broke broken|choose chose chosen|drink drank drunk|drive drove driven|begin began begun|swim swam swum|sing sang sung|fly flew flown|grow grew grown|steal stole stolen|build built|send sent|spend spent|teach taught|understand understood|stand stood|win won|lose lost|pay paid|sleep slept|see saw seen|hear heard|read|put|cut|let|set|hit|cost|hurt|shut|forget forgot forgotten|fall fell fallen|forgive forgave forgiven|hide hid hidden|ride rode ridden|rise rose risen|shake shook shaken|show showed shown|throw threw thrown|wake woke woken|wear wore worn|bite bit bitten|blow blew blown|draw drew drawn|lie lay lain|lead led|lend lent|light lit|mean meant|sell sold|shoot shot|sink sank sunk|smell smelt|spell spelt|stick stuck|strike struck|swing swung|tear tore torn|freeze froze frozen|good better best|bad worse worst|far further furthest|many more most|much|little less least|leaf leaves|life lives|knife knives|wife wives|half halves|shelf shelves|wolf wolves|potato potatoes|tomato tomatoes`.split("|").forEach(g=>{const a=g.split(" ");a.forEach(x=>m[x]=a[0])});return m})();
const CUEFN=new Set("a an the in on at to for of by with from into onto about some any much many few little who whom which that whose where when why how what if unless although though because so but and or nor than as yet already just still ever never not no this these those there here it its it's me my mine your yours his her hers our ours their theirs us them him she he we they i you do does did can could will would shall should may might must".split(" "));
function cueLemma(w){w=String(w).toLowerCase().trim();if(IRRL[w])return IRRL[w];const D=fullD(),c=[];
 if(/ies$/.test(w))c.push(w.replace(/ies$/,"y"));if(/ied$/.test(w))c.push(w.replace(/ied$/,"y"));if(/ier$/.test(w))c.push(w.replace(/ier$/,"y"));if(/iest$/.test(w))c.push(w.replace(/iest$/,"y"));
 if(/(ss|x|ch|sh|o|z)es$/.test(w))c.push(w.replace(/es$/,""));if(/[^s]s$/.test(w))c.push(w.replace(/s$/,""));
 if(/([b-df-hj-np-tv-z])\1(ing|ed|er|est)$/.test(w))c.push(w.replace(/([b-df-hj-np-tv-z])\1(ing|ed|er|est)$/,"$1"));
 if(/ily$/.test(w))c.push(w.replace(/ily$/,"y"));if(/ly$/.test(w)&&w.length>4)c.push(w.replace(/ly$/,""));
 if(/ing$/.test(w)){c.push(w.replace(/ing$/,""));c.push(w.replace(/ing$/,"e"))}
 if(/ed$/.test(w)){c.push(w.replace(/ed$/,""));c.push(w.replace(/d$/,""))}
 if(/est$/.test(w)){c.push(w.replace(/est$/,""));c.push(w.replace(/st$/,""))}
 if(/er$/.test(w)&&w.length>4){c.push(w.replace(/er$/,""));c.push(w.replace(/r$/,""))}
 for(const x of c)if(x.length>1&&(D[x]||IRRL[x]===x))return x;return c.length&&!D[w]?c[0]:w}
function cueHead(ans){const t=String(ans).toLowerCase().replace(/[^a-z' -]/g," ").trim().split(/\s+/).filter(Boolean);
 const AUX=new Set(["will","would","have","has","had","been","be","is","am","are","was","were","being","not","to","more","most","less","least","did","does","do","can","could","should","must","might","may","'ll","shall","get","got","going","better","rather","used","supposed","'d"]);
 const content=t.filter(x=>!AUX.has(x));return content.length?content[content.length-1]:t.length===1?t[0]:""}
function addCue(it){if(!it||it.t!=="type"||it.dict||it.cue||!it.q||!/_{2,}/.test(it.q))return it;if(/_{2,}\s*\(/.test(it.q))return it;
 const ans=Array.isArray(it.ans)?it.ans[0]:it.ans,head=cueHead(ans),L=cueLemma(head),D=fullD();let cue="",kind="";
 const opts=(it.o2||[]).filter(Boolean),AUXH=new Set(["have","be","do","will","would","can","could","should","must","might","may","shall","get"]),multi=String(ans).trim().split(/\s+/).length>1,vi=x=>D[x]&&D[x][2]?D[x][2].replace(/\s*\(.*?\)\s*/g," ").split(/[;,]/)[0].trim():"";
 if(!/[a-z]/i.test(ans)){if(opts.length>1){cue=opts.join(" / ");kind="opt"}}
 else if(opts.length>1){const cnt={};opts.forEach(o=>{const l=cueLemma(cueHead(o));cnt[l]=(cnt[l]||0)+1});const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0];
  if(top&&top[1]>=2&&top[0]===L&&!CUEFN.has(L)&&!(multi&&AUXH.has(L))){cue=L;kind="base"}
  else if(!multi&&!CUEFN.has(head)&&vi(head)&&opts.every(o=>!CUEFN.has(String(o).toLowerCase()))){cue=vi(head);kind="vi"}
  else{cue=opts.join(" / ");kind="opt"}}
 else{if(L&&L!==head.toLowerCase()&&!CUEFN.has(L)&&!AUXH.has(L)){cue=L;kind="base"}
  else if(multi&&L&&!CUEFN.has(L)&&!AUXH.has(L)){cue=L;kind="base"}
  else if(vi(head)){cue=vi(head);kind="vi"}}
 if(kind==="base"&&opts.length>1&&new RegExp("\\b"+L+"\\b","i").test(it.q.replace(/_{2,}/,""))&&!/_{2,}\s*$/.test(it.q)){const qq=it.q.replace(/_{2,}/,"");if(multi){cue=opts.join(" / ");kind="opt"}}
 const perm=x=>String(x).toLowerCase().split(/\s+/).sort().join(" ");if(kind==="base"&&multi&&opts.some(o=>o!==ans&&perm(o)===perm(ans))){cue=opts.join(" / ");kind="opt"}
 if(!cue)return it;
 it.q=it.q.replace(/_{2,}/,m=>m+" ("+cue+")");it.cue=kind;
 it.sub=kind==="base"?"Viết dạng đúng của từ trong ngoặc":kind==="vi"?"Gõ từ tiếng Anh có nghĩa như trong ngoặc":"Chọn một từ trong ngoặc rồi gõ lại";return it}
