"""Aynı müşterinin iki zamandaki yedeğini (aynı yerel SQL Server'da iki ayrı veritabanı) karşılaştırır.

Amaç: hangi işlemin hangi tabloya/kolona yazdığını veriden görmek ([veri karşılaştırması] soruları).
Yalnız SELECT çalıştırır; iki veritabanını sunucu tarafında birincil anahtarla eşleştirir.

Çıktı: data/compare/<ad>.json
  tablo başına: eski/yeni satır sayısı, yeni / silinen / değişen satır sayısı,
  değişen satırlarda kolon başına kaç satırın değiştiği ve maskeli örnek geçişler (eski → yeni),
  yeni satırların kimlik aralığı ve (varsa) tarih kolonlarının aralığı.

Kullanım:
  .venv/Scripts/python.exe -I tools/compare_snapshots.py <eski_db> <yeni_db> <ad> [--max-rows 3000000]
"""
from __future__ import annotations

import argparse
import json
import sys
import time
from pathlib import Path

import pyodbc

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

sys.path.insert(0, str(Path(__file__).resolve().parent))
from profile_columns import PII_COL, is_credential, mask_value  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
CS = "DRIVER={ODBC Driver 18 for SQL Server};SERVER=.;Trusted_Connection=yes;TrustServerCertificate=yes;"
SKIP_TYPES = {"text", "ntext", "image", "xml", "geography", "geometry", "hierarchyid", "sql_variant", "timestamp", "rowversion", "varbinary", "binary"}
DATE_TYPES = {"date", "datetime", "datetime2", "smalldatetime"}


def q(cur, sql, *p):
    cur.execute(sql, *p)
    return cur.fetchall()


def qi(name: str) -> str:
    return "[" + name.replace("]", "]]") + "]"


def table_meta(cur, db):
    rows = q(cur, f"""
        SELECT t.name, c.name, ty.name, c.column_id,
               CASE WHEN ic.column_id IS NOT NULL THEN ic.key_ordinal END
        FROM {qi(db)}.sys.tables t
        JOIN {qi(db)}.sys.columns c ON c.object_id = t.object_id
        JOIN {qi(db)}.sys.types ty ON ty.user_type_id = c.user_type_id
        LEFT JOIN {qi(db)}.sys.indexes i ON i.object_id = t.object_id AND i.is_primary_key = 1
        LEFT JOIN {qi(db)}.sys.index_columns ic ON ic.object_id = t.object_id AND ic.index_id = i.index_id AND ic.column_id = c.column_id
        WHERE t.is_ms_shipped = 0""")
    meta = {}
    for t, c, ty, cid, ko in rows:
        m = meta.setdefault(t, {"cols": [], "pk": {}})
        m["cols"].append((cid, c, ty))
        if ko:
            m["pk"][ko] = c
    for m in meta.values():
        m["cols"].sort()
        m["cols"] = [(c, ty) for _, c, ty in m["cols"]]
        m["pk"] = [m["pk"][k] for k in sorted(m["pk"])]
    counts = dict(q(cur, f"""SELECT t.name, SUM(p.rows) FROM {qi(db)}.sys.tables t
        JOIN {qi(db)}.sys.partitions p ON p.object_id = t.object_id AND p.index_id IN (0, 1) GROUP BY t.name"""))
    return meta, counts


def differs(c: str) -> str:
    """İki taraftaki değer farklı mı (NULL ↔ değer dahil). NOT (a = b ...) kalıbı NULL'da UNKNOWN döndüğü için kullanılmaz."""
    a, b = f"a.{qi(c)}", f"b.{qi(c)}"
    return f"({a} <> {b} OR ({a} IS NULL AND {b} IS NOT NULL) OR ({a} IS NOT NULL AND {b} IS NULL))"


def sample_val(table, col, v):
    if v is None:
        return None
    if is_credential(table, col):
        return "***"
    s = v.isoformat()[:19] if hasattr(v, "isoformat") else str(v)
    return mask_value(s, bool(PII_COL.search(col)))[:60]


