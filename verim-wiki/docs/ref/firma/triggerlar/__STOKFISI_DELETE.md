# __STOKFISI_DELETE

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Fişi (sayım, fire, üretim, transfer, devir fişleri)](../moduller/stokfisi.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Silinen üretim fişinin __URETIM bağını ve ilgili sevkiyat barkodlarını, sair fişin __DEPOTRANSFER bağını temizler.

## Trigger bilgisi

- **Tablo:** [STOKFISI](../tablolar/STOKFISI.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md)
- [__DEPOTRANSFER](../tablolar/__DEPOTRANSFER.md) — kolonlar: `CikisFisi_FID, GirisFisi_FID`
- [__URETIM](../tablolar/__URETIM.md) — kolonlar: `CikisStokFisi_FID, GirisStokFisi_FID`

## Okuduğu tablolar / view'lar

- [__TABLOSEVKBARKOD](../tablolar/__TABLOSEVKBARKOD.md) — kolonlar: `SevkiyatBarkod_FID, TabloDT_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:34 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:06 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:13 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:50 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:24 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:59 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 21f340d7a7)"

    ````sql
    
    CREATE TRIGGER [dbo].[__STOKFISI_DELETE]
       ON  [dbo].[STOKFISI]
       AFTER DELETE
    AS
    BEGIN
    SET NOCOUNT ON;
    DECLARE @deletedIslemkodu varchar(25), @deletedStokFisi_ID int;
    declare @irsaliye_FID int
    
    set @irsaliye_FID=-1
    
    SELECT @deletedStokFisi_ID = StokFisi_ID, @deletedIslemkodu = Islemkodu, @irsaliye_FID = ISNULL(Irsaliye_FID, -1) FROM deleted with(nolock)
    
    
    IF( @irsaliye_FID=-1)
    BEGIN
    
    IF @deletedIslemkodu = 'ST_UretimGiris'
    BEGIN
    	delete SEVKIYATBARKOD where SevkiyatBarkod_ID in (select __TABLOSEVKBARKOD.SevkiyatBarkod_FID from __TABLOSEVKBARKOD where __TABLOSEVKBARKOD.TabloDT_FID = (Select __URETIM.Uretim_ID from __URETIM Where __URETIM.GirisStokFisi_FID = @deletedStokFisi_ID) and SevkEdildi=0)
    
    	Update __URETIM with (readpast) SET GirisStokFisi_FID  = null Where __URETIM.GirisStokFisi_FID = @deletedStokFisi_ID;
    END
    IF @deletedIslemkodu = 'ST_UretimCikis'
    BEGIN
    delete SEVKIYATBARKOD where SevkiyatBarkod_ID in (select __TABLOSEVKBARKOD.SevkiyatBarkod_FID from __TABLOSEVKBARKOD where __TABLOSEVKBARKOD.TabloDT_FID = (Select __URETIM.Uretim_ID from __URETIM Where __URETIM.CikisStokFisi_FID = @deletedStokFisi_ID) and SevkEdildi=0)
    
    	Update __URETIM with (readpast) SET CikisStokFisi_FID  = null  Where __URETIM.CikisStokFisi_FID = @deletedStokFisi_ID;
    END
    IF @deletedIslemkodu = 'ST_SairGiris'
    BEGIN
    	update __DEPOTRANSFER set GirisFisi_FID=null where GirisFisi_FID = @deletedStokFisi_ID
    END
    ELSE IF @deletedIslemkodu = 'ST_SairCikis'
    BEGIN
    	update __DEPOTRANSFER set CikisFisi_FID=null where CikisFisi_FID = @deletedStokFisi_ID
    END
    
    END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__STOKFISI_DELETE.md`</small>
