# SP$FaturaAltStokBilgileriniYaz

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> Fatura UUID'si ile önceden yazılmış alt stok (varyant) kayıtlarını faturaya ve satırlarına bağlar, giriş/çıkış miktarlarını hesaplar.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@fatura_ID` | int |  |

## Açıklama

Parametre: `@fatura_ID`. `ALTSTOK.Fatura_UUID = FATURA.Fatura_UUID` olan kayıtlarda Fatura_FID, FaturaDT_FID, Irsaliye_FID, StokKart_FID, birim, depo, lokasyon, REFCARP alanlarını FATURADT'den doldurur; `GC_Tipi` 1 ise GIRENMIKTAR, 2 ise CIKANMIKTAR = MIKTARI × REFCARP. Trigger'ları `Context_Info 0x55555` ile kapatarak çalışır.

Çağıran: `SP$FisStokToplamlari` (fatura modu 'F').

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [ALTSTOK](../tablolar/ALTSTOK.md) — kolonlar: `BIRIMI, CIKANMIKTAR, Depolar_FID, FaturaDT_FID, Fatura_FID, GIRENMIKTAR, Irsaliye_FID, LOKASYON, REFCARP, StokKart_FID`

## Okuduğu tablolar / view'lar

- [ALTSTOKSIPARIS](../tablolar/ALTSTOKSIPARIS.md)
- [FATURA](../tablolar/FATURA.md) — kolonlar: `Fatura_ID, Fatura_UUID`
- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `BIRIMI, Depolar_FID, FaturaDT_ID, FaturaDT_UUID, Fatura_FID, GC_Tipi, Irsaliye_FID, LOKASYON, REFCARP, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[SP$FisStokToplamlari](../prosedurler/SP$FisStokToplamlari.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:11 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:21 |
| Sip·V1 | siparis | A | 2026-02-03 09:32:19 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2025-12-02 12:02:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:43 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash b0a8c14506)"

    ````sql
    
    CREATE PROC [dbo].[SP$FaturaAltStokBilgileriniYaz]
    (
    	@fatura_ID int
    )
    AS
    
    DECLARE
    	@fatura_UUID varchar(50);
    
    SELECT  @fatura_UUID = Fatura_UUID from FATURA WHERE Fatura_ID = @fatura_ID
    
    IF NOT EXISTS (Select AltStok_ID from ALTSTOK Where Fatura_UUID = @fatura_UUID)
    SET @fatura_UUID = ''
    
    BEGIN
    
    SET Context_Info 0x55555;
    
    	IF Coalesce(@fatura_UUID,'') <> ''
    	BEGIN
    
    	UPDATE ALTSTOK
    	SET
    	Fatura_FID = F.Fatura_FID,
    	FaturaDT_FID = F.FaturaDT_ID,
    	Irsaliye_FID = F.Irsaliye_FID,
    	StokKart_FID = F.StokKart_FID,
    	BIRIMI = F.BIRIMI,
    	Depolar_FID = F.Depolar_FID,
    	LOKASYON = F.LOKASYON,
    	REFCARP = F.REFCARP,
    	GIRENMIKTAR		= (case when (F.GC_Tipi = 1) then coalesce(A.MIKTARI,(0))*coalesce(A.REFCARP ,(0)) else NULL end),
    	CIKANMIKTAR		= (case when (F.GC_Tipi = 2) then coalesce(A.MIKTARI,(0))*coalesce(A.REFCARP,(0)) else NULL end)
    	FROM ALTSTOK A
    	LEFT JOIN FATURADT F ON F.FaturaDT_UUID = A.FaturaDT_UUID
    	WHERE A.Fatura_UUID = @fatura_UUID and
    	(Coalesce(A.Fatura_FID,0) <> Coalesce(F.Fatura_FID,0)
    	or coalesce(A.GIRENMIKTAR,0) + coalesce(A.CIKANMIKTAR,0) <> coalesce(A.MIKTARI,0) * coalesce(A.REFCARP,0)
    	)
    	END
    
    	IF EXISTS (Select AltStok_ID From ALTSTOK where Fatura_FID = @fatura_ID and AltStokSablonu_FID is not null)
    	BEGIN
    	SELECT
        AltStokSiparis_FID,
        Boyut1_FID,
        Boyut2_FID,
        SUM(MIKTARI * REFCARP) AS A_Karsilanan
    	INTO #AltStokToplamlar
    	FROM ALTSTOK
    	WHERE Fatura_FID = @fatura_ID
    	GROUP BY AltStokSiparis_FID, Boyut1_FID, Boyut2_FID;
    
    	-- Güncelleme işlemi
    	UPDATE A_S
    	SET KARSILANAN = A_T.A_Karsilanan / COALESCE(A_S.REFCARP, 1)
    	FROM ALTSTOKSIPARIS A_S
    	LEFT JOIN #AltStokToplamlar A_T
        ON A_T.AltStokSiparis_FID = A_S.AltStokSiparis_ID
        AND A_T.Boyut1_FID = A_S.Boyut1_FID
        AND A_T.Boyut2_FID = A_S.Boyut2_FID
    	where SiparisDT_FID in (select SiparisDT_FID from FATURADT WHERE Fatura_FID = @fatura_ID);
    
    	DROP TABLE #AltStokToplamlar;
    	END
    
    SET Context_Info 0x44444;
    END
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$FaturaAltStokBilgileriniYaz.md`</small>
