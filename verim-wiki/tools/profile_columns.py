"""
Kolon profilleme — her veritabanında her tablonun her kolonu için:
  * doluluk (NULL / boş / sıfır olmayan kayıt oranı)  -> tüm tablo (çok büyük tablolarda en yeni N kayıt)
  * min / max (sayı ve tarih kolonları)
  * örneklemde farklı değer sayısı ve en sık değerler -> en yeni 5000 kayıt
Amaç: OZELKOD3, ACIKLAMA gibi kolonların sektöre göre NE İÇİN kullanıldığını veriden görmek.

GÜVENLİK
  * Sadece SELECT çalıştırır.
  * Parola / token / anahtar kolonları HİÇ okunmaz (SECRET_COL).
  * Kişi/firma adı, telefon, e-posta, TC/VKN, adres, IBAN gibi değerler maskelenir (mask_value).

Kullanım:
  set VERIM_TEST_SQL_PASSWORD=...
  .venv\\Scripts\\python.exe -I tools\\profile_columns.py                 # tüm firma DB'leri
  .venv\\Scripts\\python.exe -I tools\\profile_columns.py test-verim3     # tek kaynak
Önkoşul: tools/Export-VerimSchema.ps1 ile data/raw/<key>/schema.json üretilmiş olmalı.
"""
from __future__ import annotations

import datetime as dt
import decimal
import json
import os
import re
import sys
import time
from collections import Counter
from pathlib import Path

import pyodbc

ROOT = Path(__file__).resolve().parent.parent
FULL_SCAN_LIMIT = 300_000      # bundan büyük tablolarda doluluk en yeni N kayıttan hesaplanır
SAMPLE_ROWS = 5_000            # en sık değerler için örneklem
TOP_N = 8
MAX_VALUE_LEN = 60

# Profili anlamsız / çok büyük log tabloları
SKIP_TABLES = re.compile(r"^(__SQLLOG|__SQLHATALARI|TMP|EDITTEMP|MEMTABLE\d*|MemTab|__APILogs|__EFMigrationsHistory|__AspNet.*|DataDiff\d*)$", re.I)
# Asla okunmayacak kolonlar
SECRET_COL = re.compile(r"(PAROLA|PASSWORD|PASS$|WEBPASS|SIFRE|ŞIFRE|TOKEN|SECRET|APIKEY|API_KEY|MENSUPKEY|SMTPPAROLA|^KEY$|LOGOSU|KASESI)", re.I)
# Değer örneği hiç tutulmayacak kolonlar: entegrasyon kimlikleri (kullanıcı adı alanında API anahtarı tutulabiliyor),
# bağlantı bilgileri. Doluluk yüzdesi yine hesaplanır.
CREDENTIAL_COL = re.compile(
    r"(USER|KULLANICIADI|CLIENTID|SUPPLIERID|SELLERID|MERCHANTID|VENDORID|UYEKODU|APPKEY|CONSUMERKEY|ROLENAME|ROLEPASS|"
    r"DATASOURCE|INITIALCATALOG|CONNECTION|FTP|SUNUCU|SERVER|WEBSITESIIP|^IP$|KEY$|PASS|TOKEN|SECRET|"
    r"MAGAZAID|TEKILISLETMEID|PROVIDER|SMTP|HOSTNAME|DATABASENAME|CLIENTNAME|SIFRE|PAROLA|PWD)", re.I)
# Ayar/entegrasyon tabloları: hiçbir metin değer örneği tutulmaz.
CREDENTIAL_TABLE = re.compile(r"(^__(?!SECENEKLER$)\w*SECENEKLER$|^WEBSECENEK$|_AYAR$|^__SENKRON$|^__XML$|^EFATURAAYAR|^SMSAYAR|^MAILAYAR)", re.I)


def is_credential(table: str, col: str) -> bool:
    return bool(CREDENTIAL_TABLE.search(table) or CREDENTIAL_COL.search(col))
