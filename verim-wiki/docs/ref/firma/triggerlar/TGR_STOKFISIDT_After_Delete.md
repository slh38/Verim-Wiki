# TGR_STOKFISIDT_After_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Fişi (sayım, fire, üretim, transfer, devir fişleri)](../moduller/stokfisi.md) · **Belge durumu:** ✏️ taslak

> Silinen satırın etkisini STOKKART ve bağlı toplamlardan geri alır; ayna satırı siler; STOKFISIDT_DEL'e arşivler.

## Trigger bilgisi

- **Tablo:** [STOKFISIDT](../tablolar/STOKFISIDT.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [DEPOTALEPDT](../tablolar/DEPOTALEPDT.md) — kolonlar: `Gerceklesen`
- [STOKFISIDT](../tablolar/STOKFISIDT.md)
- [STOKFISIDT_DEL](../tablolar/STOKFISIDT_DEL.md) — kolonlar: `ACIKLAMA, ALTIND, ANABIRIMFIYAT, BAGLIMASRAF, BARKOD, BIRIMFIYAT, BIRIMI, BIRIMMALIYET, CARIADI, CARIKODU, CIKANMIKTAR, CariKart_FID, DONEM, DVZBIRIMFIYAT, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, Depolar_FID, Depolar_FID2, EKACIKLAMA, EKALAN, EKFIYAT1, EKFIYAT2, FATURANO, FFFaturaDT_FID, FFTUTARI, FasonDT_FID, Fatura_FID, GC_Tipi, GIRENMIKTAR, IND, IND2, IND3, IND4, INDTL, IRSALIYETARIHI, IR_SATIR, ISLEMKODU, ISLEMTARIHI, ISLEMTIPI, IS_IRSALIYEDEN` …
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `ALISFIYATI, AlisMiktari, CIKAN, DovizToplamMaliyet, GIREN, SonHareketTarihi, Upt_Flg`
- [URETIMDT](../tablolar/URETIMDT.md) — kolonlar: `HarcananMiktar`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

[FN$StokSonHareket](../fonksiyonlar/FN$StokSonHareket.md), [SP$UretimHarcananRezerve](../prosedurler/SP$UretimHarcananRezerve.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-02-12 13:48:30 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2026-04-04 15:52:14 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2026-02-11 08:24:19 |
| eTic·Adım | eticaret | A | 2026-11-17 12:04:38 |
| eTic·DBMob | eticaret | A | 2026-03-11 14:56:21 |
| Ürt·Elitra | uretim | A | 2026-02-18 16:48:17 |
| Ürt·Zelmira | uretim | A | 2026-03-30 09:30:18 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 09a9c901ac)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_STOKFISIDT_After_Delete]
       ON  dbo.STOKFISIDT
       AFTER DELETE
    AS
    BEGIN
    
    DECLARE @deletedIslemKodu			varchar(25),
    		@islemKodu					varchar(25),
    		@deletedStokFisiDT_ID		int,
    		@deletedStokKart_FID		int,
    		@deletedGirenMiktar			DECIMAL(18,6),
    		@deletedCikanMiktar			DECIMAL(18,6),
    		@maliyet					DECIMAL(18,6),
    		@DeletedDovizToplamMaliyet	DECIMAL(18,6),
    		@sonHareketTarihi			datetime,
    		@deletedUretimDT_FID		int,
    		@deletedDepoTalepDT_FID		int;
    
    SELECT  @deletedIslemKodu		= deleted.ISLEMKODU,
    		@deletedStokKart_FID	= deleted.StokKart_FID,
    		@deletedStokFisiDT_ID	= deleted.StokFisiDT_ID,
    		@deletedGirenMiktar		= deleted.GIRENMIKTAR,
    		@deletedCikanMiktar		= deleted.CIKANMIKTAR,
    		@DeletedDovizToplamMaliyet = COALESCE(DVZTOPLAMMALIYET, 0),
    		@deletedUretimDT_FID	=deleted.UretimDT_FID,
    		@deletedDepoTalepDT_FID = DepoTalepDT_FID
    	FROM deleted
    
    IF (@deletedIslemKodu = 'ST_DepoTransferi')
    BEGIN
    	DELETE FROM STOKFISIDT WHERE (StokFisiDT_FID = @deletedStokFisiDT_ID)
    END
    ELSE
    BEGIN
    
    	SELECT TOP(1) @maliyet = DVZBIRIMMALIYETI, @sonHareketTarihi = ISLEMTARIHI FROM FN$StokSonHareket(@deletedStokKart_FID)
    	ORDER BY ISLEMTARIHI DESC;
    
    	UPDATE STOKKART SET GIREN  = coalesce(GIREN, 0) - coalesce(@deletedGirenMiktar, 0),
    						CIKAN  = coalesce(CIKAN, 0) - coalesce(@deletedCikanMiktar, 0),
    						AlisMiktari = coalesce(GIREN, 0) - coalesce(@deletedGirenMiktar, 0),
    						SonHareketTarihi = @sonHareketTarihi,
    						ALISFIYATI = CASE WHEN COALESCE(@maliyet, 0) > 0 THEN @maliyet END,
    						DovizToplamMaliyet	= COALESCE(DovizToplamMaliyet, 0) - COALESCE(@DeletedDovizToplamMaliyet, 0),
    						Upt_Flg = 2
    	WHERE STOKKART.StokKart_ID = @deletedStokKart_FID
    END
    
    /* yukarıdaki modifiyeden sonra artık gereksiz.
    IF (@deletedIslemKodu = 'ST_Devir') or (@deletedIslemKodu = 'ST_UretimGiris') or (@deletedIslemKodu = 'ST_MalSayimi')
    BEGIN
    	SELECT TOP(1) @maliyet = DVZBIRIMMALIYETI, @sonHareketTarihi = ISLEMTARIHI FROM STOKFISIDT
    		WHERE (StokKart_FID = @deletedStokKart_FID) AND (COALESCE(DVZBIRIMMALIYETI, 0) <> 0)  AND
    										( (ISLEMKODU = 'FT_Alis') OR
    										(ISLEMKODU = 'FT_Mustahsil') OR
    										(ISLEMKODU = 'ST_Devir') OR
    										(ISLEMKODU = 'ST_MalSayimi') OR
    										(ISLEMKODU = 'ST_UretimGiris'))
    		ORDER BY ISLEMTARIHI DESC
    
    	UPDATE STOKKART SET SonHareketTarihi = @sonHareketTarihi,
    						ALISFIYATI = CASE WHEN COALESCE(@maliyet, 0) > 0 THEN @maliyet END,
    						DovizToplamMaliyet	= COALESCE(DovizToplamMaliyet, 0) - COALESCE(@DeletedDovizToplamMaliyet, 0)
    		WHERE STOKKART.StokKart_ID = @deletedStokKart_FID
    END
    */
    
    if @deletedDepoTalepDT_FID > 0
    UPDATE DEPOTALEPDT SET Gerceklesen = (SELECT SUM(MIKTARI) FROM STOKFISIDT Where DepoTalepDT_FID = @deletedDepoTalepDT_FID)
    		WHERE DepoTalepDT_ID = @deletedDepoTalepDT_FID
    
    if @deletedUretimDT_FID > 0
    UPDATE URETIMDT SET HarcananMiktar = coalesce(HarcananMiktar, 0) - coalesce(@deletedCikanMiktar, 0) Where UretimDT_ID = @deletedUretimDT_FID
    
    INSERT INTO STOKFISIDT_DEL (StokFisiDT_ID, StokFisi_FID, Fatura_FID, StokFisiDT_FID, StokKart_FID, CariKart_FID, SiparisDT_FID, FFFaturaDT_FID, IndMasHiz_FID, FasonDT_FID, Depolar_FID,
                          Depolar_FID2, TMP_Serino, ISLEMTARIHI, DONEM, TURU, CARIKODU, ACIKLAMA, GIRENMIKTAR, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI,
                          BIRIMFIYAT, PARABIRIMI, TOPLAM, OZELKOD, MASRAF, IND, INDTL, KDV, KDVTL, FATURANO, DVZBIRIMFIYAT, STOKDOVIZEDERI, IND2, IND3, IND4, SEVKTARIHI,
                          BIRIMMALIYET, TOPLAMMALIYET, IRSALIYETARIHI, SATICIPRIMORANI, SATICIPRIMI, KODU, KALAN, ALTIND, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, OZELKOD2,
                          SATIR, OTV, OTVTUTARI, BARKOD, KDVSIZTOPLAM, IR_SATIR, TEVKIFAT, TEVKIFAT_KDVSI, SEVIYE, KALANTUTAR, FFTUTARI, BAGLIMASRAF, ISLEMTIPI, LOKASYON,
                          KARSILOKASYON, CARIADI, EKFIYAT1, EKFIYAT2, EKACIKLAMA, OZELKOD3, EKALAN, TOTALSTOK, SATIRTUTARI, SATIRKARI, STOKDOVIZI, IS_IRSALIYEDEN,
                          Seriler_FID, ISLEMKODU, OzelKod_FID, OzelKod2_FID, OzelKod3_FID, ANABIRIMFIYAT, GC_Tipi)
    SELECT						StokFisiDT_ID, StokFisi_FID, Fatura_FID, StokFisiDT_FID, StokKart_FID, CariKart_FID, SiparisDT_FID, FFFaturaDT_FID, IndMasHiz_FID, FasonDT_FID, Depolar_FID,
    Depolar_FID2, TMP_Serino, ISLEMTARIHI, DONEM, TURU, CARIKODU, ACIKLAMA, GIRENMIKTAR, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI,
                          BIRIMFIYAT, PARABIRIMI, TOPLAM, OZELKOD, MASRAF, IND, INDTL, KDV, KDVTL, FATURANO, DVZBIRIMFIYAT, STOKDOVIZEDERI, IND2, IND3, IND4, SEVKTARIHI,
                          BIRIMMALIYET, TOPLAMMALIYET, IRSALIYETARIHI, SATICIPRIMORANI, SATICIPRIMI, KODU, KALAN, ALTIND, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, OZELKOD2,
                          SATIR, OTV, OTVTUTARI, BARKOD, KDVSIZTOPLAM, IR_SATIR, TEVKIFAT, TEVKIFAT_KDVSI, SEVIYE, KALANTUTAR, FFTUTARI, BAGLIMASRAF, ISLEMTIPI, LOKASYON,
                          KARSILOKASYON, CARIADI, EKFIYAT1, EKFIYAT2, EKACIKLAMA, OZELKOD3, EKALAN, TOTALSTOK, SATIRTUTARI, SATIRKARI, STOKDOVIZI, IS_IRSALIYEDEN,
                          Seriler_FID, ISLEMKODU, OzelKod_FID, OzelKod2_FID, OzelKod3_FID, ANABIRIMFIYAT, GC_Tipi
    FROM DELETED
    
    	IF (@deletedIslemKodu = 'ST_UretimCikis') and (@deletedUretimDT_FID > 0)
    	EXEC DBO.SP$UretimHarcananRezerve @deletedUretimDT_FID
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT ON;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_STOKFISIDT_After_Delete.md`</small>
