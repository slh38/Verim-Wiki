# FASONDT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek: fason satırları; silinince TGR_FasonDT_After_Delete bağlı dekont ve stok fişini siler. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `FasonDT_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `FaturaDT_FID` | int | ✓ | → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `DekontIsl_FID` | int | ✓ | → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Depolar_FID` | int | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `Fason_FID` | int | ✓ | → [FASON](../tablolar/FASON.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `TARIH` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `ISLEMTIPI` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `STOKKODU` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `STOKADI` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `VERILEN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `FIREORANI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `FIREMIKTARI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `NETMIKTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `FASONUCRET` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `CEKILEN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `KALAN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `TUTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 20 | `CARIKODU` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 21 | `CARIDOVIZI` | varchar(5) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 22 | `ISLEMDOVIZI` | varchar(5) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 23 | `CARIKURU` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 24 | `ISLEMKURU` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 25 | `SATIRNO` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 26 | `ACIKLAMA` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 27 | `HAMFIYAT` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 28 | `CARIADI` | varchar(75) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 29 | `PLAKANO` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 30 | `BIRIMI` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 31 | `IADE` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 32 | `HAMTUTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 33 | `ISLEMKODU` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 34 | `StokFisi_FID` | int | ✓ | → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 35 | `StokFisiDT_FID` | int | ✓ | → [STOKFISIDT](../tablolar/STOKFISIDT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Tanımlı foreign key'ler:**

- `Fason_FID` → [FASON](../tablolar/FASON.md).`Fason_ID` (CASCADE)

**Bu tablodan çıkan referanslar (`_FID`):**

- `FaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_
- `DekontIsl_FID` → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `Fason_FID` → [FASON](../tablolar/FASON.md) _(ad kuralından tahmin)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `StokFisi_FID` → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_
- `StokFisiDT_FID` → [STOKFISIDT](../tablolar/STOKFISIDT.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (7):**

- [DEKONTISL](../tablolar/DEKONTISL.md).`FasonDT_FID`
- [DEKONTISL_DEL](../tablolar/DEKONTISL_DEL.md).`FasonDT_FID`
- [FATURADT](../tablolar/FATURADT.md).`FasonDT_FID`
- [FATURADT_DEL](../tablolar/FATURADT_DEL.md).`FasonDT_FID`
- [STOKFISI](../tablolar/STOKFISI.md).`FasonDT_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md).`FasonDT_FID`
- [STOKFISIDT_DEL](../tablolar/STOKFISIDT_DEL.md).`FasonDT_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["FASONDT"] -->|FaturaDT_FID| n1["FATURADT"]
    n0["FASONDT"] -->|DekontIsl_FID| n2["DEKONTISL"]
    n0["FASONDT"] -->|Depolar_FID| n3["DEPOLAR"]
    n0["FASONDT"] -->|Fason_FID| n4["FASON"]
    n0["FASONDT"] -->|StokKart_FID| n5["STOKKART"]
    n0["FASONDT"] -->|CariKart_FID| n6["CARIKART"]
    n0["FASONDT"] -->|StokFisi_FID| n7["STOKFISI"]
    n0["FASONDT"] -->|StokFisiDT_FID| n8["STOKFISIDT"]
    n2["DEKONTISL"] -->|FasonDT_FID| n0["FASONDT"]
    n9["DEKONTISL_DEL"] -->|FasonDT_FID| n0["FASONDT"]
    n1["FATURADT"] -->|FasonDT_FID| n0["FASONDT"]
    n10["FATURADT_DEL"] -->|FasonDT_FID| n0["FASONDT"]
    n7["STOKFISI"] -->|FasonDT_FID| n0["FASONDT"]
    n8["STOKFISIDT"] -->|FasonDT_FID| n0["FASONDT"]
    n11["STOKFISIDT_DEL"] -->|FasonDT_FID| n0["FASONDT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_FasonDT_After_Delete](../triggerlar/TGR_FasonDT_After_Delete.md) | DELETE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [SP$BakimStokKoduUpdateTek](../prosedurler/SP$BakimStokKoduUpdateTek.md)

**Okuyanlar (1):** [__StokSil](../prosedurler/__StokSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__FASONDT | CLUSTERED | ✓ | ✓ | FasonDT_ID |  |
| PK__FASONDTY__8A62CFB35EBF139D | CLUSTERED | ✓ | ✓ | FasonDT_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:36:32 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:40 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:29:08 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:59 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:29 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:38:02 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 14:51:51 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:05:50 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:35 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:17 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FASONDT.md`</small>
