"""
Wiki üretici: data/raw (şema) + data/profile (kolon istatistikleri) + notes/ (elle yazılan açıklamalar)
=> docs/ref/** (otomatik sayfalar, ELLE DÜZENLENMEZ) + data/catalog/*.json (makine okunur katalog)

Çalıştırma:  .venv\\Scripts\\python.exe -I tools\\build_wiki.py
Sonra:       .venv\\Scripts\\mkdocs.exe serve      (http://127.0.0.1:8000)

Elle yazılan katman: notes/<firma|sistem>/<NESNE_ADI>.md  (YAML ön bilgi + Markdown gövde) — bkz. notes/README.md
"""
from __future__ import annotations

import datetime as dt
import hashlib
import json
import re
import shutil
from collections import defaultdict
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
REF = DOCS / "ref"
CATALOG = ROOT / "data" / "catalog"
NOTES = ROOT / "notes"

TYPE_INFO = {
    "U": ("tablo", "tablolar", "Tablo"),
    "V": ("view", "viewler", "View"),
    "P": ("prosedur", "prosedurler", "Stored Procedure"),
    "TR": ("trigger", "triggerlar", "Trigger"),
    "FN": ("fonksiyon", "fonksiyonlar", "Skaler Fonksiyon"),
    "IF": ("fonksiyon", "fonksiyonlar", "Inline Tablo Fonksiyonu"),
    "TF": ("fonksiyon", "fonksiyonlar", "Tablo Fonksiyonu"),
}
SECTIONS = [("tablolar", "Tablolar"), ("viewler", "View'lar"), ("prosedurler", "Stored Procedure'ler"),
            ("triggerlar", "Trigger'lar"), ("fonksiyonlar", "Fonksiyonlar")]
KIND_TITLE = {"firma": "Firma Veritabanı (Verim_N)", "sistem": "Sistem Veritabanı (VerimSQL)"}
DURUM_ICON = {"yok": "⬜", "taslak": "✏️", "incelendi": "🔍", "onaylandi": "✅"}
GENERIC_COL = re.compile(r"^(OZELKOD\d*|OZELKOD\d*_FID|OzelKod\d*_FID|ACIKLAMA\d*|EKALAN\d*|EKACIKLAMA|EKFIYAT\d*|DigerBilgiler.*|"
                         r"Miktar[2-4]|ISLEMKODU|IslemKodu|DURUMKODU|DurumKodu|GRUBU|SATICIADI|ONAY|EkAlan.*|NOTLAR|"
                         r"SECIM|SECILI|Kalite|BarkodBilgisi|URETICIKODU|OemKodu|Renk|Olcu|LOKASYON|KARSILOKASYON|SATIR|SEVIYE|"
                         r"Rota|Muhasebe|DONEM|DONEMNO|TURU|STOKTURU|CARITURU|BELGESERI|BELGENO|ISLEMTIPI)$", re.I)


# ----------------------------------------------------------------- yardımcılar
def safe(name: str) -> str:
    return re.sub(r"[^\w$-]", "_", name)


def type_str(c: dict) -> str:
    t = c["type"]
    ml = c.get("max_length")
    if t in ("varchar", "char", "varbinary", "binary"):
        return f"{t}({'max' if ml == -1 else ml})"
    if t in ("nvarchar", "nchar"):
        return f"{t}({'max' if ml == -1 else ml // 2})"
    if t in ("decimal", "numeric"):
        return f"{t}({c.get('precision')},{c.get('scale')})"
    return t


def def_hash(text: str | None) -> str | None:
    if not text:
        return None
    # Yorumlar, boşluklar, köşeli parantez ve "dbo." farkı yok sayılır: sadece işlevsel farklar sürüm sayılır
    t = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
    t = re.sub(r"--[^\n]*", "", t)
    t = re.sub(r"\bdbo\.", "", re.sub(r"[\[\]]", "", t), flags=re.I)
    t = re.sub(r"\bALTER\b", "CREATE", t, flags=re.I)
    return hashlib.md5(re.sub(r"\s+", "", t).lower().encode("utf-8")).hexdigest()[:10]


def esc(s) -> str:
    if s is None:
        return ""
    return str(s).replace("|", "\\|").replace("\n", " ").replace("\r", " ").replace("<", "&lt;").replace(">", "&gt;")


def fmt_int(n) -> str:
    if n is None:
        return "–"
    return f"{int(n):,}".replace(",", ".")


KOKEN = {"cekirdek": "🟦 Verim çekirdek", "eklenti": "🟧 Yerel geliştirme (`__`)"}
KOKEN_IKON = {"cekirdek": "🟦", "eklenti": "🟧"}


def koken(name: str) -> str:
    """Adı '__' ile başlayan nesneler yerel yazılımcının eklentisidir; diğerleri Verim ERP çekirdeği."""
    return "eklenti" if name.startswith("__") else "cekirdek"


_BULK: dict[str, dict] = {}


def bulk_notes(kind: str) -> dict:
    """notes/<kind>/_toplu/*.yaml — çok sayıda kısa not için {NESNE_ADI: {ozet, durum, kolonlar, govde, tanim_hash}}."""
    if kind not in _BULK:
        d = {}
        for p in sorted((NOTES / kind / "_toplu").glob("*.yaml")):
            for k, v in (yaml.safe_load(p.read_text(encoding="utf-8")) or {}).items():
                v = dict(v or {})
                v["_govde"] = (v.pop("govde", "") or "").strip()
                v["_dosya"] = str(p.relative_to(ROOT)).replace("\\", "/")
                d[k.upper()] = v
        _BULK[kind] = d
    return _BULK[kind]


def read_note(kind: str, name: str) -> dict:
    p = NOTES / kind / f"{safe(name)}.md"
    if not p.exists():
        return dict(bulk_notes(kind).get(name.upper(), {}))
    text = p.read_text(encoding="utf-8")
    meta, body = {}, text
    m = re.match(r"^---\s*\n(.*?)\n---\s*\n?(.*)$", text, re.S)
    if m:
        meta = yaml.safe_load(m.group(1)) or {}
        body = m.group(2)
    meta["_govde"] = body.strip()
    meta["_dosya"] = str(p.relative_to(ROOT)).replace("\\", "/")
    return meta


