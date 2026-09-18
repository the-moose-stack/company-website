import { gsap } from "@/scripts/motion/gsap";

export function init(): void {
  const scene = document.querySelector<HTMLElement>(
    '[data-motion-scene="contact"]',
  );

  if (!scene) return;

  const top = scene.querySelector<HTMLElement>(
    "[data-contact-top]",
  );

  const title = scene.querySelector<HTMLElement>(
    "[data-contact-title]",
  );

  const link = scene.querySelector<HTMLElement>(
    "[data-contact-link]",
  );

  const bottom = scene.querySelector<HTMLElement>(
    "[data-contact-bottom]",
  );

  const outerOrbit = scene.querySelector<HTMLElement>(
    '[data-contact-orbit="outer"]',
  );

  const innerOrbit = scene.querySelector<HTMLElement>(
    '[data-contact-orbit="inner"]',
  );

  const glow = scene.querySelector<HTMLElement>(
    "[data-contact-glow]",
  );

  if (
    !top ||
    !title ||
    !link ||
    !bottom
  ) {
    return;
  }

  /*
   * Main entrance.
   */
  const entrance = gsap.timeline({
    scrollTrigger: {
      trigger: scene,
      start: "top 70%",
      once: true,
    },
    defaults: {
      ease: "power3.out",
    },
  });

  entrance
    .from(top, {
      opacity: 0,
      y: 20,
      duration: 0.6,
    })
    .from(
      title,
      {
        opacity: 0,
        y: 90,
        duration: 1.15,
      },
      "-=0.25",
    )
    .from(
      link,
      {
        opacity: 0,
        y: 35,
        duration: 0.75,
      },
      "-=0.5",
    )
    .from(
      bottom,
      {
        opacity: 0,
        y: 20,
        duration: 0.65,
      },
      "-=0.35",
    );

  /*
   * Very subtle ambient movement.
   *
   * This should never compete with the CTA.
   */
  if (outerOrbit) {
    gsap.to(outerOrbit, {
      rotate: 10,
      xPercent: -4,
      yPercent: 3,
      duration: 14,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      transformOrigin: "50% 50%",
    });
  }

  if (innerOrbit) {
    gsap.to(innerOrbit, {
      rotate: -12,
      xPercent: 4,
      yPercent: -3,
      duration: 11,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      transformOrigin: "50% 50%",
    });
  }

  if (glow) {
    gsap.to(glow, {
      scale: 1.12,
      xPercent: 4,
      duration: 8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      transformOrigin: "50% 50%",
    });
  }

  /*
   * Slight scroll movement gives the heading some
   * depth as the visitor moves through the final scene.
   */
  gsap.fromTo(
    title,
    {
      yPercent: 4,
    },
    {
      yPercent: -4,
      ease: "none",

      scrollTrigger: {
        trigger: scene,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.5,
      },
    },
  );
}