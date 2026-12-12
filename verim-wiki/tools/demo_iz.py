"""
Fornext Master demo izlemesini (XE oturumu `fornext_izleme`, PC\\MASTER) okur ve komutları sırayla basar.

  .venv\\Scripts\\python.exe -I tools\\demo_iz.py 2026-12-12T11:00:00          # bu UTC zamandan sonrası
  .venv\\Scripts\\python.exe -I tools\\demo_iz.py 2026-12-12T11:00:00 --tam    # kısaltmadan, parametrelerle
  .venv\\Scripts\\python.exe -I tools\\demo_iz.py --son 30                     # son 30 dakika

Yalnız okuma: sys.fn_xe_file_target_read_file. Gürültü (KULLANICIZAMANI güncellemesi) atlanır.
Süreç: docs/api/yazma-sureci.md (G1 izleme).
"""
from __future__ import annotations

import argparse
import datetime as dt
import re
import sys
import xml.etree.ElementTree as ET

import pyodbc

SUNUCU = r"PC\MASTER"
DOSYA = r"C:\Program Files\Microsoft SQL Server\MSSQL15.MASTER\MSSQL\Log\fornext_izleme*.xel"
GURULTU = re.compile(r"KULLANICIZAMANI", re.I)


def baglan() -> pyodbc.Connection:
    return pyodbc.connect(f"DRIVER={{ODBC Driver 18 for SQL Server}};SERVER={SUNUCU};Trusted_Connection=yes;"
                          "TrustServerCertificate=yes;APP=VerimWikiIzleme", autocommit=True)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("baslangic", nargs="?", help="UTC ISO zaman")
    ap.add_argument("--son", type=int, help="son N dakika")
    ap.add_argument("--tam", action="store_true")
    a = ap.parse_args()
    sys.stdout.reconfigure(encoding="utf-8")
    if a.son:
        bas = dt.datetime.now(dt.timezone.utc).replace(tzinfo=None) - dt.timedelta(minutes=a.son)
    elif a.baslangic:
        bas = dt.datetime.fromisoformat(a.baslangic)
    else:
        sys.exit("başlangıç zamanı ya da --son gerekli")

    cur = baglan().cursor()
    cur.execute("SELECT CAST(event_data AS nvarchar(max)) FROM sys.fn_xe_file_target_read_file(?, NULL, NULL, NULL)", DOSYA)
    n = 0
    for (xml,) in cur.fetchall():
        e = ET.fromstring(xml)
        zaman = dt.datetime.fromisoformat(e.get("timestamp").replace("Z", "")[:26])
        if zaman < bas:
            continue
        ad = e.get("name")
        alan = {d.get("name"): (d.findtext("value") or "") for d in e.findall("data")}
        eylem = {d.get("name"): (d.findtext("value") or "") for d in e.findall("action")}
        metin = alan.get("statement") or alan.get("batch_text") or alan.get("message") or ""
        if GURULTU.search(metin):
            continue
        nesne = alan.get("object_name", "")
        satir = alan.get("row_count", "")
        if not a.tam:
            metin = re.sub(r"\s+", " ", metin)[:400]
        oturum = eylem.get("session_id", "")
        etiket = {"rpc_completed": "RPC", "sql_batch_completed": "BATCH", "sp_statement_completed": "  SP",
                  "error_reported": "HATA"}.get(ad, ad)
        print(f"{zaman:%H:%M:%S.%f}"[:-3] + f" s{oturum:>3} {etiket:5} {nesne[:30]:30} r={satir:>3} | {metin}")
        n += 1
    print(f"-- {n} olay (başlangıç {bas:%Y-%m-%dT%H:%M:%S} UTC)")


if __name__ == "__main__":
    main()
