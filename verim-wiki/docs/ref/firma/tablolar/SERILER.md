# SERILER

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Seri numarası kartı — stok, depo, lokasyon, son durum (DURUM), giriş belgesi. SERIHRKT trigger'ı son hareketi yansıtır. 🟧 __TABLOSEVKIYATBARKOD_INSERT sevkiyat koli barkodunu seri no olarak yazar. Tüm veritabanlarında boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Seriler_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `GirisFaturaDT_FID` | int | ✓ | → [FATURADT](../tablolar/FATURADT.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `GirisStokFisiDT_FID` | int | ✓ | → [STOKFISIDT](../tablolar/STOKFISIDT.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `SonSeriHareket_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `Depolar_FID` | int | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `SERINO` | varchar(50) |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `ACIKLAMA` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `LOKASYON` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `DURUM` | varchar(2) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `SONKULLANMA` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `GARANTITARIHI` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `OzelKod` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `UretimTarihi` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `SECIM` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `LotBilgisi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `GirisFaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(ad kuralından tahmin)_
- `GirisStokFisiDT_FID` → [STOKFISIDT](../tablolar/STOKFISIDT.md) _(ad kuralından tahmin)_
- `SonSeriHareket_FID` → ❓ _hedef bulunamadı_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (5):**

- [FATURADT](../tablolar/FATURADT.md).`Seriler_FID`
- [FATURADT_DEL](../tablolar/FATURADT_DEL.md).`Seriler_FID`
- [SERIHRKT](../tablolar/SERIHRKT.md).`Seriler_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md).`Seriler_FID`
- [STOKFISIDT_DEL](../tablolar/STOKFISIDT_DEL.md).`Seriler_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["SERILER"] -->|GirisFaturaDT_FID| n1["FATURADT"]
    n0["SERILER"] -->|GirisStokFisiDT_FID| n2["STOKFISIDT"]
    n0["SERILER"] -->|StokKart_FID| n3["STOKKART"]
    n0["SERILER"] -->|Depolar_FID| n4["DEPOLAR"]
    n1["FATURADT"] -->|Seriler_FID| n0["SERILER"]
    n5["FATURADT_DEL"] -->|Seriler_FID| n0["SERILER"]
    n6["SERIHRKT"] -->|Seriler_FID| n0["SERILER"]
    n2["STOKFISIDT"] -->|Seriler_FID| n0["SERILER"]
    n7["STOKFISIDT_DEL"] -->|Seriler_FID| n0["SERILER"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_SERILER_Instead_Of_Delete](../triggerlar/TGR_SERILER_Instead_Of_Delete.md) | DELETE | ✓ |

## Bu tabloyu kullanan nesneler

**Yazanlar (4):** [TGR_SERIHRKT_After_Delete](../triggerlar/TGR_SERIHRKT_After_Delete.md), [TGR_SERIHRKT_After_Insert](../triggerlar/TGR_SERIHRKT_After_Insert.md), [TGR_SERILER_Instead_Of_Delete](../triggerlar/TGR_SERILER_Instead_Of_Delete.md), [__TABLOSEVKIYATBARKOD_INSERT](../triggerlar/__TABLOSEVKIYATBARKOD_INSERT.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_SERILER | CLUSTERED | ✓ | ✓ | Seriler_ID |  |
| primary key | NONCLUSTERED |  | ✓ | Seriler_ID |  |
| PK__SERILER__8A62CFB30C50D423 | CLUSTERED | ✓ | ✓ | Seriler_ID |  |
| PK__SERILER | CLUSTERED | ✓ | ✓ | Seriler_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:53 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:28:45 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:52 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:18 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:37:52 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:56:03 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:32 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:34 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:03 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SERILER.md`</small>
