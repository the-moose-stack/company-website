import { gsap } from "@/scripts/motion/gsap";

export function init(): void {
  const scene = document.querySelector<HTMLElement>(
    '[data-motion-scene="contact"]',
  );

  if (!scene) return;

  const takeover = scene.querySelector<HTMLElement>(
    "[data-contact-takeover]",
  );

  const orbit = scene.querySelector<HTMLElement>(
    "[data-contact-orbit]",
  );

  const top = scene.querySelector<HTMLElement>(
    "[data-contact-top]",
  );

  const title = scene.querySelector<HTMLElement>(
    "[data-contact-title]",
  );

  const link = scene.querySelector<HTMLElement>(
    "[data-contact-link]",
  );

  if (!takeover || !top || !title || !link) return;

  gsap.set(takeover, {
    scale: 0.18,
    transformOrigin: "50% 50%",
  });

  gsap.set([top, title, link], {
    opacity: 0,
  });

  gsap.set(top, { y: 20 });
  gsap.set(title, { y: 80 });
  gsap.set(link, { y: 30 });

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: scene,
      start: "top bottom",
      end: "bottom bottom",
      /*
       * Standardized scrub timing for consistent
       * scroll animation experience across sections.
       */
      scrub: 1,
    },
  });

  timeline.to(
    takeover,
    {
      scale: 3.6,
      duration: 1.7,
      ease: "power2.inOut",
    },
    0,
  );

  if (orbit) {
    timeline.fromTo(
      orbit,
      {
        opacity: 0,
        scale: 0.6,
        rotate: 0,
      },
      {
        opacity: 1,
        scale: 1.8,
        rotate: 18,
        duration: 1.3,
        ease: "none",
      },
      0.25,
    );
  }

  timeline
    .to(
      top,
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
        ease: "power2.out",
      },
      1.05,
    )
    .to(
      title,
      {
        opacity: 1,
        y: 0,
        duration: 0.75,
        ease: "power3.out",
      },
      1.15,
    )
    .to(
      link,
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power3.out",
      },
      1.4,
    );

  /*
   * Fade effect: header content fades as it approaches fixed header.
   * Consistent timing across all sections.
   */
  gsap.to([top, title], {
    opacity: 1,
    scrollTrigger: {
      trigger: scene,
      start: "top 50%",
      end: "top 80px",
      onUpdate: (self) => {
        const opacity = 1 - self.progress;
        gsap.set([top, title], { opacity });
      },
    },
  });
}