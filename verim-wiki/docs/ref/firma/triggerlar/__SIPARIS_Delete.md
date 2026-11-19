# __SIPARIS_Delete

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Tedarik talebi silinince tedarik planını ve ondan üretilmiş verilen siparişleri temizler.

## Trigger bilgisi

- **Tablo:** [SIPARIS](../tablolar/SIPARIS.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SIPARIS](../tablolar/SIPARIS.md) — kolonlar: `OZELKOD`
- [SIPARISDT](../tablolar/SIPARISDT.md)
- [__SiparisDT_Tedarik](../tablolar/__SiparisDT_Tedarik.md)
- [__TEDARIKPLAN](../tablolar/__TEDARIKPLAN.md)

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
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:13 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:49 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:24 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:58 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 0b6f0156ba)"

    ````sql
    CREATE TRIGGER [dbo].[__SIPARIS_Delete]
            ON  [dbo].[SIPARIS] AFTER DELETE
    AS
    BEGIN
    	set nocount off
    	IF((SELECT deleted.ISLEMKODU from deleted with(nolock)) = 'SP_Tedarik')
    	BEGIN
    
    		IF((SELECT ISNULL(deleted.OZELKOD, '1') from deleted with(nolock)) != '-1'   )
    		BEGIN
    			declare @Tedarik_ID int, @Sira int
    			select @Tedarik_ID = deleted.Siparis_ID from deleted with(nolock)
    
    			select @Sira = __TEDARIKPLAN.Sira from __TEDARIKPLAN with(nolock) where __TEDARIKPLAN.Tedarik_ID = @Tedarik_ID
    
    			update SIPARIS with (readpast) set OZELKOD='-1' where SIPARIS.Siparis_ID in (select __TEDARIKPLAN.Tedarik_ID from __TEDARIKPLAN with(nolock) where __TEDARIKPLAN.Sira=@Sira and __TEDARIKPLAN.Tedarik_ID is not null)
    
    			DECLARE @Tedarik_ID2 int
    			DECLARE crs_tedarik CURSOR FOR
    			(select __TEDARIKPLAN.Tedarik_ID from __TEDARIKPLAN with(nolock) where __TEDARIKPLAN.Sira=@Sira and __TEDARIKPLAN.Tedarik_ID is not null and __TEDARIKPLAN.Tedarik_ID != @Tedarik_ID and __TEDARIKPLAN.Tedarik_ID != @Tedarik_ID)
    			OPEN crs_tedarik
    			FETCH NEXT FROM crs_tedarik INTO @Tedarik_ID2
    			WHILE @@FETCH_STATUS =0
    				BEGIN
    					delete SIPARISDT with (readpast) where SIPARISDT.Siparis_FID = @Tedarik_ID2
    					delete SIPARIS with (readpast) where SIPARIS.Siparis_ID = @Tedarik_ID2
    					FETCH NEXT FROM crs_tedarik INTO @Tedarik_ID2
    				END
    			CLOSE crs_tedarik
    			DEALLOCATE crs_tedarik
    
    			delete __SiparisDT_Tedarik with (readpast) where __SiparisDT_Tedarik.SiparisDT_FID in (select __TEDARIKPLAN.SiparisDT_FID from __TEDARIKPLAN with(nolock) where __TEDARIKPLAN.Sira=@Sira and __TEDARIKPLAN.SiparisDT_FID is not null)
    
    			delete __SiparisDT_Tedarik with (readpast) where __SiparisDT_Tedarik.Uretim_FID in (select __TEDARIKPLAN.Uretim_FID from __TEDARIKPLAN with(nolock) where __TEDARIKPLAN.Sira=@Sira and __TEDARIKPLAN.Uretim_FID is not null)
    
    			delete __TEDARIKPLAN with (readpast) where Sira = @Sira
    		END
    	END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SIPARIS_Delete.md`</small>
