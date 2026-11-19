# __REZERVDELETE

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Rezerv silinince sipariş satırını 'Bekliyor' yapar ve rezervi __REZERVSTOK_DEL'e arşivler.

## Trigger bilgisi

- **Tablo:** [__REZERVSTOK](../tablolar/__REZERVSTOK.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `DURUMKODU, DURUMU, WebTeklif_ID`
- [__REZERVSTOK_DEL](../tablolar/__REZERVSTOK_DEL.md) — kolonlar: `DeleteDateTime, RezervId, SiparisDT_FID, SiparisMiktari, SiparisTakimDT_FID, StokKart_FID, StokSevkMiktari, Stoktan, Tamamlandi, Uretilecek, UretilecekMiktar, UretimSevkMiktari, Uretimden`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:49 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:24 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:58 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 71d28891e6)"

    ````sql
    CREATE TRIGGER [dbo].[__REZERVDELETE]
       ON  [dbo].[__REZERVSTOK]
       AFTER delete
    AS
    BEGIN
    SET NOCOUNT ON;
    	Declare @SiparisDT_FID int
    	select @SiparisDT_FID = ins.SiparisDT_FID from deleted as ins with(nolock)
    
    	update SIPARISDT with (readpast) set WebTeklif_ID=0, DURUMKODU = 'SP_Bekliyor', DURUMU = 'Bekliyor'  where SiparisDT_ID= @SiparisDT_FID
    
    	insert into __REZERVSTOK_DEL ([RezervId], SiparisDT_FID, SiparisTakimDT_FID, StokKart_FID, Stoktan, Uretimden, Uretilecek, SiparisMiktari, StokSevkMiktari, UretimSevkMiktari, UretilecekMiktar, Tamamlandi, DeleteDateTime)(select[RezervId], SiparisDT_FID, SiparisTakimDT_FID, StokKart_FID, Stoktan, Uretimden, Uretilecek, SiparisMiktari, StokSevkMiktari, UretimSevkMiktari, UretilecekMiktar, Tamamlandi, GETDATE() from deleted with(nolock))
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__REZERVDELETE.md`</small>
