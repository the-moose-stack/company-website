/*
 * English copy. This file defines the shape every language must follow.
 *
 * Punctuation rule (enforced by scripts/check-copy.mjs):
 *  - Headings, labels, buttons and other short phrases: no full stop.
 *  - Paragraphs and descriptions (keys ending in `Text`, `description`,
 *    `quote`): always end with a full stop.
 */

export interface Feature {
  title: string;
  description: string;
}

export interface AddOn extends Feature {
  detail: string;
}

export interface Node {
  label: string;
  addOn?: boolean;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  organisation: string;
  /** Placeholders render in the dev server only, never in a production build. */
  placeholder?: boolean;
}

export const en = {
  meta: {
    lang: "en",
    ogLocale: "en_GB",
    titleSuffix: "The Solution",
    description:
      "The Solution: an Azure-native data warehouse that brings your Emprising data together for analytics, with optional HubSpot sync, Power BI dashboards and custom internal apps.",
  },
  common: {
    skipToContent: "Skip to content",
    home: "home",
    primaryNavigation: "Primary navigation",
    languageSwitcher: "Language",
    addOn: "Add-on",
    included: "Included",
    backToTop: "Back to top",
  },
  navigation: [
    { label: "The Solution", href: "#solution" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Add-ons", href: "#add-ons" },
    { label: "Why us", href: "#why" },
  ],
  header: { cta: "Get in touch" },
  hero: {
    badge: "Azure-native data warehouse",
    titleLead: "All your data,",
    titleTrail: "one reliable foundation",
    introText:
      "The Solution brings your Emprising data into a single Azure data warehouse, ready for analytics. Then connect HubSpot, Power BI and custom apps as you grow.",
    primaryCta: "Talk to us",
    secondaryCta: "See how it works",
    panel: {
      yourData: "Your data",
      source: "Emprising",
      solution: "The Solution",
      warehouse: "Azure data warehouse",
      warehouseNote: "Unified, modelled and ready for analytics",
      optionalAddOns: "Optional add-ons",
      addOns: [
        { label: "HubSpot sync", note: "CRM always current" },
        { label: "Power BI", note: "Team dashboards" },
        { label: "Custom apps", note: "Internal tools" },
      ],
    },
  },
  solution: {
    eyebrow: "The Solution",
    title: "A warehouse built for your data",
    introText:
      "At the core is an Azure-native data warehouse that ingests your Emprising data and makes it ready for analysis. Everything else is optional.",
    features: [
      {
        title: "Azure-native warehouse",
        description:
          "Built on Microsoft Azure, so it fits the cloud environment and security practices you already trust, and can be aligned to standards like ISO 27001.",
      },
      {
        title: "Emprising data, ingested",
        description:
          "Your Emprising data is loaded, structured and kept up to date automatically, with no manual exports.",
      },
      {
        title: "Ready for analytics",
        description:
          "Clean, modelled data that analysts and downstream tools can use straight away.",
      },
      {
        title: "A foundation that grows",
        description:
          "Add more sources and capabilities over time without rebuilding what you already have.",
      },
    ] satisfies Feature[],
  },
  howItWorks: {
    eyebrow: "How it works",
    title: "From many sources to one clear picture",
    introText:
      "Data flows into the warehouse, then out to the people and tools that need it.",
    sourcesLabel: "Sources",
    outputsLabel: "What you get",
    solution: "The Solution",
    warehouse: "Azure data warehouse",
    warehouseNote: "Unified, modelled, current",
    legendText:
      "Solid items are included in the core Solution. Dashed items are optional add-ons.",
    sources: [
      { label: "Emprising" },
      { label: "Licensee", addOn: true },
      { label: "HubSpot & other CRMs", addOn: true },
    ] satisfies Node[],
    outputs: [
      { label: "Analytics & reporting" },
      { label: "Power BI dashboards", addOn: true },
      { label: "HubSpot sync", addOn: true },
      { label: "Custom internal apps", addOn: true },
    ] satisfies Node[],
  },
  addOns: {
    eyebrow: "Add-ons",
    title: "Extend it when you're ready",
    introText:
      "Each add-on builds on the same warehouse, so there is nothing to rebuild and nothing to migrate.",
    items: [
      {
        title: "Licensee & HubSpot sync",
        description:
          "Ingest Licensee data and keep HubSpot automatically up to date with the latest tickets, deals and activity.",
        detail: "Licensee → Warehouse → HubSpot",
      },
      {
        title: "Power BI dashboards",
        description:
          "Department-specific dashboards on top of the warehouse, giving each team the insight they need for internal use.",
        detail: "Warehouse → Power BI",
      },
      {
        title: "Custom internal apps",
        description:
          "Tailored applications that put your data to work in the way your teams actually operate.",
        detail: "Warehouse → Your app",
      },
    ] satisfies AddOn[],
  },
  why: {
    eyebrow: "Why us",
    title: "Built for teams that need to move",
    principles: [
      {
        title: "One source of truth",
        description:
          "Every team works from the same, current data instead of competing spreadsheets and exports.",
      },
      {
        title: "Start with the core",
        description:
          "Begin with the warehouse and Emprising data. Add integrations, dashboards and apps when you are ready.",
      },
      {
        title: "Shared foundations, local flexibility",
        description:
          "Affiliates share a proven platform while keeping the freedom to work the way their market needs.",
      },
      {
        title: "Security that meets your standards",
        description:
          "The Solution can be tailored to your security and compliance requirements, including ISO 27001, with access controls and audit trails to match.",
      },
    ] satisfies Feature[],
  },
  testimonials: {
    eyebrow: "In their words",
    title: "Trusted by teams who use it every day",
    placeholderBadge: "Placeholder · dev only",
    /*
     * Replace the placeholders with approved quotes and remove the
     * `placeholder: true` flag. Do not name the affiliate programme itself;
     * use the market or organisation name only.
     */
    items: [
      {
        quote:
          "Add an approved testimonial here about how The Solution changed the way your team works with data.",
        name: "Full name",
        role: "Role",
        organisation: "Organisation, market",
        placeholder: true,
      },
      {
        quote:
          "Add a second approved testimonial here, ideally about an add-on such as the HubSpot sync or Power BI dashboards.",
        name: "Full name",
        role: "Role",
        organisation: "Organisation, market",
        placeholder: true,
      },
      {
        quote:
          "Add a third approved testimonial here, for example about working with The Moose Stack.",
        name: "Full name",
        role: "Role",
        organisation: "Organisation, market",
        placeholder: true,
      },
    ] satisfies Testimonial[],
  },
  contact: {
    title: "Ready to bring your data together?",
    bodyText:
      "Tell us about your current setup and analytics needs, and together we’ll shape a solution that works for your team. Whether you have a clear vision or are simply exploring your options, we’d love to hear from you.",
  },
};

export type Dictionary = typeof en;
