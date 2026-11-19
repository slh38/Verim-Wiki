# __GeraPOSHuginBankaEsitle

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Hugin POS banka listesindeki bankalar için BANKAKART (POS'lu) kayıtları açar ve __HUGINBANKALISTESI.BankaKart_FID ile eşler.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [BANKAKART](../tablolar/BANKAKART.md) — kolonlar: `BANKA, HESAPADI, IBANNO, PARABIRIMI, POSVAR, SanalPosHesap_FID`
- [__HUGINBANKALISTESI](../tablolar/__HUGINBANKALISTESI.md) — kolonlar: `BankaKart_FID`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:24 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:46 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:03 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:43 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:19 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:49 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:42 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash ae6db0f0d6)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__GeraPOSHuginBankaEsitle]
    AS
    BEGIN
    
    	---------- TANIMLAMALAR
    	DECLARE @HuginPOS TABLE
    	(
    		ID INT IDENTITY,
    		Banka_ID INT,
    		Banka_Adi VARCHAR(150),
    		Banka_Kodu VARCHAR(5)
    	)
    	DECLARE @Say INT = 1
    	-------------------
    
    	---------- ISLEMLER
    	INSERT INTO @HuginPOS SELECT Bank_ID, BankaAdi, BankaKodu FROM __HUGINBANKALISTESI
    
    	WHILE ((SELECT COUNT(ID) FROM @HuginPOS) > 0)
    	BEGIN
    		IF((SELECT COUNT(BankaKart_ID) FROM BANKAKART WHERE HESAPNO = (SELECT Banka_Kodu FROM @HuginPOS WHERE ID = @Say)) = 0)
    		BEGIN
    			INSERT INTO BANKAKART (BANKA, HESAPADI, PARABIRIMI, POSVAR, IBANNO, SanalPosHesap_FID) VALUES (
    			(SELECT Banka_Adi FROM @HuginPOS WHERE ID = @Say),
    			(SELECT Banka_Adi FROM @HuginPOS WHERE ID = @Say),
    			('TL'),
    			(0),
    			(SELECT Banka_Kodu FROM @HuginPOS WHERE ID = @Say),
    			(SELECT Banka_ID FROM @HuginPOS WHERE ID = @Say))
    
    			DECLARE @BankaKartID INT = (SELECT SCOPE_IDENTITY())
    
    			UPDATE __HUGINBANKALISTESI SET BankaKart_FID = @BankaKartID WHERE Bank_ID = (SELECT TOP 1 Bank_ID FROM @HuginPOS)
    		END
    
    		DELETE @HuginPOS WHERE ID = @Say
    		SET @Say = @Say + 1
    	END
    	-------------------
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__GeraPOSHuginBankaEsitle.md`</small>
