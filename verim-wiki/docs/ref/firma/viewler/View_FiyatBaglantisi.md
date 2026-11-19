# View_FiyatBaglantisi

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Fiyat bağlantısı satırları + başlık bilgileri.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `FiyatBaglaDT_ID` | int |  |  |
| 2 | `FiyatBagla_FID` | int | ✓ |  |
| 3 | `StokKart_FID` | int | ✓ |  |
| 4 | `Aciklama` | varchar(100) | ✓ |  |
| 5 | `StokGrubu_FID` | int | ✓ |  |
| 6 | `BirimFiyat` | decimal(18,6) | ✓ |  |
| 7 | `FiyatGrubu_FID` | int | ✓ |  |
| 8 | `FiyatBagla_ID` | int |  |  |
| 9 | `Durumu` | bit | ✓ |  |
| 10 | `BaglantiKodu` | varchar(20) | ✓ |  |
| 11 | `BaglantiAdi` | varchar(50) | ✓ |  |
| 12 | `CariKart_FID` | int | ✓ |  |
| 13 | `BaglantiYonu` | varchar(10) | ✓ |  |
| 14 | `BaglantiTipi` | varchar(10) | ✓ |  |
| 15 | `IlkTarih` | datetime | ✓ |  |
| 16 | `SonTarih` | datetime | ✓ |  |
| 17 | `Tutar` | decimal(18,6) | ✓ |  |
| 18 | `Miktar` | decimal(18,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FIYATBAGLA](../tablolar/FIYATBAGLA.md) — kolonlar: `BaglantiAdi, BaglantiKodu, BaglantiTipi, BaglantiYonu, CariKart_FID, Durumu, FiyatBagla_ID, IlkTarih, Miktar, SonTarih, Tutar`
- [FIYATBAGLADT](../tablolar/FIYATBAGLADT.md) — kolonlar: `Aciklama, BirimFiyat, FiyatBaglaDT_ID, FiyatBagla_FID, FiyatGrubu_FID, StokGrubu_FID, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:17 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:48 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:09 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:48 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 608dbc1706)"

    ````sql
    
    
    
    
    CREATE VIEW [View_FiyatBaglantisi]
    AS
    SELECT        dbo.FIYATBAGLADT.*, dbo.FIYATBAGLA.FiyatBagla_ID, dbo.FIYATBAGLA.Durumu, dbo.FIYATBAGLA.BaglantiKodu, dbo.FIYATBAGLA.BaglantiAdi, dbo.FIYATBAGLA.CariKart_FID, dbo.FIYATBAGLA.BaglantiYonu,
                             dbo.FIYATBAGLA.BaglantiTipi, dbo.FIYATBAGLA.IlkTarih, dbo.FIYATBAGLA.SonTarih, dbo.FIYATBAGLA.Tutar, dbo.FIYATBAGLA.Miktar
    FROM            dbo.FIYATBAGLA CROSS JOIN
                             dbo.FIYATBAGLADT
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_FiyatBaglantisi.md`</small>
