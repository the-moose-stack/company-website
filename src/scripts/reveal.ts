/**
 * Lightweight scroll reveals. No scroll hijacking, no scrubbing:
 * elements simply ease in once as they enter the viewport.
 */
export function init(): void {
  const items = document.querySelectorAll<HTMLElement>("[data-reveal]");

  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
  );

  items.forEach((item) => observer.observe(item));
}
