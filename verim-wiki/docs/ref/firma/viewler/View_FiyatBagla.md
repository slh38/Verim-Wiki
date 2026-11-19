# View_FiyatBagla

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Fiyat bağlantısı satırları — stok, grup ve gerçekleşen toplamlarla.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `FiyatBaglaDT_ID` | int |  |  |
| 2 | `FiyatBagla_FID` | int | ✓ |  |
| 3 | `StokKart_FID` | int | ✓ |  |
| 4 | `Aciklama` | varchar(100) | ✓ |  |
| 5 | `StokGrubu_FID` | int | ✓ |  |
| 6 | `FiyatBagla_ID` | int | ✓ |  |
| 7 | `Durumu` | bit | ✓ |  |
| 8 | `BaglantiKodu` | varchar(20) | ✓ |  |
| 9 | `BaglantiAdi` | varchar(50) | ✓ |  |
| 10 | `CariKart_FID` | int | ✓ |  |
| 11 | `BaglantiYonu` | varchar(10) | ✓ |  |
| 12 | `BaglantiTipi` | varchar(10) | ✓ |  |
| 13 | `IlkTarih` | datetime | ✓ |  |
| 14 | `SonTarih` | datetime | ✓ |  |
| 15 | `Tutar` | decimal(18,6) | ✓ |  |
| 16 | `Miktar` | decimal(18,6) | ✓ |  |
| 17 | `FiyatGrubu_FID` | int | ✓ |  |
| 18 | `ToplamTutar` | decimal(38,6) | ✓ |  |
| 19 | `ToplamAlis` | decimal(38,6) | ✓ |  |
| 20 | `ToplamSatis` | decimal(38,6) | ✓ |  |
| 21 | `Giren` | decimal(38,6) | ✓ |  |
| 22 | `Cikan` | decimal(38,6) | ✓ |  |
| 23 | `STOKGRUBU` | varchar(40) / varchar(50) | ✓ |  |
| 24 | `STOKKODU` | varchar(30) | ✓ |  |
| 25 | `STOKADI` | varchar(100) | ✓ |  |
| 26 | `BirimFiyat` | decimal(18,6) | ✓ |  |
| 27 | `KalanMiktar` | decimal(38,6) | ✓ |  |
| 28 | `KalanTutar` | decimal(38,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FIYATBAGLA](../tablolar/FIYATBAGLA.md) — kolonlar: `BaglantiAdi, BaglantiKodu, BaglantiTipi, BaglantiYonu, CariKart_FID, Durumu, FiyatBagla_ID, IlkTarih, Miktar, SonTarih, Tutar`
- [FIYATBAGLADT](../tablolar/FIYATBAGLADT.md) — kolonlar: `Aciklama, BirimFiyat, FiyatBaglaDT_ID, FiyatBagla_FID, FiyatGrubu_FID, StokGrubu_FID, StokKart_FID`
- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `STOKADI, STOKKODU, StokKart_ID`
- [View_FiyatBagTopOzet](../viewler/View_FiyatBagTopOzet.md) — kolonlar: `Cikan, FiyatBagla_FID, Giren, ToplamAlis, ToplamSatis`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:11 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:50 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:11 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:55 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:43 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 4000e03921)"

    ````sql
    
    
    CREATE VIEW [View_FiyatBagla]
    AS
    select FBD.FiyatBaglaDT_ID, FBD.FiyatBagla_FID, FBD.StokKart_FID, FBD.Aciklama, FBD.StokGrubu_FID,
    FB.FiyatBagla_ID, FB.Durumu, FB.BaglantiKodu, FB.BaglantiAdi, FB.CariKart_FID, FB.BaglantiYonu, FB.BaglantiTipi, FB.IlkTarih, FB.SonTarih, FB.Tutar, FB.Miktar,FBD.FiyatGrubu_FID,
    					 case
    						 when (BaglantiYonu = 'Alis' ) then FT.ToplamAlis - FT.ToplamSatis
    						 when (BaglantiYonu = 'Satis' ) then FT.ToplamSatis - FT.ToplamAlis
    						 end as ToplamTutar,
    						 FT.ToplamAlis,
    						 FT.ToplamSatis,
    						 FT.Giren,FT.Cikan,
    						 Grup.OZELKOD as STOKGRUBU,Stok.STOKKODU,Stok.STOKADI,FBD.BirimFiyat,
    						 case
    						 when (BaglantiYonu = 'Alis' ) then (Miktar-FT.Giren)
    						 when (BaglantiYonu = 'Satis' ) then (Miktar-FT.Cikan)
    						 end as KalanMiktar,
    						 case
    						 when (BaglantiYonu = 'Alis' ) then (Tutar - Coalesce(FT.ToplamAlis,0) + Coalesce(FT.ToplamSatis,0))
    						 when (BaglantiYonu = 'Satis' ) then (Tutar - Coalesce(FT.ToplamSatis,0) + Coalesce(FT.ToplamAlis,0))
    						 end as KalanTutar
    from FIYATBAGLADT FBD
    LEFT JOIN FIYATBAGLA FB ON FB.FiyatBagla_ID = FiyatBagla_FID
    LEFT JOIN View_FiyatBagTopOzet FT ON FT.FiyatBagla_FID = FBD.FiyatBagla_FID
    LEFT JOIN OZELLIST Grup ON Grup.OzelList_ID = StokGrubu_FID
    LEFT JOIN STOKKART Stok ON Stok.StokKart_ID = StokKart_FID
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_FiyatBagla.md`</small>
