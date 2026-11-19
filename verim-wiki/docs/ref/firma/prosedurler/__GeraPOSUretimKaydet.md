# __GeraPOSUretimKaydet

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> POS'ta satış anında reçeteli ürün için __URETIM / __URETIMDT kaydı ve giriş/çıkış stok fişlerini TVP (__GeraPOSUretim, __GeraPOSUretimDT) ile oluşturur; üretim kaydı satıra OZELKOD = FaturaDT_ID ile bağlanır.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@UretimType` | __GeraPOSUretim |  |
| 2 | `@UretimDTType` | __GeraPOSUretimDT |  |
| 3 | `@FaturaDTID` | int |  |
| 4 | `@KullaniciID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKFISI](../tablolar/STOKFISI.md) — kolonlar: `ACIKLAMA, ACIKLAMA3, BELGENO, Depolar_FID, GC_Tipi, ISLEMKODU, ISLEMTIPI, PARABIRIMI, TARIH`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `ACIKLAMA, BIRIMFIYAT, BIRIMI, CIKANMIKTAR, DVZBIRIMFIYAT, Depolar_FID, FFFaturaDT_FID, GC_Tipi, GIRENMIKTAR, ISLEMKODU, ISLEMTARIHI, KODU, MIKTARI, PARABIRIMI, REFBIRIMI, REFCARP, STOKDOVIZEDERI, StokFisi_FID, StokKart_FID, TOPLAM, TURU`
- [__FATURASTOKDETAYI](../tablolar/__FATURASTOKDETAYI.md) — kolonlar: `FaturaDT_FID, FaturaStokDetayAciklama, FaturaStokDetaySablonDT_FID, FaturaStokDetaySablonFiyati, FaturaStokDetaySablonMiktari`
- [__URETIM](../tablolar/__URETIM.md) — kolonlar: `ACIKLAMA, AGIRLIK, ASAMADURUMU, AsamaSira, BIRIMFIRE, BIRIMFIYATI, BIRIMI, BOY, CARPANFIRESI, CikisStokFisi_FID, DEGER1GOSTER, DEGER1ISIM, DEGER2GOSTER, DEGER2ISIM, DEGER3GOSTER, DEGER3ISIM, DEGER4GOSTER, DEGER4ISIM, Depolar_FID, DurumKodu, EN, FASONMIKTARI, FIREMIKTARI, FIREYUVARLA, GERCEKLESENURT, GRUBU, GirisStokFisi_FID, HESAPADI, ISLEMKODU, KDV, KDVDAHIL, Kalite, KdvDurumKodu, LotAdedi, LotOlcusu, MAMULADI, MAMULBARKODU, MAMULKODU, MASRAF, NETTUTAR` …
- [__URETIMDT](../tablolar/__URETIMDT.md) — kolonlar: `ACIKLAMA, BARKOD, BIRIMFIREMIKTARI, BIRIMFIYATI, BIRIMI, BIRIMMIKTARI, CikisOnayi, DVZBIRIMFIYAT, Deger1, Deger2, Deger3, Deger4, Depolar_FID, GOSTERIM, GRUP, HAMMDADI, HAMMDKODU, ISLEMKODU, ISLEMTARIHI, IndMasHiz_FID, Inisiyatif, KDV, KDVTL, LOKASYON, MIKTARI, MIKTARTIPI, ORAN, OZELKOD, PARABIRIMI, PLANLANANMIKTAR, RECETEMIKTARI, RECETEREFCARPAN, RECETESATIRI, REFBIRIMI, REFCARP, SATIR, SATIRTURU, STOKDOVIZI, Seviye, StokKart_FID` …

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `FaturaDT_ID, MIKTARI`
- [__URETIMRCT](../tablolar/__URETIMRCT.md) — kolonlar: `Depolar_FID, DurumKodu, ISLEMKODU, MIKTAR, StokKart_FID, UretimRct_ID`
- [__URETIMRCTDT](../tablolar/__URETIMRCTDT.md) — kolonlar: `BIRIMFIYAT, BIRIMI, Depolar_FID, HAMSTOKADI, HAMSTOKKODU, MIKTARI, PARABIRIMI, REFBIRIMI, REFCARP, StokKart_FID, TOPLAMFIYAT, UretimRct_FID`

## Çağırdığı prosedür / fonksiyonlar

[__UretimGirisCikisYap](../prosedurler/__UretimGirisCikisYap.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:24 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:46 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:43 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:19 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:51 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:42 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash de7b3f259d)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__GeraPOSUretimKaydet]
    	@UretimType AS __GeraPOSUretim READONLY,
    	@UretimDTType AS __GeraPOSUretimDT READONLY,
    	@FaturaDTID INT,
    	@KullaniciID INT
    AS
    BEGIN
    	SET NOCOUNT ON;
    	-------------- Tanimlamalar --------------
    	DECLARE
    		@EklenenStokKartID INT,
    		@EklenenMiktar DECIMAL,
    		@GirisFisID INT,
    		@CikisFisiID INT,
    		@UretimEmriID INT,
    		@UretimSatirSayisi INT = (SELECT COUNT(SiraID) FROM @UretimDTType),
    		@ID INT = 1
    
    	------ Tablolar ------
    	DECLARE @UretimDT TABLE
    	(
    		ID INT IDENTITY,
    		StokFisi_FID INT,
    		StokKart_FID INT,
    		Depolar_FID INT,
    		Aciklama VARCHAR(100),
    		CikanMiktar DECIMAL (18,6),
    		Miktari DECIMAL (18,6),
    		RefBirimi VARCHAR(10),
    		RefCarp DECIMAL (18,6),
    		Birimi VARCHAR(10),
    		BirimFiyat DECIMAL (18,6),
    		ParaBirimi VARCHAR(5),
    		Toplam DECIMAL (18,6),
    		Kodu VARCHAR(30)
    	)
    	------------------------------------------
    
    	-------------- Islemler --------------
    
    		-------------- Uretim Insert --------------
    		INSERT INTO __URETIM (PARTINO, URETIMTARIHI, ACIKLAMA, OZELKOD, StokKart_FID, MAMULADI, URETIMMIKTARI, BIRIMFIYATI, TOPLAM, MASRAF, KDV, NETTUTAR, KDVDAHIL, Depolar_FID, TOPLAMMIKTAR, REFCARPAN, SiparisDT_FID, Siparis_FID, MAMULBARKODU, MAMULKODU, FIREMIKTARI, CARPANFIRESI, URETIMREFERANSI, BIRIMI, RCTKODU, RCTADI, SONASAMA, BIRIMFIRE, FIREYUVARLA, EN, BOY, YUKSEKLIK, AGIRLIK, SECIM, HESAPADI, SIPARISNO, ISLEMKODU, GRUBU, TESLIMTARIHI, SevkAdres_FID, N_MAMUL, PARABIRIMI, ONAY, KdvDurumKodu, OzelKod_FID, RCTCARPANI, ONGORULENURT, URETIMFARKI, RCTMIKTARI, ASAMADURUMU, UretimSureci_FID, GirisStokFisi_FID, CikisStokFisi_FID, UretimBandi_FID, DurumKodu, GERCEKLESENURT, LotOlcusu, LotAdedi, Kalite, DEGER1GOSTER, DEGER2GOSTER, DEGER3GOSTER, DEGER4GOSTER, DEGER1ISIM, DEGER2ISIM, DEGER3ISIM, DEGER4ISIM, Sure, AsamaSira, UretimRct_FID, FASONMIKTARI) SELECT TOP 1 PARTINO, CAST(CONVERT(VARCHAR, GETDATE(), 101) AS DATETIME), ACIKLAMA, OZELKOD, StokKart_FID, MAMULADI, URETIMMIKTARI, BIRIMFIYATI, TOPLAM, MASRAF, KDV, NETTUTAR, KDVDAHIL, Depolar_FID, TOPLAMMIKTAR, REFCARPAN, SiparisDT_FID, Siparis_FID, MAMULBARKODU, MAMULKODU, FIREMIKTARI, CARPANFIRESI, URETIMREFERANSI, BIRIMI, RCTKODU, RCTADI, SONASAMA, BIRIMFIRE, FIREYUVARLA, EN, BOY, YUKSEKLIK, AGIRLIK, SECIM, HESAPADI, SIPARISNO, ISLEMKODU, GRUBU, CAST(CONVERT(VARCHAR, GETDATE(), 101) AS DATETIME), SevkAdres_FID, N_MAMUL, PARABIRIMI, ONAY, KdvDurumKodu, OzelKod_FID, RCTCARPANI, ONGORULENURT, URETIMFARKI, RCTMIKTARI, ASAMADURUMU, UretimSureci_FID, GirisStokFisi_FID, CikisStokFisi_FID, UretimBandi_FID, DurumKodu, GERCEKLESENURT, LotOlcusu, LotAdedi, Kalite, DEGER1GOSTER, DEGER2GOSTER, DEGER3GOSTER, DEGER4GOSTER, DEGER1ISIM, DEGER2ISIM, DEGER3ISIM, DEGER4ISIM, Sure, AsamaSira, UretimRct_FID, FASONMIKTARI FROM @UretimType
    		SET @UretimEmriID = SCOPE_IDENTITY()
    		-------------------------------------------
    
    
    		-- ========================================================================
    
    		INSERT INTO STOKFISI (ACIKLAMA, TARIH, PARABIRIMI, ISLEMTIPI, Depolar_FID, ISLEMKODU, GC_Tipi, BELGENO, ACIKLAMA3)
    			VALUES (
    					CONVERT(VARCHAR(20), @FaturaDTID) + ' ID''li FaturaDT Girişleri',
    					CAST(CONVERT(VARCHAR, GETDATE(), 101) AS DATETIME),
    					'TL',
    					'Üretim Giriş',
    					(SELECT Depolar_FID FROM __URETIMRCT WHERE StokKart_FID = (SELECT StokKart_FID FROM @UretimDTType WHERE SiraID = @ID) AND ISLEMKODU = 'Orjinal' AND DurumKodu = 'Aktif'),
    					'ST_UretimGiris',
    					1,
    					@FaturaDTID,
    					CONVERT(VARCHAR(20), @FaturaDTID) + ' ID''li FaturaDT işlemi')
    		SET @GirisFisID = SCOPE_IDENTITY()
    
    		INSERT INTO STOKFISI (ACIKLAMA, TARIH, PARABIRIMI, ISLEMTIPI, Depolar_FID, ISLEMKODU, GC_Tipi, BELGENO, ACIKLAMA3)
    			VALUES(
    					CONVERT(VARCHAR(20), @FaturaDTID) + ' ID''li FaturaDT Çıkışları',
    					CAST(CONVERT(VARCHAR, GETDATE(), 101) AS DATETIME),
    					'TL',
    					'Üretim Çıkış',
    					(SELECT Depolar_FID FROM __URETIMRCT WHERE StokKart_FID = (SELECT StokKart_FID FROM @UretimDTType WHERE SiraID = @ID) AND ISLEMKODU = 'Orjinal' AND DurumKodu = 'Aktif'),
    					'ST_UretimCikis',
    					2,
    					@FaturaDTID,
    					CONVERT(VARCHAR(20), @FaturaDTID) + ' ID''li FaturaDT işlemi')
    		SET @CikisFisiID = SCOPE_IDENTITY()
    		-- ========================================================================
    
    
    		-------------- UretimDT Insert --------------
    		WHILE(@ID <= @UretimSatirSayisi)
    		BEGIN
    			INSERT INTO __URETIMDT (Uretim_FID, SATIRTURU, StokKart_FID, HAMMDADI, BIRIMMIKTARI, MIKTARI, BIRIMI, BIRIMFIYATI, KDV, TOPLAMFIYATI, KDVTL, Depolar_FID, HAMMDKODU, IndMasHiz_FID, BIRIMFIREMIKTARI, TOPLAMFIRE, REFCARP, REFBIRIMI, PARABIRIMI, STOKDOVIZI, ISLEMKODU, UretimRct_FID, TMP_Serino, URETIMCARPANI, MIKTARTIPI, RECETEMIKTARI, ACIKLAMA, ORAN, URETICIKODU, Inisiyatif, PLANLANANMIKTAR, RECETESATIRI, TOLERANS, RECETEREFCARPAN, ISLEMTARIHI, DVZBIRIMFIYAT, LOKASYON, SATIR, CikisOnayi, BARKOD, Seviye, OZELKOD, GRUP, GOSTERIM, Deger1, Deger2, Deger3, Deger4) SELECT @UretimEmriID, SATIRTURU, StokKart_FID, HAMMDADI, BIRIMMIKTARI, MIKTARI, BIRIMI, BIRIMFIYATI, KDV, TOPLAMFIYATI, KDVTL, Depolar_FID, HAMMDKODU, IndMasHiz_FID, BIRIMFIREMIKTARI, TOPLAMFIRE, REFCARP, REFBIRIMI, PARABIRIMI, STOKDOVIZI, ISLEMKODU, UretimRct_FID, TMP_Serino, URETIMCARPANI, MIKTARTIPI, RECETEMIKTARI, ACIKLAMA, ORAN, URETICIKODU, Inisiyatif, PLANLANANMIKTAR, RECETESATIRI, TOLERANS, RECETEREFCARPAN, CAST(CONVERT(VARCHAR, GETDATE(), 101) AS DATETIME), DVZBIRIMFIYAT, LOKASYON, SATIR, CikisOnayi, BARKOD, Seviye, OZELKOD, GRUP, GOSTERIM, Deger1, Deger2, Deger3, Deger4 FROM @UretimDTType WHERE SiraID = @ID
    
    			--------------  Alt Uretim Insert --------------
    			IF((SELECT COUNT(UretimRct_ID) FROM __URETIMRCT WHERE StokKart_FID = (SELECT StokKart_FID FROM @UretimDTType WHERE SiraID = @ID) AND ISLEMKODU = 'Orjinal' AND DurumKodu = 'Aktif') > 0)
    			BEGIN
    				----------------- Alt Uretim Stok Girislerini Yap
    					----------------- StokFisiDT Giris
    					INSERT INTO STOKFISIDT (StokFisi_FID, StokKart_FID, ACIKLAMA, Depolar_FID, ISLEMTARIHI, TURU, GIRENMIKTAR, MIKTARI, REFCARP, BIRIMI, BIRIMFIYAT, PARABIRIMI, TOPLAM, DVZBIRIMFIYAT, STOKDOVIZEDERI, KODU, ISLEMKODU)
    					VALUES (@GirisFisID,
    							(SELECT StokKart_FID FROM @UretimDTType WHERE SiraID = @ID),
    							(SELECT HAMMDADI FROM @UretimDTType WHERE SiraID = @ID),
    							(SELECT Depolar_FID FROM __URETIMRCT WHERE StokKart_FID = (SELECT StokKart_FID FROM @UretimDTType WHERE SiraID = @ID) AND ISLEMKODU = 'Orjinal' AND DurumKodu = 'Aktif'),
    							CAST(CONVERT(VARCHAR, GETDATE(), 101) AS DATETIME),
    							'Stok',
    							(SELECT MIKTARI FROM @UretimDTType WHERE SiraID = @ID),
    							(SELECT MIKTARI FROM @UretimDTType WHERE SiraID = @ID),
    							(SELECT REFCARP FROM @UretimDTType WHERE SiraID = @ID),
    							(SELECT BIRIMI FROM @UretimDTType WHERE SiraID = @ID),
    							(SELECT BIRIMFIYATI FROM @UretimDTType WHERE SiraID = @ID),
    							(SELECT PARABIRIMI FROM @UretimDTType WHERE SiraID = @ID),
    							(SELECT TOPLAMFIYATI FROM @UretimDTType WHERE SiraID = @ID),
    							(SELECT TOPLAMFIYATI FROM @UretimDTType WHERE SiraID = @ID),
    							(SELECT TOPLAMFIYATI FROM @UretimDTType WHERE SiraID = @ID),
    							(SELECT HAMMDKODU FROM @UretimDTType WHERE SiraID = @ID),
    							'ST_UretimGiris')
    					---------------------------------
    
    				-------------------------------------------------
    				----------------- Alt Uretim Stok Cikislarini Yap
    					----------------- Stok Fisi Cikis
    					SELECT @EklenenStokKartID = (SELECT StokKart_FID FROM @UretimDTType WHERE SiraID = @ID), @EklenenMiktar = (SELECT MIKTARI FROM @UretimDTType WHERE SiraID = @ID)
    					INSERT INTO @UretimDT SELECT @CikisFisiID, StokKart_FID, Depolar_FID, HAMSTOKADI, MIKTARI, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, BIRIMFIYAT, PARABIRIMI, TOPLAMFIYAT, HAMSTOKKODU FROM __URETIMRCTDT WHERE UretimRct_FID = (SELECT UretimRct_ID FROM __URETIMRCT WHERE StokKart_FID = @EklenenStokKartID AND ISLEMKODU = 'Orjinal')
    					---------------------------------
    					----------------- StokFisiDT Cikis
    					DECLARE
    						@_Id INT,
    						@NID INT
    					DECLARE @RCTMiktar DECIMAL = (SELECT TOP 1 MIKTAR FROM __URETIMRCT WHERE StokKart_FID = @EklenenStokKartID AND ISLEMKODU = 'Orjinal')
    
    					DECLARE @RCTID INT -- Recetenin IDsi
    					SET @RCTID = (SELECT UretimRct_ID FROM __URETIMRCT WHERE StokKart_FID = @EklenenStokKartID AND ISLEMKODU = 'Orjinal')
    
    					DECLARE @StokFisiCikisID TABLE (ID INT)
    					DECLARE @_CikisFisiID INT
    
    						SET @_Id = 1
    						SET @NID = @_Id
    					WHILE ((SELECT COUNT(ID) FROM @UretimDT) > 0)
    					BEGIN
    						SELECT TOP 1 @_Id = @NID FROM @UretimDT
    
    						INSERT INTO STOKFISIDT (FFFaturaDT_FID, StokFisi_FID, StokKart_FID, Depolar_FID, ISLEMTARIHI, TURU, ACIKLAMA, GIRENMIKTAR, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, PARABIRIMI, KODU, ISLEMKODU, GC_Tipi) SELECT @FaturaDTID, @CikisFisiID, StokKart_FID, Depolar_FID, CAST(CONVERT(VARCHAR, GETDATE(), 101) AS DATETIME), 'Stok', Aciklama, 0, ((rctdt.Miktari / @RCTMiktar) * (SELECT MIKTARI FROM @UretimDTType WHERE SiraID = @ID)), ((rctdt.Miktari / @RCTMiktar) * (SELECT MIKTARI FROM @UretimDTType WHERE SiraID = @ID)), RefBirimi, RefCarp,Birimi, ParaBirimi, Kodu, 'ST_UretimCikis', 2 FROM @UretimDT as rctdt WHERE ID = @_Id
    
    						Delete @UretimDT Where ID = @_Id
    						SET @NID = @NID + 1
    					END
    					---------------------------------
    				-------------------------------------------------
    			END
    			-------------------------------------------
    
    			------------- Uretim Detaylari Cikti Icin Isleniyor
    			INSERT INTO __FATURASTOKDETAYI (FaturaDT_FID, FaturaStokDetaySablonDT_FID, FaturaStokDetayAciklama, FaturaStokDetaySablonFiyati, FaturaStokDetaySablonMiktari) VALUES (@FaturaDTID, -1, (SELECT HAMMDADI FROM @UretimDTType WHERE SiraID = @ID), 0, (SELECT MIKTARI FROM @UretimDTType WHERE SiraID = @ID))
    			-------------------------------------------
    
    			SET @ID = @ID +1
    		END
    		--------------------------------------------
    		DECLARE @UretimMiktari DECIMAL(18,6) = (SELECT MIKTARI FROM FATURADT WHERE FaturaDT_ID = @FaturaDTID)
    		DECLARE @zaman DATETIME = (SELECT GETDATE())
    		EXEC __UretimGirisCikisYap
    			@UretimEmriID,
    			@UretimMiktari,
    			NULL,
    			NULL,
    			-1,
    			-1,
    			@zaman,
    			@zaman,
    			@KullaniciId,
    			@FaturaDTID
    
    		SELECT @UretimEmriID
    	--------------------------------------------
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__GeraPOSUretimKaydet.md`</small>
