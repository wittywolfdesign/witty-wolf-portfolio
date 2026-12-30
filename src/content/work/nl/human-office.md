---
title: "Een meubelbedrijf dat geen catalogus wilde"
client: "Human Office"
clientLocation: "Terborg (NL)"
tagline: "Een meubelbedrijf dat geen catalogus wilde"
summary: "De eigenaar had een catalogussite nodig en wilde er geen. Ik deed het onderzoek, maakte het ontwerp en bouwde de site die uit allebei volgt."
year: "2026"
publishDate: "2026-12-01"
dateModified: "2026-12-30"
role: "Lead designer en developer, projectleider"
discipline: ["Research", "Strategie", "UX", "UI", "Design system", "Front-end"]
duration: "2,5 maand, van kick-off tot productie"
projectStatus: "Gebouwd en op staging, livegang volgt"
audience: "Architecten, inkopers bij de overheid, facilitair managers en vastgoedontwikkelaars, in die volgorde"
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
# TODO MARCO: at launch, replace with https://www.humanoffice.nl/ and
# change liveLabel to match.
liveUrl: "https://human-office-v5.vercel.app/"
liveLabel: "Bekijk het op staging"
problem: "Human Office knapt sinds 1999 in Terborg kantoormeubilair op. De oude website leek een catalogus waar niets in stond, en het sterkste bewijs voor het werk zat verstopt in twee pdf's."
outcome: "Ik leidde het project van onderzoek tot productiecode. De nieuwe site laat zien wat er gemaakt kan worden in plaats van wat er op voorraad is, zet het bewijs op de pagina en laat de mensen uit de werkplaats het verhaal dragen."
metrics:
  - value: "Research → productie"
    label: "Geleid en gebouwd door één persoon in 2,5 maand"
  - value: "Nederlands en Engels"
    label: "Beide talen op elke pagina"
  - value: "Geen framework"
    label: "Gewone HTML, CSS en JavaScript, zonder buildstap"
---

<figure class="fig fig--duo fig--devices">
  <span class="fig__tile"><img src="/work/human-office/ho-hero-desktop.webp" alt="De nieuwe homepage van Human Office op desktop, donkere weergave: twee mensen in spijkerbroek staan aan weerszijden van een kind en kijken naar een berg afgedankte bureaustoelen, met een grote Engelse kop eroverheen." width="2000" height="1250" loading="lazy" /></span>
  <span class="fig__tile"><img src="/work/human-office/ho-hero-phone.webp" alt="Dezelfde homepage op een telefoon: de berg stoelen vult de bovenkant van het scherm, de kop staat eronder en rechts zit een tab om binnen te kijken." width="780" height="1688" loading="lazy" /></span>
</figure>

<p class="note">01 · De opdracht</p>

## De opdracht

Op papier was de opdracht een nieuwe website. Tijdens de kick-off, op 17 augustus 2026, legde de eigenaar uit dat hij een catalogussite nodig had en er geen wilde. Human Office verkoopt geen voorraad. In de hallen ligt grondstof en elk stuk wordt op bestelling gemaakt.

De oude site liet daar niets van zien. Het bewijs dat opknappen beter is dan nieuw kopen was er wel, maar alleen in pdf's die je moest downloaden.

<p class="note">02 · Wat Terborg veranderde</p>

## Wat Terborg veranderde

Voordat ik iets tekende, bracht ik de markt in kaart. Die eerste kaart vergeleek hoeveel concurrenten online van hun aanbod laten zien, en hij wees naar een catalogus.

Op 28 augustus presenteerde ik het onderzoek in Terborg en liep ik ruim zes uur rond in de werkplaats en de hallen. Die staan vol meubels en geen daarvan is af. Een catalogus was al ongewenst. Nu was hij ook onmogelijk, want er stond niets wat klaar was om te fotograferen. Die dag viel het besluit: geen catalogus, en ook geen site die er later een kan worden.

<figure class="fig fig--paper">
  <img src="/work/human-office/ho-positioning-map-v2-nl.webp" alt="Positioneringskaart: verifieerbaar bewijs op de verticale as, van claims naar geaudit bewijs, en waar het gesprek begint op de horizontale as, van het aanbod naar de vraag. Er staan tien concurrenten op. Human Office nu staat rechts van het midden, halverwege de hoogte. Het vlak rechtsboven is in amber gemarkeerd als de open positie." width="2053" height="1235" loading="lazy" />
  <figcaption>De kaart zoals ik hem na het besluit opnieuw tekende. De horizontale as laat nu zien waar het gesprek begint: bij het aanbod of bij de vraag.</figcaption>
</figure>

