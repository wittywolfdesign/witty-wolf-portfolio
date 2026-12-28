---
title: "Verkoop het verschil"
client: "FLIZpay"
tagline: "Verkoop het verschil, niet de checklist"
summary: "Het merchant-dashboard en de betaalapp van FLIZpay opnieuw ontworpen, rond de cashback die ze onderscheidt."
year: "2026"
publishDate: "2026-07-29"
dateModified: "2026-12-28"
role: "Product Designer, UX/UI · maart tot juni 2026, met het design- en engineeringteam van FLIZ"
discipline: ["Research", "Product design", "Design system", "QA"]
thumb: "/thumbs/fliz.svg"
accent: "#80ed99"
ink: "#001f3f"
order: 1.5
featured: true
status: "published"
context: "Een open-banking betaalbedrijf gevestigd in Berlijn en Londen: een consumentenapp die rechtstreeks vanaf je bank aan winkels betaalt, en een merchant-dashboard waar de cashback wordt ingesteld."
problem: "Elke betaaltool concurreert op dezelfde checklist. Het enige dat FLIZpay anders deed dan de rest was nou net het ding waar het product het minst over sprak."
outcome: "Maart tot juni 2026 binnen het FLIZ-team, op beide producten: het merchant-dashboard herbouwd rond de cashback, plus productstrategie, design system en QA."
metrics:
  - value: "2 producten"
    label: "Merchant-dashboard en consumenten-betaalapp"
  - value: "Research → QA"
    label: "Strategie, UX/UI, design system, testing"
  - value: "5+ UX-taken"
    label: "Post-release fixes, ongevraagd ingediend"
  - value: "250.000+"
    label: "Klanten bediend, bij ruim 500 aangesloten bedrijven"
---

FLIZpay is een betaalbedrijf uit Berlijn en Londen. Je betaalt een winkel rechtstreeks vanaf je bankrekening en FLIZ betaalt je een percentage terug. Winkels stellen die cashback zelf in, in een apart merchant-dashboard. Van maart tot juni 2026 werkte ik in het FLIZ-team, onder de design lead en elke dag naast de developers, aan zowel de app als het dashboard.

<p class="note">01 · Het verschil</p>

## Wat FLIZpay doet en niemand anders

Elke betaaltool heeft facturatie, rapportages, rechten en rollen. Handig, verwacht en nooit de reden dat iemand overstapt. Ik vergeleek de concurrenten functie voor functie: eerst met de hand, daarna liet ik AI een matrix vullen op parameters die ik had vastgelegd, en tot slot liep ik zelf door hun apps, want een ongecontroleerde matrix is een mening.

> Wat FLIZpay uniek maakte, was precies waar het product het minst over sprak.

De cashback lag begraven tussen een dozijn functies die iedereen heeft. Dus de opdracht veranderde: stop met het afvinken van de checklist en zet het verschil waar niemand het kan missen.

<div class="fz-cards" data-fz-in>
  <figure class="fz-card"><img src="/work/fliz/fliz-card-discount-system.png" alt="FLIZpay-marketingkaart: het discount-systeem, dat nieuwe klanten binnenhaalt met een welkomstpercentage en ze vasthoudt met een terugkerend percentage" loading="lazy" /><figcaption>Discount system</figcaption></figure>
  <figure class="fz-card"><img src="/work/fliz/fliz-card-self-service.png" alt="FLIZpay-marketingkaart: self-service opzet, discounts instellen en betalingen aannemen zonder onboardingsgesprekken" loading="lazy" /><figcaption>Self service</figcaption></figure>
</div>

<p class="note">02 · Het dashboard</p>

## Het merchant-dashboard van FLIZpay, herbouwd rond de cashback

Merchants nemen geen betalingen aan in het dashboard, dat doet de app. Ze komen er om hun cashback in te stellen, te zien of die werkt en de winkel verbonden te houden. Rond die ene taak hebben we het dashboard herbouwd. Veel van het vroege werk was van mij: het onderzoek, de structuur en een kale eerste versie die de richting bewees voordat iemand een pixel oppoetste.

<figure class="fig fig--bare fz-shot fz-shot--wire" data-fz-parallax>
  <span class="fz-browser">
    <span class="fz-browser__bar" aria-hidden="true"><i></i><i></i><i></i><b>dashboard · MVP</b></span>
    <img src="/work/fliz/fliz-dashboard-wireframe.png" alt="De MVP voor de overhaul van het FLIZpay-dashboard: de dashboardstructuur, een KPI-rij, een transactietabel en de discount-onderdelen, opgezet voor de high-fidelity-slag" loading="lazy" />
  </span>
  <figcaption>De MVP voor de overhaul: de dashboardstructuur, voor de high-fidelity-slag.</figcaption>
