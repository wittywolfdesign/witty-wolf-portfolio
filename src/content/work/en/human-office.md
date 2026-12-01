---
title: "A furniture company that refused a catalogue"
client: "Human Office"
clientLocation: "Terborg (NL)"
tagline: "A furniture company that refused a catalogue"
# No lead line was supplied in the brief, so the hero shows no summary; the
# meta description falls back to `problem`. TODO MARCO: add a summary if wanted.
summary: ""
year: "2026"
publishDate: "2026-12-01"
dateModified: "2026-12-01"
role: "Lead designer and developer, project lead"
discipline: ["Research", "Strategy", "UX", "UI", "Design system", "Front-end"]
duration: "2.5 months, from kick-off to production"
projectStatus: "Built and on staging, launch ahead"
audience: "Architects, public-sector buyers, facility managers and property developers, in that order"
thumb: "/work/human-office/ho-hero-desktop.webp"
accent: "#BE8265"
ink: "#ffffff"
order: 7
featured: false
status: "published"
# HIDDEN: reachable at /work/human-office/ only. Not in any list, the sitemap,
# llms.txt or schema; noindex, nofollow; English only. To make it public: set
# hidden to false and add nl/human-office.md and es/human-office.md.
hidden: true
# TODO MARCO: at launch, replace with https://www.humanoffice.nl/en/ and
# change liveLabel to match.
liveUrl: "https://human-office-v5.vercel.app/en/index.html"
liveLabel: "See it on staging"
problem: "Human Office has been refurbishing office furniture in Terborg since 1999. Its old website looked like a catalogue that had nothing to show, and the strongest evidence for its work was hidden in two PDFs."
outcome: "I led the project from research to production code. The new site shows what can be made instead of what is in stock, puts the evidence on the page and lets the people in the workshop carry the story."
metrics:
  - value: "Research → production"
    label: "Led and built by one person in 2.5 months"
  - value: "Dutch and English"
    label: "Both languages on every page"
  - value: "No framework"
    label: "Plain HTML, CSS and JavaScript, no build step"
---

<figure class="fig fig--duo fig--devices">
  <span class="fig__tile"><img src="/work/human-office/ho-hero-desktop.webp" alt="The new Human Office homepage on desktop, dark mode: two people in jeans stand either side of a child facing a hill of discarded office chairs, with the headline What was worth it, still is." width="2000" height="1250" loading="lazy" /></span>
  <span class="fig__tile"><img src="/work/human-office/ho-hero-phone.webp" alt="The same homepage on a phone: the hill of chairs fills the top of the screen, the headline sits below it with a tab for Have a look inside on the right edge." width="780" height="1688" loading="lazy" /></span>
</figure>

<p class="note">01 · The brief behind the brief</p>

## The brief behind the brief

On paper the brief was a new website. In the kick-off it turned out to be something else. Human Office does not sell stock. Its warehouse holds raw material, and every piece is made to order as better than new. The client asked for a catalogue and rejected the idea in the same breath. Both statements were true, and that contradiction became the real brief.

The old site showed nothing of this. The evidence that a refurbished chair or desk outperforms a new one did exist, in a chain analysis and a CO₂ policy, but only as PDF downloads that almost nobody opens. The company had the evidence and the craft, but the site showed neither.

<figure class="fig fig--long">
  <span class="fig__tile"><img src="/work/human-office/ho-old-home.webp" alt="The old humanoffice.nl homepage captured as one full page: a black banner reading Circulaire kantoorinrichting, client logos, project tiles, a blue and pink diagram of the furniture chain and a contact form, all in Dutch." width="1440" height="5733" loading="lazy" /></span>
  <figcaption>Baseline: the old homepage, captured as one full page.</figcaption>
</figure>

<p class="note">02 · Groundwork</p>

## Groundwork

I started with a structured kick-off with the owner and my main contact, which I transcribed and analysed myself. From there I built the research in Figma:

- a competitor analysis of eleven players, with a feature comparison and a positioning map
- a Lean UX Canvas, a UX Strategy Blueprint and a survey canvas
- an affinity diagram of seven themes, built from quotes in the kick-off
- four archetypes with their own journeys, the architect and the public-sector buyer first among them
- problem statements, a MoSCoW and an MVP scope

