export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Wat we doen", href: "/#wat-we-doen" },
  { label: "Trainingen", href: "/trainingen" },
  { label: "Onze aanpak", href: "/#onze-aanpak" },
  { label: "Kenniscentrum", href: "/kenniscentrum" },
  { label: "Onze mensen", href: "/over-ons" },
];

export const HERO_CONTENT = {
  eyebrow: "AI-TRANSFORMATIE",
  title: "AI die past bij je organisatie.",
  titleAccent: "En werkt in de praktijk.",
  lead: "Towson.AI helpt om AI-ideeën te vertalen naar onderbouwde keuzes en bruikbare toepassingen.",
  headline: "Van AI ambitie naar",
  headlineAccent: "resultaat in de praktijk",
  description:
    "Towson.AI helpt organisaties richting kiezen, AI verantwoord organiseren en toepassingen werkend krijgen. We verbinden strategie, technologie en verandering, zodat medewerkers ermee aan de slag kunnen.",
  primaryCta: "Contact",
  secondaryCta: "Onze diensten",
  topics: [
    { label: "AI implementatie", href: "/#wat-we-doen" },
    { label: "AI-strategie", href: "/#wat-we-doen" },
    { label: "AI training", href: "/trainingen" },
    { label: "AI automatisering", href: "/#wat-we-doen" },
  ],
  pillars: ["Mensen", "Processen", "Data en AI"],
  connectors: {
    top: ["Lean Agile", "transformatie"],
    left: ["Digitale", "Adoptie"],
    right: ["Digitalisering", "processen"],
  },
};

export const PROBLEM_SECTION = {
  eyebrow: "HERKENBAAR?",
  title: "AI is er al.",
  titleAccent: "Een gezamenlijke aanpak niet altijd.",
  intro:
    "Er zijn ideeën, experimenten en losse afspraken. Maar hoe maak je er iets van dat past bij het werk, de organisatie en de mensen?",
  points: [
    {
      number: "01",
      title: "Veel ideeën, weinig richting",
      description:
        "Er ontstaan talloze initiatieven naast elkaar, maar het blijft onduidelijk welke toepassing als eerste aandacht verdient en echte waarde toevoegt.",
    },
    {
      number: "02",
      title: "Een proef blijft hangen",
      description:
        "Een eerste experiment oogt veelbelovend, maar zonder heldere randvoorwaarden en eigenaarschap komt het niet tot dagelijks gebruik.",
    },
    {
      number: "03",
      title: "Mensen komen te laat in beeld",
      description:
        "Technologie krijgt alle aandacht, terwijl de vraag wat er in het dagelijkse werk verandert en wat medewerkers nodig hebben pas achteraf wordt gesteld.",
    },
  ],
  // short questions from the concept, shown under the 3-dot pager
  questions: [
    "Welke toepassing verdient als eerste aandacht?",
    "Hoe kom je van experiment naar dagelijks gebruik?",
    "Wat verandert er in hun werk, en wat hebben ze nodig?",
  ],
  link: "Wat we doen",
  button: "Boek een gesprek",
};

export const THREE_QUESTIONS = {
  eyebrow: "BESTURING, ARCHITECTUUR EN CULTUUR",
  title: "Drie vragen. Eén samenhangend gesprek.",
  closingNote:
    "Elke vraag verbindt besturing, architectuur en cultuur. Ook géén AI inzetten kan de juiste keuze zijn.",
  items: [
    {
      id: "kan-het",
      index: "01",
      pillar: "Architectuur",
      question: "Kan het?",
      summary: "Technische en organisatorische haalbaarheid.",
      explanation:
        "Past de toepassing bij jullie gegevens, systemen, processen en beschikbare kennis?",
    },
    {
      id: "mag-het",
      index: "02",
      pillar: "Besturing",
      question: "Mag het?",
      summary: "Regels, ethiek en menselijke controle.",
      explanation:
        "Welke regels, waarden en afspraken gelden? Wie beslist en wie houdt toezicht?",
    },
    {
      id: "willen-we-het",
      index: "03",
      pillar: "Cultuur",
      question: "Willen we het?",
      summary: "Waarde voor mens en werkpraktijk.",
      explanation:
        "Verbetert dit het werk? Welke gevolgen, behoeften en zorgen moeten meewegen?",
    },
  ],
};

export const SHAPE_INTRO = {
  tag: "Besturing, architectuur en cultuur",
  first: "Mensen",
  second: "processen",
  third: "data en AI",
  text: "Dat doen we door besturing, architectuur en cultuur te verbinden. Met aandacht voor mensen, processen en data: de basis van iedere verandering die echt gaat werken.",
  cta: "Bekijk onze aanpak",
  ctaHref: "#onze-aanpak",
};

