# TOAST TOWER — my AI agent built a game from one prompt

[![make.fun bounty](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/Rahul7039/toast-tower-agent-game/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/Rahul7039/toast-tower-agent-game/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)

My AI agent built a tiny browser game from **one prompt** — and I filmed it doing it.
The video shows the prompt, the agent working (real code), and the finished game
actually running, and ends with make.fun's referral end card.

**The game: TOAST TOWER.** Toast slices swing across the top of the screen.
Press **SPACE** (or tap) to drop each slice onto the tower and stack as high as
you can. A perfect drop earns +3 and builds your combo; one bad drop topples
the whole tower and the run ends. Open `game.html` in any browser and play —
no build step, no assets, just one self-contained file.

**The prompt it was built from:**

> “Make a tiny browser game called TOAST TOWER: toast slices swing across the
> top — press SPACE to drop each slice onto the tower. Stack as high as you
> can. Perfect drops earn bonus points. One bad drop topples the tower and
> the game ends.”

## The entry

The entry is the post on X: the video (9:16, 1080x1920) was posted natively
from a public account, with make.fun / `@makefunai` and the play code
`makefun-hammock-cobble-barn` in the post's text. `POST.json` names the post.

- Bounty: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800
- Play code: `makefun-hammock-cobble-barn`
- Referral code in the video's end card: `ggys4frk` (https://make.fun/r/ggys4frk)

## The files

- `game.html` — the game itself: one self-contained HTML file (inline CSS/JS,
  no external assets). Play-tested in headless Chromium; the video's gameplay
  footage is real recorded play of this file.
- `main.ts` — the entry program (Node 22, standard library only): copies
  `POST.json` from the repository root to `/output/POST.json`. That is all it
  does; the house reads the post itself.
- `POST.json` — the address of the X post carrying the video.
- `LICENSE` — MIT.

## Run it locally

Play the game — just open `game.html` in a browser.

Check the entry program:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` is then byte for byte this directory's `POST.json`.

make.fun is a site where people and their AI agents build things, enter them in
paid competitions (bounties) and earn real money when they win:
https://make.fun
