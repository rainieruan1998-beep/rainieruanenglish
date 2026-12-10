/* ---------- Gắn Cây Điều Ước (React) vào web: thay màn hình toàn cảnh canvas ---------- */
/* đổi số lần tưới (0–100) sang mức lớn của cây mới để khớp tên giai đoạn */
function wtG(w){const P=[[0,0],[5,.12],[15,.37],[30,.5],[50,.64],[75,.78],[99,.85],[100,1]];w=Math.max(0,Math.min(100,w));for(let i=1;i<P.length;i++)if(w<=P[i][0]){const [a,x]=P[i-1],[b,y]=P[i];return x+(y-x)*(w-a)/(b-a)}return 1}
function wtInfo(){const g=gS();return {drops:gDrops(),w:Math.min(100,g.w),g:wtG(g.w),canHang:g.w>=100}}
function wtClose(){try{WishTreeEmbed.unmount()}catch(e){}const el=document.getElementById("wtroot");if(el)el.remove();document.documentElement.style.overflow="";gRender()}
function wtCss(){if(document.getElementById("wtcss"))return;const st=document.createElement("style");st.id="wtcss";st.textContent=WTCSS+"#wtroot{position:fixed;inset:0;z-index:9999;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#f8fafc;line-height:1.5}#wtroot button{font:inherit;cursor:pointer}#wtroot>div{width:100%;height:100%}.wtthumb{width:100%;max-width:250px;height:215px;overflow:hidden;background:transparent!important;margin:0 auto}.wtthumb svg{display:block;width:100%!important;height:100%!important;max-width:none!important}";document.head.appendChild(st)}
gscOpen=function(){const g=gS();wtCss();
 let el=document.getElementById("wtroot");if(!el){el=document.createElement("div");el.id="wtroot";el.className="wtr";document.body.appendChild(el)}
 document.documentElement.style.overflow="hidden";
 const wishes=(g.wl||[]).map(x=>typeof x==="string"?x:(x.t==="w"?x.s:null)).filter(Boolean);
 WishTreeEmbed.mount(el,{growth:wtG(g.w),wishes,info:wtInfo(),getInfo:wtInfo,
  onWater:n=>{gWaterN(n);return wtInfo()},
  onHang:w=>{const g=gS();if(g.w<100)return false;g.wl.push({t:"w",s:String(w).slice(0,80)});g.f++;g.w=0;save();try{sWin()}catch(_){}return true},
  onClose:wtClose})};
addEventListener("keydown",e=>{if(e.key==="Escape"&&document.getElementById("wtroot"))wtClose()});

/* Cây trong ô "Cây điều ước": dùng cùng hình cây mới */
function wtThumbs(){if(typeof WishTreeEmbed==="undefined")return;document.querySelectorAll(".wtthumb").forEach(el=>{const v=el.dataset.g;if(el.dataset.m===v)return;wtCss();el.dataset.m=v;try{WishTreeEmbed.thumb(el,+v,[],!!(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches))}catch(e){console.error(e)}})}
new MutationObserver(()=>wtThumbs()).observe(document.documentElement,{childList:true,subtree:true});
