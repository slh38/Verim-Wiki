# __KATEGORI_Update

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Kategori değişince __AKTARIM'a 'ticimax' ve 'woo' update işi açar/yeniler.

## Trigger bilgisi

- **Tablo:** [STOKKATEGORI](../tablolar/STOKKATEGORI.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [__AKTARIM](../tablolar/__AKTARIM.md) — kolonlar: `Aktarim, Durum, Kart_Id, Oncelik, Tur`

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
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:57 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 5b6dcbee7e)"

    ````sql
    
    CREATE TRIGGER [dbo].[__KATEGORI_Update]
            ON  [dbo].[STOKKATEGORI] AFTER UPDATE
       AS
      BEGIN
     SET NOCOUNT ON;
     DECLARE  @StokKategori_ID int
    select @StokKategori_ID = StokKategori_ID from inserted with(nolock)
    
    if	not exists(select * from __AKTARIM with(nolock) where Oncelik = 2 and Durum = 'insert' and Tur = 'ticimax' and Kart_Id = @StokKategori_ID and Aktarim = 0)
    	begin
    		if not exists(select * from __AKTARIM with(nolock) where Oncelik = 2 and Durum = 'update' and Tur = 'ticimax' and Kart_Id = @StokKategori_ID)
    			begin
    				if not exists(select * from __AKTARIM with(nolock) where Oncelik = 2 and Durum = 'insert' and Tur = 'ticimax' and Kart_Id = @StokKategori_ID)
    					begin
    						insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@StokKategori_ID, 2, 'insert', 'ticimax')
    					end
    				else
    					BEGIN
    						insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@StokKategori_ID, 2, 'update', 'ticimax')
    					END
    			end
    		else
    			begin
    				update __AKTARIM with (readpast) set Aktarim = 0 where Oncelik = 2 and Durum = 'update' and Tur = 'ticimax' and Kart_Id = @StokKategori_ID
    			end
    	end
    
    	if	not exists(select * from __AKTARIM with(nolock) where Oncelik = 2 and Durum = 'insert' and Tur = 'woo' and Kart_Id = @StokKategori_ID and Aktarim = 0)
    	begin
    		if not exists(select * from __AKTARIM with(nolock) where Oncelik = 2 and Durum = 'update' and Tur = 'woo' and Kart_Id = @StokKategori_ID)
    			begin
    				if not exists(select * from __AKTARIM with(nolock) where Oncelik = 2 and Durum = 'insert' and Tur = 'woo' and Kart_Id = @StokKategori_ID)
    					begin
    						insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@StokKategori_ID, 2, 'insert', 'woo')
    					end
    				else
    					BEGIN
    						insert into __AKTARIM(Kart_Id, Oncelik, Durum, Tur) values(@StokKategori_ID, 2, 'update', 'woo')
    					END
    			end
    		else
    			begin
    				update __AKTARIM with (readpast) set Aktarim = 0 where Oncelik = 2 and Durum = 'update' and Tur = 'woo' and Kart_Id = @StokKategori_ID
    			end
    	end
    
    
    	END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__KATEGORI_Update.md`</small>
