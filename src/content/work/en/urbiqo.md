---
title: "Fixing trust issues"
client: "Urbiqo"
tagline: "Verifying hosts and tenants before anything goes wrong"
summary: "How excluded tenants and risk-averse hosts end up on the same platform."
year: "Since 2025"
publishDate: "2026-07-08"
dateModified: "2026-12-28"
role: "Product Designer, Co-founder & Developer"
discipline: ["Research", "Product design", "Design system", "Front-end"]
thumb: "/thumbs/urbiqo.svg"
accent: "#C25A3C"
ink: "#ffffff"
order: 2
featured: true
status: "published"
# STAGING URL — swap to the production URL at launch. Single source for the "live" CTA.
liveUrl: "https://staging.urbiqo.com/en"
context: "A two-sided SaaS marketplace for urban rentals, in active development."
problem: "Room rentals run on blind trust. Hosts and tenants commit before anyone knows who they are dealing with."
outcome: "Designed end to end, then built by me on Next.js. The platform is live on staging; launch still ahead, no user metrics yet."
metrics:
  - value: "On staging"
    label: "Built and live, launch ahead"
  - value: "4 months"
    label: "Research to production UI"
  - value: "2-sided"
    label: "Tenants and hosts, one platform"
---

Madrid is booming and its rental market has not caught up. The filters are stuck in another decade: no permanent contract, no flat. That locks out tenants who can pay perfectly well and leaves hosts choosing from a smaller pool. Urbiqo is the rental platform I co-founded to fix that. I designed it, then built it.

<p class="note">01 · The problem</p>

## The problem Urbiqo solves: solvent, and still locked out

Freelancers and expats get turned away for lacking a standard payslip, however much they earn. Hosts are stuck too: paperwork is the only risk tool they have, so they use it. An empty month costs money, an unpaid month costs more.

<div class="board">
  <div>
    <h3 class="persona__k">THE TENANT · freelancer, solvent, no payslip</h3>
    <p>Stable annual income, no fixed monthly contract. They stall at the
    upload screen because the form expects a payslip that does not exist.
    They need alternative proofs read as legitimate evidence.</p>
  </div>
  <div>
    <h3 class="persona__k">THE HOST · one empty month vs one unpaid month</h3>
    <p>An empty month costs money; an unpaid month costs more. Paperwork is
    their proxy for reliability because nothing better is on offer. They
    need a signal that does not filter out good tenants for the wrong
    reasons.</p>
  </div>
</div>

Urbiqo keeps the paperwork and adds more ways in. Bank statements and invoices count next to the payslip, because they show cash flow as it is now. Employer letters and tax returns were considered and dropped: both lag behind. A tenant can name a guarantor, and an optional background step lets them tell hosts why they are moving and how they rented before.

> The problem was never the listing. It was the leap of faith on both sides of it.

<p class="note">02 · Verification</p>

## How verification works on Urbiqo

Before any screens, I mapped the full flow for both sides, from first login to payment. That map fixed three rules: browsing stays open without an account, verification becomes mandatory when you apply or list, and a verified profile can be reused for every application.

<figure class="fig fig--bleed fig--sheet">
  <img src="/work/urbiqo/urbiqo-user-flow.png" alt="Swim-lane user flow for tenants and hosts, from first login through verification, application and payment" loading="lazy" />
  <figcaption>The full flow, both sides, from first login to payment.</figcaption>
</figure>

<figure class="fig fig--mid fig--pin">
  <img src="/work/urbiqo/urbiqo-user-flow-detail.png" alt="Detail of the user flow at reading size: the host chooses freemium or premium, pays by Visa, Bizum or PayPal, passes the verification check and only then reaches the verified host state" loading="lazy" />
  <figcaption>The same map at reading size: hosts pick freemium or premium, pay, and only a verified host gets to list.</figcaption>
</figure>

Documents are read by OCR, with a human reviewing the edge cases. The host sees the result before any meeting: one card with email, phone, ID and background check, each with its own status. Hosts declare who they are too: owner, tenant or intermediary.

<figure class="fig fig--paper fig--bleed">
  <img src="/work/urbiqo/urbiqo-service-blueprint.png" alt="Service blueprint mapping frontstage screens against backstage system logic, with conditional workflows for freelancers, OCR validation and risk scoring that triggers manual review" loading="lazy" />
  <figcaption>The service blueprint: frontstage screens against backstage logic, with conditional workflows for freelancers, OCR validation and risk scoring that triggers manual review.</figcaption>
