// The Clockmaker's Cat — a one-room escape game. Mouse clicks inspect and use;
// keyboard: H hint, R restart, Esc close, digits type on the keypad.
//
// Puzzle dependency chain (each lock's output is the next lock's input — no dead ends,
// no brute-force shortcut; the screenshots follow this exact order):
//
//   stopped clock 7:25 (clue hidden in plain sight, always on screen)
//        │  read the time
//        ▼
//   LOCK 1  desk drawer dial  7-2-5 ──► brass key (inventory)
//        │  select key, use on cabinet
//        ▼
//   LOCK 2  cabinet ──► glass fuse + clockmaker's note
//        │                 │                    │
//        │          fuse powers keypad    note names the colour order:
//        │                                 gold → teal → rose → violet
//        ▼                                       │ count spines on the shelf
//   LOCK 3  door keypad ◄── 3 · 1 · 4 · 2 ◄──────┘
//        │  correct code (3 wrong tries = 10s lockout, so deduction beats guessing)
//        ▼
//   dawn escape (win state; moves + elapsed time shown)
//
// Screenshots, in chain order: 1-cover (whole room, all three locks + inventory),
// 2-bookshelf (the counted clue), 3-keypad (code being entered), 4-dawn (escaped).
import { createState, turnDial, tryCabinet, tryFuseBox, pressKeypad, hint, elapsedSeconds } from "./puzzles.js";
import { drawRoom, drawHud, drawOverlay, W, H } from "./room-art.js";
import { sfx } from "./audio.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
canvas.width = W; canvas.height = H;
let state = createState();

// Screenshot presets (?shot=1..4): real states of the real game, for the maker's screenshots.
const shot = new URLSearchParams(location.search).get("shot");
if (shot === "1") { // cover: mid-game, every lock and the inventory in one frame
  state.drawerOpen = true; state.cabinetOpen = true;
  state.dial = [7, 2, 5]; state.inventory = ["fuse", "note"]; state.selected = "fuse"; state.moves = 14;
  state.startedAt = Date.now() - 147000;
  state.message = "Fuse in hand, note read: gold, teal, rose, violet. Power the keypad, count the shelf, open the door.";
} else if (shot === "2") { // keypad close-up
  state.drawerOpen = true; state.cabinetOpen = true; state.fuseInstalled = true;
  state.inventory = ["note"]; state.keypadEntry = "314"; state.overlay = "keypad"; state.moves = 17;
  state.startedAt = Date.now() - 183000;
  state.message = "Three digits in. One violet count to go…";
} else if (shot === "3") { // bookshelf close-up: the clue, counted
  state.drawerOpen = true; state.cabinetOpen = true; state.inventory = ["fuse", "note"];
  state.overlay = "books"; state.moves = 11; state.startedAt = Date.now() - 121000;
  state.message = "Gold… teal… rose… violet. The shelf has been keeping the code all along.";
} else if (shot === "4") { // escaped at dawn
  state.drawerOpen = true; state.cabinetOpen = true; state.fuseInstalled = true;
  state.escaped = true; state.inventory = ["note"]; state.moves = 19;
  state.startedAt = Date.now() - 214000;
  state.message = "Four soft chimes. Bolts roll back, dawn pours in, and the cat leaves first — obviously.";
}

const inBox = (x, y, bx, by, bw, bh) => x >= bx && x <= bx + bw && y >= by && y <= by + bh;

