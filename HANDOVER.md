# Witty Wolf portfolio, handover

The current state of the site in one page, so a fresh session (Claude Code or
Cowork) can start without reading the full history. The dated log of every
pass, with its reasoning, is in `docs/handover-log.md` (newest at the end).
Read the latest entries there before changing a case study.

Last restructured: 8 December 2026 (repository clean-up: this file split from
the log, unused images and brand experiments removed, developer comments no
longer shipped in the HTML).

## Marco's working preferences (apply to everything)
- UK English. Metric units. No Oxford comma. No em-dashes, use commas or full stops.
- Sentence case. Direct, practical, dry wit, no marketing fluff.
- Do not invent facts or case-study content. Ask if unsure. Never fabricate
  metrics, anecdotes or copy claims.
- Restraint: personality concentrated in a few signature moments. He hates
  card grids, marquees, eyebrows, pills with shadows, anything "AI slop".
- When reviewing: show desktop AND 360px, both themes.

## The goal
Coded Astro site replacing the Framer template. Keep the copy's soul, refresh
the vessel. Field-notes art direction: warm paper, ink, guide grid, thin
lines, one amber accent, mono voice.

## Stack & tokens
- Astro, static output. Fonts self-hosted (Fontsource): Geist Mono (primary
  voice: headings, nav, labels, meta, numbers, wordmark) + Work Sans (reading
  only). Bricolage Grotesque is retired everywhere, including the brand.
- Tokens: paper #F4F2EC, ink #1A1714, muted #6B655C, amber #E3993D
  (#FFB347 on dark), dark surface #16130F, wolf charcoal #2C3E50.
- Dark mode: data-theme attribute on <html>, CSS custom properties,
  localStorage + prefers-color-scheme, no FOUC. Footer identical in both
  themes. Wolf line work has its own paper-tone colour in dark.

## Settled signature elements (do not break)
- Typewriter hero with the pixels→people strike-through gag (TypeLine.astro,
  reused for the approach statement, case titles, /work and /about headings.
  Plain typing everywhere except the hero; the gag lives only there).
- Hero wolf: stroke-only line drawing of the real logo wolf (no fills except
  amber tongue), huge (~70-90vh), anchored top right, bleeds off the right
  edge, left ear fully visible overlapping the nav, pointer-events none.
  Behind text at low opacity on mobile. Draw-on animation settles into
  strokes, no fill fade.
- Scent trail (amber line drawing down the page on scroll).
- Case-accent curtain on navigation into case studies.
- Live Madrid clock in meta line and footer; terminal-style footer.
- Dark mode toggle in nav: spooky wolf beat (~600-800ms, trembling lines,
  lean-in, amber eye flash, lamp flicker) then theme flip.
- Nav: full lockup "Witty Wolf Design" in Geist Mono Medium + wolf mark,
  total width aligned with the meta line under it. Meta line reads
  "Marco Ramos Steinfort · Product designer & developer".
  Links, in order: Work, Services, About, Contact, then theme and languages
  (same order in the phone menu). In ES the lockup keeps its smaller form up
  to 719px and from 900 to 959px, and in NL up to 655px, because the four
  labels need the room.
- WORK nav link hover gag: types "ATTEMPTS", strikes it, settles back
  (hover only, 2-3s cooldown, only WORK).
- Case-study hero stamps: each project's brand mark as a faded rubber stamp
  (accent colour, low opacity, rough edges, curly ink flourishes), top left
  behind the header block, punches in after the title types. Done and
  verified on all four pages.
- Approach section: statement in the content column, "The short version" as
  a tilted mono margin note with a curly amber self-drawing arrow that
  pulses gently.
- Work index (home + /work): pure type rows, no images, shared component
  with compact/detailed variants. Number and year outside, client, tagline
  (+ summary on /work), role as quiet meta. "Selected work / 04 projects"
  margin labels.
- CTAs: hairline ink rectangles, mono uppercase, amber sweep on hover, 1px
  stamp press on active. Secondary: mono link with self-drawing underline.
  Contact send button retypes SENDING... / SENT. terminal-style. No pills,
  no shadows, no radius.

## Seasonal layer (switches itself on and off)
- Three date ranges, all inclusive, every year, judged by the visitor's own
  date in the browser. They live with the one on/off switch in
  `src/season.ts` and nowhere else: Christmas 1 December to 6 January,
  fireworks 31 December to 1 January, kings 5 to 6 January. An inline script
  in the head of `Base.astro` sets `data-xmas`, `data-xmas-nye` and
  `data-xmas-kings` on `<html>` before first paint and again after every
  view-transition swap; without its attribute a part is `display: none`, so
  out of range nothing renders, nothing shifts and nothing takes focus.
- Christmas: a tree on the footer's hairline (`XmasTree.astro`, draws on
  once in view), bells under the meta line's hairline (`XmasBells.astro`)
  and a Santa hat on the hero wolf and on Witty (`XmasHat.astro`, a separate
  layer, the wolf paths are untouched; the hero hat lives inside `.wolfmark`
  so it takes the theme-flip beat with the wolf; Witty's image sits in
  `.witty__fig`, which carries its size and tilt).
