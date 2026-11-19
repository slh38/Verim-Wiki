# URETIMDT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek: üretim emri satırları. Boş; yerine 🟧 __URETIMDT.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `UretimDT_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Uretim_FID` | int | ✓ | → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `UretimRct_FID` | int | ✓ | → [URETIMRCT](../tablolar/URETIMRCT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `IndMasHiz_FID` | int | ✓ | → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `Depolar_FID` | smallint | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `SATIRTURU` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `HAMMDADI` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `BIRIMMIKTARI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `MIKTARI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `BIRIMI` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `BIRIMFIYATI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `KDV` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `TOPLAMFIYATI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `KDVTL` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `HAMMDKODU` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `BIRIMFIREMIKTARI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `TOPLAMFIRE` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `REFCARP` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 20 | `REFBIRIMI` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 21 | `PARABIRIMI` | varchar(5) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 22 | `STOKDOVIZI` | varchar(5) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 23 | `ISLEMKODU` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 24 | `TMP_Serino` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 25 | `URETIMCARPANI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 26 | `MIKTARTIPI` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 27 | `RECETEMIKTARI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 28 | `ACIKLAMA` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 29 | `ORAN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 30 | `URETICIKODU` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 31 | `Inisiyatif` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 32 | `PLANLANANMIKTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 33 | `RECETESATIRI` | varchar(1) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 34 | `TOLERANS` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 35 | `RECETEREFCARPAN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 36 | `ISLEMTARIHI` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 37 | `DVZBIRIMFIYAT` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 38 | `LOKASYON` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 39 | `SATIR` | varchar(8) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 40 | `CikisOnayi` | varchar(1) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 41 | `BARKOD` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 42 | `Seviye` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 43 | `OZELKOD` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 44 | `HarcananMiktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 45 | `Uretim_UUID` | varchar(36) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 46 | `YariMamulUretim_FID` | int | ✓ | → [URETIM](../tablolar/URETIM.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 47 | `ReceteVar` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 48 | `MaliyetDurum` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Uretim_FID` → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `UretimRct_FID` → [URETIMRCT](../tablolar/URETIMRCT.md) _(SQL kodundan)_
- `IndMasHiz_FID` → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `YariMamulUretim_FID` → [URETIM](../tablolar/URETIM.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (6):**

- [ALTSTOKURETIM](../tablolar/ALTSTOKURETIM.md).`UretimDT_FID`
- [LOTHAREKET](../tablolar/LOTHAREKET.md).`UretimDT_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md).`UretimDT_FID`
- [URETIM](../tablolar/URETIM.md).`YariMamulUretimDT_FID`
- [URETIMLOTHAREKET](../tablolar/URETIMLOTHAREKET.md).`UretimDT_FID`
- [__URETIM](../tablolar/__URETIM.md).`YariMamulUretimDT_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["URETIMDT"] -->|Uretim_FID| n1["URETIM"]
    n0["URETIMDT"] -->|StokKart_FID| n2["STOKKART"]
    n0["URETIMDT"] -->|UretimRct_FID| n3["URETIMRCT"]
    n0["URETIMDT"] -->|IndMasHiz_FID| n4["INDMASHIZ"]
    n0["URETIMDT"] -->|Depolar_FID| n5["DEPOLAR"]
    n0["URETIMDT"] -->|YariMamulUretim_FID| n1["URETIM"]
    n6["__URETIM"] -->|YariMamulUretimDT_FID| n0["URETIMDT"]
    n7["ALTSTOKURETIM"] -->|UretimDT_FID| n0["URETIMDT"]
    n8["LOTHAREKET"] -->|UretimDT_FID| n0["URETIMDT"]
    n9["STOKFISIDT"] -->|UretimDT_FID| n0["URETIMDT"]
    n1["URETIM"] -->|YariMamulUretimDT_FID| n0["URETIMDT"]
    n10["URETIMLOTHAREKET"] -->|UretimDT_FID| n0["URETIMDT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_UretimDT_After_Delete](../triggerlar/TGR_UretimDT_After_Delete.md) | DELETE |  |
| [TGR_UretimDT_After_Insert](../triggerlar/TGR_UretimDT_After_Insert.md) | INSERT |  |
| [TGR_UretimDT_After_Update](../triggerlar/TGR_UretimDT_After_Update.md) | UPDATE |  |
| [TGR_URETIMDT_InsteadOf_Delete](../triggerlar/TGR_URETIMDT_InsteadOf_Delete.md) | DELETE | ✓ |

## Bu tabloyu kullanan nesneler

**Yazanlar (9):** [SP$BakimDigerKartKoduUpdateTek](../prosedurler/SP$BakimDigerKartKoduUpdateTek.md), [SP$BakimStokKoduUpdateTek](../prosedurler/SP$BakimStokKoduUpdateTek.md), [SP$StokKoduVeyaAdiDegistir](../prosedurler/SP$StokKoduVeyaAdiDegistir.md), [TGR_STOKFISIDT_After_Delete](../triggerlar/TGR_STOKFISIDT_After_Delete.md), [TGR_STOKFISIDT_After_Insert](../triggerlar/TGR_STOKFISIDT_After_Insert.md), [TGR_STOKFISIDT_After_Update](../triggerlar/TGR_STOKFISIDT_After_Update.md), [TGR_URETIMDT_InsteadOf_Delete](../triggerlar/TGR_URETIMDT_InsteadOf_Delete.md), [TGR_Uretim_After_Insert](../triggerlar/TGR_Uretim_After_Insert.md), [TGR_Uretim_InsteadOf_Delete](../triggerlar/TGR_Uretim_InsteadOf_Delete.md)

**Okuyanlar (3):** [SP$StokUretimdekiMiktarToplami](../prosedurler/SP$StokUretimdekiMiktarToplami.md), [TGR_ALTSTOKURETIM_After_Insert](../triggerlar/TGR_ALTSTOKURETIM_After_Insert.md), [TGR_URETIMLOTHAREKET_After_Insert](../triggerlar/TGR_URETIMLOTHAREKET_After_Insert.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__URETIMDT | CLUSTERED | ✓ | ✓ | UretimDT_ID |  |
| PK_URETIM_Uretim_FID | NONCLUSTERED |  |  | Uretim_FID |  |
| primary key | NONCLUSTERED |  | ✓ | UretimDT_ID |  |
| PK__URETIMDT__8A62CFB34589517F | CLUSTERED | ✓ | ✓ | UretimDT_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:53 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:28:45 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:51 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:18 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:37:48 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:56:03 |
| Ürt·Elitra | uretim | 0 | 2026-02-18 16:48:06 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:08 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:03 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/URETIMDT.md`</small>
