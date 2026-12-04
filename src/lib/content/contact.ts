/** Printing Hub — public contact details (single source of truth). */
export const PRINTING_HUB_CONTACT = {
  phoneDisplay: "+92 300 1011107",
  phoneTel: "+923001011107",
  email: "Printinghub.pk@gmail.com",
  whatsAppUrl: "https://wa.me/923001011107",
  address:
    "786 Plaza, 1st Floor, Machli Mandi, Urdu Bazar, Lahore, Pakistan",
  mapsSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=786+Plaza+Machli+Mandi+Urdu+Bazar+Lahore+Pakistan",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=786+Plaza+1st+Floor+Machli+Mandi+Urdu+Bazar+Lahore+Pakistan&output=embed",
  businessHours: {
    weekdays: "Monday – Friday: 10:00 AM – 7:00 PM",
    saturday: "Saturday: 10:00 AM – 5:00 PM",
    sunday: "Sunday: Closed",
  },
  social: {
    facebook: "https://www.facebook.com/Printinghub.pk",
    instagram: "https://www.instagram.com/printinghub.pk/",
    tiktok: "https://www.tiktok.com/@printinghub.pk",
  },
} as const;

/** Opens WhatsApp with an optional product name for card-level Quote CTAs. */
export function whatsAppQuoteUrl(productName?: string): string {
  const text = productName?.trim()
    ? `Hi Printing Hub, I'd like a quote for: ${productName.trim()}`
    : "Hi Printing Hub, I'd like a quote for a product on your website.";
  return `${PRINTING_HUB_CONTACT.whatsAppUrl}?text=${encodeURIComponent(text)}`;
}