import {
  allHomepageFaqItems,
  HOMEPAGE_FAQ_VISIBLE_COUNT,
  type FaqItem,
} from "./faq";

const INJECT_MARKER = "<!-- @inject-home-faq -->";
const FAQ_PAGE_INJECT_MARKER = "<!-- @inject-faq-page -->";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderFaqDetails(
  item: FaqItem,
  options: { open?: boolean; extra?: boolean },
): string {
  const openAttr = options.open ? " open" : "";
  const extraClass = options.extra ? " home-faq-item--extra" : "";
  const extraAttr = options.extra ? ' data-faq-extra="true"' : "";
  return `<details${openAttr}${extraAttr} class="group${extraClass} overflow-hidden px-gutter-lg py-gutter-md bg-surface-container border border-outline-variant rounded-lg">
              <summary class="flex items-center justify-between gap-gutter-md cursor-pointer list-none select-none focus-visible:outline-none">
                <span data-design-text-token="title-md" class="font-title text-title-md text-on-surface">${escapeHtml(item.question)}</span>
                <span class="material-symbols-outlined text-[20px] text-primary-emphasis group-open:rotate-180 transition-transform duration-state-change" aria-hidden="true">expand_more</span>
              </summary>
              <div class="pt-gutter-sm">
                <p data-design-text-token="body-md" class="font-body text-body-md text-on-surface-variant text-pretty">${escapeHtml(item.answer)}</p>
              </div>
            </details>`;
}

export function renderHomeFaqAccordionHtml(): string {
  const items = allHomepageFaqItems();
  const preview = items
    .slice(0, HOMEPAGE_FAQ_VISIBLE_COUNT)
    .map((item, index) =>
      renderFaqDetails(item, { open: index === 0, extra: false }),
    )
    .join("\n\n            ");

  const extra = items
    .slice(HOMEPAGE_FAQ_VISIBLE_COUNT)
    .map((item) => renderFaqDetails(item, { open: false, extra: true }))
    .join("\n\n              ");

  return `${preview}

            <div id="home-faq-extra-panel" data-faq-extra-panel data-faq-collapsed="true" class="home-faq-extra-panel" aria-hidden="true">
              <div class="home-faq-extra-panel__inner flex flex-col gap-gutter-md">
              ${extra}
              </div>
            </div>

            <div class="text-center pt-gutter-sm">
              <button type="button" id="home-faq-toggle" class="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full border border-outline bg-surface text-on-surface font-label text-label-lg hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change cursor-pointer" aria-expanded="false" aria-controls="home-faq-extra-panel">
                <span data-faq-toggle-label>See more FAQs</span>
              </button>
            </div>`;
}

export function injectHomeFaqSection(html: string): string {
  if (!html.includes(INJECT_MARKER)) return html;
  return html.replace(INJECT_MARKER, renderHomeFaqAccordionHtml());
}

export function renderFaqPageAccordionHtml(): string {
  return allHomepageFaqItems()
    .map((item, index) =>
      renderFaqDetails(item, { open: index === 0, extra: false }),
    )
    .join("\n\n            ");
}

export function injectFaqPageSection(html: string): string {
  if (!html.includes(FAQ_PAGE_INJECT_MARKER)) return html;
  return html.replace(FAQ_PAGE_INJECT_MARKER, renderFaqPageAccordionHtml());
}