# DEPOSAY

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Depo sayım başlığı. Sayılan miktarlar DEPOSAYDT'dedir; sayım stoğu kendisi değiştirmez — fark bir ST_MalSayimi stok fişiyle stoğa aktarılır (StokFisi_FID).

## Açıklama

## Ne işe yarar

Depo sayımı iki aşamalıdır:

1. **Sayım girişi:** DEPOSAY + DEPOSAYDT. GeraPOSWeb'in "Depo Sayım" ekranı barkod okutarak satır üretir (V21'deki satırların %97'si GeraPOSWeb biçiminde `SATIR = '0-00001'`).
2. **Stoğa aktarım:** Sayım bir `ST_MalSayimi` stok fişine dönüşür ve `StokFisi_FID` dolar. Bu adım veritabanında kodlanmamış (masaüstü uygulama). V21'de 210 sayımın 158'i aktarılmış.

🟧 `__DepoSayimTekrarlanan(@DepoSay_ID)`: sayımın kopyasını açar, aynı stoğun tekrar okutulmuş satırlarını `SUM(SAYILAN)` ile tek satırda birleştirir ve yeni ID'yi döndürür. Eski sayım silinmez.

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| DELETE | `TGR_DEPOSAY_After_Delete` 🟦 | Sayımın satırlarını (DEPOSAYDT) siler — tek satır varsayar; açıklama yorumu FATURA trigger'ından kopya |

## Bilinen sorunlar

1. GeraPOSWeb satırları `AddAsync` ile **beklemeden** (await yok) yazıp sayfayı yeniliyor; ağ/sunucu hatasında satır kaybı fark edilmez.
2. Çok satırlı DELETE'te trigger yalnız bir sayımın satırlarını siler.

## Açık sorular

