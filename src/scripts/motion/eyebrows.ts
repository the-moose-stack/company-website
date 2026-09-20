import { gsap } from "@/scripts/motion/gsap";

export function init(): void {
  const headerHeight = parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue(
      "--site-header-height",
    ),
  ) * 16; // Convert rem to pixels (1rem = 16px)

  const eyebrows = gsap.utils.toArray<HTMLElement>([
    "[data-contact-top]",
    "[data-ecosystem-eyebrow]",
    "[data-affiliates-eyebrow]",
    "[data-story-eyebrow]",
    "[data-testimonials-eyebrow]",
    "[data-services-header] > p", // Services header label
  ].map((selector) => document.querySelectorAll(selector)).flat());

  eyebrows.forEach((eyebrow) => {
    gsap.to(eyebrow, {
      opacity: 1,
      scrollTrigger: {
        trigger: eyebrow,
        start: "top center",
        end: `top +=${headerHeight}`,
        onUpdate: (self) => {
          /*
           * Calculate opacity based on progress:
           * - At start (0): full opacity
           * - At end (1): 0 opacity
           */
          const opacity = 1 - self.progress;
          gsap.set(eyebrow, { opacity });
        },
      },
    });
  });
}
