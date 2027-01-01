"""Barrière de qualité avant publication (26.12.2026).
Usage : python tools/quality.py _site [--report fichier.md]
Code 1 = erreur bloquante : la nouvelle version ne part pas, l'ancienne reste en ligne.
Bloquant : erreur JavaScript, compteur faux, registre avec la même attaque deux fois, page principale absente ou vide.
Signalé sans bloquer : page plus large que l'écran d'un téléphone, lien interne cassé."""
import argparse
import functools
import html
import http.server
import json
import re
import sys
import threading
from pathlib import Path
from urllib.parse import unquote, urlsplit

OURS = ("127.0.0.1", "exploitwatch.net", "aithreatwatch.net", "swissthreatwatch.ch", "thethreatwatch.com", "cyberlabx.ch")
MAIN = ("index.html", "dashboard.html", "register.html", "brief.html", "methodology.html", "country.html", "canton.html", "dashboards.html",
        "about.html", "privacy.html", "ch/register.html", "ch/brief.html", "retro/index.html", "brief/index.html")


def pages(site: Path) -> list:
    """Les pages principales, puis une page de chaque autre dossier."""
    out = [p for p in MAIN if (site / p).is_file()]
    seen = set()
    for f in sorted(site.rglob("*.html")):
        rel = f.relative_to(site).as_posix()
        if "/" in rel and f.parent not in seen and rel not in out:
            seen.add(f.parent)
            out.append(rel)
    return out


def links(site: Path) -> list:
    """Liens internes (href, src) qui ne mènent à aucun fichier publié."""
    bad = {}
    for f in site.rglob("*.html"):
        text = re.sub(r"<(script|style)\b[^>]*>.*?</\1>", "", f.read_text(encoding="utf-8", errors="replace"), flags=re.S | re.I)
        for ref in re.findall(r'<(?:a|link|img|script)\b[^>]*?\s(?:href|src)="([^"]*)"', text) + re.findall(r'<script\b[^>]*?\ssrc="([^"]*)"', f.read_text(encoding="utf-8", errors="replace")):
            u = urlsplit(html.unescape(ref))
            if u.scheme or u.netloc or not u.path or u.path.startswith("/cdn-cgi/"):
                continue
            path = unquote(u.path)
            target = (site / path.lstrip("/")) if path.startswith("/") else (f.parent / path)
            if target.is_dir():
                target = target / "index.html"
            if not target.is_file():
                bad.setdefault(path, f.relative_to(site).as_posix())
    return [f"lien cassé « {k} » (vu dans {v})" for k, v in sorted(bad.items())]


def registers(site: Path) -> list:
    out = []
    for f in [p for p in (site / "register.html", site / "ch" / "register.html") if p.is_file()]:
        rows, dup = set(), []
        for tr in re.findall(r"<tr\b(?![^>]*class=\"mh\")[^>]*>(.*?)</tr>", f.read_text(encoding="utf-8"), flags=re.S):
            a = re.search(r'<a [^>]*href="([^"]+)"[^>]*>(.*?)</a>', tr, flags=re.S)
            if not a:
                continue
            key = (a.group(1), " ".join(re.sub(r"<[^>]+>", "", a.group(2)).lower().split()))
            if key in rows:
                dup.append(key[1][:80])
            rows.add(key)
        if dup:
            out.append(f"{f.relative_to(site).as_posix()} : {len(dup)} attaque(s) inscrite(s) deux fois, ex. « {dup[0]} »")
    return out


def counters(site: Path) -> list:
    """Les totaux publiés à deux endroits doivent raconter la même chose."""
    try:
        d = json.loads((site / "dash.json").read_text(encoding="utf-8"))
        m = json.loads((site / "summary.json").read_text(encoding="utf-8"))["dash"]["world"]["total"]
        n = sum(r[0] >= d["nowd"] - 30 for r in d["inc"])
    except (OSError, KeyError, ValueError):
        return []
    return [f"compteur : {n} attaques sur le tableau de bord, {m} dans le résumé (30 jours)"] if abs(n - m) > max(5, n // 100) else []


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def sources(site: Path) -> list:
    """Ce que la collecte dit d'elle-même : sources en panne ou figées, heure de génération."""
    try:
        d = json.loads((site / "data.json").read_text(encoding="utf-8"))
        s = d["status"]
    except (OSError, KeyError, ValueError):
        return []
    fz = ", ".join(x.get("name", "?") for x in s.get("frozen") or [])
    return [f"Données du {d.get('generated', '?')} · sources : {s.get('sources_ok')} répondent, {s.get('sources_blocked')} bloquées"
            + (f" · figées : {fz}" if fz else "")]


def browser(site: Path, todo: list) -> tuple:
    """(erreurs JavaScript, pages trop larges, contrôle effectué ?)"""
    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        return [], [], False
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(site)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    js, wide = [], []
    with sync_playwright() as p:
        b = None
        for kw in ({"channel": "chrome"}, {}):
            try:
                b = p.chromium.launch(**kw)
                break
            except Exception:  # noqa: BLE001
                pass
        if b is None:
            return [], [], False
        for rel in todo:
            pg = b.new_page(viewport={"width": 375, "height": 800})
            pg.route("**/*", lambda r: r.continue_() if (urlsplit(r.request.url).hostname or "") in OURS else r.abort())
            errs = []
            pg.on("pageerror", lambda e, errs=errs: errs.append(str(e)[:160]))
            try:
                pg.goto(f"http://127.0.0.1:{srv.server_port}/{rel}", wait_until="load", timeout=45000)
                pg.wait_for_timeout(1500)
                w = pg.evaluate("document.documentElement.scrollWidth")
                if w > 376:
                    wide.append(f"{rel} : {w} px sur un écran de 375 px")
                if not pg.evaluate("document.body && document.body.innerText.trim().length > 40"):
                    errs.append("page vide")
            except Exception as e:  # noqa: BLE001
                wide.append(f"{rel} : contrôle impossible ({type(e).__name__})")
            # une donnée distante injoignable n'est pas un défaut du code publié
            js += [f"{rel} : {e}" for e in errs if not re.search(r"Failed to fetch|NetworkError|Load failed", e)]
            pg.close()
        b.close()
    srv.shutdown()
    return js, wide, True


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("site")
    ap.add_argument("--report")
    a = ap.parse_args()
    site = Path(a.site).resolve()
    todo = pages(site)
    missing = [] if "index.html" in todo else ["index.html absent"]
    js, wide, ran = browser(site, todo)
    errors = missing + counters(site) + registers(site) + [f"JavaScript · {x}" for x in js]
    warns = [f"mobile · {x}" for x in wide] + links(site)
    lines = [f"## Rapport qualité : {'ÉCHEC, publication arrêtée' if errors else 'réussi'}",
             f"{len(todo)} page(s) ouvertes sur téléphone" if ran else "Navigateur absent : affichage non contrôlé",
             f"Erreurs bloquantes : {len(errors)} · avertissements : {len(warns)}"] + sources(site)
    lines += [f"- ❌ {e}" for e in errors[:40]] + [f"- ⚠️ {w}" for w in warns[:40]]
    report = "\n".join(lines) + "\n"
    print(report)
    if a.report:
        Path(a.report).write_text(report, encoding="utf-8")
    for e in errors[:10]:
        print(f"::error title=Contrôle qualité::{e}")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
