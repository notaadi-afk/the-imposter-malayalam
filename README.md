# The Imposter: a Malayalam Version — Phase 6 (Release Candidate)

A pass-the-phone party game for Malayali friend groups. Three fully
playable modes (Classic / Related / Far Related), 15 categories / 207
original Manglish/Malayali-culture entries (rewritten in Phase 5.3 for
comedy and cultural specificity), randomized reveal and voting order each
round, unlimited rounds with a party scoreboard, lightweight achievements,
and a Share Game button.

## Content note

The Phase 5.1 content (207. entries) has been **replaced** with a new,
original 207-entry database written for Phase 5.3, targeting Kerala
everyday-life humor (college/hostel chaos, Gulf life, WhatsApp culture,
weddings, monsoon/power-cut nuisances, food, etc.) instead of generic
vocabulary words. This content was originated by Claude against the
user's creative brief in that phase — it is not sourced from an external
supplied list, so "verified" here means structurally verified (exactly
15 categories, 207 entries, no empty Related/Far-Related fields, no
duplicate entries), not fidelity-checked against a source document, since
there wasn't one this time.

## Run it locally

```bash
npm install
npm run build   # verify this compiles before anything else
npm run dev
```

Vite prints two URLs — open the **Network** one on your phone (same wifi)
to play on a real device with hot-reload.

## What's in this build

- **Flow**: Home → Player Setup (3–10 players) → Mode Select (Classic /
  Related / Far Related) → Category Select (1–7 of 15) → Round Start →
  randomized private reveal per player → Discussion → randomized private
  voting → Results → Scoreboard → Next Round (unlimited) or End Game →
  Final Score.
- **Content**: 15 categories, 198 entries, every entry has a Main word
  plus Related and Far-Related words — loaded from
  `src/content/categories/*.json`.
- **Modes**: Classic (imposter gets no real word), Related (imposter gets
  a close word), Far Related (imposter gets a distant word). A
  mode/category combo is only offered if it actually has compatible
  content — nothing is ever invented at runtime.
- **Randomization**: reveal order, voting order, imposter, and word are
  all randomized once per round and stored — never re-randomized
  mid-round.
- **Word repeats**: avoided per-category until that category's words are
  exhausted for the current mode, then it safely resets.
- **Privacy**: round state lives in memory only — refreshing the page
  intentionally resets the game. No localStorage/sessionStorage secrets.
- **Scoring/achievements**: session-only, in memory, resets on refresh.

## Adding more content later

Drop a new category JSON file into `src/content/categories/` following
the existing shape — no code changes needed, the loader picks it up
automatically. Each word entry: `{ "id", "main", "related"?, "farRelated"? }`
— the last two are optional per entry, but required for that entry to be
eligible in Related/Far Related mode respectively.

## Deploying (public link for remote friends)

Static site, no backend — any static host works. Vercel is simplest:

```bash
npm install -g vercel
cd manglish-imposter
vercel --prod
```

Follow the prompts (defaults are correct, it auto-detects Vite). You get a
public `https://your-project.vercel.app` URL — anyone can open it on their
own phone, on their own Wi-Fi, and play the same single-device game.
