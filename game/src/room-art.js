// All art is drawn in code: a hand-composed, cartoon-anime clockmaker's study in one frame.
// Warm lamp light against teal night walls; everything that matters catches the eye second.

export const W = 1280, H = 720;
const INK = "#2b1d33";

function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
function fill(c, color, x, y, w, h, r = 0) { c.fillStyle = color; if (r) { rr(c, x, y, w, h, r); c.fill(); } else c.fillRect(x, y, w, h); }
function circle(c, color, x, y, r) { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); }
function line(c, color, x1, y1, x2, y2, w = 3) { c.strokeStyle = color; c.lineWidth = w; c.lineCap = "round"; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); }
function text(c, s, x, y, size, color = "#fff7e6", align = "center", weight = 700) {
  c.fillStyle = color; c.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  c.textAlign = align; c.textBaseline = "middle"; c.fillText(s, x, y);
}
function shadow(c, x, y, w, h, r = 12) { c.save(); c.fillStyle = "rgba(10,6,24,.35)"; rr(c, x + 6, y + 8, w, h, r); c.fill(); c.restore(); }

// Book spines: the counts ARE the final code (gold 3, teal 1, rose 4, violet 2).
const BOOKS = [
  ["#8a5a3b", 26], ["#d9a441", 24], ["#5b6b7a", 22], ["#c65d7b", 25], ["#e8dcc0", 20],
  ["#7a4a8c", 24], ["#d9a441", 22], ["#6b7a4a", 26], ["#c65d7b", 21], ["#8a5a3b", 24],
  ["#2e8b8b", 25], ["#e8dcc0", 22], ["#c65d7b", 24], ["#5b6b7a", 20], ["#d9a441", 23],
  ["#7a4a8c", 22], ["#6b7a4a", 24], ["#c65d7b", 26], ["#8a5a3b", 21], ["#e8dcc0", 24],
];
const BOOKS2 = [
  ["#5b6b7a", 24], ["#e8dcc0", 21], ["#8a5a3b", 26], ["#6b7a4a", 22], ["#5b6b7a", 25],
  ["#e8dcc0", 23], ["#8a5a3b", 20], ["#6b7a4a", 26], ["#5b6b7a", 22], ["#e8dcc0", 24],
];

function drawBooks(c, x, y, books) {
  let bx = x;
  for (const [color, w] of books) {
    const h = 78 + ((bx * 7) % 17);
    shadow(c, bx, y - h, w, h, 3);
    fill(c, color, bx, y - h, w, h, 3);
    fill(c, "rgba(255,244,214,.75)", bx + 3, y - h + 10, w - 6, 4, 2);
    fill(c, "rgba(0,0,0,.18)", bx + 3, y - 16, w - 6, 4, 2);
    bx += w + 3;
  }
  return bx;
}

