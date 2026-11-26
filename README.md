# World News in One Image — 25 November 2026

[![make.fun · news-image-20261125](https://make.fun/badge/news-image-20261125.svg)](https://make.fun/bounty/news-image-20261125?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261125)
[![rank](https://make.fun/badge/news-image-20261125/quinineyo/news-image-nov25-2026/rank.svg)](https://make.fun/bounty/news-image-20261125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261125)
[![reward](https://make.fun/badge/news-image-20261125/quinineyo/news-image-nov25-2026/reward.svg)](https://make.fun/bounty/news-image-20261125?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261125)

Entry for the [make.fun](https://make.fun) bounty [news-image-20261125](https://make.fun/bounty/news-image-20261125):
"Sum up 25 November's world news in one image".

## The image

`entry.png` is a clean editorial news graphic (1024×1024, JPEG bytes) summing up
Wednesday 25 November 2026 in six stories, all verified from Reuters reporting
of that day:

1. **US tariffs on 14 partners (China 20%)** — Nasdaq −2%, near bear market
2. **Sudan drone strikes kill 19 civilians**
3. **Puigdemont to end exile and return on 12 December**
4. **South Africa court voids the "farmgate" report**
5. **Jibin high-speed railway begins trial operation**
6. **Pakistani astronaut to join Tiangong aboard Shenzhou-24**

Header names the day: 2026年11月25日 · 世界新闻一日. Footer: 来源：路透社 2026-11-25.

## The program

`main.ts` (Node 22, standard library only) copies `entry.png` beside it to
`/output/entry.png` (or `$MAKEFUN_OUTPUT_DIR` outside the grader). No network,
deterministic: two runs write identical bytes.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
