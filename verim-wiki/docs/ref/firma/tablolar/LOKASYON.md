# LOKASYON

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Depo içi lokasyon (raf/göz) tanımı. Çekirdekte raf kodu; yerel geliştirmede başka amaçla kullanılıyor — mezbahada hayvan kulak numarası, üretimde reçete numarası.

## Açıklama

## Kullanım

Çekirdekte LOKASYON depo içi adres (raf) içindir; hareket satırlarındaki `LOKASYON` metni ile eşleşir ve `FN$LokasyonStokMevcudu` lokasyon bazında mevcut verir. Veride bu çekirdek kullanım **hiç görülmüyor**; iki yerel kullanım var:

| Sektör | LOKASYON değeri | Yazan |
|---|---|---|
| Mezbaha (V3) | Hayvan kulak numarası | Hayvan alışı: müstahsil makbuzu (`FT_Mustahsil`) / alış faturası satırı (ekran). V3'te FATURADT.LOKASYON 10 satırda dolu (OBBKK 4, WBKN 6); alış satırı sayısı da 10 (7 müstahsil + 3 alış) |
| Toptan/üretim (V8) | Üretim reçetesi ID'si | 🟧 `__URETIMGIRISCIKISYAP` (+ LOKASYONDETAY'a reçete hammaddeleri) |

Başka tablolarda aynı kolon adı başka anlam taşır: restoranda `FATURADT.LOKASYON = 'İmha Et'` (iade satırı işlemi), mezbahada `STOKFISIDT.LOKASYON = 'PB-<parti>-<n>-<m>'` (kesim partisi `__URETIM.PARTINO` ile başlayan parça kodu, muhtemelen).

## Yan etkiler

| Olay | Nesne | Etki |
|---|---|---|
| INSERT | `__LOKASYONINSERT` 🟧 | LOKASYON boşsa 'E'+ID, ACIKLAMA boşsa LOKASYON yazar |
| FATURADT DELETE | `__J_FATURADT_DELETE` 🟧 | Silinen satır 'Müstahsil Makbuzu' ise o kulak numaralı **tüm** STOKFISIDT, STOKFISI (`IRSALIYENO`) ve LOKASYON kayıtlarını siler |

## Bilinen sorunlar

1. `__J_FATURADT_DELETE` silmeyi yalnız metne göre yapar (depo, tarih, fatura kontrolü yok): aynı kulak numarası ikinci kez kullanılmışsa eski kesim fişleri de silinir.
2. `__LOKASYONINSERT` tek satır varsayar.

## Açık sorular

