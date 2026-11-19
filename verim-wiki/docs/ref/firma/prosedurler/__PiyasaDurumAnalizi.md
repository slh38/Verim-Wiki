# __PiyasaDurumAnalizi

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Rakip fiyat analizi: HB ve Trendyol'da izlenen ürünler için en düşük/en yüksek hedef fiyat, kendi güncel fiyatı ('Hepsiburada Fiyatı' / 'Trendyol Fiyatı' fiyat grubu adıyla) ve son görülen rakip fiyatı/adı. İmleçlerle çalışır, sadece okur.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `BARKODU, BirimFiyati, FiyatGrubu_FID, StokKart_FID`
- [FIYATGRUBU](../tablolar/FIYATGRUBU.md) — kolonlar: `FiyatGrubu_ID, Tanim`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `STOKADI, STOKKODU, StokKart_ID`
- [__HBRakipFiyat](../tablolar/__HBRakipFiyat.md) — kolonlar: `Id, SatisFiyati`
- [__HBRakipler](../tablolar/__HBRakipler.md) — kolonlar: `Id, RakipAdi`
- [__HBUrunBilgisi](../tablolar/__HBUrunBilgisi.md) — kolonlar: `BARKODU, MaxFiyat, MinFiyat, StokKart_FID`
- [__HBUrunFiyat](../tablolar/__HBUrunFiyat.md) — kolonlar: `BARKODU, Id, RakipFiyat_FID, Rakip_FID, StokKart_FID`
- [__TRRakipFiyat](../tablolar/__TRRakipFiyat.md) — kolonlar: `Id, SatisFiyati`
- [__TRRakipler](../tablolar/__TRRakipler.md) — kolonlar: `Id, RakipAdi`
- [__TRUrunBilgisi](../tablolar/__TRUrunBilgisi.md) — kolonlar: `BARKODU, MaxFiyat, MinFiyat, StokKart_FID`
- [__TRUrunFiyat](../tablolar/__TRUrunFiyat.md) — kolonlar: `BARKODU, Id, RakipFiyat_FID, Rakip_FID, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:25 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:46 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:45 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:22 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:55 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 75eae305fb)"

    ````sql
    
    	CREATE PROCEDURE [dbo].[__PiyasaDurumAnalizi]
    
    	AS
    	BEGIN
    		SET NOCOUNT ON;
    
    		DECLARE @PiyasaBilgisi TABLE
    		(
    			StokId INT,
    			Kodu VARCHAR(30),
    			Adi VARCHAR(100),
    			BARKODU varchar(50),
    			HBMaxFiyat DECIMAL(18, 6),
    			HBMinFiyat DECIMAL(18,6),
    			HBGuncelFiyat DECIMAL(18, 6),
    			HBRakipFiyat DECIMAL(18, 6),
    			HBRakipAdi VARCHAR(50),
    			TRMaxFiyat DECIMAL(18, 6),
    			TRMinFiyat DECIMAL(18,6),
    			TRGuncelFiyat DECIMAL(18, 6),
    			TRRakipFiyat DECIMAL(18, 6),
    			TRRakipAdi VARCHAR(50)
    		)
    
    		declare @stokKart_FID int, @barkod varchar(20)
    		declare crs_full cursor for
    				select __HBUrunBilgisi.StokKart_FID, __HBUrunBilgisi.BARKODU from __HBUrunBilgisi
    				union all
    				select __TRUrunBilgisi.StokKart_FID, __TRUrunBilgisi.BARKODU from __TRUrunBilgisi
    		open crs_full
    		fetch next from crs_full into @stokKart_FID, @barkod
    		while @@FETCH_STATUS = 0
    		BEGIN
    			if not exists(SELECT StokId, BARKODU FROM @PiyasaBilgisi as pb where pb.StokId = @stokKart_FID and pb.BARKODU = @barkod)
    				BEGIN
    					insert into @PiyasaBilgisi
    					(StokId, Kodu, Adi, BARKODU)
    					values
    					(@stokKart_FID, (Select STOKKART.STOKKODU from STOKKART where STOKKART.StokKart_ID = @stokKart_FID), (Select STOKKART.STOKADI from STOKKART where STOKKART.StokKart_ID = @stokKart_FID), @barkod)
    				END
    			FETCH NEXT FROM crs_full INTO @stokKart_FID, @barkod
    		END
    		CLOSE crs_full
    		DEALLOCATE crs_full
    
    		DECLARE @HBStokId INT, @HbBarkod varchar(50)
    		DECLARE CRS_HB CURSOR FOR
    			SELECT StokId, BARKODU FROM @PiyasaBilgisi
    		OPEN CRS_HB
    		FETCH NEXT FROM CRS_HB INTO @HBStokId, @HbBarkod
    		WHILE @@FETCH_STATUS = 0
    		BEGIN
    			UPDATE @PiyasaBilgisi SET
    				HBMaxFiyat = (SELECT MaxFiyat FROM __HBUrunBilgisi WHERE StokKart_FID = @HBStokId and BARKODU = @HbBarkod),
    				HBMinFiyat = (SELECT MinFiyat FROM __HBUrunBilgisi WHERE StokKart_FID = @HBStokId and BARKODU = @HbBarkod),
    				HBGuncelFiyat = (SELECT BirimFiyati FROM FIYAT WHERE StokKart_FID = @HBStokId AND FiyatGrubu_FID = (SELECT FiyatGrubu_ID FROM FIYATGRUBU WHERE Tanim = 'Hepsiburada Fiyatı') and BARKODU=@HbBarkod),
    				HBRakipFiyat = (SELECT SatisFiyati FROM __HBRakipFiyat WHERE Id = (SELECT RakipFiyat_FID FROM __HBUrunFiyat WHERE Id = (SELECT MAX(ID) FROM __HBUrunFiyat WHERE StokKart_FID = @HBStokId and BARKODU = @HbBarkod))),
    				HBRakipAdi = (SELECT RakipAdi FROM __HBRakipler WHERE Id = (SELECT Rakip_FID FROM __HBUrunFiyat WHERE Id = (SELECT MAX(ID) FROM __HBUrunFiyat where StokKart_FID = @HBStokId and BARKODU = @HbBarkod)))
    					WHERE StokId = @HBStokId and BARKODU = @HbBarkod
    
    			FETCH NEXT FROM CRS_HB INTO @HBStokId, @HbBarkod
    		END
    		CLOSE CRS_HB
    		DEALLOCATE CRS_HB
    
    		DECLARE @TRStokId INT, @TRBarkod varchar(50)
    		DECLARE CRS_TR CURSOR FOR
    			SELECT StokId, BARKODU FROM @PiyasaBilgisi
    		OPEN CRS_TR
    		FETCH NEXT FROM CRS_TR INTO @TRStokId, @TRBarkod
    		WHILE @@FETCH_STATUS = 0
    		BEGIN
    			UPDATE @PiyasaBilgisi SET
    				TRMaxFiyat = (SELECT MaxFiyat FROM __TRUrunBilgisi WHERE StokKart_FID = @TRStokId and BARKODU = @TRBarkod),
    				TRMinFiyat = (SELECT MinFiyat FROM __TRUrunBilgisi WHERE StokKart_FID = @TRStokId and BARKODU = @TRBarkod),
    				TRGuncelFiyat = (SELECT BirimFiyati FROM FIYAT WHERE StokKart_FID = @TRStokId AND FiyatGrubu_FID = (SELECT FiyatGrubu_ID FROM FIYATGRUBU WHERE Tanim = 'Trendyol Fiyatı')  and BARKODU = @TRBarkod),
    				TRRakipFiyat = (SELECT SatisFiyati FROM __TRRakipFiyat WHERE Id = (SELECT RakipFiyat_FID FROM __TRUrunFiyat WHERE Id = (SELECT MAX(ID) FROM __TRUrunFiyat WHERE StokKart_FID = @TRStokId  and BARKODU = @TRBarkod))),
    				TRRakipAdi = (SELECT RakipAdi FROM __TRRakipler WHERE Id = (SELECT Rakip_FID FROM __TRUrunFiyat WHERE Id = (SELECT MAX(ID) FROM __TRUrunFiyat  where StokKart_FID = @TRStokId and BARKODU = @TRBarkod)))
    					WHERE StokId = @TRStokId  and BARKODU = @TRBarkod
    			FETCH NEXT FROM CRS_TR INTO @TRStokId, @TRBarkod
    		END
    		CLOSE CRS_TR
    		DEALLOCATE CRS_TR
    
    		SELECT * FROM @PiyasaBilgisi
    	END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__PiyasaDurumAnalizi.md`</small>
