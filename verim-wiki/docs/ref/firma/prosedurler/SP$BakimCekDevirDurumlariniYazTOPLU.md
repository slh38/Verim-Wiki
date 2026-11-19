# SP$BakimCekDevirDurumlariniYazTOPLU

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Bakım — tüm çeklerin durum ve son devir bilgilerini bordro satırlarından yeniden yazar (imleçle).

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [CEKKART](../tablolar/CEKKART.md) — kolonlar: `DEVIRHESAPADI, DEVIRHESAPKODU, DEVIRHESAPNO, DEVIRTARIHI, DURUMKODU`

## Okuduğu tablolar / view'lar

- [CEKBORDRODT](../tablolar/CEKBORDRODT.md) — kolonlar: `CekBordroDT_ID, CekBordro_FID, CekKart_FID, DEVIRYERI, DURUMKODU, DVRHESAPADI, DVRHESAPKODU, DevirKart_FID, FISTURU, ISLEMTARIHI, IslemKodu`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | B | 2020-08-21 13:36:20 |
| Sip·V1 | siparis | A | 2026-10-13 12:28:43 |
| Rest·V2 | restoran | A | 2026-10-13 12:29:50 |
| Mezb·V3 | mezbaha | A | 2026-10-13 12:31:02 |
| Topt·V8 | toptan | A | 2026-10-13 12:32:16 |
| eTic·Adım | eticaret | A | 2026-10-17 12:37:47 |
| eTic·DBMob | eticaret | A | 2026-08-24 14:51:38 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:04:40 |
| Ürt·Zelmira | uretim | A | 2026-03-30 09:30:18 |
| Ürt·Brango | uretim | A | 2026-11-11 10:37:03 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 79c478e1de)"

    ````sql
    
    
    CREATE PROC dbo.[SP$BakimCekDevirDurumlariniYazTOPLU]
    
    AS
    
    BEGIN
    
    DECLARE @updated_CekKart_FID		int,
    		@updated_DurumKodu			varchar(20),
    		@updated_DevirKart_FID		int,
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
    
    
    
    DECLARE @xID INT
    DECLARE SILINENLER CURSOR FOR SELECT CekKart_ID  FROM CEKKART
    OPEN SILINENLER
    FETCH NEXT FROM SILINENLER INTO @xID
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    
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
    		FROM CEKBORDRODT
    		WHERE (  CekBordroDT_ID = ( SELECT MAX(CekBordroDT_ID) FROM CEKBORDRODT WHERE (CekKart_FID = @xID) AND (ISLEMKODU <> 'CK_CekTahsilCiro') )  );
    
    UPDATE CEKKART
    	SET DURUMKODU		= @updated_DurumKodu,
    		DEVIRHESAPADI	= @updated_DevirHesapAdi,
    		DEVIRHESAPKODU	= @updated_DevirHesapKodu,
    		DEVIRHESAPNO	= @updated_DevirKart_FID,
    		DEVIRTARIHI		= @updated_BordroTarihi
    	WHERE (CekKart_ID	= @xID);
    
    	FETCH NEXT FROM SILINENLER INTO  @xID
    END
    CLOSE SILINENLER
    DEALLOCATE SILINENLER
    
    SELECT 'bitti';
    
    END
    ````

??? note "Sürüm B — Rest·Altın  (hash 74e5a2ea51)"

    ````sql
    
    
    CREATE PROC dbo.[SP$BakimCekDevirDurumlariniYazTOPLU]
    
    AS
    
    BEGIN
    
    DECLARE @updated_CekKart_FID		int,
    		@updated_DurumKodu			varchar(20),
    		@updated_DevirKart_FID		int,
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
    
    
    
    DECLARE @xID INT
    DECLARE SILINENLER CURSOR FOR SELECT CekKart_ID  FROM CEKKART
    OPEN SILINENLER
    FETCH NEXT FROM SILINENLER INTO @xID
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    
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
    		FROM CEKBORDRODT
    		WHERE (  CekBordroDT_ID = ( SELECT MAX(CekBordroDT_ID) FROM CEKBORDRODT WHERE (CekKart_FID = @xID) AND (ISLEMKODU <> 'CK_CekTahsilCiro') )  );
    
    UPDATE CEKKART
    	SET DURUMKODU		= @updated_DurumKodu,
    		DEVIRHESAPADI	= @updated_DevirHesapAdi,
    		DEVIRHESAPKODU	= @updated_DevirHesapKodu,
    		DEVIRHESAPNO	= @updated_DevirKart_FID,
    		DEVIRTARIHI		= @updated_BordroTarihi
    	WHERE (CekKart_ID	= @xID);
    
    	FETCH NEXT FROM SILINENLER INTO  @xID
    END
    CLOSE SILINENLER
    DEALLOCATE SILINENLER
    
    SELECT 'bitti!';
    
    END
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$BakimCekDevirDurumlariniYazTOPLU.md`</small>
