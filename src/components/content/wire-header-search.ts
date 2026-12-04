import { searchCatalog } from "@/lib/content/catalog-search";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderResultsList(results: ReturnType<typeof searchCatalog>): string {
  return results
    .map((item) => {
      const badge =
        item.kind === "product" ? "Product" : "Collection";
      return `<li role="option">
        <a href="${escapeHtml(item.href)}" class="flex items-start gap-gutter-sm px-gutter-md py-gutter-sm hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset transition-colors">
          <span class="material-symbols-outlined text-[20px] text-primary-emphasis shrink-0 mt-0.5" aria-hidden="true">${
            item.kind === "product" ? "inventory_2" : "folder"
          }</span>
          <span class="min-w-0 flex-1">
            <span class="block font-label text-label-md text-on-surface truncate">${escapeHtml(item.title)}</span>
            <span class="block font-body text-body-sm text-on-surface-variant truncate">${escapeHtml(item.subtitle)}</span>
          </span>
          <span class="shrink-0 font-label text-label-sm text-on-surface-variant uppercase tracking-wide">${badge}</span>
        </a>
      </li>`;
    })
    .join("");
}

export function wireHeaderSearch(root: ParentNode): () => void {
  const searchBar = root.querySelector<HTMLElement>("#header-search-bar");
  if (!searchBar) return () => {};

  const form = searchBar.querySelector("form");
  const input = searchBar.querySelector<HTMLInputElement>(
    'input[type="search"]',
  );
  if (!form || !input) return () => {};

  let resultsEl = searchBar.querySelector<HTMLElement>("#header-search-results");
  if (!resultsEl) {
    resultsEl = document.createElement("div");
    resultsEl.id = "header-search-results";
    resultsEl.className = "hidden max-w-3xl mx-auto w-full mt-gutter-sm";
    resultsEl.setAttribute("role", "listbox");
    resultsEl.setAttribute("aria-label", "Search suggestions");
    form.insertAdjacentElement("afterend", resultsEl);
  }

  const updateResults = (rawQuery: string) => {
    const query = rawQuery.trim();
    if (!query) {
      resultsEl!.classList.add("hidden");
      resultsEl!.innerHTML = "";
      return;
    }

    const results = searchCatalog(query);
    resultsEl!.classList.remove("hidden");

    if (results.length === 0) {
      resultsEl!.innerHTML = `<p class="rounded-md border border-outline bg-surface-container px-gutter-md py-gutter-sm font-body text-body-sm text-on-surface-variant">No results for “${escapeHtml(query)}”. Try <span class="text-on-surface">pen</span>, <span class="text-on-surface">wedding cards</span>, or <span class="text-on-surface">packaging</span>.</p>`;
      return;
    }

    resultsEl!.innerHTML = `<ul class="rounded-md border border-outline bg-surface-container shadow-sm overflow-hidden divide-y divide-outline-variant">${renderResultsList(results)}</ul>`;
  };

  let debounceId: ReturnType<typeof setTimeout> | undefined;

  const onInput = () => {
    if (debounceId) clearTimeout(debounceId);
    debounceId = setTimeout(() => updateResults(input.value), 100);
  };

  const onSubmit = (event: Event) => {
    event.preventDefault();
    const query = input.value.trim();
    if (!query) return;

    const results = searchCatalog(query);
    if (results.length === 1) {
      window.location.assign(results[0]!.href);
      return;
    }
    updateResults(query);
    input.focus();
  };

  form.addEventListener("submit", onSubmit);
  input.addEventListener("input", onInput);
  input.addEventListener("search", onInput);

  return () => {
    if (debounceId) clearTimeout(debounceId);
    form.removeEventListener("submit", onSubmit);
    input.removeEventListener("input", onInput);
    input.removeEventListener("search", onInput);
  };
}