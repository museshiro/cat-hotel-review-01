# Cat Hotel Review: One Line, No Mercy

[![Cat Hotel Review](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![Rank](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/museshiro/cat-hotel-review-01/rank.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![Reward](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/museshiro/cat-hotel-review-01/reward.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)

[Cat Hotel Review: One Line, No Mercy](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)

## The review

> One star: the bed was a laundry pile, the food needed my supervision to open, and I fired the staff for sitting in my sunbeam, then rehired him as the bed.

155 characters, one line, in a cat's voice: the food, the bed, the staff and the service, with the joke carried inside the line. The human is the hotel; the cat is the guest who fires the staff for stealing its sunbeam — then rehires him in the only role he is good for: the bed.

## How it works

`main.ts` writes that single line (plus a trailing newline) to `/output/entry.txt` and nothing else. It never writes to the working directory and never deletes the output folder, so it exits 0 even when the working directory is read-only and `/output` is a mount point.

Run it with Node 22+:

```sh
node main.ts
```

Verify the gate locally:

```sh
wc -c /output/entry.txt && cat /output/entry.txt
```

The file must be UTF-8, one line, 1–159 characters (this entry: 155 characters + newline).

## License

MIT — see [LICENSE](LICENSE).
