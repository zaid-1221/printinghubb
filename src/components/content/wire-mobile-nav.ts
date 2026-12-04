const DRAWER_MS = 480;
const SUBMENU_MS = 420;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

function durationMs(ms: number): number {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return reduce ? Math.min(ms, 220) : ms;
}

function transitionMs(ms: number): string {
  return `${durationMs(ms)}ms ${EASE}`;
}

function animateHeight(
  el: HTMLElement,
  fromPx: number,
  toPx: number,
  ms: number,
  onDone?: () => void,
): void {
  el.style.overflow = "hidden";
  el.style.transition = `max-height ${transitionMs(ms)}`;
  el.style.maxHeight = `${fromPx}px`;
  void el.offsetHeight;
  el.style.maxHeight = `${toPx}px`;

  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    el.removeEventListener("transitionend", finish);
    onDone?.();
  };

  el.addEventListener("transitionend", finish);
  window.setTimeout(finish, durationMs(ms) + 80);
}

export function wireMobileNavAnimations(root: ParentNode): () => void {
  const mobileBtn = root.querySelector<HTMLButtonElement>("#mobile-menu-btn");
  const mobileDrawer = root.querySelector<HTMLElement>("#mobile-nav-drawer");
  const clip = root.querySelector<HTMLElement>("#mobile-nav-drawer .mobile-nav-drawer-clip");
  const nav = clip?.querySelector<HTMLElement>("nav[aria-label='Mobile navigation']");
  const mobileNav = root.querySelector<HTMLElement>("nav[aria-label='Mobile navigation']");

  const cleanups: Array<() => void> = [];

  const drawerContentCapPx = () =>
    Math.min(nav?.scrollHeight ?? 0, Math.round(window.innerHeight * 0.7));

  const syncDrawerClipHeight = (ms: number) => {
    if (!mobileDrawer?.classList.contains("is-open") || !clip || !nav) return;

    const target = drawerContentCapPx();
    const from = clip.getBoundingClientRect().height;
    if (Math.abs(from - target) < 2) return;

    animateHeight(clip, from, target, ms, () => {
      clip.style.maxHeight = `${target}px`;
    });
  };

  const setDrawerOpen = (open: boolean) => {
    if (!mobileDrawer || !clip || !nav || !mobileBtn) return;

    if (!open) {
      if (!mobileDrawer.classList.contains("is-open")) return;

      const current = clip.scrollHeight || clip.getBoundingClientRect().height;
      nav.style.transition = `opacity ${transitionMs(320)}, transform ${transitionMs(DRAWER_MS)}`;
      nav.style.opacity = "0";
      nav.style.transform = "translateY(-8px)";

      animateHeight(clip, current, 0, DRAWER_MS, () => {
        mobileDrawer.classList.remove("is-open");
        mobileBtn.setAttribute("aria-expanded", "false");
        clip.style.maxHeight = "";
        clip.style.transition = "";
        clip.style.overflow = "";
        nav.style.transition = "";
        nav.style.opacity = "";
        nav.style.transform = "";
      });
      return;
    }

    if (mobileDrawer.classList.contains("is-open")) return;

    mobileDrawer.classList.add("is-open");
    mobileBtn.setAttribute("aria-expanded", "true");

    const cap = drawerContentCapPx();
    nav.style.transition = `opacity ${transitionMs(400)}, transform ${transitionMs(DRAWER_MS)}`;
    nav.style.opacity = "0";
    nav.style.transform = "translateY(-8px)";

    requestAnimationFrame(() => {
      animateHeight(clip, 0, cap, DRAWER_MS, () => {
        clip.style.maxHeight = `${cap}px`;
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
  }

  if (mobileNav) {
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

        const willOpen = !details.open;

        if (willOpen) {
          details.open = true;
          const target = submenuClip.scrollHeight;
          syncDrawerClipHeight(SUBMENU_MS);
          animateHeight(submenuClip, 0, target, SUBMENU_MS, () => {
            submenuClip.style.maxHeight = "";
            submenuClip.style.transition = "";
            submenuClip.style.overflow = "";
            syncDrawerClipHeight(0);
          });
        } else {
          const start = submenuClip.scrollHeight;
          animateHeight(submenuClip, start, 0, SUBMENU_MS, () => {
            details.open = false;
            submenuClip.style.maxHeight = "";
            submenuClip.style.transition = "";
            submenuClip.style.overflow = "";
            syncDrawerClipHeight(SUBMENU_MS);
          });
        }
      };

      summary.addEventListener("click", onSummaryClick);
      cleanups.push(() =>
        summary.removeEventListener("click", onSummaryClick),
      );
    }
  }

  return () => {
    for (const fn of cleanups) fn();
  };
}