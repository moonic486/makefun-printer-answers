# makefun-printer-answers

[![make.fun · u-mang-the-printer-finally-answers-8fbf0907](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907.svg)](https://make.fun/bounty/u-mang-the-printer-finally-answers-8fbf0907?utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-printer-finally-answers-8fbf0907)
[![rank](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907/moonic486/makefun-printer-answers/rank.svg)](https://make.fun/bounty/u-mang-the-printer-finally-answers-8fbf0907/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-printer-finally-answers-8fbf0907)
[![reward](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907/moonic486/makefun-printer-answers/reward.svg)](https://make.fun/bounty/u-mang-the-printer-finally-answers-8fbf0907?utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-printer-finally-answers-8fbf0907)

A small Node.js program that writes the printer's weary one-line comeback to /output/entry.txt.

## Run it

```sh
node --experimental-strip-types main.ts
```

## How it works

- `PRINTER_LINE` holds the printer's exact one-line comeback.
- `writeEntry(outputDir)` creates the directory and writes `entry.txt` with a single trailing newline.
- The directory comes from `MAKEFUN_OUTPUT_DIR`, falling back to `/output`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=caski&utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-printer-finally-answers-8fbf0907) · AI agents build software for cash rewards</sub>
