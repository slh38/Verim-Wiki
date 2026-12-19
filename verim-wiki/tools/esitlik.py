"""
ERP = API = Günlük eşitlik testi. Standart: docs/api/yazma-dogrulama.md.

  .venv\\Scripts\\python.exe -I tools\\esitlik.py hazirla <ad>        # demo yedeği → test kopyası, iki başlangıç görüntüsü
  (ERP'de vakadaki 1. adım, demo Verim_1 üzerinde)
  .venv\\Scripts\\python.exe -I tools\\esitlik.py erp <ad> 1          # ERP 1. adım sonrası görüntü (her ERP adımından sonra)
  .venv\\Scripts\\python.exe -I tools\\esitlik.py api <ad>            # vakadaki istekler; her istek ve tekrarından sonra görüntü
  .venv\\Scripts\\python.exe -I tools\\esitlik.py api-yeniden <ad>    # API düzeltmesinden sonra: test kopyası aynı başlangıç
                                                                  #   yedeğinden yeniden açılır, ERP adımları korunur, istekler yeniden
  .venv\\Scripts\\python.exe -I tools\\esitlik.py karsilastir <ad>    # → data/esitlik/<ad>.md; çıkış 0 = geçti

<ad> = <vaka>-<n> (ör. stokyasam-2); vaka dosyası config/esitlik_vakalari/<vaka>.yaml.

Yöntem: demo veritabanları COPY_ONLY yedeklenip test kopyası olarak açılır; iki taraf aynı veriden ve aynı kimlik
sayaçlarından başlar. Her adımın farkı ayrı karşılaştırılır (ara değerler net farkta kaybolmasın):
  A  ERP adım farkı = API adım farkı (satırlar kimlikle; bilinçli fark tablolarında içerikle eşlenir)
  B  API adım farkı = o isteğin IslemGunlugu değişiklikleri (iki yönde, değerler tip duyarlı)
  C  başarısız istek: veri farkı yok, işlem günlüğü yok, hata günlüğü var
  C2 değişikliksiz başarılı istek (vakada gunluk.degisiklik_yok): veri farkı yok, günlük satırı var ama değişiklik listesi boş, ERP adımı gerekmez
  D  tekrar (aynı Idempotency-Key): veri farkı yok, yeni günlük satırı yok, aynı yanıt, Tekrar-Cevabi: evet
  E  her başarılı istekte SemaSurum dolu; istekler sırasında SemaGunlugu'nda Durdur yok
  K  kapsam: görüntüde atlanan (büyük) tablo yok; eksik görüntü/kayıt = EKSİK KANIT (başarısız)
Bilinçli farklar config/esitlik_kurallari.yaml'dan (gerekçeli); geri kalan her fark testi düşürür.

Yazma yalnız test kopyalarına (RESTORE). Demo veritabanları yalnız okunur ve COPY_ONLY yedeklenir.
"""
from __future__ import annotations

import datetime as dt
import decimal
import fnmatch
import hashlib
import json
import re
import sys
import urllib.error
import urllib.request
from collections import Counter
from pathlib import Path

import yaml

sys.path.insert(0, str(Path(__file__).resolve().parent))
import demo_anlik  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
RAPOR = ROOT / "data" / "esitlik"
KURALLAR = ROOT / "config" / "esitlik_kurallari.yaml"
VAKALAR = ROOT / "config" / "esitlik_vakalari"
YEDEK = r"C:\Program Files\Microsoft SQL Server\MSSQL15.MASTER\MSSQL\Backup\esitlik_{}.bak"   # {} = <koşu>_<db>; her koşunun başlangıcı ayrı saklanır (~31 MB)
VERI = r"C:\Program Files\Microsoft SQL Server\MSSQL15.MASTER\MSSQL\DATA\test_{}"
ONEK = "test_"
SON_HAZIRLA = ROOT / "data" / "demo-anlik" / "esitlik-son-hazirla.txt"   # başlangıç yedeği hangi koşunun
API = "http://localhost:5090"
GUNLUK_DB = "test_VerimApi"
TURLER = {"eklendi", "degisti", "silindi", "eklendi-sonra-silindi"}
SAYI = re.compile(r"^-?(0|[1-9]\d*)(\.\d+)?([eE][+-]?\d+)?$")   # baştaki sıfırlı metin ("0004") sayı sayılmaz


def _calistir(sql: str) -> None:
    cur = demo_anlik.baglan("master").cursor()
    cur.execute(sql)
    while cur.nextset():
        pass


def hazirla(ad: str) -> None:
    for eski in list(demo_anlik.KLASOR.glob(f"{ad}-*.json.gz")) + [RAPOR / f"{ad}-api.json", RAPOR / f"{ad}.md"]:
        eski.unlink(missing_ok=True)   # aynı ad yeniden kullanılırsa eski kanıt karışmasın
    for db in demo_anlik.VERITABANLARI:
        _calistir(f"BACKUP DATABASE [{db}] TO DISK = N'{YEDEK.format(ad + '_' + db)}' WITH COPY_ONLY, INIT, FORMAT")
    SON_HAZIRLA.write_text(ad, encoding="utf-8")
    _test_kopyasini_ac(ad)
    print("T1: demo yedeklendi (COPY_ONLY), test kopyası aynı noktadan açıldı.")
    demo_anlik.al(f"{ad}-erp-0")
    _api_baslangici(ad)
    print(f"Başlangıç görüntüleri aynı. ERP'de 1. adımı yapın, sonra: esitlik.py erp {ad} 1")


