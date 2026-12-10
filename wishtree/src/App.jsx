import React, { useEffect, useMemo, useRef, useState } from "react";
import { Sun, Moon, Play, Pause, RotateCcw, Sparkles, Plus, X } from "lucide-react";

/* ---------------- Dữ liệu ---------------- */
const QUOTES = [
  ["Small steps every day grow into a mighty tree of fluency.", "Mỗi ngày một bước nhỏ sẽ lớn thành cây tiếng Anh vững chãi."],
  ["Every new word is a little star in your English sky.", "Mỗi từ mới là một ngôi sao nhỏ trên bầu trời tiếng Anh của bạn."],
  ["Mistakes are proof that you are trying.", "Sai lầm là bằng chứng bạn đang cố gắng."],
  ["Progress, not perfection.", "Tiến bộ quan trọng hơn hoàn hảo."],
  ["You don't have to be fast, just don't stop.", "Không cần nhanh, chỉ cần đừng dừng lại."],
  ["Today's effort is tomorrow's confidence.", "Nỗ lực hôm nay là sự tự tin ngày mai."],
  ["Every expert was once a beginner.", "Chuyên gia nào cũng từng là người mới bắt đầu."],
  ["Your future self will thank you.", "Bạn của tương lai sẽ cảm ơn bạn hôm nay."],
  ["Consistency is your superpower.", "Sự đều đặn là siêu năng lực của bạn."],
  ["Believe in yourself and keep going.", "Tin vào bản thân và tiếp tục bước đi."],
  ["Water your dreams every day.", "Hãy tưới nước cho ước mơ mỗi ngày."],
  ["One day or day one. You decide.", "Một ngày nào đó, hay ngày đầu tiên. Bạn chọn."],
];

const STAGES = [
  { at: 0, name: "Hạt giống", icon: "🌰" },
  { at: 0.12, name: "Nảy mầm", icon: "🌱" },
  { at: 0.3, name: "Cây non", icon: "🌿" },
  { at: 0.62, name: "Trưởng thành", icon: "🌳" },
  { at: 0.86, name: "Cây Điều Ước", icon: "🏮" },
];
const stageOf = (g) => STAGES.reduce((s, x, i) => (g >= x.at ? i : s), 0);

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ramp = (g, a, b) => clamp((g - a) / (b - a));
const ease = (t) => 1 - Math.pow(1 - t, 3);

