import { PRINTING_HUB_CLIENT_LOGOS } from "./client-logos";

const INJECT_MARKER = "<!-- @inject-brand-marquee -->";

function renderLogoGroup(options: { ariaHidden?: boolean }): string {
  const aria = options.ariaHidden ? ' aria-hidden="true"' : "";
  const figures = PRINTING_HUB_CLIENT_LOGOS.map(
    ({ src, alt }) =>
      `<figure class="brand-marquee__logo"><img src="${src}" alt="${alt}" width="220" height="80" loading="eager" decoding="async" class="brand-marquee__img"></figure>`,
  ).join("\n  ");

  return `<div class="brand-marquee__group"${aria}>\n  ${figures}\n</div>`;
}

export function injectBrandMarquee(html: string): string {
  if (!html.includes(INJECT_MARKER)) {
    return html;
  }

  const trackHtml = `${renderLogoGroup({})}\n${renderLogoGroup({ ariaHidden: true })}`;
  return html.replace(INJECT_MARKER, trackHtml);
}