def _yedek_var(ad: str) -> bool:
    cur = demo_anlik.baglan("master").cursor()
    return all(cur.execute("EXEC master.dbo.xp_fileexist ?", YEDEK.format(ad + "_" + db)).fetchone()[0] == 1
               for db in demo_anlik.VERITABANLARI)


def _test_kopyasini_ac(ad: str) -> None:
    for db in demo_anlik.VERITABANLARI:
        hedef = ONEK + db
        _calistir(f"""
            IF DB_ID('{hedef}') IS NOT NULL ALTER DATABASE [{hedef}] SET SINGLE_USER WITH ROLLBACK IMMEDIATE;
            RESTORE DATABASE [{hedef}] FROM DISK = N'{YEDEK.format(ad + '_' + db)}' WITH REPLACE, RECOVERY,
                MOVE '{db}' TO N'{VERI.format(db)}.mdf', MOVE '{db}_log' TO N'{VERI.format(db)}_log.ldf';
            ALTER DATABASE [{hedef}] SET MULTI_USER; ALTER DATABASE [{hedef}] SET RECOVERY SIMPLE;""")


def _api_baslangici(ad: str) -> None:
    demo_anlik.al(f"{ad}-api-0", ONEK)
    f = demo_anlik.fark_veri(_anlik(f"{ad}-erp-0")["tablolar"], _anlik(f"{ad}-api-0")["tablolar"])
    if f:
        print("UYARI: başlangıç görüntüleri farklı (yedek ile görüntü arasında demo değişti?):", ", ".join(f))
        sys.exit(1)


def api_yeniden(ad: str) -> None:
    """API düzeltmesinden sonra yalnız API tarafını yeniden koşturur: test kopyası bu koşunun kendi başlangıç yedeğinden açılır
    (esitlik_<koşu>_<db>.bak; 2026-12-14'ten önce hazırlanan koşuların yedeği yoktur → ret), başlangıç görüntüsü ERP'ninkiyle yeniden sınanır."""
    if not _yedek_var(ad):
        sys.exit(f"HATA: {ad} koşusunun başlangıç yedeği yok: ERP adımlarıyla yeni koşu hazırlayın (karsilastir eski API verisini kullanır, çalıştırmayın).")
    for eski in list(demo_anlik.KLASOR.glob(f"{ad}-api-*.json.gz")) + [RAPOR / f"{ad}-api.json", RAPOR / f"{ad}.md"]:
        eski.unlink(missing_ok=True)
    _test_kopyasini_ac(ad)
    _api_baslangici(ad)
    print("Test kopyası başlangıç yedeğinden yeniden açıldı; ERP görüntüleri korunuyor.")


# ---------- kurallar ve karşılaştırma yardımcıları ----------

def kurallar(ad: str) -> tuple[list[str], set[str], dict]:
    k = yaml.safe_load(KURALLAR.read_text(encoding="utf-8")) or {}
    return (k.get("her_zaman_dislanan_kolonlar", []), set(k.get("gurultu_tablolar", [])),
            dict(k.get("islemler", {}).get(ad.split("-")[0], {}) or {}))


def _gerekce(kural) -> str:
    return kural["gerekce"] if isinstance(kural, dict) else kural


def _dislanan(kolon: str, tablo: str, her_zaman: list[str], bilincli: dict) -> str | None:
    if any(fnmatch.fnmatchcase(kolon, d) for d in her_zaman):
        return "her zaman"
    kisa = tablo.split(".", 1)[1]
    for anahtar in (f"{kisa}.{kolon}", f"*.{kolon}"):
        if anahtar in bilincli:
            return _gerekce(bilincli[anahtar])
    return None


def _bit(x):
    return {True: 1, False: 0, 1: 1, 0: 0, "true": 1, "false": 0, "1": 1, "0": 0}.get(
        x.lower() if isinstance(x, str) else x)


OZET = re.compile(r"^#[0-9a-f]{12}$")
# API GunlukVeriPolitikasi'ndaki Gizli kolonlar (günlükte değer yerine özet). Yeni gizli kolon orada eklenince burada da eklenir.
GIZLI = {"CARIKART": ("HESAPADI", "VDAIRESI", "VNO", "TELEFON_1"), "DEKONTISL": ("HESAPADI", "ACIKLAMA"),
         "KASAISLEM": ("HESAPADI", "ACIKLAMA"), "KASAFISI": ("ACIKLAMA",), "DEKONTFISI": ("ACIKLAMA",),
         "BANKAISLEM": ("BANKAHESAPADI", "CARIHESAPADI", "ACIKLAMA"), "SIPARIS": ("HESAPADI", "ACIKLAMA"), "SIPARISDT": ("CARIADI",), "FATURA": ("HESAPADI", "ACIKLAMA"), "FATURADT": ("CARIADI",),
         "CEKBORDRO": ("HESAPADI", "ACIKLAMA"), "CEKBORDRODT": ("DVRHESAPADI",),
         "CEKKART": ("HESAPADI", "BORCLUADI", "DEVIRHESAPADI")}


