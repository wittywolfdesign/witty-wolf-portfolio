---
title: "Vertrouwensproblemen oplossen"
client: "Urbiqo"
tagline: "Hosts en huurders verifiëren voordat er iets misgaat"
summary: "Hoe buitengesloten huurders en risicomijdende hosts op hetzelfde platform belanden."
year: "Sinds 2025"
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
# STAGING URL — bij launch omzetten naar productie. Eén bron voor de live-CTA.
liveUrl: "https://staging.urbiqo.com/en"
context: "Een tweezijdige SaaS-marktplaats voor stedelijke verhuur, in actieve ontwikkeling."
problem: "Kamerverhuur draait op blind vertrouwen. Hosts en huurders committeren zich voordat iemand weet met wie ze te maken hebben."
outcome: "End-to-end ontworpen en daarna zelf gebouwd op Next.js. Het platform draait live op staging; de launch komt nog, gebruikersdata dus ook."
metrics:
  - value: "Op staging"
    label: "Gebouwd en live, launch komt nog"
  - value: "4 maanden"
    label: "Van research tot productie-UI"
  - value: "Tweezijdig"
    label: "Huurders en hosts, één platform"
---

Madrid groeit hard en de huurmarkt is niet meegegroeid. De filters stammen uit een ander tijdperk: geen vast contract, geen woning. Dat sluit huurders buiten die prima kunnen betalen en laat hosts kiezen uit een kleinere groep. Urbiqo is het huurplatform dat ik mede heb opgericht om dat op te lossen. Ik heb het ontworpen en daarna gebouwd.

<p class="note">01 · Het probleem</p>

## Het probleem dat Urbiqo oplost: solvent, en toch buitengesloten

Freelancers en expats worden afgewezen omdat ze geen standaard loonstrook hebben, hoeveel ze ook verdienen. Hosts zitten ook klem: papierwerk is hun enige middel om risico in te schatten, dus dat gebruiken ze. Een lege maand kost geld, een onbetaalde maand kost meer.

<div class="board">
  <div>
    <h3 class="persona__k">DE HUURDER · freelancer, solvent, geen loonstrook</h3>
    <p>Stabiel jaarinkomen, geen vast maandcontract. Ze stranden bij het
    uploadscherm omdat het formulier een loonstrook verwacht die niet
    bestaat. Ze hebben alternatieve bewijzen nodig die als volwaardig
    gelden.</p>
  </div>
  <div>
    <h3 class="persona__k">DE HOST · één lege maand vs één onbetaalde maand</h3>
    <p>Een lege maand kost geld; een onbetaalde maand kost meer. Papierwerk
    is hun maatstaf voor betrouwbaarheid omdat er niets beters is. Ze
    hebben een signaal nodig dat goede huurders niet om de verkeerde
    redenen wegfiltert.</p>
  </div>
</div>

Urbiqo houdt het papierwerk en voegt ingangen toe. Bankafschriften en facturen tellen mee naast de loonstrook, omdat ze laten zien hoe het geld nu binnenkomt. Werkgeversverklaringen en belastingaangiftes zijn overwogen en afgevallen: beide lopen achter. Huurders kunnen een garantsteller opgeven, en in een optionele stap vertellen ze hosts waarom ze verhuizen en hoe ze eerder huurden.

> Het probleem was nooit de advertentie. Het was de sprong in het diepe aan beide kanten ervan.

<p class="note">02 · Verificatie</p>

## Hoe verificatie werkt bij Urbiqo

Voordat er één scherm was, bracht ik de volledige flow voor beide kanten in kaart, van eerste login tot betaling. Die kaart legde drie regels vast: rondkijken kan zonder account, verificatie wordt verplicht zodra je reageert of een woning plaatst, en een geverifieerd profiel is opnieuw te gebruiken bij elke aanvraag.

<figure class="fig fig--bleed fig--sheet">
  <img src="/work/urbiqo/urbiqo-user-flow.png" alt="Swimlane-userflow voor huurders en hosts, van eerste login via verificatie en aanvraag tot betaling" loading="lazy" />
  <figcaption>De volledige flow, beide kanten, van eerste login tot betaling.</figcaption>
</figure>

