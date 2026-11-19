# YENIFIYAT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Toplu fiyat güncelleme ekranının çalışma tablosu (önceki/yeni alış, son satış, ortalama maliyet, yeni fiyat). Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `YeniFiyat_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `StokKodu` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `StokAdi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `OncekiAlisFiyati` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `YeniAlisFiyati` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `SonSatisFiyati` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `OrtalamaMaliyet` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `Secili` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `ParaBirimi` | varchar(5) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `BIRIMFIYAT` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `YeniFiyat` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `Birimi` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `FiyatGrubu_FID` | int | ✓ | → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `FiyatStokGrubu_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `FiyatCariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `FiyatFiyat_FID` | int | ✓ | → [FIYAT](../tablolar/FIYAT.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `REFCARP` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `KdvOrani` | decimal(10,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 20 | `BirimTanim_FID` | int | ✓ | → [BIRIMTANIM](../tablolar/BIRIMTANIM.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 21 | `BirimTanimDT_FID` | int | ✓ | → [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 22 | `BirimCarpani` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 23 | `Fiyat1` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 24 | `Fiyat2` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 25 | `Fiyat3` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 26 | `Fiyat4` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 27 | `Fiyat5` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 28 | `KdvDurumKodu` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 29 | `DegismeZamani` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 30 | `KarOrani` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 31 | `IndirimYuzde` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `FiyatGrubu_FID` → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_
- `FiyatStokGrubu_FID` → ❓ _hedef bulunamadı_
- `FiyatCariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_
- `FiyatFiyat_FID` → [FIYAT](../tablolar/FIYAT.md) _(ad kuralından tahmin)_
- `BirimTanim_FID` → [BIRIMTANIM](../tablolar/BIRIMTANIM.md) _(SQL kodundan)_
- `BirimTanimDT_FID` → [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["YENIFIYAT"] -->|StokKart_FID| n1["STOKKART"]
    n0["YENIFIYAT"] -->|FiyatGrubu_FID| n2["FIYATGRUBU"]
    n0["YENIFIYAT"] -->|FiyatCariKart_FID| n3["CARIKART"]
    n0["YENIFIYAT"] -->|FiyatFiyat_FID| n4["FIYAT"]
    n0["YENIFIYAT"] -->|BirimTanim_FID| n5["BIRIMTANIM"]
    n0["YENIFIYAT"] -->|BirimTanimDT_FID| n6["BIRIMTANIMDT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__YENIFIYAT | CLUSTERED | ✓ | ✓ | YeniFiyat_ID |  |
| PK__YENIFIYA__8A62CFB354CB950F | CLUSTERED | ✓ | ✓ | YeniFiyat_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:45 |
| Rest·Altın | restoran | 0 | 2023-06-09 10:10:16 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:07 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:54 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:19 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:17 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:53:06 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:56 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:48 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:08 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/YENIFIYAT.md`</small>
