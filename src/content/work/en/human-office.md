---
title: "A furniture company that refused a catalogue"
client: "Human Office"
clientLocation: "Terborg (NL)"
tagline: "A furniture company that refused a catalogue"
summary: "The owner needed a catalogue site and did not want one. I researched, designed and built the site that follows from both."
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

<p class="note">01 · The brief</p>

## The brief

On paper the brief was a new website. In the kick-off on 17 August 2026 the owner said two things in a row: "I need a catalogue site as well. But I don't want it." Human Office does not sell stock. Its halls hold raw material, and every piece is made to order as better than new. He did not want a marketplace either.

Three ways out were on the table that day: camera images from the halls, a closed section behind a login for each partner or client and printed books per brand, made on demand. I did not pick one. I made it the first decision the project had to take, before any wireframe.

The old site showed nothing of this. The evidence that a refurbished chair or desk outperforms a new one did exist, in a chain analysis and a CO₂ policy, but only as PDF downloads that almost nobody opens. The company had the evidence and the craft, but the site showed neither.

<figure class="fig fig--long">
  <span class="fig__tile"><img src="/work/human-office/ho-old-home.webp" alt="The old humanoffice.nl homepage captured as one full page: a black banner reading Circulaire kantoorinrichting, client logos, project tiles, a blue and pink diagram of the furniture chain and a contact form, all in Dutch." width="1440" height="5733" loading="lazy" /></span>
  <figcaption>Baseline: the old homepage, captured as one full page.</figcaption>
</figure>

<p class="note">02 · What the research said</p>

## What the research said, and what Terborg changed

Before I drew anything I mapped the market. On the positioning map I set the competitors out on two axes: how verifiable their evidence is and how visible their range is online. Every player in this market offers either evidence without visible stock or stock without evidence. The corner with both was empty, and I marked it as the position the new site had to claim. At that point the map pointed at a catalogue. The far end of its horizontal axis reads "live stock online".

<figure class="fig fig--paper">
  <img src="/work/human-office/ho-positioning-map.webp" alt="Positioning map from the Figma research file, in English: verifiable evidence on the vertical axis, from claims to audited evidence, and visibility of the range on the horizontal axis, from nothing online to live stock online. Competitors such as Ahrend, Gispen, Rype Office, Morentz, Looops and THO are plotted, Human Office today sits low on both, and the top-right corner is marked in amber as the open position the new site has to claim." width="2053" height="1235" loading="lazy" />
</figure>

On 28 August I presented the research in Terborg and spent more than six hours at the workshop and in the halls. The halls are full of furniture, and none of it is finished. It stands there as raw material until someone orders. A catalogue had been unwanted. Now it was impossible as well, because there is nothing finished to photograph. The decision fell that day and it was final: no catalogue, and the site would not be built in a way that lets it grow into one later. The three ways out from the kick-off were dropped.

<figure class="fig fig--small fig--pin">
  <img src="/work/human-office/ho-halls-drone.webp" alt="A still from the drone fly-through: a long hall in Terborg with steel racking on both sides, stacked with chairs and parts, lit by strip lights under a timber roof." width="576" height="720" loading="lazy" />
</figure>

I kept the empty corner of the map and changed what its horizontal axis means for this company. The site shows what can be made, with the evidence next to it.

The readers came from the kick-off. The owner named the architect as the first of them, and my main contact added the buyer for central government. I worked them out into four roles, the architect, the public-sector buyer, the facility manager and the property developer, without names, ages or personality sliders, because in this market the buyer is a role. The flow through the site starts from those four readers instead of from the sitemap.

During the kick-off my contact described the work as the space between the romantic and the pragmatic: the single chair and its history on one side, quantities and square metres on the other. I turned that into a fixed order on every page. The romantic layer sits at the top and is carried by images, with as few words as possible. The pragmatic layer sits underneath and holds the figures, certification, lead time and the call to action. The flow never splits into a route for the architect and a route for the buyer.

The pragmatic part is never smaller and never tucked away in a grey box. It gets the same care, just lower on the page. One reader comes for the image, the other for the evidence, and both find what they need on the same page.

<figure class="fig">
  <img src="/work/human-office/ho-two-layers.webp" alt="The project page for the Government Office Eindhoven from top to stats: a wide photo of a yellow kitchen and work area first, then client, location and floor area, three short facts and the figures 3,200, 1,000 and 20,000 m2 underneath." width="1600" height="2645" loading="lazy" />