</figure>

<figure class="fig fig--bare fz-shot" data-fz-parallax>
  <span class="fz-browser">
    <span class="fz-browser__bar" aria-hidden="true"><i></i><i></i><i></i><b>FLIZ Company Account · Dashboard</b></span>
    <img src="/work/fliz/fliz-dashboard.png" alt="Het high-fidelity FLIZpay merchant-dashboard: een KPI-strip met vier kaarten, een doorzoekbare en filterbare transactietabel met status-pills, een discount-instelpaneel, een discount-prestatiegrafiek en een installatiegids" loading="lazy" />
  </span>
  <figcaption>Het dashboard in high fidelity: KPI's, transacties, discount instellen en prestaties, één scherm om vanuit te werken.</figcaption>
</figure>

Drie beslissingen dragen het:

- **Eerst vier getallen.** Omzet, transacties, de actieve discount en nieuwe klanten. "Hoe staan we ervoor?" is beantwoord voordat de merchant ergens op klikt.
- **Eén statussysteem.** Groen is afgehandeld, amber wacht, rood is mislukt, grijs is gestopt. Overal hetzelfde, zodat niemand hoeft te raden of een betaling is gelukt.
- **De discount krijgt een eigen plek.** Het enige wat FLIZ anders maakt, stond in een regel binnen de instellingen. Ik stelde voor het daar weg te halen, en dat gebeurde. Een merchant stelt een tarief in voor de eerste aankoop en een standaardtarief, bekijkt de live preview en publiceert.

<div class="fz-kpi-pin" data-fz-kpi>
  <p class="fz-kpi-note">De getoonde voorbeeldwaarden zijn placeholder-cijfers uit het designbestand, geen bedrijfsresultaten.</p>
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
    <dd>Betaling succesvol verwerkt en op je account bijgeschreven.</dd>
  </div>
  <div class="fz-status__card">
    <dt class="fz-pill fz-pill--pending">Pending</dt>
    <dd>Betaling gestart, wacht op bevestiging van de bank.</dd>
  </div>
  <div class="fz-status__card">
    <dt class="fz-pill fz-pill--failed">Failed</dt>
    <dd>Betaling kon niet worden verwerkt. Controleer de transactiegegevens.</dd>
  </div>
  <div class="fz-status__card">
    <dt class="fz-pill fz-pill--canceled">Canceled</dt>
    <dd>Transactie geannuleerd door de gebruiker of het systeem.</dd>
  </div>
</dl>

<figure class="fig fig--bare fz-shot" data-fz-parallax>
  <span class="fz-browser">
    <span class="fz-browser__bar" aria-hidden="true"><i></i><i></i><i></i><b>Set discount</b></span>
    <img src="/work/fliz/fliz-set-discount.png" alt="Het FLIZpay Set Discount-scherm: aparte controls voor first-purchase- en standaard-discount met percentage-invoer en toggles, en een live preview van de aanbieding voor de klant" loading="lazy" />
  </span>
  <figcaption>Discount instellen als een eigen plek: first-purchase versus standaard, met een live preview voor publiceren.</figcaption>
</figure>

De interface noemt het tarief een discount. De klant ontvangt het als cashback.

De onboarding veranderde ook. Een zware tutorial die iedereen oversloeg werd een rustige gids, stap voor stap, met de documentatie van Stripe als referentie. Eerst wireframes, dan pas de afwerking.

<figure class="fig fig--bare fz-shot fz-shot--tall" data-fz-parallax>
  <span class="fz-browser">
    <span class="fz-browser__bar" aria-hidden="true"><i></i><i></i><i></i><b>Help center · Installation guide</b></span>
    <img src="/work/fliz/fliz-installation-guide.png" alt="De FLIZpay-installatiegids: een strakke, stapsgewijze statische documentatielayout die een merchant door platform kiezen, plugin installeren, API-key genereren, discount instellen en logo uploaden loodst" loading="lazy" />
  </span>
  <figcaption>De installatiegids: statische, stapsgewijze documentatie in plaats van een tutorial die niemand afmaakte.</figcaption>
</figure>

<p class="note">03 · De app</p>

## De FLIZpay-app: saved offers die niemand kon vinden

In de app zaten de catalogus, saved offers en filters twee of drie tikken diep, zonder ingang vanaf het startscherm. De beste reden om de app te openen was het moeilijkst te bereiken. Ik tekende de volledige user flow uit in FigJam om het te bewijzen en maakte er een ticket van. De CEO, de CTO en de design lead bevestigden het, en de aanbiedingen naar voren halen werd het werk.

