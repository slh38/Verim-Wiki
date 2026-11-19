# __FATURASTOKDETAYI

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Restoran fatura satırına (FATURADT) eklenen ürün opsiyonları ve notlar — 'Soğansız', 'Acılı', 'Kaşarlı' gibi seçimler, ek/indirimli fiyatlarıyla; ayrıca serbest satır notu.

## Açıklama

Opsiyon tanımları: şablon `__FATURASTOKDETAYSABLONU` → seçenekler `__FATURASTOKDETAYSABLONDT` → stoğa bağlama `__STOKFATURASABLONU` (stok × seçenek × fiyat). Sepetteki seçimler önce `__SEPETDETAY`'da tutulur, fatura kesilince buraya kopyalanır (`__FaturaWebIslemleri`). Satır açıklaması da 'Ürün - opsiyon1- opsiyon2' olarak güncellenir.

Altıntabak'ta 78.589 kayıt. Köken: 🟧. Çekirdekteki benzer adlı `FATURASTOKDETAY` (sonda I yok) farklı ve boş bir tablodur.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `FaturaStokDetayi_ID` 🔑 identity | int |  |  |  | **100.0** | **100.0** | **100.0** |  | **100.0** |  |  |  | – |  |
| 2 | `FaturaDT_FID` | int |  | Opsiyonun ait olduğu fatura satırı → FATURADT.<br>→ [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_ |  | **100.0** | **100.0** | **100.0** |  | **100.0** |  |  |  | – |  |
| 3 | `FaturaStokDetaySablonDT_FID` | int | ✓ | Seçilen opsiyon → __FATURASTOKDETAYSABLONDT. -1 = süre/oturum ek ücreti (__GeraPOSTetikleme). |  | **99.7** | · | **93.1** |  | · |  |  |  | – |  |
| 4 | `FaturaStokDetaySablonFiyati` | decimal(18,6) |  | Opsiyonun fiyat etkisi (+ ek ücret, − indirim; ör. -20). |  | **62.6** | · | 48.6 |  | · |  |  |  | – |  |
| 5 | `FaturaStokDetaySablonMiktari` | decimal(18,6) | ✓ |  |  | · | · | · |  | · |  |  |  | – |  |
| 6 | `FaturaStokDetayAciklama` | varchar(200) | ✓ | Serbest satır notu.<br>**restoran:** GeraPOS web satışında TVP'deki OZELKOD3 (garson adı) buraya yazılıyor; 'Tek Seferlik İlave oturum ücreti'.<br>**siparis:** 'KAMPANYA', 'KOD-1' gibi notlar. |  | 0.2 | **100.0** | 0.7 |  | **100.0** |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `FaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_
- `FaturaStokDetaySablonDT_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__FATURASTOKDETAYI"] -->|FaturaDT_FID| n1["FATURADT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (4):** [__FaturaDTDelete](../prosedurler/__FaturaDTDelete.md), [__FaturaWebIslemleri](../prosedurler/__FaturaWebIslemleri.md), [__GeraPOSTetikleme](../prosedurler/__GeraPOSTetikleme.md), [__GeraPOSUretimKaydet](../prosedurler/__GeraPOSUretimKaydet.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___FaturaStokDetayi | CLUSTERED | ✓ | ✓ | FaturaStokDetayi_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "FaturaStokDetayi_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 5000 | min `2` · max `164008` |
    | Sip·V1 | 100.0% | 10 | min `1` · max `10` |
    | Rest·V2 | 100.0% | 5000 | min `1` · max `94347` |
    | Topt·V8 | 100.0% | 2 | min `1` · max `2` |

??? abstract "FaturaDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 4533 | min `1030` · max `1254589` |
    | Sip·V1 | 100.0% | 10 | min `50982` · max `51122` |
    | Rest·V2 | 100.0% | 4963 | min `4` · max `692695` |
    | Topt·V8 | 100.0% | 2 | min `10626` · max `10627` |

??? abstract "FaturaStokDetaySablonDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 99.7% | 64 | min `-1` · max `88` |
    | Rest·V2 | 93.1% | 5 | min `1` · max `7` |

??? abstract "FaturaStokDetaySablonFiyati"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 62.6% | 47 | `50` (767); `250` (583); `-80` (517); `-120` (321); `40` (147); `600` (125); `-100` (122); `-190` (89) |
    | Rest·V2 | 48.6% | 3 | `-15` (1651); `-5` (494); `-50` (108) |

??? abstract "FaturaStokDetaySablonMiktari"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 0.0% | 0 | min `12` · max `12` |

??? abstract "FaturaStokDetayAciklama"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 0.2% | 7 | `Kadir` (60); `Ramazan Yalçın` (10); `Ersin Çelik` (2); `Kasa` (1); `FINDIK` (1); `Kenan Şef` (1); `A` (1) |
    | Sip·V1 | 100.0% | 2 | `KAMPANYA` (8); `KOD-1` (2) |
    | Rest·V2 | 0.7% | 27 | `T` (4); `R` (3); `ET TAVUK` (2); `SADECE DOMETEALI VEIKIYE BOL` (1); `ACI ATMA BAHARAT ATMA` (1); `ACISIZ` (1); `KOFTE TAVYJK KARISIK` (1); `CIKI` (1) |
    | Topt·V8 | 100.0% | 2 | `asdadsasd` (1); `sssssfff` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:08:47 |
| Rest·Altın | restoran | 78.589 | 2023-02-04 17:01:45 |
| Sip·V1 | siparis | 10 | 2025-01-04 15:13:17 |
| Rest·V2 | restoran | 8.748 | 2022-05-09 09:40:15 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:35 |
| Topt·V8 | toptan | 2 | 2026-03-13 14:43:29 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:24 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:40 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:30 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:27 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__FATURASTOKDETAYI.md`</small>
