# FASON

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek: fason (dışarıya yaptırılan iş) başlığı. Boş; yerine 🟧 __FASON.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Fason_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `ISLEMTIPI` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `FISNO` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `FISTARIHI` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `CARIKODU` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `OZELKOD` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `ACIKLAMA` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `GIREN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `CIKAN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `CARIDOVIZI` | varchar(5) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `FIRE` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `NET` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `KALAN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `ORTHAMMALIYET` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `CARIADI` | varchar(75) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `STOKKODU` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `STOKADI` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 20 | `MIKTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 21 | `BIRIMI` | varchar(5) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 22 | `BIRIMFIYAT` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 23 | `TOPLAMFIYAT` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 24 | `TP_HAMMALIYET` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 25 | `BIRIMMALIYET` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 26 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 27 | `HIZMETBELGESI` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 28 | `HIZMETKODU` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 29 | `ISLEMKODU` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 30 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 31 | `ACIKLAMA2` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 32 | `ACIKLAMA3` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (7):**

- [FASONDT](../tablolar/FASONDT.md).`Fason_FID`
- [IRSALIYE](../tablolar/IRSALIYE.md).`Fason_FID`
- [IRSALIYE_DEL](../tablolar/IRSALIYE_DEL.md).`Fason_FID`
- [STOKFISI](../tablolar/STOKFISI.md).`Fason_FID`
- [STOKFISI_DEL](../tablolar/STOKFISI_DEL.md).`Fason_FID`
- [__FASONDTCEKILEN](../tablolar/__FASONDTCEKILEN.md).`Fason_FID`
- [__FASONDTVERILEN](../tablolar/__FASONDTVERILEN.md).`Fason_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["FASON"] -->|CariKart_FID| n1["CARIKART"]
    n0["FASON"] -->|StokKart_FID| n2["STOKKART"]
    n0["FASON"] -->|Fatura_FID| n3["FATURA"]
    n0["FASON"] -->|OzelKod_FID| n4["OZELLIST"]
    n5["__FASONDTCEKILEN"] -->|Fason_FID| n0["FASON"]
    n6["__FASONDTVERILEN"] -->|Fason_FID| n0["FASON"]
    n7["FASONDT"] -->|Fason_FID| n0["FASON"]
    n8["IRSALIYE"] -->|Fason_FID| n0["FASON"]
    n9["IRSALIYE_DEL"] -->|Fason_FID| n0["FASON"]
    n10["STOKFISI"] -->|Fason_FID| n0["FASON"]
    n11["STOKFISI_DEL"] -->|Fason_FID| n0["FASON"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (2):** [__CariSil](../prosedurler/__CariSil.md), [__StokSil](../prosedurler/__StokSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__FASON | CLUSTERED | ✓ | ✓ | Fason_ID |  |
| PK_FASON | CLUSTERED | ✓ | ✓ | Fason_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:36:32 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:40 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:29:08 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:59 |
| Mezb·V3 | mezbaha | 0 | 2026-10-13 12:31:03 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:29 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:38:02 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 14:51:51 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:05:50 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:35 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:17 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FASON.md`</small>
