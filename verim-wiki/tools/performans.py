"""Faz 8 performans ve eşzamanlılık ölçümü (docs/api/yazma-plan.md 0.5, 8.1–8.3).

Yalnız yazma-test API'sine (5090) istek gönderir; API yalnız test_Verim_1'e yazar. Veritabanına doğrudan yazmaz,
sonuçları test_Verim_1 ve test_VerimApi'den SELECT ile okur. Koşudan sonra test kopyası kirlenir: eşitlik
koşusundan önce `esitlik.py hazirla` zaten demo yedeğinden yeniden açar.

Kullanım: .venv/Scripts/python.exe -I -X utf8 tools/performans.py [--tekrar 10] > rapor.md
"""
from __future__ import annotations

import argparse
import json
import statistics
import sys
import time
import urllib.error
import urllib.request
import uuid
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import demo_anlik  # noqa: E402

API = "http://localhost:5090"
TEST_DB, GUNLUK_DB = "test_Verim_1", "test_VerimApi"
KOSU = uuid.uuid4().hex[:5].upper()
_sayac = 0


def sira() -> str:
    global _sayac
    _sayac += 1
    return f"{_sayac:03d}"


def token(kullanici: int = 1) -> str:
    req = urllib.request.Request(f"{API}/gelistirme/token?kullaniciId={kullanici}", method="POST")
    with urllib.request.urlopen(req) as r:
        return json.load(r)["token"]


def istek(tok: str, yontem: str, yol: str, govde=None) -> tuple[int, dict, str, float]:
    veri = json.dumps(govde).encode() if govde is not None else None
    req = urllib.request.Request(API + yol, data=veri, method=yontem, headers={
        "Authorization": f"Bearer {tok}", "Content-Type": "application/json", "Idempotency-Key": str(uuid.uuid4())})
    t = time.perf_counter()
    try:
        with urllib.request.urlopen(req) as r:
            durum, metin, kayit = r.status, r.read().decode(), r.headers.get("X-Kayit-No", "")
    except urllib.error.HTTPError as e:
        durum, metin, kayit = e.code, e.read().decode(), e.headers.get("X-Kayit-No", "")
    ms = (time.perf_counter() - t) * 1000
    try:
        g = json.loads(metin) if metin else {}
    except ValueError:
        g = {"metin": metin[:200]}
    return durum, g, kayit, ms


def gunluk(kayitlar: list[str]) -> dict[str, tuple[int, int]]:
    """KayitNo → (SureMs, KomutSayisi)."""
    if not kayitlar:
        return {}
    cur = demo_anlik.baglan(GUNLUK_DB).cursor()
    yer = ",".join("?" * len(kayitlar))
    return {k: (s, c) for k, s, c in cur.execute(
        f"SELECT KayitNo, SureMs, KomutSayisi FROM IslemGunlugu WHERE KayitNo IN ({yer})", kayitlar).fetchall()}


def oku(sql: str, *p):
    return demo_anlik.baglan(TEST_DB).cursor().execute(sql, *p).fetchall()


def satirlar(n: int, siparis: bool = False) -> list[dict]:
    stoklar = [(1, "Adet", 10), (5, "Adet", 10), (4, "Adet", 20)]
    return [{"stokId": s, "miktar": 1 + (i % 3), "birim": b, "birimFiyat": 10 + i, "kdv": k}
            for i in range(n) for s, b, k in [stoklar[i % len(stoklar)]]]


