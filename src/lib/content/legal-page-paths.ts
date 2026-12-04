/** Routes with no WhatsApp quote CTAs or floating WhatsApp button. */
export const LEGAL_PAGE_PATHS = [
  "/privacy-policy",
  "/terms",
  "/terms-and-conditions",
  "/terms-conditions",
  "/faq",
] as const;

export function isLegalPagePath(pathname: string | null | undefined): boolean {
  if (!pathname) {
    return true;
  }
  const normalized = pathname.replace(/\/$/, "") || "/";
  return (LEGAL_PAGE_PATHS as readonly string[]).includes(normalized);
}