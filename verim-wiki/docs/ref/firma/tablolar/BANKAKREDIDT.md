# BANKAKREDIDT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Banka kredisi taksit satırları. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `BankaKrediDT_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `BankaKredi_FID` | int | ✓ | → [BANKAKREDI](../tablolar/BANKAKREDI.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `No` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Vade` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `Aciklama` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `TaksitTutari` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `AnaPara` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `Faiz` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `BSMV` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `KKDF` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `SECIM` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `DurumKodu` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `BankaIslem_FID` | int | ✓ | → [BANKAISLEM](../tablolar/BANKAISLEM.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `BankaKredi_FID` → [BANKAKREDI](../tablolar/BANKAKREDI.md) _(ad kuralından tahmin)_
- `BankaIslem_FID` → [BANKAISLEM](../tablolar/BANKAISLEM.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (1):**

- [BANKAISLEM](../tablolar/BANKAISLEM.md).`BankaKrediDT_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["BANKAKREDIDT"] -->|BankaKredi_FID| n1["BANKAKREDI"]
    n0["BANKAKREDIDT"] -->|BankaIslem_FID| n2["BANKAISLEM"]
    n2["BANKAISLEM"] -->|BankaKrediDT_FID| n0["BANKAKREDIDT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (2):** [TGR_BANKAISLEM_After_Delete](../triggerlar/TGR_BANKAISLEM_After_Delete.md), [TGR_BANKAISLEM_After_Update](../triggerlar/TGR_BANKAISLEM_After_Update.md)

**Okuyanlar (1):** [View_BANKAKREDIDT](../viewler/View_BANKAKREDIDT.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_BANKAKREDIDT | CLUSTERED | ✓ | ✓ | BankaKrediDT_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-17 15:45:14 |
| Rest·Altın | restoran | 0 | 2020-12-13 13:43:52 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:08 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | 0 | 2026-02-24 23:07:43 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:44 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:56:03 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:53 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:26 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:27 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/BANKAKREDIDT.md`</small>
