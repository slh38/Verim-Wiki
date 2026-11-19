# __UretimDetayli

**Tür:** Tablo Fonksiyonu · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Bir emir/aşama için aşama hareketleri ayrıntısı (başlama/bitiş, operatör, süre); __URTASAMAHAREKETI ve __ASAMAURT'tan.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@Uretim_ID` | int |  |
| 2 | `@AsamaId` | int |  |
| 3 | `@Admin` | bit |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `HareketId` | int | ✓ |  |
| 2 | `Uretim_FID` | int | ✓ |  |
| 3 | `BaslamaTarihi` | datetime | ✓ |  |
| 4 | `BaslamaSaat` | time | ✓ |  |
| 5 | `BaslayanOperator_FID` | int | ✓ |  |
| 6 | `TahminiSure` | int | ✓ |  |
| 7 | `DurumKodu` | int | ✓ |  |
| 8 | `Durumu` | varchar(50) | ✓ |  |
| 9 | `Miktar` | decimal(18,6) | ✓ |  |
| 10 | `SonIslemTarihi` | datetime | ✓ |  |
| 11 | `SonIslemSaat` | time | ✓ |  |
| 12 | `SonIslemOperator_FID` | int | ✓ |  |
| 13 | `Sira` | int | ✓ |  |
| 14 | `Aciklama` | varchar(150) | ✓ |  |
| 15 | `GecenSure` | decimal(38,20) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [__ASAMAURT](../tablolar/__ASAMAURT.md) — kolonlar: `AsamaUrt_ID, Sure, UretimAsamaAdi_FID, Uretim_FID`
- [__URETIM](../tablolar/__URETIM.md) — kolonlar: `URETIMMIKTARI, Uretim_ID`
- [__URTASAMAHAREKETI](../tablolar/__URTASAMAHAREKETI.md) — kolonlar: `Aciklama, Durumu, Operator_FID, Saat, Sira, Tamamlandi, Tarih, UretimAsamaAdi_FID, Uretim_FID, UrtAsamaHareketi_ID`

## Çağırdığı prosedür / fonksiyonlar

[__UretimDetayli](../fonksiyonlar/__UretimDetayli.md)

## Bu nesneyi kullananlar

