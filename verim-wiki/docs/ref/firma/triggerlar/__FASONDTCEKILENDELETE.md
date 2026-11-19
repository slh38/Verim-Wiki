# __FASONDTCEKILENDELETE

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Çekilen fason satırı silinince gerçekleşen miktarı, sipariş rezervini ve SIPARISDT.URETIMMIKTARI'nı geri alır; bağlı stok fişi satırı/fişi, fatura satırı ve irsaliyeyi siler. Tek satır varsayar.

## Trigger bilgisi

- **Tablo:** [__FASONDTCEKILEN](../tablolar/__FASONDTCEKILEN.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FATURADT](../tablolar/FATURADT.md)
- [IRSALIYE](../tablolar/IRSALIYE.md)
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `URETIMMIKTARI`
- [STOKFISI](../tablolar/STOKFISI.md)
- [STOKFISIDT](../tablolar/STOKFISIDT.md)
- [__REZERVSTOK](../tablolar/__REZERVSTOK.md) — kolonlar: `StokSevkMiktari, UretimSevkMiktari`
- [__SIPARISURETIM](../tablolar/__SIPARISURETIM.md) — kolonlar: `Karsilanan`
- [__URETIM](../tablolar/__URETIM.md) — kolonlar: `GERCEKLESENURT`

## Okuduğu tablolar / view'lar

