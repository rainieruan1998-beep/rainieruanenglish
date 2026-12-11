/* Hình nền cây điều ước cho toàn trang (chỉ là nền, không phải phần trồng cây) */
(function(){if(typeof document==="undefined"||typeof GTREEIMG==="undefined")return;
const u=`url(${GTREEIMG})`,st=document.createElement("style");
st.textContent=`.treebg{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden}
.treebg i{position:absolute;inset:-40px;background:${u} center/cover no-repeat;filter:blur(18px) saturate(1.05);transform:scale(1.08)}
.treebg b{position:absolute;inset:0;background:${u} center bottom/auto 100% no-repeat;-webkit-mask-image:linear-gradient(90deg,transparent,#000 22%,#000 78%,transparent);mask-image:linear-gradient(90deg,transparent,#000 22%,#000 78%,transparent)}
@media (max-aspect-ratio:3/4){.treebg b{background-size:cover;-webkit-mask-image:none;mask-image:none}}
.treebg u{position:absolute;inset:0;background:linear-gradient(180deg,rgba(247,241,230,.55),rgba(247,241,230,.70) 45%,rgba(247,241,230,.80))}
@media (prefers-color-scheme:dark){.treebg{opacity:.32}.treebg u{background:linear-gradient(180deg,rgba(11,13,23,.35),rgba(11,13,23,.6))}}
@media print{.treebg{display:none}}`;
document.head.appendChild(st);
const mk=()=>{if(document.querySelector(".treebg"))return;const d=document.createElement("div");d.className="treebg";d.setAttribute("aria-hidden","true");d.innerHTML="<i></i><b></b><u></u>";{const a=document.querySelector(".aurora");a?a.after(d):document.body.prepend(d)}};
document.body?mk():document.addEventListener("DOMContentLoaded",mk);})();
