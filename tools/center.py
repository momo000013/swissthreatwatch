"""Link center.css (page tops centred like thethreatwatch.com) on every inner page. Usage: python3 tools/center.py ROOT
Left alone: home page and dashboards (already centred), widgets, newsletters, redirects, and ch/ (pages of swissthreatwatch.ch)."""
import hashlib
import pathlib
import re
import sys

SKIP = {"index.html", "dashboard.html", "dashboards.html", "country.html", "widget.html", "404.html"}
OLD = re.compile(r'<link rel="stylesheet" href="/center\.css[^"]*">')


def main(root: pathlib.Path) -> int:
    v, n = hashlib.sha256((root / "center.css").read_bytes()).hexdigest()[:10], 0
    link = f'<link rel="stylesheet" href="/center.css?v={v}">'
    for f in root.rglob("*.html"):
        rel = f.relative_to(root)
        if rel.as_posix() in SKIP or rel.parts[0] in ("ch", ".git") or f.name.startswith(("newsletter", "x-connect", "google")):
            continue
        old = f.read_bytes().decode("utf-8")
        if "</head>" not in old or re.search(r'http-equiv="?refresh', old, re.I):
            continue
        new = OLD.sub("", old).replace("</head>", link + "</head>", 1)
        if new != old:
            f.write_bytes(new.encode("utf-8"))
            n += 1
    return n


if __name__ == "__main__":
    print(f"centred page tops: {main(pathlib.Path(sys.argv[1]))} pages")
