# View_TedarikciStoklar

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Tedarikçiden (XML/dış kaynak) gelen ürünler ve resim sayıları (GELENSTOK, GELENRESIM).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `GelenStok_ID` | int |  |  |
| 2 | `CariKart_FID` | int | ✓ |  |
| 3 | `Kodu` | varchar(50) | ✓ |  |
| 4 | `Adi` | varchar(100) | ✓ |  |
| 5 | `Fiyat` | decimal(18,6) | ✓ |  |
| 6 | `Miktar` | decimal(18,6) | ✓ |  |
| 7 | `StokKart_FID` | int | ✓ |  |
| 8 | `ResimSayisi` | int | ✓ |  |
| 9 | `Resim` | varchar(50) | ✓ |  |
| 10 | `Tedarikci` | varchar(75) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `CariKart_ID, HESAPADI`
- [GELENRESIM](../tablolar/GELENRESIM.md) — kolonlar: `GelenResim_ID, GelenStok_FID, Resim`
- [GELENSTOK](../tablolar/GELENSTOK.md) — kolonlar: `Adi, CariKart_FID, Fiyat, GelenStok_ID, Kodu, Miktar, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:18 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:22 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:38 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:48 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash ff5dc3951d)"

    ````sql
    
    
    
    CREATE VIEW [dbo].[View_TedarikciStoklar]
    AS
    
    with ResimSay as(Select GelenStok_FID,Count(*)ResimSayisi from GELENRESIM Group by GelenStok_FID),
    ResimAdi as (SELECT GelenStok_FID,Resim
    FROM GELENRESIM R0
    WHERE GelenResim_ID = (SELECT MIN(GelenResim_ID) FROM GELENRESIM AS R1 WHERE R1.GelenStok_FID = R0.GelenStok_FID))
    Select GELENSTOK.*,ResimSay.ResimSayisi,ResimAdi.Resim,CARIKART.HESAPADI as Tedarikci from GELENSTOK
    Left Join ResimSay ON GelenStok_FID = GelenStok_ID
    Left join ResimAdi ON ResimAdi.GelenStok_FID = GelenStok_ID
    Left join CARIKART ON CariKart_ID = CariKart_FID
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_TedarikciStoklar.md`</small>
