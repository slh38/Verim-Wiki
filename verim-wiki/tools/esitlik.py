"""
ERP = API eşitlik testi (docs/api/yazma-plan.md, adımlar T1–T4).

  .venv\\Scripts\\python.exe -I tools\\esitlik.py hazirla <ad>      # T1: demo yedeği → test kopyası, iki başlangıç görüntüsü
  (işlem ERP'de, demo Verim_1 üzerinde yapılır)
  .venv\\Scripts\\python.exe -I tools\\esitlik.py erp <ad>          # T2: ERP sonrası görüntü
  (aynı işlem API ile, test_Verim_1 üzerinde yapılır)
  .venv\\Scripts\\python.exe -I tools\\esitlik.py api <ad>          # T3: API sonrası görüntü
  .venv\\Scripts\\python.exe -I tools\\esitlik.py karsilastir <ad>  # T4: fark karşılaştırması → data/esitlik/<ad>.md

Yöntem: demo veritabanları COPY_ONLY yedeklenip test kopyası olarak geri yüklenir; iki taraf aynı veriden ve aynı kimlik
sayaçlarından başlar. Aynı işlem sırasıyla yapılırsa eklenen satırların kimlikleri de aynı çıkar; bu yüzden satırlar
kimlikle eşlenir ve her kolon karşılaştırılır. Doğal olarak farklı kolonlar (rowversion, UUID, saat) ve işleme özgü
bilinçli farklar config/esitlik_kurallari.yaml'dan okunur; geri kalan her fark "açıklanmamış" sayılır.

Yazma yalnız test kopyalarına (RESTORE). Demo veritabanları yalnız okunur ve COPY_ONLY yedeklenir (verileri değişmez).
"""
from __future__ import annotations

import datetime as dt
import fnmatch
import json
import sys
from pathlib import Path

import yaml

sys.path.insert(0, str(Path(__file__).resolve().parent))
import demo_anlik  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
RAPOR = ROOT / "data" / "esitlik"
KURALLAR = ROOT / "config" / "esitlik_kurallari.yaml"
YEDEK = r"C:\Program Files\Microsoft SQL Server\MSSQL15.MASTER\MSSQL\Backup\esitlik_{}.bak"
VERI = r"C:\Program Files\Microsoft SQL Server\MSSQL15.MASTER\MSSQL\DATA\test_{}"
ONEK = "test_"


def _calistir(sql: str) -> None:
    cur = demo_anlik.baglan("master").cursor()
    cur.execute(sql)
    while cur.nextset():
        pass


def hazirla(ad: str) -> None:
    for db in demo_anlik.VERITABANLARI:
        _calistir(f"BACKUP DATABASE [{db}] TO DISK = N'{YEDEK.format(db)}' WITH COPY_ONLY, INIT, FORMAT")
        hedef = ONEK + db
        _calistir(f"""
            IF DB_ID('{hedef}') IS NOT NULL ALTER DATABASE [{hedef}] SET SINGLE_USER WITH ROLLBACK IMMEDIATE;
            RESTORE DATABASE [{hedef}] FROM DISK = N'{YEDEK.format(db)}' WITH REPLACE, RECOVERY,
                MOVE '{db}' TO N'{VERI.format(db)}.mdf', MOVE '{db}_log' TO N'{VERI.format(db)}_log.ldf';
            ALTER DATABASE [{hedef}] SET MULTI_USER; ALTER DATABASE [{hedef}] SET RECOVERY SIMPLE;""")
    print("T1: demo yedeklendi (COPY_ONLY), test kopyası aynı noktadan açıldı.")
    demo_anlik.al(f"{ad}-erp-0")
    demo_anlik.al(f"{ad}-api-0", ONEK)
    f = demo_anlik.fark_veri(demo_anlik.yukle(f"{ad}-erp-0")["tablolar"], demo_anlik.yukle(f"{ad}-api-0")["tablolar"])
    if f:
        print("UYARI: başlangıç görüntüleri farklı (yedek ile görüntü arasında demo değişti?):", ", ".join(f))
        sys.exit(1)
    print("Başlangıç görüntüleri aynı. Şimdi işlemi ERP'de yapın, sonra: esitlik.py erp", ad)


def kurallar(ad: str) -> tuple[list[str], set[str], dict[str, str]]:
    k = yaml.safe_load(KURALLAR.read_text(encoding="utf-8")) or {}
    her_zaman = k.get("her_zaman_dislanan_kolonlar", [])
    gurultu = set(k.get("gurultu_tablolar", []))
    bilincli: dict[str, str] = {}
    for anahtar, gerekce in (k.get("islemler", {}).get(ad.split("-")[0], {}) or {}).items():
        bilincli[anahtar] = gerekce
    return her_zaman, gurultu, bilincli


def _dislanan(kolon: str, tablo: str, her_zaman: list[str], bilincli: dict[str, str]) -> str | None:
    if any(fnmatch.fnmatchcase(kolon, d) for d in her_zaman):
        return "her zaman"
    kisa = tablo.split(".", 1)[1]
    for anahtar in (f"{kisa}.{kolon}", f"{kisa}.*", f"*.{kolon}"):
        if anahtar in bilincli:
            return bilincli[anahtar]
    return None


