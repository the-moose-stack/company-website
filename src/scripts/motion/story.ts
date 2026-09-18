import { gsap } from "@/scripts/motion/gsap";

export function init(): void {
  const scene = document.querySelector<HTMLElement>(
    '[data-motion-scene="story"]',
  );

  if (!scene) return;

  const lines = gsap.utils.toArray<HTMLElement>(
    scene.querySelectorAll("[data-story-line]"),
  );

  if (!lines.length) return;

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: scene,
      start: "top top",
      end: "bottom bottom",
      scrub: 1,
    },
  });

  lines.forEach((line, index) => {
    timeline.to(
      line,
      {
        color: "rgba(255, 255, 255, 1)",
        duration: 1,
      },
      index,
    );
  });
}