"""Écrit les derniers chiffres dans index.html : visibles sans JavaScript (le script de la page les remplace ensuite)."""
import datetime as dt
import html
import json
import re
import urllib.request


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "static-figures"})
    return json.load(urllib.request.urlopen(req, timeout=60))


def fill(page, key, cells, cls):
    body = "".join(cls.format(label=html.escape(str(a)), value=html.escape(f"{b:,}" if isinstance(b, int) else str(b))) for a, b in cells)
    return re.sub(rf"(<!--kpi:{key}-->).*?(<!--/kpi:{key}-->)", lambda m: m.group(1) + body + m.group(2), page, flags=re.S)


def main():
    page = open("index.html", encoding="utf-8").read()
    old = page
    d = get("https://exploitwatch.net/swiss.json")
    k, rw = d.get("kpi") or {}, d.get("ransomware") or {}
    cells = [(a, b) for a, b in (("Incidents · 30 d", k.get("incidents30")), ("Official alerts · 30 d", k.get("official30")),
                                 ("Ransomware claims · 30 d", rw.get("count30") if rw.get("ok") else None)) if b is not None]
    if cells:
        cells.append(("Figures as of", dt.datetime.now(dt.timezone.utc).strftime("%d %b %Y")))
        page = fill(page, "ch", cells, '<div class="kpi"><div class="l">{label}</div><div class="v">{value}</div></div>')
    if page != old:
        open("index.html", "w", encoding="utf-8").write(page)


main()
