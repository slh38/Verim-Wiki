# FN$YeniFiyatGetir

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> FN$FiyatGetir'in CTE tabanlı, daha hızlı yeni sürümü (stok/cari/birim/fiyat grubu için fiyat).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@StokKart_ID` | int |  |
| 2 | `@CariKart_ID` | int |  |
| 3 | `@Birim` | varchar(10) |  |
| 4 | `@FiyatGrubu_FID` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Tip` | varchar(1) |  |  |
| 2 | `Birimi` | varchar(10) | ✓ |  |
| 3 | `BirimFiyati` | decimal(18,6) | ✓ |  |
| 4 | `AnaBirimCarpani` | decimal(18,6) | ✓ |  |
| 5 | `IndirimYuzde` | decimal(6,3) | ✓ |  |
| 6 | `ZamYuzde` | decimal(6,3) | ✓ |  |
| 7 | `ParaBirimi` | varchar(5) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `AnaBirimCarpani, BaslangicTarihi, BirimFiyati, Birimi, BitisTarihi, CariKart_FID, FiyatGrubu_FID, IndirimYuzde, ParaBirimi, StokKart_FID, ZamYuzde`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:20 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:38 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:05 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash aee28da90e)"

    ````sql
    
    CREATE FUNCTION [dbo].[FN$YeniFiyatGetir](
    	@StokKart_ID		  INT,
    	@CariKart_ID		  INT,
    	@Birim				  VARCHAR(10),
    	@FiyatGrubu_FID	  INT
    )
    RETURNS TABLE
    AS
    RETURN
    
    with stokfiyat as(
    	Select FiyatGrubu_FID,Birimi,BirimFiyati,ParaBirimi,BaslangicTarihi,BitisTarihi,AnaBirimCarpani,CariKart_FID,IndirimYuzde,ZamYuzde from FIYAT
    	Where StokKart_FID = @StokKart_ID and FiyatGrubu_FID = @FiyatGrubu_FID and Coalesce(BirimFiyati, 0) > 0
    ),
     f_sec_a as(
    	Select '1' as Tip,'A' as Seviye,FiyatGrubu_FID,Birimi,BirimFiyati,ParaBirimi,BaslangicTarihi,BitisTarihi,AnaBirimCarpani,CariKart_FID,IndirimYuzde,ZamYuzde from stokfiyat
    	Where CariKart_FID = 1 and Birimi = @Birim
    ),
     f_sec_b as(
    	Select * from f_sec_a
    	Union
    	Select '1', 'B' as Seviye,FiyatGrubu_FID,Birimi,BirimFiyati,ParaBirimi,BaslangicTarihi,BitisTarihi,AnaBirimCarpani,CariKart_FID,IndirimYuzde,ZamYuzde from stokfiyat
    	Where CariKart_FID = 1 and not exists(select Seviye from f_sec_a)
    ),
     f_sec_c as(
    	Select * from f_sec_b
    	Union
    	Select '1','C' as Seviye,FiyatGrubu_FID,Birimi,BirimFiyati,ParaBirimi,BaslangicTarihi,BitisTarihi,AnaBirimCarpani,CariKart_FID,IndirimYuzde,ZamYuzde from stokfiyat
    	Where CariKart_FID is null and Birimi = @Birim and not exists(select Seviye from f_sec_b)
    ),
     f_sec_d as(
    	Select * from f_sec_c
    	Union
    	Select '1','D' as Seviye,FiyatGrubu_FID,Birimi,BirimFiyati,ParaBirimi,BaslangicTarihi,BitisTarihi,AnaBirimCarpani,CariKart_FID,IndirimYuzde,ZamYuzde from stokfiyat
    	Where CariKart_FID is null and not exists(select Seviye from f_sec_c)
    ),
    indzamlist as(
    	Select StokKart_FID,CariKart_FID,FiyatGrubu_FID,Birimi,AnaBirimCarpani,IndirimYuzde,ZamYuzde from FIYAT
    	Where FiyatGrubu_FID = 1 and BirimFiyati is null and (IndirimYuzde is not null or ZamYuzde is not null)
    	and (Birimi = @Birim or Birimi is null))
    ,
    ind_zam as(
    	Select '2' as Tip,FiyatGrubu_FID,Birimi,AnaBirimCarpani,CariKart_FID,IndirimYuzde,ZamYuzde from indzamlist
    	Where StokKart_FID = @StokKart_ID and CariKart_FID = @CariKart_ID
    	Union
    	Select '2',FiyatGrubu_FID,Birimi,AnaBirimCarpani,CariKart_FID,IndirimYuzde,ZamYuzde from indzamlist
    	Where StokKart_FID = @StokKart_ID and CariKart_FID is null
    	Union
    	Select '2',FiyatGrubu_FID,Birimi,AnaBirimCarpani,CariKart_FID,IndirimYuzde,ZamYuzde from indzamlist
    	Where StokKart_FID is null and CariKart_FID = @CariKart_ID
    	Union
    	Select '2',FiyatGrubu_FID,Birimi,AnaBirimCarpani,CariKart_FID,IndirimYuzde,ZamYuzde from indzamlist
    	Where StokKart_FID is null and CariKart_FID is null and FiyatGrubu_FID = @FiyatGrubu_FID
    )
    select Tip,Birimi,BirimFiyati,AnaBirimCarpani, IndirimYuzde, ZamYuzde,ParaBirimi from f_sec_d
    UNION
    select Tip,Birimi,NULL,AnaBirimCarpani, IndirimYuzde, ZamYuzde,NULL from ind_zam
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$YeniFiyatGetir.md`</small>
