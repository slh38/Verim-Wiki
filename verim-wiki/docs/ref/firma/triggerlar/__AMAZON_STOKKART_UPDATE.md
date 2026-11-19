# __AMAZON_STOKKART_UPDATE

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 __AMAZONSTOK değişince __AKTARIM'a 'AMAZON' insert/update işi düşürür.

## Trigger bilgisi

- **Tablo:** [__AMAZONSTOK](../tablolar/__AMAZONSTOK.md)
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
| Rest·V2 | restoran | A | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:48 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:23 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:57 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 4781d54f29)"

    ````sql
    CREATE TRIGGER [dbo].[__AMAZON_STOKKART_UPDATE]
            ON  [dbo].[__AMAZONSTOK] AFTER Update
       AS
       BEGIN
       SET NOCOUNT ON;
    	declare @StokKart_ID int, @AMAZON_Aktif bit, @AMAZON_Aktif_eski bit
    	select @StokKart_ID=StokKart_FID, @AMAZON_Aktif=Aktif from inserted with(nolock)
    	select @AMAZON_Aktif_eski = Aktif from deleted with(nolock)
    	if(@AMAZON_Aktif=1 or (@AMAZON_Aktif = 0 and @AMAZON_Aktif_eski = 1) )
    		begin
    		if(exists(select * from __AKTARIM with(nolock) where Kart_Id=@StokKart_ID and Oncelik=0 and Durum='insert' and Tur='AMAZON' and Aktarim=1) and
    			(not exists(select * from __AKTARIM with(nolock) where Kart_Id=@StokKart_ID and Oncelik=0 and Durum='update' and Tur='AMAZON')))
    			begin
    				insert into __AKTARIM (Kart_Id, Oncelik, Durum, Tur)values(@StokKart_ID, 0, 'update', 'AMAZON')
    			end
    		else if(not exists(select * from __AKTARIM with(nolock) where Kart_Id=@StokKart_ID and Oncelik=0 and Durum='insert' and Tur='AMAZON'))
    			begin
    				insert into __AKTARIM (Kart_Id, Oncelik, Durum, Tur)values(@StokKart_ID, 0, 'insert', 'AMAZON')
    			end
    		else if((exists(select * from __AKTARIM with(nolock) where Kart_Id=@StokKart_ID and Oncelik=0 and Durum='insert' and Tur='AMAZON' and Aktarim=1)) and
    				(exists(select * from __AKTARIM with(nolock) where Kart_Id=@StokKart_ID and Oncelik=0 and Durum='update' and Tur='AMAZON' and Aktarim=1)))
    				begin
    					update __AKTARIM set Aktarim=0 where Kart_Id=@StokKart_ID and Oncelik=0 and Durum='update' and Tur='AMAZON'
    				end
    		end
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__AMAZON_STOKKART_UPDATE.md`</small>
