# __SEPETDETAY_DEL

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Kapanmış sepet satırlarının opsiyon arşivi — fatura satırı açıklaması ve __FATURASTOKDETAYI buradan üretilir.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `SepetDetay_ID` | int | ✓ |  |  | **100.0** |  | **100.0** |  |  |  |  |  | – |  |
| 2 | `Sepet_FID` | int | ✓ |  |  | **100.0** |  | **100.0** |  |  |  |  |  | – |  |
| 3 | `StokDetay_FID` | int | ✓ |  |  | **100.0** |  | **100.0** |  |  |  |  |  | – |  |
| 4 | `StokDetayFiyat` | decimal(18,6) | ✓ |  |  | 38.6 |  | **54.2** |  |  |  |  |  | – |  |
| 5 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  | 8.8 |  | **100.0** |  |  |  |  |  | – |  |
| 6 | `StokKodu` | varchar(30) | ✓ |  |  | · |  | · |  |  |  |  |  | – |  |
| 7 | `StokAdi` | varchar(100) | ✓ |  |  | 8.8 |  | **100.0** |  |  |  |  |  | – |  |
| 8 | `Miktar` | decimal(18,6) | ✓ |  |  | 8.8 |  | **100.0** |  |  |  |  |  | – |  |
| 9 | `ToplamMiktar` | decimal(18,6) | ✓ |  |  | · |  | · |  |  |  |  |  | – |  |
| 10 | `Birimi` | varchar(20) | ✓ |  |  | 8.8 |  | **100.0** |  |  |  |  |  | – |  |
| 11 | `Fiyat` | decimal(18,6) | ✓ |  |  | · |  | · |  |  |  |  |  | – |  |
| 12 | `ToplamFiyat` | decimal(18,6) | ✓ |  |  | · |  | **54.2** |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Sepet_FID` → ❓ _hedef bulunamadı_
- `StokDetay_FID` → ❓ _hedef bulunamadı_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__SEPETDETAY_DEL"] -->|StokKart_FID| n1["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [__SEPETDETAY_DELETE](../triggerlar/__SEPETDETAY_DELETE.md)

**Okuyanlar (1):** [__FaturaWebIslemleri](../prosedurler/__FaturaWebIslemleri.md)

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "SepetDetay_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 57 | min `1` · max `61` |
    | Rest·V2 | 100.0% | 818 | min `1` · max `5797` |

??? abstract "Sepet_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 32 | min `11` · max `207` |
    | Rest·V2 | 100.0% | 804 | min `97` · max `70084` |

??? abstract "StokDetay_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 42 | min `1` · max `1643` |
    | Rest·V2 | 100.0% | 5 | min `1` · max `7` |

??? abstract "StokDetayFiyat"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 38.6% | 12 | `-20` (4); `-25` (3); `25` (3); `212` (2); `10` (2); `15` (2); `424` (1); `636` (1) |
    | Rest·V2 | 54.2% | 1 | `-5` (443) |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 8.8% | 5 | min `2` · max `186` |
    | Rest·V2 | 100.0% | 10 | min `4` · max `1183` |

??? abstract "StokAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 8.8% | 5 | `Pöç` (1); `İşkembe` (1); `Çoban Salata` (1); `Yayla Çorbası` (1); `İskender Kebap` (1) |
    | Rest·V2 | 100.0% | 10 | `MERCİMEK ÇORBASI` (443); `ADANA DÜRÜM` (118); `TAVUK ŞİŞ DÜRÜM` (87); `ET ŞİŞ DÜRÜM` (42); `CİĞER ŞİŞ DÜRÜM` (37); `KÖFTE DÜRÜM` (27); `ET TANTUNİ LAVAŞ` (19); `TAVUK TANTUNI LAVAŞ` (16) |

??? abstract "Miktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 8.8% | 1 | `1` (5) |
    | Rest·V2 | 100.0% | 1 | `1` (818) |

??? abstract "Birimi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 8.8% | 1 | `Adet` (5) |
    | Rest·V2 | 100.0% | 1 | `Adet` (818) |

??? abstract "ToplamFiyat"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·V2 | 54.2% | 1 | `-5` (443) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:09:00 |
| Rest·Altın | restoran | 57 | 2023-02-04 17:01:48 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:20 |
| Rest·V2 | restoran | 818 | 2023-05-01 14:42:30 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:36 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:31 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:29 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:43 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:33 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SEPETDETAY_DEL.md`</small>
