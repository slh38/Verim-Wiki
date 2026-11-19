# __UrtAsamaHareketiKaydet

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Aşama başlat/bitir olayını __URTASAMAHAREKETI'ne yazar (önceki olayın durumuna göre).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@Uretim_ID` | int |  |
| 2 | `@Miktar` | decimal(18,6) |  |
| 3 | `@AsamaId` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [__URTASAMAHAREKETI](../tablolar/__URTASAMAHAREKETI.md) — kolonlar: `AsamaSiraNo, Durumu, Miktar, OncekiZaman, Saat, Tarih, UretimAsamaAdi_FID, Uretim_FID, Zaman`

## Okuduğu tablolar / view'lar

- [__ASAMAURT](../tablolar/__ASAMAURT.md) — kolonlar: `Sira, UretimAsamaAdi_FID, Uretim_FID`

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 1d6e45a007)"

    ````sql
    CREATE PROCEDURE [dbo].[__UrtAsamaHareketiKaydet]
    	@Uretim_ID int,
    	@Miktar decimal(18,6),
    	@AsamaId int
    as
    begin
    
    
    		SET NOCOUNT ON;
    		set language turkish;
    
    		declare @sira int
    		select @sira = Sira from __ASAMAURT with(nolock) where Uretim_FID = @Uretim_ID and UretimAsamaAdi_FID = @AsamaId
    
    		if exists(select * from __URTASAMAHAREKETI with(nolock) where Uretim_FID = @Uretim_ID and UretimAsamaAdi_FID = @AsamaId)
    		BEGIN
    			declare @durum int
    			declare @zaman datetime
    			select @durum = Durumu, @zaman = Zaman from __URTASAMAHAREKETI with(nolock) where Uretim_FID = @Uretim_ID and UretimAsamaAdi_FID = @AsamaId order by UrtAsamaHareketi_ID desc
    
    			if(@durum = 1)
    			BEGIN
    				insert into __URTASAMAHAREKETI(Uretim_FID, AsamaSiraNo, Tarih, Saat, Zaman, OncekiZaman, Durumu, UretimAsamaAdi_FID, Miktar)
    										values(@Uretim_ID, @sira, CONVERT(date, getdate()), (select CONVERT(varchar(10), GETDATE(),108)), CONVERT(date, getdate()), @zaman, 2, @AsamaId, @Miktar)
    
    			END
    		END
    
    end
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__UrtAsamaHareketiKaydet.md`</small>
