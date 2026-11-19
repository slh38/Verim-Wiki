# FN$StokMevcut

**Tür:** Skaler Fonksiyon · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Bir stoğun belirli depodaki mevcudu (FATURADT + STOKFISIDT giren − çıkan).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 0 | `(dönüş)` | decimal(18,6) | OUTPUT |
| 1 | `@StokKart_ID` | int |  |
| 2 | `@Depolar_ID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, Depolar_FID, GIRENMIKTAR, StokKart_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `CIKANMIKTAR, Depolar_FID, GIRENMIKTAR, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:17 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:38 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash b1d18c22da)"

    ````sql
    
    
    CREATE FUNCTION dbo.[FN$StokMevcut]
    (
    	@StokKart_ID int,
    	@Depolar_ID int
    )
    RETURNS decimal(18,6) AS
    
    BEGIN
    	DECLARE @Mevcut DECIMAL(18,6), @Giren DECIMAL(18,6), @Cikan DECIMAL(18,6), @Say int, @Say2 int
    
    	Select @Giren = SUM(GIRENMIKTAR),
    	@Cikan = SUM(CIKANMIKTAR),
    	@Say = COUNT(*)
    	From FATURADT Where StokKart_FID = @StokKart_ID and Depolar_FID = @Depolar_ID
    
    	Set @Mevcut = Coalesce(@Giren,0) - Coalesce(@Cikan,0)
    
    	Select @Giren = SUM(GIRENMIKTAR),
    	@Cikan = SUM(CIKANMIKTAR),
    	@Say2 = COUNT(*)
    	From STOKFISIDT Where StokKart_FID = @StokKart_ID and Depolar_FID = @Depolar_ID
    
    	Set @Mevcut = @Mevcut + Coalesce(@Giren,0) - Coalesce(@Cikan,0)
    	if @Say = Null and @Say2 = Null Set @Mevcut = Null
    
    RETURN @Mevcut
    
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$StokMevcut.md`</small>
