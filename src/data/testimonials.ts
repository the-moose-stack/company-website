export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  organisation: string;
  /** Placeholders render in the dev server only, never in a production build. */
  placeholder?: boolean;
}

/*
 * Replace the placeholders below with approved quotes, and remove the
 * `placeholder: true` flag. Do not name the affiliate programme itself;
 * use the market or organisation name only.
 */
export const testimonials: Testimonial[] = [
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
];

/** Testimonials that should appear in the current build. */
export const visibleTestimonials: Testimonial[] = testimonials.filter(
  (testimonial) => !testimonial.placeholder || import.meta.env.DEV,
);