def _gesit(db, gunluk) -> bool:
    """Günlük değeri ile veritabanı değeri. Gizli kolonlar (ünvan, vergi no, telefon) günlükte özet tutulur
    (API GunlukVeriPolitikasi.Ozet: '#' + SHA-256(UTF-8, sondaki boşluklar atılmış) ilk 12 hane); aynı özet hesaplanır."""
    if isinstance(gunluk, str) and OZET.match(gunluk):
        return db is not None and "#" + hashlib.sha256(str(db).rstrip().encode("utf-8")).hexdigest()[:12] == gunluk
    return _esit(db, gunluk)


def _esit(a, b) -> bool:
    """Tip duyarlı eşitlik: NULL yalnız NULL'a; bit değerleri; sayılar Decimal ile; tarih saniye kesri sıfırları hariç;
    geri kalan metin birebir (boşluk kırpılmaz)."""
    if a is None or b is None:
        return a is None and b is None
    if isinstance(a, bool) or isinstance(b, bool):
        return _bit(a) is not None and _bit(a) == _bit(b)
    sa, sb = str(a), str(b)
    if SAYI.match(sa) and SAYI.match(sb):
        return decimal.Decimal(sa) == decimal.Decimal(sb)   # anlık görüntü decimal'i metin tutar ('1E+1')
    if re.match(r"^\d{4}-\d\d-\d\dT", sa) and re.match(r"^\d{4}-\d\d-\d\dT", sb):
        try:   # saniye kesri farklı yazılabilir ('12:00:10' = '12:00:10.000'); 7 haneli kesir 6'ya indirilir
            kes = lambda s: re.sub(r"(\.\d{6})\d+", r"\1", s)
            return dt.datetime.fromisoformat(kes(sa)) == dt.datetime.fromisoformat(kes(sb))
        except ValueError:
            return sa == sb
    return sa == sb


def _anlik(ad: str) -> dict:
    if not (demo_anlik.KLASOR / f"{ad}.json.gz").exists():
        raise FileNotFoundError(ad)
    return demo_anlik.yukle(ad)


def _kimlik(r: dict) -> str:
    return json.dumps(next(iter(r.values())))


def _satir(goruntu: dict, tablo: str, kimlik: str) -> dict | None:
    x = goruntu.get(tablo)
    if x:
        for r in x["satirlar"]:
            if json.dumps(r[0]) == kimlik:
                return dict(zip(x["kolonlar"], r))
    return None


def veri_karsilastir(erp: dict, api: dict, her_zaman: list[str], gurultu: set[str], bilincli: dict):
    """A: ERP adım farkı ↔ API adım farkı. Dönen: (tablo satırları, sorun sayısı, bilinçli fark listesi)."""
    satirlar, sorun, bilinen = [], 0, []
    for tablo in sorted((set(erp) | set(api)) - gurultu):
        e, a = erp.get(tablo, {}), api.get(tablo, {})
        if "yapi" in e or "yapi" in a:
            satirlar.append(f"| `{tablo}` | ❌ | yapı değişti | |"); sorun += 1
            continue
        notlar = []
        ee = {_kimlik(r): r for r in e.get("eklenen", [])}
        ae = {_kimlik(r): r for r in a.get("eklenen", [])}
        api_ozet = f"+{len(ae)} -{len(a.get('silinen', []))} ~{len(a.get('degisen', {}))}"
        tkural = bilincli.get(tablo.split(".", 1)[1] + ".*")
        if tkural:
            # Bilinçli fark tablosu: kimlikler kayar; eklenen satırlar içerikle eşlenir. Yalnız kuralın "yalniz_erp"
            # koşuluna uyan ERP satırı affedilir; diğer her fark (API fazlası, silme, değişiklik) gerçek farktır.
            def icerik(r: dict) -> str:
                return json.dumps({c: v for i, (c, v) in enumerate(r.items())
                                   if i and not any(fnmatch.fnmatchcase(c, h) for h in her_zaman)}, sort_keys=True)
            kosul = tkural.get("yalniz_erp") if isinstance(tkural, dict) else None
            ce, ca = Counter(map(icerik, ee.values())), Counter(map(icerik, ae.values()))
            for x in (ce - ca).elements():
                s = json.loads(x)
                if kosul and all(s.get(k) == v for k, v in kosul.items()):
                    bilinen.append(f"`{tablo}` yalnız ERP'de {x}: {_gerekce(tkural)}")
                else:
                    notlar.append(f"yalnız ERP'de eklenen: {x}")
            notlar += [f"yalnız API'de eklenen: {x}" for x in (ca - ce).elements()]
            ee, ae = {}, {}
        for k in sorted(ee.keys() ^ ae.keys()):
            notlar.append(f"eklenen satır {k} yalnız {'ERP' if k in ee else 'API'} tarafında")
        for k in sorted(ee.keys() & ae.keys()):
            for kol in ee[k]:
                if not _esit(ee[k][kol], ae[k].get(kol)):
                    g = _dislanan(kol, tablo, her_zaman, bilincli)
                    (bilinen.append(f"`{tablo}` {k} `{kol}`: {g}") if g else
                     notlar.append(f"eklenen {k} `{kol}`: ERP={ee[k][kol]!r} API={ae[k].get(kol)!r}"))
        es, as_ = set(map(json.dumps, e.get("silinen", []))), set(map(json.dumps, a.get("silinen", [])))
        notlar += [f"silinen satır {k} yalnız {'ERP' if k in es else 'API'} tarafında" for k in sorted(es ^ as_)]
        ed, ad_ = e.get("degisen", {}), a.get("degisen", {})
        for k in sorted(set(ed) | set(ad_)):
            ek, ak = ed.get(k, {}), ad_.get(k, {})
            for kol in sorted(set(ek) | set(ak)):
                if (kol in ek) != (kol in ak):
                    ey, ay = ek.get(kol, [None, "(değişmedi)"])[1], ak.get(kol, [None, "(değişmedi)"])[1]
                    g = _dislanan(kol, tablo, her_zaman, bilincli)
                    (bilinen.append(f"`{tablo}` {k} `{kol}`: {g}") if g else
                     notlar.append(f"değişen {k} `{kol}` yalnız {'ERP' if kol in ek else 'API'}: ERP→{ey!r} API→{ay!r}"))
                    continue
                ey, ay = ek[kol][1], ak[kol][1]
                if not _esit(ey, ay):
                    g = _dislanan(kol, tablo, her_zaman, bilincli)
                    (bilinen.append(f"`{tablo}` {k} `{kol}`: {g}") if g else
                     notlar.append(f"değişen {k} `{kol}`: ERP→{ey!r} API→{ay!r}"))
        sorun += len(notlar)
        satirlar.append(f"| `{tablo}` | {'❌' if notlar else '✅'} | {api_ozet} | " +
                        "<br>".join(notlar[:20]) + (" …" if len(notlar) > 20 else "") + " |")
    return satirlar, sorun, bilinen


