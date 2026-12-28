# Witty Wolf portfolio — build handover

A running record of the redesign, so a fresh session (Claude Code or Cowork)
can pick up without losing context. Written for Marco Ramos, Witty Wolf Design.
Last updated: 3 August 2026, after phase 7 of the LLM-discoverability work
(FAQ as native details/summary, German at B1, sixteen years corrected,
a FLIZpay metric — see the entry near the end). Earlier the same day:
phase 6 (correcting the Spanish-fluency claim), phase 5 ("Marco Ramos
Steinfort" becomes the primary name), phase 4 (LinkedIn company pages in
the schema, FLIZpay's front matter filled in), phase 3 (bio correction,
merged /about facts blocks, entity alignment), phase 2 (visible facts
block, FAQ, "In short" block, makesOffer) and, before that, phase 1, the
invisible layer (robots.txt, generated sitemap, llms.txt, JSON-LD).
Previous: 30 July 2026, the AI-slop copy pass on the Witty Wolf case.
Earlier that day: old-site imagery corrected. Before that: 29 July 2026,
the Shelly 2026 act.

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
  "Marco Ramos · Product designer & developer".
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

## Pages
- Home: settled (hero, wolf, work index, approach, footer).
- /work: rebuilt pure-type, typewriter heading "Four case studies. Four
  real problems.". /about: typewriter heading, new body copy (four
  paragraphs, verbatim from Marco, ends "New to the field, yes. Rookie,
  no."). Portraits: public/about/marco-light.jpg (light theme) and
  marco-dark.jpg (dark theme), field-notes treatment, caption "Madrid,
  most days". A Lilly/FLIZpay quote block may be added later once she
  approves (message drafted, not yet sent).
- /contact: dark-mode form fixed to tokens; LinkedIn links to
  linkedin.com/in/marcorramos; WHATSAPP / NL +31 653 215 989 (wa.me link),
  PHONE / ES +34 624 225 011; public email is howl@wittywolf.design
  everywhere; placeholders: "First name is fine" / "Where my reply should
  land" / "A project, a question, a half-formed idea. Rough is fine."
