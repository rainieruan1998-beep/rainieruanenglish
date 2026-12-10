/* ---------- Toàn cảnh Cây điều ước: canvas, ngày (anime) / đêm (galaxy), cây lớn theo số lần tưới ---------- */
const GSC={on:false,raf:0,t0:0,g:0,target:0,night:null,demo:false,q:0,stars:[],clouds:[],shoot:[],ffly:[],last:0,W:0,H:0,dpr:1};
const GCAN=[[0,-215,68,0],[-68,-200,62,0],[68,-200,62,0],[-125,-165,58,0],[125,-165,58,0],[0,-165,65,0],[-55,-155,55,0],[55,-155,55,0],
[0,-255,56,1],[-62,-242,52,1],[62,-242,52,1],[-118,-210,54,1],[118,-210,54,1],[-162,-168,48,1],[162,-168,48,1],[-38,-195,52,1],[38,-195,52,1],[-95,-162,46,1],[95,-162,46,1],
[0,-278,42,2],[-52,-264,38,2],[52,-264,38,2],[-102,-232,38,2],[102,-232,38,2],[-145,-190,35,2],[145,-190,35,2],[-25,-225,40,2],[25,-225,40,2]];
const GCANC=[["#2d6a3e","#1f4d2c"],["#489649","#3a7d3c"],["#74bd53","#5fa544"]];
const GTAGS=[[-135,-148,24],[-92,-132,30],[-48,-140,22],[0,-128,28],[46,-138,25],[90,-130,30],[132,-146,24],[-160,-120,20],[160,-122,21],[-70,-176,22],[70,-178,23],[-20,-170,20],[24,-168,26],[-115,-188,18],[115,-190,19],[-30,-120,24],[32,-116,22],[-150,-170,18],[150,-172,18],[0,-198,20],[-82,-110,20],[84,-108,22],[-180,-145,16],[180,-148,16],[-58,-212,16],[58,-214,16]];
const GLANT=[[-105,-122],[108,-118],[-20,-150],[40,-186],[-140,-160],[150,-158]];
function gscIsNight(){const h=new Date().getHours();return h>=18||h<6}
function gscStageName(g){const w=Math.round(g*100);let s=0;GSTAGE.forEach((x,i)=>{if(w>=x[0])s=i});return ["🌰","🌱","🌿","🌳","🌳","🌲","🏮"][s]+" "+GSTAGE[s][1]+` · ${w}/100`}
function gscOpen(){const g=gS();GSC.target=Math.min(1,g.w/100);GSC.g=GSC.target;GSC.demo=false;if(GSC.night===null)GSC.night=gscIsNight();GSC.q=Math.floor(Math.random()*GMSG.length);
 let el=document.getElementById("gsc");if(!el){el=document.createElement("div");el.id="gsc";document.body.appendChild(el)}
 el.innerHTML=`<canvas id="gscc"></canvas><div class="gsch">
 <div class="gsct"><div class="gscp"><span id="gscst">${gscStageName(GSC.g)}</span><button class="gscb" data-act="gscdemo">▶ Xem lớn từ hạt</button></div>
 <div class="gscp"><button class="gscb" data-act="gscthm" id="gscthm"></button><button class="gscb gscx" data-act="gscclose" aria-label="Đóng">✕</button></div></div>
 <div class="gscbot"><div class="gscq" data-act="gscq" title="Bấm để đổi thông điệp"><small>✨ Thông điệp (bấm để đổi)</small><b id="gscqe"></b><span id="gscqv"></span></div>
 <div class="gscp gscw" id="gscw"></div></div></div>`;
 el.className=GSC.night?"night":"day";el.hidden=false;GSC.on=true;document.documentElement.style.overflow="hidden";
 gscHud();gscResize();if(!GSC.stars.length)gscInit();GSC.t0=performance.now();cancelAnimationFrame(GSC.raf);GSC.raf=requestAnimationFrame(gscLoop)}
function gscHud(){const el=document.getElementById("gsc");if(!el)return;el.className=GSC.night?"night":"day";
 document.getElementById("gscthm").textContent=GSC.night?"☀️ Bầu trời ngày":"🌌 Bầu trời sao";
 const m=GMSG[GSC.q];document.getElementById("gscqe").textContent=m[0];document.getElementById("gscqv").textContent=m[1];
 const g=gS(),dr=gDrops(),w=document.getElementById("gscw");
 w.innerHTML=g.w>=100?`<button class="gscb gscgo" data-act="gscgift">🎁 Nhận điều ước</button>`:`<span>💧 ${dr} giọt</span><button class="gscb gscgo" data-act="gscwat"${dr?"":" disabled"}>💧 Tưới</button>${dr>=10?`<button class="gscb gscgo" data-act="gscwat10">💧×10</button>`:""}`}