/* Đám mây lá răng cưa: đi quanh ellipse, mỗi đoạn là một vòm cong + răng nhỏ */
function leafBlob(cx, cy, rx, ry, n = 14, seed = 1) {
  let d = "";
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const j = 1 + 0.06 * Math.sin(seed * 3.1 + i * 2.3);
    pts.push([cx + Math.cos(a) * rx * j, cy + Math.sin(a) * ry * j]);
  }
  d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
    const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
    const nx = mx - cx, ny = my - cy, L = Math.hypot(nx, ny) || 1;
    const bulge = Math.min(rx, ry) * 0.32;
    const qx = mx + (nx / L) * bulge, qy = my + (ny / L) * bulge;
    // răng cưa nhỏ ở giữa vòm
    const tx = mx + (nx / L) * bulge * 0.62, ty = my + (ny / L) * bulge * 0.62;
    d += ` Q${((x0 + qx) / 2 + (nx / L) * 3).toFixed(1)} ${((y0 + qy) / 2 + (ny / L) * 3).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}`;
    d += ` Q${((x1 + qx) / 2 + (nx / L) * 3).toFixed(1)} ${((y1 + qy) / 2 + (ny / L) * 3).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  }
  return d + "Z";
}

const CANOPY = {
  dark: [[400, 248, 215, 112], [228, 272, 96, 68], [572, 272, 96, 68], [400, 300, 165, 60], [312, 220, 120, 80], [488, 220, 120, 80]],
  mid: [[300, 205, 112, 74], [500, 205, 112, 74], [400, 178, 124, 78], [238, 254, 84, 58], [562, 254, 84, 58], [400, 262, 124, 56], [318, 296, 96, 48], [482, 296, 96, 48], [400, 318, 92, 40]],
  light: [[400, 120, 96, 54], [400, 94, 92, 42], [336, 114, 70, 40], [464, 114, 70, 40], [318, 146, 80, 48], [482, 146, 80, 48], [258, 188, 58, 38], [542, 188, 58, 38]],
};

/* Điểm dọc theo đường cong Bezier bậc 2 */
const qpt = (p0, p1, p2, t) => [
  (1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0],
  (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1],
];
const STRINGS = [
  [[244, 166], [296, 156], [348, 150], [400, 148], [452, 150], [504, 156], [556, 166]],
  [[206, 228], [260, 230], [314, 226], [368, 222], [432, 222], [486, 226], [540, 230], [594, 228]],
  [[220, 292], [276, 300], [338, 304], [400, 306], [462, 304], [524, 300], [580, 292]],
];
const SAG = 16;
const BASE_WISHES = ["Nói tiếng Anh thật tự tin", "Đạt IELTS 7.0", "Mỗi ngày học 20 từ mới", "Xem phim không cần phụ đề", "Du lịch nước ngoài tự giao tiếp", "Viết email tiếng Anh chuyên nghiệp", "Phỏng vấn tiếng Anh thành công", "Đọc hết một cuốn sách tiếng Anh", "Kết bạn với người nước ngoài", "Kiên trì học mỗi ngày", "Hát trọn bài hát tiếng Anh yêu thích", "Thuyết trình bằng tiếng Anh", "Hiểu podcast tiếng Anh", "Đi du học", "Dạy tiếng Anh cho con", "Đạt B2 trong năm nay", "Nghe hiểu người bản xứ", "Phát âm chuẩn như MC", "Có bạn bè khắp thế giới", "Đọc báo tiếng Anh mỗi sáng", "Tự tin gọi điện bằng tiếng Anh", "Viết nhật ký tiếng Anh", "Hiểu lời bài hát yêu thích", "Đi làm ở công ty quốc tế", "Ngày nào cũng vui khi học", "Thi đậu kỳ thi sắp tới", "Giỏi ngữ pháp", "Nói chuyện với khách nước ngoài", "Học thêm 1000 từ vựng", "Gia đình luôn khỏe mạnh", "Hạnh phúc và bình an"];
const TAG_COLORS = [["#f472b6", "#fbcfe8"], ["#facc15", "#fef9c3"], ["#38bdf8", "#e0f2fe"], ["#4ade80", "#dcfce7"], ["#a78bfa", "#ede9fe"], ["#fb923c", "#ffedd5"], ["#2dd4bf", "#ccfbf1"], ["#f87171", "#fee2e2"]];
const BASE_TAGS = [[262, 210], [338, 196], [452, 190], [528, 212], [296, 262], [404, 244], [506, 266], [236, 304], [356, 300], [572, 300], [300, 160], [500, 160], [400, 176], [200, 250], [600, 250], [460, 318], [270, 182], [530, 184], [428, 272], [372, 272], [320, 214], [480, 214], [228, 276], [572, 276], [340, 116], [400, 98], [460, 116], [296, 134], [504, 134], [370, 78], [430, 78]];
const EXTRA_TAGS = [[372, 150], [430, 300], [270, 250], [470, 238], [330, 318], [560, 244], [220, 262], [590, 268], [420, 210], [350, 250], [460, 318], [250, 330], [540, 330], [400, 130], [320, 230], [480, 290], [210, 230], [610, 230]];
const RIBBONS = [[236, 318, 0], [572, 316, 1], [300, 330, 2], [508, 332, 3], [272, 178, 4], [530, 176, 5], [400, 152, 6]];
const LANTERNS = [[248, 286], [556, 284], [342, 226], [462, 222], [404, 318]];

const CS = 1.18; // tỉ lệ phóng tán lá quanh (400,250)
const toScene = ([x, y]) => [400 + (x - 400) * CS, 250 + (y - 250) * CS];
const tagPos = (i) => toScene(i < BASE_TAGS.length ? BASE_TAGS[i] : EXTRA_TAGS[(i - BASE_TAGS.length) % EXTRA_TAGS.length]);
const FAIRY_REST = [650, 120];

/* ---------------- Bầu trời ---------------- */
function useStars(n) {
  return useMemo(
    () => Array.from({ length: n }, () => ({ x: Math.random() * 100, y: Math.random() * 78, r: Math.random() * 1.4 + 0.3, d: Math.random() * 4, s: 2 + Math.random() * 3 })),
    [n]
  );
}

function NightSky() {
  const stars = useStars(130);
  const [shoots, setShoots] = useState([]);
  useEffect(() => {
    let alive = true, tm;
    const spawn = () => {
      if (!alive) return;
      const id = Math.random().toString(36).slice(2);
      setShoots((s) => [...s.slice(-3), { id, x: 5 + Math.random() * 60, y: 3 + Math.random() * 30, len: 100 + Math.random() * 90 }]);
      tm = setTimeout(spawn, 2500 + Math.random() * 3500);
    };
    tm = setTimeout(spawn, 1200);
    return () => { alive = false; clearTimeout(tm); };
  }, []);
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: "radial-gradient(ellipse at 50% 110%, #1e293b 0%, #0b1020 55%, #04060b 100%)" }}>
      <div className="absolute milky" />
      {stars.map((s, i) => (
        <span key={i} className="absolute rounded-full bg-white twinkle"
          style={{ left: s.x + "%", top: s.y + "%", width: s.r * 2, height: s.r * 2, animationDelay: s.d + "s", animationDuration: s.s + "s" }} />
      ))}
      {shoots.map((s) => (
        <span key={s.id} className="absolute shoot" style={{ left: s.x + "%", top: s.y + "%", width: s.len }}
          onAnimationEnd={() => setShoots((a) => a.filter((x) => x.id !== s.id))} />
      ))}
    </div>
  );
}

function Cloud({ className, style }) {
  return (
    <svg viewBox="0 0 200 80" className={className} style={style} aria-hidden="true">
      <path d="M30 62 C8 62 6 38 28 36 C30 18 58 12 70 28 C80 8 118 8 126 32 C146 22 172 32 168 50 C190 52 190 66 170 66 Z" fill="#fff" opacity=".95" />
      <path d="M40 60 C60 66 140 66 166 60" stroke="#dbeafe" strokeWidth="3" fill="none" />
    </svg>
  );
}
function DaySky() {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: "linear-gradient(180deg,#1d6ed8 0%,#56a8f7 45%,#a6d8ff 78%,#e6f5ff 100%)" }}>
      <div className="absolute rounded-full" style={{ right: "10%", top: "8%", width: 140, height: 140, background: "radial-gradient(circle,#fffbe6 0 30%,rgba(255,240,180,.5) 45%,rgba(255,240,180,0) 70%)" }} />
      <Cloud className="absolute cloud" style={{ top: "8%", width: 220, animationDuration: "95s", animationDelay: "-20s" }} />
      <Cloud className="absolute cloud" style={{ top: "22%", width: 160, animationDuration: "120s", animationDelay: "-70s" }} />
      <Cloud className="absolute cloud" style={{ top: "14%", width: 260, animationDuration: "140s", animationDelay: "-110s" }} />
      <Cloud className="absolute cloud" style={{ top: "32%", width: 130, animationDuration: "85s", animationDelay: "-40s" }} />
    </div>
  );
}

/* ---------------- Cây ---------------- */
function Tree({ g, night, wishes, narrow, onTag, fairy, onFairy }) {
  const st = stageOf(g);
  const sapling = ease(ramp(g, 0.3, 0.62));       // thân + cành lớn dần
  const mature = ramp(g, 0.55, 0.7);              // bồn đá, biển gỗ
  const dec = ramp(g, 0.86, 1);                   // đồ trang trí
  const scale = 0.32 + 0.68 * sapling;
  const layer = (a, b) => ease(ramp(g, a, b));
  const lDark = layer(0.34, 0.5), lMid = layer(0.42, 0.58), lLight = layer(0.5, 0.64);
  const tags = [...BASE_TAGS.map((p, i) => ({ p, w: BASE_WISHES[i], mine: false, col: i >= 16 ? TAG_COLORS[(i - 16) % TAG_COLORS.length] : null })), ...wishes.slice(0, EXTRA_TAGS.length).map((w, i) => ({ p: EXTRA_TAGS[i], w, mine: true }))];
  const glowOp = night ? 0.95 : 0.55;

  return (
    <svg viewBox={narrow ? "50 -60 700 660" : "0 -70 800 670"} className={narrow ? "absolute left-0 right-0 w-full" : "absolute inset-0 w-full h-full"} style={narrow ? { top: 120, height: "calc(100% - 300px)" } : undefined} preserveAspectRatio="xMidYMax meet" role="img" aria-label={`Cây điều ước – giai đoạn ${STAGES[st].name}`}>
      <defs>
        <linearGradient id="mound" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7bc752" /><stop offset="1" stopColor="#2e6f3e" /></linearGradient>
        <linearGradient id="bark" x1="0" x2="1"><stop offset="0" stopColor="#5a3418" /><stop offset=".45" stopColor="#9a6233" /><stop offset=".7" stopColor="#8a5528" /><stop offset="1" stopColor="#4a2a12" /></linearGradient>
        <radialGradient id="glow"><stop offset="0" stopColor="#ffe9a8" stopOpacity=".95" /><stop offset=".4" stopColor="#ffd36e" stopOpacity=".45" /><stop offset="1" stopColor="#ffd36e" stopOpacity="0" /></radialGradient>
        <radialGradient id="seedglow"><stop offset="0" stopColor="#fff7cc" /><stop offset="1" stopColor="#fff7cc" stopOpacity="0" /></radialGradient>
        <linearGradient id="stone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cbd5e1" /><stop offset="1" stopColor="#64748b" /></linearGradient>
      </defs>

      {/* mô đất cỏ */}
      <path d="M110 560 C150 512 250 496 400 494 C550 496 650 512 690 560 Z" fill="url(#mound)" stroke="#1b4325" strokeWidth="2" />
      {[[160, 540], [215, 520], [610, 528], [650, 545], [470, 506], [330, 506]].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y} l-5 -12 M${x + 4} ${y} l1 -15 M${x + 8} ${y} l6 -11`} stroke="#1b4325" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      ))}

      {/* bồn đá & biển gỗ */}
      <g style={{ opacity: mature, transition: "opacity .4s" }}>
        <g transform="translate(296 512)">
          <ellipse cx="0" cy="6" rx="30" ry="9" fill="#334155" opacity=".35" />
          <path d="M-28 -6 Q-26 12 0 14 Q26 12 28 -6 Z" fill="url(#stone)" stroke="#1e293b" strokeWidth="1.5" />
          <ellipse cx="0" cy="-6" rx="28" ry="7" fill="#94a3b8" stroke="#1e293b" strokeWidth="1.5" />
          <ellipse cx="0" cy="-5" rx="21" ry="4.5" fill={night ? "#38bdf8" : "#7dd3fc"} opacity=".85" />
          <ellipse cx="-7" cy="-6" rx="5" ry="1.2" fill="#fff" opacity=".8" />
        </g>
        <g transform="translate(232 506)">
          <rect x="-3" y="-40" width="6" height="42" rx="2" fill="#7c4a22" stroke="#3b2210" strokeWidth="1.2" />
          <path d="M-34 -58 L26 -58 L36 -48 L26 -38 L-34 -38 Z" fill="#b07a45" stroke="#3b2210" strokeWidth="1.5" />
          <path d="M-30 -52 L22 -52 M-30 -44 L18 -44" stroke="#8a5a2e" strokeWidth=".8" />
          <text x="-2" y="-44" textAnchor="middle" fontSize="10" fontWeight="700" fill="#3b2210" fontFamily="system-ui">Wish Tree</text>
        </g>
      </g>

      {/* hạt giống */}
      {st === 0 && (
        <g>
          <circle cx="400" cy="500" r={26} fill="url(#seedglow)" className="pulse" />
          <ellipse cx="400" cy="500" rx={8 + g * 20} ry={5.5 + g * 12} fill="#a16207" stroke="#3b2210" strokeWidth="1.4" />
          <path d="M395 497 q5 -3 10 0" stroke="#fde68a" strokeWidth="1.4" fill="none" />
        </g>
      )}
      {/* nảy mầm */}
      {st === 1 && (() => { const s = ramp(g, 0.12, 0.3), h = 12 + 50 * s; return (
        <g className="sway-sm" style={{ transformOrigin: "400px 500px" }}>
          <circle cx="400" cy="498" r="18" fill="url(#seedglow)" opacity=".5" />
          <path d={`M400 500 Q396 ${500 - h * 0.6} 402 ${500 - h}`} stroke="#3f8f3a" strokeWidth={3 + 3 * s} fill="none" strokeLinecap="round" />
          <path d={`M402 ${500 - h} q-22 -16 -30 -2 q14 12 30 2Z`} fill="#7bc752" stroke="#1b4325" strokeWidth="1.2" transform={`scale(${0.6 + 0.6 * s})`} style={{ transformOrigin: `402px ${500 - h}px` }} />
          <path d={`M402 ${500 - h} q22 -16 30 -2 q-14 12 -30 2Z`} fill="#4a9c46" stroke="#1b4325" strokeWidth="1.2" transform={`scale(${0.6 + 0.6 * s})`} style={{ transformOrigin: `402px ${500 - h}px` }} />
        </g>); })()}

      {/* thân, cành, tán */}
      {st >= 2 && (
        <g transform={`translate(400 500) scale(${scale}) translate(-400 -500)`}>
          <g className="sway" style={{ transformOrigin: "400px 500px" }}>
            {/* rễ */}
            {["M358 494 C340 500 316 506 282 522 C296 527 320 522 346 512 L366 502 Z", "M368 500 C360 510 348 520 330 532 C344 534 360 524 376 508 Z", "M442 494 C460 500 484 506 518 522 C504 527 480 522 454 512 L434 502 Z", "M432 500 C440 510 452 520 470 532 C456 534 440 524 424 508 Z", "M394 504 C394 514 390 524 384 534 C398 534 406 522 408 506 Z", "M352 492 C330 492 312 496 296 500 C310 504 330 502 354 500 Z", "M448 492 C470 492 488 496 504 500 C490 504 470 502 446 500 Z"].map((d, i) => (
              <path key={i} d={d} fill="url(#bark)" stroke="#3b2210" strokeWidth="1.6" strokeLinejoin="round" />
            ))}
            <path d="M300 518 C318 512 334 508 350 504 M462 504 C478 508 494 512 512 518 M344 524 C354 516 362 510 370 506" stroke="#4a2a12" strokeWidth="1" fill="none" opacity=".6" />
            {/* thân xoắn */}
            <path d="M346 502 C366 470 372 440 366 410 C360 382 380 362 384 336 L416 336 C420 360 440 380 432 410 C426 440 432 470 454 502 Z" fill="url(#bark)" stroke="#3b2210" strokeWidth="2" />
            {[["M372 492 C382 460 376 430 380 400 C384 380 392 366 394 346"], ["M398 496 C402 466 396 436 402 410 C406 390 400 370 404 348"], ["M424 492 C418 462 426 432 420 404 C416 384 414 364 410 346"], ["M386 470 C392 455 388 440 392 428"], ["M414 468 C410 452 416 438 412 424"]].map(([d], i) => (
              <path key={i} d={d} stroke="#4a2a12" strokeWidth={i < 3 ? 1.8 : 1.2} fill="none" opacity=".75" strokeLinecap="round" />
            ))}
            <ellipse cx="410" cy="430" rx="7" ry="10" fill="#5a3418" stroke="#3b2210" strokeWidth="1.5" />
            <ellipse cx="410" cy="431" rx="4" ry="6.5" fill="#2b1608" />

            <g transform="translate(400 250) scale(1.18) translate(-400 -250)">
            {/* lớp lá nền */}
            <g style={{ opacity: lDark, transform: `scale(${0.7 + 0.3 * lDark})`, transformOrigin: "400px 300px" }}><g className="sway-leaf" style={{ transformOrigin: "400px 500px" }}>
              {CANOPY.dark.map(([cx, cy, rx, ry], i) => <path key={i} d={leafBlob(cx, cy, rx, ry, 16, i)} fill="#2e6f3e" stroke="#1b4325" strokeWidth="1.4" strokeOpacity=".7" strokeLinejoin="round" />)}
            </g></g>
            {/* cành chính (vẽ trên lớp nền, dưới lớp giữa) */}
            {[["M392 344 C350 326 280 316 196 318", 15], ["M408 344 C450 326 520 316 604 316", 15], ["M394 340 C376 300 344 262 300 214", 12], ["M406 340 C424 300 456 262 500 214", 12], ["M400 340 C400 300 402 250 400 188", 11]].map(([d, w], i) => (
              <g key={i} style={{ opacity: ramp(g, 0.32 + i * 0.03, 0.5 + i * 0.03) }}>
                <path d={d} stroke="#3b2210" strokeWidth={w + 3} strokeLinecap="round" fill="none" />
                <path d={d} stroke="url(#bark)" strokeWidth={w} strokeLinecap="round" fill="none" />
              </g>
            ))}
            <g style={{ opacity: lMid, transform: `scale(${0.7 + 0.3 * lMid})`, transformOrigin: "400px 260px" }}><g className="sway-leaf2" style={{ transformOrigin: "400px 500px" }}>
              {CANOPY.mid.map(([cx, cy, rx, ry], i) => <path key={i} d={leafBlob(cx, cy, rx, ry, 14, i + 7)} fill="#4a9c46" stroke="#2e6f3e" strokeWidth="1.2" strokeOpacity=".45" strokeLinejoin="round" />)}
              {CANOPY.mid.filter((_, i) => i % 3 === 0).map(([cx, cy, rx, ry], i) => <path key={"t" + i} opacity=".45" d={`M${cx - rx * 0.4} ${cy - ry * 0.1} q6 -8 12 0 M${cx + rx * 0.15} ${cy + ry * 0.2} q6 -8 12 0`} stroke="#2e6f3e" strokeWidth="1.6" fill="none" strokeLinecap="round" />)}
            </g></g>
            {/* cành nhỏ ló ra giữa các cụm lá */}
            <g style={{ opacity: ramp(g, 0.5, 0.64) }} className="sway-leaf2">
              {[["M262 300 C248 292 236 286 222 284 M246 291 l-6 -10", 0], ["M540 298 C554 290 566 286 580 284 M556 290 l6 -10", 1], ["M344 262 C334 250 326 244 316 238 M330 248 l-10 2", 2], ["M458 262 C468 250 476 244 486 238 M472 248 l10 2", 3], ["M396 220 C394 206 390 198 384 190 M392 206 l8 -6", 4], ["M300 330 C290 334 282 340 274 348", 5], ["M500 330 C510 334 518 340 526 348", 6], ["M228 248 C220 240 214 236 206 234", 7], ["M572 248 C580 240 586 236 594 234", 8]].map(([d, i]) => (
                <g key={i}>
                  <path d={d} stroke="#5a3418" strokeWidth="3.2" strokeLinecap="round" fill="none" />
                  <path d={d} stroke="#8a5528" strokeWidth="1.6" strokeLinecap="round" fill="none" />
                </g>
              ))}
              {[[222, 284], [580, 284], [316, 238], [486, 238], [384, 190], [274, 348], [526, 348], [206, 234], [594, 234]].map(([x, y], i) => (
                <g key={"l" + i}>
                  <ellipse cx={x - 4} cy={y - 2} rx="6" ry="3.4" fill="#4a9c46" transform={`rotate(-30 ${x - 4} ${y - 2})`} />
                  <ellipse cx={x + 3} cy={y - 4} rx="5.5" ry="3" fill="#7bc752" transform={`rotate(25 ${x + 3} ${y - 4})`} />
                </g>
              ))}
            </g>
            <g style={{ opacity: lLight, transform: `scale(${0.7 + 0.3 * lLight})`, transformOrigin: "400px 160px" }}><g className="sway-leaf3" style={{ transformOrigin: "400px 500px" }}>
              {CANOPY.light.map(([cx, cy, rx, ry], i) => <path key={i} d={leafBlob(cx, cy, rx, ry, 12, i + 13)} fill="#7bc752" stroke="#4a9c46" strokeWidth="1.1" strokeOpacity=".5" strokeLinejoin="round" />)}
              {CANOPY.light.filter((_, i) => i % 2 === 0).map(([cx, cy, rx, ry], i) => <path key={"h" + i} opacity=".55" d={`M${cx - rx * 0.35} ${cy - ry * 0.25} q8 -10 16 0`} stroke="#c5ec8f" strokeWidth="2" fill="none" strokeLinecap="round" />)}
            </g></g>

            </g>
            {/* đèn quấn thân */}
            {dec > 0 && [["M360 474 Q400 494 446 466", 0], ["M364 438 Q400 456 438 430", 1], ["M368 402 Q400 418 432 396", 2], ["M372 368 Q400 382 428 362", 3]].map(([d, k]) => { const nums = d.match(/[\d.]+/g).map(Number), P0 = [nums[0], nums[1]], P1 = [nums[2], nums[3]], P2 = [nums[4], nums[5]]; return (
              <g key={k} style={{ opacity: ramp(dec, 0.1 + k * 0.08, 0.35 + k * 0.08) }}>
                <path d={d} stroke="#b45309" strokeWidth=".8" fill="none" />
                {[0.1, 0.3, 0.5, 0.7, 0.9].map((t, j) => { const [x, y] = qpt(P0, P1, P2, t); return (<g key={j}><circle cx={x} cy={y + 2} r="6.5" fill="url(#glow)" opacity={glowOp} className="twinkle" style={{ animationDelay: ((j + k) * 0.45) % 3 + "s", animationDuration: "2.4s" }} /><circle cx={x} cy={y + 2} r="1.8" fill="#fde68a" stroke="#b45309" strokeWidth=".4" /></g>); })}
              </g>); })}
            <g transform="translate(400 250) scale(1.18) translate(-400 -250)">
            {/* trang trí */}
            {dec > 0 && (
              <g>
                {/* dây đèn */}
                {STRINGS.map((pts, si) => (
                  <g key={si} className="sway-leaf2" style={{ transformOrigin: "400px 500px", opacity: ramp(dec, si * 0.12, 0.3 + si * 0.12) }}>
                    <path d={pts.slice(1).reduce((d, p, k) => { const q = pts[k]; return d + ` Q${(q[0] + p[0]) / 2} ${(q[1] + p[1]) / 2 + (k % 2 ? -SAG : SAG)} ${p[0]} ${p[1]}`; }, `M${pts[0][0]} ${pts[0][1]}`)} stroke="#b45309" strokeWidth=".8" fill="none" />
                    {pts.slice(1).flatMap((p, k) => { const q = pts[k], m = [(q[0] + p[0]) / 2, (q[1] + p[1]) / 2 + (k % 2 ? -SAG : SAG)]; return [0.25, 0.75].map((t, j) => { const [x, y] = qpt(q, m, p, t); return (
                      <g key={k + "-" + j}>
                        <circle cx={x} cy={y + 2} r="7" fill="url(#glow)" opacity={glowOp} className="twinkle" style={{ animationDelay: ((k * 3 + j) * 0.37 + si) % 3 + "s", animationDuration: "2.6s" }} />
                        <circle cx={x} cy={y + 2} r="1.9" fill="#fde68a" stroke="#b45309" strokeWidth=".4" />
                      </g>); }); })}
                  </g>
                ))}
                {/* dải lụa đỏ */}
                {RIBBONS.map(([x, y, p], i) => (
                  <g key={i} style={{ opacity: ramp(dec, 0.2 + i * 0.05, 0.45 + i * 0.05) }}>
                    {[-1, 1].map((d) => { const L = 74 + ((p * 13 + (d > 0 ? 9 : 0)) % 24), w = 7; return (
                      <g key={d} className="ribbon" style={{ transformOrigin: `${x}px ${y}px`, animationDelay: -(p * 0.7 + (d > 0 ? 0.9 : 0)) + "s", animationDuration: 3.2 + (p % 3) * 0.5 + "s" }}>
                        <g transform={`rotate(${d * 7} ${x} ${y})`}>
                          <path d={`M${x - w / 2} ${y} h${w} v${L} l${-w / 2} -5 l${-w / 2} 5 Z`} fill={d > 0 ? "#dc2626" : "#ef4444"} stroke="#991b1b" strokeWidth=".8" />
                          <path d={`M${x - w / 2 + 2} ${y + 4} v${L - 10}`} stroke="#fca5a5" strokeWidth=".8" opacity=".7" />
                        </g>
                      </g>); })}
                    <rect x={x - 5} y={y - 3} width="10" height="6" rx="2" fill="#991b1b" />
                  </g>
                ))}
                {/* thẻ điều ước */}
                {tags.map(({ p: [x, y], w, mine, col }, i) => (
                  <g key={i} className="tag cursor-pointer" onClick={() => onTag && onTag({ w, mine, i })} style={{ transformOrigin: `${x}px ${y}px`, animationDelay: -(i * 0.53) + "s", opacity: mine ? 1 : ramp(dec, 0.3 + (i % 31) * 0.02, 0.5 + (i % 31) * 0.02) }}>
                    <title>{w}</title><rect x={x - 12} y={y} width="24" height="50" fill="transparent" />
                    <line x1={x} y1={y} x2={x} y2={y + 12} stroke="#78350f" strokeWidth="1" />
                    <rect x={x - 7} y={y + 12} width="14" height="26" rx="1.5" fill={col ? col[0] : mine ? "#e11d48" : "#dc2626"} stroke={col ? "#fff" : "#facc15"} strokeWidth="1.1" />
                    <path d={`M${x - 4} ${y + 19} h8 M${x - 4} ${y + 24} h8 M${x - 4} ${y + 29} h5`} stroke={col ? col[1] : "#fde68a"} strokeWidth=".8" />
                    <path d={`M${x - 3} ${y + 38} l-1 7 M${x} ${y + 38} l0 8 M${x + 3} ${y + 38} l1 7`} stroke="#facc15" strokeWidth="1.1" strokeLinecap="round" />
                  </g>
                ))}
                {/* đèn lồng */}
                {LANTERNS.map(([x, y], i) => (
                  <g key={i} className="tag-swing" style={{ pointerEvents: "none", transformOrigin: `${x}px ${y}px`, animationDelay: -(i * 0.8) + "s", animationDuration: "3.4s", opacity: ramp(dec, 0.4 + i * 0.08, 0.6 + i * 0.08) }}>
                    <line x1={x} y1={y} x2={x} y2={y + 10} stroke="#78350f" strokeWidth="1.2" />
                    <circle cx={x} cy={y + 26} r="30" fill="url(#glow)" opacity={glowOp} className="pulse" style={{ animationDelay: i * 0.5 + "s" }} />
                    <rect x={x - 7} y={y + 10} width="14" height="4" rx="1" fill="#facc15" stroke="#78350f" strokeWidth=".8" />
                    <ellipse cx={x} cy={y + 26} rx="12" ry="14" fill="#dc2626" stroke="#7f1d1d" strokeWidth="1.2" />
                    <ellipse cx={x} cy={y + 26} rx="5" ry="12" fill="#fbbf24" opacity=".55" />
                    <path d={`M${x - 11} ${y + 26} h22`} stroke="#facc15" strokeWidth=".8" />
                    <rect x={x - 7} y={y + 38} width="14" height="4" rx="1" fill="#facc15" stroke="#78350f" strokeWidth=".8" />
                    <path d={`M${x} ${y + 42} l0 9 M${x - 3} ${y + 42} l-1 7 M${x + 3} ${y + 42} l1 7`} stroke="#facc15" strokeWidth="1" />
                  </g>
                ))}
              </g>
            )}
            </g>
          </g>
        </g>
      )}
      {fairy.burst && <StarBurst key={fairy.burst.k} x={fairy.burst.x} y={fairy.burst.y} />}
      {g >= 0.62 && <SceneFairy x={fairy.x - 14} y={fairy.y - 34} waving={fairy.waving} onClick={onFairy} />}
    </svg>
  );
}


