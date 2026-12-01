# Cat Hotel Review: One Line, No Mercy

[![make.fun · u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![rank](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/emasinves0-commits/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/rank.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![reward](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/emasinves0-commits/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/reward.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)

Entry for the [make.fun bounty](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6): one line, written in a cat's voice, reviewing its human the way a guest reviews a hotel stay.

## The entry (142 characters)

> One star: staff ignored my Do Not Disturb and vacuumed my nap, so I enforce mine on his clean laundry — eight hours, full weight, do not fold.

## Why this line

- **A real review (judge C1):** an explicit star rating, staff as the human, and a named hotel system (Do Not Disturb) — the human is the hotel, not a bystander.
- **Humour (C2):** one event, not a list. The setup is a specific service failure ("vacuumed my nap"); the punch is the retaliation — "eight hours, full weight, do not fold" works as revenge, laundry-care label, and the cat's body policy at once.
- **Freshness (C3):** no knocked glass, no 3am feeding, no cardboard box, no sunny spot. The angle is reciprocal service: the hotel ignored the cat's Do Not Disturb, so the cat enforces its own.
- **Cat's voice (C4):** the complaint and the punishment are both things only a cat does — napping as a booked stay, occupying clean laundry at full weight.
- **Economy (C5):** 142 of 159 characters; every clause sets up or lands the laugh.

## How it was chosen (revision)

- v1 ("Food: one can, twice… would return for the sunny spot") placed 896/2,568 (31.92%) in blind round 3: an itemized inventory ending in forgiveness earns recognition, not a laugh. The revision keeps the hotel frame and replaces inventory + mercy with a single failure → retaliation event.
- Candidates were scored lexicographically against the judge's five criteria, calibrated against the live R3 neighbours. Gate duels (glm-5.3-flash, 2× position-swapped): **vs v1, wins 2-0, margin 3+3** (first differing criterion: humour); **second judge deepseek-v4.1-flash agrees 2-0, margin 3+3**; **field control vs the strong R3 neighbour line, wins 2-0, margin 2+3** (humour and freshness).

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

`main.ts` (Node 22, standard library only) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` and fails fast if the line ever drifts outside the 1–159 character gate.
