import { gsap } from "@/scripts/motion/gsap";

export function init(): void {
  const scene = document.querySelector<HTMLElement>(
    '[data-motion-scene="testimonials"]',
  );

  if (!scene) return;

  const marquee = scene.querySelector<HTMLElement>(
    "[data-testimonials-marquee]",
  );

  const track = scene.querySelector<HTMLElement>(
    "[data-testimonials-track]",
  );

  const groups = scene.querySelectorAll<HTMLElement>(
    "[data-testimonials-group]",
  );

  const eyebrow = scene.querySelector<HTMLElement>(
    "[data-testimonials-eyebrow]",
  );

  const heading = scene.querySelector<HTMLElement>(
    "[data-testimonials-heading]",
  );

  const intro = scene.querySelector<HTMLElement>(
    "[data-testimonials-intro]",
  );

  if (
    !marquee ||
    !track ||
    groups.length < 2 ||
    !eyebrow ||
    !heading
  ) {
    return;
  }

  const firstGroup = groups[0];

  /*
   * Heading entrance.
   */
  const entrance = gsap.timeline({
    scrollTrigger: {
      trigger: scene,
      start: "top 75%",
      once: true,
    },
  });

  entrance
    .from(eyebrow, {
      opacity: 0,
      y: 18,
      duration: 0.5,
      ease: "power3.out",
    })
    .from(
      heading,
      {
        opacity: 0,
        y: 50,
        duration: 0.9,
        ease: "power3.out",
      },
      "-=0.25",
    );

  if (intro) {
    entrance.from(
      intro,
      {
        opacity: 0,
        y: 20,
        duration: 0.65,
        ease: "power3.out",
      },
      "-=0.45",
    );
  }

  /*
   * Continuous marquee.
   *
   * We calculate the width of one complete testimonial
   * group and move the track exactly that distance.
   *
   * Because the second group is identical, resetting
   * back to x: 0 is visually seamless.
   */
  let marqueeTween: gsap.core.Tween | null = null;

  const startMarquee = (): void => {
    marqueeTween?.kill();

    gsap.set(track, {
      x: 0,
    });

    const distance = firstGroup.offsetWidth;

    /*
     * Constant pixels-per-second means the movement stays
     * visually similar across viewport sizes.
     *
     * Smaller number = slower.
     */
    const pixelsPerSecond = 32;

    const duration =
      distance / pixelsPerSecond;

    marqueeTween = gsap.to(track, {
      x: -distance,
      duration,
      ease: "none",
      repeat: -1,
    });
  };

  /*
   * Wait until layout is fully calculated before measuring.
   */
  requestAnimationFrame(() => {
    startMarquee();
  });

  /*
   * Pause while hovering so a desktop visitor can read
   * a testimonial without chasing it.
   */
  marquee.addEventListener(
    "mouseenter",
    () => {
      marqueeTween?.pause();
    },
  );

  marquee.addEventListener(
    "mouseleave",
    () => {
      marqueeTween?.resume();
    },
  );

  /*
   * Recalculate the loop after responsive layout changes.
   */
  let resizeTimeout:
    | ReturnType<typeof setTimeout>
    | undefined;

  window.addEventListener(
    "resize",
    () => {
      if (resizeTimeout) {
        clearTimeout(resizeTimeout);
      }

      resizeTimeout = setTimeout(
        () => {
          startMarquee();
        },
        200,
      );
    },
  );

  /*
   * Fade effect: header content fades as it approaches fixed header.
   * Consistent timing across all sections.
   */
  const header = scene.querySelector<HTMLElement>(
    "[data-testimonials-header]",
  );

  if (header) {
    gsap.to(header, {
      opacity: 1,
      scrollTrigger: {
        trigger: scene,
        start: "top 50%",
        end: "top 80px",
        onUpdate: (self) => {
          const opacity = 1 - self.progress;
          gsap.set(header, { opacity });
        },
      },
    });
  }
}