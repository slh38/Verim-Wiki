# __FIYAT_Update_fiyatModuluicin

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Web/B2B carisine özel fiyat değişince __AKTARIM'a 'proticaret' işi açar (Altıntabak, V2).

## Trigger bilgisi

- **Tablo:** [FIYAT](../tablolar/FIYAT.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [__AKTARIM](../tablolar/__AKTARIM.md) — kolonlar: `Aktarim, Durum, Kart_Id, Oncelik, Tur`

## Okuduğu tablolar / view'lar

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `CariKart_ID, WebCarisi`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | **yok** | |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | **yok** | |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | **yok** | |
| Topt·V8 | toptan | **yok** | |
| eTic·Adım | eticaret | **yok** | |
| eTic·DBMob | eticaret | **yok** | |
| Ürt·Elitra | uretim | **yok** | |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | **yok** | |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — Rest·Altın, Rest·V2  (hash d6e02e3542)"

    ````sql
    CREATE TRIGGER [dbo].[__FIYAT_Update_fiyatModuluicin]
       ON  [dbo].[FIYAT] AFTER update
       AS
    BEGIN
     SET NOCOUNT ON;
     DECLARE  @cariKart_ID int, @WebStokKart_ID int, @WebCarisi bit
    select @cariKart_ID = CariKart_FID from inserted with(nolock)
    select @WebCarisi = WebCarisi from CARIKART with(nolock) where CariKart_ID=@cariKart_ID
    if ((@WebCarisi = 1))
    	begin
    		if((not exists(select * from __AKTARIM with(nolock) where Kart_Id = @cariKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'proticaret'))
    			and (exists(select * from __AKTARIM with(nolock) where Kart_Id = @cariKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'proticaret' and Aktarim=1)))
    			begin
    				insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@cariKart_ID, 0, 'update', 'proticaret')
    			end
    		else if((exists(select * from __AKTARIM with(nolock) where Kart_Id = @cariKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'proticaret' and Aktarim = 1))
    			and (exists(select * from __AKTARIM with(nolock) where Kart_Id = @cariKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'proticaret')))
    		begin
    			update __AKTARIM set Aktarim = 0 where Kart_Id = @cariKart_ID and Oncelik = 0 and Durum = 'update' and Tur = 'proticaret'
    		end
    		else if not exists(select * from __AKTARIM with(nolock) where Kart_Id = @cariKart_ID and Oncelik = 0 and Durum = 'insert' and Tur = 'proticaret')
    		begin
    			insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@cariKart_ID, 0, 'insert', 'proticaret')
    		end
    	end
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__FIYAT_Update_fiyatModuluicin.md`</small>