def compare_table(cur, old, new, t, mo, mn, n_old, n_new, max_rows):
    res = {"satir_eski": int(n_old or 0), "satir_yeni": int(n_new or 0)}
    pk = mo["pk"]
    if not pk or pk != mn["pk"]:
        res["not"] = "birincil anahtar yok/farklı: yalnız satır sayısı"
        return res
    on = " AND ".join(f"a.{qi(c)} = b.{qi(c)}" for c in pk)
    a_null = f"a.{qi(pk[0])} IS NULL"
    b_null = f"b.{qi(pk[0])} IS NULL"
    old_cols = {c: ty for c, ty in mo["cols"]}
    common = [(c, ty) for c, ty in mn["cols"] if c in old_cols and ty not in SKIP_TYPES and old_cols[c] not in SKIP_TYPES]
    res["yeni_kolonlar"] = [c for c, _ in mn["cols"] if c not in old_cols]
    res["silinen_kolonlar"] = [c for c, _ in mo["cols"] if c not in {x for x, _ in mn["cols"]}]
    big = max(res["satir_eski"], res["satir_yeni"]) > max_rows
    if big and len(pk) == 1:
        # Büyük tablo: yalnız anahtar aralığına göre yeni/silinen
        r = q(cur, f"SELECT MAX({qi(pk[0])}) FROM {qi(old)}.dbo.{qi(t)}")[0][0]
        res["yeni"] = q(cur, f"SELECT COUNT(*) FROM {qi(new)}.dbo.{qi(t)} WHERE {qi(pk[0])} > ?", r)[0][0] if r is not None else res["satir_yeni"]
        res["not"] = f"büyük tablo (> {max_rows}): yalnız anahtar > eski en büyük anahtar sayıldı"
        return res
    if big:
        res["not"] = "büyük tablo, bileşik anahtar: yalnız satır sayısı"
        return res
    diff_expr = " OR ".join(differs(c) for c, _ in common if c not in pk) or "1 = 0"
    base = f"FROM {qi(old)}.dbo.{qi(t)} a FULL OUTER JOIN {qi(new)}.dbo.{qi(t)} b ON {on}"
    r = q(cur, f"""SELECT SUM(CASE WHEN {a_null} THEN 1 ELSE 0 END),
                          SUM(CASE WHEN {b_null} THEN 1 ELSE 0 END),
                          SUM(CASE WHEN {a_null} OR {b_null} THEN 0 WHEN {diff_expr} THEN 1 ELSE 0 END) {base}""")[0]
    res["yeni"], res["silinen"], res["degisen"] = (int(x or 0) for x in r)
    if len(pk) == 1 and res["yeni"]:
        mn_, mx_ = q(cur, f"SELECT MIN(b.{qi(pk[0])}), MAX(b.{qi(pk[0])}) {base} WHERE {a_null}")[0]
        res["yeni_anahtar"] = [str(mn_), str(mx_)]
    if res["yeni"]:
        dates = [c for c, ty in mn["cols"] if ty in DATE_TYPES][:4]
        if dates:
            sel = ", ".join(f"MIN(b.{qi(c)}), MAX(b.{qi(c)})" for c in dates)
            r = q(cur, f"SELECT {sel} {base} WHERE {a_null}")[0]
            res["yeni_tarih"] = {c: [sample_val(t, c, r[2 * i]), sample_val(t, c, r[2 * i + 1])] for i, c in enumerate(dates)}
    if res["degisen"]:
        cols = [c for c, _ in common if c not in pk]
        per = {}
        for i in range(0, len(cols), 60):  # SQL ifade sınırı için parça parça
            part = cols[i:i + 60]
            sel = ", ".join(f"SUM(CASE WHEN {differs(c)} THEN 1 ELSE 0 END)" for c in part)
            r = q(cur, f"SELECT {sel} {base} WHERE NOT ({a_null} OR {b_null})")[0]
            per.update({c: int(n or 0) for c, n in zip(part, r) if n})
        ch = {}
        for c, n in sorted(per.items(), key=lambda x: -x[1]):
            ex = q(cur, f"""SELECT TOP 3 a.{qi(c)}, b.{qi(c)}, COUNT(*) {base}
                WHERE NOT ({a_null} OR {b_null}) AND {differs(c)}
                GROUP BY a.{qi(c)}, b.{qi(c)} ORDER BY COUNT(*) DESC""")
            ch[c] = {"satir": n, "ornek": [[sample_val(t, c, x), sample_val(t, c, y), k] for x, y, k in ex]}
        res["degisen_kolonlar"] = ch
    return res


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("eski")
    ap.add_argument("yeni")
    ap.add_argument("ad")
    ap.add_argument("--max-rows", type=int, default=3_000_000)
    a = ap.parse_args()
    con = pyodbc.connect(CS, autocommit=True)
    cur = con.cursor()
    t0 = time.time()
    mo, co = table_meta(cur, a.eski)
    mn, cn = table_meta(cur, a.yeni)
    out = {"eski": a.eski, "yeni": a.yeni, "olusturma": time.strftime("%Y-%m-%d %H:%M"),
           "yeni_tablolar": sorted(set(mn) - set(mo)), "silinen_tablolar": sorted(set(mo) - set(mn)), "tablolar": {}}
    for t in sorted(set(mo) & set(mn)):
        try:
            r = compare_table(cur, a.eski, a.yeni, t, mo[t], mn[t], co.get(t), cn.get(t), a.max_rows)
        except pyodbc.Error as e:
            r = {"hata": str(e)[-200:]}
        if r.get("yeni") or r.get("silinen") or r.get("degisen") or r.get("hata") or r.get("satir_eski") != r.get("satir_yeni") \
                or r.get("yeni_kolonlar") or r.get("silinen_kolonlar"):
            out["tablolar"][t] = r
    dst = ROOT / "data" / "compare" / f"{a.ad}.json"
    dst.parent.mkdir(parents=True, exist_ok=True)
    dst.write_text(json.dumps(out, ensure_ascii=False, indent=1, default=str), encoding="utf-8")
    print(f"{len(out['tablolar'])} tabloda fark, {time.time() - t0:.0f} sn → {dst.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
