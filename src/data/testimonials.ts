export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  affiliate: string;
  context: string;
  placeholder?: boolean;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Add an approved affiliate testimonial here before publishing the website.",
    name: "Affiliate name",
    role: "Role",
    affiliate: "Great Place to Work [market]",
    context: "Project or outcome",
    placeholder: true,
  },
  {
    quote:
      "Add a second approved affiliate testimonial here before publishing the website.",
    name: "Affiliate name",
    role: "Role",
    affiliate: "Great Place to Work [market]",
    context: "Project or outcome",
    placeholder: true,
  },
  {
    quote:
      "Add a third approved affiliate testimonial here before publishing the website.",
    name: "Affiliate name",
    role: "Role",
    affiliate: "Great Place to Work [market]",
    context: "Project or outcome",
    placeholder: true,
  },
];