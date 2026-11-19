# DOKUMTSR

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Döküm (yazdırma) tasarımları: FastReport dosyası (.frx), açıklama, hangi belge türü (TABLOADI: FT_Satis, J_FT_Satis, J_GeraPOS_Ozel, S_BARKOD…), kullanıcı ve firmalar listesi. Yerel 168, test 179. J_ önekliler yerel (__) belge tasarımları.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `DokumTsr_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `NOSU` | smallint | ✓ |  | 42.9 | **60.3** |
| 3 | `DOSYAADI` | varchar(250) | ✓ |  | **100.0** | **100.0** |
| 4 | `ACIKLAMA` | varchar(50) | ✓ |  | **53.6** | **79.3** |
| 5 | `TABLOADI` | varchar(30) | ✓ |  | **100.0** | **99.4** |
| 6 | `Kullanici_FID` | int | ✓ | → [KULLANICI](../tablolar/KULLANICI.md) _(ad kuralından tahmin)_ | 43.5 | 31.8 |
| 7 | `Kullanicilar` | varchar(100) | ✓ |  | · | · |
| 8 | `Firmalar` | varchar(50) | ✓ |  | 43.5 | 31.8 |
| 9 | `YaziciAdi` | varchar(50) | ✓ |  | · | · |
| 10 | `YazdirmaAdedi` | int | ✓ |  | · | · |
| 11 | `Varsayilan` | bit | ✓ |  | · | 2.8 |
| 12 | `DirektYaz` | bit | ✓ |  | · | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Kullanici_FID` → [KULLANICI](../tablolar/KULLANICI.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["DOKUMTSR"] -->|Kullanici_FID| n1["KULLANICI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__DOKUMTSR__8A62CFB325869641 | CLUSTERED | ✓ | ✓ | DokumTsr_ID |  |
| primary key | NONCLUSTERED |  | ✓ | DokumTsr_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "DokumTsr_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 168 | min `232` · max `437` |
    | SQL·test | 100.0% | 179 | min `14` · max `4193` |

??? abstract "NOSU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 42.9% | 7 | `1` (53); `2` (11); `3` (3); `4` (2); `8` (1); `7` (1); `6` (1) |
    | SQL·test | 60.3% | 11 | `1` (76); `2` (16); `3` (7); `4` (2); `11` (1); `10` (1); `9` (1); `8` (1) |

??? abstract "DOSYAADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 95 | `Fatura.frx` (15); `30x40-fiyatsız.frx` (10); `HizliSatis\VardiyaRaporu.frx` (10); `30x40-FİYATLI.frx` (6); `30x40.frx` (6); `HizliSatis\Barkod_30x40.frx` (6); `HizliSatis\Hizli_Satis_Adis_Detay.frx` (5); `HizliSatis\Hizli_Satis_1.frx` (5) |
    | SQL·test | 100.0% | 162 | `Müstahsil_KB\Mustahsil_Kucukbas_Kesim_80X40.frx` (3); `A4 VE A5 RAPOR\Fatura_A5.frx` (3); `A4 VE A5 RAPOR\Fatura_A4.frx` (3); `Müstahsil_BB\BB_Kesim_Daralı+AtıkDet_%2_Fire.frx` (2); `Fatura\Alıs_Faturası_Satır_Barkod.frx` (2); `Bankadan_Cek_Tahsil.fr3` (2); `Tahsil_Makbuzu.fr3` (2); `Senet_Cikis_Bordrosu.fr3` (2) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 53.6% | 75 | `FATURA` (5); `FİŞ` (5); `VARDIYA RAPORU ŞUBE SEÇİMLİ` (5); `FİYATSIZ ETİKET` (2); `ETİKET` (2); `Çek Çıkış Bordrosu` (2); `FİYATSIZ BARKOD` (1); `E-FATURA PAZARYERİ` (1) |
    | SQL·test | 79.3% | 134 | `FATURA A5` (3); `FATURA A4` (3); `Pos Ödeme` (2); `Pos Tahsil` (2); `Depo Transferi` (2); `Virman Alacak` (2); `BÜYÜKBAŞ GÜNLÜK  DERİ RAPORU` (1); `KÜÇÜKBAŞ GÜNLÜK` (1) |

??? abstract "TABLOADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 78 | `S_BARKOD` (28); `J_FT_Satis` (15); `J_GeraPOS_Ozel` (10); `J_Satis` (10); `J_G_FATURA` (10); `STOKKART` (5); `CARIKART` (3); `FATURA` (3) |
    | SQL·test | 99.4% | 111 | `J_GeraPOS_Ozel` (12); `FT_Satis` (11); `J_FT_Mustahsil` (7); `J_Alis` (6); `J_IR_Satis` (4); `CARIKART` (4); `J_G_FATURA` (3); `J_TSevkiyatSatirSRAPOR` (3) |

??? abstract "Kullanici_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 43.5% | 6 | min `1` · max `13` |
    | SQL·test | 31.8% | 3 | min `1` · max `3` |

??? abstract "Firmalar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 43.5% | 10 | `21` (19); `20` (19); `19` (12); `18` (8); `17` (7); `15` (4); `13` (1); `11` (1) |
    | SQL·test | 31.8% | 2 | `1` (30); `3` (27) |

??? abstract "Varsayilan"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·test | 2.8% | 1 | `1` (5) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 168 | 2024-11-04 11:50:45 |
| SQL·test | sistem | 179 | 2026-10-13 12:28:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/DOKUMTSR.md`</small>
