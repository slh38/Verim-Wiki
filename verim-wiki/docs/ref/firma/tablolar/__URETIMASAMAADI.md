# __URETIMASAMAADI

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Aşama (iş istasyonu) sözlüğü: KUMAŞ KESİM, MONTAJ, BOYAHANE, KASA KAPLAMA… Elitra 16, Brango 8; mezbahada PARÇALAMA ve operatör adları.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `UretimAsamaAdi_ID` 🔑 identity | int |  |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 2 | `AsamaKodu` | varchar(30) | ✓ |  |  | – | · | – | · | · | · |  | · | – | · |
| 2 | `AsamaAdi` | varchar(30) / varchar(50) | ✓ |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 3 | `CalisanSayisi` | smallint | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 4 | `GunlukCalismaSuresi` | int | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 5 | `Sira` | int | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 6 | `Limit` | int | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 7 | `KKSablon_FID` | int | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `KKSablon_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (2):** [__CalismaSuresiKalan](../fonksiyonlar/__CalismaSuresiKalan.md), [__View_URETIMSURECIDT](../viewler/__View_URETIMSURECIDT.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_URETIMASAMAADI__ | CLUSTERED | ✓ | ✓ | UretimAsamaAdi_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "UretimAsamaAdi_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 6 | min `1` · max `6` |
    | Mezb·V3 | 100.0% | 5 | min `1` · max `1004` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 5 | min `1` · max `5` |
    | Ürt·Elitra | 100.0% | 16 | min `1` · max `16` |
    | Ürt·Brango | 100.0% | 8 | min `1` · max `8` |

??? abstract "AsamaAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 6 | `BAŞLIK` (1); `BAZA` (1); `YATAK` (1); `PAKET` (1); `DÖŞEME` (1); `TERZİHANE` (1) |
    | Mezb·V3 | 100.0% | 5 | `PARÇALAMA` (1); `MEHMET` (1); `SAFA` (1); `2.kalite` (1); `1kalite` (1) |
    | Topt·V8 | 100.0% | 1 | `BOBİN` (1) |
    | eTic·Adım | 100.0% | 5 | `HIRDAVAT PAKETLEME` (1); `RATTAN` (1); `TERZİHANE` (1); `METAL` (1); `BOYA` (1) |
    | Ürt·Elitra | 100.0% | 16 | `MONTAJ` (1); `KIRLENT ÜRETİM` (1); `KIRLENT-DÜĞME HAZIRLIK` (1); `DÖŞEME` (1); `DİKİLİ KUMAŞ` (1); `MALZEME KUTUSU` (1); `ÜRETİM` (1); `BERJER ÇAKIM` (1) |
    | Ürt·Brango | 100.0% | 8 | `KASA KAPLAMA` (1); `KESİM` (1); `PAKETLEME` (1); `MONTAJ` (1); `BOYAHANE` (1); `MENTEŞE` (1); `KAYNAK` (1); `BÜKÜM` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:09:08 |
| Rest·Altın | restoran | 0 | 2025-02-24 13:11:32 |
| Sip·V1 | siparis | 6 | 2025-01-04 15:13:21 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:06:46 |
| Mezb·V3 | mezbaha | 5 | 2026-01-02 11:40:36 |
| Topt·V8 | toptan | 1 | 2026-03-13 14:43:32 |
| eTic·Adım | eticaret | 5 | 2026-01-06 00:01:32 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:45 |
| Ürt·Elitra | uretim | 16 | 2026-01-05 08:10:34 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 8 | 2026-01-05 10:46:32 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__URETIMASAMAADI.md`</small>
