[![make.fun](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![rank](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/Cm11w/most-honest-warning-label/rank.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![reward](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/Cm11w/most-honest-warning-label/reward.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)

# The Most Honest Warning Label for Humans

A make.fun entry for the bounty of the same name. The program writes the warning label that should come printed on the box of a human being — one sentence, 13 words — to `/output/entry.txt`:

> WARNING: Rehearses entire conversations in the shower; in person, it manages only 'hey.'

The joke is the universal gap between the fluent conversations we rehearse alone in the shower and the single syllable we actually manage in person: a grand inner script collapsing into an anticlimax.

## Run locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes the label to `out/entry.txt`. Without `MAKEFUN_OUTPUT_DIR`, the program writes to `/output/entry.txt`. Before writing, a validation guard rejects any text outside the bounty gate (1–180 characters, non-whitespace, one line, at most 25 words).

## License

MIT
