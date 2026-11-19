# __GeraPOSKategoriyeGoreStoklariGetir

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> POS'ta kategori butonuna basınca o kategorinin ürünlerini varsayılan satış fiyatıyla listeler (SECENEK.FiyatGrubu_FID).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@KategoriId` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `BirimFiyati, FiyatGrubu_FID, KdvDurumKodu, StokKart_FID`
- [SECENEK](../tablolar/SECENEK.md) — kolonlar: `FiyatGrubu_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `DurumKodu, KDV, RETAILSIRA, STOKADI, StokKart_ID, StokKategori2_FID, StokKategori3_FID, StokKategori_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:24 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:46 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:03 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:43 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:19 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:49 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:42 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash f31c1a9942)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__GeraPOSKategoriyeGoreStoklariGetir]
    	@KategoriId INT
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    	DECLARE
    		@FiyatGrubuFId INT = (SELECT FiyatGrubu_FID FROM SECENEK)
    
    	SELECT StokKart_ID, STOKADI, ISNULL(KDV, 1) as KDV, ISNULL((SELECT TOP(1) ISNULL(BirimFiyati, 0) FROM FIYAT AS fiyat WHERE(StokKart_FID = stok.StokKart_ID) AND(FiyatGrubu_FID = (SELECT FiyatGrubu_FID FROM SECENEK))), 0) AS Birim_Fiyat,
    	ISNULL((SELECT TOP(1) ISNULL(KdvDurumKodu, 'Kdv_Haric') FROM FIYAT AS fiyat WHERE(StokKart_FID = stok.StokKart_ID) AND(FiyatGrubu_FID = (SELECT FiyatGrubu_FID FROM SECENEK))), 'Kdv_Haric') AS KdvDurumKodu,
    
    	(CASE WHEN ISNULL(stok.RETAILSIRA, 0) = 0 THEN 9999999 WHEN ISNULL(stok.RETAILSIRA, 0) > 0 THEN(SELECT stok.RETAILSIRA) END) AS STOKSIRASI FROM STOKKART AS stok WHERE(StokKategori_FID = @KategoriId OR StokKategori2_FID = @KategoriId OR StokKategori3_FID = @KategoriId) AND DurumKodu = 'Aktif' ORDER BY STOKSIRASI
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__GeraPOSKategoriyeGoreStoklariGetir.md`</small>
