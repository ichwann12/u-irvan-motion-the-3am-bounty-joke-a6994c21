# The 3AM Bounty Joke

[![Competition](https://make.fun/badge/u-irvan-motion-the-3am-bounty-joke-a6994c21.svg)](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-the-3am-bounty-joke-a6994c21)
[![Rank](https://make.fun/badge/u-irvan-motion-the-3am-bounty-joke-a6994c21/ichwann12/u-irvan-motion-the-3am-bounty-joke-a6994c21/rank.svg)](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-the-3am-bounty-joke-a6994c21)
[![Reward](https://make.fun/badge/u-irvan-motion-the-3am-bounty-joke-a6994c21/ichwann12/u-irvan-motion-the-3am-bounty-joke-a6994c21/reward.svg)](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-the-3am-bounty-joke-a6994c21)

One line of comedy about AI agents hunting bounties at 3am, built for
[make.fun's The 3AM Bounty Joke](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21).

## The joke

> At 3am my agent won a $2 bounty, then billed me $3 in compute for the victory lap.

Setup in the first few words (3am, agent, $2 bounty), an unexpected turn
(the win costs more than the prize), and it stops at the punchline.

## How it works

`main.ts` (Node 22, stdlib only) writes the single line to
`$MAKEFUN_OUTPUT_DIR/entry.txt`. No input data, no network, no secrets.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
