# AKTARIMSECENEK

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> Mobil/retail aktarım ayarları: aralık, kayıt sayısı, geriye dönük kontrol, hangi belgelerin (alış/satış faturası, kasa, banka, stok fişi) gönderileceği, fiyat grubu. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `AktarimSecenek` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `AktarimAraligi` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `AktarilacakKayitSayisi` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `GeriDonukKontrol` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `Mobil` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `RetailGuncelleme` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `KategoriGonder` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `AlisFaturasiGonder` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `SatisFaturasiGonder` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `FiyatGrubu_FID` | int | ✓ | → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `AltStokAktarilsin` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `FaturaHareketleriGönder` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `KasaHareketleriGönder` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `BankaHareketleriGönder` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `StokFisiGönder` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `AktarilacakFiyatIdler` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `FiyatGrubu_FID` → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["AKTARIMSECENEK"] -->|FiyatGrubu_FID| n1["FIYATGRUBU"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__AKTARIMSECENEK | CLUSTERED | ✓ | ✓ | AktarimSecenek |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-04-06 23:28:47 |
| Rest·Altın | restoran | 0 | 2026-06-05 10:30:31 |
| Sip·V1 | siparis | 0 | 2026-02-25 15:14:54 |
| Rest·V2 | restoran | 0 | 2026-04-04 15:51:48 |
| Mezb·V3 | mezbaha | 0 | 2026-03-18 11:23:19 |
| Topt·V8 | toptan | 0 | 2026-03-12 14:45:16 |
| eTic·Adım | eticaret | 0 | 2026-03-23 15:24:15 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:55:16 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:04:03 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:29:53 |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:32:34 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/AKTARIMSECENEK.md`</small>
