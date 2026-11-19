# MUHFISI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Muhasebe / e-Defter / Bilanço](../moduller/muhasebe.md) · **Belge durumu:** ✏️ taslak

> Muhasebe (yevmiye) fişi başlığı: tür (MH_AcilisFisi, MH_MahsupFisi, MH_TahsilFisi, MH_TediyeFisi, MH_KapanisFisi), fiş/yevmiye no, toplam borç/alacak, kaynak belge (BelgeIslemKodu, Belge_FID). Tüm DB'lerde boş: Verim muhasebesi kullanılmıyor.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `MuhFisi_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `ISLEMKODU` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `FISNO` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `TARIH` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `BELGENO` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `YEVMIYENO` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `BORC` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `ALACAK` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `SERINO` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `ACIKLAMA` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `ONAY` | varchar(1) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `BelgeParaBirimi` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `BelgeIslemKuru` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `DovizBorc` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `DovizAlacak` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `BelgeIslemKodu` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `Belge_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `Belge_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (2):**

- [MUHFISIDT](../tablolar/MUHFISIDT.md).`MuhFisi_FID`
- [MUHFISIDT_DEL](../tablolar/MUHFISIDT_DEL.md).`MuhFisi_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["MUHFISI"] -->|OzelKod_FID| n1["OZELLIST"]
    n2["MUHFISIDT"] -->|MuhFisi_FID| n0["MUHFISI"]
    n3["MUHFISIDT_DEL"] -->|MuhFisi_FID| n0["MUHFISI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_MuhFisi_After_Delete](../triggerlar/TGR_MuhFisi_After_Delete.md) | DELETE |  |
| [TGR_MuhFisi_InsteadOf_Delete](../triggerlar/TGR_MuhFisi_InsteadOf_Delete.md) | DELETE | ✓ |

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_MuhFisi_InsteadOf_Delete](../triggerlar/TGR_MuhFisi_InsteadOf_Delete.md)

**Okuyanlar (6):** [FN$EDefterDokumu](../fonksiyonlar/FN$EDefterDokumu.md), [FN$HizliEDefterDokumu](../fonksiyonlar/FN$HizliEDefterDokumu.md), [FN$IkiTarihArasiMizan](../fonksiyonlar/FN$IkiTarihArasiMizan.md), [View_GMSS_Aktar](../viewler/View_GMSS_Aktar.md), [View_Muhasebe_Faturadt_Aktar](../viewler/View_Muhasebe_Faturadt_Aktar.md), [View_MUHFISI](../viewler/View_MUHFISI.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__MUHFISI | CLUSTERED | ✓ | ✓ | MuhFisi_ID |  |
| primary key | NONCLUSTERED |  | ✓ | MuhFisi_ID |  |
| PK__MUHFIS__8A62CFB34A8310C6 | CLUSTERED | ✓ | ✓ | MuhFisi_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:53 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:28:44 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:51 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:17 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:37:53 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:53:50 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:14 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:03 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/MUHFISI.md`</small>
