---
title: "Sell the difference"
client: "FLIZpay"
tagline: "Sell the difference, not the checklist"
summary: "Redesigning FLIZpay's merchant dashboard and payment app around the cashback that sets them apart."
year: "2026"
publishDate: "2026-07-29"
dateModified: "2026-12-28"
role: "Product Designer, UX/UI · March to June 2026, with the FLIZ design and engineering team"
discipline: ["Research", "Product design", "Design system", "QA"]
thumb: "/thumbs/fliz.svg"
accent: "#80ed99"
ink: "#001f3f"
order: 1.5
featured: true
status: "published"
context: "A Berlin and London based open-banking payment company: a consumer app that pays merchants straight from your bank, and a merchant dashboard where the cashback is set up."
problem: "Every payment tool competes on the same checklist. The one thing FLIZpay did that nobody else did was the thing the product talked about least."
outcome: "March to June 2026 inside the FLIZ team across both surfaces: the merchant dashboard rebuilt around the cashback, plus product strategy, design system and QA."
metrics:
  - value: "2 surfaces"
    label: "Merchant dashboard and consumer payment app"
  - value: "Research → QA"
    label: "Strategy, UX/UI, design system, testing"
  - value: "5+ UX tasks"
    label: "Post-release fixes filed unprompted"
  - value: "250,000+"
    label: "Customers served, across 500+ partner businesses"
---

FLIZpay is a Berlin and London based payment company. You pay a shop straight from your bank account and FLIZ pays you a percentage back. Shops set that cashback themselves, in a separate merchant dashboard. From March to June 2026 I worked in the FLIZ team, under the design lead and next to the developers every day, working on both the app and the dashboard.

<p class="note">01 · The difference</p>

## What FLIZpay does that nobody else does

Every payment tool has invoicing, reporting, permissions and roles. Useful, expected and never the reason anyone switches. I compared the competitors feature by feature: first by hand, then with AI filling a matrix on parameters I had set, then by walking through their apps myself, because an unverified matrix is an opinion.

> The one thing FLIZpay did that nobody else did was the thing the product talked about least.

The cashback sat buried among a dozen features everyone has. So the job changed: stop matching the checklist and put the difference where nobody can miss it.

<div class="fz-cards" data-fz-in>
  <figure class="fz-card"><img src="/work/fliz/fliz-card-discount-system.png" alt="FLIZpay marketing card: the discount system, attracting first-time buyers with a welcome discount and keeping them with a recurring rate" loading="lazy" /><figcaption>Discount system</figcaption></figure>
  <figure class="fz-card"><img src="/work/fliz/fliz-card-self-service.png" alt="FLIZpay marketing card: self-service setup, configuring discounts and accepting payments without onboarding calls" loading="lazy" /><figcaption>Self service</figcaption></figure>
</div>

<p class="note">02 · The dashboard</p>

## The FLIZpay merchant dashboard, rebuilt around the cashback

Merchants do not take payments in the dashboard, the app does that. They come to set their cashback, see whether it works and keep the shop connected. We rebuilt the dashboard around that one job. I did much of the early work: the research, the structure and a stripped-down first version that proved the direction before anyone polished a pixel.

<figure class="fig fig--bare fz-shot fz-shot--wire" data-fz-parallax>
  <span class="fz-browser">
    <span class="fz-browser__bar" aria-hidden="true"><i></i><i></i><i></i><b>dashboard · MVP</b></span>
    <img src="/work/fliz/fliz-dashboard-wireframe.png" alt="The MVP for the FLIZpay dashboard overhaul: the dashboard structure: a KPI row, a transactions table and the discount areas, laid out before the high-fidelity pass" loading="lazy" />
  </span>
  <figcaption>The MVP for the overhaul: the dashboard structure, before the high-fidelity pass.</figcaption>
</figure>

<figure class="fig fig--bare fz-shot" data-fz-parallax>
  <span class="fz-browser">
    <span class="fz-browser__bar" aria-hidden="true"><i></i><i></i><i></i><b>FLIZ Company Account · Dashboard</b></span>
    <img src="/work/fliz/fliz-dashboard.png" alt="The high-fidelity FLIZpay merchant dashboard: a four-card KPI strip, a searchable and filterable transactions table with status pills, a discount setup panel, a discount-performance chart, and an installation guide" loading="lazy" />
  </span>
  <figcaption>The dashboard in high fidelity: KPIs, transactions, discount setup and performance, one screen you act from.</figcaption>
