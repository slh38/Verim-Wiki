"""
Bir tablonun kolonlarını her firma veritabanındaki doluluk ve en sık değerleriyle tek ekranda özetler.
Belgeleme yapan ajanların kolon anlamlarını çıkarması için.

  .venv\\Scripts\\python.exe -I tools\\col_summary.py STOKKART
  .venv\\Scripts\\python.exe -I tools\\col_summary.py CARIKART --dolu      # sadece en az bir DB'de dolu kolonlar
  .venv\\Scripts\\python.exe -I tools\\col_summary.py FIYAT --top 5 --genislik 220
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("table")
    ap.add_argument("--dolu", action="store_true", help="hiçbir DB'de dolu olmayan kolonları gizle")
    ap.add_argument("--top", type=int, default=3)
    ap.add_argument("--genislik", type=int, default=200)
    a = ap.parse_args()
    sys.stdout.reconfigure(encoding="utf-8")
    cfg = json.loads((ROOT / "config" / "sources.json").read_text(encoding="utf-8"))
    srcs = [s for s in cfg["databases"] if s["rol"] == "firma" and (ROOT / "data" / "profile" / f"{s['key']}.json").exists()]
    if a.table.upper() in ("FIRMA", "KULLANICI") or not srcs:
        srcs = [s for s in cfg["databases"] if (ROOT / "data" / "profile" / f"{s['key']}.json").exists()]
    prof = {s["key"]: json.loads((ROOT / "data" / "profile" / f"{s['key']}.json").read_text(encoding="utf-8"))["tables"] for s in srcs}
    cat = {}
    for kind in ("firma", "sistem"):
        p = ROOT / "data" / "catalog" / f"{kind}.json"
        if p.exists():
            for k, v in json.loads(p.read_text(encoding="utf-8"))["nesneler"].items():
                cat.setdefault(k.upper(), v)
    ob = cat.get(a.table.upper())
    if not ob:
        sys.exit(f"{a.table} katalogda yok")
    rows = {s["kisa"]: next((v for k, v in prof[s["key"]].items() if k.upper() == a.table.upper()), {}).get("rows") for s in srcs}
    print(f"{a.table}  satır: " + "  ".join(f"{k}={v if v is not None else '-'}" for k, v in rows.items()))
    print("kolon | tip | " + " ".join(s["kisa"] for s in srcs) + " | örnek değerler")
    for c in ob["kolonlar"]:
        fills, tops = [], []
        for s in srcs:
            pt = next((v for k, v in prof[s["key"]].items() if k.upper() == a.table.upper()), {})
            pc = next((v for k, v in pt.get("columns", {}).items() if k.upper() == c["ad"].upper()), None)
            fills.append("-" if pc is None else ("" if pc.get("filled_pct") is None else f"{pc['filled_pct']:g}"))
            if pc and pc.get("top"):
                tops.append(s["kisa"].split("·")[-1] + ":" + ",".join(str(v)[:18] for v, _ in pc["top"][: a.top]))
        if a.dolu and all(f in ("-", "", "0") for f in fills):
            continue
        print(f"{c['ad']} | {c['tip'][0]} | {' '.join(fills)} | {' ; '.join(tops)}"[: a.genislik])


if __name__ == "__main__":
    main()
