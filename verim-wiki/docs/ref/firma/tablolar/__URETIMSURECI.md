# __URETIMSURECI

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Üretim süreci (aşama dizisi şablonu): kod, ad ('ÇELİK KAPI', 'KIRLENT ÜRETİM'). Reçetenin UretimSureci_FID'i.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `UretimSureci_ID` 🔑 identity | int |  |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 2 | `UretimSureciKodu` | varchar(30) | ✓ |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 3 | `UretimSureciAdi` | varchar(50) | ✓ |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |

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
| PK_URETIMSURECI__ID__ | CLUSTERED | ✓ | ✓ | UretimSureci_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "UretimSureci_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 3 | min `1` · max `3` |
    | Mezb·V3 | 100.0% | 4 | min `1` · max `4` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 7 | min `1` · max `7` |
    | Ürt·Elitra | 100.0% | 11 | min `6` · max `16` |
    | Ürt·Brango | 100.0% | 4 | min `3` · max `6` |

??? abstract "UretimSureciKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 3 | `00003` (1); `00002` (1); `00001` (1) |
    | Mezb·V3 | 100.0% | 4 | `00004` (1); `00003` (1); `00002` (1); `00001` (1) |
    | Topt·V8 | 100.0% | 1 | `00001` (1) |
    | eTic·Adım | 100.0% | 7 | `00007` (1); `00006` (1); `00005` (1); `00004` (1); `00003` (1); `00002` (1); `00001` (1) |
    | Ürt·Elitra | 100.0% | 11 | `00016` (1); `00015` (1); `00014` (1); `00013` (1); `00012` (1); `00011` (1); `00010` (1); `00009` (1) |
    | Ürt·Brango | 100.0% | 4 | `00006` (1); `00005` (1); `00004` (1); `00003` (1) |

??? abstract "UretimSureciAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 3 | `BAŞLIK` (1); `BAZA` (1); `YATAK` (1) |
    | Mezb·V3 | 100.0% | 4 | `test` (1); `PARÇALAMA` (1); `KUZU` (1); `BÜYÜKBAŞ` (1) |
    | Topt·V8 | 100.0% | 1 | `BOBİN` (1) |
    | eTic·Adım | 100.0% | 7 | `LAZER KESİM` (1); `HIRDAVAT PAKETLEME` (1); `PAKETLEME` (1); `TERZİHANE` (1); `METAL` (1); `RATTAN` (1); `BOYA` (1) |
    | Ürt·Elitra | 100.0% | 11 | `KIRKENT ÜRETİM SÜRECİ` (1); `KIRLENT-DÜĞME HAZIRLAMA` (1); `KIRLENT VE DÜĞME` (1); `DÖŞEME` (1); `DİKİLİ KUMAŞ` (1); `KESİLİ KUMAŞ` (1); `2. SEVİYE ÜRETİM` (1); `MALZEME KUTUSU` (1) |
    | Ürt·Brango | 100.0% | 4 | `KAPLAMALI KASA` (1); `ÇELİK KAPI` (1); `KANAT` (1); `KASA` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:09:17 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:50 |
| Sip·V1 | siparis | 3 | 2025-01-04 15:13:23 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:18 |
| Mezb·V3 | mezbaha | 4 | 2026-01-02 11:40:37 |
| Topt·V8 | toptan | 1 | 2026-03-13 14:43:34 |
| eTic·Adım | eticaret | 7 | 2026-01-06 00:01:35 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:47 |
| Ürt·Elitra | uretim | 11 | 2026-01-05 08:10:36 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 4 | 2026-01-05 10:46:34 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__URETIMSURECI.md`</small>
