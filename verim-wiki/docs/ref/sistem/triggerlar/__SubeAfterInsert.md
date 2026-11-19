# __SubeAfterInsert

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 __SUBELER'e şube eklenince __YeniSubeAktarimOlustur'u çağırır (tek satır varsayar).

## Trigger bilgisi

- **Tablo:** [__SUBELER](../tablolar/__SUBELER.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

[__YeniSubeAktarimOlustur](../prosedurler/__YeniSubeAktarimOlustur.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | A | 2019-12-11 09:08:55 |
| SQL·test | sistem | **yok** | |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — SQL·tipis  (hash 8af22308f8)"

    ````sql
    
    CREATE TRIGGER [dbo].[__SubeAfterInsert]
    ON [dbo].[__SUBELER]
    AFTER INSERT
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    	DECLARE @YeniSubeId INT = (SELECT Sube_Id FROM inserted)
    
    	EXEC __YeniSubeAktarimOlustur @YeniSubeId
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/__SubeAfterInsert.md`</small>
