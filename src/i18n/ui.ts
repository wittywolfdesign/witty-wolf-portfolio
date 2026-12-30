/* Every UI string and every page's copy, per locale. The case-study bodies
   live as markdown in src/content/work/<locale>/; this file carries the
   furniture and the page copy. Adding a fourth locale = one more object here
   plus content, never a rebuild.

   Deliberately NOT translated (brand voice and industry furniture): the
   wordmark, Witty's name, every address, client names, the footer lines
   "still awake, still designing" and "Designed & built in Madrid. Pencils
   kept close.", and job titles / industry terms (Product Designer,
   Co-founder, Developer, Design system, Front-end, UX, UI, staging,
   Toolkit, DM). */

export type Locale = "en" | "nl" | "es";
export const locales: Locale[] = ["en", "nl", "es"];
export const ogLocale: Record<Locale, string> = {
  en: "en_GB",
  nl: "nl_NL",
  es: "es_ES",
};

/* typewriter segment shapes reused by TypeLine */
type Seg = { text?: string; strike?: boolean; cls?: string; br?: boolean };

/* role line, one entry per locale: the meta line under the logo (nav.role)
   and the Role row on /about both read it; case pages map the English
   frontmatter role onto nav.role */
const roleText = {
  en: "Product designer & developer",
  nl: "Productontwerper & developer",
  es: "Diseñador y desarrollador de producto",
};

