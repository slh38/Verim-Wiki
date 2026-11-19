# __UretimeAitSiparisAdi

**Tür:** Skaler Fonksiyon · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 OZELKOD'dan ('<SiparisDT_ID>.<SATIR>') sipariş/takım satırının ürün adını döner.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 0 | `(dönüş)` | varchar(200) | OUTPUT |
| 1 | `@OZELKOD` | varchar(20) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `ACIKLAMA, SiparisDT_ID`
- [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) — kolonlar: `Satir, SiparisDT_FID, StokAdi`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:23 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:45 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:10 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:02 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 6e506f1b86)"

    ````sql
    CREATE FUNCTION [dbo].[__UretimeAitSiparisAdi]
    (
    	@OZELKOD varchar(20)
    )
    RETURNS varchar(200)
    AS
    BEGIN
    
    declare @SiparisDT_FID int, @Satir varchar(10), @StokAdi varchar(200)
    set @StokAdi=null
    
    
    IF( @OZELKOD not like 'E%' )
    BEGIN
    
    if(@OZELKOD like '%.0-%')
    	BEGIN
    
    		set @SiparisDT_FID = Convert(int, SUBSTRING(@OZELKOD, 1, CHARINDEX('.', @OZELKOD)-1))
    		set @Satir=''
    
    		select @StokAdi = SIPARISDT.ACIKLAMA from SIPARISDT where SIPARISDT.SiparisDT_ID = @SiparisDT_FID
    
    	END
    	ELSE
    	BEGIN
    		set @SiparisDT_FID = Convert(int, SUBSTRING(@OZELKOD, 1, CHARINDEX('.', @OZELKOD)-1))
    		set @Satir = SUBSTRING(@OZELKOD, CHARINDEX('.', @OZELKOD)+1,  LEN(@OZELKOD) - CHARINDEX('.', @OZELKOD))
    
    		select @StokAdi = SIPARISTAKIMDT.StokAdi from SIPARISTAKIMDT where SIPARISTAKIMDT.SiparisDT_FID = @SiparisDT_FID and SIPARISTAKIMDT.Satir = @Satir
    	END
    
    END
    	RETURN @StokAdi
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__UretimeAitSiparisAdi.md`</small>