Mijn eerste voorstel was een hub-knop. Die liet ik vallen voor een navigatiebalk onderin, met instellingen en profiel achter een profielknop bovenin. De aanbiedingen verhuisden naar het eerste scherm: categoriechips, een tegel voor saved offers en een deal van de week. De lead engineer kwam los van mij op dezelfde richting uit. De scherpste ingreep was niet van mij: de productmanager en de CEO haalden geld versturen en ontvangen helemaal uit de app.

<div class="fz-gallery" data-fz-gallery>
  <div class="fz-gallery__track" data-fz-track>
    <figure class="fz-slide"><span class="fz-phone"><img src="/work/fliz/fliz-concept-a-bottom-nav.png" alt="Consumenten-app concept A: een homescreen met categorie-chips, een saved-offers-rij, een deal-of-the-week-kaart en een bottom nav" loading="lazy" /></span><figcaption>Concept A · ingangen op de homepage + bottom nav, de richting die won</figcaption></figure>
    <figure class="fz-slide"><span class="fz-phone"><img src="/work/fliz/fliz-concept-b-hub-button.png" alt="Consumenten-app concept B: een navigatiepatroon met een centrale hub-knop" loading="lazy" /></span><figcaption>Concept B · de hub-knop, mijn eerste voorstel, zelf gekild</figcaption></figure>
    <figure class="fz-slide"><span class="fz-phone"><img src="/work/fliz/fliz-concept-c-gift-card.png" alt="Consumenten-app concept C: een browse-patroon in de vorm van een gift-card-wereld" loading="lazy" /></span><figcaption>Concept C · gift-card-wereld</figcaption></figure>
    <figure class="fz-slide"><span class="fz-phone"><img src="/work/fliz/fliz-app-homescreen.png" alt="Het homescreen van de consumenten-app met send funds en offers meteen zichtbaar" loading="lazy" /></span><figcaption>Homescreen · offers meteen zichtbaar</figcaption></figure>
    <figure class="fz-slide"><span class="fz-phone"><img src="/work/fliz/fliz-deal-of-the-week.png" alt="De deal-of-the-week-kaart met een tijd-resterend-badge, gemarkeerd met een vlam voor urgentie" loading="lazy" /></span><figcaption>Deal of the week · tijd-resterend-badge</figcaption></figure>
    <figure class="fz-slide"><span class="fz-phone"><img src="/work/fliz/fliz-nav-glass.png" alt="De latere glass-effect-iteratie van het app-homescreen: transacties, prepaid deals en een zwevend glazen bottom-menu over de content" loading="lazy" /></span><figcaption>De glass-iteratie · waar de richting landde</figcaption></figure>
  </div>
  <p class="fz-gallery__hint" aria-hidden="true">Scroll →</p>
</div>

Kleine signalen telden ook. Een aanbieding bewaren was een paperclip, en die zegt "bijvoegen", dus het werd een hartje. De deal van de week kreeg een vlam, want die verloopt.

<p class="note">04 · Het bestand</p>

## Het Figma-bestand van FLIZpay opruimen

Voordat ik iets nieuws kon ontwerpen, moest het bestand op orde. Zo'n 1.150 lagen hernoemd naar sentence case, zo'n 50 Engelse en Duitse teksten gecorrigeerd en twee geschreven handleidingen, één over variabelen en één over lokalisatie, zodat de volgende ontwerper niet hoeft te gokken.

De identiteit had onder de design lead net een nieuwe richting gekregen, en ik hielp die door het hele product te trekken, iconen incluis. Ik testte ook builds op TestFlight, draaide de Clarity-tests en diende na de release ongevraagd meer dan vijf UX-issues in, elk beschreven als een retentie- of activatieprobleem.

<p class="note">AI-gebruik</p>

## AI-gebruik bij FLIZpay

AI vulde de concurrentiematrix, deed het grootste deel van het hernoemen van lagen en schreef de eerste lokalisatievarianten. Gemini genereerde iconen voor de nieuwe merkrichting. Ik schreef de briefings, koos tussen de resultaten en controleerde ze één voor één. Niets wat AI maakte ging ongezien live.

<p class="note">Wat er live ging</p>

## Wat er live ging bij FLIZpay

Alles. Wat de ene dag werd ontworpen, stond de volgende vaak al live. De overhaul maakte het dashboard een stuk helderder, tot en met de first-time hints. Wat ik je niet kan geven is een cijfer: ik vertrok in juni en heb geen getallen om te laten zien.

<p class="note">Wat ik ervan leerde</p>

## Wat FLIZpay me leerde

- Niemand stapt over voor functies die iedereen heeft. Het werk was het ene echte verschil van de voetnoot naar de kop verplaatsen.
- Een merchant die zich heeft aangemeld hoeft de pitch niet nog eens te horen. Die wil de opbrengst binnen handbereik.
- Waar een product het best in is, hoort nooit in een regel bij de instellingen.