# ----------------------------------------------------------------- yükleme
def load():
    cfg = json.loads((ROOT / "config" / "sources.json").read_text(encoding="utf-8"))
    mods = yaml.safe_load((ROOT / "config" / "moduller.yaml").read_text(encoding="utf-8"))
    sources = []
    for s in cfg["databases"]:
        rp = ROOT / "data" / "raw" / s["key"] / "schema.json"
        if not rp.exists():
            continue
        s = dict(s)
        s["schema"] = json.loads(rp.read_text(encoding="utf-8-sig"))
        pp = ROOT / "data" / "profile" / f"{s['key']}.json"
        s["profile"] = json.loads(pp.read_text(encoding="utf-8")) if pp.exists() else {"tables": {}}
        s["kind"] = "sistem" if s["rol"] == "sistem" else "firma"
        sources.append(s)
    return cfg, mods, sources


def build_catalog(kind: str, sources: list[dict], mods: dict) -> dict:
    objs: dict[str, dict] = {}
    srcs = [s for s in sources if s["kind"] == kind]
    for s in srcs:
        sch, key = s["schema"], s["key"]
        rows = {r["table"].upper(): r["rows"] for r in sch["row_counts"]}
        for o in sch["objects"]:
            K = o["name"].upper()
            ob = objs.setdefault(K, {
                "name": o["name"], "type": o["type"], "type_desc": o["type_desc"], "kind": kind,
                "presence": {}, "definitions": {}, "columns": {}, "params": [], "parent": None,
                "trigger": {}, "reads": defaultdict(set), "writes": defaultdict(set), "calls": set(),
                "indexes": {}, "fks": [], "deps": set(),
            })
            h = def_hash(o.get("definition"))
            ob["presence"][key] = {"modify_date": o["modify_date"], "create_date": o["create_date"],
                                   "rows": rows.get(K) if o["type"] == "U" else None, "hash": h,
                                   "disabled": o.get("is_disabled")}
            if h:
                d = ob["definitions"].setdefault(h, {"text": o["definition"], "sources": []})
                d["sources"].append(key)
            if o["type"] == "TR":
                ob["parent"] = o.get("parent")
                ob["trigger"] = {"events": o.get("trigger_events"), "instead_of": o.get("is_instead_of_trigger")}
        for c in sch["columns"]:
            ob = objs.get(c["object"].upper())
            if not ob:
                continue
            C = c["name"].upper()
            col = ob["columns"].setdefault(C, {"name": c["name"], "column_id": c["column_id"], "types": {},
                                               "nullable": c["is_nullable"], "identity": c["is_identity"],
                                               "default": c.get("default_value"), "computed": c.get("computed_definition"),
                                               "present": []})
            col["types"][key] = type_str(c)
            col["present"].append(key)
            col["column_id"] = min(col["column_id"], c["column_id"])
        seen_params = set()
        for p in sch["params"]:
            ob = objs.get(p["object"].upper())
            if ob and (p["object"].upper(), p["parameter_id"]) not in seen_params and not any(
                    x["parameter_id"] == p["parameter_id"] for x in ob["params"]):
                ob["params"].append({"id": p["parameter_id"], "parameter_id": p["parameter_id"],
                                     "name": p["name"] or "(dönüş)", "type": type_str(p), "output": p["is_output"]})
                seen_params.add((p["object"].upper(), p["parameter_id"]))
        for ix in sch["indexes"]:
            ob = objs.get(ix["table"].upper())
            if ob:
                ob["indexes"].setdefault(ix["index"], ix)
        for fk in sch["foreign_keys"]:
            ob = objs.get(fk["table"].upper())
            if ob and not any(f["name"] == fk["name"] for f in ob["fks"]):
                ob["fks"].append(fk)
        for u in sch.get("usage", []):
            ob = objs.get(u["referencing"].upper())
            if not ob or not u.get("referenced"):
                continue
            R = u["referenced"].upper()
            if R == ob["name"].upper():
                continue
            if u.get("is_updated"):
                ob["writes"][R].add(u.get("column") or "")
            if u.get("is_selected") or u.get("is_select_all"):
                ob["reads"][R].add(u.get("column") or "")
        for d in sch["dependencies"]:
            ob = objs.get(d["referencing"].upper())
            if ob and d["referenced"]:
                ob["deps"].add(d["referenced"].upper())

    # modül ataması
    rules = [(m["kod"], m["ad"], [re.compile(f"^(?:{p})$", re.I) for p in m["desen"]]) for m in mods["moduller"]]
    mod_names = {m["kod"]: m["ad"] for m in mods["moduller"]}
    mod_names["diger"] = "Diğer / Sınıflandırılmamış"
    mod_names["verimsql"] = "VerimSQL (Sistem)"
    for K, ob in objs.items():
        ob["note"] = read_note(kind, ob["name"])
        ob["calls"] = {R for R in ob["deps"] if R in objs and objs[R]["type"] in ("P", "FN", "IF", "TF")}
        if ob["note"].get("modul"):
            ob["module"] = ob["note"]["modul"]
        elif kind == "sistem":
            ob["module"] = "verimsql"
        else:
            name = ob["parent"] if ob["type"] == "TR" and ob["parent"] else ob["name"]
            ob["module"] = next((kod for kod, _, pats in rules if any(p.match(name) for p in pats)), None) \
                or next((kod for kod, _, pats in rules if any(p.match(ob["name"]) for p in pats)), "diger")
    # tersine ilişkiler
    for K, ob in objs.items():
        ob["readers"], ob["writers"], ob["callers"], ob["triggers"] = set(), set(), set(), []
    for K, ob in objs.items():
        for R in ob["writes"]:
            if R in objs:
                objs[R]["writers"].add(K)
        for R in ob["reads"]:
            if R in objs:
                objs[R]["readers"].add(K)
        for R in ob["calls"]:
            objs[R]["callers"].add(K)
        for R in ob["deps"]:
            if R in objs and objs[R]["type"] in ("U", "V") and R not in ob["reads"] and R not in ob["writes"]:
                ob["reads"][R].add("")
                objs[R]["readers"].add(K)
        if ob["type"] == "TR" and ob["parent"] and ob["parent"].upper() in objs:
            objs[ob["parent"].upper()]["triggers"].append(K)
    # _FID ilişki çıkarımı
    # 1) Kanıt: SQL kodlarındaki  x.Tablo_ID = y.Kolon_FID  eşleşmeleri (tüm kaynaklar, tüm tanımlar)
    tables = {K for K, o in objs.items() if o["type"] == "U"}
    evidence: dict[str, defaultdict] = defaultdict(lambda: defaultdict(int))
    join_re = re.compile(r"\w+\.(\w+?)_ID\s*=\s*\w+\.(\w+_FID\d*)\b|\w+\.(\w+_FID\d*)\s*=\s*\w+\.(\w+?)_ID\b", re.I)
    for ob in objs.values():
        for d in ob["definitions"].values():
            for m in join_re.finditer(d["text"]):
                tgt, col = (m.group(1), m.group(2)) if m.group(1) else (m.group(4), m.group(3))
                if tgt.upper() in tables:
                    evidence[col.upper()][tgt.upper()] += 1
    # 2) Tahmin: kolon adından (Fatura_FID -> FATURA; KarsiKasaKart_FID -> KASAKART, kelime sınırında)
    by_len = sorted(tables, key=len, reverse=True)

    def guess(col_name: str):
        m = re.match(r"^(.*?)\d*_FID\d*$", col_name, re.I)
        if not m:
            return None
        base_o = m.group(1)
        base = base_o.upper()
        if base in tables:
            return base
        for t in by_len:
            if len(t) >= 4 and base.endswith(t):
                st = len(base) - len(t)
                if base_o[st].isupper() or base_o[st - 1] == "_" or base_o.isupper():
                    return t
        return None

    for K, ob in objs.items():
        ob["refs_out"] = []
        if ob["type"] != "U":
            continue
        for C, col in ob["columns"].items():
            if not re.search(r"_FID\d*$", C):
                continue
            ev = evidence.get(C)
            if ev:
                target, how = max(ev.items(), key=lambda kv: kv[1])[0], "SQL kodundan"
            else:
                target, how = guess(col["name"]), "ad kuralından tahmin"
            ob["refs_out"].append({"column": col["name"], "target": target, "kaynak": how if target else None})
    for K, ob in objs.items():
        ob["refs_in"] = []
    for K, ob in objs.items():
        for r in ob["refs_out"]:
            if r["target"] and r["target"] != K:
                objs[r["target"]]["refs_in"].append({"table": K, "column": r["column"]})
    return {"kind": kind, "sources": srcs, "objects": objs, "mod_names": mod_names}


