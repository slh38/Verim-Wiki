# SERIHRKT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Seri numarası hareketi (fatura/stok fişi satırına bağlı). Insert trigger'ı geçici ID'leri çözer, eski hareketleri MUDAHALE='H' ile kilitler ve SERILER.DURUM/depo/lokasyonu günceller. Tüm veritabanlarında boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `SeriHareket_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `FaturaDT_FID` | int | ✓ | → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `Irsaliye_FID` | int | ✓ | → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `Depolar_FID` | int | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `Seriler_FID` | int | ✓ | → [SERILER](../tablolar/SERILER.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `KARSIHRKT` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `StokFisi_FID` | int | ✓ | → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `StokFisiDT_FID` | int | ✓ | → [STOKFISIDT](../tablolar/STOKFISIDT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `TARIH` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `ISLEMTIPI` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `SERINO` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `ACIKLAMA` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `SONKULTARIHI` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `DURUMU` | varchar(5) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `TIP` | smallint | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `MEVCUT` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 20 | `LOKASYON` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 21 | `MUDAHALE` | varchar(1) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 22 | `GARANTITARIHI` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 23 | `HAREKETNO` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 23 | `UretimTarihi` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 24 | `ISLEMKODU` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 25 | `OzelKod` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 26 | `Uts_Gitti` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 27 | `MPA` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 29 | `LotBilgisi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `FaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `Irsaliye_FID` → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `Seriler_FID` → [SERILER](../tablolar/SERILER.md) _(ad kuralından tahmin)_
- `StokFisi_FID` → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_
- `StokFisiDT_FID` → [STOKFISIDT](../tablolar/STOKFISIDT.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["SERIHRKT"] -->|FaturaDT_FID| n1["FATURADT"]
    n0["SERIHRKT"] -->|StokKart_FID| n2["STOKKART"]
    n0["SERIHRKT"] -->|CariKart_FID| n3["CARIKART"]
    n0["SERIHRKT"] -->|Fatura_FID| n4["FATURA"]
    n0["SERIHRKT"] -->|Irsaliye_FID| n5["IRSALIYE"]
    n0["SERIHRKT"] -->|Depolar_FID| n6["DEPOLAR"]
    n0["SERIHRKT"] -->|Seriler_FID| n7["SERILER"]
    n0["SERIHRKT"] -->|StokFisi_FID| n8["STOKFISI"]
    n0["SERIHRKT"] -->|StokFisiDT_FID| n9["STOKFISIDT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_SERIHRKT_After_Delete](../triggerlar/TGR_SERIHRKT_After_Delete.md) | DELETE |  |
| [TGR_SERIHRKT_After_Insert](../triggerlar/TGR_SERIHRKT_After_Insert.md) | INSERT |  |
| [TGR_SERIHRKT_InsteadOf_Delete](../triggerlar/TGR_SERIHRKT_InsteadOf_Delete.md) | DELETE | ✓ |

## Bu tabloyu kullanan nesneler

**Yazanlar (7):** [TGR_FaturaDT_InsteadOf_Delete](../triggerlar/TGR_FaturaDT_InsteadOf_Delete.md), [TGR_Fatura_After_Update](../triggerlar/TGR_Fatura_After_Update.md), [TGR_SERIHRKT_After_Delete](../triggerlar/TGR_SERIHRKT_After_Delete.md), [TGR_SERIHRKT_After_Insert](../triggerlar/TGR_SERIHRKT_After_Insert.md), [TGR_SERIHRKT_InsteadOf_Delete](../triggerlar/TGR_SERIHRKT_InsteadOf_Delete.md), [TGR_STOKFISIDT_InsteadOf_Delete](../triggerlar/TGR_STOKFISIDT_InsteadOf_Delete.md), [__TABLOSEVKIYATBARKOD_INSERT](../triggerlar/__TABLOSEVKIYATBARKOD_INSERT.md)

**Okuyanlar (2):** [TGR_SERILER_Instead_Of_Delete](../triggerlar/TGR_SERILER_Instead_Of_Delete.md), [__StokSil](../prosedurler/__StokSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_SERIHRKT | CLUSTERED | ✓ | ✓ | SeriHareket_ID |  |
| primary key | NONCLUSTERED |  | ✓ | SeriHareket_ID |  |
| PK__SERIHRKT__8A62CFB30880433F | CLUSTERED | ✓ | ✓ | SeriHareket_ID |  |
| PK__SERIHRKT | CLUSTERED | ✓ | ✓ | SeriHareket_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:53 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:28:45 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:50 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:18 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:37:52 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:56:03 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:32 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:34 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:03 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SERIHRKT.md`</small>
