"""
Fornext Master demo veritabanlarının (PC\\MASTER) tablo görüntüsü ve iki görüntünün farkı.

  .venv\\Scripts\\python.exe -I tools\\demo_anlik.py al oturum1-oncesi                 # Verim_1 + VerimSQL
  .venv\\Scripts\\python.exe -I tools\\demo_anlik.py al api-1 --onek test_            # test_Verim_1 + test_VerimSQL
  .venv\\Scripts\\python.exe -I tools\\demo_anlik.py fark oturum1-oncesi oturum1-sonrasi

Görüntüler data/demo-anlik/<ad>.json.gz (git dışı). Tablo anahtarı önek olmadan ("Verim_1.STOKKART"), böylece
program (demo) ile API (test kopyası) görüntüleri aynı adlarla karşılaştırılır. 20.000 satırdan büyük tablolar atlanır.
Yalnız okuma (SELECT). Süreç: docs/api/yazma-sureci.md (G1 izleme, G5 yazma testi). tools/yazma_test.py de kullanır.
"""
from __future__ import annotations

import datetime as dt
import decimal
import gzip
import json
import sys
from pathlib import Path

import pyodbc

ROOT = Path(__file__).resolve().parent.parent
KLASOR = ROOT / "data" / "demo-anlik"
SUNUCU = r"PC\MASTER"
VERITABANLARI = ["Verim_1", "VerimSQL"]
SINIR = 20000
GURULTU = {"VerimSQL.KULLANICIZAMANI"}


def baglan(db: str) -> pyodbc.Connection:
    c = pyodbc.connect(f"DRIVER={{ODBC Driver 18 for SQL Server}};SERVER={SUNUCU};DATABASE={db};"
                       "Trusted_Connection=yes;TrustServerCertificate=yes;APP=VerimWikiAnlik", autocommit=True)
    c.add_output_converter(-155, lambda b: "0x" + bytes(b).hex())   # datetimeoffset
    return c


def deger(v):
    if isinstance(v, (dt.datetime, dt.date, dt.time)):
        return v.isoformat()
    if isinstance(v, decimal.Decimal):
        return str(v.normalize()) if v == v.to_integral() else str(v)
    if isinstance(v, (bytes, bytearray)):
        return "0x" + v.hex()
    return v


def goruntu(onek: str = "") -> dict:
    tablolar, atlanan = {}, []
    for db in VERITABANLARI:
        cur = baglan(onek + db).cursor()
        cur.execute("SET TRANSACTION ISOLATION LEVEL READ UNCOMMITTED")
        cur.execute("""SELECT s.name, t.name, SUM(p.rows) FROM sys.tables t JOIN sys.schemas s ON s.schema_id = t.schema_id
                       JOIN sys.partitions p ON p.object_id = t.object_id AND p.index_id IN (0,1)
                       GROUP BY s.name, t.name ORDER BY t.name""")
        for sema, tablo, n in cur.fetchall():
            anahtar = f"{db}.{tablo}"
            if n > SINIR:
                atlanan.append(f"{anahtar} ({n})")
                continue
            cur.execute(f"SELECT * FROM [{sema}].[{tablo}]")
            kolonlar = [d[0] for d in cur.description]
            tablolar[anahtar] = {"kolonlar": kolonlar, "satirlar": [[deger(v) for v in r] for r in cur.fetchall()]}
    return {"zaman": dt.datetime.now().isoformat(), "onek": onek, "tablolar": tablolar, "atlanan": atlanan}


def al(ad: str, onek: str = "") -> None:
    g = goruntu(onek)
    KLASOR.mkdir(parents=True, exist_ok=True)
    yol = KLASOR / f"{ad}.json.gz"
    with gzip.open(yol, "wt", encoding="utf-8") as f:
        json.dump(g, f, ensure_ascii=False)
    print(f"{yol.name}: {len(g['tablolar'])} tablo, atlanan: {', '.join(g['atlanan']) or 'yok'}")


def yukle(ad: str) -> dict:
    with gzip.open(KLASOR / f"{ad}.json.gz", "rt", encoding="utf-8") as f:
        return json.load(f)


def fark_veri(eski: dict, yeni: dict) -> dict:
    """{tablo: {"eklenen": [satır dict], "silinen": [kimlik], "degisen": {kimlik: {kolon: [eski, yeni]}}}}.
    İlk kolon kimlik sayılır (Verim tablolarında <Tablo>_ID)."""
    sonuc = {}
    for tablo in sorted(set(eski) | set(yeni)):
        if tablo in GURULTU:
            continue
        e, y = eski.get(tablo), yeni.get(tablo)
        if e is None or y is None or e["kolonlar"] != y["kolonlar"]:
            sonuc[tablo] = {"yapi": "tablo ya da kolonlar değişti"}
            continue
        kol = y["kolonlar"]
        es = {json.dumps(r[0]): r for r in e["satirlar"]}
        ys = {json.dumps(r[0]): r for r in y["satirlar"]}
        eklenen = [dict(zip(kol, ys[k])) for k in sorted(ys.keys() - es.keys())]
        silinen = [es[k][0] for k in sorted(es.keys() - ys.keys())]
        degisen = {}
        for k in sorted(es.keys() & ys.keys()):
            d = {a: [a1, b1] for a, a1, b1 in zip(kol, es[k], ys[k]) if a1 != b1}
            if d:
                degisen[ys[k][0]] = d
        if eklenen or silinen or degisen:
            sonuc[tablo] = {"eklenen": eklenen, "silinen": silinen, "degisen": degisen}
    return sonuc


def yazdir(f: dict) -> None:
    for tablo, d in f.items():
        if "yapi" in d:
            print(f"## {tablo}: {d['yapi']}")
            continue
        print(f"## {tablo} (+{len(d['eklenen'])} -{len(d['silinen'])} ~{len(d['degisen'])})")
        for r in d["eklenen"]:
            print("  + " + ", ".join(f"{a}={v!r}" for a, v in r.items() if v is not None))
        for k in d["silinen"]:
            print(f"  - {k!r}")
        for k, deg in d["degisen"].items():
            print(f"  ~ {k!r}: " + "; ".join(f"{a}: {v[0]!r} → {v[1]!r}" for a, v in deg.items()))


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8")
    a = sys.argv[1:]
    onek = ""
    if "--onek" in a:
        i = a.index("--onek"); onek = a[i + 1]; del a[i:i + 2]
    if len(a) == 2 and a[0] == "al":
        al(a[1], onek)
    elif len(a) == 3 and a[0] == "fark":
        yazdir(fark_veri(yukle(a[1])["tablolar"], yukle(a[2])["tablolar"]))
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main()
