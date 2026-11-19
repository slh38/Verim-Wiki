# FN$SonAlisSatisKdvsi

**Tür:** Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Bir stoğun son alış ya da son satış fiyatı ve KDV durumu/oranı (@Tip = 'Satis'/'Alis').

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@StokKart_ID` | int |  |
| 2 | `@Tip` | varchar(5) |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `SonSatisFiyati` | decimal(18,6) | ✓ |  |
| 2 | `SonIslemTarihi` | datetime | ✓ |  |
| 3 | `Kdv_Durumu` | varchar(10) | ✓ |  |
| 4 | `Kdv_Orani` | decimal(18,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FATURA](../tablolar/FATURA.md) — kolonlar: `Fatura_ID, KdvDurumKodu`
- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `DVZBIRIMFIYAT, FaturaDT_ID, Fatura_FID, ISLEMKODU, ISLEMTARIHI, KDV, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:19 |
| Rest·Altın | restoran | A | 2023-01-07 17:17:08 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:49 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 091011feea)"

    ````sql
    
    
    CREATE FUNCTION [FN$SonAlisSatisKdvsi]
    (
    	@StokKart_ID int,
    	@Tip varchar(5)
    )
    RETURNS  @table_variable TABLE (SonSatisFiyati DECIMAL(18,6), SonIslemTarihi DateTime,Kdv_Durumu varchar(10),Kdv_Orani DECIMAL(18,6)) AS
    
    BEGIN
    	DECLARE @SonFiyat DECIMAL(18,6),
    			@SonTarih DateTime,
    			@KdvDurumu varchar(10),
    			@KdvOrani DECIMAL(18,6)
    
    	if @Tip = 'Satis'
    	begin
    	SELECT Top(1) @SonFiyat = DVZBIRIMFIYAT, @SonTarih = ISLEMTARIHI, @KdvDurumu = F.KdvDurumKodu, @KdvOrani = FD.KDV
    	From FATURADT FD
    	Left Join FATURA F on Fatura_ID = Fatura_FID
    	Where StokKart_FID = @StokKart_ID and (FD.ISLEMKODU ='FT_Satis' or FD.ISLEMKODU ='FT_Ihracat')
    	Order by ISLEMTARIHI DESC,FaturaDT_ID DESC
    	end
    
    	if @Tip = 'Alis'
    	begin
    	SELECT Top(1) @SonFiyat = DVZBIRIMFIYAT, @SonTarih = ISLEMTARIHI, @KdvDurumu = F.KdvDurumKodu, @KdvOrani = FD.KDV
    	From FATURADT FD
    	Left Join FATURA F on Fatura_ID = Fatura_FID
    	Where StokKart_FID = @StokKart_ID and (FD.ISLEMKODU ='FT_Alis' or FD.ISLEMKODU ='FT_Ihracat')
    	Order by ISLEMTARIHI DESC,FaturaDT_ID DESC
    	end
    
    	INSERT INTO  @table_variable VALUES(@SonFiyat, @SonTarih, @KdvDurumu, @KdvOrani)
    RETURN
    
    END
    
    
    
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$SonAlisSatisKdvsi.md`</small>
