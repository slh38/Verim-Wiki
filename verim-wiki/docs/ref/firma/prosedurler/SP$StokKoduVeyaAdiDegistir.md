# SP$StokKoduVeyaAdiDegistir

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Stok kodu/adı değişince belge satırlarındaki kopyaları (fatura, sipariş, üretim, reçete, periyodik fatura) günceller.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@stokKart_ID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [PERFATURADT](../tablolar/PERFATURADT.md) — kolonlar: `KODU`
- [URETIMDT](../tablolar/URETIMDT.md) — kolonlar: `HAMMDKODU`
- [URETIMMAMUL](../tablolar/URETIMMAMUL.md) — kolonlar: `STOKKODU`
- [URETIMRCT](../tablolar/URETIMRCT.md) — kolonlar: `ANAMAMULKODU`
- [URETIMRCTDT](../tablolar/URETIMRCTDT.md) — kolonlar: `HAMSTOKKODU`
- [URETIMRCTDTDT](../tablolar/URETIMRCTDTDT.md) — kolonlar: `HAMSTOKKODU`

## Okuduğu tablolar / view'lar

- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `STOKKODU, StokKart_ID`
- [View_FaturaDt](../viewler/View_FaturaDt.md) — kolonlar: `StokKart_FID`
- [View_SIPARISDT](../viewler/View_SIPARISDT.md) — kolonlar: `StokKart_FID`
- [View_STOKFISIDT](../viewler/View_STOKFISIDT.md) — kolonlar: `StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:20 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:50 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:11 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:55 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:42 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:49 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 5053861a50)"

    ````sql
    
    
    CREATE PROC [SP$StokKoduVeyaAdiDegistir]
    	(
    	@stokKart_ID	INT
    	)
    AS
    BEGIN
    
    DECLARE	@updatedStokKodu	varchar(100);
    
    SELECT	@updatedStokKodu = STOKKODU
    		FROM STOKKART
    		WHERE StokKart_ID = @stokKart_ID;
    
    UPDATE View_FaturaDt SET KODU = @updatedStokKodu WHERE StokKart_FID = @stokKart_ID;
    UPDATE View_SIPARISDT SET KODU = @updatedStokKodu WHERE StokKart_FID = @stokKart_ID;
    UPDATE View_STOKFISIDT SET KODU = @updatedStokKodu WHERE StokKart_FID = @stokKart_ID;
    UPDATE PERFATURADT SET KODU = @updatedStokKodu WHERE StokKart_FID = @stokKart_ID;
    UPDATE URETIMRCTDTDT SET HAMSTOKKODU = @updatedStokKodu WHERE HamStokKart_FID = @stokKart_ID;
    UPDATE URETIMRCTDT SET HAMSTOKKODU = @updatedStokKodu WHERE StokKart_FID = @stokKart_ID;
    UPDATE URETIMRCT SET ANAMAMULKODU = @updatedStokKodu WHERE StokKart_FID = @stokKart_ID;
    UPDATE URETIMMAMUL SET STOKKODU = @updatedStokKodu WHERE StokKart_FID = @stokKart_ID;
    UPDATE URETIMDT SET HAMMDKODU = @updatedStokKodu WHERE StokKart_FID = @stokKart_ID;
    
    RETURN
    END
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$StokKoduVeyaAdiDegistir.md`</small>
