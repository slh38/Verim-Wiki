# View_FIYATBAG

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Fiyat bağlantıları (anlaşmalar) listesi ve gerçekleşen toplamları.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `FiyatBagla_ID` | int |  |  |
| 2 | `Durumu` | bit | ✓ |  |
| 3 | `BaglantiKodu` | varchar(20) | ✓ |  |
| 4 | `BaglantiAdi` | varchar(50) | ✓ |  |
| 5 | `CariKart_FID` | int | ✓ |  |
| 6 | `BaglantiYonu` | varchar(10) | ✓ |  |
| 7 | `BaglantiTipi` | varchar(10) | ✓ |  |
| 8 | `Aciklama` | varchar(100) | ✓ |  |
| 9 | `IlkTarih` | datetime | ✓ |  |
| 10 | `SonTarih` | datetime | ✓ |  |
| 11 | `Tutar` | decimal(18,6) | ✓ |  |
| 12 | `Miktar` | decimal(18,6) | ✓ |  |
| 13 | `FiyatGrubu_FID` | int | ✓ |  |
| 14 | `Giren` | decimal(38,6) | ✓ |  |
| 15 | `Cikan` | decimal(38,6) | ✓ |  |
| 16 | `HESAPKODU` | varchar(20) | ✓ |  |
| 17 | `HESAPADI` | varchar(75) | ✓ |  |
| 18 | `Toplam` | decimal(38,6) | ✓ |  |
| 19 | `KalanMiktar` | decimal(38,6) | ✓ |  |
| 20 | `KalanTutar` | decimal(38,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `CariKart_ID, HESAPADI, HESAPKODU`
- [FIYATBAGLA](../tablolar/FIYATBAGLA.md) — kolonlar: `Aciklama, BaglantiAdi, BaglantiKodu, BaglantiTipi, BaglantiYonu, CariKart_FID, Durumu, FiyatBagla_ID, FiyatGrubu_FID, IlkTarih, Miktar, SonTarih, Tutar`
- [View_FiyatBagTopOzet](../viewler/View_FiyatBagTopOzet.md) — kolonlar: `Cikan, FiyatBagla_FID, Giren, ToplamAlis, ToplamSatis`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:16 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:50 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:11 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:55 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash e34be7843b)"

    ````sql
    
    
    
    
    CREATE VIEW [View_FIYATBAG]
    AS
    SELECT  FiyatBagla_ID,FB.Durumu,BaglantiKodu,BaglantiAdi,CariKart_FID,BaglantiYonu,BaglantiTipi,Aciklama,IlkTarih,SonTarih,Tutar,Miktar,FB.FiyatGrubu_FID,
    FBT.Giren,FBT.Cikan, CK.HESAPKODU,CK.HESAPADI,
    case
     when BaglantiYonu = 'Alis' then Coalesce(FBT.ToplamAlis,0) - Coalesce(FBT.ToplamSatis,0)
     when BaglantiYonu = 'Satis' then Coalesce(FBT.ToplamSatis,0) - Coalesce(FBT.ToplamAlis,0) end as Toplam,
    case
    						 when (BaglantiTipi = 'Miktar' and BaglantiYonu = 'Alis' ) then (Miktar-Coalesce(Giren,0))
    						 when (BaglantiTipi = 'Miktar' and BaglantiYonu = 'Satis' ) then (Miktar-Coalesce(Cikan,0))
    						 end as KalanMiktar,
    case
     when (BaglantiTipi = 'Tutar' and BaglantiYonu = 'Alis') then (Coalesce(ToplamSatis,0) + Tutar-Coalesce(ToplamAlis,0))
     when (BaglantiTipi = 'Tutar' and BaglantiYonu = 'Satis') then (Coalesce(ToplamAlis,0) + Tutar-Coalesce(ToplamSatis,0))
     end as KalanTutar
    
    FROM            dbo.FIYATBAGLA FB
    Left JOIN View_FiyatBagTopOzet FBT
    ON FiyatBagla_ID = FiyatBagla_FID
    LEFT JOIN CARIKART CK
    ON CariKart_ID = CariKart_FID
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_FIYATBAG.md`</small>
