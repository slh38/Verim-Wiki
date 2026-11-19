# __TY_STOKKART_UPDATE

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 __TY_STOK değişince (Aktif=1 ya da 1→0): insert gönderildiyse 'update' işi ekler, hiç insert yoksa insert ekler, ikisi de gönderildiyse update'i Aktarim=0 ile yeniden kuyruğa alır.

## Trigger bilgisi

- **Tablo:** [__TY_STOK](../tablolar/__TY_STOK.md)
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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 207da348a5)"

    ````sql
    
    CREATE TRIGGER [dbo].[__TY_STOKKART_UPDATE]
            ON  [dbo].[__TY_STOK] AFTER Update
       AS
       BEGIN
       SET NOCOUNT ON;
    	declare @StokKart_ID int, @TY_Aktif bit, @TY_Aktif_eski bit
    	select @StokKart_ID=StokKart_FID, @TY_Aktif=Aktif from inserted with(nolock)
    	select @TY_Aktif_eski = Aktif from deleted with(nolock)
    	if(@TY_Aktif=1 or (@TY_Aktif = 0 and @TY_Aktif_eski = 1) )
    		begin
    		if(exists(select * from __AKTARIM with(nolock) where Kart_Id=@StokKart_ID and Oncelik=0 and Durum='insert' and Tur='TRENDYOL' and Aktarim=1) and
    			(not exists(select * from __AKTARIM with(nolock) where Kart_Id=@StokKart_ID and Oncelik=0 and Durum='update' and Tur='TRENDYOL')))
    			begin
    				insert into __AKTARIM (Kart_Id, Oncelik, Durum, Tur)values(@StokKart_ID, 0, 'update', 'TRENDYOL')
    			end
    		else if(not exists(select * from __AKTARIM with(nolock) where Kart_Id=@StokKart_ID and Oncelik=0 and Durum='insert' and Tur='TRENDYOL'))
    			begin
    				insert into __AKTARIM (Kart_Id, Oncelik, Durum, Tur)values(@StokKart_ID, 0, 'insert', 'TRENDYOL')
    			end
    		else if((exists(select * from __AKTARIM with(nolock) where Kart_Id=@StokKart_ID and Oncelik=0 and Durum='insert' and Tur='TRENDYOL' and Aktarim=1)) and
    				(exists(select * from __AKTARIM with(nolock) where Kart_Id=@StokKart_ID and Oncelik=0 and Durum='update' and Tur='TRENDYOL' and Aktarim=1)))
    				begin
    					update __AKTARIM set Aktarim=0 where Kart_Id=@StokKart_ID and Oncelik=0 and Durum='update' and Tur='TRENDYOL'
    				end
    		end
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__TY_STOKKART_UPDATE.md`</small>
