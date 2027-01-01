"""Rubrique des alertes : présente dans les quatre langues, et reliée au menu."""
import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[1]


def test_alerts_section_in_every_language():
    for name in ("index.html", "fr/index.html", "de/index.html", "it/index.html"):
        t = (ROOT / name).read_text(encoding="utf-8")
        assert t.count('id="alerts"') == 1 and t.count('id="alert-count"') == 1 and 'href="#alerts"' in t, name
        assert t.index("alerts.js?v=") < t.index("app.js?v="), name
    assert "renderAlerts" in (ROOT / "app.js").read_text(encoding="utf-8")
