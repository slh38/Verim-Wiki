# __HizliUretim

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Restoran/GeraPOS 'günün ürünü' hızlı üretimi: satılan reçeteli ürün için üretim stok fişi (giriş + hammadde çıkışı) açar, alt reçetelerde kendini özyinelemeli çağırır, maliyeti __MaliyetHesapla ile bulur, SP$BakimStokKartToplamlariTek çalıştırır. __FaturaIslemleri çağırır (bkz. Restoran).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@GelenStokKartId` | int |  |
| 2 | `@GelenFaturaDtId` | int |  |
| 3 | `@GelenMiktar` | decimal(18,6) |  |
| 4 | `@GelenUstFisId` | int |  |
| 5 | `@ReceteTutari` | decimal(18,6) | OUTPUT |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKFISI](../tablolar/STOKFISI.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, ARATOPLAM, Alacak, DONEM, DONEMNO, DOVIZALACAK, DOVIZBORC, Depolar_FID, Fason_FID, FaturaDT_FID, Fatura_FID, GC_Tipi, IRSALIYENO, ISLEMKODU, ISLEMTIPI, KDV, KdvDurumKodu, NETALACAK, NETBORC, ONAY, PARABIRIMI, SAAT, TARIH, TLALACAK, TLBORC, TOPLAM, ToplamMiktar, ToplamReferansMiktar`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `ACIKLAMA, ANABIRIMFIYAT, BIRIMFIYAT, BIRIMI, BIRIMMALIYET, CIKANMIKTAR, DONEM, DVZBIRIMFIYAT, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, Depolar_FID, GC_Tipi, GIRENMIKTAR, IRSALIYETARIHI, IR_SATIR, ISLEMKODU, ISLEMTARIHI, KDV, KDVSIZTOPLAM, KDVTL, KODU, MIKTARI, PARABIRIMI, REFBIRIMI, REFCARP, STOKDOVIZEDERI, STOKDOVIZI, StokFisi_FID, StokKart_FID, TOPLAM, TOPLAMMALIYET, TOTALSTOK, TURU`
- [__SQLLOG](../tablolar/__SQLLOG.md)

## Okuduğu tablolar / view'lar

- [FATURA](../tablolar/FATURA.md) — kolonlar: `Fatura_ID, KdvDurumKodu, SAAT, TARIH`
- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `BIRIMI, DONEM, Depolar_FID, FATURANO, FaturaDT_ID, Fatura_FID, IRSALIYENO, IRSALIYETARIHI, ISLEMTARIHI, KDV, PARABIRIMI, REFBIRIMI, REFCARP, STOKDOVIZI`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `STOKADI, StokKart_ID`
- [__URETIMRCT](../tablolar/__URETIMRCT.md) — kolonlar: `ANAMAMULKODU, Depolar_FID, ISLEMKODU, MIKTAR, StokKart_FID, UretimRct_ID`
- [__URETIMRCTDT](../tablolar/__URETIMRCTDT.md) — kolonlar: `BIRIMFIYAT, BIRIMI, Depolar_FID, HAMSTOKADI, HAMSTOKKODU, KDV, MIKTARI, PARABIRIMI, REFBIRIMI, REFCARP, StokKart_FID, TOPLAMFIYAT, UretimRct_FID`

## Çağırdığı prosedür / fonksiyonlar

[SP$BakimStokKartToplamlariTek](../prosedurler/SP$BakimStokKartToplamlariTek.md), [__HizliUretim](../prosedurler/__HizliUretim.md), [__MaliyetHesapla](../prosedurler/__MaliyetHesapla.md)

## Bu nesneyi kullananlar

