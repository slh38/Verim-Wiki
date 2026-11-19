# KURTBL

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Günlük döviz kurları (USD, EUR, GBP) — tarih başına serbest kur ve Merkez Bankası kuru. Kur boş (NULL) eklenirse trigger kaydı siler. Döviz dönüşümleri (FN$KurBilgisi, __ToTL, __ToDoviz) buradan okur.

## Açıklama

## Not

Kurlar firma veritabanında tutulur (VerimSQL'de de `MRKZKURU` var). Kayıt sayısı firmaya göre çok farklı: kur günlük çekilmiyor, işlem yapılan günlerde alınıyor olabilir. Döviz dönüşümünde tarihten önceki en yakın kuru kullanın.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `KurTbl_ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `TARIH` | datetime | ✓ | Kur tarihi. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 3 | `DOVIZTURU` | varchar(5) | ✓ | Döviz simgesi: '$', '€', '£' (PARABIRIMI kolonlarındaki değerlerle aynı). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 4 | `SERBESTKURU` | decimal(18,6) | ✓ | Serbest piyasa kuru. NULL eklenirse TGR_KURTBL_After_Insert satırı siler. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 5 | `MRKZBANKASIKURU` | decimal(18,6) | ✓ | Merkez Bankası kuru (veride serbest kurla aynı). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **99.0** | **100.0** | **100.0** | **98.6** | **100.0** |
| 6 | `KISAAD` | varchar(10) | ✓ | ISO kodu: USD, EUR, GBP. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 7 | `ACIKLAMA` | varchar(50) | ✓ | Döviz adı ('ABD DOLARI'; Altın'da 'INGILIZ STERLINI' / 'İNGİLİZ STERLİNİ' iki yazım). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 8 | `BIRIMI` | int | ✓ | Birim (1). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **97.0** | **99.4** | **99.6** | **98.6** | **100.0** |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_KURTBL_After_Insert](../triggerlar/TGR_KURTBL_After_Insert.md) | INSERT |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_KURTBL_After_Insert](../triggerlar/TGR_KURTBL_After_Insert.md)

**Okuyanlar (7):** [FN$KurBilgisi](../fonksiyonlar/FN$KurBilgisi.md), [FN$KurBilgisi3](../fonksiyonlar/FN$KurBilgisi3.md), [__fiyatDonustur](../prosedurler/__fiyatDonustur.md), [__maliyetAl](../prosedurler/__maliyetAl.md), [__MaliyetHesapla](../prosedurler/__MaliyetHesapla.md), [__ToDoviz](../fonksiyonlar/__ToDoviz.md), [__ToTL](../fonksiyonlar/__ToTL.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__KURTBL | CLUSTERED | ✓ | ✓ | KurTbl_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "KurTbl_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 945 | min `1` · max `970` |
    | Rest·Altın | 100.0% | 72 | min `1` · max `2067` |
    | Sip·V1 | 100.0% | 468 | min `1` · max `5465` |
    | Rest·V2 | 100.0% | 18 | min `1` · max `18` |
    | Mezb·V3 | 100.0% | 63 | min `1` · max `3051` |
    | Topt·V8 | 100.0% | 1083 | min `1` · max `3109` |
    | eTic·Adım | 100.0% | 767 | min `2` · max `1545` |
    | eTic·DBMob | 100.0% | 969 | min `1` · max `6993` |
    | Ürt·Elitra | 100.0% | 846 | min `1` · max `1932` |
    | Ürt·Zelmira | 100.0% | 146 | min `1` · max `148` |
    | Ürt·Brango | 100.0% | 834 | min `1` · max `969` |

??? abstract "TARIH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 312 | min `2026-01-01T00:00:00` · max `2026-11-18T00:00:00` |
    | Rest·Altın | 100.0% | 24 | min `2020-08-21T00:00:00` · max `2023-02-09T00:00:00` |
    | Sip·V1 | 100.0% | 156 | min `2024-12-31T00:00:00` · max `2026-11-14T00:00:00` |
    | Rest·V2 | 100.0% | 6 | min `2023-05-01T00:00:00` · max `2026-08-11T00:00:00` |
    | Mezb·V3 | 100.0% | 21 | min `2026-01-02T00:00:00` · max `2026-11-13T00:00:00` |
    | Topt·V8 | 100.0% | 360 | min `2024-01-02T00:00:00` · max `2026-05-11T00:00:00` |
    | eTic·Adım | 100.0% | 256 | min `2026-01-01T00:00:00` · max `2026-11-17T00:00:00` |
    | eTic·DBMob | 100.0% | 323 | min `2025-12-25T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Elitra | 100.0% | 278 | min `2024-10-28T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Zelmira | 100.0% | 50 | min `2026-01-05T00:00:00` · max `2026-11-11T00:00:00` |
    | Ürt·Brango | 100.0% | 273 | min `2024-10-25T00:00:00` · max `2026-11-17T00:00:00` |

??? abstract "DOVIZTURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `£` (315); `€` (315); `$` (315) |
    | Rest·Altın | 100.0% | 3 | `£` (24); `€` (24); `$` (24) |
    | Sip·V1 | 100.0% | 3 | `£` (156); `€` (156); `$` (156) |
    | Rest·V2 | 100.0% | 3 | `£` (6); `€` (6); `$` (6) |
    | Mezb·V3 | 100.0% | 3 | `£` (21); `€` (21); `$` (21) |
    | Topt·V8 | 100.0% | 3 | `£` (361); `€` (361); `$` (361) |
    | eTic·Adım | 100.0% | 3 | `$` (257); `£` (255); `€` (255) |
    | eTic·DBMob | 100.0% | 3 | `£` (323); `€` (323); `$` (323) |
    | Ürt·Elitra | 100.0% | 3 | `£` (282); `€` (282); `$` (282) |
    | Ürt·Zelmira | 100.0% | 3 | `€` (49); `$` (49); `£` (48) |
    | Ürt·Brango | 100.0% | 3 | `£` (278); `€` (278); `$` (278) |

??? abstract "SERBESTKURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 646 | `66.5325` (4); `55.5997` (4); `49.654` (4); `58.63` (4); `50.543` (4); `44.1003` (4); `66.6466` (3); `55.6033` (3) |
    | Rest·Altın | 100.0% | 63 | `22.343` (2); `19.7395` (2); `18.7836` (2); `10.5815` (2); `9.0489` (2); `7.5846` (2); `10.3012` (2); `8.9581` (2) |
    | Sip·V1 | 100.0% | 395 | `43.8913` (3); `36.3416` (3); `35.3346` (3); `63.0408` (2); `53.6159` (2); `46.8927` (2); `58.8096` (2); `50.9822` (2) |
    | Rest·V2 | 100.0% | 18 | `64.5136` (1); `55.1414` (1); `47.7118` (1); `61.5671` (1); `53.0999` (1); `46.0973` (1); `55.4604` (1); `48.8116` (1) |
    | Mezb·V3 | 100.0% | 54 | `66.8022` (2); `55.7353` (2); `50.2595` (2); `66.5396` (2); `55.6781` (2); `49.6015` (2); `65.2108` (2); `55.0898` (2) |
    | Topt·V8 | 100.0% | 906 | `44.5224` (3); `37.066` (3); `34.2506` (3); `44.7484` (3); `37.1289` (3); `34.2401` (3); `37.7531` (3); `32.6989` (3) |
    | eTic·Adım | 100.0% | 625 | `1` (9); `59.2503` (3); `51.7939` (3); `43.8789` (3); `57.923` (3); `50.1247` (3); `43.166` (3); `67.201` (2) |
    | eTic·DBMob | 100.0% | 54 | `66.2813` (296); `55.6191` (296); `49.578` (296); `66.6466` (3); `55.6033` (3); `50.283` (3); `67.201` (3); `55.9609` (3) |
    | Ürt·Elitra | 100.0% | 263 | `63.0432` (180); `53.6979` (180); `46.9966` (180); `66.5325` (3); `55.5997` (3); `49.654` (3); `67.201` (2); `55.9609` (2) |
    | Ürt·Zelmira | 100.0% | 146 | `67.5774` (1); `56.3795` (1); `50.1981` (1); `50` (1); `55` (1); `67.1896` (1); `55.9471` (1); `49.9993` (1) |
    | Ürt·Brango | 100.0% | 715 | `66.4389` (3); `55.5241` (3); `49.7892` (3); `65.6621` (3); `56.2766` (3); `48.5178` (3); `59.9877` (3); `52.1683` (3) |

??? abstract "MRKZBANKASIKURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 646 | `66.5325` (4); `55.5997` (4); `49.654` (4); `58.63` (4); `50.543` (4); `44.1003` (4); `66.6466` (3); `55.6033` (3) |
    | Rest·Altın | 100.0% | 63 | `22.343` (2); `19.7395` (2); `18.7836` (2); `10.5815` (2); `9.0489` (2); `7.5846` (2); `10.3012` (2); `8.9581` (2) |
    | Sip·V1 | 100.0% | 395 | `43.8913` (3); `36.3416` (3); `35.3346` (3); `63.0408` (2); `53.6159` (2); `46.8927` (2); `58.8096` (2); `50.9822` (2) |
    | Rest·V2 | 100.0% | 18 | `64.5136` (1); `55.1414` (1); `47.7118` (1); `61.5671` (1); `53.0999` (1); `46.0973` (1); `55.4604` (1); `48.8116` (1) |
    | Mezb·V3 | 100.0% | 54 | `66.8022` (2); `55.7353` (2); `50.2595` (2); `66.5396` (2); `55.6781` (2); `49.6015` (2); `65.2108` (2); `55.0898` (2) |
    | Topt·V8 | 100.0% | 906 | `44.5224` (3); `37.066` (3); `34.2506` (3); `44.7484` (3); `37.1289` (3); `34.2401` (3); `37.7531` (3); `32.6989` (3) |
    | eTic·Adım | 99.0% | 623 | `1` (3); `59.2503` (3); `51.7939` (3); `43.8789` (3); `57.923` (3); `50.1247` (3); `43.166` (3); `67.201` (2) |
    | eTic·DBMob | 100.0% | 54 | `66.2813` (296); `55.6191` (296); `49.578` (296); `66.6466` (3); `55.6033` (3); `50.283` (3); `67.201` (3); `55.9609` (3) |
    | Ürt·Elitra | 100.0% | 263 | `63.0432` (180); `53.6979` (180); `46.9966` (180); `66.5325` (3); `55.5997` (3); `49.654` (3); `67.201` (2); `55.9609` (2) |
    | Ürt·Zelmira | 98.6% | 144 | `67.5774` (1); `56.3795` (1); `50.1981` (1); `67.1896` (1); `55.9471` (1); `49.9993` (1); `65.5953` (1); `55.411` (1) |
    | Ürt·Brango | 100.0% | 715 | `66.4389` (3); `55.5241` (3); `49.7892` (3); `65.6621` (3); `56.2766` (3); `48.5178` (3); `59.9877` (3); `52.1683` (3) |

??? abstract "KISAAD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `GBP` (315); `EUR` (315); `USD` (315) |
    | Rest·Altın | 100.0% | 3 | `GBP` (24); `EUR` (24); `USD` (24) |
    | Sip·V1 | 100.0% | 3 | `GBP` (156); `EUR` (156); `USD` (156) |
    | Rest·V2 | 100.0% | 3 | `GBP` (6); `EUR` (6); `USD` (6) |
    | Mezb·V3 | 100.0% | 3 | `GBP` (21); `EUR` (21); `USD` (21) |
    | Topt·V8 | 100.0% | 3 | `GBP` (361); `EUR` (361); `USD` (361) |
    | eTic·Adım | 100.0% | 3 | `USD` (257); `GBP` (255); `EUR` (255) |
    | eTic·DBMob | 100.0% | 3 | `GBP` (323); `EUR` (323); `USD` (323) |
    | Ürt·Elitra | 100.0% | 3 | `GBP` (282); `EUR` (282); `USD` (282) |
    | Ürt·Zelmira | 100.0% | 3 | `EUR` (49); `USD` (49); `GBP` (48) |
    | Ürt·Brango | 100.0% | 3 | `GBP` (278); `EUR` (278); `USD` (278) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `İNGİLİZ STERLİNİ` (315); `EURO` (315); `ABD DOLARI` (315) |
    | Rest·Altın | 100.0% | 4 | `EURO` (24); `ABD DOLARI` (24); `İNGİLİZ STERLİNİ` (23); `INGILIZ STERLINI` (1) |
    | Sip·V1 | 100.0% | 3 | `İNGİLİZ STERLİNİ` (156); `EURO` (156); `ABD DOLARI` (156) |
    | Rest·V2 | 100.0% | 3 | `İNGİLİZ STERLİNİ` (6); `EURO` (6); `ABD DOLARI` (6) |
    | Mezb·V3 | 100.0% | 3 | `İNGİLİZ STERLİNİ` (21); `EURO` (21); `ABD DOLARI` (21) |
    | Topt·V8 | 100.0% | 3 | `İNGİLİZ STERLİNİ` (361); `EURO` (361); `ABD DOLARI` (361) |
    | eTic·Adım | 100.0% | 3 | `ABD DOLARI` (257); `İNGİLİZ STERLİNİ` (255); `EURO` (255) |
    | eTic·DBMob | 100.0% | 3 | `İNGİLİZ STERLİNİ` (323); `EURO` (323); `ABD DOLARI` (323) |
    | Ürt·Elitra | 100.0% | 3 | `İNGİLİZ STERLİNİ` (282); `EURO` (282); `ABD DOLARI` (282) |
    | Ürt·Zelmira | 100.0% | 3 | `EURO` (49); `ABD DOLARI` (49); `İNGİLİZ STERLİNİ` (48) |
    | Ürt·Brango | 100.0% | 3 | `İNGİLİZ STERLİNİ` (278); `EURO` (278); `ABD DOLARI` (278) |

??? abstract "BIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (945) |
    | Rest·Altın | 100.0% | 1 | `1` (72) |
    | Sip·V1 | 100.0% | 1 | `1` (468) |
    | Rest·V2 | 100.0% | 1 | `1` (18) |
    | Mezb·V3 | 100.0% | 1 | `1` (63) |
    | Topt·V8 | 100.0% | 1 | `1` (1083) |
    | eTic·Adım | 97.0% | 1 | `1` (744) |
    | eTic·DBMob | 99.4% | 1 | `1` (963) |
    | Ürt·Elitra | 99.6% | 1 | `1` (843) |
    | Ürt·Zelmira | 98.6% | 1 | `1` (144) |
    | Ürt·Brango | 100.0% | 1 | `1` (834) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 945 | 2026-01-01 09:00:17 |
| Rest·Altın | restoran | 72 | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | 468 | 2026-09-14 13:49:08 |
| Rest·V2 | restoran | 18 | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | 63 | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | 1.083 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 767 | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | 969 | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | 846 | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | 146 | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | 834 | 2026-01-05 10:45:24 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/KURTBL.md`</small>
