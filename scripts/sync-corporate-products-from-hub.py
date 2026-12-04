#!/usr/bin/env python3
"""Regenerate src/lib/content/corporate-products-hub.ts from Printing Hub catalog."""

from __future__ import annotations

import csv
import html as htmlmod
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HUB = ROOT.parent / "printinghub"

CSV_PATH = HUB / "src/data/product-catalog-list.csv"
IMG_MAP_PATH = HUB / "src/data/catalog-image-map.json"
PRODUCTS_JSON = HUB / "reference/shopify/collections/business-corporate.products.json"
OUT_PATH = ROOT / "src/lib/content/corporate-products-hub.ts"

CATALOG_DIRS = {
    "pen": "pens",
    "calendar": "calendars",
    "notebook": "notebooks",
    "booklet": "booklets",
    "wallet": "wallets-and-card-holders",
    "business-cards": "business-cards",
    "usb": "usb-drives",
    "keychain": "keychains",
    "cap": "caps",
    "bottle": "bottles",
    "envelope": "envelopes",
    "paper-bag": "paper-bags",
}

FILTER_IDS = {
    "pen": ["metal", "ballpoint", "executive"],
    "calendar": ["desk", "wall", "gift"],
    "notebook": ["wire", "soft", "exec"],
    "booklet": ["saddle", "perfect", "pocket"],
    "wallet": ["pvc", "paper", "gift"],
    "business-cards": ["standard", "foil", "texture"],
    "usb": ["classic", "card", "gift"],
    "keychain": ["metal", "leather", "acrylic"],
    "cap": ["structured", "dad", "trucker"],
    "bottle": ["steel", "sport", "glass"],
    "envelope": ["commercial", "invite", "padded"],
    "paper-bag": ["kraft", "laminate", "luxury"],
}


def slug_for_cats(cats: str) -> str | None:
    parts = [c.strip() for c in cats.split("|")]
    for part in parts:
        if part in CATALOG_DIRS:
            return part
    return None


def strip_html(raw: str) -> str:
    text = re.sub(r"<[^>]+>", " ", raw or "")
    text = htmlmod.unescape(re.sub(r"\s+", " ", text)).strip()
    if len(text) > 260:
        text = text[:257] + "…"
    return text


def image_from_product_html(handle: str, img_map: dict[str, str]) -> str | None:
    html_path = HUB / f"reference/shopify/products/{handle}-main.html"
    if not html_path.exists():
        return None
    text = html_path.read_text(errors="ignore")
    match = re.search(r'src="(/catalog/[^"]+)"', text)
    if match:
        return match.group(1)
    match = re.search(r"cdn/shop/files/([^\"?]+)", text)
    if match:
        filename = match.group(1)
        return img_map.get(filename) or img_map.get(filename.lower())
    return None


def ts_string(value: str) -> str:
    return json.dumps(value, ensure_ascii=False)


def main() -> None:
    img_map: dict[str, str] = {}
    if IMG_MAP_PATH.exists():
        img_map = json.loads(IMG_MAP_PATH.read_text())

    shop_products: dict[str, dict] = {}
    if PRODUCTS_JSON.exists():
        data = json.loads(PRODUCTS_JSON.read_text())
        for product in data.get("products", []):
            shop_products[product["handle"]] = product

    by_slug: dict[str, list[tuple[str, str, str, str]]] = {
        slug: [] for slug in CATALOG_DIRS
    }

    with CSV_PATH.open(newline="", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            slug = slug_for_cats(row["Categories"])
            if slug is None and "business-corporate" in row["Categories"]:
                if "pen" in row["Handle"].lower():
                    slug = "pen"
            if not slug:
                continue

            handle = row["Handle"]
            title = row["Product Title"]
            image = image_from_product_html(handle, img_map)
            if not image:
                index = len(by_slug[slug]) + 1
                image = f"/catalog/{CATALOG_DIRS[slug]}/{index:02d}.jpg"

            shop = shop_products.get(handle, {})
            description = strip_html(shop.get("body_html", ""))
            if not description:
                description = (
                    f"Custom {title} with your logo — pad print, screen print, "
                    "engraving, and delivery across Pakistan."
                )

            by_slug[slug].append((title, handle, image, description))

    lines = [
        "/** Auto-synced from printinghub — run scripts/sync-corporate-products-from-hub.py */",
        "",
        "export type HubCorporateProduct = {",
        "  cat: string;",
        "  price: string;",
        "  title: string;",
        "  priceLabel: string;",
        "  description: string;",
        "  image: string;",
        "  alt: string;",
        "  handle: string;",
        "};",
        "",
        "export const HUB_CORPORATE_PRODUCTS = {",
    ]

    for slug in CATALOG_DIRS:
        filters = FILTER_IDS.get(slug, ["all"])
        lines.append(f'  "{slug}": [')
        for index, (title, handle, image, description) in enumerate(by_slug[slug]):
            cat = filters[index % len(filters)]
            lines.append("    {")
            lines.append(f"      cat: {ts_string(cat)},")
            lines.append('      price: "0",')
            lines.append(f"      title: {ts_string(title)},")
            lines.append('      priceLabel: "WhatsApp for pricing",')
            lines.append(f"      description: {ts_string(description)},")
            lines.append(f"      image: {ts_string(image)},")
            lines.append(f"      alt: {ts_string(title)},")
            lines.append(f"      handle: {ts_string(handle)},")
            lines.append("    },")
        lines.append("  ],")

    lines.append("} as const satisfies Record<string, readonly HubCorporateProduct[]>;")
    lines.append("")

    OUT_PATH.write_text("\n".join(lines), encoding="utf-8")
    print(f"Wrote {OUT_PATH} ({len(CATALOG_DIRS)} collections)")


if __name__ == "__main__":
    main()