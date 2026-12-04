/** Site header/footer logo (replaces legacy Atelier placeholder). */
export const PRINTING_HUB_LOGO = {
  src: "/brands/printing-hub-logo.png",
  alt: "Printing Hub",
  width: 220,
  height: 52,
} as const;

const LEGACY_LOGO_MARKUP =
  /<span class="w-8 h-8 rounded-sm border border-primary bg-surface flex items-center justify-center text-primary-emphasis font-display text-title-md">A<\/span>\s*<span class="font-display text-headline-sm text-on-surface(?: tracking-tight)?">(?:ATELIER PRINT|PRINTING HUB)<\/span>/g;

function renderBrandLogoImg(): string {
  const { src, alt, width, height } = PRINTING_HUB_LOGO;
  return `<img src="${src}" alt="${alt}" width="${width}" height="${height}" class="brand-logo h-9 sm:h-11 lg:h-12 w-auto max-w-[min(100%,10rem)] sm:max-w-[13rem] object-contain object-left shrink-0" decoding="async" />`;
}

export function injectBrandLogo(html: string): string {
  return html.replace(LEGACY_LOGO_MARKUP, renderBrandLogoImg());
}