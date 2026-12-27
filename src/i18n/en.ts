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

export interface AddOn extends Feature {
  detail: string;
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
    addOn: "Add-on",
    included: "Included",
    backToTop: "Back to top",
  },
  navigation: [
    { label: "The Platform", href: "#platform" },
    { label: "How it works", href: "#how-it-works" },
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
    eyebrow: "Business benefits",
    title: "Your data should work for you",
    introText:
      "When data is scattered across systems, spreadsheets and manual processes, getting a reliable picture of your business becomes unnecessarily difficult. We help bring that complexity under control.",
    features: [
      {
        title: "Connected data",
        description:
          "Bring information from different systems together in one consistent and accessible foundation.",
      },
      {
        title: "Less manual work",
        description:
          "Reduce the time your teams spend exporting, combining and reconciling data.",
      },
      {
        title: "Reliable reporting",
        description:
          "Work from a shared source of data instead of competing spreadsheets and inconsistent reports.",
      },
      {
        title: "Room to grow",
        description:
          "Extend your data and analytics capabilities without introducing unnecessary complexity.",
      },
    ] satisfies Feature[],
  },
  platform: {
    eyebrow: "The Platform",
    title: "A foundation built to grow with you",
    introText:
      "At the core of our offering is a modular, Azure-native data platform. It brings your data together, makes it ready for analysis and provides a foundation for future integrations, automation and applications.",
    features: [
      {
        title: "Azure-native infrastructure",
        description:
          "Built on Microsoft Azure and designed to fit your organisation’s cloud environment and security requirements.",
      },
      {
        title: "Connected data sources",
        description:
          "Bring your agreed data sources together through reliable and repeatable ingestion processes.",
      },
      {
        title: "Analytics-ready data",
        description:
          "Structured, modelled and validated data that provides a consistent foundation for reporting and downstream applications.",
      },
      {
        title: "Modular by design",
        description:
          "Start with the capabilities you need today and extend your platform as your organisation evolves.",
      },
    ] satisfies Feature[],
  },
  howItWorks: {
    eyebrow: "How it works",
    title: "From disconnected data to connected capabilities",
    introText:
      "Your data flows into a central platform, where it is structured and prepared for the people, processes and applications that depend on it.",
    sourcesLabel: "Data sources",
    outputsLabel: "Connected capabilities",
    solution: "The Moose Stack",
    warehouse: "Data Platform",
    warehouseNote: "Integration · Transformation · Modelling · Quality",
    legendText:
      "Solid items are included in the platform. Dashed items are optional add-ons. Additional integrations and capabilities can be introduced as your requirements evolve.",
    sources: [
      { label: "Business systems" },
      { label: "Operational data" },
      { label: "External data sources" },
    ] satisfies Node[],
    outputs: [
      { label: "Analytics-ready data" },
      { label: "Business intelligence", addOn: true },
      { label: "System automation", addOn: true },
      { label: "Custom applications", addOn: true },
    ] satisfies Node[],
  },
  addOns: {
    eyebrow: "Add-ons",
    title: "Extend your capabilities when you’re ready",
    introText:
      "Our modular approach allows you to build on the same data foundation, adding new capabilities without having to start from scratch.",
    items: [
      {
        title: "System integrations & automation",
        description:
          "Connect business systems, streamline data exchanges and reduce repetitive manual processes through tailored integrations.",
        detail: "Systems → Platform → Systems",
      },
      {
        title: "Business intelligence & reporting",
        description:
          "Give your teams meaningful insights through dashboards and reporting solutions built on reliable, consistent data.",
        detail: "Platform → Dashboards",
      },
      {
        title: "Custom business applications",
        description:
          "Turn your data into practical tools that fit the way your teams actually work.",
        detail: "Platform → Your application",
      },
    ] satisfies AddOn[],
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
  security: {
    eyebrow: "Security & governance",
    title: "Your data deserves a solid foundation",
    bodyText:
      "Security and governance are integral to the way we design data platforms. We work with you to align the solution with your organisation’s requirements, from access management and data processing to monitoring and operational oversight.",
    points: [
      { label: "Azure-native infrastructure" },
      { label: "Controlled access" },
      { label: "Data quality and monitoring" },
      { label: "Maintainable data processes" },
    ],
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
