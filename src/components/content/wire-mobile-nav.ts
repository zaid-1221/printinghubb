const DRAWER_MS = 480;
const SUBMENU_MS = 420;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

function submenuDurationMs(): number {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return reduce ? 1 : SUBMENU_MS;
}

function durationMs(ms: number): number {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return reduce ? Math.min(ms, 220) : ms;
}

function transitionMs(ms: number): string {
  return `${durationMs(ms)}ms ${EASE}`;
}

function animateSubmenuHeight(
  el: HTMLElement,
  fromPx: number,
  toPx: number,
  ms: number,
  onDone?: () => void,
): void {
  el.style.overflow = "hidden";
  el.style.transition = `height ${transitionMs(ms)}`;
  el.style.height = `${fromPx}px`;
  void el.offsetHeight;
  el.style.height = `${toPx}px`;

  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    el.removeEventListener("transitionend", onTransitionEnd);
    onDone?.();
  };

  const onTransitionEnd = (event: TransitionEvent) => {
    if (event.target !== el) return;
    if (event.propertyName !== "height") return;
    finish();
  };

  el.addEventListener("transitionend", onTransitionEnd);
  window.setTimeout(finish, durationMs(ms) + 80);
}

function clearSubmenuInlineHeight(el: HTMLElement): void {
  el.style.height = "";
  el.style.transition = "";
  el.style.overflow = "";
}

/** Measure submenu height without visible flash (brief off-screen layout). */
function measureSubmenuClip(
  details: HTMLDetailsElement,
  clip: HTMLElement,
): number {
  const wasOpen = details.open;
  details.open = true;
  clip.style.cssText =
    "position:absolute;left:0;right:0;visibility:hidden;height:auto;overflow:visible;pointer-events:none";
  const height = clip.scrollHeight;
  clip.style.cssText = "";
  if (!wasOpen) {
    details.open = false;
  }
  return height;
}

