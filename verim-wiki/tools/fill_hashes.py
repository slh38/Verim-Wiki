"""
notes/<kind>/_toplu/*.yaml dosyalarındaki notlara, tanim_hash'i eksik olan SP/view/trigger/fonksiyon için
şu anki baskın tanım hash'ini ekler (açıklama bu tanıma göre yazıldı demektir). Tablo notlarına dokunmaz.

  .venv\\Scripts\\python.exe -I tools\\fill_hashes.py            # firma
  .venv\\Scripts\\python.exe -I tools\\fill_hashes.py sistem

Not: Dosyayı yeniden yazar (yorumlar korunmaz) — toplu notlarda yorum satırı kullanmayın.
"""
import json
import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent


def main() -> None:
    kind = sys.argv[1] if len(sys.argv) > 1 else "firma"
    cat = json.loads((ROOT / "data" / "catalog" / f"{kind}.json").read_text(encoding="utf-8"))["nesneler"]
    up = {k.upper(): v for k, v in cat.items()}
    for p in sorted((ROOT / "notes" / kind / "_toplu").glob("*.yaml")):
        data = yaml.safe_load(p.read_text(encoding="utf-8")) or {}
        changed, missing = 0, []
        for name, note in data.items():
            ob = up.get(name.upper())
            if not ob:
                missing.append(name)
                continue
            hs = ob["tanim_hashleri"]
            if hs and not (note or {}).get("tanim_hash"):
                note = note or {}
                note["tanim_hash"] = max(hs, key=lambda h: len(hs[h]))
                data[name] = note
                changed += 1
        p.write_text(yaml.safe_dump(data, allow_unicode=True, sort_keys=True, width=200), encoding="utf-8", newline="\n")
        print(f"{p.name}: {len(data)} not, {changed} hash eklendi" + (f", KATALOGDA YOK: {missing}" if missing else ""))


if __name__ == "__main__":
    main()
