# FN$StokGrubunaHareketOzeti

**Tür:** Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Bir stok grubunun seçilen yıl için aylık alış/satış/iade miktar ve tutar özeti.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@Grubu` | varchar(20) |  |
| 2 | `@Yil` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Ay` | varchar(20) | ✓ |  |
| 2 | `Alis_Miktar` | decimal(18,6) | ✓ |  |
| 3 | `Satis_Miktar` | decimal(18,6) | ✓ |  |
| 4 | `Alis_Iade_Miktar` | decimal(18,6) | ✓ |  |
| 5 | `Satis_Iade_Miktar` | decimal(18,6) | ✓ |  |
| 6 | `Alis_Tutar` | decimal(18,6) | ✓ |  |
| 7 | `Satis_Tutar` | decimal(18,6) | ✓ |  |
| 8 | `Alis_Iade_Tutar` | decimal(18,6) | ✓ |  |
| 9 | `Satis_Iade_Tutar` | decimal(18,6) | ✓ |  |
| 10 | `Yil` | varchar(20) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [View_STOKHAREKETLERI](../viewler/View_STOKHAREKETLERI.md) — kolonlar: `CIKANMIKTAR, GIRENMIKTAR, IRSALIYETARIHI, ISLEMKODU, STOKDOVIZEDERI, StokGrubu`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:15 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:50 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:11 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:55 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:39 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash b4f4b99936)"

    ````sql
    CREATE Function [FN$StokGrubunaHareketOzeti](@Grubu varchar(20) ,@Yil as Integer)
     RETURNS @Aylik_Karlilik Table (Ay Varchar(20),Alis_Miktar Decimal(18,6),Satis_Miktar Decimal(18,6),Alis_Iade_Miktar Decimal(18,6),Satis_Iade_Miktar Decimal(18,6),Alis_Tutar Decimal(18,6),Satis_Tutar Decimal(18,6),Alis_Iade_Tutar Decimal(18,6),Satis_Iade_Tutar Decimal(18,6),Yil Varchar(20))
    BEGIN
    DECLARE
    	@Gun int,
    	@Gun2 int,
    	@Alis_Miktar decimal(18,6),
    	@T_Alis_Miktar decimal(18,6),
    	@Satis_Miktar Decimal(18,6),
    	@T_Satis_Miktar Decimal (18,6),
    	@Alis_Iade_Miktar Decimal (18,6),
    	@T_Alis_Iade_Miktar Decimal (18,6),
    	@Satis_Iade_Miktar Decimal (18,6),
    	@T_Satis_Iade_Miktar Decimal (18,6),
    	@Alis_Tutari Decimal (18,6),
    	@T_Alis_Tutari Decimal (18,6),
    	@Alis_Iade_Tutari Decimal (18,6),
    	@T_Alis_Iade_Tutari Decimal (18,6),
    	@Satis_Tutari Decimal (18,6),
    	@T_Satis_Tutari Decimal (18,6),
    	@Satis_Iade_Tutari Decimal (18,6),
    	@T_Satis_Iade_Tutari Decimal (18,6),
    	@ay Varchar(20),
    	@Yilli Varchar(20)
    
    
    
    Set @Gun=1
    While @Gun<=12
    BEGIN
    --SET dateformat dmy
    SET @Yilli='01-'+CONVERT(Varchar(2),@Gun)+'-'+CONVERT(Varchar(4),@Yil)
    
    IF @Gun =1  SET @ay='Ocak'+' '+CONVERT(Varchar(4),@Yil)
    IF @Gun =2  SET @ay='Şubat'+' '+CONVERT(Varchar(4),@Yil)
    IF @Gun =3  SET @ay='Mart'+' '+CONVERT(Varchar(4),@Yil)
    IF @Gun =4  SET @ay='Nisan'+' '+CONVERT(Varchar(4),@Yil)
    IF @Gun =5  SET @ay='Mayıs'+' '+CONVERT(Varchar(4),@Yil)
    IF @Gun =6  SET @ay='Haziran'+' '+CONVERT(Varchar(4),@Yil)
    IF @Gun =7  SET @ay='Temmuz'+' '+CONVERT(Varchar(4),@Yil)
    IF @Gun =8  SET @ay='Ağustos'+' '+CONVERT(Varchar(4),@Yil)
    IF @Gun =9  SET @ay='Eylül'+' '+CONVERT(Varchar(4),@Yil)
    IF @Gun =10  SET @ay='Ekim'+' '+CONVERT(Varchar(4),@Yil)
    IF @Gun =11  SET @ay='Kasım'+' '+CONVERT(Varchar(4),@Yil)
    IF @Gun =12  SET @ay='Aralık'+' '+CONVERT(Varchar(4),@Yil)
    
    
    DECLARE Alis CURSOR FOR SELECT SUM(GIRENMIKTAR),SUM(STOKDOVIZEDERI) FROM dbo.View_STOKHAREKETLERI Where MONTH(IRSALIYETARIHI)=@Gun  and StokGrubu=@grubu and (ISLEMKODU='FT_Alis' or ISLEMKODU='ST_Alis')
    OPEN Alis
    FETCH NEXT FROM Alis INTO @Alis_Miktar,@Alis_Tutari
    
    SET @T_Alis_Miktar=COALESCE(@T_Alis_Miktar,0)+COALESCE(@Alis_Miktar,0)
    SET @T_Alis_Tutari=COALESCE(@T_Alis_Tutari,0)+COALESCE(@Alis_Tutari,0)
    
    DECLARE Satis CURSOR FOR SELECT SUM(CIKANMIKTAR),SUM(STOKDOVIZEDERI) FROM dbo.View_STOKHAREKETLERI Where MONTH(IRSALIYETARIHI)=@Gun  and StokGrubu=@grubu and (ISLEMKODU='FT_Satis' or ISLEMKODU='ST_Satis')
    OPEN Satis
    FETCH NEXT FROM Satis INTO @Satis_Miktar,@Satis_Tutari
    
    SET @T_Satis_Miktar=COALESCE(@T_Satis_Miktar,0)+COALESCE(@Satis_Miktar,0)
    SET @T_Satis_Tutari=COALESCE(@T_Satis_Tutari,0)+COALESCE(@Satis_Tutari,0)
    
    DECLARE AlisIade CURSOR FOR SELECT SUM(CIKANMIKTAR),SUM(STOKDOVIZEDERI) FROM dbo.View_STOKHAREKETLERI Where MONTH(IRSALIYETARIHI)=@Gun  and StokGrubu=@grubu and (ISLEMKODU='FT_AlisIade' or ISLEMKODU='ST_AlisIade')
    OPEN AlisIAde
    FETCH NEXT FROM AlisIade INTO @Alis_IAde_Miktar,@Alis_Iade_Tutari
    
    
    SET @T_Alis_Iade_Miktar=COALESCE(@T_Alis_Iade_Miktar,0)+COALESCE(@Alis_Iade_Miktar,0)
    SET @T_Alis_Iade_Tutari=COALESCE(@T_Alis_Iade_Tutari,0)+COALESCE(@Alis_Iade_Tutari,0)
    
    
    DECLARE SatisIade CURSOR FOR SELECT SUM(GIRENMIKTAR),SUM(STOKDOVIZEDERI) FROM dbo.View_STOKHAREKETLERI Where MONTH(IRSALIYETARIHI)=@Gun  and StokGrubu=@grubu and (ISLEMKODU='FT_SatisIade' or ISLEMKODU='ST_SatisIade')
    OPEN SatisIade
    FETCH NEXT FROM SatisIade INTO @Satis_Iade_Miktar,@Satis_Iade_Tutari
    
    
    SET @T_Satis_Iade_Miktar=COALESCE(@T_Satis_Iade_Miktar,0)+COALESCE(@Satis_Iade_Miktar,0)
    SET @T_Satis_Iade_Tutari=COALESCE(@T_Satis_Iade_Tutari,0)+COALESCE(@Satis_Iade_Tutari,0)
    
    
    INSERT INTO @Aylik_Karlilik(Ay,Alis_Miktar,Satis_Miktar,Alis_Iade_Miktar,Satis_Iade_Miktar,Alis_Tutar,Satis_Tutar,Alis_Iade_Tutar,Satis_Iade_Tutar,Yil)
    	Select @Ay,@Alis_Miktar,@Satis_Miktar,@Alis_Iade_Miktar,@Satis_Iade_Miktar,@Alis_Tutari,@Satis_Tutari,@Alis_Iade_Tutari,@Satis_Iade_Tutari,(SELECT DATENAME(MM,GETDATE()))
    
    CLOSE Satis
    DEALLOCATE Satis
    CLOSE Alis
    DEALLOCATE Alis
    CLOSE SatisIade
    DEALLOCATE SatisIade
    CLOSE AlisIade
    DEALLOCATE AlisIade
    
    Set @Gun=@Gun+1
    END
    SET @ay='Toplam'
    INSERT INTO @Aylik_Karlilik(Ay,Alis_Miktar,Satis_Miktar,Alis_Iade_Miktar,Satis_Iade_Miktar,Alis_Tutar,Satis_Tutar,Alis_Iade_Tutar,Satis_Iade_Tutar,Yil)
    	Select @Ay,@T_Alis_Miktar,@T_Satis_Miktar,@T_Alis_Iade_Miktar,@T_Satis_Iade_Miktar,@T_Alis_Tutari,@T_Satis_Tutari,@T_Alis_Iade_Tutari,@T_Satis_Iade_Tutari,@Yilli
    
    RETURN
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$StokGrubunaHareketOzeti.md`</small>