def senaryolar(tekrar: int) -> list[tuple[str, int, callable]]:
    return [
        ("Stok kartı ekle", tekrar, lambda: ("POST", "/entegrasyon/stok/kart",
                                             {"kod": f"PRF{KOSU}{sira()}", "ad": "PERFORMANS", "birimTanimId": 1, "kdv": 10})),
        ("Cari kart ekle", tekrar, lambda: ("POST", "/entegrasyon/cari/kart",
                                            {"kod": f"P{KOSU}{sira()}", "ad": "PERFORMANS CARI", "tur": "alicisatici"})),
        ("Kasa tahsil", tekrar, lambda: ("POST", "/entegrasyon/kasa/islem",
                                         {"tur": "tahsil", "kasaId": 1, "cariId": 4, "tutar": 1, "aciklama": "PERFORMANS"})),
        ("Stok fişi (2 satır)", tekrar, lambda: ("POST", "/entegrasyon/stok/fis",
                                                 {"tur": "giris", "depoId": 1, "aciklama": "PERFORMANS", "satirlar": satirlar(2)})),
        ("Sipariş (2 satır)", tekrar, lambda: ("POST", "/entegrasyon/siparis",
                                               {"tur": "alinan", "cariId": 4, "depoId": 1, "satirlar": satirlar(2)})),
        ("Alış faturası (2 satır)", tekrar, lambda: ("POST", "/entegrasyon/fatura",
                                                     {"tur": "alis", "cariId": 4, "depoId": 1, "belgeSeri": "P",
                                                      "belgeNo": f"{KOSU}{sira()}", "satirlar": satirlar(2)})),
        ("Satış faturası nakit (2 satır)", tekrar, lambda: ("POST", "/entegrasyon/fatura",
                                                            {"tur": "satis", "cariId": 4, "depoId": 1, "kapatma": {"tur": "nakit", "kasaId": 1},
                                                             "satirlar": satirlar(2)})),
        ("Stok fişi (100 satır)", 3, lambda: ("POST", "/entegrasyon/stok/fis",
                                              {"tur": "giris", "depoId": 1, "aciklama": "PERFORMANS", "satirlar": satirlar(100)})),
        ("Sipariş (100 satır)", 3, lambda: ("POST", "/entegrasyon/siparis",
                                            {"tur": "alinan", "cariId": 4, "depoId": 1, "satirlar": satirlar(100)})),
        ("Alış faturası (100 satır)", 3, lambda: ("POST", "/entegrasyon/fatura",
                                                  {"tur": "alis", "cariId": 4, "depoId": 1, "belgeSeri": "P",
                                                   "belgeNo": f"{KOSU}{sira()}", "satirlar": satirlar(100)})),
    ]


def olcum(tok: str, tekrar: int) -> None:
    print("## 1. Tek istek süreleri (sıralı, ısınmadan sonra)\n")
    print("| İşlem | n | Başarılı | İstemci ms (medyan / en çok) | Transaction ms (medyan / en çok) | SQL komutu |")
    print("|---|---:|---:|---:|---:|---:|")
    for ad, n, uret in senaryolar(tekrar):
        y, yol, g = uret()
        istek(tok, y, yol, g)   # ısınma (JIT, plan önbelleği); ölçüme girmez
        sonuc = [istek(tok, *uret()) for _ in range(n)]
        iyi = [s for s in sonuc if s[0] < 300]
        gl = gunluk([s[2] for s in iyi])
        ist = [s[3] for s in iyi]
        tr = [gl[s[2]][0] for s in iyi if s[2] in gl]
        km = sorted({gl[s[2]][1] for s in iyi if s[2] in gl})
        hata = "" if len(iyi) == n else f" ({sonuc[0][0]} {str(sonuc[0][1].get('detail', ''))[:60]})"
        print(f"| {ad} | {n} | {len(iyi)}{hata} | {med(ist)} / {mx(ist)} | {med(tr)} / {mx(tr)} | "
              f"{'–'.join(map(str, [km[0], km[-1]])) if len(km) > 1 else (km[0] if km else '')} |")
    print()


def med(x):
    return f"{statistics.median(x):.0f}" if x else "–"


def mx(x):
    return f"{max(x):.0f}" if x else "–"


def paralel(tok: str, isler: list[tuple]) -> list[tuple]:
    with ThreadPoolExecutor(max_workers=len(isler)) as h:
        return list(h.map(lambda a: istek(tok, *a), isler))


def durumlar(sonuc) -> str:
    d: dict[int, int] = {}
    for s in sonuc:
        d[s[0]] = d.get(s[0], 0) + 1
    return ", ".join(f"{k} × {v}" for k, v in sorted(d.items()))


