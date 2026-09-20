import { gsap } from "@/scripts/motion/gsap";

export function init(): void {
  const scene = document.querySelector<HTMLElement>(
    '[data-motion-scene="services"]',
  );

  if (!scene) return;

  const header = scene.querySelector<HTMLElement>(
    "[data-services-header]",
  );

  const rows = gsap.utils.toArray<HTMLElement>(
    scene.querySelectorAll("[data-service-row]"),
  );

  if (!header || !rows.length) return;

  gsap.from(header, {
    opacity: 0,
    y: 80,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: header,
      start: "top 80%",
      once: true,
    },
  });

  rows.forEach((row) => {
    const number = row.querySelector<HTMLElement>(
      "[data-service-number]",
    );

    const title = row.querySelector<HTMLElement>(
      "[data-service-title]",
    );

    const description = row.querySelector<HTMLElement>(
      "[data-service-description]",
    );

    if (!number || !title || !description) return;

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: row,
        start: "top 82%",
        end: "top 45%",
        /*
         * Standardized scrub value for consistent
         * scroll-driven animation feel.
         */
        scrub: 1,
      },
    });

    timeline
      .fromTo(
        number,
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "none",
        },
        0,
      )
      .fromTo(
        title,
        {
          opacity: 0.18,
          x: -35,
        },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "none",
        },
        0,
      )
      .fromTo(
        description,
        {
          opacity: 0,
          y: 25,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: "none",
        },
        0.2,
      );
  });

  /*
   * Fade effect: header content fades as it approaches fixed header.
   * Consistent timing across all sections.
   */
  const headerElement = scene.querySelector<HTMLElement>(
    "[data-services-header]",
  );

  if (headerElement) {
    gsap.to(headerElement, {
      opacity: 1,
      scrollTrigger: {
        trigger: scene,
        start: "top 50%",
        end: "top 80px",
        onUpdate: (self) => {
          const opacity = 1 - self.progress;
          gsap.set(headerElement, { opacity });
        },
      },
    });
  }
}