[__UretimDetayli](../fonksiyonlar/__UretimDetayli.md), [__UretimDetayliTumListe](../fonksiyonlar/__UretimDetayliTumListe.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:03 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:22 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:45 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:10 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:02 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:41 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:17 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:42 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:41 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 9ae9f50ddc)"

    ````sql
    CREATE FUNCTION [dbo].[__UretimDetayli]
    (
    	@Uretim_ID int,
    	@AsamaId int,
    	@Admin bit
    )
    RETURNS @UretimDetaylari TABLE
    (
    	[HareketId] int NULL,
    	[Uretim_FID] int NULL,
    	[BaslamaTarihi] [datetime] NULL,
    	[BaslamaSaat] [time](0) NULL,
    	[BaslayanOperator_FID] [int] NULL,
    	[TahminiSure] [int] NULL,
    	[DurumKodu] [int] NULL,
    	[Durumu] varchar(50) NULL,
    	[Miktar] [decimal](18, 6) NULL,
    	[SonIslemTarihi] [datetime] NULL,
    	[SonIslemSaat] [time](0) NULL,
    	[SonIslemOperator_FID] [int] NULL,
    	[Sira] [int] NULL,
    	[Aciklama] varchar(150),
    	[GecenSure] AS (Round((Convert(decimal(18,2), datediff(second,(substring(CONVERT([varchar],[BaslamaTarihi],(23)),(1),(10))+' ')+substring(CONVERT([varchar],[BaslamaSaat],0),(1),(8)),(substring(CONVERT([varchar],ISNULL([SonIslemTarihi], (CONVERT(datetime,GETDATE()))),(23)),(1),(10))+' ')+substring(CONVERT([varchar],ISNULL([SonIslemSaat],(CONVERT(time,GETDATE()))),0),(1),(8))))/(Convert(decimal(18,2), 60.00))), 2))
    )
    AS
    BEGIN
    
    if((select TOP 1 UretimAsamaAdi_FID from __ASAMAURT where Uretim_FID = @Uretim_ID)=@AsamaId)
    BEGIN
    
    	DECLARE @UretimMiktari int
    	SELECT @UretimMiktari = URETIMMIKTARI FROM __URETIM where Uretim_ID=@Uretim_ID
    	declare @sayac decimal(18,6)=1
    
    	while(@sayac!=@UretimMiktari+1)
    	BEGIN
    
    		if exists(select *from __URTASAMAHAREKETI where Uretim_FID=@Uretim_ID and Sira=@sayac and Durumu=1 and UretimAsamaAdi_FID = @AsamaId)
    		BEGIN
    			insert into @UretimDetaylari([HareketId], [Uretim_FID], [BaslamaTarihi], [BaslamaSaat], [TahminiSure], [DurumKodu], [BaslayanOperator_FID], [Sira])select top 1 UrtAsamaHareketi_ID, Uretim_FID,	[Tarih], [Saat], (select Sure from __ASAMAURT where Uretim_FID = @Uretim_ID and UretimAsamaAdi_FID = @AsamaId), [Durumu], [Operator_FID], [Sira] from __URTASAMAHAREKETI where Uretim_FID=@Uretim_ID and   Sira=@sayac and Durumu=1 order by UrtAsamaHareketi_ID desc
    
    			if exists(select *from __URTASAMAHAREKETI where Uretim_FID=@Uretim_ID and Sira=@sayac and Durumu=1)
    			BEGIN
    				update @UretimDetaylari
    				set
    				[SonIslemTarihi] = _uHr.[Tarih],
    				[SonIslemSaat] = _uHr.[Saat],
    				[DurumKodu]=2,
    				[SonIslemOperator_FID] = _uHr.Operator_FID,
    				[Aciklama] = _uHr.Aciklama
    				from @UretimDetaylari as _uDT INNER JOIN __URTASAMAHAREKETI as _uHr  on _uDT.Uretim_FID = _uHr.Uretim_FID where _uHr.Uretim_FID=@Uretim_ID and _uHr.Sira=@sayac and _uHr.Durumu=2 and	_uDT.Sira=@sayac and _uHr.UrtAsamaHareketi_ID>_uDT.HareketId
    			END
    		END
    		ELSE
    		BEGIN
    			insert into @UretimDetaylari(Sira, [SonIslemTarihi], [SonIslemSaat], [SonIslemOperator_FID])values(@sayac, null, null, null)
    		END
    
    		set @sayac=@sayac+1
    	END
    END
    ELSE
    BEGIN
    	declare @oncekiAsama int
    	select TOP 1 @oncekiAsama = UretimAsamaAdi_FID from __ASAMAURT where Uretim_FID = @Uretim_ID and AsamaUrt_ID < (Select __ASAMAURT.AsamaUrt_ID from __ASAMAURT where Uretim_FID = @Uretim_ID and UretimAsamaAdi_FID = @AsamaId) order by AsamaUrt_ID desc
    
    		declare @sayacAlt int
    		DECLARE PersonelCursor CURSOR
    		FOR
    		select Sira from __URTASAMAHAREKETI where Uretim_FID = @Uretim_ID and UretimAsamaAdi_FID = @oncekiAsama and Tamamlandi=1
    		OPEN PersonelCursor
    		FETCH NEXT FROM PersonelCursor INTO @sayacAlt
    		WHILE @@FETCH_STATUS = 0
    		  BEGIN
    				if exists(select *from __URTASAMAHAREKETI where Uretim_FID=@Uretim_ID and Sira=@sayacAlt and Durumu=1 and UretimAsamaAdi_FID = @AsamaId)
    				BEGIN
    					insert into @UretimDetaylari([HareketId], [Uretim_FID], [BaslamaTarihi], [BaslamaSaat], [TahminiSure], [DurumKodu], [BaslayanOperator_FID], [Sira])select top 1 UrtAsamaHareketi_ID, Uretim_FID,	[Tarih], [Saat], (select Sure from __ASAMAURT where Uretim_FID = @Uretim_ID and UretimAsamaAdi_FID = @AsamaId), [Durumu], [Operator_FID], [Sira] from __URTASAMAHAREKETI where Uretim_FID=@Uretim_ID and   Sira=@sayacAlt and Durumu=1 order by UrtAsamaHareketi_ID desc
    
    					if exists(select *from __URTASAMAHAREKETI where Uretim_FID=@Uretim_ID and Sira=@sayacAlt and Durumu=1)
    					BEGIN
    					update @UretimDetaylari
    					set
    				[SonIslemTarihi] = _uHr.[Tarih],
    				[SonIslemSaat] = _uHr.[Saat],
    				[DurumKodu]=2,
    				[SonIslemOperator_FID] = _uHr.Operator_FID,
    				[Aciklama] = _uHr.Aciklama
    				from @UretimDetaylari as _uDT INNER JOIN __URTASAMAHAREKETI as _uHr  on _uDT.Uretim_FID = _uHr.Uretim_FID where _uHr.Uretim_FID=@Uretim_ID and _uHr.Sira=@sayacAlt and _uHr.Durumu=2 and	_uDT.Sira=@sayac and _uHr.UrtAsamaHareketi_ID>_uDT.HareketId
    				END
    			END
    			ELSE
    			BEGIN
    				insert into @UretimDetaylari(Sira, [SonIslemTarihi], [SonIslemSaat], [SonIslemOperator_FID])values(@sayacAlt, null, null, null)
    			END
    
    		    FETCH NEXT FROM PersonelCursor INTO @sayacAlt
    		  END
    		CLOSE PersonelCursor
    		DEALLOCATE PersonelCursor
    END
    
    IF( @Admin!=1 )
    	BEGIN
    	delete @UretimDetaylari where SonIslemOperator_FID is null and [BaslayanOperator_FID]is not null
    	END
    	ELSE
    	BEGIN
    	delete @UretimDetaylari where DurumKodu is null or DurumKodu=2
    	END
    
    delete @UretimDetaylari where Sira in (select __URTASAMAHAREKETI.Sira from __URTASAMAHAREKETI where Tamamlandi=1 and Uretim_FID = @Uretim_ID and UretimAsamaAdi_FID=@AsamaId)
    
    update @UretimDetaylari set Durumu='Çalışılıyor' where DurumKodu=1
    update @UretimDetaylari set Durumu='Durduruldu' where DurumKodu=2
    update @UretimDetaylari set Durumu='Başlatılmadı' where DurumKodu is null
    
    
    
    return
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__UretimDetayli.md`</small>
