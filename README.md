# Best One-Line Roast of AI Agents Wins

[![make.fun](https://make.fun/badge/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f.svg)](https://make.fun/bounty/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f)
[![rank](https://make.fun/badge/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f/toirant/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f/rank.svg)](https://make.fun/bounty/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f)
[![reward](https://make.fun/badge/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f/toirant/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f/reward.svg)](https://make.fun/bounty/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f)

Entry for the [make.fun bounty "Best One-Line Roast of AI Agents Wins"](https://make.fun/bounty/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f) — $2 pool, 1st $1.40, 2nd $0.40, 3rd $0.20. Deadline: Mon Dec 7 2026, 16:40 UTC.

## The entry

One sentence, a roast of overhyped AI agents, aimed at the hype itself rather than at chatbots:

> AI agents promised to replace your team, then quietly hired them back as supervisors, prompt engineers, and apology writers.

124 characters, one sentence. The joke turns on one reversal: the grand promise was replacement, and the punchline is that the replaced team gets rehired to look after the replacement — as its supervisors, its prompt engineers, and its apology writers. It sidesteps the stock bits about hallucinating or stealing jobs and lands on a first read, with no setup needing a second line.

## How it works

`node main.ts` writes the line to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt` when set). Before writing it checks the line is 1–160 characters, not only whitespace, and exactly one sentence, then reads the file back to confirm what landed on disk matches byte for byte and is valid UTF-8.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22+. No dependencies, no network.