</figure>

<p class="note">03 · The inverted question</p>

## The inverted question

If you cannot show the stock, you turn the question around. The architect does not browse a warehouse, physical or digital. The architect says what they need, and Human Office confirms it can be made.

My first wording got this wrong. The wireframes said "we have it" and promised an answer on whether something was possible. On 3 September I replaced both on every screen with "we make it" and "we will tell you what we make of it". On 29 September the person who writes the company's texts and tenders corrected me again: the stock decides what can be delivered. The page now says that the client may wish and the stock decides what is possible. A week later my main contact passed on the owner's side of it, which is that saying no does not exist and there is usually an alternative.

This became the page Made to order. It shows potential: an endless horizontal field of chairs, tables and fabrics, all shot in the same studio setting so they read as one range. None of the tiles link anywhere. As soon as you can click a tile, it is a catalogue again.

<figure class="fig fig--bleed">
  <img src="/work/human-office/ho-field-desktop.webp" alt="Made to order on desktop with the Chairs row open: a horizontal run of single chairs, each shot on the same pale studio backdrop, with buttons for the next category and to close the row." width="2000" height="636" loading="lazy" />
</figure>

The form of that field started with an image from the client. In the same meeting on 29 September the text writer said she had once imagined a site that only opens the roller door for a moment and closes it again, just like at the halls, so that you have to come and look if you want to know more. Three days later I told my main contact what I had made of it: a carousel in which a piece opens when you point at it and closes when you leave, "almost a flower that opens". I had three trials built, the flower, a roller shutter and a bouquet, and showed them on 30 October. None of them shows a count. My main contact preferred the roller shutter. On 6 November a colleague from communications objected that someone who is not at home with a screen would need too long and click it away. The roller shutter stayed and its operation became simpler. Since 10 November a row only opens on a click, a tap or a key press.

<figure class="fig fig--small fig--pin">
  <img src="/work/human-office/ho-field-phone.webp" alt="The same Chairs row on a phone: two and a half studio shots of chairs in view, with the closed rows for armchairs, classics, tables and fabrics below." width="780" height="1688" loading="lazy" />
</figure>

The chairs changed as well. On 6 November my main contact made the case with a museum: one piece in an empty room gains value, and the same piece among six hundred others is storage. He asked for fewer chairs, shown whole and in their setting. The chairs had been photographed against a messy, improvised background. Afterwards I gave every one of them a real studio setting, in different colour tones, so that the field did not turn into one mass and stayed exciting to look at. That was not part of my assignment, but waiting was not an option.

The old site already had an unfinished FAQ, and its first question was whether you could view the range online. Visitors were asking it themselves, which is why the inverted question became the core of the site.

<p class="note">04 · Evidence on the page</p>

## Evidence on the page

The public-sector buyer scores bids against point matrices and cannot see whether the evidence is anywhere on the page. So I took the figures out of the PDFs and built them into the site.

The page Why not new? explains the chain, the R-ladder of circularity and the comparison between new and refurbished in six chapters. According to Human Office's own chain analysis, a new office chair accounts for 73 kg CO₂e and a refurbished one for 9. For a meeting table it is 239 against 22. The page says plainly that the report is indicative, and one chapter is called "What does not add up", because a buyer trusts a page that also shows where the numbers are uncertain.

The old site showed four steps of the R-ladder. On 2 October my main contact said that four makes the work look narrower than it is, because the company works across almost the whole ladder. I had parked the full ladder for a second phase. I pulled it forward, and the page shows all ten steps.

Every claim on the site carries its origin in the markup. A figure from a document names the document. Something that was only said in a meeting is marked as open, with the date of that meeting. On the preview a control layer listed them all, so everyone could see which sentences still needed a source.

The chain diagram is the company's own. On 19 November it was reduced to a single point, where the emissions sit. I had it restored the same evening, character for character from the backup, because it is Human Office's existing diagram.

<figure class="fig fig--bleed">
  <img src="/work/human-office/ho-chain.webp" alt="The chain diagram on Why not new?: green boxes for raw material, production and transport lead to a treasure chest of existing furniture and a copper use cycle, with return routes for revitalise, refurbish, repurpose and recycle, next to buttons for each step and a short explanation." width="2000" height="880" loading="lazy" />
</figure>