[__FaturaIslemleri](../prosedurler/__FaturaIslemleri.md), [__HizliUretim](../prosedurler/__HizliUretim.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:24 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:46 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:44 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:20 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:54 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 56edfdc52c)"

    ````sql
    CREATE PROCEDURE [dbo].[__HizliUretim]
    	@GelenStokKartId INT, -- Uretilecek Stok ID'si
    	@GelenFaturaDtId INT, -- Ilgili Fatura DT Satir ID'si
    	@GelenMiktar DECIMAL(18, 6), -- Uretilecek Miktar
    	@GelenUstFisId INT, -- Varsa Ust Fis ID'si
    	@ReceteTutari DECIMAL(18, 6) OUTPUT
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    	--- TANIMLAMALAR ---
    	------ Degiskenler ------
    	DECLARE
    		@StokID INT = @GelenStokKartId,
    		@FaturaDtId INT = @GelenFaturaDtId,
    		@Miktar DECIMAL(18, 6) = @GelenMiktar,
    		@UstFisId INT = @GelenUstFisId,
    		@GirisFisiId INT,
    		@CikisFisiId INT,
    		@Count INT = 1,
    		@NCount INT = 1
    
    	DECLARE
    		@AnaUrunAdi VARCHAR(100) = (SELECT STOKADI FROM STOKKART WHERE StokKart_ID = @StokID),
    		@FaturaId INT = (SELECT Fatura_FID FROM FATURADT WHERE FaturaDT_ID = @FaturaDtId),
    		@FaturaNo VARCHAR(20) = (SELECT FATURANO FROM FATURADT WHERE FaturaDT_ID = @FaturaDtId),
    		@ReceteId INT = (SELECT UretimRct_ID FROM __URETIMRCT WHERE StokKart_FID = @StokID AND ISLEMKODU = 'Orjinal'),
    		@ReceteMiktari DECIMAL(18, 6) = (SELECT TOP 1 ROUND(MIKTAR, 2) FROM __URETIMRCT WHERE StokKart_FID = @StokID AND ISLEMKODU = 'Orjinal'),
    		@ReceteDepoId INT = (SELECT Depolar_FID FROM __URETIMRCT WHERE StokKart_FID = @StokID AND ISLEMKODU = 'Orjinal'),
    		@ReceteUrunKodu VARCHAR(30) = (SELECT ANAMAMULKODU FROM __URETIMRCT WHERE StokKart_FID = @StokID AND ISLEMKODU = 'Orjinal')
    
    	DECLARE
    		@FaturaKDVDurumu VARCHAR(20) = (SELECT KdvDurumKodu FROM FATURA WHERE Fatura_ID = @FaturaId),
    		@FaturaTarihi DATETIME = (SELECT TARIH FROM FATURA WHERE Fatura_ID = @FaturaId),
    		@FaturaSaati TIME(0) = (SELECT SAAT FROM FATURA WHERE Fatura_ID = @FaturaId)
    
    	DECLARE
    		@KdvDahil BIT = (CASE WHEN @FaturaKDVDurumu = 'Kdv_Dahil' THEN 1 ELSE 0 END)
    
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
    		Kodu VARCHAR(30),
    		KDV DECIMAL(18, 6)
    	)
    
    	------ Uretim Cikis ---------
    	BEGIN
    		--------- Stok Fisi ---------
    		BEGIN
    			------------ Stok Fisi Insert ------------
    			INSERT INTO STOKFISI (Fatura_FID, FaturaDT_FID, IRSALIYENO, ACIKLAMA, TARIH, Donem, PARABIRIMI, ISLEMTIPI, SAAT, Depolar_FID, ISLEMKODU, DONEMNO, KdvDurumKodu, GC_Tipi, ACIKLAMA2, ONAY)
    				SELECT Fatura_FID, FaturaDT_ID, IRSALIYENO, @AnaUrunAdi, ISLEMTARIHI, DONEM, PARABIRIMI, 'Üretim Çıkış', (CONVERT(varchar(10), GETDATE(), 108)), Depolar_FID, 'ST_UretimCikis', FORMAT(GETDATE(), 'yyyy_MM'), @FaturaKDVDurumu, 2, @FaturaNo, '+' FROM FATURADT WHERE FaturaDT_ID = @FaturaDtId
    			SET @CikisFisiId = (SELECT SCOPE_IDENTITY())
    
    			INSERT INTO __SQLLOG SELECT '__HizliUretim', 'Uretim Cikis Fisi Eklendi. Fis ID= ' + CONVERT(varchar(20), @CikisFisiId), GETDATE()
    			------------------------------------------
    		END
    		-----------------------------
    		--------- Stok Fisi DT ---------
    		BEGIN
    			------------ Uretim Recetesi DT Aliniyor ------------
    			BEGIN
    				INSERT INTO @UretimDT SELECT @CikisFisiID, StokKart_FID, Depolar_FID, HAMSTOKADI, MIKTARI, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, BIRIMFIYAT, PARABIRIMI, TOPLAMFIYAT, HAMSTOKKODU, KDV FROM __URETIMRCTDT WHERE UretimRct_FID = (SELECT UretimRct_ID FROM __URETIMRCT WHERE StokKart_FID = @StokID AND ISLEMKODU = 'Orjinal')
    				INSERT INTO __SQLLOG SELECT '__HizliUretim', 'Uretim Recetesi Getirildi. Recete ID= ' + CONVERT(varchar(20), (SELECT TOP 1 @ReceteId FROM @UretimDT)), GETDATE()
    			END
    			-----------------------------------------------------
    			------------ Stok Fisi DT Insert ------------
    			BEGIN
    				--- Tanimlamalar ---
    				DECLARE
    					@FisToplamTutar DECIMAL(18, 6) = 0,
    					@FisToplamCikanMiktar DECIMAL(18, 6) = 0,
    					@FisToplamKDV DECIMAL(18, 6) = 0
    
    				WHILE ((SELECT COUNT(ID) FROM @UretimDT) > 0) -- Recete Detayi kadar dongu
    				BEGIN
    					SELECT TOP 1 @Count = @NCount FROM @UretimDT
    
    					DECLARE
    						@CikanMiktar DECIMAL(18, 6) = (SELECT ROUND(((Miktari / @ReceteMiktari) * @Miktar), 2) FROM @UretimDT WHERE ID = @Count),
    						@ReceteStokId INT = (SELECT StokKart_FID FROM @UretimDT as rctdt WHERE ID = @Count),
    						@Birim VARCHAR(10) = (SELECT Birimi FROM @UretimDT as rctdt WHERE ID = @Count),
    						@RefCarp DECIMAL(18, 6) = (SELECT ROUND(RefCarp, 2) FROM @UretimDT as rctdt WHERE ID = @Count),
    						@RefBirimi VARCHAR(10) = (SELECT RefBirimi FROM @UretimDT as rctdt WHERE ID = @Count),
    						@KDV DECIMAL(18, 6) = (SELECT ROUND(KDV, 2) FROM @UretimDT as rctdt WHERE ID = @Count),
    						@BirimMaliyeti DECIMAL(18, 6)
    
    					DECLARE
    						@ReceteStokAdi VARCHAR(100) = (SELECT STOKADI FROM STOKKART WHERE StokKart_ID = @ReceteStokId)
    
    					--- Maliyet Alınıyor ---
    					EXEC __MaliyetHesapla @ReceteStokId, @Birim, @KdvDahil, @BirimMaliyeti OUTPUT
    					INSERT INTO __SQLLOG SELECT '__HizliUretim', 'Maliyet Hesaplandı. Stok ID= ' + CONVERT(varchar(20), @ReceteStokId) + ' Maliyet=' + CONVERT(VARCHAR(20), @BirimMaliyeti), GETDATE()
    					------------------------
    
    					--- Recete Stogu Uretim ---
    					IF(ISNULL((SELECT UretimRct_ID FROM __URETIMRCT WHERE StokKart_FID = @ReceteStokId AND ISLEMKODU = 'Orjinal'), 0) != 0)
    					BEGIN
    						EXEC __HizliUretim @ReceteStokId, @FaturaDtId, @CikanMiktar, @CikisFisiId, @BirimMaliyeti OUTPUT
    					END
    					ELSE
    					BEGIN
    						SET @BirimMaliyeti = (CASE WHEN @BirimMaliyeti = 0 THEN ROUND(ISNULL(@ReceteTutari, 0), 2) ELSE ROUND(@BirimMaliyeti, 2) END)
    					END
    
    					DECLARE
    						@ToplamMaliyet DECIMAL(18, 6) = (SELECT ROUND((@BirimMaliyeti * @CikanMiktar), 2)),
    						@ToplamKDV DECIMAL(18, 6) = (SELECT ROUND(((@BirimMaliyeti * @CikanMiktar * @KDV) / 100), 2))
    
    					--- Stok Fisi DT Ekleniyor ---
    					INSERT INTO STOKFISIDT (StokFisi_FID, StokKart_FID, Depolar_FID, ISLEMTARIHI, DONEM, TURU, ACIKLAMA, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, BIRIMFIYAT, PARABIRIMI, TOPLAM, KDV, KDVTL, DVZBIRIMFIYAT, STOKDOVIZEDERI, IRSALIYETARIHI, KODU, KDVSIZTOPLAM, IR_SATIR, TOTALSTOK, STOKDOVIZI, ISLEMKODU, ANABIRIMFIYAT, GC_Tipi)
    						SELECT @CikisFisiId, @ReceteStokId, Depolar_FID, @FaturaTarihi, FORMAT(GETDATE(), 'MMMM', 'tr-TR'), 'Stok', @ReceteStokAdi, @CikanMiktar, @CikanMiktar, @RefBirimi, @RefCarp, @Birim, @BirimMaliyeti, ParaBirimi, @ToplamMaliyet, @KDV, @ToplamKDV, @BirimMaliyeti, @BirimMaliyeti, (CONVERT(varchar(10), GETDATE(), 23)), Kodu, (@ToplamMaliyet - @ToplamKDV), (SELECT FORMAT(@Count, '0-#####')), @CikanMiktar, ParaBirimi, 'ST_UretimCikis', @BirimMaliyeti, 2  FROM @UretimDT WHERE ID = @Count
    						INSERT INTO __SQLLOG SELECT '__HizliUretim', 'Uretim Cikis Fisi DT Eklendi. Fis ID= ' + CONVERT(varchar(20), SCOPE_IDENTITY()), GETDATE()
    					------------------------------
    
    					SET @FisToplamTutar = @FisToplamTutar + @ToplamMaliyet
    					SET @FisToplamCikanMiktar = @FisToplamCikanMiktar + @CikanMiktar
    					SET @FisToplamKDV = @FisToplamKDV + @ToplamKDV
    
    					Delete @UretimDT Where ID = @Count
    					SET @NCount = @NCount + 1
    				END
    			END
    			---------------------------------------------
    
    			------------ Stok Fisi Duzeltiliyor ------------
    			UPDATE STOKFISI SET KDV = @FisToplamKDV, TOPLAM = (@FisToplamTutar - @FisToplamKDV), NETBORC = @FisToplamTutar, TLBORC = @FisToplamTutar,DOVIZBORC = @FisToplamTutar, ToplamMiktar = @FisToplamCikanMiktar, ToplamReferansMiktar = @FisToplamCikanMiktar, ARATOPLAM = (@FisToplamTutar - @FisToplamKDV) WHERE StokFisi_ID = @CikisFisiId
    			INSERT INTO __SQLLOG SELECT '__HizliUretim', 'Uretim Cikis Fisi Duzenlendi. Fis ID= ' + CONVERT(varchar(20), @CikisFisiId), GETDATE()
    			------------------------------------------------
    		END
    		--------------------------------
    	END
    
    	--- URETIM GIRIS FISLERI ---
    	------ Uretim Giris ------
    	BEGIN
    		--------- Stok Fisi ---------
    		BEGIN
    
    			INSERT INTO STOKFISI (Fatura_FID, FaturaDT_FID, Fason_FID, IRSALIYENO, TARIH, DONEM, KDV, ACIKLAMA, TOPLAM, NETALACAK, PARABIRIMI, TLALACAK, DOVIZALACAK, ISLEMTIPI, SAAT, Depolar_FID, ISLEMKODU, DONEMNO, KdvDurumKodu, ToplamMiktar, ToplamReferansMiktar, GC_Tipi, ARATOPLAM, Alacak, ACIKLAMA2, ONAY)
    				SELECT @FaturaId, @FaturaDtId, @ReceteId, IRSALIYENO, @FaturaTarihi, FORMAT(GETDATE(), 'MMMM', 'tr-TR'), @ToplamKDV, @AnaUrunAdi, (@FisToplamTutar - @FisToplamKDV), @FisToplamTutar, PARABIRIMI, @FisToplamTutar, @FisToplamTutar, 'Üretim Giriş', @FaturaSaati, @ReceteDepoId, 'ST_UretimGiris', FORMAT(GETDATE(), 'yyyy_MM'), @FaturaKDVDurumu, @Miktar, @Miktar, 1, (@FisToplamTutar - @FisToplamKDV), @FisToplamTutar, @FaturaNo, '+' FROM FATURADT WHERE FaturaDT_ID = @FaturaDtId
    			SET @GirisFisiId = (SELECT SCOPE_IDENTITY())
    			INSERT INTO __SQLLOG SELECT '__HizliUretim', 'Uretim Giris Fisi Eklendi. Fis ID= ' + CONVERT(varchar(20), @GirisFisiId), GETDATE()
    		END
    		-----------------------------
    		--------- Stok Fisi DT ---------
    		BEGIN
    
    			INSERT INTO STOKFISIDT (StokFisi_FID, StokKart_FID, Depolar_FID, ISLEMTARIHI, DONEM, TURU, ACIKLAMA, GIRENMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, BIRIMFIYAT, PARABIRIMI, TOPLAM, KDV, KDVTL, DVZBIRIMFIYAT, STOKDOVIZEDERI, BIRIMMALIYET, TOPLAMMALIYET, IRSALIYETARIHI, KODU, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, KDVSIZTOPLAM, IR_SATIR, STOKDOVIZI, ISLEMKODU, ANABIRIMFIYAT, GC_Tipi)
    				SELECT @GirisFisiId, @StokID, @ReceteDepoId, ISLEMTARIHI, DONEM, 'Stok', @AnaUrunAdi, @Miktar, @Miktar, REFBIRIMI, REFCARP, BIRIMI, @FisToplamTutar, PARABIRIMI, @FisToplamTutar, KDV, @FisToplamKDV, @FisToplamTutar, @FisToplamTutar, @FisToplamTutar, @FisToplamTutar, IRSALIYETARIHI, @ReceteUrunKodu, @FisToplamTutar, @FisToplamTutar, (@FisToplamTutar - @FisToplamKDV), '0-00001', STOKDOVIZI, 'ST_UretimGiris', @FisToplamTutar, 1  FROM FATURADT WHERE FaturaDT_ID = @FaturaDtId
    			INSERT INTO __SQLLOG SELECT '__HizliUretim', 'Uretim Cikis Fisi DT Eklendi. Fis ID= ' + CONVERT(varchar(20), SCOPE_IDENTITY()), GETDATE()
    		END
    		--------------------------------
    	END
    
    	SET @ReceteTutari  = @FisToplamTutar
    
    	--- Stok Bakimlari ---
    	BEGIN
    		DECLARE @_ID INT
    			DECLARE StokDuzelt CURSOR FOR
    				SELECT StokKart_FID FROM __URETIMRCTDT as rctdt WHERE UretimRct_FID = @ReceteId
    		OPEN StokDuzelt
    			FETCH NEXT FROM StokDuzelt INTO @_ID
    
    			WHILE @@FETCH_STATUS = 0
    			BEGIN
    				EXEC	[dbo].[SP$BakimStokKartToplamlariTek] @stokKart_ID = @_ID
    				FETCH NEXT FROM StokDuzelt INTO @_ID
    			END
    		CLOSE StokDuzelt
    		DEALLOCATE StokDuzelt
    	END
    	----------------------
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__HizliUretim.md`</small>
