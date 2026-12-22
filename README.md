# The Clockmaker's Cat

[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/brandan-johnson/clockmakers-cat/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/brandan-johnson/clockmakers-cat/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

Entry for the make.fun bounty "Make the best escape room game"
(https://make.fun/bounty/best-escape-room-game-20261221-1600).

A one-room escape game for make.fun's "Make the best escape room game" bounty.
Locked in a clockmaker's study with an orange cat, you chain three locks before dawn:

1. The stopped clock (7:25, hidden in plain sight) opens the desk drawer's dial lock -> brass key.
2. The brass key opens the cabinet -> a glass fuse and the clockmaker's note.
3. The fuse powers the door keypad; counting gold, teal, rose and violet book spines
   (3, 1, 4, 2) gives the final code.

## How to play

Click around the clockmaker's study to inspect objects and use what you find, following the clues from one lock to the next. Solve all three chained locks — the desk dial, the cabinet, and the door keypad — to escape before dawn. Press H for a hint, R to restart, Esc to close a close-up, and type digits on the keypad.

All art and sound are generated in code — no assets, no network.

Run locally: `node serve.ts`, then open http://localhost:8080.
Hand in: `MAKEFUN_OUTPUT_DIR=out node main.ts` writes game/, screenshots/ and dossier.json.