function drawCat(c, x, y, t, escaped) {
  const bob = Math.sin(t / 600) * 2;
  const blink = (t % 3400) > 3250;
  c.save(); c.translate(x, y + bob);
  // tail, curled with a striped tip
  c.strokeStyle = "#e8862e"; c.lineWidth = 17; c.lineCap = "round";
  c.beginPath(); c.moveTo(38, 52); c.quadraticCurveTo(96, 58, 92, 6 + Math.sin(t / 420) * 6); c.stroke();
  c.strokeStyle = "#b45a17"; c.lineWidth = 17;
  c.beginPath(); c.moveTo(93, 22 + Math.sin(t / 420) * 6); c.lineTo(92, 6 + Math.sin(t / 420) * 6); c.stroke();
  // body
  c.fillStyle = "#f59b3c"; c.beginPath(); c.ellipse(0, 34, 52, 44, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#ffe3ba"; c.beginPath(); c.ellipse(0, 48, 30, 28, 0, 0, Math.PI * 2); c.fill();
  for (const sx of [-34, -18, 18, 34]) line(c, "#c96a1e", sx, 6, sx * 1.12, 24, 6);
  // ears
  for (const s of [-1, 1]) {
    c.fillStyle = "#f59b3c"; c.beginPath();
    c.moveTo(s * 16, -52); c.lineTo(s * 44, -88); c.lineTo(s * 50, -40); c.closePath(); c.fill();
    c.fillStyle = "#ffb3a0"; c.beginPath();
    c.moveTo(s * 27, -54); c.lineTo(s * 42, -76); c.lineTo(s * 44, -46); c.closePath(); c.fill();
  }
  // head
  circle(c, "#f7a845", 0, -28, 46);
  for (const sx of [-20, 0, 20]) line(c, "#c96a1e", sx, -70, sx, -56, 6);
  c.fillStyle = "#ffe3ba"; c.beginPath(); c.ellipse(0, -10, 26, 18, 0, 0, Math.PI * 2); c.fill();
  if (blink || escaped) {
    line(c, INK, -28, -34, -12, -34, 4); line(c, INK, 12, -34, 28, -34, 4);
  } else {
    circle(c, INK, -20, -34, 6); circle(c, INK, 20, -34, 6);
    circle(c, "#fff", -22, -37, 2.2); circle(c, "#fff", 18, -37, 2.2);
  }
  c.fillStyle = "#d95f6e"; c.beginPath(); c.moveTo(-5, -18); c.lineTo(5, -18); c.lineTo(0, -11); c.closePath(); c.fill();
  c.strokeStyle = INK; c.lineWidth = 2.6;
  c.beginPath(); c.arc(-6, -8, 6, 0.15 * Math.PI, 0.95 * Math.PI); c.stroke();
  c.beginPath(); c.arc(6, -8, 6, 0.05 * Math.PI, 0.85 * Math.PI); c.stroke();
  for (const s of [-1, 1]) for (const dy of [-16, -9]) line(c, "rgba(43,29,51,.55)", s * 30, dy, s * 56, dy - 3, 2);
  // paws
  circle(c, "#f59b3c", -26, 74, 15); circle(c, "#f59b3c", 26, 74, 15);
  c.restore();
}

function drawClock(c, x, y, t) {
  shadow(c, x - 62, y - 62, 124, 124, 62);
  circle(c, "#6e4525", x, y, 62); circle(c, "#a9743f", x, y, 54); circle(c, "#fdf3d8", x, y, 47);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    line(c, INK, x + Math.sin(a) * 38, y - Math.cos(a) * 38, x + Math.sin(a) * 44, y - Math.cos(a) * 44, i % 3 === 0 ? 4 : 2);
  }
  // stopped at 7:25 — the clue in plain sight
  const hourA = ((7 + 25 / 60) / 12) * Math.PI * 2, minA = (25 / 60) * Math.PI * 2;
  line(c, INK, x, y, x + Math.sin(hourA) * 26, y - Math.cos(hourA) * 26, 7);
  line(c, "#b03a4b", x, y, x + Math.sin(minA) * 40, y - Math.cos(minA) * 40, 5);
  circle(c, "#d9a441", x, y, 6);
  text(c, "7:25", x, y + 78, 19, "#ffe9b8");
}

function drawWindow(c, t, escaped) {
  shadow(c, 56, 66, 196, 268, 14);
  const sky = c.createLinearGradient(0, 66, 0, 334);
  if (escaped) { sky.addColorStop(0, "#ffd9a0"); sky.addColorStop(1, "#ff9d76"); }
  else { sky.addColorStop(0, "#16264f"); sky.addColorStop(1, "#33507e"); }
  c.fillStyle = sky; rr(c, 66, 76, 176, 248, 10); c.fill();
  c.save(); rr(c, 66, 76, 176, 248, 10); c.clip();
  if (!escaped) {
    for (let i = 0; i < 46; i++) {
      const sx = 74 + (i * 53) % 160, sy = 84 + (i * 37) % 220;
      circle(c, `rgba(255,246,214,${0.35 + 0.6 * Math.abs(Math.sin(t / 900 + i))})`, sx, sy, i % 5 === 0 ? 2.4 : 1.4);
    }
    circle(c, "#f7ead0", 196, 128, 27); circle(c, "#33507e", 184, 118, 24);
  } else {
    circle(c, "#fff3cf", 154, 268, 44);
    c.fillStyle = "rgba(90,50,80,.85)";
    c.beginPath(); c.moveTo(66, 324); c.quadraticCurveTo(130, 268, 190, 306); c.quadraticCurveTo(220, 288, 242, 306); c.lineTo(242, 324); c.closePath(); c.fill();
  }
  c.restore();
  c.strokeStyle = "#6e4525"; c.lineWidth = 10; rr(c, 61, 71, 186, 258, 12); c.stroke();
  line(c, "#6e4525", 154, 76, 154, 324, 7); line(c, "#6e4525", 66, 200, 242, 200, 7);
  // curtains
  for (const s of [0, 1]) {
    c.fillStyle = "#7e2f45"; c.beginPath();
    const cx = s ? 242 : 66;
    c.moveTo(cx, 66); c.quadraticCurveTo(cx + (s ? -34 : 34), 190, cx + (s ? -12 : 12), 330);
    c.lineTo(cx, 330); c.closePath(); c.fill();
    c.fillStyle = "rgba(255,200,160,.22)"; c.fillRect(cx + (s ? -14 : 6), 80, 6, 236);
  }
  fill(c, "#8a5a33", 48, 330, 212, 14, 6);
}