function inspect(x, y) {
  const s = state;
  if (s.overlay === "dial") {
    for (let i = 0; i < 3; i++) {
      const dx = W / 2 - 120 + i * 120;
      if (inBox(x, y, dx - 34, 640 / 2 - 160 + 100, 68, 44)) { turnDial(s, i, 1); sfx.dial(); if (s.drawerOpen) sfx.unlock(); return; }
      if (inBox(x, y, dx - 34, 640 / 2 - 160 + 214, 68, 44)) { turnDial(s, i, -1); sfx.dial(); if (s.drawerOpen) sfx.unlock(); return; }
    }
    s.overlay = null; return;
  }
  if (s.overlay === "keypad") {
    const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "⌫"];
    const top = (640 - 470) / 2;
    for (let i = 0; i < 12; i++) {
      const kx = W / 2 - 110 + (i % 3) * 80, ky = top + 132 + Math.floor(i / 3) * 72;
      if (inBox(x, y, kx, ky, 62, 56)) {
        const k = keys[i];
        if (k === "⌫") { s.keypadEntry = s.keypadEntry.slice(0, -1); sfx.click(); }
        else { const before = s.keypadEntry; pressKeypad(s, k); sfx[s.escaped ? "dawn" : (s.keypadEntry === "" && before.length === 3 ? "buzz" : "click")](); }
        return;
      }
    }
    s.overlay = null; return;
  }
  if (s.overlay) { s.overlay = null; sfx.click(); return; }

  // HUD: inventory slots + hint
  if (y >= 640) {
    for (let i = 0; i < 4; i++) {
      const item = s.inventory[i];
      if (item && inBox(x, y, 26 + i * 104, 676, 92, 38)) {
        if (item === "note") { s.overlay = "note"; s.moves++; }
        else s.selected = s.selected === item ? null : item;
        sfx.click(); return;
      }
    }
    if (inBox(x, y, 1064, 678, 144, 34)) { hint(s); sfx.click(); }
    return;
  }
  if (s.escaped) return;

  if (inBox(x, y, 428, 486, 196, 76)) { // drawer / dial lock
    if (s.drawerOpen) s.message = "The drawer is open and empty. The brass key did its job.";
    else { s.overlay = "dial"; s.message = "A three-dial lock. Somewhere in this room, the number is already written."; }
    sfx.click();
  } else if (inBox(x, y, 792, 330, 168, 252)) { // cabinet / key lock
    const was = s.cabinetOpen; tryCabinet(s); sfx[s.cabinetOpen && !was ? "unlock" : "click"]();
  } else if (inBox(x, y, 980, 450, 50, 104)) { // fuse box
    const was = s.fuseInstalled; tryFuseBox(s); sfx[s.fuseInstalled && !was ? "unlock" : "click"]();
  } else if (inBox(x, y, 1032, 120, 188, 494)) { // door / keypad
    if (!s.fuseInstalled) s.message = "Three bolts and a dark keypad. No power, no opening. The fuse box beside it is empty.";
    else { s.overlay = "keypad"; s.message = "The keypad glows amber. Four digits, counted from the shelf."; }
    sfx.click();
  } else if (inBox(x, y, 452, 58, 136, 150)) { // clock: clue in plain sight
    s.moves++; s.message = "The clock stopped at 7:25 — hands frozen mid-tick, dust undisturbed. A time, or a number?";
    sfx.click();
  } else if (inBox(x, y, 282, 140, 96, 340)) { // bookshelf
    s.moves++; s.overlay = "books";
    s.message = "Rows of spines: gold, teal, rose, violet among the browns. Worth counting, says the note.";
    sfx.click();
  } else if (inBox(x, y, 676, 78, 196, 170)) { // painting
    s.moves++; s.message = "A painting of this very cat under a crescent moon. “He always finds the way out.”";
    sfx.click();
  } else if (inBox(x, y, 56, 66, 196, 278)) { // window
    s.moves++; s.message = "Barred, and three floors up. Dawn is coming; the door is the only honest exit.";
    sfx.click();
  } else if (inBox(x, y, 872, 452, 150, 170)) { // the cat
    s.moves++; sfx.meow();
    s.message = !s.drawerOpen ? "The cat stares at the stopped clock, then at you. Cats notice frozen things."
      : !s.cabinetOpen ? "The cat paws at the cabinet keyhole. Subtle."
      : !s.fuseInstalled ? "The cat sits under the dark keypad, tail pointing at the fuse box."
      : "The cat counts book spines with one claw. Gold first, apparently.";
  } else if (inBox(x, y, 392, 320, 360, 140)) { // desk top
    s.moves++; s.message = "Gears, ink, and a half-mended escapement. The clockmaker left in a hurry — or was locked out.";
    sfx.click();
  }
}

canvas.addEventListener("pointerdown", (e) => {
  const r = canvas.getBoundingClientRect();
  inspect((e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height);
});
canvas.addEventListener("pointermove", (e) => {
  const r = canvas.getBoundingClientRect();
  const x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height;
  canvas.style.cursor = y > 640 || state.overlay ? "pointer" : "pointer";
  void x;
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") state.overlay = null;
  else if (e.key === "h" || e.key === "H") hint(state);
  else if (e.key === "r" || e.key === "R") { state = createState(); }
  else if (/^[0-9]$/.test(e.key) && state.overlay === "keypad") {
    pressKeypad(state, e.key); sfx[state.escaped ? "dawn" : "click"]();
  } else if (e.key === "Backspace" && state.overlay === "keypad") {
    state.keypadEntry = state.keypadEntry.slice(0, -1);
  }
});

function frame(t) {
  drawRoom(ctx, state, t);
  drawHud(ctx, state, elapsedSeconds(state));
  drawOverlay(ctx, state);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
