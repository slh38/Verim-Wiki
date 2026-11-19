# __BAKIMONARIMFATURALANDIR

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Bir bakım-onarım (servis) kaydını, kullanılan malzemeler ve işçilikle birlikte satış faturasına dönüştürür.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@kullaniciId` | int |  |
| 2 | `@firmaId` | int |  |
| 3 | `@bakimOnarimId` | int |  |

## Açıklama

Parametreler: `@kullaniciId`, `@firmaId`, `@bakimOnarimId`.

`BAKIMONARIM` kaydının carisini, şikayet metinlerini (Sikayet1–4 → açıklamalar), plasiyerini ve notlarını okur. Malzemeleri (`BAKIMMALZEME`) ve işlemleri (`BAKIMISLEM`) fatura satırı yapar, `SP$GetLastSeriNo` ile fatura/irsaliye numarası üretir, FATURA + FATURADT yazar. GeraPOSWeb'de `BakimOnarimController` var; ancak bu SP'yi doğrudan çağıran kod bulunamadı (masaüstünden çağrılıyor olabilir).

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [BAKIMONARIM](../tablolar/BAKIMONARIM.md) — kolonlar: `FISDURUMU, Fatura_FID, Irsaliye_FID`
- [BELGENOTU](../tablolar/BELGENOTU.md) — kolonlar: `Fatura_FID, Notlar`
- [FATURA](../tablolar/FATURA.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, ARATOPLAM, BELGENO, Borc, CARIDOVIZI, CariKart_FID, DONEM, DONEMNO, DOVIZBORC, Depolar_FID, FATURANO, GC_Tipi, HESAPADI, HESAPKODU, ISLEMKODU, ISLEMTIPI, KDV, KdvDurumKodu, NETBORC, PARABIRIMI, Plasiyer_FID, SAAT, TARIH, TLBORC, TOPLAM, ToplamMiktar, ToplamReferansMiktar`
- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `ACIKLAMA, ANABIRIMFIYAT, BIRIMFIYAT, BIRIMI, CARIADI, CARIKODU, CIKANMIKTAR, CariKart_FID, DONEM, DVZBIRIMFIYAT, Depolar_FID, FATURANO, Fatura_FID, GC_Tipi, IRSALIYENO, IRSALIYETARIHI, ISLEMKODU, ISLEMTARIHI, Irsaliye_FID, KDV, KDVSIZTOPLAM, KDVTL, KODU, KdvEderiTL, MIKTARI, PARABIRIMI, REFBIRIMI, REFCARP, SATIR, SATIRKARI, SATIRTUTARI, SEVKTARIHI, STOKDOVIZEDERI, STOKDOVIZI, SatirEderiTL, StokKart_FID, TMP_Serino, TOPLAM, TOTALSTOK, TURU` …
- [IRSALIYE](../tablolar/IRSALIYE.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, ARATOPLAM, Borc, CARIDOVIZI, CariKart_FID, DONEM, DONEMNO, DOVIZBORC, Depolar_FID, Fatura_FID, GC_Tipi, HESAPADI, HESAPKODU, IRSALIYENO, ISLEMKODU, ISLEMTIPI, KDV, KdvDurumKodu, NETBORC, Plasiyer_FID, SAAT, TARIH, TLBORC, TOPLAM, ToplamMiktar, ToplamReferansMiktar`
- [TABLODEGKISI](../tablolar/TABLODEGKISI.md) — kolonlar: `DOSYAADI, EKLEMESAATI, EKLEMETARIHI, EK_KULLANICIADI, EK_KULLANICI_ID, Tablo_FID`
- [TMP](../tablolar/TMP.md) — kolonlar: `Belge`

## Okuduğu tablolar / view'lar

- [BAKIMMALZEME](../tablolar/BAKIMMALZEME.md) — kolonlar: `ACIKLAMA, BIRIMFIYAT, BIRIMI, BakimOnarim_FID, InsMasHiz_FID, KODU, MIKTAR, StokKart_FID, TURU`
- [KULLANICIVARSAYILAN](../tablolar/KULLANICIVARSAYILAN.md) — kolonlar: `Depolar_FID, Firma_FID, Kullanici_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `KDV, StokKart_ID`

## Çağırdığı prosedür / fonksiyonlar

[SP$GetLastSeriNo](../prosedurler/SP$GetLastSeriNo.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:03 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:23 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:45 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:10 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:03 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:42 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:18 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:45 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:42 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 1208a16c68)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__BAKIMONARIMFATURALANDIR]
    	@kullaniciId INT,
    	@firmaId INT,
    	@bakimOnarimId INT
    AS
    BEGIN
    	------ Tanımlamalar
    	BEGIN
    		DECLARE @Malzemeler TABLE
    		(
    			Id INT IDENTITY(1, 1),
    			StokId INT,
    			IndMasHizId INT,
    			Turu VARCHAR(10),
    			Kodu VARCHAR(30),
    			Aciklama VARCHAR(50),
    			Miktar DECIMAL(18, 6),
    			Birimi VARCHAR(10),
    			BirimFiyat DECIMAL(18, 6),
    			KDV DECIMAL(18, 6)
    		)
    
    		DECLARE
    			@CariKartId INT,
    			@HesapKodu VARCHAR(20),
    			@HesapAdi VARCHAR(75),
    			@Sikayet1 VARCHAR(100),
    			@Sikayet2 VARCHAR(50),
    			@Sikayet3 VARCHAR(50),
    			@Sikayet4 VARCHAR(50),
    			@PlasiyerId INT,
    			@GirisTarihi DATETIME,
    			@Notlar VARCHAR(4000)
    
    		DECLARE
    			@i INT = 1,
    			@FaturaKDV DECIMAL(18, 6) = 0,
    			@FaturaToplam DECIMAL(18, 6) = 0,
    			@FaturaNetBorc DECIMAL(18, 6) = 0,
    			@DepoId INT,
    			@FaturaNo VARCHAR(20),
    			@IrsaliyeNo VARCHAR(20),
    			@Donem VARCHAR(10) = (SELECT CONVERT(VARCHAR(10), (FORMAT(ISNULL(@GirisTarihi, GETDATE()), 'MMMM', 'tr-TR')))),
    			@DonemNo VARCHAR(10) = (SELECT (CONVERT(VARCHAR(4), YEAR(ISNULL(@GirisTarihi, GETDATE())))) + '_' + (CONVERT(VARCHAR(4), RIGHT('0' + RTRIM(MONTH((ISNULL(@GirisTarihi, GETDATE())))), 2)))),
    			@Saat TIME = (SELECT CONVERT(TIME, GETDATE())),
    			@FaturaId INT,
    			@IrsaliyeId INT,
    			@BelgeSerisi VARCHAR(20),
    			@BelgeSerisiIrsaliye VARCHAR(20),
    			@TmpSeriNo INT
    	END
    
    	------- Veriler Dolduruluyor
    	BEGIN
    		-- VerimSQL
    		SET @DepoId = (SELECT Depolar_FID FROM VerimSQL.dbo.KULLANICIVARSAYILAN WHERE Kullanici_FID = @kullaniciId AND Firma_FID = @firmaId)
    		SET @BelgeSerisi = (SELECT TOP 1 (CASE WHEN ISNULL(SeriTipi, '') != ''  THEN SeriTipi ELSE 'YOK' END) FROM VerimSQL.dbo.BELGESERISI WHERE Firma_FID = @firmaId AND Kullanici_FID = @kullaniciId AND IslemKodu = 'FT_Satis')
    		SET @BelgeSerisiIrsaliye = (SELECT TOP 1 (CASE WHEN ISNULL(SeriTipi, '') != ''  THEN SeriTipi ELSE 'YOK' END) FROM VerimSQL.dbo.BELGESERISI WHERE Firma_FID = @firmaId AND Kullanici_FID = @kullaniciId AND IslemKodu = 'IR_Satis')
    		--Verim
    		SET @FaturaId = (SELECT Fatura_FID FROM BAKIMONARIM WHERE BakimOnarim_ID = @bakimOnarimId)
    
    		INSERT INTO TMP (Belge) VALUES ('FATURA')
    		SET @TmpSeriNo = (SELECT SCOPE_IDENTITY())
    
    		SELECT @CariKartId = CariKart_FID, @HesapKodu = HESAPKODU, @HesapAdi = HESAPADI, @Sikayet1 = SIKAYET1, @Sikayet2 = SIKAYET2, @Sikayet3 = SIKAYET3, @Sikayet4 = SIKAYET4, @PlasiyerId = Plasiyer_FID, @GirisTarihi = GIRISTARIHI, @Notlar = NOTLAR FROM BAKIMONARIM WHERE BakimOnarim_ID = @bakimOnarimId
    
    		INSERT INTO @Malzemeler SELECT StokKart_FID, InsMasHiz_FID, TURU, KODU, ACIKLAMA, MIKTAR, BIRIMI, BIRIMFIYAT, (SELECT KDV FROM STOKKART SK WHERE SK.StokKart_ID = StokKart_FID) FROM BAKIMMALZEME WHERE BakimOnarim_FID = @bakimOnarimId
    	END
    
    	------ Fatura Ekleme
    	BEGIN
    		EXEC [dbo].[SP$GetLastSeriNo]
    				@tabloAdi = 'FATURA',
    				@alanAdi = 'FATURANO',
    				@firstChar = @BelgeSerisi,
    				@IslemKodu = 'FT_Satis',
    				@sonSeriNo = @FaturaNo OUTPUT
    
    		INSERT INTO FATURA (Plasiyer_FID, CariKart_FID, FATURANO, ISLEMTIPI, TARIH, DONEM, HESAPKODU, ACIKLAMA, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, CARIDOVIZI, SAAT, HESAPADI, Depolar_FID, ISLEMKODU, DONEMNO, KdvDurumKodu, GC_Tipi, PARABIRIMI, BELGENO) VALUES (@PlasiyerId, @CariKartId, @FaturaNo, 'Satış Faturası', @GirisTarihi, @Donem, @HesapKodu, @Sikayet1, @Sikayet2, @Sikayet3, @Sikayet4, 'TL', @Saat, @HesapAdi, @DepoId, 'FT_Satis', @DonemNo, 'Kdv_Dahil', 2, 'TL', @bakimOnarimId)
    
    		SET @FaturaId = (SELECT SCOPE_IDENTITY())
    
    		INSERT INTO BELGENOTU (Fatura_FID, Notlar) VALUES (@FaturaId, @Notlar)
    	END
    
    	------ Irsaliye Ekleme
    	BEGIN
    		EXEC [dbo].[SP$GetLastSeriNo]
    		@tabloAdi = 'IRSALIYE',
    		@alanAdi = 'IRSALIYENO',
    		@firstChar = @BelgeSerisiIrsaliye,
    		@IslemKodu = 'IR_Satis',
    		@sonSeriNo = @IrsaliyeNo OUTPUT
    
    		INSERT INTO [dbo].[IRSALIYE] (Fatura_FID, Plasiyer_FID, CariKart_FID, IRSALIYENO, ISLEMTIPI, TARIH, DONEM, HESAPKODU, ACIKLAMA, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, CARIDOVIZI, SAAT, HESAPADI, Depolar_FID, ISLEMKODU, DONEMNO, KdvDurumKodu, GC_Tipi)
    		VALUES (@FaturaId, @PlasiyerId, @CariKartId, @IrsaliyeNo, 'Satış Faturası', @GirisTarihi, @Donem, @HesapKodu, @Sikayet1, @Sikayet2, @Sikayet3, @Sikayet4, 'TL', @Saat, @HesapAdi, @DepoId, 'IR_Satis', @DonemNo, 'Kdv_Dahil', 2)
    
    		SET @IrsaliyeId = SCOPE_IDENTITY()
    	END
    
    	------ FaturaDt Ekleme
    	BEGIN
    		WHILE(@i <= (SELECT COUNT(Id) FROM @Malzemeler))
    		BEGIN
    			DECLARE
    				@KdvsizBirimFiyat DECIMAL(18, 6) = (SELECT ((BirimFiyat * 100) / (100 + KDV)) FROM @Malzemeler WHERE Id = @i)
    
    			DECLARE
    				@Toplam DECIMAL(18, 6) = (SELECT ROUND((BirimFiyat * Miktar), 2) FROM @Malzemeler WHERE Id = @i),
    				@KDVTL DECIMAL(18, 6) = (SELECT ROUND(((BirimFiyat - @KdvsizBirimFiyat) * Miktar), 2) FROM @Malzemeler WHERE Id = @i),
    				@DovizBirimFiyat DECIMAL(18, 6) =(SELECT BirimFiyat FROM @Malzemeler WHERE Id = @i),
    				@StokDovizEderi DECIMAL(18, 6) = (SELECT (BirimFiyat * Miktar) FROM @Malzemeler WHERE Id = @i),
    				@KDVsizToplam DECIMAL(18, 6) = (SELECT ROUND((@KdvsizBirimFiyat * Miktar), 2) FROM @Malzemeler WHERE Id = @i),
    				@SatirTutari DECIMAL(18, 6) = (SELECT ROUND((@KdvsizBirimFiyat * Miktar), 2) FROM @Malzemeler WHERE Id = @i),
    				@SatirKari DECIMAL(18, 6) = (SELECT ROUND((@KdvsizBirimFiyat * Miktar), 2) FROM @Malzemeler WHERE Id = @i),
    				@AnaBirimFiyat DECIMAL(18, 6) = (SELECT BirimFiyat FROM @Malzemeler WHERE Id = @i),
    				@BekleyenMiktar DECIMAL(18, 6) = (SELECT Miktar FROM @Malzemeler WHERE Id = @i),
    				@KDVEderiTL DECIMAL(18, 6) =(SELECT ROUND(((BirimFiyat - @KdvsizBirimFiyat) * Miktar), 2) FROM @Malzemeler WHERE Id = @i),
    				@SatirEderiTL DECIMAL(18, 6) = (SELECT ROUND((@KdvsizBirimFiyat * Miktar), 2) FROM @Malzemeler WHERE Id = @i)
    
    			DECLARE
    				@Satir VARCHAR(8) = (SELECT '0-' + REPLICATE('0', (4 - LEN(@i))) + CONVERT(VARCHAR(20), @i))
    
    			SET @FaturaKDV = @FaturaKDV + @KDVTL
    			SET @FaturaToplam = @FaturaToplam + @KDVsizToplam
    			SET @FaturaNetBorc = @FaturaNetBorc + @Toplam
    
    			INSERT INTO FATURADT (Fatura_FID, Irsaliye_FID, StokKart_FID, CariKart_FID, Depolar_FID, TMP_Serino, ISLEMTARIHI, DONEM, TURU, CARIKODU, ACIKLAMA, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, BIRIMFIYAT, PARABIRIMI, TOPLAM, KDV, KDVTL, FATURANO, IRSALIYENO, DVZBIRIMFIYAT, STOKDOVIZEDERI, SEVKTARIHI, IRSALIYETARIHI, KODU, SATIR, KDVSIZTOPLAM, CARIADI, TOTALSTOK, SATIRTUTARI, SATIRKARI, STOKDOVIZI, ISLEMKODU, ANABIRIMFIYAT, GC_Tipi, KdvEderiTL, SatirEderiTL, TakimUrun)
    			SELECT @FaturaId, @IrsaliyeId, StokId, @CariKartId, @DepoId, (0 - @TmpSeriNo), @GirisTarihi, @Donem, Turu, @HesapKodu, Aciklama, Miktar, Miktar, Birimi, 1, Birimi, BirimFiyat, 'TL', @Toplam, KDV, @KDVTL, @FaturaNo, @IrsaliyeNo, @DovizBirimFiyat, @StokDovizEderi, @GirisTarihi, @GirisTarihi, Kodu, @Satir, @KDVsizToplam, @HesapAdi, Miktar, @SatirTutari, @SatirKari, 'TL', 'FT_Satis', BirimFiyat, 2, @KDVEderiTL, @SatirEderiTL, 0 FROM @Malzemeler WHERE Id = @i
    
    			SET @i = @i + 1
    		END
    	END
    
    	------ Fatura Alanlari Guncelleme
    	BEGIN
    		UPDATE FATURA SET
    			KDV = @FaturaKDV,
    			TOPLAM = @FaturaToplam,
    			NETBORC = @FaturaNetBorc,
    			TLBORC = @FaturaNetBorc,
    			DOVIZBORC = @FaturaNetBorc,
    			ARATOPLAM = @FaturaToplam,
    			ToplamMiktar = (SELECT SUM(Miktar) FROM @Malzemeler),
    			ToplamReferansMiktar = (SELECT SUM(Miktar) FROM @Malzemeler),
    			Borc = @FaturaNetBorc
    			WHERE Fatura_ID = @FaturaId
    	END
    
    	------ Irsaliye Alanlari Guncelleme
    	BEGIN
    		UPDATE IRSALIYE SET
    			KDV = @FaturaKDV,
    			TOPLAM = @FaturaToplam,
    			NETBORC = @FaturaNetBorc,
    			TLBORC = @FaturaNetBorc,
    			DOVIZBORC = @FaturaNetBorc,
    			ARATOPLAM = @FaturaToplam,
    			ToplamMiktar = (SELECT SUM(Miktar) FROM @Malzemeler),
    			ToplamReferansMiktar = (SELECT SUM(Miktar) FROM @Malzemeler),
    			Borc = @FaturaNetBorc
    		WHERE Irsaliye_ID = @IrsaliyeId
    	END
    
    	------ BakimOnarimGuncelleniyor
    	BEGIN
    		UPDATE BAKIMONARIM SET
    			FISDURUMU = 'Faturalandı',
    			Fatura_FID = @FaturaId,
    			Irsaliye_FID = @IrsaliyeId
    		WHERE BakimOnarim_ID = @bakimOnarimId
    	END
    
    	------ TabloDegKisi Ekleniyor
    	BEGIN
    		INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMETARIHI, EKLEMESAATI, EK_KULLANICI_ID, EK_KULLANICIADI, Tablo_FID) VALUES ('FATURA', (SELECT CONVERT(DATE, GETDATE())), (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)), @KullaniciID, (SELECT ADISOYADI FROM VerimSQL..KULLANICI WITH(NOLOCK) WHERE Kullanici_ID = @KullaniciID), @FaturaId)
    	END
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__BAKIMONARIMFATURALANDIR.md`</small>
