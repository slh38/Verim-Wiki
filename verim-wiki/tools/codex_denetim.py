"""
Codex CLI ile bağımsız denetim: bir belgeyi (reçete, plan) ve ilgili SQL tanımlarını tek isteme koyar,
gönderilecek metni parola/bağlantı/kişisel veri için tarar, Codex'i salt okunur ve dosya erişimsiz çalıştırır.

  .venv\\Scripts\\python.exe -I tools\\codex_denetim.py --ad stok-1 --gorev gorev.txt ^
      --belge docs/api/yazma-stok.md --nesne-tablo STOKFISIDT STOKKART --nesne FN$StokHareketleri

  --ad          çıktı adı: data/denetim/<ad>.md (Codex yanıtı) ve data/denetim/<ad>.istem.txt (gönderilen metin)
  --gorev       denetçiye verilecek görev metni (dosya). Verilmezse varsayılan reçete denetimi görevi.
  --belge       isteme eklenecek belgeler (repo köküne göre yol)
  --nesne       tanımı eklenecek nesneler (trigger, SP, fonksiyon, view)
  --nesne-tablo bu tabloların bütün trigger'ları eklenir (katalogdaki `triggerlar`)
  --kod         isteme eklenecek ürün kodu dosyaları (ör. ../verim-rapor/src/...); _ref/ reddedilir
  --kuru        Codex'i çalıştırmadan yalnız istemi üret ve tara

Kurallar (AGENTS.md): Codex'e dosya erişimi verilmez (Windows sandbox'ı zaten engelliyor); ne gönderildiği
bu betikte belli olur. _ref/, ayarlar.json, bağlantı dizesi, parola gönderilmez. Taramada bulgu çıkarsa betik durur.
Codex'in her bulgusu, kullanıcıya sunulmadan önce Claude tarafından tanımlardan doğrulanır (docs/api/yazma-sureci.md).
"""
from __future__ import annotations

import argparse
import json
import os
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PY = sys.executable
CODEX = os.environ.get("CODEX_CLI", r"C:\Users\USER\npm-global\codex.cmd")
CIKTI = ROOT / "data" / "denetim"

VARSAYILAN_GOREV = """Sen bağımsız bir denetçisin. Türkçe yanıt ver.
Aşağıda Fornext Master (Verim) ERP'nin bir işlemi için SQL izlemesiyle çıkarılmış belge(ler) ve ilgili trigger/SP tanımları var.
Bu belgeye göre .NET/Dapper ile tek transaction'lı bir yazma API'si yazılacak.
Dosya okumana ya da komut çalıştırmana gerek yok; yalnız aşağıdaki metne dayan, kanıtı olmayan şeyi "kesin" diye yazma.
Adı __ ile başlayan nesneler yerel geliştirici eklentisidir (hataya açık), diğerleri ERP çekirdeğidir.

İstenen (madde madde; her maddede belge bölümü ve/veya nesne adı + alıntılanan kod satırı):
1. Belgede eksik adımlar ya da yan etkiler (trigger'ların yazdığı ama belgede geçmeyen tablo/kolon).
2. Belgedeki çelişkiler ya da kanıtsız iddialar.
3. Trigger/SP kodundaki hatalar (atanmamış değişken, NULL karşılaştırması, yanlış kolon, tek satır varsayımı).
4. API yazılırken risk (eşzamanlılık, seri no, transaction sınırı, hesaplanan kolon, silme/güncelleme zinciri).
5. API için izlenmesi gereken ama izlenmemiş senaryolar.
Her bulguya güven düzeyi (kesin / muhtemel / şüphe). En fazla 20 bulgu, önem sırasına göre.
"""

# Gönderilmeden önce aranan desenler (bulunursa durur)
YASAK = [
    (r"(?i)password\s*=|pwd\s*=|user id\s*=|data source\s*=|initial catalog\s*=", "bağlantı dizesi"),
    (r"(?i)\"(parola|sifre|şifre|password)\"\s*:", "parola alanı"),
    (r"(?i)VERIM_TEST_SQL_PASSWORD\s*=", "parola ortam değişkeni değeri"),
    (r"\b\d{10,11}\b(?=.*(?i:vkn|tckn|vergi))", "VKN/TCKN"),
    (r"(?i)eyJ[a-zA-Z0-9_-]{20,}\.[a-zA-Z0-9_-]{20,}", "JWT token"),
    (r"(?i)[a-z0-9._%+-]+@[a-z0-9.-]+\.(com|net|org|tr)\b", "e-posta adresi"),
]


