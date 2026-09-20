import * as Affiliates from "@/scripts/motion/affiliates";
import * as Contact from "@/scripts/motion/contact";
import * as Ecosystem from "@/scripts/motion/ecosystem";
import * as Eyebrows from "@/scripts/motion/eyebrows";
import * as Hero from "@/scripts/motion/hero";
import * as Services from "@/scripts/motion/services";
import * as Story from "@/scripts/motion/story";
import * as Testimonials from "@/scripts/motion/testimonials";

function prefersReducedMotion(): boolean {
  return window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
}

export function init(): void {
  if (prefersReducedMotion()) return;

  Eyebrows.init();
  Hero.init();
  Story.init();
  Ecosystem.init();
  Services.init();
  Affiliates.init();
  Testimonials.init();
  Contact.init();
}