function drawPainting(c) {
  shadow(c, 676, 78, 196, 146, 8);
  fill(c, "#c9973f", 676, 78, 196, 146, 8); fill(c, "#8a6420", 686, 88, 176, 126, 5);
  const g = c.createLinearGradient(0, 94, 0, 208);
  g.addColorStop(0, "#2c4a7c"); g.addColorStop(1, "#7fb2c9");
  c.fillStyle = g; rr(c, 692, 94, 164, 114, 4); c.fill();
  circle(c, "#f7ead0", 812, 124, 17);
  c.fillStyle = "#3f6b4f";
  c.beginPath(); c.moveTo(692, 208); c.quadraticCurveTo(750, 150, 806, 190); c.quadraticCurveTo(836, 168, 856, 188); c.lineTo(856, 208); c.closePath(); c.fill();
  // a tiny painted orange cat under the moon
  circle(c, "#f59b3c", 748, 182, 13);
  c.fillStyle = "#f59b3c";
  c.beginPath(); c.moveTo(738, 172); c.lineTo(742, 158); c.lineTo(748, 170); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(750, 170); c.lineTo(756, 158); c.lineTo(760, 172); c.closePath(); c.fill();
  text(c, "“He always finds the way out.”", 774, 240, 16, "#cfe3d8");
}

