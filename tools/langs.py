"""Build /fr/, /de/ and /it/ from index.html: same page, interface text from the list in lang.js, headlines untouched.
Usage: python3 tools/langs.py ROOT   (add --check to only verify that the three pages are up to date)"""
import hashlib
import html
import pathlib
import re
import sys

SITE = "https://swissthreatwatch.ch/"
COLS = {"fr": 1, "de": 2, "it": 3}
META = {"fr": ("Cyberattaques en Suisse, en direct | Swiss Threat Watch",
               "Cyberattaques, rançongiciels et hameçonnage en Suisse, par canton. Veille gratuite, mise à jour toutes les 30 minutes."),
        "de": ("Cyberangriffe in der Schweiz, live | Swiss Threat Watch",
               "Cyberangriffe, Ransomware und Phishing in der Schweiz, nach Kanton. Kostenlose Bedrohungslage, alle 30 Minuten aktualisiert."),
        "it": ("Attacchi informatici in Svizzera, in diretta | Swiss Threat Watch",
               "Attacchi informatici, ransomware e phishing in Svizzera, per cantone. Monitoraggio gratuito, aggiornato ogni 30 minuti.")}
SKIP = re.compile(r"(<script\b.*?</script>|<style\b.*?</style>|<code\b.*?</code>|<!--.*?-->|<div class=\"dd lang\".*?</div></div>)", re.S)


def rows(root: pathlib.Path) -> list[list[str]]:
    block = (root / "lang.js").read_text(encoding="utf-8").split("const ROWS = `", 1)[1].split("`;", 1)[0]
    out = [line.split("|") for line in block.strip().splitlines()]
    bad = [r for r in out if len(r) != 4 or not all(c.strip() for c in r)]
    if bad:
        sys.exit(f"lang.js: line without four texts: {bad[0]}")
    return out


def page(index: str, lang: str, table: list[list[str]], version: str) -> tuple[str, list[str]]:
    words, missing = {r[0].strip(): r[COLS[lang]] for r in table}, []

    def tr(raw: str) -> str:
        key = re.sub(r"\s+", " ", html.unescape(raw)).strip()
        if key in words:
            return re.match(r"\s*", raw)[0] + html.escape(words[key], quote=False) + re.search(r"\s*$", raw)[0]
        if re.search(r"[A-Za-z]{2}", key):
            missing.append(key)
        return raw

    def tag(m: re.Match) -> str:
        t = re.sub(r'\b(title|placeholder|aria-label)="([^"]*)"', lambda a: f'{a[1]}="{tr(a[2]).replace(chr(34), "&quot;")}"', m[0])
        return re.sub(r'\b(href|src)="(?!https?:|mailto:|data:|#|/)([^"]*)"', r'\1="/\2"', t)

    title, desc = META[lang]
    head, body = index.split("<body>", 1)
    head = head.replace('<html lang="en"', f'<html lang="{lang}"', 1)
    head = re.sub(r"<title>.*?</title>", f"<title>{title}</title>", head, count=1)
    head = re.sub(r'(<meta (?:name="description"|property="og:description") content=")[^"]*', lambda m: m[1] + desc, head)
    head = re.sub(r'(<meta property="og:title" content=")[^"]*', lambda m: m[1] + title, head, count=1)
    head = re.sub(r'(<link rel="canonical" href="|<meta property="og:url" content=")[^"]*', lambda m: f"{m[1]}{SITE}{lang}/", head)
    head = head.replace('"inLanguage":"en"', f'"inLanguage":"{lang}"')
    head = re.sub(r"<link\b[^>]*>", tag, head)
    parts = SKIP.split(body)
    for i, p in enumerate(parts):
        if i % 2:
            parts[i] = re.sub(r"<script\b[^>]*>", tag, p) if p.startswith("<script") else p
        else:
            parts[i] = "".join(re.sub(r"^<.*>$", tag, x, flags=re.S) if x.startswith("<") else tr(x) for x in re.split(r"(<[^>]*>)", p))
    body = "".join(parts)
    body = body.replace(f'<a class="brand" href="{SITE}"', f'<a class="brand" href="{SITE}{lang}/"', 1)
    body = re.sub(r'(<div class="dd lang".*?<button[^>]*>)EN', rf"\g<1>{lang.upper()}", body, count=1, flags=re.S)
    body = body.replace(' aria-current="true">English', ">English", 1).replace(f'hreflang="{lang}">', f'hreflang="{lang}" aria-current="true">', 1)
    body = body.replace('<script src="/guides.js', f'<script src="/lang.js?v={version}"></script><script src="/guides.js', 1)
    return head + "<body>" + body, missing


def build(root: pathlib.Path) -> dict[str, tuple[str, list[str]]]:
    index, table = (root / "index.html").read_text(encoding="utf-8"), rows(root)
    version = hashlib.sha1((root / "lang.js").read_bytes()).hexdigest()[:10]
    return {lang: page(index, lang, table, version) for lang in COLS}


if __name__ == "__main__":
    base, late = pathlib.Path(sys.argv[1]), []
    for code, (text, _) in build(base).items():
        f = base / code / "index.html"
        if f.exists() and f.read_text(encoding="utf-8") == text:
            continue
        late.append(code)
        if "--check" not in sys.argv:
            f.parent.mkdir(exist_ok=True)
            f.write_text(text, encoding="utf-8", newline="\n")
    print("languages:", ", ".join(late) or "up to date")
    sys.exit(bool(late and "--check" in sys.argv))
