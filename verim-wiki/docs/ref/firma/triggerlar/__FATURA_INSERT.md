# __FATURA_INSERT

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Yeni faturanın ACIKLAMA3 değerini, ilk satırının geldiği siparişin ACIKLAMA3 alanına kopyalar.

## Trigger bilgisi

- **Tablo:** [FATURA](../tablolar/FATURA.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Açıklama

Faturanın ilk satırının `SiparisDT_FID`'sinden siparişi bulur ve `SIPARIS.ACIKLAMA3 = FATURA.ACIKLAMA3` yapar (ACIKLAMA3 boş değilse).

**Not:** Trigger fatura INSERT anında çalışır; satırlar genelde sonra eklendiği için çoğu durumda sipariş bulunamaz ve etkisiz kalır.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SIPARIS](../tablolar/SIPARIS.md) — kolonlar: `ACIKLAMA3`

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `Fatura_FID, SiparisDT_FID`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `SiparisDT_ID, Siparis_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:48 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:23 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:57 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 820b4b915c)"

    ````sql
    
    CREATE TRIGGER [dbo].[__FATURA_INSERT]
       ON  [dbo].[FATURA]
       after INSERT
    AS
    BEGIN
    SET NOCOUNT ON;
    	declare @Fatura_ID int, @ACIKLAMA3 nvarchar(100)
    	select @Fatura_ID = Fatura_ID, @ACIKLAMA3 = ACIKLAMA3 from inserted with(nolock)
    	if ((@ACIKLAMA3 != '' and @ACIKLAMA3 is not null) and exists(select * from SIPARIS with(nolock) where Siparis_ID =
    	(select Siparis_FID from SIPARISDT with(nolock) where SiparisDT_ID =
    	(select top 1 SiparisDT_FID from FaturaDt with(nolock) where Fatura_FID= @Fatura_ID))))
    	begin
    		update SIPARIS with (readpast) set ACIKLAMA3 = @ACIKLAMA3  where Siparis_ID =
    		(select Siparis_FID from SIPARISDT with(nolock) where SiparisDT_ID =
    		(select top 1 SiparisDT_FID from FaturaDt with(nolock) where Fatura_FID= @Fatura_ID))
    	end
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__FATURA_INSERT.md`</small>
