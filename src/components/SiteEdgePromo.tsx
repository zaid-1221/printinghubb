import { PRINTING_HUB_CONTACT } from "@/lib/content/contact";

export default function SiteEdgePromo() {
  return (
    <aside
      className="site-edge-promo hidden lg:flex items-center justify-end"
      role="region"
      aria-label="Site highlights"
      aria-live="polite"
    >
      <div className="site-edge-promo__panel bg-espresso border-l-2 border-primary">
        <div className="site-edge-promo__rotator">
          <p className="site-edge-promo__item font-label text-label-sm text-on-espresso tracking-wide">
            Premium Custom Printing
          </p>
          <p className="site-edge-promo__item font-label text-label-sm text-on-espresso tracking-wide">
            Bulk Orders Available
          </p>
          <p className="site-edge-promo__item font-label text-label-sm tracking-wide">
            <a
              href={PRINTING_HUB_CONTACT.whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold hover:text-on-espresso transition-colors duration-state-change"
            >
              Get a Free Quote
            </a>
          </p>
        </div>
      </div>
    </aside>
  );
}