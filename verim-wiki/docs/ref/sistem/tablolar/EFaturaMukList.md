# EFaturaMukList

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> e-Fatura mükellef listesi önbelleği (ünvan, VKN, posta kutusu alias'ı, alias türü ve tarihleri) — GİB kullanıcı listesinden çekilir. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `EFaturaMukList_ID` 🔑 identity | int |  |  |  |  |
| 2 | `Title` | varchar(250) | ✓ |  |  |  |
| 3 | `Vkn` | varchar(11) | ✓ |  |  |  |
| 4 | `PostBoxAlias` | varchar(70) | ✓ |  |  |  |
| 5 | `AliasType` | varchar(10) | ✓ |  |  |  |
| 6 | `AliasCreateDate` | datetime | ✓ |  |  |  |
| 7 | `FirstCreateDate` | datetime | ✓ |  |  |  |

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
| PK_EFaturaMukList | CLUSTERED | ✓ | ✓ | EFaturaMukList_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 0 | 2017-05-05 16:51:53 |
| SQL·test | sistem | 0 | 2020-08-21 13:56:31 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/EFaturaMukList.md`</small>