<figure class="fig fig--mid fig--pin">
  <img src="/work/urbiqo/urbiqo-user-flow-detail.png" alt="Detail van de userflow op leesformaat: de host kiest freemium of premium, betaalt via Visa, Bizum of PayPal, doorloopt de verificatiecheck en bereikt pas daarna de status geverifieerde host" loading="lazy" />
  <figcaption>Dezelfde kaart op leesformaat: hosts kiezen freemium of premium, betalen, en alleen een geverifieerde host mag verhuren.</figcaption>
</figure>

Documenten worden gelezen met OCR, en een mens bekijkt de twijfelgevallen. De host ziet het resultaat vóór een eerste ontmoeting: één kaart met e-mail, telefoon, identiteit en achtergrondcheck, elk met een eigen status. Hosts geven ook aan wie ze zijn: eigenaar, huurder of tussenpersoon.

<figure class="fig fig--paper fig--bleed">
  <img src="/work/urbiqo/urbiqo-service-blueprint.png" alt="Service blueprint met frontstage-schermen tegenover backstage-systeemlogica, met conditionele workflows voor freelancers, OCR-validatie en risicoscores die handmatige controle triggeren" loading="lazy" />
  <figcaption>De service blueprint: frontstage-schermen tegenover backstage-logica, met conditionele workflows voor freelancers, OCR-validatie en risicoscores die handmatige controle triggeren.</figcaption>
</figure>

<figure class="fig fig--paper fig--card">
  <img src="/work/urbiqo/urbiqo-live-trust-step.png" alt="Trust & Safety-kaart op een live Urbiqo-advertentie: e-mail geverifieerd, telefoon in behandeling, identiteit in behandeling" loading="lazy" />
  <figcaption>De verificatiekaart die de host vóór elke afspraak ziet: één status per signaal.</figcaption>
</figure>

Op de Madrileense markt combineert niemand anders dit soort verificatie met prijzen die een freelancer kan betalen.

<figure class="fig">
  <img class="fig__theme fig__theme--light" src="/work/urbiqo/urbiqo-positioning-light.png" alt="Marktpositioneringskaart die Urbiqo neerzet als de meest gespecialiseerde speler tegenover massaplatforms als Idealista en full-serviceaanbieders als Vitalhouse. In de legenda staat nog Arcano, afgeplakt en met de hand gecorrigeerd naar Urbiqo" loading="lazy" />
  <img class="fig__theme fig__theme--dark" src="/work/urbiqo/urbiqo-positioning-dark.png" alt="Marktpositioneringskaart die Urbiqo neerzet als de meest gespecialiseerde speler tegenover massaplatforms als Idealista en full-serviceaanbieders als Vitalhouse. In de legenda staat nog Arcano, afgeplakt en met de hand gecorrigeerd naar Urbiqo" loading="lazy" />
  <figcaption>De positioneringskaart is ouder dan de nieuwe naam, vandaar de tape: toen Arcano, nu Urbiqo, in de niche tussen massa en full service.</figcaption>
</figure>

<p class="note">03 · Identiteit</p>

## De identiteit van Urbiqo

Urbiqo draait om vertrouwen, dus de identiteit moest eerst rustig zijn en pas daarna slim. Een familie van teals draagt de hele interface. Terracotta is de enige warme kleur en betekent één ding: hier ben je. Een actief menu-item, het accountgedeelte, één call to action. Verder niets.

Twee keuzes deden het meeste werk. Niets is rond, ook de avatars niet, omdat scherpe hoeken lezen als documenten en contracten, niet als een app die een knuffel wil. En warme kleur blijft rond de tien procent. Een volledig terracotta primaire knop is geprobeerd en afgewezen: te luid.

Koppen in Raleway, lopende tekst in Source Sans 3. De illustraties laten Madrid zien zoals het is: appartementenblokken, smeedijzeren balkons, terracotta daken, geen voorstadgazons.

<figure class="fig fig--paper">
  <img src="/work/urbiqo/urbiqo-design-system.png" alt="Referentieblad van het Urbiqo design system met merkidentiteit, typografie, kleurenpalet en mobiele UI-schermen" loading="lazy" />
  <figcaption>Het design system: identiteit, typografie, kleur en componenten in één referentie.</figcaption>
</figure>

