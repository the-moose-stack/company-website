import { gsap } from "@/scripts/motion/gsap";

const SECTION_LINK_SELECTOR = 'a[href^="#"]';

function prefersReducedMotion(): boolean {
  return window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
}

function getHeaderOffset(): number {
  const header = document.querySelector<HTMLElement>(
    "[data-site-header]",
  );

  if (!header) return 0;

  return header.getBoundingClientRect().height;
}

function getTarget(hash: string): HTMLElement | null {
  if (!hash || hash === "#") return null;

  try {
    return document.querySelector<HTMLElement>(hash);
  } catch {
    return null;
  }
}

function updateActiveLink(hash: string): void {
  const links = document.querySelectorAll<HTMLAnchorElement>(
    SECTION_LINK_SELECTOR,
  );

  links.forEach((link) => {
    const href = link.getAttribute("href");
    const isActive = href === hash;

    if (isActive) {
      link.setAttribute("aria-current", "page");
      link.classList.add("text-brand-300");
    } else {
      link.removeAttribute("aria-current");
      link.classList.remove("text-brand-300");
    }
  });
}

function scrollToSection(
  target: HTMLElement,
  hash: string,
): void {
  const offset = getHeaderOffset() + 24;

  /*
   * Update the URL without allowing the browser
   * to perform its normal instant anchor jump.
   */
  window.history.pushState(
    null,
    "",
    hash,
  );

  /*
   * Update active navigation state.
   */
  updateActiveLink(hash);

  /*
   * Accessibility:
   * respect the user's reduced-motion preference.
   */
  if (prefersReducedMotion()) {
    const targetY =
      target.getBoundingClientRect().top +
      window.scrollY -
      offset;

    window.scrollTo({
      top: targetY,
      behavior: "auto",
    });

    return;
  }

  /*
   * global.css currently enables native smooth scrolling.
   *
   * Temporarily disable it while GSAP owns the scroll,
   * otherwise the browser and GSAP can fight each other.
   */
  const html = document.documentElement;
  const previousScrollBehavior =
    html.style.scrollBehavior;

  html.style.scrollBehavior = "auto";

  gsap.to(window, {
    duration: 1.35,

    scrollTo: {
      y: target,
      offsetY: offset,
      autoKill: true,
    },

    ease: "power3.inOut",
    overwrite: "auto",

    onComplete: () => {
      html.style.scrollBehavior =
        previousScrollBehavior;
    },

    onInterrupt: () => {
      html.style.scrollBehavior =
        previousScrollBehavior;
    },
  });
}

export function init(): void {
  const links = document.querySelectorAll<HTMLAnchorElement>(
    SECTION_LINK_SELECTOR,
  );

  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");

      if (!href) return;

      const target = getTarget(href);

      /*
       * Let ordinary links behave normally.
       */
      if (!target) return;

      event.preventDefault();

      scrollToSection(
        target,
        href,
      );
    });
  });

  /*
   * Initialize active link state based on current hash.
   */
  if (window.location.hash) {
    updateActiveLink(window.location.hash);
  }
}