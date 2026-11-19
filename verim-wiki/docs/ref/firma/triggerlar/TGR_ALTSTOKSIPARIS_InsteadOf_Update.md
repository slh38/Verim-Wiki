# TGR_ALTSTOKSIPARIS_InsteadOf_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> Varyant sipariş satırı UPDATE'ini satır satır sabit kolon listesiyle uygular.

## Trigger bilgisi

- **Tablo:** [ALTSTOKSIPARIS](../tablolar/ALTSTOKSIPARIS.md)
- **Olaylar:** UPDATE
- **Tür:** INSTEAD OF

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [ALTSTOKSIPARIS](../tablolar/ALTSTOKSIPARIS.md) — kolonlar: `AltStokSablonu_FID, BEKLEYEN, BIRIMI, BOYUT1_FID, BOYUT2_FID, BoyutAdresi, CIKANMIKTAR, GC_Tipi, GIRENMIKTAR, HAZIR, HAZIRMIKTAR, KARSILANAN, MIKTARI, REFCARP, SiparisDT_FID, Siparis_FID, StokKart_FID, WebAltStokSiparis_ID`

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
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | **yok** | |
| eTic·DBMob | eticaret | **yok** | |
| Ürt·Elitra | uretim | **yok** | |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | **yok** | |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — Rest·V2, Topt·V8  (hash 08dea671e9)"

    ````sql
    
    
    -- Batch submitted through debugger: SQLQuery21.sql|7|0|C:\Users\Levent\AppData\Local\Temp\~vsDE1.sql
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_ALTSTOKSIPARIS_InsteadOf_Update]
       ON  [dbo].[ALTSTOKSIPARIS]
       INSTEAD OF UPDATE
    AS
    BEGIN
    
    DECLARE @xID INT
    DECLARE ALTSTOK_UPDATE_EDILENLER2 CURSOR FOR SELECT AltStokSiparis_ID FROM INSERTED
    OPEN ALTSTOK_UPDATE_EDILENLER2
    FETCH NEXT FROM ALTSTOK_UPDATE_EDILENLER2 INTO @xID
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    
    	UPDATE ALTSTKSPRS SET
    		ALTSTKSPRS.BOYUT1_FID = INS.BOYUT1_FID,
    		ALTSTKSPRS.BOYUT2_FID = INS.BOYUT2_FID,
    		ALTSTKSPRS.Siparis_FID = INS.Siparis_FID,
    		ALTSTKSPRS.SiparisDT_FID = INS.SiparisDT_FID,
    		ALTSTKSPRS.StokKart_FID = INS.StokKart_FID,
    		ALTSTKSPRS.MIKTARI = INS.MIKTARI,
    		ALTSTKSPRS.BIRIMI = INS.BIRIMI,
    		ALTSTKSPRS.KARSILANAN = INS.KARSILANAN,
    		ALTSTKSPRS.BEKLEYEN = INS.BEKLEYEN,
    		ALTSTKSPRS.HAZIR = INS.HAZIR,
    		ALTSTKSPRS.HAZIRMIKTAR = INS.HAZIRMIKTAR,
    		ALTSTKSPRS.AltStokSablonu_FID = INS.AltStokSablonu_FID,
    		ALTSTKSPRS.WebAltStokSiparis_ID = INS.WebAltStokSiparis_ID,
    		ALTSTKSPRS.REFCARP = INS.REFCARP,
    		ALTSTKSPRS.GIRENMIKTAR = INS.GIRENMIKTAR,
    		ALTSTKSPRS.CIKANMIKTAR = INS.CIKANMIKTAR,
    		ALTSTKSPRS.BoyutAdresi = INS.BoyutAdresi,
    		ALTSTKSPRS.GC_Tipi = INS.GC_Tipi
    	 FROM ALTSTOKSIPARIS ALTSTKSPRS, INSERTED INS
    	 WHERE ALTSTKSPRS.AltStokSiparis_ID = @xID AND INS.AltStokSiparis_ID = @xID
    
    	FETCH NEXT FROM ALTSTOK_UPDATE_EDILENLER2 INTO  @xID
    END
    CLOSE ALTSTOK_UPDATE_EDILENLER2
    DEALLOCATE ALTSTOK_UPDATE_EDILENLER2
    
    -- Sipariş bağlatısı var ise ilgili Sipiriş satırını güncelle işlemleri
    
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT ON;
    END
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_ALTSTOKSIPARIS_InsteadOf_Update.md`</small>