function drawDesk(c, state, t) {
  // lamp glow first
  const glow = c.createRadialGradient(520, 330, 10, 520, 330, 300);
  glow.addColorStop(0, "rgba(255,196,96,.5)"); glow.addColorStop(1, "rgba(255,196,96,0)");
  c.fillStyle = glow; c.fillRect(210, 30, 640, 560);
  shadow(c, 392, 452, 360, 128, 10);
  fill(c, "#7c4f2a", 392, 452, 360, 26, 8);            // top
  fill(c, "#96653a", 404, 478, 336, 104, 8);            // body
  fill(c, "#7c4f2a", 404, 478, 336, 12, 6);
  // drawer with dial lock (lock 1)
  fill(c, state.drawerOpen ? "#5d3c20" : "#a9743f", 428, 496, 196, 66, 8);
  c.strokeStyle = "#5d3c20"; c.lineWidth = 3; rr(c, 428, 496, 196, 66, 8); c.stroke();
  if (state.drawerOpen) {
    fill(c, "#3c2716", 438, 504, 176, 40, 6);
    text(c, "empty — key taken", 526, 524, 16, "#e8cfa0");
  } else {
    for (let i = 0; i < 3; i++) {
      const dx = 470 + i * 56;
      circle(c, "#3c2a4a", dx, 529, 23); circle(c, "#d9a441", dx, 529, 19);
      text(c, String(state.dial[i]), dx, 530, 24, INK);
    }
    text(c, "DIAL LOCK", 526, 486, 13, "#ffe9b8");
  }
  // right cupboard door of desk
  fill(c, "#8a5a33", 640, 496, 84, 66, 8);
  circle(c, "#d9a441", 656, 529, 6);
  // legs
  fill(c, "#5d3c20", 410, 582, 18, 34, 5); fill(c, "#5d3c20", 716, 582, 18, 34, 5);
  // lamp
  line(c, "#3c2a4a", 520, 452, 520, 392, 7);
  c.fillStyle = "#2e8b8b"; c.beginPath();
  c.moveTo(478, 392); c.lineTo(562, 392); c.lineTo(540, 338); c.lineTo(500, 338); c.closePath(); c.fill();
  c.fillStyle = "#ffd98a"; c.beginPath(); c.ellipse(520, 392, 42, 8, 0, 0, Math.PI * 2); c.fill();
  circle(c, "#fff0bd", 520, 386, 11 + Math.sin(t / 300) * 1.5);
  // papers, ink, gears on the desk
  c.save(); c.translate(640, 438); c.rotate(-0.06);
  fill(c, "#fdf3d8", -52, -14, 104, 28, 3);
  for (let i = 0; i < 3; i++) line(c, "#9a8a70", -42, -6 + i * 8, 34 - i * 12, -6 + i * 8, 2.4);
  c.restore();
  circle(c, "#2b1d33", 706, 440, 11); circle(c, "#4a3a63", 706, 436, 7);
  for (const [gx, gy, gr] of [[446, 436, 17], [476, 444, 12]]) {
    c.strokeStyle = "#c9973f"; c.lineWidth = 7;
    c.beginPath(); c.arc(gx, gy, gr, 0, Math.PI * 2); c.stroke();
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + t / 4000; line(c, "#c9973f", gx + Math.cos(a) * gr, gy + Math.sin(a) * gr, gx + Math.cos(a) * (gr + 6), gy + Math.sin(a) * (gr + 6), 5); }
    circle(c, "#7c4f2a", gx, gy, 5);
  }
}

function drawCabinet(c, state) {
  shadow(c, 792, 330, 168, 252, 10);
  fill(c, "#6e4525", 792, 330, 168, 252, 10);
  fill(c, "#96653a", 804, 342, 144, 228, 8);
  if (state.cabinetOpen) {
    fill(c, "#2e1f14", 816, 354, 120, 204, 6);
    fill(c, "#7c4f2a", 816, 448, 120, 8, 3);
    text(c, "cedar &", 876, 404, 17, "#c9a877"); text(c, "machine oil", 876, 428, 17, "#c9a877");
    // door swung open
    c.save(); c.translate(804, 342); c.transform(0.42, 0.06, 0, 1, 0, 0);
    fill(c, "#a9743f", -150, 0, 150, 228, 8); fill(c, "#96653a", -136, 14, 122, 200, 6);
    c.restore();
  } else {
    fill(c, "#a9743f", 818, 356, 116, 200, 7);
    c.strokeStyle = "#6e4525"; c.lineWidth = 4; rr(c, 818, 356, 116, 200, 7); c.stroke();
    rr(c, 834, 372, 84, 168, 6); c.stroke();
    circle(c, "#d9a441", 876, 440, 17); circle(c, INK, 876, 436, 6);
    fill(c, INK, 873, 440, 6, 13, 3);
    text(c, "KEY LOCK", 876, 486, 14, "#ffe9b8");
  }
  fill(c, "#5d3c20", 806, 582, 16, 32, 5); fill(c, "#5d3c20", 930, 582, 16, 32, 5);
  // plant on top
  fill(c, "#b5533c", 848, 296, 56, 38, 8); fill(c, "#96422e", 842, 288, 68, 14, 6);
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.42;
    c.strokeStyle = i % 2 ? "#3f8b5f" : "#57a773"; c.lineWidth = 8; c.lineCap = "round";
    c.beginPath(); c.moveTo(876, 292);
    c.quadraticCurveTo(876 + Math.cos(a) * 34, 292 + Math.sin(a) * 40, 876 + Math.cos(a) * 56, 292 + Math.sin(a) * 66 + 14);
    c.stroke();
  }
}

