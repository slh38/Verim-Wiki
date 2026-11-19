# __J_IRSALIYE_DELETE

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [İrsaliye](../moduller/irsaliye.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Silinen irsaliyeye bağlı stok fişlerini satır satır siler (READPAST'li WHILE döngüsü — kilitte sonsuz döngü riski).

## Trigger bilgisi

- **Tablo:** [IRSALIYE](../tablolar/IRSALIYE.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKFISI](../tablolar/STOKFISI.md)
- [STOKFISIDT](../tablolar/STOKFISIDT.md)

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
| Rest·V2 | restoran | A | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:49 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:24 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:57 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash c4f1e50adc)"

    ````sql
    
    CREATE TRIGGER [dbo].[__J_IRSALIYE_DELETE]
       ON  [dbo].[IRSALIYE]
       AFTER DELETE
    AS
    BEGIN
     SET NOCOUNT ON;
     DECLARE  @irsaliye_Id int, @stokFisi_FID int
    select @irsaliye_Id = Irsaliye_ID from deleted with(nolock)
    while((select COUNT(*) from STOKFISI with(nolock) where Irsaliye_FID = @irsaliye_Id)>0)
    BEGIN
    select @stokFisi_FID = StokFisi_ID from STOKFISI with(nolock) where Irsaliye_FID = @irsaliye_Id
    declare @stokFisiDT_ID int
    declare cursorSdtIrsaliye cursor for select StokFisiDT_ID from STOKFISIDT with(nolock) where StokFisi_FID = @stokFisi_FID
    open cursorSdtIrsaliye
    Fetch next from cursorSdtIrsaliye into @stokFisiDT_ID
    while @@FETCH_STATUS = 0
    BEGIN
    delete STOKFISIDT with (readpast) where StokFisiDT_ID = @stokFisiDT_ID
    Fetch next from cursorSdtIrsaliye into @stokFisiDT_ID
    END
    close cursorSdtIrsaliye
    deallocate cursorSdtIrsaliye
    delete STOKFISI with (readpast) where StokFisi_ID = @stokFisi_FID
    END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__J_IRSALIYE_DELETE.md`</small>
