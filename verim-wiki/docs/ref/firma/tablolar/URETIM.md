# URETIM

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek üretim emri. Hiçbir müşteride kullanılmıyor (0 satır); üretim 🟧 __URETIM ile yürüyor. Trigger'ları (TGR_Uretim_*) sipariş satırının üretimdeki miktarını ve stok fişlerini yönetir.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Uretim_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `PARTINO` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `PlanTarihi` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `URETIMTARIHI` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `PlanNo` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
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
| 53 | `GirisStokFisi_FID` | int | ✓ | → [STOKFISI](../tablolar/STOKFISI.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 54 | `CikisStokFisi_FID` | int | ✓ | → [STOKFISI](../tablolar/STOKFISI.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 55 | `UretimBandi_FID` | int | ✓ | → [URETIMBANDI](../tablolar/URETIMBANDI.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 56 | `DurumKodu` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 57 | `GERCEKLESENURT` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 58 | `LotOlcusu` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 59 | `LotAdedi` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 60 | `Kalite` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 63 | `BaslamaSaati` | time | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 64 | `BitisTarihi` | nchar(1) / nchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 65 | `BitisSaati` | time | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 66 | `OngorulenSure` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 67 | `UretimRct_FID` | int | ✓ | → [URETIMRCT](../tablolar/URETIMRCT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 68 | `Talimatlar` | text | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 69 | `Uretim_UUID` | varchar(36) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 70 | `YariMamulUretimDT_FID` | int | ✓ | → [URETIMDT](../tablolar/URETIMDT.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 71 | `RezerveStokFisi_FID` | int | ✓ | → [STOKFISI](../tablolar/STOKFISI.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 72 | `BekleyenUretim` hesaplanan | decimal(19,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_
- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_
- `SevkAdres_FID` → [ADRES](../tablolar/ADRES.md) _(SQL kodundan)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `UretimSureci_FID` → [URETIMSURECI](../tablolar/URETIMSURECI.md) _(ad kuralından tahmin)_
- `GirisStokFisi_FID` → [STOKFISI](../tablolar/STOKFISI.md) _(ad kuralından tahmin)_
- `CikisStokFisi_FID` → [STOKFISI](../tablolar/STOKFISI.md) _(ad kuralından tahmin)_
- `UretimBandi_FID` → [URETIMBANDI](../tablolar/URETIMBANDI.md) _(ad kuralından tahmin)_
- `UretimRct_FID` → [URETIMRCT](../tablolar/URETIMRCT.md) _(SQL kodundan)_
- `YariMamulUretimDT_FID` → [URETIMDT](../tablolar/URETIMDT.md) _(ad kuralından tahmin)_
- `RezerveStokFisi_FID` → [STOKFISI](../tablolar/STOKFISI.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (32):**

- [ALTSTOKMAMUL](../tablolar/ALTSTOKMAMUL.md).`Uretim_FID`
- [ALTSTOKURETIM](../tablolar/ALTSTOKURETIM.md).`Uretim_FID`
- [ASAMAURT](../tablolar/ASAMAURT.md).`Uretim_FID`
- [BELGEKURU](../tablolar/BELGEKURU.md).`Uretim_FID`
- [LOTHAREKET](../tablolar/LOTHAREKET.md).`Uretim_FID`
- [SIPARISDT](../tablolar/SIPARISDT.md).`Uretim_FID`
- [SIPARISDT_DEL](../tablolar/SIPARISDT_DEL.md).`Uretim_FID`
- [STOKFISI](../tablolar/STOKFISI.md).`Uretim_FID`
- [URETIMASAMA](../tablolar/URETIMASAMA.md).`Uretim_FID`
- [URETIMDT](../tablolar/URETIMDT.md).`Uretim_FID`
- [URETIMDT](../tablolar/URETIMDT.md).`YariMamulUretim_FID`
- [URETIMGOREVSIRA](../tablolar/URETIMGOREVSIRA.md).`Uretim_FID`
- [URETIMLOTHAREKET](../tablolar/URETIMLOTHAREKET.md).`Uretim_FID`
- [URETIMMAMUL](../tablolar/URETIMMAMUL.md).`Uretim_FID`
- [URETIMSIPARIS](../tablolar/URETIMSIPARIS.md).`Uretim_FID`
- [URETIMSIRASI](../tablolar/URETIMSIRASI.md).`Uretim_FID`
- [URETIMSTOKDETAY](../tablolar/URETIMSTOKDETAY.md).`Uretim_FID`
- [URTASAMAHAREKETI](../tablolar/URTASAMAHAREKETI.md).`Uretim_FID`
- [__ASAMAURT](../tablolar/__ASAMAURT.md).`Uretim_FID`
- [__DEPOTALEPURETIM](../tablolar/__DEPOTALEPURETIM.md).`Uretim_FID`
- [__FASON](../tablolar/__FASON.md).`Uretim_FID`
- [__KALITEKONTROLSONUC](../tablolar/__KALITEKONTROLSONUC.md).`Uretim_FID`
- [__SiparisDT_Tedarik](../tablolar/__SiparisDT_Tedarik.md).`Uretim_FID`
- [__SIPARISURETIM](../tablolar/__SIPARISURETIM.md).`Uretim_FID`
- [__STOKKOLI_PAKETLEME](../tablolar/__STOKKOLI_PAKETLEME.md).`Uretim_FID`
- [__TEDARIKPLAN](../tablolar/__TEDARIKPLAN.md).`Uretim_FID`
- [__URETIMASAMA](../tablolar/__URETIMASAMA.md).`Uretim_FID`
- [__URETIMBITTI](../tablolar/__URETIMBITTI.md).`Uretim_FID`
- [__URETIMDT](../tablolar/__URETIMDT.md).`Uretim_FID`
- [__URETIMDT](../tablolar/__URETIMDT.md).`YariMamulUretim_FID`
- [__URETIMLOKASYON](../tablolar/__URETIMLOKASYON.md).`Uretim_FID`
- [__URTASAMAHAREKETI](../tablolar/__URTASAMAHAREKETI.md).`Uretim_FID`

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_Uretim_After_Insert](../triggerlar/TGR_Uretim_After_Insert.md) | INSERT |  |
| [TGR_Uretim_After_Update](../triggerlar/TGR_Uretim_After_Update.md) | UPDATE |  |
| [TGR_Uretim_InsteadOf_Delete](../triggerlar/TGR_Uretim_InsteadOf_Delete.md) | DELETE | ✓ |

## Bu tabloyu kullanan nesneler

**Yazanlar (4):** [SP$BakimStokKoduUpdateTek](../prosedurler/SP$BakimStokKoduUpdateTek.md), [TGR_StokFisi_After_Delete](../triggerlar/TGR_StokFisi_After_Delete.md), [TGR_STOKFISI_After_Insert](../triggerlar/TGR_STOKFISI_After_Insert.md), [TGR_Uretim_InsteadOf_Delete](../triggerlar/TGR_Uretim_InsteadOf_Delete.md)

**Okuyanlar (5):** [SP$StokUretimdekiMiktarToplami](../prosedurler/SP$StokUretimdekiMiktarToplami.md), [URETIM](../tablolar/URETIM.md), [View_STOKFISI](../viewler/View_STOKFISI.md), [View_URETIM](../viewler/View_URETIM.md), [__StokSil](../prosedurler/__StokSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__URETIM | CLUSTERED | ✓ | ✓ | Uretim_ID |  |
| primary key | NONCLUSTERED |  | ✓ | Uretim_ID |  |
| PK__URETIM__8A62CFB341B8C09B | CLUSTERED | ✓ | ✓ | Uretim_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:53 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:28:44 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:51 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:18 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:37:53 |
| eTic·DBMob | eticaret | 0 | 2026-04-07 09:03:38 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:07:07 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:03 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/URETIM.md`</small>
