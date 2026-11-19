# __J_STOK_UPDATE

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Stok durumu (Aktif/Pasif) değişince üretim reçetesinin durumunu eşitler; Trendyol/HB kuruluysa takım bileşenlerinin Aktarim bitini çevirerek pazar yeri güncellemesini tetikler.

## Trigger bilgisi

- **Tablo:** [STOKKART](../tablolar/STOKKART.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `Aktarim`
- [__URETIMRCT](../tablolar/__URETIMRCT.md) — kolonlar: `DurumKodu`

## Okuduğu tablolar / view'lar

- [TAKIMURUN](../tablolar/TAKIMURUN.md) — kolonlar: `StokKart2_FID, StokKart_FID`
- [__HBSECENEKLER](../tablolar/__HBSECENEKLER.md)
- [__TYSECENEKLER](../tablolar/__TYSECENEKLER.md)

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
| eTic·Adım | eticaret | A | 2026-10-31 10:03:49 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:24 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:57 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 7ec3e911de)"

    ````sql
    CREATE TRIGGER [dbo].[__J_STOK_UPDATE]
       ON  [dbo].[STOKKART]
       AFTER update
    AS
    BEGIN
    SET NOCOUNT ON;
    	Declare @StokKart_ID int, @DurumKodu varchar(20), @oncekiDurum varchar(20)
    	select @oncekiDurum = DurumKodu from deleted with(nolock)
    	select @StokKart_ID = ins.StokKart_ID, @DurumKodu = DurumKodu from inserted as ins with(nolock)
    
    	if(@oncekiDurum!=@DurumKodu)
    	BEGIN
    	update __URETIMRCT with (readpast) set DurumKodu=@DurumKodu where StokKart_FID=@StokKart_ID and ISLEMKODU = 'Orjinal'
    	END
    
    IF exists(select * from __TYSECENEKLER) or exists(select * from __HBSECENEKLER)
    BEGIN
    
    DECLARE @StokKartTakim_Id int
    	DECLARE TakimCursorAltUst CURSOR LOCAL
    	FOR
    	SELECT StokKart2_FID FROM TAKIMURUN where StokKart_FID = @StokKart_ID
    	OPEN TakimCursorAltUst
    	FETCH NEXT FROM TakimCursorAltUst INTO @StokKartTakim_Id
    	WHILE @@FETCH_STATUS = 0
    	  BEGIN
    		update STOKKART set Aktarim = ~ISNULL(Aktarim, 0) where StokKart_ID = @StokKartTakim_Id
    	    FETCH NEXT FROM TakimCursorAltUst INTO @StokKartTakim_Id
    	  END
    	CLOSE TakimCursorAltUst
    	DEALLOCATE TakimCursorAltUst
    
    END
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__J_STOK_UPDATE.md`</small>
