# View_STOKLIST

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Sade stok listesi (kod, ad, barkod, mevcut, ortalama maliyet, rezerv, net miktar, grup adları).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_ID` | int |  |  |
| 2 | `STOKKODU` | varchar(30) | ✓ |  |
| 3 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 4 | `BARKODU` | varchar(50) | ✓ |  |
| 5 | `STOKADI` | varchar(100) | ✓ |  |
| 6 | `BIRIMA` | varchar(10) | ✓ |  |
| 7 | `SECIM` | bit | ✓ |  |
| 8 | `MEVCUT` | decimal(19,6) | ✓ |  |
| 9 | `ORTMALIYET` | decimal(38,22) | ✓ |  |
| 10 | `ALISFIYATI` | decimal(18,6) | ✓ |  |
| 11 | `URETICIKODU` | varchar(20) | ✓ |  |
| 12 | `DurumKodu` | varchar(25) | ✓ |  |
| 13 | `REZERVMIKAR` | decimal(18,6) | ✓ |  |
| 14 | `NetMiktar` | decimal(21,6) | ✓ |  |
| 15 | `GRUBU` | varchar(50) | ✓ |  |
| 16 | `MARKASI` | varchar(50) | ✓ |  |
| 17 | `_Adet` | decimal(18,6) | ✓ |  |
| 18 | `SonHareketTarihi` | datetime | ✓ |  |
| 19 | `SonHareketGun` | int | ✓ |  |
| 20 | `Takip` | bit | ✓ |  |
| 21 | `GIREN` | decimal(18,6) | ✓ |  |
| 22 | `CIKAN` | decimal(18,6) | ✓ |  |
| 23 | `CariKart_FID` | int | ✓ |  |
| 24 | `VarBirimMevcudu` | decimal(38,19) | ✓ |  |
| 25 | `VarsayilanBirim` | varchar(20) | ✓ |  |
| 26 | `VarsayilanBirimCarpan` | decimal(18,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `ACIKLAMA, ALISFIYATI, BARKODU, BIRIMA, CIKAN, CariKart_FID, DurumKodu, GIREN, MEVCUT, Markasi_FID, NetMiktar, ORTMALIYET, OzelKod1_FID, REZERVMIKAR, SECIM, STOKADI, STOKKODU, SonHareketTarihi, StokGrubu_FID, StokKart_ID, Takip, URETICIKODU, VarsayilanBirim, VarsayilanBirimCarpan, _Adet`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:13 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:22 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:36 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:45 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 71971f8c3d)"

    ````sql
    
    CREATE VIEW [dbo].[View_STOKLIST]
    AS
    SELECT StokKart_ID, STOKKODU, STOKKART.ACIKLAMA, BARKODU, STOKADI, BIRIMA, SECIM, MEVCUT, ORTMALIYET,ALISFIYATI, URETICIKODU,DurumKodu,REZERVMIKAR,NetMiktar,
    G1.OZELKOD As GRUBU, M1.OZELKOD as MARKASI, _Adet,SonHareketTarihi,DATEDIFF(day,SonHareketTarihi,GETDATE())SonHareketGun,Takip,GIREN,CIKAN,CariKart_FID,
    (case when Coalesce(VarsayilanBirimCarpan,0) > 0 then MEVCUT/VarsayilanBirimCarpan end)VarBirimMevcudu,VarsayilanBirim,VarsayilanBirimCarpan
    FROM         dbo.STOKKART
    LEFT JOIN OZELLIST G1
    ON G1.OzelList_ID = StokGrubu_FID
    LEFT JOIN OZELLIST M1
    ON M1.OzelList_ID = Markasi_FID
    LEFT JOIN OZELLIST O1
    ON O1.OzelList_ID = OzelKod1_FID
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_STOKLIST.md`</small>
