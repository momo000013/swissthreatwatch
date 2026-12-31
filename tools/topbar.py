"""Same menu on every page of a site: the menu of the site's home page (brand, menu with drop-downs, Search,
source status on the right), copied onto every secondary page with absolute links.
Usage: python tools/topbar.py <dir> <site host>   (newsletters and mail pages are left alone)"""
import datetime as dt
import html
import json
import pathlib
import re
import sys
import urllib.request

SITES = {
    "exploitwatch.net": ("ExploitWatch", "#58a6ff"),
    "aithreatwatch.net": ("AI Threat Watch", "#a78bfa"),
    "swissthreatwatch.ch": ("Swiss Threat Watch", "#2dd4bf"),
    "thethreatwatch.com": ("The Threat Watch", "#58a6ff"),
}
CSS = """html{padding-top:62px;scroll-padding-top:74px}
#tb{position:fixed;inset:0 0 auto 0;z-index:1000;height:62px;box-sizing:border-box;margin:0;display:flex;align-items:center;gap:14px;
padding:0 max(28px,calc((100% - 1320px)/2 + 28px));background:#0d1219;border-bottom:1px solid #232c38;font:14px/1.2 Inter,Segoe UI,Arial,sans-serif;text-align:left}
#tb a{color:#aab4bf;text-decoration:none}
#tb .brand{display:flex;align-items:center;gap:10px;color:#e6edf3;flex:none}#tb .brand svg{width:28px;height:28px;color:ACC;flex:none}
#tb .brand strong{display:block;font-size:15px;font-weight:700;color:#e6edf3}#tb .brand span{display:block;font-size:11px;color:#8d99a8}
#tb nav{display:flex;align-items:center;justify-content:center;gap:2px;flex:1 1 auto}
#tb nav>a,#tb .dd>button{display:inline-flex;align-items:center;height:34px;padding:0 9px;border-radius:8px;color:#aab4bf;background:none;border:0;font:13.5px Inter,Segoe UI,Arial,sans-serif;white-space:nowrap;cursor:pointer}
#tb nav>a:hover,#tb .dd>button:hover,#tb .dd:focus-within>button{color:#fff;background:#1a222d}
#tb .navbtn{border:1px solid #2a3340;margin-left:4px}#tb .navbtn.dash{border-color:ACC;color:ACC}
#tb .dd{position:relative}#tb .car{font-size:10px;opacity:.7;margin-left:4px}#tb .badge{display:none}
#tb .ddm{display:none;position:absolute;top:100%;left:0;min-width:210px;background:#121821;border:1px solid #232c38;border-radius:10px;padding:6px;box-shadow:0 12px 30px rgba(0,0,0,.45);z-index:1001}
#tb .dd:hover .ddm,#tb .dd:focus-within .ddm{display:grid}#tb .dd::after{content:"";position:absolute;left:0;right:0;top:100%;height:8px}
#tb .ddm a{display:block;padding:7px 10px;border-radius:7px;color:#cfd7df;white-space:nowrap}#tb .ddm a:hover{background:#1a222d;color:#fff}
#tb .sbtn{margin-left:auto;display:inline-flex;align-items:center;gap:8px;height:36px;padding:0 14px;border-radius:8px;border:1px solid ACC;background:color-mix(in srgb,ACC 22%,#121821);color:#fff;font:600 14px Inter,Segoe UI,Arial,sans-serif;white-space:nowrap;flex:none}
#tb .sbtn svg{width:16px;height:16px}
#tb .pulse{position:absolute;right:24px;top:50%;transform:translateY(-50%);display:flex;align-items:center;gap:8px;font:12px ui-monospace,Consolas,monospace;color:#3fb950;white-space:nowrap;flex:0 1 auto;min-width:0}#tb .pulse span{overflow:hidden;text-overflow:ellipsis}
#tb .pulse i{width:9px;height:9px;border-radius:50%;background:#3fb950;flex:none}
@media(max-width:1500px){#tb .brand span{display:none}}@media(max-width:1789px){#tb .pulse{position:static;transform:none;margin-left:10px;flex:none}#tb .pulse span{display:none}}@media(max-width:1350px){#tb nav{flex:0 1 auto;min-width:0;overflow-x:auto;scrollbar-width:none;justify-content:flex-start}}

@media(max-width:760px){#tb{padding:0 10px;gap:8px}#tb .brand strong{display:none}#tb .sbtn span{display:none}}
#tbs{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 22px}#tbs a{display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border:1px solid #2a3340;border-radius:10px;background:#121821;color:#e6edf3;font:600 14px Inter,Segoe UI,Arial,sans-serif;text-decoration:none}#tbs a:hover{border-color:ACC;color:ACC}#tbs a.on{border-color:ACC;color:#0a0d12;background:ACC}
@media print{#tb,#tbs{display:none}html{padding-top:0}}"""
SEARCH_SVG = ('<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/>'
              '<path d="m20 20-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>')