The positioning map showed the gap. Every player in this market offers either evidence without visible stock or stock without evidence. Nobody combines both, and that empty corner was where Human Office belonged.

Partway through I dropped the fictional personas. Names, ages and personality sliders felt invented for a market where the buyer is a role. The archetypes describe what someone actually does, such as "the architect" or "the public-sector buyer", and nothing more.

<figure class="fig fig--paper">
  <img src="/work/human-office/ho-positioning-map.webp" alt="Positioning map from the Figma research file, in English: verifiable evidence on the vertical axis, from claims to audited evidence, and visibility of the range on the horizontal axis, from nothing online to live stock online. Competitors such as Ahrend, Gispen, Rype Office, Morentz, Looops and THO are plotted, Human Office today sits low on both, and the top-right corner is marked in amber as the open position the new site has to claim." width="2053" height="1235" loading="lazy" />
</figure>

<figure class="fig fig--paper">
  <img src="/work/human-office/ho-archetypes.webp" alt="The four archetypes from the Figma research file as numbered cards: 01 the architect, 02 the public-sector buyer, 03 the facility manager and 04 the property developer, each with a quote, goals, behaviour and channels, motivations, pain points and what convinces them." width="2400" height="1245" loading="lazy" />
</figure>

<p class="note">03 · A day in Terborg</p>

## A day in Terborg

Halfway through the research I spent more than six hours at the workshop and in the halls. That visit settled the question the research could not answer. The halls are full of furniture that is raw material waiting for an order. Nothing is finished until someone asks for it.

That made a catalogue impossible as well as unwanted, because you cannot show products that do not exist yet. The client confirmed the decision that day: no catalogue site.

<figure class="fig fig--small fig--pin">
  <img src="/work/human-office/ho-halls-drone.webp" alt="A still from the drone fly-through: a long hall in Terborg with steel racking on both sides, stacked with chairs and parts, lit by strip lights under a timber roof." width="576" height="720" loading="lazy" />
</figure>

<p class="note">04 · The inverted question</p>

## The inverted question

If you cannot show the stock, you turn the question around. The architect does not browse a warehouse, physical or digital. The architect says what they need, and Human Office confirms it can be made.

This became the page Made to order. It shows potential: an endless horizontal field of chairs, tables and fabrics, all shot in the same studio setting so they read as one range. None of the tiles link anywhere. As soon as you can click a tile, it is a catalogue again.

The old site already had an unfinished FAQ, and its first question was whether you could view the range online. Visitors were asking it themselves, which is why the inverted question became the core of the site.

<figure class="fig fig--bleed">
  <img src="/work/human-office/ho-field-desktop.webp" alt="Made to order on desktop with the Chairs row open: a horizontal run of single chairs, each shot on the same pale studio backdrop, with buttons for the next category and to close the row." width="2000" height="636" loading="lazy" />
</figure>

<figure class="fig fig--small fig--pin">
  <img src="/work/human-office/ho-field-phone.webp" alt="The same Chairs row on a phone: two and a half studio shots of chairs in view, with the closed rows for armchairs, classics, tables and fabrics below." width="780" height="1688" loading="lazy" />
</figure>

<p class="note">05 · See first, then verify</p>

## See first, then verify

During the kick-off my contact described the work as the space between the romantic and the pragmatic: the single chair and its history on one side, quantities and square metres on the other. I turned that into a fixed order on every page. The romantic layer sits at the top and is carried by images, with as few words as possible. The pragmatic layer sits underneath and holds the figures, certification, lead time and the call to action.

The pragmatic part is never smaller and never tucked away in a grey box. It gets the same care, just lower on the page. One reader comes for the image, the other for the evidence, and both find what they need on the same page.

<figure class="fig">
  <img src="/work/human-office/ho-two-layers.webp" alt="The project page for the Government Office Eindhoven from top to stats: a wide photo of a yellow kitchen and work area first, then client, location and floor area, three short facts and the figures 3,200, 1,000 and 20,000 m2 underneath." width="1600" height="2645" loading="lazy" />
</figure>

<p class="note">06 · Evidence on the page</p>

## Evidence on the page

The public-sector buyer scores bids against point matrices and cannot see whether the evidence is anywhere on the page. So I took the figures out of the PDFs and built them into the site.