export const SERVICES_SECTION = {
  title: "Van een goede vraag naar een werkbare stap.",
  intro: "We spreken vooraf af wat Towson, jullie organisatie en eventuele partners doen.",
  link: "Bekijk onze aanpak",
  // left card shows 01 then 03, right card 02 then 04 (they change in turns, like the reference)
  items: [
    {
      number: "01",
      title: "Richting kiezen",
      side: "Waarde en haalbaarheid",
      description: "Ambities vertalen naar concrete mogelijkheden. Samen wegen we waarde, haalbaarheid en risico’s af.",
    },
    {
      number: "02",
      title: "Verantwoord organiseren",
      side: "Menselijke controle",
      description: "Werkbare afspraken over eigenaarschap, besluitvorming, gegevensgebruik en menselijke controle.",
      layout: "grid",
    },
    {
      number: "03",
      title: "Van idee naar praktijk",
      side: "Afgebakend beproeven",
      description: "Een afgebakende toepassing beproeven. Vooraf bepalen wat je wilt leren, achteraf bewust kiezen hoe je verdergaat.",
    },
    {
      number: "04",
      title: "Mensen meenemen",
      side: "Bewust AI-gebruik",
      description: "Training, coaching en begeleiding voor bewust AI-gebruik. Samen met medewerkers en leidinggevenden.",
      layout: "image",
    },
  ],
};

export const APPROACH_SECTION = {
  eyebrow: "ONZE AANPAK",
  title: "Klein beginnen. Gericht verder.",
  subtitle:
    "Geen omvangrijke rapporten vooraf, maar in vijf overzichtelijke stappen van verkenning naar aantoonbare waarde.",
  steps: [
    {
      number: "01",
      title: "Begrijpen",
      description: "Wat moet beter, voor wie en waarom?",
    },
    {
      number: "02",
      title: "Kiezen",
      description: "Waarde, haalbaarheid en voorwaarden afwegen.",
    },
    {
      number: "03",
      title: "Beproeven",
      description: "Onderzoeken wat werkt, met betrokken mensen.",
    },
    {
      number: "04",
      title: "Beoordelen",
      description: "Kwaliteit, risico’s en ervaringen bespreken.",
    },
    {
      number: "05",
      title: "Vervolg bepalen",
      description: "Verbeteren, verder invoeren of stoppen.",
    },
  ],
};

export const TEAM_SECTION = {
  eyebrow: "ONZE MENSEN",
  title: "Met wie wil je sparren?",
  intro: "Een concrete vraag is genoeg om te beginnen. Neem rechtstreeks contact op met een van ons.",
  // the three people from the concept; Mitchell and Marjorie (live site) can be added back here later
  members: [
    {
      id: "aral",
      name: "Aral",
      role: "AI & Innovatie Lead",
      description: "Richting, governance en toepassing",
      image: "/images/team/aral.png",
      cta: "Neem contact op met Aral",
    },
    {
      id: "william",
      name: "William",
      role: "AI, data & architectuur",
      description: "Van keuzes naar werkende oplossingen",
      image: "/images/team/william.jpg",
      cta: "Neem contact op met William",
    },
    {
      id: "peter",
      name: "Peter",
      role: "Leiderschap & organisatieverandering",
      description: "Coaching van management en directie",
      image: "/images/team/peter.jpg",
      cta: "Neem contact op met Peter",
    },
  ],
};


