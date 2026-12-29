/*
 * The four trainings, text taken word for word from the live towson.ai pages
 * (/ai-geletterdheid, /ai-basics, /workshop-prompting-gevorderd, /workshop-ai-ethiek-en-veiligheid).
 * Only clear spelling slips were corrected (Prctische, gercertificeerd, gevorderen, "In 3 uurleren").
 * Each training keeps its old URL, so Google keeps the ranking of these pages.
 */

// the four learning goals are the same on all four live pages
const LEERDOELEN = [
  { title: "Technisch begrip", text: "Begrijp wat AI is, hoe AI werkt, wat het kan en vooral: wat het níet kan." },
  {
    title: "Ethisch bewustzijn",
    text: "We gaan in op zaken als “Hoe voorkom je dat AI bevooroordeeld is en bepaalde groepen benadeelt”, en “Is het voor de gebruikers duidelijk hoe beslissingen door AI tot stand komen?”",
  },
  {
    title: "Juridisch inzicht",
    text: "Wie is er verantwoordelijk als AI iets verkeerd doet? Hoe worden persoonsgegevens verwerkt en beschermd? Hoe kunnen mensen zich indien nodig tegen AI beschermen.",
  },
  {
    title: "Kritisch denkvermogen",
    text: "We gaan in op het vermogen om op doordachte, objectieve en systematische manier na te denken over hoe AI systemen functioneren en wat hun implicaties zijn.",
  },
];

const INCLUSIEF = "Trainingsmaterialen, certificering, lunch en 24 maanden maandelijkse AI updates";

export const TRAININGS_PAGE = {
  eyebrow: "Trainingen",
  title: "Leer hoe AI écht werkt en hoe je het verantwoordelijk inzet.",
  intro:
    "De EU AI Act – van kracht vanaf februari 2025 – verplicht iedereen die deel uitmaakt van een organisatie die AI toepast AI-geletterd te zijn.",
  leerdoelen: LEERDOELEN,
  signup: {
    title: "Klaar om in te schrijven?",
    intro: "Mis de eerstvolgende AI-geletterdheidtraining niet en bereid je optimaal voor.",
  },
  closing: {
    title: "Klaar om AI met een mens te bespreken?",
    text: "Geen robotgesprek, gewoon een goed gesprek over hoe AI jouw organisatie verder kan helpen.",
  },
};

