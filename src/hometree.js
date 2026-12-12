/* Tổng quan: thu gọn 8 thẻ "Hôm nay học gì?" để lộ hình nền cây; cây dời sang phải; nút "Ngắm cây" ẩn tạm nội dung */
{const st=document.createElement("style");st.textContent=`
.onhome .hqr{grid-template-columns:repeat(4,minmax(0,132px))!important;gap:14px 12px!important;padding:12px 2px 6px!important;justify-content:start}
.onhome .hqc{min-height:84px!important;padding:16px 10px 8px!important;border-radius:14px!important;align-items:flex-start;justify-content:flex-start}
.onhome .hqc small,.onhome .hqc .blob{display:none!important}
.onhome .hqc .stamp{font-size:8.5px!important;padding:1px 7px!important;margin-bottom:4px!important;align-self:flex-start}
.onhome .hqc b{font-size:14px!important;line-height:1.2;max-width:84px;text-align:left}
.onhome .hqc .hqi{width:38px!important;height:38px!important;right:4px!important;bottom:4px!important}
.onhome .hqc .tape{width:34px!important;height:11px!important;margin-left:-17px!important;top:-6px!important}
@media (max-width:640px){.onhome .hqr{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:10px 8px!important}.onhome .hqc{min-height:76px!important;padding:14px 6px 6px!important}.onhome .hqc b{font-size:12px!important;max-width:none}.onhome .hqc .hqi{width:28px!important;height:28px!important}.onhome .hqc .stamp{display:none}}
@media (min-width:1000px){.onhome:not(.peeking) .treebg .tbi{left:auto!important;right:-2%;transform:none!important}}
.treepeek{position:fixed;right:22px;bottom:22px;z-index:60;display:none;align-items:center;gap:8px;min-height:44px;padding:10px 16px;border-radius:999px;border:1px solid rgba(255,255,255,.7);background:rgba(255,255,255,.82);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);font:inherit;font-weight:700;font-size:14px;color:#3F3A34;box-shadow:0 10px 24px -10px rgba(40,30,20,.45);cursor:pointer}
.onhome .treepeek{display:inline-flex}
.treepeek:hover{transform:translateY(-2px)}
.peeking .ws>*:not(.treepeek){opacity:0!important;pointer-events:none!important;transform:translateY(10px);transition:opacity .45s,transform .45s}
.ws>*{transition:opacity .45s,transform .45s}
.peeking .side{opacity:.25;transition:opacity .45s}
.bgnt .treepeek{background:rgba(30,28,70,.75);color:#fff8e7;border-color:rgba(255,255,255,.25)}
`;document.head.appendChild(st)}
const treePeekSync=()=>{const on=typeof VIEW!=="undefined"&&VIEW==="home";document.documentElement.classList.toggle("onhome",on);if(!on)document.documentElement.classList.remove("peeking");
 let b=document.querySelector(".treepeek");if(!b){b=document.createElement("button");b.className="treepeek";b.type="button";b.onclick=()=>{const p=document.documentElement.classList.toggle("peeking");b.innerHTML=p?"📚 Quay lại học":"🌳 Ngắm cây";b.setAttribute("aria-pressed",p)};document.body.appendChild(b)}
 const p=document.documentElement.classList.contains("peeking");b.innerHTML=p?"📚 Quay lại học":"🌳 Ngắm cây"};
{const _homeT=home;home=function(){const r=_homeT.apply(this,arguments);try{treePeekSync()}catch(e){}return r}}
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&document.documentElement.classList.contains("peeking")){document.documentElement.classList.remove("peeking");treePeekSync()}});
setTimeout(()=>{try{treePeekSync()}catch(e){}},300);
