# MUHBAGLANTISI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Muhasebe / e-Defter / Bilanço](../moduller/muhasebe.md) · **Belge durumu:** ✏️ taslak

> Muhasebe bağlantı kuralları: belge kodu/grubu, marka, depo, KDV oranı ve cari hesap koduna göre hangi muhasebe hesabının kullanılacağı (MUHHAREKET.MuhasebeKodu bundan doldurulur). Tüm DB'lerde boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `MuhBaglantisi_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `HesapDurumu` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `BaglantiGrubu` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `MuhasebeKodu` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `Aciklama` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `BelgeKodu` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `BelgeKodu2` | nchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `BelgeOzelKodu_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `BelgeGrubu_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `Markasi_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `KdvOrani` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `Depolar_FID` | int | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `CariHesapKodu` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `CariHesapKodu2` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `CariIslemKodu` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `Uygunluk` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `BelgeOzelKodu_FID` → ❓ _hedef bulunamadı_
- `BelgeGrubu_FID` → ❓ _hedef bulunamadı_
- `Markasi_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["MUHBAGLANTISI"] -->|Markasi_FID| n1["OZELLIST"]
    n0["MUHBAGLANTISI"] -->|Depolar_FID| n2["DEPOLAR"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_MUHBAGLANTISI | CLUSTERED | ✓ | ✓ | MuhBaglantisi_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:01:10 |
| Rest·Altın | restoran | 0 | 2020-08-21 13:36:16 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:05 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:54 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:00:15 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:54:24 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:49 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:24 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:48 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/MUHBAGLANTISI.md`</small>
