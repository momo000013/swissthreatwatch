"""Rebuild sitemap.xml from the pages really present. Usage: python3 tools/sitemap.py ROOT DOMAIN

A page is listed if it carries its own canonical link and is not marked noindex."""
import html
import pathlib
import re
import sys

FREQ = {"": ("hourly", "1.0"), "dashboard.html": ("hourly", "0.8"), "register.html": ("hourly", "0.8"),
        "cloud.html": ("hourly", "0.7"), "brief.html": ("hourly", "0.7"), "brief/": ("weekly", "0.6"), "retro/": ("monthly", "0.6"),
        "methodology.html": ("monthly", "0.4"), "privacy.html": ("monthly", "0.3")}


def pages(root: pathlib.Path, domain: str) -> list[str]:
    out = []
    for f in root.rglob("*.html"):
        rel = f.relative_to(root).as_posix()
        if rel.startswith("."):
            continue
        t = f.read_text(encoding="utf-8", errors="replace")
        path = re.sub(r"(^|/)index\.html$", r"\1", rel)
        m = re.search(r'<link rel="canonical" href="([^"]+)"', t)
        if re.search(r'<meta name="robots"[^>]*noindex', t) or not m or m[1] != f"https://{domain}/{path}":
            continue
        out.append(path)
    return sorted(out, key=lambda p: (-float(FREQ.get(p, ("", "0.5"))[1]), p))


def main() -> None:
    root, domain = pathlib.Path(sys.argv[1]), sys.argv[2]
    ps = pages(root, domain)
    if "" not in ps or len(ps) < 5:
        sys.exit(f"sitemap: only {len(ps)} page(s) found, previous file kept")
    rows = "".join("<url><loc>%s</loc><changefreq>%s</changefreq><priority>%s</priority></url>\n"
                   % (html.escape(f"https://{domain}/{p}"), *FREQ.get(p, ("monthly", "0.5"))) for p in ps)
    (root / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                                      + rows + "</urlset>\n", encoding="utf-8")
    print(f"sitemap: {len(ps)} pages")


if __name__ == "__main__":
    main()
