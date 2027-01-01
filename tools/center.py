"""Link center.css (titles, intros, filters and buttons centred) on every page, and add "Report an error" and "Changelog"
at the foot of the pages that do not have them. Usage: python3 tools/center.py ROOT
Left alone: widgets, newsletters, redirects, and ch/ (pages of swissthreatwatch.ch)."""
import hashlib
import pathlib
import re
import sys
import urllib.parse

SKIP = {"widget.html", "404.html"}
OLD = re.compile(r'<link rel="stylesheet" href="/center\.css[^"]*">')

FOOT = re.compile(r"<!--pf-->.*?<!--/pf-->", re.S)
SITES = {"thethreatwatch.com": "The Threat Watch", "exploitwatch.net": "ExploitWatch",
         "aithreatwatch.net": "AI Threat Watch", "swissthreatwatch.ch": "Swiss Threat Watch"}


def report(root: pathlib.Path) -> str:
    """The two links, for the site whose home page is in root ('' when it is not one of the four)."""
    home = root / "index.html"
    m = re.search(r'<link rel="canonical" href="https://([^/"]+)/', home.read_text(encoding="utf-8")) if home.exists() else None
    if not m or m[1] not in SITES:
        return ""
    subject = urllib.parse.quote(f"{SITES[m[1]]} \u2014 error report")
    return f'<a href="mailto:contact@{m[1]}?subject={subject}">Report an error</a> · <a href="/changelog.html">Changelog</a>'


def foot(page: str, links: str) -> str:
    page = FOOT.sub("", page)
    if not links or "error%20report" in page and "changelog.html" in page:
        return page
    at = page.rfind("</footer>")
    if at > 0:
        return f'{page[:at]}<!--pf--><p class="pfoot">{links}</p><!--/pf-->{page[at:]}'
    at = page.rfind("</body>")
    return page if at < 0 else f'{page[:at]}<!--pf--><footer class="pfoot">{links}</footer><!--/pf-->{page[at:]}'


def main(root: pathlib.Path) -> int:
    v, n = hashlib.sha256((root / "center.css").read_bytes()).hexdigest()[:10], 0
    links = report(root)
    link = f'<link rel="stylesheet" href="/center.css?v={v}">'
    for f in root.rglob("*.html"):
        rel = f.relative_to(root)
        if rel.as_posix() in SKIP or rel.parts[0] in ("ch", ".git") or f.name.startswith(("newsletter", "x-connect", "google")):
            continue
        old = f.read_bytes().decode("utf-8")
        if "</head>" not in old or re.search(r'http-equiv="?refresh', old, re.I):
            continue
        new = OLD.sub("", old).replace("</head>", link + "</head>", 1)
        new = foot(new, links)
        if new != old:
            f.write_bytes(new.encode("utf-8"))
            n += 1
    return n


if __name__ == "__main__":
    print(f"centred page tops: {main(pathlib.Path(sys.argv[1]))} pages")
