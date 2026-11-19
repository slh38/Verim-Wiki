# __SILINENKAYITLAR

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Log / Silinen / Gölge Tablolar](../moduller/log.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Kart silme günlüğü: tablo (CARIKART, STOKKART, KASAKART), silinen kayıt, silen kullanıcı, tarih/saat. 🟧 __CARISIL, __STOKSIL, __KASAKARTSIL yazar. Altın 129.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Kayit_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |  | **100.0** |  |  |  |  |  | – |  |
| 2 | `TabloAdi` | nvarchar(50) | ✓ |  | **100.0** | **100.0** |  | **100.0** |  |  |  |  |  | – |  |
| 3 | `SilinenKayit_FID` | int | ✓ |  | **100.0** | **100.0** |  | **100.0** |  |  |  |  |  | – |  |
| 4 | `SilenKullanici_FID` | int | ✓ |  | **100.0** | **100.0** |  | **100.0** |  |  |  |  |  | – |  |
| 5 | `Tarih` | date | ✓ |  | **100.0** | **100.0** |  | **100.0** |  |  |  |  |  | – |  |
| 6 | `Saat` | time | ✓ |  | **100.0** | **100.0** |  | **100.0** |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `SilinenKayit_FID` → ❓ _hedef bulunamadı_
- `SilenKullanici_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (3):** [__CariSil](../prosedurler/__CariSil.md), [__KasaKartSil](../prosedurler/__KasaKartSil.md), [__StokSil](../prosedurler/__StokSil.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___SILINENKAYITLAR | CLUSTERED | ✓ | ✓ | Kayit_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Kayit_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 13 | min `1` · max `13` |
    | Rest·Altın | 100.0% | 129 | min `1` · max `129` |
    | Rest·V2 | 100.0% | 3 | min `1` · max `3` |

??? abstract "TabloAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `CARIKART` (11); `STOKKART` (2) |
    | Rest·Altın | 100.0% | 2 | `STOKKART` (109); `CARIKART` (20) |
    | Rest·V2 | 100.0% | 1 | `CARIKART` (3) |

??? abstract "SilinenKayit_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 13 | min `284532` · max `829163` |
    | Rest·Altın | 100.0% | 121 | min `1` · max `223` |
    | Rest·V2 | 100.0% | 3 | min `21` · max `24` |

??? abstract "SilenKullanici_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | min `9` · max `9` |
    | Rest·Altın | 100.0% | 1 | min `2` · max `2` |
    | Rest·V2 | 100.0% | 1 | min `2` · max `2` |

??? abstract "Tarih"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 11 | min `2026-01-16` · max `2026-11-09` |
    | Rest·Altın | 100.0% | 10 | min `2023-02-09` · max `2026-07-17` |
    | Rest·V2 | 100.0% | 2 | min `2023-05-01` · max `2023-11-25` |

??? abstract "Saat"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 13 | min `11:00:09` · max `20:03:15` |
    | Rest·Altın | 100.0% | 129 | min `12:32:56` · max `20:55:55` |
    | Rest·V2 | 100.0% | 3 | min `00:38:19` · max `14:48:21` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 13 | 2026-01-01 09:09:01 |
| Rest·Altın | restoran | 129 | 2023-02-04 17:01:48 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:20 |
| Rest·V2 | restoran | 3 | 2022-05-09 09:40:17 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:36 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:31 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:29 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:43 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:33 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SILINENKAYITLAR.md`</small>