export function wireMobileNavAnimations(root: ParentNode): () => void {
  const mobileBtn = root.querySelector<HTMLButtonElement>("#mobile-menu-btn");
  const mobileDrawer = root.querySelector<HTMLElement>("#mobile-nav-drawer");
  const clip = root.querySelector<HTMLElement>("#mobile-nav-drawer .mobile-nav-drawer-clip");
  const nav = clip?.querySelector<HTMLElement>("nav[aria-label='Mobile navigation']");
  const mobileNav = root.querySelector<HTMLElement>("nav[aria-label='Mobile navigation']");

  const cleanups: Array<() => void> = [];

  /** Remaining viewport below sticky header — full-screen drawer, no bottom gap. */
  const drawerFullHeightPx = () => {
    const top = mobileDrawer?.getBoundingClientRect().top ?? 0;
    return Math.max(0, Math.round(window.innerHeight - top));
  };

  const applyDrawerHeight = (px: number) => {
    if (!clip) return;
    clip.style.height = `${px}px`;
    clip.style.maxHeight = `${px}px`;
  };

  const clearDrawerHeight = () => {
    if (!clip) return;
    clip.style.height = "";
    clip.style.maxHeight = "";
    clip.style.transition = "";
    clip.style.overflow = "";
  };

  const animateDrawerHeight = (
    fromPx: number,
    toPx: number,
    ms: number,
    onDone?: () => void,
  ) => {
    if (!clip) return;
    clip.style.overflow = "hidden";
    clip.style.transition = `height ${transitionMs(ms)}, max-height ${transitionMs(ms)}`;
    applyDrawerHeight(fromPx);
    void clip.offsetHeight;
    applyDrawerHeight(toPx);

    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      clip.removeEventListener("transitionend", finish);
      onDone?.();
    };
    clip.addEventListener("transitionend", finish);
    window.setTimeout(finish, durationMs(ms) + 80);
  };

  const setDrawerOpen = (open: boolean) => {
    if (!mobileDrawer || !clip || !nav || !mobileBtn) return;

    if (!open) {
      if (!mobileDrawer.classList.contains("is-open")) return;

      const current =
        clip.getBoundingClientRect().height || drawerFullHeightPx();
      nav.style.transition = `opacity ${transitionMs(320)}, transform ${transitionMs(DRAWER_MS)}`;
      nav.style.opacity = "0";
      nav.style.transform = "translateY(-8px)";

      animateDrawerHeight(current, 0, DRAWER_MS, () => {
        mobileDrawer.classList.remove("is-open");
        mobileBtn.setAttribute("aria-expanded", "false");
        clearDrawerHeight();
        nav.style.transition = "";
        nav.style.opacity = "";
        nav.style.transform = "";
      });
      return;
    }

    if (mobileDrawer.classList.contains("is-open")) return;

    mobileDrawer.classList.add("is-open");
    mobileBtn.setAttribute("aria-expanded", "true");

    const full = drawerFullHeightPx();
    nav.style.transition = `opacity ${transitionMs(400)}, transform ${transitionMs(DRAWER_MS)}`;
    nav.style.opacity = "0";
    nav.style.transform = "translateY(-8px)";

    requestAnimationFrame(() => {
      animateDrawerHeight(0, full, DRAWER_MS, () => {
        applyDrawerHeight(full);
      });
      nav.style.opacity = "1";
      nav.style.transform = "translateY(0)";
    });
  };

  if (mobileBtn && mobileDrawer && clip && nav) {
    const onMenuClick = () => {
      const opening = !mobileDrawer.classList.contains("is-open");
      setDrawerOpen(opening);
    };
    mobileBtn.addEventListener("click", onMenuClick);
    cleanups.push(() => mobileBtn.removeEventListener("click", onMenuClick));

    const onResize = () => {
      if (!mobileDrawer.classList.contains("is-open")) return;
      applyDrawerHeight(drawerFullHeightPx());
    };
    window.addEventListener("resize", onResize);
    cleanups.push(() => window.removeEventListener("resize", onResize));
  }

  if (mobileNav) {
    mobileNav.classList.add("mobile-nav-js");
    cleanups.push(() => mobileNav.classList.remove("mobile-nav-js"));

    for (const details of mobileNav.querySelectorAll<HTMLDetailsElement>(
      ".mobile-nav-details",
    )) {
      const summary = details.querySelector("summary");
      const submenuClip = details.querySelector<HTMLElement>(
        ".mobile-nav-submenu-clip",
      );
      if (!summary || !submenuClip) continue;

      const onSummaryClick = (event: MouseEvent) => {
        event.preventDefault();
        event.stopPropagation();

        if (details.classList.contains("mobile-nav-submenu-busy")) return;

        const opening = !details.open;
        const ms = submenuDurationMs();

        if (opening) {
          if (ms <= 1) {
            details.open = true;
            submenuClip.classList.add("mobile-nav-submenu-settled");
            return;
          }

          const target = measureSubmenuClip(details, submenuClip);
          if (target <= 0) {
            details.open = true;
            submenuClip.classList.add("mobile-nav-submenu-settled");
            return;
          }

          details.classList.add("mobile-nav-submenu-busy");
          details.open = true;
          submenuClip.classList.remove("mobile-nav-submenu-settled");
          submenuClip.style.height = "0px";
          submenuClip.style.overflow = "hidden";

          requestAnimationFrame(() => {
            animateSubmenuHeight(submenuClip, 0, target, SUBMENU_MS, () => {
              clearSubmenuInlineHeight(submenuClip);
              submenuClip.classList.add("mobile-nav-submenu-settled");
              details.classList.remove("mobile-nav-submenu-busy");
            });
          });
          return;
        }

        if (ms <= 1) {
          details.open = false;
          submenuClip.classList.remove("mobile-nav-submenu-settled");
          return;
        }

        details.classList.add("mobile-nav-submenu-busy");
        submenuClip.classList.remove("mobile-nav-submenu-settled");

        const start = submenuClip.getBoundingClientRect().height;
        animateSubmenuHeight(submenuClip, start, 0, SUBMENU_MS, () => {
          details.open = false;
          clearSubmenuInlineHeight(submenuClip);
          details.classList.remove("mobile-nav-submenu-busy");
        });
      };

      summary.addEventListener("click", onSummaryClick, true);
      cleanups.push(() =>
        summary.removeEventListener("click", onSummaryClick, true),
      );
    }
  }

  return () => {
    for (const fn of cleanups) fn();
  };
}