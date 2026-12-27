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
    { label: "Why us", href: "#why" },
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
      "We deploy an Azure data warehouse, connect your agreed data sources and take care of the processing and ongoing management behind it.",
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
    extensionTitle: "Room to extend",
    extensionText:
      "Additional integrations, dashboards and applications can be built on top of the platform.",
    securityTitle: "Security and governance",
    securityText:
      "The platform is configured around your organisation’s cloud and security requirements, with controlled access, data quality checks and operational monitoring.",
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
  why: {
    eyebrow: "Why us",
    title: "Built for the way your business evolves",
    principles: [
      {
        title: "A reusable foundation",
        description:
          "Build on an established data platform rather than starting from scratch with every new requirement.",
      },
      {
        title: "Practical solutions",
        description:
          "We focus on solving real operational challenges, not introducing technology for its own sake.",
      },
      {
        title: "Flexibility without unnecessary complexity",
        description:
          "Combine a consistent technical foundation with the flexibility to accommodate your organisation’s specific requirements.",
      },
      {
        title: "Designed for the long term",
        description:
          "Maintainability, reliability and extensibility are considered from the outset, so your platform can continue to evolve with your business.",
      },
    ] satisfies Feature[],
  },
  about: {
    eyebrow: "About us",
    title: "Technology grounded in practical experience",
    paragraphs: [
      {
        text: "The Moose Stack is a specialist data and technology company based in the Netherlands.",
      },
      {
        text: "We combine expertise in data engineering, cloud architecture, analytics and application development to help organisations make better use of their data.",
      },
      {
        text: "We believe good technology should simplify the way organisations work. Our approach combines a reusable technical foundation with solutions tailored to the needs of each organisation.",
      },
    ],
  },
  contact: {
    title: "Let’s make your data work better",
    bodyText:
      "Tell us about your current setup and the challenges your team is facing. Together, we can explore where a more connected data environment could make a difference.",
    closingText:
      "Whether you have a clear vision or are simply exploring your options, we’d love to hear from you.",
  },
};

export type Dictionary = typeof en;