</figure>

Three decisions carry it:

- **Four numbers first.** Revenue, transactions, the active discount and new customers. "How are we doing?" is answered before the merchant clicks anything.
- **One status system.** Green is settled, amber is waiting, red has failed, grey was stopped. The same everywhere, so nobody has to guess whether a payment happened.
- **The discount gets its own place.** The one thing that makes FLIZ different lived in a row inside settings. I proposed moving it out, and it moved. A merchant sets a first-purchase rate and a standard rate, checks the live preview and publishes.

<div class="fz-kpi-pin" data-fz-kpi>
  <p class="fz-kpi-note">The sample values shown are the placeholder figures from the design file, not business results.</p>
  <dl class="fz-kpi">
    <div class="fz-kpi__card">
      <dt class="fz-kpi__label">Revenue this month</dt>
      <dd class="fz-kpi__value" data-fz-count data-count-to="12480.5" data-count-dec="2" data-count-euro="1">€ 12.480,50</dd>
      <dd class="fz-kpi__sub">+8.3% vs last month</dd>
    </div>
    <div class="fz-kpi__card">
      <dt class="fz-kpi__label">Transactions today</dt>
      <dd class="fz-kpi__value" data-fz-count data-count-to="47" data-count-dec="0">47</dd>
      <dd class="fz-kpi__sub">€1,240.00 total</dd>
    </div>
    <div class="fz-kpi__card">
      <dt class="fz-kpi__label">Active discount</dt>
      <dd class="fz-kpi__value" data-fz-count data-count-to="3.5" data-count-dec="1" data-count-suffix="%">3.5%</dd>
      <dd class="fz-kpi__sub">First purchase: 5%</dd>
    </div>
    <div class="fz-kpi__card">
      <dt class="fz-kpi__label">New customers (30d)</dt>
      <dd class="fz-kpi__value" data-fz-count data-count-to="89" data-count-dec="0">89</dd>
      <dd class="fz-kpi__sub">Via discount incentive</dd>
    </div>
  </dl>
</div>

<dl class="fz-status" data-fz-in>
  <div class="fz-status__card">
    <dt class="fz-pill fz-pill--done">Completed</dt>
    <dd>Payment successfully processed and settled into your account.</dd>
  </div>
  <div class="fz-status__card">
    <dt class="fz-pill fz-pill--pending">Pending</dt>
    <dd>Payment initiated, awaiting bank confirmation.</dd>
  </div>
  <div class="fz-status__card">
    <dt class="fz-pill fz-pill--failed">Failed</dt>
    <dd>Payment could not be processed. Check transaction details.</dd>
  </div>
  <div class="fz-status__card">
    <dt class="fz-pill fz-pill--canceled">Canceled</dt>
    <dd>Transaction was canceled by the user or system.</dd>
  </div>
</dl>

<figure class="fig fig--bare fz-shot" data-fz-parallax>
  <span class="fz-browser">
    <span class="fz-browser__bar" aria-hidden="true"><i></i><i></i><i></i><b>Set discount</b></span>
    <img src="/work/fliz/fliz-set-discount.png" alt="The FLIZpay Set Discount area: separate first-purchase and standard discount controls with percentage inputs and toggles, and a live preview of the customer-facing offer" loading="lazy" />
  </span>
  <figcaption>Discount setup as its own area: first-purchase versus standard, with a live preview before publish.</figcaption>
</figure>

The interface calls the rate a discount. The customer receives it as cashback.

Onboarding changed too. A heavy tutorial that people skipped became a calm, step-by-step guide, with Stripe's documentation as the reference. Wireframes first, polish second.

<figure class="fig fig--bare fz-shot fz-shot--tall" data-fz-parallax>
  <span class="fz-browser">
    <span class="fz-browser__bar" aria-hidden="true"><i></i><i></i><i></i><b>Help center · Installation guide</b></span>
    <img src="/work/fliz/fliz-installation-guide.png" alt="The FLIZpay installation guide: a clean, sequential static documentation layout stepping a merchant through selecting a platform, installing the plugin, generating an API key, setting a discount and uploading a logo" loading="lazy" />
  </span>
  <figcaption>The installation guide: static, sequential documentation over a tutorial nobody finished.</figcaption>