On Evidence, the workshop process is a scroll-driven stop-motion: one chair moves from discarded to better than new as you scroll. It is photographed, not rendered. I first had it built as the homepage hero, on 28 October. The same afternoon it moved to Evidence, where the chair is the piece of evidence, and the film stayed on the homepage.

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

The kick-off made one thing clear: the people in the workshop are not a side story. The page Human work shows them as portraits, each holding a piece of furniture they worked on, with a quote. The portraits run as a coverflow you can swipe and step through with arrow buttons.

<figure class="fig fig--bleed">
  <img src="/work/human-office/ho-coverflow.webp" alt="The Human work coverflow on desktop: a row of portraits of workshop staff, each holding a chair or part, with the centre portrait enlarged, arrow buttons on both sides and a quote from the person in the centre underneath." width="2000" height="535" loading="lazy" />
</figure>

The arrows were not there at first. The row had a line of text as a hint. On 20 November I replaced the hint with arrow buttons and ran the row from edge to edge. Three days later the portraits could no longer be swiped on an iPhone with Reduce motion on. The setting had removed the controls along with the motion. I fixed it and made it a rule for the whole site: Reduce motion switches off movement that happens by itself and never the controls. The check that followed covered all 54 pages with real touch swipes and found a second fault. With Reduce motion on, turning on the sound of a film started the sound while the picture stood still.

A round button on every page opens Have a look inside, a panel with a fly-through of the halls, a two-minute film with subtitles and the studio of the in-house artist, who turns old parts into new objects. It shows why the company exists through one of its own people.

<figure class="fig">
  <img src="/work/human-office/ho-panel-film.webp" alt="The Have a look inside panel open over the homepage, showing Two minutes of Human Office: a still of a long hall with red racking and a Play the film button, with Back to the choices and Close below." width="2000" height="1250" loading="lazy" />
</figure>

The panel has sound. Claude can measure a sound file but cannot listen to it, so that choice was mine by ear. The first sounds were ominous. From the candidates that followed I chose the nylon guitar.

<p class="note">06 · From Figma to the browser</p>

## From Figma to the browser, and back

The site grew out of one Figma file. The research, the user flow and the information architecture came first. On 2 September I drew three sketch variants on that same architecture and flow: A puts the story first, B the inverted question and C the evidence. B became the system, with one sentence taken from A. On the coded versions of 7 September, measured at 1440 by 900, B brings the reader to the why after 1,146 px of scrolling and to the three entrances into the site after 3,541 px, against 511 and 4,245 px in A and 2,331 and 6,225 px in C.

The wireframes followed on 3 September, with every figure and sentence labelled by its source. After that came a mid-fidelity pass that fixed layout and typography with placeholder text, and a high-fidelity pass with the real images and copy.

<figure class="fig fig--strip">
  <span class="fig__strip" tabindex="0" role="group" aria-label="The homepage in five phases, from sketch to built site" style="--steps: 5">
    <span class="fig__tile"><img src="/work/human-office/ho-home-1.webp" alt="Home as a sketch, variant B: grey boxes for images, the headline Say what you are looking for, an input field for the request and three small figures at the bottom." width="960" height="1600" loading="lazy" /><span class="fig__step">1/5<b>Sketch</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-home-2.webp" alt="Home as a wireframe: a placeholder for the film with the headline The future starts with what is already there, followed by annotated text blocks that each carry a label for their source." width="960" height="1600" loading="lazy" /><span class="fig__step">2/5<b>Wireframe</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-home-3.webp" alt="Home in mid fidelity: the dark green and cream layout with final typography, placeholder text and a grey block where the image will come." width="960" height="1600" loading="lazy" /><span class="fig__step">3/5<b>Mid fidelity</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-home-4.webp" alt="Home in high fidelity: the same layout with the photograph of two people facing a pile of discarded chairs, the real headline and the real copy." width="960" height="1600" loading="lazy" /><span class="fig__step">4/5<b>High fidelity</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-home-5.webp" alt="Home on the built site in English: the same photograph under the headline What was worth it, still is, followed by a woman working on a refurbished chair next to the text Why we exist." width="960" height="1600" loading="lazy" /><span class="fig__step">5/5<b>Built site</b></span></span>
  </span>
  <figcaption>The top of Home in each phase. The first four are frames from the Figma file, shown here in English. The last is the site as built.</figcaption>
</figure>

