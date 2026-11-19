# __FATURA_UPDATE

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> ACIKLAMA3'ü siparişe kopyalamak için yazılmış ama koşul hatası yüzünden HİÇ ÇALIŞMAYAN güncelleme trigger'ı.

## Trigger bilgisi

- **Tablo:** [FATURA](../tablolar/FATURA.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Açıklama

Koşulu `@ACIKLAMA3 != '' AND @ACIKLAMA3 IS NULL` — bir değer aynı anda hem boş olmayan hem NULL olamaz, bu yüzden gövde **asla çalışmaz**. Ölü kod; davranışa etkisi yok.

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash b9ff4c7dbe)"

    ````sql
    
    CREATE TRIGGER [dbo].[__FATURA_UPDATE]
            ON  [dbo].[FATURA] AFTER Update
       AS
    BEGIN
    SET NOCOUNT ON;
    	declare @Fatura_ID int, @ACIKLAMA3 nvarchar(100)
    	declare @ACIKLAMA3_eski nvarchar(100)
    	select @Fatura_ID = Fatura_ID, @ACIKLAMA3 = ACIKLAMA3 from inserted with(nolock)
    	select @ACIKLAMA3_eski = ACIKLAMA3 from deleted with(nolock)
    	if ((@ACIKLAMA3 != '' and @ACIKLAMA3 is null) and exists(select * from SIPARIS with(nolock) where Siparis_ID =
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
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__FATURA_UPDATE.md`</small>