def karsilastir(ad: str) -> int:
    her_zaman, gurultu, bilincli = kurallar(ad)
    erp = demo_anlik.fark_veri(demo_anlik.yukle(f"{ad}-erp-0")["tablolar"], demo_anlik.yukle(f"{ad}-erp-1")["tablolar"])
    api = demo_anlik.fark_veri(demo_anlik.yukle(f"{ad}-api-0")["tablolar"], demo_anlik.yukle(f"{ad}-api-1")["tablolar"])
    satirlar, sorun, bilinen = [], 0, []

    def yaz(s: str) -> None:
        satirlar.append(s)

    for tablo in sorted((set(erp) | set(api)) - gurultu):
        e, a = erp.get(tablo, {}), api.get(tablo, {})
        if "yapi" in e or "yapi" in a:
            yaz(f"| `{tablo}` | ❌ | yapı değişti |"); sorun += 1
            continue
        notlar = []
        ee = {json.dumps(next(iter(r.values()))): r for r in e.get("eklenen", [])}
        ae = {json.dumps(next(iter(r.values()))): r for r in a.get("eklenen", [])}
        tablo_kurali = _dislanan("*", tablo, [], bilincli) if tablo.split(".", 1)[1] + ".*" in bilincli else None
        for k in sorted(ee.keys() ^ ae.keys()):
            ne = f"eklenen satır {k} yalnız {'ERP' if k in ee else 'API'} tarafında"
            (bilinen.append(f"`{tablo}` {ne}: {tablo_kurali}") if tablo_kurali else notlar.append(ne))
        for k in sorted(ee.keys() & ae.keys()):
            for kol in ee[k]:
                if ee[k][kol] != ae[k].get(kol):
                    g = _dislanan(kol, tablo, her_zaman, bilincli)
                    (bilinen.append(f"`{tablo}` {k} `{kol}`: {g}") if g else
                     notlar.append(f"eklenen {k} `{kol}`: ERP={ee[k][kol]!r} API={ae[k].get(kol)!r}"))
        es, as_ = set(map(json.dumps, e.get("silinen", []))), set(map(json.dumps, a.get("silinen", [])))
        for k in sorted(es ^ as_):
            ne = f"silinen satır {k} yalnız {'ERP' if k in es else 'API'} tarafında"
            (bilinen.append(f"`{tablo}` {ne}: {tablo_kurali}") if tablo_kurali else notlar.append(ne))
        ed, ad_ = e.get("degisen", {}), a.get("degisen", {})
        for k in sorted(set(ed) | set(ad_)):
            ek, ak = ed.get(k, {}), ad_.get(k, {})
            for kol in sorted(set(ek) | set(ak)):
                ey = ek.get(kol, [None, "(değişmedi)"])[1]
                ay = ak.get(kol, [None, "(değişmedi)"])[1]
                if ey != ay:
                    g = _dislanan(kol, tablo, her_zaman, bilincli)
                    (bilinen.append(f"`{tablo}` {k} `{kol}`: {g}") if g else
                     notlar.append(f"değişen {k} `{kol}`: ERP→{ey!r} API→{ay!r}"))
        ozet = f"+{len(ae)} -{len(as_)} ~{len(ad_)}"
        if not notlar and tablo_kurali and not (ae or as_ or ad_):
            yaz(f"| `{tablo}` | ✅ | {ozet} | bilinçli fark |")
        elif notlar:
            sorun += len(notlar)
            yaz(f"| `{tablo}` | ❌ | {ozet} | " + "<br>".join(notlar[:20]) + (" …" if len(notlar) > 20 else "") + " |")
        else:
            yaz(f"| `{tablo}` | ✅ | {ozet} | |")

    RAPOR.mkdir(parents=True, exist_ok=True)
    sonuc = "ERP = API (açıklanmamış fark yok)" if sorun == 0 else f"{sorun} açıklanmamış fark"
    metin = [f"# Eşitlik testi: {ad}", "", f"- Zaman: {dt.datetime.now():%Y-%m-%d %H:%M}",
             f"- Sonuç: **{sonuc}**", f"- Bilinçli/doğal farklar: {len(bilinen)}", "",
             "| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |", "|---|---|---|---|", *satirlar, ""]
    if bilinen:
        metin += ["## Bilinçli ve doğal farklar (kurala göre dışlanan)", ""] + [f"- {b}" for b in bilinen]
    (RAPOR / f"{ad}.md").write_text("\n".join(metin) + "\n", encoding="utf-8")
    print("\n".join(metin))
    return 0 if sorun == 0 else 1


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8")
    if len(sys.argv) != 3 or sys.argv[1] not in {"hazirla", "erp", "api", "karsilastir"}:
        sys.exit(__doc__)
    komut, ad = sys.argv[1], sys.argv[2]
    if komut == "hazirla":
        hazirla(ad)
    elif komut == "erp":
        demo_anlik.al(f"{ad}-erp-1")
    elif komut == "api":
        demo_anlik.al(f"{ad}-api-1", ONEK)
    else:
        sys.exit(karsilastir(ad))


if __name__ == "__main__":
    main()
