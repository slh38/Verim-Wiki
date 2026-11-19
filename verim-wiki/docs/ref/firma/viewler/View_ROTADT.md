# View_ROTADT

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Rota durakları.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `RotaDT_ID` | int |  |  |
| 2 | `Rota_FID` | int | ✓ |  |
| 3 | `CariKart_FID` | int | ✓ |  |
| 4 | `Fatura_FID` | int | ✓ |  |
| 5 | `IslemKodu` | varchar(25) | ✓ |  |
| 6 | `NoktaGirisSaati` | time | ✓ |  |
| 7 | `NoktaCikisSaati` | time | ✓ |  |
| 8 | `NoktaGirisTarihi` | datetime | ✓ |  |
| 9 | `NoktaCikisTarihi` | datetime | ✓ |  |
| 10 | `Root` | varchar(30) | ✓ |  |
| 11 | `HESAPADI` | varchar(75) | ✓ |  |
| 12 | `HESAPKODU` | varchar(20) | ✓ |  |
| 13 | `SatisYokNedeni` | varchar(100) | ✓ |  |
| 14 | `Satis` | decimal(38,6) | ✓ |  |
| 15 | `Nakit_Tahsilat` | decimal(38,6) | ✓ |  |
| 16 | `Pos_Tahsil` | decimal(38,6) | ✓ |  |
| 17 | `Siparis` | decimal(38,6) | ✓ |  |
| 18 | `SatisIade` | decimal(38,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `BORC, IslemKodu, Rota`
- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `CariKart_ID, HESAPADI, HESAPKODU`
- [DEKONTISL](../tablolar/DEKONTISL.md) — kolonlar: `ACIKLAMA, ISLEMKODU, Rota`
- [FATURA](../tablolar/FATURA.md) — kolonlar: `ISLEMKODU, NETALACAK, NETBORC, Rota`
- [KASAISLEM](../tablolar/KASAISLEM.md) — kolonlar: `BORC, IslemKodu, Rota`
- [ROTADT](../tablolar/ROTADT.md) — kolonlar: `CariKart_FID, Fatura_FID, IslemKodu, NoktaCikisSaati, NoktaCikisTarihi, NoktaGirisSaati, NoktaGirisTarihi, Root, RotaDT_ID, Rota_FID`
- [SIPARIS](../tablolar/SIPARIS.md) — kolonlar: `ISLEMKODU, NETBORC, Rota`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:10 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:50 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:43 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:10 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 41bd687c1d)"

    ````sql
    
    
    
    CREATE VIEW [View_ROTADT]
    AS
    SELECT     dbo.ROTADT.*,CARIKART.HESAPADI,CARIKART.HESAPKODU,(SELECT TOP(1) ACIKLAMA FROM DEKONTISL WHERE DEKONTISL.ISLEMKODU='CR_ExtreNotu' and DEKONTISL.Rota=ROTADT.Root)SatisYokNedeni,(SELECT SUM(NETBORC) FROM FATURA WHERE FATURA.ISLEMKODU='FT_Satis' and FATURA.Rota=ROTADT.Root)Satis,
    (SELECT SUM(BORC) FROM KASAISLEM WHERE KASAISLEM.ISLEMKODU='KS_Tahsil' and KASAISLEM.Rota=ROTADT.Root)Nakit_Tahsilat,(SELECT SUM(BORC) FROM BANKAISLEM WHERE BANKAISLEM.ISLEMKODU='BN_PosKartTahsil' and BANKAISLEM.Rota=ROTADT.Root)Pos_Tahsil,
    (SELECT SUM(NETBORC) FROM SIPARIS WHERE SIPARIS.ISLEMKODU='SP_AlinanSiparis' and SIPARIS.Rota=ROTADT.Root)Siparis,(SELECT SUM(NETALACAK) FROM FATURA WHERE FATURA.ISLEMKODU='FT_SatisIade' and FATURA.Rota=ROTADT.Root)SatisIade
    FROM         dbo.ROTADT
    INNER JOIN CARIKART on (CARIKART.CariKart_ID=ROTADT.CariKart_FID)
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_ROTADT.md`</small>
