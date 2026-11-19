# TGR_Ozellist_InsteadOf_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> OZELLIST UPDATE'ini satır satır uygular ve Upt_Flg geçişini özel kuralla yönetir (sadece V2).

## Trigger bilgisi

- **Tablo:** [OZELLIST](../tablolar/OZELLIST.md)
- **Olaylar:** UPDATE
- **Tür:** INSTEAD OF

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `ACIKLAMA, OZELKOD, TIPI, TURU, Upt_Flg`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | **yok** | |
| Rest·Altın | restoran | **yok** | |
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

???+ note "Sürüm A — Rest·V2  (hash 5330edc582)"

    ````sql
    CREATE TRIGGER [TGR_Ozellist_InsteadOf_Update]
       ON  dbo.OZELLIST
       INSTEAD OF UPDATE
    AS
    BEGIN
    
    SET NOCOUNT ON;
    
    
    DECLARE @xID INT
    DECLARE UPDATE_EDILENLER CURSOR FOR SELECT OzelList_ID FROM INSERTED
    OPEN UPDATE_EDILENLER
    FETCH NEXT FROM UPDATE_EDILENLER INTO @xID
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    
    	UPDATE  OZL SET
    			OZL.TURU		 = INS.TURU,
    			OZL.OZELKOD		 = INS.OZELKOD,
    			OZL.ACIKLAMA	 = INS.ACIKLAMA,
    			OZL.TIPI		 = INS.TIPI,
    			OZL.Upt_Flg		 = CASE WHEN (COALESCE(OZL.Upt_Flg, 0) = 1) AND (COALESCE(INS.Upt_Flg, 0) = 2) THEN 1 WHEN (COALESCE(OZL.Upt_Flg, 0) = 1) AND (COALESCE(INS.Upt_Flg, 0) = 0) THEN 0 WHEN (COALESCE(OZL.Upt_Flg, 0) = 2) AND ((COALESCE(INS.Upt_Flg, 0) = 0) OR (COALESCE(OZL.Upt_Flg, 0) = 0)) THEN 0 WHEN (COALESCE(OZL.Upt_Flg, 0) <> 1) AND ((COALESCE(INS.Upt_Flg, 0) <> 0) OR (COALESCE(OZL.Upt_Flg, 0) = 0)) THEN 2 ELSE COALESCE(INS.Upt_Flg, 0) END
    	 FROM OZELLIST OZL, INSERTED INS
    	 WHERE OZL.OzelList_ID = @xID AND INS.OzelList_ID = @xID
    
    	FETCH NEXT FROM UPDATE_EDILENLER INTO  @xID
    END
    CLOSE UPDATE_EDILENLER
    DEALLOCATE UPDATE_EDILENLER
    
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_Ozellist_InsteadOf_Update.md`</small>