- The bells are a real button (label in `ui.ts`, `a11y.bells`, EN, NL, ES):
  one swing on arrival, and a click, tap, Enter or
  Space swings them and plays the first line of "Jingle Bells" (3.7s). The sound
  is Web Audio, no file; a new ring replaces the one still sounding. Hover
  swings them and plays the first three notes, softer, but only once the
  visitor has clicked somewhere on the page (browsers block it before). A
  small hint beside them (`a11y.bellsHint`: click me, klik maar, haz clic)
  shows until the first click of the visit (sessionStorage `bells-rung`). With reduced
  motion the sound stays and the swing goes. One small bell in a 44px target
  below 640px, just left of centre so it clears the case-page back link.
- Fireworks (`XmasFireworks.astro`, home hero only): ten rockets on
  a canvas, about ten seconds, once per page visit, behind the text and the
  wolf: climb with a tail, flash, a sphere of sparks that sags and goes out,
  a finale. Colours per theme and the running order sit at the top of
  `src/scripts/fireworks.ts`. With reduced motion three still bursts.
- Kings (`XmasKings.astro`, footer, every page): three figures walk in once
  beside the tree when the footer scrolls into view, then stand still;
  scaled down below 720px. Amber on crowns and gifts only.
- Everything but the bells is `aria-hidden`, out of the flow and
  `pointer-events: none`. Styles in `src/styles/xmas.css`, behaviour in
  `src/scripts/xmas.ts`.
- Not touched: nav logo, favicon, stamps, social images, `wolf-mark.svg`.
- To test a date: Playwright `page.clock.setFixedTime(...)` before `goto`.

## Deployment
GitHub Pages via `.github/workflows/deploy.yml`, which builds and deploys on
every push to `main`. A push IS a deploy. Pages sits behind Fastly with
max-age=600, so an old page can linger for up to 10 minutes. Marco pushes
from GitHub Desktop; local sessions have no push credentials.

## House rules for the repository
- Never put a client deck or anything under NDA in `public/`. The repository
  is public and GitHub Pages serves every file in `public/` to anyone.
  Private decks live in the gitignored `_clients-private/`.
- Developer notes in `.astro` templates use Astro comments (`{/* ... */}`),
  not HTML comments, so they stay out of the published HTML. In case-study
  markdown, notes for Marco go in this file, not in the text: an HTML
  comment in markdown is published as-is.
- Scratch and review material goes in `_qa/` or `_to_delete/` (both
  gitignored), never in the tracked tree.

## Latest change
- 9 December 2026: AI copy update: removed AI line from home approach text,
  replaced the AI paragraph on /about, rewrote the build FAQ answer and added
  a fifth FAQ on AI, in EN, NL and ES.
- 9 December 2026: Phone nav: menu button below 640px with links, theme and
  language in a drop-down panel; wolf mark no longer squashes.
- 9 December 2026: contact list shows the Dutch number once, with Signal and
  WhatsApp as small links under it.
