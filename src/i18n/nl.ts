import type { Dictionary } from "./en";

/*
 * Nederlandse teksten. De structuur moet exact overeenkomen met en.ts;
 * ontbrekende sleutels geven een buildfout.
 *
 * Interpunctie: koppen, labels en knoppen krijgen geen punt, alinea's en
 * beschrijvingen (`...Text`, `description`, `quote`) altijd wel.
 * Aanspreekvorm: u. Productnamen (Azure, Emprising, Licensee, HubSpot,
 * Power BI) blijven ongewijzigd.
 */
export const nl: Dictionary = {
  meta: {
    lang: "nl",
    ogLocale: "nl_NL",
    titleSuffix: "De Oplossing",
    description:
      "De Oplossing: een Azure-native datawarehouse dat uw Emprising-data samenbrengt voor analyse, met optionele HubSpot-synchronisatie, Power BI-dashboards en maatwerk-apps voor intern gebruik.",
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
    { label: "De Oplossing", href: "#solution" },
    { label: "Zo werkt het", href: "#how-it-works" },
    { label: "Add-ons", href: "#add-ons" },
    { label: "Waarom wij", href: "#why" },
  ],
  header: { cta: "Neem contact op" },
  hero: {
    badge: "Azure-native datawarehouse",
    titleLead: "Al uw data,",
    titleTrail: "één betrouwbaar fundament",
    introText:
      "De Oplossing brengt uw Emprising-data samen in één Azure-datawarehouse, klaar voor analyse. Koppel daarna HubSpot, Power BI en maatwerk-apps naarmate u groeit.",
    primaryCta: "Praat met ons",
    secondaryCta: "Bekijk hoe het werkt",
    panel: {
      yourData: "Uw data",
      source: "Emprising",
      solution: "De Oplossing",
      warehouse: "Azure-datawarehouse",
      warehouseNote: "Samengebracht, gemodelleerd en klaar voor analyse",
      optionalAddOns: "Optionele add-ons",
      addOns: [
        { label: "HubSpot-sync", note: "CRM altijd actueel" },
        { label: "Power BI", note: "Teamdashboards" },
        { label: "Maatwerk-apps", note: "Interne tools" },
      ],
    },
  },
  solution: {
    eyebrow: "De Oplossing",
    title: "Een warehouse gebouwd voor uw data",
    introText:
      "De kern is een Azure-native datawarehouse dat uw Emprising-data inlaadt en klaarmaakt voor analyse. Al het andere is optioneel.",
    features: [
      {
        title: "Azure-native warehouse",
        description:
          "Gebouwd op Microsoft Azure, zodat het past binnen de cloudomgeving en beveiligingspraktijken die u al vertrouwt, en kan worden afgestemd op standaarden zoals ISO 27001.",
      },
      {
        title: "Emprising-data, ingeladen",
        description:
          "Uw Emprising-data wordt automatisch geladen, gestructureerd en actueel gehouden, zonder handmatige exports.",
      },
      {
        title: "Klaar voor analyse",
        description:
          "Schone, gemodelleerde data die analisten en andere tools direct kunnen gebruiken.",
      },
      {
        title: "Een fundament dat meegroeit",
        description:
          "Voeg na verloop van tijd bronnen en mogelijkheden toe zonder opnieuw te bouwen wat u al hebt.",
      },
    ],
  },
  howItWorks: {
    eyebrow: "Zo werkt het",
    title: "Van veel bronnen naar één helder beeld",
    introText:
      "Data stroomt het warehouse in en gaat daarna door naar de mensen en tools die het nodig hebben.",
    sourcesLabel: "Bronnen",
    outputsLabel: "Wat u krijgt",
    solution: "De Oplossing",
    warehouse: "Azure-datawarehouse",
    warehouseNote: "Samengebracht, gemodelleerd, actueel",
    legendText:
      "Doorgetrokken items zijn inbegrepen in de kernoplossing. Gestippelde items zijn optionele add-ons.",
    sources: [
      { label: "Emprising" },
      { label: "Licensee", addOn: true },
      { label: "HubSpot & andere CRM's", addOn: true },
    ],
    outputs: [
      { label: "Analyse & rapportage" },
      { label: "Power BI-dashboards", addOn: true },
      { label: "HubSpot-sync", addOn: true },
      { label: "Maatwerk-apps voor intern gebruik", addOn: true },
    ],
  },
  addOns: {
    eyebrow: "Add-ons",
    title: "Breid uit wanneer u eraan toe bent",
    introText:
      "Elke add-on bouwt voort op hetzelfde warehouse, dus er hoeft niets opnieuw te worden gebouwd of gemigreerd.",
    items: [
      {
        title: "Licensee- en HubSpot-sync",
        description:
          "Laad Licensee-data in en houd HubSpot automatisch up-to-date met de nieuwste tickets, deals en activiteit.",
        detail: "Licensee → Warehouse → HubSpot",
      },
      {
        title: "Power BI-dashboards",
        description:
          "Afdelingsspecifieke dashboards bovenop het warehouse, zodat elk team de inzichten krijgt die het nodig heeft voor intern gebruik.",
        detail: "Warehouse → Power BI",
      },
      {
        title: "Maatwerk-apps voor intern gebruik",
        description:
          "Applicaties op maat die uw data inzetten op de manier waarop uw teams daadwerkelijk werken.",
        detail: "Warehouse → Uw app",
      },
    ],
  },
  why: {
    eyebrow: "Waarom wij",
    title: "Gebouwd voor teams die snel moeten schakelen",
    principles: [
      {
        title: "Eén bron van waarheid",
        description:
          "Elk team werkt met dezelfde, actuele data in plaats van met concurrerende spreadsheets en exports.",
      },
      {
        title: "Begin met de kern",
        description:
          "Start met het warehouse en de Emprising-data. Voeg integraties, dashboards en apps toe wanneer u daar klaar voor bent.",
      },
      {
        title: "Gedeeld fundament, lokale vrijheid",
        description:
          "Affiliates delen een beproefd platform en houden de vrijheid om te werken zoals hun markt dat vraagt.",
      },
      {
        title: "Beveiliging die aan uw eisen voldoet",
        description:
          "De Oplossing kan worden afgestemd op uw beveiligings- en compliance-eisen, waaronder ISO 27001, met bijpassende toegangsbeheer en audittrails.",
      },
    ],
  },
  testimonials: {
    eyebrow: "In hun woorden",
    title: "Vertrouwd door teams die er dagelijks mee werken",
    placeholderBadge: "Plaatshouder · alleen dev",
    items: [
      {
        quote:
          "Voeg hier een goedgekeurde referentie toe over hoe De Oplossing de manier waarop uw team met data werkt heeft veranderd.",
        name: "Volledige naam",
        role: "Functie",
        organisation: "Organisatie, markt",
        placeholder: true,
      },
      {
        quote:
          "Voeg hier een tweede goedgekeurde referentie toe, bij voorkeur over een add-on zoals de HubSpot-sync of de Power BI-dashboards.",
        name: "Volledige naam",
        role: "Functie",
        organisation: "Organisatie, markt",
        placeholder: true,
      },
      {
        quote:
          "Voeg hier een derde goedgekeurde referentie toe, bijvoorbeeld over de samenwerking met The Moose Stack.",
        name: "Volledige naam",
        role: "Functie",
        organisation: "Organisatie, markt",
        placeholder: true,
      },
    ],
  },
  contact: {
    title: "Klaar om uw data samen te brengen?",
    bodyText:
      "Vertel ons over uw huidige situatie en analysebehoeften, en samen stellen we een oplossing samen die bij uw team past. Of u nu een helder beeld hebt of nog uw opties verkent, we horen graag van u.",
  },
};
