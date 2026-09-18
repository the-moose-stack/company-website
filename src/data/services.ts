export interface Service {
  number: string;
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    number: "01",
    title: "Data platforms",
    description:
      "Reliable foundations that bring fragmented data together and make it useful across your organisation.",
  },
  {
    number: "02",
    title: "Automation",
    description:
      "Automated workflows that reduce manual work, connect systems and keep processes moving.",
  },
  {
    number: "03",
    title: "Reporting",
    description:
      "Digital reporting products that turn complex information into clear, usable experiences.",
  },
  {
    number: "04",
    title: "Integrations",
    description:
      "Purpose-built connections between the tools, platforms and data sources your teams already use.",
  },
];