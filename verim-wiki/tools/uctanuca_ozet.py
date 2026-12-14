"""Faz 7 uçtan uca vakasının ara durum tablosu: her ERP adımı ve eşleşen API isteğinden sonra rezerv, stok, maliyet, sipariş,
cari ve kasa değerleri (data/demo-anlik görüntülerinden). Kullanım: python -I tools/uctanuca_ozet.py <ad> <stokId> <cariId> [kasaId]
Eşleme vakadaki api[].erp alanından okunur (config/esitlik_vakalari/<önek>.yaml)."""
import sys, pathlib
from decimal import Decimal, InvalidOperation
import yaml
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import demo_anlik as d


def satirlar(g, tablo):
    t = g.get(f"Verim_1.{tablo}")
    if not t:
        return []
    return [dict(zip(t["kolonlar"], r)) for r in t["satirlar"]]


def olc(ad, stok, cari, kasa):
    g = d.yukle(ad)["tablolar"]
    sk = next((r for r in satirlar(g, "STOKKART") if r["StokKart_ID"] == stok), {})
    sp = [r for r in satirlar(g, "SIPARISDT") if r.get("StokKart_FID") == stok]
    sat = [r for r in satirlar(g, "FATURADT") if r.get("StokKart_FID") == stok and r.get("CIKANMIKTAR")]
    ck = next((r for r in satirlar(g, "CARIKART") if r["CariKart_ID"] == cari), {})
    ks = next((r for r in satirlar(g, "KASAKART") if r["KasaKart_ID"] == kasa), {})
    def f(v):
        if v is None:
            return "—"
        try:
            return format(Decimal(str(v)).normalize(), "f")
        except InvalidOperation:
            return str(v).strip()
    return [f(sk.get(k)) for k in ("GIREN", "CIKAN", "MEVCUT", "REZERVMIKAR", "NetMiktar", "ORTMALIYET")] + [
        "/".join(f(r.get("KARSILANAN")) + " " + f(r.get("KALAN")) + " " + f(r.get("DURUMKODU")) for r in sp) or "—",
        "/".join(f(r.get("BIRIMMALIYET")) + " × " + f(r.get("CIKANMIKTAR")) for r in sat) or "—",
        f(ck.get("BORC")) + " / " + f(ck.get("ALACAK")), f(ks.get("BAKIYE"))]


def main():
    ad, stok, cari = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
    kasa = int(sys.argv[4]) if len(sys.argv) > 4 else 1
    vaka = yaml.safe_load((pathlib.Path(__file__).parent.parent / "config/esitlik_vakalari" / f"{ad.split('-')[0]}.yaml").read_text(encoding="utf-8"))
    eslem = {x["erp"]: i + 1 for i, x in enumerate(vaka["api"]) if x.get("erp")}
    bas = ["Adım", "Taraf", "GIREN", "CIKAN", "MEVCUT", "REZERVMIKAR", "NetMiktar", "ORTMALIYET",
           "Sipariş satırı (karşılanan kalan durum)", "Satış maliyeti × miktar", f"Cari {cari} borç / alacak", f"Kasa {kasa} bakiye"]
    print("| " + " | ".join(bas) + " |")
    print("|" + "---|" * len(bas))
    for n in [0] + sorted(eslem):
        e = olc(f"{ad}-erp-{n}", stok, cari, kasa)
        a = olc(f"{ad}-api-{eslem.get(n, 0)}", stok, cari, kasa)
        print(f"| {n} | ERP | " + " | ".join(e) + " |")
        print(f"| {n} | API {'= ERP' if a == e else '≠ ERP'} | " + " | ".join(a) + " |")


if __name__ == "__main__":
    main()
