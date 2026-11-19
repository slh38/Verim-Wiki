# __MARKA_Insert

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Yeni marka için __AKTARIM'a (Oncelik 1) 'ticimax' ve 'woo' insert işi açar.

## Trigger bilgisi

- **Tablo:** [OZELLIST](../tablolar/OZELLIST.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [__AKTARIM](../tablolar/__AKTARIM.md) — kolonlar: `Durum, Kart_Id, Oncelik, Tur`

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 86422edb7b)"

    ````sql
    
    CREATE TRIGGER [dbo].[__MARKA_Insert]
            ON  [dbo].[OZELLIST] AFTER INSERT
       AS
      BEGIN
     SET NOCOUNT ON;
     DECLARE  @OzelList_ID int, @TURU nvarchar(50)
    select @TURU = TURU, @OzelList_ID = OzelList_ID from inserted with(nolock)
    if @TURU = 'Stokkart_Markasi_FID'
    begin
    	insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@OzelList_ID, 1, 'insert', 'ticimax')
    	insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@OzelList_ID, 1, 'insert', 'woo')
    	end
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__MARKA_Insert.md`</small>
