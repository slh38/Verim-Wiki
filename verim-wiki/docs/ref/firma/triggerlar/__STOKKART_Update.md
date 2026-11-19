# __STOKKART_Update

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Stok kartı her güncellendiğinde, ürünün aktif olduğu tüm web/pazar yeri kanalları için __AKTARIM kuyruğuna senkron işi açan (küme tabanlı) trigger — pazar yeri stok/fiyat/ürün senkronizasyonunun ana tetikleyicisi.

## Trigger bilgisi

- **Tablo:** [STOKKART](../tablolar/STOKKART.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Açıklama

## Ne yapar

1. `inserted` ⋈ `deleted` + her kanalın eşleştirme tablosundaki aktiflik bayrağı → `#Src` (tek seferde, çok satırlı UPDATE'i destekler).
2. Kanal başına iş listesi `#Work (Kart_Id, Oncelik, Tur)`:

| Kanal (`__AKTARIM.Tur`) | Koşul | Oncelik |
|---|---|---|
| `ticimax` | `WebteYayinla = 1` ve WebStokKart_ID değişmemiş | 9 |
| `n11` | `__N11_STOK.N11_Aktif` veya `N11_Aktif_2` | 0 |
| `HB` | `__HB_STOK.hbAktif` | 0 |
| `EPTT` | `__EPTT_STOK.UrunDurumu` | 0 |
| `TRENDYOL` | `__TY_STOK.Aktif` | 0 |
| `CICEKSEPETI` | `__CICEKSEPETISTOK.Aktif` | 0 |
| `MODANISA` | `__MODANISA_STOK.Aktif` | 0 |
| `woo` | `__WOO_STOK.WooAktif` | 9 |
| `SFMRV` | `__SEFAMERVE_STOK.Aktif` | 0 |
| `PAZARAMA` | `__PAZARAMA_STOK.Aktif` | 0 |
| `IDEFIX` | `__IDEFIX_STOK.Aktif` | 0 |
| `AMAZON` | `__AMAZONSTOK.Aktif` | 0 |

3. Kuyruk kuralı (her kart/kanal için):
    - `insert` kaydı yoksa → `insert` işi aç.
    - `insert` var, `update` yok → `update` işi aç.
    - `update` var ve `Aktarim = 1` (gönderilmiş) → `Aktarim = 0` yap (yeniden gönder).
4. **N11 varyantları:** Çocuk ürün güncellenince ebeveyn ürünün update işi de açılır/yenilenir; çocuğun işi `Aktarim = 1` yapılır.

## __AKTARIM kuyruğu

`Kart_Id` (StokKart_ID / OzelList_ID / StokKategori_ID / CariKart_ID), `Oncelik` (9 ürün, 1 marka, 2 kategori, 0 pazar yeri ürün/stok/fiyat), `Durum` ('insert'/'update'/'delete'), `Tur` (kanal), `Aktarim` (0 bekliyor, 1 gönderildi). Kuyruğu dış entegrasyon servisi tüketir.

## Önemli

STOKKART'taki **her** UPDATE'te çalışır — satış faturası satırı eklendiğinde stok miktarı (GIREN/CIKAN) güncellendiği için de tetiklenir. Pazar yerlerine stok miktarı değişiklikleri bu yolla iletilir.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [__AKTARIM](../tablolar/__AKTARIM.md)
- [__AMAZONSTOK](../tablolar/__AMAZONSTOK.md) — kolonlar: `Aktif, StokKart_FID`
- [__CICEKSEPETISTOK](../tablolar/__CICEKSEPETISTOK.md) — kolonlar: `Aktif, StokKart_FID`
- [__EPTT_STOK](../tablolar/__EPTT_STOK.md) — kolonlar: `StokKart_FID, UrunDurumu`
- [__HB_STOK](../tablolar/__HB_STOK.md) — kolonlar: `StokKart_ID, hbAktif`
- [__IDEFIX_STOK](../tablolar/__IDEFIX_STOK.md) — kolonlar: `Aktif, StokKart_FID`
- [__MODANISA_STOK](../tablolar/__MODANISA_STOK.md) — kolonlar: `Aktif, StokKart_FID`
- [__N11_STOK](../tablolar/__N11_STOK.md) — kolonlar: `N11_Aktif, N11_Aktif_2, N11_ID, N11_UstUrunID, StokKart_ID`
- [__PAZARAMA_STOK](../tablolar/__PAZARAMA_STOK.md) — kolonlar: `Aktif, StokKart_FID`
- [__SEFAMERVE_STOK](../tablolar/__SEFAMERVE_STOK.md) — kolonlar: `Aktif, StokKart_FID`
- [__TY_STOK](../tablolar/__TY_STOK.md) — kolonlar: `Aktif, StokKart_FID`
- [__WOO_STOK](../tablolar/__WOO_STOK.md) — kolonlar: `StokKart_FID, WooAktif`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:34 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:06 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:13 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:50 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:24 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:59 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 30dd36abfc)"

    ````sql
    
    CREATE TRIGGER [dbo].[__STOKKART_Update]
    ON [dbo].[STOKKART]
    AFTER UPDATE
    AS
    BEGIN
        SET NOCOUNT ON;
    
        IF NOT EXISTS (SELECT 1 FROM inserted) RETURN;
    
        -------------------------------------------------------------------
        -- 1) De�i�en stoklar� ve kanal durumlar�n� tek seferde haz�rla
        -------------------------------------------------------------------
        IF OBJECT_ID('tempdb..#Src') IS NOT NULL DROP TABLE #Src;
    
        SELECT
            i.StokKart_ID,
            i.WebStokKart_ID AS WebIdYeni,
            i.WebteYayinla,
            d.WebStokKart_ID AS WebIdEski,
            d.WebteYayinla   AS WebteYayinlaEski,
    
            ISNULL(n11.N11_Aktif, 0)      AS N11Aktif,
            ISNULL(n11.N11_Aktif_2, 0)    AS N11Aktif_2,
            n11.N11_UstUrunID,
            n11p.ParentStokKart_ID        AS N11_ParentStokKart_ID,
    
            ISNULL(hb.hbAktif, 0)         AS hbAktif,
            ISNULL(eptt.UrunDurumu, 0)    AS epttAktif,
            ISNULL(ty.Aktif, 0)           AS tyAktif,
            ISNULL(cs.Aktif, 0)           AS csAktif,
            ISNULL(mn.Aktif, 0)           AS mnAktif,
            ISNULL(woo.WooAktif, 0)       AS wooAktif,
            ISNULL(sm.Aktif, 0)           AS smAktif,
            ISNULL(pz.Aktif, 0)           AS pzrmAktif,
            ISNULL(ix.Aktif, 0)           AS idefixAktif,
            ISNULL(amz.Aktif, 0)          AS amazonAktif
        INTO #Src
        FROM inserted i
        INNER JOIN deleted d
            ON d.StokKart_ID = i.StokKart_ID
    
        OUTER APPLY
        (
            SELECT TOP (1)
                n.N11_Aktif,
                n.N11_Aktif_2,
                n.N11_UstUrunID
            FROM __N11_STOK n
            WHERE n.StokKart_ID = i.StokKart_ID
        ) n11
    
        OUTER APPLY
        (
            SELECT TOP (1)
                p.StokKart_ID AS ParentStokKart_ID
            FROM __N11_STOK c
            INNER JOIN __N11_STOK p
                ON p.N11_ID = c.N11_UstUrunID
               AND p.N11_UstUrunID IS NULL
            WHERE c.StokKart_ID = i.StokKart_ID
        ) n11p
    
        OUTER APPLY (SELECT TOP (1) hbAktif    FROM __HB_STOK           WHERE StokKart_ID  = i.StokKart_ID) hb
        OUTER APPLY (SELECT TOP (1) UrunDurumu FROM __EPTT_STOK         WHERE StokKart_FID = i.StokKart_ID) eptt
        OUTER APPLY (SELECT TOP (1) Aktif      FROM __TY_STOK           WHERE StokKart_FID = i.StokKart_ID) ty
        OUTER APPLY (SELECT TOP (1) Aktif      FROM __CICEKSEPETISTOK   WHERE StokKart_FID = i.StokKart_ID) cs
        OUTER APPLY (SELECT TOP (1) Aktif      FROM __MODANISA_STOK     WHERE StokKart_FID = i.StokKart_ID) mn
        OUTER APPLY (SELECT TOP (1) WooAktif   FROM __WOO_STOK          WHERE StokKart_FID = i.StokKart_ID) woo
        OUTER APPLY (SELECT TOP (1) Aktif      FROM __SEFAMERVE_STOK    WHERE StokKart_FID = i.StokKart_ID) sm
        OUTER APPLY (SELECT TOP (1) Aktif      FROM __PAZARAMA_STOK     WHERE StokKart_FID = i.StokKart_ID) pz
        OUTER APPLY (SELECT TOP (1) Aktif      FROM __IDEFIX_STOK       WHERE StokKart_FID = i.StokKart_ID) ix
        OUTER APPLY (SELECT TOP (1) Aktif      FROM __AMAZONSTOK        WHERE StokKart_FID = i.StokKart_ID) amz;
    
        CREATE UNIQUE CLUSTERED INDEX IX_Src_StokKart_ID ON #Src(StokKart_ID);
    
        -------------------------------------------------------------------
        -- 2) Kanal bazl� i� listesi �ret
        -------------------------------------------------------------------
        IF OBJECT_ID('tempdb..#Work') IS NOT NULL DROP TABLE #Work;
    
        CREATE TABLE #Work
        (
            Kart_Id  INT           NOT NULL,
            Oncelik  INT           NOT NULL,
            Tur      VARCHAR(30)   NOT NULL,
            PRIMARY KEY CLUSTERED (Kart_Id, Oncelik, Tur)
        );
    
        -- ticimax
        INSERT INTO #Work (Kart_Id, Oncelik, Tur)
        SELECT s.StokKart_ID, 9, 'ticimax'
        FROM #Src s
        WHERE s.WebteYayinla = 1
          AND (s.WebIdYeni = s.WebIdEski OR (s.WebIdYeni IS NULL AND s.WebIdEski IS NULL));
    
        -- n11
        INSERT INTO #Work (Kart_Id, Oncelik, Tur)
        SELECT s.StokKart_ID, 0, 'n11'
        FROM #Src s
        WHERE s.N11Aktif = 1 OR s.N11Aktif_2 = 1;
    
        -- HB
        INSERT INTO #Work (Kart_Id, Oncelik, Tur)
        SELECT s.StokKart_ID, 0, 'HB'
        FROM #Src s
        WHERE s.hbAktif = 1;
    
        -- EPTT
        INSERT INTO #Work (Kart_Id, Oncelik, Tur)
        SELECT s.StokKart_ID, 0, 'EPTT'
        FROM #Src s
        WHERE s.epttAktif = 1;
    
        -- TRENDYOL
        INSERT INTO #Work (Kart_Id, Oncelik, Tur)
        SELECT s.StokKart_ID, 0, 'TRENDYOL'
        FROM #Src s
        WHERE s.tyAktif = 1;
    
        -- CICEKSEPETI
        INSERT INTO #Work (Kart_Id, Oncelik, Tur)
        SELECT s.StokKart_ID, 0, 'CICEKSEPETI'
        FROM #Src s
        WHERE s.csAktif = 1;
    
        -- MODANISA
        INSERT INTO #Work (Kart_Id, Oncelik, Tur)
        SELECT s.StokKart_ID, 0, 'MODANISA'
        FROM #Src s
        WHERE s.mnAktif = 1;
    
        -- woo
        INSERT INTO #Work (Kart_Id, Oncelik, Tur)
        SELECT s.StokKart_ID, 9, 'woo'
        FROM #Src s
        WHERE s.wooAktif = 1;
    
        -- SFMRV
        INSERT INTO #Work (Kart_Id, Oncelik, Tur)
        SELECT s.StokKart_ID, 0, 'SFMRV'
        FROM #Src s
        WHERE s.smAktif = 1;
    
        -- PAZARAMA
        INSERT INTO #Work (Kart_Id, Oncelik, Tur)
        SELECT s.StokKart_ID, 0, 'PAZARAMA'
        FROM #Src s
        WHERE s.pzrmAktif = 1;
    
        -- IDEFIX
        INSERT INTO #Work (Kart_Id, Oncelik, Tur)
        SELECT s.StokKart_ID, 0, 'IDEFIX'
        FROM #Src s
        WHERE s.idefixAktif = 1;
    
        -- AMAZON
        INSERT INTO #Work (Kart_Id, Oncelik, Tur)
        SELECT s.StokKart_ID, 0, 'AMAZON'
        FROM #Src s
        WHERE s.amazonAktif = 1;
    
        -------------------------------------------------------------------
        -- 3) Genel mant�k:
        --    a) insert kayd� hi� yoksa insert olu�tur
        --    b) insert var + update yoksa update olu�tur
        --    c) insert var + update var + update.Aktarim=1 ise update.Aktarim=0 yap
        -------------------------------------------------------------------
    
        -- a) insert kayd� yoksa insert olu�tur
        INSERT INTO __AKTARIM (Kart_Id, Oncelik, Durum, Tur)
        SELECT w.Kart_Id, w.Oncelik, 'insert', w.Tur
        FROM #Work w
        WHERE NOT EXISTS
        (
            SELECT 1
            FROM __AKTARIM a
            WHERE a.Kart_Id = w.Kart_Id
              AND a.Oncelik = w.Oncelik
              AND a.Durum   = 'insert'
              AND a.Tur     = w.Tur
        );
    
        -- b) insert var ve Aktarim=1, update yoksa update olu�tur
        INSERT INTO __AKTARIM (Kart_Id, Oncelik, Durum, Tur)
        SELECT w.Kart_Id, w.Oncelik, 'update', w.Tur
        FROM #Work w
        WHERE EXISTS
        (
            SELECT 1
            FROM __AKTARIM ai
            WHERE ai.Kart_Id = w.Kart_Id
              AND ai.Oncelik = w.Oncelik
              AND ai.Durum   = 'insert'
              AND ai.Tur     = w.Tur
              AND ai.Aktarim = 1
        )
        AND NOT EXISTS
        (
            SELECT 1
            FROM __AKTARIM au
            WHERE au.Kart_Id = w.Kart_Id
              AND au.Oncelik = w.Oncelik
              AND au.Durum   = 'update'
              AND au.Tur     = w.Tur
        );
    
        -- c) insert var, update var ve update.Aktarim=1 ise 0 yap
        UPDATE au
           SET au.Aktarim = 0
        FROM __AKTARIM au
        INNER JOIN #Work w
            ON w.Kart_Id = au.Kart_Id
           AND w.Oncelik = au.Oncelik
           AND w.Tur     = au.Tur
        WHERE au.Durum   = 'update'
          AND au.Aktarim = 1
          AND EXISTS
          (
              SELECT 1
              FROM __AKTARIM ai
              WHERE ai.Kart_Id = w.Kart_Id
                AND ai.Oncelik = w.Oncelik
                AND ai.Durum   = 'insert'
                AND ai.Tur     = w.Tur
          );
    
        -------------------------------------------------------------------
        -- 4) N11 �zel parent-child mant���
        --    Orijinal mant�ktaki �zel davran��� koruyoruz
        -------------------------------------------------------------------
        IF OBJECT_ID('tempdb..#N11Child') IS NOT NULL DROP TABLE #N11Child;
    
        SELECT
            s.StokKart_ID,
            s.N11_ParentStokKart_ID
        INTO #N11Child
        FROM #Src s
        WHERE (s.N11Aktif = 1 OR s.N11Aktif_2 = 1)
          AND s.N11_UstUrunID IS NOT NULL
          AND EXISTS
          (
              SELECT 1
              FROM __AKTARIM ai
              WHERE ai.Kart_Id = s.StokKart_ID
                AND ai.Oncelik = 0
                AND ai.Durum   = 'insert'
                AND ai.Tur     = 'n11'
          );
    
        CREATE UNIQUE CLUSTERED INDEX IX_N11Child_StokKart_ID ON #N11Child(StokKart_ID);
    
        -- �ocuk �r�n�n update kayd�n� Aktarim=1 yap
        UPDATE a
           SET a.Aktarim = 1
        FROM __AKTARIM a
        INNER JOIN #N11Child c
            ON c.StokKart_ID = a.Kart_Id
        WHERE a.Oncelik = 0
          AND a.Durum   = 'update'
          AND a.Tur     = 'n11';
    
        -- Parent update kayd� varsa Aktarim=0 yap
        UPDATE a
           SET a.Aktarim = 0
        FROM __AKTARIM a
        INNER JOIN #N11Child c
            ON c.N11_ParentStokKart_ID = a.Kart_Id
        WHERE c.N11_ParentStokKart_ID IS NOT NULL
          AND a.Tur     = 'n11'
          AND a.Durum   = 'update';
    
        -- Parent update kayd� yoksa olu�tur
        INSERT INTO __AKTARIM (Kart_Id, Oncelik, Durum, Tur, Aktarim)
        SELECT DISTINCT
            c.N11_ParentStokKart_ID,
            0,
            'update',
            'n11',
            0
        FROM #N11Child c
        WHERE c.N11_ParentStokKart_ID IS NOT NULL
          AND NOT EXISTS
          (
              SELECT 1
              FROM __AKTARIM a
              WHERE a.Kart_Id = c.N11_ParentStokKart_ID
                AND a.Oncelik = 0
                AND a.Durum   = 'update'
                AND a.Tur     = 'n11'
          );
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__STOKKART_Update.md`</small>
