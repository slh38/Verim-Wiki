# __MaliyetHesapla

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> SECENEK'teki maliyet tipine (son alış, ortalama, fiyat listesi…) göre bir stoğun birim maliyetini hesaplar (döviz kuru dahil).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@StokKartId` | int |  |
| 2 | `@Birimi` | varchar(10) |  |
| 3 | `@KdvDahil` | bit |  |
| 4 | `@Maliyet` | decimal(18,6) | OUTPUT |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `BIRIMFIYAT, FaturaDT_ID, ISLEMKODU, StokKart_FID`
- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `BirimFiyati, Birimi, CariKart_FID, FiyatGrubu_FID, KdvDurumKodu, ParaBirimi, StokKart_FID`
- [KURTBL](../tablolar/KURTBL.md) — kolonlar: `DOVIZTURU, KISAAD, SERBESTKURU, TARIH`
- [SECENEK](../tablolar/SECENEK.md) — kolonlar: `FiyatGrubu_FID, MALIYETTURU, MaliyetFiyatGrubu_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `DOVIZTURU, FIFOMALIYETI, KDV, ORTMALIYET, StokKart_ID`

## Çağırdığı prosedür / fonksiyonlar

[__SonHareketEderiAl](../fonksiyonlar/__SonHareketEderiAl.md)

## Bu nesneyi kullananlar

[__HizliUretim](../prosedurler/__HizliUretim.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:25 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:46 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:44 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:20 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:55 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 9731282f66)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__MaliyetHesapla]
    	@StokKartId INT,
    	@Birimi VARCHAR(10),
    	@KdvDahil BIT,
    	@Maliyet DECIMAL(18,6) OUTPUT
    AS
    BEGIN
    	SET NOCOUNT ON;
    	--- TANIMLAMALAR ---
    	DECLARE
    		@MaliyetTipi VARCHAR(20) = (SELECT TOP 1 MALIYETTURU FROM SECENEK),
    		@MaliyetFiyatGrubuId INT = (SELECT TOP 1 MaliyetFiyatGrubu_FID FROM SECENEK),
    		@FiyatGrubuId INT = (SELECT TOP 1 FiyatGrubu_FID FROM SECENEK),
    		@Doviz VARCHAR(5) = (SELECT DOVIZTURU FROM STOKKART WHERE StokKart_ID = @StokKartId)
    	DECLARE
    		@Kur DECIMAL(18, 6) = (CASE WHEN @Doviz != 'TL' THEN (SELECT TOP 1 SERBESTKURU FROM KURTBL WHERE TARIH = CONVERT(VARCHAR, GETDATE(), 23) AND KISAAD = @Doviz) ELSE 1 END),
    		@FifoMaliyet DECIMAL(18, 6) = 0,
    		@AlisOrtalamasi DECIMAL(38, 22) = 0,
    		@KullaniciMaliyet DECIMAL(18, 6) = 0,
    		@MaliyetGenel DECIMAL(18, 6) = 0
    	DECLARE @SonHareket TABLE
    	(
    		KDVDahil DECIMAL(18, 6),
    		KDVHaric DECIMAL(18, 6)
    	)
    	INSERT INTO @SonHareket SELECT KDVDahil, KDVHaric FROM __SonHareketEderiAl(@StokKartId, @Birimi)
    
    	--- FIFO ---
    	IF(@MaliyetTipi = 'Fifo')
    	BEGIN
    		IF((SELECT ISNULL(FIFOMALIYETI, 0) FROM STOKKART WHERE StokKart_ID = @StokKartId) != 0)
    		BEGIN
    			SET @FifoMaliyet = (SELECT ISNULL(FIFOMALIYETI, 0) FROM STOKKART WHERE StokKart_ID = @StokKartId)
    		END
    		ELSE
    		BEGIN
    			SET @MaliyetGenel = (CASE WHEN @KdvDahil = 1 THEN (SELECT KDVDahil FROM @SonHareket) ELSE (SELECT KDVHaric FROM @SonHareket) END)
    		END
    	END
    	--- ALISLARIN ORTALAMASI ---
    	ELSE IF(@MaliyetTipi = 'Alışların Ortalaması')
    	BEGIN
    		IF((SELECT ISNULL(ORTMALIYET, 0) FROM STOKKART WHERE StokKart_ID = @StokKartId) != 0)
    		BEGIN
    			SET @AlisOrtalamasi = (SELECT ISNULL(ORTMALIYET, 0) FROM STOKKART WHERE StokKart_ID = @StokKartId)
    		END
    		ELSE
    		BEGIN
    			SET @MaliyetGenel = (CASE WHEN @KdvDahil = 1 THEN (SELECT KDVDahil FROM @SonHareket) ELSE (SELECT KDVHaric FROM @SonHareket) END)
    		END
    	END
    	--- KULLANICI TANIMLI ---
    	ELSE IF(@MaliyetTipi = 'Kullanıcı Tanımlı' OR @MaliyetTipi = 'Kullanici Tanimli')
    	BEGIN
    		IF((Select TOP 1 ISNULL(BirimFiyati, -1) from FIYAT where FiyatGrubu_FID = @FiyatGrubuId and StokKart_FID = @StokKartId and Birimi = @Birimi and CariKart_FID is null) != -1)
    		BEGIN
    			DECLARE
    				@KurOraniGelenFiyatiTLye DECIMAL(18, 6) = 1,
    				@kurOraniGideniKendiParaBirimine DECIMAL(18, 6) = 1,
    				@ParaBirimi VARCHAR(5) = (Select TOP 1 ISNULL(ParaBirimi, 'TL') from FIYAT where FiyatGrubu_FID = @FiyatGrubuId and StokKart_FID = @StokKartId and Birimi = @Birimi and CariKart_FID is null),
    				@KurOrani DECIMAL(18, 6) = 1
    
    				IF(@Birimi != @ParaBirimi)
    				BEGIN
    					IF(@ParaBirimi != 'TL')
    					BEGIN
    						SET @KurOraniGelenFiyatiTLye = (Select TOP 1 SERBESTKURU from KURTBL where TARIH = CONVERT(VARCHAR, GETDATE(), 23) and DOVIZTURU = @ParaBirimi)
    					END
    					IF(@Birimi != 'TL')
    					BEGIN
    						SET @kurOraniGideniKendiParaBirimine = (Select TOP 1 SERBESTKURU from KURTBL where TARIH = CONVERT(VARCHAR, GETDATE(), 23) and DOVIZTURU = @Birimi)
    					END
    				END
    				SET @KurOrani = @KurOraniGelenFiyatiTLye / @kurOraniGideniKendiParaBirimine
    
    				DECLARE @BirimFiyat DECIMAL(18, 6) = (Select TOP 1 ISNULL(BirimFiyati, 0) from FIYAT where FiyatGrubu_FID = @FiyatGrubuId and StokKart_FID = @StokKartId and Birimi = @Birimi and CariKart_FID is null)
    				IF('Kdv_Haric' = (Select TOP 1 ISNULL(KdvDurumKodu, 'Kdv_Haric') from FIYAT where FiyatGrubu_FID = @FiyatGrubuId and StokKart_FID = @StokKartId and Birimi = @Birimi and CariKart_FID is null))
    				BEGIN
    					SET @KullaniciMaliyet = (CASE WHEN @BirimFiyat != 0 THEN @BirimFiyat ELSE (CASE WHEN @KdvDahil = 1 THEN (SELECT KDVDahil FROM @SonHareket) ELSE (SELECT KDVHaric FROM @SonHareket) END) END)
    				END
    				ELSE
    				BEGIN
    					DECLARE @KdvOran DECIMAL(18, 6) = (SELECT ISNULL(KDV, 0) FROM STOKKART WHERE StokKart_ID = @StokKartId)
    					IF(@KdvDahil = 0)
    					BEGIN
    						SET @KullaniciMaliyet = (CASE WHEN @BirimFiyat != 0 THEN (@BirimFiyat / (1 + @KdvOran)) ELSE (CASE WHEN @KdvDahil = 1 THEN (SELECT KDVDahil FROM @SonHareket) ELSE (SELECT KDVHaric FROM @SonHareket) END) END)
    					END
    					ELSE
    					BEGIN
    						SET @KullaniciMaliyet = (CASE WHEN @BirimFiyat != 0 THEN (@BirimFiyat * (1 + @KdvOran)) ELSE (CASE WHEN @KdvDahil = 1 THEN (SELECT KDVDahil FROM @SonHareket) ELSE (SELECT KDVHaric FROM @SonHareket) END) END)
    					END
    					SET @KullaniciMaliyet = @KullaniciMaliyet * @KurOrani
    				END
    
    
    		END
    		ELSE
    		BEGIN
    			SET @MaliyetGenel = (CASE WHEN @KdvDahil = 1 THEN (SELECT KDVDahil FROM @SonHareket) ELSE (SELECT KDVHaric FROM @SonHareket) END)
    		END
    	END
    	--- SON ALIS ---
    	ELSE
    	BEGIN
    		SET @MaliyetGenel = (SELECT BIRIMFIYAT FROM FATURADT WHERE ISLEMKODU = 'FT_Alis' AND StokKart_FID = @StokKartId AND FaturaDT_ID = (SELECT MAX(FaturaDT_ID) FROM FATURADT WHERE ISLEMKODU = 'FT_Alis' AND StokKart_FID = @StokKartId))
    	END
    
    	SET @Maliyet = (SELECT COALESCE(
    		(CASE WHEN @FifoMaliyet = 0 THEN NULL ELSE @FifoMaliyet END), -- FIFO Maliyet Sifirsa
    		CAST((CASE WHEN @AlisOrtalamasi = 0 THEN NULL ELSE @AlisOrtalamasi END) AS DECIMAL(18, 6)), -- Alislarin Ortalamasi sifirsa
    		(CASE WHEN @KullaniciMaliyet = 0 THEN NULL ELSE @KullaniciMaliyet END), -- Kullanici Maliyet Sifirsa
    		(CASE WHEN @MaliyetGenel = 0 THEN NULL ELSE @MaliyetGenel END), -- Genel Maliyet Sifirsa
    		0))
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__MaliyetHesapla.md`</small>
