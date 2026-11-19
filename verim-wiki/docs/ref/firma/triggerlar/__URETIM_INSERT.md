# __URETIM_INSERT

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Emir eklenince gerçekleşen ≥ planlanan ise (ve sevkiyat türü 'Tartılı Sevkiyat' değilse) emrin tüm aşamalarını __URETIMBITTI'ye yazar. Sevkiyat türünü sırasız TOP 1 __SECENEKLER'den okur.

## Trigger bilgisi

- **Tablo:** [__URETIM](../tablolar/__URETIM.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [__URETIMBITTI](../tablolar/__URETIMBITTI.md) — kolonlar: `Asama_FID, Uretim_FID`

## Okuduğu tablolar / view'lar

- [__ASAMAURT](../tablolar/__ASAMAURT.md) — kolonlar: `UretimAsamaAdi_FID, Uretim_FID`
- [__SECENEKLER](../tablolar/__SECENEKLER.md) — kolonlar: `SevkiyatTuru`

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 40334b18d2)"

    ````sql
    
    CREATE TRIGGER [dbo].[__URETIM_INSERT]
       ON  [dbo].[__URETIM]
       after insert
    AS
    BEGIN
    SET NOCOUNT ON;
    	declare @uretim_ID int, @uretimMiktari decimal(18,6), @gerceklesenUretim decimal(18,6), @sevkiyatTuru varchar(50)
    
    	select @uretim_ID=i.Uretim_ID, @uretimMiktari=i.URETIMMIKTARI, @gerceklesenUretim=ISNULL(i.GERCEKLESENURT,0)  from inserted as i  with(nolock)
    	select TOP 1 @sevkiyatTuru = _s.SevkiyatTuru from __SECENEKLER as _s with(nolock)
    
    	if(@sevkiyatTuru!='Tartılı Sevkiyat')
    	BEGIN
    		if(@uretimMiktari <= @gerceklesenUretim)
    		BEGIN
    			DECLARE @asamaId INT
    			DECLARE uretimeAitAsamalarCursor CURSOR FOR
    			SELECT UretimAsamaAdi_FID FROM __ASAMAURT with(nolock) where Uretim_FID=@uretim_ID
    			OPEN uretimeAitAsamalarCursor
    			FETCH NEXT FROM uretimeAitAsamalarCursor INTO @asamaId
    			WHILE @@FETCH_STATUS =0
    				BEGIN
    					if not exists(select * from __URETIMBITTI with(nolock) where Uretim_FID=@uretim_ID and Asama_FID=@asamaId)
    					BEGIN
    						insert __URETIMBITTI(Uretim_FID, Asama_FID)values(@uretim_ID, @asamaId)
    					END
    					FETCH NEXT FROM uretimeAitAsamalarCursor INTO @asamaId
    				END
    			CLOSE uretimeAitAsamalarCursor
    			DEALLOCATE uretimeAitAsamalarCursor
    		END
    	END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__URETIM_INSERT.md`</small>