The page Why not new? explains the chain, the R-ladder of circularity and the comparison between new and refurbished in six chapters. According to Human Office's own chain analysis, a new office chair accounts for 73 kg CO₂e and a refurbished one for 9. For a meeting table it is 239 against 22. The page says plainly that the report is indicative, and one chapter is called "What does not add up", because a buyer trusts a page that also shows where the numbers are uncertain.

On Evidence, the workshop process is a scroll-driven stop-motion: one chair moves from discarded to better than new as you scroll. It is photographed, not rendered.

<figure class="fig fig--bleed">
  <img src="/work/human-office/ho-chain.webp" alt="The chain diagram on Why not new?: green boxes for raw material, production and transport lead to a treasure chest of existing furniture and a copper use cycle, with return routes for revitalise, refurbish, repurpose and recycle, next to buttons for each step and a short explanation." width="2000" height="880" loading="lazy" />
</figure>

<figure class="fig fig--strip">
  <span class="fig__strip" tabindex="0" role="group" aria-label="The eight steps of the stop-motion on Evidence">
    <span class="fig__tile"><img src="/work/human-office/ho-step-1.webp" alt="Stop-motion step 1 of 8, As it came in: the blue Innovation C swivel chair with torn fabric and foam showing." width="720" height="1010" loading="lazy" /><span class="fig__step">1/8<b>As it came in</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-step-2.webp" alt="Stop-motion step 2 of 8, Seat off: the upholsterer kneels beside the chair on its side and unscrews the plate under the seat." width="720" height="1010" loading="lazy" /><span class="fig__step">2/8<b>Seat off</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-step-3.webp" alt="Stop-motion step 3 of 8, Taken apart: the blue seat lies on the floor next to the bare swivel base." width="720" height="1010" loading="lazy" /><span class="fig__step">3/8<b>Taken apart</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-step-4.webp" alt="Stop-motion step 4 of 8, What stays: only the swivel base is left." width="720" height="1010" loading="lazy" /><span class="fig__step">4/8<b>What stays</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-step-5.webp" alt="Stop-motion step 5 of 8, Back on the base: the upholsterer sets the seat, now in terracotta bouclé, back on the base." width="720" height="1010" loading="lazy" /><span class="fig__step">5/8<b>Back on the base</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-step-6.webp" alt="Stop-motion step 6 of 8, Fixed in place: the terracotta chair stands finished on its base." width="720" height="1010" loading="lazy" /><span class="fig__step">6/8<b>Fixed in place</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-step-7.webp" alt="Stop-motion step 7 of 8, Your colour: the same chair in green fabric with a green base." width="720" height="1010" loading="lazy" /><span class="fig__step">7/8<b>Your colour</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-step-8.webp" alt="Stop-motion step 8 of 8, Back in use: a woman sits on the terracotta chair." width="720" height="1010" loading="lazy" /><span class="fig__step">8/8<b>Back in use</b></span></span>
  </span>
</figure>

<p class="note">07 · The people are the model</p>

## The people are the model

The kick-off made one thing clear: the people in the workshop are not a side story. The page Human work shows them as portraits, each holding a piece of furniture they worked on, with a quote. The portraits run as a coverflow you can swipe and step through with arrow buttons.

A round button on every page opens Have a look inside, a panel with a fly-through of the halls, a two-minute film with subtitles and the studio of the in-house artist, who turns old parts into new objects. It shows why the company exists through one of its own people.

<figure class="fig fig--bleed">
  <img src="/work/human-office/ho-coverflow.webp" alt="The Human work coverflow on desktop: a row of portraits of workshop staff, each holding a chair or part, with the centre portrait enlarged, arrow buttons on both sides and a quote from Yelko underneath." width="2000" height="535" loading="lazy" />
</figure>

<figure class="fig">
  <img src="/work/human-office/ho-panel-film.webp" alt="The Have a look inside panel open over the homepage, showing Two minutes of Human Office: a still of a long hall with red racking and a Play the film button, with Back to the choices and Close below." width="2000" height="1250" loading="lazy" />
</figure>

<p class="note">08 · Under the hood</p>

## Under the hood

I built the site in plain HTML, CSS and JavaScript, with no framework and no build step. A site that a small company will keep for years should not depend on a stack that ages faster than its furniture.

