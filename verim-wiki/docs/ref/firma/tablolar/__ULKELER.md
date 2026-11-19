# __ULKELER

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Cari Hesap / Adres / Plasiyer / Risk](../moduller/cari.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Ülke sözlüğü (kısa kod, ad, telefon kodu); 246 kayıt.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `ID` | int |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | – | **100.0** |
| 2 | `KisaKod` | varchar(3) |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | – | **100.0** |
| 3 | `UlkeAdi` | varchar(150) |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | – | **100.0** |
| 4 | `TelefonKodu` | int |  |  | **97.6** | **97.6** | **97.6** | **97.6** | **97.6** | **97.6** | **97.6** | **97.6** | **97.6** | – | **97.6** |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK____ULKELE__3214EC272656895E | CLUSTERED | ✓ | ✓ | ID |  |
| PK____ULKELE__3214EC2781EAECD8 | CLUSTERED | ✓ | ✓ | ID |  |
| PK____ULKELE__3214EC276C5064ED | CLUSTERED | ✓ | ✓ | ID |  |
| PK____ULKELE__3214EC276B5334D8 | CLUSTERED | ✓ | ✓ | ID |  |
| PK____ULKELE__3214EC274AA931D4 | CLUSTERED | ✓ | ✓ | ID |  |
| PK____ULKELE__3214EC27C7D4276B | CLUSTERED | ✓ | ✓ | ID |  |
| PK____ULKELE__3214EC27AF31F646 | CLUSTERED | ✓ | ✓ | ID |  |
| PK____ULKELE__3214EC272BF8791B | CLUSTERED | ✓ | ✓ | ID |  |
| PK____ULKELE__3214EC274EBEC188 | CLUSTERED | ✓ | ✓ | ID |  |
| PK____ULKELE__3214EC2724363CCC | CLUSTERED | ✓ | ✓ | ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 246 | min `1` · max `246` |
    | Rest·Altın | 100.0% | 246 | min `1` · max `246` |
    | Sip·V1 | 100.0% | 246 | min `1` · max `246` |
    | Rest·V2 | 100.0% | 246 | min `1` · max `246` |
    | Mezb·V3 | 100.0% | 246 | min `1` · max `246` |
    | Topt·V8 | 100.0% | 246 | min `1` · max `246` |
    | eTic·Adım | 100.0% | 246 | min `1` · max `246` |
    | eTic·DBMob | 100.0% | 246 | min `1` · max `246` |
    | Ürt·Elitra | 100.0% | 246 | min `1` · max `246` |
    | Ürt·Brango | 100.0% | 246 | min `1` · max `246` |

??? abstract "KisaKod"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 246 | `ZW` (1); `ZM` (1); `YU` (1); `YE` (1); `EH` (1); `WF` (1); `VI` (1); `VG` (1) |
    | Rest·Altın | 100.0% | 246 | `ZW` (1); `ZM` (1); `YU` (1); `YE` (1); `EH` (1); `WF` (1); `VI` (1); `VG` (1) |
    | Sip·V1 | 100.0% | 246 | `ZW` (1); `ZM` (1); `YU` (1); `YE` (1); `EH` (1); `WF` (1); `VI` (1); `VG` (1) |
    | Rest·V2 | 100.0% | 246 | `ZW` (1); `ZM` (1); `YU` (1); `YE` (1); `EH` (1); `WF` (1); `VI` (1); `VG` (1) |
    | Mezb·V3 | 100.0% | 246 | `ZW` (1); `ZM` (1); `YU` (1); `YE` (1); `EH` (1); `WF` (1); `VI` (1); `VG` (1) |
    | Topt·V8 | 100.0% | 246 | `ZW` (1); `ZM` (1); `YU` (1); `YE` (1); `EH` (1); `WF` (1); `VI` (1); `VG` (1) |
    | eTic·Adım | 100.0% | 246 | `ZW` (1); `ZM` (1); `YU` (1); `YE` (1); `EH` (1); `WF` (1); `VI` (1); `VG` (1) |
    | eTic·DBMob | 100.0% | 246 | `ZW` (1); `ZM` (1); `YU` (1); `YE` (1); `EH` (1); `WF` (1); `VI` (1); `VG` (1) |
    | Ürt·Elitra | 100.0% | 246 | `ZW` (1); `ZM` (1); `YU` (1); `YE` (1); `EH` (1); `WF` (1); `VI` (1); `VG` (1) |
    | Ürt·Brango | 100.0% | 246 | `ZW` (1); `ZM` (1); `YU` (1); `YE` (1); `EH` (1); `WF` (1); `VI` (1); `VG` (1) |

??? abstract "UlkeAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 246 | `Zimbabwe` (1); `Zambia` (1); `Yugoslavia` (1); `Yemen` (1); `Western Sahara` (1); `Wallis And Futuna Islands` (1); `Virgin Islands (US)` (1); `Virgin Islands (British)` (1) |
    | Rest·Altın | 100.0% | 246 | `Zimbabwe` (1); `Zambia` (1); `Yugoslavia` (1); `Yemen` (1); `Western Sahara` (1); `Wallis And Futuna Islands` (1); `Virgin Islands (US)` (1); `Virgin Islands (British)` (1) |
    | Sip·V1 | 100.0% | 246 | `Zimbabwe` (1); `Zambia` (1); `Yugoslavia` (1); `Yemen` (1); `Western Sahara` (1); `Wallis And Futuna Islands` (1); `Virgin Islands (US)` (1); `Virgin Islands (British)` (1) |
    | Rest·V2 | 100.0% | 246 | `Zimbabwe` (1); `Zambia` (1); `Yugoslavia` (1); `Yemen` (1); `Western Sahara` (1); `Wallis And Futuna Islands` (1); `Virgin Islands (US)` (1); `Virgin Islands (British)` (1) |
    | Mezb·V3 | 100.0% | 246 | `Zimbabwe` (1); `Zambia` (1); `Yugoslavia` (1); `Yemen` (1); `Western Sahara` (1); `Wallis And Futuna Islands` (1); `Virgin Islands (US)` (1); `Virgin Islands (British)` (1) |
    | Topt·V8 | 100.0% | 246 | `Zimbabwe` (1); `Zambia` (1); `Yugoslavia` (1); `Yemen` (1); `Western Sahara` (1); `Wallis And Futuna Islands` (1); `Virgin Islands (US)` (1); `Virgin Islands (British)` (1) |
    | eTic·Adım | 100.0% | 246 | `Zimbabwe` (1); `Zambia` (1); `Yugoslavia` (1); `Yemen` (1); `Western Sahara` (1); `Wallis And Futuna Islands` (1); `Virgin Islands (US)` (1); `Virgin Islands (British)` (1) |
    | eTic·DBMob | 100.0% | 246 | `Zimbabwe` (1); `Zambia` (1); `Yugoslavia` (1); `Yemen` (1); `Western Sahara` (1); `Wallis And Futuna Islands` (1); `Virgin Islands (US)` (1); `Virgin Islands (British)` (1) |
    | Ürt·Elitra | 100.0% | 246 | `Zimbabwe` (1); `Zambia` (1); `Yugoslavia` (1); `Yemen` (1); `Western Sahara` (1); `Wallis And Futuna Islands` (1); `Virgin Islands (US)` (1); `Virgin Islands (British)` (1) |
    | Ürt·Brango | 100.0% | 246 | `Zimbabwe` (1); `Zambia` (1); `Yugoslavia` (1); `Yemen` (1); `Western Sahara` (1); `Wallis And Futuna Islands` (1); `Virgin Islands (US)` (1); `Virgin Islands (British)` (1) |

??? abstract "TelefonKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 97.6% | 226 | `44` (5); `1` (3); `61` (3); `212` (2); `39` (2); `47` (2); `672` (2); `269` (2) |
    | Rest·Altın | 97.6% | 226 | `44` (5); `1` (3); `61` (3); `212` (2); `39` (2); `47` (2); `672` (2); `269` (2) |
    | Sip·V1 | 97.6% | 226 | `44` (5); `1` (3); `61` (3); `212` (2); `39` (2); `47` (2); `672` (2); `269` (2) |
    | Rest·V2 | 97.6% | 226 | `44` (5); `1` (3); `61` (3); `212` (2); `39` (2); `47` (2); `672` (2); `269` (2) |
    | Mezb·V3 | 97.6% | 226 | `44` (5); `1` (3); `61` (3); `212` (2); `39` (2); `47` (2); `672` (2); `269` (2) |
    | Topt·V8 | 97.6% | 226 | `44` (5); `1` (3); `61` (3); `212` (2); `39` (2); `47` (2); `672` (2); `269` (2) |
    | eTic·Adım | 97.6% | 226 | `44` (5); `1` (3); `61` (3); `212` (2); `39` (2); `47` (2); `672` (2); `269` (2) |
    | eTic·DBMob | 97.6% | 226 | `44` (5); `1` (3); `61` (3); `212` (2); `39` (2); `47` (2); `672` (2); `269` (2) |
    | Ürt·Elitra | 97.6% | 226 | `44` (5); `1` (3); `61` (3); `212` (2); `39` (2); `47` (2); `672` (2); `269` (2) |
    | Ürt·Brango | 97.6% | 226 | `44` (5); `1` (3); `61` (3); `212` (2); `39` (2); `47` (2); `672` (2); `269` (2) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 246 | 2026-01-01 09:09:48 |
| Rest·Altın | restoran | 246 | 2023-02-04 17:02:06 |
| Sip·V1 | siparis | 246 | 2025-01-04 15:13:41 |
| Rest·V2 | restoran | 246 | 2022-05-09 09:40:29 |
| Mezb·V3 | mezbaha | 246 | 2026-01-02 11:40:45 |
| Topt·V8 | toptan | 246 | 2026-03-13 14:43:48 |
| eTic·Adım | eticaret | 246 | 2026-01-06 00:04:01 |
| eTic·DBMob | eticaret | 246 | 2026-01-01 10:59:09 |
| Ürt·Elitra | uretim | 246 | 2026-01-05 08:11:06 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 246 | 2026-01-05 10:46:45 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__ULKELER.md`</small>
