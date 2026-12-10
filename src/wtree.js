/* ---------- Gắn Cây Điều Ước (React) vào web: thay màn hình toàn cảnh canvas ---------- */
function wtInfo(){const g=gS();return {drops:gDrops(),w:Math.min(100,g.w),canHang:g.w>=100}}
function wtClose(){try{WishTreeEmbed.unmount()}catch(e){}const el=document.getElementById("wtroot");if(el)el.remove();document.documentElement.style.overflow="";gRender()}
gscOpen=function(){const g=gS();
 if(!document.getElementById("wtcss")){const st=document.createElement("style");st.id="wtcss";st.textContent=WTCSS+"#wtroot{position:fixed;inset:0;z-index:9999;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#f8fafc;line-height:1.5}#wtroot button{font:inherit;cursor:pointer}#wtroot svg{overflow:visible}#wtroot>div{width:100%;height:100%}";document.head.appendChild(st)}
 let el=document.getElementById("wtroot");if(!el){el=document.createElement("div");el.id="wtroot";document.body.appendChild(el)}
 document.documentElement.style.overflow="hidden";
 const wishes=(g.wl||[]).map(x=>typeof x==="string"?x:(x.t==="w"?x.s:null)).filter(Boolean);
 WishTreeEmbed.mount(el,{growth:Math.min(1,g.w/100),wishes,info:wtInfo(),getInfo:wtInfo,
  onWater:n=>{gWaterN(n);return wtInfo()},
  onHang:w=>{const g=gS();if(g.w<100)return false;g.wl.push({t:"w",s:String(w).slice(0,80)});g.f++;g.w=0;save();try{sWin()}catch(_){}return true},
  onClose:wtClose})};
addEventListener("keydown",e=>{if(e.key==="Escape"&&document.getElementById("wtroot"))wtClose()});
