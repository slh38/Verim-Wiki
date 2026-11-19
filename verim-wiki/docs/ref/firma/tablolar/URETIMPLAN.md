# URETIMPLAN

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek: üretim planı başlığı. Boş; Elitra 🟧 __URETIMPLANLAMA kullanıyor.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `UretimPlan_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `PARTINO` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `URETIMTARIHI` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `ACIKLAMA` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `OZELKOD` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `MAMULADI` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `URETIMMIKTARI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `BIRIMFIYATI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `TOPLAM` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `MASRAF` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `KDV` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `NETTUTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `KDVDAHIL` | varchar(5) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `Depolar_FID` | smallint | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `TOPLAMMIKTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `REFCARPAN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `SiparisDT_FID` | int | ✓ | → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `Siparis_FID` | int | ✓ | → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 20 | `MAMULBARKODU` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 21 | `MAMULKODU` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 22 | `FIREMIKTARI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 23 | `CARPANFIRESI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 24 | `URETIMREFERANSI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 25 | `BIRIMI` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 26 | `RCTKODU` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 27 | `RCTADI` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 28 | `SONASAMA` | smallint | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 29 | `BIRIMFIRE` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 30 | `FIREYUVARLA` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 31 | `EN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 32 | `BOY` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 33 | `YUKSEKLIK` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 34 | `AGIRLIK` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 35 | `SECIM` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 36 | `HESAPADI` | varchar(75) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 37 | `SIPARISNO` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 38 | `ISLEMKODU` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 39 | `GRUBU` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 40 | `TESLIMTARIHI` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 41 | `SevkAdres_FID` | int | ✓ | → [ADRES](../tablolar/ADRES.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 42 | `N_MAMUL` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 43 | `PARABIRIMI` | varchar(5) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 44 | `ONAY` | varchar(1) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 45 | `KdvDurumKodu` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 46 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 47 | `RCTCARPANI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 48 | `ONGORULENURT` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 49 | `URETIMFARKI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 50 | `RCTMIKTARI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 51 | `ASAMADURUMU` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 52 | `UretimSureci_FID` | int | ✓ | → [URETIMSURECI](../tablolar/URETIMSURECI.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 53 | `UretimBandi_FID` | int | ✓ | → [URETIMBANDI](../tablolar/URETIMBANDI.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 54 | `DurumKodu` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 55 | `GERCEKLESENURT` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 56 | `LotOlcusu` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 57 | `LotAdedi` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 58 | `Kalite` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 59 | `BaslamaSaati` | time | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 60 | `BitisTarihi` | nchar(1) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 61 | `BitisSaati` | time | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 62 | `OngorulenSure` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 63 | `UretimRct_FID` | int | ✓ | → [URETIMRCT](../tablolar/URETIMRCT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 64 | `UretimRezerve_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_
- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_
- `SevkAdres_FID` → [ADRES](../tablolar/ADRES.md) _(SQL kodundan)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `UretimSureci_FID` → [URETIMSURECI](../tablolar/URETIMSURECI.md) _(ad kuralından tahmin)_
- `UretimBandi_FID` → [URETIMBANDI](../tablolar/URETIMBANDI.md) _(ad kuralından tahmin)_
- `UretimRct_FID` → [URETIMRCT](../tablolar/URETIMRCT.md) _(SQL kodundan)_
- `UretimRezerve_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (2):**

- [URETIMPLANDT](../tablolar/URETIMPLANDT.md).`UretimPlan_FID`
- [URETIMPLANMAMUL](../tablolar/URETIMPLANMAMUL.md).`UretimPlan_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["URETIMPLAN"] -->|StokKart_FID| n1["STOKKART"]
    n0["URETIMPLAN"] -->|Depolar_FID| n2["DEPOLAR"]
    n0["URETIMPLAN"] -->|SiparisDT_FID| n3["SIPARISDT"]
    n0["URETIMPLAN"] -->|Siparis_FID| n4["SIPARIS"]
    n0["URETIMPLAN"] -->|SevkAdres_FID| n5["ADRES"]
    n0["URETIMPLAN"] -->|OzelKod_FID| n6["OZELLIST"]
    n0["URETIMPLAN"] -->|UretimSureci_FID| n7["URETIMSURECI"]
    n0["URETIMPLAN"] -->|UretimBandi_FID| n8["URETIMBANDI"]
    n0["URETIMPLAN"] -->|UretimRct_FID| n9["URETIMRCT"]
    n10["URETIMPLANDT"] -->|UretimPlan_FID| n0["URETIMPLAN"]
    n11["URETIMPLANMAMUL"] -->|UretimPlan_FID| n0["URETIMPLAN"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [View_URETIMPLAN](../viewler/View_URETIMPLAN.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__URETIMPLAN | CLUSTERED | ✓ | ✓ | UretimPlan_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-04-06 23:30:59 |
| Rest·Altın | restoran | 0 | 2026-09-08 15:39:08 |
| Sip·V1 | siparis | 0 | 2026-04-27 10:41:07 |
| Rest·V2 | restoran | 0 | 2026-06-08 15:36:04 |
| Mezb·V3 | mezbaha | 0 | 2026-06-15 12:58:57 |
| Topt·V8 | toptan | 0 | 2026-08-08 15:38:25 |
| eTic·Adım | eticaret | 0 | 2026-03-30 12:40:17 |
| eTic·DBMob | eticaret | 0 | 2026-04-07 09:03:38 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:07:07 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:47 |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:33:42 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/URETIMPLAN.md`</small>