- [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) — kolonlar: `Miktar, Satir, SiparisDT_FID, SiparisTakimDT_ID, StokAdi, ToplamMiktar`
- [__FASON](../tablolar/__FASON.md) — kolonlar: `Fason_ID, ISLEMKODU, Uretim_FID`
- [__FASONATAMA](../tablolar/__FASONATAMA.md) — kolonlar: `Fason_ID, Uretim_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:48 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:23 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:57 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 13224825c3)"

    ````sql
    
    CREATE TRIGGER [dbo].[__FASONDTCEKILENDELETE]
       ON  [dbo].[__FASONDTCEKILEN]
       AFTER DELETE
    AS
    BEGIN
     SET NOCOUNT ON;
     DECLARE  @fason_FID int,@StokFisi_ID int, @Uretim_ID int,@SiparisDT_ID int, @girisStokFisiDT_ID int
    declare @SiparisTakimDT_ID int, @gelenDigerStokFisi_FID int, @faturaDT_ID int, @irsaliye_FID int
    declare @OZELKOD varchar(50), @FisTuru varchar(20), @Satir varchar(50)
    declare @UretimSevkMiktari decimal(18,6), @StokSevkMiktari decimal(18,6), @Miktar decimal(18,6)
    
    select  @fason_FID=Fason_FID, @girisStokFisiDT_ID=StokFisiDT_FID, @Miktar = CEKILEN,
    		@gelenDigerStokFisi_FID = StokFisi_FID, @faturaDT_ID = FaturaDT_FID from deleted with(nolock)
    
    select @StokFisi_ID = StokFisi_FID from STOKFISIDT with(nolock) where StokFisiDT_ID = @girisStokFisiDT_ID
    
    select @Uretim_ID=Uretim_ID from __FASONATAMA with(nolock) where Fason_ID = @fason_FID
    
    
    select @FisTuru = __FASON.ISLEMKODU, @Uretim_ID = __FASON.Uretim_FID from __FASON where Fason_ID = (select STOKFISI.Fason_FID from STOKFISI with(nolock) where StokFisi_ID = @StokFisi_ID)
    
    	if(@FisTuru='UR_VerilenFason')
    	BEGIN
    		select @OZELKOD=OZELKOD from __URETIM with(nolock) where Uretim_ID = @Uretim_ID
    
    		update __URETIM set GERCEKLESENURT = ISNULL(GERCEKLESENURT, 0) - @Miktar where Uretim_ID = @Uretim_ID
    
    		if(@OZELKOD is not null)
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
    
    					END
    					ELSE
    					BEGIN
    						update __REZERVSTOK with (readpast) set StokSevkMiktari=ISNULL(StokSevkMiktari, 0) - @MiktarSiparis,
    												UretimSevkMiktari=ISNULL(UretimSevkMiktari,0) + @MiktarSiparis
    												where SiparisTakimDT_FID=@SiparisTakimDT_ID
    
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
    			ELSE
    			BEGIN
    			select @SiparisDT_ID=CONVERT(int, SUBSTRING(OZELKOD, 0 , CHARINDEX('.', OZELKOD))) from __URETIM with(nolock) where Uretim_ID = @Uretim_ID
    			set @Satir=REPLACE(@OZELKOD, Convert(varchar, @SiparisDT_ID)+'.','')
    			if(@Satir like '0%')
    			BEGIN
    				select @UretimSevkMiktari=UretimSevkMiktari,
    				@StokSevkMiktari = ISNULL(StokSevkMiktari, 0) from __REZERVSTOK with(nolock) where SiparisDT_FID = @SiparisDT_ID
    
    				update __REZERVSTOK with (readpast) set StokSevkMiktari=@StokSevkMiktari - @Miktar,
    										UretimSevkMiktari=@UretimSevkMiktari + @Miktar
    										where SiparisDT_FID = @SiparisDT_ID
    
    				update SIPARISDT with (readpast) set URETIMMIKTARI=@StokSevkMiktari - @Miktar where SiparisDT_ID=@SiparisDT_ID
    			END
    			ELSE
    			BEGIN
    				select @SiparisTakimDT_ID=SiparisTakimDT_ID from SIPARISTAKIMDT with(nolock) where SiparisDT_FID = @SiparisDT_ID and Satir=@Satir
    				select @UretimSevkMiktari=UretimSevkMiktari,
    				@StokSevkMiktari = ISNULL(StokSevkMiktari, 0) from __REZERVSTOK with(nolock) where SiparisTakimDT_FID = @SiparisTakimDT_ID
    
    				update __REZERVSTOK with (readpast) set StokSevkMiktari=@StokSevkMiktari - @Miktar,
    										UretimSevkMiktari=@UretimSevkMiktari + @Miktar
    										where SiparisTakimDT_FID = @SiparisTakimDT_ID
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
    		ELSE
    		BEGIN
    			while(@Miktar>0)
    			BEGIN
    				declare @MiktarSiparis2 decimal(18,6), @id2 int
    				set @MiktarSiparis2=0
    				Select Top 1 @id2=Id,
    				@SiparisDT_ID=SiparisDT_FID,
    				@SiparisTakimDT_ID = ISNULL(SiparisTakimDT_FID, -1),
    				@MiktarSiparis2 = Karsilanan  from __SIPARISURETIM with(nolock) where Uretim_FID=@Uretim_ID and Karsilanan is not null  and Karsilanan<>0 order by Sira desc
    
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
    						update __REZERVSTOK with (readpast) set StokSevkMiktari=ISNULL(StokSevkMiktari, 0) - @MiktarSiparis2,
    												UretimSevkMiktari=ISNULL(UretimSevkMiktari,0) + @MiktarSiparis2
    												where SiparisDT_FID=@SiparisDT_ID
    
    						update SIPARISDT with (readpast) set URETIMMIKTARI=(select StokSevkMiktari from __REZERVSTOK with(nolock) where SiparisDT_FID=@SiparisDT_ID) where SiparisDT_ID=@SiparisDT_ID
    
    					END
    					ELSE
    					BEGIN
    						update __REZERVSTOK with (readpast) set StokSevkMiktari=ISNULL(StokSevkMiktari, 0) - @MiktarSiparis2,
    												UretimSevkMiktari=ISNULL(UretimSevkMiktari,0) + @MiktarSiparis2
    												where SiparisTakimDT_FID=@SiparisTakimDT_ID
    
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
    								if Exists(SELECT A.Miktar, a.ToplamMiktar FROM SIPARISTAKIMDT A WHERE A.SiparisTakimDT_ID = @VAR_ID22)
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
    				ELSE
    				BEGIN
    					set @Miktar=0
    				END
    			END
    		END
    	END
    ---@girisStokFisiDT_ID-@StokFisi_ID
    delete STOKFISIDT with (readpast) where StokFisiDT_ID = @girisStokFisiDT_ID
    delete STOKFISI with (readpast) where StokFisi_ID = @StokFisi_ID
    
    ---@@gelenDigerStokFisi_FID
    delete STOKFISIDT with (readpast) where StokFisi_FID = @gelenDigerStokFisi_FID
    delete STOKFISI with (readpast) where StokFisi_ID = @gelenDigerStokFisi_FID
    
    ---@faturaDT_ID
    select @irsaliye_FID=Irsaliye_FID from FATURADT with(nolock) where FaturaDT_ID = @faturaDT_ID
    delete FATURADT with (readpast) where FaturaDT_ID = @faturaDT_ID
    
    if((select Count(*) from FATURADT with(nolock) where Irsaliye_FID=@irsaliye_FID)=0)
    BEGIN
    	delete IRSALIYE with (readpast) where Irsaliye_ID = @irsaliye_FID
    END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__FASONDTCEKILENDELETE.md`</small>
