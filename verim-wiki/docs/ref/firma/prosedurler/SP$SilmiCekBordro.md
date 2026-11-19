# SP$SilmiCekBordro

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Bordro silinebilir mi (CanDelete) kontrolü. Hatalı: imleç filtresiz tüm CEKBORDRODT'yi dolaşır, sonuç yalnız bir satırın bayrağına dayanır.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@CekBordro_ID` | int |  |
| 2 | `@sonuc` | bit | OUTPUT |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [CEKBORDRODT](../tablolar/CEKBORDRODT.md) — kolonlar: `CanDelete, CekBordro_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:16 |
| Rest·Altın | restoran | A | 2020-08-21 13:36:20 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:37 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 8c96791e9c)"

    ````sql
    
    CREATE PROC dbo.[SP$SilmiCekBordro]
    (
    	@CekBordro_ID int,
    	@sonuc bit OUTPUT
    )
    AS
    
    BEGIN
    DECLARE @sonuc_bit bit
    
    SET @sonuc_bit = 0
    
    DECLARE @xID INT
    DECLARE BAKILACAKLAR CURSOR FOR SELECT @CekBordro_ID FROM CEKBORDRODT
    OPEN BAKILACAKLAR
    FETCH NEXT FROM BAKILACAKLAR INTO @xID
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    	SELECT @sonuc_bit = CanDelete FROM CEKBORDRODT WHERE CekBordro_FID = @xID
    	IF @sonuc_bit = 0
    		break
    	FETCH NEXT FROM BAKILACAKLAR INTO  @xID
    END
    CLOSE BAKILACAKLAR
    DEALLOCATE BAKILACAKLAR
    
    SET @sonuc = @sonuc_bit
    
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$SilmiCekBordro.md`</small>
