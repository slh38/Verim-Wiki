# __WOO_STOKKART_UPDATE

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 __WOO_STOK değişince __AKTARIM'a 'woo' işi düşürür. Pasife alma koşulu `@WOO_Aktif = 9` yazılmış (bit 9 olamaz) → WooCommerce'te ürünü pasife almak kuyruğa düşmez.

## Trigger bilgisi

- **Tablo:** [__WOO_STOK](../tablolar/__WOO_STOK.md)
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
| eTic·Adım | eticaret | A | 2026-10-31 10:03:51 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:25 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:59 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:45 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash a4c65ec421)"

    ````sql
    CREATE TRIGGER [dbo].[__WOO_STOKKART_UPDATE]
            ON  [dbo].[__WOO_STOK] AFTER Update
       AS
       BEGIN
       SET NOCOUNT ON;
    	declare @StokKart_ID int, @WOO_Aktif bit, @WOO_Aktif_eski bit
    	select @StokKart_ID=StokKart_FID, @WOO_Aktif=WooAktif from inserted with(nolock)
    	select @WOO_Aktif_eski = WooAktif from deleted with(nolock)
    	if(@WOO_Aktif=1 or (@WOO_Aktif = 9 and @WOO_Aktif_eski = 1) )
    		begin
    		if(exists(select * from __AKTARIM with(nolock) where Kart_Id=@StokKart_ID and Oncelik=9 and Durum='insert' and Tur='woo' and Aktarim=1) and
    			(not exists(select * from __AKTARIM with(nolock) where Kart_Id=@StokKart_ID and Oncelik=9 and Durum='update' and Tur='woo')))
    			begin
    				insert into __AKTARIM (Kart_Id, Oncelik, Durum, Tur)values(@StokKart_ID, 9, 'update', 'woo')
    			end
    		else if(not exists(select * from __AKTARIM with(nolock) where Kart_Id=@StokKart_ID and Oncelik=9 and Durum='insert' and Tur='woo'))
    			begin
    				insert into __AKTARIM (Kart_Id, Oncelik, Durum, Tur)values(@StokKart_ID, 9, 'insert', 'woo')
    			end
    		else if((exists(select * from __AKTARIM with(nolock) where Kart_Id=@StokKart_ID and Oncelik=9 and Durum='insert' and Tur='woo' and Aktarim=1)) and
    				(exists(select * from __AKTARIM with(nolock) where Kart_Id=@StokKart_ID and Oncelik=9 and Durum='update' and Tur='woo' and Aktarim=1)))
    				begin
    					update __AKTARIM set Aktarim=9 where Kart_Id=@StokKart_ID and Oncelik=9 and Durum='update' and Tur='woo'
    				end
    		end
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__WOO_STOKKART_UPDATE.md`</small>
