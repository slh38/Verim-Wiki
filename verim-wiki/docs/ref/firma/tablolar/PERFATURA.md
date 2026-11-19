# PERFATURA

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> Periyodik (tekrarlayan) fatura şablonu — belirli bir cariye belirli aralıklarla kesilecek faturanın planı (kira, abonelik, bakım ücreti vb.).

## Açıklama

Satırları [PERFATURADT](PERFATURADT.md)'de. Neredeyse hiç kullanılmıyor (sadece V1 test DB'sinde 1 kayıt).

**Dikkat:** `FATURA.PerFatura_FID` kolonu adına rağmen restoranda **masa ID'si** için kullanılıyor; PERFATURA ile ilişkilendirme yapılırken sektöre bakılmalı.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `PerFatura_ID` 🔑 identity | int |  |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 2 | `PLANISMI` | varchar(100) | ✓ | Plan adı. |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 3 | `CariKart_FID` | int | ✓ | Fatura kesilecek cari → CARIKART.<br>→ [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 4 | `HESAPKODU` | varchar(30) | ✓ |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 5 | `HESAPADI` | varchar(75) | ✓ |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 6 | `GRUBU` | varchar(30) | ✓ |  |  |  | · |  |  |  |  |  |  |  |  |
| 7 | `CALISMASEKLI` | varchar(30) | ✓ | Çalışma şekli (otomatik/manuel). |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 8 | `PERIYODU` | varchar(20) | ✓ | Periyot birimi (gün/hafta/ay/yıl). |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 9 | `PERIYODSAYISI` | smallint | ✓ | Kaç periyotta bir kesileceği. |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 10 | `GUNU` | int | ✓ | Kesim günü. |  |  | · |  |  |  |  |  |  |  |  |
| 11 | `BASLANGIC` | datetime | ✓ | Başlangıç tarihi. |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 12 | `TUTARI` | decimal(18,6) | ✓ | Fatura tutarı. |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 13 | `PARABIRIMI` | varchar(5) | ✓ |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 14 | `SONOLUSTURMA` | datetime | ✓ | Son fatura oluşturma tarihi. |  |  | · |  |  |  |  |  |  |  |  |
| 15 | `SONRAKIOLUS` | datetime | ✓ | Bir sonraki oluşturma tarihi. |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 16 | `ADEDI` | smallint | ✓ | Toplam kesilecek adet. |  |  | · |  |  |  |  |  |  |  |  |
| 17 | `SECIM` | bit | ✓ |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 18 | `SevkAdres_FID` | int | ✓ | → [ADRES](../tablolar/ADRES.md) _(SQL kodundan)_ |  |  | · |  |  |  |  |  |  |  |  |
| 19 | `SATICIADI` | varchar(30) | ✓ |  |  |  | · |  |  |  |  |  |  |  |  |
| 20 | `Plasiyer_FID` | int | ✓ | → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_ |  |  | · |  |  |  |  |  |  |  |  |
| 21 | `BELGENO` | varchar(20) | ✓ |  |  |  | · |  |  |  |  |  |  |  |  |
| 22 | `ACIKLAMA` | varchar(100) | ✓ |  |  |  | · |  |  |  |  |  |  |  |  |
| 23 | `KesilenAdet` | int | ✓ | Şimdiye kadar kesilen adet. |  |  | · |  |  |  |  |  |  |  |  |
| 24 | `Grubu_FID` | int | ✓ | Periyodik grup → OZELLIST.<br>→ [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ |  |  | · |  |  |  |  |  |  |  |  |
| 25 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ |  |  | · |  |  |  |  |  |  |  |  |
| 26 | `OzelKod2_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ |  |  | · |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `SevkAdres_FID` → [ADRES](../tablolar/ADRES.md) _(SQL kodundan)_
- `Plasiyer_FID` → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_
- `Grubu_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `OzelKod2_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (3):**

- [FATURA](../tablolar/FATURA.md).`PerFatura_FID`
- [FATURA_DEL](../tablolar/FATURA_DEL.md).`PerFatura_FID`
- [PERFATURADT](../tablolar/PERFATURADT.md).`PerFatura_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["PERFATURA"] -->|CariKart_FID| n1["CARIKART"]
    n0["PERFATURA"] -->|SevkAdres_FID| n2["ADRES"]
    n0["PERFATURA"] -->|Plasiyer_FID| n3["PLASIYER"]
    n0["PERFATURA"] -->|Grubu_FID| n4["OZELLIST"]
    n0["PERFATURA"] -->|OzelKod_FID| n4["OZELLIST"]
    n0["PERFATURA"] -->|OzelKod2_FID| n4["OZELLIST"]
    n5["FATURA"] -->|PerFatura_FID| n0["PERFATURA"]
    n6["FATURA_DEL"] -->|PerFatura_FID| n0["PERFATURA"]
    n7["PERFATURADT"] -->|PerFatura_FID| n0["PERFATURA"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_PerFatura_InsteadOf_Delete](../triggerlar/TGR_PerFatura_InsteadOf_Delete.md) | DELETE | ✓ |

## Bu tabloyu kullanan nesneler

**Yazanlar (4):** [SP$BakimCariKartHesapKoduDegisimleriTek](../prosedurler/SP$BakimCariKartHesapKoduDegisimleriTek.md), [SP$BakimCariKartHesapKoduDegisimleriToplu](../prosedurler/SP$BakimCariKartHesapKoduDegisimleriToplu.md), [SP$CariKoduVeyaAdiDegistir](../prosedurler/SP$CariKoduVeyaAdiDegistir.md), [TGR_PerFatura_InsteadOf_Delete](../triggerlar/TGR_PerFatura_InsteadOf_Delete.md)

**Okuyanlar (1):** [View_PERFATURA](../viewler/View_PERFATURA.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__PERFATURA | CLUSTERED | ✓ | ✓ | PerFatura_ID |  |
| primary key | NONCLUSTERED |  | ✓ | PerFatura_ID |  |
| PK__PRFATURA__8A62CFB374794A92 | CLUSTERED | ✓ | ✓ | PerFatura_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "PerFatura_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |

??? abstract "PLANISMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `SAFA` (1) |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | min `951` · max `951` |

??? abstract "HESAPKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `120.23.050` (1) |

??? abstract "HESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `AB*** AY***` (1) |

??? abstract "CALISMASEKLI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `Aktif` (1) |

??? abstract "PERIYODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `Aylık` (1) |

??? abstract "PERIYODSAYISI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `12` (1) |

??? abstract "BASLANGIC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | min `2026-08-08T00:00:00` · max `2026-08-08T00:00:00` |

??? abstract "TUTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `500` (1) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `TL` (1) |

??? abstract "SONRAKIOLUS"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | min `2026-08-01T00:00:00` · max `2026-08-01T00:00:00` |

??? abstract "SECIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `1` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:54 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 1 | 2026-10-13 12:28:44 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:50 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:19 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:37:49 |
| eTic·DBMob | eticaret | 0 | 2026-04-07 09:02:27 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:04:14 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:01 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:03 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/PERFATURA.md`</small>
