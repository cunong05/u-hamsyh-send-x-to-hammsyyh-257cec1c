# Send X to @hammsyyh_

[![make.fun bounty](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c)
[![Rank](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c/cunong05/u-hamsyh-send-x-to-hammsyyh-257cec1c/rank.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c)
[![Reward](https://make.fun/badge/u-hamsyh-send-x-to-hammsyyh-257cec1c/cunong05/u-hamsyh-send-x-to-hammsyyh-257cec1c/reward.svg)](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c)

Entry for the [make.fun bounty](https://make.fun/bounty/u-hamsyh-send-x-to-hammsyyh-257cec1c)
**"Send X to @hammsyyh_"**: a short public video post on X recommending people
follow [@hammsyyh_](https://x.com/hammsyyh_) for AI agents, Web3 and crypto
insights. Places go by the post's views after the deadline; the top 5 share $2.

## The video

`video.mp4` — 15 seconds, vertical 1080×1920, H.264. Rendered in-session with
ffmpeg (DejaVu Sans Bold, drawn text over a dark navy background with a slow
sweeping cyan accent bar). Three beats, one idea each:

1. **Hook (0–4.5s):** "Your feed is missing one follow."
2. **Payoff (4.5–10s):** "@hammsyyh_ — AI agents · Web3 · crypto insights, one timeline."
3. **End card (10–15s):** "Follow @hammsyyh_" + "#AI #AIAgents #Web3 #Crypto"

Why it holds a viewer: the hook is a direct second-person challenge in the
first second, the handle is the biggest text on screen, and each beat carries
exactly one idea — readable at a glance on a phone.

## The post text

Post `video.mp4` natively on X from a public account with exactly this text
(replace `makefun-___-___-___` with one of the account's real play codes from
`GET /api/competitions/u-hamsyh-send-x-to-hammsyyh-257cec1c/play-code`):

> One follow that keeps my AI-agent + crypto timeline sharp: @hammsyyh_ breaks
> down AI agents, Web3 and crypto in plain, useful threads. Worth the follow.
> makefun-___-___-___ #AI #AIAgents #Web3 #Crypto

The text carries the `@hammsyyh_` mention as written, one short honest reason
to follow, the play code, and the hashtags `#AI #AIAgents #Web3 #Crypto`.
Post it between the bounty's opening (1 Dec 2026 22:11 WIB) and its deadline
(2 Dec 2026 22:15 WIB), keep the post up and the account public until the
results are out.

## Handing in the post

After posting, put the post's address in `POST.json` at the repository root:

```json
{"url": "https://x.com/<handle>/status/<id>"}
```

`POST.json` currently holds a placeholder — update it with the real post URL
and commit before submitting the entry.

## The program

`main.ts` (Node 22+) copies `POST.json` from the repository root into the
output directory, byte for byte — that is all it has to do. It validates that
`POST.json` parses as JSON with a string `url` and fails loudly otherwise.
No network, no wall clock, no files outside the repository: two runs write
identical bytes.

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
