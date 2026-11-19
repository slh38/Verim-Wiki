# SP$DegisenStokToplamlari

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> DEGISENSATIR kuyruğundaki stokların toplamlarını FATURADT + STOKFISIDT'den (depo transferi hariç) toplu hesaplar, STOKKART'a yazar, kuyruğu siler. Hatalı: VerilenKonsinye için CIKANMIKTAR yerine GIRENMIKTAR topluyor.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [DEGISENSATIR](../tablolar/DEGISENSATIR.md)

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md)
- [STOKFISIDT](../tablolar/STOKFISIDT.md)
- [STOKKART](../tablolar/STOKKART.md)

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[SP$FisStokToplamlari](../prosedurler/SP$FisStokToplamlari.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:12 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:21 |
| Sip·V1 | siparis | A | 2026-02-03 09:32:19 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2025-12-02 12:02:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 6dd7ab7dbc)"

    ````sql
    CREATE PROC [dbo].[SP$DegisenStokToplamlari]
    AS
    BEGIN
        SET NOCOUNT ON;
    
        -- 1. Değişen Stok Listesi
        SELECT StokKart_FID INTO #stoklist FROM DEGISENSATIR;
    
        -- 2. Stok Hareketleri (tek seferde alınır)
        SELECT
            ISLEMKODU,
            StokKart_FID,
            ISLEMTARIHI,
            MIKTARI,
            REFCARP,
            GIRENMIKTAR,
            CIKANMIKTAR,
            DVZBIRIMFIYAT,
            DVZTOPLAMMALIYET,
            Kalite
        INTO #stokhareket
        FROM (
            SELECT ISLEMKODU, StokKart_FID, ISLEMTARIHI, MIKTARI, REFCARP, GIRENMIKTAR, CIKANMIKTAR, DVZBIRIMFIYAT, DVZTOPLAMMALIYET, Kalite
            FROM FATURADT
            WHERE StokKart_FID IN (SELECT StokKart_FID FROM #stoklist)
    
            UNION ALL
    
            SELECT ISLEMKODU, StokKart_FID, ISLEMTARIHI, MIKTARI, REFCARP, GIRENMIKTAR, CIKANMIKTAR, DVZBIRIMFIYAT, DVZTOPLAMMALIYET, NULL
            FROM STOKFISIDT
            WHERE StokKart_FID IN (SELECT StokKart_FID FROM #stoklist)
                  AND ISLEMKODU <> 'ST_DepoTransferi'
        ) AS hareketler;
    
        -- 3. Toplu Hesaplamalar
        SELECT
            h.StokKart_FID,
            Giren = SUM(h.GIRENMIKTAR),
            Cikan = SUM(h.CIKANMIKTAR),
            AlisMiktari = SUM(CASE WHEN ISLEMKODU <> 'FT_SatisIade' THEN GIRENMIKTAR ELSE 0 END),
            DovizToplamMaliyet = SUM(CASE WHEN ISLEMKODU IN ('FT_Alis','FT_AlisIK','FT_Mustahsil') THEN DVZTOPLAMMALIYET ELSE 0 END),
            AlinanKonsinye = SUM(CASE WHEN ISLEMKODU IN ('IR_KonsinyeGiris','IR_EmanetGiris') THEN GIRENMIKTAR ELSE 0 END),
            VerilenKonsinye = SUM(CASE WHEN ISLEMKODU IN ('IR_KonsinyeCikis','IR_EmanetCikis') THEN GIRENMIKTAR ELSE 0 END),
            Kalite = SUM(CASE WHEN ISLEMKODU LIKE '%IR_Emanet%' THEN ISNULL(Kalite,0) * ISNULL(MIKTARI,0) ELSE 0 END)
                     / NULLIF(SUM(CASE WHEN ISLEMKODU LIKE '%IR_Emanet%' THEN ISNULL(MIKTARI,0) * ISNULL(REFCARP,0) ELSE 0 END), 0),
            SonSatis = MAX(CASE WHEN ISLEMKODU IN ('FT_Satis','FT_Ihracat','FT_SatisIK') THEN ISLEMTARIHI ELSE NULL END),
            SonAlis = MAX(CASE WHEN ISLEMKODU IN ('FT_Alis','FT_AlisIK','FT_Mustahsil') THEN ISLEMTARIHI ELSE NULL END)
        INTO #stok_ozet
        FROM #stokhareket h
        GROUP BY h.StokKart_FID;
    
        -- 4. Satış ve Alış Fiyatları (Son tarihlere göre)
        SELECT h.StokKart_FID, MAX(h.DVZBIRIMFIYAT) AS SATISFIYATI
        INTO #son_satisfiyati
        FROM #stokhareket h
        INNER JOIN #stok_ozet o ON o.StokKart_FID = h.StokKart_FID AND h.ISLEMTARIHI = o.SonSatis
        WHERE ISLEMKODU IN ('FT_Satis','FT_Ihracat','FT_SatisIK')
        GROUP BY h.StokKart_FID;
    
        SELECT
            h.StokKart_FID,
            ALISFIYATI = CASE WHEN SUM(h.GIRENMIKTAR) > 0 THEN SUM(h.DVZTOPLAMMALIYET) / SUM(h.GIRENMIKTAR) ELSE NULL END
        INTO #son_alisfiyati
        FROM #stokhareket h
        INNER JOIN #stok_ozet o ON o.StokKart_FID = h.StokKart_FID AND h.ISLEMTARIHI = o.SonAlis
        WHERE ISLEMKODU IN ('FT_Alis','FT_AlisIK','FT_Mustahsil')
        GROUP BY h.StokKart_FID;
    
        --Güncelleme
        UPDATE s
        SET
            GIREN = o.Giren,
            CIKAN = o.Cikan,
            AlisMiktari = o.AlisMiktari,
            DovizToplamMaliyet = o.DovizToplamMaliyet,
            AlinanKonsinye = o.AlinanKonsinye,
            VerilenKonsinye = o.VerilenKonsinye,
            Kalite = o.Kalite,
            SonHareketTarihi = o.SonSatis,
            SATISFIYATI = sf.SATISFIYATI,
            ALISFIYATI = af.ALISFIYATI
        FROM STOKKART s
        INNER JOIN #stok_ozet o ON o.StokKart_FID = s.StokKart_ID
        LEFT JOIN #son_satisfiyati sf ON sf.StokKart_FID = s.StokKart_ID
        LEFT JOIN #son_alisfiyati af ON af.StokKart_FID = s.StokKart_ID;
    
        DELETE FROM DEGISENSATIR;
    
        DROP TABLE #stoklist, #stokhareket, #stok_ozet, #son_satisfiyati, #son_alisfiyati;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$DegisenStokToplamlari.md`</small>
