/* ---------- Lộ trình 108 bài: 9 chặng × 12 bài, lấy dữ liệu từ kho từ vựng & ngữ pháp ---------- */
const R108={
 A0:[["Cơ thể & cảm giác","have / has",["body"]],["Con vật quanh ta","can / can't",["animals"]],["Nghề nghiệp","Mạo từ a / an",["jobs"]],["Thời tiết hôm nay","Câu hỏi Wh- với to be",["weather"]],["Gia đình nhỏ của tôi","Tính từ sở hữu",["family"]],["Một ngày của tôi","Hiện tại đơn (Present Simple)",["K:A0","greet"]],["Câu sinh tồn khi đi chơi","Động từ to be",["K:A0","travel"]],["Ôn tập chặng A0","Hiện tại đơn (Present Simple)",["home","days","clothes","classroom"]]],
 A1:[["Sở thích & thời gian rảnh","Hiện tại tiếp diễn (Present Continuous)",["hobbies"]],["Khu phố của tôi","There is / There are",["town"]],["Đi lại bằng xe buýt, taxi","Câu mệnh lệnh",["transport"]],["Gọi điện & nhắn tin","I'd like + N / to V",["phone"]],["Lễ hội & ngày Tết","be going to (dự định)",["festivals"]],["Thể thao & vận động","Hiện tại đơn hay hiện tại tiếp diễn?",["sports","B:Healthcare@A1"]]],
 A2:[["Phim ảnh & giải trí","Hiện tại hoàn thành (Present Perfect)",["movies"]],["Nấu ăn ở nhà","some / any",["cooking"]],["Mua hàng online","Could you + V…?",["eshop"]],["Đặt phòng khách sạn","will cho lời hứa & quyết định",["hotel"]],["Trường học & thầy cô","Hiện tại hoàn thành với since / for",["school"]],["Cảm xúc & tính cách","Modal Verbs of Obligation & Advice",["B:Psychology@A2","B:Healthcare@A2"]]],
 B1:[["Bạn bè & các mối quan hệ","Mệnh đề quan hệ who / which / that",["friends","B:Psychology@B1"]],["Tiền bạc & chi tiêu","Câu điều kiện loại 2 (giả định hiện tại)",["money","B:Business & Finance@B1"]],["Học tập suốt đời","Gerunds vs. To-Infinitives",["learning","B:Academic Writing@B1"]],["Du lịch & sự cố","Quá khứ hoàn thành khi kể chuyện",["travelfix","B:Everyday Idioms@B1"]],["Ẩm thực & văn hóa","Bị động khi mô tả món ăn",["foodculture","B:Healthcare@B1"]],["Pháp luật & đời sống","used to + V",["B:Law & Politics@B1","B:Media & Communication@B1"]]],
 B2:[["Đàm phán & thương lượng","provided that / as long as",["nego","B:Business & Finance@B2"]],["Thời trang nhanh & tiêu dùng","Although / Even though + mệnh đề",["fastfashion","B:Environment@B2"]],["Làm việc từ xa","Mệnh đề phân từ (Having + V3 / V-ing)",["remote","B:Work & Careers@B2"]],["Nghệ thuật & văn hóa toàn cầu","so + adj / such + (a) + adj + N … that",["arts","globalculture"]],["Khoa học & công nghệ mới","Câu điều kiện hỗn hợp (Mixed Conditionals)",["science","B:Science & AI@B2"]],["Lãnh đạo & làm việc nhóm","Động từ khuyết thiếu hoàn thành: should have / could have",["leader","B:Psychology@B2"]]],
 C1:[["Kinh tế toàn cầu","Danh từ hóa (Nominalisation)",["econ","B:Business & Finance@C1"]],["AI & đạo đức","Câu giả định sau It is essential that",["ai","bioethics","B:Science & AI@C1"]],["Y tế cộng đồng","Hedging: tend to / appear to / is likely to",["publichealth","B:Healthcare@C1"]],["Luật & quyền lực","Đảo ngữ Not only … but also",["B:Law & Politics@C1"]],["Truyền thông & dư luận","Câu chẻ với What",["B:Media & Communication@C1","privacy"]],["Tâm lý học hành vi","Đảo ngữ điều kiện: Were / Should / Had",["B:Psychology@C1"]]],
 IELTS:[["Đô thị hóa","despite / in spite of vs although",["urban","B:Environment@C1"]],["Toàn cầu hóa & ngôn ngữ","Câu điều kiện loại 2 khi đưa đề nghị",["globalculture","language","B:Academic Writing@C1"]],["Tội phạm & hình phạt","Passive Voice",["B:Law & Politics@B2"]],["Truyền thông & quảng cáo","Cleft Sentences for Emphasis",["ads","B:Media & Communication@B2"]],["Già hóa dân số","Câu giả định sau suggest / recommend / insist",["ageing","B:Healthcare@B2"]],["Không gian & khám phá","Đảo ngữ với Never / Rarely / Seldom",["space","B:Science & AI@B2"]]],
 TOEIC:[["Giới thiệu công ty","Hiện tại đơn (Present Simple)",["B:Business & Finance@B1","office"]],["Lịch họp & cuộc hẹn","will cho lời hứa & quyết định",["office","B:Work & Careers@B1"]],["Viết email công việc","Could you + V…?",["B:Work & Careers@B2","office"]],["Tuyển dụng & phỏng vấn","Hiện tại hoàn thành hay quá khứ đơn?",["interview","B:Work & Careers@C1"]],["Đơn hàng & giao nhận","Bị động hiện tại đơn",["eshop","B:Business & Finance@B2"]],["Tài chính & ngân sách","So sánh hơn & so sánh nhất",["money","B:Business & Finance@A2"]],["Công tác & đặt phòng","Câu hỏi gián tiếp",["hotel","travel"]],["Quảng cáo & tiếp thị","Câu điều kiện loại 1",["ads","B:Media & Communication@B1"]],["Sản xuất & kho vận","Passive Voice",["B:Business & Finance@C1","B:Science & AI@B1"]],["Hợp đồng & đàm phán","provided that / as long as",["nego","B:Law & Politics@B2"]],["Chăm sóc khách hàng","should / shouldn't + V",["B:Business & Finance@A1","B:Psychology@B1"]],["Báo cáo & số liệu","Reported Speech",["B:Academic Writing@B1","B:Academic Writing@B2"]]],
 "Đi làm":[["Ngày đầu đi làm","Hiện tại tiếp diễn (Present Continuous)",["office","B:Work & Careers@B1"]],["Small talk với đồng nghiệp","Hiện tại hoàn thành (Present Perfect)",["friends","B:Everyday Idioms@B1"]],["Nhận & giao việc","Câu mệnh lệnh",["B:Work & Careers@B2"]],["Họp nhóm & đưa ý kiến","Câu điều kiện loại 2 khi đưa đề nghị",["leader","B:Everyday Idioms@B2"]],["Thuyết trình trước sếp","Câu chẻ It is / was … that",["B:Academic Writing@B2","B:Media & Communication@B2"]],["Gọi điện công việc","I'd like + N / to V",["phone","B:Business & Finance@A2"]],["Xin nghỉ & xin phép","Could you + V…?",["B:Healthcare@B1","B:Work & Careers@B1"]],["Phản hồi & góp ý","Động từ khuyết thiếu hoàn thành: should have / could have",["B:Psychology@B2"]],["Deadline & quản lý thời gian","Hiện tại hoàn thành với since / for",["B:Work & Careers@C1","B:Everyday Idioms@C1"]],["Đàm phán lương & thăng tiến","Câu điều kiện loại 1",["B:Business & Finance@C1","B:Work & Careers@C1"]],["Làm việc online & công cụ số","used to / be used to / get used to",["remote","apps","B:Science & AI@B2"]],["Văn hóa doanh nghiệp","Mệnh đề quan hệ who / which / that",["B:Work & Careers@C1","B:Psychology@C1"]]]};
