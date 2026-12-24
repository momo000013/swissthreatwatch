"""Contrôle : aucun nom privé dans les fichiers ni dans les commits récents (auteur, message).
Les mots interdits sont gardés sous forme d'empreinte, jamais en clair, et ne sont jamais affichés."""
import hashlib
import re
import subprocess
import sys
import unicodedata
from pathlib import Path

FORBIDDEN = {"e32fbdaaaec852fbf73d42aff53d320ae8dc9403ce3283a064b8e00182119faf", "712e5715ead91959e85d408b6338dacc1f81fd270e28dbc7216093595f2be261"}
# contenu de presse collecté : un homonyme dans un titre n'est pas une fuite
SKIP = ("data/", "brief/", "retro/", "site/retro/")
EXT = (".py", ".yaml", ".yml", ".js", ".css", ".html", ".md", ".txt", ".toml", ".sh", ".svg")


def hit(text: str) -> bool:
    flat = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode().lower()
    return any(hashlib.sha256(w.encode()).hexdigest() in FORBIDDEN for w in set(re.findall(r"[a-z]+", flat)))


def git(*a: str) -> str:
    return subprocess.run(["git", *a], capture_output=True, text=True, check=True, errors="ignore").stdout


bad = [f"fichier {f}" for f in git("ls-files").splitlines()
       if f.endswith(EXT) and not f.startswith(SKIP) and Path(f).is_file() and hit(Path(f).read_text(encoding="utf-8", errors="ignore"))]
for block in git("log", "--since=2 days ago", "--format=%h%x1f%an %ae %cn %ce %B%x1e").split("\x1e"):
    h, _, body = block.strip().partition("\x1f")
    if h and hit(body):
        bad.append(f"commit {h} (auteur ou message)")
print("\n".join(bad) or "Aucun nom privé.")
sys.exit(1 if bad else 0)
