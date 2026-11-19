# LOTHAREKET

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Lot hareketi — fatura/irsaliye/stok fişi satırına bağlı lot miktarı (Adedi, Olcusu, Kalite, SonKullanmaTarihi, UTS alanları). Trigger geçici negatif satır ID'lerini çözer ve LOT toplamlarını günceller. Depo transferinde SP$DepoTransferiLotGirisi ayna hareket yazar. Tüm veritabanlarında boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `LotHareket_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Lot_FID` | int | ✓ | → [LOT](../tablolar/LOT.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Lot` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `FaturaDT_FID` | int | ✓ | → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `StokFisiDT_FID` | int | ✓ | → [STOKFISIDT](../tablolar/STOKFISIDT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `Irsaliye_FID` | int | ✓ | → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `StokFisi_FID` | int | ✓ | → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `Adedi` | decimal(18,6) / int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `Olcusu` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `ISLEMKODU` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `Depolar_FID` | int | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `LOKASYON` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `GirenAdet` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `CikanAdet` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `Uretim_FID` | int | ✓ | → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `UretimDT_FID` | int | ✓ | → [URETIMDT](../tablolar/URETIMDT.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `UretimMamul_FID` | int | ✓ | → [URETIMMAMUL](../tablolar/URETIMMAMUL.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 20 | `UretimLotHareket_FID` | int | ✓ | → [URETIMLOTHAREKET](../tablolar/URETIMLOTHAREKET.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 21 | `SprLotHareket_FID` | int | ✓ | → [SPRLOTHAREKET](../tablolar/SPRLOTHAREKET.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 22 | `Seviye` | tinyint | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 23 | `KarsiLotHareket_FID` | int | ✓ | → [LOTHAREKET](../tablolar/LOTHAREKET.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 24 | `Kalite` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 25 | `Turu` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 26 | `Kimlik` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 27 | `IslemTarihi` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 28 | `SonKullanmaTarihi` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 29 | `KRS_KONSINYE` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 30 | `KonsinyeFaturaDT_FID` | int | ✓ | → [FATURADT](../tablolar/FATURADT.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 31 | `Uts_Gitti` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 32 | `MPA` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 33 | `REFCARP` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 34 | `UretimTarihi` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 35 | `LotHareket_FID` | int | ✓ | → [LOTHAREKET](../tablolar/LOTHAREKET.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Lot_FID` → [LOT](../tablolar/LOT.md) _(ad kuralından tahmin)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `FaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_
- `StokFisiDT_FID` → [STOKFISIDT](../tablolar/STOKFISIDT.md) _(SQL kodundan)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `Irsaliye_FID` → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_
- `StokFisi_FID` → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `Uretim_FID` → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_
- `UretimDT_FID` → [URETIMDT](../tablolar/URETIMDT.md) _(ad kuralından tahmin)_
- `UretimMamul_FID` → [URETIMMAMUL](../tablolar/URETIMMAMUL.md) _(ad kuralından tahmin)_
- `UretimLotHareket_FID` → [URETIMLOTHAREKET](../tablolar/URETIMLOTHAREKET.md) _(ad kuralından tahmin)_
- `SprLotHareket_FID` → [SPRLOTHAREKET](../tablolar/SPRLOTHAREKET.md) _(ad kuralından tahmin)_
- `KarsiLotHareket_FID` → [LOTHAREKET](../tablolar/LOTHAREKET.md) _(ad kuralından tahmin)_
- `KonsinyeFaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(ad kuralından tahmin)_
- `LotHareket_FID` → [LOTHAREKET](../tablolar/LOTHAREKET.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["LOTHAREKET"] -->|Lot_FID| n1["LOT"]
    n0["LOTHAREKET"] -->|StokKart_FID| n2["STOKKART"]
    n0["LOTHAREKET"] -->|FaturaDT_FID| n3["FATURADT"]
    n0["LOTHAREKET"] -->|StokFisiDT_FID| n4["STOKFISIDT"]
    n0["LOTHAREKET"] -->|Fatura_FID| n5["FATURA"]
    n0["LOTHAREKET"] -->|Irsaliye_FID| n6["IRSALIYE"]
    n0["LOTHAREKET"] -->|StokFisi_FID| n7["STOKFISI"]
    n0["LOTHAREKET"] -->|Depolar_FID| n8["DEPOLAR"]
    n0["LOTHAREKET"] -->|Uretim_FID| n9["URETIM"]
    n0["LOTHAREKET"] -->|UretimDT_FID| n10["URETIMDT"]
    n0["LOTHAREKET"] -->|UretimMamul_FID| n11["URETIMMAMUL"]
    n0["LOTHAREKET"] -->|UretimLotHareket_FID| n12["URETIMLOTHAREKET"]
    n0["LOTHAREKET"] -->|SprLotHareket_FID| n13["SPRLOTHAREKET"]
    n0["LOTHAREKET"] -->|KarsiLotHareket_FID| n0["LOTHAREKET"]
    n0["LOTHAREKET"] -->|KonsinyeFaturaDT_FID| n3["FATURADT"]
    n0["LOTHAREKET"] -->|LotHareket_FID| n0["LOTHAREKET"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_LOTHAREKET_After_Delete](../triggerlar/TGR_LOTHAREKET_After_Delete.md) | DELETE |  |
| [TGR_LOTHAREKET_After_Insert](../triggerlar/TGR_LOTHAREKET_After_Insert.md) | INSERT |  |
| [TGR_LOTHAREKET_After_Update](../triggerlar/TGR_LOTHAREKET_After_Update.md) | UPDATE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (7):** [SP$DepoTransferiLotGirisi](../prosedurler/SP$DepoTransferiLotGirisi.md), [TGR_FaturaDT_InsteadOf_Delete](../triggerlar/TGR_FaturaDT_InsteadOf_Delete.md), [TGR_Fatura_After_Update](../triggerlar/TGR_Fatura_After_Update.md), [TGR_LOTHAREKET_After_Insert](../triggerlar/TGR_LOTHAREKET_After_Insert.md), [TGR_LOTHAREKET_After_Update](../triggerlar/TGR_LOTHAREKET_After_Update.md), [TGR_STOKFISIDT_InsteadOf_Delete](../triggerlar/TGR_STOKFISIDT_InsteadOf_Delete.md), [TGR_URETIMLOTHAREKET_After_Delete](../triggerlar/TGR_URETIMLOTHAREKET_After_Delete.md)

**Okuyanlar (8):** [FN$LotHareketListele](../fonksiyonlar/FN$LotHareketListele.md), [FN$LotHareketListeleParcalanan](../fonksiyonlar/FN$LotHareketListeleParcalanan.md), [FN$LotMevcudu](../fonksiyonlar/FN$LotMevcudu.md), [FN$StokLotHareketi](../fonksiyonlar/FN$StokLotHareketi.md), [TGR_LOTHAREKET_After_Delete](../triggerlar/TGR_LOTHAREKET_After_Delete.md), [View_LOTHAREKET](../viewler/View_LOTHAREKET.md), [View_LOTTOPLAM](../viewler/View_LOTTOPLAM.md), [__StokSil](../prosedurler/__StokSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_LOTHAREKET | CLUSTERED | ✓ | ✓ | LotHareket_ID |  |
| PK__LOTHAREKET | CLUSTERED | ✓ | ✓ | LotHareket_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-17 15:45:14 |
| Rest·Altın | restoran | 0 | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | 0 | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | 0 | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | 0 | 2025-12-02 12:02:02 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:00:00 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:56:03 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:33 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:35 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:36 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/LOTHAREKET.md`</small>