- Sayımı stoğa aktaran (ST_MalSayimi fişi açıp StokFisi_FID'yi dolduran) işlem masaüstü Verim'de mi? Fark mı yazılıyor, yoksa sayılan miktar mı?

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `DepoSay_ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** |  | **100.0** |  |  |  | **100.0** |  |  |  |  |
| 2 | `SAYIMNO` | varchar(10) | ✓ | Sayım numarası; SP$GetLastSeriNo('DEPOSAY','SAYIMNO') ile üretilir. | · |  | · |  |  |  | · |  |  |  |  |
| 3 | `StokFisi_FID` | int | ✓ | Sayım farkını stoğa işleyen stok fişi (ST_MalSayimi, 'Stok sayım fişidir'). V21'de %75 dolu; NULL = henüz stoğa aktarılmamış sayım. Aktarımı yapan kod veritabanında yok (masaüstü Verim).<br>→ [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_ | **75.2** |  | · |  |  |  | **96.0** |  |  |  |  |
| 4 | `TARIH` | datetime | ✓ | Sayım tarihi. | **100.0** |  | **100.0** |  |  |  | **100.0** |  |  |  |  |
| 5 | `DEPOADI` | varchar(20) | ✓ | Depo adı (kopya). | **100.0** |  | **100.0** |  |  |  | **100.0** |  |  |  |  |
| 6 | `Depolar_FID` | int | ✓ | Sayılan depo.<br>→ [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ | **100.0** |  | **100.0** |  |  |  | **100.0** |  |  |  |  |
| 7 | `OZELKOD` | varchar(10) | ✓ | Özel kod (GeraPOSWeb NULL yazar). | · |  | · |  |  |  | · |  |  |  |  |
| 8 | `MEVCUTEDERI` | decimal(18,6) | ✓ | Sayım anındaki mevcut değeri (toplam). | 8.6 |  | · |  |  |  | · |  |  |  |  |
| 9 | `SAYIMEDERI` | decimal(18,6) | ✓ | Sayılan miktar değeri (toplam). | 20.5 |  | · |  |  |  | · |  |  |  |  |
| 10 | `SATISEDERI` | decimal(18,6) | ✓ | Satış fiyatıyla değer (toplam). | 27.1 |  | · |  |  |  | · |  |  |  |  |
| 11 | `ACIKLAMA` | varchar(100) | ✓ | Serbest açıklama (V21: 'NK sayımı', marka adı; V1: 'Hızlı stok sayım -'). | 17.6 |  | **100.0** |  |  |  | · |  |  |  |  |
| 12 | `KdvDurumKodu` | varchar(20) | ✓ | 'Kdv_Haric' (GeraPOSWeb sabit yazar). | **100.0** |  | **100.0** |  |  |  | **100.0** |  |  |  |  |
| 13 | `Sayilan` | decimal(18,6) | ✓ | Sayılan toplam miktar. | 41.4 |  | · |  |  |  | · |  |  |  |  |
| 14 | `SayilanAnaBirim` | decimal(18,6) | ✓ | Sayılan toplam (ana birimde). | 41.4 |  | · |  |  |  | · |  |  |  |  |
| 15 | `ShowRoom_FID` | int | ✓ | → [SHOWROOM](../tablolar/SHOWROOM.md) _(ad kuralından tahmin)_ | · |  | · |  |  |  | · |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokFisi_FID` → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `ShowRoom_FID` → [SHOWROOM](../tablolar/SHOWROOM.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (1):**

- [DEPOSAYDT](../tablolar/DEPOSAYDT.md).`DepoSay_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["DEPOSAY"] -->|StokFisi_FID| n1["STOKFISI"]
    n0["DEPOSAY"] -->|Depolar_FID| n2["DEPOLAR"]
    n0["DEPOSAY"] -->|ShowRoom_FID| n3["SHOWROOM"]
    n4["DEPOSAYDT"] -->|DepoSay_FID| n0["DEPOSAY"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_DEPOSAY_After_Delete](../triggerlar/TGR_DEPOSAY_After_Delete.md) | DELETE |  |

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (0):** —
- **Tabloya yazan `__` SP/fonksiyonlar (1):** [__DepoSayimTekrarlanan](../prosedurler/__DepoSayimTekrarlanan.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [__DepoSayimTekrarlanan](../prosedurler/__DepoSayimTekrarlanan.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__DEPOSAY | CLUSTERED | ✓ | ✓ | DepoSay_ID |  |
| PK__DEPOSAY__8A62CFB3534D60F1 | CLUSTERED | ✓ | ✓ | DepoSay_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "DepoSay_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 210 | min `5` · max `233` |
    | Sip·V1 | 100.0% | 1 | min `100` · max `100` |
    | eTic·Adım | 100.0% | 50 | min `1` · max `50` |

??? abstract "StokFisi_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 75.2% | 158 | min `85` · max `2898` |
    | eTic·Adım | 96.0% | 48 | min `4` · max `27245` |

??? abstract "TARIH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 53 | min `2026-01-24T00:00:00` · max `2026-10-12T00:00:00` |
    | Sip·V1 | 100.0% | 1 | min `2026-10-19T00:00:00` · max `2026-10-19T00:00:00` |
    | eTic·Adım | 100.0% | 33 | min `2026-01-07T00:00:00` · max `2026-11-17T00:00:00` |

??? abstract "DEPOADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `MERKEZ` (117); `YAKUT` (93) |
    | Sip·V1 | 100.0% | 1 | `GAZİANTEP DEPO` (1) |
    | eTic·Adım | 100.0% | 1 | `Merkez Depo` (50) |

??? abstract "Depolar_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | min `1` · max `2` |
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |

??? abstract "MEVCUTEDERI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 8.6% | 18 | `-959.94` (1); `71977.01` (1); `-5225` (1); `2900` (1); `-179.99` (1); `3687.845` (1); `1007.9144` (1); `23143.1586` (1) |

??? abstract "SAYIMEDERI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 20.5% | 43 | `2900` (1); `597.22` (1); `7263.63` (1); `11666.61` (1); `10999` (1); `5490` (1); `8049.93` (1); `1650` (1) |

??? abstract "SATISEDERI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 27.1% | 57 | `14000` (1); `5800` (1); `1599.99` (1); `1347.75` (1); `17988.62` (1); `31566.6` (1); `19999` (1); `5490` (1) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 17.6% | 28 | `wee` (3); `NK sayımı` (3); `Tiffany` (2); `mayoral Sayımı` (2); `NK Sayım` (2); `vicco` (2); `Mobil toplu sayım - 2026-01-27 14:02` (2); `mochi` (1) |
    | Sip·V1 | 100.0% | 1 | `Hızlı stok sayım - 2026-10-19 22:26` (1) |

??? abstract "KdvDurumKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Kdv_Haric` (210) |
    | Sip·V1 | 100.0% | 1 | `Kdv_Haric` (1) |
    | eTic·Adım | 100.0% | 2 | `Kdv_Haric` (47); `Kdv_Dahil` (3) |

??? abstract "Sayilan"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 41.4% | 55 | `1` (14); `28` (3); `141` (3); `3` (2); `12` (2); `382` (2); `68` (2); `567` (2) |

??? abstract "SayilanAnaBirim"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 41.4% | 55 | `1` (14); `28` (3); `141` (3); `3` (2); `12` (2); `382` (2); `68` (2); `567` (2) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 210 | 2026-10-20 07:36:13 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:37 |
| Sip·V1 | siparis | 1 | 2026-10-13 12:29:11 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:59 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:30 |
| eTic·Adım | eticaret | 50 | 2026-10-17 12:38:30 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 14:51:39 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:04:54 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:30 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:08 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/DEPOSAY.md`</small>
