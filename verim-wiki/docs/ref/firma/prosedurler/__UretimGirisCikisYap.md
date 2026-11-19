# __UretimGirisCikisYap

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Üretim bildirimi: bir iş emri (__URETIM) için üretilen miktarı stoğa işler. Emrin giriş fişine mamul girişi (ST_UretimGiris), çıkış fişine reçete satırlarından orantılı hammadde çıkışı (ST_UretimCikis) yazar, aşama hareketini __URETIMASAMA'ya ekler, GERCEKLESENURT'u artırır. GeraPOSWeb 'UretimAsamaIlerlet' ve masaüstü bu prosedürü (__UretimGirisCikisYapAltUretimli üzerinden) çağırır. Tüm DB'lerde aynı sürüm.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@Uretim_ID` | int |  |
| 2 | `@Miktar` | decimal(18,6) |  |
| 3 | `@Miktar2` | decimal(18,6) |  |
| 4 | `@Miktar3` | decimal(18,6) |  |
| 5 | `@AsamaId` | int |  |
| 6 | `@Operator` | varchar(50) |  |
| 7 | `@baslangicZaman` | datetime |  |
| 8 | `@bitisZaman` | datetime |  |
| 9 | `@KullaniciID` | int |  |
| 10 | `@BelgeNo` | varchar(50) |  |

## Açıklama

## Parametreler

| Parametre | Anlam |
|---|---|
| `@Uretim_ID` | İş emri |
| `@Miktar`, `@Miktar2`, `@Miktar3` | Bildirilen miktar(lar). Miktar2/3 doluysa her biri ayrı giriş satırı ve ayrı aşama hareketi olur. |
| `@AsamaId` | Aşama (`__URETIMASAMAADI`); -1 = aşamasız |
| `@Operator` | Operatör ('-1' → NULL) |
| `@baslangicZaman`, `@bitisZaman` | Aşama süresi |
| `@KullaniciID`, `@BelgeNo` | Kullanıcı ve belge no (STOKFISIDT.OZELKOD3) |

## Adımlar

1. Emrin bilgilerini okur. `OZELKOD` '<SiparisDT_ID>.<SATIR>' biçimindeyse sipariş satırını, SATIR '1…' ise takım satırını (`SIPARISTAKIMDT`) bulur.
2. **Giriş fişi** yoksa açar (`SP$GetLastSeriNo` ile seri no, `ST_UretimGiris`) ve `__URETIM.GirisStokFisi_FID`'e yazar.
3. **Lokasyon:** Mezbaha dışında reçete ID'si adına bir `LOKASYON` (+ `LOKASYONDETAY`: reçetenin ilk 10 satırının açıklaması) açar. Mezbahada lokasyon parti no'dur.
4. **Mamul girişi:** `STOKFISIDT` satırı (`GIRENMIKTAR = @Miktar`, tutar = NETTUTAR / URETIMMIKTARI × @Miktar, `OZELKOD` = Uretim_ID, `OZELKOD2` = PARTINO, `OZELKOD3` = @BelgeNo).
5. **Aşama hareketi:** `__URETIMASAMA` (`ISLEMTIPI = 'GCFIS'`, operatör, başlangıç/bitiş zamanı).
6. `GERCEKLESENURT += @Miktar`, `ASAMADURUMU = 'GCFIS'`.
7. **Çıkış fişi** yoksa açar (`ST_UretimCikis`).
8. **Hammadde çıkışı:** `__URETIMDT`'nin her satırı ('Açıklama' satırları hariç) için `__UretimIcinCikisDTInsert`. Çıkış miktarı = satır MIKTARI ÷ URETIMCARPANI × bildirilen miktar. Stok kartı yoksa masraf/hizmet kartı (`INDMASHIZ`) satırı yazılır. Satır reçeteyse (`SATIRTURU = 'Recete'`) alt reçetenin ana mamulü çıkılır.

## Sektör anahtarı

`__SECENEKLER`'de `Kullanici_FID = 1` satırının `HayvanKesimTeraziMarkasi` dolu olması **mezbaha modu**nu açar:
- Lokasyon parti no olur.
- Çıkış miktarında çarpanlar 1 alınır.
- Gerçekleşen miktar yalnız `URETIMMIKTARI <= GERCEKLESENURT + @Miktar` koşulunda güncellenir.

## Bilinen sorunlar (düzeltme önerisi)

