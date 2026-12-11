import React, { useEffect, useMemo, useRef, useState } from "react";
import { Sun, Moon, Play, Pause, RotateCcw, Sparkles, Plus, X } from "lucide-react";
import { FAIRY_IMG } from "./fairyimg.js";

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
  dark: [[400, 210, 176, 112], [236, 262, 96, 82], [564, 262, 96, 82], [400, 272, 150, 44], [208, 300, 62, 50], [592, 300, 62, 50]],
  mid: [[214, 268, 62, 50], [586, 268, 62, 50], [246, 318, 60, 40], [554, 318, 60, 40], [262, 206, 74, 54], [538, 206, 74, 54], [326, 146, 78, 54], [474, 146, 78, 54], [204, 226, 48, 40], [596, 226, 48, 40]],
  light: [[400, 84, 76, 46], [338, 104, 66, 46], [462, 104, 66, 46], [400, 140, 88, 54], [310, 200, 74, 54], [490, 200, 74, 54], [290, 262, 58, 44], [510, 262, 58, 44], [400, 204, 92, 56]],
};
const TRUNK_D = "M346 502 C366 470 372 440 366 410 C362 392 356 380 340 366 C306 346 266 334 222 326 L218 308 C262 312 306 322 342 338 C344 322 334 298 314 270 L330 262 C352 290 366 314 376 334 C382 310 384 280 386 236 L404 234 C406 276 412 306 422 332 C432 312 448 288 472 262 L486 272 C464 298 456 320 458 340 C494 322 536 312 582 308 L584 326 C540 334 500 348 464 366 C446 380 438 392 432 410 C426 440 432 470 454 502 Z";
const ROOT_O = "M357 484 C350 500 330 508 300 512 C282 514 268 518 258 524 Q262 531 284 527 C304 524 322 520 336 518 C330 526 322 532 316 540 Q322 546 334 539 C346 531 358 523 370 518 C378 524 384 532 388 538 Q398 542 404 534 C408 526 414 520 426 518 C438 526 448 534 458 540 Q471 545 470 537 C464 530 458 524 456 520 C476 522 500 524 520 526 Q537 528 540 521 C528 515 512 512 498 510 C472 506 452 498 443 484";
const ROOT_D = ROOT_O + " L400 470 Z";
const ROOT_LINES = ["M362 496 C340 508 304 516 270 522", "M372 504 C356 516 340 526 324 538", "M386 506 C388 516 392 526 394 534", "M414 506 C426 516 444 528 462 536", "M436 496 C460 506 494 514 530 522", "M372 492 C382 470 376 450 380 430", "M424 492 C418 470 426 450 422 430"];
function Roots() {
  return (<g>
    <path d={ROOT_D} fill="url(#bark)" /><path d={ROOT_O} fill="none" stroke="#3b2210" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
    {ROOT_LINES.map((d, i) => <path key={i} d={d} stroke="#4a2a12" strokeWidth="1.2" fill="none" opacity=".6" strokeLinecap="round" />)}
    {[[312, 512, "M300 514 C314 508 330 506 342 504"], [488, 512, "M458 504 C472 506 488 508 500 514"]].map(([, , d], i) => <path key={"hl" + i} d={d} stroke="#c08a52" strokeWidth="2" fill="none" opacity=".45" strokeLinecap="round" />)}
    {[[332, 512, 8, 2.6], [470, 512, 8, 2.6], [392, 524, 5, 2], [360, 504, 5, 2]].map(([x, y, rx, ry], i) => <ellipse key={"m" + i} cx={x} cy={y} rx={rx} ry={ry} fill={i % 2 ? "#6f9e3f" : "#5c8a35"} opacity=".75" />)}
  </g>);
}
const MOSS = [[358, 494, 14, 5], [372, 488, 8, 4], [446, 492, 12, 5], [430, 484, 6, 3], [368, 452, 4, 7], [434, 446, 4, 6]];
const TRUNK_LINES = ["M372 492 C382 460 376 430 380 404 C382 382 368 362 344 350 C312 336 274 326 236 320", "M398 496 C402 466 396 436 402 410 C404 380 396 350 392 300 C391 280 393 260 394 244", "M424 492 C418 462 426 432 422 404 C420 382 436 360 462 348 C496 332 536 322 572 318", "M386 470 C392 455 388 440 392 428", "M414 468 C410 452 416 438 412 424", "M384 340 C376 318 362 298 336 272", "M414 338 C426 316 444 296 474 270"];
const TRUNK_HI = ["M357 486 C370 456 366 428 372 404", "M248 314 C286 318 316 326 342 336", "M394 300 C393 280 395 260 396 244"];
const BRANCHES = [
  ["M390 330 C362 316 318 300 252 292", 12], ["M410 330 C438 316 482 300 548 292", 12],
  ["M394 330 C384 300 360 272 330 246", 10], ["M406 330 C416 300 440 272 470 246", 10],
  ["M400 330 C397 300 403 280 398 250", 9],
  ["M306 296 C296 284 288 276 276 266", 5], ["M494 296 C504 284 512 276 524 266", 5],
  ["M352 286 C344 278 336 272 324 270", 4], ["M448 286 C456 278 464 272 476 270", 4],
];
/* Gương mặt dễ thương trên thân cây: chớp mắt, đảo mắt, cười */
function TreeFace() {
  const eye = (x) => (
    <g transform={`translate(${x} 402)`}>
      <g>
        <animateTransform attributeName="transform" type="scale" values="1 1;1 1;1 .1;1 1;1 1" keyTimes="0;.9;.93;.96;1" dur="5s" repeatCount="indefinite" />
        <ellipse cx="0" cy="0" rx="6" ry="7" fill="#fffaf2" stroke="#4a2a12" strokeWidth="1" />
        <g>
          <animateTransform attributeName="transform" type="translate" values="0 0;0 0;1.4 .3;1.4 .3;-1.4 .3;-1.4 .3;0 0" keyTimes="0;.3;.38;.55;.63;.85;1" dur="7s" repeatCount="indefinite" />
          <circle cx="0" cy=".8" r="4.4" fill="#3f9a4a" />
          <circle cx="0" cy=".8" r="2.5" fill="#123d1c" />
          <circle cx="1.5" cy="-1" r="1.4" fill="#fff" />
          <circle cx="-1.3" cy="2.4" r=".6" fill="#fff" opacity=".8" />
        </g>
        <path d="M-6 -2.6 Q0 -8.4 6 -2.6" stroke="#4a2a12" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
  return (
    <g style={{ pointerEvents: "none" }}>
      <path d="M381 390 q6 -3 11 0 M408 390 q5 -3 11 0" stroke="#5a3418" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity=".8" />
      {eye(388)}{eye(412)}
      <ellipse cx="379" cy="413" rx="5" ry="2.8" fill="#f4a0a0" opacity=".5" />
      <ellipse cx="421" cy="413" rx="5" ry="2.8" fill="#f4a0a0" opacity=".5" />
      <path d="M394 416 Q400 421.5 406 416" stroke="#4a2a12" strokeWidth="1.5" fill="none" strokeLinecap="round">
        <animate attributeName="d" values="M394 416 Q400 421.5 406 416;M393.5 416 Q400 423 406.5 416;M394 416 Q400 421.5 406 416" dur="3.4s" repeatCount="indefinite" />
      </path>
    </g>
  );
}
function Clump({ c: [cx, cy, rx, ry], i, base }) {
  return (<g>
    <path d={leafBlob(cx, cy + 4, rx, ry, 28, i)} fill="#3f7d2d" stroke="#2a5620" strokeWidth="1.2" strokeOpacity=".55" strokeLinejoin="round" />
    <path d={leafBlob(cx - 1, cy - 1, rx * 0.95, ry * 0.92, 28, i)} fill={base} />
    <path d={leafBlob(cx - rx * 0.12, cy - ry * 0.2, rx * 0.62, ry * 0.55, 16, i + 5)} fill="#a6d95a" opacity=".85" />
    <path d={leafBlob(cx - rx * 0.2, cy - ry * 0.34, rx * 0.3, ry * 0.26, 10, i + 9)} fill="#cdec85" opacity=".75" />
    {[[-0.45, 0.1], [0.3, 0.25], [-0.1, 0.45], [0.5, -0.1]].map(([a, b], k) => <path key={k} d={`M${cx + rx * a} ${cy + ry * b} q3 6 7 1`} stroke="#3f7d2d" strokeWidth="1.4" fill="none" strokeLinecap="round" opacity=".55" />)}
    <circle cx={cx - rx * 0.4} cy={cy - ry * 0.05} r="1.6" fill="#eaf8c6" opacity=".8" /><circle cx={cx - rx * 0.32} cy={cy + ry * 0.05} r="1.1" fill="#eaf8c6" opacity=".7" />
  </g>);
}

/* Điểm dọc theo đường cong Bezier bậc 2 */
const qpt = (p0, p1, p2, t) => [
  (1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0],
  (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1],
];
const STRINGS = [
  [[244, 166], [296, 156], [348, 150], [400, 148], [452, 150], [504, 156], [556, 166]],
  [[206, 228], [260, 230], [314, 226], [368, 222], [432, 222], [486, 226], [540, 230], [594, 228]],
  [[220, 292], [276, 300], [338, 304], [400, 306], [462, 304], [524, 300], [580, 292]],
  [[262, 316], [318, 334], [372, 344], [428, 344], [482, 334], [538, 316]],
  [[330, 300], [362, 346], [400, 366], [438, 346], [470, 300]],
];
const SAG = 16;
STRINGS.push([[288, 108], [330, 96], [372, 90], [428, 90], [470, 96], [512, 108]], [[196, 300], [226, 322], [262, 332]], [[538, 332], [574, 322], [604, 300]]);
const BOWS = [[300, 124], [492, 122], [232, 244], [356, 254], [470, 212], [570, 268], [290, 318], [500, 318], [404, 140], [214, 206], [590, 206]];
const PAPERL = [[232, 166], [570, 166], [206, 316], [598, 316], [336, 348], [520, 350]];
const CHARMS = [[266, 168, 0], [522, 194, 1], [440, 278, 0], [566, 296, 1], [238, 290, 1]];
const FLOWERS = [[332, 188], [466, 252], [254, 284], [540, 236], [386, 304], [602, 262], [440, 156], [306, 234]];
const SPARKS = [[272, 136], [520, 158], [382, 238], [588, 228], [226, 298], [452, 292], [330, 278], [500, 108], [410, 70], [250, 210]];
const BASE_WISHES = ["Nói tiếng Anh thật tự tin", "Đạt IELTS 7.0", "Mỗi ngày học 20 từ mới", "Xem phim không cần phụ đề", "Du lịch nước ngoài tự giao tiếp", "Viết email tiếng Anh chuyên nghiệp", "Phỏng vấn tiếng Anh thành công", "Đọc hết một cuốn sách tiếng Anh", "Kết bạn với người nước ngoài", "Kiên trì học mỗi ngày", "Hát trọn bài hát tiếng Anh yêu thích", "Thuyết trình bằng tiếng Anh", "Hiểu podcast tiếng Anh", "Đi du học", "Dạy tiếng Anh cho con", "Đạt B2 trong năm nay", "Nghe hiểu người bản xứ", "Phát âm chuẩn như MC", "Có bạn bè khắp thế giới", "Đọc báo tiếng Anh mỗi sáng", "Tự tin gọi điện bằng tiếng Anh", "Viết nhật ký tiếng Anh", "Hiểu lời bài hát yêu thích", "Đi làm ở công ty quốc tế", "Ngày nào cũng vui khi học", "Thi đậu kỳ thi sắp tới", "Giỏi ngữ pháp", "Nói chuyện với khách nước ngoài", "Học thêm 1000 từ vựng", "Gia đình luôn khỏe mạnh", "Hạnh phúc và bình an"];
const PASTEL = [["#fbd9df", "#e59aac", "#f3b7c4"], ["#d6f0dd", "#8fcba3", "#b5e0c1"], ["#fde3c9", "#eaa86f", "#f6c9a0"], ["#fbf2d2", "#d9c27c", "#efe0ad"], ["#e7def8", "#ad98e0", "#cfc1f0"], ["#d7ecf9", "#8dbde0", "#b6d7ef"]];
const TAG_COLORS = [["#f472b6", "#fbcfe8"], ["#facc15", "#fef9c3"], ["#38bdf8", "#e0f2fe"], ["#4ade80", "#dcfce7"], ["#a78bfa", "#ede9fe"], ["#fb923c", "#ffedd5"], ["#2dd4bf", "#ccfbf1"], ["#f87171", "#fee2e2"]];
const BASE_TAGS = [[262, 210], [338, 196], [452, 190], [528, 212], [296, 262], [404, 244], [506, 266], [236, 304], [356, 300], [572, 300], [300, 160], [500, 160], [400, 176], [200, 250], [600, 250], [460, 318], [270, 182], [530, 184], [428, 272], [372, 272], [320, 214], [480, 214], [228, 276], [572, 276], [340, 116], [400, 98], [460, 116], [296, 134], [504, 134], [370, 78], [430, 78]];
const EXTRA_TAGS = [[372, 150], [430, 300], [270, 250], [470, 238], [330, 318], [560, 244], [220, 262], [590, 268], [420, 210], [350, 250], [460, 318], [250, 330], [540, 330], [400, 130], [320, 230], [480, 290], [210, 230], [610, 230]];
const RIBBONS = [[236, 318, 0], [572, 316, 1], [300, 330, 2], [508, 332, 3]];
const LANTERNS = [[268, 330], [448, 344], [540, 330]];

const CS = 1.18; // tỉ lệ phóng tán lá quanh (400,250)
const toScene = ([x, y]) => [400 + (x - 400) * CS, 250 + (y - 250) * CS];
const tagPos = (i) => toScene(i < BASE_TAGS.length ? BASE_TAGS[i] : EXTRA_TAGS[(i - BASE_TAGS.length) % EXTRA_TAGS.length]);
const FAIRY_REST = [706, 170];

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

function Cloud({ className, style, tint }) {
  return (
    <svg viewBox="0 0 200 80" className={className} style={style} aria-hidden="true">
      <path d="M30 62 C8 62 6 38 28 36 C30 18 58 12 70 28 C80 8 118 8 126 32 C146 22 172 32 168 50 C190 52 190 66 170 66 Z" fill={tint || "#fff"} opacity=".95" />
      <path d="M40 60 C60 66 140 66 166 60" stroke={tint ? "#eab0bf" : "#dbeafe"} strokeWidth="3" fill="none" />
    </svg>
  );
}
const DUSK_STARS = [[6, 6, 3], [14, 18, 2], [22, 4, 2], [31, 12, 3], [42, 7, 2], [55, 3, 2], [63, 15, 3], [72, 8, 2], [8, 30, 2], [26, 26, 2], [48, 22, 2], [78, 24, 2], [88, 34, 3], [94, 12, 2], [36, 34, 2], [60, 30, 2]];
function DaySky() {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: "linear-gradient(180deg,#34428c 0%,#5e64ad 20%,#a88cc4 42%,#e9b3b8 62%,#fbcfa8 82%,#fde3bf 100%)" }}>
      {DUSK_STARS.map(([x, y, r], i) => <span key={i} className="absolute rounded-full twinkle" style={{ left: x + "%", top: y + "%", width: r, height: r, background: "#fff", boxShadow: "0 0 6px #fff", animationDelay: (i * 0.41) % 3 + "s", animationDuration: 2 + (i % 4) * 0.6 + "s" }} />)}
      <div className="absolute rounded-full" style={{ right: "9%", top: "5%", width: 220, height: 220, background: "radial-gradient(circle,#fffdf0 0 22%,rgba(255,244,214,.75) 30%,rgba(255,226,190,.35) 48%,rgba(255,220,180,0) 70%)" }} />
      <Cloud tint="#fbe2e4" className="absolute cloud" style={{ top: "10%", width: 240, animationDuration: "110s", animationDelay: "-20s" }} />
      <Cloud tint="#f9d6dc" className="absolute cloud" style={{ top: "30%", width: 170, animationDuration: "130s", animationDelay: "-70s" }} />
      <Cloud tint="#fde4dc" className="absolute cloud" style={{ top: "58%", width: 300, animationDuration: "160s", animationDelay: "-110s" }} />
      <Cloud tint="#f7cdd6" className="absolute cloud" style={{ top: "70%", width: 220, animationDuration: "95s", animationDelay: "-40s" }} />
    </div>
  );
}

