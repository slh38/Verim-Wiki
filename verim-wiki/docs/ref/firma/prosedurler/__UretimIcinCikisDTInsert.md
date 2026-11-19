# __UretimIcinCikisDTInsert

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Bir __URETIMDT satırı için hammadde çıkışı STOKFISIDT satırı yazar: miktar = MIKTARI ÷ URETIMCARPANI × bildirilen; stok yoksa masraf/hizmet satırı; alt reçete satırında alt reçetenin ana mamulü. Mezbaha modunda çarpanlar 1.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@UretimDT_ID` | int |  |
| 2 | `@StokFisi_FID` | int |  |
| 3 | `@uretimMiktar` | decimal(18,6) |  |
| 4 | `@SiparisDT_FID` | int |  |
| 5 | `@SiparisTakimDT_FID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKFISI](../tablolar/STOKFISI.md) — kolonlar: `CARIDOVIZI, DONEM, DONEMNO, Depolar_FID, FaturaDT_FID, GC_Tipi, IRSALIYENO, ISLEMKODU, ISLEMTIPI, KdvDurumKodu, PARABIRIMI, SAAT, TARIH`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `ACIKLAMA, ANABIRIMFIYAT, BARKOD, BIRIMFIYAT, BIRIMI, BIRIMMALIYET, CIKANMIKTAR, DONEM, DVZBIRIMFIYAT, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, Depolar_FID, GC_Tipi, IRSALIYETARIHI, ISLEMKODU, ISLEMTARIHI, ISLEMTIPI, IS_IRSALIYEDEN, IndMasHiz_FID, KDV, KDVSIZTOPLAM, KDVTL, KODU, LOKASYON, MIKTARI, OZELKOD, OZELKOD2, PARABIRIMI, REFBIRIMI, REFCARP, SATIR, STOKDOVIZEDERI, STOKDOVIZI, SiparisDT_FID, SiparisTakimDT_FID, StokFisi_FID, StokKart_FID, TOPLAM, TOPLAMMALIYET, TURU`

## Okuduğu tablolar / view'lar

