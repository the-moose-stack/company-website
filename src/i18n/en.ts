/*
 * English copy. This file defines the shape every language must follow.
 *
 * Punctuation rule (enforced by scripts/check-copy.mjs):
 *  - Headings, labels, buttons and other short phrases: no full stop.
 *  - Paragraphs and descriptions (keys ending in `Text`, `description`):
 *    always end with a full stop.
 *
 * Positioning rule: the public site stays product-led and never names the
 * affiliate organisation or the specific source and CRM systems. Share those
 * details in direct conversations instead.
 */

export interface Feature {
  title: string;
  description: string;
}

export interface Node {
  label: string;
  addOn?: boolean;
}

export const en = {
  meta: {
    lang: "en",
    ogLocale: "en_GB",
    titleSuffix: "Azure-native data platform",
    description:
      "We implement and manage a central data warehouse tailored to your organisation, making your data available for reporting, automation and custom applications.",
  },
  common: {
    skipToContent: "Skip to content",
    home: "home",
    primaryNavigation: "Primary navigation",
    languageSwitcher: "Language",
    included: "Included",
    backToTop: "Back to top",
  },
  navigation: [
    { label: "The Platform", href: "#platform" },
    { label: "Add-ons", href: "#add-ons" },
    { label: "About us", href: "#about" },
  ],
  header: { cta: "Get in touch" },
  hero: {
    badge: "Azure-native data platform",
    titleLead: "All your data.",
    titleTrail: "One reliable foundation.",
    introText:
      "We implement and manage a central data warehouse tailored to your organisation, making your data available for reporting, automation and custom applications.",
    primaryCta: "Get in touch",
    secondaryCta: "Explore the platform",
    panel: {
      sourcesLabel: "Data sources",
      sources: ["Business systems", "Files & spreadsheets", "External sources"],
      platform: "The Moose Stack",
      platformName: "Data Platform",
      platformNote: "Microsoft Azure",
      capabilitiesLabel: "What you can build",
      capabilities: ["Analytics", "Automation", "Applications"],
    },
  },
  benefits: {
    title: "Make more of the data you already have",
    features: [
      {
        title: "Get time back",
        description:
          "Spend less time exporting data and consolidating spreadsheets, and more time analysing results.",
      },
      {
        title: "Trust your numbers",
        description:
          "Work with shared data and consistent definitions, so teams can make decisions based on the same numbers.",
      },
      {
        title: "Unlock deeper insights",
        description:
          "Analyse data across systems and over time to uncover patterns that are difficult to see in individual tools.",
      },
    ] satisfies Feature[],
  },
  platform: {
    title: "The data platform",
    introText:
      "The core platform includes the Azure data warehouse, integration of agreed data sources, data processing and ongoing technical management.",
    diagramLabel: "Architecture diagram",
    sourcesLabel: "Your data sources",
    sources: [
      { label: "Business systems" },
      { label: "Files and spreadsheets" },
      { label: "External sources" },
    ],
    warehouse: "Azure data warehouse",
    core: "Core platform",
    steps: [
      { title: "Ingest", description: "Collect data from agreed sources." },
      { title: "Prepare", description: "Transform, validate and model data." },
      { title: "Deliver", description: "Make structured datasets available." },
    ],
    ongoing: [
      { label: "Access management" },
      { label: "Monitoring" },
      { label: "Maintenance" },
    ],
    outputTitle: "Analytics-ready data",
    outputText: "Available to authorised teams and tools.",
    hostingTitle: "Azure, set up for you",
    hostingText:
      "We set up and configure the Azure environment for you, so no existing Azure platform is needed and your data stays under your organisation’s control.",
    securityTitle: "Security and governance",
    securityText:
      "Configured around your organisation’s security requirements, with controlled access and operational monitoring.",
  },
  addOns: {
    title: "Beyond the data warehouse",
    introText:
      "Extend your platform with the capabilities your organisation needs.",
    items: [
      {
        title: "Integrations & automation",
        description:
          "Synchronise records between systems, automate data exchanges and replace repetitive manual handovers with automated workflows.",
      },
      {
        title: "Business intelligence",
        description:
          "Power BI dashboards tailored to your teams, from day-to-day performance tracking to management reporting.",
      },
      {
        title: "Custom applications",
        description:
          "Purpose-built internal tools for business processes that are not adequately supported by standard software.",
      },
    ],
  },
  about: {
    eyebrow: "About us",
    title: "A technology partner, not just a platform",
    paragraphs: [
      {
        text: "The Moose Stack is an independent data and technology company based in the Netherlands, with experience building and operating data platforms in international business environments.",
      },
      {
        text: "We work directly with your team, combining technical expertise with an understanding of your day-to-day operations. From the first conversation to ongoing management, we stay closely involved in the solutions we deliver.",
      },
    ],
  },
  contact: {
    title: "Let’s talk",
    bodyText:
      "Tell us about your current setup and what you’d like to improve. Together, we can explore whether our platform is the right fit for your organisation.",
  },
};

export type Dictionary = typeof en;
