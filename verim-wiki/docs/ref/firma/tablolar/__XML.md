# __XML

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 XML entegrasyon tanımları: tedarikçi XML'i alma ('Al', ör. ürün çekme URL'si, süre) ya da ürün XML'i verme ('Ver', filtre ör. 'OzelKod5_FID = 42'). V21 2 tanım.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `XML_ID` 🔑 identity | int |  |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 2 | `XMLAdi` | varchar(50) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 3 | `XMLUrl` | varchar(250) | ✓ |  | **50.0** |  |  |  |  |  |  |  |  | – |  |
| 4 | `XMLSuresi` | int | ✓ |  | **50.0** |  |  |  |  |  |  |  |  | – |  |
| 5 | `XMLAktif` | bit | ✓ |  | **50.0** |  |  |  |  |  |  |  |  | – |  |
| 6 | `XMLIslem` | varchar(10) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 7 | `XMLFiltre` | varchar(100) | ✓ |  | **50.0** |  |  |  |  |  |  |  |  | – |  |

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
| PK___XML | CLUSTERED | ✓ | ✓ | XML_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "XML_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | min `3` · max `4` |

??? abstract "XMLSuresi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 50.0% | 1 | min `120` · max `120` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 2 | 2026-01-01 09:09:18 |
| Rest·Altın | restoran | 0 | 2025-05-29 16:05:03 |
| Sip·V1 | siparis | 0 | 2025-12-27 16:47:54 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:06:47 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:37 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:34 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:36 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:47 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:37 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:34 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__XML.md`</small>