const en = {
  meta: {
    homeTitle: "Freelance product designer (UX/UI) in Madrid · Marco Ramos Steinfort",
    homeDesc:
      "Marco Ramos Steinfort is a freelance product designer in Madrid who also builds the front end. UX research, UX/UI design, design systems and websites for startups and small businesses, in Madrid or remote.",
    workTitle: "Product design case studies · Marco Ramos Steinfort · Witty Wolf Design",
    workDesc: "Six case studies from Witty Wolf Design: the problem, what I did about it and what changed.",
    aboutTitle: "About · Marco Ramos Steinfort · Witty Wolf Design",
    aboutDesc:
      "More than a decade at an Amsterdam architecture firm, doing visual design and operations. Retrained in UX/UI, now designs and builds products in Madrid.",
    contactTitle: "Contact · Marco Ramos Steinfort, product designer in Madrid · Witty Wolf Design",
    contactDesc:
      "A project, a collaboration or just an idea worth talking through. The inbox is open, and I answer.",
    faqTitle: "Questions about working with Marco Ramos Steinfort · Witty Wolf Design",
    faqDesc:
      "What you can hire Marco Ramos Steinfort for, what it costs, how a project starts and how he uses AI. Eleven straight answers.",
    servicesTitle: "Freelance product design, UX/UI and web build in Madrid · Marco Ramos Steinfort",
    servicesDesc:
      "UX research, UX/UI design, design systems, websites and brand identity by Marco Ramos Steinfort, freelance product designer in Madrid. Day rate or fixed price, in Madrid or remote.",
    notFoundTitle: "Lost the scent · Witty Wolf Design",
    /* case-study <title> tail, and an optional sentence put in front of
       the case summary in the meta description */
    caseTitleTail: "Witty Wolf",
    caseDescLead: "",
  },
  a11y: { skip: "Skip to content", brandHome: "Witty Wolf Design, home", primaryNav: "Primary", bells: "Ring the bells", bellsHint: "click me" },
  nav: {
    work: "Work",
    gagWord: "Attempts",
    services: "Services",
    about: "About",
    contact: "Contact",
    themeDark: "dark",
    themeLight: "light",
    themeToDark: "Switch to dark mode",
    themeToLight: "Switch to light mode",
    langLabel: "Language",
    menuOpen: "menu",
    menuClose: "close",
    role: roleText.en,
  },
  services: {
    heading: "Product design and build, freelance from Madrid",
    intro: "I am Marco Ramos Steinfort, a freelance product designer (UX/UI) based in Madrid. I design digital products and websites and direct AI to build the front end, so what I design is what ships. I work with companies, startups and autónomos, in Madrid or remote, in English and Dutch.",
    items: [
      { h: "UX research", p: "Getting to know the people who will use your product before I touch a screen. Interviews, competitor comparison and testing what already exists." },
      { h: "UX/UI design", p: "Flows, wireframes and interfaces in Figma, for web apps, dashboards and mobile apps. Clear enough that nobody needs a manual." },
      { h: "Design systems", p: "Tokens, components and variables, set up so the next designer or developer does not have to guess." },
      { h: "Websites and front-end build", p: "Designed and built by the same person, in Astro, Next.js and React. No handoff document, no back-and-forth." },
      { h: "Brand identity", p: "A logo, colours, type and tone of voice, when a product needs a face to go with it." },
      { h: "What it costs", p: "A day rate or a fixed price per project, whichever suits the job. Send me a short description and you get an honest estimate back." },
    ],
    /* how AI is used, shown as one row before the price */
    ai: {
      h: "AI does the legwork. I answer for the result.",
      p: "You see your product working in a browser early, while changing it is still easy.",
      steps: [
        { h: "Ask", p: "I decide which questions are worth asking. AI transcribes, sorts and compares." },
        { h: "Build", p: "I design it. AI writes most of the code and I send it back until it matches." },
        { h: "Check", p: "I go through the result myself. Nothing ships unreviewed." },
      ],
      example: "At FLIZpay, AI filled a competitor matrix on parameters I had set. Then I walked through the apps myself, because an unverified matrix is an opinion. It showed that the one thing nobody else did, the cashback, was what the product talked about least. We rebuilt the dashboard around it.",
    },
    cta: "Tell me about your project",
    faqLink: "Common questions",
  },
  footer: {
    contact: "Contact",
    location: "Location",
    status: "Status",
    local: "local",
    cookies: "Cookies",
    resume: "Download resume (PDF)",
    faq: "FAQ",
  },
  home: {
    heroLine: [
      { text: "If a product needs a manual, the " },
      { text: "user", strike: true },
      { text: " designer missed the point." },
    ] as Seg[],
    /* optional plain-text line straight under the hero H1 (who, what,
       where); rendered only when non-empty */
    intro: "",
    lead: "I design digital products and see them through to working code, so what I design is what ships.",
    answerBlock:
      "I'm Marco Ramos Steinfort, a product designer in Madrid. AI writes most of the code. I brief it, review it and send it back until it matches the design. Recent work: FLIZpay's merchant dashboard and Urbiqo, a rental platform I co-founded. New products start with research. Live ones start with an honest look at what's already there.",
    selectedWork: "Selected work",
    projects: "projects",
    approachNote: "The short version",
    approachLine: [
      { text: "Good design is not decoration. It is structure that lets a product explain itself in seconds. Making it look good comes after making it " },
      { text: "work", cls: "hl" },
      { text: "." },
    ] as Seg[],
    approachBody:
      "I design products people understand without reading a manual. Clear systems, simple language and interfaces that feel calm instead of overwhelming.",
    moreAboutMe: "More about me",
  },
  work: {
    heading: [
      { text: "Six case studies," },
      { br: true },
      { text: "told plainly." },
    ] as Seg[],
    lead: "The problem, what I did about it and what changed.",
    allWork: "All work",
    projects: "projects",
  },
  caseUi: {
    back: "All work",
    role: "Role",
    discipline: "Discipline",
    year: "Year",
    liveCta: "See it live on staging",
    onThisPage: "On this page",
    nextCase: "Next case study",
    lookCloser: "Look closer",
    close: "Close",
    sectionsLabel: "Sections",
    inShort: "In short",
    duration: "Duration",
    status: "Status",
    audience: "Audience",
    published: "Published",
    updated: "Updated",
  },
  about: {
    hero: "Sixteen years of making sense of messy systems.",
    shortLabel: "The short version",
    short1:
      "I am a product designer. My goal is a product people understand without reading a manual.",
    short2:
      "Good design is not decoration. It is structure that lets a product explain itself in seconds. Making it look good comes after making it work.",
    longLabel: "The longer version",
    photoAlt: "Marco Ramos Steinfort, product designer and developer",
    photoCaption: "Madrid, most days",
    photoCredit: "Shot on a sunny day in the studio of Lisa Ball in Amsterdam.",
    photoCreditLabel: "Photography:",
    photoFlipLabel: "Portrait of Marco Ramos Steinfort. Flip for the photo credit.",
    long: [
      "I started in visual design and stayed comfortable there for years. Then I noticed the work I cared about was never how things looked, it was why they didn’t work. So I retrained in UX/UI, moved from Amsterdam to Madrid and started again on purpose. These days I am developing like I never have before, building the products I design in real code and finding out within hours which of my own decisions survive contact with a browser.",
      "The path was not straight. I sold vintage clothes at Waterlooplein while studying business, spent years at an architecture firm where my role kept drifting toward design, then made it official. That detour is the point: I think in systems because I have run them, not because a course told me to.",
      "And yes, I use AI every day, where it saves time: variations, routine code and the checks I would skip by hand. The taste stays mine. I still browse the best websites I can find and collect images that inspire me, because that is where a personal touch comes from, and you notice quickly when it is missing. Knowing which screen should exist, and for whom, takes someone who listens first. That part stays with me, and so does the responsibility for the result.",
      "Almost three years into UX/UI, and nobody has to hold my hand. Urbiqo started as a napkin idea; I turned it into a defined product, a design system and the code now running on staging, as co-founder, designer and developer. At FLIZpay I walked into the overhaul of their merchant dashboard and owned much of the early work that set up the project, pulling context from engineering, business and design into clear, shippable decisions.",
    ],
    seeWork: "See my work",
    /* single facts block, low on /about: the old hero `facts` row and the
       phase-2 `colophon` overlapped (Madrid twice) and have been merged
       into this one set */
    colophon: [
      { k: "Role", v: roleText.en },
      { k: "Based", v: "Madrid, Spain" },
      { k: "Focus", v: "Two-sided SaaS, consumer fintech" },
      { k: "Languages", v: "English, Dutch · German at B1 · Spanish at A2" },
      { k: "Disciplines", v: "User research, product design, design systems, front-end" },
      { k: "Builds with", v: "Astro, Next.js, React, Figma" },
      { k: "Also", v: "Co-founder and developer at Urbiqo" },
      { k: "Available", v: "Client and freelance projects through Witty Wolf Design. Open to early-stage SaaS and marketplace roles, remote or Madrid." },
      { k: "Contact", v: "howl@wittywolf.design" },
    ],
  },
  contact: {
    title: "Let’s connect.",
    phoneLabel: "Phone",
    lead: "A project, a collaboration or just an idea worth talking through. The inbox is open, and I answer.",
    nameLabel: "Your name",
    namePh: "First name is fine",
    emailLabel: "Email",
    emailPh: "Where my reply should land",
    msgLabel: "What’s on your mind?",
    msgPh: "A project, a question, a half-formed idea. Half-formed is how most good projects start.",
    send: "Send message",
    preferEmail: "Prefer email?",
    errName: "A name, even just the first one.",
    errEmailMissing: "Need an email so I can write back.",
    errEmailBad: "That address looks off. Check the @ and the part after it.",
    errMsg: "Tell me a little about it.",
    sending: "Sending...",
    sent: "Sent.",
    failed: "Didn't send. Try howl@wittywolf.design",
    faqLabel: "Common questions",
    faqHeading: "Questions, answered plainly.",
    faqAll: "All questions",
    /* short: true marks the four questions /contact shows; the FAQ page,
       its FAQPage schema and llms.txt read the whole array */
    faq: [
      {
        q: "What can I hire you for?",
        short: true,
        a: "Product design from the first question to live code: user research, interface design, design systems and the front end to ship it. Brand identity and social media too, when a product needs a face to go with it. All of it or just one part, both work. If it has users and a screen, I am probably interested. Client and freelance projects through Witty Wolf Design. Open to early-stage SaaS and marketplace roles, remote or Madrid.",
      },
      {
        q: "Who do you work with?",
        a: "Any company, startup or autónomo with a product or a website that should make sense to the people using it. Where you are matters little: I am based in Madrid and have worked with teams in Germany, the Netherlands and Spain. A big team or just you, both fine. Next to client work I keep developing my own apps, alone and with people from my network. There is simply too much worth building.",
      },
      {
        q: "What makes you different from other product designers?",
        a: "I design and build, so nothing gets lost between a design file and the code. I start with research, because most products go wrong on the question, not on the pixels. And I spent more than a decade at an architecture firm doing visual design and running operations, so I know how a business runs, not only how a screen looks.",
      },
      {
        q: "What do you believe good design is?",
        a: "Structure that lets a product explain itself in seconds, in plain language, no manual needed. It starts with the people using it, not with the product. And a first impression should show why you do what you do. Most companies can tell you what they make and how. People fall for the reason behind it. Making it look good comes after making it work. It does come, I am still a designer.",
      },
      {
        q: "What does it cost?",
        short: true,
        a: "It depends on what you need. I work on a day rate or a fixed price per project, whichever suits the job. A fixed price needs a clear scope, so that is where we start. Send me a short description and you get an honest estimate back. No surprises, apart from the good kind.",
      },
      {
        q: "How does working together start?",
        short: true,
        a: "With a good conversation. Over coffee if we are in the same city, on a call if we are not. The coffee is optional, the conversation is not. After that it depends on what already exists. For a new site or product, I start with research: getting to know the people who will use it before I touch a screen. If something is already live, I start with an honest look at what is there: what works, what doesn't and what could be better. If I join a team with its own design system or a lead designer, I work within what is there and still speak up when something doesn't hold up.",
      },
      {
        q: "What happens after launch?",
        a: "I keep refining it once it is live, with ongoing maintenance and support. If you would rather run it yourself, I set it up in a CMS, hand everything over and stay available. Either way, you are not left alone with it.",
      },
      {
        q: "Do you build as well as design?",
        a: "Yes, that is how I work, this site included. AI writes most of the code, I direct and review it. That means no handoff document and no back-and-forth: what I design is what ships. Once it is live, I keep refining it on the real page. Movement, timing and real content are things Figma can only suggest in a prototype. In the browser I can get them right.",
      },
      {
        q: "Do you use AI in your work?",
        a: "Yes, every day. In research it now does a large part of the legwork: transcribing interviews, sorting what people said, comparing competitors and drafting first findings. What it cannot do is decide which questions are worth asking, notice what someone leaves unsaid or stand behind the result. That part is mine, and so is the last word: I decide what needs researching and whether the research was done well. I value research as much as ever, because a product built on the wrong question is wrong very efficiently.",
      },
      {
        q: "Which tools do you use?",
        a: "Figma for design. Astro, Next.js and React for the build. AI for the legwork. Pencils, kept close. And my brain, when I am away from my laptop. My most valuable asset, and where the ideas are born.",
      },
      {
        q: "Where are you based, and which languages do you work in?",
        short: true,
        a: "Madrid, Spain. My working languages are English and Dutch. German sits at a solid B1, useful in a working conversation but not yet independent. Spanish is A2 and climbing: enough for the neighbourhood, not yet for running a design review. The site is published in English, Dutch and Spanish.",
      },
    ],
  },
  consent: {
    label: "COOKIES, SORT OF",
    body: "Mind if I watch how you move around? Clarity keeps anonymised heatmaps and the odd session replay, so I can see what works here and fix what doesn't. It runs through Microsoft, not ad networks. Say no and nothing loads.",
    allow: "Allow",
    deny: "No thanks",
    ariaLabel: "Cookie consent",
    cookieCaught: "Nom nom nom.",
  },
  witty: {
    ariaLabel: "Witty, the site mascot",
    dismiss: "Dismiss Witty",
    /* the standard refusal; {form} marks where the /contact link goes */
    lineBefore: "Hi, I’m Witty. I can’t actually help you. But send me a DM through ",
    lineLink: "the form",
    lineAfter: " and the human will.",
    /* the language offer Witty makes ABOUT this locale, written IN it */
    offer: "Your browser speaks English. So do I, if you’d rather.",
    offerYes: "Yes, switch",
    offerNo: "No, I’m fine",
  },
  notFound: {
    title: "This page lost the scent.",
    sub: "The link is broken or the page moved on.",
    home: "Back home",
  },
};

