"""
notes/ altındaki tüm notların YAML ön bilgisini doğrular; '%' gibi YAML'da özel anlamlı karakterle başlayan
tırnaksız değerleri otomatik tırnaklar (--duzelt). Not adının katalogda olup olmadığını da kontrol eder.

  .venv\\Scripts\\python.exe -I tools\\check_notes.py            # sadece kontrol
  .venv\\Scripts\\python.exe -I tools\\check_notes.py --duzelt   # tırnaklama düzeltmesi + kontrol
"""
import json
import re
import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
FRONT = re.compile(r"^---\s*\n(.*?)\n---\s*\n?", re.S)
UNSAFE = re.compile(r"^([ \t]+[\w$&]+:) ([%@`|>!&*][^\n]*)$", re.M)
# Eski hatalı sürümün gövdede tırnakladığı satırları geri açmak için
BODY_QUOTED = re.compile(r'^([\w$&ÇĞİÖŞÜçğıöşü ]+:) "([%@`|>!&*].*)"$', re.M)


def unquote_body(m: re.Match) -> str:
    return f"{m.group(1)} " + m.group(2).replace('\\"', '"').replace("\\\\", "\\")


def quote(m: re.Match) -> str:
    v = m.group(2).replace("\\", "\\\\").replace('"', '\\"')
    return f'{m.group(1)} "{v}"'


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8")
    fix = "--duzelt" in sys.argv
    bad = fixed = 0
    for kind in ("firma", "sistem"):
        catp = ROOT / "data" / "catalog" / f"{kind}.json"
        names = {k.upper() for k in json.loads(catp.read_text(encoding="utf-8"))["nesneler"]} if catp.exists() else set()
        safe_names = {re.sub(r"[^\w$-]", "_", n) for n in names}
        for p in sorted((ROOT / "notes" / kind).glob("*.md")):
            t = p.read_text(encoding="utf-8")
            if fix:
                fm = FRONT.match(t)
                head, body = (t[: fm.end()], t[fm.end():]) if fm else ("", t)
                head = UNSAFE.sub(quote, head)          # sadece ön bilgide tırnakla
                body = BODY_QUOTED.sub(unquote_body, body)  # gövdeye yanlışlıkla konmuş tırnakları geri al
                t2 = head + body
                if t2 != t:
                    fixed += 1
                    p.write_text(t2, encoding="utf-8", newline="\n")
                    t = t2
            m = FRONT.match(t)
            try:
                y = yaml.safe_load(m.group(1)) if m else None
                if not isinstance(y, dict) or "ozet" not in y:
                    raise ValueError("ön bilgi yok ya da 'ozet' eksik")
            except Exception as e:
                bad += 1
                print(f"HATA {kind}/{p.name}: {str(e).splitlines()[0]}")
            if names and p.stem.upper() not in safe_names:
                print(f"UYARI {kind}/{p.name}: katalogda böyle bir nesne yok")
        for p in sorted((ROOT / "notes" / kind / "_toplu").glob("*.yaml")):
            try:
                data = yaml.safe_load(p.read_text(encoding="utf-8")) or {}
                for k in data:
                    if names and k.upper() not in names:
                        print(f"UYARI {kind}/_toplu/{p.name}: '{k}' katalogda yok")
            except Exception as e:
                bad += 1
                print(f"HATA {kind}/_toplu/{p.name}: {str(e)[:200]}")
    print(f"düzeltilen dosya: {fixed}, hatalı: {bad}")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
