/* ---------- Aurora particles, tooltip sidebar thu gọn, phím Esc ---------- */
(function(){try{const p=document.querySelector(".aurora .pts");if(p&&!p.children.length){let h="";for(let i=0;i<14;i++){const s=(2+Math.random()*4).toFixed(1),d=(16+Math.random()*22).toFixed(1),w=(-Math.random()*30).toFixed(1),x=(Math.random()*100).toFixed(1),dx=Math.round(Math.random()*120-60);h+=`<i style="left:${x}%;--s:${s}px;--d:${d}s;--w:${w}s;--dx:${dx}px"></i>`}p.innerHTML=h}}catch(e){}
 let tip=null;const side=document.getElementById("side");if(!side)return;
 side.addEventListener("mouseover",ev=>{if(!document.body.classList.contains("smini")||innerWidth<=900)return;const t=ev.target.closest("[data-tip]");if(!t)return;
  if(!tip){tip=document.createElement("div");tip.id="navtip";document.body.appendChild(tip)}const r=t.getBoundingClientRect();tip.textContent=t.dataset.tip;tip.style.left=(r.right+10)+"px";tip.style.top=(r.top+r.height/2-15)+"px";tip.classList.add("on")});
 side.addEventListener("mouseout",ev=>{if(tip&&!ev.relatedTarget?.closest?.("#side [data-tip]"))tip.classList.remove("on")});
 side.addEventListener("click",()=>{if(tip)tip.classList.remove("on")});
 document.addEventListener("keydown",ev=>{if(ev.key==="Escape")document.body.classList.remove("sdrawer")});
})();
/* ---------- Bầu trời sao: sao lấp lánh + sao băng (canvas) ---------- */
(function(){try{const cv=document.getElementById("sky");if(!cv||!cv.getContext||!window.matchMedia)return;const cx=cv.getContext("2d");
 const mqD=matchMedia("(prefers-color-scheme: dark)"),mqR=matchMedia("(prefers-reduced-motion: reduce)");
 let W=0,H=0,dpr=1,stars=[],shoot=null,nextShot=0,last=0;
 function size(){off=null;dpr=1;W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);
  const n=Math.round(W*H/(mqD.matches?2400:9000));const band=()=>{const u=Math.random(),off=(Math.random()+Math.random()+Math.random()-1.5)*H*.16;return{x:u*W,y:H*.85-u*H*.7+off}};stars=Array.from({length:n+(mqD.matches?Math.round(W*H/2600):0)},(_,i)=>{const b=i>=n?band():{x:Math.random()*W,y:Math.random()*H};return {x:b.x,y:b.y,mw:i>=n,r:Math.random()<.08?1.6+Math.random()*.8:.4+Math.random()*1.1,p:Math.random()*Math.PI*2,s:.6+Math.random()*1.6,h:Math.random()<.15?(Math.random()<.5?"200,220,255":"255,215,235"):"255,255,255"}})}
 function newShot(t){const fromLeft=Math.random()<.5,ang=(fromLeft?1:-1)*(0.45+Math.random()*0.25);
  shoot={x:fromLeft?Math.random()*W*.6:W*.4+Math.random()*W*.6,y:-20+Math.random()*H*.35,vx:(fromLeft?1:-1)*Math.cos(Math.abs(ang)),vy:Math.sin(Math.abs(ang)),len:200+Math.random()*110,sp:2.6+Math.random()*0.9,life:0,max:3000+Math.random()*1000};
  nextShot=t+3000+Math.random()*1000+2500+Math.random()*3500}
 function star(c,s,a,dark,base){c.beginPath();c.fillStyle=`rgba(${dark?s.h:base},${a.toFixed(3)})`;c.arc(s.x,s.y,s.mw?s.r*.55:dark?s.r:s.r*.8,0,6.283);c.fill();
  if(dark&&s.r>1.5){c.fillStyle=`rgba(${s.h},${(a*.18).toFixed(3)})`;c.beginPath();c.arc(s.x,s.y,s.r*3.2,0,6.283);c.fill()}}
 let off=null,tw=[];
 function bake(){const dark=mqD.matches,base=dark?"":"79,70,229";off=document.createElement("canvas");off.width=W*dpr;off.height=H*dpr;const oc=off.getContext("2d");oc.setTransform(dpr,0,0,dpr,0,0);tw=[];
  stars.forEach((s,i)=>{if(i%7===0&&tw.length<140){tw.push(s);return}star(oc,s,s.mw?.34:(dark?.35:.10)+(dark?.55:.18)*.5,dark,base)})}
 function draw(t){const dark=mqD.matches,base=dark?"":"79,70,229";cx.clearRect(0,0,W,H);if(!off)bake();cx.drawImage(off,0,0,W,H);
  for(const s of tw){const a=s.mw?(.18+.32*(.5+.5*Math.sin(s.p+t/1400*s.s))):(dark?.35:.10)+(dark?.55:.18)*(.5+.5*Math.sin(s.p+t/1000*s.s));star(cx,s,a,dark,base)}
  if(shoot){const k=shoot.life/shoot.max,fade=k<.15?k/.15:k>.75?(1-k)/.25:1,hx=shoot.x,hy=shoot.y,tx=hx-shoot.vx*shoot.len,ty=hy-shoot.vy*shoot.len;
   const g=cx.createLinearGradient(hx,hy,tx,ty),c=dark?"255,255,255":"99,102,241";g.addColorStop(0,`rgba(${c},${(.95*fade).toFixed(3)})`);g.addColorStop(.25,`rgba(${dark?"190,210,255":c},${(.45*fade).toFixed(3)})`);g.addColorStop(1,`rgba(${c},0)`);
   cx.strokeStyle=g;cx.lineWidth=1.8;cx.lineCap="round";cx.beginPath();cx.moveTo(hx,hy);cx.lineTo(tx,ty);cx.stroke();
   cx.fillStyle=`rgba(${c},${(.9*fade).toFixed(3)})`;cx.beginPath();cx.arc(hx,hy,1.8,0,6.283);cx.fill()}}
 let scr=0;addEventListener("scroll",()=>{scr=performance.now()},{passive:true});
 function loop(t){requestAnimationFrame(loop);if(document.hidden||t-last<50||t-scr<180)return;const sh=document.getElementById("sheet");if(sh&&!sh.hidden&&!shoot&&t-last<400)return;const dt=t-last;last=t;
  if(shoot){shoot.life+=dt;shoot.x+=shoot.vx*shoot.sp*dt/16;shoot.y+=shoot.vy*shoot.sp*dt/16;if(shoot.life>shoot.max||shoot.y>H+200||shoot.x<-300||shoot.x>W+300)shoot=null}
  else if(t>nextShot)newShot(t);draw(t)}
 size();addEventListener("resize",()=>{clearTimeout(size.t);size.t=setTimeout(size,200)});mqD.addEventListener?.("change",size);
 if(mqR.matches){draw(0);return}nextShot=performance.now()+2500;requestAnimationFrame(loop)}catch(e){console.error(e)}})();
