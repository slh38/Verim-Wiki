# TGR_SIPARISDETAY_After_Insert

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> SIPARISDETAY geçici ID düzeltmesi.

## Trigger bilgisi

- **Tablo:** [SIPARISDETAY](../tablolar/SIPARISDETAY.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SIPARISDETAY](../tablolar/SIPARISDETAY.md) — kolonlar: `Siparis_FID`

## Okuduğu tablolar / view'lar

- [SIPARIS](../tablolar/SIPARIS.md) — kolonlar: `Siparis_ID, Siparis_UUID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | A | 2026-08-07 17:33:35 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2026-08-08 15:35:35 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | A | 2026-08-08 15:37:51 |
| eTic·Adım | eticaret | A | 2026-09-11 16:50:43 |
| eTic·DBMob | eticaret | A | 2026-08-24 14:51:38 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:04:41 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 5e73d5c424)"

    ````sql
    
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    create TRIGGER [dbo].[TGR_SIPARISDETAY_After_Insert]
       ON  [dbo].[SIPARISDETAY]
       AFTER INSERT
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    	IF exists (select 1 from inserted where Siparis_FID is null and Siparis_UUID is not null)
    	BEGIN
    	UPDATE t
    		SET Siparis_FID   = s.Siparis_ID
    	FROM SIPARISDETAY t
    		INNER JOIN inserted i
    		ON i.SiparisDetay_ID  = t.SiparisDetay_ID
    		INNER JOIN SIPARIS s
    		ON s.Siparis_UUID = t.Siparis_UUID;
    	END;
    
    END
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_SIPARISDETAY_After_Insert.md`</small>
