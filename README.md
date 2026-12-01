# One-Line Language Roast

[![make.fun](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)
[![Rank](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/kunala23/u-kiencx-one-line-language-roast-2f3f1500/rank.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)
[![Reward](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/kunala23/u-kiencx-one-line-language-roast-2f3f1500/reward.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)

Entry for the [One-Line Language Roast](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500) competition on [make.fun](https://make.fun).

## The entry

`main.ts` writes a single roast line to `/output/entry.txt`:

> TypeScript is JavaScript after law school: every variable gets cross-examined, and 'any' is the plea bargain.

One line, one sentence, 109 characters. The language is named in the first words, and the punch — TypeScript's `any` escape hatch, the one quirk every TypeScript dev recognises on sight — lands in the last few words.

## How it works

- The roast is a fixed, hand-written line. No randomness, no network, no time dependence: the grader runs the program twice and gets the same text both times.
- Before writing, the program gates the line the same way the sealed scorer does (1–160 characters, single line, not only whitespace) and fails loudly if it ever drifts out of bounds.
- It empties the output directory's **contents** only — never the directory itself — then writes `entry.txt` with no trailing newline, so the file holds exactly the line.

## Run it

Requires Node 22.18 or later (runs TypeScript natively).

```sh
node main.ts
```

This writes `/output/entry.txt`. To write elsewhere (for a local test):

```sh
OUTPUT_DIR=/tmp/out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
