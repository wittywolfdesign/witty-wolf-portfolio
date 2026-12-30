---
title: "A furniture company that refused a catalogue"
client: "Human Office"
clientLocation: "Terborg (NL)"
tagline: "A furniture company that refused a catalogue"
summary: "The owner needed a catalogue site and did not want one. I researched, designed and built the site that follows from both."
year: "2026"
publishDate: "2026-12-01"
dateModified: "2026-12-30"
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
# HIDDEN: reachable by URL only, in EN, NL and ES. Not in any list, the sitemap,
# llms.txt or schema; noindex, nofollow. To make it public, once Human Office
# has given permission: set hidden to false in all three files.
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

<p class="note">01 · The brief</p>

## The brief

On paper the brief was a new website. In the kick-off, on 17 August 2026, the owner explained that he needed a catalogue site and did not want one. Human Office does not sell stock. Its halls hold raw material, and every piece is made to order.

The old site showed none of this. The evidence for refurbishing over buying new did exist, but only in PDF downloads.

<p class="note">02 · What Terborg changed</p>

## What Terborg changed

Before I drew anything I mapped the market. That first map compared how much of their range competitors show online, and it pointed at a catalogue.

On 28 August I presented the research in Terborg and spent more than six hours in the workshop and the halls. They are full of furniture and none of it is finished. A catalogue had been unwanted. Now it was impossible as well, because there was nothing finished to photograph. The decision fell that day: no catalogue, and no site that could grow into one later.

<figure class="fig fig--paper">
  <img src="/work/human-office/ho-positioning-map-v2-en.webp" alt="Positioning map: verifiable evidence on the vertical axis, from claims to audited evidence, and where the conversation starts on the horizontal axis, from the range to the request. Ten competitors are plotted, Human Office today sits right of the centre and halfway down, and the top-right area is marked in amber as the open position." width="2053" height="1235" loading="lazy" />
  <figcaption>The map as I redrew it after the decision. The horizontal axis now shows where the conversation starts: at the range or at the request.</figcaption>
</figure>

The corner where a supplier starts at the request and also shows its evidence was empty. That is the position the new site has to claim.

It has four readers: the architect, the public-sector buyer, the facility manager and the property developer. They do not get separate routes. Every page opens with the image and few words, and the figures, certification, lead time and call to action sit right below it, with the same care.

<p class="note">03 · The inverted question</p>

## The inverted question

If you cannot show the stock, you turn the question around. The architect says what they need, and Human Office confirms what can be made.

That became the page Made to order: an endless horizontal field of chairs, tables and fabrics, all in the same studio setting. None of the tiles link anywhere. As soon as you can click through on a tile, it is a catalogue again.

<figure class="fig fig--bleed">
  <img src="/work/human-office/ho-field-desktop.webp" alt="Made to order on desktop with the Chairs row open: a horizontal run of single chairs, each shot on the same pale studio backdrop, with buttons for the next category and to close the row." width="2000" height="636" loading="lazy" />
</figure>

The wording took three rounds. My wireframes said "we have it". I changed that to "we make it", and then the person who writes the company's texts corrected me again: the client may wish, the stock decides what is possible.

The form took three trials: a flower, a bouquet and a roller shutter, like the doors of the halls. The roller shutter stayed. Someone at Human Office pointed out that people who are not at home with a screen would click it away, so I made it simpler. A row now opens on a click, a tap or a key press.

<p class="note">04 · Evidence on the page</p>

## Evidence on the page

Public-sector buyers score bids against point matrices, so I took the figures out of the PDFs and built them into the site. According to Human Office's own chain analysis, a new office chair accounts for 73 kg CO₂e and a refurbished one for 9. For a meeting table it is 239 against 22.

The page says plainly that the report is indicative, and one chapter is called "What does not add up". A buyer trusts a page that also shows where the numbers are uncertain.

<figure class="fig fig--bleed">
  <img src="/work/human-office/ho-chain.webp" alt="The chain diagram on Why not new?: green boxes for raw material, production and transport lead to a treasure chest of existing furniture and a copper use cycle, with return routes for revitalise, refurbish, repurpose and recycle, next to buttons for each step and a short explanation." width="2000" height="880" loading="lazy" />
</figure>

Every claim carries its origin in the markup. On the preview a control layer listed them all, so everyone could see which sentences still needed a source.

The workshop process is a stop-motion that runs as you scroll: one chair, from discarded to better than new. It is photographed, not rendered.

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

<p class="note">05 · The people are the model</p>

## The people are the model

The people in the workshop are not a side story. The page Human work shows them as portraits, each holding a piece they worked on, with a quote.

<figure class="fig fig--bleed">
  <img src="/work/human-office/ho-coverflow.webp" alt="The Human work coverflow on desktop: a row of portraits of workshop staff, each holding a chair or part, with the centre portrait enlarged, arrow buttons on both sides and a quote from the person in the centre underneath." width="2000" height="535" loading="lazy" />
</figure>

On 23 November the portraits could no longer be swiped on an iPhone with Reduce motion on. The setting had removed the controls along with the motion. I fixed it and made it a rule for the whole site: Reduce motion switches off movement that happens by itself, never the controls.

<p class="note">06 · From Figma to the browser</p>

## From Figma to the browser

Research, user flow and information architecture came first, in one Figma file. Then came three sketch variants, wireframes, a mid-fidelity pass and a high-fidelity one.