- [veri karşılaştırması] 'WBKN…' de kulak numarası mı (farklı ülke/menşe öneki)? Mezbahada LOKASYON kaydını hangi ekran açıyor?

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Lokasyon_ID` 🔑 identity | int |  | Birincil anahtar (LOKASYONDETAY.Lokasyon_FID). |  |  |  |  | **100.0** | **100.0** | **100.0** |  | **100.0** |  | **100.0** |
| 2 | `Depolar_FID` | smallint | ✓ | Lokasyonun deposu.<br>→ [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ |  |  |  |  | **100.0** | **100.0** | **100.0** |  | **100.0** |  | **100.0** |
| 3 | `ACIKLAMA` | varchar(500) | ✓ | Açıklama; boşsa 🟧 __LOKASYONINSERT LOKASYON değerini kopyalar.<br>**mezbaha:** Kulak numarasıyla aynı.<br>**toptan:** Reçetenin ilk 10 hammaddesi ('/Özellik: &lt;hammadde&gt;' biçiminde). |  |  |  |  | **100.0** | **100.0** | **100.0** |  | **97.5** |  | **100.0** |
| 4 | `LOK1` | varchar(6) | ✓ |  |  |  |  |  | · | · | · |  | · |  | · |
| 5 | `LOK2` | varchar(6) | ✓ |  |  |  |  |  | · | · | · |  | · |  | · |
| 6 | `LOK3` | varchar(6) | ✓ |  |  |  |  |  | · | · | · |  | · |  | · |
| 7 | `LOKASYON` | varchar(20) | ✓ | Lokasyon kodu (varchar(20)). FATURADT/STOKFISIDT/LOTHAREKET/SERIHRKT.LOKASYON ile metin olarak eşleşir (ID ile değil). Boş eklenirse 🟧 __LOKASYONINSERT 'E'+ID yazar.<br>**mezbaha:** Hayvanın kulak (küpe) numarası: 'OBBKK…', 'WBKN…' (8 hane). Aynı değer müstahsil makbuzu satırında (FATURADT.LOKASYON), kesim stok fişinde (STOKFISI.IRSALIYENO) ve satırlarında (STOKFISIDT.LOKASYON) geçer.<br>**toptan:** Üretim reçetesi numarası ('2') — 🟧 __URETIMGIRISCIKISYAP reçete ID'siyle lokasyon açar. |  |  |  |  | **100.0** | **100.0** | **100.0** |  | **100.0** |  | **100.0** |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (3):**

- [LOKASYONDETAY](../tablolar/LOKASYONDETAY.md).`Lokasyon_FID`
- [PLASIYER](../tablolar/PLASIYER.md).`Lokasyon_FID`
- [__LOKASYONSEVKIYATBARKOD](../tablolar/__LOKASYONSEVKIYATBARKOD.md).`Lokasyon_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["LOKASYON"] -->|Depolar_FID| n1["DEPOLAR"]
    n2["__LOKASYONSEVKIYATBARKOD"] -->|Lokasyon_FID| n0["LOKASYON"]
    n3["LOKASYONDETAY"] -->|Lokasyon_FID| n0["LOKASYON"]
    n4["PLASIYER"] -->|Lokasyon_FID| n0["LOKASYON"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [__LOKASYONINSERT](../triggerlar/__LOKASYONINSERT.md) | INSERT |  |

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (1):** [__LOKASYONINSERT](../triggerlar/__LOKASYONINSERT.md)
- **Tabloya yazan `__` SP/fonksiyonlar (1):** [__UretimGirisCikisYap](../prosedurler/__UretimGirisCikisYap.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (3):** [__J_FATURADT_DELETE](../triggerlar/__J_FATURADT_DELETE.md), [__LOKASYONINSERT](../triggerlar/__LOKASYONINSERT.md), [__UretimGirisCikisYap](../prosedurler/__UretimGirisCikisYap.md)

**Okuyanlar (1):** [__J_TAKIMLISIPARISDT](../viewler/__J_TAKIMLISIPARISDT.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_LOKASYON | CLUSTERED | ✓ | ✓ | Lokasyon_ID |  |
| primary key | NONCLUSTERED |  | ✓ | Lokasyon_ID |  |
| PK__LOKASYON__8A62CFB33E1D39E1 | CLUSTERED | ✓ | ✓ | Lokasyon_ID |  |
| IX_LOKASYON_Depolar_FID_LOKASYONINC2 | NONCLUSTERED |  |  | Depolar_FID,LOKASYON | ACIKLAMA |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Lokasyon_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 100.0% | 7 | min `342053` · max `342059` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 134 | min `3` · max `136` |
    | Ürt·Elitra | 100.0% | 5000 | min `1` · max `116917` |
    | Ürt·Brango | 100.0% | 5000 | min `1` · max `20587` |

??? abstract "Depolar_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 100.0% | 1 | min `1` · max `1` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 100.0% | 2 | min `1` · max `2` |
    | Ürt·Brango | 100.0% | 2 | min `2` · max `3` |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 100.0% | 7 | `OBBKK[8 hane]` (4); `WBKN[8 hane]` (3) |
    | Topt·V8 | 100.0% | 1 | `2` (1) |
    | eTic·Adım | 100.0% | 134 | `396` (1); `391` (1); `389` (1); `387` (1); `376` (1); `374` (1); `305` (1); `306` (1) |
    | Ürt·Elitra | 97.5% | 1426 | ` AYAK: MABEL KÖŞE RODOS CEVİZ 14 CM AHŞAP AYAK  & Özellik: S…` (152); ` ÖN-ARKA AYAK: PRADA (RODOS CEVİZ) AHŞAP AYAK YÜKSEKLİK:10,5…` (147); `Özellik: BİGA KANEPE ARKA AYAK 11 CM (BİGA CEVİZ) & Özellik:…` (131); `Özellik: VESTA METAL AYAK PLATİN 14 CM  &  ORTA AYAK: AYARLI…` (114); ` ÖN-ARKA AYAK: BORNOVA KANEPE CEVİZ AHŞAP AYAK 14 CM M8 SAPL…` (102); `Özellik: BİGA KANEPE ÖN AYAK 11 CM (BİGA CEVİZ) & Özellik: B…` (100); ` ÖN-ARKA AYAK: BORNOVA KANEPE PİRİNÇ AYAK 14 CM M8 3 CM SAPL…` (93); ` AYAK: AYAK METAL U TİPİ 90 CM RENK:PLATİN KAL:1,2MM BORU & …` (89) |
    | Ürt·Brango | 100.0% | 468 | ` KASA SACI: SAC* &  BOYA: RAL 7016 TEXTURE-EKO &  FİTİL: ÇK-…` (366); ` KANAT SACI: SAC* &  BOYA: RAL 7016 / ANTRASİT GRİ / TEXTURE…` (330); ` KASA SACI: SAC* &  BOYA: RAL 7016 / ANTRASİT GRİ / TEXTURE …` (227); ` KASA SACI: SAC*  &  BOYA: RAL 7016 / ANTRASİT GRİ / TEXTURE…` (191); ` KANAT SACI: SAC*  &  BOYA: RAL 7016 / ANTRASİT GRİ / TEXTUR…` (187); ` DIŞ AHŞAP: LAMİNOKS / SARUHAN - ANTRASİT GRİ / RUSTİKLİ 8.M…` (162); ` KANAT SACI: SAC* &  BOYA: RAL 7006 / BEJ GRİ / PÜTÜRLÜ & Öz…` (140); ` KANAT SACI: SAC* &  BOYA: RAL 1013 / KREM / TEXTURE & Özell…` (117) |

??? abstract "LOKASYON"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 100.0% | 7 | `OBBKK[8 hane]` (4); `WBKN[8 hane]` (3) |
    | Topt·V8 | 100.0% | 1 | `2` (1) |
    | eTic·Adım | 100.0% | 134 | `396` (1); `391` (1); `389` (1); `387` (1); `376` (1); `374` (1); `305` (1); `306` (1) |
    | Ürt·Elitra | 100.0% | 5000 | `127486` (1); `127485` (1); `127484` (1); `127483` (1); `127482` (1); `127481` (1); `127480` (1); `127479` (1) |
    | Ürt·Brango | 100.0% | 5000 | `28058` (1); `28057` (1); `28056` (1); `28052` (1); `28051` (1); `28050` (1); `28046` (1); `28045` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | 7 | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | 1 | 2026-10-13 12:32:18 |
| eTic·Adım | eticaret | 134 | 2026-10-31 10:03:49 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 13:41:24 |
| Ürt·Elitra | uretim | 84.611 | 2026-09-22 12:28:50 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:30 |
| Ürt·Brango | uretim | 20.587 | 2026-11-11 10:37:03 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/LOKASYON.md`</small>