- Every page exists in Dutch and English.
- Everything works without JavaScript, and motion is added on top.
- The site has a light and a dark mode, built on role variables rather than fixed colours.
- Reduce motion only switches off movement that happens by itself. Everything the visitor does, such as swiping, scrolling and clicking, keeps working.
- Words never break mid-word, and email and web addresses never break with a hyphen.
- Photos are never stretched, only cropped and scaled evenly, checked per image.
- The contact form sends through a server function, with clear feedback at every step.
- The FAQ carries structured data, and I audited the site for visibility in search and AI answer engines.

Afterwards I mirrored the live site back into Figma: a design system with variables for both modes, a component library and every page at desktop, tablet and phone size. In this project the code came first and Figma second, so the file matches what visitors see.

**Build 01 · The grey edge.** Four colour variants in the stop-motion showed a faint dark line around the white chair, left over from the old background. I wrote a check that measures the outer pixels of every cut-out image on both the light and the dark background, and repaired the edges from the inside out. The check now runs on every new cut-out image.

**Build 02 · Accessibility that took something away.** With Reduce motion on, the portraits on Human work could no longer be swiped on an iPhone. The setting had removed the controls along with the motion. I fixed it and made it a site-wide rule, then tested every carousel and film with real touch input.

**Build 03 · One logo, two places.** A change to the logo in the header quietly scaled the one in the footer as well. Since then, every change to a shared component starts with a search for every place it appears, in both languages, with screenshots before and after.

<figure class="fig fig--duo fig--compare fig--paper fig--pin">
  <span class="fig__tile"><img src="/work/human-office/ho-edge-before.webp" alt="Before the edge repair, stop-motion frame 15 on the cream background: the white chair in full, then three zoomed crops of its outline with a thin dark line running along the edge." width="574" height="1580" loading="lazy" /><span class="fig__step"><b>Before</b></span></span>
  <span class="fig__tile"><img src="/work/human-office/ho-edge-after.webp" alt="After the edge repair, the same frame and the same three crops: the dark line is gone and the edge blends cleanly into the background." width="574" height="1580" loading="lazy" /><span class="fig__step"><b>After</b></span></span>
</figure>

<figure class="fig fig--bleed">
  <img src="/work/human-office/ho-figma-design-system.webp" alt="Overview of the Design system v5 page in Figma: boards for principles, dark and light colours with contrast per combination, typography, sizes and grid, icons and usage with the role variables." width="3200" height="1640" loading="lazy" />
</figure>

<p class="note">09 · Use of AI</p>

## Use of AI

I wrote every line through Claude Code and directed every step. The decisions on structure, layout, motion and copy are mine, and so is the judgement of when a result is not good enough. AI made it possible for one person to cover research, design, build and QA at this level within one project, and to check things at a scale I would otherwise skip, such as measuring every image edge or every button on every page in both languages. It did not replace looking. I checked each change live myself.

<p class="note">10 · What it taught me</p>

## What it taught me

- The client's own contradiction was the brief. "I need a catalogue, but I don't want one" became the centre of the design.
- Evidence in a PDF is rarely read. Once the figures were on the page, the buyer could find them in the same place as the images.
- Accessibility settings can break things too. A rule meant to protect people removed their controls, and only testing on a real device showed it.

<p class="note">11 · Honestly, though</p>

## Honestly, though

The site is built and running on staging, and the client is reviewing it before it replaces the current humanoffice.nl. I have kept the existing Analytics and Tag Manager setup, so visitor numbers carry over without a gap and the new site can be compared directly with the old one.

What I will measure after launch: visits, time spent on Made to order and Why not new? and how many contact requests come in through the form. I will update this page with real figures once there are enough of them to say something.

<div class="stats">
  <div><span>On staging</span><span>November 2026</span></div>
  <!-- TODO MARCO: fill in the live date at launch -->
  <div><span>Live</span><span>date to follow</span></div>
</div>

## Credits

- Photography: Maarten Koch, Melisa Akbas
- Copy: Human Office, with concept copy by me <!-- TODO MARCO: wording still to be confirmed -->
- Research, strategy, design, build and project lead: Marco Ramos Steinfort, Witty Wolf Design
