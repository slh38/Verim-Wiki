"""
Bir nesnenin SQL tanımını gösterir; birden fazla sürüm varsa sürümler arasındaki farkı (unified diff) basar.

  .venv\\Scripts\\python.exe -I tools\\show_def.py __FaturaInsert            # baskın sürümün tam metni
  .venv\\Scripts\\python.exe -I tools\\show_def.py TGR_FaturaDT_After_Insert --diff
  .venv\\Scripts\\python.exe -I tools\\show_def.py View_FATURA --kind firma --all

Belgeleme yapan ajanlar için: tanımı buradan oku, notes/ altına yaz, tanim_hash olarak çıktıdaki baskın hash'i kullan.
"""
from __future__ import annotations

import argparse
import difflib
import hashlib
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def def_hash(text: str) -> str:
    # Yorumlar, boşluklar, köşeli parantez ve "dbo." farkı yok sayılır: sadece işlevsel farklar sürüm sayılır
    t = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
    t = re.sub(r"--[^\n]*", "", t)
    t = re.sub(r"\bdbo\.", "", re.sub(r"[\[\]]", "", t), flags=re.I)
    t = re.sub(r"\bALTER\b", "CREATE", t, flags=re.I)
    return hashlib.md5(re.sub(r"\s+", "", t).lower().encode("utf-8")).hexdigest()[:10]


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("name")
    ap.add_argument("--kind", default="firma", choices=["firma", "sistem"])
    ap.add_argument("--diff", action="store_true", help="sürümler arası farkı göster")
    ap.add_argument("--all", action="store_true", help="tüm sürümlerin tam metnini göster")
    a = ap.parse_args()
    sys.stdout.reconfigure(encoding="utf-8")
    cfg = json.loads((ROOT / "config" / "sources.json").read_text(encoding="utf-8"))
    variants: dict[str, dict] = {}
    for s in cfg["databases"]:
        if ("sistem" if s["rol"] == "sistem" else "firma") != a.kind:
            continue
        p = ROOT / "data" / "raw" / s["key"] / "schema.json"
        if not p.exists():
            continue
        for o in json.loads(p.read_text(encoding="utf-8-sig"))["objects"]:
            if o["name"].upper() == a.name.upper() and o.get("definition"):
                h = def_hash(o["definition"])
                v = variants.setdefault(h, {"text": o["definition"].replace("\r\n", "\n"), "sources": []})
                v["sources"].append(s["kisa"])
    if not variants:
        sys.exit(f"{a.name}: tanım bulunamadı")
    ordered = sorted(variants.items(), key=lambda kv: -len(kv[1]["sources"]))
    for i, (h, v) in enumerate(ordered):
        print(f"-- Sürüm {chr(65 + i)}  hash={h}  kaynaklar={', '.join(v['sources'])}")
    base_h, base = ordered[0]
    if a.all:
        for i, (h, v) in enumerate(ordered):
            print(f"\n-- ===== Sürüm {chr(65 + i)} ({h}) =====\n{v['text']}")
    elif a.diff and len(ordered) > 1:
        for i, (h, v) in enumerate(ordered[1:], 1):
            print(f"\n-- ===== A ({base_h}) -> {chr(65 + i)} ({h}) =====")
            norm = lambda t: [l.rstrip() for l in t.split("\n") if l.strip()]
            for line in difflib.unified_diff(norm(base["text"]), norm(v["text"]), lineterm="", n=1):
                print(line)
    else:
        print("\n" + base["text"])


if __name__ == "__main__":
    main()
