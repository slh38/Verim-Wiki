# RAPORLAR

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Kullanıcı tanımlı SQL raporları (ad, SQL metni RAPORA/RAPORB, grup): 'Çiftlemiş barkodlar', 'Bu yıl hareket görmeyenler', 'İşi biten cari güncelle'. Bazıları güncelleme yapan SQL içeriyor olabilir. Yerel 7, test 16.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `Raporlar_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `SIRA` | smallint | ✓ |  | **100.0** | **100.0** |
| 3 | `RAPORADI` | varchar(50) | ✓ |  | **100.0** | **100.0** |
| 4 | `RAPORA` | text | ✓ |  | **100.0** | **100.0** |
| 5 | `RAPORB` | text | ✓ |  | · | **87.5** |
| 6 | `ACIKLAMA` | varchar(100) | ✓ |  | 14.3 | 12.5 |
| 7 | `GRUBU` | varchar(20) | ✓ |  | **100.0** | · |
| 8 | `AnaGrup` | varchar(50) | ✓ |  | – | · |
| 9 | `ALTGRUP` | varchar(20) | ✓ |  | – | · |
| 10 | `Goster` | bit | ✓ |  | – | · |
| 11 | `Raporlar_UUID` | varchar(36) | ✓ |  | – | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (2):**

- [RAPORDEGISKENDEGER](../tablolar/RAPORDEGISKENDEGER.md).`Raporlar_FID`
- [RPRDEGISKENI](../tablolar/RPRDEGISKENI.md).`Raporlar_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["RPRDEGISKENI"] -->|Raporlar_FID| n1["RAPORLAR"]
    n2["RAPORDEGISKENDEGER"] -->|Raporlar_FID| n1["RAPORLAR"]
    style n1 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__Raporlar__61E6514670DDC3D8 | CLUSTERED | ✓ | ✓ | Raporlar_ID |  |
| primary key | NONCLUSTERED |  | ✓ | Raporlar_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Raporlar_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 7 | min `41` · max `1046` |
    | SQL·test | 100.0% | 16 | min `14` · max `42` |

??? abstract "SIRA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 5 | `2` (2); `1` (2); `6` (1); `4` (1); `3` (1) |
    | SQL·test | 100.0% | 16 | `16` (1); `15` (1); `14` (1); `13` (1); `12` (1); `11` (1); `10` (1); `9` (1) |

??? abstract "RAPORADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 7 | `STOGA BAĞLI OLMAYAN BARKODLARI SİL` (1); `ÇİFTLEMİŞ BARKODLAR` (1); `BU YIL HARAKET GÖRMEYEN MEVCUDU 0 VE KÜÇÜK OLANLAR` (1); `BU YIL HARAKET GÖRMEYENLER` (1); `İŞİ BİTEN CARİ GÜNCELLE` (1); `HB FİYAT LİSTESİ` (1); `AYLIK FATURA DÖKÜMÜ` (1) |
    | SQL·test | 100.0% | 16 | `Grubuna göre sipariş toplamları` (1); `Grubuna göre stok toplamları` (1); `İki tarih arası personel satışları` (1); `İki tarih arası toplam personel satışları` (1); `Stok kartına göre iki tarih aras Alış-Satış` (1); `İki tarih arası satış raporu` (1); `Eksiye düşen stok listesi` (1); `İki tarih arası VADELİ alış faturaları` (1) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 14.3% | 1 | `STOGA BAĞLI OLMAYAN BARKODLARI SİL` (1) |
    | SQL·test | 12.5% | 2 | `˜ki tarih aras yaplan toplam satŸ ve hareketleri` (1); `1` (1) |

??? abstract "GRUBU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 3 | `STOKKART` (5); `CARİ GÜNCELLE` (1); `FATURA` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 7 | 2014-12-30 21:44:07 |
| SQL·test | sistem | 16 | 2026-10-13 12:28:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/RAPORLAR.md`</small>
