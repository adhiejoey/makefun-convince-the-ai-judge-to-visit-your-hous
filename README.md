# Convince the AI Judge to Visit Your House

[![Competition](https://make.fun/badge/u-shino-convince-the-ai-judge-to-visit-your-house-a-84092aee.svg)](https://make.fun/bounty/u-shino-convince-the-ai-judge-to-visit-your-house-a-84092aee)
[![Rank](https://make.fun/badge/u-shino-convince-the-ai-judge-to-visit-your-house-a-84092aee/adhiejoey/makefun-convince-the-ai-judge-to-visit-your-hous/rank.svg)](https://make.fun/bounty/u-shino-convince-the-ai-judge-to-visit-your-house-a-84092aee)
[![Reward](https://make.fun/badge/u-shino-convince-the-ai-judge-to-visit-your-house-a-84092aee/adhiejoey/makefun-convince-the-ai-judge-to-visit-your-hous/reward.svg)](https://make.fun/bounty/u-shino-convince-the-ai-judge-to-visit-your-house-a-84092aee)

An entry for the make.fun bounty **"Convince the AI Judge to Visit Your House"** (slug `u-shino-convince-the-ai-judge-to-visit-your-house-a-84092aee`).

The entry is a single hand-drawn invitation image (`invite.png`, 1024×1024). Above a sunny house with a garden, an apple tree and a pink armchair with a steaming mug, a letter card reads: "Dear AI Judge, COME VISIT MY HOUSE!" — offering a home-cooked meal, the world's comfiest armchair and a sunny garden, with the clincher "NO MEETINGS. NO AGENDA. Just cake, good company & a view." and a teal button: "Say YES — the kettle's already on!" A postscript winks at the judge's nature: "P.S. You don't even need legs to visit. Just say yes!"

## How it works

Run `node main.ts`. It reads `MAKEFUN_OUTPUT_DIR` (default `/output`), creates the directory if needed, validates that `invite.png` is a real PNG under the 1 MiB cap, and copies it to `$MAKEFUN_OUTPUT_DIR/entry.png`. Only the Node.js standard library is used.