_HOME: dict = {}


def home(host: str, root: pathlib.Path) -> str:
    if host not in _HOME:
        page = ""
        own = root / "index.html"
        if own.exists() and host in (own.read_text(encoding="utf-8", errors="ignore")[:6000]):
            page = own.read_text(encoding="utf-8")
        if 'id="nav"' not in page and "<nav" not in page:
            repo = {"swissthreatwatch.ch": "swissthreatwatch", "aithreatwatch.net": "aithreatwatch", "thethreatwatch.com": "thethreatwatch",
                    "exploitwatch.net": "exploitwatch"}.get(host, "")
            for url in (f"https://{host}/", f"https://raw.githubusercontent.com/momo000013/{repo}/main/index.html"):
                try:
                    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (ThreatWatch topbar)"})
                    page = urllib.request.urlopen(req, timeout=20).read().decode("utf-8", "ignore")
                except Exception as e:  # noqa: BLE001
                    print(f"top bar: {url} unreachable ({e})")
                    page = ""
                if 'id="nav"' in page or "<nav" in page:
                    break
        _HOME[host] = page
    return _HOME[host]


def absol(frag: str, u: str) -> str:
    def fix(m):
        h = m.group(1)
        if h.startswith(("http:", "https:", "mailto:", "javascript:", "data:")):
            return m.group(0)
        return f'href="{u}{h.lstrip("./") if not h.startswith("#") else h}"'
    return re.sub(r'href="([^"]*)"', fix, frag)


def status(root: pathlib.Path, host: str, page: str) -> str:
    m = re.search(r'<div class="pulse[^"]*"[^>]*><i></i><span>(.*?)</span></div>', page, re.S)
    txt = (m.group(1).strip() if m else "")
    if txt and txt != "…" and "{" not in txt:
        return txt
    for f in (root / "data.json", root.parent / "data.json"):
        try:
            d = json.loads(f.read_text(encoding="utf-8"))
            st, gen = d.get("status") or {}, d.get("generated") or ""
            t = dt.datetime.fromisoformat(gen.replace("Z", "+00:00")).strftime("%H:%M UTC") if gen else ""
            return f"{st.get('sources_fresh', st.get('sources_ok'))}/{st.get('sources_total')} sources OK · {t}"
        except Exception:  # noqa: BLE001
            continue
    return ""


def bar(host: str, root: pathlib.Path) -> str:
    name, acc = SITES[host]
    u = f"https://{host}/"
    page = home(host, root)
    brand = re.search(r'<a class="brand"[^>]*>.*?</a>', page, re.S)
    brand = re.sub(r'href="[^"]*"', f'href="{u}"', brand.group(0), count=1) if brand else f'<a class="brand" href="{u}"><strong>{html.escape(name)}</strong></a>'
    brand = re.sub(r'\s(?:title|style|id)="[^"]*"', "", brand).replace('<a class="brand"', '<a class="brand"', 1)
    nav = re.search(r'<nav id="nav">(.*?)</nav>', page, re.S) or re.search(r'<nav[^>]*>(.*?)</nav>', page, re.S)
    nav = absol(re.sub(r"\s+", " ", nav.group(1)).replace(' id="alert-count"', ""), u) if nav else ""
    if not nav:   # home page unreachable: short menu so that a page never ends up without one
        nav = "".join(f'<a href="{u}{h}">{t}</a>' for t, h in (("Overview", "#overview"), ("Map", "#map"), ("Dashboard", "dashboard.html"),
                                                             ("Weekly brief", "brief.html"), ("Retrospectives", "retro/"), ("Register", "register.html")))
    search = f'<a class="sbtn" href="{u}#search">{SEARCH_SVG}<span>Search</span></a>' if 'id="sbtn"' in page else ""
    st = status(root, host, page)
    pulse = f'<div class="pulse"><i></i><span>{st}</span></div>' if st else ""
    return (f'<!--tb--><style>{CSS.replace("ACC", acc)}</style><div id="tb" role="navigation" aria-label="Main menu">'
            f'{brand}<nav>{nav}</nav>{search}{pulse}</div><!--/tb-->')