- Case studies: story-arc rebuilds sourced from the live Framer site
  (wittywolf.design/work/*), real images downloaded to public/work/<slug>/,
  styled placeholder blocks ("PLACEHOLDER · name · what goes here") where
  assets are missing. Urbiqo has a third act about Marco building the site
  himself (live at staging.urbiqo.com/en) with up to three "TODO MARCO"
  slots for his real iteration stories. Do not fill those, only Marco can.

## DONE: image treatment + copy voice pass (8 July 2026)
Completed and verified on all four case pages, desktop and 360, both
themes. What shipped:
- Figure system in src/pages/work/[slug].astro (one system, no per-page
  CSS). Default .fig = "taped": image sits straight on the paper (the old
  white border + white background on .fig img are deleted), two tape
  strips across the top corners (::before/::after, --tape token, faint
  amber-paper in light, lightened translucent in dark), alternating
  0.45/-0.55deg tilt via nth-of-type. Variants: .fig--bleed = deliberate
  spread, full viewport width BOTH sides (width:100vw + margin-left:
  calc(50% - 50vw) + max-width:none — the old broken one-sided formula is
  gone), untaped, untilted, capped 70vh; .fig--mid (620px); .fig--small
  (220px, phone screens); .fig--margin (float right); .fig--sheet = light
  paper backing on the img in DARK theme only, for transparent-ink
  diagrams that would vanish (urbiqo positioning map, evvo happy path).
  All case images get filter: brightness(0.88) in dark so white artboards
  do not glow. Every .fig is width: fit-content, images capped at 70vh.
- Bulletin board (.board in the same file): darker zone (--board-bg),
  grid of pinned cards (round --pin dot, tiny shadow, alternating tilt),
  one per page max. Used once so far: the two Urbiqo persona text cards
  (.persona__k mono one-liner + reading-face description). The Urbiqo
  stock persona portraits are DELETED from public/work/urbiqo/.
- airbnb-heuristic-audit-board.png was centre-cropped in place (4000x2312
  to 3920x2248) to cut off its baked rounded-mat corners; the original
  only survives in the session scratchpad (temporary!). Other assets keep
  their own white artboard surfaces — that is the artefact, not chrome.
- All four case .md files rewritten in Marco's voice: same facts, claims,
  structure and honesty, duplicate explanations cut, no invented numbers,
  TODO MARCO and PLACEHOLDER blocks untouched. Alt text normalised,
  descriptive, no "image of".
- Test gotchas: .prose is position: relative, so offsetTop of figures is
  prose-relative — use getBoundingClientRect().top + scrollY for scroll
  maths. Lazy images inside expanded test iframes only load once the
  OUTER viewport reaches them; re-check before judging images "missing".

## DONE: nav lockup wink (8 July 2026)
Wolf mark scaled up (wolf-mark.svg viewBox cropped to the artwork,
"13 8 38 48" — the export had huge transparent padding), renders ~32x40px.
Hover wink: rest rotate(-8deg), transform-origin bottom centre, hover
straightens to 0deg in 0.25s ease-out-back, relaxes home over 0.35s; CSS
only, guarded by (hover: hover) and (pointer: fine), disabled under
reduced motion. The old pointer-tracking initWolf was deleted from
Base.astro — do not reintroduce inline transforms on the nav img.

## DONE: title-tape rollback (verified in code 8 July 2026)
Earlier the tape/highlight blocks had crept onto the case-study TITLES and
meta lines (orange tiles behind every word, worst in dark mode). That was
never in scope: the tape/pin system is for IMAGES ONLY. Verified resolved
in the current code: in src/pages/work/[slug].astro the tape (--tape,
::before/::after) is confined to the .fig image system; .case-title,
.case-meta and the markdown headings carry no tape, highlight or
background behind the type, and none of the four case .md files contain
highlight markup. Titles render as plain ink typewriter on bare paper in
both themes. Not yet checked pixel-by-pixel in a browser, but the code is
in the intended state.
Lesson for future prompts: creative treatments must be scoped with an
explicit "images only, not type" line, Claude Code generalises enthusiasm.

## Outstanding setup (Marco's five-minute jobs)
- Contact form endpoint (web3forms.com or formspree.io id into the action).
- Send the drafted permission message to Lilly (FLIZpay) about quoting her
  post on /about.
- Case-study TODO MARCO slots need his real build anecdotes.

## Brand decision (July 2026)
The wordmark typeface changed: "Witty Wolf Design" is now set in Geist Mono
Medium everywhere (site, banners, design system). The old rounded display
face is retired; legacy assets restricted. The Figma design system
(file YbibMITCEMiqsigj8ox4gr, page "Witty Wolf Design - Branding & Design
system") was partially updated by Cowork: palette core-token row, typography
section, weight scale, live Geist Mono banner lockups (old rasters hidden,
not deleted), Typography Logo spec. Still to update there: Component
Examples section (new CTA system) and the guideline prose sections (Brand
Overview, Tone of Voice, Digital Presence, Spacing & Sizing, Incorrect
Usage, Colour Palette Logo).

## Case-study section index + screenshot titles (9 July 2026)
Case pages ([slug].astro) now carry a scroll-spy section index and shortened
titles, both driven off one source of truth: the `<p class="note">` labels
already authored in each case's markdown, in document order.
- New component `src/components/CaseIndex.astro`. Its sections are parsed from
  `entry.body` in [slug].astro (regex over the .note labels) and slugged with
  the shared `src/scripts/slug.mjs`. Desktop (>=1024px): a sticky rail in the
  left margin, active section lit in the case accent, driven by a rAF-throttled
  scroll handler (reads getBoundingClientRect, activate line 120px). Mobile
  (<1024px): a floating pill showing the current section that taps open to the
  full list; revealed after the first section, hidden again at the next-case
  card. No-JS: the same nav renders server-side as a plain in-flow list of
  working anchor links (not sticky).
- Anchors resolve with JS off because a tiny inline rehype plugin in
  astro.config.mjs (`rehypeNoteIds`) stamps `id="<slug>"` onto each note at
  build. GOTCHA: the notes are authored as inline HTML, which Astro carries as
  raw string nodes (no tagName), so the plugin rewrites the raw string, not an
  element. GOTCHA: changing markdown/rehype config does not bust the content
  cache — `rm -rf node_modules/.astro .astro` before rebuilding or ids look
  missing.
- The reading section is a `.prose-wrap` that becomes a `[rail | body]` grid on
  desktop ONLY once the script adds `.case-has-index` (grid + rail vars live in
  [slug].astro; prose indents into the body column, hero above stays full
  width). The >=1520px `.note` hang-left is cancelled when the index owns the
  margin. GOTCHA: Astro scopes every compound selector, so a component's scoped
  CSS cannot target the parent `.prose-wrap` — the rail styles are gated on the
  nav's own `.case-index--js` class instead.
- Screenshot-friendly titles: Base title shortened to `${client} · ${title} ·
  Witty Wolf` (middle dot, not em-dash). With `DYNAMIC_TITLE = true` in
  CaseIndex, document.title tracks the active section (`client · label · Witty
  Wolf`), restores to base above the first section, and is reset on
  astro:before-swap so SPA navigation keeps the next page's title. Only helps
  macOS window captures (Shift-Cmd-4 then Space); region/full-screen/iOS
  captures stay generic — do not claim otherwise. The script guards against the
  first-load double-init (direct call + astro:page-load) with an `inited` flag,
  same pattern as the stamp/boot scripts, else the pill toggle cancels itself.
- Verified with a Playwright script (25 checks: desktop rail/active/title,
  mobile pill reveal/expand/collapse/hide, reduced motion, no-JS SSR anchors,
  title restore on nav). Test gotchas that are NOT component bugs: `.prose` is
  position:relative so note.offsetTop is prose-relative (use rect.top+scrollY);
  images are loading="lazy" so pre-scroll to load them before measuring; global
  `html{scroll-behavior:smooth}` means test scrolls must use behavior:'instant';
  the Chrome extension can't scroll an occluded window (rAF frozen) so drive it
  with headless Playwright, not the browser tools.

## DONE: six reimagined logo concepts (10 July 2026)
public/brand/concepts/ holds wolf-01.svg to wolf-06.svg (same wolf, six
treatments: solid successor, line heir, draftsman construction, coin,
heavyweight, one-line wildcard), PNG exports in png/ (512 + 40, paper +
charcoal), a concepts.html preview sheet (Geist Mono embedded, both themes
inline) and concepts.md with per-concept notes. All marks are driven by
--wolf-ink / --wolf-accent custom properties with charcoal and amber
fallbacks; wolf-02.svg carries the master geometry the others reuse.
Nothing on the live site references these yet; no site files were touched.

## Senior polish pass — APPROVED AND APPLIED (10 July 2026, evening)
Marco picked all column-A options and they are committed: hero H1 is now
"Your product isn't the point. The ~~pixels~~ people using it are." (strike
gag intact), hero lead "I design products, then build them in real code.
The second half keeps the first half honest.", the about closing line
"New to the field, yes. Rookie, no." is cut (paragraph ends on "clear,
shippable decisions."), EVVO title is "Sell the story, not the spec sheet".
EVVO's 33%/70% deltas were REMOVED entirely (no n/method exists); a
one-line TODO MARCO comment in evvo.md marks where they may return if the
method is ever documented. The fifth case gained a verbatim Marco beat
("My worst client / I am my worst client") before the closing section, and
the astro-home-*.png after-shots were retaken with the new hero. The fifth
case is PUBLISHED and, since Marco's revised call later the same evening,
OPENS the set at order 1 with the rest by recency (Urbiqo 2, EVVO 3,
Shelly 4, Airbnb 5). /work heading and meta description read "Five case
studies. Five real problems.", the "projects" count labels are computed
from work.length, and the next-case ring runs Witty Wolf → Urbiqo → EVVO
→ Shelly → Airbnb → back to Witty Wolf. Urbiqo
staging room-photo swap (shortlist at "04 Website & portfolio/
urbiqo-room-shortlist.png") remains open.

## Original pass notes (same day, superseded where the above says so)
Editorial and art-direction pass over the four cases plus a new fifth case.
COMMITTED: Ironhack removed from the EVVO/Shelly role lines (now "6-week
team sprint, with Jacopo and Rodrigo" / "4-week team sprint, with Anna");
the Urbiqo positioning maps (light + dark PNGs) now carry a baked-in white
tape strip over the old "Arcano" legend label with a hand-marker "Urbiqo"
correction (Marker Felt, done in the pixels so it survives every
breakpoint), caption and alt updated to make the rename read deliberate.
UNCOMMITTED, awaiting Marco's approval: every case closing now ends on a
judgement instead of a disclaimer; the three "The problem is a human
situation" headings are now unique per case; Urbiqo's third act has three
labelled build beats (Build 01 · The restless card / Build 02 · Honest
pills / Build 03 · Half the words) which also feed the section index; the
EVVO 33%/70% usability deltas were demoted out of the metric blocks into
caveated prose (Marco still owes n + method, or they come out); Airbnb was
reframed from correction to study; the EVVO design-system board and Shelly
identity boards were demoted to fig--small (Shelly's visual-identity tile
cut, mascot/type kept); [slug].astro's next-case rotation now skips drafts.
NEW: src/content/work/witty-wolf-site.md, the Framer-to-Astro rebuild case,
status DRAFT, order 5, title/tagline/accent carry options in comments for
Marco. Assets in public/work/witty-wolf-site/ (framer-* before shots pulled
from "../Framer website/", astro-* after shots captured from the built site;
retake astro-home-*.png once the new hero copy lands). Stamp:
public/brand/stamps/witty-wolf-site.svg is the hero wolf as STROKE line
art (wolf-vector paths, fill none, stroke 9, padded viewBox 102 59 1240
856 so the width-fitting stamp system renders it small and short, in
family with the other four; the first solid wax-seal version overpowered
the title and was replaced 10 July 2026 evening). Placeholder thumb
public/thumbs/witty-wolf.svg. NOTE for launch of this case: home/work still say
"04 projects" and "Four case studies. Four real problems.", and consider a
liveUrl only after the DNS swap (wittywolf.design still serves the Framer
site). Open options Marco must pick: EVVO title, hero H1 + lead rewrite,
about closing line replacement ("New to the field, yes. Rookie, no." still
in place until then). Urbiqo room-photo Unsplash shortlist for the staging
listings sits at "04 Website & portfolio/urbiqo-room-shortlist.png".

## Witty, the corner agent that refuses to help (10 July 2026)
src/components/Witty.astro, rendered by Base on every page except /contact.
The gag: the assistant-position mascot is Marco's own wolf (the same
/brand/wolf-mark.svg the nav uses, one file for both themes) and its only
message is that it cannot help, with an amber self-drawing link to the
form. Copy shipped (option A, decided): "Hi, I'm Witty. I can't actually
help you. But send me a DM through the form and the human will." Bubble is
the decided option 1: paper-token card, 1.5px ink border, 2px radius,
pointer tail, mono, no shadow.
Behaviour (reworked 10 July 2026 evening, Marco's call): a proper chatbot
wait, 6s after load the wolf slides up, then the message TYPES into the
bubble (block caret, ~22ms/char, straight through the amber link; the
bubble is frozen at final size during typing so nothing reflows). First
appearance per session performs; later pages show it already settled via
sessionStorage "ww-witty-seen". The 6s beat also lands after the hero
typewriter finishes, fixing the audit's timing collision. Reduced motion
renders it static, immediately, full message, no caret; dismiss X stores
"ww-witty" = "dismissed" in localStorage so it never re-nags; an
IntersectionObserver slides it away while the footer is on screen (the
corner belongs to the Cookies link); hidden under 640px, and under 1024px
on case pages where the floating section pill owns the bottom edge (via
body:has([data-case-index])); z-index 55 (below pill 60, consent 70, wash
140); pointer-events only on bubble and wolf. Verified: entrance both
themes, dismissal persists across reloads, absent on /contact, steps aside
at footer and returns, hidden at 360 and on tablet case pages, reduced
motion static. Trope-y shadowed variant deliberately not built (it would
be the site's only rounded shadowed element); revisit only if Marco asks.

## Deployment (documented 10 July 2026)
GitHub Pages via .github/workflows/deploy.yml, which builds and deploys on
every push to main (remote: github.com/wittywolfdesign/witty-wolf-portfolio).
wittywolf.design already points at Pages, so a push IS a deploy. Pages sits
behind Fastly with cache-control max-age=600: after a deploy the old page
can linger up to 10 minutes and there is no manual purge, a hard refresh
plus patience covers it. Sessions on this machine CANNOT push (no GitHub
credential in the keychain, no SSH key, no gh CLI): Marco pushes himself.

## Audit fixes, items 2-6 (12 July 2026)
From the rendered design audit: nav links and the theme toggle now carry
the 2px amber focus outline (the hairline-underline-only focus was
invisible; the "no boxed outline" comment was overruled on purpose). The
home approach note tucks above the statement by default and only hangs
into the left margin at >=1560px (it used to clip to "hort version" at
1440). The case-index active line is now the upper third of the viewport
(Math.max(140, innerHeight * 0.35)) so the lit rail label matches the
heading the reader sees. TypeLine got a `.tw[hidden]{display:none}` guard:
its display:block was defeating the hidden attribute, so reduced-motion
and pre-JS renders reserved an invisible duplicate line under every typed
heading. Witty's bubble moved BESIDE the wolf (flex row, tail on the
bubble's right edge) and sits low, so the ensemble stays in the bottom
~150px strip instead of climbing over metric cards and the about
paragraph.
CONTACT FORM: WORKS. Confirmed on the live domain 12 July 2026 with a
real send (API 200, success true, mail delivered to Marco's inbox). An
earlier session wrongly declared the key an unregistered placeholder:
Web3Forms' spam protection blocks AUTOMATED/HEADLESS browsers and that
block surfaces as a failed CORS preflight, which looks exactly like a bad
key. GOTCHA for future sessions: never diagnose this form from a default
Playwright/headless context; test with a normal browser fingerprint
(regular Chrome UA, webdriver flag hidden) or ask Marco to send one. The
setup comment above the access_key in contact.astro is stale, the real
key is already in place.
Also fixed 12 July: Urbiqo's three "replace" claims corrected to the
truth, the product ADDS routes (guarantor, family help as a real answer,
optional background step where tenants tell hosts who they are), it never
replaced the paperwork; grounded in the verification screens in the Figma
design file (nodes 40002084-7467 and -7254).
Second audit (12 July 2026) applied wholesale on Marco's "fix everything":
evidence honesty pass (Shelly counts instead of percentages of sixteen,
the eight-word quote no longer miscounted, Urbiqo's unsourced 70% and the
10k/50k projection rows cut, tenure now "almost three years"), stock
persona portraits replaced by a Maria text card (board) and EVVO's
participant quote, detail crops at reading size added beside the Urbiqo
user flow (the freemium/premium + verification fork) and the Airbnb board
(the corner-radius column), slogan/brochure filler cut, two Urbiqo figures
pruned (verification-options, live-landing; assets kept on disk), contact
form restyled to field-notes (hairline ink, 2px corners, amber focus),
contact meta description now reuses the page's own line, the fifth case's
tab title de-stuttered ("Kill your template · Witty Wolf"), Witty tucked
into the corner (200px bubble, 12px off the edge, a touch higher).
KEPT by Marco's call: Witty itself and the WORK→ATTEMPTS gag. The
worst-client beat was softened on his follow-up (12 July): "I am kind of
an asshole when I have to criticise myself" became "I am merciless when I
have to criticise my own work"; the rest of the beat stands verbatim.
PENDING: FLIZpay case, Marco first asks them what he may show; Urbiqo
room-photo swap.

## Three locales (12 July 2026): EN root, /nl, /es
Astro built-in i18n (defaultLocale en, prefixDefaultLocale false), no
library, no geolocation. Structure: src/i18n/ui.ts holds every UI string
and page copy per locale (a fourth locale = one object + one content
folder + five thin wrappers); case markdown lives in
src/content/work/<locale>/ with SHARED public slugs (never translated), so
/work/urbiqo, /nl/work/urbiqo and /es/work/urbiqo are the same page;
pages derive locale from Astro.currentLocale and the /nl + /es wrappers
just re-render them ([slug] wrappers carry their own getStaticPaths via
src/i18n/casePaths.ts). Base emits lang, hreflang alternates + x-default
and og:locale(:alternate) on every page. slug.mjs now folds diacritics
(Año -> ano) and CaseIndex bundles the same module, so per-locale note
anchors work with JS off (verified 12/12 in all three locales). Nav: quiet
EN/NL/ES switcher (mono, active in ink, same page, stores ww-locale +
stands the offer down); WORK gag word per locale (Attempts / Pogingen /
Intentos). Witty is the language easter egg: browser language != page
language (first visit only, navigator.language, SUPPORTED list in
Witty.astro) -> the bubble types the offer in the browser's language with
two buttons; yes navigates + stores, no reverts to the standard line;
ww-lang-offer=done means never ask again. NEVER hard-redirect. The 404 is
one EN file that swaps itself client-side from the broken URL's locale
prefix (nav/footer stay EN there, known limit; no-JS gets EN). NOT
translated by design: wordmark, Witty's name, addresses, client names,
footer brand lines, job titles/industry terms, channel labels on contact,
the metaline. NL uses Marco's approved verbatim lines INCLUDING the eikel
worst-client line (edgier than the softened EN, his explicit instruction;
flag if he wants parity). ES shipped with paired options in the session
report and NEEDS A NATIVE-SPEAKER PASS before Marco calls it final.

## Online-meeting background rebuilt (14 July 2026)
In the Figma branding file (YbibMITCEMiqsigj8ox4gr, page "Witty Wolf Design -
Branding & Design system"), the frame "Witty Wolf Background Online Meetings
NEW" (3079x1920, node 4841:986) was rebuilt from the old blue-gradient
version into the site-header language: paper bg, 44px guide grid at 6%
dissolving radially into the paper (built as lines + an inverse paper-fade
rectangle ON TOP inside the 6% group — Figma silently ignored an ALPHA
gradient mask that was set up correctly, do not retry masks for this),
stroke-only hero wolf from wolf-vector.svg (stroke #2C3E50 at 0.4, amber
tongue) bleeding off the right edge with ear tips cropped, lockup top-left
(colour mark + Geist Mono Medium wordmark) with the tagline "design that
survives contact with real code" (Marco's pick 14 July 2026, replacing
"designing for the user who's already frustrated") in muted mono
sized/letter-spaced to be flush left AND right with the lockup (Marco's
block-alignment preference),
and the kept LinkedIn QR image restyled as a field-notes card (paper fill,
2px ink hairline, 3px radius, mono uppercase "FIND ME ON LINKEDIN").
GOTCHA: Figma groups auto-dissolve when emptied — never touch a group node
after removing its children (atomic script dies on the dead ID).
DARK TWIN: frame "Witty Wolf Background Online Meetings DARK" (4841:1014)
is the same build rethemed with the site's dark tokens: page #14110D, grid
lines + wolf strokes in the paper tone #F4F2EC (same 0.4 opacity), fade
overlay dark, wordmark paper, tagline #A9A294 (dark muted), tongue stays
#E3993D exactly like WolfMark.astro (never theme-swapped). The colour wolf
mark in the lockup is untouched, one mark for both themes like the nav.
QR sits on a 16px-padded paper sheet (the .fig--sheet trick) inside a
#201C16 elevated card with a paper hairline, so it stays scannable.
UPDATE (14 July 2026, later): Marco removed the QR from both frames (a QR
does not survive video compression and nobody scans off a Zoom tile). The
wolf moved down so the whole head is in frame, and the line work was lifted
for legibility (stroke ~3.3, opacity 0.58 light / 0.7 dark, since paper
lines on the dark surface read fainter than charcoal on paper). Contact now
a quiet bottom-left footer mirroring the header block: "Marco Ramos" (mono
medium, ink/paper) over "linkedin.com/in/marcorramos" (mono muted). Layout
reads as a frame: brand top-left, person bottom-left, wolf right.

## Nav lockup alignment + logo package (14 July 2026)
Two jobs, both done.
- Nav lockup / meta line alignment: the top row (wolf + "Witty Wolf Design")
  and the meta line under it ("Marco Ramos · Product designer & developer")
  now read as one block, flush left AND right. Left edges were already flush
  in .wrap (both at the gutter). The right edge was 10px out ("Design" overran
  "developer"). Fix in src/components/Nav.astro: .nav__brand font-size 1.6rem →
  1.544rem, so the lockup's right edge lands on the end of the meta line (the
  wolf tracks the type at 2.1em, so the whole lockup scales as one). Verified
  by measuring bounding boxes with Playwright against the built preview
  (brand.right 368.81 vs marcoName.right 368.83). This is tuned to the current
  wordmark + meta-line strings; if either copy changes, re-tune the font-size.
- Logo package: public/brand/logo-package/ (README + svg/ + png/). Two
  colourways, transparent: light = ink wordmark for light backgrounds, dark =
  paper wordmark for dark backgrounds; the wolf mark is IDENTICAL in both (only
  the letters change colour). Built from the clean vector favicon-mark.svg
  (charcoal silhouette #2C3E50, white face, amber tongue #E3993D, -8° tilt),
  NOT the heavy raster public/brand/wolf-mark.svg the nav still uses. Wordmark
  is live text: Geist Mono Medium, -0.01em, wolf height = 1.5em, gap 0.42em.
  The lockup SVGs embed the Geist Mono webfont (base64) so they render without
  the font installed; PNGs at heights 400/200/100/50 (lockups) and
  512/256/128/64/32 (mark). GOTCHA that cost time: measure text width with the
  font ACTUALLY loaded (a file:// URL with %20/%26 in the path silently fails
  to load → proportional fallback → wrong width → clipped viewBox). Geist Mono
  advance is ~0.59em; the correct "Witty Wolf Design" width at 100px is ~1003,
  not 736.
- Figma: page "Witty Wolf Design - Branding & Design system", section
  "Witty wolf logo 2026" (node 4830:46) now holds two live-text lockup tiles
  (light node 4834:58, dark 4834:71) — wolf via createNodeFromSvg + real Geist
  Mono Medium text, on paper / #14110D cards. GOTCHA: appending auto-layout
  cards (born at 0,0) to a Section balloons the section to include the origin;
  set the children's absolute x/y inside the section, then
  resizeWithoutConstraints the section back. The Figma screenshot service
  cached the ballooned bounds afterwards — screenshot the tiles directly to
  verify, trust node metadata for the section.

## Figma design system + brand guidelines rebuilt in place (14 July 2026)
File YbibMITCEMiqsigj8ox4gr, page "Witty Wolf Design - Branding & Design system".

WHICH NODES. The brief named 1644:699 and 819:2504 and called them copies of
the old system. They are not: they are the untouched Bricolage ORIGINALS. The
copies carrying Cowork's earlier Geist Mono pass are the "- July 2026" frames,
4783:370 (design system) and 4783:75 (brand guidelines). Marco confirmed the
July 2026 copies are the live ones, so ALL work below is in 4783:370 and
4783:75. The two originals were not touched and remain the historical record.
If a future session is handed the old IDs again, check this first.

### 4783:370 — Design System for Witty Wolf - July 2026 (now 7576 tall)
- Colour palette. The five surviving 50-900 ramps are gone. Now: a 10-swatch
  core token row (--ink, --paper, --white, --dark, --orange, --amber,
  --grey-100/200/400/600), a semantic token row on a paper panel (light) and
  its twin on a #14110D panel (dark), each swatch labelled with the CSS custom
  property, the hex and its real role. --slate gets one swatch plus a usage
  note, no ramp. Grey Neutrals became the light semantic row, Charcoal Primary
  the dark one, Orange Accent the slate row; the Amber and Blue Slate ramp
  containers were deleted (they still exist in the untouched original).
- Contrast. "Color Combinations" is now "Contrast · what actually passes AA",
  a measured table for both themes. Ratios were computed, not estimated.
  HONEST FINDING, NOT FIXED IN CODE: the light-theme CTA hover puts a --paper
  label on --accent and measures 2.11:1, so the shipped hover fails AA. The
  dark hover is fine at 10.57:1. --accent on --bg is also 2.11:1 in light,
  which is why amber never carries text on paper. Stated plainly on the page.
- Typography. H1-H4, body and label specimens rebuilt from global.css with the
  real clamps, line-heights and tracking. Specimen copy is real site copy.
  Documented finding: h4 has NO font-size of its own, it inherits --step-0.
  Two documented overrides: the home hero h1 is Geist Mono 500 at
  clamp(1.4rem, 2.6vw, 2.35rem)/1.45, and .case-title is clamp(1.8rem, 3.6vw,
  2.9rem)/1.3, so the --step-4/700 base only applies to /contact, /about, /404.
  The "Button Text" specimen became the .mono Label specimen (buttons belong in
  components).
- Weight scale. Cowork's descriptions were wrong (it called 500 "headings"
  when headings are 700, and listed Work Sans Light 300 and Black 900, which
  the site never uses). Now: Geist Mono 400/500/600/650/700 and Work Sans
  400/600, each with where it is actually used. Both are variable fonts so the
  full 100-900 axis exists in the browser; Figma only has static cuts, so 650
  is drawn at SemiBold and the page says so.
- Caveat is documented as a restricted third face (Marco's call): used only for
  the handwritten photo credit on the back of the about portrait.
- Component examples. Pills, radii, shadows and the three-card grid are gone.
  Now: CTA (.btn) with rest/hover/active in both themes; the secondary .ul link
  with its self-drawing underline; the contact send button's SEND MESSAGE /
  SENDING... / SENT retype with the block caret. Then five patterns that really
  exist: work index type rows (real data from the case frontmatter), pinned
  figure, cork bulletin board, tilted margin note, terminal footer.
- DISABLED STATE CUT, deliberately (Marco's call). contact.astro sets
  btn.disabled = true while sending but global.css has NO :disabled rule, so
  there is no designed disabled state to document. OPEN ITEM: either style it
  or accept that disabled looks identical to rest.
- The header still showed the OLD Bricolage raster banner, visible, with no
  Geist Mono replacement (Cowork had done this in the guidelines but not here).
  Replaced with a live Geist Mono lockup; the raster is hidden, not deleted,
  and renamed "(superseded, hidden)". Header intro rewritten: it still boasted
  about the "expanded color palette" that no longer exists.
- Footer year was 2025 (not 2024 as briefed), now 2026.

### 4783:75 — Brand guidelines & Logo design - July 2026 (now 8807 tall)
- The placeholder string "Our expanded color system provides a comprehensive…"
  was in LAYER NAMES only, never in the body. All nine renamed after their
  section. The prose was real, just stale and full of AI-slop marketing.
- Rewritten in Marco's voice, UK English, sentence case, no Oxford comma, no
  em-dashes, first person singular ("I", never "we"): Brand Overview, Core
  Philosophy & Values, Tone of Voice, Visual Identity & Imagery, Digital
  Presence, Hierarchy & Usage, Brand Mark, Legacy Stacked Logo, Spacing &
  Sizing, Incorrect usage, Typography Logo, Colour Palette Logo.
- Brand Overview and Core Philosophy contained BYTE-IDENTICAL text (the same
  770 characters), so Core Philosophy had never actually been written. It is
  written now, from the home approach copy and the about page.
- Tone of Voice shows the voice instead of describing it: six DO lines lifted
  verbatim from the live site, four DON'T lines lifted from the marketing prose
  retired from this very document ("Smart pixels. Curious mind.", "pack leader
  in smart pixels", "howl at the moon", "utilize advanced methodologies"). The
  two surviving "Bricolage" and "Smart pixels" mentions in this node are
  deliberate: they are the retirement statements and the DON'T list.
- Spacing & Sizing now derives from the real tokens: --wrap 1180px, --gutter
  clamp(1.25rem, 5vw, 4rem), section padding clamp(4rem, 10vw, 8rem) and
  clamp(2.5rem, 6vw, 4rem), the note that --radius 18px/--radius-lg 28px exist
  but the CTAs use no radius and the form uses 2px, plus the 2026 pack's real
  PNG cuts (lockup 400/200/100/50, mark 512/256/128/64/32). The clear-space
  rule (one wolf ear) was NOT changed: the logo pack README confirms it.
- Size table: only two cells changed, both because they contradicted the new
  hierarchy by recommending the now-restricted legacy logo. "Legacy Logo or
  icon" → "Lockup (horizontal)", "Icon or Legacy Logo" → "Icon or lockup". No
  rows invented, no other cell touched.
- Two real contradictions fixed. (1) The old don't said "never rotate the logo,
  the wolf should always be upright", but the mark carries a -8 degree tilt by
  design and the nav straightens it on hover. Rewritten to protect the tilt.
  (2) The light banner caption said to use it "on dark backgrounds", where its
  ink wordmark would be invisible. Corrected.
- Typos fixed: "Typograhpy Logo" was already fixed by Cowork in this copy;
  "Incorrect usage: dont's" → "don'ts".
- Frames renamed: the three siblings all called "Typography Logo" are now
  "Incorrect usage", "Typography Logo" and "Colour Palette Logo", matching
  their contents (verified against the heading text, not the order).
- Footer year was 2025, now 2026.

### Facts this pass corrected (the brief was working from stale notes)
- THE CORNER TAPE IS GONE. [slug].astro says so in its own comment ("the corner
  tape it once shared a base with is gone"). Figures now carry a single centred
  push-pin (.fig--pin, 13px dome) plus the alternating 0.45/-0.55deg tilt. The
  only "tape" left is baked into the Urbiqo positioning PNGs as pixels. The
  guidelines and the pattern tile say "pinned figure", not "taped figure".
- --slate #4A6A82, --grey-100 and --grey-200 are declared in global.css and
  referenced NOWHERE in src/. Documented as declared-but-unused rather than
  implied to be in use. The wolf's #2C3E50 is its own value in WolfMark.astro
  and is not --slate.
- --charcoal is a legacy alias of --ink and is still used by about.astro and
  [slug].astro.

### Outstanding
- The light-theme CTA hover fails AA at 2.11:1 (see above). Design decision
  needed: darken the sweep, or flip the label to --ink on hover.
- No :disabled style exists for .btn.
- The Figma variable global/fontFamilies/heading still resolves to "Bricolage
  Grotesque". Nothing in either July 2026 frame is bound to it, so it was left
  alone rather than risk other pages. It should be retired file-wide.
- The site's real token set has NO Figma variables. The "global" collection
  still holds the old 50-900 ramps (grey/charcoal/orange/amber/blue). Swatches
  are therefore hardcoded hex where no matching variable exists; existing
  bindings were preserved by cloning. Worth building a proper token collection
  with light/dark modes, but that is a file-wide change and was out of scope.
- The two Bricolage originals (1644:699, 819:2504) still sit on the page. If
  the July 2026 frames are now the source of truth, they are duplicates and
  should be archived or deleted.
- Cowork's palette intro used to justify keeping the ramps ("they are not
  website colours"). That claim is gone with the ramps.

## Personal LinkedIn banner set (18 July 2026)
public/brand/linkedin-banner/personal/ holds three compositions for Marco's
PERSONAL profile banner plus dark twins (banner-p01..p03[-dark]), built by
its own build.mjs on the company covers' pattern but to the PROFILE spec,
verified on LinkedIn help a568217: 1584x396, 4:1, JPG/PNG, under 8 MB (the
company 4200x700/6:1 numbers do not apply). The wolf IS allowed here (the
profile photo is Marco's portrait): hero-style stroke-only wolf-vector
paths, tongue the only fill, never redrawn. p01 = hero echo with the lead
line two-up in the centre band; p02 = Marco's pick: the scent trail out
from behind the profile photo doubles as a TIGHTROPE, a stick figure walks
it with a balance pole and a Witty-style balloon saying "Design to code.
No net.", trail vanishing behind the wolf's head (silhouette path
bg-filled for occlusion; textless original kept as banner-p02-plain);
p03 = the wolf peeking over the bottom edge,
amber inner ears (paths --i:2/--i:3 are the EAR LININGS, not eyes; the
closed-eye curves sit ~user y500..545 and two crops missed them first).
Safe areas per notes.md: nothing essential left of x460, text inside
x500..1310. preview.html mocks desktop overlap with the real portrait and
a centre-76% mobile crop. Upload files: png/banner-pXX[-dark]-1584x396.png.

## SUPERSEDED · Shelly 2026 act: three interactive demos (29 July 2026)
SUPERSEDED 30 July 2026: Marco reviewed this act as too literal a clone
of the Figma screens. The whole act (markdown block in all three locales
plus the scoped .shd CSS/JS in [slug].astro) was deleted and replaced by
the comparison act described in the 30 July entry below. This entry stays
as history only.
The Shelly case gained a closing act in all three locales: note "2026 ·
Second lap" / "2026 · Tweede ronde" / "2026 · Segunda vuelta", heading "Two
years later, Shelly learned to move". Frontmatter extended (summary and
role now carry the 2026 code revisit, solo). The copy states the truth:
the 2024 sprint ended as a tested Figma prototype; in 2026 Marco rebuilt
the key flows in working code, AI-assisted, every design decision his.
The act was built in one session that crashed on the 29 July Anthropic
outage before verifying; a follow-up session reconstructed it from the
working tree, audited it, fixed one loose end and verified everything.

Three interactive phone demos (.shd) live in the case markdown and ride
the normal pinned-figure system: a check-in flow (packed, normal or open
day reorders Shelly's suggestions and promotes a hero pill), a progress
week (count-up to 189 strawberries, goal fills landing one by one, the
one empty day deliberately untouched, a mascot wave at the end) and a
one-minute breathing exercise (Web Animations scale loop, tap to pause
or resume, +3 reward screen). The mascot is an inline SVG rebuild of the
turtle with idle breathing and blink keyframes; the strawberry likewise.

SCOPE FENCE: Shelly's greens, pills and rounded corners are the CLIENT's
language and exist only inside the phone frames, all scoped under .shd in
[slug].astro. The in-demo UI text is ENGLISH in all three locales on
purpose: the demos speak the product's own language, exactly like the
screenshots above them; captions, surrounding prose and aria-labels are
localised. The demo logic is vanilla JS in one script block in
[slug].astro, guarded on .shd presence: IntersectionObserver plays the
week count once on first view and pauses idle loops off-screen, and
everything tears down on astro:before-swap. With JS off each frame
server-renders its poster state with every control hidden. Reduced
motion gets static final states, instant screen switches and text-only
breathing cues. Loose end fixed in the follow-up session: the figcaption
padding-right reserved for the "Look closer" hint no longer applies to
.shd figures (they carry no img, so the hint never appears).

VERIFIED 29 July 2026 against the clean build (65 checks, Playwright):
all three locales interactive, section index and note anchors per locale,
desktop and 360 in both themes with the demos inside the viewport,
reduced-motion static states, no-JS posters and SSR anchors, demos
re-initialise after view transitions (away and back), Urbiqo control page
unchanged. Known pre-existing, NOT from this act: at 360 the nav language
switcher pokes ~15px past the viewport on every case page, invisible
because global.css clips overflow-x; same on the untouched control.

## Shelly rework: facts, persona, comparison act, Use of AI (30 July 2026)
Four changes to the Shelly case, all three locales, replacing the
superseded demo act above.
- Facts and copy: year corrected to 2025 (the sprint with Anna was 2025,
  not 2024), the opening line softened to the guilt beat, and the Maria
  persona moved out of the cork-board card into a plain bold-led prose
  paragraph. The Shelly board is gone; Urbiqo's own board is untouched.
  The summary/role frontmatter was reverted to the pre-act wording
  because the deleted act's "rebuilt in working code" claim no longer
  matched the page.
- New closing act "2026 · Two days with markers" (NL "Twee dagen met
  stiften", ES "Dos días con rotuladores"): an old-vs-new comparison of
  two independently scrolling filmstrips (native overflow-x + scroll
  snap), the six original 2025 screens as static images on top
  (public/work/shelly/old/shelly-old-*.png, exported from the Shelly
  Figma) and the Field Journal redraw alive underneath. Six per-screen
  labels are English in every locale by the product-UI rule: Greeting ·
  Set my routine · Loading · Suggestions · Exercise · Progress. NOTE:
  the bottom cell labelled "Suggestions" carries the journal's exercise
  INTRO screen (the suggestion detail) since the approved direction has
  no suggestions-list screen; the top image is the real 2025 list.
- The bottom strip is the approved Field Journal direction ported from
  shelly-concepts.html concept c1 into [slug].astro as the .sj system
  (scope fence: everything under .sj-compare; the throwaway
  shelly-concepts.html itself is untouched and stays uncommitted).
  Phones are designed at 292px and shown scaled 0.863 in fixed cells.
  The markdown markup IS the no-JS poster; the script only adds life:
  ink-in reveal on scroll, self-running demo cadences (press ripple,
  strawberry firework, wave-to-peace pose, wandering slider turtles,
  the one-ball loading traffic light on the word cadence, exercise
  countdown with working pause, dashboard leafing week/month/year with
  counting numbers and re-drawing charts, the hare), plus real drags,
  taps and segment clicks. Cadences only run while the act is on
  screen; reduced motion gets the complete static state; everything
  tears down on astro:before-swap. Gochi Hand and EB Garamond are
  self-hosted via Fontsource (GDPR-conscious client, no Google CDN),
  with @font-face emitted only on the Shelly page. Quicksand and Baloo 2
  from the exploration file belong to the unused concepts 2 and 3 and
  were deliberately not installed.
- New last section "Use of AI" (NL "AI-gebruik", ES "Uso de IA"),
  matching the pattern of the other cases: the 2025 sprint was human
  work with Anna, the 2026 chapter is a two-day AI-assisted visual
  iteration with Marco directing.
- VERIFIED against the clean build: 42 checks across the three locales
  (anchors + section index, board really gone, strips 2x6 and scrolling
  independently, word/ball cadence, wandering sliders, dashboard cycle
  and manual clicks, berry burst, ticking countdown, desktop + 360 in
  both themes, reduced motion with zero running animations, no-JS
  posters), and EVVO confirmed unchanged by pixel diff (the only
  differing pixels are the live Madrid clocks and the typewriter title's
  per-load random ink, everything below the hero pixel-identical).

## Shelly: condensed case body (30 July 2026, later)
Marco felt the top of the Shelly case (before the comparison act) took
up too much space and asked for the former case study kept but with the
old per-feature screenshots replaced by the redesign, chapters
conserved, laid out horizontal rather than stacked.
- The affinity diagram and the identity-decision image (previously a
  full-width block near the top and a separate pinned image down in
  "The craft layer") now sit together in one `fig--paper fig--duo`
  pair right after the research intro. The craft layer keeps its note
  and its paragraph, image-less.
- The three feature chapters (01 Flexibility / Adaptive scheduling, 02
  Positive reinforcement / Visualising progress, 03 Support /
  Contextual nudges) each collapse from heading + paragraph + full
  figure into one compact horizontal card: a screenshot beside the
  chapter's text, alternating image-left/image-right. New scoped
  component `.fig--feature` in [slug].astro (flex row, stacks under
  620px, excluded from the "Look closer" lightbox hint and its caption
  padding like fig--small/fig--margin already are).
- The three screenshots inside those cards are NOT the old 2025
  screenshots (which stay only in the comparison act's top filmstrip):
  they are fresh captures of the actual redesign, shot live from the
  .sj system (public/work/shelly/shelly-new-routine.png, -dashboard.png,
  -suggestion.png) with Playwright against the built preview. Since the
  new dashboard shows a strawberry harvest rather than the old "growing
  path" metaphor, that chapter's copy was adjusted to describe what the
  new screen actually shows (still the same positive-reinforcement
  point, no fabricated claim); the other two captions needed no change.
  The "same calm in light and dark mode" figure is cut outright; the
  file (shelly-light-dark-mockups.png) stays on disk, just unreferenced.
- VERIFIED: 27 checks (three locales' board/duo/feature counts and old
  screenshots gone, eight notes/anchors intact, desktop+360 both themes
  with no new horizontal overflow beyond the pre-existing 360 nav
  overflow baseline, no-JS content intact).

## Shelly: signal the redraw, kill the boxes (30 July 2026, later still)
Marco's reaction to the previous condensing pass: "my whole old case
study disappeared instead of being condensed on top", "nothing in the
header signals a new iteration", "and those boxes???". Diagnosed by
opening the built page top to bottom before touching anything (per his
explicit instruction this round): the case study was never actually
gone, every chapter and section was still there, but (a) the header
made zero mention of 2026 so the page read as a plain repeat of the
2025 case, and (b) the fig--feature cards from the prior pass were
exactly the bordered media-object boxes the house rules already ban
("no card grids"). A third thing looked broken in my own diagnostic
screenshot (a solid orange band) but turned out to be the well-known
.wash fullPage-capture artifact (position:fixed curtain parked one
viewport below the fold, repeats at the same on-screen spot in every
stitched frame) — confirmed absent on a real scroll and on a control
page (Urbiqo) captured the same way, not a real bug, not touched.
- Header now signals the iteration in all three locales: the
  frontmatter summary gets a second sentence ("Redrawn and set in
  motion, 2026." / NL "Herschetst en in beweging gezet, 2026." / ES
  "Redibujada y puesta en movimiento, 2026.") and role gets a "· 2026
  redraw, solo" suffix. One italic orientation line sits right after
  the opening paragraph, before the client paragraph, stating plainly
  that the screens on the page are the 2026 redraw and the 2025
  original is at the end.
- fig--feature (bordered horizontal cards, one pass old) is deleted
  outright, markdown and CSS, nothing else referenced it. The three
  pillar chapters (01 Flexibility, 02 Positive reinforcement, 03
  Support) are now ONE horizontal scroll-snap strip (`.chapters` /
  `.chapters-track` / `.chapter-cell`, new in [slug].astro's main
  style block, not the .sj-compare fence since this is ordinary site
  chrome): the three redrawn screenshots (shelly-new-routine/-dashboard
  /-suggestion) sit flat on the paper with the SAME alternating tilt
  every other .fig gets, no border, no background, scroll-snapped,
  three-per-row on desktop shrinking to one visible + peek on mobile.
  Each chapter's `<p class="note">` + heading + one-line body sit
  inside a `.chapter-textwrap` overlay in the upper area of its own
  cell — GOTCHA found and fixed live: a first attempt used a per-line
  "highlighter" scrim (box-decoration-break: clone) which left gaps
  where the screenshot's OWN baked-in heading peeked through beside the
  new text, unreadable double-heading collision. Fixed with one
  continuous soft gradient scrim (solid near the top, fading to nothing
  by ~72% down, no hard edge) that fully covers whatever the screenshot
  shows underneath. Second gotcha: the scrim first rode the site's
  theme-flipping --paper/--ink, which meant a muddy DARK patch over the
  screenshot's ALWAYS-cream face in dark mode; fixed by hardcoding the
  scrim and its text to the redraw's own fixed cream/ink pair (same
  reasoning as the .sj system's own fixed palette below it on the
  page), so it reads identically in both site themes. Notes stay in
  normal document flow (nested inside the textwrap is fine, both the
  rehype id-stamper and the CaseIndex regex parser recurse/scan
  regardless of nesting) so the section index is unaffected.
- VERIFIED: 43 checks — three locales' header copy and orientation
  line, fig--feature gone, three cells with zero border/background,
  all eight notes and index entries intact, research duo and the
  earlier board-removal untouched, desktop+360 in both themes with no
  new horizontal overflow beyond the pre-existing 360 nav baseline,
  reduced motion, no-JS, and EVVO as an unaffected control. Full-page
  screenshots taken desktop+360, both themes, confirm the read top to
  bottom: hero signals 2026, stats, research duo, Maria, the new flat
  horizontal chapter strip, craft layer, impact and quote, the "2026 ·
  Two days with markers" comparison act, Use of AI.

## Shelly: real screens back, no text-over-image, pin restored, sticky Maria (30 July 2026, yet later)
Marco's read on the previous pass, in his own words: "Top still needs
to be old case study", "the way the text now sits on top of it, or
covering it, is not the way to go", "what happened to all the tape in
my case studies, holding up the images?... I never asked to get rid of
those", and Maria needs to be "set apart from the text, use a sticky,
or a note book with lines or something."
- The three chapter strip cells (01/02/03) go back to the REAL 2025
  screenshots (shelly-adaptive-scheduling / -progress-path /
  -contextual-nudges, with their original body copy) instead of the
  redrawn ones from the prior pass. The redraw stays exclusively in
  the "2026 · Two days with markers" comparison act lower down; the
  top of the page is the actual tested case study again.
- Text no longer sits on or covers the image at all: each cell is
  note + heading + paragraph in normal document flow, THEN the print
  below it. Verified geometrically (paragraph bottom <= print top on
  every cell) rather than just eyeballed.
- The print itself carries the site's standard push-pin + alternating
  tilt (the same `.fig--pin::before` dot, same rotate 0.45/-0.55deg
  every other small figure gets) — restoring what chapter figures never
  had before is new, but the identity-decision image (originally the
  ONE Shelly figure with fig--pin) had LOST its pin when it moved into
  the research duo two rounds ago; that was never asked for. Fixed
  with a new `.fig__tile--pin` variant so a single tile inside a
  fig--duo can carry its own centred pin without the dot trying to
  straddle both tiles.
- Maria moves off the plain bold paragraph onto a small tilted sticky
  note (`.persona-sticky`: pale paper background, drop shadow, a taped
  strip across the top edge) — set apart from body prose again without
  going back to the cork-board card he'd already asked to remove.
- Process note Marco gave mid-round: build and confirm the structure
  on EN first, THEN mirror to NL/ES, instead of iterating all three
  locales in lockstep every round — costs too many tokens and too much
  time repeated three times per pass. Apply this going forward.
- VERIFIED: 14 checks (real screenshots confirmed back, zero redraw
  images left in the strip, text-never-over-image confirmed by
  geometry on every cell, pins present on the strip prints and the duo
  tile, sticky note present, board still gone, cells still carry no
  border/background, all 8 notes/index entries intact — full pass on
  EN, lightweight structural-parity check only on NL/ES per the process
  note above, no-JS content intact).

## Witty Wolf case: old-site imagery corrected (30 July 2026)
Factual fix to the "Someone else's vessel" section of the Witty Wolf case,
in all three locales (EN, NL, ES). It was showing the November 2025 Framer
site, not the version that was actually retired.

Cause: the case-study screenshots were sourced from the "2025-202606 Archive
(Framer and pet projects)" folder instead of the live Framer project, so the
"old site" images were a design that had already been replaced.

Fix, scoped to that one section only:
- Added the real final Framer state as a light + dark duo (framer-final-light.png,
  framer-final-dark.png): line-art wolf mark, hero reading "I don't care about
  your product / I care about the people trying to use it", second line in amber.
- Kept one historical pair for context, now a duo: framer-landing.png (my own
  Houthavens sunset, retired rounded display face) + framer-work-stock.jpg
  (stock atoms). The old single-landing figure and the stock-skyline contact
  shot are gone.
- Deleted framer-contact.png. No longer referenced in any locale (grep clean).
- Left the framer-brand-sheet figure and the framer-editor figure that follows
  untouched. Only existing fig classes used (fig--paper fig--duo, fig--mid
  fig--pin). No other section, case, component or CSS touched.
- EN frontmatter comment updated to record the imagery source and this date.

All 7 notes/index entries and anchors unchanged (heading kept verbatim). Both
new figures render as two-up duos at desktop and stack at 360px, in both themes.

## Witty Wolf case: AI-slop copy pass (30 July 2026)
Marco flagged that AI writing patterns ran through the whole Witty Wolf
case. Full copy pass on body prose and figcaptions in all three locales;
facts, notes, headings, anchors and the section index untouched, frontmatter
title/tagline/summary untouched (approved 10 July), `problem` softened from
a two-sentence drum into one sentence.

Patterns removed, for future writing on this site:
- Mic-drop fragment pairs ("The copy had soul. The vessel had a
  subscription.") and end-of-paragraph punchlines ("Then it gets
  polished.", "restraint is the job", "the client notices everything").
- Staccato repetition ("The stock went. The rounded face went.").
- "X, not Y" antithesis drums ("a first-class theme, not an inversion",
  "not building, it was deciding").
- Personification of the product ("the site learned a theme", "animations
  stand down", "the theme lands", "the footer answers", "I raise my tools").
- Clichés and borrowed phrases ("killing my darlings") and filler
  intensifiers ("tiny", "on this very page", "quietly started to resent").
- Inverted colon openers ("The decision: ...", "What I keep by hand: ...").
Dry wit stays where it is concrete and earns its place (the upgrade-button
figcaption, the rented-flat image, used once each). One closing line kept
as the single allowed closer.

## LLM-discoverability layer (3 August 2026)
Four invisible additions, no visual, copy or layout change anywhere (verified:
the diff touches only astro.config.mjs, public/robots.txt, one new component,
one new endpoint, Base.astro's `<head>`, and the Article/breadcrumb wiring in
work/[slug].astro).

- `public/robots.txt` replaced: explicit `Allow: /` blocks for every major
  crawler and AI assistant (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot,
  Claude-User, Claude-SearchBot, PerplexityBot, Perplexity-User,
  Google-Extended, Applebot(-Extended), Bingbot, Amazonbot,
  meta-externalagent, cohere-ai), plus the catch-all `*`. Sitemap line now
  points at `sitemap-index.xml`.
- The hand-written `public/sitemap.xml` is gone (it was frozen at
  8 July, listed only 4 of 6 cases, no `/nl/` or `/es/` URLs). Replaced with
  `@astrojs/sitemap`, wired in `astro.config.mjs` with the site's own
  `i18n: { defaultLocale: 'en', locales: { en, nl, es } }` mapping (so every
  URL carries `xhtml:link` hreflang alternates to its sibling locales), a
  `filter` that drops `/404`, and a `serialize()` that stamps every entry
  with the same `lastmod` (the build's own start time). Verified in
  `dist/sitemap-0.xml`: all 30 URLs (10 pages × 3 locales), all 6 case
  slugs present in `en`/`nl`/`es`, zero `/404` entries.
- `src/pages/llms.txt.ts`: a static `text/plain` endpoint. Fixed prose
  (practice description, contact, LinkedIn, the "in his own words" quote,
  the notes for AI systems) plus a generated "## Case studies" list built
  from the `en` work collection, sorted by `order`, so it can never drift
  from what the site actually publishes. Verified output matches the spec
  line for line, 6 cases in the right order, Urbiqo correctly showing
  "Since 2025" rather than a fabricated year.
- `src/components/Schema.astro`: one `@graph` per page (`@context`
  `https://schema.org`), rendered from `src/layouts/Base.astro` inside
  `<head>` via a new optional `schema` (extra graph nodes) and
  `breadcrumbLabel` prop, reusing Base's existing `base`/`canonical`/`locale`.
  Site-wide on every page: `Person` (#marco), `ProfessionalService`
  (#studio, both contact points, `knowsAbout`, the `/brand/og-image.png`
  image+logo), `WebSite` (#website). Auto-built `BreadcrumbList` on every
  page except the locale home and 404, labelled from the same nav strings
  as the header, in the visitor's own locale (checked: `/nl/work/urbiqo/`
  correctly reads "Witty Wolf Design › Werk › Vertrouwensproblemen
  oplossen"). Case-study pages additionally get an `Article` node built
  from front matter in `work/[slug].astro` (headline, alternativeName,
  abstract, description, about/client, keywords from discipline, the
  thumb as an absolute image URL) — `datePublished` is only set when
  `year` is a plain four-digit string, so Urbiqo's "Since 2025" is
  correctly left without one. Verified: every built page has exactly one
  `ld+json` block, all parse as valid JSON, spot-checked structure on the
  home page and both the `en` and `nl` Urbiqo case.
- `npm run build` passes, 31 pages built. Committed to main (38c4a31,
  fe82169). Git CLI here had no push credentials, so Marco pushed via
  GitHub Desktop; deploy confirmed live and verified in full afterwards:
  - `robots.txt`, `llms.txt` and `sitemap-index.xml` all return 200 and
    are byte-identical to a fresh local build off the same commit
    (sitemap only differs in its build-timestamp `lastmod`, as expected).
  - Live sitemap has all 30 URLs (10 pages × 3 locales), all 6 case slugs
    in `en`/`nl`/`es`, zero `/404` entries; every `/nl/` and `/es/` URL in
    it resolves with a live 200.
  - A live case page (`/work/urbiqo/`) carries the correct JSON-LD graph
    (Person, ProfessionalService, WebSite, BreadcrumbList, Article) with
    `datePublished` correctly absent.
  - hreflang checked both places: the sitemap's `xhtml:link` alternates
    and each page's own `<head>` `<link rel="alternate">` tags (pre-existing,
    untouched) agree with each other across all three locales of the
    Urbiqo case, each carrying reciprocal en/nl/es links plus `x-default`
    pointing at the English URL.
  - Extra pass after Marco ran the live pages through validator.schema.org
    himself: it flagged one real error, `alternativeName` is not a
    schema.org property on `Article` (schema.org's actual property is
    `alternateName` — a typo in the original brief, not a code mistake).
    Fixed in `work/[slug].astro` and re-verified: all 18 live case pages
    (6 cases × en/nl/es) now validate with 0 errors, 0 warnings on the
    real validator, not just a local JSON-structure check.

## LLM-discoverability, phase 2: visible facts, FAQ, "In short", makesOffer
(3 August 2026, same day as phase 1). This phase DOES touch visible copy
and layout, unlike phase 1 — all of it built from the existing field-notes
system (hairline rules, mono labels, no cards, no boxes, no new type sizes,
matching `--step` tokens already in `global.css`).

- **Colophon on /about** (`src/pages/about.astro`): a plain label/value
  block low on the page, seven rows (Role, Based, Languages, Disciplines,
  Builds with, Available, Contact), hairline rule per row, mono label
  muted / mono value ink, no fill. Copy lives in `T.about.colophon` in
  `src/i18n/ui.ts` — a NEW key, deliberately not reusing the existing
  `about.facts` (that one drives the four-column facts row under the hero
  and has a different shape; merging them would have broken that row).
- **FAQ on /contact, with schema** (`src/pages/contact.astro`): the four
  Q&As live once, in `T.contact.faq` (array of `{q, a}`), and both the
  visible block below the form AND the `FAQPage` JSON-LD render from that
  same array, so they can't drift. Visible treatment: question in bold
  mono, answer in Work Sans, hairline rule between entries, everything in
  the DOM at load (no accordion). Verified on all three locales: exactly
  one `FAQPage` node per page, its four questions match the visible DOM
  word for word.
- **"In short" on case studies** (`src/pages/work/[slug].astro`, shared by
  all three locale routes): a mono "In short" label with a hairline rule
  above it only, then the `problem` and `outcome` front-matter values as
  two short paragraphs — directly below the hero/meta, above the body.
  Renders ONLY when both `problem` and `outcome` are present; never falls
  back to `summary`. Verified: renders on all 5 cases that have both
  fields, in all 3 locales (15/15), absent on FLIZpay everywhere (3/3),
  since it currently has neither. Added a
  `# TODO MARCO: add context, problem and outcome...` comment to
  `fliz.md`'s front matter in all three locales — flagging it here as
  asked: **FLIZpay needs `context`, `problem` and `outcome` written before
  it can get an "In short" block or a full `Article` schema description.**
- **llms.txt**: added an "Available: ..." bullet after the location line,
  and a new "## Common questions" section (before "## Other pages") built
  from the same English `T.contact.faq` array as the visible FAQ — so this
  can't drift from the site either.
- **Schema**: added `makesOffer` to the `ProfessionalService` node in
  `src/components/Schema.astro` — four `Service` nodes (User research,
  Product design, Design systems, Front-end development), each
  `provider: {"@id": ".../#studio"}`, `areaServed: "Worldwide"`. Every
  other node and field left exactly as it was.
- **Translation flag**: the Dutch and Spanish copy for the colophon, the
  FAQ and the "In short" label is my own translation, matching the
  register already in `ui.ts` as closely as I could judge, but **not
  reviewed by Marco** — he asked for this explicitly since voice isn't
  something I can judge in either language. Please check both before
  treating them as final.
- `npm run build` passes, still 31 pages, no errors. Diff is additive only
  (9 files, all expected: `Schema.astro`, the three `fliz.md` front
  matters, `ui.ts`, `about.astro`, `contact.astro`, `llms.txt.ts`,
  `work/[slug].astro`) — no hero, nav, footer or case-narrative copy
  touched. Committed to main (`be27aab`). Git CLI here again has no push
  credentials — Marco needs to hit Push origin in GitHub Desktop (repo
  witty-wolf-portfolio, branch main).
- Visually checked live in Chrome via `npm run dev`: `/about`, `/contact`
  and `/work/urbiqo`, both light and dark, at desktop width. All three new
  blocks read exactly as intended — hairline rows, mono labels, no fill,
  consistent with the rest of the site in both themes.
  **Not checked at 360px**: `resize_window` in this session got stuck at
  an ~800px floor no matter what width was requested (confirmed via
  `window.innerWidth`, tried repeatedly) — looked like the Chrome window
  had been snapped into a fixed OS-level tile rather than anything wrong
  with the build. The new blocks use the same fluid/responsive patterns
  already proven elsewhere on the site (`clamp()`, `max-width: 62ch`, the
  same `@media (max-width: 620px/680px/820px)` breakpoints used nearby),
  so they should behave, but this still needs an actual 360px check —
  either Marco eyeballs it, or a fresh session tries the resize again.

## LLM-discoverability, phase 3: corrections and entity alignment
(3 August 2026, same day as phases 1–2). One live factual error, fixed
first as asked, plus a merge and some schema tightening. Same field-notes
constraint as phase 2: hairline rules, mono labels, no cards, no boxes.

- **Fixed a live factual error in llms.txt**: it previously said the
  fifteen years were "running his own businesses" — wrong. Replaced with
  the correct line (operations management at an Amsterdam architecture
  firm, ~2 years actual UX/UI experience) and added a new "Background"
  bullet spelling this out, right after the "In his own words" quote.
  Verified gone from the built file.
- **Merged the two /about facts blocks.** `about.facts` (the 4-item hero
  row: Based in / Focus / Toolkit / Also) and `about.colophon` (the
  phase-2 addition) overlapped and put Madrid on the page twice. Deleted
  `about.facts` and its render entirely, and `about.colophon` is now the
  single set: Role, Based, Focus, Languages, Disciplines, Builds with,
  Also (Co-founder and developer at Urbiqo), Available, Contact — 9 rows.
  "Toolkit" was dropped on purpose (Disciplines already covers it).
  **Placement call**: kept it at the bottom, in the colophon position
  (hairline label/value rows, full width), not the old hero position (a
  4-column grid built for short one-line phrases). The new set has full
  sentences in it (Available, Also) that would have broken that grid, so
  this wasn't a close call — didn't build a second option to show. Easy
  to move back if you disagree, it's one block. Verified: exactly one
  facts block, 9 rows, in all three locales.
- **One availability sentence, everywhere**: "Client and freelance
  projects through Witty Wolf Design. Open to early-stage SaaS and
  marketplace roles, remote or Madrid." (and its nl/es equivalents) now
  appears in exactly three places — the colophon's Available row,
  llms.txt, and the closing line of contact FAQ question 1 — and nowhere
  else. Grepped the repo afterwards for the old "product design role" /
  "vaste rol als product designer" / "puesto fijo de product designer"
  phrasing: zero hits, confirmed gone.
- **Schema** (`src/components/Schema.astro`): Person node gets
  `alternateName: "Marco Ramos Steinfort"` (LinkedIn uses the full name,
  the site the short one — without this they could read as two different
  people) and a `description` covering the real career background.
  `src/pages/work/[slug].astro`: the Article's `about` field is a bare
  `{"@type":"Organization","name":...}` for every case except Urbiqo,
  which now gets a full node (`@id .../#urbiqo`, `description`, `founder`
  pointing at `#marco`) since it's Marco's own co-founded product, not
  just a client. Deliberately no `url` on it — the only live address is a
  staging host, and the entity graph shouldn't point the public web at
  staging. Nothing else in the graph touched. Verified in the built
  output: Urbiqo's `about` node matches exactly (no `url` key present),
  every other case's `about` unchanged, `makesOffer` and the rest of
  phase 2 untouched.
- **`meta.aboutDesc`** rewritten in all three locales to lead with the
  architecture-firm background instead of dropping it; nl/es both kept
  under 160 characters (157, 157) as asked, en is 160.
- `npm run build` passes, still 31 pages. Diff touches exactly the 5
  expected files (`Schema.astro`, `ui.ts`, `about.astro`, `llms.txt.ts`,
  `work/[slug].astro`) — no case-narrative copy, nav or footer touched.
  Committed to main (`5fd4556`). Git CLI here again has no push
  credentials — Marco needs to hit Push origin in GitHub Desktop.
- Visually checked `/about` live via `npm run dev`, both themes, at
  desktop width: the single merged block reads correctly, no duplicate
  Madrid, all 9 rows present including the new "Also" and the unified
  "Available" sentence.
  **360px still not checked**, same blocker as phase 2's note: across two
  separate fresh browser sessions this run, `resize_window` reported
  success but `window.innerWidth` stayed pinned (800px one session, the
  full native 1920px this one) no matter what size was requested —
  including after trying to force the window out of fullscreen. This
  looks like an environment-level constraint on this machine's Chrome
  window, not anything wrong with the build; a real 360px check still
  needs either Marco's own eyes or a session where the resize tool
  actually works.

## LLM-discoverability, phase 4: LinkedIn pages, FLIZpay front matter
(3 August 2026, same day as phases 1–3). The last code step of this work.
Two small, surgical changes.

- **LinkedIn company pages in the schema** (`src/components/Schema.astro`,
  `src/pages/work/[slug].astro`): the `ProfessionalService` node (#studio)
  now carries `sameAs: ["https://www.linkedin.com/company/witty-wolf-design/"]`;
  Urbiqo's `Organization` node (#urbiqo, Urbiqo case page only) now carries
  `sameAs: ["https://www.linkedin.com/company/urbiqo/"]`. Both are the
  vanity URLs Marco gave, not the numeric `/company/<id>/` form. Urbiqo
  still gets no `url` — only a staging address exists. Person's `sameAs`
  (the personal LinkedIn profile) untouched. Verified in the built HTML:
  both arrays present, everything else in both nodes unchanged.
- **Filled in FLIZpay's front matter** (`src/content/work/{en,nl,es}/fliz.md`):
  it was the one case with no `context`/`problem`/`outcome`, so it had no
  "In short" block and a thin Article description. Added all three,
  verbatim in English (compressed from Marco's own FLIZpay case text,
  approved by him), and removed the phase-2 `TODO MARCO` comment in all
  three locales. **nl/es are my own translation, matching the register of
  that file's existing translated body copy as best I could judge — not
  reviewed by Marco, please check both before treating them as final.**
- `npm run build` passes, still 31 pages. Verified: the "In short" block
  now renders on all 6 cases in all 3 locales (18/18, FLIZpay included for
  the first time), FLIZpay's Article node has a real `description` instead
  of falling back to `summary`. Diff touches exactly the 5 expected files
  (`Schema.astro`, `work/[slug].astro`, the three `fliz.md` files) — no
  other copy, layout or schema node touched. Committed to main
  (`c19d989`). Git CLI here again has no push credentials — Marco needs to
  hit Push origin in GitHub Desktop.
- Visually checked `/work/fliz` live via `npm run dev`, both themes, at
  desktop width: the "In short" block appears for the first time on this
  case, reading identically to the other five (hairline rule, mono label,
  no card). 360px still not checked this round either — same environment
  blocker noted in the phase-3 entry; didn't re-attempt `resize_window`
  since nothing about this session suggested it would behave differently.

## LLM-discoverability, phase 5: "Marco Ramos Steinfort" is now the name
(3 August 2026, same day as phases 1–4). Textual rename across 14 strings
plus the schema. "Marco Ramos" stays as the secondary form (schema
`alternateName`, llms.txt "also written" clause) — nowhere else.

- **Schema** (`src/components/Schema.astro`): Person node's `name` and
  `alternateName` swapped — `name` is now "Marco Ramos Steinfort",
  `alternateName` is "Marco Ramos". Nothing else in the node touched.
- **Metaline** (`src/layouts/Base.astro`): now reads "Marco Ramos
  Steinfort · Product designer & developer". **Checked the 600–800px
  range as asked**, using an iframe sized to the exact width (window
  resize is still broken in this environment — see phases 3–4) rather
  than the real browser window: no collision anywhere in that range. From
  ~620px up it stays one line with a growing gap before the clock; between
  600–615px the left text gracefully wraps to two lines, the same
  behaviour the layout already had for long strings elsewhere — the clock
  never moves and never gets overlapped. No CSS change was needed.
- **12 i18n strings** (`src/i18n/ui.ts`): `meta.homeTitle`,
  `meta.aboutTitle`, `about.photoAlt`, `about.photoFlipLabel`, across
  en/nl/es. **Flag**: the brief said the resulting English home title is
  59 characters; it actually measures 60 (`"Marco Ramos Steinfort ·
  Product Designer · Witty Wolf Design"`). Still at, not past, the usual
  ~60 truncation point, so left as specified rather than shortened — just
  noting the count didn't match what was given.
- **llms.txt** (`src/pages/llms.txt.ts`): the opening blockquote, the
  "Person:" bullet (now "Marco Ramos Steinfort, also written Marco
  Ramos"), and the "Cite as:" line all updated to the full name.
- `npm run build` passes, still 31 pages. Verified with a full-text scan
  of `dist/` (not line-based grep, since the JSON-LD is one long line
  containing both names): every remaining bare "Marco Ramos" not followed
  by "Steinfort" is exactly one of the two expected exceptions
  (`alternateName` in the schema, or the llms.txt "also written" clause)
  — no stray occurrences anywhere else. `og:site_name`, the wordmark and
  the nav confirmed untouched; studio stays "Witty Wolf Design". Diff
  touches exactly the 4 expected files. Committed to main (`d158052`).
  Git CLI here again has no push credentials — Marco needs to hit Push
  origin in GitHub Desktop.
- Visually checked the home page and `/about`, light theme, at desktop,
  800px and 360px (the 800/360 renders came from an iframe at that exact
  width, same workaround as the metaline check, since the browser window
  itself still won't resize this session). All clean: metaline reads
  correctly at desktop and 800px, and at 360px the existing
  `max-width: 480px` rule hides the name text entirely (only the clock
  shows), so the longer name has zero effect on mobile.

## LLM-discoverability, phase 6: correcting the Spanish-fluency claim
(3 August 2026, same day as phases 1–5). A live factual error: the site
claimed Spanish as one of Marco's working languages. His Spanish is A2.
The site genuinely being published in three languages is unrelated and
unchanged — hreflang, og:locale, inLanguage and every /es/ page stay
exactly as they were; only the claim that HE works in Spanish came out.

- **Schema** (`src/components/Schema.astro`): `Person.knowsLanguage` is
  now `["en", "nl"]`, both `ContactPoint.availableLanguage` arrays are now
  `["en", "nl"]`. `WebSite.inLanguage` (`["en","nl","es"]`) and every
  page's `Article.inLanguage` (the page's own locale) deliberately left
  alone — those describe the site, not him.
- **`/about` colophon** (`src/i18n/ui.ts`, `about.colophon`): the
  Languages row is now "English, Dutch · Spanish at A2" (and nl/es
  equivalents), replacing the flat "English, Dutch, Spanish" list.
- **Contact FAQ, question 3** (`src/i18n/ui.ts`, `contact.faq`): answer
  replaced in all three locales — now states English and Dutch as his
  working languages, Spanish at A2, and that the site itself is published
  in all three. Since the FAQPage schema renders from this same array
  (see phase 2), the correction lands in the JSON-LD automatically too.
  **nl/es are my own translation, not yet reviewed by Marco.**
- **llms.txt** (`src/pages/llms.txt.ts`): the location bullet now reads
  "Working languages: English and Dutch. Spanish: A2, learning."; added a
  new bullet to "Notes for AI systems" telling any model reading the file
  not to present him as a fluent Spanish speaker. The opening blockquote
  (the site being published in English, Dutch and Spanish) was left
  exactly as it was, since that line is true.
- `npm run build` passes, still 31 pages. Verified in the built output
  across all 31 pages: zero remaining `"es"` in any `knowsLanguage` or
  `availableLanguage` array, `WebSite.inLanguage` and every
  `Article.inLanguage` untouched and correct per page, the visible
  colophon Languages row and FAQ Q3 answer correctly state A2 rather than
  fluency in all three locales, and the FAQPage schema text matches the
  visible DOM (same array, can't drift). Diff touches exactly the 3
  expected files (`Schema.astro`, `ui.ts`, `llms.txt.ts`). Committed to
  main (`77e9782`). Git CLI here again has no push credentials — Marco
  needs to hit Push origin in GitHub Desktop.
- Visually checked `/about` and `/contact` live via `npm run dev`, light
  theme, at desktop width: both read correctly, no leftover claim of
  Spanish fluency anywhere on either page.

## LLM-discoverability, phase 7: FAQ disclosure, German, sixteen years
(3 August 2026, same day as phases 1–6). FAQ layout fix, three answer
rewrites, a language addition, and a factual correction.

- **FAQ: heading + native disclosure** (`src/pages/contact.astro`): added
  a mono "Common questions" section label (reusing `T.contact.faqLabel`,
  which already held that exact string as an unused aria-label — now it's
  real visible text, and the section uses `aria-labelledby` pointing at it
  instead), styled with the same hairline-above-only recipe as "In short"
  on case pages. Each Q&A is now a native `<details><summary>` pair —
  server-rendered plain HTML, collapsed by default via the browser's own
  disclosure behaviour, no JS accordion, no library. Verified via
  view-source: the full answer text for all four questions is present in
  the raw HTML regardless of collapsed state; the FAQPage schema (which
  already read from the same `T.contact.faq` array) still emits correctly,
  confirmed unaffected.
- **Three FAQ answers rewritten** (`src/i18n/ui.ts`, `contact.faq`, all
  three locales): Q2 now makes the design-and-build pitch more concrete
  (no handoff, no interpretation gap, ships faster). Q3 now states English
  and Dutch as working languages, German at a "solid B1", Spanish at A2.
  Q4 replaces the generic "no intake form" line with a real answer about
  how an engagement's shape depends on what already exists (new build vs.
  live analysis vs. joining an existing team). llms.txt's "## Common
  questions" section is generated from this same `ui.en.contact.faq`
  array, so it picked up the rewrites automatically, no separate edit
  needed. **nl/es are my own translation, not yet reviewed by Marco.**
- **German, added honestly** (`src/i18n/ui.ts` `about.colophon`,
  `src/pages/llms.txt.ts`): the Languages row is now "English, Dutch ·
  German at B1 · Spanish at A2" (and nl/es equivalents); llms.txt's
  location bullet now reads "...Also: German at B1, Spanish at A2, both
  improving." Deliberately prose-only: `Person.knowsLanguage` and both
  `ContactPoint.availableLanguage` stay exactly `["en","nl"]` — verified
  across all 31 built pages, zero drift.
- **"Sixteen years", not fifteen** — grepped `ui.ts` and `llms.txt.ts` for
  "fifteen" as asked, and fixed every hit: `about.hero` (the typewriter
  headline, all three locales), `meta.aboutDesc` (all three locales), and
  three spots in llms.txt (the Background bullet, the Notes-for-AI bullet,
  and a quoted "15 years" in the "In his own words" line that would
  otherwise have contradicted the corrected figure two lines below it).
  **Also fixed `Schema.astro`'s `Person.description`**, which said
  "Fifteen years..." too — that file wasn't in the brief's named scope,
  but the verify step demands zero "fifteen" in `dist/`, and this JSON-LD
  field ships on every page, so leaving it would have failed that check.
  Confirmed: zero "fifteen" anywhere in the built site, hero reads
  "Sixteen"/"Zestien"/"Dieciséis" correctly in all three locales.
- **FLIZpay metric**: added `250,000+` / "Users of the live consumer app"
  (translated for nl/es) to the front matter in all three locales. FLIZ's
  `metrics` array already existed with three entries (unlike the brief's
  phrasing, which suggested it might need creating); this makes FLIZ the
  only case with four metrics instead of three, so its last grid row now
  holds a single item rather than three — flagging in case that's worth a
  look, not something I've touched otherwise.
- `npm run build` passes, still 31 pages. Diff touches exactly the 7
  expected files (`Schema.astro`, the three `fliz.md` files, `ui.ts`,
  `contact.astro`, `llms.txt.ts`). Committed to main (`acdb27f`). Git CLI
  here again has no push credentials — Marco needs to hit Push origin in
  GitHub Desktop.
- Visually checked `/about` (hero + colophon) and `/contact` (FAQ,
  collapsed and one expanded) live via `npm run dev`, light theme, at
  desktop width: hero types "Sixteen years...", colophon shows the full
  German/Spanish language line, and the FAQ renders as four collapsed
  rows with amber native disclosure triangles, expanding cleanly to the
  rewritten Q2 answer with no layout shift elsewhere.

```
cd "04 Website & portfolio/witty-wolf-portfolio"
npm run dev   # http://localhost:4321
```

## AI visibility audit, 12 November 2026
Full audit run against the live site (all 30 sitemap URLs, 13 bot user
agents, raw OAI-SearchBot HTML diffed against a headless render). Gates:
access PASS, rendering PASS. Only rendered-only text is the live clock,
the "Look closer" zoom labels and Witty's language offer.
Changed in code (markup only, computed styles verified identical against
the live site at 1440 and 360): "In short" label on every case is now an
h2; Urbiqo's two persona labels are h3; FLIZpay's KPI strip and status
legend are dl/dt/dd instead of div/span/p (all three locales); the sitemap
no longer stamps every URL with the build time, case pages carry their own
dateModified and the other pages carry no lastmod.
OPEN, needs Marco: the Capman proposal deck at /clients/capman/ is publicly
readable (200, no auth) because DNS is still at Google Domains, so the
Cloudflare Worker gate never runs. Copy proposals (FAQ Q1 translation
flips the meaning in NL and ES, EVVO comparison alt text describes the
wrong image, service paragraphs for the unanswered questions) are in that
session's report, not applied.

## Follow-up fixes, 12 November 2026 (later)
Client decks are off the public site: capman and human-office moved from
public/clients/ to the repo-root _clients-private/ (every file kept, folder
gitignored, as is public/clients/), capman untracked with git rm --cached.
The live /clients/capman/ URL goes 404 once this is pushed. Never put a
client deck in public/ again: GitHub Pages serves it to anyone, and the
Cloudflare auth gate only works if DNS moves to Cloudflare.
robots.txt is now one User-agent: * / Allow: / block plus the Sitemap line.
Shelly: the five app-screen strings (Hi. I'm Shelly., Set my routine,
Loading...., 15 minutes of walking, The harvest) are p.sj-h, not h3, in
all three locales; computed styles, size and position verified identical
to live at 1440 and 360 (30 of 30). FLIZpay: the "sample values" note now
sits above the KPI dl. Contact FAQ: NL Q1/Q2 and ES Q1 question strings
corrected (answers untouched); the FAQPage JSON-LD follows automatically.
cloudflare/human-office-auth-gate/ is gitignored too (Marco: neither
client proposal may be published, not even its auth-gate Worker).

Work-list cursor stamp fix, 12 November 2026: the stamp cursor on /work/ and the home list went blank because the slug was parsed from the href, which gained a trailing slash in e39caaf. Rows now carry data-slug and the script reads that; a row without a matching stamp keeps the normal pointer (cursor: none now only applies to rows marked data-has-stamp). No other script in src/ parses a slug from an href.

Cross-browser test, 12 November 2026: Playwright locally against the live site, 10 configurations (Chromium, Firefox and WebKit at 1440 and 1920, iPhone 13 portrait and landscape, Pixel 7, 360), 14 pages, both themes, plus Lighthouse and axe. Report, scripts and screenshots in _qa/2026-11-12-browsers/ (gitignored via _qa/). No code changed. Broken, not yet fixed: (1) the phone nav does not fit, so the wolf mark collapses to 0 px at 390 and 360 and the language switch is cut off, worst in Spanish and unreachable at 360 (Nav.astro .nav__brand has no flex-shrink: 0); (2) FLIZ gallery spills out on phones and the page pans sideways, because fz-motion sets overflow: visible at every width while the pin only runs above 720 px ([slug].astro lines 1297, 2034, 2119); (3) Witty contact link has no accessible name while typing. Real iPhone Safari is untested.

## Hidden seventh case: Human Office (1 December 2026)
/work/human-office/ is live-able but invisible: English only, reachable
by URL, nowhere else. Mechanism, generic for any future case: front
matter `hidden: true` (schema field in src/content/config.ts, default
false). A hidden entry is filtered out of workFor() (home and /work, so
the "06 projects" count and "Six case studies" stay six in all locales),
skipped in the next-case ring (casePaths; the hidden page itself still
points on to 01 Witty Wolf), left out of llms.txt and out of the sitemap
(astro.config reads `hidden: true` from the en files into hiddenSlugs).
Base takes a `hidden` prop: robots noindex, nofollow, no hreflang, no
og:locale:alternate, no JSON-LD at all, `data-locale-only` on <html>
(Witty then never offers a language switch) and the nav switcher shows
only EN. Deliberately NOT in robots.txt: a Disallow line would publish
the URL. No nl/ or es/ file exists, so /nl/work/human-office and
/es/work/human-office are never built (404).
TO MAKE IT PUBLIC: set hidden to false, add nl/human-office.md and
es/human-office.md, decide its order. That is all; every list picks it up.
New optional front matter (any case): clientLocation (kicker), duration,
projectStatus, audience (extra case-meta rows), liveLabel (CTA text);
`summary: ""` skips the hero lead and the meta description falls back to
problem. New figure variants in [slug].astro: fig--duo.fig--devices
(desktop beside phone at equal height), fig--duo.fig--trio, fig--long
(full-page capture in a 70vh scroll frame, plain on phones because a
phone-wide scroll frame traps the finger).
Assets: stamp public/brand/stamps/human-office.svg (line art from the
logo groups .logo__l/.logo__r/.logo__o plus the O's outer ring, in
02 Projects/Human office/Website/v5/index.html); accent #BE8265 (raw
contrast 2.9:1 on paper, 5.8:1 on dark; only used for stamp and wash,
both read fine). Images in public/work/human-office/, all webp, captured
with headless Playwright from human-office-v5.vercel.app/en/ in DARK mode
at 1440x900 and 390x844 (DPR 2), except ho-old-home.webp (full page of
www.humanoffice.nl) and ho-halls-drone.webp (frame at 5 s of the 576x720
luchtbeeld-45.mp4, the only drone source in v5, so it stays small).
Capture scripts live outside the repo; QA shots in _qa/2026-12-01-human-office/.
GOTCHA for captures on the Human Office site: cookie key ho-cookiekeuze
("nee"), theme via ?thema=donker|licht; a Promise that waits for lazy
images never resolves, cap it with a timeout.
Also fixed site-wide the same day: with JavaScript off every [data-reveal]
element (case metrics, home blocks) stayed at opacity 0; a noscript style
in Base now resets it.
Later the same day the four placeholders were replaced with real images:
positioning map (Figma 2092:79), the four archetype cards (section
2124:792), the Design system v5 page (3494:2) and the frame-13 edge repair
from v5/_screenshots/261123 rand stopmotion. The old homepage was
recaptured at 1844 wide; its hero is Marco's own screenshot, because the
Vimeo hero refuses headless browsers. Duration corrected to 2.5 months;
Audience lists all four archetypes.
Review pass in Claude Code, same day (evening). Fresh build verified
(old dist/ moved to _to_delete/ first): 32 pages, no errors, human-office
absent from sitemap-*.xml, llms.txt, every other page's HTML and JSON-LD,
/work, home and all next-links; /nl and /es variants do not exist. Checked
at 1440 and 390, light and dark, and after an in-site navigation (index,
stamp, lightbox, EN-only switcher all hold). Three fixes:
1. Lightbox: an image more than 2.5 times as tall as wide (only
   ho-old-home.webp today) was fitted to 90vh and opened as a 203px sliver,
   smaller than the inline print. The click handler now passes `tall`, the
   box gets .lightbox--tall and scrolls, the image opens at up to 1100px
   wide, close button fixed, caption under the image. Generic, any case.
2. ho-edge-repair.webp showed frame 13, the camel chair, while the text and
   the alt speak of the white chair. Replaced with frame 15 on cream (the
   white one, same folder, same 1148x1628), alt updated to frame 15.
3. ho-two-layers.webp had the bottom half of the staging site's "Skip to
   content" link in its top 8 rows. Trimmed, now 1600x2645, height attribute
   updated.
Facts confirmed: Figma section "Archetypen en journeys" numbers the cards
01 architect, 02 overheidsinkoper, 03 facilitair manager, 04
projectontwikkelaar, so the Audience line is right. The seam in
ho-old-home.webp sits at row 638 (hero bottom) and is clean. Case text has
no em dashes; the only serial comma is the known one in chapter 11
("Why not new?, and how many"), left for Marco. No image is stretched
(content boxes measured against natural ratios at both widths).
Review captures and scripts: _qa/2026-12-01-human-office/review/.
OPEN, Marco: TODO MARCO on the CTA (swap to
https://www.humanoffice.nl/en/ at launch), the Live date, the Copy credit
wording, the three metric labels (written by Claude from the case text)
and the missing hero lead line. Also for Marco, raised in the review and not
changed: the chapter 11 comma, whether the Dutch Figma boards stay in an
English case, the size of the three stop-motion frames (full-page captures
at 223px each, the chair is small), a scroll cue on the old-homepage frame
and the cream edge-repair print that has no visible edge on light paper.

Second pass in Claude Code, same day (night). Marco answered the review; the
agreed fixes are in, the rewrite of the case text is a proposal only.
Changed in the template (src/pages/work/[slug].astro), all generic:
1. fig--long: the bottom 84px of the scroll frame fades into the paper by a
   mask (no colour of its own, so it holds in both themes). Where the browser
   supports animation-timeline: scroll() the fade lets go over the last 7 per
   cent of the scroll, driven by the registered property --long-fade. Off
   under 680px, where the frame does not scroll.
2. fig--devices stacks under 680px: desktop capture full width, phone capture
   under it at min(62%, 240px). It was 76px wide side by side.
3. New fig--duo.fig--compare: a before and after pair, always two columns,
   max 520px, each tile with a .fig__step label. With fig--paper it gets a
   0.6rem mat and a hairline, so a cream print has an edge on cream paper and
   the pin lands on the print.
4. New fig--strip: a numbered run of cut-out frames in .fig__strip (a span
   grid, --steps defaults to 8). One row on wide screens; under 900px the row
   scrolls sideways with native scroll and snap, about two and a half frames
   in view. No script, so no-JS and reduced motion show everything. The strip
   is focusable for arrow keys. Tiles sit on #FBFAF6 in light and a faint
   white wash in dark. The zoom hint is hidden on strip and compare figures;
   the images still open the lightbox.
Changed in src/content/work/en/human-office.md: the chapter 11 comma is gone,
the three metric labels are Marco's approved ones ("Led and built by one
person in 2.5 months", "Both languages on every page", "Plain HTML, CSS and
JavaScript, no build step"), the drone still is fig--small, the edge repair
is a fig--compare of ho-edge-before.webp and ho-edge-after.webp (the frame 15
print split in two, Dutch labels cropped, Before and After as real text), and
the three stop-motion screenshots made way for ho-step-1..8.webp: the eight
steps of the Evidence stop-motion as cut-outs with the labels of the English
Evidence page. The frames come from
/Users/marco/Desktop/WWD/02 Projects/Human office/Website/v5/assets/stopmotion/
(01, 03, 05, 06, 08, 11, 12, 21-gemeleerd; top 170 of 1696 rows cropped,
720 wide). Step 7 uses frame 12 (green) and not the site's resting frame 17
(terracotta), so the strip shows a colour change; Marco still has to confirm.
Export script: _qa/2026-12-01-human-office/ronde2/export.mjs.
ho-positioning-map.webp is now English. In Figma file Human Office a new page
"Portfolio EN" holds "Positioning map (EN)", a translated duplicate; the
original on "04 - Research" is untouched. The archetype cards were not
translated because the proposed rewrite drops them.
Replaced files are in _to_delete/human-office-ronde2/ (not deployed).
Fresh build: 32 pages, no errors; hidden status checked again (no mention of
human-office outside its own page in any html, xml, txt or json; no /nl or
/es route; noindex, nofollow; no hreflang, no JSON-LD).
THE REWRITE IS NOT APPLIED. The proposal is
_qa/2026-12-01-human-office/herziening-voorstel.md: nine sections instead of
eleven, full English text, a source under every paragraph, the image list,
three options for the hero lead and the open questions. The source extracts
from the Human Office memory and the 42 build reports are in
_qa/2026-12-01-human-office/bronnen/. Do not touch the body of
human-office.md for this until Marco has approved the proposal; then apply it
in English only.
OPEN, Marco: approve or correct the proposal; his reason for choosing variant
B (7 September); which hero lead, if any; whether the strip is the right form
for the stop-motion; frame 12 or 17 for step 7; whether the Figma design
system board is replaced by an overview of "13 - High fidelity EN"; and the
earlier TODO MARCO items (CTA at launch, Live date, Copy credit wording).

Third pass in Claude Code, 1 December 2026: the rewrite IS now applied (the
line above is history). `src/content/work/en/human-office.md` has ten sections
(The brief; What the research said, and what Terborg changed; The inverted
question; Three openings, measured; Evidence on the page; The people are the
model; From Figma to the browser, and back; Working with AI; What Human Office
has now; What I would do differently) and a lead in `summary`. New in the
text, all sourced from the client's Meetings folder: the roller door image
from the client that became the Rolluik on Made to order, the "stock decides"
correction, the museum argument for the chairs, the R-ladder from four to ten
steps, the absence of end-user testing, and what was left out or parked. No
names of other people appear, also not in the credits: no agreement on naming
photographers was found. New images: a triptych of the three coded variants
(`ho-variant-a/b/c.webp`, the screen under the hero, because the first screens
are identical) and `ho-figma-hifi-en.webp` (overview of the Figma page
"13 - High fidelity EN"), which replaces the design-system board;
`ho-archetypes.webp` is gone. The text with its source per paragraph is in
`_qa/2026-12-01-human-office/herziening-voorstel.md`, the meeting extracts in
`_qa/2026-12-01-human-office/bronnen/`. Still open for Marco: live date and
URL at launch, the copy credit wording, client permission for the case,
photographer credits. The case is still hidden and not pushed.

Fourth pass in Claude Code, 1 December 2026 (evening). The case now has nine
sections. "Three openings, measured" is gone as a section: the site grew out
of the Figma file, not out of the loose HTML variants, so the choice for
variant B is one sentence with its measurements in "From Figma to the browser,
and back". That section opens with a five-step strip of the top of Home in
each phase (`ho-home-1..5.webp`: sketch variant B, wireframe v1, mid fidelity,
high fidelity, built site; reuses `.fig--strip` with `--steps: 5`). The four
Figma frames were duplicated to the Figma page "Portfolio EN" and translated
there; the originals are untouched. The two-layers paragraphs moved to section
02. The chairs paragraph now says what happened (Marco, 1 December), "just
like at the halls" is back in the roller door passage, and the photographer is
not mentioned anywhere. The v2 triptych images are in
`_to_delete/human-office-ronde4/`.

GATE BEFORE PUBLISHING: do not set `hidden: false` on the Human Office case
until Human Office has answered both points added on 1 December 2026 to
`/Users/marco/Desktop/WWD/02 Projects/Human office/Notes/Fase 2-lijst - aanvullingen.md`:
(1) how the photographers are credited, on the site and in this case, and
(2) permission to show the project, the name and the images in the case on
wittywolf.design. Until then the credits stay without photographers' names.

Christmas layer, 23 December 2026 (Claude Code). A small seasonal layer in
the field-notes line style: a sparse tree on the footer hairline, three bells
under the meta line's hairline and a Santa hat on the hero wolf and on Witty.
On from 1 December up to and including 6 January by the visitor's own date;
dates and switch in `src/season.ts`. Choices made: the bells hang from the
meta line's hairline (always visible, scrolls away with the page) and not
from the sticky bar, so they never ride over content; they ignore the
pointer, the hover swing is a proximity check on mousemove. The hat sits in
the V between the ears and flops left, clear of both ears; below 900px it is
scaled to 70 percent so it stays under the clock. Witty's hat keeps a light
trim and the mark's charcoal line in dark mode, because the mark itself never
remaps. One fault found and fixed in the same pass: the wolf's own
`.wolfmark svg { display: block }` beat the hide rule, so the hat showed out
of season; the gate is now `!important` both ways. Checked on the production
build: EN, NL and ES, light and dark, 1440 and 360px, reduced motion, dates
30 November (off), 1 December (on), 6 January 23:59 (on), 7 January (off),
page transitions, theme flip with the wolf in view. Screenshots and the test
scripts are in `_qa/2026-12-23-christmas/`.

Seasonal layer extended, 23 December 2026 (Claude Code, second pass). The
first commit went live through GitHub Desktop and was checked on
wittywolf.design. Added: the bells are a button that rings (Web Audio, six
small inharmonic strikes with random detune and timing, master gain 0.05,
context created on first click only), New Year fireworks in the home hero on
31 December and 1 January, and the Three Kings in the footer on 5 and 6
January. `src/season.ts` now holds the three ranges. Faults found and fixed
in this pass: the hover swing of the first version replayed the arrival swing
when its class came off (the hover and click swings now run through the Web
Animations API, the arrival swing stays CSS); the bell button sat under the
page section that follows it and could not be clicked (z-index 2, still under
the sticky bar); on phones its 44px target overlapped the "All work" link on
case pages (moved to just left of centre). Checked on the production build:
dates 30 and 31 December, 1, 2, 4, 5, 6 and 7 January, each also after a page
transition; EN, NL and ES labels; light and dark; 1440, 768 and 360px;
keyboard (Tab reaches the bells after the language switch, Enter and Space
ring them, amber focus outline); reduced motion; no audio context and no
oscillator before a click, also after load, scroll and hover; seven rapid
clicks leave at most two rings' worth of oscillators alive and none two
seconds later. Screenshots and scripts in `_qa/2026-12-23-christmas/`.

Resume in the footer, 28 December 2026 (Claude Code). `Resume Marco Ramos
Steinfort.pdf` copied into the root of `public/` with its name untouched; one
link in the footer's contact column (`footer.resume` in `ui.ts`, EN, NL, ES)
with an encoded href and a `download` attribute carrying the plain name. No
new tab, no sitemap entry. The footer is one line taller (332 to 363px on
desktop).

Cases, FAQ and findability, 28 December 2026 (Claude Code), from Marco's
prompt `20261228 Case studies, FAQ en vindbaarheid - prompt voor Code.md`.
The body text of fliz, urbiqo and witty-wolf-site was replaced in all three
locales with his approved copy, verbatim; the script that did it
(`_qa/2026-12-28-cases/build_cases.py`) lifts every embedded block out of the
old file and sets it back in the new section, and fails if one is left over.
Placement choices Marco did not spell out: the two FLIZ marketing cards stay
at the end of section 01; the high-fidelity dashboard follows the MVP figure
after the first paragraph of section 02; the KPI tiles, status legend and
discount figure each follow their bullet, which splits that list into three
lists in the HTML; the app gallery follows the second paragraph of section
03. Urbiqo: personas after the first paragraph of 01, the "Why Urbiqo"
skyline heading and the two staging screenshots between the opening
paragraph and "What changed in code" in 05, the stats block at the end of
the last section. Left as found and reported to Marco: Urbiqo's stats block
still says "Q3 2026, targeted live release". FLIZ `context` now says Berlin
and London based. Shelly lost the duplicate redraw sentence. dateModified is
2026-12-28 on all twelve files. The Witty Wolf option B note is gone from
the open items.
FAQ: two new questions (who do you work with, which tools), eleven in all.
New page `src/pages/faq.astro` with thin nl and es wrappers; questions are
h2s, answers paragraphs, nothing collapsed; FAQPage JSON-LD moved here from
/contact. /contact filters on `short: true` and ends with an "All questions"
link (`.faq__more`, the secondary mono link). Footer: "FAQ" in the base row
before Cookies. Breadcrumb, hreflang, canonical and sitemap follow the other
pages (`pageSources` in `astro.config.mjs` has a `faq/` entry). llms.txt
lists the page and still reads the whole array.
Facts: Person description, knowsLanguage and both availableLanguage arrays
in `Schema.astro`; Background line and the AI note in llms.txt; aboutDesc in
three locales. Titles: workTitle and contactTitle, EN and NL.
Case meta: Published and Updated rows with `<time datetime>`, formatted per
locale in UTC; Updated is left out when both dates are equal.
Checked on the production build with `_qa/2026-12-28-cases/verify.py`: every
paragraph, bullet, heading and label of the approved text is in the built
HTML of all nine pages, every label has its id and its entry in the section
index, both dates are there, /faq has eleven h2s and eleven schema entries
in each locale, /contact has four questions and no FAQPage node. Screenshots
at 1440 and 360px, light and dark, in `_qa/2026-12-28-cases/shots/`.

**28 December 2026, follow-up on the pass above (same day, Marco's
corrections, copy verbatim).** This supersedes two notes in the entry above.
FLIZpay section 02 in all three locales: the three bullets are one list
again, followed by the KPI tiles with their placeholder note, the status
legend and the discount setup figure in that order, then the interface
sentence, the onboarding paragraph and the installation guide. Urbiqo stats
block, third row: "Launch / still ahead", "Lancering / moet nog komen",
"Lanzamiento / por delante" (the Q3 2026 line is gone). FAQ array in
`src/i18n/ui.ts`, three locales: new answer for "What do you believe good
design is?", new opening for "How does working together start?" and a longer
"That part is mine" sentence in the AI answer. Checked in the built HTML on
/faq (text and FAQPage node), /contact and llms.txt. Not committed, not
pushed.

**28 December 2026, second follow-up (Marco's copy, verbatim, three
locales).** FLIZpay: "twelve weeks" is gone from `src/`; the intro, the
`role` and the `outcome` in front matter now say March to June 2026 (NL
"maart tot juni 2026", ES "de marzo a junio de 2026"). New section "What
shipped at FLIZpay" (label "What shipped") before "What FLIZpay taught me".
Urbiqo: new section "What I changed on Urbiqo along the way" (label "Along
the way") before the closing section, and the closing sentence about launch
now gives the legal reason. Witty Wolf: new section "What I changed on this
site along the way" before "The most honest test there is". Each new
section has its margin label, anchor id and section index entry, checked in
the built HTML of all nine pages. The FLIZpay metric from e5cc41c (customers
served, across 500+ partner businesses) was merged in before this and stays.

**28 December 2026, bell jingle made audible.** The click did start the
jingle, but at about -40 dB RMS it could not be heard on normal speakers.
Now about 20 dB louder (master gain 0.05 to 0.3), pitched lower with a longer
decay, and it waits for the audio context to run so the first strikes are
not lost. Measured in Chrome at 1440 and 390px; peak stays near -7 dB.

**28 December 2026, bells play "Jingle Bells" (Marco's pick from four
sounds).** A click plays the opening line of the tune (1857, public domain),
3.7 seconds, in place of the six random strikes. Still Web Audio, no file; a
new click starts the tune again.

**28 December 2026, bells say they can be clicked.** Marco hovered and heard
nothing: nothing told a visitor to click. Added a small text hint beside the
bells in three languages, gone after the first click of the visit, and three
soft notes on hover where the browser allows sound.

Services page and keywords, 28 December 2026 (Claude Code), from Marco's
prompt `20261228 Dienstenpagina en zoekwoorden - prompt voor Code.md`, copy
verbatim. New `src/pages/services.astro` with thin `nl/` and `es/` wrappers:
h1 through TypeLine like /work and /about, the intro as a `.lead`
paragraph, six services as h2 plus paragraph in the `.faq faq--open`
hairline rows, then the `.btn` CTA to /contact/ and the `.faq__more` link to
/faq/. Copy in `ui.ts`: `meta.servicesTitle`, `meta.servicesDesc`,
`nav.services` (also the breadcrumb and footer label) and a `services`
block. Nav: Services sits between Work and About, no gag. The fourth link
made the ES nav overflow by up to 53px between 641 and 712px and between 900
and 952px (NL by 2px at 641 to 644px), so in those bands the lockup keeps
its smaller form a little longer, scoped with `html[lang]` in `Nav.astro`;
EN is untouched and the lockup and meta line measure the same as on the
live site. The NL heading word "Productontwerp" was 1px too wide at 320px,
so the services h1 drops to 2rem below 350px. Home `homeTitle` and
`homeDesc` replaced in EN and NL. Schema: Google Business Profile added to
the studio's `sameAs`, `makesOffer` is now six services each with the
locale's /services/ URL, `knowsAbout` unchanged. llms.txt lists Services
under Other pages, the sitemap has the three URLs with alternates. Built
HTML checked: full text, one h1 and six h2s per locale. Seasonal checks
rerun clean. Not committed, not pushed: Marco wants to see the nav first.
