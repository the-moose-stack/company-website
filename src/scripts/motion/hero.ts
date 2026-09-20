import { gsap } from "@/scripts/motion/gsap";

export function init(): void {
  const scene = document.querySelector<HTMLElement>(
    '[data-motion-scene="hero"]',
  );

  if (!scene) return;

  const eyebrow = scene.querySelector<HTMLElement>(
    "[data-hero-eyebrow]",
  );

  const title = scene.querySelector<HTMLElement>(
    "[data-hero-title]",
  );

  const footer = scene.querySelector<HTMLElement>(
    "[data-hero-footer]",
  );

  const topLayer = scene.querySelector<SVGGElement>(
    '[data-stack-layer="top"]',
  );

  const middleLayer = scene.querySelector<SVGGElement>(
    '[data-stack-layer="middle"]',
  );

  const bottomLayer = scene.querySelector<SVGGElement>(
    '[data-stack-layer="bottom"]',
  );

  if (
    !eyebrow ||
    !title ||
    !footer ||
    !topLayer ||
    !middleLayer ||
    !bottomLayer
  ) {
    return;
  }

  const layers = [
    topLayer,
    middleLayer,
    bottomLayer,
  ];

  /*
   * Establish the initial appearance.
   *
   * We no longer run a separate page-load animation
   * on the headline. That prevents it from competing
   * with the scroll-controlled animation.
   */
  gsap.set(title, {
    opacity: 1,
    yPercent: 0,
  });

  gsap.set(eyebrow, {
    opacity: 1,
  });

  gsap.set(footer, {
    opacity: 1,
    y: 0,
  });

  gsap.set(layers, {
    opacity: 1,
    transformOrigin: "50% 50%",
  });

  /*
   * Desktop and mobile share one choreography,
   * with different movement distances.
   */
  const media = gsap.matchMedia();

  media.add(
    {
      desktop: "(min-width: 768px)",
      mobile: "(max-width: 767px)",
    },
    (context) => {
      const mobile = Boolean(
        context.conditions?.mobile,
      );

      const initialSeparation = mobile
        ? 45
        : 70;

      const finalSeparation = mobile
        ? 145
        : 190;

      const horizontalMovement = mobile
        ? 0
        : 8;

      const timeline = gsap.timeline({
        defaults: {
          ease: "none",
        },

        scrollTrigger: {
          trigger: scene,

          start: "top top",
          end: "bottom bottom",

          /*
           * Smoothly interpolate animated properties
           * toward the actual scroll position. Standardized
           * to 1.0 for consistency across all scroll animations.
           */
          scrub: 1,

          invalidateOnRefresh: true,
        },
      });

      /*
       * PHASE 1
       *
       * The stack opens while the headline
       * remains completely visible.
       */
      timeline
        .to(
          topLayer,
          {
            yPercent: -initialSeparation,
            xPercent: horizontalMovement / 2,
            rotate: -2,
            scale: 1.03,
            duration: 1.2,
          },
          0,
        )
        .to(
          middleLayer,
          {
            scale: 1.07,
            duration: 1.2,
          },
          0,
        )
        .to(
          bottomLayer,
          {
            yPercent: initialSeparation,
            xPercent: -horizontalMovement / 2,
            rotate: 2,
            scale: 0.98,
            duration: 1.2,
          },
          0,
        );

      /*
       * PHASE 2
       *
       * Supporting text disappears before
       * the main headline.
       */
      timeline
        .to(
          footer,
          {
            opacity: 0,
            y: 24,
            duration: 0.8,
          },
          0.65,
        )
        .to(
          eyebrow,
          {
            opacity: 0,
            duration: 0.85,
          },
          1.25,
        );

      /*
       * PHASE 3
       *
       * The stack continues moving outward and
       * becomes transparent.
       *
       * The main title fades slowly, starting
       * only after the stack has begun separating.
       */
      timeline
        .to(
          topLayer,
          {
            yPercent: -finalSeparation,
            xPercent: horizontalMovement,
            rotate: -5,
            scale: 1.08,
            opacity: 0,
            duration: 1.65,
          },
          1.2,
        )
        .to(
          middleLayer,
          {
            yPercent: 22,
            scale: 1.16,
            opacity: 0,
            duration: 1.65,
          },
          1.2,
        )
        .to(
          bottomLayer,
          {
            yPercent: finalSeparation,
            xPercent: -horizontalMovement,
            rotate: 5,
            scale: 0.92,
            opacity: 0,
            duration: 1.65,
          },
          1.2,
        )
        .to(
          title,
          {
            yPercent: mobile ? -12 : -18,
            opacity: 0,
            duration: 1.75,
          },
          1.2,
        );

      /*
       * Briefly hold the completed state so the
       * Hero can give way to Story cleanly.
       */
      timeline.to(
        {},
        {
          duration: 0.35,
        },
      );
    },
  );
}