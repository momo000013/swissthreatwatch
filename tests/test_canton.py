"""Page d'un canton : même code que les pages pays, données nationales dites comme telles, contacts pour les 26 cantons."""
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[1]
read = lambda n: (ROOT / n).read_text(encoding="utf-8")


def test_directory_has_26_cantons():
    d = read("canton-directory.js")
    codes = re.search(r"codes:'([^']+)'", d)[1].split()
    assert len(set(codes)) == 26 and set(codes) == set(re.findall(r"^    ([A-Z]{2}):\[\[", d, re.M))
    assert "http://" not in d and d.count("https://www.report.ncsc.admin.ch/en/") == 26


def test_neighbours_go_both_ways():
    nc = {k: v.split() for k, v in re.findall(r"([A-Z]{2}):'([A-Z ]+)'", re.search(r"const NC=\{([^}]+)\}", read("dash.js"))[1])}
    assert len(nc) == 26 and all(k in nc[n] for k, v in nc.items() for n in v)


def test_page_is_wired():
    h, j = read("canton.html"), read("dash.js")
    assert 'data-page="canton" data-site="ch"' in h and "https://exploitwatch.net" in re.search(r"connect-src ([^;]+);", h)[1]
    assert h.index("canton-directory.js") < h.index("country-brief.js?") < h.index("country.js?") < h.index("dash.js?")
    assert "no canton given" in j and "All of Switzerland" in j   # le ransomware n'est jamais présenté comme celui du canton
    assert read("index.html").count('id="c-pick"') == 1 and "/canton.html?canton=" in read("app.js")
    assert "Following a canton" in read("privacy.html")


def test_ransomware_by_canton_is_said_to_be_partial():
    j = read("dash.js")
    assert "partial figure" in j and "name none or several" in j and "one single canton" in read("canton.html")
