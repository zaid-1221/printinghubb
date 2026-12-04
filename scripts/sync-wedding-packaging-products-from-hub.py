#!/usr/bin/env python3
"""Regenerate wedding & packaging product TS from Printing Hub catalog."""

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

FILTER_ROTATION = ["classic", "premium", "signature"]

WEDDING_SLUGS = {
    "nikahnama": "nikahnama",
    "favor-bags": "favor-bags",
    "wax-seals-and-stamps": "wax-seals-and-stamps",
    "acrylic-wedding-cards": "acrylic-wedding-cards",
    "budget-friendly-cards": "budget-wedding-cards",
    "premium-wedding-cards": "premium-wedding-cards",
    "menu-cards": "menu-cards",
    "bid-boxes": "bid-boxes",
    "acrylic-boxes": "acrylic",
    "e-cards": "e-cards",
    "luxury-envelopes": "luxury-envelopes",
    "polaroid": "polaroid",
}

PACKAGING_SLUGS = {
    "corrugated-box": "corrugated-boxes",
    "magnet-box": "magnet-boxes",
    "shopping-bags": "shopping-bags",
    "labels": "labels",
    "flyers": "flyers",
    "stickers": "stickers",
}


def slug_for_row(categories: str, known: set[str]) -> str | None:
    for part in (p.strip() for p in categories.split("|")):
        if part in known:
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


def write_products_file(
    out_path: Path,
    export_name: str,
    slug_to_dir: dict[str, str],
    by_slug: dict[str, list[tuple[str, str, str, str]]],
) -> None:
    lines = [
        f"/** Auto-synced from printinghub — run scripts/sync-wedding-packaging-products-from-hub.py */",
        "",
        "export type HubCatalogProduct = {",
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
        f"export const {export_name} = {{",
    ]

    for slug, catalog_dir in slug_to_dir.items():
        items = by_slug.get(slug, [])
        lines.append(f'  "{slug}": [')
        for index, (title, handle, image, description) in enumerate(items):
            cat = FILTER_ROTATION[index % len(FILTER_ROTATION)]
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

    lines.append("} as const satisfies Record<string, readonly HubCatalogProduct[]>;")
    lines.append("")
    out_path.write_text("\n".join(lines), encoding="utf-8")
    print(f"Wrote {out_path}")


def main() -> None:
    img_map: dict[str, str] = {}
    if IMG_MAP_PATH.exists():
        img_map = json.loads(IMG_MAP_PATH.read_text())

    shop_products: dict[str, dict] = {}
    if PRODUCTS_JSON.exists():
        data = json.loads(PRODUCTS_JSON.read_text())
        for product in data.get("products", []):
            shop_products[product["handle"]] = product

    wedding_known = set(WEDDING_SLUGS.keys())
    packaging_known = set(PACKAGING_SLUGS.keys())
    by_wedding: dict[str, list] = {s: [] for s in WEDDING_SLUGS}
    by_packaging: dict[str, list] = {s: [] for s in PACKAGING_SLUGS}

    with CSV_PATH.open(newline="", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            wedding_slug = slug_for_row(row["Categories"], wedding_known)
            packaging_slug = slug_for_row(row["Categories"], packaging_known)
            slug = wedding_slug or packaging_slug
            if not slug:
                continue
            catalog_dir = (
                WEDDING_SLUGS[slug] if wedding_slug else PACKAGING_SLUGS[slug]
            )
            handle = row["Handle"]
            title = row["Product Title"]
            image = image_from_product_html(handle, img_map)
            if not image:
                bucket = by_wedding if wedding_slug else by_packaging
                index = len(bucket[slug]) + 1
                image = f"/catalog/{catalog_dir}/{index:02d}.jpg"
            shop = shop_products.get(handle, {})
            description = strip_html(shop.get("body_html", ""))
            if not description:
                description = (
                    f"Custom {title} — premium print quality with file review "
                    "before production. WhatsApp for pricing across Pakistan."
                )
            target = by_wedding if wedding_slug else by_packaging
            target[slug].append((title, handle, image, description))

    write_products_file(
        ROOT / "src/lib/content/wedding-products-hub.ts",
        "HUB_WEDDING_PRODUCTS",
        WEDDING_SLUGS,
        by_wedding,
    )
    write_products_file(
        ROOT / "src/lib/content/packaging-products-hub.ts",
        "HUB_PACKAGING_PRODUCTS",
        PACKAGING_SLUGS,
        by_packaging,
    )


if __name__ == "__main__":
    main()