<p class="note">04 · Het bestand</p>

## Hoe Urbiqo in Figma is opgebouwd

Alles op het platform komt uit één Figma-bestand: eerst tokens, dan componenten, als laatste schermen. Kleur, type en spacing staan als variabelen, dus dark mode en de Spaanse versie zijn een andere modus, geen tweede bestand.

De statuspil is het duidelijkste voorbeeld. Vier statussen, één component: Active, Pending, Attention, Issue. Eén kleur en één label per status, overal hergebruikt: op advertenties, in het hostdashboard en in de verificatieflow. Een nieuw scherm mag nooit zelf bedenken wat "bijna geverifieerd" betekent.

<p class="note">05 · De build</p>

## Urbiqo ontwerpen was het makkelijke deel

Daarna heb ik het gebouwd, op Next.js. AI schreef de code, ik gaf de briefing, beoordeelde het resultaat en stuurde het terug tot het klopte met het ontwerp. Je eigen ontwerp bouwen is de eerlijkste usabilitytest die het ooit krijgt. Een flow die er in Figma strak uitzag, kreeg te maken met laadstatussen, lege statussen en weerbarstige echte content. Ik was de ontwerper die het moest toegeven en de developer die het moest oplossen, dus een ronde aanpassingen duurde minuten, geen sprints.

<div class="skyline-head" data-skyline>
  <span class="skyline-break" aria-hidden="true">
    <svg viewBox="0 0 275 124" fill="none" preserveAspectRatio="xMidYMid meet">
      <path d="M0 121H22.218V103.532H40.2439V77.5423H73.3613V121H90.968V60.9261L108.155 38.7711L127.02 60.9261V121H153.849V23.8592H167.264M167.264 23.8592V0M167.264 23.8592H183.194V121H207.088V55.8134H235.595V121H275" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </span>
  <p class="skyline-break-title">Waarom <span>Urbiqo</span></p>
</div>

<figure class="fig fig--paper">
  <img src="/work/urbiqo/urbiqo-live-search.png" alt="Urbiqo-zoekpagina: titel, met type-, prijs- en oppervlaktefilters boven het resultatenraster met zes Madrileense advertenties" loading="lazy" />
  <figcaption>Zoeken op staging: type-, prijs- en oppervlaktefilters boven de resultaten.</figcaption>
</figure>

<figure class="fig fig--paper">
  <img src="/work/urbiqo/urbiqo-live-listing.png" alt="Urbiqo-advertentie voor een privékamer in Salamanca: galerij, voorzieningen en een buurtkaart" loading="lazy" />
  <figcaption>Een live advertentie: galerij, voorzieningen, buurtnotities en kaart.</figcaption>
</figure>

Wat er in code veranderde:

- **De hostflow.** Hosts hadden een aparte verificatieflow. Die heb ik in de plaatsingsflow gevouwen, één pagina, want een woning online zetten moet simpel zijn.
- **De onrustige kaart.** Echte omschrijvingen verschillen in lengte, dus de knop 'Meer details' stond nooit stil. De titel is nu maximaal één regel, de omschrijving drie, en de hele kaart is klikbaar.

<figure class="fig fig--paper fig--duo">
  <figure class="fig__tile"><img src="/work/urbiqo/urbiqo-card-design.png" alt="Een ontworpen Urbiqo-advertentiekaart: foto, prijs, titel, een locatieregel met speld, kamertype en oppervlakte, voorzieningen, daarna een omschrijving en een knop Meer details" loading="lazy" /><figcaption>Zoals ontworpen: een locatieregel en een knop na een omschrijving van onbekende lengte.</figcaption></figure>
  <figure class="fig__tile"><img src="/work/urbiqo/urbiqo-card-rebuilt.png" alt="De herbouwde Urbiqo-advertentiekaart: foto, prijs, een titel van één regel, kamertype en oppervlakte en een afgekapte omschrijving, zonder knop" loading="lazy" /><figcaption>Zoals gebouwd: titel op één regel, omschrijving op drie, de kaart zelf is het doel.</figcaption></figure>
</figure>

- **Eerlijke pillen.** In Figma waren de vier statussen een legenda. In code had elke pil een bron van waarheid nodig. Eén alomvattend 'er ging iets mis' is opgesplitst in de echte oorzaken, zodat een rode pil altijd één specifiek ding betekent.

