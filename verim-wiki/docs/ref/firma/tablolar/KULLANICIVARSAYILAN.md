# KULLANICIVARSAYILAN

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> VerimSQL.KULLANICIVARSAYILAN'ın firma kopyası (kasa, depo, yazıcı, plasiyer, şube, perakende cari). Yalnız Altın'da 2 satır; prosedürler VerimSQL'dekini okuyor.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Kullanici_FID` | int |  |  |  | **100.0** |  |  |  |  |  |  |  |  |  |
| 2 | `Kasa_FID` | int | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 3 | `Depolar_FID` | int | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ |  | · |  |  |  |  |  |  |  |  |  |
| 4 | `KullaniciYazicisi` | varchar(50) | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 5 | `Plasiyer_FID` | int | ✓ | → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_ |  | · |  |  |  |  |  |  |  |  |  |
| 6 | `Firma_FID` | int | ✓ |  |  | **100.0** |  |  |  |  |  |  |  |  |  |
| 7 | `Sube_FID` | int | ✓ | → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_ |  | · |  |  |  |  |  |  |  |  |  |
| 8 | `PerakendeCariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_ |  | · |  |  |  |  |  |  |  |  |  |
| 9 | `FaturaYazdirma` | bit | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Kullanici_FID` → ❓ _hedef bulunamadı_
- `Kasa_FID` → ❓ _hedef bulunamadı_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `Plasiyer_FID` → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_
- `Firma_FID` → ❓ _hedef bulunamadı_
- `Sube_FID` → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_
- `PerakendeCariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["KULLANICIVARSAYILAN"] -->|Depolar_FID| n1["DEPOLAR"]
    n0["KULLANICIVARSAYILAN"] -->|Plasiyer_FID| n2["PLASIYER"]
    n0["KULLANICIVARSAYILAN"] -->|Sube_FID| n3["SUBE"]
    n0["KULLANICIVARSAYILAN"] -->|PerakendeCariKart_FID| n4["CARIKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (3):** [__BAKIMONARIMFATURALANDIR](../prosedurler/__BAKIMONARIMFATURALANDIR.md), [__FaturaWebIslemleri](../prosedurler/__FaturaWebIslemleri.md), [__SiparisWebIslemleri](../prosedurler/__SiparisWebIslemleri.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__KULLANICIVARSAYILAN | CLUSTERED | ✓ | ✓ | Kullanici_FID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Kullanici_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | min `1` · max `2` |

??? abstract "Firma_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:29 |
| Rest·Altın | restoran | 2 | 2020-08-21 13:36:16 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:05 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:04 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:04 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:39 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:45 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:37 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:57 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/KULLANICIVARSAYILAN.md`</small>