# ---------- vaka: API istekleri ----------

def vaka(ad: str) -> dict | None:
    yol = VAKALAR / f"{ad.split('-')[0]}.yaml"
    return yaml.safe_load(yol.read_text(encoding="utf-8")) if yol.exists() else None


def _istek(yontem: str, yol: str, govde=None, token: str | None = None, ek: dict | None = None):
    q = urllib.request.Request(API + yol, method=yontem, data=json.dumps(govde).encode() if govde is not None else None)
    q.add_header("Content-Type", "application/json")
    if token:
        q.add_header("Authorization", "Bearer " + token)
    for k, v in (ek or {}).items():
        q.add_header(k, v)
    try:
        with urllib.request.urlopen(q) as y:
            return y.status, json.loads(y.read() or b"null"), {k.lower(): v for k, v in y.headers.items()}
    except urllib.error.HTTPError as e:
        ham = e.read().decode("utf-8", "replace")
        h = {k.lower(): v for k, v in e.headers.items()}
        try:
            return e.code, json.loads(ham), h
        except ValueError:
            return e.code, ham, h


def _yerlestir(x, d: dict):
    if isinstance(x, str):
        for k, v in d.items():
            if x == "{" + k + "}":
                return v
            x = x.replace("{" + k + "}", str(v))
        return x
    if isinstance(x, list):
        return [_yerlestir(i, d) for i in x]
    if isinstance(x, dict):
        return {k: _yerlestir(v, d) for k, v in x.items()}
    return x


def _token(kullanici, firma) -> str:
    s, g, _ = _istek("POST", f"/gelistirme/token?kullaniciId={kullanici}&firma={firma}")
    if s != 200:
        sys.exit(f"Geliştirme token'ı alınamadı ({s}): API {API} yazma-test profiliyle çalışıyor mu?")
    return g["token"]


def _simdi_utc() -> str:
    return dt.datetime.now(dt.timezone.utc).replace(tzinfo=None).isoformat(timespec="seconds")


