# __BUTIKTAKIMDELETE

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Takım sipariş reçetesi satırı silinince toplamları günceller.

## Trigger bilgisi

- **Tablo:** [__SiparisDTTakimRct](../tablolar/__SiparisDTTakimRct.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [__REZERVSTOK](../tablolar/__REZERVSTOK.md)

## Okuduğu tablolar / view'lar

- [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) — kolonlar: `Satir, SiparisDT_FID, SiparisTakimDT_ID`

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 7a84140238)"

    ````sql
    
    CREATE TRIGGER [dbo].[__BUTIKTAKIMDELETE]
            ON  [dbo].[__SiparisDTTakimRct] AFTER DELETE
       AS
       BEGIN
       SET NOCOUNT ON;
    	DECLARE @SiparisDT_ID int, @SiparisTakimDT_ID int, @Satir varchar(20)
    	select @SiparisDT_ID=ins.SiparisDT_ID, @Satir=ins.Satir from deleted as ins with(nolock) where ins.AnaRct=1
    	select @SiparisTakimDT_ID=SiparisTakimDT_ID from SIPARISTAKIMDT with(nolock) where SiparisDT_FID=@SiparisDT_ID and Satir=@Satir
    	delete __REZERVSTOK with (readpast) where SiparisDT_FID=@SiparisDT_ID and SiparisTakimDT_FID=@SiparisTakimDT_ID
    	END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__BUTIKTAKIMDELETE.md`</small>
