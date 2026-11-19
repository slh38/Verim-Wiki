# View_SPSEVKIYATPLANIDT

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Sevkiyat planı satırları.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `SPSevkiyatPlaniDT_ID` | int |  |  |
| 2 | `SPSevkiyatPlani_FID` | int | ✓ |  |
| 3 | `Siparis_FID` | int | ✓ |  |
| 4 | `SiparisDT_FID` | int | ✓ |  |
| 5 | `Miktar` | decimal(18,6) | ✓ |  |
| 6 | `SevkiyatTarihi` | datetime | ✓ |  |
| 7 | `SevkTipi_FID` | int | ✓ |  |
| 8 | `Kargo_FID` | int | ✓ |  |
| 9 | `SPSevkiyatPlani_UUID` | varchar(36) | ✓ |  |
| 10 | `DurumKodu` | varchar(20) | ✓ |  |
| 11 | `TransferSPSevkiyatPlani_FID` | int | ✓ |  |
| 12 | `SIPARISNO` | varchar(20) | ✓ |  |
| 13 | `HESAPKODU` | varchar(20) | ✓ |  |
| 14 | `HESAPADI` | varchar(75) | ✓ |  |
| 15 | `SiparisMiktari` | decimal(18,6) | ✓ |  |
| 16 | `TeslimTarihi` | datetime | ✓ |  |
| 17 | `Aciklama` | varchar(100) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [SIPARIS](../tablolar/SIPARIS.md) — kolonlar: `ACIKLAMA, HESAPADI, HESAPKODU, SIPARISNO, Siparis_ID`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `MIKTARI, SiparisDT_ID, TESLIMTARIHI`
- [SPSEVKIYATPLANIDT](../tablolar/SPSEVKIYATPLANIDT.md) — kolonlar: `DurumKodu, Kargo_FID, Miktar, SPSevkiyatPlaniDT_ID, SPSevkiyatPlani_FID, SPSevkiyatPlani_UUID, SevkTipi_FID, SevkiyatTarihi, SiparisDT_FID, Siparis_FID, TransferSPSevkiyatPlani_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:13 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:22 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:36 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:45 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 8365093b39)"

    ````sql
    
    CREATE VIEW [dbo].[View_SPSEVKIYATPLANIDT]
    AS
    SELECT SPDT.*,
    	S.SIPARISNO,
    	S.HESAPKODU,
    	S.HESAPADI,
    	SD.MIKTARI as SiparisMiktari,
    	SD.TESLIMTARIHI as TeslimTarihi,
    	S.ACIKLAMA as Aciklama
    FROM  dbo.SPSEVKIYATPLANIDT SPDT
    LEFT JOIN SIPARIS S on S.Siparis_ID = SPDT.Siparis_FID
    LEFT JOIN SIPARISDT SD on SD.SiparisDT_ID = SPDT.SiparisDT_FID
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_SPSEVKIYATPLANIDT.md`</small>
