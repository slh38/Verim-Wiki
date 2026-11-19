# __STOKKART_Delete

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Stok silinince __AKTARIM işlerini ve tüm pazar yeri eşleştirme kayıtlarını (__TY_STOK, __HB_STOK, __N11_STOK, __AMAZONSTOK, …) siler.

## Trigger bilgisi

- **Tablo:** [STOKKART](../tablolar/STOKKART.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [__AKTARIM](../tablolar/__AKTARIM.md)
- [__AMAZONSTOK](../tablolar/__AMAZONSTOK.md)
- [__CICEKSEPETISTOK](../tablolar/__CICEKSEPETISTOK.md)
- [__EPTT_STOK](../tablolar/__EPTT_STOK.md)
- [__HB_STOK](../tablolar/__HB_STOK.md)
- [__IDEFIX_STOK](../tablolar/__IDEFIX_STOK.md)
- [__MODANISA_STOK](../tablolar/__MODANISA_STOK.md)
- [__N11_STOK](../tablolar/__N11_STOK.md)
- [__PAZARAMA_STOK](../tablolar/__PAZARAMA_STOK.md)
- [__SEFAMERVE_STOK](../tablolar/__SEFAMERVE_STOK.md)
- [__TICIMAXSTOK](../tablolar/__TICIMAXSTOK.md)
- [__TY_STOK](../tablolar/__TY_STOK.md)

## Okuduğu tablolar / view'lar

—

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 5af6304d64)"

    ````sql
    
    	CREATE TRIGGER __STOKKART_Delete
       ON  STOKKART
       AFTER DELETE
    AS
    BEGIN
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT ON;
    	DECLARE  @StokKart_ID int
    	select @StokKart_ID = StokKart_ID from deleted with(nolock)
    	delete __AKTARIM where (Kart_Id=@StokKart_ID and Tur='ticimax' and Oncelik=9) or (Kart_Id=@StokKart_ID and Tur!='ticimax')
    	delete __AMAZONSTOK where StokKart_FID = @StokKart_ID
    	delete __CICEKSEPETISTOK where StokKart_FID = @StokKart_ID
    	delete __EPTT_STOK where StokKart_FID = @StokKart_ID
    	delete __HB_STOK where StokKart_ID = @StokKart_ID
    	delete __IDEFIX_STOK where StokKart_FID = @StokKart_ID
    	delete __MODANISA_STOK where StokKart_FID = @StokKart_ID
    	delete __N11_STOK where StokKart_ID = @StokKart_ID
    	delete __PAZARAMA_STOK where StokKart_FID = @StokKart_ID
    	delete __SEFAMERVE_STOK where StokKart_FID = @StokKart_ID
    	delete __TICIMAXSTOK where StokKart_FID = @StokKart_ID
    	delete __TY_STOK where StokKart_FID = @StokKart_ID
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__STOKKART_Delete.md`</small>