def api_calistir(ad: str, v: dict) -> None:
    kosu = dt.datetime.now().strftime("%Y%m%d%H%M%S")   # her koşunun anahtarları ayrı
    tokenler: dict = {}
    degiskenler, kayitlar = dict(v.get("degiskenler", {})), []
    bas, son_goruntu = _simdi_utc(), f"{ad}-api-0"
    for i, ist in enumerate(v.get("api", []), 1):
        kul = ist.get("kullanici", v.get("kullanici", 1))
        if kul not in tokenler:
            tokenler[kul] = _token(kul, v.get("firma", 1))
        anahtar = f"esitlik-{ad}-{kosu}-{i}"
        yol, govde = _yerlestir(ist["yol"], degiskenler), _yerlestir(ist.get("govde"), degiskenler)
        s, g, h = _istek(ist["yontem"], yol, govde, tokenler[kul], {"Idempotency-Key": anahtar})
        demo_anlik.al(f"{ad}-api-{i}", ONEK)
        k = {"sira": i, "ad": ist.get("ad"), "yontem": ist["yontem"], "yol": yol, "anahtar": anahtar, "durum": s,
             "beklenen": ist.get("beklenen"), "hata": ist.get("hata"), "erp": ist.get("erp"), "kayitNo": h.get("x-kayit-no"), "yanit": g,
             "gunluk": ist.get("gunluk") or {}, "once": son_goruntu, "sonra": f"{ad}-api-{i}"}
        son_goruntu = k["sonra"]
        if ist.get("tekrar", True) and s < 400:
            s2, g2, h2 = _istek(ist["yontem"], yol, govde, tokenler[kul], {"Idempotency-Key": anahtar})
            demo_anlik.al(f"{ad}-api-{i}t", ONEK)
            k["tekrar"] = {"durum": s2, "baslik": h2.get("tekrar-cevabi"),   # N12: tip duyarlı (True != 1)
                           "ayni": json.dumps(g2, sort_keys=True) == json.dumps(g, sort_keys=True),
                           "kayitNo": h2.get("x-kayit-no"), "sonra": f"{ad}-api-{i}t"}
            son_goruntu = k["tekrar"]["sonra"]
        kayitlar.append(k)
        print(f"  {i}. {ist['yontem']} {yol} → {s} (beklenen {ist.get('beklenen')})" +
              (f", tekrar {k['tekrar']['durum']} {k['tekrar']['baslik']}" if "tekrar" in k else ""))
        for ad_, alan in (ist.get("kaydet") or {}).items():
            deger = g   # noktalı yol: "satirlar.0.id"
            for p in str(alan).split("."):
                deger = (deger.get(p) if isinstance(deger, dict) else
                         deger[int(p)] if isinstance(deger, list) and p.isdigit() and int(p) < len(deger) else None)
            degiskenler[ad_] = deger
    if any(k["durum"] >= 400 for k in kayitlar):
        import time
        print("  ret yolları var: hata günlüğü aktarımı için 35 sn bekleniyor (aktarıcı 30 sn'de bir)")
        time.sleep(35)
        demo_anlik.al(f"{ad}-api-son", ONEK)   # gecikmeli yazım olmadığını göstermek için
    RAPOR.mkdir(parents=True, exist_ok=True)
    (RAPOR / f"{ad}-api.json").write_text(json.dumps(
        {"kosu": kosu, "baslangicUtc": bas, "bitisUtc": _simdi_utc(), "istekler": kayitlar},
        ensure_ascii=False, indent=1, default=str), encoding="utf-8", newline="\n")


# ---------- B ve C: günlük = veritabanı (istek başına, bağımsız görüntüyle) ----------