- [INDMASHIZ](../tablolar/INDMASHIZ.md) — kolonlar: `IndMasHiz_ID, KDV`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `KDV, StokKart_ID, VarsayilanBirim`
- [__SECENEKLER](../tablolar/__SECENEKLER.md) — kolonlar: `HayvanKesimTeraziMarkasi, Kullanici_FID`
- [__URETIM](../tablolar/__URETIM.md) — kolonlar: `PARTINO, URETIMTARIHI, Uretim_ID`
- [__URETIMDT](../tablolar/__URETIMDT.md) — kolonlar: `BARKOD, BIRIMFIYATI, BIRIMI, Depolar_FID, HAMMDADI, HAMMDKODU, IndMasHiz_FID, KDVTL, LOKASYON, MIKTARI, REFCARP, StokKart_FID, TOPLAMFIRE, TOPLAMFIYATI, URETICIKODU, URETIMCARPANI, UretimDT_ID, UretimRct_FID, Uretim_FID`
- [__URETIMRCT](../tablolar/__URETIMRCT.md) — kolonlar: `ANAMAMULADI, ANAMAMULKODU, StokKart_FID, UretimRct_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[__UretimGirisCikisYap](../prosedurler/__UretimGirisCikisYap.md)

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

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 5c5b0af61b)"

    ````sql
    CREATE PROCEDURE [dbo].[__UretimIcinCikisDTInsert]
    	@UretimDT_ID int, @StokFisi_FID int, @uretimMiktar decimal(18,6), @SiparisDT_FID int, @SiparisTakimDT_FID int
    as
    begin
    	SET NOCOUNT ON;
    
    	set language turkish;
    	declare @depolar_FID int, @stokKart_FID int, @indMasHiz_FID int, @rct_Id int, @Uretim_ID int
    	declare @hamMaddeAdi varchar(100), @birim varchar(20), @hamMaddeKodu varchar(50), @barkod varchar(50), @lokasyon varchar(50), @ureticiKodu varchar(10), @refBirimi varchar(20)
    	declare @dtMiktar decimal(18,6), @uretimCarpan decimal(18,6), @birimFiyat decimal(18,6), @toplam decimal(18,6), @kdvTl decimal(18,6), @kdvOran decimal(18,6), @rctCarpan decimal(18,6), @birimFire decimal(18,6), @refCarp decimal(18, 6)
    	declare @uretimTarihi datetime
    
    	select @refCarp = REFCARP, @depolar_FID = Depolar_FID, @stokKart_FID = ISNULL(StokKart_FID, -1), @hamMaddeAdi = HAMMDADI, @dtMiktar = MIKTARI, @uretimCarpan = URETIMCARPANI, @hamMaddeKodu = HAMMDKODU, @kdvTl = KDVTL, @toplam = TOPLAMFIYATI,
    	@birim = BIRIMI, @barkod = BARKOD, @birimFiyat = BIRIMFIYATI, @indMasHiz_FID = ISNULL(IndMasHiz_FID, -1), @rct_Id = ISNULL(UretimRct_FID, -1), @Uretim_ID = Uretim_FID, @lokasyon = LOKASYON, @birimFire = ISNULL(TOPLAMFIRE ,0), @ureticiKodu = ISNULL(URETICIKODU, (Select __URETIM.PARTINO from __URETIM with(nolock) where __URETIM.Uretim_ID = (select __URETIMDT.Uretim_FID from __URETIMDT with(nolock) where UretimDT_ID = @UretimDT_ID))) from __URETIMDT with(nolock) where UretimDT_ID = @UretimDT_ID
    
    	SET @rctCarpan = 1
    
    	select @uretimTarihi = _u.URETIMTARIHI from __URETIM as _u with(nolock) where _u.Uretim_ID = @Uretim_ID
    
    	IF(@stokKart_FID != -1 or @indMasHiz_FID != -1)
    	BEGIN
    		if exists(select KDV from STOKKART with(nolock) where StokKart_ID = @stokKart_FID)
    		BEGIN
    			set @indMasHiz_FID=null
    			select @kdvOran = KDV from STOKKART with(nolock) where StokKart_ID = @stokKart_FID
    			select @refBirimi = VarsayilanBirim from STOKKART where StokKart_ID = @stokKart_FID
    		END
    		ELSE
    		BEGIN
    			set @stokKart_FID = null
    			select @kdvOran = KDV from INDMASHIZ with(nolock) where IndMasHiz_ID = @indMasHiz_FID
    		END
    	END
    	ELSE
    	BEGIN
    		SELECT @stokKart_FID = StokKart_FID, @hamMaddeAdi = ANAMAMULADI, @hamMaddeKodu = ANAMAMULKODU FROM __URETIMRCT with(nolock) WHERE UretimRct_ID = @rct_Id
    		set @indMasHiz_FID=null
    	END
    
    	IF exists(select * from __SECENEKLER where Kullanici_FID=1 and HayvanKesimTeraziMarkasi is not null)
    BEGIN
    	set @rctCarpan = 1
    	set @uretimCarpan = 1
    	set @uretimMiktar = 1
    
    END
    
    	DECLARE
        @BF DECIMAL(18,4) = ROUND(@birimFiyat, 2),
        @Top DECIMAL(18,4) = ROUND(@toplam, 2),
        @KDV DECIMAL(18,4) = ROUND(@kdvOran, 2),
        @Miktar DECIMAL(18,4) = (@dtMiktar / @uretimCarpan) * (@uretimMiktar / @rctCarpan),
        @BirimFiyatRef DECIMAL(18,4),
        @Turu NVARCHAR(10);
    
    SET @BirimFiyatRef = @BF / @refCarp;
    SET @Turu = CASE WHEN @indMasHiz_FID IS NOT NULL THEN 'Hizmet' ELSE 'Stok' END;
    
    INSERT INTO [dbo].[STOKFISIDT]
    (
        StokFisi_FID, StokKart_FID, Depolar_FID, ISLEMTARIHI, DONEM, TURU, ACIKLAMA,
        CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, BIRIMFIYAT, PARABIRIMI,
        TOPLAM, KDV, KDVTL, DVZBIRIMFIYAT, STOKDOVIZEDERI, ANABIRIMFIYAT,
        BIRIMMALIYET, TOPLAMMALIYET, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET,
        KDVSIZTOPLAM, KODU, STOKDOVIZI, IS_IRSALIYEDEN, ISLEMKODU, GC_Tipi,
        BARKOD, IndMasHiz_FID, OZELKOD, OZELKOD2, SiparisDT_FID, SiparisTakimDT_FID,
        IRSALIYETARIHI, LOKASYON, SATIR, ISLEMTIPI
    )
    VALUES
    (
        @StokFisi_FID,
        @stokKart_FID,
        @depolar_FID,
        @uretimTarihi,
        DATENAME(MONTH, GETDATE()),
        @Turu,
        @hamMaddeAdi,
        @Miktar * @refCarp,
        @Miktar,
        @refBirimi,
        @refCarp,
        @birim,
        @BF,
        'TL',
        @Top,
        @KDV,
        @KDVTL,
        @BF,
        @Top,
        @BirimFiyatRef,
        @BirimFiyatRef,
        @Top,
        @BirimFiyatRef,
        @Top,
        @Top,
        @hamMaddeKodu,
        'TL',
        1,
        'ST_UretimCikis',
        1,
        @barkod,
        @indMasHiz_FID,
        (SELECT __URETIMDT.Uretim_FID FROM __URETIMDT WITH (NOLOCK) WHERE UretimDT_ID = @UretimDT_ID),
        @ureticiKodu,
        @SiparisDT_FID,
        @SiparisTakimDT_FID,
        CONVERT(date, GETDATE()),
        @lokasyon,
        '0-' + FORMAT((SELECT COUNT_BIG(*) + 1 FROM STOKFISIDT WHERE StokFisi_FID = @StokFisi_FID), '0000'),
        'Üretim Çıkış'
    );
    
    
    	declare @kontrolSifir decimal(18,6) = 0
    	declare @fireFisiId int
    
    		if(@birimFire > @kontrolSifir)
    		BEGIN
    
    			INSERT INTO [dbo].[STOKFISI]
    				(IRSALIYENO
    				,TARIH
    				,DONEM
    				,PARABIRIMI
    				,CARIDOVIZI
    				,SAAT
    				,Depolar_FID
    				,ISLEMKODU
    				,DONEMNO
    				,KdvDurumKodu
    				,GC_Tipi
    				,FaturaDT_FID
    				,ISLEMTIPI)
    				values
    				(@ureticiKodu
    				,@uretimTarihi
    				,(select DATENAME(MONTH, GETDATE()))
    				,'TL'
    				,'TL'
    				,(select CONVERT(varchar(10), GETDATE(),108))
    				,@depolar_FID
    				,'ST_FireFisi'
    				,(select RIGHT('0' + RTRIM(DATEPART(YEAR, GETDATE())),4) + '_' +  (RIGHT('0' + RTRIM(DATEPART(m, GETDATE())),2)))
    				,'Kdv_Haric'
    				,1
    				,@Uretim_ID
    				,'Fire Fişi')
    
    			set @fireFisiId = SCOPE_IDENTITY();
    
    			insert into [dbo].[STOKFISIDT]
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
                ,BIRIMFIYAT
                ,PARABIRIMI
                ,TOPLAM
                ,KDV
                ,KDVTL
                ,DVZBIRIMFIYAT
                ,STOKDOVIZEDERI
                ,ANABIRIMFIYAT
                ,BIRIMMALIYET
                ,TOPLAMMALIYET
                ,DVZBIRIMMALIYETI
                ,DVZTOPLAMMALIYET
                ,KDVSIZTOPLAM
                ,KODU
                ,STOKDOVIZI
                ,IS_IRSALIYEDEN
                ,ISLEMKODU
                ,GC_Tipi
                ,BARKOD
    			,IndMasHiz_FID
    			,OZELKOD
    			,OZELKOD2
    			,SiparisDT_FID
    			,SiparisTakimDT_FID
    			,IRSALIYETARIHI
    			,LOKASYON
    			,ISLEMTIPI)
    			values
    			(@fireFisiId
    			,@stokKart_FID
    			,@depolar_FID
    			,@uretimTarihi
    			,(select DATENAME(MONTH, GETDATE()))
    			,case when @indMasHiz_FID is not null then 'Hizmet' else 'Stok' end
    			,@hamMaddeAdi
    			,@birimFire
    			,@birimFire
    			,@birim
    			,1
    			,@birim
    			,0
    			,'TL'
    			,0
    			,ROUND(@kdvOran, 2)
    			,0
    			,ROUND(@birimFiyat, 2)
    			,0
    			,0
    			,0
    			,0
    			,0
    			,0
    			,0
    			,@hamMaddeKodu
    			,'TL'
    			,1
    			,'ST_FireFisi'
    			,1
    			,@barkod
    			,@indMasHiz_FID
    			,(select __URETIMDT.Uretim_FID from __URETIMDT with(nolock) where UretimDT_ID = @UretimDT_ID)
    			,@ureticiKodu
    			,@SiparisDT_FID
    			,@SiparisTakimDT_FID
    			,CONVERT(date, getdate())
    			,@lokasyon
    			,'Fire Fişi')
    
    		END
    
    end
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__UretimIcinCikisDTInsert.md`</small>