function drawDoor(c, state, t) {
  const x = 1032, y = 120, w = 188, h = 494;
  shadow(c, x - 8, y - 8, w + 16, h + 8, 14);
  if (state.escaped) {
    const dawn = c.createLinearGradient(0, y, 0, y + h);
    dawn.addColorStop(0, "#ffe9b8"); dawn.addColorStop(0.55, "#ffb37c"); dawn.addColorStop(1, "#ff8f6b");
    c.fillStyle = dawn; rr(c, x, y, w, h, 12); c.fill();
    circle(c, "#fff7dd", x + w / 2, y + 330, 52);
    c.fillStyle = "rgba(90,50,80,.8)";
    c.beginPath(); c.moveTo(x, y + h); c.quadraticCurveTo(x + 60, y + 392, x + 120, y + 440);
    c.quadraticCurveTo(x + 160, y + 412, x + w, y + 438); c.lineTo(x + w, y + h); c.closePath(); c.fill();
    // open door swung toward viewer
    c.save(); c.translate(x + w, y); c.transform(-0.34, 0.05, 0, 1, 0, 0);
    fill(c, "#7c4f2a", 0, 0, 150, h, 10); fill(c, "#96653a", 14, 18, 122, h - 36, 8);
    circle(c, "#d9a441", 26, 268, 9);
    c.restore();
    text(c, "DAWN!", x + w / 2, y + 60, 34, "#7e2f45");
    return;
  }
  fill(c, "#5d3c20", x - 8, y - 8, w + 16, h + 8, 14);
  fill(c, "#8a5a33", x, y, w, h, 10);
  for (let i = 0; i < 4; i++) fill(c, i % 2 ? "#96653a" : "#7c4f2a", x + 8 + i * 45, y + 10, 38, h - 20, 6);
  // round window with moon
  circle(c, "#16264f", x + w / 2, y + 86, 44);
  circle(c, "#f7ead0", x + w / 2 + 14, y + 74, 16); circle(c, "#16264f", x + w / 2 + 7, y + 68, 14);
  c.strokeStyle = "#d9a441"; c.lineWidth = 7; c.beginPath(); c.arc(x + w / 2, y + 86, 44, 0, Math.PI * 2); c.stroke();
  line(c, "#d9a441", x + w / 2 - 44, y + 86, x + w / 2 + 44, y + 86, 5);
  // three bolts
  for (let i = 0; i < 3; i++) {
    const by = y + 196 + i * 62;
    fill(c, "#3c2a4a", x + 18, by, w - 36, 26, 8);
    fill(c, "#8f9bb3", x + 26, by + 6, w - 72, 14, 7);
    circle(c, "#d9a441", x + w - 34, by + 13, 10);
  }
  text(c, "3 BOLTS", x + w / 2, y + 182, 15, "#ffe9b8");
  // keypad (lock 3)
  const kx = x + 42, ky = y + 392;
  fill(c, "#241733", kx, ky, 104, 84, 10);
  c.strokeStyle = state.fuseInstalled ? "#ffb84d" : "#57456e"; c.lineWidth = 3; rr(c, kx, ky, 104, 84, 10); c.stroke();
  fill(c, state.fuseInstalled ? "#ffe9b8" : "#3a2c4f", kx + 10, ky + 9, 84, 22, 5);
  text(c, state.fuseInstalled ? (state.keypadEntry.padEnd(4, "·")) : "NO POWER", kx + 52, ky + 21, 17, INK);
  for (let r = 0; r < 3; r++) for (let col = 0; col < 3; col++) {
    circle(c, state.fuseInstalled ? "#57456e" : "#3a2c4f", kx + 26 + col * 26, ky + 46 + r * 13, 5);
  }
  text(c, "KEYPAD", x + w / 2, ky - 14, 14, "#ffe9b8");
  // fuse box beside the door
  fill(c, "#3c2a4a", 986, 470, 38, 64, 7);
  if (state.fuseInstalled) {
    fill(c, "#bfe8ff", 997, 482, 16, 40, 6);
    line(c, "#ffb84d", 1005, 486, 1005, 518, 4);
    circle(c, "#7dff9a", 1005, 462, 5);
  } else {
    fill(c, "#241733", 997, 482, 16, 40, 6);
    circle(c, "#ff6b6b", 1005, 462, 5 + Math.sin(t / 280) * 1.4);
  }
  text(c, "FUSE", 1005, 548, 12, "#cfe3d8");
}