const nl: typeof en = {
  meta: {
    homeTitle: "Freelance productontwerper (UX/UI) in Madrid · Marco Ramos Steinfort",
    homeDesc:
      "Marco Ramos Steinfort is een freelance productontwerper in Madrid die ook de front-end bouwt. UX-onderzoek, UX/UI-design, design systems en websites voor startups en kleine bedrijven, in Madrid of op afstand.",
    workTitle: "Cases productontwerp · Marco Ramos Steinfort · Witty Wolf Design",
    workDesc: "Zes cases van Witty Wolf Design: het probleem, wat ik eraan deed en wat er veranderde.",
    aboutTitle: "Over · Marco Ramos Steinfort · Witty Wolf Design",
    aboutDesc:
      "Meer dan tien jaar bij een architectenbureau in Amsterdam, in visueel ontwerp en operations. Omgeschoold in UX/UI, ontwerpt en bouwt nu producten in Madrid.",
    contactTitle: "Contact · Marco Ramos Steinfort, productontwerper in Madrid · Witty Wolf Design",
    contactDesc:
      "Een project, een samenwerking of gewoon een idee dat het bespreken waard is. De inbox staat open, en ik antwoord.",
    faqTitle: "Vragen over samenwerken met Marco Ramos Steinfort · Witty Wolf Design",
    faqDesc:
      "Waarvoor je Marco Ramos Steinfort kunt inhuren, wat het kost, hoe een project begint en hoe hij AI gebruikt. Elf eerlijke antwoorden.",
    servicesTitle: "Freelance productontwerp, UX/UI en webbouw vanuit Madrid · Marco Ramos Steinfort",
    servicesDesc:
      "UX-onderzoek, UX/UI-design, design systems, websites en huisstijl door Marco Ramos Steinfort, freelance productontwerper in Madrid. Dagtarief of vaste prijs, in Madrid of op afstand.",
    notFoundTitle: "Spoor kwijt · Witty Wolf Design",
    caseTitleTail: "Witty Wolf",
    caseDescLead: "",
  },
  a11y: { skip: "Direct naar de inhoud", brandHome: "Witty Wolf Design, home", primaryNav: "Hoofdnavigatie", bells: "Laat de klokjes klinken", bellsHint: "klik maar" },
  nav: {
    work: "Werk",
    gagWord: "Pogingen",
    services: "Diensten",
    about: "Over",
    contact: "Contact",
    themeDark: "donker",
    themeLight: "licht",
    themeToDark: "Schakel naar donkere modus",
    themeToLight: "Schakel naar lichte modus",
    langLabel: "Taal",
    menuOpen: "menu",
    menuClose: "sluiten",
    role: roleText.nl,
  },
  services: {
    heading: "Productontwerp en bouw, freelance vanuit Madrid",
    intro: "Ik ben Marco Ramos Steinfort, freelance productontwerper (UX/UI) in Madrid. Ik ontwerp digitale producten en websites en laat AI onder mijn regie de front-end bouwen. Wat ik ontwerp, is wat er live komt. Ik werk met bedrijven, startups en autónomos, in Madrid of op afstand, in het Nederlands en Engels.",
    items: [
      { h: "UX-onderzoek", p: "De mensen leren kennen die je product gaan gebruiken, voordat ik een scherm aanraak. Interviews, concurrenten vergelijken en testen wat er al is." },
      { h: "UX/UI-design", p: "Flows, wireframes en interfaces in Figma, voor webapps, dashboards en mobiele apps. Zo helder dat niemand een handleiding nodig heeft." },
      { h: "Design systems", p: "Tokens, componenten en variabelen, zo opgezet dat de volgende ontwerper of developer niet hoeft te gokken." },
      { h: "Websites en front-end", p: "Ontworpen en gebouwd door dezelfde persoon, in Astro, Next.js en React. Geen overdrachtsdocument, geen heen-en-weer." },
      { h: "Huisstijl", p: "Een logo, kleuren, typografie en tone of voice, als een product er een gezicht bij nodig heeft." },
      { h: "Wat het kost", p: "Een dagtarief of een vaste prijs per project, wat het beste bij de klus past. Stuur me een korte omschrijving en je krijgt een eerlijke schatting terug." },
    ],
    /* how AI is used, shown as one row before the price */
    ai: {
      h: "AI doet het voorwerk. Ik sta voor het resultaat.",
      p: "Je ziet je product al vroeg werken in een browser, als aanpassen nog makkelijk is.",
      steps: [
        { h: "Vragen", p: "Ik bepaal welke vragen de moeite waard zijn. AI schrijft uit, sorteert en vergelijkt." },
        { h: "Bouwen", p: "Ik maak het ontwerp. AI schrijft het grootste deel van de code en ik stuur het terug tot het klopt." },
        { h: "Controleren", p: "Ik loop het resultaat zelf na. Er gaat niets live dat ik niet heb bekeken." },
      ],
      example: "Bij FLIZpay vulde AI een concurrentiematrix in op punten die ik had bepaald. Daarna liep ik zelf door de apps, want een matrix die niemand heeft gecontroleerd is een mening. Wat niemand anders deed, was de cashback, en daar vertelde het product het minst over. We hebben het dashboard eromheen herbouwd.",
    },
    cta: "Vertel me over je project",
    faqLink: "Veelgestelde vragen",
  },
  footer: {
    contact: "Contact",
    location: "Locatie",
    status: "Status",
    local: "lokaal",
    cookies: "Cookies",
    resume: "Download cv (pdf, Engels)",
    faq: "FAQ",
  },
  home: {
    heroLine: [
      { text: "Heeft een product een handleiding nodig, dan heeft de " },
      { text: "gebruiker", strike: true },
      { text: " designer het niet begrepen." },
    ] as Seg[],
    intro: "",
    lead: "Ik ontwerp digitale producten en breng ze tot werkende code. Wat ik ontwerp, is wat er live komt.",
    answerBlock:
      "Ik ben Marco Ramos Steinfort, product designer in Madrid. AI schrijft het grootste deel van de code. Ik geef de opdracht, controleer het resultaat en stuur het terug tot het klopt met het ontwerp. Recent werk: het merchant-dashboard van FLIZpay en Urbiqo, een verhuurplatform waarvan ik medeoprichter ben. Nieuwe producten beginnen met research. Bestaande producten beginnen met een eerlijke blik op wat er al is.",
    selectedWork: "Geselecteerd werk",
    projects: "projecten",
    approachNote: "De korte versie",
    approachLine: [
      { text: "Goed ontwerp is geen decoratie. Het is structuur waarmee een product zichzelf in seconden uitlegt. Mooi maken komt pas na laten " },
      { text: "werken", cls: "hl" },
      { text: "." },
    ] as Seg[],
    approachBody:
      "Ik ontwerp producten die mensen begrijpen zonder een handleiding te lezen. Heldere systemen, simpele taal en interfaces die rust geven in plaats van overweldigen.",
    moreAboutMe: "Meer over mij",
  },
  work: {
    heading: [
      { text: "Zes cases," },
      { br: true },
      { text: "gewoon verteld." },
    ] as Seg[],
    lead: "Het probleem, wat ik eraan deed en wat er veranderde.",
    allWork: "Al het werk",
    projects: "projecten",
  },
  caseUi: {
    back: "Al het werk",
    role: "Rol",
    discipline: "Discipline",
    year: "Jaar",
    liveCta: "Bekijk het live op staging",
    onThisPage: "Op deze pagina",
    nextCase: "Volgende case",
    lookCloser: "Van dichtbij",
    close: "Sluiten",
    sectionsLabel: "Secties",
    inShort: "Kort samengevat",
    duration: "Duur",
    status: "Status",
    audience: "Publiek",
    published: "Gepubliceerd",
    updated: "Bijgewerkt",
  },
  about: {
    hero: "Zestien jaar orde scheppen in rommelige systemen.",
    shortLabel: "De korte versie",
    short1:
      "Ik ben product designer. Mijn doel is een product dat mensen begrijpen zonder een handleiding te lezen.",
    short2:
      "Goed ontwerp is geen decoratie. Het is structuur waarmee een product zichzelf in seconden uitlegt. Mooi maken komt pas na laten werken.",
    longLabel: "De lange versie",
    photoAlt: "Marco Ramos Steinfort, product designer en developer",
    photoCaption: "Madrid, meestal",
    photoCredit: "Geschoten op een zonnige dag in de studio van Lisa Ball in Amsterdam.",
    photoCreditLabel: "Fotografie:",
    photoFlipLabel: "Portret van Marco Ramos Steinfort. Draai om voor de fotocredit.",
    long: [
      "Ik begon in visueel ontwerp en bleef daar jaren comfortabel hangen. Tot ik doorhad dat het werk waar ik om gaf nooit ging over hoe iets eruitzag, maar over waarom het niet werkte. Dus ik schoolde me om naar UX/UI, verhuisde van Amsterdam naar Madrid en begon opnieuw, expres. Inmiddels ontwikkel ik meer dan ooit: ik bouw de producten die ik ontwerp in echte code en ontdek binnen een paar uur welke van mijn eigen beslissingen contact met een browser overleven.",
      "De route was niet recht. Ik verkocht vintage kleding op het Waterlooplein terwijl ik bedrijfskunde studeerde, werkte jaren bij een architectenbureau waar mijn rol steeds verder richting ontwerp schoof, en maakte het toen officieel. Die omweg is precies het punt: ik denk in systemen omdat ik ze zelf heb gerund, niet omdat een cursus het me vertelde.",
      "En ja, ik gebruik AI elke dag, waar het tijd bespaart: varianten, routinecode en de controles die ik met de hand zou overslaan. De smaak blijft van mij. Ik blader nog steeds door de beste websites die ik kan vinden en verzamel beelden die me inspireren, want daar komt een persoonlijke touch vandaan, en je merkt snel wanneer die ontbreekt. Weten welk scherm er moet komen, en voor wie, vraagt iemand die eerst luistert. Dat deel blijft bij mij, net als de verantwoordelijkheid voor het resultaat.",
      "Bijna drie jaar in UX/UI, en niemand hoeft mijn hand vast te houden. Urbiqo begon als een idee op een servet; ik maakte er een gedefinieerd product van, een design system en de code die nu op staging draait, als co-founder, ontwerper en developer. Bij FLIZpay stapte ik in de vernieuwing van hun merchant-dashboard en droeg ik veel van het vroege werk dat het project neerzette, door context uit engineering, business en design samen te brengen tot heldere, bouwbare beslissingen.",
    ],
    seeWork: "Bekijk mijn werk",
    colophon: [
      { k: "Rol", v: roleText.nl },
      { k: "Locatie", v: "Madrid, Spanje" },
      { k: "Focus", v: "Two-sided SaaS, consumentenfintech" },
      { k: "Talen", v: "Engels, Nederlands · Duits op B1 · Spaans op A2" },
      { k: "Disciplines", v: "Research, product design, design systems, front-end" },
      { k: "Werkt met", v: "Astro, Next.js, React, Figma" },
      { k: "Ook", v: "Co-founder en developer bij Urbiqo" },
      { k: "Beschikbaar", v: "Klant- en freelanceprojecten via Witty Wolf Design. Open voor early-stage SaaS- en marketplace-rollen, remote of in Madrid." },
      { k: "Contact", v: "howl@wittywolf.design" },
    ],
  },
  contact: {
    title: "Zeg het maar.",
    phoneLabel: "Telefoon",
    lead: "Een project, een samenwerking of gewoon een idee dat het bespreken waard is. De inbox staat open, en ik antwoord.",
    nameLabel: "Je naam",
    namePh: "Voornaam is prima",
    emailLabel: "E-mail",
    emailPh: "Waar mijn antwoord moet landen",
    msgLabel: "Wat speelt er?",
    msgPh: "Een project, een vraag, een half idee. Zo beginnen de meeste goede projecten.",
    send: "Verstuur bericht",
    preferEmail: "Liever mailen?",
    errName: "Een naam, al is het maar je voornaam.",
    errEmailMissing: "Ik heb een e-mailadres nodig om terug te schrijven.",
    errEmailBad: "Dat adres klopt niet helemaal. Check de @ en wat erna komt.",
    errMsg: "Vertel er iets over.",
    sending: "Versturen...",
    sent: "Verstuurd.",
    failed: "Niet gelukt. Probeer howl@wittywolf.design",
    faqLabel: "Veelgestelde vragen",
    faqHeading: "Vragen, gewoon beantwoord.",
    faqAll: "Alle vragen",
    faq: [
      {
        q: "Waarvoor kan ik je inhuren?",
        short: true,
        a: "Product design van de eerste vraag tot live code: gebruikersonderzoek, interface design, design systems en de front-end om het te lanceren. Ook huisstijl en social media, als een product er een gezicht bij nodig heeft. Alles of één onderdeel, het kan allebei. Heeft het gebruikers en een scherm, dan ben ik waarschijnlijk geïnteresseerd. Klant- en freelanceprojecten via Witty Wolf Design. Open voor rollen bij early-stage SaaS en marktplaatsen, remote of in Madrid.",
      },
      {
        q: "Met wie werk je?",
        a: "Elk bedrijf, elke startup of autónomo met een product of website die logisch moet zijn voor de mensen die hem gebruiken. Waar je zit maakt weinig uit: ik werk vanuit Madrid en heb gewerkt met teams in Duitsland, Nederland en Spanje. Een groot team of alleen jij, allebei prima. Naast klantwerk blijf ik mijn eigen apps ontwikkelen, alleen en met mensen uit mijn netwerk. Er valt simpelweg te veel te bouwen.",
      },
      {
        q: "Wat maakt jou anders dan andere product designers?",
        a: "Ik ontwerp en bouw, dus er gaat niets verloren tussen een ontwerpbestand en de code. Ik begin met onderzoek, want de meeste producten gaan mis op de vraag, niet op de pixels. En ik heb meer dan tien jaar bij een architectenbureau gewerkt, met visueel ontwerp en operations, dus ik weet hoe een bedrijf draait en niet alleen hoe een scherm eruitziet.",
      },
      {
        q: "Wat is goed design volgens jou?",
        a: "Structuur waardoor een product zichzelf in een paar seconden uitlegt, in gewone taal, zonder handleiding. Het begint bij de mensen die het gebruiken, niet bij het product. En een eerste indruk moet laten zien waarom je doet wat je doet. De meeste bedrijven kunnen vertellen wat ze maken en hoe. Mensen vallen voor de reden erachter. Mooi maken komt na werkend maken. Het komt wel, ik blijf een designer.",
      },
      {
        q: "Wat kost het?",
        short: true,
        a: "Dat hangt af van wat je nodig hebt. Ik werk met een dagtarief of een vaste prijs per project, wat het beste bij de klus past. Een vaste prijs vraagt om een duidelijke scope, dus daar beginnen we. Stuur me een korte omschrijving en je krijgt een eerlijke schatting terug. Geen verrassingen, behalve de leuke.",
      },
      {
        q: "Hoe begint een samenwerking?",
        short: true,
        a: "Met een goed gesprek. Bij een kop koffie als we in dezelfde stad zijn, in een call als dat niet zo is. De koffie is optioneel, het gesprek niet. Daarna hangt het af van wat er al is. Bij een nieuwe site of een nieuw product begin ik met onderzoek: de mensen leren kennen die het gaan gebruiken, voordat ik een scherm aanraak. Staat er al iets live, dan begin ik met een eerlijke blik op wat er is: wat werkt, wat niet en wat beter kan. Kom ik in een team met een eigen design system of een lead designer, dan werk ik binnen wat er is en zeg ik het nog steeds als iets niet klopt.",
      },
      {
        q: "Wat gebeurt er na de lancering?",
        a: "Ik blijf het verfijnen als het live staat, met doorlopend onderhoud en support. Beheer je het liever zelf, dan zet ik het in een CMS, draag ik alles over en blijf ik beschikbaar. Hoe dan ook, je staat er niet alleen voor.",
      },
      {
        q: "Bouw je het ook, naast het ontwerpen?",
        a: "Ja, zo werk ik, ook aan deze site. AI schrijft het grootste deel van de code, ik stuur en controleer. Dat betekent geen overdrachtsdocument en geen heen-en-weer: wat ik ontwerp, gaat live. Zodra het live staat, blijf ik het verfijnen op de echte pagina. Beweging, timing en echte inhoud kan Figma alleen suggereren in een prototype. In de browser krijg ik ze goed.",
      },
      {
        q: "Gebruik je AI in je werk?",
        a: "Ja, elke dag. In onderzoek doet het nu een groot deel van het voorwerk: interviews uitschrijven, ordenen wat mensen zeiden, concurrenten vergelijken en eerste bevindingen opstellen. Wat het niet kan, is bepalen welke vragen het stellen waard zijn, merken wat iemand niet zegt of instaan voor het resultaat. Dat deel is van mij, en het laatste woord ook: ik bepaal wat er onderzocht moet worden en of het onderzoek goed is gedaan. Ik hecht net zoveel waarde aan onderzoek als altijd, want een product dat op de verkeerde vraag is gebouwd, is heel efficiënt verkeerd.",
      },
      {
        q: "Met welke tools werk je?",
        a: "Figma voor het ontwerp. Astro, Next.js en React voor de build. AI voor het voorwerk. Potloden, binnen handbereik. En mijn brein, als ik niet achter mijn laptop zit. Mijn waardevolste bezit, en de plek waar ideeën ontstaan.",
      },
      {
        q: "Waar zit je, en in welke talen werk je?",
        short: true,
        a: "Madrid, Spanje. Mijn werktalen zijn Engels en Nederlands. Duits zit op een stevige B1, genoeg voor een werkgesprek maar nog niet zelfstandig. Spaans zit op A2 en groeit: genoeg voor de buurtwinkel, nog niet voor een design review. Deze site staat in het Engels, Nederlands en Spaans.",
      },
    ],
  },
  consent: {
    label: "COOKIES, MIN OF MEER",
    body: "Vind je het goed als ik meekijk hoe je je hier beweegt? Clarity bewaart geanonimiseerde heatmaps en af en toe een sessie-opname, zodat ik zie wat werkt en repareer wat niet werkt. Het loopt via Microsoft, niet via advertentienetwerken. Zeg nee en er wordt niets geladen.",
    allow: "Prima",
    deny: "Nee, bedankt",
    ariaLabel: "Cookietoestemming",
    cookieCaught: "Hap hap hap.",
  },
  witty: {
    ariaLabel: "Witty, de mascotte van deze site",
    dismiss: "Witty wegsturen",
    lineBefore: "Hoi, ik ben Witty. Ik kan je echt niet helpen. Maar stuur een DM via ",
    lineLink: "het formulier",
    lineAfter: ", dan doet de mens het wel.",
    offer: "Je browser praat Nederlands. Ik ook, als je wilt.",
    offerYes: "Ja, doe maar",
    offerNo: "Nee, laat maar",
  },
  notFound: {
    title: "Deze pagina is het spoor kwijt.",
    sub: "De link is kapot of de pagina is verder getrokken.",
    home: "Terug naar huis",
  },
};

