# PROJE

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Proje](../moduller/proje.md) · **Belge durumu:** ✏️ taslak

> Çekirdek proje kartı (ad, durum, toplam borç/alacak/bakiye; BAGLIPROJEDT trigger'ları artımlı tutar). Hiçbir müşteride kullanılmıyor.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Proje_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `ProjeAdi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `Aciklama` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Ozelkod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `DurumKodu` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `ToplamBorc` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `ToplamAlacak` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `Bakiye` hesaplanan | decimal(19,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `Ozelkod2_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | – |  | – | – | – | – | – | – | – | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Ozelkod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `Ozelkod2_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (1):**

- [BAGLIPROJEDT](../tablolar/BAGLIPROJEDT.md).`Proje_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["PROJE"] -->|Ozelkod_FID| n1["OZELLIST"]
    n0["PROJE"] -->|Ozelkod2_FID| n1["OZELLIST"]
    n2["BAGLIPROJEDT"] -->|Proje_FID| n0["PROJE"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (4):** [SP$BakimProjeToplamlari](../prosedurler/SP$BakimProjeToplamlari.md), [TGR_BAGLIPROJEDT_After_Delete](../triggerlar/TGR_BAGLIPROJEDT_After_Delete.md), [TGR_BAGLIPROJEDT_After_Insert](../triggerlar/TGR_BAGLIPROJEDT_After_Insert.md), [TGR_BAGLIPROJEDT_After_Update](../triggerlar/TGR_BAGLIPROJEDT_After_Update.md)

**Okuyanlar (1):** [PROJE](../tablolar/PROJE.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__PROJE | CLUSTERED | ✓ | ✓ | Proje_ID |  |
| PK_PROJE | CLUSTERED | ✓ | ✓ | Proje_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:34 |
| Rest·Altın | restoran | 0 | 2026-11-04 15:32:10 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:08 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:09 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:08 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:48 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:49 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:41 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:36:47 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/PROJE.md`</small>