# ----------------------------------------------------------------- sayfa yazımı
class Writer:
    def __init__(self, cat: dict):
        self.cat = cat
        self.kind = cat["kind"]
        self.objs = cat["objects"]
        self.srcs = cat["sources"]
        self.depth = 1  # sayfanın docs/ref/<kind>/ altındaki klasör derinliği (bağlantılar için)

    def path_of(self, K: str) -> str:
        ob = self.objs[K]
        return f"{TYPE_INFO[ob['type']][1]}/{safe(ob['name'])}.md"

    def link(self, K: str, frm_depth: int | None = None) -> str:
        if K not in self.objs:
            return f"`{K}`"
        up = "../" * (self.depth if frm_depth is None else frm_depth)
        return f"[{self.objs[K]['name']}]({up}{self.path_of(K)})"

    def links(self, keys, limit: int = 400) -> str:
        keys = sorted(keys, key=lambda k: self.objs[k]["name"].upper() if k in self.objs else k)
        s = ", ".join(self.link(k) for k in keys[:limit])
        return s + (f" … (+{len(keys) - limit})" if len(keys) > limit else "") if keys else "—"

    def durum(self, ob) -> str:
        n = ob["note"]
        st = n.get("durum") or ("taslak" if n else "yok")
        return st

    def stale(self, ob) -> bool:
        h = ob["note"].get("tanim_hash")
        return bool(h) and h not in ob["definitions"]

    def header(self, ob) -> list[str]:
        n = ob["note"]
        tname = TYPE_INFO[ob["type"]][2]
        st = self.durum(ob)
        L = [f"# {ob['name']}", ""]
        L.append(f"**Tür:** {tname} · **Köken:** {KOKEN[koken(ob['name'])]} · **Modül:** [{self.cat['mod_names'].get(ob['module'], ob['module'])}](../moduller/{ob['module']}.md)"
                 f" · **Belge durumu:** {DURUM_ICON.get(st, '')} {st}")
        L.append("")
        if koken(ob["name"]) == "eklenti":
            L += ['!!! note "Yerel geliştirme (`__`)"',
                  "    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. "
                  "Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.", ""]
        if self.stale(ob):
            L += ['!!! warning "Tanım değişti"',
                  "    Bu açıklama yazıldıktan sonra nesnenin SQL tanımı değişti. Açıklamayı gözden geçirin.", ""]
        if n.get("ozet"):
            L += [f"> {n['ozet']}", ""]
        else:
            L += ["> _Açıklama henüz yazılmadı._", ""]
        return L

    def presence_table(self, ob) -> list[str]:
        L = ["## Veritabanlarındaki durumu", ""]
        variants = {h: chr(65 + i) for i, h in enumerate(sorted(ob["definitions"], key=lambda h: -len(ob["definitions"][h]["sources"])))}
        is_tab = ob["type"] == "U"
        L.append("| Kaynak | Sektör | " + ("Satır | " if is_tab else "Tanım sürümü | ") + "Son değişiklik |")
        L.append("|---|---|---|---|")
        for s in self.srcs:
            p = ob["presence"].get(s["key"])
            if not p:
                L.append(f"| {s['kisa']} | {s['sektor']} | **yok** | |")
                continue
            mid = fmt_int(p["rows"]) if is_tab else variants.get(p["hash"], "–") + (" (devre dışı)" if p.get("disabled") else "")
            L.append(f"| {s['kisa']} | {s['sektor']} | {mid} | {p['modify_date']} |")
        L.append("")
        return L

    def notes_body(self, ob) -> list[str]:
        n = ob["note"]
        L = []
        if n.get("_govde"):
            L += ["## Açıklama", "", n["_govde"], ""]
        if n.get("sorular"):
            L += ["## Açık sorular", ""] + [f"- {q}" for q in n["sorular"]] + [""]
        return L

    def definition_block(self, ob) -> list[str]:
        if not ob["definitions"]:
            return []
        L = ["## SQL tanımı { data-search-exclude }", ""]
        defs = sorted(ob["definitions"].items(), key=lambda kv: -len(kv[1]["sources"]))
        for i, (h, d) in enumerate(defs):
            srcs = ", ".join(next(s["kisa"] for s in self.srcs if s["key"] == k) for k in d["sources"])
            title = f"Sürüm {chr(65 + i)} — {srcs}  (hash {h})"
            L.append(f'??? note "{title}"' if (len(defs) > 1 or len(d["text"]) > 4000) else f'???+ note "{title}"')
            L.append("")
            L.append("    ````sql")
            L += ["    " + line.rstrip() for line in d["text"].replace("\r\n", "\n").split("\n")]
            L.append("    ````")
            L.append("")
        return L

    def usage_block(self, ob) -> list[str]:
        L = []
        def tbl_list(d: dict) -> str:
            items = []
            for K in sorted(d, key=lambda k: self.objs[k]["name"].upper() if k in self.objs else k):
                cols = sorted(c for c in d[K] if c)
                lk = self.link(K)
                items.append(f"- {lk}" + (f" — kolonlar: `{', '.join(cols[:40])}`" + (" …" if len(cols) > 40 else "") if cols else ""))
            return "\n".join(items) if items else "—"
        writes = {k: v for k, v in ob["writes"].items() if k in self.objs and self.objs[k]["type"] == "U"}
        reads = {k: v for k, v in ob["reads"].items() if k in self.objs and self.objs[k]["type"] in ("U", "V") and k not in writes}
        reads_fn = {k for k in ob["reads"] if k in self.objs and self.objs[k]["type"] in ("IF", "TF", "FN")}
        if ob["type"] != "U":
            L += ["## Yazdığı tablolar (INSERT / UPDATE / DELETE)", "", tbl_list(writes), ""]
            L += ["## Okuduğu tablolar / view'lar", "", tbl_list(reads), ""]
            calls = ob["calls"] | reads_fn
            L += ["## Çağırdığı prosedür / fonksiyonlar", "", self.links(calls), ""]
            if ob["callers"] or ob["readers"]:
                L += ["## Bu nesneyi kullananlar", "", self.links(ob["callers"] | ob["readers"]), ""]
        return L

    # ---------------- tablo / view kolonları
    def columns_block(self, ob) -> list[str]:
        is_tab = ob["type"] == "U"
        firm = self.srcs
        cols = sorted(ob["columns"].values(), key=lambda c: c["column_id"])
        ncols = ob["note"].get("kolonlar") or {}
        ncols = {k.upper(): v for k, v in ncols.items()}
        L = ["## Kolonlar", ""]
        hdr = "| # | Kolon | Tip | Null | Açıklama |"
        sep = "|---|---|---|---|---|"
        if is_tab:
            hdr += "".join(f" {s['kisa']} |" for s in firm)
            sep += "---:|" * len(firm)
            L += ['<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi '
                  '(metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>', ""]
        L += [hdr, sep]
        for c in cols:
            tset = set(c["types"].values())
            typ = " / ".join(sorted(tset)) if len(tset) > 1 else next(iter(tset))
            flags = []
            if c["identity"]:
                flags.append("🔑 identity")
            if c["computed"]:
                flags.append("hesaplanan")
            nn = ncols.get(c["name"].upper(), {})
            parts = [esc(nn.get("genel", "") if isinstance(nn, dict) else str(nn))]
            if isinstance(nn, dict) and nn.get("sektor"):
                parts += [f"**{esc(k)}:** {esc(v)}" for k, v in nn["sektor"].items()]
            ref = next((r for r in ob.get("refs_out", []) if r["column"] == c["name"]), None)
            if ref and ref["target"]:
                parts.append(f"→ {self.link(ref['target'])} _({ref['kaynak']})_")
            desc = "<br>".join(p for p in parts if p)
            row = f"| {c['column_id']} | `{c['name']}`{' ' + ' '.join(flags) if flags else ''} | {typ} | {'✓' if c['nullable'] else ''} | {desc} |"
            if is_tab:
                for s in firm:
                    if s["key"] not in c["present"]:
                        row += " – |"
                        continue
                    pt = s["profile"]["tables"].get(ob["name"]) or next(
                        (v for k, v in s["profile"]["tables"].items() if k.upper() == ob["name"].upper()), None)
                    pc = (pt or {}).get("columns", {}).get(c["name"]) if pt else None
                    if pc is None and pt:
                        pc = next((v for k, v in pt["columns"].items() if k.upper() == c["name"].upper()), None)
                    if not pc or pc.get("filled_pct") is None:
                        row += "  |"
                    else:
                        v = pc["filled_pct"]
                        row += f" {'**' + str(v) + '**' if v >= 50 else ('·' if v == 0 else v)} |"
            L.append(row)
        L.append("")
        return L

    def values_block(self, ob) -> list[str]:
        if ob["type"] != "U":
            return []
        L, any_ = ["## Değer örnekleri (sektöre göre)", "",
                   "<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>", ""], False
        for c in sorted(ob["columns"].values(), key=lambda c: c["column_id"]):
            blocks = []
            for s in self.srcs:
                pt = next((v for k, v in s["profile"]["tables"].items() if k.upper() == ob["name"].upper()), None)
                if not pt:
                    continue
                pc = next((v for k, v in pt["columns"].items() if k.upper() == c["name"].upper()), None)
                if not pc:
                    continue
                if pc.get("top"):
                    vals = "; ".join(f"`{esc(v)}` ({n})" for v, n in pc["top"])
                    blocks.append(f"    | {s['kisa']} | {pc.get('filled_pct', '')}% | {pc.get('sample_distinct', '')} | {vals} |")
                elif pc.get("min") is not None and pc.get("filled"):
                    blocks.append(f"    | {s['kisa']} | {pc.get('filled_pct', '')}% | {pc.get('sample_distinct', '')} | min `{pc['min']}` · max `{pc['max']}` |")
            if blocks:
                any_ = True
                L += [f'??? abstract "{c["name"]}"', "", "    | Kaynak | Dolu | Farklı (örneklem) | Değerler |",
                      "    |---|---:|---:|---|"] + blocks + [""]
        return L if any_ else []

    def relations_block(self, ob) -> list[str]:
        L = ["## İlişkiler", ""]
        outs = [r for r in ob["refs_out"]]
        ins = ob["refs_in"]
        if ob["fks"]:
            L += ["**Tanımlı foreign key'ler:**", ""] + [
                f"- `{f['column']}` → {self.link(f['ref_table'].upper())}.`{f['ref_column']}` ({f['on_delete']})" for f in ob["fks"]] + [""]
        L += ["**Bu tablodan çıkan referanslar (`_FID`):**", ""]
        L += [f"- `{r['column']}` → " + (f"{self.link(r['target'])} _({r['kaynak']})_" if r["target"] else "❓ _hedef bulunamadı_") for r in outs] or ["—"]
        L += ["", f"**Bu tabloya referans veren tablolar ({len(ins)}):**", ""]
        L += [f"- {self.link(r['table'])}.`{r['column']}`" for r in sorted(ins, key=lambda r: (r['table'], r['column']))] or ["—"]
        L.append("")
        edges = [(ob["name"], self.objs[r["target"]]["name"], r["column"]) for r in outs if r["target"]] + \
                [(self.objs[r["table"]]["name"], ob["name"], r["column"]) for r in ins]
        if 0 < len(edges) <= 30:
            nid = {}
            def node(n):
                if n not in nid:
                    nid[n] = f"n{len(nid)}"
                return nid[n]
            L += ['??? info "İlişki diyagramı"', "", "    ```mermaid", "    graph LR"]
            for a, b, col in edges:
                L.append(f'    {node(a)}["{a}"] -->|{col}| {node(b)}["{b}"]')
            L += [f"    style {node(ob['name'])} fill:#f9d71c,color:#000", "    ```", ""]
        return L

    def table_extra(self, ob) -> list[str]:
        L = []
        if ob["triggers"]:
            L += ["## Trigger'lar", "", "| Trigger | Olaylar | INSTEAD OF |", "|---|---|---|"]
            for K in sorted(ob["triggers"]):
                t = self.objs[K]
                L.append(f"| {self.link(K)} | {t['trigger'].get('events') or ''} | {'✓' if t['trigger'].get('instead_of') else ''} |")
            L.append("")
        if koken(ob["name"]) == "cekirdek":
            ek_trg = sorted(K for K in ob["triggers"] if koken(self.objs[K]["name"]) == "eklenti")
            ek_yaz = sorted(K for K in ob["writers"] if koken(self.objs[K]["name"]) == "eklenti" and self.objs[K]["type"] != "TR")
            if ek_trg or ek_yaz:
                L += ["## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler", "",
                      "<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>", "",
                      f"- **Tabloya eklenmiş `__` trigger'lar ({len(ek_trg)}):** " + self.links(ek_trg),
                      f"- **Tabloya yazan `__` SP/fonksiyonlar ({len(ek_yaz)}):** " + self.links(ek_yaz), ""]
        L += ["## Bu tabloyu kullanan nesneler", "",
              f"**Yazanlar ({len(ob['writers'])}):** " + self.links(ob["writers"]), "",
              f"**Okuyanlar ({len(ob['readers'] - ob['writers'])}):** " + self.links(ob["readers"] - ob["writers"]), ""]
        if ob["indexes"]:
            L += ["## İndeksler", "", "| İndeks | Tür | PK | Unique | Kolonlar | Include |", "|---|---|---|---|---|---|"]
            for ix in ob["indexes"].values():
                L.append(f"| {esc(ix['index'])} | {ix['type_desc']} | {'✓' if ix['is_primary_key'] else ''} | {'✓' if ix['is_unique'] else ''} | {esc(ix['columns'])} | {esc(ix['included'])} |")
            L.append("")
        return L

    def params_block(self, ob) -> list[str]:
        if not ob["params"]:
            return []
        L = ["## Parametreler", "", "| # | Ad | Tip | Çıkış |", "|---|---|---|---|"]
        for p in sorted(ob["params"], key=lambda p: p["parameter_id"]):
            L.append(f"| {p['parameter_id']} | `{p['name']}` | {p['type']} | {'OUTPUT' if p['output'] else ''} |")
        return L + [""]

    def trigger_block(self, ob) -> list[str]:
        t = ob["trigger"]
        parent = ob["parent"]
        return ["## Trigger bilgisi", "",
                f"- **Tablo:** {self.link(parent.upper()) if parent else '—'}",
                f"- **Olaylar:** {t.get('events') or '—'}",
                f"- **Tür:** {'INSTEAD OF' if t.get('instead_of') else 'AFTER'}", ""]

    def page(self, K: str) -> str:
        ob = self.objs[K]
        L = self.header(ob)
        if ob["type"] == "TR":
            L += self.trigger_block(ob)
        L += self.params_block(ob)
        L += self.notes_body(ob)
        if ob["type"] in ("U", "V", "IF", "TF"):
            L += self.columns_block(ob)
        if ob["type"] == "U":
            L += self.relations_block(ob)
            L += self.table_extra(ob)
            L += self.values_block(ob)
        L += self.usage_block(ob)
        L += self.presence_table(ob)
        L += self.definition_block(ob)
        L += ["---", f"<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/{self.kind}/{safe(ob['name'])}.md`</small>", ""]
        return "\n".join(L)

    # ---------------- indeks sayfaları
    def summary_row(self, K: str, depth: int | None = None) -> str:
        ob = self.objs[K]
        st = self.durum(ob)
        oz = esc(ob["note"].get("ozet", ""))[:140]
        row = f"| {DURUM_ICON.get(st, '')} | {KOKEN_IKON[koken(ob['name'])]} | {self.link(K, depth)} | {oz} |"
        if ob["type"] == "U":
            row += "".join(f" {fmt_int(ob['presence'].get(s['key'], {}).get('rows')) if s['key'] in ob['presence'] else '–'} |" for s in self.srcs)
        return row

    def summary_header(self, typ_folder: str) -> list[str]:
        h = "| | Köken | Ad | Özet |"
        sep = "|---|---|---|---|"
        if typ_folder == "tablolar":
            h += "".join(f" {s['kisa']} |" for s in self.srcs)
            sep += "---:|" * len(self.srcs)
        return [h, sep]

    def write_all(self):
        base = REF / self.kind
        for folder, _ in SECTIONS:
            (base / folder).mkdir(parents=True, exist_ok=True)
        (base / "moduller").mkdir(parents=True, exist_ok=True)
        for K in self.objs:
            (base / self.path_of(K)).write_text(self.page(K), encoding="utf-8")
        # tür indeksleri
        for folder, title in SECTIONS:
            keys = [K for K, o in self.objs.items() if TYPE_INFO[o["type"]][1] == folder]
            L = [f"# {title} — {KIND_TITLE[self.kind]}", "", f"Toplam **{len(keys)}** nesne. Satır sayıları her veritabanı için ayrı verilmiştir.", ""]
            by_mod = defaultdict(list)
            for K in keys:
                by_mod[self.objs[K]["module"]].append(K)
            for mod in sorted(by_mod, key=lambda m: self.cat["mod_names"].get(m, m)):
                L += [f"## {self.cat['mod_names'].get(mod, mod)} ({len(by_mod[mod])})", ""] + self.summary_header(folder)
                L += [self.summary_row(K) for K in sorted(by_mod[mod], key=lambda k: self.objs[k]["name"].upper())] + [""]
            (base / folder / "index.md").write_text("\n".join(L), encoding="utf-8")
        # modül sayfaları
        mods = defaultdict(list)
        for K, o in self.objs.items():
            mods[o["module"]].append(K)
        ML = [f"# Modüller — {KIND_TITLE[self.kind]}", "", "| Modül | Tablo | View | SP | Trigger | Fonksiyon | Belgelenen |", "|---|---:|---:|---:|---:|---:|---:|"]
        for mod in sorted(mods, key=lambda m: self.cat["mod_names"].get(m, m)):
            keys = mods[mod]
            cnt = defaultdict(int)
            for K in keys:
                cnt[TYPE_INFO[self.objs[K]["type"]][1]] += 1
            doc = sum(1 for K in keys if self.durum(self.objs[K]) != "yok")
            ML.append(f"| [{self.cat['mod_names'].get(mod, mod)}]({mod}.md) | {cnt['tablolar']} | {cnt['viewler']} | {cnt['prosedurler']} | {cnt['triggerlar']} | {cnt['fonksiyonlar']} | {doc}/{len(keys)} |")
            L = [f"# Modül: {self.cat['mod_names'].get(mod, mod)}", ""]
            mnote = NOTES / self.kind / "_moduller" / f"{mod}.md"
            if mnote.exists():
                L += [mnote.read_text(encoding="utf-8"), ""]
            for folder, title in SECTIONS:
                ks = sorted((K for K in keys if TYPE_INFO[self.objs[K]["type"]][1] == folder), key=lambda k: self.objs[k]["name"].upper())
                if ks:
                    L += [f"## {title} ({len(ks)})", ""] + self.summary_header(folder) + [self.summary_row(K) for K in ks] + [""]
            (base / "moduller" / f"{mod}.md").write_text("\n".join(L), encoding="utf-8")
        (base / "moduller" / "index.md").write_text("\n".join(ML) + "\n", encoding="utf-8")
        # kind ana sayfa
        tot = defaultdict(int)
        for o in self.objs.values():
            tot[TYPE_INFO[o["type"]][1]] += 1
        totk = defaultdict(int)
        for o in self.objs.values():
            totk[(TYPE_INFO[o["type"]][1], koken(o["name"]))] += 1
        L = [f"# {KIND_TITLE[self.kind]}", "", "| Bölüm | Adet | 🟦 Verim çekirdek | 🟧 Yerel geliştirme (`__`) |", "|---|---:|---:|---:|"]
        L += [f"| [{t}]({f}/index.md) | {tot[f]} | {totk[(f, 'cekirdek')]} | {totk[(f, 'eklenti')]} |" for f, t in SECTIONS] + ["| [Modüller](moduller/index.md) | | | |", ""]
        if self.kind == "firma":
            L += ["Köken ayrımı ve çekirdek tablolara kancalanan `__` nesneleri: **[Köken haritası](koken.md)**", ""]
        L += ["## Kaynak veritabanları", "", "| Kısa ad | Sunucu | DB | Sektör | Müşteri | SQL sürümü | Çıkarım |", "|---|---|---|---|---|---|---|"]
        for s in self.srcs:
            m = s["schema"]["meta"]
            L.append(f"| {s['kisa']} | {s['server']} | {s['db']} | {s['sektor']} | {s['musteri']} | {m['product_version']} ({m['compatibility_level']}) | {m['extracted_at']} |")
        if self.kind == "firma":
            L += ["", "- [Sektöre göre farklı kullanılan kolonlar](sektor-kolonlari.md)", "- [Veritabanları arası sürüm farkları](surum-farklari.md)"]
        (base / "index.md").write_text("\n".join(L) + "\n", encoding="utf-8")

    # ---------------- analiz sayfaları
    def sector_columns_page(self):
        """Genel adlı kolonların (OZELKOD, ACIKLAMA, EKALAN…) sektöre göre doluluk ve değerleri."""
        self.depth = 0
        L = ["# Sektöre göre farklı kullanılan kolonlar (aday listesi)", "",
             "Genel amaçlı adı olan kolonlar (OZELKOD*, ACIKLAMA*, EKALAN*, Miktar2-4, ISLEMKODU…) farklı sektörlerde farklı bilgiler için kullanılıyor. "
             "Bu sayfa, **en az bir veritabanında dolu olan** bu tür kolonları ve her sektördeki en sık değerlerini listeler. "
             "Kesin anlam, tablonun notuna (`kolonlar:` → `sektor:`) yazılmalıdır.", ""]
        rows = []
        for K, ob in self.objs.items():
            if ob["type"] != "U":
                continue
            for c in ob["columns"].values():
                if not GENERIC_COL.match(c["name"]):
                    continue
                per = []
                for s in self.srcs:
                    pt = next((v for k, v in s["profile"]["tables"].items() if k.upper() == K), None)
                    pc = next((v for k, v in (pt or {}).get("columns", {}).items() if k.upper() == c["name"].upper()), None)
                    if pc and (pc.get("filled_pct") or 0) > 0:
                        per.append((s, pc))
                if per:
                    rows.append((K, c, per))
        rows.sort(key=lambda r: (-len(r[2]), self.objs[r[0]]["name"], r[1]["column_id"]))
        cur = None
        for K, c, per in sorted(rows, key=lambda r: (self.objs[r[0]]["name"].upper(), r[1]["column_id"])):
            if K != cur:
                L += [f"## {self.link(K)}", ""]
                cur = K
            L += [f"**`{c['name']}`**", "", "| Kaynak | Sektör | Dolu % | En sık değerler |", "|---|---|---:|---|"]
            for s, pc in per:
                vals = "; ".join(f"`{esc(v)}` ({n})" for v, n in (pc.get("top") or [])[:6])
                L.append(f"| {s['kisa']} | {s['sektor']} | {pc.get('filled_pct')} | {vals} |")
            L.append("")
        (REF / self.kind / "sektor-kolonlari.md").write_text("\n".join(L), encoding="utf-8")

    def origin_page(self):
        """Verim çekirdek nesneleri ile yerel geliştirme (__) nesnelerinin ayrımı ve kesişim noktaları."""
        self.depth = 0
        cnt = defaultdict(int)
        for o in self.objs.values():
            cnt[(koken(o["name"]), TYPE_INFO[o["type"]][1])] += 1
        L = ["# Köken haritası: Verim çekirdek ve yerel geliştirme (`__`)", "",
             "- 🟦 **Verim çekirdek**: Verim ERP'nin standart nesneleri (adı `__` ile başlamayanlar). Nispeten daha doğru çalışır.",
             "- 🟧 **Yerel geliştirme**: Adı `__` ile başlayan tablo, trigger, SP, view ve fonksiyonlar; yerel yazılımcı tarafından eklenmiştir "
             "(restoran/POS, pazar yeri, mezbaha, üretim eklentileri…). Çekirdek nesneleri tetikledikleri için hataya daha açıktır.",
             "- ⚠️ Yerel geliştirme bazı durumlarda **çekirdek tabloların boş/kullanılmayan kolonlarını kendi amacı için** kullanmıştır "
             "(ör. `FATURA.PerFatura_FID` = masa, `FATURA.Rota` = vardiya, `STOKKART.OZELKOD3` = buton rengi). Bu yüzden aynı kolon farklı sektörlerde farklı veri taşır: "
             "[Sektöre göre kolonlar](sektor-kolonlari.md).",
             "- ⚠️ Adı çekirdek gibi görünen bazı nesneler de sonradan değiştirilmiş olabilir; müşteriye göre farklı tanımlar için [Sürüm farkları](surum-farklari.md).", "",
             "## Sayılar", "", "| Tür | 🟦 Çekirdek | 🟧 `__` |", "|---|---:|---:|"]
        L += [f"| {t} | {cnt[('cekirdek', f)]} | {cnt[('eklenti', f)]} |" for f, t in SECTIONS]
        L += ["", "## Çekirdek tablolara eklenmiş `__` trigger'lar", "",
              "Bu trigger'lar Verim'in standart tablolarına sonradan eklenmiştir; tabloya yapılan **her** yazmada çekirdek trigger'lara ek olarak çalışırlar.", "",
              "| Çekirdek tablo | `__` trigger | Olaylar |", "|---|---|---|"]
        for K, o in sorted(self.objs.items(), key=lambda kv: ((kv[1]["parent"] or "").upper(), kv[0])):
            if o["type"] == "TR" and koken(o["name"]) == "eklenti" and o["parent"] and koken(o["parent"]) == "cekirdek":
                L.append(f"| {self.link(o['parent'].upper())} | {self.link(K)} | {o['trigger'].get('events') or ''} |")
        L += ["", "## Çekirdek tablolara yazan `__` SP / fonksiyonlar", "", "| Çekirdek tablo | Yazan `__` nesneler |", "|---|---|"]
        for K, o in sorted(self.objs.items()):
            if o["type"] == "U" and koken(o["name"]) == "cekirdek":
                w = sorted(x for x in o["writers"] if koken(self.objs[x]["name"]) == "eklenti" and self.objs[x]["type"] != "TR")
                if w:
                    L.append(f"| {self.link(K)} | {self.links(w)} |")
        L += ["", "## `__` nesnelerine dokunan çekirdek nesneler", "",
              "Çekirdek kodun yerel geliştirmeye bağımlı olması beklenmez; buradakiler muhtemelen yerel yazılımcı tarafından değiştirilmiş çekirdek nesnelerdir.", ""]
        dep = sorted(K for K, o in self.objs.items() if koken(o["name"]) == "cekirdek" and o["type"] != "U"
                     and any(koken(self.objs[r]["name"]) == "eklenti" for r in set(o["writes"]) | set(o["reads"]) | o["calls"] if r in self.objs))
        L += [f"- {self.link(K)}" for K in dep] or ["—"]
        (REF / self.kind / "koken.md").write_text("\n".join(L) + "\n", encoding="utf-8")

    def version_diff_page(self):
        self.depth = 0
        L = ["# Veritabanları arası sürüm farkları", "",
             "Her firma veritabanı aynı Verim ürününü kullanır, ancak kurulu sürümler farklı olabilir. "
             "Aşağıda **bazı veritabanlarında olmayan** veya **SQL tanımı farklı** olan nesneler listelenir.", ""]
        keys = [s["key"] for s in self.srcs]
        missing, differ = [], []
        for K, ob in self.objs.items():
            if ob["module"] in ("log", "gecici") and ob["type"] == "U":
                continue
            if len(ob["presence"]) < len(keys):
                missing.append(K)
            if len(ob["definitions"]) > 1:
                differ.append(K)
        L += ["## Her veritabanında bulunmayan nesneler", "", "| Nesne | Tür | " + " | ".join(s["kisa"] for s in self.srcs) + " |",
              "|---|---|" + "---|" * len(keys)]
        for K in sorted(missing, key=lambda k: (self.objs[k]["type"], k)):
            ob = self.objs[K]
            L.append(f"| {self.link(K)} | {TYPE_INFO[ob['type']][0]} | " + " | ".join("✓" if k in ob["presence"] else "**–**" for k in keys) + " |")
        L += ["", "## SQL tanımı veritabanına göre farklı olan nesneler", "",
              "Harfler aynı tanımı paylaşan veritabanlarını gösterir (A = en yaygın sürüm).", "",
              "| Nesne | Tür | " + " | ".join(s["kisa"] for s in self.srcs) + " |", "|---|---|" + "---|" * len(keys)]
        for K in sorted(differ, key=lambda k: (self.objs[k]["type"], k)):
            ob = self.objs[K]
            vmap = {h: chr(65 + i) for i, h in enumerate(sorted(ob["definitions"], key=lambda h: -len(ob["definitions"][h]["sources"])))}
            L.append(f"| {self.link(K)} | {TYPE_INFO[ob['type']][0]} | " + " | ".join(vmap.get(ob["presence"].get(k, {}).get("hash"), "–") for k in keys) + " |")
        (REF / self.kind / "surum-farklari.md").write_text("\n".join(L) + "\n", encoding="utf-8")