const R108LV={A0:"A0",A1:"A1",A2:"A2",B1:"B1",B2:"B2",C1:"C1",IELTS:"C1",TOEIC:"B1","Đi làm":"B1"};
const R108STAGE=[["TOEIC","TOEIC Công sở","Từ vựng và mẫu câu hay gặp trong đề TOEIC: họp, email, đơn hàng, tài chính, tuyển dụng."],["Đi làm","Tiếng Anh Đi làm","Giao tiếp nơi công sở: small talk, giao việc, họp nhóm, thuyết trình, phản hồi và đàm phán."]];
const R108KW={
"Cơ thể & cảm giác":"head hand eye ear nose mouth leg arm foot body hurt tired happy sad hungry cold hot",
"Gia đình nhỏ của tôi":"mother father brother sister son daughter baby grandmother grandfather parents family uncle aunt cousin wife husband child",
"Một ngày của tôi":"get up wake breakfast lunch dinner shower school work home bed morning evening night every day",
"Câu sinh tồn khi đi chơi":"where how much ticket toilet bus hotel map left right help water sorry please thank",
"Ôn tập chặng A0":"house room kitchen bed day week month colour shirt shoes book pen desk",
"Tài chính & ngân sách":"budget cost profit loss revenue tax invoice expense finance money bank account income spend price",
"Công tác & đặt phòng":"hotel book booking reservation flight trip check in check out room luggage airport travel",
"Lịch họp & cuộc hẹn":"meeting schedule appointment calendar agenda postpone deadline conference colleague office",
"Viết email công việc":"email attach reply forward request confirm regarding inform report sincerely",
"Đơn hàng & giao nhận":"order deliver delivery shipping package customer refund invoice warehouse supplier goods",
"Sản xuất & kho vận":"manufacture factory production supply chain logistics warehouse goods export import stock",
"Chăm sóc khách hàng":"customer service complaint refund apologise satisfied feedback client help loyalty",
"Ngày đầu đi làm":"colleague office manager team staff desk introduce workplace employee job new",
"Small talk với đồng nghiệp":"weekend weather colleague chat lunch coffee plans hobby how are you",
"Nhận & giao việc":"task assign deadline delegate workload manager responsible project report",
"Xin nghỉ & xin phép":"day off leave sick permission absent holiday request allow manager",
"Gọi điện công việc":"call phone message hold on speak line voicemail contact extension",
"Phản hồi & góp ý":"feedback criticism improve praise performance review suggest appraisal",
"Deadline & quản lý thời gian":"deadline time schedule priority procrastinate workload late urgent overtime",
"Đàm phán lương & thăng tiến":"salary raise promotion negotiate bonus career benefits perks pay",
"Họp nhóm & đưa ý kiến":"meeting opinion agree disagree suggest team idea discuss point",
"Thuyết trình trước sếp":"presentation slide audience introduce conclude chart data point summarise",
"Hợp đồng & đàm phán":"contract negotiate terms agreement sign deal clause compromise lawyer",
"Quảng cáo & tiếp thị":"advert advertise marketing brand campaign consumer target promote sales",
"Tuyển dụng & phỏng vấn":"interview candidate recruit hire vacancy CV experience qualification skill apply",
"Giới thiệu công ty":"company headquarters branch employee product service founded client market",
"Báo cáo & số liệu":"report data figure chart increase decrease percentage survey statistics",
"Thời trang nhanh & tiêu dùng":"fashion clothes consumer waste cheap brand trend recycle",
"Đô thị hóa":"city urban traffic housing population congestion infrastructure",
"Văn hóa doanh nghiệp":"culture value team hierarchy corporate employee work ethic",
"Làm việc online & công cụ số":"online remote app software video call digital tool email cloud"};
function road108(){const R=KB(),used=new Set();
 R108STAGE.forEach(([id,name,desc])=>{if(!L.some(x=>x.id===id))L.push({id,name,desc,units:[]})});
 L.forEach(lv=>lv.units.forEach(u=>u.w.forEach(w=>used.add(String(w[0]).toLowerCase()))));
 const V=R.v.filter(x=>!x.dup&&x.ipa&&x.ex),G=R.g.filter(x=>!x.dup),pIx={};
 const pick=(tok)=>{if(tok.startsWith("B:")){const [t,lv]=tok.slice(2).split("@");return V.filter(x=>x.src==="Chuyên đề · "+t&&(!lv||x.lv===lv))}
  if(tok.startsWith("K:"))return V.filter(x=>!x.tid&&!String(x.id).startsWith("bank:")&&!String(x.id).startsWith("b3:")&&x.lv===tok.slice(2));
  return V.filter(x=>x.tid===tok)};
 const grOf=(name,lv)=>G.find(x=>x.n===name)||G.find(x=>(x.gt||x.n).startsWith(name))||G.find(x=>x.n.includes(name))||G.find(x=>x.lv===lv)||G[0];
 const rule=g=>g.fl?g.fl.map(r=>r[0]+": "+r[1].map(a=>a[0]).join(" ")).join(" · "):(g.f||[]).map(a=>a[0]).join(" ");
 Object.entries(R108).forEach(([id,specs])=>{const lv=L.find(x=>x.id===id);if(!lv)return;const blv=R108LV[id];
  specs.forEach(([t,gname,src],si)=>{if(lv.units.length>=12)return;
   const w=[],seen=new Set(),add=(x,force)=>{const k=x.w.toLowerCase();if(w.length>=20||seen.has(k)||(!force&&used.has(k)))return;seen.add(k);used.add(k);w.push([x.w,x.ipa,x.vi,x.ex])};
   const K=(R108KW[t]||"").split(" ").filter(k=>k.length>=3&&!["you","are","how","new","the","and","day","pay","hot","off","line","out","hit","get"].includes(k)),rel=x=>{if(!K.length)return 0;const a=" "+x.w.toLowerCase().replace(/-/g," ")+" ";return K.reduce((n,k)=>n+(a.includes(" "+k)?1:0),0)},byRel=a=>a.map(x=>[rel(x),x]).sort((a,b)=>b[0]-a[0]).map(z=>z[1]);
   const pool=byRel(src.flatMap(pick));
   if(K.length){const RV=byRel(V.filter(x=>rel(x)>0));pool.filter(x=>rel(x)>0).forEach(x=>add(x));RV.forEach(x=>add(x));pool.filter(x=>rel(x)>0).forEach(x=>add(x,1));RV.forEach(x=>add(x,1))}
   pool.forEach(x=>add(x));
   if(w.length<20)pool.forEach(x=>add(x,1));
   if(w.length<20){const lvl=src.map(s=>s.split("@")[1]).find(Boolean)||blv;V.filter(x=>x.lv===lvl).forEach(x=>add(x))}
   const g=grOf(gname,blv),gq=(g.q||[]).map(q=>[q[0],q[1],q[2],q[3]]);
   (g.dont||[]).forEach(([bad,good],i)=>{if(gq.length<3){const o=i%2?[bad,good]:[good,bad];gq.push(["Chọn câu đúng:",o,o.indexOf(good),"Câu đúng: "+good])}});
   if(gq.length<3)G.filter(x=>x!==g&&x.lv===g.lv&&x.q).forEach(x=>x.q.forEach(q=>{if(gq.length<3)gq.push([q[0],q[1],q[2],"Ôn thêm ("+(x.gt||x.n).replace(/\s*\(.*?\)\s*$/,"")+"): "+q[3]])}));
   const ex=[];gq.forEach(q=>{if(ex.length<3&&/___/.test(q[0]))ex.push([q[0].replace(/_{2,}/,q[1][q[2]]),q[3]])});(g.dont||[]).forEach(([bad,good])=>{if(ex.length<3)ex.push([good,"Tránh viết: "+bad])});
   const P=R.p.filter(x=>x.lv===blv);pIx[blv]=pIx[blv]||0;const p=[];for(let k=0;k<4&&P.length;k++){const x=P[(pIx[blv]++)%P.length];p.push([x.dl&&x.dl[0]?x.dl[0][0]:x.f.replace(/[{}]/g,""),x.vi+" · mẫu: "+x.f.replace(/[{}]/g,"")])}
   lv.units.push({_gn:gname,_gm:g.n,t,g:(g.gt||g.n).replace(/\s*\(.*?\)\s*$/,""),core:6,_f:w.length,_r108:1,w,
    gr:{p:esc(g.use||""),rule:rule(g),more:(g.dont||[]).length?"Lỗi hay gặp: "+g.dont.map(([b,c])=>`<s>${esc(b)}</s> → <b>${esc(c)}</b>`).join(" · "):"",ex},
    q:gq.slice(0,3),p})})})}
