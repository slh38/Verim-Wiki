# __GG_STOKKART_INSERT

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 __GG_STOK eklenince aktifse __AKTARIM'a (0, 'insert', 'GG') yazar (platform kapalı; ölü yol).

## Trigger bilgisi

- **Tablo:** [__GG_STOK](../tablolar/__GG_STOK.md)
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

???+ note "Sürüm A — Rest·Altın, Rest·V2  (hash 1752d18752)"

    ````sql
    
    CREATE TRIGGER [dbo].[__GG_STOKKART_INSERT]
            ON  [dbo].[__GG_STOK] AFTER INSERT
       AS
         BEGIN
    	 SET NOCOUNT ON;
    	declare @StokKart_ID int, @GG_Aktif bit
    	select @StokKart_ID=StokKart_ID, @GG_Aktif=ggAktif from inserted with(nolock)
    	if((@GG_Aktif=1)  and not exists (select * from __AKTARIM with(nolock) where Kart_Id = @StokKart_ID and Durum = 'insert' and Tur = 'GG'))
    		begin
    			insert into __AKTARIM (Kart_Id, Oncelik, Durum, Tur)values(@StokKart_ID, 0, 'insert', 'GG')
    		end
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__GG_STOKKART_INSERT.md`</small>
