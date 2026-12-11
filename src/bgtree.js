/* Hình nền: cả cây điều ước nằm giữa trang (không phủ kín nền), có gió thổi lá bay và ánh đèn lấp lánh */
(function(){if(typeof document==="undefined"||typeof BGTREEIMG==="undefined")return;
const u=`url(${BGTREEIMG})`,st=document.createElement("style");
st.textContent=`.treebg{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden;background:linear-gradient(180deg,#d8c4c4 0%,#e9d3be 22%,#f3dfba 45%,#f8e6b8 62%,#fdeec5 72%,#f4e2b0 76%)}
.treebg .tbw{position:absolute;inset:0 0 0 var(--treebg-l,0px)}
.treebg .gr{position:absolute;left:0;right:0;bottom:0;height:calc(var(--tbh) * .34)}
.treebg .gr svg{width:100%;height:100%;display:block}
.treebg .cl{position:absolute;border-radius:50%;background:radial-gradient(closest-side,rgba(255,250,240,.95),rgba(255,238,220,.7) 55%,rgba(255,230,210,0));filter:blur(3px);animation:tbcl linear infinite}
.treebg .cl::before,.treebg .cl::after{content:"";position:absolute;border-radius:50%;background:inherit}
.treebg .cl::before{width:60%;height:120%;left:15%;top:-45%}.treebg .cl::after{width:45%;height:95%;left:48%;top:-30%}
.treebg .tbi{position:absolute;left:50%;bottom:0;height:min(98vh,133.33vw);aspect-ratio:3/4;transform:translateX(-50%)}
.treebg b{position:absolute;inset:0;background:${u} center/100% 100% no-repeat;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 16%,#000 84%,transparent 100%),linear-gradient(180deg,transparent 0,#000 12%);-webkit-mask-composite:source-in;mask-image:linear-gradient(90deg,transparent 0,#000 16%,#000 84%,transparent 100%),linear-gradient(180deg,transparent 0,#000 12%);mask-composite:intersect;transform-origin:50% 92%;animation:tbsway 7s ease-in-out infinite}
.treebg u{position:absolute;inset:0;background:rgba(250,244,232,.3)}
.treebg .tw{position:absolute;width:10px;height:10px;margin:-5px;border-radius:50%;background:radial-gradient(circle,#fff8d6 0 18%,rgba(255,214,102,.85) 32%,rgba(255,200,80,0) 70%);animation:tbtw 2.6s ease-in-out infinite;opacity:0}
.treebg .tw.s{width:14px;height:14px;margin:-7px;border-radius:0;background:#fff3b8;clip-path:polygon(50% 0,61% 39%,100% 50%,61% 61%,50% 100%,39% 61%,0 50%,39% 39%);filter:drop-shadow(0 0 4px #ffd76a)}
.treebg .lf{position:absolute;top:-6%;width:14px;height:8px;border-radius:0 100% 0 100%;background:linear-gradient(135deg,#9ccc5a,#5f9e35);opacity:0;animation:tbfall linear infinite}
.treebg .lf.y{background:linear-gradient(135deg,#e7d37a,#b8a640)}
.treebg{transition:background 1.5s}.treebg .ng{display:none}.treebg.nt .ng{display:block}
.treebg.nt{background:linear-gradient(180deg,#0b1030 0%,#18194a 30%,#2e2462 55%,#553a78 70%,#7a4f7f 78%)}
.treebg.nt b{filter:brightness(.62) saturate(.85) hue-rotate(-8deg)}.treebg.nt u{background:rgba(18,20,58,.28)}
.treebg.nt .cl{opacity:.18}.treebg.nt .gr{filter:brightness(.38) saturate(.8) hue-rotate(15deg)}
.treebg.nt .tw{filter:drop-shadow(0 0 6px #ffd76a)}
.bgnt .hqh h2,.bgnt .vh h1,.bgnt .vh h2,.bgnt #lvname{color:#fff8e7!important;text-shadow:0 2px 10px rgba(10,10,40,.7)}.bgnt .hqh .hqn,.bgnt .vh p,.bgnt .cinfo{color:#e7defd!important;text-shadow:0 1px 6px rgba(10,10,40,.7)}
.treebg .sk{position:absolute;inset:0 0 35% 0}
.treebg .sd{position:absolute;width:2px;height:2px;border-radius:50%;background:#fff;box-shadow:0 0 4px #fff;animation:tbst 3s ease-in-out infinite}
.treebg .mn{position:absolute;right:9%;top:8%;width:70px;height:70px;border-radius:50%;background:radial-gradient(circle at 38% 38%,#fffbe6,#f5e7b0 60%,#e6d08a);box-shadow:0 0 40px 12px rgba(255,240,190,.35)}
.treebg .ss{position:absolute;width:220px;height:2.5px;border-radius:2px;z-index:1;background:linear-gradient(90deg,#fff,rgba(200,220,255,.6) 25%,rgba(255,255,255,0));opacity:0;animation:tbss linear infinite}
.treebg .ss::before{content:"";position:absolute;left:-3px;top:-3px;width:8px;height:8px;border-radius:50%;background:#fff;box-shadow:0 0 10px 3px #cfe3ff}
@keyframes tbst{0%,100%{opacity:.25}50%{opacity:1}}
@keyframes tbss{0%{opacity:0;transform:rotate(-28deg) translateX(0)}2%{opacity:1}11%{opacity:0;transform:rotate(-28deg) translateX(-55vw)}100%{opacity:0;transform:rotate(-28deg) translateX(-55vw)}}
@keyframes tbsway{0%,100%{transform:rotate(0) skewX(0)}50%{transform:rotate(.35deg) skewX(.6deg)}}
@keyframes tbtw{0%,100%{opacity:0;transform:scale(.4)}50%{opacity:1;transform:scale(1.15)}}
@keyframes tbcl{from{transform:translateX(-30vw)}to{transform:translateX(130vw)}}
@keyframes tbfall{0%{opacity:0;transform:translate(0,0) rotate(0)}8%{opacity:.9}25%{transform:translate(9vw,22vh) rotate(160deg)}50%{transform:translate(4vw,48vh) rotate(320deg)}75%{transform:translate(14vw,72vh) rotate(500deg)}92%{opacity:.85}100%{opacity:0;transform:translate(8vw,100vh) rotate(680deg)}}
@media (prefers-color-scheme:dark){.treebg.nt{filter:none}.treebg{filter:brightness(.5) saturate(.9)}.treebg u{background:rgba(11,13,23,.25)}}
@media (prefers-reduced-motion:reduce){.treebg b,.treebg .lf,.treebg .cl,.treebg .ss,.treebg .sd{animation:none}.treebg .ss{display:none}.treebg .lf{display:none}}
@media print{.treebg{display:none}}`;
document.head.appendChild(st);
/* vị trí đèn/sao trên tán (theo % khung ảnh 3:4) */
const TW=[[26,40,0],[38,36,1],[52,30,0],[64,34,0],[75,38,1],[33,50,0],[47,45,0],[60,47,0],[70,52,1],[22,56,0],[40,58,0],[55,57,1],[80,58,0],[30,66,0],[46,64,0],[65,64,0],[35,23,1],[61,22,0],[49,72,0],[57,71,1],[14,30,1],[86,24,1],[18,14,1],[83,40,1]];
const LF=Array.from({length:12},(_,i)=>[8+((i*37)%78),(i*1.7)%14,11+(i*7)%9,i%3===0]);
const mk=()=>{if(document.querySelector(".treebg"))return;const d=document.createElement("div");d.className="treebg";d.setAttribute("aria-hidden","true");
 d.style.setProperty("--tbh","min(98vh,133.33vw)");
 const CL=[[8,60,20,90],[22,90,9,140],[40,70,4,110],[63,100,14,160],[80,55,28,120],[52,45,34,200]];
 const GR=`<svg viewBox="0 0 1000 340" preserveAspectRatio="none"><defs><linearGradient id="tbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9ad62"/><stop offset=".5" stop-color="#8d9a55"/><stop offset="1" stop-color="#6b7d4a"/></linearGradient></defs><path d="M0 40 C90 10 180 6 270 30 C330 46 380 40 430 28 C520 6 620 8 700 30 C780 50 860 20 1000 26 L1000 340 L0 340 Z" fill="#c4c79d" opacity=".75"/><path d="M0 70 C80 52 170 40 260 56 C330 68 400 60 470 52 C560 44 650 50 720 64 C820 82 900 58 1000 54 L1000 340 L0 340 Z" fill="#aab27a" opacity=".85"/><path d="M0 110 C120 84 240 76 360 96 C460 112 540 116 640 98 C760 76 880 82 1000 102 L1000 340 L0 340 Z" fill="url(#tbg)"/><path d="M0 200 C160 178 300 186 440 202 C600 220 780 194 1000 186 L1000 340 L0 340 Z" fill="#7f9150" opacity=".55"/>${Array.from({length:70},(_,i)=>{const x=i*14.6+((i*7)%9),y=110+((i*13)%60),h=10+(i*5)%14;return `<path d="M${x} ${y+h} q2 -${h*.6} ${(i%2?4:-3)} -${h}" stroke="#5e7a3a" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>`}).join("")}${Array.from({length:18},(_,i)=>`<circle cx="${(i*57+20)%1000}" cy="${180+(i*31)%140}" r="3" fill="${["#f6e7a1","#f2b6c4","#ffffff"][i%3]}" opacity=".85"/>`).join("")}</svg>`;
const SD=Array.from({length:70},(_,i)=>[(i*53+7)%100,(i*29+3)%100,(i*.37)%3,i%7===0]);
 const SS=[[80,14,0,9],[95,26,3.5,12],[66,11,6.8,10],[90,38,9.1,14],[72,20,12,11],[45,16,15,13]];
 const NG=`<div class="ng sk">${SD.map(([x,y,dl,b])=>`<i class="sd" style="left:${x}%;top:${y}%;animation-delay:-${dl}s${b?";width:3px;height:3px":""}"></i>`).join("")}</div><i class="ng mn"></i>${SS.map(([x,y,dl,du])=>`<i class="ng ss" style="left:${x}%;top:${y}%;animation-delay:${dl}s;animation-duration:${du}s"></i>`).join("")}`;
  d.innerHTML=NG+`${CL.map(([y,w,dl,du])=>`<i class="cl" style="top:${y}%;width:${w*2}px;height:${w*.7}px;animation-delay:-${dl*4}s;animation-duration:${du}s"></i>`).join("")}<div class="gr">${GR}</div><div class="tbw"><div class="tbi"><b></b>${TW.map(([x,y,s],i)=>`<i class="tw${s?" s":""}" style="left:${x}%;top:${y}%;animation-delay:${(i*.43)%2.6}s;animation-duration:${2+(i%4)*.6}s"></i>`).join("")}</div></div><u></u>${LF.map(([x,dl,du,y])=>`<i class="lf${y?" y":""}" style="left:${x}%;animation-delay:${dl}s;animation-duration:${du}s"></i>`).join("")}`;
 {const a=document.querySelector(".aurora");a?a.after(d):document.body.prepend(d)}ntc()};
const ntc=()=>{const d=document.querySelector(".treebg"),h=new Date().getHours();const n=h>=18||h<6;if(d)d.classList.toggle("nt",n);document.documentElement.classList.toggle("bgnt",n)};setInterval(ntc,60000);setTimeout(ntc,50);
const fit=()=>{const sd=document.querySelector(".side"),r=sd&&sd.getBoundingClientRect(),l=r&&getComputedStyle(sd).position!=="fixed"&&r.right<innerWidth*.5?r.right:0;document.documentElement.style.setProperty("--treebg-l",l+"px")};
addEventListener("resize",fit);setInterval(fit,1500);setTimeout(fit,300);
document.body?mk():document.addEventListener("DOMContentLoaded",mk);})();
