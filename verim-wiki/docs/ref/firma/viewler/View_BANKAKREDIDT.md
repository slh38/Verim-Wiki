# View_BANKAKREDIDT

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Banka kredisi taksitleri listesi.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `BankaKart_FID` | int | ✓ |  |
| 2 | `BankaKrediDT_ID` | int | ✓ |  |
| 3 | `BankaKredi_FID` | int | ✓ |  |
| 4 | `No` | int | ✓ |  |
| 5 | `Vade` | datetime | ✓ |  |
| 6 | `Aciklama` | varchar(100) | ✓ |  |
| 7 | `TaksitTutari` | decimal(18,6) | ✓ |  |
| 8 | `AnaPara` | decimal(18,6) | ✓ |  |
| 9 | `Faiz` | decimal(18,6) | ✓ |  |
| 10 | `BSMV` | decimal(18,6) | ✓ |  |
| 11 | `KKDF` | decimal(18,6) | ✓ |  |
| 12 | `SECIM` | bit | ✓ |  |
| 13 | `DurumKodu` | varchar(25) | ✓ |  |
| 14 | `BankaIslem_FID` | int | ✓ |  |
| 15 | `OdemeBankaKart_FID` | int | ✓ |  |
| 16 | `BankaKart_ID` | int | ✓ |  |
| 17 | `HESAPADI` | varchar(50) | ✓ |  |
| 18 | `BANKA` | varchar(30) | ✓ |  |
| 19 | `ODEMEBANKASI` | varchar(30) | ✓ |  |
| 20 | `ODEMEHESABI` | varchar(50) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BANKAKART](../tablolar/BANKAKART.md) — kolonlar: `BANKA, BankaKart_ID, HESAPADI`
- [BANKAKREDI](../tablolar/BANKAKREDI.md) — kolonlar: `BankaKart_FID, BankaKredi_ID, OdemeBankaKart_FID`
- [BANKAKREDIDT](../tablolar/BANKAKREDIDT.md) — kolonlar: `Aciklama, AnaPara, BSMV, BankaIslem_FID, BankaKrediDT_ID, BankaKredi_FID, DurumKodu, Faiz, KKDF, No, SECIM, TaksitTutari, Vade`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:17 |
| Rest·Altın | restoran | A | 2020-12-13 13:43:52 |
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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 0ec90de30f)"

    ````sql
    
    
    
    
    
    CREATE VIEW [View_BANKAKREDIDT]
    AS
    SELECT        dbo.BANKAKREDI.BankaKart_FID, dbo.BANKAKREDIDT.*, dbo.BANKAKREDI.OdemeBankaKart_FID,BANKAKART.BankaKart_ID,BANKAKART.HESAPADI,BANKAKART.BANKA,ODEME_BANKA.BANKA as ODEMEBANKASI,ODEME_BANKA.HESAPADI as ODEMEHESABI
    FROM          dbo.BANKAKREDI
    LEFT OUTER JOIN dbo.BANKAKREDIDT ON dbo.BANKAKREDIDT.BankaKredi_FID = dbo.BANKAKREDI.BankaKredi_ID
    LEFT OUTER JOIN dbo.BANKAKART ON dbo.BANKAKART.BankaKart_ID = dbo.BANKAKREDI.BankaKart_FID
    LEFT OUTER JOIN dbo.BANKAKART ODEME_BANKA ON ODEME_BANKA.BankaKart_ID = dbo.BANKAKREDI.OdemeBankaKart_FID
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_BANKAKREDIDT.md`</small>
