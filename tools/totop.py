"""Ajoute <script src="/totop.js" defer> (bouton « ↑ Top ») à toutes les grandes pages HTML. Usage : python totop_inject.py <dossier>"""
import pathlib
import sys

TAG = '<script src="/totop.js" defer></script>'


def inject(root, min_bytes=0):
    n = 0
    for f in pathlib.Path(root).rglob("*.html"):
        try:
            if f.stat().st_size < min_bytes or f.name.startswith(("newsletter", "x-connect")):
                continue
            p = f.read_text(encoding="utf-8")
            if "/totop.js" in p or "</body>" not in p:
                continue
            i = p.rindex("</body>")
            f.write_text(p[:i] + TAG + p[i:], encoding="utf-8")
            n += 1
        except Exception:  # noqa: BLE001
            pass
    return n


if __name__ == "__main__":
    print(f"totop: {inject(sys.argv[1])} pages")
