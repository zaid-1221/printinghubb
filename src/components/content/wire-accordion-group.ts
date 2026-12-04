const ACCORDION_MS = 320;

function accordionDurationMs(): number {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return reduce ? 1 : ACCORDION_MS;
}

/** FAQ / accordion-group: smooth close (open stays CSS grid; close needs `open` until height animates). */
export function wireAccordionGroup(root: ParentNode): () => void {
  const groups = root.querySelectorAll<HTMLElement>(
    '[data-component-id="accordion-group"]',
  );
  const cleanups: Array<() => void> = [];

  for (const group of groups) {
    for (const details of group.querySelectorAll<HTMLDetailsElement>("details")) {
      const summary = details.querySelector("summary");
      const panel = details.querySelector<HTMLElement>(":scope > :not(summary)");
      if (!summary || !panel) continue;

      const onSummaryClick = (event: MouseEvent) => {
        if (!details.open) return;

        event.preventDefault();

        if (accordionDurationMs() <= 1) {
          details.open = false;
          return;
        }

        if (details.classList.contains("accordion-closing")) return;

        details.classList.add("accordion-closing");

        let finished = false;
        const finish = () => {
          if (finished) return;
          finished = true;
          panel.removeEventListener("transitionend", onTransitionEnd);
          details.classList.remove("accordion-closing");
          details.open = false;
        };

        const onTransitionEnd = (transitionEvent: TransitionEvent) => {
          if (transitionEvent.target !== panel) return;
          if (transitionEvent.propertyName !== "grid-template-rows") return;
          finish();
        };

        panel.addEventListener("transitionend", onTransitionEnd);
        window.setTimeout(finish, accordionDurationMs() + 80);
      };

      summary.addEventListener("click", onSummaryClick);
      cleanups.push(() => summary.removeEventListener("click", onSummaryClick));
    }
  }

  return () => {
    for (const fn of cleanups) fn();
  };
}