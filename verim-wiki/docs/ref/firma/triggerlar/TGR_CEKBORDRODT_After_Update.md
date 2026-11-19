# TGR_CEKBORDRODT_After_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Bordro satırı değişince CEKKART bilgilerini eşitler.

## Trigger bilgisi

- **Tablo:** [CEKBORDRODT](../tablolar/CEKBORDRODT.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [CEKKART](../tablolar/CEKKART.md) — kolonlar: `DEVIRHESAPADI, DEVIRHESAPKODU, DEVIRHESAPNO, DEVIRTARIHI, DURUMKODU`

## Okuduğu tablolar / view'lar

- [CEKBORDRODT](../tablolar/CEKBORDRODT.md) — kolonlar: `CekBordroDT_ID, CekKart_FID, IslemKodu`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:17 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 48e400a0ce)"

    ````sql
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER dbo.[TGR_CEKBORDRODT_After_Update]
       ON  [dbo].[CEKBORDRODT]
       AFTER UPDATE
    AS
    BEGIN
    
    SET NOCOUNT ON;
    
    	DECLARE @updated_CekKart_FID		int,
    			@updated_DurumKodu			varchar(20),
    			@updated_DevirKart_FID		int,
    			@deleted_DevirKart_FID		int,
    			@updated_DevirHesapKodu		varchar(20),
    			@updated_DevirHesapAdi		varchar(75),
    			@updated_DevirYeri			varchar(30),
    			@updated_DevirTarihi		date,
    			@updated_IslemKodu			varchar(25),
    			@updated_FisTuru			varchar(25),
    			@updated_BordroTarihi		date,
    			@updated_BordroSaati		time(0),
    			@cekBordro_ID				int,
    			@cekBordroDT_ID				int,
    			@cekTurKodu					varchar(25),
    			@islemKodu					varchar(25),
    			@islemSaati					time(0),
    			@islemTarihi				date,
    			@provizyon					decimal(18,6),
    			@cekTutari					decimal(18,6),
    			@cekParabirimi				varchar(5),
    			@cekIslemKuru				decimal(18,6),
    			@cekTarihi					date,
    			@cekHesapAdi				varchar(75),
    			@cekinBankasi				int;
    
    
    	DECLARE @sonSeriNo varchar(25), @artmisSeriNo varchar(25)
    
    	SET 	@islemSaati					= CONVERT( TIME(0), GETDATE() );
    	SET 	@islemTarihi				= CONVERT( DATE, GETDATE() );
    
    	SELECT  @cekBordroDT_ID				= CekBordroDT_ID,
    			@cekBordro_ID				= CekBordro_FID,
    			@updated_CekKart_FID		= CekKart_FID,
    			@updated_DurumKodu			= DURUMKODU,
    			@updated_DevirKart_FID		= DevirKart_FID,
    			@updated_DevirYeri			= DEVIRYERI,
    			@updated_DevirHesapKodu		= DVRHESAPKODU,
    			@updated_DevirHesapAdi		= DVRHESAPADI,
    			@updated_IslemKodu			= IslemKodu,
    			@updated_FisTuru			= FISTURU,
    			@updated_BordroTarihi		= ISLEMTARIHI
    			FROM inserted;
    
    	SELECT @deleted_DevirKart_FID		= DevirKart_FID
    		FROM deleted;
    
    	IF @updated_IslemKodu is null
    		SET @updated_IslemKodu = '';
    
    	IF @deleted_DevirKart_FID <> @updated_DevirKart_FID
    	BEGIN
    		IF @updated_IslemKodu <> 'CK_CekTahsilCiro'
    			UPDATE CEKKART
    				SET DURUMKODU		= @updated_DurumKodu,
    					DEVIRHESAPADI	= @updated_DevirHesapAdi,
    					DEVIRHESAPKODU	= @updated_DevirHesapKodu,
    					DEVIRHESAPNO	= @updated_DevirKart_FID,
    					DEVIRTARIHI		= @updated_BordroTarihi
    				WHERE (CekKart_ID	= @updated_CekKart_FID)
    				  and (  @cekBordroDT_ID = ( SELECT MAX(CekBordroDT_ID) FROM CEKBORDRODT WHERE (CekKart_FID = @updated_CekKart_FID) AND ((ISLEMKODU <> 'CK_CekTahsilCiro') OR (ISLEMKODU IS NULL)))  );
    		ELSE IF @updated_IslemKodu = 'CK_CekTahsilCiro'
    			UPDATE CEKKART
    				SET DURUMKODU		= @updated_DurumKodu
    				WHERE (CekKart_ID	= @updated_CekKart_FID)
    				  and (  @cekBordroDT_ID = ( SELECT MAX(CekBordroDT_ID) FROM CEKBORDRODT WHERE (CekKart_FID = @updated_CekKart_FID) AND ((ISLEMKODU <> 'CK_CekTahsilCiro') OR (ISLEMKODU IS NULL)) )  );
    
    	END
    		-- SET NOCOUNT ON added to prevent extra result sets from
    		-- interfering with SELECT statements.
    
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_CEKBORDRODT_After_Update.md`</small>
