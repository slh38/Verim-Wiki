# __TakimStoklariniGetir

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Bir takım ürünün bileşenlerini cariye göre fiyatlarıyla döndürür (sipariş/satış ekranı).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@StokKart_ID` | int |  |
| 2 | `@CariKart_FID` | int |  |
| 3 | `@SiparisSatiri` | varchar(10) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `CariKart_ID, FiyatGrubu_FID`
- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `BirimFiyati, Birimi, CariKart_FID, FiyatGrubu_FID, StokKart_FID`
- [SECENEK](../tablolar/SECENEK.md) — kolonlar: `FiyatGrubu_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `StokGrubu_FID, StokKart_ID`
- [TAKIMURUN](../tablolar/TAKIMURUN.md) — kolonlar: `Birimi, Miktar, StokAdi, StokKart2_FID, StokKart_FID, StokKodu, TakimUrun_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:25 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:45 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:22 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:56 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 0d68b9a2ff)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__TakimStoklariniGetir]
    	@StokKart_ID int,
    	@CariKart_FID int,
    	@SiparisSatiri varchar(10)
    as
    BEGIN
    		DECLARE @StokKart TABLE
    	(
    		ID int,
    		StokKart_FID int,
    		StokAdi varchar(200),
    		StokKodu varchar(50),
    		Miktar decimal(18,6),
    		Birimi varchar(20),
    		Fiyat decimal(18,6),
    		WebSiparisTakimDT_ID int,
    		Satir varchar(20)
    	)
    
    	insert into @StokKart(ID, StokKart_FID, StokAdi, StokKodu,Miktar, Birimi, WebSiparisTakimDT_ID, Satir)(select TakimUrun_ID, StokKart_FID, StokAdi, StokKodu, Miktar, Birimi,
    	(Select StokGrubu_FID from STOKKART where STOKKART.StokKart_ID = TAKIMURUN.StokKart_FID) as WebSiparisTakimDT_ID,
    	 @SiparisSatiri +'-' +RIGHT('0000'+CAST(ROW_NUMBER() OVER(ORDER BY TAKIMURUN.TakimUrun_ID) AS VARCHAR(4)),4) as Satir from TAKIMURUN where StokKart2_FID = @StokKart_ID)
    
    		DECLARE @ID INT, @StokKartID INT, @StokBirim varchar(20)
    
    		DECLARE crs_stoklist CURSOR FOR
    		SELECT ID, StokKart_FID, Birimi FROM @StokKart
    
    		OPEN crs_stoklist
    
    		FETCH NEXT FROM crs_stoklist INTO @ID, @StokKartID, @StokBirim
    
    		WHILE @@FETCH_STATUS =0
    			BEGIN
    				DECLARE @Yapildi bit
    		SET @Yapildi = 0
    
    		IF((SELECT COUNT(*) FROM FIYAT WHERE CariKart_FID = @CariKart_FID AND StokKart_FID = @StokKartID AND Birimi = @StokBirim) > 0)
    		BEGIN
    			UPDATE @StokKart SET Fiyat = (SELECT TOP 1 BirimFiyati FROM FIYAT WHERE CariKart_FID = @CariKart_FID AND StokKart_FID = @StokKartID AND Birimi = @StokBirim) where ID = @ID
    			SET @Yapildi = 1
    		END
    		IF (@Yapildi = 0)
    		BEGIN
    			IF ((SELECT COUNT(*) FROM FIYAT WHERE StokKart_FID = @StokKartID AND CariKart_FID IS NULL AND Birimi = @StokBirim AND FiyatGrubu_FID = (SELECT FiyatGrubu_FID FROM CARIKART WHERE CariKart_ID = @CariKart_FID))>0)
    			BEGIN
    				UPDATE @StokKart SET Fiyat = (SELECT TOP 1 BirimFiyati FROM FIYAT WHERE StokKart_FID = @StokKartID AND CariKart_FID IS NULL AND Birimi = @StokBirim AND FiyatGrubu_FID = (SELECT FiyatGrubu_FID FROM CARIKART WHERE CariKart_ID = @CariKart_FID)) where ID = @ID
    				SET @Yapildi = 1
    			END
    		END
    		IF (@Yapildi = 0)
    		BEGIN
    			DECLARE @VarsayilanFiyatGrubu int
    			SET @VarsayilanFiyatGrubu = (SELECT FiyatGrubu_FID FROM SECENEK)
    			IF ((SELECT COUNT(*) FROM FIYAT WHERE StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @VarsayilanFiyatGrubu AND CariKart_FID IS NULL ) > 0)
    			BEGIN
    				UPDATE @StokKart SET Fiyat = (SELECT TOP 1 BirimFiyati FROM FIYAT WHERE StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @VarsayilanFiyatGrubu AND CariKart_FID IS NULL) where ID = @ID
    				SET @Yapildi = 1
    			END
    		END
    		IF (@Yapildi = 0)
    		BEGIN
    			UPDATE @StokKart SET Fiyat = 0 where ID = @ID
    		END
    
    				FETCH NEXT FROM crs_stoklist INTO @ID, @StokKartID, @StokBirim
    
    			END
    
    		CLOSE crs_stoklist
    
    		DEALLOCATE crs_stoklist
    
    	 select StokKart_FID, StokAdi, StokKodu, Birimi, Miktar, ISNULL(Fiyat, 0) as Fiyat, WebSiparisTakimDT_ID, Satir from @StokKart
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__TakimStoklariniGetir.md`</small>
