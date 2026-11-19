# __ZAMANUPDATE

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 KULLANICIZAMANI INSTEAD OF UPDATE: güncellemeyi yutar.

## Trigger bilgisi

- **Tablo:** [KULLANICIZAMANI](../tablolar/KULLANICIZAMANI.md)
- **Olaylar:** UPDATE
- **Tür:** INSTEAD OF

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [KULLANICIZAMANI](../tablolar/KULLANICIZAMANI.md) — kolonlar: `CalismaSuresi`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | A | 2019-05-23 10:26:02 |
| SQL·test | sistem | **yok** | |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — SQL·tipis  (hash 7dd3239ab5)"

    ````sql
    
    
    
    
    CREATE TRIGGER [dbo].[__ZAMANUPDATE] ON  [dbo].[KULLANICIZAMANI]
    INSTEAD OF UPDATE
    AS
    BEGIN
    update KULLANICIZAMANI set CalismaSuresi=null where CalismaSuresi is null
    END
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/__ZAMANUPDATE.md`</small>
