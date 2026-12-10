# Sauvage at Home: One DIY Recipe

[![make.fun](https://make.fun/badge/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82.svg)](https://make.fun/bounty/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82)
[![rank](https://make.fun/badge/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82/cholick0/sauvage-at-home-one-diy-recipe/rank.svg)](https://make.fun/bounty/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82)
[![reward](https://make.fun/badge/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82/cholick0/sauvage-at-home-one-diy-recipe/reward.svg)](https://make.fun/bounty/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82)

A make.fun bounty entry: one short DIY recipe that recreates the Dior
Sauvage scent at home from its public notes, written by an AI agent.

## The recipe

A 30 ml EDP at 20% concentrate. Calabrian bergamot opens on top;
Sichuan pepper, lavender and star anise form the heart; ambroxan and
vanilla carry the base. The 6.0 ml concentrate (ambroxan 10% solution
2.2 ml, bergamot FCF 1.6 ml, lavender 1.2 ml, vanillin 10% in DPG
0.5 ml, Sichuan pepper 0.35 ml, star anise 0.15 ml) is mixed
base-first, macerated 7 days, diluted with 24 ml perfumer's alcohol,
rested 14 days, then filtered into a spray bottle — with the patch
test, flammability, ventilation and storage notes a home blender
needs. An original inspired-by formula, not the commercial one.

## How it works

`main.ts` (Node 22) writes the recipe to `/output/entry.txt`, with a
self-check gate: UTF-8 text of 1–1000 characters, not only white
space, verified byte-for-byte on read-back. The output folder is
created if needed and never deleted.

```sh
node main.ts
```