export const KNOWLEDGE_SECTION = {
  eyebrow: "KENNISCENTRUM",
  title: "Inzichten en praktische handvatten.",
  intro:
    "Verdiepende kennis over AI-geletterdheid, wetgeving en dagelijkse toepassing — helder uitgelegd zonder hype.",
  categories: [
    {
      id: "webinars",
      category: "Webinars",
      title: "Korte, verhelderende sessies voor professionals",
      description:
        "Ontdek praktische AI-toepassingen en best practices vanachter je eigen scherm. Gratis en direct toepasbaar.",
      highlights: [
        "Wat is AI eigenlijk? (20 min · Gratis)",
        "Wat is AI-geletterdheid en hoe is jouw kennis ervan? (15 min · Gratis)",
      ],
      image: "/images/kenniscentrum/webinar.png",
      imageAlt: "Overzicht van Towson.AI webinars voor professionals",
      href: "https://towson.ai/webinar/",
      cta: "Bekijk webinars",
    },
    {
      id: "kennisbank",
      category: "Kennisbank",
      title: "Praktische gidsen over advies, compliance en tooling",
      description:
        "Directe antwoorden op veelgestelde vragen over de EU AI Act, veelgemaakte fouten en effectief prompten.",
      highlights: [
        "De 3 grootste AI-fouten in organisaties (en hoe jij ze voorkomt)",
        "De AI Act komt eraan. Is jouw organisatie er klaar voor?",
        "Prompt Engineering — Cheat Sheet & AI First Aid Kit",
      ],
      image: "/images/kenniscentrum/kennisbank.png",
      imageAlt: "Professionals bespreken AI-compliance en praktische handvatten",
      href: "https://towson.ai/kenniscentrum/",
      cta: "Open kennisbank",
    },
    {
      id: "blogs",
      category: "Blogs",
      title: "Perspectieven op AI, werk en Agile teams",
      description:
        "Artikelen over hoe kunstmatige intelligentie het werk verandert en wat teams nodig hebben om verantwoord te versnellen.",
      highlights: [
        "Artificial Intelligence in een (scaled) agile omgeving",
        "AI en werk: waarom AI geen bedreiging is voor werkgelegenheid",
        "AI-geletterdheid van Agile teams — een onmisbare verplichting",
      ],
      image: "/images/kenniscentrum/blog.png",
      imageAlt: "Illustratie bij artikelen en blogs van Towson.AI",
      href: "https://towson.ai/blogs/",
      cta: "Lees blogs",
    },
  ],
};

export const TRAINING_SECTION = {
  eyebrow: "TRAININGEN",
  title: "Bewust en vaardig werken met AI.",
  intro:
    "De EU AI Act verplicht organisaties die AI toepassen om medewerkers AI-geletterd te maken. Onze trainingen combineren regelgeving, ethiek en directe praktijkervaring — inclusief certificaat en 24 maanden maandelijkse AI-updates.",
  trainings: [
    {
      id: "ai-geletterdheid",
      title: "AI-geletterdheid",
      duration: "3 uur",
      price: "€ 295,- per deelnemer",
      summary:
        "Onmisbare basis voor verantwoord AI-gebruik in lijn met de EU AI Act (van kracht sinds februari 2025).",
      outcomes: [
        "Begrijpen wanneer iets AI is en welke eisen gelden voor AI-geletterdheid",
        "Kernprincipes van de EU AI Act direct vertaald naar jouw organisatie",
        "Praktische richtlijnen voor veilig en verantwoord gebruik",
      ],
      href: "https://towson.ai/ai-geletterdheid/",
    },
    {
      id: "ai-basics",
      title: "AI basics (AI-geletterdheid + basic prompting)",
      duration: "1 dagdeel",
      price: "€ 595,- per deelnemer · € 4.150,- per groep (max. 12)",
      summary:
        "Combineert de kern van de EU AI Act met het effectief aansturen van AI-tools in de dagelijkse praktijk.",
      outcomes: [
        "Voldoen aan de vereisten voor AI-geletterdheid binnen de organisatie",
        "Effectieve opdrachten (prompts) formuleren voor betrouwbare output",
        "Direct toepasbare handvatten voor teams en afdelingen",
      ],
      href: "https://towson.ai/ai-basics/",
    },
    {
      id: "prompting-gevorderd",
      title: "Workshop Prompting (gevorderd)",
      duration: "1 dag",
      price: "€ 595,- per deelnemer",
      summary:
        "Hands-on verdieping voor ervaren gebruikers: leer AI werken in jouw eigen toon, stijl en werkcontext.",
      outcomes: [
        "Geavanceerde prompttechnieken voor scherpere en consistente resultaten",
        "Je eigen handschrift en context aanleren aan een AI-tool",
        "Zelf een eigen AI-agent bouwen die jouw werkwijze begrijpt",
      ],
      href: "https://towson.ai/workshop-prompting-gevorderd/",
    },
    {
      id: "ethiek-en-veiligheid",
      title: "Workshop AI ethiek en veiligheid",
      duration: "Interactieve sessie",
      price: "€ 295,- per deelnemer",
      summary:
        "Speciaal voor beleidsmakers en regelmatige gebruikers die AI veilig, transparant en verantwoord willen inzetten.",
      outcomes: [
        "Herkennen en voorkomen van bias (vooroordelen) in AI-systemen",
        "Bescherming van gevoelige informatie en organisatiedata",
        "Inzicht in cybersecurity-risico’s en hoe daarmee om te gaan",
      ],
      href: "https://towson.ai/workshop-ai-ethiek-en-veiligheid/",
    },
  ],
};

export const FINAL_CTA = {
  title: "Klaar om AI voor jullie te laten werken?",
  subtitle: "Een concrete vraag is genoeg. Samen bepalen we een passende volgende stap.",
  ctaLabel: "Boek een gesprek",
};

