"""Mevcut profil dosyalarına güncel gizlilik kurallarını uygular.

- Kimlik bilgisi olabilecek kolonların (is_credential) değer örneklerini siler.
- Kişisel veri kolonlarının (PII_COL) maskelenmemiş değer örneklerini maskeler.

Yeni profiller zaten bu kurallarla üretilir; bu script kural genişletildiğinde
eski profilleri (özellikle yeniden okunamayan test sunucusu profillerini) düzeltir.
Kullanım: .venv/Scripts/python.exe -I tools/scrub_profiles.py
"""
import json
import sys
from collections import Counter
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from profile_columns import PII_COL, is_credential, mask_value  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent


def main() -> None:
    for f in sorted((ROOT / "data" / "profile").glob("*.json")):
        data = json.loads(f.read_text(encoding="utf-8"))
        n_cred = n_pii = n_val = 0
        for t, ti in data.get("tables", {}).items():
            for c, ci in ti.get("columns", {}).items():
                if "top" not in ci:
                    continue
                if is_credential(t, c):
                    del ci["top"]
                    ci["masked"] = True
                    n_cred += 1
                elif PII_COL.search(c) and not ci.get("masked"):
                    cnt = Counter()
                    for v, k in ci["top"]:
                        cnt[mask_value(v, True) if isinstance(v, str) else v] += k
                    ci["top"] = [[v, k] for v, k in cnt.most_common()]
                    ci["masked"] = True
                    n_pii += 1
                else:
                    # Değer düzeyi kurallar (e-posta, IBAN, uzun/boşluklu numara) her metin örneğine uygulanır.
                    cnt = Counter()
                    for v, k in ci["top"]:
                        cnt[mask_value(v, False) if isinstance(v, str) else v] += k
                    new = [[v, k] for v, k in cnt.most_common()]
                    if new != ci["top"]:
                        ci["top"] = new
                        n_val += 1
        f.write_text(json.dumps(data, ensure_ascii=False, indent=0, default=str), encoding="utf-8")
        print(f"{f.name}: {n_cred} kimlik kolonu silindi, {n_pii} kişisel veri kolonu maskelendi, {n_val} kolonda değer maskesi")


if __name__ == "__main__":
    main()
