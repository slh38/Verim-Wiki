# __GG_STOKKART_UPDATE

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 __GG_STOK değişince __AKTARIM'a GittiGidiyor işi düşürür (ölü yol).

## Trigger bilgisi

- **Tablo:** [__GG_STOK](../tablolar/__GG_STOK.md)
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

???+ note "Sürüm A — Rest·Altın, Rest·V2  (hash 31a2e23628)"

    ````sql
    
    CREATE TRIGGER [dbo].[__GG_STOKKART_UPDATE]
            ON  [dbo].[__GG_STOK] AFTER Update
       AS
      BEGIN
      SET NOCOUNT ON;
    	declare @StokKart_ID int, @GG_Aktif bit, @GG_Aktif_eski bit
    	select @StokKart_ID=StokKart_ID, @GG_Aktif=ggAktif from inserted with(nolock)
    	select @GG_Aktif_eski = ggAktif from deleted with(nolock)
    	if(@GG_Aktif=1 or (@GG_Aktif = 0 and @GG_Aktif_eski = 1) )
    		begin
    		if(exists(select * from __AKTARIM with(nolock) where Kart_Id=@StokKart_ID and Oncelik=0 and Durum='insert' and Tur='GG' and Aktarim=1) and
    			(not exists(select * from __AKTARIM with(nolock) where Kart_Id=@StokKart_ID and Oncelik=0 and Durum='update' and Tur='GG')))
    			begin
    				insert into __AKTARIM (Kart_Id, Oncelik, Durum, Tur)values(@StokKart_ID, 0, 'update', 'GG')
    			end
    		else if(not exists(select * from __AKTARIM with(nolock) where Kart_Id=@StokKart_ID and Oncelik=0 and Durum='insert' and Tur='GG'))
    			begin
    				insert into __AKTARIM (Kart_Id, Oncelik, Durum, Tur)values(@StokKart_ID, 0, 'insert', 'GG')
    			end
    		else if((exists(select * from __AKTARIM with(nolock) where Kart_Id=@StokKart_ID and Oncelik=0 and Durum='insert' and Tur='GG' and Aktarim=1)) and
    				(exists(select * from __AKTARIM with(nolock) where Kart_Id=@StokKart_ID and Oncelik=0 and Durum='update' and Tur='GG' and Aktarim=1)))
    				begin
    					update __AKTARIM set Aktarim=0 where Kart_Id=@StokKart_ID and Oncelik=0 and Durum='update' and Tur='GG'
    				end
    		end
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__GG_STOKKART_UPDATE.md`</small>
