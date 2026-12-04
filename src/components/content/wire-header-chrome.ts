import { wireHeaderSearch } from "@/components/content/wire-header-search";
import { wireMobileNavAnimations } from "@/components/content/wire-mobile-nav";

/** Sticky header search bar + mobile nav drawer (static HTML shell). */
export function wireHeaderChrome(root: ParentNode): () => void {
  const searchBtn = root.querySelector<HTMLButtonElement>("#search-toggle-btn");
  const searchBar = root.querySelector<HTMLElement>("#header-search-bar");
  const cleanups: Array<() => void> = [];

  if (searchBtn && searchBar) {
    const onSearchClick = () => {
      const opening = searchBar.classList.contains("hidden");
      searchBar.classList.toggle("hidden");
      if (opening) {
        const input = searchBar.querySelector<HTMLInputElement>(
          'input[type="search"]',
        );
        requestAnimationFrame(() => input?.focus());
      }
    };
    searchBtn.addEventListener("click", onSearchClick);
    cleanups.push(() => searchBtn.removeEventListener("click", onSearchClick));
  }

  cleanups.push(wireHeaderSearch(root));

  const cleanupMobileNav = wireMobileNavAnimations(root);
  cleanups.push(cleanupMobileNav);

  return () => {
    for (const fn of cleanups) fn();
  };
}