- 9 December 2026: FAQ answers on hiring and on how working together starts
  rewritten with a lighter tone, EN, NL and ES.
- 10 December 2026: new hero line (manual, user struck for designer) and FAQ
  extended to nine questions, EN, NL and ES.
- 23 December 2026: Christmas layer (tree, bells, Santa hat), in season
  only; see the section above.
- 23 December 2026: bells now ring on click (Web Audio), New Year fireworks
  in the home hero, Three Kings in the footer; see the same section.
- 23 December 2026: FLIZpay metric corrected, EN, NL and ES: 250,000+ are
  customers served across 500+ partner businesses, not users of the app.
- 28 December 2026: resume download in the footer (the PDF sits in the root
  of `public/` under its human file name, the href is encoded, the label is
  per locale). Not in the sitemap.
- 28 December 2026: FLIZpay, Urbiqo and Witty Wolf cases rewritten shorter
  from Marco's approved text, EN, NL and ES; every figure kept and moved into
  the new sections. FAQ has its own page (/faq/, /nl/faq/, /es/faq/) with
  eleven questions as h2s and the FAQPage schema; /contact shows four
  (`short: true` in `ui.ts`) and links on. Case pages show Published and
  Updated dates in the meta block. The FAQ rows' styles moved from
  `contact.astro` to `global.css` so both pages share them. Fixed wording for
  the background: more than a decade at an architecture firm in Amsterdam,
  doing visual design and operations (Schema, llms.txt, about description);
  the About hero line is Marco's to decide and was left alone.
- 28 December 2026: three new case sections, EN, NL and ES: "What shipped"
  in FLIZpay and "Along the way" in Urbiqo and Witty Wolf, each just before
  the closing section. FLIZpay is dated March to June 2026 everywhere, never
  "twelve weeks". Urbiqo's closing names the legal reason launch is ahead.
- 28 December 2026: services page at /services/, /nl/services/ and
  /es/services/ (copy in `ui.ts` under `services`, rows share the FAQ rules
  in `global.css`), linked from the nav between Work and About and from the
  footer. Home title and description keyword-shaped in EN and NL. Schema:
  Google Business Profile in the studio's sameAs, six offers pointing at the
  services page of the locale.
- 30 December 2026: home lead and answer block and the services intro now say
  that AI writes most of the code under Marco's direction, in line with the
  FAQ and the Witty Wolf case (EN, NL and ES). New AI row on /services just
  before the price (`services.ai` in `ui.ts`). Live since commit f5d91fa;
  four Spanish phrases corrected afterwards.
- 30 December 2026: Human Office case cut from about 3,750 to 1,400 words, now
  in EN, NL and ES, still hidden in all three. Direct quotes from client
  meetings removed. The positioning map is version 2
  (`ho-positioning-map-v2-en.webp` and `-nl.webp`); ES uses the English one.
  Going public now means `hidden: false` in all three files.
- 30 December 2026: case order changed, FLIZpay first, then Witty Wolf
  (`order` in the front matter, EN, NL and ES).
- 31 December 2026: New Year fireworks redone on canvas; Marco found the thin
  CSS line bursts hard to spot and not recognisable as fireworks.

## Open items, as last recorded in the log
Not all of these were re-checked on 8 December 2026; see the log section
named for the detail.
- Human Office case (log: "Hidden seventh case"): GATE, do not set
  `hidden: false` until Human Office has answered on photographer credits and
  permission to show the project. At launch: swap the CTA to
  https://www.humanoffice.nl/en/ and update `liveLabel`, fill in the Live date
  in the stats block, confirm the copy credit wording ("Human Office, with
  concept copy by me"), add photographer names once agreed.
- Cross-browser test, 12 November 2026: FLIZ gallery pans
  sideways on phones, Witty contact link has no accessible name while
  typing. Real iPhone Safari untested.
- Contact button has no designed `:disabled` state (log: Figma design system
  section, 14 July 2026).
- Lilly (FLIZpay) permission to quote her post on /about.
- Figma design system: Component Examples and the guideline prose sections
  still to update (log: "Brand decision").