function gscResize(){const c=document.getElementById("gscc");if(!c)return;GSC.dpr=Math.min(1.5,window.devicePixelRatio||1);GSC.W=innerWidth;GSC.H=innerHeight;c.width=GSC.W*GSC.dpr;c.height=GSC.H*GSC.dpr}
function gscInit(){GSC.stars=Array.from({length:140},()=>({x:Math.random(),y:Math.random()*.8,r:Math.random()*1.5+.4,p:Math.random()*6.28,s:.6+Math.random()*1.2}));
 GSC.clouds=Array.from({length:5},(_,i)=>({x:i/5*1.2,y:.1+Math.random()*.25,k:.7+Math.random()*.6,v:.006+Math.random()*.005}));
 GSC.ffly=Array.from({length:22},()=>({x:Math.random()*2-1,y:-Math.random(),p:Math.random()*6.28,s:.5+Math.random()}))}
function gscClose(){GSC.on=false;cancelAnimationFrame(GSC.raf);const el=document.getElementById("gsc");if(el){el.hidden=true;el.innerHTML=""}document.documentElement.style.overflow="";gRender()}
addEventListener("resize",()=>{if(GSC.on)gscResize()});
document.addEventListener("visibilitychange",()=>{if(!GSC.on)return;if(document.hidden)cancelAnimationFrame(GSC.raf);else{GSC.last=0;GSC.raf=requestAnimationFrame(gscLoop)}});
addEventListener("keydown",e=>{if(GSC.on&&e.key==="Escape")gscClose()});
function gscLoop(now){if(!GSC.on)return;GSC.raf=requestAnimationFrame(gscLoop);if(GSC.last&&now-GSC.last<30)return;const dt=GSC.last?Math.min(.1,(now-GSC.last)/1000):.03;GSC.last=now;
 if(GSC.demo){GSC.g=Math.min(GSC.target,GSC.g+dt*.09);if(GSC.g>=GSC.target)GSC.demo=false;const s=document.getElementById("gscst");if(s)s.textContent=gscStageName(GSC.g)}
 else if(GSC.g<GSC.target){GSC.g=Math.min(GSC.target,GSC.g+dt*.25);const s=document.getElementById("gscst");if(s)s.textContent=gscStageName(GSC.g)}
 gscDraw(now/1000,dt)}
function gscDraw(t,dt){const c=document.getElementById("gscc");if(!c)return;const x=c.getContext("2d"),W=GSC.W,H=GSC.H;x.setTransform(GSC.dpr,0,0,GSC.dpr,0,0);x.clearRect(0,0,W,H);
 /* bầu trời */
 if(GSC.night){GSC.stars.forEach(s=>{const a=.35+.65*Math.abs(Math.sin(t*s.s+s.p));x.globalAlpha=a;x.fillStyle="#fff";x.beginPath();x.arc(s.x*W,s.y*H,s.r,0,6.283);x.fill()});x.globalAlpha=1;
  if(Math.random()<dt*.35)GSC.shoot.push({x:Math.random()*W*.7,y:Math.random()*H*.3,l:90+Math.random()*90,vx:620+Math.random()*300,vy:300+Math.random()*160,a:1});
  GSC.shoot=GSC.shoot.filter(s=>{s.x+=s.vx*dt;s.y+=s.vy*dt;s.a-=dt*.9;if(s.a<=0)return false;const n=Math.hypot(s.vx,s.vy),gx=s.x-s.vx/n*s.l,gy=s.y-s.vy/n*s.l,gr=x.createLinearGradient(s.x,s.y,gx,gy);gr.addColorStop(0,`rgba(255,255,255,${s.a})`);gr.addColorStop(1,"rgba(255,255,255,0)");x.strokeStyle=gr;x.lineWidth=2;x.beginPath();x.moveTo(s.x,s.y);x.lineTo(gx,gy);x.stroke();return true})}
 else{const sun=x.createRadialGradient(W*.82,H*.16,0,W*.82,H*.16,110);sun.addColorStop(0,"rgba(255,250,220,.95)");sun.addColorStop(.25,"rgba(255,240,180,.6)");sun.addColorStop(1,"rgba(255,240,180,0)");x.fillStyle=sun;x.fillRect(0,0,W,H*.5);
  GSC.clouds.forEach(cl=>{cl.x+=cl.v*dt;if(cl.x>1.25)cl.x=-.25;const cx=cl.x*W,cy=cl.y*H,k=cl.k*Math.min(1.2,W/900+.4);x.fillStyle="rgba(255,255,255,.88)";[[0,0,34],[30,-10,28],[58,0,30],[-28,4,24],[88,6,22]].forEach(([a,b,r])=>{x.beginPath();x.arc(cx+a*k,cy+b*k,r*k,0,6.283);x.fill()})})}
 /* đồi cỏ */
 const nar=W<600,bx=W/2,by=H*(nar?.7:.84),k=Math.min(W/(nar?430:520),H/(nar?560:640));
 const hill=x.createLinearGradient(0,by-40,0,H);hill.addColorStop(0,GSC.night?"#1f5a35":"#6cc24a");hill.addColorStop(1,GSC.night?"#0b2416":"#2f7d32");
 x.fillStyle=hill;x.beginPath();x.moveTo(0,H);x.lineTo(0,by+30);x.quadraticCurveTo(W*.25,by-20,bx,by-14);x.quadraticCurveTo(W*.75,by-20,W,by+30);x.lineTo(W,H);x.fill();
 gscTree(x,bx,by,k,GSC.g,t)}