</figure>

<figure class="fig fig--paper fig--card">
  <img src="/work/urbiqo/urbiqo-live-trust-step.png" alt="Trust and Safety card on a live Urbiqo listing: Email verified, Phone pending, Identity pending" loading="lazy" />
  <figcaption>The verification card the host sees before any meeting: one state per signal.</figcaption>
</figure>

On the Madrid market nobody else combines this kind of verification with prices a freelancer can afford.

<figure class="fig">
  <img class="fig__theme fig__theme--light" src="/work/urbiqo/urbiqo-positioning-light.png" alt="Market positioning map placing Urbiqo as the most specialised player against mass-market platforms like Idealista and full-service providers like Vitalhouse. The legend still says Arcano, taped over and corrected to Urbiqo by hand" loading="lazy" />
  <img class="fig__theme fig__theme--dark" src="/work/urbiqo/urbiqo-positioning-dark.png" alt="Market positioning map placing Urbiqo as the most specialised player against mass-market platforms like Idealista and full-service providers like Vitalhouse. The legend still says Arcano, taped over and corrected to Urbiqo by hand" loading="lazy" />
  <figcaption>The positioning map predates the rename, hence the tape: Arcano then, Urbiqo now, holding the niche between mass market and full service.</figcaption>
</figure>

<p class="note">03 · Identity</p>

## The Urbiqo identity

Urbiqo is about trust, so the identity had to feel calm before it felt clever. A teal family carries the whole interface. Terracotta is the only warm colour, and it means one thing: you are here. An active nav item, the account area, one call to action. Nothing else.

Two choices did most of the work. Nothing is round, not even avatars, because sharp corners read as documents and contracts rather than an app that wants a hug. And warm colour stays at roughly ten percent. A full terracotta primary button was tried and rejected as too loud.

Headings in Raleway, body in Source Sans 3. Illustrations show Madrid as it is: apartment blocks, iron balconies, terracotta roofs, no suburban lawns.

<figure class="fig fig--paper">
  <img src="/work/urbiqo/urbiqo-design-system.png" alt="Urbiqo design system reference sheet with brand identity, typography, colour palette and mobile UI screens" loading="lazy" />
  <figcaption>The design system: identity, type, colour and components in one reference.</figcaption>
</figure>

<p class="note">04 · The file</p>

## How Urbiqo is built in Figma

Everything on the platform comes from one Figma file: tokens first, components second, screens last. Colour, type and spacing live as variables, so dark mode and the Spanish version are a mode switch, not a second file.

The status pill is the clearest example. Four states, one component: Active, Pending, Attention, Issue. One colour and one label per state, reused on listings, the host dashboard and the verification flow. A new screen never gets to invent its own idea of "almost verified".

<p class="note">05 · The build</p>

## Designing Urbiqo was the easy part

Then I built it, on Next.js. AI wrote the code, I briefed it, reviewed it and sent it back until it matched the design. Building your own design is the most honest usability test it will ever get. A flow that looked clean in Figma met loading states, empty states and awkward real content. I was the designer who had to admit it and the developer who had to fix it, so a round of changes took minutes, not sprints.

<div class="skyline-head" data-skyline>
  <span class="skyline-break" aria-hidden="true">
    <svg viewBox="0 0 275 124" fill="none" preserveAspectRatio="xMidYMid meet">
      <path d="M0 121H22.218V103.532H40.2439V77.5423H73.3613V121H90.968V60.9261L108.155 38.7711L127.02 60.9261V121H153.849V23.8592H167.264M167.264 23.8592V0M167.264 23.8592H183.194V121H207.088V55.8134H235.595V121H275" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </span>
  <p class="skyline-break-title">Why <span>Urbiqo</span></p>
</div>

<figure class="fig fig--paper">
  <img src="/work/urbiqo/urbiqo-live-search.png" alt="Urbiqo search page: title, with Type, price and size filters above the results grid of six Madrid listings" loading="lazy" />
  <figcaption>Search on staging: type, price and size filters over the results.</figcaption>
</figure>

<figure class="fig fig--paper">
  <img src="/work/urbiqo/urbiqo-live-listing.png" alt="Urbiqo listing for a private room in Salamanca: gallery, amenities and a neighbourhood map" loading="lazy" />
  <figcaption>A live listing: gallery, amenities, neighbourhood notes and map.</figcaption>
