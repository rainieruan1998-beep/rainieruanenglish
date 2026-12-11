/* Hình nền cây điều ước cho toàn trang (chỉ là nền, không phải phần trồng cây) */
(function(){if(typeof document==="undefined"||typeof GTREEIMG==="undefined")return;
const u=`url(${GTREEIMG})`,st=document.createElement("style");
st.textContent=`.treebg{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden}
.treebg i{position:absolute;inset:-40px;background:${u} center/cover no-repeat;filter:blur(18px) saturate(1.05);transform:scale(1.08)}
.treebg b{position:absolute;inset:0;background:${u} center 40%/cover no-repeat}
.treebg u{position:absolute;inset:0;background:linear-gradient(180deg,rgba(247,241,230,.45),rgba(247,241,230,.6) 45%,rgba(247,241,230,.72))}
@media (prefers-color-scheme:dark){.treebg{opacity:.32}.treebg u{background:linear-gradient(180deg,rgba(11,13,23,.35),rgba(11,13,23,.6))}}
@media print{.treebg{display:none}}`;
document.head.appendChild(st);
const mk=()=>{if(document.querySelector(".treebg"))return;const d=document.createElement("div");d.className="treebg";d.setAttribute("aria-hidden","true");d.innerHTML="<i></i><b></b><u></u>";{const a=document.querySelector(".aurora");a?a.after(d):document.body.prepend(d)}};
document.body?mk():document.addEventListener("DOMContentLoaded",mk);})();