def eszamanli(tok: str) -> None:
    print("## 2. Eşzamanlı istekler\n")
    print("| Senaryo | Sonuç | Beklenen | Tutarlılık (doğrudan SQL) | Karar |")
    print("|---|---|---|---|---|")
    n = 10
    # a) Aynı numara serisi: 10 fatura aynı anda.
    sonuc = paralel(tok, [("POST", "/entegrasyon/fatura", {"tur": "alis", "cariId": 4, "depoId": 1, "belgeSeri": "P",
                                                            "belgeNo": f"{KOSU}E{i}", "satirlar": satirlar(2)}) for i in range(n)])
    idler = [s[1]["id"] for s in sonuc if s[0] == 201]
    nolar = [r[0] for r in oku(f"SELECT FATURANO FROM FATURA WHERE Fatura_ID IN ({','.join(map(str, idler)) or 0})")]
    ok = len(idler) == n and len(set(nolar)) == n
    print(f"| {n} alış faturası aynı anda (seri no) | {durumlar(sonuc)} | {n} × 201, numaralar tekil | "
          f"{len(set(nolar))} farklı numara / {len(nolar)} | {'✅' if ok else '❌'} |")
    # b) 10 kasa tahsili aynı anda (kasa toplamı ve seri).
    once = oku("SELECT GIREN FROM KASAKART WHERE KasaKart_ID = 1")[0][0]
    sonuc = paralel(tok, [("POST", "/entegrasyon/kasa/islem", {"tur": "tahsil", "kasaId": 1, "cariId": 4, "tutar": 7,
                                                               "aciklama": "PERFORMANS ES"}) for _ in range(n)])
    sonra = oku("SELECT GIREN FROM KASAKART WHERE KasaKart_ID = 1")[0][0]
    basarili = sum(1 for s in sonuc if s[0] == 201)
    ok = basarili == n and (sonra - once) == 7 * n
    print(f"| {n} kasa tahsili aynı anda (kasa toplamı) | {durumlar(sonuc)} | {n} × 201, GIREN +{7 * n} | "
          f"GIREN +{sonra - once:g} | {'✅' if ok else '❌'} |")
    # c) Aynı sipariş kalanı: verilen sipariş 1 satır × 4; 5 alış faturası aynı anda × 2 → en çok 2 başarılı.
    d, g, _, _ = istek(tok, "POST", "/entegrasyon/siparis",
                       {"tur": "verilen", "cariId": 4, "depoId": 1, "satirlar": [{"stokId": 1, "miktar": 4, "birimFiyat": 25, "kdv": 10}]})
    if d != 201:
        print(f"| Aynı sipariş kalanı | sipariş açılamadı: {d} {g.get('detail', '')} | | | ❌ |")
    else:
        sid, dt = g["id"], g["satirlar"][0]["id"]
        sonuc = paralel(tok, [("POST", "/entegrasyon/fatura", {"tur": "alis", "cariId": 4, "depoId": 1, "belgeSeri": "P",
                                                                "belgeNo": f"{KOSU}S{i}", "satirlar": [{"stokId": 1, "miktar": 2, "birimFiyat": 25,
                                                                                                       "kdv": 10, "siparisSatirId": dt}]}) for i in range(5)])
        fat = oku("SELECT COALESCE(SUM(MIKTARI), 0) FROM FATURADT WHERE SiparisDT_FID = ?", dt)[0][0]
        kar = oku("SELECT KARSILANAN, KALAN FROM SIPARISDT WHERE SiparisDT_ID = ?", dt)[0]
        dur = oku("SELECT DURUMKODU FROM SIPARIS WHERE Siparis_ID = ?", sid)[0][0]
        ok = sum(1 for s in sonuc if s[0] == 201) == 2 and fat == 4 and kar[0] == 4 and (dur or "").strip() == "SP_Karsilandi"
        print(f"| Aynı sipariş satırı (4) için 5 × 2 fatura aynı anda | {durumlar(sonuc)} | 2 × 201, 3 × 409 | "
              f"faturalanan {fat:g}, KARSILANAN {kar[0]:g}, KALAN {kar[1]:g}, {(dur or '').strip()} | {'✅' if ok else '❌'} |")
    # d) Aynı stok kodu: 5 kart aynı anda.
    kod = f"PRF{KOSU}AYNI"
    sonuc = paralel(tok, [("POST", "/entegrasyon/stok/kart", {"kod": kod, "ad": "AYNI KOD", "birimTanimId": 1, "kdv": 10}) for _ in range(5)])
    adet = oku("SELECT COUNT(*) FROM STOKKART WHERE STOKKODU = ?", kod)[0][0]
    ok = sum(1 for s in sonuc if s[0] == 201) == 1 and adet == 1
    print(f"| Aynı stok kodu 5 kart aynı anda | {durumlar(sonuc)} | 1 × 201, 4 × 409 | {adet} kart | {'✅' if ok else '❌'} |")
    # e) Aynı kart, aynı sürüm: 5 düzenleme aynı anda.
    kart = next((s[1] for s in sonuc if s[0] == 201), None)
    if kart:
        sonuc = paralel(tok, [("PATCH", f"/entegrasyon/stok/kart/{kart['id']}", {"satirVerNo": kart["satirVerNo"], "ad": f"AYNI KOD {i}"})
                              for i in range(5)])
        ok = sum(1 for s in sonuc if s[0] == 200) == 1
        print(f"| Aynı kart aynı sürümle 5 düzenleme aynı anda | {durumlar(sonuc)} | 1 × 200, 4 × 409 | "
              f"ad: {oku('SELECT STOKADI FROM STOKKART WHERE StokKart_ID = ?', kart['id'])[0][0]} | {'✅' if ok else '❌'} |")
    # f) Aynı cari kodu: 5 cari aynı anda.
    ckod = f"P{KOSU}AYN"
    sonuc = paralel(tok, [("POST", "/entegrasyon/cari/kart", {"kod": ckod, "ad": "AYNI CARI", "tur": "alicisatici"}) for _ in range(5)])
    adet = oku("SELECT COUNT(*) FROM CARIKART WHERE HESAPKODU = ?", ckod)[0][0]
    ok = sum(1 for s in sonuc if s[0] == 201) == 1 and adet == 1
    print(f"| Aynı cari kodu 5 kart aynı anda | {durumlar(sonuc)} | 1 × 201, 4 × 409 | {adet} kart | {'✅' if ok else '❌'} |")
    # g) Aynı fişi 5 kez silme.
    d, g, _, _ = istek(tok, "POST", "/entegrasyon/stok/fis", {"tur": "giris", "depoId": 1, "aciklama": "PERFORMANS SIL", "satirlar": satirlar(2)})
    if d == 201:
        sonuc = paralel(tok, [("DELETE", f"/entegrasyon/stok/fis/{g['id']}", None) for _ in range(5)])
        kalan = oku("SELECT COUNT(*) FROM STOKFISIDT WHERE StokFisi_FID = ?", g["id"])[0][0]
        ok = sum(1 for s in sonuc if s[0] == 200) == 1 and kalan == 0
        print(f"| Aynı stok fişini 5 kez silme aynı anda | {durumlar(sonuc)} | 1 × 200, 4 × 404 | {kalan} satır kaldı | {'✅' if ok else '❌'} |")
    # h) Kilitlenme (deadlock): aynı stoklar ters sırada, üç belge türü karışık, 15 istek aynı anda.
    ileri = [{"stokId": 1, "miktar": 1, "birimFiyat": 10, "kdv": 10}, {"stokId": 5, "miktar": 1, "birimFiyat": 10, "kdv": 10},
             {"stokId": 4, "miktar": 1, "birim": "Adet", "birimFiyat": 10, "kdv": 20}]
    isler = []
    for i in range(5):
        sat = ileri if i % 2 == 0 else list(reversed(ileri))
        isler += [("POST", "/entegrasyon/fatura", {"tur": "alis", "cariId": 4, "depoId": 1, "belgeSeri": "P", "belgeNo": f"{KOSU}K{i}", "satirlar": sat}),
                  ("POST", "/entegrasyon/siparis", {"tur": "alinan", "cariId": 4, "depoId": 1, "satirlar": sat}),
                  ("POST", "/entegrasyon/stok/fis", {"tur": "giris", "depoId": 1, "aciklama": "PERFORMANS KILIT", "satirlar": sat})]
    sonuc = paralel(tok, isler)
    ok = all(s[0] == 201 for s in sonuc)
    print(f"| 15 karışık belge (fatura, sipariş, fiş; aynı 3 stok ters sırada) aynı anda | {durumlar(sonuc)} | 15 × 201, kilitlenme yok | "
          f"{'; '.join(sorted({str(s[1].get('detail', ''))[:60] for s in sonuc if s[0] != 201})) or '—'} | {'✅' if ok else '❌'} |")
    print()


def main() -> None:
    a = argparse.ArgumentParser()
    a.add_argument("--tekrar", type=int, default=10)
    a.add_argument("--yalniz", choices=["olcum", "eszamanli"])
    x = a.parse_args()
    tok = token(1)
    print(f"# Performans koşusu {KOSU}\n\n- API: {API} (yazma-test), veritabanı {TEST_DB}, günlük {GUNLUK_DB}\n"
          f"- Zaman: {time.strftime('%Y-%m-%d %H:%M')}\n")
    if x.yalniz != "eszamanli":
        olcum(tok, x.tekrar)
    if x.yalniz != "olcum":
        eszamanli(tok)


if __name__ == "__main__":
    main()
