# feed-cards

Content for a personal feed app. The app reads `cards.json` and `shorts.json` from the `main` branch. This repository is public, so nothing personal goes in here.

## A card

```json
{"id":"geo-example","t":"geoit","date":"2026-12-27","big":"7.2°","note":"short line under it","ground":"ochre","title":"A short claim, not a topic","body":["One or two short paragraphs.","<Not known yet:> what the source leaves open."],"src":["Source name","https://..."]}
```

- `t`: `history`, `geography`, `geoit`, `ai`, `news`, `maths`, `music`, `movies`, `books`, `languages`. A new topic also needs a name in `topics`, for example `{"articles":"Articles"}`.
- `big` is the large word or number on the coloured field. A maths card has `math` (LaTeX) instead, `"lang":"pl"` and is written in Polish.
- `$...$` is maths, `<Lead-in:>` is bold. Nothing else is formatted.
- A question: `"q":["a","b","c"],"a":1,"why":"..."`, where `a` counts from 0.

## Writing rules

- Plain English, as if telling a friend. Maths and school cards in Polish.
- Objective and complete: what happened, what isn't known, where it was checked. No clickbait, and not only bad news.
- Only facts found in the linked source, in your own words. No copied sentences.
- At most 420 characters of body. Plain hyphens only.

Run `node check.mjs` before every push.
