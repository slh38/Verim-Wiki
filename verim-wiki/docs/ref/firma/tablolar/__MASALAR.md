# __MASALAR

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Restoran masaları (ve paket servis 'masaları') — departmana (salon/kat/paket) bağlı; masanın dolu olup olmadığı bu tabloda değil, açık adisyon faturasından anlaşılır.

## Açıklama

## Masa doluluğu nasıl anlaşılır

Masa **dolu** = o masaya ait açık adisyon faturası var:

```sql
SELECT M.ID, M.MasaAdi, F.Fatura_ID, F.NETBORC
FROM __MASALAR M
LEFT JOIN FATURA F ON F.PerFatura_FID = M.ID AND F.KAPATMA = '-' AND F.ACIKLAMA4 = 'AdisyonFisi'
```

Kalan tutar için `__MasaGetir` fatura tutarından masaya yapılmış KASAISLEM/BANKAISLEM tahsilatlarını düşer.

Köken: 🟧 yerel geliştirme. Verim çekirdeğinde masa kavramı yok; masa bağı çekirdek `FATURA.PerFatura_FID` kolonu "ödünç alınarak" kurulmuş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `ID` 🔑 identity | int |  | Masa ID'si. FATURA.PerFatura_FID ve __SEPET.Masa_FID buraya bakar. |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  |  | – |  |
| 2 | `Departman_FID` | int | ✓ | Salon / kat / paket bölümü → __DEPARTMANLAR. |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  |  | – |  |
| 3 | `MasaAdi` | varchar(50) | ✓ | Masa adı ('Masa - 25', 'PAKET - 3' — paket servis siparişleri de sanal masa olarak tutulur). |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  |  | – |  |
| 4 | `Kullanimda` | bit | ✓ | Masa kullanımda bayrağı — **hiç set edilmiyor** (tüm DB'lerde 0). __GeraPOSTetikleme okuyor ama değeri anlamsız. Doluluk için açık adisyona bakılmalı. |  | · | · | · | · | · |  |  |  | – |  |
| 5 | `AcilisZamani` | datetime | ✓ | Masanın son açılış zamanı (POS yazıyor). |  | **100.0** | **88.0** | **100.0** | **100.0** | 20.0 |  |  |  | – |  |
| 6 | `MasaKodu` | varchar(100) | ✓ | Masa kodu (QR/menü eşleşmesi için olabilir; neredeyse boş). |  | · | · | · | 25.0 | · |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Departman_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (3):** [__GeraPOSTetikleme](../prosedurler/__GeraPOSTetikleme.md), [__MasaGetir](../prosedurler/__MasaGetir.md), [__ViewMASALAR](../viewler/__ViewMASALAR.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___MASALAR | CLUSTERED | ✓ | ✓ | ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 66 | min `1` · max `141` |
    | Sip·V1 | 100.0% | 25 | min `1` · max `25` |
    | Rest·V2 | 100.0% | 60 | min `55` · max `141` |
    | Mezb·V3 | 100.0% | 4 | min `1` · max `4` |
    | Topt·V8 | 100.0% | 10 | min `1` · max `10` |

??? abstract "Departman_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 4 | min `1` · max `4` |
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | Rest·V2 | 100.0% | 1 | min `5` · max `5` |
    | Mezb·V3 | 100.0% | 1 | min `1` · max `1` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |

??? abstract "MasaAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 66 | `PAKET - 5` (1); `PAKET - 4` (1); `PAKET - 3` (1); `PAKET - 2` (1); `PAKET - 1` (1); `324` (1); `323` (1); `322` (1) |
    | Sip·V1 | 100.0% | 25 | `Masa - 25` (1); `Masa - 24` (1); `Masa - 23` (1); `Masa - 22` (1); `Masa - 21` (1); `Masa - 20` (1); `Masa - 19` (1); `Masa - 18` (1) |
    | Rest·V2 | 100.0% | 60 | `PAKET-3` (1); `PAKET -2` (1); `PAKET -1` (1); `ÜST KAT  58` (1); `ÜST KAT -56` (1); `ÜST KAT - 55` (1); `ÜST KAT - 54` (1); `ÜST KAT -53` (1) |
    | Mezb·V3 | 100.0% | 4 | `testv4` (1); `testv3` (1); `testv2` (1); `test1` (1) |
    | Topt·V8 | 100.0% | 10 | `Masa - 10` (1); `Masa - 9` (1); `Masa - 8` (1); `Masa - 7` (1); `Masa - 6` (1); `Masa - 5` (1); `Masa - 4` (1); `Masa - 3` (1) |

??? abstract "AcilisZamani"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 66 | min `2026-08-17T14:34:57` · max `2026-11-13T16:59:06` |
    | Sip·V1 | 88.0% | 22 | min `2026-06-08T15:56:42` · max `2026-06-27T12:05:26` |
    | Rest·V2 | 100.0% | 60 | min `2026-03-19T19:30:06` · max `2026-06-08T15:32:33` |
    | Mezb·V3 | 100.0% | 4 | min `2026-11-12T16:57:19` · max `2026-11-12T17:02:42` |
    | Topt·V8 | 20.0% | 2 | min `2026-04-20T18:11:36` · max `2026-05-19T16:12:30` |

??? abstract "MasaKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 25.0% | 1 | `test01` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:08:53 |
| Rest·Altın | restoran | 66 | 2023-02-04 17:01:46 |
| Sip·V1 | siparis | 25 | 2025-01-04 15:13:18 |
| Rest·V2 | restoran | 60 | 2022-05-09 09:40:16 |
| Mezb·V3 | mezbaha | 4 | 2026-01-02 11:40:35 |
| Topt·V8 | toptan | 10 | 2026-03-13 14:43:30 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:27 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:41 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:32 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:28 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__MASALAR.md`</small>