</figure>

<p class="note">03 · The app</p>

## The FLIZpay app: saved offers nobody could find

In the app, the catalogue, saved offers and filters sat two or three taps deep, with no way in from the home screen. The best reason to open the app was the hardest thing to reach. I mapped the full user flow in FigJam to prove it and turned it into a ticket. The CEO, the CTO and the design lead confirmed it, and bringing offers to the front became the work.

My first proposal was a hub button. I dropped it for a bottom navigation, with settings and profile behind a profile button at the top. Offers moved to the first screen: category chips, a saved-offers tile and a deal of the week. The lead engineer arrived at the same direction on his own. The sharpest cut was not mine: the product manager and the CEO removed sending and receiving money from the app altogether.

<div class="fz-gallery" data-fz-gallery>
  <div class="fz-gallery__track" data-fz-track>
    <figure class="fz-slide"><span class="fz-phone"><img src="/work/fliz/fliz-concept-a-bottom-nav.png" alt="Consumer app concept A: a homescreen with category chips, a saved-offers row, a deal-of-the-week card and a bottom navigation bar" loading="lazy" /></span><figcaption>Concept A · homepage entry points + bottom nav, the direction that won</figcaption></figure>
    <figure class="fz-slide"><span class="fz-phone"><img src="/work/fliz/fliz-concept-b-hub-button.png" alt="Consumer app concept B: a central hub button navigation pattern" loading="lazy" /></span><figcaption>Concept B · the hub button, my first proposal, killed by me</figcaption></figure>
    <figure class="fz-slide"><span class="fz-phone"><img src="/work/fliz/fliz-concept-c-gift-card.png" alt="Consumer app concept C: a gift-card-world browsing pattern" loading="lazy" /></span><figcaption>Concept C · gift-card world</figcaption></figure>
    <figure class="fz-slide"><span class="fz-phone"><img src="/work/fliz/fliz-app-homescreen.png" alt="The consumer app homescreen with send-funds and offers surfaced on entry" loading="lazy" /></span><figcaption>Homescreen · offers surfaced on entry</figcaption></figure>
    <figure class="fz-slide"><span class="fz-phone"><img src="/work/fliz/fliz-deal-of-the-week.png" alt="The deal-of-the-week card with a time-left badge marked by a flame for urgency" loading="lazy" /></span><figcaption>Deal of the week · time-left badge</figcaption></figure>
    <figure class="fz-slide"><span class="fz-phone"><img src="/work/fliz/fliz-nav-glass.png" alt="The later glass-effect iteration of the app homescreen: transactions, prepaid deals and a floating glass bottom menu over the content" loading="lazy" /></span><figcaption>The glass iteration · where the direction landed</figcaption></figure>
  </div>
  <p class="fz-gallery__hint" aria-hidden="true">Scroll →</p>
</div>

Small signals mattered as well. Saving an offer was a paperclip, which says "attach", so it became a heart. The deal of the week got a flame, because it expires.

<p class="note">04 · The file</p>

## Cleaning the FLIZpay Figma file

Before I could design anything new, the file needed tidying. Around 1,150 layers renamed to sentence case, around 50 English and German strings fixed, and two written guides, one on variables and one on localisation, so the next designer does not have to guess.

The identity had just taken a new direction under the design lead, and I helped push it through the product, icons included. I also tested builds on TestFlight, ran the Clarity tests and filed more than five UX issues after release without being asked, each written up as a retention or activation problem.

<p class="note">Use of AI</p>

## Use of AI at FLIZpay

AI filled the competitor matrix, did the bulk of the layer renaming and drafted the localisation variants. Gemini generated icons for the new brand direction. I wrote the briefs, chose between the results and checked them one by one. Nothing AI produced shipped unreviewed.

<p class="note">What shipped</p>

## What shipped at FLIZpay

Everything. What was designed one day was often live the next. The overhaul made the dashboard far clearer, down to the first-time hints. What I cannot give you is a figure: I left in June and have no numbers to show for it.

<p class="note">What it taught me</p>

## What FLIZpay taught me

- Nobody switches for the features everyone has. The job was moving the one real difference from the footnote to the headline.
- A merchant who has signed up does not need the pitch again. They need the payoff within reach.
- What a product is best at should never live in a settings row.