1. **Transaction yok, hata yakalama yok:** Giriş satırı yazılıp çıkış satırlarında hata olursa stok yarım kalır.
2. **Sessizce atlanan güncelleme:** `__URETIM` güncellemeleri `READPAST` ile yapılıyor; satır kilitliyse gerçekleşen miktar ya da fiş ID'si yazılmadan geçilir.
3. **Kırpılan cari adı:** Cari adı 50, açıklama 100 karakterde kesiliyor.
4. **Yanlış kullanıcının ayarı:** Mezbaha anahtarı sabit `Kullanici_FID = 1` satırına bakıyor.
5. **Dile bağlı dönem adı:** `set language turkish` ve `DATENAME(MONTH, …)` ile dönem adı sunucu diline göre yazılıyor.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [LOKASYON](../tablolar/LOKASYON.md) — kolonlar: `ACIKLAMA, Depolar_FID, LOKASYON`
- [LOKASYONDETAY](../tablolar/LOKASYONDETAY.md) — kolonlar: `Aciklama, Konu, Lokasyon_FID`
- [STOKFISI](../tablolar/STOKFISI.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, ACIKLAMA3, BELGENO, CARIDOVIZI, DONEM, DONEMNO, Depolar_FID, GC_Tipi, IRSALIYENO, ISLEMKODU, ISLEMTIPI, KdvDurumKodu, PARABIRIMI, SAAT, SevkAdres_FID, TARIH`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `ACIKLAMA, ANABIRIMFIYAT, BARKOD, BIRIMFIYAT, BIRIMI, BIRIMMALIYET, DONEM, DVZBIRIMFIYAT, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, Depolar_FID, GC_Tipi, GIRENMIKTAR, IRSALIYETARIHI, IR_SATIR, ISLEMKODU, ISLEMTARIHI, ISLEMTIPI, IS_IRSALIYEDEN, KDV, KDVSIZTOPLAM, KDVTL, KODU, LOKASYON, MIKTARI, Miktar2, Miktar3, OZELKOD, OZELKOD2, OZELKOD3, PARABIRIMI, REFBIRIMI, REFCARP, SATIR, STOKDOVIZEDERI, STOKDOVIZI, SiparisDT_FID, SiparisTakimDT_FID, StokFisi_FID, StokKart_FID` …
- [__URETIM](../tablolar/__URETIM.md) — kolonlar: `ASAMADURUMU, CikisStokFisi_FID, GERCEKLESENURT, GirisStokFisi_FID`
- [__URETIMASAMA](../tablolar/__URETIMASAMA.md) — kolonlar: `ACIKLAMA, AsamaSirasi, CIKAN, GIREN, ISLEMTIPI, MIKTAR, Miktar2, Miktar3, OPERATOR, OncekiAsama, OncekiZaman, SAAT, TARIH, UretimAsamaAdi_FID, Uretim_FID, Zaman`

## Okuduğu tablolar / view'lar

- [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) — kolonlar: `Satir, SiparisDT_FID, SiparisTakimDT_ID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `KDV, StokKart_ID`
- [__SECENEKLER](../tablolar/__SECENEKLER.md) — kolonlar: `HayvanKesimTeraziMarkasi, Kullanici_FID, SevkiyatTuru`
- [__URETIMDT](../tablolar/__URETIMDT.md) — kolonlar: `SATIRTURU, UretimDT_ID, Uretim_FID`
- [__URETIMRCT](../tablolar/__URETIMRCT.md) — kolonlar: `UretimRct_ID`
- [__URETIMRCTDT](../tablolar/__URETIMRCTDT.md) — kolonlar: `ACIKLAMA, GOSTERIM, HAMSTOKADI, SATIRTURU, UretimRctDT_ID, UretimRct_FID, UretimRct_FID2`

## Çağırdığı prosedür / fonksiyonlar

[SP$GetLastSeriNo](../prosedurler/SP$GetLastSeriNo.md), [__UretimIcinCikisDTInsert](../prosedurler/__UretimIcinCikisDTInsert.md)

## Bu nesneyi kullananlar

[__GeraPOSUretimEmrindenGirisCikisYap](../prosedurler/__GeraPOSUretimEmrindenGirisCikisYap.md), [__GeraPOSUretimKaydet](../prosedurler/__GeraPOSUretimKaydet.md), [__UretimGirisCikisYapAltUretimli](../prosedurler/__UretimGirisCikisYapAltUretimli.md)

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

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 6a978ed4bd)"

    ````sql
    CREATE PROCEDURE [dbo].[__UretimGirisCikisYap]
    	@Uretim_ID int,
    	@Miktar decimal(18,6),
    	@Miktar2 decimal(18,6),
    	@Miktar3 decimal(18,6),
    	@AsamaId int,
    	@Operator varchar(50),
    	@baslangicZaman datetime,
    	@bitisZaman datetime,
    	@KullaniciID int,
    	@BelgeNo varchar(50)
    as
    begin
    	SET NOCOUNT ON;
    		set language turkish;
    
    		if(@Operator='-1')
    		BEGIN
    			set @Operator = null
    		END
    
    		declare @girisStokFisi_FID int, @cikisStokFisi_FID int, @sevkAdresi_FID int, @depolar_FID int, @rct_ID varchar(50), @girisStokKart_FID int
    		declare @aciklama varchar(100), @partiNo varchar(50), @hesapAdi varchar(50), @mamulAdi varchar(100), @birim varchar(50), @mamulKod varchar(50), @mamulBarkod varchar(50)
    		declare @birimFiyat decimal(18,6), @netTutar decimal(18,6), @toplam decimal(18,6), @kdv decimal(18,6), @kdvOran decimal(18,6), @uretimMiktar decimal(18,6)
    		declare @uretimTarihi datetime
    		declare @SiparisDT_ID int, @SiparisTakimDT_ID int
    		declare @satir varchar(10), @OzelKod varchar(30)
    
    		select @girisStokFisi_FID = ISNULL(_u.GirisStokFisi_FID, -1), @cikisStokFisi_FID = ISNULL(_u.CikisStokFisi_FID, -1), @sevkAdresi_FID = _u.SevkAdres_FID, @depolar_FID = _u.Depolar_FID, @rct_ID = _u.UretimRct_FID, @girisStokKart_FID = _u.StokKart_FID ,
    		@aciklama = SUBSTRING(_u.ACIKLAMA, 0, 100), @partiNo = _u.PARTINO, @hesapAdi = SUBSTRING(_u.HESAPADI,0,50), @mamulAdi = SUBSTRING(_u.MAMULADI,0,100), @birim = _u.BIRIMI, @mamulKod = _u.MAMULKODU, @mamulBarkod = _u.MAMULBARKODU,
    		@birimFiyat = ISNULL(_u.BIRIMFIYATI, 0), @toplam = ISNULL(_u.TOPLAM, 0), @uretimMiktar = ISNULL(_u.URETIMMIKTARI, 0), @kdv = ISNULL(_u.KDV, 0), @netTutar = ISNULL(_u.NETTUTAR, 0),
    		@uretimTarihi = _u.URETIMTARIHI, @OzelKod = OZELKOD
    		from __URETIM as _u with(nolock) where _u.Uretim_ID = @Uretim_ID
    
    		IF exists(select * from __SECENEKLER where Kullanici_FID=1 and HayvanKesimTeraziMarkasi is not null)
    BEGIN
    	select @rct_ID = PARTINO from __URETIM as _u with(nolock) where _u.Uretim_ID = @Uretim_ID
    END
    
    
    		IF(@OzelKod like '%.%' and @OzelKod like '%-%')
    		BEGIN
    		set @SiparisDT_ID = SUBSTRING(@OzelKod, 0, CHARINDEX('.', @OzelKod))
    		set @satir = SUBSTRING(@OzelKod, CHARINDEX('.', @OzelKod)+1, LEN(@OzelKod) -CHARINDEX('.', @OzelKod))
    
    		if(@satir like '1%')
    		BEGIN
    		select @SiparisTakimDT_ID = SiparisTakimDT_ID from SIPARISTAKIMDT where SiparisDT_FID = @SiparisDT_ID and Satir = @satir
    		END
    
    		END
    
    		select @kdvOran = ISNULL(KDV,1) from STOKKART with(nolock) where StokKart_ID = @girisStokKart_FID
    
    		--if(LEN(@partiNo)>10)
    		--BEGIN
    		--	set @partiNo = SUBSTRING(@partiNo, 0, 10)
    		--END
    
    		if(LEN(@hesapAdi)>50)
    		BEGIN
    			set @hesapAdi = SUBSTRING(@hesapAdi, 0, 50)
    		END
    
    		if(@girisStokFisi_FID = -1)
    		BEGIN
    			--stok giris Fisi oluştur
    
    			DECLARE	@sonSeriNo nvarchar(30)
    
    			if exists(select SeriTipi from VerimSQL..BELGESERISI where Firma_FID=REPLACE(DB_NAME(), 'Verim_', '') and Kullanici_FID = @KullaniciID and IslemKodu = 'ST_UretimGiris')
    			BEGIN
    				declare @seriTipi nvarchar(30)
    
    				select @seriTipi = SeriTipi from VerimSQL..BELGESERISI where Firma_FID=REPLACE(DB_NAME(), 'Verim_', '') and Kullanici_FID = @KullaniciID and IslemKodu = 'ST_UretimGiris'
    
    				EXEC [dbo].[SP$GetLastSeriNo] @tabloAdi = N'STOKFISI',@alanAdi = N'IRSALIYENO', @firstChar = @seriTipi, @IslemKodu = 'ST_UretimGiris',
    								  @sonSeriNo = @sonSeriNo OUTPUT
    			END
    			ELSE
    			BEGIN
    				EXEC [dbo].[SP$GetLastSeriNo] @tabloAdi = N'STOKFISI',@alanAdi = N'IRSALIYENO', @firstChar = NULL, @IslemKodu = 'ST_UretimGiris',
    								  @sonSeriNo = @sonSeriNo OUTPUT
    			END
    
    
    			INSERT INTO [dbo].[STOKFISI]
    				(SevkAdres_FID
    				,ACIKLAMA
    				,IRSALIYENO
    				,BELGENO
    				,TARIH
    				,DONEM
    				,PARABIRIMI
    				,CARIDOVIZI
    				,SAAT
    				,ACIKLAMA2
    				,Depolar_FID
    				,ISLEMKODU
    				,DONEMNO
    				,KdvDurumKodu
    				,GC_Tipi
    				,ACIKLAMA3
    				,ISLEMTIPI)
    				values
    				(@sevkAdresi_FID
    				,@aciklama
    				,@sonSeriNo
    				,@partiNo
    				,@uretimTarihi
    				,(select DATENAME(MONTH, GETDATE()))
    				,'TL'
    				,'TL'
    				,(select CONVERT(varchar(10), GETDATE(),108))
    				,@hesapAdi
    				,@depolar_FID
    				,'ST_UretimGiris'
    				,(select RIGHT('0' + RTRIM(DATEPART(YEAR, GETDATE())),4) + '_' +  (RIGHT('0' + RTRIM(DATEPART(m, GETDATE())),2)))
    				,'Kdv_Haric'
    				,1
    				,SUBSTRING(@mamulAdi, 0, 50)
    				,'Üretim Giriş')
    
    			set @girisStokFisi_FID = SCOPE_IDENTITY();
    
    			update __URETIM with (readpast) set GirisStokFisi_FID = @girisStokFisi_FID where Uretim_ID = @Uretim_ID
    		END
    
    
    IF exists(select * from __SECENEKLER where Kullanici_FID=1 and HayvanKesimTeraziMarkasi is null)
    BEGIN
    
    if((select Count(*) from LOKASYON with(nolock) where Depolar_FID = @depolar_FID and LOKASYON = CONVERT(varchar(20), @rct_ID))=0)
    		BEGIN
    			DECLARE @LokAciklama varchar(500)
    			select TOP 10 @LokAciklama = COALESCE(@LokAciklama, '')+ case when ACIKLAMA is null then ' /Özellik: ' else ' /'+ACIKLAMA+': ' end + ISNULL(HAMSTOKADI,'') from (select UretimRctDT_ID, HAMSTOKADI, ACIKLAMA from __URETIMRCTDT with(nolock) where SATIRTURU='Stok' and GOSTERIM=1 and UretimRct_FID=@rct_ID
    union all
    SELECT        dbo.__URETIMRCTDT.UretimRctDT_ID, dbo.__URETIMRCTDT.HAMSTOKADI, dbo.__URETIMRCTDT.ACIKLAMA
    FROM            dbo.__URETIMRCT INNER JOIN
                             dbo.__URETIMRCTDT AS __URETIMRCTDT_1 ON dbo.__URETIMRCT.UretimRct_ID = __URETIMRCTDT_1.UretimRct_FID INNER JOIN
                             dbo.__URETIMRCTDT ON __URETIMRCTDT_1.UretimRct_FID2 = dbo.__URETIMRCTDT.UretimRct_FID
    WHERE        (dbo.__URETIMRCT.UretimRct_ID = @rct_ID) AND (dbo.__URETIMRCTDT.SATIRTURU = 'Stok') and (dbo.__URETIMRCTDT.GOSTERIM=1)) as altDt
    
    			if(LEN(@LokAciklama)>500)
    			BEGIN
    				set @LokAciklama = SUBSTRING(@LokAciklama, 0, 500)
    			END
    
    			insert into LOKASYON(Depolar_FID, LOKASYON, ACIKLAMA)values(@depolar_FID, @rct_ID, @LokAciklama)
    declare @lokID int =  SCOPE_IDENTITY();
    
    
    insert into LOKASYONDETAY(Konu, Aciklama, Lokasyon_FID)
    (
    select TOP 10 ACIKLAMA, HAMSTOKADI, @lokID from (
    (select UretimRctDT_ID, HAMSTOKADI, ACIKLAMA from __URETIMRCTDT with(nolock) where SATIRTURU='Stok' and GOSTERIM=1 and UretimRct_FID=@rct_ID)
    union all
    (SELECT        dbo.__URETIMRCTDT.UretimRctDT_ID, dbo.__URETIMRCTDT.HAMSTOKADI, dbo.__URETIMRCTDT.ACIKLAMA
    FROM            dbo.__URETIMRCT INNER JOIN
                             dbo.__URETIMRCTDT AS __URETIMRCTDT_1 ON dbo.__URETIMRCT.UretimRct_ID = __URETIMRCTDT_1.UretimRct_FID INNER JOIN
                             dbo.__URETIMRCTDT ON __URETIMRCTDT_1.UretimRct_FID2 = dbo.__URETIMRCTDT.UretimRct_FID
    WHERE        (dbo.__URETIMRCT.UretimRct_ID = @rct_ID) AND (dbo.__URETIMRCTDT.SATIRTURU = 'Stok') and (dbo.__URETIMRCTDT.GOSTERIM=1))) as altDt)
    
    		END
    
    END
    else
    begin
    insert into LOKASYON(Depolar_FID, LOKASYON, ACIKLAMA)values(@depolar_FID, @rct_ID, @LokAciklama)
    end
    
    		declare @sevkiyatTuru varchar(20)
    	select  @sevkiyatTuru = _secenek.SevkiyatTuru from __SECENEKLER as _secenek with(nolock) where _secenek.Kullanici_FID=@KullaniciID
    
        DECLARE
            @Donem NVARCHAR(20),
            @SatirNo NVARCHAR(10);
    
    declare @AraMiktar decimal(18,6)
    set @AraMiktar = @Miktar
    
        -- Sabit değerleri baştan çek (tekrar sorgulama yok)
        SELECT
            @PartiNo = PARTINO
        FROM __URETIM WITH (NOLOCK)
        WHERE Uretim_ID = @Uretim_ID;
    
        SELECT @Donem = DATENAME(MONTH, GETDATE());
    
        -- Satır numarasını hesapla (COUNT yerine MAX kullan, daha hızlı)
        SELECT @SatirNo = '0-' + RIGHT('0000' + CAST(ISNULL(MAX(CAST(SUBSTRING(SATIR, 3, 4) AS INT)), 0) + 1 AS VARCHAR(4)), 4)
        FROM STOKFISIDT WITH (NOLOCK)
        WHERE StokFisi_FID = @girisStokFisi_FID;
    
       ---------------------------------------------
        -- STOK GİRİŞ KAYDI
        ---------------------------------------------
    
    	IF( @Miktar2 =0 and @Miktar3=0 )
    	BEGIN
    		INSERT INTO dbo.STOKFISIDT
    		(
    		    LOKASYON, StokFisi_FID, StokKart_FID, Depolar_FID, ISLEMTARIHI, DONEM,
    		    TURU, ACIKLAMA, GIRENMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI,
    		    BIRIMFIYAT, PARABIRIMI, TOPLAM, KDV, KDVTL, DVZBIRIMFIYAT, STOKDOVIZEDERI,
    		    ANABIRIMFIYAT, BIRIMMALIYET, TOPLAMMALIYET, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET,
    		    KDVSIZTOPLAM, IRSALIYETARIHI, KODU, IR_SATIR, STOKDOVIZI, IS_IRSALIYEDEN,
    		    ISLEMKODU, GC_Tipi, BARKOD, OZELKOD, OZELKOD2, OZELKOD3,
    		    SiparisDT_FID, SiparisTakimDT_FID, SATIR, ISLEMTIPI
    		)
    		VALUES
    		(
    		    @rct_ID, @girisStokFisi_FID, @girisStokKart_FID, @depolar_FID,
    		    @uretimTarihi, @Donem, 'Stok', @mamulAdi,
    		    @Miktar, @Miktar,
    		    @birim, 1, @birim,
    		    ROUND(@birimFiyat, 2), 'TL',
    		    ROUND(@netTutar / NULLIF(@uretimMiktar,0) * @Miktar, 2),
    		    ROUND(@kdvOran, 2),
    		    ROUND(@kdv / NULLIF(@uretimMiktar,0) * @Miktar, 2),
    		    ROUND(@birimFiyat, 2), ROUND(@netTutar, 2),
    		    ROUND(@birimFiyat, 2), ROUND(@birimFiyat, 2),
    		    ROUND(@netTutar / NULLIF(@uretimMiktar,0) * @Miktar, 2),
    		    ROUND(@birimFiyat, 2), ROUND(@netTutar / NULLIF(@uretimMiktar,0) * @Miktar, 2),
    		    ROUND(@toplam / NULLIF(@uretimMiktar,0) * @Miktar, 2),
    		    CONVERT(date, GETDATE()), @mamulKod, '0-00001',
    		    'TL', 1, 'ST_UretimGiris', 1, @mamulBarkod,
    		    @Uretim_ID, @PartiNo, @BelgeNo,
    		    @SiparisDT_ID, @SiparisTakimDT_ID, @SatirNo, 'Üretim Giriş'
    		);
    
    		---------------------------------------------
    		-- ÜRETİM AŞAMA KAYDI
    		---------------------------------------------
    		IF (@AsamaId != -1)
    		BEGIN
    		  INSERT INTO __URETIMASAMA
    		 (
                Uretim_FID, ISLEMTIPI, AsamaSirasi, OncekiAsama,
                TARIH, SAAT, MIKTAR, GIREN, CIKAN,
                ACIKLAMA, UretimAsamaAdi_FID, OncekiZaman, Zaman, OPERATOR
    		 )
    			VALUES
    			(
                @Uretim_ID, 'GCFIS', -1, @AsamaId,
                CONVERT(date, GETDATE()), CONVERT(varchar(10), GETDATE(), 108),
                @Miktar, @Miktar, @Miktar,
                '', -1, @baslangicZaman, @bitisZaman, @Operator
    			);
    		 END;
    	END
    	ELSE
    	BEGIN
    		IF( @Miktar2 != 0)
    		BEGIN
    			INSERT INTO dbo.STOKFISIDT
    			(
    			    LOKASYON, StokFisi_FID, StokKart_FID, Depolar_FID, ISLEMTARIHI, DONEM,
    			    TURU, ACIKLAMA, GIRENMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI,
    			    BIRIMFIYAT, PARABIRIMI, TOPLAM, KDV, KDVTL, DVZBIRIMFIYAT, STOKDOVIZEDERI,
    			    ANABIRIMFIYAT, BIRIMMALIYET, TOPLAMMALIYET, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET,
    			    KDVSIZTOPLAM, IRSALIYETARIHI, KODU, IR_SATIR, STOKDOVIZI, IS_IRSALIYEDEN,
    			    ISLEMKODU, GC_Tipi, BARKOD, OZELKOD, OZELKOD2, OZELKOD3,
    			    SiparisDT_FID, SiparisTakimDT_FID, SATIR, ISLEMTIPI, Miktar2
    			)
    			VALUES
    			(
    			    @rct_ID, @girisStokFisi_FID, @girisStokKart_FID, @depolar_FID,
    			    @uretimTarihi, @Donem, 'Stok', @mamulAdi,
    			    @Miktar2, @Miktar2,
    			    @birim, 1, @birim,
    			    ROUND(@birimFiyat, 2), 'TL',
    			    ROUND(@netTutar / NULLIF(@uretimMiktar,0) * @Miktar2, 2),
    			    ROUND(@kdvOran, 2),
    			    ROUND(@kdv / NULLIF(@uretimMiktar,0) * @Miktar2, 2),
    			    ROUND(@birimFiyat, 2), ROUND(@netTutar, 2),
    			    ROUND(@birimFiyat, 2), ROUND(@birimFiyat, 2),
    			    ROUND(@netTutar / NULLIF(@uretimMiktar,0) * @Miktar2, 2),
    			    ROUND(@birimFiyat, 2), ROUND(@netTutar / NULLIF(@uretimMiktar,0) * @Miktar2, 2),
    			    ROUND(@toplam / NULLIF(@uretimMiktar,0) * @Miktar2, 2),
    			    CONVERT(date, GETDATE()), @mamulKod, '0-00001',
    			    'TL', 1, 'ST_UretimGiris', 1, @mamulBarkod,
    			    @Uretim_ID, @PartiNo, @BelgeNo,
    			    @SiparisDT_ID, @SiparisTakimDT_ID, @SatirNo, 'Üretim Giriş', @Miktar2
    			);
    
    			IF (@AsamaId != -1)
    			BEGIN
    			 INSERT INTO __URETIMASAMA
    				(
                Uretim_FID, ISLEMTIPI, AsamaSirasi, OncekiAsama,
                TARIH, SAAT, MIKTAR, GIREN, CIKAN,
                ACIKLAMA, UretimAsamaAdi_FID, OncekiZaman, Zaman, OPERATOR, Miktar2
    		 )
    			VALUES
    			(
                @Uretim_ID, 'GCFIS', -1, @AsamaId,
                CONVERT(date, GETDATE()), CONVERT(varchar(10), GETDATE(), 108),
                @Miktar2, @Miktar2, @Miktar2,
                '', -1, @baslangicZaman, @bitisZaman, @Operator, @Miktar2
    			);
    		 END;
    		END
    
    		IF( @Miktar3 != 0)
    		BEGIN
    			INSERT INTO dbo.STOKFISIDT
    			(
    			    LOKASYON, StokFisi_FID, StokKart_FID, Depolar_FID, ISLEMTARIHI, DONEM,
    			    TURU, ACIKLAMA, GIRENMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI,
    			    BIRIMFIYAT, PARABIRIMI, TOPLAM, KDV, KDVTL, DVZBIRIMFIYAT, STOKDOVIZEDERI,
    			    ANABIRIMFIYAT, BIRIMMALIYET, TOPLAMMALIYET, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET,
    			    KDVSIZTOPLAM, IRSALIYETARIHI, KODU, IR_SATIR, STOKDOVIZI, IS_IRSALIYEDEN,
    			    ISLEMKODU, GC_Tipi, BARKOD, OZELKOD, OZELKOD2, OZELKOD3,
    			    SiparisDT_FID, SiparisTakimDT_FID, SATIR, ISLEMTIPI, Miktar3
    			)
    			VALUES
    			(
    			    @rct_ID, @girisStokFisi_FID, @girisStokKart_FID, @depolar_FID,
    			    @uretimTarihi, @Donem, 'Stok', @mamulAdi,
    			    @Miktar3, @Miktar3,
    			    @birim, 1, @birim,
    			    ROUND(@birimFiyat, 2), 'TL',
    			    ROUND(@netTutar / NULLIF(@uretimMiktar,0) * @Miktar3, 2),
    			    ROUND(@kdvOran, 2),
    			    ROUND(@kdv / NULLIF(@uretimMiktar,0) * @Miktar3, 2),
    			    ROUND(@birimFiyat, 2), ROUND(@netTutar, 2),
    			    ROUND(@birimFiyat, 2), ROUND(@birimFiyat, 2),
    			    ROUND(@netTutar / NULLIF(@uretimMiktar,0) * @Miktar3, 2),
    			    ROUND(@birimFiyat, 2), ROUND(@netTutar / NULLIF(@uretimMiktar,0) * @Miktar3, 2),
    			    ROUND(@toplam / NULLIF(@uretimMiktar,0) * @Miktar3, 2),
    			    CONVERT(date, GETDATE()), @mamulKod, '0-00001',
    			    'TL', 1, 'ST_UretimGiris', 1, @mamulBarkod,
    			    @Uretim_ID, @PartiNo, @BelgeNo,
    			    @SiparisDT_ID, @SiparisTakimDT_ID, @SatirNo, 'Üretim Giriş', @Miktar3
    			);
    
    				IF (@AsamaId != -1)
    			BEGIN
    			 INSERT INTO __URETIMASAMA
    				(
                Uretim_FID, ISLEMTIPI, AsamaSirasi, OncekiAsama,
                TARIH, SAAT, MIKTAR, GIREN, CIKAN,
                ACIKLAMA, UretimAsamaAdi_FID, OncekiZaman, Zaman, OPERATOR, Miktar3
    		 )
    			VALUES
    			(
                @Uretim_ID, 'GCFIS', -1, @AsamaId,
                CONVERT(date, GETDATE()), CONVERT(varchar(10), GETDATE(), 108),
                @Miktar3, @Miktar3, @Miktar3,
                '', -1, @baslangicZaman, @bitisZaman, @Operator, @Miktar3
    			);
    		 END;
    		END
    	END
    
    
    IF exists(select * from __SECENEKLER where Kullanici_FID=1 and HayvanKesimTeraziMarkasi is not null)
    BEGIN
    update __URETIM with (readpast) set ASAMADURUMU = 'GCFIS', GERCEKLESENURT = ISNULL(GERCEKLESENURT, 0) + @Miktar where Uretim_ID = @Uretim_ID and URETIMMIKTARI <= ISNULL(GERCEKLESENURT, 0) + @Miktar
    END
    else
    BEGIN
    update __URETIM with (readpast) set ASAMADURUMU = 'GCFIS', GERCEKLESENURT = ISNULL(GERCEKLESENURT, 0) + @Miktar where Uretim_ID = @Uretim_ID
    END
    
    
    		if(@cikisStokFisi_FID = -1)
    		BEGIN
    			--stok cikis Fisi oluştur
    			DECLARE	@sonSeriNo2 nvarchar(30)
    
    			if exists(select SeriTipi from VerimSQL..BELGESERISI where Firma_FID=REPLACE(DB_NAME(), 'Verim_', '') and Kullanici_FID = @KullaniciID and IslemKodu = 'ST_UretimCikis')
    			BEGIN
    				declare @seriTipi2 nvarchar(30)
    
    				select @seriTipi2 = SeriTipi from VerimSQL..BELGESERISI where Firma_FID=REPLACE(DB_NAME(), 'Verim_', '') and Kullanici_FID = @KullaniciID and IslemKodu = 'ST_UretimCikis'
    
    				EXEC [dbo].[SP$GetLastSeriNo] @tabloAdi = N'STOKFISI',@alanAdi = N'IRSALIYENO', @firstChar = @seriTipi2, @IslemKodu = 'ST_UretimCikis',
    								  @sonSeriNo = @sonSeriNo OUTPUT
    			END
    			ELSE
    			BEGIN
    
    			EXEC [dbo].[SP$GetLastSeriNo] @tabloAdi = N'STOKFISI',@alanAdi = N'IRSALIYENO', @firstChar = NULL, @IslemKodu = 'ST_UretimCikis',
    								  @sonSeriNo = @sonSeriNo2 OUTPUT
    			END
    
    			INSERT INTO [dbo].[STOKFISI]
    				(SevkAdres_FID
    				,ACIKLAMA
    				,IRSALIYENO
    				,BELGENO
    				,TARIH
    				,DONEM
    				,PARABIRIMI
    				,CARIDOVIZI
    				,SAAT
    				,ACIKLAMA2
    				,Depolar_FID
    				,ISLEMKODU
    				,DONEMNO
    				,KdvDurumKodu
    				,GC_Tipi
    				,ACIKLAMA3
    				,ISLEMTIPI)
    				values
    				(@sevkAdresi_FID
    				,@aciklama
    				,@sonSeriNo
    				,@partiNo
    				,@uretimTarihi
    				,(select DATENAME(MONTH, GETDATE()))
    				,'TL'
    				,'TL'
    				,(select CONVERT(varchar(10), GETDATE(),108))
    				,@hesapAdi
    				,@depolar_FID
    				,'ST_UretimCikis'
    				,(select RIGHT('0' + RTRIM(DATEPART(YEAR, GETDATE())),4) + '_' +  (RIGHT('0' + RTRIM(DATEPART(m, GETDATE())),2)))
    				,'Kdv_Haric'
    				,1
    				,SUBSTRING(@mamulAdi, 0, 50)
    				,'Üretim Çıkış')
    
    			set @cikisStokFisi_FID = SCOPE_IDENTITY();
    
    			update __URETIM with (readpast) set CikisStokFisi_FID = @cikisStokFisi_FID where Uretim_ID = @Uretim_ID
    
    		END
    		--stok cikis dt oluştur
    	set @AraMiktar = @Miktar
    
    
    declare @asılUretimDT_ID2 int
    		declare uretimDTCursor cursor for select uDT.UretimDT_ID from __URETIMDT as uDT with(nolock) where uDT.Uretim_FID = @Uretim_ID and SATIRTURU != 'Açıklama'
    		open uretimDTCursor
    		fetch next from uretimDTCursor
    		into @asılUretimDT_ID2
    		while @@FETCH_STATUS=0
    		begin
    			EXEC	[dbo].[__UretimIcinCikisDTInsert]
    			@UretimDT_ID = @asılUretimDT_ID2,
    			@StokFisi_FID = @cikisStokFisi_FID,
    			@uretimMiktar = @AraMiktar,
    			@SiparisDT_FID = @SiparisDT_ID,
    			@SiparisTakimDT_FID = @SiparisTakimDT_ID
    
    			fetch next from uretimDTCursor into @asılUretimDT_ID2
    		end
    		close uretimDTCursor
    		deallocate uretimDTCursor
    end
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__UretimGirisCikisYap.md`</small>
