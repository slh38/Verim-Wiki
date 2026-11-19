# FIYATGRUBU

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Fiyat listeleri (satış fiyatı, alış fiyatı, kanal fiyatları, KDV dahil/hariç listeler) — FIYAT satırları bir fiyat grubuna aittir.

## Açıklama

Varsayılan satış listesi `SECENEK.FiyatGrubu_FID`; carinin listesi `CARIKART.FiyatGrubu_FID`. E-ticarette Verim fiyat grubu ↔ web sitesi fiyat alanı eşlemesi `__FIYATGRUPLARI` (VerimFiyat ↔ ProFiyat) tablosunda.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `FiyatGrubu_ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `Tanim` | varchar(20) | ✓ | Liste adı.<br>**eticaret:** Kanal listeleri: 'EPTT Satış Fiyatı', 'IdefixFiyati', 'AmazonFiyati', Trendyol, Hepsiburada…<br>**restoran:** 'Satış Fiyatı', 'Alış Fiyatı'.<br>**siparis:** 'KDV DAHİL', 'KDV HARİÇ'. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 3 | `Aciklama` | varchar(50) | ✓ | Açıklama. | 22.2 | **100.0** | **100.0** | **100.0** | **100.0** | 27.3 | **100.0** | **100.0** | · | 27.3 | **100.0** |
| 4 | `FiyatTurKodu` | varchar(20) | ✓ | 'Satis_Fiyati' / 'Alis_Fiyati'. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 5 | `FiyatTuru` | varchar(30) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 6 | `KdvDurumKodu` | varchar(20) | ✓ | 'Kdv_Dahil' / 'Kdv_Haric'. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 7 | `SiraNo` | smallint | ✓ | Sıra (FIYAT.FiyatGrubuSiraNo'ya kopyalanır). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | 27.3 | **100.0** | **100.0** | **87.5** | 27.3 | **100.0** |
| 8 | `Upt_Flg` | smallint | ✓ |  | **66.7** | · | · | · | · | · | · | · | · | · | · |
| 9 | `ListelemeSirasi` | smallint | ✓ | Ekranda listeleme sırası. | · | · | · | · | **100.0** | · | **100.0** | · | · | · | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (23):**

- [AKTARIMSECENEK](../tablolar/AKTARIMSECENEK.md).`FiyatGrubu_FID`
- [BARKOD](../tablolar/BARKOD.md).`FiyatGrubu_FID`
- [CARIKART](../tablolar/CARIKART.md).`FiyatGrubu2_FID`
- [CARIKART](../tablolar/CARIKART.md).`FiyatGrubu_FID`
- [DEGISENFIYAT](../tablolar/DEGISENFIYAT.md).`FiyatGrubu_FID`
- [FIYAT](../tablolar/FIYAT.md).`FiyatGrubu_FID`
- [FIYATBAGLA](../tablolar/FIYATBAGLA.md).`FiyatGrubu_FID`
- [FIYATBAGLADT](../tablolar/FIYATBAGLADT.md).`FiyatGrubu_FID`
- [FIYAT_DEL](../tablolar/FIYAT_DEL.md).`FiyatGrubu_FID`
- [FIYAT_UPT](../tablolar/FIYAT_UPT.md).`FiyatGrubu_FID`
- [GUNLUKFIYATAYARLA](../tablolar/GUNLUKFIYATAYARLA.md).`FiyatGrubu_FID`
- [SECENEK](../tablolar/SECENEK.md).`FiyatGrubu2_FID`
- [SECENEK](../tablolar/SECENEK.md).`FiyatGrubu_FID`
- [SECENEK](../tablolar/SECENEK.md).`GuestFiyatGrubu_FID`
- [SECENEK](../tablolar/SECENEK.md).`MaliyetFiyatGrubu_FID`
- [SECENEK](../tablolar/SECENEK.md).`WebFiyatGrubu_FID`
- [STOKKART](../tablolar/STOKKART.md).`TakimFiyatGrubu_FID`
- [TAKIMURUN](../tablolar/TAKIMURUN.md).`FiyatGrubu_FID`
- [WEBSECENEK](../tablolar/WEBSECENEK.md).`FiyatGrubu2_FID`
- [WEBSECENEK](../tablolar/WEBSECENEK.md).`FiyatGrubu_FID`
- [YENIFIYAT](../tablolar/YENIFIYAT.md).`FiyatGrubu_FID`
- [__BARKODFIYAT](../tablolar/__BARKODFIYAT.md).`FiyatGrubu_FID`
- [__SECENEKLER](../tablolar/__SECENEKLER.md).`AlisFiyatGrubu_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__BARKODFIYAT"] -->|FiyatGrubu_FID| n1["FIYATGRUBU"]
    n2["__SECENEKLER"] -->|AlisFiyatGrubu_FID| n1["FIYATGRUBU"]
    n3["AKTARIMSECENEK"] -->|FiyatGrubu_FID| n1["FIYATGRUBU"]
    n4["BARKOD"] -->|FiyatGrubu_FID| n1["FIYATGRUBU"]
    n5["CARIKART"] -->|FiyatGrubu_FID| n1["FIYATGRUBU"]
    n5["CARIKART"] -->|FiyatGrubu2_FID| n1["FIYATGRUBU"]
    n6["DEGISENFIYAT"] -->|FiyatGrubu_FID| n1["FIYATGRUBU"]
    n7["FIYAT"] -->|FiyatGrubu_FID| n1["FIYATGRUBU"]
    n8["FIYAT_DEL"] -->|FiyatGrubu_FID| n1["FIYATGRUBU"]
    n9["FIYAT_UPT"] -->|FiyatGrubu_FID| n1["FIYATGRUBU"]
    n10["FIYATBAGLA"] -->|FiyatGrubu_FID| n1["FIYATGRUBU"]
    n11["FIYATBAGLADT"] -->|FiyatGrubu_FID| n1["FIYATGRUBU"]
    n12["GUNLUKFIYATAYARLA"] -->|FiyatGrubu_FID| n1["FIYATGRUBU"]
    n13["SECENEK"] -->|WebFiyatGrubu_FID| n1["FIYATGRUBU"]
    n13["SECENEK"] -->|FiyatGrubu_FID| n1["FIYATGRUBU"]
    n13["SECENEK"] -->|FiyatGrubu2_FID| n1["FIYATGRUBU"]
    n13["SECENEK"] -->|GuestFiyatGrubu_FID| n1["FIYATGRUBU"]
    n13["SECENEK"] -->|MaliyetFiyatGrubu_FID| n1["FIYATGRUBU"]
    n14["STOKKART"] -->|TakimFiyatGrubu_FID| n1["FIYATGRUBU"]
    n15["TAKIMURUN"] -->|FiyatGrubu_FID| n1["FIYATGRUBU"]
    n16["WEBSECENEK"] -->|FiyatGrubu_FID| n1["FIYATGRUBU"]
    n16["WEBSECENEK"] -->|FiyatGrubu2_FID| n1["FIYATGRUBU"]
    n17["YENIFIYAT"] -->|FiyatGrubu_FID| n1["FIYATGRUBU"]
    style n1 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_FiyatGrubu_After_Update](../triggerlar/TGR_FiyatGrubu_After_Update.md) | UPDATE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (9):** [FN$FiyatListele](../fonksiyonlar/FN$FiyatListele.md), [View_CARIKART](../viewler/View_CARIKART.md), [View_FIYAT](../viewler/View_FIYAT.md), [__BarkodFiyatOlustur](../prosedurler/__BarkodFiyatOlustur.md), [__GETIRCARSI](../viewler/__GETIRCARSI.md), [__PiyasaDurumAnalizi](../prosedurler/__PiyasaDurumAnalizi.md), [__TopluBarkodFiyatiListesi](../prosedurler/__TopluBarkodFiyatiListesi.md), [__TopluFiyatGuncelleme](../prosedurler/__TopluFiyatGuncelleme.md), [__TopluFiyatStokListesi](../prosedurler/__TopluFiyatStokListesi.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_FIYATGRUBU | CLUSTERED | ✓ | ✓ | FiyatGrubu_ID |  |
| PK_FiyatGrubu | CLUSTERED | ✓ | ✓ | FiyatGrubu_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "FiyatGrubu_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 18 | min `1` · max `20` |
    | Rest·Altın | 100.0% | 2 | min `1` · max `2` |
    | Sip·V1 | 100.0% | 4 | min `1` · max `4` |
    | Rest·V2 | 100.0% | 3 | min `1` · max `3` |
    | Mezb·V3 | 100.0% | 2 | min `1` · max `2` |
    | Topt·V8 | 100.0% | 11 | min `1` · max `11` |
    | eTic·Adım | 100.0% | 6 | min `1` · max `6` |
    | eTic·DBMob | 100.0% | 9 | min `1` · max `9` |
    | Ürt·Elitra | 100.0% | 8 | min `3` · max `111` |
    | Ürt·Zelmira | 100.0% | 11 | min `1` · max `11` |
    | Ürt·Brango | 100.0% | 3 | min `1` · max `3` |

??? abstract "Tanim"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 17 | `EPTT Satış Fiyatı` (2); `IdefixFiyati` (1); `AmazonFiyati` (1); `PazaramaFiyati` (1); `Çiçek Sepeti Satış` (1); `Akakçe Satış Fiyatı` (1); `Trendyol Fiyatı` (1); `Hepsiburada Fiyatı` (1) |
    | Rest·Altın | 100.0% | 2 | `Alış Fiyatı` (1); `Satış Fiyatı` (1) |
    | Sip·V1 | 100.0% | 4 | `KDV DAHİL` (1); `KDV HARİÇ` (1); `KREDİ KARTI` (1); `PEŞİN FİYAT` (1) |
    | Rest·V2 | 100.0% | 3 | `Alış Fiyatı` (1); `Vadeli Satış` (1); `Nakit Satış` (1) |
    | Mezb·V3 | 100.0% | 2 | `Perakende Satış` (1); `Toptan Satış` (1) |
    | Topt·V8 | 100.0% | 11 | `Fiyat H` (1); `Fiyat G` (1); `Fiyat F` (1); `Fiyat E` (1); `Fiyat D` (1); `Fiyat C` (1); `Fiyat B` (1); `Fiyat A` (1) |
    | eTic·Adım | 100.0% | 6 | `Hepsiburada Fiyatı` (1); `Trendyol Fiyatı` (1); `İnternet Saış` (1); `Alış Fiyatı` (1); `Peraken Satış` (1); `Topyan Satış` (1) |
    | eTic·DBMob | 100.0% | 9 | `N11 Alıcı Öder` (1); `PazaramaFiyati` (1); `N11 Ücretsiz Kargo` (1); `Hepsiburada Fiyatı` (1); `Trendyol Fiyatı` (1); `İnternet Satış` (1); `Alış Fiyatı` (1); `Perakende Satış` (1) |
    | Ürt·Elitra | 100.0% | 8 | `2024-2` (1); `2024-1` (1); `2020-1` (1); `2019-1` (1); `SATIŞ FİYAT` (1); `Alis_Fiyati` (1); `2018-2` (1); `2018-3` (1) |
    | Ürt·Zelmira | 100.0% | 11 | `Fiyat H` (1); `Fiyat G` (1); `Fiyat F` (1); `Fiyat E` (1); `Fiyat D` (1); `Fiyat C` (1); `Fiyat B` (1); `Fiyat A` (1) |
    | Ürt·Brango | 100.0% | 3 | `Alış Fiyatı` (1); `Vadeli Satış` (1); `Nakit Satış` (1) |

??? abstract "Aciklama"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 22.2% | 4 | `IdefixFiyati` (1); `AmazonFiyati` (1); `PazaramaFiyati` (1); `Çiçek Sepeti Satış` (1) |
    | Rest·Altın | 100.0% | 2 | `Alış Fiyatı` (1); `Satış Fiyatı` (1) |
    | Sip·V1 | 100.0% | 4 | `KDV DAHİL` (1); `KDV HARİÇ` (1); `KREDİ KARTI` (1); `PEŞİN FİYAT` (1) |
    | Rest·V2 | 100.0% | 3 | `Alış Fiyatı` (1); `Vadeli Satış` (1); `Nakit Satış` (1) |
    | Mezb·V3 | 100.0% | 2 | `Perakende Satış` (1); `Toptan Satış` (1) |
    | Topt·V8 | 27.3% | 3 | `Vadeli Satış Fiyatı` (1); `Nakit Satış Fiyatı` (1); `Alış Fiyatı` (1) |
    | eTic·Adım | 100.0% | 6 | `Hepsiburada Fiyatı` (1); `Trendyol Fiyatı` (1); `İnternet Saış` (1); `Alış Fiyatı` (1); `Peraken Satış` (1); `Topyan Satış` (1) |
    | eTic·DBMob | 100.0% | 9 | `N11 Alıcı Öder` (1); `PazaramaFiyati` (1); `N11 Ücretsiz Kargo` (1); `Hepsiburada Fiyatı` (1); `Trendyol Fiyatı` (1); `İnternet Satış` (1); `Alış Fiyatı` (1); `Perakende Satış` (1) |
    | Ürt·Zelmira | 27.3% | 3 | `Vadeli Satış Fiyatı` (1); `Nakit Satış Fiyatı` (1); `Alış Fiyatı` (1) |
    | Ürt·Brango | 100.0% | 3 | `Vadeli Satış Fiyatı` (1); `Nakit Satış Fiyatı` (1); `Alış Fiyatı` (1) |

??? abstract "FiyatTurKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `Satis_Fiyati` (17); `Alis_Fiyati` (1) |
    | Rest·Altın | 100.0% | 2 | `Alis_Fiyati` (1); `Satis_Fiyati` (1) |
    | Sip·V1 | 100.0% | 1 | `Satis_Fiyati` (4) |
    | Rest·V2 | 100.0% | 2 | `Satis_Fiyati` (2); `Alis_Fiyati` (1) |
    | Mezb·V3 | 100.0% | 1 | `Satis_Fiyati` (2) |
    | Topt·V8 | 100.0% | 2 | `Satis_Fiyati` (9); `Alis_Fiyati` (2) |
    | eTic·Adım | 100.0% | 2 | `Satis_Fiyati` (5); `Alis_Fiyati` (1) |
    | eTic·DBMob | 100.0% | 2 | `Satis_Fiyati` (8); `Alis_Fiyati` (1) |
    | Ürt·Elitra | 100.0% | 2 | `Satis_Fiyati` (7); `Alis_Fiyati` (1) |
    | Ürt·Zelmira | 100.0% | 2 | `Satis_Fiyati` (9); `Alis_Fiyati` (2) |
    | Ürt·Brango | 100.0% | 2 | `Satis_Fiyati` (2); `Alis_Fiyati` (1) |

??? abstract "KdvDurumKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `Kdv_Dahil` (17); `Kdv_Haric` (1) |
    | Rest·Altın | 100.0% | 2 | `Kdv_Haric` (1); `Kdv_Dahil` (1) |
    | Sip·V1 | 100.0% | 2 | `Kdv_Haric` (3); `Kdv_Dahil` (1) |
    | Rest·V2 | 100.0% | 2 | `Kdv_Dahil` (2); `Kdv_Haric` (1) |
    | Mezb·V3 | 100.0% | 1 | `Kdv_Haric` (2) |
    | Topt·V8 | 100.0% | 2 | `Kdv_Dahil` (8); `Kdv_Haric` (3) |
    | eTic·Adım | 100.0% | 2 | `Kdv_Dahil` (5); `Kdv_Haric` (1) |
    | eTic·DBMob | 100.0% | 1 | `Kdv_Dahil` (9) |
    | Ürt·Elitra | 100.0% | 2 | `Kdv_Dahil` (7); `Kdv_Haric` (1) |
    | Ürt·Zelmira | 100.0% | 2 | `Kdv_Dahil` (8); `Kdv_Haric` (3) |
    | Ürt·Brango | 100.0% | 1 | `Kdv_Haric` (3) |

??? abstract "SiraNo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 17 | `10` (2); `18` (1); `17` (1); `16` (1); `15` (1); `14` (1); `13` (1); `12` (1) |
    | Rest·Altın | 100.0% | 2 | `2` (1); `1` (1) |
    | Sip·V1 | 100.0% | 4 | `4` (1); `3` (1); `2` (1); `1` (1) |
    | Rest·V2 | 100.0% | 3 | `3` (1); `2` (1); `1` (1) |
    | Mezb·V3 | 100.0% | 2 | `2` (1); `1` (1) |
    | Topt·V8 | 27.3% | 3 | `3` (1); `2` (1); `1` (1) |
    | eTic·Adım | 100.0% | 6 | `6` (1); `5` (1); `4` (1); `3` (1); `2` (1); `1` (1) |
    | eTic·DBMob | 100.0% | 9 | `9` (1); `8` (1); `7` (1); `6` (1); `5` (1); `4` (1); `3` (1); `2` (1) |
    | Ürt·Elitra | 87.5% | 7 | `17` (1); `7` (1); `16` (1); `15` (1); `12` (1); `13` (1); `14` (1) |
    | Ürt·Zelmira | 27.3% | 3 | `3` (1); `2` (1); `1` (1) |
    | Ürt·Brango | 100.0% | 3 | `3` (1); `2` (1); `1` (1) |

??? abstract "Upt_Flg"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 66.7% | 1 | `2` (12) |

??? abstract "ListelemeSirasi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 100.0% | 2 | `2` (1); `1` (1) |
    | eTic·Adım | 100.0% | 6 | `6` (1); `5` (1); `4` (1); `3` (1); `2` (1); `1` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 18 | 2026-01-01 09:01:22 |
| Rest·Altın | restoran | 2 | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | 4 | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | 3 | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | 2 | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | 11 | 2025-09-24 10:00:38 |
| eTic·Adım | eticaret | 6 | 2026-01-05 23:59:48 |
| eTic·DBMob | eticaret | 9 | 2026-01-01 10:53:53 |
| Ürt·Elitra | uretim | 8 | 2026-01-05 08:08:23 |
| Ürt·Zelmira | uretim | 11 | 2026-01-05 11:06:29 |
| Ürt·Brango | uretim | 3 | 2026-01-05 10:45:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FIYATGRUBU.md`</small>
