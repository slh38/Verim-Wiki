"""
ERP güncellemesi geldiğinde "ne değişti?" sorusunu cevaplar. Yalnız okuma (sys.* katalogları).

  .venv\\Scripts\\python.exe -I tools\\nesne_surum.py al <ad> [--sunucu PC\\MASTER] [--db Verim_1]
      Veritabanındaki bütün trigger / SP / fonksiyon / view tanımlarını ve imzalarını (hash)
      data/surum/<ad>.json dosyasına kaydeder.

  .venv\\Scripts\\python.exe -I tools\\nesne_surum.py fark <eski_ad> <yeni_ad> [--md cikti.md]
      İki kaydı karşılaştırır: değişen, eklenen, kaldırılan nesneler. config/izlenen_nesneler.yaml'daki
      tabloların trigger'ları ve listelenen SP'ler "İZLENEN" diye öne alınır. İzlenen bir tabloya yazan
      yeni ya da değişen SP'ler ayrıca listelenir (trigger'ın yerine prosedür geçmesi).

  .venv\\Scripts\\python.exe -I tools\\nesne_surum.py goster <ad> <nesne> [--eski <ad2>]
      Bir nesnenin tanımını yazar; --eski verilirse satır satır farkı gösterir.

İmza, show_def.py ile aynı kuralla hesaplanır (yorum, boşluk, köşeli parantez, "dbo." farkı yok sayılır).
Veritabanına yazmaz; parola kullanmaz (Windows kimlik doğrulama).
"""
from __future__ import annotations

import argparse
import datetime as dt
import difflib
import hashlib
import json
import re
import sys
from pathlib import Path

import pyodbc
import yaml

ROOT = Path(__file__).resolve().parent.parent
KLASOR = ROOT / "data" / "surum"
IZLENEN = ROOT / "config" / "izlenen_nesneler.yaml"

TURLER = {"TR": "trigger", "P": "prosedur", "FN": "fonksiyon", "IF": "fonksiyon", "TF": "fonksiyon", "V": "view"}


def imza(text: str) -> str:
    t = re.sub(r"/\*.*?\*/", "", text or "", flags=re.S)
    t = re.sub(r"--[^\n]*", "", t)
    t = re.sub(r"\bdbo\.", "", re.sub(r"[\[\]]", "", t), flags=re.I)
    t = re.sub(r"\bALTER\b", "CREATE", t, flags=re.I)
    return hashlib.md5(re.sub(r"\s+", "", t).lower().encode("utf-8")).hexdigest()[:10]


def al(ad: str, sunucu: str, db: str) -> None:
    c = pyodbc.connect(f"DRIVER={{ODBC Driver 18 for SQL Server}};SERVER={sunucu};DATABASE={db};"
                       "Trusted_Connection=yes;TrustServerCertificate=yes;APP=VerimWikiSurum", autocommit=True)
    sql = """
    SELECT o.name, o.type, OBJECT_NAME(t.parent_id) AS tablo, t.is_disabled, t.is_instead_of_trigger,
           m.definition, o.modify_date
    FROM sys.objects o
    JOIN sys.sql_modules m ON m.object_id = o.object_id
    LEFT JOIN sys.triggers t ON t.object_id = o.object_id
    WHERE o.type IN ('TR','P','FN','IF','TF','V') AND o.is_ms_shipped = 0
    """
    nesneler = {}
    for ad_, tur, tablo, kapali, insteadof, tanim, degisme in c.execute(sql).fetchall():
        nesneler[ad_] = {
            "tur": TURLER.get(tur.strip(), tur.strip()),
            "tablo": tablo,
            "kapali": bool(kapali) if kapali is not None else None,
            "instead_of": bool(insteadof) if insteadof is not None else None,
            "imza": imza(tanim),
            "degisme": degisme.isoformat() if degisme else None,
            "tanim": tanim,
        }
    surum = c.execute("SELECT @@VERSION").fetchone()[0].split("\n")[0]
    KLASOR.mkdir(parents=True, exist_ok=True)
    yol = KLASOR / f"{ad}.json"
    yol.write_text(json.dumps({"ad": ad, "sunucu": sunucu, "db": db, "alinma": dt.datetime.now().isoformat(timespec="seconds"),
                               "sql_surum": surum, "nesneler": nesneler}, ensure_ascii=False, indent=1), encoding="utf-8")
    sayi = {}
    for n in nesneler.values():
        sayi[n["tur"]] = sayi.get(n["tur"], 0) + 1
    print(f"{yol}  {len(nesneler)} nesne  {sayi}")


def yukle(ad: str) -> dict:
    return json.loads((KLASOR / f"{ad}.json").read_text(encoding="utf-8"))


def izlenen() -> tuple[set[str], set[str]]:
    y = yaml.safe_load(IZLENEN.read_text(encoding="utf-8"))
    return {t.upper() for t in y.get("tablolar", [])}, {n.upper() for n in y.get("nesneler", [])}


