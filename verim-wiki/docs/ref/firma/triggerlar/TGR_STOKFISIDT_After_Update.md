# TGR_STOKFISIDT_After_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Fişi (sayım, fire, üretim, transfer, devir fişleri)](../moduller/stokfisi.md) · **Belge durumu:** ✏️ taslak

> Satır değişince STOKKART ve bağlı toplamlara farkı uygular; transferde ayna satırı eşitler.

## Trigger bilgisi

- **Tablo:** [STOKFISIDT](../tablolar/STOKFISIDT.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [ALTSTOK](../tablolar/ALTSTOK.md) — kolonlar: `BIRIMI, Depolar_FID, LOKASYON, REFCARP`
- [DEPOTALEPDT](../tablolar/DEPOTALEPDT.md) — kolonlar: `Gerceklesen`
- [INDMASHIZ](../tablolar/INDMASHIZ.md) — kolonlar: `ALACAK, BORC`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `ACIKLAMA, ALTIND, ANABIRIMFIYAT, BARKOD, BIRIMFIYAT, BIRIMI, BIRIMMALIYET, BakimMalzeme_FID, CARIKODU, CIKANMIKTAR, DONEM, DVZBIRIMFIYAT, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, Depolar_FID, EKACIKLAMA, EKALAN, GC_Tipi, GIRENMIKTAR, IND, IND2, IND3, IND4, INDTL, IRSALIYETARIHI, ISLEMKODU, ISLEMTARIHI, KALAN, KALANTUTAR, KARSILOKASYON, KDV, KDVSIZTOPLAM, KDVTL, KODU, LOKASYON, MASRAF, MIKTARI, Miktar2, Miktar3, OZELKOD` …
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `ALISFIYATI, AlisMiktari, CIKAN, DovizToplamMaliyet, GIREN, SonHareketTarihi, Upt_Flg`
- [URETIMDT](../tablolar/URETIMDT.md) — kolonlar: `HarcananMiktar`

## Okuduğu tablolar / view'lar

- [View_STOKHAREKETLERI_KISA](../viewler/View_STOKHAREKETLERI_KISA.md) — kolonlar: `DVZBIRIMMALIYETI, ISLEMKODU, ISLEMTARIHI, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

[SP$UretimHarcananRezerve](../prosedurler/SP$UretimHarcananRezerve.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-06-01 22:58:03 |
| Rest·Altın | restoran | **yok** | |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2026-04-04 15:52:14 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2026-03-12 14:45:39 |
| eTic·Adım | eticaret | A | 2026-11-17 12:04:38 |
| eTic·DBMob | eticaret | **yok** | |
| Ürt·Elitra | uretim | **yok** | |
| Ürt·Zelmira | uretim | A | 2026-03-30 09:30:18 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, Ürt·Zelmira, Ürt·Brango  (hash c8a0987eb8)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_STOKFISIDT_After_Update]
       ON  [dbo].[STOKFISIDT]
       after UPDATE
    AS
    BEGIN
    
    DECLARE @Cinfo VARBINARY(128)
    SELECT @Cinfo = Context_Info()
    IF (@Cinfo <> 0x55555) or (@Cinfo is null)
    BEGIN
    
    	SET NOCOUNT ON;
    	DECLARE @updatedIslemKodu		varchar(25),
    			@islemKodu				varchar(25),
    			@updatedStokFisi_FID	int,
    			@updatedStokFisiDT_ID	int,
    			@updatedStokFisiDT_FID	int,
    			@updatedDepolar_FID		int,
    			@updatedDepolar_FID2	int,
    			@insertedStokKart_FID	int,
    			@insertedGirenMiktar	DECIMAL(18,6),
    			@insertedCikanMiktar	DECIMAL(18,6),
    			@deletedStokKart_FID	int,
    			@inserted_IndMasHiz_FID	int,
    			@deleted_IndMasHiz_FID	int,
    			@deletedGirenMiktar		DECIMAL(18,6),
    			@deletedCikanMiktar		DECIMAL(18,6),
    			@insertedBIRIMI			varchar(10),
    			@insertedREFCARP		DECIMAL(18,6),
    			@insertedLOKASYON		varchar(20),
    			@insertedDepolar_FID	int,
    			@maliyet				DECIMAL(18,6),
    			@sonHareketTarihi		DATETIME,
    			@InsertedDovizToplamMaliyet DECIMAL(18,6),
    			@DeletedDovizToplamMaliyet	DECIMAL(18,6),
    			@InsertedUretimDT_FID int,
    			@InsertedDepoTalepDT_FID int,
    			@deleted_StokDovizEderi DECIMAL(18,6),
    			@inserted_StokDovizEderi DECIMAL(18,6);
    
    	SELECT  @updatedStokFisi_FID	= StokFisi_FID,
    			@updatedStokFisiDT_ID	= StokFisiDT_ID,
    			@updatedStokFisiDT_FID	= StokFisiDT_FID,
    			@updatedDepolar_FID		= Depolar_FID,
    			@updatedDepolar_FID2	= Depolar_FID2,
    			@updatedIslemKodu		= IslemKodu,
    			@insertedStokKart_FID	= StokKart_FID,
    			@insertedGirenMiktar	= coalesce(GIRENMIKTAR, 0),
    			@insertedCikanMiktar	= coalesce(CIKANMIKTAR, 0),
    			@insertedBIRIMI			= BIRIMI,
    			@insertedREFCARP		= REFCARP,
    			@insertedLOKASYON		= LOKASYON,
    			@InsertedDovizToplamMaliyet = COALESCE(DVZTOPLAMMALIYET, 0),
    			@InsertedUretimDT_FID	= UretimDT_FID,
    			@InsertedDepoTalepDT_FID = DepoTalepDT_FID,
    			@inserted_IndMasHiz_FID	= IndMasHiz_FID,
    			@inserted_StokDovizEderi = STOKDOVIZEDERI
    		FROM inserted
    
    	SELECT	@deletedStokKart_FID	= StokKart_FID,
    			@deletedGirenMiktar		= coalesce(GIRENMIKTAR, 0),
    			@deletedCikanMiktar		= coalesce(CIKANMIKTAR, 0),
    			@DeletedDovizToplamMaliyet = COALESCE(DVZTOPLAMMALIYET, 0),
    			@deleted_IndMasHiz_FID				= IndMasHiz_FID,
    			@deleted_StokDovizEderi = STOKDOVIZEDERI
    		FROM deleted
    
    
    	IF ( (@updatedIslemKodu = 'ST_DepoTransferi') ) and @updatedStokFisiDT_FID IS NULL
    	BEGIN
    
    		UPDATE
    			STOKFISIDT
    		SET
    				StokFisi_FID = inserted.StokFisi_FID,
    				StokKart_FID = inserted.StokKart_FID,
    				Depolar_FID = inserted.Depolar_FID2,
    				ISLEMTARIHI = inserted.ISLEMTARIHI,
    				DONEM = inserted.DONEM,
    				TURU = inserted.TURU,
    				CARIKODU = inserted.CARIKODU,
    				ACIKLAMA = inserted.ACIKLAMA,
    				GIRENMIKTAR = inserted.CIKANMIKTAR,
    				CIKANMIKTAR = inserted.GIRENMIKTAR,
    				MIKTARI = inserted.MIKTARI,
    				REFBIRIMI = inserted.REFBIRIMI,
    				REFCARP = inserted.REFCARP,
    				BIRIMI = inserted.BIRIMI,
    				BIRIMFIYAT = inserted.BIRIMFIYAT,
    				PARABIRIMI = inserted.PARABIRIMI,
    				TOPLAM = inserted.TOPLAM,
    				OZELKOD = inserted.OZELKOD,
    				MASRAF = inserted.MASRAF,
    				IND = inserted.IND,
    				INDTL = inserted.INDTL,
    				KDV = inserted.KDV,
    				KDVTL = inserted.KDVTL,
    				DVZBIRIMFIYAT = inserted.DVZBIRIMFIYAT,
    				STOKDOVIZEDERI = inserted.STOKDOVIZEDERI,
    				IND2 = inserted.IND2,
    				IND3 = inserted.IND3,
    				IND4 = inserted.IND4,
    				SEVKTARIHI = inserted.SEVKTARIHI,
    				BIRIMMALIYET = inserted.BIRIMMALIYET,
    				TOPLAMMALIYET = inserted.TOPLAMMALIYET,
    				IRSALIYETARIHI = inserted.IRSALIYETARIHI,
    				KODU = inserted.KODU,
    				KALAN = inserted.KALAN,
    				ALTIND = inserted.ALTIND,
    				DVZBIRIMMALIYETI = inserted.DVZBIRIMMALIYETI,
    				DVZTOPLAMMALIYET = inserted.DVZTOPLAMMALIYET,
    				OZELKOD2 = inserted.OZELKOD2,
    				SATIR = inserted.SATIR,
    				BARKOD = inserted.BARKOD,
    				KDVSIZTOPLAM = inserted.KDVSIZTOPLAM,
    				SEVIYE = inserted.SEVIYE,
    				KALANTUTAR = inserted.KALANTUTAR,
    				LOKASYON = inserted.KARSILOKASYON,
    				KARSILOKASYON = inserted.LOKASYON,
    				EKACIKLAMA = inserted.EKACIKLAMA,
    				OZELKOD3 = inserted.OZELKOD3,
    				EKALAN = inserted.EKALAN,
    				TOTALSTOK = inserted.TOTALSTOK,
    				SATIRTUTARI = inserted.SATIRTUTARI,
    				STOKDOVIZI = inserted.STOKDOVIZI,
    				Seriler_FID = inserted.Seriler_FID,
    				ISLEMKODU = inserted.ISLEMKODU,
    				ANABIRIMFIYAT = inserted.ANABIRIMFIYAT,
    				GC_Tipi = inserted.GC_Tipi,
    				UretimMamul_FID = inserted.UretimMamul_FID,
    				URETICIKODU = inserted.URETICIKODU,
    				BakimMalzeme_FID = inserted.BakimMalzeme_FID,
    				TakimiBozma = inserted.TakimiBozma,
    				UretimDT_FID = inserted.UretimDT_FID,
    				Miktar2 = inserted.Miktar2,
    				Miktar3 = inserted.Miktar3
    		FROM
    			STOKFISIDT
    		INNER JOIN
    			inserted
    		ON
    			STOKFISIDT.StokFisiDT_FID = inserted.StokFisiDT_ID
    	END
    
    	IF (@updatedIslemKodu <> 'ST_DepoTransferi')
    	BEGIN
    
    		IF @insertedStokKart_FID <> @deletedStokKart_FID
    		BEGIN
    			SELECT TOP(1) @maliyet = DVZBIRIMMALIYETI, @sonHareketTarihi = ISLEMTARIHI FROM View_STOKHAREKETLERI_KISA
    			WHERE (StokKart_FID = @deletedStokKart_FID) AND (COALESCE(DVZBIRIMMALIYETI, 0) <> 0)  AND
    										( (ISLEMKODU = 'FT_Alis') OR
    										(ISLEMKODU = 'FT_Mustahsil') OR
    										(ISLEMKODU = 'ST_Devir') OR
    										(ISLEMKODU = 'ST_SairGiris') OR
    										(ISLEMKODU = 'ST_MalSayimi') OR
    										(ISLEMKODU = 'ST_UretimGiris'))
    			ORDER BY ISLEMTARIHI DESC
    
    			  UPDATE STOKKART SET SonHareketTarihi	 = @sonHareketTarihi,
    								  ALISFIYATI		 = CASE WHEN (COALESCE(@maliyet, 0) > 0) THEN @maliyet ELSE ALISFIYATI  END,
    								  GIREN				 = coalesce(GIREN, 0) - coalesce(@deletedGirenMiktar, 0),
    								  CIKAN				 = coalesce(CIKAN, 0) - coalesce(@deletedCikanMiktar, 0),
    								  AlisMiktari		 = coalesce(GIREN, 0) - coalesce(@deletedGirenMiktar, 0),
    								  DovizToplamMaliyet = COALESCE(DovizToplamMaliyet, 0) - COALESCE(@DeletedDovizToplamMaliyet, 0),
    								  Upt_Flg = 2
    					WHERE STOKKART.StokKart_ID = @deletedStokKart_FID;
    
    
     			SELECT TOP(1) @maliyet = DVZBIRIMMALIYETI, @sonHareketTarihi = ISLEMTARIHI FROM View_STOKHAREKETLERI_KISA
    			WHERE (StokKart_FID = @insertedStokKart_FID) AND (COALESCE(DVZBIRIMMALIYETI, 0) <> 0)  AND
    										( (ISLEMKODU = 'FT_Alis') OR
    										(ISLEMKODU = 'FT_Mustahsil') OR
    										(ISLEMKODU = 'ST_Devir') OR
    										(ISLEMKODU = 'ST_SairGiris') OR
    										(ISLEMKODU = 'ST_MalSayimi') OR
    										(ISLEMKODU = 'ST_UretimGiris'))
    			ORDER BY ISLEMTARIHI DESC
    
    			  UPDATE STOKKART SET SonHareketTarihi	 = @sonHareketTarihi,
    								  ALISFIYATI		 = CASE WHEN COALESCE(@maliyet, 0) > 0 THEN @maliyet ELSE ALISFIYATI  END,
    								  GIREN				 = coalesce(GIREN, 0) + coalesce(@insertedGirenMiktar, 0),
    								  CIKAN				 = coalesce(CIKAN, 0) + coalesce(@insertedCikanMiktar, 0),
    								  AlisMiktari		 = coalesce(GIREN, 0) + coalesce(@insertedGirenMiktar, 0),
    								  DovizToplamMaliyet = COALESCE(DovizToplamMaliyet, 0) + COALESCE(@InsertedDovizToplamMaliyet, 0),
    								  Upt_Flg = 2
    					WHERE STOKKART.StokKart_ID = @insertedStokKart_FID;
    		END
    		ELSE IF (@insertedGirenMiktar <> @deletedGirenMiktar) or (@insertedCikanMiktar <> @deletedCikanMiktar)
    		BEGIN
    			SELECT TOP(1) @maliyet = DVZBIRIMMALIYETI, @sonHareketTarihi = ISLEMTARIHI FROM View_STOKHAREKETLERI_KISA
    				WHERE (StokKart_FID = @insertedStokKart_FID) AND (COALESCE(DVZBIRIMMALIYETI, 0) <> 0)  AND
    										( (ISLEMKODU = 'FT_Alis') OR
    										(ISLEMKODU = 'FT_Mustahsil') OR
    										(ISLEMKODU = 'ST_Devir') OR
    										(ISLEMKODU = 'ST_SairGiris') OR
    										(ISLEMKODU = 'ST_MalSayimi') OR
    										(ISLEMKODU = 'ST_UretimGiris'))
    				ORDER BY ISLEMTARIHI DESC;
    
    			  UPDATE STOKKART SET GIREN				 = coalesce(GIREN, 0) + (coalesce(@insertedGirenMiktar, 0) - coalesce(@deletedGirenMiktar, 0)),
    								  CIKAN				 = coalesce(CIKAN, 0) + (coalesce(@insertedCikanMiktar, 0) - coalesce(@deletedCikanMiktar, 0)),
    								  AlisMiktari		 = coalesce(GIREN, 0) + (coalesce(@insertedGirenMiktar, 0) - coalesce(@deletedGirenMiktar, 0)),
    								  SonHareketTarihi	 = @sonHareketTarihi,
    								  ALISFIYATI		 = CASE WHEN COALESCE(@maliyet, 0) > 0 THEN @maliyet ELSE ALISFIYATI  END,
    								  DovizToplamMaliyet = COALESCE(DovizToplamMaliyet, 0) + COALESCE(@InsertedDovizToplamMaliyet, 0) - COALESCE(@DeletedDovizToplamMaliyet, 0),
    								  Upt_Flg = 2
    					WHERE STOKKART.StokKart_ID = @insertedStokKart_FID;
    		END
    		ELSE
    		BEGIN
    			SELECT TOP(1) @maliyet = DVZBIRIMMALIYETI, @sonHareketTarihi = ISLEMTARIHI FROM View_STOKHAREKETLERI_KISA
    				WHERE (StokKart_FID = @insertedStokKart_FID) AND (COALESCE(DVZBIRIMMALIYETI, 0) <> 0)  AND
    										( (ISLEMKODU = 'FT_Alis') OR
    										(ISLEMKODU = 'FT_Mustahsil') OR
    										(ISLEMKODU = 'ST_Devir') OR
    										(ISLEMKODU = 'ST_SairGiris') OR
    										(ISLEMKODU = 'ST_MalSayimi') OR
    										(ISLEMKODU = 'ST_UretimGiris'))
    				ORDER BY ISLEMTARIHI DESC;
    
    			  UPDATE STOKKART SET SonHareketTarihi	 = @sonHareketTarihi,
    								  ALISFIYATI		 = CASE WHEN COALESCE(@maliyet, 0) > 0 THEN @maliyet ELSE ALISFIYATI  END,
    								  DovizToplamMaliyet = COALESCE(DovizToplamMaliyet, 0) + COALESCE(@InsertedDovizToplamMaliyet, 0) - COALESCE(@DeletedDovizToplamMaliyet, 0),
    								  Upt_Flg = 2
    					WHERE STOKKART.StokKart_ID = @insertedStokKart_FID;
    		END
    
    	END
    
    
    	IF (@deleted_IndMasHiz_FID is not null)
    	BEGIN
    			IF (@islemKodu = 'ST_UretimGiris') or (@islemKodu = 'ST_SairGiris') or (@islemKodu = 'ST_Devir')
    			begin
    				UPDATE INDMASHIZ
    				SET BORC = coalesce(BORC, 0) - coalesce(@deleted_StokDovizEderi, 0) + coalesce(@inserted_StokDovizEderi, 0)
    				WHERE INDMASHIZ.IndMasHiz_ID in(Select IndMasHiz_FID From inserted)
    			end
    			IF (@islemKodu = 'ST_UretimCikis') or (@islemKodu = 'ST_SairCikis') or (@islemKodu = 'ST_FireFisi')
    			begin
    				UPDATE INDMASHIZ
    				SET ALACAK	= coalesce(ALACAK, 0) - coalesce(@deleted_StokDovizEderi, 0) + coalesce(@inserted_StokDovizEderi, 0)
    				WHERE INDMASHIZ.IndMasHiz_ID in(Select IndMasHiz_FID From inserted)
    			end
    	END
    
    if @InsertedDepoTalepDT_FID > 0
    UPDATE DEPOTALEPDT SET Gerceklesen = (SELECT SUM(MIKTARI) FROM STOKFISIDT Where DepoTalepDT_FID = @InsertedDepoTalepDT_FID)
    		WHERE DepoTalepDT_ID = @InsertedDepoTalepDT_FID
    
    if @InsertedUretimDT_FID > 0
    UPDATE URETIMDT SET HarcananMiktar = coalesce(HarcananMiktar, 0) + coalesce(@insertedCikanMiktar, 0) - coalesce(@deletedCikanMiktar, 0)
    	Where UretimDT_ID = @InsertedUretimDT_FID
    
    	UPDATE ALTSTOK SET 	BIRIMI			= @insertedBIRIMI,
    						REFCARP			= @insertedREFCARP,
    						LOKASYON		= @insertedLOKASYON,
    						Depolar_FID		= @updatedDepolar_FID
    		WHERE StokFisi_FID = @updatedStokFisiDT_ID;
    
    	IF (@updatedIslemKodu = 'ST_UretimCikis') and (@InsertedUretimDT_FID > 0)
    	EXEC DBO.SP$UretimHarcananRezerve @InsertedUretimDT_FID
    
    END;
    
    SET NOCOUNT OFF;
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_STOKFISIDT_After_Update.md`</small>
