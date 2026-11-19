# FN$MasrafHareketOzeti

**Tür:** Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Bir kartın yıl içinde aylık alış/satış/iade miktar ve tutar özeti.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@id` | int |  |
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

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [View_STOKHAREKETLERI](../viewler/View_STOKHAREKETLERI.md) — kolonlar: `CIKANMIKTAR, GIRENMIKTAR, IRSALIYETARIHI, ISLEMKODU, IndMasHiz_FID, STOKDOVIZEDERI`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:19 |
| Rest·Altın | restoran | A | 2020-08-21 13:36:21 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:38 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:55 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:49 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash d990f4720a)"

    ````sql
    CREATE Function dbo.[FN$MasrafHareketOzeti](@id as Integer ,@Yil as Integer)
     RETURNS @Aylik_Karlilik Table (Ay Varchar(20),Alis_Miktar Decimal(18,6),Satis_Miktar Decimal(18,6),Alis_Iade_Miktar Decimal(18,6),Satis_Iade_Miktar Decimal(18,6),Alis_Tutar Decimal(18,6),Satis_Tutar Decimal(18,6),Alis_Iade_Tutar Decimal(18,6),Satis_Iade_Tutar Decimal(18,6))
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
    SET @Yilli='01-'+CONVERT(Varchar(5),@Gun)+'-'+CONVERT(Varchar(4),@Yil)
    
    SET @ay=DATENAME(MM,CONVERT(datetime,@Yilli))+' '+CONVERT(Varchar(4),@Yil)
    
    DECLARE Alis CURSOR FOR SELECT SUM(GIRENMIKTAR),SUM(STOKDOVIZEDERI) FROM dbo.View_STOKHAREKETLERI Where MONTH(IRSALIYETARIHI)=@Gun  and IndMasHiz_FID=@id and (ISLEMKODU='FT_Alis' or ISLEMKODU='ST_Alis')
    OPEN Alis
    FETCH NEXT FROM Alis INTO @Alis_Miktar,@Alis_Tutari
    
    SET @T_Alis_Miktar=COALESCE(@T_Alis_Miktar,0)+COALESCE(@Alis_Miktar,0)
    SET @T_Alis_Tutari=COALESCE(@T_Alis_Tutari,0)+COALESCE(@Alis_Tutari,0)
    
    DECLARE Satis CURSOR FOR SELECT SUM(CIKANMIKTAR),SUM(STOKDOVIZEDERI) FROM dbo.View_STOKHAREKETLERI Where MONTH(IRSALIYETARIHI)=@Gun  and IndMasHiz_FID=@id and (ISLEMKODU='FT_Satis' or ISLEMKODU='ST_Satis')
    OPEN Satis
    FETCH NEXT FROM Satis INTO @Satis_Miktar,@Satis_Tutari
    
    SET @T_Satis_Miktar=COALESCE(@T_Satis_Miktar,0)+COALESCE(@Satis_Miktar,0)
    SET @T_Satis_Tutari=COALESCE(@T_Satis_Tutari,0)+COALESCE(@Satis_Tutari,0)
    
    DECLARE AlisIade CURSOR FOR SELECT SUM(CIKANMIKTAR),SUM(STOKDOVIZEDERI) FROM dbo.View_STOKHAREKETLERI Where MONTH(IRSALIYETARIHI)=@Gun  and IndMasHiz_FID=@id and (ISLEMKODU='FT_AlisIade' or ISLEMKODU='ST_AlisIade')
    OPEN AlisIAde
    FETCH NEXT FROM AlisIade INTO @Alis_IAde_Miktar,@Alis_Iade_Tutari
    
    
    SET @T_Alis_Iade_Miktar=COALESCE(@T_Alis_Iade_Miktar,0)+COALESCE(@Alis_Iade_Miktar,0)
    SET @T_Alis_Iade_Tutari=COALESCE(@T_Alis_Iade_Tutari,0)+COALESCE(@Alis_Iade_Tutari,0)
    
    
    DECLARE SatisIade CURSOR FOR SELECT SUM(GIRENMIKTAR),SUM(STOKDOVIZEDERI) FROM dbo.View_STOKHAREKETLERI Where MONTH(IRSALIYETARIHI)=@Gun  and IndMasHiz_FID=@id and (ISLEMKODU='FT_SatisIade' or ISLEMKODU='ST_SatisIade')
    OPEN SatisIade
    FETCH NEXT FROM SatisIade INTO @Satis_Iade_Miktar,@Satis_Iade_Tutari
    
    
    SET @T_Satis_Iade_Miktar=COALESCE(@T_Satis_Iade_Miktar,0)+COALESCE(@Satis_Iade_Miktar,0)
    SET @T_Satis_Iade_Tutari=COALESCE(@T_Satis_Iade_Tutari,0)+COALESCE(@Satis_Iade_Tutari,0)
    
    
    INSERT INTO @Aylik_Karlilik(Ay,Alis_Miktar,Satis_Miktar,Alis_Iade_Miktar,Satis_Iade_Miktar,Alis_Tutar,Satis_Tutar,Alis_Iade_Tutar,Satis_Iade_Tutar)
    	Select @Ay,@Alis_Miktar,@Satis_Miktar,@Alis_Iade_Miktar,@Satis_Iade_Miktar,@Alis_Tutari,@Satis_Tutari,@Alis_Iade_Tutari,@Satis_Iade_Tutari
    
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
    INSERT INTO @Aylik_Karlilik(Ay,Alis_Miktar,Satis_Miktar,Alis_Iade_Miktar,Satis_Iade_Miktar,Alis_Tutar,Satis_Tutar,Alis_Iade_Tutar,Satis_Iade_Tutar)
    	Select @Ay,@T_Alis_Miktar,@T_Satis_Miktar,@T_Alis_Iade_Miktar,@T_Satis_Iade_Miktar,@T_Alis_Tutari,@T_Satis_Tutari,@T_Alis_Iade_Tutari,@T_Satis_Iade_Tutari
    
    RETURN
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$MasrafHareketOzeti.md`</small>
