import { gsap } from "@/scripts/motion/gsap";

export function init(): void {
  const scene = document.querySelector<HTMLElement>(
    '[data-motion-scene="story"]',
  );

  if (!scene) return;

  const eyebrow = scene.querySelector<HTMLElement>(
    "[data-story-eyebrow]",
  );

  const lines = gsap.utils.toArray<HTMLElement>(
    scene.querySelectorAll("[data-story-line]"),
  );

  if (!eyebrow || !lines.length) return;

  /*
   * INITIAL STATE
   *
   * Hide the heading and sentences until the visitor
   * scrolls into the Story section.
   */
  gsap.set(eyebrow, {
    opacity: 0,
  });

  gsap.set(lines, {
    opacity: 0,
  });

  /*
   * SCROLL TIMELINE
   *
   * Start while Story is entering the viewport,
   * rather than waiting until it reaches the top.
   *
   * This reduces the empty space between Hero
   * disappearing and the first sentence appearing.
   */
  const timeline = gsap.timeline({
    defaults: {
      ease: "none",
    },

    scrollTrigger: {
      trigger: scene,

      start: "top 70%",
      end: "bottom bottom",

      /*
       * Standardized scrub value matching Hero section
       * for consistent scroll animation feel across pages.
       */
      scrub: 1,

      invalidateOnRefresh: true,
    },
  });

  /*
   * PHASE 1
   *
   * Reveal the section heading immediately.
   */
  timeline.to(
    eyebrow,
    {
      opacity: 1,
      duration: 0.3,
    },
    0,
  );

  /*
   * PHASE 2
   *
   * Start revealing the first sentence almost
   * immediately, alongside the heading.
   */
  timeline.to(
    lines[0],
    {
      opacity: 1,
      duration: 0.9,
    },
    0.05,
  );

  /*
   * PHASE 3
   *
   * Reveal the second sentence as scrolling continues.
   */
  if (lines[1]) {
    timeline.to(
      lines[1],
      {
        opacity: 1,
        duration: 1.1,
      },
      1.0,
    );
  }

  /*
   * PHASE 4
   *
   * Reveal the third sentence.
   */
  if (lines[2]) {
    timeline.to(
      lines[2],
      {
        opacity: 1,
        duration: 1.1,
      },
      2.1,
    );
  }

  /*
   * Keep the completed Story visible briefly
   * before transitioning into Ecosystem.
   */
  timeline.to(
    {},
    {
      duration: 0.3,
    },
  );

  /*
   * Fade effect: header content fades as it approaches fixed header.
   * Consistent timing across all sections.
   */
  const content = scene.querySelector<HTMLElement>(
    "[data-story-content]",
  );

  if (content) {
    gsap.to(content, {
      opacity: 1,
      scrollTrigger: {
        trigger: scene,
        start: "top 50%",
        end: "top 80px",
        onUpdate: (self) => {
          const opacity = 1 - self.progress;
          gsap.set(content, { opacity });
        },
      },
    });
  }
}