# ----------------------------------------------------------------- katalog + değişiklik takibi
def export_catalog(cat: dict) -> dict:
    out = {}
    for K, ob in cat["objects"].items():
        n = ob["note"]
        out[ob["name"]] = {
            "tur": TYPE_INFO[ob["type"]][0], "sql_tipi": ob["type"], "modul": ob["module"], "koken": koken(ob["name"]),
            "ozet": n.get("ozet"), "durum": n.get("durum") or ("taslak" if n else "yok"),
            "not_dosyasi": n.get("_dosya"),
            "sayfa": f"docs/ref/{cat['kind']}/{TYPE_INFO[ob['type']][1]}/{safe(ob['name'])}.md",
            "tanim_hashleri": {h: d["sources"] for h, d in ob["definitions"].items()},
            "veritabanlari": {k: {"satir": p["rows"], "degisiklik": p["modify_date"], "hash": p["hash"]} for k, p in ob["presence"].items()},
            "kolonlar": [{"ad": c["name"], "tip": sorted(set(c["types"].values())), "null": c["nullable"],
                          "aciklama": (n.get("kolonlar") or {}).get(c["name"])} for c in sorted(ob["columns"].values(), key=lambda c: c["column_id"])],
            "parametreler": ob["params"],
            "yazdigi": sorted(ob["writes"]), "okudugu": sorted(ob["reads"]), "cagirdigi": sorted(ob["calls"]),
            "yazanlar": sorted(ob["writers"]), "okuyanlar": sorted(ob["readers"]), "cagiranlar": sorted(ob["callers"]),
            "trigger_tablosu": ob["parent"], "triggerlar": sorted(ob["triggers"]),
            "fid_referanslari": ob["refs_out"], "gelen_referanslar": ob["refs_in"],
        }
    return out


