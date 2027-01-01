"""Pages /fr/, /de/ et /it/ : à jour avec index.html, complètes, et bien reliées entre elles."""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))
import langs  # noqa: E402

INDEX = (ROOT / "index.html").read_text(encoding="utf-8")
KEEP = re.compile(r"^(Swiss Threat Watch ?·?|Ctrl K|The Threat Watch|ExploitWatch|AI Threat Watch|CyberLabX|FINMA( →)?|NIS2\.|Cyber Resilience Act\.|GovCERT\.ch|Mastodon|Bluesky|"
                  r"Have I Been Pwned|OpenPhish|Phishing\.Database|crt\.sh|Shodan|Cloudflare Radar|CC BY-NC 4\.0|MalwareBazaar|abuse\.ch ThreatFox|Zscaler ThreatLabz ransomware_notes|"
                  r"[\w-]+\.(live|ch)|\d+ \w+ \d{4}|[^@\s]+@[\w.]+|ttw-ch-swissthreatwatch|.+ ↗)$")


def test_every_text_has_four_languages():
    table = langs.rows(ROOT)
    keys = [r[0].strip() for r in table]
    assert len(table) > 400
    assert len(keys) == len(set(keys)), [k for k in keys if keys.count(k) > 1][:5]


def test_pages_translated_and_linked():
    for lang, (page, missing) in langs.build(ROOT).items():
        assert not [m for m in missing if not KEEP.match(m)], (lang, [m for m in missing if not KEEP.match(m)][:5])
        assert (ROOT / lang / "index.html").read_text(encoding="utf-8").replace("\r\n", "\n") == page, f"{lang}: run python tools/langs.py ."
        assert f'<html lang="{lang}"' in page and f'rel="canonical" href="https://swissthreatwatch.ch/{lang}/"' in page
        assert page.index("/lang.js") < page.index("/app.js")
        assert re.findall(r'\b(?:id)="([^"]+)"', page) == re.findall(r'\b(?:id)="([^"]+)"', INDEX), "same sections and anchors"
        assert not re.findall(r'(?:href|src)="(?!https?:|mailto:|data:|#|/)[^"]+"', page), "relative link would break under /xx/"
        for h in ("en", "fr", "de", "it", "x-default"):
            assert f'hreflang="{h}" href="https://swissthreatwatch.ch/' in page and f'hreflang="{h}"' in INDEX


def test_web_attack_card_has_its_source():
    assert "CC BY-NC 4.0" in INDEX and 'id="cf-days"' in INDEX and "Cloudflare Radar" in INDEX


def test_no_start_date_in_public_texts():
    bad = re.compile(r"since collection started|start of collection|collection started|15 Dec\b|15 December 2026", re.I)
    for name in ("index.html", "dashboard.html", "methodology.html", "register.html", "dash.js", "lang.js", "changelog.html"):
        assert not bad.search((ROOT / name).read_text(encoding="utf-8")), name
    log = re.sub(r"<[^>]+>", " ", (ROOT / "changelog.html").read_text(encoding="utf-8").split("<h2>", 1)[1])
    assert not re.search(r"\b20\d\d\b|\b(January|February|March|April|June|July|August|September|October|November|December)\b", log), "the changelog never gives a date"
    assert "v1.0" in log and "Launch" in log