<figure class="fig fig--paper">
  <img src="/work/urbiqo/urbiqo-host-dashboard.png" alt="Het Urbiqo-hostdashboard: de signalen e-mail, telefoon, identiteit, uitbetaling en overeenkomst dragen elk hun eigen status, naast een legenda met Active, Pending, Attention en Issue" loading="lazy" />
  <figcaption>Het hostdashboard: vijf signalen, vijf onafhankelijke states, één legenda.</figcaption>
</figure>

- **De helft van de woorden.** Het ontwerpbestand wisselt elke tekst met één variabele. De build corrigeerde me: interfaceteksten vertalen mee, maar advertenties staan in de database, dus een Spaanse pagina spreekt nog Engels waar de data dat doet. En Spaans is lang genoeg om kaarten te breken waar het Engels nooit aan trok.

<figure class="fig fig--paper fig--duo">
  <span class="fig__tile"><img src="/work/urbiqo/urbiqo-live-listing.png" alt="Dezelfde Urbiqo-advertentie, in het Engels" loading="lazy" /></span>
  <span class="fig__tile"><img src="/work/urbiqo/urbiqo-live-es.png" alt="Dezelfde Urbiqo-advertentie, in het Spaans" loading="lazy" /></span>
  <figcaption>Dezelfde advertentie, Engels en Spaans, één variabele build.</figcaption>
</figure>

<figure class="fig fig--paper">
  <img src="/work/urbiqo/urbiqo-card-es-truncated.png" alt="Een Spaanse Urbiqo-advertentiekaart waarvan de titel is afgekapt met een beletselteken waar de kortere Engelse titel wel paste" loading="lazy" />
  <figcaption>Spaans loopt langer uit: dezelfde kaartcomponent, afgekapt waar de Engelse titel paste.</figcaption>
</figure>

<p class="note">AI-gebruik</p>

## AI-gebruik bij Urbiqo

Twee soorten, en die moet je niet door elkaar halen. De build: AI schreef het hele platform onder mijn regie. Het product: Urbiqo leunt zelf op AI die het mis kan hebben, want OCR leest de documenten. Dus heb ik ontworpen voor de missers: handmatige controle vangt de twijfelgevallen, risicoscoring schakelt een mens in en elke statuspil zegt waarom hij rood is.

<p class="note">Onderweg</p>

## Wat ik onderweg veranderde aan Urbiqo

Het meeste. Het Figma-ontwerp was af voordat ik één regel code schreef, en de build was het er steeds mee oneens. Door het zelf eindeloos te testen zag ik wat simpeler kon. De verificatieflows heb ik meer dan eens versimpeld, omdat elke extra stap die in een diagram grondig leek, op een echt scherm een obstakel was. Als ik opnieuw begon, zou ik eerder bouwen en minder tekenen.

<p class="note">Eerlijk gezegd</p>

## Waar Urbiqo staat, en wat het me leerde

Urbiqo draait sinds 6 juli 2026 op staging, in het Engels en Spaans, van zoeken tot aanvragen, met voorbeeldadvertenties tot de echte komen. De lancering moet nog komen: de juridische kant moet eerst klaar zijn voor mogelijke nieuwe huurwetgeving. Er zijn dus geen gebruikscijfers om te noemen. Wat het bouwen me leerde:

- Vertrouwen aan twee kanten is een vak apart. Alles wat het huurders makkelijker maakt, maakt hosts nerveuzer. Die spanning heeft het hele product gevormd.
- Het idee van een oprichter en een bouwbaar product liggen verder uit elkaar dan het lijkt. Het ontwerpwerk was een heldere visie vertalen naar voorwaarden, statussen en uitzonderingen.
- Uiterlijk draagt meer vertrouwen dan ik dacht. Mensen leveren hier persoonlijke documenten in. Voor die laag zou ik de volgende keer meer tijd inplannen.

<div class="stats">
  <div><span>Gebouwd</span><span>live op staging, door mij, op Next.js</span></div>
  <div><span>6 jul 2026</span><span>live op staging, nu in QA</span></div>
  <div><span>Lancering</span><span>moet nog komen</span></div>
</div>
