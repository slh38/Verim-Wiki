# __AlisIrsaliyesiGirisCikislariniYap

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Diğer / Sınıflandırılmamış](../moduller/diger.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Alış irsaliyesinde takım ürün satırları için bileşenlerin üretim çıkışı/girişi stok fişlerini (ST_UretimCikis/Giris) oluşturur (takım → parçalar).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@irsaliye_FID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `Depozito`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `ACIKLAMA, ANABIRIMFIYAT, BIRIMFIYAT, BIRIMI, BIRIMMALIYET, CIKANMIKTAR, DONEM, DVZBIRIMFIYAT, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, Depolar_FID, FaturaDT_FID, GC_Tipi, GIRENMIKTAR, IRSALIYETARIHI, IR_SATIR, ISLEMKODU, ISLEMTARIHI, ISLEMTIPI, IS_IRSALIYEDEN, KDVSIZTOPLAM, KDVTL, KODU, LOKASYON, MIKTARI, PARABIRIMI, REFBIRIMI, REFCARP, STOKDOVIZEDERI, STOKDOVIZI, StokFisi_FID, StokKart_FID, TOPLAM, TOPLAMMALIYET, TURU`

## Okuduğu tablolar / view'lar

- [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) — kolonlar: `BIRIM, BirimTanimDT_ID, BirimTanim_FID, CARPAN, StokKart_FID`
- [STOKFISI](../tablolar/STOKFISI.md) — kolonlar: `Depolar_FID, ISLEMKODU, Irsaliye_FID, StokFisi_ID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `BirimTanim_FID, KDV, StokKart_ID, VarsayilanBirim_FID`
- [__FATURATAKIMDT](../tablolar/__FATURATAKIMDT.md) — kolonlar: `Birimi, FaturaDT_FID, LOKASYON, StokAdi, StokKart_FID, StokKodu, ToplamMiktar`

## Çağırdığı prosedür / fonksiyonlar

[SP$BakimStokKartToplamlariTek](../prosedurler/SP$BakimStokKartToplamlariTek.md), [__CikisStokFisiKaydet](../prosedurler/__CikisStokFisiKaydet.md), [__GirisStokFisiKaydet](../prosedurler/__GirisStokFisiKaydet.md), [__maliyetAl](../prosedurler/__maliyetAl.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:03 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:23 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:45 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:10 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:03 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:41 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:18 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:45 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:42 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 90d940e82d)"

    ````sql
    CREATE PROCEDURE [dbo].[__AlisIrsaliyesiGirisCikislariniYap]
    	@irsaliye_FID int
    AS
    BEGIN
    	SET NOCOUNT ON;
    	set language turkish--tarih formatlarında problem çıkarmaması için prosedür dilini türkçeye ayarlıyoruz
    
    	if exists (select * from FATURADT with(nolock) where FATURADT.Irsaliye_FID = @irsaliye_FID and FATURADT.TakimUrun = 1 and FATURADT.Depozito is null and FATURADT.Kalite = 1)
    	BEGIN
    		IF not exists(select * from STOKFISI with(nolock) where STOKFISI.Irsaliye_FID = @irsaliye_FID and ISLEMKODU='ST_UretimCikis')
    		BEGIN --Cikiş Fişi Insert İşlemi
    		DECLARE	@stokFisi_id2 int
    			EXEC	[dbo].[__CikisStokFisiKaydet]
    				@fatura_FID = null,
    				@irsaliye_FID = @irsaliye_FID,
    				@islemKodu = N'ST_UretimCikis',
    				@stokFisi_id2 = @stokFisi_id2 OUTPUT
    		END
    		ELSE
    		BEGIN
    			select @stokFisi_id2=STOKFISI.StokFisi_ID from STOKFISI with(nolock) where STOKFISI.Irsaliye_FID = @irsaliye_FID and ISLEMKODU='ST_UretimCikis'
    		END
    		BEGIN --FaturaDTleri Aldığımız Cursor <crs_FaturaDTler>
    			DECLARE @FaturaDT_ID int, @StokKart_FID int, @TakimStokKart_FID int, @StokAdi varchar(200), @StokKodu varchar(100), @TakimToplamMiktar decimal, @TakimBirim varchar(50), @LOKASYON varchar(20)
    			DECLARE crs_FaturaDTler CURSOR FOR
    			SELECT FATURADT.FaturaDT_ID, FATURADT.StokKart_FID FROM FATURADT with(nolock) where FATURADT.Irsaliye_FID = @irsaliye_FID and FATURADT.TakimUrun = 1 and Depozito is null--Verilen @fatura_ID ye göre ve sadece takim urun olan FATURADTleri cursor a atıyoruz.
    			OPEN crs_FaturaDTler
    			FETCH NEXT FROM crs_FaturaDTler INTO @FaturaDT_ID, @StokKart_FID
    			WHILE @@FETCH_STATUS = 0
    				BEGIN --FaturaDTleriTekTek İşlediğimiz Alan
    				delete STOKFISIDT with (readpast) where STOKFISIDT.FaturaDT_FID=@FaturaDT_ID
    
    					IF not exists(select * from STOKFISI with(nolock) where STOKFISI.Irsaliye_FID = @irsaliye_FID and ISLEMKODU='ST_UretimGiris')
    					BEGIN -- Her FaturaDT için Giriş Fişi Insert İşlemi
    					DECLARE	@stokFisi_id int
    						EXEC	[dbo].[__GirisStokFisiKaydet]
    							@siparis_FID = null, @siparisDT_FID = null,
    							@fatura_FID = null,
    							@irsaliye_FID = @irsaliye_FID,
    							@islemKodu = N'ST_UretimGiris',
    							@stokFisi_id = @stokFisi_id OUTPUT
    					END
    					ELSE
    					BEGIN
    						select @stokFisi_id=STOKFISI.StokFisi_ID from STOKFISI with(nolock) where STOKFISI.Irsaliye_FID = @irsaliye_FID and ISLEMKODU='ST_UretimGiris'
    					END
    					BEGIN --FaturaTakımDTleri Aldığımız Cursor <crs_FaturaTakimDTler>
    						DECLARE crs_FaturaTakimDTler CURSOR FOR
    						SELECT __FATURATAKIMDT.StokKart_FID, __FATURATAKIMDT.StokAdi, __FATURATAKIMDT.StokKodu, __FATURATAKIMDT.ToplamMiktar, __FATURATAKIMDT.Birimi, __FATURATAKIMDT.LOKASYON from __FATURATAKIMDT with(nolock) where __FATURATAKIMDT.FaturaDT_FID = @FaturaDT_ID
    						OPEN crs_FaturaTakimDTler
    						FETCH NEXT FROM crs_FaturaTakimDTler INTO @TakimStokKart_FID, @StokAdi, @StokKodu, @TakimToplamMiktar, @TakimBirim, @LOKASYON
    						WHILE @@FETCH_STATUS = 0
    						BEGIN
    								BEGIN--takimCarpanAlma
    
    									declare @takimSiraCarpan decimal(18,6)
    									set @takimSiraCarpan=1
    
    									if exists(select * from BIRIMTANIMDT with(nolock) where StokKart_FID = @TakimStokKart_FID and BIRIM = @takimBirim)
    									BEGIN
    										select @takimSiraCarpan = ISNULL(CARPAN, 1) from BIRIMTANIMDT with(nolock) where StokKart_FID = @TakimStokKart_FID and BIRIM = @TakimBirim
    									END
    									ELSE
    									BEGIN
    										declare @birimTanim int
    										declare @VarsayilanBirim_FID int
    										declare	@StokBirimCarpan decimal(18,6)
    										select @birimTanim = BirimTanim_FID, @VarsayilanBirim_FID = ISNULL(VarsayilanBirim_FID, -1) from STOKKART as s with(nolock) where s.StokKart_ID = @StokKart_FID
    
    										if(@VarsayilanBirim_FID = -1)
    										begin
    											  select TOP 1 @takimSiraCarpan = ISNULL(CARPAN, 1) from BIRIMTANIMDT with(nolock) where BirimTanim_FID = @birimTanim
    										end
    										else
    										begin
    											  select @takimSiraCarpan = ISNULL(CARPAN, 1) from BIRIMTANIMDT with(nolock) where BirimTanimDT_ID = @VarsayilanBirim_FID
    										end
    									END
    
    								END
    
    								BEGIN --FaturaTakimDTleriTekTek İşlediğimiz Alan
    								insert into STOKFISIDT
    									(StokFisi_FID
    									,StokKart_FID
    									,Depolar_FID
    									,ISLEMTARIHI
    									,DONEM
    									,TURU
    									,ACIKLAMA
    									,GIRENMIKTAR
    									,MIKTARI
    									,REFBIRIMI
    									,REFCARP
    									,BIRIMI
    									,PARABIRIMI
    									,BIRIMFIYAT
    									,KDVTL
    									,TOPLAM
    									,DVZBIRIMFIYAT
    									,STOKDOVIZEDERI
    									,ANABIRIMFIYAT
    									,BIRIMMALIYET
    									,TOPLAMMALIYET
    									,DVZBIRIMMALIYETI
    									,DVZTOPLAMMALIYET
    									,KDVSIZTOPLAM
    									,IRSALIYETARIHI
    									,KODU
    									,IR_SATIR
    									,STOKDOVIZI
    									,IS_IRSALIYEDEN
    									,ISLEMKODU
    									,GC_Tipi
    									,FaturaDT_FID
    									,LOKASYON
    									,ISLEMTIPI)
    									values
    									(@stokFisi_id
    									,@TakimStokKart_FID
    									,(select sF.Depolar_FID from STOKFISI as sF with(nolock) where sF.StokFisi_ID = @stokFisi_id)
    									,CONVERT(date, getdate())
    									,(select DATENAME(MONTH, GETDATE()))
    									,'Stok'
    									,@StokAdi
    									,@TakimToplamMiktar*@takimSiraCarpan
    									,@TakimToplamMiktar
    									,@TakimBirim
    									,@takimSiraCarpan
    									,@TakimBirim
    									,'TL'
    									,1--birimfiyat
    									,1 * 1 * @TakimToplamMiktar * @takimSiraCarpan--kdvtl
    									,1 * @TakimToplamMiktar * @takimSiraCarpan--toplam
    									,1--birimfiyat
    									,1 * @TakimToplamMiktar * @takimSiraCarpan--toplam
    									,1--birimfiyat
    									,1--birimfiyat
    									,1 * @TakimToplamMiktar * @takimSiraCarpan--toplam
    									,1--birimfiyat
    									,1 * @TakimToplamMiktar * @takimSiraCarpan--toplam
    									,1 * @TakimToplamMiktar * @takimSiraCarpan--toplam
    									,CONVERT(date, getdate())
    									,@StokKodu
    									,'0-00001'
    									,'TL'
    									,1
    									,'ST_UretimGiris'
    									,1
    									,@FaturaDT_ID
    									,@LOKASYON
    									,'Üretim Giriş')
    								END
    
    								EXECUTE [dbo].[SP$BakimStokKartToplamlariTek] @TakimStokKart_FID
    						FETCH NEXT FROM crs_FaturaTakimDTler INTO @TakimStokKart_FID, @StokAdi, @StokKodu, @TakimToplamMiktar, @TakimBirim, @LOKASYON
    						END
    
    						CLOSE crs_FaturaTakimDTler
    						DEALLOCATE crs_FaturaTakimDTler
    					END
    
    					update FATURADT with (readpast) set Depozito = 1 where FATURADT.FaturaDT_ID = @FaturaDT_ID
    
    					declare @refCarp decimal(18,6)
    					select @refCarp = ISNULL(CARPAN,1) from BIRIMTANIMDT with(nolock) where BirimTanimDT_ID = (select VarsayilanBirim_FID from STOKKART with(nolock) where StokKart_ID =@stokKart_FID )
    
    					declare @kdvOran decimal(18, 6)
    					select @kdvOran = (ISNULL(KDV,0) /100) from STOKKART with(nolock) where StokKart_ID = @stokKart_FID
    
    						DECLARE	@birimFiyat varchar(50)
    						EXEC	[dbo].[__maliyetAl]
    							@stokKart_ID = @stokKart_FID,
    							@kdvDurum = N'Kdv_Haric',
    							@birimFiyat = @birimFiyat OUTPUT
    
    
    					insert into STOKFISIDT
    							(StokFisi_FID
    					        ,StokKart_FID
    					        ,Depolar_FID
    					        ,ISLEMTARIHI
    					        ,DONEM
    					        ,TURU
    					        ,ACIKLAMA
    					        ,CIKANMIKTAR
    					        ,MIKTARI
    					        ,REFBIRIMI
    					        ,REFCARP
    					        ,BIRIMI
    					        ,PARABIRIMI
    					        ,BIRIMFIYAT
    					        ,KDVTL
    					        ,TOPLAM
    							,DVZBIRIMFIYAT
    							,STOKDOVIZEDERI
    							,ANABIRIMFIYAT
    							,BIRIMMALIYET
    							,TOPLAMMALIYET
    							,DVZBIRIMMALIYETI
    							,DVZTOPLAMMALIYET
    							,KDVSIZTOPLAM
    							,IRSALIYETARIHI
    							,KODU
    							,IR_SATIR
    							,STOKDOVIZI
    							,IS_IRSALIYEDEN
    							,ISLEMKODU
    							,GC_Tipi
    							,LOKASYON
    							,FaturaDT_FID
    							,ISLEMTIPI)
    							values
    							(@stokFisi_id2
    							,@stokKart_FID
    							,(select sF.Depolar_FID from STOKFISI as sF with(nolock) where sF.StokFisi_ID = @stokFisi_id2)
    							,CONVERT(date, getdate())
    							,(select DATENAME(MONTH, GETDATE()))
    							,'Stok'
    							,(select ACIKLAMA from FATURADT as sDt with(nolock) where sDt.FaturaDT_ID = @FaturaDT_ID)
    							,(select GIRENMIKTAR from FATURADT as sDt with(nolock) where sDt.FaturaDT_ID = @FaturaDT_ID)
    							,(select MIKTARI from FATURADT as sDt with(nolock) where sDt.FaturaDT_ID = @FaturaDT_ID)
    							,(select BIRIMI from FATURADT as sDt with(nolock) where sDt.FaturaDT_ID = @FaturaDT_ID)
    							,@refCarp
    							,(select BIRIMI from FATURADT as sDt with(nolock) where sDt.FaturaDT_ID = @FaturaDT_ID)
    							,'TL'
    							,@birimFiyat--birimfiyat
    							,(select KDVTL from FATURADT as sDt with(nolock) where sDt.FaturaDT_ID = @FaturaDT_ID)--kdvtl
    							,(select TOPLAM from FATURADT as sDt with(nolock) where sDt.FaturaDT_ID = @FaturaDT_ID)--toplam
    							,@birimFiyat--birimfiyat
    							,(select TOPLAM from FATURADT as sDt with(nolock) where sDt.FaturaDT_ID = @FaturaDT_ID)--toplam
    							,@birimFiyat--birimfiyat
    							,@birimFiyat--birimfiyat
    							,(select TOPLAM from FATURADT as sDt with(nolock) where sDt.FaturaDT_ID = @FaturaDT_ID)--toplam
    							,@birimFiyat--birimfiyat
    							,(select TOPLAM from FATURADT as sDt with(nolock) where sDt.FaturaDT_ID = @FaturaDT_ID)--toplam
    							,(select TOPLAM from FATURADT as sDt with(nolock) where sDt.FaturaDT_ID = @FaturaDT_ID)--toplam
    							,CONVERT(date, getdate())
    							,(select KODU from FATURADT as sDt with(nolock) where sDt.FaturaDT_ID = @FaturaDT_ID)
    							,'0-00001'
    							,'TL'
    							,1
    							,'ST_UretimCikis'
    							,1
    							,(select LOKASYON from FATURADT as sDt with(nolock) where sDt.FaturaDT_ID = @FaturaDT_ID)--toplam
    							,@FaturaDT_ID
    							,'Üretim Çıkış')
    
    						EXECUTE [dbo].[SP$BakimStokKartToplamlariTek] @StokKart_FID
    
    					FETCH NEXT FROM crs_FaturaDTler INTO @FaturaDT_ID, @StokKart_FID
    				END
    			CLOSE crs_FaturaDTler
    			DEALLOCATE crs_FaturaDTler
    		END
    	END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__AlisIrsaliyesiGirisCikislariniYap.md`</small>
