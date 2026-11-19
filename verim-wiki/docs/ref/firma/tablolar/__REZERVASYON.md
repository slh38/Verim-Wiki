# __REZERVASYON

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Masa rezervasyonları. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Rezervasyon_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  | – |  |
| 2 | `Masa_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 3 | `RezervasyonTarihi` | date | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 4 | `RezervasyonSaati` | time | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 5 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  | – |  |
| 6 | `RezervasyonNotu` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 7 | `RezervasyonIptalNedeni` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 8 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  | – |  |
| 9 | `CariAdi` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 10 | `CariTelNo` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 11 | `KisiSayisi` | int | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 12 | `RezervAktifligi` | bit | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Masa_FID` → ❓ _hedef bulunamadı_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__REZERVASYON"] -->|CariKart_FID| n1["CARIKART"]
    n0["__REZERVASYON"] -->|Fatura_FID| n2["FATURA"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [__CariSil](../prosedurler/__CariSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___REZERVASYON | CLUSTERED | ✓ | ✓ | Rezervasyon_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:08:55 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:46 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:19 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:16 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:35 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:30 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:27 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:42 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:32 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:29 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__REZERVASYON.md`</small>
