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
      "Wij richten een centraal datawarehouse in en beheren dit, afgestemd op jouw organisatie. Zo kun je je data inzetten voor rapportages, automatisering en maatwerkapplicaties.",
  },
  common: {
    skipToContent: "Ga naar de inhoud",
    home: "startpagina",
    primaryNavigation: "Hoofdnavigatie",
    languageSwitcher: "Taal",
    included: "Inbegrepen",
    backToTop: "Terug naar boven",
  },
  navigation: [
    { label: "Het Platform", href: "#platform" },
    { label: "Add-ons", href: "#add-ons" },
    { label: "Over ons", href: "#about" },
  ],
  header: { cta: "Neem contact op" },
  hero: {
    badge: "Azure-native dataplatform",
    titleLead: "Al je data.",
    titleTrail: "Eén betrouwbare basis.",
    introText:
      "Wij richten een centraal datawarehouse in en beheren dit, afgestemd op jouw organisatie. Zo kun je je data inzetten voor rapportages, automatisering en maatwerkapplicaties.",
    primaryCta: "Neem contact op",
    secondaryCta: "Ontdek het platform",
    panel: {
      sourcesLabel: "Databronnen",
      sources: ["Bedrijfssystemen", "Bestanden & spreadsheets", "Externe bronnen"],
      platform: "The Moose Stack",
      platformName: "Dataplatform",
      platformNote: "Microsoft Azure",
      capabilitiesLabel: "Wat je kunt bouwen",
      capabilities: ["Analyse", "Automatisering", "Applicaties"],
    },
  },
  benefits: {
    title: "Haal meer uit de data die je al hebt",
    features: [
      {
        title: "Bespaar tijd",
        description:
          "Besteed minder tijd aan het exporteren van data en samenvoegen van spreadsheets, en meer tijd aan het analyseren van resultaten.",
      },
      {
        title: "Vertrouw op je cijfers",
        description:
          "Werk met gedeelde data en consistente definities, zodat teams beslissingen kunnen nemen op basis van dezelfde cijfers.",
      },
      {
        title: "Ontdek nieuwe verbanden",
        description:
          "Analyseer data uit verschillende systemen en perioden om verbanden te ontdekken die binnen afzonderlijke systemen moeilijk zichtbaar zijn.",
      },
    ],
  },
  platform: {
    title: "Het dataplatform",
    introText:
      "Wij richten een Azure-datawarehouse in, sluiten de overeengekomen databronnen aan en verzorgen de dataverwerking en het doorlopende beheer.",
    diagramLabel: "Architectuurdiagram",
    sourcesLabel: "Jouw databronnen",
    sources: [
      { label: "Bedrijfssystemen" },
      { label: "Bestanden en spreadsheets" },
      { label: "Externe bronnen" },
    ],
    warehouse: "Azure-datawarehouse",
    core: "Basisplatform",
    steps: [
      { title: "Inladen", description: "Data verzamelen uit overeengekomen bronnen." },
      { title: "Verwerken", description: "Data transformeren, valideren en modelleren." },
      { title: "Beschikbaar stellen", description: "Gestructureerde datasets toegankelijk maken." },
    ],
    ongoing: [
      { label: "Toegangsbeheer" },
      { label: "Monitoring" },
      { label: "Onderhoud" },
    ],
    outputTitle: "Data klaar voor analyse",
    outputText: "Beschikbaar voor geautoriseerde gebruikers en applicaties.",
    extensionTitle: "Ruimte om uit te breiden",
    extensionText:
      "Het platform kan worden uitgebreid met aanvullende integraties, dashboards en applicaties.",
    securityTitle: "Beveiliging en governance",
    securityText:
      "Het platform wordt ingericht op basis van de cloud- en beveiligingseisen van jouw organisatie, met gereguleerde toegang, controles op datakwaliteit en operationele monitoring.",
  },
  addOns: {
    title: "Meer dan een datawarehouse",
    introText:
      "Breid je platform uit met de mogelijkheden die jouw organisatie nodig heeft.",
    items: [
      {
        title: "Koppelingen en automatisering",
        description:
          "Synchroniseer gegevens tussen systemen, automatiseer gegevensuitwisseling en vervang repetitieve handmatige overdrachten door geautomatiseerde workflows.",
      },
      {
        title: "Business intelligence",
        description:
          "Power BI-dashboards op maat van jouw teams, van dagelijkse prestatiebewaking tot managementrapportage.",
      },
      {
        title: "Maatwerkapplicaties",
        description:
          "Interne tools op maat voor bedrijfsprocessen die onvoldoende worden ondersteund door standaardsoftware.",
      },
    ],
  },
  about: {
    eyebrow: "Over ons",
    title: "Een technologiepartner, niet alleen een platform",
    paragraphs: [
      {
        text: "The Moose Stack is een onafhankelijk data- en technologiebedrijf gevestigd in Nederland, met ervaring in het bouwen en beheren van dataplatformen binnen internationale bedrijfsomgevingen.",
      },
      {
        text: "Wij werken rechtstreeks met jouw team en combineren technische expertise met begrip van jullie dagelijkse operatie. Van het eerste gesprek tot en met het doorlopende beheer blijven we nauw betrokken bij de oplossingen die we leveren.",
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