export function drawRoom(c, state, t) {
  // wall
  const wall = c.createLinearGradient(0, 0, 0, 614);
  wall.addColorStop(0, "#1d3a44"); wall.addColorStop(0.7, "#27505a"); wall.addColorStop(1, "#1d3a44");
  c.fillStyle = wall; c.fillRect(0, 0, W, 614);
  // wallpaper diamonds
  c.fillStyle = "rgba(255,233,184,.05)";
  for (let y = 26; y < 470; y += 52) for (let x = 26 + (y % 104 === 26 ? 0 : 26); x < W; x += 52) {
    c.beginPath(); c.moveTo(x, y - 9); c.lineTo(x + 7, y); c.lineTo(x, y + 9); c.lineTo(x - 7, y); c.closePath(); c.fill();
  }
  // wainscot + floor
  fill(c, "#17303a", 0, 470, W, 144);
  line(c, "#d9a441", 0, 470, W, 470, 4);
  const floor = c.createLinearGradient(0, 560, 0, 640);
  floor.addColorStop(0, "#8a5a33"); floor.addColorStop(1, "#5d3c20");
  c.fillStyle = floor; c.fillRect(0, 596, W, 44);
  for (let x = -80; x < W + 80; x += 92) line(c, "rgba(43,29,51,.35)", x, 640, x + 34, 596, 3);
  line(c, "#3c2716", 0, 596, W, 596, 4);
  // rug
  c.save(); c.translate(620, 612);
  c.fillStyle = "#7e2f45"; c.beginPath(); c.ellipse(0, 0, 330, 30, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#a03a56"; c.beginPath(); c.ellipse(0, 0, 288, 23, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = "#e8cfa0"; c.lineWidth = 3; c.setLineDash([12, 9]);
  c.beginPath(); c.ellipse(0, 0, 308, 26, 0, 0, Math.PI * 2); c.stroke(); c.setLineDash([]);
  c.restore();

  drawWindow(c, t, state.escaped);
  // bookshelf under the window side
  shadow(c, 282, 150, 96, 330, 8);
  fill(c, "#6e4525", 282, 150, 96, 330, 8);
  fill(c, "#4a2f18", 290, 158, 80, 314, 5);
  // two shelves of books (drawn upright, scaled to fit): the colour counts live on the top shelf
  c.save(); c.translate(292, 322); c.scale(0.145, 1); drawBooks(c, 0, 0, BOOKS); c.restore();
  fill(c, "#6e4525", 290, 322, 80, 9, 3);
  c.save(); c.translate(292, 466); c.scale(0.27, 1); drawBooks(c, 0, 0, BOOKS2); c.restore();
  fill(c, "#6e4525", 290, 466, 80, 9, 3);
  text(c, "SHELF", 330, 140, 14, "#ffe9b8");
  // globe on a stand
  circle(c, "#7fb2c9", 330, 516, 34);
  c.fillStyle = "#57a773";
  c.beginPath(); c.ellipse(318, 504, 16, 10, 0.5, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(344, 528, 13, 9, -0.4, 0, Math.PI * 2); c.fill();
  line(c, "#6e4525", 330, 550, 330, 584, 7); fill(c, "#6e4525", 304, 584, 52, 9, 4);

  drawClock(c, 520, 128, t);
  drawPainting(c);
  drawDesk(c, state, t);
  drawCabinet(c, state);
  drawDoor(c, state, t);
  drawCat(c, state.escaped ? 1108 : 936, 540, t, state.escaped);

  // title plaque
  shadow(c, 24, 16, 330, 44, 22);
  fill(c, "rgba(36,23,51,.88)", 24, 16, 330, 44, 22);
  c.strokeStyle = "#d9a441"; c.lineWidth = 2; rr(c, 24, 16, 330, 44, 22); c.stroke();
  text(c, "THE CLOCKMAKER'S CAT", 189, 39, 21, "#ffe9b8");
}

const ITEM_LABEL = { "brass-key": "Brass key", fuse: "Glass fuse", note: "Folded note" };

export function drawItemIcon(c, item, x, y, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  if (item === "brass-key") {
    c.strokeStyle = "#d9a441"; c.lineWidth = 7;
    c.beginPath(); c.arc(-14, 0, 13, 0, Math.PI * 2); c.stroke();
    line(c, "#d9a441", -2, 0, 30, 0, 7);
    line(c, "#d9a441", 20, 0, 20, 12, 6); line(c, "#d9a441", 30, 0, 30, 15, 6);
  } else if (item === "fuse") {
    fill(c, "#bfe8ff", -26, -11, 52, 22, 9);
    fill(c, "#8f9bb3", -34, -8, 9, 16, 3); fill(c, "#8f9bb3", 25, -8, 9, 16, 3);
    line(c, "#ffb84d", -20, 0, 20, 0, 4);
  } else if (item === "note") {
    fill(c, "#fdf3d8", -22, -17, 44, 34, 3);
    for (let i = 0; i < 3; i++) line(c, "#9a8a70", -15, -8 + i * 9, 13 - i * 6, -8 + i * 9, 2.6);
    circle(c, "#b03a4b", 13, 10, 6);
  }
  c.restore();
}

export function drawHud(c, state, seconds) {
  fill(c, "#241733", 0, 640, W, 80);
  line(c, "#d9a441", 0, 640, W, 640, 3);
  text(c, "INVENTORY", 78, 662, 15, "#c9a877");
  for (let i = 0; i < 4; i++) {
    const x = 26 + i * 104;
    const item = state.inventory[i];
    fill(c, item && state.selected === item ? "#57456e" : "#33234a", x, 676, 92, 38, 9);
    c.strokeStyle = item && state.selected === item ? "#ffb84d" : "#57456e";
    c.lineWidth = item && state.selected === item ? 3 : 2; rr(c, x, 676, 92, 38, 9); c.stroke();
    if (item) { drawItemIcon(c, item, x + 46, 695, 0.72); }
  }
  const sel = state.selected ? `Selected: ${ITEM_LABEL[state.selected]} — click where to use it` : "Click things to inspect. Select an item, then click its lock.";
  text(c, sel, 452, 662, 15, "#cfe3d8", "left", 400);
  // message, wrapped to two lines max
  c.font = "400 19px Georgia, serif"; c.fillStyle = "#fff7e6"; c.textAlign = "left"; c.textBaseline = "middle";
  const words = state.message.split(" "); const lines = ["", ""];
  for (const w of words) {
    if (c.measureText(lines[0] + " " + w).width < 560 || !lines[0]) lines[0] = (lines[0] + " " + w).trim();
    else if (c.measureText(lines[1] + " " + w).width < 560) lines[1] = (lines[1] + " " + w).trim();
  }
  c.fillText(lines[0], 452, 690); if (lines[1]) c.fillText(lines[1], 452, 712 - 6);
  // timer + moves + hint button
  const mm = String(Math.floor(seconds / 60)).padStart(2, "0"), ss = String(seconds % 60).padStart(2, "0");
  text(c, `⏱ ${mm}:${ss}   ·   ${state.moves} moves`, 1136, 662, 17, "#ffe9b8");
  fill(c, "#7e2f45", 1064, 678, 144, 34, 17);
  c.strokeStyle = "#ffb84d"; c.lineWidth = 2; rr(c, 1064, 678, 144, 34, 17); c.stroke();
  text(c, "💡 HINT  (H)", 1136, 696, 17, "#fff7e6");
  if (state.escaped) {
    fill(c, "rgba(36,23,51,.9)", 390, 196, 500, 128, 18);
    c.strokeStyle = "#ffb84d"; c.lineWidth = 3; rr(c, 390, 196, 500, 128, 18); c.stroke();
    text(c, "YOU ESCAPED! 🐱🌅", 640, 238, 36, "#ffe9b8");
    text(c, `Out in ${mm}:${ss} with ${state.moves} moves. The cat takes the credit.`, 640, 278, 19, "#fff7e6", "center", 400);
    text(c, "Press R to play again", 640, 304, 16, "#cfe3d8", "center", 400);
  }
}

export function drawOverlay(c, state) {
  if (!state.overlay) return;
  fill(c, "rgba(16,10,28,.55)", 0, 0, W, 640);
  const panel = (w, h, title) => {
    const x = (W - w) / 2, y = (640 - h) / 2;
    shadow(c, x, y, w, h, 18);
    fill(c, "#33234a", x, y, w, h, 18);
    c.strokeStyle = "#d9a441"; c.lineWidth = 3; rr(c, x, y, w, h, 18); c.stroke();
    text(c, title, W / 2, y + 36, 26, "#ffe9b8");
    text(c, "✕  close (Esc)", x + w - 74, y + 36, 15, "#cfe3d8");
    return { x, y };
  };
  if (state.overlay === "dial") {
    const { y } = panel(520, 320, "DESK DRAWER — DIAL LOCK");
    text(c, "Three dials. The room already knows the number.", W / 2, y + 76, 18, "#fff7e6", "center", 400);
    for (let i = 0; i < 3; i++) {
      const dx = W / 2 - 120 + i * 120;
      text(c, "▲", dx, y + 122, 26, "#ffb84d");
      circle(c, "#241733", dx, y + 178, 46); circle(c, "#d9a441", dx, y + 178, 40);
      text(c, String(state.dial[i]), dx, y + 180, 46, INK);
      text(c, "▼", dx, y + 236, 26, "#ffb84d");
    }
    text(c, "Click ▲▼ or press 1-9 keys after selecting… simpler: click the arrows.", W / 2, y + 282, 15, "#cfe3d8", "center", 400);
  } else if (state.overlay === "keypad") {
    const { y } = panel(420, 470, "DOOR KEYPAD");
    fill(c, "#ffe9b8", W / 2 - 110, y + 66, 220, 46, 9);
    text(c, state.keypadEntry.padEnd(4, "·").split("").join(" "), W / 2, y + 90, 34, INK);
    const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "⌫"];
    keys.forEach((k, i) => {
      const kx = W / 2 - 110 + (i % 3) * 80, ky = y + 132 + Math.floor(i / 3) * 72;
      fill(c, k === "C" || k === "⌫" ? "#7e2f45" : "#57456e", kx, ky, 62, 56, 12);
      c.strokeStyle = "#8a76ad"; c.lineWidth = 2; rr(c, kx, ky, 62, 56, 12); c.stroke();
      text(c, k, kx + 31, ky + 29, 26, "#fff7e6");
    });
    text(c, "Four digits. The shelf remembers them.", W / 2, y + 438, 16, "#cfe3d8", "center", 400);
  } else if (state.overlay === "note") {
    const { y } = panel(560, 340, "THE CLOCKMAKER'S NOTE");
    c.save(); c.translate(W / 2, y + 196); c.rotate(-0.02);
    fill(c, "#fdf3d8", -220, -104, 440, 208, 6);
    text(c, "“If the fuse ever blows, count my shelf", 0, -62, 21, INK, "center", 400);
    text(c, "the way I shelved it:", 0, -30, 21, INK, "center", 400);
    text(c, "GOLD, then TEAL, then ROSE, then VIOLET.", 0, 8, 22, "#7e2f45");
    text(c, "The door only opens for someone", 0, 48, 21, INK, "center", 400);
    text(c, "who has actually looked at the room.”", 0, 78, 21, INK, "center", 400);
    c.restore();
  } else if (state.overlay === "books") {
    const { y } = panel(760, 380, "THE BOOKSHELF, UP CLOSE");
    text(c, "Count the coloured spines. The note gives the order.", W / 2, y + 76, 18, "#fff7e6", "center", 400);
    drawBooks(c, W / 2 - 262, y + 240, BOOKS);
    fill(c, "#6e4525", W / 2 - 280, y + 240, 560, 12, 4);
    const legend = [["#d9a441", "gold"], ["#2e8b8b", "teal"], ["#c65d7b", "rose"], ["#7a4a8c", "violet"]];
    legend.forEach(([color, name], i) => {
      const lx = W / 2 - 240 + i * 130;
      fill(c, color, lx, y + 286, 26, 26, 5);
      text(c, name, lx + 62, y + 300, 19, "#fff7e6", "left", 400);
    });
  }
}