def tanim(ad: str) -> str:
    r = subprocess.run([PY, "-I", str(ROOT / "tools" / "show_def.py"), ad], capture_output=True, text=True, encoding="utf-8")
    if r.returncode != 0 or not r.stdout.strip():
        sys.exit(f"Tanım bulunamadı: {ad}\n{r.stderr}")
    return r.stdout


def tablo_triggerlari(tablo: str) -> list[str]:
    kat = json.loads((ROOT / "data" / "catalog" / "firma.json").read_text(encoding="utf-8"))
    n = kat["nesneler"].get(tablo)
    if n is None:
        sys.exit(f"Katalogda tablo yok: {tablo}")
    return n.get("triggerlar") or []


def tara(metin: str) -> list[str]:
    bulgular = []
    for desen, ad in YASAK:
        for m in re.finditer(desen, metin):
            satir = metin.count("\n", 0, m.start()) + 1
            bulgular.append(f"satır {satir}: {ad}: {m.group(0)[:40]}")
    return bulgular


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--ad", required=True)
    ap.add_argument("--gorev")
    ap.add_argument("--belge", nargs="*", default=[])
    ap.add_argument("--nesne", nargs="*", default=[])
    ap.add_argument("--nesne-tablo", nargs="*", default=[])
    ap.add_argument("--kod", nargs="*", default=[])
    ap.add_argument("--efor", default="high", choices=["low", "medium", "high", "xhigh"])
    ap.add_argument("--kuru", action="store_true")
    a = ap.parse_args()
    sys.stdout.reconfigure(encoding="utf-8")

    parcalar = [Path(a.gorev).read_text(encoding="utf-8") if a.gorev else VARSAYILAN_GOREV]
    for b in a.belge:
        parcalar.append(f"\n=== BELGE: {b} ===\n" + (ROOT / b).read_text(encoding="utf-8"))
    for k in a.kod:
        p = (ROOT / k).resolve()
        if "_ref" in p.parts or p.name.lower() in ("ayarlar.json", "appsettings.json", "appsettings.development.json"):
            sys.exit(f"Gönderilmesi yasak dosya: {k}")
        parcalar.append(f"\n=== KOD: {k} ===\n" + p.read_text(encoding="utf-8"))
    nesneler = list(dict.fromkeys(a.nesne + [t for tb in a.nesne_tablo for t in tablo_triggerlari(tb)]))
    if nesneler:
        parcalar.append("\n=== SQL TANIMLARI (baskın sürüm; sürüm listesi her başlıkta) ===")
        for ad in nesneler:
            parcalar.append(f"\n----- {ad} -----\n" + tanim(ad))
    istem = "\n".join(parcalar)

    CIKTI.mkdir(parents=True, exist_ok=True)
    istem_yolu = CIKTI / f"{a.ad}.istem.txt"
    istem_yolu.write_text(istem, encoding="utf-8", newline="\n")
    print(f"İstem: {istem_yolu} ({len(istem):,} karakter, {len(nesneler)} nesne, {len(a.belge)} belge, {len(a.kod)} kod)")

    sorun = tara(istem)
    if sorun:
        print("GÖNDERİLMEDİ, taramada bulgu var:\n  " + "\n  ".join(sorun[:20]))
        sys.exit(2)
    print("Tarama temiz.")
    if a.kuru:
        return

    bos = CIKTI / "_bos"
    bos.mkdir(exist_ok=True)
    cikti_yolu = CIKTI / f"{a.ad}.md"
    log_yolu = CIKTI / f"{a.ad}.log"
    komut = [CODEX, "exec", "-s", "read-only", "-c", 'approval_policy="never"',
             "-c", f'model_reasoning_effort="{a.efor}"', "--skip-git-repo-check", "--ephemeral",
             "-o", str(cikti_yolu), "-"]
    with open(istem_yolu, "rb") as giris, open(log_yolu, "wb") as log:
        r = subprocess.run(komut, stdin=giris, stdout=log, stderr=subprocess.STDOUT, cwd=bos, timeout=1800)
    print(f"Codex çıkış kodu {r.returncode}. Yanıt: {cikti_yolu}  Log: {log_yolu}")
    if r.returncode != 0 or not cikti_yolu.exists():
        sys.exit(1)


if __name__ == "__main__":
    main()