def track_changes(kind: str, new: dict) -> list[str]:
    prev_p = CATALOG / f"{kind}.json"
    hist_p = CATALOG / "degisiklik_gecmisi.json"
    hist = json.loads(hist_p.read_text(encoding="utf-8")) if hist_p.exists() else []
    if not prev_p.exists():
        return []
    prev = json.loads(prev_p.read_text(encoding="utf-8"))["nesneler"]
    changes = []
    for name, o in new.items():
        p = prev.get(name)
        if not p:
            changes.append(f"YENİ {o['tur']}: {name}")
            continue
        if set(o["tanim_hashleri"]) != set(p["tanim_hashleri"]):
            changes.append(f"TANIM DEĞİŞTİ {o['tur']}: {name}")
        if [c["ad"] for c in o["kolonlar"]] != [c["ad"] for c in p["kolonlar"]]:
            changes.append(f"KOLONLAR DEĞİŞTİ {o['tur']}: {name}")
        if set(o["veritabanlari"]) != set(p["veritabanlari"]):
            changes.append(f"KAYNAK DEĞİŞTİ {o['tur']}: {name} ({', '.join(sorted(set(o['veritabanlari']) ^ set(p['veritabanlari'])))})")
    for name in prev:
        if name not in new:
            changes.append(f"SİLİNDİ: {name}")
    if changes:
        hist.append({"tarih": dt.datetime.now().isoformat(timespec="seconds"), "db_turu": kind, "degisiklikler": changes})
        hist_p.write_text(json.dumps(hist, ensure_ascii=False, indent=1), encoding="utf-8")
    return changes


