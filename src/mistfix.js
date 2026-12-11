/* Sổ lỗi sai: sửa các câu "Dịch câu" cũ bị ghép nhầm đáp án mẫu trả lời (… · mẫu: …) */
{const MFX={"Do you have any siblings?":"Bạn có anh chị em không?"};
 const mfClean=()=>{if(!S||!S.mist)return;let ch=0;Object.keys(S.mist).forEach(k=>{const m=S.mist[k];if(!m||!/·\s*mẫu:/.test(m.a||""))return;const q=(m.q||"").replace(/\s*\(Câu này nghĩa là gì\?\)\s*$/,"").trim();
  if(MFX[q]){const nk=k.replace(/→.*$/,"→"+MFX[q]);delete S.mist[k];S.mist[nk]=Object.assign(m,{a:MFX[q],note:"Câu hỏi về anh chị em. Trả lời mẫu: Yes, I have two sisters. / No, I'm an only child."})}else delete S.mist[k];ch=1});
  if(ch)try{save()}catch(e){}};
 const mfRun=()=>{try{mfClean();if(typeof render==="function")render()}catch(e){}};setTimeout(mfRun,0);setTimeout(mfRun,800);
 const _lm=logMistake;logMistake=function(q,correct){if(correct!=null&&/·\s*mẫu:/.test(String(correct)))return;return _lm.apply(this,arguments)}}