TABS = (("Weekly brief", "brief.html", "📰"), ("Past briefs", "brief/", "🗂"), ("Register", "register.html", "📒"), ("Retrospectives", "retro/", "📅"))


def tabs(host: str, rel: str) -> str:
    """Same section buttons on every archive page; the page you are on is highlighted."""
    if host == "thethreatwatch.com":
        return ""
    u = f"https://{host}/"
    cur = "brief/" if rel.startswith("brief/") else "retro/" if rel.startswith("retro/") else rel
    return '<nav id="tbs" aria-label="Sections">' + "".join(
        f'<a href="{u}{h}"{" class=\"on\" aria-current=\"page\"" if h == cur else ""}>{i} {t}</a>' for t, h, i in TABS) + "</nav>"


def add(page: str, host: str, root: pathlib.Path, rel: str = "") -> str:
    page = re.sub(r"<!--tb-->.*?<!--/tb-->", "", page, count=1, flags=re.S)
    page = re.sub(r'<style>html\{padding-top:54px.*?</style><div id="tb".*?</div></div>', "", page, count=1, flags=re.S)   # older bar
    m = re.search(r"<body[^>]*>", page)
    if not m or 'class="top"' in page or re.search(r'http-equiv="?refresh', page, re.I):
        return page
    head, rest = page[:m.end()], page[m.end():]
    cut = rest.find("</h1>")
    top, rest = (rest[:cut], rest[cut:]) if 0 <= cut < 6000 else (rest[:600], rest[600:])
    top = re.sub(r'<a (?:class="[^"]*" )?href="(?:(?:\.\./|\./)+|/|https://' + re.escape(host) + r'/)"(?: class="[^"]*")?>(?:←\s*)?(?:Dashboard|The Threat Watch|AI Threat Watch|Swiss Threat Watch|ExploitWatch)</a>(?:\s*·\s*)?', "", top)
    top = re.sub(r'<div class="bar"><a href="index\.html">[^<]*</a><a href="#" onclick="print\(\);return false">Print / PDF</a></div>', "", top)
    top = re.sub(r'<a (?:class="(?:back|b)" )?href="(?:\.\./)?(?:brief/|retro/|brief\.html)">(?:Weekly briefs|This week|📅 Monthly retrospectives)</a>', "", top)
    top = re.sub(r'<nav id="tbs".*?</nav>', "", top, flags=re.S)
    # old section buttons (Past briefs, Register, retrospectives, This week): replaced by the same tabs everywhere
    top = re.sub(r'<a class="(?:back|b)" href="(?:\.\./|\./)*(?:brief/|retro/|brief\.html|register\.html)">[^<]*</a>', "", top)
    top = re.sub(r'<p class="nav">\s*</p>', "", top)
    tb = tabs(host, rel) if re.search(r"(^|/)(brief|retro|register)", rel) or rel in ("brief.html", "register.html") else ""
    if tb:
        m2 = re.search(r'<div class="bnav">|<p class="nav">|<header|<p class="kick">|<h1', top)
        top = (top[:m2.start()] + tb + top[m2.start():]) if m2 else tb + top
    return head + bar(host, root) + top + rest


if __name__ == "__main__":
    root, host, n = pathlib.Path(sys.argv[1]), sys.argv[2], 0
    for f in root.rglob("*.html"):
        rel = f.relative_to(root)
        if f.name.startswith(("newsletter", "x-connect", "google")) or ".git" in f.parts or rel.parts[0] == "child-online-safety":
            continue
        site = "swissthreatwatch.ch" if host == "exploitwatch.net" and rel.parts[0] == "ch" else host
        old = f.read_text(encoding="utf-8")
        sub = rel.relative_to("ch") if site != host else rel
        new = add(old, site, root if site == host else root / "ch", sub.as_posix())
        if rel.parent.name == "brief":   # archived briefs keep the links of brief.html, one folder higher
            new = re.sub(r'href="(retro/|brief/|register\.html)"', r'href="../\1"', new)
        if new != old:
            f.write_text(new, encoding="utf-8")
            n += 1
    print(f"top bar: {n} pages")
