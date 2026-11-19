# STOKRESIM

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Ürün (ve kategori) resimleri — dosya adı ve klasör bilgisi; vitrin resmi, varyant (renk) resmi ve web yayın durumu.

## Açıklama

Yan etkiler: INSTEAD OF INSERT ve AFTER DELETE trigger'ları `STOKKART.ResimSayisi`'nı yeniden sayar. Pazar yeri resim eşleşmesi `__STOKRESIM_PRODUCTIMAGES`.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `StokResim_ID` 🔑 identity | int |  |  | **100.0** |  | **100.0** |  |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `StokKart_FID` | int | ✓ | Stok → STOKKART.<br>→ [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ | **99.4** |  | · |  |  |  |  | **85.6** | **100.0** | **100.0** | **100.0** |
| 3 | `KlasorAdi` | varchar(50) | ✓ | Klasör ('Resim_1\', 'Kategori\'). Dosyanın kendisi veritabanında değil, dosya sisteminde/FTP'de. | **100.0** |  | **100.0** |  |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** |
| 4 | `DosyaAdi` | varchar(100) | ✓ | Dosya adı. | **99.4** |  | · |  |  |  |  | **99.3** | **100.0** | **100.0** | **100.0** |
| 5 | `StokAdi` | varchar(100) | ✓ |  | · |  | · |  |  |  |  | · | · | · | · |
| 6 | `FileSize` | decimal(16,0) | ✓ | Boyut. | 3.8 |  | · |  |  |  |  | · | 0.7 | **100.0** | · |
| 7 | `VitrinResim` | bit | ✓ | Ana (vitrin) resim. Bir stokta tek olmalı — TGR_STOKRESIM_After_Update diğerlerini 0 yapar. | 24.6 |  | **100.0** |  |  |  |  | **95.0** | **73.0** | **66.7** | **99.1** |
| 8 | `WebteYayinla` | bit | ✓ | Web'de yayınla. | **100.0** |  | **100.0** |  |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** |
| 9 | `StokKategori_FID` | int | ✓ | Kategori resmi ise → STOKKATEGORI.<br>→ [STOKKATEGORI](../tablolar/STOKKATEGORI.md) _(SQL kodundan)_ | 0.6 |  | **100.0** |  |  |  |  | 14.4 | · | · | · |
| 10 | `BOYUT1_FID` | int | ✓ | Varyant resmi (renk) → ALTSTOKBOYUT1. | 44.1 |  | · |  |  |  |  | · | · | · | · |
| 11 | `BOYUT2_FID` | int | ✓ | Varyant resmi → ALTSTOKBOYUT2. | 44.1 |  | · |  |  |  |  | · | · | · | · |
| 12 | `AltStokSablonu_FID` | int | ✓ | → [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) _(SQL kodundan)_ | · |  | · |  |  |  |  | · | · | · | · |
| 13 | `EklenmeTarihi` | datetime | ✓ | Eklenme tarihi. | **98.0** |  | **100.0** |  |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** |
| 14 | `isTransfered` | bit | ✓ |  | · |  | · |  |  |  |  | · | · | · | · |
| 15 | `BakimOnarim_FID` | int | ✓ | → [BAKIMONARIM](../tablolar/BAKIMONARIM.md) _(ad kuralından tahmin)_ | · |  | · |  |  |  |  | · | · | · | · |
| 16 | `OzelList_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(ad kuralından tahmin)_ | · |  | · |  |  |  |  | · | · | · | · |
| 17 | `Plasiyer_FID` | int | ✓ | → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_ | · |  | · |  |  |  |  | · | · | · | · |
| 18 | `KaliteFaturaDT_FID` | int | ✓ | → [FATURADT](../tablolar/FATURADT.md) _(ad kuralından tahmin)_ | · |  | · |  |  |  |  | · | · | · | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `StokKategori_FID` → [STOKKATEGORI](../tablolar/STOKKATEGORI.md) _(SQL kodundan)_
- `BOYUT1_FID` → ❓ _hedef bulunamadı_
- `BOYUT2_FID` → ❓ _hedef bulunamadı_
- `AltStokSablonu_FID` → [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) _(SQL kodundan)_
- `BakimOnarim_FID` → [BAKIMONARIM](../tablolar/BAKIMONARIM.md) _(ad kuralından tahmin)_
- `OzelList_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(ad kuralından tahmin)_
- `Plasiyer_FID` → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_
- `KaliteFaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["STOKRESIM"] -->|StokKart_FID| n1["STOKKART"]
    n0["STOKRESIM"] -->|StokKategori_FID| n2["STOKKATEGORI"]
    n0["STOKRESIM"] -->|AltStokSablonu_FID| n3["ALTSTOKSABLONU"]
    n0["STOKRESIM"] -->|BakimOnarim_FID| n4["BAKIMONARIM"]
    n0["STOKRESIM"] -->|OzelList_FID| n5["OZELLIST"]
    n0["STOKRESIM"] -->|Plasiyer_FID| n6["PLASIYER"]
    n0["STOKRESIM"] -->|KaliteFaturaDT_FID| n7["FATURADT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_STOKRESIM_After_Delete](../triggerlar/TGR_STOKRESIM_After_Delete.md) | DELETE |  |
| [TGR_STOKRESIM_After_Update](../triggerlar/TGR_STOKRESIM_After_Update.md) | UPDATE |  |
| [TGR_STOKRESIM_InsteadOf_Insert](../triggerlar/TGR_STOKRESIM_InsteadOf_Insert.md) | INSERT |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_STOKRESIM_After_Update](../triggerlar/TGR_STOKRESIM_After_Update.md)

**Okuyanlar (9):** [SP$BakimStokResimToplamlari](../prosedurler/SP$BakimStokResimToplamlari.md), [TGR_STOKRESIM_After_Delete](../triggerlar/TGR_STOKRESIM_After_Delete.md), [TGR_STOKRESIM_InsteadOf_Insert](../triggerlar/TGR_STOKRESIM_InsteadOf_Insert.md), [View_RTLSTOKLIST](../viewler/View_RTLSTOKLIST.md), [View_STOKRESIM_4Web](../viewler/View_STOKRESIM_4Web.md), [__AKAKCE](../viewler/__AKAKCE.md), [__Categories](../viewler/__Categories.md), [__HbExcelYapisiOlustur](../prosedurler/__HbExcelYapisiOlustur.md), [__ProductImages](../viewler/__ProductImages.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_STOKRESIM | CLUSTERED | ✓ | ✓ | StokResim_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "StokResim_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `1019` · max `2105513` |
    | Sip·V1 | 100.0% | 2 | min `1` · max `2` |
    | eTic·DBMob | 100.0% | 139 | min `1` · max `194` |
    | Ürt·Elitra | 100.0% | 545 | min `1` · max `566` |
    | Ürt·Zelmira | 100.0% | 3 | min `1` · max `3` |
    | Ürt·Brango | 100.0% | 1474 | min `1419` · max `3020` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.4% | 1261 | min `1` · max `301930` |
    | eTic·DBMob | 85.6% | 112 | min `14` · max `5856` |
    | Ürt·Elitra | 100.0% | 398 | min `2670` · max `15087` |
    | Ürt·Zelmira | 100.0% | 2 | min `608` · max `802` |
    | Ürt·Brango | 100.0% | 1461 | min `4184` · max `15874` |

??? abstract "KlasorAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `Resim_1\` (4989); `Kategori\` (7); `AltStok\` (4) |
    | Sip·V1 | 100.0% | 1 | `Kategori\` (2) |
    | eTic·DBMob | 100.0% | 2 | `Resim_1\` (119); `Kategori\` (20) |
    | Ürt·Elitra | 100.0% | 1 | `Resim_1\` (545) |
    | Ürt·Zelmira | 100.0% | 1 | `Resim_1\` (3) |
    | Ürt·Brango | 100.0% | 1 | `Resim_1\` (1474) |

??? abstract "DosyaAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.4% | 4067 | `NK_KIDS_Growing_Erkek_Cocuk_Sort_Bor_298518-6.jpg` (8); `NK_KIDS_Growing_Erkek_Cocuk_Sort_Bor_298518-5.jpg` (8); `NK_KIDS_Growing_Erkek_Cocuk_Sort_Bor_298518-4.jpg` (8); `NK_KIDS_Growing_Erkek_Cocuk_Sort_Bor_298518-3.jpg` (8); `NK_KIDS_Opal_Cocuk_Gomlek_Antrasit_4_298534-3.jpg` (8); `NK_KIDS_Opal_Cocuk_Gomlek_Antrasit_4_298534-2.jpg` (8); `NK_KIDS_Opal_Cocuk_Gomlek_Antrasit_4_298534-1.jpg` (8); `NK_KIDS_Cloudy_Erkek_Cocuk_Tisort_Si_298531-3.jpg` (8) |
    | eTic·DBMob | 99.3% | 138 | `HYTECH_HY-HDMI_KABLO_5_METRE_202-1.jpg` (1); `CONCORD_C_8001_1_1_SPEAKER_92-1.jpg` (1); `MIKADO_MD-176_SIYAH__6W_RGB_LI_SPEAKER_5165-1.jpg` (1); `MIKADO_MD-178_BEYAZ_6W_RGB_AYDINLATMAL_5166-1.jpg` (1); `MIKADO_MD-G111_BEYAZ_10W__MUZIK_KUTUSU__4854-1.jpg` (1); `Mikado_MD-801KP_M_KUTUSU_2626-1.jpg` (1); `Mikado_MD-833KP_M_KUTUSU_2632-1.jpg` (1); `MIKADO__MD-455KP_SIYAH_USB_FM_TF_ANFI_2527-4.jpg` (1) |
    | Ürt·Elitra | 100.0% | 545 | `15087-1.jpg` (1); `15020-1.jpeg` (1); `15019-1.jpeg` (1); `15018-1.jpeg` (1); `MONZA_BERJER_13119-2.jpg` (1); `MONZA_BERJER_13119-1.jpg` (1); `MONZA_SAG_KT_TEKLI_SOL_KT_NO_3_13112-1.jpg` (1); `MONZA_4_LU_KTSAG_KTSOL_KLSZT_14469-1.jpg` (1) |
    | Ürt·Zelmira | 100.0% | 3 | `608-2.jpg` (1); `608-1.jpg` (1); `802-1.jpg` (1) |
    | Ürt·Brango | 100.0% | 1382 | `LAMINOKS___ANTRASIT_GRI_-_SARUHAN___RU_4553-2.jpg` (4); `LAMINOKS___GRI_MESE_-_ANTRASIT_GRI____13377-1.jpg` (3); `LAMINOKS___ANTRASIT_GRI___DUZ_6167-2.jpg` (3); `LAMINOKS___ANTRASIT_GRI___DUZ_6167-1.jpeg` (3); `ULTRALAM___BEYAZ_-_ANTRASIT_GRI___PVC__4212-1.jpg` (3); `KOMPOZIT___GUMUS_-_ANTRASIT_GRI___RUST_4408-1.jpg` (3); `LAMINOKS___TANGANIKA_-_SIYAH___RUSTIK_12670-1.jpg` (3); `_LAMINOKS___SARUHAN_-_ANTRASIT_GRI____14403-2.jpg` (3) |

??? abstract "FileSize"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 3.8% | 0 | min `10679` · max `3021483` |
    | Ürt·Elitra | 0.7% | 4 | `2710251` (1); `308955` (1); `312919` (1); `463552` (1) |
    | Ürt·Zelmira | 100.0% | 2 | `2093082` (2); `1991703` (1) |

??? abstract "VitrinResim"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 24.6% | 1 | `1` (1248) |
    | Sip·V1 | 100.0% | 1 | `1` (2) |
    | eTic·DBMob | 95.0% | 1 | `1` (132) |
    | Ürt·Elitra | 73.0% | 1 | `1` (398) |
    | Ürt·Zelmira | 66.7% | 1 | `1` (2) |
    | Ürt·Brango | 99.1% | 1 | `1` (1461) |

??? abstract "WebteYayinla"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (5000) |
    | Sip·V1 | 100.0% | 1 | `1` (2) |
    | eTic·DBMob | 100.0% | 1 | `1` (139) |
    | Ürt·Elitra | 100.0% | 1 | `1` (545) |
    | Ürt·Zelmira | 100.0% | 1 | `1` (3) |
    | Ürt·Brango | 100.0% | 1 | `1` (1474) |

??? abstract "StokKategori_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.6% | 7 | min `1` · max `4429` |
    | Sip·V1 | 100.0% | 2 | min `2` · max `3` |
    | eTic·DBMob | 14.4% | 20 | min `1` · max `20` |

??? abstract "BOYUT1_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 44.1% | 23 | min `1041` · max `26554` |

??? abstract "BOYUT2_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 44.1% | 105 | min `1043` · max `30201` |

??? abstract "EklenmeTarihi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 98.0% | 1478 | min `2015-08-10T11:52:10` · max `2026-11-13T11:59:24` |
    | Sip·V1 | 100.0% | 2 | min `2024-05-20T09:40:41` · max `2024-05-20T09:41:29` |
    | eTic·DBMob | 100.0% | 136 | min `2025-01-04T13:20:22` · max `2025-04-26T11:59:45` |
    | Ürt·Elitra | 100.0% | 401 | min `2024-04-02T11:22:53` · max `2024-08-09T13:32:55` |
    | Ürt·Zelmira | 100.0% | 3 | min `2024-02-07T11:41:49` · max `2024-02-20T10:56:17` |
    | Ürt·Brango | 100.0% | 1466 | min `2023-01-04T17:20:55` · max `2026-11-17T10:44:43` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 84.265 | 2026-10-20 07:38:34 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:02:06 |
| Sip·V1 | siparis | 2 | 2026-10-13 12:32:27 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | 0 | 2026-11-13 08:52:13 |
| Topt·V8 | toptan | 0 | 2026-08-25 12:02:06 |
| eTic·Adım | eticaret | 0 | 2026-10-31 10:03:51 |
| eTic·DBMob | eticaret | 139 | 2026-08-24 13:41:25 |
| Ürt·Elitra | uretim | 545 | 2026-09-22 10:09:59 |
| Ürt·Zelmira | uretim | 3 | 2026-01-05 11:06:30 |
| Ürt·Brango | uretim | 1.474 | 2026-10-06 23:35:45 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/STOKRESIM.md`</small>
