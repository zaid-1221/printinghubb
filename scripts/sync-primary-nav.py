#!/usr/bin/env python3
"""Inject Printing Hub primary nav partials into static page HTML."""

from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PARTIALS = ROOT / "src/content/partials"
PAGES_DIR = ROOT / "src/content/pages"

DESKTOP_START = "        <!-- Desktop Navigation -->"
DESKTOP_END = "        <!-- Header Actions -->"
MOBILE_START = "      <!-- Mobile Navigation Drawer -->"
MOBILE_END = "    </header>"

ACTIVE = "text-on-surface border-b-2 border-primary pb-1"
INACTIVE = "text-on-surface-variant hover:text-on-surface"
PAGE_CONFIG = {
    "homepage.html": {
        "quote_cta_href": "#quote-cta",
        "active": set(),
    },
    "categories.html": {
        "quote_cta_href": "../contact-us/ContactUs.html#contact-form-section",
        "active": {"business"},
    },
    "wedding-cards.html": {
        "quote_cta_href": "../contact-us/ContactUs.html#contact-form-section",
        "active": {"wedding"},
    },
    "product-detail.html": {
        "quote_cta_href": "../contact-us/ContactUs.html#contact-form-section",
        "active": {"business"},
    },
    "contact.html": {
        "quote_cta_href": "#contact-form-section",
        "active": {"contact"},
    },
}


def replace_block(content: str, start: str, end: str, replacement: str) -> str:
    i = content.find(start)
    if i == -1:
        raise ValueError(f"Missing start marker: {start!r}")
    j = content.find(end, i)
    if j == -1:
        raise ValueError(f"Missing end marker: {end!r}")
    return content[:i] + replacement + content[j:]


def build_desktop(cfg: dict) -> str:
    active = cfg["active"]
    text = (PARTIALS / "primary-nav-desktop.html").read_text()
    text = text.replace(
        "__ACTIVE_BUSINESS_CORPORATE__",
        ACTIVE if "business" in active else INACTIVE,
    )
    text = text.replace(
        "__ACTIVE_WEDDING__",
        ACTIVE if "wedding" in active else INACTIVE,
    )
    text = text.replace(
        "__ACTIVE_PACKAGING__",
        ACTIVE if "packaging" in active else INACTIVE,
    )
    text = text.replace(
        "__ACTIVE_ABOUT__",
        ACTIVE if "about" in active else INACTIVE,
    )
    return DESKTOP_START + "\n" + text + "\n\n"


def build_mobile(cfg: dict) -> str:
    text = (PARTIALS / "primary-nav-mobile.html").read_text()
    text = text.replace("__QUOTE_CTA_HREF__", cfg["quote_cta_href"])
    return MOBILE_START + "\n" + text + "\n"


STYLE_MARKER = "    details > summary::-webkit-details-marker { display: none; }"
NAV_STYLE_BEGIN = "    /* Primary nav: slide/fade dropdown"


def sync_nav_dropdown_styles(content: str) -> str:
    nav_styles = (PARTIALS / "embedded-nav-dropdown.css").read_text().rstrip()
    if STYLE_MARKER not in content:
        raise ValueError(f"Missing style marker: {STYLE_MARKER!r}")
    if NAV_STYLE_BEGIN in content:
        start = content.index(NAV_STYLE_BEGIN)
        end = content.find("\n  </style>", start)
        if end == -1:
            raise ValueError("Missing </style> after nav dropdown styles")
        return content[:start] + nav_styles + content[end:]
    return content.replace(STYLE_MARKER, STYLE_MARKER + "\n" + nav_styles, 1)


def main() -> None:
    for filename, cfg in PAGE_CONFIG.items():
        path = PAGES_DIR / filename
        content = path.read_text()
        content = sync_nav_dropdown_styles(content)
        content = replace_block(
            content, DESKTOP_START, DESKTOP_END, build_desktop(cfg)
        )
        content = replace_block(content, MOBILE_START, MOBILE_END, build_mobile(cfg))
        path.write_text(content)
        print(f"Updated {filename}")


if __name__ == "__main__":
    main()