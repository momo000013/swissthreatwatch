"""Lance tous les tests du dossier, sans liste à tenir à jour.
Usage : python tests/run_all.py [mot ...]   (avec des mots : seulement les fichiers dont le nom contient l'un d'eux)
Un fichier peut être un script (assert au premier niveau) ou contenir des fonctions test_... : elles sont alors appelées.
Un test qui ne vérifie rien (aucun assert exécutable trouvé) est signalé comme une erreur."""
import ast
import os
import subprocess
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

HERE = Path(__file__).resolve().parent
CALL = """
import inspect, os, runpy, sys, pathlib, tempfile
class Patch:   # le minimum de « monkeypatch » (pytest) : remplace un attribut, remis en place à la fin
    def __init__(self): self.old = []
    def setattr(self, o, k, v): self.old.append((o, k, getattr(o, k))); setattr(o, k, v)
    def delenv(self, k, raising=True): os.environ.pop(k, None)
    def setenv(self, k, v): os.environ[k] = v
    def undo(self):
        for o, k, v in reversed(self.old): setattr(o, k, v)
g = runpy.run_path(sys.argv[1], run_name="__main__")
for k, v in list(g.items()):
    if k.startswith("test") and inspect.isfunction(v) and v.__module__ == "__main__":
        need = [p.name for p in inspect.signature(v).parameters.values() if p.default is p.empty]
        if set(need) - {"tmp_path", "monkeypatch"}:
            sys.exit(f"{k}: unknown argument {need}")
        mp = Patch()
        v(**{n: mp if n == "monkeypatch" else pathlib.Path(tempfile.mkdtemp()) for n in need})
        mp.undo()
"""


def one(f: Path) -> tuple:
    t = time.time()
    src = f.read_text(encoding="utf-8")
    if not any(isinstance(n, (ast.Assert, ast.Raise)) for n in ast.walk(ast.parse(src))) and "unittest" not in src and "exit(" not in src:
        return f.name, 1, "this file checks nothing", 0.0
    try:
        r = subprocess.run([sys.executable, *(() if "unittest.main" in src else ("-c", CALL)), str(f)], cwd=HERE.parent, capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=180, env=os.environ | {"PYTHONUTF8": "1"})
        return f.name, r.returncode, (r.stdout + r.stderr)[-1500:], time.time() - t
    except subprocess.TimeoutExpired:
        return f.name, 1, "stopped after 180 s", time.time() - t


if __name__ == "__main__":
    words = sys.argv[1:]
    files = [f for f in sorted(HERE.glob("test_*.py")) if not words or any(w in f.name for w in words)]
    if not files:
        sys.exit("no test found")
    with ThreadPoolExecutor(min(4, os.cpu_count() or 2)) as ex:
        res = list(ex.map(one, files))
    bad = [r for r in res if r[1]]
    for n, _, out, s in bad:
        print(f"::error title={n}::failed\n--- {n} ({s:.0f} s)\n{out}")
    print(f"{len(res) - len(bad)}/{len(res)} test files passed")
    sys.exit(bool(bad))