const es: typeof en = {
  meta: {
    /* Spanish titles and descriptions name the profession and the city
       outright (Spanish searches are for "diseñador de producto ... Madrid") */
    homeTitle: "Diseñador de producto UX/UI freelance en Madrid · Marco Ramos Steinfort",
    homeDesc:
      "Marco Ramos Steinfort, diseñador de producto UX/UI freelance en Madrid. Research, interfaz, design systems y front-end para productos que no necesitan manual.",
    workTitle: "Casos de diseño de producto UX/UI · Marco Ramos Steinfort, Madrid",
    workDesc:
      "Seis casos de Marco Ramos Steinfort, diseñador de producto UX/UI freelance en Madrid: el problema, lo que hice y lo que cambió.",
    aboutTitle: "Sobre mí · Diseñador de producto UX/UI en Madrid · Marco Ramos Steinfort",
    aboutDesc:
      "Marco Ramos Steinfort, diseñador de producto UX/UI freelance en Madrid. Más de una década en un estudio de arquitectura en Ámsterdam, entre diseño visual y operaciones, antes de pasarse al UX/UI.",
    contactTitle: "Contacto · Diseñador de producto UX/UI freelance en Madrid · Marco Ramos Steinfort",
    contactDesc:
      "Contacta con Marco Ramos Steinfort, diseñador de producto UX/UI freelance en Madrid, para un proyecto, una colaboración o una idea a medio hacer. Contesto.",
    faqTitle: "Preguntas frecuentes sobre trabajar con Marco Ramos Steinfort · Diseñador de producto UX/UI en Madrid",
    faqDesc:
      "Para qué puedes contratar a Marco Ramos Steinfort, cuánto cuesta, cómo empieza un proyecto y cómo usa la IA. Once respuestas directas.",
    servicesTitle: "Servicios de diseño de producto UX/UI y desarrollo web freelance en Madrid · Marco Ramos Steinfort",
    servicesDesc:
      "Investigación UX, diseño UX/UI, design systems, webs e identidad de marca por Marco Ramos Steinfort, diseñador de producto freelance en Madrid. Tarifa diaria o precio cerrado, en Madrid o en remoto.",
    notFoundTitle: "Rastro perdido · Witty Wolf Design",
    caseTitleTail: "Marco Ramos Steinfort, diseñador de producto en Madrid",
    caseDescLead: "Marco Ramos Steinfort, diseñador de producto UX/UI en Madrid.",
  },
  a11y: { skip: "Saltar al contenido", brandHome: "Witty Wolf Design, inicio", primaryNav: "Navegación principal", bells: "Haz sonar las campanillas", bellsHint: "haz clic" },
  nav: {
    work: "Trabajo",
    gagWord: "Intentos",
    services: "Servicios",
    about: "Sobre mí",
    contact: "Contacto",
    themeDark: "oscuro",
    themeLight: "claro",
    themeToDark: "Cambiar a modo oscuro",
    themeToLight: "Cambiar a modo claro",
    langLabel: "Idioma",
    menuOpen: "menú",
    menuClose: "cerrar",
    role: roleText.es,
  },
  services: {
    heading: "Diseño de producto y desarrollo, freelance desde Madrid",
    intro: "Soy Marco Ramos Steinfort, diseñador de producto (UX/UI) freelance en Madrid. Diseño productos digitales y webs y dirijo la IA que construye el front-end, así que lo que diseño es lo que se publica. Trabajo con empresas, startups y autónomos, en Madrid o en remoto, en inglés y neerlandés.",
    items: [
      { h: "Investigación UX", p: "Conocer a las personas que van a usar tu producto antes de tocar una pantalla. Entrevistas, comparación de competidores y pruebas de lo que ya existe." },
      { h: "Diseño UX/UI", p: "Flujos, wireframes e interfaces en Figma, para aplicaciones web, paneles y apps móviles. Tan claro que nadie necesita un manual." },
      { h: "Design systems", p: "Tokens, componentes y variables, organizados para que el siguiente diseñador o desarrollador no tenga que adivinar." },
      { h: "Webs y desarrollo front-end", p: "Diseñadas y construidas por la misma persona, en Astro, Next.js y React. Sin documento de traspaso, sin idas y vueltas." },
      { h: "Identidad de marca", p: "Logo, colores, tipografía y tono de voz, cuando un producto necesita una cara que lo acompañe." },
      { h: "Cuánto cuesta", p: "Tarifa diaria o precio cerrado por proyecto, según lo que mejor encaje con el trabajo. Envíame una descripción breve y recibirás una estimación honesta." },
    ],
    /* how AI is used, shown as one row before the price */
    ai: {
      h: "La IA hace el trabajo previo. Yo respondo del resultado.",
      p: "Ves tu producto funcionando en el navegador muy pronto, cuando cambiarlo todavía es fácil.",
      steps: [
        { h: "Preguntar", p: "Yo decido qué preguntas merecen la pena. La IA transcribe, ordena y compara." },
        { h: "Construir", p: "Yo lo diseño. La IA escribe la mayor parte del código y lo devuelvo hasta que coincide con el diseño." },
        { h: "Comprobar", p: "Reviso el resultado yo mismo. Nada se publica sin revisar." },
      ],
      example: "En FLIZpay, la IA rellenó una matriz de competidores con los parámetros que yo había fijado. Después recorrí las apps yo mismo, porque una matriz sin verificar es una opinión. Mostró que lo único que nadie más hacía, el cashback, era de lo que menos hablaba el producto. Reconstruimos el panel en torno a eso.",
    },
    cta: "Cuéntame tu proyecto",
    faqLink: "Preguntas frecuentes",
  },
  footer: {
    contact: "Contacto",
    location: "Ubicación",
    status: "Estado",
    local: "local",
    cookies: "Cookies",
    resume: "Descargar CV (PDF, inglés)",
    faq: "FAQ",
  },
  home: {
    heroLine: [
      { text: "Si un producto necesita un manual, es el " },
      { text: "usuario", strike: true },
      { text: " diseñador quien no lo ha entendido." },
    ] as Seg[],
    intro: "Soy Marco Ramos Steinfort, diseñador de producto UX/UI freelance en Madrid.",
    lead: "Diseño productos digitales y los llevo hasta un código que funciona, así que lo que diseño es lo que se publica.",
    answerBlock:
      "La IA escribe la mayor parte del código. Yo le doy las instrucciones, lo reviso y lo devuelvo hasta que coincide con el diseño. Trabajo reciente: el panel para comercios de FLIZpay y Urbiqo, una plataforma de alquiler que cofundé. Los productos nuevos empiezan con investigación. Los que ya están en marcha empiezan con una mirada honesta a lo que ya existe.",
    selectedWork: "Trabajo seleccionado",
    projects: "proyectos",
    approachNote: "La versión corta",
    approachLine: [
      { text: "El buen diseño no es decoración. Es estructura que deja que un producto se explique solo en segundos. Hacerlo bonito viene después de hacerlo " },
      { text: "funcionar", cls: "hl" },
      { text: "." },
    ] as Seg[],
    approachBody:
      "Diseño productos que la gente entiende sin leer un manual. Sistemas claros, lenguaje simple e interfaces que dan calma en vez de agobiar.",
    moreAboutMe: "Más sobre mí",
  },
  work: {
    heading: [
      { text: "Seis casos," },
      { br: true },
      { text: "contados sin adornos." },
    ] as Seg[],
    lead: "El problema, lo que hice y lo que cambió.",
    allWork: "Todo el trabajo",
    projects: "proyectos",
  },
  caseUi: {
    back: "Todo el trabajo",
    role: "Rol",
    discipline: "Disciplina",
    year: "Año",
    liveCta: "Míralo vivo en staging",
    onThisPage: "En esta página",
    nextCase: "Siguiente caso",
    lookCloser: "De cerca",
    close: "Cerrar",
    sectionsLabel: "Secciones",
    inShort: "En resumen",
    duration: "Duración",
    status: "Estado",
    audience: "Público",
    published: "Publicado",
    updated: "Actualizado",
  },
  about: {
    hero: "Dieciséis años poniendo orden en sistemas caóticos.",
    shortLabel: "La versión corta",
    short1:
      "Soy product designer. Mi objetivo es un producto que la gente entienda sin leer un manual.",
    short2:
      "El buen diseño no es decoración. Es estructura que deja que un producto se explique solo en segundos. Hacerlo bonito viene después de hacerlo funcionar.",
    longLabel: "La versión larga",
    photoAlt: "Marco Ramos Steinfort, product designer y developer",
    photoCaption: "Madrid, casi siempre",
    photoCredit: "Hecha un día de sol en el estudio de Lisa Ball, en Ámsterdam.",
    photoCreditLabel: "Fotografía:",
    photoFlipLabel: "Retrato de Marco Ramos Steinfort. Gira para ver el crédito de la foto.",
    long: [
      "Empecé en diseño visual y me quedé años en esa zona cómoda. Hasta que noté que el trabajo que me importaba nunca era cómo se veían las cosas, sino por qué no funcionaban. Así que me reciclé en UX/UI, me mudé de Ámsterdam a Madrid y empecé de nuevo, a propósito. Ahora desarrollo como nunca: construyo en código real los productos que diseño y descubro en horas cuáles de mis propias decisiones sobreviven al contacto con un navegador.",
      "El camino no fue recto. Vendí ropa vintage en el Waterlooplein mientras estudiaba empresariales, pasé años en un estudio de arquitectura donde mi rol se iba deslizando hacia el diseño, y luego lo hice oficial. Ese desvío es el punto: pienso en sistemas porque los he llevado, no porque me lo dijera un curso.",
      "Y sí, uso IA todos los días, donde ahorra tiempo: variantes, código rutinario y las comprobaciones que a mano me saltaría. El gusto sigue siendo mío. Sigo recorriendo las mejores webs que encuentro y guardando imágenes que me inspiran, porque de ahí sale el toque personal, y se nota enseguida cuando falta. Saber qué pantalla debe existir, y para quién, requiere a alguien que escuche primero. Esa parte me la quedo yo, igual que la responsabilidad del resultado.",
      "Casi tres años en UX/UI, y nadie tiene que llevarme de la mano. Urbiqo empezó como una idea en una servilleta; la convertí en un producto definido, un design system y el código que ahora corre en staging, como co-founder, diseñador y developer. En FLIZpay entré en la renovación de su panel para comercios y llevé buena parte del trabajo inicial que montó el proyecto, juntando contexto de ingeniería, negocio y diseño en decisiones claras y construibles.",
    ],
    seeWork: "Ver mi trabajo",
    colophon: [
      { k: "Rol", v: roleText.es },
      { k: "Ubicación", v: "Madrid, España" },
      { k: "Foco", v: "SaaS de dos lados, fintech de consumo" },
      { k: "Idiomas", v: "Inglés, neerlandés · alemán en B1 · español en A2" },
      { k: "Disciplinas", v: "Research, diseño de producto, design systems, front-end" },
      { k: "Trabaja con", v: "Astro, Next.js, React, Figma" },
      { k: "Además", v: "Co-founder y developer en Urbiqo" },
      { k: "Disponible", v: "Proyectos de cliente y freelance a través de Witty Wolf Design. Abierto a puestos en SaaS o marketplaces en fase inicial, en remoto o en Madrid." },
      { k: "Contacto", v: "howl@wittywolf.design" },
    ],
  },
  contact: {
    title: "Hablemos.",
    phoneLabel: "Teléfono",
    lead: "Un proyecto, una colaboración o una idea a medio hacer que valga la pena comentar. El buzón está abierto, y contesto.",
    nameLabel: "Tu nombre",
    namePh: "Con el nombre de pila vale",
    emailLabel: "Email",
    emailPh: "Donde debería aterrizar mi respuesta",
    msgLabel: "¿Qué tienes en mente?",
    msgPh: "Un proyecto, una pregunta, una idea a medias. Así empiezan casi todos los buenos proyectos.",
    send: "Enviar mensaje",
    preferEmail: "¿Prefieres email?",
    errName: "Un nombre, aunque sea solo el de pila.",
    errEmailMissing: "Necesito un email para poder contestarte.",
    errEmailBad: "Esa dirección no cuadra. Revisa la @ y lo que viene después.",
    errMsg: "Cuéntame un poco.",
    sending: "Enviando...",
    sent: "Enviado.",
    failed: "No se envió. Prueba howl@wittywolf.design",
    faqLabel: "Preguntas frecuentes",
    faqHeading: "Preguntas, respondidas sin rodeos.",
    faqAll: "Todas las preguntas",
    faq: [
      {
        q: "¿Para qué puedo contratarte?",
        short: true,
        a: "Diseño de producto desde la primera pregunta hasta el código en vivo: investigación de usuarios, diseño de interfaces, design systems y el front-end para lanzarlo. También identidad de marca y redes sociales, cuando un producto necesita una cara que lo acompañe. Todo o solo una parte, las dos opciones valen. Si tiene usuarios y una pantalla, probablemente me interesa. Proyectos de clientes y freelance a través de Witty Wolf Design. Abierto a roles en SaaS y marketplaces en fase temprana, en remoto o en Madrid.",
      },
      {
        q: "¿Con quién trabajas?",
        a: "Cualquier empresa, startup o autónomo con un producto o una web que deba tener sentido para quien la usa. Dónde estés importa poco: trabajo desde Madrid y he trabajado con equipos en Alemania, Países Bajos y España. Un equipo grande o solo tú, las dos cosas me valen. Además del trabajo para clientes sigo desarrollando mis propias apps, solo y con gente de mi red. Sencillamente, hay demasiado que merece construirse.",
      },
      {
        q: "¿Qué te diferencia de otros diseñadores de producto?",
        a: "Diseño y construyo, así que nada se pierde entre el archivo de diseño y el código. Empiezo investigando, porque la mayoría de los productos fallan en la pregunta, no en los píxeles. Y pasé más de una década en un estudio de arquitectura, entre diseño visual y operaciones, así que sé cómo funciona una empresa y no solo cómo se ve una pantalla.",
      },
      {
        q: "¿Qué es para ti el buen diseño?",
        a: "Estructura que permite que un producto se explique solo en segundos, en lenguaje llano y sin manual. Empieza por las personas que lo usan, no por el producto. Y una primera impresión debería mostrar por qué haces lo que haces. La mayoría de las empresas sabe contar qué hace y cómo. La gente se enamora del motivo que hay detrás. Que se vea bien viene después de que funcione. Pero viene, sigo siendo diseñador.",
      },
      {
        q: "¿Cuánto cuesta?",
        short: true,
        a: "Depende de lo que necesites. Trabajo con tarifa diaria o con precio cerrado por proyecto, lo que mejor encaje. Un precio cerrado necesita un alcance claro, así que empezamos por ahí. Mándame una descripción breve y te devuelvo una estimación honesta. Sin sorpresas, salvo las buenas.",
      },
      {
        q: "¿Cómo empieza una colaboración?",
        short: true,
        a: "Con una buena conversación. Con un café si estamos en la misma ciudad, por videollamada si no. El café es opcional, la conversación no. Después depende de lo que ya exista. Para una web o un producto nuevo, empiezo investigando: conocer a las personas que lo van a usar antes de tocar una pantalla. Si ya hay algo en línea, empiezo con una mirada honesta a lo que hay: qué funciona, qué no y qué se puede mejorar. Si me sumo a un equipo con su propio design system o un lead designer, trabajo dentro de lo que hay y aun así lo digo cuando algo no se sostiene.",
      },
      {
        q: "¿Qué pasa después del lanzamiento?",
        a: "Lo sigo afinando una vez en línea, con mantenimiento y soporte continuos. Si prefieres gestionarlo tú, lo monto en un CMS, te lo entrego todo y sigo disponible. En cualquier caso, no te quedas solo con ello.",
      },
      {
        q: "¿Diseñas o también construyes?",
        a: "Sí, así trabajo, también en esta web. La IA escribe la mayor parte del código, yo lo dirijo y lo reviso. Eso significa cero documentos de traspaso y cero idas y vueltas: lo que diseño es lo que se lanza. Una vez en línea, lo sigo afinando en la página real. Movimiento, ritmo y contenido real son cosas que Figma solo puede insinuar en un prototipo. En el navegador puedo dejarlas bien.",
      },
      {
        q: "¿Usas IA en tu trabajo?",
        a: "Sí, todos los días. En la investigación ya hace buena parte del trabajo de base: transcribir entrevistas, ordenar lo que dice la gente, comparar competidores y redactar los primeros hallazgos. Lo que no puede hacer es decidir qué preguntas vale la pena hacer, notar lo que alguien no dice o responder por el resultado. Esa parte es mía, y la última palabra también: yo decido qué hay que investigar y si la investigación está bien hecha. Valoro la investigación tanto como siempre, porque un producto construido sobre la pregunta equivocada se equivoca con mucha eficiencia.",
      },
      {
        q: "¿Qué herramientas usas?",
        a: "Figma para el diseño. Astro, Next.js y React para la build. IA para el trabajo de fondo. Lápices, siempre a mano. Y mi cerebro, cuando no estoy delante del portátil. Mi activo más valioso, y donde nacen las ideas.",
      },
      {
        q: "¿Dónde estás, y en qué idiomas trabajas?",
        short: true,
        a: "Madrid, España. Mis idiomas de trabajo son inglés y neerlandés. El alemán lo tengo en un B1 sólido, suficiente para una conversación de trabajo pero todavía no independiente. El español está en A2 y va mejorando: me sirve para el barrio, todavía no para llevar una design review. La web está publicada en inglés, neerlandés y español.",
      },
    ],
  },
  consent: {
    label: "COOKIES, MÁS O MENOS",
    body: "¿Te importa si miro cómo te mueves por aquí? Clarity guarda heatmaps anonimizados y alguna grabación de sesión, para que yo vea qué funciona y arregle lo que no. Va por Microsoft, no por redes de anuncios. Di que no y no se carga nada.",
    allow: "Vale",
    deny: "No, gracias",
    ariaLabel: "Consentimiento de cookies",
    cookieCaught: "Ñam ñam ñam.",
  },
  witty: {
    ariaLabel: "Witty, la mascota de esta web",
    dismiss: "Despedir a Witty",
    lineBefore: "Hola, soy Witty. La verdad es que no puedo ayudarte. Pero mándame un DM por ",
    lineLink: "el formulario",
    lineAfter: " y el humano sí.",
    offer: "Tu navegador habla español. Yo también, si quieres.",
    offerYes: "Sí, cambia",
    offerNo: "No, déjalo",
  },
  notFound: {
    title: "Esta página ha perdido el rastro.",
    sub: "El enlace está roto o la página ha seguido su camino.",
    home: "Volver a casa",
  },
};

export const ui = { en, nl, es };
export type Ui = typeof en;

export function t(locale: string | undefined): Ui {
  return ui[(locale as Locale) ?? "en"] ?? ui.en;
}

/* the path of `pathname` with its locale prefix stripped (the "en shape") */
export function basePath(pathname: string): string {
  const m = pathname.match(/^\/(nl|es)(\/.*|$)/);
  return m ? m[2] || "/" : pathname;
}

/* the same page's path in another locale; slugs are shared across locales */
export function localePath(pathname: string, target: Locale): string {
  const base = basePath(pathname);
  return target === "en" ? base : `/${target}${base === "/" ? "/" : base}`;
}
