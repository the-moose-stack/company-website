import { gsap } from "@/scripts/motion/gsap";

export function init(): void {
  const scene = document.querySelector<HTMLElement>(
    '[data-motion-scene="affiliates"]',
  );

  if (!scene) return;

  const eyebrow = scene.querySelector<HTMLElement>(
    "[data-affiliates-eyebrow]",
  );

  const title = scene.querySelector<HTMLElement>(
    "[data-affiliates-title]",
  );

  const description = scene.querySelector<HTMLElement>(
    "[data-affiliates-description]",
  );

  const stage = scene.querySelector<HTMLElement>(
    "[data-affiliate-stage]",
  );

  const core = scene.querySelector<SVGGElement>(
    "[data-affiliate-core]",
  );

  const glow = scene.querySelector<SVGCircleElement>(
    "[data-affiliate-glow]",
  );

  const nodes = gsap.utils.toArray<SVGGElement>(
    scene.querySelectorAll("[data-affiliate-node]"),
  );

  const connections = gsap.utils.toArray<SVGPathElement>(
    scene.querySelectorAll("[data-affiliate-connection]"),
  );

  const principles = gsap.utils.toArray<HTMLElement>(
    scene.querySelectorAll("[data-affiliate-principle]"),
  );

  if (
    !eyebrow ||
    !title ||
    !description ||
    !stage ||
    !core ||
    !glow
  ) {
    return;
  }

  /*
   * Prepare connection lines.
   */
  connections.forEach((connection) => {
    const length = connection.getTotalLength();

    gsap.set(connection, {
      strokeDasharray: length,
      strokeDashoffset: length,
    });
  });

  /*
   * Initial network state.
   */
  gsap.set(nodes, {
    opacity: 0,
    scale: 0.8,
    transformOrigin: "50% 50%",
  });

  gsap.set(core, {
    opacity: 0,
    scale: 0.75,
    transformOrigin: "50% 50%",
  });

  gsap.set(glow, {
    opacity: 0,
    scale: 0.6,
    transformOrigin: "50% 50%",
  });

  /*
   * Main section entrance.
   */
  const entrance = gsap.timeline({
    scrollTrigger: {
      trigger: scene,
      start: "top 70%",
      once: true,
    },
  });

  entrance
    .from(eyebrow, {
      opacity: 0,
      y: 20,
      duration: 0.5,
      ease: "power3.out",
    })
    .from(
      title,
      {
        opacity: 0,
        y: 70,
        duration: 1,
        ease: "power3.out",
      },
      "-=0.25",
    )
    .from(
      description,
      {
        opacity: 0,
        y: 25,
        duration: 0.7,
        ease: "power3.out",
      },
      "-=0.45",
    );

  /*
   * Principles reveal progressively.
   */
  principles.forEach((principle) => {
    gsap.from(principle, {
      opacity: 0,
      x: -25,
      duration: 0.7,
      ease: "power3.out",
      scrollTrigger: {
        trigger: principle,
        start: "top 90%",
        once: true,
      },
    });
  });

  /*
   * Network choreography.
   */
  const network = gsap.timeline({
    scrollTrigger: {
      trigger: stage,
      start: "top 80%",
      end: "center 45%",
      scrub: 1,
    },
  });

  network
    .to(
      core,
      {
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: "none",
      },
      0,
    )
    .to(
      glow,
      {
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: "none",
      },
      0,
    )
    .to(
      connections,
      {
        strokeDashoffset: 0,
        duration: 1.4,
        stagger: 0.08,
        ease: "none",
      },
      0.7,
    )
    .to(
      nodes,
      {
        opacity: 1,
        scale: 1,
        duration: 1,
        stagger: 0.12,
        ease: "none",
      },
      1.15,
    );

  /*
   * Very subtle breathing motion after activation.
   */
  gsap.to(glow, {
    scale: 1.08,
    opacity: 0.65,
    duration: 2.8,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });

  /*
   * Fade effect: header content fades as it approaches fixed header.
   * Consistent timing across all sections.
   */
  if (eyebrow && title && description) {
    gsap.to([eyebrow, title, description], {
      opacity: 1,
      scrollTrigger: {
        trigger: scene,
        start: "top 50%",
        end: "top 80px",
        onUpdate: (self) => {
          const opacity = 1 - self.progress;
          gsap.set([eyebrow, title, description], { opacity });
        },
      },
    });
  }
}