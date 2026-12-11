/* Hình nền: cả cây điều ước nằm giữa trang (không phủ kín nền), có gió thổi lá bay và ánh đèn lấp lánh */
(function(){if(typeof document==="undefined"||typeof BGTREEIMG==="undefined")return;
const u=`url(${BGTREEIMG})`,st=document.createElement("style");
st.textContent=`.treebg{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden}
.treebg .tbw{position:absolute;inset:2vh 0 0 var(--treebg-l,0px)}
.treebg b{position:absolute;inset:0;background:${u} center bottom/contain no-repeat;-webkit-mask-image:radial-gradient(ellipse 50% 52% at 50% 50%,#000 62%,transparent 100%);mask-image:radial-gradient(ellipse 50% 52% at 50% 50%,#000 62%,transparent 100%);transform-origin:50% 92%;animation:tbsway 7s ease-in-out infinite}
.treebg u{position:absolute;inset:0;background:rgba(247,241,230,.38)}
.treebg .tbfx{position:absolute;left:50%;bottom:0;height:100%;aspect-ratio:3/4;max-width:100%;transform:translateX(-50%)}
.treebg .tw{position:absolute;width:10px;height:10px;margin:-5px;border-radius:50%;background:radial-gradient(circle,#fff8d6 0 18%,rgba(255,214,102,.85) 32%,rgba(255,200,80,0) 70%);animation:tbtw 2.6s ease-in-out infinite;opacity:0}
.treebg .tw.s{width:14px;height:14px;margin:-7px;border-radius:0;background:#fff3b8;clip-path:polygon(50% 0,61% 39%,100% 50%,61% 61%,50% 100%,39% 61%,0 50%,39% 39%);filter:drop-shadow(0 0 4px #ffd76a)}
.treebg .lf{position:absolute;top:-6%;width:14px;height:8px;border-radius:0 100% 0 100%;background:linear-gradient(135deg,#9ccc5a,#5f9e35);opacity:0;animation:tbfall linear infinite}
.treebg .lf.y{background:linear-gradient(135deg,#e7d37a,#b8a640)}
@keyframes tbsway{0%,100%{transform:rotate(0) skewX(0)}50%{transform:rotate(.35deg) skewX(.6deg)}}
@keyframes tbtw{0%,100%{opacity:0;transform:scale(.4)}50%{opacity:1;transform:scale(1.15)}}
@keyframes tbfall{0%{opacity:0;transform:translate(0,0) rotate(0)}8%{opacity:.9}25%{transform:translate(9vw,22vh) rotate(160deg)}50%{transform:translate(4vw,48vh) rotate(320deg)}75%{transform:translate(14vw,72vh) rotate(500deg)}92%{opacity:.85}100%{opacity:0;transform:translate(8vw,100vh) rotate(680deg)}}
@media (prefers-color-scheme:dark){.treebg{opacity:.45}.treebg u{background:rgba(11,13,23,.3)}}
@media (prefers-reduced-motion:reduce){.treebg b,.treebg .lf{animation:none}.treebg .lf{display:none}}
@media print{.treebg{display:none}}`;
document.head.appendChild(st);
/* vị trí đèn/sao trên tán (theo % khung ảnh 3:4) */
const TW=[[26,40,0],[38,36,1],[52,30,0],[64,34,0],[75,38,1],[33,50,0],[47,45,0],[60,47,0],[70,52,1],[22,56,0],[40,58,0],[55,57,1],[80,58,0],[30,66,0],[46,64,0],[65,64,0],[35,23,1],[61,22,0],[49,72,0],[57,71,1],[14,30,1],[86,24,1],[18,14,1],[83,40,1]];
const LF=Array.from({length:12},(_,i)=>[8+((i*37)%78),(i*1.7)%14,11+(i*7)%9,i%3===0]);
const mk=()=>{if(document.querySelector(".treebg"))return;const d=document.createElement("div");d.className="treebg";d.setAttribute("aria-hidden","true");
 d.innerHTML=`<div class="tbw"><b></b></div><u></u><div class="tbw"><div class="tbfx">${TW.map(([x,y,s],i)=>`<i class="tw${s?" s":""}" style="left:${x}%;top:${y}%;animation-delay:${(i*.43)%2.6}s;animation-duration:${2+(i%4)*.6}s"></i>`).join("")}</div></div>${LF.map(([x,dl,du,y])=>`<i class="lf${y?" y":""}" style="left:${x}%;animation-delay:${dl}s;animation-duration:${du}s"></i>`).join("")}`;
 {const a=document.querySelector(".aurora");a?a.after(d):document.body.prepend(d)}};
const fit=()=>{const sd=document.querySelector(".side"),r=sd&&sd.getBoundingClientRect(),l=r&&getComputedStyle(sd).position!=="fixed"&&r.right<innerWidth*.5?r.right:0;document.documentElement.style.setProperty("--treebg-l",l+"px")};
addEventListener("resize",fit);setInterval(fit,1500);setTimeout(fit,300);
document.body?mk():document.addEventListener("DOMContentLoaded",mk);})();