export const FOOTER_DATA = {
  tagline: "Duurzame verandering, blijvende impact.",
  // columns and labels exactly as in the concept PDF; links go to the new pages where they exist,
  // otherwise to the live towson.ai page until that page is rebuilt
  columns: [
    {
      heading: "AI-transformatie",
      links: [
        { label: "Wat we doen", href: "/#wat-we-doen" },
        { label: "Onze aanpak", href: "/#onze-aanpak" },
      ],
    },
    {
      heading: "Expertise",
      links: [
        { label: "Strategie en governance", href: "/#wat-we-doen" },
        { label: "Begeleiding en adoptie", href: "/#wat-we-doen" },
      ],
    },
    {
      heading: "Trainingen",
      links: [
        { label: "AI-geletterdheid", href: "/trainingen" },
        { label: "Werken met AI", href: "/trainingen" },
      ],
    },
    {
      heading: "Kenniscentrum",
      links: [
        { label: "Blogs en inzichten", href: "/kenniscentrum" },
        { label: "Praktische handvatten", href: "/kenniscentrum" },
      ],
    },
    {
      heading: "Contact",
      links: [
        { label: "Onze mensen", href: "/over-ons" },
        { label: "Over Towson", href: "/over-ons" },
        {
          label: "LinkedIn",
          href: "https://www.linkedin.com/company/towson-nederland-bv/posts/?feedView=all",
          external: true,
        },
      ],
    },
  ],
  legal: {
    copyright: "Copyright © 2026 Towson.AI",
    privacyUrl: "https://towson.ai/privacy-policy/",
    termsUrl: "https://towson.ai/alg-voorwaarden/",
  },
};

// Contact page: text from towson.ai/contact (the AI SmartStart line is left out, that package is not in the new site)
export const CONTACT_PAGE = {
  eyebrow: "CONTACT",
  title: "Elke AI-implementatie begint met één contactmoment.",
  intro: "Stel je vraag, deel je idee of plan een verkenning. Wij zijn er om samen impact te maken.",
  formTitle: "Klaar om AI met een mens te bespreken?",
  formIntro: "Geen robotgesprek, gewoon een goed gesprek over hoe AI jouw organisatie verder kan helpen.",
  company: "Towson Nederland BV",
  address: ["Clarissenhof 5B", "4133 AB Vianen"],
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Towson+Nederland+BV+Clarissenhof+5B+4133+AB+Vianen",
  // same map as towson.ai/contact: Google Maps on the office, zoom 12
  mapEmbed: "https://maps.google.com/maps?q=Towson%20Nederland%20BV%2C%20Clarissenhof%205B%2C%204133%20AB%20Vianen&t=m&z=12&ie=UTF8&iwloc=&output=embed",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/towson-nederland-bv/" },
    { label: "YouTube", href: "https://www.youtube.com/@towsonnederland8609" },
  ],
};

// /over-ons (same URL as the live site). Verified text only: intro = live-site team intro, tagline + CTA = concept.
// Replace/extend with the exact live-page text once it is pasted in.
export const ABOUT_PAGE = {
  eyebrow: "OVER ONS",
  title: "Duurzame verandering, blijvende impact.",
  intro:
    "Wij zijn een multidisciplinair team van strategie- en transformatieconsultants, trainers en CAICO’s (Certified AI Compliance Officers).",
  teamTitle: "Onze mensen",
  members: [
    { id: "aral", name: "Aral", role: "AI & Innovatie Lead", image: "/images/team/aral.png" },
    { id: "william", name: "William", role: "AI, data & architectuur", image: "/images/team/william.jpg" },
    { id: "peter", name: "Peter", role: "Leiderschap & organisatieverandering", image: "/images/team/peter.jpg" },
    { id: "mitchell", name: "Mitchell", role: "Strategisch leider in AI-transformatie", image: "/images/team/mitchell.jpg" },
    { id: "marjorie", name: "Marjorie", role: "Mede-oprichter", image: "/images/team/marjorie.png" },
  ],
  joinTitle: "Jij?",
  // image from the live "Jij?" card (towson.ai/wp-content/uploads/2026/07/Untitled-design-2026-07-15T153045.838.png), saved as:
  joinImage: "/images/team/jij.webp",
  joinLink: { label: "Werken bij", href: "https://towson.ai/werken-bij/" },
  ctaTitle: "Klaar om AI voor jullie te laten werken?",
  ctaText: "Een concrete vraag is genoeg. Samen bepalen we een passende volgende stap.",
  ctaButton: "Boek een gesprek",
};