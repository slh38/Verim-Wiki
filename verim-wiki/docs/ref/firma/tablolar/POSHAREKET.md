# POSHAREKET

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> POS hareketi (çekirdek). Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `PosHareket_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `BankaKart_FID` | int | ✓ | → [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `TARIH` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `TUTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `ISKONTO` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `GUN` | smallint | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `HIZMETKOMS` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `PUAN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `YATMATARIHI` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `KESINTITOPLAMI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `NETBORC` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `NETALACAK` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `PARABIRIMI` | varchar(5) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `ACIKLAMA` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `HESAPNO` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `BANKAHESAPADI` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `ISLEMTIPI` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `OZELKOD` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 20 | `BELGENO` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 21 | `SERINO` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 22 | `ISLEMNO` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 23 | `CARIDOVIZI` | varchar(5) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 24 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 25 | `CARIKODU` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 26 | `CARIADI` | varchar(75) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 27 | `CARIKURU` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 28 | `ISLEMKURU` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 29 | `BORC` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 30 | `ALACAK` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 31 | `TLBORC` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 32 | `TLALACAK` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 33 | `DOVIZBORC` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 34 | `DOVIZALACAK` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 35 | `HESABAGECME` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 36 | `BANKAFISNO` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 37 | `TAKSITSAYISI` | smallint | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 38 | `KARTSAHIBI` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 39 | `BANKAADI` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 40 | `BASKABANKA` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `BankaKart_FID` → [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["POSHAREKET"] -->|BankaKart_FID| n1["BANKAKART"]
    n0["POSHAREKET"] -->|Fatura_FID| n2["FATURA"]
    n0["POSHAREKET"] -->|CariKart_FID| n3["CARIKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [__CariSil](../prosedurler/__CariSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__POSHAREKET | CLUSTERED | ✓ | ✓ | PosHareket_ID |  |
| primary key | NONCLUSTERED |  | ✓ | PosHareket_ID |  |
| PK__POSHRKT__8A62CFB3690797E6 | CLUSTERED | ✓ | ✓ | PosHareket_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:55 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:28:44 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:50 |
| Mezb·V3 | mezbaha | 0 | 2026-10-13 12:31:02 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:19 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:37:49 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:46 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:48 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:40 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:03 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/POSHAREKET.md`</small>