# Değeri maskelenecek kolonlar (kişi/firma kimliği, iletişim, adres)
PII_COL = re.compile(
    r"(TCNO|TC_NO|TCKN|KIMLIK|^VNO$|^WEB$|WEBADRES|VERGINO|VKN|TELEFON|^TEL\d?$|CEP\d?$|GSM|FAX|MAIL|ADRES|ADRESI|POSTAKODU|"
    r"HESAPADI|CARIADI|ADISOYADI|ADI_SOYADI|^ADI$|SOYADI|UNVAN|ILGILI|BABAADI|DOGUM|IBAN|HESAPNO|KARTNO|"
    r"MUSTERIADI|ALICI|TESLIMALAN|SURUCU|PLAKA|KONUM|ENLEM|BOYLAM|BINANO|KAPINO|NOTLAR|"
    r"BORCLU|KESIDECI|CIRANTA|GORUSEN|GORUSULEN|^ACIKLAMA[23]$|GOREVSAHIBI|SOFOR|KISAADI|PLASIYERADI|^KULLANICI$|KASAADI|PERSONELADI|GARSONADI|KURYEADI)", re.I)

STRING_TYPES = {"char", "varchar", "nchar", "nvarchar", "sysname"}
TEXT_TYPES = {"text", "ntext", "xml"}
NUM_TYPES = {"int", "bigint", "smallint", "tinyint", "decimal", "numeric", "money", "smallmoney", "float", "real"}
DATE_TYPES = {"datetime", "smalldatetime", "date", "datetime2", "datetimeoffset", "time"}
BIN_TYPES = {"image", "varbinary", "binary", "timestamp", "rowversion", "geography", "geometry", "hierarchyid", "sql_variant"}

RE_EMAIL = re.compile(r"[\w.+-]+@[\w-]+\.[\w.]+")
RE_LONGNUM = re.compile(r"\d{7,}")
RE_IBAN = re.compile(r"TR\d{2}[\d ]{10,}", re.I)
# Rastgele erişim kodu/token benzeri değer: ayırıcısız, büyük + küçük harf + rakam karışık, 5+ ardışık küçük harf (kelime) yok.
RE_TOKEN = re.compile(r"^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?!.*[a-z]{5})[A-Za-z0-9]{8,64}$")
# Boşluk/tire/parantezle bölünmüş telefon numaraları (en az 10 rakam): "0553 908 38 48"
RE_SPACED_PHONE = re.compile(r"(?<![\d.])(?:\+?90[\s-]?)?\(?0?\d{3}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}(?![\d.])")


def q(name: str) -> str:
    return "[" + name.replace("]", "]]") + "]"


def mask_value(v: str, pii: bool) -> str:
    if pii:
        v = v.strip()
        if not v:
            return v
        if RE_EMAIL.fullmatch(v):
            return "***@***"
        if re.fullmatch(r"[\d\s()+-]{7,}", v):
            return f"[{len(re.sub(r'\D', '', v))} haneli numara]"
        return " ".join(w[:2] + "***" for w in v.split()[:4])
    if RE_TOKEN.match(v.strip()):
        return "[kod]"
    v = RE_EMAIL.sub("***@***", v)
    v = RE_IBAN.sub("TR**…", v)
    v = RE_SPACED_PHONE.sub(lambda m: f"[{len(re.sub(r'\D', '', m.group()))} haneli numara]", v)
    v = RE_LONGNUM.sub(lambda m: f"[{len(m.group())} hane]", v)
    return v


def norm(v):
    if v is None:
        return None
    if isinstance(v, bool):
        return int(v)
    if isinstance(v, decimal.Decimal):
        v = v.normalize()
        return int(v) if v == v.to_integral_value() else float(v)
    if isinstance(v, (dt.datetime, dt.date, dt.time)):
        return v.isoformat()[:19]
    if isinstance(v, bytes):
        return None
    if isinstance(v, str):
        v = v.rstrip()
        return v[:MAX_VALUE_LEN] + ("…" if len(v) > MAX_VALUE_LEN else "")
    return v