<figure class="fig fig--strip">
  <span class="fig__strip" tabindex="0" role="group" aria-label="The homepage in five phases, from sketch to built site" style="--steps: 5">
    <span class="fig__tile"><img src="/work/human-office/ho-home-1.webp" alt="Home as a sketch, variant B: grey boxes for images, the headline Say what you are looking for, an input field for the request and three small figures at the bottom." width="960" height="1600" loading="lazy" /><span class="fig__step">1/5<b>Sketch</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-home-2.webp" alt="Home as a wireframe: a placeholder for the film with the headline The future starts with what is already there, followed by annotated text blocks that each carry a label for their source." width="960" height="1600" loading="lazy" /><span class="fig__step">2/5<b>Wireframe</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-home-3.webp" alt="Home in mid fidelity: the dark green and cream layout with final typography, placeholder text and a grey block where the image will come." width="960" height="1600" loading="lazy" /><span class="fig__step">3/5<b>Mid fidelity</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-home-4.webp" alt="Home in high fidelity: the same layout with the photograph of two people facing a pile of discarded chairs, the real headline and the real copy." width="960" height="1600" loading="lazy" /><span class="fig__step">4/5<b>High fidelity</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-home-5.webp" alt="Home on the built site in English: the same photograph under the headline What was worth it, still is, followed by a woman working on a refurbished chair next to the text Why we exist." width="960" height="1600" loading="lazy" /><span class="fig__step">5/5<b>Built site</b></span></span>
  </span>
  <figcaption>The top of Home in each phase. The first four are frames from the Figma file, the last is the site as built.</figcaption>
</figure>

My own proposal had the final texts and images coming before the build. I turned that around. I wrote a first draft of the copy myself and built straight away, because it is easier to cut from something that exists than to think up what is still missing. The client approved the design on that preview in September. Every change after that was made in the browser.

Claude Code wrote the code and most of the scripts that measure the result. I decided what was built, chose between variants and judged each change live. Three rounds show how that went.

**A homepage that told its story twice.** It was long because it was built double. I rebuilt it around routes into the site, and at 1440 wide it went from 7,737 px to 3,041 px.

**One grid for the whole site.** Blocks of text missed the column lines. In one day the whole site went onto one grid, from 2,209 deviations to one.

**The grey edge.** Four colour variants in the stop-motion showed a faint dark line around the white chair, left over from the brown chair it was recoloured from. I repaired the edges and wrote a check that now runs on every new cut-out image.

<figure class="fig fig--duo fig--compare fig--paper fig--pin">
  <span class="fig__tile"><img src="/work/human-office/ho-edge-before.webp" alt="Before the edge repair, stop-motion frame 15 on the cream background: the white chair in full, then three zoomed crops of its outline with a thin dark line running along the edge." width="574" height="1580" loading="lazy" /><span class="fig__step"><b>Before</b></span></span>
  <span class="fig__tile"><img src="/work/human-office/ho-edge-after.webp" alt="After the edge repair, the same frame and the same three crops: the dark line is gone and the edge blends cleanly into the background." width="574" height="1580" loading="lazy" /><span class="fig__step"><b>After</b></span></span>
</figure>

Most of my working rules exist because something went wrong once. In mid September a sentence that nobody had supplied appeared on the site. I found it on 29 September and took it out. Since then nothing is added by way of explanation. Twice a result was reported as passing and a later round measured otherwise, so I check each change live myself.

The site runs on plain HTML, CSS and JavaScript. A site that a small company will keep for years should not depend on a stack that ages faster than its furniture. Afterwards I mirrored it back into Figma: a design system with variables, a component library and every page at desktop, tablet and phone size.

<figure class="fig fig--bleed">
  <img src="/work/human-office/ho-figma-hifi-en.webp" alt="Overview of the high-fidelity page in Figma: eight sections side by side, from Home and Projects to Made to order, Evidence, Human work, Journal and Contact, each holding the English screens at desktop, tablet and phone size." width="2728" height="940" loading="lazy" />
</figure>

<p class="note">07 · Where it stands</p>

## Where it stands

The site is built and running on staging, and the client is reviewing it before it replaces the current humanoffice.nl. There are no visitor figures yet, because it is not live. I will add them once there are enough to say something.

What is there today: every page in Dutch and English, eleven projects, the figures from the chain analysis with their source and the people from the workshop with a portrait and a quote.

Part of the result is what I left out. There is no new logo, no CMS and no German version. Ideas that did not fit went onto a list for a second phase.

<div class="stats">
  <div><span>On staging</span><span>November 2026</span></div>
  <div><span>Live</span><span>date to follow</span></div>
</div>

<p class="note">08 · What I would do differently</p>

## What I would do differently

The site has not been tested with the people it is for. No architect or buyer has used it in front of me. What I had instead were the reactions of people at Human Office to each version and a friend with his first smartphone, who is the reason many of the hints exist.

I expected the photography to be the bottleneck and the text to be easy. It was the other way round. My first request for texts was probably too open to start from. Once I had written a full draft myself, there was something to react to.

The improvised studio for the chairs was my idea, and the result was not good enough for the furniture. I did the chairs again.

## Credits

- Photography: commissioned by Human Office
- Copy: Human Office, with concept copy by me
- Research, strategy, design, build and project lead: Marco Ramos Steinfort, Witty Wolf Design
