# TGR_SiparisDT_After_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> Silinen sipariş satırı için stok rezerv/beklenen toplamlarını ve başlık durumunu yeniden hesaplar.

## Trigger bilgisi

- **Tablo:** [SIPARISDT](../tablolar/SIPARISDT.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SIPARIS](../tablolar/SIPARIS.md) — kolonlar: `DURUMKODU`
- [SIPARISDT_DEL](../tablolar/SIPARISDT_DEL.md) — kolonlar: `ACIKLAMA, AGIRLIK, ALTIND, ANABIRIMFIYAT, ASAMADURUMU, BARKOD, BEKLEMENEDENI, BIRIMFIYAT, BIRIMI, BOY, CARIADI, CARIKODU, CIKANMIKTAR, CariKart_FID, DONEM, DURUMKODU, DURUMU, DVZBIRIMFIYAT, Depolar_FID, DevirKarsilanan, EKACIKLAMA, EKALAN1, EKALAN2, EKFIYAT1, EN, FaturaDT_FID, GC_Tipi, GIRENMIKTAR, HAZIRLANMATARIHI, HAZIRMIKTAR, HAZIRTARIHI, IND, IND2, IND3, IND4, INDTL, IPTALTARIHI, ISLEMKODU, ISLEMTARIHI, ISLEMTIPI` …
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `BEKLENENSIPARIS, REZERVMIKAR, Upt_Flg`

## Okuduğu tablolar / view'lar

- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `DURUMKODU, KALAN, REFCARP, Siparis_FID, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

[SP$SiparisDurumuAyarla_SiparisSatirinaGore](../prosedurler/SP$SiparisDurumuAyarla_SiparisSatirinaGore.md), [SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore](../prosedurler/SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:15 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-05-05 16:07:43 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-13 10:28:24 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 8b2fddc529)"

    ````sql
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_SiparisDT_After_Delete]
       ON  [dbo].[SIPARISDT]
       AFTER DELETE
    AS
    BEGIN
    
    SET NOCOUNT ON;
    
    DECLARE @DRM						varchar(1),
    		@deletedSiparisDT_ID		int,
    		@deletedSiparisDT_FID		int,
    		@deletedSiparis_FID			int,
    		@deletedStokKart_FID		int,
    		@deletedMiktar				DECIMAL(18,6),
    		@deletedKalanMiktar			DECIMAL(18,6),
    		@deletedKarsilananMiktar	DECIMAL(18,6),
    		@deletedBekleyenMiktar		DECIMAL(18,6),
    		@deletedHazirMiktar			DECIMAL(18,6),
    		@deletedDurumKodu			VARCHAR(25),
    		@varDecimal					DECIMAL(18,6);
    
    SELECT 	@deletedSiparisDT_ID		= SiparisDT_ID,
    		@deletedSiparisDT_FID		= SiparisDT_FID,
    		@deletedSiparis_FID			= Siparis_FID,
    		@deletedMiktar				= COALESCE(MIKTARI, 0),
    		@deletedKalanMiktar			= COALESCE(KALAN, 0),
    		@deletedKarsilananMiktar	= COALESCE(KARSILANAN, 0) + COALESCE(DevirKarsilanan, 0),
    		@deletedBekleyenMiktar		= COALESCE(BEKLEYENMIKTAR, 0),
    		@deletedHazirMiktar			= COALESCE(HAZIRMIKTAR, 0),
    		@deletedDurumKodu			= DURUMKODU,
    		@deletedStokKart_FID		= StokKart_FID
    	FROM deleted
    
    
    UPDATE STOKKART SET REZERVMIKAR = (	SELECT SUM(COALESCE (SIPARISDT.KALAN, 0) * COALESCE (SIPARISDT.REFCARP, 0))
    									FROM    SIPARISDT INNER JOIN
    												SIPARIS ON SIPARISDT.Siparis_FID = SIPARIS.Siparis_ID
    									WHERE   (SIPARIS.DURUMKODU <> 'SP_Karsilandi') AND (SIPARIS.ISLEMKODU = 'SP_AlinanSiparis')
    										AND (SIPARISDT.StokKart_FID = @deletedStokKart_FID)
    										AND (SIPARISDT.DURUMKODU <> 'SP_IptalEdildi')
    										AND (SIPARISDT.DURUMKODU NOT LIKE '%Teklif%')
    										AND (SIPARISDT.DURUMKODU <> 'SP_OnayBekliyor')
    										AND (SIPARISDT.DURUMKODU <> 'SP_Karsilandi')
    										AND (SIPARISDT.DURUMKODU <> 'SP_Tamamlandi')
    										AND (SIPARISDT.KALAN > 0)
    								  )
    					,Upt_Flg = 2
    	WHERE StokKart_ID = @deletedStokKart_FID;
    
    UPDATE STOKKART SET BEKLENENSIPARIS = (	SELECT SUM(COALESCE (SIPARISDT.KALAN, 0) * COALESCE (SIPARISDT.REFCARP, 0))
    									FROM    SIPARISDT INNER JOIN
    												SIPARIS ON SIPARISDT.Siparis_FID = SIPARIS.Siparis_ID
    									WHERE   (SIPARIS.DURUMKODU <> 'SP_Karsilandi') AND (SIPARIS.ISLEMKODU = 'SP_VerilenSiparis')
    										AND (SIPARISDT.StokKart_FID = @deletedStokKart_FID)
    										AND (SIPARISDT.DURUMKODU <> 'SP_IptalEdildi')
    										AND (SIPARISDT.DURUMKODU NOT LIKE '%Teklif%')
    										AND (SIPARISDT.DURUMKODU <> 'SP_OnayBekliyor')
    										AND (SIPARISDT.DURUMKODU <> 'SP_Karsilandi')
    										AND (SIPARISDT.DURUMKODU <> 'SP_Tamamlandi')
    										AND (SIPARISDT.KALAN > 0)
    								  )
    					,Upt_Flg = 2
    	WHERE StokKart_ID = @deletedStokKart_FID;
    
    
    SELECT @varDecimal = SUM(COALESCE(KALAN, 0)) FROM SIPARISDT WHERE (SIPARISDT.Siparis_FID = @deletedSiparis_FID) AND COALESCE(KALAN, 0) > 0
    
    IF ((COALESCE(@varDecimal, 0) ) <= 0)  AND (@deletedDurumKodu <> 'SP_Tamamlandi')
    BEGIN
    	UPDATE SIPARIS SET DURUMKODU = 'SP_Karsilandi'
    		WHERE SIPARIS.Siparis_ID = @deletedSiparis_FID
    END
    ELSE IF (@deletedDurumKodu <> 'SP_Tamamlandi')
    BEGIN
    	SELECT @varDecimal = SUM(COALESCE(KALAN, 0)) FROM SIPARISDT WHERE (SIPARISDT.Siparis_FID = @deletedSiparis_FID) AND COALESCE(KALAN, 0) > 0
    
    	IF (COALESCE(@varDecimal, 0) ) > 0
    		UPDATE SIPARIS SET DURUMKODU = 'SP_Bekliyor'
    			WHERE SIPARIS.Siparis_ID = @deletedSiparis_FID AND (SIPARIS.DURUMKODU = 'SP_Karsilandi')
    END;
    
    INSERT INTO SIPARISDT_DEL (SiparisDT_ID, Siparis_FID, CariKart_FID, StokKart_FID, FaturaDT_FID, IrsaliyeDT_FID, Depolar_FID, Uretim_FID, IndMasHiz_FID, ISLEMTIPI, ISLEMTARIHI, DONEM,
                          CARIKODU, ACIKLAMA, MIKTARI, GIRENMIKTAR, CIKANMIKTAR, BIRIMI, TESLIMTARIHI, BIRIMFIYAT, PARABIRIMI, TOPLAM, OZELKOD, IND, INDTL, REFBIRIMI,
                          REFCARP, KARSILANAN, KDV, KDVTL, LOKASYON, KODU, DURUMU, SATIR, HAZIRLANMATARIHI, HAZIRTARIHI, BARKOD, DVZBIRIMFIYAT, STOKDOVIZEDERI, TURU,
                          OTVTUTARI, OTV, ALTIND, IND2, IND3, IND4, TOPLAMMALIYET, MASRAF, TEVKIFAT_KDVSI, SIPARISNO, IPTALTARIHI, CARIADI, OZELKOD2, OZELKOD3,
                          EKACIKLAMA, HAZIRMIKTAR, BEKLEMENEDENI, EN, BOY, YUKSEKLIK, AGIRLIK, EKALAN1, EKALAN2, ASAMADURUMU, EKFIYAT1, ISLEMKODU, DURUMKODU,
                          TMP_Serino, STOKDOVIZI, OzelKod_FID, OzelKod2_FID, OzelKod3_FID, ANABIRIMFIYAT, WebSiparisDT_ID, GC_Tipi, Upt_Flg, SECIM,
                          URETIMMIKTARI, DevirKarsilanan, URETICIKODU, WebSiparis_ID
                          )
    SELECT			      SiparisDT_ID, Siparis_FID, CariKart_FID, StokKart_FID, FaturaDT_FID, IrsaliyeDT_FID, Depolar_FID, Uretim_FID, IndMasHiz_FID, ISLEMTIPI, ISLEMTARIHI, DONEM,
                     CARIKODU, ACIKLAMA, MIKTARI, GIRENMIKTAR, CIKANMIKTAR, BIRIMI, TESLIMTARIHI, BIRIMFIYAT, PARABIRIMI, TOPLAM, OZELKOD, IND, INDTL, REFBIRIMI,
                          REFCARP, KARSILANAN, KDV, KDVTL, LOKASYON, KODU, DURUMU, SATIR, HAZIRLANMATARIHI, HAZIRTARIHI, BARKOD, DVZBIRIMFIYAT, STOKDOVIZEDERI, TURU,
                          OTVTUTARI, OTV, ALTIND, IND2, IND3, IND4, TOPLAMMALIYET, MASRAF, TEVKIFAT_KDVSI, SIPARISNO, IPTALTARIHI, CARIADI, OZELKOD2, OZELKOD3,
                          EKACIKLAMA, HAZIRMIKTAR, BEKLEMENEDENI, EN, BOY, YUKSEKLIK, AGIRLIK, EKALAN1, EKALAN2, ASAMADURUMU, EKFIYAT1, ISLEMKODU, DURUMKODU,
                          TMP_Serino, STOKDOVIZI, OzelKod_FID, OzelKod2_FID, OzelKod3_FID, ANABIRIMFIYAT, WebSiparisDT_ID, GC_Tipi, Upt_Flg, SECIM,
                          URETIMMIKTARI, DevirKarsilanan, URETICIKODU, WebSiparis_ID
    FROM         deleted
    
    
    if COALESCE(@deletedSiparisDT_ID, 0) <> 0
    	EXEC DBO.SP$SiparisDurumuAyarla_SiparisSatirinaGore @deletedSiparisDT_ID
    
    EXEC DBO.SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore @deletedSiparisDT_ID, @deletedSiparisDT_FID
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT OFF;
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_SiparisDT_After_Delete.md`</small>