/* ---------------- Cây ---------------- */
export function Tree({ g, night, wishes, narrow, onTag, fairy, onFairy, thumb }) {
  const st = stageOf(g);
  const sapling = ease(ramp(g, 0.3, 0.62));       // thân + cành lớn dần
  const mature = ramp(g, 0.55, 0.7);              // bồn đá, biển gỗ
  const dec = ramp(g, 0.86, 1);                   // đồ trang trí
  const scale = 0.32 + 0.68 * sapling;
  const layer = (a, b) => ease(ramp(g, a, b));
  const lDark = layer(0.34, 0.5), lMid = layer(0.42, 0.58), lLight = layer(0.5, 0.64);
  const tags = [...BASE_TAGS.map((p, i) => ({ p, w: BASE_WISHES[i], mine: false, col: i % 3 === 1 ? null : PASTEL[(i * 5) % PASTEL.length] })), ...wishes.slice(0, EXTRA_TAGS.length).map((w, i) => ({ p: EXTRA_TAGS[i], w, mine: true }))];
  const glowOp = night ? 0.95 : 0.55;

  return (
    <svg viewBox={thumb ? "30 -70 740 640" : narrow ? "50 -60 700 660" : "0 -70 800 670"} className={thumb ? "w-full h-full" : narrow ? "absolute left-0 right-0 w-full" : "absolute inset-0 w-full h-full"} style={!thumb && narrow ? { top: 120, height: "calc(100% - 300px)" } : undefined} preserveAspectRatio="xMidYMax meet" role="img" aria-label={`Cây điều ước – giai đoạn ${STAGES[st].name}`}>
      <defs>
        <radialGradient id="plg" cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#fff1a8" /><stop offset=".45" stopColor="#fbbf24" /><stop offset="1" stopColor="#f97316" /></radialGradient>
        <linearGradient id="mound" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7bc752" /><stop offset="1" stopColor="#2e6f3e" /></linearGradient>
        <linearGradient id="bark" x1="0" x2="1"><stop offset="0" stopColor="#5a3418" /><stop offset=".45" stopColor="#9a6233" /><stop offset=".7" stopColor="#8a5528" /><stop offset="1" stopColor="#4a2a12" /></linearGradient>
        <radialGradient id="glow"><stop offset="0" stopColor="#ffe9a8" stopOpacity=".95" /><stop offset=".4" stopColor="#ffd36e" stopOpacity=".45" /><stop offset="1" stopColor="#ffd36e" stopOpacity="0" /></radialGradient>
        <radialGradient id="seedglow"><stop offset="0" stopColor="#fff7cc" /><stop offset="1" stopColor="#fff7cc" stopOpacity="0" /></radialGradient>
        <radialGradient id="faura"><stop offset="0" stopColor="#fff" stopOpacity=".35" /><stop offset=".6" stopColor="#fbcfe8" stopOpacity=".12" /><stop offset="1" stopColor="#fbcfe8" stopOpacity="0" /></radialGradient>
        <radialGradient id="rglow"><stop offset="0" stopColor="#fff" stopOpacity=".95" /><stop offset="1" stopColor="#fde68a" stopOpacity="0" /></radialGradient>
        <linearGradient id="stone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cbd5e1" /><stop offset="1" stopColor="#64748b" /></linearGradient>
      </defs>

      {/* mô đất cỏ */}
      <path d="M110 560 C150 512 250 496 400 494 C550 496 650 512 690 560 Z" fill="url(#mound)" stroke="#1b4325" strokeWidth="2" />
      {[[160, 540], [215, 520], [610, 528], [650, 545], [470, 506], [330, 506]].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y} l-5 -12 M${x + 4} ${y} l1 -15 M${x + 8} ${y} l6 -11`} stroke="#1b4325" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      ))}

      {/* nấm & hoa trên đồi */}
      <g style={{ opacity: mature }}>
        {[[330, 500, 1], [342, 506, .7], [480, 500, .9], [492, 507, .6]].map(([x, y, k], i) => (
          <g key={"mu" + i} transform={`translate(${x} ${y}) scale(${k})`}>
            <rect x="-2.4" y="-10" width="4.8" height="11" rx="2" fill="#fef3c7" stroke="#a16207" strokeWidth=".7" />
            <path d="M-9 -9 Q0 -20 9 -9 Z" fill={i % 2 ? "#f97316" : "#dc2626"} stroke="#7c2d12" strokeWidth=".8" />
            <circle cx="-3" cy="-12" r="1.3" fill="#fff" /><circle cx="3" cy="-13" r="1" fill="#fff" />
          </g>
        ))}
        {[[180, 538, "#f9a8d4"], [250, 524, "#fde68a"], [300, 516, "#c4b5fd"], [520, 514, "#fde68a"], [560, 522, "#f9a8d4"], [620, 534, "#bfdbfe"], [450, 512, "#fca5a5"], [200, 550, "#fde68a"], [600, 548, "#c4b5fd"]].map(([x, y, c], i) => (
          <g key={"fw" + i}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={x + 2.4 * Math.cos(a * Math.PI / 180)} cy={y + 2.4 * Math.sin(a * Math.PI / 180)} r="1.8" fill={c} />)}<circle cx={x} cy={y} r="1.1" fill="#f59e0b" /></g>
        ))}
      </g>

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
            <ellipse cx="400" cy="522" rx="120" ry="14" fill="#1b4325" opacity=".25" />
            <Roots />
            {/* thân xoắn */}
            <path d="M346 502 C366 470 372 440 366 410 C360 382 380 362 384 336 L416 336 C420 360 440 380 432 410 C426 440 432 470 454 502 Z" fill="url(#bark)" stroke="#3b2210" strokeWidth="2" />
            {[["M372 492 C382 460 376 430 380 400 C384 380 392 366 394 346"], ["M398 496 C402 466 396 436 402 410 C406 390 400 370 404 348"], ["M424 492 C418 462 426 432 420 404 C416 384 414 364 410 346"], ["M386 470 C392 455 388 440 392 428"], ["M414 468 C410 452 416 438 412 424"]].map(([d], i) => (
              <path key={i} d={d} stroke="#4a2a12" strokeWidth={i < 3 ? 1.8 : 1.2} fill="none" opacity=".75" strokeLinecap="round" />
            ))}

            <g transform="translate(400 250) scale(1.18) translate(-400 -250)">
            {/* lớp lá nền tối (phía sau cành) */}
            <g style={{ opacity: lDark, transform: `scale(${0.7 + 0.3 * lDark})`, transformOrigin: "400px 300px" }}><g className="sway-leaf" style={{ transformOrigin: "400px 500px" }}>
              {CANOPY.dark.map(([cx, cy, rx, ry], i) => <path key={i} d={leafBlob(cx, cy, rx, ry, 32, i)} fill="#3d7a2c" stroke="#24501b" strokeWidth="1.4" strokeOpacity=".7" strokeLinejoin="round" />)}
              {CANOPY.dark.map(([cx, cy, rx, ry], i) => <path key={"s" + i} d={leafBlob(cx, cy - ry * 0.12, rx * 0.8, ry * 0.7, 18, i + 3)} fill="#4a8a34" opacity=".7" />)}
            </g></g>
            {/* thân + cành liền một khối (toạ độ gốc), ngọn cành giấu trong tán */}
            <g style={{ opacity: ramp(g, 0.32, 0.5) }}>
              <g transform="translate(400 250) scale(0.84746) translate(-400 -250)">
                <path d={TRUNK_D} fill="url(#bark)" stroke="#3b2210" strokeWidth="2.2" strokeLinejoin="round" />
                {TRUNK_LINES.map((d, i) => <path key={i} d={d} stroke="#4a2a12" strokeWidth={i < 5 ? 1.7 : 1.2} fill="none" opacity=".7" strokeLinecap="round" />)}
                {TRUNK_HI.map((d, i) => <path key={"h" + i} d={d} stroke="#c08a52" strokeWidth="2.4" fill="none" opacity=".45" strokeLinecap="round" />)}
                <g transform="translate(400 432) scale(1.05) translate(-400 -404)"><TreeFace /></g>
                <Roots />
              </g>
            </g>
            {/* cụm lá xù (giữa) */}
            <g style={{ opacity: lMid, transform: `scale(${0.7 + 0.3 * lMid})`, transformOrigin: "400px 260px" }}><g className="sway-leaf2" style={{ transformOrigin: "400px 500px" }}>
              {CANOPY.mid.map((c, i) => <Clump key={i} c={c} i={i + 7} base="#6fb43c" />)}
            </g></g>
            {/* cụm lá xù (ngọn + phía trước) */}
            <g style={{ opacity: lLight, transform: `scale(${0.7 + 0.3 * lLight})`, transformOrigin: "400px 160px" }}><g className="sway-leaf3" style={{ transformOrigin: "400px 500px" }}>
              {CANOPY.light.map((c, i) => <Clump key={i} c={c} i={i + 13} base="#82c447" />)}
            </g></g>

            </g>
            {/* đèn quấn thân */}
            {dec > 0 && [["M360 474 Q400 494 446 466", 0], ["M352 496 Q400 516 450 494", 1], ["M372 368 Q400 382 428 362", 3]].map(([d, k]) => { const nums = d.match(/[\d.]+/g).map(Number), P0 = [nums[0], nums[1]], P1 = [nums[2], nums[3]], P2 = [nums[4], nums[5]]; return (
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
                    <path d={pts.slice(1).reduce((d, p, k) => { const q = pts[k]; return d + ` Q${(q[0] + p[0]) / 2} ${(q[1] + p[1]) / 2 + (k % 2 ? -SAG : SAG)} ${p[0]} ${p[1]}`; }, `M${pts[0][0]} ${pts[0][1]}`)} stroke="#7a4a26" strokeWidth=".6" fill="none" />
                    {pts.slice(1).flatMap((p, k) => { const q = pts[k], m = [(q[0] + p[0]) / 2, (q[1] + p[1]) / 2 + (k % 2 ? -SAG : SAG)]; return [0.17, 0.5, 0.83].map((t, j) => { const [x, y] = qpt(q, m, p, t); return (
                      <g key={k + "-" + j}>
                        <circle cx={x} cy={y + 2} r="6" fill="url(#glow)" opacity={glowOp} className="twinkle" style={{ animationDelay: ((k * 3 + j) * 0.37 + si) % 3 + "s", animationDuration: "2.6s" }} />
                        <circle cx={x} cy={y + 2} r="1.5" fill="#fff4c2" stroke="#d99a2b" strokeWidth=".35" />
                      </g>); }); })}
                  </g>
                ))}
                {/* dải lụa đỏ */}
                {RIBBONS.map(([x, y, p], i) => (
                  <g key={i} style={{ opacity: ramp(dec, 0.2 + i * 0.05, 0.45 + i * 0.05) }}>
                    {[-1, 1].map((d) => { const L = 92 + ((p * 13 + (d > 0 ? 11 : 0)) % 30); return (
                      <g key={d} className="ribbon" style={{ transformOrigin: `${x}px ${y}px`, animationDelay: -(p * 0.7 + (d > 0 ? 0.9 : 0)) + "s", animationDuration: 3.4 + (p % 3) * 0.5 + "s" }}>
                        <path d={`M${x} ${y} C${x + d * 14} ${y + L * 0.25} ${x - d * 10} ${y + L * 0.5} ${x + d * 6} ${y + L * 0.72} S${x + d * 2} ${y + L * 0.95} ${x + d * 12} ${y + L}`} stroke="#7f1d1d" strokeWidth="5.4" fill="none" strokeLinecap="round" />
                        <path d={`M${x} ${y} C${x + d * 14} ${y + L * 0.25} ${x - d * 10} ${y + L * 0.5} ${x + d * 6} ${y + L * 0.72} S${x + d * 2} ${y + L * 0.95} ${x + d * 12} ${y + L}`} stroke={d > 0 ? "#dc2626" : "#ef4444"} strokeWidth="3.8" fill="none" strokeLinecap="round" />
                      </g>); })}
                    <path d={`M${x} ${y} c-6 -6 -10 0 -6 3 Z M${x} ${y} c6 -6 10 0 6 3 Z`} fill="#b91c1c" /><circle cx={x} cy={y} r="2.4" fill="#991b1b" />
                  </g>
                ))}
                {/* nơ đỏ */}
                {BOWS.map(([x, y], i) => (
                  <g key={"b" + i} className="tag-swing" style={{ transformOrigin: `${x}px ${y}px`, animationDelay: -(i * 0.6) + "s", animationDuration: "4s", opacity: ramp(dec, 0.25, 0.5), pointerEvents: "none" }}>
                    <path d={`M${x} ${y} l-3.5 9 l2.6 -1 l1.4 2.6 Z M${x} ${y} l3.5 9 l-2.6 -1 l-1.4 2.6 Z`} fill="#b91c1c" />
                    <path d={`M${x} ${y} C${x - 10} ${y - 9} ${x - 13} ${y + 3} ${x - 9} ${y + 5} C${x - 6} ${y + 6} ${x - 3} ${y + 3} ${x} ${y} Z M${x} ${y} C${x + 10} ${y - 9} ${x + 13} ${y + 3} ${x + 9} ${y + 5} C${x + 6} ${y + 6} ${x + 3} ${y + 3} ${x} ${y} Z`} fill="#dc2626" stroke="#7f1d1d" strokeWidth=".7" />
                    <circle cx={x} cy={y + .5} r="2.3" fill="#991b1b" />
                  </g>
                ))}
                {/* hoa nhỏ */}
                {FLOWERS.map(([x, y], i) => (
                  <g key={"fl" + i} style={{ opacity: ramp(dec, 0.3, 0.55), pointerEvents: "none" }}>
                    {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={x + 2.6 * Math.cos(a * Math.PI / 180)} cy={y + 2.6 * Math.sin(a * Math.PI / 180)} r="1.9" fill={i % 2 ? "#fde68a" : "#fbcfe8"} />)}
                    <circle cx={x} cy={y} r="1.3" fill="#f59e0b" />
                  </g>
                ))}
                {/* đèn lồng giấy tròn */}
                {PAPERL.map(([x, y], i) => (
                  <g key={"pl" + i} className="tag-swing" style={{ transformOrigin: `${x}px ${y - 12}px`, animationDelay: -(i * 0.7) + "s", animationDuration: "3.6s", opacity: ramp(dec, 0.35, 0.6), pointerEvents: "none" }}>
                    <line x1={x} y1={y - 12} x2={x} y2={y - 2} stroke="#7c2d12" strokeWidth=".9" />
                    <circle cx={x} cy={y + 8} r="20" fill="url(#glow)" opacity={glowOp} className="pulse" style={{ animationDelay: i * 0.4 + "s" }} />
                    <rect x={x - 3.5} y={y - 3} width="7" height="3" rx="1" fill="#7c2d12" />
                    <ellipse cx={x} cy={y + 8} rx="7.5" ry="9.5" fill="url(#plg)" stroke="#c2410c" strokeWidth=".8" />
                    <path d={`M${x - 3.5} ${y - 0.5} Q${x - 6} ${y + 8} ${x - 3.5} ${y + 16.5} M${x + 3.5} ${y - 0.5} Q${x + 6} ${y + 8} ${x + 3.5} ${y + 16.5} M${x} ${y - 1} V${y + 17}`} stroke="#c2410c" strokeWidth=".6" fill="none" opacity=".7" />
                    <rect x={x - 3.5} y={y + 16.5} width="7" height="2.6" rx="1" fill="#7c2d12" />
                    <path d={`M${x} ${y + 19} v9 M${x - 1.5} ${y + 21} v7 M${x + 1.5} ${y + 21} v7`} stroke="#dc2626" strokeWidth="1" strokeLinecap="round" />
                  </g>
                ))}
                {/* chuông & bùa may mắn */}
                {CHARMS.map(([x, y, k], i) => (
                  <g key={"ch" + i} className="tag-swing" style={{ transformOrigin: `${x}px ${y - 10}px`, animationDelay: -(i * 0.9) + "s", animationDuration: "3s", opacity: ramp(dec, 0.4, 0.65), pointerEvents: "none" }}>
                    <path d={`M${x} ${y - 10} V${y - 2}`} stroke="#b91c1c" strokeWidth=".9" />
                    {k ? (<g><path d={`M${x - 4} ${y + 7} Q${x - 4} ${y - 2} ${x} ${y - 2} Q${x + 4} ${y - 2} ${x + 4} ${y + 7} Z`} fill="#facc15" stroke="#a16207" strokeWidth=".7" /><circle cx={x} cy={y + 8} r="1.3" fill="#a16207" /></g>)
                      : (<g><rect x={x - 4} y={y - 2} width="8" height="11" rx="1.5" fill="#fb7185" stroke="#be123c" strokeWidth=".6" /><circle cx={x} cy={y + 3} r="2" fill="#fde68a" /><path d={`M${x - 1} ${y + 9} v4 M${x + 1} ${y + 9} v4`} stroke="#be123c" strokeWidth=".8" /></g>)}
                  </g>
                ))}
                {/* thẻ điều ước */}
                {tags.map(({ p: [x, y], w, mine, col }, i) => (
                  <g key={i} className="tag cursor-pointer" onClick={() => onTag && onTag({ w, mine, i })} style={{ transformOrigin: `${x}px ${y}px`, animationDelay: -(i * 0.53) + "s", opacity: mine ? 1 : ramp(dec, 0.3 + (i % 31) * 0.02, 0.5 + (i % 31) * 0.02) }}>
                    <title>{w}</title><rect x={x - 12} y={y} width="24" height="50" fill="transparent" />
                    <path d={`M${x} ${y - 8} q${i % 2 ? 2.2 : -2.2} 11 0 22.4`} stroke="#7a4a26" strokeWidth=".75" fill="none" />
                    <path d={`M${x} ${y - 8} c-3 -3 -5 1 -2 2 Z M${x} ${y - 8} c3 -3 5 1 2 2 Z`} fill="#b91c1c" /><circle cx={x} cy={y - 8} r="1.2" fill="#7f1d1d" />
                    <path d={`M${x - 5} ${y + 12} L${x + 5} ${y + 12} L${x + 7.5} ${y + 15} L${x + 7.5} ${y + 39} L${x - 7.5} ${y + 39} L${x - 7.5} ${y + 15} Z`} fill={col ? col[0] : mine ? "#e11d48" : "#d63a3a"} stroke={col ? col[1] : "#f2c14e"} strokeWidth=".9" strokeLinejoin="round" />
                    <path d={`M${x - 5.6} ${y + 17} h11.2 v20 h-11.2 Z`} fill="none" stroke={col ? col[2] : "#f6d27a"} strokeWidth=".5" opacity=".9" />
                    <circle cx={x} cy={y + 14.6} r="1.5" fill="#fff8ec" stroke={col ? col[1] : "#f2c14e"} strokeWidth=".7" />
                    <path d={`M${x - 3.6} ${y + 22} h7.2 M${x - 3.6} ${y + 26} h7.2 M${x - 3.6} ${y + 30} h4.6`} stroke={col ? col[1] : "#fde68a"} strokeWidth=".6" opacity=".85" />
                    <path d={`M${x - 2} ${y + 34} q2 -2.4 4 0 q-2 2.4 -4 0 Z`} fill={col ? col[1] : "#fde68a"} opacity=".7" />
                    <path d={`M${x} ${y + 39} v2 M${x - 1.8} ${y + 41} l-.8 5 M${x} ${y + 41} v5.6 M${x + 1.8} ${y + 41} l.8 5`} stroke="#d9a53b" strokeWidth=".9" strokeLinecap="round" /><circle cx={x} cy={y + 41} r="1.1" fill="#c98d2a" />
                  </g>
                ))}
                {/* đèn lồng */}
                {LANTERNS.map(([x, y], i) => (
                  <g key={i} className="tag-swing" style={{ pointerEvents: "none", transformOrigin: `${x}px ${y}px`, animationDelay: -(i * 0.8) + "s", animationDuration: "3.4s", opacity: ramp(dec, 0.4 + i * 0.08, 0.6 + i * 0.08) }}>
                    <line x1={x} y1={y - 14} x2={x} y2={y + 9} stroke="#1f2937" strokeWidth="1.2" />
                    <circle cx={x} cy={y + 25} r="30" fill="url(#glow)" opacity={glowOp} className="pulse" style={{ animationDelay: i * 0.5 + "s" }} />
                    <circle cx={x} cy={y + 9} r="2.4" fill="none" stroke="#1f2937" strokeWidth="1.2" />
                    <path d={`M${x - 6} ${y + 14} L${x + 6} ${y + 14} L${x + 10} ${y + 18} L${x - 10} ${y + 18} Z`} fill="#1f2937" />
                    <rect x={x - 8} y={y + 18} width="16" height="18" rx="1.5" fill="#fbbf24" stroke="#1f2937" strokeWidth="1.6" />
                    <rect x={x - 5} y={y + 20} width="10" height="14" fill="#fde68a" opacity=".85" />
                    <path d={`M${x} ${y + 18} v18 M${x - 8} ${y + 27} h16`} stroke="#1f2937" strokeWidth="1" />
                    <path d={`M${x - 10} ${y + 36} L${x + 10} ${y + 36} L${x + 6} ${y + 40} L${x - 6} ${y + 40} Z`} fill="#1f2937" />
                  </g>
                ))}
                {/* lấp lánh */}
                {SPARKS.map(([x, y], i) => (
                  <path key={"sp" + i} d={`M${x} ${y - 6} L${x + 1.4} ${y - 1.4} L${x + 6} ${y} L${x + 1.4} ${y + 1.4} L${x} ${y + 6} L${x - 1.4} ${y + 1.4} L${x - 6} ${y} L${x - 1.4} ${y - 1.4} Z`} fill="#fff7c2" className="twinkle" style={{ animationDelay: (i * 0.37) % 2.6 + "s", animationDuration: 1.8 + (i % 3) * 0.5 + "s", opacity: ramp(dec, 0.5, 0.8), pointerEvents: "none", filter: "drop-shadow(0 0 3px #fde047)" }} />
                ))}
              </g>
            )}
            </g>
          </g>
        </g>
      )}
      {g >= 0.5 && (
        <g style={{ pointerEvents: "none" }}>
          {[[250, 160, 0, 11], [520, 130, 2.6, 13], [360, 220, 5.1, 10], [600, 230, 7.4, 12], [300, 120, 9.8, 14], [450, 260, 12.3, 11], [220, 260, 15.2, 13]].map(([lx, ly, dl, du], i) => (
            <g key={i} className="leaf-fall" style={{ animationDelay: dl + "s", animationDuration: du + "s" }}>
              <path transform={`translate(${lx} ${ly})`} d="M0 0 C4 -6 12 -6 14 0 C12 6 4 6 0 0 Z M0 0 L14 0" fill={i % 2 ? "#8fd14f" : "#b8e66d"} stroke="#4f9a3a" strokeWidth=".8" />
            </g>
          ))}
        </g>
      )}
      {fairy && fairy.burst && <StarBurst key={fairy.burst.k} x={fairy.burst.x} y={fairy.burst.y} />}
      {!thumb && g >= 0.62 && <SceneFairy x={fairy.x} y={fairy.y} waving={fairy.waving} onClick={onFairy} />}
    </svg>
  );
}


/* ---------------- Tiên nhỏ phép thuật (nhân vật tự vẽ) ---------------- */
const SPELLS = ["Hô biến!", "Bùm chíu bùm!", "Ước gì được nấy!", "Phép màu bắt đầu!", "Sparkle, sparkle!"];
/* Cô tiên Rainie (ảnh của Rainie). Kích thước trong cảnh 100 x 146; đầu đũa phép ở (92, 86) */
const FW = 100, FH = 146, TIP = [92, 86];
function SceneFairy({ x, y, waving, onClick }) {
  return (
    <g style={{ transform: `translate(${x - TIP[0]}px, ${y - TIP[1]}px)`, transition: "transform 1.3s cubic-bezier(.45,.05,.3,1)" }} className="cursor-pointer" onClick={onClick}>
      <g className="fairy-float">
        <circle cx={FW / 2} cy={FH * 0.42} r="62" fill="url(#faura)" className="pulse" />
        <g className={waving ? "fairy-cast" : "fairy-sway"} style={{ transformOrigin: `${FW / 2}px ${FH * 0.4}px` }}>
          <image href={FAIRY_IMG} x="0" y="0" width={FW} height={FH} style={{ filter: "drop-shadow(0 0 6px rgba(255,220,240,.55))" }} />
          <circle cx={TIP[0]} cy={TIP[1]} r="13" fill="url(#rglow)" className="pulse" />
          <path d={`M${TIP[0]} ${TIP[1] - 7} l2 4.6 5 .5 -3.8 3.4 1.2 5 -4.4 -2.6 -4.4 2.6 1.2 -5 -3.8 -3.4 5 -.5 Z`} fill="#fde047" stroke="#f59e0b" strokeWidth=".8" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <circle key={i} cx={TIP[0] - 4 + (i % 4) * 2.6} cy={TIP[1] + 6} r={0.8 + (i % 3) * 0.45} fill={i % 2 ? "#fde047" : "#fff"} className="dust" style={{ animationDelay: i * 0.27 + "s" }} />)}
        </g>
        <rect x={FW / 2 - 23} y={FH + 2} width="46" height="13" rx="6.5" fill="#f472b6" opacity=".92" />
        <text x={FW / 2} y={FH + 12} textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff" fontFamily="system-ui">Rainie</text>
      </g>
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

export default function App(props = {}) {
  const emb = !!props.embedded;
  const init = useMemo(() => (emb ? { g: props.growth ?? 0, wishes: props.wishes || [] } : load()), []);
  const [g, setG] = useState(init.g ?? 0);
  const [auto, setAuto] = useState(emb ? false : init.g == null);
  const [info, setInfo] = useState(props.info || null);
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
    setFairy((f) => ({ ...f, x: pos[0] - 4, y: pos[1] + 2, waving: false }));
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

  useEffect(() => { if (!emb) save({ g, wishes }); }, [g, wishes]);
  useEffect(() => {
    if (!auto) return;
    let last = 0;
    const step = (t) => {
      if (last) setG((v) => { const top = emb ? (props.growth ?? 1) : 1; const n = Math.min(top, v + (t - last) / 14000); if (n >= top) setAuto(false); return n; });
      last = t; raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [auto]);

  const st = stageOf(g);
  const hang = () => {
    const w = text.trim() || "Học tiếng Anh thật giỏi";
    if (emb) { if (!props.onHang || !props.onHang(w)) { setAsking(false); return; } setInfo(props.getInfo ? props.getInfo() : info); }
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
            {auto ? <Pause size={14} /> : <Play size={14} />} {auto ? "Tạm dừng" : emb ? "Xem lớn từ hạt" : "Tự lớn từ hạt"}
          </button>
          <button className="gbtn" onClick={() => { setG(0); setAuto(true); }} title="Trồng lại từ hạt"><RotateCcw size={14} /></button>
        </div>
        <div className="glass pointer-events-auto px-2 py-2 flex gap-2">
          <button className="gbtn" onClick={() => setNight((n) => !n)}>
            {night ? <Sun size={14} /> : <Moon size={14} />} {night ? "Bầu trời Anime" : "Bầu trời Galaxy"}
          </button>
          {emb && <button className="gbtn" onClick={() => props.onClose && props.onClose()} aria-label="Đóng"><X size={14} /> Đóng</button>}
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
            <>
              {emb && info && !info.canHang && <span className="text-[13px] font-semibold text-white">💧 {info.drops} giọt · {info.w}/100</span>}
              {emb && info && !info.canHang && <button className="gbtn" disabled={!info.drops} onClick={() => { const n = props.onWater ? props.onWater(10) : null; if (n) { setInfo(n); setG(n.g ?? Math.min(1, n.w / 100)); } }}>💧 Tưới ×10</button>}
              <button className="gbtn bg-rose-500/90 border-rose-300 disabled:opacity-50" disabled={emb && info && !info.canHang} title={emb && info && !info.canHang ? "Tưới đủ 100 lần để nhận 1 điều ước" : ""} onClick={() => setAsking(true)}>🏮 {emb && info && !info.canHang ? "Tưới đủ 100 lần để treo điều ước" : "Treo thêm điều ước"}{!emb && wishes.length ? ` (${wishes.length})` : ""}</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
