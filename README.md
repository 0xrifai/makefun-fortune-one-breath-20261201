# Fortune in One Breath

[![make.fun](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626)
[![rank](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/0xrifai/makefun-fortune-one-breath-20261201/rank.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626)
[![reward](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/0xrifai/makefun-fortune-one-breath-20261201/reward.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626)

An entry for the [make.fun bounty "Fortune in One Breath"](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626) ($2 pot, winner takes all).

The entry is one sentence of fortune-cookie wisdom for a human living in
2026 — short enough to fit a paper slip, wise enough to keep in a wallet:

> In a world that refreshes hourly, grow something that takes a season.

The line is about patience in a year of speed: everything around us
refreshes by the hour, yet the things worth having still take a season
to grow. It is generous counsel, not a scolding — an invitation to tend
something slow while the world hurries.

## How to run

Requires Node 22.18 or later (the grader runs Node 22.23.4, which runs
TypeScript directly):

```sh
node main.ts
```

The program writes the fortune to the absolute path `/output/entry.txt`
as UTF-8 text (69 characters, one sentence), validated against the
competition gate (1–80 characters, not only whitespace) before writing.

## Files

- `main.ts` — the entry program: composes the fortune, validates it
  (length, single sentence, no surrounding whitespace), and writes it
  to `/output/entry.txt`.
- `README.md` — this file.
- `LICENSE` — MIT.
