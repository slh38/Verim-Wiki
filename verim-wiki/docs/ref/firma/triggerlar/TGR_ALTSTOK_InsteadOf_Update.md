# TGR_ALTSTOK_InsteadOf_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> ALTSTOK UPDATE'lerini satır satır sabit kolon listesiyle uygular (V21, V1, V2, V3, V8).

## Trigger bilgisi

- **Tablo:** [ALTSTOK](../tablolar/ALTSTOK.md)
- **Olaylar:** UPDATE
- **Tür:** INSTEAD OF

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [ALTSTOK](../tablolar/ALTSTOK.md) — kolonlar: `AltStokSablonu_FID, AltStokSiparis_FID, BIRIMI, BOYUT1_FID, BOYUT2_FID, BoyutAdresi, CIKANMIKTAR, Depolar_FID, FaturaDT_FID, Fatura_FID, GC_Tipi, GIRENMIKTAR, Irsaliye_FID, KarsiAltStok_FID, LOKASYON, MIKTARI, REFCARP, Seviye, StokFisiDT_FID, StokFisi_FID, StokKart_FID`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-06-01 22:58:03 |
| Rest·Altın | restoran | **yok** | |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2026-04-04 15:52:14 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2026-03-24 13:34:36 |
| eTic·Adım | eticaret | A | 2026-04-17 10:29:45 |
| eTic·DBMob | eticaret | **yok** | |
| Ürt·Elitra | uretim | **yok** | |
| Ürt·Zelmira | uretim | A | 2026-03-30 09:30:18 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, Ürt·Zelmira, Ürt·Brango  (hash cfa84bdc67)"

    ````sql
    -- Batch submitted through debugger: SQLQuery21.sql|7|0|C:\Users\Levent\AppData\Local\Temp\~vsDE1.sql
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_ALTSTOK_InsteadOf_Update]
       ON  dbo.ALTSTOK
       INSTEAD OF UPDATE
    AS
    BEGIN
    
    DECLARE @xID INT
    DECLARE ALTSTOK_UPDATE_EDILENLER3 CURSOR FOR SELECT AltStok_ID FROM INSERTED
    OPEN ALTSTOK_UPDATE_EDILENLER3
    FETCH NEXT FROM ALTSTOK_UPDATE_EDILENLER3 INTO @xID
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    
    	UPDATE ALTSTK SET
    		ALTSTK.BOYUT1_FID = INS.BOYUT1_FID,
    		ALTSTK.BOYUT2_FID = INS.BOYUT2_FID,
    		ALTSTK.Fatura_FID = INS.Fatura_FID,
    		ALTSTK.Irsaliye_FID = INS.Irsaliye_FID,
    		ALTSTK.StokFisi_FID = INS.StokFisi_FID,
    		ALTSTK.StokFisiDT_FID = INS.StokFisiDT_FID,
    		ALTSTK.FaturaDT_FID = INS.FaturaDT_FID,
    		ALTSTK.StokKart_FID = INS.StokKart_FID,
    		ALTSTK.Depolar_FID = INS.Depolar_FID,
    		ALTSTK.AltStokSablonu_FID = INS.AltStokSablonu_FID,
    		ALTSTK.AltStokSiparis_FID = INS.AltStokSiparis_FID,
    		ALTSTK.MIKTARI = INS.MIKTARI,
    		ALTSTK.BIRIMI = INS.BIRIMI,
    		ALTSTK.REFCARP = INS.REFCARP,
    		ALTSTK.LOKASYON = INS.LOKASYON,
    		ALTSTK.GIRENMIKTAR = INS.GIRENMIKTAR,
    		ALTSTK.CIKANMIKTAR = INS.CIKANMIKTAR,
    		ALTSTK.BoyutAdresi = INS.BoyutAdresi,
    		ALTSTK.KarsiAltStok_FID = INS.KarsiAltStok_FID,
    		ALTSTK.Seviye = INS.Seviye,
    		ALTSTK.GC_Tipi = INS.GC_Tipi
    	 FROM ALTSTOK ALTSTK, INSERTED INS
    	 WHERE ALTSTK.AltStok_ID = @xID AND INS.AltStok_ID = @xID
    
    	FETCH NEXT FROM ALTSTOK_UPDATE_EDILENLER3 INTO  @xID
    END
    CLOSE ALTSTOK_UPDATE_EDILENLER3
    DEALLOCATE ALTSTOK_UPDATE_EDILENLER3
    
    -- Sipariş bağlatısı var ise ilgili Sipiriş satırını güncelle işlemleri
    
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT ON;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_ALTSTOK_InsteadOf_Update.md`</small>