/* ---------------- Tiên nhỏ phép thuật (nhân vật tự vẽ) ---------------- */
const SPELLS = ["Hô biến!", "Bùm chíu bùm!", "Ước gì được nấy!", "Phép màu bắt đầu!", "Sparkle, sparkle!"];
/* Cô tiên Rainie trong cảnh: toạ độ nội bộ 0..150 x 0..180, đũa phép ở bên trái (≈ 22,48) */
function SceneFairy({ x, y, waving, onClick }) {
  return (
    <g style={{ transform: `translate(${x}px, ${y}px)`, transition: "transform 1.3s cubic-bezier(.45,.05,.3,1)" }} className="cursor-pointer" onClick={onClick}>
      <g className="fairy-float"><g transform="scale(.62)">
        <defs>
          <linearGradient id="rbw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f9a8d4" /><stop offset=".25" stopColor="#fde68a" /><stop offset=".5" stopColor="#a7f3d0" /><stop offset=".75" stopColor="#bae6fd" /><stop offset="1" stopColor="#ddd6fe" /></linearGradient>
          <linearGradient id="rhair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdba9f" /><stop offset=".55" stopColor="#f9a8b4" /><stop offset="1" stopColor="#f472b6" /></linearGradient>
          <radialGradient id="riris" cx="50%" cy="35%" r="70%"><stop offset="0" stopColor="#6ee7b7" /><stop offset=".55" stopColor="#0d9488" /><stop offset="1" stopColor="#134e4a" /></radialGradient>
          <radialGradient id="rglow"><stop offset="0" stopColor="#fff" stopOpacity=".9" /><stop offset="1" stopColor="#fde68a" stopOpacity="0" /></radialGradient>
          <filter id="wglow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        </defs>
        {/* tóc sau gợn sóng */}
        <path d="M46 50 C34 74 44 92 34 110 C46 112 42 128 32 140 C48 140 56 126 58 110 L96 110 C98 126 106 140 122 140 C112 128 108 112 120 110 C110 92 120 74 108 50 Z" fill="url(#rhair)" stroke="#e1577a" strokeWidth=".9" strokeOpacity=".5" />
        {/* cánh bướm ngũ sắc */}
        <g filter="url(#wglow)" opacity=".78">
          <g className="wing-l" style={{ transformOrigin: "74px 98px" }}>
            <path d="M72 94 C46 46 8 52 12 80 C16 102 50 104 72 98 Z" fill="url(#rbw)" stroke="#fff" strokeOpacity=".8" />
            <path d="M72 102 C50 110 30 132 44 140 C58 146 66 122 74 106 Z" fill="url(#rbw)" stroke="#fff" strokeOpacity=".8" />
          </g>
          <g className="wing-r" style={{ transformOrigin: "78px 98px" }}>
            <path d="M80 94 C106 46 144 52 140 80 C136 102 102 104 80 98 Z" fill="url(#rbw)" stroke="#fff" strokeOpacity=".8" />
            <path d="M80 102 C102 110 122 132 108 140 C94 146 86 122 78 106 Z" fill="url(#rbw)" stroke="#fff" strokeOpacity=".8" />
          </g>
        </g>
        {/* váy cánh hoa xếp tầng */}
        {[[52, 122], [64, 128], [76, 130], [88, 128], [100, 122]].map(([px, py], i) => <path key={"m" + i} d={`M${px} ${py - 22} C${px - 10} ${py - 6} ${px - 6} ${py + 10} ${px} ${py + 14} C${px + 6} ${py + 10} ${px + 10} ${py - 6} ${px} ${py - 22} Z`} fill="#a7f3d0" stroke="#34d399" strokeWidth=".9" />)}
        {[[58, 112], [70, 116], [82, 116], [94, 112]].map(([px, py], i) => <path key={"p" + i} d={`M${px} ${py - 18} C${px - 9} ${py - 4} ${px - 5} ${py + 8} ${px} ${py + 12} C${px + 5} ${py + 8} ${px + 9} ${py - 4} ${px} ${py - 18} Z`} fill="#fbcfe8" stroke="#f472b6" strokeWidth=".9" />)}
        <path d="M64 92 Q76 86 88 92 L90 104 Q76 108 62 104 Z" fill="#fbcfe8" stroke="#f472b6" strokeWidth="1" />
        <circle cx="76" cy="100" r="2.6" fill="#34d399" />
        <path d="M68 140 l-1 16 M84 140 l1 16" stroke="#ffe4d6" strokeWidth="4.6" strokeLinecap="round" />
        <ellipse cx="66" cy="158" rx="4.6" ry="2.6" fill="#6ee7b7" /><ellipse cx="86" cy="158" rx="4.6" ry="2.6" fill="#6ee7b7" />
        {/* tay & đũa (bên trái) */}
        <path d="M90 98 Q100 108 96 118" stroke="#ffe4d6" strokeWidth="5" strokeLinecap="round" fill="none" />
        <g className={waving ? "wand-wave" : "wand-idle"} style={{ transformOrigin: "62px 98px" }}>
          <path d="M62 98 Q50 92 42 80" stroke="#ffe4d6" strokeWidth="5" strokeLinecap="round" fill="none" />
          <line x1="42" y1="80" x2="24" y2="50" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="22" cy="46" r="15" fill="url(#rglow)" className="pulse" />
          <path d="M22 35 l3.2 7.4 8 .8 -6 5.3 1.8 7.8 -7 -4.1 -7 4.1 1.8 -7.8 -6 -5.3 8 -.8 Z" fill="#fde047" stroke="#ca8a04" strokeWidth="1" />
          {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={18 + (i % 3) * 4} cy="52" r={1.4 + (i % 2) * .6} fill="#fde047" className="dust" style={{ animationDelay: i * 0.35 + "s" }} />)}
        </g>
        {/* mặt */}
        <path d="M54 56 C54 36 64 28 76 28 C88 28 98 36 98 56 C98 74 89 86 76 86 C63 86 54 74 54 56 Z" fill="#ffeadf" stroke="#e8a98a" strokeWidth="1" />
        {[[66, 0], [86, 1]].map(([ex, k]) => (
          <g key={k}>
            <ellipse cx={ex} cy="61" rx="6.4" ry="8.4" fill="#fff" />
            <ellipse cx={ex} cy="62" rx="5.4" ry="7.6" fill="url(#riris)" />
            <ellipse cx={ex} cy="63" rx="2.4" ry="3.6" fill="#042f2e" />
            <ellipse cx={ex - 2} cy="58.5" rx="2.1" ry="2.6" fill="#fff" />
            <circle cx={ex + 2.2} cy="66" r="1" fill="#fff" />
            <path d={`M${ex - 7} ${k ? 54 : 53} Q${ex} ${48.5} ${ex + 7} ${k ? 53 : 54}`} stroke="#5b2134" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          </g>
        ))}
        <ellipse cx="61" cy="72" rx="4.4" ry="2.3" fill="#fda4af" opacity=".55" /><ellipse cx="91" cy="72" rx="4.4" ry="2.3" fill="#fda4af" opacity=".55" />
        <path d="M72 74 Q76 78 80 74" stroke="#be123c" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        {/* tóc mái gợn sóng */}
        <path d="M52 58 C48 32 64 20 77 20 C92 20 104 32 100 58 C98 50 94 44 90 42 C90 50 86 54 82 54 C84 46 80 40 78 38 C74 46 68 50 60 52 C62 46 62 42 60 40 C56 46 54 52 52 58 Z" fill="url(#rhair)" stroke="#e1577a" strokeWidth=".9" strokeOpacity=".6" />
        <path d="M54 56 C46 66 50 78 44 88 C40 96 46 100 40 106 M98 56 C106 66 102 78 108 88 C112 96 106 100 112 106" stroke="url(#rhair)" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M64 28 q8 -4 18 -2" stroke="#fff" strokeWidth="2" opacity=".6" fill="none" strokeLinecap="round" />
        {/* hoa cài tóc */}
        <g transform="translate(98 34)">
          {[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx="0" cy="-4.4" rx="3" ry="4.6" fill="#fff" stroke="#f9a8d4" strokeWidth=".7" transform={`rotate(${r})`} />)}
          <circle r="2.4" fill="#fde047" />
        </g>
        <rect x="52" y="160" width="48" height="13" rx="6.5" fill="#f472b6" opacity=".92" />
        <text x="76" y="170" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff" fontFamily="system-ui">Rainie</text>
      </g></g>
    </g>
  );
}
function StarBurst({ x, y }) {
  return (
    <g style={{ pointerEvents: "none" }}>
      <circle cx={x} cy={y} r="26" fill="url(#glow)" className="burst-glow" />
      {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2, d = 34 + (i % 3) * 10; return (
        <path key={i} className="burst" style={{ "--dx": `${Math.cos(a) * d}px`, "--dy": `${Math.sin(a) * d}px`, animationDelay: (i % 4) * 0.05 + "s" }}
          d={`M${x} ${y - 5} l1.5 3.5 3.5 1.5 -3.5 1.5 -1.5 3.5 -1.5 -3.5 -3.5 -1.5 3.5 -1.5 Z`} fill={["#fde047", "#fff", "#f9a8d4", "#a7f3d0"][i % 4]} />); })}
    </g>
  );
}
function MagicPopup({ sel, onClose }) {
  const spell = useMemo(() => SPELLS[Math.floor(Math.random() * SPELLS.length)], [sel]);
  const dots = useMemo(() => Array.from({ length: 26 }, () => ({ x: Math.random() * 100, d: Math.random() * 1.6, s: 6 + Math.random() * 10, t: 1.6 + Math.random() * 1.4 })), [sel]);
  useEffect(() => { const t = setTimeout(onClose, 7000); return () => clearTimeout(t); }, [sel]);
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {dots.map((d, i) => (
        <span key={i} className="absolute magic-dot" style={{ left: d.x + "%", top: "-4%", width: d.s, height: d.s, animationDelay: d.d + "s", animationDuration: d.t + "s" }} />
      ))}
      <div className="absolute inset-x-0 bottom-28 sm:bottom-24 flex justify-center px-3">
        <div className="pointer-events-auto flex flex-col sm:flex-row items-center sm:items-end gap-1 magic-in">
          <div className="glass !rounded-2xl px-5 py-4 max-w-xs text-white relative sm:mb-6 text-center sm:text-left">
            <div className="text-[11px] font-semibold text-pink-200">Rainie vẫy đũa thần và hô:</div>
            <div className="text-xl font-extrabold text-amber-200 tracking-wide">✨ {spell} ✨</div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-pink-200 mt-1">🏮 {sel.mine ? "Điều ước của bạn" : "Điều ước trên cây"}</div>
            <div className="text-lg font-bold leading-snug mt-0.5">“{sel.w}”</div>
            <div className="text-sm text-slate-200 mt-1">Rainie đã gửi phép màu. Cứ chăm chỉ mỗi ngày, điều ước sẽ thành sự thật!</div>
            <button className="gbtn mt-3" onClick={onClose}><X size={14} /> Đóng</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Ứng dụng ---------------- */
const LS = "rainie_wishtree_v1";
function load() { try { return JSON.parse(localStorage.getItem(LS) || "{}"); } catch { return {}; } }
function save(d) { try { localStorage.setItem(LS, JSON.stringify(d)); } catch {} }

export default function App() {
  const init = useMemo(load, []);
  const [g, setG] = useState(init.g ?? 0);
  const [auto, setAuto] = useState(init.g == null);
  const [night, setNight] = useState(() => { const h = new Date().getHours(); return h >= 18 || h < 6; });
  const [q, setQ] = useState(() => Math.floor(Math.random() * QUOTES.length));
  const [wishes, setWishes] = useState(init.wishes || []);
  const [asking, setAsking] = useState(false);
  const [text, setText] = useState("");
  const [sel, setSel] = useState(null);
  const [fairy, setFairy] = useState({ x: FAIRY_REST[0], y: FAIRY_REST[1], waving: false, burst: null });
  const ft = useRef([]);
  const flyTo = (pos, then) => {
    ft.current.forEach(clearTimeout); ft.current = [];
    setFairy((f) => ({ ...f, x: pos[0] + 6, y: pos[1] - 4, waving: false }));
    ft.current.push(setTimeout(() => setFairy((f) => ({ ...f, waving: true, burst: { x: pos[0], y: pos[1] + 20, k: Date.now() } })), 1300));
    ft.current.push(setTimeout(() => { then && then(); }, 1500));
    ft.current.push(setTimeout(() => setFairy((f) => ({ ...f, waving: false, burst: null })), 2600));
    ft.current.push(setTimeout(() => setFairy((f) => ({ ...f, x: FAIRY_REST[0], y: FAIRY_REST[1] })), 6500));
  };
  const onTag = (t) => flyTo(tagPos(t.i), () => setSel(t));
  const onFairy = () => { const n = BASE_TAGS.length + Math.min(wishes.length, EXTRA_TAGS.length), i = Math.floor(Math.random() * n); flyTo(tagPos(i), () => setSel({ w: i < BASE_TAGS.length ? BASE_WISHES[i] : wishes[i - BASE_TAGS.length], mine: i >= BASE_TAGS.length, i })); };
  const raf = useRef(0);
  const [narrow, setNarrow] = useState(() => window.innerWidth < 640);
  useEffect(() => { const f = () => setNarrow(window.innerWidth < 640); addEventListener("resize", f); return () => removeEventListener("resize", f); }, []);

  useEffect(() => { save({ g, wishes }); }, [g, wishes]);
  useEffect(() => {
    if (!auto) return;
    let last = 0;
    const step = (t) => {
      if (last) setG((v) => { const n = Math.min(1, v + (t - last) / 14000); if (n >= 1) setAuto(false); return n; });
      last = t; raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [auto]);

  const st = stageOf(g);
  const hang = () => {
    const w = text.trim() || "Học tiếng Anh thật giỏi";
    const idx = BASE_TAGS.length + Math.min(wishes.length, EXTRA_TAGS.length - 1);
    setWishes((a) => [...a, w].slice(-EXTRA_TAGS.length));
    setText(""); setAsking(false);
    if (g < 1) { setAuto(false); setG(1); }
    setTimeout(() => flyTo(tagPos(idx), () => setSel({ w, mine: true, i: idx })), 150);
  };

  return (
    <div className={`relative w-full h-full overflow-hidden select-none ${night ? "text-slate-50" : "text-slate-900"}`}>
      <div className={`absolute inset-0 transition-opacity duration-1000 ${night ? "opacity-100" : "opacity-0"}`}><NightSky /></div>
      <div className={`absolute inset-0 transition-opacity duration-1000 ${night ? "opacity-0" : "opacity-100"}`}><DaySky /></div>
      <Tree g={g} night={night} wishes={wishes} narrow={narrow} onTag={onTag} fairy={fairy} onFairy={onFairy} />
      {sel && <MagicPopup key={sel.w + Math.random()} sel={sel} onClose={() => setSel(null)} />}

      {/* thanh điều khiển */}
      <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="glass pointer-events-auto flex flex-wrap items-center gap-2 px-3 py-2">
          <span className="text-sm font-bold text-amber-200 min-w-[150px]">{STAGES[st].icon} Giai đoạn {st + 1}: {STAGES[st].name}</span>
          <input type="range" min="0" max="1000" value={Math.round(g * 1000)} aria-label="Mức phát triển"
            onChange={(e) => { setAuto(false); setG(+e.target.value / 1000); }} className="w-32 accent-rose-400 cursor-pointer" />
          <button className="gbtn" onClick={() => { if (g >= 1) setG(0); setAuto((a) => !a); }}>
            {auto ? <Pause size={14} /> : <Play size={14} />} {auto ? "Tạm dừng" : "Tự lớn từ hạt"}
          </button>
          <button className="gbtn" onClick={() => { setG(0); setAuto(true); }} title="Trồng lại từ hạt"><RotateCcw size={14} /></button>
        </div>
        <div className="glass pointer-events-auto px-2 py-2">
          <button className="gbtn" onClick={() => setNight((n) => !n)}>
            {night ? <Sun size={14} /> : <Moon size={14} />} {night ? "Bầu trời Anime" : "Bầu trời Galaxy"}
          </button>
        </div>
      </div>

      {/* thông điệp & treo điều ước */}
      <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-end justify-between gap-2 pointer-events-none">
        <button className="glass pointer-events-auto text-left max-w-md px-4 py-3 rounded-2xl hover:-translate-y-0.5 transition-transform" onClick={() => setQ((q + 1) % QUOTES.length)}>
          <span className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-sky-300"><Sparkles size={12} /> Thông điệp hôm nay · bấm để đổi</span>
          <span className="block text-[15px] font-semibold leading-snug text-white mt-1">{QUOTES[q][0]}</span>
          <span className="block text-[13px] text-slate-300 mt-0.5">{QUOTES[q][1]}</span>
        </button>
        <div className="glass pointer-events-auto flex items-center gap-2 px-3 py-2">
          {asking ? (
            <>
              <input autoFocus value={text} maxLength={60} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && hang()}
                placeholder="Điều ước của bạn…" className="bg-white/15 border border-white/25 rounded-full px-3 py-1.5 text-sm text-white placeholder:text-slate-300 outline-none w-48" />
              <button className="gbtn bg-rose-500/90 border-rose-300" onClick={hang}><Plus size={14} /> Treo</button>
              <button className="gbtn" onClick={() => setAsking(false)} aria-label="Huỷ"><X size={14} /></button>
            </>
          ) : (
            <button className="gbtn bg-rose-500/90 border-rose-300" onClick={() => setAsking(true)}>🏮 Treo thêm điều ước{wishes.length ? ` (${wishes.length})` : ""}</button>
          )}
        </div>
      </div>
    </div>
  );
}
