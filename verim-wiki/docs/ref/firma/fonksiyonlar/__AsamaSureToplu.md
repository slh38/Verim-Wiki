# __AsamaSureToplu

**Tür:** Tablo Fonksiyonu · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Sipariş listesi (__ID_Varchar_List tablo parametresi) için aşama başına toplam süre.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@SiparisList` | __ID_Varchar_List |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `ASAMAADI` | varchar(30) | ✓ |  |
| 2 | `Sure` | decimal(18,6) | ✓ |  |
| 3 | `UretimAsamaAdi_FID` | int | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) — kolonlar: `Satir, SiparisDT_FID, SiparisTakimDT_ID`
- [__ASAMAURTRCT](../tablolar/__ASAMAURTRCT.md) — kolonlar: `ASAMAADI, Sure, UretimAsamaAdi_FID, UretimRct_FID`
- [__REZERVSTOK](../tablolar/__REZERVSTOK.md) — kolonlar: `SiparisDT_FID, SiparisTakimDT_FID, UretilecekMiktar`
- [__SiparisDTRct](../tablolar/__SiparisDTRct.md) — kolonlar: `AnaRct, Rct_ID, SiparisDT_ID`
- [__SiparisDTTakimRct](../tablolar/__SiparisDTTakimRct.md) — kolonlar: `AnaRct, Rct_ID, Satir, SiparisDT_ID`
- [__URETIMRCTDT](../tablolar/__URETIMRCTDT.md) — kolonlar: `MIKTARI, UretimRct_FID, UretimRct_FID2`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:31 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:03 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:22 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:44 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:10 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:02 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:40 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:17 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:41 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 45ce27e9f7)"

    ````sql
    CREATE FUNCTION [dbo].[__AsamaSureToplu]
    (
    	-- Add the parameters for the function here
    	@SiparisList as __ID_Varchar_List READONLY
    )
    RETURNS @sureler TABLE
    (
    	ASAMAADI varchar(30),
    	Sure decimal(18,6),
    	UretimAsamaAdi_FID int
    )
    AS
    BEGIN
    DECLARE @SiparisDT_ID int, @Satir varchar(20)
    
    declare CRS_Siparis cursor for select Id, [Varchar] from @SiparisList
    open CRS_Siparis
    FETCH NEXT FROM CRS_Siparis INTO @SiparisDT_ID, @Satir
    WHILE @@FETCH_STATUS =0
    	BEGIN
    	declare @AnaRct_ID int
    	DECLARE @Rct_ID int, @AnaRct bit
    
    	if(@Satir like '%0-0%')
    	BEGIN
    		DECLARE CRS_Rct CURSOR FOR
    		select Rct_ID, ISNULL(AnaRct, 0) from __SiparisDTRct where SiparisDT_ID =@SiparisDT_ID  order by AnaRct desc
    		OPEN CRS_Rct
    		FETCH NEXT FROM CRS_Rct INTO @Rct_ID, @AnaRct
    		WHILE @@FETCH_STATUS =0
    			BEGIN
    
    				if(@AnaRct=1)
    				BEGIN
    					set @AnaRct_ID=@Rct_ID
    					insert into @sureler(ASAMAADI, Sure, UretimAsamaAdi_FID)select __ASAMAURTRCT.ASAMAADI, ((SELECT        UretilecekMiktar
    		                               FROM            __REZERVSTOK
    		                               WHERE        (SiparisDT_FID = @SiparisDT_ID)) * ISNULL(__ASAMAURTRCT.Sure, 0)), UretimAsamaAdi_FID  from __ASAMAURTRCT where __ASAMAURTRCT.UretimRct_FID=@Rct_ID
    				END
    				ELSE
    				BEGIN
    
    					insert into @sureler(ASAMAADI, Sure, UretimAsamaAdi_FID)select __ASAMAURTRCT.ASAMAADI, ((SELECT UretilecekMiktar from __REZERVSTOK WHERE (SiparisDT_FID = @SiparisDT_ID)) * (Select  top 1 __URETIMRCTDT.MIKTARI from __URETIMRCTDT where UretimRct_FID=@AnaRct_ID and			UretimRct_FID2=@Rct_ID) * ISNULL(__ASAMAURTRCT.Sure, 0)), UretimAsamaAdi_FID from __ASAMAURTRCT where __ASAMAURTRCT.UretimRct_FID=@Rct_ID
    				END
    
    				FETCH NEXT FROM CRS_Rct INTO @Rct_ID, @AnaRct
    			END
    		CLOSE CRS_Rct
    		DEALLOCATE CRS_Rct
    	END
    	ELSE
    	BEGIN
    		DECLARE CRS_Rct CURSOR FOR
    		select Rct_ID, ISNULL(AnaRct, 0) from __SiparisDTTakimRct where SiparisDT_ID =@SiparisDT_ID and Satir=@Satir  order by AnaRct desc
    		OPEN CRS_Rct
    		FETCH NEXT FROM CRS_Rct INTO @Rct_ID, @AnaRct
    		WHILE @@FETCH_STATUS =0
    			BEGIN
    
    				if(@AnaRct=1)
    				BEGIN
    					set @AnaRct_ID=@Rct_ID
    					insert into @sureler(ASAMAADI, Sure, UretimAsamaAdi_FID)select __ASAMAURTRCT.ASAMAADI, ((SELECT        UretilecekMiktar
    		                               FROM            __REZERVSTOK
    		                               WHERE        (SiparisTakimDT_FID = (Select SIPARISTAKIMDT.SiparisTakimDT_ID from SIPARISTAKIMDT where SIPARISTAKIMDT.SiparisDT_FID = @SiparisDT_ID and SIPARISTAKIMDT.Satir=@Satir))) * ISNULL(__ASAMAURTRCT.Sure, 0)), UretimAsamaAdi_FID  from __ASAMAURTRCT where __ASAMAURTRCT.UretimRct_FID=@Rct_ID
    				END
    				ELSE
    				BEGIN
    
    					insert into @sureler(ASAMAADI, Sure, UretimAsamaAdi_FID)select __ASAMAURTRCT.ASAMAADI, ((SELECT UretilecekMiktar from __REZERVSTOK WHERE (SiparisTakimDT_FID = (Select SIPARISTAKIMDT.SiparisTakimDT_ID from SIPARISTAKIMDT where SIPARISTAKIMDT.SiparisDT_FID = @SiparisDT_ID and SIPARISTAKIMDT.Satir=@Satir))) * (Select  top 1 __URETIMRCTDT.MIKTARI from __URETIMRCTDT where UretimRct_FID=@AnaRct_ID and			UretimRct_FID2=@Rct_ID) * ISNULL(__ASAMAURTRCT.Sure, 0)), UretimAsamaAdi_FID from __ASAMAURTRCT where __ASAMAURTRCT.UretimRct_FID=@Rct_ID
    				END
    
    				FETCH NEXT FROM CRS_Rct INTO @Rct_ID, @AnaRct
    			END
    		CLOSE CRS_Rct
    		DEALLOCATE CRS_Rct
    	END
    		FETCH NEXT FROM CRS_Siparis INTO @SiparisDT_ID, @Satir
    			END
    CLOSE CRS_Siparis
    DEALLOCATE CRS_Siparis
    
    return
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__AsamaSureToplu.md`</small>
