# __STOKKART_Insert

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Yeni stok WebteYayinla=1 ise __AKTARIM'a (Oncelik 9) 'ticimax' insert işi açar.

## Trigger bilgisi

- **Tablo:** [STOKKART](../tablolar/STOKKART.md)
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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 0c56920f72)"

    ````sql
    CREATE TRIGGER [dbo].[__STOKKART_Insert]
       ON  [dbo].[STOKKART] AFTER INSERT
       AS
    BEGIN
     SET NOCOUNT ON;
     DECLARE  @StokKart_ID int, @WebStokKart_ID int, @WebteYayinla bit, @StokKategori_FID int, @StokKategori2_FID int, @StokKategori3_FID  int
    select @StokKart_ID = StokKart_ID,@WebStokKart_ID = WebStokKart_ID, @WebteYayinla = WebteYayinla, @StokKategori_FID = StokKategori_FID, @StokKategori2_FID = StokKategori2_FID, @StokKategori3_FID = StokKategori3_FID from inserted with(nolock)
    if (@WebteYayinla = 1)
    begin
    	insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@StokKart_ID, 9, 'insert', 'ticimax')
    end
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__STOKKART_Insert.md`</small>
