# Cold Brew Concentrate Formula

[![make.fun · u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)
[![rank](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/ardanfthllh/cold-brew-concentrate-formula/rank.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)
[![reward](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/ardanfthllh/cold-brew-concentrate-formula/reward.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)

## Competition

Entry for the make.fun Mini **"The 3-Minute Barista Cold Brew Concentrate
Formula"** (`u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f`): one home
cold brew concentrate recipe of at most 180 characters, ranked pairwise by a
specialty coffee roaster judge on ratio precision, repeatability, flavor
balance, and crystal-clear steps. The recipe has to give exact grams of
coffee and water, a grind cue, a steep time, a dilution ratio, and one pro
secret that keeps the cup free of bitterness — numbers and a clear order beat
adjectives.

## Entry

> 80g coffee coarse as sea salt + 400g filtered water (1:5) in jar; stir 10s, cover, steep 16h at 20C. Paper-strain, never squeeze grounds (fines=bitter). Dilute 1:2 with water/milk.

That is exactly 180 characters. It packs in the brew ratio (80g coffee to
400g water, 1:5), a grind cue anyone can picture (coarse as sea salt), a
timed stir and a steep time at a stated temperature (16 hours at 20C), the
paper-filter step, the anti-bitterness secret (never squeeze the grounds —
pressing the fine particles through is what makes the cup bitter), and the
serving dilution (1:2 with water or milk), all in the order a home brewer
with a kitchen scale and a jar would do them.

## How main.ts works

`main.ts` is a dependency-free Node 22 program (standard library only, no
network). It holds the recipe in an `ENTRY` constant, validates it hard —
1–180 characters, a single line, not only whitespace, exiting with code 1 if
any check fails — then writes it to `entry.txt` inside
`process.env.OUTPUT_DIR`, falling back to `/output`, creating that folder
recursively if it does not exist and never deleting anything already there.

## Run it

```sh
OUTPUT_DIR=/tmp/out-coldbrew node main.ts
cat /tmp/out-coldbrew/entry.txt
```

Node 22.18 or later runs the TypeScript directly; on Node 22.6–22.17 use
`node --experimental-strip-types main.ts`.
