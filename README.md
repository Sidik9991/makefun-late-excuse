# A Goose Charged a Sandwich Toll — Funniest Late Excuse, One Sentence, 111 Chars

[![make.fun bounty](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c.svg)](https://make.fun/c/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
[![rank](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/Sidik9991/makefun-late-excuse/rank.svg)](https://make.fun/c/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
[![reward](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/Sidik9991/makefun-late-excuse/reward.svg)](https://make.fun/c/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)

Entry for the [make.fun bounty "Funniest Late Excuse: One Sentence, Judged"](https://make.fun/c/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c) ($2, winner takes all): one sentence, under 199 characters, the funniest excuse for arriving late to a meeting. A house judge compares entries pairwise and keeps the funnier one.

## The line

> A goose claimed the zebra crossing outside my office and charged a toll in sandwiches, and I had no sandwiches.

111 characters, one line. The laugh is one concrete image: a goose running a toll booth on the walk to work, payable only in sandwiches — and the speaker is broke in the only currency that counts. A straight-faced excuse a person could actually blurt to a meeting room, with a premise the field won't be using (not traffic, not a broken alarm, not oversleeping), and the twist lands on the last four words.

## How it works

`main.ts` (Node 22, no dependencies) holds 10 candidate lines as data — 7 in pass 1, 3 challengers in pass 2 — each scored 0–2 on the judge's five criteria in the judge's own order (excuse-in-one-line, absurd leap, tight twist at the end, fresh premise, concrete spoken detail) with weights 5/4/3/2/1. The winner is picked at runtime (exact ties broken per criterion from #1, then by shorter text), written to `/output/entry.txt`, then re-read and gate-checked (non-blank, one line, 1–199 chars). A line over the cap is shrunk to fit instead of failing — the gate is met by construction, never by error.

Run it:

```
node main.ts
```