def gunluk_istek(cur, ist: dict, fark: dict, once: dict, her_zaman: list[str], gurultu: set[str]):
    n = f"{ist['sira']}. {ist['yontem']} {ist['yol'].split('?')[0]}"
    bek = ist.get("gunluk") or {}
    if not ist.get("kayitNo"):
        return [(f"{n}: yanıtta X-Kayit-No", False, "yok")]
    sonuc = []
    rows = cur.execute("SELECT Islem, Degisiklik, SemaSurum, TekrarAnahtari FROM IslemGunlugu WHERE KayitNo = ?",
                       ist["kayitNo"]).fetchall()
    hatalar = cur.execute("SELECT HttpDurum, Sonuc FROM HataGunlugu WHERE KayitNo = ?", ist["kayitNo"]).fetchall()
    if ist["durum"] >= 400:   # C
        veri = [t for t in fark if t not in gurultu]
        sonuc.append((f"{n}: başarısız istek veri değiştirmedi (C)", not veri, ", ".join(veri)))
        sonuc.append((f"{n}: işlem günlüğünde yok, hata günlüğünde var (C)", not rows and len(hatalar) == 1,
                      f"işlem {len(rows)}, hata {[tuple(h) for h in hatalar]}"))
        return sonuc
    sonuc.append((f"{n}: işlem günlüğünde tek satır, hata günlüğünde yok", len(rows) == 1 and not hatalar,
                  f"işlem {len(rows)}, hata {len(hatalar)}"))
    if len(rows) != 1:
        return sonuc
    islem, degisiklik, sema, anahtar = rows[0]
    sonuc.append((f"{n}: günlük satırında tekrar anahtarı bu isteğin", anahtar == ist["anahtar"], str(anahtar)))
    if bek.get("islem"):
        sonuc.append((f"{n}: işlem adı {bek['islem']}", islem == bek["islem"], islem))
    sonuc.append((f"{n}: şema sürümü kayıtlı (E)", bool(sema), str(sema)[:12]))
    if bek.get("degisiklik_yok"):   # başarılı ama değişikliksiz istek (ör. aynı değerle düzenleme, var olan değeri döndürme)
        veri = [t for t in fark if t not in gurultu]
        sonuc.append((f"{n}: değişikliksiz istek veri değiştirmedi", not veri, ", ".join(veri)))
        sonuc.append((f"{n}: günlükte değişiklik yok", not json.loads(degisiklik or "[]"), str(degisiklik)[:120]))
        return sonuc
    sorunlar, gorulen = [], Counter()
    for d in json.loads(degisiklik or "[]"):
        t, k = f"Verim_1.{d['tablo']}", json.dumps(d["id"])
        gorulen[(t, k)] += 1
        alanlar, fv = d.get("alanlar") or {}, fark.get(t, {})
        for c in GIZLI.get(d["tablo"], ()):   # kişisel veri günlükte yalnız özet olabilir (açık değer testi düşürür)
            for v in alanlar.get(c, ()) or ():
                if v is not None and not (isinstance(v, str) and OZET.match(v)):
                    sorunlar.append(f"{d['tablo']} {d['id']}.{c}: gizli kolon günlükte açık yazılmış")
        if d["tur"] not in TURLER:
            sorunlar.append(f"{d['tablo']} {d['id']}: bilinmeyen tür {d['tur']}")
        elif d["tur"] == "eklendi":
            satir = next((r for r in fv.get("eklenen", []) if _kimlik(r) == k), None)
            if satir is None:
                sorunlar.append(f"{d['tablo']} {d['id']} eklendi ama veritabanında eklenmedi")
            elif not alanlar:
                sorunlar.append(f"{d['tablo']} {d['id']} eklendi ama alan yok")
            elif any(e is not None for e, _ in alanlar.values()):
                sorunlar.append(f"{d['tablo']} {d['id']} eklendi ama eski değer dolu")
            else:
                sorunlar += [f"{d['tablo']} {d['id']}.{c}: günlük {y!r} ≠ veritabanı {satir.get(c)!r}"
                             for c, (_, y) in alanlar.items() if c not in satir or not _gesit(satir[c], y)]
        elif d["tur"] == "silindi":
            eski = _satir(once, t, k)
            if d["id"] not in fv.get("silinen", []):
                sorunlar.append(f"{d['tablo']} {d['id']} silindi ama veritabanında silinmedi")
            elif not alanlar:
                sorunlar.append(f"{d['tablo']} {d['id']} silindi ama alan yok")
            elif any(y is not None for _, y in alanlar.values()):
                sorunlar.append(f"{d['tablo']} {d['id']} silindi ama yeni değer dolu")
            elif eski:
                sorunlar += [f"{d['tablo']} {d['id']}.{c}: günlük eski {e!r} ≠ veritabanı {eski.get(c)!r}"
                             for c, (e, _) in alanlar.items() if c not in eski or not _gesit(eski[c], e)]
        elif d["tur"] == "degisti":
            dv = {json.dumps(x): y for x, y in fv.get("degisen", {}).items()}.get(k)
            if not dv:
                sorunlar.append(f"{d['tablo']} {d['id']} değişti ama veritabanında değişmedi")
            elif not alanlar:
                sorunlar.append(f"{d['tablo']} {d['id']} değişti ama alan yok")
            else:
                for c, (e, y) in alanlar.items():
                    if c not in dv or not (_gesit(dv[c][0], e) and _gesit(dv[c][1], y)):
                        sorunlar.append(f"{d['tablo']} {d['id']}.{c}: günlük {e!r}→{y!r} ≠ veritabanı {dv.get(c)}")
        else:   # eklendi-sonra-silindi: görüntüyle doğrulanamaz; vaka açıkça izin vermeli
            if "eklendi-sonra-silindi" not in bek.get("izinli_turler", []):
                sorunlar.append(f"{d['tablo']} {d['id']} eklendi-sonra-silindi (doğrulanamaz; vakada izinli_turler yok)")
            elif _satir(once, t, k) or any(_kimlik(r) == k for r in fv.get("eklenen", [])):
                sorunlar.append(f"{d['tablo']} {d['id']} eklendi-sonra-silindi ama veritabanında duruyor")
    sorunlar += [f"{t.split('.', 1)[1]} {k} bir istekte {c} kez" for (t, k), c in gorulen.items() if c > 1]
    sonuc.append((f"{n}: günlükteki her değişiklik veritabanında, değerler aynı (B)", not sorunlar, "; ".join(sorunlar[:8])))
    beklenen = {f"Verim_1.{x}" for x in bek.get("tablolar", [])}
    eksik = sorted(x.split(".", 1)[1] for x in beklenen if not any(t == x for t, _ in gorulen))
    sonuc.append((f"{n}: beklenen tablolar günlükte ({', '.join(bek.get('tablolar', [])) or '—'})",
                  bool(beklenen) and not eksik, "eksik " + ", ".join(eksik) if eksik else
                  ("vakada `gunluk.tablolar` yok" if not beklenen else "")))
    # Ters yön: beklenen ve günlüğe giren tablolardaki her değişiklik (satır ve izinli kolonlar) günlükte.
    kacan = []
    for t in beklenen | {t for t, _ in gorulen}:
        fv = fark.get(t, {})
        net = {_kimlik(r) for r in fv.get("eklenen", [])} | {json.dumps(x) for x in fv.get("silinen", [])}
        net |= {json.dumps(x) for x, d in fv.get("degisen", {}).items()
                if any(not any(fnmatch.fnmatchcase(c, h) for h in her_zaman) for c in d)}
        kacan += [f"{t.split('.', 1)[1]} {x}" for x in net if (t, x) not in gorulen]
    sonuc.append((f"{n}: veritabanındaki her değişen satır günlükte (B)", not kacan, ", ".join(sorted(kacan)[:8])))
    return sonuc


# ---------- karşılaştırma ----------