function gscTree(x,bx,by,k,g,t){const wind=Math.sin(t*.9)*.6+Math.sin(t*2.1)*.25;
 if(g<.05){const s=Math.min(1,g/.05+.4);x.fillStyle="#8b5a2b";x.beginPath();x.ellipse(bx,by-4*k,9*k*s,6*k*s,0,0,6.283);x.fill();x.fillStyle="#fde68a";x.globalAlpha=.6+.4*Math.sin(t*3);x.beginPath();x.arc(bx+10*k,by-14*k,2.5*k,0,6.283);x.fill();x.globalAlpha=1;return}
 if(g<.15){const s=(g-.05)/.1,h=(10+30*s)*k,sw=wind*3*k*s;x.strokeStyle="#4ade80";x.lineWidth=4*k;x.lineCap="round";x.beginPath();x.moveTo(bx,by-4*k);x.quadraticCurveTo(bx,by-h*.6,bx+sw,by-h);x.stroke();
  x.fillStyle="#22c55e";[[-1,.9],[1,.75]].forEach(([d,f])=>{x.beginPath();x.ellipse(bx+sw+d*10*k*f,by-h+2*k,11*k*f,5*k*f,d*.5,0,6.283);x.fill()});return}
 /* thân */
 const tg=Math.min(1,(g-.15)/.6),th=(60+150*tg)*k,tw=(6+28*tg)*k,sw=wind*(2+8*tg)*k,topx=bx+sw,topy=by-th;
 const tr=x.createLinearGradient(bx-tw,0,bx+tw,0);tr.addColorStop(0,"#4a2a12");tr.addColorStop(.5,"#8b5a2b");tr.addColorStop(1,"#5b3418");x.fillStyle=tr;
 x.beginPath();x.moveTo(bx-tw*1.5,by);x.quadraticCurveTo(bx-tw*.7,by-th*.4,topx-tw*.45,topy);x.lineTo(topx+tw*.45,topy);x.quadraticCurveTo(bx+tw*.7,by-th*.4,bx+tw*1.5,by);x.closePath();x.fill();
 if(tg>.5){x.strokeStyle="#4a2a12";x.lineWidth=3*k;x.lineCap="round";[[-1,1],[1,1]].forEach(([d])=>{x.beginPath();x.moveTo(bx+d*tw*1.2,by-2*k);x.quadraticCurveTo(bx+d*tw*2.2,by+2*k,bx+d*tw*3.2,by+8*k);x.stroke()})}
 /* cành */
 const cs=g<.3?0:Math.min(1,(g-.3)/.55);
 if(cs>0){x.strokeStyle="#6b3f1f";x.lineCap="round";[[-120,-170],[120,-170],[-60,-235],[60,-235],[0,-250]].forEach(([dx,dy],i)=>{x.lineWidth=(i<2?9:7)*k*cs+1;x.beginPath();x.moveTo(topx,topy+12*k);const ex=topx+dx*k*cs*.85+wind*4*k,ey=by+dy*k*(.55+.45*cs);x.quadraticCurveTo(topx+dx*k*.3,topy-10*k,ex,ey);x.stroke()})}
 /* tán lá */
 if(g>=.18){const s=Math.min(1,(g-.18)/.62),cy0=by-th*.2;
  GCAN.forEach(([dx,dy,r,l],i)=>{const show=Math.min(1,Math.max(0,s*GCAN.length*1.2-i*.9));if(show<=0)return;const ww=wind*(4+l*3)*k,px=bx+dx*k*(.45+.55*s)+ww,py=by+dy*k*(.45+.55*s)*(.7+.3*s)+(1-s)*20*k,rr=r*k*show*(.5+.5*s);
   const gr=x.createRadialGradient(px-rr*.3,py-rr*.35,rr*.1,px,py,rr);gr.addColorStop(0,GCANC[l][0]);gr.addColorStop(1,GCANC[l][1]);x.fillStyle=gr;x.beginPath();x.arc(px,py,rr,0,6.283);x.fill()});
  /* đốm nắng / lấp lánh */
  if(s>.6){const n=GSC.night?14:8;for(let i=0;i<n;i++){const a=(i*137.5)%360*Math.PI/180,rad=(60+((i*53)%130))*k,px=bx+Math.cos(a)*rad*1.1+wind*5*k,py=by-200*k+Math.sin(a)*rad*.45,tw2=.5+.5*Math.sin(t*2+i);x.globalAlpha=tw2*(GSC.night?.9:.55);x.fillStyle=GSC.night?"#fef3c7":"#fffbe6";gscStar(x,px,py,(2+tw2*2.5)*k);x.globalAlpha=1}}}
 /* đèn lồng & thẻ điều ước khi cây đã lớn */
 if(g>=.75){const a=Math.min(1,(g-.75)/.2);
  GLANT.forEach(([dx,dy],i)=>{const px=bx+dx*k+wind*5*k,py=by+dy*k,sw2=Math.sin(t*1.6+i)*.12;x.save();x.translate(px,py);x.rotate(sw2+wind*.05);x.globalAlpha=a;x.strokeStyle="#a16207";x.lineWidth=1;x.beginPath();x.moveTo(0,0);x.lineTo(0,10*k);x.stroke();
   const glow=x.createRadialGradient(0,18*k,0,0,18*k,22*k);glow.addColorStop(0,`rgba(255,214,120,${GSC.night?.75:.35})`);glow.addColorStop(1,"rgba(255,214,120,0)");x.fillStyle=glow;x.beginPath();x.arc(0,18*k,22*k,0,6.283);x.fill();
   x.fillStyle="#f59e0b";x.beginPath();x.ellipse(0,18*k,6*k,8*k,0,0,6.283);x.fill();x.fillStyle="#fde68a";x.globalAlpha=a*(.7+.3*Math.sin(t*3+i));x.beginPath();x.ellipse(0,18*k,3*k,5*k,0,0,6.283);x.fill();x.restore();x.globalAlpha=1})}
 if(g>=.98){const nw=(gS().wl||[]).length,n=Math.min(GTAGS.length,10+nw*2);
  for(let i=0;i<n;i++){const [dx,dy,len]=GTAGS[i],px=bx+dx*k+wind*5*k,py=by+dy*k,sw2=Math.sin(t*1.8+i*1.3)*.18+wind*.08;x.save();x.translate(px,py);x.rotate(sw2);
   x.strokeStyle="#b45309";x.lineWidth=1;x.beginPath();x.moveTo(0,0);x.lineTo(0,5*k);x.stroke();
   const L=len*k,Wd=7*k;x.fillStyle="#dc2626";x.strokeStyle="#facc15";x.lineWidth=1.2;x.beginPath();x.rect(-Wd/2,5*k,Wd,L);x.fill();x.stroke();
   x.fillStyle="#fde68a";x.fillRect(-Wd/2+1.5,5*k+L*.25,Wd-3,1);x.fillRect(-Wd/2+1.5,5*k+L*.45,Wd-3,1);
   x.strokeStyle="#facc15";x.beginPath();for(let j=-1;j<=1;j++){x.moveTo(j*2*k,5*k+L);x.lineTo(j*2*k+Math.sin(t*3+i)*1.5,5*k+L+6*k)}x.stroke();x.restore()}}
 /* đom đóm ban đêm */
 if(GSC.night&&g>=.5)GSC.ffly.forEach((f,i)=>{const px=bx+(f.x*220+Math.sin(t*f.s+f.p)*18)*k,py=by+(f.y*260-20+Math.cos(t*f.s*.8+f.p)*14)*k,a=.4+.6*Math.abs(Math.sin(t*1.5+f.p));const gl=x.createRadialGradient(px,py,0,px,py,6*k);gl.addColorStop(0,`rgba(253,230,138,${a})`);gl.addColorStop(1,"rgba(253,230,138,0)");x.fillStyle=gl;x.beginPath();x.arc(px,py,6*k,0,6.283);x.fill()})}
function gscStar(x,cx,cy,r){x.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,rr=i%2?r*.35:r;x.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr)}x.closePath();x.fill()}
function gscAct(a){
 if(a==="gscene")return gscOpen();
 if(a==="gscclose")return gscClose();
 if(a==="gscthm"){GSC.night=!GSC.night;return gscHud()}
 if(a==="gscq"){GSC.q=(GSC.q+1)%GMSG.length;return gscHud()}
 if(a==="gscdemo"){GSC.g=0;GSC.demo=true;return}
 if(a==="gscwat"||a==="gscwat10"){gWaterN(a==="gscwat"?1:10);GSC.target=Math.min(1,gS().w/100);gscHud();return}
 if(a==="gscgift"){gscClose();setTimeout(()=>{const el=document.getElementById("gslot");if(el)el.scrollIntoView({behavior:"smooth",block:"center"})},60)}}
