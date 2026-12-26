export interface Feature {
  title: string;
  description: string;
}

export interface AddOn {
  title: string;
  description: string;
  detail: string;
}

/** What is included in the core Solution. */
export const coreFeatures: Feature[] = [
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
];

/** Optional capabilities that build on the core Solution. */
export const addOns: AddOn[] = [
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
];

export const principles: Feature[] = [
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
];
