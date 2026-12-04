const REVEAL_SELECTOR = [
  "main section h1",
  "main section h2",
  "main section h3",
  "main section h4",
  "main section p.text-pretty",
  'main section p[data-design-text-token^="body"]',
].join(", ");

function isRevealCandidate(element: HTMLElement): boolean {
  if (element.classList.contains("process-reveal")) return false;
  if (element.closest("[data-process-section]")) return false;
  if (element.closest("nav, footer, header")) return false;
  if (element.closest(".brand-marquee, .brand-showcase__track")) return false;
  if (element.closest("[aria-hidden='true']")) return false;
  return true;
}

/** Scroll-triggered fade-up for headings and body copy across static HTML pages. */
export function wireScrollReveal(root: ParentNode): () => void {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const elements = Array.from(root.querySelectorAll<HTMLElement>(REVEAL_SELECTOR)).filter(
    isRevealCandidate,
  );

  if (elements.length === 0) {
    return () => {};
  }

  const sectionOrder = new WeakMap<HTMLElement, number>();

  elements.forEach((element) => {
    element.classList.add("scroll-reveal");
    const section = element.closest("section");
    if (section instanceof HTMLElement) {
      const rank = sectionOrder.get(section) ?? 0;
      sectionOrder.set(section, rank + 1);
      element.style.setProperty(
        "--scroll-reveal-delay",
        `${Math.min(rank, 4) * 70}ms`,
      );
    }
  });

  if (reducedMotion || !("IntersectionObserver" in window)) {
    elements.forEach((element) => {
      element.classList.add("scroll-reveal--visible");
    });
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const target = entry.target as HTMLElement;
        target.classList.add("scroll-reveal--visible");
        observer.unobserve(target);
      }
    },
    { threshold: 0.14, rootMargin: "0px 0px -6% 0px" },
  );

  for (const element of elements) {
    observer.observe(element);
  }

  return () => {
    observer.disconnect();
  };
}