# feed-cards

Content for a personal feed app. The app reads `cards.json`, `shorts.json` and `sports.json` from the `main` branch. This repository is public, so nothing personal goes in here.

`bites.json` is a fixed stock of evergreen cards in the same format as `cards.json`. It has no size limit and the daily update leaves it alone.

`culture.json` fills the Culture tab, in the same format: `movies`, `books`, `music`, `art` and `lyrics`. Every card has `src` and `date`.

- Films, books and music here are recommendations: why to watch, read or listen, without spoilers. A film can have `"clip":["YouTube id","title"]`, its official trailer.
- `art` needs `"pic":"Title of its English Wikipedia page"`. The app shows that page's picture, so use only works old enough to be free of copyright.
- `lyrics` translates a title or a phrase of a few words, then explains the words and the song. Never whole lines or verses: lyrics are protected.

## A card

```json
{"id":"geo-example","t":"geoit","date":"2026-12-27","big":"7.2°","note":"short line under it","ground":"ochre","title":"A short claim, not a topic","body":["One or two short paragraphs.","<Not known yet:> what the source leaves open."],"src":["Source name","https://..."]}
```

- `t`: `history`, `geography`, `geoit`, `ai`, `news`, `maths`, `music`, `movies`, `books`, `languages`, `trends`. A new topic also needs a name in `topics`, for example `{"articles":"Articles"}`.
- `big` is the large word or number on the coloured field. A maths card has `math` (LaTeX) instead, `"lang":"pl"` and is written in Polish.
- `$...$` is maths, `<Lead-in:>` is bold. Nothing else is formatted.
- A question: `"q":["a","b","c"],"a":1,"why":"..."`, where `a` counts from 0.

- `kick` replaces the small line above the title, for example `Trends, memes`.

## Trends

A trend card explains something people are quoting online without showing the video: what it is, where it came from, why it's funny or matters, and whether it's new, at its peak or fading. No links to TikTok or Instagram. Nothing that mocks a private person.

## Sports

`sports.json` fills the Sports tab and is also mixed into the main feed. Its cards use `football`, `basketball` or `mma` and always have `src` and `date`. News, funny moments and stories, not results: no scores in football and basketball. Rumours are called rumours. The app takes clips straight from each channel's own feed; `w` (1-3) is how often a channel comes up, and `clips` is only used when those feeds can't be read.

## Writing rules

- Plain English, as if telling a friend. Maths and school cards in Polish.
- Objective and complete: what happened, what isn't known, where it was checked. No clickbait, and not only bad news.
- Only facts found in the linked source, in your own words. No copied sentences.
- At most 420 characters of body. Plain hyphens only.

Run `node check.mjs` before every push.
