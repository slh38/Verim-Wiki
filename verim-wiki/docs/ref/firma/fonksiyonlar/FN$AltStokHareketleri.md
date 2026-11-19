# FN$AltStokHareketleri

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Bir stoğun varyant hareketleri (boyut adları ve belge bilgileriyle).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@stokid` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `AltStok_ID` | int |  |  |
| 2 | `BOYUT1_FID` | int | ✓ |  |
| 3 | `BOYUT2_FID` | int | ✓ |  |
| 4 | `Fatura_FID` | int | ✓ |  |
| 5 | `Irsaliye_FID` | int | ✓ |  |
| 6 | `StokFisi_FID` | int | ✓ |  |
| 7 | `StokFisiDT_FID` | int | ✓ |  |
| 8 | `FaturaDT_FID` | int | ✓ |  |
| 9 | `StokKart_FID` | int | ✓ |  |
| 10 | `MIKTARI` | decimal(18,6) | ✓ |  |
| 11 | `BIRIMI` | varchar(10) | ✓ |  |
| 12 | `Depolar_FID` | int | ✓ |  |
| 13 | `LOKASYON` | varchar(20) | ✓ |  |
| 14 | `GIRENMIKTAR` | decimal(18,6) | ✓ |  |
| 15 | `CIKANMIKTAR` | decimal(18,6) | ✓ |  |
| 16 | `AltStokSablonu_FID` | int | ✓ |  |
| 17 | `AltStokSiparis_FID` | int | ✓ |  |
| 18 | `REFCARP` | decimal(18,6) | ✓ |  |
| 19 | `BoyutAdresi` | varchar(20) | ✓ |  |
| 20 | `KarsiAltStok_FID` | int | ✓ |  |
| 21 | `Seviye` | smallint | ✓ |  |
| 22 | `GC_Tipi` | smallint | ✓ |  |
| 23 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 24 | `TARIH` | datetime | ✓ |  |
| 25 | `Renk` | varchar(30) | ✓ |  |
| 26 | `Beden` | varchar(30) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [ALTSTOK](../tablolar/ALTSTOK.md) — kolonlar: `AltStokSablonu_FID, AltStokSiparis_FID, AltStok_ID, BIRIMI, BOYUT1_FID, BOYUT2_FID, BoyutAdresi, CIKANMIKTAR, Depolar_FID, FaturaDT_FID, Fatura_FID, GC_Tipi, GIRENMIKTAR, Irsaliye_FID, KarsiAltStok_FID, LOKASYON, MIKTARI, REFCARP, Seviye, StokFisiDT_FID, StokFisi_FID, StokKart_FID`
- [ALTSTOKBOYUT1](../tablolar/ALTSTOKBOYUT1.md) — kolonlar: `AltStokBoyut1_ID, Tanim`
- [ALTSTOKBOYUT2](../tablolar/ALTSTOKBOYUT2.md) — kolonlar: `AltStokBoyut2_ID, Tanim`
- [FATURA](../tablolar/FATURA.md) — kolonlar: `Fatura_ID, ISLEMKODU, TARIH`
- [IRSALIYE](../tablolar/IRSALIYE.md) — kolonlar: `ISLEMKODU, Irsaliye_ID, TARIH`
- [STOKFISI](../tablolar/STOKFISI.md) — kolonlar: `ISLEMKODU, StokFisi_ID, TARIH`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:16 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2026-10-13 12:28:43 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2026-10-13 12:32:16 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash bead3939a5)"

    ````sql
    
    
    
    create FUNCTION [dbo].[FN$AltStokHareketleri](@stokid INT)
    RETURNS TABLE
    AS
    RETURN
    
    SELECT AltStok_ID
          ,BOYUT1_FID
          ,BOYUT2_FID
          ,A.Fatura_FID
          ,A.Irsaliye_FID
          ,A.StokFisi_FID
          ,StokFisiDT_FID
          ,A.FaturaDT_FID
          ,StokKart_FID
          ,MIKTARI
          ,BIRIMI
          ,A.Depolar_FID
          ,LOKASYON
          ,GIRENMIKTAR
          ,CIKANMIKTAR
          ,A.AltStokSablonu_FID
          ,AltStokSiparis_FID
          ,REFCARP
          ,BoyutAdresi
          ,KarsiAltStok_FID
          ,Seviye
          ,A.GC_Tipi
    	  ,case when A.Fatura_FID is not null then F.ISLEMKODU
    			when A.Irsaliye_FID is not null then I.ISLEMKODU
    			when A.StokFisi_FID is not null then S.ISLEMKODU end ISLEMKODU
    	  ,case when A.Fatura_FID is not null then F.TARIH
    			when A.Irsaliye_FID is not null then I.TARIH
    			when A.StokFisi_FID is not null then S.TARIH end TARIH
    	  ,B1.Tanim Renk, B2.Tanim Beden
      FROM dbo.ALTSTOK A
      LEFT JOIN FATURA F on Fatura_ID = A.Fatura_FID
      LEFT JOIN IRSALIYE I on Irsaliye_ID = A.Irsaliye_FID
      LEFT JOIN STOKFISI S on StokFisi_ID = A.StokFisi_FID
      LEFT JOIN ALTSTOKBOYUT1 B1 on B1.AltStokBoyut1_ID = BOYUT1_FID
      LEFT JOIN ALTSTOKBOYUT2 B2 on B2.AltStokBoyut2_ID = BOYUT2_FID
    
    Where A.StokKart_FID=@stokid
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$AltStokHareketleri.md`</small>
