/**
 * Header state and active-section highlighting.
 * Anchor scrolling itself is native (CSS scroll-behavior + scroll-padding-top).
 */
export function init(): void {
  const header = document.querySelector<HTMLElement>("[data-site-header]");

  if (header) {
    const update = () =>
      header.setAttribute("data-scrolled", String(window.scrollY > 8));

    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  const links = Array.from(
    document.querySelectorAll<HTMLAnchorElement>("[data-nav-link]"),
  );

  const sections = links
    .map((link) => {
      const id = link.getAttribute("href")?.slice(1);
      return id ? document.getElementById(id) : null;
    })
    .filter((section): section is HTMLElement => section !== null);

  if (!sections.length || !("IntersectionObserver" in window)) return;

  const setActive = (id: string | null) => {
    links.forEach((link) => {
      const active = id !== null && link.getAttribute("href") === `#${id}`;
      link.setAttribute("aria-current", String(active));
    });
  };

  // A section counts as "current" while it crosses the upper-middle of the viewport.
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(entry.target.id);
      }
    },
    { rootMargin: "-40% 0px -55% 0px" },
  );

  sections.forEach((section) => observer.observe(section));

  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY < 200) setActive(null);
    },
    { passive: true },
  );
}
