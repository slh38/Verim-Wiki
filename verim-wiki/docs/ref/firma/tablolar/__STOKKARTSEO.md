# __STOKKARTSEO

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Stok kartı SEO bilgisi (başlık, açıklama, anahtar kelimeler, meta etiketler) — __TICIMAX ve __Products okur. V21 1.721, V1 11.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `StokKart_FID` | int |  | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ | **100.0** |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | – | **100.0** |
| 2 | `Title` | nvarchar(100) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | – | **100.0** |
| 3 | `Desc` | nvarchar(255) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | – | **99.6** |
| 4 | `Keywords` | nvarchar(255) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | – | **100.0** |
| 5 | `MetaTags` | nvarchar(1000) | ✓ |  | · |  | · |  | · |  | · | · | · | – | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__STOKKARTSEO"] -->|StokKart_FID| n1["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (3):** [__Products](../viewler/__Products.md), [__TICIMAX](../viewler/__TICIMAX.md), [__TICIMAXALTSTOK](../viewler/__TICIMAXALTSTOK.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_ProductKeywords | CLUSTERED | ✓ | ✓ | StokKart_FID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1736 | min `21996` · max `301949` |
    | Sip·V1 | 100.0% | 11 | min `2375` · max `4373` |
    | Mezb·V3 | 100.0% | 1 | min `3070` · max `3070` |
    | eTic·Adım | 100.0% | 4 | min `18` · max `1030` |
    | eTic·DBMob | 100.0% | 1 | min `2527` · max `2527` |
    | Ürt·Elitra | 100.0% | 16 | min `14758` · max `17098` |
    | Ürt·Brango | 100.0% | 258 | min `4278` · max `15874` |

??? abstract "Title"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1734 | `Mayoral Kız Çocuk Tişört Vainilla 3016` (2); `Globber One K E-Motion 4 Plus - Işıklı Elektrikli Scooter - …` (2); `Jadeer Ndrops Kız Çocuk Filet Bot Siyah 31-35 NDROPS` (1); `Jadeer Erkek Çocuk Kar Botu Kahverengi 31-35 SOLMAZ` (1); `Jadeer Ndrops Kız Çocuk Kar Botu 26-30 NDROPS` (1); `Vicco Sorti Kız Çocuk Bot Camel 946.F26K.255` (1); `Jadeer Erkek Çocuk Kar Botu Gri Botss 31-35 SOLMAZ` (1); `Jadeer Erkek Çocuk Patik Bot Kahverengi Botss 26-30 SOLMAZ` (1) |
    | Sip·V1 | 100.0% | 11 | `ALTUS AL 5556 G FIRIN` (1); `SÜSLER SSP-9103 SU SEBİLİ` (1); `160X200 PRİME BAŞLIK-DARA LACİVERT` (1); `SÜSLER SV-1604 R UZAKTAN KUMANDALI VANTİLATÖR` (1); `ÖZEL ÜRÜN BAZA ÇİFT PARÇA` (1); `180x200 BAMBOO YATAK-BUKLE KAHVE` (1); `100X200 ASPENDOS BAŞLIK-SHİNE KAHVE` (1); `100X200 ASPENDOS BAZA-SHİNE GRİ` (1) |
    | Mezb·V3 | 100.0% | 1 | `BONFİLE` (1) |
    | eTic·Adım | 100.0% | 4 | `LAZER RAF 5Lİ YAN SİYAH RAF CEVİZ PAKETLİ` (1); `SÜNGER 37*37*9 CM.` (1); `SÜNGER 59*56*9 CM.` (1); `İNCİ 2+1+1 TAKIM ANTRASİT` (1) |
    | eTic·DBMob | 100.0% | 1 | `MİKADO  MD-255KP SİYAH USB+FM+TF ANFİ` (1) |
    | Ürt·Elitra | 100.0% | 15 | `MABEL KOLTUK (33B)DÖNER BERJERLİ` (2); `LİVA KOLTUK (33TT) VESTA TEKLİLİ V2` (1); `LUCAS 3 LÜ KANEPE TEK RENK` (1); `ZENİT KÖŞE (KT(R)+J(90)+C+KT(L))` (1); `LİVA 2 Lİ PİRİNÇ MALZEME KUTUSU` (1); `SPLİT KANEPE 3'LÜ` (1); `MABEL KÖŞE (3K2)` (1); `ALT KASA MABEL 2'Lİ RODOS CEVİZ` (1) |
    | Ürt·Brango | 100.0% | 183 | `LAMİNOKS / SARUHAN - ANTRASİT GRİ / RUSTİKLİ 8.MM` (9); `ULTRALAM / ANTRASİT GRİ / PVC KABARTMA - ANTRASİT GRİ / 8.MM` (6); `PVC / ÜNAL 105 KUM GRİ - ANTRASİT / RUSTİKLİ / 10.MM` (6); `KOMPOZİT / GÜMÜŞ - ANTRASİT GRİ / RUSTİKLİ / 10.MM` (6); ` PVC KABARTMA / ANTRASİT GRİ / 8.MM` (5); `SAC KABARTMA` (4); `PVC/ ANTRASİT GRİ - VİZYON - GÜMÜŞ KROM / 10.MM` (4); ` LAMİNOKS / ANTRASİT GRİ -  SARUHAN / RUSTİKLİ / 8.MM` (4) |

??? abstract "Desc"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1734 | `Mayoral Kız Çocuk Tişört Vainilla 3016` (2); `Globber One K E-Motion 4 Plus - Işıklı Elektrikli Scooter - …` (2); `Jadeer Ndrops Kız Çocuk Filet Bot Siyah 31-35 NDROPS` (1); `Jadeer Erkek Çocuk Kar Botu Kahverengi 31-35 SOLMAZ` (1); `Jadeer Ndrops Kız Çocuk Kar Botu 26-30 NDROPS` (1); `Vicco Sorti Kız Çocuk Bot Camel 946.F26K.255` (1); `Jadeer Erkek Çocuk Kar Botu Gri Botss 31-35 SOLMAZ` (1); `Jadeer Erkek Çocuk Patik Bot Kahverengi Botss 26-30 SOLMAZ` (1) |
    | Sip·V1 | 100.0% | 11 | `ALTUS AL 5556 G FIRIN` (1); `SÜSLER SSP-9103 SU SEBİLİ` (1); `160X200 PRİME BAŞLIK-DARA LACİVERT` (1); `SÜSLER SV-1604 R UZAKTAN KUMANDALI VANTİLATÖR` (1); `ÖZEL ÜRÜN BAZA ÇİFT PARÇA` (1); `180x200 BAMBOO YATAK-BUKLE KAHVE` (1); `100X200 ASPENDOS BAŞLIK-SHİNE KAHVE` (1); `100X200 ASPENDOS BAZA-SHİNE GRİ` (1) |
    | Mezb·V3 | 100.0% | 1 | `Bonfile` (1) |
    | eTic·Adım | 100.0% | 4 | `LAZER RAF 5Lİ YAN SİYAH RAF CEVİZ PAKETLİ` (1); `SÜNGER 37*37*9 CM.` (1); `SÜNGER 59*56*9 CM` (1); `İNCİ 2+1+1 TAKIM ANTRASİT` (1) |
    | eTic·DBMob | 100.0% | 1 | `MİKADO  MD-255KP SİYAH USB+FM+TF ANFİ` (1) |
    | Ürt·Elitra | 100.0% | 15 | `MABEL KOLTUK (33B)DÖNER BERJERLİ` (2); `LİVA KOLTUK (33TT) VESTA TEKLİLİ V2` (1); `LUCAS` (1); `ZENİT KÖŞE (KT(R)+J(90)+C+KT(L))` (1); `LİVA 2 Lİ PİRİNÇ MALZEME KUTUSU` (1); `SPLİT KANEPE 3'LÜ` (1); `MABEL KÖŞE (2K2)` (1); `ALT KASA MABEL 2'Lİ RODOS CEVİZ` (1) |
    | Ürt·Brango | 99.6% | 183 | `LAMİNOKS / SARUHAN - ANTRASİT GRİ / RUSTİKLİ 8.MM` (9); `ULTRALAM / ANTRASİT GRİ / PVC KABARTMA - ANTRASİT GRİ / 8.MM` (6); `PVC / ÜNAL 105 KUM GRİ - ANTRASİT / RUSTİKLİ / 10.MM` (6); `KOMPOZİT / GÜMÜŞ - ANTRASİT GRİ / RUSTİKLİ / 10.MM` (6); ` PVC KABARTMA / ANTRASİT GRİ / 8.MM` (5); `SAC KABARTMA` (4); `PVC/ ANTRASİT GRİ - KREM - GÜMÜŞ KROM / 10.MM` (4); ` LAMİNOKS / ANTRASİT GRİ -  SARUHAN / RUSTİKLİ / 8.MM` (4) |

??? abstract "Keywords"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1713 | `Andywawa, Kız, Bebek, 10'lu, Hastane, Çıkış, Seti, Ekru, AC2…` (3); `BabyCosy, Kız, Bebek, 10'lu, Hastane, Çıkış, Seti, Ekru, CSY…` (2); `Bistyle, Unisex, Bebek, Prematüre, 4'lü, Hastane, Çıkış, Set…` (2); `Jadeer, Erkek, Çocuk, Akıllı, Bağcık, Spor, Ayakkabı, Füme, …` (2); `Tiffany, Breakfast, Erkek, Bebek, Patiksiz, Tek, Alt, Ekru, …` (2); `Andywawa, Unisex, Bebek, 2'li, Zıbın, Set, Ekru-Beyaz, AC267…` (2); `Jadeer, Eylül, Kız, Çocuk, Önü, Kapalı, Topuklu, Simli, Ayak…` (2); `Mayoral, Kız, Çocuk, Tişört, Vainilla, 3016, Mayoral, Kız, Ç…` (2) |
    | Sip·V1 | 100.0% | 11 | `ALTUS, AL, 5556, G, FIRIN, ALTUS, AL, 5556, G, FIRIN` (1); `SÜSLER, SSP-9103, SU, SEBİLİ, SÜSLER, SSP-9103, SU, SEBİLİ, …` (1); `160X200, PRİME, BAŞLIK-DARA, LACİVERT, 160X200, PRİME, BAŞLI…` (1); `SÜSLER, SV-1604, R, UZAKTAN, KUMANDALI, VANTİLATÖR, , SÜSLER…` (1); `ÖZEL, ÜRÜN, BAZA, ÇİFT, PARÇA, ÖZEL, ÜRÜN, BAZA, ÇİFT, PARÇA` (1); `180x200, BAMBOO, YATAK-BUKLE, KAHVE, 180x200, BAMBOO, YATAK-…` (1); `100X200, ASPENDOS, BAŞLIK-SHİNE, KAHVE, 100X200, ASPENDOS, B…` (1); `100X200, ASPENDOS, BAZA-SHİNE, GRİ, 100X200, ASPENDOS, BAZA-…` (1) |
    | Mezb·V3 | 100.0% | 1 | `BONFİLE, , BB, TAZE` (1) |
    | eTic·Adım | 100.0% | 4 | `LAZER, RAF, 5Lİ, YAN, SİYAH, RAF, CEVİZ, PAKETLİ, LAZER, RAF…` (1); `SÜNGER, 37*37*9, CM., SÜNGER, 37*37*9, CM.` (1); `SÜNGER, 59*56*9, CM., SÜNGER, 59*56*9, CM` (1); `İNCİ, 2+1+1, TAKIM, ANTRASİT, İNCİ, 2+1+1, TAKIM, ANTRASİT` (1) |
    | eTic·DBMob | 100.0% | 1 | `MİKADO, , MD-255KP, SİYAH, USB+FM+TF, ANFİ, MİKADO, , MD-255…` (1) |
    | Ürt·Elitra | 100.0% | 15 | `MABEL, KOLTUK, (33B)DÖNER, BERJERLİ, MABEL, KOLTUK, (33B)DÖN…` (2); `LİVA, KOLTUK, (33TT), VESTA, TEKLİLİ, V2, LİVA, KOLTUK, (33T…` (1); `LUCAS, 3, LÜ, KANEPE, TEK, RENK, LUCAS` (1); `ZENİT, KÖŞE, (KT(R)+J(90)+C+KT(L)), ZENİT, KÖŞE, (KT(R)+J(90…` (1); `LİVA, 2, Lİ, PİRİNÇ, MALZEME, KUTUSU, LİVA, 2, Lİ, PİRİNÇ, M…` (1); `SPLİT, KANEPE, 3'LÜ, SPLİT, KANEPE, 3'LÜ` (1); `MABEL, KÖŞE, (3K2), MABEL, KÖŞE, (2K2)` (1); `ALT, KASA, MABEL, 2'Lİ, RODOS, CEVİZ, ALT, KASA, MABEL, 2'Lİ…` (1) |
    | Ürt·Brango | 100.0% | 183 | `LAMİNOKS, /, SARUHAN, -, ANTRASİT, GRİ, /, RUSTİKLİ, 8.MM, L…` (9); `ULTRALAM, /, ANTRASİT, GRİ, /, PVC, KABARTMA, -, ANTRASİT, G…` (6); `PVC, /, ÜNAL, 105, KUM, GRİ, -, ANTRASİT, /, RUSTİKLİ, /, 10…` (6); `KOMPOZİT, /, GÜMÜŞ, -, ANTRASİT, GRİ, /, RUSTİKLİ, /, 10.MM,…` (6); `, PVC, KABARTMA, /, ANTRASİT, GRİ, /, 8.MM, , PVC, KABARTMA,…` (5); `SAC, KABARTMA, SAC, KABARTMA` (4); `PVC/, ANTRASİT, GRİ, -, VİZYON, -, GÜMÜŞ, KROM, /, 10.MM, PV…` (4); `, LAMİNOKS, /, ANTRASİT, GRİ, -, , SARUHAN, /, RUSTİKLİ, /, …` (4) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 1.736 | 2026-01-01 09:09:03 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:48 |
| Sip·V1 | siparis | 11 | 2025-01-04 15:13:20 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:17 |
| Mezb·V3 | mezbaha | 1 | 2026-01-02 11:40:36 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:32 |
| eTic·Adım | eticaret | 4 | 2026-01-06 00:01:30 |
| eTic·DBMob | eticaret | 1 | 2026-01-01 10:58:44 |
| Ürt·Elitra | uretim | 16 | 2026-01-05 08:10:33 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 258 | 2026-01-05 10:46:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__STOKKARTSEO.md`</small>
