import { gsap } from "@/scripts/motion/gsap";

export function init(): void {
  const headerHeight = parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue(
      "--site-header-height",
    ),
  ) * 16; // Convert rem to pixels (1rem = 16px)

  const headerSections = gsap.utils.toArray<HTMLElement>([
    "[data-contact-top]",
    "[data-contact-content]",
    "[data-ecosystem-heading]",
    "[data-affiliates-eyebrow]",
    "[data-story-content]",
    "[data-testimonials-header]",
    "[data-services-header]",
  ].map((selector) => document.querySelectorAll(selector)).flat());

  headerSections.forEach((section) => {
    gsap.to(section, {
      opacity: 1,
      scrollTrigger: {
        trigger: section,
        start: "top 50%",
        end: "top 80px",
        onUpdate: (self) => {
          /*
           * Calculate opacity based on scroll progress:
           * - At start (50% of viewport): full opacity
           * - At end (80px from top): 0 opacity
           * Subtle, gradual fade over extended scroll distance
           */
          const opacity = 1 - self.progress;
          gsap.set(section, { opacity });
        },
      },
    });
  });
}