export const TRAININGS = [
  {
    slug: "ai-geletterdheid",
    kind: "Training",
    title: "AI-geletterdheid",
    subtitle: "een onmisbare basis voor verantwoord AI-gebruik",
    seoDescription:
      "AI-geletterdheidstraining van Towson.AI: in 3 uur leer je wat AI is, welke risico’s eraan verbonden zijn en wat de EU AI Act vraagt. € 295,- per deelnemer, inclusief certificaat.",
    card: "Leer wat AI is, welke risico’s en ethische vraagstukken eraan verbonden zijn en wat de EU AI Act vraagt.",
    body: [
      "De wereld van kunstmatige intelligentie ontwikkelt zich razendsnel. Voor organisaties betekent dit kansen én verantwoordelijkheden.",
      "De EU AI Act – van kracht vanaf februari 2025 – verplicht iedereen die deel uitmaakt van een organisatie die AI toepast AI-geletterd te zijn.",
      "Dit vraagt om diepgaand inzicht en praktische vaardigheden. Onze AI-geletterdheidstraining is de perfecte voorbereiding om te voldoen aan deze nieuwe eisen.",
      "In 3 uur leren deelnemers wat AI precies is, welke risico’s en ethische vraagstukken eraan verbonden zijn en hoe je AI op een veilige en verantwoorde manier inzet. We behandelen de kern van de EU AI Act en bieden praktische handvatten om regelgeving direct toe te passen in jouw organisatie.",
      "Deze training niet alleen onmisbaar voor je organisatie, maar ook een waardevolle aanvulling op je persoonlijke cv.",
    ],
    priceLine: "Kosten voor deze workshop zijn € 295,- per deelnemer. Inclusief certificaat en 24 maanden maandelijkse AI updates.",
    outcomes: [
      "Wanneer is iets AI en welke eisen gelden er om AI geletterd te zijn",
      "Kern principes van de EU AI Act met een heldere uitleg over de wet en zorg je dat jouw organisatie naleving kan borgen",
      "Praktische richtlijnen voor veilig en ethisch AI gebruik",
      "Welke risico’s brengt AI met zich mee, welke schade kan dit veroorzaken en welke tegenmaatregelen kan een organisatie nemen",
    ],
    facts: [
      { label: "Duur", value: "3 uur" },
      { label: "Investering", value: "€ 295,00 excl. BTW per deelnemer, of € 1.950,00 voor een groep met maximaal 12 deelnemers" },
      { label: "Inclusief", value: INCLUSIEF },
      { label: "Locatie", value: "Vianen" },
    ],
    notes: ["Klantwaardering 9.8/10", "Erkend en gecertificeerd: training is onder toezicht van een gecertificeerde AI compliancy officer"],
    reviews: [
      {
        label: "AI-geletterdheidtraining",
        name: "Cursist",
        text: "Ik vond de training zeer verhelderend. Vooral de verschillen tussen wat AI is en wat niet. Daarnaast zat er een goede verdeling in de lesstof. Opgeknipt in kleine brokken, waarbij gestart werd met wat lichte basis kennis en steeds verder de diepte in. De trainer had veel kennis en ervaring. Hij deed het erg leuk en interactief.",
      },
      {
        label: "AI training",
        name: "Cursist Tim",
        text: "Waardevolle stap in het betreden en begrijpen van de wereld van AI. Geeft richting in de toepassing van AI en start het denkproces over de ethische en maatschappelijke vragen die er nog zijn.",
      },
    ],
  },
  {
    slug: "ai-basics",
    kind: "Training",
    title: "AI-geletterdheid + basic prompting",
    subtitle: "AI-geletterdheid en basic prompting",
    seoDescription:
      "AI-geletterdheid en basic prompting van Towson.AI: in één dagdeel de kern van de EU AI Act én effectief prompten. € 595,- per deelnemer, inclusief certificaat.",
    card: "De kern van de EU AI Act, plus leren hoe je AI praktisch inzet door effectief te prompten.",
    body: [
      "De wereld van kunstmatige intelligentie ontwikkelt zich razendsnel. Voor organisaties betekent dit kansen én verantwoordelijkheden.",
      "De EU AI Act – van kracht vanaf februari 2025 – verplicht iedereen die deel uitmaakt van een organisatie die AI toepast AI-geletterd te zijn.",
      "Dit vraagt om diepgaand inzicht en praktische vaardigheden. Onze AI-geletterdheidstraining is de perfecte voorbereiding om te voldoen aan deze nieuwe eisen.",
      "In één dagdeel leren deelnemers wat AI precies is, welke risico’s en ethische vraagstukken eraan verbonden zijn en hoe je AI op een veilige en verantwoorde manier inzet. We behandelen de kern van de EU AI Act. Daarnaast leren we je hoe effectief AI praktisch kan inzetten door effectief te prompten (opdrachten aan je AI tool te geven). Deze praktische handvatten helpen om de regelgeving direct toe te passen in jouw organisatie.",
      "Deze training niet alleen onmisbaar voor je organisatie, maar ook een waardevolle aanvulling op je persoonlijke cv.",
    ],
    priceLine:
      "Kosten voor deze workshop zijn € 595,- per deelnemer. Of € 4.150,- voor een groep met maximaal 12 deelnemers. Inclusief certificaat en 24 maanden maandelijkse AI updates.",
    outcomes: [
      "Wanneer is iets AI en welke eisen gelden er om AI geletterd te zijn",
      "Kern principes van de EU AI Act met een heldere uitleg over de wet en zorg je dat jouw organisatie naleving kan borgen",
      "Leren om effectief opdrachten aan je AI tool te geven (prompting)",
      "Welke risico’s brengt AI met zich mee, welke schade kan dit veroorzaken en welke tegenmaatregelen kan een organisatie nemen",
    ],
    facts: [
      { label: "Duur", value: "4 uur" },
      { label: "Investering", value: "€ 595,- ex BTW per deelnemer of € 4.150,- voor een groep met maximaal 12 deelnemers" },
      { label: "Inclusief", value: INCLUSIEF },
      { label: "Locatie", value: "Towson, Vianen" },
    ],
    notes: ["Klantwaardering 9.8/10", "Erkend en gecertificeerd: training is onder toezicht van een gecertificeerde AI compliancy officer"],
  },
  {
    slug: "workshop-prompting-gevorderd",
    kind: "Workshop",
    title: "Prompting voor gevorderden",
    subtitle: "Creëer, verfijn en train jouw AI-stijl",
    seoDescription:
      "Workshop prompting voor gevorderden van Towson.AI: geavanceerde prompttechnieken, je eigen AI-agent bouwen en AI laten werken in jouw stijl. € 595,- per deelnemer.",
    card: "Geavanceerde prompttechnieken, je eigen AI-agent bouwen en AI laten werken in jouw toon en stijl.",
    body: [
      "Wil je meer halen uit je interactie met AI-tools? In deze workshop voor gevorderde gebruikers duiken we dieper in de kunst van het effectief prompten. Je leert niet alleen hoe je betere, scherpere prompts schrijft, maar ook hoe je AI laat werken in jouw toon, stijl en gedachtegang.",
      "We gaan aan de slag met:",
      {
        list: [
          "Geavanceerde prompttechnieken voor betere output",
          "Het aanleren van je eigen handschrift aan een AI",
          "Het bouwen van een eigen AI-agent (geautomatiseerde AI-hulpjes)",
          "Het trainen en finetunen van jouw AI-tools op jouw context",
        ],
      },
      "Deze workshop is bedoeld voor mensen die al enige ervaring hebben met AI en klaar zijn voor de volgende stap: werken met meer controle, creativiteit en autonomie. Of je nu AI gebruikt voor tekst, analyse, klantcontact of innovatie—je leert hoe je de tool écht naar jouw hand zet.",
      "Je gaat naar huis met direct toepasbare kennis én een zelfgebouwde AI die jouw werkwijze begrijpt. Kortom: dit is geen demo, maar hands-on verdieping. Meld je aan en geef jouw AI-vaardigheden een boost!",
    ],
    priceLine: "Kosten voor deze dag durende workshop zijn € 595,- per deelnemer. Inclusief certificaat en 24 maanden maandelijkse AI updates.",
    outcomes: [
      "Geavanceerde prompts schrijven met consistente output",
      "Een eigen AI-agent opzetten en inzetten in je werk",
      "AI laten reageren in jouw tone-of-voice en werkwijze",
      "Je AI-tools trainen op je eigen data/context",
    ],
    facts: [
      { label: "Duur", value: "8 uur" },
      { label: "Investering", value: "€ 595,- ex BTW per deelnemer of € 4.150,- voor een groep met maximaal 12 deelnemers" },
      { label: "Inclusief", value: INCLUSIEF },
      { label: "Locatie", value: "Towson, Vianen" },
    ],
    notes: ["Deze training is ook zeer geschikt als inhouse workshop", "Training is onder toezicht van een gecertificeerde AI compliancy officer"],
  },
  {
    slug: "workshop-ai-ethiek-en-veiligheid",
    kind: "Workshop",
    title: "AI ethiek en veiligheid",
    subtitle: "Workshop AI-ethiek en veiligheid",
    seoDescription:
      "Workshop AI ethiek en veiligheid van Towson.AI voor beleidsmakers en gebruikers: bias herkennen, data beschermen en cybersecurity-risico’s. € 295,- per deelnemer.",
    card: "Voor beleidsmakers en gebruikers: bias herkennen, gevoelige data beschermen en veilig werken met AI.",
    body: [
      "Voor de beleidsmakers en gebruikers die AI regelmatig inzetten is de Workshop AI-ethiek en Veiligheid ontwikkeld. In deze toegankelijke en interactieve workshop delen professionals uit diverse organisaties hun praktijkervaringen en verkennen we samen hoe AI effectief en verantwoord ingezet kan worden.",
      "Onderwerpen die aan bod komen:",
      {
        list: [
          "Uitwisseling van praktijkervaringen met AI binnen organisaties",
          "Effectieve en verantwoorde toepassingen van AI in de praktijk",
          "Herkennen en voorkomen van bias (vooroordelen) in AI-systemen",
          "Bescherming van gevoelige informatie en data",
          "Risico’s van AI op het gebied van cybersecurity en hoe hiermee om te gaan",
        ],
      },
      "Nieuwsgierigheid en samenwerking staan centraal. De sfeer is open en uitnodigend: u hoeft geen AI-expert te zijn om mee te doen. Door van elkaars ervaringen te leren en kennis te delen, vergroten we gezamenlijk ons begrip van AI en zorgen we voor een veilige toepassing in de werkomgeving. Kortom, dit is een unieke gelegenheid om in een laagdrempelige setting te ontdekken hoe u veilig en verantwoord aan de slag kunt met AI in uw organisatie. Mis deze kans niet en meld u aan voor deze inspirerende workshop om samen te bouwen aan een verantwoorde AI-toekomst!",
    ],
    priceLine: "Kosten voor deze workshop zijn € 295,- per deelnemer. Inclusief certificaat en 24 maanden maandelijkse AI updates.",
    outcomes: [
      "Herkennen waar bias in AI-systemen kan ontstaan",
      "AI-toepassingen beoordelen op veiligheid en betrouwbaarheid",
      "Gevoelige informatie en data beter beschermen",
      "Praktische keuzes maken rondom verantwoord AI-gebruik",
    ],
    facts: [
      { label: "Duur", value: "3,5 uur" },
      { label: "Investering", value: "€ 295,- ex BTW per deelnemer of € 1.950,- voor een groep met maximaal 12 deelnemers" },
      { label: "Inclusief", value: INCLUSIEF },
      { label: "Locatie", value: "Vianen" },
    ],
    notes: ["Deze training is ook zeer geschikt als inhouse workshop", "Training is onder toezicht van een gecertificeerde AI compliancy officer"],
  },
];

export const trainingHref = (t) => `/${t.slug}`;
export const shortPrice = (t) => t.facts.find((f) => f.label === "Investering").value.split(/ ex| excl/)[0].replace(",00", ",-");
export const duration = (t) => t.facts.find((f) => f.label === "Duur").value;
