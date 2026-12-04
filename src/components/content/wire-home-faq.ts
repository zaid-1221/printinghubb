/** Homepage “See more FAQs” — expand/collapse with eased height + staggered items. */
export function wireHomeFaqToggle(root: ParentNode): () => void {
  const faqToggle = root.querySelector<HTMLButtonElement>("#home-faq-toggle");
  const faqExtra = root.querySelector<HTMLElement>("#home-faq-extra-panel");
  if (!faqToggle || !faqExtra) return () => {};

  const faqLabel = faqToggle.querySelector<HTMLElement>("[data-faq-toggle-label]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const setExpandedUi = (expanded: boolean) => {
    faqExtra.setAttribute("data-faq-collapsed", expanded ? "false" : "true");
    faqExtra.setAttribute("aria-hidden", String(!expanded));
    faqToggle.setAttribute("aria-expanded", String(expanded));
    if (faqLabel) {
      faqLabel.textContent = expanded ? "See less" : "See more FAQs";
    }
  };

  const expandPanel = () => {
    setExpandedUi(true);
    if (reducedMotion) {
      faqExtra.classList.add("home-faq-extra-panel--open");
      return;
    }
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        faqExtra.classList.add("home-faq-extra-panel--open");
      });
    });
  };

  const collapsePanel = () => {
    if (reducedMotion || !faqExtra.classList.contains("home-faq-extra-panel--open")) {
      faqExtra.classList.remove("home-faq-extra-panel--open");
      setExpandedUi(false);
      return;
    }

    faqExtra.classList.remove("home-faq-extra-panel--open");

    const onEnd = (event: TransitionEvent) => {
      if (event.target !== faqExtra || event.propertyName !== "grid-template-rows") {
        return;
      }
      faqExtra.removeEventListener("transitionend", onEnd);
      setExpandedUi(false);
    };
    faqExtra.addEventListener("transitionend", onEnd);
  };

  const onClick = () => {
    if (faqExtra.classList.contains("home-faq-extra-panel--open")) {
      collapsePanel();
    } else {
      expandPanel();
    }
  };

  faqToggle.addEventListener("click", onClick);
  return () => faqToggle.removeEventListener("click", onClick);
}