On 14 September the third coded version went to a private preview address. My own proposal had the texts and images coming first and a full Figma design before the build. I turned that order around on purpose. I wrote a first draft of the copy myself and built straight away, because it is easier to cut from something that exists than to think up what is still missing. The preview was design and build in one, and the client approved the design on that preview in September.

After that approval every change was made in the browser, and each round was measured before and after. The tools were Figma, Claude Code for the code, Playwright for the measurements and Vercel for the preview.

**22 September and 28 October · A homepage that told its story twice.** Measured on the live preview, the homepage was long because it was built double. I rebuilt it around routes into the site. At 1440 wide it went from 7,737 px to 3,041 px.

**18 November · Eight logo hovers in one day.** The logo moves on hover. I rejected the version where the two halves of the H swap places as too busy, and one version later I saw two movements where one was meant. The eighth version is built from layers, because a trace showed 174 paint operations for one hover inside a single SVG. After the rebuild it was 9.

**19 November · One grid for the whole site.** Narrow blocks of text came from widths set in characters, and 104 blocks missed the column lines. The same day the whole site went onto one grid, from 2,209 deviations at 1440 to 7,372 passing checks on the live site and one failure.

**19 November · One logo, two places.** A change to the logo in the header quietly scaled the one in the footer as well. Since then, every change to a shared component starts with a search for every place it appears, in both languages, with screenshots before and after.

**22 November · A light mode next to the dark one.** Every colour rule now reads a role instead of a brand colour. The brand terracotta reaches 2.86 to 1 on cream, below the 3 to 1 that shapes need, so the light mode uses a darker terracotta. The round covered 384 page loads and 37,796 text elements. A second pass the next day still found 74 of the 236 brand logos at 1.03 to 1 on hover, and a print view that had turned dark green.

**22 November · Words that broke.** At 320 px wide a heading broke in the middle of a three-letter word. The first fix caused new breaks elsewhere. The final rule was measured word by word on every page, at nine widths, in light and dark, in two browser engines. Words never break mid-word, and email and web addresses never break with a hyphen.

**23 November · The grey edge.** Four colour variants in the stop-motion showed a faint dark line around the white chair, left over from the brown chair the white one was recoloured from. I wrote a check that measures the outer pixels of every cut-out image on both the light and the dark background, and repaired the edges from the inside out. On cream the average deviation of that edge went from 13.1 to 0.6. The check now runs on every new cut-out image.

<figure class="fig fig--duo fig--compare fig--paper fig--pin">
  <span class="fig__tile"><img src="/work/human-office/ho-edge-before.webp" alt="Before the edge repair, stop-motion frame 15 on the cream background: the white chair in full, then three zoomed crops of its outline with a thin dark line running along the edge." width="574" height="1580" loading="lazy" /><span class="fig__step"><b>Before</b></span></span>
  <span class="fig__tile"><img src="/work/human-office/ho-edge-after.webp" alt="After the edge repair, the same frame and the same three crops: the dark line is gone and the edge blends cleanly into the background." width="574" height="1580" loading="lazy" /><span class="fig__step"><b>After</b></span></span>
</figure>

I built the site in plain HTML, CSS and JavaScript, with no framework and no build step. A site that a small company will keep for years should not depend on a stack that ages faster than its furniture.

- Every page exists in Dutch and English.
- Everything works without JavaScript, and motion is added on top.
- The site has a light and a dark mode, built on role variables rather than fixed colours.
- Photos are never stretched, only cropped and scaled evenly, checked per image.
- The contact form sends through a server function, with clear feedback at every step.
- The FAQ carries structured data, and I audited the site for visibility in search and AI answer engines.

Afterwards I mirrored the live site back into Figma: a design system with variables for both modes, a component library and every page at desktop, tablet and phone size. Each section type is one component with its CSS class in the description, and every screen is built from instances of those components. In this project the code came first and Figma second, so the file matches what visitors see. Measured against the live site, the differences above 4 px went from 426 to 34, each of them explained.

<figure class="fig fig--bleed">
  <img src="/work/human-office/ho-figma-hifi-en.webp" alt="Overview of the page 13 - High fidelity EN in Figma: eight sections side by side, from Home and Projects to Made to order, Evidence, Human work, Journal and Contact, each holding the English screens at desktop, tablet and phone size." width="2728" height="940" loading="lazy" />
</figure>

<p class="note">07 · Working with AI</p>

