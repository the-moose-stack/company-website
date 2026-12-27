import type { Dictionary } from "./en";

/*
 * Nederlandse teksten. De structuur moet exact overeenkomen met en.ts;
 * ontbrekende sleutels geven een buildfout.
 *
 * Interpunctie: koppen, labels en knoppen krijgen geen punt, alinea's en
 * beschrijvingen (`...Text`, `description`) altijd wel.
 * Aanspreekvorm: u. Merknamen (Azure, The Moose Stack) blijven ongewijzigd.
 */
export const nl: Dictionary = {
  meta: {
    lang: "nl",
    ogLocale: "nl_NL",
    titleSuffix: "Azure-native dataplatform",
    description:
      "Breng versnipperde data samen, verminder handmatig werk en geef uw teams een betrouwbaar fundament voor rapportage, automatisering en betere beslissingen.",
  },
  common: {
    skipToContent: "Ga naar de inhoud",
    home: "startpagina",
    primaryNavigation: "Hoofdnavigatie",
    languageSwitcher: "Taal",
    addOn: "Add-on",
    included: "Inbegrepen",
    backToTop: "Terug naar boven",
  },
  navigation: [
    { label: "Het Platform", href: "#platform" },
    { label: "Zo werkt het", href: "#how-it-works" },
    { label: "Add-ons", href: "#add-ons" },
    { label: "Waarom wij", href: "#why" },
    { label: "Over ons", href: "#about" },
  ],
  header: { cta: "Neem contact op" },
  hero: {
    badge: "Azure-native dataplatform",
    titleLead: "Al uw data.",
    titleTrail: "Eén betrouwbaar fundament.",
    introText:
      "Breng versnipperde data samen, verminder handmatig werk en geef uw teams een betrouwbaar fundament voor rapportage, automatisering en betere beslissingen.",
    primaryCta: "Neem contact op",
    secondaryCta: "Ontdek het platform",
    panel: {
      sourcesLabel: "Uw data",
      sources: ["Bedrijfssystemen", "Operationele data", "Externe bronnen"],
      platform: "The Moose Stack",
      platformName: "Dataplatform",
      platformNote: "Samengebrachte, betrouwbare data, klaar voor analyse",
      capabilitiesLabel: "Gekoppelde mogelijkheden",
      capabilities: ["Analyse", "Automatisering", "Applicaties"],
    },
  },
  benefits: {
    eyebrow: "Zakelijke voordelen",
    title: "Laat uw data voor u werken",
    introText:
      "Wanneer data verspreid is over systemen, spreadsheets en handmatige processen, is een betrouwbaar beeld van uw organisatie onnodig moeilijk te krijgen. Wij helpen die complexiteit beheersbaar te maken.",
    features: [
      {
        title: "Gekoppelde data",
        description:
          "Breng informatie uit verschillende systemen samen in één consistent en toegankelijk fundament.",
      },
      {
        title: "Minder handmatig werk",
        description:
          "Verminder de tijd die uw teams kwijt zijn aan het exporteren, combineren en afstemmen van data.",
      },
      {
        title: "Betrouwbare rapportage",
        description:
          "Werk vanuit één gedeelde databron in plaats van concurrerende spreadsheets en inconsistente rapporten.",
      },
      {
        title: "Ruimte om te groeien",
        description:
          "Breid uw data- en analysemogelijkheden uit zonder onnodige complexiteit.",
      },
    ],
  },
  platform: {
    eyebrow: "Het Platform",
    title: "Een fundament dat met u meegroeit",
    introText:
      "De kern van ons aanbod is een modulair, Azure-native dataplatform. Het brengt uw data samen, maakt die klaar voor analyse en vormt de basis voor toekomstige koppelingen, automatisering en applicaties.",
    features: [
      {
        title: "Azure-native infrastructuur",
        description:
          "Gebouwd op Microsoft Azure en ontworpen om aan te sluiten op de cloudomgeving en de beveiligingseisen van uw organisatie.",
      },
      {
        title: "Gekoppelde databronnen",
        description:
          "Breng de afgesproken databronnen samen via betrouwbare en herhaalbare inlaadprocessen.",
      },
      {
        title: "Data klaar voor analyse",
        description:
          "Gestructureerde, gemodelleerde en gevalideerde data die een consistente basis vormt voor rapportage en vervolgapplicaties.",
      },
      {
        title: "Modulair ontworpen",
        description:
          "Begin met de mogelijkheden die u vandaag nodig hebt en breid uw platform uit naarmate uw organisatie zich ontwikkelt.",
      },
    ],
  },
  howItWorks: {
    eyebrow: "Zo werkt het",
    title: "Van losse data naar gekoppelde mogelijkheden",
    introText:
      "Uw data stroomt naar een centraal platform, waar ze wordt gestructureerd en voorbereid voor de mensen, processen en applicaties die erop vertrouwen.",
    sourcesLabel: "Databronnen",
    outputsLabel: "Gekoppelde mogelijkheden",
    solution: "The Moose Stack",
    warehouse: "Dataplatform",
    warehouseNote: "Integratie · Transformatie · Modellering · Kwaliteit",
    legendText:
      "Doorgetrokken onderdelen zijn inbegrepen in het platform. Onderdelen met een streeplijn zijn optionele add-ons. Aanvullende koppelingen en mogelijkheden kunnen worden toegevoegd naarmate uw wensen veranderen.",
    sources: [
      { label: "Bedrijfssystemen" },
      { label: "Operationele data" },
      { label: "Externe databronnen" },
    ],
    outputs: [
      { label: "Data klaar voor analyse" },
      { label: "Business intelligence", addOn: true },
      { label: "Systeemautomatisering", addOn: true },
      { label: "Maatwerkapplicaties", addOn: true },
    ],
  },
  addOns: {
    eyebrow: "Add-ons",
    title: "Breid uit wanneer u eraan toe bent",
    introText:
      "Dankzij onze modulaire aanpak bouwt u voort op hetzelfde datafundament en voegt u nieuwe mogelijkheden toe zonder helemaal opnieuw te beginnen.",
    items: [
      {
        title: "Systeemkoppelingen en automatisering",
        description:
          "Verbind bedrijfssystemen, stroomlijn gegevensuitwisseling en verminder repetitieve handmatige processen met koppelingen op maat.",
        detail: "Systemen → Platform → Systemen",
      },
      {
        title: "Business intelligence en rapportage",
        description:
          "Geef uw teams waardevolle inzichten met dashboards en rapportages die gebouwd zijn op betrouwbare, consistente data.",
        detail: "Platform → Dashboards",
      },
      {
        title: "Maatwerkapplicaties",
        description:
          "Maak van uw data praktische hulpmiddelen die aansluiten op de manier waarop uw teams echt werken.",
        detail: "Platform → Uw applicatie",
      },
    ],
  },
  why: {
    eyebrow: "Waarom wij",
    title: "Gebouwd voor een organisatie in beweging",
    principles: [
      {
        title: "Een herbruikbaar fundament",
        description:
          "Bouw voort op een beproefd dataplatform in plaats van bij elke nieuwe wens opnieuw te beginnen.",
      },
      {
        title: "Praktische oplossingen",
        description:
          "Wij richten ons op het oplossen van echte operationele uitdagingen, niet op technologie omwille van de technologie.",
      },
      {
        title: "Flexibiliteit zonder onnodige complexiteit",
        description:
          "Combineer een consistent technisch fundament met de flexibiliteit om de specifieke eisen van uw organisatie in te passen.",
      },
      {
        title: "Ontworpen voor de lange termijn",
        description:
          "Onderhoudbaarheid, betrouwbaarheid en uitbreidbaarheid krijgen vanaf het begin aandacht, zodat uw platform kan blijven meegroeien met uw organisatie.",
      },
    ],
  },
  security: {
    eyebrow: "Beveiliging en governance",
    title: "Uw data verdient een solide fundament",
    bodyText:
      "Beveiliging en governance zijn een integraal onderdeel van de manier waarop wij dataplatforms ontwerpen. Samen met u stemmen we de oplossing af op de eisen van uw organisatie, van toegangsbeheer en gegevensverwerking tot monitoring en operationeel toezicht.",
    points: [
      { label: "Azure-native infrastructuur" },
      { label: "Beheerde toegang" },
      { label: "Datakwaliteit en monitoring" },
      { label: "Onderhoudbare dataprocessen" },
    ],
  },
  about: {
    eyebrow: "Over ons",
    title: "Technologie met een praktische basis",
    paragraphs: [
      {
        text: "The Moose Stack is een gespecialiseerd data- en technologiebedrijf gevestigd in Nederland.",
      },
      {
        text: "Wij combineren expertise in data engineering, cloudarchitectuur, analyse en applicatieontwikkeling om organisaties te helpen beter gebruik te maken van hun data.",
      },
      {
        text: "Wij geloven dat goede technologie de manier waarop organisaties werken eenvoudiger moet maken. Onze aanpak combineert een herbruikbaar technisch fundament met oplossingen op maat voor elke organisatie.",
      },
    ],
  },
  contact: {
    title: "Laten we uw data beter laten werken",
    bodyText:
      "Vertel ons over uw huidige situatie en de uitdagingen van uw team. Samen onderzoeken we waar een beter verbonden dataomgeving het verschil kan maken.",
    closingText:
      "Of u nu een duidelijk beeld hebt of uw opties nog aan het verkennen bent: we horen graag van u.",
  },
};