De hoek waar een leverancier bij de vraag begint en ook zijn bewijs laat zien, was leeg. Dat is de plek die de nieuwe site moet innemen.

De site heeft vier lezers: de architect, de inkoper bij de overheid, de facilitair manager en de vastgoedontwikkelaar. Ze krijgen geen aparte routes. Elke pagina opent met het beeld en weinig woorden. De cijfers, certificering, levertijd en de knop naar contact staan er direct onder, met dezelfde zorg gemaakt.

<p class="note">03 · De omgekeerde vraag</p>

## De omgekeerde vraag

Als je de voorraad niet kunt laten zien, draai je de vraag om. De architect zegt wat hij nodig heeft en Human Office bevestigt wat er gemaakt kan worden.

Dat werd de pagina Aanbod op vraag: een eindeloos horizontaal veld van stoelen, tafels en stoffen, allemaal in dezelfde studiosetting. Geen enkele tegel linkt ergens naartoe. Zodra je op een tegel kunt doorklikken, is het weer een catalogus.

<figure class="fig fig--bleed">
  <img src="/work/human-office/ho-field-desktop.webp" alt="Aanbod op vraag op desktop met de rij stoelen open: een horizontale reeks losse stoelen, elk op dezelfde lichte studioachtergrond, met knoppen voor de volgende categorie en om de rij te sluiten." width="2000" height="636" loading="lazy" />
</figure>

De tekst kostte drie rondes. In mijn wireframes stond "we hebben het". Ik maakte daar "we maken het" van, en daarna verbeterde degene die de teksten van het bedrijf schrijft me nog een keer: de klant mag wensen, de voorraad bepaalt wat er kan.

Voor de vorm liet ik drie proeven bouwen: een bloem, een boeket en een rolluik, zoals de deuren van de hallen. Het rolluik bleef. Iemand bij Human Office merkte op dat mensen die niet zo thuis zijn achter een scherm het zouden wegklikken, dus maakte ik het eenvoudiger. Een rij opent nu met een klik, een tik of een toets.

<p class="note">04 · Bewijs op de pagina</p>

## Bewijs op de pagina

Inkopers bij de overheid beoordelen inschrijvingen met puntenmatrices. Daarom haalde ik de cijfers uit de pdf's en bouwde ik ze in de site. Volgens de eigen ketenanalyse van Human Office staat een nieuwe bureaustoel voor 73 kg CO₂e en een opgeknapte voor 9. Bij een vergadertafel is het 239 tegen 22.

Op de pagina staat gewoon dat het rapport indicatief is, en één hoofdstuk gaat over wat er niet klopt. Een inkoper vertrouwt een pagina die ook laat zien waar de cijfers onzeker zijn.

<figure class="fig fig--bleed">
  <img src="/work/human-office/ho-chain.webp" alt="Het ketenschema op de site: groene vakken voor grondstof, productie en transport leiden naar een schatkist van bestaand meubilair en een koperkleurige gebruikscyclus, met routes terug voor revitaliseren, opknappen, een nieuwe bestemming en recyclen, naast knoppen voor elke stap en een korte uitleg." width="2000" height="880" loading="lazy" />
</figure>

Bij elke bewering staat in de code waar die vandaan komt. In de preview zette een controlelaag ze allemaal op een rij, zodat iedereen kon zien welke zinnen nog een bron nodig hadden.

Het werk in de werkplaats is een stop-motion die meeloopt met het scrollen: één stoel, van afgedankt tot beter dan nieuw. Gefotografeerd, niet gerenderd.

<figure class="fig fig--strip">
  <span class="fig__strip" tabindex="0" role="group" aria-label="De acht stappen van de stop-motion op de pagina Bewijs">
    <span class="fig__tile"><img src="/work/human-office/ho-step-1.webp" alt="Stop-motion stap 1 van 8: de blauwe draaistoel Innovation C met gescheurde stof en zichtbaar schuim." width="720" height="1010" loading="lazy" /><span class="fig__step">1/8<b>Zoals het binnenkwam</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-step-2.webp" alt="Stop-motion stap 2 van 8: de stoffeerder zit geknield naast de gekantelde stoel en schroeft de plaat onder de zitting los." width="720" height="1010" loading="lazy" /><span class="fig__step">2/8<b>De zitting eraf</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-step-3.webp" alt="Stop-motion stap 3 van 8: de blauwe zitting ligt op de vloer naast het kale draaionderstel." width="720" height="1010" loading="lazy" /><span class="fig__step">3/8<b>Uit elkaar</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-step-4.webp" alt="Stop-motion stap 4 van 8: alleen het draaionderstel is over." width="720" height="1010" loading="lazy" /><span class="fig__step">4/8<b>Wat blijft</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-step-5.webp" alt="Stop-motion stap 5 van 8: de stoffeerder zet de zitting, nu in terracotta bouclé, terug op het onderstel." width="720" height="1010" loading="lazy" /><span class="fig__step">5/8<b>Terug op de voet</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-step-6.webp" alt="Stop-motion stap 6 van 8: de terracotta stoel staat klaar op zijn onderstel." width="720" height="1010" loading="lazy" /><span class="fig__step">6/8<b>Vastgezet</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-step-7.webp" alt="Stop-motion stap 7 van 8: dezelfde stoel in groene stof met een groen onderstel." width="720" height="1010" loading="lazy" /><span class="fig__step">7/8<b>Jouw kleur</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-step-8.webp" alt="Stop-motion stap 8 van 8: een vrouw zit op de terracotta stoel." width="720" height="1010" loading="lazy" /><span class="fig__step">8/8<b>Terug in gebruik</b></span></span>
  </span>
