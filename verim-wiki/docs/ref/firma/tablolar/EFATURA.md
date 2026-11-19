# EFATURA

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [e-Fatura / e-Arşiv / e-İrsaliye](../moduller/efatura.md) · **Belge durumu:** ✏️ taslak

> Gelen (alış) e-faturaların başlık aktarım tablosu — entegratörden çekilen faturanın Verim faturasına dönüştürülmeden önceki hali. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `EFatura_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `FaturaTuru` | nvarchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `ID` | nvarchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `UUID` | nvarchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `Tarih` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `Saat` | time | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `Adres` | nvarchar(150) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `Il` | nvarchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `Ilce` | nvarchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `Ulke` | nvarchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `PostaKodu` | nvarchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `Web` | nvarchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `VergiDairesi` | nchar(50) / nvarchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `VergiNo` | nvarchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `HesapAdi` | nvarchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `TelefonNo` | nvarchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `FaxNo` | nvarchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `Toplam` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `AraToplam` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 20 | `Indirim` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 21 | `Kdv` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 22 | `NetBorc` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 23 | `NetAlacak` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 24 | `ParaBirimi` | nvarchar(5) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 25 | `IlgiliA` | nvarchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 26 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 27 | `Mail` | nvarchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 28 | `CariEkle` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 29 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (2):**

- [EFATURADT](../tablolar/EFATURADT.md).`EFatura_FID`
- [EFATURAEKVERGI](../tablolar/EFATURAEKVERGI.md).`EFatura_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["EFATURA"] -->|CariKart_FID| n1["CARIKART"]
    n0["EFATURA"] -->|Fatura_FID| n2["FATURA"]
    n3["EFATURADT"] -->|EFatura_FID| n0["EFATURA"]
    n4["EFATURAEKVERGI"] -->|EFatura_FID| n0["EFATURA"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__EFATURA | CLUSTERED | ✓ | ✓ | EFatura_ID |  |
| PK_EFATURA | CLUSTERED | ✓ | ✓ | EFatura_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-17 15:47:07 |
| Rest·Altın | restoran | 0 | 2025-02-24 13:09:27 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:06 |
| Rest·V2 | restoran | 0 | 2026-04-04 15:52:06 |
| Mezb·V3 | mezbaha | 0 | 2026-02-24 23:08:42 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-09 17:54:38 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:57:42 |
| Ürt·Elitra | uretim | 0 | 2026-02-19 09:13:18 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:38 |
| Ürt·Brango | uretim | 0 | 2026-01-13 10:29:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/EFATURA.md`</small>
