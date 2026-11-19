# TGR_SiparisDT_After_Insert

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> Yeni sipariş satırı için stoğun REZERVMIKAR / BEKLENENSIPARIS toplamlarını yeniden hesaplar ve satır durumunu ayarlar.

## Trigger bilgisi

- **Tablo:** [SIPARISDT](../tablolar/SIPARISDT.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `BEKLENENSIPARIS, REZERVMIKAR, Upt_Flg`

## Okuduğu tablolar / view'lar

- [SIPARIS](../tablolar/SIPARIS.md) — kolonlar: `DURUMKODU, ISLEMKODU, Siparis_ID`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `DURUMKODU, KALAN, REFCARP, Siparis_FID, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

[SP$SiparisDurumuAyarla_SiparisSatirinaGore](../prosedurler/SP$SiparisDurumuAyarla_SiparisSatirinaGore.md), [SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore](../prosedurler/SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-06-01 22:58:03 |
| Rest·Altın | restoran | **yok** | |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-05-05 16:07:44 |
| eTic·DBMob | eticaret | **yok** | |
| Ürt·Elitra | uretim | **yok** | |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-13 10:28:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, Ürt·Zelmira, Ürt·Brango  (hash cdff059103)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_SiparisDT_After_Insert]
       ON  [dbo].[SIPARISDT]
       AFTER INSERT
    AS
    BEGIN
    
    SET NOCOUNT ON;
    
    DECLARE @DRM						varchar(1),
    		@insertedSiparisDT_ID		int,
    		@insertedSiparisDT_FID		int,
    		@insertedSiparis_FID		int,
    		@insertedStokKart_FID		INT,
    		@insertedMiktar				DECIMAL(18,6),
    		@insertedKalanMiktar		DECIMAL(18,6),
    		@insertedKarsilananMiktar	DECIMAL(18,6),
    		@insertedBekleyenMiktar		DECIMAL(18,6),
    		@insertedHazirMiktar		DECIMAL(18,6),
    		@insertedDurumKodu			VARCHAR(25),
    		@insertedKalanMiktar2		DECIMAL(18,6),
    		@insertedKalanMiktar3		DECIMAL(18,6);
    
    SELECT 	@insertedSiparisDT_ID		= SiparisDT_ID,
    		@insertedSiparisDT_FID		= SiparisDT_FID,
    		@insertedSiparis_FID		= Siparis_FID,
    		@insertedMiktar				= COALESCE(MIKTARI, 0),
    		@insertedKalanMiktar		= COALESCE(KALAN, 0),
    		@insertedKarsilananMiktar	= COALESCE(KARSILANAN, 0) + COALESCE(DevirKarsilanan, 0),
    		@insertedBekleyenMiktar		= COALESCE(BEKLEYENMIKTAR, 0),
    		@insertedHazirMiktar		= COALESCE(HAZIRMIKTAR, 0),
    		@insertedDurumKodu			= DURUMKODU,
    		@insertedStokKart_FID		= StokKart_FID,
    		@insertedKalanMiktar2		= KalanMiktar2,
    		@insertedKalanMiktar3		= KalanMiktar3
    	FROM INSERTED
    
    
    IF (@insertedDurumKodu <> 'SP_IptalEdildi') AND (@insertedDurumKodu <> 'SP_OnayBekliyor') AND (@insertedDurumKodu <> 'SP_Karsilandi') AND (@insertedDurumKodu <> 'SP_Tamamlandi')
    BEGIN
    	UPDATE STOKKART SET REZERVMIKAR = (	SELECT SUM(COALESCE (SIPARISDT.KALAN, 0) * COALESCE (SIPARISDT.REFCARP, 0))
    										FROM    SIPARISDT INNER JOIN
    													SIPARIS ON SIPARISDT.Siparis_FID = SIPARIS.Siparis_ID
    										WHERE  (SIPARIS.DURUMKODU <> 'SP_Karsilandi') AND (SIPARIS.ISLEMKODU = 'SP_AlinanSiparis')
    												AND (SIPARISDT.StokKart_FID = @insertedStokKart_FID)
    												AND (SIPARISDT.DURUMKODU <> 'SP_IptalEdildi')
    												AND (SIPARISDT.DURUMKODU NOT LIKE '%Teklif%')
    												AND (SIPARISDT.DURUMKODU <> 'SP_OnayBekliyor')
    												AND (SIPARISDT.DURUMKODU <> 'SP_Karsilandi')
    												AND (SIPARISDT.DURUMKODU <> 'SP_Tamamlandi')
    												AND (SIPARISDT.KALAN > 0)
    									  )
    						,Upt_Flg = 2
    		WHERE StokKart_ID = @insertedStokKart_FID;
    
    	UPDATE STOKKART SET BEKLENENSIPARIS = (	SELECT SUM(COALESCE (SIPARISDT.KALAN, 0) * COALESCE (SIPARISDT.REFCARP, 0))
    										FROM    SIPARISDT INNER JOIN
    													SIPARIS ON SIPARISDT.Siparis_FID = SIPARIS.Siparis_ID
    										WHERE  (SIPARIS.DURUMKODU <> 'SP_Karsilandi') AND (SIPARIS.ISLEMKODU = 'SP_VerilenSiparis')
    												AND (SIPARISDT.StokKart_FID = @insertedStokKart_FID)
    												AND (SIPARISDT.DURUMKODU <> 'SP_IptalEdildi')
    												AND (SIPARISDT.DURUMKODU NOT LIKE '%Teklif%')
    												AND (SIPARISDT.DURUMKODU <> 'SP_OnayBekliyor')
    												AND (SIPARISDT.DURUMKODU <> 'SP_Karsilandi')
    												AND (SIPARISDT.DURUMKODU <> 'SP_Tamamlandi')
    												AND (SIPARISDT.KALAN > 0)
    									  )
    						,Upt_Flg = 2
    		WHERE StokKart_ID = @insertedStokKart_FID;
    END
    
    if COALESCE(@insertedKalanMiktar2, 0) + COALESCE(@insertedKalanMiktar3, 0) = 0
    	EXEC DBO.SP$SiparisDurumuAyarla_SiparisSatirinaGore @insertedSiparisDT_ID;
    
    IF @insertedSiparisDT_FID is not null
    	EXEC DBO.SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore @insertedSiparisDT_ID, @insertedSiparisDT_FID
    
    	SET NOCOUNT OFF;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_SiparisDT_After_Insert.md`</small>
