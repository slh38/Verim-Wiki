# __EPTT_STOK_UPDATE

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 __EPTT_STOK değişince __AKTARIM'a 'EPTT' insert/update işi düşürür (Trendyol trigger'ı ile aynı kalıp).

## Trigger bilgisi

- **Tablo:** [__EPTT_STOK](../tablolar/__EPTT_STOK.md)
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
| eTic·V21 | eticaret | A | 2026-10-20 07:38:34 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:06 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:27 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:13 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:06 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:50 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:25 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:59 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:45 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 002174d1f1)"

    ````sql
    CREATE TRIGGER [dbo].[__EPTT_STOK_UPDATE]
            ON  [dbo].[__EPTT_STOK] AFTER Update
       AS
      BEGIN
      SET NOCOUNT ON;
    	declare @StokKart_ID int, @Eptt_Aktif bit, @Eptt_Aktif_Eski bit
    	select @StokKart_ID=StokKart_FID, @Eptt_Aktif=UrunDurumu from inserted
    	select @Eptt_Aktif_Eski = UrunDurumu from deleted
    	if(@Eptt_Aktif=1 or (@Eptt_Aktif = 0 and @Eptt_Aktif_Eski = 1) )
    		begin
    		if(exists(select * from __AKTARIM where Kart_Id=@StokKart_ID and Oncelik=0 and Durum='insert' and Tur='EPTT' and Aktarim=1) and
    			(not exists(select * from __AKTARIM where Kart_Id=@StokKart_ID and Oncelik=0 and Durum='update' and Tur='EPTT')))
    			begin
    				insert into __AKTARIM (Kart_Id, Oncelik, Durum, Tur)values(@StokKart_ID, 0, 'update', 'EPTT')
    			end
    		else if(not exists(select * from __AKTARIM where Kart_Id=@StokKart_ID and Oncelik=0 and Durum='insert' and Tur='EPTT'))
    			begin
    				insert into __AKTARIM (Kart_Id, Oncelik, Durum, Tur)values(@StokKart_ID, 0, 'insert', 'EPTT')
    			end
    		else if((exists(select * from __AKTARIM where Kart_Id=@StokKart_ID and Oncelik=0 and Durum='insert' and Tur='EPTT' and Aktarim=1)) and
    				(exists(select * from __AKTARIM where Kart_Id=@StokKart_ID and Oncelik=0 and Durum='update' and Tur='EPTT' and Aktarim=1)))
    				begin
    					update __AKTARIM set Aktarim=0 where Kart_Id=@StokKart_ID and Oncelik=0 and Durum='update' and Tur='EPTT'
    				end
    		end
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__EPTT_STOK_UPDATE.md`</small>
