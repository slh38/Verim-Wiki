# View_RTLSTOKLIST

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

> Perakende POS ekranı için buton grubuna göre stok listesi.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_ID` | int |  |  |
| 2 | `STOKKODU` | varchar(30) | ✓ |  |
| 3 | `STOKADI` | varchar(100) | ✓ |  |
| 4 | `RETAILGRUP` | smallint | ✓ |  |
| 5 | `RETAILSIRA` | smallint | ✓ |  |
| 6 | `STOKRESMI` | image | ✓ |  |
| 7 | `KlasorAdi` | varchar(50) | ✓ |  |
| 8 | `DosyaAdi` | varchar(100) | ✓ |  |
| 9 | `FIYATA` | decimal(18,6) | ✓ |  |
| 10 | `TERAZI` | bit | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `BirimFiyati, Birimi, CariGrubu_FID, CariKart_FID, FiyatGrubu_FID, StokKart_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `RETAILGRUP, RETAILSIRA, STOKADI, STOKKODU, StokKart_ID, TERAZI, VarsayilanBirim`
- [STOKRES](../tablolar/STOKRES.md) — kolonlar: `STOKRESMI, StokKart_FID`
- [STOKRESIM](../tablolar/STOKRESIM.md) — kolonlar: `DosyaAdi, KlasorAdi, StokKart_FID, VitrinResim`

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
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash cc1b6da0d4)"

    ````sql
    
    
    CREATE VIEW [View_RTLSTOKLIST]
    AS
    SELECT StokKart_ID, STOKKODU, STOKADI, RETAILGRUP, RETAILSIRA,SR.STOKRESMI,SR_2.KlasorAdi,SR_2.DosyaAdi,Fiyatlar.BirimFiyati as FIYATA, TERAZI
    FROM         dbo.STOKKART
    LEFT JOIN STOKRES SR
    ON SR.StokKart_FID = StokKart_ID
    LEFT JOIN STOKRESIM SR_2
    ON SR_2.StokKart_FID = StokKart_ID and SR_2.VitrinResim = 1
    LEFT JOIN FIYAT Fiyatlar ON (Fiyatlar.Stokkart_FID=STOKKART.StokKart_ID and
    Fiyatlar.Birimi=STOKKART.VarsayilanBirim and Fiyatlar.FiyatGrubu_FID=1 and Fiyatlar.CariKart_FID is null
    and Fiyatlar.CariGrubu_FID is null and Fiyatlar.BirimFiyati > 0)
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_RTLSTOKLIST.md`</small>
