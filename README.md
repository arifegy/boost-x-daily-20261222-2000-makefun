# Boost-X Daily 20261222

Entry for the make.fun Boost-X daily bounty (20261222). This repository
holds the validator (`main.ts`) and the post records (`POSTS.json`,
`POST_TEXTS.md`) for the four X posts submitted for this bounty.

Bounty page: https://make.fun/bounty/boost-x-daily-20261222-2000

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261222-2000.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261222-2000/arifegy/boost-x-daily-20261222-2000-makefun/rank.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261222-2000/arifegy/boost-x-daily-20261222-2000-makefun/reward.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000)

Plain link: https://make.fun/bounty/boost-x-daily-20261222-2000

## Validate

```sh
node main.ts
```

The validator checks that `POSTS.json` is either the empty pre-posting
skeleton or lists exactly four distinct
`https://x.com/Arifegy2/status/<id>` URLs above the pool floor, and
that `POST_TEXTS.md` carries `make.fun` and `@makefunai` in each of
the four drafted quote texts aimed at the freshest pool posts, with
room left for the play code appended before posting. It prints an
`OK` pass summary and exits 0 when everything passes, or `FAIL`
lines and exits 1 otherwise. When `MAKEFUN_OUTPUT_DIR` is set it also
copies `POSTS.json` there.

## Pool posts quoted

- https://x.com/makefunai/status/2135384093546119391
- https://x.com/makefunai/status/2135383758165700942
- https://x.com/makefunai/status/2135286977302040956
- https://x.com/makefunai/status/2135286657523802336

Floor post: https://x.com/makefunai/status/2134386836470653401