</figure>

<p class="note">05 · De mensen zijn het model</p>

## De mensen zijn het model

De mensen in de werkplaats zijn geen bijzaak. Op de pagina Mensenwerk staan ze met een portret, elk met een meubel waaraan ze hebben gewerkt en een citaat.

<figure class="fig fig--bleed">
  <img src="/work/human-office/ho-coverflow.webp" alt="De portretten van Mensenwerk op desktop: een rij medewerkers uit de werkplaats, elk met een stoel of onderdeel in handen, het middelste portret groter, pijlknoppen aan beide kanten en eronder een citaat van de persoon in het midden." width="2000" height="535" loading="lazy" />
</figure>

Op 23 november kon je op een iPhone met Verminder beweging aan niet meer door de portretten vegen. De instelling had met de beweging ook de bediening weggehaald. Ik herstelde het en maakte er een regel van voor de hele site: Verminder beweging zet beweging uit die vanzelf gebeurt, nooit de bediening.

<p class="note">06 · Van Figma naar de browser</p>

## Van Figma naar de browser

Onderzoek, user flow en informatiearchitectuur kwamen eerst, in één Figma-bestand. Daarna volgden drie schetsvarianten, wireframes, een mid-fidelity-versie en een high-fidelity-versie.

<figure class="fig fig--strip">
  <span class="fig__strip" tabindex="0" role="group" aria-label="De homepage in vijf fasen, van schets tot gebouwde site" style="--steps: 5">
    <span class="fig__tile"><img src="/work/human-office/ho-home-1.webp" alt="De homepage als schets, variant B: grijze vlakken voor beeld, een kop die vraagt wat je zoekt, een invoerveld voor de vraag en onderaan drie kleine cijfers." width="960" height="1600" loading="lazy" /><span class="fig__step">1/5<b>Schets</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-home-2.webp" alt="De homepage als wireframe: een vlak voor de film met een kop, gevolgd door tekstblokken die elk een label met hun bron dragen." width="960" height="1600" loading="lazy" /><span class="fig__step">2/5<b>Wireframe</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-home-3.webp" alt="De homepage in mid fidelity: de donkergroene en crème opmaak met definitieve typografie, plaatshoudertekst en een grijs vlak waar het beeld komt." width="960" height="1600" loading="lazy" /><span class="fig__step">3/5<b>Mid fidelity</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-home-4.webp" alt="De homepage in high fidelity: dezelfde opmaak met de foto van twee mensen voor een berg afgedankte stoelen, de echte kop en de echte tekst." width="960" height="1600" loading="lazy" /><span class="fig__step">4/5<b>High fidelity</b></span></span>
    <span class="fig__tile"><img src="/work/human-office/ho-home-5.webp" alt="De homepage op de gebouwde site: dezelfde foto met de kop, gevolgd door een vrouw die aan een opgeknapte stoel werkt naast de tekst over waarom het bedrijf bestaat." width="960" height="1600" loading="lazy" /><span class="fig__step">5/5<b>Gebouwde site</b></span></span>
  </span>
  <figcaption>De bovenkant van de homepage in elke fase, hier in het Engels. De eerste vier komen uit het Figma-bestand, de laatste is de gebouwde site.</figcaption>
</figure>

In mijn eigen voorstel kwamen de definitieve teksten en beelden vóór de bouw. Dat draaide ik om. Ik schreef zelf een eerste versie van de teksten en begon meteen te bouwen, want schrappen in iets wat er al is gaat makkelijker dan bedenken wat er nog ontbreekt. In september keurde de klant het ontwerp op die preview goed. Elke wijziging daarna is in de browser gemaakt.

Claude Code schreef de code en de meeste scripts die het resultaat meten. Ik bepaalde wat er werd gebouwd, koos tussen varianten en beoordeelde elke wijziging live. Drie rondes laten zien hoe dat ging.

