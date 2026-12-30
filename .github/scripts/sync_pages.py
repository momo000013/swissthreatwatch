"""Copie les pages suisses fabriquées par ExploitWatch : tout le lot, ou rien.
Les fichiers sont d'abord téléchargés à part et contrôlés ; une page absente ou vide arrête tout et l'ancienne version reste en ligne.
Usage : python3 .github/scripts/sync_pages.py <adresse> <dossier du site>"""
import re
import sys
import time
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ALLOWED = re.compile(r"(?:(?:brief|retro)/)?[A-Za-z0-9][A-Za-z0-9._-]*\.(?:html|xml)")   # seulement des pages et des flux
NEVER = {"index.html", "dashboard.html"}   # pages propres à ce site
MUST = {"brief.html", "register.html", "retro/index.html"}


def get(url: str, tries: int = 5) -> bytes:
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "swiss-sync"}), timeout=60) as r:
                return r.read()
        except Exception:  # noqa: BLE001
            if i == tries - 1:
                raise
            time.sleep(5)
    return b""


def names(manifest: str) -> list:
    out = [x.strip() for x in manifest.splitlines() if x.strip()]
    bad = [x for x in out if not ALLOWED.fullmatch(x) or x in NEVER]
    if bad:
        raise SystemExit(f"refused path in the manifest: {bad[:5]}")
    if MUST - set(out):
        raise SystemExit(f"incomplete manifest, missing: {sorted(MUST - set(out))}")
    return list(dict.fromkeys(out))


def whole(name: str, raw: bytes) -> bool:
    if name == "newsletter.html":   # corps d'une lettre, sans balise de page
        return len(raw) > 200
    tail = raw.rstrip()[-300:].lower()
    return len(raw) > 200 and ((b"</html>" in tail) if name.endswith(".html") else tail.endswith((b"</rss>", b"</feed>", b"</urlset>")))


def sync(base: str, root: Path, fetch=get) -> int:
    try:
        todo = names(fetch(base + "manifest.txt").decode("utf-8"))
    except OSError as e:
        raise SystemExit(f"manifest not available: {e}") from e
    with ThreadPoolExecutor(6) as ex:
        try:
            files = dict(zip(todo, ex.map(lambda n: fetch(base + n), todo)))
        except OSError as e:
            raise SystemExit(f"a page is missing, nothing changed: {e}") from e
    bad = [n for n, raw in files.items() if not whole(n, raw)]
    if bad:
        raise SystemExit(f"incomplete pages, nothing changed: {bad[:5]}")
    for n, raw in files.items():   # le lot est complet : on écrit
        (root / n).parent.mkdir(parents=True, exist_ok=True)
        (root / n).write_bytes(raw)
    return len(files)


if __name__ == "__main__":
    print(f"{sync(sys.argv[1], Path(sys.argv[2]))} pages copied")
