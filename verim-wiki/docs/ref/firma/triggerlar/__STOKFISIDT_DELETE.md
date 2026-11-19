# __STOKFISIDT_DELETE

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Fişi (sayım, fire, üretim, transfer, devir fişleri)](../moduller/stokfisi.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Silinen üretim giriş satırının etkisini __URETIM, __URETIMASAMA, __SIPARISURETIM ve __REZERVSTOK'tan geri alır (__SECENEKLER.SevkiyatTuru'na göre).

## Trigger bilgisi

- **Tablo:** [STOKFISIDT](../tablolar/STOKFISIDT.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `URETIMMIKTARI`
- [__REZERVSTOK](../tablolar/__REZERVSTOK.md) — kolonlar: `DepoSevkMiktari, StokSevkMiktari, UretimSevkMiktari`
- [__SIPARISREZERVLOKASYON](../tablolar/__SIPARISREZERVLOKASYON.md) — kolonlar: `LOKASYON, Miktar, SiparisDT_FID, SiparisTakimDT_FID`
- [__SIPARISURETIM](../tablolar/__SIPARISURETIM.md) — kolonlar: `Karsilanan`
- [__URETIM](../tablolar/__URETIM.md) — kolonlar: `GERCEKLESENURT`
- [__URETIMASAMA](../tablolar/__URETIMASAMA.md) — kolonlar: `MIKTAR`

## Okuduğu tablolar / view'lar

- [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) — kolonlar: `Miktar, Satir, SiparisDT_FID, SiparisTakimDT_ID, StokAdi, ToplamMiktar`
- [__SECENEKLER](../tablolar/__SECENEKLER.md) — kolonlar: `SevkiyatTuru`
- [__SiparisDTRct](../tablolar/__SiparisDTRct.md) — kolonlar: `AnaRct, Rct_ID, SiparisDT_ID`
- [__SiparisDTTakimRct](../tablolar/__SiparisDTTakimRct.md) — kolonlar: `AnaRct, Rct_ID, SiparisDT_ID`

## Çağırdığı prosedür / fonksiyonlar

[SP$BakimStokKartToplamlariTek](../prosedurler/SP$BakimStokKartToplamlariTek.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:06 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:13 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | A | 2026-11-17 12:04:38 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:24 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:58 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 0a44dd20ad)"

    ````sql
    
    CREATE TRIGGER [dbo].[__STOKFISIDT_DELETE]
       ON  [dbo].[STOKFISIDT]
       AFTER DELETE
    AS
    BEGIN
    	SET NOCOUNT ON;
    	declare @StokFisi_ID int, @FisTuru varchar(20), @Miktar decimal(18,6), @StokKart_FID int, @SiparisDT_FID int, @SiparisTakimDT_FID int
    	declare @Uretim_ID int, @OZELKOD varchar(50), @UretimRct_FID int, @AnaRct bit
    	declare @SiparisDT_ID int, @Satir varchar(50), @SiparisTakimDT_ID int
    	declare @UretimSevkMiktari decimal(18,6), @StokSevkMiktari decimal(18,6)
    	declare @irsaliye_FID int
    
    	declare @sevkiyatTuru varchar(50) = (Select top 1 __SECENEKLER.SevkiyatTuru from __SECENEKLER)
    
    	set @irsaliye_FID=-1
    
    	select @irsaliye_FID = ISNULL(Irsaliye_FID, -1), @FisTuru = ISLEMKODU, @StokFisi_ID = StokFisi_FID, @StokKart_FID = StokKart_FID, @Miktar=MIKTARI, @SiparisDT_FID=SiparisDT_FID, @SiparisTakimDT_FID =SiparisTakimDT_FID from deleted with(nolock)
    
    IF( @irsaliye_FID=-1 )
    BEGIN
    if(@FisTuru='ST_UretimGiris')
    	BEGIN
    		DECLARE	@return_value int
    		EXEC	@return_value = [dbo].[SP$BakimStokKartToplamlariTek] @stokKart_ID = @StokKart_FID
    
    		select @OZELKOD=OZELKOD, @Uretim_ID=Uretim_ID, @UretimRct_FID = UretimRct_FID from __URETIM with(nolock) where GirisStokFisi_FID = @StokFisi_ID
    		update __URETIM with (readpast) set GERCEKLESENURT = GERCEKLESENURT - @Miktar where Uretim_ID = @Uretim_ID
    
    		declare @anaMiktar decimal(18,6)
    		set @anaMiktar=@Miktar
    
    
    		IF( @sevkiyatTuru!='Tartılı Sevkiyat' )
    		BEGIN
    		while(@anaMiktar>0)
    			BEGIN
    				declare @silinecekMiktar decimal(18, 6), @silinecekId int
    
    				select TOP 1 @silinecekMiktar = MIKTAR, @silinecekId = UretimAsama_ID from __URETIMASAMA with(nolock) where Uretim_FID = @Uretim_ID and ISLEMTIPI = 'GCFIS' order by UretimAsama_ID desc
    
    				if(@anaMiktar>=@silinecekMiktar)
    				BEGIN
    					delete __URETIMASAMA with (readpast) where UretimAsama_ID=@silinecekId
    					set @anaMiktar=@anaMiktar-@silinecekMiktar
    				END
    				ELSE
    				BEGIN
    					update __URETIMASAMA with (readpast) set MIKTAR=@silinecekMiktar-@anaMiktar where  UretimAsama_ID=@silinecekId
    					set @anaMiktar=0
    				END
    			END
    		END
    
    		if(@OZELKOD is not null)
    		BEGIN
    			IF(@OZELKOD like 'E%')
    			BEGIN
    				while(@Miktar>0)
    				BEGIN
    				declare @MiktarSiparis decimal(18,6), @id int
    				set @MiktarSiparis=0
    				Select Top 1 @id=Id,
    				@SiparisDT_ID=SiparisDT_FID,
    				@SiparisTakimDT_ID = ISNULL(SiparisTakimDT_FID, -1),
    				@MiktarSiparis = ISNULL(Karsilanan,0)  from __SIPARISURETIM with(nolock) where Uretim_FID=@Uretim_ID and Karsilanan is not null  and Karsilanan<>0 order by Sira desc
    
    				if(@MiktarSiparis<>0)
    				BEGIN
    					if(@Miktar>@MiktarSiparis)
    					BEGIN
    					set @Miktar=@Miktar-@MiktarSiparis
    					END
    					else
    					BEGIN
    					set @MiktarSiparis=@Miktar
    					set @Miktar=0
    					END
    
    					update __SIPARISURETIM with (readpast) set Karsilanan= ISNULL(Karsilanan, 0) - @MiktarSiparis where Id=@id
    
    					if(@SiparisTakimDT_ID=-1)
    					BEGIN
    							update __REZERVSTOK with (readpast) set StokSevkMiktari=ISNULL(StokSevkMiktari, 0) - @MiktarSiparis,
    												UretimSevkMiktari=ISNULL(UretimSevkMiktari,0) + @MiktarSiparis
    												where SiparisDT_FID=@SiparisDT_ID
    
    							update SIPARISDT with (readpast) set URETIMMIKTARI=(select StokSevkMiktari from __REZERVSTOK with(nolock) where SiparisDT_FID=@SiparisDT_ID) where SiparisDT_ID=@SiparisDT_ID
    
    							if exists(select  * from __SIPARISREZERVLOKASYON where SiparisDT_FID = @SiparisDT_ID and LOKASYON = @UretimRct_FID)
    									BEGIN
    										update __SIPARISREZERVLOKASYON set Miktar = Miktar - @MiktarSiparis  where SiparisDT_FID = @SiparisDT_ID and LOKASYON = @UretimRct_FID
    									END
    									ELSE
    									BEGIN
    										insert into __SIPARISREZERVLOKASYON(SiparisDT_FID, LOKASYON, Miktar)values(@SiparisDT_ID, @UretimRct_FID, @MiktarSiparis)
    									END
    					END
    					ELSE
    					BEGIN
    							update __REZERVSTOK with (readpast) set StokSevkMiktari=ISNULL(StokSevkMiktari, 0) - @MiktarSiparis,
    													UretimSevkMiktari=ISNULL(UretimSevkMiktari,0) + @MiktarSiparis
    													where SiparisTakimDT_FID=@SiparisTakimDT_ID
    
    										if exists(select  * from __SIPARISREZERVLOKASYON where SiparisTakimDT_FID = @SiparisTakimDT_ID and LOKASYON = @UretimRct_FID)
    							BEGIN
    								update __SIPARISREZERVLOKASYON set Miktar = Miktar - @MiktarSiparis  where SiparisTakimDT_FID = @SiparisTakimDT_ID and LOKASYON = @UretimRct_FID
    							END
    							ELSE
    							BEGIN
    								insert into __SIPARISREZERVLOKASYON(SiparisDT_FID, SiparisTakimDT_FID, LOKASYON, Miktar)values(@SiparisDT_ID, @SiparisTakimDT_ID, @UretimRct_FID, @MiktarSiparis)
    							END
    
    							DECLARE @miktarlar2 TABLE
    							(BirimAdet decimal(18,6),
    							 Uretilen decimal(18,6),
    							 Adet int)
    
    							DECLARE @VAR_ID2 INT
    							DECLARE @VAR_ADI2 VARCHAR(50)
    							DECLARE CRS_PERSONEL2 CURSOR FOR
    							SELECT SiparisTakimDT_ID, StokAdi FROM SIPARISTAKIMDT with(nolock) where SiparisDT_FID=@SiparisDT_ID
    							OPEN CRS_PERSONEL2
    							FETCH NEXT FROM CRS_PERSONEL2 INTO @VAR_ID2,@VAR_ADI2
    							WHILE @@FETCH_STATUS =0
    								BEGIN
    									if Exists(SELECT A.Miktar, a.ToplamMiktar FROM SIPARISTAKIMDT A with(nolock) WHERE A.SiparisTakimDT_ID = @VAR_ID2)
    										BEGIN
    											declare @Altmiktar2 decimal(18,6), @uretilen2 decimal(18,6)
    											SELECT @uretilen2 = a.Karsilanan FROM __SIPARISURETIM A with(nolock) WHERE A.SiparisTakimDT_FID = @VAR_ID2
    											select @Altmiktar2=Miktar from SIPARISTAKIMDT with(nolock) where SiparisTakimDT_ID = @VAR_ID2
    											insert into @miktarlar2(BirimAdet, Uretilen, Adet) values(@Altmiktar2, @uretilen2, @uretilen2/@Altmiktar2)
    										END
    									FETCH NEXT FROM CRS_PERSONEL2 INTO @VAR_ID2,@VAR_ADI2
    								END
    							CLOSE CRS_PERSONEL2
    							declare @ortalama2 int
    							update SIPARISDT with (readpast) set URETIMMIKTARI = (select TOP 1 Adet from @miktarlar2 order by Adet) where SiparisDT_ID=@SiparisDT_ID
    							DEALLOCATE CRS_PERSONEL2
    					END
    				END
    				ELSE
    				BEGIN
    					set @Miktar=0
    				END
    			END
    			END
    			ELSE IF(@OZELKOD = 'Parcalama')
    			BEGIN
    				select @SiparisDT_ID = SiparisDT_FID from __URETIM with(nolock) where GirisStokFisi_FID = @StokFisi_ID
    
    				select @UretimSevkMiktari=UretimSevkMiktari,
    					@StokSevkMiktari = ISNULL(StokSevkMiktari, 0) from __REZERVSTOK with(nolock) where SiparisDT_FID = @SiparisDT_ID
    
    					update __REZERVSTOK with (readpast) set StokSevkMiktari=@StokSevkMiktari - @Miktar,
    											UretimSevkMiktari=@UretimSevkMiktari + @Miktar
    											where SiparisDT_FID = @SiparisDT_ID
    			END
    			ELSE
    			BEGIN
    			select @SiparisDT_ID=CONVERT(int, SUBSTRING(OZELKOD, 0 , CHARINDEX('.', OZELKOD))) from __URETIM with(nolock) where GirisStokFisi_FID = @StokFisi_ID
    			set @Satir=REPLACE(@OZELKOD, Convert(varchar, @SiparisDT_ID)+'.','')
    			if(@Satir like '0%')
    			BEGIN
    				select @AnaRct = ISNULL(AnaRct,0) from __SiparisDTRct with(nolock) where SiparisDT_ID = @SiparisDT_ID and Rct_ID = @UretimRct_FID
    				if (@AnaRct=1)
    				BEGIN
    					select @UretimSevkMiktari=ISNULL(UretimSevkMiktari, 0),
    					@StokSevkMiktari = ISNULL(StokSevkMiktari, 0) from __REZERVSTOK with(nolock) where SiparisDT_FID = @SiparisDT_ID
    
    					update __REZERVSTOK with (readpast) set StokSevkMiktari=@StokSevkMiktari - @Miktar,
    											UretimSevkMiktari=@UretimSevkMiktari + @Miktar
    											where SiparisDT_FID = @SiparisDT_ID
    
    					if exists(select  * from __SIPARISREZERVLOKASYON where SiparisDT_FID = @SiparisDT_ID and LOKASYON = @UretimRct_FID)
    					BEGIN
    						update __SIPARISREZERVLOKASYON set Miktar = Miktar - @Miktar  where SiparisDT_FID = @SiparisDT_ID and LOKASYON = @UretimRct_FID
    					END
    					ELSE
    					BEGIN
    						insert into __SIPARISREZERVLOKASYON(SiparisDT_FID, LOKASYON, Miktar)values(@SiparisDT_ID, @UretimRct_FID, @Miktar)
    					END
    
    					update SIPARISDT with (readpast) set URETIMMIKTARI=@StokSevkMiktari - @Miktar where SiparisDT_ID=@SiparisDT_ID
    				END
    			END
    			ELSE
    			BEGIN
    				select @AnaRct = ISNULL(AnaRct,0) from __SiparisDTTakimRct with(nolock) where SiparisDT_ID = @SiparisDT_ID and Rct_ID = @UretimRct_FID
    				if (@AnaRct=1)
    				BEGIN
    					select @SiparisTakimDT_ID=SiparisTakimDT_ID from SIPARISTAKIMDT with(nolock) where SiparisDT_FID = @SiparisDT_ID and Satir=@Satir
    					select @UretimSevkMiktari=ISNULL(UretimSevkMiktari, 0),
    					@StokSevkMiktari = ISNULL(StokSevkMiktari, 0) from __REZERVSTOK with(nolock) where SiparisTakimDT_FID = @SiparisTakimDT_ID
    
    					update __REZERVSTOK with (readpast) set StokSevkMiktari=@StokSevkMiktari - @Miktar,
    											UretimSevkMiktari=@UretimSevkMiktari + @Miktar
    											where SiparisTakimDT_FID = @SiparisTakimDT_ID
    
    					if exists(select  * from __SIPARISREZERVLOKASYON where SiparisTakimDT_FID = @SiparisTakimDT_ID and LOKASYON = @UretimRct_FID)
    					BEGIN
    						update __SIPARISREZERVLOKASYON set Miktar = Miktar - @Miktar  where SiparisTakimDT_FID = @SiparisTakimDT_ID and LOKASYON = @UretimRct_FID
    					END
    					ELSE
    					BEGIN
    						insert into __SIPARISREZERVLOKASYON(SiparisDT_FID, SiparisTakimDT_FID, LOKASYON, Miktar)values(@SiparisDT_ID, @SiparisTakimDT_ID, @UretimRct_FID, @Miktar)
    					END
    
    					DECLARE @miktarlar TABLE
    					(BirimAdet decimal(18,6),
    					 Uretilen decimal(18,6),
    					 Adet int)
    
    					DECLARE @VAR_ID INT
    					DECLARE @VAR_ADI VARCHAR(50)
    					DECLARE CRS_PERSONEL CURSOR FOR
    					SELECT SiparisTakimDT_ID, StokAdi FROM SIPARISTAKIMDT with(nolock) where SiparisDT_FID=@SiparisDT_ID
    					OPEN CRS_PERSONEL
    					FETCH NEXT FROM CRS_PERSONEL INTO @VAR_ID,@VAR_ADI
    					WHILE @@FETCH_STATUS =0
    						BEGIN
    							if Exists(SELECT A.Miktar, a.ToplamMiktar FROM SIPARISTAKIMDT A with(nolock) WHERE A.SiparisTakimDT_ID = @VAR_ID)
    								BEGIN
    									declare @Altmiktar decimal(18,6), @uretilen decimal(18,6)
    									SELECT @uretilen = a.Karsilanan FROM __SIPARISURETIM A with(nolock) WHERE A.SiparisTakimDT_FID = @VAR_ID
    									select @Altmiktar=Miktar from SIPARISTAKIMDT with(nolock) where SiparisTakimDT_ID = @VAR_ID
    									insert into @miktarlar(BirimAdet, Uretilen, Adet) values(@Altmiktar, @uretilen, @uretilen/@Altmiktar)
    								END
    							FETCH NEXT FROM CRS_PERSONEL INTO @VAR_ID,@VAR_ADI
    						END
    					CLOSE CRS_PERSONEL
    					declare @ortalama int
    					update SIPARISDT with (readpast) set URETIMMIKTARI = (select TOP 1 Adet from @miktarlar order by Adet) where SiparisDT_ID=@SiparisDT_ID
    					DEALLOCATE CRS_PERSONEL
    				END
    			END
    		END
    		END
    		ELSE
    		BEGIN
    			while(@Miktar>0)
    			BEGIN
    				declare @MiktarSiparis2 decimal(18,6), @id2 int
    				set @MiktarSiparis2=0
    				Select Top 1 @id2=Id,
    				@SiparisDT_ID=SiparisDT_FID,
    				@SiparisTakimDT_ID = ISNULL(SiparisTakimDT_FID, -1),
    				@MiktarSiparis2 = Karsilanan  from __SIPARISURETIM with(nolock) where Uretim_FID=@Uretim_ID and Karsilanan is not null and Karsilanan<>0 order by Sira desc
    
    				if(@MiktarSiparis2<>0)
    				BEGIN
    					if(@Miktar>@MiktarSiparis2)
    					BEGIN
    					set @Miktar=@Miktar-@MiktarSiparis2
    					END
    					else
    					BEGIN
    					set @MiktarSiparis2=@Miktar
    					set @Miktar=0
    					END
    
    					update __SIPARISURETIM with (readpast) set Karsilanan= ISNULL(Karsilanan, 0) - @MiktarSiparis2 where Id=@id2
    
    					if(@SiparisTakimDT_ID=-1)
    					BEGIN
    						select @AnaRct = ISNULL(AnaRct,0) from __SiparisDTTakimRct with(nolock) where SiparisDT_ID = @SiparisDT_ID and Rct_ID = @UretimRct_FID
    						if (@AnaRct=1)
    						BEGIN
    							update __REZERVSTOK with (readpast) set StokSevkMiktari=ISNULL(StokSevkMiktari, 0) - @MiktarSiparis2,
    													UretimSevkMiktari=ISNULL(UretimSevkMiktari,0) + @MiktarSiparis2
    													where SiparisDT_FID=@SiparisDT_ID
    
    							if exists(select  * from __SIPARISREZERVLOKASYON where SiparisDT_FID = @SiparisDT_ID and LOKASYON = @UretimRct_FID)
    									BEGIN
    										update __SIPARISREZERVLOKASYON set Miktar = Miktar - @MiktarSiparis2  where SiparisDT_FID = @SiparisDT_ID and LOKASYON = @UretimRct_FID
    									END
    									ELSE
    									BEGIN
    										insert into __SIPARISREZERVLOKASYON(SiparisDT_FID, LOKASYON, Miktar)values(@SiparisDT_ID, @UretimRct_FID, @MiktarSiparis2)
    									END
    
    							update SIPARISDT with (readpast) set URETIMMIKTARI=(select StokSevkMiktari from __REZERVSTOK with(nolock) where SiparisDT_FID=@SiparisDT_ID) where SiparisDT_ID=@SiparisDT_ID
    						END
    					END
    					ELSE
    					BEGIN
    						select @AnaRct = ISNULL(AnaRct,0) from __SiparisDTTakimRct with(nolock) where SiparisDT_ID = @SiparisDT_ID and Rct_ID = @UretimRct_FID
    						if (@AnaRct=1)
    						BEGIN
    							update __REZERVSTOK with (readpast) set StokSevkMiktari=ISNULL(StokSevkMiktari, 0) - @MiktarSiparis2,
    													UretimSevkMiktari=ISNULL(UretimSevkMiktari,0) + @MiktarSiparis2
    													where SiparisTakimDT_FID=@SiparisTakimDT_ID
    
    							if exists(select  * from __SIPARISREZERVLOKASYON where SiparisTakimDT_FID = @SiparisTakimDT_ID and LOKASYON = @UretimRct_FID)
    							BEGIN
    								update __SIPARISREZERVLOKASYON set Miktar = Miktar - @MiktarSiparis2  where SiparisTakimDT_FID = @SiparisTakimDT_ID and LOKASYON = @UretimRct_FID
    							END
    							ELSE
    							BEGIN
    								insert into __SIPARISREZERVLOKASYON(SiparisDT_FID, SiparisTakimDT_FID, LOKASYON, Miktar)values(@SiparisDT_ID, @SiparisTakimDT_ID, @UretimRct_FID, @MiktarSiparis2)
    							END
    
    							DECLARE @miktarlar22 TABLE
    							(BirimAdet decimal(18,6),
    							 Uretilen decimal(18,6),
    							 Adet int)
    
    							DECLARE @VAR_ID22 INT
    							DECLARE @VAR_ADI22 VARCHAR(50)
    							DECLARE CRS_PERSONEL22 CURSOR FOR
    							SELECT SiparisTakimDT_ID, StokAdi FROM SIPARISTAKIMDT with(nolock) where SiparisDT_FID=@SiparisDT_ID
    							OPEN CRS_PERSONEL22
    							FETCH NEXT FROM CRS_PERSONEL22 INTO @VAR_ID22,@VAR_ADI22
    							WHILE @@FETCH_STATUS =0
    								BEGIN
    									if Exists(SELECT A.Miktar, a.ToplamMiktar FROM SIPARISTAKIMDT A with(nolock) WHERE A.SiparisTakimDT_ID = @VAR_ID22)
    										BEGIN
    											declare @Altmiktar22 decimal(18,6), @uretilen22 decimal(18,6)
    											SELECT @uretilen22 = a.Karsilanan FROM __SIPARISURETIM A with(nolock) WHERE A.SiparisTakimDT_FID = @VAR_ID22
    											select @Altmiktar22=Miktar from SIPARISTAKIMDT with(nolock) where SiparisTakimDT_ID = @VAR_ID22
    											insert into @miktarlar2(BirimAdet, Uretilen, Adet) values(@Altmiktar22, @uretilen22, @uretilen22/@Altmiktar22)
    										END
    									FETCH NEXT FROM CRS_PERSONEL22 INTO @VAR_ID22,@VAR_ADI22
    								END
    							CLOSE CRS_PERSONEL22
    							declare @ortalama22 int
    							update SIPARISDT with (readpast) set URETIMMIKTARI = (select TOP 1 Adet from @miktarlar22 order by Adet) where SiparisDT_ID=@SiparisDT_ID
    							DEALLOCATE CRS_PERSONEL22
    						END
    					END
    				END
    				ELSE
    				BEGIN
    					set @Miktar=0
    				END
    			END
    		END
    	END
    	ELSE IF(@FisTuru='ST_SairGiris')
    	BEGIN
    	IF( @SiparisTakimDT_FID=-1 )
    BEGIN
    
    update __REZERVSTOK set StokSevkMiktari=StokSevkMiktari-@Miktar, DepoSevkMiktari=DepoSevkMiktari+@Miktar where SiparisDT_FID=@SiparisDT_FID
    
    END
    ELSE
    BEGIN
    update __REZERVSTOK set StokSevkMiktari=StokSevkMiktari-@Miktar, DepoSevkMiktari=DepoSevkMiktari+@Miktar where SiparisTakimDT_FID=@SiparisTakimDT_FID
    END
    	END
    END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__STOKFISIDT_DELETE.md`</small>
