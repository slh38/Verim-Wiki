"""
Yazma API'sinin otomatik karşılaştırma testi (G5, docs/api/yazma-sureci.md).

  .venv\\Scripts\\python.exe -I tools\\yazma_test.py            # sıfırla + bütün senaryolar
  .venv\\Scripts\\python.exe -I tools\\yazma_test.py --sifirlama-yok

Ne yapar:
 1. PC\\MASTER'daki test kopyasını (test_Verim_1, test_VerimSQL) taban yedeğinden geri yükler (demo verisi; canlı değil).
 2. API'yi (Verim-Rapor, launch profili "yazma-test", http://localhost:5090) çağırır; her adımda beklenen HTTP kodu.
 3. Önce/sonra tablo görüntüsü farkını çıkarır ve kurallarla denetler:
    - yalnız beklenen tablolar değişmiş mi (başarısız istekler iz bırakmamalı: transaction geri alındı mı),
    - API'nin yazdığı satır programın aynı işlemde yazdığı satırla kolon kolon aynı mı (kimlik, kod, ad, saat hariç).
Yazma yalnız test kopyasına; API de izin listesiyle yalnız test_Verim_1'e yazar.
"""
from __future__ import annotations

import decimal
import json
import sys
import urllib.error
import urllib.request
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import demo_anlik  # noqa: E402

API = "http://localhost:5090"
YEDEK = r"C:\Program Files\Microsoft SQL Server\MSSQL15.MASTER\MSSQL\Backup\test_taban_{}.bak"
VERI = r"C:\Program Files\Microsoft SQL Server\MSSQL15.MASTER\MSSQL\DATA\test_{}"
ONEK = "test_"

hatalar: list[str] = []
notlar: list[str] = []


def sifirla() -> None:
    c = demo_anlik.baglan("master")
    cur = c.cursor()
    for db, mantik in (("Verim_1", "Verim_1"), ("VerimSQL", "VerimSQL")):
        ad = ONEK + db
        cur.execute(f"""
            IF DB_ID('{ad}') IS NOT NULL ALTER DATABASE [{ad}] SET SINGLE_USER WITH ROLLBACK IMMEDIATE;
            RESTORE DATABASE [{ad}] FROM DISK = N'{YEDEK.format(db)}' WITH REPLACE, RECOVERY,
                MOVE '{mantik}' TO N'{VERI.format(db)}.mdf', MOVE '{mantik}_log' TO N'{VERI.format(db)}_log.ldf';
            ALTER DATABASE [{ad}] SET MULTI_USER; ALTER DATABASE [{ad}] SET RECOVERY SIMPLE;""")
        while cur.nextset():
            pass
    print("Test kopyası taban yedeğinden geri yüklendi.")


def istek(yontem: str, yol: str, govde=None, token: str | None = None) -> tuple[int, dict | None]:
    veri = json.dumps(govde).encode() if govde is not None else None
    r = urllib.request.Request(API + yol, data=veri, method=yontem)
    if veri is not None:
        r.add_header("Content-Type", "application/json")
    if token:
        r.add_header("Authorization", "Bearer " + token)
    try:
        with urllib.request.urlopen(r, timeout=30) as y:
            metin = y.read().decode()
            return y.status, (json.loads(metin) if metin else None)
    except urllib.error.HTTPError as e:
        metin = e.read().decode()
        try:
            return e.code, json.loads(metin)
        except ValueError:
            return e.code, {"metin": metin}


def adim(ad: str, beklenen: int, yontem: str, yol: str, govde=None, token=None) -> dict | None:
    kod, cevap = istek(yontem, yol, govde, token)
    durum = "tamam" if kod == beklenen else "HATA"
    ayrinti = "" if kod == beklenen and kod < 300 else f" → {(cevap or {}).get('detail') or cevap}"
    print(f"  [{durum}] {ad}: {kod} (beklenen {beklenen}){ayrinti}")
    if kod != beklenen:
        hatalar.append(f"{ad}: HTTP {kod}, beklenen {beklenen}: {cevap}")
    return cevap


def izinli_tablolar(fark: dict, izinli: set[str], baslik: str) -> None:
    fazla = sorted(set(fark) - izinli)
    if fazla:
        hatalar.append(f"{baslik}: beklenmeyen tablolar değişti: {fazla}")
        demo_anlik.yazdir({t: fark[t] for t in fazla})
    else:
        print(f"  [tamam] {baslik}: yalnız beklenen tablolar değişti ({', '.join(sorted(fark)) or 'hiçbiri'})")


def satir_karsilastir(api: dict, program: dict, beklenen_fark: set[str], baslik: str) -> None:
    """API'nin yazdığı satır ile programın yazdığı satır; beklenen_fark dışında her kolon aynı olmalı."""
    farkli = {k: (program.get(k), api.get(k)) for k in api if api.get(k) != program.get(k) and k not in beklenen_fark}
    if farkli:
        hatalar.append(f"{baslik}: programdan farklı kolonlar: {farkli}")
        for k, (p, a) in farkli.items():
            print(f"  [HATA] {baslik}: {k}: program={p!r} api={a!r}")
    else:
        print(f"  [tamam] {baslik}: programın yazdığıyla aynı ({len(api)} kolon, {len(beklenen_fark)} kolon bilinçli farklı)")


