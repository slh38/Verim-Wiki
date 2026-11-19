# Stok_Fifo

**Tür:** Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Belirli tarih itibarıyla FIFO yöntemine göre stok kalanı ve maliyeti.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@Tarih` | datetime |  |
| 2 | `@No` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_FID` | int | ✓ |  |
| 2 | `Giren` | decimal(18,6) | ✓ |  |
| 3 | `Kalan` | decimal(18,6) | ✓ |  |
| 4 | `BirimTutar` | decimal(18,6) | ✓ |  |
| 5 | `ToplamTutar` | decimal(18,6) | ✓ |  |
| 6 | `TARIH` | datetime | ✓ |  |
| 7 | `ISLEMTIPI` | varchar(25) | ✓ |  |
| 8 | `KDVSIZTOPLAM` | decimal(18,6) | ✓ |  |
| 9 | `INDTL` | decimal(18,6) | ✓ |  |
| 10 | `ALTIND` | decimal(18,6) | ✓ |  |
| 11 | `STOKDOVIZEDERI` | decimal(18,6) | ✓ |  |
| 12 | `KUR` | decimal(18,6) | ✓ |  |
| 13 | `StokDovizi` | varchar(5) | ✓ |  |
| 14 | `ParaBirimi` | varchar(5) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FATURA](../tablolar/FATURA.md) — kolonlar: `Fatura_ID, NETALACAK, TLALACAK`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `StokKart_ID`
- [View_STOKHAREKETLERI](../viewler/View_STOKHAREKETLERI.md) — kolonlar: `ALTIND, CIKANMIKTAR, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, Fis_FID, GIRENMIKTAR, INDTL, IRSALIYETARIHI, ISLEMKODU, KDVSIZTOPLAM, PARABIRIMI, STOKDOVIZEDERI, STOKDOVIZI, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:19 |
| Rest·Altın | restoran | A | 2023-01-07 17:17:08 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:11 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:55 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:49 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 785c9e7249)"

    ````sql
    CREATE Function [Stok_Fifo](@Tarih as DateTime,@No as Integer)
    RETURNS @Stok_fifo Table (StokKart_FID  int,Giren Decimal(18,6),Kalan Decimal(18,6),BirimTutar Decimal(18,6),ToplamTutar Decimal(18,6),TARIH DateTime,ISLEMTIPI VarChar(25),KDVSIZTOPLAM Decimal(18,6),INDTL Decimal(18,6),ALTIND Decimal(18,6),STOKDOVIZEDERI decimal(18,6),KUR Decimal(18,6),StokDovizi Varchar(5),ParaBirimi Varchar(5) )
    BEGIN
    DECLARE
    	@StokKart_ID int,
    	@ToplamGiren Decimal(18,6),
    	@ToplamCikan Decimal(18,6),
    	@Miktar Decimal(18,6),
    	@EnvanTutari Decimal(18,6),
    	@ToplamEnvanterTutari Decimal(18,6),
    	@GirenMiktar Decimal(18,6),
    	@CikanMiktar Decimal(18,6),
    	@IslemTipi VarChar(25),
    	@StokMevcutCikan Decimal(18,6),
    	@DvzBirimMaliyet Decimal (18,6),
    	@DvzToplamMaliyet Decimal (18,6),
    	@Kalan Decimal(18,6),
    	@x int,
    	@BirimMaliyet Decimal (18,6),
    	@ToplamMaliyet Decimal (18,6),
    	@IslemTarih Datetime,
    	@G_StokKart_ID int,
    	@KdvsizToplam Decimal(18,6),
    	@IndTl Decimal(18,6),
    	@AltInd Decimal(18,6),
    	@StokDovizEderi Decimal(18,6),
    	@Kur Decimal(18,6),
    	@StokDovizi VarChar(5),
    	@ParaBirimi VarChar(5)
    
    
    
    
    DECLARE STOKKARTLAR CURSOR FOR SELECT StokKart_ID FROM dbo.STOKKART Where dbo.STOKKART.StokKart_ID=@No
    
    OPEN STOKKARTLAR
    FETCH NEXT FROM STOKKARTLAR INTO @StokKart_ID
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    SET @ToplamCikan=0
    SET @CikanMiktar=0
    SET @BirimMaliyet=0
    SET @ToplamMaliyet=0
    SET @x=0
    SET @StokMevcutCikan=0
    SET @ToplamGiren=0
    
    
       SELECT
        	@G_StokKart_ID= StokKart_FID,
           @StokMevcutCikan = SUM(COALESCE(CIKANMIKTAR,0))
       FROM View_STOKHAREKETLERI
      WHERE StokKart_FID=@StokKart_ID and IRSALIYETARIHI<=@Tarih and (ISLEMKODU<>'ST_DepoTransferi' and ISLEMKODU<>'IR_EmanetCikis' and ISLEMKODU<>'IR_EmanetGiris')
      Group by StokKart_FID
    
    --SET @Kalan = @StokMevcutCikan
    
    DECLARE DETAY CURSOR FOR
    SELECT StokKart_FID,COALESCE(GIRENMIKTAR,0),COALESCE(CIKANMIKTAR,0),COALESCE(DVZBIRIMMALIYETI,0),COALESCE(DVZTOPLAMMALIYET,0),IRSALIYETARIHI,View_STOKHAREKETLERI.ISLEMKODU,
    	COALESCE(KDVSIZTOPLAM,0),COALESCE(INDTL,0),COALESCE(ALTIND,0),COALESCE(STOKDOVIZEDERI,0),
    	(CASE WHEN ISLEMKODU='FT_Alis' THEN (Select (NULLIF(TLALACAK,0)/NULLIF(NETALACAK,0))from FATURA Where Fatura_ID=Fis_FID)
    	WHEN ISLEMKODU='FT_AlisIK' THEN  (Select (NULLIF(TLALACAK,0)/NULLIF(NETALACAK,0)) from FATURA Where Fatura_ID=Fis_FID)
     WHEN ISLEMKODU='FT_SatisIade' THEN  (Select (NULLIF(TLALACAK,0)/NULLIF(NETALACAK,0)) from FATURA Where Fatura_ID=Fis_FID) END),STOKDOVIZI,PARABIRIMI
     FROM View_STOKHAREKETLERI
     --LEFT JOIN FATURA ON (FATURA.Fatura_ID=View_STOKHAREKETLERI.Fis_FID and View_STOKHAREKETLERI.ISLEMKODU LIKE 'FT%')
     Where StokKart_FID=@StokKart_ID and (View_STOKHAREKETLERI.ISLEMKODU<>'ST_DepoTransferi' and View_STOKHAREKETLERI.ISLEMKODU<>'IR_EmanetCikis' and View_STOKHAREKETLERI.ISLEMKODU<>'IR_EmanetGiris') and IRSALIYETARIHI<=@Tarih and GIRENMIKTAR>0
     order by IRSALIYETARIHI
    OPEN DETAY
    FETCH NEXT FROM DETAY INTO @StokKart_ID,@GirenMiktar,@CikanMiktar,@DvzBirimMaliyet,@DvzToplamMaliyet,@IslemTarih,@IslemTipi,@KdvsizToplam,@IndTL,@AltIND,@StokDovizEderi,@Kur,@StokDovizi,@ParaBirimi
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    SET @Kalan=0
    SET @ToplamGiren=@ToplamGiren+COALESCE(@GirenMiktar,0)
    SET @ToplamCikan=@ToplamCikan+@CikanMiktar
    
    --SET @Kalan = @ToplamGiren
     IF @ToplamGiren>@StokMevcutCikan
    	BEGIN
    	Set @x=@x+1
    --	SET @Kalan=@x
    		IF @x=1
    		 BEGIN
    		 SET @Kalan = @ToplamGiren - @StokMevcutCikan
    		 SET @BirimMaliyet=@DvzBirimMaliyet
    		 SET @ToplamMaliyet=@BirimMaliyet*@Kalan
    		 END
    			 ELSE
    		 BEGIN
    		SET	@Kalan = @GirenMiktar
    		SET @BirimMaliyet=@DvzBirimMaliyet
    		 SET @ToplamMaliyet=@BirimMaliyet*@Kalan
    		END
    	 --Faturadankalan:=tgiren-tpcikan;
           --                stokkalan:=FaturadanKalan;
             --              toptutar:=Faturadankalan*(dvzmaliyet);
               --            ft:=toptutar;
                 --          fk:=stokkalan
    	END
    
    
    INSERT INTO @Stok_fifo(Stokkart_FID,Giren,Kalan,BirimTutar,ToplamTutar,TARIH,ISLEMTIPI,KDVSIZTOPLAM,INDTL,ALTIND,STOKDOVIZEDERI,KUR,StokDovizi,ParaBirimi)
    	Select @StokKart_ID,@GirenMiktar,@Kalan,@BirimMaliyet,@ToplamMaliyet,@IslemTarih,@IslemTipi,@KdvsizToplam,@IndTL,@AltIND,@StokDovizEderi,@Kur,@StokDovizi,@ParaBirimi
    
    FETCH NEXT FROM DETAY INTO @StokKart_ID,@GirenMiktar,@CikanMiktar,@DvzBirimMaliyet,@DvzToplamMaliyet,@IslemTarih,@IslemTipi,@KdvsizToplam,@IndTL,@AltIND,@StokDovizEderi,@Kur,@StokDovizi,@ParaBirimi
    END
    
    CLOSE DETAY
    DEALLOCATE DETAY
    
    
    
    FETCH NEXT FROM STOKKARTLAR INTO @StokKart_ID
    END
    
    RETURN
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/Stok_Fifo.md`</small>
