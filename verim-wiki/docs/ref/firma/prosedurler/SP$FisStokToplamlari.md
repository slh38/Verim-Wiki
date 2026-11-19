# SP$FisStokToplamlari

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> Bir belgenin (fatura/stok fişi) stoklarının toplamlarını belge tipine göre günceller; depo transferinde SP$DepoTransferiSatirlari'nı çağırır.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@belge_ID` | int |  |
| 2 | `@belgetipi` | varchar(1) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [ALTSTOK](../tablolar/ALTSTOK.md)
- [DEGISENSATIR](../tablolar/DEGISENSATIR.md)
- [FATURADT](../tablolar/FATURADT.md)
- [STOKFISI](../tablolar/STOKFISI.md) — kolonlar: `ISLEMKODU, StokFisi_ID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md)
- [STOKKART](../tablolar/STOKKART.md)

## Çağırdığı prosedür / fonksiyonlar

[SP$DegisenStokToplamlari](../prosedurler/SP$DegisenStokToplamlari.md), [SP$DepoTransferiSatirlari](../prosedurler/SP$DepoTransferiSatirlari.md), [SP$FaturaAltStokBilgileriniYaz](../prosedurler/SP$FaturaAltStokBilgileriniYaz.md), [SP$FaturaIrsaliyesiOlustur](../prosedurler/SP$FaturaIrsaliyesiOlustur.md), [SP$IrsaliyeAltStokBilgileriniYaz](../prosedurler/SP$IrsaliyeAltStokBilgileriniYaz.md), [SP$StokFisiAltStokBilgileriniYaz](../prosedurler/SP$StokFisiAltStokBilgileriniYaz.md)

## Bu nesneyi kullananlar

[__FaturaIptal](../prosedurler/__FaturaIptal.md), [__FaturaIptalKaldir](../prosedurler/__FaturaIptalKaldir.md), [__FaturaWebIslemleri](../prosedurler/__FaturaWebIslemleri.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:18 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:22 |
| Sip·V1 | siparis | A | 2026-02-03 09:32:20 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2025-12-02 12:02:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:48 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash d89b277653)"

    ````sql
    
    
    
    CREATE PROC [dbo].[SP$FisStokToplamlari]
    (
        @belge_ID int,
    	@belgetipi varchar(1)
    )
    AS
    BEGIN
    	DECLARE @RC int;
    
        SET NOCOUNT ON;  -- Suppresses row count messages to reduce network overhead
    
        -- Create a temporary table for the stock list (small set, indexed for fast lookups)
        CREATE TABLE #StokList (
            StokKart_FID int PRIMARY KEY
        );
    
    	if (@belgetipi = 'F') or (@belgetipi = 'f')
    		begin
    		INSERT INTO #StokList (StokKart_FID)
    		SELECT DISTINCT StokKart_FID
    		FROM FATURADT
    		WHERE StokKart_FID IS NOT NULL AND Fatura_FID = @belge_ID;
    		end;
    
    	if @belgetipi = 'I' or @belgetipi = 'i'
    		begin
    		INSERT INTO #StokList (StokKart_FID)
    		SELECT DISTINCT StokKart_FID
    		FROM FATURADT
    		WHERE StokKart_FID IS NOT NULL AND Irsaliye_FID = @belge_ID;
    		end;
    
    	if @belgetipi = 'S' or @belgetipi = 's'
    		begin
    		INSERT INTO #StokList (StokKart_FID)
    		SELECT DISTINCT StokKart_FID
    		FROM STOKFISIDT
    		WHERE StokKart_FID IS NOT NULL AND StokFisi_FID = @belge_ID;
    		end;
    
        -- Early exit if no relevant stocks
        IF NOT EXISTS (SELECT 1 FROM #StokList)
        BEGIN
            DROP TABLE #StokList;
            RETURN;
        END
    
        -- Materialize the UNION (stokhareket) into a temp table once for reuse
        -- This avoids recomputing the expensive UNION multiple times across CTEs
        -- Assume data types based on common schema; adjust if needed
        CREATE TABLE #StokHareket (
        Tip char(1),
        ID int,
        ISLEMKODU varchar(50),
        StokKart_FID int,
        ISLEMTARIHI datetime,
        MIKTARI decimal(18, 6),
        REFCARP decimal(18, 6),
        GIRENMIKTAR decimal(18, 6),
        CIKANMIKTAR decimal(18, 6),
        DVZBIRIMFIYAT decimal(18, 6),
        DVZTOPLAMMALIYET decimal(18, 6),
        Kalite decimal(18, 6)
    );
    
            CREATE NONCLUSTERED INDEX IX_StokHareket_Stok
        ON #StokHareket(StokKart_FID);
    
    CREATE NONCLUSTERED INDEX IX_StokHareket_Date_Kod
        ON #StokHareket(ISLEMTARIHI, ISLEMKODU)
        INCLUDE (DVZBIRIMFIYAT, DVZTOPLAMMALIYET, GIRENMIKTAR, MIKTARI, REFCARP, Kalite);
    
    
        -- Insert from FATURADT (current invoice lines)
        INSERT INTO #StokHareket (Tip, ID, ISLEMKODU, StokKart_FID, ISLEMTARIHI, MIKTARI, REFCARP, GIRENMIKTAR, CIKANMIKTAR, DVZBIRIMFIYAT, DVZTOPLAMMALIYET, Kalite)
        SELECT 'F', FaturaDT_ID, ISLEMKODU, StokKart_FID, ISLEMTARIHI, MIKTARI, REFCARP, GIRENMIKTAR, CIKANMIKTAR, DVZBIRIMFIYAT, DVZTOPLAMMALIYET, Kalite
        FROM FATURADT
        WHERE StokKart_FID IN (SELECT StokKart_FID FROM #StokList);
    
        -- Insert from STOKFISIDT (historical movements, excluding transfers)
        INSERT INTO #StokHareket (Tip, ID, ISLEMKODU, StokKart_FID, ISLEMTARIHI, MIKTARI, REFCARP, GIRENMIKTAR, CIKANMIKTAR, DVZBIRIMFIYAT, DVZTOPLAMMALIYET, Kalite)
        SELECT 'S', StokFisiDT_ID, ISLEMKODU, StokKart_FID, ISLEMTARIHI, MIKTARI, REFCARP, GIRENMIKTAR, CIKANMIKTAR, DVZBIRIMFIYAT, DVZTOPLAMMALIYET, NULL
        FROM STOKFISIDT
        WHERE StokKart_FID IN (SELECT StokKart_FID FROM #StokList)
          AND ISLEMKODU <> 'ST_DepoTransferi';
    
        -- Compute aggregates using the materialized temp table (single pass where possible)
        -- stoktoplamlari
        CREATE TABLE #StokToplamlari (
            StokKart_FID int PRIMARY KEY,
            Giren decimal(18, 6),
            Cikan decimal(18, 6)
        );
        INSERT INTO #StokToplamlari (StokKart_FID, Giren, Cikan)
        SELECT StokKart_FID, SUM(GIRENMIKTAR), SUM(CIKANMIKTAR)
        FROM #StokHareket
        GROUP BY StokKart_FID;
    
        -- alislar
        CREATE TABLE #Alislar (
            StokKart_FID int PRIMARY KEY,
            Giren decimal(18, 6)
        );
        INSERT INTO #Alislar (StokKart_FID, Giren)
        SELECT StokKart_FID, SUM(GIRENMIKTAR)
        FROM #StokHareket
        WHERE ISLEMKODU <> 'FT_SatisIade'
        GROUP BY StokKart_FID;
    
        -- dovizmaliyet
        CREATE TABLE #DovizMaliyet (
            StokKart_FID int PRIMARY KEY,
            DovizTM decimal(18, 6)
        );
        INSERT INTO #DovizMaliyet (StokKart_FID, DovizTM)
        SELECT StokKart_FID, SUM(DVZTOPLAMMALIYET)
        FROM #StokHareket
        WHERE ISLEMKODU IN ('FT_Alis', 'FT_AlisIK', 'FT_Mustahsil')
        GROUP BY StokKart_FID;
    
        -- a_konsinye
        CREATE TABLE #A_Konsinye (
            StokKart_FID int PRIMARY KEY,
            AlinanKonsinye decimal(18, 6)
        );
        INSERT INTO #A_Konsinye (StokKart_FID, AlinanKonsinye)
        SELECT StokKart_FID, SUM(GIRENMIKTAR)
        FROM #StokHareket
        WHERE ISLEMKODU IN ('IR_KonsinyeGiris', 'IR_EmanetGiris')
        GROUP BY StokKart_FID;
    
        -- v_konsinye
        CREATE TABLE #V_Konsinye (
            StokKart_FID int PRIMARY KEY,
            VerilenKonsinye decimal(18, 6)
        );
        INSERT INTO #V_Konsinye (StokKart_FID, VerilenKonsinye)
        SELECT StokKart_FID, SUM(GIRENMIKTAR)
        FROM #StokHareket
        WHERE ISLEMKODU IN ('IR_KonsinyeCikis', 'IR_EmanetCikis')
        GROUP BY StokKart_FID;
    
        -- kalite (only for emanet movements; handle division by zero)
        CREATE TABLE #Kalite (
            StokKart_FID int PRIMARY KEY,
            Kalite decimal(18, 6)
        );
        INSERT INTO #Kalite (StokKart_FID, Kalite)
        SELECT
            StokKart_FID,
            CASE
                WHEN SUM(COALESCE(MIKTARI, 0) * COALESCE(REFCARP, 0)) > 0
                THEN SUM(COALESCE(Kalite, 0) * COALESCE(MIKTARI, 0)) / SUM(COALESCE(MIKTARI, 0) * COALESCE(REFCARP, 0))
                ELSE NULL
            END AS Kalite
        FROM #StokHareket
        WHERE ISLEMKODU LIKE '%IR_Emanet%'
        GROUP BY StokKart_FID;
    
        -- sonsatistarihi + sonsatisfiyati (combined: find max date and max price on that date using window functions)
        CREATE TABLE #SonSatis (
            StokKart_FID int PRIMARY KEY,
            sonsatis datetime,
            sonfiyat decimal(18, 6)
        );
        WITH SalesRanked AS (
            SELECT
                StokKart_FID,
                ISLEMTARIHI,
                DVZBIRIMFIYAT,
                ROW_NUMBER() OVER (PARTITION BY StokKart_FID ORDER BY ISLEMTARIHI DESC, ID DESC) AS rn  -- Tie-breaker if same date
            FROM #StokHareket
            WHERE ISLEMKODU IN ('FT_Satis', 'FT_Ihracat', 'FT_SatisIK')
        ),
        SalesMaxDate AS (
            SELECT StokKart_FID, MAX(ISLEMTARIHI) AS max_sonsatis
            FROM SalesRanked
            GROUP BY StokKart_FID
        )
        INSERT INTO #SonSatis (StokKart_FID, sonsatis, sonfiyat)
        SELECT
            smd.StokKart_FID,
            smd.max_sonsatis,
            MAX(sr.DVZBIRIMFIYAT) AS sonfiyat  -- Max price on the latest date
        FROM SalesMaxDate smd
        INNER JOIN SalesRanked sr ON sr.StokKart_FID = smd.StokKart_FID AND sr.ISLEMTARIHI = smd.max_sonsatis
        GROUP BY smd.StokKart_FID, smd.max_sonsatis;
    
        -- sonalistarihi + sonalisfiyati (combined: sum on max date)
        CREATE TABLE #SonAlis (
            StokKart_FID int PRIMARY KEY,
            sonalis datetime,
            t_maliyet decimal(18, 6),
            t_miktar decimal(18, 6)
        );
        WITH PurchasesRanked AS (
            SELECT
                StokKart_FID,
                ISLEMTARIHI,
                DVZTOPLAMMALIYET,
                GIRENMIKTAR,
                ROW_NUMBER() OVER (PARTITION BY StokKart_FID ORDER BY ISLEMTARIHI DESC, ID DESC) AS rn
            FROM #StokHareket
            WHERE ISLEMKODU IN ('FT_Alis', 'FT_AlisIK', 'FT_Mustahsil')
        ),
        PurchasesMaxDate AS (
            SELECT StokKart_FID, MAX(ISLEMTARIHI) AS max_sonalis
            FROM PurchasesRanked
            GROUP BY StokKart_FID
        )
        INSERT INTO #SonAlis (StokKart_FID, sonalis, t_maliyet, t_miktar)
        SELECT
            pmd.StokKart_FID,
            pmd.max_sonalis,
            COALESCE(SUM(pr.DVZTOPLAMMALIYET), 0) AS t_maliyet,
            COALESCE(SUM(pr.GIRENMIKTAR), 0) AS t_miktar
        FROM PurchasesMaxDate pmd
        INNER JOIN PurchasesRanked pr ON pr.StokKart_FID = pmd.StokKart_FID AND pr.ISLEMTARIHI = pmd.max_sonalis
        GROUP BY pmd.StokKart_FID, pmd.max_sonalis;
    
        -- Perform the UPDATE using pre-aggregated temp tables (efficient joins on indexed keys)
        UPDATE sk
        SET
            GIREN = COALESCE(st.Giren, 0),
            CIKAN = COALESCE(st.Cikan, 0),
            AlisMiktari = COALESCE(a.Giren, 0),
            DovizToplamMaliyet = COALESCE(dm.DovizTM, 0),
            AlinanKonsinye = COALESCE(ak.AlinanKonsinye, 0),
            VerilenKonsinye = COALESCE(vk.VerilenKonsinye, 0),
            SonHareketTarihi = ss.sonsatis,
            SATISFIYATI = ss.sonfiyat,
            ALISFIYATI = CASE WHEN sa.t_miktar > 0 THEN sa.t_maliyet / sa.t_miktar ELSE NULL END,
            Kalite = k.Kalite
        FROM STOKKART sk
        LEFT JOIN #StokToplamlari st ON st.StokKart_FID = sk.StokKart_ID
        LEFT JOIN #Alislar a ON a.StokKart_FID = sk.StokKart_ID
        LEFT JOIN #DovizMaliyet dm ON dm.StokKart_FID = sk.StokKart_ID
        LEFT JOIN #A_Konsinye ak ON ak.StokKart_FID = sk.StokKart_ID
        LEFT JOIN #V_Konsinye vk ON vk.StokKart_FID = sk.StokKart_ID
        LEFT JOIN #Kalite k ON k.StokKart_FID = sk.StokKart_ID
        LEFT JOIN #SonSatis ss ON ss.StokKart_FID = sk.StokKart_ID
        LEFT JOIN #SonAlis sa ON sa.StokKart_FID = sk.StokKart_ID
        WHERE sk.StokKart_ID IN (SELECT StokKart_FID FROM #StokList);
    
        -- Cleanup temp tables
        DROP TABLE #StokList;
        DROP TABLE #StokHareket;
        DROP TABLE #StokToplamlari;
        DROP TABLE #Alislar;
        DROP TABLE #DovizMaliyet;
        DROP TABLE #A_Konsinye;
        DROP TABLE #V_Konsinye;
        DROP TABLE #Kalite;
        DROP TABLE #SonSatis;
        DROP TABLE #SonAlis;
    
    	if (@belgetipi = 'F')
    	EXECUTE @RC = [dbo].[SP$FaturaIrsaliyesiOlustur] @belge_ID
    
    	if EXISTS (Select 1 from DEGISENSATIR)
    	EXECUTE @RC = [dbo].[SP$DegisenStokToplamlari]
    
    	if @belgetipi = 'S' or @belgetipi = 's'
    	IF EXISTS(Select StokFisi_ID From STOKFISI Where StokFisi_ID = @belge_ID and ISLEMKODU = 'ST_DepoTransferi')
    	exec SP$DepoTransferiSatirlari @belge_ID
    
    	if EXISTS (select 1 from ALTSTOK)
    	BEGIN
    		if (@belgetipi = 'F') or (@belgetipi = 'f')
    		EXECUTE @RC = [dbo].[SP$FaturaAltStokBilgileriniYaz] @belge_ID
    
    		if @belgetipi = 'I' or @belgetipi = 'i'
    		EXECUTE @RC = [dbo].[SP$IrsaliyeAltStokBilgileriniYaz] @belge_ID
    
    		if @belgetipi = 'S' or @belgetipi = 's'
    		EXECUTE @RC = [dbo].[SP$StokFisiAltStokBilgileriniYaz] @belge_ID
    	END
    
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$FisStokToplamlari.md`</small>
