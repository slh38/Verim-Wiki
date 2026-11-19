# BANKAKREDI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Banka kredisi tanımı (anapara, taksit, faiz). Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `BankaKredi_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `BankaKart_FID` | int | ✓ | → [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `OdemeBankaKart_FID` | int | ✓ | → [BANKAKART](../tablolar/BANKAKART.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `AnaPara` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `FaizOrani` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `TaksitSayisi` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `TaksitTutari` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `FaizTutari` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `ToplamTutar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `IlkTaksitTarihi` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `BankaIslem_FID` | int | ✓ | → [BANKAISLEM](../tablolar/BANKAISLEM.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `BankaIslem_FID2` | int | ✓ | → [BANKAISLEM](../tablolar/BANKAISLEM.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `DonemToplami` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `GelecekDonemToplami` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `DonemFaizi` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `GelecekDonemFaizi` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `BSMV` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `KKDF` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `ISLEMKURU` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 20 | `PARABIRIMI` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 21 | `DonemToplamiTL` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 22 | `GelecekDonemToplamiTL` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 23 | `DonemFaiziTL` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 24 | `GelecekDonemFaiziTL` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 25 | `AnaParaTL` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `BankaKart_FID` → [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_
- `OdemeBankaKart_FID` → [BANKAKART](../tablolar/BANKAKART.md) _(ad kuralından tahmin)_
- `BankaIslem_FID` → [BANKAISLEM](../tablolar/BANKAISLEM.md) _(ad kuralından tahmin)_
- `BankaIslem_FID2` → [BANKAISLEM](../tablolar/BANKAISLEM.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (2):**

- [BANKAISLEM](../tablolar/BANKAISLEM.md).`BankaKredi_FID`
- [BANKAKREDIDT](../tablolar/BANKAKREDIDT.md).`BankaKredi_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["BANKAKREDI"] -->|BankaKart_FID| n1["BANKAKART"]
    n0["BANKAKREDI"] -->|OdemeBankaKart_FID| n1["BANKAKART"]
    n0["BANKAKREDI"] -->|BankaIslem_FID| n2["BANKAISLEM"]
    n0["BANKAKREDI"] -->|BankaIslem_FID2| n2["BANKAISLEM"]
    n2["BANKAISLEM"] -->|BankaKredi_FID| n0["BANKAKREDI"]
    n3["BANKAKREDIDT"] -->|BankaKredi_FID| n0["BANKAKREDI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [View_BANKAKREDIDT](../viewler/View_BANKAKREDIDT.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_BANKAKREDI | CLUSTERED | ✓ | ✓ | BankaKredi_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:01:13 |
| Rest·Altın | restoran | 0 | 2021-02-26 11:46:36 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:08 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:57 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:44 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:54:30 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:52 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:26 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:27 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/BANKAKREDI.md`</small>
