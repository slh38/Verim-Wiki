# __N11_STOKKART_UPDATE

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 __N11_STOK değişince __AKTARIM'a 'n11' insert/update işi düşürür. Yalnız 1. mağazanın aktifliğine (N11_Aktif) bakar; N11_Aktif_2 değişikliği kuyruğa düşmez.

## Trigger bilgisi

- **Tablo:** [__N11_STOK](../tablolar/__N11_STOK.md)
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
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:58 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 3c175d77db)"

    ````sql
    
    CREATE TRIGGER [dbo].[__N11_STOKKART_UPDATE]
            ON  [dbo].[__N11_STOK] AFTER UPDATE
       AS
      BEGIN
      SET NOCOUNT ON;
    	declare @StokKart_ID int, @N11_Aktif bit, @N11_Aktif_eski bit
    	select @StokKart_ID=StokKart_ID, @N11_Aktif=N11_Aktif from inserted with(nolock)
    	select @N11_Aktif_eski = N11_Aktif from deleted with(nolock)
    	if(@N11_Aktif=1 or (@N11_Aktif = 0 and @N11_Aktif_eski = 1))
    		begin
    		if(exists(select * from __AKTARIM with(nolock) where Kart_Id=@StokKart_ID and Oncelik=0 and Durum='insert' and Tur='n11' and Aktarim=1) and
    			(not exists(select * from __AKTARIM with(nolock) where Kart_Id=@StokKart_ID and Oncelik=0 and Durum='update' and Tur='n11')))
    			begin
    				insert into __AKTARIM (Kart_Id, Oncelik, Durum, Tur)values(@StokKart_ID, 0, 'update', 'n11')
    			end
    		else if(not exists(select * from __AKTARIM with(nolock) where Kart_Id=@StokKart_ID and Oncelik=0 and Durum='insert' and Tur='n11'))
    			begin
    				insert into __AKTARIM (Kart_Id, Oncelik, Durum, Tur)values(@StokKart_ID, 0, 'insert', 'n11')
    			end
    		else if((exists(select * from __AKTARIM with(nolock) where Kart_Id=@StokKart_ID and Oncelik=0 and Durum='insert' and Tur='n11' and Aktarim=1)) and
    				(exists(select * from __AKTARIM with(nolock) where Kart_Id=@StokKart_ID and Oncelik=0 and Durum='update' and Tur='n11' and Aktarim=1)))
    				begin
    					update __AKTARIM set Aktarim=0 where Kart_Id=@StokKart_ID and Oncelik=0 and Durum='update' and Tur='n11'
    				end
    		end
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__N11_STOKKART_UPDATE.md`</small>
