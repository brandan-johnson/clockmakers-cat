// The puzzle chain of The Clockmaker's Cat: three locks that answer each other.
// 1. The stopped clock (7:25, hidden in plain sight) opens the desk drawer's dial lock -> brass key.
// 2. The brass key opens the cabinet -> a fuse and a note about the bookshelf's colours.
// 3. The fuse powers the door keypad; counting gold, teal, rose and violet book spines
//    (3, 1, 4, 2) gives the final code. Understanding beats brute force: three wrong
//    keypad tries lock it for ten seconds.

export const DIAL_CODE = [7, 2, 5];
export const KEYPAD_CODE = "3142";
export const BOOK_COUNTS = { gold: 3, teal: 1, rose: 4, violet: 2 };

export function createState() {
  return {
    startedAt: Date.now(),
    moves: 0,
    dial: [0, 0, 0],
    drawerOpen: false,
    cabinetOpen: false,
    fuseInstalled: false,
    keypadEntry: "",
    keypadFails: 0,
    keypadLockedUntil: 0,
    escaped: false,
    inventory: [], // 'brass-key' | 'fuse' | 'note'
    selected: null,
    overlay: null, // 'dial' | 'keypad' | 'note' | 'books'
    message: "Locked in the clockmaker's study. The orange cat watches the door. Find a way out before dawn.",
    hintLevel: 0,
    lastProgressAt: Date.now(),
  };
}

function progress(state, message) {
  state.message = message;
  state.lastProgressAt = Date.now();
  state.hintLevel = 0;
  return state;
}

export function turnDial(state, index, delta) {
  if (state.drawerOpen) return state;
  state.moves++;
  state.dial[index] = (state.dial[index] + delta + 10) % 10;
  if (state.dial.every((d, i) => d === DIAL_CODE[i])) {
    state.drawerOpen = true;
    state.inventory.push("brass-key");
    state.overlay = null;
    return progress(state, "Click. The drawer slides open — a brass key, still warm from the lamp. Taken.");
  }
  state.message = `The dials read ${state.dial.join("-")}. Something in this room already knows the number.`;
  return state;
}

export function tryCabinet(state) {
  state.moves++;
  if (state.cabinetOpen) {
    state.message = "The cabinet is empty now, except for the smell of cedar and machine oil.";
    return state;
  }
  if (!state.inventory.includes("brass-key")) {
    state.message = "A stout cabinet with a brass keyhole. It will not budge without its key.";
    return state;
  }
  if (state.selected !== "brass-key") {
    state.message = "The keyhole is brass, like your key. Select the brass key, then use it here.";
    return state;
  }
  state.cabinetOpen = true;
  state.selected = null;
  state.inventory = state.inventory.filter((i) => i !== "brass-key");
  state.inventory.push("fuse", "note");
  return progress(state, "The cabinet opens: a glass fuse and a folded note. Both taken. Read the note.");
}

export function tryFuseBox(state) {
  state.moves++;
  if (state.fuseInstalled) {
    state.message = "The fuse hums. The door keypad glows, waiting for four digits.";
    state.overlay = "keypad";
    return state;
  }
  if (!state.inventory.includes("fuse")) {
    state.message = "The fuse box beside the door is empty — that is why the keypad is dark.";
    return state;
  }
  if (state.selected !== "fuse") {
    state.message = "An empty fuse slot, exactly fuse-shaped. Select the fuse, then fit it here.";
    return state;
  }
  state.fuseInstalled = true;
  state.selected = null;
  state.inventory = state.inventory.filter((i) => i !== "fuse");
  state.overlay = "keypad";
  return progress(state, "The fuse clicks home. Lights wake along the door frame and the keypad glows amber.");
}

export function pressKeypad(state, digit, now = Date.now()) {
  if (!state.fuseInstalled || state.escaped) return state;
  if (now < state.keypadLockedUntil) {
    state.message = "The keypad is sulking after three wrong codes. Wait for it to forgive you.";
    return state;
  }
  state.moves++;
  if (digit === "C") { state.keypadEntry = ""; return state; }
  if (state.keypadEntry.length >= 4) return state;
  state.keypadEntry += digit;
  if (state.keypadEntry.length < 4) return state;
  if (state.keypadEntry === KEYPAD_CODE) {
    state.escaped = true;
    state.overlay = null;
    return progress(state, "Four soft chimes. Bolts roll back, dawn pours in, and the cat leaves first — obviously.");
  }
  state.keypadFails++;
  state.keypadEntry = "";
  if (state.keypadFails % 3 === 0) {
    state.keypadLockedUntil = now + 10000;
    state.message = "Wrong again. The keypad locks for ten seconds. The note and the shelf know the code.";
  } else {
    state.message = "A flat buzz. Wrong code. Count what the note told you to count.";
  }
  return state;
}

export function hint(state, now = Date.now()) {
  const stalled = now - state.lastProgressAt > 45000;
  state.hintLevel++;
  if (!state.drawerOpen) {
    state.message = stalled || state.hintLevel > 1
      ? "Hint: the clock stopped at 7:25. Try 7-2-5 on the desk drawer's dial lock."
      : "Hint: one thing in this room is frozen at a very specific moment. Look at the clock.";
  } else if (!state.cabinetOpen) {
    state.message = "Hint: select the brass key in your inventory, then click the cabinet.";
  } else if (!state.fuseInstalled) {
    state.message = "Hint: select the fuse, then click the fuse box beside the door. And read the note.";
  } else if (!state.escaped) {
    state.message = state.hintLevel > 1
      ? "Hint: gold 3, teal 1, rose 4, violet 2 — the code is 3142."
      : "Hint: the note says count the shelf's gold, teal, rose and violet spines, in that order.";
  }
  return state;
}

export function elapsedSeconds(state, now = Date.now()) {
  return Math.max(0, Math.floor((now - state.startedAt) / 1000));
}
