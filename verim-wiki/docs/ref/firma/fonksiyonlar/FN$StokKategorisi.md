# FN$StokKategorisi

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Bir stoğun kategori yolu.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@stokid` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_ID` | int |  |  |
| 2 | `KategoriString` | nvarchar(4000) | ✓ |  |
| 3 | `Kategori_ID` | nvarchar(4000) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `StokKart_ID, StokKategori_FID`
- [STOKKATEGORI](../tablolar/STOKKATEGORI.md) — kolonlar: `KategoriAdi, StokKategori_FID, StokKategori_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:14 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2025-08-16 15:38:03 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 61acea3d10)"

    ````sql
    
    
    
    CREATE FUNCTION [dbo].[FN$StokKategorisi](@stokid INT)
    RETURNS TABLE
    AS
    RETURN
    
    Select StokKart_ID,
    REPLACE(REPLACE(REPLACE(CONCAT(QUOTENAME(K5.KategoriAdi),
    QUOTENAME(K4.KategoriAdi),
    QUOTENAME(K3.KategoriAdi),
    QUOTENAME(K2.KategoriAdi),
    QUOTENAME(K.KategoriAdi)),'][','.'),'[',''),']','')KategoriString,
    REPLACE(REPLACE(REPLACE(CONCAT(QUOTENAME(K5.KategoriAdi),
    QUOTENAME(K4.StokKategori_ID),
    QUOTENAME(K3.StokKategori_ID),
    QUOTENAME(K2.StokKategori_ID),
    QUOTENAME(K.StokKategori_ID)),'][','.'),'[',''),']','')Kategori_ID
    from STOKKART S
    Left Join STOKKATEGORI K on K.StokKategori_ID = S.StokKategori_FID
    Left Join STOKKATEGORI K2 on K2.StokKategori_ID = K.StokKategori_FID
    Left Join STOKKATEGORI K3 on K3.StokKategori_ID = K2.StokKategori_FID
    Left Join STOKKATEGORI K4 on K4.StokKategori_ID = K3.StokKategori_FID
    Left Join STOKKATEGORI K5 on K5.StokKategori_ID = K4.StokKategori_FID
    Where S.StokKart_ID = @stokid
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$StokKategorisi.md`</small>