def esit(a, b) -> bool:
    if isinstance(b, (int, float)):
        try:
            return a is not None and decimal.Decimal(str(a)) == decimal.Decimal(str(b))
        except decimal.InvalidOperation:
            return False
    return a == b


def satir(g: dict, tablo: str, kimlik) -> dict:
    t = g["tablolar"][tablo]
    for r in t["satirlar"]:
        if r[0] == kimlik:
            return dict(zip(t["kolonlar"], r))
    raise KeyError(f"{tablo} {kimlik}")


def senaryo_kart(token: str) -> None:
    print("\n# Senaryo 1: stok kartı yaşam döngüsü")
    taban = demo_anlik.goruntu(ONEK)

    grup = adim("grup ekle", 201, "POST", "/entegrasyon/stok/liste", {"tur": "grup", "kod": "API TEST GRUP"}, token)
    adim("aynı grup tekrar (var olanı döner)", 200, "POST", "/entegrasyon/stok/liste", {"tur": "grup", "kod": "API TEST GRUP"}, token)
    adim("geçersiz liste türü", 400, "POST", "/entegrasyon/stok/liste", {"tur": "beden", "kod": "X"}, token)
    kart = adim("kart ekle", 201, "POST", "/entegrasyon/stok/kart",
                {"kod": "API001", "ad": "API KALEM", "birimTanimId": 1, "kdv": 20, "grupId": grup["id"], "aciklama": "api test"}, token)
    adim("aynı kodla kart (çakışma)", 409, "POST", "/entegrasyon/stok/kart",
         {"kod": "API001", "ad": "X", "birimTanimId": 1, "kdv": 20}, token)
    adim("olmayan birim seti", 400, "POST", "/entegrasyon/stok/kart", {"kod": "API002", "ad": "X", "birimTanimId": 999, "kdv": 20}, token)
    adim("geçersiz KDV", 400, "POST", "/entegrasyon/stok/kart", {"kod": "API002", "ad": "X", "birimTanimId": 1, "kdv": 120}, token)
    kid = kart["id"]
    eklenen = demo_anlik.goruntu(ONEK)

    duz = adim("kart düzenle (ad, KDV, pasif)", 200, "PATCH", f"/entegrasyon/stok/kart/{kid}",
               {"satirVerNo": kart["satirVerNo"], "ad": "API KALEM 2", "kdv": 10, "durum": "Pasif"}, token)
    adim("eski sürümle düzenleme (çakışma)", 409, "PATCH", f"/entegrasyon/stok/kart/{kid}",
         {"satirVerNo": kart["satirVerNo"], "ad": "Y"}, token)
    adim("aktif yap", 200, "PATCH", f"/entegrasyon/stok/kart/{kid}", {"satirVerNo": duz["satirVerNo"], "durum": "Aktif"}, token)
    adim("olmayan kart düzenleme", 404, "PATCH", "/entegrasyon/stok/kart/99999", {"satirVerNo": "0x00", "ad": "Y"}, token)
    adim("birim ekle (KUTU=10, varsayılan)", 201, "POST", f"/entegrasyon/stok/kart/{kid}/birim",
         {"birim": "KUTU", "carpan": 10, "eFaturaBirimi": "BX", "varsayilan": True}, token)
    adim("aynı birim tekrar", 409, "POST", f"/entegrasyon/stok/kart/{kid}/birim",
         {"birim": "KUTU", "carpan": 12, "eFaturaBirimi": "BX"}, token)
    adim("e-Fatura kodu olmadan birim", 400, "POST", f"/entegrasyon/stok/kart/{kid}/birim",
         {"birim": "PAKET", "carpan": 5, "eFaturaBirimi": ""}, token)
    adim("hareketli kartı silme (KURŞUN KALEM)", 409, "DELETE", "/entegrasyon/stok/kart/4", None, token)
    ara = demo_anlik.goruntu(ONEK)
    adim("kart sil", 204, "DELETE", f"/entegrasyon/stok/kart/{kid}", None, token)
    son = demo_anlik.goruntu(ONEK)

    print("  -- denetimler")
    f1 = demo_anlik.fark_veri(taban["tablolar"], eklenen["tablolar"])
    izinli_tablolar(f1, {"Verim_1.OZELLIST", "Verim_1.STOKKART", "Verim_1.TABLODEGKISI"}, "ekleme")
    # Program karşılığı: kart 2 ve kendi TABLODEGKISI satırı programın sade kart eklemesi (reçete bölüm 1; sonra pasif yapıldı).
    api_kart = satir(eklenen, "Verim_1.STOKKART", kid)
    prg_kart = satir(taban, "Verim_1.STOKKART", 2)
    satir_karsilastir(api_kart, prg_kart, {
        "StokKart_ID", "STOKKODU", "STOKADI", "ACIKLAMA", "SatirVerNo", "StokGrubu_FID",
        "DurumKodu",  # program kartı sonradan pasif yapıldı
        "KDV",        # program kartı farklı KDV ile açılmış olabilir
        "ENVANTEREDERI",  # program her kayıtta yeniden yazıyor; API dokunmuyor (varsayılan karar)
    }, "STOKKART satırı")
    api_deg = next(r for r in f1["Verim_1.TABLODEGKISI"]["eklenen"])
    prg_deg = next(dict(zip(taban["tablolar"]["Verim_1.TABLODEGKISI"]["kolonlar"], r))
                   for r in taban["tablolar"]["Verim_1.TABLODEGKISI"]["satirlar"] if r[10] == 2 and r[1] == "STOKKART ")
    satir_karsilastir(api_deg, prg_deg, {"TabloDegKisi_ID", "EKLEMETARIHI", "EKLEMESAATI", "Tablo_FID",
                                         "DE_KULLANICI_ID", "DE_KULLANICIADI", "DEGISMETARIHI", "DEGISTIRMESAATI"},
                      "TABLODEGKISI satırı")

    f2 = demo_anlik.fark_veri(eklenen["tablolar"], ara["tablolar"])
    izinli_tablolar(f2, {"Verim_1.STOKKART", "Verim_1.TABLODEGKISI", "Verim_1.BIRIMTANIMDT"},
                    "düzenleme + birim + reddedilen silme")
    # Son durum satırın kendisinden (DurumKodu Aktif→Pasif→Aktif döndüğü için farkta görünmez). Sayılar Decimal ile.
    son_kart = satir(ara, "Verim_1.STOKKART", kid)
    beklenen = {"STOKADI": "API KALEM 2", "KDV": 10, "DurumKodu": "Aktif", "VarsayilanBirim": "KUTU",
                "VarsayilanBirimCarpan": 10, "VarsayilanBirim_FID": f2["Verim_1.BIRIMTANIMDT"]["eklenen"][0]["BirimTanimDT_ID"]}
    yanlis = {k: son_kart.get(k) for k, v in beklenen.items() if not esit(son_kart.get(k), v)}
    for k, g in yanlis.items():
        hatalar.append(f"düzenleme sonucu {k}: {g!r}, beklenen {beklenen[k]!r}")
    print(f"  [{'HATA' if yanlis else 'tamam'}] kart son durumu: {', '.join(f'{k}={son_kart.get(k)}' for k in beklenen)}")
    birim = f2["Verim_1.BIRIMTANIMDT"]["eklenen"][0]
    prg_birim = satir(taban, "Verim_1.BIRIMTANIMDT", 3)   # programın 9c'de eklediği KUTU
    satir_karsilastir(birim, prg_birim, {"BirimTanimDT_ID", "StokKart_FID", "EFaturaBirimi", "Upt_Flg"}, "BIRIMTANIMDT satırı")
    if birim["EFaturaBirimi"] != "BX":
        hatalar.append("e-Fatura birimi yazılmadı")
    if "Verim_1.FIYAT" in f2 or "Verim_1.BARKOD" in f2:
        hatalar.append("reddedilen silme fiyat/barkod sildi (transaction geri alınmadı)")

    f3 = demo_anlik.fark_veri(ara["tablolar"], son["tablolar"])
    izinli_tablolar(f3, {"Verim_1.STOKKART", "Verim_1.SILINEN", "Verim_1.rpr_DELETEDRECORDS"}, "silme")
    sil = f3.get("Verim_1.SILINEN", {}).get("eklenen", [])
    prg_sil = next(dict(zip(taban["tablolar"]["Verim_1.SILINEN"]["kolonlar"], r))
                   for r in reversed(taban["tablolar"]["Verim_1.SILINEN"]["satirlar"]) if r[1] == "STOKKART")
    if sil:
        satir_karsilastir(sil[0], prg_sil, {"Silinen_ID", "Belge_ID", "Tarih", "Saat"}, "SILINEN satırı")
    else:
        hatalar.append("SILINEN satırı yazılmadı")


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8")
    if "--sifirlama-yok" not in sys.argv:
        sifirla()
    kod, t = istek("POST", "/gelistirme/token?kullaniciId=1&firma=1")
    if kod != 200:
        sys.exit(f"Token alınamadı ({kod}): API yazma-test profiliyle çalışıyor mu? {t}")
    senaryo_kart(t["token"])
    print("\n# Sonuç: " + ("BAŞARILI" if not hatalar else f"{len(hatalar)} HATA"))
    for h in hatalar:
        print("  - " + h)
    sys.exit(1 if hatalar else 0)


if __name__ == "__main__":
    main()