## Working with AI

Claude Code wrote the code. Through almost the whole project it also wrote the scripts that measure the result, processed images, transcribed recordings and mirrored the site into Figma. I decided what was built, chose between variants, wrote or approved every sentence and judged each change live. Variants were built behind a switch in the address, so I could compare a grid, a menu or a sound on the real page before choosing.

Most of my working rules exist because something went wrong once. In mid September a sentence that nobody had supplied appeared on the site. I found it on 29 September, took it out and set the rule that nothing is added by way of explanation. On 31 October frames of the stop-motion had been swapped without my asking. I had them put back, and since then an image only changes when the instruction says so literally. From 19 September nothing was published unless I asked for it in so many words. Files are never deleted, only moved aside, and every changed file gets a dated backup next to it.

The checks I had automated are the ones I would skip by hand at this scale: the brightness of the outer three pixels of every cut-out on both backgrounds, every button on every page in both languages with its contrast and its states, word breaks at nine widths in two browser engines, the scale of every photo within one per cent in both directions and real touch swipes on a phone profile with Reduce motion on and off.

The limits are just as concrete. Claude cannot listen, so sound was mine to judge. The test browser has no address bar that slides in and out, so the height of the panel still needed my own iPhone. Twice a result was reported as passing and a later round measured otherwise: a border at 2.75 to 1 and the logo tiles in the light mode. I checked each change live myself.

<p class="note">08 · What Human Office has now</p>

## What Human Office has now

The site is built and running on staging, and the client is reviewing it before it replaces the current humanoffice.nl. There are no visitor figures yet, because it is not live.

What is there today: every page in Dutch and English, eleven projects where the newest one on the old site dated from 2023, the figures from the chain analysis on a page with their source, and the people from the workshop with a portrait and a quote. The opening image was in use before the site was. On 29 September the person who writes the company's tenders told me that every PDF they had submitted opened with it. On 6 November my main contact called the site the starting shot for bringing the rest of the company's material into one style.

Part of the result is what I left out. The assignment did not include a new logo, new photography, the copy or a CMS. The floor for the first version was at least the content of the current site in the new form. Project data, client logos and the films that explain the method were reused from what existed. A German version was dropped on 3 September. Ideas that did not fit went onto a list for a second phase, which grew from 13 points on 3 October to 25 on 12 November. All three ways out from the kick-off are on it: webcams in the halls, a client environment behind a login and the printed material.

I have kept the existing Analytics and Tag Manager setup, so visitor numbers carry over without a gap and the new site can be compared directly with the old one.

What I will measure after launch: visits, time spent on Made to order and Why not new? and how many contact requests come in through the form. I will update this page with real figures once there are enough of them to say something.

<div class="stats">
  <div><span>On staging</span><span>November 2026</span></div>
  <!-- TODO MARCO: fill in the live date at launch -->
  <div><span>Live</span><span>date to follow</span></div>
</div>

<p class="note">09 · What I would do differently</p>

## What I would do differently

The site has not been tested with the people it is for. No architect or buyer has used it in front of me. What I had instead was the owner and my main contact naming their readers in the kick-off, the reactions of people at Human Office to each version, a friend with his first smartphone who sat down with the site and is the reason many of the hints exist, my own iPhone and phone and tablet formats in the browser. A round on real devices through a testing service was planned and dropped.

I expected the photography to be the bottleneck and the text to be easy. It was the other way round. My first request for texts was a structured brief per page, and it was probably too open and too hard to start from. Once I had written a full draft myself, there was a text to react to.

The improvised studio for the chairs was my idea, on 2 October. Cutting those photographs out took a lot of work, and on 6 November the result was judged not high-end enough for the furniture, so I did the chairs again.

One simplification made things worse. I reduced Made to order to four categories, and on 30 October I noted that the page had not become better for it.

Doing the development myself meant I never had to go back to the drawing board to explain what I wanted. It also made the work bigger than planned, and I kept lists to stop it from taking twice the time.

## Credits

<!-- No agreement on naming the photographers was found in the meeting notes (the credit format has been an open action since 4 September), so no names are shown. TODO MARCO: add them once agreed. -->
- Photography: commissioned by Human Office
- Copy: Human Office, with concept copy by me <!-- TODO MARCO: wording still to be confirmed -->
- Research, strategy, design, build and project lead: Marco Ramos Steinfort, Witty Wolf Design
