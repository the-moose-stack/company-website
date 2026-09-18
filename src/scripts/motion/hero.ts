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

  /*
   * Explicit initial state.
   * The hero copy starts fully visible.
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

  gsap.set(
    [topLayer, middleLayer, bottomLayer],
    {
      opacity: 1,
      transformOrigin: "50% 50%",
    },
  );

  /*
   * Page-load entrance.
   */
  const intro = gsap.timeline({
    defaults: {
      ease: "power3.out",
    },
  });

  intro
    .from(eyebrow, {
      opacity: 0,
      y: 18,
      duration: 0.55,
    })
    .from(
      title,
      {
        opacity: 0,
        y: 70,
        duration: 1.05,
      },
      "-=0.2",
    )
    .from(
      footer,
      {
        opacity: 0,
        y: 25,
        duration: 0.65,
      },
      "-=0.4",
    );

  const media = gsap.matchMedia();

  /*
   * Desktop / tablet.
   */
  media.add("(min-width: 768px)", () => {
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: scene,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
      },
    });

    /*
     * Phase 1:
     * the stack starts separating,
     * while the headline remains fully readable.
     */
    timeline
      .to(
        topLayer,
        {
          yPercent: -65,
          xPercent: 4,
          rotate: -2,
          scale: 1.03,
          duration: 1,
          ease: "none",
        },
        0,
      )
      .to(
        middleLayer,
        {
          scale: 1.07,
          duration: 1,
          ease: "none",
        },
        0,
      )
      .to(
        bottomLayer,
        {
          yPercent: 65,
          xPercent: -4,
          rotate: 2,
          scale: 0.98,
          duration: 1,
          ease: "none",
        },
        0,
      );

    /*
     * Phase 2:
     * supporting content fades first.
     */
    timeline
      .to(
        footer,
        {
          opacity: 0,
          y: 30,
          duration: 0.65,
          ease: "none",
        },
        0.85,
      )
      .to(
        eyebrow,
        {
          opacity: 0.35,
          duration: 0.65,
          ease: "none",
        },
        1,
      );

    /*
     * Phase 3:
     * headline begins fading later and much more gently.
     */
    timeline.to(
      title,
      {
        yPercent: -8,
        opacity: 0.8,
        duration: 0.9,
        ease: "none",
      },
      1.05,
    );

    /*
     * Phase 4:
     * stack travels much farther and fades away.
     */
    timeline
      .to(
        topLayer,
        {
          yPercent: -175,
          xPercent: 12,
          rotate: -5,
          scale: 1.08,
          opacity: 0,
          duration: 1.15,
          ease: "power2.in",
        },
        1.35,
      )
      .to(
        middleLayer,
        {
          yPercent: 25,
          scale: 1.18,
          opacity: 0,
          duration: 1.1,
          ease: "power2.in",
        },
        1.4,
      )
      .to(
        bottomLayer,
        {
          yPercent: 175,
          xPercent: -12,
          rotate: 5,
          scale: 0.92,
          opacity: 0,
          duration: 1.15,
          ease: "power2.in",
        },
        1.35,
      );

    /*
     * Phase 5:
     * headline disappears only near the end.
     */
    timeline
      .to(
        title,
        {
          yPercent: -22,
          opacity: 0,
          duration: 1.05,
          ease: "none",
        },
        1.75,
      )
      .to(
        eyebrow,
        {
          opacity: 0,
          duration: 0.7,
          ease: "none",
        },
        1.75,
      );
  });

  /*
   * Mobile.
   *
   * Same narrative, but with reduced movement.
   */
  media.add("(max-width: 767px)", () => {
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: scene,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.8,
      },
    });

    /*
     * Initial stack separation.
     */
    timeline
      .to(
        topLayer,
        {
          yPercent: -45,
          rotate: -1.5,
          duration: 1,
          ease: "none",
        },
        0,
      )
      .to(
        middleLayer,
        {
          scale: 1.04,
          duration: 1,
          ease: "none",
        },
        0,
      )
      .to(
        bottomLayer,
        {
          yPercent: 45,
          rotate: 1.5,
          duration: 1,
          ease: "none",
        },
        0,
      );

    /*
     * Supporting text fades before the main headline.
     */
    timeline
      .to(
        footer,
        {
          opacity: 0,
          duration: 0.65,
          ease: "none",
        },
        0.9,
      )
      .to(
        eyebrow,
        {
          opacity: 0.4,
          duration: 0.65,
          ease: "none",
        },
        1,
      );

    /*
     * Main headline stays visible longer.
     */
    timeline.to(
      title,
      {
        yPercent: -6,
        opacity: 0.8,
        duration: 0.9,
        ease: "none",
      },
      1.05,
    );

    /*
     * Final separation and fade.
     */
    timeline
      .to(
        topLayer,
        {
          yPercent: -125,
          rotate: -4,
          opacity: 0,
          duration: 1.1,
          ease: "power2.in",
        },
        1.35,
      )
      .to(
        middleLayer,
        {
          scale: 1.12,
          opacity: 0,
          duration: 1,
          ease: "power2.in",
        },
        1.4,
      )
      .to(
        bottomLayer,
        {
          yPercent: 125,
          rotate: 4,
          opacity: 0,
          duration: 1.1,
          ease: "power2.in",
        },
        1.35,
      );

    /*
     * Headline disappears near the end.
     */
    timeline
      .to(
        title,
        {
          yPercent: -16,
          opacity: 0,
          duration: 1,
          ease: "none",
        },
        1.75,
      )
      .to(
        eyebrow,
        {
          opacity: 0,
          duration: 0.65,
          ease: "none",
        },
        1.75,
      );
  });
}