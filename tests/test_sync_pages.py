"""Synchronisation suisse : lot complet ou rien."""
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / ".github" / "scripts"))
import sync_pages as s  # noqa: E402

PAGE = b"<!doctype html><html><body>" + b"x" * 300 + b"</body></html>\n"
FEED = b"<rss>" + b"x" * 300 + b"</rss>"
GOOD = {"manifest.txt": b"brief.html\nregister.html\nretro/index.html\nfeed.xml\n", "brief.html": PAGE, "register.html": PAGE, "retro/index.html": PAGE, "feed.xml": FEED}


def run(files):
    root = Path(tempfile.mkdtemp())
    (root / "brief.html").write_bytes(b"old")

    def fetch(u):
        n = u.removeprefix("http://t/")
        if n not in files:
            raise OSError("404 " + n)
        return files[n]
    try:
        n, err = s.sync("http://t/", root, fetch), ""
    except SystemExit as e:
        n, err = 0, str(e)
    return n, err, (root / "brief.html").read_bytes(), sorted(p.name for p in root.rglob("*") if p.is_file())


assert run(GOOD)[0] == 4 and run(GOOD)[2] == PAGE
for case, files in {"manifeste absent": {k: v for k, v in GOOD.items() if k != "manifest.txt"},
                    "manifeste vide": GOOD | {"manifest.txt": b""},
                    "page absente": {k: v for k, v in GOOD.items() if k != "feed.xml"},
                    "page coupée": GOOD | {"register.html": PAGE[:250]},
                    "chemin interdit": GOOD | {"manifest.txt": GOOD["manifest.txt"] + b"../x.html\n"},
                    "fichier de tâche": GOOD | {"manifest.txt": GOOD["manifest.txt"] + b".github/workflows/a.html\n"},
                    "accueil du site": GOOD | {"manifest.txt": GOOD["manifest.txt"] + b"index.html\n"}}.items():
    n, err, brief, left = run(files)
    assert n == 0 and err and brief == b"old" and left == ["brief.html"], (case, n, err, left)
print("fail=0")
