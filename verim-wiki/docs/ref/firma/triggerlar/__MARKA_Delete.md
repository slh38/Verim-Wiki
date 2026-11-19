# __MARKA_Delete

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Marka (OZELLIST TURU='Stokkart_Markasi_FID') silinince bekleyen woo marka işlerini __AKTARIM'dan siler.

## Trigger bilgisi

- **Tablo:** [OZELLIST](../tablolar/OZELLIST.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [__AKTARIM](../tablolar/__AKTARIM.md)

## Okuduğu tablolar / view'lar

- [__MARKA](../tablolar/__MARKA.md) — kolonlar: `MarkId, OzelList_Id`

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 95d0a92c3b)"

    ````sql
    
    CREATE TRIGGER [dbo].[__MARKA_Delete]
            ON  [dbo].[OZELLIST] AFTER Delete
       AS
      BEGIN
     SET NOCOUNT ON;
     DECLARE  @OzelList_ID int, @TURU nvarchar(50), @MarkId int
    select @TURU = TURU, @OzelList_ID = OzelList_ID from deleted with(nolock)
    select @MarkId = MarkId from __MARKA with(nolock) where OzelList_Id = @OzelList_ID
    if @TURU = 'Stokkart_Markasi_FID'
    begin
    
    	if exists(select * from __AKTARIM with(nolock) where Kart_Id = @OzelList_ID and Oncelik = 1 and Tur = 'woo' and Durum = 'insert')
    	begin
    		delete __AKTARIM with (readpast) where Kart_Id = @OzelList_ID and Oncelik = 1 and Tur = 'woo' and Durum = 'insert'
    	end
    	if exists(select * from __AKTARIM with(nolock) where Kart_Id = @OzelList_ID and Oncelik = 1 and Tur = 'woo' and Durum = 'update')
    	begin
    		delete __AKTARIM with (readpast) where Kart_Id = @OzelList_ID and Oncelik = 1 and Tur = 'woo' and Durum = 'update'
    	end
    
    	end
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__MARKA_Delete.md`</small>
