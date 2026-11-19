# URETIMMAMUL

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek: üretimin çoklu mamul çıktıları. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `UretimMamul_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `STOKKODU` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `STOKADI` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `MIKTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `BIRIMI` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `REFCARP` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `MALIYET` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `TOPLAMMALIYET` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `MALIYETORANI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `Uretim_FID` | int | ✓ | → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `Depolar_FID` | smallint | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `BIRIMMIKTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `URETIMCARPANI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `LOKASYON` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `GirisOnayi` | varchar(1) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `TMP_Serino` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `Seviye` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `Uretim_UUID` | varchar(36) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `Uretim_FID` → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (3):**

- [LOTHAREKET](../tablolar/LOTHAREKET.md).`UretimMamul_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md).`UretimMamul_FID`
- [URETIMLOTHAREKET](../tablolar/URETIMLOTHAREKET.md).`UretimMamul_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["URETIMMAMUL"] -->|StokKart_FID| n1["STOKKART"]
    n0["URETIMMAMUL"] -->|Uretim_FID| n2["URETIM"]
    n0["URETIMMAMUL"] -->|Depolar_FID| n3["DEPOLAR"]
    n4["LOTHAREKET"] -->|UretimMamul_FID| n0["URETIMMAMUL"]
    n5["STOKFISIDT"] -->|UretimMamul_FID| n0["URETIMMAMUL"]
    n6["URETIMLOTHAREKET"] -->|UretimMamul_FID| n0["URETIMMAMUL"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (2):** [SP$BakimStokKoduUpdateTek](../prosedurler/SP$BakimStokKoduUpdateTek.md), [SP$StokKoduVeyaAdiDegistir](../prosedurler/SP$StokKoduVeyaAdiDegistir.md)

**Okuyanlar (1):** [TGR_URETIMLOTHAREKET_After_Insert](../triggerlar/TGR_URETIMLOTHAREKET_After_Insert.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__URETIMMAMUL | CLUSTERED | ✓ | ✓ | UretimMamul_ID |  |
| primary key | NONCLUSTERED |  | ✓ | UretimMamul_ID |  |
| PK__MAMULLST__8A62CFB342E1EEFE | CLUSTERED | ✓ | ✓ | UretimMamul_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:53 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:28:45 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:52 |
| Mezb·V3 | mezbaha | 0 | 2026-10-13 12:31:02 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:18 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:37:48 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:53:01 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:54 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:47 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:03 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/URETIMMAMUL.md`</small>
