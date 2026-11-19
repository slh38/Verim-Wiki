# FN$CariTaksitDetay

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Cari Hesap / Adres / Plasiyer / Risk](../moduller/cari.md) · **Belge durumu:** ✏️ taslak

> Carinin taksit planı satırları ve bunlara karşılık kasa/banka tahsilatları.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@cariid` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `TaksitPlani_ID` | int |  |  |
| 2 | `TARIH` | datetime | ✓ |  |
| 3 | `VADESI` | datetime | ✓ |  |
| 4 | `ISLEMTIPI` | varchar(30) | ✓ |  |
| 5 | `TAKSIT` | decimal(18,6) | ✓ |  |
| 6 | `BORC` | decimal(19,6) | ✓ |  |
| 7 | `ALACAK` | decimal(19,6) | ✓ |  |
| 8 | `KALANBORC` | decimal(18,6) | ✓ |  |
| 9 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 10 | `DEVREDENTAHSIL` | decimal(18,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, BORC, BankaIslem_ID, IslemKodu, KrediCariKart_FID, TARIH, TaksitOdemesi`
- [KASAISLEM](../tablolar/KASAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, BORC, CariKart_FID, IslemKodu, KasaIslem_ID, KrediCariKart_FID, TARIH, TaksitPlani_FID`
- [TAKSITPLANI](../tablolar/TAKSITPLANI.md) — kolonlar: `ACIKLAMA, ALACAK, ANAPARA, BORC, CariKart_FID, DEVREDENTAHSIL, ISLEMKODU, TARIH, TaksitPlani_ID`
- [TAKSITPLANIDT](../tablolar/TAKSITPLANIDT.md) — kolonlar: `ACIKLAMA, ISLEMKODU, KALAN_BORC, TUTAR_B, TaksitPlaniDT_ID, TaksitPlani_FID, VADE`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:13 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash d431d50ec4)"

    ````sql
    
    CREATE FUNCTION [FN$CariTaksitDetay](@cariid INT)
    RETURNS TABLE
    AS
    RETURN
    SELECT TAKSITPLANI.TaksitPlani_ID,TARIH,TARIH as VADESI,(SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                    FROM      [VerimSQL].[dbo].[ISLEMKODU]
                    WHERE     [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[TAKSITPLANI].[ISLEMKODU]) AS ISLEMTIPI,0 as TAKSIT,
    		CASE WHEN BORC>0 THEN ANAPARA- coALESCE(DEVREDENTAHSIL,0) ELSE 0 END as BORC,
    		CASE WHEN ALACAK>0 THEN ANAPARA- coALESCE(DEVREDENTAHSIL,0) ELSE 0 END as ALACAK,0 AS KALANBORC,TAKSITPLANI.ACIKLAMA,TAKSITPLANI.DEVREDENTAHSIL FROM TAKSITPLANI
    Where TAKSITPLANI.CariKart_FID=@cariid
    UNION
    SELECT TAKSITPLANIDT.TaksitPlaniDT_ID,TAKSITPLANI.TARIH,TAKSITPLANIDT.VADE,(SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                    FROM      [VerimSQL].[dbo].[ISLEMKODU]
                    WHERE     [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[TAKSITPLANIDT].[ISLEMKODU]) AS ISLEMTIPI,TUTAR_B,0,0,TAKSITPLANIDT.KALAN_BORC,TAKSITPLANIDT.ACIKLAMA,0 FROM TAKSITPLANIDT
    INNER JOIN TAKSITPLANI ON (TAKSITPLANIDT.TaksitPlani_FID=TAKSITPLANI.TaksitPlani_ID)
    Where TAKSITPLANI.CariKart_FID=@cariid
    UNION
    SELECT KASAISLEM.KasaIslem_ID,TARIH,TARIH,(SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                    FROM      [VerimSQL].[dbo].[ISLEMKODU]
                    WHERE     [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[KASAISLEM].[ISLEMKODU]) AS ISLEMTIPI,0,BORC,ALACAK,0,KASAISLEM.ACIKLAMA,0 FROM KASAISLEM
    Where  KASAISLEM.ISLEMKODU LIKE 'KS_Tak%'  and KASAISLEM.KrediCariKart_FID=@Cariid
    UNION
    SELECT KASAISLEM.KasaIslem_ID,KASAISLEM.TARIH,KASAISLEM.TARIH,(SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                    FROM      [VerimSQL].[dbo].[ISLEMKODU]
                    WHERE     [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[KASAISLEM].[ISLEMKODU]) AS ISLEMTIPI,0,KASAISLEM.BORC,KASAISLEM.ALACAK,0,KASAISLEM.ACIKLAMA,0 FROM KASAISLEM
    Where KASAISLEM.TaksitPlani_FID>0 and CariKart_FID=@cariid
    UNION
    SELECT BANKAISLEM.BankaIslem_ID,TARIH,TARIH,(SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                    FROM      [VerimSQL].[dbo].[ISLEMKODU]
                    WHERE     [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].BANKAISLEM.[ISLEMKODU]) AS ISLEMTIPI,0,BORC,ALACAK,0,BANKAISLEM.ACIKLAMA,0 FROM BANKAISLEM
    Where  BANKAISLEM.TaksitOdemesi=1  and BANKAISLEM.KrediCariKart_FID=@Cariid
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$CariTaksitDetay.md`</small>
