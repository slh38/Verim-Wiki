# __SEPET_DELETE

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Silinen sepet satırlarını __SEPET_DEL'e kopyalar (sepet arşivi).

## Trigger bilgisi

- **Tablo:** [__SEPET](../tablolar/__SEPET.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [__SEPET_DEL](../tablolar/__SEPET_DEL.md) — kolonlar: `BirimFiyati, Kullanici_FID, Masa_FID, Miktar, Sepet_ID, StokKart_FID`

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash df56a5020c)"

    ````sql
    
    CREATE TRIGGER [dbo].[__SEPET_DELETE]
    ON [dbo].[__SEPET]
    AFTER DELETE
    AS
    BEGIN
        SET NOCOUNT ON;
    
    	INSERT INTO [dbo].[__SEPET_DEL]
               ([Sepet_ID]
               ,[Kullanici_FID]
               ,[Masa_FID]
               ,[StokKart_FID]
               ,[Miktar]
               ,[BirimFiyati])
    		   (select
    		    deleted.[Sepet_ID]
               ,deleted.[Kullanici_FID]
               ,deleted.[Masa_FID]
               ,deleted.[StokKart_FID]
               ,deleted.[Miktar]
               ,deleted.[BirimFiyati] from deleted)
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SEPET_DELETE.md`</small>