def connect(cfg: dict, src: dict) -> pyodbc.Connection:
    srv = cfg["servers"][src["server"]]
    cs = (f"DRIVER={{ODBC Driver 18 for SQL Server}};SERVER={srv['server']};DATABASE={src['db']};"
          "Encrypt=no;TrustServerCertificate=yes;APP=verim-wiki-profile;")
    if srv["auth"] == "windows":
        cs += "Trusted_Connection=yes;"
    else:
        pwd = os.environ.get(srv["passwordEnv"])
        if not pwd:
            sys.exit(f"Ortam değişkeni {srv['passwordEnv']} tanımlı değil")
        cs += f"UID={srv['user']};PWD={pwd};"
    conn = pyodbc.connect(cs, timeout=15, readonly=True)
    conn.timeout = 600
    # varchar (Turkish_CI_AS / cp1254) kolonları sürücü UTF-16'ya çevirsin; tanımsız baytlarda patlamaz
    conn.setdecoding(pyodbc.SQL_CHAR, encoding="utf-16le", ctype=pyodbc.SQL_WCHAR)
    conn.setdecoding(pyodbc.SQL_WCHAR, encoding="utf-16le")
    return conn


def fill_expr(col: str, typ: str) -> list[tuple[str, str]]:
    c = q(col)
    if typ in STRING_TYPES:
        return [("filled", f"SUM(CASE WHEN LEN(LTRIM({c}))>0 THEN 1 ELSE 0 END)")]
    if typ in TEXT_TYPES:
        return [("filled", f"SUM(CASE WHEN DATALENGTH({c})>0 THEN 1 ELSE 0 END)")]
    if typ == "bit":
        return [("filled", f"SUM(CASE WHEN {c}=1 THEN 1 ELSE 0 END)"), ("notnull", f"COUNT({c})")]
    if typ in NUM_TYPES:
        return [("filled", f"SUM(CASE WHEN {c}<>0 THEN 1 ELSE 0 END)"), ("notnull", f"COUNT({c})"),
                ("min", f"MIN({c})"), ("max", f"MAX({c})")]
    if typ in DATE_TYPES:
        return [("filled", f"COUNT({c})"), ("min", f"MIN({c})"), ("max", f"MAX({c})")]
    if typ in BIN_TYPES:
        if typ in ("timestamp", "rowversion"):
            return []
        return [("filled", f"SUM(CASE WHEN DATALENGTH({c})>0 THEN 1 ELSE 0 END)")]
    return [("filled", f"COUNT({c})")]


