import { PRINTING_HUB_CONTACT as C } from "./contact";

export type FaqItem = {
  question: string;
  answer: string;
};

const WORKING_HOURS = "24/7 · Seven days a week";
const LAHORE_ADDRESS = C.address;

/** Four items shown on the live Printing Hub homepage (Shopify collapsible tabs). */
export const HOMEPAGE_FAQ_PREVIEW: FaqItem[] = [
  {
    question: "What is your delivery time for orders?",
    answer:
      "With over 8 years of experience at our flagship facility in Lahore, we make sure that we make the quickest deliveries all across Pakistan. Most of our products are delivered within 1 to 2 days.",
  },
  {
    question: "How do I pay online for my order?",
    answer:
      "We accept payments from all trusted online payment vendors in Pakistan like Easy Paisa shop, Easy Paisa Mobile Account and Jazzcash mobile account. You can also pay via Debit or Credit card.",
  },
  {
    question: "Can I track my order?",
    answer:
      "Yes. After creating your account on our website, you will be able to see your fulfilled and current orders. You will be able to see the progress and processing stage of your current orders with timely updates.",
  },
  {
    question: "Do you offer international shipping?",
    answer:
      "Yes, we provide worldwide shipping and deliver our products to customers across the globe.",
  },
];

/** Full FAQ list used on the Printing Hub /faq page. */
export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How long does delivery take?",
    answer:
      "Lahore orders usually ship in 3–7 working days after approval. Nationwide delivery across Pakistan typically takes 5–12 working days depending on product and courier. Rush jobs may be available — ask on WhatsApp.",
  },
  {
    question:
      "What is GSM, and which paper should I choose — 300 GSM, 350 GSM, matte or gloss?",
    answer:
      "GSM is paper weight per square metre — higher GSM feels thicker and more premium. Use 300 GSM for everyday cards and invites; 350 GSM for luxury wedding or business cards. Matte suits elegant, readable designs; gloss adds shine and colour pop for marketing pieces.",
  },
  {
    question: "CMYK vs RGB — which file format should I send?",
    answer:
      "Send print-ready PDF or high-resolution PNG/JPEG in CMYK when possible. RGB screens look brighter than ink; we convert files carefully, but CMYK artwork gives the most accurate colour on press.",
  },
  {
    question: "What is bleed margin?",
    answer:
      "Bleed is extra artwork (usually 3 mm) beyond the trim edge so backgrounds and images print edge-to-edge without white gaps after cutting.",
  },
  {
    question: "Do you check my file before printing?",
    answer:
      "Yes. Our pre-press team reviews resolution, bleed, safe zones, and spelling. We contact you if anything needs fixing — at no extra charge for a standard check.",
  },
  {
    question: "Will I see a proof before print?",
    answer:
      "Yes. You receive a digital PDF proof (and a physical sample on request for large or wedding orders). Printing starts only after your written approval.",
  },
  {
    question: "Which file formats do you accept?",
    answer:
      "PDF (preferred), AI, EPS, PSD, and high-resolution JPG or PNG. Share fonts or outline text in Illustrator files.",
  },
  {
    question:
      "Do you deliver outside Lahore / across Pakistan / worldwide?",
    answer:
      "We deliver across Pakistan including Karachi, Islamabad, Rawalpindi, and major cities. International shipping can be arranged for selected products — message us for a quote.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "JazzCash, Easypaisa, bank transfer, and debit/credit cards. Cash on Delivery (COD) is available on eligible Lahore orders above minimum value — confirm with our team when you order.",
  },
  {
    question:
      "Can I order wedding cards / custom boxes / stickers in small quantities?",
    answer:
      "Yes. Wedding cards and stickers often start from low MOQs (from 25–50 pcs). Custom boxes usually need higher MOQs for die-cutting; small trial runs may be possible — WhatsApp us your quantity.",
  },
  {
    question: "Do you offer free design assistance?",
    answer:
      "Basic layout tweaks and print-ready setup help is included. Full custom design is available at friendly rates or free with larger wedding and corporate packages.",
  },
  {
    question: "How do I track my order?",
    answer:
      "After dispatch we share courier tracking by SMS or WhatsApp. For studio pickup in Lahore we notify you when your order is ready.",
  },
  {
    question: "What is your Lahore address and timing?",
    answer: `${LAHORE_ADDRESS}. Studio hours: ${WORKING_HOURS}. Call or WhatsApp ${C.phoneDisplay} before visiting.`,
  },
  {
    question: "Do you print in Urdu and English?",
    answer:
      "Yes. We print Urdu, English, and bilingual designs with correct RTL layout and Nastaliq-friendly fonts.",
  },
  {
    question: "Can I get a quote on WhatsApp?",
    answer: `Yes. Tap the WhatsApp button on our site or message ${C.phoneDisplay} with product, quantity, and size — we reply with pricing and lead time.`,
  },
];

const HOME_PREVIEW_SKIP = [
  /how long does delivery/i,
  /payment method/i,
  /track my order/i,
  /deliver outside lahore|worldwide/i,
];

/** Extra homepage FAQs (same filter as Printing Hub theme wiring). */
export function faqItemsBeyondHomePreview(): FaqItem[] {
  return FAQ_ITEMS.filter(
    (item) => !HOME_PREVIEW_SKIP.some((re) => re.test(item.question)),
  );
}

export function allHomepageFaqItems(): FaqItem[] {
  return [...HOMEPAGE_FAQ_PREVIEW, ...faqItemsBeyondHomePreview()];
}

export const HOMEPAGE_FAQ_VISIBLE_COUNT = HOMEPAGE_FAQ_PREVIEW.length;