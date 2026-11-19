# MUHFISIDT_DEL

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Log / Silinen / Gölge Tablolar](../moduller/log.md) · **Belge durumu:** ✏️ taslak

> Silinen muhasebe fişi satırları arşivi (boş; muhasebe kullanılmıyor).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `MuhFisiDT_ID` | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `MuhFisi_FID` | int | ✓ | → [MUHFISI](../tablolar/MUHFISI.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `ISLEMKODU` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `TARIH` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `HESAPKODU` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `HESAPADI` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `ACIKLAMA` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `MIKTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `OZELKOD` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `BORC` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `ALACAK` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `HesapPlani_FID` | int | ✓ | → [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `ISLEM` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `BelgeIslemKodu` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `Belge_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `KimlikKodu` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `OZELKOD2` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `OZELKOD3` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `OZELKOD4` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 20 | `OZELKOD5` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 21 | `OZELKOD6` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 22 | `OZELKOD7` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 23 | `OZELKOD8` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 24 | `OZELKOD9` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 25 | `OZELKOD10` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 26 | `OZELKOD11` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 27 | `OZELKOD12` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `MuhFisi_FID` → [MUHFISI](../tablolar/MUHFISI.md) _(SQL kodundan)_
- `HesapPlani_FID` → [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_
- `Belge_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["MUHFISIDT_DEL"] -->|MuhFisi_FID| n1["MUHFISI"]
    n0["MUHFISIDT_DEL"] -->|HesapPlani_FID| n2["HESAPPLANI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_MuhFisiDT_After_Delete](../triggerlar/TGR_MuhFisiDT_After_Delete.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__MUHFISIDT_DEL | CLUSTERED | ✓ | ✓ | MuhFisiDT_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:31 |
| Rest·Altın | restoran | 0 | 2020-08-21 14:02:46 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:05 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:06 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:06 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:42 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:47 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:38 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:58 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/MUHFISIDT_DEL.md`</small>
