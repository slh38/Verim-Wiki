# FIYATBAGLA

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Fiyat bağlantısı (anlaşma/kontrat) başlığı — cariyle belirli dönem/miktar/tutar için sabit fiyat anlaşması. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `FiyatBagla_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Durumu` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `BaglantiKodu` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `BaglantiAdi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `BaglantiYonu` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `BaglantiTipi` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `Aciklama` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `IlkTarih` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `SonTarih` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `Tutar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `Miktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `FiyatGrubu_FID` | int | ✓ | → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `_Tutar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `_Miktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `_FiyatBagla_FID` | int | ✓ | → [FIYATBAGLA](../tablolar/FIYATBAGLA.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `T_Tutar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `T_Miktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `FiyatGrubu_FID` → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_
- `_FiyatBagla_FID` → [FIYATBAGLA](../tablolar/FIYATBAGLA.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (4):**

- [FATURADT](../tablolar/FATURADT.md).`FiyatBagla_FID`
- [FIYATBAGLADT](../tablolar/FIYATBAGLADT.md).`FiyatBagla_FID`
- [FIYATBAGLANTISI](../tablolar/FIYATBAGLANTISI.md).`FiyatBagla_FID`
- [MemTab](../tablolar/MemTab.md).`FiyatBagla_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["FIYATBAGLA"] -->|CariKart_FID| n1["CARIKART"]
    n0["FIYATBAGLA"] -->|FiyatGrubu_FID| n2["FIYATGRUBU"]
    n0["FIYATBAGLA"] -->|_FiyatBagla_FID| n0["FIYATBAGLA"]
    n3["FATURADT"] -->|FiyatBagla_FID| n0["FIYATBAGLA"]
    n4["FIYATBAGLADT"] -->|FiyatBagla_FID| n0["FIYATBAGLA"]
    n5["FIYATBAGLANTISI"] -->|FiyatBagla_FID| n0["FIYATBAGLA"]
    n6["MemTab"] -->|FiyatBagla_FID| n0["FIYATBAGLA"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (3):** [View_FIYATBAG](../viewler/View_FIYATBAG.md), [View_FiyatBagla](../viewler/View_FiyatBagla.md), [View_FiyatBaglantisi](../viewler/View_FiyatBaglantisi.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__FIYATBAGLA | CLUSTERED | ✓ | ✓ | FiyatBagla_ID |  |
| PK_FIYATBAGLA | CLUSTERED | ✓ | ✓ | FiyatBagla_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:25 |
| Rest·Altın | restoran | 0 | 2020-08-21 14:02:45 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:06 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:00 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:01 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:31 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:42 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:34 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:53 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FIYATBAGLA.md`</small>
