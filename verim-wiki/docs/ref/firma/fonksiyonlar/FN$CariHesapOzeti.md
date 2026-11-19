# FN$CariHesapOzeti

**Tür:** Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Cari Hesap / Adres / Plasiyer / Risk](../moduller/cari.md) · **Belge durumu:** ✏️ taslak

> Bir carinin seçilen yıl için aylık borç/alacak ve bakiye özeti (CARIEXTR + çek bordrosu).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@id` | int |  |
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

- [CARIEXTR](../viewler/CARIEXTR.md) — kolonlar: `CariKart_FID, DOVIZALACAK, DOVIZBORC, ISLEMKODU, TARIH`
- [CEKBORDRO](../tablolar/CEKBORDRO.md) — kolonlar: `CariKart_FID, DOVIZALACAK, DOVIZBORC, ISLEMKODU`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:17 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:50 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 6e3dc70d11)"

    ````sql
    CREATE Function [FN$CariHesapOzeti](@id as Integer ,@Yil as Integer)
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
    
    DECLARE Acilis CURSOR FOR SELECT SUM(DOVIZBORC),SUM(DOVIZALACAK) FROM dbo.CARIEXTR Where CariKart_FID=@id and (ISLEMKODU='CR_AcilisKarti')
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
    
    --SET @ay=DATENAME(MM,CONVERT(datetime,@Yilli))+' '+CONVERT(Varchar(4),@Yil)
    IF @Gun=1 SET @ay='Ocak' +' '+CONVERT(Varchar(4),@Yil);
    IF @Gun=2 SET @ay='Şubat' +' '+CONVERT(Varchar(4),@Yil);
    IF @Gun=3 SET @ay='Mart' +' '+CONVERT(Varchar(4),@Yil);
    IF @Gun=4 SET @ay='Nisan' +' '+CONVERT(Varchar(4),@Yil);
    IF @Gun=5 SET @ay='Mayıs' +' '+CONVERT(Varchar(4),@Yil);
    IF @Gun=6 SET @ay='Haziran' +' '+CONVERT(Varchar(4),@Yil);
    IF @Gun=7 SET @ay='Temmuz' +' '+CONVERT(Varchar(4),@Yil);
    IF @Gun=8 SET @ay='Ağustos' +' '+CONVERT(Varchar(4),@Yil);
    IF @Gun=9 SET @ay='Eylül' +' '+CONVERT(Varchar(4),@Yil);
    IF @Gun=10 SET @ay='Ekim' +' '+CONVERT(Varchar(4),@Yil);
    IF @Gun=11 SET @ay='Kasım' +' '+CONVERT(Varchar(4),@Yil);
    IF @Gun=12 SET @ay='Aralık' +' '+CONVERT(Varchar(4),@Yil);
    DECLARE Borclar CURSOR FOR SELECT SUM(DOVIZBORC) FROM dbo.CARIEXTR Where MONTH(TARIH)=@Gun  and CariKart_FID=@id and (ISLEMKODU<>'CR_AcilisKarti')
    OPEN Borclar
    FETCH NEXT FROM Borclar INTO @Borc
    
    DECLARE Alacaklar CURSOR FOR SELECT SUM(DOVIZALACAK) FROM dbo.CARIEXTR Where MONTH(TARIH)=@Gun and CariKart_FID=@id and  (ISLEMKODU<>'CR_AcilisKarti')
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
    
    ---- ÇEKLER -------
    SET @Bakiye=0
    SET @ay='Çekler'
    
    DECLARE Cekler CURSOR FOR SELECT SUM(DOVIZALACAK) FROM dbo.CEKBORDRO Where CariKart_FID=@id and (ISLEMKODU='CK_CekGiris')
    OPEN Cekler
    FETCH NEXT FROM Cekler INTO @Alacak
    
    CLOSE Cekler
    DEALLOCATE Cekler
    
    DECLARE Cekler CURSOR FOR SELECT SUM(DOVIZBORC) FROM dbo.CEKBORDRO Where CariKart_FID=@id and (ISLEMKODU='CK_CekCikisCH' )
    OPEN Cekler
    FETCH NEXT FROM Cekler INTO @Borc
    
    CLOSE Cekler
    DEALLOCATE Cekler
    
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
    
    INSERT INTO @Aylik_Karlilik(Ay,Borc,Alacak,Borc_Bakiye,Alacak_Bakiye)
    	Select @Ay,@Borc,@Alacak,@Borc_Bakiye,@Alacak_Bakiye
    
    ---- SENETLER -------
    SET @Bakiye=0
    SET @ay='Senetler'
    
    DECLARE Cekler CURSOR FOR SELECT SUM(DOVIZALACAK) FROM dbo.CEKBORDRO Where CariKart_FID=@id and (ISLEMKODU='CK_SenetGiris')
    OPEN Cekler
    FETCH NEXT FROM Cekler INTO @Alacak
    
    CLOSE Cekler
    DEALLOCATE Cekler
    
    DECLARE Cekler CURSOR FOR SELECT SUM(DOVIZBORC) FROM dbo.CEKBORDRO Where CariKart_FID=@id and (ISLEMKODU='CK_SenetCikisCH' )
    OPEN Cekler
    FETCH NEXT FROM Cekler INTO @Borc
    
    CLOSE Cekler
    DEALLOCATE Cekler
    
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
    
    INSERT INTO @Aylik_Karlilik(Ay,Borc,Alacak,Borc_Bakiye,Alacak_Bakiye)
    	Select @Ay,@Borc,@Alacak,@Borc_Bakiye,@Alacak_Bakiye
    
    
    
    RETURN
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$CariHesapOzeti.md`</small>
