# FN$HesapOzeti

**Tür:** Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Muhasebe / e-Defter / Bilanço](../moduller/muhasebe.md) · **Belge durumu:** ✏️ taslak

> Bir hesabın (ön ek eşleşmesi) açılış satırı ve 12 ay için aylık borç/alacak ile yürüyen bakiyesi. Hatalı: @Yil yalnız ay adında kullanılır, MONTH(TARIH) filtresi yıl ayırmaz; ay adı dil/tarih biçimi ayarına bağlı ('01-m-yyyy' metni çevriliyor).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@Hesapkodu` | varchar(20) |  |
| 2 | `@Yil` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Ay` | varchar(20) | ✓ |  |
| 2 | `Borc` | decimal(18,6) | ✓ |  |
| 3 | `Alacak` | decimal(18,6) | ✓ |  |
| 4 | `Borc_Bakiye` | decimal(18,6) | ✓ |  |
| 5 | `Alacak_Bakiye` | decimal(18,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [MUHFISIDT](../tablolar/MUHFISIDT.md) — kolonlar: `ALACAK, BORC, HESAPKODU, ISLEMKODU, TARIH`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:20 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:49 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:42 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:50 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:14 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 67d90adb71)"

    ````sql
    CREATE Function [FN$HesapOzeti](@Hesapkodu as Varchar(20) ,@Yil as Integer)
     RETURNS @Aylik_Karlilik Table (Ay Varchar(20),Borc Decimal(18,6),Alacak Decimal(18,6),Borc_Bakiye Decimal(18,6),Alacak_Bakiye Decimal(18,6))
    BEGIN
    DECLARE
    	@Gun int,
    	@Gun2 int,
    	@Borc decimal(18,6),
    	@Alacak Decimal(18,6),
    	@Borc_Bakiye Decimal (18,6),
    	@Alacak_Bakiye Decimal (18,6),
    	@Bakiye Decimal (18,6),
    	@ay Varchar(20),
    	@Yilli Varchar(20),
    	@T_Borc Decimal(18,6),
    	@T_Alacak Decimal(18,6)
    
    SET @T_borc=0
    SET @T_Alacak=0
    
    SET @ay='Acilis'
    
    DECLARE Acilis CURSOR FOR SELECT SUM(BORC),SUM(ALACAK) FROM dbo.MUHFISIDT Where HESAPKODU LIKE @Hesapkodu+'%' and (ISLEMKODU='MH_AcilisFisi')
    OPEN Acilis
    FETCH NEXT FROM Acilis INTO @Borc,@Alacak
    
    SET @Bakiye=COALESCE(@Borc,0)-COALESCE(@Alacak,0)+COALESCE(@Bakiye,0)
    
    
    IF @Bakiye>0
    BEGIN
    	SET @Borc_Bakiye=@Bakiye
    	SET @Alacak_Bakiye=0
    END
    
    IF @Bakiye<0
    BEGIN
        SET @Borc_Bakiye=0
    	SET @Alacak_Bakiye=@Bakiye*-1
    END
    IF @Bakiye=0
    BEGIN
        SET @Borc_Bakiye=0
    	SET @Alacak_Bakiye=0
    END
    
    SET @T_Borc=COALESCE(@Borc,0)+@T_Borc
    SET @T_Alacak=COALESCE(@Alacak,0)+@T_Alacak
    
    INSERT INTO @Aylik_Karlilik(Ay,Borc,Alacak,Borc_Bakiye,Alacak_Bakiye)
    	Select @Ay,@Borc,@Alacak,@Borc_Bakiye,@Alacak_Bakiye
    
    CLOSE Acilis
    DEALLOCATE Acilis
    
    
    
    Set @Gun=1
    While @Gun<=12
    BEGIN
    
    SET @Yilli='01-'+CONVERT(Varchar(5),@Gun)+'-'+CONVERT(Varchar(4),@Yil)
    
    SET @ay=DATENAME(month,CONVERT(datetime,@Yilli))+' '+CONVERT(Varchar(4),@Yil)
    
    DECLARE Borclar CURSOR FOR SELECT SUM(BORC) FROM dbo.MUHFISIDT Where MONTH(TARIH)=@Gun  and HESAPKODU LIKE @Hesapkodu+'%'  and (ISLEMKODU<>'MH_AcilisFisi')
    OPEN Borclar
    FETCH NEXT FROM Borclar INTO @Borc
    
    DECLARE Alacaklar CURSOR FOR SELECT SUM(ALACAK) FROM dbo.MUHFISIDT Where MONTH(TARIH)=@Gun and HESAPKODU LIKE @Hesapkodu+'%'  and  (ISLEMKODU<>'MH_AcilisFisi')
    OPEN Alacaklar
    FETCH NEXT FROM Alacaklar INTO @Alacak
    
    SET @Bakiye=COALESCE(@Borc,0)-COALESCE(@Alacak,0)+COALESCE(@Bakiye,0)
    
    
    IF @Bakiye>0
    BEGIN
    	SET @Borc_Bakiye=@Bakiye
    	SET @Alacak_Bakiye=0
    END
    
    IF @Bakiye<0
    BEGIN
        SET @Borc_Bakiye=0
    	SET @Alacak_Bakiye=@Bakiye*-1
    END
    IF @Bakiye=0
    BEGIN
        SET @Borc_Bakiye=0
    	SET @Alacak_Bakiye=0
    END
    
    SET @T_Borc=COALESCE(@Borc,0)+@T_Borc
    SET @T_Alacak=COALESCE(@Alacak,0)+@T_Alacak
    
    INSERT INTO @Aylik_Karlilik(Ay,Borc,Alacak,Borc_Bakiye,Alacak_Bakiye)
    	Select @Ay,@Borc,@Alacak,@Borc_Bakiye,@Alacak_Bakiye
    
    CLOSE Borclar
    DEALLOCATE Borclar
    CLOSE Alacaklar
    DEALLOCATE Alacaklar
    Set @Gun=@Gun+1
    END
    --------- TOPLAMLAR -----------
    SET @ay='Toplam'
    
    INSERT INTO @Aylik_Karlilik(Ay,Borc,Alacak,Borc_Bakiye,Alacak_Bakiye)
    	Select @Ay,@T_Borc,@T_Alacak,@Borc_Bakiye,@Alacak_Bakiye
    
    
    
    RETURN
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$HesapOzeti.md`</small>
