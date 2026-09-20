import { gsap } from "@/scripts/motion/gsap";

export function init(): void {
  const scene = document.querySelector<HTMLElement>(
    '[data-motion-scene="ecosystem"]',
  );

  if (!scene) return;

  const eyebrow = scene.querySelector<HTMLElement>(
    "[data-ecosystem-eyebrow]",
  );

  const title = scene.querySelector<HTMLElement>(
    "[data-ecosystem-title]",
  );

  const stage = scene.querySelector<HTMLElement>(
    "[data-ecosystem-stage]",
  );

  const core = scene.querySelector<SVGGElement>(
    "[data-ecosystem-core]",
  );

  const inputs = gsap.utils.toArray<SVGGElement>(
    scene.querySelectorAll("[data-ecosystem-input]"),
  );

  const outputs = gsap.utils.toArray<SVGGElement>(
    scene.querySelectorAll("[data-ecosystem-output]"),
  );

  const inputFlows = gsap.utils.toArray<SVGPathElement>(
    scene.querySelectorAll(
      '[data-ecosystem-flow="input"]',
    ),
  );

  const outputFlows = gsap.utils.toArray<SVGPathElement>(
    scene.querySelectorAll(
      '[data-ecosystem-flow="output"]',
    ),
  );

  if (
    !eyebrow ||
    !title ||
    !stage ||
    !core
  ) {
    return;
  }

  /*
   * Prepare connector lines for draw-on animation.
   */
  const allFlows = [
    ...inputFlows,
    ...outputFlows,
  ];

  allFlows.forEach((path) => {
    const length = path.getTotalLength();

    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: length,
    });
  });

  /*
   * Initial state.
   */
  gsap.set(inputs, {
    opacity: 0,
    x: -40,
  });

  gsap.set(outputs, {
    opacity: 0,
    x: 40,
  });

  gsap.set(core, {
    opacity: 0.25,
    scale: 0.82,
    transformOrigin: "50% 50%",
  });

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

    timeline
      /*
       * Phase 1:
       * establish the section.
       */
      .from(
        eyebrow,
        {
          opacity: 0,
          y: 20,
          duration: 0.5,
        },
        0,
      )

      .from(
        title,
        {
          opacity: 0,
          y: 50,
          duration: 0.8,
        },
        0,
      )

      /*
       * Phase 2:
       * sources enter.
       */
      .to(
        inputs,
        {
          opacity: 1,
          x: 0,
          duration: 1,
          stagger: 0.12,
        },
        0.7,
      )

      /*
       * Phase 3:
       * data flows toward Moose Stack.
       */
      .to(
        inputFlows,
        {
          strokeDashoffset: 0,
          duration: 1.3,
          stagger: 0.08,
        },
        1.4,
      )

      /*
       * Phase 4:
       * core activates.
       */
      .to(
        core,
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
        },
        2.3,
      )

      /*
       * Phase 5:
       * transformed data leaves the stack.
       */
      .to(
        outputFlows,
        {
          strokeDashoffset: 0,
          duration: 1.3,
          stagger: 0.08,
        },
        3,
      )

      /*
       * Phase 6:
       * outputs appear.
       */
      .to(
        outputs,
        {
          opacity: 1,
          x: 0,
          duration: 1,
          stagger: 0.12,
        },
        3.7,
      )

      /*
       * Small final scale-up so the visual feels
       * like it settles into place.
       */
      .to(
        stage,
        {
          scale: 1.025,
          duration: 0.7,
          transformOrigin: "50% 50%",
        },
        4.5,
      );
  });

  /*
   * Mobile.
   *
   * Same narrative sequence, but with less horizontal
   * translation so the composition stays centered.
   */
  media.add("(max-width: 767px)", () => {
    gsap.set(inputs, {
      x: 0,
    });

    gsap.set(outputs, {
      x: 0,
    });

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: scene,
        start: "top top",
        end: "bottom bottom",
        /*
         * Standardized scrub timing across all
         * sections for consistent animation feel.
         */
        scrub: 1,
      },
    });

    timeline
      .from(
        eyebrow,
        {
          opacity: 0,
          y: 15,
          duration: 0.5,
        },
        0,
      )

      .from(
        title,
        {
          opacity: 0,
          y: 30,
          duration: 0.7,
        },
        0,
      )

      .to(
        inputs,
        {
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
        },
        0.7,
      )

      .to(
        inputFlows,
        {
          strokeDashoffset: 0,
          duration: 1.2,
          stagger: 0.06,
        },
        1.3,
      )

      .to(
        core,
        {
          opacity: 1,
          scale: 1,
          duration: 0.7,
        },
        2.1,
      )

      .to(
        outputFlows,
        {
          strokeDashoffset: 0,
          duration: 1.2,
          stagger: 0.06,
        },
        2.8,
      )

      .to(
        outputs,
        {
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
        },
        3.5,
      )

      .to(
        stage,
        {
          scale: 1.01,
          duration: 0.6,
          transformOrigin: "50% 50%",
        },
        4.2,
      );
  });

  /*
   * Fade effect: header content fades as it approaches fixed header.
   * Consistent timing across all sections.
   */
  const heading = scene.querySelector<HTMLElement>(
    "[data-ecosystem-heading]",
  );

  if (heading) {
    gsap.to(heading, {
      opacity: 1,
      scrollTrigger: {
        trigger: scene,
        start: "top 50%",
        end: "top 80px",
        onUpdate: (self) => {
          const opacity = 1 - self.progress;
          gsap.set(heading, { opacity });
        },
      },
    });
  }
}