def yazdigi_tablolar(tanim: str, tablolar: set[str]) -> list[str]:
    bulunan = set()
    for m in re.finditer(r"\b(?:INSERT\s+INTO|INSERT|UPDATE|DELETE\s+FROM|DELETE|MERGE\s+INTO|MERGE)\s+(?:\w+\.)?\[?(\w+)\]?",
                         tanim or "", flags=re.I):
        t = m.group(1).upper()
        if t in tablolar:
            bulunan.add(t)
    return sorted(bulunan)


def fark(eski_ad: str, yeni_ad: str, md: str | None) -> None:
    e, y = yukle(eski_ad)["nesneler"], yukle(yeni_ad)["nesneler"]
    tablolar, listeli = izlenen()

    def izlenen_mi(ad: str, n: dict) -> bool:
        return ad.upper() in listeli or (n.get("tablo") or "").upper() in tablolar

    degisen = sorted(a for a in e.keys() & y.keys() if e[a]["imza"] != y[a]["imza"])
    eklenen = sorted(y.keys() - e.keys())
    kalkan = sorted(e.keys() - y.keys())
    durum = sorted(a for a in e.keys() & y.keys() if e[a].get("kapali") != y[a].get("kapali"))

    satir = [f"# Nesne farkı: {eski_ad} → {yeni_ad}", "",
             f"Değişen {len(degisen)}, eklenen {len(eklenen)}, kaldırılan {len(kalkan)}, etkin/devre dışı değişen {len(durum)}.", ""]

    def blok(baslik: str, adlar: list[str], kaynak: dict, sadece_izlenen: bool) -> None:
        secili = [a for a in adlar if izlenen_mi(a, kaynak[a]) == sadece_izlenen]
        if not secili:
            return
        satir.extend([f"## {baslik}", "", "| Nesne | Tür | Tablo | Not |", "|---|---|---|---|"])
        for a in secili:
            n = kaynak[a]
            not_ = ""
            if a in e and a in y:
                not_ = f"{e[a]['imza']} → {y[a]['imza']}"
            yaz = yazdigi_tablolar(n.get("tanim"), tablolar)
            if yaz:
                not_ += ("; " if not_ else "") + "yazdığı: " + ", ".join(yaz)
            satir.append(f"| `{a}` | {n['tur']} | {n.get('tablo') or ''} | {not_} |")
        satir.append("")

    for izl in (True, False):
        ek = "İZLENEN" if izl else "Diğer"
        blok(f"{ek}: değişen", degisen, y, izl)
        blok(f"{ek}: eklenen", eklenen, y, izl)
        blok(f"{ek}: kaldırılan", kalkan, e, izl)
    if durum:
        satir.extend(["## Etkin/devre dışı durumu değişen trigger'lar", ""])
        satir += [f"- `{a}`: kapali {e[a]['kapali']} → {y[a]['kapali']}" for a in durum]
        satir.append("")

    # trigger'ın yerine prosedür: izlenen tabloya yazan yeni/değişen SP'ler
    aday = [a for a in eklenen + degisen if y[a]["tur"] == "prosedur" and yazdigi_tablolar(y[a]["tanim"], tablolar)]
    if aday:
        satir.extend(["## İzlenen tablolara yazan yeni/değişen prosedürler", "",
                      "Trigger'ların işini devralmış olabilir; tanımı okunmalı (`goster`).", ""])
        satir += [f"- `{a}` ({'yeni' if a in eklenen else 'değişti'}): " + ", ".join(yazdigi_tablolar(y[a]['tanim'], tablolar)) for a in aday]
        satir.append("")
    metin = "\n".join(satir)
    if md:
        Path(md).write_text(metin, encoding="utf-8")
        print(md)
    else:
        print(metin)


def goster(ad: str, nesne: str, eski: str | None) -> None:
    y = yukle(ad)["nesneler"]
    if nesne not in y:
        sys.exit(f"{nesne} {ad} kaydında yok")
    if not eski:
        print(y[nesne]["tanim"])
        return
    e = yukle(eski)["nesneler"]
    onceki = e.get(nesne, {}).get("tanim", "")
    for s in difflib.unified_diff(onceki.splitlines(), y[nesne]["tanim"].splitlines(), eski, ad, lineterm="", n=2):
        print(s)


def main() -> None:
    p = argparse.ArgumentParser()
    a = p.add_subparsers(dest="kom", required=True)
    s = a.add_parser("al"); s.add_argument("ad"); s.add_argument("--sunucu", default=r"PC\MASTER"); s.add_argument("--db", default="Verim_1")
    s = a.add_parser("fark"); s.add_argument("eski"); s.add_argument("yeni"); s.add_argument("--md")
    s = a.add_parser("goster"); s.add_argument("ad"); s.add_argument("nesne"); s.add_argument("--eski")
    g = p.parse_args()
    if g.kom == "al":
        al(g.ad, g.sunucu, g.db)
    elif g.kom == "fark":
        fark(g.eski, g.yeni, g.md)
    else:
        goster(g.ad, g.nesne, g.eski)


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