</figure>

What changed in code:

- **The host flow.** Hosts had a separate verification flow. I folded it into the listing flow, one page, because putting a place online has to be simple.
- **The restless card.** Real descriptions vary in length, so the "More details" button never sat still. The title now clamps to one line, the description to three and the whole card is the click target.

<figure class="fig fig--paper fig--duo">
  <figure class="fig__tile"><img src="/work/urbiqo/urbiqo-card-design.png" alt="A designed Urbiqo listing card: image, price, title, a location row with a pin, room type and size, amenities, then a description and a More details button" loading="lazy" /><figcaption>As designed: a location row and a button after a description of unknown length.</figcaption></figure>
  <figure class="fig__tile"><img src="/work/urbiqo/urbiqo-card-rebuilt.png" alt="The rebuilt Urbiqo listing card: image, price, a one-line title, room type and size and a clamped description, with no button" loading="lazy" /><figcaption>As built: one-line title, three-line description, the card itself is the target.</figcaption></figure>
</figure>

- **Honest pills.** In Figma the four states were a legend. In code every pill needed a source of truth. One blanket "something went wrong" was split into its real causes, so a red pill always means one specific thing.

<figure class="fig fig--paper">
  <img src="/work/urbiqo/urbiqo-host-dashboard.png" alt="The Urbiqo host dashboard: the signals Email, Phone, Identity, Payout and Agreement each carry their own state, beside a legend of Active, Pending, Attention and Issue" loading="lazy" />
  <figcaption>The host dashboard: five signals, five independent states, one legend.</figcaption>
</figure>

- **Half the words.** The design file flips every string with one variable. The build corrected me: interface copy translates, but listings live in the database, so a Spanish page still speaks English wherever the data does. And Spanish runs long enough to break cards the English never stressed.

<figure class="fig fig--paper fig--duo">
  <span class="fig__tile"><img src="/work/urbiqo/urbiqo-live-listing.png" alt="The same Urbiqo listing, in English" loading="lazy" /></span>
  <span class="fig__tile"><img src="/work/urbiqo/urbiqo-live-es.png" alt="The same Urbiqo listing, in Spanish" loading="lazy" /></span>
  <figcaption>The same listing, English and Spanish, one variable build.</figcaption>
</figure>

<figure class="fig fig--paper">
  <img src="/work/urbiqo/urbiqo-card-es-truncated.png" alt="A Spanish Urbiqo listing card with its title truncated by an ellipsis where the shorter English title fit" loading="lazy" />
  <figcaption>Spanish runs longer: the same card component, truncated where the English title fit.</figcaption>
</figure>

<p class="note">Use of AI</p>

## Use of AI on Urbiqo

Two kinds, and they should not be confused. The build: AI wrote the whole platform under my direction. The product: Urbiqo itself relies on AI that can be wrong, because OCR reads the documents. So I designed for the misses: manual review catches the edge cases, risk scoring escalates to a human and every status pill says why it is red.

<p class="note">Along the way</p>

## What I changed on Urbiqo along the way

Most of it. The Figma design was finished before I wrote a line of code, and the build kept disagreeing with it. Testing it myself, over and over, showed me what could be simpler. I simplified the verification flows more than once, because every extra step that looked thorough in a diagram felt like an obstacle on a real screen. If I started again, I would build sooner and draw less.

<p class="note">Honestly, though</p>

## Where Urbiqo stands, and what it taught me

Urbiqo has been on staging since 6 July 2026, in English and Spanish, from search to application, with sample listings until real ones arrive. Launch is still ahead: the legal side has to be ready for possible new rental legislation first. So there are no user numbers to quote. What building it taught me:

- Two-sided trust is its own discipline. Everything that makes life easier for tenants makes hosts more nervous. That tension shaped the whole product.
- A founder's idea and a buildable product are further apart than they look. The design work was turning a clear vision into conditions, states and edge cases.
- Looks carry more trust than I gave them credit for. People hand over personal documents here. I would budget more time for that layer next time.

<div class="stats">
  <div><span>Built</span><span>live on staging, by me, on Next.js</span></div>
  <div><span>6 Jul 2026</span><span>went live on staging, now in QA</span></div>
  <div><span>Launch</span><span>still ahead</span></div>
</div>
