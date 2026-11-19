# TGR_BELGETEKNIKDETAY_After_Insert

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [e-Fatura / e-Arşiv / e-İrsaliye](../moduller/efatura.md) · **Belge durumu:** ✏️ taslak

> Teknik detay kaydını SiparisDT_UUID / FaturaDT_UUID üzerinden ilgili satır ID'lerine bağlar.

## Trigger bilgisi

- **Tablo:** [BELGETEKNIKDETAY](../tablolar/BELGETEKNIKDETAY.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [BELGETEKNIKDETAY](../tablolar/BELGETEKNIKDETAY.md) — kolonlar: `FaturaDT_FID, Fatura_FID, SiparisDT_FID, Siparis_FID`

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `FaturaDT_ID, FaturaDT_UUID, Fatura_FID`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `SiparisDT_ID, SiparisDT_UUID, Siparis_FID`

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash f3657f3163)"

    ````sql
    
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_BELGETEKNIKDETAY_After_Insert]
       ON  [dbo].[BELGETEKNIKDETAY]
       AFTER INSERT
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    	IF exists (select 1 from inserted where FaturaDT_FID is null and FaturaDT_UUID is not null)
    	BEGIN
    	UPDATE t
    		SET FaturaDT_FID = fd.FaturaDT_ID,
    		Fatura_FID   = fd.Fatura_FID
    	FROM BELGETEKNIKDETAY t
    		INNER JOIN inserted i
    		ON i.BelgeTeknikDetay_ID  = t.BelgeTeknikDetay_ID
    		INNER JOIN FATURADT fd
    		ON fd.FaturaDT_UUID = t.FaturaDT_UUID
    	where t.FaturaDT_FID is null and t.FaturaDT_UUID is not null;
    	END;
    
    	IF exists (select 1 from inserted where SiparisDT_FID is null and SiparisDT_UUID is not null)
    	BEGIN
    	UPDATE t
    		SET SiparisDT_FID = sd.SiparisDT_ID,
    		Siparis_FID   = sd.Siparis_FID
    	FROM BELGETEKNIKDETAY t
    		INNER JOIN inserted i
    		ON i.BelgeTeknikDetay_ID  = t.BelgeTeknikDetay_ID
    		INNER JOIN SIPARISDT sd
    		ON sd.SiparisDT_UUID = t.SiparisDT_UUID;
    	END;
    
    END
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_BELGETEKNIKDETAY_After_Insert.md`</small>
