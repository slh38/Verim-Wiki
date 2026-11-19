# __SiparisWebIslemleri

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> GeraPOSWeb'in sipariş/teklif kaydettiği SP — başlık, satır, takım ve stok detayı TVP'leriyle siparişi oluşturur/günceller; web'den gelenler 'SP_OnayBekliyor' durumuyla açılır.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@KullaniciId` | int |  |
| 2 | `@FirmaId` | int |  |
| 3 | `@Siparis` | __SiparisWebType |  |
| 4 | `@SiparisDetay` | __SiparisDetayWebType |  |
| 5 | `@SiparisTakimDetay` | __SiparisTakimDetayWebType |  |
| 6 | `@SiparisStokDetay` | __SiparisStokDetayWebType |  |

## Açıklama

**Çağıran:** GeraPOSWeb `SiparisRepository`.

Parametreler: `@KullaniciId`, `@FirmaId`, `@Siparis` (`__SiparisWebType`), `@SiparisDetay` (`__SiparisDetayWebType`), `@SiparisTakimDetay` (`__SiparisTakimDetayWebType`), `@SiparisStokDetay` (`__SiparisStokDetayWebType`).

Akış (`__FaturaWebIslemleri` ile aynı kalıp): plasiyer/depo varsayılanları `VerimSQL..KULLANICIVARSAYILAN`, seri `VerimSQL..BELGESERISI` (SP_AlinanSiparis), numara `SP$GetLastSeriNo`; durum `SP_OnayBekliyor`; SIPARIS INSERT/UPDATE + TABLODEGKISI; her satır için `__GeraPOSStokGetir`; SIPARISDT INSERT/UPDATE; başlık toplamları; sonunda `SP$SiparisDTKalanToplamlari`. Hata: ROLLBACK + `__SQLHATALARI` (hata dönmez).

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SIPARIS](../tablolar/SIPARIS.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, ACIKLAMA3, ARATOPLAM, Alacak, BELGENO, Borc, CARIDOVIZI, CariKart_FID, DONEM, DONEMNO, DOVIZALACAK, DOVIZBORC, DURUMKODU, DURUMU, Depolar_FID, GC_Tipi, HESAPADI, HESAPKODU, INDIRIM, ISLEMKODU, ISLEMTIPI, KDV, KdvDurumKodu, NETALACAK, NETBORC, OzelKod_FID, PARABIRIMI, Plasiyer_FID, Rota, SAAT, SIPARISNO, SevkAdres_FID, Siparis_UUID, TARIH, TESLIMTARIHI, TLALACAK, TLBORC, TOPLAM, ToplamMiktar` …
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `ACIKLAMA, ANABIRIMFIYAT, BARKOD, BIRIMFIYAT, BIRIMI, CARIADI, CARIKODU, CIKANMIKTAR, CariKart_FID, DONEM, DURUMKODU, DURUMU, DVZBIRIMFIYAT, Depolar_FID, EKACIKLAMA, EKALAN1, GC_Tipi, GIRENMIKTAR, IND, INDTL, ISLEMKODU, ISLEMTARIHI, ISLEMTIPI, KDV, KDVSIZTOPLAM, KDVTL, KODU, MIKTARI, PARABIRIMI, REFBIRIMI, REFCARP, SATIR, SATIRTUTARI, SIPARISNO, STOKDOVIZEDERI, STOKDOVIZI, SiparisDT_UUID, Siparis_FID, Siparis_UUID, StokKart_FID` …
- [SIPARISSTOKDETAY](../tablolar/SIPARISSTOKDETAY.md) — kolonlar: `Aciklama, Konu, SiparisDT_FID, SiparisTakimDT_FID, Siparis_FID`
- [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) — kolonlar: `Birimi, Fiyat, Miktar, Satir, SiparisDT_FID, Siparis_FID, StokAdi, StokKart2_FID, StokKart_FID, StokKodu, ToplamFiyat, ToplamMiktar`
- [TABLODEGKISI](../tablolar/TABLODEGKISI.md) — kolonlar: `DEGISMETARIHI, DEGISTIRMESAATI, DE_KULLANICIADI, DE_KULLANICI_ID, DOSYAADI, EKLEMESAATI, EKLEMETARIHI, EK_KULLANICIADI, EK_KULLANICI_ID, Tablo_FID`
- [__SQLHATALARI](../tablolar/__SQLHATALARI.md)
- [__SQLLOG](../tablolar/__SQLLOG.md) — kolonlar: `Loglar`

## Okuduğu tablolar / view'lar

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `CariKart_ID, HESAPADI, HESAPKODU, VADEGUNU`
- [KULLANICIVARSAYILAN](../tablolar/KULLANICIVARSAYILAN.md) — kolonlar: `Firma_FID, Kullanici_FID, Plasiyer_FID`
- [SECENEK](../tablolar/SECENEK.md) — kolonlar: `SiparisDurumKodu, SiparisKdvDurumu`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `ORTMALIYET, STOKADI, STOKKODU, StokKart_ID`
- [__VARDIYA](../tablolar/__VARDIYA.md) — kolonlar: `Vardiya_Baslangic, Vardiya_Bitis, Vardiya_ID`

## Çağırdığı prosedür / fonksiyonlar

[SP$GetLastSeriNo](../prosedurler/SP$GetLastSeriNo.md), [SP$SiparisDTKalanToplamlari](../prosedurler/SP$SiparisDTKalanToplamlari.md), [__GeraPOSStokGetir](../prosedurler/__GeraPOSStokGetir.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | B | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:25 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:46 |
| Mezb·V3 | mezbaha | B | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | C | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | B | 2026-10-31 10:03:45 |
| eTic·DBMob | eticaret | C | 2026-08-24 13:41:22 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:56 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Sip·V1, Rest·V2, Ürt·Elitra, Ürt·Brango  (hash 7fbc0dfc62)"

    ````sql
    
    	Create PROCEDURE [dbo].[__SiparisWebIslemleri]
    		@KullaniciId int,
    		@FirmaId int,
    		@Siparis AS __SiparisWebType READONLY,
    		@SiparisDetay AS __SiparisDetayWebType READONLY,
    		@SiparisTakimDetay as __SiparisTakimDetayWebType READONLY,
    		@SiparisStokDetay as __SiparisStokDetayWebType READONLY
    	AS
    	BEGIN
    		SET NOCOUNT ON;
    		SET LANGUAGE Turkish
    		BEGIN TRY
    			BEGIN TRANSACTION
    			------ Bilgiler Toparlaniyor
    			DECLARE
    				@UUID varchar(200) = NEWID(),
    				@siparisId INT = (SELECT TOP 1 SiparisId FROM @Siparis),
    				@ozelKod_FID int = (select TOP 1 OzelKod_FID from @Siparis),
    				@plasiyerId int = (Select v.Plasiyer_FID from VerimSQL..KULLANICIVARSAYILAN as v where v.Kullanici_FID = @KullaniciId and v.Firma_FID = @FirmaId),
    				@irsaliyeId INT,
    				@cariId INT = (SELECT TOP 1 CariId FROM @Siparis),
    				@cariHesapKodu VARCHAR(20),
    				@cariHesapAdi VARCHAR(75),
    				@belgeNo VARCHAR(20),
    				@faturaNo VARCHAR(20),
    				@irsaliyeNo VARCHAR(20),
    				@cariDovizi VARCHAR(5) = 'TL',
    				@depoId INT = (SELECT TOP 1 DepoId FROM @Siparis),
    				@belgeSerisi VARCHAR(25) = (SELECT TOP 1 SeriTipi FROM VerimSQL..BELGESERISI WHERE Kullanici_FID = @KullaniciId AND Firma_FID = @FirmaId AND IslemKodu = 'SP_AlinanSiparis'),
    				@islemKodu VARCHAR(25) = (SELECT TOP 1 IslemKodu FROM @Siparis),
    				@kdvDurumKodu VARCHAR(20) =  (select top 1 SiparisKdvDurumu from SECENEK),
    				@durumKodu varchar(20) = 'SP_OnayBekliyor',
    				@durumu varchar(20) = 'Onay Bekliyor',
    				@tarih DATETIME = (Select Top 1 TARIH from @Siparis),
    				@teslimTarih DATETIME = (Select Top 1 TESLIMTARIHI from @Siparis),
    				@saat TIME(0) = (SELECT CONVERT(TIME(0), GETDATE(), 108)),
    				@donem VARCHAR(10) = (SELECT DATENAME(MONTH, GETDATE())),
    				@donemNo VARCHAR(10) = (SELECT CONVERT(VARCHAR(4), YEAR(GETDATE())) + '_' + RIGHT('00' + RTRIM(CAST(DATEPART(MONTH, GETDATE()) AS varchar(2))), 2)),
    				@vardiya VARCHAR(30) = (SELECT Vardiya_ID FROM __VARDIYA WHERE Vardiya_Baslangic IS NOT NULL AND Vardiya_Bitis IS NULL),
    				@aciklama VARCHAR(100) = (SELECT TOP 1 Aciklama FROM @Siparis),
    				@aciklama2 VARCHAR(50) = (SELECT TOP 1 Aciklama2 FROM @Siparis),
    				@aciklama3 VARCHAR(50) = (SELECT TOP 1 Aciklama3 FROM @Siparis),
    				@kapatma VARCHAR(20) = '-',
    				@gcTipi INT = 2,
    				@araToplam DECIMAL(18, 6) = 0,
    				@toplamTutar DECIMAL(18, 6) = 0,
    				@toplamKdv DECIMAL(18, 6) = 0,
    				@toplamMiktar DECIMAL(18, 6) = 0,
    				@toplamInd DECIMAL(18, 6) = 0,
    				@sevkAdres_FID int = (select top 1 SevkAdresi_FID from @Siparis)
    
    
    				declare @islemTipi VARCHAR(25) = 'Alınan Sipariş'
    				if((SELECT TOP 1 IslemKodu FROM @Siparis)='SP_VerilenSiparis')
    				BEGIN
    					set @islemTipi = 'Verilen Sipariş'
    					set @gcTipi = 1
    				END
    				ELSE IF((SELECT TOP 1 IslemKodu FROM @Siparis)='SP_AlinanTeklif')
    				BEGIN
    					set @islemTipi = 'Alınan Teklif'
    					set @gcTipi = 1
    				END
    				ELSE IF((SELECT TOP 1 IslemKodu FROM @Siparis)='SP_VerilenTeklif')
    				BEGIN
    					set @islemTipi = 'Verilen Teklif'
    					set @gcTipi = 1
    				END
    
    			SELECT @CariHesapKodu = HESAPKODU, @CariHesapAdi = HESAPADI FROM CARIKART WHERE CariKart_ID = @CariId
    
    			EXEC [dbo].[SP$GetLastSeriNo]
    					@tabloAdi = 'SIPARIS',
    					@alanAdi = 'SIPARISNO',
    					@firstChar = @belgeSerisi,
    					@IslemKodu = @islemKodu,
    					@sonSeriNo = @faturaNo OUTPUT
    
    			------ Fatura Islemleri
    			IF(ISNULL(@siparisId, 0) <= 0) -- Fatura Kaydedilecek
    			BEGIN
    				------ Mutfak Ekranı Takip
    				SET @belgeNo = ISNULL((SELECT COUNT(Siparis_ID) + 1 FROM SIPARIS WITH(NOLOCK) WHERE TARIH = @tarih), 1)
    
    				INSERT INTO [dbo].[SIPARIS] (OzelKod_FID, Plasiyer_FID, CariKart_FID, SIPARISNO, ISLEMTIPI, TARIH, DONEM, HESAPKODU, BELGENO, ACIKLAMA, PARABIRIMI, CARIDOVIZI, SAAT,ACIKLAMA2, ACIKLAMA3,  HESAPADI, Depolar_FID, ISLEMKODU, DONEMNO, KdvDurumKodu, GC_Tipi, Rota, DURUMKODU, DURUMU, SevkAdres_FID, VADESI, Siparis_UUID, TESLIMTARIHI)
    				VALUES (@ozelKod_FID, @plasiyerId, @cariId, @faturaNo, @islemTipi, @tarih, @donem, @cariHesapKodu, @belgeNo, @aciklama, @cariDovizi, @cariDovizi, @saat, @aciklama2, @aciklama3, @cariHesapAdi, @depoId, @islemKodu, @donemNo, @kdvDurumKodu, @gcTipi, @vardiya, @durumKodu, @durumu, @sevkAdres_FID, DATEADD(DD, ISNULL((Select ISNULL(CARIKART.VADEGUNU, 0) from CARIKART where CARIKART.CariKart_ID = @cariId),0), @tarih), @UUID, @teslimTarih)
    				SET @siparisId = (SELECT SCOPE_IDENTITY())
    
    				INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMETARIHI, EKLEMESAATI, EK_KULLANICI_ID, EK_KULLANICIADI, Tablo_FID)
    							VALUES ('SIPARIS', @tarih,
    								(SELECT CONVERT(VARCHAR(10), GETDATE(), 108)), @KullaniciID,
    								(SELECT ADISOYADI FROM VerimSQL..KULLANICI WITH(NOLOCK) WHERE Kullanici_ID = @KullaniciID), @siparisId)
    
    				--- IRSALIYE KAYDEDILECEK ---
    
    			END
    			ELSE -- Fatura Guncellenecek
    			BEGIN
    				UPDATE [dbo].[SIPARIS] SET
    					CariKart_FID = @cariId,
    					HESAPKODU = @cariHesapKodu,
    					ACIKLAMA = @aciklama,
    					ACIKLAMA2 = @aciklama2,
    					ACIKLAMA3 = @aciklama3,
    					HESAPADI = @cariHesapAdi,
    					SevkAdres_FID = @sevkAdres_FID,
    					TESLIMTARIHI = @teslimTarih
    						WHERE Siparis_ID = @siparisId
    
    				UPDATE TABLODEGKISI SET
    					DE_KULLANICI_ID = @KullaniciId,
    					DE_KULLANICIADI = (SELECT ADISOYADI FROM VerimSQL..KULLANICI WITH(NOLOCK) WHERE Kullanici_ID = @KullaniciID),
    					DEGISMETARIHI = @tarih,
    					DEGISTIRMESAATI = @saat
    						WHERE DOSYAADI = 'SIPARIS' AND Tablo_FID = @siparisId
    
    				--- IRSALIYE GUNCELLENECEK ---
    
    			END
    
    			------ Fatura Detay Islemleri
    			DECLARE @adet INT = (SELECT COUNT(SiraNo) FROM @SiparisDetay)
    			DECLARE @id INT = 1
    			------ Islemler
    			WHILE (@id <= @adet)
    			BEGIN
    				DECLARE @SatirStokId INT = (SELECT TOP 1 StokId FROM @SiparisDetay WHERE SiraNo = @id)
    
    				------ Stok Bilgileri aliniyor
    			DECLARE @StokKart TABLE
    			(
    				StokKart_ID int,
    				StokAdi varchar(200),
    				StokKodu varchar(50),
    				StokParaBirimi varchar(10),
    				StokKdv decimal(18,6),
    				TakimUrun bit,
    				BirimTanim_FID int,
    				VarsayilanBirim_FID int,
    				StokBirimi varchar(20),
    				StokRefBirim varchar(20),
    				StokBirimCarpan decimal(18,6),
    				StokBirimFiyati decimal(18,6),
    				KdvDurumKodu varchar(20),
    				ind decimal(18,6),
    				HizliUretimVar bit,
    				VarsayilanBirim varchar(20),
    				TartiliMi bit,
    				YazarKasaDepartmanId int,
    				PLUNo int,
    				REFCARP decimal(18,6),
    				Mevcut decimal(18,6),
    				SonSatisFiyati decimal(18,6),
    				UretimRecetesiVar bit,
    				AltStokSablonId int,
    				FaturaSablonuVarMi bit,
    				FaturaSablonuZorunluMu bit,
    				StokDetayVar bit
    			)
    
    				INSERT INTO @StokKart EXEC __GeraPOSStokGetir NULL, @SatirStokId, @cariId, 'BOS', @depoId, 0
    
    				update @StokKart set VarsayilanBirim = (SELECT TOP 1 Birimi FROM @SiparisDetay WHERE SiraNo = @id)
    
    				update @StokKart set REFCARP = (SELECT TOP 1 REFCARP FROM @SiparisDetay WHERE SiraNo = @id)
    
    				------ Maliyet Aliniyor
    												DECLARE
    				@faturaDtId INT = (SELECT TOP 1 SiparisDetayId FROM @SiparisDetay WHERE SiraNo = @id),
    				@maliyet DECIMAL(18, 6) = (SELECT TOP 1 CONVERT(DECIMAL(18, 6), ISNULL(ORTMALIYET, 0)) FROM STOKKART WHERE StokKart_ID = @SatirStokId),
    				@birimFiyat DECIMAL(18, 6) = (SELECT TOP 1 BirimFiyat FROM @SiparisDetay WHERE SiraNo = @id),
    				@kdv DECIMAL(18 ,6) = (SELECT TOP 1 ISNULL(StokKdv, 0) FROM @StokKart),
    				@kdvsizBirimFiyat DECIMAL(18, 6),
    				@kdvsizToplam decimal(18, 6),
    				@satirEderiTL decimal(18, 6),
    				@kdvTl DECIMAL(18, 6),
    				@miktar DECIMAL(18, 6) = (SELECT TOP 1 Miktar FROM @SiparisDetay WHERE SiraNo = @id),
    				@toplam DECIMAL(18, 6) = (SELECT TOP 1 Toplam FROM @SiparisDetay WHERE SiraNo = @id),
    				@ind decimal(18, 6) = ROUND(ISNULL((Select top 1 IND from @SiparisDetay where SiraNo = @id), 0), 2),
    				@indTL decimal(18, 6)
    
    				declare @girenMiktar DECIMAL(18, 6) = null
    				declare @cikanMiktar DECIMAL(18, 6) = null
    
    				if((SELECT TOP 1 IslemKodu FROM @Siparis)='SP_VerilenSiparis' or (SELECT TOP 1 IslemKodu FROM @Siparis)='SP_AlinanTeklif')
    				BEGIN
    					set @girenMiktar = @miktar
    				END
    				ELSE
    				BEGIN
    					set @cikanMiktar = @miktar
    				END
    
    				------ KDV Haric Fiyat Hesaplanıyor
    
    IF( @kdvDurumKodu = 'Kdv_Haric' )
    BEGIN
    
    IF(@kdv = 0)
    			BEGIN
    				SET @kdvsizBirimFiyat = @birimFiyat
    					SET @kdvsizToplam = @kdvsizBirimFiyat * @miktar
    					SET @satirEderiTL = @kdvsizToplam
    					set @toplam = @kdvsizToplam
    					set @indTL = 0
    					if(@ind>0)
    					BEGIN
    					set @satirEderiTL = @satirEderiTL * (1 - (@ind / 100))
    					set @indTL = @kdvsizToplam - @satirEderiTL
    					END
    					SET @kdvTl = (0)
    			END
    			ELSE
    			BEGIN
    				SET @kdvsizBirimFiyat = @birimFiyat
    					SET @kdvsizToplam = @kdvsizBirimFiyat * @miktar
    					SET @satirEderiTL = @kdvsizToplam
    					set @toplam = @kdvsizToplam
    					set @indTL = 0
    					if(@ind>0)
    					BEGIN
    					set @satirEderiTL = @satirEderiTL * (1 - (@ind / 100))
    					set @indTL = @kdvsizToplam - @satirEderiTL
    					END
    					SET @kdvTl = (@satirEderiTL * (@kdv / 100))
    			END
    END
    ELSE
    BEGIN
    			IF(@kdv = 0)
    			BEGIN
    				SET @kdvsizBirimFiyat = @birimFiyat
    					SET @kdvsizToplam = @kdvsizBirimFiyat * @miktar
    					SET @satirEderiTL = @kdvsizToplam
    					set @toplam = @kdvsizToplam
    					set @indTL = 0
    					if(@ind>0)
    					BEGIN
    					set @satirEderiTL = @satirEderiTL * (1 - (@ind / 100))
    					set @indTL = @kdvsizToplam - @satirEderiTL
    					END
    					SET @kdvTl = (0)
    			END
    			ELSE
    			BEGIN
    				SET @kdvsizBirimFiyat = @birimFiyat / (1 + (@kdv/100))
    					SET @kdvsizToplam = @kdvsizBirimFiyat * @miktar
    					SET @satirEderiTL = @kdvsizToplam
    					set @toplam = @birimFiyat * @miktar
    					set @indTL = 0
    					if(@ind>0)
    					BEGIN
    					set @satirEderiTL = @satirEderiTL * (1 - (@ind / 100))
    					set @indTL = @kdvsizToplam - @satirEderiTL
    					END
    					SET @kdvTl = (@satirEderiTL * (@kdv / 100))
    			END
    END
    
    				------ Fatura Detay Islemleri
    				IF (ISNULL((SELECT SiparisDetayId FROM @SiparisDetay WHERE SiraNo = @id),-1) <= 0) -- Fatura Detay Ekleme
    				BEGIN
    
    					------ INSERT islemi
    				INSERT INTO SIPARISDT (Siparis_FID, StokKart_FID, CariKart_FID, Depolar_FID, ISLEMTARIHI, DONEM, TURU, CARIKODU,
    				ACIKLAMA, CIKANMIKTAR, GIRENMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, BIRIMFIYAT, PARABIRIMI, TOPLAM, KDV, KDVTL, SIPARISNO,
    				DVZBIRIMFIYAT, STOKDOVIZEDERI, TOPLAMMALIYET, KODU, SATIR, KDVSIZTOPLAM, ISLEMTIPI, CARIADI, SATIRTUTARI, STOKDOVIZI, ISLEMKODU, ANABIRIMFIYAT, GC_Tipi, EKALAN1, TakimUrun, DURUMKODU, DURUMU, BARKOD, IND, INDTL, Siparis_UUID, SiparisDT_UUID, EKACIKLAMA, TESLIMTARIHI)
    				SELECT TOP 1
    				@siparisId,
    				@SatirStokId,
    				@cariId,
    				@depoId,
    				@tarih,
    				@donem,
    				'Stok',
    				@cariHesapKodu,
    				/*ACIKLAMA*/(SELECT StokAdi FROM @StokKart),
    				/*CIKANMIKTAR*/@cikanMiktar*(SELECT REFCARP FROM @StokKart),
    				/*GIRENMIKTAR*/@girenMiktar*(SELECT REFCARP FROM @StokKart),
    				/*MIKTARI*/@miktar,
    				/*REFBIRIMI*/(SELECT StokRefBirim FROM @StokKart),
    				/*REFCARP*/(SELECT REFCARP FROM @StokKart),
    				/*BIRIMI*/(SELECT VarsayilanBirim FROM @StokKart),
    				/*BIRIMFIYAT*/@birimFiyat,
    				@cariDovizi, @toplam,
    				/*KDV*/@kdv,
    				/*KDVTL*/ROUND((@kdvTl), 2),
    				@faturaNo,
    				/*DVZBIRIMFIYAT*/@birimFiyat,
    				/*STOKDOVIZEDERI*/(@birimFiyat * @miktar),
    				/*TOPLAMMALIYET*/(@maliyet * @miktar),
    				/*KODU*/(SELECT StokKodu FROM @StokKart),
    				/*SATIR*/(SELECT FORMAT(@id, '0-####')),
    				/*KDVSIZTOPLAM*/ROUND((@kdvsizBirimFiyat * @miktar), 2),
    				/*ISLEMTIPI*/@islemTipi,
    				@cariHesapAdi,
    				/*TOTALSTOK*/ROUND((@kdvsizBirimFiyat * @miktar), 2),
    				/*STOKDOVIZI*/@cariDovizi,
    				@islemKodu,
    				/*ANABIRIMFIYAT*/@birimFiyat,
    				 @gcTipi,
    				 '1',
    				/*TakimUrun*/0,
    				@durumKodu,
    				 @durumu,
    				 (SELECT TOP 1 BARKOD FROM @SiparisDetay WHERE SiraNo = @id),
    				 @ind,
    				 @indTL,
    				 @UUID,
    				 NEWID(),
    				 (SELECT TOP 1 EKACIKLAMA FROM @SiparisDetay WHERE SiraNo = @id),
    				 @teslimTarih
    
    					DECLARE @FDTID INT = (SELECT SCOPE_IDENTITY())
    				       IF((SELECT COUNT(SiraNo) FROM @SiparisTakimDetay WHERE SiparisDetaySiraNo = @id) > 0)
    						BEGIN
    							declare @satirTakim varchar(20) =  Convert(varchar, @id) + '-000'
    
    							DECLARE @sepetDetay_ID int
    							DECLARE PersonelCursor CURSOR
    							FOR
    							select SiraNo FROM @SiparisTakimDetay WHERE SiparisDetaySiraNo = @id
    							OPEN PersonelCursor
    							FETCH NEXT FROM PersonelCursor INTO @sepetDetay_ID
    							WHILE @@FETCH_STATUS = 0
    							  BEGIN
    								insert into SIPARISTAKIMDT([Siparis_FID], [SiparisDT_FID], [StokKart_FID], [StokKart2_FID], [StokKodu], [StokAdi], [Miktar], [ToplamMiktar], [Birimi], [Fiyat], [ToplamFiyat], [Satir])
    								select @siparisId, @FDTID, [StokKart_FID], @SatirStokId, (select STOKKART.STOKKODU from STOKKART with(nolock) where STOKKART.StokKart_ID = [StokKart_FID]), (select STOKKART.STOKADI from STOKKART with(nolock) where STOKKART.StokKart_ID = [StokKart_FID]), [Miktar], [Miktar]*@miktar, [Birimi], [Fiyat], [Fiyat] * @miktar, @satirTakim + Convert(varchar, ((Select Count(*)+1 from SIPARISTAKIMDT where SIPARISTAKIMDT.SiparisDT_FID = @FDTID)))  FROM @SiparisTakimDetay WHERE SiraNo = @sepetDetay_ID
    
    								DECLARE @FDTTakimID INT = (SELECT SCOPE_IDENTITY())
    								--sipariş stok detay takım için
    
    								declare @sepetStokDetay int
    								declare takimStokCursor cursor
    								for
    								select SiraNo from @SiparisStokDetay where SiparisTakimDetaySiraNo = @sepetDetay_ID
    								OPEN takimStokCursor
    								FETCH NEXT FROM takimStokCursor INTO @sepetStokDetay
    								while @@FETCH_STATUS = 0
    									BEGIN
    										insert into SIPARISSTOKDETAY(Siparis_FID, SiparisDT_FID, SiparisTakimDT_FID, Konu, Aciklama)
    										select @siparisId, @FDTID, @FDTTakimID, (select Konu from @SiparisStokDetay where SiraNo = @sepetStokDetay), (select Aciklama from @SiparisStokDetay where SiraNo = @sepetStokDetay)
    
    									FETCH NEXT FROM takimStokCursor INTO @sepetStokDetay
    									END
    								CLOSE takimStokCursor
    								DEALLOCATE takimStokCursor
    
    								FETCH NEXT FROM PersonelCursor INTO @sepetDetay_ID
    							  END
    							CLOSE PersonelCursor
    							DEALLOCATE PersonelCursor
    						END
    
    
    					declare @StokDetay int
    								declare takimStokCursor cursor
    								for
    								select SiraNo from @SiparisStokDetay where SiparisDetaySiraNo = @id
    								OPEN takimStokCursor
    								FETCH NEXT FROM takimStokCursor INTO @StokDetay
    								while @@FETCH_STATUS = 0
    									BEGIN
    										insert into SIPARISSTOKDETAY(Siparis_FID, SiparisDT_FID, Konu, Aciklama)
    										select @siparisId, @FDTID, (select Konu from @SiparisStokDetay where SiraNo = @StokDetay), (select Aciklama from @SiparisStokDetay where SiraNo = @StokDetay)
    
    									FETCH NEXT FROM takimStokCursor INTO @StokDetay
    									END
    								CLOSE takimStokCursor
    								DEALLOCATE takimStokCursor
    
    					INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMETARIHI, EKLEMESAATI, EK_KULLANICI_ID, EK_KULLANICIADI, Tablo_FID) VALUES ('SIPARISDT', @tarih, (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)), @KullaniciID, (SELECT ADISOYADI FROM VerimSQL..KULLANICI WITH(NOLOCK) WHERE Kullanici_ID = @KullaniciID), @FDTID)
    
    				END
    				ELSE -- Fatura Detay Guncelleme
    				BEGIN
    					UPDATE SIPARISDT SET
    					CariKart_FID = @cariId,
    					CARIKODU = @cariHesapKodu,
    					CARIADI = @cariHesapAdi,
    					CIKANMIKTAR = @miktar,
    					MIKTARI = @miktar,
    					BIRIMFIYAT = @birimFiyat,
    					TOPLAM = @toplam,
    					KDVTL = ROUND((@kdvTl), 2),
    					TOPLAMMALIYET = (@maliyet * @miktar),
    					KDVSIZTOPLAM = ROUND((@kdvsizBirimFiyat * @miktar), 2),
    					SATIRTUTARI = ROUND((@kdvsizBirimFiyat * @miktar), 2),
    					ANABIRIMFIYAT = @birimFiyat,
    					STOKDOVIZEDERI = (@birimFiyat * @miktar)
    						WHERE SiparisDT_ID = @faturaDtId
    
    					UPDATE TABLODEGKISI WITH(READPAST) SET DE_KULLANICI_ID = @KullaniciID, DE_KULLANICIADI = (SELECT ADISOYADI FROM VerimSQL..KULLANICI WHERE Kullanici_ID = @KullaniciID), DEGISMETARIHI = @tarih, DEGISTIRMESAATI = @saat WHERE DOSYAADI = 'SIPARISDT' AND Tablo_FID = @siparisId
    				END
    
    				SET @toplamKdv = @toplamKdv + @kdvTl
    				SET @araToplam = @araToplam + (@kdvsizBirimFiyat * @miktar)
    				SET @toplamTutar = @toplamTutar + @toplam
    				SET @toplamMiktar = @toplamMiktar + @miktar
    				set @toplamInd = @toplamInd + ISNULL(@indTL, 0)
    				SET @id = @id + 1
    				DELETE FROM @StokKart
    			END
    
    			------ Fatura Toplamlari Guncelleniyor
    			if((SELECT TOP 1 IslemKodu FROM @Siparis)='SP_AlinanSiparis' or (SELECT TOP 1 IslemKodu FROM @Siparis)='SP_VerilenTeklif')
    			BEGIN
    			IF( @kdvDurumKodu = 'Kdv_Haric' )
    			BEGIN
    			UPDATE SIPARIS SET
    			KDV = ROUND(@toplamKdv, 2),
    			TOPLAM = ROUND(@araToplam, 2),
    			NETBORC = ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			TLBORC = ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			ToplamMiktar = ROUND(@toplamMiktar, 2),
    			DOVIZBORC = ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			ARATOPLAM = ROUND(@araToplam, 2) - ROUND(@toplamInd, 2),
    			ToplamReferansMiktar = ROUND(@toplamMiktar, 2),
    			Borc = ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			INDIRIM = ROUND(@toplamInd, 2)
    				WHERE Siparis_ID = @siparisId
    			END
    			ELSE
    			BEGIN
    			UPDATE SIPARIS SET
    			KDV = ROUND(@toplamKdv, 2),
    			TOPLAM = ROUND(@araToplam, 2),
    			NETBORC = ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			TLBORC =ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			ToplamMiktar = ROUND(@toplamMiktar, 2),
    			DOVIZBORC = ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			ARATOPLAM = ROUND(@araToplam, 2) - ROUND(@toplamInd, 2),
    			ToplamReferansMiktar = ROUND(@toplamMiktar, 2),
    			Borc = ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			INDIRIM = ROUND(@toplamInd, 2)
    				WHERE Siparis_ID = @siparisId
    			END
    			END
    			else
    			BEGIN
    			IF( @kdvDurumKodu = 'Kdv_Haric' )
    			BEGIN
    			UPDATE SIPARIS SET
    			KDV = ROUND(@toplamKdv, 2),
    			TOPLAM = ROUND(@araToplam, 2),
    			NETALACAK = ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			TLALACAK = ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			ToplamMiktar = ROUND(@toplamMiktar, 2),
    			DOVIZALACAK = ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			ARATOPLAM = ROUND(@araToplam, 2) - ROUND(@toplamInd, 2),
    			ToplamReferansMiktar = ROUND(@toplamMiktar, 2),
    			Alacak = ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			INDIRIM = ROUND(@toplamInd, 2)
    				WHERE Siparis_ID = @siparisId
    			END
    			ELSE
    			BEGIN
    			UPDATE SIPARIS SET
    			KDV = ROUND(@toplamKdv, 2),
    			TOPLAM = ROUND(@araToplam, 2),
    			NETALACAK = ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			TLALACAK =ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			ToplamMiktar = ROUND(@toplamMiktar, 2),
    			DOVIZALACAK = ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			ARATOPLAM = ROUND(@araToplam, 2) - ROUND(@toplamInd, 2),
    			ToplamReferansMiktar = ROUND(@toplamMiktar, 2),
    			Alacak = ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			INDIRIM = ROUND(@toplamInd, 2)
    				WHERE Siparis_ID = @siparisId
    			END
    			END
    
    			EXECUTE [dbo].[SP$SiparisDTKalanToplamlari] @siparisId
    
    			COMMIT TRANSACTION
    			SELECT @siparisId
    		END TRY
    		BEGIN CATCH
    
    			IF @@TRANCOUNT > 0
    				ROLLBACK TRANSACTION
    
    			DECLARE @ErrorNumber INT = (SELECT ERROR_NUMBER()), @ErrorSeverity INT = (SELECT ERROR_SEVERITY()), @ErrorState INT = (SELECT ERROR_STATE()), @ErrorLine INT = (SELECT ERROR_LINE()), @ErrorProcedure NVARCHAR(128) = (SELECT ERROR_PROCEDURE()), @ErrorMessage NVARCHAR(4000) = (SELECT ERROR_MESSAGE())
    			INSERT INTO __SQLHATALARI SELECT @ErrorNumber, @ErrorSeverity, @ErrorState, @ErrorProcedure, @ErrorLine, @ErrorMessage, '', GETDATE()
    
    		END CATCH
    	END
    
    ````

??? note "Sürüm B — Rest·Altın, Mezb·V3, eTic·Adım  (hash ceb9d4457f)"

    ````sql
    
    	Create PROCEDURE [dbo].[__SiparisWebIslemleri]
    		@KullaniciId int,
    		@FirmaId int,
    		@Siparis AS __SiparisWebType READONLY,
    		@SiparisDetay AS __SiparisDetayWebType READONLY,
    		@SiparisTakimDetay as __SiparisTakimDetayWebType READONLY,
    		@SiparisStokDetay as __SiparisStokDetayWebType READONLY
    	AS
    	BEGIN
    		SET NOCOUNT ON;
    		SET LANGUAGE Turkish
    		BEGIN TRY
    			BEGIN TRANSACTION
    			------ Bilgiler Toparlaniyor
    			DECLARE
    				@UUID varchar(200) = NEWID(),
    				@siparisId INT = (SELECT TOP 1 SiparisId FROM @Siparis),
    				@ozelKod_FID int = (select TOP 1 OzelKod_FID from @Siparis),
    				@plasiyerId int = (Select v.Plasiyer_FID from VerimSQL..KULLANICIVARSAYILAN as v where v.Kullanici_FID = @KullaniciId and v.Firma_FID = @FirmaId),
    				@irsaliyeId INT,
    				@cariId INT = (SELECT TOP 1 CariId FROM @Siparis),
    				@cariHesapKodu VARCHAR(20),
    				@cariHesapAdi VARCHAR(75),
    				@belgeNo VARCHAR(20),
    				@faturaNo VARCHAR(20),
    				@irsaliyeNo VARCHAR(20),
    				@cariDovizi VARCHAR(5) = 'TL',
    				@depoId INT = (SELECT TOP 1 DepoId FROM @Siparis),
    				@belgeSerisi VARCHAR(25) = (SELECT TOP 1 SeriTipi FROM VerimSQL..BELGESERISI WHERE Kullanici_FID = @KullaniciId AND Firma_FID = @FirmaId AND IslemKodu = 'SP_AlinanSiparis'),
    				@islemKodu VARCHAR(25) = (SELECT TOP 1 IslemKodu FROM @Siparis),
    				@kdvDurumKodu VARCHAR(20) =  (select top 1 SiparisKdvDurumu from SECENEK),
    				@durumKodu varchar(20) = 'SP_OnayBekliyor',
    				@durumu varchar(20) = 'Onay Bekliyor',
    				@tarih DATETIME = (Select Top 1 TARIH from @Siparis),
    				@teslimTarih DATETIME = (Select Top 1 TESLIMTARIHI from @Siparis),
    				@saat TIME(0) = (SELECT CONVERT(TIME(0), GETDATE(), 108)),
    				@donem VARCHAR(10) = (SELECT DATENAME(MONTH, GETDATE())),
    				@donemNo VARCHAR(10) = (SELECT CONVERT(VARCHAR(4), YEAR(GETDATE())) + '_' + RIGHT('00' + RTRIM(CAST(DATEPART(MONTH, GETDATE()) AS varchar(2))), 2)),
    				@vardiya VARCHAR(30) = (SELECT Vardiya_ID FROM __VARDIYA WHERE Vardiya_Baslangic IS NOT NULL AND Vardiya_Bitis IS NULL),
    				@aciklama VARCHAR(100) = (SELECT TOP 1 Aciklama FROM @Siparis),
    				@aciklama2 VARCHAR(50) = (SELECT TOP 1 Aciklama2 FROM @Siparis),
    				@aciklama3 VARCHAR(50) = (SELECT TOP 1 Aciklama3 FROM @Siparis),
    				@kapatma VARCHAR(20) = '-',
    				@gcTipi INT = 2,
    				@araToplam DECIMAL(18, 6) = 0,
    				@toplamTutar DECIMAL(18, 6) = 0,
    				@toplamKdv DECIMAL(18, 6) = 0,
    				@toplamMiktar DECIMAL(18, 6) = 0,
    				@toplamInd DECIMAL(18, 6) = 0,
    				@sevkAdres_FID int = (select top 1 SevkAdresi_FID from @Siparis)
    
    				select  top 1 @durumKodu = SECENEK.SiparisDurumKodu from SECENEK
    
    				IF(@durumKodu = 'SP_Bekliyor')
    				BEGIN
    					set @durumu = 'Bekliyor'
    				END
    				ELSE IF(@durumKodu = 'SP_Karsilandi')
    				BEGIN
    					set @durumu = 'Karşılandı'
    				END
    				ELSE IF(@durumKodu = 'SP_Hazir')
    				BEGIN
    					set @durumu = 'Hazir'
    				END
    				ELSE IF(@durumKodu = 'SP_Hazirlaniyor')
    				BEGIN
    					set @durumu = 'Hazırlanıyor'
    				END
    				ELSE IF(@durumKodu = 'SP_IptalEdildi')
    				BEGIN
    					set @durumu = 'Iptal Edildi'
    				END
    				ELSE IF(@durumKodu = 'SP_Tamamlandi')
    				BEGIN
    					set @durumu = 'Tamamlandı'
    				END
    				ELSE IF(@durumKodu = 'SP_OnayBekliyor')
    				BEGIN
    					set @durumu = 'Onay Bekliyor'
    				END
    				ELSE IF(@durumKodu = 'SP_Uretiliyor')
    				BEGIN
    					set @durumu = 'Uretiliyor'
    				END
    
    				declare @islemTipi VARCHAR(25) = 'Alınan Sipariş'
    				if((SELECT TOP 1 IslemKodu FROM @Siparis)='SP_VerilenSiparis')
    				BEGIN
    					set @islemTipi = 'Verilen Sipariş'
    					set @gcTipi = 1
    				END
    				ELSE IF((SELECT TOP 1 IslemKodu FROM @Siparis)='SP_AlinanTeklif')
    				BEGIN
    					set @islemTipi = 'Alınan Teklif'
    					set @gcTipi = 1
    				END
    				ELSE IF((SELECT TOP 1 IslemKodu FROM @Siparis)='SP_VerilenTeklif')
    				BEGIN
    					set @islemTipi = 'Verilen Teklif'
    					set @gcTipi = 1
    				END
    
    			SELECT @CariHesapKodu = HESAPKODU, @CariHesapAdi = HESAPADI FROM CARIKART WHERE CariKart_ID = @CariId
    
    			EXEC [dbo].[SP$GetLastSeriNo]
    					@tabloAdi = 'SIPARIS',
    					@alanAdi = 'SIPARISNO',
    					@firstChar = @belgeSerisi,
    					@IslemKodu = @islemKodu,
    					@sonSeriNo = @faturaNo OUTPUT
    
    			------ Fatura Islemleri
    			IF(ISNULL(@siparisId, 0) <= 0) -- Fatura Kaydedilecek
    			BEGIN
    				------ Mutfak Ekranı Takip
    				SET @belgeNo = ISNULL((SELECT COUNT(Siparis_ID) + 1 FROM SIPARIS WITH(NOLOCK) WHERE TARIH = @tarih), 1)
    
    				INSERT INTO [dbo].[SIPARIS] (OzelKod_FID, Plasiyer_FID, CariKart_FID, SIPARISNO, ISLEMTIPI, TARIH, DONEM, HESAPKODU, BELGENO, ACIKLAMA, PARABIRIMI, CARIDOVIZI, SAAT,ACIKLAMA2, ACIKLAMA3,  HESAPADI, Depolar_FID, ISLEMKODU, DONEMNO, KdvDurumKodu, GC_Tipi, Rota, DURUMKODU, DURUMU, SevkAdres_FID, VADESI, Siparis_UUID, TESLIMTARIHI)
    				VALUES (@ozelKod_FID, @plasiyerId, @cariId, @faturaNo, @islemTipi, @tarih, @donem, @cariHesapKodu, @belgeNo, @aciklama, @cariDovizi, @cariDovizi, @saat, @aciklama2, @aciklama3, @cariHesapAdi, @depoId, @islemKodu, @donemNo, @kdvDurumKodu, @gcTipi, @vardiya, @durumKodu, @durumu, @sevkAdres_FID, DATEADD(DD, ISNULL((Select ISNULL(CARIKART.VADEGUNU, 0) from CARIKART where CARIKART.CariKart_ID = @cariId),0), @tarih), @UUID, @teslimTarih)
    				SET @siparisId = (SELECT SCOPE_IDENTITY())
    
    				INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMETARIHI, EKLEMESAATI, EK_KULLANICI_ID, EK_KULLANICIADI, Tablo_FID)
    							VALUES ('SIPARIS', @tarih,
    								(SELECT CONVERT(VARCHAR(10), GETDATE(), 108)), @KullaniciID,
    								(SELECT ADISOYADI FROM VerimSQL..KULLANICI WITH(NOLOCK) WHERE Kullanici_ID = @KullaniciID), @siparisId)
    
    				--- IRSALIYE KAYDEDILECEK ---
    
    			END
    			ELSE -- Fatura Guncellenecek
    			BEGIN
    				UPDATE [dbo].[SIPARIS] SET
    					CariKart_FID = @cariId,
    					HESAPKODU = @cariHesapKodu,
    					ACIKLAMA = @aciklama,
    					ACIKLAMA2 = @aciklama2,
    					ACIKLAMA3 = @aciklama3,
    					HESAPADI = @cariHesapAdi,
    					SevkAdres_FID = @sevkAdres_FID,
    					TESLIMTARIHI = @teslimTarih
    						WHERE Siparis_ID = @siparisId
    
    				UPDATE TABLODEGKISI SET
    					DE_KULLANICI_ID = @KullaniciId,
    					DE_KULLANICIADI = (SELECT ADISOYADI FROM VerimSQL..KULLANICI WITH(NOLOCK) WHERE Kullanici_ID = @KullaniciID),
    					DEGISMETARIHI = @tarih,
    					DEGISTIRMESAATI = @saat
    						WHERE DOSYAADI = 'SIPARIS' AND Tablo_FID = @siparisId
    
    				--- IRSALIYE GUNCELLENECEK ---
    
    			END
    
    			------ Fatura Detay Islemleri
    			DECLARE @adet INT = (SELECT COUNT(SiraNo) FROM @SiparisDetay)
    			DECLARE @id INT = 1
    			------ Islemler
    			WHILE (@id <= @adet)
    			BEGIN
    				DECLARE @SatirStokId INT = (SELECT TOP 1 StokId FROM @SiparisDetay WHERE SiraNo = @id)
    
    				------ Stok Bilgileri aliniyor
    			DECLARE @StokKart TABLE
    			(
    				StokKart_ID int,
    				StokAdi varchar(200),
    				StokKodu varchar(50),
    				StokParaBirimi varchar(10),
    				StokKdv decimal(18,6),
    				TakimUrun bit,
    				BirimTanim_FID int,
    				VarsayilanBirim_FID int,
    				StokBirimi varchar(20),
    				StokRefBirim varchar(20),
    				StokBirimCarpan decimal(18,6),
    				StokBirimFiyati decimal(18,6),
    				KdvDurumKodu varchar(20),
    				ind decimal(18,6),
    				HizliUretimVar bit,
    				VarsayilanBirim varchar(20),
    				TartiliMi bit,
    				YazarKasaDepartmanId int,
    				PLUNo int,
    				REFCARP decimal(18,6),
    				Mevcut decimal(18,6),
    				SonSatisFiyati decimal(18,6),
    				UretimRecetesiVar bit,
    				AltStokSablonId int,
    				FaturaSablonuVarMi bit,
    				FaturaSablonuZorunluMu bit,
    				StokDetayVar bit
    			)
    
    				INSERT INTO @StokKart EXEC __GeraPOSStokGetir NULL, @SatirStokId, @cariId, 'BOS', @depoId, 0
    
    				update @StokKart set VarsayilanBirim = (SELECT TOP 1 Birimi FROM @SiparisDetay WHERE SiraNo = @id)
    
    				update @StokKart set REFCARP = (SELECT TOP 1 REFCARP FROM @SiparisDetay WHERE SiraNo = @id)
    
    				------ Maliyet Aliniyor
    												DECLARE
    				@faturaDtId INT = (SELECT TOP 1 SiparisDetayId FROM @SiparisDetay WHERE SiraNo = @id),
    				@maliyet DECIMAL(18, 6) = (SELECT TOP 1 CONVERT(DECIMAL(18, 6), ISNULL(ORTMALIYET, 0)) FROM STOKKART WHERE StokKart_ID = @SatirStokId),
    				@birimFiyat DECIMAL(18, 6) = (SELECT TOP 1 BirimFiyat FROM @SiparisDetay WHERE SiraNo = @id),
    				@kdv DECIMAL(18 ,6) = (SELECT TOP 1 ISNULL(StokKdv, 0) FROM @StokKart),
    				@kdvsizBirimFiyat DECIMAL(18, 6),
    				@kdvsizToplam decimal(18, 6),
    				@satirEderiTL decimal(18, 6),
    				@kdvTl DECIMAL(18, 6),
    				@miktar DECIMAL(18, 6) = (SELECT TOP 1 Miktar FROM @SiparisDetay WHERE SiraNo = @id),
    				@toplam DECIMAL(18, 6) = (SELECT TOP 1 Toplam FROM @SiparisDetay WHERE SiraNo = @id),
    				@ind decimal(18, 6) = ROUND(ISNULL((Select top 1 IND from @SiparisDetay where SiraNo = @id), 0), 2),
    				@indTL decimal(18, 6)
    
    				declare @girenMiktar DECIMAL(18, 6) = null
    				declare @cikanMiktar DECIMAL(18, 6) = null
    
    				if((SELECT TOP 1 IslemKodu FROM @Siparis)='SP_VerilenSiparis' or (SELECT TOP 1 IslemKodu FROM @Siparis)='SP_AlinanTeklif')
    				BEGIN
    					set @girenMiktar = @miktar
    				END
    				ELSE
    				BEGIN
    					set @cikanMiktar = @miktar
    				END
    
    				------ KDV Haric Fiyat Hesaplanıyor
    
    IF( @kdvDurumKodu = 'Kdv_Haric' )
    BEGIN
    
    IF(@kdv = 0)
    			BEGIN
    				SET @kdvsizBirimFiyat = @birimFiyat
    					SET @kdvsizToplam = @kdvsizBirimFiyat * @miktar
    					SET @satirEderiTL = @kdvsizToplam
    					set @toplam = @kdvsizToplam
    					set @indTL = 0
    					if(@ind>0)
    					BEGIN
    					set @satirEderiTL = @satirEderiTL * (1 - (@ind / 100))
    					set @indTL = @kdvsizToplam - @satirEderiTL
    					END
    					SET @kdvTl = (0)
    			END
    			ELSE
    			BEGIN
    				SET @kdvsizBirimFiyat = @birimFiyat
    					SET @kdvsizToplam = @kdvsizBirimFiyat * @miktar
    					SET @satirEderiTL = @kdvsizToplam
    					set @toplam = @kdvsizToplam
    					set @indTL = 0
    					if(@ind>0)
    					BEGIN
    					set @satirEderiTL = @satirEderiTL * (1 - (@ind / 100))
    					set @indTL = @kdvsizToplam - @satirEderiTL
    					END
    					SET @kdvTl = (@satirEderiTL * (@kdv / 100))
    			END
    END
    ELSE
    BEGIN
    			IF(@kdv = 0)
    			BEGIN
    				SET @kdvsizBirimFiyat = @birimFiyat
    					SET @kdvsizToplam = @kdvsizBirimFiyat * @miktar
    					SET @satirEderiTL = @kdvsizToplam
    					set @toplam = @kdvsizToplam
    					set @indTL = 0
    					if(@ind>0)
    					BEGIN
    					set @satirEderiTL = @satirEderiTL * (1 - (@ind / 100))
    					set @indTL = @kdvsizToplam - @satirEderiTL
    					END
    					SET @kdvTl = (0)
    			END
    			ELSE
    			BEGIN
    				SET @kdvsizBirimFiyat = @birimFiyat / (1 + (@kdv/100))
    					SET @kdvsizToplam = @kdvsizBirimFiyat * @miktar
    					SET @satirEderiTL = @kdvsizToplam
    					set @toplam = @birimFiyat * @miktar
    					set @indTL = 0
    					if(@ind>0)
    					BEGIN
    					set @satirEderiTL = @satirEderiTL * (1 - (@ind / 100))
    					set @indTL = @kdvsizToplam - @satirEderiTL
    					END
    					SET @kdvTl = (@satirEderiTL * (@kdv / 100))
    			END
    END
    
    				------ Fatura Detay Islemleri
    				IF (ISNULL((SELECT SiparisDetayId FROM @SiparisDetay WHERE SiraNo = @id),-1) <= 0) -- Fatura Detay Ekleme
    				BEGIN
    
    					------ INSERT islemi
    				INSERT INTO SIPARISDT (Siparis_FID, StokKart_FID, CariKart_FID, Depolar_FID, ISLEMTARIHI, DONEM, TURU, CARIKODU,
    				ACIKLAMA, CIKANMIKTAR, GIRENMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, BIRIMFIYAT, PARABIRIMI, TOPLAM, KDV, KDVTL, SIPARISNO,
    				DVZBIRIMFIYAT, STOKDOVIZEDERI, TOPLAMMALIYET, KODU, SATIR, KDVSIZTOPLAM, ISLEMTIPI, CARIADI, SATIRTUTARI, STOKDOVIZI, ISLEMKODU, ANABIRIMFIYAT, GC_Tipi, EKALAN1, TakimUrun, DURUMKODU, DURUMU, BARKOD, IND, INDTL, Siparis_UUID, SiparisDT_UUID, EKACIKLAMA, TESLIMTARIHI)
    				SELECT TOP 1
    				@siparisId,
    				@SatirStokId,
    				@cariId,
    				@depoId,
    				@tarih,
    				@donem,
    				'Stok',
    				@cariHesapKodu,
    				/*ACIKLAMA*/(SELECT StokAdi FROM @StokKart),
    				/*CIKANMIKTAR*/@cikanMiktar*(SELECT REFCARP FROM @StokKart),
    				/*GIRENMIKTAR*/@girenMiktar*(SELECT REFCARP FROM @StokKart),
    				/*MIKTARI*/@miktar,
    				/*REFBIRIMI*/(SELECT StokRefBirim FROM @StokKart),
    				/*REFCARP*/(SELECT REFCARP FROM @StokKart),
    				/*BIRIMI*/(SELECT VarsayilanBirim FROM @StokKart),
    				/*BIRIMFIYAT*/@birimFiyat,
    				@cariDovizi, @toplam,
    				/*KDV*/@kdv,
    				/*KDVTL*/ROUND((@kdvTl), 2),
    				@faturaNo,
    				/*DVZBIRIMFIYAT*/@birimFiyat,
    				/*STOKDOVIZEDERI*/(@birimFiyat * @miktar),
    				/*TOPLAMMALIYET*/(@maliyet * @miktar),
    				/*KODU*/(SELECT StokKodu FROM @StokKart),
    				/*SATIR*/(SELECT FORMAT(@id, '0-####')),
    				/*KDVSIZTOPLAM*/ROUND((@kdvsizBirimFiyat * @miktar), 2),
    				/*ISLEMTIPI*/@islemTipi,
    				@cariHesapAdi,
    				/*TOTALSTOK*/ROUND((@kdvsizBirimFiyat * @miktar), 2),
    				/*STOKDOVIZI*/@cariDovizi,
    				@islemKodu,
    				/*ANABIRIMFIYAT*/@birimFiyat,
    				 @gcTipi,
    				 '1',
    				/*TakimUrun*/0,
    				@durumKodu,
    				 @durumu,
    				 (SELECT TOP 1 BARKOD FROM @SiparisDetay WHERE SiraNo = @id),
    				 @ind,
    				 @indTL,
    				 @UUID,
    				 NEWID(),
    				 (SELECT TOP 1 EKACIKLAMA FROM @SiparisDetay WHERE SiraNo = @id),
    				 @teslimTarih
    
    					DECLARE @FDTID INT = (SELECT SCOPE_IDENTITY())
    				       IF((SELECT COUNT(SiraNo) FROM @SiparisTakimDetay WHERE SiparisDetaySiraNo = @id) > 0)
    						BEGIN
    							declare @satirTakim varchar(20) =  Convert(varchar, @id) + '-000'
    
    							DECLARE @sepetDetay_ID int
    							DECLARE PersonelCursor CURSOR
    							FOR
    							select SiraNo FROM @SiparisTakimDetay WHERE SiparisDetaySiraNo = @id
    							OPEN PersonelCursor
    							FETCH NEXT FROM PersonelCursor INTO @sepetDetay_ID
    							WHILE @@FETCH_STATUS = 0
    							  BEGIN
    								insert into SIPARISTAKIMDT([Siparis_FID], [SiparisDT_FID], [StokKart_FID], [StokKart2_FID], [StokKodu], [StokAdi], [Miktar], [ToplamMiktar], [Birimi], [Fiyat], [ToplamFiyat], [Satir])
    								select @siparisId, @FDTID, [StokKart_FID], @SatirStokId, (select STOKKART.STOKKODU from STOKKART with(nolock) where STOKKART.StokKart_ID = [StokKart_FID]), (select STOKKART.STOKADI from STOKKART with(nolock) where STOKKART.StokKart_ID = [StokKart_FID]), [Miktar], [Miktar]*@miktar, [Birimi], [Fiyat], [Fiyat] * @miktar, @satirTakim + Convert(varchar, ((Select Count(*)+1 from SIPARISTAKIMDT where SIPARISTAKIMDT.SiparisDT_FID = @FDTID)))  FROM @SiparisTakimDetay WHERE SiraNo = @sepetDetay_ID
    
    								DECLARE @FDTTakimID INT = (SELECT SCOPE_IDENTITY())
    								--sipariş stok detay takım için
    
    								declare @sepetStokDetay int
    								declare takimStokCursor cursor
    								for
    								select SiraNo from @SiparisStokDetay where SiparisTakimDetaySiraNo = @sepetDetay_ID
    								OPEN takimStokCursor
    								FETCH NEXT FROM takimStokCursor INTO @sepetStokDetay
    								while @@FETCH_STATUS = 0
    									BEGIN
    										insert into SIPARISSTOKDETAY(Siparis_FID, SiparisDT_FID, SiparisTakimDT_FID, Konu, Aciklama)
    										select @siparisId, @FDTID, @FDTTakimID, (select Konu from @SiparisStokDetay where SiraNo = @sepetStokDetay), (select Aciklama from @SiparisStokDetay where SiraNo = @sepetStokDetay)
    
    									FETCH NEXT FROM takimStokCursor INTO @sepetStokDetay
    									END
    								CLOSE takimStokCursor
    								DEALLOCATE takimStokCursor
    
    								FETCH NEXT FROM PersonelCursor INTO @sepetDetay_ID
    							  END
    							CLOSE PersonelCursor
    							DEALLOCATE PersonelCursor
    						END
    
    
    					declare @StokDetay int
    								declare takimStokCursor cursor
    								for
    								select SiraNo from @SiparisStokDetay where SiparisDetaySiraNo = @id
    								OPEN takimStokCursor
    								FETCH NEXT FROM takimStokCursor INTO @StokDetay
    								while @@FETCH_STATUS = 0
    									BEGIN
    										insert into SIPARISSTOKDETAY(Siparis_FID, SiparisDT_FID, Konu, Aciklama)
    										select @siparisId, @FDTID, (select Konu from @SiparisStokDetay where SiraNo = @StokDetay), (select Aciklama from @SiparisStokDetay where SiraNo = @StokDetay)
    
    									FETCH NEXT FROM takimStokCursor INTO @StokDetay
    									END
    								CLOSE takimStokCursor
    								DEALLOCATE takimStokCursor
    
    					INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMETARIHI, EKLEMESAATI, EK_KULLANICI_ID, EK_KULLANICIADI, Tablo_FID) VALUES ('SIPARISDT', @tarih, (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)), @KullaniciID, (SELECT ADISOYADI FROM VerimSQL..KULLANICI WITH(NOLOCK) WHERE Kullanici_ID = @KullaniciID), @FDTID)
    
    				END
    				ELSE -- Fatura Detay Guncelleme
    				BEGIN
    					UPDATE SIPARISDT SET
    					CariKart_FID = @cariId,
    					CARIKODU = @cariHesapKodu,
    					CARIADI = @cariHesapAdi,
    					CIKANMIKTAR = @miktar,
    					MIKTARI = @miktar,
    					BIRIMFIYAT = @birimFiyat,
    					TOPLAM = @toplam,
    					KDVTL = ROUND((@kdvTl), 2),
    					TOPLAMMALIYET = (@maliyet * @miktar),
    					KDVSIZTOPLAM = ROUND((@kdvsizBirimFiyat * @miktar), 2),
    					SATIRTUTARI = ROUND((@kdvsizBirimFiyat * @miktar), 2),
    					ANABIRIMFIYAT = @birimFiyat,
    					STOKDOVIZEDERI = (@birimFiyat * @miktar)
    						WHERE SiparisDT_ID = @faturaDtId
    
    					UPDATE TABLODEGKISI WITH(READPAST) SET DE_KULLANICI_ID = @KullaniciID, DE_KULLANICIADI = (SELECT ADISOYADI FROM VerimSQL..KULLANICI WHERE Kullanici_ID = @KullaniciID), DEGISMETARIHI = @tarih, DEGISTIRMESAATI = @saat WHERE DOSYAADI = 'SIPARISDT' AND Tablo_FID = @siparisId
    				END
    
    				SET @toplamKdv = @toplamKdv + @kdvTl
    				SET @araToplam = @araToplam + (@kdvsizBirimFiyat * @miktar)
    				SET @toplamTutar = @toplamTutar + @toplam
    				SET @toplamMiktar = @toplamMiktar + @miktar
    				set @toplamInd = @toplamInd + ISNULL(@indTL, 0)
    				SET @id = @id + 1
    				DELETE FROM @StokKart
    			END
    
    			------ Fatura Toplamlari Guncelleniyor
    			if((SELECT TOP 1 IslemKodu FROM @Siparis)='SP_AlinanSiparis' or (SELECT TOP 1 IslemKodu FROM @Siparis)='SP_VerilenTeklif')
    			BEGIN
    			IF( @kdvDurumKodu = 'Kdv_Haric' )
    			BEGIN
    			UPDATE SIPARIS SET
    			KDV = ROUND(@toplamKdv, 2),
    			TOPLAM = ROUND(@araToplam, 2),
    			NETBORC = ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			TLBORC = ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			ToplamMiktar = ROUND(@toplamMiktar, 2),
    			DOVIZBORC = ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			ARATOPLAM = ROUND(@araToplam, 2) - ROUND(@toplamInd, 2),
    			ToplamReferansMiktar = ROUND(@toplamMiktar, 2),
    			Borc = ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			INDIRIM = ROUND(@toplamInd, 2)
    				WHERE Siparis_ID = @siparisId
    			END
    			ELSE
    			BEGIN
    			UPDATE SIPARIS SET
    			KDV = ROUND(@toplamKdv, 2),
    			TOPLAM = ROUND(@araToplam, 2),
    			NETBORC = ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			TLBORC =ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			ToplamMiktar = ROUND(@toplamMiktar, 2),
    			DOVIZBORC = ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			ARATOPLAM = ROUND(@araToplam, 2) - ROUND(@toplamInd, 2),
    			ToplamReferansMiktar = ROUND(@toplamMiktar, 2),
    			Borc = ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			INDIRIM = ROUND(@toplamInd, 2)
    				WHERE Siparis_ID = @siparisId
    			END
    			END
    			else
    			BEGIN
    			IF( @kdvDurumKodu = 'Kdv_Haric' )
    			BEGIN
    			UPDATE SIPARIS SET
    			KDV = ROUND(@toplamKdv, 2),
    			TOPLAM = ROUND(@araToplam, 2),
    			NETALACAK = ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			TLALACAK = ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			ToplamMiktar = ROUND(@toplamMiktar, 2),
    			DOVIZALACAK = ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			ARATOPLAM = ROUND(@araToplam, 2) - ROUND(@toplamInd, 2),
    			ToplamReferansMiktar = ROUND(@toplamMiktar, 2),
    			Alacak = ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			INDIRIM = ROUND(@toplamInd, 2)
    				WHERE Siparis_ID = @siparisId
    			END
    			ELSE
    			BEGIN
    			UPDATE SIPARIS SET
    			KDV = ROUND(@toplamKdv, 2),
    			TOPLAM = ROUND(@araToplam, 2),
    			NETALACAK = ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			TLALACAK =ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			ToplamMiktar = ROUND(@toplamMiktar, 2),
    			DOVIZALACAK = ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			ARATOPLAM = ROUND(@araToplam, 2) - ROUND(@toplamInd, 2),
    			ToplamReferansMiktar = ROUND(@toplamMiktar, 2),
    			Alacak = ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			INDIRIM = ROUND(@toplamInd, 2)
    				WHERE Siparis_ID = @siparisId
    			END
    			END
    
    			EXECUTE [dbo].[SP$SiparisDTKalanToplamlari] @siparisId
    
    			COMMIT TRANSACTION
    			SELECT @siparisId
    		END TRY
    		BEGIN CATCH
    
    			IF @@TRANCOUNT > 0
    				ROLLBACK TRANSACTION
    
    			DECLARE @ErrorNumber INT = (SELECT ERROR_NUMBER()), @ErrorSeverity INT = (SELECT ERROR_SEVERITY()), @ErrorState INT = (SELECT ERROR_STATE()), @ErrorLine INT = (SELECT ERROR_LINE()), @ErrorProcedure NVARCHAR(128) = (SELECT ERROR_PROCEDURE()), @ErrorMessage NVARCHAR(4000) = (SELECT ERROR_MESSAGE())
    			INSERT INTO __SQLHATALARI SELECT @ErrorNumber, @ErrorSeverity, @ErrorState, @ErrorProcedure, @ErrorLine, @ErrorMessage, '', GETDATE()
    
    		END CATCH
    	END
    
    ````

??? note "Sürüm C — Topt·V8, eTic·DBMob  (hash 0abd13db22)"

    ````sql
    
    	Create PROCEDURE [dbo].[__SiparisWebIslemleri]
    		@KullaniciId int,
    		@FirmaId int,
    		@Siparis AS __SiparisWebType READONLY,
    		@SiparisDetay AS __SiparisDetayWebType READONLY,
    		@SiparisTakimDetay as __SiparisTakimDetayWebType READONLY,
    		@SiparisStokDetay as __SiparisStokDetayWebType READONLY
    	AS
    	BEGIN
    		SET NOCOUNT ON;
    		SET LANGUAGE Turkish
    		BEGIN TRY
    			BEGIN TRANSACTION
    			------ Bilgiler Toparlaniyor
    			DECLARE
    				@UUID varchar(200) = NEWID(),
    				@siparisId INT = (SELECT TOP 1 SiparisId FROM @Siparis),
    				@ozelKod_FID int = (select TOP 1 OzelKod_FID from @Siparis),
    				@plasiyerId int = (Select v.Plasiyer_FID from VerimSQL..KULLANICIVARSAYILAN as v where v.Kullanici_FID = @KullaniciId and v.Firma_FID = @FirmaId),
    				@irsaliyeId INT,
    				@cariId INT = (SELECT TOP 1 CariId FROM @Siparis),
    				@cariHesapKodu VARCHAR(20),
    				@cariHesapAdi VARCHAR(75),
    				@belgeNo VARCHAR(20),
    				@faturaNo VARCHAR(20),
    				@irsaliyeNo VARCHAR(20),
    				@cariDovizi VARCHAR(5) = 'TL',
    				@depoId INT = (SELECT TOP 1 DepoId FROM @Siparis),
    				@belgeSerisi VARCHAR(25) = (SELECT TOP 1 SeriTipi FROM VerimSQL..BELGESERISI WHERE Kullanici_FID = @KullaniciId AND Firma_FID = @FirmaId AND IslemKodu = 'SP_AlinanSiparis'),
    				@islemKodu VARCHAR(25) = (SELECT TOP 1 IslemKodu FROM @Siparis),
    				@kdvDurumKodu VARCHAR(20) =  (select top 1 SiparisKdvDurumu from SECENEK),
    				@durumKodu varchar(20) = 'SP_OnayBekliyor',
    				@durumu varchar(20) = 'Onay Bekliyor',
    				@tarih DATETIME = (Select Top 1 TARIH from @Siparis),
    				@teslimTarih DATETIME = (Select Top 1 TESLIMTARIHI from @Siparis),
    				@saat TIME(0) = (SELECT CONVERT(TIME(0), GETDATE(), 108)),
    				@donem VARCHAR(10) = (SELECT DATENAME(MONTH, GETDATE())),
    				@donemNo VARCHAR(10) = (SELECT CONVERT(VARCHAR(4), YEAR(GETDATE())) + '_' + RIGHT('00' + RTRIM(CAST(DATEPART(MONTH, GETDATE()) AS varchar(2))), 2)),
    				@vardiya VARCHAR(30) = (SELECT Vardiya_ID FROM __VARDIYA WHERE Vardiya_Baslangic IS NOT NULL AND Vardiya_Bitis IS NULL),
    				@aciklama VARCHAR(100) = (SELECT TOP 1 Aciklama FROM @Siparis),
    				@aciklama2 VARCHAR(50) = (SELECT TOP 1 Aciklama2 FROM @Siparis),
    				@aciklama3 VARCHAR(50) = (SELECT TOP 1 Aciklama3 FROM @Siparis),
    				@kapatma VARCHAR(20) = '-',
    				@gcTipi INT = 2,
    				@araToplam DECIMAL(18, 6) = 0,
    				@toplamTutar DECIMAL(18, 6) = 0,
    				@toplamKdv DECIMAL(18, 6) = 0,
    				@toplamMiktar DECIMAL(18, 6) = 0,
    				@toplamInd DECIMAL(18, 6) = 0,
    				@sevkAdres_FID int = (select top 1 SevkAdresi_FID from @Siparis)
    
    
    				declare @islemTipi VARCHAR(25) = 'Alınan Sipariş'
    				if((SELECT TOP 1 IslemKodu FROM @Siparis)='SP_VerilenSiparis')
    				BEGIN
    					set @islemTipi = 'Verilen Sipariş'
    					set @gcTipi = 1
    				END
    				ELSE IF((SELECT TOP 1 IslemKodu FROM @Siparis)='SP_AlinanTeklif')
    				BEGIN
    					set @islemTipi = 'Alınan Teklif'
    					set @gcTipi = 1
    				END
    				ELSE IF((SELECT TOP 1 IslemKodu FROM @Siparis)='SP_VerilenTeklif')
    				BEGIN
    					set @islemTipi = 'Verilen Teklif'
    					set @gcTipi = 1
    				END
    
    			SELECT @CariHesapKodu = HESAPKODU, @CariHesapAdi = HESAPADI FROM CARIKART WHERE CariKart_ID = @CariId
    
    			EXEC [dbo].[SP$GetLastSeriNo]
    					@tabloAdi = 'SIPARIS',
    					@alanAdi = 'SIPARISNO',
    					@firstChar = @belgeSerisi,
    					@IslemKodu = @islemKodu,
    					@sonSeriNo = @faturaNo OUTPUT
    
    			------ Fatura Islemleri
    			IF(ISNULL(@siparisId, 0) <= 0) -- Fatura Kaydedilecek
    			BEGIN
    				------ Mutfak Ekranı Takip
    				SET @belgeNo = ISNULL((SELECT COUNT(Siparis_ID) + 1 FROM SIPARIS WITH(NOLOCK) WHERE TARIH = @tarih), 1)
    
    				INSERT INTO [dbo].[SIPARIS] (OzelKod_FID, Plasiyer_FID, CariKart_FID, SIPARISNO, ISLEMTIPI, TARIH, DONEM, HESAPKODU, BELGENO, ACIKLAMA, PARABIRIMI, CARIDOVIZI, SAAT,ACIKLAMA2, ACIKLAMA3,  HESAPADI, Depolar_FID, ISLEMKODU, DONEMNO, KdvDurumKodu, GC_Tipi, Rota, DURUMKODU, DURUMU, SevkAdres_FID, VADESI, Siparis_UUID, TESLIMTARIHI)
    				VALUES (@ozelKod_FID, @plasiyerId, @cariId, @faturaNo, @islemTipi, @tarih, @donem, @cariHesapKodu, @belgeNo, @aciklama, @cariDovizi, @cariDovizi, @saat, @aciklama2, @aciklama3, @cariHesapAdi, @depoId, @islemKodu, @donemNo, @kdvDurumKodu, @gcTipi, @vardiya, @durumKodu, @durumu, @sevkAdres_FID, DATEADD(DD, ISNULL((Select ISNULL(CARIKART.VADEGUNU, 0) from CARIKART where CARIKART.CariKart_ID = @cariId),0), @tarih), @UUID, @teslimTarih)
    				SET @siparisId = (SELECT SCOPE_IDENTITY())
    
    				INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMETARIHI, EKLEMESAATI, EK_KULLANICI_ID, EK_KULLANICIADI, Tablo_FID)
    							VALUES ('SIPARIS', @tarih,
    								(SELECT CONVERT(VARCHAR(10), GETDATE(), 108)), @KullaniciID,
    								(SELECT ADISOYADI FROM VerimSQL..KULLANICI WITH(NOLOCK) WHERE Kullanici_ID = @KullaniciID), @siparisId)
    
    				--- IRSALIYE KAYDEDILECEK ---
    
    			END
    			ELSE -- Fatura Guncellenecek
    			BEGIN
    				UPDATE [dbo].[SIPARIS] SET
    					CariKart_FID = @cariId,
    					HESAPKODU = @cariHesapKodu,
    					ACIKLAMA = @aciklama,
    					ACIKLAMA2 = @aciklama2,
    					ACIKLAMA3 = @aciklama3,
    					HESAPADI = @cariHesapAdi,
    					SevkAdres_FID = @sevkAdres_FID,
    					TESLIMTARIHI = @teslimTarih
    						WHERE Siparis_ID = @siparisId
    
    				UPDATE TABLODEGKISI SET
    					DE_KULLANICI_ID = @KullaniciId,
    					DE_KULLANICIADI = (SELECT ADISOYADI FROM VerimSQL..KULLANICI WITH(NOLOCK) WHERE Kullanici_ID = @KullaniciID),
    					DEGISMETARIHI = @tarih,
    					DEGISTIRMESAATI = @saat
    						WHERE DOSYAADI = 'SIPARIS' AND Tablo_FID = @siparisId
    
    				--- IRSALIYE GUNCELLENECEK ---
    
    			END
    
    			------ Fatura Detay Islemleri
    			DECLARE @adet INT = (SELECT COUNT(SiraNo) FROM @SiparisDetay)
    			DECLARE @id INT = 1
    			------ Islemler
    			WHILE (@id <= @adet)
    			BEGIN
    				DECLARE @SatirStokId INT = (SELECT TOP 1 StokId FROM @SiparisDetay WHERE SiraNo = @id)
    
    				------ Stok Bilgileri aliniyor
    			DECLARE @StokKart TABLE
    			(
    				StokKart_ID int,
    				StokAdi varchar(200),
    				StokKodu varchar(50),
    				StokParaBirimi varchar(10),
    				StokKdv decimal(18,6),
    				TakimUrun bit,
    				BirimTanim_FID int,
    				VarsayilanBirim_FID int,
    				StokBirimi varchar(20),
    				StokRefBirim varchar(20),
    				StokBirimCarpan decimal(18,6),
    				StokBirimFiyati decimal(18,6),
    				KdvDurumKodu varchar(20),
    				ind decimal(18,6),
    				HizliUretimVar bit,
    				VarsayilanBirim varchar(20),
    				TartiliMi bit,
    				YazarKasaDepartmanId int,
    				PLUNo int,
    				REFCARP decimal(18,6),
    				Mevcut decimal(18,6),
    				SonSatisFiyati decimal(18,6),
    				UretimRecetesiVar bit,
    				AltStokSablonId int,
    				FaturaSablonuVarMi bit,
    				FaturaSablonuZorunluMu bit
    			)
    
    				INSERT INTO @StokKart EXEC __GeraPOSStokGetir NULL, @SatirStokId, @cariId, 'BOS', @depoId, 0
    
    				update @StokKart set VarsayilanBirim = (SELECT TOP 1 Birimi FROM @SiparisDetay WHERE SiraNo = @id)
    
    				update @StokKart set REFCARP = (SELECT TOP 1 REFCARP FROM @SiparisDetay WHERE SiraNo = @id)
    
    				------ Maliyet Aliniyor
    												DECLARE
    				@faturaDtId INT = (SELECT TOP 1 SiparisDetayId FROM @SiparisDetay WHERE SiraNo = @id),
    				@maliyet DECIMAL(18, 6) = (SELECT TOP 1 CONVERT(DECIMAL(18, 6), ISNULL(ORTMALIYET, 0)) FROM STOKKART WHERE StokKart_ID = @SatirStokId),
    				@birimFiyat DECIMAL(18, 6) = (SELECT TOP 1 BirimFiyat FROM @SiparisDetay WHERE SiraNo = @id),
    				@kdv DECIMAL(18 ,6) = (SELECT TOP 1 ISNULL(StokKdv, 0) FROM @StokKart),
    				@kdvsizBirimFiyat DECIMAL(18, 6),
    				@kdvsizToplam decimal(18, 6),
    				@satirEderiTL decimal(18, 6),
    				@kdvTl DECIMAL(18, 6),
    				@miktar DECIMAL(18, 6) = (SELECT TOP 1 Miktar FROM @SiparisDetay WHERE SiraNo = @id),
    				@toplam DECIMAL(18, 6) = (SELECT TOP 1 Toplam FROM @SiparisDetay WHERE SiraNo = @id),
    				@ind decimal(18, 6) = ROUND(ISNULL((Select top 1 IND from @SiparisDetay where SiraNo = @id), 0), 2),
    				@indTL decimal(18, 6)
    
    				declare @girenMiktar DECIMAL(18, 6) = null
    				declare @cikanMiktar DECIMAL(18, 6) = null
    
    				if((SELECT TOP 1 IslemKodu FROM @Siparis)='SP_VerilenSiparis' or (SELECT TOP 1 IslemKodu FROM @Siparis)='SP_AlinanTeklif')
    				BEGIN
    					set @girenMiktar = @miktar
    				END
    				ELSE
    				BEGIN
    					set @cikanMiktar = @miktar
    				END
    
    				------ KDV Haric Fiyat Hesaplanıyor
    
    IF( @kdvDurumKodu = 'Kdv_Haric' )
    BEGIN
    
    IF(@kdv = 0)
    			BEGIN
    				SET @kdvsizBirimFiyat = @birimFiyat
    					SET @kdvsizToplam = @kdvsizBirimFiyat * @miktar
    					SET @satirEderiTL = @kdvsizToplam
    					set @toplam = @kdvsizToplam
    					set @indTL = 0
    					if(@ind>0)
    					BEGIN
    					set @satirEderiTL = @satirEderiTL * (1 - (@ind / 100))
    					set @indTL = @kdvsizToplam - @satirEderiTL
    					END
    					SET @kdvTl = (0)
    			END
    			ELSE
    			BEGIN
    				SET @kdvsizBirimFiyat = @birimFiyat
    					SET @kdvsizToplam = @kdvsizBirimFiyat * @miktar
    					SET @satirEderiTL = @kdvsizToplam
    					set @toplam = @kdvsizToplam
    					set @indTL = 0
    					if(@ind>0)
    					BEGIN
    					set @satirEderiTL = @satirEderiTL * (1 - (@ind / 100))
    					set @indTL = @kdvsizToplam - @satirEderiTL
    					END
    					SET @kdvTl = (@satirEderiTL * (@kdv / 100))
    			END
    END
    ELSE
    BEGIN
    			IF(@kdv = 0)
    			BEGIN
    				SET @kdvsizBirimFiyat = @birimFiyat
    					SET @kdvsizToplam = @kdvsizBirimFiyat * @miktar
    					SET @satirEderiTL = @kdvsizToplam
    					set @toplam = @kdvsizToplam
    					set @indTL = 0
    					if(@ind>0)
    					BEGIN
    					set @satirEderiTL = @satirEderiTL * (1 - (@ind / 100))
    					set @indTL = @kdvsizToplam - @satirEderiTL
    					END
    					SET @kdvTl = (0)
    			END
    			ELSE
    			BEGIN
    				SET @kdvsizBirimFiyat = @birimFiyat / (1 + (@kdv/100))
    					SET @kdvsizToplam = @kdvsizBirimFiyat * @miktar
    					SET @satirEderiTL = @kdvsizToplam
    					set @toplam = @birimFiyat * @miktar
    					set @indTL = 0
    					if(@ind>0)
    					BEGIN
    					set @satirEderiTL = @satirEderiTL * (1 - (@ind / 100))
    					set @indTL = @kdvsizToplam - @satirEderiTL
    					END
    					SET @kdvTl = (@satirEderiTL * (@kdv / 100))
    			END
    END
    
    				------ Fatura Detay Islemleri
    				IF (ISNULL((SELECT SiparisDetayId FROM @SiparisDetay WHERE SiraNo = @id),-1) <= 0) -- Fatura Detay Ekleme
    				BEGIN
    
    					------ INSERT islemi
    				INSERT INTO SIPARISDT (Siparis_FID, StokKart_FID, CariKart_FID, Depolar_FID, ISLEMTARIHI, DONEM, TURU, CARIKODU,
    				ACIKLAMA, CIKANMIKTAR, GIRENMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, BIRIMFIYAT, PARABIRIMI, TOPLAM, KDV, KDVTL, SIPARISNO,
    				DVZBIRIMFIYAT, STOKDOVIZEDERI, TOPLAMMALIYET, KODU, SATIR, KDVSIZTOPLAM, ISLEMTIPI, CARIADI, SATIRTUTARI, STOKDOVIZI, ISLEMKODU, ANABIRIMFIYAT, GC_Tipi, EKALAN1, TakimUrun, DURUMKODU, DURUMU, BARKOD, IND, INDTL, Siparis_UUID, SiparisDT_UUID, EKACIKLAMA, TESLIMTARIHI)
    				SELECT TOP 1
    				@siparisId,
    				@SatirStokId,
    				@cariId,
    				@depoId,
    				@tarih,
    				@donem,
    				'Stok',
    				@cariHesapKodu,
    				/*ACIKLAMA*/(SELECT StokAdi FROM @StokKart),
    				/*CIKANMIKTAR*/@cikanMiktar*(SELECT REFCARP FROM @StokKart),
    				/*GIRENMIKTAR*/@girenMiktar*(SELECT REFCARP FROM @StokKart),
    				/*MIKTARI*/@miktar,
    				/*REFBIRIMI*/(SELECT StokRefBirim FROM @StokKart),
    				/*REFCARP*/(SELECT REFCARP FROM @StokKart),
    				/*BIRIMI*/(SELECT VarsayilanBirim FROM @StokKart),
    				/*BIRIMFIYAT*/@birimFiyat,
    				@cariDovizi, @toplam,
    				/*KDV*/@kdv,
    				/*KDVTL*/ROUND((@kdvTl), 2),
    				@faturaNo,
    				/*DVZBIRIMFIYAT*/@birimFiyat,
    				/*STOKDOVIZEDERI*/(@birimFiyat * @miktar),
    				/*TOPLAMMALIYET*/(@maliyet * @miktar),
    				/*KODU*/(SELECT StokKodu FROM @StokKart),
    				/*SATIR*/(SELECT FORMAT(@id, '0-####')),
    				/*KDVSIZTOPLAM*/ROUND((@kdvsizBirimFiyat * @miktar), 2),
    				/*ISLEMTIPI*/@islemTipi,
    				@cariHesapAdi,
    				/*TOTALSTOK*/ROUND((@kdvsizBirimFiyat * @miktar), 2),
    				/*STOKDOVIZI*/@cariDovizi,
    				@islemKodu,
    				/*ANABIRIMFIYAT*/@birimFiyat,
    				 @gcTipi,
    				 '1',
    				/*TakimUrun*/0,
    				@durumKodu,
    				 @durumu,
    				 (SELECT TOP 1 BARKOD FROM @SiparisDetay WHERE SiraNo = @id),
    				 @ind,
    				 @indTL,
    				 @UUID,
    				 NEWID(),
    				 (SELECT TOP 1 EKACIKLAMA FROM @SiparisDetay WHERE SiraNo = @id),
    				 @teslimTarih
    
    				 insert into __SQLLOG(Loglar)values(7)
    
    					DECLARE @FDTID INT = (SELECT SCOPE_IDENTITY())
    				       IF((SELECT COUNT(SiraNo) FROM @SiparisTakimDetay WHERE SiparisDetaySiraNo = @id) > 0)
    						BEGIN
    							declare @satirTakim varchar(20) =  Convert(varchar, @id) + '-000'
    
    							DECLARE @sepetDetay_ID int
    							DECLARE PersonelCursor CURSOR
    							FOR
    							select SiraNo FROM @SiparisTakimDetay WHERE SiparisDetaySiraNo = @id
    							OPEN PersonelCursor
    							FETCH NEXT FROM PersonelCursor INTO @sepetDetay_ID
    							WHILE @@FETCH_STATUS = 0
    							  BEGIN
    								insert into SIPARISTAKIMDT([Siparis_FID], [SiparisDT_FID], [StokKart_FID], [StokKart2_FID], [StokKodu], [StokAdi], [Miktar], [ToplamMiktar], [Birimi], [Fiyat], [ToplamFiyat], [Satir])
    								select @siparisId, @FDTID, [StokKart_FID], @SatirStokId, (select STOKKART.STOKKODU from STOKKART with(nolock) where STOKKART.StokKart_ID = [StokKart_FID]), (select STOKKART.STOKADI from STOKKART with(nolock) where STOKKART.StokKart_ID = [StokKart_FID]), [Miktar], [Miktar]*@miktar, [Birimi], [Fiyat], [Fiyat] * @miktar, @satirTakim + Convert(varchar, ((Select Count(*)+1 from SIPARISTAKIMDT where SIPARISTAKIMDT.SiparisDT_FID = @FDTID)))  FROM @SiparisTakimDetay WHERE SiraNo = @sepetDetay_ID
    
    								DECLARE @FDTTakimID INT = (SELECT SCOPE_IDENTITY())
    								--sipariş stok detay takım için
    
    								declare @sepetStokDetay int
    								declare takimStokCursor cursor
    								for
    								select SiraNo from @SiparisStokDetay where SiparisTakimDetaySiraNo = @sepetDetay_ID
    								OPEN takimStokCursor
    								FETCH NEXT FROM takimStokCursor INTO @sepetStokDetay
    								while @@FETCH_STATUS = 0
    									BEGIN
    										insert into SIPARISSTOKDETAY(Siparis_FID, SiparisDT_FID, SiparisTakimDT_FID, Konu, Aciklama)
    										select @siparisId, @FDTID, @FDTTakimID, (select Konu from @SiparisStokDetay where SiraNo = @sepetStokDetay), (select Aciklama from @SiparisStokDetay where SiraNo = @sepetStokDetay)
    
    									FETCH NEXT FROM takimStokCursor INTO @sepetStokDetay
    									END
    								CLOSE takimStokCursor
    								DEALLOCATE takimStokCursor
    
    								FETCH NEXT FROM PersonelCursor INTO @sepetDetay_ID
    							  END
    							CLOSE PersonelCursor
    							DEALLOCATE PersonelCursor
    						END
    
    
    					declare @StokDetay int
    								declare takimStokCursor cursor
    								for
    								select SiraNo from @SiparisStokDetay where SiparisDetaySiraNo = @id
    								OPEN takimStokCursor
    								FETCH NEXT FROM takimStokCursor INTO @StokDetay
    								while @@FETCH_STATUS = 0
    									BEGIN
    										insert into SIPARISSTOKDETAY(Siparis_FID, SiparisDT_FID, Konu, Aciklama)
    										select @siparisId, @FDTID, (select Konu from @SiparisStokDetay where SiraNo = @StokDetay), (select Aciklama from @SiparisStokDetay where SiraNo = @StokDetay)
    
    									FETCH NEXT FROM takimStokCursor INTO @StokDetay
    									END
    								CLOSE takimStokCursor
    								DEALLOCATE takimStokCursor
    
    					INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMETARIHI, EKLEMESAATI, EK_KULLANICI_ID, EK_KULLANICIADI, Tablo_FID) VALUES ('SIPARISDT', @tarih, (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)), @KullaniciID, (SELECT ADISOYADI FROM VerimSQL..KULLANICI WITH(NOLOCK) WHERE Kullanici_ID = @KullaniciID), @FDTID)
    
    				END
    				ELSE -- Fatura Detay Guncelleme
    				BEGIN
    					UPDATE SIPARISDT SET
    					CariKart_FID = @cariId,
    					CARIKODU = @cariHesapKodu,
    					CARIADI = @cariHesapAdi,
    					CIKANMIKTAR = @miktar,
    					MIKTARI = @miktar,
    					BIRIMFIYAT = @birimFiyat,
    					TOPLAM = @toplam,
    					KDVTL = ROUND((@kdvTl), 2),
    					TOPLAMMALIYET = (@maliyet * @miktar),
    					KDVSIZTOPLAM = ROUND((@kdvsizBirimFiyat * @miktar), 2),
    					SATIRTUTARI = ROUND((@kdvsizBirimFiyat * @miktar), 2),
    					ANABIRIMFIYAT = @birimFiyat,
    					STOKDOVIZEDERI = (@birimFiyat * @miktar)
    						WHERE SiparisDT_ID = @faturaDtId
    
    					UPDATE TABLODEGKISI WITH(READPAST) SET DE_KULLANICI_ID = @KullaniciID, DE_KULLANICIADI = (SELECT ADISOYADI FROM VerimSQL..KULLANICI WHERE Kullanici_ID = @KullaniciID), DEGISMETARIHI = @tarih, DEGISTIRMESAATI = @saat WHERE DOSYAADI = 'SIPARISDT' AND Tablo_FID = @siparisId
    				END
    
    				SET @toplamKdv = @toplamKdv + @kdvTl
    				SET @araToplam = @araToplam + (@kdvsizBirimFiyat * @miktar)
    				SET @toplamTutar = @toplamTutar + @toplam
    				SET @toplamMiktar = @toplamMiktar + @miktar
    				set @toplamInd = @toplamInd + ISNULL(@indTL, 0)
    				SET @id = @id + 1
    				DELETE FROM @StokKart
    			END
    
    			------ Fatura Toplamlari Guncelleniyor
    			if((SELECT TOP 1 IslemKodu FROM @Siparis)='SP_AlinanSiparis' or (SELECT TOP 1 IslemKodu FROM @Siparis)='SP_VerilenTeklif')
    			BEGIN
    			IF( @kdvDurumKodu = 'Kdv_Haric' )
    			BEGIN
    			UPDATE SIPARIS SET
    			KDV = ROUND(@toplamKdv, 2),
    			TOPLAM = ROUND(@araToplam, 2),
    			NETBORC = ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			TLBORC = ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			ToplamMiktar = ROUND(@toplamMiktar, 2),
    			DOVIZBORC = ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			ARATOPLAM = ROUND(@araToplam, 2) - ROUND(@toplamInd, 2),
    			ToplamReferansMiktar = ROUND(@toplamMiktar, 2),
    			Borc = ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			INDIRIM = ROUND(@toplamInd, 2)
    				WHERE Siparis_ID = @siparisId
    			END
    			ELSE
    			BEGIN
    			UPDATE SIPARIS SET
    			KDV = ROUND(@toplamKdv, 2),
    			TOPLAM = ROUND(@araToplam, 2),
    			NETBORC = ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			TLBORC =ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			ToplamMiktar = ROUND(@toplamMiktar, 2),
    			DOVIZBORC = ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			ARATOPLAM = ROUND(@araToplam, 2) - ROUND(@toplamInd, 2),
    			ToplamReferansMiktar = ROUND(@toplamMiktar, 2),
    			Borc = ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			INDIRIM = ROUND(@toplamInd, 2)
    				WHERE Siparis_ID = @siparisId
    			END
    			END
    			else
    			BEGIN
    			IF( @kdvDurumKodu = 'Kdv_Haric' )
    			BEGIN
    			UPDATE SIPARIS SET
    			KDV = ROUND(@toplamKdv, 2),
    			TOPLAM = ROUND(@araToplam, 2),
    			NETALACAK = ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			TLALACAK = ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			ToplamMiktar = ROUND(@toplamMiktar, 2),
    			DOVIZALACAK = ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			ARATOPLAM = ROUND(@araToplam, 2) - ROUND(@toplamInd, 2),
    			ToplamReferansMiktar = ROUND(@toplamMiktar, 2),
    			Alacak = ROUND(@toplamTutar, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			INDIRIM = ROUND(@toplamInd, 2)
    				WHERE Siparis_ID = @siparisId
    			END
    			ELSE
    			BEGIN
    			UPDATE SIPARIS SET
    			KDV = ROUND(@toplamKdv, 2),
    			TOPLAM = ROUND(@araToplam, 2),
    			NETALACAK = ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			TLALACAK =ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			ToplamMiktar = ROUND(@toplamMiktar, 2),
    			DOVIZALACAK = ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			ARATOPLAM = ROUND(@araToplam, 2) - ROUND(@toplamInd, 2),
    			ToplamReferansMiktar = ROUND(@toplamMiktar, 2),
    			Alacak = ROUND(@araToplam, 2) + ROUND(@toplamKdv, 2) - ROUND(@toplamInd, 2),
    			INDIRIM = ROUND(@toplamInd, 2)
    				WHERE Siparis_ID = @siparisId
    			END
    			END
    
    			EXECUTE [dbo].[SP$SiparisDTKalanToplamlari] @siparisId
    
    			COMMIT TRANSACTION
    			SELECT @siparisId
    		END TRY
    		BEGIN CATCH
    
    			IF @@TRANCOUNT > 0
    				ROLLBACK TRANSACTION
    
    			DECLARE @ErrorNumber INT = (SELECT ERROR_NUMBER()), @ErrorSeverity INT = (SELECT ERROR_SEVERITY()), @ErrorState INT = (SELECT ERROR_STATE()), @ErrorLine INT = (SELECT ERROR_LINE()), @ErrorProcedure NVARCHAR(128) = (SELECT ERROR_PROCEDURE()), @ErrorMessage NVARCHAR(4000) = (SELECT ERROR_MESSAGE())
    			INSERT INTO __SQLHATALARI SELECT @ErrorNumber, @ErrorSeverity, @ErrorState, @ErrorProcedure, @ErrorLine, @ErrorMessage, '', GETDATE()
    
    		END CATCH
    	END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SiparisWebIslemleri.md`</small>
