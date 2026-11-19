# TGR_STOKFISIDT_After_Insert

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Fişi (sayım, fire, üretim, transfer, devir fişleri)](../moduller/stokfisi.md) · **Belge durumu:** ✏️ taslak

> Depo transferinde karşı depoya ayna satır yazar; diğer fişlerde STOKKART giren/çıkan/maliyet, depo talebi gerçekleşen, üretim harcanan, indirim-masraf-hizmet borç/alacak günceller; geçici FaturaDT ID'lerini çözer.

## Trigger bilgisi

- **Tablo:** [STOKFISIDT](../tablolar/STOKFISIDT.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [DEPOTALEPDT](../tablolar/DEPOTALEPDT.md) — kolonlar: `Gerceklesen`
- [INDMASHIZ](../tablolar/INDMASHIZ.md) — kolonlar: `ALACAK, BORC`
- [STOKFISI](../tablolar/STOKFISI.md) — kolonlar: `FaturaDT_FID, Fatura_FID, Irsaliye_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `ACIKLAMA, ALTIND, ANABIRIMFIYAT, BARKOD, BIRIMFIYAT, BIRIMI, BIRIMMALIYET, CARIKODU, CIKANMIKTAR, DONEM, DVZBIRIMFIYAT, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, Depolar_FID, EKACIKLAMA, EKALAN, FaturaDT_FID, Fatura_FID, GC_Tipi, GIRENMIKTAR, IND, IND2, IND3, IND4, INDTL, IRSALIYETARIHI, ISLEMKODU, ISLEMTARIHI, ISLEMTIPI, Irsaliye_FID, KALAN, KALANTUTAR, KARSILOKASYON, KDV, KDVSIZTOPLAM, KDVTL, KODU, LOKASYON, MASRAF, MIKTARI` …
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `ALISFIYATI, AlisMiktari, CIKAN, DovizToplamMaliyet, GIREN, Upt_Flg`
- [URETIMDT](../tablolar/URETIMDT.md) — kolonlar: `HarcananMiktar`

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `FaturaDT_ID, Fatura_FID, Irsaliye_FID, TMP_Serino`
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

??? note "Sürüm A — eTic·V21, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, Ürt·Zelmira, Ürt·Brango  (hash 96cd8af265)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_STOKFISIDT_After_Insert]
       ON  [dbo].[STOKFISIDT]
       after INSERT
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    DECLARE @insertedStokFisi_FID	int,
    		@insertedStokFisi_ID	int,
    		@insertedStokFisiDT_ID	INT,
    		@insertedStokFisiDT_FID int,
    		@insertedDepolar_FID	int,
    		@insertedDepolar_FID2	int,
    		@insertedFaturaDT_FID	int,
    		@realFaturaDT_FID		int,
    		@realFatura_FID			int,
    		@realIrsaliye_FID		int,
    		@realStokFisi_FID		int,
    		@insertedStokKart_FID	int,
    		@insertedIslemKodu		varchar(25),
    		@insertedGirenMiktar	DECIMAL(18,6),
    		@insertedCikanMiktar	DECIMAL(18,6),
    		@maliyet				DECIMAL(18,6),
    		@sonHareketTarihi		DATETIME,
    		@InsertedDovizToplamMaliyet DECIMAL(18,6),
    		@inserted_IndMasHiz_FID DECIMAL(18,6),
    		@inserted_StokDovizEderi DECIMAL(18,6),
    		@InsertedUretimDT_FID int,
    		@InsertedDepoTalepDT_FID int;
    
    SELECT  @insertedStokKart_FID	= StokKart_FID,
    		@insertedStokFisi_FID	= StokFisi_FID,
    		@insertedStokFisiDT_ID	= StokFisiDT_ID,
    		@insertedStokFisiDT_FID = StokFisiDT_FID,
    		@insertedFaturaDT_FID	= FaturaDT_FID,
    		@insertedDepolar_FID	= Depolar_FID,
    		@insertedDepolar_FID2	= Depolar_FID2,
    		@insertedIslemKodu		= ISLEMKODU,
    		@insertedGirenMiktar	= COALESCE(GIRENMIKTAR, 0),
    		@insertedCikanMiktar	= COALESCE(CIKANMIKTAR, 0),
    		@InsertedDovizToplamMaliyet = COALESCE(DVZTOPLAMMALIYET, 0),
    		@InsertedUretimDT_FID = UretimDT_FID,
    		@InsertedDepoTalepDT_FID = DepoTalepDT_FID,
    		@inserted_IndMasHiz_FID = IndMasHiz_FID,
    		@inserted_StokDovizEderi = STOKDOVIZEDERI
    	FROM inserted
    
    IF (@insertedIslemKodu = 'ST_DepoTransferi') and (coalesce(@insertedStokFisiDT_FID,0) = 0)
    BEGIN
    	INSERT INTO STOKFISIDT(StokFisi_FID, StokFisiDT_FID, StokKart_FID, Depolar_FID,
                          ISLEMTARIHI, DONEM, TURU, CARIKODU, ACIKLAMA, GIRENMIKTAR, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI,
                          BIRIMFIYAT, PARABIRIMI, TOPLAM, OZELKOD, MASRAF, IND, INDTL, KDV, KDVTL, DVZBIRIMFIYAT, STOKDOVIZEDERI, IND2, IND3, IND4, SEVKTARIHI,
                          BIRIMMALIYET, TOPLAMMALIYET, IRSALIYETARIHI, KODU, KALAN, ALTIND, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, OZELKOD2,
                          SATIR, BARKOD, KDVSIZTOPLAM, SEVIYE, KALANTUTAR, ISLEMTIPI, LOKASYON, KARSILOKASYON,
    					  EKACIKLAMA, OZELKOD3, EKALAN, TOTALSTOK, SATIRTUTARI, STOKDOVIZI,
                          Seriler_FID, ISLEMKODU, OzelKod_FID, OzelKod2_FID, OzelKod3_FID, ANABIRIMFIYAT, GC_Tipi)
    
    	SELECT		StokFisi_FID, StokFisiDT_ID, StokKart_FID, Depolar_FID2,
                          ISLEMTARIHI, DONEM, TURU, CARIKODU, ACIKLAMA, CIKANMIKTAR, GIRENMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI,
                          BIRIMFIYAT, PARABIRIMI, TOPLAM, OZELKOD, MASRAF, IND, INDTL, KDV, KDVTL, DVZBIRIMFIYAT, STOKDOVIZEDERI, IND2, IND3, IND4, SEVKTARIHI,
                          BIRIMMALIYET, TOPLAMMALIYET, IRSALIYETARIHI, KODU, KALAN, ALTIND, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, OZELKOD2,
                          SATIR, BARKOD, KDVSIZTOPLAM, SEVIYE, KALANTUTAR, ISLEMTIPI, KARSILOKASYON, LOKASYON,
                            EKACIKLAMA, OZELKOD3, EKALAN, TOTALSTOK, SATIRTUTARI, STOKDOVIZI,
                          Seriler_FID, ISLEMKODU, OzelKod_FID, OzelKod2_FID, OzelKod3_FID, ANABIRIMFIYAT, GC_Tipi
    	FROM inserted;
    END
    
    IF (@insertedIslemKodu <> 'ST_DepoTransferi')
    BEGIN
    
    	SELECT TOP(1) @maliyet = DVZBIRIMMALIYETI, @sonHareketTarihi = ISLEMTARIHI FROM View_STOKHAREKETLERI_KISA
    				WHERE (StokKart_FID = @insertedStokKart_FID) AND (COALESCE(DVZBIRIMMALIYETI, 0) <> 0)  AND
    										( (ISLEMKODU = 'FT_Alis') OR
    										(ISLEMKODU = 'FT_Mustahsil') OR
    										(ISLEMKODU = 'ST_Devir') OR
    										(ISLEMKODU = 'ST_SairGiris') OR
    										(ISLEMKODU = 'ST_MalSayimi') OR
    										(ISLEMKODU = 'ST_UretimGiris'))
    				ORDER BY ISLEMTARIHI DESC
    
    	UPDATE STOKKART SET GIREN = coalesce(GIREN, 0) + coalesce(@insertedGirenMiktar, 0),
    					    CIKAN = coalesce(CIKAN, 0) + coalesce(@insertedCikanMiktar, 0),
    					    AlisMiktari = coalesce(GIREN, 0) + coalesce(@insertedGirenMiktar, 0),
    						DovizToplamMaliyet	= COALESCE(DovizToplamMaliyet, 0) + COALESCE(@InsertedDovizToplamMaliyet, 0),
    						ALISFIYATI = CASE WHEN (COALESCE(@maliyet, 0) > 0) THEN @maliyet ELSE ALISFIYATI END,
    						Upt_Flg = 2
    		WHERE STOKKART.StokKart_ID = @insertedStokKart_FID;
    END;
    
    
    if @InsertedDepoTalepDT_FID > 0
    UPDATE DEPOTALEPDT SET Gerceklesen = (SELECT SUM(MIKTARI) FROM STOKFISIDT Where DepoTalepDT_FID = @InsertedDepoTalepDT_FID)
    		WHERE DepoTalepDT_ID = @InsertedDepoTalepDT_FID
    
    if @InsertedUretimDT_FID > 0
    UPDATE URETIMDT SET HarcananMiktar = coalesce(HarcananMiktar, 0) + coalesce(@insertedCikanMiktar, 0) Where UretimDT_ID = @InsertedUretimDT_FID
    
    	IF (@insertedIslemKodu = 'ST_UretimCikis') and (@InsertedUretimDT_FID > 0)
    	EXEC DBO.SP$UretimHarcananRezerve @InsertedUretimDT_FID
    
    
    	IF (@inserted_IndMasHiz_FID is not null)
    	BEGIN
    			IF (@insertedIslemKodu = 'ST_UretimGiris') or (@insertedIslemKodu = 'ST_SairGiris') or (@insertedIslemKodu = 'ST_Devir')
    			begin
    				UPDATE INDMASHIZ
    				SET BORC = coalesce(BORC, 0) + coalesce(@inserted_StokDovizEderi, 0)
    				WHERE INDMASHIZ.IndMasHiz_ID in(Select IndMasHiz_FID From inserted)
    			end
    			IF (@insertedIslemKodu = 'ST_UretimCikis') or (@insertedIslemKodu = 'ST_SairCikis') or (@insertedIslemKodu = 'ST_FireFisi')
    			begin
    				UPDATE INDMASHIZ
    				SET ALACAK	= coalesce(ALACAK, 0) + coalesce(@inserted_StokDovizEderi, 0)
    				WHERE INDMASHIZ.IndMasHiz_ID in(Select IndMasHiz_FID From inserted)
    			end
    	END
    
    if @insertedFaturaDT_FID < 0
    BEGIN
    	SELECT	@realFaturaDT_FID	= FaturaDT_ID,
    			@realFatura_FID		= Fatura_FID,
    			@realIrsaliye_FID	= Irsaliye_FID
    		FROM dbo.FATURADT
    		WHERE TMP_Serino = @insertedFaturaDT_FID;
    
    	SELECT	@realStokFisi_FID	= StokFisi_ID
    		FROM dbo.STOKFISI
    		WHERE FaturaDT_FID = @insertedFaturaDT_FID;
    
    	IF @realStokFisi_FID is null
    		SELECT	@realStokFisi_FID	= StokFisi_ID
    			FROM dbo.STOKFISI
    			WHERE FaturaDT_FID = @realFaturaDT_FID;
    
    	SET Context_Info 0x55555;
    
    	UPDATE STOKFISIDT	SET StokFisi_FID	= @realStokFisi_FID,
    							Fatura_FID		= @realFatura_FID,
    							FaturaDT_FID	= @realFaturaDT_FID,
    							Irsaliye_FID	= @realIrsaliye_FID
    						WHERE FaturaDT_FID = @insertedFaturaDT_FID;
    
    	UPDATE STOKFISI		SET FaturaDT_FID	= @realFaturaDT_FID,
    							Fatura_FID		= @realFatura_FID,
    							Irsaliye_FID	= @realIrsaliye_FID
    						WHERE FaturaDT_FID = @insertedFaturaDT_FID;
    
    	SET Context_Info 0x44444;
    END
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT OFF;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_STOKFISIDT_After_Insert.md`</small>
