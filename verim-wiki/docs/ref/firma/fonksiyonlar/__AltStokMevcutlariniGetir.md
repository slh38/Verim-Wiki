# __AltStokMevcutlariniGetir

**Tür:** Tablo Fonksiyonu · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Bir stoğun her depo için varyant (boyut1 × boyut2) mevcutlarını barkodlarıyla döndürür.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@StokKart_ID` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `DEPOKODU` | varchar(50) | ✓ |  |
| 2 | `DEPOADI` | varchar(200) | ✓ |  |
| 3 | `BOYUT1ADI` | varchar(100) | ✓ |  |
| 4 | `BOYUT2ADI` | varchar(100) | ✓ |  |
| 5 | `BOYUTBARKOD` | varchar(50) | ✓ |  |
| 6 | `TOPLAMGIREN` | decimal(18,6) | ✓ |  |
| 7 | `TOPLAMCIKAN` | decimal(18,6) | ✓ |  |
| 8 | `MEVCUT` | decimal(18,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [ALTSTOK](../tablolar/ALTSTOK.md) — kolonlar: `BOYUT1_FID, BOYUT2_FID, CIKANMIKTAR, Depolar_FID, GIRENMIKTAR, StokKart_FID`
- [ALTSTOKBOYUT1](../tablolar/ALTSTOKBOYUT1.md) — kolonlar: `AltStokBoyut1_ID, AltStokSablonu_FID, Tanim`
- [ALTSTOKBOYUT2](../tablolar/ALTSTOKBOYUT2.md) — kolonlar: `AltStokBoyut2_ID, AltStokSablonu_FID, Tanim`
- [BARKOD](../tablolar/BARKOD.md) — kolonlar: `BARKODU, BOYUT1_FID, BOYUT2_FID, StokKart_FID`
- [DEPOLAR](../tablolar/DEPOLAR.md) — kolonlar: `DEPOADI, DEPOKODU, Depolar_ID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `AltStokSablonu_FID, StokKart_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:31 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:03 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:22 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:44 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:09 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:02 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:40 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:17 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:41 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash b1fe46e4d1)"

    ````sql
    CREATE FUNCTION [dbo].[__AltStokMevcutlariniGetir]
    (
    	@StokKart_ID int
    )
    RETURNS @StokMiktar TABLE
    (
    	DEPOKODU varchar(50),
    	DEPOADI varchar(200),
    	BOYUT1ADI varchar(100),
    	BOYUT2ADI varchar(100),
    	BOYUTBARKOD varchar(50),
    	TOPLAMGIREN decimal(18, 6),
    	TOPLAMCIKAN decimal(18, 6),
    	MEVCUT decimal(18, 6)
    )
    AS
    BEGIN
    	DECLARE @Depolar_FID INT, @DEPOKODU varchar(50), @DEPOADI varchar(200)
    	DECLARE CRS_Depolar CURSOR FOR SELECT Depolar_ID, DEPOKODU, DEPOADI FROM DEPOLAR
    	OPEN CRS_Depolar
    	FETCH NEXT FROM CRS_Depolar INTO @Depolar_FID, @DEPOKODU, @DEPOADI
    	WHILE @@FETCH_STATUS = 0
    	BEGIN
    
    		DECLARE @Boyut1_FID INT, @TANIM1 varchar(50)
    		DECLARE CRS_Boyut1_FID CURSOR FOR SELECT ALTSTOKBOYUT1.AltStokBoyut1_ID, ALTSTOKBOYUT1.Tanim FROM ALTSTOKBOYUT1 WHERE ALTSTOKBOYUT1.AltStokSablonu_FID = (SELECT STOKKART.AltStokSablonu_FID FROM STOKKART WHERE STOKKART.StokKart_ID = @StokKart_ID)
    		OPEN CRS_Boyut1_FID
    		FETCH NEXT FROM CRS_Boyut1_FID INTO @Boyut1_FID, @TANIM1
    		WHILE @@FETCH_STATUS = 0
    		BEGIN
    
    			DECLARE @Boyut2_FID INT, @TANIM2 varchar(50)
    			DECLARE CRS_Boyut2_FID CURSOR FOR SELECT ALTSTOKBOYUT2.AltStokBoyut2_ID, ALTSTOKBOYUT2.Tanim FROM ALTSTOKBOYUT2 WHERE ALTSTOKBOYUT2.AltStokSablonu_FID = (SELECT STOKKART.AltStokSablonu_FID FROM STOKKART WHERE STOKKART.StokKart_ID = @StokKart_ID)
    			OPEN CRS_Boyut2_FID
    			FETCH NEXT FROM CRS_Boyut2_FID INTO @Boyut2_FID, @TANIM2
    			WHILE @@FETCH_STATUS = 0
    			BEGIN
    
    				insert into @StokMiktar(DEPOKODU, DEPOADI, BOYUT1ADI, BOYUT2ADI, BOYUTBARKOD, TOPLAMGIREN, TOPLAMCIKAN, MEVCUT)SELECT @DEPOKODU, @DEPOADI, @TANIM1, @TANIM2, (Select BARKOD.BARKODU from BARKOD where BARKOD.StokKart_FID = @StokKart_ID and BARKOD.BOYUT1_FID = @Boyut1_FID and BARKOD.BOYUT2_FID = @Boyut2_FID), ISNULL(SUM(GIRENMIKTAR), 0), ISNULL(SUM(CIKANMIKTAR), 0), (ISNULL(SUM(GIRENMIKTAR), 0) - ISNULL(SUM(CIKANMIKTAR), 0)) FROM ALTSTOK WHERE StokKart_FID = @StokKart_ID  and Depolar_FID = @Depolar_FID AND BOYUT1_FID = @Boyut1_FID AND BOYUT2_FID = @Boyut2_FID
    
    				FETCH NEXT FROM CRS_Boyut2_FID INTO @Boyut2_FID, @TANIM2
    			END
    			CLOSE CRS_Boyut2_FID
    			DEALLOCATE CRS_Boyut2_FID
    
    			FETCH NEXT FROM CRS_Boyut1_FID INTO @Boyut1_FID, @TANIM1
    		END
    		CLOSE CRS_Boyut1_FID
    		DEALLOCATE CRS_Boyut1_FID
    
    		FETCH NEXT FROM CRS_Depolar INTO @Depolar_FID, @DEPOKODU, @DEPOADI
    	END
    	CLOSE CRS_Depolar
    	DEALLOCATE CRS_Depolar
    return
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__AltStokMevcutlariniGetir.md`</small>
