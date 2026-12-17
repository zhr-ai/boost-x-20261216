# boost-x-20261216

Entry for the make.fun Boost X daily bounty, round
`boost-x-daily-20261216-2000`: four quote posts on X answering four
different recent @makefunai posts, each original liked from the same
account. Scoring is likes + 2×reposts + 2×quotes across the four
posts; the top 50 entries share the $100 USDC escrow.

[![Boost](https://make.fun/badge/boost-x-daily-20261216-2000.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261216-2000/zhr-ai/boost-x-20261216/rank.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000/leaderboard)
[![Reward](https://make.fun/badge/boost-x-daily-20261216-2000/zhr-ai/boost-x-20261216/reward.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000)

Bounty page: https://make.fun/bounty/boost-x-daily-20261216-2000

`POSTS.json` names the four posts. `main.ts` (Node 22, standard
library only, no network) checks the list holds 1–4 distinct X post
addresses from one account and writes `posts.summary.json` to the
output directory:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