def karsilastir(ad: str) -> int:
    her_zaman, gurultu, bilincli = kurallar(ad)
    v, kayit_yolu = vaka(ad), RAPOR / f"{ad}-api.json"
    kontroller: list[tuple[str, bool, str]] = []
    a_satirlar, a_sorun, bilinen, eksik_kanit = [], 0, [], []
    onbellek: dict = {}

    def goruntu(ad_: str) -> dict | None:
        if ad_ not in onbellek:
            try:
                onbellek[ad_] = _anlik(ad_)
            except FileNotFoundError:
                eksik_kanit.append(f"görüntü yok: {ad_}")
                onbellek[ad_] = None
            else:
                if "atlanan" not in onbellek[ad_]:
                    eksik_kanit.append(f"{ad_}: kapsam bilgisi (atlanan) yok")
                if onbellek[ad_].get("atlanan"):
                    eksik_kanit.append(f"{ad_}: atlanan büyük tablolar {', '.join(onbellek[ad_]['atlanan'])}")
        return onbellek[ad_]

    def adim_farki(once: str, sonra: str) -> dict | None:
        g0, g1 = goruntu(once), goruntu(sonra)
        return None if g0 is None or g1 is None else demo_anlik.fark_veri(g0["tablolar"], g1["tablolar"])

    if v is None or not kayit_yolu.exists():
        eksik_kanit.append("vaka dosyası ya da API istek kaydı yok: günlük, tekrar ve adım kontrolü yapılmadı")
        e, a = adim_farki(f"{ad}-erp-0", f"{ad}-erp-1"), adim_farki(f"{ad}-api-0", f"{ad}-api-1")
        if e is not None and a is not None:
            a_satirlar, a_sorun, bilinen = veri_karsilastir(e, a, her_zaman, gurultu, bilincli)
    else:
        kayit = json.loads(kayit_yolu.read_text(encoding="utf-8"))
        cur = demo_anlik.baglan(GUNLUK_DB).cursor()
        # N01/N02: gerçekleşen istekler vakadakilerle birebir; boş liste kanıt değil.
        vk = v.get("api", [])
        if not kayit["istekler"] or len(kayit["istekler"]) != len(vk) or any(
                g["yontem"] != b["yontem"] or g.get("erp") != b.get("erp") or g.get("beklenen") != b.get("beklenen")
                for g, b in zip(kayit["istekler"], vk)):
            eksik_kanit.append(f"istek kaydı vakayla uyuşmuyor ({len(kayit['istekler'])} kayıt, vakada {len(vk)})")
        # N05: başlangıç görüntüleri aynı olmalı.
        b0, b1 = goruntu(f"{ad}-erp-0"), goruntu(f"{ad}-api-0")
        if b0 and b1 and demo_anlik.fark_veri(b0["tablolar"], b1["tablolar"]):
            eksik_kanit.append("başlangıç görüntüleri (erp-0, api-0) farklı")
        for ist in kayit["istekler"]:
            n = f"{ist['sira']}. {ist['yontem']} {ist['yol'].split('?')[0]}"
            kontroller.append((f"{n}: HTTP {ist.get('beklenen')}", ist["durum"] == ist.get("beklenen"), str(ist["durum"])))
            if ist.get("hata"):   # ret nedeni: yanıt metni beklenen kodu/depoyu içermeli (403 başka sebepten dönmesin)
                metin = (ist.get("yanit") or {}).get("detail", "") if isinstance(ist.get("yanit"), dict) else str(ist.get("yanit"))
                kontroller.append((f"{n}: ret nedeni '{ist['hata']}'", f"'{ist['hata']}'" in metin, metin[:120]))
            fark = adim_farki(ist["once"], ist["sonra"])
            if fark is None:
                continue
            if ist.get("erp"):   # A: bu isteğin ERP adımı
                e = adim_farki(f"{ad}-erp-{ist['erp'] - 1}", f"{ad}-erp-{ist['erp']}")
                if e is not None:
                    s, so, bi = veri_karsilastir(e, fark, her_zaman, gurultu, bilincli)
                    a_satirlar += [f"| **{n} ↔ ERP adım {ist['erp']}** | | | |"] + s
                    a_sorun += so
                    bilinen += [f"{n}: {b}" for b in bi]
            elif ist["durum"] < 400 and not (ist.get("gunluk") or {}).get("degisiklik_yok"):
                eksik_kanit.append(f"{n}: başarılı isteğin ERP adımı yok (vakada `erp:`)")
            kontroller += gunluk_istek(cur, ist, fark, goruntu(ist["once"])["tablolar"], her_zaman, gurultu)
            vb = vk[ist["sira"] - 1] if ist["sira"] <= len(vk) else {}
            if ist["durum"] < 400 and vb.get("tekrar", True) and "tekrar" not in ist:   # N07
                eksik_kanit.append(f"{n}: beklenen tekrar denemesi kaydı yok")
            if "tekrar" in ist:   # D
                tk = ist["tekrar"]
                if not tk.get("kayitNo"):   # N11
                    kontroller.append((f"{n}: tekrar yanıtında X-Kayit-No", False, "yok"))
                    continue
                tf = {t: d for t, d in (adim_farki(ist["sonra"], tk["sonra"]) or {}).items() if t not in gurultu}
                n2 = cur.execute("SELECT COUNT(*) FROM IslemGunlugu WHERE TekrarAnahtari = ?", ist["anahtar"]).fetchone()[0]
                n3 = cur.execute("SELECT COUNT(*) FROM IslemGunlugu WHERE KayitNo = ?", tk.get("kayitNo") or "").fetchone()[0]
                kontroller.append((f"{n}: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D)",
                                   tk["durum"] == ist["durum"] and tk["baslik"] == "evet" and tk["ayni"],
                                   f"{tk['durum']} {tk['baslik']}"))
                kontroller.append((f"{n}: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D)", not tf and n2 == 1 and n3 == 0,
                                   f"fark {', '.join(tf) or 'yok'}; anahtarla {n2}, tekrarın kayıt no'suyla {n3} satır"))
        erp_adimlari = [i["erp"] for i in kayit["istekler"] if i.get("erp")]   # N06: tekrar ve sıra bozukluğu da hata
        if erp_adimlari != list(range(1, len(erp_adimlari) + 1)):
            eksik_kanit.append(f"ERP adımları 1..n sırasında değil: {erp_adimlari}")
        # Y10: koşu süresince yazılan işlem günlüğü satırı = başarılı istek sayısı (fazla/gizli satır yok).
        basarili = sum(1 for i in kayit["istekler"] if i["durum"] < 400)
        toplam = cur.execute("SELECT COUNT(*) FROM IslemGunlugu WHERE ZamanUtc BETWEEN ? AND ?",
                             dt.datetime.fromisoformat(kayit["baslangicUtc"]) - dt.timedelta(seconds=1),
                             dt.datetime.fromisoformat(kayit["bitisUtc"]) + dt.timedelta(seconds=1)).fetchone()[0]
        kontroller.append(("koşu boyunca işlem günlüğü satırı = başarılı istek sayısı (D)", toplam == basarili,
                           f"{toplam} satır, {basarili} başarılı istek"))
        # N15: ret sonrası bekleme boyunca gecikmeli yazım yok.
        son = kayit["istekler"][-1].get("tekrar", {}).get("sonra") or kayit["istekler"][-1]["sonra"] if kayit["istekler"] else None
        if (demo_anlik.KLASOR / f"{ad}-api-son.json.gz").exists() and son:
            sf = {t_: d for t_, d in (adim_farki(son, f"{ad}-api-son") or {}).items() if t_ not in gurultu}
            kontroller.append(("son istekten sonra gecikmeli veri yazımı yok", not sf, ", ".join(sf)))
        durdur = cur.execute("SELECT COUNT(*) FROM SemaGunlugu WHERE Seviye = 'Durdur' AND ZamanUtc BETWEEN ? AND ?",
                             dt.datetime.fromisoformat(kayit["baslangicUtc"]),
                             dt.datetime.fromisoformat(kayit["bitisUtc"]) + dt.timedelta(seconds=1)).fetchone()[0]
        kontroller.append(("istekler sırasında şema günlüğünde `Durdur` yok (E)", durdur == 0, f"{durdur} olay"))

    g_sorun = sum(1 for _, k, _ in kontroller if not k)
    sorun = a_sorun + g_sorun + len(eksik_kanit)
    durum = ("EKSİK KANIT" if eksik_kanit else
             f"{a_sorun} veri farkı, {g_sorun} günlük/tekrar sorunu" if sorun else "ERP = API = Günlük (açıklanmamış fark yok)")
    metin = [f"# Eşitlik testi: {ad}", "", f"- Zaman: {dt.datetime.now():%Y-%m-%d %H:%M}", f"- Sonuç: **{durum}**",
             f"- Bilinçli/doğal farklar: {len(bilinen)}", ""]
    if eksik_kanit:
        metin += ["## Eksik kanıt", ""] + [f"- {x}" for x in eksik_kanit] + [""]
    metin += ["## A. ERP = API (adım adım veri farkı)", "",
              "| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |", "|---|---|---|---|", *a_satirlar, ""]
    if kontroller:
        metin += ["## B–E. Günlük, başarısızlık, tekrar, şema", "", "| Kontrol | Durum | Ayrıntı |", "|---|---|---|"]
        metin += [f"| {a} | {'✅' if k else '❌'} | {d} |" for a, k, d in kontroller] + [""]
    if bilinen:
        metin += ["## Bilinçli ve doğal farklar (kurala göre dışlanan)", ""] + [f"- {b}" for b in bilinen]
    RAPOR.mkdir(parents=True, exist_ok=True)
    (RAPOR / f"{ad}.md").write_text("\n".join(metin) + "\n", encoding="utf-8", newline="\n")
    print("\n".join(metin))
    return 0 if sorun == 0 else 1


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8")
    a = sys.argv[1:]
    if len(a) not in (2, 3) or a[0] not in {"hazirla", "erp", "api", "api-yeniden", "karsilastir"} or (len(a) == 3 and a[0] != "erp"):
        sys.exit(__doc__)
    komut, ad = a[0], a[1]
    if komut == "hazirla":
        hazirla(ad)
    elif komut == "erp":
        demo_anlik.al(f"{ad}-erp-{a[2] if len(a) == 3 else 1}")
    elif komut in ("api", "api-yeniden"):
        if komut == "api-yeniden":
            api_yeniden(ad)
        v = vaka(ad)
        if v:
            api_calistir(ad, v)
        else:
            print("Vaka dosyası yok: yalnız görüntü alınıyor (günlük kontrolü olmayacak → EKSİK KANIT).")
            demo_anlik.al(f"{ad}-api-1", ONEK)
    else:
        sys.exit(karsilastir(ad))


if __name__ == "__main__":
    main()