**Een homepage die haar verhaal twee keer vertelde.** Ze was lang omdat ze dubbel was opgebouwd. Ik bouwde haar opnieuw op rond de routes de site in. Bij 1440 breed ging ze van 7.737 px naar 3.041 px.

**Eén grid voor de hele site.** Tekstblokken misten de kolomlijnen. In één dag ging de hele site op één grid, van 2.209 afwijkingen naar één.

**De grijze rand.** Bij vier kleurvarianten in de stop-motion zat een vage donkere lijn om de witte stoel, een restant van de bruine stoel waaruit hij was omgekleurd. Ik herstelde de randen en schreef een controle die nu bij elk nieuw uitgeknipt beeld meeloopt.

<figure class="fig fig--duo fig--compare fig--paper fig--pin">
  <span class="fig__tile"><img src="/work/human-office/ho-edge-before.webp" alt="Vóór het herstel, beeld 15 van de stop-motion op de crème achtergrond: de hele witte stoel en drie uitvergrote uitsnedes van de omtrek met een dunne donkere lijn langs de rand." width="574" height="1580" loading="lazy" /><span class="fig__step"><b>Voor</b></span></span>
  <span class="fig__tile"><img src="/work/human-office/ho-edge-after.webp" alt="Na het herstel, hetzelfde beeld en dezelfde drie uitsnedes: de donkere lijn is weg en de rand loopt schoon over in de achtergrond." width="574" height="1580" loading="lazy" /><span class="fig__step"><b>Na</b></span></span>
</figure>

De meeste van mijn werkregels bestaan omdat er een keer iets misging. Half september stond er een zin op de site die niemand had aangeleverd. Ik vond hem op 29 september en haalde hem weg. Sindsdien wordt er niets ter verduidelijking toegevoegd. Twee keer werd een resultaat goedgekeurd terwijl een latere ronde iets anders mat. Daarom loop ik elke wijziging zelf live na.

De site draait op gewone HTML, CSS en JavaScript. Een site die een klein bedrijf jaren houdt, moet niet leunen op techniek die sneller veroudert dan de meubels. Daarna zette ik de site terug in Figma: een design system met variabelen, een componentenbibliotheek en elke pagina op desktop-, tablet- en telefoonformaat.

<figure class="fig fig--bleed">
  <img src="/work/human-office/ho-figma-hifi-en.webp" alt="Overzicht van de high-fidelity-pagina in Figma: acht secties naast elkaar, van de homepage en projecten tot bewijs, journal en contact, elk met de Engelse schermen op desktop-, tablet- en telefoonformaat." width="2728" height="940" loading="lazy" />
</figure>

<p class="note">07 · Hoe het ervoor staat</p>

## Hoe het ervoor staat

De site is gebouwd en draait op staging. De klant beoordeelt hem voordat hij de huidige humanoffice.nl vervangt. Bezoekcijfers zijn er nog niet, want hij is nog niet live. Ik vul ze aan zodra er genoeg zijn om iets te zeggen.

Wat er nu staat: elke pagina in het Nederlands en Engels, elf projecten, de cijfers uit de ketenanalyse met hun bron en de mensen uit de werkplaats met een portret en een citaat.

Een deel van het resultaat is wat ik heb weggelaten. Er is geen nieuw logo, geen CMS en geen Duitse versie. Ideeën die niet pasten, gingen naar een lijst voor een tweede fase.

<div class="stats">
  <div><span>Op staging</span><span>november 2026</span></div>
  <div><span>Live</span><span>datum volgt</span></div>
</div>

<p class="note">08 · Wat ik anders zou doen</p>

## Wat ik anders zou doen

De site is niet getest met de mensen voor wie hij is. Geen architect of inkoper heeft hem gebruikt terwijl ik meekeek. Wat ik wel had: de reacties van mensen bij Human Office op elke versie en een vriend met zijn eerste smartphone. Door hem staan er zoveel aanwijzingen op de site.

Ik verwachtte dat de fotografie de bottleneck zou zijn en de tekst makkelijk. Het was andersom. Mijn eerste verzoek om teksten was waarschijnlijk te open om mee te beginnen. Toen ik zelf een volledige versie had geschreven, was er iets om op te reageren.

De geïmproviseerde studio voor de stoelen was mijn idee, en het resultaat was niet goed genoeg voor de meubels. Ik heb de stoelen opnieuw gedaan.

## Credits

- Fotografie: in opdracht van Human Office
- Tekst: Human Office, met concepttekst van mij
- Onderzoek, strategie, ontwerp, bouw en projectleiding: Marco Ramos Steinfort, Witty Wolf Design