def profile_db(cfg: dict, src: dict) -> dict:
    schema = json.loads((ROOT / "data" / "raw" / src["key"] / "schema.json").read_text(encoding="utf-8"))
    rows = {r["table"]: r["rows"] for r in schema["row_counts"]}
    tables = {o["name"] for o in schema["objects"] if o["type"] == "U"}
    cols: dict[str, list[dict]] = {}
    for c in schema["columns"]:
        if c["object"] in tables:
            cols.setdefault(c["object"], []).append(c)
    pk = {}
    for ix in schema["indexes"]:
        if ix["is_primary_key"] and ix["columns"] and "," not in ix["columns"]:
            pk[ix["table"]] = ix["columns"].replace(" DESC", "")
    for t, cl in cols.items():  # PK yoksa identity kolonu
        if t not in pk:
            ident = [c["name"] for c in cl if c["is_identity"]]
            if ident:
                pk[t] = ident[0]

    conn = connect(cfg, src)
    cur = conn.cursor()
    out = {"source": src, "profiled_at": dt.datetime.now().isoformat(timespec="seconds"),
           "settings": {"full_scan_limit": FULL_SCAN_LIMIT, "sample_rows": SAMPLE_ROWS}, "tables": {}}
    todo = sorted(t for t in tables if rows.get(t, 0) > 0 and not SKIP_TABLES.match(t))
    for i, t in enumerate(todo, 1):
        n = rows[t]
        cl = [c for c in cols.get(t, []) if not SECRET_COL.search(c["name"])]
        order = f" ORDER BY {q(pk[t])} DESC" if t in pk else ""
        big = n > FULL_SCAN_LIMIT
        src_sql = f"(SELECT TOP {FULL_SCAN_LIMIT} * FROM {q(t)}{order}) x" if big else f"{q(t)} x"
        exprs, keys = ["COUNT(*)"], []
        for c in cl:
            for k, e in fill_expr(c["name"], c["type"]):
                exprs.append(e)
                keys.append((c["name"], k))
        tinfo = {"rows": n, "fill_basis": FULL_SCAN_LIMIT if big else n, "pk": pk.get(t), "columns": {}}
        try:
            cur.execute(f"SELECT {', '.join(exprs)} FROM {src_sql}")
            r = cur.fetchone()
            basis = r[0] or 0
            tinfo["fill_basis"] = basis
            for (cname, k), v in zip(keys, r[1:]):
                tinfo["columns"].setdefault(cname, {})[k] = norm(v)
            for c in cl:
                ci = tinfo["columns"].setdefault(c["name"], {})
                ci["type"] = c["type"]
                if "filled" in ci and basis:
                    ci["filled_pct"] = round(100.0 * (ci["filled"] or 0) / basis, 1)
            # örneklem: en sık değerler
            sample_cols = [c for c in cl if c["type"] not in BIN_TYPES and c["type"] not in TEXT_TYPES]
            if sample_cols:
                sel = ", ".join(q(c["name"]) for c in sample_cols)
                cur.execute(f"SELECT TOP {SAMPLE_ROWS} {sel} FROM {q(t)}{order}")
                data = cur.fetchall()
                for j, c in enumerate(sample_cols):
                    name = c["name"]
                    vals = [norm(row[j]) for row in data]
                    vals = [v for v in vals if v not in (None, "", 0)]
                    ci = tinfo["columns"][name]
                    ci["sample_n"] = len(data)
                    ci["sample_distinct"] = len(set(vals))
                    is_key = name.upper().endswith(("_ID", "_FID")) or name == pk.get(t)
                    if vals and not is_key and c["type"] not in DATE_TYPES and not is_credential(t, name):
                        pii = bool(PII_COL.search(name))
                        if pii or c["type"] in STRING_TYPES:
                            vals = [mask_value(v, pii) if isinstance(v, str) else v for v in vals]
                        ci["top"] = [[v, cnt] for v, cnt in Counter(vals).most_common(TOP_N)]
                        if pii:
                            ci["masked"] = True
        except pyodbc.Error as ex:
            tinfo["error"] = str(ex)[:300]
        out["tables"][t] = tinfo
        if i % 25 == 0:
            print(f"  {src['key']}: {i}/{len(todo)}", flush=True)
    conn.close()
    return out


def main() -> None:
    cfg = json.loads((ROOT / "config" / "sources.json").read_text(encoding="utf-8"))
    keys = sys.argv[1:]
    for src in cfg["databases"]:
        if keys and src["key"] not in keys:
            continue
        if not (ROOT / "data" / "raw" / src["key"] / "schema.json").exists():
            print(f"[{src['key']}] schema.json yok, atlandı")
            continue
        t0 = time.time()
        res = profile_db(cfg, src)
        dest = ROOT / "data" / "profile" / f"{src['key']}.json"
        dest.write_text(json.dumps(res, ensure_ascii=False, indent=0, default=str), encoding="utf-8")
        errs = sum(1 for t in res["tables"].values() if "error" in t)
        print(f"[{src['key']}] {len(res['tables'])} tablo profillendi, hata={errs}, {time.time()-t0:.0f} sn")


if __name__ == "__main__":
    main()