def status_page(cats: list[dict]):
    L = ["# Belgeleme durumu", "", f"Son üretim: {dt.datetime.now():%Y-%m-%d %H:%M}", "",
         "| DB türü | Tür | Toplam | ⬜ yok | ✏️ taslak | 🔍 incelendi | ✅ onaylandı | ⚠️ tanım değişti |", "|---|---|---:|---:|---:|---:|---:|---:|"]
    stale_all = []
    for cat in cats:
        w = Writer(cat)
        for folder, title in SECTIONS:
            keys = [K for K, o in cat["objects"].items() if TYPE_INFO[o["type"]][1] == folder]
            c = defaultdict(int)
            for K in keys:
                c[w.durum(cat["objects"][K])] += 1
                if w.stale(cat["objects"][K]):
                    stale_all.append((cat["kind"], K))
            L.append(f"| {cat['kind']} | {title} | {len(keys)} | {c['yok']} | {c['taslak']} | {c['incelendi']} | {c['onaylandi']} | "
                     f"{sum(1 for k, K in stale_all if k == cat['kind'] and TYPE_INFO[cat['objects'][K]['type']][1] == folder)} |")
    L += ["", "## Gözden geçirilmesi gerekenler (tanım değişmiş)", ""]
    L += [f"- {k}: `{K}`" for k, K in stale_all] or ["—"]
    hist_p = CATALOG / "degisiklik_gecmisi.json"
    L += ["", "## Şema değişiklik geçmişi", ""]
    if hist_p.exists():
        for h in reversed(json.loads(hist_p.read_text(encoding="utf-8"))[-20:]):
            L += [f"### {h['tarih']} — {h['db_turu']}", ""] + [f"- {c}" for c in h["degisiklikler"][:300]] + [""]
    else:
        L.append("Henüz değişiklik kaydı yok (ilk üretim).")
    (REF / "durum.md").write_text("\n".join(L) + "\n", encoding="utf-8")


def main():
    cfg, mods, sources = load()
    if REF.exists():
        shutil.rmtree(REF)
    REF.mkdir(parents=True)
    CATALOG.mkdir(parents=True, exist_ok=True)
    cats = []
    for kind in ("firma", "sistem"):
        cat = build_catalog(kind, sources, mods)
        if not cat["objects"]:
            continue
        cats.append(cat)
        w = Writer(cat)
        w.write_all()
        if kind == "firma":
            w.sector_columns_page()
            w.version_diff_page()
            w.origin_page()
        exported = export_catalog(cat)
        ch = track_changes(kind, exported)
        (CATALOG / f"{kind}.json").write_text(json.dumps(
            {"uretim": dt.datetime.now().isoformat(timespec="seconds"),
             "kaynaklar": [{k: s[k] for k in ("key", "kisa", "server", "db", "sektor", "musteri")} for s in cat["sources"]],
             "nesneler": exported}, ensure_ascii=False, indent=1, default=sorted), encoding="utf-8")
        print(f"[{kind}] {len(cat['objects'])} nesne, {len(ch)} değişiklik")
    status_page(cats)


if __name__ == "__main__":
    main()
